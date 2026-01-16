import{r as p,j as t}from"./iframe-8EAZKkpm.js";import{M as a}from"./index-CUkzeLGi.js";import{a as m}from"./index-KQ5xqaWn.js";import"./preload-helper-Zf8nSx-t.js";import"./check-C_GFZYoR.js";import"./index-B1qErmAE.js";import"./index-Bu9DZTfM.js";import"./index-BfkDvmD8.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";const B={component:a,title:"Components/Actions/MenuItemsChoice",id:"components-menuitemschoice",argTypes:{onHover:{action:"onHover"},onSelect:{action:"onSelect"},value:{control:!1}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},l=({onHover:i,onSelect:c,choices:o})=>{const[s,n]=p.useState(o[0]?.value??"");return t(m,{label:"Editor",children:t(a,{choices:o,value:s,onSelect:(...r)=>{c(...r),n(...r)},onHover:i})})},e=l.bind({});e.args={choices:[{value:"arbitrary-choice-1",label:"Arbitrary Label #1",info:"Arbitrary Explanatory 1"},{value:"arbitrary-choice-2",label:"Arbitrary Label #2",info:"Arbitrary Explanatory 2"},{value:"arbitrary-choice-3",label:"Arbitrary Label #3",info:"Arbitrary Explanatory 3"}],value:"arbitrary-choice-1"};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`({
  onHover,
  onSelect,
  choices
}) => {
  const [choice, setChoice] = useState(choices[0]?.value ?? '');
  return <MenuGroup label="Editor">
            <MenuItemsChoice choices={choices} value={choice} onSelect={(...selectArgs) => {
      onSelect(...selectArgs);
      setChoice(...selectArgs);
    }} onHover={onHover} />
        </MenuGroup>;
}`,...e.parameters?.docs?.source}}};export{e as Default,B as default};
