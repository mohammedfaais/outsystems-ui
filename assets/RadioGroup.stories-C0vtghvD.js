import{b as u}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const l={title:"Widgets/Radio Group",tags:["!ui-pending","ui-reviewed"],parameters:{docs:{description:{component:'Radio Group — the OutSystems platform **widget**, transcribed to static markup\r\n(see Widgets/Button for why the Widgets group is static; ADR-0009).\r\n\nCaptured from @outsystems/runtime-widgets-js@6.25.4 under React 17:\r\n  `div[data-radio-group].radio-group[role=radiogroup]`\r\n    > `div`                                  ← the widget\'s own inner wrapper\r\n      > `div[data-radio-button]`\r\n          > `input[type=radio].radio-button[name][value][tabindex]`\r\n          > `label[for]`\r\n\nNote the asymmetry with Checkbox and Switch: OUI styles the radio through the\r\n`.radio-button` **class**, not a data attribute — the widget puts its `style`\r\nproperty on the input\'s className. `[data-radio-button]` is the row wrapper.\r\n\n`id`/`for`/`name` are real here (the capture emitted `id="-input"` and `name=""`\r\nbecause the harness stubbed the platform\'s id service). No OUI selector targets\r\nan id, and real ones make the labels clickable and the group actually mutually\r\nexclusive.\r\n\nCSS contract: src/scss/03-widgets/_radio-button.scss.'}}}},r=(e,d,n,s)=>`
        <div data-radio-button="">
            <input type="radio" id="radio-${e}" class="radio-button" name="radiogroup" tabindex="${s}"
                value="${e}"${n?' checked=""':""}>
            <label for="radio-${e}">${d}</label>
        </div>`,t={render:()=>u(`
            <div data-radio-group="" class="radio-group" role="radiogroup">
                <div>
                    ${r("one","Option one",!1,0)}
                    ${r("two","Option two",!0,0)}
                    ${r("three","Option three",!1,-1)}
                </div>
            </div>`)},m=["Default"];var a,o,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => renderStatic(\`
            <div data-radio-group="" class="radio-group" role="radiogroup">
                <div>
                    \${radio('one', 'Option one', false, 0)}
                    \${radio('two', 'Option two', true, 0)}
                    \${radio('three', 'Option three', false, -1)}
                </div>
            </div>\`)
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as Default,m as __namedExportsOrder,l as default};
