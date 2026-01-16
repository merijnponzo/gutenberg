import{r as s,j as o}from"./iframe-8EAZKkpm.js";import{p as d}from"./index-B-76ummT.js";import{c}from"./component-nEjDOBIZ.js";import{W as n}from"./width-height-tool-C9w96Uou.js";import"./preload-helper-Zf8nSx-t.js";import"./index-DGgug5bm.js";import"./default-i18n-DPbERzeR.js";import"./sprintf-CXbjGC2q.js";import"./index-C9o5vZkq.js";import"./component-BVYDDk7I.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-CK8hcbFu.js";import"./index-C-Rrdw2W.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-DpRlw6vK.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BMzsbdcX.js";import"./index-DR8q1p73.js";import"./index-B1qErmAE.js";import"./component-IHo9DoAt.js";import"./index-AsR9ouj4.js";import"./index-CizcxelG.js";import"./use-controlled-value-Cx5H6upZ.js";import"./index-BMVdGsNN.js";import"./floating-ui.react-dom-WQPH0HxP.js";import"./index-DGqWrd7A.js";import"./platform-Dx-VEEF7.js";import"./index-FAnImt41.js";import"./index-mcCfYwbk.js";import"./index-jvG1DHAt.js";import"./index-PvjlB4n9.js";import"./index-CW9BFYu9.js";import"./index-DDu9T8uz.js";import"./v4-CtRu48qb.js";import"./client-CRZaeLj6.js";import"./index-D4zU5mcb.js";import"./proxy-DYOxpWYB.js";import"./close-1pGUUvLy.js";import"./menu-CKOJXJP2.js";import"./index-6du4FL3a.js";import"./component-yoQHxASP.js";import"./component-CSs3hNhT.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-BH12THzy.js";import"./hook-Bi5xSqpw.js";import"./names-BarMHYgS.js";import"./deprecated-36px-size-DgohxwDl.js";import"./index-CWa7Pedq.js";import"./component-Ci-KNvIu.js";import"./plus-ByWgujUf.js";import"./more-vertical-Ci3nQINm.js";import"./check-C_GFZYoR.js";import"./component-C___-YBj.js";import"./index-DhQN_Ts6.js";import"./index-BKvQXqt8.js";import"./index-BeijTAv8.js";import"./input-base-BTJsMOIy.js";import"./component-Dhoek2gL.js";import"./use-gesture-react.esm-DJWtDY94.js";import"./reset-BR-ZjzdT.js";import"./use-controlled-state-0E6NNHqL.js";import"./strings-B7RU6F57.js";import"./index-DAjBkLea.js";const Bt={title:"BlockEditor/DimensionsTool/WidthHeightTool",component:n,tags:["status-private"],argTypes:{panelId:{control:!1},onChange:{action:"changed"}}},r={},t=({panelId:p,onChange:i,...a})=>{const[l,e]=s.useState(r);return o(d,{children:o(c,{label:"Width & Height",panelId:p,resetAll:()=>{e(r),i(r)},children:o(n,{panelId:p,onChange:m=>{e(m),i(m)},value:l,...a})})})};t.args={panelId:"panel-id"};t.__docgenInfo={description:"",methods:[],displayName:"Default"};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`({
  panelId,
  onChange: onChangeProp,
  ...props
}) => {
  const [value, setValue] = useState(EMPTY_OBJECT);
  const resetAll = () => {
    setValue(EMPTY_OBJECT);
    onChangeProp(EMPTY_OBJECT);
  };
  return <Panel>
            <ToolsPanel label="Width & Height" panelId={panelId} resetAll={resetAll}>
                <WidthHeightTool panelId={panelId} onChange={nextValue => {
        setValue(nextValue);
        onChangeProp(nextValue);
      }} value={value} {...props} />
            </ToolsPanel>
        </Panel>;
}`,...t.parameters?.docs?.source}}};export{t as Default,Bt as default};
