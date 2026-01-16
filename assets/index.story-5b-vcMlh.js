import{r as h,j as r,f as d}from"./iframe-8EAZKkpm.js";import{C as a}from"./index-CTwe8TlL.js";import{V as u}from"./component-BXxvc5D_.js";import{H as g}from"./component-96HaOQFt.js";import"./preload-helper-Zf8nSx-t.js";import"./index-C2M1HtH8.js";import"./index-jvG1DHAt.js";import"./index-Bo2Vpf4E.js";import"./index-QxmLDtIk.js";import"./index-CgNIRpbm.js";import"./base-control-styles-BpcxPBU1.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-CjrGwnR-.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-DLSH3yDD.js";import"./component-CzfiJGTE.js";import"./reset-BR-ZjzdT.js";import"./index-B1qErmAE.js";import"./check-C_GFZYoR.js";import"./hook-DX-4iDra.js";import"./values-CtPxXHrl.js";import"./get-valid-children-DrY2_Y3G.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";import"./context-Cy08FpOA.js";import"./use-responsive-value-897ekoG2.js";const Z={component:a,title:"Components/Selection & Input/Common/CheckboxControl",id:"components-checkboxcontrol",argTypes:{onChange:{action:"onChange"},checked:{control:!1},help:{control:{type:"text"}}},parameters:{controls:{expanded:!0,exclude:["heading"]},docs:{canvas:{sourceState:"shown"}}}},C=({onChange:s,...c})=>{const[e,n]=h.useState(!0);return r(a,{...c,checked:e,onChange:t=>{n(t),s(t)}})},l=C.bind({});l.args={label:"Is author",help:"Is the user an author or not?"};const p=({onChange:s,...c})=>{const[e,n]=h.useState({apple:!1,orange:!1}),t=Object.values(e).every(Boolean),b=Object.values(e).some(Boolean)&&!t;return d(u,{children:[r(a,{...c,checked:t,indeterminate:b,onChange:o=>{n({apple:o,orange:o}),s(o)}}),r(a,{label:"Apple",checked:e.apple,onChange:o=>n(m=>({...m,apple:o}))}),r(a,{label:"Orange",checked:e.orange,onChange:o=>n(m=>({...m,orange:o}))})]})};p.args={label:"Select all"};const i=({onChange:s,...c})=>{const[e,n]=h.useState(!0);return d(g,{justify:"flex-start",alignment:"top",spacing:0,children:[r(a,{...c,checked:e,onChange:t=>{n(t),s(t)},id:"my-checkbox-with-custom-label","aria-describedby":"my-custom-description"}),d(u,{children:[r("label",{htmlFor:"my-checkbox-with-custom-label",children:"My custom label"}),r("div",{id:"my-custom-description",style:{fontSize:13},children:"A custom description."})]})]})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [isChecked, setChecked] = useState(true);
  return <CheckboxControl {...args} checked={isChecked} onChange={v => {
    setChecked(v);
    onChange(v);
  }} />;
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [fruits, setFruits] = useState({
    apple: false,
    orange: false
  });
  const isAllChecked = Object.values(fruits).every(Boolean);
  const isIndeterminate = Object.values(fruits).some(Boolean) && !isAllChecked;
  return <VStack>
            <CheckboxControl {...args} checked={isAllChecked} indeterminate={isIndeterminate} onChange={v => {
      setFruits({
        apple: v,
        orange: v
      });
      onChange(v);
    }} />
            <CheckboxControl label="Apple" checked={fruits.apple} onChange={apple => setFruits(prevState => ({
      ...prevState,
      apple
    }))} />
            <CheckboxControl label="Orange" checked={fruits.orange} onChange={orange => setFruits(prevState => ({
      ...prevState,
      orange
    }))} />
        </VStack>;
}`,...p.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`({
  onChange,
  ...args
}) => {
  const [isChecked, setChecked] = useState(true);
  return <HStack justify="flex-start" alignment="top" spacing={0}>
            <CheckboxControl {...args} checked={isChecked} onChange={v => {
      setChecked(v);
      onChange(v);
    }}
    // Disable reason: For simplicity of the code snippet.
    // eslint-disable-next-line no-restricted-syntax
    id="my-checkbox-with-custom-label" aria-describedby="my-custom-description" />
            <VStack>
                <label htmlFor="my-checkbox-with-custom-label">
                    My custom label
                </label>
                {/* eslint-disable-next-line no-restricted-syntax */}
                <div id="my-custom-description" style={{
        fontSize: 13
      }}>
                    A custom description.
                </div>
            </VStack>
        </HStack>;
}`,...i.parameters?.docs?.source},description:{story:"For more complex designs, a custom `<label>` element can be associated with the checkbox\nby leaving the `label` prop undefined and using the `id` and `htmlFor` props instead.\nBecause the label element also functions as a click target for the checkbox, [do not\nplace interactive elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label#interactive_content)\nsuch as links or buttons inside the `<label>` node.\n\nSimilarly, a custom description can be added by omitting the `help` prop\nand using the `aria-describedby` prop instead.",...i.parameters?.docs?.description}}};export{l as Default,p as Indeterminate,i as WithCustomLabel,Z as default};
