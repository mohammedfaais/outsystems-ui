import{e as h}from"./lowcode-DSD-55wB.js";import{e as P,m as A,d as T,r as f,l as x}from"./_shell-DLIE3KcI.js";import"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const O={title:"Layouts/Layout",argTypes:{device:T,menuVisible:A,enableAccessibilityFeatures:P,extendedClass:h},args:{device:"desktop",menuVisible:!1,enableAccessibilityFeatures:!1,extendedClass:""}},n=o=>f(x(o),{device:o.device}),e={render:n},r={args:{device:"tablet"},render:n},s={args:{device:"phone"},render:n},a={name:"Phone, menu open",args:{device:"phone",menuVisible:!0},render:n},F=["Playground","Tablet","Phone","PhoneMenuOpen"];var t,c,d;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render
}`,...(d=(c=e.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var i,p,m;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    device: 'tablet'
  },
  render
}`,...(m=(p=r.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var u,l,g;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    device: 'phone'
  },
  render
}`,...(g=(l=s.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};var b,y,v;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Phone, menu open',
  args: {
    device: 'phone',
    menuVisible: true
  },
  render
}`,...(v=(y=a.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};export{s as Phone,a as PhoneMenuOpen,e as Playground,r as Tablet,F as __namedExportsOrder,O as default};
