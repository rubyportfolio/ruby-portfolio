const image = n => './work-'+n+'.webp';
const project = (name,category,sub,cover,items,description)=>({name,category,sub,cover:typeof cover==='number'?image(cover):cover,items:items.map(n=>typeof n==='number'?{src:image(n),type:'image'}:n),description});
const pageCapture=(src,viewLabel,shortLabel,url,position='center top')=>({src,type:'image',viewLabel,shortLabel,url,position});
const websiteProject=(name,sub,theme,items,description,url)=>({name,category:'Website',sub,theme,cover:items[0].src,items,description,url});
const websiteProjects=[
 websiteProject('Indian Agro Products Website','Agricultural sourcing & trade','agro',[
  pageCapture('./website-indian-agro.jpg','Home page','Home','https://indianagroproducts.in/'),
  pageCapture(image(10),'Product range — homepage section','Product range','https://indianagroproducts.in/','center 14.5%'),
  pageCapture(image(10),'Product categories — homepage section','Products','https://indianagroproducts.in/','center 36%')
 ],'Website design for Indian Agro Products, presenting agricultural sourcing solutions, products and global trade enquiries. Explore the homepage and its product sections.','https://indianagroproducts.in/'),
 websiteProject('BID Trading Website','Mining & mineral trading','bid',[
  pageCapture('./ruby-bid-home.jpg','Home page','Home','https://bid-trading.com/'),
  pageCapture('./ruby-bid-about.jpg','About page','About','https://bid-trading.com/about/'),
  pageCapture('./ruby-bid-products.jpg','Products page','Products','https://bid-trading.com/projects/')
 ],'Website design for a mineral trading business, showcasing the homepage, company information and product layouts with navy and orange branding.','https://bid-trading.com/'),
 websiteProject('Shubhya International Website','Industrial & consumer product sourcing','shubhya',[
  pageCapture('./ruby-shubh-home.jpg','Home page','Home','https://shubhyasourcing.com/'),
  pageCapture('./ruby-shubh-about.jpg','About page','About','https://shubhyasourcing.com/about/'),
  pageCapture('./ruby-shubh-products.jpg','Engineering products page','Products','https://shubhyasourcing.com/engineering-parts-components-sub-assemblies/')
 ],'Corporate website design for Shubhya International, showcasing engineering components, finished products and sourcing services.','https://shubhyasourcing.com/')
];
const projects=[
project('BID Trading','Branding','Logo · Business cards · Letterhead',12,[12,16,13,14,15],'A cohesive visual identity for BID Trading, including the logo, business cards and letterhead. The mockup showcases the coordinated brand system.'),
project('Logo Collection','Logo design','Brand marks · Visual identities',38,[16,34,35,36,37,38,39,40],'A collection of logo designs for businesses across different sectors, including distinct brand marks and typographic identity work.'),
project('Home Fragrance Collection','Packaging','Diffuser · Candle packaging',52,[52,51,47,48],'Packaging illustrations and presentation mockups for home fragrance products, including reed diffusers and candles.'),
project('Tea Gift Collection','Print','Catalog design',20,[20,22,23,24,25,26,27,28,29,30],'A printed gift catalog showcasing tea collections and curated gift boxes with product photography, clear information hierarchy and a coordinated color palette.'),
project('Day To Day Retail Campaigns','Print','Banners · Retail promotions',0,[0,1,2,3],'High-impact retail campaign banners designed around promotional themes including summer deals, cool deals and back-to-school.'),
...websiteProjects,
project('Food & Beverage Packaging','Packaging','Product labels · Mockups',55,[55,53,46,60,74,44,66,67],'Packaging artwork for food and beverage products, including dried fruits, sauces, seasoning and bottled water.'),
project('Indian Agro Products','Branding','Logo · Brochure design','./indian-agro-branding-tea.webp',[{src:'./indian-agro-branding-tea.webp',type:'image'},21,11,4,5,6,7,8,9],'Visual identity and print communication for Indian Agro Products, including its logo and brochure designs.'),
project('Retail Flyers','Print','Promotional flyers',33,[33,32],'Multi-product retail print promotions with a clear product grid, pricing hierarchy and promotional design.'),
project('ODO Paper Cups & Kitchen Goods','Packaging','Paper cups · Kitchen goods',61,[61,41,42,43,45,57],'Pack designs and mockups for ODO paper cups and other kitchen goods.'),
project('ODO Cutlery Packaging','Packaging','Front & back pouch mockups · Flat artwork','./odo-cutlery-04.webp',[{src:'./odo-cutlery-04.webp',type:'image'},{src:'./odo-cutlery-03.webp',type:'image'},{src:'./odo-cutlery-10.webp',type:'image'},{src:'./odo-cutlery-09.webp',type:'image'}],'Two ODO cutlery packaging concepts in red, blue and white. Each concept includes its original front-and-back pouch mockup and the corresponding flat print artwork.'),

project('Cloris Detergent Powder','Packaging','Carton design · Dielines · 2 variants','./cloris-detergent-deep-clean.webp',[{src:'./cloris-detergent-deep-clean.webp',type:'image'},{src:'./cloris-detergent-power-wash.webp',type:'image'}],'Two 1 kg Cloris detergent powder carton design concepts: a navy and red Deep Clean variant and a blue and white Power Wash variant. Both original artworks include the carton dieline and an assembled box visualization.'),
project('Home Care Packaging','Packaging','Detergent · Fabric softener',54,[54,56,68,69,63,64,65],'Packaging work for everyday home care products including detergent, fabric softener, tissues and waste bags.'),
project('Social Media & Posters','Social','Campaign visuals',78,[78,75,76,77,79,80,81],'Social content and poster designs across seasonal events, retail announcements and beauty services.'),
project('Product Labels & Wraps','Packaging','Lunch box labels · Product cards · Sufra wrap',58,[58,59,62,{src:'./sufra.jpg',type:'image'}],'Original product labels and packaging artwork for lunch boxes, retail product cards and Sufra rolls.'),
project('Apparel & Footwear Graphics','Product','T-shirts · Slippers',84,[84,85,86,87,82,83],'Product graphics and design explorations across apparel and footwear.'),
project('Seasonal Store Graphics','Print','Supermarket entrance · Halloween','./halloween-supermarket-entrance.webp',[{src:'./halloween-supermarket-entrance.webp',type:'image',viewLabel:'Entrance mockup'},{src:image(31),type:'image',viewLabel:'Original artwork'}],'Halloween supermarket entrance branding, presented as an illustrative AI-assisted installation mockup alongside the original door-surround artwork.'),
{name:'AI Creative Reels',category:'Social',sub:'Short-form video · AI content',cover:'./reel-1.jpg',items:[{src:'./reel-1.mp4',type:'video',poster:'./reel-1.jpg'},{src:'./reel-2.mp4',type:'video',poster:'./reel-2.jpg'}],description:'Two selected short-form creative videos from the supplied AI reel collection.'}
];
const grid=document.querySelector('#project-grid'),toggle=document.querySelector('#toggle-work'),count=document.querySelector('#project-count');
const packagingProjects=projects.filter(p=>p.category==='Packaging');
const packMotionButton=document.querySelector('#packaging-motion'),packMotionLabel=document.querySelector('#packaging-motion-label');
const packagingReduced=matchMedia('(prefers-reduced-motion: reduce)'),packagingMobile=matchMedia('(max-width:700px)');
let expanded=false,packagingPaused=packagingReduced.matches,packagingInView=false,packagingFrame=0,packagingLastTime=0,columns=[];
const artworkMeta={"work-52.webp":["Reed diffuser mockup",1.0],"work-51.webp":["Reed diffuser artwork",1.728],"work-47.webp":["Candle packaging mockup",1.0],"work-48.webp":["Candle carton",0.714],"work-55.webp":["Strawberry pouch mockup",0.707],"work-53.webp":["Dried strawberry label",1.329],"work-46.webp":["Strawberry pouch",0.69],"work-60.webp":["Strawberry pouch variant",0.69],"work-74.webp":["Chilli sauce bottle",1.0],"work-44.webp":["Yeast packaging",1.2],"work-66.webp":["Water bottle label",2.15],"work-67.webp":["Water bottle mockup",0.97],"work-61.webp":["ODO paper cup mockup",0.957],"work-41.webp":["ODO cup artwork",0.811],"work-42.webp":["ODO coffee cups",1.327],"work-43.webp":["ODO printed cup design",0.811],"work-45.webp":["ODO cup presentation",1.127],"work-57.webp":["Kitchen utensil packaging",0.713],"work-54.webp":["Fabric softener packaging",1.008],"work-56.webp":["Garbage bag mockup",1.278],"work-68.webp":["Garbage bag labels",0.739],"work-69.webp":["Garbage bag label variant",0.739],"work-63.webp":["Tissue carton artwork",1.0],"work-64.webp":["Tissue carton variant",1.0],"work-65.webp":["Tissue carton artwork — blue",1.0],"work-58.webp":["Lunch box label artwork",0.95],"work-59.webp":["Lunch box wrap mockup",0.95],"work-62.webp":["Product card packaging",1.214],"sufra.jpg":["Sufra roll label",2.15],"odo-cutlery-03.webp":["ODO cutlery — flat artwork",1.5],"odo-cutlery-04.webp":["ODO cutlery — pouch mockup",1.634],"odo-cutlery-09.webp":["ODO brush graphic — flat artwork",1.5],"odo-cutlery-10.webp":["ODO brush graphic — pouch mockup",1.634],"cloris-detergent-deep-clean.webp":["Cloris Deep Clean carton",1.489],"cloris-detergent-power-wash.webp":["Cloris Power Wash carton",1.489]};
const packagingArt=packagingProjects.flatMap(p=>p.items.map((item,index)=>({p,index,item,meta:artworkMeta[item.src.split('/').pop()]||[p.name,1]})));
// Alternate products and their variants rather than presenting one brand at a time.
const priority=['work-52.webp','odo-cutlery-04.webp','cloris-detergent-power-wash.webp','work-61.webp','work-55.webp','work-47.webp','work-74.webp','odo-cutlery-10.webp','cloris-detergent-deep-clean.webp','work-54.webp','work-43.webp','work-58.webp','work-67.webp','work-45.webp','work-56.webp'];
const orderedPackaging=[
 ...priority.map(name=>packagingArt.find(a=>a.item.src.endsWith('/'+name))).filter(Boolean),
 ...packagingArt.filter(a=>!priority.includes(a.item.src.split('/').pop()))
];
function projectCard(p,container){
 const b=document.createElement('button');b.type='button';b.className='project-card';b.setAttribute('aria-label','View '+p.name);
 b.innerHTML='<div class="project-image"><img loading="lazy" src="'+p.cover+'" alt="'+p.name+' artwork"><span class="card-action" aria-hidden="true">+</span></div><div class="project-meta"><strong>'+p.name+'</strong><span>'+p.items.length+' '+(p.name==='Seasonal Store Graphics'?'views':p.items.length===1?'design':'designs')+'</span></div><div class="project-caption">'+p.sub+'</div>';
 if(p.name==='Social Media & Posters'){
  const preview=b.querySelector('.project-image');preview.classList.add('social-cover');
  preview.innerHTML='<span class="social-cover-tablet"><img loading="lazy" src="'+p.cover+'" alt="Aura Nail Studio landscape banner on a tablet"></span><span class="social-cover-phone"><img loading="lazy" src="./work-77.webp" alt="Aura Nail Studio portrait design on a phone"></span><span class="card-action" aria-hidden="true">+</span>';
 }
 b.addEventListener('click',()=>openProject(p,b));container.appendChild(b);
}

