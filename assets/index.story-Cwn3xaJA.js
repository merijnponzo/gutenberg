import{a as b,r as y,j as c}from"./iframe-8EAZKkpm.js";import{p as v}from"./index-B-76ummT.js";import{a as _,c as A}from"./component-nEjDOBIZ.js";import{s as I}from"./index-D1LDkwce.js";import{a as d,_ as a}from"./default-i18n-DPbERzeR.js";import"./preload-helper-Zf8nSx-t.js";import"./index-DGgug5bm.js";import"./sprintf-CXbjGC2q.js";import"./index-C9o5vZkq.js";import"./component-BVYDDk7I.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-CK8hcbFu.js";import"./index-C-Rrdw2W.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-DpRlw6vK.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BMzsbdcX.js";import"./index-DR8q1p73.js";import"./index-B1qErmAE.js";import"./component-IHo9DoAt.js";import"./index-AsR9ouj4.js";import"./index-CizcxelG.js";import"./use-controlled-value-Cx5H6upZ.js";import"./index-BMVdGsNN.js";import"./floating-ui.react-dom-WQPH0HxP.js";import"./index-DGqWrd7A.js";import"./platform-Dx-VEEF7.js";import"./index-FAnImt41.js";import"./index-mcCfYwbk.js";import"./index-jvG1DHAt.js";import"./index-PvjlB4n9.js";import"./index-CW9BFYu9.js";import"./index-DDu9T8uz.js";import"./v4-CtRu48qb.js";import"./client-CRZaeLj6.js";import"./index-D4zU5mcb.js";import"./proxy-DYOxpWYB.js";import"./close-1pGUUvLy.js";import"./menu-CKOJXJP2.js";import"./index-6du4FL3a.js";import"./component-yoQHxASP.js";import"./component-CSs3hNhT.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-BH12THzy.js";import"./hook-Bi5xSqpw.js";import"./names-BarMHYgS.js";import"./deprecated-36px-size-DgohxwDl.js";import"./index-CWa7Pedq.js";import"./component-Ci-KNvIu.js";import"./plus-ByWgujUf.js";import"./more-vertical-Ci3nQINm.js";import"./check-C_GFZYoR.js";import"./component-C___-YBj.js";import"./index-DhQN_Ts6.js";import"./chevron-down-DVV6TOxD.js";import"./index-QxmLDtIk.js";import"./chevron-down-C4hCMJG-.js";import"./input-base-BTJsMOIy.js";import"./component-Dhoek2gL.js";const g=[{label:a("Thumbnail","Image size option for resolution control"),value:"thumbnail"},{label:a("Medium","Image size option for resolution control"),value:"medium"},{label:a("Large","Image size option for resolution control"),value:"large"},{label:a("Full Size","Image size option for resolution control"),value:"full"}];function f({panelId:s,value:l,onChange:r,options:p=g,defaultValue:n=g[0].value,isShownByDefault:i=!0,resetAllFilter:u}){const m=l??n;return b.jsx(_,{hasValue:()=>m!==n,label:d("Resolution"),onDeselect:()=>r(n),isShownByDefault:i,panelId:s,resetAllFilter:u,children:b.jsx(I,{label:d("Resolution"),value:m,options:p,onChange:r,help:d("Select the size of the source image."),size:"__unstable-large"})})}f.__docgenInfo={description:"",methods:[],displayName:"ResolutionTool",props:{options:{defaultValue:{value:`[
	{
		label: _x( 'Thumbnail', 'Image size option for resolution control' ),
		value: 'thumbnail',
	},
	{
		label: _x( 'Medium', 'Image size option for resolution control' ),
		value: 'medium',
	},
	{
		label: _x( 'Large', 'Image size option for resolution control' ),
		value: 'large',
	},
	{
		label: _x( 'Full Size', 'Image size option for resolution control' ),
		value: 'full',
	},
]`,computed:!1},required:!1},defaultValue:{defaultValue:{value:"DEFAULT_SIZE_OPTIONS[ 0 ].value",computed:!0},required:!1},isShownByDefault:{defaultValue:{value:"true",computed:!1},required:!1}}};const Ve={title:"BlockEditor/ResolutionControl",component:f,tags:["status-private"],parameters:{docs:{canvas:{sourceState:"shown"},description:{component:"A control for selecting image resolution with preset size options."}}},argTypes:{value:{control:{type:null},description:"Currently selected resolution value.",table:{type:{summary:"string"}}},onChange:{action:"onChange",control:{type:null},description:"Handles change in resolution selection.",table:{type:{summary:"function"}}},options:{control:"object",description:"Array of resolution options to display.",table:{type:{summary:"array"}}},defaultValue:{control:"radio",options:["thumbnail","medium","large","full"],description:"Default resolution value.",table:{type:{summary:"string"}}},isShownByDefault:{control:"boolean",description:"Whether the control is shown by default in the panel.",table:{type:{summary:"boolean"}}},panelId:{control:{type:null},description:"ID of the parent tools panel.",table:{type:{summary:"string"}}}}},o=({label:s,panelId:l,onChange:r,...p})=>{const[n,i]=y.useReducer((e,t)=>({...e,...t}),{}),{resolution:u}=n;return c(v,{children:c(A,{label:s,panelId:l,resetAll:(e=[])=>{let t={};e.forEach(h=>{t={...t,...h(t)}}),i(t),r(void 0)},children:c(f,{panelId:l,onChange:e=>{i({resolution:e}),r(e)},value:u,resetAllFilter:()=>({resolution:void 0}),...p})})})};o.args={label:"Settings",defaultValue:"full",panelId:"panel-id"};o.__docgenInfo={description:"",methods:[],displayName:"Default"};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`({
  label,
  panelId,
  onChange: onChangeProp,
  ...props
}) => {
  const [attributes, setAttributes] = useReducer((prevState, nextState) => ({
    ...prevState,
    ...nextState
  }), {});
  const {
    resolution
  } = attributes;
  const resetAll = (resetFilters = []) => {
    let newAttributes = {};
    resetFilters.forEach(resetFilter => {
      newAttributes = {
        ...newAttributes,
        ...resetFilter(newAttributes)
      };
    });
    setAttributes(newAttributes);
    onChangeProp(undefined);
  };
  return <Panel>
            <ToolsPanel label={label} panelId={panelId} resetAll={resetAll}>
                <ResolutionTool panelId={panelId} onChange={newValue => {
        setAttributes({
          resolution: newValue
        });
        onChangeProp(newValue);
      }} value={resolution} resetAllFilter={() => ({
        resolution: undefined
      })} {...props} />
            </ToolsPanel>
        </Panel>;
}`,...o.parameters?.docs?.source}}};export{o as Default,Ve as default};
