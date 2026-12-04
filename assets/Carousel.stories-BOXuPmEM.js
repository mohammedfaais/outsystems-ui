import{u as b,r as y,P as X,c as Y,o as Z}from"./iframe-C-L5kejL.js";import{l as re}from"./showcase-CMObrgjk.js";const te=[{src:"/outsystems-ui/assets/carousel/carousel-slide-3.jpg",alt:"Abstract fluid art in pink and blue"},{src:"/outsystems-ui/assets/carousel/carousel-slide-2.jpg",alt:"Abstract fluid art in pink, purple and gold"},{src:"/outsystems-ui/assets/carousel/carousel-slide-4.jpg",alt:"Abstract fluid art in purple and white"},{src:"/outsystems-ui/assets/carousel/carousel-slide-5.jpg",alt:"Abstract watercolor art in blue and coral"},{src:"/outsystems-ui/assets/carousel/carousel-slide-1.jpg",alt:"Abstract fluid art in teal, orange and coral"}];function ne(){return te.map(({src:e,alt:s})=>`<div class="carousel-demo-slide"><img src="${e}" alt="${s}" loading="lazy" decoding="async" /></div>`).join("")}const ie=["#1","#2","#3","#4","#5"],le={title:"Patterns/Content/Carousel",argTypes:{itemsDesktop:{control:{type:"number",min:1,max:4},name:"ItemsPerSlide.Desktop",description:"Number of items visible at once on desktop."},loop:{control:"boolean",name:"OptionalConfigs.Loop",description:"Rewinds to the first item after the last one."},navigation:{control:"inline-radio",options:["arrows","dots","both","none"],name:"Navigation",description:"Navigation controls to render: Arrows, Dots, Both or None."},autoPlay:{control:"boolean",name:"OptionalConfigs.AutoPlay",description:"Advances the slides automatically."}},args:{itemsDesktop:1,loop:!0,navigation:"both",autoPlay:!1}};function ee(e){const s=ie.map(a=>`<div style="display:flex;align-items:center;justify-content:center;min-height:140px;width:100%;background:var(--color-neutral-2);border-radius:8px;font-size:32px;">${a}</div>`).join("");return`
        <div ${Z(e)} class="osui-carousel" >
            <div class="osui-carousel__track">
                <div class="osui-carousel__content">${s}</div>
            </div>
        </div>`}function oe(e,s,a){const o=X();o.CarouselAPI.Create(e,Y({ItemsDesktop:1,ItemsTablet:1,ItemsPhone:1,Loop:!0,Navigation:"both",AutoPlay:!1,ItemsGap:"8px",Height:"auto",StartingPosition:0,...s}),"Splide"),o.CarouselAPI.Initialize(e),a(()=>{var r,t;return(t=(r=o.CarouselAPI).Dispose)==null?void 0:t.call(r,e)})}const c={render:e=>{const s=b("carousel");return y(ee(s),(a,o)=>oe(s,{ItemsDesktop:e.itemsDesktop,ItemsTablet:e.itemsDesktop,Loop:e.loop,Navigation:e.navigation,AutoPlay:e.autoPlay},o))}};function g(e,s="",a=""){const o=b("carousel"),r=ne(),t=`
        <div class="carousel-demo${s?` ${s}`:""}">
            <div ${Z(o)} class="osui-carousel">
                <div class="osui-carousel__track">
                    <div class="osui-carousel__content">${r}</div>
                </div>
            </div>
        </div>`;return y(t,(P,ae)=>{const v=X();v.CarouselAPI.Create(o,Y({ItemsDesktop:e.itemsDesktop,ItemsTablet:e.itemsDesktop,ItemsPhone:1,Loop:e.loop,Navigation:e.navigation,AutoPlay:e.autoPlay,ItemsGap:"8px",Height:"auto",StartingPosition:0,ExtendedClass:a}),"Splide"),v.CarouselAPI.Initialize(o),ae(()=>{var I,h;return(h=(I=v.CarouselAPI).Dispose)==null?void 0:h.call(I,o)})})}const n={...c,tags:["docs-example"],name:"Basic usage"},d={tags:["docs-example"],name:"Two items (loop)",args:{itemsDesktop:2,loop:!0,navigation:"both"},render:e=>g(e,"carousel-demo--two")},p={tags:["docs-example"],name:"Arrows only",args:{itemsDesktop:1,loop:!0,navigation:"arrows"},render:e=>g(e)},u={tags:["docs-example"],name:"Autoplay",args:{autoPlay:!0,navigation:"dots"},render:e=>g(e)},m={tags:["docs-example"],name:"Round shape",args:{itemsDesktop:1,loop:!0,navigation:"both"},render:e=>g(e,"","shape-round")};function se(e){const s=e.map(o=>({...o,id:b("carousel")})),a=re(s.map(({label:o,id:r})=>({label:o,html:`<div style="width:480px;">${ee(r)}</div>`})));return y(a.outerHTML,(o,r)=>{for(const{id:t,overrides:P}of s)oe(t,P,r)})}const i={parameters:{controls:{disable:!0}},render:()=>se(["both","arrows","dots","none"].map(e=>({label:e,overrides:{Navigation:e}})))},l={parameters:{controls:{disable:!0}},render:()=>se([1,2,3].map(e=>({label:`${e} per view`,overrides:{ItemsDesktop:e,ItemsTablet:e}})))},ce=["Playground","BasicUsage","TwoItemsInfinite","ArrowsOnly","AutoPlay","RoundShape","Navigation","ItemsPerView"];var k,D,f;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: args => {
    const id = uid('carousel');
    return renderPattern(carouselMarkup(id), (_root, register) => initCarousel(id, {
      ItemsDesktop: args.itemsDesktop,
      ItemsTablet: args.itemsDesktop,
      Loop: args.loop,
      Navigation: args.navigation,
      AutoPlay: args.autoPlay
    }, register));
  }
}`,...(f=(D=c.parameters)==null?void 0:D.docs)==null?void 0:f.source}}};var A,w,S,x,C;n.parameters={...n.parameters,docs:{...(A=n.parameters)==null?void 0:A.docs,source:{originalSource:`{
  ...Playground,
  tags: ['docs-example'],
  name: 'Basic usage'
}`,...(S=(w=n.parameters)==null?void 0:w.docs)==null?void 0:S.source},description:{story:"The Playground as the page's first example — tagged, so it is docs-only like the others.",...(C=(x=n.parameters)==null?void 0:x.docs)==null?void 0:C.description}}};var _,T,N;d.parameters={...d.parameters,docs:{...(_=d.parameters)==null?void 0:_.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Two items (loop)',
  args: {
    itemsDesktop: 2,
    loop: true,
    navigation: 'both'
  },
  render: args => renderCarouselDoc(args, 'carousel-demo--two')
}`,...(N=(T=d.parameters)==null?void 0:T.docs)==null?void 0:N.source}}};var $,j,B;p.parameters={...p.parameters,docs:{...($=p.parameters)==null?void 0:$.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Arrows only',
  args: {
    itemsDesktop: 1,
    loop: true,
    navigation: 'arrows'
  },
  render: args => renderCarouselDoc(args)
}`,...(B=(j=p.parameters)==null?void 0:j.docs)==null?void 0:B.source}}};var L,O,R;u.parameters={...u.parameters,docs:{...(L=u.parameters)==null?void 0:L.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Autoplay',
  args: {
    autoPlay: true,
    navigation: 'dots'
  },
  render: args => renderCarouselDoc(args)
}`,...(R=(O=u.parameters)==null?void 0:O.docs)==null?void 0:R.source}}};var E,M,z;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Round shape',
  args: {
    itemsDesktop: 1,
    loop: true,
    navigation: 'both'
  },
  render: args => renderCarouselDoc(args, '', 'shape-round')
}`,...(z=(M=m.parameters)==null?void 0:M.docs)==null?void 0:z.source}}};var G,H,U,V,q;i.parameters={...i.parameters,docs:{...(G=i.parameters)==null?void 0:G.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => carouselBoard(['both', 'arrows', 'dots', 'none'].map(navigation => ({
    label: navigation,
    overrides: {
      Navigation: navigation
    }
  })))
}`,...(U=(H=i.parameters)==null?void 0:H.docs)==null?void 0:U.source},description:{story:"The four Navigation values: both, arrows, dots, none.",...(q=(V=i.parameters)==null?void 0:V.docs)==null?void 0:q.description}}};var F,J,K,Q,W;l.parameters={...l.parameters,docs:{...(F=l.parameters)==null?void 0:F.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => carouselBoard([1, 2, 3].map(items => ({
    label: \`\${items} per view\`,
    overrides: {
      ItemsDesktop: items,
      ItemsTablet: items
    }
  })))
}`,...(K=(J=l.parameters)==null?void 0:J.docs)==null?void 0:K.source},description:{story:"ItemsDesktop at 1 / 2 / 3 items per view.",...(W=(Q=l.parameters)==null?void 0:Q.docs)==null?void 0:W.description}}};const ue=Object.freeze(Object.defineProperty({__proto__:null,ArrowsOnly:p,AutoPlay:u,BasicUsage:n,ItemsPerView:l,Navigation:i,Playground:c,RoundShape:m,TwoItemsInfinite:d,__namedExportsOrder:ce,default:le},Symbol.toStringTag,{value:"Module"}));export{p as A,n as B,ue as C,m as R,d as T,u as a};
