import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";var t,n,r,i,a,o;function init_snippets(){return(init_snippets=e((()=>{t=`[data-lv-theme='mine'] {
  /* the page, which your app colours */
  --lv-bg: light-dark(#fdf7fb, #171015);
  /* cards, lists, popups */
  --lv-surface: light-dark(#ffffff, #241a21);
  /* text, then quiet text */
  --lv-text: light-dark(#201020, #f6eef4);
  --lv-text-muted: light-dark(#5c4a5a, #bfaebb);
  /* thin lines */
  --lv-border: light-dark(#dccbd8, #47363f);
  /* outlines of fields and buttons */
  --lv-border-strong: light-dark(#8a6f84, #8d7787);
  /* links, what is chosen, the main button */
  --lv-accent: light-dark(#6e1e5a, #eaa0d3);
  /* on the accent */
  --lv-accent-contrast: light-dark(#ffffff, #2a0a24);
}`,n=`[data-lv-feel='mine'] {
  --lv-font: Georgia, serif; /* text */
  --lv-font-heading: Verdana, sans-serif; /* titles; unset, the same as text */
  --lv-radius: 0.75rem; /* fields, lists, and buttons unless --lv-radius-button is set */
  --lv-radius-card: 1.25rem;
  --lv-shadow: 0 6px 24px rgb(0 0 0 / 0.12);
}`,r=`.card-link {
  color: color-mix(
    in oklab,
    var(--lv-accent, light-dark(#32353c, #f5f5f5)),
    var(--lv-text, light-dark(#1d1f24, #f5f5f5)) calc((100% - var(--lv-surface-opacity, 100%)) * 2.5)
  );
}`,i=`:root,
[data-lv-feel] {
  font-family: var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
}
h1,
h2,
h3 {
  font-family: var(--lv-font-heading, var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif));
}`,a=`@use '@laurent67100/ng-components/tokens';

:host {
  display: grid;
  gap: tokens.read(space-md);
  padding: tokens.read(card-padding);
  font-family: tokens.read(font);
  font-size: tokens.read(font-size-md);
  color: tokens.read(text);
  border: 1px solid tokens.read(border);
  border-radius: tokens.read(radius-card);
  box-shadow: tokens.read(shadow);
  /* The background of a card, see-through in Glass. */
  @include tokens.surface;
}
h3 {
  margin: 0;
  font-family: tokens.read(font-heading);
  font-size: tokens.read(font-size-xl);
  font-weight: tokens.read(font-weight-heading);
}
p {
  margin: 0;
  font-size: tokens.read(font-size-sm);
  /* A quiet or coloured text on that background. Plain text needs only \`read\`. */
  color: tokens.read-on-surface(text-muted);
}
a {
  color: tokens.read-on-surface(accent);
}
a:hover {
  color: tokens.read(text);
}
@media (prefers-reduced-motion: no-preference) {
  a {
    transition: color tokens.read(duration-fast) tokens.read(ease);
  }
}`,o=`<script>
  try {
    const { theme, feel, scheme } = JSON.parse(localStorage.getItem('lv-theming')) ?? {};
    const page = document.documentElement;
    if (theme) page.setAttribute('data-lv-theme', theme);
    if (feel) page.setAttribute('data-lv-feel', feel);
    if (scheme) page.style.colorScheme = scheme === 'auto' ? 'light dark' : scheme;
  } catch {}
<\/script>`})))()}export{t as a,n as i,o as n,i as o,a as r,init_snippets as s,r as t};