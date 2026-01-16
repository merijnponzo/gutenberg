import{r as c,j as m}from"./iframe-8EAZKkpm.js";import{R as a}from"./index-0Z5IUtc2.js";import"./preload-helper-Zf8nSx-t.js";import"./index-C2M1HtH8.js";import"./index-CgNIRpbm.js";import"./base-control-styles-BpcxPBU1.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-CjrGwnR-.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-DLSH3yDD.js";import"./component-CzfiJGTE.js";import"./component-BXxvc5D_.js";import"./hook-DX-4iDra.js";import"./values-CtPxXHrl.js";import"./get-valid-children-DrY2_Y3G.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";import"./context-Cy08FpOA.js";import"./index-Bo2Vpf4E.js";import"./use-responsive-value-897ekoG2.js";const G={component:a,title:"Components/Selection & Input/Common/RadioControl",id:"components-radiocontrol",argTypes:{onChange:{action:"onChange"},selected:{control:!1},label:{control:{type:"text"}},help:{control:{type:"text"}}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},n=({onChange:s,options:t,...i})=>{const[p,l]=c.useState(t?.[0]?.value);return m(a,{...i,selected:p,options:t,onChange:r=>{l(r),s(r)}})},o=n.bind({});o.args={label:"Post visibility",options:[{label:"Public",value:"public"},{label:"Private",value:"private"},{label:"Password Protected",value:"password"}]};const e=n.bind({});e.args={...o.args,options:[{label:"Public",value:"public",description:"Visible to everyone"},{label:"Private",value:"private",description:"Only visible to you"},{label:"Password Protected",value:"password",description:"Protected by a password"}]};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`({
  onChange,
  options,
  ...args
}) => {
  const [value, setValue] = useState(options?.[0]?.value);
  return <RadioControl {...args} selected={value} options={options} onChange={v => {
    setValue(v);
    onChange(v);
  }} />;
}`,...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`({
  onChange,
  options,
  ...args
}) => {
  const [value, setValue] = useState(options?.[0]?.value);
  return <RadioControl {...args} selected={value} options={options} onChange={v => {
    setValue(v);
    onChange(v);
  }} />;
}`,...e.parameters?.docs?.source}}};export{o as Default,e as WithOptionDescriptions,G as default};
