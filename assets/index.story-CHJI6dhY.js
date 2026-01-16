import{r as c,j as o,f as e}from"./iframe-8EAZKkpm.js";import{B as n}from"./index-BfkDvmD8.js";import{S as l}from"./index-D48Hxv_y.js";import"./preload-helper-Zf8nSx-t.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";const O={component:l,title:"Components/Utilities/ScrollLock",id:"components-scrolllock",parameters:{controls:{hideNoControlsWarning:!0},docs:{canvas:{sourceState:"shown"}}}};function s(t){return o("div",{style:{backgroundColor:"#fff",backgroundImage:"linear-gradient(transparent 50%, rgba(0, 0, 0, 0.05) 50%)",backgroundSize:"50px 50px",height:3e3,position:"relative"},...t})}function a(t){const{children:i}=t;return o("div",{style:{position:"sticky",top:0,padding:40,display:"flex",justifyContent:"center",textAlign:"center"},children:o("div",{children:i})})}const r=()=>{const[t,i]=c.useState(!1);return o("div",{style:{height:1e3},children:o("div",{style:{overflow:"auto",height:240,border:"1px solid lightgray"},children:e(s,{children:[e("div",{children:["Start scrolling down. Once you scroll to the end of this container with the stripes, the rest of the page will continue scrolling. ",o("code",{children:"ScrollLock"}),' prevents this "scroll bleed" from happening.']}),e(a,{children:[o(n,{__next40pxDefaultSize:!0,variant:"primary",onClick:()=>i(!t),children:"Toggle Scroll Lock"}),t&&o(l,{}),e("p",{children:["Scroll locked:"," ",o("strong",{children:t?"Yes":"No"})]})]})]})})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => {
  const [isScrollLocked, setScrollLocked] = useState(false);
  const toggleLock = () => setScrollLocked(!isScrollLocked);
  return <div style={{
    height: 1000
  }}>
            <div style={{
      overflow: 'auto',
      height: 240,
      border: '1px solid lightgray'
    }}>
                <StripedBackground>
                    <div>
                        Start scrolling down. Once you scroll to the end of this
                        container with the stripes, the rest of the page will
                        continue scrolling. <code>ScrollLock</code> prevents
                        this &quot;scroll bleed&quot; from happening.
                    </div>
                    <ToggleContainer>
                        <Button __next40pxDefaultSize variant="primary" onClick={toggleLock}>
                            Toggle Scroll Lock
                        </Button>
                        {isScrollLocked && <ScrollLock />}
                        <p>
                            Scroll locked:{' '}
                            <strong>{isScrollLocked ? 'Yes' : 'No'}</strong>
                        </p>
                    </ToggleContainer>
                </StripedBackground>
            </div>
        </div>;
}`,...r.parameters?.docs?.source}}};export{r as Default,O as default};
