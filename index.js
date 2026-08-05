import{a as M,S,i as c}from"./assets/vendor-DOM1SLDy.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const o of e)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function r(e){const o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(e){if(e.ep)return;e.ep=!0;const o=r(e);fetch(e.href,o)}})();const q="56945654-1055645e0261e56678497b71b";async function d(i,t=1){return(await M.get("https://pixabay.com/api/",{params:{key:q,q:i,image_type:"photo",page:t,orientation:"horizontal",safesearch:"true",per_page:15,webformatHeight:300}})).data}const l=document.querySelector(".gallery"),m=document.querySelector(".loader"),p=document.querySelector(".load-more-button"),$=new S(".gallery a",{captionsData:"alt",captionPosition:"bottom",captionDelay:250});function g(i){const t=i.map(({webformatURL:r,largeImageURL:s,tags:e,likes:o,views:n,comments:w,downloads:v})=>`<li class="gallery-item">
      <a href="${s}" target="_blank" rel="noopener noreferrer">
        <img src="${r}" alt="${e}"/>
      </a>
      <div class="info">
        <p class="info-item">
          <b>Likes </b>${o}
        </p>
        <p class="info-item">
          <b>Views </b>${n}
        </p>
        <p class="info-item">
          <b>Comments </b>${w}
        </p>
        <p class="info-item">
          <b>Downloads </b>${v}
        </p>
      </div>
      </li>`).join("");l.innerHTML===""?l.innerHTML=t:l.insertAdjacentHTML("beforeend",t),$.refresh()}function C(){l.innerHTML=""}function h(){m.style.display="block"}function y(){m.style.display="none"}function O(){p.classList.replace("hide","visible")}function b(){p.classList.replace("visible","hide")}const f=document.querySelector(".form"),u=document.querySelector(".load-more-button");let a=1,L="";f.addEventListener("submit",B);u.addEventListener("click",H);function B(i){i.preventDefault();const t=f.elements["search-text"].value.trim();C(),f.reset(),b(),t&&(a=1,L=t,h(),d(t).then(r=>{if(r.hits.length===0){c.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight",color:"#e9443f",titleColor:"#fff",messageColor:"#fff"});return}g(r.hits),Math.ceil(r.totalHits/15)>a&&O()}).catch(r=>{c.error({message:`Ooops! Something went wrong: ${r.message}`,position:"topRight",color:"#e9443f",titleColor:"#fff",messageColor:"#fff"})}).finally(()=>{y()}))}function H(i){a++,u.disabled=!0,h(),d(L,a).then(t=>{g(t.hits);const r=Math.ceil(t.totalHits/15);a>=r&&(b(),c.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"}));const s=document.querySelector(".gallery-item");if(s){const e=s.getBoundingClientRect().height;window.scrollBy({top:e*2,behavior:"smooth"})}}).catch(t=>{c.error({message:`Ooops! Something went wrong: ${t.message}`,position:"topRight",color:"#e9443f",titleColor:"#fff",messageColor:"#fff"})}).finally(()=>{y(),u.disabled=!1})}
//# sourceMappingURL=index.js.map
