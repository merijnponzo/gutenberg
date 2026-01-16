import{a as l,c as p,r as c,j as u}from"./iframe-8EAZKkpm.js";import{a as e}from"./default-i18n-DPbERzeR.js";import{c as f}from"./component-Dz-YzptX.js";import{c as d}from"./component-BhUtOQk0.js";import{r as g}from"./reset-BR-ZjzdT.js";import{f as x,a as C}from"./format-uppercase-D_32MqLe.js";import{f as h}from"./format-capitalize-MxgBzOHF.js";import"./preload-helper-Zf8nSx-t.js";import"./index-CizcxelG.js";import"./component-BVYDDk7I.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-CK8hcbFu.js";import"./deprecated-36px-size-DgohxwDl.js";import"./component-IHo9DoAt.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-BH12THzy.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-DhQN_Ts6.js";import"./radio-group-Cnd5oeGn.js";import"./ITI7HKP4-CgE8o5zb.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./P2CTZE2T-BCk0_KPX.js";import"./NLEBE274-B9rcNWas.js";import"./use-controlled-value-Cx5H6upZ.js";import"./index-CF6nvs7O.js";import"./index-jUOJsozX.js";import"./component-BwGJxwYB.js";import"./index-DpRlw6vK.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BMzsbdcX.js";import"./index-DR8q1p73.js";import"./index-B1qErmAE.js";const _=[{label:e("None"),value:"none",icon:g},{label:e("Uppercase"),value:"uppercase",icon:x},{label:e("Lowercase"),value:"lowercase",icon:C},{label:e("Capitalize"),value:"capitalize",icon:h}];function n({className:s,value:r,onChange:a}){return l.jsx(f,{isDeselectable:!0,__next40pxDefaultSize:!0,label:e("Letter case"),className:p("block-editor-text-transform-control",s),value:r,onChange:t=>{a(t===r?void 0:t)},children:_.map(t=>l.jsx(d,{value:t.value,icon:t.icon,label:t.label},t.value))})}n.__docgenInfo={description:`Control to facilitate text transform selections.

@param {Object}   props           Component props.
@param {string}   props.className Class name to add to the control.
@param {string}   props.value     Currently selected text transform.
@param {Function} props.onChange  Handles change in text transform selection.

@return {Element} Text transform control.`,methods:[],displayName:"TextTransformControl"};const ot={title:"BlockEditor/TextTransformControl",component:n,parameters:{docs:{canvas:{sourceState:"shown"},description:{component:"Control to facilitate text transformation selections."}}},argTypes:{onChange:{action:"onChange",control:{type:null},description:"Handles change in text transform selection.",table:{type:{summary:"function"}}},className:{control:{type:"text"},description:"Class name to add to the control.",table:{type:{summary:"string"}}},value:{control:{type:null},description:"Currently selected text transform.",table:{type:{summary:"string"}}}}},o={render:function({onChange:r,...a}){const[t,i]=c.useState();return u(n,{...a,onChange:(...m)=>{r(...m),i(...m)},value:t})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: function Template({
    onChange,
    ...args
  }) {
    const [value, setValue] = useState();
    return <TextTransformControl {...args} onChange={(...changeArgs) => {
      onChange(...changeArgs);
      setValue(...changeArgs);
    }} value={value} />;
  }
}`,...o.parameters?.docs?.source}}};export{o as Default,ot as default};
