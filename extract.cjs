const fs = require('fs');
const JSZip = require('jszip'); // we'll use npm jszip
const path = require('path');

async function extract() {
    const data = fs.readFileSync('vendor.zip');
    const zip = await JSZip.loadAsync(data);
    for (const [filename, fileObj] of Object.entries(zip.files)) {
        if (!fileObj.dir) {
            const buf = await fileObj.async('nodebuffer');
            const dest = path.join(__dirname, filename);
            fs.mkdirSync(path.dirname(dest), { recursive: true });
            fs.writeFileSync(dest, buf);
            console.log('Extracted', filename, buf.length, 'bytes');
        }
    }
}
extract().catch(console.error);
