import{r as d,j as p}from"./iframe-8EAZKkpm.js";import{T as i}from"./component-BoJOobFz.js";import{T as c}from"./component-DPh-FIbF.js";import{T as u}from"./component-5oI39z3r.js";import{f as b,a as C}from"./format-uppercase-D_32MqLe.js";import"./preload-helper-Zf8nSx-t.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./index-CizcxelG.js";import"./index-CgNIRpbm.js";import"./base-control-styles-BpcxPBU1.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-CjrGwnR-.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-DLSH3yDD.js";import"./component-CzfiJGTE.js";import"./index-C2M1HtH8.js";import"./default-i18n-DPbERzeR.js";import"./index-DhQN_Ts6.js";import"./radio-group-Cnd5oeGn.js";import"./ITI7HKP4-CgE8o5zb.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./P2CTZE2T-BCk0_KPX.js";import"./NLEBE274-B9rcNWas.js";import"./use-controlled-value-bLr3dyfm.js";import"./use-animated-offset-rect-OU7hpvWF.js";import"./index-CF6nvs7O.js";import"./index-jUOJsozX.js";import"./deprecated-36px-size-D8eD3A_0.js";import"./index-Bo2Vpf4E.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";const ce={component:u,subcomponents:{ToggleGroupControlOption:c,ToggleGroupControlOptionIcon:i},title:"Components/Selection & Input/Common/ToggleGroupControl",id:"components-togglegroupcontrol",argTypes:{help:{control:{type:"text"}},onChange:{action:"onChange"},value:{control:!1}},tags:["status-experimental"],parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},s=({onChange:e,...n})=>{const[g,h]=d.useState();return p(u,{__next40pxDefaultSize:!0,...n,onChange:(...l)=>{h(...l),e?.(...l)},value:g})},m=({value:e,...n})=>p(c,{value:e,...n},e),f=({value:e,...n})=>p(i,{value:e,...n},e),r=s.bind({});r.args={children:[{value:"left",label:"Left"},{value:"center",label:"Center"},{value:"right",label:"Right"},{value:"justify",label:"Justify"}].map(m),isBlock:!0,label:"Label"};const t=s.bind({});t.args={...r.args,children:[{value:"asc",label:"A→Z","aria-label":"Ascending",showTooltip:!0},{value:"desc",label:"Z→A","aria-label":"Descending",showTooltip:!0}].map(m)};const o=s.bind({});o.args={...r.args,children:[{value:"uppercase",label:"Uppercase",icon:b},{value:"lowercase",label:"Lowercase",icon:C}].map(f),isBlock:!1};const a=s.bind({});a.args={...o.args,isDeselectable:!0};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`({
  onChange,
  ...props
}) => {
  const [value, setValue] = useState<ToggleGroupControlProps['value']>();
  return <ToggleGroupControl __next40pxDefaultSize {...props} onChange={(...changeArgs) => {
    setValue(...changeArgs);
    onChange?.(...changeArgs);
  }} value={value} />;
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`({
  onChange,
  ...props
}) => {
  const [value, setValue] = useState<ToggleGroupControlProps['value']>();
  return <ToggleGroupControl __next40pxDefaultSize {...props} onChange={(...changeArgs) => {
    setValue(...changeArgs);
    onChange?.(...changeArgs);
  }} value={value} />;
}`,...t.parameters?.docs?.source},description:{story:"A tooltip can be shown for each option by enabling the `showTooltip` prop.\nThe `aria-label` will be used in the tooltip if provided. Otherwise, the\n`label` will be used.",...t.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`({
  onChange,
  ...props
}) => {
  const [value, setValue] = useState<ToggleGroupControlProps['value']>();
  return <ToggleGroupControl __next40pxDefaultSize {...props} onChange={(...changeArgs) => {
    setValue(...changeArgs);
    onChange?.(...changeArgs);
  }} value={value} />;
}`,...o.parameters?.docs?.source},description:{story:"The `ToggleGroupControlOptionIcon` component can be used for icon options. A `label` is required\non each option for accessibility, which will be shown in a tooltip.",...o.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`({
  onChange,
  ...props
}) => {
  const [value, setValue] = useState<ToggleGroupControlProps['value']>();
  return <ToggleGroupControl __next40pxDefaultSize {...props} onChange={(...changeArgs) => {
    setValue(...changeArgs);
    onChange?.(...changeArgs);
  }} value={value} />;
}`,...a.parameters?.docs?.source},description:{story:"When the `isDeselectable` prop is true, the option can be deselected by clicking on it again.",...a.parameters?.docs?.description}}};export{r as Default,a as Deselectable,o as WithIcons,t as WithTooltip,ce as default};
