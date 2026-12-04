import{u as q,r as J,P as Q,c as Y,o as Z}from"./iframe-C-L5kejL.js";const G={title:"Patterns/Utilities/Video",argTypes:{url:{control:"text",name:"URL",description:"Video source: a URL or a base64 data URL."},controls:{control:"boolean",name:"Controls",description:"Shows the native player controls."},muted:{control:"boolean",name:"OptionalConfigs.Muted",description:"Starts muted."},loop:{control:"boolean",name:"OptionalConfigs.Loop",description:"Restarts playback when the video ends."}},args:{url:"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",controls:!0,muted:!0,loop:!1}};function g(e){const s=q("video"),t=`<video ${Z(s)} class="osui-video" style="max-width:480px;width:100%;"></video>`;return J(t,(f,y)=>{const n=Q();n.VideoAPI.Create(s,Y({URL:e.url,Controls:e.controls,Muted:e.muted,Loop:e.loop,Autoplay:!1,Width:"",Height:"",PosterURL:"",Captions:"[]"})),n.VideoAPI.Initialize(s),y(()=>{var o,m;return(m=(o=n.VideoAPI).Dispose)==null?void 0:m.call(o,s)})})}const d={render:g},K="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",X="https://fastly.picsum.photos/id/58/1280/853.jpg?hmac=YO3QnOm9TpyM5DqsJjoM4CHg8oIq4cMWLpd9ALoP908",ee={URL:K,Controls:!0,Muted:!1,Loop:!1,Autoplay:!1,Width:"",Height:"",PosterURL:"",Captions:"[]"};function h(e,s="max-width:480px;width:100%;"){const t=q("video"),f=`
        <div style="display:grid;gap:8px;justify-items:start;">
            <video ${Z(t)} class="osui-video" style="${s}"></video>
            <span data-state style="font-size:13px;color:var(--color-neutral-8, #445);" aria-live="polite">State: Unstarted</span>
        </div>`;return J(f,(y,n)=>{var v,b;const o=Q(),m=y.querySelector("[data-state]");o.VideoAPI.Create(t,Y({...ee,...e})),(b=(v=o.VideoAPI).RegisterCallback)==null||b.call(v,t,"StateChanged",(...i)=>{m.textContent=`State: ${String(i[i.length-1])}`}),o.VideoAPI.Initialize(t),n(()=>{var i,x;return(x=(i=o.VideoAPI).Dispose)==null?void 0:x.call(i,t)})})}const c={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Only <code>URL</code> is set; <code>Controls</code> keeps its default of True so the browser renders its native player. The line under the player follows the <code>StateChanged</code> event (Unstarted, Playing, Paused, Ended)."}}},render:()=>h({})},l={tags:["docs-example"],name:"Poster image",parameters:{layout:"padded",docs:{description:{story:"<code>OptionalConfigs.PosterURL</code> shows a still image until playback starts — useful when the first frame of the video is dark or blank."}}},render:()=>h({PosterURL:X})},p={tags:["docs-example"],name:"Autoplay and loop",parameters:{layout:"padded",chromatic:{disableSnapshot:!0},docs:{description:{story:"<code>OptionalConfigs.Autoplay</code>, <code>OptionalConfigs.Muted</code> and <code>OptionalConfigs.Loop</code> set to True give a silent background-style clip that starts on its own and repeats. Browsers refuse to autoplay with sound, so Muted must accompany Autoplay."}}},render:()=>h({Autoplay:!0,Muted:!0,Loop:!0})},u={tags:["docs-example"],name:"Fixed size",parameters:{layout:"padded",docs:{description:{story:"<code>Width</code> and <code>Height</code> accept pixels or percentages and are written to the <code>&lt;video&gt;</code> element; here the player is pinned to 320 × 180."}}},render:()=>h({Width:"320",Height:"180"},"")},r={args:{url:"https://res.cloudinary.com/demo/video/upload/glide-over-coastal-beach"},render:g,parameters:{chromatic:{disableSnapshot:!0}}},a={args:{url:""},render:e=>e.url.trim()===""?te():g(e),parameters:{chromatic:{disableSnapshot:!0}}};function te(){const e=document.createElement("p");return e.style.cssText="font:14px/1.5 system-ui,sans-serif;max-width:60ch;",e.textContent="Paste the URL of an extension-less video endpoint into the URL control to run this story.",e}const oe=["Playground","BasicUsage","PosterImage","AutoplayLoop","FixedSize","UrlWithoutExtension","UrlWithoutExtensionLiveEndpoint"];var U,P,L;d.parameters={...d.parameters,docs:{...(U=d.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: renderVideo
}`,...(L=(P=d.parameters)==null?void 0:P.docs)==null?void 0:L.source}}};var S,w,R;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Only <code>URL</code> is set; <code>Controls</code> keeps its default of True so the browser renders its native player. The line under the player follows the <code>StateChanged</code> event (Unstarted, Playing, Paused, Ended).'
      }
    }
  },
  render: () => renderVideoDoc({})
}`,...(R=(w=c.parameters)==null?void 0:w.docs)==null?void 0:R.source}}};var C,O,T;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Poster image',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>OptionalConfigs.PosterURL</code> shows a still image until playback starts — useful when the first frame of the video is dark or blank.'
      }
    }
  },
  render: () => renderVideoDoc({
    PosterURL: DEMO_POSTER_URL
  })
}`,...(T=(O=l.parameters)==null?void 0:O.docs)==null?void 0:T.source}}};var A,V,k;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Autoplay and loop',
  parameters: {
    layout: 'padded',
    chromatic: {
      disableSnapshot: true
    },
    docs: {
      description: {
        story: '<code>OptionalConfigs.Autoplay</code>, <code>OptionalConfigs.Muted</code> and <code>OptionalConfigs.Loop</code> set to True give a silent background-style clip that starts on its own and repeats. Browsers refuse to autoplay with sound, so Muted must accompany Autoplay.'
      }
    }
  },
  render: () => renderVideoDoc({
    Autoplay: true,
    Muted: true,
    Loop: true
  })
}`,...(k=(V=p.parameters)==null?void 0:V.docs)==null?void 0:k.source}}};var E,D,M;u.parameters={...u.parameters,docs:{...(E=u.parameters)==null?void 0:E.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Fixed size',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>Width</code> and <code>Height</code> accept pixels or percentages and are written to the <code>&lt;video&gt;</code> element; here the player is pinned to 320 × 180.'
      }
    }
  },
  render: () => renderVideoDoc({
    Width: '320',
    Height: '180'
  }, '')
}`,...(M=(D=u.parameters)==null?void 0:D.docs)==null?void 0:M.source}}};var _,I,z,W,H;r.parameters={...r.parameters,docs:{...(_=r.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    url: 'https://res.cloudinary.com/demo/video/upload/glide-over-coastal-beach'
  },
  render: renderVideo,
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  }
}`,...(z=(I=r.parameters)==null?void 0:I.docs)==null?void 0:z.source},description:{story:`URL without a file extension (ROU-13023). The pattern must omit the \`<source type>\` attribute so\r
that the browser fetches the resource and detects the media type from the response instead of\r
skipping the source unplayed.\r

This Cloudinary demo asset is served from a path that carries no extension, so it reproduces the\r
customer case over real HTTP while staying public: any clone can run it, with no private endpoint\r
involved (ADR-0009). Snapshot disabled, a streaming video frame is not a stable visual baseline.`,...(H=(W=r.parameters)==null?void 0:W.docs)==null?void 0:H.description}}};var B,F,j,N,$;a.parameters={...a.parameters,docs:{...(B=a.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    url: ''
  },
  render: args => args.url.trim() === '' ? emptyUrlNote() : renderVideo(args),
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  }
}`,...(j=(F=a.parameters)==null?void 0:F.docs)==null?void 0:j.source},description:{story:`The same scenario against an internal endpoint (ROU-13023). The story above already exercises a\r
real HTTP response, but it comes from a CDN that labels it correctly as \`video/mp4\`. The endpoint\r
the customer reported labels its response \`video/aspx\`, so the browser has to fall back on\r
inspecting the container itself. This story is here to try that case against the environment\r
under test.\r

No URL ships with it. Those endpoints live on internal OutSystems environments, this repository is\r
public, and anything written here would be inlined into every published Storybook build. Paste the\r
endpoint into the **URL** control instead: it is read at render time, so nothing is committed and\r
nothing is published. Snapshot disabled, there is no stable baseline.\r

The same control also takes a base64 data URL (\`data:video/mp4;base64,...\`, ROU-11717): the pattern\r
omits the \`<source type>\` and the browser plays the embedded data. Storybook does not persist such a\r
value in the story link (only \`[a-zA-Z0-9 _-]\` survive in URL args), so paste it into the control.`,...($=(N=a.parameters)==null?void 0:N.docs)==null?void 0:$.description}}};const re=Object.freeze(Object.defineProperty({__proto__:null,AutoplayLoop:p,BasicUsage:c,FixedSize:u,Playground:d,PosterImage:l,UrlWithoutExtension:r,UrlWithoutExtensionLiveEndpoint:a,__namedExportsOrder:oe,default:G},Symbol.toStringTag,{value:"Module"}));export{p as A,c as B,u as F,l as P,re as V};
