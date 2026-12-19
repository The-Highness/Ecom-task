// A single tap keeps the logo's home link; a quick second tap opens the admin dashboard.
document.querySelectorAll('.company-brand').forEach(brand=>{
  let pendingClick;
  brand.addEventListener('click',event=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    if(pendingClick){
      clearTimeout(pendingClick);
      pendingClick=null;
      sessionStorage.setItem('admin-dashboard-unlock','yes');
      window.location.assign('admin.html');
      return;
    }
    pendingClick=setTimeout(()=>{
      pendingClick=null;
      window.location.assign(brand.href);
    },320);
  });
});
