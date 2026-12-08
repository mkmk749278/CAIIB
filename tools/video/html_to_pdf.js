// Render an HTML page to an A4 PDF with the pre-installed Chromium: node tools/video/html_to_pdf.js <in.html> <out.pdf>
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const path=require('path');await p.goto('file://'+path.resolve(process.argv[2]));await p.pdf({path:path.resolve(process.argv[3]),format:'A4',printBackground:true,preferCSSPageSize:true});
await b.close();})();
