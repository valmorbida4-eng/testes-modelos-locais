// No GitHub Pages os .md não abrem formatados: leva para a página do arquivo no GitHub.
if(location.hostname.endsWith('.github.io')){const u=location.hostname.split('.')[0],r=location.pathname.split('/')[1];document.querySelectorAll('a[href$=".md"]').forEach(a=>a.href=`https://github.com/${u}/${r}/blob/main/${a.getAttribute('href')}`)}
