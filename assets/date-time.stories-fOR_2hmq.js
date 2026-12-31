import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{D as r,E as ee,i as te,k as i,n as ne,s as a,t as o}from"./preview-CdbOqF7X.js";import{A as re,An as s,In as ie,J as c,Y as l,en as u,et as d,j as f}from"./angular-platform-_brtoaXa.js";import{a as ae,l as oe,r as se,t as p,u as m,v as h}from"./signals-UPs_Z6AZ.js";import{o as ce,r as g}from"./date-types-CsDJBoXm.js";import{a as _,n as v,o as le,t as y}from"./form-field.component-2SF8gEf3.js";import{n as ue,t as b}from"./input.component-D4vsnIjE.js";import{a as de,i as x,n as et,r as tt,t as nt}from"./iso-limits-CNO23vRo.js";import{n as rt,t as it}from"./fr-CHRc9DKJ.js";import{a as at,i as S,n as ot,o as st,r as ct,s as lt,t as ut}from"./story-form-DD4vZpIz.js";var C,w,T,E,D,O,k,A,field,readout,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_date_time_stories(){return(init_date_time_stories=e((()=>{n(),ie(),re(),ae(),ee(),te(),o(),st(),v(),nt(),le(),it(),g(),ue(),t(),{expect:C,fireEvent:w,userEvent:T,waitFor:E,within:D}=__STORYBOOK_MODULE_TEST__,O=`
  <lv-form-field [hint]="hint()">
    <lv-label>{{ label() }}</lv-label>
    @if (type() === 'date') {
      <input lvInput type="date" [formField]="field" />
    } @else {
      <input lvInput type="time" [formField]="field" />
    }
  </lv-form-field>
`,k=class DateTimeStory{value=f(``);required=f(!1);disabled=f(!1);touched=f(!1);errors=f([]);type=f(`date`);label=f(`Arrival`);hint=f(``);min=f(``);max=f(``);readOnly=f(!1);disabledReason=f(``);field=lt(this,e=>{let isDate=()=>this.type()===`date`,isTime=()=>this.type()===`time`;x(e,()=>this.min(),{when:isDate}),et(e,()=>this.max(),{when:isDate}),de(e,()=>this.min(),{when:isTime}),tt(e,()=>this.max(),{when:isTime}),oe(e,()=>this.readOnly()),se(e,()=>this.disabledReason()||!1)});static propDecorators={value:[{type:d,args:[{isSignal:!0,alias:`value`,required:!1}]}],required:[{type:d,args:[{isSignal:!0,alias:`required`,required:!1}]}],disabled:[{type:d,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],touched:[{type:d,args:[{isSignal:!0,alias:`touched`,required:!1}]}],errors:[{type:d,args:[{isSignal:!0,alias:`errors`,required:!1}]}],type:[{type:d,args:[{isSignal:!0,alias:`type`,required:!1}]}],label:[{type:d,args:[{isSignal:!0,alias:`label`,required:!1}]}],hint:[{type:d,args:[{isSignal:!0,alias:`hint`,required:!1}]}],min:[{type:d,args:[{isSignal:!0,alias:`min`,required:!1}]}],max:[{type:d,args:[{isSignal:!0,alias:`max`,required:!1}]}],readOnly:[{type:d,args:[{isSignal:!0,alias:`readOnly`,required:!1}]}],disabledReason:[{type:d,args:[{isSignal:!0,alias:`disabledReason`,required:!1}]}]}},k=s([l({selector:`lv-date-time-story`,changeDetection:c.OnPush,imports:[p,at,y,_,b],template:`<lv-story-form [field]="field">`+O+`</lv-story-form>`})],k),A=ne.type().meta({title:`Forms/Date and time`,component:b,tags:[`autodocs`],decorators:[i({imports:[k]})],parameters:{example:{template:O,form:({type:e,min:t,max:n})=>{let r=e===`date`?`Date`:`Time`;return[...t?[`minIso${r}(path, '${t}');`]:[],...n?[`maxIso${r}(path, '${n}');`]:[]]}}},args:{...ot,type:`date`,label:`Arrival`,hint:``,min:``,max:``,readOnly:!1,disabledReason:``},argTypes:{...ct,type:{control:`inline-radio`,options:[`date`,`time`]},label:{control:`text`},hint:{control:`text`},min:{control:`text`,description:"Limit of `minIsoDate` or `minIsoTime`."},max:{control:`text`,description:"Limit of `maxIsoDate` or `maxIsoTime`."},readOnly:{control:`boolean`},disabledReason:{control:`text`}},render:e=>({props:e,template:`
      <lv-date-time-story
        ${S}
        [type]="type"
        [label]="label"
        [hint]="hint"
        [min]="min"
        [max]="max"
        [readOnly]="readOnly"
        [disabledReason]="disabledReason"
      />
    `})}),field=(e,t=`Arrival`)=>D(e).getByLabelText(RegExp(`^${t}\\s*(\\*\\s*required)?$`)),readout=e=>D(e).getByRole(`status`,{name:`Form value`}),j=A.story({play:async({canvasElement:e})=>{await C(readout(e)).toHaveTextContent(``),await C(getComputedStyle(field(e)).color).toBe(a(`--lv-text-muted`))}}),M=A.story({args:{value:`2026-12-21`},play:async({canvasElement:e})=>{let t=field(e);await C(t).toHaveValue(`2026-12-21`),await C(getComputedStyle(t).color).toBe(a(`--lv-text`))}}),N=A.story({play:async({canvasElement:e})=>{let t=field(e);w.input(t,{target:{value:`2027-01-02`}}),await E(()=>C(readout(e)).toHaveTextContent(`2027-01-02`)),w.input(t,{target:{value:``}}),await E(()=>C(readout(e)).toHaveTextContent(/^$/))}}),P=A.story({args:{value:`2026-12-21`},play:async({canvasElement:e})=>{field(e).focus(),await C(field(e)).toHaveFocus(),await C(getComputedStyle(field(e)).boxShadow).toBe(`none`)}}),F=A.story({args:{hint:`Check-in opens at 14:00.`}}),I=A.story({args:{required:!0},play:async({canvasElement:e})=>{await C(field(e)).toHaveAccessibleName(`Arrival required`),await C(field(e)).toHaveAttribute(`aria-invalid`,`false`)}}),L=A.story({args:{required:!0,touched:!0},play:async({canvasElement:e})=>{await E(()=>C(field(e)).toHaveAccessibleDescription(ut)),await C(field(e)).toHaveAttribute(`aria-invalid`,`true`)}}),R=A.story({args:{value:`2026-11-30`,min:`2026-12-01`,max:`2027-01-31`,touched:!0},play:async({canvasElement:e})=>{let t=field(e);await C(t).toHaveAttribute(`min`,`2026-12-01`),await C(t).toHaveAttribute(`max`,`2027-01-31`),await E(()=>C(t).toHaveAccessibleDescription(`Enter a date on or after Dec 1, 2026`))}}),z=A.story({args:{value:`2026-12-21`,disabledReason:`Your booking is already confirmed.`},play:async({canvasElement:e})=>{await C(field(e)).toBeDisabled()}}),B=A.story({args:{value:`2026-12-21`,readOnly:!0},play:async({canvasElement:e})=>{await C(field(e)).toHaveAttribute(`readonly`)}}),V=A.story({args:{type:`time`,label:`Pick-up time`,value:`14:30`},play:async({canvasElement:e})=>{await C(field(e,`Pick-up time`)).toHaveValue(`14:30`),await C(readout(e)).toHaveTextContent(`14:30`)}}),H=A.story({args:{type:`time`,label:`Pick-up time`}}),U=A.story({args:{type:`time`,label:`Pick-up time`,value:`07:15`,min:`09:00`,max:`18:00`,touched:!0},play:async({canvasElement:e})=>{await E(()=>C(field(e,`Pick-up time`)).toHaveAccessibleDescription(/^Enter a time of 9:00\sAM or later$/))}}),W=A.story({decorators:[r({providers:[ce(rt)]})],parameters:{example:{provider:`provideLvFormTexts(lvFormsFr)`}},args:{label:`Arrivée`,value:`2026-11-30`,min:`2026-12-01`,touched:!0},play:async({canvasElement:e})=>{await E(()=>C(field(e,`Arrivée`)).toHaveAccessibleDescription(`Saisissez une date à partir du 1 déc. 2026`))}}),G=`
    <fieldset class="range">
      <legend>Your stay</legend>
      <div class="range__fields">
        <lv-form-field>
          <lv-label>From</lv-label>
          <input lvInput type="date" [formField]="stay.from" />
        </lv-form-field>
        <lv-form-field>
          <lv-label>Until</lv-label>
          <input lvInput type="date" [formField]="stay.until" />
        </lv-form-field>
      </div>
    </fieldset>
  `,K=`
    .range {
      width: min(28rem, 100%);
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      border: 0;
      font-family: var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
      color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
    }
    .range legend {
      padding: 0;
      margin-block-end: 0.75rem;
      font-weight: 600;
    }
    .range__fields {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
      align-items: start;
      gap: 1rem;
    }
  `,q=class DateRangeStory{stay=h(u({from:``,until:``}),e=>{m(e.from),m(e.until),x(e.until,({valueOf:t})=>t(e.from))})},q=s([l({selector:`lv-date-range-story`,changeDetection:c.OnPush,imports:[p,y,_,b],template:G,styles:K})],q),J=`
  protected readonly stay = form(signal({ from: '', until: '' }), (path) => {
    required(path.from);
    required(path.until);
    minIsoDate(path.until, ({ valueOf }) => valueOf(path.from));
  });
`,Y=A.story({decorators:[i({imports:[q]})],parameters:{controls:{disable:!0},example:{template:G,styles:K,form:!1,members:J}},render:()=>({template:`<lv-date-range-story />`}),play:async({canvasElement:e})=>{let t=D(e).getByRole(`group`,{name:`Your stay`}),n=field(t,`From`),r=field(t,`Until`);w.input(n,{target:{value:`2026-12-21`}}),await E(()=>C(r).toHaveAttribute(`min`,`2026-12-21`)),w.input(r,{target:{value:`2026-12-18`}}),r.focus(),r.blur(),await E(()=>C(r).toHaveAccessibleDescription(`Enter a date on or after Dec 21, 2026`)),await C(n).toHaveAttribute(`aria-invalid`,`false`)}}),X=`<input lvInput type="date" aria-label="Show photos from" [formField]="field" />`,Z=class DateAloneStory{field=h(u(`2026-12-21`))},Z=s([l({selector:`lv-date-alone-story`,changeDetection:c.OnPush,imports:[p,b],template:X})],Z),Q=A.story({decorators:[i({imports:[Z]})],parameters:{controls:{disable:!0},example:{template:X,values:{value:`2026-12-21`},form:!0}},render:()=>({template:`<lv-date-alone-story />`}),play:async({canvasElement:e})=>{await T.tab(),await C(field(e,`Show photos from`)).toHaveFocus()}}),$=[`Empty`,`Filled`,`Editing`,`Focused`,`WithHint`,`Required`,`Invalid`,`OutOfRange`,`Disabled`,`ReadOnly`,`Time`,`EmptyTime`,`TimeOutOfRange`,`FrenchTexts`,`DateRange`,`Alone`],j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    await expect(readout(canvasElement)).toHaveTextContent('');
    await expect(getComputedStyle(field(canvasElement)).color).toBe(tokenColor('--lv-text-muted'));
  },
})`,...j.input.parameters?.docs?.source},description:{story:`Empty, the browser shows its date format, muted like a placeholder.`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: '2026-12-21' },
  play: async ({ canvasElement }) => {
    const date = field(canvasElement);
    await expect(date).toHaveValue('2026-12-21');
    await expect(getComputedStyle(date).color).toBe(tokenColor('--lv-text'));
  },
})`,...M.input.parameters?.docs?.source},description:{story:`The form holds an ISO string; the browser shows it in the user's own format.`,...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const date = field(canvasElement);
    fireEvent.input(date, { target: { value: '2027-01-02' } });
    await waitFor(() => expect(readout(canvasElement)).toHaveTextContent('2027-01-02'));
    fireEvent.input(date, { target: { value: '' } });
    await waitFor(() => expect(readout(canvasElement)).toHaveTextContent(/^$/));
  },
})`,...N.input.parameters?.docs?.source},description:{story:`A date picked in the browser's calendar, then cleared.`,...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: '2026-12-21' },
  play: async ({ canvasElement }) => {
    field(canvasElement).focus();
    await expect(field(canvasElement)).toHaveFocus();
    // The form field's box draws the ring, not the input inside it.
    await expect(getComputedStyle(field(canvasElement)).boxShadow).toBe('none');
  },
})`,...P.input.parameters?.docs?.source},description:{story:`Focus highlights one part of the date, which the arrow keys change.`,...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({ args: { hint: 'Check-in opens at 14:00.' } })`,...F.input.parameters?.docs?.source}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvasElement }) => {
    await expect(field(canvasElement)).toHaveAccessibleName('Arrival required');
    await expect(field(canvasElement)).toHaveAttribute('aria-invalid', 'false');
  },
})`,...I.input.parameters?.docs?.source},description:{story:`Not reported as invalid before its error shows, although the browser says so for a date.`,...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true, touched: true },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(field(canvasElement)).toHaveAccessibleDescription(REQUIRED_MESSAGE));
    await expect(field(canvasElement)).toHaveAttribute('aria-invalid', 'true');
  },
})`,...L.input.parameters?.docs?.source}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: '2026-11-30', min: '2026-12-01', max: '2027-01-31', touched: true },
  play: async ({ canvasElement }) => {
    const date = field(canvasElement);
    await expect(date).toHaveAttribute('min', '2026-12-01');
    await expect(date).toHaveAttribute('max', '2027-01-31');
    await waitFor(() =>
      expect(date).toHaveAccessibleDescription('Enter a date on or after Dec 1, 2026'),
    );
  },
})`,...R.input.parameters?.docs?.source},description:{story:"The rules also set the input's `min` and `max`, so its calendar offers only these days.",...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: '2026-12-21', disabledReason: 'Your booking is already confirmed.' },
  play: async ({ canvasElement }) => {
    await expect(field(canvasElement)).toBeDisabled();
  },
})`,...z.input.parameters?.docs?.source},description:{story:`With a reason, shown in place of the hint.`,...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: '2026-12-21', readOnly: true },
  play: async ({ canvasElement }) => {
    await expect(field(canvasElement)).toHaveAttribute('readonly');
  },
})`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { type: 'time', label: 'Pick-up time', value: '14:30' },
  play: async ({ canvasElement }) => {
    await expect(field(canvasElement, 'Pick-up time')).toHaveValue('14:30');
    await expect(readout(canvasElement)).toHaveTextContent('14:30');
  },
})`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({ args: { type: 'time', label: 'Pick-up time' } })`,...H.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    type: 'time',
    label: 'Pick-up time',
    value: '07:15',
    min: '09:00',
    max: '18:00',
    touched: true,
  },
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(field(canvasElement, 'Pick-up time')).toHaveAccessibleDescription(
        /^Enter a time of 9:00\\sAM or later$/,
      ),
    );
  },
})`,...U.input.parameters?.docs?.source}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [applicationConfig({ providers: [provideLvFormTexts(lvFormsFr)] })],
  parameters: { example: { provider: 'provideLvFormTexts(lvFormsFr)' } },
  args: { label: 'Arrivée', value: '2026-11-30', min: '2026-12-01', touched: true },
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(field(canvasElement, 'Arrivée')).toHaveAccessibleDescription(
        'Saisissez une date à partir du 1 déc. 2026',
      ),
    );
  },
})`,...W.input.parameters?.docs?.source},description:{story:`The error in French; the date itself follows the browser's language, not the texts'.`,...W.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [moduleMetadata({ imports: [DateRangeStory] })],
  parameters: {
    controls: { disable: true },
    example: {
      template: RANGE_TEMPLATE,
      styles: RANGE_STYLES,
      form: false,
      members: RANGE_MEMBERS,
    },
  },
  render: () => ({ template: \`<lv-date-range-story />\` }),
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', { name: 'Your stay' });
    const from = field(group, 'From');
    const until = field(group, 'Until');
    fireEvent.input(from, { target: { value: '2026-12-21' } });
    await waitFor(() => expect(until).toHaveAttribute('min', '2026-12-21'));
    fireEvent.input(until, { target: { value: '2026-12-18' } });
    until.focus();
    until.blur();
    await waitFor(() =>
      expect(until).toHaveAccessibleDescription('Enter a date on or after Dec 21, 2026'),
    );
    await expect(from).toHaveAttribute('aria-invalid', 'false');
  },
})`,...Y.input.parameters?.docs?.source}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [moduleMetadata({ imports: [DateAloneStory] })],
  parameters: {
    controls: { disable: true },
    example: { template: ALONE_TEMPLATE, values: { value: '2026-12-21' }, form: true },
  },
  render: () => ({ template: \`<lv-date-alone-story />\` }),
  play: async ({ canvasElement }) => {
    await userEvent.tab();
    await expect(field(canvasElement, 'Show photos from')).toHaveFocus();
  },
})`,...Q.input.parameters?.docs?.source}}}})))()}init_date_time_stories();export{Q as Alone,Y as DateRange,z as Disabled,N as Editing,j as Empty,H as EmptyTime,M as Filled,P as Focused,W as FrenchTexts,L as Invalid,R as OutOfRange,B as ReadOnly,I as Required,V as Time,U as TimeOutOfRange,F as WithHint,$ as __namedExportsOrder};