function makePackagingTile(a,duplicate,original){
 const b=document.createElement('button');b.type='button';b.className='packaging-tile';
 if(duplicate){b.tabIndex=-1;b.setAttribute('aria-hidden','true')}
 b.setAttribute('aria-label','View '+a.meta[0]+' in '+a.p.name);
 const art=document.createElement('span');art.className='packaging-art';art.style.aspectRatio=String(a.meta[1]);
 const img=document.createElement('img');img.src=a.item.src;img.alt=duplicate?'':a.meta[0];img.decoding='async';img.loading='lazy';
 art.append(img);
 const plus=document.createElement('span');plus.className='packaging-tile-open';plus.setAttribute('aria-hidden','true');plus.textContent='+';art.append(plus);
 const caption=document.createElement('span');caption.className='packaging-caption';caption.textContent=a.meta[0];
 b.append(art,caption);b.addEventListener('click',()=>openProject(a.p,original||b,a.index));return b;
}
function motionAllowed(){return !expanded&&!packagingPaused&&packagingInView&&!document.hidden&&!document.querySelector('#project-dialog').open}
function stopPackagingFrame(){if(packagingFrame)cancelAnimationFrame(packagingFrame);packagingFrame=0;packagingLastTime=0}
function syncPackagingMotion(){
 packMotionButton.hidden=expanded;packMotionButton.setAttribute('aria-pressed',String(packagingPaused));
 packMotionButton.setAttribute('aria-label',packagingPaused?'Play packaging gallery motion':'Pause packaging gallery motion');
 packMotionButton.classList.toggle('is-paused',packagingPaused);
 packMotionLabel.textContent=packagingPaused?'Play motion':'Pause motion';
 grid.classList.toggle('packaging-paused',packagingPaused);
 if(motionAllowed()&&!packagingFrame){packagingFrame=requestAnimationFrame(stepPackaging)}
 else if(!motionAllowed())stopPackagingFrame();
}
function stepPackaging(now){
 packagingFrame=0;if(!motionAllowed()){packagingLastTime=0;return}
 const delta=packagingLastTime?Math.min(.05,(now-packagingLastTime)/1000):0;packagingLastTime=now;
 for(const c of columns){
  if(c.hover||c.el.contains(document.activeElement)){c.pos=c.el.scrollTop;c.last=c.el.scrollTop;continue}
  if(Math.abs(c.el.scrollTop-c.last)>1){c.pos=c.el.scrollTop}
  const loopHeight=c.first.getBoundingClientRect().height;if(loopHeight<=0)continue;
  c.pos=(c.pos+c.speed*delta)%loopHeight;
  c.el.scrollTop=c.pos;c.last=c.el.scrollTop;
 }
 packagingFrame=requestAnimationFrame(stepPackaging);
}
function renderFeatured(){
 stopPackagingFrame();grid.innerHTML='';columns=[];
 const colCount=packagingMobile.matches?2:3;
 for(let i=0;i<colCount;i++){
  const col=document.createElement('div');col.className='packaging-column';col.setAttribute('aria-label','Packaging artworks, column '+(i+1));
  const first=document.createElement('div');first.className='packaging-sequence';
  const repeat=document.createElement('div');repeat.className='packaging-sequence packaging-repeat';repeat.setAttribute('aria-hidden','true');
  orderedPackaging.filter((_,j)=>j%colCount===i).forEach(a=>{const original=makePackagingTile(a,false);first.append(original);repeat.append(makePackagingTile(a,true,original))});
  col.append(first,repeat);grid.append(col);
  const c={el:col,first,speed:[23,31,26][i],pos:0,last:0,hover:false};columns.push(c);
  col.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')c.hover=true});
  col.addEventListener('pointerleave',()=>{c.hover=false});
  col.addEventListener('pointercancel',()=>{c.hover=false});
  if(!packagingReduced.matches){col.scrollTop=[0,58,24][i];c.pos=c.last=col.scrollTop}
 }
 syncPackagingMotion();
}
function render(){
 toggle.textContent=expanded?'Animated gallery':'View all packaging';toggle.setAttribute('aria-expanded',String(expanded));
 grid.classList.toggle('packaging-motion-grid',!expanded);grid.classList.remove('featured-grid');
 count.textContent=packagingProjects.length+' packaging collections · '+packagingProjects.reduce((n,p)=>n+p.items.length,0)+' artworks';
 if(!expanded){renderFeatured();return}
 stopPackagingFrame();columns=[];grid.innerHTML='';packagingProjects.forEach(p=>projectCard(p,grid));syncPackagingMotion();
}
toggle.addEventListener('click',()=>{expanded=!expanded;render()});
packMotionButton.addEventListener('click',()=>{packagingPaused=!packagingPaused;syncPackagingMotion()});
packagingReduced.addEventListener('change',()=>{packagingPaused=packagingReduced.matches;syncPackagingMotion()});
packagingMobile.addEventListener('change',()=>{if(!expanded)renderFeatured()});
new IntersectionObserver(([entry])=>{packagingInView=entry.isIntersecting;syncPackagingMotion()},{threshold:.02}).observe(grid);
document.addEventListener('visibilitychange',syncPackagingMotion);
document.querySelector('#project-dialog').addEventListener('close',syncPackagingMotion);
new MutationObserver(syncPackagingMotion).observe(document.querySelector('#project-dialog'),{attributes:true,attributeFilter:['open']});
const otherGrid=document.querySelector('#creative-grid');
projects.filter(p=>['Print','Product','Social'].includes(p.category)&&p.name!=='AI Creative Reels').forEach(p=>projectCard(p,otherGrid));
const prefersReduced=matchMedia('(prefers-reduced-motion: reduce)');
// Hero: independent floating shapes, animated type, gentle pointer parallax.
(()=>{
 const hero=document.querySelector('#ruby-hero');
 if(!hero)return;
 const stage=hero.querySelector('.ruby-hero-stage');
 const button=document.querySelector('#ruby-hero-motion');
 const label=document.querySelector('#ruby-hero-motion-label');
 let paused=prefersReduced.matches,inView=true;
 const resetPointer=()=>{stage.style.setProperty('--hero-x','0px');stage.style.setProperty('--hero-y','0px')};
 function sync(){
   hero.classList.toggle('hero-motion-paused',paused||!inView||document.hidden);
   button.setAttribute('aria-pressed',String(paused));
   button.setAttribute('aria-label',paused?'Play hero animation':'Pause hero animation');
   button.classList.toggle('is-paused',paused);
   label.textContent=paused?'Play motion':'Pause motion';
   if(paused)resetPointer();
 }
 button.addEventListener('click',()=>{paused=!paused;sync()});
 prefersReduced.addEventListener('change',()=>{paused=prefersReduced.matches;sync()});
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()},{threshold:.03}).observe(hero);
 document.addEventListener('visibilitychange',sync);
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){
   stage.addEventListener('pointermove',e=>{
     if(paused||prefersReduced.matches)return;
     const r=stage.getBoundingClientRect();
     stage.style.setProperty('--hero-x',((e.clientX-r.left)/r.width-.5)*30+'px');
     stage.style.setProperty('--hero-y',((e.clientY-r.top)/r.height-.5)*25+'px');
   });
   stage.addEventListener('pointerleave',resetPointer);
 }
 sync();
})();
const logoProject=projects.find(p=>p.name==='Logo Collection');
const logoNames=['BID Trading','Indian Agro Products','Maharaja Capital Serve','Noor Al Afaq','Sri Vishwakarma','Deco Wood Renovation','Shazia Trends — dark','Shazia Trends — light'];
const logoGrid=document.querySelector('#logo-grid');
const logoStudio=document.querySelector('#logo-studio');
const logoSpotlight=document.querySelector('#logo-spotlight');
const logoFeature=document.querySelector('#logo-feature-button');
const logoFeatureImage=document.querySelector('#logo-feature-image');
const logoFeatureName=document.querySelector('#logo-feature-name');
const logoMotion=document.querySelector('#logo-motion');
const logoMotionLabel=document.querySelector('#logo-motion-label');
const logoMotionQuery=matchMedia('(prefers-reduced-motion: reduce)');
const logoDialog=document.querySelector('#project-dialog');
let logoIndex=0,logoPaused=logoMotionQuery.matches,logoVisible=false,logoHovered=false,logoFocus=false,logoTimer=0,logoFrame=0;
const logoDuration=4800;
const logoButtons=[];
logoProject.items.forEach((item,i)=>{
 const cell=document.createElement('div');cell.className='logo-cell';
 const b=document.createElement('button');b.type='button';b.className='logo-tile';
 b.setAttribute('aria-label','View '+logoNames[i]+' logo');
 const visual=document.createElement('div');visual.className='logo-visual';
 const img=document.createElement('img');img.src=item.src;img.alt=logoNames[i]+' logo';img.loading='lazy';
 const shine=document.createElement('div');shine.className='logo-shine';shine.setAttribute('aria-hidden','true');
 visual.append(img,shine);
 const label=document.createElement('div');label.className='logo-caption';
 const title=document.createElement('strong');title.textContent=logoNames[i];
 const icon=document.createElement('i');icon.className='logo-open';icon.textContent='+';icon.setAttribute('aria-hidden','true');
 label.append(title,icon);b.append(visual,label);
 b.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')chooseLogo(i,true)});
 b.addEventListener('focus',()=>chooseLogo(i,true));
 b.addEventListener('click',()=>{chooseLogo(i,true);openProject(logoProject,b,i)});
 logoButtons.push(b);cell.append(b);logoGrid.append(cell)
});
function logoCanCycle(){return logoVisible&&!logoPaused&&!logoMotionQuery.matches&&!logoHovered&&!logoFocus&&!document.hidden&&!logoDialog.open}
function syncLogoClock(){
 clearTimeout(logoTimer);logoTimer=0;
 logoStudio.classList.toggle('logo-motion-paused',logoPaused||logoMotionQuery.matches);
 logoStudio.classList.toggle('logo-cycle-running',logoCanCycle());
 logoMotion.setAttribute('aria-pressed',String(logoPaused||logoMotionQuery.matches));
 logoMotion.disabled=logoMotionQuery.matches;
 logoMotion.setAttribute('aria-label',logoMotionQuery.matches?'Logo animation disabled by reduced motion preference':logoPaused?'Play logo spotlight animation':'Pause logo spotlight animation');
 logoMotionLabel.textContent=logoMotionQuery.matches?'Motion off':logoPaused?'Play motion':'Pause motion';
 logoMotion.querySelector('.logo-motion-symbol').textContent=logoPaused?'▶':'Ⅱ';
 cancelAnimationFrame(logoFrame);
 document.querySelector('#logo-progress').style.animation='none';
 if(logoCanCycle()){
  logoFrame=requestAnimationFrame(()=>{document.querySelector('#logo-progress').style.animation='logo-spotlight-timer '+logoDuration+'ms linear forwards'});
  logoTimer=setTimeout(()=>chooseLogo((logoIndex+1)%logoProject.items.length,true),logoDuration);
 }
}
function chooseLogo(i,animate){
 if(i<0||i>=logoProject.items.length)return;
 const changed=logoIndex!==i;logoIndex=i;
 const item=logoProject.items[i];
 logoFeatureImage.src=item.src;logoFeatureImage.alt=logoNames[i]+' logo';logoFeatureName.textContent=logoNames[i];
 logoFeature.setAttribute('aria-label','View '+logoNames[i]+' logo in full size');
 logoButtons.forEach((b,j)=>{b.classList.toggle('logo-selected',i===j);if(i===j)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
 if(animate&&changed&&!logoPaused&&!logoMotionQuery.matches){logoSpotlight.classList.remove('logo-signal-change');void logoSpotlight.offsetWidth;logoSpotlight.classList.add('logo-signal-change')}
 syncLogoClock();
}
logoFeature.addEventListener('click',()=>openProject(logoProject,logoFeature,logoIndex));
logoMotion.addEventListener('click',()=>{logoPaused=!logoPaused;syncLogoClock()});
logoStudio.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){logoHovered=true;syncLogoClock()}});
logoStudio.addEventListener('pointerleave',()=>{logoHovered=false;syncLogoClock()});
logoStudio.addEventListener('focusin',()=>{logoFocus=true;syncLogoClock()});
logoStudio.addEventListener('focusout',e=>{if(!logoStudio.contains(e.relatedTarget)){logoFocus=false;syncLogoClock()}});
logoMotionQuery.addEventListener('change',()=>{logoPaused=logoMotionQuery.matches;syncLogoClock()});
document.addEventListener('visibilitychange',syncLogoClock);
logoDialog.addEventListener('close',syncLogoClock);
new MutationObserver(syncLogoClock).observe(logoDialog,{attributes:true,attributeFilter:['open']});
if('IntersectionObserver' in window){new IntersectionObserver(([entry])=>{logoVisible=entry.isIntersecting;syncLogoClock()},{threshold:.12}).observe(logoStudio)}else logoVisible=true;
chooseLogo(0,false);
// Dedicated, clickable portfolio collections with original project imagery.
const websiteGrid=document.querySelector('#website-grid');
function laptopMarkup(item,name){
 return '<span class="mockup-device"><span class="mockup-lid"><span class="mockup-camera" aria-hidden="true"></span><span class="mockup-display"><img src="'+item.src+'" style="object-position:'+item.position+'" alt="'+name+' — '+item.viewLabel+'" loading="lazy"></span><span class="mockup-chin" aria-hidden="true"></span></span><span class="mockup-base" aria-hidden="true"><span class="mockup-keys"></span><span class="mockup-trackpad"></span></span><span class="mockup-front-edge" aria-hidden="true"></span></span>';
}
websiteProjects.forEach(p=>{
 const card=document.createElement('article');card.className='website-card website-mockup-card';
 card.dataset.mockup=p.theme;
 const name=p.name.replace(/ Website$/,'');
 const domain=new URL(p.url).hostname;
 const sidePages=p.items.slice(1).map((item,i)=>'<span aria-hidden="true" class="website-side-page side-page-'+i+'"><span class="website-windowbar">•••</span><img src="'+item.src+'" style="object-position:'+item.position+'" alt="" loading="lazy"></span>').join('');
 card.innerHTML='<button type="button" class="website-preview website-mockup" aria-label="View '+name+' website design mockups">'+
 '<span class="mockup-domain">'+domain+'</span><span class="mockup-device-shadow" aria-hidden="true"></span>'+sidePages+
 laptopMarkup(p.items[0],name)+'<span class="portfolio-open" aria-hidden="true">+</span></button>'+
 '<div class="portfolio-card-main"><h3>'+name+'</h3><p>'+p.sub+'</p><div class="website-page-tabs" aria-label="'+name+' page previews">'+p.items.map((item,i)=>'<button type="button" data-page="'+i+'" aria-label="View '+name+' '+item.viewLabel+' mockup">'+item.shortLabel+'</button>').join('')+'</div><a class="live-link" href="'+p.url+'" target="_blank" rel="noopener noreferrer">Visit live website</a></div>';
 const preview=card.querySelector('.website-preview');preview.addEventListener('click',()=>openProject(p,preview));
 card.querySelectorAll('[data-page]').forEach(btn=>btn.addEventListener('click',()=>openProject(p,btn,Number(btn.dataset.page))));
 websiteGrid.append(card);
});
const brandingGrid=document.querySelector('#branding-grid');
projects.filter(p=>p.category==='Branding').forEach(p=>{
 const card=document.createElement('button');card.type='button';card.className='branding-card';card.setAttribute('aria-label','View '+p.name+' branding work');
 card.innerHTML='<span class="branding-artwork"><img src="'+p.cover+'" alt="'+p.name+' brand presentation mockup" loading="lazy"><span class="portfolio-open" aria-hidden="true">+</span></span><span class="portfolio-card-main"><strong>'+p.name+'</strong><span>'+p.sub+'</span></span>';
 card.addEventListener('click',()=>openProject(p,card));brandingGrid.append(card);
});
const dialog=document.querySelector('#project-dialog'), media=document.querySelector('#gallery-media'), thumbs=document.querySelector('#gallery-thumbs');
let current=null,index=0,lastFocus=null,autoPlayReels=false,socialMockupMode=true;
const socialViewControls=document.querySelector('#social-view-controls'),socialMockupButton=document.querySelector('#social-view-mockup'),socialOriginalButton=document.querySelector('#social-view-original');
const socialFormat={
 'work-78.webp':{kind:'tablet',theme:'rose',label:'Aura Nail Studio landscape banner',ratio:2,companion:'./work-77.webp'},
 'work-75.webp':{kind:'frame',theme:'violet',label:'Halloween poster',ratio:1750/2250},
 'work-76.webp':{kind:'frame',theme:'blue',label:'Grand opening poster',ratio:595/842},
 'work-77.webp':{kind:'phone',theme:'rose',label:'Aura Nail Studio social media design',ratio:1600/2400},
 'work-79.webp':{kind:'paper',theme:'cream',label:'Aura Nail Studio service price list',ratio:595/842},
 'work-80.webp':{kind:'paper',theme:'blush',label:'Aura Nail Studio service menu',ratio:1024/1536},
 'work-81.webp':{kind:'phone',theme:'gold',label:'Jumma Mubarak social media design',ratio:611/765}
};
function syncSocialView(){
 const website=current?.category==='Website';
 const active=current?.name==='Social Media & Posters';
 socialViewControls.hidden=!(active||website);dialog.classList.toggle('social-project-dialog',active);dialog.classList.toggle('website-project-dialog',website);socialOriginalButton.textContent=website?'Original screenshot':'Original artwork';
 socialMockupButton.setAttribute('aria-pressed',String(socialMockupMode));
 socialOriginalButton.setAttribute('aria-pressed',String(!socialMockupMode));
}
function socialDevice(kind,src,label,altOnly=false){
 const outer=document.createElement('div');outer.className='social-device social-device-'+kind;
 const screen=document.createElement('div');screen.className='social-screen';
 const img=document.createElement('img');img.src=src;img.alt=altOnly?'':label;
 screen.append(img);outer.append(screen);
 if(kind==='phone'){const island=document.createElement('span');island.className='social-phone-camera';island.setAttribute('aria-hidden','true');outer.append(island);const bar=document.createElement('span');bar.className='social-phone-bar';bar.setAttribute('aria-hidden','true');outer.append(bar)}
 else {const camera=document.createElement('span');camera.className='social-tablet-camera';camera.setAttribute('aria-hidden','true');outer.append(camera)}
 return outer;
}
function renderSocialMockup(item,format){
 const stage=document.createElement('div');stage.className='social-mockup-stage social-theme-'+format.theme+' social-layout-'+format.kind;stage.style.setProperty('--art-ratio',String(format.ratio));
 if(format.kind==='tablet'){
   stage.append(socialDevice('tablet',item.src,format.label+' in a landscape tablet mockup'));
   if(format.companion){const companion=socialDevice('phone',format.companion,'Coordinated Aura Nail Studio portrait design in a phone mockup');companion.classList.add('social-companion');stage.append(companion)}
 }else if(format.kind==='phone'){stage.append(socialDevice('phone',item.src,format.label+' in a phone mockup'))}
 else {
  const mounted=document.createElement('div');mounted.className='social-print social-print-'+format.kind;
  const img=document.createElement('img');img.src=item.src;img.alt=format.label+(format.kind==='frame'?' in a framed poster mockup':' on a printed menu card mockup');
  mounted.append(img);stage.append(mounted);
 }
 media.append(stage);
}
function renderWebsiteMockup(item,p){
 const stage=document.createElement('div');stage.className='website-gallery-stage website-mockup-card';stage.dataset.mockup=p.theme;
 stage.innerHTML='<div class="website-gallery-domain">'+new URL(p.url).hostname+'</div><div class="website-gallery-shadow" aria-hidden="true"></div>'+laptopMarkup(item,p.name);
 if(item.src===image(10))stage.classList.add('website-section-preview');
 media.append(stage);
}
socialMockupButton.addEventListener('click',()=>{socialMockupMode=true;syncSocialView();showItem(index)});
socialOriginalButton.addEventListener('click',()=>{socialMockupMode=false;syncSocialView();showItem(index)});

