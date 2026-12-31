import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{s as t}from"./chunk-242VQQM5-Di44yLka.js";import{c as n,l as r,u as i}from"./blocks-DRtURWNq.js";import{i as a,r as o}from"./react-BAJuVmwN.js";import"./page-DAmx7CQV.js";import"./guide-C9jF5Hn8.js";import{n as s,t as c}from"./keep-at-anchor-fhMJKyk4.js";import{n as l,t as u}from"./code-block-BP8Eglro.js";import{a as d,i as f,o as p,s as m,t as h}from"./snippets-Co78xG1J.js";import{a as g,i as _,n as v,o as y,r as b,t as x}from"./own.stories-DnWk_DGu.js";function _createMdxContent(e){let t={a:`a`,code:`code`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return S.jsxs(S.Fragment,{children:[S.jsx(n,{title:`Theming/Make your own`}),`
`,S.jsx(c,{}),`
`,S.jsxs(`div`,{className:`page guide sb-unstyled`,children:[S.jsx(`h1`,{children:`Eight colours make a theme.`}),S.jsx(`div`,{className:`page__lead`,children:S.jsx(t.p,{children:`Copy this, change the colours and the name, and put it in your global stylesheet. Each colour is
written twice: first for light, then for dark.`})}),S.jsx(u,{code:d,language:`css`}),S.jsx(t.pre,{children:S.jsx(t.code,{className:`language-html`,children:`<html data-lv-theme="mine"></html>
`})}),S.jsx(t.p,{children:`This is that very code at work:`}),S.jsx(r,{of:g}),S.jsxs(t.p,{children:[`The other colours come from those eight. `,S.jsx(t.a,{href:`?path=/docs/theming-every-token--docs`,children:`Every Token`}),` shows how, and how to
replace one. Only success, warning, danger, info and what dims the page behind a dialog (`,S.jsx(t.code,{children:`--lv-backdrop`}),`) don't: they
are the same in every theme until you set them. A colour you leave out of the eight takes the Ink theme's value.`]}),S.jsx(`h2`,{children:`Check that people can read it`}),S.jsx(`div`,{className:`page__lead`,children:S.jsx(t.p,{children:`Test these pairs in light and in dark, with any contrast checker. The numbers are those of the
template above.`})}),S.jsx(r,{of:x}),S.jsxs(t.p,{children:[S.jsx(t.code,{children:`--lv-accent-soft`}),` is worked out by the browser from two other colours, so there is no value to type into a
checker. Put `,S.jsx(t.code,{children:`<lv-tag tone="accent">Test</lv-tag>`}),` on a page in your theme, and pick the colour of its background
from the screen, with the checker's eyedropper or your browser's developer tools.`]}),S.jsxs(t.p,{children:[`Success, warning, danger and info keep their colours whatever your backgrounds are. If your page or cards are
tinted, check `,S.jsx(t.code,{children:`--lv-success`}),`, `,S.jsx(t.code,{children:`--lv-warning`}),`, `,S.jsx(t.code,{children:`--lv-danger`}),` and `,S.jsx(t.code,{children:`--lv-info`}),` on them too: at least 4.5:1.`]}),S.jsxs(t.p,{children:[`If you set `,S.jsx(t.code,{children:`--lv-accent-fill`}),`, check its label, `,S.jsx(t.code,{children:`--lv-accent-fill-contrast`}),`, on it too: at least 4.5:1.`]}),S.jsx(`h2`,{children:`Change one thing only`}),S.jsx(`div`,{className:`page__lead`,children:S.jsx(t.p,{children:`You don't need a whole theme for that. Take a shipped one and set a single Token on the element
that names it.`})}),S.jsx(r,{of:b}),S.jsx(t.pre,{children:S.jsx(t.code,{className:`language-css`,children:`:root {
  --lv-accent: light-dark(#0b6b50, #7fdcb8);
}
`})}),S.jsxs(t.p,{children:[S.jsx(t.code,{children:`:root`}),` is enough for a theme named on `,S.jsx(t.code,{children:`<html>`}),`. Your rule wins, whatever the order of the files. If it is in a
cascade layer of your own, declare that layer after the library's, `,S.jsx(t.code,{children:`lv`}),`.`]}),S.jsxs(t.p,{children:[S.jsx(t.strong,{children:`Amber, Blush, Forest, Sage, Teal and Violet`}),` give the main button a colour of its own, so there `,S.jsx(t.code,{children:`--lv-accent`}),`
alone leaves that button as it was. Set `,S.jsx(t.code,{children:`--lv-accent-fill`}),` and its label's colour, `,S.jsx(t.code,{children:`--lv-accent-fill-contrast`}),`, too.`]}),S.jsx(t.p,{children:`If you import none of the library's themes and put one of your own inside another, set the same Tokens in
both. It is the library's files that stop a theme from taking colours from the one around it. The same goes for
feels and their shapes.`}),S.jsx(`h2`,{children:`Your own feel`}),S.jsx(`div`,{className:`page__lead`,children:S.jsx(t.p,{children:`It works the same way, with shapes. Set only what you want to change: the rest stays as in Crisp.`})}),S.jsx(u,{code:f,language:`css`}),S.jsx(r,{of:_}),S.jsxs(t.p,{children:[`The `,S.jsx(t.a,{href:`?path=/docs/theming-every-token--docs#shapes`,children:`table of shapes`}),` lists every Token a feel can set. For no shadow, leave
`,S.jsx(t.code,{children:`--lv-shadow`}),` and `,S.jsx(t.code,{children:`--lv-shadow-hover`}),` out or write `,S.jsx(t.code,{children:`0 0 transparent`}),`: `,S.jsx(t.code,{children:`none`}),` would also remove a card's depth and its
outline under the pointer.`]}),S.jsxs(t.p,{children:[S.jsx(t.code,{children:`--lv-depth`}),` makes buttons and cards look inflated and fields pressed in, as Plush does with `,S.jsx(t.code,{children:`1`}),`. It is a number without a
unit: `,S.jsx(t.code,{children:`0.5`}),` is half as deep. The lights and shades come from the theme's colours, so you set none, and text stays readable
at any depth.`]}),S.jsxs(t.p,{children:[S.jsx(t.code,{children:`--lv-outline-width`}),` and `,S.jsx(t.code,{children:`--lv-shadow-offset`}),` make thick outlines and a hard shadow, as Bold does with `,S.jsx(t.code,{children:`2`}),` and `,S.jsx(t.code,{children:`4`}),`. They are
numbers of pixels, without a unit. Outlines take the text's colour as they get thicker, all of it from `,S.jsx(t.code,{children:`2`}),` up. The
shadow has the text's colour too, or the accent for a card or a secondary button under the pointer.`]}),S.jsxs(t.p,{children:[S.jsx(t.code,{children:`--lv-card-rule-width`}),` puts a rule on top of cards, in place of their sides, as Editorial does with `,S.jsx(t.code,{children:`4`}),`: a number of pixels
too. `,S.jsx(t.code,{children:`--lv-field-underline`}),` is `,S.jsx(t.code,{children:`0`}),` for a field in a box and `,S.jsx(t.code,{children:`1`}),` for a light tint with only a line below, as in Editorial.`]}),S.jsxs(t.p,{children:[S.jsx(t.code,{children:`--lv-glow-strength`}),` puts soft light in a main button, a clickable card or a field under the pointer, as Lumen does with `,S.jsx(t.code,{children:`1`}),`.
`,S.jsx(t.code,{children:`--lv-glow-strength-rest`}),` says how much of it stays in cards and text areas at rest, and `,S.jsx(t.code,{children:`--lv-glow-hue-spread`}),` how far its hues turn
away from its colour, in degrees: `,S.jsx(t.code,{children:`0`}),` keeps to one hue. That colour is the theme's accent, or `,S.jsx(t.code,{children:`--lv-glow`}),` where a theme sets it. The light stays still
for people who ask for less motion. `,S.jsx(t.code,{children:`--lv-card-frame-width`}),` is a frame around cards, a number of pixels: `,S.jsx(t.code,{children:`11`}),` in Lumen.`]}),S.jsxs(t.p,{children:[`A plain secondary button has no light, nor has a danger one. To give a secondary button the light, end it with what it does,
marked `,S.jsx(t.code,{children:`button-action`}),`:`]}),S.jsx(t.pre,{children:S.jsx(t.code,{className:`language-html`,children:`<button lvButton variant="secondary" type="button">
  Let us choose for you <span button-action>Try it <span aria-hidden="true">→</span></span>
</button>
`})}),S.jsx(t.p,{children:`In every feel, that end gets a pill of its own under the pointer.`}),S.jsx(t.p,{children:`On a phone nothing shows a clickable card before someone taps it, so say so in the card, with words or an arrow.`}),S.jsx(t.p,{children:`Dots on the page go well with the light. They are your page's own, so the library sets none:`}),S.jsx(t.pre,{children:S.jsx(t.code,{className:`language-css`,children:`body {
  background: radial-gradient(
      color-mix(in srgb, var(--lv-text, light-dark(#1d1f24, #f5f5f5)) 14%, transparent) 1px,
      transparent 1.5px
    )
    0 0 / 22px 22px var(--lv-bg, light-dark(#ffffff, #17181b));
}
`})}),S.jsx(t.p,{children:`Put text on a card rather than straight on the dots.`}),S.jsxs(t.p,{children:[`A feel can also set the text sizes and the motion: `,S.jsx(t.code,{children:`--lv-font-size-xl`}),` changes the titles of cards and nothing else in the
library. Keep `,S.jsx(t.code,{children:`--lv-font-size-md`}),` at `,S.jsx(t.code,{children:`1rem`}),` or more: below 16px, iPhones zoom in when someone taps a text field.`]}),S.jsx(`h3`,{id:`fonts`,children:`Load its fonts`}),S.jsx(t.p,{children:`A feel only names its fonts. Your app loads them, or the next font in the list shows. For Nunito, which Soft
and Plush ask for:`}),S.jsxs(`div`,{className:`guide__pair`,children:[S.jsx(t.pre,{children:S.jsx(t.code,{className:`language-bash`,children:`npm install @fontsource/nunito
`})}),S.jsx(t.pre,{children:S.jsx(t.code,{className:`language-css`,children:`@import '@fontsource/nunito/400.css';
@import '@fontsource/nunito/600.css';
@import '@fontsource/nunito/700.css';
`})})]}),S.jsxs(t.p,{children:[`Crisp asks for Schibsted Grotesk (`,S.jsx(t.code,{children:`@fontsource/schibsted-grotesk`}),`) and Glass for Figtree (`,S.jsx(t.code,{children:`@fontsource/figtree`}),`). Bold
asks for two: Barlow (`,S.jsx(t.code,{children:`@fontsource/barlow`}),`) in 400 and 700, and Barlow Condensed (`,S.jsx(t.code,{children:`@fontsource/barlow-condensed`}),`) in
800. So does Editorial: Hanken Grotesk (`,S.jsx(t.code,{children:`@fontsource/hanken-grotesk`}),`) in 400 and 600, and Playfair Display
(`,S.jsx(t.code,{children:`@fontsource/playfair-display`}),`) in 700. Lumen asks for Google Sans Flex (`,S.jsx(t.code,{children:`@fontsource/google-sans-flex`}),`) in 400 and 500.
`,S.jsx(t.a,{href:`?path=/docs/get-started--docs#fonts`,children:`Get started`}),` says how to use a font of your own instead.`]}),S.jsx(t.p,{children:`To give your page's own text and titles the font of the feel, add this. Keep the fallbacks: Crisp sets no
font itself.`}),S.jsx(u,{code:p,language:`css`}),S.jsx(`h2`,{id:`glass`,children:`What to know about Glass`}),S.jsx(`div`,{className:`page__lead`,children:S.jsx(t.p,{children:`It is made for a page with a picture or a gradient. On a plain page its cards look solid.`})}),S.jsx(r,{of:v}),S.jsxs(t.ul,{children:[`
`,S.jsxs(t.li,{children:[S.jsx(t.strong,{children:`Put text on a card`}),`, never straight on the picture. A label or a hint has no background of its own.`]}),`
`,S.jsxs(t.li,{children:[S.jsx(t.strong,{children:`Your own coloured text on a card needs the mix below.`}),` The components do the same with theirs: the more
see-through the card, the more of the text colour goes in. Plain text needs nothing.`]}),`
`,S.jsxs(t.li,{children:[S.jsx(t.strong,{children:`Stay at 80% or more.`}),` `,S.jsx(t.code,{children:`--lv-surface-opacity`}),` says how solid a card is. The contrast of every shipped theme is
tested from 80% up; below that, some are too hard to read.`]}),`
`,S.jsxs(t.li,{children:[S.jsx(t.strong,{children:`It turns solid when it should`}),`: in forced colours (Windows' high contrast), in a browser that can't blur, and
for people who ask their system for less transparency. Only Chrome, Edge and others built on Chromium pass that
last wish on: in Firefox and Safari, Glass stays see-through. A see-through feel of your own does the same.`]}),`
`,S.jsxs(t.li,{children:[S.jsx(t.strong,{children:`Load Figtree yourself`}),`, as for any feel's font.`]}),`
`,S.jsxs(t.li,{children:[S.jsxs(t.strong,{children:[`Mind `,S.jsx(t.code,{children:`position: fixed`}),`.`]}),` Inside a Glass card, it is placed from the card, not from the window. The
library's own popups are not affected.`]}),`
`]}),S.jsx(u,{code:h,language:`css`}),S.jsx(t.pre,{children:S.jsx(t.code,{className:`language-html`,children:`<lv-card>
  <a class="card-link" href="/rooms">See the rooms</a>
</lv-card>
`})}),S.jsxs(`div`,{className:`guide__next`,children:[S.jsxs(t.p,{children:[`Next:`,` `]}),S.jsx(`a`,{href:`./?path=/docs/theming-build-your-own-component--docs`,target:`_top`,children:S.jsx(t.p,{children:`Build your own component`})})]})]})]})}function MDXContent(e={}){let{wrapper:t}={...a(),...e.components};return t?S.jsx(t,{...e,children:S.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var S;function init_make_your_own(){return(init_make_your_own=e((()=>{S=t(),o(),i(),s(),l(),y(),m()})))()}init_make_your_own();export{MDXContent as default};