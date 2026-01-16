import{r as m,j as a}from"./iframe-8EAZKkpm.js";import{u as d}from"./index-CizcxelG.js";import{C as l,f as h}from"./story-utils-ut1puEQo.js";import{C as u}from"./index-CTwe8TlL.js";import"./preload-helper-Zf8nSx-t.js";import"./default-i18n-DPbERzeR.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./index-DPh_l4et.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./published-u2DICckX.js";import"./index-BfkDvmD8.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";import"./index-jvG1DHAt.js";import"./index-QxmLDtIk.js";import"./index-CgNIRpbm.js";import"./base-control-styles-BpcxPBU1.js";import"./space-CjrGwnR-.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./component-96HaOQFt.js";import"./hook-DX-4iDra.js";import"./values-CtPxXHrl.js";import"./get-valid-children-DrY2_Y3G.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";import"./context-Cy08FpOA.js";import"./use-responsive-value-897ekoG2.js";import"./reset-BR-ZjzdT.js";import"./check-C_GFZYoR.js";const k=({required:c,customValidity:r,markWhenOptional:i,...o},n)=>{const e=m.useRef(null),s=d([n,e]);return a(l,{required:c,markWhenOptional:i,ref:s,customValidity:r,getValidityTarget:()=>e.current?.querySelector('input[type="checkbox"]'),children:a(u,{...o})})},p=m.forwardRef(k),se={title:"Components/Selection & Input/Validated Form Controls/ValidatedCheckboxControl",id:"components-validatedcheckboxcontrol",component:p,tags:["status-private"],decorators:h,args:{onChange:()=>{}},argTypes:{checked:{control:!1},heading:{table:{disable:!0}}}},t={render:function({onChange:r,...i}){const[o,n]=m.useState(!1);return a(p,{...i,checked:o,onChange:e=>{n(e),r?.(e)},customValidity:o?{type:"invalid",message:"This checkbox may not be checked."}:void 0})}};t.args={required:!0,label:"Checkbox",help:"This checkbox may neither be checked nor unchecked."};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: function Template({
    onChange,
    ...args
  }) {
    const [checked, setChecked] = useState(false);
    return <ValidatedCheckboxControl {...args} checked={checked} onChange={newValue => {
      setChecked(newValue);
      onChange?.(newValue);
    }} customValidity={checked ? {
      type: 'invalid',
      message: 'This checkbox may not be checked.'
    } : undefined} />;
  }
}`,...t.parameters?.docs?.source}}};export{t as Default,se as default};