function openProject(p,b,startIndex=0,playReels=false){current=p;autoPlayReels=playReels;lastFocus=b;index=startIndex;socialMockupMode=true;syncSocialView();document.querySelector('#dialog-title').textContent=p.name;document.querySelector('#dialog-category').textContent=p.category+' · '+p.sub;document.querySelector('#dialog-description').textContent=p.description;thumbs.innerHTML='';p.items.forEach((item,i)=>{const button=document.createElement('button');button.className='thumb';button.setAttribute('aria-label',item.viewLabel?'View '+item.viewLabel.toLowerCase():'View sample '+(i+1));if(item.viewLabel)button.title=item.viewLabel;const img=document.createElement('img');img.src=item.type==='video'?item.poster:item.src;img.alt='';if(p.category==='Website'){button.classList.add('website-page-thumb');img.style.objectPosition=item.position;const caption=document.createElement('span');caption.textContent=item.shortLabel;button.append(img,caption)}else button.append(img);button.onclick=()=>showItem(i);thumbs.append(button)});dialog.showModal();document.body.style.overflow='hidden';showItem(startIndex)}
function showItem(i){index=(i+current.items.length)%current.items.length;const item=current.items[index];media.innerHTML='';const format=current.name==='Social Media & Posters'&&socialMockupMode?socialFormat[item.src.split('/').pop()]:null;const webMockup=current.category==='Website'&&socialMockupMode;media.classList.toggle('website-mockup-media',webMockup);media.classList.toggle('social-mockup-media',!!format);if(webMockup){renderWebsiteMockup(item,current)}else if(format){renderSocialMockup(item,format)}else if(item.type==='video'){const v=document.createElement('video');v.src=item.src;v.poster=item.poster;v.controls=true;v.playsInline=true;v.preload='metadata';media.append(v);if(autoPlayReels){v.play().catch(()=>{});v.addEventListener('ended',()=>{if(autoPlayReels&&dialog.open&&index<current.items.length-1)showItem(index+1)})}}else{const im=document.createElement('img');im.src=item.src;im.alt=current.name+' – '+(item.viewLabel||'sample '+(index+1));im.onload=()=>{if(im.naturalHeight/im.naturalWidth>2)im.classList.add('tall')};media.append(im)}media.scrollTop=0;document.querySelector('#gallery-count').textContent=(index+1)+' / '+current.items.length;const viewLabel=document.querySelector('#gallery-view-label');viewLabel.textContent=item.viewLabel||'';viewLabel.hidden=!item.viewLabel;const pageLink=document.querySelector('#gallery-page-link');pageLink.hidden=current.category!=='Website';if(current.category==='Website'){pageLink.href=item.url;pageLink.textContent='Visit '+(item.viewLabel.includes('section')?'website':'page')+' ↗'}thumbs.querySelectorAll('.thumb').forEach((b,j)=>{b.classList.toggle('active',j===index);b.setAttribute('aria-current',j===index?'true':'false')});dialog.querySelectorAll('.gallery-arrow').forEach(b=>b.hidden=current.items.length===1);}
dialog.querySelector('.prev').onclick=()=>showItem(index-1);dialog.querySelector('.next').onclick=()=>showItem(index+1);dialog.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{autoPlayReels=false;media.innerHTML='';document.body.style.overflow='';lastFocus?.focus()});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showItem(index-1);if(e.key==='ArrowRight')showItem(index+1)});
const nav=document.querySelector('nav'), menu=document.querySelector('.menu-toggle');menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')};document.querySelectorAll('.nav-link').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');document.querySelectorAll('.nav-link').forEach(x=>x.classList.toggle('active',x===a))}));
render();

