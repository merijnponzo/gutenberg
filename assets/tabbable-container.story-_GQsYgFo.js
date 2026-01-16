import{r as u,j as t,f as a,F as c}from"./iframe-8EAZKkpm.js";import{N as m}from"./container-DqtFfjyp.js";import"./preload-helper-Zf8nSx-t.js";import"./index-mcCfYwbk.js";function p({eventToOffset:n,...s},i){return t(m,{ref:i,stopNavigationEvents:!0,onlyBrowserTabstops:!0,eventToOffset:o=>{const{code:d,shiftKey:l}=o;if(d==="Tab")return l?-1:1;if(n)return n(o)},...s})}const b=u.forwardRef(p),{fn:r}=__STORYBOOK_MODULE_TEST__,T={title:"Components/Containers/TabbableContainer",id:"components-tabbablecontainer",component:b,argTypes:{children:{control:!1}},args:{onKeyDown:r(),onNavigate:r()},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},e=n=>a(c,{children:[t("button",{children:"Before tabbable container"}),a(b,{...n,style:{margin:"32px 0",padding:"16px",border:"1px solid black"},children:[t("button",{children:"Item 1"}),t("button",{children:"Item 2"}),t("button",{disabled:!0,children:"Item 3 (disabled)"}),t("button",{tabIndex:-1,children:"Item 4 (non-tabbable)"}),t("button",{tabIndex:0,children:"Item 5"}),t("button",{children:"Item 6"})]}),t("button",{children:"After tabbable container"})]});e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`args => {
  return <>
            <button>Before tabbable container</button>
            <TabbableContainer {...args} style={{
      margin: '32px 0',
      padding: '16px',
      border: '1px solid black'
    }}>
                <button>Item 1</button>
                <button>Item 2</button>
                <button disabled>Item 3 (disabled)</button>
                <button tabIndex={-1}>Item 4 (non-tabbable)</button>
                <button tabIndex={0}>Item 5</button>
                <button>Item 6</button>
            </TabbableContainer>
            <button>After tabbable container</button>
        </>;
}`,...e.parameters?.docs?.source}}};export{e as Default,T as default};
