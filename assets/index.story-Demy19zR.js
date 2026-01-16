import{r as p,j as m}from"./iframe-8EAZKkpm.js";import{T as o}from"./index-BeGFQTQ6.js";import"./preload-helper-Zf8nSx-t.js";import"./index-C2M1HtH8.js";import"./index-CgNIRpbm.js";import"./base-control-styles-BpcxPBU1.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-CjrGwnR-.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-DLSH3yDD.js";import"./component-CzfiJGTE.js";const I={component:o,title:"Components/Selection & Input/Common/TextareaControl",id:"components-textareacontrol",argTypes:{onChange:{action:"onChange"},label:{control:{type:"text"}},help:{control:{type:"text"}},value:{control:!1}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},l=({onChange:r,...a})=>{const[n,s]=p.useState("");return m(o,{...a,value:n,onChange:t=>{s(t),r(t)}})},e=l.bind({});e.args={label:"Text",help:"Enter some text",placeholder:"Placeholder"};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [value, setValue] = useState('');
  return <TextareaControl {...args} value={value} onChange={v => {
    setValue(v);
    onChange(v);
  }} />;
}`,...e.parameters?.docs?.source}}};export{e as Default,I as default};
