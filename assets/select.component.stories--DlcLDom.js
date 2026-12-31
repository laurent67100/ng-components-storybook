import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,k as i,n as a,t as o}from"./preview-CdbOqF7X.js";import{n as s,r as ee,t as te}from"./example-B7JVSW1S.js";import{A as ne,An as c,In as re,J as l,Y as u,en as ie,et as d,j as f}from"./angular-platform-_brtoaXa.js";import{a as ae,l as p,r as oe,t as m}from"./signals-UPs_Z6AZ.js";import{a as h,n as se,o as ce,t as g}from"./form-field.component-2SF8gEf3.js";import{n as le,t as ue}from"./required-items-XJMM1pr3.js";import{i as de,n as et,r as _,t as v}from"./select.component-C2WRLjB4.js";import{a as y,i as tt,n as nt,o as rt,r as it,s as b,t as x}from"./story-form-DD4vZpIz.js";import{n as at,t as ot}from"./list-end-D9vzO8lF.js";import{n as st,t as ct}from"./page-feel-2nyWl15-.js";async function open(e){let{combobox:t,list:n}=parts(e);await C.click(t),await w(()=>S(n()).toBeVisible())}var S,C,w,T,E,D,O,k,A,j,multi,M,parts,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,lt;function init_select_component_stories(){return(init_select_component_stories=e((()=>{n(),re(),ne(),ae(),r(),ee(),at(),ct(),o(),rt(),se(),ce(),ue(),de(),et(),t(),{expect:S,userEvent:C,waitFor:w,within:T}=__STORYBOOK_MODULE_TEST__,E=[[`be`,`Belgium`],[`ca`,`Canada`],[`dk`,`Denmark`],[`fr`,`France`],[`de`,`Germany`],[`ie`,`Ireland`],[`jp`,`Japan`],[`nz`,`New Zealand`],[`no`,`Norway`],[`pt`,`Portugal`],[`ch`,`Switzerland`]].map(([e,t])=>({value:e,label:t})),D=`
  <lv-form-field [hint]="hint()">
    <lv-label>{{ label() }}</lv-label>
    <lv-select [formField]="field">
      @for (option of options(); track option.value) {
        <lv-option
          [value]="option.value"
          [label]="option.label"
          [disabled]="!!option.disabled"
        />
      }
    </lv-select>
  </lv-form-field>
`,O=class SelectStory{value=f(null);required=f(!1);disabled=f(!1);touched=f(!1);errors=f([]);options=f(E);label=f(``);hint=f(``);readOnly=f(!1);disabledReason=f(``);field=b(this,e=>{p(e,()=>this.readOnly()),oe(e,()=>this.disabledReason()||!1)});static propDecorators={value:[{type:d,args:[{isSignal:!0,alias:`value`,required:!1}]}],required:[{type:d,args:[{isSignal:!0,alias:`required`,required:!1}]}],disabled:[{type:d,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],touched:[{type:d,args:[{isSignal:!0,alias:`touched`,required:!1}]}],errors:[{type:d,args:[{isSignal:!0,alias:`errors`,required:!1}]}],options:[{type:d,args:[{isSignal:!0,alias:`options`,required:!1}]}],label:[{type:d,args:[{isSignal:!0,alias:`label`,required:!1}]}],hint:[{type:d,args:[{isSignal:!0,alias:`hint`,required:!1}]}],readOnly:[{type:d,args:[{isSignal:!0,alias:`readOnly`,required:!1}]}],disabledReason:[{type:d,args:[{isSignal:!0,alias:`disabledReason`,required:!1}]}]}},O=c([u({selector:`lv-select-story`,changeDetection:l.OnPush,imports:[m,y,g,h,v,_],template:`<lv-story-form [field]="field">`+D+`</lv-story-form>`})],O),k=`
  <lv-form-field [hint]="hint()">
    <lv-label>{{ label() }}</lv-label>
    <lv-select multi [formField]="field">
      @for (option of options(); track option.value) {
        <lv-option
          [value]="option.value"
          [label]="option.label"
          [disabled]="!!option.disabled"
        />
      }
    </lv-select>
  </lv-form-field>
`,A=class SelectMultiStory{picks=f([]);needed=f(!1);disabled=f(!1);touched=f(!1);errors=f([]);options=f(E);label=f(``);hint=f(``);readOnly=f(!1);field=b({value:this.picks,required:ie(!1),disabled:this.disabled,touched:this.touched,errors:this.errors},e=>{le(e,{when:()=>this.needed(),message:x}),p(e,()=>this.readOnly())});static propDecorators={picks:[{type:d,args:[{isSignal:!0,alias:`picks`,required:!1}]}],needed:[{type:d,args:[{isSignal:!0,alias:`needed`,required:!1}]}],disabled:[{type:d,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],touched:[{type:d,args:[{isSignal:!0,alias:`touched`,required:!1}]}],errors:[{type:d,args:[{isSignal:!0,alias:`errors`,required:!1}]}],options:[{type:d,args:[{isSignal:!0,alias:`options`,required:!1}]}],label:[{type:d,args:[{isSignal:!0,alias:`label`,required:!1}]}],hint:[{type:d,args:[{isSignal:!0,alias:`hint`,required:!1}]}],readOnly:[{type:d,args:[{isSignal:!0,alias:`readOnly`,required:!1}]}]}},A=c([u({selector:`lv-select-multi-story`,changeDetection:l.OnPush,imports:[m,y,g,h,v,_],template:`<lv-story-form [field]="field">`+k+`</lv-story-form>`})],A),j=a.type().meta({title:`Forms/Select`,component:v,subcomponents:{LvOption:_},tags:[`autodocs`],decorators:[i({imports:[O,A,v,_]})],parameters:{example:{template:D,form:!0,valueType:`string | null`}},args:{...nt,value:null,picks:[],options:E,label:`Country`,hint:``,readOnly:!1,disabledReason:``},argTypes:{...it,picks:{control:`object`,description:"The initial value of a `multi` select."},options:{control:`object`},label:{control:`text`},hint:{control:`text`},readOnly:{control:`boolean`},disabledReason:{control:`text`}},render:e=>({props:e,template:`
      <lv-select-story
        ${tt}
        [options]="options"
        [label]="label"
        [hint]="hint"
        [readOnly]="readOnly"
        [disabledReason]="disabledReason"
      />
    `})}),multi=e=>({props:e,template:`
    <lv-select-multi-story
      [picks]="picks"
      [needed]="required"
      [disabled]="disabled"
      [touched]="touched"
      [errors]="errors"
      [options]="options"
      [label]="label"
      [hint]="hint"
      [readOnly]="readOnly"
    />
  `}),M={template:k,values:({picks:e})=>({value:e})},parts=(e,t=`Country`)=>{let n=T(e);return{canvas:n,combobox:n.getByRole(`combobox`,{name:t}),readout:n.queryByRole(`status`,{name:`Form value`}),list:()=>n.queryByRole(`listbox`,{name:t}),option:e=>n.getByRole(`option`,{name:e})}},N=j.story({play:async({canvasElement:e})=>{let{combobox:t,readout:n,list:r,option:i}=parts(e);await open(e),await C.click(i(`Denmark`)),await w(()=>S(n).toHaveTextContent(/^dk$/)),await w(()=>S(r()).toBeNull()),await S(t).toHaveFocus(),await S(t).toHaveTextContent(`Denmark`),await C.keyboard(`{ArrowDown}`),await w(()=>S(r()).toBeVisible()),await C.keyboard(`{ArrowDown}{Enter}`),await w(()=>S(n).toHaveTextContent(/^fr$/)),await C.keyboard(`{Delete}`),await w(()=>S(n).toHaveTextContent(/^$/))}}),P=j.story({args:{value:`fr`,hint:`Where you live`},play:async({canvasElement:e})=>{let{canvas:t,combobox:n,list:r}=parts(e);await S(n).toHaveTextContent(`France`),await S(n).toHaveAccessibleDescription(`Where you live`),await S(r()).toBeNull();let{width:i,height:a}=t.getByRole(`button`,{name:`Clear`}).getBoundingClientRect();await S(Math.min(i,a)).toBeGreaterThanOrEqual(24)}}),F=j.story({args:{value:`ch`},play:async({canvasElement:e})=>{let{combobox:t,option:n,list:r}=parts(e);await open(e);let i=n(`Switzerland`);await S(i).toHaveAttribute(`aria-selected`,`true`),await S(t).toHaveAttribute(`aria-activedescendant`,i.id),await w(()=>{let[e,t]=[i.getBoundingClientRect(),r().getBoundingClientRect()];S(e.bottom).toBeLessThanOrEqual(t.bottom+1),S(e.height).toBeGreaterThanOrEqual(24)})}}),I=j.story({args:{picks:[`fr`,`nz`],label:`Countries`},parameters:{example:M},render:multi,play:async({canvasElement:e})=>{let{canvas:t,combobox:n,readout:r,option:i,list:a}=parts(e,`Countries`);await C.click(n),await w(()=>S(a()).toBeVisible()),await C.click(i(`Belgium`)),await w(()=>S(r).toHaveTextContent(`fr,nz,be`)),await S(a()).toBeVisible(),await C.keyboard(`{Escape}`),await w(()=>S(a()).toBeNull());let o=t.getByRole(`button`,{name:`Remove France`}),{width:s,height:ee}=o.getBoundingClientRect();await S(Math.min(s,ee)).toBeGreaterThanOrEqual(24),await C.click(o),await w(()=>S(r).toHaveTextContent(/^nz,be$/)),await S(n).toHaveFocus(),await C.keyboard(`{Backspace}`),await w(()=>S(r).toHaveTextContent(/^nz$/))}}),L=j.story({args:{picks:[`be`,`ca`,`fr`,`nz`,`ch`],label:`Countries`},parameters:{example:M},render:multi,play:async({canvasElement:e})=>{let{combobox:t,list:n,option:r}=parts(e,`Countries`);await C.click(t),await w(()=>S(n()).toBeVisible()),await S(r(`Canada`)).toHaveAttribute(`aria-selected`,`true`),await S(r(`Japan`)).toHaveAttribute(`aria-selected`,`false`),await ot(n())}}),R=j.story({args:{picks:[`be`,`ca`,`fr`,`nz`,`ch`,`jp`,`pt`],label:`Countries`},parameters:{example:M},render:multi,play:async({canvasElement:e})=>{let{combobox:t,readout:n}=parts(e,`Countries`),r=e.querySelector(`lv-select`),i=r.querySelector(`.lv-select__chips`),shown=()=>[...i.children].filter(e=>getComputedStyle(e).visibility===`visible`),hidden=()=>Number(/^\+(\d+)$/.exec(shown().at(-1).textContent.trim())?.[1]??0),check=e=>{let t=shown().length-+!!hidden();S(t+hidden()).toBe(e),S(shown().at(-1).getBoundingClientRect().right).toBeLessThanOrEqual(i.getBoundingClientRect().right+1)};await w(()=>S(hidden()).toBeGreaterThan(0)),check(7),await S(r.offsetHeight).toBeLessThanOrEqual(st().fieldHeight),await S(t).toHaveTextContent(`Belgium, Canada, France, New Zealand, Switzerland, Japan, Portugal`);let a=hidden();t.focus(),await C.keyboard(`{Backspace}`),await w(()=>S(n).toHaveTextContent(/^be,ca,fr,nz,ch,jp$/)),await w(()=>S(hidden()).toBe(a-1));let o=e.querySelector(`lv-form-field`);o.style.inlineSize=`11rem`,await w(()=>S(hidden()).toBe(5)),check(6),o.style.inlineSize=``,await w(()=>S(hidden()).toBe(a-1))}}),z=j.story({args:{label:`Countries`,picks:[`gb`,`fr`,`nz`],options:[{value:`gb`,label:`United Kingdom of Great Britain and Northern Ireland`},...E]},parameters:{example:M},render:multi,play:async({canvasElement:e})=>{let t=e.querySelector(`.lv-select__chips`),n=t.querySelector(`.lv-select__count`);await w(()=>S(n).toHaveTextContent(/^\+2$/));let r=t.querySelector(`.lv-select__chip-text`);await S(r.scrollWidth).toBeGreaterThan(r.clientWidth),await S(getComputedStyle(r).textOverflow).toBe(`ellipsis`),await S(n.getBoundingClientRect().right).toBeLessThanOrEqual(t.getBoundingClientRect().right+1)}}),B=j.story({args:{required:!0,touched:!0,label:`Countries`},parameters:{example:M},render:multi,play:async({canvasElement:e})=>{let{combobox:t}=parts(e,`Countries`);await S(t).toHaveAccessibleDescription(x),await S(t).toHaveAttribute(`aria-required`,`true`)}}),V=j.story({args:{picks:[`fr`,`nz`],readOnly:!0,label:`Countries`},parameters:{example:M},render:multi,play:async({canvasElement:e})=>{let{canvas:t,combobox:n}=parts(e,`Countries`);await S(n).toHaveAttribute(`aria-readonly`,`true`),await S(t.queryByRole(`button`,{name:/Remove|Clear/})).toBeNull()}}),H=j.story({args:{picks:[`fr`,`nz`],disabled:!0,label:`Countries`},parameters:{example:M},render:multi}),U=j.story({args:{value:`fr`,required:!0},play:async({canvasElement:e})=>{let{canvas:t,combobox:n}=parts(e);await S(n).toHaveAttribute(`aria-required`,`true`),await S(t.queryByRole(`button`,{name:`Clear`})).toBeNull()}}),W=j.story({args:{required:!0},play:async({canvasElement:e})=>{let{canvas:t,combobox:n,list:r}=parts(e);await open(e),await C.keyboard(`{Escape}`),await w(()=>S(r()).toBeNull()),await S(n).not.toHaveAttribute(`aria-invalid`),t.getByRole(`button`,{name:`Submit`}).focus(),await w(()=>S(n).toHaveAccessibleDescription(x)),await S(n).toHaveAttribute(`aria-invalid`,`true`)}}),G=j.story({args:{value:`fr`,disabledReason:`Set by your organisation`},play:async({canvasElement:e})=>{let{combobox:t}=parts(e);await S(t).toHaveAttribute(`aria-disabled`,`true`),await S(t).toHaveAccessibleDescription(`Set by your organisation`)}}),K=j.story({args:{value:`fr`,readOnly:!0,hint:`Set by your organisation`},play:async({canvasElement:e})=>{let{combobox:t,list:n,readout:r}=parts(e);await S(t).toHaveAttribute(`aria-readonly`,`true`),await C.click(t),await S(t).toHaveFocus(),await C.keyboard(`{Enter}{Delete}`),await S(n()).toBeNull(),await S(r).toHaveTextContent(/^fr$/)}}),q=j.story({args:{options:E.map(e=>({...e,disabled:e.value===`ca`}))},play:async({canvasElement:e})=>{let{option:t,list:n}=parts(e);await open(e),await S(t(`Canada`)).toHaveAttribute(`aria-disabled`,`true`),await C.click(t(`Canada`)),await S(n()).toBeVisible()}}),J=j.story({args:{options:[]},parameters:{example:{values:{options:new te(`[] as { value: string; label: string; disabled?: boolean }[]`,[])}}},play:async({canvasElement:e})=>{let{canvas:t,combobox:n}=parts(e);await C.click(n),await w(()=>S(t.getByText(`No options`)).toBeVisible())}}),Y=j.story({args:{value:`xx`},play:async({canvasElement:e})=>{let{combobox:t,readout:n}=parts(e);await S(t).toHaveTextContent(/^$/),await S(n).toHaveTextContent(/^xx$/)}}),X=j.story({args:{value:`gb`,options:[{value:`gb`,label:`United Kingdom of Great Britain and Northern Ireland`},...E]},play:async({canvasElement:e})=>{let{combobox:t,option:n}=parts(e);await open(e),await S(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await S(t.clientHeight).toBeGreaterThan(40);let r=n(`United Kingdom of Great Britain and Northern Ireland`);await S(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth);let widthOf=t=>e.querySelector(t).getBoundingClientRect().width;await w(()=>S(Math.abs(widthOf(`.lv-list`)-widthOf(`.lv-form-field__box`))).toBeLessThan(1))}}),Z=j.story({args:{picks:[`fr`,`nz`],hint:`Where you have lived`,label:`Countries`},parameters:{example:{...M,template:`<div dir="rtl">${k}</div>`}},render:e=>({...multi(e),template:`<div dir="rtl">${multi(e).template}</div>`})}),Q=j.story({parameters:{controls:{disable:!0},example:s},render:()=>({template:`
      <lv-select aria-label="Unit" value="m" class="unit">
        <lv-option value="m" label="Metre" />
        <lv-option value="ft" label="Foot" />
      </lv-select>
    `,styles:[`
        .unit {
          inline-size: 12rem;
        }
      `]}),play:async({canvasElement:e})=>{let{canvas:t,combobox:n,list:r}=parts(e,`Unit`);await C.click(n),await w(()=>S(r()).toBeVisible()),await C.click(t.getByRole(`option`,{name:`Foot`})),await w(()=>S(n).toHaveTextContent(`Foot`))}}),$=j.story({parameters:{controls:{disable:!0},example:s},render:()=>({template:`
      <div class="states">
        @for (state of ['Required', 'Read-only', 'Disabled']; track state) {
          <lv-select
            [aria-label]="state"
            value="m"
            [required]="state === 'Required'"
            [readonly]="state === 'Read-only'"
            [disabled]="state === 'Disabled'"
          >
            <lv-option value="m" [label]="state" />
          </lv-select>
        }
      </div>
    `,styles:[`
        .states {
          display: grid;
          gap: 1rem;
          max-inline-size: 16rem;
        }
      `]}),play:async({canvasElement:e})=>{let combobox=t=>parts(e,t).combobox;await S(combobox(`Required`)).toHaveAttribute(`aria-required`,`true`),await S(combobox(`Read-only`)).toHaveAttribute(`aria-readonly`,`true`),await S(combobox(`Disabled`)).toHaveAttribute(`aria-disabled`,`true`)}}),lt=[`Empty`,`Chosen`,`Open`,`Multiple`,`MultipleOpen`,`MultipleManyPicks`,`MultipleLongText`,`MultipleInvalid`,`MultipleReadOnly`,`MultipleDisabled`,`Required`,`Invalid`,`Disabled`,`ReadOnly`,`DisabledOption`,`NoOptions`,`ValueWithoutAnOption`,`LongText`,`RightToLeft`,`Alone`,`AloneStates`],N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const { combobox, readout, list, option } = parts(canvasElement);
    await open(canvasElement);
    await userEvent.click(option('Denmark'));
    await waitFor(() => expect(readout).toHaveTextContent(/^dk$/));
    await waitFor(() => expect(list()).toBeNull());
    await expect(combobox).toHaveFocus();
    await expect(combobox).toHaveTextContent('Denmark');

    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(list()).toBeVisible());
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await waitFor(() => expect(readout).toHaveTextContent(/^fr$/));
    await userEvent.keyboard('{Delete}');
    await waitFor(() => expect(readout).toHaveTextContent(/^$/));
  },
})`,...N.input.parameters?.docs?.source},description:{story:`A click or a key opens the list; a pick closes it and focus stays on the select.`,...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'fr', hint: 'Where you live' },
  play: async ({ canvasElement }) => {
    const { canvas, combobox, list } = parts(canvasElement);
    await expect(combobox).toHaveTextContent('France');
    await expect(combobox).toHaveAccessibleDescription('Where you live');
    await expect(list()).toBeNull();
    const { width, height } = canvas.getByRole('button', { name: 'Clear' }).getBoundingClientRect();
    await expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
  },
})`,...P.input.parameters?.docs?.source}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'ch' },
  play: async ({ canvasElement }) => {
    const { combobox, option, list } = parts(canvasElement);
    await open(canvasElement);
    const chosen = option('Switzerland');
    await expect(chosen).toHaveAttribute('aria-selected', 'true');
    await expect(combobox).toHaveAttribute('aria-activedescendant', chosen.id);
    await waitFor(() => {
      const [row, box] = [chosen.getBoundingClientRect(), list()!.getBoundingClientRect()];
      expect(row.bottom).toBeLessThanOrEqual(box.bottom + 1);
      expect(row.height).toBeGreaterThanOrEqual(24);
    });
  },
})`,...F.input.parameters?.docs?.source},description:{story:`Open on the chosen option, scrolled into view.`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { picks: ['fr', 'nz'], label: 'Countries' },
  parameters: { example: MULTI_EXAMPLE },
  render: multi,
  play: async ({ canvasElement }) => {
    const { canvas, combobox, readout, option, list } = parts(canvasElement, 'Countries');
    await userEvent.click(combobox);
    await waitFor(() => expect(list()).toBeVisible());
    await userEvent.click(option('Belgium'));
    await waitFor(() => expect(readout).toHaveTextContent('fr,nz,be'));
    await expect(list()).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(list()).toBeNull());

    const remove = canvas.getByRole('button', { name: 'Remove France' });
    const { width, height } = remove.getBoundingClientRect();
    await expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
    await userEvent.click(remove);
    await waitFor(() => expect(readout).toHaveTextContent(/^nz,be$/));
    await expect(combobox).toHaveFocus();
    await userEvent.keyboard('{Backspace}');
    await waitFor(() => expect(readout).toHaveTextContent(/^nz$/));
  },
})`,...I.input.parameters?.docs?.source},description:{story:`Several picks are chips, in the order picked. The list stays open while picking.`,...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { picks: ['be', 'ca', 'fr', 'nz', 'ch'], label: 'Countries' },
  parameters: { example: MULTI_EXAMPLE },
  render: multi,
  play: async ({ canvasElement }) => {
    const { combobox, list, option } = parts(canvasElement, 'Countries');
    await userEvent.click(combobox);
    await waitFor(() => expect(list()).toBeVisible());
    await expect(option('Canada')).toHaveAttribute('aria-selected', 'true');
    await expect(option('Japan')).toHaveAttribute('aria-selected', 'false');
    await expectMoreBelow(list()!);
  },
})`,...L.input.parameters?.docs?.source},description:{story:`Chips stay on one line: a count stands for those that don't fit. The list shows every pick.`,...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { picks: ['be', 'ca', 'fr', 'nz', 'ch', 'jp', 'pt'], label: 'Countries' },
  parameters: { example: MULTI_EXAMPLE },
  render: multi,
  play: async ({ canvasElement }) => {
    const { combobox, readout } = parts(canvasElement, 'Countries');
    const select = canvasElement.querySelector<HTMLElement>('lv-select')!;
    const line = select.querySelector('.lv-select__chips')!;
    const shown = () =>
      [...line.children].filter((chip) => getComputedStyle(chip).visibility === 'visible');
    const hidden = () => Number(/^\\+(\\d+)$/.exec(shown().at(-1)!.textContent!.trim())?.[1] ?? 0);
    const check = (picks: number) => {
      const chips = shown().length - (hidden() ? 1 : 0);
      expect(chips + hidden()).toBe(picks);
      expect(shown().at(-1)!.getBoundingClientRect().right).toBeLessThanOrEqual(
        line.getBoundingClientRect().right + 1,
      );
    };
    await waitFor(() => expect(hidden()).toBeGreaterThan(0));
    check(7);
    await expect(select.offsetHeight).toBeLessThanOrEqual(pageFeel().fieldHeight);
    // Every pick is still said, the hidden ones too.
    await expect(combobox).toHaveTextContent(
      'Belgium, Canada, France, New Zealand, Switzerland, Japan, Portugal',
    );

    const before = hidden();
    combobox.focus();
    await userEvent.keyboard('{Backspace}');
    await waitFor(() => expect(readout).toHaveTextContent(/^be,ca,fr,nz,ch,jp$/));
    await waitFor(() => expect(hidden()).toBe(before - 1));

    const field = canvasElement.querySelector<HTMLElement>('lv-form-field')!;
    field.style.inlineSize = '11rem';
    await waitFor(() => expect(hidden()).toBe(5));
    check(6);
    field.style.inlineSize = '';
    await waitFor(() => expect(hidden()).toBe(before - 1));
  },
})`,...R.input.parameters?.docs?.source},description:{story:`The count follows the picks and the field's width; the field never grows.`,...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    label: 'Countries',
    picks: ['gb', 'fr', 'nz'],
    options: [
      { value: 'gb', label: 'United Kingdom of Great Britain and Northern Ireland' },
      ...COUNTRIES,
    ],
  },
  parameters: { example: MULTI_EXAMPLE },
  render: multi,
  play: async ({ canvasElement }) => {
    const line = canvasElement.querySelector('.lv-select__chips')!;
    const count = line.querySelector('.lv-select__count')!;
    await waitFor(() => expect(count).toHaveTextContent(/^\\+2$/));
    const text = line.querySelector('.lv-select__chip-text')!;
    await expect(text.scrollWidth).toBeGreaterThan(text.clientWidth);
    await expect(getComputedStyle(text).textOverflow).toBe('ellipsis');
    await expect(count.getBoundingClientRect().right).toBeLessThanOrEqual(
      line.getBoundingClientRect().right + 1,
    );
  },
})`,...z.input.parameters?.docs?.source},description:{story:`A first label that is too long is shortened, beside the count.`,...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true, touched: true, label: 'Countries' },
  parameters: { example: MULTI_EXAMPLE },
  render: multi,
  play: async ({ canvasElement }) => {
    const { combobox } = parts(canvasElement, 'Countries');
    await expect(combobox).toHaveAccessibleDescription(REQUIRED_MESSAGE);
    await expect(combobox).toHaveAttribute('aria-required', 'true');
  },
})`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { picks: ['fr', 'nz'], readOnly: true, label: 'Countries' },
  parameters: { example: MULTI_EXAMPLE },
  render: multi,
  play: async ({ canvasElement }) => {
    const { canvas, combobox } = parts(canvasElement, 'Countries');
    await expect(combobox).toHaveAttribute('aria-readonly', 'true');
    await expect(canvas.queryByRole('button', { name: /Remove|Clear/ })).toBeNull();
  },
})`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { picks: ['fr', 'nz'], disabled: true, label: 'Countries' },
  parameters: { example: MULTI_EXAMPLE },
  render: multi,
})`,...H.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'fr', required: true },
  play: async ({ canvasElement }) => {
    const { canvas, combobox } = parts(canvasElement);
    await expect(combobox).toHaveAttribute('aria-required', 'true');
    await expect(canvas.queryByRole('button', { name: 'Clear' })).toBeNull();
  },
})`,...U.input.parameters?.docs?.source},description:{story:`Required: nothing to clear it with, but another option can be chosen.`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvasElement }) => {
    const { canvas, combobox, list } = parts(canvasElement);
    await open(canvasElement);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(list()).toBeNull());
    await expect(combobox).not.toHaveAttribute('aria-invalid');
    canvas.getByRole('button', { name: 'Submit' }).focus();
    await waitFor(() => expect(combobox).toHaveAccessibleDescription(REQUIRED_MESSAGE));
    await expect(combobox).toHaveAttribute('aria-invalid', 'true');
  },
})`,...W.input.parameters?.docs?.source},description:{story:`Leaving it empty shows the error; opening and closing it doesn't.`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'fr', disabledReason: 'Set by your organisation' },
  play: async ({ canvasElement }) => {
    const { combobox } = parts(canvasElement);
    await expect(combobox).toHaveAttribute('aria-disabled', 'true');
    await expect(combobox).toHaveAccessibleDescription('Set by your organisation');
  },
})`,...G.input.parameters?.docs?.source}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'fr', readOnly: true, hint: 'Set by your organisation' },
  play: async ({ canvasElement }) => {
    const { combobox, list, readout } = parts(canvasElement);
    await expect(combobox).toHaveAttribute('aria-readonly', 'true');
    await userEvent.click(combobox);
    await expect(combobox).toHaveFocus();
    await userEvent.keyboard('{Enter}{Delete}');
    await expect(list()).toBeNull();
    await expect(readout).toHaveTextContent(/^fr$/);
  },
})`,...K.input.parameters?.docs?.source},description:{story:`Read-only: focusable, announced as read-only, and it doesn't open.`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    options: COUNTRIES.map((option) => ({ ...option, disabled: option.value === 'ca' })),
  },
  play: async ({ canvasElement }) => {
    const { option, list } = parts(canvasElement);
    await open(canvasElement);
    await expect(option('Canada')).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(option('Canada'));
    await expect(list()).toBeVisible();
  },
})`,...q.input.parameters?.docs?.source},description:{story:`An option disabled on its own can't be picked.`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { options: [] },
  parameters: {
    example: {
      values: {
        options: new Code('[] as { value: string; label: string; disabled?: boolean }[]', []),
      },
    },
  },
  play: async ({ canvasElement }) => {
    const { canvas, combobox } = parts(canvasElement);
    await userEvent.click(combobox);
    await waitFor(() => expect(canvas.getByText('No options')).toBeVisible());
  },
})`,...J.input.parameters?.docs?.source}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'xx' },
  play: async ({ canvasElement }) => {
    const { combobox, readout } = parts(canvasElement);
    await expect(combobox).toHaveTextContent(/^$/);
    await expect(readout).toHaveTextContent(/^xx$/);
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`A value whose option hasn't arrived is kept: nothing shows until it does.`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    value: 'gb',
    options: [
      { value: 'gb', label: 'United Kingdom of Great Britain and Northern Ireland' },
      ...COUNTRIES,
    ],
  },
  play: async ({ canvasElement }) => {
    const { combobox, option } = parts(canvasElement);
    await open(canvasElement);
    await expect(combobox.scrollWidth).toBeLessThanOrEqual(combobox.clientWidth);
    await expect(combobox.clientHeight).toBeGreaterThan(40);
    const row = option('United Kingdom of Great Britain and Northern Ireland');
    await expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth);
    // The list keeps to its field's edges.
    const widthOf = (selector: string) =>
      canvasElement.querySelector(selector)!.getBoundingClientRect().width;
    await waitFor(() =>
      expect(Math.abs(widthOf('.lv-list') - widthOf('.lv-form-field__box'))).toBeLessThan(1),
    );
  },
})`,...X.input.parameters?.docs?.source},description:{story:`Long labels wrap, in the select and in the list.`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { picks: ['fr', 'nz'], hint: 'Where you have lived', label: 'Countries' },
  parameters: {
    example: { ...MULTI_EXAMPLE, template: \`<div dir="rtl">\${MULTI_TEMPLATE}</div>\` },
  },
  render: (args) => ({
    ...multi(args),
    template: \`<div dir="rtl">\${multi(args).template}</div>\`,
  }),
})`,...Z.input.parameters?.docs?.source}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true }, example: OWN_TEMPLATE },
  render: () => ({
    template: \`
      <lv-select aria-label="Unit" value="m" class="unit">
        <lv-option value="m" label="Metre" />
        <lv-option value="ft" label="Foot" />
      </lv-select>
    \`,
    styles: [
      \`
        .unit {
          inline-size: 12rem;
        }
      \`,
    ],
  }),
  play: async ({ canvasElement }) => {
    const { canvas, combobox, list } = parts(canvasElement, 'Unit');
    await userEvent.click(combobox);
    await waitFor(() => expect(list()).toBeVisible());
    await userEvent.click(canvas.getByRole('option', { name: 'Foot' }));
    await waitFor(() => expect(combobox).toHaveTextContent('Foot'));
  },
})`,...Q.input.parameters?.docs?.source},description:{story:"Alone, outside a form field: named by its `aria-label`, with a box of its own.",...Q.input.parameters?.docs?.description}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true }, example: OWN_TEMPLATE },
  render: () => ({
    template: \`
      <div class="states">
        @for (state of ['Required', 'Read-only', 'Disabled']; track state) {
          <lv-select
            [aria-label]="state"
            value="m"
            [required]="state === 'Required'"
            [readonly]="state === 'Read-only'"
            [disabled]="state === 'Disabled'"
          >
            <lv-option value="m" [label]="state" />
          </lv-select>
        }
      </div>
    \`,
    styles: [
      \`
        .states {
          display: grid;
          gap: 1rem;
          max-inline-size: 16rem;
        }
      \`,
    ],
  }),
  play: async ({ canvasElement }) => {
    const combobox = (name: string) => parts(canvasElement, name).combobox;
    await expect(combobox('Required')).toHaveAttribute('aria-required', 'true');
    await expect(combobox('Read-only')).toHaveAttribute('aria-readonly', 'true');
    await expect(combobox('Disabled')).toHaveAttribute('aria-disabled', 'true');
  },
})`,...$.input.parameters?.docs?.source},description:{story:`Alone, it draws each state on its own box.`,...$.input.parameters?.docs?.description}}}})))()}init_select_component_stories();export{Q as Alone,$ as AloneStates,P as Chosen,G as Disabled,q as DisabledOption,N as Empty,W as Invalid,X as LongText,I as Multiple,H as MultipleDisabled,B as MultipleInvalid,z as MultipleLongText,R as MultipleManyPicks,L as MultipleOpen,V as MultipleReadOnly,J as NoOptions,F as Open,K as ReadOnly,U as Required,Z as RightToLeft,Y as ValueWithoutAnOption,lt as __namedExportsOrder};