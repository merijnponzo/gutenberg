import{r as i,c as L,j as u,f as E,F as $}from"./iframe-8EAZKkpm.js";import{s as j}from"./index-DGgug5bm.js";import{a as H}from"./default-i18n-DPbERzeR.js";import{r as V}from"./resets.module-DQfHskxl.js";import{f as q}from"./focus.module-DHbSX7ps.js";import{i as G}from"./floating-ui.utils.dom-BlKqeV2W.js";import{u as F}from"./useStableCallback-DPIIr8gD.js";import{u as J}from"./useIsoLayoutEffect-BlXL2w1O.js";import{f as Q,m as X,b as N,u as Y}from"./useRenderElement-DFqO_SD_.js";import{I as Z}from"./icon-BFT7-QxZ.js";import{c as ee}from"./cog-BkNEDESU.js";import"./preload-helper-Zf8nSx-t.js";import"./index-B1qErmAE.js";const ne=i.createContext(void 0);function te(s=!1){const e=i.useContext(ne);if(e===void 0&&!s)throw new Error(Q(16));return e}function re(s){const{focusableWhenDisabled:e,disabled:r,composite:m=!1,tabIndex:l=0,isNativeButton:c}=s,g=m&&e!==!1,d=m&&e===!1;return{props:i.useMemo(()=>{const a={onKeyDown(f){r&&e&&f.key!=="Tab"&&f.preventDefault()}};return m||(a.tabIndex=l,!c&&r&&(a.tabIndex=e?l:-1)),(c&&(e||g)||!c&&r)&&(a["aria-disabled"]=r),c&&(!e||d)&&(a.disabled=r),a},[m,r,e,g,d,c,l])}}function se(s={}){const{disabled:e=!1,focusableWhenDisabled:r,tabIndex:m=0,native:l=!0}=s,c=i.useRef(null),g=te(!0)!==void 0,d=F(()=>{const o=c.current;return!!(o?.tagName==="A"&&o?.href)}),{props:p}=re({focusableWhenDisabled:r,disabled:e,composite:g,tabIndex:m,isNativeButton:l}),a=i.useCallback(()=>{const o=c.current;ae(o)&&g&&e&&p.disabled===void 0&&o.disabled&&(o.disabled=!1)},[e,p.disabled,g]);J(a,[a]);const f=i.useCallback((o={})=>{const{onClick:R,onMouseDown:K,onKeyUp:O,onKeyDown:M,onPointerDown:A,...U}=o;return X({type:l?"button":void 0,onClick(n){if(e){n.preventDefault();return}R?.(n)},onMouseDown(n){e||K?.(n)},onKeyDown(n){if(e||(N(n),M?.(n)),n.baseUIHandlerPrevented)return;const z=n.target===n.currentTarget&&!l&&!d()&&!e,T=n.key==="Enter",W=n.key===" ";z&&((W||T)&&n.preventDefault(),T&&R?.(n))},onKeyUp(n){e||(N(n),O?.(n)),!n.baseUIHandlerPrevented&&n.target===n.currentTarget&&!l&&!e&&n.key===" "&&R?.(n)},onPointerDown(n){if(e){n.preventDefault();return}A?.(n)}},l?void 0:{role:"button"},p,U)},[e,p,l,d]),b=F(o=>{c.current=o,a()});return{getButtonProps:f,buttonRef:b}}function ae(s){return G(s)&&s.tagName==="BUTTON"}const oe=i.forwardRef(function(e,r){const{render:m,className:l,disabled:c=!1,focusableWhenDisabled:g=!1,nativeButton:d=!0,...p}=e,a=!!c,{getButtonProps:f,buttonRef:b}=se({disabled:a,focusableWhenDisabled:g,native:d}),o=i.useMemo(()=>({disabled:a}),[a]);return Y("button",e,{state:o,ref:[r,b],props:[p,f]})}),ie="_button_1gr50_4",y={button:ie,"is-unstyled":"_is-unstyled_1gr50_5","is-loading":"_is-loading_1gr50_80","is-small":"_is-small_1gr50_121","is-brand":"_is-brand_1gr50_129","is-outline":"_is-outline_1gr50_133","is-minimal":"_is-minimal_1gr50_134","is-neutral":"_is-neutral_1gr50_156","is-solid":"_is-solid_1gr50_130","is-compact":"_is-compact_1gr50_195","loading-animation":"_loading-animation_1gr50_1"},le=i.forwardRef(function({tone:e="brand",variant:r="solid",size:m="default",className:l,focusableWhenDisabled:c=!0,disabled:g,loading:d,loadingAnnouncement:p=H("Loading"),children:a,...f},b){const o=L(V["box-sizing"],q["outset-ring--focus-except-active"],r!=="unstyled"&&y.button,y[`is-${e}`],y[`is-${r}`],y[`is-${m}`],d&&y["is-loading"],l);return i.useEffect(()=>{d&&p&&j(p)},[d,p]),u(oe,{ref:b,className:o,focusableWhenDisabled:c,disabled:g??d,...f,children:a})}),ce=i.forwardRef(function({icon:e,...r},m){return u(Z,{ref:m,icon:e,viewBox:"4 4 16 16",size:16,...r})}),D=Object.assign(le,{Icon:ce}),Ie={title:"Design System/Components/Button",component:D,argTypes:{"aria-pressed":{control:{type:"boolean"}}}},t={args:{children:"Button"}},x={...t,args:{...t.args,variant:"outline"}},_={...t,args:{...t.args,variant:"minimal"}},B={...t,args:{...t.args,size:"compact"}},h={...t,args:{...t.args,size:"small"}},I={...t,args:{...t.args,tone:"neutral"}},C={...t,args:{...t.args,tone:"neutral",variant:"outline"}},P={...t,args:{...t.args,variant:"unstyled"}},S={...t,render:s=>E("div",{style:{display:"grid",gridTemplateColumns:"max-content repeat(2, min-content)",color:"var(--wpds-color-fg-content-neutral)"},children:[u("div",{}),u("div",{style:{textAlign:"center"},children:"Resting"}),u("div",{style:{textAlign:"center"},children:"Disabled"}),["brand","neutral"].map(e=>u(i.Fragment,{children:["solid","outline","minimal","unstyled"].map(r=>E(i.Fragment,{children:[E("div",{style:{paddingInlineEnd:"1rem",display:"flex",alignItems:"center"},children:[r,", ",e]}),u("div",{style:{padding:"0.5rem 1rem",display:"flex",alignItems:"center"},children:u(D,{...s,tone:e,variant:r})}),u("div",{style:{padding:"0.5rem 1rem",display:"flex",alignItems:"center"},children:u(D,{...s,tone:e,variant:r,disabled:!0})})]},r))},e))]})},w={...t,args:{...t.args,children:E($,{children:[u(D.Icon,{icon:ee}),"Button"]})}},k={...t,args:{...t.args,loading:!0,loadingAnnouncement:"Saving data"}},v={...t,args:{...t.args,tone:"neutral",variant:"minimal"},render:s=>{const[e,r]=i.useState(!0);return u(D,{...s,"aria-pressed":e,onClick:()=>r(!e),children:"Button"})}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Button'
  }
}`,...t.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    variant: 'outline'
  }
}`,...x.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    variant: 'minimal'
  }
}`,..._.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    size: 'compact'
  }
}`,...B.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    size: 'small'
  }
}`,...h.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    tone: 'neutral'
  }
}`,...I.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    tone: 'neutral',
    variant: 'outline'
  }
}`,...C.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    variant: 'unstyled'
  }
}`,...P.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...Default,
  render: args => <div style={{
    display: 'grid',
    gridTemplateColumns: 'max-content repeat(2, min-content)',
    color: 'var(--wpds-color-fg-content-neutral)'
  }}>
            <div></div>
            <div style={{
      textAlign: 'center'
    }}>Resting</div>
            <div style={{
      textAlign: 'center'
    }}>Disabled</div>
            {(['brand', 'neutral'] as const).map(tone => <Fragment key={tone}>
                    {(['solid', 'outline', 'minimal', 'unstyled'] as const).map(variant => <Fragment key={variant}>
                            <div style={{
          paddingInlineEnd: '1rem',
          display: 'flex',
          alignItems: 'center'
        }}>
                                {variant}, {tone}
                            </div>
                            <div style={{
          padding: '0.5rem 1rem',
          display: 'flex',
          alignItems: 'center'
        }}>
                                <Button {...args} tone={tone} variant={variant} />
                            </div>
                            <div style={{
          padding: '0.5rem 1rem',
          display: 'flex',
          alignItems: 'center'
        }}>
                                <Button {...args} tone={tone} variant={variant} disabled />
                            </div>
                        </Fragment>)}
                </Fragment>)}
        </div>
}`,...S.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    children: <>
                <Button.Icon icon={cog} />
                Button
            </>
  }
}`,...w.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    loading: true,
    loadingAnnouncement: 'Saving data'
  }
}`,...k.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    tone: 'neutral',
    variant: 'minimal'
  },
  render: args => {
    const [isPressed, setIsPressed] = useState(true);
    return <Button {...args} aria-pressed={isPressed} onClick={() => setIsPressed(!isPressed)}>
                Button
            </Button>;
  }
}`,...v.parameters?.docs?.source},description:{story:'The pressed state is only available for buttons with `tone="neutral"` and\n`variant="minimal"`. This represents a toggle button that is currently in an\nactive/pressed state.',...v.parameters?.docs?.description}}};export{S as AllTonesAndVariants,B as Compact,t as Default,k as Loading,_ as Minimal,I as Neutral,C as NeutralOutline,x as Outline,v as Pressed,h as Small,P as Unstyled,w as WithIcon,Ie as default};
