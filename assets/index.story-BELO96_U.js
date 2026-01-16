import{r as d,j as t,f as m,F as S}from"./iframe-8EAZKkpm.js";import{S as s}from"./index-DYvkbtVl.js";import{I as g}from"./input-prefix-wrapper-COgznzwt.js";import"./preload-helper-Zf8nSx-t.js";import"./index-C2M1HtH8.js";import"./index-CgNIRpbm.js";import"./base-control-styles-BpcxPBU1.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-CjrGwnR-.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-DLSH3yDD.js";import"./component-CzfiJGTE.js";import"./chevron-down-PGgOprq2.js";import"./index-QxmLDtIk.js";import"./input-suffix-wrapper-B1p7hlwQ.js";import"./input-base-c_5WHtX4.js";import"./component-Ca7vI7RK.js";import"./context-Cy08FpOA.js";import"./index-Bo2Vpf4E.js";import"./use-responsive-value-897ekoG2.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";import"./component-DOXqNcUb.js";import"./hook-CyCpyPsf.js";import"./names-BarMHYgS.js";import"./index-CWa7Pedq.js";import"./hook-CU8NIJNH.js";import"./values-CtPxXHrl.js";import"./rtl-Ba76vBsq.js";import"./default-i18n-DPbERzeR.js";import"./use-deprecated-props-BokcF_Hx.js";import"./chevron-down-C4hCMJG-.js";import"./index-B1qErmAE.js";import"./deprecated-36px-size-D8eD3A_0.js";const{fn:h}=__STORYBOOK_MODULE_TEST__,le={title:"Components/Selection & Input/Common/SelectControl",id:"components-selectcontrol",component:s,argTypes:{help:{control:{type:"text"}},label:{control:{type:"text"}},prefix:{control:{type:"text"}},suffix:{control:{type:"text"}},value:{control:!1}},args:{onChange:h()},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},i=r=>{const[u,c]=d.useState();return r.multiple?t(s,{__next40pxDefaultSize:!0,...r,multiple:!0,value:u,onChange:l=>{c(l),r.onChange?.(l)}}):t(s,{__next40pxDefaultSize:!0,...r,multiple:!1,value:u?.[0],onChange:l=>{c([l]),r.onChange?.(l)}})},e=i.bind({});e.args={__next40pxDefaultSize:!0,label:"Label",options:[{value:"",label:"Select an Option",disabled:!0},{value:"a",label:"Option A"},{value:"b",label:"Option B"},{value:"c",label:"Option C"}]};const a=i.bind({});a.args={...e.args,help:"Help text to explain the select control."};const o=i.bind({});o.args={__next40pxDefaultSize:!0,label:"Label",children:m(S,{children:[t("option",{value:"option-1",children:"Option 1"}),t("option",{value:"option-2",disabled:!0,children:"Option 2 - Disabled"}),m("optgroup",{label:"Option Group 1",children:[t("option",{value:"option-group-1-option-1",children:"Option Group 1 - Option 1"}),t("option",{value:"option-group-1-option-2",disabled:!0,children:"Option Group 1 - Option 2 - Disabled"})]})]})};const n=i.bind({});n.args={...e.args,prefix:t(g,{children:"Prefix:"})};const p=i.bind({});p.args={...e.args,variant:"minimal",hideLabelFromVision:!0};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`props => {
  const [selection, setSelection] = useState<string[]>();
  if (props.multiple) {
    return <SelectControl __next40pxDefaultSize {...props} multiple value={selection} onChange={value => {
      setSelection(value);
      props.onChange?.(value);
    }} />;
  }
  return <SelectControl __next40pxDefaultSize {...props} multiple={false} value={selection?.[0]} onChange={value => {
    setSelection([value]);
    props.onChange?.(value);
  }} />;
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`props => {
  const [selection, setSelection] = useState<string[]>();
  if (props.multiple) {
    return <SelectControl __next40pxDefaultSize {...props} multiple value={selection} onChange={value => {
      setSelection(value);
      props.onChange?.(value);
    }} />;
  }
  return <SelectControl __next40pxDefaultSize {...props} multiple={false} value={selection?.[0]} onChange={value => {
    setSelection([value]);
    props.onChange?.(value);
  }} />;
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`props => {
  const [selection, setSelection] = useState<string[]>();
  if (props.multiple) {
    return <SelectControl __next40pxDefaultSize {...props} multiple value={selection} onChange={value => {
      setSelection(value);
      props.onChange?.(value);
    }} />;
  }
  return <SelectControl __next40pxDefaultSize {...props} multiple={false} value={selection?.[0]} onChange={value => {
    setSelection([value]);
    props.onChange?.(value);
  }} />;
}`,...o.parameters?.docs?.source},description:{story:"As an alternative to the `options` prop, `optgroup`s and `options` can be\npassed in as `children` for more customizeability.",...o.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`props => {
  const [selection, setSelection] = useState<string[]>();
  if (props.multiple) {
    return <SelectControl __next40pxDefaultSize {...props} multiple value={selection} onChange={value => {
      setSelection(value);
      props.onChange?.(value);
    }} />;
  }
  return <SelectControl __next40pxDefaultSize {...props} multiple={false} value={selection?.[0]} onChange={value => {
    setSelection([value]);
    props.onChange?.(value);
  }} />;
}`,...n.parameters?.docs?.source},description:{story:"By default, the prefix is aligned with the edge of the input border, with no padding.\nIf you want to apply standard padding in accordance with the size variant, wrap the element in the `<InputControlPrefixWrapper>` component.",...n.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`props => {
  const [selection, setSelection] = useState<string[]>();
  if (props.multiple) {
    return <SelectControl __next40pxDefaultSize {...props} multiple value={selection} onChange={value => {
      setSelection(value);
      props.onChange?.(value);
    }} />;
  }
  return <SelectControl __next40pxDefaultSize {...props} multiple={false} value={selection?.[0]} onChange={value => {
    setSelection([value]);
    props.onChange?.(value);
  }} />;
}`,...p.parameters?.docs?.source}}};export{e as Default,p as Minimal,o as WithCustomChildren,a as WithLabelAndHelpText,n as WithPrefix,le as default};
