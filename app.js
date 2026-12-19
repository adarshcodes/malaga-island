const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const arrow = '<svg aria-hidden="true" class="diag"><use href="#arrow"/></svg>';
const museum = 'https://mainestatemuseum.org/learn/classroom-resources/malaga-islands/';
const coast = 'https://www.mcht.org/preserve/malaga/';
const report = 'https://mainestatemuseum.org/wp-content/uploads/2025/08/MalagaCurriculumOverview_-2025-Update.pdf';
const marker = 'https://www.mcht.org/impact-stories/news-and-publications/press-releases/malaga-island-listed-on-national-register-of-historic-places/';
const stories = [
  ['Laura Harrison’s family story','Video · Maine State Museum','Laura Harrison shares her family’s history in a recording made for the museum’s exhibition on Malaga Island.','https://mainestatemuseum.org/news-videos-and-stories/malaga-island-descendant-laura-harrison-shares-her-familys-story/'],
  ['Families gather in Phippsburg','Reporting · Spectrum News, 2025','At a gathering of descendants, Khamani Harrison recalls how a museum exhibition opened a conversation with her grandmother.','https://spectrumlocalnews.com/me/maine/human-interest/2025/08/08/maine-s-malaga-island-descendants-gather-to-share-stories--plan-for-the-future'],
  ['Remembering at Pineland','Reporting · Maine Public, 2017','Descendants reflect on the dedication of a monument to the people forcibly removed from Malaga Island.','https://www.mainepublic.org/maine/2017-07-17/monument-to-those-forcibly-removed-from-coastal-island-dedicated-at-pineland']
];
const events = [
 ['1860s','Life on the island','Families made their homes on the northern end of Malaga Island. The water between the island and the mainland was a route to work, a source of food and a link to neighbors in nearby fishing villages.',report],
 ['1912','The forced removal','The State of Maine ordered residents to leave by July 1. Families dismantled their homes. The state even removed the community cemetery, reburying the remains in New Gloucester. Racial prejudice and economic pressures had driven the eviction.',museum],
 ['2010','A public apology','Nearly a century after the eviction, Governor John Baldacci apologized on behalf of the State of Maine. The Maine Legislature also formally acknowledged the injustice done to the island’s families.',coast],
 ['2023','A place on the national register','On September 19, Malaga Island was listed on the National Register of Historic Places. The designation recognizes the island’s history and the importance of its surviving archaeological record.',marker],
 ['2025','Descendants come together','In Phippsburg, generations of descendants gathered to exchange memories and discuss how their families’ history should be shared. Read the account of that gathering in Descendant Voices.',stories[1][3]]
];
const resources = [
 ['Malaga Island classroom collection','Maine State Museum','Teaching',museum],
 ['Curriculum overview & historical background','Maine State Museum · PDF','Teaching',report],
 ['Malaga Island preserve & trail map','Maine Coast Heritage Trust','Maps',coast],
 ['Malaga Island, Fragmented Lives','Exhibition catalogue · PDF','Archive','https://mainestatemuseum.org/wp-content/uploads/2025/08/Malaga-Island-Fragmented-Lives-Exhibit-Catalog-Reprint_2018.pdf'],
 ['A Story Best Left Untold','Maine Memory Network · Documentary photographs','Archive','https://malagaisland.mainememory.net/page/5127/display.html'],
 ['National Register announcement','Maine Coast Heritage Trust · 2023','Archive',marker]
];
const menu = $('.menu');
function setMenu(open) {
 menu.setAttribute('aria-expanded',open);
 $('#menu').classList.toggle('show',open);
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('keydown', e => { if(e.key === 'Escape') setMenu(false) });
document.addEventListener('click',e=>{
 if (!e.target.closest('.menu')) setMenu(false);
 if (e.target.closest('dialog a, [data-close]') || e.target.matches('dialog')) {
  const modal = e.target.closest('dialog');
  const box=modal.getBoundingClientRect();
  if(e.target!==modal || e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom) modal.close();
 }
});
$$('[data-open]').forEach(b=>b.onclick=()=>{
 const d = $('#'+b.dataset.open);
 if(d.id==='finder'){ $('#finder input').value=''; search() }
 if(d.id==='support') resetGift();
 d.showModal();
});
let current=0;
$('.dates').innerHTML=events.map(([date])=>'<button>'+date+'</button>').join('');
function showChapter(i){
 current=(i+events.length)%events.length;
 const [year,title,copy,src]=events[current];
 $$('.dates button').forEach((el,n)=>el.setAttribute('aria-pressed',n===current));
 $('#event').innerHTML='<div class="chapter"><div class="year">'+year+'</div><div><h3>'+title+'</h3><p>'+copy+'</p><a class="link" target="_blank" rel="noopener" href="'+src+'">Read the source '+arrow+'</a></div></div>';
}
$$('.dates button').forEach((b,i)=>b.onclick=()=>showChapter(i));
$('#prev').onclick=()=>showChapter(current-1);
$('#next').onclick=()=>showChapter(current+1);
$('.dates').onkeydown=e=>{
 if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
 showChapter(current+(e.key==='ArrowRight'?1:-1));
 $$('.dates button')[current].focus();
};
showChapter(0);
$('#stories').innerHTML=stories.map(([title,meta,description,url],i)=>'<a class="story" href="'+url+'" target="_blank" rel="noopener"><b>0'+(i+1)+'</b><div><h3>'+title+'</h3><small>'+meta+'</small></div><p>'+description+'</p><span class="icon">'+arrow+'</span></a>').join('');
function links(rows){
 return rows.map(([title,meta,,url,chapter])=>'<a href="'+url+'" '+(url.startsWith('#')?'':'target="_blank" rel="noopener"')+(chapter===undefined?'':' data-chapter="'+chapter+'"')+'><span>'+title+'<small>'+meta+'</small></span>'+arrow+'</a>').join('');
}
const filters=['All',...new Set(resources.map(r=>r[2]))];
$('#resources .filters').innerHTML=filters.map(f=>'<button>'+f+'</button>').join('');
$$('#resources button').forEach((b,i)=>b.onclick=()=>{
 $$('#resources button').forEach(el=>el.setAttribute('aria-pressed',el===b));
 $('#shelf').innerHTML=links(resources.filter(row=>!i||row[2]===filters[i]));
});
$('#resources button').click();
const catalog=[
 ['About the Alliance','Our mission','MIDA community families Maine Phippsburg','#about'],
 ['Island history','Timeline','Malaga descendants','#history'],
 ['Descendant voices','Family stories','accounts interviews','#voices'],
 ['The reading room','Resources','maps teaching archive','#resources'],
 ...events.map(([date,title,copy],i)=>[date+' · '+title,'Island history',copy,'#history',i]),
 ...stories,...resources
];
function search(){
 const terms=$('#finder input').value.trim().toLowerCase().split(/\s+/);
 const items=terms[0]?catalog.filter(row=>terms.every(t=>row.slice(0,3).join(' ').toLowerCase().includes(t))):catalog.slice(0,4);
 $('#results').innerHTML=links(items)||'<p>No results found. Try a date or a family name.</p>';
}
$('#finder input').oninput=search;
$('#results').addEventListener('click',e=>{
 const entry=e.target.closest('[data-chapter]');
 if(entry) showChapter(+entry.dataset.chapter);
});
const amount=$('#amount');
function syncAmount(){$$('#gifts button').forEach(b=>b.setAttribute('aria-pressed',Number(amount.value)===Number(b.textContent.slice(1))))}
amount.oninput=syncAmount;
$$('#gifts button').forEach(b=>b.onclick=()=>{amount.value=b.textContent.slice(1);syncAmount()});
function resetGift(){$('form').hidden=false;$('#receipt').hidden=true}
$('form').onsubmit=e=>{
 e.preventDefault();$('form').hidden=true;$('#receipt').hidden=false;
 const gift=Number(amount.value).toLocaleString('en-US',{style:'currency',currency:'USD'});
 $('#receipt').innerHTML='<h3>Gift preview · '+gift+'</h3><button class="link">Edit amount</button>';
 $('#receipt button').onclick=()=>{resetGift();amount.focus()};
 $('#receipt button').focus();
};
// Three slow, overlapping bands of filtered noise give the surf an irregular rhythm.
let audio;
function waves(){
 const ctx=new AudioContext();
 const buf=ctx.createBuffer(2,ctx.sampleRate*7,ctx.sampleRate);
 for(let i=0;i<2;i++){const samples=buf.getChannelData(i);for(let j=0;j<samples.length;j++)samples[j]=Math.random()*2-1}
 const out=ctx.createGain();out.gain.value=0;out.connect(ctx.destination);
 for(const [freq,speed,vol] of [[370,.102,.32],[1160,.153,.095],[3300,.067,.028]]){
  const src=ctx.createBufferSource(), filter=ctx.createBiquadFilter(), gain=ctx.createGain(), tide=ctx.createOscillator(), depth=ctx.createGain();
  src.buffer=buf;src.loop=true;filter.type='lowpass';filter.frequency.value=freq;
  gain.gain.value=vol;tide.frequency.value=speed;depth.gain.value=vol*.78;
  tide.connect(depth).connect(gain.gain);src.connect(filter).connect(gain).connect(out);
  src.start(0,Math.random()*6);tide.start();
 }
 return {ctx,out};
}
$('.sound').onclick=async()=>{
 try{
  audio??=waves();const {ctx,out}=audio;
  const on=$('.sound').getAttribute('aria-pressed')!=='true';
  clearTimeout(audio.stop);
  if(on) await ctx.resume();
  out.gain.setTargetAtTime(on ? .62 : 0,ctx.currentTime,on ? .4 : .1);
  if(!on) audio.stop=setTimeout(()=>ctx.suspend(),640);
  $('.sound').setAttribute('aria-pressed',on);$('#audioText').textContent=on?'Sound on':'Sound off';
 }catch{$('#audioText').textContent='Audio unavailable'}
};
