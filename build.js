const fs=require('fs');
let h=fs.readFileSync('src/index.src.html','utf8');
const m=fs.readFileSync('src/mqtt.min.js','utf8').replace(/<\/script/gi,'<\\/script');
const q=fs.readFileSync('src/qrcode.js','utf8').replace(/<\/script/gi,'<\\/script');
h=h.replace('<script>/*MQTT*/</script>',()=>'<script>'+m+'</script>').replace('<script>/*QR*/</script>',()=>'<script>'+q+'</script>');
const clues={};for(const f of fs.readdirSync('src/clues'))if(f.endsWith('.txt'))clues[f.slice(0,-4)]=fs.readFileSync('src/clues/'+f,'utf8').trim();
h=h.replace('/*CLUES*/{}',()=>JSON.stringify(clues).replace(/<\//g,'<\\/'));
fs.mkdirSync('docs',{recursive:true});fs.writeFileSync('docs/index.html',h);console.log('built',h.length);
