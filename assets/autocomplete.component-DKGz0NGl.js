import{n as e}from"./rolldown-runtime-Cn6zMrT5.js";import{A as t,An as n,C as r,I as i,In as a,J as o,K as s,L as ee,M as c,N as l,P as te,S as ne,U as u,Wt as d,Y as f,Yt as p,Z as m,cn as h,dn as g,en as re,et as _,fn as ie,j as v,ln as ae,pn as oe,pt as se,rt as y,un as ce,w as b,x,z as S}from"./angular-platform-_brtoaXa.js";import{d as C,f as w,i as T,n as E,r as D,t as O}from"./anchored-popup.directive-BJzm4E6d.js";import{C as k,S as A,T as j,w as M}from"./signals-UPs_Z6AZ.js";import{_ as N,a as P,c as F,d as I,f as L,g as R,h as z,i as B,l as V,m as H,n as U,o as le,p as W,r as ue,s as de,t as et,u as G,v as tt,y as nt}from"./picker-C804PuM8.js";import{g as rt,i as it,m as at,p as ot,r as st,v as ct,y as K}from"./date-types-CsDJBoXm.js";import{_ as lt,g as ut}from"./form-field.component-2SF8gEf3.js";function defer(e){return new ie(function(t){j(e()).subscribe(t)})}function init_defer(){return(init_defer=e((()=>{oe(),M()})))()}function switchMap(e,t){return g(function(n,r){var i=null,a=0,o=!1,checkComplete=function(){return o&&!i&&r.complete()};n.subscribe(h(r,function(n){i?.unsubscribe();var o=0,s=a++;j(e(n,s)).subscribe(i=h(r,function(e){return r.next(t?t(n,e,s,o++):e)},function(){i=null,checkComplete()}))},function(){o=!0,checkComplete()}))})}function init_switchMap(){return(init_switchMap=e((()=>{M(),ce(),ae()})))()}var q;function init_vite_plugin_angular_raw_L2hvbWUvbGF1cmVudC8uY2FjaGUvc3Rvcnlib29rLXB1Ymxpc2gvcHJvamVjdHMvdWkvZm9ybXMvc3JjL2F1dG9jb21wbGV0ZS9hdXRvY29tcGxldGUuY29tcG9uZW50Lmh0bWw(){return(init_vite_plugin_angular_raw_L2hvbWUvbGF1cmVudC8uY2FjaGUvc3Rvcnlib29rLXB1Ymxpc2gvcHJvamVjdHMvdWkvZm9ybXMvc3JjL2F1dG9jb21wbGV0ZS9hdXRvY29tcGxldGUuY29tcG9uZW50Lmh0bWw=e((()=>{q=`<input
  #target
  type="text"
  ngCombobox
  #combobox="ngCombobox"
  lvFieldControl
  class="lv-autocomplete__input"
  autocomplete="off"
  autocapitalize="none"
  spellcheck="false"
  [disabled]="disabled()"
  [softDisabled]="false"
  [readonly]="readonly()"
  [(expanded)]="expanded"
  [value]="text()"
  (valueChange)="setText($event)"
  [attr.aria-label]="ariaLabel()"
  [attr.aria-labelledby]="ariaLabelledby()"
  [attr.aria-describedby]="ariaDescribedby()"
  [attr.aria-required]="(!field && required()) || null"
  (keydown)="settleOrOpen($event)"
/>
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
@if (showReadonly()) {
  <span hidden [id]="readonlyId">{{ texts.text('readOnly') }}</span>
}
<!-- Only when there is something to browse without typing. -->
@if (minChars() <= 0) {
  <svg class="lv-picker__arrow" viewBox="0 -960 960 960" aria-hidden="true" focusable="false">
    <path [attr.d]="arrowIcon" />
  </svg>
}

<ng-template [lvAnchoredPopup]="origin()" [(lvAnchoredPopupOpen)]="expanded">
  <div class="lv-list">
    <ng-template ngComboboxPopup [combobox]="combobox">
      <div
        ngListbox
        ngComboboxWidget
        class="lv-list__options"
        [class.lv-list__options--idle]="idle()"
        focusMode="activedescendant"
        selectionMode="explicit"
        [tabindex]="-1"
        [value]="chosen()"
        [activeDescendant]="current()"
        [attr.aria-label]="ariaLabel()"
        [attr.aria-labelledby]="listLabelledby()"
        (click)="pickClicked($event)"
        (keydown)="pickOrMove($event)"
      >
        @for (row of rows(); track row.id) {
          <div ngOption class="lv-list__option" [value]="row.item" [label]="row.label">
            <svg
              class="lv-list__check"
              viewBox="0 -960 960 960"
              aria-hidden="true"
              focusable="false"
            >
              <path [attr.d]="checkIcon" />
            </svg>
            <span class="lv-list__option-text">{{ row.label }}</span>
          </div>
        }
      </div>
    </ng-template>
    <p
      [class]="rows().length ? 'lv-list__status' : 'lv-list__note'"
      [class.lv-list__note--error]="state() === 'error'"
    >
      {{ status() }}
    </p>
  </div>
</ng-template>
`})))()}var J;function init_autocomplete_component(){return(init_autocomplete_component=e((()=>{J=`:host(:not(.lv-picker--readonly,.lv-picker--disabled)){cursor:text}.lv-autocomplete__input{box-sizing:border-box;min-inline-size:0;font:inherit;color:inherit;text-overflow:ellipsis;cursor:inherit;opacity:1;background:0 0;border:0;border-radius:0;outline:none;flex:1;align-self:stretch;margin:0;padding:0}:host(:not(.lv-picker--readonly,.lv-picker--disabled)) .lv-picker__arrow{cursor:pointer}`})))()}var Y,X,Z,Q,simplified,$;function init_autocomplete_component$1(){return(init_autocomplete_component$1=e((()=>{a(),init_vite_plugin_angular_raw_L2hvbWUvbGF1cmVudC8uY2FjaGUvc3Rvcnlib29rLXB1Ymxpc2gvcHJvamVjdHMvdWkvZm9ybXMvc3JjL2F1dG9jb21wbGV0ZS9hdXRvY29tcGxldGUuY29tcG9uZW50Lmh0bWw(),tt(),R(),init_autocomplete_component(),z(),I(),t(),D(),init_defer(),k(),init_switchMap(),C(),ct(),F(),lt(),rt(),P(),B(),E(),st(),Y=50,X=250,Z=500,Q=0,simplified=e=>e.normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLowerCase(),$=class LvAutocomplete{value=c(null);options=v([]);search=v(null);displayWith=v(String);compareWith=v(Object.is);minChars=v(0,{transform:l});freeText=v(null);disabled=v(!1,{transform:b});readonly=v(!1,{transform:b});required=v(!1,{transform:b});ariaLabel=v(null,{alias:`aria-label`});ariaLabelledby=v(null,{alias:`aria-labelledby`});ariaDescribedby=v(null,{alias:`aria-describedby`});touch=te();texts=it();field=p(at,{optional:!0});formAnnouncerService=p(ut);element=p(m).nativeElement;target=i.required(`target`);listbox=i(V);rowOptions=ee(G);arrowIcon=et;checkIcon=U;closeIcon=ue;expanded=re(!1);editable=S(()=>!this.disabled()&&!this.readonly());showReadonly=S(()=>this.readonly()&&!this.disabled());readonlyId=`lv-autocomplete-${Q++}-readonly`;origin=S(()=>this.field?.box()??this.element);listLabelledby=S(()=>this.field?.hasLabel()?this.field.labelId:this.ariaLabelledby());typed=u({source:this.value,computation:()=>null});valueText=S(()=>{let e=this.value()??null;return e===null?``:this.displayWith()(e)});text=S(()=>this.typed()??this.valueText());clearable=S(()=>this.editable()&&!this.required()&&this.text()!==``);query=S(()=>this.typed()!==null||this.minChars()>0?this.text().trim():``);tooShort=S(()=>this.query().length<this.minChars());labelled=S(()=>{let e=this.displayWith();return this.options().map(t=>{let n=e(t);return{item:t,label:n,key:simplified(n)}})});found=T({params:()=>{let e=this.search();if(e&&this.expanded()&&!this.tooShort())return{search:e,text:this.query()}},stream:({params:{search:e,text:t},abortSignal:n})=>w(s(this.typed)===null?0:X).pipe(switchMap(()=>defer(()=>A(e({params:{text:t,limit:Y},abortSignal:n})))))});matches=S(()=>{if(!this.expanded()||this.tooShort())return[];if(this.search()){let e=this.displayWith();return(this.found.hasValue()?this.found.value():[]).map(t=>({id:Q++,item:t,label:e(t)}))}let e=simplified(this.query());return this.labelled().filter(t=>t.key.includes(e)).map(({item:e,label:t})=>({id:Q++,item:e,label:t}))});rows=S(()=>this.matches().slice(0,Y));state=S(()=>{if(this.tooShort())return`tooShort`;if(this.search()){if(this.found.isLoading())return`loading`;if(this.found.error())return`error`;if(this.matches().length>=Y)return`more`}else if(!this.options().length)return`noOptions`;return this.matches().length>Y?`more`:this.matches().length?`results`:`noResults`});status=S(()=>{switch(this.state()){case`tooShort`:return this.texts.text(`minChars`)(this.minChars());case`loading`:return this.texts.text(`loading`);case`error`:return this.texts.text(`loadError`);case`noOptions`:return this.texts.text(`noOptions`);case`noResults`:return this.texts.text(`noResults`);case`more`:return this.texts.text(`moreResults`)(Y);case`results`:return this.texts.text(`results`)(this.rows().length)}});chosen=S(()=>{let e=this.value()??null;if(e===null)return[];let t=this.compareWith(),n=this.rows().find(({item:n})=>t(n,e));return n?[n.item]:[]});moved=u({source:this.rows,computation:()=>!1});idle=S(()=>!!this.freeText()&&!this.moved());current=S(()=>this.idle()?void 0:this.listbox()?.activeDescendant());constructor(){d(()=>{this.editable()||this.expanded.set(!1)}),r(e=>{if(!this.showReadonly())return;let t=this.target().nativeElement;K(t,`aria-describedby`,this.readonlyId,e)}),se(()=>this.element.addEventListener(`keydown`,e=>{(e.isComposing||e.keyCode===229)&&e.stopPropagation()},{capture:!0})),r(()=>{let e=this.listbox();if(!e||!this.rows().length)return;let t=e.activeDescendant();t?le(this.rowOptions(),t,e.element):s(()=>e.gotoFirst())}),r(e=>{if(!this.expanded())return;this.rows();let t=this.status(),n=setTimeout(()=>this.formAnnouncerService.announce(t),Z);e(()=>clearTimeout(n))})}focus(e){this.target().nativeElement.focus(e)}setText(e){this.typed.set(e),e.trim()||this.value.set(null)}settleOrOpen(e){e.key!==`Enter`||this.expanded()||this.editable()&&this.typed()?.trim()&&(this.freeText()?this.settle():(e.preventDefault(),this.expanded.set(!0)))}pickOrMove({key:e}){if(e===`Enter`){let e=this.current();e?this.pick(e):this.freeText()&&(this.settle(),this.expanded.set(!1))}else{if(e===`ArrowDown`&&this.idle()){let e=this.chosen()[0];this.listbox()?.gotoIndex(this.rows().findIndex(({item:t})=>t===e))}e!==`ArrowLeft`&&e!==`ArrowRight`&&this.moved.set(!0)}}pickClicked({target:e}){this.pick(e.closest(`[role="option"]`)?.id)}pick(e){let t=this.rowOptions().find(t=>t.id()===e);t&&(this.value.set(t.value()),this.typed.set(null),this.expanded.set(!1))}settle(){let e=this.typed()?.trim(),t=this.freeText();t&&e&&e!==this.valueText()&&this.editable()&&this.value.set(t(e)),this.typed.set(null)}clear(){this.focus(),this.value.set(null),this.typed.set(null),this.formAnnouncerService.announce(this.texts.text(`cleared`))}keepFocus(e){e.target!==this.target().nativeElement&&e.preventDefault()}openOrToggle({target:e}){this.editable()&&!e.closest(`button`)&&(e===this.target().nativeElement?this.expanded.set(!0):(this.focus(),this.expanded.update(e=>!e)))}settleOnLeave({relatedTarget:e}){if(this.element.contains(e))return;let t=this.target().nativeElement;t.ownerDocument.activeElement!==t&&this.settle(),this.touch.emit()}static ctorParameters=()=>[];static propDecorators={value:[{type:_,args:[{isSignal:!0,alias:`value`,required:!1}]},{type:y,args:[`valueChange`]}],options:[{type:_,args:[{isSignal:!0,alias:`options`,required:!1}]}],search:[{type:_,args:[{isSignal:!0,alias:`search`,required:!1}]}],displayWith:[{type:_,args:[{isSignal:!0,alias:`displayWith`,required:!1}]}],compareWith:[{type:_,args:[{isSignal:!0,alias:`compareWith`,required:!1}]}],minChars:[{type:_,args:[{isSignal:!0,alias:`minChars`,required:!1}]}],freeText:[{type:_,args:[{isSignal:!0,alias:`freeText`,required:!1}]}],disabled:[{type:_,args:[{isSignal:!0,alias:`disabled`,required:!1}]}],readonly:[{type:_,args:[{isSignal:!0,alias:`readonly`,required:!1}]}],required:[{type:_,args:[{isSignal:!0,alias:`required`,required:!1}]}],ariaLabel:[{type:_,args:[{isSignal:!0,alias:`aria-label`,required:!1}]}],ariaLabelledby:[{type:_,args:[{isSignal:!0,alias:`aria-labelledby`,required:!1}]}],ariaDescribedby:[{type:_,args:[{isSignal:!0,alias:`aria-describedby`,required:!1}]}],touch:[{type:y,args:[`touch`]}],target:[{type:x,args:[`target`,{isSignal:!0}]}],listbox:[{type:x,args:[V,{isSignal:!0}]}],rowOptions:[{type:ne,args:[G,{isSignal:!0}]}]}},$=n([f({selector:`lv-autocomplete`,changeDetection:o.OnPush,imports:[L,W,H,V,O,de,G],providers:[{provide:ot,useValue:!0}],template:q,host:{class:`lv-autocomplete`,"[class.lv-picker--in-field]":`!!field`,"[class.lv-picker--open]":`expanded()`,"[class.lv-picker--disabled]":`disabled()`,"[class.lv-picker--readonly]":`showReadonly()`,"[attr.aria-label]":`null`,"[attr.aria-labelledby]":`null`,"[attr.aria-describedby]":`null`,"(mousedown)":`keepFocus($event)`,"(click)":`openOrToggle($event)`,"(focusout)":`settleOnLeave($event)`},styles:[nt,N,J]})],$)})))()}export{init_autocomplete_component$1 as n,$ as t};