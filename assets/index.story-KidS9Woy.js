import{f as m,j as o,F as s}from"./iframe-8EAZKkpm.js";import{D as u}from"./index-BYac1SXZ.js";import{M as r,a as c}from"./index-KQ5xqaWn.js";import{m as p}from"./more-Cd5v52aq.js";import{c as d}from"./chevron-down-C4hCMJG-.js";import{m as a}from"./menu-CKOJXJP2.js";import{a as i}from"./arrow-up-DuHZuLK9.js";import{a as l}from"./arrow-down-CE4bLLqC.js";import{t as M}from"./trash-BxUaQS6a.js";import"./preload-helper-Zf8nSx-t.js";import"./index-BfkDvmD8.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";import"./index-CEp3C1yT.js";import"./index-CizcxelG.js";import"./index-DG6bFUEV.js";import"./floating-ui.react-dom-WQPH0HxP.js";import"./index-DGqWrd7A.js";import"./default-i18n-DPbERzeR.js";import"./platform-Dx-VEEF7.js";import"./index-FAnImt41.js";import"./index-mcCfYwbk.js";import"./index-jvG1DHAt.js";import"./index-PvjlB4n9.js";import"./index-CW9BFYu9.js";import"./index-D48Hxv_y.js";import"./index-BgRbzKAs.js";import"./index-DDu9T8uz.js";import"./index-DzNZrohY.js";import"./v4-CtRu48qb.js";import"./index-D4zU5mcb.js";import"./proxy-DYOxpWYB.js";import"./close-1pGUUvLy.js";import"./use-controlled-value-bLr3dyfm.js";import"./menu-DPEIWFDG.js";import"./container-DqtFfjyp.js";const{fn:w}=__STORYBOOK_MODULE_TEST__,Co={title:"Components/Actions/DropdownMenu",component:u,id:"components-dropdownmenu",parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}},args:{onToggle:w()},argTypes:{icon:{options:["menu","chevronDown","more"],mapping:{menu:a,chevronDown:d,more:p},control:{type:"select"}},open:{control:!1},defaultOpen:{control:!1},onToggle:{control:!1}}},n={args:{label:"Select a direction.",icon:a,controls:[{title:"First Menu Item Label",icon:i,onClick:()=>console.log("up!")},{title:"Second Menu Item Label",icon:l,onClick:()=>console.log("down!")}]}},t={...n,parameters:{docs:{source:{code:`<DropdownMenu label="Select a direction." icon={ more }>
  <MenuGroup>
    <MenuItem icon={ arrowUp } onClick={ onClose }>
      Move Up
    </MenuItem>
    <MenuItem icon={ arrowDown } onClick={ onClose }>
      Move Down
    </MenuItem>
  </MenuGroup>
  <MenuGroup>
    <MenuItem icon={ trash } onClick={ onClose }>
      Remove
    </MenuItem>
  </MenuGroup>
</DropdownMenu>`,language:"jsx",type:"auto"}}},args:{label:"Select a direction.",icon:p,children:({onClose:e})=>m(s,{children:[o(r,{icon:i,onClick:e,children:"Standalone Item"}),m(c,{children:[o(r,{icon:i,onClick:e,children:"Move Up"}),o(r,{icon:l,onClick:e,children:"Move Down"})]}),o(c,{children:o(r,{icon:M,onClick:e,children:"Remove"})})]})}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Select a direction.',
    icon: menu,
    controls: [{
      title: 'First Menu Item Label',
      icon: arrowUp,
      // eslint-disable-next-line no-console
      onClick: () => console.log('up!')
    }, {
      title: 'Second Menu Item Label',
      icon: arrowDown,
      // eslint-disable-next-line no-console
      onClick: () => console.log('down!')
    }]
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  ...Default,
  // Adding custom source because Storybook is not able to show the contents of
  // the \`children\` prop correctly in the code snippet.
  parameters: {
    docs: {
      source: {
        code: \`<DropdownMenu label="Select a direction." icon={ more }>
  <MenuGroup>
    <MenuItem icon={ arrowUp } onClick={ onClose }>
      Move Up
    </MenuItem>
    <MenuItem icon={ arrowDown } onClick={ onClose }>
      Move Down
    </MenuItem>
  </MenuGroup>
  <MenuGroup>
    <MenuItem icon={ trash } onClick={ onClose }>
      Remove
    </MenuItem>
  </MenuGroup>
</DropdownMenu>\`,
        language: 'jsx',
        type: 'auto'
      }
    }
  },
  args: {
    label: 'Select a direction.',
    icon: more,
    children: ({
      onClose
    }) => <>
                <MenuItem icon={arrowUp} onClick={onClose}>
                    Standalone Item
                </MenuItem>
                <MenuGroup>
                    <MenuItem icon={arrowUp} onClick={onClose}>
                        Move Up
                    </MenuItem>
                    <MenuItem icon={arrowDown} onClick={onClose}>
                        Move Down
                    </MenuItem>
                </MenuGroup>
                <MenuGroup>
                    <MenuItem icon={trash} onClick={onClose}>
                        Remove
                    </MenuItem>
                </MenuGroup>
            </>
  }
}`,...t.parameters?.docs?.source}}};export{n as Default,t as WithChildren,Co as default};
