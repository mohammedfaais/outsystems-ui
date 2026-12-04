import{b as i}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const m={title:"Widgets/Table",parameters:{docs:{description:{component:"Table Records — the OutSystems platform **widget** (`TableRecords` from\r\n`@outsystems/runtime-widgets-js`) is an iterator bound to `source: IList`,\r\nrendering `headerRow`/`row` placeholder content per record. Mounting it for\r\nreal would require mocking that list + placeholder plumbing, so — same as\r\nList (see Widgets/List) — this is a CSS-only render of the DOM/class\r\ncontract the widget ships from src/scss/03-widgets/_table.scss:\r\n  `table.table[role=grid]` > `thead > tr.table-header > th(.sortable.sorted + .sortable-icon)`;\r\n  `tbody > tr.table-row(.table-row-selected|.table-row-stripping) > td[data-header](.table-cell-secondary)`."}}}},e=(s,l,n)=>`
    <tr class="table-row table-row-stripping">
        <td data-header="Name">${s}</td>
        <td data-header="Status">${l}</td>
        <td data-header="Email" class="table-cell-secondary">${n}</td>
    </tr>`,t={render:()=>i(`
            <table class="table" role="grid" style="width:100%;max-width:560px;">
                <thead>
                    <tr class="table-header">
                        <th class="sortable sorted" tabindex="0">Name<div class="sortable-icon"></div></th>
                        <th class="sortable" tabindex="0">Status<div class="sortable-icon"></div></th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    ${e("John Doe","Active","john@example.com")}
                    ${e("Jane Smith","Inactive","jane@example.com")}
                    ${e("Bob Johnson","Active","bob@example.com")}
                    ${e("Alice Brown","Active","alice@example.com")}
                    ${e("James Sullivan","Active","james@example.com")}
                    ${e("William Cullen","Active","william@example.com")}
                    ${e("Amanda Lawrence","Active","amanda@example.com")}
                </tbody>
            </table>`)},b=["Default"];var a,r,o;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => renderStatic(\`
            <table class="table" role="grid" style="width:100%;max-width:560px;">
                <thead>
                    <tr class="table-header">
                        <th class="sortable sorted" tabindex="0">Name<div class="sortable-icon"></div></th>
                        <th class="sortable" tabindex="0">Status<div class="sortable-icon"></div></th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    \${row('John Doe', 'Active', 'john@example.com')}
                    \${row('Jane Smith', 'Inactive', 'jane@example.com')}
                    \${row('Bob Johnson', 'Active', 'bob@example.com')}
                    \${row('Alice Brown', 'Active', 'alice@example.com')}
                    \${row('James Sullivan', 'Active', 'james@example.com')}
                    \${row('William Cullen', 'Active', 'william@example.com')}
                    \${row('Amanda Lawrence', 'Active', 'amanda@example.com')}
                </tbody>
            </table>\`)
}`,...(o=(r=t.parameters)==null?void 0:r.docs)==null?void 0:o.source}}};export{t as Default,b as __namedExportsOrder,m as default};
