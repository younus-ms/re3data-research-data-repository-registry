const fs = require('fs');
const s = fs.readFileSync('.', 'utf8');
const re = /<script(?![^>]*type="application\/json")[^>]*>([\s\S]*?)<\/script>/g;
let m, i = 0;
while ((m = re.exec(s))) {
  i++;
  try { new Function(m[1]); console.log('script', i, 'OK', m[1].length); }
  catch (e) { console.log('script', i, 'SYNTAX ERROR', e.message); }
}
