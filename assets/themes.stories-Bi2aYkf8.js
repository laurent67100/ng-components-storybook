import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{E as t,_ as n,g as r,k as i,n as a,t as o,v as s,y as c}from"./preview-CdbOqF7X.js";import{n as l,t as u}from"./look-sample-yzFqX6Br.js";var d,f,p;function init_themes_stories(){return(init_themes_stories=e((()=>{t(),l(),o(),c(),d=a.meta({title:`Theming/Themes`,decorators:[i({imports:[u]})],parameters:{docs:{description:{component:`Every named theme, in light and in dark. Each sample is a part of the page that names its own
theme and scheme, so the toolbar's **Theme** and **Scheme** change nothing here:

\`\`\`html
<section data-lv-theme="teal" style="color-scheme: dark">…</section>
\`\`\``}},controls:{disable:!0},layout:`fullscreen`}}),f=d.story({render:()=>({props:{samples:r.flatMap(e=>n.map(t=>({name:e,scheme:t,heading:`${s[e].title}, ${t}`})))},template:`
      <div class="samples">
        @for (sample of samples; track sample.heading) {
          <lv-look-sample
            [attr.data-lv-theme]="sample.name"
            [style.color-scheme]="sample.scheme"
            [heading]="sample.heading"
          />
        }
      </div>
    `,styles:[`
        .samples {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
        }
      `]})}),p=[`Themes`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => ({
    props: {
      samples: NAMED_THEMES.flatMap((name) =>
        SCHEME_NAMES.map((scheme) => ({
          name,
          scheme,
          heading: \`\${THEMES[name].title}, \${scheme}\`,
        })),
      ),
    },
    template: \`
      <div class="samples">
        @for (sample of samples; track sample.heading) {
          <lv-look-sample
            [attr.data-lv-theme]="sample.name"
            [style.color-scheme]="sample.scheme"
            [heading]="sample.heading"
          />
        }
      </div>
    \`,
    styles: [
      \`
        .samples {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
        }
      \`,
    ],
  }),
})`,...f.input.parameters?.docs?.source}}}})))()}init_themes_stories();export{f as Themes,p as __namedExportsOrder};