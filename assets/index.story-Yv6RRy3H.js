import{r as x,f as l,j as o,F as M}from"./iframe-8EAZKkpm.js";import{B as a}from"./index-BfkDvmD8.js";import{I as q}from"./index-DhC1P3KA.js";import{M as p}from"./index-B2l1zTj2.js";import{f as g}from"./fullscreen-DlDxnsiA.js";import"./preload-helper-Zf8nSx-t.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";import"./input-base-c_5WHtX4.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./component-Ca7vI7RK.js";import"./context-Cy08FpOA.js";import"./use-responsive-value-897ekoG2.js";import"./space-CjrGwnR-.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";import"./component-DOXqNcUb.js";import"./hook-CyCpyPsf.js";import"./names-BarMHYgS.js";import"./config-values-CkVNYk_w.js";import"./colors-values-BSq3yUT9.js";import"./index-CWa7Pedq.js";import"./hook-CU8NIJNH.js";import"./values-CtPxXHrl.js";import"./base-control-styles-BpcxPBU1.js";import"./font-Cck9kG94.js";import"./box-sizing-DDIeAART.js";import"./rtl-Ba76vBsq.js";import"./default-i18n-DPbERzeR.js";import"./use-deprecated-props-BokcF_Hx.js";import"./use-gesture-react.esm-DJWtDY94.js";import"./actions-elSjqZJg.js";import"./with-ignore-ime-events-BK39a-UH.js";import"./index-CgNIRpbm.js";import"./deprecated-36px-size-D8eD3A_0.js";import"./index-FAnImt41.js";import"./index-mcCfYwbk.js";import"./index-jvG1DHAt.js";import"./index-CizcxelG.js";import"./index-DzNZrohY.js";import"./v4-CtRu48qb.js";import"./index-CW9BFYu9.js";import"./component-DlgZOL0Q.js";import"./get-scroll-container-N9jTgEaT.js";import"./assert-is-defined-13wscoI_.js";import"./close-1pGUUvLy.js";const Be={component:p,title:"Components/Overlays/Modal",id:"components-modal",argTypes:{children:{control:!1},onKeyDown:{control:!1},focusOnMount:{options:[!0,!1,"firstElement","firstContentElement"],control:{type:"select"}},role:{control:{type:"text"}},onRequestClose:{action:"onRequestClose"},isDismissible:{control:{type:"boolean"}}},parameters:{controls:{expanded:!0}}},r=({onRequestClose:u,...m})=>{const[c,n]=x.useState(!1),d=()=>n(!0),s=f=>{n(!1),u(f)};return l(M,{children:[o(a,{__next40pxDefaultSize:!0,variant:"secondary",onClick:d,children:"Open Modal"}),c&&l(p,{onRequestClose:s,...m,children:[o("p",{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."}),o(q,{__next40pxDefaultSize:!0,style:{marginBottom:"20px"}}),o(a,{__next40pxDefaultSize:!0,variant:"secondary",onClick:s,children:"Close Modal"})]})]})},e=r.bind({});e.args={title:"Title"};e.parameters={docs:{source:{code:""}}};const i=r.bind({});i.args={size:"small"};i.storyName="With size: small";const t=r.bind({});t.args={...e.args,headerActions:o(a,{icon:g,label:"Fullscreen mode",size:"compact"}),children:o("div",{style:{height:"200px"}})};t.parameters={...e.parameters};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`({
  onRequestClose,
  ...args
}) => {
  const [isOpen, setOpen] = useState(false);
  const openModal = () => setOpen(true);
  const closeModal: ModalProps['onRequestClose'] = event => {
    setOpen(false);
    onRequestClose(event);
  };
  return <>
            <Button __next40pxDefaultSize variant="secondary" onClick={openModal}>
                Open Modal
            </Button>
            {isOpen && <Modal onRequestClose={closeModal} {...args}>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor incididunt ut labore et magna
                        aliqua. Ut enim ad minim veniam, quis nostrud
                        exercitation ullamco laboris nisi ut aliquip ex ea ea
                        commodo consequat. Duis aute irure dolor in
                        reprehenderit in voluptate velit esse cillum dolore eu
                        fugiat nulla pariatur. Excepteur sint occaecat cupidatat
                        non proident, sunt in culpa qui officia deserunt mollit
                        anim id est laborum.
                    </p>

                    <InputControl __next40pxDefaultSize style={{
        marginBottom: '20px'
      }} />

                    <Button __next40pxDefaultSize variant="secondary" onClick={closeModal}>
                        Close Modal
                    </Button>
                </Modal>}
        </>;
}`,...e.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`({
  onRequestClose,
  ...args
}) => {
  const [isOpen, setOpen] = useState(false);
  const openModal = () => setOpen(true);
  const closeModal: ModalProps['onRequestClose'] = event => {
    setOpen(false);
    onRequestClose(event);
  };
  return <>
            <Button __next40pxDefaultSize variant="secondary" onClick={openModal}>
                Open Modal
            </Button>
            {isOpen && <Modal onRequestClose={closeModal} {...args}>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor incididunt ut labore et magna
                        aliqua. Ut enim ad minim veniam, quis nostrud
                        exercitation ullamco laboris nisi ut aliquip ex ea ea
                        commodo consequat. Duis aute irure dolor in
                        reprehenderit in voluptate velit esse cillum dolore eu
                        fugiat nulla pariatur. Excepteur sint occaecat cupidatat
                        non proident, sunt in culpa qui officia deserunt mollit
                        anim id est laborum.
                    </p>

                    <InputControl __next40pxDefaultSize style={{
        marginBottom: '20px'
      }} />

                    <Button __next40pxDefaultSize variant="secondary" onClick={closeModal}>
                        Close Modal
                    </Button>
                </Modal>}
        </>;
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`({
  onRequestClose,
  ...args
}) => {
  const [isOpen, setOpen] = useState(false);
  const openModal = () => setOpen(true);
  const closeModal: ModalProps['onRequestClose'] = event => {
    setOpen(false);
    onRequestClose(event);
  };
  return <>
            <Button __next40pxDefaultSize variant="secondary" onClick={openModal}>
                Open Modal
            </Button>
            {isOpen && <Modal onRequestClose={closeModal} {...args}>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor incididunt ut labore et magna
                        aliqua. Ut enim ad minim veniam, quis nostrud
                        exercitation ullamco laboris nisi ut aliquip ex ea ea
                        commodo consequat. Duis aute irure dolor in
                        reprehenderit in voluptate velit esse cillum dolore eu
                        fugiat nulla pariatur. Excepteur sint occaecat cupidatat
                        non proident, sunt in culpa qui officia deserunt mollit
                        anim id est laborum.
                    </p>

                    <InputControl __next40pxDefaultSize style={{
        marginBottom: '20px'
      }} />

                    <Button __next40pxDefaultSize variant="secondary" onClick={closeModal}>
                        Close Modal
                    </Button>
                </Modal>}
        </>;
}`,...t.parameters?.docs?.source},description:{story:"The `headerActions` prop can be used to add auxiliary actions to the header, for example a fullscreen mode toggle.",...t.parameters?.docs?.description}}};export{e as Default,t as WithHeaderActions,i as WithsizeSmall,Be as default};
