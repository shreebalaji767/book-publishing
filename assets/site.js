const BASE='/book-publishing/';
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=(p)=>BASE+p;
let books=[];
async function loadBooks(){try{const r=await fetch(url('data/books.json'));if(!r.ok)throw Error('Catalogue unavailable');books=await r.json();return books.filter(b=>b.published===true)}catch(e){console.error(e);return []}}
function toast(msg){const el=$('#toast');if(!el)return;el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
function cover(book,cls='cover'){return ''}
function card(book){return '<a class="book-card" href="'+url('book/?id='+encodeURIComponent(book.slug))+'">'+cover(book)+'<p class="genre">'+esc((book.genres||[]).join(' · ')||'Fiction')+'</p><h3>'+esc(book.title)+'</h3><p class="author">By '+esc(book.author)+'</p></a>'}
const parodyQuotes=[
 "A meeting is a room in which decisions go to acquire witnesses.",
 "An empty calendar is not free time. It is an invitation written in invisible ink.",
 "Productivity is completing the task. Professional visibility is ensuring three departments know you intended to complete it.",
 "A deadline is a calendar event that turns six weeks of avoidance into seventeen minutes of urgency.",
 "Some people climb the corporate ladder. Others schedule a meeting to discuss the ladder's strategic alignment.",
 "Common sense is the ability to recognize an obvious solution immediately after someone else suggests it.",
 "The fastest way to lose an afternoon is to spend ten minutes looking for the thing you were holding.",
 "Every household has a drawer containing objects that may become useful after the civilization that made them has ended.",
 "Confidence is knowing exactly what you are doing. Experience is knowing when not to demonstrate it.",
 "A queue is a social experiment in which everyone agrees that standing still is progress.",
 "The purpose of a password is to prove that you are the same person who forgot it yesterday.",
 "Technology has made life easier by creating problems that require technology to solve.",
 "A notification is a tiny announcement that something somewhere believes your attention is available for rent.",
 "Wi-Fi becomes unreliable precisely when you need to explain that the problem is not your fault.",
 "The printer does not malfunction. It simply has a different interpretation of the assignment.",
 "A form asks for information you have already provided, in order to establish that you are still willing to provide it.",
 "Bureaucracy is the art of moving a problem between departments until it qualifies as history.",
 "An instruction manual is a document that becomes interesting only after you have done something incorrectly.",
 "The official procedure is usually the scenic route between the question and the person who knows the answer.",
 "A committee is a collection of people who could have made a decision individually but preferred to share the consequences.",
 "Decision-making becomes easier when you stop treating every available option as a personal test.",
 "The more choices a menu offers, the more likely you are to order the same thing.",
 "Overthinking is the process of giving a minor possibility the administrative authority of a major event.",
 "Procrastination is not the absence of activity. It is activity arranged around the deliberate avoidance of another activity.",
 "A small task can occupy an entire day if you first establish the correct emotional conditions.",
 "Being prepared means having a backup plan for the backup plan and no recollection of where you put either.",
 "The weather forecast is an informed suggestion from the atmosphere, not a binding contract.",
 "An umbrella is a portable argument with the sky.",
 "Cooking is the process of following instructions until the ingredients begin offering opinions.",
 "The refrigerator is a temporary museum for food purchased with optimistic intentions.",
 "Leftovers are meals that have successfully negotiated a second appointment.",
 "A shopping list is a document describing what you will forget to buy.",
 "The purpose of a sale is to save money by spending it before anyone changes their mind.",
 "A warranty is a promise that becomes most interesting immediately after it expires.",
 "Household repairs begin with confidence and end with a new appreciation for the original problem.",
 "A clean desk is a surface on which unfinished tasks have achieved better visibility.",
 "Sleep is essential, which explains why people repeatedly postpone it to finish non-essential activities.",
 "The snooze button is a negotiation in which both parties know the agreement will be broken.",
 "Exercise is the practice of moving voluntarily and then discussing the experience as though it happened to someone else.",
 "A short walk can solve a problem, provided the problem is willing to wait until you return.",
 "Social plans are tentative agreements between people who may all be hoping someone else cancels first.",
 "Small talk is the exchange of harmless information while both parties search for a natural exit.",
 "An awkward silence is simply a conversation taking an unscheduled maintenance break.",
 "Being early is arriving before the event has finished preparing to receive you.",
 "Being late is discovering that time has been operating independently of your intentions.",
 "An apology is most effective when it arrives before the explanation becomes longer than the mistake.",
 "Advice is a gift that people are often eager to give and surprisingly reluctant to follow.",
 "Everyone has a plan until an ordinary Tuesday introduces a minor administrative complication.",
 "Life is full of important decisions, most of which are made while standing in front of an open refrigerator.",
 "The simplest solution is often overlooked because it does not provide enough material for a discussion.",
 "An achievement is a completed task that has not yet generated three new tasks.",
 "Rest is productive when measured by the number of things you stop making unnecessarily complicated.",
 "At some point, organization becomes the act of arranging objects so you can forget where you put them in a more structured way.",
 "Nothing is truly lost until you have checked the same place six times and asked another person to look.",
 "The human brain is remarkable: it can remember an embarrassing event from twelve years ago but not why it entered a room.",
 "Optimism is expecting things to work out. Realism is keeping the receipt.",
 "Efficiency is doing something correctly the first time, preferably after several unnecessary attempts.",
 "Not every problem requires a solution. Some require a chair, a glass of water and a decision to revisit the matter tomorrow."
];
function renderHome(){
 const quote=$('#home-quote'),index=$('#quote-index'),button=$('#next-quote');
 if(!quote||!button)return;
 let current=0;
 button.addEventListener('click',()=>{
  current=(current+1)%parodyQuotes.length;
  quote.classList.remove('quote-changing');
  void quote.offsetWidth;
  quote.textContent='“'+parodyQuotes[current]+'”';
  quote.classList.add('quote-changing');
  if(index)index.textContent='OBSERVATION '+String(current+1).padStart(2,'0')+' / '+String(parodyQuotes.length).padStart(2,'0');
 });
}


function initSiteQuote(){
 if(document.body.dataset.page==='home')return;
 const header=$('.header');
 if(!header||$('.site-quote'))return;
 const strip=document.createElement('aside');
 strip.className='site-quote';
 strip.setAttribute('aria-label','Asterfold parody quote');
 strip.innerHTML='<span class="site-quote-label">A SMALL OBSERVATION</span><blockquote class="site-quote-text"></blockquote><button type="button" class="site-quote-next">ANOTHER THOUGHT ↗</button>';
 header.insertAdjacentElement('afterend',strip);
 const quote=strip.querySelector('.site-quote-text'),button=strip.querySelector('.site-quote-next');
 let current=(Math.floor(Math.random()*parodyQuotes.length));
 const show=()=>{quote.textContent='“'+parodyQuotes[current]+'”'};
 show();
 button.addEventListener('click',()=>{current=(current+1)%parodyQuotes.length;show()});
}

function renderCatalogue(published){const target=$('#book-results');if(!target)return;const search=$('#book-search'),filter=$('#genre-filter');const genres=[...new Set(published.flatMap(b=>b.genres||[]))].sort();filter.innerHTML='<option value="">All genres</option>'+genres.map(g=>'<option value="'+esc(g)+'">'+esc(g)+'</option>').join('');const draw=()=>{const q=search.value.trim().toLowerCase(),g=filter.value;const found=published.filter(b=>(!g||(b.genres||[]).includes(g))&&[b.title,b.author,b.description,...(b.genres||[])].join(' ').toLowerCase().includes(q));target.innerHTML=found.map(card).join('');revealCards(target);$('#catalogue-empty').classList.toggle('hidden',found.length>0);$('#catalogue-waiting').classList.toggle('hidden',published.length>0)};search.addEventListener('input',draw);filter.addEventListener('change',draw);draw()}
async function loadChapterFile(book){const file=book.chapterFile||book.slug+'.json';const r=await fetch(url('data/chapters/'+file));if(!r.ok)throw Error('Chapter file not found');return r.json()}
function renderBook(published){
 const host=$('#book-detail');if(!host)return;
 const slug=new URLSearchParams(location.search).get('id');
 const book=published.find(b=>b.slug===slug);
 if(!book){
  host.innerHTML='<div class="empty"><span class="empty-mark">✳</span><h3>That book is not available.</h3><p>It may not have been published yet.</p><a class="under-link" href="'+url('books/')+'">RETURN TO BOOKS ↗</a></div>';
  return;
 }

 const paragraphs=items=>(items||[]).map(p=>'<p>'+esc(p)+'</p>').join('');
 const editorial=(id,title,items)=>items&&items.length?'<section class="book-editorial publication-section" id="'+id+'"><p class="eyebrow">PUBLICATION MATTER</p><h2>'+esc(title)+'</h2>'+paragraphs(items)+'</section>':'';
 host.innerHTML=
  '<div class="detail-layout"><div class="detail-copy"><p class="eyebrow">'+esc((book.genres||[]).join(' · '))+'</p><h1>'+esc(book.title)+'</h1><p class="subtitle">'+esc(book.subtitle||'')+'</p><p class="muted">By '+esc(book.author)+'</p><p class="description">'+esc(book.description)+'</p><div class="meta"><span>'+esc(book.language||'English')+'</span><span>'+esc(book.status||'Ongoing')+'</span><span>'+esc(book.structureLabel||'')+'</span></div></div></div>'+
  editorial('warning','Warning',book.warning)+
  editorial('copyright','Copyright & Publication',book.copyrightPage)+
  editorial('disclaimer','Disclaimer',book.disclaimer)+
  editorial('synopsis','Synopsis',book.synopsis)+
  editorial('authors-note',"Author's Note",book.authorsNote)+
  editorial('acknowledgements','Acknowledgements',book.acknowledgements)+
  '<div class="contents" id="table-of-contents"><p class="eyebrow">THE COMPLETE MANUSCRIPT</p><h2>Table of Contents</h2><p class="contents-intro">'+esc(book.contentsDescription||'The complete contents are listed below.')+'</p><div id="contents-list" class="loading">Loading chapters…</div></div>'+
  editorial('about-the-publisher','About Asterfold Press',book.aboutPublisher);
 loadChapterFile(book).then(data=>{
  const chapters=(data.chapters||[]).filter(c=>c.published===true).sort((a,b)=>a.number-b.number);
  const list=$('#contents-list');
  if(!chapters.length){
   if(book.tableOfContents&&book.tableOfContents.length){
    list.className='toc-groups';
    list.innerHTML=book.tableOfContents.map(g=>'<section class="toc-group"><h3>'+esc(g.label)+'</h3><ul class="chapter-list">'+g.items.map(item=>'<li><span class="chapter-num">'+esc(item.number)+'</span><span>'+esc(item.title)+'</span></li>').join('')+'</ul></section>').join('');
    return;
   }
   list.className='empty';list.innerHTML='<p>Chapters will appear here when they are published.</p>';return
  }
  if(book.tableOfContents&&book.tableOfContents.length){
   list.className='toc-groups';
   let tocPosition=0;
   const normalizeTitle=value=>String(value||'').normalize('NFKC').replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/^(?:chapter\s+\d+|introduction|conclusion|epilogue)\s*(?:—|-|:)\s*/i,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().toLowerCase();
   list.innerHTML=book.tableOfContents.map(g=>'<section class="toc-group"><h3>'+esc(g.label)+'</h3><ul class="chapter-list">'+g.items.map(item=>{
    const chapter=chapters.find(c=>Number(c.number)===Number(item.number))||chapters.find(c=>normalizeTitle(c.title)===normalizeTitle(item.title));
    tocPosition++;
    const label='<span class="chapter-num">'+esc(item.number)+'</span><span>'+esc(item.title)+'</span>';
    return '<li>'+(chapter?'<a href="'+url('read/?book='+encodeURIComponent(book.slug)+'&chapter='+chapter.number)+'">'+label+'<span class="chapter-arrow">↗</span></a>':'<span class="chapter-unavailable">'+label+'</span>')+'</li>';
   }).join('')+'</ul></section>').join('');
   return;
  }
  const groups=[];
  chapters.forEach(c=>{
   const match=String(c.content||'').match(/^#\s*\*{0,2}PART\s+([IVX]+)\s*[—-]\s*([^*\n]+)\*{0,2}/im);
   let label=match?('PART '+match[1]+' — '+match[2].trim().replace(/\*+$/,'')):(/epilogue/i.test(c.title)?'EPILOGUE':'INTRODUCTION');
   let group=groups[groups.length-1];
   if(!group||group.label!==label){group={label,chapters:[]};groups.push(group)}
   group.chapters.push(c);
  });
  list.className='toc-groups';
  list.innerHTML=groups.map(g=>'<section class="toc-group"><h3>'+esc(g.label)+'</h3><ul class="chapter-list">'+g.chapters.map(c=>'<li><a href="'+url('read/?book='+encodeURIComponent(book.slug)+'&chapter='+c.number)+'"><span class="chapter-num">'+String(c.number).padStart(2,'0')+'</span><span>'+esc(c.title)+'</span><span class="chapter-arrow">↗</span></a></li>').join('')+'</ul></section>').join(''); }).catch(()=>{$('#contents-list').textContent='The chapter list could not be loaded.'});
}
function markdownInline(value){
 return esc(value)
  .replace(/`([^`]+)`/g,'<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
  .replace(/__([^_]+)__/g,'<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g,'<em>$1</em>')
  .replace(/_([^_]+)_/g,'<em>$1</em>');
}
function markdownText(text){
 const lines=String(text||'').replace(/\r/g,'').split('\n');
 const out=[];let paragraph=[],listType='',listItems=[],quote=[];
 const flushParagraph=()=>{if(paragraph.length){out.push('<p>'+paragraph.map(markdownInline).join('<br>')+'</p>');paragraph=[]}};
 const flushList=()=>{if(listItems.length){out.push('<'+listType+'>'+listItems.map(x=>'<li>'+markdownInline(x)+'</li>').join('')+'</'+listType+'>');listItems=[];listType=''}};
 const flushQuote=()=>{if(quote.length){out.push('<blockquote>'+quote.map(x=>'<p>'+markdownInline(x)+'</p>').join('')+'</blockquote>');quote=[]}};
 for(const line of lines){
  const trimmed=line.trim();
  if(!trimmed){flushParagraph();flushList();flushQuote();continue}
  let m;
  if((m=trimmed.match(/^(#{1,3})\s+(.+)$/))){flushParagraph();flushList();flushQuote();const level=m[1].length;out.push('<h'+level+'>'+markdownInline(m[2])+'</h'+level+'>');continue}
  if(/^([-*_])\1\1+\s*$/.test(trimmed)){flushParagraph();flushList();flushQuote();out.push('<hr>');continue}
  if((m=trimmed.match(/^>\s?(.*)$/))){flushParagraph();flushList();quote.push(m[1]);continue}else flushQuote();
  if((m=trimmed.match(/^[-*+]\s+(.+)$/))){flushParagraph();if(listType!=='ul'){flushList();listType='ul'}listItems.push(m[1]);continue}
  if((m=trimmed.match(/^\d+[.)]\s+(.+)$/))){flushParagraph();if(listType!=='ol'){flushList();listType='ol'}listItems.push(m[1]);continue}
  flushList();paragraph.push(trimmed);
 }
 flushParagraph();flushList();flushQuote();
 return out.join('\n');
}
async function renderReader(published){
 const host=$('#reader-app');if(!host)return;
 const params=new URLSearchParams(location.search),slug=params.get('book'),number=Number(params.get('chapter')||1),book=published.find(b=>b.slug===slug);
 if(!book){host.innerHTML='<div class="empty"><h3>Book not found.</h3><a class="under-link" href="'+url('books/')+'">BACK TO BOOKS ↗</a></div>';return}
 try{
  const data=await loadChapterFile(book),chapters=(data.chapters||[]).filter(c=>c.published===true).sort((a,b)=>a.number-b.number);
  const i=chapters.findIndex(c=>Number(c.number)===number);if(i<0)throw Error('Chapter unavailable');
  const chapter=chapters[i],prev=chapters[i-1],next=chapters[i+1],saved=localStorage.getItem('bp-bookmark-'+slug);
  const chapterOptions=chapters.map(c=>'<option value="'+c.number+'" '+(Number(c.number)===number?'selected':'')+'>Chapter '+String(c.number).padStart(2,'0')+' — '+esc(c.title)+'</option>').join('');
  host.innerHTML=
   '<div class="reader-progress" aria-hidden="true"><span id="reader-progress-fill"></span></div>'+
   '<div class="reader-toolbar">'+
    '<a class="reader-back" href="'+url('book/?id='+encodeURIComponent(slug))+'"><span aria-hidden="true">←</span><span><small>BACK TO BOOK</small><strong>'+esc(book.title)+'</strong></span></a>'+
    '<div class="reader-location"><span>READING EDITION</span><strong>'+String(i+1).padStart(2,'0')+' <i>/</i> '+String(chapters.length).padStart(2,'0')+'</strong></div>'+
    '<div class="reader-actions"><button id="font-down" title="Decrease text size" aria-label="Decrease text size">A−</button><button id="font-up" title="Increase text size" aria-label="Increase text size">A+</button><button id="bookmark" title="Bookmark this chapter">☆</button><button id="save-offline" title="Save book for offline reading">↓</button><select id="translate-language" class="reader-translate-select" aria-label="Translate chapter language" title="Choose translation language"><option value="hi">हिन्दी</option><option value="bn">বাংলা</option><option value="ta">தமிழ்</option><option value="te">తెలుగు</option><option value="mr">मराठी</option><option value="gu">ગુજરાતી</option><option value="ur">اردو</option><option value="es">Español</option><option value="fr">Français</option><option value="de">Deutsch</option><option value="it">Italiano</option><option value="pt">Português</option><option value="ru">Русский</option><option value="ja">日本語</option><option value="ko">한국어</option><option value="zh-CN">简体中文</option><option value="ar">العربية</option><option value="id">Bahasa Indonesia</option><option value="tr">Türkçe</option><option value="vi">Tiếng Việt</option></select><button id="translate-chapter" type="button" title="Translate this chapter using the free MyMemory service">文A</button></div>'+
   '</div>'+
   '<div class="reader-workspace"><div class="reader-document">'+
    '<div class="document-topline"><span>ASTERFOLD PRESS</span><span>THE READING ROOM · '+String(number).padStart(2,'0')+'</span></div>'+
    '<header class="document-heading"><p class="eyebrow">'+esc(book.title)+' · CHAPTER '+chapter.number+'</p><h1>'+esc(chapter.title)+'</h1><p class="document-byline">A work by '+esc(book.author)+'</p></header>'+
    '<article class="reader-content" id="chapter-text">'+markdownText(chapter.content)+'</article>'+
    '<footer class="document-footer"><span>ASTERFOLD PRESS</span><span>— '+String(i+1).padStart(2,'0')+' —</span><span>END OF SECTION</span></footer>'+
   '</div></div>'+
   '<div class="reader-bottom"><label class="chapter-jump"><span>JUMP TO SECTION</span><select id="chapter-jump" aria-label="Jump to chapter">'+chapterOptions+'</select></label>'+
    '<nav class="reader-nav" aria-label="Chapter navigation"><a class="reader-prev" href="'+(prev?url('read/?book='+encodeURIComponent(slug)+'&chapter='+prev.number):url('book/?id='+encodeURIComponent(slug)))+'"><small>PREVIOUS</small><strong>'+(prev?esc(prev.title):'Book details')+'</strong></a><a class="reader-contents" href="'+url('book/?id='+encodeURIComponent(slug))+'">CONTENTS</a><a class="reader-next" href="'+(next?url('read/?book='+encodeURIComponent(slug)+'&chapter='+next.number):url('book/?id='+encodeURIComponent(slug)))+'"><small>NEXT</small><strong>'+(next?esc(next.title):'Back to book')+' →</strong></a></nav>'+
   '</div>';
  const originalChapterHTML=$('#chapter-text').innerHTML;
  const translateButton=$('#translate-chapter');
  const translateLanguage=$('#translate-language');
  const translationStatus=document.createElement('p');
  translationStatus.className='translation-status';
  translationStatus.setAttribute('role','status');
  translationStatus.textContent='Free translation uses MyMemory (daily character limits apply). Chapter text is sent to that service only when you translate.';
  $('#chapter-text').insertAdjacentElement('beforebegin',translationStatus);
  let translated=false;
  translateButton.onclick=async()=>{
   if(translated){
    $('#chapter-text').innerHTML=originalChapterHTML;
    translated=false;
    translateButton.textContent='文A';
    translateButton.title='Translate this chapter';
    translationStatus.textContent='Showing the original chapter.';
    return;
   }
   const source=String(chapter.content||'');
   const target=translateLanguage.value;
   if(!source.trim()){translationStatus.textContent='There is no chapter text to translate.';return}
   translateButton.disabled=true;
   translateButton.textContent='…';
   translationStatus.textContent='Translating chapter. Please keep this page open…';
   try{
    const pieces=[];
    const chars=Array.from(source);
    for(let start=0;start<chars.length;start+=350)pieces.push(chars.slice(start,start+350).join(''));
    const results=[];
    for(let i=0;i<pieces.length;i++){
     const params=new URLSearchParams({q:pieces[i],langpair:'autodetect|'+target});
     const response=await fetch('https://api.mymemory.translated.net/get?'+params.toString());
     if(!response.ok)throw Error('Translation service returned '+response.status);
     const payload=await response.json();
     if(Number(payload.responseStatus)!==200||!payload.responseData?.translatedText)throw Error(payload.responseDetails||'Translation unavailable');
     results.push(payload.responseData.translatedText);
     translationStatus.textContent='Translating… '+Math.round((i+1)/pieces.length*100)+'%';
    }
    $('#chapter-text').innerHTML=markdownText(results.join(''));
    translated=true;
    translateButton.textContent='↶';
    translateButton.title='Show original chapter';
    translationStatus.textContent='Translated. Machine translation may contain errors. Free anonymous usage is limited to about 5,000 characters per day.';
   }catch(error){
    translationStatus.textContent='Could not translate this chapter: '+(error.message||'Please try again later.');
   }finally{
    translateButton.disabled=false;
    if(!translated)translateButton.textContent='文A';
   }
  };
  let size=Number(localStorage.getItem('bp-reader-font-size'))||18;
  size=Math.max(15,Math.min(25,size));
  $('#chapter-text').style.fontSize=size+'px';
  const setReaderSize=next=>{size=Math.max(15,Math.min(25,next));$('#chapter-text').style.fontSize=size+'px';localStorage.setItem('bp-reader-font-size',String(size))};
  $('#font-down').onclick=()=>setReaderSize(size-1);
  $('#font-up').onclick=()=>setReaderSize(size+1);
  const mark=$('#bookmark');mark.textContent=saved===String(number)?'★':'☆';mark.setAttribute('aria-pressed',String(saved===String(number)));
  mark.onclick=()=>{const active=localStorage.getItem('bp-bookmark-'+slug)===String(number);if(active){localStorage.removeItem('bp-bookmark-'+slug);mark.textContent='☆';mark.setAttribute('aria-pressed','false');toast('Bookmark removed')}else{localStorage.setItem('bp-bookmark-'+slug,String(number));mark.textContent='★';mark.setAttribute('aria-pressed','true');toast('Chapter bookmarked')}};
  $('#chapter-jump').onchange=e=>{location.href=url('read/?book='+encodeURIComponent(slug)+'&chapter='+e.target.value)};
  const saveOffline=$('#save-offline');
  saveOffline.setAttribute('aria-label','Save the complete book for offline reading');
  saveOffline.onclick=async()=>{
   const originalLabel=saveOffline.textContent;
   saveOffline.disabled=true;
   saveOffline.textContent='…';
   try{
    const cache=await caches.open('book-publishing-reader-v4');
    const chapterUrl=url('data/chapters/'+(book.chapterFile||slug+'.json'));
    const requests=[url(''),url('books/'),url('book/'),url('read/'),url('data/books.json'),chapterUrl];
    for(const path of requests){
     const response=await fetch(path,{cache:'no-store'});
     if(!response.ok)throw Error('Could not download '+path);
     await cache.put(path,response.clone());
    }
    toast('Complete book saved for offline reading');
    translationStatus.textContent='This book and its chapters are saved on this device. You can now open chapters without an internet connection.';
   }catch(error){
    console.error('Offline save failed:',error);
    toast('Could not save the book. Check your connection and try again.');
    translationStatus.textContent='Offline save failed. Keep this page open while online and try again.';
   }finally{
    saveOffline.disabled=false;
    saveOffline.textContent=originalLabel;
   }
  };
  const updateProgress=()=>{const root=document.documentElement,max=root.scrollHeight-window.innerHeight,p=max>0?window.scrollY/max:0;$('#reader-progress-fill').style.width=(p*100)+'%'};
  updateProgress();window.addEventListener('scroll',updateProgress,{passive:true});
 }catch(e){host.innerHTML='<div class="empty"><h3>Chapter unavailable.</h3><p>This chapter may be a draft or has not been published.</p><a class="under-link" href="'+url('book/?id='+encodeURIComponent(slug))+'">BACK TO BOOK ↗</a></div>'}
}
function initTheme(){
 const meta=document.querySelector('meta[name="theme-color"]');
 const sync=()=>{
  const dark=document.body.classList.contains('dark');
  if(meta)meta.setAttribute('content',dark?'#172629':'#F6F1E8');
  document.querySelectorAll('.theme').forEach(b=>{
   b.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');
   b.setAttribute('title',dark?'Switch to light theme':'Switch to dark theme');
   b.setAttribute('aria-pressed',String(dark));
  });
 };
 const dark=localStorage.getItem('bp-dark')==='1';
 document.body.classList.toggle('dark',dark);
 sync();
 document.querySelectorAll('.theme').forEach(b=>b.addEventListener('click',()=>{
  const nextDark=!document.body.classList.contains('dark');
  document.body.classList.add('theme-switching');
  document.body.classList.toggle('dark',nextDark);
  localStorage.setItem('bp-dark',nextDark?'1':'0');
  sync();
  window.clearTimeout(window.__asterfoldThemeTimer);
  window.__asterfoldThemeTimer=window.setTimeout(()=>document.body.classList.remove('theme-switching'),720);
 }));
}

function revealCards(root=document){
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const cards=root.querySelectorAll('.book-card:not([data-motion-ready])');
 cards.forEach((card,i)=>{
  card.dataset.motionReady='1';
  if(reduced||!('IntersectionObserver'in window)){card.classList.add('is-visible');return}
  card.classList.add('motion-reveal');
  card.dataset.delay=String(i%4);
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
  }),{threshold:.08,rootMargin:'0px 0px -24px 0px'});
  observer.observe(card);
 });
}
function initMotion(){
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const header=$('.header');
 const updateProgress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;const progress=max>0?window.scrollY/max:0;document.documentElement.style.setProperty('--reading-progress',progress)};
 updateProgress();window.addEventListener('scroll',updateProgress,{passive:true});
 const revealTargets=document.querySelectorAll('.manifesto,.bureau-meta>div,.page-hero,.section-head,.book-card,.detail-layout,.book-editorial,.contents,.reader-title,.reader-content,.reader-nav,.prose');
 if(!reduced&&'IntersectionObserver'in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach((el,i)=>{el.classList.add('motion-reveal');if(i%4)el.dataset.delay=String(i%4);observer.observe(el)});
 }else revealTargets.forEach(el=>el.classList.add('is-visible'));
 if(!reduced&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
  document.querySelectorAll('.book-card').forEach(card=>{
   card.addEventListener('pointermove',event=>{const r=card.getBoundingClientRect(),x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;card.style.transform='perspective(850px) rotateX('+(-y*3)+'deg) rotateY('+(x*3)+'deg) translateY(-5px)'});
   card.addEventListener('pointerleave',()=>{card.style.transform=''});
  });
 }
}


function initMobileNavigation(){
 document.querySelectorAll('.header').forEach((header,index)=>{
  const brand=header.querySelector('.brand'),nav=header.querySelector('nav');
  if(!brand||!nav||header.querySelector('.nav-toggle'))return;
  if(!nav.id)nav.id='primary-navigation-'+(index+1);
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.className='nav-toggle';
  toggle.setAttribute('aria-controls',nav.id);
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-label','Open navigation');
  toggle.innerHTML='<span aria-hidden="true">☰</span><span class="nav-toggle-label">MENU</span>';
  brand.insertAdjacentElement('afterend',toggle);
  const close=()=>{
   header.classList.remove('nav-open');
   toggle.setAttribute('aria-expanded','false');
   toggle.setAttribute('aria-label','Open navigation');
   toggle.innerHTML='<span aria-hidden="true">☰</span><span class="nav-toggle-label">MENU</span>';
  };
  toggle.addEventListener('click',()=>{
   const open=!header.classList.contains('nav-open');
   header.classList.toggle('nav-open',open);
   toggle.setAttribute('aria-expanded',String(open));
   toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
   toggle.innerHTML=open?'<span aria-hidden="true">×</span><span class="nav-toggle-label">CLOSE</span>':'<span aria-hidden="true">☰</span><span class="nav-toggle-label">MENU</span>';
  });
  nav.addEventListener('click',event=>{if(event.target.closest('a'))close()});
  header.addEventListener('keydown',event=>{if(event.key==='Escape')close()});
  window.addEventListener('resize',()=>{if(window.innerWidth>640)close()},{passive:true});
 });
}

function initInstall(){
 let deferredPrompt=null;
 const navs=document.querySelectorAll('.header nav');
 navs.forEach(nav=>{
  if(nav.querySelector('.install-app'))return;
  const button=document.createElement('button');
  button.type='button';button.className='install-app';button.textContent='＋ INSTALL APP';
  button.setAttribute('aria-label','Install Asterfold Press app');
  const theme=nav.querySelector('.theme');
  nav.insertBefore(button,theme||null);
  button.addEventListener('click',async()=>{
   if(window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone){toast('Asterfold Press is already installed');return}
   if(deferredPrompt){
    deferredPrompt.prompt();
    const choice=await deferredPrompt.userChoice;
    if(choice&&choice.outcome==='accepted')toast('Asterfold Press installation started');
    deferredPrompt=null;button.classList.remove('install-ready');button.textContent='＋ INSTALL APP';
    return;
   }
   const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
   toast(ios?'To install: tap Share, then “Add to Home Screen”.':'To install: open your browser menu and choose “Install app” or “Add to Home screen”.');
  });
  if(window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone)button.hidden=true;
 });
 window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();deferredPrompt=event;
  document.querySelectorAll('.install-app').forEach(button=>{button.hidden=false;button.classList.add('install-ready');button.textContent='↓ INSTALL APP'});
 });
 window.addEventListener('appinstalled',()=>{
  deferredPrompt=null;document.querySelectorAll('.install-app').forEach(button=>button.hidden=true);
  toast('Asterfold Press is installed');
 });
}

(async()=>{document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());initTheme();initMotion();initMobileNavigation();initInstall();initSiteQuote();const page=document.body.dataset.page;if(page==='home')renderHome();const published=page==='home'?[]:await loadBooks();if(page==='books')renderCatalogue(published);if(page==='book')renderBook(published);if(page==='reader')renderReader(published);if('serviceWorker'in navigator){
let hadController=!!navigator.serviceWorker.controller;
let refreshing=false;
navigator.serviceWorker.addEventListener('controllerchange',()=>{
 if(hadController&&!refreshing){refreshing=true;location.reload()}
 hadController=true;
});
const register=()=>navigator.serviceWorker.register(url('sw.js'),{updateViaCache:'none'}).then(reg=>{
 const check=()=>{if(navigator.onLine)reg.update().catch(()=>{})};
 check();window.addEventListener('online',check);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()});
}).catch(()=>{});
if(document.readyState==='complete')register();else window.addEventListener('load',register,{once:true});
}})();
