const fs = require('fs');
const s = fs.readFileSync('.', 'utf8');
const re = /<script(?![^>]*type="application\/json")[^>]*>([\s\S]*?)<\/script>/g;
let m, i = 0;
while ((m = re.exec(s))) {
  i++;
  if (i === 3) { fs.writeFileSync('/tmp/ana.js', m[1]); console.log('wrote', m[1].length); }
}
