import{j as l,r as m}from"./iframe-8EAZKkpm.js";import{a as u,_ as A}from"./default-i18n-DPbERzeR.js";import{T as N}from"./index-2AeQSufC.js";import{F as x}from"./index-BIt7KKsh.js";import{R as D}from"./index-BMZdfVja.js";import{S as E}from"./index-DYvkbtVl.js";import{V as M}from"./component-BXxvc5D_.js";import"./preload-helper-Zf8nSx-t.js";import"./index-RQ7hRITr.js";import"./use-deprecated-props-BokcF_Hx.js";import"./deprecated-36px-size-D8eD3A_0.js";import"./index-Bo2Vpf4E.js";import"./sprintf-CXbjGC2q.js";import"./index-C2M1HtH8.js";import"./index-DhQN_Ts6.js";import"./index-Bfrl6Glr.js";import"./index-ChLxn6tX.js";import"./index-DGgug5bm.js";import"./index-D4zU5mcb.js";import"./index-BfkDvmD8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./component-DLSH3yDD.js";import"./use-context-system-E80hc6yR.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./component-CzfiJGTE.js";import"./close-small-CoTHhJ78.js";import"./suggestions-list-CPgFgRwu.js";import"./index-jvG1DHAt.js";import"./emotion-react.browser.esm-nWjvuyr4.js";import"./space-CjrGwnR-.js";import"./component-Ca7vI7RK.js";import"./context-Cy08FpOA.js";import"./use-responsive-value-897ekoG2.js";import"./box-sizing-DDIeAART.js";import"./base-control-styles-BpcxPBU1.js";import"./font-Cck9kG94.js";import"./colors-values-BSq3yUT9.js";import"./config-values-CkVNYk_w.js";import"./with-ignore-ime-events-BK39a-UH.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";import"./index-CizcxelG.js";import"./index-CgNIRpbm.js";import"./index-DFn5yQze.js";import"./index-DhC1P3KA.js";import"./input-base-c_5WHtX4.js";import"./component-DOXqNcUb.js";import"./hook-CyCpyPsf.js";import"./names-BarMHYgS.js";import"./index-CWa7Pedq.js";import"./hook-CU8NIJNH.js";import"./values-CtPxXHrl.js";import"./rtl-Ba76vBsq.js";import"./use-gesture-react.esm-DJWtDY94.js";import"./actions-elSjqZJg.js";import"./component-DlgZOL0Q.js";import"./component-96HaOQFt.js";import"./hook-DX-4iDra.js";import"./get-valid-children-DrY2_Y3G.js";import"./plus-ByWgujUf.js";import"./reset-BR-ZjzdT.js";import"./use-controlled-state-97sVGsDz.js";import"./chevron-down-PGgOprq2.js";import"./index-QxmLDtIk.js";import"./input-suffix-wrapper-B1p7hlwQ.js";import"./chevron-down-C4hCMJG-.js";const k=t=>t.every(i=>i.parent!==null);function _(t){const i=t.map(r=>({children:[],parent:null,...r,id:String(r.id)}));if(!k(i))return i;const g=i.reduce((r,a)=>{const{parent:e}=a;return r[e]||(r[e]=[]),r[e].push(a),r},{}),n=r=>r.map(a=>{const e=g[a.id];return{...a,children:e&&e.length?n(e):[]}});return n(g[0]||[])}function L({__next40pxDefaultSize:t,label:i,noOptionLabel:g,authorList:n,selectedAuthorId:r,onChange:a}){if(!n)return null;const e=_(n);return l(N,{label:i,noOptionLabel:g,onChange:a,tree:e,selectedId:r!==void 0?String(r):void 0,__next40pxDefaultSize:t})}function q({__next40pxDefaultSize:t,label:i,noOptionLabel:g,categoriesList:n,selectedCategoryId:r,onChange:a,...e}){const p=m.useMemo(()=>_(n),[n]);return l(N,{label:i,noOptionLabel:g,onChange:a,tree:p,selectedId:r!==void 0?String(r):void 0,...e,__next40pxDefaultSize:t})}const Q=1,P=100,W=20;function z(t){return"categoriesList"in t}function F(t){return"categorySuggestions"in t}const R=[{label:u("Newest to oldest"),value:"date/desc"},{label:u("Oldest to newest"),value:"date/asc"},{label:u("A → Z"),value:"title/asc"},{label:u("Z → A"),value:"title/desc"}];function B({authorList:t,selectedAuthorId:i,numberOfItems:g,order:n,orderBy:r,orderByOptions:a=R,maxItems:e=P,minItems:p=Q,onAuthorChange:C,onNumberOfItemsChange:y,onOrderChange:h,onOrderByChange:O,...o}){return l(M,{spacing:"4",className:"components-query-controls",children:[h&&O&&l(E,{__next40pxDefaultSize:!0,label:u("Order by"),value:r===void 0||n===void 0?void 0:`${r}/${n}`,options:a,onChange:c=>{if(typeof c!="string")return;const[d,b]=c.split("/");b!==n&&h(b),d!==r&&O(d)}},"query-controls-order-select"),z(o)&&o.categoriesList&&o.onCategoryChange&&l(q,{__next40pxDefaultSize:!0,categoriesList:o.categoriesList,label:u("Category"),noOptionLabel:A("All","categories"),selectedCategoryId:o.selectedCategoryId,onChange:o.onCategoryChange},"query-controls-category-select"),F(o)&&o.categorySuggestions&&o.onCategoryChange&&l(x,{__next40pxDefaultSize:!0,label:u("Categories"),value:o.selectedCategories&&o.selectedCategories.map(c=>({id:c.id,value:c.name||c.value})),suggestions:Object.keys(o.categorySuggestions),onChange:o.onCategoryChange,maxSuggestions:W},"query-controls-categories-select"),C&&l(L,{__next40pxDefaultSize:!0,authorList:t,label:u("Author"),noOptionLabel:A("All","authors"),selectedAuthorId:i,onChange:C},"query-controls-author-select"),y&&l(D,{__next40pxDefaultSize:!0,label:u("Number of items"),value:g,onChange:y,min:p,max:e,required:!0},"query-controls-range-control")]})}const{fn:f}=__STORYBOOK_MODULE_TEST__,yr={title:"Components/QueryControls",component:B,argTypes:{numberOfItems:{control:!1},order:{control:!1},orderBy:{control:!1},selectedAuthorId:{control:!1},selectedCategories:{control:!1},selectedCategoryId:{control:!1}},args:{onAuthorChange:f(),onNumberOfItemsChange:f(),onOrderByChange:f(),onOrderChange:f(),onCategoryChange:f()},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},w=t=>{const{onAuthorChange:i,onCategoryChange:g,onNumberOfItemsChange:n,onOrderByChange:r,onOrderChange:a,...e}=t,[p,C]=m.useState(e.numberOfItems),[y,h]=m.useState(e.order),[O,o]=m.useState(e.orderBy),[c,d]=m.useState(e.selectedAuthorId),[b,T]=m.useState(e.selectedCategories);return l(B,{...e,numberOfItems:p,onCategoryChange:s=>{if(g?.(s),s.some(S=>typeof S=="string"&&!e.categorySuggestions?.[S]))return;const v=s.map(S=>typeof S=="string"?e.categorySuggestions?.[S]:S).filter(Boolean);T(v)},onOrderByChange:s=>{r?.(s),o(s)},onOrderChange:s=>{a?.(s),h(s)},order:y,orderBy:O,onNumberOfItemsChange:s=>{n?.(s),C(s)},onAuthorChange:s=>{i?.(s),d(Number(s))},selectedAuthorId:c,selectedCategories:b})};w.args={authorList:[{id:1,name:"admin"},{id:2,name:"editor"}],categorySuggestions:{TypeScript:{id:11,name:"TypeScript",parent:0},JavaScript:{id:12,name:"JavaScript",parent:0}},selectedCategories:[{id:11,name:"JavaScript",parent:0}],numberOfItems:5,order:"desc",orderBy:"date",selectedAuthorId:1};const J=t=>{const{onAuthorChange:i,onCategoryChange:g,onNumberOfItemsChange:n,onOrderByChange:r,onOrderChange:a,...e}=t,[p,C]=m.useState(e.order),[y,h]=m.useState(e.orderBy),[O,o]=m.useState(e.selectedCategoryId);return l(B,{...e,onCategoryChange:d=>{g?.(d),o(Number(d))},onOrderByChange:d=>{h(d)},onOrderChange:d=>{a?.(d),C(d)},order:p,orderBy:y,selectedCategoryId:O})},I=J.bind({});I.args={categoriesList:[{id:11,name:"TypeScript",parent:0},{id:12,name:"JavaScript",parent:0}],selectedCategoryId:11};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`args => {
  const {
    onAuthorChange,
    onCategoryChange,
    onNumberOfItemsChange,
    onOrderByChange,
    onOrderChange,
    ...props
  } = args as QueryControlsWithMultipleCategorySelectionProps;
  const [ownNumberOfItems, setOwnNumberOfItems] = useState(props.numberOfItems);
  const [ownOrder, setOwnOrder] = useState(props.order);
  const [ownOrderBy, setOwnOrderBy] = useState(props.orderBy);
  const [ownSelectedAuthorId, setOwnSelectedAuthorId] = useState(props.selectedAuthorId);
  const [ownSelectedCategories, setOwnSelectedCategories] = useState(props.selectedCategories);
  const handleCategoryChange: QueryControlsWithMultipleCategorySelectionProps['onCategoryChange'] = tokens => {
    onCategoryChange?.(tokens);
    const hasNoSuggestion = tokens.some(token => typeof token === 'string' && !props.categorySuggestions?.[token]);
    if (hasNoSuggestion) {
      return;
    }
    const allCategories = tokens.map(token => {
      return typeof token === 'string' ? props.categorySuggestions?.[token] : token;
    }).filter(Boolean) as Array<Required<Category>>;
    setOwnSelectedCategories(allCategories);
  };
  return <QueryControls {...props} numberOfItems={ownNumberOfItems} onCategoryChange={handleCategoryChange} onOrderByChange={newOrderBy => {
    onOrderByChange?.(newOrderBy);
    setOwnOrderBy(newOrderBy);
  }} onOrderChange={newOrder => {
    onOrderChange?.(newOrder);
    setOwnOrder(newOrder);
  }} order={ownOrder} orderBy={ownOrderBy} onNumberOfItemsChange={newNumber => {
    onNumberOfItemsChange?.(newNumber);
    setOwnNumberOfItems(newNumber);
  }} onAuthorChange={newAuthor => {
    onAuthorChange?.(newAuthor);
    setOwnSelectedAuthorId(Number(newAuthor));
  }} selectedAuthorId={ownSelectedAuthorId} selectedCategories={ownSelectedCategories} />;
}`,...w.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`args => {
  const {
    onAuthorChange,
    onCategoryChange,
    onNumberOfItemsChange,
    onOrderByChange,
    onOrderChange,
    ...props
  } = args as QueryControlsWithSingleCategorySelectionProps;
  const [ownOrder, setOwnOrder] = useState(props.order);
  const [ownOrderBy, setOwnOrderBy] = useState(props.orderBy);
  const [ownSelectedCategoryId, setSelectedCategoryId] = useState(props.selectedCategoryId);
  const handleCategoryChange: QueryControlsWithSingleCategorySelectionProps['onCategoryChange'] = newCategory => {
    onCategoryChange?.(newCategory);
    setSelectedCategoryId(Number(newCategory));
  };
  return <QueryControls {...props} onCategoryChange={handleCategoryChange} onOrderByChange={newOrderBy => {
    setOwnOrderBy(newOrderBy);
  }} onOrderChange={newOrder => {
    onOrderChange?.(newOrder);
    setOwnOrder(newOrder);
  }} order={ownOrder} orderBy={ownOrderBy} selectedCategoryId={ownSelectedCategoryId} />;
}`,...I.parameters?.docs?.source}}};export{w as Default,I as SelectSingleCategory,yr as default};
