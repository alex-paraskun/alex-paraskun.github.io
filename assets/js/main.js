var I18N = {
  ru: {
    news_h: 'Последние новости', selected_h: 'Избранные публикации', all_pubs: 'Все публикации →', focus_more: 'Подробнее о научных интересах', cv_view: 'Академическое CV →', cv_download: 'Скачать CV (HTML) ↓', research_link: 'Подробнее →',
    brand: 'ПАРАСКУН <b>А.Г.</b>', nav_focus: 'Направление', nav_edu: 'Образование', nav_pubs: 'Публикации',
    nav_teach: 'Преподавание', nav_activity: 'Деятельность', nav_projects: 'Проекты →', nav_calculator: 'Калькулятор →', nav_electrostatics: 'Электростатика →', nav_teaching_materials: 'Материалы к курсам →',
    additional_edu_h: 'Дополнительное образование', retraining_h: 'Профессиональная переподготовка', training_h: 'Повышение квалификации', credential_hours: 'акад. ч.', qualification_label: 'Квалификация',
    edu_h: 'Образование', qual_h: 'Квалификационные работы', aff_h: 'Аффилиации',
    art_h: 'Статьи в журналах', proc_h: 'Статьи в сборниках', abs_h: 'Тезисы докладов', book_h: 'Книги',
    conf_h: 'Доклады на конференциях', misc_h: 'Выступления в СМИ', teach_h: 'Преподавание курсов',
    awards_h: 'Награды и членства', patents_h: 'Патенты', pat_show: 'Показать свидетельство', pat_hide: 'Скрыть свидетельство', pat_open: 'Открыть в полном размере', pat_no: '№', pat_app: 'Заявка', pat_filed: 'поступила', pat_reg: 'Дата регистрации', pat_holder: 'Правообладатель', pat_authors: 'Автор', award_label: 'Награда', membership_label: 'Членство',
    activity_h: 'Деятельность', rev_h: 'Экспертные заключения', abs_show: 'Аннотация', abs_hide: 'Свернуть',
    foot_org: 'Институт гидродинамики им. М. А. Лаврентьева СО РАН · НГУ',
    foot_note: 'Данные профиля по состоянию на 2026 г.',
    more: 'Показать все', less: 'Свернуть', supervisor: 'Руководитель', hours: 'часов', sem: 'семинары', lect: 'лекции', prac: 'практикум'
    
  },
  en: {
    news_h: 'Latest news', selected_h: 'Selected publications', all_pubs: 'All publications →', focus_more: 'More about research interests', cv_view: 'Academic CV →', cv_download: 'Download CV (HTML) ↓', research_link: 'Explore research →',
    brand: 'PARASKUN <b>A.G.</b>', nav_focus: 'Focus', nav_edu: 'Education', nav_pubs: 'Publications',
    nav_teach: 'Teaching', nav_activity: 'Activity', nav_projects: 'Projects →', nav_calculator: 'Calculator →', nav_electrostatics: 'Electrostatics →', nav_teaching_materials: 'Course materials →',
    additional_edu_h: 'Continuing professional education', retraining_h: 'Professional retraining diplomas', training_h: 'Professional development certificates', credential_hours: 'academic hours', qualification_label: 'Qualification',
    edu_h: 'Education', qual_h: 'Qualification works', aff_h: 'Affiliations',
    art_h: 'Journal articles', proc_h: 'Proceedings papers', abs_h: 'Conference abstracts', book_h: 'Books',
    conf_h: 'Conference reports', misc_h: 'Media appearances', teach_h: 'Teaching',
    awards_h: 'Awards & memberships', patents_h: 'Patents', pat_show: 'Show certificate', pat_hide: 'Hide certificate', pat_open: 'Open full size', pat_no: 'No.', pat_app: 'Application', pat_filed: 'filed', pat_reg: 'Registered', pat_holder: 'Holder', pat_authors: 'Author', award_label: 'Award', membership_label: 'Membership',
    activity_h: 'Activity', rev_h: 'Peer reviews', abs_show: 'Abstract', abs_hide: 'Collapse',
    foot_org: 'Lavrentyev Institute of Hydrodynamics SB RAS · Novosibirsk State University',
    foot_note: 'Profile data as of 2026.',
    more: 'Show more', less: 'Less', supervisor: 'Supervisor', hours: 'hours', sem: 'seminars', lect: 'lectures', prac: 'lab practicum'
  }
};

