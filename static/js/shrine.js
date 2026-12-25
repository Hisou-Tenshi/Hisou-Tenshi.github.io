/* Cloud shrine: progressive enhancements; content and ordinary links stay in HTML. */
(function () {
 'use strict';
 var doc=document, root=doc.documentElement, body=doc.body, page=body.dataset.page||'home';
 var reduced=matchMedia('(prefers-reduced-motion: reduce)');
 var overlay=doc.getElementById('ritualOverlay'), dialog=doc.getElementById('ritualDialog'), circle=overlay.querySelector('.ritual-circle');
 var lastFocus=null, inertNodes=[], oraclesPromise=null, projectsPromise=null, drawnOracle=null, drawing=false;
 function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
 function json(url){return fetch(url,{credentials:'same-origin'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json();});}
 function cookie(n){var m=doc.cookie.match(new RegExp('(?:^|; )'+n+'=([^;]*)'));return m?decodeURIComponent(m[1]):null;}
 function writeCookie(n,v){doc.cookie=n+'='+encodeURIComponent(v)+';expires='+new Date(Date.now()+365*864e5).toUTCString()+';path=/;samesite=lax';}
 var auto=doc.getElementById('themeAutoBtn'), toggle=doc.getElementById('themeBtn');
 function syncAuto(){if(auto)auto.setAttribute('aria-pressed',cookie('themeMode')==='manual'?'false':'true');}
 if(auto)auto.addEventListener('click',function(){writeCookie('themeMode','auto');var dark=matchMedia('(prefers-color-scheme: dark)').matches;root.setAttribute('data-theme',dark?'Dark':'Light');if(toggle){toggle.setAttribute('aria-label',dark?'切换到浅色模式':'切换到深色模式');toggle.title=dark?'浅色模式':'深色模式';}syncAuto();});
 if(toggle)toggle.addEventListener('click',syncAuto);syncAuto();
 doc.querySelectorAll('[data-site-year]').forEach(function(el){el.textContent=new Date().getFullYear();});
 // The fixed mobile fortune button is only visible and focusable at the entrance.
 var hero=doc.getElementById('entrance');
 if(page==='home'&&hero){
  var frame=0;
  var paintEntrance=function(){
   frame=0;
   body.classList.toggle('at-entrance',scrollY<.3*Math.min(500,hero.clientHeight*.55));
  };
  addEventListener('scroll',function(){if(!frame)frame=requestAnimationFrame(paintEntrance);},{passive:true});
  addEventListener('resize',paintEntrance);
  paintEntrance();
 }
 function inert(on){if(on){inertNodes=[];Array.from(body.children).forEach(function(el){if(el===overlay||el.tagName==='SCRIPT'||el.tagName==='STYLE')return;inertNodes.push({el:el,had:el.hasAttribute('inert')});el.setAttribute('inert','');});}else{inertNodes.forEach(function(x){if(!x.had)x.el.removeAttribute('inert');});inertNodes=[];}}
 var hexagramMarkup='<svg class="ritual-hexagram" viewBox="0 0 200 200" aria-hidden="true"><polygon points="100,14 174.48,143 25.52,143"/><polygon points="100,186 25.52,57 174.48,57"/></svg>';
 function open(markup,type,label){if(overlay.hidden){lastFocus=doc.activeElement;inert(true);}if(type!=='spell-dialog')overlay.style.removeProperty('--spell-h');if(type==='spell-dialog'&&!circle.querySelector('.ritual-hexagram'))circle.insertAdjacentHTML('beforeend',hexagramMarkup);dialog.innerHTML=markup;dialog.className='ritual-dialog '+(type||'');circle.hidden=type==='plain'||type==='oracle-dialog';overlay.setAttribute('aria-label',label||'神社器物');overlay.hidden=false;overlay.classList.add('opening');body.classList.add('ritual-open');overlay.querySelector('.ritual-close').focus({preventScroll:true});}
 function close(){if(overlay.hidden)return;overlay.hidden=true;overlay.classList.remove('opening');overlay.style.removeProperty('--spell-h');body.classList.remove('ritual-open');inert(false);dialog.innerHTML='';if(lastFocus&&lastFocus.isConnected)lastFocus.focus({preventScroll:true});}
 overlay.querySelector('.ritual-close').addEventListener('click',close);overlay.addEventListener('click',function(e){if(e.target===overlay)close();});
 overlay.addEventListener('keydown',function(e){if(e.key==='Escape'){close();return;}if(e.key!=='Tab')return;var nodes=Array.from(overlay.querySelectorAll('button,a[href],input,textarea')).filter(function(el){return !el.disabled&&el.getClientRects().length;});var first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&doc.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&doc.activeElement===last){e.preventDefault();first.focus();}});
 function loadOracles(){if(!oraclesPromise)oraclesPromise=json('/static/data/oracles.json').then(function(m){if(!m||m.count!==128||!Array.isArray(m.items)||m.items.length!==128)throw new Error('Incomplete oracle manifest');m.items.forEach(function(x,i){if(x.number!==i+1||!/^\/static\/img\/shrine\/oracles\/fortune-\d{3}\.webp$/.test(x.src))throw new Error('Invalid oracle mapping');});return m.items;}).catch(function(e){oraclesPromise=null;throw e;});return oraclesPromise;}
 function fortune(trigger){
  if(drawing)return;
  drawing=true;
  trigger.disabled=true;
  var shake=Promise.resolve();
  if(!reduced.matches){
   trigger.classList.add('is-drawing');
   shake=new Promise(function(resolve){setTimeout(resolve,240);});
  }
  Promise.all([loadOracles(),shake]).then(function(results){
   var items=results[0];
   var random=new Uint8Array(1);
   crypto.getRandomValues(random);
   drawnOracle=items[random[0]&127];
   var number=drawnOracle.number;
   open('<div class="oracle-slip-stage"><button class="oracle-slip" type="button" data-oracle-reveal aria-label="第'+number+'番，点击展开">'+
    '<span>第<span class="oracle-slip-number">'+number+'</span>番</span></button></div>','plain','御神籤番号');
  }).catch(function(){
   open('<h2>签册暂未展开</h2><p>未能载入签册，请关闭后重新抽取。</p>','plain','签册载入失败');
  }).finally(function(){
   drawing=false;
   trigger.disabled=false;
   trigger.classList.remove('is-drawing');
   lastFocus=trigger;
  });
 }
 function copy(value,button){var status=doc.querySelector('[data-copy-status]');function fail(){if(status)status.textContent='请选中并复制：'+value;}if(!navigator.clipboard||!isSecureContext){fail();return;}navigator.clipboard.writeText(value).then(function(){if(status)status.textContent='已复制：'+value;button.classList.add('is-stamped');setTimeout(function(){button.classList.remove('is-stamped');},700);}).catch(fail);}
 function project(repo){if(!projectsPromise)projectsPromise=Promise.all([json('/static/data/repos.json'),json('/static/data/spells.json')]).catch(function(e){projectsPromise=null;throw e;});return projectsPromise.then(function(d){return {item:d[0].items.find(function(x){return x.repo===repo;}),name:d[1][repo]||repo};});}
 doc.addEventListener('click',function(e){var t=e.target.closest('button,a');if(!t)return;
  if(t.hasAttribute('data-close')){close();return;}
  if(t.hasAttribute('data-copy')){copy(t.dataset.copy,t);return;}
  if(t.hasAttribute('data-ema')){if(t.classList.contains('is-flipping'))return;var was=t.classList.contains('selected');t.classList.toggle('selected',!was);t.setAttribute('aria-expanded',String(!was));t.querySelector('.ema-content').setAttribute('aria-hidden',String(!was));t.querySelector('.ema-back').setAttribute('aria-hidden',String(was));if(reduced.matches)return;var direction=was?'is-closing':'is-opening';t.classList.add('is-flipping',direction);var done=function(){t.classList.remove('is-flipping',direction);t.removeEventListener('animationend',done);};t.addEventListener('animationend',done);setTimeout(done,650);return;}
  if(t.hasAttribute('data-project-spell')){var cardHue=t.style.getPropertyValue('--spell-h').trim()||'0';project(t.dataset.projectSpell).then(function(p){if(!p.item)throw new Error('Missing project');overlay.style.setProperty('--spell-h',cardHue);open('<div class="eyebrow">SPELL CARD DECLARED / 符卡展開</div><h2>'+esc(p.name)+'</h2><h3>'+esc(p.item.name)+'</h3><p>'+esc(p.item.desc)+'</p><a class="ink-button" href="'+esc(p.item.url)+'" target="_blank" rel="noopener noreferrer">进入项目 ↗</a>','spell-dialog','符卡：'+p.item.name);lastFocus=t;}).catch(function(){open('<h2>符卡暂未展开</h2><p>未能载入项目说明，请关闭后重新展开。</p>','plain');});return;}
  if(t.hasAttribute('data-acgmn-preview')){var example=doc.querySelector('.acgmn-display img');if(example)open('<img class="acgmn-example-expanded" src="'+esc(example.currentSrc||example.src)+'" alt="ACGMN-Grid 生成的完整作品喜好表示例">','plain','ACGMN-Grid 作品示例');return;}
  if(t.hasAttribute('data-reward')){open('<img class="reward-peach" src="/static/img/shrine/peach.svg" alt="仙桃"><div class="eyebrow">FOUND IN BHAVA-AGRA</div><h2>有頂天の贈り物</h2><div class="overlay-stamp margin-stamp stamp-hit" aria-label="巡遊記念"><span>巡</span><span>遊</span><span>記</span><span>念</span></div><p>采下一枚仙桃，收好这一程云上的纪念。</p><button class="ink-button" type="button" data-close>收下纪念印</button>','plain','仙桃巡游纪念');return;}
  if(t.hasAttribute('data-fortune')){fortune(t);return;}
  if(t.hasAttribute('data-oracle-reveal')&&drawnOracle){open('<div class="oracle-sheet-stage"><a class="oracle-fullsize" href="'+drawnOracle.src+'" target="_blank" rel="noopener" aria-label="打开第'+drawnOracle.number+'番原尺寸图"><img class="oracle-page" src="'+drawnOracle.src+'" width="'+drawnOracle.width+'" height="'+drawnOracle.height+'" alt="東方幻存神籤 第'+drawnOracle.number+'番" decoding="async"></a><p class="oracle-load-status" role="status">签文展开中…</p></div>','oracle-dialog','東方幻存神籤 第'+drawnOracle.number+'番');var img=dialog.querySelector('img'),status=dialog.querySelector('[role="status"]');img.addEventListener('load',function(){status.textContent='点击签图查看原尺寸';});img.addEventListener('error',function(){status.textContent='签图载入失败，请关闭后重试。';});return;}
  if(t.hasAttribute('data-letter')){open('<form class="letter-preview" id="shrineLetter"><h2>拝啓、雲の向こうへ。</h2><label for="letterName">称呼</label><input id="letterName" name="name" autocomplete="name" maxlength="120" placeholder="如何称呼你"><label for="letterText">想说的话</label><textarea id="letterText" name="message" required maxlength="5000" placeholder="写下想说的话……"></textarea><p>继续后打开你的邮件客户端，由你确认并发送。</p><button class="ink-button" type="submit">交给邮件客户端 ↗</button></form>','plain','纸上来信');return;}
  if(t.hasAttribute('data-scroll')){var pc=Number(t.dataset.scroll)===0,url='https://github.com/Hisou-Tenshi/Hisou-Tenshi.github.io/releases/download/assets-v1/'+(pc?'bg-original.PNG':'mobile-bg-original.jpg');open('<div class="unrolled-scroll"><span class="eyebrow red">UNSEALED / 卷轴展开</span><h2>'+(pc?'雲景・机上':'雲景・掌中')+'</h2><p>'+(pc?'PC 背景 · PNG · 1536 × 864':'手机背景 · JPG · 竖屏原图')+'</p><p class="download-legal" id="scroll-download-notice">Copyright 由各相关所有人保有。无法确认可以使用时，请不要下载。 <a href="/terms-and-conditions/#download-terms">完整下载条件</a> · <a href="/terms-and-conditions/#feedback">Copyright / 作者名义问题</a></p><a class="ink-button" href="'+url+'" download aria-describedby="scroll-download-notice">下载原图 ↓</a></div>','plain','下载卷轴');return;}
  if(t.hasAttribute('data-sealed-target')){t.parentElement.classList.add('is-unsealed');var seal=doc.getElementById(t.dataset.sealedTarget);seal.scrollIntoView({behavior:reduced.matches?'auto':'smooth'});var input=seal.querySelector('input');if(input)input.focus({preventScroll:true});}
 });
 doc.addEventListener('submit',function(e){if(e.target.id!=='shrineLetter')return;e.preventDefault();var form=e.target,name=form.elements.name.value.trim(),message=form.elements.message.value.trim();location.href='mailto:admin@hisoutenshi.uk?subject='+encodeURIComponent('神社来信'+(name?' · '+name:''))+'&body='+encodeURIComponent(message+(name?'\n\n'+name:''));});
 var search=doc.getElementById('catalogueSearch');
 if(search){var category='AI 与模型',entries=Array.from(doc.querySelectorAll('.catalogue-entry')),filters=Array.from(doc.querySelectorAll('[data-category-filter]'));function filter(){var terms=search.value.normalize('NFKC').toLocaleLowerCase().trim().split(/\s+/).filter(Boolean),count=0;entries.forEach(function(el){var text=(el.textContent+' '+el.href).normalize('NFKC').toLocaleLowerCase();var show=el.dataset.cat===category&&terms.every(function(w){return text.includes(w);});el.hidden=!show;if(show)count++;});filters.forEach(function(b){var on=b.dataset.categoryFilter===category;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});doc.getElementById('catalogueCount').textContent=category+' · '+count+' ITEMS';doc.querySelector('.catalogue-empty').hidden=count!==0;}search.addEventListener('input',filter);filters.forEach(function(b){b.addEventListener('click',function(){category=b.dataset.categoryFilter;search.value='';filter();});});filter();}
 var book=doc.getElementById('chronicleBook');
 if(book){var leaves=Array.from(book.querySelectorAll('.goshuin-leaf')),offset=0;function size(){return innerWidth<=620?1:innerWidth<=1000?2:4;}function paint(){var n=size();offset=Math.min(offset,Math.floor((leaves.length-1)/n)*n);leaves.forEach(function(el,i){el.hidden=i<offset||i>=offset+n;});doc.getElementById('logPageCount').textContent=(offset+1)+'—'+Math.min(leaves.length,offset+n)+' / '+leaves.length;doc.querySelector('[data-log-page="prev"]').disabled=offset===0;doc.querySelector('[data-log-page="next"]').disabled=offset+n>=leaves.length;}doc.querySelectorAll('[data-log-page]').forEach(function(b){b.addEventListener('click',function(){offset+=(b.dataset.logPage==='next'?1:-1)*size();paint();});});addEventListener('resize',paint);paint();}
 var finePointer=matchMedia('(hover: hover) and (pointer: fine)');
 var coarsePointer=matchMedia('(hover: none), (pointer: coarse)');
 var projects=doc.querySelector('.spell-collection');
 if(projects){
  // The collection replaces its cards after loading the current repository data.
  var activeCard=null, activeSpell=null, tiltFrame=0;
  var pointerX,pointerY;
  function resetTilt(){
   cancelAnimationFrame(tiltFrame);
   tiltFrame=0;
   if(!activeSpell)return;
   activeSpell.classList.remove('is-tilting');
   ['--mx','--my','--rx','--ry'].forEach(function(name){activeSpell.style.removeProperty(name);});
   activeCard=null;
   activeSpell=null;
  }
  projects.addEventListener('pointermove',function(e){
   if(!finePointer.matches||coarsePointer.matches||reduced.matches||e.pointerType==='touch')return;
   var card=e.target.closest('.project-spell');
   if(card!==activeCard){
    resetTilt();
    if(!card)return;
    activeCard=card;
    activeSpell=card.querySelector('.spell');
   }
   if(!activeSpell)return;
   pointerX=e.clientX;
   pointerY=e.clientY;
   if(tiltFrame)return;
   tiltFrame=requestAnimationFrame(function(){
    tiltFrame=0;
    if(!activeCard.isConnected){resetTilt();return;}
    var bounds=activeCard.getBoundingClientRect();
    var px=Math.max(0,Math.min(1,(pointerX-bounds.left)/bounds.width));
    var py=Math.max(0,Math.min(1,(pointerY-bounds.top)/bounds.height));
    activeSpell.style.setProperty('--mx',px*100+'%');
    activeSpell.style.setProperty('--my',py*100+'%');
    activeSpell.style.setProperty('--rx',(1-2*py)*6+'deg');
    activeSpell.style.setProperty('--ry',(2*px-1)*6+'deg');
    activeSpell.classList.add('is-tilting');
   });
  },{passive:true});
  projects.addEventListener('pointerout',function(e){
   if(activeCard&&!activeCard.contains(e.relatedTarget))resetTilt();
  });
  projects.addEventListener('pointerleave',resetTilt);
  projects.addEventListener('pointercancel',resetTilt);
  [finePointer,coarsePointer,reduced].forEach(function(query){query.addEventListener('change',resetTilt);});
 }

 var strip=doc.querySelector('.home-profile .strip');
 if(strip){
  var drag=null, suppressClick=false;
  strip.addEventListener('dragstart',function(e){e.preventDefault();});
  strip.addEventListener('pointerdown',function(e){
   suppressClick=false;
   if(!finePointer.matches||coarsePointer.matches||e.pointerType!=='mouse'||e.button!==0)return;
   if(e.clientY>=strip.getBoundingClientRect().top+strip.clientHeight)return;
   drag={id:e.pointerId,x:e.clientX,scroll:strip.scrollLeft,active:false};
  });
  doc.addEventListener('pointermove',function(e){
   if(!drag||e.pointerId!==drag.id)return;
   var dx=e.clientX-drag.x;
   if(!drag.active){
    if(Math.abs(dx)<7)return;
    drag.active=true;
    strip.setPointerCapture(e.pointerId);
    strip.classList.add('is-dragging');
   }
   strip.scrollLeft=drag.scroll-dx;
  },{passive:true});
  function endDrag(e){
   if(!drag||e.pointerId!==drag.id)return;
   suppressClick=e.type==='pointerup'&&drag.active;
   drag=null;
   strip.classList.remove('is-dragging');
  }
  doc.addEventListener('pointerup',endDrag);
  doc.addEventListener('pointercancel',endDrag);
  strip.addEventListener('lostpointercapture',endDrag);
  strip.addEventListener('click',function(e){
   if(!suppressClick||!e.detail)return;
   suppressClick=false;
   e.preventDefault();
   e.stopImmediatePropagation();
  },true);
 }

 var tc=doc.getElementById('tc'),previewTrigger=null;
 if(tc){doc.addEventListener('click',function(e){var item=e.target.closest('.strip__item');if(item)previewTrigger=item.querySelector('.strip__open');},true);var get=doc.getElementById('tcGet');if(get)get.addEventListener('click',function(e){e.stopPropagation();});new MutationObserver(function(){var on=tc.classList.contains('is-open');tc.setAttribute('aria-hidden',String(!on));if(!on&&previewTrigger)previewTrigger.focus({preventScroll:true});}).observe(tc,{attributes:true,attributeFilter:['class']});tc.setAttribute('aria-hidden','true');}

})();
