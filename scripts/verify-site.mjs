import fs from 'node:fs';
import path from 'node:path';
const root='dist/studio/browser';
const paths=['','components','foundations','getting-started','about','blog',...['chat','composer','activity','tool-approval','voice','image','sources'].map(x=>'components/'+x),...['ai-components-are-state-machines','angular-component-contracts','motion-with-a-purpose'].map(x=>'blog/'+x)];
for(const route of paths){const html=fs.readFileSync(path.join(root,route,'index.html'),'utf8');if(!/<h1[\s>]/.test(html)||!html.includes('rel="canonical"')||!html.includes('name="description"'))throw Error('Missing rendered content/metadata: '+route);if(html.includes('Hello, studio'))throw Error('Starter content remains');}
paths.push(...['en','de','es'].flatMap(lang=>['docs/'+lang,'changelog/'+lang]));
const site='https://hugomenz.github.io/menz-design-system/';
fs.writeFileSync(path.join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(r=>`<url><loc>${site}${r?r+'/':''}</loc></url>`).join('')+'</urlset>');
fs.writeFileSync(path.join(root,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml\n`);
fs.writeFileSync(path.join(root,'404.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Page not found | Menz UI</title><style>body{background:#111318;color:#f3f4f6;font:20px/1.6 system-ui;max-width:700px;padding:12vh 24px;margin:auto}a{color:#c1ff80}h1{font-size:48px}</style><h1>Page not found.</h1><p>This address is not part of Menz UI.</p><a href="/menz-design-system/">Return to Menz UI</a></html>');
console.log(`Verified ${paths.length} prerendered routes; wrote sitemap, robots and 404.`);
