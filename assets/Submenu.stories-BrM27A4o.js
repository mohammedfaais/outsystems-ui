import{b as B,u as m,r as R,o as N,a as D,P as W}from"./iframe-C-L5kejL.js";const U={title:"Patterns/Navigation/Submenu",argTypes:{openOnHover:{control:"boolean",name:"OpenOnHover",description:"Opens the submenu on hover instead of on click; ignored on touch devices."}},args:{openOnHover:!1}},i={render:e=>{const a=m("submenu"),r=`
            <div ${N(a)} class="osui-submenu" style="width:220px;">
                <div class="osui-submenu__header" id="${a}-header" type="button">
                    <div class="osui-submenu__header__item" id="b3-b13-Menu">Products</div>
                    <span class="osui-submenu__header__icon"></span>
                </div>
                <div class="osui-submenu__items" id="${a}-items">
                    <a href="#one">Analytics</a>
                    <a class="active" href="#two">Automation</a>
                    <a href="#three">Integrations</a>
                    <a aria-disabled="true" class="is-disabled" href="#four">Reports</a>
                </div>
            </div>`;return R(r,(b,l)=>{const s=D("SubmenuAPI",a,{OpenOnHover:e.openOnHover},l);return W().SubmenuAPI.UpdateOnRender(a),s})}};function v(e){const a=m("submenu"),r=e.activeItem!==void 0,b=e.items.map((s,c)=>`<a href="#${s.toLowerCase().replace(/\s+/g,"-")}"${e.activeItem===c?' class="active"':""}>${s}</a>`).join(""),l=`
        <div style="min-height: 220px;">
            <div ${N(a)} class="osui-submenu${r?" active":""}" style="width:220px;">
                <div class="osui-submenu__header" id="${a}-header">
                    <div class="osui-submenu__header__item">${e.label}</div>
                    <span class="osui-submenu__header__icon"></span>
                </div>
                <div class="osui-submenu__items" id="${a}-items">${b}</div>
            </div>
        </div>`;return R(l,(s,c)=>{const C=D("SubmenuAPI",a,{OpenOnHover:e.openOnHover},c);return W().SubmenuAPI.UpdateOnRender(a),C})}const h=["Analytics","Automation","Integrations","Pricing"],n={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Default Submenu: the Menu placeholder is the clickable header; the Items placeholder opens below it on click and closes on a click outside or Esc."}}},render:()=>v({openOnHover:!1,label:"Products",items:h})},d={tags:["docs-example"],name:"Open on hover",parameters:{layout:"padded",docs:{description:{story:"Runtime `OpenOnHover` config: the panel opens when the pointer enters the header and closes when it leaves. Ignored on touch devices, where the header stays click-to-open."}}},render:()=>v({openOnHover:!0,label:"Solutions",items:h})},t={tags:["docs-example"],name:"Current screen",parameters:{layout:"padded",docs:{description:{story:"When one of the links points to the current screen the platform adds `.active` to that link and to the Submenu root, which highlights the header even while the panel is closed."}}},render:()=>v({openOnHover:!1,activeItem:1,label:"Products",items:h})},u={name:"In page header",parameters:{controls:{disable:!0},pseudo:{hover:['[data-pseudo="header-hover"] .osui-submenu__header']}},render:()=>B(`
            <style>
                .osui-submenu-header-states {
                    display: flex;
                    flex-direction: column;
                    gap: 32px;
                }
                .osui-submenu-header-states__label {
                    color: var(--color-text-subtle);
                    font-family: monospace;
                    font-size: 0.8125rem;
                    margin-bottom: 8px;
                }
                /* Room for the (absolutely positioned) open dropdown before the next header. */
                .osui-submenu-header-states__cell--open {
                    padding-bottom: 150px;
                }
                /* The real .layout is a min-height:100vh page root; in the gallery each
                   cell only needs its header bar. Layout-only override, no state CSS. */
                .osui-submenu-header-states .layout {
                    min-height: 0;
                }
            </style>
            <div class="osui-submenu-header-states">
                <div class="osui-submenu-header-states__cell">
                    <div class="osui-submenu-header-states__label">Default — closed, not selected</div>
                    <div class="layout layout-top"><div class="main"><header class="header" role="banner">
                        <div class="header-top">
                            <div class="header-content display-flex">
                                <div class="header-navigation OSInline">
                                    <div class="app-menu-links" role="menubar">
                                        <div class="osui-submenu osui-submenu--is-dropdown">
                                            <div class="osui-submenu__header">
                                                <div class="osui-submenu__header__item">Products</div>
                                                <div class="osui-submenu__header__icon"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </header></div></div>
                </div>
                <div class="osui-submenu-header-states__cell">
                    <div class="osui-submenu-header-states__label">Hovered — real :hover forced on the header</div>
                    <div class="layout layout-top"><div class="main"><header class="header" role="banner">
                        <div class="header-top">
                            <div class="header-content display-flex">
                                <div class="header-navigation OSInline">
                                    <div class="app-menu-links" role="menubar">
                                        <div class="osui-submenu osui-submenu--is-dropdown" data-pseudo="header-hover">
                                            <div class="osui-submenu__header">
                                                <div class="osui-submenu__header__item">Products</div>
                                                <div class="osui-submenu__header__icon"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </header></div></div>
                </div>
                <div class="osui-submenu-header-states__cell">
                    <div class="osui-submenu-header-states__label">Selected (.active) — the current screen is under this submenu</div>
                    <div class="layout layout-top"><div class="main"><header class="header" role="banner">
                        <div class="header-top">
                            <div class="header-content display-flex">
                                <div class="header-navigation OSInline">
                                    <div class="app-menu-links" role="menubar">
                                        <div class="osui-submenu osui-submenu--is-dropdown active">
                                            <div class="osui-submenu__header">
                                                <div class="osui-submenu__header__item">Products</div>
                                                <div class="osui-submenu__header__icon"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </header></div></div>
                </div>
                <div class="osui-submenu-header-states__cell osui-submenu-header-states__cell--open">
                    <div class="osui-submenu-header-states__label">Open (--is-open) — dropdown over the page</div>
                    <div class="layout layout-top"><div class="main"><header class="header" role="banner">
                        <div class="header-top">
                            <div class="header-content display-flex">
                                <div class="header-navigation OSInline">
                                    <div class="app-menu-links" role="menubar">
                                        <div class="osui-submenu osui-submenu--is-dropdown osui-submenu--is-open">
                                            <div class="osui-submenu__header">
                                                <div class="osui-submenu__header__item">Products</div>
                                                <div class="osui-submenu__header__icon"></div>
                                            </div>
                                            <div class="osui-submenu__items">
                                                <a data-link="" href="#" tabindex="-1" role="menuitem">Analytics</a>
                                                <a data-link="" href="#" tabindex="-1" role="menuitem">Automation</a>
                                                <a data-link="" href="#" tabindex="-1" role="menuitem">Integrations</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </header></div></div>
                </div>
                <div class="osui-submenu-header-states__cell osui-submenu-header-states__cell--open">
                    <div class="osui-submenu-header-states__label">Selected + open — with the current screen's item marked</div>
                    <div class="layout layout-top"><div class="main"><header class="header" role="banner">
                        <div class="header-top">
                            <div class="header-content display-flex">
                                <div class="header-navigation OSInline">
                                    <div class="app-menu-links" role="menubar">
                                        <div class="osui-submenu osui-submenu--is-dropdown active osui-submenu--is-open">
                                            <div class="osui-submenu__header">
                                                <div class="osui-submenu__header__item">Products</div>
                                                <div class="osui-submenu__header__icon"></div>
                                            </div>
                                            <div class="osui-submenu__items">
                                                <a data-link="" class="active" href="#" tabindex="-1" role="menuitem">Analytics</a>
                                                <a data-link="" href="#" tabindex="-1" role="menuitem">Automation</a>
                                                <a data-link="" href="#" tabindex="-1" role="menuitem">Integrations</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </header></div></div>
                </div>
            </div>`)},o={name:"Submenu States ",parameters:{controls:{disable:!0},pseudo:{hover:['[data-pseudo="header-hover"] .osui-submenu__header','a[data-pseudo="item-hover"]'],active:['a[data-pseudo="item-pressed"]']}},render:()=>{const e=m("submenu-states");return B(`
            <style>
                .osui-submenu-states {
                    align -items: flex-start;
                    display: flex;
                    flex-wrap: wrap;
                    gap: 40px 48px;
                }
                .osui-submenu-states__label {
                    color: var(--color-text-subtle);
                    font-family: monospace;
                    font-size: 0.8125rem;
                    margin-bottom: 8px;
                }
                /* Open panels are position:absolute in the component; lay them out
                   in-flow so the gallery cells don't overlap. */
                .osui-submenu-states .osui-submenu--is-open {
                    flex-direction: column;
                }
                .osui-submenu-states .osui-submenu--is-open .osui-submenu__items {
                    margin-top: 8px;
                    position: static;
                }
            </style>
            <div class="osui-submenu-states">
                <div class="osui-submenu-states__cell">
                    <div class="osui-submenu-states__label">Default (closed)</div>
                    <div data-block="Navigation.Submenu" class="OSBlockWidget" id="${e}-default-block">
                        <div data-container="" class="osui-submenu osui-submenu--is-dropdown" name="${e}-default" id="${e}-default">
                            <div data-container="" class="osui-submenu__header needsclick" id="${e}-default-header" aria-haspopup="true" tabindex="0" aria-controls="${e}-default-items" role="menuitem" default-tabindex-element="" aria-expanded="false">
                                <div class="osui-submenu__header__item" id="${e}-default-menu">Products</div>
                                <div data-container="" class="osui-submenu__header__icon"></div>
                            </div>
                            <div class="osui-submenu__items" id="${e}-default-items">
                                <span class="focus-trap-top wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Analytics</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Automation</a>
                                <span class="focus-trap-bottom wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="osui-submenu-states__cell">
                    <div class="osui-submenu-states__label">Header hovered</div>
                    <div data-block="Navigation.Submenu" class="OSBlockWidget" id="${e}-hover-block">
                        <div data-container="" class="osui-submenu osui-submenu--is-dropdown" name="${e}-hover" id="${e}-hover" data-pseudo="header-hover">
                            <div data-container="" class="osui-submenu__header needsclick" id="${e}-hover-header" aria-haspopup="true" tabindex="0" aria-controls="${e}-hover-items" role="menuitem" default-tabindex-element="" aria-expanded="false">
                                <div class="osui-submenu__header__item" id="${e}-hover-menu">Products</div>
                                <div data-container="" class="osui-submenu__header__icon"></div>
                            </div>
                            <div class="osui-submenu__items" id="${e}-hover-items">
                                <span class="focus-trap-top wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Analytics</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Automation</a>
                                <span class="focus-trap-bottom wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="osui-submenu-states__cell">
                    <div class="osui-submenu-states__label">Active (.active)</div>
                    <div data-block="Navigation.Submenu" class="OSBlockWidget" id="${e}-active-block">
                        <div data-container="" class="osui-submenu osui-submenu--is-dropdown active" name="${e}-active" id="${e}-active">
                            <div data-container="" class="osui-submenu__header needsclick" id="${e}-active-header" aria-haspopup="true" tabindex="0" aria-controls="${e}-active-items" role="menuitem" default-tabindex-element="" aria-expanded="false">
                                <div class="osui-submenu__header__item" id="${e}-active-menu">Products</div>
                                <div data-container="" class="osui-submenu__header__icon"></div>
                            </div>
                            <div class="osui-submenu__items" id="${e}-active-items">
                                <span class="focus-trap-top wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                                <a data-link="" class="active" href="#" tabindex="-1" role="menuitem">Analytics</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Automation</a>
                                <span class="focus-trap-bottom wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="osui-submenu-states__cell">
                    <div class="osui-submenu-states__label">Open (--is-open)</div>
                    <div data-block="Navigation.Submenu" class="OSBlockWidget" id="${e}-open-block">
                        <div data-container="" class="osui-submenu osui-submenu--is-dropdown osui-submenu--is-open" name="${e}-open" id="${e}-open">
                            <div data-container="" class="osui-submenu__header needsclick" id="${e}-open-header" aria-haspopup="true" tabindex="0" aria-controls="${e}-open-items" role="menuitem" default-tabindex-element="" aria-expanded="true">
                                <div class="osui-submenu__header__item" id="${e}-open-menu">Products</div>
                                <div data-container="" class="osui-submenu__header__icon"></div>
                            </div>
                            <div class="osui-submenu__items" id="${e}-open-items">
                                <span class="focus-trap-top wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Analytics</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Automation</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Integrations</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Reports</a>
                                <span class="focus-trap-bottom wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="osui-submenu-states__cell">
                    <div class="osui-submenu-states__label">Active + open</div>
                    <div data-block="Navigation.Submenu" class="OSBlockWidget" id="${e}-active-open-block">
                        <div data-container="" class="osui-submenu osui-submenu--is-dropdown active osui-submenu--is-open" name="${e}-active-open" id="${e}-active-open">
                            <div data-container="" class="osui-submenu__header needsclick" id="${e}-active-open-header" aria-haspopup="true" tabindex="0" aria-controls="${e}-active-open-items" role="menuitem" default-tabindex-element="" aria-expanded="true">
                                <div class="osui-submenu__header__item" id="${e}-active-open-menu">Products</div>
                                <div data-container="" class="osui-submenu__header__icon"></div>
                            </div>
                            <div class="osui-submenu__items" id="${e}-active-open-items">
                                <span class="focus-trap-top wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                                <a data-link="" class="active" href="#" tabindex="-1" role="menuitem">Analytics</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Automation</a>
                                <span class="focus-trap-bottom wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="osui-submenu-states__cell">
                    <div class="osui-submenu-states__label">Item states</div>
                    <div data-block="Navigation.Submenu" class="OSBlockWidget" id="${e}-items-block">
                        <div data-container="" class="osui-submenu osui-submenu--is-dropdown osui-submenu--is-open" name="${e}-items" id="${e}-items">
                            <div data-container="" class="osui-submenu__header needsclick" id="${e}-items-header" aria-haspopup="true" tabindex="0" aria-controls="${e}-items-items" role="menuitem" default-tabindex-element="" aria-expanded="true">
                                <div class="osui-submenu__header__item" id="${e}-items-menu">Products</div>
                                <div data-container="" class="osui-submenu__header__icon"></div>
                            </div>
                            <div class="osui-submenu__items" id="${e}-items-items">
                                <span class="focus-trap-top wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Item — default</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem" data-pseudo="item-hover">Item — hovered</a>
                                <a data-link="" class="active" href="#" tabindex="-1" role="menuitem">Item — selected (.active)</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem" data-pseudo="item-pressed">Item — pressed</a>
                                <a data-link="" class="ThemeGrid_MarginGutter is-disabled" href="#" tabindex="-1" role="menuitem" aria-disabled="true">Item — disabled (.is-disabled)</a>
                                <span class="focus-trap-bottom wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`)}},L=["Playground","BasicUsage","OpenOnHover","CurrentScreen","InPageHeader","States"];var p,_,f;i.parameters={...i.parameters,docs:{...(p=i.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: args => {
    const id = uid('submenu');
    const template = \`
            <div \${osuiRoot(id)} class="osui-submenu" style="width:220px;">
                <div class="osui-submenu__header" id="\${id}-header" type="button">
                    <div class="osui-submenu__header__item" id="b3-b13-Menu">Products</div>
                    <span class="osui-submenu__header__icon"></span>
                </div>
                <div class="osui-submenu__items" id="\${id}-items">
                    <a href="#one">Analytics</a>
                    <a class="active" href="#two">Automation</a>
                    <a href="#three">Integrations</a>
                    <a aria-disabled="true" class="is-disabled" href="#four">Reports</a>
                </div>
            </div>\`;
    return renderPattern(template, (_root, register) => {
      const instance = createAndInit('SubmenuAPI', id, {
        OpenOnHover: args.openOnHover
      }, register);
      // Submenu only wires its click/hover listeners once \`_hasValidChildren()\` can
      // see a built pattern — \`setHtmlElements()\` runs before \`finishBuild()\`, so the
      // check always fails at init. The platform recovers by calling UpdateOnRender on
      // every render; Storybook has to do the same or the panel never opens.
      Patterns().SubmenuAPI.UpdateOnRender(id);
      return instance;
    });
  }
}`,...(f=(_=i.parameters)==null?void 0:_.docs)==null?void 0:f.source}}};var x,g,k;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Default Submenu: the Menu placeholder is the clickable header; the Items placeholder opens below it on click and closes on a click outside or Esc.'
      }
    }
  },
  render: () => renderSubmenuDoc({
    openOnHover: false,
    label: 'Products',
    items: PRODUCT_LINKS
  })
}`,...(k=(g=n.parameters)==null?void 0:g.docs)==null?void 0:k.source}}};var y,$,S;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Open on hover',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Runtime \`OpenOnHover\` config: the panel opens when the pointer enters the header and closes when it leaves. Ignored on touch devices, where the header stays click-to-open.'
      }
    }
  },
  render: () => renderSubmenuDoc({
    openOnHover: true,
    label: 'Solutions',
    items: PRODUCT_LINKS
  })
}`,...(S=($=d.parameters)==null?void 0:$.docs)==null?void 0:S.source}}};var w,O,G;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Current screen',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'When one of the links points to the current screen the platform adds \`.active\` to that link and to the Submenu root, which highlights the header even while the panel is closed.'
      }
    }
  },
  render: () => renderSubmenuDoc({
    openOnHover: false,
    activeItem: 1,
    label: 'Products',
    items: PRODUCT_LINKS
  })
}`,...(G=(O=t.parameters)==null?void 0:O.docs)==null?void 0:G.source}}};var I,P,A;u.parameters={...u.parameters,docs:{...(I=u.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'In page header',
  parameters: {
    controls: {
      disable: true
    },
    pseudo: {
      hover: ['[data-pseudo="header-hover"] .osui-submenu__header']
    }
  },
  render: () => renderStatic(\`
            <style>
                .osui-submenu-header-states {
                    display: flex;
                    flex-direction: column;
                    gap: 32px;
                }
                .osui-submenu-header-states__label {
                    color: var(--color-text-subtle);
                    font-family: monospace;
                    font-size: 0.8125rem;
                    margin-bottom: 8px;
                }
                /* Room for the (absolutely positioned) open dropdown before the next header. */
                .osui-submenu-header-states__cell--open {
                    padding-bottom: 150px;
                }
                /* The real .layout is a min-height:100vh page root; in the gallery each
                   cell only needs its header bar. Layout-only override, no state CSS. */
                .osui-submenu-header-states .layout {
                    min-height: 0;
                }
            </style>
            <div class="osui-submenu-header-states">
                <div class="osui-submenu-header-states__cell">
                    <div class="osui-submenu-header-states__label">Default — closed, not selected</div>
                    <div class="layout layout-top"><div class="main"><header class="header" role="banner">
                        <div class="header-top">
                            <div class="header-content display-flex">
                                <div class="header-navigation OSInline">
                                    <div class="app-menu-links" role="menubar">
                                        <div class="osui-submenu osui-submenu--is-dropdown">
                                            <div class="osui-submenu__header">
                                                <div class="osui-submenu__header__item">Products</div>
                                                <div class="osui-submenu__header__icon"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </header></div></div>
                </div>
                <div class="osui-submenu-header-states__cell">
                    <div class="osui-submenu-header-states__label">Hovered — real :hover forced on the header</div>
                    <div class="layout layout-top"><div class="main"><header class="header" role="banner">
                        <div class="header-top">
                            <div class="header-content display-flex">
                                <div class="header-navigation OSInline">
                                    <div class="app-menu-links" role="menubar">
                                        <div class="osui-submenu osui-submenu--is-dropdown" data-pseudo="header-hover">
                                            <div class="osui-submenu__header">
                                                <div class="osui-submenu__header__item">Products</div>
                                                <div class="osui-submenu__header__icon"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </header></div></div>
                </div>
                <div class="osui-submenu-header-states__cell">
                    <div class="osui-submenu-header-states__label">Selected (.active) — the current screen is under this submenu</div>
                    <div class="layout layout-top"><div class="main"><header class="header" role="banner">
                        <div class="header-top">
                            <div class="header-content display-flex">
                                <div class="header-navigation OSInline">
                                    <div class="app-menu-links" role="menubar">
                                        <div class="osui-submenu osui-submenu--is-dropdown active">
                                            <div class="osui-submenu__header">
                                                <div class="osui-submenu__header__item">Products</div>
                                                <div class="osui-submenu__header__icon"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </header></div></div>
                </div>
                <div class="osui-submenu-header-states__cell osui-submenu-header-states__cell--open">
                    <div class="osui-submenu-header-states__label">Open (--is-open) — dropdown over the page</div>
                    <div class="layout layout-top"><div class="main"><header class="header" role="banner">
                        <div class="header-top">
                            <div class="header-content display-flex">
                                <div class="header-navigation OSInline">
                                    <div class="app-menu-links" role="menubar">
                                        <div class="osui-submenu osui-submenu--is-dropdown osui-submenu--is-open">
                                            <div class="osui-submenu__header">
                                                <div class="osui-submenu__header__item">Products</div>
                                                <div class="osui-submenu__header__icon"></div>
                                            </div>
                                            <div class="osui-submenu__items">
                                                <a data-link="" href="#" tabindex="-1" role="menuitem">Analytics</a>
                                                <a data-link="" href="#" tabindex="-1" role="menuitem">Automation</a>
                                                <a data-link="" href="#" tabindex="-1" role="menuitem">Integrations</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </header></div></div>
                </div>
                <div class="osui-submenu-header-states__cell osui-submenu-header-states__cell--open">
                    <div class="osui-submenu-header-states__label">Selected + open — with the current screen's item marked</div>
                    <div class="layout layout-top"><div class="main"><header class="header" role="banner">
                        <div class="header-top">
                            <div class="header-content display-flex">
                                <div class="header-navigation OSInline">
                                    <div class="app-menu-links" role="menubar">
                                        <div class="osui-submenu osui-submenu--is-dropdown active osui-submenu--is-open">
                                            <div class="osui-submenu__header">
                                                <div class="osui-submenu__header__item">Products</div>
                                                <div class="osui-submenu__header__icon"></div>
                                            </div>
                                            <div class="osui-submenu__items">
                                                <a data-link="" class="active" href="#" tabindex="-1" role="menuitem">Analytics</a>
                                                <a data-link="" href="#" tabindex="-1" role="menuitem">Automation</a>
                                                <a data-link="" href="#" tabindex="-1" role="menuitem">Integrations</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </header></div></div>
                </div>
            </div>\`)
}`,...(A=(P=u.parameters)==null?void 0:P.docs)==null?void 0:A.source}}};var T,M,H;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Submenu States ',
  parameters: {
    controls: {
      disable: true
    },
    pseudo: {
      hover: ['[data-pseudo="header-hover"] .osui-submenu__header', 'a[data-pseudo="item-hover"]'],
      active: ['a[data-pseudo="item-pressed"]']
    }
  },
  render: () => {
    const id = uid('submenu-states');
    return renderStatic(\`
            <style>
                .osui-submenu-states {
                    align -items: flex-start;
                    display: flex;
                    flex-wrap: wrap;
                    gap: 40px 48px;
                }
                .osui-submenu-states__label {
                    color: var(--color-text-subtle);
                    font-family: monospace;
                    font-size: 0.8125rem;
                    margin-bottom: 8px;
                }
                /* Open panels are position:absolute in the component; lay them out
                   in-flow so the gallery cells don't overlap. */
                .osui-submenu-states .osui-submenu--is-open {
                    flex-direction: column;
                }
                .osui-submenu-states .osui-submenu--is-open .osui-submenu__items {
                    margin-top: 8px;
                    position: static;
                }
            </style>
            <div class="osui-submenu-states">
                <div class="osui-submenu-states__cell">
                    <div class="osui-submenu-states__label">Default (closed)</div>
                    <div data-block="Navigation.Submenu" class="OSBlockWidget" id="\${id}-default-block">
                        <div data-container="" class="osui-submenu osui-submenu--is-dropdown" name="\${id}-default" id="\${id}-default">
                            <div data-container="" class="osui-submenu__header needsclick" id="\${id}-default-header" aria-haspopup="true" tabindex="0" aria-controls="\${id}-default-items" role="menuitem" default-tabindex-element="" aria-expanded="false">
                                <div class="osui-submenu__header__item" id="\${id}-default-menu">Products</div>
                                <div data-container="" class="osui-submenu__header__icon"></div>
                            </div>
                            <div class="osui-submenu__items" id="\${id}-default-items">
                                <span class="focus-trap-top wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Analytics</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Automation</a>
                                <span class="focus-trap-bottom wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="osui-submenu-states__cell">
                    <div class="osui-submenu-states__label">Header hovered</div>
                    <div data-block="Navigation.Submenu" class="OSBlockWidget" id="\${id}-hover-block">
                        <div data-container="" class="osui-submenu osui-submenu--is-dropdown" name="\${id}-hover" id="\${id}-hover" data-pseudo="header-hover">
                            <div data-container="" class="osui-submenu__header needsclick" id="\${id}-hover-header" aria-haspopup="true" tabindex="0" aria-controls="\${id}-hover-items" role="menuitem" default-tabindex-element="" aria-expanded="false">
                                <div class="osui-submenu__header__item" id="\${id}-hover-menu">Products</div>
                                <div data-container="" class="osui-submenu__header__icon"></div>
                            </div>
                            <div class="osui-submenu__items" id="\${id}-hover-items">
                                <span class="focus-trap-top wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Analytics</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Automation</a>
                                <span class="focus-trap-bottom wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="osui-submenu-states__cell">
                    <div class="osui-submenu-states__label">Active (.active)</div>
                    <div data-block="Navigation.Submenu" class="OSBlockWidget" id="\${id}-active-block">
                        <div data-container="" class="osui-submenu osui-submenu--is-dropdown active" name="\${id}-active" id="\${id}-active">
                            <div data-container="" class="osui-submenu__header needsclick" id="\${id}-active-header" aria-haspopup="true" tabindex="0" aria-controls="\${id}-active-items" role="menuitem" default-tabindex-element="" aria-expanded="false">
                                <div class="osui-submenu__header__item" id="\${id}-active-menu">Products</div>
                                <div data-container="" class="osui-submenu__header__icon"></div>
                            </div>
                            <div class="osui-submenu__items" id="\${id}-active-items">
                                <span class="focus-trap-top wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                                <a data-link="" class="active" href="#" tabindex="-1" role="menuitem">Analytics</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Automation</a>
                                <span class="focus-trap-bottom wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="osui-submenu-states__cell">
                    <div class="osui-submenu-states__label">Open (--is-open)</div>
                    <div data-block="Navigation.Submenu" class="OSBlockWidget" id="\${id}-open-block">
                        <div data-container="" class="osui-submenu osui-submenu--is-dropdown osui-submenu--is-open" name="\${id}-open" id="\${id}-open">
                            <div data-container="" class="osui-submenu__header needsclick" id="\${id}-open-header" aria-haspopup="true" tabindex="0" aria-controls="\${id}-open-items" role="menuitem" default-tabindex-element="" aria-expanded="true">
                                <div class="osui-submenu__header__item" id="\${id}-open-menu">Products</div>
                                <div data-container="" class="osui-submenu__header__icon"></div>
                            </div>
                            <div class="osui-submenu__items" id="\${id}-open-items">
                                <span class="focus-trap-top wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Analytics</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Automation</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Integrations</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Reports</a>
                                <span class="focus-trap-bottom wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="osui-submenu-states__cell">
                    <div class="osui-submenu-states__label">Active + open</div>
                    <div data-block="Navigation.Submenu" class="OSBlockWidget" id="\${id}-active-open-block">
                        <div data-container="" class="osui-submenu osui-submenu--is-dropdown active osui-submenu--is-open" name="\${id}-active-open" id="\${id}-active-open">
                            <div data-container="" class="osui-submenu__header needsclick" id="\${id}-active-open-header" aria-haspopup="true" tabindex="0" aria-controls="\${id}-active-open-items" role="menuitem" default-tabindex-element="" aria-expanded="true">
                                <div class="osui-submenu__header__item" id="\${id}-active-open-menu">Products</div>
                                <div data-container="" class="osui-submenu__header__icon"></div>
                            </div>
                            <div class="osui-submenu__items" id="\${id}-active-open-items">
                                <span class="focus-trap-top wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                                <a data-link="" class="active" href="#" tabindex="-1" role="menuitem">Analytics</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Automation</a>
                                <span class="focus-trap-bottom wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="osui-submenu-states__cell">
                    <div class="osui-submenu-states__label">Item states</div>
                    <div data-block="Navigation.Submenu" class="OSBlockWidget" id="\${id}-items-block">
                        <div data-container="" class="osui-submenu osui-submenu--is-dropdown osui-submenu--is-open" name="\${id}-items" id="\${id}-items">
                            <div data-container="" class="osui-submenu__header needsclick" id="\${id}-items-header" aria-haspopup="true" tabindex="0" aria-controls="\${id}-items-items" role="menuitem" default-tabindex-element="" aria-expanded="true">
                                <div class="osui-submenu__header__item" id="\${id}-items-menu">Products</div>
                                <div data-container="" class="osui-submenu__header__icon"></div>
                            </div>
                            <div class="osui-submenu__items" id="\${id}-items-items">
                                <span class="focus-trap-top wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem">Item — default</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem" data-pseudo="item-hover">Item — hovered</a>
                                <a data-link="" class="active" href="#" tabindex="-1" role="menuitem">Item — selected (.active)</a>
                                <a data-link="" class="ThemeGrid_MarginGutter" href="#" tabindex="-1" role="menuitem" data-pseudo="item-pressed">Item — pressed</a>
                                <a data-link="" class="ThemeGrid_MarginGutter is-disabled" href="#" tabindex="-1" role="menuitem" aria-disabled="true">Item — disabled (.is-disabled)</a>
                                <span class="focus-trap-bottom wcag-hide-text" tabindex="-1" aria-hidden="true"></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>\`);
  }
}`,...(H=(M=o.parameters)==null?void 0:M.docs)==null?void 0:H.source}}};const E=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:n,CurrentScreen:t,InPageHeader:u,OpenOnHover:d,Playground:i,States:o,__namedExportsOrder:L,default:U},Symbol.toStringTag,{value:"Module"}));export{n as B,t as C,d as O,E as S};
