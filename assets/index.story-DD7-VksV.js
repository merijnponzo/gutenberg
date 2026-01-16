import{e as C,r as S,j as n,f as h,F as k}from"./iframe-8EAZKkpm.js";import{c as j}from"./emotion-react.browser.esm-nWjvuyr4.js";import{w as a,k as T,n as w}from"./names-BarMHYgS.js";import{a as D}from"./a11y-BEyCqtkW.js";import{C as g}from"./colors-values-BSq3yUT9.js";import{a as O}from"./use-context-system-E80hc6yR.js";import{B as y}from"./index-BfkDvmD8.js";import{H as _}from"./component-96HaOQFt.js";import"./preload-helper-Zf8nSx-t.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./index-Bo2Vpf4E.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./component-DLSH3yDD.js";import"./component-CzfiJGTE.js";import"./hook-DX-4iDra.js";import"./values-CtPxXHrl.js";import"./get-valid-children-DrY2_Y3G.js";import"./component-CSiKPn9W.js";import"./hook-Czzeq4S5.js";import"./context-Cy08FpOA.js";import"./use-responsive-value-897ekoG2.js";import"./space-CjrGwnR-.js";const I=({colors:e})=>{const r=Object.entries(e.gray||{}).map(([t,c])=>`--wp-components-color-gray-${t}: ${c};`).join("");return[j("--wp-components-color-accent:",e.accent,";--wp-components-color-accent-darker-10:",e.accentDarker10,";--wp-components-color-accent-darker-20:",e.accentDarker20,";--wp-components-color-accent-inverted:",e.accentInverted,";--wp-components-color-background:",e.background,";--wp-components-color-foreground:",e.foreground,";--wp-components-color-foreground-inverted:",e.foregroundInverted,";",r,";","")]},H=C("div",{target:"e1krjpvb0"})({name:"1a3idx0",styles:"color:var( --wp-components-color-foreground, currentColor )"});T([w,D]);function b(e){B(e);const r={...$(e.accent),...F(e.background)};return z(x(e,r)),{colors:r}}function B(e){for(const[r,t]of Object.entries(e))typeof t<"u"&&a(t).isValid()}function x(e,r){const t=e.background||g.white,c=e.accent||"#3858e9",l=r.foreground||g.gray[900],i=r.gray||g.gray;return{accent:a(t).isReadable(c)?void 0:`The background color ("${t}") does not have sufficient contrast against the accent color ("${c}").`,foreground:a(t).isReadable(l)?void 0:`The background color provided ("${t}") does not have sufficient contrast against the standard foreground colors.`,grays:a(t).contrast(i[600])>=3&&a(t).contrast(i[700])>=4.5?void 0:`The background color provided ("${t}") cannot generate a set of grayscale foreground colors with sufficient contrast. Try adjusting the color to be lighter or darker.`}}function z(e){for(const r of Object.values(e));}function $(e){return e?{accent:e,accentDarker10:a(e).darken(.1).toHex(),accentDarker20:a(e).darken(.2).toHex(),accentInverted:v(e)}:{}}function F(e){if(!e)return{};const r=v(e);return{background:e,foreground:r,foregroundInverted:v(r),gray:V(e,r)}}function v(e){return a(e).isDark()?g.white:g.gray[900]}function V(e,r){const t={100:.06,200:.121,300:.132,400:.2,600:.42,700:.543,800:.821},c=.884,l=a(e).isDark()?"lighten":"darken",i=Math.abs(a(e).toHsl().l-a(r).toHsl().l)/100,m={};return Object.entries(t).forEach(([o,s])=>{m[parseInt(o)]=a(e)[l](s/c*i).toHex()}),m}function f({accent:e,background:r,className:t,...c}){const l=O(),i=S.useMemo(()=>l(...I(b({accent:e,background:r})),t),[e,r,t,l]);return n(H,{className:i,...c})}const ke={component:f,title:"Components/Utilities/Theme",id:"components-theme",argTypes:{accent:{control:{type:"color"}},background:{control:{type:"color"}}},tags:["status-private"],parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},E=e=>n(f,{...e,children:n(y,{__next40pxDefaultSize:!0,variant:"primary",children:"Hello"})}),p=E.bind({});p.args={};const u=e=>h(f,{accent:"crimson",children:[n(y,{__next40pxDefaultSize:!0,variant:"primary",children:"Outer theme (hardcoded)"}),n(f,{...e,children:n(y,{__next40pxDefaultSize:!0,variant:"primary",children:"Inner theme (set via Storybook controls)"})})]});u.args={accent:"blue"};const d=({accent:e,background:r})=>{const{colors:t}=b({accent:e,background:r}),{gray:c,...l}=t,i=Object.entries(x({accent:e,background:r},t)).filter(([o,s])=>!!s),m=({color:o,name:s})=>h(_,{justify:"flex-start",children:[n("div",{style:{backgroundColor:o,height:"1.25em",width:40}}),n("div",{style:{fontSize:14},children:s})]});return h(k,{children:[Object.entries(l).map(([o,s])=>n(m,{color:s,name:o},o)),Object.entries(c).map(([o,s])=>n(m,{color:s,name:`gray ${o}`},o)),!!i.length&&h(k,{children:[n("h2",{children:"Contrast issues"}),n("ul",{children:i.map(([o,s])=>n("li",{children:s},o))})]})]})};d.args={accent:"#3858e9",background:"#fff"};d.argTypes={children:{table:{disable:!0}}};d.parameters={docs:{canvas:{sourceState:"hidden"}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`args => <Theme {...args}>
        <Button __next40pxDefaultSize variant="primary">
            Hello
        </Button>
    </Theme>`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`args => <Theme accent="crimson">
        <Button __next40pxDefaultSize variant="primary">
            Outer theme (hardcoded)
        </Button>

        <Theme {...args}>
            <Button __next40pxDefaultSize variant="primary">
                Inner theme (set via Storybook controls)
            </Button>
        </Theme>
    </Theme>`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`({
  accent,
  background
}) => {
  const {
    colors
  } = generateThemeVariables({
    accent,
    background
  });
  const {
    gray,
    ...otherColors
  } = colors;
  /* eslint-disable @typescript-eslint/no-unused-vars */
  const contrastIssues = Object.entries(checkContrasts({
    accent,
    background
  }, colors)).filter(([_, error]) => !!error);
  /* eslint-enable @typescript-eslint/no-unused-vars */

  const Chip = ({
    color,
    name
  }: {
    color: string;
    name: string;
  }) => <HStack justify="flex-start">
            <div style={{
      backgroundColor: color,
      height: '1.25em',
      width: 40
    }} />
            <div style={{
      fontSize: 14
    }}>{name}</div>
        </HStack>;
  return <>
            {Object.entries(otherColors).map(([key, value]) => <Chip color={value} name={key} key={key} />)}
            {Object.entries(gray as NonNullable<typeof gray>).map(([key, value]) => <Chip color={value} name={\`gray \${key}\`} key={key} />)}
            {!!contrastIssues.length && <>
                    <h2>Contrast issues</h2>
                    <ul>
                        {contrastIssues.map(([key, error]) => <li key={key}>{error}</li>)}
                    </ul>
                </>}
        </>;
}`,...d.parameters?.docs?.source},description:{story:"The rest of the required colors are generated based on the given accent and background colors.",...d.parameters?.docs?.description}}};export{d as ColorScheme,p as Default,u as Nested,ke as default};
