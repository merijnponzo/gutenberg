import{r as i,j as o,f as y}from"./iframe-8EAZKkpm.js";import{s as M}from"./serialize-UE4CnlZK.js";import{u as z}from"./index-CizcxelG.js";import{u as T}from"./index-CDLH1Mhq.js";import"./preload-helper-Zf8nSx-t.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-COZNoWH5.js";import"./index-CK8hcbFu.js";import"./index-jvG1DHAt.js";const D=function(){const{MutationObserver:r}=window;if(!r||!document.body||!window.parent)return;function t(){const e=document.body.getBoundingClientRect();window.parent.postMessage({action:"resize",width:e.width,height:e.height},"*")}new r(t).observe(document.body,{attributes:!0,attributeOldValue:!1,characterData:!0,characterDataOldValue:!1,childList:!0,subtree:!0}),window.addEventListener("load",t,!0);function c(e){e.style&&["width","height","minHeight","maxHeight"].forEach(function(f){/^\\d+(vw|vh|svw|lvw|dvw|svh|lvh|dvh|vi|svi|lvi|dvi|vb|svb|lvb|dvb|vmin|svmin|lvmin|dvmin|vmax|svmax|lvmax|dvmax)$/.test(e.style[f])&&(e.style[f]="")})}Array.prototype.forEach.call(document.querySelectorAll("[style]"),c),Array.prototype.forEach.call(document.styleSheets,function(e){Array.prototype.forEach.call(e.cssRules||e.rules,c)}),document.body.style.position="absolute",document.body.style.width="100%",document.body.setAttribute("data-resizable-iframe-connected",""),t(),window.addEventListener("resize",t,!0)},A=`
	body {
		margin: 0;
	}
	html,
	body,
	body > div {
		width: 100%;
	}
	html.wp-has-aspect-ratio,
	body.wp-has-aspect-ratio,
	body.wp-has-aspect-ratio > div,
	body.wp-has-aspect-ratio > div iframe {
		width: 100%;
		height: 100%;
		overflow: hidden; /* If it has an aspect ratio, it shouldn't scroll. */
	}
	body > div > * {
		margin-top: 0 !important; /* Has to have !important to override inline styles. */
		margin-bottom: 0 !important;
	}
`;function w({html:r="",title:t="",type:h,styles:c=[],scripts:e=[],onFocus:f,tabIndex:g}){const d=i.useRef(),[S,x]=i.useState(0),[E,_]=i.useState(0);function L(){try{return!!d.current?.contentDocument?.body}catch{return!1}}function p(l=!1){if(!L())return;const{contentDocument:n,ownerDocument:m}=d.current;if(!l&&n?.body.getAttribute("data-resizable-iframe-connected")!==null)return;const v=y("html",{lang:m.documentElement.lang,className:h,children:[y("head",{children:[o("title",{children:t}),o("style",{dangerouslySetInnerHTML:{__html:A}}),c.map((a,b)=>o("style",{dangerouslySetInnerHTML:{__html:a}},b))]}),y("body",{"data-resizable-iframe-connected":"data-resizable-iframe-connected",className:h,children:[o("div",{dangerouslySetInnerHTML:{__html:r}}),o("script",{type:"text/javascript",dangerouslySetInnerHTML:{__html:`(${D.toString()})();`}}),e.map(a=>o("script",{src:a},a))]})]});n.open(),n.write("<!DOCTYPE html>"+M(v)),n.close()}return i.useEffect(()=>{p();function l(){p(!1)}function n(a){const b=d.current;if(!b||b.contentWindow!==a.source)return;let s=a.data||{};if(typeof s=="string")try{s=JSON.parse(s)}catch{}s.action==="resize"&&(x(s.width),_(s.height))}const m=d.current,v=m?.ownerDocument?.defaultView;return m?.addEventListener("load",l,!1),v?.addEventListener("message",n),()=>{m?.removeEventListener("load",l,!1),v?.removeEventListener("message",n)}},[]),i.useEffect(()=>{p()},[t,c,e]),i.useEffect(()=>{p(!0)},[r,h]),o("iframe",{ref:z([d,T()]),title:t,tabIndex:g,className:"components-sandbox",sandbox:"allow-scripts allow-same-origin allow-presentation",onFocus:f,width:Math.ceil(S),height:Math.ceil(E)})}const{fn:H}=__STORYBOOK_MODULE_TEST__,W={component:w,title:"Components/Utilities/SandBox",id:"components-sandbox",argTypes:{onFocus:{control:!1}},args:{onFocus:H()},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},R=r=>o(w,{...r}),u=R.bind({});u.args={html:"<p>Arbitrary HTML content</p>"};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"args => <SandBox {...args} />",...u.parameters?.docs?.source}}};export{u as Default,W as default};
