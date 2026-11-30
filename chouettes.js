/* Chouettes Culture+Sport : dessin SVG simplifié, clignement et flottement */
(function(){
  function shade(hex,f){var n=parseInt(hex.slice(1),16),r=(n>>16)&255,g=(n>>8)&255,b=n&255;
    if(f<1)return 'rgb('+Math.round(r*f)+','+Math.round(g*f)+','+Math.round(b*f)+')';
    var t=f-1;return 'rgb('+Math.round(r+(255-r)*t)+','+Math.round(g+(255-g)*t)+','+Math.round(b+(255-b)*t)+')';}
  function C(x,y,r,fill,extra){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"'+(extra||'')+'/>';}
  function eye(x,y,r,body,delay){
    return C(x,y,r,'#fff')+C(x,y,r*.48,'#07090c')+C(x-r*.19,y-r*.19,r*.18,'#fff')+
      '<rect class="paupiere" x="'+(x-r)+'" y="'+(y-r)+'" width="'+(2*r)+'" height="'+(2*r)+'" fill="'+body+'" style="animation-delay:'+delay+'s"/>';
  }
  window.owlSVG=function(c,acc,label){
    var rx=44,ry=46,cx=80,cy=110,haut=64,dk=shade(c,.72),beak=(c==='#fbbd51')?'#e07b39':'#fbbd51',a=acc||'',s='';
    [-1,1].forEach(function(k){s+='<path d="M'+(cx+k*rx*.62)+' '+(haut+ry*.3)+' L'+(cx+k*rx*.8)+' '+(haut-15)+' L'+(cx+k*rx*.2)+' '+(haut+ry*.1)+' Z" fill="'+dk+'"/>';});
    [-1,1].forEach(function(k){var x=cx+k*rx*.3,y=cy+ry-3;s+='<path d="M'+(x-4)+' '+y+' l-3 9 M'+x+' '+y+' l0 10 M'+(x+4)+' '+y+' l3 9" stroke="'+beak+'" stroke-width="3" stroke-linecap="round" fill="none"/>';});
    s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'"/>';
    s+='<ellipse cx="'+cx+'" cy="'+(cy+ry*.3)+'" rx="'+(rx*.62)+'" ry="'+(ry*.58)+'" fill="rgba(255,255,255,.2)"/>';
    [-1,1].forEach(function(k){s+='<path d="M'+(cx-k*rx*.957)+' '+(cy-ry*.23)+' q'+(-k*rx*.26)+' '+(ry*.69)+' '+(k*rx*.13)+' '+(ry*1.15)+' q'+(k*rx*.35)+' '+(-ry*.31)+' '+(k*rx*.35)+' '+(-ry*1.08)+' z" fill="'+dk+'"/>';});
    var eR=18.5,ex=17.6,ey=cy-ry*.23,d=(Math.random()*4).toFixed(2);
    s+=eye(cx-ex,ey,eR,c,d)+eye(cx+ex,ey,eR,c,(+d+.05).toFixed(2));
    var bY=ey+eR*.35;s+='<path d="M'+cx+' '+bY+' l'+(eR*.55)+' '+(eR*.8)+' l'+(-eR*1.1)+' 0 z" fill="'+beak+'"/>';
    if(a==='ecouteurs'){s+='<path d="M'+(cx-rx*.96)+' '+(ey-2)+' Q'+cx+' '+(haut-30)+' '+(cx+rx*.96)+' '+(ey-2)+'" stroke="#2a3139" stroke-width="5.5" fill="none" stroke-linecap="round"/>';
      [-1,1].forEach(function(k){s+='<rect x="'+(cx+k*rx*.98-6)+'" y="'+(ey-13)+'" width="12" height="24" rx="5" fill="#e2574c" stroke="#2a3139" stroke-width="2"/>';});}
    if(a==='soleil'){[-1,1].forEach(function(k){s+='<rect x="'+(cx+k*ex-eR-2)+'" y="'+(ey-eR*.72)+'" width="'+(2*eR+4)+'" height="'+(eR*1.45)+'" rx="5" fill="#07090c" stroke="#eef2f4" stroke-width="1.6"/>';});
      s+='<path d="M'+(cx-ex+eR+2)+' '+(ey-3)+' L'+(cx+ex-eR-2)+' '+(ey-3)+'" stroke="#eef2f4" stroke-width="2.4"/>';}
    if(a==='fete'){var y0=haut+7,w0=rx*.72;s+='<g transform="rotate(-12 '+cx+' '+y0+')"><path d="M'+(cx-w0*.5)+' '+(y0+3)+' L'+cx+' '+(y0-42)+' L'+(cx+w0*.5)+' '+(y0+3)+' Z" fill="#e2574c"/><path d="M'+(cx-w0*.33)+' '+(y0-11)+' L'+(cx+w0*.33)+' '+(y0-11)+' M'+(cx-w0*.18)+' '+(y0-25)+' L'+(cx+w0*.18)+' '+(y0-25)+'" stroke="#eef2f4" stroke-width="3"/>'+C(cx,y0-43,5.5,'#fbbd51')+'</g>';}
    if(a==='bonnet'){var yb=haut+7,wb=rx*.72;s+='<path d="M'+(cx-wb-3)+' '+(yb+4)+' Q'+cx+' '+(yb-wb*1.55)+' '+(cx+wb+3)+' '+(yb+4)+' Z" fill="#00aeef"/><rect x="'+(cx-wb-4)+'" y="'+(yb-3)+'" width="'+(2*wb+8)+'" height="9" rx="4" fill="#0083b5"/>'+C(cx,yb-wb*.76,7.5,'#eef2f4');}
    if(a==='casquette'){var yc=haut+7,wc=rx*.72;s+='<path d="M'+(cx-wc)+' '+(yc+2)+' Q'+cx+' '+(yc-wc*1.15)+' '+(cx+wc)+' '+(yc+2)+' Z" fill="#6fbc85"/><path d="M'+(cx+wc*.15)+' '+(yc+2)+' Q'+(cx+wc*1.1)+' '+(yc-3)+' '+(cx+wc*1.45)+' '+(yc+5)+' L'+(cx+wc*.15)+' '+(yc+6)+' Z" fill="#4f9a63"/>';}
    return '<svg viewBox="0 0 160 180" '+(label?'role="img" aria-label="'+label+'"':'aria-hidden="true"')+'><g class="flotte" style="animation-delay:-'+d+'s">'+s+'</g></svg>';
  };
  window.paintOwls=function(root){
    Array.prototype.forEach.call((root||document).querySelectorAll('[data-owl]'),function(el){
      el.innerHTML=owlSVG(el.getAttribute('data-owl'),el.getAttribute('data-acc'),el.getAttribute('data-label'));
    });
  };
  window.starSky=function(el,n){
    var h='';for(var i=0;i<n;i++){var s=(Math.random()*2+.6).toFixed(1);
      h+='<i class="etoile" style="left:'+(Math.random()*100).toFixed(1)+'%;top:'+(Math.random()*100).toFixed(1)+'%;width:'+s+'px;height:'+s+'px;animation-delay:-'+(Math.random()*4).toFixed(1)+'s"></i>';}
    el.insertAdjacentHTML('afterbegin',h);
  };
})();
