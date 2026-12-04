import{R as n,u as b,j as r,e as k}from"./blocks-BAaSxbw3.js";import{P as x}from"./PatternCatalogue-3HeLIcPe.js";import"./preload-helper-Dp1pzeXC.js";import"./iframe-C-L5kejL.js";const E=`<!-- HERO -->
<div class="hero">
  <div class="hero-grid">
    <div>
      <span class="eyebrow">The design system behind OutSystems apps</span>
      <h1>Build interfaces that<br /><em>look great from the ground up.</em></h1>
      <p class="lede">70+ UI patterns, a tokenised theme and ready-made screens. Drag them from the ODC Studio toolbox, set the properties, bind your data. One system for Reactive Web and Native Mobile.</p>
      <div class="hero-cta">
        <a class="w-btn w-btn-primary" href="https://www.outsystems.com/forge/component-overview/15931/outsystems-ui-odc" target="_blank" rel="noopener">Get started in ODC Studio</a>
        <a class="w-btn w-btn-ghost" href="?path=/docs/component-library--docs">Browse patterns</a>
      </div>
      <div class="hero-meta">
        <div><b>56</b>patterns</div>
        <div><b>24</b>screen templates</div>
        <div><b>600+</b>design tokens</div>
      </div>
    </div>
  </div>
</div>
`,C=`
  <!-- VALUE — Consistent by default -->
  <div class="sec">
    <div class="sec-head">
      <div class="sec-kicker">Why it exists</div>
      <h2>Consistent by default</h2>
      <p>Every pattern ships behaviour, styling and accessibility together, so the screen you assemble in OutSystems is consistent, responsive and accessible before you style a single thing.</p>
    </div>
    <div class="grid-4">
      <div class="w-card">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></div>
        <h3>One framework</h3>
        <p>The same library powers Reactive Web and Native Mobile. No parallel component sets to keep in sync.</p>
      </div>
      <div class="w-card">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
        <h3>Integrated, not bolted on</h3>
        <p>Patterns appear in the ODC Studio toolbox. Drag, bind data, ship. No wiring, no build step.</p>
      </div>
      <div class="w-card">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg></div>
        <h3>Responsive by default</h3>
        <p>Layouts and patterns adapt across breakpoints, which are themselves configurable per device.</p>
      </div>
      <div class="w-card">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18"/></svg></div>
        <h3>Yours to extend</h3>
        <p>Change the theme's tokens and every pattern follows. Need to go further? Each one exposes a documented CSS API.</p>
      </div>
    </div>
  </div>

  <!-- PIECES — How it fits together -->
  <div class="sec">
    <div class="sec-head">
      <div class="sec-kicker">How it fits together</div>
      <h2>Four pieces, in the order you'll meet them</h2>
      <p>From an empty workspace to a themed, data-bound app. Each step hands off to the next.</p>
    </div>
    <div class="pieces">
      <div class="piece"><span class="k">Step 1</span><b>App templates</b><span>Two starting points, optimised per device and adaptive from the first screen.</span></div>
      <div class="piece"><span class="k">Step 2</span><b>Screen templates</b><span>Whole screens with layout, logic and sample data. Swap in your entities.</span></div>
      <div class="piece"><span class="k">Step 3</span><b>Patterns</b><span>The building blocks. Configure properties, bind data and actions.</span></div>
      <div class="piece"><span class="k">Step 4</span><b>Theme &amp; tokens</b><span>Change tokens once; colour, type and spacing follow everywhere.</span></div>
    </div>
  </div>
`,S=`
  <!-- DESIGN SYSTEM -->
  <div class="sec" id="design-system">
    <div class="sec-head">
      <div class="sec-kicker">Design system</div>
      <h2>The layer everything else is built on</h2>
      <p>Tokens are the contract: patterns consume them, themes override them, dark mode is a re-mapping rather than a second stylesheet.</p>
    </div>
    <div class="grid-3">
      <div class="w-card">
        <h3>Colour</h3>
        <p>Primitive ramps resolve into semantic roles: primary, success, warning, danger, info.</p>
        <div class="swatches">
          <div class="sw" style="background:#e6f7fa"></div><div class="sw" style="background:#cceef3"></div>
          <div class="sw" style="background:#d0d7fa"></div><div class="sw" style="background:#8dd4e0"></div>
          <div class="sw" style="background:#94a5f4"></div><div class="sw" style="background:#0095ab"></div>
          <div class="sw" style="background:#00a2bb"></div><div class="sw" style="background:#0d4ec9"></div>
          <div class="sw" style="background:#007a8f"></div>
        </div>
      </div>
      <div class="w-card">
        <h3>Typography</h3>
        <p>One family, a fixed scale, weights that carry hierarchy without extra rules.</p>
        <div style="margin-top:8px">
          <div class="type-row"><span class="lbl">Display</span><span style="font-size:24px;font-weight:800;letter-spacing:-.02em">Aa</span></div>
          <div class="type-row"><span class="lbl">Heading</span><span style="font-size:18px;font-weight:650">Aa</span></div>
          <div class="type-row"><span class="lbl">Body</span><span style="font-size:15px">Aa</span></div>
          <div class="type-row"><span class="lbl">Caption</span><span style="font-size:12px;color:var(--w-ink-3)">Aa</span></div>
        </div>
      </div>
      <a class="w-card" href="?path=/docs/design-system-css-architecture--docs">
        <h3>Tokens</h3>
        <p>Change one in the theme editor and every pattern that uses it follows.</p>
        <div style="margin-top:8px" class="mono">
          <div class="tok"><span>--token-semantics-primary-700</span><span>#00a2bb</span></div>
          <div class="tok"><span>--token-border-radius-300</span><span>12px</span></div>
          <div class="tok"><span>--token-scale-400</span><span>16px</span></div>
          <div class="tok"><span>--osui-card-padding</span><span>inherits</span></div>
        </div>
        <div class="arrow">CSS architecture →</div>
      </a>
    </div>
  </div>

  <!-- RESOURCES -->
  <div class="sec" id="resources">
    <div class="sec-head">
      <div class="sec-kicker">Resources</div>
      <h2>For the rest of the workflow</h2>
      <p>Design files, plugins and a reference sheet, so design and delivery stay on the same system.</p>
    </div>
    <div class="grid-3">
      <a class="w-card" href="https://www.figma.com/community/file/1700209434010403595/outsystems-ui-v3-0-0" target="_blank" rel="noopener">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v13m0 0-4-4m4 4 4-4M4 19h16"/></svg></div>
        <h3>Figma kit</h3>
        <p>The OutSystems UI v3.0.0 kit: styles, patterns, widgets and layouts, mirroring the token layer.</p>
        <div class="arrow">Open in Figma →</div>
      </a>
      <a class="w-card" href="?path=/docs/design-system-css-architecture--docs">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h10M4 17h7"/></svg></div>
        <h3>CSS architecture</h3>
        <p>How tokens, the theme layer and the <code>--osui-*</code> component API fit together.</p>
        <div class="arrow">Open docs →</div>
      </a>
      <a class="w-card" href="https://success.outsystems.com/Documentation/11/Developing_an_Application/Design_UI/Patterns" target="_blank" rel="noopener">
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20a8 8 0 1 0-8-8v8h8Z"/></svg></div>
        <h3>Docs &amp; training</h3>
        <p>Technical documentation and guided courses, plus the community for everything neither one answers.</p>
        <div class="arrow">Go to docs →</div>
      </a>
    </div>
  </div>

  <!-- CTA -->
  <div class="cta">
    <div>
      <h2>Start with the pattern you need</h2>
      <p>Find it in the sidebar, see it running with every property and state, then drag it into your screen in ODC Studio.</p>
    </div>
    <div class="acts">
      <a class="w-btn w-btn-white" href="https://www.outsystems.com/forge/component-overview/15931/outsystems-ui-odc" target="_blank" rel="noopener">Get started</a>
    </div>
  </div>
`;function M(e){n.useEffect(()=>{const o=e.current,s=o==null?void 0:o.querySelector(".hero");if(!s||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const t={x:50,y:35},p=.55,v=.1,a={...t},i={...t};let d=null;const h=()=>{a.x+=(i.x-a.x)*v,a.y+=(i.y-a.y)*v,s.style.setProperty("--mx",`${a.x.toFixed(2)}%`),s.style.setProperty("--my",`${a.y.toFixed(2)}%`),d=Math.abs(i.x-a.x)<.05&&Math.abs(i.y-a.y)<.05?null:requestAnimationFrame(h)},m=()=>{d===null&&(d=requestAnimationFrame(h))},u=l=>{const c=s.getBoundingClientRect(),w=(l.clientX-c.left)/c.width*100,f=(l.clientY-c.top)/c.height*100;i.x=t.x+(w-t.x)*p,i.y=t.y+(f-t.y)*p,m()},y=()=>{i.x=t.x,i.y=t.y,m()};return s.addEventListener("pointermove",u),s.addEventListener("pointerleave",y),()=>{s.removeEventListener("pointermove",u),s.removeEventListener("pointerleave",y),d!==null&&cancelAnimationFrame(d)}},[e])}function O(){const e=n.useRef(null);return M(e),n.createElement("div",{ref:e,className:"osui-welcome sb-unstyled"},n.createElement("div",{dangerouslySetInnerHTML:{__html:E}}),n.createElement("div",{className:"welcome-body"},n.createElement("div",{dangerouslySetInnerHTML:{__html:C}}),n.createElement(x,null),n.createElement("div",{dangerouslySetInnerHTML:{__html:S}})))}function g(e){return r.jsxs(r.Fragment,{children:[r.jsx(k,{title:"Welcome",tags:["!ui-pending"],parameters:{options:{showPanel:!1},layout:"fullscreen"}}),`
`,r.jsx(O,{})]})}function L(e={}){const{wrapper:o}={...b(),...e.components};return o?r.jsx(o,{...e,children:r.jsx(g,{...e})}):g()}export{L as default};
