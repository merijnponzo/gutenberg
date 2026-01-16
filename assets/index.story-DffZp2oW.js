import{r as h,f as T,j as i,F}from"./iframe-8EAZKkpm.js";import{u as M}from"./index-C2M1HtH8.js";import{i as W}from"./index-QxmLDtIk.js";import{t as H}from"./index-1Ef0X1FU.js";import{m as U}from"./more-Cd5v52aq.js";import"./preload-helper-Zf8nSx-t.js";import"./index-ChLxn6tX.js";import"./index-B1qErmAE.js";const q="components-draggable__invisible-drag-image",J="components-draggable__clone",C=0,k="is-dragging-components-draggable";function z({children:b,onDragStart:f,onDragOver:g,onDragEnd:c,appendToOwnerDocument:v=!1,cloneClassname:u,elementId:x,transferData:$,__experimentalTransferDataType:p="text",__experimentalDragComponent:L}){const y=h.useRef(null),I=h.useRef(()=>{});function R(t){t.preventDefault(),I.current(),c&&c(t)}function j(t){const{ownerDocument:a}=t.target;t.dataTransfer.setData(p,JSON.stringify($));const e=a.createElement("div");e.style.top="0",e.style.left="0";const r=a.createElement("div");typeof t.dataTransfer.setDragImage=="function"&&(r.classList.add(q),a.body.appendChild(r),t.dataTransfer.setDragImage(r,0,0)),e.classList.add(J),u&&e.classList.add(u);let o=0,s=0;if(y.current){o=t.clientX,s=t.clientY,e.style.transform=`translate( ${o}px, ${s}px )`;const n=a.createElement("div");n.innerHTML=y.current.innerHTML,e.appendChild(n),a.body.appendChild(e)}else{const n=a.getElementById(x),d=n.getBoundingClientRect(),D=n.parentNode,A=d.top,B=d.left;e.style.width=`${d.width+C*2}px`;const S=n.cloneNode(!0);S.id=`clone-${x}`,o=B-C,s=A-C,e.style.transform=`translate( ${o}px, ${s}px )`,Array.from(S.querySelectorAll("iframe")).forEach(Y=>Y.parentNode?.removeChild(Y)),e.appendChild(S),v?a.body.appendChild(e):D?.appendChild(e)}let E=t.clientX,O=t.clientY;function X(n){if(E===n.clientX&&O===n.clientY)return;const d=o+n.clientX-E,D=s+n.clientY-O;e.style.transform=`translate( ${d}px, ${D}px )`,E=n.clientX,O=n.clientY,o=d,s=D,g&&g(n)}const N=H(X,16);a.addEventListener("dragover",N),a.body.classList.add(k),f&&f(t),I.current=()=>{e&&e.parentNode&&e.parentNode.removeChild(e),r&&r.parentNode&&r.parentNode.removeChild(r),a.body.classList.remove(k),a.removeEventListener("dragover",N)}}return h.useEffect(()=>()=>{I.current()},[]),T(F,{children:[b({onDraggableStart:j,onDraggableEnd:R}),L&&i("div",{className:"components-draggable-drag-component-root",style:{display:"none"},ref:y,children:L})]})}const{fn:_}=__STORYBOOK_MODULE_TEST__,te={component:z,title:"Components/Utilities/Draggable",id:"components-draggable",argTypes:{elementId:{control:!1},__experimentalDragComponent:{control:!1}},args:{onDragStart:_(),onDragEnd:_(),onDragOver:_()},parameters:{controls:{expanded:!0},docs:{source:{code:""}}}},w=b=>{const[f,g]=h.useState(!1),c=M(w);return T("div",{children:[T("p",{style:{padding:"1em",position:"relative",zIndex:1e3,backgroundColor:"whitesmoke"},children:["Is Dragging? ",f?"Yes":"No!"]}),i("div",{style:{zIndex:100,position:"relative"},children:i("div",{id:`draggable-example-box-${c}`,style:{display:"inline-flex",position:"relative"},children:i(z,{...b,elementId:`draggable-example-box-${c}`,children:({onDraggableStart:v,onDraggableEnd:u})=>i("div",{onDragStart:p=>{g(!0),v(p)},onDragEnd:p=>{g(!1),u(p)},draggable:!0,style:{alignItems:"center",display:"flex",justifyContent:"center",width:100,height:100,background:"#ddd"},children:i(W,{icon:U})})})})})]})},m=w.bind({});m.args={};const l=w.bind({});l.args={appendToOwnerDocument:!0};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`args => {
  const [isDragging, setDragging] = useState(false);
  const instanceId = useInstanceId(DefaultTemplate);

  // Allow for the use of ID in the example.
  return <div>
            <p style={{
      padding: '1em',
      position: 'relative',
      zIndex: 1000,
      backgroundColor: 'whitesmoke'
    }}>
                Is Dragging? {isDragging ? 'Yes' : 'No!'}
            </p>
            <div style={{
      zIndex: 100,
      position: 'relative'
    }}>
                <div id={\`draggable-example-box-\${instanceId}\`} style={{
        display: 'inline-flex',
        position: 'relative'
      }}>
                    <Draggable {...args} elementId={\`draggable-example-box-\${instanceId}\`}>
                        {({
            onDraggableStart,
            onDraggableEnd
          }) => {
            const handleOnDragStart = (event: DragEvent) => {
              setDragging(true);
              onDraggableStart(event);
            };
            const handleOnDragEnd = (event: DragEvent) => {
              setDragging(false);
              onDraggableEnd(event);
            };
            return <div onDragStart={handleOnDragStart} onDragEnd={handleOnDragEnd} draggable style={{
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'center',
              width: 100,
              height: 100,
              background: '#ddd'
            }}>
                                    <Icon icon={more} />
                                </div>;
          }}
                    </Draggable>
                </div>
            </div>
        </div>;
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`args => {
  const [isDragging, setDragging] = useState(false);
  const instanceId = useInstanceId(DefaultTemplate);

  // Allow for the use of ID in the example.
  return <div>
            <p style={{
      padding: '1em',
      position: 'relative',
      zIndex: 1000,
      backgroundColor: 'whitesmoke'
    }}>
                Is Dragging? {isDragging ? 'Yes' : 'No!'}
            </p>
            <div style={{
      zIndex: 100,
      position: 'relative'
    }}>
                <div id={\`draggable-example-box-\${instanceId}\`} style={{
        display: 'inline-flex',
        position: 'relative'
      }}>
                    <Draggable {...args} elementId={\`draggable-example-box-\${instanceId}\`}>
                        {({
            onDraggableStart,
            onDraggableEnd
          }) => {
            const handleOnDragStart = (event: DragEvent) => {
              setDragging(true);
              onDraggableStart(event);
            };
            const handleOnDragEnd = (event: DragEvent) => {
              setDragging(false);
              onDraggableEnd(event);
            };
            return <div onDragStart={handleOnDragStart} onDragEnd={handleOnDragEnd} draggable style={{
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'center',
              width: 100,
              height: 100,
              background: '#ddd'
            }}>
                                    <Icon icon={more} />
                                </div>;
          }}
                    </Draggable>
                </div>
            </div>
        </div>;
}`,...l.parameters?.docs?.source},description:{story:"`appendToOwnerDocument` is used to append the element being dragged to the body of the owner document.\n\nThis is useful when the element being dragged should not receive styles from its parent.\nFor example, when the element's parent sets a `z-index` value that would cause the dragged\nelement to be rendered behind other elements.",...l.parameters?.docs?.description}}};export{l as AppendElementToOwnerDocument,m as Default,te as default};
