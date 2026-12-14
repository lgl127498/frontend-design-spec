(function() {
  'use strict';
  var order = document.getElementById('order-notification'), marketing = document.getElementById('marketing-notification');
  var save = document.getElementById('save-settings'), status = document.getElementById('save-status');
  var error = document.getElementById('save-error'), confirm = document.getElementById('leave-confirm');
  var profileNav = document.getElementById('profile-nav'), notificationsNav = document.getElementById('notifications-nav');
  var snapshot = {order:true, marketing:false}, busy = false, attempts=0, saved=false;
  function dirty() { return order.checked !== snapshot.order || marketing.checked !== snapshot.marketing; }
  function feedback() {
    save.disabled = busy || !dirty();
    save.textContent = busy ? '保存中…' : error.textContent ? '重试保存' : '保存设置';
    order.disabled = marketing.disabled = profileNav.disabled = notificationsNav.disabled = busy;
    document.getElementById('notifications-panel').setAttribute('aria-busy', String(busy));
    status.textContent = busy ? '保存中…' : dirty() ? '有未保存的更改' : saved ? '已保存（本次会话）' : '没有未保存的更改';
  }
  function changed() { saved=false; error.textContent=''; feedback(); }
  order.addEventListener('change',changed); marketing.addEventListener('change',changed);
  save.addEventListener('click',function() {
    if(busy || !dirty()) return;
    busy=true; error.textContent=''; confirm.hidden=true; attempts+=1; feedback();
    window.setTimeout(function() {
      busy=false;
      if(attempts===1) error.textContent='本次模拟保存失败，修改已保留，请重试。';
      else { snapshot={order:order.checked,marketing:marketing.checked}; saved=true; }
      feedback();
    },700);
  });
  function profile() {
    confirm.hidden=true;
    document.getElementById('notifications-panel').hidden=true;
    document.getElementById('profile-panel').hidden=false;
    notificationsNav.removeAttribute('aria-current'); profileNav.setAttribute('aria-current','page');
    document.getElementById('profile-title').focus();
  }
  profileNav.addEventListener('click',function(){ if(dirty()) {confirm.hidden=false; document.getElementById('stay').focus();} else profile(); });
  document.getElementById('stay').addEventListener('click',function(){ confirm.hidden=true; profileNav.focus(); });
  document.getElementById('discard').addEventListener('click',function(){order.checked=snapshot.order;marketing.checked=snapshot.marketing;error.textContent='';feedback();profile();});
  notificationsNav.addEventListener('click',function(){ document.getElementById('profile-panel').hidden=true;document.getElementById('notifications-panel').hidden=false;profileNav.removeAttribute('aria-current');notificationsNav.setAttribute('aria-current','page');feedback(); });
  window.addEventListener('beforeunload',function(event){ if(dirty()) {event.preventDefault();event.returnValue='';} });
  feedback();
}());
