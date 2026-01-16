import{j as c,f as d,c as g}from"./iframe-8EAZKkpm.js";import{I as l}from"./index-BYt0gLO6.js";import{e as f,p as _}from"./published-u2DICckX.js";import{c as h,i as b}from"./info-DdHTpVbK.js";import"./preload-helper-Zf8nSx-t.js";import"./index-B1qErmAE.js";function x(o="default"){switch(o){case"info":return b;case"success":return _;case"warning":return h;case"error":return f;default:return null}}function S({className:o,intent:t="default",children:m,...p}){const i=x(t),u=!!i;return c("span",{className:g("components-badge",o,{[`is-${t}`]:t,"has-icon":u}),...p,children:d("span",{className:"components-badge__flex-wrapper",children:[u&&c(l,{icon:i,size:16,fill:"currentColor",className:"components-badge__icon"}),c("span",{className:"components-badge__content",children:m})]})})}const B={component:S,title:"Components/Containers/Badge",id:"components-badge",tags:["status-private"]},r={args:{children:"Code is Poetry"}},e={args:{...r.args,intent:"info"}},s={args:{...r.args,intent:"success"}},a={args:{...r.args,intent:"warning"}},n={args:{...r.args,intent:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Code is Poetry'
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    intent: 'info'
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    intent: 'success'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    intent: 'warning'
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    intent: 'error'
  }
}`,...n.parameters?.docs?.source}}};export{r as Default,n as Error,e as Info,s as Success,a as Warning,B as default};
