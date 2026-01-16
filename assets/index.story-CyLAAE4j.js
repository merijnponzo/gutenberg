import{j as r,f as h}from"./iframe-8EAZKkpm.js";import{I as c}from"./index-BYt0gLO6.js";import{V as l}from"./component-BXxvc5D_.js";import{w as g}from"./wordpress-B_mK1KDg.js";import{P as d,S as m}from"./index-B1qErmAE.js";import"./preload-helper-Zf8nSx-t.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./hook-DX-4iDra.js";import"./values-CtPxXHrl.js";import"./get-valid-children-DrY2_Y3G.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./context-Cy08FpOA.js";import"./index-Bo2Vpf4E.js";import"./use-responsive-value-897ekoG2.js";import"./space-CjrGwnR-.js";import"./component-CzfiJGTE.js";const _={title:"Components/Icon",component:c,parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},p=s=>r(c,{...s}),o=p.bind({});o.args={icon:g};const n=s=>r("div",{style:{fill:"blue"},children:r(c,{...s})});n.args={...o.args};const e=p.bind({});e.args={...o.args,icon:({size:s})=>r("img",{width:s,height:s,src:"https://s.w.org/style/images/about/WordPress-logotype-wmark.png",alt:"WordPress"})};e.parameters={docs:{source:{code:`
<Icon
  icon={ ( { size } ) => (
    <img
      width={ size }
      height={ size }
      src="https://s.w.org/style/images/about/WordPress-logotype-wmark.png"
      alt="WordPress"
    />
  ) }
/>
        `}}};const u=({size:s})=>r(m,{width:s,height:s,children:r(d,{d:"M5 4v3h5.5v12h3V7H19V4z"})}),t=p.bind({});t.args={...o.args,icon:r(u,{})};t.parameters={docs:{source:{code:`
const MyIconComponent = ( { size } ) => (
  <SVG width={ size } height={ size }>
    <Path d="M5 4v3h5.5v12h3V7H19V4z" />
  </SVG>
);

<Icon icon={ <MyIconComponent /> } />
        `}}};const i=p.bind({});i.args={...o.args,icon:r(m,{children:r(d,{d:"M5 4v3h5.5v12h3V7H19V4z"})})};const a=s=>h(l,{children:[r(c,{...s}),r("small",{children:"This won’t show an icon if the Dashicons stylesheet isn’t loaded."})]});a.args={...o.args,icon:"wordpress"};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"args => <Icon {...args} />",...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`args => {
  return <div style={{
    fill: 'blue'
  }}>
            <Icon {...args} />
        </div>;
}`,...n.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"args => <Icon {...args} />",...e.parameters?.docs?.source},description:{story:"When `icon` is a function, it will be passed the `size` prop and any other additional props.",...e.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"args => <Icon {...args} />",...t.parameters?.docs?.source},description:{story:"When `icon` is a component, it will be passed the `size` prop and any other additional props.",...t.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"args => <Icon {...args} />",...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`args => {
  return <VStack>
            <Icon {...args} />
            <small>
                This won’t show an icon if the Dashicons stylesheet isn’t
                loaded.
            </small>
        </VStack>;
}`,...a.parameters?.docs?.source},description:{story:`Although it's preferred to use icons from the \`@wordpress/icons\` package, [Dashicons](https://developer.wordpress.org/resource/dashicons/) are still supported,
as long as you are in a context where the Dashicons stylesheet is loaded. To simulate that here,
use the Global CSS Injector in the Storybook toolbar at the top and select the "WordPress" preset.`,...a.parameters?.docs?.description}}};export{o as Default,n as FillColor,t as WithAComponent,a as WithADashicon,e as WithAFunction,i as WithAnSVG,_ as default};
