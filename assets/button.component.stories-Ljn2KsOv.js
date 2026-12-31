import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{n as r,t as i}from"./preview-CdbOqF7X.js";import{r as a,t as o}from"./example-B7JVSW1S.js";import{n as s,t as c}from"./button.component-BhO_D_7z.js";var l,u,d,f,p,m,h,g,hostTemplate,_,v,inBox,inBoxExample,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function init_button_component_stories(){return(init_button_component_stories=e((()=>{n(),a(),i(),s(),t(),{expect:l,fn:u,userEvent:d,waitFor:f,within:p}=__STORYBOOK_MODULE_TEST__,m=[`primary`,`secondary`,`ghost`,`danger`],h=[`sm`,`md`,`lg`],g=[`button`,`link`],hostTemplate=(e,t)=>`
  @if (element === 'link') {
    <a lvButton [href]="href" ${e}>${t}</a>
  } @else {
    <button lvButton type="button" [disabled]="disabled" ${e}>${t}</button>
  }
`,_=hostTemplate(`[variant]="variant" [size]="size" [block]="block" [loading]="loading" (click)="onClick($event)"`,`{{ label }}`),v=hostTemplate(`variant="secondary" [size]="size" [block]="block" (click)="onClick($event)"`,`{{ label }} <span button-action>Try it <span aria-hidden="true">→</span></span>`),inBox=(e,t)=>({...e,template:`<div class="box">${e.template}</div>`,styles:[...e.styles??[],`.box { ${t}; }`]}),inBoxExample=e=>({template:`<div class="box">${_}</div>`,styles:`.box {
  ${e};
}`}),y=r.type().meta({title:`Actions/Button`,component:c,tags:[`autodocs`],parameters:{example:{}},args:{variant:`primary`,size:`md`,block:!1,loading:!1,label:`Save`,element:`button`,href:`#`,disabled:!1,onClick:u(),onSubmit:u()},argTypes:{variant:{control:`select`,options:m},size:{control:`select`,options:h},block:{control:`boolean`},loading:{control:`boolean`},label:{control:`text`,table:{category:`Host`}},element:{control:`inline-radio`,options:g,table:{category:`Host`}},href:{control:`text`,if:{arg:`element`,eq:`link`},table:{category:`Host`}},disabled:{control:`boolean`,if:{arg:`element`,eq:`button`},table:{category:`Host`}},onClick:{table:{category:`Host`}},onSubmit:{table:{disable:!0}}},render:e=>({props:e,template:_})}),b=y.story({args:{variant:`primary`}}),x=y.story({args:{variant:`secondary`}}),S=y.story({args:{variant:`ghost`}}),C=y.story({args:{variant:`danger`,label:`Delete`}}),w=y.story({args:{variant:`secondary`,label:`Let us choose for you`},parameters:{controls:{include:[`label`,`size`,`block`,`element`,`disabled`]},example:{template:v}},render:e=>({props:e,template:v})}),T=hostTemplate(`[variant]="variant" [size]="size"`,`{{ variant }} {{ size }}`).trim().replaceAll(`
`,`
          `),E=y.story({parameters:{controls:{include:[`element`]},example:{values:{variants:new o(`['primary', 'secondary', 'ghost', 'danger'] as const`,m),sizes:new o(`['sm', 'md', 'lg'] as const`,h)}}},render:e=>({props:{...e,variants:m,sizes:h},template:`
      <div class="matrix">
        @for (variant of variants; track variant) {
          @for (size of sizes; track size) {
            ${T}
          }
        }
      </div>
    `,styles:[`
        .matrix {
          display: grid;
          grid-template-columns: repeat(3, max-content);
          gap: 1rem;
          align-items: center;
        }
      `]})}),D=y.story({...E.input,args:{element:`link`}}),O=y.story({args:{disabled:!0},play:async({args:e,canvasElement:t})=>{let n=p(t).getByRole(`button`,{name:`Save`});await l(n).toBeDisabled(),await d.click(n),await l(e.onClick).not.toHaveBeenCalled()}}),k=y.story({args:{loading:!0,label:`Saving`},play:async({args:e,canvasElement:t})=>{let n=p(t).getByRole(`button`,{name:`Saving`});await d.click(n),await l(e.onClick).not.toHaveBeenCalled(),await l(n).toHaveFocus(),await d.keyboard(`{Enter}`),await l(e.onClick).not.toHaveBeenCalled(),await d.keyboard(` `),await l(e.onClick).not.toHaveBeenCalled(),await l(n).toHaveAttribute(`aria-busy`,`true`),await l(n).toHaveAttribute(`aria-disabled`,`true`)}}),A=y.story({args:{...k.input.args,element:`link`,href:`/contact`,label:`Opening`},play:async({args:e,canvasElement:t})=>{let n=p(t).getByRole(`link`,{name:`Opening`}),r=[],i=u(e=>e.preventDefault()),a=new AbortController;for(let e of[`click`,`auxclick`]){let{signal:t}=a;window.addEventListener(e,e=>r.push(e),{capture:!0,signal:t}),window.addEventListener(e,i,{signal:t})}try{await d.click(n),await l(e.onClick).not.toHaveBeenCalled(),await l(n).toHaveFocus(),await d.keyboard(`{Enter}`),await l(e.onClick).not.toHaveBeenCalled(),await d.pointer({target:n,keys:`[MouseMiddle]`}),await l(i).not.toHaveBeenCalled(),await l(r.map(e=>e.type)).toEqual([`click`,`click`,`auxclick`]),await l(r.every(e=>e.defaultPrevented)).toBe(!0)}finally{a.abort()}await l(n).toHaveAttribute(`aria-busy`,`true`),await l(n).toHaveAttribute(`aria-disabled`,`true`)}}),j=y.story({args:{label:`Send`},parameters:{controls:{include:[`label`,`variant`,`size`]},example:{template:`
        <form class="form" (submit)="send($event)">
          <input aria-label="Name" />
          <button lvButton type="submit" [variant]="variant" [size]="size" [loading]="sending()">{{ label }}</button>
        </form>
      `,members:`
        protected readonly sending = signal(false);

        protected send(event: Event): void {
          event.preventDefault();
          this.sending.set(true);
        }
      `}},render:e=>({props:{...e,onSubmit(t){t.preventDefault(),e.onSubmit(t),this.loading=!0}},template:`
      <form (submit)="onSubmit($event)" class="form">
        <input aria-label="Name" />
        <button lvButton type="submit" [variant]="variant" [size]="size" [loading]="loading">{{ label }}</button>
      </form>
    `,styles:[`
        .form {
          display: flex;
          gap: 1rem;
        }
      `]}),play:async({args:e,canvasElement:t})=>{let n=p(t),r=n.getByRole(`button`,{name:`Send`});r.focus(),await d.keyboard(`{Enter}`),await l(e.onSubmit).toHaveBeenCalledTimes(1),await f(()=>l(r).toHaveAttribute(`aria-busy`,`true`)),await l(r).toHaveFocus(),await d.keyboard(`{Enter}`),await l(e.onSubmit).toHaveBeenCalledTimes(1),await d.click(r),await l(e.onSubmit).toHaveBeenCalledTimes(1),await d.type(n.getByRole(`textbox`,{name:`Name`}),`Ada{Enter}`),await l(e.onSubmit).toHaveBeenCalledTimes(1)}}),M=y.story({args:{block:!0},parameters:{example:inBoxExample(`width: 24rem`)},decorators:[e=>inBox(e(),`width: 24rem`)]}),N=y.story({args:{label:`Save every change to this collection and notify all of its subscribers`},parameters:{example:inBoxExample(`max-width: 16rem`)},decorators:[e=>inBox(e(),`max-width: 16rem`)]}),P=y.story({args:{element:`link`,href:`/contact`,label:`Contact`,variant:`secondary`},play:async({canvasElement:e})=>{let t=p(e).getByRole(`link`,{name:`Contact`});await l(t).toHaveAttribute(`href`,`/contact`)}}),F=[`Primary`,`Secondary`,`Ghost`,`Danger`,`WithAction`,`VariantsBySize`,`VariantsBySizeAsLinks`,`Disabled`,`Loading`,`LoadingAsLink`,`LoadingSubmit`,`Block`,`LongLabel`,`AsLink`],b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({ args: { variant: 'primary' } })`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({ args: { variant: 'secondary' } })`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({ args: { variant: 'ghost' } })`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { variant: 'danger', label: 'Delete' },
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { variant: 'secondary', label: 'Let us choose for you' },
  parameters: {
    controls: { include: ['label', 'size', 'block', 'element', 'disabled'] },
    example: { template: ACTION_TEMPLATE },
  },
  render: (args) => ({ props: args, template: ACTION_TEMPLATE }),
})`,...w.input.parameters?.docs?.source},description:{story:"A secondary Button can end with an action: mark it `button-action`. It gets a pill of its own under the pointer, or always on a\ntouch screen, and in the Lumen feel light passes through the Button.",...w.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    controls: { include: ['element'] },
    example: {
      values: {
        variants: new Code("['primary', 'secondary', 'ghost', 'danger'] as const", VARIANTS),
        sizes: new Code("['sm', 'md', 'lg'] as const", SIZES),
      },
    },
  },
  render: (args) => ({
    props: { ...args, variants: VARIANTS, sizes: SIZES },
    template: \`
      <div class="matrix">
        @for (variant of variants; track variant) {
          @for (size of sizes; track size) {
            \${MATRIX_BUTTON}
          }
        }
      </div>
    \`,
    styles: [
      \`
        .matrix {
          display: grid;
          grid-template-columns: repeat(3, max-content);
          gap: 1rem;
          align-items: center;
        }
      \`,
    ],
  }),
})`,...E.input.parameters?.docs?.source},description:{story:"Every variant at every size, on a `<button>` (or an `<a>` when `element` is `link`).",...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  ...VariantsBySize.input,
  args: { element: 'link' },
})`,...D.input.parameters?.docs?.source},description:{story:`The same matrix with each Button rendered as a link.`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { disabled: true },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Save' });
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
})`,...O.input.parameters?.docs?.source}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { loading: true, label: 'Saving' },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Saving' });
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).not.toHaveBeenCalled();
    await userEvent.keyboard(' ');
    await expect(args.onClick).not.toHaveBeenCalled();
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await expect(button).toHaveAttribute('aria-disabled', 'true');
  },
})`,...k.input.parameters?.docs?.source},description:{story:`Shows the spinner, keeps focus and ignores activation until loading ends.`,...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { ...Loading.input.args, element: 'link', href: '/contact', label: 'Opening' },
  play: async ({ args, canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'Opening' });
    const events: Event[] = [];
    const reachesPage = fn((event: Event) => event.preventDefault()); // or the test page is gone
    const listeners = new AbortController();
    for (const type of ['click', 'auxclick']) {
      const { signal } = listeners;
      window.addEventListener(type, (event) => events.push(event), { capture: true, signal });
      window.addEventListener(type, reachesPage, { signal });
    }
    try {
      await userEvent.click(link);
      await expect(args.onClick).not.toHaveBeenCalled();
      await expect(link).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(args.onClick).not.toHaveBeenCalled();
      // The middle button opens a link in a new tab.
      await userEvent.pointer({ target: link, keys: '[MouseMiddle]' });
      await expect(reachesPage).not.toHaveBeenCalled();
      await expect(events.map((event) => event.type)).toEqual(['click', 'click', 'auxclick']);
      await expect(events.every((event) => event.defaultPrevented)).toBe(true);
    } finally {
      listeners.abort();
    }
    await expect(link).toHaveAttribute('aria-busy', 'true');
    await expect(link).toHaveAttribute('aria-disabled', 'true');
  },
})`,...A.input.parameters?.docs?.source},description:{story:`A loading link stays a link that can take focus, but goes nowhere.`,...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { label: 'Send' },
  parameters: {
    controls: { include: ['label', 'variant', 'size'] },
    example: {
      template: \`
        <form class="form" (submit)="send($event)">
          <input aria-label="Name" />
          <button lvButton type="submit" [variant]="variant" [size]="size" [loading]="sending()">{{ label }}</button>
        </form>
      \`,
      members: \`
        protected readonly sending = signal(false);

        protected send(event: Event): void {
          event.preventDefault();
          this.sending.set(true);
        }
      \`,
    },
  },
  render: (args) => ({
    props: {
      ...args,
      onSubmit(this: { loading: boolean }, event: Event) {
        event.preventDefault();
        args.onSubmit(event);
        this.loading = true;
      },
    },
    template: \`
      <form (submit)="onSubmit($event)" class="form">
        <input aria-label="Name" />
        <button lvButton type="submit" [variant]="variant" [size]="size" [loading]="loading">{{ label }}</button>
      </form>
    \`,
    styles: [
      \`
        .form {
          display: flex;
          gap: 1rem;
        }
      \`,
    ],
  }),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Send' });
    button.focus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onSubmit).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(button).toHaveAttribute('aria-busy', 'true'));
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onSubmit).toHaveBeenCalledTimes(1);
    await userEvent.click(button);
    await expect(args.onSubmit).toHaveBeenCalledTimes(1);
    // Enter in a text input presses the form's submit button.
    await userEvent.type(canvas.getByRole('textbox', { name: 'Name' }), 'Ada{Enter}');
    await expect(args.onSubmit).toHaveBeenCalledTimes(1);
  },
})`,...j.input.parameters?.docs?.source},description:{story:`A submit Button that turns loading when pressed: it keeps focus, and the form submits once.`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { block: true },
  parameters: { example: inBoxExample('width: 24rem') },
  decorators: [(story) => inBox(story(), 'width: 24rem')],
})`,...M.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { label: 'Save every change to this collection and notify all of its subscribers' },
  parameters: { example: inBoxExample('max-width: 16rem') },
  decorators: [(story) => inBox(story(), 'max-width: 16rem')],
})`,...N.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { element: 'link', href: '/contact', label: 'Contact', variant: 'secondary' },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'Contact' });
    await expect(link).toHaveAttribute('href', '/contact');
  },
})`,...P.input.parameters?.docs?.source}}}})))()}init_button_component_stories();export{P as AsLink,M as Block,C as Danger,O as Disabled,S as Ghost,k as Loading,A as LoadingAsLink,j as LoadingSubmit,N as LongLabel,b as Primary,x as Secondary,E as VariantsBySize,D as VariantsBySizeAsLinks,w as WithAction,F as __namedExportsOrder};