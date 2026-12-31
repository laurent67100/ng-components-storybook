import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{D as r,E as i,n as a,t as o}from"./preview-CdbOqF7X.js";import{n as s,t as c}from"./photo-card.component-CfR6yg1f.js";import{a as l,n as u,r as d,t as f}from"./photo-loader-C7tFd2Up.js";var p,m,h,g,_,v,y,b,x,S,C;function init_photo_card_component_stories(){return(init_photo_card_component_stories=e((()=>{n(),i(),d(),o(),s(),t(),{expect:p,waitFor:m}=__STORYBOOK_MODULE_TEST__,h=a.meta({title:`Display/Photo card`,component:c,tags:[`autodocs`],decorators:[r({providers:[l()]})],parameters:{example:{above:f}},args:{src:`lake`,alt:`Sun setting over a violet lake`,caption:`Evening lake`,meta:`4.2 MB`,aspectRatio:`1 / 1`,sizes:`18rem`,priority:!1},argTypes:{src:{control:`select`,options:u},alt:{control:`text`},caption:{control:`text`},meta:{control:`text`},aspectRatio:{control:`text`},sizes:{control:`text`},priority:{control:`boolean`}},render:({sizes:e,priority:t,...n})=>({props:n,template:`
      <lv-photo-card
        class="card"
        [src]="src"
        [alt]="alt"
        [caption]="caption"
        [meta]="meta"
        [aspectRatio]="aspectRatio"
        sizes="${e}"
        [priority]="${t}"
      />
    `,styles:[`
        .card {
          max-width: 18rem;
        }
      `]})}),g=h.story({play:async({canvas:e})=>{let t=e.getByRole(`img`,{name:/violet lake/});await m(()=>p(t.naturalWidth).toBeGreaterThan(0),{timeout:5e3}),await p(new URL(t.currentSrc).origin).toBe(location.origin)}}),_=h.story({args:{meta:``}}),v=h.story({args:{caption:``}}),y=h.story({args:{caption:``,meta:``}}),b=h.story({args:{src:`aurora`,alt:`Green northern lights above dark mountains`,caption:`Northern lights over the mountains, seen from the edge of the forest at midnight`}}),x=h.story({args:{src:`dunes`,alt:`Orange dunes under a low sun`,caption:`Dunes`,priority:!0},play:async({canvas:e})=>{let t=e.getByRole(`img`,{name:/dunes/});await p(t).toHaveAttribute(`loading`,`eager`),await p(t).toHaveAttribute(`fetchpriority`,`high`)}}),S=h.story({parameters:{controls:{include:[`src`,`alt`]}},args:{src:`islands`,alt:`Pink sunset behind a group of islands`},render:e=>({props:e,template:`
      <div class="ratios">
        <lv-photo-card [src]="src" [alt]="alt" caption="1 / 1" aspectRatio="1 / 1" sizes="11rem" />
        <lv-photo-card [src]="src" [alt]="alt" caption="4 / 3" aspectRatio="4 / 3" sizes="11rem" />
        <lv-photo-card [src]="src" [alt]="alt" caption="16 / 9" aspectRatio="16 / 9" sizes="11rem" />
        <lv-photo-card [src]="src" [alt]="alt" caption="2 / 3" aspectRatio="2 / 3" sizes="11rem" />
      </div>
    `,styles:[`
        .ratios {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
          gap: 1rem;
          align-items: start;
          max-width: 46rem;
        }
      `]})}),C=[`CaptionAndMeta`,`CaptionOnly`,`MetaOnly`,`PhotoOnly`,`LongCaption`,`Priority`,`AspectRatios`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const image = canvas.getByRole<HTMLImageElement>('img', { name: /violet lake/ });
    await waitFor(() => expect(image.naturalWidth).toBeGreaterThan(0), { timeout: 5000 });
    // Served with the Storybook, never fetched from elsewhere.
    await expect(new URL(image.currentSrc).origin).toBe(location.origin);
  },
})`,...g.input.parameters?.docs?.source},description:{story:"These stories provide a stub image loader, which turns the photo id in `src` into a drawing that\nis part of this site. Your app provides its own `IMAGE_LOADER`.",...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({ args: { meta: '' } })`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({ args: { caption: '' } })`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({ args: { caption: '', meta: '' } })`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    src: 'aurora',
    alt: 'Green northern lights above dark mountains',
    caption: 'Northern lights over the mountains, seen from the edge of the forest at midnight',
  },
})`,...b.input.parameters?.docs?.source},description:{story:`A long caption stays on one line. Point at it to read it whole.`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    src: 'dunes',
    alt: 'Orange dunes under a low sun',
    caption: 'Dunes',
    priority: true,
  },
  play: async ({ canvas }) => {
    const image = canvas.getByRole('img', { name: /dunes/ });
    await expect(image).toHaveAttribute('loading', 'eager');
    await expect(image).toHaveAttribute('fetchpriority', 'high');
  },
})`,...x.input.parameters?.docs?.source},description:{story:`For a photo that shows as soon as the page opens: it loads at once instead of lazily.`,...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { include: ['src', 'alt'] } },
  args: { src: 'islands', alt: 'Pink sunset behind a group of islands' },
  render: (args) => ({
    props: args,
    template: \`
      <div class="ratios">
        <lv-photo-card [src]="src" [alt]="alt" caption="1 / 1" aspectRatio="1 / 1" sizes="11rem" />
        <lv-photo-card [src]="src" [alt]="alt" caption="4 / 3" aspectRatio="4 / 3" sizes="11rem" />
        <lv-photo-card [src]="src" [alt]="alt" caption="16 / 9" aspectRatio="16 / 9" sizes="11rem" />
        <lv-photo-card [src]="src" [alt]="alt" caption="2 / 3" aspectRatio="2 / 3" sizes="11rem" />
      </div>
    \`,
    styles: [
      \`
        .ratios {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
          gap: 1rem;
          align-items: start;
          max-width: 46rem;
        }
      \`,
    ],
  }),
})`,...S.input.parameters?.docs?.source},description:{story:`The photo fills the frame whatever its shape, cropped at the edges.`,...S.input.parameters?.docs?.description}}}})))()}init_photo_card_component_stories();export{S as AspectRatios,g as CaptionAndMeta,_ as CaptionOnly,b as LongCaption,v as MetaOnly,y as PhotoOnly,x as Priority,C as __namedExportsOrder};