import {build} from 'esbuild';
import {mkdir,copyFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});
await build({entryPoints:['src/app.tsx'],bundle:true,minify:true,charset:'utf8',outfile:'dist/app.js',define:{'process.env.NODE_ENV':'"production"'}});
for(const f of ['index.html','manifest.json','style.css']) await copyFile(f,'dist/'+f);
