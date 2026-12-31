import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,_ as i,b as a,i as o,k as s,m as ee,n as te,o as c,p as l,t as ne,x as re,y as ie}from"./preview-CdbOqF7X.js";import{A as ae,An as u,In as oe,J as d,Y as f,en as p,et as se,j as ce}from"./angular-platform-_brtoaXa.js";import{a as le,f as m,i as ue,l as h,r as de,t as g,v as _}from"./signals-UPs_Z6AZ.js";import{a as v,n as et,o as y,t as b}from"./form-field.component-2SF8gEf3.js";import{n as tt,t as x}from"./checkbox.component-DznGyC2J.js";import{n as nt,t as S}from"./input.component-D4vsnIjE.js";import{i as rt,n as it,r as at,t as ot}from"./radio.component-BbdcFNPR.js";import{i as st,n as ct,r as C,t as w}from"./select.component-C2WRLjB4.js";import{n as lt,t as T}from"./slider.component-DqmtyK0y.js";import{n as ut,t as dt}from"./switch.component-6r3Nj8_h.js";import{n as en,t as E}from"./photo-card.component-CfR6yg1f.js";import{i as D,n as O,r as k,t as tn}from"./tag.component-7rTkhRwd.js";import{n as nn,t as A}from"./button.component-BhO_D_7z.js";import{a as rn,i as an,n as on,r as sn}from"./photo-loader-C7tFd2Up.js";import{n as cn,t as ln}from"./look-sample-yzFqX6Br.js";var j;function init__virtual_angular_jit_style_inline_7fd8bb157e3d1228(){return(init__virtual_angular_jit_style_inline_7fd8bb157e3d1228=e((()=>{j=`
    :host {
      position: relative;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
      gap: 1.5rem;
      align-content: start;
      /* Room for the open list. */
      padding: 2rem 2rem 13rem;
    }
    .pictures {
      position: absolute;
      inset: 0;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-auto-rows: 1fr;
    }
    .pictures img {
      inline-size: 100%;
      block-size: 100%;
      min-block-size: 0;
      object-fit: cover;
    }
    lv-card,
    .column {
      position: relative;
    }
    .fields,
    .column {
      display: grid;
      gap: 1rem;
      align-content: start;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      align-items: center;
    }
  `})))()}var M;function init__virtual_angular_jit_style_inline_610239dc63917dc5(){return(init__virtual_angular_jit_style_inline_610239dc63917dc5=e((()=>{M=`
    .fields {
      display: grid;
      gap: 1rem;
    }
    .pair {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem 1.5rem;
      align-items: center;
    }
  `})))()}var N;function init__virtual_angular_jit_style_inline_1d7be857d30e7897(){return(init__virtual_angular_jit_style_inline_1d7be857d30e7897=e((()=>{N=`
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
      gap: 1.5rem;
      align-items: start;
      padding: 1.5rem;
    }
    .column {
      display: grid;
      gap: 1.5rem;
      justify-items: start;
    }
    .column > lv-card {
      justify-self: stretch;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-block-start: 1.5rem;
    }
    p {
      margin: 0;
      line-height: 1.5;
    }
    a {
      color: inherit;
      text-decoration: none;
    }
    a:focus-visible {
      outline: 2px solid var(--lv-accent, light-dark(#32353c, #f5f5f5));
      outline-offset: 2px;
    }
  `})))()}function corners(e,t){return[`.lv-card`,`.lv-form-field__box`,`.lv-btn`].map(n=>{let r=e.querySelector(`lv-look-sample${t} ${n}`);return getComputedStyle(r).borderRadius})}function shadowsOf(e){let{boxShadow:t}=getComputedStyle(e);return[...t.matchAll(/(-?[\d.]+px) (-?[\d.]+px) (-?[\d.]+px) (-?[\d.]+px)/g)].filter(([,e,t])=>e!==`0px`||t!==`0px`).map(([e])=>e)}var P,F,I,L,R,z,B,V,statesIn,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_feels_stories(){return(init_feels_stories=e((()=>{n(),oe(),init__virtual_angular_jit_style_inline_7fd8bb157e3d1228(),init__virtual_angular_jit_style_inline_610239dc63917dc5(),init__virtual_angular_jit_style_inline_1d7be857d30e7897(),ae(),le(),r(),re(),cn(),sn(),o(),ne(),ie(),tt(),et(),nt(),y(),it(),rt(),st(),ct(),lt(),ut(),nn(),D(),en(),O(),t(),{expect:P,userEvent:F,waitFor:I,within:L}=__STORYBOOK_MODULE_TEST__,R=`
  .samples {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
  }
`,z=class GlassStory{pictures=on.map(an);fields=_(p({name:`Ada Lovelace`,email:`ada`,reference:`LV-2041`,budget:60,breakfast:!0,country:`is`}),e=>{ue(e.email),h(e.reference)});constructor(){this.fields.email().markAsTouched()}static ctorParameters=()=>[]},z=u([f({selector:`lv-glass-story`,changeDetection:d.OnPush,imports:[A,k,g,x,b,S,v,C,w,T,E,tn],providers:[rn()],template:`
    <div class="pictures">
      @for (picture of pictures; track picture) {
        <img alt="" [src]="picture" />
      }
    </div>
    <lv-card>
      <h3 card-header>Book a stay</h3>
      <div class="fields">
        <lv-form-field hint="As on your passport">
          <lv-label>Name</lv-label>
          <input lvInput [formField]="fields.name" />
        </lv-form-field>
        <lv-form-field>
          <lv-label>Email</lv-label>
          <input lvInput type="email" [formField]="fields.email" />
        </lv-form-field>
        <lv-form-field hint="Can't be changed">
          <lv-label>Reference</lv-label>
          <input lvInput [formField]="fields.reference" />
        </lv-form-field>
        <lv-form-field>
          <lv-label>Budget</lv-label>
          <lv-slider><input type="range" [formField]="fields.budget" /></lv-slider>
        </lv-form-field>
        <lv-checkbox><input type="checkbox" [formField]="fields.breakfast" />Breakfast</lv-checkbox>
        <div class="row">
          <button lvButton type="button">Book</button>
          <button lvButton type="button" variant="secondary">Save</button>
          <button lvButton type="button" variant="ghost">Cancel</button>
        </div>
      </div>
    </lv-card>
    <div class="column">
      <lv-card [interactive]="true">
        <div class="row">
          <lv-tag>Neutral</lv-tag>
          <lv-tag tone="accent">Accent</lv-tag>
          <lv-tag tone="highlight">Highlight</lv-tag>
          <lv-tag tone="success">Success</lv-tag>
          <lv-tag tone="danger">Danger</lv-tag>
        </div>
      </lv-card>
      <lv-photo-card
        src="lake"
        alt="A lake below mountains"
        caption="Mountain lake"
        meta="1.2 MB"
        aspectRatio="3 / 2"
        sizes="20rem"
      />
      <lv-card>
        <lv-form-field>
          <lv-label>Country</lv-label>
          <lv-select [formField]="fields.country">
            <lv-option value="fr" label="France" />
            <lv-option value="is" label="Iceland" />
            <lv-option value="nz" label="New Zealand" />
            <lv-option value="pe" label="Peru" />
          </lv-select>
        </lv-form-field>
      </lv-card>
    </div>
  `,styles:[j]})],z),B=`
  .states {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
    gap: 1.5rem;
    padding: 1.5rem;
  }
`,V=[`As usual`,`Error`,`Read-only`,`Disabled`],statesIn=e=>({props:{states:V},template:`
    <div class="states" data-lv-feel="${e}">
      @for (state of states; track state) {
        <lv-states-story [state]="state" />
      }
    </div>
  `,styles:[B]}),H=class StatesStory{state=ce(`As usual`);fields=_(p({name:`Ada Lovelace`,country:`is`,breakfast:!0,parking:!1,news:!0,offers:!1,bed:`one`,budget:60}),e=>{de(e,()=>this.state()===`Disabled`),h(e,()=>this.state()===`Read-only`);let wrong=()=>this.state()===`Error`?{kind:`taken`,message:`Choose another one`}:null;m(e.name,wrong),m(e.country,wrong),m(e.breakfast,wrong),m(e.parking,wrong),m(e.news,wrong),m(e.offers,wrong),m(e.bed,wrong),m(e.budget,wrong)});constructor(){for(let e of[this.fields.name,this.fields.country,this.fields.breakfast,this.fields.parking,this.fields.news,this.fields.offers,this.fields.bed,this.fields.budget])e().markAsTouched()}static ctorParameters=()=>[];static propDecorators={state:[{type:se,args:[{isSignal:!0,alias:`state`,required:!1}]}]}},H=u([f({selector:`lv-states-story`,changeDetection:d.OnPush,imports:[A,k,g,x,b,S,v,C,ot,at,w,T,dt],template:`
    <lv-card>
      <h3 card-header>{{ state() }}</h3>
      <div class="fields">
        <lv-form-field>
          <lv-label>Name</lv-label>
          <input lvInput [formField]="fields.name" />
        </lv-form-field>
        <lv-form-field>
          <lv-label>Country</lv-label>
          <lv-select [formField]="fields.country">
            <lv-option value="is" label="Iceland" />
            <lv-option value="nz" label="New Zealand" />
          </lv-select>
        </lv-form-field>
        <div class="pair">
          <lv-form-field>
            <lv-checkbox
              ><input type="checkbox" [formField]="fields.breakfast" />Breakfast</lv-checkbox
            >
          </lv-form-field>
          <lv-form-field>
            <lv-checkbox><input type="checkbox" [formField]="fields.parking" />Parking</lv-checkbox>
          </lv-form-field>
          <lv-form-field>
            <lv-switch
              ><input type="checkbox" role="switch" [formField]="fields.news" />News</lv-switch
            >
          </lv-form-field>
          <lv-form-field>
            <lv-switch
              ><input type="checkbox" role="switch" [formField]="fields.offers" />Offers</lv-switch
            >
          </lv-form-field>
        </div>
        <lv-form-field>
          <lv-label>Bed</lv-label>
          <lv-radio-group [formField]="fields.bed">
            <lv-radio value="one">One large</lv-radio>
            <lv-radio value="two">Two small</lv-radio>
          </lv-radio-group>
        </lv-form-field>
        <lv-form-field>
          <lv-label>Budget</lv-label>
          <lv-slider><input type="range" [formField]="fields.budget" /></lv-slider>
        </lv-form-field>
        @if (state() === 'As usual' || state() === 'Disabled') {
          <div class="row">
            <button lvButton type="button" [disabled]="state() === 'Disabled'">Book</button>
            <button lvButton type="button" variant="secondary" [disabled]="state() === 'Disabled'">
              Save
            </button>
            <button lvButton type="button" variant="danger" [disabled]="state() === 'Disabled'">
              Delete
            </button>
          </div>
        }
      </div>
    </lv-card>
  `,styles:[M]})],H),U=te.meta({title:`Theming/Feels`,decorators:[s({imports:[H,z,ln]})],parameters:{docs:{description:{component:`Every feel, in light and in dark, in the colours of the toolbar's **Theme** (the Default theme is dark only). Each sample is a part
of the page that names its own feel and scheme, so the toolbar's **Feel** and **Scheme** change
nothing here:

\`\`\`html
<section data-lv-feel="soft">…</section>
\`\`\`

To see a component's states in a feel, open its own stories and use the **Feel** switch.`}},controls:{disable:!0},layout:`fullscreen`}}),W=U.story({render:()=>({props:{samples:ee.flatMap(e=>i.map(t=>({name:e,scheme:t,heading:`${l[e].title}, ${t}`,backdrop:e===`glass`?a:null})))},template:`
      <div class="samples">
        @for (sample of samples; track sample.heading) {
          <lv-look-sample
            [attr.data-lv-feel]="sample.name"
            [style.color-scheme]="sample.scheme"
            [style.background]="sample.backdrop"
            [heading]="sample.heading"
          />
        }
      </div>
    `,styles:[R]}),play:async({canvasElement:e})=>{await P(corners(e,`[data-lv-feel="crisp"]`)).toEqual([`12px`,`6px`,`6px`]),await P(corners(e,`[data-lv-feel="soft"]`)).toEqual([`24px`,`16px`,`999px`]),await P(corners(e,`[data-lv-feel="glass"]`)).toEqual([`22.4px`,`14.4px`,`999px`]),await P(corners(e,`[data-lv-feel="plush"]`)).toEqual([`32px`,`20px`,`999px`]),await P(corners(e,`[data-lv-feel="bold"]`)).toEqual([`6px`,`4px`,`4px`]),await P(corners(e,`[data-lv-feel="editorial"]`)).toEqual([`0px`,`0px`,`0px`]);let t=matchMedia(`(max-width: 600px)`).matches?`25.6px`:`35.2px`;await P(corners(e,`[data-lv-feel="lumen"]`)).toEqual([t,`20px`,`999px`])}}),G=U.story({render:()=>({props:{schemes:i},template:`
      <div class="samples">
        @for (scheme of schemes; track scheme) {
          <lv-glass-story data-lv-feel="glass" [style.color-scheme]="scheme" />
        }
      </div>
    `,styles:[R]}),play:async({canvasElement:e})=>{let t=e.querySelector(`.lv-card`);await P(getComputedStyle(t).backdropFilter).toBe(`blur(18px)`),await P(getComputedStyle(t).backgroundColor).toMatch(/\/ 0\.8\)$/),t.getBoundingClientRect(),await document.fonts.ready;for(let t of e.querySelectorAll(`lv-glass-story`)){let e=L(t).getByRole(`combobox`,{name:`Country`});await F.click(e);let n=await I(()=>{let e=t.querySelector(`.lv-list`);if(!e)throw Error(`The list is not open`);return e}),r=e.closest(`.lv-form-field__box`);await I(()=>{let[e,t]=[n,r].map(e=>e.getBoundingClientRect());P(Math.abs(e.left-t.left)).toBeLessThanOrEqual(1);let i=Math.max(e.top-t.bottom,t.top-e.bottom);P(i).toBeGreaterThanOrEqual(0),P(i).toBeLessThan(12)}),await P(getComputedStyle(n).backdropFilter).toBe(`blur(18px)`)}}}),K=U.story({render:()=>statesIn(`plush`),play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`lv-states-story`)],n=[`.lv-form-field__box`,`.lv-checkbox input`,`.lv-switch input`,`.lv-slider__track`];for(let[e,r]of V.entries()){let i=r===`Read-only`||r===`Disabled`;for(let a of n){let n=shadowsOf(t[e].querySelector(a));await P(n.length>0,`${r}, ${a}`).toBe(!i)}}let r=t[V.indexOf(`Error`)];for(let e of[...n.slice(0,3),`.lv-radio input`]){let{boxShadow:t}=getComputedStyle(r.querySelector(e));await P(t,e).toMatch(/^[^,]*\([^)]*\) 0px 0px 0px 1px inset/)}await P(shadowsOf(r.querySelector(`.lv-checkbox input`))).toHaveLength(3);let buttonOf=e=>t[V.indexOf(e)].querySelector(`.lv-btn`),[i,a]=[buttonOf(`As usual`),buttonOf(`Disabled`)];await P(shadowsOf(i)).toHaveLength(3),await P(shadowsOf(a)).toEqual([]),await P(a.getBoundingClientRect().height).toBe(i.getBoundingClientRect().height)}}),q=U.story({parameters:{example:{template:`<lv-card data-lv-feel="bold">
  <h3 card-header>Your stay</h3>
  <p>Two nights in Reykjavik, breakfast included.</p>
  <button lvButton type="button">Book</button>
</lv-card>`}},render:()=>statesIn(`bold`),play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`lv-states-story`)],partOf=(e,n)=>t[V.indexOf(e)].querySelector(n),n=c(getComputedStyle(partOf(`As usual`,`.lv-card`)).color);for(let e of[`.lv-card`,`.lv-form-field__box`,`.lv-btn`]){let{borderTopWidth:t,borderTopColor:r}=getComputedStyle(partOf(`As usual`,e));await P([t,c(r)],e).toEqual([`2px`,n])}for(let e of[`.lv-card`,`.lv-btn`])await P(shadowsOf(partOf(`As usual`,e)),e).toEqual([`4px 4px 0px 0.4px`]);await P(getComputedStyle(partOf(`Disabled`,`.lv-btn`)).boxShadow).not.toMatch(/ [1-9]/)}}),J=U.story({parameters:{example:{template:`<lv-card data-lv-feel="editorial">
  <h3 card-header>Your stay</h3>
  <p>Two nights in Reykjavik, breakfast included.</p>
  <button lvButton type="button">Book</button>
</lv-card>`}},render:()=>statesIn(`editorial`),play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`lv-states-story`)],styleOf=(e,n)=>getComputedStyle(t[V.indexOf(e)].querySelector(n)),n=styleOf(`As usual`,`.lv-card`);await P(n.borderWidth).toBe(`4px 0px 1px`),await P(c(n.borderTopColor)).toBe(c(n.color));for(let e of V){let{borderWidth:t,borderBottomStyle:n}=styleOf(e,`.lv-form-field__box`);await P(t,e).toBe(`0px 0px 1px`),await P(n,e).toBe(e===`Read-only`?`dashed`:`solid`)}await P(styleOf(`Error`,`.lv-form-field__box`).boxShadow).toMatch(/\) 0px -1px 0px 0px inset/),await P(c(styleOf(`Read-only`,`.lv-form-field__box`).backgroundColor)).toBe(c(`transparent`))}}),Y=`<lv-card>
  <h3 card-header>Plan a trip</h3>
  <lv-form-field hint="A place, a season or a wish">
    <lv-label>What do you have in mind?</lv-label>
    <textarea lvInput rows="4" placeholder="Four days by the sea" [formField]="fields.wish"></textarea>
  </lv-form-field>
  <div class="row">
    <button lvButton type="button">Start</button>
    <button lvButton type="button" variant="secondary">Cancel</button>
  </div>
</lv-card>
<div class="column">
  <button lvButton type="button" variant="secondary">
    Let us choose for you <span button-action>Try it <span aria-hidden="true">→</span></span>
  </button>
  <lv-card [interactive]="true">
    <h3 card-header><a href="#iceland">Iceland in winter <span aria-hidden="true">→</span></a></h3>
    <p>Six days of hot springs and northern lights.</p>
  </lv-card>
  <lv-card>
    <h3 card-header>Your last trip</h3>
    <lv-card><p>A card inside a card has no frame.</p></lv-card>
  </lv-card>
</div>`,X=class LightStory{fields=_(p({wish:``}))},X=u([f({selector:`lv-light-story`,changeDetection:d.OnPush,imports:[A,k,g,b,S,v],template:Y,styles:[N]})],X),Z=U.story({decorators:[s({imports:[X]})],parameters:{example:{template:Y}},render:()=>({template:`<lv-light-story data-lv-feel="lumen" />`}),play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=t.querySelector(`.lv-card__light`);await P(r).not.toBeVisible();let i=e.getByRole(`link`,{name:/Iceland/});for(;document.activeElement!==i;)await n.tab();await I(()=>P(r).toBeVisible()),matchMedia(`(hover: hover)`).matches&&await P(getComputedStyle(r).animationIterationCount).toBe(`1.56`),i.blur();let[a,o]=[`Your last trip`,`A card inside a card has no frame.`].map(t=>getComputedStyle(e.getByText(t).closest(`lv-card`)).paddingTop);await P(parseFloat(a)).toBeGreaterThan(parseFloat(o))}}),Q=U.story({parameters:{example:{template:`<lv-card data-lv-feel="lumen">
  <h3 card-header>Your stay</h3>
  <p>Two nights in Reykjavik, breakfast included.</p>
  <button lvButton type="button">Book</button>
</lv-card>`}},render:()=>statesIn(`lumen`)}),$=[`Feels`,`GlassOverPictures`,`PlushStates`,`BoldStates`,`EditorialStates`,`LumenLight`,`LumenStates`],W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => ({
    props: {
      samples: FEEL_NAMES.flatMap((name) =>
        SCHEME_NAMES.map((scheme) => ({
          name,
          scheme,
          heading: \`\${FEELS[name].title}, \${scheme}\`,
          backdrop: name === 'glass' ? COLORFUL_PAGE : null,
        })),
      ),
    },
    template: \`
      <div class="samples">
        @for (sample of samples; track sample.heading) {
          <lv-look-sample
            [attr.data-lv-feel]="sample.name"
            [style.color-scheme]="sample.scheme"
            [style.background]="sample.backdrop"
            [heading]="sample.heading"
          />
        }
      </div>
    \`,
    styles: [STYLES],
  }),
  // In the look whose page is Soft, this also checks that Crisp takes nothing from it.
  play: async ({ canvasElement }) => {
    await expect(corners(canvasElement, '[data-lv-feel="crisp"]')).toEqual(['12px', '6px', '6px']);
    await expect(corners(canvasElement, '[data-lv-feel="soft"]')).toEqual([
      '24px',
      '16px',
      '999px',
    ]);
    await expect(corners(canvasElement, '[data-lv-feel="glass"]')).toEqual([
      '22.4px',
      '14.4px',
      '999px',
    ]);
    await expect(corners(canvasElement, '[data-lv-feel="plush"]')).toEqual([
      '32px',
      '20px',
      '999px',
    ]);
    await expect(corners(canvasElement, '[data-lv-feel="bold"]')).toEqual(['6px', '4px', '4px']);
    await expect(corners(canvasElement, '[data-lv-feel="editorial"]')).toEqual([
      '0px',
      '0px',
      '0px',
    ]);
    // A narrow window makes the card's corners smaller, as its frame.
    const card = matchMedia('(max-width: 600px)').matches ? '25.6px' : '35.2px';
    await expect(corners(canvasElement, '[data-lv-feel="lumen"]')).toEqual([card, '20px', '999px']);
  },
})`,...W.input.parameters?.docs?.source}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => ({
    props: { schemes: SCHEME_NAMES },
    template: \`
      <div class="samples">
        @for (scheme of schemes; track scheme) {
          <lv-glass-story data-lv-feel="glass" [style.color-scheme]="scheme" />
        }
      </div>
    \`,
    styles: [STYLES],
  }),
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('.lv-card') as Element;
    await expect(getComputedStyle(card).backdropFilter).toBe('blur(18px)');
    await expect(getComputedStyle(card).backgroundColor).toMatch(/\\/ 0\\.8\\)$/);

    // A font that arrives while a list is open moves the fields. Measuring starts the fonts' loading.
    card.getBoundingClientRect();
    await document.fonts.ready;

    // The card's blur makes it hold its fixed content: the list must still open at its field.
    for (const sample of canvasElement.querySelectorAll<HTMLElement>('lv-glass-story')) {
      const combobox = within(sample).getByRole('combobox', { name: 'Country' });
      await userEvent.click(combobox);
      const list = await waitFor(() => {
        const found = sample.querySelector('.lv-list');
        if (!found) throw new Error('The list is not open');
        return found;
      });
      const field = combobox.closest('.lv-form-field__box') as Element;
      await waitFor(() => {
        const [popup, box] = [list, field].map((element) => element.getBoundingClientRect());
        void expect(Math.abs(popup.left - box.left)).toBeLessThanOrEqual(1);
        // It opens above the field when there is too little room below, as in a short window.
        const gap = Math.max(popup.top - box.bottom, box.top - popup.bottom);
        void expect(gap).toBeGreaterThanOrEqual(0);
        void expect(gap).toBeLessThan(12);
      });
      await expect(getComputedStyle(list).backdropFilter).toBe('blur(18px)');
    }
  },
})`,...G.input.parameters?.docs?.source},description:{story:`Glass is made for a page that isn't plain: cards, photo cards and popups let what is behind them
through, blurred. Fields, tags and filled buttons keep their own. The text on a card takes more of
the text colour, so it stays readable over any picture.

This story always shows Glass, so the toolbar's **Feel** changes only the page around it. To compare the
feels, open **Theming/Overview**.`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => statesIn('plush'),
  play: async ({ canvasElement }) => {
    const samples = [...canvasElement.querySelectorAll('lv-states-story')];
    const parts = [
      '.lv-form-field__box',
      '.lv-checkbox input',
      '.lv-switch input',
      '.lv-slider__track',
    ];
    for (const [i, state] of STATES.entries()) {
      const flat = state === 'Read-only' || state === 'Disabled';
      for (const part of parts) {
        const depth = shadowsOf(samples[i].querySelector(part) as Element);
        await expect(depth.length > 0, \`\${state}, \${part}\`).toBe(!flat);
      }
    }
    // In error, a ring comes before the depth. What is ticked stays raised, which takes three shadows, not
    // two: the one outside is there but transparent, as it would glow in the colour of the tick.
    const error = samples[STATES.indexOf('Error')];
    for (const part of [...parts.slice(0, 3), '.lv-radio input']) {
      const { boxShadow } = getComputedStyle(error.querySelector(part) as Element);
      await expect(boxShadow, part).toMatch(/^[^,]*\\([^)]*\\) 0px 0px 0px 1px inset/);
    }
    await expect(shadowsOf(error.querySelector('.lv-checkbox input') as Element)).toHaveLength(3);

    const buttonOf = (state: (typeof STATES)[number]) =>
      samples[STATES.indexOf(state)].querySelector('.lv-btn') as Element;
    const [book, disabledBook] = [buttonOf('As usual'), buttonOf('Disabled')];
    await expect(shadowsOf(book)).toHaveLength(3);
    await expect(shadowsOf(disabledBook)).toEqual([]);
    // It takes the room of the border that it has when it is disabled.
    await expect(disabledBook.getBoundingClientRect().height).toBe(
      book.getBoundingClientRect().height,
    );
  },
})`,...K.input.parameters?.docs?.source},description:{story:`In Plush, what you press looks like a pillow, and what you fill in is pressed into the page. The
lights and shades take the colours of the theme. What can't be used, or not changed, is flat.

This story always shows Plush, so the toolbar's **Feel** changes only the page around it. To compare the
feels, open **Theming/Overview**.`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    example: {
      template: \`<lv-card data-lv-feel="bold">
  <h3 card-header>Your stay</h3>
  <p>Two nights in Reykjavik, breakfast included.</p>
  <button lvButton type="button">Book</button>
</lv-card>\`,
    },
  },
  render: () => statesIn('bold'),
  play: async ({ canvasElement }) => {
    const samples = [...canvasElement.querySelectorAll('lv-states-story')];
    const partOf = (state: (typeof STATES)[number], part: string) =>
      samples[STATES.indexOf(state)].querySelector(part) as Element;
    const text = toRgb(getComputedStyle(partOf('As usual', '.lv-card')).color);
    for (const part of ['.lv-card', '.lv-form-field__box', '.lv-btn']) {
      const { borderTopWidth, borderTopColor } = getComputedStyle(partOf('As usual', part));
      await expect([borderTopWidth, toRgb(borderTopColor)], part).toEqual(['2px', text]);
    }
    for (const part of ['.lv-card', '.lv-btn']) {
      await expect(shadowsOf(partOf('As usual', part)), part).toEqual(['4px 4px 0px 0.4px']);
    }
    await expect(getComputedStyle(partOf('Disabled', '.lv-btn')).boxShadow).not.toMatch(/ [1-9]/);
  },
})`,...q.input.parameters?.docs?.source},description:{story:`In Bold, buttons, cards and fields have a line of 2 pixels in the colour of the text, or red for an error. What
stands on the page casts a hard shadow: cards, lists and buttons. A button that you press goes down onto
the page. One that can't be used has no shadow.

This story always shows Bold, so the toolbar's **Feel** changes only the page around it. To compare the
feels, open **Theming/Overview**.`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    example: {
      template: \`<lv-card data-lv-feel="editorial">
  <h3 card-header>Your stay</h3>
  <p>Two nights in Reykjavik, breakfast included.</p>
  <button lvButton type="button">Book</button>
</lv-card>\`,
    },
  },
  render: () => statesIn('editorial'),
  play: async ({ canvasElement }) => {
    const samples = [...canvasElement.querySelectorAll('lv-states-story')];
    const styleOf = (state: (typeof STATES)[number], part: string) =>
      getComputedStyle(samples[STATES.indexOf(state)].querySelector(part) as Element);

    const card = styleOf('As usual', '.lv-card');
    await expect(card.borderWidth).toBe('4px 0px 1px');
    await expect(toRgb(card.borderTopColor)).toBe(toRgb(card.color));
    for (const state of STATES) {
      const { borderWidth, borderBottomStyle } = styleOf(state, '.lv-form-field__box');
      await expect(borderWidth, state).toBe('0px 0px 1px');
      await expect(borderBottomStyle, state).toBe(state === 'Read-only' ? 'dashed' : 'solid');
    }
    // The line of an error is twice as thick, below only.
    await expect(styleOf('Error', '.lv-form-field__box').boxShadow).toMatch(
      /\\) 0px -1px 0px 0px inset/,
    );
    await expect(toRgb(styleOf('Read-only', '.lv-form-field__box').backgroundColor)).toBe(
      toRgb('transparent'),
    );
  },
})`,...J.input.parameters?.docs?.source},description:{story:`In Editorial, lines and space do the work of corners and shadows. A card has a rule on top and no sides, and a field is
a tint with a line below: thicker under the pointer and for an error, dashed and without the tint when it can only be
read. A list that opens has a second line around it.

This story always shows Editorial, so the toolbar's **Feel** changes only the page around it. To compare the
feels, open **Theming/Overview**.`,...J.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [moduleMetadata({ imports: [LightStory] })],
  parameters: { example: { template: LIGHT_TEMPLATE } },
  render: () => ({ template: \`<lv-light-story data-lv-feel="lumen" />\` }),
  play: async ({ canvas, canvasElement, userEvent }) => {
    // The light of a clickable card also comes with the focus of what is in it. Only a class finds it.
    const light = canvasElement.querySelector('.lv-card__light')!;
    await expect(light).not.toBeVisible();
    const link = canvas.getByRole('link', { name: /Iceland/ });
    while (document.activeElement !== link) await userEvent.tab();
    await waitFor(() => expect(light).toBeVisible());
    // It passes once. A touch screen has a pass of its own.
    if (matchMedia('(hover: hover)').matches) {
      await expect(getComputedStyle(light).animationIterationCount).toBe('1.56');
    }
    link.blur();

    const [outer, nested] = ['Your last trip', 'A card inside a card has no frame.'].map(
      (text) => getComputedStyle(canvas.getByText(text).closest('lv-card')!).paddingTop,
    );
    await expect(parseFloat(outer)).toBeGreaterThan(parseFloat(nested));
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`Lumen is quiet until you reach for something. Point at the main button, the one with an action at its end, or the card that
can be clicked: a band of soft light passes through it. In a field the light comes in from the right and stays still while
you type. A plain secondary button has none.

The light takes its colours from the theme. For people who ask for less motion it is there, but still.

This story always shows Lumen, so the toolbar's **Feel** changes only the page around it. To compare the
feels, open **Theming/Overview**.`,...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    example: {
      template: \`<lv-card data-lv-feel="lumen">
  <h3 card-header>Your stay</h3>
  <p>Two nights in Reykjavik, breakfast included.</p>
  <button lvButton type="button">Book</button>
</lv-card>\`,
    },
  },
  render: () => statesIn('lumen'),
})`,...Q.input.parameters?.docs?.source},description:{story:`In Lumen, a field that is wrong, or that can't be changed, has no light. Each state also shows without it: an error by its
thicker, red outline, read-only by its dashed one and disabled by being pale.

This story always shows Lumen, so the toolbar's **Feel** changes only the page around it. To compare the
feels, open **Theming/Overview**.`,...Q.input.parameters?.docs?.description}}}})))()}init_feels_stories();export{q as BoldStates,J as EditorialStates,W as Feels,G as GlassOverPictures,Z as LumenLight,Q as LumenStates,K as PlushStates,$ as __namedExportsOrder};