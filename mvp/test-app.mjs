import assert from 'node:assert/strict';
import {writeFileSync,mkdirSync} from 'node:fs';
class Element{constructor(tag='div'){this.tagName=tag;this.children=[];this.listeners={};this.dataset={};this.value='';this.checked=false;this.disabled=false;this.textContent='';}append(...a){this.children.push(...a);}replaceChildren(...a){this.children=a;}setAttribute(k,v){this[k]=v;}addEventListener(k,fn){this.listeners[k]=fn;}click(){this.onclick?.();}}
const ids=new Map(),root=new Element(),events={};let stored=null,blob;
globalThis.document={getElementById(id){if(!ids.has(id))ids.set(id,new Element());return ids.get(id);},createElement:tag=>new Element(tag),querySelectorAll(){const out=[];function walk(e){if(e.dataset.testIndex!==undefined)out.push(e);e.children.forEach(walk);}ids.forEach(walk);return out;}};
globalThis.localStorage={getItem:()=>stored,setItem:(k,v)=>stored=v,removeItem:()=>stored=null};globalThis.confirm=()=>true;globalThis.window={addEventListener:(k,v)=>events[k]=v};URL.createObjectURL=b=>{blob=b;return 'blob:test';};URL.revokeObjectURL=()=>{};globalThis.setTimeout=()=>0;
await import('./app.mjs');
const get=id=>document.getElementById(id);get('example').click();assert.match(get('preview').textContent,/Signal Garden/);assert.match(get('progress').children[0].textContent,/10 \/ 10/);
get('remember').checked=true;get('remember').onchange();assert.equal(JSON.parse(stored).schema,'coltran-mvp-1');get('save').click();const saved=JSON.parse(await blob.text());assert.equal(saved.tests[0].result,'Not run');
get('export').click();assert.equal(blob.type,'application/zip');mkdirSync('../test-evidence/mvp',{recursive:true});writeFileSync('../test-evidence/mvp/context-pack.zip',new Uint8Array(await blob.arrayBuffer()));
get('new').click();assert.match(get('preview').textContent,/Untitled project/);get('open').files=[new File([JSON.stringify(saved)],'project.json')];await get('open').onchange();assert.match(get('preview').textContent,/Signal Garden/);
get('open').files=[new File(['{"schema":"bad"}'],'bad.json')];await get('open').onchange();assert.match(get('status').textContent,/COLTRAN MVP project/);assert.match(get('preview').textContent,/Signal Garden/);
get('forget').click();assert.equal(stored,null);assert.equal(get('remember').checked,false);
get('steps').children[2].click();const editor=get('editor'),rows=editor.children.at(-1);rows.children.at(-1).click();assert.match(get('preview').textContent,/2\. \[Untitled\]/);
console.log('Passed UI-handler integration: example, local save, project download/restore, invalid import preservation, branded ZIP, forget and task creation. No browser rendering claimed.');