// A continuous service wheel, built from Ruby's own portfolio thumbnails.
const serviceItems=[
  {label:'Branding',src:image(12)},
  {label:'Logo design',src:image(38),contain:true},
  {label:'Packaging',src:image(52)},
  {label:'Print design',src:image(20)},
  {label:'Web design',src:image(18)},
  {label:'Social media',src:image(78)},
  {label:'Retail design',src:image(0)},
  {label:'AI content',src:'./reel-1.jpg'},
  {label:'Meta Ads',icon:'AD',iconClass:'meta'},
  {label:'Email marketing',icon:'✉',iconClass:'email'}
];
const servicesSection=document.querySelector('#services');
const serviceScene=document.querySelector('#service-scene');
const serviceDrum=document.querySelector('#service-drum');
const serviceToggle=document.querySelector('#services-toggle');
const serviceToggleLabel=document.querySelector('#services-toggle-label');
const serviceFaces=[...serviceItems,...serviceItems];
// Match the cylinder radius to the number of faces so their edges do not overlap.
serviceScene.style.setProperty('--service-radius',`calc(var(--service-row)*${(1/(2*Math.tan(Math.PI/serviceFaces.length))).toFixed(3)})`);
serviceFaces.forEach((item,i)=>{
  const row=document.createElement('div');
  row.className='service-face'+(i%2?' service-face-accent':'');
  row.style.setProperty('--face-angle',i*360/serviceFaces.length+'deg');
  const art=document.createElement(item.icon?'span':'img');
  art.className='service-art'+(item.contain?' service-art-contain':'');
  if(item.icon){
    art.classList.add('service-art-marketing','service-art-'+item.iconClass);
    const mark=document.createElement('span');
    mark.className='service-art-mark';
    mark.textContent=item.icon;
    art.append(mark);
    art.setAttribute('aria-hidden','true');
  }else{
    art.src=item.src;
    art.alt='';
    art.decoding='async';
  }
  const title=document.createElement('span');
  title.className='service-face-title';
  title.textContent=item.label;
  row.append(art,title);serviceDrum.append(row);
});
let servicePaused=false, serviceInView=false;
function syncServiceMotion(){
  const reduced=prefersReduced.matches;
  servicesSection.classList.toggle('is-animated',!reduced);
  serviceScene.hidden=reduced;
  serviceToggle.hidden=reduced;
  servicesSection.classList.toggle('service-running',!reduced&&!servicePaused&&serviceInView&&!document.hidden);
  serviceToggle.setAttribute('aria-pressed',String(servicePaused));
  serviceToggleLabel.textContent=servicePaused?'Play motion':'Pause motion';
}
serviceToggle.addEventListener('click',()=>{servicePaused=!servicePaused;syncServiceMotion()});
new IntersectionObserver(([entry])=>{serviceInView=entry.isIntersecting;syncServiceMotion()},{threshold:0.08}).observe(servicesSection);
prefersReduced.addEventListener('change',syncServiceMotion);
document.addEventListener('visibilitychange',syncServiceMotion);
syncServiceMotion();

