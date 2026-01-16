import{r as d,j as i,f,F as x}from"./iframe-8EAZKkpm.js";import{B as L}from"./index-BfkDvmD8.js";import{d as ct}from"./index-Bo2Vpf4E.js";import{i as st}from"./index-D4zU5mcb.js";import{w as dt}from"./index-BtJmv7lM.js";import{c as E,u as G,a as H}from"./use-context-system-E80hc6yR.js";import{m as ut}from"./index-43N-rS7U.js";import{c as A,k as y}from"./emotion-react.browser.esm-nWjvuyr4.js";import{V as U}from"./component-CzfiJGTE.js";import{f as lt}from"./index-mcCfYwbk.js";import{u as ht}from"./index-CizcxelG.js";import{a as $}from"./index-COZNoWH5.js";import{u as mt}from"./index-CW9BFYu9.js";import{i as pt}from"./default-i18n-DPbERzeR.js";import{V as gt}from"./component-BXxvc5D_.js";import{H as ft}from"./component-96HaOQFt.js";import"./preload-helper-Zf8nSx-t.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./component-DLSH3yDD.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-CK8hcbFu.js";import"./hook-DX-4iDra.js";import"./values-CtPxXHrl.js";import"./get-valid-children-DrY2_Y3G.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";import"./context-Cy08FpOA.js";import"./use-responsive-value-897ekoG2.js";import"./space-CjrGwnR-.js";function X(t,e){return ut(e,{decode:decodeURIComponent})(t)}function Nt(t,e){for(const o of e){const n=X(t,o.path);if(n)return{params:n.params,id:o.id}}}function vt(t,e){if(!t.startsWith("/"))return;const o=t.split("/");let n;for(;o.length>1&&n===void 0;){o.pop();const a=o.join("/")===""?"/":o.join("/");e.find(c=>X(a,c.path)!==!1)&&(n=a)}return n}const St={location:{},goTo:()=>{},goBack:()=>{},goToParent:()=>{},addScreen:()=>{},removeScreen:()=>{},params:{}},D=d.createContext(St);D.displayName="NavigatorContext";const Tt={name:"1br0vvk",styles:"position:relative;overflow-x:clip;contain:layout;display:grid;grid-template-columns:1fr;grid-template-rows:1fr;align-items:start"},V=y({from:{opacity:0}}),W=y({to:{opacity:0}}),q=y({from:{transform:"translateX(100px)"}}),J=y({to:{transform:"translateX(-80px)"}}),K=y({from:{transform:"translateX(-100px)"}}),Q=y({to:{transform:"translateX(80px)"}}),p={DURATION:70,EASING:"linear",DELAY:{IN:70,OUT:40}},I={DURATION:300,EASING:"cubic-bezier(0.33, 0, 0, 1)"},Y={IN:Math.max(p.DURATION+p.DELAY.IN,I.DURATION),OUT:Math.max(p.DURATION+p.DELAY.OUT,I.DURATION)},Z={end:{in:q.name,out:J.name},start:{in:K.name,out:Q.name}},It={end:{in:A(p.DURATION,"ms ",p.EASING," ",p.DELAY.IN,"ms both ",V,",",I.DURATION,"ms ",I.EASING," both ",q,";",""),out:A(p.DURATION,"ms ",p.EASING," ",p.DELAY.OUT,"ms both ",W,",",I.DURATION,"ms ",I.EASING," both ",J,";","")},start:{in:A(p.DURATION,"ms ",p.EASING," ",p.DELAY.IN,"ms both ",V,",",I.DURATION,"ms ",I.EASING," both ",K,";",""),out:A(p.DURATION,"ms ",p.EASING," ",p.DELAY.OUT,"ms both ",W,",",I.DURATION,"ms ",I.EASING," both ",Q,";","")}},Bt=A("z-index:1;&[data-animation-type='out']{z-index:0;}@media not ( prefers-reduced-motion ){&:not( [data-skip-animation] ){",["start","end"].map(t=>["in","out"].map(e=>A("&[data-animation-direction='",t,"'][data-animation-type='",e,"']{animation:",It[t][e],";}",""))),";}}",""),At={name:"14di7zd",styles:"overflow-x:auto;max-height:100%;box-sizing:border-box;position:relative;grid-column:1/-1;grid-row:1/-1"};function kt({screens:t},e){return t.some(o=>o.path===e.path)?(dt(`Navigator: a screen with path ${e.path} already exists.
The screen with id ${e.id} will not be added.`),t):[...t,e]}function yt({screens:t},e){return t.filter(o=>o.id!==e.id)}function tt(t,e,o={}){const{focusSelectors:n}=t,a={...t.currentLocation},{isBack:c=!1,skipFocus:r=!1,replace:s,focusTargetSelector:g,...N}=o;if(a.path===e)return{currentLocation:a,focusSelectors:n};let h;function v(){return h=h??new Map(t.focusSelectors),h}g&&a.path&&v().set(a.path,g);let S;return n.get(e)&&(c&&(S=n.get(e)),v().delete(e)),{currentLocation:{...N,isInitial:!1,path:e,isBack:c,hasRestoredFocus:!1,focusTargetSelector:S,skipFocus:r},focusSelectors:h??n}}function bt(t,e={}){const{screens:o,focusSelectors:n}=t,a={...t.currentLocation},c=a.path;if(c===void 0)return{currentLocation:a,focusSelectors:n};const r=vt(c,o);return r===void 0?{currentLocation:a,focusSelectors:n}:tt(t,r,{...e,isBack:!0})}function Ot(t,e){let{screens:o,currentLocation:n,matchedPath:a,focusSelectors:c,...r}=t;switch(e.type){case"add":o=kt(t,e.screen);break;case"remove":o=yt(t,e.screen);break;case"goto":({currentLocation:n,focusSelectors:c}=tt(t,e.path,e.options));break;case"gotoparent":({currentLocation:n,focusSelectors:c}=bt(t,e.options));break}if(o===t.screens&&n===t.currentLocation)return t;const s=n.path;return a=s!==void 0?Nt(s,o):void 0,a&&t.matchedPath&&a.id===t.matchedPath.id&&st(a.params,t.matchedPath.params)&&(a=t.matchedPath),{...r,screens:o,currentLocation:n,matchedPath:a,focusSelectors:c}}function Pt(t,e){const{initialPath:o,children:n,className:a,...c}=G(t,"Navigator"),[r,s]=d.useReducer(Ot,o,l=>({screens:[],currentLocation:{path:l,isInitial:!0},matchedPath:void 0,focusSelectors:new Map,initialPath:o})),g=d.useMemo(()=>({goBack:l=>s({type:"gotoparent",options:l}),goTo:(l,m)=>s({type:"goto",path:l,options:m}),goToParent:l=>{ct("wp.components.useNavigator().goToParent",{since:"6.7",alternative:"wp.components.useNavigator().goBack"}),s({type:"gotoparent",options:l})},addScreen:l=>s({type:"add",screen:l}),removeScreen:l=>s({type:"remove",screen:l})}),[]),{currentLocation:N,matchedPath:h}=r,v=d.useMemo(()=>({location:N,params:h?.params??{},match:h?.id,...g}),[N,h,g]),S=H(),T=d.useMemo(()=>S(Tt,a),[a,S]);return i(U,{ref:e,className:T,...c,children:i(D.Provider,{value:v,children:n})})}const xt=E(Pt,"Navigator"),z=1.2,Et=(t,e,o)=>e==="ANIMATING_IN"&&o===Z[t].in,Gt=(t,e,o)=>e==="ANIMATING_OUT"&&o===Z[t].out;function Ut({isMatch:t,skipAnimation:e,isBack:o,onAnimationEnd:n}){const a=pt(),c=mt(),[r,s]=d.useState("INITIAL"),g=r!=="ANIMATING_IN"&&r!=="IN"&&t,N=r!=="ANIMATING_OUT"&&r!=="OUT"&&!t;d.useLayoutEffect(()=>{g?s(e||c?"IN":"ANIMATING_IN"):N&&s(e||c?"OUT":"ANIMATING_OUT")},[g,N,e,c]);const h=a&&o||!a&&!o?"end":"start",v=r==="ANIMATING_IN",S=r==="ANIMATING_OUT";let T;v?T="in":S&&(T="out");const l=d.useCallback(m=>{n?.(m),Gt(h,r,m.animationName)?s("OUT"):Et(h,r,m.animationName)&&s("IN")},[n,r,h]);return d.useEffect(()=>{let m;return S?m=window.setTimeout(()=>{s("OUT"),m=void 0},Y.OUT*z):v&&(m=window.setTimeout(()=>{s("IN"),m=void 0},Y.IN*z)),()=>{m&&(window.clearTimeout(m),m=void 0)}},[S,v]),{animationStyles:Bt,shouldRenderScreen:t||r==="IN"||r==="ANIMATING_OUT",screenProps:{onAnimationEnd:l,"data-animation-direction":h,"data-animation-type":T,"data-skip-animation":e||void 0}}}function Dt(t,e){/^\//.test(t.path);const o=d.useId(),{children:n,className:a,path:c,onAnimationEnd:r,...s}=G(t,"Navigator.Screen"),{location:g,match:N,addScreen:h,removeScreen:v}=d.useContext(D),{isInitial:S,isBack:T,focusTargetSelector:l,skipFocus:m}=g,w=N===o,F=d.useRef(null),C=!!S&&!T;d.useEffect(()=>{const B={id:o,path:$(c)};return h(B),()=>v(B)},[o,c,h,v]);const{animationStyles:_,shouldRenderScreen:et,screenProps:ot}=Ut({isMatch:w,isBack:T,onAnimationEnd:r,skipAnimation:C}),j=H(),at=d.useMemo(()=>j(At,_,a),[a,j,_]),M=d.useRef(g);d.useEffect(()=>{M.current=g},[g]),d.useEffect(()=>{const B=F.current;if(C||!w||!B||M.current.hasRestoredFocus||m)return;const rt=B.ownerDocument.activeElement;if(B.contains(rt))return;let b=null;if(T&&l&&(b=B.querySelector(l)),!b){const[it]=lt.tabbable.find(B);b=it??B}M.current.hasRestoredFocus=!0,b.focus()},[C,w,T,l,m]);const nt=ht([e,F]);return et?i(U,{ref:nt,className:at,...ot,...s,children:n}):null}const Rt=E(Dt,"Navigator.Screen");function R(){const{location:t,params:e,goTo:o,goBack:n,goToParent:a}=d.useContext(D);return{location:t,goTo:o,goBack:n,goToParent:a,params:e}}const wt=(t,e)=>`[${t}="${e}"]`;function Ct(t){const{path:e,onClick:o,as:n=L,attributeName:a="id",...c}=G(t,"Navigator.Button"),r=$(e),{goTo:s}=R(),g=d.useCallback(N=>{N.preventDefault(),s(r,{focusTargetSelector:wt(a,r)}),o?.(N)},[s,o,a,r]);return{as:n,onClick:g,...c,[a]:r}}function Mt(t,e){const o=Ct(t);return i(U,{ref:e,...o})}const Lt=E(Mt,"Navigator.Button");function Ft(t){const{onClick:e,as:o=L,...n}=G(t,"Navigator.BackButton"),{goBack:a}=R(),c=d.useCallback(r=>{r.preventDefault(),a(),e?.(r)},[a,e]);return{as:o,onClick:c,...n}}function _t(t,e){const o=Ft(t);return i(U,{ref:e,...o})}const jt=E(_t,"Navigator.BackButton"),u=Object.assign(xt,{Screen:Object.assign(Rt,{displayName:"Navigator.Screen"}),Button:Object.assign(Lt,{displayName:"Navigator.Button"}),BackButton:Object.assign(jt,{displayName:"Navigator.BackButton"})}),Ee={component:u,subcomponents:{Screen:u.Screen,Button:u.Button,BackButton:u.BackButton},title:"Components/Navigation/Navigator",id:"components-navigator",argTypes:{as:{control:!1},children:{control:!1},initialPath:{control:!1}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}},decorators:[t=>f(x,{children:[i("style",{children:`
                      /* The data-wp-component attribute is a private implementation
                         * detail of the Navigator component. Do not use outside of
                         * its source code.
                         */
                        [data-wp-component="Navigator"] {
                            height: 250px;
                        }
                        [data-wp-component="Navigator.Screen"] {
                            padding: 8px;
                        }
                    `}),i(t,{})]})]},k={args:{initialPath:"/",children:f(x,{children:[f(u.Screen,{path:"/",children:[i("h2",{children:"This is the home screen."}),f(gt,{alignment:"left",children:[i(u.Button,{variant:"primary",path:"/child",children:"Go to child screen."}),i(u.Button,{variant:"primary",path:"/product/1",children:"Go to dynamic path screen with id 1."}),i(u.Button,{variant:"primary",path:"/product/2",children:"Go to dynamic path screen with id 2."})]})]}),f(u.Screen,{path:"/child",children:[i("h2",{children:"This is the child screen."}),f(ft,{spacing:2,alignment:"left",children:[i(u.BackButton,{variant:"secondary",children:"Go back"}),i(u.Button,{variant:"primary",path:"/child/grandchild",children:"Go to grand child screen."})]})]}),f(u.Screen,{path:"/child/grandchild",children:[i("h2",{children:"This is the grand child screen."}),i(u.BackButton,{variant:"secondary",children:"Go back"})]}),i(u.Screen,{path:"/product/:id",children:i(Vt,{})})]})}};function Vt(){const{params:t}=R();return f(x,{children:[i("h2",{children:"This is the dynamic screen"}),f("p",{children:["This screen can parse params dynamically. The current id is:"," ",t.id]}),i(u.BackButton,{variant:"secondary",children:"Go back"})]})}const O={...k,args:{...k.args,initialPath:"/child/grandchild"}},Wt=({path:t,onClick:e,...o})=>{const{goTo:n}=R();return i(L,{__next40pxDefaultSize:!0,...o,style:{marginInline:"8px",...o.style},onClick:a=>{n(t,{skipFocus:!0}),e?.(a)}})},P={args:{initialPath:"/",children:f(x,{children:[f("div",{style:{height:150,outline:"1px solid black",outlineOffset:"-1px",marginBlockEnd:"1rem",display:"contents"},children:[f(u.Screen,{path:"/",children:[i("h2",{children:"Home screen"}),i(u.Button,{variant:"primary",path:"/child",children:"Go to child screen."})]}),f(u.Screen,{path:"/child",children:[i("h2",{children:"Child screen"}),i(u.BackButton,{variant:"secondary",children:"Go back to home screen"})]})]}),i(Wt,{path:"/child",children:"Go to child screen, but keep focus on this button"})]})}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    initialPath: '/',
    children: <>
                <Navigator.Screen path="/">
                    <h2>This is the home screen.</h2>

                    <VStack alignment="left">
                        <Navigator.Button variant="primary" path="/child">
                            Go to child screen.
                        </Navigator.Button>

                        <Navigator.Button variant="primary" path="/product/1">
                            Go to dynamic path screen with id 1.
                        </Navigator.Button>

                        <Navigator.Button variant="primary" path="/product/2">
                            Go to dynamic path screen with id 2.
                        </Navigator.Button>
                    </VStack>
                </Navigator.Screen>

                <Navigator.Screen path="/child">
                    <h2>This is the child screen.</h2>
                    <HStack spacing={2} alignment="left">
                        <Navigator.BackButton variant="secondary">
                            Go back
                        </Navigator.BackButton>

                        <Navigator.Button variant="primary" path="/child/grandchild">
                            Go to grand child screen.
                        </Navigator.Button>
                    </HStack>
                </Navigator.Screen>

                <Navigator.Screen path="/child/grandchild">
                    <h2>This is the grand child screen.</h2>
                    <Navigator.BackButton variant="secondary">
                        Go back
                    </Navigator.BackButton>
                </Navigator.Screen>

                <Navigator.Screen path="/product/:id">
                    <DynamicScreen />
                </Navigator.Screen>
            </>
  }
}`,...k.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    initialPath: '/child/grandchild'
  }
}`,...O.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    initialPath: '/',
    children: <>
                <div style={{
        height: 150,
        outline: '1px solid black',
        outlineOffset: '-1px',
        marginBlockEnd: '1rem',
        display: 'contents'
      }}>
                    <Navigator.Screen path="/">
                        <h2>Home screen</h2>
                        <Navigator.Button variant="primary" path="/child">
                            Go to child screen.
                        </Navigator.Button>
                    </Navigator.Screen>

                    <Navigator.Screen path="/child">
                        <h2>Child screen</h2>
                        <Navigator.BackButton variant="secondary">
                            Go back to home screen
                        </Navigator.BackButton>
                    </Navigator.Screen>
                </div>

                <NavigatorButtonWithSkipFocus path="/child">
                    Go to child screen, but keep focus on this button
                </NavigatorButtonWithSkipFocus>
            </>
  }
}`,...P.parameters?.docs?.source}}};export{k as Default,P as SkipFocus,O as WithNestedInitialPath,Ee as default};
