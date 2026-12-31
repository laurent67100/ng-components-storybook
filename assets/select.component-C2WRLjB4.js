import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{A as t,An as n,C as r,E as i,I as a,In as o,J as s,K as c,L as l,M as ee,P as te,S as ne,Wt as re,Y as u,Yt as d,Z as f,b as p,en as m,et as h,ft as g,j as _,rt as v,w as y,x as b,z as x}from"./angular-platform-_brtoaXa.js";import{c as ie,n as ae,s as oe,t as se}from"./anchored-popup.directive-BJzm4E6d.js";import{_ as S,a as C,c as w,d as T,f as E,g as D,h as O,i as k,l as A,m as j,n as M,o as N,p as P,r as F,s as I,t as ce,u as L,v as R,y as z}from"./picker-C804PuM8.js";import{g as B,i as V,m as H,p as U,r as W,v as G,y as le}from"./date-types-CsDJBoXm.js";import{_ as ue,g as de}from"./form-field.component-2SF8gEf3.js";var K;function init_vite_plugin_angular_raw_L2hvbWUvbGF1cmVudC8uY2FjaGUvc3Rvcnlib29rLXB1Ymxpc2gvcHJvamVjdHMvdWkvZm9ybXMvc3JjL3NlbGVjdC9vcHRpb24uY29tcG9uZW50Lmh0bWw(){return(init_vite_plugin_angular_raw_L2hvbWUvbGF1cmVudC8uY2FjaGUvc3Rvcnlib29rLXB1Ymxpc2gvcHJvamVjdHMvdWkvZm9ybXMvc3JjL3NlbGVjdC9vcHRpb24uY29tcG9uZW50Lmh0bWw=e((()=>{K=`<!-- Empty: the select draws the row of each option. -->
`})))()}var q,J;function init_option_component(){return(init_option_component=e((()=>{o(),init_vite_plugin_angular_raw_L2hvbWUvbGF1cmVudC8uY2FjaGUvc3Rvcnlib29rLXB1Ymxpc2gvcHJvamVjdHMvdWkvZm9ybXMvc3JjL3NlbGVjdC9vcHRpb24uY29tcG9uZW50Lmh0bWw(),t(),q=0,J=class LvOption{value=_.required();label=_.required();disabled=_(!1,{transform:y});id=`lv-option-${q++}`;static propDecorators={value:[{type:h,args:[{isSignal:!0,alias:`value`,required:!0}]}],label:[{type:h,args:[{isSignal:!0,alias:`label`,required:!0}]}],disabled:[{type:h,args:[{isSignal:!0,alias:`disabled`,required:!1}]}]}},J=n([u({selector:`lv-option`,changeDetection:s.OnPush,template:K})],J)})))()}var Y;function init_vite_plugin_angular_raw_L2hvbWUvbGF1cmVudC8uY2FjaGUvc3Rvcnlib29rLXB1Ymxpc2gvcHJvamVjdHMvdWkvZm9ybXMvc3JjL3NlbGVjdC9zZWxlY3QuY29tcG9uZW50Lmh0bWw(){return(init_vite_plugin_angular_raw_L2hvbWUvbGF1cmVudC8uY2FjaGUvc3Rvcnlib29rLXB1Ymxpc2gvcHJvamVjdHMvdWkvZm9ybXMvc3JjL3NlbGVjdC9zZWxlY3QuY29tcG9uZW50Lmh0bWw=e((()=>{Y=`<div class="lv-select__content">
  @if (multi() && picked().length) {
    <div #chips class="lv-select__chips" [class.lv-select__chips--fitted]="fitting() !== null">
      @for (option of picked(); track option) {
        <span class="lv-select__chip" [class.lv-select__chip--out]="$index >= shownChips()">
          <!-- The combobox says every pick, and the button names its own. -->
          <span class="lv-select__chip-text" aria-hidden="true">{{ option.label() }}</span>
          @if (editable()) {
            <button
              type="button"
              tabindex="-1"
              class="lv-picker__button"
              [attr.aria-label]="texts.text('remove')(option.label())"
              (click)="remove(option)"
            >
              <svg viewBox="0 -960 960 960" aria-hidden="true" focusable="false">
                <path [attr.d]="closeIcon" />
              </svg>
            </button>
          }
        </span>
      }
      <!-- The combobox says every pick, the ones counted here too. -->
      <span
        #count
        class="lv-select__chip lv-select__count"
        [class.lv-select__chip--out]="shownChips() >= picked().length"
        [attr.data-widest]="'+' + picked().length"
        dir="ltr"
        aria-hidden="true"
        >+{{ picked().length - shownChips() }}</span
      >
    </div>
  }
  <div
    #target
    ngCombobox
    #combobox="ngCombobox"
    lvFieldControl
    class="lv-select__combobox"
    [class.lv-select__combobox--multi]="multi() && picked().length"
    [disabled]="disabled()"
    [softDisabled]="false"
    [readonly]="readonly()"
    [(expanded)]="expanded"
    [attr.aria-label]="ariaLabel()"
    [attr.aria-labelledby]="ariaLabelledby()"
    [attr.aria-describedby]="ariaDescribedby()"
    [attr.aria-required]="(!field && required()) || null"
    (keydown)="removeOrClear($event)"
  >
    <span [class.lv-select__hidden]="multi()">{{ pickedText() }}</span>
  </div>
</div>
@if (showReadonly()) {
  <span hidden [id]="readonlyId">{{ texts.text('readOnly') }}</span>
}
@if (clearable()) {
  <button
    type="button"
    tabindex="-1"
    class="lv-picker__button"
    [attr.aria-label]="texts.text('clear')"
    (click)="clear()"
  >
    <svg viewBox="0 -960 960 960" aria-hidden="true" focusable="false">
      <path [attr.d]="closeIcon" />
    </svg>
  </button>
}
<svg class="lv-picker__arrow" viewBox="0 -960 960 960" aria-hidden="true" focusable="false">
  <path [attr.d]="arrowIcon" />
</svg>

<ng-template [lvAnchoredPopup]="origin()" [(lvAnchoredPopupOpen)]="expanded">
  <div class="lv-list">
    <ng-template ngComboboxPopup [combobox]="combobox">
      <div
        ngListbox
        #listbox="ngListbox"
        ngComboboxWidget
        class="lv-list__options"
        focusMode="activedescendant"
        selectionMode="explicit"
        [tabindex]="-1"
        [typeaheadDelay]="typeaheadDelay"
        [multi]="multi()"
        [value]="pickedValues()"
        (valueChange)="updatePicks($event)"
        [activeDescendant]="listbox.activeDescendant()"
        [attr.aria-label]="ariaLabel()"
        [attr.aria-labelledby]="listLabelledby()"
        (click)="pickClicked($event)"
        (keydown)="pickByKey($event)"
      >
        @for (option of options(); track option) {
          <div
            ngOption
            class="lv-list__option"
            [id]="option.id"
            [value]="option.value()"
            [label]="option.label()"
            [disabled]="option.disabled()"
          >
            <svg
              class="lv-list__check"
              viewBox="0 -960 960 960"
              aria-hidden="true"
              focusable="false"
            >
              <path [attr.d]="checkIcon" />
            </svg>
            <span class="lv-list__option-text">{{ option.label() }}</span>
          </div>
        }
      </div>
    </ng-template>
    @if (!options().length) {
      <p class="lv-list__note">{{ texts.text('noOptions') }}</p>
    }
  </div>
</ng-template>
`})))()}var X;function init_select_component(){return(init_select_component=e((()=>{X=`:host(:not(.lv-picker--readonly,.lv-picker--disabled)){cursor:pointer}.lv-select__content{min-inline-size:0;padding-block:var(--lv-space-sm,.25rem);flex:1;align-items:center;display:flex}.lv-select__chips{gap:var(--lv-space-sm,.25rem);contain:inline-size;contain-intrinsic-inline-size:6rem;flex-wrap:wrap;flex:1;block-size:max(1.6rem,26px);min-inline-size:0;display:flex;position:relative;overflow:clip}.lv-select__chips--fitted{flex-wrap:nowrap}.lv-select__combobox{overflow-wrap:anywhere;outline:none;flex:1;min-block-size:1.4em;min-inline-size:0}.lv-select__combobox--multi{flex:none;inline-size:1px}.lv-select__combobox:after{content:"";position:absolute;inset:0}:host(.lv-picker--disabled) .lv-select__combobox{pointer-events:none}.lv-select__hidden{clip-path:inset(50%);white-space:nowrap;block-size:1px;inline-size:1px;position:absolute;overflow:hidden}.lv-select__chip{box-sizing:border-box;block-size:max(1.6rem,26px);min-inline-size:0;max-inline-size:100%;padding-inline:var(--lv-space-md,.5rem);font-size:var(--lv-font-size-sm,.875rem);background:var(--lv-surface,light-dark(#fff,#232529));border:1px solid color-mix(in srgb, var(--lv-text-muted,light-dark(#5a5c62,#b0b2b8)), var(--lv-text,light-dark(#1d1f24,#f5f5f5)) calc(clamp(0, var(--lv-outline-width,1) - 1, 1) * 100%));border-radius:calc(var(--lv-radius,.375rem) * .6);align-items:center;display:inline-flex}.lv-select__chip:has(>button){padding-inline-end:0}.lv-select__chip-text{text-overflow:ellipsis;white-space:nowrap;min-inline-size:0;overflow:hidden}.lv-select__chip--out{visibility:hidden;max-inline-size:none;position:absolute}.lv-select__count{font-variant-numeric:tabular-nums;flex:none;place-content:center;justify-items:center;display:inline-grid}.lv-select__count:before{content:attr(data-widest);visibility:hidden;block-size:0}`})))()}function countFitting(e,t){let n=parseFloat(getComputedStyle(e).columnGap)||0,widthOf=e=>parseFloat(getComputedStyle(e).width)||0,r=widthOf(e)+.5,i=r-n-widthOf(t),a=Array.from(e.children).filter(e=>e!==t),o=-n,s=0;for(let e of a){let t=e.firstElementChild;(o+=n+widthOf(e)+t.scrollWidth-t.clientWidth)<=i&&s++}return o<=r?a.length:Math.max(s,1)}var Z,Q,$;function init_select_component$1(){return(init_select_component$1=e((()=>{o(),init_vite_plugin_angular_raw_L2hvbWUvbGF1cmVudC8uY2FjaGUvc3Rvcnlib29rLXB1Ymxpc2gvcHJvamVjdHMvdWkvZm9ybXMvc3JjL3NlbGVjdC9zZWxlY3QuY29tcG9uZW50Lmh0bWw(),R(),D(),init_select_component(),O(),T(),ie(),t(),G(),w(),ue(),B(),C(),k(),ae(),W(),init_option_component(),Z=500,Q=0,$=class LvSelect{value=ee(null);multi=_(!1,{transform:y});disabled=_(!1,{transform:y});readonly=_(!1,{transform:y});required=_(!1,{transform:y});ariaLabel=_(null,{alias:`aria-label`});ariaLabelledby=_(null,{alias:`aria-labelledby`});ariaDescribedby=_(null,{alias:`aria-describedby`});touch=te();texts=V();field=d(H,{optional:!0});formAnnouncerService=d(de);element=d(f).nativeElement;target=a.required(`target`);listbox=a(A);rowOptions=l(L);chips=a(`chips`);count=a(`count`);options=i(J,{descendants:!0});expanded=m(!1);editable=x(()=>!this.disabled()&&!this.readonly());showReadonly=x(()=>this.readonly()&&!this.disabled());readonlyId=`lv-select-${Q++}-readonly`;origin=x(()=>this.field?.box()??this.element);listLabelledby=x(()=>this.field?.hasLabel()?this.field.labelId:this.ariaLabelledby());values=x(()=>{let e=this.value();return this.multi()?Array.isArray(e)?e:[]:[e]});picked=x(()=>{let e=this.options();return this.values().map(t=>e.find(e=>e.value()===t)).filter(e=>e!==void 0)});pickedText=x(()=>this.picked().map(e=>e.label()).join(`, `));fitting=m(null);shownChips=x(()=>Math.min(this.fitting()??1/0,this.picked().length));pickedValues=x(()=>this.picked().map(e=>e.value()));clearable=x(()=>this.editable()&&!this.required()&&this.pickedValues().some(e=>e!==null));typeaheadDelay=Z;arrowIcon=ce;checkIcon=M;closeIcon=F;lastTyped=-1/0;anchored;constructor(){g({write:()=>this.target().nativeElement.removeAttribute(`aria-autocomplete`)}),re(()=>{this.editable()||this.expanded.set(!1)}),r(e=>{if(!this.showReadonly())return;let t=this.target().nativeElement;le(t,`aria-describedby`,this.readonlyId,e)}),r(()=>{let e=this.listbox(),t=this.options();if(!e||!t.length)return;let n=e.activeDescendant();n?(N(this.rowOptions(),n,e.element),e!==this.anchored&&(this.anchored=e,c(()=>e.gotoIndex(t.findIndex(e=>e.id===n))))):c(()=>e.gotoFirst())}),r(e=>{let t=this.chips()?.nativeElement,n=this.count()?.nativeElement;if(!t||!n)return;this.picked(),this.pickedText(),this.editable();let fit=()=>this.fitting.set(countFitting(t,n));fit();let r=t.ownerDocument.defaultView;if(!r||!(`ResizeObserver`in r))return;let i=new r.ResizeObserver(fit);for(let e of[t,...t.children])i.observe(e);e(()=>i.disconnect())}),r(()=>{if(this.listbox()&&!this.options().length){let e=this.texts.text(`noOptions`);c(()=>this.formAnnouncerService.announce(e))}})}focus(e){this.target().nativeElement.focus(e)}updatePicks(e){if(!this.multi())return;let t=this.pickedValues();this.setValues([...this.values().filter(n=>!t.includes(n)||e.includes(n)),...e.filter(e=>!t.includes(e))])}pickClicked({target:e}){this.multi()||this.pick(e.closest(`[role="option"]`)?.id)}pickByKey({key:e,timeStamp:t}){let n=t-this.lastTyped<Z;e===`Enter`||e===` `&&!n?this.multi()||this.pick(this.listbox()?.activeDescendant()):e.length===1&&(this.lastTyped=t)}pick(e){let t=this.options().find(t=>t.id===e);t&&!t.disabled()&&(this.value.set(t.value()),this.expanded.set(!1))}removeOrClear(e){if(e.key!==`Delete`&&e.key!==`Backspace`||oe(e)||!this.editable())return;e.preventDefault();let t=this.picked().at(-1);this.multi()&&e.key===`Backspace`?t&&this.remove(t):this.clearable()&&this.clear()}remove(e){this.focus(),this.setValues(this.values().filter(t=>t!==e.value())),this.formAnnouncerService.announce(this.texts.text(`removed`)(e.label()))}clear(){if(this.focus(),this.multi()){let e=this.pickedValues();this.setValues(this.values().filter(t=>!e.includes(t)))}else this.value.set(null);this.formAnnouncerService.announce(this.texts.text(`cleared`))}setValues(e){this.value.set(e)}keepFocus(e){e.target.closest(`button`)&&e.preventDefault()}touchOnLeave({relatedTarget:e}){this.element.contains(e)||this.touch.emit()}static ctorParameters=()=>[];static propDecorators={value:[{type:h,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:v,args:[`valueChange`]}],multi:[{type:h,args:[{isSignal:!0,alias:`multi`,required:!1}]}],disabled:[{type:h,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],readonly:[{type:h,args:[{isSignal:!0,alias:`readonly`,required:!1}]}],required:[{type:h,args:[{isSignal:!0,alias:`required`,required:!1}]}],ariaLabel:[{type:h,args:[{isSignal:!0,alias:`aria-label`,required:!1}]}],ariaLabelledby:[{type:h,args:[{isSignal:!0,alias:`aria-labelledby`,required:!1}]}],ariaDescribedby:[{type:h,args:[{isSignal:!0,alias:`aria-describedby`,required:!1}]}],touch:[{type:v,args:[`touch`]}],target:[{type:b,args:[`target`,{isSignal:!0}]}],listbox:[{type:b,args:[A,{isSignal:!0}]}],rowOptions:[{type:ne,args:[L,{isSignal:!0}]}],chips:[{type:b,args:[`chips`,{isSignal:!0}]}],count:[{type:b,args:[`count`,{isSignal:!0}]}],options:[{type:p,args:[J,{descendants:!0,isSignal:!0}]}]}},$=n([u({selector:`lv-select`,changeDetection:s.OnPush,imports:[E,P,j,A,se,I,L],providers:[{provide:U,useValue:!0}],template:Y,host:{class:`lv-select`,"[class.lv-picker--in-field]":`!!field`,"[class.lv-picker--open]":`expanded()`,"[class.lv-picker--disabled]":`disabled()`,"[class.lv-picker--readonly]":`showReadonly()`,"[attr.aria-label]":`null`,"[attr.aria-labelledby]":`null`,"[attr.aria-describedby]":`null`,"(mousedown)":`keepFocus($event)`,"(focusout)":`touchOnLeave($event)`},styles:[z,S,X]})],$)})))()}export{init_option_component as i,init_select_component$1 as n,J as r,$ as t};