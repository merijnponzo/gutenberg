import{a as l,c,r as m,j as u}from"./iframe-8EAZKkpm.js";import{a as o}from"./default-i18n-DPbERzeR.js";import{c as d}from"./component-Dz-YzptX.js";import{c as f}from"./component-BhUtOQk0.js";import{r as g}from"./reset-BR-ZjzdT.js";import{f as x}from"./format-underline-W6e90939.js";import{f as h}from"./format-strikethrough-DUGNy6vh.js";import"./preload-helper-Zf8nSx-t.js";import"./index-CizcxelG.js";import"./component-BVYDDk7I.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-CK8hcbFu.js";import"./deprecated-36px-size-DgohxwDl.js";import"./component-IHo9DoAt.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-BH12THzy.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-DhQN_Ts6.js";import"./radio-group-Cnd5oeGn.js";import"./ITI7HKP4-CgE8o5zb.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./P2CTZE2T-BCk0_KPX.js";import"./NLEBE274-B9rcNWas.js";import"./use-controlled-value-Cx5H6upZ.js";import"./index-CF6nvs7O.js";import"./index-jUOJsozX.js";import"./component-BwGJxwYB.js";import"./index-DpRlw6vK.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BMzsbdcX.js";import"./index-DR8q1p73.js";import"./index-B1qErmAE.js";const C=[{label:o("None"),value:"none",icon:g},{label:o("Underline"),value:"underline",icon:x},{label:o("Strikethrough"),value:"line-through",icon:h}];function i({value:r,onChange:n,className:a}){return l.jsx(d,{isDeselectable:!0,__next40pxDefaultSize:!0,label:o("Decoration"),className:c("block-editor-text-decoration-control",a),value:r,onChange:t=>{n(t===r?void 0:t)},children:C.map(t=>l.jsx(f,{value:t.value,icon:t.icon,label:t.label},t.value))})}i.__docgenInfo={description:`Control to facilitate text decoration selections.

@param {Object}   props           Component props.
@param {string}   props.value     Currently selected text decoration.
@param {Function} props.onChange  Handles change in text decoration selection.
@param {string}   props.className Additional class name to apply.

@return {Element} Text decoration control.`,methods:[],displayName:"TextDecorationControl"};const ot={title:"BlockEditor/TextDecorationControl",component:i,parameters:{docs:{canvas:{sourceState:"shown"},description:{component:"Control to facilitate text decoration selections."}}},argTypes:{value:{control:{type:null},description:"Currently selected text decoration.",table:{type:{summary:"string"}}},onChange:{action:"onChange",control:{type:null},description:"Handles change in text decoration selection.",table:{type:{summary:"function"}}},className:{control:"text",description:"Additional class name to apply.",table:{type:{summary:"string"}}}}},e={render:function({onChange:n,...a}){const[t,p]=m.useState();return u(i,{...a,onChange:(...s)=>{n(...s),p(...s)},value:t})}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: function Template({
    onChange,
    ...args
  }) {
    const [value, setValue] = useState();
    return <TextDecorationControl {...args} onChange={(...changeArgs) => {
      onChange(...changeArgs);
      setValue(...changeArgs);
    }} value={value} />;
  }
}`,...e.parameters?.docs?.source}}};export{e as Default,ot as default};
