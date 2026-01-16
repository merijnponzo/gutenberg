import{a as s,c as p,r as c,j as d}from"./iframe-8EAZKkpm.js";import{a as n,i as u}from"./default-i18n-DPbERzeR.js";import{c as g}from"./component-Dz-YzptX.js";import{c as h}from"./component-BhUtOQk0.js";import{t as C,a as f}from"./text-vertical-DS9OUUFw.js";import"./preload-helper-Zf8nSx-t.js";import"./index-CizcxelG.js";import"./component-BVYDDk7I.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-CK8hcbFu.js";import"./deprecated-36px-size-DgohxwDl.js";import"./component-IHo9DoAt.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-BH12THzy.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-DhQN_Ts6.js";import"./radio-group-Cnd5oeGn.js";import"./ITI7HKP4-CgE8o5zb.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./P2CTZE2T-BCk0_KPX.js";import"./NLEBE274-B9rcNWas.js";import"./use-controlled-value-Cx5H6upZ.js";import"./index-CF6nvs7O.js";import"./index-jUOJsozX.js";import"./component-BwGJxwYB.js";import"./index-DpRlw6vK.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BMzsbdcX.js";import"./index-DR8q1p73.js";import"./index-B1qErmAE.js";const v=[{label:n("Horizontal"),value:"horizontal-tb",icon:C},{label:n("Vertical"),value:u()?"vertical-lr":"vertical-rl",icon:f}];function a({className:i,value:e,onChange:r}){return s.jsx(g,{isDeselectable:!0,__next40pxDefaultSize:!0,label:n("Orientation"),className:p("block-editor-writing-mode-control",i),value:e,onChange:t=>{r(t===e?void 0:t)},children:v.map(t=>s.jsx(h,{value:t.value,icon:t.icon,label:t.label},t.value))})}a.__docgenInfo={description:`Control to facilitate writing mode selections.

@param {Object}   props           Component props.
@param {string}   props.className Class name to add to the control.
@param {string}   props.value     Currently selected writing mode.
@param {Function} props.onChange  Handles change in the writing mode selection.

@return {Element} Writing Mode control.`,methods:[],displayName:"WritingModeControl"};const tt={title:"BlockEditor/WritingModeControl",component:a,parameters:{docs:{canvas:{sourceState:"shown"},description:{component:"Control to facilitate writing mode selections."}}},argTypes:{value:{control:{type:null},description:"Currently selected writing mode."},className:{control:"text",description:"Class name to add to the control."},onChange:{action:"onChange",control:{type:null},description:"Handles change in the writing mode selection."}}},o={render:function({onChange:e,...r}){const[t,m]=c.useState();return d(a,{...r,onChange:(...l)=>{e(...l),m(...l)},value:t})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: function Template({
    onChange,
    ...args
  }) {
    const [value, setValue] = useState();
    return <WritingModeControl {...args} onChange={(...changeArgs) => {
      onChange(...changeArgs);
      setValue(...changeArgs);
    }} value={value} />;
  }
}`,...o.parameters?.docs?.source}}};export{o as Default,tt as default};
