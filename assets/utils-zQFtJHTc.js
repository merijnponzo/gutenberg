import{r as o,e as v,f as I,j as S}from"./iframe-8EAZKkpm.js";import{s as X}from"./sprintf-CXbjGC2q.js";import{a as _,i as N,b as ee}from"./default-i18n-DPbERzeR.js";import{d as b,a as te,b as se}from"./index-B4WqPLtF.js";import{s as ae,a as oe,b as H,c as A,d as re,e as ie,f as ne,g as ce,i as F,h as R,j as le,k as V,l as q,m as fe,n as ue,o as de,p as me,q as U,r as G,t as P,u as ge,v as he,w as pe}from"./subYears-wI5xir8w.js";import{s as be}from"./startOfWeek-DRB2PxhV.js";import{B as $}from"./index-BfkDvmD8.js";import{s as O}from"./space-CjrGwnR-.js";import{H as ke}from"./component-96HaOQFt.js";import{H as ve}from"./component-Cs16w20Q.js";import{C as k}from"./config-values-CkVNYk_w.js";import{C as z}from"./colors-values-BSq3yUT9.js";import{b as we}from"./box-sizing-DDIeAART.js";import{i as De,s as C,T as j,a as Ce}from"./constants-BPJ2Ycw0.js";import{a as K,b as Z}from"./arrow-right-Bs-ijNSL.js";const Te=(t,n,g)=>(F(t,n)||de(t,n))&&(F(t,g)||me(t,g)),J=t=>ce(t,{hours:0,minutes:0,seconds:0,milliseconds:0}),ye=({weekStartsOn:t=0,viewing:n=new Date,selected:g=[],numberOfMonths:c=1}={})=>{const[f,r]=o.useState(n),i=o.useCallback(()=>r(ae()),[r]),w=o.useCallback(e=>r(s=>oe(s,e)),[]),u=o.useCallback(()=>r(e=>H(e)),[]),T=o.useCallback(()=>r(e=>A(e,1)),[]),p=o.useCallback(e=>r(s=>re(s,e)),[]),B=o.useCallback(()=>r(e=>ie(e)),[]),E=o.useCallback(()=>r(e=>ne(e,1)),[]),[x,d]=o.useState(g.map(J)),D=()=>d([]),M=o.useCallback(e=>x.findIndex(s=>F(s,e))>-1,[x]),y=o.useCallback((e,s)=>{d(s?Array.isArray(e)?e:[e]:m=>m.concat(Array.isArray(e)?e:[e]))},[]),W=o.useCallback(e=>d(s=>Array.isArray(e)?s.filter(m=>!e.map(h=>h.getTime()).includes(m.getTime())):s.filter(m=>!F(m,e))),[]),Y=o.useCallback((e,s)=>M(e)?W(e):y(e,s),[W,M,y]),l=o.useCallback((e,s,m)=>{d(m?R({start:e,end:s}):h=>h.concat(R({start:e,end:s})))},[]),a=o.useCallback((e,s)=>{d(m=>m.filter(h=>!R({start:e,end:s}).map(Q=>Q.getTime()).includes(h.getTime())))},[]),L=o.useMemo(()=>le({start:q(f),end:V(A(f,c-1))}).map(e=>fe({start:q(e),end:V(e)},{weekStartsOn:t}).map(s=>R({start:be(s,{weekStartsOn:t}),end:ue(s,{weekStartsOn:t})}))),[f,t,c]);return{clearTime:J,inRange:Te,viewing:f,setViewing:r,viewToday:i,viewMonth:w,viewPreviousMonth:u,viewNextMonth:T,viewYear:p,viewPreviousYear:B,viewNextYear:E,selected:x,setSelected:d,clearSelected:D,isSelected:M,select:y,deselect:W,toggle:Y,selectRange:l,deselectRange:a,calendar:L}},Se=v("div",{target:"e105ri6r7"})(we,";"),ze=v(ke,{target:"e105ri6r6"})("column-gap:",O(2),";display:grid;grid-template-columns:0.5fr repeat( 5, 1fr ) 0.5fr;justify-items:center;margin-bottom:",O(4),";"),Oe=v($,{target:"e105ri6r5"})({name:"sarfoe",styles:"grid-column:1/2"}),xe=v($,{target:"e105ri6r4"})({name:"1v98r3z",styles:"grid-column:7/8"}),Me=v(ve,{target:"e105ri6r3"})("font-size:",k.fontSize,";font-weight:",k.fontWeight,";grid-column:2/7;strong{font-weight:",k.fontWeightHeading,";}"),We=v("div",{target:"e105ri6r2"})("column-gap:",O(2),";display:grid;grid-template-columns:0.5fr repeat( 5, 1fr ) 0.5fr;justify-items:center;row-gap:",O(2),";"),_e=v("div",{target:"e105ri6r1"})("color:",z.theme.gray[700],";font-size:",k.fontSize,";line-height:",k.fontLineHeightBase,";"),Ae=v($,{shouldForwardProp:t=>!["column","isSelected","isToday","hasEvents"].includes(t),target:"e105ri6r0"})("grid-column:",t=>t.column,";position:relative;justify-content:center;",t=>t.disabled&&`
		pointer-events: none;
		`," &&&{border-radius:",k.radiusRound,";height:",O(7),";width:",O(7),";font-weight:400;",t=>t.isSelected&&`
				background: ${z.theme.accent};

				&,
				&:hover:not(:disabled, [aria-disabled=true]) {
					color: ${z.theme.accentInverted};
				}

				&:focus:not(:disabled),
				&:focus:not(:disabled) {
					border: ${k.borderWidthFocus} solid currentColor;
				}

				/* Highlight the selected day for high-contrast mode */
				&::after {
					content: '';
					position: absolute;
					pointer-events: none;
					inset: 0;
					border-radius: inherit;
					border: 1px solid transparent;
				}
			`," ",t=>!t.isSelected&&t.isToday&&`
			background: ${z.theme.gray[200]};
			`,";}",t=>t.hasEvents&&`
		::before {
			border: 2px solid ${t.isSelected?z.theme.accentInverted:z.theme.accent};
			border-radius: ${k.radiusRound};
			content: " ";
			left: 50%;
			position: absolute;
			transform: translate(-50%, 9px);
		}
		`,";");function Ze({currentDate:t,onChange:n,events:g=[],isInvalidDate:c,onMonthPreviewed:f,startOfWeek:r=0}){const i=De(t??new Date),{calendar:w,viewing:u,setSelected:T,setViewing:p,isSelected:B,viewPreviousMonth:E,viewNextMonth:x}=ye({selected:[C(i)],viewing:C(i),weekStartsOn:r}),[d,D]=o.useState(C(i)),[M,y]=o.useState(!1),[W,Y]=o.useState(t);return t!==W&&(Y(t),T([C(i)]),p(C(i)),D(C(i))),I(Se,{className:"components-datetime__date",role:"application","aria-label":_("Calendar"),children:[I(ze,{children:[S(Oe,{icon:N()?K:Z,variant:"tertiary","aria-label":_("View previous month"),onClick:()=>{E(),D(H(d));const l=H(u);f?.(b(j,l,-l.getTimezoneOffset()))},size:"compact"}),I(Me,{level:3,children:[S("strong",{children:b("F",u,-u.getTimezoneOffset())})," ",b("Y",u,-u.getTimezoneOffset())]}),S(xe,{icon:N()?Z:K,variant:"tertiary","aria-label":_("View next month"),onClick:()=>{x(),D(A(d,1));const l=A(u,1);f?.(b(j,l,-l.getTimezoneOffset()))},size:"compact"})]}),I(We,{onFocus:()=>y(!0),onBlur:()=>y(!1),children:[w[0][0].map(l=>S(_e,{children:b("D",l,-l.getTimezoneOffset())},l.toString())),w[0].map(l=>l.map((a,L)=>U(a,u)?S(Fe,{day:a,column:L+1,isSelected:B(a),isFocusable:F(a,d),isFocusAllowed:M,isToday:G(a,C(new Date)),isInvalid:c?c(a):!1,numEvents:g.filter(e=>G(e.date,a)).length,onClick:()=>{T([a]),D(a);const e=Ce(i,{year:a.getFullYear(),month:a.getMonth(),date:a.getDate()});n?.(te(j,e))},onKeyDown:e=>{let s;if(e.key==="ArrowLeft"&&(s=P(a,N()?1:-1)),e.key==="ArrowRight"&&(s=P(a,N()?-1:1)),e.key==="ArrowUp"&&(s=ge(a)),e.key==="ArrowDown"&&(s=he(a,1)),e.key==="PageUp"&&(s=H(a)),e.key==="PageDown"&&(s=A(a,1)),e.key==="Home"){const h=(a.getDay()-r+7)%7;s=pe(a,h)}if(e.key==="End"){const m=a.getDay(),h=(r+6-m)%7;s=P(a,h)}s&&(e.preventDefault(),D(s),U(s,u)||(p(s),f?.(b(j,s,-s.getTimezoneOffset()))))}},a.toString()):null))]})]})}function Fe({day:t,column:n,isSelected:g,isFocusable:c,isFocusAllowed:f,isToday:r,isInvalid:i,numEvents:w,onClick:u,onKeyDown:T}){const p=o.useRef();return o.useEffect(()=>{p.current&&c&&f&&p.current.focus()},[c]),S(Ae,{__next40pxDefaultSize:!0,ref:p,className:"components-datetime__date__day",disabled:i,tabIndex:c?0:-1,"aria-label":Ie(t,g,r,w),column:n,isSelected:g,isToday:r,hasEvents:w>0,onClick:u,onKeyDown:T,children:b("j",t,-t.getTimezoneOffset())})}function Ie(t,n,g,c){const{formats:f}=se(),i=[b(f.date,t,-t.getTimezoneOffset())];return n&&i.push(_("Selected")),g&&i.push(_("Today")),c>0&&i.push(X(ee("There is %d event","There are %d events",c),c)),i.join(". ")}function Je(t){const n=new Date;return n.setDate(n.getDate()+t),n}function Qe(t){return t.getDay()===0||t.getDay()===6}export{Ze as D,Je as d,Qe as i};
