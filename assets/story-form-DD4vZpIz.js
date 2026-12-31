import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{A as t,An as n,In as r,J as i,K as a,U as o,Wt as s,Y as c,et as l,j as u}from"./angular-platform-_brtoaXa.js";import{a as d,f,r as p,u as m,v as h,x as g}from"./signals-UPs_Z6AZ.js";import{n as _,t as v}from"./button.component-BhO_D_7z.js";var y;function init__virtual_angular_jit_style_inline_af9774e2d826b3e9(){return(init__virtual_angular_jit_style_inline_af9774e2d826b3e9=e((()=>{y=`
    .story-form {
      display: grid;
      gap: 0.75rem;
      width: min(24rem, 100%);
    }
    .story-form__submit {
      justify-self: start;
    }
    .story-form__readout {
      margin: 0;
      font: 0.85rem var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
      color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
      white-space: pre-wrap;
    }
  `})))()}function storyForm(e,validators=()=>void 0){let t=h(o(e.value),t=>{let n=t;m(n,{when:()=>e.required(),message:b}),p(n,()=>e.disabled()),f(n,()=>e.errors().map(({kind:e,message:t})=>({kind:e,message:t}))),validators(n)});return s(()=>{let n=e.touched();a(()=>n?t().markAsTouched():t().reset())}),t}var b,x,S,C,w,T,E,D;function init_story_form(){return(init_story_form=e((()=>{r(),init__virtual_angular_jit_style_inline_af9774e2d826b3e9(),t(),d(),_(),b=`This field is required`,x={value:``,required:!1,disabled:!1,touched:!1,errors:[]},S="Bound by `[formField]` from the form",C={category:`Signal form`},w={value:{control:`text`,description:`${S} value (here its initial value).`,table:C},required:{control:`boolean`,description:`${S}'s \`required\` rule.`,table:C},disabled:{control:`boolean`,description:`${S}'s \`disabled\` rule.`,table:C},touched:{control:`boolean`,description:`${S}'s touched state.`,table:C},errors:{control:`object`,description:`${S}'s validation errors; here extra ones from a custom validator, e.g. \`[{ "kind": "taken", "message": "…" }]\`.`,table:C}},T=`[value]="value" [required]="required" [disabled]="disabled" [touched]="touched" [errors]="errors"`,E=0,D=class StoryForm{field=u.required();readoutId=`lv-story-form-${E++}`;submitField(e){e.preventDefault(),g(this.field(),async()=>void 0)}static propDecorators={field:[{type:l,args:[{isSignal:!0,alias:`field`,required:!0}]}]}},D=n([c({selector:`lv-story-form`,changeDetection:i.OnPush,imports:[v],template:`
    <form class="story-form" novalidate (submit)="submitField($event)">
      <ng-content />
      <button lvButton class="story-form__submit" type="submit" variant="secondary" size="sm">
        Submit
      </button>
      <p class="story-form__readout">
        <label [for]="readoutId">Form value</label>:
        <output [id]="readoutId">{{ field()().value() }}</output>
      </p>
    </form>
  `,styles:[y]})],D)})))()}export{D as a,T as i,x as n,init_story_form as o,w as r,storyForm as s,b as t};