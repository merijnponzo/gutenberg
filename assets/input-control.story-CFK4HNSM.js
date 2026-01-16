import{r as m,j as s}from"./iframe-8EAZKkpm.js";import{V as u}from"./input-control-DvPzlzNl.js";import{f}from"./story-utils-ut1puEQo.js";import{I as g}from"./input-suffix-wrapper-B1p7hlwQ.js";import{B as v}from"./index-BfkDvmD8.js";import{u as w,s as h}from"./unseen-T4wcYR2a.js";import"./preload-helper-Zf8nSx-t.js";import"./index-CizcxelG.js";import"./index-DhC1P3KA.js";import"./index-C2M1HtH8.js";import"./input-base-c_5WHtX4.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./component-Ca7vI7RK.js";import"./context-Cy08FpOA.js";import"./index-Bo2Vpf4E.js";import"./use-responsive-value-897ekoG2.js";import"./space-CjrGwnR-.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";import"./component-DOXqNcUb.js";import"./hook-CyCpyPsf.js";import"./names-BarMHYgS.js";import"./config-values-CkVNYk_w.js";import"./colors-values-BSq3yUT9.js";import"./index-CWa7Pedq.js";import"./hook-CU8NIJNH.js";import"./values-CtPxXHrl.js";import"./base-control-styles-BpcxPBU1.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./rtl-Ba76vBsq.js";import"./default-i18n-DPbERzeR.js";import"./component-DLSH3yDD.js";import"./use-deprecated-props-BokcF_Hx.js";import"./use-gesture-react.esm-DJWtDY94.js";import"./actions-elSjqZJg.js";import"./with-ignore-ime-events-BK39a-UH.js";import"./index-CgNIRpbm.js";import"./deprecated-36px-size-D8eD3A_0.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./index-DPh_l4et.js";import"./published-u2DICckX.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";const be={title:"Components/Selection & Input/Validated Form Controls/ValidatedInputControl",id:"components-validatedinputcontrol",component:u,tags:["status-private"],decorators:f,args:{onChange:()=>{}},argTypes:{__unstableInputWidth:{control:{type:"text"}},__unstableStateReducer:{control:!1},onChange:{control:!1},prefix:{control:!1},suffix:{control:!1},type:{control:{type:"text"}},value:{control:!1}}},o={render:function({onChange:i,...n}){const[e,l]=m.useState("");return s(u,{...n,value:e,onChange:(r,...p)=>{l(r),i?.(r,...p)},customValidity:e?.toLowerCase()==="error"?{type:"invalid",message:'The word "error" is not allowed.'}:void 0})}};o.args={required:!0,label:"Input",help:'The word "error" will trigger an error.'};const t={render:function({onChange:i,...n}){const[e,l]=m.useState(""),[r,p]=m.useState(!1);return s(u,{...n,type:r?"text":"password",suffix:s(g,{variant:"control",children:s(v,{size:"small",icon:r?w:h,onClick:()=>p(a=>!a),label:r?"Hide password":"Show password"})}),value:e,onChange:(a,...c)=>{l(a),i?.(a,...c)},customValidity:(()=>{if(!/\d/.test(e??""))return{type:"invalid",message:"Password must include at least one number."};if(!/[A-Z]/.test(e??""))return{type:"invalid",message:"Password must include at least one capital letter."};if(!/[!@£$%^&*#]/.test(e??""))return{type:"invalid",message:"Password must include at least one symbol."}})()})}};t.args={required:!0,label:"Password",help:"Minimum 8 characters, include a number, capital letter, and symbol (!@£$%^&*#).",minLength:8};t.argTypes={suffix:{control:!1},type:{control:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: function Template({
    onChange,
    ...args
  }) {
    const [value, setValue] = useState<string | undefined>('');
    return <ValidatedInputControl {...args} value={value} onChange={(newValue, ...rest) => {
      setValue(newValue);
      onChange?.(newValue, ...rest);
    }} customValidity={value?.toLowerCase() === 'error' ? {
      type: 'invalid',
      message: 'The word "error" is not allowed.'
    } : undefined} />;
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: function Template({
    onChange,
    ...args
  }) {
    const [value, setValue] = useState<string | undefined>('');
    const [visible, setVisible] = useState(false);
    return <ValidatedInputControl {...args} type={visible ? 'text' : 'password'} suffix={<InputControlSuffixWrapper variant="control">
                        <Button size="small" icon={visible ? unseen : seen} onClick={() => setVisible(v => !v)} label={visible ? 'Hide password' : 'Show password'} />
                    </InputControlSuffixWrapper>} value={value} onChange={(newValue, ...rest) => {
      setValue(newValue);
      onChange?.(newValue, ...rest);
    }} customValidity={(() => {
      if (!/\\d/.test(value ?? '')) {
        return {
          type: 'invalid' as const,
          message: 'Password must include at least one number.'
        };
      }
      if (!/[A-Z]/.test(value ?? '')) {
        return {
          type: 'invalid' as const,
          message: 'Password must include at least one capital letter.'
        };
      }
      if (!/[!@£$%^&*#]/.test(value ?? '')) {
        return {
          type: 'invalid' as const,
          message: 'Password must include at least one symbol.'
        };
      }
      return undefined;
    })()} />;
  }
}`,...t.parameters?.docs?.source},description:{story:`This demonstrates how password validation would work with the standard implementation.

We are planning to move to a custom implementation more tailored to the password use case.`,...t.parameters?.docs?.description}}};export{o as Default,t as Password,be as default};
