import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{s as t}from"./chunk-242VQQM5-Di44yLka.js";import{c as n,l as r,u as i}from"./blocks-DRtURWNq.js";import{i as a,r as o}from"./react-BAJuVmwN.js";import"./page-DAmx7CQV.js";import"./guide-C9jF5Hn8.js";import{n as s,t as c}from"./keep-at-anchor-fhMJKyk4.js";import{i as l,n as u,t as d}from"./colours.stories-C6-Wib5x.js";function _createMdxContent(e){let t={a:`a`,code:`code`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(n,{title:`Theming/Which colour when`}),`
`,f.jsx(c,{}),`
`,f.jsxs(`div`,{className:`page guide sb-unstyled`,children:[f.jsx(`h1`,{children:`Ask what it means, not which colour you like.`}),f.jsx(`div`,{className:`page__lead`,children:f.jsxs(t.p,{children:[`Every colour here has a job. Pick the job, and the theme brings the colour: the same page works in
all twelve. Try some with `,f.jsx(t.strong,{children:`Theme`}),` in the toolbar.`]})}),f.jsx(r,{of:u}),f.jsx(`h2`,{children:`In code`}),f.jsx(`div`,{className:`page__lead`,children:`Most components already use the right colour. A Tag takes it as its tone.`}),f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-html`,children:`<lv-tag tone="highlight">New</lv-tag>
<lv-tag tone="success">Paid</lv-tag>
<lv-tag tone="warning">Due soon</lv-tag>
<lv-tag>Album</lv-tag>

<button lvButton type="button" variant="danger">Delete the album</button>
`})}),f.jsx(t.p,{children:`In your own styles, read the Token, a CSS custom property whose name says the job, and give it a fallback:`}),f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-css`,children:`.price-drop {
  color: var(--lv-success, light-dark(#14633a, #7fdca4));
}
`})}),f.jsxs(t.p,{children:[f.jsx(t.strong,{children:`Always give that second value.`}),` A theme sets only some of the Tokens: none of the twelve sets
`,f.jsx(t.code,{children:`--lv-success`}),`, for one. The others have their defaults inside the components, where your own styles can't
read them. `,f.jsx(t.a,{href:`?path=/docs/theming-every-token--docs#colours`,children:`Every Token`}),` lists the defaults to copy.`]}),f.jsx(t.p,{children:`Success, warning, danger and info have four Tokens each. For success:`}),f.jsxs(t.ul,{children:[`
`,f.jsxs(t.li,{children:[f.jsx(t.code,{children:`--lv-success`}),`: text, icons and borders.`]}),`
`,f.jsxs(t.li,{children:[f.jsx(t.code,{children:`--lv-success-soft`}),`: a pale background, with `,f.jsx(t.code,{children:`--lv-success`}),` as its text.`]}),`
`,f.jsxs(t.li,{children:[f.jsx(t.code,{children:`--lv-success-fill`}),`: a solid background.`]}),`
`,f.jsxs(t.li,{children:[f.jsx(t.code,{children:`--lv-success-fill-contrast`}),`: the text on that solid background.`]}),`
`]}),f.jsxs(`h2`,{id:`accent-fill`,children:[f.jsx(t.code,{children:`accent`}),` or `,f.jsxs(`span`,{className:`guide__together`,children:[f.jsx(t.code,{children:`accent-fill`}),`?`]})]}),f.jsx(`div`,{className:`page__lead`,children:f.jsxs(t.p,{children:[`Nearly always `,f.jsx(t.code,{children:`accent`}),`. You can ignore `,f.jsx(t.code,{children:`accent-fill`}),` unless your brand colour is bright. Amber's
is, and shows why there are two.`]})}),f.jsx(r,{of:d}),f.jsx(t.p,{children:`A button carries its own label, so its orange can be bright, with dark text on it. A link is the text
itself, so it needs a shade dark enough to read, and an orange that dark looks brown. One colour can't do both.`}),f.jsxs(t.p,{children:[`The minimum for text is 4.5:1. Amber's link is darker than a white card needs, because the accent is also text on
its own pale background, `,f.jsx(t.code,{children:`accent-soft`}),`, where it has about 5:1.`]}),f.jsxs(t.ul,{children:[`
`,f.jsxs(t.li,{children:[f.jsxs(t.strong,{children:[`Leave `,f.jsx(t.code,{children:`accent-fill`}),` out`]}),` when your accent is readable as a link. The main button is then the accent
too. Six of the twelve themes do this.`]}),`
`,f.jsxs(t.li,{children:[f.jsxs(t.strong,{children:[`Set it, with `,f.jsx(t.code,{children:`accent-fill-contrast`}),`,`]}),` when your brand colour is too pale for text. Take a darker shade of
it as the accent, even if it no longer looks like your brand.`]}),`
`]}),f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-css`,children:`[data-lv-theme='mine'] {
  --lv-accent: light-dark(#8f5200, #f5ae3d); /* links, ticked boxes */
  --lv-accent-contrast: light-dark(#ffffff, #1f0104);
  --lv-accent-fill: #ea940c; /* the main button only */
  --lv-accent-fill-contrast: #1f0104; /* its label */
}
`})}),f.jsx(t.p,{children:`The samples above are on a light page. On a dark one, the bright orange is easy to read, so Amber's dark
accent is a bright orange as well.`}),f.jsx(`div`,{className:`guide__next`,children:f.jsxs(t.p,{children:[`Next: `,f.jsx(`a`,{href:`./?path=/docs/theming-make-your-own--docs`,target:`_top`,children:`Make your own`})]})})]})]})}function MDXContent(e={}){let{wrapper:t}={...a(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var f;function init_which_colour_when(){return(init_which_colour_when=e((()=>{f=t(),o(),i(),s(),l()})))()}init_which_colour_when();export{MDXContent as default};