import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{D as n,E as r}from"./emotion-CB12DGdc.js";import{C as i,E as a,S as o,f as s,k as c,l,n as u,t as d}from"./preview-CdbOqF7X.js";import{A as f,An as p,In as m,J as h,Y as g}from"./angular-platform-_brtoaXa.js";import{t as _}from"./checkbox.component-DznGyC2J.js";import{t as v}from"./switch.component-6r3Nj8_h.js";import{o as y,t as b}from"./public-api-D0Wv3wM9.js";import{r as x,t as S}from"./tag.component-7rTkhRwd.js";import{t as C}from"./button.component-BhO_D_7z.js";import{n as w,t as T}from"./sample-theme-BWLaJRxS.js";import{i as E,n as D,r as O,t as k}from"./css-color-Da1xu8ti.js";var A;function init__virtual_angular_jit_style_inline_dcb557f3c8a90263(){return(init__virtual_angular_jit_style_inline_dcb557f3c8a90263=e((()=>{A=`
    :host {
      display: grid;
      gap: 1px;
      overflow: hidden;
      border: 1px solid var(--lv-border, light-dark(#d4d5d8, #44474e));
      border-radius: 1rem;
      background: var(--lv-border, light-dark(#d4d5d8, #44474e));
      color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
      font-family: var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
      line-height: 1.5;
    }
    section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
      gap: 1rem 2rem;
      align-items: center;
      padding: 1.5rem;
      background: var(--lv-surface, light-dark(#ffffff, #232529));
    }
    .live {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem 1rem;
      align-items: center;
    }
    h2,
    p {
      margin: 0;
    }
    h2 {
      font-size: 1.05rem;
    }
    p {
      margin-block-start: 0.25rem;
      color: var(--lv-text-muted, light-dark(#5a5c62, #b0b2b8));
    }
    a {
      color: var(--lv-accent, light-dark(#32353c, #f5f5f5));
    }
  `})))()}var j;function init__virtual_angular_jit_style_inline_b85f6b66fd067c20(){return(init__virtual_angular_jit_style_inline_b85f6b66fd067c20=e((()=>{j=`
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
      gap: 1rem;
      padding: 1.5rem;
      border-radius: 1rem;
      background: var(--lv-bg, light-dark(#ffffff, #17181b));
      color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
      font-family: var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
      line-height: 1.5;
    }
    .live {
      display: grid;
      align-items: center;
      justify-items: start;
      block-size: 4rem;
      font-size: 1.15rem;
    }
    h3,
    p {
      margin: 0;
    }
    h3 {
      margin-block: 0.5rem 0.25rem;
      font-size: 1.05rem;
    }
    p {
      margin-block-end: 0.75rem;
      color: var(--lv-text-muted, light-dark(#5a5c62, #b0b2b8));
    }
    .where {
      grid-column: 1 / -1;
      margin: 0;
    }
    strong {
      color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
    }
    code {
      font-size: 0.9rem;
    }
    a {
      color: var(--lv-accent, light-dark(#32353c, #f5f5f5));
    }
    .bright {
      color: var(--lv-accent-fill, var(--lv-accent, light-dark(#32353c, #f5f5f5)));
      text-decoration: underline;
    }
    .verdict {
      color: var(--lv-danger, light-dark(#b92222, #ff938d));
      font-weight: 700;
    }
  `})))()}var M=t({AccentOrAccentFill:()=>B,EveryRole:()=>z,__namedExportsOrder:()=>V});function amberRatio(e,t){let[n,r]=[e,t].map(e=>O(F[e]??s(e).fallback,`light`,F));return k(n,r)}var N,P,F,I,L,R,z,B,V;function init_colours_stories(){return(init_colours_stories=e((()=>{r(),m(),init__virtual_angular_jit_style_inline_dcb557f3c8a90263(),init__virtual_angular_jit_style_inline_b85f6b66fd067c20(),f(),a(),y(),D(),l(),b(),i(),d(),T(),n(),{expect:N}=__STORYBOOK_MODULE_TEST__,P=class Roles{},P=p([g({selector:`lv-guide-roles`,changeDetection:h.OnPush,imports:[C,_,v,S],template:`
    <section>
      <div class="live">
        <button lvButton type="button">Book now</button>
        <a href="#" (click)="$event.preventDefault()">See the photos</a>
        <lv-checkbox><input type="checkbox" checked />Breakfast</lv-checkbox>
        <lv-switch><input type="checkbox" role="switch" checked />Reminders</lv-switch>
      </div>
      <div>
        <h2>Accent: people can press it, or have chosen it</h2>
        <p>
          The main button, links, ticked boxes, switches, sliders and the ring around what has the
          focus. One main button in a view is enough: the others are <code>secondary</code> or
          <code>ghost</code>.
        </p>
      </div>
    </section>
    <section>
      <div class="live">
        <lv-tag tone="highlight">New</lv-tag>
        <lv-tag tone="highlight">Offer</lv-tag>
      </div>
      <div>
        <h2>Highlight: look here, but there is nothing to press</h2>
        <p>
          It draws the eye without looking like a button. A theme without a highlight of its own
          shows a soft shade of its accent.
        </p>
      </div>
    </section>
    <section>
      <div class="live">
        <lv-tag tone="success">Paid</lv-tag>
      </div>
      <div>
        <h2>Success: it went well</h2>
        <p>Paid, sent, published, saved.</p>
      </div>
    </section>
    <section>
      <div class="live">
        <lv-tag tone="warning">Due soon</lv-tag>
      </div>
      <div>
        <h2>Warning: it still works, but not for long</h2>
        <p>Due soon, almost full, expires tomorrow.</p>
      </div>
    </section>
    <section>
      <div class="live">
        <lv-tag tone="danger">Payment failed</lv-tag>
        <button lvButton type="button" variant="danger">Delete the album</button>
      </div>
      <div>
        <h2>Danger: it failed, or it can't be undone</h2>
        <p>Errors, and the button that deletes something. The fields' error messages use it too.</p>
      </div>
    </section>
    <section>
      <div class="live">
        <lv-tag tone="info">Opens in May</lv-tag>
      </div>
      <div>
        <h2>Info: good to know</h2>
        <p>A fact that is neither good nor bad, and needs nothing from anyone.</p>
      </div>
    </section>
    <section>
      <div class="live">
        <lv-tag>Album</lv-tag>
        <lv-tag>12 photos</lv-tag>
      </div>
      <div>
        <h2>Neutral: a plain label</h2>
        <p>What kind of thing it is, or how many. When you hesitate, take this one.</p>
      </div>
    </section>
  `,styles:[A]})],P),F=E(o),I={button:amberRatio(`--lv-accent-fill-contrast`,`--lv-accent-fill`),brightLink:amberRatio(`--lv-accent-fill`,`--lv-surface`),link:amberRatio(`--lv-accent`,`--lv-surface`),linkOnSoft:amberRatio(`--lv-accent`,`--lv-accent-soft`)},L=class Oranges{button=`${I.button.toFixed(1)}:1`;brightLink=`${I.brightLink.toFixed(1)}:1`;link=`${I.link.toFixed(1)}:1`},L=p([g({selector:`lv-guide-oranges`,changeDetection:h.OnPush,imports:[C,x],template:`
    <p class="where">On a light page</p>
    <lv-card>
      <div class="live"><button lvButton type="button">Book now</button></div>
      <h3>Bright orange, as a button</h3>
      <p>
        Dark text on it: <strong>{{ button }}</strong
        >. Easy to read.
      </p>
      <code>--lv-accent-fill</code>
    </lv-card>
    <lv-card>
      <!-- A drawing of a mistake, not a link: hidden from screen readers, and described below. -->
      <div class="live"><span class="bright" aria-hidden="true">See the photos</span></div>
      <h3>The same orange, as a link</h3>
      <p>
        On a card: <strong>{{ brightLink }}</strong
        >, and the minimum for text is 4.5:1. Too pale to read.
      </p>
      <span class="verdict">Don't</span>
    </lv-card>
    <lv-card>
      <div class="live"><a href="#" (click)="$event.preventDefault()">See the photos</a></div>
      <h3>A darker shade, as a link</h3>
      <p>
        On a card: <strong>{{ link }}</strong
        >, above the minimum of 4.5:1. It looks brown, but everyone can read it.
      </p>
      <code>--lv-accent</code>
    </lv-card>
  `,styles:[j]})],L),R=u.meta({title:`Internal/Guide, which colour when`,tags:[`internal`,`!manifest`],parameters:{docs:{description:{component:`The live parts of the guide's page "Which colour when": left out of the public menu.`}},controls:{disable:!0}},decorators:[c({imports:[L,P]})]}),z=R.story({render:(e,{globals:t})=>({props:{theme:w(t)},template:`<lv-guide-roles [attr.data-lv-theme]="theme" />`})}),B=R.story({parameters:{a11y:{config:{rules:[{id:`color-contrast`,selector:`*:not(.bright)`}]}}},render:()=>({template:`<lv-guide-oranges class="light" data-lv-theme="amber" data-lv-feel="crisp" />`,styles:[`.light { color-scheme: light; }`]}),play:async()=>{await N(I.button).toBeGreaterThan(7),await N(I.brightLink).toBeLessThan(3),await N(I.link).toBeGreaterThan(4.5),await N(I.linkOnSoft).toBeCloseTo(5,0)}}),V=[`EveryRole`,`AccentOrAccentFill`],z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (_, { globals }) => ({
    props: { theme: sampleTheme(globals) },
    template: '<lv-guide-roles [attr.data-lv-theme]="theme" />',
  }),
})`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  // \`color-contrast\` leaves out the bright link: at 2.4:1 where 4.5:1 is needed, it is the mistake that
  // the page shows. So no issue will remove this exception.
  parameters: {
    a11y: { config: { rules: [{ id: 'color-contrast', selector: '*:not(.bright)' }] } },
  },
  render: () => ({
    // In Crisp, as a see-through card changes the contrasts that the page gives.
    template: '<lv-guide-oranges class="light" data-lv-theme="amber" data-lv-feel="crisp" />',
    styles: ['.light { color-scheme: light; }'],
  }),
  // What the page says of each.
  play: async () => {
    await expect(RATIOS.button).toBeGreaterThan(7);
    await expect(RATIOS.brightLink).toBeLessThan(3);
    await expect(RATIOS.link).toBeGreaterThan(4.5);
    await expect(RATIOS.linkOnSoft).toBeCloseTo(5, 0);
  },
})`,...B.input.parameters?.docs?.source},description:{story:`On a light page, whatever the toolbar's Scheme: on a dark one the bright orange is a good link too.`,...B.input.parameters?.docs?.description}}}})))()}export{init_colours_stories as i,z as n,M as r,B as t};