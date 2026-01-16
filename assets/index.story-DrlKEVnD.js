import{r as m,j as i}from"./iframe-8EAZKkpm.js";import{T as r}from"./index-BmcvKakL.js";import"./preload-helper-Zf8nSx-t.js";import"./index-C2M1HtH8.js";import"./index-CgNIRpbm.js";import"./base-control-styles-BpcxPBU1.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-CjrGwnR-.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-DLSH3yDD.js";import"./component-CzfiJGTE.js";import"./deprecated-36px-size-D8eD3A_0.js";import"./index-Bo2Vpf4E.js";const A={component:r,title:"Components/Selection & Input/Common/TextControl",id:"components-textcontrol",argTypes:{help:{control:{type:"text"}},label:{control:{type:"text"}},onChange:{action:"onChange"},value:{control:!1}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},a=({onChange:n,...s})=>{const[p,l]=m.useState("");return i(r,{__next40pxDefaultSize:!0,...s,value:p,onChange:o=>{l(o),n(o)}})},e=a.bind({});e.args={__next40pxDefaultSize:!0,placeholder:"Placeholder"};const t=a.bind({});t.args={...e.args,label:"Label Text",help:"Help text to explain the input."};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [value, setValue] = useState('');
  return <TextControl __next40pxDefaultSize {...args} value={value} onChange={v => {
    setValue(v);
    onChange(v);
  }} />;
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [value, setValue] = useState('');
  return <TextControl __next40pxDefaultSize {...args} value={value} onChange={v => {
    setValue(v);
    onChange(v);
  }} />;
}`,...t.parameters?.docs?.source}}};export{e as Default,t as WithLabelAndHelpText,A as default};
