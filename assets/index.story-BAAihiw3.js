import{a as n,r as d,j as h}from"./iframe-8EAZKkpm.js";import{a as b}from"./default-i18n-DPbERzeR.js";import{D as f}from"./index-DGqWrd7A.js";import{a as u}from"./index-DccK2FSo.js";import{d as x}from"./index-AsR9ouj4.js";import{t as C}from"./index-CPABY7ns.js";import"./preload-helper-Zf8nSx-t.js";import"./platform-Dx-VEEF7.js";import"./index-C2M1HtH8.js";import"./index-CyS0-DtC.js";import"./YORGHBM4-DRuDhH5a.js";import"./LMDWO4NN-Deovs2V6.js";import"./T7VMP3TM-GiPaPbhT.js";import"./P2CTZE2T-BCk0_KPX.js";import"./LVA2YJMS-BHqXx0lr.js";import"./J2LQO3EC-CmGW_4UK.js";import"./ITI7HKP4-CgE8o5zb.js";import"./index-DpRlw6vK.js";import"./index-Bo2Vpf4E.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BMzsbdcX.js";import"./component-IHo9DoAt.js";import"./component-BVYDDk7I.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-CK8hcbFu.js";import"./index-B1qErmAE.js";import"./index-CizcxelG.js";import"./use-controlled-value-Cx5H6upZ.js";import"./index-BMVdGsNN.js";import"./floating-ui.react-dom-WQPH0HxP.js";import"./index-FAnImt41.js";import"./index-mcCfYwbk.js";import"./index-jvG1DHAt.js";import"./index-PvjlB4n9.js";import"./index-CW9BFYu9.js";import"./index-C-Rrdw2W.js";import"./index-DR8q1p73.js";import"./index-DDu9T8uz.js";import"./v4-CtRu48qb.js";import"./client-CRZaeLj6.js";import"./index-D4zU5mcb.js";import"./proxy-DYOxpWYB.js";import"./close-1pGUUvLy.js";import"./index-Dtg_aZQ5.js";import"./BOLVLGVE-BIdsqlSb.js";const y=()=>{};function l(m){const{label:r=b("Change matrix alignment"),onChange:a=y,value:t="center",isDisabled:i}=m,o=n.jsx(u.Icon,{value:t});return n.jsx(x,{popoverProps:{placement:"bottom-start"},renderToggle:({onToggle:s,isOpen:p})=>{const g=c=>{!p&&c.keyCode===f&&(c.preventDefault(),s())};return n.jsx(C,{onClick:s,"aria-haspopup":"true","aria-expanded":p,onKeyDown:g,label:r,icon:o,showTooltip:!0,disabled:i})},renderContent:()=>n.jsx(u,{onChange:a,value:t})})}l.__docgenInfo={description:`The alignment matrix control allows users to quickly adjust inner block alignment.

@see https://github.com/WordPress/gutenberg/blob/HEAD/packages/block-editor/src/components/block-alignment-matrix-control/README.md

@example
\`\`\`jsx
function Example() {
  return (
    <BlockControls>
      <BlockAlignmentMatrixControl
        label={ __( 'Change content position' ) }
        value="center"
        onChange={ ( nextPosition ) =>
          setAttributes( { contentPosition: nextPosition } )
        }
      />
    </BlockControls>
  );
}
\`\`\`

@param {Object}   props            Component props.
@param {string}   props.label      Label for the control. Defaults to 'Change matrix alignment'.
@param {Function} props.onChange   Function to execute upon change of matrix state.
@param {string}   props.value      Content alignment location. One of: 'center', 'center center',
                                   'center left', 'center right', 'top center', 'top left',
                                   'top right', 'bottom center', 'bottom left', 'bottom right'.
@param {boolean}  props.isDisabled Whether the control should be disabled.
@return {Element} The BlockAlignmentMatrixControl component.`,methods:[],displayName:"BlockAlignmentMatrixControl"};const ht={title:"BlockEditor/BlockAlignmentMatrixControl",component:l,parameters:{docs:{canvas:{sourceState:"shown"},description:{component:"Renders a control for selecting block alignment using a matrix of alignment options."}}},argTypes:{label:{control:"text",table:{type:{summary:"string"},defaultValue:{summary:"'Change matrix alignment'"}},description:"Label for the control."},onChange:{action:"onChange",control:{type:null},table:{type:{summary:"function"},defaultValue:{summary:"() => {}"}},description:"Function to execute upon a user's change of the matrix state."},isDisabled:{control:"boolean",table:{type:{summary:"boolean"},defaultValue:{summary:"false"}},description:"Whether the control should be disabled."},value:{control:{type:null},table:{type:{summary:"string"},defaultValue:{summary:"'center'"}},description:"Content alignment location."}}},e={render:function({onChange:r,...a}){const[t,i]=d.useState();return h(l,{...a,value:t,onChange:(...o)=>{r(...o),i(...o)}})}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: function Template({
    onChange,
    ...args
  }) {
    const [value, setValue] = useState();
    return <BlockAlignmentMatrixControl {...args} value={value} onChange={(...changeArgs) => {
      onChange(...changeArgs);
      setValue(...changeArgs);
    }} />;
  }
}`,...e.parameters?.docs?.source}}};export{e as Default,ht as default};
