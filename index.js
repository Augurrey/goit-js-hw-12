import{a as M,S,i as c}from"./assets/vendor-DOM1SLDy.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const o of t)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function r(t){const o={};return t.integrity&&(o.integrity=t.integrity),t.referrerPolicy&&(o.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?o.credentials="include":t.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(t){if(t.ep)return;t.ep=!0;const o=r(t);fetch(t.href,o)}})();const q="56945654-1055645e0261e56678497b71b";async function d(i,e=1){return(await M.get("https://pixabay.com/api/",{params:{key:q,q:i,image_type:"photo",page:e,orientation:"horizontal",safesearch:"true",per_page:15,webformatHeight:300}})).data}const l=document.querySelector(".gallery"),m=document.querySelector(".loader"),p=document.querySelector(".load-more-button"),C=new S(".gallery a",{captionsData:"alt",captionPosition:"bottom",captionDelay:250});function g(i){const e=i.map(({webformatURL:r,largeImageURL:s,tags:t,likes:o,views:n,comments:w,downloads:v})=>`<li class="gallery-item">
      <a href="${s}" target="_blank" rel="noopener noreferrer">
        <img src="${r}" alt="${t}"/>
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
      </li>`).join("");l.innerHTML===""?l.innerHTML=e:l.insertAdjacentHTML("beforeend",e),C.refresh()}function $(){l.innerHTML=""}function h(){m.style.display="block"}function y(){m.style.display="none"}function O(){p.classList.replace("hide","visible")}function b(){p.classList.replace("visible","hide")}const f=document.querySelector(".form"),u=document.querySelector(".load-more-button");let a=1,L="";f.addEventListener("submit",B);u.addEventListener("click",H);function B(i){i.preventDefault();const e=f.elements["search-text"].value.trim();$(),f.reset(),b(),e&&(a=32,L=e,h(),d(e).then(r=>{if(r.hits.length===0){c.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight",color:"#e9443f",titleColor:"#fff",messageColor:"#fff"});return}g(r.hits),Math.ceil(r.totalHits/15)>a&&O()}).catch(r=>{c.error({message:`Ooops! Something went wrong: ${r.message}`,position:"topRight",color:"#e9443f",titleColor:"#fff",messageColor:"#fff"})}).finally(()=>{y()}))}function H(i){a++,u.disabled=!0,h(),d(L,a).then(e=>{if(g(e.hits),Math.ceil(e.totalHits/15)===a){b(),c.error({message:"We're sorry, but you've reached the end of search results.",position:"topRight",color:"#e9443f",titleColor:"#fff",messageColor:"#fff"});return}const s=document.querySelector(".gallery-item").getBoundingClientRect().height;window.scrollBy({top:s*2,behavior:"smooth"})}).catch(e=>{c.error({message:`Ooops! Something went wrong: ${e.message}`,position:"topRight",color:"#e9443f",titleColor:"#fff",messageColor:"#fff"})}).finally(()=>{y(),u.disabled=!1})}
//# sourceMappingURL=index.js.map
