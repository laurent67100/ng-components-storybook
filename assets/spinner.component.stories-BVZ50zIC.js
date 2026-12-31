import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{n as r,t as i}from"./preview-CdbOqF7X.js";import{n as a,t as o}from"./spinner.component-DfgCWVBy.js";var s,c,l,u,d,f;function init_spinner_component_stories(){return(init_spinner_component_stories=e((()=>{n(),i(),a(),t(),{expect:s}=__STORYBOOK_MODULE_TEST__,c=r.meta({title:`Display/Spinner`,component:o,tags:[`autodocs`],parameters:{example:{}},args:{size:`1.5rem`,label:`Loading`},argTypes:{size:{control:`text`},label:{control:`text`}},render:e=>({props:e,template:`<lv-spinner [size]="size" [label]="label" />`})}),l=c.story(),u=c.story({parameters:{controls:{include:[`label`]}},render:e=>({props:e,template:`
      <div class="sizes">
        <lv-spinner size="1rem" [label]="label" />
        <lv-spinner size="1.5rem" [label]="label" />
        <lv-spinner size="2.5rem" [label]="label" />
        <lv-spinner size="4rem" [label]="label" />
      </div>
    `,styles:[`
        .sizes {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 1.5rem;
        }
      `]}),play:async({canvas:e})=>{let t=e.getAllByRole(`status`).map(e=>e.offsetWidth);await s(t).toHaveLength(4),await s(new Set(t).size).toBe(4),await s(t).toEqual([...t].sort((e,t)=>e-t))}}),d=c.story({args:{label:`Loading your photos`},play:async({canvas:e})=>{await s(e.getByRole(`status`,{name:`Loading your photos`})).toBeVisible()}}),f=[`Default`,`Sizes`,`CustomLabel`],l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story()`,...l.input.parameters?.docs?.source}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { include: ['label'] } },
  render: (args) => ({
    props: args,
    template: \`
      <div class="sizes">
        <lv-spinner size="1rem" [label]="label" />
        <lv-spinner size="1.5rem" [label]="label" />
        <lv-spinner size="2.5rem" [label]="label" />
        <lv-spinner size="4rem" [label]="label" />
      </div>
    \`,
    styles: [
      \`
        .sizes {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 1.5rem;
        }
      \`,
    ],
  }),
  play: async ({ canvas }) => {
    // The layout width: the bounding box of a turning square changes all the time.
    const widths = canvas.getAllByRole('status').map((spinner) => spinner.offsetWidth);
    await expect(widths).toHaveLength(4);
    await expect(new Set(widths).size).toBe(4);
    await expect(widths).toEqual([...widths].sort((a, b) => a - b));
  },
})`,...u.input.parameters?.docs?.source},description:{story:"`size` takes any CSS length.",...u.input.parameters?.docs?.description}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { label: 'Loading your photos' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status', { name: 'Loading your photos' })).toBeVisible();
  },
})`,...d.input.parameters?.docs?.source},description:{story:`Screen readers announce the label, which isn't shown: say what is loading.`,...d.input.parameters?.docs?.description}}}})))()}init_spinner_component_stories();export{d as CustomLabel,l as Default,u as Sizes,f as __namedExportsOrder};