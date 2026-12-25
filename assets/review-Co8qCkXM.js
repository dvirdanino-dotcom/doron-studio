import{a,c,i,n,o,r,s,t}from"./index-D1cKsWx2.js";var e={top:[`bottom-jeans`],bottom:[`top-tee`],outer:[`top-tee`,`bottom-jeans`],shoes:[`top-tee`,`bottom-shorts`],head:[`top-tee`,`bottom-skirt`],neck:[`top-tee`,`bottom-skirt`],bag:[`top-tee`,`bottom-skirt`],dress:[]};function l(){let l=a(),u=r.map(a=>{let n=[...e[a.layer]??[],a.id],r=(c,i)=>{let r={...l,worn:n,colors:c&&i?{[a.id]:{c1:c,c2:i}}:{}};return`<div class="rv-fig">${s(o(r),a.name)}</div>`};return`<section class="rv" data-review="${a.id}">
      <h2>${a.name}</h2>
      <div class="rv-row">${r()}${r(`#FFFFFF`,`#2B2B33`)}${r(`#2B2B33`,`#FFD23F`)}
        <div class="rv-icon">${c({id:a.id,...i(l,a.id)})}</div>
      </div>
    </section>`});return`<main class="review">${n.map((a,c)=>{let i=t[c%t.length]?.id,n=(c,n,r)=>{let t={...l,worn:n,hair:{style:a.id,color:c,accColors:{},...r&&i?{acc:i}:{}}};return`<div class="rv-fig">${s(o(t),a.name)}</div>`};return`<section class="rv" data-review="hair-${a.id}">
      <h2>${a.name}</h2>
      <div class="rv-row">${n(`#6B3F2A`,[`top-tee`,`bottom-skirt`],!0)}${n(`#E3BC6B`,[`dress-snow`],!1)}${n(`#FF7EB6`,[`top-hoodie`,`bottom-jeans`,`head-cap`],!1)}</div>
    </section>`}).join(``)}${u.join(``)}</main>`}export{l as reviewPage};