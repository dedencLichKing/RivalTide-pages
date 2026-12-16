(function(){
  const release={"version":"3.1.0","build":"d800db803553efac"},base=new URL('../../',location.href);
  const badge=document.createElement('a');badge.textContent='v'+release.version+' · '+release.build.slice(0,8)+'  /  宣传片';
  badge.href='./trailer.html';badge.style.cssText='position:fixed;bottom:4px;right:8px;font:11px system-ui;color:#aabfd9;z-index:4;text-decoration:none';
  document.body.append(badge);
  let latest,notice;
  const safe=()=>!document.getElementById('lobby')?.hidden;
  function update(){
    badge.hidden=!safe();if(!notice)return;
    const b=notice.querySelector('button');b.disabled=!safe();b.textContent=safe()?'更新游戏':'返回主菜单后更新';
  }
  async function check(){
    try{const r=await fetch(new URL('version.json',base),{cache:'no-store'});if(!r.ok)return;latest=await r.json();
      if(latest.build===release.build||notice)return;
      notice=document.createElement('div');notice.setAttribute('role','status');notice.style.cssText='position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:20;padding:10px 14px;border-radius:8px;background:#0b2445;color:white;font:13px system-ui;box-shadow:0 4px 20px #0006';
      const label=document.createElement('span');label.textContent='发现新版本 ';const b=document.createElement('button');b.style.cssText='background:#ffcf25;border:0;border-radius:4px;padding:6px 9px;color:#061329';
      b.onclick=()=>{if(safe()){const u=new URL(base);u.search=location.search;u.hash=location.hash;location.assign(u);}};
      notice.append(label,b);document.body.append(notice);update();
    }catch{}
  }
  setInterval(check,60000);setInterval(update,1500);check();update();
})();
