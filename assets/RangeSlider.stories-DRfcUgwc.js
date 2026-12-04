import{u as h,r as v,o as Q,P as W,c as X}from"./iframe-C-L5kejL.js";import{l as Z}from"./showcase-CMObrgjk.js";const ee={title:"Patterns/Interaction/Range Slider",tags:["!ui-pending","ui-reviewed"],argTypes:{mode:{control:"inline-radio",options:["single","interval"],description:"Story-only: `single` renders the RangeSlider block, `interval` the RangeSliderInterval block."},minValue:{control:"number",name:"MinValue",description:"Lower bound of the range."},maxValue:{control:"number",name:"MaxValue",description:"Upper bound of the range."},step:{control:"number",name:"OptionalConfigs.Step",description:"Increment between selectable values."},showFloatingLabel:{control:"boolean",name:"OptionalConfigs.ShowFloatingLabel",description:"Shows the current value in a floating label above the handle."},showTickMarks:{control:"boolean",name:"OptionalConfigs.ShowTickMarks",description:"Renders tick marks (pips) along the track."}},args:{mode:"single",minValue:0,maxValue:100,step:1,showFloatingLabel:!0,showTickMarks:!1}};function k(e,n){return`
        <div ${Q(e)} class="osui-range-slider" style="${n}">
            <div class="osui-range-slider__provider"></div>
        </div>`}function x(e,n,t,r){const a=W();a.RangeSliderAPI.Create(e,X({MinValue:0,MaxValue:100,Step:1,IsInterval:n==="interval",ShowFloatingLabel:!1,ShowTickMarks:!1,StartingValueFrom:50,StartingValueTo:0,Orientation:"horizontal",Size:"100%",...t}),n,"noUiSlider"),a.RangeSliderAPI.Initialize(e),r(()=>{var i,o;return(o=(i=a.RangeSliderAPI).Dispose)==null?void 0:o.call(i,e)})}function Y(e){const n=h("range-slider"),t=e.mode==="interval";return v(k(n,"max-width:360px;padding:24px 8px;"),(r,a)=>x(n,e.mode,{MinValue:e.minValue,MaxValue:e.maxValue,Step:e.step,ShowFloatingLabel:e.showFloatingLabel,ShowTickMarks:e.showTickMarks,StartingValueFrom:t?e.minValue+(e.maxValue-e.minValue)*.25:e.minValue,StartingValueTo:t?e.minValue+(e.maxValue-e.minValue)*.75:0},a))}const c={render:Y};function f(e,n="24px 8px"){const t=h("range-slider");return v(k(t,`max-width:360px;padding:${n};`),(r,a)=>x(t,"single",e,a))}const p={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"A single handle between MinValue 0 and MaxValue 100, starting at StartingValue 40. Drag the handle or use the arrow keys; OnValueChange fires while dragging."}}},render:()=>f({StartingValueFrom:40})},u={tags:["docs-example"],name:"Interval",parameters:{layout:"padded",docs:{description:{story:"The Range Slider Interval block: two handles pick a from/to pair (StartingValueFrom 25, StartingValueTo 75) and OnValueChange returns IntervalStart and IntervalEnd."}}},args:{mode:"interval"},render:Y},m={tags:["docs-example"],name:"Floating label",parameters:{layout:"padded",docs:{description:{story:"Set OptionalConfigs.ShowFloatingLabel to True to show the current value in a tooltip above the handle while it moves."}}},render:()=>f({StartingValueFrom:65,ShowFloatingLabel:!0},"28px 8px 8px")},g={tags:["docs-example"],name:"Steps and tick marks",parameters:{layout:"padded",docs:{description:{story:"OptionalConfigs.Step 25 snaps the handle to 0, 25, 50, 75, 100; ShowTickMarks True with TickMarksInterval 25 draws a pip at each snap point."}}},render:()=>f({StartingValueFrom:50,Step:25,ShowTickMarks:!0,TickMarksInterval:25},"24px 8px 48px")},s={parameters:{controls:{disable:!0},chromatic:{delay:300}},render:()=>{const n=[{label:"default (no ticks, no label)",configs:{}},{label:"ShowFloatingLabel: true",configs:{ShowFloatingLabel:!0}},{label:"ShowTickMarks: true (interval 25)",configs:{ShowTickMarks:!0,TickMarksInterval:25}},{label:"Step: 25 + tick marks",configs:{Step:25,ShowTickMarks:!0,TickMarksInterval:25}}].map(r=>({...r,id:h("range-slider")})),t=Z(n.map(({label:r,id:a})=>({label:r,html:`<div style="width:320px;">${k(a,"padding:28px 8px 48px;")}</div>`})),{direction:"row",gap:24,wrap:!0});return v(t.outerHTML,(r,a)=>{for(const{id:i,configs:o}of n)x(i,"single",o,a)})}},d={min:1,max:12,from:3,to:9,tickInterval:11},S=[{row:"Regular",col:"Default",interval:!1,disabled:!1},{row:"Regular",col:"Disabled",interval:!1,disabled:!0},{row:"Interval",col:"Default",interval:!0,disabled:!1},{row:"Interval",col:"Disabled",interval:!0,disabled:!0}],l={name:"Spec matrix (mode × state)",parameters:{controls:{disable:!0}},render:()=>{const e=S.map(()=>h("range-slider")),n=`
            <style>
                .osui-rs-matrix {
                    align-items: center;
                    display: grid;
                    gap: 24px 40px;
                    grid-template-columns: max-content repeat(2, minmax(240px, 1fr));
                }
                .osui-rs-matrix__head { color: var(--color-text-subtle); font-family: monospace; font-size: 0.8125rem; }
                /* Room for the floating label above and the pips below, which both sit
                   outside the track's own box. */
                .osui-rs-cell { padding: 28px 8px 8px; }
            </style>
            <div class="osui-rs-matrix">
                <div></div>
                <div class="osui-rs-matrix__head">Default</div>
                <div class="osui-rs-matrix__head">Disabled</div>
                ${["Regular","Interval"].map(t=>`
                    <div class="osui-rs-matrix__head">${t}</div>
                    ${S.filter(r=>r.row===t).map(r=>{const a=e[S.indexOf(r)];return`
                            <div class="osui-rs-cell">
                                <div ${Q(a)} class="osui-range-slider">
                                    <div class="osui-range-slider__provider"></div>
                                </div>
                            </div>`}).join("")}`).join("")}
            </div>`;return v(n,(t,r)=>{const a=W();S.forEach((i,o)=>{const b=e[o];a.RangeSliderAPI.Create(b,X({MinValue:d.min,MaxValue:d.max,Step:1,IsInterval:i.interval,IsDisabled:i.disabled,ShowFloatingLabel:!0,ShowTickMarks:!0,TickMarksInterval:d.tickInterval,StartingValueFrom:d.from,StartingValueTo:i.interval?d.to:0,Orientation:"horizontal",Size:"100%"}),i.interval?"interval":"single","noUiSlider"),a.RangeSliderAPI.Initialize(b),r(()=>{var w,I;return(I=(w=a.RangeSliderAPI).Dispose)==null?void 0:I.call(w,b)})})})}},ae=["Playground","BasicUsage","Interval","FloatingLabel","TickMarks","StepsAndLabels","SpecMatrix"];var M,V,T;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: renderRangeSlider
}`,...(T=(V=c.parameters)==null?void 0:V.docs)==null?void 0:T.source}}};var y,R,F;p.parameters={...p.parameters,docs:{...(y=p.parameters)==null?void 0:y.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'A single handle between MinValue 0 and MaxValue 100, starting at StartingValue 40. Drag the handle or use the arrow keys; OnValueChange fires while dragging.'
      }
    }
  },
  render: () => docsRangeSlider({
    StartingValueFrom: 40
  })
}`,...(F=(R=p.parameters)==null?void 0:R.docs)==null?void 0:F.source}}};var L,_,P;u.parameters={...u.parameters,docs:{...(L=u.parameters)==null?void 0:L.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Interval',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'The Range Slider Interval block: two handles pick a from/to pair (StartingValueFrom 25, StartingValueTo 75) and OnValueChange returns IntervalStart and IntervalEnd.'
      }
    }
  },
  args: {
    mode: 'interval'
  },
  render: renderRangeSlider
}`,...(P=(_=u.parameters)==null?void 0:_.docs)==null?void 0:P.source}}};var C,O,E;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Floating label',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Set OptionalConfigs.ShowFloatingLabel to True to show the current value in a tooltip above the handle while it moves.'
      }
    }
  },
  render: () => docsRangeSlider({
    StartingValueFrom: 65,
    ShowFloatingLabel: true
  }, '28px 8px 8px')
}`,...(E=(O=m.parameters)==null?void 0:O.docs)==null?void 0:E.source}}};var D,A,z;g.parameters={...g.parameters,docs:{...(D=g.parameters)==null?void 0:D.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Steps and tick marks',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'OptionalConfigs.Step 25 snaps the handle to 0, 25, 50, 75, 100; ShowTickMarks True with TickMarksInterval 25 draws a pip at each snap point.'
      }
    }
  },
  render: () => docsRangeSlider({
    StartingValueFrom: 50,
    Step: 25,
    ShowTickMarks: true,
    TickMarksInterval: 25
  }, '24px 8px 48px')
}`,...(z=(A=g.parameters)==null?void 0:A.docs)==null?void 0:z.source}}};var $,B,U,j,H;s.parameters={...s.parameters,docs:{...($=s.parameters)==null?void 0:$.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    chromatic: {
      delay: 300
    }
  },
  render: () => {
    const variants: Array<{
      label: string;
      configs: Record<string, unknown>;
    }> = [{
      label: 'default (no ticks, no label)',
      configs: {}
    }, {
      label: 'ShowFloatingLabel: true',
      configs: {
        ShowFloatingLabel: true
      }
    }, {
      label: 'ShowTickMarks: true (interval 25)',
      configs: {
        ShowTickMarks: true,
        TickMarksInterval: 25
      }
    }, {
      label: 'Step: 25 + tick marks',
      configs: {
        Step: 25,
        ShowTickMarks: true,
        TickMarksInterval: 25
      }
    }];
    const entries = variants.map(v => ({
      ...v,
      id: uid('range-slider')
    }));
    const board = labeledBoard(entries.map(({
      label,
      id
    }) => ({
      // Top padding for the floating label, bottom padding for the pips —
      // both render outside the track's own box.
      label,
      html: \`<div style="width:320px;">\${rangeSliderMarkup(id, 'padding:28px 8px 48px;')}</div>\`
    })), {
      direction: 'row',
      gap: 24,
      wrap: true
    });
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const {
        id,
        configs
      } of entries) {
        initRangeSlider(id, 'single', configs, register);
      }
    });
  }
}`,...(U=(B=s.parameters)==null?void 0:B.docs)==null?void 0:U.source},description:{story:"Step snapping, tick marks and the floating value label, side by side:\r\nthe bare track, `ShowFloatingLabel: true` (value tooltip above the handle),\r\n`ShowTickMarks: true` (pips every `TickMarksInterval` values), and a\r\n`Step: 25` track with ticks aligned to the snap points.",...(H=(j=s.parameters)==null?void 0:j.docs)==null?void 0:H.description}}};var q,G,J,K,N;l.parameters={...l.parameters,docs:{...(q=l.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Spec matrix (mode × state)',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const ids = CELLS.map(() => uid('range-slider'));
    const template = \`
            <style>
                .osui-rs-matrix {
                    align-items: center;
                    display: grid;
                    gap: 24px 40px;
                    grid-template-columns: max-content repeat(2, minmax(240px, 1fr));
                }
                .osui-rs-matrix__head { color: var(--color-text-subtle); font-family: monospace; font-size: 0.8125rem; }
                /* Room for the floating label above and the pips below, which both sit
                   outside the track's own box. */
                .osui-rs-cell { padding: 28px 8px 8px; }
            </style>
            <div class="osui-rs-matrix">
                <div></div>
                <div class="osui-rs-matrix__head">Default</div>
                <div class="osui-rs-matrix__head">Disabled</div>
                \${['Regular', 'Interval'].map(row => \`
                    <div class="osui-rs-matrix__head">\${row}</div>
                    \${CELLS.filter(c => c.row === row).map(c => {
      const id = ids[CELLS.indexOf(c)];
      return \`
                            <div class="osui-rs-cell">
                                <div \${osuiRoot(id)} class="osui-range-slider">
                                    <div class="osui-range-slider__provider"></div>
                                </div>
                            </div>\`;
    }).join('')}\`).join('')}
            </div>\`;
    return renderPattern(template, (_root, register) => {
      const P = Patterns();
      CELLS.forEach((c, i) => {
        const id = ids[i];
        P.RangeSliderAPI.Create(id, cfg({
          MinValue: SPEC.min,
          MaxValue: SPEC.max,
          Step: 1,
          IsInterval: c.interval,
          IsDisabled: c.disabled,
          ShowFloatingLabel: true,
          ShowTickMarks: true,
          TickMarksInterval: SPEC.tickInterval,
          StartingValueFrom: SPEC.from,
          StartingValueTo: c.interval ? SPEC.to : 0,
          Orientation: 'horizontal',
          Size: '100%'
        }), c.interval ? 'interval' : 'single', 'noUiSlider');
        P.RangeSliderAPI.Initialize(id);
        register(() => P.RangeSliderAPI.Dispose?.(id));
      });
    });
  }
}`,...(J=(G=l.parameters)==null?void 0:G.docs)==null?void 0:J.source},description:{story:"Every mode × state combination from the design frame, as a matrix.\r\n\nEach cell is a real pattern instance — four `Create`/`Initialize` pairs driving\r\nnoUiSlider — rather than static markup, so tooltips and pips are produced by the\r\nprovider exactly as they are at runtime.",...(N=(K=l.parameters)==null?void 0:K.docs)==null?void 0:N.description}}};const te=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:p,FloatingLabel:m,Interval:u,Playground:c,SpecMatrix:l,StepsAndLabels:s,TickMarks:g,__namedExportsOrder:ae,default:ee},Symbol.toStringTag,{value:"Module"}));export{p as B,m as F,u as I,te as R,g as T};
