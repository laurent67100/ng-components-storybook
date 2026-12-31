import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,k as i,n as a,t as o}from"./preview-CdbOqF7X.js";import{n as s,r as c}from"./example-B7JVSW1S.js";import{A as l,An as u,In as d,J as f,Y as p,et as m,j as h}from"./angular-platform-_brtoaXa.js";import{a as g,l as _,r as v,t as ee}from"./signals-UPs_Z6AZ.js";import{a as y,n as b,o as x,t as S}from"./form-field.component-2SF8gEf3.js";import{n as C,t as w}from"./checkbox-group.component-BzUXnJ7c.js";import{n as T,t as E}from"./required-items-XJMM1pr3.js";import{a as D,i as O,n as te,o as k,r as A,s as j,t as M}from"./story-form-DD4vZpIz.js";var N,P,F,I,L,R,z,B,groupIn,boxIn,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_checkbox_group_component_stories(){return(init_checkbox_group_component_stories=e((()=>{n(),d(),l(),g(),r(),c(),o(),k(),b(),x(),E(),C(),t(),{expect:N,userEvent:P,waitFor:F,within:I}=__STORYBOOK_MODULE_TEST__,L=[{value:`news`,label:`News`},{value:`offers`,label:`Offers`},{value:`events`,label:`Events`}],R=`
  <lv-form-field [hint]="hint()">
    <lv-label>{{ label() }}</lv-label>
    <lv-checkbox-group [items]="items()" [formField]="field" />
  </lv-form-field>
`,z=class CheckboxGroupStory{value=h([]);required=h(!1);disabled=h(!1);touched=h(!1);errors=h([]);items=h(L);label=h(``);hint=h(``);readOnly=h(!1);disabledReason=h(``);field=j(this,e=>{T(e,{when:()=>this.required(),message:M}),_(e,()=>this.readOnly()),v(e,()=>this.disabledReason()||!1)});static propDecorators={value:[{type:m,args:[{isSignal:!0,alias:`value`,required:!1}]}],required:[{type:m,args:[{isSignal:!0,alias:`required`,required:!1}]}],disabled:[{type:m,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],touched:[{type:m,args:[{isSignal:!0,alias:`touched`,required:!1}]}],errors:[{type:m,args:[{isSignal:!0,alias:`errors`,required:!1}]}],items:[{type:m,args:[{isSignal:!0,alias:`items`,required:!1}]}],label:[{type:m,args:[{isSignal:!0,alias:`label`,required:!1}]}],hint:[{type:m,args:[{isSignal:!0,alias:`hint`,required:!1}]}],readOnly:[{type:m,args:[{isSignal:!0,alias:`readOnly`,required:!1}]}],disabledReason:[{type:m,args:[{isSignal:!0,alias:`disabledReason`,required:!1}]}]}},z=u([p({selector:`lv-checkbox-group-story`,changeDetection:f.OnPush,imports:[ee,D,S,y,w],template:`<lv-story-form [field]="field">`+R+`</lv-story-form>`})],z),B=a.type().meta({title:`Forms/Checkbox group`,component:w,tags:[`autodocs`],decorators:[i({imports:[z,w]})],parameters:{example:{template:R,form:!0}},args:{...te,value:[],items:L,label:`Topics`,hint:``,readOnly:!1,disabledReason:``},argTypes:{...A,value:{...A.value,control:`object`},required:{...A.required,description:"Bound by `[formField]` from the form’s `requiredItems` rule."},items:{control:`object`},label:{control:`text`},hint:{control:`text`},readOnly:{control:`boolean`},disabledReason:{control:`text`}},render:e=>({props:e,template:`
      <lv-checkbox-group-story
        ${O}
        [items]="items"
        [label]="label"
        [hint]="hint"
        [readOnly]="readOnly"
        [disabledReason]="disabledReason"
      />
    `})}),groupIn=(e,t=`Topics`)=>I(e).getByRole(`group`,{name:t}),boxIn=(e,t)=>I(e).getByRole(`checkbox`,{name:t}),V=B.story({play:async({canvasElement:e})=>{let t=I(e).getByRole(`status`,{name:`Form value`});await P.click(boxIn(e,`Offers`)),await F(()=>N(t).toHaveTextContent(/^offers$/)),await P.tab({shift:!0}),await N(boxIn(e,`News`)).toHaveFocus(),await P.keyboard(` `),await F(()=>N(t).toHaveTextContent(/^offers,news$/)),await P.keyboard(` `),await P.click(I(e).getByText(`Offers`)),await F(()=>N(t).toHaveTextContent(/^$/))}}),H=B.story({args:{value:[`news`,`events`],hint:`What we write to you about`},play:async({canvasElement:e})=>{await N(groupIn(e)).toHaveAccessibleDescription(`What we write to you about`),await N(boxIn(e,`News`)).toHaveAccessibleDescription(`What we write to you about`),await N(boxIn(e,`Offers`)).not.toHaveAccessibleDescription(),await N(boxIn(e,`News`)).toBeChecked(),await N(boxIn(e,`Offers`)).not.toBeChecked(),await N(boxIn(e,`Events`)).toBeChecked()}}),U=B.story({args:{value:[`archive`,`news`]},play:async({canvasElement:e})=>{let t=I(e).getByRole(`status`,{name:`Form value`});await P.click(boxIn(e,`News`)),await F(()=>N(t).toHaveTextContent(/^archive$/)),await P.click(boxIn(e,`News`)),await F(()=>N(t).toHaveTextContent(/^archive,news$/))}}),W=B.story({args:{required:!0},play:async({canvasElement:e})=>{await N(groupIn(e,`Topics required`)).toBeVisible(),await N(I(e).getByTitle(`required`)).toBeVisible()}}),G=B.story({args:{required:!0},play:async({canvasElement:e})=>{let t=I(e).getAllByRole(`checkbox`);for(let e of t)await P.tab(),await N(e).toHaveFocus(),await N(e).not.toHaveAttribute(`aria-invalid`);await P.tab();let n=groupIn(e,`Topics required`);await F(()=>N(n).toHaveAccessibleDescription(M));for(let e of t)await N(e).toHaveAttribute(`aria-invalid`,`true`),await N(e).toHaveAccessibleDescription(M)}}),K=B.story({args:{value:[`news`],touched:!0,errors:[{kind:`server`,message:`News is not available yet`}]},play:async({canvasElement:e})=>N(groupIn(e)).toHaveAccessibleDescription(`News is not available yet`)}),q=B.story({args:{value:[`news`],disabledReason:`Set by your organisation`},play:async({canvasElement:e})=>{for(let t of I(e).getAllByRole(`checkbox`))await N(t).toBeDisabled(),await N(t).not.toHaveAccessibleDescription();await N(groupIn(e)).toHaveAccessibleDescription(`Set by your organisation`)}}),J=B.story({args:{value:[`news`],items:[{value:`news`,label:`News (always sent)`,disabled:!0},...L.slice(1)]},play:async({canvasElement:e})=>{await N(boxIn(e,`News (always sent)`)).toBeDisabled(),await N(boxIn(e,`Offers`)).toBeEnabled()}}),Y=B.story({args:{value:[`news`],readOnly:!0,hint:`Set by your organisation`},play:async({canvasElement:e})=>{let t=boxIn(e,`News`),n=boxIn(e,`Offers`);await N(t).toHaveAttribute(`aria-readonly`,`true`),await N(t).toHaveAccessibleDescription(`Set by your organisation read-only`),await N(n).toHaveAccessibleDescription(`read-only`),await P.click(t),await N(t).toBeChecked(),await P.click(I(e).getByText(`Offers`)),await N(n).not.toBeChecked(),await N(n).toHaveFocus(),await P.keyboard(` `),await N(n).not.toBeChecked()}}),X=B.story({args:{items:[{value:`all`,label:`Everything we publish, including the changes to the conditions, one month before they apply`},...L]},play:async({canvasElement:e})=>{let t=e.querySelector(`.lv-toggle__text`);await N(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await N(t.clientHeight).toBeGreaterThan(40)}}),Z=B.story({args:{value:[`news`],required:!0,hint:`What we write to you about`},parameters:{example:{template:`<div dir="rtl">${R}</div>`}},decorators:[e=>({...e(),template:`<div dir="rtl">${e().template}</div>`})]}),Q=B.story({parameters:{controls:{disable:!0},example:s},render:()=>({props:{items:L,value:[`news`]},template:`<lv-checkbox-group aria-label="Topics" [items]="items" [value]="value" required />`}),play:async({canvasElement:e})=>{await F(()=>N(groupIn(e)).toHaveAccessibleDescription(`required`));let{width:t,height:n}=boxIn(e,`News`).getBoundingClientRect();await N(Math.min(t,n)).toBeGreaterThanOrEqual(24)}}),$=[`Empty`,`Checked`,`ValueWithoutAnItem`,`Required`,`Invalid`,`CheckedInvalid`,`Disabled`,`DisabledItem`,`ReadOnly`,`LongText`,`RightToLeft`,`Alone`],V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const readout = within(canvasElement).getByRole('status', { name: 'Form value' });
    await userEvent.click(boxIn(canvasElement, 'Offers'));
    await waitFor(() => expect(readout).toHaveTextContent(/^offers$/));
    await userEvent.tab({ shift: true });
    await expect(boxIn(canvasElement, 'News')).toHaveFocus();
    await userEvent.keyboard(' ');
    await waitFor(() => expect(readout).toHaveTextContent(/^offers,news$/));
    await userEvent.keyboard(' ');
    await userEvent.click(within(canvasElement).getByText('Offers'));
    await waitFor(() => expect(readout).toHaveTextContent(/^$/));
  },
})`,...V.input.parameters?.docs?.source},description:{story:`Clicks and Space add to the list and remove from it; each checkbox is a tab stop.`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: ['news', 'events'], hint: 'What we write to you about' },
  play: async ({ canvasElement }) => {
    await expect(groupIn(canvasElement)).toHaveAccessibleDescription('What we write to you about');
    await expect(boxIn(canvasElement, 'News')).toHaveAccessibleDescription(
      'What we write to you about',
    );
    await expect(boxIn(canvasElement, 'Offers')).not.toHaveAccessibleDescription();
    await expect(boxIn(canvasElement, 'News')).toBeChecked();
    await expect(boxIn(canvasElement, 'Offers')).not.toBeChecked();
    await expect(boxIn(canvasElement, 'Events')).toBeChecked();
  },
})`,...H.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: ['archive', 'news'] },
  play: async ({ canvasElement }) => {
    const readout = within(canvasElement).getByRole('status', { name: 'Form value' });
    await userEvent.click(boxIn(canvasElement, 'News'));
    await waitFor(() => expect(readout).toHaveTextContent(/^archive$/));
    await userEvent.click(boxIn(canvasElement, 'News'));
    await waitFor(() => expect(readout).toHaveTextContent(/^archive,news$/));
  },
})`,...U.input.parameters?.docs?.source},description:{story:`A stored value that no item offers any more survives every edit.`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvasElement }) => {
    await expect(groupIn(canvasElement, 'Topics required')).toBeVisible();
    await expect(within(canvasElement).getByTitle('required')).toBeVisible();
  },
})`,...W.input.parameters?.docs?.source},description:{story:`The marker is visible; screen readers hear "required" in the group's name.`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvasElement }) => {
    const boxes = within(canvasElement).getAllByRole('checkbox');
    for (const box of boxes) {
      await userEvent.tab();
      await expect(box).toHaveFocus();
      await expect(box).not.toHaveAttribute('aria-invalid');
    }
    await userEvent.tab();
    const group = groupIn(canvasElement, 'Topics required');
    await waitFor(() => expect(group).toHaveAccessibleDescription(REQUIRED_MESSAGE));
    for (const box of boxes) {
      await expect(box).toHaveAttribute('aria-invalid', 'true');
      await expect(box).toHaveAccessibleDescription(REQUIRED_MESSAGE);
    }
  },
})`,...G.input.parameters?.docs?.source},description:{story:`Leaving the whole group empty shows the error, which describes the group; each checkbox is
marked invalid. Moving inside the group shows nothing yet.`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    value: ['news'],
    touched: true,
    errors: [{ kind: 'server', message: 'News is not available yet' }],
  },
  play: async ({ canvasElement }) =>
    expect(groupIn(canvasElement)).toHaveAccessibleDescription('News is not available yet'),
})`,...K.input.parameters?.docs?.source},description:{story:`An error on a list that is not empty, as from a server.`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: ['news'], disabledReason: 'Set by your organisation' },
  play: async ({ canvasElement }) => {
    for (const box of within(canvasElement).getAllByRole('checkbox')) {
      await expect(box).toBeDisabled();
      await expect(box).not.toHaveAccessibleDescription();
    }
    await expect(groupIn(canvasElement)).toHaveAccessibleDescription('Set by your organisation');
  },
})`,...q.input.parameters?.docs?.source}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    value: ['news'],
    items: [{ value: 'news', label: 'News (always sent)', disabled: true }, ...TOPICS.slice(1)],
  },
  play: async ({ canvasElement }) => {
    await expect(boxIn(canvasElement, 'News (always sent)')).toBeDisabled();
    await expect(boxIn(canvasElement, 'Offers')).toBeEnabled();
  },
})`,...J.input.parameters?.docs?.source},description:{story:`One item disabled on its own; the others still change.`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: ['news'], readOnly: true, hint: 'Set by your organisation' },
  play: async ({ canvasElement }) => {
    const news = boxIn(canvasElement, 'News');
    const offers = boxIn(canvasElement, 'Offers');
    await expect(news).toHaveAttribute('aria-readonly', 'true');
    await expect(news).toHaveAccessibleDescription('Set by your organisation read-only');
    await expect(offers).toHaveAccessibleDescription('read-only');
    await userEvent.click(news);
    await expect(news).toBeChecked();
    await userEvent.click(within(canvasElement).getByText('Offers'));
    await expect(offers).not.toBeChecked();
    await expect(offers).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(offers).not.toBeChecked();
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`Read-only refuses pointer and keyboard, and each checkbox is announced as read-only.`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    items: [
      {
        value: 'all',
        label:
          'Everything we publish, including the changes to the conditions, one month before they apply',
      },
      ...TOPICS,
    ],
  },
  play: async ({ canvasElement }) => {
    const text = canvasElement.querySelector<HTMLElement>('.lv-toggle__text')!;
    await expect(text.scrollWidth).toBeLessThanOrEqual(text.clientWidth);
    await expect(text.clientHeight).toBeGreaterThan(40);
  },
})`,...X.input.parameters?.docs?.source},description:{story:`Long texts wrap beside their checkbox.`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: ['news'], required: true, hint: 'What we write to you about' },
  parameters: { example: { template: \`<div dir="rtl">\${TEMPLATE}</div>\` } },
  decorators: [(story) => ({ ...story(), template: \`<div dir="rtl">\${story().template}</div>\` })],
})`,...Z.input.parameters?.docs?.source}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true }, example: OWN_TEMPLATE },
  render: () => ({
    props: { items: TOPICS, value: ['news'] },
    template: \`<lv-checkbox-group aria-label="Topics" [items]="items" [value]="value" required />\`,
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(groupIn(canvasElement)).toHaveAccessibleDescription('required'));
    const { width, height } = boxIn(canvasElement, 'News').getBoundingClientRect();
    await expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
  },
})`,...Q.input.parameters?.docs?.source},description:{story:'Alone, outside a form field: named by its `aria-label`, "required" in its description.',...Q.input.parameters?.docs?.description}}}})))()}init_checkbox_group_component_stories();export{Q as Alone,H as Checked,K as CheckedInvalid,q as Disabled,J as DisabledItem,V as Empty,G as Invalid,X as LongText,Y as ReadOnly,W as Required,Z as RightToLeft,U as ValueWithoutAnItem,$ as __namedExportsOrder};