function hl(s) { return (s || '').replace(/\*\*(.+?)\*\*/g, '<span class="hl">$1</span>'); }

var FLAGS = {
  ru: '<svg viewBox="0 0 9 6"><rect width="9" height="6" fill="#fff"/><rect y="2" width="9" height="2" fill="#0039a6"/><rect y="4" width="9" height="2" fill="#d52b1e"/></svg>',
  jp: '<svg viewBox="0 0 9 6"><rect width="9" height="6" fill="#fff"/><circle cx="4.5" cy="3" r="1.8" fill="#bc002d"/></svg>',
  cn: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#de2910"/><g fill="#ffde00"><path id="cns" d="M5 2 6.18 5.63 3.09 3.39 6.91 3.39 3.82 5.63z"/><use href="#cns" transform="translate(10,-0.2) scale(0.33)"/><use href="#cns" transform="translate(12,1.8) scale(0.33)"/><use href="#cns" transform="translate(12,4.3) scale(0.33)"/><use href="#cns" transform="translate(10,6.3) scale(0.33)"/></g></svg>'
};
function flagHTML(code) {
  if (!code || !FLAGS[code]) return '';
  return '<span class="aff-flag">' + FLAGS[code] + '</span>';
}

function pubHTML(p, i) {
  var T = I18N[LANG];
  var au = p.au ? ('<div class="pub-authors">' + markMe(p.au[LANG]) + '</div>') : '';
  var footInner = badges(p.db) + doiLink(p.doi);
  if (p.library_url) footInner += '<a class="doi" href="' + p.library_url + '" target="_blank" rel="noopener noreferrer">' + (LANG === 'ru' ? 'Читать в ЭБ НГУ ↗' : 'Read at NSU Digital Library ↗') + '</a>';
  if (p.abs) footInner += '<button class="abs-toggle" onclick="toggleAbs(this)">▸ ' + T.abs_show + '</button>';
  var foot = footInner ? ('<div class="pub-foot">' + footInner + '</div>') : '';
  var abstract = '';
  if (p.abs) {
    var txt = (p.abs.text && p.abs.text[LANG]) ? '<p>' + p.abs.text[LANG] + '</p>' : '';
    var ph = (p.abs.photos && p.abs.photos.length) ? carouselHTML(p.abs.photos) : '';
    abstract = '<div class="pub-abstract">' + txt + ph + '</div>';
  }
  return '<div class="pub"><div class="pub-n">' + (i + 1) + '</div><div class="pub-body">' +
    '<div class="pub-title">' + p.t[LANG] + '</div>' + au + '<div class="pub-venue">' + p.v[LANG] + '</div>' + foot + abstract + '</div></div>';
}

