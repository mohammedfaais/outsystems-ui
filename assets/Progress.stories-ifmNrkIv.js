import{u as d,r as c,o as $}from"./iframe-C-L5kejL.js";import{p as j,a as K,C as b,b as U,P as W,c as q,i}from"./progress-CR6JTk1P.js";import{s as F,l as m}from"./showcase-CMObrgjk.js";const J={title:"Patterns/Numbers/Progress Bar",argTypes:K,args:{...j},parameters:{docs:{description:{component:"Progress Bar — `Create(id, 'Bar', configs)`.\r\nMarkup: `.osui-progress-bar__container > .osui-progress-bar__value`.\r\nThickness is the `--thickness` inline length, in pixels."}}}};function p(r,a=""){return`
        <div ${$(r)} class="osui-progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" style="width:360px;">
            <div class="osui-progress-bar__container">
                <div class="osui-progress-bar__value"></div>
            </div>
            <div class="osui-progress-bar__content" id="${r}-label">${a}</div>
        </div>`}const u={render:r=>{const a=d("progress-bar");return c(p(a),(e,s)=>i(a,"Bar",{progress:r.progress,thickness:r.thickness,shape:r.shape,animate:!0},s))}},g={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Studio defaults — <code>Progress</code> 60, <code>Thickness</code> 12, Rounded <code>Shape</code> — with a label in the Content placeholder. The fill animates from 0 on load (<code>AnimateInitialProgress</code>)."}}},render:()=>{const r=d("progress-bar");return c(p(r,'<span class="font-size-label text-neutral-7">Storage used · 60% of 50 GB</span>'),(a,e)=>i(r,"Bar",{progress:60,thickness:12,shape:"rounded",animate:!0},e))}},n={tags:["docs-example"],name:"Thickness",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"<code>Thickness</code> 1, 8 and 20 — the pixel height of the track, written to <code>--thickness</code>. The fill stays at 60%."}}},render:()=>{const r=q.map(e=>({thickness:e,id:d("progress-bar")})),a=m(r.map(e=>({label:String(e.thickness),html:p(e.id)})));return c(a.outerHTML,(e,s)=>{for(const o of r)i(o.id,"Bar",{progress:60,thickness:o.thickness,shape:"rounded",animate:!1},s)})}},t={tags:["docs-example"],name:"Shapes",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"<code>OptionalConfigs.Shape</code> Sharp, SoftRounded and Rounded at Thickness 20 — the end caps follow the theme radius of the matching shape."}}},render:()=>{const r=W.map(e=>({...e,id:d("progress-bar")})),a=m(r.map(e=>({label:e.label,html:p(e.id)})));return c(a.outerHTML,(e,s)=>{for(const o of r)i(o.id,"Bar",{progress:60,thickness:20,shape:o.shape,animate:!1},s)})}},Q=[{label:"Green",color:"green"},{label:"Orange",color:"orange"},{label:"Red",color:"red"}],h={tags:["docs-example"],name:"Progress colors",parameters:{layout:"padded",docs:{description:{story:'<code>ProgressColor</code> Green, Orange and Red — any Color entity record resolves through its <code>--color-*</code> role; a <code>TextToIdentifier("#hex")</code> value is used as-is.'}}},render:()=>{const r=Q.map(e=>({...e,id:d("progress-bar")})),a=m(r.map(e=>({label:e.label,html:p(e.id)})));return c(a.outerHTML,(e,s)=>{for(const o of r)i(o.id,"Bar",{progress:60,thickness:8,shape:"rounded",animate:!1,progressColor:o.color},s)})}},l={parameters:{controls:{disable:!0}},render:()=>{const r=b.flatMap(e=>U.map(s=>({...s,...e,id:d("progress-bar")}))),a=F(b.map(e=>({title:e.title,board:m(r.filter(s=>s.target===e.target).map(s=>({label:s.label,html:p(s.id)})))})));return c(a.outerHTML,(e,s)=>{for(const o of r)i(o.id,"Bar",{progress:60,thickness:8,shape:"rounded",animate:!1,progressColor:o.target==="progress"?o.color:"primary",trailColor:o.target==="trail"?o.color:"border-subtle"},s)})}},V=["Playground","BasicUsage","Thickness","Shapes","ProgressColors","Colors"];var f,S,k;u.parameters={...u.parameters,docs:{...(f=u.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: args => {
    const id = uid('progress-bar');
    return renderPattern(barMarkup(id), (_root, register) => initProgress(id, 'Bar', {
      progress: args.progress,
      thickness: args.thickness,
      shape: args.shape,
      animate: true
    }, register));
  }
}`,...(k=(S=u.parameters)==null?void 0:S.docs)==null?void 0:k.source}}};var P,_,T;g.parameters={...g.parameters,docs:{...(P=g.parameters)==null?void 0:P.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Studio defaults — <code>Progress</code> 60, <code>Thickness</code> 12, Rounded <code>Shape</code> — with a label in the Content placeholder. The fill animates from 0 on load (<code>AnimateInitialProgress</code>).'
      }
    }
  },
  render: () => {
    const id = uid('progress-bar');
    return renderPattern(barMarkup(id, '<span class="font-size-label text-neutral-7">Storage used · 60% of 50 GB</span>'), (_root, register) => initProgress(id, 'Bar', {
      progress: 60,
      thickness: 12,
      shape: 'rounded',
      animate: true
    }, register));
  }
}`,...(T=(_=g.parameters)==null?void 0:_.docs)==null?void 0:T.source}}};var y,C,O,B,R;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Thickness',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>Thickness</code> 1, 8 and 20 — the pixel height of the track, written to <code>--thickness</code>. The fill stays at 60%.'
      }
    }
  },
  render: () => {
    const cells = PROGRESS_THICKNESSES.map(thickness => ({
      thickness,
      id: uid('progress-bar')
    }));
    const board = labeledBoard(cells.map(cell => ({
      label: String(cell.thickness),
      html: barMarkup(cell.id)
    })));
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const cell of cells) {
        initProgress(cell.id, 'Bar', {
          progress: 60,
          thickness: cell.thickness,
          shape: 'rounded',
          animate: false
        }, register);
      }
    });
  }
}`,...(O=(C=n.parameters)==null?void 0:C.docs)==null?void 0:O.source},description:{story:"The same fill at thickness 1, 8 and 20, so only the track height changes.",...(R=(B=n.parameters)==null?void 0:B.docs)==null?void 0:R.description}}};var x,M,E,v,L;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Shapes',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>OptionalConfigs.Shape</code> Sharp, SoftRounded and Rounded at Thickness 20 — the end caps follow the theme radius of the matching shape.'
      }
    }
  },
  render: () => {
    const cells = PROGRESS_SHAPES.map(shape => ({
      ...shape,
      id: uid('progress-bar')
    }));
    const board = labeledBoard(cells.map(cell => ({
      label: cell.label,
      html: barMarkup(cell.id)
    })));
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const cell of cells) {
        initProgress(cell.id, 'Bar', {
          progress: 60,
          thickness: 20,
          shape: cell.shape,
          animate: false
        }, register);
      }
    });
  }
}`,...(E=(M=t.parameters)==null?void 0:M.docs)==null?void 0:E.source},description:{story:"Sharp (`none`, square ends), Soft and Rounded (pill) at the same fill.\r\nShape is read from `--border-radius-{shape}` and applied as `--shape`.",...(L=(v=t.parameters)==null?void 0:v.docs)==null?void 0:L.description}}};var H,w,G;h.parameters={...h.parameters,docs:{...(H=h.parameters)==null?void 0:H.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Progress colors',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>ProgressColor</code> Green, Orange and Red — any Color entity record resolves through its <code>--color-*</code> role; a <code>TextToIdentifier("#hex")</code> value is used as-is.'
      }
    }
  },
  render: () => {
    const cells = DOC_PROGRESS_COLORS.map(swatch => ({
      ...swatch,
      id: uid('progress-bar')
    }));
    const board = labeledBoard(cells.map(cell => ({
      label: cell.label,
      html: barMarkup(cell.id)
    })));
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const cell of cells) {
        initProgress(cell.id, 'Bar', {
          progress: 60,
          thickness: 8,
          shape: 'rounded',
          animate: false,
          progressColor: cell.color
        }, register);
      }
    });
  }
}`,...(G=(w=h.parameters)==null?void 0:w.docs)==null?void 0:G.source}}};var I,A,N,z,D;l.parameters={...l.parameters,docs:{...(I=l.parameters)==null?void 0:I.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const cells = COLOR_SECTIONS.flatMap(section => COLOR_SWATCHES.map(color => ({
      ...color,
      ...section,
      id: uid('progress-bar')
    })));
    const board = sectionedBoard(COLOR_SECTIONS.map(section => ({
      title: section.title,
      board: labeledBoard(cells.filter(cell => cell.target === section.target).map(cell => ({
        label: cell.label,
        html: barMarkup(cell.id)
      })))
    })));
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const cell of cells) {
        initProgress(cell.id, 'Bar', {
          progress: 60,
          thickness: 8,
          shape: 'rounded',
          animate: false,
          progressColor: cell.target === 'progress' ? cell.color : 'primary',
          trailColor: cell.target === 'trail' ? cell.color : 'border-subtle'
        }, register);
      }
    });
  }
}`,...(N=(A=l.parameters)==null?void 0:A.docs)==null?void 0:N.source},description:{story:"Progress color keeps the fill on each swatch and the trail on `border-subtle`.\r\nTrail color uses the same swatches on the unfilled track, with a primary fill.",...(D=(z=l.parameters)==null?void 0:z.docs)==null?void 0:D.description}}};const ee=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:g,Colors:l,Playground:u,ProgressColors:h,Shapes:t,Thickness:n,__namedExportsOrder:V,default:J},Symbol.toStringTag,{value:"Module"}));export{g as B,ee as P,t as S,n as T,h as a};
