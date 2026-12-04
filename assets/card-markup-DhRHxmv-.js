import{c as i,l as v,b as p}from"./lowcode-DSD-55wB.js";function c(a,d=a,e=""){const s=e?` ${e}`:"";return`<i class="fa fa-${a} osui-demo-icon osui-demo-icon--fa${s}" aria-hidden="true"></i><i class="ph ph-${d} osui-demo-icon osui-demo-icon--ph${s}" aria-hidden="true"></i>`}const r="/outsystems-ui/assets/card-background-concert.jpg",t="display:flex;justify-content:center;width:100%;",m="/outsystems-ui/assets/card-sectioned-loft.jpg",u="/outsystems-ui/assets/card-sectioned-profile.jpg",_="/outsystems-ui/assets/card-sectioned-travel.jpg",g="/outsystems-ui/assets/card-sectioned-author.jpg";function h(a=r,d=""){return`<div class="card-background-image"><img src="${a}" alt="${d}" /></div>`}function b(a){return`<div class="card-background-image"><div class="${i(`background-${a}`)}" style="width:100%;height:100%;"></div></div>`}function o(a="primary"){return`<div class="${i("card-background-color",a&&`background-${a}`)}"></div>`}function $(a=!0,d=""){return`<div style="${t}"><div class="${i("card",!a&&"padding-none",d)}" style="max-width:320px;width:100%;">A simple card surface with border, radius, and padding.</div></div>`}function x({usePadding:a=!0,isVertical:d=!0,imagePadding:e=!1,extendedClass:s=""}={}){const n=`<div class="${i("tag","tag-small","border-radius-rounded",p("green",!0),v("green"),"OSInline")}">Active</div>`,l=`max-width:${d?360:560}px;width:100%;`;return`<div style="${t}"><div class="${i("card","card-sectioned",d?"flex-direction-column":"flex-direction-row",!a&&"padding-none","card-sectioned-demo-property",s)}" style="${l}">
		<div class="${i("card-image",!e&&"padding-none")}">
			<img src="${m}" alt="Karra Loft living room" />
			<div class="card-sectioned-demo-property__status">${n}</div>
		</div>
		<div class="card-sectioned-top flex-direction-column">
			<div class="card-sectioned-demo-property__header">
				<div>
					<div class="card-title">Karra Loft</div>
					<div class="card-sectioned-demo-property__location">Canada, Vancouver</div>
				</div>
				<div class="card-sectioned-demo-property__price">
					<span class="card-sectioned-demo-property__price-label">Property price</span>
					<span class="card-sectioned-demo-property__price-value">$300,00</span>
				</div>
			</div>
			<div class="card-content">
				<div class="separator separator-horizontal card-sectioned-demo-property__divider" role="presentation"></div>
				<div class="card-sectioned-demo-property__stats" role="list">
					<span class="card-sectioned-demo-property__stat" role="listitem">${c("bed")}<span>3</span></span>
					<span class="card-sectioned-demo-property__stat" role="listitem">${c("bath","bathtub")}<span>2</span></span>
					<span class="card-sectioned-demo-property__stat" role="listitem">${c("square","bounding-box")}<span>325</span></span>
					<span class="card-sectioned-demo-property__stat" role="listitem">${c("car")}<span>1</span></span>
				</div>
			</div>
		</div>
	</div></div>`}function f(a=""){return`<div style="${t}"><div class="${i("card","card-sectioned","flex-direction-column","card-sectioned-demo-profile",a)}" style="max-width:320px;width:100%;">
		<div class="card-image">
			<img src="${u}" alt="Maya Chen" />
		</div>
		<div class="card-sectioned-top flex-direction-column">
			<div class="card-title">Maya Chen</div>
			<div class="card-content">Product Designer who focuses on simplicity &amp; usability.</div>
			<div class="card-bottom">
				<div class="card-sectioned-demo-profile__meta" role="list">
					<span class="card-sectioned-demo-profile__stat" role="listitem">${c("user")}<span>312</span></span>
					<span class="card-sectioned-demo-profile__stat" role="listitem">${c("images","images")}<span>48</span></span>
				</div>
				<button data-button class="btn btn-small" type="button"><span>Follow</span></button>
			</div>
		</div>
	</div></div>`}function k(a=""){const d="max-width:560px;width:100%;",e=`<div class="avatar avatar-small border-radius-circle" role="img" aria-label="Alex Rivera"><img src="${g}" alt="Alex Rivera" /></div>`;return`<div style="${t}"><div class="${i("card","card-sectioned","flex-direction-row","card-sectioned-demo-article",a)}" style="${d}">
		<div class="card-image padding-none">
			<img src="${_}" alt="Mountain lake landscape" />
		</div>
		<div class="card-sectioned-top flex-direction-column">
			<div class="card-title">Five places worth the detour this summer</div>
			<div class="card-content">
				<div class="separator separator-horizontal" role="presentation"></div>
			</div>
			<div class="card-bottom">
				<div class="card-sectioned-demo-article__author">
					${e}
					<div class="card-sectioned-demo-article__author-text">
						<span class="card-sectioned-demo-article__author-name">Alex Rivera</span>
						<span class="card-sectioned-demo-article__author-date">21 Feb 2023</span>
					</div>
				</div>
				<span class="card-sectioned-demo-article__category">Travel</span>
			</div>
		</div>
	</div></div>`}function w(a="red",d=200,e="",s=r){return`<div style="${t}"><div class="${i("card-background",e)}" style="max-width:320px;width:100%;min-height:${d}px;">
		<div class="card-background-content"><div style="text-align:center;"><span class="heading2 text-neutral-0">Summer Nights Live</span><p class="text-neutral-0 margin-top-s">12 Jul · Altice Arena</p></div></div>
		${h(s,"Crowd at an outdoor concert with stage lights")}
		${o(a)}
	</div></div>`}function M(a="primary",d="",e="indigo"){return`<div style="${t}"><div class="${i("card-background","card-background-demo-metrics",d)}" style="max-width:320px;width:100%;">
		<div class="card-background-content top-left">
			<div class="card-background-demo-metrics__stack text-neutral-0">
				<div class="heading5 text-neutral-0 card-background-demo-metrics__title">Total Sales</div>
				<p class="text-neutral-0 card-background-demo-metrics__subtitle">Increase compared to 6 months earlier.</p>
				<div class="font-size-display text-neutral-0 card-background-demo-metrics__value">460K</div>
				<div class="card-background-demo-metrics__trend text-neutral-0">
					<i class="icon ph ph-trend-up" aria-hidden="true"></i>
					<span>+91%</span>
					<span>+$201.687</span>
				</div>
			</div>
		</div>
		${b(e)}
		${o(a)}
	</div></div>`}function C(a=""){return`<div style="${t}"><div class="${i("card","card-demo-composition",a)}" style="max-width:400px;width:100%;">
		<div class="card-demo-composition__header">
			<div>
				<div class="card-demo-composition__title">Invoice</div>
				<div class="card-demo-composition__subtitle">Max Mustermann</div>
			</div>
			<button data-button class="btn btn-small card-demo-composition__icon-btn" type="button" aria-label="Add item">
				<i class="icon ph ph-plus" aria-hidden="true"></i>
			</button>
		</div>
		<div class="card-demo-composition__item">
			<div class="card-demo-composition__item-body">
				<div class="card-demo-composition__item-title">Server Installation</div>
				<div class="card-demo-composition__item-meta">Quantity 1, Unit Price 100.00$</div>
			</div>
			<div class="card-demo-composition__item-price">100.00 €</div>
		</div>
		<div class="card-demo-composition__divider" role="separator" aria-hidden="true"></div>
		<div class="card-demo-composition__row">
			<span class="card-demo-composition__label">Subtotal</span>
			<span>1 450.00 €</span>
		</div>
		<div class="card-demo-composition__row">
			<span class="card-demo-composition__label">Invoice Date</span>
			<span>11:41 PM, Feb 24</span>
		</div>
		<button data-button class="btn card-demo-composition__action" type="button"><span>+ Add Shipping</span></button>
	</div></div>`}function S(a=""){return`<div style="${t}"><div class="${i("card","card-detail",a)}" style="max-width:400px;width:100%;">
		<div class="card-detail-left"><div class="avatar avatar-medium border-radius-circle background-indigo" role="img" aria-label="user initials, JD"><span class="OSFillParent">JD</span></div></div>
		<div class="card-detail-center">
			<div class="card-detail-title">Jane Doe</div>
			<div class="card-detail-text">Product designer · Design</div>
		</div>
		<div class="card-detail-right"><div class="tag tag-small border-radius-rounded background-green-lightest OSInline">Active</div></div>
	</div></div>`}function I(a=""){return`<div style="${t}"><div class="${i("card","card-detail","card-detail-demo-metric",a)}" style="max-width:400px;width:100%;">
		<div class="card-detail-left">
			<div class="card-detail-demo-metric__icon background-violet-lightest" aria-hidden="true">
				<i class="icon ph ph-ticket text-violet-darker"></i>
			</div>
		</div>
		<div class="card-detail-center">
			<div class="card-detail-title">Tickets sold</div>
			<div class="card-detail-text">Summer Nights Live</div>
		</div>
		<div class="card-detail-right">
			<div class="card-detail-demo-metric__meta">
				<span class="card-detail-demo-metric__value">1,240</span>
			</div>
		</div>
	</div></div>`}export{M as a,$ as b,C as c,S as d,k as e,f,w as i,I as m,x as p};
