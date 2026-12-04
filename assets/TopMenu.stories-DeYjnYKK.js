import{e as v}from"./lowcode-DSD-55wB.js";import{e as T,h as x,m as A,d as P,r as f,f as F}from"./_shell-DLIE3KcI.js";import"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const H={title:"Layouts/Top Menu",argTypes:{device:P,menuVisible:A,hasFixedHeader:x,enableAccessibilityFeatures:T,extendedClass:v},args:{device:"desktop",menuVisible:!1,hasFixedHeader:!0,enableAccessibilityFeatures:!1,extendedClass:""}},n=o=>f(F(o),{device:o.device}),e={render:n},r={args:{device:"tablet"},render:n},s={args:{device:"phone"},render:n},a={name:"Phone, menu open",args:{device:"phone",menuVisible:!0},render:n},O=["Playground","Tablet","Phone","PhoneMenuOpen"];var t,d,c;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render
}`,...(c=(d=e.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var i,p,m;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    device: 'tablet'
  },
  render
}`,...(m=(p=r.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var u,l,g;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    device: 'phone'
  },
  render
}`,...(g=(l=s.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};var b,h,y;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Phone, menu open',
  args: {
    device: 'phone',
    menuVisible: true
  },
  render
}`,...(y=(h=a.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};export{s as Phone,a as PhoneMenuOpen,e as Playground,r as Tablet,O as __namedExportsOrder,H as default};
