(()=>{
  function update(){
    const hour=Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Taipei',hour:'2-digit',hourCycle:'h23'}).format(new Date()));
    document.documentElement.dataset.mapTheme=(hour>=18||hour<6)?'night':'day';
  }
  update();setInterval(update,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)update()});
})();
