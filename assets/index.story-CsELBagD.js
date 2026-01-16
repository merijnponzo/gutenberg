import{f as s,j as e,r as p,F as c}from"./iframe-8EAZKkpm.js";import{a as n,M as r}from"./index-KQ5xqaWn.js";import{M as l}from"./index-CUkzeLGi.js";import"./preload-helper-Zf8nSx-t.js";import"./index-Bu9DZTfM.js";import"./index-BfkDvmD8.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";import"./check-C_GFZYoR.js";const K={title:"Components/Actions/MenuGroup",component:n,id:"components-menugroup",argTypes:{children:{control:!1}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},d=a=>s(n,{...a,children:[e(r,{children:"Menu Item 1"}),e(r,{children:"Menu Item 2"})]}),t=d.bind({}),M=a=>{const[i,u]=p.useState("visual");return s(c,{children:[s(n,{label:"View",children:[e(r,{children:"Top Toolbar"}),e(r,{children:"Spotlight Mode"}),e(r,{children:"Distraction Free"})]}),e(n,{...a,children:e(l,{choices:[{value:"visual",label:"Visual editor"},{value:"text",label:"Code editor"}],value:i,onSelect:m=>u(m),onHover:()=>{}})})]})},o=M.bind({});o.args={...t.args,hideSeparator:!1,label:"Editor"};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => {
  return <MenuGroup {...args}>
            <MenuItem>Menu Item 1</MenuItem>
            <MenuItem>Menu Item 2</MenuItem>
        </MenuGroup>;
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`args => {
  const [mode, setMode] = useState('visual');
  const choices = [{
    value: 'visual',
    label: 'Visual editor'
  }, {
    value: 'text',
    label: 'Code editor'
  }];
  return <>
            <MenuGroup label="View">
                <MenuItem>Top Toolbar</MenuItem>
                <MenuItem>Spotlight Mode</MenuItem>
                <MenuItem>Distraction Free</MenuItem>
            </MenuGroup>
            <MenuGroup {...args}>
                <MenuItemsChoice choices={choices} value={mode} onSelect={(newMode: string) => setMode(newMode)} onHover={() => {}} />
            </MenuGroup>
        </>;
}`,...o.parameters?.docs?.source},description:{story:`When other menu items exist above or below a MenuGroup, the group
should have a divider line between it and the adjacent item.`,...o.parameters?.docs?.description}}};export{t as Default,o as WithSeparator,K as default};
