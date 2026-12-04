import{u as l,r as d,o as W}from"./iframe-C-L5kejL.js";import{p as D,a as V,C as f,b as F,P as J,c as Q,i as p}from"./progress-CR6JTk1P.js";import{s as X,l as h}from"./showcase-CMObrgjk.js";const Y={title:"Patterns/Numbers/Progress Circle",argTypes:V,args:{...D},parameters:{docs:{description:{component:"Progress Circle — `Create(id, 'Circle', configs)`.\r\nMarkup: an SVG with trail-path and progress-path circles inside\r\n`.osui-progress-circle__container > .osui-inline-svg.svg-wrapper`.\r\n`auto` size follows the parent; any other size is a CSS length on `--progress-circle-size`."}}}};function m(s,n="",e=""){return`
        <div ${W(s)} class="osui-progress-circle" role="progressbar" aria-valuemin="0" aria-valuemax="100"${n?` style="${n}"`:""}>
            <div class="osui-progress-circle__container">
                <div class="osui-inline-svg svg-wrapper">
                    <svg>
                        <defs></defs>
                        <circle class="osui-progress-circle__container__trail-path"></circle>
                        <circle class="osui-progress-circle__container__progress-path"></circle>
                    </svg>
                </div>
            </div>
            <div class="osui-progress-circle__content" id="${s}-label">${e}</div>
        </div>`}function b(s,n="140px"){return`<div style="height:${n};width:${n};">${m(s)}</div>`}const u={render:s=>{const n=l("progress-circle");return d(m(n,"width:140px;height:140px;"),(e,r)=>p(n,"Circle",{progress:s.progress,thickness:s.thickness,shape:s.shape,animate:!0},r))}},g={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"<code>Progress</code> 72 at <code>Size</code> 120px with the default <code>Thickness</code> 8 and a percentage in the Content placeholder, centred over the ring. The arc animates from 0 on load."}}},render:()=>{const s=l("progress-circle");return d(m(s,"",'<span class="font-size-h4 font-semi-bold">72%</span>'),(n,e)=>p(s,"Circle",{progress:72,thickness:8,shape:"rounded",animate:!0,size:"120px"},e))}},a={tags:["docs-example"],name:"Sizes",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:'<code>Size</code> "auto" fills its parent (a 140px box here); "80px" and "200px" are written to <code>--progress-circle-size</code> and ignore the parent.'}}},render:()=>{const n=[{label:"Auto",size:"auto",box:"140px"},{label:"80px",size:"80px",box:""},{label:"200px",size:"200px",box:""}].map(r=>({...r,id:l("progress-circle")})),e=h(n.map(r=>({label:r.label,html:r.box?b(r.id,r.box):m(r.id)})),{direction:"row",gap:32});return d(e.outerHTML,(r,o)=>{for(const S of n)p(S.id,"Circle",{progress:60,thickness:8,shape:"rounded",animate:!1,size:S.size},o)})}},t={tags:["docs-example"],name:"Thickness",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"<code>Thickness</code> 1, 8 and 20 — the stroke width of both the trail and the progress path, in pixels."}}},render:()=>{const s=Q.map(e=>({thickness:e,id:l("progress-circle")})),n=h(s.map(e=>({label:String(e.thickness),html:b(e.id)})),{direction:"row"});return d(n.outerHTML,(e,r)=>{for(const o of s)p(o.id,"Circle",{progress:60,thickness:o.thickness,shape:"rounded",animate:!1,size:"auto"},r)})}},i={tags:["docs-example"],name:"Shapes",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"<code>OptionalConfigs.Shape</code> Sharp gives square (butt) line caps; SoftRounded and Rounded both render round caps on the arc ends."}}},render:()=>{const s=J.map(e=>({...e,id:l("progress-circle")})),n=h(s.map(e=>({label:e.label,html:b(e.id)})),{direction:"row"});return d(n.outerHTML,(e,r)=>{for(const o of s)p(o.id,"Circle",{progress:60,thickness:20,shape:o.shape,animate:!1,size:"auto"},r)})}},c={parameters:{controls:{disable:!0}},render:()=>{const s=f.flatMap(e=>F.map(r=>({...r,...e,id:l("progress-circle")}))),n=X(f.map(e=>({title:e.title,board:h(s.filter(r=>r.target===e.target).map(r=>({label:r.label,html:b(r.id)})),{direction:"row",wrap:!0})})));return d(n.outerHTML,(e,r)=>{for(const o of s)p(o.id,"Circle",{progress:60,thickness:8,shape:"rounded",animate:!1,size:"auto",progressColor:o.target==="progress"?o.color:"primary",trailColor:o.target==="trail"?o.color:"neutral-2"},r)})}},Z=["Playground","BasicUsage","Sizes","Thickness","Shapes","Colors"];var x,C,z;u.parameters={...u.parameters,docs:{...(x=u.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: args => {
    const id = uid('progress-circle');
    return renderPattern(circleMarkup(id, 'width:140px;height:140px;'), (_root, register) => initProgress(id, 'Circle', {
      progress: args.progress,
      thickness: args.thickness,
      shape: args.shape,
      animate: true
    }, register));
  }
}`,...(z=(C=u.parameters)==null?void 0:C.docs)==null?void 0:z.source}}};var k,_,y;g.parameters={...g.parameters,docs:{...(k=g.parameters)==null?void 0:k.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>Progress</code> 72 at <code>Size</code> 120px with the default <code>Thickness</code> 8 and a percentage in the Content placeholder, centred over the ring. The arc animates from 0 on load.'
      }
    }
  },
  render: () => {
    const id = uid('progress-circle');
    return renderPattern(circleMarkup(id, '', '<span class="font-size-h4 font-semi-bold">72%</span>'), (_root, register) => initProgress(id, 'Circle', {
      progress: 72,
      thickness: 8,
      shape: 'rounded',
      animate: true,
      size: '120px'
    }, register));
  }
}`,...(y=(_=g.parameters)==null?void 0:_.docs)==null?void 0:y.source}}};var P,w,T,v,O;a.parameters={...a.parameters,docs:{...(P=a.parameters)==null?void 0:P.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Sizes',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>Size</code> "auto" fills its parent (a 140px box here); "80px" and "200px" are written to <code>--progress-circle-size</code> and ignore the parent.'
      }
    }
  },
  render: () => {
    const sizes = [{
      label: 'Auto',
      size: 'auto',
      box: '140px'
    }, {
      label: '80px',
      size: '80px',
      box: ''
    }, {
      label: '200px',
      size: '200px',
      box: ''
    }] as const;
    const cells = sizes.map(size => ({
      ...size,
      id: uid('progress-circle')
    }));
    const board = labeledBoard(cells.map(cell => ({
      label: cell.label,
      html: cell.box ? boxedCircle(cell.id, cell.box) : circleMarkup(cell.id)
    })), {
      direction: 'row',
      gap: 32
    });
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const cell of cells) {
        initProgress(cell.id, 'Circle', {
          progress: 60,
          thickness: 8,
          shape: 'rounded',
          animate: false,
          size: cell.size
        }, register);
      }
    });
  }
}`,...(T=(w=a.parameters)==null?void 0:w.docs)==null?void 0:T.source},description:{story:"Auto follows a 140px parent. Explicit sizes are CSS lengths on `--progress-circle-size`\r\nand must not set an inline width, which would override that variable.",...(O=(v=a.parameters)==null?void 0:v.docs)==null?void 0:O.description}}};var R,E,M,H,L;t.parameters={...t.parameters,docs:{...(R=t.parameters)==null?void 0:R.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Thickness',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>Thickness</code> 1, 8 and 20 — the stroke width of both the trail and the progress path, in pixels.'
      }
    }
  },
  render: () => {
    const cells = PROGRESS_THICKNESSES.map(thickness => ({
      thickness,
      id: uid('progress-circle')
    }));
    const board = labeledBoard(cells.map(cell => ({
      label: String(cell.thickness),
      html: boxedCircle(cell.id)
    })), {
      direction: 'row'
    });
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const cell of cells) {
        initProgress(cell.id, 'Circle', {
          progress: 60,
          thickness: cell.thickness,
          shape: 'rounded',
          animate: false,
          size: 'auto'
        }, register);
      }
    });
  }
}`,...(M=(E=t.parameters)==null?void 0:E.docs)==null?void 0:M.source},description:{story:"The same arc at thickness 1, 8 and 20, so only the stroke width changes.",...(L=(H=t.parameters)==null?void 0:H.docs)==null?void 0:L.description}}};var B,A,$,N,G;i.parameters={...i.parameters,docs:{...(B=i.parameters)==null?void 0:B.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Shapes',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>OptionalConfigs.Shape</code> Sharp gives square (butt) line caps; SoftRounded and Rounded both render round caps on the arc ends.'
      }
    }
  },
  render: () => {
    const cells = PROGRESS_SHAPES.map(shape => ({
      ...shape,
      id: uid('progress-circle')
    }));
    const board = labeledBoard(cells.map(cell => ({
      label: cell.label,
      html: boxedCircle(cell.id)
    })), {
      direction: 'row'
    });
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const cell of cells) {
        initProgress(cell.id, 'Circle', {
          progress: 60,
          thickness: 20,
          shape: cell.shape,
          animate: false,
          size: 'auto'
        }, register);
      }
    });
  }
}`,...($=(A=i.parameters)==null?void 0:A.docs)==null?void 0:$.source},description:{story:"Sharp (`none`, butt caps), Soft and Rounded (round caps) at the same arc.\r\nAnything other than Sharp is stored as `stroke-linecap: round`.",...(G=(N=i.parameters)==null?void 0:N.docs)==null?void 0:G.description}}};var I,j,q,K,U;c.parameters={...c.parameters,docs:{...(I=c.parameters)==null?void 0:I.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const cells = COLOR_SECTIONS.flatMap(section => COLOR_SWATCHES.map(color => ({
      ...color,
      ...section,
      id: uid('progress-circle')
    })));
    const board = sectionedBoard(COLOR_SECTIONS.map(section => ({
      title: section.title,
      board: labeledBoard(cells.filter(cell => cell.target === section.target).map(cell => ({
        label: cell.label,
        html: boxedCircle(cell.id)
      })), {
        direction: 'row',
        wrap: true
      })
    })));
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const cell of cells) {
        initProgress(cell.id, 'Circle', {
          progress: 60,
          thickness: 8,
          shape: 'rounded',
          animate: false,
          size: 'auto',
          progressColor: cell.target === 'progress' ? cell.color : 'primary',
          trailColor: cell.target === 'trail' ? cell.color : 'neutral-2'
        }, register);
      }
    });
  }
}`,...(q=(j=c.parameters)==null?void 0:j.docs)==null?void 0:q.source},description:{story:"Progress color keeps the stroke on each swatch and the trail on `neutral-2`.\r\nTrail color uses the same swatches on the unfilled ring, with a primary stroke.",...(U=(K=c.parameters)==null?void 0:K.docs)==null?void 0:U.description}}};const ne=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:g,Colors:c,Playground:u,Shapes:i,Sizes:a,Thickness:t,__namedExportsOrder:Z,default:Y},Symbol.toStringTag,{value:"Module"}));export{g as B,ne as P,a as S,t as T,i as a};
