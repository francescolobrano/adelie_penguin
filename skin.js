/* Adélie Penguin: applies a skin to the page (window and phone pages). The skin is a short text, saved by the launcher in
   the settings folder: "dark", "light", "cg <hue 0-359> <gradient 0-100>", "fantasy", "scifi", "hacker green|blue|red". */
var theme="dark",SKIN="",C={font:'"Endurance Sans","Helvetica Neue",Arial,sans-serif'};
var SKIN_RE=/^(dark|light|fantasy|scifi|cg [0-9]{1,3} [0-9]{1,3}|hacker (green|blue|red))$/;
function hslHex(h,s,l){h=((h%360)+360)%360;s=Math.max(0,Math.min(100,s))/100;l=Math.max(0,Math.min(100,l))/100;
  var a=s*Math.min(l,1-l);function f(n){var k=(n+h/30)%12;return l-a*Math.max(-1,Math.min(k-3,9-k,1))}
  return "#"+[f(0),f(8),f(4)].map(function(v){return ("0"+Math.round(v*255).toString(16)).slice(-2)}).join("")}
function hexRgb(x){var n=parseInt(x.slice(1),16);return [n>>16&255,n>>8&255,n&255]}
/* C-G: every colour from one hue and the depth of the sky (as in Puffin); the status colours never change */
function cgVars(h,g){function H(dh,s,l){return hslHex(h+dh,s,l)}var or=H(0,100,34);
  return {or:or,dim:H(0,28,46),soft:H(0,62,24),ink:H(0,74,15),brand:H(0,88,33),cy:H(-34,100,28),
    bg:H(0,100,96.7),hov:H(0,100,91.5),hov2:H(0,100,94.7),bar:H(0,85,93.5),bg2:H(0,60,90),flash:H(0,100,87),
    grid:H(0,50,87.5),grid2:H(0,35,67),grid3:H(0,50,92.5),line:"rgba("+hexRgb(or).join(",")+",.24)",veil:"rgba("+hexRgb(H(0,84,18)).join(",")+",.30)",
    fr:H(0,72,71),g1:H(0,100,97.3),g2:H(0,88,96.5-.04*g),b1:H(0,100,98),b2:H(0,95,93),b3:H(0,100,96),bh1:H(0,100,94),bh2:H(0,100,88),bh3:H(0,100,93),hd:H(0,100,96),
    o1:H(0,100,97.5),o2:H(0,100,92.5),o3:H(0,85,86.5),oh1:H(0,100,95),oh2:H(0,100,86),oh3:H(0,90,78),
    sky0:H(0,40+.5*g,92-.6*g),sky1:H(0,50+.4*g,94-.45*g),sky2:H(0,60+.25*g,96-.25*g),sky3:H(-8,70+.2*g,97-.1*g)}}
function skinApply(s){
  s=SKIN_RE.test(s||"")?s:"dark";if(s===SKIN)return;SKIN=s;
  var p=s.split(" "),b=document.body,l=b.classList,v,k;theme=p[0];
  function on(c,x){l[x?"add":"remove"](c)}
  on("light",theme==="light"||theme==="cg");on("cg",theme==="cg");on("fantasy",theme==="fantasy");on("scifi",theme==="scifi");
  on("hacker",theme==="hacker");on("hakB",s==="hacker blue");on("hakR",s==="hacker red");
  v=cgVars(+p[1]%360||0,Math.min(100,+p[2]||0));
  for(k in v){if(theme==="cg")b.style.setProperty("--"+k,v[k]);else b.style.removeProperty("--"+k)}
  C.font=theme==="hacker"?'"SF Mono",Menlo,Monaco,monospace':'"Endurance Sans","Helvetica Neue",Arial,sans-serif';
  var cs=getComputedStyle(b);["or","dim","gr","rd","yl","cy","soft","ink","bg"].forEach(function(n){C[n]=cs.getPropertyValue("--"+n).trim()});
  document.documentElement.style.background=theme==="cg"?v.sky1:C.bg;
  var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",theme==="cg"?v.sky0:C.bg);
  if(typeof fxSync==="function")fxSync();
}
