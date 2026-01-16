import{j as o}from"./iframe-8EAZKkpm.js";import{V as p}from"./component-BXxvc5D_.js";import{V as i}from"./component-CzfiJGTE.js";import"./preload-helper-Zf8nSx-t.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./hook-DX-4iDra.js";import"./values-CtPxXHrl.js";import"./get-valid-children-DrY2_Y3G.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./context-Cy08FpOA.js";import"./index-Bo2Vpf4E.js";import"./use-responsive-value-897ekoG2.js";import"./space-CjrGwnR-.js";const r={top:"top",topLeft:"topLeft",topRight:"topRight",left:"left",center:"center",right:"right",bottom:"bottom",bottomLeft:"bottomLeft",bottomRight:"bottomRight",edge:"edge",stretch:"stretch"},v={component:p,title:"Components/Layout/VStack",id:"components-vstack",argTypes:{alignment:{control:{type:"select"},options:Object.keys(r),mapping:r},as:{control:{type:"text"}},direction:{control:{type:"text"}},justify:{control:{type:"text"}},spacing:{control:{type:"text"}}},tags:["status-experimental"],parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},m=n=>o(p,{...n,style:{background:"#eee",minHeight:"200px"},children:["One","Two","Three","Four","Five"].map(e=>o(i,{style:{background:"#b9f9ff"},children:e},e))}),t=m.bind({});t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`props => {
  return <VStack {...props} style={{
    background: '#eee',
    minHeight: '200px'
  }}>
            {['One', 'Two', 'Three', 'Four', 'Five'].map(text => <View key={text} style={{
      background: '#b9f9ff'
    }}>
                    {text}
                </View>)}
        </VStack>;
}`,...t.parameters?.docs?.source}}};export{t as Default,v as default};
