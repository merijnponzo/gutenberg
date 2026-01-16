import{r as c,e as z,f as s,j as a,c as q,F as U}from"./iframe-8EAZKkpm.js";import{u as H}from"./index-C2M1HtH8.js";import{i as Y}from"./default-i18n-DPbERzeR.js";import{s as v}from"./space-CjrGwnR-.js";import{I as M}from"./index-BYt0gLO6.js";import{b as G,a as X,T as K,u as J}from"./tab-panel-CbLZ_Z_9.js";import{C as m}from"./colors-values-BSq3yUT9.js";import{C as A}from"./config-values-CkVNYk_w.js";import{f as Q}from"./font-Cck9kG94.js";import{c as Z}from"./chevron-right-CPMMU1Xj.js";import{u as aa}from"./index-CizcxelG.js";import{u as ea,a as ta}from"./use-animated-offset-rect-OU7hpvWF.js";import{u as na}from"./index-CF6nvs7O.js";import{u as I}from"./LVA2YJMS-BHqXx0lr.js";import{F as sa,S as ra,P as ia}from"./index-BgRbzKAs.js";import{B as E}from"./index-BfkDvmD8.js";import{T as oa}from"./index-BOsF03Ms.js";import{w as ba}from"./wordpress-B_mK1KDg.js";import{l as la}from"./link-B1vmuGEy.js";import{m as da}from"./more-Cd5v52aq.js";const F=c.createContext(void 0);F.displayName="TabsContext";const $=()=>c.useContext(F),ca=z(X,{target:"enfox0g4"})(`display:flex;align-items:stretch;overflow-x:auto;&[aria-orientation='vertical']{flex-direction:column;}:where( [aria-orientation='horizontal'] ){width:fit-content;}--direction-factor:1;--direction-start:left;--direction-end:right;--selected-start:var( --selected-left, 0 );&:dir( rtl ){--direction-factor:-1;--direction-start:right;--direction-end:left;--selected-start:var( --selected-right, 0 );}@media not ( prefers-reduced-motion ){&[data-indicator-animated]::before{transition-property:transform,border-radius,border-block;transition-duration:0.2s;transition-timing-function:ease-out;}}position:relative;&::before{content:'';position:absolute;pointer-events:none;transform-origin:var( --direction-start ) top;outline:2px solid transparent;outline-offset:-1px;}--antialiasing-factor:100;&[aria-orientation='horizontal']{--fade-width:64px;--fade-gradient-base:transparent 0%,black var( --fade-width );--fade-gradient-composed:var( --fade-gradient-base ),black 60%,transparent 50%;&.is-overflowing-first{mask-image:linear-gradient(
				to var( --direction-end ),
				var( --fade-gradient-base )
			);}&.is-overflowing-last{mask-image:linear-gradient(
				to var( --direction-start ),
				var( --fade-gradient-base )
			);}&.is-overflowing-first.is-overflowing-last{mask-image:linear-gradient(
					to right,
					var( --fade-gradient-composed )
				),linear-gradient( to left, var( --fade-gradient-composed ) );}&::before{bottom:0;height:0;width:calc( var( --antialiasing-factor ) * 1px );transform:translateX(
					calc(
						var( --selected-start ) * var( --direction-factor ) *
							1px
					)
				) scaleX(
					calc(
						var( --selected-width, 0 ) /
							var( --antialiasing-factor )
					)
				);border-bottom:var( --wp-admin-border-width-focus ) solid `,m.theme.accent,";}}&[aria-orientation='vertical']{&::before{border-radius:",A.radiusSmall,`/calc(
					`,A.radiusSmall,` /
						(
							var( --selected-height, 0 ) /
								var( --antialiasing-factor )
						)
				);top:0;left:0;width:100%;height:calc( var( --antialiasing-factor ) * 1px );transform:translateY( calc( var( --selected-top, 0 ) * 1px ) ) scaleY(
					calc(
						var( --selected-height, 0 ) /
							var( --antialiasing-factor )
					)
				);background-color:color-mix(
				in srgb,
				`,m.theme.accent,`,
				transparent 96%
			);}&[data-select-on-move='true']:has(
				:is( :focus-visible, [data-focus-visible] )
			)::before{box-sizing:border-box;border:var( --wp-admin-border-width-focus ) solid `,m.theme.accent,`;border-block-width:calc(
				var( --wp-admin-border-width-focus, 1px ) /
					(
						var( --selected-height, 0 ) /
							var( --antialiasing-factor )
					)
			);}}`),Ta=z(K,{target:"enfox0g3"})("&{border-radius:0;background:transparent;border:none;box-shadow:none;flex:1 0 auto;white-space:nowrap;display:flex;align-items:center;cursor:pointer;line-height:1.2;font-weight:400;font-size:",Q("default.fontSize"),";color:",m.theme.foreground,";position:relative;&[aria-disabled='true']{cursor:default;color:",m.ui.textDisabled,";}&:not( [aria-disabled='true'] ):is( :hover, [data-focus-visible] ){color:",m.theme.accent,";}&:focus:not( :disabled ){box-shadow:none;outline:none;}&::after{position:absolute;pointer-events:none;outline:var( --wp-admin-border-width-focus ) solid ",m.theme.accent,";border-radius:",A.radiusSmall,";opacity:0;@media not ( prefers-reduced-motion ){transition:opacity 0.1s linear;}}&[data-focus-visible]::after{opacity:1;}}[aria-orientation='horizontal'] &{padding-inline:",v(4),";height:",v(12),";scroll-margin:24px;&::after{content:'';inset:",v(3),";}}[aria-orientation='vertical'] &{padding:",v(2)," ",v(3),";min-height:",v(10),";&[aria-selected='true']{color:",m.theme.accent,";fill:currentColor;}}[aria-orientation='vertical'][data-select-on-move='false'] &::after{content:'';inset:var( --wp-admin-border-width-focus );}"),pa=z("span",{target:"enfox0g2"})({name:"9at4z3",styles:"flex-grow:1;display:flex;align-items:center;[aria-orientation='horizontal'] &{justify-content:center;}[aria-orientation='vertical'] &{justify-content:start;}"}),ha=z(M,{target:"enfox0g1"})("flex-shrink:0;margin-inline-end:",v(-1),";[aria-orientation='horizontal'] &{display:none;}opacity:0;[role='tab']:is( [aria-selected='true'], [data-focus-visible], :hover ) &{opacity:1;}@media not ( prefers-reduced-motion ){[data-select-on-move='true'] [role='tab']:is( [aria-selected='true'],  ) &{transition:opacity 0.15s 0.15s linear;}}&:dir( rtl ){rotate:180deg;}"),ua=z(G,{target:"enfox0g0"})("&:focus{box-shadow:none;outline:none;}&[data-focus-visible]{box-shadow:0 0 0 var( --wp-admin-border-width-focus ) ",m.theme.accent,";outline:2px solid transparent;outline-offset:0;}"),fa=c.forwardRef(function({children:t,tabId:r,disabled:d,render:o,...T},b){const{store:p,instanceId:h}=$()??{};if(!p)return null;const l=`${h}-${r}`;return s(Ta,{ref:b,store:p,id:l,disabled:d,render:o,...T,children:[a(pa,{children:t}),a(ha,{icon:Z})]})});function ma(n,t){const[r,d]=c.useState(!1),[o,T]=c.useState(!1),[b,p]=c.useState(),h=na(l=>{for(const i of l)i.target===t.first&&d(!i.isIntersecting),i.target===t.last&&T(!i.isIntersecting)});return c.useEffect(()=>{if(!n||!window.IntersectionObserver)return;const l=new IntersectionObserver(h,{root:n,threshold:.9});return p(l),()=>l.disconnect()},[h,n]),c.useEffect(()=>{if(b)return t.first&&b.observe(t.first),t.last&&b.observe(t.last),()=>{t.first&&b.unobserve(t.first),t.last&&b.unobserve(t.last)}},[t.first,t.last,b]),{first:r,last:o}}const ga=24;function va(n,t,{margin:r=ga}={}){c.useLayoutEffect(()=>{if(!n||!t)return;const{scrollLeft:d}=n,o=n.getBoundingClientRect().width,{left:T,width:b}=t,p=d+o,l=T+b+r-p,i=d-(T-r);let u=null;i>0?u=d-i:l>0&&(u=d+l),u!==null&&n.scroll?.({left:u})},[r,n,t])}const Ia=c.forwardRef(function({children:t,...r},d){const{store:o}=$()??{},T=I(o,"selectedId"),b=I(o,"activeId"),p=I(o,"selectOnMove"),h=I(o,"items"),[l,i]=c.useState(),u=aa([d,i]),g=o?.item(T),P=I(o,"renderedItems"),k=P&&g?P.indexOf(g):-1,B=ea(g?.element,[k]),f=ma(l,{first:h?.at(0)?.element,last:h?.at(-1)?.element});ta(l,B,{prefix:"selected",dataAttribute:"indicator-animated",transitionEndFilter:R=>R.pseudoElement==="::before",roundRect:!0}),va(l,B);const D=()=>{p&&T!==b&&o?.setActiveId(T)};return o?a(ca,{ref:u,store:o,render:R=>a("div",{...R,tabIndex:R.tabIndex??-1}),onBlur:D,"data-select-on-move":p?"true":"false",...r,className:q(f.first&&"is-overflowing-first",f.last&&"is-overflowing-last",r.className),children:t}):null}),wa=c.forwardRef(function({children:t,tabId:r,focusable:d=!0,...o},T){const b=$(),p=I(b?.store,"selectedId");if(!b)return null;const{store:h,instanceId:l}=b,i=`${l}-${r}`;return a(ua,{ref:T,store:h,id:`${i}-view`,tabId:i,focusable:d,...o,children:p===i&&t})});function W(n,t){return n&&`${t}-${n}`}function j(n,t){return typeof n=="string"?n.replace(`${t}-`,""):n}const e=Object.assign(function n({selectOnMove:t=!0,defaultTabId:r,orientation:d="horizontal",onSelect:o,children:T,selectedTabId:b,activeTabId:p,defaultActiveTabId:h,onActiveTabIdChange:l}){const i=H(n,"tabs"),u=J({selectOnMove:t,orientation:d,defaultSelectedId:W(r,i),setSelectedId:f=>{o?.(j(f,i))},selectedId:W(b,i),defaultActiveId:W(h,i),setActiveId:f=>{l?.(j(f,i))},activeId:W(p,i),rtl:Y()}),{items:g,activeId:P}=I(u),{setActiveId:k}=u;c.useEffect(()=>{requestAnimationFrame(()=>{const f=g?.[0]?.element?.ownerDocument.activeElement;!f||!g.some(D=>f===D.element)||P!==f.id&&k(f.id)})},[P,g,k]);const B=c.useMemo(()=>({store:u,instanceId:i}),[u,i]);return a(F.Provider,{value:B,children:T})},{Tab:Object.assign(fa,{displayName:"Tabs.Tab"}),TabList:Object.assign(Ia,{displayName:"Tabs.TabList"}),TabPanel:Object.assign(wa,{displayName:"Tabs.TabPanel"}),Context:Object.assign(F,{displayName:"Tabs.Context"})}),{fn:N}=__STORYBOOK_MODULE_TEST__,Sa={title:"Components/Containers/Tabs",id:"components-tabs",component:e,subcomponents:{"Tabs.TabList":e.TabList,"Tabs.Tab":e.Tab,"Tabs.TabPanel":e.TabPanel,"Tabs.Context":e.Context},tags:["status-private"],parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}},args:{onActiveTabIdChange:N(),onSelect:N()}},V=n=>s(e,{...n,children:[s(e.TabList,{children:[a(e.Tab,{tabId:"tab1",children:"Tab 1"}),a(e.Tab,{tabId:"tab2",children:"Tab 2"}),a(e.Tab,{tabId:"tab3",children:"Tab 3"})]}),a(e.TabPanel,{tabId:"tab1",children:a("p",{children:"Selected tab: Tab 1"})}),a(e.TabPanel,{tabId:"tab2",children:a("p",{children:"Selected tab: Tab 2"})}),s(e.TabPanel,{tabId:"tab3",focusable:!1,children:[a("p",{children:"Selected tab: Tab 3"}),s("p",{children:["This tabpanel has its ",a("code",{children:"focusable"})," prop set to",a("code",{children:" false"}),", so it won't get a tab stop.",a("br",{}),"Instead, the [Tab] key will move focus to the first focusable element within the panel."]}),a(E,{__next40pxDefaultSize:!0,variant:"primary",children:"I'm a button!"})]})]}),y=V.bind({}),w=n=>{const[t,r]=c.useState(!1);return s("div",{children:[s("div",{style:{maxWidth:"40rem",marginBottom:"1rem"},children:[a("p",{children:"This story helps understand how the TabList component behaves under different conditions. The container below (with the dotted red border) can be horizontally resized, and it has a bit of padding to be out of the way of the TabList."}),s("p",{children:["The button will toggle between full width (adding"," ",a("code",{children:"width: 100%"}),") and the default width."]}),a("p",{children:"Try the following:"}),s("ul",{children:[s("li",{children:[a("strong",{children:"Small container"})," that causes tabs to overflow with scroll."]}),s("li",{children:[a("strong",{children:"Large container"})," that exceeds the normal width of the tabs.",s("ul",{children:[s("li",{children:[s("strong",{children:["With ",a("code",{children:"width: 100%"})]})," ","set on the TabList (tabs fill up the space)."]}),s("li",{children:[s("strong",{children:["Without ",a("code",{children:"width: 100%"})]})," ","(defaults to ",a("code",{children:"auto"}),") set on the TabList (tabs take up space proportional to their content)."]})]})]})]})]}),a(E,{__next40pxDefaultSize:!0,style:{marginBottom:"1rem"},variant:"primary",onClick:()=>r(!t),children:t?"Remove width: 100% from TabList":"Set width: 100% in TabList"}),s(e,{...n,children:[a("div",{style:{width:"20rem",border:"2px dotted red",padding:"1rem",resize:"horizontal",overflow:"auto"},children:s(e.TabList,{style:{maxWidth:"100%",width:t?"100%":void 0},children:[a(e.Tab,{tabId:"tab1",children:"Label with multiple words"}),a(e.Tab,{tabId:"tab2",children:"Short"}),a(e.Tab,{tabId:"tab3",children:"Hippopotomonstrosesquippedaliophobia"}),a(e.Tab,{tabId:"tab4",children:"Tab 4"}),a(e.Tab,{tabId:"tab5",children:"Tab 5"})]})}),s(e.TabPanel,{tabId:"tab1",children:[a("p",{children:"Selected tab: Tab 1"}),a("p",{children:"(Label with multiple words)"})]}),s(e.TabPanel,{tabId:"tab2",children:[a("p",{children:"Selected tab: Tab 2"}),a("p",{children:"(Short)"})]}),s(e.TabPanel,{tabId:"tab3",children:[a("p",{children:"Selected tab: Tab 3"}),a("p",{children:"(Hippopotomonstrosesquippedaliophobia)"})]}),a(e.TabPanel,{tabId:"tab4",children:a("p",{children:"Selected tab: Tab 4"})}),a(e.TabPanel,{tabId:"tab5",children:a("p",{children:"Selected tab: Tab 5"})})]})]})};w.args={defaultTabId:"tab4"};const xa=n=>a(e,{orientation:"vertical",...n,children:s(e.TabList,{style:{maxWidth:"10rem"},children:[a(e.Tab,{tabId:"tab1",children:"Tab 1"}),a(e.Tab,{tabId:"tab2",children:"Tab 2"}),a(e.Tab,{tabId:"tab3",children:"Tab 3"})]})}),L=xa.bind({}),Pa=n=>s(e,{...n,children:[s(e.TabList,{children:[a(e.Tab,{tabId:"tab1",disabled:!0,children:"Tab 1"}),a(e.Tab,{tabId:"tab2",children:"Tab 2"}),a(e.Tab,{tabId:"tab3",children:"Tab 3"})]}),a(e.TabPanel,{tabId:"tab1",children:a("p",{children:"Selected tab: Tab 1"})}),a(e.TabPanel,{tabId:"tab2",children:a("p",{children:"Selected tab: Tab 2"})}),a(e.TabPanel,{tabId:"tab3",children:a("p",{children:"Selected tab: Tab 3"})})]}),O=Pa.bind({}),ya=n=>s(e,{...n,children:[a(e.TabList,{children:[{id:"tab1",label:"Tab one",icon:ba},{id:"tab2",label:"Tab two",icon:la},{id:"tab3",label:"Tab three",icon:da}].map(({id:t,label:r,icon:d})=>a(oa,{text:r,children:a(e.Tab,{tabId:t,"aria-label":r,children:a(M,{icon:d})})},t))}),a(e.TabPanel,{tabId:"tab1",children:a("p",{children:"Selected tab: Tab 1"})}),a(e.TabPanel,{tabId:"tab2",children:a("p",{children:"Selected tab: Tab 2"})}),a(e.TabPanel,{tabId:"tab3",children:a("p",{children:"Selected tab: Tab 3"})})]}),_=ya.bind({}),S=V.bind({});S.args={selectOnMove:!1};const La=n=>s(ia,{children:[s(e,{...n,children:[s(e.TabList,{children:[a(e.Tab,{tabId:"tab1",children:"Tab 1"}),a(e.Tab,{tabId:"tab2",children:"Tab 2"}),a(e.Tab,{tabId:"tab3",children:"Tab 3"})]}),s(sa,{name:"tabs-are-fun",children:[a(e.TabPanel,{tabId:"tab1",children:a("p",{children:"Selected tab: Tab 1"})}),a(e.TabPanel,{tabId:"tab2",children:a("p",{children:"Selected tab: Tab 2"})}),a(e.TabPanel,{tabId:"tab3",children:a("p",{children:"Selected tab: Tab 3"})})]})]}),s("div",{style:{border:"2px solid #999",width:"300px",margin:"20px auto"},children:[a("p",{children:"other stuff"}),a("p",{children:"other stuff"}),a("p",{children:"this is fun!"}),a("p",{children:"other stuff"}),a(ra,{bubblesVirtually:!0,as:"div",name:"tabs-are-fun"})]})]}),x=La.bind({});x.storyName="Using SlotFill";const Oa=n=>{const[t,r]=c.useState(!0);return a(U,{children:t?a("div",{style:{width:"400px",height:"100vh",borderRight:"1px solid #333"},children:s(e,{...n,children:[s("div",{style:{display:"flex",borderBottom:"1px solid #333"},children:[s(e.TabList,{children:[a(e.Tab,{tabId:"tab1",children:"Tab 1"}),a(e.Tab,{tabId:"tab2",children:"Tab 2"}),a(e.Tab,{tabId:"tab3",children:"Tab 3"})]}),a(E,{__next40pxDefaultSize:!0,variant:"tertiary",style:{marginLeft:"auto",alignSelf:"center"},onClick:()=>r(!1),children:"Close Tabs"})]}),a(e.TabPanel,{tabId:"tab1",children:a("p",{children:"Selected tab: Tab 1"})}),a(e.TabPanel,{tabId:"tab2",children:a("p",{children:"Selected tab: Tab 2"})}),a(e.TabPanel,{tabId:"tab3",children:a("p",{children:"Selected tab: Tab 3"})})]})}):a(E,{__next40pxDefaultSize:!0,variant:"tertiary",onClick:()=>r(!0),children:"Open Tabs"})})},C=Oa.bind({});y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`props => {
  return <Tabs {...props}>
            <Tabs.TabList>
                <Tabs.Tab tabId="tab1">Tab 1</Tabs.Tab>
                <Tabs.Tab tabId="tab2">Tab 2</Tabs.Tab>
                <Tabs.Tab tabId="tab3">Tab 3</Tabs.Tab>
            </Tabs.TabList>
            <Tabs.TabPanel tabId="tab1">
                <p>Selected tab: Tab 1</p>
            </Tabs.TabPanel>
            <Tabs.TabPanel tabId="tab2">
                <p>Selected tab: Tab 2</p>
            </Tabs.TabPanel>
            <Tabs.TabPanel tabId="tab3" focusable={false}>
                <p>Selected tab: Tab 3</p>
                <p>
                    This tabpanel has its <code>focusable</code> prop set to
                    <code> false</code>, so it won&apos;t get a tab stop.
                    <br />
                    Instead, the [Tab] key will move focus to the first
                    focusable element within the panel.
                </p>
                <Button __next40pxDefaultSize variant="primary">
                    I&apos;m a button!
                </Button>
            </Tabs.TabPanel>
        </Tabs>;
}`,...y.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`props => {
  const [fullWidth, setFullWidth] = useState(false);
  return <div>
            <div style={{
      maxWidth: '40rem',
      marginBottom: '1rem'
    }}>
                <p>
                    This story helps understand how the TabList component
                    behaves under different conditions. The container below
                    (with the dotted red border) can be horizontally resized,
                    and it has a bit of padding to be out of the way of the
                    TabList.
                </p>
                <p>
                    The button will toggle between full width (adding{' '}
                    <code>width: 100%</code>) and the default width.
                </p>
                <p>Try the following:</p>
                <ul>
                    <li>
                        <strong>Small container</strong> that causes tabs to
                        overflow with scroll.
                    </li>
                    <li>
                        <strong>Large container</strong> that exceeds the normal
                        width of the tabs.
                        <ul>
                            <li>
                                <strong>
                                    With <code>width: 100%</code>
                                </strong>{' '}
                                set on the TabList (tabs fill up the space).
                            </li>
                            <li>
                                <strong>
                                    Without <code>width: 100%</code>
                                </strong>{' '}
                                (defaults to <code>auto</code>) set on the
                                TabList (tabs take up space proportional to
                                their content).
                            </li>
                        </ul>
                    </li>
                </ul>
            </div>
            <Button __next40pxDefaultSize style={{
      marginBottom: '1rem'
    }} variant="primary" onClick={() => setFullWidth(!fullWidth)}>
                {fullWidth ? 'Remove width: 100% from TabList' : 'Set width: 100% in TabList'}
            </Button>
            <Tabs {...props}>
                <div style={{
        width: '20rem',
        border: '2px dotted red',
        padding: '1rem',
        resize: 'horizontal',
        overflow: 'auto'
      }}>
                    <Tabs.TabList style={{
          maxWidth: '100%',
          width: fullWidth ? '100%' : undefined
        }}>
                        <Tabs.Tab tabId="tab1">
                            Label with multiple words
                        </Tabs.Tab>
                        <Tabs.Tab tabId="tab2">Short</Tabs.Tab>
                        <Tabs.Tab tabId="tab3">
                            Hippopotomonstrosesquippedaliophobia
                        </Tabs.Tab>
                        <Tabs.Tab tabId="tab4">Tab 4</Tabs.Tab>
                        <Tabs.Tab tabId="tab5">Tab 5</Tabs.Tab>
                    </Tabs.TabList>
                </div>
                <Tabs.TabPanel tabId="tab1">
                    <p>Selected tab: Tab 1</p>
                    <p>(Label with multiple words)</p>
                </Tabs.TabPanel>
                <Tabs.TabPanel tabId="tab2">
                    <p>Selected tab: Tab 2</p>
                    <p>(Short)</p>
                </Tabs.TabPanel>
                <Tabs.TabPanel tabId="tab3">
                    <p>Selected tab: Tab 3</p>
                    <p>(Hippopotomonstrosesquippedaliophobia)</p>
                </Tabs.TabPanel>
                <Tabs.TabPanel tabId="tab4">
                    <p>Selected tab: Tab 4</p>
                </Tabs.TabPanel>
                <Tabs.TabPanel tabId="tab5">
                    <p>Selected tab: Tab 5</p>
                </Tabs.TabPanel>
            </Tabs>
        </div>;
}`,...w.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`props => {
  return <Tabs orientation="vertical" {...props}>
            <Tabs.TabList style={{
      maxWidth: '10rem'
    }}>
                <Tabs.Tab tabId="tab1">Tab 1</Tabs.Tab>
                <Tabs.Tab tabId="tab2">Tab 2</Tabs.Tab>
                <Tabs.Tab tabId="tab3">Tab 3</Tabs.Tab>
            </Tabs.TabList>
        </Tabs>;
}`,...L.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`props => {
  return <Tabs {...props}>
            <Tabs.TabList>
                <Tabs.Tab tabId="tab1" disabled>
                    Tab 1
                </Tabs.Tab>
                <Tabs.Tab tabId="tab2">Tab 2</Tabs.Tab>
                <Tabs.Tab tabId="tab3">Tab 3</Tabs.Tab>
            </Tabs.TabList>
            <Tabs.TabPanel tabId="tab1">
                <p>Selected tab: Tab 1</p>
            </Tabs.TabPanel>
            <Tabs.TabPanel tabId="tab2">
                <p>Selected tab: Tab 2</p>
            </Tabs.TabPanel>
            <Tabs.TabPanel tabId="tab3">
                <p>Selected tab: Tab 3</p>
            </Tabs.TabPanel>
        </Tabs>;
}`,...O.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`props => {
  return <Tabs {...props}>
            <Tabs.TabList>
                {[{
        id: 'tab1',
        label: 'Tab one',
        icon: wordpress
      }, {
        id: 'tab2',
        label: 'Tab two',
        icon: link
      }, {
        id: 'tab3',
        label: 'Tab three',
        icon: more
      }].map(({
        id,
        label,
        icon
      }) => <Tooltip text={label} key={id}>
                        <Tabs.Tab tabId={id} aria-label={label}>
                            <Icon icon={icon} />
                        </Tabs.Tab>
                    </Tooltip>)}
            </Tabs.TabList>
            <Tabs.TabPanel tabId="tab1">
                <p>Selected tab: Tab 1</p>
            </Tabs.TabPanel>
            <Tabs.TabPanel tabId="tab2">
                <p>Selected tab: Tab 2</p>
            </Tabs.TabPanel>
            <Tabs.TabPanel tabId="tab3">
                <p>Selected tab: Tab 3</p>
            </Tabs.TabPanel>
        </Tabs>;
}`,..._.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`props => {
  return <Tabs {...props}>
            <Tabs.TabList>
                <Tabs.Tab tabId="tab1">Tab 1</Tabs.Tab>
                <Tabs.Tab tabId="tab2">Tab 2</Tabs.Tab>
                <Tabs.Tab tabId="tab3">Tab 3</Tabs.Tab>
            </Tabs.TabList>
            <Tabs.TabPanel tabId="tab1">
                <p>Selected tab: Tab 1</p>
            </Tabs.TabPanel>
            <Tabs.TabPanel tabId="tab2">
                <p>Selected tab: Tab 2</p>
            </Tabs.TabPanel>
            <Tabs.TabPanel tabId="tab3" focusable={false}>
                <p>Selected tab: Tab 3</p>
                <p>
                    This tabpanel has its <code>focusable</code> prop set to
                    <code> false</code>, so it won&apos;t get a tab stop.
                    <br />
                    Instead, the [Tab] key will move focus to the first
                    focusable element within the panel.
                </p>
                <Button __next40pxDefaultSize variant="primary">
                    I&apos;m a button!
                </Button>
            </Tabs.TabPanel>
        </Tabs>;
}`,...S.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`props => {
  return <SlotFillProvider>
            <Tabs {...props}>
                <Tabs.TabList>
                    <Tabs.Tab tabId="tab1">Tab 1</Tabs.Tab>
                    <Tabs.Tab tabId="tab2">Tab 2</Tabs.Tab>
                    <Tabs.Tab tabId="tab3">Tab 3</Tabs.Tab>
                </Tabs.TabList>
                <Fill name="tabs-are-fun">
                    <Tabs.TabPanel tabId="tab1">
                        <p>Selected tab: Tab 1</p>
                    </Tabs.TabPanel>
                    <Tabs.TabPanel tabId="tab2">
                        <p>Selected tab: Tab 2</p>
                    </Tabs.TabPanel>
                    <Tabs.TabPanel tabId="tab3">
                        <p>Selected tab: Tab 3</p>
                    </Tabs.TabPanel>
                </Fill>
            </Tabs>
            <div style={{
      border: '2px solid #999',
      width: '300px',
      margin: '20px auto'
    }}>
                <p>other stuff</p>
                <p>other stuff</p>
                <p>this is fun!</p>
                <p>other stuff</p>
                <Slot bubblesVirtually as="div" name="tabs-are-fun" />
            </div>
        </SlotFillProvider>;
}`,...x.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`props => {
  const [isOpen, setIsOpen] = useState(true);
  return <>
            {isOpen ? <div style={{
      width: '400px',
      height: '100vh',
      borderRight: '1px solid #333'
    }}>
                    <Tabs {...props}>
                        <div style={{
          display: 'flex',
          borderBottom: '1px solid #333'
        }}>
                            <Tabs.TabList>
                                <Tabs.Tab tabId="tab1">Tab 1</Tabs.Tab>
                                <Tabs.Tab tabId="tab2">Tab 2</Tabs.Tab>
                                <Tabs.Tab tabId="tab3">Tab 3</Tabs.Tab>
                            </Tabs.TabList>
                            <Button __next40pxDefaultSize variant="tertiary" style={{
            marginLeft: 'auto',
            alignSelf: 'center'
          }} onClick={() => setIsOpen(false)}>
                                Close Tabs
                            </Button>
                        </div>
                        <Tabs.TabPanel tabId="tab1">
                            <p>Selected tab: Tab 1</p>
                        </Tabs.TabPanel>
                        <Tabs.TabPanel tabId="tab2">
                            <p>Selected tab: Tab 2</p>
                        </Tabs.TabPanel>
                        <Tabs.TabPanel tabId="tab3">
                            <p>Selected tab: Tab 3</p>
                        </Tabs.TabPanel>
                    </Tabs>
                </div> : <Button __next40pxDefaultSize variant="tertiary" onClick={() => setIsOpen(true)}>
                    Open Tabs
                </Button>}
        </>;
}`,...C.parameters?.docs?.source}}};const Ga=Object.freeze(Object.defineProperty({__proto__:null,Default:y,DisabledTab:O,InsertCustomElements:C,ManualActivation:S,SizeAndOverflowPlayground:w,UsingSlotFill:x,Vertical:L,WithTabIconsAndTooltips:_,default:Sa},Symbol.toStringTag,{value:"Module"}));export{Ga as T};
