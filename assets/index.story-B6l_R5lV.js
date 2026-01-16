import{j as n}from"./iframe-8EAZKkpm.js";import{I as m}from"./index-BYt0gLO6.js";import{S as i}from"./index-CrDgcSVS.js";import{w as l}from"./wordpress-B_mK1KDg.js";import"./preload-helper-Zf8nSx-t.js";import"./index-B1qErmAE.js";import"./index-DGgug5bm.js";import"./default-i18n-DPbERzeR.js";import"./serialize-UE4CnlZK.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-COZNoWH5.js";import"./index-CK8hcbFu.js";import"./index-BfkDvmD8.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./index-BtJmv7lM.js";import"./component-CzfiJGTE.js";import"./index-6N23WVwZ.js";const G={title:"Components/Feedback/Snackbar",id:"components-snackbar",component:i,argTypes:{as:{control:!1},onRemove:{action:"onRemove",control:!1},onDismiss:{action:"onDismiss",control:!1},listRef:{control:!1}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},t=({children:c,...p})=>n(i,{...p,children:c}),r=t.bind({});r.args={children:"Use Snackbars to communicate low priority, non-interruptive messages to the user."};const o=t.bind({});o.args={actions:[{label:"Open WP.org",url:"https://wordpress.org"}],children:"Use Snackbars with an action link to an external page."};const e=t.bind({});e.args={children:"Add an icon to make your snackbar stand out",icon:n(m,{style:{fill:"currentcolor"},icon:l})};const a=t.bind({});a.args={children:"Add a cross to explicitly close the snackbar, and do not hide it automatically",explicitDismiss:!0};const s=t.bind({});s.args={actions:[{label:"Open WP.org",url:"https://wordpress.org"}],children:"Add an action and a cross to explicitly close the snackbar, and do not hide it automatically",explicitDismiss:!0};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`({
  children,
  ...props
}) => {
  return <Snackbar {...props}>{children}</Snackbar>;
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`({
  children,
  ...props
}) => {
  return <Snackbar {...props}>{children}</Snackbar>;
}`,...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`({
  children,
  ...props
}) => {
  return <Snackbar {...props}>{children}</Snackbar>;
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`({
  children,
  ...props
}) => {
  return <Snackbar {...props}>{children}</Snackbar>;
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`({
  children,
  ...props
}) => {
  return <Snackbar {...props}>{children}</Snackbar>;
}`,...s.parameters?.docs?.source}}};export{r as Default,s as WithActionAndExplicitDismiss,o as WithActions,a as WithExplicitDismiss,e as WithIcon,G as default};
