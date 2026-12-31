import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{s as t}from"./chunk-242VQQM5-Di44yLka.js";import{c as n,l as r,u as i}from"./blocks-DRtURWNq.js";import{i as a,r as o}from"./react-BAJuVmwN.js";import"./page-DAmx7CQV.js";import"./guide-C9jF5Hn8.js";import{i as s,n as c,o as l,r as u,t as d}from"./choose.stories-DdV3fx2a.js";function _createMdxContent(e){let t={a:`a`,code:`code`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(n,{title:`Theming/Choose a look`}),`
`,f.jsxs(`div`,{className:`page guide sb-unstyled`,children:[f.jsx(`h1`,{children:`Same code, any look.`}),f.jsx(`div`,{className:`page__lead`,children:f.jsx(t.p,{children:`A theme sets the colours. A feel sets the shapes. The scheme is light or dark. Choose each one on
its own: here is one booking card, four times.`})}),f.jsx(r,{of:c}),f.jsx(`h2`,{children:`For the whole page`}),f.jsx(`div`,{className:`page__lead`,children:`Two steps: import the files, then name what you chose.`}),f.jsxs(`div`,{className:`guide__pair`,children:[f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-css`,children:`/* Your app's global stylesheet */
@import '@laurent67100/ng-components/styles/themes/slate.css';
@import '@laurent67100/ng-components/styles/feels/soft.css';
`})}),f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-html`,children:`<html data-lv-theme="slate" data-lv-feel="soft"></html>
`})})]}),f.jsx(t.p,{children:`Importing a file changes nothing until its name is used, so you can import several. For all twelve themes at once:`}),f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-css`,children:`@import '@laurent67100/ng-components/styles/themes.css';
`})}),f.jsx(t.p,{children:`The components never colour the page behind them. That part is yours:`}),f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-css`,children:`:root {
  background: var(--lv-bg, light-dark(#ffffff, #17181b));
  color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
}
`})}),f.jsx(`h2`,{children:`For a part of it`}),f.jsx(`div`,{className:`page__lead`,children:f.jsx(t.p,{children:`The same names work on any element. That element and everything in it take the new look, and
nothing from the one around it.`})}),f.jsx(r,{of:u}),f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-css`,children:`@import '@laurent67100/ng-components/styles/themes/slate.css';
@import '@laurent67100/ng-components/styles/themes/amber.css';
@import '@laurent67100/ng-components/styles/feels/soft.css';
`})}),f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-html`,children:`<html data-lv-theme="slate">
  <body>
    <aside data-lv-theme="amber" data-lv-feel="soft" style="color-scheme: dark">…</aside>
  </body>
</html>
`})}),f.jsx(t.p,{children:`Give that part its own background and text, with the same two lines as for the page.`}),f.jsx(`h2`,{children:`The twelve themes`}),f.jsx(`div`,{className:`page__lead`,children:f.jsxs(t.p,{children:[`Each one is made for light and for dark. Change `,f.jsx(t.strong,{children:`Scheme`}),` in the toolbar to see the other half.`]})}),f.jsx(r,{of:s}),f.jsxs(t.p,{children:[f.jsx(t.a,{href:`?path=/story/theming-themes--themes`,children:`Themes`}),` shows more components in each.`]}),f.jsx(`h2`,{children:`The seven feels`}),f.jsx(`div`,{className:`page__lead`,children:f.jsx(t.p,{children:`A feel sets corners, spacing, shadows and font, never a colour, so it goes with any theme.`})}),f.jsx(r,{of:d}),f.jsxs(t.ul,{children:[`
`,f.jsxs(t.li,{children:[f.jsx(t.strong,{children:`Crisp`}),` is what you get with none named: small corners, thin outlines, no shadows. Its file is only for
naming it inside another feel.`]}),`
`,f.jsxs(t.li,{children:[f.jsx(t.strong,{children:`Soft`}),` has round corners, pill buttons, roomier fields and gentle shadows.`]}),`
`,f.jsxs(t.li,{children:[f.jsx(t.strong,{children:`Glass`}),` lets a blurred view of what is behind show through cards and popups. It needs a page with a
picture or a gradient: on a plain one it looks solid. Read `,f.jsx(t.a,{href:`?path=/docs/theming-make-your-own--docs#glass`,children:`what to know about
Glass`}),` first.`]}),`
`,f.jsxs(t.li,{children:[f.jsx(t.strong,{children:`Plush`}),` has soft, inflated buttons and cards, and fields pressed into the page. Its lights and shades take the
colours of the theme.`]}),`
`,f.jsxs(t.li,{children:[f.jsx(t.strong,{children:`Bold`}),` has thick outlines and a hard shadow in the colour of the text, nearly square corners and narrow, heavy
titles. A button you press goes down onto its shadow.`]}),`
`,f.jsxs(t.li,{children:[f.jsx(t.strong,{children:`Editorial`}),` looks like a printed magazine: square corners, titles in a serif font, a rule on top of each card, and
fields with a light tint and only a line below.`]}),`
`,f.jsxs(t.li,{children:[f.jsx(t.strong,{children:`Lumen`}),` is quiet, with a frame around cards and very round corners. Soft light, in the colours of the theme, moves
through a main button or a clickable card under the pointer. Choose a theme with it, not the deprecated `,f.jsx(t.code,{children:`theme.css`}),`,
on which its light makes some text hard to read.`]}),`
`]}),f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-css`,children:`@import '@laurent67100/ng-components/styles/feels/crisp.css';
@import '@laurent67100/ng-components/styles/feels/soft.css';
@import '@laurent67100/ng-components/styles/feels/glass.css';
@import '@laurent67100/ng-components/styles/feels/plush.css';
@import '@laurent67100/ng-components/styles/feels/bold.css';
@import '@laurent67100/ng-components/styles/feels/editorial.css';
@import '@laurent67100/ng-components/styles/feels/lumen.css';
`})}),f.jsxs(t.p,{children:[`Each feel asks for a font, which your app loads: see
`,f.jsx(t.a,{href:`?path=/docs/get-started--docs#fonts`,children:`Fonts`}),`.`]}),f.jsx(`h2`,{children:`Light or dark`}),f.jsx(`div`,{className:`page__lead`,children:f.jsxs(t.p,{children:[`The components follow the CSS `,f.jsx(t.code,{children:`color-scheme`}),` of the page, as the browser's own scrollbars do.`]})}),f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-css`,children:`:root {
  color-scheme: light dark; /* follows the user's own preference */
}
`})}),f.jsxs(t.p,{children:[`Write `,f.jsx(t.code,{children:`light`}),` or `,f.jsx(t.code,{children:`dark`}),` for only one of them. A page that says nothing is light.`]}),f.jsxs(t.p,{children:[`The library writes its colours with the CSS function `,f.jsx(t.code,{children:`light-dark()`}),`, so they need Chrome or Edge 123, Firefox 120
or Safari 17.5, all from May 2024 or earlier.`]}),f.jsx(`h2`,{children:`Nothing chosen`}),f.jsx(`div`,{className:`page__lead`,children:f.jsx(t.p,{children:`That works too. The components then have the Fallback look: the greys of the Ink theme and the
shapes of Crisp, light or dark like the page.`})}),f.jsx(`div`,{className:`guide__next`,children:f.jsxs(t.p,{children:[`Next: `,f.jsx(`a`,{href:`./?path=/docs/theming-which-colour-when--docs`,target:`_top`,children:`Which colour when`})]})})]})]})}function MDXContent(e={}){let{wrapper:t}={...a(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var f;function init_choose_a_look(){return(init_choose_a_look=e((()=>{f=t(),o(),i(),l()})))()}init_choose_a_look();export{MDXContent as default};