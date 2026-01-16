import{j as n,f as a,F as c}from"./iframe-8EAZKkpm.js";import{D as u}from"./index-CEp3C1yT.js";import{B as g}from"./index-BfkDvmD8.js";import{M as r,a as d}from"./index-KQ5xqaWn.js";import{D as p}from"./dropdown-content-wrapper-XIBNhaQb.js";import"./preload-helper-Zf8nSx-t.js";import"./index-CizcxelG.js";import"./index-Bo2Vpf4E.js";import"./index-DG6bFUEV.js";import"./floating-ui.react-dom-WQPH0HxP.js";import"./index-DGqWrd7A.js";import"./default-i18n-DPbERzeR.js";import"./platform-Dx-VEEF7.js";import"./index-FAnImt41.js";import"./index-mcCfYwbk.js";import"./index-jvG1DHAt.js";import"./index-PvjlB4n9.js";import"./index-CW9BFYu9.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./index-D48Hxv_y.js";import"./index-BgRbzKAs.js";import"./index-DDu9T8uz.js";import"./index-DzNZrohY.js";import"./v4-CtRu48qb.js";import"./component-CzfiJGTE.js";import"./index-D4zU5mcb.js";import"./index-BOsF03Ms.js";import"./index-C2M1HtH8.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./dropdown-motion-BuMQU1CT.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./proxy-DYOxpWYB.js";import"./close-1pGUUvLy.js";import"./index-B1qErmAE.js";import"./use-controlled-value-bLr3dyfm.js";import"./index-BYt0gLO6.js";import"./component-DLSH3yDD.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-CjrGwnR-.js";const{fn:s}=__STORYBOOK_MODULE_TEST__,de={title:"Components/Overlays/Dropdown",id:"components-dropdown",component:u,subcomponents:{DropdownContentWrapper:p},args:{onClose:s(),onToggle:s()},argTypes:{focusOnMount:{options:["firstElement",!0,!1],control:{type:"radio"}},position:{control:!1},renderContent:{control:!1},renderToggle:{control:!1},open:{control:!1},defaultOpen:{control:!1},onToggle:{control:!1},onClose:{control:!1}},parameters:{controls:{expanded:!0}}},e={args:{renderToggle:({isOpen:m,onToggle:l})=>n(g,{__next40pxDefaultSize:!0,onClick:l,"aria-expanded":m,variant:"primary",children:"Open dropdown"}),renderContent:()=>n("div",{children:"This is the dropdown content."})}},o={...e,args:{...e.args,renderContent:()=>a(p,{paddingSize:"medium",children:["Content wrapped with ",n("code",{children:'paddingSize="medium"'}),"."]})}},t={...e,args:{...e.args,renderContent:()=>a(p,{paddingSize:"none",children:["Content wrapped with ",n("code",{children:'paddingSize="none"'}),"."]})}},i={...e,args:{...e.args,renderContent:()=>a(c,{children:[n(r,{children:"Standalone Item"}),a(d,{label:"Group 1",children:[n(r,{children:"Item 1"}),n(r,{children:"Item 2"})]}),a(d,{label:"Group 2",children:[n(r,{children:"Item 1"}),n(r,{children:"Item 2"})]})]})}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    renderToggle: ({
      isOpen,
      onToggle
    }) => <Button __next40pxDefaultSize onClick={onToggle} aria-expanded={isOpen} variant="primary">
                Open dropdown
            </Button>,
    renderContent: () => <div>This is the dropdown content.</div>
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    renderContent: () => <DropdownContentWrapper paddingSize="medium">
                {/* eslint-disable react/no-unescaped-entities */}
                Content wrapped with <code>paddingSize="medium"</code>.
                {/* eslint-enable react/no-unescaped-entities */}
            </DropdownContentWrapper>
  }
}`,...o.parameters?.docs?.source},description:{story:'To apply more padding to the dropdown content, use the provided `<DropdownContentWrapper>`\nconvenience wrapper. A `paddingSize` of `"medium"` is suitable for relatively larger dropdowns (default is `"small"`).',...o.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    renderContent: () => <DropdownContentWrapper paddingSize="none">
                {/* eslint-disable react/no-unescaped-entities */}
                Content wrapped with <code>paddingSize="none"</code>.
                {/* eslint-enable react/no-unescaped-entities */}
            </DropdownContentWrapper>
  }
}`,...t.parameters?.docs?.source},description:{story:'The `<DropdownContentWrapper>` convenience wrapper can also be used to remove padding entirely,\nwith a `paddingSize` of `"none"`. This can also serve as a clean foundation to add arbitrary\npaddings, for example when child components already have padding on their own.',...t.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    renderContent: () => <>
                <MenuItem>Standalone Item</MenuItem>
                <MenuGroup label="Group 1">
                    <MenuItem>Item 1</MenuItem>
                    <MenuItem>Item 2</MenuItem>
                </MenuGroup>
                <MenuGroup label="Group 2">
                    <MenuItem>Item 1</MenuItem>
                    <MenuItem>Item 2</MenuItem>
                </MenuGroup>
            </>
  }
}`,...i.parameters?.docs?.source}}};export{e as Default,i as WithMenuItems,o as WithMorePadding,t as WithNoPadding,de as default};
