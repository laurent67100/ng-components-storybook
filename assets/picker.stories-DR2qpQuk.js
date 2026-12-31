import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{D as n,E as r}from"./emotion-CB12DGdc.js";import{D as i,E as a,g as o,h as s,k as c,m as l,n as u,t as d,y as f}from"./preview-CdbOqF7X.js";import{A as p,An as m,In as h,J as g,Wt as _,Y as v,Yt as y,et as b,j as x,pt as S,z as C}from"./angular-platform-_brtoaXa.js";import{r as w,t as T}from"./radio.component-BbdcFNPR.js";import{a as E,o as D,r as O,t as k}from"./public-api-D0Wv3wM9.js";var A=t({PreferencesPicker:()=>B,__namedExportsOrder:()=>V}),j,M,N,P,F,I,L,R,z,B,V;function init_picker_stories(){return(init_picker_stories=e((()=>{r(),h(),p(),a(),D(),k(),d(),f(),n(),{UPDATE_GLOBALS:j}=__STORYBOOK_MODULE_CORE_EVENTS__,{addons:M}=__STORYBOOK_MODULE_PREVIEW_API__,{expect:N,userEvent:P}=__STORYBOOK_MODULE_TEST__,F=`
  <div class="picker">
    <section>
      <h2 id="picker-theme">Theme</h2>
      <lv-radio-group class="themes" aria-labelledby="picker-theme" [(value)]="themingService.theme">
        @for (name of themingService.themes; track name) {
          <lv-radio [value]="name">{{ name }}</lv-radio>
        }
      </lv-radio-group>
    </section>
    <section>
      <h2 id="picker-feel">Feel</h2>
      <lv-radio-group aria-labelledby="picker-feel" [(value)]="themingService.feel">
        @for (name of themingService.feels; track name) {
          <lv-radio [value]="name">{{ name }}</lv-radio>
        }
      </lv-radio-group>
    </section>
    <section>
      <h2 id="picker-scheme">Light or dark</h2>
      <lv-radio-group aria-labelledby="picker-scheme" [(value)]="themingService.scheme">
        <lv-radio value="light">Light</lv-radio>
        <lv-radio value="dark">Dark</lv-radio>
        <lv-radio value="auto">Automatic</lv-radio>
      </lv-radio-group>
    </section>
  </div>
`,I=`
.picker {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: 1.5rem;
  color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
}

h2 {
  margin: 0 0 0.75rem;
  font-size: 1.17rem;
}

lv-radio-group {
  text-transform: capitalize;
}

@media (max-width: 30rem) {
  .themes {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}
`,R=class Picker{toolbar=x(!1);themingService=y(O);constructor(){let e=C(()=>({theme:this.themingService.theme()??void 0,feel:this.themingService.feel()??`crisp`,scheme:this.themingService.scheme()??void 0})),t=JSON.stringify(e());_(()=>{this.toolbar()&&!this.themingService.feel()&&this.themingService.feel.set(s);let n=e();this.toolbar()&&JSON.stringify(n)!==t&&(L=document.activeElement?.closest(`[role=radiogroup]`)?.getAttribute(`aria-labelledby`),setTimeout(()=>L=null,1e3),M.getChannel().emit(j,{globals:n}))}),S(()=>{L&&document.querySelector(`[role=radiogroup][aria-labelledby='${L}']`)?.querySelector(`input:checked`)?.focus({preventScroll:!0})})}static ctorParameters=()=>[];static propDecorators={toolbar:[{type:b,args:[{isSignal:!0,alias:`toolbar`,required:!1}]}]}},R=m([v({selector:`lv-guide-picker`,changeDetection:g.OnPush,imports:[T,w],template:F,styles:I})],R),z=u.meta({title:`Internal/Preferences picker`,tags:[`internal`,`!manifest`],parameters:{docs:{description:{component:`The live part of the guide's page "A preferences picker": left out of the public menu.`}},controls:{disable:!0},example:{template:F,styles:I,above:"// Your app's providers include `provideLvTheming`, which says what it offers.",members:`protected readonly themingService = inject(LvThemingService);`}},decorators:[c({imports:[R]}),i({providers:[E({themes:o,feels:l})]})]}),B=z.story({render:(e,{viewMode:t})=>({props:{inDocs:t===`docs`},template:`<lv-guide-picker [toolbar]="inDocs" />`}),play:async({canvas:e,viewMode:t})=>{if(t===`docs`)return;let n=document.documentElement;await P.click(e.getByRole(`radio`,{name:`plum`})),await N(n.dataset.lvTheme).toBe(`plum`),await P.click(e.getByRole(`radio`,{name:`soft`})),await N(n.dataset.lvFeel).toBe(`soft`),await P.click(e.getByRole(`radio`,{name:`Automatic`})),await N(n.style.colorScheme).toBe(`light dark`)}}),V=[`PreferencesPicker`],B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (_, { viewMode }) => ({
    props: { inDocs: viewMode === 'docs' },
    template: '<lv-guide-picker [toolbar]="inDocs" />',
  }),
  play: async ({ canvas, viewMode }) => {
    if (viewMode === 'docs') return;
    const page = document.documentElement;
    await userEvent.click(canvas.getByRole('radio', { name: 'plum' }));
    await expect(page.dataset['lvTheme']).toBe('plum');
    await userEvent.click(canvas.getByRole('radio', { name: 'soft' }));
    await expect(page.dataset['lvFeel']).toBe('soft');
    await userEvent.click(canvas.getByRole('radio', { name: 'Automatic' }));
    await expect(page.style.colorScheme).toBe('light dark');
  },
})`,...B.input.parameters?.docs?.source}}}})))()}export{init_picker_stories as n,A as r,B as t};