pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';

const fileInput = document.getElementById('fileInput');
const outputArea = document.getElementById('output');
const downloadBtn = document.getElementById('downloadBtn');
const statusDiv = document.getElementById('status');

let currentFileName = 'document';

fileInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;

    currentFileName = file.name.replace(/\.[^/.]+$/, "");
    statusDiv.textContent = 'Bezig met verwerken...';
    statusDiv.className = 'status';
    outputArea.value = '';
    downloadBtn.style.display = 'none';

    const fileExt = file.name.split('.').pop().toLowerCase();
    const reader = new FileReader();

    reader.onload = async function(event) {
        const arrayBuffer = event.target.result;

        try {
            switch(fileExt) {
                case 'docx':
                    processDocx(arrayBuffer);
                    break;
                case 'pdf':
                    processPdf(arrayBuffer);
                    break;
                case 'xlsx':
                    processXlsx(arrayBuffer);
                    break;
                case 'pptx':
                    processPptx(arrayBuffer);
                    break;
                case 'html':
                    processHtml(arrayBuffer);
                    break;
                default:
                    showError('Bestandstype niet ondersteund.');
            }
        } catch (err) {
            showError('Fout tijdens conversie: ' + err.message);
        }
    };

    reader.readAsArrayBuffer(file);
});

function processDocx(arrayBuffer) {
    mammoth.convertToMarkdown({arrayBuffer: arrayBuffer})
        .then(result => displayResult(result.value))
        .catch(err => showError('DOCX fout: ' + err.message));
}

async function processPdf(arrayBuffer) {
    const pdf = await pdfjsLib.getDocument(new Uint8Array(arrayBuffer)).promise;
    let text = '';
    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        text += content.items.map(item => item.str).join(' ') + '\n\n';
    }
    displayResult(text);
}

function processXlsx(arrayBuffer) {
    const workbook = XLSX.read(arrayBuffer, {type: 'array'});
    let markdown = '';
    
    workbook.SheetNames.forEach(name => {
        markdown += `### Blad: ${name}\n\n`;
        const sheet = workbook.Sheets[name];
        const csv = XLSX.utils.sheet_to_csv(sheet);
        
        const lines = csv.split('\n');
        lines.forEach((line, index) => {
            if (!line.trim()) return;
            const cells = line.split(',');
            markdown += `| ${cells.join(' | ')} |\n`;
            if (index === 0) {
                markdown += `| ${cells.map(() => '---').join(' | ')} |\n`;
            }
        });
        markdown += '\n\n';
    });
    displayResult(markdown);
}

async function processPptx(arrayBuffer) {
    const zip = await JSZip.loadAsync(arrayBuffer);
    let text = '# PowerPoint Inhoud\n\n';
    
    const slideFiles = Object.keys(zip.files).filter(name => name.startsWith('ppt/slides/slide') && name.endsWith('.xml'));
    slideFiles.sort();

    for (let i = 0; i < slideFiles.length; i++) {
        const content = await zip.file(slideFiles[i]).async("string");
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(content, "text/xml");
        const textNodes = xmlDoc.getElementsByTagName("a:t");
        
        text += `## Slide ${i + 1}\n`;
        for (let node of textNodes) {
            text += node.textContent + ' ';
        }
        text += '\n\n';
    }
    displayResult(text);
}

function processHtml(arrayBuffer) {
    const decoder = new TextDecoder("utf-8");
    const htmlString = decoder.decode(arrayBuffer);
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, 'text/html');
    
    const scripts = doc.querySelectorAll('script, style');
    scripts.forEach(s => s.remove());

    displayResult(doc.body.innerText || doc.body.textContent);
}

function cleanMarkdown(text) {
    return text
        .replace(/\\-/g, '-')
        .replace(/\\\./g, '.')
        .replace(/__(.*?)__/g, '**$1**')
        .replace(/[ \t]+/g, ' ')
        .trim();
}

function displayResult(text) {
    outputArea.value = cleanMarkdown(text);
    statusDiv.textContent = 'Conversie voltooid.';
    downloadBtn.style.display = 'block';
}

function showError(msg) {
    statusDiv.textContent = msg;
    statusDiv.className = 'status error';
}

downloadBtn.addEventListener('click', function() {
    const blob = new Blob([outputArea.value], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentFileName + '.md';
    a.click();
    URL.revokeObjectURL(url);
});