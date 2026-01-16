import{j as p}from"./iframe-8EAZKkpm.js";import{M as m,a as u}from"./index-KQ5xqaWn.js";import{S as c}from"./index-Bu9DZTfM.js";import{m as d}from"./more-Cd5v52aq.js";import{l as a}from"./link-B1vmuGEy.js";import{c as l}from"./check-C_GFZYoR.js";import"./preload-helper-Zf8nSx-t.js";import"./index-BfkDvmD8.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";const H={component:m,title:"Components/Actions/MenuItem",id:"components-menuitem",argTypes:{children:{control:!1},icon:{control:{type:"select"},options:["check","link","more"],mapping:{check:l,link:a,more:d}}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},s=i=>p(u,{children:p(m,{...i,children:"Menu Item 1"})}),e=s.bind({}),r=s.bind({});r.args={...e.args,isSelected:!0,role:"menuitemcheckbox"};const o=s.bind({});o.args={...e.args,icon:a,iconPosition:"left"};const t=s.bind({});t.args={...e.args,info:"Menu Item description"};const n=s.bind({});n.args={...e.args,suffix:p(c,{shortcut:"Ctrl+M"})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`props => {
  return <MenuGroup>
            <MenuItem {...props}>Menu Item 1</MenuItem>
        </MenuGroup>;
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`props => {
  return <MenuGroup>
            <MenuItem {...props}>Menu Item 1</MenuItem>
        </MenuGroup>;
}`,...r.parameters?.docs?.source},description:{story:'When the `role` prop is either `"menuitemcheckbox"` or `"menuitemradio"`, the\n`isSelected` prop should be used so screen readers can tell which item is currently selected.',...r.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`props => {
  return <MenuGroup>
            <MenuItem {...props}>Menu Item 1</MenuItem>
        </MenuGroup>;
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`props => {
  return <MenuGroup>
            <MenuItem {...props}>Menu Item 1</MenuItem>
        </MenuGroup>;
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`props => {
  return <MenuGroup>
            <MenuItem {...props}>Menu Item 1</MenuItem>
        </MenuGroup>;
}`,...n.parameters?.docs?.source}}};export{e as Default,r as IsSelected,o as WithIcon,t as WithInfo,n as WithSuffix,H as default};
