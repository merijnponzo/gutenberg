import{r as l,f as i,j as e,G as S}from"./iframe-8EAZKkpm.js";import{B as g}from"./index-BfkDvmD8.js";import{P as c}from"./index-DG6bFUEV.js";import{P as w}from"./index-BgRbzKAs.js";import"./preload-helper-Zf8nSx-t.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";import"./floating-ui.react-dom-WQPH0HxP.js";import"./index-DGqWrd7A.js";import"./default-i18n-DPbERzeR.js";import"./platform-Dx-VEEF7.js";import"./index-FAnImt41.js";import"./index-mcCfYwbk.js";import"./index-jvG1DHAt.js";import"./index-PvjlB4n9.js";import"./index-CizcxelG.js";import"./index-CW9BFYu9.js";import"./index-D48Hxv_y.js";import"./index-DzNZrohY.js";import"./v4-CtRu48qb.js";import"./index-DDu9T8uz.js";import"./proxy-DYOxpWYB.js";import"./close-1pGUUvLy.js";import"./index-D4zU5mcb.js";const C=({children:o,...t})=>{const[r,n]=l.useState();return e("iframe",{...t,title:"My Iframe",srcDoc:"<!doctype html><html><body></body></html>",onLoad:s=>{s.currentTarget.contentDocument&&n(s.currentTarget.contentDocument.body)},children:r&&S.createPortal(o,r)})},R=o=>{const t="my-slot",[r,n]=l.useState(null);return i(w,{children:[e(c.Slot,{name:t}),e(C,{style:{width:"100%",height:"400px",border:"0",outline:"1px solid purple"},children:i("div",{style:{height:"200vh",paddingTop:"10vh"},children:[e("p",{style:{padding:"8px",background:"salmon",maxWidth:"200px",marginTop:"100px",marginLeft:"auto",marginRight:"auto"},ref:n,children:"Popover's anchor"}),e(c,{...o,__unstableSlotName:t,anchor:r})]})})]})},I=["top","top-start","top-end","right","right-start","right-end","bottom","bottom-start","bottom-end","left","left-start","left-end","overlay"],me={title:"Components/Overlays/Popover",id:"components-popover",component:c,subcomponents:{"Popover.Slot":c.Slot},argTypes:{anchor:{control:!1},anchorRef:{control:!1},anchorRect:{control:!1},children:{control:!1},focusOnMount:{control:{type:"select"},options:["firstElement",!0,!1]},getAnchorRect:{control:!1},onClose:{action:"onClose"},onFocusOutside:{action:"onFocusOutside"},__unstableSlotName:{control:!1}},parameters:{controls:{expanded:!0}}},P=o=>{const[t,r]=l.useState(null);return i("div",{style:{height:"200px",display:"flex",justifyContent:"center",alignItems:"center"},children:[e("p",{style:{padding:"8px",background:"salmon"},ref:r,children:"Popover's anchor"}),e(c,{...o,anchor:t})]})},a={decorators:[o=>{const[t,r]=l.useState(!1),n=l.useRef(),s=f=>{n.current&&f.target!==n.current||r(v=>!v)};return l.useEffect(()=>{n.current?.scrollIntoView?.({block:"center",inline:"center"})},[]),e("div",{style:{width:"300vw",height:"300vh",display:"flex",alignItems:"center",justifyContent:"center"},children:i(g,{__next40pxDefaultSize:!0,variant:"secondary",onClick:s,ref:n,children:["Toggle Popover",t&&e(o,{})]})})}],args:{children:e("div",{style:{width:"280px",whiteSpace:"normal"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."})}},d={...a,args:{...a.args,variant:"unstyled"}},p={render:({children:o,...t})=>i("div",{style:{minWidth:"600px",marginLeft:"auto",marginRight:"auto"},children:[e("h2",{children:"Resize / scroll the viewport to test the behavior of the popovers when they reach the viewport boundaries."}),e("div",{children:I.map(r=>i(P,{placement:r,...t,resize:r==="overlay"?!0:t.resize,children:[o,e("div",{children:i("small",{children:["(placement: ",r,")"]})})]},r))})]}),parameters:{controls:{exclude:["placement","position"]}},args:{...a.args,children:e("div",{style:{width:"280px",whiteSpace:"normal"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}),noArrow:!1,offset:10,resize:!1,flip:!1}},u={decorators:[o=>{const[t,r]=l.useState(200);return i("div",{style:{padding:"20px"},children:[i("div",{children:[e(g,{__next40pxDefaultSize:!0,variant:"primary",onClick:()=>r(t+100),style:{marginRight:"20px"},children:"Increase Size"}),e(g,{__next40pxDefaultSize:!0,variant:"primary",onClick:()=>r(t-100),children:"Decrease Size"})]}),e("p",{children:"When the height of the popover exceeds the available space in the canvas, a scrollbar inside the popover should appear."}),i("div",{children:[e("style",{children:`.components-popover { --dynamic-height: ${t}px; }`}),e(o,{})]})]})}],args:{...a.args,children:e("div",{style:{height:"var(--dynamic-height)",background:"#eee",padding:"20px"},children:"Content with dynamic height"})}},h={render:o=>e(R,{...o}),args:{...a.args}},m={render:function(t){const[r,n]=l.useState(!1),s=l.useRef(null),f=y=>{s.current&&y.target!==s.current||n(x=>!x)},v=()=>{t.onClose?.(),n(!1)},b=y=>{t.onFocusOutside?.(y),n(!1)};return l.useEffect(()=>{s.current?.scrollIntoView({block:"center",inline:"center"})},[]),e("div",{style:{width:"300vw",height:"300vh",display:"flex",alignItems:"center",justifyContent:"center"},children:i(g,{__next40pxDefaultSize:!0,variant:"secondary",onClick:f,ref:s,children:["Toggle Popover",r&&e(c,{...t,onClose:v,onFocusOutside:b,children:t.children})]})})},args:{...a.args,focusOnMount:!0,children:i("div",{style:{width:"280px",whiteSpace:"normal"},children:[e("p",{children:"Clicking outside triggers the onFocusOutside callback prop."}),e("p",{children:"Pressing the Escape key triggers the onClose callback prop."})]})}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  decorators: [Story => {
    const [isVisible, setIsVisible] = useState(false);
    const buttonRef = useRef<HTMLButtonElement | undefined>();
    const toggleVisible = (event: React.MouseEvent) => {
      if (buttonRef.current && event.target !== buttonRef.current) {
        return;
      }
      setIsVisible(state => !state);
    };
    useEffect(() => {
      buttonRef.current?.scrollIntoView?.({
        block: 'center',
        inline: 'center'
      });
    }, []);
    return <div style={{
      width: '300vw',
      height: '300vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
                    <Button __next40pxDefaultSize variant="secondary" onClick={toggleVisible} ref={buttonRef}>
                        Toggle Popover
                        {isVisible && <Story />}
                    </Button>
                </div>;
  }],
  args: {
    children: <div style={{
      width: '280px',
      whiteSpace: 'normal'
    }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
            </div>
  }
}`,...a.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    variant: 'unstyled'
  }
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: ({
    children,
    ...args
  }) => <div style={{
    minWidth: '600px',
    marginLeft: 'auto',
    marginRight: 'auto'
  }}>
            <h2>
                Resize / scroll the viewport to test the behavior of the
                popovers when they reach the viewport boundaries.
            </h2>
            <div>
                {AVAILABLE_PLACEMENTS.map(p => <PopoverWithAnchor key={p} placement={p} {...args} resize={p === 'overlay' ? true : args.resize}>
                        {children}
                        <div>
                            <small>(placement: {p})</small>
                        </div>
                    </PopoverWithAnchor>)}
            </div>
        </div>,
  // Excluding placement and position since they all possible values
  // are passed directly in code.
  parameters: {
    controls: {
      exclude: ['placement', 'position']
    }
  },
  args: {
    ...Default.args,
    children: <div style={{
      width: '280px',
      whiteSpace: 'normal'
    }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </div>,
    noArrow: false,
    offset: 10,
    resize: false,
    flip: false
  }
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  decorators: [Story => {
    const [height, setHeight] = useState(200);
    const increase = () => setHeight(height + 100);
    const decrease = () => setHeight(height - 100);
    return <div style={{
      padding: '20px'
    }}>
                    <div>
                        <Button __next40pxDefaultSize variant="primary" onClick={increase} style={{
          marginRight: '20px'
        }}>
                            Increase Size
                        </Button>

                        <Button __next40pxDefaultSize variant="primary" onClick={decrease}>
                            Decrease Size
                        </Button>
                    </div>

                    <p>
                        When the height of the popover exceeds the available
                        space in the canvas, a scrollbar inside the popover
                        should appear.
                    </p>

                    <div>
                        <style>{\`.components-popover { --dynamic-height: \${height}px; }\`}</style>
                        <Story />
                    </div>
                </div>;
  }],
  args: {
    ...Default.args,
    children: <div style={{
      height: 'var(--dynamic-height)',
      background: '#eee',
      padding: '20px'
    }}>
                Content with dynamic height
            </div>
  }
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <PopoverInsideIframeRenderedInExternalSlot {...args} />,
  args: {
    ...Default.args
  }
}`,...h.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function WithCloseHandlersStory(args) {
    const [isVisible, setIsVisible] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const toggleVisible = (event: React.MouseEvent) => {
      if (buttonRef.current && event.target !== buttonRef.current) {
        return;
      }
      setIsVisible(prev => !prev);
    };
    const handleClose = () => {
      args.onClose?.();
      setIsVisible(false);
    };
    const handleFocusOutside = (e: React.SyntheticEvent) => {
      args.onFocusOutside?.(e);
      setIsVisible(false);
    };
    useEffect(() => {
      buttonRef.current?.scrollIntoView({
        block: 'center',
        inline: 'center'
      });
    }, []);
    return <div style={{
      width: '300vw',
      height: '300vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
                <Button __next40pxDefaultSize variant="secondary" onClick={toggleVisible} ref={buttonRef}>
                    Toggle Popover
                    {isVisible && <Popover {...args} onClose={handleClose} onFocusOutside={handleFocusOutside}>
                            {args.children}
                        </Popover>}
                </Button>
            </div>;
  },
  args: {
    ...Default.args,
    focusOnMount: true,
    children: <div style={{
      width: '280px',
      whiteSpace: 'normal'
    }}>
                <p>
                    Clicking outside triggers the onFocusOutside callback prop.
                </p>
                <p>
                    Pressing the Escape key triggers the onClose callback prop.
                </p>
            </div>
  }
}`,...m.parameters?.docs?.source}}};export{p as AllPlacements,a as Default,u as DynamicHeight,d as Unstyled,m as WithCloseHandlers,h as WithSlotOutsideIframe,me as default};
