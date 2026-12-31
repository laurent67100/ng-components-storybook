import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,k as i,n as a,t as o}from"./preview-CdbOqF7X.js";import{n as s,r as ee,t as c}from"./example-B7JVSW1S.js";import{A as l,An as te,In as u,J as d,Y as f,et as p,j as m}from"./angular-platform-_brtoaXa.js";import{a as h,l as g,r as ne,t as re}from"./signals-UPs_Z6AZ.js";import{n as ie,t as _}from"./autocomplete.component-DKGz0NGl.js";import{a as ae,n as oe,o as se,t as ce}from"./form-field.component-2SF8gEf3.js";import{a as v,i as le,n as ue,o as de,r as et,s as tt,t as nt}from"./story-form-DD4vZpIz.js";import{n as rt,t as y}from"./list-end-D9vzO8lF.js";import{n as b,t as x}from"./page-feel-2nyWl15-.js";var S,C,w,T,E,D,O,slowServer,silentServer,brokenServer,k,A,j,parts,line,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_autocomplete_component_stories(){return(init_autocomplete_component_stories=e((()=>{n(),u(),l(),h(),r(),ee(),rt(),x(),o(),de(),oe(),se(),ie(),t(),{expect:S,userEvent:C,waitFor:w,within:T}=__STORYBOOK_MODULE_TEST__,E=`Albania Algeria Andorra Angola Argentina Armenia Australia Austria Bahrain Bangladesh Belgium
  Benin Bhutan Bolivia Botswana Brazil Bulgaria Cambodia Cameroon Canada Chad Chile China Colombia
  Croatia Cuba Cyprus Czechia Côte_d’Ivoire Denmark Ecuador Egypt Estonia Ethiopia Finland France
  Germany Ghana Greece Hungary Iceland India Indonesia Ireland Italy Jamaica Japan Jordan Kenya
  Latvia Lithuania Luxembourg Malta Mexico Morocco Nepal Netherlands New_Zealand Norway Peru
  Poland Portugal Romania Senegal Spain Sweden Switzerland Tunisia Vietnam`.split(/\s+/).map(e=>e.replace(`_`,` `)),D=`United Kingdom of Great Britain and Northern Ireland`,O=`async ({ params }: { params: { text: string; limit: number } }) => {
  const { text, limit } = params;
  const query = new URLSearchParams({ text, limit: String(limit) });
  const response = await fetch('/api/countries?' + query);
  return (await response.json()) as string[];
}`,slowServer=async({params:{text:e,limit:t}})=>(await new Promise(e=>setTimeout(e,600)),E.filter(t=>t.toLowerCase().includes(e.toLowerCase())).slice(0,t)),silentServer=()=>new Promise(()=>void 0),brokenServer=()=>Promise.reject(Error(`offline`)),k=`
  <lv-form-field [hint]="hint()">
    <lv-label>{{ label() }}</lv-label>
    <lv-autocomplete
      [formField]="field"
      [options]="options()"
      [search]="search()"
      [minChars]="minChars()"
      [freeText]="freeText() ? asTyped : null"
    />
  </lv-form-field>
`,A=class AutocompleteStory{value=m(null);required=m(!1);disabled=m(!1);touched=m(!1);errors=m([]);options=m(E);search=m(null);minChars=m(0);freeText=m(!1);label=m(``);hint=m(``);readOnly=m(!1);disabledReason=m(``);asTyped=e=>e;field=tt(this,e=>{g(e,()=>this.readOnly()),ne(e,()=>this.disabledReason()||!1)});static propDecorators={value:[{type:p,args:[{isSignal:!0,alias:`value`,required:!1}]}],required:[{type:p,args:[{isSignal:!0,alias:`required`,required:!1}]}],disabled:[{type:p,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],touched:[{type:p,args:[{isSignal:!0,alias:`touched`,required:!1}]}],errors:[{type:p,args:[{isSignal:!0,alias:`errors`,required:!1}]}],options:[{type:p,args:[{isSignal:!0,alias:`options`,required:!1}]}],search:[{type:p,args:[{isSignal:!0,alias:`search`,required:!1}]}],minChars:[{type:p,args:[{isSignal:!0,alias:`minChars`,required:!1}]}],freeText:[{type:p,args:[{isSignal:!0,alias:`freeText`,required:!1}]}],label:[{type:p,args:[{isSignal:!0,alias:`label`,required:!1}]}],hint:[{type:p,args:[{isSignal:!0,alias:`hint`,required:!1}]}],readOnly:[{type:p,args:[{isSignal:!0,alias:`readOnly`,required:!1}]}],disabledReason:[{type:p,args:[{isSignal:!0,alias:`disabledReason`,required:!1}]}]}},A=te([f({selector:`lv-autocomplete-story`,changeDetection:d.OnPush,imports:[re,v,ce,ae,_],template:`<lv-story-form [field]="field">`+k+`</lv-story-form>`})],A),j=a.type().meta({title:`Forms/Autocomplete`,component:_,tags:[`autodocs`],decorators:[i({imports:[A,_]})],parameters:{example:{template:k,values:({options:e,search:t})=>({options:t?null:e,search:t&&new c(O),asTyped:new c(`(text: string) => text`)}),form:!0,valueType:`string | null`}},args:{...ue,value:null,options:E,search:null,minChars:0,freeText:!1,label:`Country`,hint:``,readOnly:!1,disabledReason:``},argTypes:{...et,options:{control:`object`},search:{control:!1},minChars:{control:`number`},freeText:{control:`boolean`,description:`Here: whether the typed text is accepted.`},label:{control:`text`},hint:{control:`text`},readOnly:{control:`boolean`},disabledReason:{control:`text`}},render:e=>({props:e,template:`
      <lv-autocomplete-story
        ${le}
        [options]="options"
        [search]="search"
        [minChars]="minChars"
        [freeText]="freeText"
        [label]="label"
        [hint]="hint"
        [readOnly]="readOnly"
        [disabledReason]="disabledReason"
      />
    `})}),parts=(e,t=`Country`)=>{let n=T(e);return{canvas:n,combobox:n.getByRole(`combobox`,{name:t}),readout:n.queryByRole(`status`,{name:`Form value`}),list:()=>n.queryByRole(`listbox`,{name:t}),option:e=>n.getByRole(`option`,{name:e}),options:()=>n.queryAllByRole(`option`).map(e=>e.textContent.trim())}},line=(e,t)=>w(()=>S(T(e).getByText(t)).toBeVisible(),{timeout:3e3}),M=j.story({args:{hint:`Where you live`},play:async({canvasElement:e})=>{let{combobox:t,readout:n,list:r,options:i}=parts(e);await S(t).toHaveAccessibleDescription(`Where you live`),await C.type(t,`cote`),await w(()=>S(i()).toEqual([`Côte d’Ivoire`])),await S(n).toHaveTextContent(/^$/),await C.keyboard(`{Enter}`),await w(()=>S(n).toHaveTextContent(/^Côte d’Ivoire$/)),await w(()=>S(r()).toBeNull()),await S(t).toHaveValue(`Côte d’Ivoire`),await S(t).toHaveFocus(),await C.clear(t),await w(()=>S(n).toHaveTextContent(/^$/)),await C.keyboard(`{Escape}`),await w(()=>S(r()).toBeNull()),t.blur()}}),N=j.story({args:{value:`France`},play:async({canvasElement:e})=>{let{canvas:t,combobox:n,list:r}=parts(e);await S(n).toHaveValue(`France`),await S(r()).toBeNull();let{width:i,height:a}=t.getByRole(`button`,{name:`Clear`}).getBoundingClientRect();await S(Math.min(i,a)).toBeGreaterThanOrEqual(24)}}),P=j.story({args:{value:`France`},play:async({canvasElement:e})=>{let{canvas:t,combobox:n,readout:r,options:i}=parts(e);await C.type(n,`{Backspace}{Backspace}{Backspace}{Backspace}{Backspace}`),await w(()=>S(i()).toContain(`Finland`)),await S(n).toHaveValue(`F`),t.getByRole(`button`,{name:`Submit`}).focus(),await w(()=>S(n).toHaveValue(`France`)),await S(r).toHaveTextContent(/^France$/)}}),F=j.story({args:{value:`Denmark`},play:async({canvasElement:e})=>{let{combobox:t,list:n,option:r}=parts(e);await C.click(t),await w(()=>S(r(`Denmark`)).toHaveAttribute(`aria-selected`,`true`)),await w(()=>S(t).toHaveAttribute(`aria-activedescendant`,r(`Denmark`).id)),await S(r(`Denmark`).getBoundingClientRect().height).toBeGreaterThanOrEqual(24),await y(n())}}),I=j.story({play:async({canvasElement:e})=>{let{combobox:t,options:n}=parts(e);await C.type(t,`land`),await w(()=>S(n()).toHaveLength(7)),await line(e,`7 results`)}}),L=j.story({play:async({canvasElement:e})=>{let{combobox:t,list:n,options:r}=parts(e);await C.click(t),await line(e,`First 50 results. Keep typing to narrow them down.`),await S(r()).toHaveLength(50),await y(n())}}),R=j.story({args:{search:slowServer,minChars:1},play:async({canvasElement:e})=>{let{combobox:t,options:n}=parts(e);await C.type(t,`po`),await line(e,`Loading…`),await w(()=>S(n()).toEqual([`Poland`,`Portugal`]),{timeout:3e3}),await line(e,`2 results`)}}),z=j.story({args:{search:silentServer},play:async({canvasElement:e})=>{await C.type(parts(e).combobox,`po`),await line(e,`Loading…`)}}),B=j.story({play:async({canvasElement:e})=>{await C.type(parts(e).combobox,`xyz`),await line(e,`No results`)}}),V=j.story({args:{search:brokenServer},play:async({canvasElement:e})=>{await C.type(parts(e).combobox,`po`),await line(e,`Couldn't load the results`)}}),H=j.story({args:{search:slowServer,minChars:2},play:async({canvasElement:e})=>{await C.type(parts(e).combobox,`p`),await line(e,`Type at least 2 characters`)}}),U=j.story({args:{freeText:!0,label:`Country or region`},play:async({canvasElement:e})=>{let{combobox:t,readout:n,option:r}=parts(e,`Country or region`);await C.type(t,`Ire{Enter}`),await w(()=>S(n).toHaveTextContent(/^Ire$/)),await C.type(t,`l`),await w(()=>S(r(`Ireland`)).toBeVisible()),await S(t).not.toHaveAttribute(`aria-activedescendant`),await C.keyboard(`{ArrowDown}`),await w(()=>S(t).toHaveAttribute(`aria-activedescendant`,r(`Ireland`).id)),await C.keyboard(`{Enter}`),await w(()=>S(n).toHaveTextContent(/^Ireland$/))}}),W=j.story({args:{value:`France`,required:!0},play:async({canvasElement:e})=>{let{canvas:t,combobox:n}=parts(e);await S(n).toHaveAttribute(`aria-required`,`true`),await S(t.queryByRole(`button`,{name:`Clear`})).toBeNull()}}),G=j.story({args:{required:!0},play:async({canvasElement:e})=>{let{canvas:t,combobox:n}=parts(e);await C.type(n,`fra`),await S(n).not.toHaveAttribute(`aria-invalid`),t.getByRole(`button`,{name:`Submit`}).focus(),await w(()=>S(n).toHaveAccessibleDescription(nt)),await S(n).toHaveAttribute(`aria-invalid`,`true`),await S(n).toHaveValue(``)}}),K=j.story({args:{value:`France`,disabledReason:`Set by your organisation`},play:async({canvasElement:e})=>{let{combobox:t}=parts(e);await S(t).toBeDisabled(),await S(t).toHaveAccessibleDescription(`Set by your organisation`)}}),q=j.story({args:{value:`France`,readOnly:!0,hint:`Set by your organisation`},play:async({canvasElement:e})=>{let{combobox:t,list:n,readout:r}=parts(e);await S(t).toHaveAttribute(`readonly`),await C.click(t),await S(t).toHaveFocus(),await C.keyboard(`{ArrowDown}x{Backspace}`),await S(n()).toBeNull(),await S(r).toHaveTextContent(/^France$/)}}),J=j.story({args:{value:D,options:[D,...E.slice(0,5)]},play:async({canvasElement:e})=>{let{combobox:t,option:n}=parts(e);await C.click(t),await w(()=>S(n(D)).toBeVisible()),await S(n(D).scrollWidth).toBeLessThanOrEqual(n(D).clientWidth);let r=e.querySelector(`lv-autocomplete`);await S(r.clientHeight).toBeLessThanOrEqual(b().fieldHeight)}}),Y=j.story({args:{label:`Country`,hint:`Where you live`},globals:{viewport:{value:`mobile1`,isRotated:!1}},play:async({canvasElement:e})=>{let{combobox:t,options:n}=parts(e);await C.type(t,`an`),await w(()=>S(n().length).toBeGreaterThan(5));let r=e.ownerDocument.querySelector(`[role="listbox"]`),inView=()=>{let{top:e,bottom:t}=r.closest(`.lv-list`).getBoundingClientRect();return e>=0&&t<=document.documentElement.clientHeight};await w(()=>S(inView()).toBe(!0)),await S(r.scrollHeight).toBeGreaterThan(r.clientHeight)}}),X=j.story({args:{value:`France`,hint:`Where you live`},parameters:{example:{template:`<div dir="rtl">${k}</div>`}},render:e=>({props:e,template:`<div dir="rtl">
      <lv-autocomplete-story [value]="value" [label]="label" [hint]="hint" />
    </div>`})}),Z=j.story({parameters:{controls:{disable:!0},example:s},render:()=>({props:{units:[`Metre`,`Foot`,`Yard`]},template:`
      <lv-autocomplete aria-label="Unit" value="Metre" [options]="units" class="unit" />
    `,styles:[`
        .unit {
          inline-size: 12rem;
        }
      `]}),play:async({canvasElement:e})=>{let{combobox:t,list:n,option:r}=parts(e,`Unit`);await C.click(t),await w(()=>S(n()).toBeVisible()),await C.click(r(`Foot`)),await w(()=>S(t).toHaveValue(`Foot`)),await S(t).toHaveFocus()}}),Q=j.story({parameters:{controls:{disable:!0},example:s},render:()=>({template:`
      <div class="states">
        @for (state of ['Required', 'Read-only', 'Disabled']; track state) {
          <lv-autocomplete
            [aria-label]="state"
            [value]="state"
            [required]="state === 'Required'"
            [readonly]="state === 'Read-only'"
            [disabled]="state === 'Disabled'"
          />
        }
      </div>
    `,styles:[`
        .states {
          display: grid;
          gap: 1rem;
          max-inline-size: 16rem;
        }
      `]}),play:async({canvasElement:e})=>{let combobox=t=>parts(e,t).combobox;await S(combobox(`Required`)).toHaveAttribute(`aria-required`,`true`),await S(combobox(`Read-only`)).toHaveAttribute(`readonly`),await S(combobox(`Disabled`)).toBeDisabled()}}),$=[`Closed`,`Chosen`,`LeftWithoutPicking`,`Open`,`Filtered`,`MoreThan50Results`,`ServerSearch`,`Loading`,`NoResults`,`LoadError`,`TypeAtLeast`,`FreeText`,`Required`,`Invalid`,`Disabled`,`ReadOnly`,`LongText`,`Phone`,`RightToLeft`,`Alone`,`AloneStates`],M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { hint: 'Where you live' },
  play: async ({ canvasElement }) => {
    const { combobox, readout, list, options } = parts(canvasElement);
    await expect(combobox).toHaveAccessibleDescription('Where you live');
    await userEvent.type(combobox, 'cote');
    await waitFor(() => expect(options()).toEqual(['Côte d’Ivoire']));
    await expect(readout).toHaveTextContent(/^$/);
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(readout).toHaveTextContent(/^Côte d’Ivoire$/));
    await waitFor(() => expect(list()).toBeNull());
    await expect(combobox).toHaveValue('Côte d’Ivoire');
    await expect(combobox).toHaveFocus();
    await userEvent.clear(combobox);
    await waitFor(() => expect(readout).toHaveTextContent(/^$/));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(list()).toBeNull());
    combobox.blur();
  },
})`,...M.input.parameters?.docs?.source},description:{story:`Typing filters the list, whatever the case and the accents; a pick closes it.`,...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'France' },
  play: async ({ canvasElement }) => {
    const { canvas, combobox, list } = parts(canvasElement);
    await expect(combobox).toHaveValue('France');
    await expect(list()).toBeNull();
    const { width, height } = canvas.getByRole('button', { name: 'Clear' }).getBoundingClientRect();
    await expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
  },
})`,...N.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'France' },
  play: async ({ canvasElement }) => {
    const { canvas, combobox, readout, options } = parts(canvasElement);
    await userEvent.type(combobox, '{Backspace}{Backspace}{Backspace}{Backspace}{Backspace}');
    await waitFor(() => expect(options()).toContain('Finland'));
    await expect(combobox).toHaveValue('F');
    canvas.getByRole('button', { name: 'Submit' }).focus();
    await waitFor(() => expect(combobox).toHaveValue('France'));
    await expect(readout).toHaveTextContent(/^France$/);
  },
})`,...P.input.parameters?.docs?.source},description:{story:`Typed text that is not picked goes when focus leaves, and the value stays.`,...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'Denmark' },
  play: async ({ canvasElement }) => {
    const { combobox, list, option } = parts(canvasElement);
    await userEvent.click(combobox);
    await waitFor(() => expect(option('Denmark')).toHaveAttribute('aria-selected', 'true'));
    await waitFor(() =>
      expect(combobox).toHaveAttribute('aria-activedescendant', option('Denmark').id),
    );
    await expect(option('Denmark').getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
    await expectMoreBelow(list()!);
  },
})`,...F.input.parameters?.docs?.source},description:{story:`Open on the value: the other items are there too until something is typed.`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const { combobox, options } = parts(canvasElement);
    await userEvent.type(combobox, 'land');
    await waitFor(() => expect(options()).toHaveLength(7));
    await line(canvasElement, '7 results');
  },
})`,...I.input.parameters?.docs?.source}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const { combobox, list, options } = parts(canvasElement);
    await userEvent.click(combobox);
    await line(canvasElement, 'First 50 results. Keep typing to narrow them down.');
    await expect(options()).toHaveLength(50);
    await expectMoreBelow(list()!);
  },
})`,...L.input.parameters?.docs?.source},description:{story:`Only 50 results are shown, and the list says so.`,...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { search: slowServer, minChars: 1 },
  play: async ({ canvasElement }) => {
    const { combobox, options } = parts(canvasElement);
    await userEvent.type(combobox, 'po');
    await line(canvasElement, 'Loading…');
    await waitFor(() => expect(options()).toEqual(['Poland', 'Portugal']), { timeout: 3000 });
    await line(canvasElement, '2 results');
  },
})`,...R.input.parameters?.docs?.source},description:{story:"`[search]` asks a server once typing pauses.",...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { search: silentServer },
  play: async ({ canvasElement }) => {
    await userEvent.type(parts(canvasElement).combobox, 'po');
    await line(canvasElement, 'Loading…');
  },
})`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    await userEvent.type(parts(canvasElement).combobox, 'xyz');
    await line(canvasElement, 'No results');
  },
})`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { search: brokenServer },
  play: async ({ canvasElement }) => {
    await userEvent.type(parts(canvasElement).combobox, 'po');
    await line(canvasElement, "Couldn't load the results");
  },
})`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { search: slowServer, minChars: 2 },
  play: async ({ canvasElement }) => {
    await userEvent.type(parts(canvasElement).combobox, 'p');
    await line(canvasElement, 'Type at least 2 characters');
  },
})`,...H.input.parameters?.docs?.source},description:{story:"`minChars`: no arrow, because there is nothing to browse before typing.",...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  // \`never\`: see \`freeText\` above.
  args: { freeText: true as never, label: 'Country or region' },
  play: async ({ canvasElement }) => {
    const { combobox, readout, option } = parts(canvasElement, 'Country or region');
    await userEvent.type(combobox, 'Ire{Enter}');
    await waitFor(() => expect(readout).toHaveTextContent(/^Ire$/));
    await userEvent.type(combobox, 'l');
    await waitFor(() => expect(option('Ireland')).toBeVisible());
    await expect(combobox).not.toHaveAttribute('aria-activedescendant');
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() =>
      expect(combobox).toHaveAttribute('aria-activedescendant', option('Ireland').id),
    );
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(readout).toHaveTextContent(/^Ireland$/));
  },
})`,...U.input.parameters?.docs?.source},description:{story:"`[freeText]`: no option is current until an arrow key, so Enter and leaving keep the text.",...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'France', required: true },
  play: async ({ canvasElement }) => {
    const { canvas, combobox } = parts(canvasElement);
    await expect(combobox).toHaveAttribute('aria-required', 'true');
    await expect(canvas.queryByRole('button', { name: 'Clear' })).toBeNull();
  },
})`,...W.input.parameters?.docs?.source},description:{story:`Required: no clear button, but the text can be emptied.`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { required: true },
  play: async ({ canvasElement }) => {
    const { canvas, combobox } = parts(canvasElement);
    await userEvent.type(combobox, 'fra');
    await expect(combobox).not.toHaveAttribute('aria-invalid');
    canvas.getByRole('button', { name: 'Submit' }).focus();
    await waitFor(() => expect(combobox).toHaveAccessibleDescription(REQUIRED_MESSAGE));
    await expect(combobox).toHaveAttribute('aria-invalid', 'true');
    await expect(combobox).toHaveValue('');
  },
})`,...G.input.parameters?.docs?.source},description:{story:`Text that was not picked is no value: leaving shows the error.`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'France', disabledReason: 'Set by your organisation' },
  play: async ({ canvasElement }) => {
    const { combobox } = parts(canvasElement);
    await expect(combobox).toBeDisabled();
    await expect(combobox).toHaveAccessibleDescription('Set by your organisation');
  },
})`,...K.input.parameters?.docs?.source}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'France', readOnly: true, hint: 'Set by your organisation' },
  play: async ({ canvasElement }) => {
    const { combobox, list, readout } = parts(canvasElement);
    await expect(combobox).toHaveAttribute('readonly');
    await userEvent.click(combobox);
    await expect(combobox).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}x{Backspace}');
    await expect(list()).toBeNull();
    await expect(readout).toHaveTextContent(/^France$/);
  },
})`,...q.input.parameters?.docs?.source},description:{story:`Read-only: focusable, announced as read-only, and it doesn't open.`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: LONG, options: [LONG, ...COUNTRIES.slice(0, 5)] },
  play: async ({ canvasElement }) => {
    const { combobox, option } = parts(canvasElement);
    await userEvent.click(combobox);
    await waitFor(() => expect(option(LONG)).toBeVisible());
    await expect(option(LONG).scrollWidth).toBeLessThanOrEqual(option(LONG).clientWidth);
    const field = canvasElement.querySelector('lv-autocomplete')!;
    await expect(field.clientHeight).toBeLessThanOrEqual(pageFeel().fieldHeight);
  },
})`,...J.input.parameters?.docs?.source},description:{story:`A long value is shortened, so the field keeps its height; the list shows it whole.`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { label: 'Country', hint: 'Where you live' },
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvasElement }) => {
    const { combobox, options } = parts(canvasElement);
    await userEvent.type(combobox, 'an');
    await waitFor(() => expect(options().length).toBeGreaterThan(5));
    const list = canvasElement.ownerDocument.querySelector('[role="listbox"]')!;
    const inView = () => {
      const { top, bottom } = list.closest('.lv-list')!.getBoundingClientRect();
      return top >= 0 && bottom <= document.documentElement.clientHeight;
    };
    await waitFor(() => expect(inView()).toBe(true));
    await expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`On a phone the list keeps to the room beside the field, and scrolls.`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { value: 'France', hint: 'Where you live' },
  parameters: { example: { template: \`<div dir="rtl">\${TEMPLATE}</div>\` } },
  render: (args) => ({
    props: args,
    template: \`<div dir="rtl">
      <lv-autocomplete-story [value]="value" [label]="label" [hint]="hint" />
    </div>\`,
  }),
})`,...X.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true }, example: OWN_TEMPLATE },
  render: () => ({
    props: { units: ['Metre', 'Foot', 'Yard'] },
    template: \`
      <lv-autocomplete aria-label="Unit" value="Metre" [options]="units" class="unit" />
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
    const { combobox, list, option } = parts(canvasElement, 'Unit');
    await userEvent.click(combobox);
    await waitFor(() => expect(list()).toBeVisible());
    await userEvent.click(option('Foot'));
    await waitFor(() => expect(combobox).toHaveValue('Foot'));
    await expect(combobox).toHaveFocus();
  },
})`,...Z.input.parameters?.docs?.source},description:{story:"Alone, outside a form field: named by its `aria-label`, with a box of its own.",...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true }, example: OWN_TEMPLATE },
  render: () => ({
    template: \`
      <div class="states">
        @for (state of ['Required', 'Read-only', 'Disabled']; track state) {
          <lv-autocomplete
            [aria-label]="state"
            [value]="state"
            [required]="state === 'Required'"
            [readonly]="state === 'Read-only'"
            [disabled]="state === 'Disabled'"
          />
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
    await expect(combobox('Read-only')).toHaveAttribute('readonly');
    await expect(combobox('Disabled')).toBeDisabled();
  },
})`,...Q.input.parameters?.docs?.source},description:{story:`Alone, it draws each state on its own box.`,...Q.input.parameters?.docs?.description}}}})))()}init_autocomplete_component_stories();export{Z as Alone,Q as AloneStates,N as Chosen,M as Closed,K as Disabled,I as Filtered,U as FreeText,G as Invalid,P as LeftWithoutPicking,V as LoadError,z as Loading,J as LongText,L as MoreThan50Results,B as NoResults,F as Open,Y as Phone,q as ReadOnly,W as Required,X as RightToLeft,R as ServerSearch,H as TypeAtLeast,$ as __namedExportsOrder};