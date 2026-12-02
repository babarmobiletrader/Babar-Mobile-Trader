(function(){
  function initBmtNavigation(){
    var home = location.pathname.endsWith('/') || /index\.html$/i.test(location.pathname);
    var homeUrl = 'index.html';
    function make(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
    var top;
    if(home){
      var actions=document.querySelector('.nav-actions');
      if(actions && !document.getElementById('bmtBell')){
        var bell=make('button','nav-icon','🔔');bell.type='button';bell.id='bmtBell';bell.setAttribute('aria-label','Notifications');actions.appendChild(bell);
        var note=make('div','bmt-notice','No new notifications. For the latest stock and offers, contact Babar Mobile Trader on WhatsApp.');
        note.id='bmtNotice';document.body.appendChild(note);
        bell.addEventListener('click',function(){note.classList.toggle('show');});
      }
    }else{
      top=make('div','bmt-topbar');
      var menu=make('button','','☰ Menu');menu.type='button';menu.id='bmtGlobalMenu';
      var search=make('input','bmt-top-search');search.type='search';search.placeholder='Search mobile model...';search.setAttribute('aria-label','Search mobile models');
      var actions=make('div','bmt-top-actions');
      var bell=make('button','','🔔');bell.type='button';bell.setAttribute('aria-label','Notifications');
      var note=make('div','bmt-notice','No new notifications. For the latest stock and offers, contact Babar Mobile Trader on WhatsApp.');
      var wrap=make('div','bmt-bell-wrap');wrap.appendChild(bell);wrap.appendChild(note);actions.appendChild(wrap);
      top.appendChild(menu);top.appendChild(search);top.appendChild(actions);
      var header=document.querySelector('body > header');
      if(header)header.insertAdjacentElement('afterend',top);else document.body.insertBefore(top,document.body.firstChild);
      menu.addEventListener('click',openDrawer);
      bell.addEventListener('click',function(){note.classList.toggle('show');});
      search.addEventListener('keydown',function(e){if(e.key==='Enter'&&search.value.trim())location.href=homeUrl+'?search='+encodeURIComponent(search.value.trim())+'#mobiles';});
    }
    var overlay=make('div','bmt-global-overlay');overlay.id='bmtGlobalOverlay';
    var drawer=make('aside','bmt-global-drawer');drawer.setAttribute('aria-label','Main menu');
    var head=make('div','bmt-drawer-head');head.appendChild(make('strong','','BMT Menu'));
    var close=make('button','','×');close.type='button';close.setAttribute('aria-label','Close menu');head.appendChild(close);drawer.appendChild(head);
    var links=[
      ['Home','index.html#home'],['Explore','index.html#explore'],['Categories','index.html#brands'],['All Mobiles','index.html#mobiles'],
      ['New iPhones','new-iphones-karachi.html'],['Used iPhones','used-iphones-karachi.html'],['Samsung Phones','samsung-phones-karachi.html'],
      ['Google Pixel','google-pixel-karachi.html'],['Mobile Accessories','mobile-accessories-karachi.html'],['Mobile Prices','mobile-prices-karachi.html'],
      ['JV vs Non-PTA Guide','jv-vs-non-pta-iphone-karachi.html'],['Wholesale Registration','wholesale.html'],
      ['iOS vs Android','ios-vs-android.html'],['PTA IMEI Check','pta-imei-check.html'],
      ['Shopping Cart','index.html?openCart=1'],['My Account','customer-account.html'],['About Us','about-us.html'],['Contact Us','contact-us.html']
    ];
    links.forEach(function(item){var a=make('a','',item[0]);a.href=item[1];drawer.appendChild(a);});
    document.body.appendChild(overlay);document.body.appendChild(drawer);
    function openDrawer(){drawer.classList.add('open');overlay.classList.add('show');document.body.style.overflow='hidden';}
    function closeDrawer(){drawer.classList.remove('open');overlay.classList.remove('show');document.body.style.overflow='';}
    close.addEventListener('click',closeDrawer);overlay.addEventListener('click',closeDrawer);
    var bottom=make('nav','bmt-bottom-nav');bottom.setAttribute('aria-label','Quick navigation');
    var items=[['⌂','Home','index.html#home'],['⌕','Explore','index.html#explore'],['▦','Categories','index.html#brands'],['🛒','Cart','index.html?openCart=1'],['♙','Account','customer-account.html']];
    items.forEach(function(item){
      var a=make('a','');a.href=item[2];a.appendChild(make('span','bmt-nav-icon',item[0]));a.appendChild(make('span','',item[1]));
      if((item[1]==='Home'&&home)||((item[1]==='Profile'||item[1]==='Account')&&/customer-account\.html$/i.test(location.pathname)))a.classList.add('active');
      if(item[1]==='Cart'&&home){a.href='#';a.addEventListener('click',function(e){e.preventDefault();var b=document.getElementById('cartOpen');if(b)b.click();});}
      bottom.appendChild(a);
    });
    document.body.appendChild(bottom);
    if(home){
      var params=new URLSearchParams(location.search);
      var q=params.get('search');var input=document.getElementById('search');
      if(q&&input){input.value=q;input.dispatchEvent(new Event('input',{bubbles:true}));}
      if(params.get('openCart')==='1'){var cart=document.getElementById('cartOpen');if(cart)cart.click();}
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initBmtNavigation);else initBmtNavigation();
})();