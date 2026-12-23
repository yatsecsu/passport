'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..');
const directory=path.join(root,'assets','images');
const extensions={jpeg:'jpg',png:'png',webp:'webp'};
let references=0,written=0;
fs.mkdirSync(directory,{recursive:true});
for(const language of ['pl','en']){
 const file=path.join(root,language,'index.html');
 const before=fs.readFileSync(file,'utf8');
 const after=before.replace(/data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/]+={0,2})/g,(_,format,encoded)=>{
  const bytes=Buffer.from(encoded,'base64');
  if(bytes.toString('base64')!==encoded)throw new Error(`Invalid image encoding in ${language}`);
  const name=createHash('sha256').update(bytes).digest('hex')+'.'+extensions[format];
  const target=path.join(directory,name);
  if(fs.existsSync(target)){
   if(!fs.readFileSync(target).equals(bytes))throw new Error(`Image content mismatch: ${target}`);
  }else{
   fs.writeFileSync(target,bytes,{flag:'wx'});written++;
  }
  references++;
  return '../assets/images/'+name;
 });
 if(after!==before)fs.writeFileSync(file,after);
 console.log(`${language}: ${Buffer.byteLength(before)} -> ${Buffer.byteLength(after)} HTML bytes`);
}
console.log(`${references} inline references replaced; ${written} byte-identical image files created.`);
