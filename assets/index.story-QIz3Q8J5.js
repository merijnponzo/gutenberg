import{a as i,r as u,j as g}from"./iframe-8EAZKkpm.js";import{t as h}from"./index-DRaE8lxj.js";import{s as f}from"./sprintf-CXbjGC2q.js";import{a as s}from"./default-i18n-DPbERzeR.js";import{i as _}from"./index-DR8q1p73.js";import{h as v,a as C,b as H,c as w,d as P,e as T}from"./heading-level-6-CMsn-wcB.js";import{p as x}from"./paragraph-DWMiUQ2O.js";import"./preload-helper-Zf8nSx-t.js";import"./index-Dtg_aZQ5.js";import"./BOLVLGVE-BIdsqlSb.js";import"./P2CTZE2T-BCk0_KPX.js";import"./LMDWO4NN-Deovs2V6.js";import"./LVA2YJMS-BHqXx0lr.js";import"./index-C9o5vZkq.js";import"./component-BVYDDk7I.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-CK8hcbFu.js";import"./index-C-Rrdw2W.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-DpRlw6vK.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BMzsbdcX.js";import"./component-IHo9DoAt.js";import"./index-AsR9ouj4.js";import"./index-CizcxelG.js";import"./use-controlled-value-Cx5H6upZ.js";import"./index-BMVdGsNN.js";import"./floating-ui.react-dom-WQPH0HxP.js";import"./index-DGqWrd7A.js";import"./platform-Dx-VEEF7.js";import"./index-FAnImt41.js";import"./index-mcCfYwbk.js";import"./index-jvG1DHAt.js";import"./index-PvjlB4n9.js";import"./index-CW9BFYu9.js";import"./index-DDu9T8uz.js";import"./v4-CtRu48qb.js";import"./client-CRZaeLj6.js";import"./index-D4zU5mcb.js";import"./proxy-DYOxpWYB.js";import"./close-1pGUUvLy.js";import"./index-B1qErmAE.js";import"./menu-CKOJXJP2.js";const d={0:x,1:T,2:P,3:w,4:H,5:C,6:v};function l({level:r}){return d[r]?i.jsx(_,{icon:d[r]}):null}l.__docgenInfo={description:`Heading level icon.

@param {WPHeadingLevelIconProps} props Component props.

@return {?ComponentType} The icon.`,methods:[],displayName:"HeadingLevelIcon"};const c=[1,2,3,4,5,6],y={className:"block-library-heading-level-dropdown"};function m({options:r=c,value:n,onChange:t}){const p=r.filter(e=>e===0||c.includes(e)).sort((e,o)=>e-o);return i.jsx(h,{popoverProps:y,icon:i.jsx(l,{level:n}),label:s("Change level"),controls:p.map(e=>{const o=e===n;return{icon:i.jsx(l,{level:e}),title:e===0?s("Paragraph"):f(s("Heading %d"),e),isActive:o,onClick(){t(e)},role:"menuitemradio"}})})}m.__docgenInfo={description:`Dropdown for selecting a heading level (1 through 6) or paragraph (0).

@param {WPHeadingLevelDropdownProps} props Component props.

@return {ComponentType} The toolbar.`,methods:[],displayName:"HeadingLevelDropdown",props:{options:{defaultValue:{value:"[ 1, 2, 3, 4, 5, 6 ]",computed:!1},required:!1}}};const Ce={title:"BlockEditor/HeadingLevelDropdown",component:m,parameters:{docs:{canvas:{sourceState:"shown"},description:{component:"Dropdown for selecting a heading level (1 through 6) or paragraph (0)."}}},argTypes:{value:{control:{type:null},description:"The chosen heading level."},options:{control:"check",options:[1,2,3,4,5,6],description:"An array of supported heading levels."},onChange:{action:"onChange",control:{type:null},description:"Function called with the selected value changes."}}},a={render:function({onChange:n,...t}){const[p,e]=u.useState(t.value);return g(m,{...t,value:p,onChange:(...o)=>{e(...o),n(...o)}})},args:{value:2}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: function Template({
    onChange,
    ...args
  }) {
    const [value, setValue] = useState(args.value);
    return <HeadingLevelDropdown {...args} value={value} onChange={(...changeArgs) => {
      setValue(...changeArgs);
      onChange(...changeArgs);
    }} />;
  },
  args: {
    value: 2
  }
}`,...a.parameters?.docs?.source}}};export{a as Default,Ce as default};
