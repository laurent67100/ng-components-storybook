import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,k as i,n as a,t as o}from"./preview-CdbOqF7X.js";import{n as s,r as c}from"./example-B7JVSW1S.js";import{A as l,An as u,In as d,J as f,Y as p,et as m,j as h}from"./angular-platform-_brtoaXa.js";import{a as g,l as ee,r as te,t as _}from"./signals-UPs_Z6AZ.js";import{a as v,n as y,o as b,t as x}from"./form-field.component-2SF8gEf3.js";import{i as S,n as C,r as w,t as T}from"./radio.component-BbdcFNPR.js";import{a as E,i as D,n as O,o as k,r as ne,s as A,t as j}from"./story-form-DD4vZpIz.js";var M,N,P,F,I,L,R,z,groupIn,radioIn,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_radio_group_component_stories(){return(init_radio_group_component_stories=e((()=>{n(),d(),l(),g(),r(),c(),o(),k(),y(),b(),C(),S(),t(),{expect:M,userEvent:N,waitFor:P,within:F}=__STORYBOOK_MODULE_TEST__,I=[{value:`free`,label:`Free`},{value:`team`,label:`Team`},{value:`business`,label:`Business`}],L=`
  <lv-form-field [hint]="hint()">
    <lv-label>{{ label() }}</lv-label>
    <lv-radio-group [formField]="field">
      @for (option of options(); track option.value) {
        <lv-radio [value]="option.value" [disabled]="!!option.disabled">{{
          option.label
        }}</lv-radio>
      }
    </lv-radio-group>
  </lv-form-field>
`,R=class RadioGroupStory{value=h(null);required=h(!1);disabled=h(!1);touched=h(!1);errors=h([]);options=h(I);label=h(``);hint=h(``);readOnly=h(!1);disabledReason=h(``);field=A(this,e=>{ee(e,()=>this.readOnly()),te(e,()=>this.disabledReason()||!1)});static propDecorators={value:[{type:m,args:[{isSignal:!0,alias:`value`,required:!1}]}],required:[{type:m,args:[{isSignal:!0,alias:`required`,required:!1}]}],disabled:[{type:m,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],touched:[{type:m,args:[{isSignal:!0,alias:`touched`,required:!1}]}],errors:[{type:m,args:[{isSignal:!0,alias:`errors`,required:!1}]}],options:[{type:m,args:[{isSignal:!0,alias:`options`,required:!1}]}],label:[{type:m,args:[{isSignal:!0,alias:`label`,required:!1}]}],hint:[{type:m,args:[{isSignal:!0,alias:`hint`,required:!1}]}],readOnly:[{type:m,args:[{isSignal:!0,alias:`readOnly`,required:!1}]}],disabledReason:[{type:m,args:[{isSignal:!0,alias:`disabledReason`,required:!1}]}]}},R=u([p({selector:`lv-radio-group-story`,changeDetection:f.OnPush,imports:[_,E,x,v,w,T],template:`<lv-story-form [field]="field">`+L+`</lv-story-form>`})],R),z=a.type().meta({title:`Forms/Radio group`,component:w,subcomponents:{LvRadio:T},tags:[`autodocs`],decorators:[i({imports:[R,w,T]})],parameters:{example:{template:L,form:!0}},args:{...O,value:null,options:I,label:`Plan`,hint:``,readOnly:!1,disabledReason:``},argTypes:{...ne,options:{control:`object`},label:{control:`text`},hint:{control:`text`},readOnly:{control:`boolean`},disabledReason:{control:`text`}},render:e=>({props:e,template:`
      <lv-radio-group-story
        ${D}
        [options]="options"
        [label]="label"
        [hint]="hint"
        [readOnly]="readOnly"
        [disabledReason]="disabledReason"
      />
    `})}),groupIn=(e,t=`Plan`)=>F(e).getByRole(`radiogroup`,{name:t}),radioIn=(e,t)=>F(e).getByRole(`radio`,{name:t}),B=z.story({play:async({canvasElement:e})=>{let t=F(e).getByRole(`status`,{name:`Form value`});await N.click(radioIn(e,`Team`)),await P(()=>M(t).toHaveTextContent(/^team$/)),await N.click(F(e).getByText(`Free`)),await P(()=>M(t).toHaveTextContent(/^free$/)),await N.keyboard(`{ArrowDown}`),await P(()=>M(t).toHaveTextContent(/^team$/)),await M(radioIn(e,`Team`)).toHaveFocus()}}),V=z.story({args:{value:`team`,hint:`You can change it later`},play:async({canvasElement:e})=>{await M(groupIn(e)).toHaveAccessibleDescription(`You can change it later`),await M(radioIn(e,`Team`)).toBeChecked(),await M(radioIn(e,`Free`)).not.toBeChecked()}}),H=z.story({args:{value:`archive`},play:async({canvasElement:e})=>{let t=F(e).getByRole(`status`,{name:`Form value`});await M(t).toHaveTextContent(/^archive$/);for(let t of F(e).getAllByRole(`radio`))await M(t).not.toBeChecked()}}),U=z.story({args:{required:!0},play:async({canvasElement:e})=>{await M(groupIn(e)).toHaveAttribute(`aria-required`,`true`),await M(F(e).getByTitle(`required`)).toBeVisible()}}),W=z.story({args:{required:!0},play:async({canvasElement:e})=>{let t=groupIn(e);radioIn(e,`Free`).focus(),radioIn(e,`Business`).focus(),await M(t).not.toHaveAttribute(`aria-invalid`),F(e).getByRole(`button`,{name:`Submit`}).focus(),await P(()=>M(t).toHaveAccessibleDescription(j)),await M(t).toHaveAttribute(`aria-invalid`,`true`)}}),G=z.story({args:{value:`team`,touched:!0,errors:[{kind:`server`,message:`Team is not available yet`}]},play:async({canvasElement:e})=>M(groupIn(e)).toHaveAccessibleDescription(`Team is not available yet`)}),K=z.story({args:{value:`free`,disabledReason:`Set by your organisation`},play:async({canvasElement:e})=>{for(let t of F(e).getAllByRole(`radio`))await M(t).toBeDisabled();await M(groupIn(e)).toHaveAccessibleDescription(`Set by your organisation`)}}),q=z.story({args:{value:`free`,options:[I[0],{value:`team`,label:`Team (sold out)`,disabled:!0},I[2]]},play:async({canvasElement:e})=>{await M(radioIn(e,`Team (sold out)`)).toBeDisabled(),await M(radioIn(e,`Business`)).toBeEnabled()}}),J=z.story({args:{value:`free`,readOnly:!0,hint:`Set by your organisation`},play:async({canvasElement:e})=>{let t=radioIn(e,`Free`),n=radioIn(e,`Team`);await M(groupIn(e)).toHaveAttribute(`aria-readonly`,`true`),await P(()=>M(groupIn(e)).toHaveAccessibleDescription(/read-only/));for(let r of[n,F(e).getByText(`Team`)])await N.click(r),await M(t).toBeChecked(),await M(n).not.toBeChecked();await M(n).toHaveFocus(),await N.keyboard(` `),await M(t).toBeChecked(),await M(n).not.toBeChecked()}}),Y=z.story({args:{options:[{value:`all`,label:`Everything we publish, including the changes to the conditions, one month before they apply`},...I]},play:async({canvasElement:e})=>{let t=e.querySelector(`.lv-toggle__text`);await M(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth),await M(t.clientHeight).toBeGreaterThan(40)}}),X=z.story({args:{value:`free`,required:!0,hint:`You can change it later`},parameters:{example:{template:`<div dir="rtl">${L}</div>`}},decorators:[e=>({...e(),template:`<div dir="rtl">${e().template}</div>`})]}),Z=z.story({parameters:{controls:{disable:!0},example:s},render:()=>({props:{plans:I},template:`
      <lv-radio-group aria-label="Plan" value="team">
        <div class="plans">
          @for (plan of plans; track plan.value) {
            <div><lv-radio [value]="plan.value">{{ plan.label }}</lv-radio></div>
          }
        </div>
      </lv-radio-group>
    `,styles:[`
        .plans {
          display: flex;
          flex-wrap: wrap;
          gap: 1.5rem;
        }
      `]}),play:async({canvasElement:e})=>{let[t,n]=[`Free`,`Team`].map(t=>radioIn(e,t));await M(n).toBeChecked(),await M(t.getBoundingClientRect().top).toBe(n.getBoundingClientRect().top)}}),Q=z.story({parameters:{controls:{disable:!0},example:s},render:()=>({template:`
      <lv-radio-group aria-label="Plan" value="free" required>
        <lv-radio value="free">Free</lv-radio>
        <lv-radio value="team">Team</lv-radio>
      </lv-radio-group>
    `}),play:async({canvasElement:e})=>{await M(groupIn(e)).toHaveAttribute(`aria-required`,`true`);let{width:t,height:n}=radioIn(e,`Free`).getBoundingClientRect();await M(Math.min(t,n)).toBeGreaterThanOrEqual(24)}}),$=[`Empty`,`Checked`,`ValueWithoutAnOption`,`Required`,`Invalid`,`CheckedInvalid`,`Disabled`,`DisabledOption`,`ReadOnly`,`LongText`,`RightToLeft`,`OwnLayout`,`Alone`],B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const readout = within(canvasElement).getByRole('status', { name: 'Form value' });
    await userEvent.click(radioIn(canvasElement, 'Team'));
    await waitFor(() => expect(readout).toHaveTextContent(/^team$/));
    await userEvent.click(within(canvasElement).getByText('Free'));
    await waitFor(() => expect(readout).toHaveTextContent(/^free$/));
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(readout).toHaveTextContent(/^team$/));
    await expect(radioIn(canvasElement, 'Team')).toHaveFocus();
  },
})`,...B.input.parameters?.docs?.source},description:{story:`A click on a radio or its label chooses it; the arrow keys move and choose.`,...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'team', hint: 'You can change it later' },
  play: async ({ canvasElement }) => {
    await expect(groupIn(canvasElement)).toHaveAccessibleDescription('You can change it later');
    await expect(radioIn(canvasElement, 'Team')).toBeChecked();
    await expect(radioIn(canvasElement, 'Free')).not.toBeChecked();
  },
})`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'archive' },
  play: async ({ canvasElement }) => {
    const readout = within(canvasElement).getByRole('status', { name: 'Form value' });
    await expect(readout).toHaveTextContent(/^archive$/);
    for (const radio of within(canvasElement).getAllByRole('radio')) {
      await expect(radio).not.toBeChecked();
    }
  },
})`,...H.input.parameters?.docs?.source},description:{story:`A stored value that no option offers any more is kept until another one is chosen.`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvasElement }) => {
    await expect(groupIn(canvasElement)).toHaveAttribute('aria-required', 'true');
    await expect(within(canvasElement).getByTitle('required')).toBeVisible();
  },
})`,...U.input.parameters?.docs?.source}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvasElement }) => {
    const group = groupIn(canvasElement);
    radioIn(canvasElement, 'Free').focus();
    radioIn(canvasElement, 'Business').focus();
    await expect(group).not.toHaveAttribute('aria-invalid');
    within(canvasElement).getByRole('button', { name: 'Submit' }).focus();
    await waitFor(() => expect(group).toHaveAccessibleDescription(REQUIRED_MESSAGE));
    await expect(group).toHaveAttribute('aria-invalid', 'true');
  },
})`,...W.input.parameters?.docs?.source},description:{story:`Leaving the whole group empty shows the error; moving inside it shows nothing yet.`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    value: 'team',
    touched: true,
    errors: [{ kind: 'server', message: 'Team is not available yet' }],
  },
  play: async ({ canvasElement }) =>
    expect(groupIn(canvasElement)).toHaveAccessibleDescription('Team is not available yet'),
})`,...G.input.parameters?.docs?.source},description:{story:`An error on a chosen option, as from a server.`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'free', disabledReason: 'Set by your organisation' },
  play: async ({ canvasElement }) => {
    for (const radio of within(canvasElement).getAllByRole('radio')) {
      await expect(radio).toBeDisabled();
    }
    await expect(groupIn(canvasElement)).toHaveAccessibleDescription('Set by your organisation');
  },
})`,...K.input.parameters?.docs?.source}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    value: 'free',
    options: [PLANS[0], { value: 'team', label: 'Team (sold out)', disabled: true }, PLANS[2]],
  },
  play: async ({ canvasElement }) => {
    await expect(radioIn(canvasElement, 'Team (sold out)')).toBeDisabled();
    await expect(radioIn(canvasElement, 'Business')).toBeEnabled();
  },
})`,...q.input.parameters?.docs?.source},description:{story:`One option disabled on its own; the others can still be chosen.`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'free', readOnly: true, hint: 'Set by your organisation' },
  play: async ({ canvasElement }) => {
    const free = radioIn(canvasElement, 'Free');
    const team = radioIn(canvasElement, 'Team');
    await expect(groupIn(canvasElement)).toHaveAttribute('aria-readonly', 'true');
    await waitFor(() => expect(groupIn(canvasElement)).toHaveAccessibleDescription(/read-only/));
    for (const target of [team, within(canvasElement).getByText('Team')]) {
      await userEvent.click(target);
      await expect(free).toBeChecked();
      await expect(team).not.toBeChecked();
    }
    await expect(team).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(free).toBeChecked();
    await expect(team).not.toBeChecked();
  },
})`,...J.input.parameters?.docs?.source},description:{story:`Read-only refuses pointer and keyboard, and the group is announced as read-only.`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    options: [
      {
        value: 'all',
        label:
          'Everything we publish, including the changes to the conditions, one month before they apply',
      },
      ...PLANS,
    ],
  },
  play: async ({ canvasElement }) => {
    const text = canvasElement.querySelector<HTMLElement>('.lv-toggle__text')!;
    await expect(text.scrollWidth).toBeLessThanOrEqual(text.clientWidth);
    await expect(text.clientHeight).toBeGreaterThan(40);
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`Long texts wrap beside their radio.`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'free', required: true, hint: 'You can change it later' },
  parameters: { example: { template: \`<div dir="rtl">\${TEMPLATE}</div>\` } },
  decorators: [(story) => ({ ...story(), template: \`<div dir="rtl">\${story().template}</div>\` })],
})`,...X.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true }, example: OWN_TEMPLATE },
  render: () => ({
    props: { plans: PLANS },
    template: \`
      <lv-radio-group aria-label="Plan" value="team">
        <div class="plans">
          @for (plan of plans; track plan.value) {
            <div><lv-radio [value]="plan.value">{{ plan.label }}</lv-radio></div>
          }
        </div>
      </lv-radio-group>
    \`,
    styles: [
      \`
        .plans {
          display: flex;
          flex-wrap: wrap;
          gap: 1.5rem;
        }
      \`,
    ],
  }),
  play: async ({ canvasElement }) => {
    const [free, team] = ['Free', 'Team'].map((name) => radioIn(canvasElement, name));
    await expect(team).toBeChecked();
    await expect(free.getBoundingClientRect().top).toBe(team.getBoundingClientRect().top);
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`The options sit anywhere inside the group: here side by side, in the app's own markup.`,...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true }, example: OWN_TEMPLATE },
  render: () => ({
    template: \`
      <lv-radio-group aria-label="Plan" value="free" required>
        <lv-radio value="free">Free</lv-radio>
        <lv-radio value="team">Team</lv-radio>
      </lv-radio-group>
    \`,
  }),
  play: async ({ canvasElement }) => {
    await expect(groupIn(canvasElement)).toHaveAttribute('aria-required', 'true');
    const { width, height } = radioIn(canvasElement, 'Free').getBoundingClientRect();
    await expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
  },
})`,...Q.input.parameters?.docs?.source},description:{story:"Alone, outside a form field: named by its `aria-label`.",...Q.input.parameters?.docs?.description}}}})))()}init_radio_group_component_stories();export{Q as Alone,V as Checked,G as CheckedInvalid,K as Disabled,q as DisabledOption,B as Empty,W as Invalid,Y as LongText,Z as OwnLayout,J as ReadOnly,U as Required,X as RightToLeft,H as ValueWithoutAnOption,$ as __namedExportsOrder};