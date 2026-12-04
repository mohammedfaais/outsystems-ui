import{b as D}from"./iframe-C-L5kejL.js";import{e as J,c as P}from"./lowcode-DSD-55wB.js";const K=3,Q=(a,s,t)=>{const r=t/s,e=r===Math.floor(r)?r-1:Math.floor(r),n=Math.trunc(a/s+1),o=e+1,m=K;let i=e;e===4?i=3:e-2>m?i=m:e>3&&(i=e-2);const h=e===3?4:3;let g=e-i;n<=h?g=1:n+1<=e&&(g=n-2);const b=Array.from({length:Math.max(0,i)},(w,f)=>g+f+1);return{totalPages:e,selected:n,lastPage:o,middle:b,showFirst:e>=1,showLast:e>3,showLeadingEllipsis:n>3&&e>=5,showTrailingEllipsis:e>n+1&&e>=5,goToValue:Math.max(1,Math.min(n,o))}},x=(a,s,t)=>`<button data-button="" class="${P("pagination-button",a===s&&"is--active")}" type="button" aria-label="${t}" aria-current="${a===s}"><span data-expression="">${a}</span></button>`,v=a=>`<div data-container="" class="${P("pagination-button is--ellipsis",a,"OSInline")}">...</div>`,y=(a,s,t)=>`<button data-button="" class="pagination-button" type="button" aria-label="go to ${a} page"${t?"":' disabled=""'}><div data-container="" class="pagination-${a} OSInline"><i class="icon ph ph-caret-${s}" aria-hidden="true" data-icon=""></i></div></button>`,Y=a=>{const s=a.selected>1?"go to page 1":"page 1";return`
            <div data-container="" class="display-flex">
                ${a.showFirst?x(1,a.selected,s):""}
                ${a.showLeadingEllipsis?v():""}
                <div data-list="" data-virtualization-disabled="" data-animation-disabled="" class="list list-group" disable-virtualization="True" role="group">${a.middle.map(t=>x(t,a.selected,t===a.selected?`page ${t}`:`go to page ${t}`)).join("")}</div>
                ${a.showTrailingEllipsis?v("hide-on-service-studio"):""}
                ${a.showLast?x(a.lastPage,a.selected,`page ${a.lastPage}, is last page`):""}
            </div>`},Z={title:"Patterns/Navigation/Pagination",tags:["!ui-pending","ui-reviewed"],args:{startIndex:0,maxRecords:10,totalCount:100,showGoToPage:!1,extendedClass:""},argTypes:{startIndex:{name:"StartIndex",control:{type:"number",min:0,step:10},description:"Set the initial index to start pagination (0-based record index)."},maxRecords:{name:"MaxRecords",control:{type:"number",min:1,step:1},description:"Number of records per page."},totalCount:{name:"TotalCount",control:{type:"number",min:0,step:10},description:"Total records of list."},showGoToPage:{name:"ShowGoToPage",control:"boolean",description:"Set to true, to show pagination with an input that allows to jump to a specific page."},extendedClass:J},render:({startIndex:a,maxRecords:s,totalCount:t,showGoToPage:r,extendedClass:e})=>{const n=Math.max(1,s),o=Q(Math.max(0,a),n,Math.max(0,t)),m=Math.min(n+a,t),i=`
            <div data-container="" class="pagination-counter OSInline" role="status" aria-live="polite" aria-atomic="true">
                <span data-expression="" data-testid="Pagination.RecordNumberFrom">${a+1}</span><span data-trans="6c08ff2e-126f-45fe-9737-83cf5de0970f" data-testid="Pagination.To"> to </span><span data-expression="" data-testid="Pagination.RecordNumberTo">${m}</span><span data-trans="f3606a4b-4ae9-4147-bbb5-1f016314d425" data-testid="Pagination.Of.Items"> of </span><span data-expression="" data-testid="Pagination.RecordsNumber">${t}</span><span data-trans="7daeb8e1-4b0e-4831-b7ad-c9895d4f2d60" data-testid="Pagination.Items"> items</span>
            </div>`,h=o.totalPages>0,g=h?y("previous","left",a>0):"",b=h?y("next","right",o.selected<o.totalPages+1):"",w=Y(o),f=`
            <div data-container="" class="pagination-input">
                <label data-label="" class="wcag-hide-text OSFillParent" for="pagination-goto"><span data-expression="">Current page ${o.goToValue} of ${o.lastPage} pages. Insert the page number to go to...</span></label>
                <input data-input="" class="form-control" type="number" value="${o.goToValue}" id="pagination-goto">
                <div data-container="" class="pagination-counter OSInline"><span data-trans="b207f5ee-aead-4d0c-bbbd-2bc9a6361e2c" data-testid="Pagination.Of.Pages">of </span><span data-expression="" data-testid="Pagination.Counter">${o.totalPages+1}</span><span data-trans="04fc28b2-d8a4-409b-847f-ebf28e962f60" data-testid="Pagination.Pages"> pages</span></div>
            </div>`,X=r?f:w,q=t>0?`<div data-container="" class="${P("pagination",e)}" data-maxrecords="${n}" data-selectedpage="${o.selected}" data-totalpages="${o.totalPages}">
                        ${i}
                        <nav data-advancedhtml="" class="pagination-container" aria-label="Pagination">
                            ${g}
                            ${X}
                            ${b}
                        </nav>
                    </div>`:"";return D(`<div data-block="Navigation.Pagination" class="OSBlockWidget">${q}</div>`)}},d={},u={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"<code>StartIndex</code> 0, <code>MaxRecords</code> 10 and <code>TotalCount</code> 100 — the record counter, the first page active, a window of three pages, an ellipsis and the last page."}}},args:{startIndex:0,maxRecords:10,totalCount:100}},c={tags:["docs-example"],name:"Middle page",parameters:{layout:"padded",docs:{description:{story:"<code>StartIndex</code> 40 with 10 records per page selects page 5 — the three-page window slides with it and an ellipsis appears on both sides."}}},args:{startIndex:40}},p={tags:["docs-example"],name:"Go to page input",parameters:{layout:"padded",docs:{description:{story:'<code>ShowGoToPage</code> True swaps the page buttons for a number input followed by an "of N pages" label; the record counter and the arrows stay.'}}},args:{showGoToPage:!0}},l={args:{maxRecords:50,totalCount:14}},aa=["Playground","BasicUsage","MiddlePage","ShowGoToPage","SinglePage"];var S,$,T,M,I;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:"{}",...(T=($=d.parameters)==null?void 0:$.docs)==null?void 0:T.source},description:{story:"First page of 10 — `‹ 1 2 3 4 … 10 ›`.",...(I=(M=d.parameters)==null?void 0:M.docs)==null?void 0:I.description}}};var G,O,C;u.parameters={...u.parameters,docs:{...(G=u.parameters)==null?void 0:G.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>StartIndex</code> 0, <code>MaxRecords</code> 10 and <code>TotalCount</code> 100 — the record counter, the first page active, a window of three pages, an ellipsis and the last page.'
      }
    }
  },
  args: {
    startIndex: 0,
    maxRecords: 10,
    totalCount: 100
  }
}`,...(C=(O=u.parameters)==null?void 0:O.docs)==null?void 0:C.source}}};var R,N,_,B,E;c.parameters={...c.parameters,docs:{...(R=c.parameters)==null?void 0:R.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Middle page',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>StartIndex</code> 40 with 10 records per page selects page 5 — the three-page window slides with it and an ellipsis appears on both sides.'
      }
    }
  },
  args: {
    startIndex: 40
  }
}`,...(_=(N=c.parameters)==null?void 0:N.docs)==null?void 0:_.source},description:{story:"A page in the middle — both ellipses and the sliding window of three pages.",...(E=(B=c.parameters)==null?void 0:B.docs)==null?void 0:E.description}}};var A,L,z,F,j;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Go to page input',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>ShowGoToPage</code> True swaps the page buttons for a number input followed by an "of N pages" label; the record counter and the arrows stay.'
      }
    }
  },
  args: {
    showGoToPage: true
  }
}`,...(z=(L=p.parameters)==null?void 0:L.docs)==null?void 0:z.source},description:{story:'`ShowGoToPage = True` — the page buttons are replaced by `.pagination-input`: a visually\r\nhidden label, the page input (sized to `--osui-pagination-button-size` by\r\n`_pagination.scss`) and the "of N pages" counter, all inside `.pagination-input`.',...(j=(F=p.parameters)==null?void 0:F.docs)==null?void 0:j.description}}};var V,k,U,W,H;l.parameters={...l.parameters,docs:{...(V=l.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    maxRecords: 50,
    totalCount: 14
  }
}`,...(U=(k=l.parameters)==null?void 0:k.docs)==null?void 0:U.source},description:{story:`Everything fits on one page — only the record counter renders, the navigation is empty\r
(the case on a live app with 14 records and MaxRecords = 50).`,...(H=(W=l.parameters)==null?void 0:W.docs)==null?void 0:H.description}}};const oa=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:u,MiddlePage:c,Playground:d,ShowGoToPage:p,SinglePage:l,__namedExportsOrder:aa,default:Z},Symbol.toStringTag,{value:"Module"}));export{u as B,c as M,oa as P,p as S};
