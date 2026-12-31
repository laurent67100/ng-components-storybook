import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,k as i,n as a,t as o}from"./preview-CdbOqF7X.js";import{r as s,t as c}from"./example-B7JVSW1S.js";import{i as l,n as u,r as d,t as f}from"./tag.component-7rTkhRwd.js";var p,m,h,g,_,v,y,b,x,S,C,w,T;function init_tag_component_stories(){return(init_tag_component_stories=e((()=>{n(),r(),s(),o(),l(),u(),t(),{expect:p,within:m}=__STORYBOOK_MODULE_TEST__,h=[`neutral`,`accent`,`highlight`,`success`,`warning`,`danger`,`info`],g=a.type().meta({title:`Display/Tag`,component:f,tags:[`autodocs`],parameters:{example:{}},args:{tone:`neutral`,text:`Draft`},argTypes:{tone:{control:`select`,options:h},text:{control:`text`,table:{category:`Content`}}},render:e=>({props:e,template:`<lv-tag [tone]="tone">{{ text }}</lv-tag>`})}),_=g.story({args:{tone:`neutral`,text:`Draft`}}),v=g.story({args:{tone:`accent`,text:`Guide`}}),y=g.story({args:{tone:`highlight`,text:`New`}}),b=g.story({args:{tone:`success`,text:`Published`}}),x=g.story({args:{tone:`warning`,text:`Expires soon`}}),S=g.story({args:{tone:`danger`,text:`Overdue`}}),C=g.story({args:{tone:`info`,text:`Beta`}}),w=g.story({decorators:[i({imports:[d]})],parameters:{controls:{disable:!0},example:{values:{tones:new c(`[${h.map(e=>`'${e}'`).join(`, `)}] as const`,h)}}},render:()=>({props:{tones:h},template:`
      <div class="tones">
        @for (tone of tones; track tone) {
          <lv-tag [tone]="tone">{{ tone }}</lv-tag>
        }
      </div>
      <lv-card>
        <div class="tones">
          @for (tone of tones; track tone) {
            <lv-tag [tone]="tone">{{ tone }}</lv-tag>
          }
        </div>
      </lv-card>
    `,styles:[`
        .tones {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        lv-card {
          margin-block-start: 1rem;
        }
      `]}),play:async({canvasElement:e})=>{let t=m(e.querySelector(`lv-card`)),n=h.filter(e=>e!==`highlight`),r=n.map(e=>getComputedStyle(t.getByText(e)).backgroundColor);await p(new Set(r).size).toBe(n.length)}}),T=[`Neutral`,`Accent`,`Highlight`,`Success`,`Warning`,`Danger`,`Info`,`Tones`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({ args: { tone: 'neutral', text: 'Draft' } })`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({ args: { tone: 'accent', text: 'Guide' } })`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({ args: { tone: 'highlight', text: 'New' } })`,...y.input.parameters?.docs?.source},description:{story:`For something worth noticing that isn't an action. A theme without a highlight of its own, like
the Fallback look, shows a soft shade of its accent.`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({ args: { tone: 'success', text: 'Published' } })`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({ args: { tone: 'warning', text: 'Expires soon' } })`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({ args: { tone: 'danger', text: 'Overdue' } })`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({ args: { tone: 'info', text: 'Beta' } })`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [moduleMetadata({ imports: [Card] })],
  parameters: {
    controls: { disable: true },
    // Without \`as const\`, a reader's copy has strings, which \`tone\` doesn't accept.
    example: {
      values: {
        tones: new Code(\`[\${TONES.map((tone) => \`'\${tone}'\`).join(', ')}] as const\`, TONES),
      },
    },
  },
  render: () => ({
    props: { tones: TONES },
    template: \`
      <div class="tones">
        @for (tone of tones; track tone) {
          <lv-tag [tone]="tone">{{ tone }}</lv-tag>
        }
      </div>
      <lv-card>
        <div class="tones">
          @for (tone of tones; track tone) {
            <lv-tag [tone]="tone">{{ tone }}</lv-tag>
          }
        </div>
      </lv-card>
    \`,
    styles: [
      \`
        .tones {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        lv-card {
          margin-block-start: 1rem;
        }
      \`,
    ],
  }),
  play: async ({ canvasElement }) => {
    const card = within(canvasElement.querySelector('lv-card')!);
    // The highlight may be the accent's soft shade, so it alone may repeat another tone's colour.
    const others = TONES.filter((tone) => tone !== 'highlight');
    const backgrounds = others.map(
      (tone) => getComputedStyle(card.getByText(tone)).backgroundColor,
    );
    await expect(new Set(backgrounds).size).toBe(others.length);
  },
})`,...w.input.parameters?.docs?.source},description:{story:`Every tone side by side, on the page and on a card.`,...w.input.parameters?.docs?.description}}}})))()}init_tag_component_stories();export{v as Accent,S as Danger,y as Highlight,C as Info,_ as Neutral,b as Success,w as Tones,x as Warning,T as __namedExportsOrder};