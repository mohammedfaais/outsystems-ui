import{b as m,u as s,r as w}from"./iframe-C-L5kejL.js";import{i as t,d}from"./dropdown-CXmfKHch.js";import"./preload-helper-Dp1pzeXC.js";const D={title:"Widgets/Popup",parameters:{docs:{description:{component:"Popup — the OutSystems platform **widget**, transcribed to static markup\r\n(see Widgets/Button for why the Widgets group is static; ADR-0009).\r\n\nCaptured from @outsystems/runtime-widgets-js@6.25.4 under React 17. The live\r\nwidget renders through a React portal, so the markup landed on `document.body`\r\nrather than inside the story root:\r\n\n  `div.portal-class[style=\"display: inline\"]`\r\n    > `div`                                    ← portal's own wrapper\r\n      > `div.popup-backdrop[data-popup-backdrop]`\r\n        > `div[data-popup].popup-dialog[role=dialog][aria-modal=true]`\r\n          > `div.popup-content` > the popup's children\r\n\nTranscribed here it nests inside the story root instead — visually identical,\r\nbecause the platform base layer gives `[data-popup-backdrop]`\r\n`position: fixed; inset: 0`, so it covers the viewport from wherever it sits in\r\nthe tree. The `.portal-class` wrapper is kept so the DOM still matches.\r\n\nCSS contract: src/scss/03-widgets/_popup.scss — `[data-popup-backdrop]` z-index\r\nand the `.popup-dialog` component CSS API (`--osui-popup-*`)."}}}},o={render:()=>m(`
            <div class="portal-class" style="display: inline;">
                <div>
                    <div class="popup-backdrop" data-popup-backdrop="">
                        <div data-popup="" class="popup-dialog " role="dialog" aria-modal="true">
                            <div class="popup-content">
                                <h2 style="margin-top:0;">Confirm action</h2>
                                <p>The platform Popup widget renders a centered dialog over a backdrop.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`)},p={render:()=>{const a=s("popup-search"),r=s("popup-tags");return w(`<div class="portal-class" style="display: inline;">
                <div>
                    <div class="popup-backdrop" data-popup-backdrop="">
                        <div data-popup="" class="popup-dialog" role="dialog" aria-modal="true">
                            <div class="popup-content">
                                <h2>Dropdowns inside a popup</h2>
                                <p>Open each dropdown and select an option.</p>
                                ${d(a,"search")}
                                ${d(r,"tags")}
                            </div>
                        </div>
                    </div>
                </div>
            </div>`,(b,e)=>{t(a,"search",{},e),t(r,"tags",{},e)})}},I=["Default","WithDropdowns"];var n,i,c;o.parameters={...o.parameters,docs:{...(n=o.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: () => renderStatic(\`
            <div class="portal-class" style="display: inline;">
                <div>
                    <div class="popup-backdrop" data-popup-backdrop="">
                        <div data-popup="" class="popup-dialog " role="dialog" aria-modal="true">
                            <div class="popup-content">
                                <h2 style="margin-top:0;">Confirm action</h2>
                                <p>The platform Popup widget renders a centered dialog over a backdrop.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>\`)
}`,...(c=(i=o.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var l,u,v,h,g;p.parameters={...p.parameters,docs:{...(l=p.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => {
    const searchId = uid('popup-search');
    const tagsId = uid('popup-tags');
    return renderPattern(\`<div class="portal-class" style="display: inline;">
                <div>
                    <div class="popup-backdrop" data-popup-backdrop="">
                        <div data-popup="" class="popup-dialog" role="dialog" aria-modal="true">
                            <div class="popup-content">
                                <h2>Dropdowns inside a popup</h2>
                                <p>Open each dropdown and select an option.</p>
                                \${dropdownMarkup(searchId, 'search')}
                                \${dropdownMarkup(tagsId, 'tags')}
                            </div>
                        </div>
                    </div>
                </div>
            </div>\`, (_root, register) => {
      initDropdown(searchId, 'search', {}, register);
      initDropdown(tagsId, 'tags', {}, register);
    });
  }
}`,...(v=(u=p.parameters)==null?void 0:u.docs)==null?void 0:v.source},description:{story:"Regression scenario: Dropdown options must remain visible inside their owning Popup stacking context.",...(g=(h=p.parameters)==null?void 0:h.docs)==null?void 0:g.description}}};export{o as Default,p as WithDropdowns,I as __namedExportsOrder,D as default};
