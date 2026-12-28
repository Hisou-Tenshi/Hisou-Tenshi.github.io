/* Descriptions live in JSON and the opened spell, not beneath the closed card. */
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFileSync(path.join(root,p),'utf8');
const projects=createRequire(import.meta.url)('../static/js/project-view.js');
const allow=[...read('scripts/fetch-repos.mjs').matchAll(/name:\s*'([^']+)',\s*\n\s*icon:\s*'[^']*',\s*\n\s*desc:\s*'([^']+)'/g)].map(([,name,desc])=>({name,desc}));
if(!allow.length)throw Error('Cannot parse project allow list');
const items=JSON.parse(read('static/data/repos.json')).items;
const spells=JSON.parse(read('static/data/spells.json'));
if(allow.length!==items.length||allow.some(({name})=>!items.some(item=>item.name===name)))throw Error('Project allow list and repos.json item sets differ');
for(const {name,desc} of allow){const item=items.find(x=>x.name===name);if(!item||item.desc!==desc||!item.url)throw Error('Missing or changed project content: '+name);}
if(JSON.stringify(spells)!==JSON.stringify(projects.names))throw Error('spells.json and project-view.js names differ');

// Rainbow hues must be evenly spaced for the current count, with no fixed table.
for(const n of [1,2,3,7,11,19]){
 for(let i=0;i<n;i++){
  const got=projects.spectrumHue(i,n),want=Math.round((i*360/n)*100)/100;
  if(Math.abs(got-want)>1e-9)throw Error(`Spectrum hue mismatch for ${i}/${n}: ${got} != ${want}`);
 }
}

const block=read('index.html').match(/<!-- archive:projects:start -->\s*([\s\S]*?)\s*<!-- archive:projects:end -->/)?.[1];
if(block!==projects.render(items))throw Error('Project cards drifted: run node scripts/render-archives.mjs');
if((block.match(/data-project-spell=/g)||[]).length!==items.length||/project-direct|tile__desc/.test(block))throw Error('Expected compact spell cards with details only on opening');
const rendered=[...block.matchAll(/<button class="spell"[^>]*style="--spell-h: ([0-9.]+)"[^>]*>/g)].map(m=>Number(m[1]));
if(rendered.length!==items.length)throw Error('Every project card must carry a computed spectrum hue');
rendered.forEach((h,i)=>{if(h!==projects.spectrumHue(i,rendered.length))throw Error(`Card ${i} hue ${h} is not evenly spaced for ${rendered.length} cards`);});

// Tools shares the card spectrum. Calling opens a dialog, the other cards link directly.
const tools=read('tools/index.html');
const toolSpells=tools.match(/<div class="spell-grid spell-collection">[\s\S]*?<\/div><div class="tool-quicklinks">/)?.[0]||'';
const cards=[...toolSpells.matchAll(/<article class="project-spell">(<(?:a|button) class="spell"[^>]+>)/g)];
const destinations=['href="/tools/cellCalculator/"','data-project-spell="Calling"','href="/horizons/"'];
if(cards.length!==destinations.length)throw Error('Tools spell grid must use home-style project-spell cards');
cards.forEach(([,tag],i)=>{
 if(!tag.includes(destinations[i]))throw Error(`Tools card ${i} is missing ${destinations[i]}`);
 if(!tag.includes(`--spell-h: ${projects.spectrumHue(i,cards.length)}"`))throw Error(`Tools card ${i} spectrum hue is out of sync`);
});
for(const file of ['index.html','tools/index.html']){
 const text=read(file);
 if(!text.includes('ritual-hexagram')||(text.match(/class="ritual-hexagram"[\s\S]*?<\/svg>/)?.[0].match(/<polygon /g)||[]).length!==2)throw Error(`${file}: expected hexagram SVG with two triangles`);
}
console.log(`Projects verified: ${items.length} spectrum spell cards on Home, matching Tools cards and two-triangle hexagram.`);
