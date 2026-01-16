import{r as p,j as e,f as g,F as I}from"./iframe-8EAZKkpm.js";import{B as O}from"./index-BfkDvmD8.js";import{c}from"./emotion-react.browser.esm-nWjvuyr4.js";import{C as D}from"./config-values-CkVNYk_w.js";import{C as $}from"./colors-values-BSq3yUT9.js";import{u as x,a as u,c as b,C as W}from"./use-context-system-E80hc6yR.js";import{s}from"./space-CjrGwnR-.js";import{F as U}from"./component-Ca7vI7RK.js";import{V as w}from"./component-CzfiJGTE.js";import{D as Y}from"./component-DHczQEQf.js";import{S as J}from"./component-NoyvcZUN.js";import{d as K}from"./index-Bo2Vpf4E.js";import{u as Q}from"./hook-CZn3JQXQ.js";import{E as j}from"./component-DXhniZj_.js";import{H as X}from"./component-Cs16w20Q.js";import{T as m}from"./component-DOXqNcUb.js";import"./preload-helper-Zf8nSx-t.js";import"./index-C2M1HtH8.js";import"./index-BOsF03Ms.js";import"./index-Bu9DZTfM.js";import"./cubic-bezier-DUnoK79W.js";import"./T6C2RYFI-C8iePsm-.js";import"./LVA2YJMS-BHqXx0lr.js";import"./LMDWO4NN-Deovs2V6.js";import"./floating-ui.utils.dom-BlKqeV2W.js";import"./dropdown-motion-BuMQU1CT.js";import"./index-BYt0gLO6.js";import"./index-B1qErmAE.js";import"./component-DLSH3yDD.js";import"./index-DSWQeHms.js";import"./is-plain-object-BJ3z7EOF.js";import"./index-BtJmv7lM.js";import"./index-CK8hcbFu.js";import"./context-Cy08FpOA.js";import"./use-responsive-value-897ekoG2.js";import"./rtl-Ba76vBsq.js";import"./default-i18n-DPbERzeR.js";import"./A3CZKICO-D07FiIiI.js";import"./values-CtPxXHrl.js";import"./hook-CyCpyPsf.js";import"./names-BarMHYgS.js";import"./index-CWa7Pedq.js";import"./hook-CU8NIJNH.js";const v=`calc(${D.radiusLarge} - 1px)`,Z=c("box-shadow:0 0 0 1px ",D.surfaceBorderColor,";outline:none;",""),ee={name:"1showjb",styles:"border-bottom:1px solid;box-sizing:border-box;&:last-child{border-bottom:none;}"},re={name:"14n5oej",styles:"border-top:1px solid;box-sizing:border-box;&:first-of-type{border-top:none;}"},ne={name:"13udsys",styles:"height:100%"},oe={name:"6ywzd",styles:"box-sizing:border-box;height:auto;max-height:100%"},ae={name:"dq805e",styles:"box-sizing:border-box;overflow:hidden;&>img,&>iframe{display:block;height:auto;max-width:100%;width:100%;}"},de={name:"c990dr",styles:"box-sizing:border-box;display:block;width:100%"},M=c("&:first-of-type{border-top-left-radius:",v,";border-top-right-radius:",v,";}&:last-of-type{border-bottom-left-radius:",v,";border-bottom-right-radius:",v,";}",""),T=c("border-color:",D.colorDivider,";",""),te={name:"1t90u8d",styles:"box-shadow:none"},G={name:"1e1ncky",styles:"border:none"},ie=c("border-radius:",v,";",""),z=c("background-color:",$.ui.backgroundDisabled,";","");function se({elevation:n,isElevated:r,...a}){const o={...a};let d=n;return r&&(K("Card isElevated prop",{since:"5.9",alternative:"elevation"}),d??=2),typeof d<"u"&&(o.elevation=d),o}function ce(n){const{className:r,elevation:a=0,isBorderless:o=!1,isRounded:d=!0,size:l="medium",...t}=x(se(n),"Card"),i=u(),f=p.useMemo(()=>i(Z,o&&te,d&&ie,r),[r,i,o,d]);return{...Q({...t,className:f}),elevation:a,isBorderless:o,isRounded:d,size:l}}function le(n,r){const{children:a,elevation:o,isBorderless:d,isRounded:l,size:t,...i}=ce(n),f=l?D.radiusLarge:0,B=u(),_=p.useMemo(()=>B(c({borderRadius:f},"","")),[B,f]),q=p.useMemo(()=>{const E={size:t,isBorderless:d};return{CardBody:E,CardHeader:E,CardFooter:E}},[d,t]);return e(W,{value:q,children:g(w,{...i,ref:r,children:[e(w,{className:B(ne),children:a}),e(j,{className:_,isInteractive:!1,value:o?1:0}),e(j,{className:_,isInteractive:!1,value:o})]})})}const P=b(le,"Card"),R=c("padding:",s(2),";",""),V={none:{name:"1hcx8jb",styles:"padding:0"},large:c("padding:",s(6)," ",s(8),";",""),medium:c("padding:",s(4)," ",s(6),";",""),small:c("padding:",s(4),";",""),xSmall:R,extraSmall:R},k=n=>{switch(n){case"xSmall":return s(2);case"small":return s(4);case"medium":return s(6);case"large":return s(8);case"none":return"0";default:return s(6)}},F=n=>{if(typeof n=="string")return V[n];if(n){const{blockStart:r,blockEnd:a,inlineStart:o,inlineEnd:d}=n;return c("padding-block-start:",k(r),";padding-block-end:",k(a),";padding-inline-start:",k(o),";padding-inline-end:",k(d),";","")}return V.medium};function me(n){const{className:r,isScrollable:a=!1,isShady:o=!1,size:d="medium",...l}=x(n,"CardBody"),t=u(),i=p.useMemo(()=>t(oe,M,F(d),o&&z,"components-card__body",r),[r,t,o,d]);return{...l,className:i,isScrollable:a}}function pe(n,r){const{isScrollable:a,...o}=me(n);return a?e(J,{...o,ref:r}):e(w,{...o,ref:r})}const h=b(pe,"CardBody");function ue(n){const{className:r,...a}=x(n,"CardDivider"),o=u(),d=p.useMemo(()=>o(de,T,"components-card__divider",r),[r,o]);return{...a,className:d}}function fe(n,r){const a=ue(n);return e(Y,{...a,ref:r})}const A=b(fe,"CardDivider");function Ce(n){const{className:r,justify:a,isBorderless:o=!1,isShady:d=!1,size:l="medium",...t}=x(n,"CardFooter"),i=u(),f=p.useMemo(()=>i(re,M,T,F(l),o&&G,d&&z,"components-card__footer",r),[r,i,o,d,l]);return{...t,className:f,justify:a}}function ge(n,r){const a=Ce(n);return e(U,{...a,ref:r})}const L=b(ge,"CardFooter");function he(n){const{className:r,isBorderless:a=!1,isShady:o=!1,size:d="medium",...l}=x(n,"CardHeader"),t=u(),i=p.useMemo(()=>t(ee,M,T,F(d),a&&G,o&&z,"components-card__header",r),[r,t,a,o,d]);return{...l,className:i}}function xe(n,r){const a=he(n);return e(U,{...a,ref:r})}const H=b(xe,"CardHeader");function be(n){const{className:r,...a}=x(n,"CardMedia"),o=u(),d=p.useMemo(()=>o(ae,M,"components-card__media",r),[r,o]);return{...a,className:d}}function ye(n,r){const a=be(n);return e(w,{...a,ref:r})}const N=b(ye,"CardMedia"),lr={component:P,subcomponents:{CardHeader:H,CardBody:h,CardDivider:A,CardMedia:N,CardFooter:L},title:"Components/Containers/Card",id:"components-card",argTypes:{as:{control:!1},children:{control:!1}},parameters:{controls:{expanded:!0},docs:{canvas:{sourceState:"shown"}}}},C={args:{children:g(I,{children:[e(H,{children:e(X,{children:"CardHeader"})}),e(h,{children:e(m,{children:"CardBody"})}),e(h,{children:e(m,{children:"CardBody (before CardDivider)"})}),e(A,{}),e(h,{children:e(m,{children:"CardBody (after CardDivider)"})}),e(N,{children:e("img",{alt:"Card Media",src:"https://images.unsplash.com/photo-1566125882500-87e10f726cdc?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1867&q=80"})}),g(L,{children:[e(m,{children:"CardFooter"}),e(O,{__next40pxDefaultSize:!0,variant:"secondary",children:"Action Button"})]})]})}},y={...C,args:{...C.args,children:e(N,{children:e("div",{style:{padding:16,background:"beige"},children:"Some full bleed content"})})}},S={render:()=>g("div",{style:{display:"flex",flexDirection:"column",gap:"32px"},children:[e("div",{children:g(P,{children:[e(H,{children:e(m,{children:"Header with default padding"})}),e(h,{children:e(m,{children:"Body with default padding (medium)"})})]})}),e("div",{children:g(P,{children:[e(H,{size:{blockStart:"large",blockEnd:"small",inlineStart:"xSmall",inlineEnd:"large"},children:e(m,{children:"Header with logical padding (large blockStart, small blockEnd, xSmall inlineStart, large inlineEnd)"})}),e(h,{size:{blockStart:"medium",blockEnd:"xSmall",inlineStart:"large",inlineEnd:"xSmall"},children:e(m,{children:"Body with logical padding (medium blockStart, xSmall blockEnd, large inlineStart, xSmall inlineEnd)"})})]})})]})};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
                <CardHeader>
                    <Heading>CardHeader</Heading>
                </CardHeader>
                <CardBody>
                    <Text>CardBody</Text>
                </CardBody>
                <CardBody>
                    <Text>CardBody (before CardDivider)</Text>
                </CardBody>
                <CardDivider />
                <CardBody>
                    <Text>CardBody (after CardDivider)</Text>
                </CardBody>
                <CardMedia>
                    <img alt="Card Media" src="https://images.unsplash.com/photo-1566125882500-87e10f726cdc?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1867&q=80" />
                </CardMedia>
                <CardFooter>
                    <Text>CardFooter</Text>
                    <Button __next40pxDefaultSize variant="secondary">
                        Action Button
                    </Button>
                </CardFooter>
            </>
  }
}`,...C.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    children: <CardMedia>
                <div style={{
        padding: 16,
        background: 'beige'
      }}>
                    Some full bleed content
                </div>
            </CardMedia>
  }
}`,...y.parameters?.docs?.source},description:{story:"`CardMedia` provides a container for full-bleed content within a `Card`,\nsuch as images, video, or even just a background color. The corners will be rounded if necessary.",...y.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '32px'
  }}>
            {/* 1. Default Padding */}
            <div>
                <Card>
                    <CardHeader>
                        <Text>Header with default padding</Text>
                    </CardHeader>
                    <CardBody>
                        <Text>Body with default padding (medium)</Text>
                    </CardBody>
                </Card>
            </div>

            <div>
                <Card>
                    <CardHeader size={{
          blockStart: 'large',
          blockEnd: 'small',
          inlineStart: 'xSmall',
          inlineEnd: 'large'
        }}>
                        <Text>
                            Header with logical padding (large blockStart, small
                            blockEnd, xSmall inlineStart, large inlineEnd)
                        </Text>
                    </CardHeader>
                    <CardBody size={{
          blockStart: 'medium',
          blockEnd: 'xSmall',
          inlineStart: 'large',
          inlineEnd: 'xSmall'
        }}>
                        <Text>
                            Body with logical padding (medium blockStart, xSmall
                            blockEnd, large inlineStart, xSmall inlineEnd)
                        </Text>
                    </CardBody>
                </Card>
            </div>
        </div>
}`,...S.parameters?.docs?.source},description:{story:`The Card component supports three approaches to padding:
1. Default padding (medium) - no size prop needed
2. Token-based padding - using size tokens: xSmall, small, medium, large
3. Logical padding - customize each direction using logical properties

Each component (Card, CardHeader, CardBody) can have its own padding configuration.`,...S.parameters?.docs?.description}}};export{C as Default,y as FullBleedContent,S as PaddingVariations,lr as default};
