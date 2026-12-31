import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{D as n,E as r,k as i,n as a,t as o}from"./preview-CdbOqF7X.js";import{A as s,An as c,In as l,J as u,Y as d,en as f,et as p,j as m,z as h}from"./angular-platform-_brtoaXa.js";import{a as g,o as _,s as v,t as y,v as b}from"./signals-UPs_Z6AZ.js";import{t as x}from"./autocomplete.component-DKGz0NGl.js";import{a as S,t as C}from"./form-field.component-2SF8gEf3.js";import{t as w}from"./checkbox-group.component-BzUXnJ7c.js";import{t as T}from"./input.component-D4vsnIjE.js";import{r as E,t as D}from"./radio.component-BbdcFNPR.js";import{r as O,t as k}from"./select.component-C2WRLjB4.js";import{t as A}from"./slider.component-DqmtyK0y.js";import{t as j}from"./switch.component-6r3Nj8_h.js";import{o as M,t as N}from"./public-api-D0Wv3wM9.js";import{t as P}from"./photo-card.component-CfR6yg1f.js";import{t as F}from"./photo-grid.component-CQcJfHl-.js";import{t as I}from"./tag.component-7rTkhRwd.js";import{t as L}from"./spinner.component-DfgCWVBy.js";import{t as R}from"./button.component-BhO_D_7z.js";import{a as z,r as B}from"./photo-loader-C7tFd2Up.js";var V;function init__virtual_angular_jit_style_inline_a2a943f02f0c163a(){return(init__virtual_angular_jit_style_inline_a2a943f02f0c163a=e((()=>{V=`
    :host {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      min-width: 0;
      padding: var(--lv-card-padding, var(--lv-space-xxl, 1.5rem));
      border: 1px solid var(--lv-border, light-dark(#d4d5d8, #44474e));
      border-radius: var(--lv-radius-card, 0.75rem);
      background: var(--lv-surface, light-dark(#ffffff, #232529));
      color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
      font-family: var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
    }
    h2 {
      margin: 0;
      font-size: 0.95rem;
      font-weight: 600;
    }
    a {
      color: var(--lv-accent, light-dark(#32353c, #f5f5f5));
      text-underline-offset: 0.2em;
    }
    a:not(:hover) {
      text-decoration-color: transparent;
    }
    a:focus-visible {
      outline: 2px solid var(--lv-accent, light-dark(#32353c, #f5f5f5));
      outline-offset: 3px;
      border-radius: 2px;
    }
  `})))()}var H;function init__virtual_angular_jit_style_inline_58c4f99f5d8242b9(){return(init__virtual_angular_jit_style_inline_58c4f99f5d8242b9=e((()=>{H=`
    .wall {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(17rem, 100%), 1fr));
      grid-auto-flow: dense;
      gap: 1rem;
    }
    @media (min-width: 44rem) {
      .tall {
        grid-row: span 2;
      }
      .wide {
        grid-column: span 2;
      }
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
  `})))()}var U=t({ComponentWall:()=>q,__namedExportsOrder:()=>J}),W,G,K,q,J;function init_introduction_stories(){return(init_introduction_stories=e((()=>{l(),init__virtual_angular_jit_style_inline_a2a943f02f0c163a(),init__virtual_angular_jit_style_inline_58c4f99f5d8242b9(),s(),g(),r(),M(),N(),B(),o(),W=class Tile{heading=m.required();docsId=m.required();docsUrl=h(()=>`./?path=/docs/${this.docsId()}--docs`);static propDecorators={heading:[{type:p,args:[{isSignal:!0,alias:`heading`,required:!0}]}],docsId:[{type:p,args:[{isSignal:!0,alias:`docsId`,required:!0}]}]}},W=c([d({selector:`lv-intro-tile`,changeDetection:u.OnPush,template:`
    <h2>
      <a target="_top" [href]="docsUrl()">{{ heading() }}</a>
    </h2>
    <ng-content />
  `,styles:[V]})],W),G=class Wall{albums=[`Lakes`,`Mountains`,`Travel`];shapes=[{label:`Square`,value:`1 / 1`},{label:`Wide`,value:`3 / 2`},{label:`Tall`,value:`4 / 5`}];percent=e=>`${Math.round(e*100)}%`;countries=[`Canada`,`France`,`Iceland`,`Japan`,`New Zealand`,`Norway`];newsOptions=[{value:`photos`,label:`New photos`},{value:`albums`,label:`New albums`},{value:`comments`,label:`Comments`}];photos=[{src:`summit`,alt:`A snowy summit`},{src:`coast`,alt:`A sailing boat off a sandy coast`},{src:`dunes`,alt:`Orange dunes under a low sun`},{src:`forest`,alt:`A forest`}];fields=b(f({albums:[`Lakes`,`Travel`],quality:.7,shared:!0,place:!1,country:`Iceland`,taken:`2026-09-14`,shape:`3 / 2`,news:[`photos`],title:`Evening lake`}),e=>{v(e.quality,.1),_(e.quality,1)})},G=c([d({selector:`lv-intro-wall`,changeDetection:u.OnPush,imports:[R,y,x,w,C,T,S,O,D,E,k,A,j,P,F,L,I,W],template:`
    <div class="wall">
      <lv-intro-tile class="tall" heading="Photo card" docsId="display-photo-card">
        <lv-photo-card
          src="aurora"
          alt="Green northern lights above dark mountains"
          caption="Northern lights"
          meta="5.1 MB"
          aspectRatio="1 / 1"
          sizes="20rem"
          [priority]="true"
        />
      </lv-intro-tile>
      <lv-intro-tile heading="Button" docsId="actions-button">
        <div class="row">
          <button lvButton type="button">Save</button>
          <button lvButton type="button" variant="secondary">Edit</button>
          <button lvButton type="button" variant="ghost">Undo</button>
        </div>
      </lv-intro-tile>
      <lv-intro-tile heading="Select" docsId="forms-select">
        <lv-form-field>
          <lv-label>Albums</lv-label>
          <lv-select multi [formField]="fields.albums">
            @for (album of albums; track album) {
              <lv-option [value]="album" [label]="album" />
            }
          </lv-select>
        </lv-form-field>
      </lv-intro-tile>
      <lv-intro-tile heading="Slider" docsId="forms-slider">
        <lv-form-field>
          <lv-label>Quality</lv-label>
          <lv-slider [displayWith]="percent">
            <input type="range" step="0.05" [formField]="fields.quality" />
          </lv-slider>
        </lv-form-field>
      </lv-intro-tile>
      <lv-intro-tile heading="Switch" docsId="forms-switch">
        <lv-switch
          ><input type="checkbox" role="switch" [formField]="fields.shared" />Share with
          everyone</lv-switch
        >
        <lv-switch
          ><input type="checkbox" role="switch" [formField]="fields.place" />Show the
          place</lv-switch
        >
      </lv-intro-tile>
      <lv-intro-tile class="wide" heading="Photo grid" docsId="display-photo-grid">
        <lv-photo-grid minColumnWidth="7rem">
          @for (photo of photos; track photo.src) {
            <lv-photo-card [src]="photo.src" [alt]="photo.alt" sizes="12rem" />
          }
        </lv-photo-grid>
      </lv-intro-tile>
      <lv-intro-tile heading="Autocomplete" docsId="forms-autocomplete">
        <lv-form-field hint="Type a letter, such as n">
          <lv-label>Country</lv-label>
          <lv-autocomplete [formField]="fields.country" [options]="countries" />
        </lv-form-field>
      </lv-intro-tile>
      <lv-intro-tile heading="Date and time" docsId="forms-date-and-time">
        <lv-form-field>
          <lv-label>Taken on</lv-label>
          <input lvInput type="date" [formField]="fields.taken" />
        </lv-form-field>
      </lv-intro-tile>
      <lv-intro-tile heading="Radio group" docsId="forms-radio-group">
        <lv-form-field>
          <lv-label>Shape</lv-label>
          <lv-radio-group [formField]="fields.shape">
            @for (shape of shapes; track shape.value) {
              <lv-radio [value]="shape.value">{{ shape.label }}</lv-radio>
            }
          </lv-radio-group>
        </lv-form-field>
      </lv-intro-tile>
      <lv-intro-tile heading="Checkbox group" docsId="forms-checkbox-group">
        <lv-form-field>
          <lv-label>Tell me about</lv-label>
          <lv-checkbox-group [items]="newsOptions" [formField]="fields.news" />
        </lv-form-field>
      </lv-intro-tile>
      <lv-intro-tile heading="Form field" docsId="forms-form-field">
        <lv-form-field hint="Shown under the photo">
          <lv-label>Title</lv-label>
          <input lvInput autocomplete="off" [formField]="fields.title" />
        </lv-form-field>
      </lv-intro-tile>
      <lv-intro-tile heading="Tag" docsId="display-tag">
        <div class="row">
          <lv-tag>Draft</lv-tag>
          <lv-tag tone="accent">Travel</lv-tag>
          <lv-tag tone="highlight">New</lv-tag>
          <lv-tag tone="success">Public</lv-tag>
          <lv-tag tone="warning">Large file</lv-tag>
          <lv-tag tone="danger">Upload failed</lv-tag>
          <lv-tag tone="info">Beta</lv-tag>
        </div>
      </lv-intro-tile>
      <lv-intro-tile heading="Spinner" docsId="display-spinner">
        <lv-spinner label="Loading photos" />
      </lv-intro-tile>
    </div>
  `,styles:[H]})],G),K=a.meta({parameters:{docs:{description:{component:`The live part of the introduction page, which shows it: left out of the public menu.`}}},title:`Internal/Introduction`,tags:[`internal`,`!manifest`],decorators:[n({providers:[z()]}),i({imports:[G]})]}),q=K.story({render:()=>({template:`<lv-intro-wall />`})}),J=[`ComponentWall`],q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => ({ template: '<lv-intro-wall />' }),
})`,...q.input.parameters?.docs?.source}}}})))()}export{init_introduction_stories as n,U as r,q as t};