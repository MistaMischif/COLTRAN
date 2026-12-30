const projects={living:['images/living-table/home.png','Living Table mixed-reality chess interface','Flagship / Quest 3 alpha','BRING YOUR BORED GAMES TO LIFE.','Bring your bored games to life. A hands-first chess experience connecting a real board with virtual play.','living-table.html','Explore Living Table'],c2g:['images/pic01.jpg','Cradle to the Grave original artwork','Mobile 2D / In development','CRAFT. COMMAND. SURVIVE.','The zombies are back. Craft your loadout, command your squad and help shape the standalone edition. Private playtesters wanted, ages 13+.','cradle-to-the-grave.html','Explore Cradle to the Grave'],cinder:['images/king-of-the-cinder/canyon-development.png','King of the Cinder canyon course','Fortnite / Playable project','RACE THE CANYON. CLAIM THE TOWER.','Race the canyon. Survive the Killing Fields. Claim the tower. Vehicle combat with a destination worth fighting for.','king-of-the-cinder.html','Explore King of the Cinder'],fml:['images/fml/classic-journey.png','FML Classic Journey cassette player','Android / Private testing','YOUR COLLECTION. YOUR SOUND.','Your collection, your sound. Local music listening, nostalgic player skins and extended DJ transitions.','fml.html','Meet FML']};const tabs=[...document.querySelectorAll('[role=tab]')];function choose(tab){document.querySelector("#epic-notice").hidden=tab.dataset.project!=="cinder";const p=projects[tab.dataset.project];tabs.forEach(t=>{t.setAttribute('aria-selected',String(t===tab));t.tabIndex=t===tab?0:-1});document.querySelector('#project-panel').setAttribute('aria-labelledby',tab.id);const img=document.querySelector('#project-image');img.src=p[0];img.alt=p[1];document.querySelector('#project-status').textContent=p[2];document.querySelector('#project-title').textContent=p[3];document.querySelector('#project-description').textContent=p[4];const link=document.querySelector('#project-link');link.href=p[5];link.textContent=p[6]}
 tabs.forEach((tab,i)=>{tab.onclick=()=>choose(tab);tab.onkeydown=e=>{let next;if(e.key==='ArrowRight')next=(i+1)%tabs.length;if(e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();tabs[next].focus();choose(tabs[next])}}});document.querySelector('#contact-form').onsubmit=e=>{e.preventDefault();const d=new FormData(e.currentTarget);const body=`Name: ${d.get('name')}\nEmail: ${d.get('email')}\n\n${d.get('message')}`;location.href=`mailto:jz.the.artist@gmail.com?subject=${encodeURIComponent(d.get('interest'))}&body=${encodeURIComponent(body)}`;document.querySelector('#contact-status').textContent='Email draft requested. If your email app did not open, contact jz.the.artist@gmail.com directly.'};

// User-selected showcase; navigation, studio copy and primary links stay stable.
const highlights = [
  {key:"genesis", art:"images/showcase/fml.webp", title:"Genesis", summary:"FML Android beta registration and the optional $25 new tester drawing.", meta:"COLTRAN test bed / Android closed beta", path:"genesis.html", action:"Join Genesis testing"},
  {key:'c2g', art:'images/showcase/cradle-to-the-grave.webp', title:'Cradle to the Grave', summary:'Our original Windows Phone game returns. Craft your loadout, command your squad, and survive.', meta:'Original IP / Standalone development', path:'cradle-to-the-grave.html#playtest-interest', action:'Register C2G playtest interest'},
  {key:'fml', art:'images/fml/classic-journey-beta.webp', title:'FML', summary:'A cassette-inspired player for the music you already own. Take the Android closed beta for a spin.', meta:'Music player / Android closed beta', path:'fml.html', action:'Explore FML'},
  {key:'living', art:'images/showcase/living-table-first-steps.webp', title:'Living Table', summary:'Play a virtual game or bring a physical board into mixed-reality chess.', meta:'Mixed reality / Quest alpha', path:'living-table.html', action:'Explore Living Table'},
  {key:'co-dev', art:'images/showcase/co-dev-signal.svg', title:'Co-development', summary:'Set the creative direction, make the riskiest interaction work first, and hand over a tested build.', meta:'Studio services / Creative production', path:'clients.html#co-dev', action:'See the co-dev process'},
];
const stage = document.querySelector('.signal-hero');
if(stage){
  const picker = stage.querySelector('.signal-picker');
  const buttons = [...picker.querySelectorAll('button')];
  const art = stage.querySelector('.signal-art');
  const link = stage.querySelector('#signal-link');
  const show = (i) => {
    const h = highlights[i];
    if(!h || h.key===stage.dataset.highlight) return;
    stage.dataset.highlight=h.key;
    art.src=h.art;
    stage.querySelector('#signal-index').firstChild.textContent = `${String(i+1).padStart(2,'0')} / ${String(highlights.length).padStart(2,'0')} `;
    stage.querySelector('#signal-title').textContent=h.title;
    stage.querySelector('#signal-summary').textContent=h.summary;
    stage.querySelector('#signal-meta').textContent=h.meta;
    link.href=h.path;
    link.textContent=h.action;
    buttons.forEach((button,j)=>button.setAttribute('aria-pressed',String(j===i)));
    stage.querySelector('#signal-announcement').textContent = `${h.title} is now in the spotlight.`;
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      art.getAnimations().forEach(a=>a.cancel());
      art.animate([{opacity:.15,scale:'.97'},{opacity:1,scale:'1'}],{duration:360,easing:'ease-out'});
    }
  };
  buttons.forEach((button,i)=>{
    button.addEventListener('click',()=>show(i));
    button.addEventListener('keydown',e=>{
      let j;
      if(e.key==='ArrowRight') j=(i+1)%buttons.length;
      if(e.key==='ArrowLeft') j=(i+buttons.length-1)%buttons.length;
      if(e.key==='Home') j=0;
      if(e.key==='End') j=buttons.length-1;
      if(j!==undefined){e.preventDefault();buttons[j].focus();show(j);}
    });
  });
  picker.hidden=false;
}
