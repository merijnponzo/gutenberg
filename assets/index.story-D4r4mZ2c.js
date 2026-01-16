import{r as d,j as h}from"./iframe-8EAZKkpm.js";import{U as g,C as v}from"./index-H_tujzmD.js";import"./preload-helper-Zf8nSx-t.js";import"./index-Bo2Vpf4E.js";import"./default-i18n-DPbERzeR.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./index-DFn5yQze.js";import"./index-CizcxelG.js";import"./index-DhC1P3KA.js";import"./index-C2M1HtH8.js";import"./input-base-c_5WHtX4.js";import"./component-Ca7vI7RK.js";import"./context-Cy08FpOA.js";import"./use-responsive-value-897ekoG2.js";import"./space-CjrGwnR-.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";import"./component-DOXqNcUb.js";import"./hook-CyCpyPsf.js";import"./names-BarMHYgS.js";import"./config-values-CkVNYk_w.js";import"./colors-values-BSq3yUT9.js";import"./index-CWa7Pedq.js";import"./hook-CU8NIJNH.js";import"./values-CtPxXHrl.js";import"./base-control-styles-BpcxPBU1.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./rtl-Ba76vBsq.js";import"./component-DLSH3yDD.js";import"./use-deprecated-props-BokcF_Hx.js";import"./use-gesture-react.esm-DJWtDY94.js";import"./actions-elSjqZJg.js";import"./with-ignore-ime-events-BK39a-UH.js";import"./index-CgNIRpbm.js";import"./deprecated-36px-size-D8eD3A_0.js";import"./index-BfkDvmD8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./component-DlgZOL0Q.js";import"./component-96HaOQFt.js";import"./hook-DX-4iDra.js";import"./get-valid-children-DrY2_Y3G.js";import"./plus-ByWgujUf.js";import"./reset-BR-ZjzdT.js";import"./strings-CD_v4-GZ.js";import"./index-DAjBkLea.js";import"./use-controlled-state-97sVGsDz.js";const{fn:s}=__STORYBOOK_MODULE_TEST__,Ve={component:g,title:"Components/Selection & Input/Common/UnitControl",id:"components-unitcontrol",argTypes:{__unstableInputWidth:{control:{type:"text"}},__unstableStateReducer:{control:!1},onChange:{control:!1},onUnitChange:{control:!1},prefix:{control:{type:"text"}},value:{control:!1}},tags:["status-experimental"],args:{onChange:s(),onUnitChange:s(),onFocus:s(),onBlur:s()},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},i=({onChange:p,...u})=>{const[l,m]=d.useState("10px");return h(g,{__next40pxDefaultSize:!0,...u,value:l,onChange:(a,c)=>{m(a),p?.(a,c)}})},e=i.bind({});e.args={label:"Label",__next40pxDefaultSize:!0};const t=i.bind({});t.args={...e.args,isPressEnterToChange:!0};const n=i.bind({});n.args={...e.args,min:0,max:100,step:"any",label:"Custom label"};const r=i.bind({});r.args={...e.args,units:v.slice(0,1)};const o=({onChange:p,...u})=>{const[l,m]=d.useState("80km");return h(g,{__next40pxDefaultSize:!0,...u,value:l,onChange:(a,c)=>{m(a),p?.(a,c)}})};o.args={...e.args,isResetValueOnUnitChange:!0,min:0,units:[{value:"km",label:"km",default:1},{value:"mi",label:"mi",default:1},{value:"m",label:"m",default:1e3},{value:"yd",label:"yd",default:1760}]};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [value, setValue] = useState<string | undefined>('10px');
  return <UnitControl __next40pxDefaultSize {...args} value={value} onChange={(v, extra) => {
    setValue(v);
    onChange?.(v, extra);
  }} />;
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [value, setValue] = useState<string | undefined>('10px');
  return <UnitControl __next40pxDefaultSize {...args} value={value} onChange={(v, extra) => {
    setValue(v);
    onChange?.(v, extra);
  }} />;
}`,...t.parameters?.docs?.source},description:{story:"If the `isPressEnterToChange` prop is set to `true`, the `onChange` callback\nwill not fire while a new value is typed in the input field (you can verify this\nbehavior by inspecting the console's output).",...t.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [value, setValue] = useState<string | undefined>('10px');
  return <UnitControl __next40pxDefaultSize {...args} value={value} onChange={(v, extra) => {
    setValue(v);
    onChange?.(v, extra);
  }} />;
}`,...n.parameters?.docs?.source},description:{story:"Most of `NumberControl`'s props can be passed to `UnitControl`, and they will\naffect its numeric input field.",...n.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [value, setValue] = useState<string | undefined>('10px');
  return <UnitControl __next40pxDefaultSize {...args} value={value} onChange={(v, extra) => {
    setValue(v);
    onChange?.(v, extra);
  }} />;
}`,...r.parameters?.docs?.source},description:{story:"When only one unit is available, the unit selection dropdown becomes static text.",...r.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [value, setValue] = useState<string | undefined>('80km');
  return <UnitControl __next40pxDefaultSize {...args} value={value} onChange={(v, extra) => {
    setValue(v);
    onChange?.(v, extra);
  }} />;
}`,...o.parameters?.docs?.source},description:{story:"It is possible to pass a custom list of units. Every time the unit changes,\nif the `isResetValueOnUnitChange` is set to `true`, the input's quantity is\nreset to the new unit's default value.",...o.parameters?.docs?.description}}};export{e as Default,t as PressEnterToChange,n as TweakingTheNumberInput,o as WithCustomUnits,r as WithSingleUnit,Ve as default};
