const fs=require('fs');
const html=fs.readFileSync('.next/server/app/index.html','utf8')
.replace(/<script(?! id="portfolio-controls")[^>]*>[\s\S]*?<\/script>/g,'')
.replace(/<link[^>]*>/g,'')
.replace('</head>','<style>'+fs.readFileSync('src/app/globals.css','utf8')+'</style></head>');
if (!html.includes('portfolio-controls')) throw new Error('Portfolio controls missing from build');
fs.mkdirSync('out',{recursive:true});
fs.writeFileSync('out/Portfolio.html',html);
