import{r as p,a as m,c,j as u}from"./iframe-8EAZKkpm.js";import{a as e}from"./default-i18n-DPbERzeR.js";import{c as g}from"./component-Dz-YzptX.js";import{c as d}from"./component-BhUtOQk0.js";import{a as f,b as x,c as h}from"./align-right-B02A964o.js";import{a as y}from"./align-justify-Df4JgmCU.js";import"./preload-helper-Zf8nSx-t.js";import"./index-CizcxelG.js";import"./component-BVYDDk7I.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-CK8hcbFu.js";import"./deprecated-36px-size-DgohxwDl.js";import"./component-IHo9DoAt.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-BH12THzy.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-DhQN_Ts6.js";import"./radio-group-Cnd5oeGn.js";import"./ITI7HKP4-CgE8o5zb.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./P2CTZE2T-BCk0_KPX.js";import"./NLEBE274-B9rcNWas.js";import"./use-controlled-value-Cx5H6upZ.js";import"./index-CF6nvs7O.js";import"./index-jUOJsozX.js";import"./component-BwGJxwYB.js";import"./index-DpRlw6vK.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BMzsbdcX.js";import"./index-DR8q1p73.js";import"./index-B1qErmAE.js";const v=[{label:e("Align text left"),value:"left",icon:f},{label:e("Align text center"),value:"center",icon:x},{label:e("Align text right"),value:"right",icon:h},{label:e("Justify text"),value:"justify",icon:y}],C=["left","center","right"];function i({className:s,value:n,onChange:l,options:o=C}){const r=p.useMemo(()=>v.filter(t=>o.includes(t.value)),[o]);return r.length?m.jsx(g,{isDeselectable:!0,__next40pxDefaultSize:!0,label:e("Text alignment"),className:c("block-editor-text-alignment-control",s),value:n,onChange:t=>{l(t===n?void 0:t)},children:r.map(t=>m.jsx(d,{value:t.value,icon:t.icon,label:t.label},t.value))}):null}i.__docgenInfo={description:`Control to facilitate text alignment selections.

@param {Object}   props           Component props.
@param {string}   props.className Class name to add to the control.
@param {string}   props.value     Currently selected text alignment.
@param {Function} props.onChange  Handles change in text alignment selection.
@param {string[]} props.options   Array of text alignment options to display.

@return {Element} Text alignment control.`,methods:[],displayName:"TextAlignmentControl",props:{options:{defaultValue:{value:"[ 'left', 'center', 'right' ]",computed:!1},required:!1}}};const ot={title:"BlockEditor/TextAlignmentControl",component:i,tags:["status-private"],parameters:{docs:{canvas:{sourceState:"shown"},description:{component:"Control to facilitate text alignment selections."}}},argTypes:{value:{control:{type:null},description:"Currently selected text alignment value.",table:{type:{summary:"string"}}},onChange:{action:"onChange",control:{type:null},description:"Handles change in text alignment selection.",table:{type:{summary:"function"}}},options:{control:"check",description:"Array of text alignment options to display.",options:["left","center","right","justify"],table:{type:{summary:"array"}}},className:{control:"text",description:"Class name to add to the control.",table:{type:{summary:"string"}}}}},a={render:function({onChange:n,...l}){const[o,r]=p.useState();return u(i,{...l,onChange:(...t)=>{n(...t),r(...t)},value:o})}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: function Template({
    onChange,
    ...args
  }) {
    const [value, setValue] = useState();
    return <TextAlignmentControl {...args} onChange={(...changeArgs) => {
      onChange(...changeArgs);
      setValue(...changeArgs);
    }} value={value} />;
  }
}`,...a.parameters?.docs?.source}}};export{a as Default,ot as default};