// Ruby's custom typographic end-card: original geometric pattern rendered
// inside an oversized wordmark. Each sheet flips around its horizontal hinge.
(()=>{
 const canvas=document.querySelector('#footer-wordmark');
 const wordmark=canvas.parentElement;
 const button=document.querySelector('#footer-motion');
 const label=document.querySelector('#footer-motion-label');
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 const W=1600,H=552;
 const artwork=document.createElement('canvas');
 artwork.width=W;artwork.height=H;
 const a=artwork.getContext('2d');
 const mask=document.createElement('canvas');
 mask.width=W;mask.height=H;
 const m=mask.getContext('2d');
 if(!a||!m)return;

 // Create the type mask with its own bold, wide proportions.
 const font='900 400px "Arial Black", Arial, Helvetica, sans-serif';
 m.font=font;
 const metrics=m.measureText('RUBY');
 const ascent=metrics.actualBoundingBoxAscent||290,descent=metrics.actualBoundingBoxDescent||5;
 const targetW=1360,targetH=405;
 const sx=targetW/metrics.width,sy=targetH/(ascent+descent);
 m.save();m.translate((W-targetW)/2,(H-targetH)/2);
 m.scale(sx,sy);m.fillStyle='#fff';m.strokeStyle='#fff';m.lineWidth=23;m.lineJoin='round';m.font=font;
 m.strokeText('RUBY',0,ascent);m.fillText('RUBY',0,ascent);m.restore();

 // Original graphic vocabulary: concentric arcs, grid cells, diamonds,
 // and fine rule marks in a warm ruby-to-coral palette.
 const grad=a.createLinearGradient(0,0,W,H);
 grad.addColorStop(0,'#f95a46');grad.addColorStop(.43,'#d72e48');grad.addColorStop(1,'#ff8150');
 a.fillStyle=grad;a.fillRect(0,0,W,H);
 a.lineWidth=3; a.lineCap='round'; a.lineJoin='round';
 for(let i=0;i<24;i++){
  const x=(i*193+76)%W,y=(i*149+52)%H;
  a.strokeStyle=i%2?'#ffdbacbb':'#ffb9829c';
  a.save();a.translate(x,y);a.rotate((i%5-2)*.18);
  for(let r=20;r<88;r+=14){a.beginPath();a.arc(0,0,r,0.15,Math.PI*1.6);a.stroke()}
  a.restore();
 }
 a.strokeStyle='#ffe4b0a6';a.lineWidth=2.2;
 for(let i=0;i<33;i++){
  const x=(i*133+38)%W,y=(i*97+34)%H;
  a.save();a.translate(x,y);a.rotate(Math.PI/4);
  a.strokeRect(-14,-14,28,28);
  a.beginPath();a.moveTo(-23,0);a.lineTo(23,0);a.moveTo(0,-23);a.lineTo(0,23);a.stroke();a.restore();
 }
 a.fillStyle='#ffead2a0';
 for(let k=0;k<6;k++){
  let ox=(k*281+36)%W,oy=(k*183+20)%H;
  for(let y=0;y<5;y++)for(let x=0;x<7;x++){
   a.beginPath();a.arc(ox+x*9,oy+y*9,1.9,0,Math.PI*2);a.fill();
  }
 }
 a.strokeStyle='#ffba90bb';a.lineWidth=2.4;
 for(let i=0;i<12;i++){
  let x=(i*167+120)%W,y=(i*83+17)%H;
  a.beginPath();a.moveTo(x,y);a.lineTo(x+35,y+24);a.lineTo(x+69,y-10);a.lineTo(x+115,y+19);a.stroke();
 }
 a.globalCompositeOperation='destination-in';a.drawImage(mask,0,0);a.globalCompositeOperation='source-over';

 // Build five independently layered, two-sided sheets from the original
 // wordmark. Their shared horizontal axis makes them turn vertically.
 const source=artwork.toDataURL('image/png');
 const stack=document.createElement('span');
 stack.className='footer-page-stack';stack.setAttribute('aria-hidden','true');
 const deck=document.createElement('span');deck.className='footer-page-deck';
 stack.append(deck);
 const makeImage=className=>{
  const img=document.createElement('img');img.className=className;
  img.src=source;img.alt='';img.draggable=false;return img;
 };
 deck.append(makeImage('footer-page-base'));
 for(let i=0;i<4;i++){
  const sheet=document.createElement('span');sheet.className='footer-page-sheet';
  sheet.style.setProperty('--page-depth',(i*11-12)+'px');
  sheet.style.setProperty('--page-delay',(-i*1.02-.35)+'s');
  sheet.append(makeImage('footer-page-front'),makeImage('footer-page-back'));
  deck.append(sheet);
 }
 wordmark.append(stack);
 let paused=false,inView=false;
 function resize(){
  const box=canvas.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,2);
  if(!box.width||!box.height)return;
  canvas.width=Math.min(2400,Math.round(box.width*ratio));
  canvas.height=Math.min(1000,Math.round(box.height*ratio));
  ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  ctx.clearRect(0,0,W,H);ctx.drawImage(artwork,0,0);
  wordmark.classList.add('is-ready');
 }
 function sync(){
  const reduced=prefersReduced.matches;
  button.hidden=reduced;
  button.setAttribute('aria-pressed',String(paused));
  label.textContent=paused?'Play motion':'Pause motion';
  wordmark.classList.toggle('has-page-stack',!reduced);
  wordmark.classList.toggle('pages-running',!paused&&!reduced&&inView&&!document.hidden);
 }
 button.addEventListener('click',()=>{paused=!paused;sync()});
 new ResizeObserver(resize).observe(canvas);
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()},{threshold:.05}).observe(wordmark);
 prefersReduced.addEventListener('change',sync);
 document.addEventListener('visibilitychange',sync);
 resize();sync();
})();

