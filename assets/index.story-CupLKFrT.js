import{r as b,j as i,f as _,F as S}from"./iframe-8EAZKkpm.js";import{R as v}from"./index-BMZdfVja.js";import{w as V}from"./wordpress-B_mK1KDg.js";import{s as A}from"./styles-D_cdMyDB.js";import{s as D}from"./star-filled-DvCJwshN.js";import{s as z}from"./star-empty-CYHLi980.js";import"./preload-helper-Zf8nSx-t.js";import"./default-i18n-DPbERzeR.js";import"./index-C2M1HtH8.js";import"./index-CizcxelG.js";import"./index-CgNIRpbm.js";import"./base-control-styles-BpcxPBU1.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-CjrGwnR-.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-DLSH3yDD.js";import"./component-CzfiJGTE.js";import"./index-BfkDvmD8.js";import"./index-Bo2Vpf4E.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./index-DFn5yQze.js";import"./index-DhC1P3KA.js";import"./input-base-c_5WHtX4.js";import"./component-Ca7vI7RK.js";import"./context-Cy08FpOA.js";import"./use-responsive-value-897ekoG2.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";import"./component-DOXqNcUb.js";import"./hook-CyCpyPsf.js";import"./names-BarMHYgS.js";import"./index-CWa7Pedq.js";import"./hook-CU8NIJNH.js";import"./values-CtPxXHrl.js";import"./rtl-Ba76vBsq.js";import"./use-deprecated-props-BokcF_Hx.js";import"./use-gesture-react.esm-DJWtDY94.js";import"./actions-elSjqZJg.js";import"./with-ignore-ime-events-BK39a-UH.js";import"./deprecated-36px-size-D8eD3A_0.js";import"./component-DlgZOL0Q.js";import"./component-96HaOQFt.js";import"./hook-DX-4iDra.js";import"./get-valid-children-DrY2_Y3G.js";import"./plus-ByWgujUf.js";import"./reset-BR-ZjzdT.js";import"./use-controlled-state-97sVGsDz.js";const{fn:g}=__STORYBOOK_MODULE_TEST__,C={starEmpty:z,starFilled:D,styles:A,wordpress:V},Ne={component:v,title:"Components/Selection & Input/Common/RangeControl",id:"components-rangecontrol",argTypes:{afterIcon:{control:{type:"select"},options:Object.keys(C),mapping:C},beforeIcon:{control:{type:"select"},options:Object.keys(C),mapping:C},color:{control:{type:"color"}},help:{control:{type:"text"}},icon:{control:!1},marks:{control:{type:"object"}},onBlur:{control:!1},onChange:{control:!1},onFocus:{control:!1},onMouseLeave:{control:!1},onMouseMove:{control:!1},railColor:{control:{type:"color"}},step:{control:{type:"number"}},trackColor:{control:{type:"color"}},type:{control:{type:"check"},options:["stepper"]},value:{control:!1}},args:{onBlur:g(),onChange:g(),onFocus:g(),onMouseLeave:g(),onMouseMove:g()},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},M=({onChange:m,...t})=>{const[e,c]=b.useState();return i(v,{__next40pxDefaultSize:!0,...t,value:e,onChange:a=>{c(a),m?.(a)}})},d=M.bind({});d.args={__next40pxDefaultSize:!0,help:"Please select how transparent you would like this.",initialPosition:50,label:"Opacity",max:100,min:0};const n=({onChange:m,...t})=>{const[e,c]=b.useState();return _(S,{children:[i(v,{__next40pxDefaultSize:!0,...t,value:e,onChange:a=>{c(a),m?.(a)}}),i("hr",{style:{marginTop:"5em"}}),_("p",{children:["Current value: ",e]})]})};n.args={__next40pxDefaultSize:!0,label:"Brightness",step:"any"};const h=({label:m,onChange:t,...e})=>{const[c,a]=b.useState(),[k,y]=b.useState();return _(S,{children:[i("h2",{children:m}),i(v,{__next40pxDefaultSize:!0,...e,label:"Automatic marks",marks:!0,onChange:p=>{a(p),t?.(p)},value:c}),i(v,{__next40pxDefaultSize:!0,...e,label:"Custom marks",onChange:p=>{y(p),t?.(p)},value:k})]})},x=[{value:0,label:"0"},{value:1,label:"1"},{value:2,label:"2"},{value:8,label:"8"},{value:10,label:"10"}],f=[...x,{value:-1,label:"-1"},{value:-2,label:"-2"},{value:-4,label:"-4"},{value:-8,label:"-8"}],o=h.bind({});o.args={__next40pxDefaultSize:!0,label:"Integer Step",marks:x,max:10,min:0,step:1};const r=h.bind({});r.args={__next40pxDefaultSize:!0,marks:[...x,{value:3.5,label:"3.5"},{value:5.8,label:"5.8"}],max:10,min:0,step:.1};const s=h.bind({});s.args={__next40pxDefaultSize:!0,marks:f,max:10,min:-10,step:1};const l=h.bind({});l.args={__next40pxDefaultSize:!0,marks:f,max:-1,min:-10,step:1};const u=h.bind({});u.args={__next40pxDefaultSize:!0,marks:x,max:10,min:0,step:"any"};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [value, setValue] = useState<number>();
  return <RangeControl __next40pxDefaultSize {...args} value={value} onChange={v => {
    setValue(v);
    onChange?.(v);
  }} />;
}`,...d.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [value, setValue] = useState<number>();
  return <>
            <RangeControl __next40pxDefaultSize {...args} value={value} onChange={v => {
      setValue(v);
      onChange?.(v);
    }} />
            <hr style={{
      marginTop: '5em'
    }} />
            <p>Current value: {value}</p>
        </>;
}`,...n.parameters?.docs?.source},description:{story:'Setting the `step` prop to `"any"` will allow users to select non-integer\nvalues. This also overrides both `withInputField` and `showTooltip` props to\n`false`.',...n.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`({
  label,
  onChange,
  ...args
}) => {
  const [automaticValue, setAutomaticValue] = useState<number>();
  const [customValue, setCustomValue] = useState<number>();
  return <>
            <h2>{label}</h2>
            <RangeControl __next40pxDefaultSize {...args} label="Automatic marks" marks onChange={v => {
      setAutomaticValue(v);
      onChange?.(v);
    }} value={automaticValue} />
            <RangeControl __next40pxDefaultSize {...args} label="Custom marks" onChange={v => {
      setCustomValue(v);
      onChange?.(v);
    }} value={customValue} />
        </>;
}`,...o.parameters?.docs?.source},description:{story:"Use `marks` to render a visual representation of `step` ticks. Marks may be\nautomatically generated or custom mark indicators can be provided by an\n`Array`.",...o.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`({
  label,
  onChange,
  ...args
}) => {
  const [automaticValue, setAutomaticValue] = useState<number>();
  const [customValue, setCustomValue] = useState<number>();
  return <>
            <h2>{label}</h2>
            <RangeControl __next40pxDefaultSize {...args} label="Automatic marks" marks onChange={v => {
      setAutomaticValue(v);
      onChange?.(v);
    }} value={automaticValue} />
            <RangeControl __next40pxDefaultSize {...args} label="Custom marks" onChange={v => {
      setCustomValue(v);
      onChange?.(v);
    }} value={customValue} />
        </>;
}`,...r.parameters?.docs?.source},description:{story:"Decimal values may be used for `marks` rendered as a visual representation of\n`step` ticks. Marks may be automatically generated or custom mark indicators\ncan be provided by an `Array`.",...r.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`({
  label,
  onChange,
  ...args
}) => {
  const [automaticValue, setAutomaticValue] = useState<number>();
  const [customValue, setCustomValue] = useState<number>();
  return <>
            <h2>{label}</h2>
            <RangeControl __next40pxDefaultSize {...args} label="Automatic marks" marks onChange={v => {
      setAutomaticValue(v);
      onChange?.(v);
    }} value={automaticValue} />
            <RangeControl __next40pxDefaultSize {...args} label="Custom marks" onChange={v => {
      setCustomValue(v);
      onChange?.(v);
    }} value={customValue} />
        </>;
}`,...s.parameters?.docs?.source},description:{story:"A negative `min` value can be used to constrain `RangeControl` values. Mark\nindicators can represent negative values as well. Marks may be automatically\ngenerated or custom mark indicators can be provided by an `Array`.",...s.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`({
  label,
  onChange,
  ...args
}) => {
  const [automaticValue, setAutomaticValue] = useState<number>();
  const [customValue, setCustomValue] = useState<number>();
  return <>
            <h2>{label}</h2>
            <RangeControl __next40pxDefaultSize {...args} label="Automatic marks" marks onChange={v => {
      setAutomaticValue(v);
      onChange?.(v);
    }} value={automaticValue} />
            <RangeControl __next40pxDefaultSize {...args} label="Custom marks" onChange={v => {
      setCustomValue(v);
      onChange?.(v);
    }} value={customValue} />
        </>;
}`,...l.parameters?.docs?.source},description:{story:"The entire range of valid values for a `RangeControl` may be negative. Mark\nindicators can represent negative values as well. Marks may be automatically\ngenerated or custom mark indicators can be provided by an `Array`.",...l.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`({
  label,
  onChange,
  ...args
}) => {
  const [automaticValue, setAutomaticValue] = useState<number>();
  const [customValue, setCustomValue] = useState<number>();
  return <>
            <h2>{label}</h2>
            <RangeControl __next40pxDefaultSize {...args} label="Automatic marks" marks onChange={v => {
      setAutomaticValue(v);
      onChange?.(v);
    }} value={automaticValue} />
            <RangeControl __next40pxDefaultSize {...args} label="Custom marks" onChange={v => {
      setCustomValue(v);
      onChange?.(v);
    }} value={customValue} />
        </>;
}`,...u.parameters?.docs?.source},description:{story:"When a `RangeControl` has a `step` value of `any` a user may select\nnon-integer values. This may still be used in conjunction with `marks`\nrendering a visual representation of `step` ticks.",...u.parameters?.docs?.description}}};export{d as Default,n as WithAnyStep,u as WithAnyStepAndMarks,r as WithDecimalStepAndMarks,o as WithIntegerStepAndMarks,s as WithNegativeMinimumAndMarks,l as WithNegativeRangeAndMarks,Ne as default};
