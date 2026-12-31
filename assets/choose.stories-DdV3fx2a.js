import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{D as n,E as r}from"./emotion-CB12DGdc.js";import{E as i,g as a,k as o,m as s,n as c,p as l,t as u,v as d,y as f}from"./preview-CdbOqF7X.js";import{A as p,An as m,In as h,J as g,Y as _,en as v,et as y,j as b}from"./angular-platform-_brtoaXa.js";import{a as x,t as S,v as C}from"./signals-UPs_Z6AZ.js";import{a as w,t as T}from"./form-field.component-2SF8gEf3.js";import{t as E}from"./input.component-D4vsnIjE.js";import{o as D,t as O}from"./public-api-D0Wv3wM9.js";import{r as k,t as A}from"./tag.component-7rTkhRwd.js";import{t as j}from"./button.component-BhO_D_7z.js";import{i as M,r as N}from"./photo-loader-C7tFd2Up.js";import{n as P,t as F}from"./sample-theme-BWLaJRxS.js";var I;function init__virtual_angular_jit_style_inline_31634774059361bf(){return(init__virtual_angular_jit_style_inline_31634774059361bf=e((()=>{I=`
    :host {
      display: grid;
      align-content: space-between;
      gap: 1rem;
      min-width: 0;
      padding: 1.5rem;
      background: var(--lv-bg, light-dark(#ffffff, #17181b)) center / cover;
      color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
      font-family: var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
    }
    .content {
      display: grid;
      gap: 1rem;
    }
    .title,
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem 0.75rem;
      align-items: center;
    }
    h3,
    p {
      margin: 0;
    }
    h3 {
      font-size: 1.25rem;
      line-height: 1.3;
    }
    p {
      justify-self: start;
      padding: 0.35rem 0.7rem;
      border-radius: 0.4rem;
      background: var(--lv-surface, light-dark(#ffffff, #232529));
      font:
        0.8rem/1.5 ui-monospace,
        monospace;
    }
  `})))()}var L;function init__virtual_angular_jit_style_inline_7941b251d9d8b6e6(){return(init__virtual_angular_jit_style_inline_7941b251d9d8b6e6=e((()=>{L=`
    :host {
      display: grid;
      gap: 0.75rem;
      justify-items: start;
      padding: 1.25rem;
      border: 1px solid var(--lv-border, light-dark(#d4d5d8, #44474e));
      border-radius: 0.75rem;
      background: var(--lv-bg, light-dark(#ffffff, #17181b));
      color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
      font-family: var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
    }
    .title {
      display: flex;
      gap: 0.75rem;
      justify-content: space-between;
      align-items: center;
      inline-size: 100%;
    }
    h3,
    p {
      margin: 0;
    }
    h3 {
      font-size: 1.05rem;
    }
    p {
      color: var(--lv-text-muted, light-dark(#5a5c62, #b0b2b8));
      font-size: 0.95rem;
    }
    a {
      color: var(--lv-accent, light-dark(#32353c, #f5f5f5));
    }
  `})))()}var R=t({EveryFeel:()=>J,FourLooks:()=>G,PartOfAPage:()=>K,TwelveThemes:()=>q,__namedExportsOrder:()=>Y}),z,B,V,H,U,W,G,K,q,J,Y;function init_choose_stories(){return(init_choose_stories=e((()=>{r(),h(),init__virtual_angular_jit_style_inline_31634774059361bf(),init__virtual_angular_jit_style_inline_7941b251d9d8b6e6(),p(),x(),i(),D(),O(),N(),u(),f(),F(),n(),{expect:z}=__STORYBOOK_MODULE_TEST__,B=class Booking{heading=b(`Lake house`);level=b(3);caption=b(``);guests=C(v(2));static propDecorators={heading:[{type:y,args:[{isSignal:!0,alias:`heading`,required:!1}]}],level:[{type:y,args:[{isSignal:!0,alias:`level`,required:!1}]}],caption:[{type:y,args:[{isSignal:!0,alias:`caption`,required:!1}]}]}},B=m([_({selector:`lv-guide-booking`,changeDetection:g.OnPush,imports:[j,k,S,T,E,w,A],template:`
    <lv-card>
      <div class="content">
        <div class="title">
          <h3 [attr.aria-level]="level()">{{ heading() }}</h3>
          <lv-tag tone="highlight">New</lv-tag>
        </div>
        <lv-form-field>
          <lv-label>Guests</lv-label>
          <input lvInput type="number" [formField]="guests" />
        </lv-form-field>
        <div class="row">
          <button lvButton type="button">Book</button>
          <button lvButton type="button" variant="secondary">Save</button>
        </div>
      </div>
    </lv-card>
    @if (caption()) {
      <p>{{ caption() }}</p>
    }
  `,styles:[I]})],B),V=class ThemeTile{heading=b.required();static propDecorators={heading:[{type:y,args:[{isSignal:!0,alias:`heading`,required:!0}]}]}},V=m([_({selector:`lv-guide-theme`,changeDetection:g.OnPush,imports:[j,A],template:`
    <div class="title">
      <h3>{{ heading() }}</h3>
      <lv-tag tone="highlight">New</lv-tag>
    </div>
    <p>
      Quiet text and
      <a href="#" (click)="$event.preventDefault()">a link</a>
    </p>
    <button lvButton type="button" size="sm">Book</button>
  `,styles:[L]})],V),H=c.meta({title:`Internal/Guide, choose a look`,tags:[`internal`,`!manifest`],parameters:{docs:{description:{component:`The live parts of the guide's page "Choose a look": left out of the public menu.`}},controls:{disable:!0}},decorators:[o({imports:[B,V]})]}),U=`
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
    overflow: hidden;
    border: 1px solid var(--lv-border, light-dark(#d4d5d8, #44474e));
    border-radius: 1rem;
  }
  .dark {
    color-scheme: dark;
  }
  .grid--wide {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
  }
`,W=[{theme:`slate`,feel:`crisp`,scheme:`light`},{theme:`amber`,feel:`soft`,scheme:`light`},{theme:`plum`,feel:`soft`,scheme:`dark`},{theme:`forest`,feel:`glass`,scheme:`dark`,picture:`lake`}],G=H.story({render:()=>({props:{looks:W.map(e=>({...e,caption:`${e.theme}, ${e.feel}, ${e.scheme}`,picture:`picture`in e?`url("${M(e.picture)}")`:null}))},template:`
      <div class="grid grid--wide">
        @for (look of looks; track look.caption) {
          <lv-guide-booking
            [attr.data-lv-theme]="look.theme"
            [attr.data-lv-feel]="look.feel"
            [style.color-scheme]="look.scheme"
            [style.background-image]="look.picture"
            [caption]="look.caption"
            [level]="2"
          />
        }
      </div>
    `,styles:[U]})}),K=H.story({render:()=>({template:`
      <div class="grid" data-lv-theme="slate">
        <lv-guide-booking heading="The page" caption="slate" />
        <lv-guide-booking
          data-lv-theme="amber"
          data-lv-feel="soft"
          class="dark"
          heading="A part of it"
          caption="amber, soft, dark"
        />
      </div>
    `,styles:[U]}),play:async({canvasElement:e})=>{let[t,n]=e.querySelectorAll(`lv-guide-booking .lv-card`);await z(getComputedStyle(n).borderRadius).toBe(`${l.soft.cardCorner}px`),await z(getComputedStyle(n).backgroundColor).not.toBe(getComputedStyle(t).backgroundColor)}}),q=H.story({render:()=>({props:{themes:a.map(e=>({name:e,title:d[e].title}))},template:`
      <div class="themes">
        @for (theme of themes; track theme.name) {
          <lv-guide-theme [attr.data-lv-theme]="theme.name" [heading]="theme.title" />
        }
      </div>
    `,styles:[`
        .themes {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 13rem), 1fr));
          gap: 0.75rem;
        }
      `]})}),J=H.story({render:(e,{globals:t})=>({props:{theme:P(t),feels:s.map(e=>({name:e,title:l[e].title})),picture:`url("${M(`coast`)}")`},template:`
      <div class="grid" [attr.data-lv-theme]="theme">
        @for (feel of feels; track feel.name) {
          <lv-guide-booking
            [attr.data-lv-feel]="feel.name"
            [style.background-image]="feel.name === 'glass' ? picture : null"
            [heading]="feel.title"
          />
        }
      </div>
    `,styles:[U]})}),Y=[`FourLooks`,`PartOfAPage`,`TwelveThemes`,`EveryFeel`],G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => ({
    props: {
      looks: LOOKS.map((look) => ({
        ...look,
        caption: \`\${look.theme}, \${look.feel}, \${look.scheme}\`,
        picture: 'picture' in look ? \`url("\${photoUrl(look.picture)}")\` : null,
      })),
    },
    template: \`
      <div class="grid grid--wide">
        @for (look of looks; track look.caption) {
          <lv-guide-booking
            [attr.data-lv-theme]="look.theme"
            [attr.data-lv-feel]="look.feel"
            [style.color-scheme]="look.scheme"
            [style.background-image]="look.picture"
            [caption]="look.caption"
            [level]="2"
          />
        }
      </div>
    \`,
    styles: [GRID],
  }),
})`,...G.input.parameters?.docs?.source},description:{story:`The same markup four times.`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => ({
    template: \`
      <div class="grid" data-lv-theme="slate">
        <lv-guide-booking heading="The page" caption="slate" />
        <lv-guide-booking
          data-lv-theme="amber"
          data-lv-feel="soft"
          class="dark"
          heading="A part of it"
          caption="amber, soft, dark"
        />
      </div>
    \`,
    styles: [GRID],
  }),
  play: async ({ canvasElement }) => {
    const [page, part] = canvasElement.querySelectorAll('lv-guide-booking .lv-card');
    await expect(getComputedStyle(part).borderRadius).toBe(\`\${FEELS.soft.cardCorner}px\`);
    await expect(getComputedStyle(part).backgroundColor).not.toBe(
      getComputedStyle(page).backgroundColor,
    );
  },
})`,...K.input.parameters?.docs?.source}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => ({
    props: {
      themes: NAMED_THEMES.map((name) => ({
        name,
        title: THEMES[name].title,
      })),
    },
    template: \`
      <div class="themes">
        @for (theme of themes; track theme.name) {
          <lv-guide-theme [attr.data-lv-theme]="theme.name" [heading]="theme.title" />
        }
      </div>
    \`,
    styles: [
      \`
        .themes {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 13rem), 1fr));
          gap: 0.75rem;
        }
      \`,
    ],
  }),
})`,...q.input.parameters?.docs?.source}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (_, { globals }) => ({
    props: {
      theme: sampleTheme(globals),
      feels: FEEL_NAMES.map((name) => ({ name, title: FEELS[name].title })),
      picture: \`url("\${photoUrl('coast')}")\`,
    },
    template: \`
      <div class="grid" [attr.data-lv-theme]="theme">
        @for (feel of feels; track feel.name) {
          <lv-guide-booking
            [attr.data-lv-feel]="feel.name"
            [style.background-image]="feel.name === 'glass' ? picture : null"
            [heading]="feel.title"
          />
        }
      </div>
    \`,
    styles: [GRID],
  }),
})`,...J.input.parameters?.docs?.source}}}})))()}export{R as a,q as i,G as n,init_choose_stories as o,K as r,J as t};