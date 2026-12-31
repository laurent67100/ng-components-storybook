import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,k as i,n as a,t as o}from"./preview-CdbOqF7X.js";import{A as s,An as c,In as l,J as u,Y as d,en as f,et as p,j as m}from"./angular-platform-_brtoaXa.js";import{a as h,l as g,r as _,t as v,v as y}from"./signals-UPs_Z6AZ.js";import{a as b,n as x,o as S,t as C}from"./form-field.component-2SF8gEf3.js";import{n as w,t as T}from"./switch.component-6r3Nj8_h.js";import{a as E,i as ee,n as te,o as ne,r as D,s as O,t as k}from"./story-form-DD4vZpIz.js";var A,j,M,N,P,F,I,switchIn,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_switch_component_stories(){return(init_switch_component_stories=e((()=>{n(),l(),s(),h(),r(),o(),ne(),x(),S(),w(),t(),{expect:A,userEvent:j,waitFor:M,within:N}=__STORYBOOK_MODULE_TEST__,P=`
  <lv-form-field [hint]="hint()">
    @if (fieldLabel()) {
      <lv-label>{{ fieldLabel() }}</lv-label>
    }
    <lv-switch
      ><input type="checkbox" role="switch" [formField]="field" />{{ label() }}</lv-switch
    >
  </lv-form-field>
`,F=class SwitchStory{value=m(!1);required=m(!1);disabled=m(!1);touched=m(!1);errors=m([]);label=m(``);fieldLabel=m(``);hint=m(``);readOnly=m(!1);disabledReason=m(``);field=O(this,e=>{g(e,()=>this.readOnly()),_(e,()=>this.disabledReason()||!1)});static propDecorators={value:[{type:p,args:[{isSignal:!0,alias:`value`,required:!1}]}],required:[{type:p,args:[{isSignal:!0,alias:`required`,required:!1}]}],disabled:[{type:p,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],touched:[{type:p,args:[{isSignal:!0,alias:`touched`,required:!1}]}],errors:[{type:p,args:[{isSignal:!0,alias:`errors`,required:!1}]}],label:[{type:p,args:[{isSignal:!0,alias:`label`,required:!1}]}],fieldLabel:[{type:p,args:[{isSignal:!0,alias:`fieldLabel`,required:!1}]}],hint:[{type:p,args:[{isSignal:!0,alias:`hint`,required:!1}]}],readOnly:[{type:p,args:[{isSignal:!0,alias:`readOnly`,required:!1}]}],disabledReason:[{type:p,args:[{isSignal:!0,alias:`disabledReason`,required:!1}]}]}},F=c([d({selector:`lv-switch-story`,changeDetection:u.OnPush,imports:[v,E,C,b,T],template:`<lv-story-form [field]="field">`+P+`</lv-story-form>`})],F),I=a.type().meta({title:`Forms/Switch`,component:T,tags:[`autodocs`],decorators:[i({imports:[F]})],parameters:{example:{template:P,form:!0}},args:{...te,value:!1,label:`Newsletter`,fieldLabel:``,hint:``,readOnly:!1,disabledReason:``},argTypes:{...D,value:{...D.value,control:`boolean`},label:{control:`text`},fieldLabel:{control:`text`},hint:{control:`text`},readOnly:{control:`boolean`},disabledReason:{control:`text`}},render:e=>({props:e,template:`
      <lv-switch-story
        ${ee}
        [label]="label"
        [fieldLabel]="fieldLabel"
        [hint]="hint"
        [readOnly]="readOnly"
        [disabledReason]="disabledReason"
      />
    `})}),switchIn=(e,t=`Newsletter`)=>N(e).getByRole(`switch`,{name:t}),L=I.story({play:async({canvasElement:e})=>{let t=N(e).getByRole(`status`,{name:`Form value`});await A(t).toHaveTextContent(`false`),await j.click(switchIn(e)),await M(()=>A(t).toHaveTextContent(`true`)),await j.click(e.querySelector(`.lv-toggle__text`)),await M(()=>A(t).toHaveTextContent(`false`)),await j.keyboard(` `),await M(()=>A(t).toHaveTextContent(`true`)),await j.keyboard(` `)}}),R=I.story({args:{value:!0},play:async({canvasElement:e})=>A(switchIn(e)).toBeChecked()}),z=I.story({args:{fieldLabel:`Emails`,hint:`At most one a week`},play:async({canvasElement:e})=>{let t=N(e).getByRole(`group`,{name:`Emails`});await A(switchIn(t)).toHaveAccessibleDescription(`At most one a week`)}}),B=I.story({args:{label:``,fieldLabel:`Newsletter`},play:async({canvasElement:e})=>{await A(N(e).queryByRole(`group`)).toBeNull(),await j.click(N(e).getByText(`Newsletter`)),await A(switchIn(e)).toBeChecked()}}),V=I.story({args:{required:!0},play:async({canvasElement:e})=>{await A(switchIn(e)).toBeRequired(),await A(N(e).getByTitle(`required`)).toBeVisible()}}),H=I.story({args:{required:!0},play:async({canvasElement:e})=>{let t=switchIn(e);await j.tab(),await A(t).toHaveFocus(),await j.tab(),await M(()=>A(t).toHaveAccessibleDescription(k)),await A(t).toHaveAttribute(`aria-invalid`,`true`)}}),U=I.story({args:{value:!0,disabledReason:`Set by your organisation`},play:async({canvasElement:e})=>{await A(switchIn(e)).toBeDisabled(),await A(switchIn(e)).toHaveAccessibleDescription(`Set by your organisation`)}}),W=I.story({args:{disabled:!0}}),G=I.story({args:{value:!0,touched:!0,errors:[{kind:`server`,message:`Not available yet`}]},play:async({canvasElement:e})=>{let t=switchIn(e);await A(t).toBeChecked(),await A(t).toHaveAccessibleDescription(`Not available yet`)}}),K=I.story({args:{value:!0,readOnly:!0,hint:`Set by your organisation`},play:async({canvasElement:e})=>{let t=switchIn(e);await A(t).toHaveAttribute(`aria-readonly`,`true`),await A(t).toHaveAccessibleDescription(`Set by your organisation read-only`),await j.click(t),await j.click(e.querySelector(`.lv-toggle__text`)),await j.keyboard(` `),await A(t).toBeChecked()}}),q=I.story({args:{readOnly:!0}}),J=I.story({args:{label:`I have read the conditions, I agree to them, and I understand that they can change with one month of notice`},play:async({canvasElement:e})=>{let t=e.querySelector(`.lv-toggle__text`);await A(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await A(t.clientHeight).toBeGreaterThan(40)}}),Y=I.story({args:{value:!0,hint:`At most one a week`},parameters:{example:{template:`<div dir="rtl">${P}</div>`}},decorators:[e=>({...e(),template:`<div dir="rtl">${e().template}</div>`})]}),X=`
  <lv-switch>
    <input type="checkbox" role="switch" aria-label="Dark mode" [formField]="field" />
  </lv-switch>
`,Z=class SwitchAloneStory{field=y(f(!1))},Z=c([d({selector:`lv-switch-alone-story`,changeDetection:u.OnPush,imports:[v,T],template:X})],Z),Q=I.story({decorators:[i({imports:[Z]})],parameters:{controls:{disable:!0},example:{template:X}},render:()=>({template:`<lv-switch-alone-story />`}),play:async({canvasElement:e})=>{let{width:t,height:n}=switchIn(e,`Dark mode`).getBoundingClientRect();await A(Math.min(t,n)).toBeGreaterThanOrEqual(24)}}),$=[`Off`,`On`,`InANamedGroup`,`LabelledByTheField`,`Required`,`Invalid`,`Disabled`,`DisabledOff`,`OnInvalid`,`ReadOnly`,`ReadOnlyOff`,`LongText`,`RightToLeft`,`Alone`],L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const readout = canvas.getByRole('status', { name: 'Form value' });
    await expect(readout).toHaveTextContent('false');
    await userEvent.click(switchIn(canvasElement));
    await waitFor(() => expect(readout).toHaveTextContent('true'));
    await userEvent.click(canvasElement.querySelector('.lv-toggle__text')!);
    await waitFor(() => expect(readout).toHaveTextContent('false'));
    await userEvent.keyboard(' ');
    await waitFor(() => expect(readout).toHaveTextContent('true'));
    await userEvent.keyboard(' ');
  },
})`,...L.input.parameters?.docs?.source},description:{story:`A click on the box or the text toggles it, and so does Space; the value is a boolean.`,...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: true },
  play: async ({ canvasElement }) => expect(switchIn(canvasElement)).toBeChecked(),
})`,...R.input.parameters?.docs?.source}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { fieldLabel: 'Emails', hint: 'At most one a week' },
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', { name: 'Emails' });
    await expect(switchIn(group)).toHaveAccessibleDescription('At most one a week');
  },
})`,...z.input.parameters?.docs?.source},description:{story:"With its own text and an `lv-label`, the field is a group named by the `lv-label`.",...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { label: '', fieldLabel: 'Newsletter' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('group')).toBeNull();
    await userEvent.click(within(canvasElement).getByText('Newsletter'));
    await expect(switchIn(canvasElement)).toBeChecked();
  },
})`,...B.input.parameters?.docs?.source},description:{story:"Without its own text, the `lv-label` names the control, and a click on it toggles.",...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvasElement }) => {
    await expect(switchIn(canvasElement)).toBeRequired();
    await expect(within(canvasElement).getByTitle('required')).toBeVisible();
  },
})`,...V.input.parameters?.docs?.source},description:{story:`The marker is visible; screen readers hear "required" from the input itself.`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvasElement }) => {
    const control = switchIn(canvasElement);
    await userEvent.tab();
    await expect(control).toHaveFocus();
    await userEvent.tab();
    await waitFor(() => expect(control).toHaveAccessibleDescription(REQUIRED_MESSAGE));
    await expect(control).toHaveAttribute('aria-invalid', 'true');
  },
})`,...H.input.parameters?.docs?.source},description:{story:`Required means on: leaving it off shows the error.`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: true, disabledReason: 'Set by your organisation' },
  play: async ({ canvasElement }) => {
    await expect(switchIn(canvasElement)).toBeDisabled();
    await expect(switchIn(canvasElement)).toHaveAccessibleDescription('Set by your organisation');
  },
})`,...U.input.parameters?.docs?.source}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({ args: { disabled: true } })`,...W.input.parameters?.docs?.source}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: true, touched: true, errors: [{ kind: 'server', message: 'Not available yet' }] },
  play: async ({ canvasElement }) => {
    const control = switchIn(canvasElement);
    await expect(control).toBeChecked();
    await expect(control).toHaveAccessibleDescription('Not available yet');
  },
})`,...G.input.parameters?.docs?.source},description:{story:`An error on a switch that is on, as from a server.`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: true, readOnly: true, hint: 'Set by your organisation' },
  play: async ({ canvasElement }) => {
    const control = switchIn(canvasElement);
    await expect(control).toHaveAttribute('aria-readonly', 'true');
    await expect(control).toHaveAccessibleDescription('Set by your organisation read-only');
    await userEvent.click(control);
    await userEvent.click(canvasElement.querySelector('.lv-toggle__text')!);
    await userEvent.keyboard(' ');
    await expect(control).toBeChecked();
  },
})`,...K.input.parameters?.docs?.source},description:{story:`Read-only refuses pointer and keyboard, which browsers don't do, and is announced.`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({ args: { readOnly: true } })`,...q.input.parameters?.docs?.source}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    label:
      'I have read the conditions, I agree to them, and I understand that they can change with one month of notice',
  },
  play: async ({ canvasElement }) => {
    const text = canvasElement.querySelector<HTMLElement>('.lv-toggle__text')!;
    await expect(text.scrollWidth).toBeLessThanOrEqual(text.clientWidth);
    await expect(text.clientHeight).toBeGreaterThan(40);
  },
})`,...J.input.parameters?.docs?.source},description:{story:`Long text wraps beside the control.`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: true, hint: 'At most one a week' },
  parameters: { example: { template: \`<div dir="rtl">\${TEMPLATE}</div>\` } },
  decorators: [(story) => ({ ...story(), template: \`<div dir="rtl">\${story().template}</div>\` })],
})`,...Y.input.parameters?.docs?.source}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [moduleMetadata({ imports: [SwitchAloneStory] })],
  parameters: { controls: { disable: true }, example: { template: ALONE_TEMPLATE } },
  render: () => ({ template: \`<lv-switch-alone-story />\` }),
  play: async ({ canvasElement }) => {
    const { width, height } = switchIn(canvasElement, 'Dark mode').getBoundingClientRect();
    await expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
  },
})`,...Q.input.parameters?.docs?.source},description:{story:"Alone, outside a form field, named by its `aria-label`.",...Q.input.parameters?.docs?.description}}}})))()}init_switch_component_stories();export{Q as Alone,U as Disabled,W as DisabledOff,z as InANamedGroup,H as Invalid,B as LabelledByTheField,J as LongText,L as Off,R as On,G as OnInvalid,K as ReadOnly,q as ReadOnlyOff,V as Required,Y as RightToLeft,$ as __namedExportsOrder};