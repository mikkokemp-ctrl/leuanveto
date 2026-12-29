import {build} from 'esbuild'
await build({
 entryPoints:['src/main.tsx'],
 outfile:'assets/vetoloki.js',
 bundle:true,
 minify:true,
 jsx:'automatic',
 target:['es2020'],
 format:'iife',
 legalComments:'none',
 define:{'process.env.NODE_ENV':'"production"'}
})
