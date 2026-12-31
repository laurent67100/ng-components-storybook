import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,k as i,n as a,t as o}from"./preview-CdbOqF7X.js";import{n as s,t as c}from"./file-size.pipe-BonAewRK.js";var l,u,d,f,p,m,h;function init_file_size_pipe_stories(){return(init_file_size_pipe_stories=e((()=>{n(),r(),o(),s(),t(),{expect:l}=__STORYBOOK_MODULE_TEST__,u=[{input:`0`,bytes:0,output:`0 B`},{input:`532`,bytes:532,output:`532 B`},{input:`1536`,bytes:1536,output:`1.5 KB`},{input:`4404019`,bytes:4404019,output:`4.2 MB`},{input:`2684354560`,bytes:0xa0000000,output:`2.5 GB`},{input:`1319413953331`,bytes:0x13333333333,output:`1.2 TB`},{input:`null`,bytes:null,output:``},{input:`undefined`,bytes:void 0,output:``},{input:`-1`,bytes:-1,output:``},{input:`NaN`,bytes:NaN,output:``}],d=a.type().meta({title:`Display/File size pipe`,tags:[`autodocs`],decorators:[i({imports:[c]})],parameters:{docs:{description:{component:"`lvFileSize` formats a byte count as a readable size, such as `1.5 KB`, in steps of 1024."}},example:{}},args:{bytes:4404019,fractionDigits:1},argTypes:{bytes:{control:`number`,description:`Number of bytes.`},fractionDigits:{control:{type:`number`,min:0,max:5},description:`Digits after the decimal point, from kilobytes up.`,table:{defaultValue:{summary:`1`}}}},render:e=>({props:e,template:`
      <p class="size">
        {{ bytes | lvFileSize: fractionDigits }}
      </p>
    `,styles:[`
        .size {
          margin: 0;
          font-family: var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
          color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
        }
      `]})}),f=d.story(),p=d.story({args:{fractionDigits:0}}),m=d.story({parameters:{controls:{disable:!0}},render:()=>({props:{samples:u},template:`
      <table class="samples">
        <thead>
          <tr><th scope="col">Bytes</th><th scope="col">Shown as</th></tr>
        </thead>
        <tbody>
          @for (sample of samples; track sample.input) {
            <tr>
              <th scope="row">{{ sample.input }}</th>
              <td>
                @if (sample.bytes | lvFileSize; as size) {
                  {{ size }}
                } @else {
                  <em>empty</em>
                }
              </td>
            </tr>
          }
        </tbody>
      </table>
    `,styles:[`
        .samples {
          border-collapse: collapse;
          font-family: var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
          font-size: 0.875rem;
          font-variant-numeric: tabular-nums;
          color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
        }
        .samples th,
        .samples td {
          padding: 0.5rem 1rem;
          border-bottom: 1px solid var(--lv-border, light-dark(#d4d5d8, #44474e));
          text-align: right;
        }
        .samples tbody th {
          font-weight: 400;
        }
        .samples thead th,
        .samples em {
          color: var(--lv-text-muted, light-dark(#5a5c62, #b0b2b8));
        }
      `]}),play:async({canvas:e})=>{for(let{input:t,output:n}of u){let r=e.getByRole(`rowheader`,{name:t}).nextElementSibling;await l(r).toHaveTextContent(RegExp(`^${n||`empty`}$`))}}}),h=[`Default`,`NoDecimals`,`Samples`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story()`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({ args: { fractionDigits: 0 } })`,...p.input.parameters?.docs?.source},description:{story:"`lvFileSize: 0` for whole numbers. Bytes never have decimals.",...p.input.parameters?.docs?.description}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true } },
  render: () => ({
    props: { samples: SAMPLES },
    template: \`
      <table class="samples">
        <thead>
          <tr><th scope="col">Bytes</th><th scope="col">Shown as</th></tr>
        </thead>
        <tbody>
          @for (sample of samples; track sample.input) {
            <tr>
              <th scope="row">{{ sample.input }}</th>
              <td>
                @if (sample.bytes | lvFileSize; as size) {
                  {{ size }}
                } @else {
                  <em>empty</em>
                }
              </td>
            </tr>
          }
        </tbody>
      </table>
    \`,
    styles: [
      \`
        .samples {
          border-collapse: collapse;
          font-family: var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
          font-size: 0.875rem;
          font-variant-numeric: tabular-nums;
          color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
        }
        .samples th,
        .samples td {
          padding: 0.5rem 1rem;
          border-bottom: 1px solid var(--lv-border, light-dark(#d4d5d8, #44474e));
          text-align: right;
        }
        .samples tbody th {
          font-weight: 400;
        }
        .samples thead th,
        .samples em {
          color: var(--lv-text-muted, light-dark(#5a5c62, #b0b2b8));
        }
      \`,
    ],
  }),
  play: async ({ canvas }) => {
    for (const { input, output } of SAMPLES) {
      const cell = canvas.getByRole('rowheader', { name: input }).nextElementSibling;
      await expect(cell).toHaveTextContent(new RegExp(\`^\${output || 'empty'}$\`));
    }
  },
})`,...m.input.parameters?.docs?.source},description:{story:`From bytes to terabytes, in steps of 1024. No value, or an invalid one, gives an empty text.`,...m.input.parameters?.docs?.description}}}})))()}init_file_size_pipe_stories();export{f as Default,p as NoDecimals,m as Samples,h as __namedExportsOrder};