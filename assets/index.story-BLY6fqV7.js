import{r as p,e as y,j as u,c as h,f as I}from"./iframe-8EAZKkpm.js";import{R as H}from"./index-rMUrFEV_.js";import{i as D}from"./default-i18n-DPbERzeR.js";import{u as M}from"./index-jUOJsozX.js";import{T as B}from"./component-DOXqNcUb.js";import{C as T}from"./colors-values-BSq3yUT9.js";import{C as U}from"./config-values-CkVNYk_w.js";import{f as q}from"./font-Cck9kG94.js";import"./preload-helper-Zf8nSx-t.js";import"./index-CF6nvs7O.js";import"./hook-CyCpyPsf.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./names-BarMHYgS.js";import"./index-CWa7Pedq.js";import"./space-CjrGwnR-.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./hook-CU8NIJNH.js";import"./values-CtPxXHrl.js";import"./component-CzfiJGTE.js";const P=()=>{},g={bottom:"bottom",corner:"corner"};function Y({axis:n,fadeTimeout:e=180,onResize:t=P,position:r=g.bottom,showPx:l=!1}){const[a,i]=M(),o=!!n,[s,m]=p.useState(!1),[C,x]=p.useState(!1),{width:c,height:d}=i,R=p.useRef(d),S=p.useRef(c),E=p.useRef(),A=p.useCallback(()=>{const N=()=>{o||(m(!1),x(!1))};E.current&&window.clearTimeout(E.current),E.current=window.setTimeout(N,e)},[e,o]);return p.useEffect(()=>{if(!(c!==null||d!==null))return;const O=c!==S.current,$=d!==R.current;if(!(!O&&!$)){if(c&&!S.current&&d&&!R.current){S.current=c,R.current=d;return}O&&(m(!0),S.current=c),$&&(x(!0),R.current=d),t({width:c,height:d}),A()}},[c,d,t,A]),{label:W({axis:n,height:d,moveX:s,moveY:C,position:r,showPx:l,width:c}),resizeListener:a}}function W({axis:n,height:e,moveX:t=!1,moveY:r=!1,position:l=g.bottom,showPx:a=!1,width:i}){if(!t&&!r)return;if(l===g.corner)return`${i} x ${e}`;const o=a?" px":"";if(n){if(n==="x"&&t)return`${i}${o}`;if(n==="y"&&r)return`${e}${o}`}if(t&&r)return`${i} x ${e}`;if(t)return`${i}${o}`;if(r)return`${e}${o}`}const G=y("div",{target:"e1wq7y4k3"})({name:"1cd7zoc",styles:"bottom:0;box-sizing:border-box;left:0;pointer-events:none;position:absolute;right:0;top:0"}),V=y("div",{target:"e1wq7y4k2"})({name:"ajymcs",styles:"align-items:center;box-sizing:border-box;display:inline-flex;justify-content:center;opacity:0;pointer-events:none;transition:opacity 120ms linear"}),X=y("div",{target:"e1wq7y4k1"})("background:",T.theme.foreground,";border-radius:",U.radiusSmall,";box-sizing:border-box;font-family:",q("default.fontFamily"),";font-size:12px;color:",T.theme.foregroundInverted,";padding:4px 8px;position:relative;"),J=y(B,{target:"e1wq7y4k0"})("&&&{color:",T.theme.foregroundInverted,";display:block;font-size:13px;line-height:1.4;white-space:nowrap;}"),L=4,K=L*2.5;function Q({label:n,position:e=g.corner,zIndex:t=1e3,...r},l){const a=!!n,i=e===g.bottom,o=e===g.corner;if(!a)return null;let s={opacity:a?1:void 0,zIndex:t},m={};return i&&(s={...s,position:"absolute",bottom:K*-1,left:"50%",transform:"translate(-50%, 0)"},m={transform:"translate(0, 100%)"}),o&&(s={...s,position:"absolute",top:L,right:D()?void 0:L,left:D()?L:void 0}),u(V,{"aria-hidden":"true",className:"components-resizable-tooltip__tooltip-wrapper",ref:l,style:s,...r,children:u(X,{className:"components-resizable-tooltip__tooltip",style:m,children:u(J,{as:"span",children:n})})})}const Z=p.forwardRef(Q),ee=()=>{};function te({axis:n,className:e,fadeTimeout:t=180,isVisible:r=!0,labelRef:l,onResize:a=ee,position:i=g.bottom,showPx:o=!0,zIndex:s=1e3,...m},C){const{label:x,resizeListener:c}=Y({axis:n,fadeTimeout:t,onResize:a,showPx:o,position:i});if(!r)return null;const d=h("components-resize-tooltip",e);return I(G,{"aria-hidden":"true",className:d,ref:C,...m,children:[c,u(Z,{"aria-hidden":m["aria-hidden"],label:x,position:i,ref:l,zIndex:s})]})}const oe=p.forwardRef(te),b="components-resizable-box__handle",w="components-resizable-box__side-handle",v="components-resizable-box__corner-handle",j={top:h(b,w,"components-resizable-box__handle-top"),right:h(b,w,"components-resizable-box__handle-right"),bottom:h(b,w,"components-resizable-box__handle-bottom"),left:h(b,w,"components-resizable-box__handle-left"),topLeft:h(b,v,"components-resizable-box__handle-top","components-resizable-box__handle-left"),topRight:h(b,v,"components-resizable-box__handle-top","components-resizable-box__handle-right"),bottomRight:h(b,v,"components-resizable-box__handle-bottom","components-resizable-box__handle-right"),bottomLeft:h(b,v,"components-resizable-box__handle-bottom","components-resizable-box__handle-left")},f={width:void 0,height:void 0,top:void 0,right:void 0,bottom:void 0,left:void 0},ne={top:f,right:f,bottom:f,left:f,topLeft:f,topRight:f,bottomRight:f,bottomLeft:f};function re({className:n,children:e,showHandle:t=!0,__experimentalShowTooltip:r=!1,__experimentalTooltipProps:l={},...a},i){return I(H,{className:h("components-resizable-box__container",t&&"has-show-handle",n),handleComponent:Object.fromEntries(Object.keys(j).map(o=>[o,u("div",{tabIndex:-1},o)])),handleClasses:j,handleStyles:ne,ref:i,...a,children:[e,r&&u(oe,{...l})]})}const k=p.forwardRef(re),Te={title:"Components/Utilities/ResizableBox",id:"components-resizablebox",component:k,argTypes:{children:{control:!1},enable:{control:"object"},onResizeStop:{action:"onResizeStop"}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},F=({onResizeStop:n,...e})=>{const[{height:t,width:r},l]=p.useState({height:200,width:400});return u(k,{...e,size:{height:t,width:r},onResizeStop:(a,i,o,s)=>{n?.(a,i,o,s),l({height:t+s.height,width:r+s.width})}})},z=F.bind({});z.args={children:u("div",{style:{background:"#eee",display:"flex",height:"100%",width:"100%",alignItems:"center",justifyContent:"center"},children:"Resize"})};const _=F.bind({});_.args={...z.args,enable:{top:!1,right:!0,bottom:!0,left:!1,topRight:!1,bottomRight:!0,bottomLeft:!1,topLeft:!1}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`({
  onResizeStop,
  ...props
}) => {
  const [{
    height,
    width
  }, setAttributes] = useState({
    height: 200,
    width: 400
  });
  return <ResizableBox {...props} size={{
    height,
    width
  }} onResizeStop={(event, direction, elt, delta) => {
    onResizeStop?.(event, direction, elt, delta);
    setAttributes({
      height: height + delta.height,
      width: width + delta.width
    });
  }} />;
}`,...z.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`({
  onResizeStop,
  ...props
}) => {
  const [{
    height,
    width
  }, setAttributes] = useState({
    height: 200,
    width: 400
  });
  return <ResizableBox {...props} size={{
    height,
    width
  }} onResizeStop={(event, direction, elt, delta) => {
    onResizeStop?.(event, direction, elt, delta);
    setAttributes({
      height: height + delta.height,
      width: width + delta.width
    });
  }} />;
}`,..._.parameters?.docs?.source},description:{story:"The `enable` prop can be used to disable resizing in specific directions.",..._.parameters?.docs?.description}}};export{z as Default,_ as DisabledDirections,Te as default};
