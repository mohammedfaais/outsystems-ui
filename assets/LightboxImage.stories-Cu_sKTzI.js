import{r as g}from"./iframe-C-L5kejL.js";import{e as q,c as B}from"./lowcode-DSD-55wB.js";const i=2560,l=1200,V=4;function Y(e){const t=190+e*34,n=`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${l}" viewBox="0 0 ${i} ${l}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${t},38%,72%)"/><stop offset="1" stop-color="hsl(${t+25},45%,38%)"/></linearGradient></defs><rect width="${i}" height="${l}" fill="url(#g)"/><text x="50%" y="52%" text-anchor="middle" font-family="sans-serif" font-size="200" fill="rgba(255,255,255,0.85)">${e+1}</text></svg>`;return`data:image/svg+xml;utf8,${encodeURIComponent(n)}`}const d=Array.from({length:V},(e,t)=>Y(t)),w=`
    <div class="pswp" tabindex="-1" role="dialog" aria-hidden="true">
        <div class="pswp__bg"></div>
        <div class="pswp__scroll-wrap">
            <div class="pswp__container">
                <div class="pswp__item"></div>
                <div class="pswp__item"></div>
                <div class="pswp__item"></div>
            </div>
            <div class="pswp__ui pswp__ui--hidden">
                <div class="pswp__top-bar">
                    <div class="pswp__counter"></div>
                    <button class="pswp__button pswp__button--close" title="Close (Esc)"></button>
                    <button class="pswp__button pswp__button--share" title="Share"></button>
                    <button class="pswp__button pswp__button--fs" title="Toggle fullscreen"></button>
                    <button class="pswp__button pswp__button--zoom" title="Zoom in/out"></button>
                    <div class="pswp__preloader">
                        <div class="pswp__preloader__icn">
                            <div class="pswp__preloader__cut">
                                <div class="pswp__preloader__donut"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="pswp__share-modal pswp__share-modal--hidden pswp__single-tap">
                    <div class="pswp__share-tooltip"></div>
                </div>
                <button class="pswp__button pswp__button--arrow--left" title="Previous (arrow left)"></button>
                <button class="pswp__button pswp__button--arrow--right" title="Next (arrow right)"></button>
                <div class="pswp__caption"><div class="pswp__caption__center"></div></div>
            </div>
        </div>
    </div>`;function v(e,t,n,r,o=!1,h){const{PhotoSwipe:u,PhotoSwipeUI_Default:_}=window;if(!u||!_)throw new Error("PhotoSwipe globals missing — is /outsystems-ui/vendor/photoswipe loaded in preview-head.html?");const b=e.querySelector(".pswp");if(!b)throw new Error(".pswp template not found in the story root");const N=h??d.map((R,j)=>({src:R,w:i,h:l,...o?{title:`Image ${j+1}`}:{}})),f=new u(b,_,N,{index:t,history:!1,bgOpacity:1,showHideOpacity:!1,closeOnScroll:!1,...n});f.init(),r(()=>f.close())}const H={counterEl:{name:"counterEl",control:"boolean",description:'PhotoSwipe UI option — show the "n / total" counter.'},zoomEl:{name:"zoomEl",control:"boolean",description:"PhotoSwipe UI option — show the zoom button."},shareEl:{name:"shareEl",control:"boolean",description:"PhotoSwipe UI option — show the share button (not in the design)."},fullscreenEl:{name:"fullscreenEl",control:"boolean",description:"PhotoSwipe UI option — show the fullscreen button (not in the design)."}},F={title:"Patterns/Interaction/Lightbox Image"},s={argTypes:{thumbnailWidth:{name:"ThumbnailWidth (px)",control:{type:"number",min:80,max:640},description:"Story-only: rendered width of the thumbnail image."},extendedClass:q,...H},args:{thumbnailWidth:220,extendedClass:"",counterEl:!0,zoomEl:!0,shareEl:!1,fullscreenEl:!1},render:({thumbnailWidth:e,extendedClass:t,...n})=>g(`
            <div style="display: flex; flex-wrap: wrap; gap: 12px;">
                ${d.map((r,o)=>`
                    <div class="${B("lightbox-item",t)}" style="width: ${e}px;">
                        <a href="${r}" data-index="${o}" aria-label="Open image ${o+1}">
                            <img src="${r}" alt="Lightbox thumbnail ${o+1}"
                                style="width: 100%; border-radius: var(--border-radius-soft);" />
                        </a>
                    </div>`).join("")}
            </div>
            ${w}`,(r,o)=>{r.querySelectorAll(".lightbox-item a").forEach(h=>{h.addEventListener("click",u=>{u.preventDefault(),v(r,Number(h.dataset.index??0),n,o,!0)})})})},D={counterEl:!0,zoomEl:!0,shareEl:!1,fullscreenEl:!1},m=["Aurora over the fjord","Basalt cliffs at low tide","Cedar valley in the fog","Dunes after the rain"],z="min-height: 480px;";function U(e,t,n,r){return`
        <div class="lightbox-item" style="width: ${r}px;">
            <a href="${e}" data-index="${t}" aria-label="Open ${n}">
                <img src="${e}" alt="${n}" style="width: 100%; border-radius: var(--border-radius-soft);" />
            </a>
        </div>`}const c={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Four Lightbox Image blocks sharing the same <code>Group</code>: clicking any thumbnail opens the viewer on that photo, with prev/next arrows, the counter and the <code>Title</code> as caption."}}},render:()=>g(`
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-content: flex-start; ${z}">
                ${d.map((e,t)=>U(e,t,m[t],220)).join("")}
            </div>
            ${w}`,(e,t)=>{const n=d.map((r,o)=>({src:r,w:i,h:l,title:m[o]}));e.querySelectorAll(".lightbox-item a").forEach(r=>{r.addEventListener("click",o=>{o.preventDefault(),v(e,Number(r.dataset.index??0),D,t,!0,n)})})})},p={tags:["docs-example"],name:"Single image with title",parameters:{layout:"padded",docs:{description:{story:"One block with no <code>Group</code>: the viewer opens on that image alone — no arrows, no counter — and shows the <code>Title</code> as caption."}}},render:()=>g(`<div style="${z}">${U(d[0],0,m[0],320)}</div>${w}`,(e,t)=>{var n;(n=e.querySelector(".lightbox-item a"))==null||n.addEventListener("click",r=>{r.preventDefault(),v(e,0,D,t,!0,[{src:d[0],w:i,h:l,title:m[0]}])})})},a={name:"Overlay chrome",argTypes:H,args:{counterEl:!0,zoomEl:!0,shareEl:!1,fullscreenEl:!1},render:e=>g(w,(t,n)=>v(t,2,e,n))},Z=["Playground","BasicUsage","SingleImage","OverlayChrome"];var y,x,E,S,$;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
  argTypes: {
    thumbnailWidth: {
      name: 'ThumbnailWidth (px)',
      control: {
        type: 'number',
        min: 80,
        max: 640
      },
      description: 'Story-only: rendered width of the thumbnail image.'
    },
    extendedClass: extendedClassArgType,
    ...chromeArgTypes
  },
  args: {
    thumbnailWidth: 220,
    extendedClass: '',
    counterEl: true,
    zoomEl: true,
    shareEl: false,
    fullscreenEl: false
  },
  render: ({
    thumbnailWidth,
    extendedClass,
    ...chrome
  }) => renderPattern(\`
            <div style="display: flex; flex-wrap: wrap; gap: 12px;">
                \${IMAGES.map((src, i) => \`
                    <div class="\${cls('lightbox-item', extendedClass)}" style="width: \${thumbnailWidth}px;">
                        <a href="\${src}" data-index="\${i}" aria-label="Open image \${i + 1}">
                            <img src="\${src}" alt="Lightbox thumbnail \${i + 1}"
                                style="width: 100%; border-radius: var(--border-radius-soft);" />
                        </a>
                    </div>\`).join('')}
            </div>
            \${PSWP_TEMPLATE}\`, (root, register) => {
    root.querySelectorAll<HTMLAnchorElement>('.lightbox-item a').forEach(link => {
      link.addEventListener('click', ev => {
        ev.preventDefault();
        openGallery(root, Number(link.dataset.index ?? 0), chrome as PswpChrome, register, true);
      });
    });
  })
}`,...(E=(x=s.parameters)==null?void 0:x.docs)==null?void 0:E.source},description:{story:"The shipped thumbnail markup (`.lightbox-item > a > img`), wired to a real gallery\r\nso the whole thumbnail → overlay journey is exercised. Click any image to open.",...($=(S=s.parameters)==null?void 0:S.docs)==null?void 0:$.description}}};var T,P,O;c.parameters={...c.parameters,docs:{...(T=c.parameters)==null?void 0:T.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Four Lightbox Image blocks sharing the same <code>Group</code>: clicking any thumbnail opens the viewer on that photo, with prev/next arrows, the counter and the <code>Title</code> as caption.'
      }
    }
  },
  render: () => renderPattern(\`
            <div style="display: flex; flex-wrap: wrap; gap: 12px; align-content: flex-start; \${DOC_CANVAS_STYLE}">
                \${IMAGES.map((src, i) => thumbnailMarkup(src, i, TRIP_PHOTOS[i], 220)).join('')}
            </div>
            \${PSWP_TEMPLATE}\`, (root, register) => {
    const items = IMAGES.map((src, i) => ({
      src,
      w: W,
      h: H,
      title: TRIP_PHOTOS[i]
    }));
    root.querySelectorAll<HTMLAnchorElement>('.lightbox-item a').forEach(link => {
      link.addEventListener('click', ev => {
        ev.preventDefault();
        openGallery(root, Number(link.dataset.index ?? 0), DOC_CHROME, register, true, items);
      });
    });
  })
}`,...(O=(P=c.parameters)==null?void 0:P.docs)==null?void 0:O.source}}};var A,C,I;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Single image with title',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'One block with no <code>Group</code>: the viewer opens on that image alone — no arrows, no counter — and shows the <code>Title</code> as caption.'
      }
    }
  },
  render: () => renderPattern(\`<div style="\${DOC_CANVAS_STYLE}">\${thumbnailMarkup(IMAGES[0], 0, TRIP_PHOTOS[0], 320)}</div>\${PSWP_TEMPLATE}\`, (root, register) => {
    root.querySelector<HTMLAnchorElement>('.lightbox-item a')?.addEventListener('click', ev => {
      ev.preventDefault();
      openGallery(root, 0, DOC_CHROME, register, true, [{
        src: IMAGES[0],
        w: W,
        h: H,
        title: TRIP_PHOTOS[0]
      }]);
    });
  })
}`,...(I=(C=p.parameters)==null?void 0:C.docs)==null?void 0:I.source}}};var L,k,M,G,W;a.parameters={...a.parameters,docs:{...(L=a.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Overlay chrome',
  argTypes: chromeArgTypes,
  args: {
    counterEl: true,
    zoomEl: true,
    shareEl: false,
    fullscreenEl: false
  },
  render: chrome => renderPattern(PSWP_TEMPLATE, (root, register) => openGallery(root, 2, chrome, register))
}`,...(M=(k=a.parameters)==null?void 0:k.docs)==null?void 0:M.source},description:{story:`Opens straight onto image 3 of 4, so the overlay chrome the design specifies —\r
counter, zoom, close, prev/next — is on screen without interaction (and therefore\r
captured by Chromatic). Everything here is the real PhotoSwipe skin with the OUI\r
icon overrides on top; nothing is faked.`,...(W=(G=a.parameters)==null?void 0:G.docs)==null?void 0:W.description}}};const Q=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:c,OverlayChrome:a,Playground:s,SingleImage:p,__namedExportsOrder:Z,default:F},Symbol.toStringTag,{value:"Module"}));export{c as B,Q as L,p as S};
