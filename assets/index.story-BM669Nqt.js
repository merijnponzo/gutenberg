import{r as e,j as o,f as C,F as b}from"./iframe-8EAZKkpm.js";import{B as d}from"./index-BfkDvmD8.js";import{a as _}from"./default-i18n-DPbERzeR.js";import{M as z}from"./index-B2l1zTj2.js";import{c as R,u as j,a as L}from"./use-context-system-E80hc6yR.js";import{T as W}from"./component-DOXqNcUb.js";import{F}from"./component-Ca7vI7RK.js";import{V as H}from"./component-BXxvc5D_.js";import"./preload-helper-Zf8nSx-t.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./component-DLSH3yDD.js";import"./component-CzfiJGTE.js";import"./index-FAnImt41.js";import"./index-mcCfYwbk.js";import"./index-jvG1DHAt.js";import"./index-CizcxelG.js";import"./index-DzNZrohY.js";import"./v4-CtRu48qb.js";import"./with-ignore-ime-events-BK39a-UH.js";import"./index-CW9BFYu9.js";import"./config-values-CkVNYk_w.js";import"./colors-values-BSq3yUT9.js";import"./component-DlgZOL0Q.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-CjrGwnR-.js";import"./rtl-Ba76vBsq.js";import"./get-scroll-container-N9jTgEaT.js";import"./assert-is-defined-13wscoI_.js";import"./close-1pGUUvLy.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./hook-CyCpyPsf.js";import"./names-BarMHYgS.js";import"./index-CWa7Pedq.js";import"./hook-CU8NIJNH.js";import"./values-CtPxXHrl.js";import"./context-Cy08FpOA.js";import"./use-responsive-value-897ekoG2.js";import"./hook-DX-4iDra.js";import"./get-valid-children-DrY2_Y3G.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";const K={name:"7g5ii0",styles:"&&{z-index:1000001;}"},M=(m,p)=>{const{isOpen:r,onConfirm:i,onCancel:s,children:g,confirmButtonText:h,cancelButtonText:a,isBusy:f,...T}=j(m,"ConfirmDialog"),v=L()(K),O=e.useRef(),x=e.useRef(),[A,u]=e.useState(),[D,w]=e.useState();e.useEffect(()=>{const n=typeof r<"u";u(n?r:!0),w(!n)},[r]);const l=e.useCallback(n=>S=>{n?.(S),D&&u(!1)},[D,u]),E=e.useCallback(n=>{!(n.target===O.current||n.target===x.current)&&n.key==="Enter"&&l(i)(n)},[l,i]),y=a??_("Cancel"),V=h??_("OK");return o(b,{children:A&&o(z,{onRequestClose:l(s),onKeyDown:E,closeButtonLabel:y,isDismissible:!0,ref:p,overlayClassName:v,__experimentalHideHeader:!0,...T,children:C(H,{spacing:8,children:[o(W,{children:g}),C(F,{direction:"row",justify:"flex-end",children:[o(d,{__next40pxDefaultSize:!0,ref:O,variant:"tertiary",onClick:l(s),accessibleWhenDisabled:!0,disabled:f,children:y}),o(d,{__next40pxDefaultSize:!0,ref:x,variant:"primary",onClick:l(i),accessibleWhenDisabled:!0,disabled:f,isBusy:f,children:V})]})]})})})},I=R(M,"ConfirmDialog"),{fn:B}=__STORYBOOK_MODULE_TEST__,qn={component:I,title:"Components/Overlays/ConfirmDialog",id:"components-confirmdialog",argTypes:{isOpen:{control:!1}},tags:["status-experimental"],args:{onCancel:B(),onConfirm:B()},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},k=({onConfirm:m,onCancel:p,...r})=>{const[i,s]=e.useState(!1);return C(b,{children:[o(d,{__next40pxDefaultSize:!0,variant:"primary",onClick:()=>s(!0),children:"Open ConfirmDialog"}),o(I,{...r,isOpen:i,onConfirm:a=>{m(a),s(!1)},onCancel:a=>{p?.(a),s(!1)},children:r.children})]})},t=k.bind({}),N=`() => {
  const [ isOpen, setIsOpen ] = useState( false );
  const [ confirmVal, setConfirmVal ] = useState('');

  const handleConfirm = () => {
    setConfirmVal( 'Confirmed!' );
    setIsOpen( false );
  };

  const handleCancel = () => {
    setConfirmVal( 'Cancelled' );
    setIsOpen( false );
  };

  return (
    <>
      <ConfirmDialog
        isOpen={ isOpen }
        onConfirm={ handleConfirm }
        onCancel={ handleCancel }
      >
        Would you like to privately publish the post now?
      </ConfirmDialog>

      <Heading level={ 1 }>{ confirmVal }</Heading>

      <Button variant="primary" onClick={ () => setIsOpen( true ) }>
        Open ConfirmDialog
      </Button>
    </>
  );
};`;t.args={children:"Would you like to privately publish the post now?"};t.parameters={docs:{source:{code:N,language:"jsx",type:"auto"}}};const c=k.bind({});c.args={...t.args,cancelButtonText:"No thanks",confirmButtonText:"Yes please!"};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`({
  onConfirm,
  onCancel,
  ...args
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleConfirm: typeof onConfirm = confirmArgs => {
    onConfirm(confirmArgs);
    setIsOpen(false);
  };
  const handleCancel: typeof onCancel = cancelArgs => {
    onCancel?.(cancelArgs);
    setIsOpen(false);
  };
  return <>
            <Button __next40pxDefaultSize variant="primary" onClick={() => setIsOpen(true)}>
                Open ConfirmDialog
            </Button>

            <ConfirmDialog {...args} isOpen={isOpen} onConfirm={handleConfirm} onCancel={handleCancel}>
                {args.children}
            </ConfirmDialog>
        </>;
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`({
  onConfirm,
  onCancel,
  ...args
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleConfirm: typeof onConfirm = confirmArgs => {
    onConfirm(confirmArgs);
    setIsOpen(false);
  };
  const handleCancel: typeof onCancel = cancelArgs => {
    onCancel?.(cancelArgs);
    setIsOpen(false);
  };
  return <>
            <Button __next40pxDefaultSize variant="primary" onClick={() => setIsOpen(true)}>
                Open ConfirmDialog
            </Button>

            <ConfirmDialog {...args} isOpen={isOpen} onConfirm={handleConfirm} onCancel={handleCancel}>
                {args.children}
            </ConfirmDialog>
        </>;
}`,...c.parameters?.docs?.source}}};export{t as Default,c as WithCustomButtonLabels,qn as default};
