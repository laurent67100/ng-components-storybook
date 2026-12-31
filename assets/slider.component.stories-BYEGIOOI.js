import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,i,k as a,n as o,s,t as c}from"./preview-CdbOqF7X.js";import{r as l,t as u}from"./example-B7JVSW1S.js";import{A as d,An as f,In as ee,J as p,Y as m,en as h,et as g,j as _}from"./angular-platform-_brtoaXa.js";import{a as te,l as ne,o as re,r as ie,s as v,t as y,v as b}from"./signals-UPs_Z6AZ.js";import{a as x,n as S,o as C,t as w}from"./form-field.component-2SF8gEf3.js";import{n as T,t as E}from"./slider.component-DqmtyK0y.js";import{a as D,i as O,n as ae,o as oe,r as k,s as se}from"./story-form-DD4vZpIz.js";var A,j,M,N,P,percent,F,I,L,sliderIn,bubbleIn,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_slider_component_stories(){return(init_slider_component_stories=e((()=>{n(),ee(),d(),te(),r(),i(),l(),c(),oe(),S(),C(),T(),t(),{expect:A,fireEvent:j,userEvent:M,waitFor:N,within:P}=__STORYBOOK_MODULE_TEST__,percent=e=>`${Math.round(e*100)}%`,F=`
  <lv-form-field [hint]="hint()">
    <lv-label>{{ label() }}</lv-label>
    <lv-slider [displayWith]="displayWith()">
      <input type="range" [step]="step()" [formField]="field" />
    </lv-slider>
  </lv-form-field>
`,I=class SliderStory{value=_(0);required=_(!1);disabled=_(!1);touched=_(!1);errors=_([]);label=_(``);hint=_(``);displayWith=_();from=_(0);to=_(1);step=_(.05);readOnly=_(!1);disabledReason=_(``);field=se(this,e=>{v(e,()=>this.from()),re(e,()=>this.to()),ne(e,()=>this.readOnly()),ie(e,()=>this.disabledReason()||!1)});static propDecorators={value:[{type:g,args:[{isSignal:!0,alias:`value`,required:!1}]}],required:[{type:g,args:[{isSignal:!0,alias:`required`,required:!1}]}],disabled:[{type:g,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],touched:[{type:g,args:[{isSignal:!0,alias:`touched`,required:!1}]}],errors:[{type:g,args:[{isSignal:!0,alias:`errors`,required:!1}]}],label:[{type:g,args:[{isSignal:!0,alias:`label`,required:!1}]}],hint:[{type:g,args:[{isSignal:!0,alias:`hint`,required:!1}]}],displayWith:[{type:g,args:[{isSignal:!0,alias:`displayWith`,required:!1}]}],from:[{type:g,args:[{isSignal:!0,alias:`from`,required:!1}]}],to:[{type:g,args:[{isSignal:!0,alias:`to`,required:!1}]}],step:[{type:g,args:[{isSignal:!0,alias:`step`,required:!1}]}],readOnly:[{type:g,args:[{isSignal:!0,alias:`readOnly`,required:!1}]}],disabledReason:[{type:g,args:[{isSignal:!0,alias:`disabledReason`,required:!1}]}]}},I=f([m({selector:`lv-slider-story`,changeDetection:p.OnPush,imports:[y,D,w,x,E],template:`<lv-story-form [field]="field">`+F+`</lv-story-form>`})],I),L=o.type().meta({title:`Forms/Slider`,component:E,tags:[`autodocs`],decorators:[a({imports:[I]})],parameters:{example:{template:F,values:({displayWith:e})=>({displayWith:e&&new u("(value: number) => `${Math.round(value * 100)}%`")}),form:({from:e,to:t})=>[`min(path, ${e});`,`max(path, ${t});`]}},args:{...ae,value:.5,displayWith:percent,label:`Discount`,hint:``,from:0,to:1,step:.05,readOnly:!1,disabledReason:``},argTypes:{...k,value:{...k.value,control:`number`},displayWith:{control:!1},label:{control:`text`},hint:{control:`text`},from:{control:`number`},to:{control:`number`},step:{control:`number`},readOnly:{control:`boolean`},disabledReason:{control:`text`}},render:e=>({props:e,template:`
      <lv-slider-story
        ${O}
        [displayWith]="displayWith"
        [label]="label"
        [hint]="hint"
        [from]="from"
        [to]="to"
        [step]="step"
        [readOnly]="readOnly"
        [disabledReason]="disabledReason"
      />
    `})}),sliderIn=(e,t=`Discount`)=>P(e).getByRole(`slider`,{name:t}),bubbleIn=e=>e.querySelector(`.lv-slider__bubble`),R=L.story({args:{hint:`Of the full price`},play:async({canvasElement:e})=>{let t=sliderIn(e),n=P(e).getByRole(`status`,{name:`Form value`});await A(t).toHaveAccessibleDescription(`Of the full price`),await A(bubbleIn(e)).toHaveTextContent(`50%`),await A(t).toHaveAttribute(`aria-valuetext`,`50%`);let{backgroundColor:r,color:i}=getComputedStyle(bubbleIn(e));await A([r,i]).toEqual([s(`--lv-tooltip-bg`),s(`--lv-tooltip-fg`)]),await A(t.getBoundingClientRect().height).toBeGreaterThanOrEqual(44),await j.input(t,{target:{value:`0.7`}}),await N(()=>A(bubbleIn(e)).toHaveTextContent(`70%`)),await A(t).toHaveAttribute(`aria-valuetext`,`70%`),await A(n).toHaveTextContent(`0.7`),await j.input(t,{target:{value:`0.5`}})}}),z=L.story({args:{value:0},play:async({canvasElement:e})=>{await N(()=>A(bubbleIn(e).getBoundingClientRect().left).toBeCloseTo(sliderIn(e).getBoundingClientRect().left,0))}}),B=L.story({args:{value:1},play:async({canvasElement:e})=>{await N(()=>A(bubbleIn(e).getBoundingClientRect().right).toBeCloseTo(sliderIn(e).getBoundingClientRect().right,0))}}),V=L.story({args:{label:`Guests`,value:4,from:1,to:10,step:1,displayWith:void 0},play:async({canvasElement:e})=>{await N(()=>A(bubbleIn(e)).toHaveTextContent(`4`)),await A(sliderIn(e,`Guests`)).not.toHaveAttribute(`aria-valuetext`)}}),H=L.story({play:async({canvasElement:e})=>{await M.tab(),await A(sliderIn(e)).toHaveFocus();let t=e.querySelector(`.lv-slider__control`);await A(getComputedStyle(t,`::after`).outlineStyle).toBe(`solid`)}}),U=L.story({args:{required:!0},play:async({canvasElement:e})=>{await A(sliderIn(e,`Discount required`)).toBeVisible(),await A(P(e).getByTitle(`required`)).toBeVisible()}}),W=L.story({args:{value:.9,touched:!0,errors:[{kind:`approval`,message:`Ask for approval above 80%`}]},play:async({canvasElement:e})=>{let t=sliderIn(e);await N(()=>A(t).toHaveAttribute(`aria-invalid`,`true`)),await A(t).toHaveAccessibleDescription(`Ask for approval above 80%`)}}),G=L.story({args:{disabledReason:`No discount this month`},play:async({canvasElement:e})=>{await A(sliderIn(e)).toBeDisabled(),await A(sliderIn(e)).toHaveAccessibleDescription(`No discount this month`)}}),K=L.story({args:{readOnly:!0,hint:`Set by your organisation`},play:async({canvasElement:e})=>{let t=sliderIn(e);await A(t).toHaveAttribute(`aria-readonly`,`true`),await A(t).toHaveAccessibleDescription(/read-only/);let styleOf=t=>getComputedStyle(e.querySelector(`.lv-slider__${t}`));await A(styleOf(`fill`).backgroundColor).toBe(s(`--lv-accent`)),await A(styleOf(`track`).borderTopStyle).toBe(`dashed`),await A(styleOf(`bubble`).outlineStyle).toBe(`dashed`),await A(styleOf(`bubble`).color).toBe(s(`--lv-text`)),await j.input(t,{target:{value:`0.7`}}),await A(t).toHaveValue(`0.5`),await A(bubbleIn(e)).toHaveTextContent(`50%`)}}),q=L.story({parameters:{example:{values:{displayWith:new u("(value: number) => `${Math.round(value * 100)}% of the full price, which is more than most of our customers ever get`")}}},args:{value:.85,displayWith:e=>`${percent(e)} of the full price, which is more than most of our customers ever get`},play:async({canvasElement:e})=>{let t=bubbleIn(e).getBoundingClientRect(),n=sliderIn(e).getBoundingClientRect();await A(t.width).toBeLessThanOrEqual(n.width+.5)}}),J=L.story({args:{value:.2,hint:`Of the full price`},parameters:{example:{template:`<div dir="rtl">${F}</div>`}},decorators:[e=>({...e(),template:`<div dir="rtl">${e().template}</div>`})],play:async({canvasElement:e})=>{let t=sliderIn(e).getBoundingClientRect();await N(()=>A(bubbleIn(e).getBoundingClientRect().left).toBeGreaterThan(t.left+t.width/2))}}),Y=`
    <div class="alone">
      <lv-slider><input type="range" aria-label="Volume" [formField]="field" /></lv-slider>
    </div>
  `,X=`
    .alone {
      inline-size: min(24rem, 100%);
    }
  `,Z=class SliderAloneStory{field=b(h(30))},Z=f([m({selector:`lv-slider-alone-story`,changeDetection:p.OnPush,imports:[y,E],template:Y,styles:X})],Z),Q=L.story({decorators:[a({imports:[Z]})],parameters:{controls:{disable:!0},example:{template:Y,styles:X,values:{value:30},form:!0}},render:()=>({template:`<lv-slider-alone-story />`}),play:async({canvasElement:e})=>{await A(sliderIn(e,`Volume`)).toHaveValue(`30`),await N(()=>A(bubbleIn(e)).toHaveTextContent(`30`))}}),$=[`Default`,`Minimum`,`Maximum`,`WithoutDisplayWith`,`Focused`,`Required`,`Invalid`,`Disabled`,`ReadOnly`,`LongText`,`RightToLeft`,`Alone`],R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { hint: 'Of the full price' },
  play: async ({ canvasElement }) => {
    const slider = sliderIn(canvasElement);
    const readout = within(canvasElement).getByRole('status', { name: 'Form value' });
    await expect(slider).toHaveAccessibleDescription('Of the full price');
    await expect(bubbleIn(canvasElement)).toHaveTextContent('50%');
    await expect(slider).toHaveAttribute('aria-valuetext', '50%');
    const { backgroundColor, color } = getComputedStyle(bubbleIn(canvasElement));
    await expect([backgroundColor, color]).toEqual([
      tokenColor('--lv-tooltip-bg'),
      tokenColor('--lv-tooltip-fg'),
    ]);
    await expect(slider.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    // Simulated keys and clicks don't move a range input: say what the browser would.
    await fireEvent.input(slider, { target: { value: '0.7' } });
    await waitFor(() => expect(bubbleIn(canvasElement)).toHaveTextContent('70%'));
    await expect(slider).toHaveAttribute('aria-valuetext', '70%');
    await expect(readout).toHaveTextContent('0.7');
    await fireEvent.input(slider, { target: { value: '0.5' } });
  },
})`,...R.input.parameters?.docs?.source},description:{story:"`displayWith` words the value in the bubble and for screen readers; the value is a number.",...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 0 },
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(bubbleIn(canvasElement).getBoundingClientRect().left).toBeCloseTo(
        sliderIn(canvasElement).getBoundingClientRect().left,
        0,
      ),
    );
  },
})`,...z.input.parameters?.docs?.source},description:{story:`The bubble stays inside the slider at both ends.`,...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 1 },
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(bubbleIn(canvasElement).getBoundingClientRect().right).toBeCloseTo(
        sliderIn(canvasElement).getBoundingClientRect().right,
        0,
      ),
    );
  },
})`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { label: 'Guests', value: 4, from: 1, to: 10, step: 1, displayWith: undefined },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(bubbleIn(canvasElement)).toHaveTextContent('4'));
    await expect(sliderIn(canvasElement, 'Guests')).not.toHaveAttribute('aria-valuetext');
  },
})`,...V.input.parameters?.docs?.source},description:{story:"Without `displayWith`, the bubble shows the number.",...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    await userEvent.tab();
    await expect(sliderIn(canvasElement)).toHaveFocus();
    // The ring is the control's, so that it leaves out the area that reacts above the track.
    const control = canvasElement.querySelector('.lv-slider__control')!;
    await expect(getComputedStyle(control, '::after').outlineStyle).toBe('solid');
  },
})`,...H.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvasElement }) => {
    await expect(sliderIn(canvasElement, 'Discount required')).toBeVisible();
    await expect(within(canvasElement).getByTitle('required')).toBeVisible();
  },
})`,...U.input.parameters?.docs?.source},description:{story:`The marker is visible. \`required\` doesn't apply to a range input, so "required" is part of the
spoken name.`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    value: 0.9,
    touched: true,
    errors: [{ kind: 'approval', message: 'Ask for approval above 80%' }],
  },
  play: async ({ canvasElement }) => {
    const slider = sliderIn(canvasElement);
    await waitFor(() => expect(slider).toHaveAttribute('aria-invalid', 'true'));
    await expect(slider).toHaveAccessibleDescription('Ask for approval above 80%');
  },
})`,...W.input.parameters?.docs?.source}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { disabledReason: 'No discount this month' },
  play: async ({ canvasElement }) => {
    await expect(sliderIn(canvasElement)).toBeDisabled();
    await expect(sliderIn(canvasElement)).toHaveAccessibleDescription('No discount this month');
  },
})`,...G.input.parameters?.docs?.source}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { readOnly: true, hint: 'Set by your organisation' },
  play: async ({ canvasElement }) => {
    const slider = sliderIn(canvasElement);
    await expect(slider).toHaveAttribute('aria-readonly', 'true');
    await expect(slider).toHaveAccessibleDescription(/read-only/);
    const styleOf = (part: string) =>
      getComputedStyle(canvasElement.querySelector(\`.lv-slider__\${part}\`)!);
    await expect(styleOf('fill').backgroundColor).toBe(tokenColor('--lv-accent'));
    await expect(styleOf('track').borderTopStyle).toBe('dashed');
    await expect(styleOf('bubble').outlineStyle).toBe('dashed');
    await expect(styleOf('bubble').color).toBe(tokenColor('--lv-text'));
    await fireEvent.input(slider, { target: { value: '0.7' } });
    await expect(slider).toHaveValue('0.5');
    await expect(bubbleIn(canvasElement)).toHaveTextContent('50%');
  },
})`,...K.input.parameters?.docs?.source},description:{story:`Read-only keeps the fill, with a dashed track and bubble and no hover. It refuses every change,
which browsers don't do, and is announced.`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    example: {
      values: {
        displayWith: new Code(
          '(value: number) => \`\${Math.round(value * 100)}% of the full price, which is more than most of our customers ever get\`',
        ),
      },
    },
  },
  args: {
    value: 0.85,
    displayWith: (value: number) =>
      \`\${percent(value)} of the full price, which is more than most of our customers ever get\`,
  },
  play: async ({ canvasElement }) => {
    const bubble = bubbleIn(canvasElement).getBoundingClientRect();
    const slider = sliderIn(canvasElement).getBoundingClientRect();
    await expect(bubble.width).toBeLessThanOrEqual(slider.width + 0.5);
  },
})`,...q.input.parameters?.docs?.source},description:{story:`A long text wraps inside the slider's width.`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 0.2, hint: 'Of the full price' },
  parameters: { example: { template: \`<div dir="rtl">\${TEMPLATE}</div>\` } },
  decorators: [(story) => ({ ...story(), template: \`<div dir="rtl">\${story().template}</div>\` })],
  play: async ({ canvasElement }) => {
    const slider = sliderIn(canvasElement).getBoundingClientRect();
    await waitFor(() =>
      expect(bubbleIn(canvasElement).getBoundingClientRect().left).toBeGreaterThan(
        slider.left + slider.width / 2,
      ),
    );
  },
})`,...J.input.parameters?.docs?.source},description:{story:`The minimum is on the right.`,...J.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [moduleMetadata({ imports: [SliderAloneStory] })],
  parameters: {
    controls: { disable: true },
    example: { template: ALONE_TEMPLATE, styles: ALONE_STYLES, values: { value: 30 }, form: true },
  },
  render: () => ({ template: \`<lv-slider-alone-story />\` }),
  play: async ({ canvasElement }) => {
    await expect(sliderIn(canvasElement, 'Volume')).toHaveValue('30');
    await waitFor(() => expect(bubbleIn(canvasElement)).toHaveTextContent('30'));
  },
})`,...Q.input.parameters?.docs?.source},description:{story:"Alone, outside a form field, named by its `aria-label`, on the browser's range of 0 to 100.",...Q.input.parameters?.docs?.description}}}})))()}init_slider_component_stories();export{Q as Alone,R as Default,G as Disabled,H as Focused,W as Invalid,q as LongText,B as Maximum,z as Minimum,K as ReadOnly,U as Required,J as RightToLeft,V as WithoutDisplayWith,$ as __namedExportsOrder};