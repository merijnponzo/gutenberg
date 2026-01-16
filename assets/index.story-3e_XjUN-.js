import{j as i}from"./iframe-8EAZKkpm.js";import{a as e}from"./default-i18n-DPbERzeR.js";import{b as s}from"./index-C-Rrdw2W.js";import{W as a}from"./index-BYmjh5Xx.js";import"./preload-helper-Zf8nSx-t.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-DpRlw6vK.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BMzsbdcX.js";import"./index-DR8q1p73.js";import"./index-B1qErmAE.js";import"./component-IHo9DoAt.js";import"./component-BVYDDk7I.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-CK8hcbFu.js";import"./index-C9o5vZkq.js";import"./index-AsR9ouj4.js";import"./index-CizcxelG.js";import"./use-controlled-value-Cx5H6upZ.js";import"./index-BMVdGsNN.js";import"./floating-ui.react-dom-WQPH0HxP.js";import"./index-DGqWrd7A.js";import"./platform-Dx-VEEF7.js";import"./index-FAnImt41.js";import"./index-mcCfYwbk.js";import"./index-jvG1DHAt.js";import"./index-PvjlB4n9.js";import"./index-CW9BFYu9.js";import"./index-DDu9T8uz.js";import"./v4-CtRu48qb.js";import"./client-CRZaeLj6.js";import"./index-D4zU5mcb.js";import"./proxy-DYOxpWYB.js";import"./close-1pGUUvLy.js";import"./menu-CKOJXJP2.js";import"./index-6du4FL3a.js";import"./more-vertical-Ci3nQINm.js";const X={title:"BlockEditor/Warning",component:a,parameters:{docs:{canvas:{sourceState:"shown"},description:{component:"Displays a warning message with optional action buttons and secondary actions dropdown."}}},argTypes:{children:{control:"text",description:"Intended to represent the block to which the warning pertains.",table:{type:{summary:"string|element"}}},className:{control:"text",description:"Classes to pass to element.",table:{type:{summary:"string"}}},actions:{control:"object",description:"An array of elements to be rendered as action buttons in the warning element.",table:{type:{summary:"Element[]"}}},secondaryActions:{control:"object",description:"An array of { title, onClick } to be rendered as options in a dropdown of secondary actions.",table:{type:{summary:"{ title: string, onClick: Function }[]"}}}}},t={args:{children:e("This block ran into an issue.")}},r={args:{...t.args,actions:[i(s,{__next40pxDefaultSize:!0,variant:"primary",children:e("Fix issue")},"fix-issue")]}},o={args:{...t.args,secondaryActions:[{title:e("Get help")},{title:e("Remove block")}]}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    children: __('This block ran into an issue.')
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    actions: [<Button key="fix-issue" __next40pxDefaultSize variant="primary">
                {__('Fix issue')}
            </Button>]
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    secondaryActions: [{
      title: __('Get help')
    }, {
      title: __('Remove block')
    }]
  }
}`,...o.parameters?.docs?.source}}};export{t as Default,r as WithActions,o as WithSecondaryActions,X as default};
