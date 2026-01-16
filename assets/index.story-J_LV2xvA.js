import{r as m,j as u}from"./iframe-8EAZKkpm.js";import{F as d}from"./index-BIt7KKsh.js";import"./preload-helper-Zf8nSx-t.js";import"./sprintf-CXbjGC2q.js";import"./default-i18n-DPbERzeR.js";import"./index-C2M1HtH8.js";import"./index-DhQN_Ts6.js";import"./index-Bfrl6Glr.js";import"./index-ChLxn6tX.js";import"./index-DGgug5bm.js";import"./index-D4zU5mcb.js";import"./index-BfkDvmD8.js";import"./index-Bo2Vpf4E.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";import"./close-small-CoTHhJ78.js";import"./suggestions-list-CPgFgRwu.js";import"./index-jvG1DHAt.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-CjrGwnR-.js";import"./component-Ca7vI7RK.js";import"./context-Cy08FpOA.js";import"./use-responsive-value-897ekoG2.js";import"./box-sizing-DDIeAART.js";import"./base-control-styles-BpcxPBU1.js";import"./font-Cck9kG94.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./use-deprecated-props-BokcF_Hx.js";import"./with-ignore-ime-events-BK39a-UH.js";import"./deprecated-36px-size-D8eD3A_0.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";const ge={component:d,title:"Components/Selection & Input/Common/FormTokenField",id:"components-formtokenfield",argTypes:{value:{control:!1},__experimentalValidateInput:{control:!1}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},C=["Africa","America","Antarctica","Asia","Europe","Oceania"],a=({...e})=>{const[i,p]=m.useState([]);return u(d,{__next40pxDefaultSize:!0,...e,value:i,onChange:l=>p(l)})},t=a.bind({});t.args={label:"Type a continent",suggestions:C,__next40pxDefaultSize:!0};const s=({suggestions:e,...i})=>{const[p,l]=m.useState([]),[g,S]=m.useState([]);return u(d,{__next40pxDefaultSize:!0,...i,value:p,suggestions:g,onChange:c=>l(c),onInputChange:c=>{const x=setTimeout(()=>{const _=(e||[]).filter(f=>f.toLowerCase().includes(c.toLowerCase()));S(_)},1e3);return()=>clearTimeout(x)}})};s.args={label:"Type a continent",suggestions:C,__next40pxDefaultSize:!0};const r=a.bind({});r.args={...t.args,__experimentalExpandOnFocus:!0,__experimentalAutoSelectFirstMatch:!0};const n=a.bind({});n.args={...t.args,displayTransform:e=>`📍 ${e}`,__experimentalRenderItem:({item:e})=>u("div",{children:`${e} — a nice place to visit`}),__experimentalExpandOnFocus:!0};const o=a.bind({});o.args={...t.args,__experimentalValidateInput:e=>C.includes(e),__experimentalExpandOnFocus:!0};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  const [selectedContinents, setSelectedContinents] = useState<ComponentProps<typeof FormTokenField>['value']>([]);
  return <FormTokenField __next40pxDefaultSize {...args} value={selectedContinents} onChange={tokens => setSelectedContinents(tokens)} />;
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`({
  suggestions,
  ...args
}) => {
  const [selectedContinents, setSelectedContinents] = useState<ComponentProps<typeof FormTokenField>['value']>([]);
  const [availableContinents, setAvailableContinents] = useState<string[]>([]);
  const searchContinents = (input: string) => {
    const timeout = setTimeout(() => {
      const available = (suggestions || []).filter(continent => continent.toLowerCase().includes(input.toLowerCase()));
      setAvailableContinents(available);
    }, 1000);
    return () => clearTimeout(timeout);
  };
  return <FormTokenField __next40pxDefaultSize {...args} value={selectedContinents} suggestions={availableContinents} onChange={tokens => setSelectedContinents(tokens)} onInputChange={searchContinents} />;
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  const [selectedContinents, setSelectedContinents] = useState<ComponentProps<typeof FormTokenField>['value']>([]);
  return <FormTokenField __next40pxDefaultSize {...args} value={selectedContinents} onChange={tokens => setSelectedContinents(tokens)} />;
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  const [selectedContinents, setSelectedContinents] = useState<ComponentProps<typeof FormTokenField>['value']>([]);
  return <FormTokenField __next40pxDefaultSize {...args} value={selectedContinents} onChange={tokens => setSelectedContinents(tokens)} />;
}`,...n.parameters?.docs?.source},description:{story:`The rendered content of each token can be customized by passing a
render function to the \`displayTransform\` prop.

Similarly, each suggestion can be customized by passing a
render function to the \`__experimentalRenderItem\` prop. (This is still an
experimental feature and is subject to change.)`,...n.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  const [selectedContinents, setSelectedContinents] = useState<ComponentProps<typeof FormTokenField>['value']>([]);
  return <FormTokenField __next40pxDefaultSize {...args} value={selectedContinents} onChange={tokens => setSelectedContinents(tokens)} />;
}`,...o.parameters?.docs?.source},description:{story:"Only values for which the `__experimentalValidateInput` function returns\n`true` will be tokenized. (This is still an experimental feature and is\nsubject to change.)\n\nIn this example, the user can only add tokens that are already in the list.",...o.parameters?.docs?.description}}};export{s as Async,t as Default,r as DropdownSelector,o as ValidateNewTokens,n as WithCustomRenderedItems,ge as default};
