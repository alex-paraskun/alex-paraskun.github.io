var I18N = {
  ru: {back:'Профиль',back_full:'← Вернуться к профилю',nav_focus:'Направления',nav_pubs:'Публикации',eyebrow:'Экспериментальная и вычислительная физика',title:'Научные исследования',intro:'Научные задачи, методы, экспериментальные установки и результаты исследований.',index_h:'Научные направления',question:'Исследовательский вопрос',methods:'Методы исследования',results:'Основные результаты',work:'Текущая работа',figures:'Научные иллюстрации',files:'Связанные публикации',fig:'Рис.',top:'↑ К списку направлений',foot_org:'Институт гидродинамики им. М. А. Лаврентьева СО РАН · НГУ · ЦКП СКИФ'},
  en: {back:'Profile',back_full:'← Back to profile',nav_focus:'Research areas',nav_pubs:'Publications',eyebrow:'Experimental and computational physics',title:'Research',intro:'Research questions, methods, experimental facilities and scientific results.',index_h:'Research areas',question:'Research question',methods:'Research methods',results:'Key results',work:'Current work',figures:'Scientific illustrations',files:'Related publications',fig:'Fig.',top:'↑ Back to research areas',foot_org:'Lavrentyev Institute of Hydrodynamics SB RAS · NSU · SKIF'}
};
function local(v){return v && (v[LANG] || v.en || v.ru) || '';}
function esc(v){return String(v == null ? '' : v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function number(i){return String(i+1).padStart(2,'0');}
function referenceHTML(doi){
  var a=(DATA.ARTICLES || []).find(function(x){return x.doi===doi;});
  if(!a)return '';
  return '<li><div class="research-reference"><span class="reference-authors">'+esc(local(a.au))+'</span> <a href="https://doi.org/'+esc(doi)+'" target="_blank" rel="noopener noreferrer">'+esc(local(a.t))+'</a><span class="reference-venue">'+esc(local(a.v))+'</span><a class="doi" href="https://doi.org/'+esc(doi)+'" target="_blank" rel="noopener noreferrer">DOI: '+esc(doi)+'</a></div></li>';
}
function render(){
  var T=I18N[LANG];applyI18n();
  var name=local(DATA.PROFILE.name);document.title=T.title+' — '+name;
  $('#foot-name').textContent=name;
  $('#research-summary').textContent=local(DATA.FOCUS.text).replace(/\*\*/g,'');
  var list=DATA.PROJECTS || [], ds=DATA.DETAILS || [];
  $('#project-index').innerHTML=list.map(function(p,i){var d=ds[i]||{};return '<a href="#project-'+(i+1)+'"><span class="research-num">'+number(i)+'</span><span>'+esc(local(d.short||p.title))+'</span><span aria-hidden="true">↗</span></a>';}).join('');
  $('#proj-list').innerHTML=list.map(function(p,i){
    var d=ds[i]||{}, id='project-'+(i+1);
    var methods=(d.methods||[]).map(function(m){return '<li>'+esc(local(m))+'</li>';}).join('');
    var figs=(d.figures||[]).map(function(f,j){var src=IMG(f.image), cap=local(f.caption);return '<figure><a href="'+esc(src)+'" target="_blank" rel="noopener noreferrer"><img src="'+esc(src)+'" alt="'+esc(cap)+'" loading="lazy"></a><figcaption><strong>'+T.fig+' '+(i+1)+'.'+(j+1)+'.</strong> '+esc(cap)+'</figcaption></figure>';}).join('');
    var refs=(d.dois||[]).map(referenceHTML).join('');
    return '<article class="academic-project" id="'+id+'" aria-labelledby="'+id+'-title"><header class="academic-project-head"><span class="research-num">'+number(i)+'</span><div><div class="research-field">'+esc(local(d.field))+'</div><h2 id="'+id+'-title">'+esc(local(p.title))+'</h2></div></header>'+
      '<div class="academic-project-content"><p class="project-overview">'+esc(local(p.desc))+'</p>'+
      '<div class="academic-project-detail"><section><h3>'+T.question+'</h3><p>'+esc(local(d.question))+'</p></section><section><h3>'+T.methods+'</h3><ul>'+methods+'</ul></section></div>'+
      '<section class="academic-results"><h3>'+(d.ongoing?T.work:T.results)+'</h3><p>'+esc(local(d.result))+'</p></section>'+
      (figs?'<section class="academic-figures"><h3>'+T.figures+'</h3><div class="academic-figure-grid">'+figs+'</div></section>':'')+
      (refs?'<section class="academic-references"><h3>'+T.files+'</h3><ol>'+refs+'</ol></section>':'')+
      '<a class="research-back" href="#research-index">'+T.top+'</a></div></article>';
  }).join('');
  if(location.hash && /^#project-[0-9]+$/.test(location.hash)){var el=document.getElementById(location.hash.slice(1));if(el)el.scrollIntoView();}
}
function buildWave(){var path=document.querySelector('.wave path');if(!path)return;var W=1440,H=220,mid=H*.55,d='M0 '+mid;for(var x=0;x<=W;x+=4){var t=x/W,y=mid-Math.sin(t*Math.PI*9)*90*Math.exp(-t*2.4);d+=' L'+x+' '+y.toFixed(1);}path.setAttribute('d',d);}
buildWave();boot();
