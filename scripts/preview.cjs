const fs=require('fs');
function embed(file, type) {
  return 'data:' + type + ';base64,' + fs.readFileSync('public/' + file).toString('base64');
}
const css = fs.readFileSync('src/app/globals.css','utf8')
  .replace(/\/(geist[-a-z]+\.woff2)/g, (_, file) => embed(file, 'font/woff2'));
const license = fs.readFileSync('public/Geist-License.txt','utf8');
const html=fs.readFileSync('.next/server/app/index.html','utf8')
.replace(/<script(?! id="portfolio-controls")[^>]*>[\s\S]*?<\/script>/g,'')
.replace(/<link[^>]*>/g,'')
.replace('<script id="portfolio-controls"', '<script id="portfolio-controls" data-standalone')
.replaceAll('href="/Sparsh-Agarwal-Resume.pdf"', 'href="' + embed('Sparsh-Agarwal-Resume.pdf','application/pdf') + '"')
.replaceAll('src="/sparsh.jpg"', 'src="' + embed('sparsh.jpg','image/jpeg') + '"')
.replace('</head>','<style>/*'+license+'*/'+css+'</style></head>');
if (!html.includes('portfolio-controls')) throw new Error('Portfolio controls missing from build');
fs.mkdirSync('out',{recursive:true});
fs.writeFileSync('out/Portfolio.html',html);
