import{r as B,j as t,f as l,F as L}from"./iframe-8EAZKkpm.js";import{u as _}from"./index-C2M1HtH8.js";import{d as A}from"./index-Bo2Vpf4E.js";import{C as h}from"./index-9DOsvTXa.js";import{b as N}from"./ITI7HKP4-CgE8o5zb.js";import"./preload-helper-Zf8nSx-t.js";import"./default-i18n-DPbERzeR.js";import"./YORGHBM4-DRuDhH5a.js";import"./LMDWO4NN-Deovs2V6.js";import"./T7VMP3TM-GiPaPbhT.js";import"./P2CTZE2T-BCk0_KPX.js";import"./LVA2YJMS-BHqXx0lr.js";import"./J2LQO3EC-CmGW_4UK.js";function y(s){if(s.state){const{state:e,...i}=s,{store:n,...m}=y(e);return{...i,...m,store:n}}return s}const S={__unstableComposite:"Composite",__unstableCompositeGroup:"Composite.Group or Composite.Row",__unstableCompositeItem:"Composite.Item",__unstableUseCompositeState:"Composite"};function f(s,e={}){const i=s.displayName??"",n=m=>{A(`wp.components.${i}`,{since:"6.7",alternative:S.hasOwnProperty(i)?S[i]:void 0});const{store:a,...b}=y(m);let r=b;return r={...r,id:_(a,r.baseId,r.id)},Object.entries(e).forEach(([d,O])=>{r.hasOwnProperty(d)&&(Object.assign(r,{[O]:r[d]}),delete r[d])}),delete r.baseId,t(s,{...r,store:a})};return n.displayName=i,n}const j=B.forwardRef(({role:s,...e},i)=>{const n=s==="row"?h.Row:h.Group;return t(n,{ref:i,role:s,...e})}),c=f(Object.assign(h,{displayName:"__unstableComposite"}),{baseId:"id"}),p=f(Object.assign(j,{displayName:"__unstableCompositeGroup"})),o=f(Object.assign(h.Item,{displayName:"__unstableCompositeItem"}),{focusable:"accessibleWhenDisabled"});function w(s={}){A("wp.components.__unstableUseCompositeState",{since:"6.7",alternative:S.__unstableUseCompositeState});const{baseId:e,currentId:i,orientation:n,rtl:m=!1,loop:a=!1,wrap:b=!1,shift:r=!1,unstable_virtual:d}=s;return{baseId:_(c,"composite",e),store:N({defaultActiveId:i,rtl:m,orientation:n,focusLoop:a,focusShift:r,focusWrap:b,virtualFocus:d})}}function G(s){return t("dl",{children:Object.entries(s).map(([e,i])=>l(L,{children:[t("dt",{children:e}),t("dd",{children:JSON.stringify(i)})]}))})}G.displayName="useCompositeState";function v(s,e){return[`const state = useCompositeState(${` ${JSON.stringify(e.args,null,2)} `.replace(" {} ","")});`,"","return (","  "+s.replaceAll(/state=\{\{[\s\S]*?\}\}/g,"state={ state }").replaceAll("=>","").replaceAll(/baseId=[^>]+?(\s*>)/g,(m,a)=>`{ ...state }${a}`).replaceAll(/<Composite\w+[\s\S]*?>/g,m=>m.replaceAll(/\s+\s/g," ")).replaceAll(/ >\s+([\w\s]*?)\s+<\//g,(m,a)=>`>${a}</`).replaceAll("} >","}>").replaceAll(/\n/g,`
  `),");"].join(`
`)}const M={title:"Components (Deprecated)/Composite (Unstable)",id:"components-composite-unstable",component:G,subcomponents:{Composite:c,CompositeGroup:p,CompositeItem:o},args:{},parameters:{controls:{exclude:/^unstable_/},docs:{canvas:{sourceState:"shown"},source:{transform:v}}},argTypes:{orientation:{control:"select"},loop:{control:"select",options:[!0,!1,"horizontal","vertical"]},wrap:{control:"select",options:[!0,!1,"horizontal","vertical"]}}},C=s=>{const e=w(s);return l(c,{role:"grid",state:e,"aria-label":"Legacy Composite with state prop (two dimensions)",children:[l(p,{state:e,role:"row",children:[t(o,{state:e,role:"gridcell",children:"Item A1"}),t(o,{state:e,role:"gridcell",children:"Item A2"}),t(o,{state:e,role:"gridcell",children:"Item A3"})]}),l(p,{state:e,role:"row",children:[t(o,{state:e,role:"gridcell",children:"Item B1"}),t(o,{state:e,role:"gridcell",children:"Item B2"}),t(o,{state:e,role:"gridcell",children:"Item B3"})]}),l(p,{state:e,role:"row",children:[t(o,{state:e,role:"gridcell",children:"Item C1"}),t(o,{state:e,role:"gridcell",children:"Item C2"}),t(o,{state:e,role:"gridcell",children:"Item C3"})]})]})};C.args={};const I=s=>{const e=w(s);return l(c,{role:"grid",...e,"aria-label":"Legacy Composite with spread props (two dimensions)",children:[l(p,{...e,role:"row",children:[t(o,{...e,role:"gridcell",children:"Item A1"}),t(o,{...e,role:"gridcell",children:"Item A2"}),t(o,{...e,role:"gridcell",children:"Item A3"})]}),l(p,{...e,role:"row",children:[t(o,{...e,role:"gridcell",children:"Item B1"}),t(o,{...e,role:"gridcell",children:"Item B2"}),t(o,{...e,role:"gridcell",children:"Item B3"})]}),l(p,{...e,role:"row",children:[t(o,{...e,role:"gridcell",children:"Item C1"}),t(o,{...e,role:"gridcell",children:"Item C2"}),t(o,{...e,role:"gridcell",children:"Item C3"})]})]})};I.args={};const u=s=>{const e=w(s);return l(c,{role:"list",state:e,"aria-label":"Legacy Composite with state prop (one dimension)",children:[t(o,{state:e,role:"listitem",children:"Item 1"}),t(o,{state:e,role:"listitem",children:"Item 2"}),t(o,{state:e,role:"listitem",children:"Item 3"}),t(o,{state:e,role:"listitem",children:"Item 4"}),t(o,{state:e,role:"listitem",children:"Item 5"})]})};u.args={};const g=s=>{const e=w(s);return l(c,{role:"list",...e,"aria-label":"Legacy Composite with spread props (one dimension)",children:[t(o,{...e,role:"listitem",children:"Item 1"}),t(o,{...e,role:"listitem",children:"Item 2"}),t(o,{...e,role:"listitem",children:"Item 3"}),t(o,{...e,role:"listitem",children:"Item 4"}),t(o,{...e,role:"listitem",children:"Item 5"})]})};g.args={};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`initialState => {
  const state = useCompositeState(initialState);
  return <Composite role="grid" state={state} aria-label="Legacy Composite with state prop (two dimensions)">
            <CompositeGroup state={state} role="row">
                <CompositeItem state={state} role="gridcell">
                    Item A1
                </CompositeItem>
                <CompositeItem state={state} role="gridcell">
                    Item A2
                </CompositeItem>
                <CompositeItem state={state} role="gridcell">
                    Item A3
                </CompositeItem>
            </CompositeGroup>
            <CompositeGroup state={state} role="row">
                <CompositeItem state={state} role="gridcell">
                    Item B1
                </CompositeItem>
                <CompositeItem state={state} role="gridcell">
                    Item B2
                </CompositeItem>
                <CompositeItem state={state} role="gridcell">
                    Item B3
                </CompositeItem>
            </CompositeGroup>
            <CompositeGroup state={state} role="row">
                <CompositeItem state={state} role="gridcell">
                    Item C1
                </CompositeItem>
                <CompositeItem state={state} role="gridcell">
                    Item C2
                </CompositeItem>
                <CompositeItem state={state} role="gridcell">
                    Item C3
                </CompositeItem>
            </CompositeGroup>
        </Composite>;
}`,...C.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`initialState => {
  const state = useCompositeState(initialState);
  return <Composite role="grid" {...state} aria-label="Legacy Composite with spread props (two dimensions)">
            <CompositeGroup {...state} role="row">
                <CompositeItem {...state} role="gridcell">
                    Item A1
                </CompositeItem>
                <CompositeItem {...state} role="gridcell">
                    Item A2
                </CompositeItem>
                <CompositeItem {...state} role="gridcell">
                    Item A3
                </CompositeItem>
            </CompositeGroup>
            <CompositeGroup {...state} role="row">
                <CompositeItem {...state} role="gridcell">
                    Item B1
                </CompositeItem>
                <CompositeItem {...state} role="gridcell">
                    Item B2
                </CompositeItem>
                <CompositeItem {...state} role="gridcell">
                    Item B3
                </CompositeItem>
            </CompositeGroup>
            <CompositeGroup {...state} role="row">
                <CompositeItem {...state} role="gridcell">
                    Item C1
                </CompositeItem>
                <CompositeItem {...state} role="gridcell">
                    Item C2
                </CompositeItem>
                <CompositeItem {...state} role="gridcell">
                    Item C3
                </CompositeItem>
            </CompositeGroup>
        </Composite>;
}`,...I.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`initialState => {
  const state = useCompositeState(initialState);
  return <Composite role="list" state={state} aria-label="Legacy Composite with state prop (one dimension)">
            <CompositeItem state={state} role="listitem">
                Item 1
            </CompositeItem>
            <CompositeItem state={state} role="listitem">
                Item 2
            </CompositeItem>
            <CompositeItem state={state} role="listitem">
                Item 3
            </CompositeItem>
            <CompositeItem state={state} role="listitem">
                Item 4
            </CompositeItem>
            <CompositeItem state={state} role="listitem">
                Item 5
            </CompositeItem>
        </Composite>;
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`initialState => {
  const state = useCompositeState(initialState);
  return <Composite role="list" {...state} aria-label="Legacy Composite with spread props (one dimension)">
            <CompositeItem {...state} role="listitem">
                Item 1
            </CompositeItem>
            <CompositeItem {...state} role="listitem">
                Item 2
            </CompositeItem>
            <CompositeItem {...state} role="listitem">
                Item 3
            </CompositeItem>
            <CompositeItem {...state} role="listitem">
                Item 4
            </CompositeItem>
            <CompositeItem {...state} role="listitem">
                Item 5
            </CompositeItem>
        </Composite>;
}`,...g.parameters?.docs?.source}}};export{g as OneDimensionWithSpreadProps,u as OneDimensionWithStateProp,I as TwoDimensionsWithSpreadProps,C as TwoDimensionsWithStateProp,M as default};
