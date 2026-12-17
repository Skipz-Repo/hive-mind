const fs=require('fs');
let h=fs.readFileSync('src/index.src.html','utf8');
const m=fs.readFileSync('src/mqtt.min.js','utf8').replace(/<\/script/gi,'<\\/script');
const q=fs.readFileSync('src/qrcode.js','utf8').replace(/<\/script/gi,'<\\/script');
h=h.replace('<script>/*MQTT*/</script>',()=>'<script>'+m+'</script>').replace('<script>/*QR*/</script>',()=>'<script>'+q+'</script>');
fs.mkdirSync('docs',{recursive:true});fs.writeFileSync('docs/index.html',h);console.log('built',h.length);
