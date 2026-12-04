const l="osui-phone-frame",h=390;const v=[["Order #4821","Shipped · arrives Thursday"],["Order #4817","Processing"],["Order #4790","Delivered 12 March"],["Order #4766","Delivered 2 March"]];function c(e=v){return`
		<div class="list">
			${e.map(([i,s])=>`
			<div class="list-item">
				<div>
					<div class="font-semi-bold">${i}</div>
					<div class="font-size-s text-neutral-7">${s}</div>
				</div>
			</div>`).join("")}
		</div>`}function p(e){const{title:i="Northwind",content:s=c(),footer:t="",overlay:d="",width:a=390,height:n=700}=e??{},o=i?`
			<div class="header">
				<div class="header-top">
					<div class="header-top-content display-flex align-items-center full-height">
						<div class="header-left"><i class="icon ph ph-list" aria-hidden="true" style="font-size: 24px;"></i></div>
						<h1 class="header-title">${i}</h1>
						<div class="header-right"></div>
					</div>
				</div>
			</div>`:"",r=t?`<div class="content-bottom"><div class="footer">${t}</div></div>`:"";return`
		<div class="${l}" style="width: ${a}px; height: ${n}px;">
			<div class="layout layout-native">
				<div class="main">
					${o}
					<div class="content">
						<div class="main-content" role="main">${s}</div>
					</div>
					${r}
				</div>
			</div>
			${d}
		</div>`}export{h as P,c as a,p};
