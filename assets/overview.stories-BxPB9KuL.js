import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,k as i,n as a,t as ee}from"./preview-CdbOqF7X.js";import{A as te,An as ne,In as re,J as ie,Y as ae,en as oe,et as o,j as s,w as c}from"./angular-platform-_brtoaXa.js";import{a as l,i as u,l as d,o as f,r as p,t as m,u as h,v as g}from"./signals-UPs_Z6AZ.js";import{a as _,n as v,o as y,t as b}from"./form-field.component-2SF8gEf3.js";import{n as x,t as S}from"./checkbox.component-DznGyC2J.js";import{n as C,t as w}from"./input.component-D4vsnIjE.js";import{i as T,n as E,r as D,t as O}from"./radio.component-BbdcFNPR.js";import{i as k,n as se,r as A,t as j}from"./select.component-C2WRLjB4.js";import{n as M,t as N}from"./slider.component-DqmtyK0y.js";import{n as P,t as F}from"./switch.component-6r3Nj8_h.js";import{i as I,n as L,r as R,t as z}from"./tag.component-7rTkhRwd.js";import{n as B,t as V}from"./spinner.component-DfgCWVBy.js";import{n as H,t as U}from"./button.component-BhO_D_7z.js";import{n as W,t as G}from"./page-feel-2nyWl15-.js";var K;function init__virtual_angular_jit_style_inline_fd8ffdcc6f189ae4(){return(init__virtual_angular_jit_style_inline_fd8ffdcc6f189ae4=e((()=>{K=`
    :host {
      display: grid;
      gap: 1.5rem;
      max-width: 52rem;
    }
    .story-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      align-items: center;
    }
    .story-columns {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
      gap: 1.5rem;
      align-items: start;
    }
    .story-fields {
      display: grid;
      gap: 1rem;
    }
    /* Every shape Token, with values far from Crisp's. */
    :host(.own-shapes) {
      --lv-font: Georgia, serif;
      --lv-font-heading: Verdana, sans-serif;
      --lv-font-weight-heading: 400;
      --lv-font-weight-label: 500;
      --lv-radius: 1rem;
      --lv-radius-button: 20px;
      --lv-radius-card: 1.5rem;
      --lv-radius-tag: 10px;
      --lv-radius-pill: 30px;
      --lv-shadow: 0 8px 28px rgb(20 15 40 / 0.15);
      --lv-shadow-hover: 0 14px 40px rgb(20 15 40 / 0.25);
      --lv-shadow-offset: 0;
      --lv-outline-width: 1;
      --lv-card-rule-width: 0;
      --lv-field-underline: 0;
      --lv-card-frame-width: 0;
      --lv-glow-strength: 0;
      --lv-glow-strength-rest: 0;
      --lv-glow-hue-spread: 0;
      --lv-depth: 0;
      --lv-field-height: 3rem;
      --lv-field-padding: 1.25rem;
      --lv-button-padding-x: 1.5rem;
      --lv-button-padding-y: 0.75rem;
      --lv-card-padding: 2rem;
      --lv-surface-opacity: 80%;
      --lv-surface-blur: blur(18px);
    }
  `})))()}function boxHeights(e){let t=e.querySelectorAll(`.lv-form-field--boxed .lv-form-field__box`);return new Set([...t].map(e=>Math.round(e.getBoundingClientRect().height)))}var q,J,Y,X,Z,Q,$;function init_overview_stories(){return(init_overview_stories=e((()=>{n(),re(),init__virtual_angular_jit_style_inline_fd8ffdcc6f189ae4(),te(),l(),r(),G(),ee(),x(),v(),C(),y(),E(),T(),k(),se(),M(),P(),H(),I(),B(),L(),t(),{expect:q,within:J}=__STORYBOOK_MODULE_TEST__,Y=class OverviewStory{ownShapes=s(!1,{transform:c});fields=g(oe({name:`Ada Lovelace`,email:`ada`,reference:`LV-2041`,agency:`Closed until spring`,arrival:`2026-12-21`,country:`fr`,guests:null,plan:`week`,breakfast:!0,reminders:!0,budget:60}),e=>{h(e.name),u(e.email),d(e.reference),p(e.agency),f(e.budget,100)});constructor(){this.fields.email().markAsTouched()}static ctorParameters=()=>[];static propDecorators={ownShapes:[{type:o,args:[{isSignal:!0,alias:`ownShapes`,required:!1}]}]}},Y=ne([ae({selector:`lv-overview-story`,changeDetection:ie.OnPush,host:{"[class.own-shapes]":`ownShapes()`},imports:[U,R,m,S,b,w,_,A,O,D,j,N,F,V,z],template:`
    <div class="story-row">
      <button lvButton type="button" size="sm">Small</button>
      <button lvButton type="button">Primary</button>
      <button lvButton type="button" size="lg">Large</button>
      <button lvButton type="button" variant="secondary">Secondary</button>
      <button lvButton type="button" variant="ghost">Ghost</button>
      <button lvButton type="button" variant="danger">Danger</button>
      <button lvButton type="button" disabled>Disabled</button>
      <lv-spinner />
      <lv-tag>Neutral</lv-tag>
      <lv-tag tone="accent">Accent</lv-tag>
      <lv-tag tone="success">Success</lv-tag>
      <lv-tag tone="warning">Warning</lv-tag>
    </div>

    <div class="story-columns">
      <div class="story-fields">
        <lv-form-field hint="As on your passport">
          <lv-label>Name</lv-label>
          <input lvInput [formField]="fields.name" />
        </lv-form-field>
        <lv-form-field>
          <lv-label>Email</lv-label>
          <input lvInput type="email" [formField]="fields.email" />
        </lv-form-field>
        <lv-form-field>
          <lv-label>Reference</lv-label>
          <input lvInput [formField]="fields.reference" />
        </lv-form-field>
        <lv-form-field>
          <lv-label>Agency</lv-label>
          <input lvInput [formField]="fields.agency" />
        </lv-form-field>
        <lv-form-field>
          <lv-label>Arrival</lv-label>
          <input lvInput type="date" [formField]="fields.arrival" />
        </lv-form-field>
        <lv-form-field>
          <lv-label>Country</lv-label>
          <lv-select [formField]="fields.country">
            <lv-option value="fr" label="France" />
            <lv-option value="nz" label="New Zealand" />
          </lv-select>
        </lv-form-field>
      </div>

      <lv-card>
        <h3 card-header>In a card</h3>
        <div class="story-fields">
          <lv-form-field hint="Between 1 and 10">
            <lv-label>Guests</lv-label>
            <input lvInput type="number" placeholder="How many" [formField]="fields.guests" />
          </lv-form-field>
          <lv-form-field>
            <lv-label>Plan</lv-label>
            <lv-radio-group [formField]="fields.plan">
              <lv-radio value="day">Per day</lv-radio>
              <lv-radio value="week">Per week</lv-radio>
            </lv-radio-group>
          </lv-form-field>
          <lv-form-field>
            <lv-checkbox
              ><input type="checkbox" [formField]="fields.breakfast" />Breakfast</lv-checkbox
            >
          </lv-form-field>
          <lv-form-field>
            <lv-switch
              ><input type="checkbox" role="switch" [formField]="fields.reminders" />Send
              reminders</lv-switch
            >
          </lv-form-field>
          <lv-form-field>
            <lv-label>Budget</lv-label>
            <lv-slider><input type="range" [formField]="fields.budget" /></lv-slider>
          </lv-form-field>
        </div>
      </lv-card>
    </div>
  `,styles:[K]})],Y),X=a.meta({title:`Theming/Overview`,decorators:[i({imports:[Y]})],parameters:{docs:{description:{component:"Every colour of a look on one page. Switch **Theme**, **Feel** and **Scheme** in the toolbar: with the\nFallback look, the components follow the page's `color-scheme`."}},controls:{disable:!0}},render:()=>({template:`<lv-overview-story />`})}),Z=X.story({play:async({canvasElement:e})=>{await q(J(e).getByLabelText(/^Email/)).toBeInvalid(),await q(boxHeights(e)).toEqual(new Set([W().fieldHeight]))}}),Q=X.story({render:()=>({template:`<lv-overview-story ownShapes />`}),play:async({canvas:e,canvasElement:t})=>{let styleOf=e=>getComputedStyle(t.querySelector(e)),button=t=>getComputedStyle(e.getByRole(`button`,{name:t}));await q(boxHeights(t)).toEqual(new Set([48])),await q(styleOf(`.lv-form-field__box`).borderRadius).toBe(`16px`),await q(styleOf(`.lv-form-field__box`).paddingInline).toBe(`20px`),await q(styleOf(`.lv-label`).fontWeight).toBe(`500`),await q(button(`Primary`).padding).toBe(`12px 24px`),await q(button(`Small`).padding).toBe(`7.2px 16.8px`),await q(button(`Large`).padding).toBe(`16.8px 33.6px`),await q(button(`Primary`).borderRadius).toBe(`20px`),await q(button(`Primary`).fontFamily).toContain(`Georgia`),await q(button(`Primary`).fontWeight).toBe(`500`);let n=styleOf(`.lv-card`);await q(n.padding).toBe(`32px`),await q(n.borderRadius).toBe(`24px`),await q(n.boxShadow).toContain(`28px`),await q(n.backgroundColor).toMatch(/\/ 0\.8\)$/),await q(n.backdropFilter).toBe(`blur(18px)`);let r=getComputedStyle(e.getByRole(`heading`,{name:`In a card`}));await q([r.fontFamily,r.fontWeight]).toEqual([`Verdana, sans-serif`,`400`]),await q(styleOf(`.lv-tag`).borderRadius).toBe(`10px`),await q(styleOf(`.lv-slider__track`).borderRadius).toBe(`30px`),await q(styleOf(`.lv-switch input`).borderRadius).toBe(`30px`)}}),$=[`Overview`,`OwnShapes`],Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByLabelText(/^Email/)).toBeInvalid();
    await expect(boxHeights(canvasElement)).toEqual(new Set([pageFeel().fieldHeight]));
  },
})`,...Z.input.parameters?.docs?.source}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => ({ template: \`<lv-overview-story ownShapes />\` }),
  play: async ({ canvas, canvasElement }) => {
    const styleOf = (selector: string) =>
      getComputedStyle(canvasElement.querySelector(selector) as Element);
    const button = (name: string) => getComputedStyle(canvas.getByRole('button', { name }));

    await expect(boxHeights(canvasElement)).toEqual(new Set([48]));
    await expect(styleOf('.lv-form-field__box').borderRadius).toBe('16px');
    await expect(styleOf('.lv-form-field__box').paddingInline).toBe('20px');
    await expect(styleOf('.lv-label').fontWeight).toBe('500');

    await expect(button('Primary').padding).toBe('12px 24px');
    await expect(button('Small').padding).toBe('7.2px 16.8px');
    await expect(button('Large').padding).toBe('16.8px 33.6px');
    await expect(button('Primary').borderRadius).toBe('20px');
    await expect(button('Primary').fontFamily).toContain('Georgia');
    await expect(button('Primary').fontWeight).toBe('500');

    const card = styleOf('.lv-card');
    await expect(card.padding).toBe('32px');
    await expect(card.borderRadius).toBe('24px');
    await expect(card.boxShadow).toContain('28px');
    await expect(card.backgroundColor).toMatch(/\\/ 0\\.8\\)$/);
    await expect(card.backdropFilter).toBe('blur(18px)');
    const title = getComputedStyle(canvas.getByRole('heading', { name: 'In a card' }));
    await expect([title.fontFamily, title.fontWeight]).toEqual(['Verdana, sans-serif', '400']);

    await expect(styleOf('.lv-tag').borderRadius).toBe('10px');
    await expect(styleOf('.lv-slider__track').borderRadius).toBe('30px');
    await expect(styleOf('.lv-switch input').borderRadius).toBe('30px');
  },
})`,...Q.input.parameters?.docs?.source},description:{story:`The same page with every shape Token set, as a **Feel** does. The switch and the slider stay round.`,...Q.input.parameters?.docs?.description}}}})))()}init_overview_stories();export{Z as Overview,Q as OwnShapes,$ as __namedExportsOrder};