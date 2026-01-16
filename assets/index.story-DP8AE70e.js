import{r as i,a as f,j as s,c as g}from"./iframe-8EAZKkpm.js";import{f as h}from"./focus.module-DHbSX7ps.js";import{I as p}from"./index-DZte2vz5.js";import{F as x}from"./FieldControl-B6SzzyKQ.js";import"./preload-helper-Zf8nSx-t.js";import"./resets.module-DQfHskxl.js";import"./useStableCallback-DPIIr8gD.js";import"./useRenderElement-DFqO_SD_.js";import"./useIsoLayoutEffect-BlXL2w1O.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./useBaseUiId-CBwEHvGA.js";const y=i.forwardRef(function(a,o){return f.jsx(x,{ref:o,...a})}),I="_input_8s536_4",S={input:I},b=i.forwardRef(function({className:a,size:o="default",prefix:l,suffix:u,style:d,...n},m){return s(p,{className:g(h["outset-ring--focus-within"],a),style:d,size:o,visuallyDisabled:n.disabled,prefix:l,suffix:u,children:s(y,{ref:m,className:S.input,...n})})}),E={title:"Design System/Components/Form/Primitives/Input",component:b,argTypes:{defaultValue:{control:!1},onValueChange:{action:"onValueChange"},value:{control:!1},type:{control:"text"}}},r={args:{placeholder:"Placeholder"}},e={args:{placeholder:"username",prefix:s(p.Slot,{children:"@"})}},t={args:{...r.args,disabled:!0}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Placeholder'
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'username',
    prefix: <InputLayout.Slot>@</InputLayout.Slot>
  }
}`,...e.parameters?.docs?.source},description:{story:"The `InputLayout.Slot` component can be used to add standard padding in\nthe `prefix` or `suffix` slot.",...e.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  }
}`,...t.parameters?.docs?.source}}};export{r as Default,t as Disabled,e as WithPrefix,E as default};
