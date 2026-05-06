# Local Document to Markdown Converter

Een lokale, browser-gebaseerde tool om documenten om te zetten naar schone Markdown (.md). 

## Waarom deze tool?
* **Tokens besparen:** Documenten zoals PDF, DOCX en PPTX bevatten veel verborgen opmaakcode en metadata. Omzetten naar Markdown stript deze ruis, wat het tokenverbruik bij het voeden aan taalmodellen drastisch verlaagt.
* **Privacy:** De conversie draait volledig lokaal in de browser. Er worden geen bestanden naar externe servers of API's gestuurd.

## Ondersteunde formaten
* .docx (Word)
* .pdf (PDF)
* .xlsx (Excel - genereert Markdown tabellen)
* .pptx (PowerPoint - extraheert tekst per slide)
* .html (Webpagina's)

## Gebruik
1. Clone deze repository naar je lokale machine.
2. Open de map in VS Code.
3. Start de applicatie via de 'Live Server' extensie. Dit is een vereiste omdat moderne browsers de uitvoering van web workers (zoals gebruikt voor PDF.js) blokkeren via het standaard `file://` protocol.
4. Selecteer een bestand via de interface en sla het geconverteerde .md bestand op.

## Afhankelijkheden (via CDN)
* Mammoth.js (DOCX)
* PDF.js (PDF)
* SheetJS (XLSX)
* JSZip (PPTX)