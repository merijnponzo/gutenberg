import{j as i,f}from"./iframe-8EAZKkpm.js";import{B as c}from"./index-BfkDvmD8.js";import{w as y}from"./wordpress-B_mK1KDg.js";import{f as g,a as x}from"./format-italic-CN39K__e.js";import{l}from"./link-B1vmuGEy.js";import{m as _}from"./more-Cd5v52aq.js";import"./preload-helper-Zf8nSx-t.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";const M={title:"Components/Actions/Button",id:"components-button",component:c,argTypes:{"aria-pressed":{control:{type:"select"},description:'Indicates the current "pressed" state, implying it is a toggle button. Implicitly set by `isPressed`, but takes precedence if both are provided.',options:[void 0,"true","false","mixed"],table:{type:{summary:'boolean | "true" | "false" | "mixed"'}}},href:{type:{name:"string",required:!1}},icon:{control:{type:"select"},options:["wordpress","link","more"],mapping:{wordpress:y,link:l,more:_}}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},t=u=>i(c,{__next40pxDefaultSize:!0,...u}),e=t.bind({});e.args={children:"Code is poetry"};const r=t.bind({});r.args={...e.args,variant:"primary"};const o=t.bind({});o.args={...e.args,variant:"secondary"};const a=t.bind({});a.args={...e.args,variant:"tertiary"};const s=t.bind({});s.args={...e.args,variant:"link"};const n=t.bind({});n.args={...e.args,isDestructive:!0};const p=t.bind({});p.args={label:"Code is poetry",icon:"wordpress"};const m=()=>f(({children:d})=>i("div",{style:{display:"inline-flex"},children:d}),{children:[i(c,{__next40pxDefaultSize:!0,icon:g,label:"Bold"}),i(c,{__next40pxDefaultSize:!0,icon:x,label:"Italic"}),i(c,{__next40pxDefaultSize:!0,icon:l,label:"Link"})]});e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`props => {
  return <Button __next40pxDefaultSize {...props}></Button>;
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`props => {
  return <Button __next40pxDefaultSize {...props}></Button>;
}`,...r.parameters?.docs?.source},description:{story:`Primary buttons stand out with bold color fills, making them distinct
from the background. Since they naturally draw attention, each layout should contain
only one primary button to guide users toward the most important action.`,...r.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`props => {
  return <Button __next40pxDefaultSize {...props}></Button>;
}`,...o.parameters?.docs?.source},description:{story:"Secondary buttons complement primary buttons. Use them for standard actions that may appear alongside a primary action.",...o.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`props => {
  return <Button __next40pxDefaultSize {...props}></Button>;
}`,...a.parameters?.docs?.source},description:{story:"Tertiary buttons have minimal emphasis. Use them sparingly to subtly highlight an action.",...a.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`props => {
  return <Button __next40pxDefaultSize {...props}></Button>;
}`,...s.parameters?.docs?.source},description:{story:`Link buttons have low emphasis and blend into the page, making them suitable for supplementary actions,
especially those involving navigation away from the current view.`,...s.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`props => {
  return <Button __next40pxDefaultSize {...props}></Button>;
}`,...n.parameters?.docs?.source},description:{story:"Use this variant for irreversible actions. Apply sparingly and only for actions with significant impact.",...n.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`props => {
  return <Button __next40pxDefaultSize {...props}></Button>;
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const GroupContainer = ({
    children
  }: {
    children: ReactNode;
  }) => <div style={{
    display: 'inline-flex'
  }}>{children}</div>;
  return <GroupContainer>
            <Button __next40pxDefaultSize icon={formatBold} label="Bold" />
            <Button __next40pxDefaultSize icon={formatItalic} label="Italic" />
            <Button __next40pxDefaultSize icon={link} label="Link" />
        </GroupContainer>;
}`,...m.parameters?.docs?.source}}};export{e as Default,m as GroupedIcons,p as Icon,n as IsDestructive,s as Link,r as Primary,o as Secondary,a as Tertiary,M as default};