// An original animated typography field. The shader applies a soft radial
// ripple and rotational lens to a repeatable text texture, with pointer input.
(()=>{
 const section=document.querySelector('#contact');
 let canvas=document.querySelector('#contact-pattern');
 const pauseButton=document.querySelector('#contact-motion-toggle');
 const pauseLabel=document.querySelector('#contact-motion-label');
 if(!section||!canvas||!pauseButton)return;
 const tile=document.createElement('canvas');
 tile.width=1024;tile.height=256;
 const textContext=tile.getContext('2d');
 if(!textContext)return;
 function paintTile(){
  textContext.clearRect(0,0,tile.width,tile.height);
  textContext.fillStyle='#fff';
  textContext.font='600 92px "JetBrains Mono", monospace';
  textContext.textBaseline='middle';
  for(const [y,offset] of [[66,40],[194,552]]){
   for(let i=-1;i<=1;i++)textContext.fillText("LET'S CONNECT",offset+i*1024,y);
  }
 }
 paintTile();

 let gl=null,graphics=null,fallback=null;
 try{
  gl=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});
  if(!gl)throw Error('WebGL unavailable');
  const vertex=`
   attribute vec2 a_position;
   varying vec2 v_uv;
   void main(){v_uv=(a_position+1.0)*0.5;gl_Position=vec4(a_position,0.0,1.0);}
  `;
  const fragment=`
   precision mediump float;
   varying vec2 v_uv;
   uniform vec2 u_size;
   uniform vec2 u_center;
   uniform float u_time;
   uniform float u_motion;
   uniform sampler2D u_pattern;
   void main(){
    vec2 px=vec2(v_uv.x,1.0-v_uv.y)*u_size;
    float unit=min(u_size.x,u_size.y);
    vec2 delta=px-u_center*u_size;
    float radius=length(delta);
    float r=radius/max(unit,1.0);
    vec2 normal=delta/max(radius,1.0);
    vec2 tangent=vec2(-normal.y,normal.x);
    float env=exp(-4.9*r*r);
    float wave=sin(r*25.0-u_time*2.0);
    vec2 ripple=normal*(wave*unit*0.078)+tangent*(sin(r*14.0+u_time*1.35)*unit*0.09);
    vec2 warp=px+u_motion*env*ripple;
    warp+=u_motion*env*unit*0.018*vec2(sin(px.y/unit*15.0+u_time),cos(px.x/unit*12.0-u_time*0.85));
    float tileWidth=clamp(u_size.x*0.29,275.0,490.0);
    vec2 patternSize=vec2(tileWidth,tileWidth*0.25);
    vec2 st=fract((warp+vec2(u_time*9.0*u_motion,0.0))/patternSize);
    float ink=texture2D(u_pattern,st).a;
    vec3 base=vec3(0.087,0.097,0.091);
    vec3 foreground=vec3(0.24,0.254,0.242);
    gl_FragColor=vec4(mix(base,foreground,ink),1.0);
   }
  `;
  const shader=(type,source)=>{
   let sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error('Pattern shader could not compile');
   return sh;
  };
  const program=gl.createProgram();
  gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));
  gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Pattern shader could not link');
  gl.useProgram(program);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
  const at=gl.getAttribLocation(program,'a_position');
  gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
  const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
  const uniforms={size:gl.getUniformLocation(program,'u_size'),center:gl.getUniformLocation(program,'u_center'),time:gl.getUniformLocation(program,'u_time'),motion:gl.getUniformLocation(program,'u_motion')};
  gl.uniform1i(gl.getUniformLocation(program,'u_pattern'),0);
  graphics={uniforms,texture};
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tile);
 }catch(error){
  // 2D fallback for devices where WebGL is unavailable.
  const replacement=canvas.cloneNode(false);canvas.replaceWith(replacement);canvas=replacement;
  fallback=canvas.getContext('2d');gl=null;graphics=null;
 }
 let width=1,height=1,elapsed=0,frameId=0,last=null,inView=false,paused=false;
 let target={x:.5,y:.5},center={x:.5,y:.5},pointerActive=false;
 const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
 function draw(){
  const motion=prefersReduced.matches?0:1;
  if(!pointerActive){
   target.x=.5+.08*Math.sin(elapsed*.41);
   target.y=.51+.07*Math.cos(elapsed*.33);
  }
  center.x+=(target.x-center.x)*.085;center.y+=(target.y-center.y)*.085;
  if(graphics){
   const u=graphics.uniforms;
   gl.viewport(0,0,canvas.width,canvas.height);
   gl.uniform2f(u.size,width,height);
   gl.uniform2f(u.center,center.x,center.y);
   gl.uniform1f(u.time,elapsed);
   gl.uniform1f(u.motion,motion);
   gl.drawArrays(gl.TRIANGLES,0,6);
  }else if(fallback){
   const f=fallback,tw=clamp(width*.29,275,490),th=tw*.25,unit=Math.min(width,height);
   f.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
   f.fillStyle='#161917';f.fillRect(0,0,width,height);
   f.globalAlpha=.155;
   for(let y=-th;y<height+th;y+=th){
    for(let x=-tw-(elapsed*9*motion)%tw;x<width+tw;x+=tw){
     const dx=x+tw/2-center.x*width,dy=y+th/2-center.y*height,r=Math.hypot(dx,dy)/unit,env=Math.exp(-4.9*r*r);
     f.save();f.translate(x+tw/2,y+th/2);f.rotate(motion*env*.16*Math.sin(r*19-elapsed*2));f.scale(1+motion*.15*env*Math.sin(r*14+elapsed),1+motion*.15*env*Math.cos(r*14-elapsed));
     f.drawImage(tile,-tw/2,-th/2,tw,th);f.restore();
    }
   }
   f.globalAlpha=1;
  }
 }
 function resize(){
  const rect=section.getBoundingClientRect();width=Math.max(1,rect.width);height=Math.max(1,rect.height);
  const ratio=Math.min(devicePixelRatio||1,1.5,1920/width,1200/height);
  canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);draw();
 }
 function animate(now){
  frameId=0;
  if(!inView||paused||document.hidden||prefersReduced.matches){last=null;return}
  if(last===null){last=now;draw()}
  else if(now-last>=26){elapsed+=Math.min(0.08,(now-last)/1000);last=now;draw()}
  frameId=requestAnimationFrame(animate);
 }
 function sync(){
  pauseButton.hidden=prefersReduced.matches;
  pauseButton.setAttribute('aria-pressed',String(paused));
  pauseLabel.textContent=paused?'Play motion':'Pause motion';
  if(inView&&!paused&&!document.hidden&&!prefersReduced.matches){
   if(!frameId){last=null;frameId=requestAnimationFrame(animate)}
  }else{
   if(frameId)cancelAnimationFrame(frameId);frameId=0;last=null;
   if(prefersReduced.matches)draw();
  }
 }
 section.addEventListener('pointermove',event=>{
  const bounds=section.getBoundingClientRect();
  target={x:clamp((event.clientX-bounds.left)/bounds.width,0,1),y:clamp((event.clientY-bounds.top)/bounds.height,0,1)};pointerActive=true;
 });
 section.addEventListener('pointerleave',()=>{pointerActive=false});
 pauseButton.addEventListener('click',()=>{paused=!paused;sync()});
 new ResizeObserver(resize).observe(section);
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()},{threshold:.03}).observe(section);
 prefersReduced.addEventListener('change',sync);
 document.addEventListener('visibilitychange',sync);
 document.fonts.ready.then(()=>{
  paintTile();
  if(graphics){gl.bindTexture(gl.TEXTURE_2D,graphics.texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tile)}
  draw();
 });
 resize();sync();
})();

