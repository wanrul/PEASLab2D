import {cpSync, mkdirSync, rmSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';

const root=fileURLToPath(new URL('../',import.meta.url));
const output=join(root,'dist');
rmSync(output,{recursive:true,force:true});
mkdirSync(output);
for(const name of ['index.html','assets','js','lib','styles','vendor']){
  cpSync(join(root,name),join(output,name),{recursive:true});
}
console.log('Static website built in dist/');
