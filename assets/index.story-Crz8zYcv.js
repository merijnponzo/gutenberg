import{r as h,j as p,F as b,f as u}from"./iframe-8EAZKkpm.js";import{C as g}from"./index-BYmYd4LX.js";import"./preload-helper-Zf8nSx-t.js";import"./sprintf-CXbjGC2q.js";import"./default-i18n-DPbERzeR.js";import"./index-C2M1HtH8.js";import"./index-DGgug5bm.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-CjrGwnR-.js";import"./component-Ca7vI7RK.js";import"./context-Cy08FpOA.js";import"./index-Bo2Vpf4E.js";import"./use-responsive-value-897ekoG2.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";import"./suggestions-list-CPgFgRwu.js";import"./index-jvG1DHAt.js";import"./index-CgNIRpbm.js";import"./base-control-styles-BpcxPBU1.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./component-DLSH3yDD.js";import"./index-BfkDvmD8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./index-Chn_29Iy.js";import"./index-DWJraqdh.js";import"./index-PvjlB4n9.js";import"./strings-CD_v4-GZ.js";import"./index-DAjBkLea.js";import"./use-deprecated-props-BokcF_Hx.js";import"./with-ignore-ime-events-BK39a-UH.js";import"./deprecated-36px-size-D8eD3A_0.js";import"./index-DPh_l4et.js";import"./use-controlled-value-bLr3dyfm.js";import"./component-DrrAy6We.js";import"./hook-Czzeq4S5.js";import"./close-small-CoTHhJ78.js";const{fn:d}=__STORYBOOK_MODULE_TEST__,A=[{name:"Afghanistan",code:"AF"},{name:"Åland Islands",code:"AX"},{name:"Albania",code:"AL"},{name:"Algeria",code:"DZ"},{name:"American Samoa",code:"AS"},{name:"Andorra",code:"AD"},{name:"Angola",code:"AO"},{name:"Anguilla",code:"AI"},{name:"Antarctica",code:"AQ"},{name:"Antigua and Barbuda",code:"AG"},{name:"Argentina",code:"AR"},{name:"Armenia",code:"AM"},{name:"Aruba",code:"AW"},{name:"Australia",code:"AU"},{name:"Austria",code:"AT"},{name:"Azerbaijan",code:"AZ"}],Ce={title:"Components/Selection & Input/Common/ComboboxControl",id:"components-comboboxcontrol",component:g,argTypes:{value:{control:!1}},args:{onChange:d(),onFilterValueChange:d()},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},C=e=>({value:e.code,label:e.name}),l=A.map(C),s=({onChange:e,...r})=>{const[i,m]=h.useState(null);return p(b,{children:p(g,{__next40pxDefaultSize:!0,...r,value:i,onChange:(...c)=>{m(...c),e?.(...c)}})})},o=s.bind({});o.args={__next40pxDefaultSize:!0,label:"Select a country",options:l};const n=s.bind({});n.args={...o.args,label:"Select an author",options:[{value:"parsley",label:"Parsley Montana",age:48,country:"Germany"},{value:"cabbage",label:"Cabbage New York",age:44,country:"France"},{value:"jake",label:"Jake Weary",age:41,country:"United Kingdom"}],__experimentalRenderItem:({item:e})=>{const{label:r,age:i,country:m}=e;return u("div",{children:[p("div",{style:{marginBottom:"0.2rem"},children:r}),u("small",{children:["Age: ",i,", Country: ",m]})]})}};const a=s.bind({}),x=l.map((e,r)=>({...e,disabled:r%3===0}));a.args={...o.args,options:x};const t=s.bind({});t.args={...o.args,options:l,expandOnFocus:!1};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [value, setValue] = useState<ComboboxControlProps['value']>(null);
  return <>
            <ComboboxControl __next40pxDefaultSize {...args} value={value} onChange={(...changeArgs) => {
      setValue(...changeArgs);
      onChange?.(...changeArgs);
    }} />
        </>;
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [value, setValue] = useState<ComboboxControlProps['value']>(null);
  return <>
            <ComboboxControl __next40pxDefaultSize {...args} value={value} onChange={(...changeArgs) => {
      setValue(...changeArgs);
      onChange?.(...changeArgs);
    }} />
        </>;
}`,...n.parameters?.docs?.source},description:{story:"The rendered output of each suggestion can be customized by passing a\nrender function to the `__experimentalRenderItem` prop. (This is still an experimental feature\nand is subject to change.)",...n.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [value, setValue] = useState<ComboboxControlProps['value']>(null);
  return <>
            <ComboboxControl __next40pxDefaultSize {...args} value={value} onChange={(...changeArgs) => {
      setValue(...changeArgs);
      onChange?.(...changeArgs);
    }} />
        </>;
}`,...a.parameters?.docs?.source},description:{story:"You can disable options in the list\nby setting the `disabled` property to true\nfor individual items in the option object.",...a.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [value, setValue] = useState<ComboboxControlProps['value']>(null);
  return <>
            <ComboboxControl __next40pxDefaultSize {...args} value={value} onChange={(...changeArgs) => {
      setValue(...changeArgs);
      onChange?.(...changeArgs);
    }} />
        </>;
}`,...t.parameters?.docs?.source},description:{story:"By default, the combobox expands when focused.\nYou can disable this behavior by setting the `expandOnFocus` prop to `false`.\nThis is useful when you want to show the suggestions only when the user interacts with the input.",...t.parameters?.docs?.description}}};export{o as Default,t as NotExpandOnFocus,n as WithCustomRenderItem,a as WithDisabledOptions,Ce as default};