// Dedicated showreel stage using the exact two uploaded portrait videos.
(()=>{
 const panel=document.querySelector('#showreel');
 if(!panel)return;
 const reels=projects.find(p=>p.name==='AI Creative Reels');
 if(!reels)return;
 const previewVideos=[...panel.querySelectorAll('.reel-preview video')];
 const togglePreview=document.querySelector('#showreel-motion-toggle');
 const toggleLabel=document.querySelector('#showreel-motion-label');
 const play=document.querySelector('#showreel-play');
 let inView=false,previewPaused=false;
 previewVideos.forEach(v=>{v.muted=true;v.defaultMuted=true});
 function syncPreviews(){
  const reduced=prefersReduced.matches;
  const shouldPlay=inView&&!previewPaused&&!reduced&&!dialog.open&&!document.hidden;
  previewVideos.forEach(v=>{if(shouldPlay)v.play().catch(()=>{});else v.pause()});
  togglePreview.hidden=reduced;
  togglePreview.setAttribute('aria-pressed',String(previewPaused));
  toggleLabel.textContent=previewPaused?'Play previews':'Pause previews';
 }
 function playReel(from,start){
  previewVideos.forEach(v=>v.pause());
  openProject(reels,from,start,true);
 }
 play.addEventListener('click',()=>playReel(play,0));
 panel.querySelectorAll('[data-reel]').forEach(b=>b.addEventListener('click',()=>playReel(b,Number(b.dataset.reel))));
 togglePreview.addEventListener('click',()=>{previewPaused=!previewPaused;syncPreviews()});
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;syncPreviews()},{threshold:.15}).observe(panel);
 new MutationObserver(syncPreviews).observe(dialog,{attributes:true,attributeFilter:['open']});
 document.addEventListener('visibilitychange',syncPreviews);
 prefersReduced.addEventListener('change',syncPreviews);
 syncPreviews();
})();

