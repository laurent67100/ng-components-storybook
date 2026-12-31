import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{s as t}from"./chunk-242VQQM5-Di44yLka.js";import{c as n,u as r}from"./blocks-DRtURWNq.js";import{i,r as a}from"./react-BAJuVmwN.js";import"./page-DAmx7CQV.js";import"./guide-C9jF5Hn8.js";import{n as o,t as s}from"./keep-at-anchor-fhMJKyk4.js";function _createMdxContent(e){let t={a:`a`,code:`code`,p:`p`,pre:`pre`,strong:`strong`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(n,{title:`Get started`}),`
`,c.jsx(s,{}),`
`,c.jsxs(`div`,{className:`page guide sb-unstyled`,children:[c.jsx(`h1`,{children:`Get started`}),c.jsx(`div`,{className:`page__lead`,children:c.jsx(t.p,{children:`Install the package, choose a look, and give PhotoCard an image loader.`})}),c.jsx(`h2`,{children:`What is released`}),c.jsxs(t.p,{children:[`The latest release is 0.4.0, on GitHub Packages. It is the first one with the form controls, the themes and the
feels, and the first one named `,c.jsx(t.code,{children:`@laurent67100/ng-components`}),`: up to 0.3, the package was `,c.jsx(t.code,{children:`@laurent67100/ui`}),`. If
your app uses that one, the changelog in the new package starts with the steps to follow.`]}),c.jsx(t.p,{children:`This Storybook follows the code in development, so it can be ahead of the release.`}),c.jsx(t.p,{children:`The code repository and the package are private for now: you can try everything here, but installing
the package takes an account that has been given access to it.`}),c.jsx(`h2`,{children:`Install`}),c.jsxs(t.p,{children:[`With access, create a GitHub personal access token (classic) with the `,c.jsx(t.code,{children:`read:packages`}),` scope. Log in to
GitHub Packages once, with your GitHub user name and that token as the password:`]}),c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm login --scope=@laurent67100 --auth-type=legacy --registry=https://npm.pkg.github.com
`})}),c.jsx(t.p,{children:`Then install the package in your app, on Angular 22.3 or later:`}),c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm install @laurent67100/ng-components
`})}),c.jsx(t.p,{children:`Import what you use:`}),c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { Component } from '@angular/core';
import { Button } from '@laurent67100/ng-components';

@Component({
  selector: 'app-save',
  imports: [Button],
  template: \`<button lvButton type="button">Save</button>\`,
})
export class Save {}
`})}),c.jsxs(t.p,{children:[`Dialogs are in `,c.jsx(t.code,{children:`@laurent67100/ng-components/overlays`}),`. Only the form controls, in
`,c.jsx(t.code,{children:`@laurent67100/ng-components/forms`}),`, need three more packages. Install them if you use
that entry point:`]}),c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm install @angular/cdk @angular/aria rxjs
`})}),c.jsx(`h2`,{children:`Choose a look`}),c.jsxs(t.p,{children:[`With nothing to set up, the components have the `,c.jsx(t.strong,{children:`Fallback look`}),`: dark grey on white, or the reverse on
a page that says it is dark. To give them another one, choose a `,c.jsx(t.strong,{children:`theme`}),` for the colours and a `,c.jsx(t.strong,{children:`feel`}),`
for the shapes. Import the files of those you want in your app's global stylesheet:`]}),c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`@import '@laurent67100/ng-components/styles/themes/slate.css';
@import '@laurent67100/ng-components/styles/feels/soft.css';
`})}),c.jsx(t.p,{children:`Then name them on the page:`}),c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<html data-lv-theme="slate" data-lv-feel="soft"></html>
`})}),c.jsx(t.p,{children:`The components never colour the page itself. Say whether it is light or dark, and give it the theme's
background and text:`}),c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`:root {
  color-scheme: light dark; /* follows the user's own preference; or \`light\`, or \`dark\` */
  background: var(--lv-bg, light-dark(#ffffff, #17181b));
  color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
}
`})}),c.jsxs(t.p,{children:[`The theming guide has the rest: `,c.jsx(t.a,{href:`?path=/docs/theming-choose-a-look--docs`,children:`Choose a look`}),` shows the twelve
themes and every feel, and `,c.jsx(t.a,{href:`?path=/docs/theming-make-your-own--docs`,children:`Make your own`}),` has templates to
copy.`]}),c.jsxs(t.p,{children:[`The one stylesheet of version 0.3, the package's `,c.jsx(t.code,{children:`styles/theme.css`}),`, still works, but it is deprecated: themes
replace it, and it goes away in 1.0.0. Don't load it together with a theme or a feel named on `,c.jsx(t.code,{children:`<html>`}),`: its
colours and its font would win.`]}),c.jsx(`h2`,{id:`fonts`,children:`Fonts`}),c.jsx(t.p,{children:`The library ships no font and loads none. Until your app does, the components use the system's font. The
font they ask for by default is Schibsted Grotesk, the one in these stories. To load it from your own site,
install it:`}),c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm install @fontsource/schibsted-grotesk
`})}),c.jsx(t.p,{children:`Then import the three weights that the components use, in your app's global stylesheet:`}),c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`@import '@fontsource/schibsted-grotesk/400.css';
@import '@fontsource/schibsted-grotesk/600.css';
@import '@fontsource/schibsted-grotesk/700.css';
`})}),c.jsxs(t.p,{children:[`The Soft and Plush feels ask for Nunito (`,c.jsx(t.code,{children:`@fontsource/nunito`}),`) and Glass for Figtree (`,c.jsx(t.code,{children:`@fontsource/figtree`}),`), with
the same three weights. Bold asks for two fonts: Barlow (`,c.jsx(t.code,{children:`@fontsource/barlow`}),`) in 400 and 700 for its text, and Barlow
Condensed (`,c.jsx(t.code,{children:`@fontsource/barlow-condensed`}),`) in 800 for its titles. So does Editorial: Hanken Grotesk
(`,c.jsx(t.code,{children:`@fontsource/hanken-grotesk`}),`) in 400 and 600, and Playfair Display (`,c.jsx(t.code,{children:`@fontsource/playfair-display`}),`) in 700. Lumen asks for one, Google Sans Flex
(`,c.jsx(t.code,{children:`@fontsource/google-sans-flex`}),`), in 400 and 500.`]}),c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`To use a font of your own`}),`, load it, then name it in `,c.jsx(t.code,{children:`--lv-font`}),`:`]}),c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`:root {
  --lv-font: 'Your font', system-ui, sans-serif;
}
`})}),c.jsxs(t.p,{children:[`That is enough when the feel is named on `,c.jsx(t.code,{children:`<html>`}),`, or when none is. A part of the page that names a feel
of its own takes that feel's font, so set yours there too:`]}),c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-css`,children:`:root,
[data-lv-feel] {
  --lv-font: 'Your font', system-ui, sans-serif;
}
`})}),c.jsx(`h2`,{children:`Show photos with PhotoCard`}),c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PhotoCard`}),` never builds an image address itself. It passes its `,c.jsx(t.code,{children:`src`}),` and the width it needs to the
image loader your app provides, so `,c.jsx(t.code,{children:`src`}),` can be whatever your image server understands, such as a
photo's id. See it in the `,c.jsx(t.a,{href:`?path=/docs/display-photo-card--docs`,children:`Photo card stories`}),`.`]}),c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { ApplicationConfig } from '@angular/core';
import { IMAGE_LOADER, type ImageLoaderConfig } from '@angular/common';

export const appConfig: ApplicationConfig = {
  providers: [
    {
      provide: IMAGE_LOADER,
      useValue: ({ src, width }: ImageLoaderConfig) =>
        \`https://images.example.com/\${src}?width=\${width ?? 1200}\`,
    },
  ],
};
`})}),c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<lv-photo-card src="sunrise" alt="Sunrise over a lake" caption="Sunrise" />
`})}),c.jsx(`div`,{className:`guide__next`,children:c.jsxs(t.p,{children:[`Next: `,c.jsx(`a`,{href:`./?path=/docs/theming-choose-a-look--docs`,target:`_top`,children:`Choose a look`})]})})]})]})}function MDXContent(e={}){let{wrapper:t}={...i(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(_createMdxContent,{...e})}):_createMdxContent(e)}var c;function init_get_started(){return(init_get_started=e((()=>{c=t(),a(),r(),o()})))()}init_get_started();export{MDXContent as default};