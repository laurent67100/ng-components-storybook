import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{A as t,An as n,In as r,J as i,Y as a,en as o,et as s,j as c}from"./angular-platform-_brtoaXa.js";import{a as l,t as u,v as d}from"./signals-UPs_Z6AZ.js";import{a as f,n as p,o as m,t as h}from"./form-field.component-2SF8gEf3.js";import{n as g,t as _}from"./checkbox.component-DznGyC2J.js";import{n as v,t as y}from"./input.component-D4vsnIjE.js";import{n as b,t as x}from"./slider.component-DqmtyK0y.js";import{n as S,t as C}from"./switch.component-6r3Nj8_h.js";import{i as w,n as T,r as E,t as D}from"./tag.component-7rTkhRwd.js";import{n as O,t as k}from"./button.component-BhO_D_7z.js";var A;function init__virtual_angular_jit_style_inline_8112c1d7d7b58a9d(){return(init__virtual_angular_jit_style_inline_8112c1d7d7b58a9d=e((()=>{A=`
    :host {
      display: grid;
      gap: 1rem;
      align-content: start;
      padding: 1.5rem;
      background: var(--lv-bg, light-dark(#ffffff, #17181b));
      color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
      font-family: var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
      line-height: 1.6;
    }
    h3,
    p {
      margin: 0;
    }
    a {
      color: var(--lv-accent, light-dark(#32353c, #f5f5f5));
    }
    .muted {
      color: var(--lv-text-muted, light-dark(#5a5c62, #b0b2b8));
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      align-items: center;
    }
    .fields {
      display: grid;
      gap: 1rem;
    }
  `})))()}var j;function init_look_sample(){return(init_look_sample=e((()=>{r(),init__virtual_angular_jit_style_inline_8112c1d7d7b58a9d(),t(),l(),g(),p(),v(),m(),b(),S(),O(),w(),T(),j=class LookSample{heading=c.required();name=d(o(`Ada Lovelace`));static propDecorators={heading:[{type:s,args:[{isSignal:!0,alias:`heading`,required:!0}]}]}},j=n([a({selector:`lv-look-sample`,changeDetection:i.OnPush,imports:[k,E,u,_,h,y,f,x,C,D],template:`
    <h3>{{ heading() }}</h3>
    <p>
      Text on the page, <span class="muted">a quieter one</span>,
      <a href="#" (click)="$event.preventDefault()">a link</a> and
      <lv-tag tone="highlight">New</lv-tag>
    </p>
    <div class="row">
      <button lvButton type="button">Primary</button>
      <button lvButton type="button" variant="secondary">Secondary</button>
      <button lvButton type="button" variant="danger">Danger</button>
    </div>
    <lv-card>
      <div class="fields">
        <lv-form-field hint="As on your passport">
          <lv-label>Name</lv-label>
          <input lvInput [formField]="name" />
        </lv-form-field>
        <div class="row">
          <lv-checkbox><input type="checkbox" checked />Breakfast</lv-checkbox>
          <lv-switch><input type="checkbox" role="switch" checked />Reminders</lv-switch>
        </div>
        <lv-slider><input type="range" aria-label="Budget" value="60" /></lv-slider>
        <div class="row">
          <lv-tag>Neutral</lv-tag>
          <lv-tag tone="accent">Accent</lv-tag>
          <lv-tag tone="highlight">Highlight</lv-tag>
          <lv-tag tone="success">Success</lv-tag>
          <lv-tag tone="warning">Warning</lv-tag>
          <lv-tag tone="danger">Danger</lv-tag>
          <lv-tag tone="info">Info</lv-tag>
        </div>
      </div>
    </lv-card>
  `,styles:[A]})],j)})))()}export{init_look_sample as n,j as t};