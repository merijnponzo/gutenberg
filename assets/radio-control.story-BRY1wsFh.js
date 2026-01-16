import{r as p,j as n}from"./iframe-8EAZKkpm.js";import{u as d}from"./index-CizcxelG.js";import{C as c,f as u}from"./story-utils-ut1puEQo.js";import{R as f}from"./index-0Z5IUtc2.js";import"./preload-helper-Zf8nSx-t.js";import"./default-i18n-DPbERzeR.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./index-DPh_l4et.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./published-u2DICckX.js";import"./index-BfkDvmD8.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";import"./index-CgNIRpbm.js";import"./base-control-styles-BpcxPBU1.js";import"./space-CjrGwnR-.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./component-BXxvc5D_.js";import"./hook-DX-4iDra.js";import"./values-CtPxXHrl.js";import"./get-valid-children-DrY2_Y3G.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";import"./context-Cy08FpOA.js";import"./use-responsive-value-897ekoG2.js";const g=({required:m,customValidity:r,markWhenOptional:i,...e},a)=>{const t=p.useRef(null),l=d([a,t]);return n(c,{required:m,markWhenOptional:i,ref:l,customValidity:r,getValidityTarget:()=>t.current?.querySelector('input[type="radio"]'),children:n(f,{...e})})},s=p.forwardRef(g),nt={title:"Components/Selection & Input/Validated Form Controls/ValidatedRadioControl",id:"components-validatedradiocontrol",component:s,tags:["status-private"],decorators:u,args:{onChange:()=>{}},argTypes:{selected:{control:!1}}},o={render:function({onChange:r,...i}){const[e,a]=p.useState();return n(s,{...i,selected:e,onChange:t=>{a(t),r?.(t)},customValidity:e==="b"?{type:"invalid",message:"Option B is not allowed."}:void 0})}};o.args={required:!0,label:"Radio",help:"Option B is not allowed.",options:[{label:"Option A",value:"a"},{label:"Option B (not allowed)",value:"b"}]};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: function Template({
    onChange,
    ...args
  }) {
    const [selected, setSelected] = useState<React.ComponentProps<typeof ValidatedRadioControl>['selected']>();
    return <ValidatedRadioControl {...args} selected={selected} onChange={newValue => {
      setSelected(newValue);
      onChange?.(newValue);
    }} customValidity={selected === 'b' ? {
      type: 'invalid',
      message: 'Option B is not allowed.'
    } : undefined} />;
  }
}`,...o.parameters?.docs?.source}}};export{o as Default,nt as default};
