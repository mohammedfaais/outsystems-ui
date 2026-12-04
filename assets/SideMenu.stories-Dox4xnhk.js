import{e as _}from"./lowcode-DSD-55wB.js";import{e as k,h as j,b as q,m as w,d as z,r as D,c as G}from"./_shell-DLIE3KcI.js";import"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const Q={title:"Layouts/Side Menu",argTypes:{device:z,menuVisible:w,menuBehavior:q,hasFixedHeader:j,enableAccessibilityFeatures:k,extendedClass:_},args:{device:"desktop",menuVisible:!1,menuBehavior:"Visible",hasFixedHeader:!0,enableAccessibilityFeatures:!1,extendedClass:""}},e=i=>D(G(i),{device:i.device}),r={render:e},a={args:{menuBehavior:"Overlay"},render:e},n={name:"Overlay, menu open",args:{menuBehavior:"Overlay",menuVisible:!0},render:e},s={args:{menuBehavior:"Expandable"},render:e},o={name:"Expandable, menu open",args:{menuBehavior:"Expandable",menuVisible:!0},render:e},t={args:{device:"tablet"},render:e},d={args:{device:"phone"},render:e},c={name:"Phone, menu open",args:{device:"phone",menuVisible:!0},render:e},R=["Playground","Overlay","OverlayOpen","Expandable","ExpandableOpen","Tablet","Phone","PhoneMenuOpen"];var m,p,u;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render
}`,...(u=(p=r.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var l,v,g;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    menuBehavior: 'Overlay'
  },
  render
}`,...(g=(v=a.parameters)==null?void 0:v.docs)==null?void 0:g.source}}};var b,h,y;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Overlay, menu open',
  args: {
    menuBehavior: 'Overlay',
    menuVisible: true
  },
  render
}`,...(y=(h=n.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};var x,O,B;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    menuBehavior: 'Expandable'
  },
  render
}`,...(B=(O=s.parameters)==null?void 0:O.docs)==null?void 0:B.source}}};var E,S,V;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Expandable, menu open',
  args: {
    menuBehavior: 'Expandable',
    menuVisible: true
  },
  render
}`,...(V=(S=o.parameters)==null?void 0:S.docs)==null?void 0:V.source}}};var A,T,P;t.parameters={...t.parameters,docs:{...(A=t.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    device: 'tablet'
  },
  render
}`,...(P=(T=t.parameters)==null?void 0:T.docs)==null?void 0:P.source}}};var f,F,M;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    device: 'phone'
  },
  render
}`,...(M=(F=d.parameters)==null?void 0:F.docs)==null?void 0:M.source}}};var C,H,L;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Phone, menu open',
  args: {
    device: 'phone',
    menuVisible: true
  },
  render
}`,...(L=(H=c.parameters)==null?void 0:H.docs)==null?void 0:L.source}}};export{s as Expandable,o as ExpandableOpen,a as Overlay,n as OverlayOpen,d as Phone,c as PhoneMenuOpen,r as Playground,t as Tablet,R as __namedExportsOrder,Q as default};
