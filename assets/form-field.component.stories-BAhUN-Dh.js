import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{D as r,E as i,a,i as ee,k as o,n as s,t as te}from"./preview-CdbOqF7X.js";import{i as ne,r as re}from"./example-B7JVSW1S.js";import{A as ie,An as c,I as ae,In as oe,J as l,M as se,P as ce,W as le,Y as u,en as d,et as f,j as p,rt as ue,x as de}from"./angular-platform-_brtoaXa.js";import{a as et,b as tt,f as nt,i as rt,l as it,o as at,p as ot,r as st,t as m,u as h,v as g,x as ct}from"./signals-UPs_Z6AZ.js";import{c as lt,s as ut}from"./picker-C804PuM8.js";import{o as dt,r as en}from"./date-types-CsDJBoXm.js";import{a as _,d as tn,h as nn,i as rn,m as an,n as on,o as sn,r as cn,t as v,u as ln}from"./form-field.component-2SF8gEf3.js";import{n as un,t as y}from"./input.component-D4vsnIjE.js";import{i as dn,n as er,r as tr,t as nr}from"./select.component-C2WRLjB4.js";import{n as rr,t as ir}from"./fr-CHRc9DKJ.js";import{n as ar,t as or}from"./button.component-BhO_D_7z.js";import{a as sr,i as cr,n as lr,o as ur,r as dr,s as ei,t as b}from"./story-form-DD4vZpIz.js";var x,S,C,w,ti,T,E,ni,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,ri,ii,ai,G,oi,K,lookOf,q,J,Y,si,ci,li,ui,X,di,ea,ta,na,Z,ra,ia,Q,aa,oa,sa,ca,la,ua,da,$,eo;function init_form_field_component_stories(){return(init_form_field_component_stories=e((()=>{n(),oe(),ie(),et(),i(),ee(),re(),te(),ur(),ar(),tn(),lt(),un(),sn(),dn(),er(),ir(),en(),on(),rn(),an(),t(),{expect:x,userEvent:S,waitFor:C,within:w}=__STORYBOOK_MODULE_TEST__,ti=`We use your email address only to reply to this message and never share it with anyone, including https://a-very-long-domain-name-that-has-no-break-opportunity.example.com.`,T=`
  <lv-form-field [hint]="hint()">
    <lv-label>{{ label() }}</lv-label>
    @if (control() === 'textarea') {
      <textarea lvInput [attr.placeholder]="placeholder() || null" [formField]="field"></textarea>
    } @else {
      <input
        lvInput
        [type]="type()"
        [attr.placeholder]="placeholder() || null"
        [attr.autocomplete]="autocomplete() || null"
        [formField]="field"
      />
    }
    @if (errorTemplate()) {
      <ng-template lvError="email">That doesn't look like an email address yet</ng-template>
    }
  </lv-form-field>
`,E=class FormFieldStory{value=p(``);required=p(!1);disabled=p(!1);touched=p(!1);errors=p([]);label=p(`Email`);hint=p(``);control=p(`input`);type=p(`email`);placeholder=p(``);autocomplete=p(``);countHint=p(!1);readOnly=p(!1);disabledReason=p(``);errorTemplate=p(!1);asyncCheck=p(`off`);field=ei(this,e=>{rt(e,{when:()=>this.type()===`email`}),st(e,()=>this.disabledReason()||!1),it(e,()=>this.readOnly()),tt(e,cn,({value:e})=>this.countHint()?`${e().length} of 200 characters`:``),ot(e,{params:({value:e})=>this.asyncCheck()===`off`?void 0:e(),factory:e=>le({params:e,loader:({params:e})=>new Promise(t=>{this.asyncCheck()===`quick`&&setTimeout(()=>t(e===`taken`),300)})}),onSuccess:e=>e?{kind:`taken`,message:`This name is taken`}:null,onError:()=>null})});static propDecorators={value:[{type:f,args:[{isSignal:!0,alias:`value`,required:!1}]}],required:[{type:f,args:[{isSignal:!0,alias:`required`,required:!1}]}],disabled:[{type:f,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],touched:[{type:f,args:[{isSignal:!0,alias:`touched`,required:!1}]}],errors:[{type:f,args:[{isSignal:!0,alias:`errors`,required:!1}]}],label:[{type:f,args:[{isSignal:!0,alias:`label`,required:!1}]}],hint:[{type:f,args:[{isSignal:!0,alias:`hint`,required:!1}]}],control:[{type:f,args:[{isSignal:!0,alias:`control`,required:!1}]}],type:[{type:f,args:[{isSignal:!0,alias:`type`,required:!1}]}],placeholder:[{type:f,args:[{isSignal:!0,alias:`placeholder`,required:!1}]}],autocomplete:[{type:f,args:[{isSignal:!0,alias:`autocomplete`,required:!1}]}],countHint:[{type:f,args:[{isSignal:!0,alias:`countHint`,required:!1}]}],readOnly:[{type:f,args:[{isSignal:!0,alias:`readOnly`,required:!1}]}],disabledReason:[{type:f,args:[{isSignal:!0,alias:`disabledReason`,required:!1}]}],errorTemplate:[{type:f,args:[{isSignal:!0,alias:`errorTemplate`,required:!1}]}],asyncCheck:[{type:f,args:[{isSignal:!0,alias:`asyncCheck`,required:!1}]}]}},E=c([u({selector:`lv-form-field-story`,changeDetection:l.OnPush,imports:[m,sr,v,_,y,ln],template:`<lv-story-form [field]="field">`+T+`</lv-story-form>`})],E),ni=`validateAsync(path, {
  params: ({ value }) => value(),
  factory: (params) =>
    resource({
      params,
      loader: async ({ params: name }) => {
        const response = await fetch('/api/usernames/' + encodeURIComponent(name));
        return response.ok;
      },
    }),
  onSuccess: (taken) => (taken ? { kind: 'taken', message: 'This name is taken' } : null),
  onError: () => null,
});`,D=s.type().meta({title:`Forms/Form field`,component:v,tags:[`autodocs`],decorators:[o({imports:[E]})],parameters:{example:{template:T,form:({type:e,countHint:t,asyncCheck:n})=>[...e===`email`?[`email(path);`]:[],...t?["metadata(path, LV_HINT, ({ value }) => `${value().length} of 200 characters`);"]:[],...n===`off`?[]:[ni]]}},args:{...lr,label:`Email`,hint:``,control:`input`,type:`email`,placeholder:``,autocomplete:`email`,countHint:!1,readOnly:!1,disabledReason:``,errorTemplate:!1,asyncCheck:`off`},argTypes:{...dr,label:{control:`text`},hint:{control:`text`},control:{control:`inline-radio`,options:[`input`,`textarea`]},type:{control:`select`,options:[`text`,`email`,`password`,`search`,`tel`,`url`]},placeholder:{control:`text`},autocomplete:{control:`text`},countHint:{control:`boolean`},readOnly:{control:`boolean`},disabledReason:{control:`text`},errorTemplate:{control:`boolean`},asyncCheck:{control:`inline-radio`,options:[`off`,`never`,`quick`]}},render:e=>({props:e,template:`
      <lv-form-field-story
        ${cr}
        [label]="label"
        [hint]="hint"
        [control]="control"
        [type]="type"
        [placeholder]="placeholder"
        [autocomplete]="autocomplete"
        [countHint]="countHint"
        [readOnly]="readOnly"
        [disabledReason]="disabledReason"
        [errorTemplate]="errorTemplate"
        [asyncCheck]="asyncCheck"
      />
    `})}),O=D.story({play:async({canvasElement:e})=>{let t=e.querySelector(`.lv-form-field__message`);await x(getComputedStyle(t).display).toBe(`none`)}}),k=D.story({play:async({canvasElement:e})=>{let t=w(e);await S.type(t.getByRole(`textbox`,{name:`Email`}),`ada@example.com`);let n=t.getByRole(`status`,{name:`Form value`});await C(()=>x(n).toHaveTextContent(`ada@example.com`))}}),A=D.story({args:{value:`ada@example.com`}}),j=D.story({args:{hint:`We only use it to reply to you.`},play:async({canvasElement:e})=>{let t=w(e).getByRole(`textbox`,{name:`Email`});await x(t).toHaveAccessibleDescription(`We only use it to reply to you.`)}}),M=D.story({args:{control:`textarea`,label:`Message`,type:`text`,autocomplete:``,countHint:!0},play:async({canvasElement:e})=>{let t=w(e).getByRole(`textbox`,{name:`Message`});await S.type(t,`Hello`),await C(()=>x(t).toHaveAccessibleDescription(`5 of 200 characters`))}}),N=D.story({args:{required:!0},play:async({canvasElement:e})=>{let t=w(e).getByRole(`textbox`,{name:`Email`});await x(t).toBeRequired()}}),P=D.story({args:{required:!0},decorators:[r({providers:[nn({requiredMarker:!1})]})],parameters:{example:{provider:`provideLvFormFieldOptions({ requiredMarker: false })`}},play:async({canvasElement:e})=>{let t=w(e).getByRole(`textbox`,{name:`Email`});await x(t).toBeRequired(),await x(e.querySelector(`.lv-label__required`)).toBeNull()}}),F=D.story({args:{value:`ada@example.com`,hint:`We only use it to reply to you.`,disabledReason:`Your email is managed by your organisation`},play:async({canvasElement:e})=>{let t=w(e).getByRole(`textbox`,{name:`Email`});await x(t).toBeDisabled(),await x(t).toHaveAccessibleDescription(`Your email is managed by your organisation`)}}),I=D.story({args:{value:`ada@example.com`,readOnly:!0,hint:`Set by your organisation`},play:async({canvasElement:e})=>{let t=w(e).getByRole(`textbox`,{name:`Email`});await x(t).toHaveAttribute(`readonly`),await S.type(t,`x`),await x(t).toHaveValue(`ada@example.com`)}}),L=D.story({args:{required:!0},play:async({canvasElement:e})=>{let t=w(e).getByRole(`textbox`,{name:`Email`});await S.type(t,`a`),await S.clear(t),await x(t).not.toHaveAttribute(`aria-invalid`),await S.tab(),await C(()=>x(t).toHaveAccessibleDescription(b)),await x(t).toHaveAttribute(`aria-invalid`,`true`),await C(()=>x(document.querySelector(`.cdk-live-announcer-element`)).toHaveTextContent(`Email: ${b}`))}}),R=D.story({parameters:{example:ne(T)},args:{required:!0},play:async({canvasElement:e})=>{let t=w(e);await S.click(t.getByRole(`button`,{name:`Submit`}));let n=t.getByRole(`textbox`,{name:`Email`});await C(()=>x(n).toHaveAccessibleDescription(b))}}),z=D.story({args:{required:!0,touched:!0},play:async({canvasElement:e})=>{let t=w(e).getByRole(`textbox`,{name:`Email`});await x(t).toHaveAccessibleDescription(b),await S.type(t,`ada`),await C(()=>x(t).toHaveAccessibleDescription(`Enter a valid email address`))}}),B=D.story({args:{value:`ada`,touched:!0,errorTemplate:!0},play:async({canvasElement:e})=>{let t=w(e).getByRole(`textbox`,{name:`Email`});await x(t).toHaveAccessibleDescription(`That doesn't look like an email address yet`)}}),V=D.story({args:{label:`Username`,type:`text`,autocomplete:``,value:`ada`,asyncCheck:`never`},play:async({canvasElement:e})=>{await x(w(e).getByRole(`img`,{name:`Checking…`})).toBeVisible()}}),H=D.story({args:{label:`Username`,type:`text`,autocomplete:``,value:`taken`,asyncCheck:`quick`},play:async({canvasElement:e})=>{let t=w(e),n=t.getByRole(`textbox`,{name:`Username`});await S.click(n),await S.tab(),await C(()=>x(n).toHaveAccessibleDescription(`This name is taken`)),await S.type(n,`!`),await x(await t.findByRole(`img`,{name:`Checking…`})).toBeVisible(),await x(n).toHaveAccessibleDescription(`This name is taken`),await C(()=>x(n).not.toHaveAttribute(`aria-invalid`))}}),U=D.story({args:{hint:ti},play:async({canvasElement:e})=>{let t=e.querySelector(`.lv-form-field__hint`);await x(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth);let n=parseFloat(getComputedStyle(t).lineHeight);await x(t.clientHeight).toBeGreaterThan(n*2)}}),W=D.story({decorators:[r({providers:[nn({messageLine:`fixed`})]})],parameters:{example:{provider:`provideLvFormFieldOptions({ messageLine: 'fixed' })`}},play:async({canvasElement:e})=>{let t=e.querySelector(`.lv-form-field__message`);await x(t.childElementCount).toBe(0),await x(t.getBoundingClientRect().height).toBeGreaterThan(10)}}),ri=`Your password needs at least 12 characters: a short sentence that only you know is easy to remember and hard to guess`,ii=`
    <form class="contact" novalidate (submit)="send($event)">
      <lv-form-field>
        <lv-label>Name</lv-label>
        <input lvInput autocomplete="name" [formField]="form.name" />
      </lv-form-field>
      <lv-form-field hint="We only use it to reply to you.">
        <lv-label>Email</lv-label>
        <input lvInput type="email" autocomplete="email" [formField]="form.email" />
      </lv-form-field>
      <lv-form-field hint="At least 12 characters.">
        <lv-label>Password</lv-label>
        <input lvInput type="password" autocomplete="new-password" [formField]="form.password" />
      </lv-form-field>
      <lv-form-field>
        <lv-label>Country</lv-label>
        <lv-select [formField]="form.country">
          @for (country of countries; track country) {
            <lv-option [value]="country" [label]="country" />
          }
        </lv-select>
      </lv-form-field>
      <lv-form-field>
        <lv-label>Message</lv-label>
        <textarea lvInput [formField]="form.message"></textarea>
      </lv-form-field>
      <div class="contact__buttons">
        <button lvButton type="submit">Send</button>
        <button lvButton type="button" variant="secondary" (click)="form().reset(empty)">
          Reset
        </button>
      </div>
    </form>
  `,ai=`
    .contact {
      display: grid;
      gap: 0.75rem;
      width: min(24rem, 100%);
    }
    .contact__buttons {
      display: flex;
      gap: 0.75rem;
    }
  `,G=class MessagesInAFormStory{countries=[`Belgium`,`Canada`,`France`,`Switzerland`];empty={name:``,email:``,password:``,country:null,message:``};form=g(d(this.empty),e=>{h(e.name),h(e.email),rt(e.email),nt(e.password,({value:e})=>e().length<12?{kind:`weak`,message:ri}:null),h(e.country),h(e.message)});send(e){e.preventDefault(),ct(this.form,async()=>void 0)}},G=c([u({selector:`lv-messages-in-a-form-story`,changeDetection:l.OnPush,imports:[or,m,v,y,_,tr,nr],template:ii,styles:ai})],G),oi=`
  protected readonly countries = ['Belgium', 'Canada', 'France', 'Switzerland'];
  protected readonly empty = {
    name: '',
    email: '',
    password: '',
    country: null as string | null,
    message: '',
  };
  protected readonly form = form(signal(this.empty), (path) => {
    required(path.name);
    required(path.email);
    email(path.email);
    validate(path.password, ({ value }) =>
      value().length < 12 ? { kind: 'weak', message: '${ri}' } : null,
    );
    required(path.country);
    required(path.message);
  });

  protected send(event: Event): void {
    event.preventDefault();
    void submit(this.form, async () => undefined);
  }
`,K=D.story({decorators:[o({imports:[G]})],parameters:{controls:{disable:!0},example:{template:ii,styles:ai,form:!1,members:oi}},render:()=>({template:`<lv-messages-in-a-form-story />`})}),lookOf=e=>({height:e.getBoundingClientRect().height,opacity:Number(getComputedStyle(e).opacity)}),q=K.extend({tags:[`!autodocs`],play:async({canvasElement:e})=>{let t=w(e),[n,,r]=e.querySelectorAll(`.lv-form-field__message`),i=new Map;for(let e of[n,r])e.animate=(...t)=>{let n=Element.prototype.animate.apply(e,t);return n.pause(),i.set(e,[...i.get(e)??[],n]),n};let halfway=async e=>{await C(()=>x(i.has(e)).toBe(!0));let t=i.get(e);i.delete(e);for(let e of t)e.currentTime=75;let n=lookOf(e);for(let e of t)e.finish();return await C(()=>x(e).not.toHaveClass(`lv-form-field__message--moving`)),n};await new Promise(e=>{requestAnimationFrame(()=>requestAnimationFrame(e))});let a=lookOf(r);await S.click(t.getByRole(`button`,{name:`Send`}));let[ee,o]=await Promise.all([halfway(n),halfway(r)]),[s,te]=[lookOf(n),lookOf(r)];await x(ee.height).toBeGreaterThan(0),await x(ee.height).toBeLessThan(s.height),await x(ee.opacity).toBeLessThan(1),await x(o.height).toBeGreaterThan(a.height),await x(o.height).toBeLessThan(te.height),await x(s.opacity).toBe(1),await S.click(t.getByRole(`button`,{name:`Reset`}));let[ne,re]=await Promise.all([halfway(n),halfway(r)]);await x(ne.height).toBeLessThan(s.height),await x(re.height).toBeLessThan(te.height),await x(getComputedStyle(n).display).toBe(`none`),await x(lookOf(r)).toEqual(a)}}),J=D.story({args:{control:`textarea`,label:`Message`,type:`text`,autocomplete:``,hint:`Keep it short`},play:async({canvasElement:e})=>{let t=w(e).getByRole(`textbox`,{name:`Message`});await x(getComputedStyle(t).colorScheme).toBe(a())}}),Y=D.story({args:{value:`ada`,touched:!0,label:`E-mail`},decorators:[r({providers:[dt(rr)]})],parameters:{example:{provider:`provideLvFormTexts(lvFormsFr)`}},play:async({canvasElement:e})=>{let t=w(e).getByRole(`textbox`,{name:`E-mail`});await x(t).toHaveAccessibleDescription(`Saisissez une adresse e-mail valide`)}}),si=`
    <lv-form-field hint="Between 1 and 10">
      <lv-label>Guests</lv-label>
      <input lvInput type="number" inputmode="numeric" [formField]="field" />
    </lv-form-field>
    <p class="readout">
      Value: <output>{{ readout() }}</output>
    </p>
  `,ci=`
    .readout {
      font: 0.85rem var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
      color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
    }
  `,li=class NumberFieldStory{field=g(d(null),e=>h(e));readout=()=>JSON.stringify(this.field().value())},li=c([u({selector:`lv-number-field-story`,changeDetection:l.OnPush,imports:[m,v,_,y],template:si,styles:ci})],li),ui=`
  protected readonly field = form(signal<number | null>(null), (path) => required(path));
  protected readonly readout = () => JSON.stringify(this.field().value());
`,X=D.story({decorators:[o({imports:[li]})],parameters:{controls:{disable:!0},example:{template:si,styles:ci,form:!1,members:ui}},render:()=>({template:`<lv-number-field-story />`}),play:async({canvasElement:e})=>{let t=w(e);await S.type(t.getByRole(`spinbutton`,{name:`Guests`}),`4`),await C(()=>x(e.querySelector(`output`)).toHaveTextContent(`4`)),await S.clear(t.getByRole(`spinbutton`,{name:`Guests`})),await C(()=>x(e.querySelector(`output`)).toHaveTextContent(`null`))}}),di=`
    <div class="states">
      <lv-form-field>
        <lv-label>Normal</lv-label>
        <input lvInput type="number" [formField]="fields.normal" />
      </lv-form-field>
      <lv-form-field>
        <lv-label>Invalid</lv-label>
        <input lvInput type="number" [formField]="fields.invalid" />
      </lv-form-field>
      <lv-form-field>
        <lv-label>Disabled</lv-label>
        <input lvInput type="number" [formField]="fields.disabled" />
      </lv-form-field>
      <lv-form-field>
        <lv-label>Read-only</lv-label>
        <input lvInput type="number" [formField]="fields.readOnly" />
      </lv-form-field>
      <input lvInput type="number" aria-label="Alone" [formField]="fields.alone" />
    </div>
  `,ea=`
    .states {
      display: grid;
      gap: 1rem;
      width: min(24rem, 100%);
    }
  `,ta=class NumberStatesStory{fields=g(d({normal:4,invalid:40,disabled:4,readOnly:4,alone:4}),e=>{at(e.invalid,10),st(e.disabled),it(e.readOnly)});constructor(){this.fields.invalid().markAsTouched()}static ctorParameters=()=>[]},ta=c([u({selector:`lv-number-states-story`,changeDetection:l.OnPush,imports:[m,v,_,y],template:di,styles:ea})],ta),na=`
  protected readonly fields = form(
    signal({ normal: 4, invalid: 40, disabled: 4, readOnly: 4, alone: 4 }),
    (path) => {
      max(path.invalid, 10);
      disabled(path.disabled);
      readonly(path.readOnly);
    },
  );

  constructor() {
    this.fields.invalid().markAsTouched();
  }
`,Z=D.story({decorators:[o({imports:[ta]})],parameters:{controls:{disable:!0},example:{template:di,styles:ea,form:!1,members:na}},render:()=>({template:`<lv-number-states-story />`}),play:async({canvasElement:e})=>{let t=w(e).getAllByRole(`spinbutton`);await x(t).toHaveLength(5);for(let e of t)await x(getComputedStyle(e).colorScheme).toBe(a())}}),ra=`<input
    lvInput
    type="search"
    aria-label="Search photos"
    placeholder="Search"
    [formField]="field"
  />`,ia=class SearchStory{field=g(d(``))},ia=c([u({selector:`lv-search-story`,changeDetection:l.OnPush,imports:[m,y],template:ra})],ia),Q=D.story({decorators:[o({imports:[ia]})],parameters:{controls:{disable:!0},example:{template:ra,form:!0}},render:()=>({template:`<lv-search-story />`}),play:async({canvasElement:e})=>{await x(w(e).getByRole(`searchbox`,{name:`Search photos`})).toBeVisible()}}),aa=`
    <div
      #target
      lvFieldControl
      class="rating"
      role="slider"
      tabindex="0"
      aria-valuemin="0"
      aria-valuemax="5"
      [attr.aria-valuenow]="value()"
      [attr.aria-valuetext]="value() + ' of 5 stars'"
      (keydown.arrowRight)="value.set(Math.min(5, value() + 1))"
      (keydown.arrowLeft)="value.set(Math.max(0, value() - 1))"
      (blur)="touch.emit()"
    >
      {{ '★'.repeat(value()) }}{{ '☆'.repeat(5 - value()) }}
    </div>
  `,oa=`
    .rating {
      display: inline-block;
      padding: 0.25rem 0.5rem;
      font-size: 1.5rem;
      color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
      border-radius: var(--lv-radius, 0.375rem);
    }
    .rating:focus-visible {
      outline: 2px solid var(--lv-accent, light-dark(#32353c, #f5f5f5));
      outline-offset: 2px;
    }
  `,sa=class StoryRating{value=se(0);touch=ce();Math=Math;target=ae.required(`target`);focus(e){this.target().nativeElement.focus(e)}static propDecorators={value:[{type:f,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:ue,args:[`valueChange`]}],touch:[{type:ue,args:[`touch`]}],target:[{type:de,args:[`target`,{isSignal:!0}]}]}},sa=c([u({selector:`lv-story-rating`,changeDetection:l.OnPush,imports:[ut],template:aa,styles:oa})],sa),ca=`
@Component({
  selector: 'app-rating',
  imports: [LvFieldControl],
  template: \`${aa}\`,
  styles: \`${oa}\`,
})
class Rating implements FormValueControl<number> {
  readonly value = model(0);
  readonly touch = output();
  protected readonly Math = Math;
  private readonly target = viewChild.required<ElementRef<HTMLElement>>('target');

  focus(options?: FocusOptions): void {
    this.target().nativeElement.focus(options);
  }
}
`,la=`
    <lv-form-field hint="Use the arrow keys">
      <lv-label>Rating</lv-label>
      <lv-story-rating [formField]="field" />
    </lv-form-field>
  `,ua=class CustomControlStory{field=g(d(0),e=>{h(e),nt(e,({value:e})=>e()<1?{kind:`min`,message:`Give at least one star`}:null)})},ua=c([u({selector:`lv-custom-control-story`,changeDetection:l.OnPush,imports:[m,v,_,sa],template:la})],ua),da=`
  protected readonly field = form(signal(0), (path) => {
    required(path);
    validate(path, ({ value }) =>
      value() < 1 ? { kind: 'min', message: 'Give at least one star' } : null,
    );
  });
`,$=D.story({decorators:[o({imports:[ua]})],parameters:{controls:{disable:!0},example:{template:la.replace(`lv-story-rating`,`app-rating`),above:ca,form:!1,members:da}},render:()=>({template:`<lv-custom-control-story />`}),play:async({canvasElement:e})=>{let t=w(e),n=t.getByRole(`slider`,{name:`Rating`});await x(n).toHaveAccessibleDescription(`Use the arrow keys`),await x(n).toHaveAttribute(`aria-required`,`true`),await S.click(t.getByText(`Rating`)),await x(n).toHaveFocus(),await S.tab(),await C(()=>x(n).toHaveAccessibleDescription(`Give at least one star`)),await x(n).toHaveAttribute(`aria-invalid`,`true`)}}),eo=[`Empty`,`Typing`,`Filled`,`WithHint`,`HintFromSchema`,`Required`,`RequiredMarkerHidden`,`Disabled`,`ReadOnly`,`ErrorAfterTouch`,`ErrorAfterSubmit`,`ErrorUpdatesWhileEditing`,`ErrorFromTemplate`,`Checking`,`CheckingKeepsTheError`,`LongMessage`,`FixedMessageLine`,`MessagesInAForm`,`MessagesEaseInAndOut`,`Textarea`,`FrenchTexts`,`NumberInput`,`NumberInputStates`,`InputAlone`,`CustomControl`],O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const line = canvasElement.querySelector('.lv-form-field__message')!;
    await expect(getComputedStyle(line).display).toBe('none');
  },
})`,...O.input.parameters?.docs?.source},description:{story:"With nothing to say, the `dynamic` message line (the default) takes no space.",...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole('textbox', { name: 'Email' }), 'ada@example.com');
    const readout = canvas.getByRole('status', { name: 'Form value' });
    await waitFor(() => expect(readout).toHaveTextContent('ada@example.com'));
  },
})`,...k.input.parameters?.docs?.source},description:{story:`Typing updates the signal form's value.`,...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({ args: { value: 'ada@example.com' } })`,...A.input.parameters?.docs?.source}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { hint: 'We only use it to reply to you.' },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Email' });
    await expect(field).toHaveAccessibleDescription('We only use it to reply to you.');
  },
})`,...j.input.parameters?.docs?.source},description:{story:`The hint describes the control.`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { control: 'textarea', label: 'Message', type: 'text', autocomplete: '', countHint: true },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Message' });
    await userEvent.type(field, 'Hello');
    await waitFor(() => expect(field).toHaveAccessibleDescription('5 of 200 characters'));
  },
})`,...M.input.parameters?.docs?.source},description:{story:"A hint that follows the value, set through `LV_HINT` in the schema.",...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Email' });
    await expect(field).toBeRequired();
  },
})`,...N.input.parameters?.docs?.source},description:{story:`The marker is visible; screen readers hear "required" from the control itself.`,...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  decorators: [
    applicationConfig({ providers: [provideLvFormFieldOptions({ requiredMarker: false })] }),
  ],
  parameters: { example: { provider: 'provideLvFormFieldOptions({ requiredMarker: false })' } },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Email' });
    await expect(field).toBeRequired();
    await expect(canvasElement.querySelector('.lv-label__required')).toBeNull();
  },
})`,...P.input.parameters?.docs?.source},description:{story:"`provideLvFormFieldOptions({ requiredMarker: false })`: no marker, still announced.",...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    value: 'ada@example.com',
    hint: 'We only use it to reply to you.',
    disabledReason: 'Your email is managed by your organisation',
  },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Email' });
    await expect(field).toBeDisabled();
    await expect(field).toHaveAccessibleDescription('Your email is managed by your organisation');
  },
})`,...F.input.parameters?.docs?.source},description:{story:`A disabled field shows the schema's reason in place of its hint.`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'ada@example.com', readOnly: true, hint: 'Set by your organisation' },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Email' });
    await expect(field).toHaveAttribute('readonly');
    await userEvent.type(field, 'x');
    await expect(field).toHaveValue('ada@example.com');
  },
})`,...I.input.parameters?.docs?.source},description:{story:`A read-only field keeps its value at full contrast, with a dashed border and no fill.`,...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Email' });
    await userEvent.type(field, 'a');
    await userEvent.clear(field);
    await expect(field).not.toHaveAttribute('aria-invalid');

    await userEvent.tab();
    await waitFor(() => expect(field).toHaveAccessibleDescription(REQUIRED_MESSAGE));
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await waitFor(() =>
      expect(document.querySelector('.cdk-live-announcer-element')).toHaveTextContent(
        \`Email: \${REQUIRED_MESSAGE}\`,
      ),
    );
  },
})`,...L.input.parameters?.docs?.source},description:{story:`A required field shows its error only once touched: not while it is edited and emptied, only
after focus leaves it. The error then describes the field, which is marked invalid, and is
announced once through the shared announcer.`,...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { example: submitExample(TEMPLATE) },
  args: { required: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
    const field = canvas.getByRole('textbox', { name: 'Email' });
    await waitFor(() => expect(field).toHaveAccessibleDescription(REQUIRED_MESSAGE));
  },
})`,...R.input.parameters?.docs?.source},description:{story:`A failed submit touches every field, so their errors show.`,...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true, touched: true },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Email' });
    await expect(field).toHaveAccessibleDescription(REQUIRED_MESSAGE);
    await userEvent.type(field, 'ada');
    await waitFor(() => expect(field).toHaveAccessibleDescription('Enter a valid email address'));
  },
})`,...z.input.parameters?.docs?.source},description:{story:`One error at a time, the first, updated as the user edits.`,...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'ada', touched: true, errorTemplate: true },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Email' });
    await expect(field).toHaveAccessibleDescription("That doesn't look like an email address yet");
  },
})`,...B.input.parameters?.docs?.source},description:{story:"The field's own `lvError` template wins over every other wording.",...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { label: 'Username', type: 'text', autocomplete: '', value: 'ada', asyncCheck: 'never' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('img', { name: 'Checking…' })).toBeVisible();
  },
})`,...V.input.parameters?.docs?.source},description:{story:`An async check runs: a spinner with a spoken name shows until it answers.`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { label: 'Username', type: 'text', autocomplete: '', value: 'taken', asyncCheck: 'quick' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Username' });
    await userEvent.click(field);
    await userEvent.tab();
    await waitFor(() => expect(field).toHaveAccessibleDescription('This name is taken'));
    await userEvent.type(field, '!');
    await expect(await canvas.findByRole('img', { name: 'Checking…' })).toBeVisible();
    await expect(field).toHaveAccessibleDescription('This name is taken');
    await waitFor(() => expect(field).not.toHaveAttribute('aria-invalid'));
  },
})`,...H.input.parameters?.docs?.source},description:{story:`The previous error stays while the check runs again, so it neither flickers nor repeats.`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { hint: LONG_HINT },
  play: async ({ canvasElement }) => {
    const hint = canvasElement.querySelector<HTMLElement>('.lv-form-field__hint')!;
    await expect(hint.scrollWidth).toBeLessThanOrEqual(hint.clientWidth);
    const lineHeight = parseFloat(getComputedStyle(hint).lineHeight);
    await expect(hint.clientHeight).toBeGreaterThan(lineHeight * 2);
  },
})`,...U.input.parameters?.docs?.source},description:{story:`Long messages wrap, never cut off, even a long unbroken URL.`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    applicationConfig({ providers: [provideLvFormFieldOptions({ messageLine: 'fixed' })] }),
  ],
  parameters: { example: { provider: "provideLvFormFieldOptions({ messageLine: 'fixed' })" } },
  play: async ({ canvasElement }) => {
    const line = canvasElement.querySelector<HTMLElement>('.lv-form-field__message')!;
    await expect(line.childElementCount).toBe(0);
    await expect(line.getBoundingClientRect().height).toBeGreaterThan(10);
  },
})`,...W.input.parameters?.docs?.source},description:{story:"`provideLvFormFieldOptions({ messageLine: 'fixed' })`: the line keeps its space.",...W.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [moduleMetadata({ imports: [MessagesInAFormStory] })],
  parameters: {
    controls: { disable: true },
    example: {
      template: MESSAGES_TEMPLATE,
      styles: MESSAGES_STYLES,
      form: false,
      members: MESSAGES_MEMBERS,
    },
  },
  render: () => ({ template: \`<lv-messages-in-a-form-story />\` }),
})`,...K.input.parameters?.docs?.source},description:{story:`An error message eases what is below it down, and back up when it goes. Where there is a hint,
the error fades in over it, and the line grows only if the error needs more lines. With reduced
motion both show at once.`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`MessagesInAForm.extend({
  tags: ['!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [name, , password] = canvasElement.querySelectorAll('.lv-form-field__message');
    // Held as it starts: it is too short to catch otherwise.
    const held = new Map<Element, Animation[]>();
    for (const line of [name, password]) {
      line.animate = (...args) => {
        const animation = Element.prototype.animate.apply(line, args);
        animation.pause();
        held.set(line, [...(held.get(line) ?? []), animation]);
        return animation;
      };
    }
    /** Reads the line at its animation's middle, then lets it end. */
    const halfway = async (line: Element) => {
      await waitFor(() => expect(held.has(line)).toBe(true));
      const animations = held.get(line)!;
      held.delete(line);
      for (const animation of animations) animation.currentTime = 75;
      const look = lookOf(line);
      for (const animation of animations) animation.finish();
      await waitFor(() => expect(line).not.toHaveClass('lv-form-field__message--moving'));
      return look;
    };
    // A message that changes before the field's first paint shows at once, and this can run before.
    await new Promise((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    });
    const hint = lookOf(password);

    await userEvent.click(canvas.getByRole('button', { name: 'Send' }));
    const [opening, growing] = await Promise.all([halfway(name), halfway(password)]);
    const [open, grown] = [lookOf(name), lookOf(password)];
    await expect(opening.height).toBeGreaterThan(0);
    await expect(opening.height).toBeLessThan(open.height);
    await expect(opening.opacity).toBeLessThan(1);
    await expect(growing.height).toBeGreaterThan(hint.height);
    await expect(growing.height).toBeLessThan(grown.height);
    await expect(open.opacity).toBe(1);

    await userEvent.click(canvas.getByRole('button', { name: 'Reset' }));
    const [closing, shrinking] = await Promise.all([halfway(name), halfway(password)]);
    await expect(closing.height).toBeLessThan(open.height);
    await expect(shrinking.height).toBeLessThan(grown.height);
    await expect(getComputedStyle(name).display).toBe('none');
    await expect(lookOf(password)).toEqual(hint);
  },
})`,...q.input.parameters?.docs?.source},description:{story:`Halfway through opening and closing, over a hint and without one.`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    control: 'textarea',
    label: 'Message',
    type: 'text',
    autocomplete: '',
    hint: 'Keep it short',
  },
  play: async ({ canvasElement }) => {
    // Its scrollbar follows the page's scheme.
    const field = within(canvasElement).getByRole('textbox', { name: 'Message' });
    await expect(getComputedStyle(field).colorScheme).toBe(pageScheme());
  },
})`,...J.input.parameters?.docs?.source}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'ada', touched: true, label: 'E-mail' },
  decorators: [applicationConfig({ providers: [provideLvFormTexts(lvFormsFr)] })],
  parameters: { example: { provider: 'provideLvFormTexts(lvFormsFr)' } },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'E-mail' });
    await expect(field).toHaveAccessibleDescription('Saisissez une adresse e-mail valide');
  },
})`,...Y.input.parameters?.docs?.source},description:{story:"The French texts (`lvFormsFr`) given to `provideLvFormTexts`.",...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [moduleMetadata({ imports: [NumberFieldStory] })],
  parameters: {
    controls: { disable: true },
    example: {
      template: NUMBER_TEMPLATE,
      styles: NUMBER_STYLES,
      form: false,
      members: NUMBER_MEMBERS,
    },
  },
  render: () => ({ template: \`<lv-number-field-story />\` }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole('spinbutton', { name: 'Guests' }), '4');
    await waitFor(() => expect(canvasElement.querySelector('output')).toHaveTextContent('4'));
    await userEvent.clear(canvas.getByRole('spinbutton', { name: 'Guests' }));
    await waitFor(() => expect(canvasElement.querySelector('output')).toHaveTextContent('null'));
  },
})`,...X.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [moduleMetadata({ imports: [NumberStatesStory] })],
  parameters: {
    controls: { disable: true },
    example: {
      template: STATES_TEMPLATE,
      styles: STATES_STYLES,
      form: false,
      members: STATES_MEMBERS,
    },
  },
  render: () => ({ template: \`<lv-number-states-story />\` }),
  play: async ({ canvasElement }) => {
    const inputs = within(canvasElement).getAllByRole('spinbutton');
    await expect(inputs).toHaveLength(5);
    // The arrows follow the page's scheme.
    for (const input of inputs) {
      await expect(getComputedStyle(input).colorScheme).toBe(pageScheme());
    }
  },
})`,...Z.input.parameters?.docs?.source}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [moduleMetadata({ imports: [SearchStory] })],
  parameters: { controls: { disable: true }, example: { template: SEARCH_TEMPLATE, form: true } },
  render: () => ({ template: \`<lv-search-story />\` }),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('searchbox', { name: 'Search photos' }),
    ).toBeVisible();
  },
})`,...Q.input.parameters?.docs?.source}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [moduleMetadata({ imports: [CustomControlStory] })],
  parameters: {
    controls: { disable: true },
    example: {
      template: RATING_FIELD_TEMPLATE.replace('lv-story-rating', 'app-rating'),
      above: RATING_CLASS,
      form: false,
      members: RATING_FIELD_MEMBERS,
    },
  },
  render: () => ({ template: \`<lv-custom-control-story />\` }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const rating = canvas.getByRole('slider', { name: 'Rating' });
    await expect(rating).toHaveAccessibleDescription('Use the arrow keys');
    await expect(rating).toHaveAttribute('aria-required', 'true');
    await userEvent.click(canvas.getByText('Rating'));
    await expect(rating).toHaveFocus();
    await userEvent.tab();
    await waitFor(() => expect(rating).toHaveAccessibleDescription('Give at least one star'));
    await expect(rating).toHaveAttribute('aria-invalid', 'true');
  },
})`,...$.input.parameters?.docs?.source}}}})))()}init_form_field_component_stories();export{V as Checking,H as CheckingKeepsTheError,$ as CustomControl,F as Disabled,O as Empty,R as ErrorAfterSubmit,L as ErrorAfterTouch,B as ErrorFromTemplate,z as ErrorUpdatesWhileEditing,A as Filled,W as FixedMessageLine,Y as FrenchTexts,M as HintFromSchema,Q as InputAlone,U as LongMessage,q as MessagesEaseInAndOut,K as MessagesInAForm,X as NumberInput,Z as NumberInputStates,I as ReadOnly,N as Required,P as RequiredMarkerHidden,J as Textarea,k as Typing,j as WithHint,eo as __namedExportsOrder};