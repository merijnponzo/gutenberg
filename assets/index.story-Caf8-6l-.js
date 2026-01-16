import{e as i,r as g,f as d,j as t,F as f}from"./iframe-8EAZKkpm.js";import{i as b,a as w}from"./default-i18n-DPbERzeR.js";import{c as x,k as v}from"./emotion-react.browser.esm-nWjvuyr4.js";import{C as n}from"./config-values-CkVNYk_w.js";import{C as m}from"./colors-values-BSq3yUT9.js";import"./preload-helper-Zf8nSx-t.js";function C(r=!1){const o=r?"right":"left";return v({"0%":{[o]:"-50%"},"100%":{[o]:"100%"}})}const y=50,S=i("div",{target:"e15u147w2"})("position:relative;overflow:hidden;height:",n.borderWidthFocus,`;background-color:color-mix(
		in srgb,
		`,m.theme.foreground,`,
		transparent 90%
	);border-radius:`,n.radiusFull,";outline:2px solid transparent;outline-offset:2px;:where( & ){width:160px;}");var T={name:"152sa26",styles:"width:var(--indicator-width);transition:width 0.4s ease-in-out"};const k=i("div",{target:"e15u147w1"})("display:inline-block;position:absolute;top:0;height:100%;border-radius:",n.radiusFull,`;background-color:color-mix(
		in srgb,
		`,m.theme.foreground,`,
		transparent 10%
	);outline:2px solid transparent;outline-offset:-2px;`,({isIndeterminate:r})=>r?x({animationDuration:"1.5s",animationTimingFunction:"ease-in-out",animationIterationCount:"infinite",animationName:C(b()),width:`${y}%`},"",""):T,";"),F=i("progress",{target:"e15u147w0"})({name:"11fb690",styles:"position:absolute;top:0;left:0;opacity:0;width:100%;height:100%"});function N(r,o){const{className:u,value:a,...h}=r,c=!Number.isFinite(a);return d(S,{className:u,children:[t(k,{style:{"--indicator-width":c?void 0:`${a}%`},isIndeterminate:c}),t(F,{max:100,value:a,"aria-label":w("Loading …"),ref:o,...h})]})}const l=g.forwardRef(N),_={component:l,title:"Components/Feedback/ProgressBar",id:"components-progressbar",argTypes:{value:{control:{type:"number",min:0,max:100,step:1}}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},p=({...r})=>t(l,{...r}),s=p.bind({});s.args={};const P=`
    .custom-progress-bar {
        width: 100%;
    }
`,e=p.bind({});e.args={className:"custom-progress-bar"};e.decorators=[r=>d(f,{children:[t("style",{children:P}),t(r,{})]})];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  return <ProgressBar {...args} />;
}`,...s.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  return <ProgressBar {...args} />;
}`,...e.parameters?.docs?.source},description:{story:"A progress bar with a custom width.\n\nYou can override the default `width` by passing a custom CSS class via the\n`className` prop.\n\nThis example shows a progress bar with an overridden `width` of `100%` which\nmakes it fit all available horizontal space of the parent element. The CSS\nclass looks like this:\n\n```css\n.custom-progress-bar {\n  width: 100%;\n}\n```",...e.parameters?.docs?.description}}};export{s as Default,e as WithCustomWidth,_ as default};
