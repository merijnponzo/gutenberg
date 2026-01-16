import{c as S,f as d,j as p,r as C,F as k}from"./iframe-8EAZKkpm.js";import{N as u}from"./index-Cv0NH_sB.js";import{B as x}from"./index-BfkDvmD8.js";import{j as y}from"./emotion-react.browser.esm-nWjvuyr4.js";import"./preload-helper-Zf8nSx-t.js";import"./default-i18n-DPbERzeR.js";import"./serialize-UE4CnlZK.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-COZNoWH5.js";import"./index-CK8hcbFu.js";import"./index-DGgug5bm.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./index-BtJmv7lM.js";import"./component-CzfiJGTE.js";import"./close-1pGUUvLy.js";import"./index-B1qErmAE.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";const O=()=>{};function v({notices:o,onRemove:l=O,className:r,children:N}){const b=t=>()=>l(t);return r=S("components-notice-list",r),d("div",{className:r,children:[N,[...o].reverse().map(t=>{const{content:h,...g}=t;return y(u,{...g,key:t.id,onRemove:b(t.id)},t.content)})]})}const{fn:f}=__STORYBOOK_MODULE_TEST__,te={title:"Components/Feedback/Notice",id:"components-notice",component:u,subcomponents:{NoticeList:v},args:{onDismiss:f(),onRemove:f()},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},m=o=>p(u,{...o}),e=m.bind({});e.args={children:"This is a notice."};const i=m.bind({});i.args={...e.args,politeness:"assertive",spokenMessage:"This is a notice with a custom spoken message"};const n=m.bind({});n.args={...e.args,children:d(k,{children:[d("p",{children:["JSX elements can be helpful",p("strong",{children:" if you need to format"})," the notice output."]}),p("code",{children:"note: in the interest of consistency, this should not be overused!"})]})};const c=m.bind({});c.args={...e.args,actions:[{label:"Click me!",onClick:()=>{},variant:"primary"},{label:"Or click me instead!",onClick:()=>{}},{label:"Or visit a link for more info",url:"https://wordpress.org",variant:"link"}]};const a=()=>{const o=[{id:"second-notice",content:"second notice content"},{id:"first-notice",content:"first notice content",actions:[{label:"Click me!",onClick:()=>{},variant:"primary"},{label:"Or click me instead!",onClick:()=>{}},{label:"Or visit a link for more info",url:"https://wordpress.org",variant:"link"}]}],[l,r]=C.useState(o);return d(k,{children:[p(v,{notices:l,onRemove:t=>{r(l.filter(h=>h.id!==t))}}),p(x,{__next40pxDefaultSize:!0,variant:"primary",onClick:()=>{r(o)},children:"Reset Notices"})]})};a.storyName="NoticeList Subcomponent";const s=m.bind({});s.args={...e.args,children:"This notice has a disabled action.",actions:[{label:"Disabled action",onClick:()=>{},disabled:!0},{label:"Enabled action",onClick:()=>{}}]};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`props => {
  return <Notice {...props} />;
}`,...e.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`props => {
  return <Notice {...props} />;
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`props => {
  return <Notice {...props} />;
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`props => {
  return <Notice {...props} />;
}`,...c.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
  const exampleNotices: NoticeListProps['notices'] = [{
    id: 'second-notice',
    content: 'second notice content'
  }, {
    id: 'first-notice',
    content: 'first notice content',
    actions: [{
      label: 'Click me!',
      onClick: () => {},
      variant: 'primary'
    }, {
      label: 'Or click me instead!',
      onClick: () => {}
    }, {
      label: 'Or visit a link for more info',
      url: 'https://wordpress.org',
      variant: 'link'
    }]
  }];
  const [notices, setNotices] = useState(exampleNotices);
  const removeNotice = (id: NoticeListProps['notices'][number]['id']) => {
    setNotices(notices.filter(notice => notice.id !== id));
  };
  const resetNotices = () => {
    setNotices(exampleNotices);
  };
  return <>
            <NoticeList notices={notices} onRemove={removeNotice} />
            <Button __next40pxDefaultSize variant="primary" onClick={resetNotices}>
                Reset Notices
            </Button>
        </>;
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`props => {
  return <Notice {...props} />;
}`,...s.parameters?.docs?.source},description:{story:"Action buttons can be disabled.",...s.parameters?.docs?.description}}};export{e as Default,a as NoticeListSubcomponent,c as WithActions,i as WithCustomSpokenMessage,s as WithDisabledAction,n as WithJSXChildren,te as default};
