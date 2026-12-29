for(const key of document.querySelectorAll('.key')){
 const img=key.querySelector('img'),normal=img.src,detail=normal.replace('.png','-detail.png');
 const preload=new Image();preload.src=detail;
 key.onclick=()=>{const show=key.getAttribute('aria-pressed')!=='true';img.src=show?detail:normal;key.setAttribute('aria-pressed',String(show))}
}