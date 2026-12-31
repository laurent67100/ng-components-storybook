import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{D as n,E as r}from"./emotion-CB12DGdc.js";import{E as i,d as a,f as o,k as s,l as c,n as ee,t as te}from"./preview-CdbOqF7X.js";import{A as l,An as u,In as d,J as f,Y as p,en as m,et as h,j as g}from"./angular-platform-_brtoaXa.js";import{a as _,t as v,v as y}from"./signals-UPs_Z6AZ.js";import{a as b,t as x}from"./form-field.component-2SF8gEf3.js";import{t as S}from"./checkbox.component-DznGyC2J.js";import{t as ne}from"./input.component-D4vsnIjE.js";import{o as C,t as w}from"./public-api-D0Wv3wM9.js";import{r as T,t as E}from"./tag.component-7rTkhRwd.js";import{t as D}from"./button.component-BhO_D_7z.js";import{a as O,i as k,s as A,t as j}from"./snippets-Co78xG1J.js";import{i as M,r as N}from"./photo-loader-C7tFd2Up.js";import{i as P,n as F,r as I,t as L}from"./css-color-Da1xu8ti.js";var R;function init__virtual_angular_jit_style_inline_8ff7f5c096da6468(){return(init__virtual_angular_jit_style_inline_8ff7f5c096da6468=e((()=>{R=`
    :host {
      display: grid;
      align-content: center;
      min-width: 0;
      padding: 1.5rem;
      border-radius: 1rem;
      background: var(--lv-bg, light-dark(#ffffff, #17181b)) center / cover;
      color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
      font-family: var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
    }
    .content {
      display: grid;
      gap: 1rem;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      align-items: center;
    }
  `})))()}var z;function init__virtual_angular_jit_style_inline_53b8661589f9916c(){return(init__virtual_angular_jit_style_inline_53b8661589f9916c=e((()=>{z=`
    :host {
      display: block;
      color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
      font-family: var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
      line-height: 1.5;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem 2rem;
      justify-content: space-between;
      padding-block: 0.85rem;
      border-block-end: 1px solid var(--lv-border, light-dark(#d4d5d8, #44474e));
    }
    .names {
      display: block;
      color: var(--lv-text-muted, light-dark(#5a5c62, #b0b2b8));
    }
    code {
      font-size: 0.85rem;
    }
    dl {
      display: flex;
      gap: 1.5rem;
      margin: 0;
    }
    dt {
      color: var(--lv-text-muted, light-dark(#5a5c62, #b0b2b8));
      font-size: 0.85rem;
    }
    dd {
      min-inline-size: 4rem;
      margin: 0;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
  `})))()}var B=t({ContrastsToCheck:()=>Y,GlassOverAPicture:()=>Q,OneToken:()=>X,OwnFeel:()=>Z,OwnTheme:()=>J,__namedExportsOrder:()=>$});function colorOf(e,t){return I(a(o(`--lv-${e}`)),t,U)}function lowest(e,t,n){let r=t.map(t=>L(colorOf(e,n),colorOf(t,n)));return Math.floor(Math.min(...r)*10)/10}var V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_own_stories(){return(init_own_stories=e((()=>{r(),d(),init__virtual_angular_jit_style_inline_8ff7f5c096da6468(),init__virtual_angular_jit_style_inline_53b8661589f9916c(),l(),_(),i(),C(),F(),c(),w(),N(),te(),A(),n(),{expect:V}=__STORYBOOK_MODULE_TEST__,H=class Page{heading=g.required();level=g(3);name=y(m(`Ada Lovelace`));static propDecorators={heading:[{type:h,args:[{isSignal:!0,alias:`heading`,required:!0}]}],level:[{type:h,args:[{isSignal:!0,alias:`level`,required:!1}]}]}},H=u([p({selector:`lv-guide-page`,changeDetection:f.OnPush,imports:[D,T,v,S,x,ne,b,E],template:`
    <lv-card>
      <h3 card-header [attr.aria-level]="level()">{{ heading() }}</h3>
      <div class="content">
        <lv-form-field hint="As on your passport">
          <lv-label>Name</lv-label>
          <input lvInput [formField]="name" />
        </lv-form-field>
        <lv-checkbox><input type="checkbox" checked />Breakfast</lv-checkbox>
        <div class="row">
          <button lvButton type="button">Book</button>
          <button lvButton type="button" variant="secondary">Save</button>
          <lv-tag tone="accent">Lake view</lv-tag>
        </div>
        <ng-content />
      </div>
    </lv-card>
  `,styles:[R]})],H),U=P(O),W=[[`Text`,`text`,[`bg`,`surface`,`accent-soft`],4.5],[`Quiet text`,`text-muted`,[`bg`,`surface`],4.5],[`Links`,`accent`,[`bg`,`surface`,`accent-soft`],4.5],[`The main button's label`,`accent-contrast`,[`accent`],4.5],[`Outlines of fields`,`border-strong`,[`bg`,`surface`],3]].map(([e,t,n,r])=>({what:e,front:`--lv-${t}`,backs:n.map(e=>`--lv-${e}`),minimum:r,light:lowest(t,n,`light`),dark:lowest(t,n,`dark`)})),G=class Contrasts{checks=W},G=u([p({selector:`lv-guide-contrasts`,changeDetection:f.OnPush,template:`
    <ul>
      @for (check of checks; track check.what) {
        <li>
          <div>
            <strong>{{ check.what }}</strong>
            <span class="names">
              <code>{{ check.front }}</code> on
              @for (back of check.backs; track back) {
                <code>{{ back }}</code
                >{{ $last ? '' : ', ' }}
              }
            </span>
          </div>
          <dl>
            <div>
              <dt>At least</dt>
              <dd>{{ check.minimum }}:1</dd>
            </div>
            <div>
              <dt>Light</dt>
              <dd>{{ check.light }}:1</dd>
            </div>
            <div>
              <dt>Dark</dt>
              <dd>{{ check.dark }}:1</dd>
            </div>
          </dl>
        </li>
      }
    </ul>
  `,styles:[z]})],G),K=`
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
    gap: 1rem;
  }
  lv-guide-page {
    border: 1px solid var(--lv-border, light-dark(#d4d5d8, #44474e));
  }
`,q=ee.meta({title:`Internal/Guide, make your own`,tags:[`internal`,`!manifest`],parameters:{docs:{description:{component:`The live parts of the guide's page "Make your own": left out of the public menu.`}},controls:{disable:!0}},decorators:[s({imports:[G,H]})]}),J=q.story({render:()=>({template:`
      <div class="grid">
        <lv-guide-page class="light" data-lv-theme="mine" heading="Light" [level]="2" />
        <lv-guide-page class="dark" data-lv-theme="mine" heading="Dark" [level]="2" />
      </div>
    `,styles:[K,O,`.light { color-scheme: light; } .dark { color-scheme: dark; }`]}),play:async({canvas:e})=>{let[t]=e.getAllByRole(`button`,{name:`Book`});await V(getComputedStyle(t).backgroundColor).toBe(`rgb(110, 30, 90)`)}}),Y=q.story({render:()=>({template:`<lv-guide-contrasts />`}),play:async()=>{for(let{light:e,dark:t,minimum:n}of W)await V(Math.min(e,t)).toBeGreaterThanOrEqual(n)}}),X=q.story({render:()=>({template:`
      <div class="grid">
        <lv-guide-page data-lv-theme="slate" heading="Slate" />
        <lv-guide-page class="changed" data-lv-theme="slate" heading="Slate, with your accent" />
      </div>
    `,styles:[K,`.changed { --lv-accent: light-dark(#0b6b50, #7fdcb8); }`]}),play:async({canvas:e})=>{let[t,n]=e.getAllByRole(`button`,{name:`Book`}).map(e=>getComputedStyle(e).backgroundColor);await V(n).not.toBe(t)}}),Z=q.story({render:()=>({template:`
      <div class="grid">
        <lv-guide-page data-lv-feel="crisp" heading="Crisp" />
        <lv-guide-page data-lv-feel="mine" heading="Mine" />
      </div>
    `,styles:[K,k]}),play:async({canvas:e})=>{let t=e.getByRole(`heading`,{name:`Mine`});await V(getComputedStyle(t).fontFamily).toBe(`Verdana, sans-serif`)}}),Q=q.story({render:()=>({props:{picture:`url("${M(`canyon`)}")`,stop:e=>e.preventDefault()},template:`
      <lv-guide-page
        class="glass"
        data-lv-theme="teal"
        data-lv-feel="glass"
        heading="On a card"
        [style.background-image]="picture"
      >
        <a class="card-link" href="#" (click)="stop($event)">Your own link, with the mix</a>
      </lv-guide-page>
    `,styles:[`.glass { padding: clamp(1.25rem, 6vw, 3.5rem); }`,j]})}),$=[`OwnTheme`,`ContrastsToCheck`,`OneToken`,`OwnFeel`,`GlassOverAPicture`],J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => ({
    template: \`
      <div class="grid">
        <lv-guide-page class="light" data-lv-theme="mine" heading="Light" [level]="2" />
        <lv-guide-page class="dark" data-lv-theme="mine" heading="Dark" [level]="2" />
      </div>
    \`,
    styles: [GRID, OWN_THEME, \`.light { color-scheme: light; } .dark { color-scheme: dark; }\`],
  }),
  play: async ({ canvas }) => {
    const [light] = canvas.getAllByRole('button', { name: 'Book' });
    await expect(getComputedStyle(light).backgroundColor).toBe('rgb(110, 30, 90)');
  },
})`,...J.input.parameters?.docs?.source},description:{story:`The template's own colours, from the code the page shows.`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => ({ template: '<lv-guide-contrasts />' }),
  play: async () => {
    for (const { light, dark, minimum } of CHECKS) {
      await expect(Math.min(light, dark)).toBeGreaterThanOrEqual(minimum);
    }
  },
})`,...Y.input.parameters?.docs?.source}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => ({
    template: \`
      <div class="grid">
        <lv-guide-page data-lv-theme="slate" heading="Slate" />
        <lv-guide-page class="changed" data-lv-theme="slate" heading="Slate, with your accent" />
      </div>
    \`,
    styles: [GRID, \`.changed { --lv-accent: light-dark(#0b6b50, #7fdcb8); }\`],
  }),
  play: async ({ canvas }) => {
    const buttons = canvas.getAllByRole('button', { name: 'Book' });
    const [shipped, changed] = buttons.map((button) => getComputedStyle(button).backgroundColor);
    await expect(changed).not.toBe(shipped);
  },
})`,...X.input.parameters?.docs?.source},description:{story:`Slate, then Slate with one Token of its own.`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => ({
    template: \`
      <div class="grid">
        <lv-guide-page data-lv-feel="crisp" heading="Crisp" />
        <lv-guide-page data-lv-feel="mine" heading="Mine" />
      </div>
    \`,
    styles: [GRID, OWN_FEEL],
  }),
  play: async ({ canvas }) => {
    const title = canvas.getByRole('heading', { name: 'Mine' });
    await expect(getComputedStyle(title).fontFamily).toBe('Verdana, sans-serif');
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`The template's own shapes, from the code the page shows, beside Crisp's.`,...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => ({
    props: {
      picture: \`url("\${photoUrl('canyon')}")\`,
      stop: (event: Event) => event.preventDefault(),
    },
    template: \`
      <lv-guide-page
        class="glass"
        data-lv-theme="teal"
        data-lv-feel="glass"
        heading="On a card"
        [style.background-image]="picture"
      >
        <a class="card-link" href="#" (click)="stop($event)">Your own link, with the mix</a>
      </lv-guide-page>
    \`,
    styles: [\`.glass { padding: clamp(1.25rem, 6vw, 3.5rem); }\`, CARD_LINK],
  }),
})`,...Q.input.parameters?.docs?.source},description:{story:`A card in Glass over a picture, with a link of the app's own on it.`,...Q.input.parameters?.docs?.description}}}})))()}export{J as a,Z as i,Q as n,init_own_stories as o,X as r,B as s,Y as t};