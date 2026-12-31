import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{D as n,E as r}from"./emotion-CB12DGdc.js";import{E as i,k as a,n as o,t as s}from"./preview-CdbOqF7X.js";import{A as c,An as l,In as u,J as d,Y as f}from"./angular-platform-_brtoaXa.js";var p;function init_room_card(){return(init_room_card=e((()=>{p=`:host{gap:var(--lv-space-md,.5rem);padding:var(--lv-card-padding,var(--lv-space-xxl,1.5rem));font-family:var(--lv-font,"Schibsted Grotesk", system-ui, sans-serif);font-size:var(--lv-font-size-md,1rem);color:var(--lv-text,light-dark(#1d1f24,#f5f5f5));border:1px solid var(--lv-border,light-dark(#d4d5d8,#44474e));border-radius:var(--lv-radius-card,.75rem);box-shadow:var(--lv-shadow,0 0 transparent);background:var(--lv-surface,light-dark(#fff,#232529));display:grid}@supports ((-webkit-backdrop-filter:blur(1px)) or (backdrop-filter:blur(1px))){:host{background:color-mix(in srgb, var(--lv-surface,light-dark(#fff,#232529)) var(--lv-surface-opacity,100%), transparent);-webkit-backdrop-filter:var(--lv-surface-blur,none);backdrop-filter:var(--lv-surface-blur,none)}@media (prefers-reduced-transparency:reduce),(forced-colors:active){:host{background:var(--lv-surface,light-dark(#fff,#232529));-webkit-backdrop-filter:none;backdrop-filter:none}}}h3{font-family:var(--lv-font-heading,var(--lv-font,"Schibsted Grotesk", system-ui, sans-serif));font-size:var(--lv-font-size-xl,1.5rem);font-weight:var(--lv-font-weight-heading,700);margin:0}p{font-size:var(--lv-font-size-sm,.875rem);color:color-mix(in oklab, var(--lv-text-muted,light-dark(#5a5c62,#b0b2b8)), var(--lv-text,light-dark(#1d1f24,#f5f5f5)) calc((100% - var(--lv-surface-opacity,100%)) * 2.5));margin:0}a{color:color-mix(in oklab, var(--lv-accent,light-dark(#32353c,#f5f5f5)), var(--lv-text,light-dark(#1d1f24,#f5f5f5)) calc((100% - var(--lv-surface-opacity,100%)) * 2.5))}a:hover{color:var(--lv-text,light-dark(#1d1f24,#f5f5f5))}@media (prefers-reduced-motion:no-preference){a{transition:color var(--lv-duration-fast,.12s) var(--lv-ease,ease)}}`})))()}var m=t({InTwoFeels:()=>v,__namedExportsOrder:()=>y}),h,g,_,v,y;function init_component_stories(){return(init_component_stories=e((()=>{r(),u(),init_room_card(),c(),i(),s(),n(),{expect:h}=__STORYBOOK_MODULE_TEST__,g=class RoomCard{},g=l([f({selector:`lv-guide-room-card`,changeDetection:d.OnPush,template:`
    <h3>Garden room</h3>
    <p>On the ground floor, for two</p>
    <a href="#" (click)="$event.preventDefault()">See the room</a>
  `,styles:[p]})],g),_=o.meta({title:`Internal/Guide, build your own component`,tags:[`internal`,`!manifest`],parameters:{docs:{description:{component:`The live part of the guide's page "Build your own component": left out of the public menu.`}},controls:{disable:!0}},decorators:[a({imports:[g]})]}),v=_.story({render:()=>({template:`
      <div class="grid">
        <lv-guide-room-card data-lv-feel="crisp" />
        <lv-guide-room-card data-lv-feel="soft" />
      </div>
    `,styles:[`.grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
        gap: 1rem;
      }`]}),play:async({canvasElement:e})=>{let[t,n]=[...e.querySelectorAll(`lv-guide-room-card`)].map(e=>getComputedStyle(e));await h(t.padding).toBe(`24px`),await h(t.rowGap).toBe(`8px`),await h(n.padding).toBe(`25.6px`),await h(n.fontFamily).toMatch(/Nunito/)}}),y=[`InTwoFeels`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => ({
    template: \`
      <div class="grid">
        <lv-guide-room-card data-lv-feel="crisp" />
        <lv-guide-room-card data-lv-feel="soft" />
      </div>
    \`,
    styles: [
      \`.grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
        gap: 1rem;
      }\`,
    ],
  }),
  play: async ({ canvasElement }) => {
    const [crisp, soft] = [...canvasElement.querySelectorAll('lv-guide-room-card')].map((card) =>
      getComputedStyle(card),
    );
    await expect(crisp.padding).toBe('24px');
    await expect(crisp.rowGap).toBe('8px');
    await expect(soft.padding).toBe('25.6px');
    await expect(soft.fontFamily).toMatch(/Nunito/);
  },
})`,...v.input.parameters?.docs?.source}}}})))()}export{m as n,init_component_stories as r,v as t};