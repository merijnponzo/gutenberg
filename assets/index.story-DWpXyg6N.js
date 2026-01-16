import{r as m,j as i}from"./iframe-8EAZKkpm.js";import{T as r}from"./index-Bg__ixAn.js";import"./preload-helper-Zf8nSx-t.js";import"./index-C2M1HtH8.js";import"./index-DjQgeR9Z.js";import"./index-CgNIRpbm.js";import"./base-control-styles-BpcxPBU1.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-CjrGwnR-.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-DLSH3yDD.js";import"./component-CzfiJGTE.js";import"./component-DrrAy6We.js";import"./hook-Czzeq4S5.js";import"./context-Cy08FpOA.js";import"./index-Bo2Vpf4E.js";import"./use-responsive-value-897ekoG2.js";import"./component-96HaOQFt.js";import"./hook-DX-4iDra.js";import"./values-CtPxXHrl.js";import"./get-valid-children-DrY2_Y3G.js";import"./component-CSiKPn9W.js";const M={title:"Components/Selection & Input/Common/ToggleControl",id:"components-togglecontrol",component:r,argTypes:{checked:{control:!1},help:{control:{type:"text"}},label:{control:{type:"text"}},onChange:{action:"onChange"}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},n=({onChange:s,...p})=>{const[a,c]=m.useState(!0);return i(r,{...p,checked:a,onChange:(...t)=>{c(...t),s(...t)}})},e=n.bind({});e.args={label:"Enable something"};const o=n.bind({});o.args={...e.args,help:"This is some help text."};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`({
  onChange,
  ...props
}) => {
  const [checked, setChecked] = useState(true);
  return <ToggleControl {...props} checked={checked} onChange={(...changeArgs) => {
    setChecked(...changeArgs);
    onChange(...changeArgs);
  }} />;
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`({
  onChange,
  ...props
}) => {
  const [checked, setChecked] = useState(true);
  return <ToggleControl {...props} checked={checked} onChange={(...changeArgs) => {
    setChecked(...changeArgs);
    onChange(...changeArgs);
  }} />;
}`,...o.parameters?.docs?.source}}};export{e as Default,o as WithHelpText,M as default};
