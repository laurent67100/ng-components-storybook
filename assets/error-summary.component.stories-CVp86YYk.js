import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{D as ee,E as te,k as ne,n as r,t as i}from"./preview-CdbOqF7X.js";import{A as a,An as o,In as s,J as c,Y as l,en as u,et as d,j as f}from"./angular-platform-_brtoaXa.js";import{a as re,i as ie,t as ae,u as p,v as oe,x as se}from"./signals-UPs_Z6AZ.js";import{o as ce,r as le}from"./date-types-CsDJBoXm.js";import{a as ue,n as de,o as et,t as m}from"./form-field.component-2SF8gEf3.js";import{n as h,t as g}from"./checkbox.component-DznGyC2J.js";import{n as _,t as v}from"./checkbox-group.component-BzUXnJ7c.js";import{n as y,t as b}from"./error-summary.component-B-Atk0ly.js";import{n as x,t as S}from"./focus-on-invalid.directive-Dbo41Apb.js";import{n as C,t as w}from"./input.component-D4vsnIjE.js";import{i as T,n as E,r as D,t as O}from"./radio.component-BbdcFNPR.js";import{n as k,t as A}from"./required-items-XJMM1pr3.js";import{n as j,t as M}from"./fr-CHRc9DKJ.js";import{n as N,t as tt}from"./button.component-BhO_D_7z.js";import{o as P,t as F}from"./story-form-DD4vZpIz.js";var I,L,R,z,B,V,H,writeMembers,U,press,W,G,K,q,J,Y,X,Z,Q,$;function init_error_summary_component_stories(){return(init_error_summary_component_stories=e((()=>{n(),s(),a(),re(),te(),i(),P(),N(),h(),_(),x(),de(),C(),et(),E(),T(),A(),M(),le(),y(),t(),{expect:I,userEvent:L,waitFor:R,within:z}=__STORYBOOK_MODULE_TEST__,B=`
    <form class="sign-up" [lvFocusOnInvalid]="form" (submit)="send($event)">
      @if (summary()) {
        <lv-error-summary />
      }
      <lv-form-field>
        <lv-label>{{ emailLabel() }}</lv-label>
        <input lvInput type="email" autocomplete="email" [formField]="form.email" />
      </lv-form-field>
      <lv-form-field>
        <lv-label>Topics</lv-label>
        <lv-checkbox-group [items]="topics" [formField]="form.topics" />
      </lv-form-field>
      <lv-form-field>
        <lv-label>Plan</lv-label>
        <lv-radio-group [formField]="form.plan">
          <lv-radio value="free">Free</lv-radio>
          <lv-radio value="team">Team</lv-radio>
        </lv-radio-group>
      </lv-form-field>
      <lv-form-field>
        <lv-checkbox
          ><input type="checkbox" [formField]="form.terms" /> I accept the terms</lv-checkbox
        >
      </lv-form-field>
      <button lvButton class="sign-up__send" type="submit" [loading]="form().submitting()">
        Send
      </button>
    </form>
  `,V=`
    .sign-up {
      display: grid;
      gap: 1rem;
      width: min(24rem, 100%);
    }
    .sign-up__send {
      justify-self: start;
    }
  `,H=class FailedSubmitStory{summary=f(!0);emailLabel=f(`Email`);valid=f(!1);refused=f(!1);topics=[{value:`news`,label:`News`},{value:`offers`,label:`Offers`}];model=u({email:``,topics:[],plan:null,terms:!1});form=oe(this.model,e=>{let when=()=>!this.valid();p(e.email,{when}),ie(e.email),k(e.topics,{when}),p(e.plan,{when}),p(e.terms,{when})});send(e){e.preventDefault(),se(this.form,async()=>{if(await new Promise(e=>setTimeout(e,1e3)),this.refused())return[{kind:`server`,message:`Already registered`,fieldTree:this.form.email},{kind:`server`,message:`Try again in an hour`}]})}static propDecorators={summary:[{type:d,args:[{isSignal:!0,alias:`summary`,required:!1}]}],emailLabel:[{type:d,args:[{isSignal:!0,alias:`emailLabel`,required:!1}]}],valid:[{type:d,args:[{isSignal:!0,alias:`valid`,required:!1}]}],refused:[{type:d,args:[{isSignal:!0,alias:`refused`,required:!1}]}]}},H=o([l({selector:`lv-failed-submit-story`,changeDetection:c.OnPush,imports:[tt,ae,g,v,b,S,m,w,ue,O,D],template:B,styles:V})],H),writeMembers=({valid:e,refused:t})=>`
  protected readonly topics = [
    { value: 'news', label: 'News' },
    { value: 'offers', label: 'Offers' },
  ];
  protected readonly form = form(
    signal({
      email: '',
      topics: [] as string[],
      plan: null as string | null,
      terms: false,
    }),
    (path) => {${e?``:`
      required(path.email);
      requiredItems(path.topics);
      required(path.plan);
      required(path.terms);`}
      email(path.email);
    },
  );

  protected send(event: Event): void {
    event.preventDefault();
    void submit(this.form, async () => {
      // Send the form's value to your server here.${t?`
      return [
        { kind: 'server', message: 'Already registered', fieldTree: this.form.email },
        { kind: 'server', message: 'Try again in an hour' },
      ];`:`
      return undefined;`}
    });
  }
`,U=r.type().meta({title:`Forms/Failed submit`,component:b,tags:[`autodocs`],decorators:[ne({imports:[H]})],parameters:{example:{template:B,styles:V,members:writeMembers}},args:{summary:!0,emailLabel:`Email`,valid:!1,refused:!1},argTypes:{summary:{control:`boolean`,description:"Puts an `lv-error-summary` in the form."},emailLabel:{control:`text`},valid:{control:`boolean`,description:`Makes every field optional.`},refused:{control:`boolean`,description:`The action returns errors, as a server does.`}},render:e=>({props:e,template:`<lv-failed-submit-story
      [summary]="summary"
      [emailLabel]="emailLabel"
      [valid]="valid"
      [refused]="refused"
    />`})}),press=e=>L.click(z(e).getByRole(`button`,{name:`Send`})),W=U.story({play:async({canvasElement:e})=>{await I(e.querySelector(`lv-error-summary`)).not.toBeVisible()}}),G=U.story({play:async({canvasElement:e})=>{await press(e);let t=await z(e).findByRole(`group`,{name:`4 errors to fix`});await R(()=>I(t).toHaveFocus());let n=z(t).getAllByRole(`link`);await I(n.map(e=>e.textContent.trim())).toEqual([`Email`,`Topics`,`Plan`,`I accept the terms`].map(e=>`${e}: ${F}`))}}),K=U.story({play:async({canvasElement:e})=>{let t=z(e);await press(e),await L.click(await t.findByRole(`link`,{name:`Topics: ${F}`})),await I(t.getByRole(`checkbox`,{name:`News`})).toHaveFocus()}}),q=U.story({play:async({canvasElement:e})=>{let t=z(e);await press(e),await L.click(await t.findByRole(`radio`,{name:`Team`}));let n=await t.findByRole(`group`,{name:`3 errors to fix`});await I(z(n).queryByRole(`link`,{name:/^Plan/})).toBeNull()}}),J=U.story({args:{summary:!1},play:async({canvasElement:e})=>{await press(e);let t=z(e).getByRole(`textbox`,{name:`Email`});await R(()=>I(t).toHaveFocus()),await I(t).toHaveAccessibleDescription(F)}}),Y=U.story({args:{valid:!0},play:async({canvasElement:e})=>{await press(e);let t=z(e).getByRole(`button`,{name:`Send`});await R(()=>I(t).toHaveAttribute(`aria-disabled`,`true`)),await I(t).toHaveFocus(),await R(()=>I(t).not.toHaveAttribute(`aria-disabled`),{timeout:2e3}),await I(t).toHaveFocus()}}),X=U.story({args:{valid:!0,refused:!0},play:async({canvasElement:e})=>{await press(e);let t=e.querySelector(`lv-error-summary`);await R(()=>I(t).toHaveFocus(),{timeout:3e3});let n=z(t).getAllByRole(`link`);await I(n.map(e=>e.textContent.trim())).toEqual([`Email: Already registered`,`Try again in an hour`])}}),Z=U.story({args:{emailLabel:`The email address of the person to contact, as in https://a-very-long-domain-name-that-has-no-break-opportunity.example.com`},play:async({canvasElement:e})=>{await press(e);let t=e.querySelector(`lv-error-summary`);await R(()=>I(t).toHaveFocus()),await I(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}}),Q=U.story({decorators:[ee({providers:[ce(j)]})],parameters:{example:{provider:`provideLvFormTexts(lvFormsFr)`}},play:async({canvasElement:e})=>{await press(e),await I(await z(e).findByRole(`group`,{name:`4 erreurs à corriger`})).toHaveFocus()}}),$=[`BeforeSubmit`,`Summary`,`LinkFocusesItsField`,`FollowsTheForm`,`WithoutSummary`,`Submitting`,`ServerErrors`,`LongText`,`FrenchTexts`],W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('lv-error-summary')).not.toBeVisible();
  },
})`,...W.input.parameters?.docs?.source},description:{story:`The summary takes no space until a submit fails.`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    await press(canvasElement);
    const summary = await within(canvasElement).findByRole('group', {
      name: '4 errors to fix',
    });
    await waitFor(() => expect(summary).toHaveFocus());
    const links = within(summary).getAllByRole('link');
    await expect(links.map((link) => link.textContent.trim())).toEqual(
      ['Email', 'Topics', 'Plan', 'I accept the terms'].map(
        (label) => \`\${label}: \${REQUIRED_MESSAGE}\`,
      ),
    );
  },
})`,...G.input.parameters?.docs?.source},description:{story:`After a failed submit the summary shows, takes focus and links to each field.`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await press(canvasElement);
    await userEvent.click(await canvas.findByRole('link', { name: \`Topics: \${REQUIRED_MESSAGE}\` }));
    await expect(canvas.getByRole('checkbox', { name: 'News' })).toHaveFocus();
  },
})`,...K.input.parameters?.docs?.source},description:{story:`A link moves focus to its field: here the first checkbox of a group.`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await press(canvasElement);
    await userEvent.click(await canvas.findByRole('radio', { name: 'Team' }));
    const summary = await canvas.findByRole('group', { name: '3 errors to fix' });
    await expect(within(summary).queryByRole('link', { name: /^Plan/ })).toBeNull();
  },
})`,...q.input.parameters?.docs?.source},description:{story:`A fixed error leaves the list.`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { summary: false },
  play: async ({ canvasElement }) => {
    await press(canvasElement);
    const field = within(canvasElement).getByRole('textbox', { name: 'Email' });
    await waitFor(() => expect(field).toHaveFocus());
    await expect(field).toHaveAccessibleDescription(REQUIRED_MESSAGE);
  },
})`,...J.input.parameters?.docs?.source},description:{story:"Without an `lv-error-summary`, the first invalid field takes focus.",...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { valid: true },
  play: async ({ canvasElement }) => {
    await press(canvasElement);
    const button = within(canvasElement).getByRole('button', { name: 'Send' });
    await waitFor(() => expect(button).toHaveAttribute('aria-disabled', 'true'));
    await expect(button).toHaveFocus();
    await waitFor(() => expect(button).not.toHaveAttribute('aria-disabled'), { timeout: 2000 });
    await expect(button).toHaveFocus();
  },
})`,...Y.input.parameters?.docs?.source},description:{story:"The submit button stays enabled, and is `loading` while submitting, which makes it\n`aria-disabled`: `disabled` would drop focus.",...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { valid: true, refused: true },
  play: async ({ canvasElement }) => {
    await press(canvasElement);
    const summary = canvasElement.querySelector<HTMLElement>('lv-error-summary')!;
    await waitFor(() => expect(summary).toHaveFocus(), { timeout: 3000 });
    const links = within(summary).getAllByRole('link');
    await expect(links.map((link) => link.textContent.trim())).toEqual([
      'Email: Already registered',
      'Try again in an hour',
    ]);
  },
})`,...X.input.parameters?.docs?.source},description:{story:`Errors the action returns are a failed submit too. One of the form itself has no label and comes
last.`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    emailLabel:
      'The email address of the person to contact, as in https://a-very-long-domain-name-that-has-no-break-opportunity.example.com',
  },
  play: async ({ canvasElement }) => {
    await press(canvasElement);
    const summary = canvasElement.querySelector<HTMLElement>('lv-error-summary')!;
    await waitFor(() => expect(summary).toHaveFocus());
    await expect(summary.scrollWidth).toBeLessThanOrEqual(summary.clientWidth);
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`Long labels and messages wrap, never cut off.`,...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [applicationConfig({ providers: [provideLvFormTexts(lvFormsFr)] })],
  parameters: { example: { provider: 'provideLvFormTexts(lvFormsFr)' } },
  play: async ({ canvasElement }) => {
    await press(canvasElement);
    await expect(
      await within(canvasElement).findByRole('group', {
        name: '4 erreurs à corriger',
      }),
    ).toHaveFocus();
  },
})`,...Q.input.parameters?.docs?.source},description:{story:"The French texts (`lvFormsFr`) given to `provideLvFormTexts`.",...Q.input.parameters?.docs?.description}}}})))()}init_error_summary_component_stories();export{W as BeforeSubmit,q as FollowsTheForm,Q as FrenchTexts,K as LinkFocusesItsField,Z as LongText,X as ServerErrors,Y as Submitting,G as Summary,J as WithoutSummary,$ as __namedExportsOrder};