import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,k as i,n as a,t as o}from"./preview-CdbOqF7X.js";import{i as s,r as c}from"./example-B7JVSW1S.js";import{A as l,An as u,In as d,J as f,Y as p,et as m,j as h}from"./angular-platform-_brtoaXa.js";import{a as g,c as _,t as v}from"./signals-UPs_Z6AZ.js";import{n as y,t as b}from"./text-area.component-CGvSUs-6.js";import{a as x,i as S,n as C,o as w,r as T,s as E}from"./story-form-DD4vZpIz.js";var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function init_text_area_component_stories(){return(init_text_area_component_stories=e((()=>{n(),d(),l(),g(),r(),c(),o(),w(),y(),t(),{expect:D,userEvent:O,waitFor:k,within:A}=__STORYBOOK_MODULE_TEST__,j=20,M=`Write at least ${j} characters`,N=`Hello! I would like to order a print of the lighthouse photo.`,P=`
  <lv-text-area
    [formField]="field"
    [label]="label()"
    [placeholder]="placeholder()"
    [hint]="hint()"
    [rows]="rows()"
  />
`,F=class TextAreaStory{value=h(``);required=h(!1);disabled=h(!1);touched=h(!1);errors=h([]);label=h(``);placeholder=h(``);hint=h(``);rows=h(5);field=E(this,e=>_(e,j,{message:M}));static propDecorators={value:[{type:m,args:[{isSignal:!0,alias:`value`,required:!1}]}],required:[{type:m,args:[{isSignal:!0,alias:`required`,required:!1}]}],disabled:[{type:m,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],touched:[{type:m,args:[{isSignal:!0,alias:`touched`,required:!1}]}],errors:[{type:m,args:[{isSignal:!0,alias:`errors`,required:!1}]}],label:[{type:m,args:[{isSignal:!0,alias:`label`,required:!1}]}],placeholder:[{type:m,args:[{isSignal:!0,alias:`placeholder`,required:!1}]}],hint:[{type:m,args:[{isSignal:!0,alias:`hint`,required:!1}]}],rows:[{type:m,args:[{isSignal:!0,alias:`rows`,required:!1}]}]}},F=u([p({selector:`lv-text-area-story`,changeDetection:f.OnPush,imports:[v,x,b],template:`<lv-story-form [field]="field">`+P+`</lv-story-form>`})],F),I=a.meta({title:`Forms/TextArea`,component:b,tags:[`autodocs`],decorators:[i({imports:[F]})],parameters:{example:{template:P,form:()=>[`minLength(path, ${j}, { message: '${M}' });`]}},args:{...C,label:`Message`,placeholder:`What would you like to say?`,hint:``,rows:5},argTypes:{...T,label:{control:`text`},placeholder:{control:`text`},hint:{control:`text`},rows:{control:{type:`number`,min:1,step:1}}},render:e=>({props:e,template:`
      <lv-text-area-story
        ${S}
        [label]="label"
        [placeholder]="placeholder"
        [hint]="hint"
        [rows]="rows"
      />
    `})}),L=I.story(),R=I.story({play:async({canvasElement:e})=>{let t=A(e);await O.type(t.getByRole(`textbox`,{name:`Message`}),N);let n=t.getByRole(`status`,{name:`Form value`});await k(()=>D(n).toHaveTextContent(N))}}),z=I.story({args:{value:N}}),B=I.story({args:{hint:`At least ${j} characters. We reply within two days.`}}),V=I.story({args:{required:!0}}),H=I.story({args:{value:N,disabled:!0},play:async({canvasElement:e})=>{let t=A(e),n=t.getByRole(`textbox`,{name:`Message`});await D(n).toBeDisabled(),await O.type(n,`x`),await D(n).toHaveValue(N),await D(t.getByRole(`status`,{name:`Form value`})).toHaveTextContent(N)}}),U=I.story({args:{value:`Hi`},play:async({canvasElement:e})=>{let t=A(e),n=t.getByRole(`textbox`,{name:`Message`});await O.click(n),await D(t.queryByRole(`alert`)).not.toBeInTheDocument(),await O.type(n,`!`),await D(n).toHaveFocus(),await D(t.queryByRole(`alert`)).not.toBeInTheDocument(),await D(n).toHaveAttribute(`aria-invalid`,`false`),await O.tab(),await D(n).not.toHaveFocus(),await D(await t.findByRole(`alert`)).toHaveTextContent(M),await D(n).toHaveAttribute(`aria-invalid`,`true`),await D(n).toHaveAccessibleDescription(M)}}),W=I.story({parameters:{example:s(P)},args:{value:`Hi`},play:async({canvasElement:e})=>{let t=A(e),n=t.getByRole(`textbox`,{name:`Message`});await D(t.queryByRole(`alert`)).not.toBeInTheDocument(),await O.click(t.getByRole(`button`,{name:`Submit`})),await D(await t.findByRole(`alert`)).toHaveTextContent(M),await D(n).toHaveAttribute(`aria-invalid`,`true`),await D(n).toHaveAccessibleDescription(M)}}),G=[`Empty`,`Typing`,`Filled`,`WithHint`,`Required`,`Disabled`,`ErrorAfterTouch`,`ErrorAfterSubmit`],L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story()`,...L.input.parameters?.docs?.source}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole('textbox', { name: 'Message' }), MESSAGE);
    const readout = canvas.getByRole('status', { name: 'Form value' });
    await waitFor(() => expect(readout).toHaveTextContent(MESSAGE));
  },
})`,...R.input.parameters?.docs?.source},description:{story:`Typing updates the signal form's value.`,...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({ args: { value: MESSAGE } })`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:"meta.story({\n  args: { hint: `At least ${MIN_LENGTH} characters. We reply within two days.` },\n})",...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({ args: { required: true } })`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: MESSAGE, disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Message' });
    await expect(field).toBeDisabled();
    await userEvent.type(field, 'x');
    await expect(field).toHaveValue(MESSAGE);
    await expect(canvas.getByRole('status', { name: 'Form value' })).toHaveTextContent(MESSAGE);
  },
})`,...H.input.parameters?.docs?.source},description:{story:`A disabled field cannot be typed in, and the form value stays as it was.`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'Hi' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Message' });
    await userEvent.click(field);
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
    await userEvent.type(field, '!');
    await expect(field).toHaveFocus();
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
    await expect(field).toHaveAttribute('aria-invalid', 'false');

    await userEvent.tab();
    await expect(field).not.toHaveFocus();
    await expect(await canvas.findByRole('alert')).toHaveTextContent(MIN_LENGTH_MESSAGE);
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription(MIN_LENGTH_MESSAGE);
  },
})`,...U.input.parameters?.docs?.source},description:{story:`A too-short message shows its error only once touched: not while it is
focused or edited, but as soon as focus leaves it.`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { example: submitExample(TEMPLATE) },
  args: { value: 'Hi' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Message' });
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent(MIN_LENGTH_MESSAGE);
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription(MIN_LENGTH_MESSAGE);
  },
})`,...W.input.parameters?.docs?.source},description:{story:`Submitting the form shows the error of a field that was never visited.`,...W.input.parameters?.docs?.description}}}})))()}init_text_area_component_stories();export{H as Disabled,L as Empty,W as ErrorAfterSubmit,U as ErrorAfterTouch,z as Filled,V as Required,R as Typing,B as WithHint,G as __namedExportsOrder};