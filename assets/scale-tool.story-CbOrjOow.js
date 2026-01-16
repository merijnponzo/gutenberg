import{r as l,j as t}from"./iframe-8EAZKkpm.js";import{p as s}from"./index-B-76ummT.js";import{c}from"./component-nEjDOBIZ.js";import{S as m}from"./scale-tool-CTvAy5Uw.js";import"./preload-helper-Zf8nSx-t.js";import"./index-DGgug5bm.js";import"./default-i18n-DPbERzeR.js";import"./sprintf-CXbjGC2q.js";import"./index-C9o5vZkq.js";import"./component-BVYDDk7I.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-CK8hcbFu.js";import"./index-C-Rrdw2W.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-DpRlw6vK.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BMzsbdcX.js";import"./index-DR8q1p73.js";import"./index-B1qErmAE.js";import"./component-IHo9DoAt.js";import"./index-AsR9ouj4.js";import"./index-CizcxelG.js";import"./use-controlled-value-Cx5H6upZ.js";import"./index-BMVdGsNN.js";import"./floating-ui.react-dom-WQPH0HxP.js";import"./index-DGqWrd7A.js";import"./platform-Dx-VEEF7.js";import"./index-FAnImt41.js";import"./index-mcCfYwbk.js";import"./index-jvG1DHAt.js";import"./index-PvjlB4n9.js";import"./index-CW9BFYu9.js";import"./index-DDu9T8uz.js";import"./v4-CtRu48qb.js";import"./client-CRZaeLj6.js";import"./index-D4zU5mcb.js";import"./proxy-DYOxpWYB.js";import"./close-1pGUUvLy.js";import"./menu-CKOJXJP2.js";import"./index-6du4FL3a.js";import"./component-yoQHxASP.js";import"./component-CSs3hNhT.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-BH12THzy.js";import"./hook-Bi5xSqpw.js";import"./names-BarMHYgS.js";import"./deprecated-36px-size-DgohxwDl.js";import"./index-CWa7Pedq.js";import"./component-Ci-KNvIu.js";import"./plus-ByWgujUf.js";import"./more-vertical-Ci3nQINm.js";import"./check-C_GFZYoR.js";import"./component-C___-YBj.js";import"./index-DhQN_Ts6.js";import"./component-Dz-YzptX.js";import"./radio-group-Cnd5oeGn.js";import"./ITI7HKP4-CgE8o5zb.js";import"./P2CTZE2T-BCk0_KPX.js";import"./NLEBE274-B9rcNWas.js";import"./index-CF6nvs7O.js";import"./index-jUOJsozX.js";import"./component-gQyQrbmt.js";import"./component-BwGJxwYB.js";const bo={title:"BlockEditor/DimensionsTool/ScaleTool",component:m,tags:["status-private"],argTypes:{panelId:{control:!1},onChange:{action:"changed"}}},o=({panelId:r,onChange:e,...n})=>{const[a,p]=l.useState(void 0);return t(s,{children:t(c,{label:"Scale",panelId:r,resetAll:()=>{p(void 0),e(void 0)},children:t(m,{panelId:r,onChange:i=>{p(i),e(i)},value:a,...n})})})};o.args={panelId:"panel-id"};o.__docgenInfo={description:"",methods:[],displayName:"Default"};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`({
  panelId,
  onChange: onChangeProp,
  ...props
}) => {
  const [value, setValue] = useState(undefined);
  const resetAll = () => {
    setValue(undefined);
    onChangeProp(undefined);
  };
  return <Panel>
            <ToolsPanel label="Scale" panelId={panelId} resetAll={resetAll}>
                <ScaleTool panelId={panelId} onChange={nextValue => {
        setValue(nextValue);
        onChangeProp(nextValue);
      }} value={value} {...props} />
            </ToolsPanel>
        </Panel>;
}`,...o.parameters?.docs?.source}}};export{o as Default,bo as default};
