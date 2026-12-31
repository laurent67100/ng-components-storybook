import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as n}from"./emotion-CB12DGdc.js";import{E as r,k as i,n as a,t as o}from"./preview-CdbOqF7X.js";import{A as s,An as c,In as l,J as u,K as d,M as f,Wt as p,Y as m,en as h,et as g,j as _,rt as v}from"./angular-platform-_brtoaXa.js";import{n as y,t as b}from"./anchored-popup.directive-BJzm4E6d.js";import{n as x,t as S}from"./input.component-D4vsnIjE.js";var C;function init__virtual_angular_jit_style_inline_926856b4f625c2a6(){return(init__virtual_angular_jit_style_inline_926856b4f625c2a6=e((()=>{C=`
    .frame {
      font-family: var(--lv-font, 'Schibsted Grotesk', system-ui, sans-serif);
      color: var(--lv-text, light-dark(#1d1f24, #f5f5f5));
    }
    .outside {
      margin: 0 0 1rem;
    }
    /* Scrolls beside the control, with a bar that follows the look. */
    .area--scrolls {
      inline-size: fit-content;
      block-size: 14rem;
      overflow: auto;
      scrollbar-color: var(--lv-text-muted, light-dark(#5a5c62, #b0b2b8)) transparent;
    }
    .box--low,
    .box--bottom {
      position: fixed;
      inset-block-end: 0.5rem;
    }
    /* Room below for a row or two, not for the whole list. */
    .box--low {
      inset-block-end: 5rem;
    }
    /* Against the end edge, where a wider popup has no room to its start. */
    .box--end {
      position: fixed;
      inset-inline-end: 0.75rem;
    }
    .spacer {
      block-size: 40rem;
    }
    .list {
      box-sizing: border-box;
      inline-size: 100%;
      max-block-size: 10rem;
      overflow: auto;
      scrollbar-color: var(--lv-text-muted, light-dark(#5a5c62, #b0b2b8)) transparent;
      margin: 0;
      padding: 0.25rem;
      list-style: none;
      background: var(--lv-surface, light-dark(#ffffff, #232529));
      border: 1px solid var(--lv-border, light-dark(#d4d5d8, #44474e));
      border-radius: var(--lv-radius, 0.375rem);
    }
    .list button {
      inline-size: 100%;
      padding: 0.4rem 0.6rem;
      font: inherit;
      color: inherit;
      text-align: start;
      white-space: nowrap;
      background: none;
      border: 0;
    }
  `})))()}async function openPopup(e){let{control:t,pane:n}=parts(e);await T.click(t),await E(()=>w(n()).toBeVisible())}var w,T,E,D,O,k,A,parts,settle,j,M,N,P,F,I,L,R,z,B,V,H,U;function init_anchored_popup_directive_stories(){return(init_anchored_popup_directive_stories=e((()=>{n(),l(),init__virtual_angular_jit_style_inline_926856b4f625c2a6(),s(),r(),o(),x(),y(),t(),{expect:w,userEvent:T,waitFor:E,within:D}=__STORYBOOK_MODULE_TEST__,O=[`Apple`,`Banana`,`Cherry`,`Dragon fruit`,`Elderberry`,`Fig`,`Grape`,`Kiwi`],k=class AnchoredPopupStory{open=f(!1);width=_(`16rem`);place=_(`top`);dir=_(`ltr`);late=_(!1);scrolls=_(!1);fruits=h(O);picked=h(``);constructor(){p(e=>{if(!this.late()||!this.open())return;d(()=>this.fruits.set(O.slice(0,1)));let t=setTimeout(()=>this.fruits.set(O),300);e(()=>clearTimeout(t))})}pick(e){this.picked.set(e),this.open.set(!1)}static ctorParameters=()=>[];static propDecorators={open:[{type:g,args:[{isSignal:!0,alias:`open`,required:!1}]},{type:v,args:[`openChange`]}],width:[{type:g,args:[{isSignal:!0,alias:`width`,required:!1}]}],place:[{type:g,args:[{isSignal:!0,alias:`place`,required:!1}]}],dir:[{type:g,args:[{isSignal:!0,alias:`dir`,required:!1}]}],late:[{type:g,args:[{isSignal:!0,alias:`late`,required:!1}]}],scrolls:[{type:g,args:[{isSignal:!0,alias:`scrolls`,required:!1}]}]}},k=c([m({selector:`lv-anchored-popup-story`,changeDetection:u.OnPush,imports:[b,S],template:`
    <div class="frame" [attr.dir]="dir()">
      <p class="outside">Outside the popup</p>
      <div class="area" data-testid="area" [class.area--scrolls]="scrolls()">
        <div
          #box
          data-testid="origin"
          [class]="'box box--' + place()"
          [style.inline-size]="width()"
        >
          <input lvInput aria-label="Fruit" [value]="picked()" (click)="open.set(!open())" />
        </div>
        <ng-template [lvAnchoredPopup]="box" [(lvAnchoredPopupOpen)]="open">
          <ul class="list" aria-label="Fruits">
            @for (fruit of fruits(); track fruit) {
              <li>
                <button type="button" tabindex="-1" (click)="pick(fruit)">{{ fruit }}</button>
              </li>
            }
          </ul>
        </ng-template>
        @if (scrolls()) {
          <div class="spacer"></div>
        }
      </div>
    </div>
  `,styles:[C]})],k),A=a.meta({title:`Forms/Internal/Anchored popup`,tags:[`internal`,`!manifest`],parameters:{docs:{source:{code:`<div #origin class="box">
  <input lvInput aria-label="Fruit" (click)="open.set(!open())" />
</div>
<ng-template [lvAnchoredPopup]="origin" [(lvAnchoredPopupOpen)]="open">
  <ul aria-label="Fruits">…</ul>
</ng-template>`,language:`html`}}},decorators:[i({imports:[k]})],args:{open:!1,width:`16rem`,place:`top`,dir:`ltr`,late:!1,scrolls:!1},argTypes:{place:{control:`inline-radio`,options:[`top`,`low`,`bottom`,`end`]},dir:{control:`inline-radio`,options:[`ltr`,`rtl`]}},render:e=>({props:e,template:`<lv-anchored-popup-story [(open)]="open" [width]="width" [place]="place" [dir]="dir" [late]="late" [scrolls]="scrolls" />`})}),parts=e=>{let t=D(e);return{canvas:t,control:t.getByRole(`textbox`,{name:`Fruit`}),origin:t.getByTestId(`origin`),popover:()=>e.querySelector(`[popover]`),pane:()=>e.querySelector(`.lv-anchored-popup`)}},settle=()=>new Promise(e=>setTimeout(e,100)),j=A.story({play:async({canvasElement:e})=>{let{popover:t}=parts(e);await w(t()).toBeNull()}}),M=A.story({play:async({canvasElement:e})=>{let{control:t,origin:n,popover:r,pane:i}=parts(e);await openPopup(e),await w(r()?.matches(`:popover-open`)).toBe(!0),await w(n.nextElementSibling).toBe(r()),await w(t).toHaveFocus(),await E(()=>{let[e,t]=[n.getBoundingClientRect(),i().getBoundingClientRect()];w(t.top).toBeGreaterThanOrEqual(e.bottom),w(Math.abs(t.left-e.left)).toBeLessThan(1),w(Math.abs(t.width-e.width)).toBeLessThan(1)})}}),N=A.story({args:{width:`5rem`},play:async({canvasElement:e})=>{let{origin:t,pane:n}=parts(e);await openPopup(e),await E(()=>w(n().getBoundingClientRect().width).toBeGreaterThan(t.getBoundingClientRect().width+1))}}),P=A.story({args:{place:`bottom`},play:async({canvasElement:e})=>{let{origin:t,pane:n}=parts(e);await openPopup(e),await E(()=>w(n().getBoundingClientRect().bottom).toBeLessThanOrEqual(t.getBoundingClientRect().top))}}),F=A.story({args:{dir:`rtl`,width:`5rem`},play:async({canvasElement:e})=>{let{origin:t,pane:n}=parts(e);await openPopup(e),await E(()=>{let[e,r]=[t.getBoundingClientRect(),n().getBoundingClientRect()];w(Math.abs(r.right-e.right)).toBeLessThan(1)})}}),I=A.story({args:{place:`end`,width:`5rem`},play:async({canvasElement:e})=>{let{origin:t,pane:n}=parts(e);await openPopup(e),await E(()=>{let[e,r]=[t.getBoundingClientRect(),n().getBoundingClientRect()];w(r.width).toBeGreaterThan(e.width+1),w(Math.abs(r.right-e.right)).toBeLessThan(1),w(r.top).toBeGreaterThanOrEqual(e.bottom)})}}),L=A.story({play:async({canvasElement:e})=>{let{canvas:t,control:n,popover:r}=parts(e);await openPopup(e),await T.click(t.getByRole(`button`,{name:`Cherry`})),await w(n).toHaveFocus(),await w(n).toHaveValue(`Cherry`),await E(()=>w(r()).toBeNull())}}),R=A.story({play:async({canvasElement:e})=>{let{control:t,popover:n}=parts(e);await openPopup(e),await T.keyboard(`{Escape}`),await E(()=>w(n()).toBeNull()),await w(t).toHaveFocus()}}),z=A.story({play:async({canvasElement:e})=>{let{canvas:t,control:n,popover:r}=parts(e);await openPopup(e),await T.click(n),await E(()=>w(r()).toBeNull()),await T.click(n),await E(()=>w(r()).not.toBeNull()),await T.click(t.getByText(`Outside the popup`)),await E(()=>w(r()).toBeNull())}}),B=A.story({args:{scrolls:!0},play:async({canvasElement:e})=>{let{canvas:t,popover:n}=parts(e);await openPopup(e);let r=t.getByRole(`list`,{name:`Fruits`});r.scrollTop=40,await E(()=>w(r.scrollTop).toBeGreaterThan(0)),await settle(),await w(n()).not.toBeNull(),e.ownerDocument.dispatchEvent(new Event(`scroll`)),await settle(),await w(n()).not.toBeNull(),t.getByTestId(`area`).scrollTop=8,await E(()=>w(n()).toBeNull())}}),V=A.story({args:{width:`5rem`},play:async({canvasElement:e})=>{let{control:t,popover:n}=parts(e);await openPopup(e),await T.type(t,`A query longer than the control is wide`,{skipClick:!0}),t.scrollLeft=t.scrollWidth,await E(()=>w(t.scrollLeft).toBeGreaterThan(0)),await settle(),await w(n()).not.toBeNull()}}),H=A.story({args:{place:`low`,late:!0},play:async({canvasElement:e})=>{let{origin:t,pane:n,popover:r}=parts(e);await openPopup(e);let i=r();await w(n().getBoundingClientRect().top).toBeGreaterThanOrEqual(t.getBoundingClientRect().bottom),await E(()=>w(n().getBoundingClientRect().bottom).toBeLessThanOrEqual(t.getBoundingClientRect().top)),await w(r()).toBe(i)}}),U=[`Closed`,`Open`,`WiderThanItsOrigin`,`FlipsAbove`,`RightToLeft`,`StaysInView`,`FocusStaysOnTheControl`,`ClosesOnEscape`,`ClosesOnOutsideClick`,`ClosesOnScroll`,`StaysOpenWhileTyping`,`FlipsWhenItsContentGrows`],j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const { popover } = parts(canvasElement);
    await expect(popover()).toBeNull();
  },
})`,...j.input.parameters?.docs?.source},description:{story:`Closed, the popup leaves nothing in the DOM.`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const { control, origin, popover, pane } = parts(canvasElement);
    await openPopup(canvasElement);

    await expect(popover()?.matches(':popover-open')).toBe(true);
    await expect(origin.nextElementSibling).toBe(popover());
    await expect(control).toHaveFocus();
    await waitFor(() => {
      const [box, panel] = [origin.getBoundingClientRect(), pane()!.getBoundingClientRect()];
      expect(panel.top).toBeGreaterThanOrEqual(box.bottom);
      expect(Math.abs(panel.left - box.left)).toBeLessThan(1);
      expect(Math.abs(panel.width - box.width)).toBeLessThan(1);
    });
  },
})`,...M.input.parameters?.docs?.source},description:{story:`Open: in the top layer (a native popover), placed right after its origin in the DOM, below
it, lined up with its start and as wide as it.`,...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { width: '5rem' },
  play: async ({ canvasElement }) => {
    const { origin, pane } = parts(canvasElement);
    await openPopup(canvasElement);
    await waitFor(() =>
      expect(pane()!.getBoundingClientRect().width).toBeGreaterThan(
        origin.getBoundingClientRect().width + 1,
      ),
    );
  },
})`,...N.input.parameters?.docs?.source},description:{story:`Its content can make it wider than its origin, never narrower.`,...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { place: 'bottom' },
  play: async ({ canvasElement }) => {
    const { origin, pane } = parts(canvasElement);
    await openPopup(canvasElement);
    await waitFor(() =>
      expect(pane()!.getBoundingClientRect().bottom).toBeLessThanOrEqual(
        origin.getBoundingClientRect().top,
      ),
    );
  },
})`,...P.input.parameters?.docs?.source},description:{story:`With no room below its origin, it opens above.`,...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { dir: 'rtl', width: '5rem' },
  play: async ({ canvasElement }) => {
    const { origin, pane } = parts(canvasElement);
    await openPopup(canvasElement);
    await waitFor(() => {
      const [box, panel] = [origin.getBoundingClientRect(), pane()!.getBoundingClientRect()];
      expect(Math.abs(panel.right - box.right)).toBeLessThan(1);
    });
  },
})`,...F.input.parameters?.docs?.source},description:{story:`Right to left, it lines up with its origin's right edge.`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { place: 'end', width: '5rem' },
  play: async ({ canvasElement }) => {
    const { origin, pane } = parts(canvasElement);
    await openPopup(canvasElement);
    await waitFor(() => {
      const [box, panel] = [origin.getBoundingClientRect(), pane()!.getBoundingClientRect()];
      expect(panel.width).toBeGreaterThan(box.width + 1);
      expect(Math.abs(panel.right - box.right)).toBeLessThan(1);
      expect(panel.top).toBeGreaterThanOrEqual(box.bottom);
    });
  },
})`,...I.input.parameters?.docs?.source},description:{story:`Wider than an origin at the end edge, it lines up with its origin's end and stays in view.`,...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const { canvas, control, popover } = parts(canvasElement);
    await openPopup(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Cherry' }));
    await expect(control).toHaveFocus();
    await expect(control).toHaveValue('Cherry');
    await waitFor(() => expect(popover()).toBeNull());
  },
})`,...L.input.parameters?.docs?.source},description:{story:`A click in the popup keeps focus on the control.`,...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const { control, popover } = parts(canvasElement);
    await openPopup(canvasElement);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(popover()).toBeNull());
    await expect(control).toHaveFocus();
  },
})`,...R.input.parameters?.docs?.source},description:{story:`Escape closes it, and focus stays on the control.`,...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const { canvas, control, popover } = parts(canvasElement);
    await openPopup(canvasElement);
    // The control toggles the popup on click: closing it is its own doing, not an outside click.
    await userEvent.click(control);
    await waitFor(() => expect(popover()).toBeNull());
    await userEvent.click(control);
    await waitFor(() => expect(popover()).not.toBeNull());

    await userEvent.click(canvas.getByText('Outside the popup'));
    await waitFor(() => expect(popover()).toBeNull());
  },
})`,...z.input.parameters?.docs?.source},description:{story:`A click outside the popup and its origin closes it; a click on its origin is the origin's.`,...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { scrolls: true },
  play: async ({ canvasElement }) => {
    const { canvas, popover } = parts(canvasElement);
    await openPopup(canvasElement);

    const list = canvas.getByRole('list', { name: 'Fruits' });
    list.scrollTop = 40;
    await waitFor(() => expect(list.scrollTop).toBeGreaterThan(0));
    await settle();
    await expect(popover()).not.toBeNull();

    // The event of a scroll from before the opening, which comes a frame late, closes nothing.
    canvasElement.ownerDocument.dispatchEvent(new Event('scroll'));
    await settle();
    await expect(popover()).not.toBeNull();

    canvas.getByTestId('area').scrollTop = 8;
    await waitFor(() => expect(popover()).toBeNull());
  },
})`,...B.input.parameters?.docs?.source},description:{story:`Scrolling inside the popup or its origin keeps it open; scrolling around its origin closes it.`,...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { width: '5rem' },
  play: async ({ canvasElement }) => {
    const { control, popover } = parts(canvasElement);
    await openPopup(canvasElement);
    // No click first: the control's click would toggle the popup closed.
    await userEvent.type(control, 'A query longer than the control is wide', { skipClick: true });
    control.scrollLeft = control.scrollWidth;
    await waitFor(() => expect(control.scrollLeft).toBeGreaterThan(0));
    await settle();
    await expect(popover()).not.toBeNull();
  },
})`,...V.input.parameters?.docs?.source},description:{story:`An input scrolls itself as its text outgrows it: typing keeps the popup open.`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { place: 'low', late: true },
  play: async ({ canvasElement }) => {
    const { origin, pane, popover } = parts(canvasElement);
    await openPopup(canvasElement);
    const opened = popover();
    await expect(pane()!.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      origin.getBoundingClientRect().bottom,
    );
    await waitFor(() =>
      expect(pane()!.getBoundingClientRect().bottom).toBeLessThanOrEqual(
        origin.getBoundingClientRect().top,
      ),
    );
    // The same popup, placed again: not a new one built for the new content.
    await expect(popover()).toBe(opened);
  },
})`,...H.input.parameters?.docs?.source},description:{story:`Content that arrives after opening is placed again, in the same popup: one row fits below the origin, the whole
list doesn't, so it flips above once the list arrives.`,...H.input.parameters?.docs?.description}}}})))()}init_anchored_popup_directive_stories();export{j as Closed,R as ClosesOnEscape,z as ClosesOnOutsideClick,B as ClosesOnScroll,P as FlipsAbove,H as FlipsWhenItsContentGrows,L as FocusStaysOnTheControl,M as Open,F as RightToLeft,I as StaysInView,V as StaysOpenWhileTyping,N as WiderThanItsOrigin,U as __namedExportsOrder,A as default};