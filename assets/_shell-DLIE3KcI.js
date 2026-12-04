import{r as w}from"./iframe-C-L5kejL.js";import{c}from"./lowcode-DSD-55wB.js";const S=["desktop","tablet","phone"],E=["Visible","Overlay","Expandable"],O={Visible:"aside-visible",Overlay:"aside-overlay",Expandable:"aside-expandable"},V={name:"Device (story)",control:"inline-radio",options:S,description:"Story-only. Sets the `desktop` / `tablet` / `phone` body class the OutSystems UI breakpoints key off, and frames the canvas to a matching width."},H={name:"Menu open (story)",control:"boolean",description:"Story-only. Starts with the side menu open (`menu-visible` on the layout, `is--open` on the menu). Only meaningful where the menu is collapsed: tablet, phone, or the Overlay / Expandable behaviours on desktop."},_={name:"EnableAccessibilityFeatures",control:"boolean",description:"Adds `has-accessible-features` to the layout root (focus states, skip-to-content link, enhanced contrast)."},D={name:"HasFixedHeader",control:"boolean",description:"Adds `fixed-header` to the layout root; the header becomes sticky."},F={name:"MenuBehavior",control:"inline-radio",options:E,description:"`SideMenuBehavior` record → `aside-visible` (always shown on desktop), `aside-overlay` (slides over the content), `aside-expandable` (pushes the content)."},A=["Home","Orders","Customers","Reports","Settings"],C="Northwind",v="MainContentWrapper",M="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#1a5fb4"/><path d="M9 21 16 9l7 12H9z" fill="#fff"/></svg>');function b(){return`
		<div data-block="Common.ApplicationTitle" class="OSBlockWidget">
			<div data-container class="application-name display-flex align-items-center full-height" role="button" tabindex="0" style="cursor: pointer;">
				<img class="app-logo" src="${M}" alt="" style="height: 32px;" />
				<span>${C}</span>
			</div>
		</div>`}function f(e){return`
		<div data-block="Common.MenuIcon" class="OSBlockWidget">
			<div data-container class="menu-icon" aria-label="Toggle the Menu" role="button" tabindex="0" aria-expanded="${e}" style="cursor: pointer;">
				<i class="icon ph-list ph ph-2x" aria-hidden="true"></i>
			</div>
		</div>`}function g(e,a=0){return`
		<div data-block="Common.Menu" class="OSBlockWidget">
			<nav data-advancedhtml class="${c("app-menu-content display-flex",e&&"is--open")}" role="navigation" aria-label="Main navigation" aria-expanded="${e}">
				<div data-container class="header-logo placeholder-empty">${b()}</div>
				<div data-container class="app-menu-links" role="menubar">
					${A.map((t,i)=>`<a class="${c(i===a&&"active")}" href="#" role="menuitem" tabindex="0" onclick="return false">${t}</a>`).join("")}
				</div>
				<div data-container class="app-login-info placeholder-empty">
					<div data-block="Common.UserInfo" class="OSBlockWidget">
						<div data-container class="user-info">
							<a class="OSFillParent" href="#" tabindex="0" onclick="return false"><i class="icon ph-sign-in ph ph-1x" aria-hidden="true"></i><span class="margin-left-s">Login</span></a>
						</div>
					</div>
				</div>
			</nav>
			<div data-container class="app-menu-overlay" role="button" style="cursor: pointer;"></div>
		</div>`}function u(){return`<a class="skip-nav" href="#${v}" aria-label="Skip to Content (Press Enter)">Skip to Content (Press Enter)</a>`}function k(e){return`
		<aside data-advancedhtml role="complementary" class="aside-navigation">
			<div>${g(e)}</div>
		</aside>`}function x(e,a={}){return`
		<header data-advancedhtml role="banner" class="header">
			${a.skipNav?u():""}
			<div data-container class="header-top">
				<div data-container class="header-content display-flex">
					${f(e)}
					${b()}
					<div class="header-navigation OSInline">${a.navigation??""}</div>
				</div>
			</div>
		</header>`}function $(){const e=(a,t)=>`<div class="card" style="flex: 1 1 240px;"><div class="heading5" style="margin-block-end: var(--token-scale-200, 8px);">${a}</div><p style="margin: 0">${t}</p></div>`;return`
		<div class="display-flex" style="flex-wrap: wrap; gap: var(--token-scale-400, 16px);">
			${e("Open orders","128 awaiting fulfilment, 12 flagged for review.")}
			${e("Revenue","Up 4.2% week over week across all regions.")}
			${e("Customers","3 new accounts today, 41 this month.")}
		</div>
		<p style="margin-block: var(--token-scale-600, 24px) 0; max-width: 72ch;">
			The page gutter around this content comes from <code>--osui-layout-gutter</code>: 40px on desktop, 16px on tablet and phone, plus the safe area on the inline sides. Switch the story's Device control to see it change.
		</p>`}function p(e="Dashboard"){return`
		<div data-container class="content">
			<div data-container class="main-content" role="main" id="${v}">
				<div class="content-breadcrumbs placeholder-empty">
					<nav class="breadcrumbs" aria-label="Breadcrumbs">
						<div class="breadcrumbs-content">
							<div class="breadcrumbs-item"><div class="title"><a href="#" onclick="return false">Home</a></div></div>
							<i class="icon ph ph-caret-right" aria-hidden="true"></i>
							<div class="breadcrumbs-item"><div class="title">${e}</div></div>
						</div>
					</nav>
				</div>
				<div data-container class="content-top display-flex align-items-center">
					<div class="content-top-title heading1 placeholder-empty">${e}</div>
					<div class="content-top-actions placeholder-empty"><button type="button" class="btn btn-primary">New order</button></div>
				</div>
				<div class="content-middle">${$()}</div>
			</div>
			<footer data-advancedhtml role="contentinfo" class="content-bottom">
				<div class="footer placeholder-empty">© Northwind Traders · Footer placeholder</div>
			</footer>
		</div>`}function r(e,a,...t){return c(e,...t,a.menuVisible===!0&&"menu-visible",a.enableAccessibilityFeatures&&"has-accessible-features",a.extendedClass)}function P(e){return`
		<div data-container class="${r("layout blank",e)}" style="min-height: 100%;">
			<div data-container class="main">
				<div data-container class="content">
					<div data-container class="main-content" role="main" id="${v}">
						<h1 class="heading1" style="margin-block: 0 var(--token-scale-400, 16px);">Blank layout</h1>
						${$()}
					</div>
				</div>
			</div>
		</div>`}function U(e){const a=e.menuVisible===!0;return`
		<div data-container class="${r("layout layout-top",e,e.hasFixedHeader&&"fixed-header")}" style="min-height: 100%;">
			<div data-container class="main">
				${x(a,{skipNav:!0,navigation:g(a)})}
				${p()}
			</div>
		</div>`}function R(e){const a=e.menuVisible===!0;return`
		<div data-container class="${r("layout layout-side",e,e.hasFixedHeader&&"fixed-header",O[e.menuBehavior])}" style="min-height: 100%;">
			${u()}
			${k(a)}
			<div data-container class="main">
				${x(a)}
				${p()}
			</div>
		</div>`}function W(e){const a=e.menuVisible===!0;return`
		<div data-container class="${r("layout layout-side layout-side-no-header aside-visible",e)}" style="min-height: 100%;">
			${u()}
			${k(a)}
			<div data-container class="main">
				<div data-container id="OnlyInMobileView">${f(a)}</div>
				${p()}
			</div>
		</div>`}const L=["desktop","tablet","phone","portrait","landscape"];function B(e){const a="position: relative; transform: translateZ(0); overflow: auto; background: var(--color-background-body);";return e==="phone"?`${a} width: 390px; height: 780px; max-width: 100%; border: 1px solid var(--color-border);`:e==="tablet"?`${a} width: 834px; height: 900px; max-width: 100%; border: 1px solid var(--color-border);`:`${a} min-height: 720px;`}function q(e,a){const t=w(`<div class="osui-layout-frame" style="${B(a.device)}">${e}</div>`,(i,o)=>{o(()=>y("desktop")),I(i,o)});return y(a.device),t}function y(e){const a=document.body;a.classList.remove(...L),a.classList.add(e,e==="desktop"?"landscape":"portrait")}function I(e,a){const t=e.querySelector(".layout"),i=e.querySelector(".app-menu-content");if(!t||!i)return;const o=Array.from(e.querySelectorAll(".menu-icon")),d=e.querySelector(".app-menu-overlay"),l=n=>{t.classList.toggle("menu-visible",n),i.classList.toggle("is--open",n),i.setAttribute("aria-expanded",String(n)),o.forEach(s=>s.setAttribute("aria-expanded",String(n)))},h=()=>l(!t.classList.contains("menu-visible")),m=n=>{n.key==="Escape"&&t.classList.contains("menu-visible")&&l(!1)};o.forEach(n=>{n.addEventListener("click",h),n.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),h())})}),d==null||d.addEventListener("click",()=>l(!1)),document.addEventListener("keydown",m),a(()=>document.removeEventListener("keydown",m))}export{P as a,F as b,R as c,V as d,_ as e,U as f,D as h,W as l,H as m,q as r};
