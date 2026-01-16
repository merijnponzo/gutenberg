import{r as m,j as n}from"./iframe-8EAZKkpm.js";import{C as d,f as u}from"./story-utils-ut1puEQo.js";import{u as c}from"./index-CizcxelG.js";import{T as f}from"./index-BmcvKakL.js";import"./preload-helper-Zf8nSx-t.js";import"./default-i18n-DPbERzeR.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./index-DPh_l4et.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./published-u2DICckX.js";import"./index-BfkDvmD8.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";import"./index-CgNIRpbm.js";import"./base-control-styles-BpcxPBU1.js";import"./space-CjrGwnR-.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./deprecated-36px-size-D8eD3A_0.js";const g=({required:p,customValidity:o,markWhenOptional:a,...e},i)=>{const r=m.useRef(null),l=c([i,r]);return n(d,{required:p,markWhenOptional:a,customValidity:o,getValidityTarget:()=>r.current,children:n(f,{__next40pxDefaultSize:!0,ref:l,...e})})},s=m.forwardRef(g),$={title:"Components/Selection & Input/Validated Form Controls/ValidatedTextControl",id:"components-validatedtextcontrol",component:s,tags:["status-private"],decorators:u,args:{onChange:()=>{}},argTypes:{value:{control:!1}}},t={render:function({onChange:o,...a}){const[e,i]=m.useState("");return n(s,{...a,value:e,onChange:r=>{i(r),o?.(r)},customValidity:e==="error"?{type:"invalid",message:'The word "error" is not allowed.'}:void 0})}};t.args={required:!0,label:"Text",help:"The word 'error' will trigger an error."};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: function Template({
    onChange,
    ...args
  }) {
    const [value, setValue] = useState<React.ComponentProps<typeof ValidatedTextControl>['value']>('');
    return <ValidatedTextControl {...args} value={value} onChange={newValue => {
      setValue(newValue);
      onChange?.(newValue);
    }} customValidity={value === 'error' ? {
      type: 'invalid',
      message: 'The word "error" is not allowed.'
    } : undefined} />;
  }
}`,...t.parameters?.docs?.source}}};export{t as Default,$ as default};
