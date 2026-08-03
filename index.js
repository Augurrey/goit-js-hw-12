import{a as p,S as y,i as l}from"./assets/vendor-6uK_JPAW.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const n of t.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function o(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function s(e){if(e.ep)return;e.ep=!0;const t=o(e);fetch(e.href,t)}})();const d="56945654-1055645e0261e56678497b71b";function g(i){return p.get("https://pixabay.com/api/",{params:{key:d,q:i,image_type:"photo",orientation:"horizontal",safesearch:"true"}}).then(r=>r.data)}const c=document.querySelector(".gallery"),f=document.querySelector(".loader"),h=new y(".gallery a",{captionsData:"alt",captionPosition:"bottom",captionDelay:250});function b(i){const r=i.map(({webformatURL:o,largeImageURL:s,tags:e,likes:t,views:n,comments:u,downloads:m})=>`<li class="gallery-item">
      <a href="${s}" target="_blank" rel="noopener noreferrer">
        <img src="${o}" alt="${e}"/>
      </a>
      <div class="info">
        <p class="info-item">
          <b>Likes</b>${t}
        </p>
        <p class="info-item">
          <b>Views</b>${n}
        </p>
        <p class="info-item">
          <b>Comments</b>${u}
        </p>
        <p class="info-item">
          <b>Downloads</b>${m}
        </p>
      </div>
      </li>`).join("");c.innerHTML=r,h.refresh()}function L(){c.innerHTML=""}function S(){f.style.display="block"}function $(){f.style.display="none"}const a=document.querySelector(".form");a.addEventListener("submit",q);function q(i){i.preventDefault();const r=a.elements["search-text"].value.trim();L(),a.reset(),r&&(S(),g(r).then(o=>{if(o.hits.length===0){l.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight",color:"#e9443f",titleColor:"#fff",messageColor:"#fff"});return}b(o.hits)}).catch(o=>{l.error({message:`Ooops! Something went wrong: ${o.message}`,position:"topRight",color:"#e9443f",titleColor:"#fff",messageColor:"#fff"})}).finally(()=>{$()}))}
//# sourceMappingURL=index.js.map
