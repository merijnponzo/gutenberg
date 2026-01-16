import{j as a,f as i}from"./iframe-8EAZKkpm.js";import{E as s}from"./component-DXhniZj_.js";import"./preload-helper-Zf8nSx-t.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./values-CtPxXHrl.js";import"./config-values-CkVNYk_w.js";import"./colors-values-BSq3yUT9.js";import"./component-CzfiJGTE.js";const k={component:s,title:"Components/Elevation",argTypes:{as:{control:{type:"text"}},borderRadius:{control:{type:"text"}}},tags:["status-experimental"],parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},c=o=>a("div",{style:{width:150,height:150,position:"relative"},children:a(s,{...o})}),n=o=>i("button",{style:{border:0,background:"transparent",width:150,height:150,position:"relative"},children:["Click me",a(s,{...o})]}),t=c.bind({});t.args={value:5};const e=n.bind({});e.args={...t.args,isInteractive:!0};const r=n.bind({});r.args={...t.args,hover:7,active:1,focus:10};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`args => {
  return <div style={{
    width: 150,
    height: 150,
    position: 'relative'
  }}>
            <Elevation {...args} />
        </div>;
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`args => {
  return <button style={{
    border: 0,
    background: 'transparent',
    width: 150,
    height: 150,
    position: 'relative'
  }}>
            Click me
            <Elevation {...args} />
        </button>;
}`,...e.parameters?.docs?.source},description:{story:"Enable the `isInteractive` prop to automatically generate values\nfor the hover/active/focus states.",...e.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`args => {
  return <button style={{
    border: 0,
    background: 'transparent',
    width: 150,
    height: 150,
    position: 'relative'
  }}>
            Click me
            <Elevation {...args} />
        </button>;
}`,...r.parameters?.docs?.source},description:{story:"You can also provide custom values for the hover/active/focus states\ninstead of using the `isInteractive` prop.",...r.parameters?.docs?.description}}};export{t as Default,r as WithCustomInteractive,e as WithInteractive,k as default};
