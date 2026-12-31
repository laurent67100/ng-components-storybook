import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{D as t,E as ee}from"./emotion-CB12DGdc.js";import{D as te,E as ne,k as re,n as ie,t as n}from"./preview-CdbOqF7X.js";import{A as ae,An as r,In as oe,J as i,Y as a,en as o,et as s,j as c}from"./angular-platform-_brtoaXa.js";import{a as se,t as l,u,v as d,x as f}from"./signals-UPs_Z6AZ.js";import{a as p,n as ce,o as le,t as m}from"./form-field.component-2SF8gEf3.js";import{n as ue,t as h}from"./focus-on-invalid.directive-Dbo41Apb.js";import{n as g,t as _}from"./input.component-D4vsnIjE.js";import{i as v,n as y,r as b,t as x}from"./select.component-C2WRLjB4.js";import{a as S,i as de,l as et,n as tt,o as nt,r as C,s as rt,t as w}from"./fr-B4aEdY8O.js";import{n as it,t as T}from"./button.component-BhO_D_7z.js";import{o as at,t as ot}from"./story-form-DD4vZpIz.js";var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,press,H,U,W,G,K,q,J,Y,X,Z,Q,$;function init_dialog_component_stories(){return(init_dialog_component_stories=e((()=>{ee(),oe(),ae(),se(),ne(),n(),at(),ue(),ce(),g(),le(),v(),y(),it(),w(),rt(),nt(),de(),t(),{expect:E,userEvent:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A=`
    <button lvButton type="button" (click)="editing.set(true)">Edit album</button>
    @if (editing()) {
      <lv-dialog
        [title]="title()"
        [size]="size()"
        [closeable]="closeable() && !album().submitting()"
        (closed)="editing.set(false)"
      >
        <form class="album" [lvFocusOnInvalid]="album" (submit)="save($event)">
          <lv-form-field>
            <lv-label>Name</lv-label>
            <input lvInput [formField]="album.name" />
          </lv-form-field>
          <lv-form-field>
            <lv-label>Who can see it</lv-label>
            <lv-select [formField]="album.visibility">
              <lv-option value="me" label="Only me" />
              <lv-option value="family" label="Family" />
              <lv-option value="all" label="Everyone" />
            </lv-select>
          </lv-form-field>
          <lv-dialog-actions>
            <button
              lvButton
              variant="secondary"
              type="button"
              [disabled]="album().submitting()"
              (click)="editing.set(false)"
            >
              Cancel
            </button>
            <button lvButton type="submit" [loading]="album().submitting()">Save</button>
          </lv-dialog-actions>
        </form>
      </lv-dialog>
    }
  `,j=`
    .album {
      display: grid;
      gap: 1rem;
    }
  `,M=class EditAlbumStory{title=c(`Edit album`);size=c(`md`);closeable=c(!0);editing=o(!1);album=d(o({name:`Summer 2026`,visibility:`family`}),e=>{u(e.name)});save(e){e.preventDefault(),f(this.album,async()=>{await new Promise(e=>setTimeout(e,1e3)),this.editing.set(!1)})}static propDecorators={title:[{type:s,args:[{isSignal:!0,alias:`title`,required:!1}]}],size:[{type:s,args:[{isSignal:!0,alias:`size`,required:!1}]}],closeable:[{type:s,args:[{isSignal:!0,alias:`closeable`,required:!1}]}]}},M=r([a({selector:`lv-edit-album-story`,changeDetection:i.OnPush,imports:[T,l,S,C,h,m,_,p,b,x],template:A,styles:j})],M),N=`
  protected readonly editing = signal(false);
  protected readonly album = form(signal({ name: 'Summer 2026', visibility: 'family' }), (path) => {
    required(path.name);
  });

  protected save(event: Event): void {
    event.preventDefault();
    void submit(this.album, async () => {
      // Send the form's value to your server here.
      this.editing.set(false);
    });
  }
`,P=`
    <button lvButton type="button" (click)="open.set(true)">Show album</button>
    @if (open()) {
      <lv-dialog title="Summer 2026" size="sm" (closed)="open.set(false)">
        <p>24 photos, shared with your family.</p>
        <lv-dialog-actions>
          <button lvButton variant="danger" type="button" (click)="asking.set(true)">Remove</button>
        </lv-dialog-actions>
      </lv-dialog>
    }
    @if (asking()) {
      <lv-dialog title="Remove this album?" size="sm" (closed)="asking.set(false)">
        <p>Its photos stay in your library.</p>
        <lv-dialog-actions>
          <button lvButton variant="secondary" type="button" (click)="asking.set(false)">
            Cancel
          </button>
          <button lvButton variant="danger" type="button" (click)="remove()">Remove album</button>
        </lv-dialog-actions>
      </lv-dialog>
    }
  `,F=`
  protected readonly open = signal(false);
  protected readonly asking = signal(false);

  protected remove(): void {
    this.asking.set(false);
    this.open.set(false);
  }
`,I=class RemoveAlbumStory{open=o(!1);asking=o(!1);remove(){this.asking.set(!1),this.open.set(!1)}},I=r([a({selector:`lv-remove-album-story`,changeDetection:i.OnPush,imports:[T,S,C],template:P})],I),L=`
    <button lvButton type="button" (click)="planning.set(true)">Plan a trip</button>
    @if (planning()) {
      <lv-dialog title="Plan a trip" (closed)="planning.set(false)">
        <form class="trip" [lvFocusOnInvalid]="trip" (submit)="save($event)">
          <lv-form-field>
            <lv-label>Name</lv-label>
            <input lvInput [formField]="trip.name" />
          </lv-form-field>
          <lv-form-field>
            <lv-label>From</lv-label>
            <input lvInput [formField]="trip.from" />
          </lv-form-field>
          <lv-form-field>
            <lv-label>To</lv-label>
            <input lvInput [formField]="trip.to" />
          </lv-form-field>
          <lv-form-field>
            <lv-label>How you travel</lv-label>
            <lv-select [formField]="trip.by">
              <lv-option value="train" label="By train" />
              <lv-option value="car" label="By car" />
              <lv-option value="bike" label="By bike" />
            </lv-select>
          </lv-form-field>
          <lv-form-field>
            <lv-label>Who comes along</lv-label>
            <input lvInput [formField]="trip.people" />
          </lv-form-field>
          <lv-form-field>
            <lv-label>Where you stay</lv-label>
            <input lvInput [formField]="trip.stay" />
          </lv-form-field>
          <lv-form-field>
            <lv-label>What to bring</lv-label>
            <input lvInput [formField]="trip.bring" />
          </lv-form-field>
          <lv-dialog-actions>
            <button lvButton variant="secondary" type="button" (click)="planning.set(false)">
              Cancel
            </button>
            <button lvButton type="submit">Save</button>
          </lv-dialog-actions>
        </form>
      </lv-dialog>
    }
  `,R=`
    .trip {
      display: grid;
      gap: 1rem;
    }
  `,z=`
  protected readonly planning = signal(false);
  protected readonly trip = form(
    signal({ name: '', from: '', to: '', by: 'train', people: '', stay: '', bring: '' }),
    (path) => {
      required(path.name);
      required(path.to);
    },
  );

  protected save(event: Event): void {
    event.preventDefault();
    void submit(this.trip, async () => this.planning.set(false));
  }
`,B=class PlanTripStory{planning=o(!1);trip=d(o({name:``,from:``,to:``,by:`train`,people:``,stay:``,bring:``}),e=>{u(e.name),u(e.to)});save(e){e.preventDefault(),f(this.trip,async()=>this.planning.set(!1))}},B=r([a({selector:`lv-plan-trip-story`,changeDetection:i.OnPush,imports:[T,l,S,C,h,m,_,p,b,x],template:L,styles:R})],B),V=ie.type().meta({title:`Overlays/Dialog`,component:S,subcomponents:{LvDialogActions:C},tags:[`autodocs`],decorators:[re({imports:[M,B,I]})],parameters:{example:{template:A,styles:j,members:N}},args:{title:`Edit album`,size:`md`,closeable:!0},argTypes:{title:{control:`text`},size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]},closeable:{control:`boolean`}},render:e=>({props:e,template:`<lv-edit-album-story [title]="title" [size]="size" [closeable]="closeable" />`})}),press=(e,t)=>D.click(k(e).getByRole(`button`,{name:t})),H=V.story({play:async({canvasElement:e})=>{await press(e,`Edit album`);let t=k(e).getByRole(`dialog`,{name:`Edit album`});await E(k(t).getByRole(`textbox`,{name:`Name`})).toHaveFocus()}}),U=V.story({play:async({canvasElement:e})=>{await press(e,`Edit album`);let t=k(e).getByRole(`textbox`,{name:`Name`});await D.clear(t),await press(e,`Save`),await O(()=>E(t).toHaveFocus()),await E(t).toHaveAccessibleDescription(ot)}}),W=V.story({parameters:{example:{template:L,styles:R,members:z}},render:()=>({template:`<lv-plan-trip-story />`}),play:async({canvasElement:e})=>{await press(e,`Plan a trip`);let t=k(e).getByRole(`dialog`,{name:`Plan a trip`});await E(t.scrollHeight).toBeLessThanOrEqual(t.clientHeight)}}),G=V.story({args:{size:`lg`},play:async({canvasElement:e})=>{await press(e,`Edit album`);let{offsetWidth:t}=k(e).getByRole(`dialog`);await E(t).toBeGreaterThan(Math.min(512,innerWidth*.8))}}),K=V.story({globals:{viewport:{value:`mobile1`,isRotated:!1}},play:async({canvasElement:e})=>{await press(e,`Edit album`);let t=k(e).getByRole(`dialog`,{name:`Edit album`});await O(()=>E(t.getBoundingClientRect().height).toBe(innerHeight)),await E(t.getBoundingClientRect().width).toBe(innerWidth)}}),q=V.story({globals:{viewport:{value:`mobile1`,isRotated:!1}},parameters:{example:{template:P,members:F}},render:()=>({template:`<lv-remove-album-story />`}),play:async({canvasElement:e})=>{await press(e,`Show album`);let t=k(e).getByRole(`dialog`,{name:`Summer 2026`});await E(t.offsetHeight).toBeLessThan(innerHeight)}}),J=V.story({args:{closeable:!1},play:async({canvasElement:e})=>{await press(e,`Edit album`);let t=k(e).getByRole(`button`,{name:`Close`});await E(t).toHaveAttribute(`aria-disabled`,`true`),await D.click(t),await O(()=>E(k(e).getByRole(`dialog`)).toBeVisible())}}),Y=V.story({parameters:{example:{template:P,members:F}},render:()=>({template:`<lv-remove-album-story />`}),play:async({canvasElement:e})=>{await press(e,`Show album`),await E(k(e).getByRole(`button`,{name:`Close`})).toHaveFocus()}}),X=V.story({parameters:{example:{template:P,members:F}},render:()=>({template:`<lv-remove-album-story />`}),play:async({canvasElement:e})=>{await press(e,`Show album`),await press(e,`Remove`);let t=k(e).getByRole(`dialog`,{name:`Remove this album?`});await E(k(t).getByRole(`button`,{name:`Close`})).toHaveFocus()}}),Z=V.story({args:{title:`Edit the album of our summer by the sea, with the photos of everyone who came along and a-very-long-word-without-a-break`},play:async({canvasElement:e})=>{await press(e,`Edit album`);let t=k(e).getByRole(`dialog`);await E(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}}),Q=V.story({decorators:[te({providers:[et(tt)]})],parameters:{example:{provider:`provideLvOverlayTexts(lvOverlaysFr)`}},play:async({canvasElement:e})=>{await press(e,`Edit album`);let t=k(e).getByRole(`button`,{name:`Fermer`});await O(()=>E(t).toBeVisible())}}),$=[`EditAlbum`,`InvalidField`,`LongForm`,`Wide`,`OnAPhone`,`MessageOnAPhone`,`NotCloseable`,`Message`,`TwoDialogs`,`LongTitle`,`FrenchTexts`],H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    await press(canvasElement, 'Edit album');
    const dialog = within(canvasElement).getByRole('dialog', { name: 'Edit album' });
    await expect(within(dialog).getByRole('textbox', { name: 'Name' })).toHaveFocus();
  },
})`,...H.input.parameters?.docs?.source},description:{story:`Opened by a button of the page. The first field has the focus.`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    await press(canvasElement, 'Edit album');
    const field = within(canvasElement).getByRole('textbox', { name: 'Name' });
    await userEvent.clear(field);
    await press(canvasElement, 'Save');
    await waitFor(() => expect(field).toHaveFocus());
    await expect(field).toHaveAccessibleDescription(REQUIRED_MESSAGE);
  },
})`,...U.input.parameters?.docs?.source},description:{story:`A failed submit moves the focus to the first invalid field, as on a page.`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    example: { template: TRIP_TEMPLATE, styles: TRIP_STYLES, members: TRIP_MEMBERS },
  },
  render: () => ({ template: \`<lv-plan-trip-story />\` }),
  play: async ({ canvasElement }) => {
    await press(canvasElement, 'Plan a trip');
    const dialog = within(canvasElement).getByRole('dialog', { name: 'Plan a trip' });
    await expect(dialog.scrollHeight).toBeLessThanOrEqual(dialog.clientHeight);
  },
})`,...W.input.parameters?.docs?.source},description:{story:`The title and the buttons stay in place while a long content scrolls.`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { size: 'lg' },
  play: async ({ canvasElement }) => {
    await press(canvasElement, 'Edit album');
    // In a window narrower than 48rem, all of its width but the margins.
    const { offsetWidth } = within(canvasElement).getByRole('dialog');
    await expect(offsetWidth).toBeGreaterThan(Math.min(32 * 16, innerWidth * 0.8));
  },
})`,...G.input.parameters?.docs?.source},description:{story:'The widest one, `size="lg"`.',...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvasElement }) => {
    await press(canvasElement, 'Edit album');
    const dialog = within(canvasElement).getByRole('dialog', { name: 'Edit album' });
    await waitFor(() => expect(dialog.getBoundingClientRect().height).toBe(innerHeight));
    await expect(dialog.getBoundingClientRect().width).toBe(innerWidth);
  },
})`,...K.input.parameters?.docs?.source},description:{story:`On a phone, a dialog fills the screen.`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  parameters: { example: { template: REMOVE_TEMPLATE, members: REMOVE_MEMBERS } },
  render: () => ({ template: \`<lv-remove-album-story />\` }),
  play: async ({ canvasElement }) => {
    await press(canvasElement, 'Show album');
    const dialog = within(canvasElement).getByRole('dialog', { name: 'Summer 2026' });
    await expect(dialog.offsetHeight).toBeLessThan(innerHeight);
  },
})`,...q.input.parameters?.docs?.source},description:{story:'On a phone, a message with `size="sm"` stays a small card.',...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { closeable: false },
  play: async ({ canvasElement }) => {
    await press(canvasElement, 'Edit album');
    const close = within(canvasElement).getByRole('button', { name: 'Close' });
    await expect(close).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(close);
    // Not yet in the first frame of its animation.
    await waitFor(() => expect(within(canvasElement).getByRole('dialog')).toBeVisible());
  },
})`,...J.input.parameters?.docs?.source},description:{story:"With `closeable` false, as while saving, Escape and the close button do nothing.",...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { example: { template: REMOVE_TEMPLATE, members: REMOVE_MEMBERS } },
  render: () => ({ template: \`<lv-remove-album-story />\` }),
  play: async ({ canvasElement }) => {
    await press(canvasElement, 'Show album');
    await expect(within(canvasElement).getByRole('button', { name: 'Close' })).toHaveFocus();
  },
})`,...Y.input.parameters?.docs?.source},description:{story:'A message, `size="sm"`. Without a field, the close button has the focus.',...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { example: { template: REMOVE_TEMPLATE, members: REMOVE_MEMBERS } },
  render: () => ({ template: \`<lv-remove-album-story />\` }),
  play: async ({ canvasElement }) => {
    await press(canvasElement, 'Show album');
    await press(canvasElement, 'Remove');
    const second = within(canvasElement).getByRole('dialog', { name: 'Remove this album?' });
    await expect(within(second).getByRole('button', { name: 'Close' })).toHaveFocus();
  },
})`,...X.input.parameters?.docs?.source},description:{story:`A dialog may open another one. Each gives the focus back to the button that opened it.`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    title:
      'Edit the album of our summer by the sea, with the photos of everyone who came along and a-very-long-word-without-a-break',
  },
  play: async ({ canvasElement }) => {
    await press(canvasElement, 'Edit album');
    const dialog = within(canvasElement).getByRole('dialog');
    await expect(dialog.scrollWidth).toBeLessThanOrEqual(dialog.clientWidth);
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`A long title wraps, never cut off.`,...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [applicationConfig({ providers: [provideLvOverlayTexts(lvOverlaysFr)] })],
  parameters: { example: { provider: 'provideLvOverlayTexts(lvOverlaysFr)' } },
  play: async ({ canvasElement }) => {
    await press(canvasElement, 'Edit album');
    const close = within(canvasElement).getByRole('button', { name: 'Fermer' });
    await waitFor(() => expect(close).toBeVisible());
  },
})`,...Q.input.parameters?.docs?.source},description:{story:"The French texts (`lvOverlaysFr`) given to `provideLvOverlayTexts`: they name the close button.",...Q.input.parameters?.docs?.description}}}})))()}init_dialog_component_stories();export{H as EditAlbum,Q as FrenchTexts,U as InvalidField,W as LongForm,Z as LongTitle,Y as Message,q as MessageOnAPhone,J as NotCloseable,K as OnAPhone,X as TwoDialogs,G as Wide,$ as __namedExportsOrder};