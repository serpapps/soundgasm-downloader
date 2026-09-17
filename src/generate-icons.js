const sharp=require("sharp"),fs=require("fs"),path=require("path"),svgIcon=`
<svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="64" cy="64" r="60" fill="#0F8B8D"/>
<path d="M38 68C46 52 54 52 62 68C70 84 78 84 86 68" stroke="white" stroke-width="9" stroke-linecap="round"/>
<path d="M38 52C46 36 54 36 62 52C70 68 78 68 86 52" stroke="white" stroke-width="7" stroke-linecap="round" opacity="0.78"/>
<circle cx="96" cy="44" r="9" fill="white"/>
</svg>
`,sizes=[16,32,48,128],outputDir=path.join(__dirname,"icons");fs.existsSync(outputDir)||fs.mkdirSync(outputDir),sizes.forEach(o=>{const e=path.join(outputDir,`icon${o}.png`);sharp(Buffer.from(svgIcon)).resize(o,o).toFile(e,(t,r)=>{t?console.error(`Error generating icon${o}.png:`,t):console.log(`Generated icon${o}.png`)})});
