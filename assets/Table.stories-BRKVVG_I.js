import{b as i}from"./iframe-C-L5kejL.js";import{l as _}from"./showcase-CMObrgjk.js";const P={title:"Patterns/Content/Table",parameters:{docs:{description:{component:"Table — shipped: `table.table` (role=grid) > thead > `tr.table-header` > `th.sortable` (+ `.sortable-icon`); tbody > `tr.table-row` > `td[data-header]`."}}}},h=(e,t,a,o)=>`
    <tr class="table-row ${e?"table-row-selected":""}">
        <td data-header="Name">${t}</td><td data-header="Status">${a}</td><td data-header="Email">${o}</td>
    </tr>`,l={render:()=>i(`
            <table class="table" role="grid" style="width:100%;max-width:560px;">
                <thead>
                    <tr class="table-header">
                        <th class="sortable" tabindex="0">Name<div class="sortable-icon"></div></th>
                        <th class="sortable" tabindex="0">Status<div class="sortable-icon"></div></th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    ${h(!1,"John Doe","Active","john@example.com")}
                    ${h(!1,"Jane Smith","Inactive","jane@example.com")}
                    ${h(!0,"Bob Johnson","Active","bob@example.com")}
                </tbody>
            </table>`)},O="display:flex;justify-content:center;width:100%;",H=(e,t,a,o)=>`
    <tr class="table-row${e.selected?" table-row-selected":""}${e.striped?" table-row-stripping":""}">
        <td data-header="Name">${t}</td><td data-header="Status">${a}</td><td data-header="Email">${o}</td>
    </tr>`;function p({selectedIndex:e=null,striped:t=!1}={}){const a=(T,I,k,M)=>H({selected:e===T,striped:t},I,k,M),o=t?`${a(0,"John Doe","Active","john@example.com")}
            ${a(1,"Jane Smith","Inactive","jane@example.com")}
            ${a(2,"Bob Johnson","Active","bob@example.com")}
            ${a(3,"Alice Brown","Active","alice@example.com")}
            ${a(4,"James Sullivan","Active","james@example.com")}`:`${a(0,"John Doe","Active","john@example.com")}
            ${a(1,"Jane Smith","Inactive","jane@example.com")}
            ${a(2,"Bob Johnson","Active","bob@example.com")}`;return`<div style="${O}"><table class="table" role="grid" style="width:100%;max-width:560px;">
        <thead>
            <tr class="table-header">
                <th class="sortable" tabindex="0">Name<div class="sortable-icon"></div></th>
                <th class="sortable" tabindex="0">Status<div class="sortable-icon"></div></th>
                <th>Email</th>
            </tr>
        </thead>
        <tbody>
            ${o}
        </tbody>
    </table></div>`}const n={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded"},render:()=>i(p())},d={tags:["docs-example"],name:"Selected row",parameters:{layout:"padded"},render:()=>i(p({selectedIndex:2}))},c={tags:["docs-example"],name:"Stripes",parameters:{layout:"padded",docs:{description:{story:"Rows use table-row-stripping so even rows pick up the stripe background."}}},render:()=>i(p({striped:!0}))},m=(e,t)=>`
    <table class="table" role="grid" style="width:360px;">
        <thead><tr class="table-header">${e}</tr></thead>
        <tbody>${t}</tbody>
    </table>`,r=(e,t=!1)=>`<th class="sortable ${t?"sorted":""}" tabindex="0">${e}<div class="sortable-icon"></div></th>`,b=(e,t,a="")=>`<tr class="table-row ${a}"><td data-header="Name">${e}</td><td data-header="Status">${t}</td></tr>`,s={parameters:{controls:{disable:!0}},render:()=>i(_([{label:"table-row-selected",html:m(`${r("Name")}${r("Status")}`,b("John Doe","Active")+b("Jane Smith","Inactive","table-row-selected"))},{label:"table-row-stripping",html:m(`${r("Name")}${r("Status")}`,["John Doe","Jane Smith","Bob Johnson"].map((e,t)=>b(e,t%2?"Inactive":"Active","table-row-stripping")).join(""))},{label:"sortable sorted",html:m(`${r("Name",!0)}${r("Status")}`,b("John Doe","Active"))},{label:"table-cell-secondary",html:m(`${r("Name")}<th>Email</th>`,'<tr class="table-row"><td data-header="Name">John Doe</td><td data-header="Email" class="table-cell-secondary">john@example.com</td></tr>')}]).outerHTML)},L=["Playground","BasicUsage","SelectedRow","Stripes","RowStates"];var u,w,S;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => renderStatic(\`
            <table class="table" role="grid" style="width:100%;max-width:560px;">
                <thead>
                    <tr class="table-header">
                        <th class="sortable" tabindex="0">Name<div class="sortable-icon"></div></th>
                        <th class="sortable" tabindex="0">Status<div class="sortable-icon"></div></th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    \${row(false, 'John Doe', 'Active', 'john@example.com')}
                    \${row(false, 'Jane Smith', 'Inactive', 'jane@example.com')}
                    \${row(true, 'Bob Johnson', 'Active', 'bob@example.com')}
                </tbody>
            </table>\`)
}`,...(S=(w=l.parameters)==null?void 0:w.docs)==null?void 0:S.source}}};var $,v,x;n.parameters={...n.parameters,docs:{...($=n.parameters)==null?void 0:$.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(tableMarkup())
}`,...(x=(v=n.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var g,y,J;d.parameters={...d.parameters,docs:{...(g=d.parameters)==null?void 0:g.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Selected row',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(tableMarkup({
    selectedIndex: 2
  }))
}`,...(J=(y=d.parameters)==null?void 0:y.docs)==null?void 0:J.source}}};var A,j,N;c.parameters={...c.parameters,docs:{...(A=c.parameters)==null?void 0:A.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Stripes',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Rows use table-row-stripping so even rows pick up the stripe background.'
      }
    }
  },
  render: () => renderStatic(tableMarkup({
    striped: true
  }))
}`,...(N=(j=c.parameters)==null?void 0:j.docs)==null?void 0:N.source}}};var f,B,D,E,R;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(labeledBoard([{
    label: 'table-row-selected',
    html: miniTable(\`\${th('Name')}\${th('Status')}\`, miniRow('John Doe', 'Active') + miniRow('Jane Smith', 'Inactive', 'table-row-selected'))
  }, {
    label: 'table-row-stripping',
    html: miniTable(\`\${th('Name')}\${th('Status')}\`, ['John Doe', 'Jane Smith', 'Bob Johnson'].map((name, i) => miniRow(name, i % 2 ? 'Inactive' : 'Active', 'table-row-stripping')).join(''))
  }, {
    label: 'sortable sorted',
    html: miniTable(\`\${th('Name', true)}\${th('Status')}\`, miniRow('John Doe', 'Active'))
  }, {
    label: 'table-cell-secondary',
    html: miniTable(\`\${th('Name')}<th>Email</th>\`, \`<tr class="table-row"><td data-header="Name">John Doe</td><td data-header="Email" class="table-cell-secondary">john@example.com</td></tr>\`)
  }]).outerHTML)
}`,...(D=(B=s.parameters)==null?void 0:B.docs)==null?void 0:D.source},description:{story:"Each row/cell/header state in isolation: `.table-row-selected`,\r\n`.table-row-stripping`, `th.sortable.sorted`, `td.table-cell-secondary`.",...(R=(E=s.parameters)==null?void 0:E.docs)==null?void 0:R.description}}};const C=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:n,Playground:l,RowStates:s,SelectedRow:d,Stripes:c,__namedExportsOrder:L,default:P},Symbol.toStringTag,{value:"Module"}));export{n as B,d as S,C as T,c as a};
