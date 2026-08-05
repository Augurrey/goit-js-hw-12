import{a as M,S,i as l}from"./assets/vendor-DOM1SLDy.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const o of e)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function r(e){const o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(e){if(e.ep)return;e.ep=!0;const o=r(e);fetch(e.href,o)}})();const q="56945654-1055645e0261e56678497b71b";async function d(i,t=1){return(await M.get("https://pixabay.com/api/",{params:{key:q,q:i,image_type:"photo",page:t,orientation:"horizontal",safesearch:"true",per_page:15,webformatHeight:300}})).data}const c=document.querySelector(".gallery"),m=document.querySelector(".loader"),p=document.querySelector(".load-more-button"),$=new S(".gallery a",{captionsData:"alt",captionPosition:"bottom",captionDelay:250});function g(i){const t=i.map(({webformatURL:r,largeImageURL:s,tags:e,likes:o,views:a,comments:w,downloads:v})=>`<li class="gallery-item">
      <a href="${s}" target="_blank" rel="noopener noreferrer">
        <img src="${r}" alt="${e}"/>
      </a>
      <div class="info">
        <p class="info-item">
          <b>Likes </b>${o}
        </p>
        <p class="info-item">
          <b>Views </b>${a}
        </p>
        <p class="info-item">
          <b>Comments </b>${w}
        </p>
        <p class="info-item">
          <b>Downloads </b>${v}
        </p>
      </div>
      </li>`).join("");c.innerHTML===""?c.innerHTML=t:c.insertAdjacentHTML("beforeend",t),$.refresh()}function P(){c.innerHTML=""}function y(){m.style.display="block"}function h(){m.style.display="none"}function b(){p.classList.replace("hide","visible")}function f(){p.classList.replace("visible","hide")}const u=document.querySelector(".form"),C=document.querySelector(".load-more-button");let n=1,L="";u.addEventListener("submit",O);C.addEventListener("click",B);async function O(i){i.preventDefault();const t=u.elements["search-text"].value.trim();if(P(),u.reset(),f(),!!t){n=1,L=t,y();try{const r=await d(t,n);if(r.hits.length===0){l.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight",color:"#e9443f",titleColor:"#fff",messageColor:"#fff"});return}g(r.hits),Math.ceil(r.totalHits/15)>n?b():l.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"})}catch(r){l.error({message:`Ooops! Something went wrong: ${r.message}`,position:"topRight",color:"#e9443f",titleColor:"#fff",messageColor:"#fff"})}finally{h()}}}async function B(i){n++,f(),y();try{const t=await d(L,n);g(t.hits);const r=Math.ceil(t.totalHits/15);n>=r?(f(),l.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"})):b();const s=document.querySelector(".gallery-item");if(s){const e=s.getBoundingClientRect().height;window.scrollBy({top:e*2,behavior:"smooth"})}}catch(t){l.error({message:`Ooops! Something went wrong: ${t.message}`,position:"topRight",color:"#e9443f",titleColor:"#fff",messageColor:"#fff"})}finally{h()}}
//# sourceMappingURL=index.js.map
