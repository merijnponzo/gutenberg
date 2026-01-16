import{r as e,a as k,j as d,c as g,f as u,F}from"./iframe-8EAZKkpm.js";import{a as w}from"./default-i18n-DPbERzeR.js";import{F as E,u as S,f as b}from"./field.module-GRX8yK0I.js";import{V as j}from"./visually-hidden-CCPnz6jR.js";import{u as C}from"./useRender-CKmAP9WX.js";import{u as y,m as M}from"./useRenderElement-DFqO_SD_.js";import{u as N}from"./useIsoLayoutEffect-BlXL2w1O.js";import{u as T}from"./useBaseUiId-CBwEHvGA.js";import"./preload-helper-Zf8nSx-t.js";const A=e.forwardRef(function(t,r){const{render:l,className:c,disabled:s=!1,...o}=t,[i,a]=e.useState(void 0),p=e.useMemo(()=>({disabled:s}),[s]),f=y("fieldset",t,{ref:r,state:p,props:[{"aria-labelledby":i},o]}),x=e.useMemo(()=>({legendId:i,setLegendId:a,disabled:s}),[i,a,s]);return k.jsx(E.Provider,{value:x,children:f})}),B=e.forwardRef(function(t,r){const{render:l,className:c,id:s,...o}=t,{disabled:i,setLegendId:a}=S(),p=T(s);N(()=>(a(p),()=>{a(void 0)}),[a,p]);const f=e.useMemo(()=>({disabled:i??!1}),[i]);return y("div",t,{state:f,ref:r,props:[{id:p},o]})}),P="_root_naenl_4",_={root:P},I=e.createContext({registerDescriptionId:()=>{},unregisterDescriptionId:()=>{}}),L=()=>e.useContext(I),V=e.forwardRef(function({className:t,children:r,...l},c){const[s,o]=e.useState(),i=e.useMemo(()=>({registerDescriptionId:a=>o(a),unregisterDescriptionId:()=>o(void 0)}),[]);return d(I.Provider,{value:i,children:d(A,{ref:c,className:g(_.root,t),"aria-describedby":s,...l,children:r})})}),D=e.forwardRef(function({className:t,...r},l){return d(B,{ref:l,className:g(b.label,t),...r})}),R=e.forwardRef(function({className:t,id:r,render:l,...c},s){const o=e.useId(),i=r??o,{registerDescriptionId:a,unregisterDescriptionId:p}=L();return e.useEffect(()=>(a(i),p),[a,p,i]),C({defaultTagName:"p",render:l,ref:s,props:M({className:g(b.description,t),id:i},c)})}),v=e.forwardRef(function({className:t,...r},l){const c=e.useId(),{registerDescriptionId:s,unregisterDescriptionId:o}=L();return e.useEffect(()=>(s(c),o),[s,o,c]),u(F,{children:[d(j,{id:c,children:w("More details follow.")}),d("div",{ref:l,className:g(b.description,t),...r})]})}),O={title:"Design System/Components/Form/Primitives/Fieldset",component:V,subcomponents:{Legend:D,Description:R,Details:v}},h={args:{children:u(F,{children:[d(D,{children:"Legend"}),["Apples","Bananas"].map(n=>u("label",{children:[d("input",{type:"checkbox"})," ",n]},n)),d(R,{children:"This is a description for the entire fieldset."})]})}},m={args:{children:u(F,{children:[d(D,{children:"Legend"}),["Apples","Bananas"].map(n=>u("label",{children:[d("input",{type:"checkbox"})," ",n]},n)),u(v,{children:["Details can include"," ",d("a",{href:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a",children:"links to more information"})," ","and other semantic elements."]})]})}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
                <Fieldset.Legend>Legend</Fieldset.Legend>
                {['Apples', 'Bananas'].map(fruit =>
      // eslint-disable-next-line jsx-a11y/label-has-associated-control
      <label key={fruit}>
                        <input type="checkbox" /> {fruit}
                    </label>)}
                <Fieldset.Description>
                    This is a description for the entire fieldset.
                </Fieldset.Description>
            </>
  }
}`,...h.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
                <Fieldset.Legend>Legend</Fieldset.Legend>
                {['Apples', 'Bananas'].map(fruit =>
      // eslint-disable-next-line jsx-a11y/label-has-associated-control
      <label key={fruit}>
                        <input type="checkbox" /> {fruit}
                    </label>)}
                <Fieldset.Details>
                    Details can include{' '}
                    <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a">
                        links to more information
                    </a>{' '}
                    and other semantic elements.
                </Fieldset.Details>
            </>
  }
}`,...m.parameters?.docs?.source},description:{story:`To add rich content (such as links) to the description, use \`Fieldset.Details\`.

Although this content is not associated with the fieldset using direct semantics,
it is made discoverable to screen reader users via a visually hidden description,
alerting them to the presence of additional information below.

If the content only includes plain text, use \`Fieldset.Description\` instead,
so the readout is not unnecessarily verbose for screen reader users.`,...m.parameters?.docs?.description}}};export{h as Default,m as WithDetails,O as default};
