import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,k as i,n as a,t as o}from"./preview-CdbOqF7X.js";import{i as s,n as c,r as l,t as u}from"./tag.component-7rTkhRwd.js";import{i as d,r as f}from"./photo-loader-C7tFd2Up.js";import{n as p,t as m}from"./page-feel-2nyWl15-.js";var h,g,_,v,y,b,x,S,C,w;function init_card_component_stories(){return(init_card_component_stories=e((()=>{n(),r(),m(),f(),o(),c(),s(),t(),{expect:h}=__STORYBOOK_MODULE_TEST__,g=a.type().meta({title:`Display/Card`,component:l,tags:[`autodocs`],decorators:[i({imports:[u]})],parameters:{example:{}},args:{padded:!0,interactive:!1,header:!0,footer:!0,title:`North ridge`,body:`A half-day walk with views over three valleys.`},argTypes:{padded:{control:`boolean`},interactive:{control:`boolean`},header:{control:`boolean`,table:{category:`Content`}},footer:{control:`boolean`,table:{category:`Content`}},title:{control:`text`,if:{arg:`header`},table:{category:`Content`}},body:{control:`text`,table:{category:`Content`}}},render:e=>({props:e,template:`
      <lv-card class="card" [padded]="padded" [interactive]="interactive">
        @if (header) {
          <h3 card-header>{{ title }}</h3>
        }
        <p class="body">{{ body }}</p>
        @if (footer) {
          <div card-footer class="tags">
            <lv-tag tone="accent">Hiking</lv-tag>
            <lv-tag>4 hours</lv-tag>
          </div>
        }
      </lv-card>
    `,styles:[`
        .card {
          max-width: 22rem;
        }
        .body {
          margin: 0;
          line-height: 1.5;
        }
        .tags {
          display: flex;
          gap: 0.5rem;
          margin-top: 1rem;
        }
      `]})}),_=g.story({play:async({canvas:e})=>{let[t,n,r]=[`North ridge`,/half-day walk/,`Hiking`].map(t=>e.getByText(t).getBoundingClientRect());await h(t.bottom).toBeLessThanOrEqual(n.top),await h(n.bottom).toBeLessThanOrEqual(r.top)}}),v=g.story({args:{footer:!1}}),y=g.story({args:{header:!1}}),b=g.story({args:{header:!1,footer:!1}}),x=g.story({args:{interactive:!0}}),S=g.story({args:{padded:!1},parameters:{controls:{include:[`padded`,`interactive`,`title`,`body`]},example:{values:{photo:`summit.jpg`}}},render:e=>({props:{...e,photo:d(`summit`)},template:`
      <lv-card class="card" [padded]="padded" [interactive]="interactive">
        <img
          card-header
          [src]="photo"
          alt="Snowy peaks above a pine forest"
          class="photo"
        />
        <div class="text">
          <h3 class="title">{{ title }}</h3>
          <p class="body">{{ body }}</p>
        </div>
      </lv-card>
    `,styles:[`
        .card {
          max-width: 22rem;
        }
        .photo {
          display: block;
          width: 100%;
        }
        .text {
          padding: 1rem 1.25rem 1.25rem;
        }
        .title {
          margin: 0 0 0.5rem;
          font-size: 1.125rem;
        }
        .body {
          margin: 0;
          line-height: 1.5;
        }
      `]}),play:async({canvas:e})=>{let{borderStartStartRadius:t,borderEndEndRadius:n}=getComputedStyle(e.getByRole(`img`)),{cardCorner:r,outline:i,cardFrame:a}=p(),o=`${Number(Math.max(0,r-i-a).toFixed(1))}px`;await h([t,n]).toEqual([o,`0px`])}}),C=g.story({args:{title:`North ridge from the village, over the pass and back along the river`,body:`The path leaves the village behind the old mill and climbs through beech woods for an hour. Above the trees it follows a dry stone wall, then crosses two streams that can run high after rain. The hut at the pass is open from June to September, and the last water is at the second stream. From there the ridge is easy to follow in clear weather, with three short steps to climb by hand.`}}),w=[`HeaderAndFooter`,`HeaderOnly`,`FooterOnly`,`BodyOnly`,`Interactive`,`Unpadded`,`LongContent`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const [title, body, tag] = ['North ridge', /half-day walk/, 'Hiking'].map((text) =>
      canvas.getByText(text).getBoundingClientRect(),
    );
    await expect(title.bottom).toBeLessThanOrEqual(body.top);
    await expect(body.bottom).toBeLessThanOrEqual(tag.top);
  },
})`,..._.input.parameters?.docs?.source},description:{story:"A header, a body and a footer: `card-header` and `card-footer` mark the elements to place.",..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({ args: { footer: false } })`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({ args: { header: false } })`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({ args: { header: false, footer: false } })`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({ args: { interactive: true } })`,...x.input.parameters?.docs?.source},description:{story:`Point at the card: it gets a ring in the accent colour.`,...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { padded: false },
  parameters: {
    controls: { include: ['padded', 'interactive', 'title', 'body'] },
    example: { values: { photo: 'summit.jpg' } },
  },
  render: (args) => ({
    props: { ...args, photo: photoUrl('summit') },
    template: \`
      <lv-card class="card" [padded]="padded" [interactive]="interactive">
        <img
          card-header
          [src]="photo"
          alt="Snowy peaks above a pine forest"
          class="photo"
        />
        <div class="text">
          <h3 class="title">{{ title }}</h3>
          <p class="body">{{ body }}</p>
        </div>
      </lv-card>
    \`,
    styles: [
      \`
        .card {
          max-width: 22rem;
        }
        .photo {
          display: block;
          width: 100%;
        }
        .text {
          padding: 1rem 1.25rem 1.25rem;
        }
        .title {
          margin: 0 0 0.5rem;
          font-size: 1.125rem;
        }
        .body {
          margin: 0;
          line-height: 1.5;
        }
      \`,
    ],
  }),
  play: async ({ canvas }) => {
    const { borderStartStartRadius, borderEndEndRadius } = getComputedStyle(
      canvas.getByRole('img'),
    );
    // The card's corners, less its border and its frame. Square ones stay square.
    const { cardCorner, outline, cardFrame } = pageFeel();
    const corner = \`\${Number(Math.max(0, cardCorner - outline - cardFrame).toFixed(1))}px\`;
    await expect([borderStartStartRadius, borderEndEndRadius]).toEqual([corner, '0px']);
  },
})`,...S.input.parameters?.docs?.source},description:{story:"Without padding, a picture reaches the card's edges and the text brings its own padding. Marked\n`card-header` or `card-footer`, the picture takes the card's rounded corners there. The card\ndoesn't clip what it holds, so the focus ring of a link that fills it stays whole.",...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title: 'North ridge from the village, over the pass and back along the river',
    body: 'The path leaves the village behind the old mill and climbs through beech woods for an hour. Above the trees it follows a dry stone wall, then crosses two streams that can run high after rain. The hut at the pass is open from June to September, and the last water is at the second stream. From there the ridge is easy to follow in clear weather, with three short steps to climb by hand.',
  },
})`,...C.input.parameters?.docs?.source}}}})))()}init_card_component_stories();export{b as BodyOnly,y as FooterOnly,_ as HeaderAndFooter,v as HeaderOnly,x as Interactive,C as LongContent,S as Unpadded,w as __namedExportsOrder};