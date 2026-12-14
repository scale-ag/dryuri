// A interface e todos os dados vêm da publicação original da Scale.
const base=new URL('/dash-yuri-moresco/',location.origin);
const entry=location.pathname.endsWith('/google.html')?'google':'app';
try{
 const response=await fetch(new URL('data/version.json',base),{cache:'no-store'});
 if(!response.ok)throw Error('Publicação temporariamente indisponível');
 const {version}=await response.json();
 if(!/^[a-f0-9]{12}$/.test(version))throw Error('Versão inválida');
 const url=file=>new URL(file+'?v='+version,base).href;
 // Baixar o módulo em paralelo, mas só montar o painel com os dois estilos prontos.
 const moduleURL=url(entry+'.js');
 const preload=document.createElement('link');
 preload.rel='modulepreload';preload.href=moduleURL;document.head.append(preload);
 await Promise.all(['styles','client'].map(name=>new Promise((resolve,reject)=>{
  const link=document.createElement('link');
  link.rel='stylesheet';link.href=url(name+'.css');
  link.onload=resolve;link.onerror=reject;
  document.head.append(link);
 })));
 await import(moduleURL);
}catch{
 const fallback=new URL(entry==='app'?'./':'google.html',base);
 fallback.hash=location.hash;
 location.replace(fallback);
}