// Pointer-responsive portrait depth; the visual remains static for reduced motion and touch.
(()=>{
 const shell=document.querySelector('.about-portrait-shell');
 const card=document.querySelector('#about-portrait');
 if(!shell||!card)return;
 const canHover=matchMedia('(hover: hover) and (pointer: fine)');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0;
 function reset(){
  cancelAnimationFrame(frame);
  card.style.removeProperty('--portrait-rx');
  card.style.removeProperty('--portrait-ry');
  card.style.removeProperty('--portrait-x');
  card.style.removeProperty('--portrait-y');
 }
 shell.addEventListener('pointermove',e=>{
  if(!canHover.matches||reduced.matches||e.pointerType==='touch')return;
  const bounds=shell.getBoundingClientRect();
  if(!bounds.width||!bounds.height)return;
  const x=Math.max(0,Math.min(1,(e.clientX-bounds.left)/bounds.width));
  const y=Math.max(0,Math.min(1,(e.clientY-bounds.top)/bounds.height));
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(()=>{
   card.style.setProperty('--portrait-rx',((.5-y)*9).toFixed(2)+'deg');
   card.style.setProperty('--portrait-ry',((x-.5)*9).toFixed(2)+'deg');
   card.style.setProperty('--portrait-x',(x*100).toFixed(1)+'%');
   card.style.setProperty('--portrait-y',(y*100).toFixed(1)+'%');
  });
 },{passive:true});
 shell.addEventListener('pointerleave',reset);
 shell.addEventListener('pointercancel',reset);
 canHover.addEventListener('change',reset);
 reduced.addEventListener('change',reset);
})();

// Continuous horizontal testimonial orbit. Only the two original quotes are
// accessible to assistive technology; visual replicas fill the circular track.
(()=>{
 const section=document.querySelector('#feedback');
 const scene=document.querySelector('#feedback-scene');
 const ring=document.querySelector('#feedback-ring');
 const controls=document.querySelector('#feedback-controls');
 if(!section||!scene||!ring||!controls)return;
 const originals=[...ring.querySelectorAll('.feedback-card')];
 if(originals.length!==2)return;
 const previous=document.querySelector('#feedback-prev');
 const next=document.querySelector('#feedback-next');
 const toggle=document.querySelector('#feedback-toggle');
 const toggleLabel=document.querySelector('#feedback-toggle-label');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const pointer=matchMedia('(hover: hover) and (pointer: fine)');
 const small=matchMedia('(max-width:760px)');
 const count=8,step=360/count;
 let angle=-step/2,frame=0,last=null,paused=false,hovered=false,inView=false,stepMotion=null,enabled=false;
 function draw(){ring.style.setProperty('--feedback-angle',angle.toFixed(3)+'deg')}
 function resize(){
  if(!enabled)return;
  const w=scene.clientWidth;
  if(!w)return;
  const cardW=small.matches?Math.min(330,w*.82):Math.min(380,Math.max(250,w*.29));
  const height=small.matches?Math.max(400,Math.min(440,cardW*1.36)):Math.max(430,Math.min(494,cardW*1.38));
  const radius=(cardW+12)/(2*Math.tan(Math.PI/count));
  scene.style.setProperty('--feedback-card-width',cardW.toFixed(1)+'px');
  scene.style.setProperty('--feedback-radius',radius.toFixed(1)+'px');
  scene.style.setProperty('--feedback-card-height',height.toFixed(1)+'px');
 }
 function stop(){
  if(frame)cancelAnimationFrame(frame);
  frame=0;last=null
 }
 function animate(now){
  frame=0;
  const dt=last===null?0:Math.min(80,now-last);
  last=now;
  if(stepMotion){
   if(stepMotion.start===null)stepMotion.start=now;
   const t=Math.min(1,(now-stepMotion.start)/650);
   const ease=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
   angle=stepMotion.from+(stepMotion.to-stepMotion.from)*ease;
   if(t>=1)stepMotion=null;
  }else if(!paused&&!hovered){angle-=dt*.0065}
  if(!stepMotion&&Math.abs(angle)>3600)angle%=360;
  draw();syncMotion()
 }
 function syncMotion(){
  const active=enabled&&inView&&!document.hidden&&(stepMotion||(!paused&&!hovered));
  if(active){if(!frame)frame=requestAnimationFrame(animate)}
  else stop();
 }
 function updateControl(){
  toggle.setAttribute('aria-pressed',String(paused));
  toggleLabel.textContent=paused?'Play motion':'Pause motion';
 }
 function init(){
  if(enabled||reduced.matches)return;
  enabled=true;paused=false;hovered=false;stepMotion=null;angle=small.matches?0:-step/2;
  for(let i=0;i<count;i++){
   const card=i<originals.length?originals[i]:originals[i%originals.length].cloneNode(true);
   if(i>=originals.length){
    card.setAttribute('aria-hidden','true');card.classList.add('feedback-replica');ring.append(card)
   }
   card.style.setProperty('--feedback-face',(i*step)+'deg')
  }
  section.classList.add('feedback-orbit');
  controls.hidden=false;
  resize();draw();updateControl();syncMotion()
 }
 function disable(){
  stop();enabled=false;stepMotion=null;
  ring.querySelectorAll('.feedback-replica').forEach(card=>card.remove());
  originals.forEach(card=>card.style.removeProperty('--feedback-face'));
  section.classList.remove('feedback-orbit');controls.hidden=true
 }
 function go(direction){
  if(!enabled)return;
  paused=true;
  const target=direction<0?Math.ceil(angle/step-1e-5)*step-step:Math.floor(angle/step+1e-5)*step+step;
  stepMotion={from:angle,to:target,start:null};last=null;
  updateControl();syncMotion()
 }
 previous.addEventListener('click',()=>go(1));
 next.addEventListener('click',()=>go(-1));
 toggle.addEventListener('click',()=>{
  paused=!paused;stepMotion=null;last=null;updateControl();syncMotion()
 });
 scene.addEventListener('pointerenter',event=>{
  if(pointer.matches&&event.pointerType!=='touch'){hovered=true;syncMotion()}
 });
 scene.addEventListener('pointerleave',()=>{hovered=false;syncMotion()});
 scene.addEventListener('pointercancel',()=>{hovered=false;syncMotion()});
 document.addEventListener('visibilitychange',syncMotion);
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;syncMotion()},{threshold:.05}).observe(scene);
 else inView=true;
 if('ResizeObserver' in window)new ResizeObserver(resize).observe(scene);
 else window.addEventListener('resize',resize,{passive:true});
 reduced.addEventListener('change',()=>{if(reduced.matches)disable();else init()});
 small.addEventListener('change',()=>{if(enabled){stepMotion=null;angle=small.matches?Math.round(angle/step)*step:Math.round(angle/step)*step-step/2;resize();draw()}});
 init();
})();
