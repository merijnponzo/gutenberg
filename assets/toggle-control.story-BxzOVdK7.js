import{r as i,j as p}from"./iframe-8EAZKkpm.js";import{C as d,f as c}from"./story-utils-ut1puEQo.js";import{u as g}from"./index-CizcxelG.js";import{T as u}from"./index-Bg__ixAn.js";import"./preload-helper-Zf8nSx-t.js";import"./default-i18n-DPbERzeR.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./index-DPh_l4et.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./published-u2DICckX.js";import"./index-BfkDvmD8.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";import"./index-DjQgeR9Z.js";import"./index-CgNIRpbm.js";import"./base-control-styles-BpcxPBU1.js";import"./space-CjrGwnR-.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./component-DrrAy6We.js";import"./hook-Czzeq4S5.js";import"./context-Cy08FpOA.js";import"./use-responsive-value-897ekoG2.js";import"./component-96HaOQFt.js";import"./hook-DX-4iDra.js";import"./values-CtPxXHrl.js";import"./get-valid-children-DrY2_Y3G.js";import"./component-CSiKPn9W.js";const f=({required:o,customValidity:n,markWhenOptional:a,...r},m)=>{const e=i.useRef(null),l=g([m,e]);return i.useEffect(()=>{e.current&&(e.current.required=o??!1)},[o]),p(d,{required:o,markWhenOptional:a,customValidity:n,getValidityTarget:()=>e.current,children:p(u,{ref:l,...r})})},s=i.forwardRef(f),pe={title:"Components/Selection & Input/Validated Form Controls/ValidatedToggleControl",id:"components-validatedtogglecontrol",component:s,tags:["status-private"],decorators:c,args:{onChange:()=>{}},argTypes:{checked:{control:!1}}},t={render:function({onChange:n,...a}){const[r,m]=i.useState(!1);return p(s,{...a,checked:r,onChange:e=>{m(e),n?.(e)},customValidity:r?{type:"invalid",message:"This toggle may not be enabled."}:void 0})}};t.args={required:!0,label:"Toggle",help:"This toggle may neither be enabled nor disabled."};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: function Template({
    onChange,
    ...args
  }) {
    const [checked, setChecked] = useState(false);
    return <ValidatedToggleControl {...args} checked={checked} onChange={newValue => {
      setChecked(newValue);
      onChange?.(newValue);
    }} customValidity={checked ? {
      type: 'invalid',
      message: 'This toggle may not be enabled.'
    } : undefined} />;
  }
}`,...t.parameters?.docs?.source}}};export{t as Default,pe as default};