function renderHighlights() {
  var H = DATA.HIGHLIGHTS || {}, T = I18N[LANG];
  var cv = LANG === 'ru' ? DATA.CV_RU : DATA.CV_EN;
  $('#cv-link').href = cv;
  $('#cv-download').href = cv;
  function picture(name, alt) { return '<img src="' + IMG(name) + '" alt="' + alt.replace(/"/g, '&quot;') + '" loading="lazy">'; }
  $('#news-list').innerHTML = (H.news || []).map(function(x) {
    return '<article class="news-item"><div class="news-date">' + x.date[LANG] + '</div><h3>' + x.title[LANG] + '</h3><p>' + x.desc[LANG] + '</p><a class="feature-link" href="' + x.href + '">' + T.research_link + '</a></article>';
  }).join('');
  $('#selected-grid').innerHTML = (H.selected || []).map(function(x) {
    var p = (DATA.ARTICLES || []).find(function(a){return a.doi === x.doi;});
    if (!p) return '';
    var alt = x.image_label[LANG];
    return '<article class="selected-card">' + picture(x.image, alt) + '<div class="image-note">' + alt + '</div><div class="feature-body"><div class="selected-venue">' + p.v[LANG] + '</div><h3>' + p.t[LANG] + '</h3><p>' + x.desc[LANG] + '</p><div class="selected-links">' + doiLink(p.doi) + '<a class="feature-link" href="#articles">' + T.all_pubs + '</a></div></div></article>';
  }).join('');
}

function renderAdditionalEducation(){
  var d=DATA.ADDITIONAL_EDU||{}, T=I18N[LANG], root=$('#additional-edu');
  if(!root)return;
  function local(v){return v&&v[LANG]||'';}
  function esc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  var diplomas=d.diplomas||[], groups=d.groups||[];
  $('#additional-edu-count').textContent=diplomas.length+groups.reduce(function(n,g){return n+g.items.length;},0);
  root.innerHTML='<h3 class="credential-heading">'+T.retraining_h+'</h3><div class="grid2 credential-diplomas">'+diplomas.map(function(x){
    return '<article class="card credential-card"><div class="credential-org">'+esc(local(x.org))+'</div><h4>'+esc(local(x.title))+'</h4><div class="credential-meta">'+esc(local(x.period))+'</div>'+(x.qualification?'<div class="credential-qualification">'+T.qualification_label+': '+esc(local(x.qualification))+'</div>':'')+'</article>';
  }).join('')+'</div><h3 class="credential-heading training-heading">'+T.training_h+'</h3><div class="credential-groups">'+groups.map(function(g){
    return '<section class="card credential-group"><h4>'+esc(local(g.org))+'</h4><ul>'+g.items.map(function(x){return '<li><span class="credential-title">'+esc(local(x.title))+'</span><span class="credential-meta">'+x.year+(x.hours?' · '+x.hours+' '+T.credential_hours:'')+'</span></li>';}).join('')+'</ul></section>';
  }).join('')+'</div>';
}

function render() {
  var T = I18N[LANG];
  applyI18n();
  renderHighlights();
  var P = DATA.PROFILE || { name: {}, eyebrow: {}, role: {}, ids: {} };
  document.title = P.name[LANG] || 'Профиль';

  $$('[data-bind]').forEach(function (el) {
    var k = el.dataset.bind;
    if (k === 'name') el.textContent = P.name[LANG];
    else if (k === 'eyebrow') el.textContent = P.eyebrow[LANG];
    else if (k === 'role') el.textContent = P.role[LANG];
  });

  $('#hero-photo').innerHTML = '<img src="' + IMG(P.photo) + '" alt="' + (P.name[LANG] || '') + '">';
  var ids = P.ids || {};
  var chips = '';
  if (ids.ORCID) chips += '<a class="chip" href="https://orcid.org/' + ids.ORCID + '" target="_blank" rel="noopener"><span class="k">ORCID</span> ' + ids.ORCID + '</a>';
  if (ids.Scopus) chips += '<a class="chip" href="https://www.scopus.com/authid/detail.uri?authorId=' + ids.Scopus + '" target="_blank" rel="noopener"><span class="k">Scopus</span> ' + ids.Scopus + '</a>';
  if (ids.ResearcherID) chips += '<span class="chip"><span class="k">ResearcherID</span> ' + ids.ResearcherID + '</span>';
  if (ids['РИНЦ']) chips += '<span class="chip"><span class="k">РИНЦ</span> ' + ids['РИНЦ'] + '</span>';
  if (ids.Email) chips += '<a class="chip" href="mailto:' + ids.Email + '"><span class="k">@</span> ' + ids.Email + '</a>';
  if (ids.Email2) chips += '<a class="chip" href="mailto:' + ids.Email2 + '"><span class="k">@</span> ' + ids.Email2 + '</a>';
  $('#hero-meta').innerHTML = chips;
  $('#foot-links').innerHTML =
    (ids.Email ? '<a href="mailto:' + ids.Email + '">' + ids.Email + '</a>' : '') +
    (ids.ORCID ? '<a href="https://orcid.org/' + ids.ORCID + '" target="_blank" rel="noopener">ORCID ' + ids.ORCID + '</a>' : '') +
    (ids.Scopus ? '<a href="https://www.scopus.com/authid/detail.uri?authorId=' + ids.Scopus + '" target="_blank" rel="noopener">Scopus ' + ids.Scopus + '</a>' : '');

  var A = function (x) { return (x || []).length; };
  var stats = [
    { n: A(DATA.ARTICLES), l: { ru: 'статьи в журналах', en: 'journal articles' } },
    { n: A(DATA.ABSTRACTS), l: { ru: 'тезисы докладов', en: 'abstracts' } },
    { n: A(DATA.CONF), l: { ru: 'доклады', en: 'conf. reports' } },
    { n: A(DATA.BOOKS), l: { ru: 'книги', en: 'books' } }
  ];
  $('#readout').innerHTML = stats.map(function (s) { return '<div class="stat"><div class="n">' + s.n + '</div><div class="l">' + s.l[LANG] + '</div></div>'; }).join('');

  var edu = '';
  (DATA.EDU || []).forEach(function (e) {
    if (e.position) edu += '<div class="card"><div class="sub">' + e.title[LANG] + '</div><h3>' + e.lab[LANG] + '</h3><div class="txt">' + e.org[LANG] + '</div></div>';
    else edu += '<div class="card"><div class="sub">' + e.year + '</div><h3>' + e.deg[LANG] + '</h3><div class="txt">' + e.org[LANG] + '</div></div>';
  });
  $('#edu-grid').innerHTML = edu;
  renderAdditionalEducation();

  $('#qual-list').innerHTML = (DATA.QUALS || []).map(function (q, i) { return '<li><span class="idx">' + String(i + 1).padStart(2, '0') + '</span><div><div class="t">' + q.t[LANG] + '</div><div class="m">' + q.deg[LANG] + ' · ' + q.year + ' · ' + T.supervisor + ': ' + q.sup + '</div></div></li>'; }).join('');

  $('#aff-grid').innerHTML = (DATA.AFF || []).map(function (a) {
    var body;
    if (a.positions && a.positions.length) {
      var noFlag = a.positions.every(function (q) { return q.current !== true; });
      var last = a.positions.length - 1;
      body = '<ul class="pos-list">' + a.positions.map(function (p, k) {
        var cur = p.current === true || (noFlag && k === last);
        return '<li class="' + (cur ? 'pos-current' : '') + '">' + p[LANG] + '</li>';
      }).join('') + '</ul>';
    } else {
      body = '<div class="txt">' + (a.d ? a.d[LANG] : '') + '</div>';
    }
    return '<div class="card card-aff">' + flagHTML(a.flag) + '<div class="sub">' + a.abbr + '</div><h3>' + a.org[LANG] +
      '</h3>' + body + '<span class="tag">' + a.period + '</span></div>';
  }).join('');

  $('#articles-list').innerHTML = (DATA.ARTICLES || []).map(pubHTML).join('');
  $('#proc-list').innerHTML = (DATA.PROC || []).map(pubHTML).join('');
  $('#abs-list').innerHTML = (DATA.ABSTRACTS || []).map(pubHTML).join('');
  $('#book-list').innerHTML = (DATA.BOOKS || []).map(pubHTML).join('');
  $('#conf-list').innerHTML = (DATA.CONF || []).map(function (c, i) { var au = c.au ? ('<div class="pub-authors">' + markMe(c.au[LANG]) + '</div>') : ''; return '<div class="pub"><div class="pub-n">' + (i + 1) + '</div><div class="pub-body"><div class="pub-title">' + c.t[LANG] + '</div>' + au + '<div class="pub-venue">' + c.v[LANG] + '</div></div></div>'; }).join('');
  $('#awards-list').innerHTML = (DATA.AWARDS || []).map(function (a, i) {
  var tag = a.type === 'membership' ? T.membership_label : T.award_label;
  var meta = tag + (a.year ? ' · ' + a.year : '') + (a.org ? ' · ' + a.org[LANG] : '');
  return '<li><span class="idx">' + String(i + 1).padStart(2, '0') + '</span>' +
    '<div><div class="t">' + a.title[LANG] + '</div><div class="m">' + meta + '</div></div></li>';
}).join('');
  $('#patents-list').innerHTML = (DATA.PATENTS || []).map(function (p, i) {
    var imageFile = p.image && (!p.original_text || (DATA.PATENT_IMAGE_PATHS || []).indexOf('/images/' + p.image) >= 0) ? p.image : null;
    var img = IMG(imageFile), id = 'pat-' + i;
    var meta = T.pat_no + ' ' + p.number + (p.application ? ' · ' + T.pat_app + ' ' + T.pat_no + ' ' + p.application + (p.filed ? ' (' + T.pat_filed + ' ' + p.filed[LANG] + ')' : '') : '') + (p.registered ? ' · ' + T.pat_reg + ': ' + p.registered[LANG] : '');
    var detail = (p.holder ? '<div class="m">' + T.pat_holder + ': ' + p.holder[LANG] + '</div>' : '') + (p.authors ? '<div class="m">' + T.pat_authors + ': ' + markMe(p.authors[LANG]) + '</div>' : '');
    var btn = (p.image || p.translation_en) ? '<button type="button" class="pat-btn" aria-expanded="false" aria-controls="' + id + '" onclick="togglePat(this)">' + T.pat_show + '</button>' : '';
    var tr = p.translation_en;
    var translation = tr ? '<div class="pat-translation" lang="en">' +
      '<div class="pat-translation-label">' + (LANG === 'ru' ? 'Английский перевод · неофициальный' : 'English translation · unofficial') + '</div>' +
      '<div class="pat-translation-country">' + tr.country + '</div>' +
      '<h3>' + tr.heading + '</h3><p class="pat-translation-number">No. ' + p.number + '</p>' +
      '<p class="pat-translation-title">' + p.title.en + '</p>' +
      '<dl><dt>Rights holder</dt><dd>' + tr.holder + '</dd>' +
      '<dt>' + (p.original_text ? 'Authors' : 'Author') + '</dt><dd>' + tr.author + '</dd>' +
      '<dt>Application No.</dt><dd>' + p.application + '</dd>' +
      '<dt>Filing date</dt><dd>' + tr.filed + '</dd>' +
      '<dt>Date of state registration in the Register of Computer Programs</dt><dd>' + tr.registered + '</dd></dl>' +
      '<p class="pat-translation-sign">' + tr.authority + '<br>' + tr.signatory + '</p>' +
      '<p class="pat-translation-note">' + tr.signature_note + '</p></div>' : '';
    var original = imageFile ? '<div class="pat-original">' + (tr ? '<div class="pat-translation-label">' + (LANG === 'ru' ? 'Оригинал на русском языке' : 'Russian original') + '</div>' : '') + '<a href="' + img + '" target="_blank" rel="noopener"><img src="' + img + '" alt="' + p.title[LANG].replace(/"/g, '&quot;') + '" loading="lazy"></a><a class="pat-open" href="' + img + '" target="_blank" rel="noopener">' + T.pat_open + ' ↗</a></div>' :
      (p.original_text ? '<div class="pat-translation" lang="ru"><div class="pat-translation-label">' + (LANG === 'ru' ? 'Текст свидетельства · без скана' : 'Russian certificate transcription · no scan') + '</div><div class="pat-translation-country">Российская Федерация</div><h3>' + p.kind.ru + '</h3><p class="pat-translation-number">№ ' + p.number + '</p><p class="pat-translation-title">' + p.title.ru + '</p><dl><dt>Правообладатель</dt><dd>' + p.holder.ru + ' (RU)</dd><dt>Авторы</dt><dd>' + p.original_text.authors + '</dd><dt>Заявка №</dt><dd>' + p.application + '</dd><dt>Дата поступления</dt><dd>' + p.filed.ru + '</dd><dt>Дата государственной регистрации в Реестре программ для ЭВМ</dt><dd>' + p.registered.ru + '</dd></dl><p class="pat-translation-sign">Руководитель Федеральной службы по интеллектуальной собственности<br>Ю.С. Зубов</p></div>' : '');
    var fig = (original || translation) ? '<div class="pat-img' + (original && translation ? ' pat-pair' : '') + '" id="' + id + '" hidden>' + original + translation + '</div>' : '';
    return '<li><span class="idx">' + String(i + 1).padStart(2, '0') + '</span><div class="pat-body"><div class="m pat-kind">' + p.kind[LANG] + '</div><div class="t">' + p.title[LANG] + '</div><div class="m">' + meta + '</div>' + detail + btn + fig + '</div></li>';
  }).join('');
  $('#media-list').innerHTML = (DATA.MEDIA || []).map(function (m, i) {
    var title = m.href
      ? '<a class="t" href="' + m.href + '" target="_blank" rel="noopener">' + m.t[LANG] + '</a>'
      : '<div class="t">' + m.t[LANG] + '</div>';
    return '<li><span class="idx">' + String(i + 1).padStart(2, '0') + '</span><div>' +
      title + '<div class="m">' + m.m[LANG] + '</div></div></li>';
  }).join('');

  var TE = DATA.TEACHING || { items: [], photos: [] };
  $('#teach-list').innerHTML = (TE.items || []).map(function (t, i) { return '<li><span class="idx">' + String(i + 1).padStart(2, '0') + '</span><div><div class="t">' + t.c[LANG] + '</div><div class="m">' + t.term[LANG] + ' · ' + T[t.type] + ' · ' + t.h + ' ' + T.hours + '</div></div></li>'; }).join('');
  var tph = TE.photos || [];
  if (tph.length) { $('#teach-carousel').innerHTML = carouselHTML(tph); $('#teach-wrap').classList.remove('no-photos'); }
  else { $('#teach-carousel').innerHTML = ''; $('#teach-wrap').classList.add('no-photos'); }

  $('#act-list').innerHTML = (DATA.ACTIVITY || []).map(function (a) {
    var slides = a.slides || [];
    var photos = slides.map(function (s) { return s.photo; });
    var firstCap = (slides[0] && slides[0].caption) ? slides[0].caption[LANG] : '';
    var caps = encodeURIComponent(JSON.stringify(slides.map(function (s) {
      return (s.caption && s.caption[LANG]) || '';
    })));
    return '<div class="act" data-caps="' + caps + '">' + carouselHTML(photos) +
      '<div class="act-cap"><h3>' + a.title[LANG] + '</h3>' +
      '<p class="act-text">' + firstCap + '</p></div></div>';
  }).join('');

  var revList = $('#rev-list'); if (revList) revList.innerHTML = (DATA.REVIEWS || []).map(function (r, i) { return '<li class="pub"><div class="pub-n">' + (i + 1) + '</div><div class="pub-body"><div class="pub-title" style="font-size:1rem">' + r.t[LANG] + '</div><div class="pub-venue" style="margin-top:6px">' + r.j + '</div></div></li>'; }).join('');

  var setc = function (id, arr) { var el = document.getElementById(id); if (el) el.textContent = '[' + (arr || []).length + ']'; };
  setc('art-c', DATA.ARTICLES); setc('proc-c', DATA.PROC); setc('abs-c', DATA.ABSTRACTS); setc('book-c', DATA.BOOKS);
  setc('conf-c', DATA.CONF); setc('patents-c', DATA.PATENTS); setc('teach-c', TE.items); setc('rev-c', DATA.REVIEWS);
  $$('.morebtn').forEach(function (b) { var w = document.getElementById(b.dataset.target); b.textContent = w.classList.contains('collapsed') ? T.more : T.less; });

  initCarousels();
}

function buildWave() {
  var path = document.querySelector('.wave path'); if (!path) return;
  var W = 1440, H = 220, mid = H * 0.55, d = 'M0 ' + mid;
  for (var x = 0; x <= W; x += 4) { var t = x / W; var y = mid - Math.sin(t * Math.PI * 9) * 90 * Math.exp(-t * 2.4); d += ' L' + x + ' ' + y.toFixed(1); }
  path.setAttribute('d', d);
}
buildWave();
boot();
