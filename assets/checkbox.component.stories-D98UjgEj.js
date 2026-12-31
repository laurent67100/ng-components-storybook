import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,k as i,n as a,t as o}from"./preview-CdbOqF7X.js";import{A as s,An as c,In as l,J as u,Y as d,en as f,et as p,j as m}from"./angular-platform-_brtoaXa.js";import{a as h,l as g,r as _,t as v,v as y}from"./signals-UPs_Z6AZ.js";import{a as b,n as x,o as S,t as C}from"./form-field.component-2SF8gEf3.js";import{n as w,t as T}from"./checkbox.component-DznGyC2J.js";import{a as ee,i as te,n as ne,o as re,r as E,s as ie,t as ae}from"./story-form-DD4vZpIz.js";var D,O,k,A,j,M,N,checkboxIn,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_checkbox_component_stories(){return(init_checkbox_component_stories=e((()=>{n(),l(),s(),h(),r(),o(),re(),x(),S(),w(),t(),{expect:D,userEvent:O,waitFor:k,within:A}=__STORYBOOK_MODULE_TEST__,j=`
  <lv-form-field [hint]="hint()">
    @if (fieldLabel()) {
      <lv-label>{{ fieldLabel() }}</lv-label>
    }
    <lv-checkbox
      ><input type="checkbox" [indeterminate]="indeterminate()" [formField]="field" />{{
        label()
      }}</lv-checkbox
    >
  </lv-form-field>
`,M=class CheckboxStory{value=m(!1);required=m(!1);disabled=m(!1);touched=m(!1);errors=m([]);label=m(``);fieldLabel=m(``);hint=m(``);indeterminate=m(!1);readOnly=m(!1);disabledReason=m(``);field=ie(this,e=>{g(e,()=>this.readOnly()),_(e,()=>this.disabledReason()||!1)});static propDecorators={value:[{type:p,args:[{isSignal:!0,alias:`value`,required:!1}]}],required:[{type:p,args:[{isSignal:!0,alias:`required`,required:!1}]}],disabled:[{type:p,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],touched:[{type:p,args:[{isSignal:!0,alias:`touched`,required:!1}]}],errors:[{type:p,args:[{isSignal:!0,alias:`errors`,required:!1}]}],label:[{type:p,args:[{isSignal:!0,alias:`label`,required:!1}]}],fieldLabel:[{type:p,args:[{isSignal:!0,alias:`fieldLabel`,required:!1}]}],hint:[{type:p,args:[{isSignal:!0,alias:`hint`,required:!1}]}],indeterminate:[{type:p,args:[{isSignal:!0,alias:`indeterminate`,required:!1}]}],readOnly:[{type:p,args:[{isSignal:!0,alias:`readOnly`,required:!1}]}],disabledReason:[{type:p,args:[{isSignal:!0,alias:`disabledReason`,required:!1}]}]}},M=c([d({selector:`lv-checkbox-story`,changeDetection:u.OnPush,imports:[v,ee,C,b,T],template:`<lv-story-form [field]="field">`+j+`</lv-story-form>`})],M),N=a.type().meta({title:`Forms/Checkbox`,component:T,tags:[`autodocs`],decorators:[i({imports:[M]})],parameters:{example:{template:j,form:!0}},args:{...ne,value:!1,label:`I accept the terms`,fieldLabel:``,hint:``,indeterminate:!1,readOnly:!1,disabledReason:``},argTypes:{...E,value:{...E.value,control:`boolean`},label:{control:`text`},fieldLabel:{control:`text`},hint:{control:`text`},indeterminate:{control:`boolean`},readOnly:{control:`boolean`},disabledReason:{control:`text`}},render:e=>({props:e,template:`
      <lv-checkbox-story
        ${te}
        [label]="label"
        [fieldLabel]="fieldLabel"
        [hint]="hint"
        [indeterminate]="indeterminate"
        [readOnly]="readOnly"
        [disabledReason]="disabledReason"
      />
    `})}),checkboxIn=(e,t=`I accept the terms`)=>A(e).getByRole(`checkbox`,{name:t}),P=N.story({play:async({canvasElement:e})=>{let t=A(e).getByRole(`status`,{name:`Form value`});await D(t).toHaveTextContent(`false`),await O.click(checkboxIn(e)),await k(()=>D(t).toHaveTextContent(`true`)),await O.click(e.querySelector(`.lv-toggle__text`)),await k(()=>D(t).toHaveTextContent(`false`)),await O.keyboard(` `),await k(()=>D(t).toHaveTextContent(`true`)),await O.keyboard(` `)}}),F=N.story({args:{value:!0},play:async({canvasElement:e})=>D(checkboxIn(e)).toBeChecked()}),I=N.story({args:{indeterminate:!0,label:`All photos`},play:async({canvasElement:e})=>{await D(checkboxIn(e,`All photos`)).toBePartiallyChecked();let t=e.querySelector(`.lv-checkbox__mark--mixed`);await D(getComputedStyle(t).opacity).toBe(`1`)}}),L=N.story({args:{fieldLabel:`Conditions`,hint:`Last changed in June`},play:async({canvasElement:e})=>{let t=A(e).getByRole(`group`,{name:`Conditions`});await D(checkboxIn(t)).toHaveAccessibleDescription(`Last changed in June`)}}),R=N.story({args:{label:``,fieldLabel:`I accept the terms`},play:async({canvasElement:e})=>{await D(A(e).queryByRole(`group`)).toBeNull(),await O.click(A(e).getByText(`I accept the terms`)),await D(checkboxIn(e)).toBeChecked()}}),z=N.story({args:{required:!0},play:async({canvasElement:e})=>{await D(checkboxIn(e)).toBeRequired(),await D(A(e).getByTitle(`required`)).toBeVisible()}}),B=N.story({args:{required:!0},play:async({canvasElement:e})=>{let t=checkboxIn(e);await O.tab(),await D(t).toHaveFocus(),await O.tab(),await k(()=>D(t).toHaveAccessibleDescription(ae)),await D(t).toHaveAttribute(`aria-invalid`,`true`)}}),V=N.story({args:{value:!0,disabledReason:`Set by your organisation`},play:async({canvasElement:e})=>{await D(checkboxIn(e)).toBeDisabled(),await D(checkboxIn(e)).toHaveAccessibleDescription(`Set by your organisation`)}}),H=N.story({args:{disabled:!0}}),U=N.story({args:{value:!0,touched:!0,errors:[{kind:`server`,message:`Not available yet`}]},play:async({canvasElement:e})=>{let t=checkboxIn(e);await D(t).toBeChecked(),await D(t).toHaveAccessibleDescription(`Not available yet`)}}),W=N.story({args:{indeterminate:!0,disabled:!0}}),G=N.story({args:{indeterminate:!0,readOnly:!0},play:async({canvasElement:e})=>{await O.click(checkboxIn(e)),await D(checkboxIn(e)).toBePartiallyChecked()}}),K=N.story({args:{value:!0,readOnly:!0,hint:`Set by your organisation`},play:async({canvasElement:e})=>{let t=checkboxIn(e);await D(t).toHaveAttribute(`aria-readonly`,`true`),await D(t).toHaveAccessibleDescription(`Set by your organisation read-only`),await O.click(t),await O.click(e.querySelector(`.lv-toggle__text`)),await O.keyboard(` `),await D(t).toBeChecked()}}),q=N.story({args:{readOnly:!0}}),J=N.story({args:{label:`I have read the conditions, I agree to them, and I understand that they can change with one month of notice`},play:async({canvasElement:e})=>{let t=e.querySelector(`.lv-toggle__text`);await D(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await D(t.clientHeight).toBeGreaterThan(40)}}),Y=N.story({args:{value:!0,hint:`At most one a week`},parameters:{example:{template:`<div dir="rtl">${j}</div>`}},decorators:[e=>({...e(),template:`<div dir="rtl">${e().template}</div>`})]}),X=`
    <lv-checkbox>
      <input type="checkbox" aria-label="Select row 1" [formField]="field" />
    </lv-checkbox>
  `,Z=class CheckboxAloneStory{field=y(f(!1))},Z=c([d({selector:`lv-checkbox-alone-story`,changeDetection:u.OnPush,imports:[v,T],template:X})],Z),Q=N.story({decorators:[i({imports:[Z]})],parameters:{controls:{disable:!0},example:{template:X}},render:()=>({template:`<lv-checkbox-alone-story />`}),play:async({canvasElement:e})=>{let{width:t,height:n}=checkboxIn(e,`Select row 1`).getBoundingClientRect();await D(Math.min(t,n)).toBeGreaterThanOrEqual(24)}}),$=[`Unchecked`,`Checked`,`Mixed`,`InANamedGroup`,`LabelledByTheField`,`Required`,`Invalid`,`Disabled`,`DisabledUnchecked`,`CheckedInvalid`,`DisabledMixed`,`ReadOnlyMixed`,`ReadOnly`,`ReadOnlyUnchecked`,`LongText`,`RightToLeft`,`Alone`],P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const readout = canvas.getByRole('status', { name: 'Form value' });
    await expect(readout).toHaveTextContent('false');
    await userEvent.click(checkboxIn(canvasElement));
    await waitFor(() => expect(readout).toHaveTextContent('true'));
    await userEvent.click(canvasElement.querySelector('.lv-toggle__text')!);
    await waitFor(() => expect(readout).toHaveTextContent('false'));
    await userEvent.keyboard(' ');
    await waitFor(() => expect(readout).toHaveTextContent('true'));
    await userEvent.keyboard(' ');
  },
})`,...P.input.parameters?.docs?.source},description:{story:`A click on the box or the text toggles it, and so does Space; the value is a boolean.`,...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: true },
  play: async ({ canvasElement }) => expect(checkboxIn(canvasElement)).toBeChecked(),
})`,...F.input.parameters?.docs?.source}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { indeterminate: true, label: 'All photos' },
  play: async ({ canvasElement }) => {
    await expect(checkboxIn(canvasElement, 'All photos')).toBePartiallyChecked();
    const mark = canvasElement.querySelector('.lv-checkbox__mark--mixed')!;
    await expect(getComputedStyle(mark).opacity).toBe('1');
  },
})`,...I.input.parameters?.docs?.source},description:{story:"The native `indeterminate` property, announced as mixed.",...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { fieldLabel: 'Conditions', hint: 'Last changed in June' },
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', { name: 'Conditions' });
    await expect(checkboxIn(group)).toHaveAccessibleDescription('Last changed in June');
  },
})`,...L.input.parameters?.docs?.source},description:{story:"With its own text and an `lv-label`, the field is a group named by the `lv-label`.",...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { label: '', fieldLabel: 'I accept the terms' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('group')).toBeNull();
    await userEvent.click(within(canvasElement).getByText('I accept the terms'));
    await expect(checkboxIn(canvasElement)).toBeChecked();
  },
})`,...R.input.parameters?.docs?.source},description:{story:"Without its own text, the `lv-label` names the control, and a click on it toggles.",...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvasElement }) => {
    await expect(checkboxIn(canvasElement)).toBeRequired();
    await expect(within(canvasElement).getByTitle('required')).toBeVisible();
  },
})`,...z.input.parameters?.docs?.source},description:{story:`The marker is visible; screen readers hear "required" from the input itself.`,...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvasElement }) => {
    const control = checkboxIn(canvasElement);
    await userEvent.tab();
    await expect(control).toHaveFocus();
    await userEvent.tab();
    await waitFor(() => expect(control).toHaveAccessibleDescription(REQUIRED_MESSAGE));
    await expect(control).toHaveAttribute('aria-invalid', 'true');
  },
})`,...B.input.parameters?.docs?.source},description:{story:`Required means checked: leaving it unchecked shows the error.`,...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: true, disabledReason: 'Set by your organisation' },
  play: async ({ canvasElement }) => {
    await expect(checkboxIn(canvasElement)).toBeDisabled();
    await expect(checkboxIn(canvasElement)).toHaveAccessibleDescription('Set by your organisation');
  },
})`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({ args: { disabled: true } })`,...H.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: true, touched: true, errors: [{ kind: 'server', message: 'Not available yet' }] },
  play: async ({ canvasElement }) => {
    const control = checkboxIn(canvasElement);
    await expect(control).toBeChecked();
    await expect(control).toHaveAccessibleDescription('Not available yet');
  },
})`,...U.input.parameters?.docs?.source},description:{story:`An error on a checked checkbox, as from a server.`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({ args: { indeterminate: true, disabled: true } })`,...W.input.parameters?.docs?.source}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { indeterminate: true, readOnly: true },
  play: async ({ canvasElement }) => {
    await userEvent.click(checkboxIn(canvasElement));
    await expect(checkboxIn(canvasElement)).toBePartiallyChecked();
  },
})`,...G.input.parameters?.docs?.source},description:{story:`A refused click leaves it mixed.`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: true, readOnly: true, hint: 'Set by your organisation' },
  play: async ({ canvasElement }) => {
    const control = checkboxIn(canvasElement);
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
  decorators: [moduleMetadata({ imports: [CheckboxAloneStory] })],
  parameters: { controls: { disable: true }, example: { template: ALONE_TEMPLATE } },
  render: () => ({ template: \`<lv-checkbox-alone-story />\` }),
  play: async ({ canvasElement }) => {
    const { width, height } = checkboxIn(canvasElement, 'Select row 1').getBoundingClientRect();
    await expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
  },
})`,...Q.input.parameters?.docs?.source},description:{story:"Alone, outside a form field, named by its `aria-label`.",...Q.input.parameters?.docs?.description}}}})))()}init_checkbox_component_stories();export{Q as Alone,F as Checked,U as CheckedInvalid,V as Disabled,W as DisabledMixed,H as DisabledUnchecked,L as InANamedGroup,B as Invalid,R as LabelledByTheField,J as LongText,I as Mixed,K as ReadOnly,G as ReadOnlyMixed,q as ReadOnlyUnchecked,z as Required,Y as RightToLeft,P as Unchecked,$ as __namedExportsOrder};