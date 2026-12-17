// Network section redesign options. index.html?net=1|2|3 (no param = current look).
(function(){
if(/[?&]only=net/.test(location.search))document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('body > section').forEach(function(x){if(x.id!=='net')x.style.display='none'})});
var m=location.search.match(/[?&]net=([1-3])/);if(!m)return;var n=m[1];
var sec=document.getElementById('net');if(!sec)return;sec.classList.add('skin'+n);
var lk=document.createElement('link');lk.rel='stylesheet';lk.href='https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap';document.head.appendChild(lk);
var st=document.createElement('style');st.textContent=`
/* shared: kill the dashboard tells */
#net.skin${n} .ndemo,#net.skin${n} .zhint{display:none}
#net.skin${n} .nd .ring{stroke-width:1.5}
#net.skin${n} .nfilters button i{display:none}
#net.skin${n} .zbtns button{border-radius:0;background:none}

/* 1 · PAPER: cream editorial page, big numerals, text-link filters */
#net.skin1{background:#f4f1ec;color:#2d2a26}
#net.skin1 .nhead{display:grid;grid-template-columns:1.4fr 1fr;align-items:end;gap:48px;padding:110px 64px 36px;border-bottom:1px solid #2d2a26}
#net.skin1 .eyebrow{font:400 15px Inter;letter-spacing:0;text-transform:none;color:#787572;margin-bottom:14px}
#net.skin1 h2{font:400 clamp(44px,5.2vw,84px)/.98 "Instrument Serif",serif;text-transform:none;letter-spacing:-.01em;color:#2d2a26}
#net.skin1 h2 .it{font-style:italic;color:#986b58}
#net.skin1 h2 .brush{display:none}
#net.skin1 .nstats{display:grid;grid-template-columns:repeat(2,auto);justify-content:end;gap:0 40px}
#net.skin1 .nstats div{border:0;border-left:1px solid rgba(45,42,38,.2);border-radius:0;padding:0 0 0 18px;font:400 13px Inter;letter-spacing:0;text-transform:none;color:#787572;white-space:normal}
#net.skin1 .nstats b{display:block;font:400 54px/1 "Instrument Serif",serif;color:#2d2a26;margin:0 0 6px}
#net.skin1 .ntools{padding:18px 64px;border-bottom:1px solid rgba(45,42,38,.15);gap:28px}
#net.skin1 .nfilters{gap:22px}
#net.skin1 .nfilters button{border:0;border-radius:0;padding:4px 0;background:none;font:400 15px Inter;letter-spacing:0;text-transform:none;color:#787572;border-bottom:1px solid transparent}
#net.skin1 .nfilters button:hover{color:#2d2a26}
#net.skin1 .nfilters button.on{background:none;color:#2d2a26;border-bottom-color:#2d2a26}
#net.skin1 .fol,#net.skin1 .shown{font:400 14px Inter;letter-spacing:0;text-transform:none;color:#787572}
#net.skin1 .fol span,#net.skin1 .shown b{color:#2d2a26;font:400 14px Inter}
#net.skin1 .fol input{accent-color:#2d2a26}
#net.skin1 .webwrap{background:none}
#net.skin1 .lk{stroke:#2d2a26;stroke-opacity:.14}
#net.skin1 .lk.hot{stroke-opacity:.7}
#net.skin1 .nd .ring{stroke:#2d2a26!important;stroke-opacity:.35}
#net.skin1 .nd .lb{fill:#2d2a26;font:500 11px Inter;letter-spacing:0;text-transform:none}
#net.skin1 .nd .fl{fill:#787572;font:400 10px Inter}
#net.skin1 .nd .hl{fill:#2d2a26;font:400 22px "Instrument Serif",serif;letter-spacing:0;text-transform:none}
#net.skin1 .hubpill{fill:none;stroke:none}
#net.skin1 .zbtns button{border:1px solid rgba(45,42,38,.3);color:#2d2a26;font:400 14px Inter}

/* 2 · INK: near-black, one giant number, filters as a numbered index */
#net.skin2{background:#0e0d0c;color:#f4f1ec;display:grid;grid-template-columns:minmax(300px,30%) 1fr;grid-template-rows:auto 1fr}
#net.skin2 .nhead{grid-column:1;grid-row:1;display:block;padding:110px 40px 20px 56px;border:0}
#net.skin2 .eyebrow{font:500 13px Inter;letter-spacing:0;text-transform:none;color:rgba(244,241,236,.5);margin-bottom:18px}
#net.skin2 h2{font:600 clamp(34px,2.9vw,50px)/.95 "Barlow Condensed",sans-serif;text-transform:uppercase;letter-spacing:-.005em}
#net.skin2 h2 .it{color:#f4f1ec;opacity:.45}
#net.skin2 h2 .brush{display:none}
#net.skin2 .nstats{display:block;margin-top:40px}
#net.skin2 .nstats div{display:flex;align-items:baseline;justify-content:space-between;border:0;border-top:1px solid rgba(244,241,236,.12);border-radius:0;padding:14px 0;font:400 14px Inter;letter-spacing:0;text-transform:none;color:rgba(244,241,236,.55)}
#net.skin2 .nstats div:first-child{display:block;border:0;padding:0 0 10px;color:rgba(244,241,236,.55)}
#net.skin2 .nstats div:first-child b{display:block;font:600 160px/.8 "Barlow Condensed";color:#f4f1ec;margin:0 0 8px;letter-spacing:-.02em}
#net.skin2 .nstats b{order:2;font:600 26px "Barlow Condensed";color:#f4f1ec;margin:0}
#net.skin2 .ntools{grid-column:1;grid-row:2;flex-direction:column;align-items:stretch;justify-content:flex-start;padding:10px 40px 40px 56px;border:0;gap:24px}
#net.skin2 .nfilters{flex-direction:column;gap:0;counter-reset:f}
#net.skin2 .nfilters button{counter-increment:f;justify-content:flex-start;gap:14px;border:0;border-radius:0;background:none;padding:9px 0;font:400 15px Inter;letter-spacing:0;text-transform:none;color:rgba(244,241,236,.5)}
#net.skin2 .nfilters button:before{content:counter(f,decimal-leading-zero);font:500 11px Inter;color:rgba(244,241,236,.3);width:22px}
#net.skin2 .nfilters button:hover{color:#f4f1ec}
#net.skin2 .nfilters button.on{background:none;color:#f4f1ec}
#net.skin2 .nfilters button.on:before{color:#c6bac1}
#net.skin2 .fol{margin:0;font:400 13px Inter;letter-spacing:0;text-transform:none;color:rgba(244,241,236,.5)}
#net.skin2 .fol input{accent-color:#c6bac1}
#net.skin2 .fol span{color:#f4f1ec}
#net.skin2 .shown{display:none}
#net.skin2 .webwrap{grid-column:2;grid-row:1/3;min-height:100vh;background:none;border-left:1px solid rgba(244,241,236,.08)}
#net.skin2 .lk{stroke:#f4f1ec;stroke-opacity:.1}
#net.skin2 .lk.hot{stroke:#c6bac1;stroke-opacity:.9}
#net.skin2 .nd image{filter:grayscale(1) contrast(1.05)}
#net.skin2 .nd:hover image,#net.skin2 .nd.sel image{filter:none}
#net.skin2 .nd .ring{stroke:#f4f1ec!important;stroke-opacity:.25}
#net.skin2 .nd .lb{font:500 11px Inter;letter-spacing:0;text-transform:none}
#net.skin2 .nd .fl{font:400 10px Inter;fill:rgba(244,241,236,.5)}
#net.skin2 .nd .hl{font:600 18px "Barlow Condensed";letter-spacing:.02em}
#net.skin2 .hubpill{fill:none;stroke:none}
#net.skin2 .zbtns button{border:1px solid rgba(244,241,236,.2);font:400 14px Inter}

/* 3 · CLAY: warm clay band for the type, light stage for the web */
#net.skin3{background:#ebe6df;color:#2d2a26}
#net.skin3 .nhead{background:#986b58;color:#f4f1ec;padding:110px 64px 44px;border:0;align-items:flex-end}
#net.skin3 .eyebrow{font:500 14px Inter;letter-spacing:0;text-transform:none;color:rgba(244,241,236,.7)}
#net.skin3 h2{font:600 clamp(56px,7vw,120px)/.88 "Barlow Condensed";text-transform:uppercase;letter-spacing:-.01em;color:#f4f1ec}
#net.skin3 h2 .it{color:#2d2a26}
#net.skin3 h2 .brush{display:none}
#net.skin3 .nstats{gap:36px}
#net.skin3 .nstats div{border:0;border-radius:0;padding:0;font:400 13px Inter;letter-spacing:0;text-transform:none;color:rgba(244,241,236,.75);text-align:right}
#net.skin3 .nstats b{display:block;font:600 48px/1 "Barlow Condensed";color:#f4f1ec;margin:0 0 4px}
#net.skin3 .ntools{padding:20px 64px;border:0;background:#ebe6df}
#net.skin3 .nfilters{gap:8px}
#net.skin3 .nfilters button{border:0;border-radius:4px;background:rgba(45,42,38,.06);padding:9px 14px;font:500 14px Inter;letter-spacing:0;text-transform:none;color:#5c5853}
#net.skin3 .nfilters button:hover{background:rgba(45,42,38,.12)}
#net.skin3 .nfilters button.on{background:#2d2a26;color:#f4f1ec}
#net.skin3 .fol,#net.skin3 .shown{font:400 14px Inter;letter-spacing:0;text-transform:none;color:#787572}
#net.skin3 .fol span,#net.skin3 .shown b{font:500 14px Inter;color:#2d2a26}
#net.skin3 .fol input{accent-color:#986b58}
#net.skin3 .webwrap{background:none}
#net.skin3 .lk{stroke:#986b58;stroke-opacity:.25}
#net.skin3 .lk.hot{stroke-opacity:.9}
#net.skin3 .nd .ring{stroke:#f4f1ec!important;stroke-width:3}
#net.skin3 .nd image{filter:drop-shadow(0 0 0 transparent)}
#net.skin3 .nd .lb{fill:#2d2a26;font:500 11px Inter;letter-spacing:0;text-transform:none}
#net.skin3 .nd .fl{fill:#787572;font:400 10px Inter}
#net.skin3 .nd .hl{fill:#2d2a26;font:600 18px "Barlow Condensed"}
#net.skin3 .hubpill{fill:none;stroke:none}
#net.skin3 .zbtns button{border:0;background:#f4f1ec;color:#2d2a26;font:400 14px Inter;border-radius:4px}

@media(max-width:900px){
#net.skin1 .nhead{grid-template-columns:1fr;gap:28px;padding:90px 20px 24px}
#net.skin1 .ntools{padding:14px 20px;gap:14px}#net.skin1 .nfilters{gap:14px}
#net.skin1 .nstats b{font-size:40px}
#net.skin2{display:flex}#net.skin2 .nhead{padding:90px 20px 10px}#net.skin2 .nstats div:first-child b{font-size:110px}
#net.skin2 .ntools{padding:10px 20px 20px}#net.skin2 .nfilters{flex-direction:row;flex-wrap:wrap;gap:4px 18px}#net.skin2 .webwrap{min-height:72svh;border:0}
#net.skin3 .nhead{padding:90px 20px 30px}#net.skin3 .nstats{gap:22px}#net.skin3 .nstats div{text-align:left}#net.skin3 .nstats b{font-size:36px}#net.skin3 .ntools{padding:14px 20px}
}`;
document.head.appendChild(st);
// wording: plain words, not dashboard labels
var s=sec.querySelectorAll('.nstats div');
function lab(i,t){if(s[i]){var b=s[i].querySelector('b');s[i].textContent='';s[i].appendChild(b);s[i].appendChild(document.createTextNode(t))}}
lab(0,n==='2'?'creators, every one a personal contact':'creators');lab(1,n==='2'?'direct lines to us':'personal contacts');lab(2,'combined followers');
if(s[1])s[1].style.display='none'; // 44 connections just repeats 44 creators
var eb=sec.querySelector('.eyebrow');if(eb)eb.textContent=n==='3'?'Our network':'Our network';
})();
