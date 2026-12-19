 mode='mission';game=type;round=score=0;started=Date.now();questions=planSession(game);
 document.body.className='trip '+type;screen('play');stopSpeech();unlockChime();startMusic();
 $('guide').dataset.name=names[friend];mountFriend($('guide'),'P03');stars();syncSong();
 const [title,mission]=missions[type];
 $('gameLabel').textContent=title;
 scene('intro');progress();
 const poster={count:()=>beast(3),match:()=>beast(5),color:()=>pick(1,1),shape:()=>piece('star')}[type]();
 poster.classList.add('poster');field.append(poster);
 promptLine("Hi! I'm "+names[friend]+". "+mission,'greeting');
 advance("Let's go!",makeQuestion);
}
const missions={
 count:['Dinosaur Rescue',"Let's help the lost dinos get home!",'The dinos are safe!'],
 match:['Dino Discovery',"Let's find out who's hiding!",'You found every friend!'],
 color:['Rainbow Adventure',"Let's bring the colors back!",'The rainbow is back!'],
 shape:['Shape Builder',"Let's build with shapes!",'You built a little town!']
};
const field=$('field'),forward=$('forward');
let currentKind,step,after,roundToken=0,rescued=0,collection=[];
function syncSong(){
 $('song').textContent=musicMuted?'♫ ×':'♫';
 $('song').setAttribute('aria-pressed',String(!musicMuted));
}
$('song').onclick=()=>{musicButton.onclick();startMusic()};
function node(tag,cls,text){
 const el=document.createElement(tag);el.className=cls;if(text!=null)el.textContent=text;return el
}
function scene(next){
 step=next;$('play').dataset.step=next;roundToken++;locked=false;
 field.replaceChildren();after=null;forward.hidden=true;$('note').textContent='';
}
function progress(){
 $('roundLabel').textContent=step==='intro'?'':(round+1)+' / '+SESSION_LENGTH;
 $('trail').replaceChildren(...Array.from({length:SESSION_LENGTH},(_,i)=>node('i',i<score?'lit':'')));
}
function advance(label,fn){forward.textContent=label;after=fn;forward.hidden=false}
forward.onclick=()=>{
 if(mode!=='mission'||!after)return;
 const fn=after;after=null;forward.hidden=true;fn()
};
function promptLine(text,kind='instruction'){
 currentQuestion=text;currentKind=kind;$('question').textContent=text;
 $('hear').setAttribute('aria-label','Listen. '+text);speak(text,kind)
}
$('hear').onclick=()=>{if(mode==='mission'&&questions)speak(currentQuestion,currentKind)};
$('back').onclick=$('finishHome').onclick=goHome;
$('again').onclick=()=>start(game);
document.querySelectorAll('[data-game]').forEach(b=>b.addEventListener('click',()=>start(b.dataset.game)));
function interactive(label,cls,artwork,fn){
 const el=node('button',cls),token=roundToken;
 el.setAttribute('aria-label',label);el.append(artwork);
 el.onclick=()=>{
  if(token!==roundToken||locked||mode!=='mission'||!questions||el.disabled||!field.contains(el))return;
  fn(el)
 };
 return el
}
function beast(i){
 if(i===-1){const el=node('i','relic');el.style.backgroundImage='url('+art.egg2+')';return el}
 const el=node('i','beast');
 el.style.setProperty('--x',i%3*50+'%');el.style.setProperty('--y',i<3?'0%':'100%');return el
}
function pick(col,row){
 const el=node('i','pick');
 el.style.setProperty('--x',col*100/3+'%');el.style.setProperty('--y',row*50+'%');return el
}
function sayResult(text,kind){
 $('note').textContent=text;speak(text,kind)
}
function miss(el){
 el.classList.remove('miss');void el.offsetWidth;el.classList.add('miss');
 pose('E06');sayResult(pickPhrase('retry'),'retry')
}
function win(el,detail){
 if(locked||mode!=='mission'||!questions)return;
 locked=true;score++;total++;persist();stars();progress();
 for(const choice of field.querySelectorAll('button')){
  choice.disabled=true;
  if(choice===el)choice.classList.add('win');
  else if(!choice.classList.contains('tagged'))choice.classList.add('dim')
 }
 pose('E03');sayResult(pickPhrase('correct')+' '+detail,'correct');chime(false);
 advance(lastRound(round)?'See stars':'Next ➜',()=>{
  if(lastRound(round)){
   questions=null;started=0;mode='prize';screen('finished');mountFriend($('friendReward'),'P09');
   const message=missions[game][2];
   $('victory').textContent=message;$('earnedStars').textContent='★'.repeat(score);
   $('completionText').textContent='You earned '+score+' stars!';
   $('keepsake').replaceChildren(...collection);
   speak(message+' '+$('completionText').textContent,'completion');chime(true);
  }else{round++;makeQuestion()}
 })
}
function makeQuestion(){
 if(!round){rescued=0;collection=[]}
 scene('playing');progress();pose('P05');
 ({count:rescue,shape:construct,match:discover,color:hunt})[game](questions[round])
}
// Tag each individual once. The number stones appear only after the last rescue.
function rescue({target,options}){
 const refuge=svg('<path d="M3 48Q60 28 117 48Q59 60 3 48" fill="#69ad45"/><path d="M30 20H90V47H30Z" fill="#ffd77b" stroke="#15584a" stroke-width="3"/><path d="M18 23L60 2 102 23Z" fill="#f48544" stroke="#15584a" stroke-width="3" stroke-linejoin="round"/><path d="M47 48V36a13 13 0 0 1 26 0V48" fill="#22584b"/><path d="M57 15q-6-8 3-6q9-2 3 6l-3 3z" fill="#fff"/>','0 0 120 55');
 refuge.id='refuge';field.append(refuge);
 const herd=node('div',target>3?'herd many':'herd');field.append(herd);
 const species=shuffle([0,1,2,3,4,5]);let tagged=0;
 promptLine(round<2?'Tap each little dino.':'Find and tap every dino!');
 for(let i=0;i<target;i++){
  const child=interactive('Dinosaur '+(i+1),'item',beast(species[i]),el=>{
   el.disabled=true;el.classList.add('tagged');el.append(node('b','',++tagged));
   pose('E03');
   const word=['','One','Two','Three','Four','Five'][tagged];
   if(tagged!==target){sayResult(word+'!','vocabulary');return}
   $('note').textContent='';pose('P05');promptLine(word+'! How many dinos?','question');
   const stones=node('div','line numbers');herd.after(stones);
   for(const n of options)stones.append(interactive(String(n),'stone',String(n),button=>{
    if(n!==target)return miss(button);
    rescued+=target;collection.push(beast(species[0]));
    const home=refuge.getBoundingClientRect();
    for(const [i,d] of [...herd.children].entries()){
     const box=d.getBoundingClientRect();
     d.style.setProperty('--dx',home.left+home.width/2-box.left-box.width/2+'px');
     d.style.setProperty('--dy',home.top+home.height*.7-box.top-box.height/2+'px');
     d.style.animationDelay=i*.1+'s';d.classList.add('saved')
    }
    refuge.classList.add('safe');
    win(button,lastRound(round)?'Everyone is home!':rescued+' safe so far!')
   }))
  });
  herd.append(child)
 }
}
const finds={
 'T-Rex':[3,'I have tiny arms.','It had big teeth!'],
 Brontosaurus:[4,'I have a long neck.','It ate plants.'],
 Triceratops:[5,'I have three horns.','It had a big frill.'],
 'Dinosaur egg':[-1,'I have a shell.','Baby dinos hatched from eggs!']
};
function discover({target,options}){
 const [idx,hint,fact]=finds[target.name],image=beast(idx);
 promptLine('Tap the shadow to explore!');
 const hidden=interactive('Reveal a clue','item mystery shadowed',image,btn=>{
  btn.disabled=true;btn.classList.remove('shadowed');btn.classList.add('reveal');
  if(round>=2)btn.classList.add('peek');
  if(round>=4)btn.classList.add('shadowed');
  promptLine(hint+' Can you find me?','question');pose('P05');
  const row=node('div','line');field.append(row);
  for(const option of options){
   const b=interactive(option.name,'item',beast(finds[option.name][0]),choice=>{
    if(option!==target)return miss(choice);
    btn.classList.remove('peek','shadowed');image.classList.add('reveal');
    collection.push(beast(idx));win(choice,target.name+'! '+fact);btn.classList.remove('dim')
   });
   b.append(node('b','',option.name));row.append(b)
  }
 });
 field.append(hidden)
}
// Geometry is shared between the movable blocks and the matching sockets.
const outlines={
 square:'<rect x="5" y="5" width="90" height="90" rx="3"/>',
 triangle:'<path d="M50 5 96 92H4Z"/>',circle:'<circle cx="50" cy="50" r="45"/>',
 star:'<path d="M50 3 64 34 97 38 72 61 79 95 50 78 21 95 28 61 3 38 36 34Z"/>'
};
const paints={circle:'#4dc7fa',triangle:'#ff7653',square:'#89d642',star:'#ffd128'};
function svg(content,box='0 0 100 100'){
 const el=document.createElementNS('http://www.w3.org/2000/svg','svg');
 el.setAttribute('viewBox',box);el.setAttribute('aria-hidden','true');el.innerHTML=content;return el
}
function block(name,state='solid'){
 return '<g stroke-linejoin="round" stroke-width="5" stroke="#124a44" fill="'+(state==='solid'?paints[name]:state==='now'?'#fffbd3':'#e5efdd')+'" '+(state==='solid'?'':'stroke-dasharray="9 6"')+'>'+outlines[name]+'</g>'
}
function piece(name){
 const el=svg(block(name));el.classList.add('piece');return el
}
function construct({target,options}){
 const house=round%2===0,object=house?'house':'train';
 const slots=house?{square:[93,84,120],triangle:[87,-18,132],circle:[155,126,44],star:[221,7,63]}:
 {square:[165,14,115],triangle:[29,53,72],circle:[166,111,85],star:[186,32,70]};
 const extras=shuffle(shapes.filter(s=>s!==target)).slice(0,Math.floor(round/2));
 const parts=[target,...extras].map(s=>s.name);
 // Place structural components before their decorative inlays.
 parts.sort((a,b)=>Object.keys(slots).indexOf(a)-Object.keys(slots).indexOf(b));
 let index=0;
 const picture=svg('','0 -20 310 230');picture.id='picture';field.append(picture);
 const row=node('div','line tiles');field.append(row);
 function paint(){
  let drawing='<ellipse cx="155" cy="194" rx="142" ry="9" fill="#346430" opacity=".32"/>';
  if(!house)drawing+='<g stroke="#124a44" stroke-width="5" fill="#f29a39"><rect x="30" y="95" width="246" height="54" rx="10"/><circle cx="88" cy="154" r="38" fill="#42b7ef"/><path d="M153 20V6H290V20Z" fill="#f56647"/></g>';
  for(const [name,[x,y,size]] of Object.entries(slots)){
   const j=parts.indexOf(name);
   const state=j<index?'solid':j===index?'now':'later';
   drawing+='<g transform="translate('+x+' '+y+') scale('+size/100+')" opacity="'+(state==='later'?.55:1)+'">'+block(name,state)+'</g>'
  }
  if(house)drawing+='<path d="M112 196V148Q130 127 148 148V196Z" stroke="#124a44" stroke-width="4" fill="#c57638"/><circle cx="140" cy="172" r="3" fill="gold"/>';
  picture.innerHTML=drawing
 }
 function assemble(){
  paint();row.replaceChildren();
  const need=parts[index];
  promptLine((index?'Now add the ':('Build a '+object+'! Tap the '))+need+'!');
  const tiles=need===target.name?options:shuffle([shapes.find(s=>s.name===need),...shuffle(shapes.filter(s=>s.name!==need)).slice(0,2)]);
  for(const s of tiles)row.append(interactive(s.name,'item',piece(s.name),el=>{
   if(s.name!==need)return miss(el);
   index++;$('note').textContent='';
   if(index===parts.length){
    paint();picture.classList.add('complete');collection.push(piece(target.name));win(el,'You built a '+object+'!')
   }else{pose('E03');assemble()}
   picture.children[Object.keys(slots).indexOf(need)+(house?1:2)].classList.add('placed')
  }))
 }
 assemble()
}
function hunt({target,options}){
 const positions=[[16,28],[50,70],[84,32]];
 const kind=round%3;
 const item=['flower','butterfly','balloon'];
 const arc=svg('','0 0 240 124');arc.id='bow';field.append(arc);
 function rainbow(n){
  arc.innerHTML=['#ff5448','#ff982e','#ffda23','#62cc4a','#45b5ff','#9467f3'].map((c,i)=>{
   const r=112-i*16;
   return '<path d="M'+(120-r)+' 120a'+r+' '+r+' 0 0 1 '+(r*2)+' 0" fill="none" stroke="'+(i<n?c:'#ffffff60')+'" stroke-width="15"/>'
  }).join('')
 }
 rainbow(round);
 const selected=options.indexOf(target);
 const rows=round<2?[kind,kind,kind]:shuffle(round<4?[kind,kind,(kind+1)%3]:[0,1,2]);
 const at=rows.indexOf(kind);[rows[at],rows[selected]]=[rows[selected],rows[at]];
 promptLine('Find the '+target.name+' '+item[rows[selected]]+'!');
 if(round<2){const dot=node('i','sample');dot.style.background=swatches[eggNames.indexOf(target.name)];$('question').prepend(dot)}
 options.forEach((s,i)=>{
  const column=['red','blue','green','yellow'].indexOf(s.name);
  const b=interactive(s.name+' '+item[rows[i]],'item hunt',pick(column,rows[i]),button=>{
   if(s!==target)return miss(button);
   rainbow(round+1);collection.push(pick(column,rows[i]));win(button,'You found '+target.name+'!')
  });
  b.style.setProperty('--left',positions[i][0]+'%');b.style.setProperty('--top',positions[i][1]+'%');
  b.style.setProperty('--delay',(-i*.7)+'s');field.append(b)
 })
}
