import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{s as t}from"./chunk-242VQQM5-Di44yLka.js";import{c as n,n as r,u as i}from"./blocks-DRtURWNq.js";import{i as a,r as o}from"./react-BAJuVmwN.js";import"./page-DAmx7CQV.js";import"./guide-C9jF5Hn8.js";import{n as s,t as c}from"./code-block-BP8Eglro.js";import{n as l,t as u}from"./picker.stories-DR2qpQuk.js";import{n as d,s as f}from"./snippets-Co78xG1J.js";function _createMdxContent(e){let t={code:`code`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return p.jsxs(p.Fragment,{children:[p.jsx(n,{title:`Theming/A preferences picker`}),`
`,p.jsxs(`div`,{className:`page guide sb-unstyled`,children:[p.jsx(`h1`,{children:`Let people choose.`}),p.jsx(`div`,{className:`page__lead`,children:p.jsx(t.p,{children:`Use this one: it changes this whole page. Then press "Show code" and copy it. The library ships no
finished picker, so yours can look as you like.`})}),p.jsx(r,{of:u}),p.jsxs(t.p,{children:[p.jsx(t.strong,{children:`No theme is ticked at first`}),`, because this page names none: it has the Fallback look until you choose one.`]}),p.jsxs(t.p,{children:[`The picker's radio buttons are in `,p.jsx(t.code,{children:`@laurent67100/ng-components/forms`}),`, which needs three packages that the rest of the library doesn't:`]}),p.jsx(t.pre,{children:p.jsx(t.code,{className:`language-bash`,children:`npm install @angular/cdk @angular/aria rxjs
`})}),p.jsx(`h2`,{children:`Say what you offer`}),p.jsx(`div`,{className:`page__lead`,children:p.jsxs(t.p,{children:[`Import the stylesheets of the themes and feels on your list, then name them in `,p.jsx(t.code,{children:`app.config.ts`}),`.`]})}),p.jsx(t.pre,{children:p.jsx(t.code,{className:`language-ts`,children:`import { ApplicationConfig } from '@angular/core';
import { provideLvTheming } from '@laurent67100/ng-components';

export const appConfig: ApplicationConfig = {
  providers: [
    provideLvTheming({
      themes: ['teal', 'ink'],
      feels: ['crisp', 'soft'],
      remember: true,
    }),
  ],
};
`})}),p.jsxs(t.p,{children:[`The library's themes are `,p.jsx(t.code,{children:`teal`}),`, `,p.jsx(t.code,{children:`ink`}),`, `,p.jsx(t.code,{children:`slate`}),`, `,p.jsx(t.code,{children:`navy`}),`, `,p.jsx(t.code,{children:`forest`}),`, `,p.jsx(t.code,{children:`market`}),`, `,p.jsx(t.code,{children:`sage`}),`, `,p.jsx(t.code,{children:`violet`}),`, `,p.jsx(t.code,{children:`plum`}),`, `,p.jsx(t.code,{children:`blush`}),`,
`,p.jsx(t.code,{children:`clay`}),` and `,p.jsx(t.code,{children:`amber`}),`, and its feels `,p.jsx(t.code,{children:`crisp`}),`, `,p.jsx(t.code,{children:`soft`}),`, `,p.jsx(t.code,{children:`glass`}),`, `,p.jsx(t.code,{children:`plush`}),`, `,p.jsx(t.code,{children:`bold`}),`, `,p.jsx(t.code,{children:`editorial`}),` and `,p.jsx(t.code,{children:`lumen`}),`. The names of your own work too.`]}),p.jsx(t.p,{children:`An app that offers no choice needs none of this: the two attributes work without it.`}),p.jsxs(`h2`,{children:[`What `,p.jsx(t.code,{children:`LvThemingService`}),` does`]}),p.jsx(`div`,{className:`page__lead`,children:p.jsx(t.p,{children:`It lists what you offer, and holds the choice in three signals that you can bind or set.`})}),p.jsx(t.pre,{children:p.jsx(t.code,{className:`language-ts`,children:`const themingService = inject(LvThemingService);

themingService.theme.set('teal'); // data-lv-theme on <html>
themingService.feel.set('soft'); // data-lv-feel on <html>
themingService.scheme.set('auto'); // color-scheme on <html>: 'light', 'dark' or 'auto'

themingService.theme.set(null); // takes the name off, and forgets the choice
`})}),p.jsxs(t.ul,{children:[`
`,p.jsxs(t.li,{children:[p.jsx(t.strong,{children:`At once.`}),` The page changes as soon as you set one.`]}),`
`,p.jsxs(t.li,{children:[p.jsx(t.strong,{children:`Nothing chosen yet?`}),` What `,p.jsx(t.code,{children:`index.html`}),` names stays, and the signal says it, or `,p.jsx(t.code,{children:`null`}),` if it names nothing.
`,p.jsx(t.code,{children:`scheme`}),` doesn't see a `,p.jsx(t.code,{children:`color-scheme`}),` that your stylesheet sets, but a choice wins over it.`]}),`
`,p.jsxs(t.li,{children:[p.jsx(t.strong,{children:`Setting a name that isn't on your list`}),`, such as one you have since dropped, sets the first one on it.`]}),`
`,p.jsxs(t.li,{children:[p.jsx(t.strong,{children:p.jsx(t.code,{children:`remember`})}),` keeps the choice in the browser (`,p.jsx(t.code,{children:`localStorage`}),`, under `,p.jsx(t.code,{children:`lv-theming`}),`) and applies it before Angular
draws anything. If the browser blocks its storage, the choice lasts until the page is left.`]}),`
`,p.jsxs(t.li,{children:[p.jsx(t.strong,{children:`To keep it elsewhere`}),`, such as in the user's account, leave `,p.jsx(t.code,{children:`remember`}),` out and call `,p.jsx(t.code,{children:`set`}),` once you have it.`]}),`
`]}),p.jsx(`h2`,{children:`Server-rendered or prerendered apps`}),p.jsx(`div`,{className:`page__lead`,children:p.jsxs(t.p,{children:[`They show their page before Angular starts. So that it doesn't flash in another look, put this in
the `,p.jsx(t.code,{children:`<head>`}),` of `,p.jsx(t.code,{children:`index.html`}),`, before the stylesheets.`]})}),p.jsx(c,{code:d,language:`html`}),p.jsxs(t.p,{children:[`It applies what `,p.jsx(t.code,{children:`remember`}),` kept, without checking that you still offer it: after you drop a theme, those who had
chosen it see the Fallback look, once, until Angular starts. With a Content Security Policy, give the script a
nonce or allow its hash.`]}),p.jsx(`div`,{className:`guide__next`,children:p.jsxs(t.p,{children:[`Next: `,p.jsx(`a`,{href:`./?path=/docs/theming-every-token--docs`,target:`_top`,children:`Every Token`})]})})]})]})}function MDXContent(e={}){let{wrapper:t}={...a(),...e.components};return t?p.jsx(t,{...e,children:p.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var p;function init_a_preferences_picker(){return(init_a_preferences_picker=e((()=>{p=t(),o(),i(),s(),l(),f()})))()}init_a_preferences_picker();export{MDXContent as default};