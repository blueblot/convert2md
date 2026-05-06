# Local Document to Markdown Converter

Een lokale, browser-gebaseerde tool om documenten om te zetten naar schone Markdown (.md). 

## Waarom deze tool?
* **Tokens besparen:** Documenten zoals PDF, DOCX en PPTX bevatten veel verborgen opmaakcode en metadata. Omzetten naar Markdown stript deze ruis, wat het tokenverbruik bij het voeden aan taalmodellen drastisch verlaagt.
* **Privacy:** De conversie draait volledig lokaal in de browser. Er worden geen bestanden naar externe servers of API's gestuurd.

## Ondersteunde formaten en eigenschappen
* **.docx** (Word)
* **.pdf** (PDF)
* **.xlsx** (Excel) - Genereert automatisch robuuste Markdown-tabellen, ongeacht komma's of line-breaks in cellen.
* **.pptx** (PowerPoint) - Extraheert de ruwe tekst per slide.
* **.html** (Webpagina's) - Stript onzichtbare elementen zoals scripts, iframes en SVG's.

**Limiet:** Bestanden mogen maximaal 50MB groot zijn om te voorkomen dat de browser vastloopt.

## Gebruik
1. Download de bestanden naar een map op je computer.
2. Dubbelklik op `index.html` om de tool in je webbrowser te openen.
3. Selecteer een bestand via de interface en sla het geconverteerde .md bestand op.

**Opmerking over PDF-bestanden:**
Sommige webbrowsers (zoals Google Chrome) hebben zeer strikte veiligheidsregels voor lokale bestanden en blokkeren mogelijk de PDF-conversie als je het bestand gewoon dubbelklikt. Werkt PDF niet? Open de map dan via een lokale webserver (bijvoorbeeld met een extensie zoals 'Live Server' in VS Code of via een terminal met `python -m http.server`).

## Afhankelijkheden (via CDN)
* Mammoth.js (DOCX)
* PDF.js (PDF)
* SheetJS (XLSX)
* JSZip (PPTX)