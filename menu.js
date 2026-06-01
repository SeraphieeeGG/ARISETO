(function(){
  var pages=[
    {href:'index.html',   em:'\u{1F3E0}', label:'Dashboard'},
    {href:'disease.html', em:'\u{1F33F}', label:'Disease Detection'},
    {href:'yield.html',   em:'\u{1F4CA}', label:'Yield Estimator'},
    {href:'calendar.html',em:'\u{1F4C5}', label:'Crop Calendar'},
    {href:'weather.html', em:'\u2600',    label:'Weather & Alerts'},
    {href:'chatbot.html', em:'\u{1F916}', label:'AI Chatbot'},
    {href:'records.html', em:'\u{1F4CB}', label:'Farm Records'}
  ];
  var cur = location.pathname.split('/').pop() || 'index.html';
  var links = pages.map(function(p){
    var isActive = p.href === cur;
    return '<a href="'+p.href+'" class="dlink'+(isActive?' dactive':'')+'">'+
      '<span class="dicon">'+p.em+'</span>'+
      '<span>'+p.label+'</span></a>';
  }).join('');

  var style = document.createElement('style');
  style.textContent = [
    '.dlink{display:flex;align-items:center;gap:12px;padding:13px 18px;color:#1A1A1A;font-size:.92rem;font-weight:600;text-decoration:none;border-left:3px solid transparent;transition:background .15s;}',
    '.dlink:hover{background:#F4F6F4;}',
    '.dactive{background:#E8F5E9 !important;color:#2E7D32 !important;border-left-color:#2E7D32 !important;}',
    '.dicon{font-size:1.2rem;width:28px;text-align:center;display:inline-block;}'
  ].join('');
  document.head.appendChild(style);

  var overlay = document.createElement('div');
  overlay.id = 'dOverlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:1500;display:none;backdrop-filter:blur(2px);transition:opacity .25s;';
  overlay.onclick = closeDrawer;

  var drawer = document.createElement('div');
  drawer.id = 'dDrawer';
  drawer.style.cssText = 'position:fixed;top:0;left:0;bottom:0;width:78%;max-width:290px;background:#fff;z-index:1600;transform:translateX(-100%);transition:transform .3s cubic-bezier(.34,1.1,.64,1);display:flex;flex-direction:column;box-shadow:4px 0 24px rgba(0,0,0,.2);';
  drawer.innerHTML =
    '<div style="background:linear-gradient(135deg,#1B5E20,#2E7D32);padding:28px 18px 18px;color:#fff;">' +
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">' +
        '<span style="font-size:2rem;">&#127806;</span>' +
        '<div>' +
          '<div style="font-size:1.15rem;font-weight:800;">ARISETO</div>' +
          '<div style="font-size:.68rem;opacity:.75;text-transform:uppercase;letter-spacing:.5px;">Farm Management</div>' +
        '</div>' +
      '</div>' +
      '<div style="font-size:.8rem;opacity:.75;">&#128205; San Miguel, Bulacan</div>' +
    '</div>' +
    '<nav style="flex:1;padding:10px 0;overflow-y:auto;">' + links + '</nav>' +
    '<div style="padding:14px 18px;border-top:1px solid #E0E0E0;font-size:.73rem;color:#888;text-align:center;">ARISETO v2.0 &#127806; Para sa mga Magsasaka</div>';

  document.body.appendChild(overlay);
  document.body.appendChild(drawer);

  var btn = document.querySelector('.navbar-menu-btn');
  if(btn) btn.onclick = openDrawer;

  function openDrawer(){
    overlay.style.display = 'block';
    drawer.style.transform = 'translateX(0)';
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer(){
    overlay.style.display = 'none';
    drawer.style.transform = 'translateX(-100%)';
    document.body.style.overflow = '';
  }
  window.closeDrawer = closeDrawer;
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeDrawer(); });
})();