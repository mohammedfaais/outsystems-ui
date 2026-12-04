import{b as n}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const o={title:"Widgets/Form",parameters:{docs:{description:{component:`Form — the OutSystems platform **widget**, transcribed to static markup\r
(see Widgets/Button for why the Widgets group is static; ADR-0009).\r

Captured from @outsystems/runtime-widgets-js@6.25.4 under React 17:\r
  \`form[data-form][action=""][novalidate]\` wrapping its children.\r

At runtime the widget also aggregates its children's validation state\r
(\`useValidationAggregator\`) and always prevents native submit, letting the\r
platform run the OnSubmit action instead — behaviour with no DOM footprint, so\r
nothing is lost by transcribing it.\r

Composed here with Label + Input + Button so the story exercises the real\r
combination: a \`mandatory\` Input emits \`required\` and \`aria-required="true"\`,\r
and the Label emits \` mandatory\` in its className.\r

CSS contract: src/scss/03-widgets/_form.scss plus _inputs-and-textareas.scss.`}}}},t={render:()=>n(`
            <form data-form="" action="" novalidate="" class="">
                <div style="max-width:360px;display:flex;flex-direction:column;gap:8px;">
                    <label data-label="" class="" for="form-name">Name</label>
                    <span class="input-text">
                        <input data-input="" class="form-control" required="" type="text" id="form-name"
                            placeholder="Enter your name" aria-required="true" maxlength="100" value="">
                    </span>
                    <div style="margin-top:8px;">
                        <button data-button="" class="btn btn-primary" type="button">Submit</button>
                    </div>
                </div>
            </form>`)},d=["Default"];var e,a,r;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
  render: () => renderStatic(\`
            <form data-form="" action="" novalidate="" class="">
                <div style="max-width:360px;display:flex;flex-direction:column;gap:8px;">
                    <label data-label="" class="" for="form-name">Name</label>
                    <span class="input-text">
                        <input data-input="" class="form-control" required="" type="text" id="form-name"
                            placeholder="Enter your name" aria-required="true" maxlength="100" value="">
                    </span>
                    <div style="margin-top:8px;">
                        <button data-button="" class="btn btn-primary" type="button">Submit</button>
                    </div>
                </div>
            </form>\`)
}`,...(r=(a=t.parameters)==null?void 0:a.docs)==null?void 0:r.source}}};export{t as Default,d as __namedExportsOrder,o as default};
