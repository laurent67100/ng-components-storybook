import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,k as i,n as a,t as o}from"./preview-CdbOqF7X.js";import{i as s,r as c}from"./example-B7JVSW1S.js";import{A as l,An as u,In as d,J as f,Y as p,et as m,j as h}from"./angular-platform-_brtoaXa.js";import{a as g,i as _,t as v}from"./signals-UPs_Z6AZ.js";import{n as y,t as b}from"./text-field.component-Bx_LZcQH.js";import{a as x,i as S,n as C,o as w,r as T,s as E,t as D}from"./story-form-DD4vZpIz.js";var O,k,A,j,M,writeInputTypes,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function init_text_field_component_stories(){return(init_text_field_component_stories=e((()=>{n(),d(),l(),g(),r(),c(),o(),w(),y(),t(),{expect:O,userEvent:k,waitFor:A,within:j}=__STORYBOOK_MODULE_TEST__,M=[{type:`text`,label:`Name`,autocomplete:`name`,value:`Ada Lovelace`},{type:`email`,label:`Email`,autocomplete:`email`,value:`ada@example.com`},{type:`password`,label:`Password`,autocomplete:`current-password`,value:`analytical`},{type:`search`,label:`Search`,autocomplete:``,value:`lighthouse`},{type:`tel`,label:`Phone`,autocomplete:`tel`,value:`+33 6 12 34 56 78`},{type:`url`,label:`Website`,autocomplete:`url`,value:`https://example.com`},{type:`number`,label:`Quantity`,autocomplete:``,value:`2`}],writeInputTypes=({required:e,disabled:t})=>{let n=M.flatMap(({type:n})=>[...e?[`required(path.${n}, { message: '${D}' });`]:[],...t?[`disabled(path.${n});`]:[]]);return`
    protected readonly form = form(
      signal({
        ${M.map(({type:e,value:t})=>`${e}: '${t}',`).join(`
        `)}
      }),
      ${n.length?`(path) => {
        ${n.join(`
        `)}
      },`:``}
    );`.replace(/\n +\n/,`
`)},N=M.map(({type:e})=>e),P=`
  <lv-text-field
    [formField]="field"
    [label]="label()"
    [type]="type()"
    [placeholder]="placeholder()"
    [hint]="hint()"
    [autocomplete]="autocomplete()"
  />
`,F=class TextFieldStory{value=h(``);required=h(!1);disabled=h(!1);touched=h(!1);errors=h([]);label=h(``);type=h(`text`);placeholder=h(``);hint=h(``);autocomplete=h(``);field=E(this,e=>_(e,{when:()=>this.type()===`email`,message:`Enter a valid email address`}));static propDecorators={value:[{type:m,args:[{isSignal:!0,alias:`value`,required:!1}]}],required:[{type:m,args:[{isSignal:!0,alias:`required`,required:!1}]}],disabled:[{type:m,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],touched:[{type:m,args:[{isSignal:!0,alias:`touched`,required:!1}]}],errors:[{type:m,args:[{isSignal:!0,alias:`errors`,required:!1}]}],label:[{type:m,args:[{isSignal:!0,alias:`label`,required:!1}]}],type:[{type:m,args:[{isSignal:!0,alias:`type`,required:!1}]}],placeholder:[{type:m,args:[{isSignal:!0,alias:`placeholder`,required:!1}]}],hint:[{type:m,args:[{isSignal:!0,alias:`hint`,required:!1}]}],autocomplete:[{type:m,args:[{isSignal:!0,alias:`autocomplete`,required:!1}]}]}},F=u([p({selector:`lv-text-field-story`,changeDetection:f.OnPush,imports:[v,x,b],template:`<lv-story-form [field]="field">`+P+`</lv-story-form>`})],F),I=a.meta({title:`Forms/TextField`,component:b,tags:[`autodocs`],decorators:[i({imports:[F]})],parameters:{example:{template:P,form:({type:e})=>e===`email`?[`email(path, { message: 'Enter a valid email address' });`]:[]}},args:{...C,label:`Email`,type:`email`,placeholder:`name@example.com`,hint:``,autocomplete:`email`},argTypes:{...T,label:{control:`text`},type:{control:`select`,options:N},placeholder:{control:`text`},hint:{control:`text`},autocomplete:{control:`text`}},render:e=>({props:e,template:`
      <lv-text-field-story
        ${S}
        [label]="label"
        [type]="type"
        [placeholder]="placeholder"
        [hint]="hint"
        [autocomplete]="autocomplete"
      />
    `})}),L=I.story(),R=I.story({play:async({canvasElement:e})=>{let t=j(e);await k.type(t.getByRole(`textbox`,{name:`Email`}),`ada@example.com`);let n=t.getByRole(`status`,{name:`Form value`});await A(()=>O(n).toHaveTextContent(`ada@example.com`))}}),z=I.story({args:{value:`ada@example.com`}}),B=I.story({args:{hint:`We only use it to reply to you.`}}),V=I.story({args:{required:!0}}),H=I.story({args:{value:`ada@example.com`,disabled:!0},play:async({canvasElement:e})=>{let t=j(e),n=t.getByRole(`textbox`,{name:`Email`});await O(n).toBeDisabled(),await k.type(n,`x`),await O(n).toHaveValue(`ada@example.com`),await O(t.getByRole(`status`,{name:`Form value`})).toHaveTextContent(`ada@example.com`)}}),U=I.story({args:{required:!0},play:async({canvasElement:e})=>{let t=j(e),n=t.getByRole(`textbox`,{name:`Email`});await k.click(n),await O(t.queryByRole(`alert`)).not.toBeInTheDocument(),await k.type(n,`a`),await k.clear(n),await O(n).toHaveFocus(),await O(t.queryByRole(`alert`)).not.toBeInTheDocument(),await O(n).toHaveAttribute(`aria-invalid`,`false`),await k.tab(),await O(n).not.toHaveFocus(),await O(await t.findByRole(`alert`)).toHaveTextContent(D),await O(n).toHaveAttribute(`aria-invalid`,`true`),await O(n).toHaveAccessibleDescription(D)}}),W=I.story({parameters:{example:s(P)},args:{required:!0},play:async({canvasElement:e})=>{let t=j(e),n=t.getByRole(`textbox`,{name:`Email`});await O(t.queryByRole(`alert`)).not.toBeInTheDocument(),await k.click(t.getByRole(`button`,{name:`Submit`})),await O(await t.findByRole(`alert`)).toHaveTextContent(D),await O(n).toHaveAttribute(`aria-invalid`,`true`),await O(n).toHaveAccessibleDescription(D)}}),G=I.story({parameters:{controls:{include:[`required`,`disabled`]},example:{template:`<div class="fields">
${M.map(({type:e,label:t,autocomplete:n})=>`  <lv-text-field [formField]="form.${e}" label="${t}" type="${e}" ${n&&`autocomplete="${n}"`} />`).join(`
`)}
</div>`,form:!1,members:writeInputTypes}},render:e=>({props:{...e,fields:M},template:`
      <div class="fields">
        @for (field of fields; track field.type) {
          <lv-text-field-story
            [type]="field.type"
            [label]="field.label"
            [autocomplete]="field.autocomplete"
            [value]="field.value"
            [required]="required"
            [disabled]="disabled"
          />
        }
      </div>
    `,styles:[`
        .fields {
          display: grid;
          gap: 1.5rem;
        }
      `]})}),K=[`Empty`,`Typing`,`Filled`,`WithHint`,`Required`,`Disabled`,`ErrorAfterTouch`,`ErrorAfterSubmit`,`InputTypes`],L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story()`,...L.input.parameters?.docs?.source}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole('textbox', { name: 'Email' }), 'ada@example.com');
    const readout = canvas.getByRole('status', { name: 'Form value' });
    await waitFor(() => expect(readout).toHaveTextContent('ada@example.com'));
  },
})`,...R.input.parameters?.docs?.source},description:{story:`Typing updates the signal form's value.`,...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({ args: { value: 'ada@example.com' } })`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({ args: { hint: 'We only use it to reply to you.' } })`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({ args: { required: true } })`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'ada@example.com', disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Email' });
    await expect(field).toBeDisabled();
    await userEvent.type(field, 'x');
    await expect(field).toHaveValue('ada@example.com');
    await expect(canvas.getByRole('status', { name: 'Form value' })).toHaveTextContent(
      'ada@example.com',
    );
  },
})`,...H.input.parameters?.docs?.source},description:{story:`A disabled field cannot be typed in, and the form value stays as it was.`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Email' });
    await userEvent.click(field);
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
    await userEvent.type(field, 'a');
    await userEvent.clear(field);
    await expect(field).toHaveFocus();
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
    await expect(field).toHaveAttribute('aria-invalid', 'false');

    await userEvent.tab();
    await expect(field).not.toHaveFocus();
    await expect(await canvas.findByRole('alert')).toHaveTextContent(REQUIRED_MESSAGE);
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription(REQUIRED_MESSAGE);
  },
})`,...U.input.parameters?.docs?.source},description:{story:`A required field shows its error only once touched: not while it is
focused or edited, but as soon as focus leaves it.`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { example: submitExample(TEMPLATE) },
  args: { required: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Email' });
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent(REQUIRED_MESSAGE);
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription(REQUIRED_MESSAGE);
  },
})`,...W.input.parameters?.docs?.source},description:{story:`Submitting the form shows the error of a field that was never visited.`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    controls: { include: ['required', 'disabled'] },
    example: {
      template: \`<div class="fields">
\${INPUT_TYPE_FIELDS.map(
  ({ type, label, autocomplete }) =>
    \`  <lv-text-field [formField]="form.\${type}" label="\${label}" type="\${type}" \${autocomplete && \`autocomplete="\${autocomplete}"\`} />\`,
).join('\\n')}
</div>\`,
      form: false,
      members: writeInputTypes,
    },
  },
  render: (args) => ({
    props: { ...args, fields: INPUT_TYPE_FIELDS },
    template: \`
      <div class="fields">
        @for (field of fields; track field.type) {
          <lv-text-field-story
            [type]="field.type"
            [label]="field.label"
            [autocomplete]="field.autocomplete"
            [value]="field.value"
            [required]="required"
            [disabled]="disabled"
          />
        }
      </div>
    \`,
    styles: [
      \`
        .fields {
          display: grid;
          gap: 1.5rem;
        }
      \`,
    ],
  }),
})`,...G.input.parameters?.docs?.source},description:{story:`One filled TextField per input type, each on its own signal form.`,...G.input.parameters?.docs?.description}}}})))()}init_text_field_component_stories();export{H as Disabled,L as Empty,W as ErrorAfterSubmit,U as ErrorAfterTouch,z as Filled,G as InputTypes,V as Required,R as Typing,B as WithHint,K as __namedExportsOrder};