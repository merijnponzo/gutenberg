import{f as l,j as e}from"./iframe-8EAZKkpm.js";import{F as t}from"./component-CSiKPn9W.js";import{F as s}from"./component-DrrAy6We.js";import{F as m}from"./component-Ca7vI7RK.js";import{V as c}from"./component-CzfiJGTE.js";import"./preload-helper-Zf8nSx-t.js";import"./hook-Czzeq4S5.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./context-Cy08FpOA.js";import"./index-Bo2Vpf4E.js";import"./use-responsive-value-897ekoG2.js";import"./space-CjrGwnR-.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";const w={component:m,title:"Components/Flex",subcomponents:{FlexBlock:s,FlexItem:t},argTypes:{align:{control:{type:"text"}},as:{control:{type:"text"}},children:{control:!1},gap:{control:{type:"text"}},justify:{control:{type:"text"}},isReversed:{table:{disable:!0}}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},r=({children:o})=>e(c,{style:{backgroundColor:"#eee",padding:10},children:o}),n=({...o})=>l(m,{...o,children:[e(t,{children:e(r,{children:"Item 1"})}),e(t,{children:e(r,{children:"Item 2"})}),e(t,{children:e(r,{children:"Item 3"})})]});n.args={};const a=({...o})=>l(m,{...o,children:[e(t,{children:e(r,{children:"Item 1"})}),e(s,{children:e(r,{children:"Item 2"})}),e(t,{children:e(r,{children:"Item 3"})}),e(t,{children:e(r,{children:"Item 4"})})]});a.args={direction:["column","row"]};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  return <Flex {...args}>
            <FlexItem>
                <GrayBox>Item 1</GrayBox>
            </FlexItem>
            <FlexItem>
                <GrayBox>Item 2</GrayBox>
            </FlexItem>
            <FlexItem>
                <GrayBox>Item 3</GrayBox>
            </FlexItem>
        </Flex>;
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  return <Flex {...args}>
            <FlexItem>
                <GrayBox>Item 1</GrayBox>
            </FlexItem>
            <FlexBlock>
                <GrayBox>Item 2</GrayBox>
            </FlexBlock>
            <FlexItem>
                <GrayBox>Item 3</GrayBox>
            </FlexItem>
            <FlexItem>
                <GrayBox>Item 4</GrayBox>
            </FlexItem>
        </Flex>;
}`,...a.parameters?.docs?.source}}};export{n as Default,a as ResponsiveDirection,w as default};
