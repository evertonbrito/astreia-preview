const m="/astreia-preview/astreia_v2/",c="/astreia-preview/v2img/",h="/astreia-preview/brand/",e=(t="")=>`${m}${t}`,v=[["tessera/","Tessera","The autonomous lab station in orbit"],["thor/","Thor","The ride up, and the ride home"],["opera/","OPERA","Watch and steer your run in real time"]],u=[["about-us/","About us","The team and advisors behind Astreia"],["vision/","Vision","From one-off missions to orbital production"],["updates/","Updates","News from the factory floor and the program"],["careers/","Careers","Build the loop with us"]],d=t=>t.map(([r,i,o])=>`<li><a href="${e(r)}"><b>${i}</b><span>${o}</span></a></li>`).join(""),l='<svg class="chev" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"/></svg>',p=`
  <a class="nav-logo" href="${e()}" aria-label="Astreia home"><img src="${h}v3_icon_letter_white.svg" alt="Astreia" width="117" height="32" /></a>
  <nav class="nav-links" aria-label="Main">
    <div class="dd"><button class="dd-btn" aria-expanded="false" aria-controls="dd-products">Products ${l}</button>
      <div class="dd-menu mega" id="dd-products">
        <a class="mega-card" href="${e("tessera/")}"><img src="${c}tessera-orbit.webp" alt="" /><b>Astreia platform</b><span>One loop from your lab to orbit and back</span></a>
        <ul class="mega-list">${d(v)}</ul>
      </div></div>
    <div class="dd"><button class="dd-btn" aria-expanded="false" aria-controls="dd-company">Company ${l}</button>
      <div class="dd-menu mega" id="dd-company">
        <a class="mega-card" href="${e("vision/")}"><img src="${c}thor-sky.webp" alt="" /><b>Orbit, for all mankind</b><span>Why we are building orbital infrastructure</span></a>
        <ul class="mega-list">${d(u)}</ul>
      </div></div>
  </nav>
  <div class="nav-right"><a class="nav-link" href="${e("careers/")}">Careers</a><a class="nav-cta" href="${e("contact/")}">Join the mission <span aria-hidden="true">→</span></a></div>`,f=`
  <img src="${h}v3_icon_letter_white.svg" alt="Astreia" width="117" height="32" />
  <nav aria-label="Footer">${[...v,...u,["contact/","Contact"]].map(([t,r])=>`<a href="${e(t)}">${r}</a>`).join("")}</nav>
  <p>© 2026 Astreia · <a href="${e("privacy-policy/")}">Privacy</a> · <a href="${e("terms-of-service/")}">Terms</a></p>`;function b(){const t=document.querySelector("header.nav");t&&(t.innerHTML=p),document.querySelectorAll("footer.foot").forEach(a=>{a.innerHTML=f}),document.querySelectorAll("a[data-v2]").forEach(a=>{a.href=e(a.dataset.v2)});const r=[...document.querySelectorAll(".dd")],i=matchMedia("(hover: hover)").matches,o=(a,s)=>{a.classList.toggle("open",s),a.querySelector(".dd-btn").setAttribute("aria-expanded",String(s))},n=a=>r.forEach(s=>s!==a&&o(s,!1));r.forEach(a=>{a.querySelector(".dd-btn").addEventListener("click",s=>{s.stopPropagation(),n(a),o(a,i||!a.classList.contains("open"))}),i&&(a.addEventListener("mouseenter",()=>{n(a),o(a,!0)}),a.addEventListener("mouseleave",()=>o(a,!1)))}),addEventListener("click",()=>n()),addEventListener("keydown",a=>{a.key==="Escape"&&n()})}export{b as m};
