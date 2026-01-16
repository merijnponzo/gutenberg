import{j as n}from"./iframe-8EAZKkpm.js";import{I as a}from"./index-DZte2vz5.js";import"./preload-helper-Zf8nSx-t.js";import"./resets.module-DQfHskxl.js";const m={title:"Design System/Components/Form/Primitives/InputLayout",component:a,subcomponents:{Slot:a.Slot}},s={args:{}},e={args:{prefix:n("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:"100%",aspectRatio:"1 / 1",background:"#eee"},children:"$"})}},r={args:{prefix:n(a.Slot,{children:"https://"})}},o={args:{size:"compact"}},t={args:{size:"small"}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...s.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    prefix: <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      aspectRatio: '1 / 1',
      background: '#eee'
    }}>
                $
            </div>
  }
}`,...e.parameters?.docs?.source},description:{story:"By default, the `prefix` and `suffix` slots are rendered with no padding.",...e.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    prefix: <InputLayout.Slot>https://</InputLayout.Slot>
  }
}`,...r.parameters?.docs?.source},description:{story:'The `InputLayout.Slot` component can be used to add standard padding in\nthe `prefix` or `suffix` slot.\n\nThe `padding="minimal"` setting will work best when the slot content is a button or icon.',...r.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'compact'
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'small'
  }
}`,...t.parameters?.docs?.source},description:{story:"The `small` size is intended only for rare cases like the trigger\nbutton of a low-profile `select` element.",...t.parameters?.docs?.description}}};export{o as Compact,s as Default,t as Small,r as WithPaddedPrefix,e as WithPrefix,m as default};
