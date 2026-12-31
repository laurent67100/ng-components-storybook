import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,T as i,k as a,n as o,p as s,t as c,w as l,y as u}from"./preview-CdbOqF7X.js";import{n as d,t as f}from"./photo-grid.component-CQcJfHl-.js";var p,m,names,h,g,_,v,y,b;function init_photo_grid_tokens_stories(){return(init_photo_grid_tokens_stories=e((()=>{n(),r(),c(),u(),l(),d(),t(),{expect:p}=__STORYBOOK_MODULE_TEST__,m=o.meta({title:`Internal/Photo grid Tokens`,tags:[`internal`,`!manifest`],parameters:{docs:{description:{component:"The grid's Tokens and their old names, against `theme.css` and each feel: only a browser resolves\none `var()` inside another. Left out of the public menu."}},controls:{disable:!0}},decorators:[a({imports:[f]})]}),names=(e,t,n)=>`--lv-${e}-gap: ${t}; --lv-${e}-min: ${n};`,h=names(`grid`,`initial`,`initial`),g=names(`grid`,`40px`,`400px`),_=names(`photo-grid`,`40px`,`400px`),v=_+names(`grid`,`8px`,`100px`),y=m.story({render:()=>({styles:[`.frame { width: 1000px; }`],template:`
      <div class="frame">
        <lv-photo-grid><div></div></lv-photo-grid>
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`lv-photo-grid`),n=t.parentElement,r=document.head.appendChild(document.createElement(`style`)),a=document.head.appendChild(document.createElement(`style`));r.textContent=i;let layout=()=>{let e=getComputedStyle(t);return[e.columnGap,e.gridTemplateColumns.split(` `).length]},o=[`16px`,4],c=[`40px`,2],l={":root":e=>a.textContent=`:root { ${e} }`,"around the grid":e=>n.style.cssText=e,"on the grid":e=>t.style.cssText=e};try{for(let e of Object.keys(s)){n.dataset.lvFeel=e;for(let[t,n]of Object.entries(l)){let r=`${e}, ${t}`;await p(layout(),`${r}: theme.css alone`).toEqual(o),n(h),await p(layout(),`${r}: no name set`).toEqual(o),n(g),await p(layout(),`${r}: old names`).toEqual(c),n(_),await p(layout(),`${r}: new names`).toEqual(c),n(v),await p(layout(),`${r}: both`).toEqual(c),n(``)}l[`:root`](_),l[`on the grid`](names(`grid`,`8px`,`100px`)),await p(layout(),`${e}: old name nearer the grid`).toEqual(c),l[`:root`](``),l[`on the grid`](``)}}finally{r.remove(),a.remove(),delete n.dataset.lvFeel}}}),b=[`OldAndNewNames`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => ({
    styles: ['.frame { width: 1000px; }'],
    template: \`
      <div class="frame">
        <lv-photo-grid><div></div></lv-photo-grid>
      </div>
    \`,
  }),
  play: async ({ canvasElement }) => {
    const grid = canvasElement.querySelector<HTMLElement>('lv-photo-grid')!;
    const wrapper = grid.parentElement!;
    const theme = document.head.appendChild(document.createElement('style'));
    const app = document.head.appendChild(document.createElement('style'));
    theme.textContent = themeCss;
    /** The gap between columns, and how many there are. */
    const layout = () => {
      const style = getComputedStyle(grid);
      return [style.columnGap, style.gridTemplateColumns.split(' ').length];
    };
    // 1000px hold 4 columns of 220px with 1rem between them, and 2 of 400px with 40px.
    const usual = ['16px', 4];
    const set = ['40px', 2];
    const places: Record<string, (css: string) => void> = {
      ':root': (css) => (app.textContent = \`:root { \${css} }\`),
      'around the grid': (css) => (wrapper.style.cssText = css),
      'on the grid': (css) => (grid.style.cssText = css),
    };
    try {
      for (const feel of Object.keys(FEELS)) {
        wrapper.dataset['lvFeel'] = feel;
        for (const [place, write] of Object.entries(places)) {
          const at = \`\${feel}, \${place}\`;
          await expect(layout(), \`\${at}: theme.css alone\`).toEqual(usual);
          write(UNSET);
          await expect(layout(), \`\${at}: no name set\`).toEqual(usual);
          write(OLD);
          await expect(layout(), \`\${at}: old names\`).toEqual(set);
          write(NEW);
          await expect(layout(), \`\${at}: new names\`).toEqual(set);
          write(BOTH);
          await expect(layout(), \`\${at}: both\`).toEqual(set);
          write('');
        }
        // The new name wins even where the old one is set nearer to the grid.
        places[':root'](NEW);
        places['on the grid'](names('grid', '8px', '100px'));
        await expect(layout(), \`\${feel}: old name nearer the grid\`).toEqual(set);
        places[':root']('');
        places['on the grid']('');
      }
    } finally {
      theme.remove();
      app.remove();
      delete wrapper.dataset['lvFeel'];
    }
  },
})`,...y.input.parameters?.docs?.source}}}})))()}init_photo_grid_tokens_stories();export{y as OldAndNewNames,b as __namedExportsOrder};