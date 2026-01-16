import{j as a,f as d}from"./iframe-8EAZKkpm.js";import{B as e}from"./index-CgNIRpbm.js";import{B as u}from"./index-BfkDvmD8.js";import{u as m}from"./index-C2M1HtH8.js";import"./preload-helper-Zf8nSx-t.js";import"./base-control-styles-BpcxPBU1.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-CjrGwnR-.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-DLSH3yDD.js";import"./component-CzfiJGTE.js";import"./index-Bo2Vpf4E.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";function b(t){const{help:n,id:l,...c}=t,i=m(e,"wp-components-base-control",l);return{baseControlProps:{id:i,help:n,...c},controlProps:{id:i,...n?{"aria-describedby":`${i}__help`}:{}}}}const K={title:"Components/Selection & Input/Common/BaseControl",id:"components-basecontrol",component:e,subcomponents:{"BaseControl.VisualLabel":e.VisualLabel},argTypes:{children:{control:!1},help:{control:{type:"text"}},label:{control:{type:"text"}}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},p=t=>{const{baseControlProps:n,controlProps:l}=b(t);return a(e,{...n,children:a("textarea",{style:{display:"block"},...l})})},o=p.bind({});o.args={label:"Label text"};const s=p.bind({});s.args={...o.args,help:"Help text adds more explanation."};const r=t=>(e.VisualLabel.displayName="BaseControl.VisualLabel",d(e,{...t,children:[a(e.VisualLabel,{children:"Visual label"}),a("div",{children:a(u,{__next40pxDefaultSize:!0,variant:"secondary",children:"Select an author"})})]}));r.args={...o.args,help:"This button is already accessibly labeled.",label:void 0};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`props => {
  const {
    baseControlProps,
    controlProps
  } = useBaseControlProps(props);
  return <BaseControl {...baseControlProps}>
            <textarea style={{
      display: 'block'
    }} {...controlProps} />
        </BaseControl>;
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`props => {
  const {
    baseControlProps,
    controlProps
  } = useBaseControlProps(props);
  return <BaseControl {...baseControlProps}>
            <textarea style={{
      display: 'block'
    }} {...controlProps} />
        </BaseControl>;
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`props => {
  BaseControl.VisualLabel.displayName = 'BaseControl.VisualLabel';
  return <BaseControl {...props}>
            <BaseControl.VisualLabel>Visual label</BaseControl.VisualLabel>
            <div>
                <Button __next40pxDefaultSize variant="secondary">
                    Select an author
                </Button>
            </div>
        </BaseControl>;
}`,...r.parameters?.docs?.source},description:{story:"`BaseControl.VisualLabel` is used to render a purely visual label inside a `BaseControl` component.\n\nIt should only be used in cases where the children being rendered inside `BaseControl` are already accessibly labeled,\ne.g., a button, but we want an additional visual label for that section equivalent to the labels `BaseControl` would\notherwise use if the `label` prop was passed.",...r.parameters?.docs?.description}}};export{o as Default,s as WithHelpText,r as WithVisualLabel,K as default};
