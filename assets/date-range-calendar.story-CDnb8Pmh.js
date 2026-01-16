import{r as l,j as M,f as h,F as W}from"./iframe-8EAZKkpm.js";import{u as I,M as j,c as x,C as v,s as H,a as L,z as U,b as B,i as K,t as G,k as J,n as V,p as $,j as q,r as Q,h as X,d as ee,e as te,f as ne,g as ae,l as oe}from"./use-localization-props-DdPw8m0X.js";import{u as re}from"./use-controlled-value-bLr3dyfm.js";import{D as se,e as ie,r as le,T as g}from"./DayPicker-DzSH5oe2.js";import{d as b}from"./differenceInCalendarDays-CWN7L0SW.js";import"./preload-helper-Zf8nSx-t.js";import"./startOfWeek-DRB2PxhV.js";import"./toDate-qOSwr3PX.js";import"./sprintf-CXbjGC2q.js";import"./default-i18n-DPbERzeR.js";import"./startOfDay-DFv_10u4.js";function fe({selected:t,hoveredDate:e,excludeDisabled:i,min:r,max:a,disabled:s}){return l.useMemo(()=>{if(!e||!t?.from)return;let o,n;return e<t.from?(o={from:e,to:t.from},n={from:e,to:t.to??t.from}):t.to&&e>t.from&&e<t.to?(o={from:t.from,to:e},n={from:t.from,to:e}):e>t.from&&(o={from:t.to??t.from,to:e},n={from:t.from,to:e}),r!==void 0&&r>0&&n&&b(n.to,n.from)<r&&(o={from:e,to:e}),a!==void 0&&a>0&&n&&b(n.to,n.from)>a&&(o={from:e,to:e}),i&&s&&n&&le(n,s)&&(o={from:e,to:e}),o},[t,e,i,r,a,s])}const C=({defaultSelected:t,selected:e,onSelect:i,numberOfMonths:r=1,excludeDisabled:a,min:s,max:o,disabled:n,locale:Z=ie,timeZone:F,...O})=>{const R=I({locale:Z,timeZone:F,mode:"range"}),Y=l.useCallback((D,A,E,_)=>{i?.(D??void 0,A,E,_)},[i]),[w,P]=re({defaultValue:t,value:e,onChange:Y}),[N,p]=l.useState(void 0),c=fe({selected:w,hoveredDate:N,excludeDisabled:a,min:s,max:o,disabled:n}),z=l.useMemo(()=>({preview:c,preview_start:c?.from,preview_end:c?.to}),[c]);return M(se,{...v,...R,...O,mode:"range",numberOfMonths:x(r),disabled:n,excludeDisabled:a,min:s,max:o,selected:w??void 0,onSelect:P,onDayMouseEnter:D=>p(D),onDayMouseLeave:()=>p(void 0),modifiers:z,modifiersClassNames:j})},{fn:S}=__STORYBOOK_MODULE_TEST__,Me={title:"Components/Selection & Input/Time & Date/DateRangeCalendar",component:C,tags:["status-private"],argTypes:{locale:{options:["English (US)","French","Spanish","German","Italian","Hebrew","Russian","Japanese","Portuguese (Brazil)","Dutch","Korean","Turkish","Indonesian","Chinese (Simplified)","Chinese (Traditional)","Arabic","Swedish"],mapping:{"English (US)":oe,French:ae,Spanish:ne,German:te,Italian:ee,Hebrew:X,Russian:Q,Japanese:q,"Portuguese (Brazil)":$,Dutch:V,Korean:J,Turkish:G,Indonesian:K,"Chinese (Simplified)":B,"Chinese (Traditional)":U,Arabic:L,Swedish:H},control:"select"},timeZone:{options:["Pacific/Honolulu","America/New_York","Europe/London","Asia/Tokyo","Pacific/Auckland"],control:"select"},labels:{control:!1},defaultSelected:{control:!1},selected:{control:!1},onSelect:{control:!1},defaultMonth:{control:"date"},month:{control:"date"},onMonthChange:{control:!1},endMonth:{control:"date"},startMonth:{control:"date"}},args:{onMonthChange:S(),onSelect:S()}},m={},u={args:{disabled:[new Date(new Date().setDate(new Date().getDate()+1)),{after:new Date(new Date().getFullYear()+1,1,1)},{before:new Date(new Date().getFullYear()-1,11,1)},{after:new Date(new Date().getFullYear(),7,11),before:new Date(new Date().getFullYear(),7,15)},{from:new Date(new Date().getFullYear(),9,21),to:new Date(new Date().getFullYear(),9,26)},{dayOfWeek:3},function(e){return[2,3,5,7,11,13,17,19,23,29,31].includes(e.getDate())}]}},T=new Date().getMonth()===11?0:new Date().getMonth()+1,k=new Date().getMonth()===11?new Date().getFullYear()+1:new Date().getFullYear(),y=new Date(k,T,1),ce=new Date(k,T,4),d={args:{defaultSelected:{from:y,to:ce},defaultMonth:y}},f={render:function(e){const[i,r]=l.useState(null);return l.useEffect(()=>{r({from:new g(new Date().setDate(new Date().getDate()+7),e.timeZone),to:new g(new Date().setDate(new Date().getDate()+14),e.timeZone)})},[e.timeZone]),h(W,{children:[M(C,{...e,selected:i,onSelect:(a,...s)=>{r(!a||a.from===void 0&&a.to===void 0?null:a),e.onSelect?.(a,...s)},disabled:[{before:new g(new Date,e.timeZone)}]}),h("p",{children:["Calendar set to ",e.timeZone??"current"," timezone, disabling selection for all dates before today, and starting with a default date range of 1 week from today to 2 weeks from today."]})]})},args:{timeZone:"Pacific/Auckland"},argTypes:{disabled:{control:!1}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: [
    // Disable tomorrow (single date)
    new Date(new Date().setDate(new Date().getDate() + 1)),
    // Disable all dates after Feb 1st of next year
    {
      after: new Date(new Date().getFullYear() + 1, 1, 1)
    },
    // Disable all dates before Dec 1st of last year
    {
      before: new Date(new Date().getFullYear() - 1, 11, 1)
    },
    // Disable all dates between 12th and 14th of August of this year
    {
      after: new Date(new Date().getFullYear(), 7, 11),
      before: new Date(new Date().getFullYear(), 7, 15)
    },
    // Disable all dates between 21st and 26th of October of this year
    {
      from: new Date(new Date().getFullYear(), 9, 21),
      to: new Date(new Date().getFullYear(), 9, 26)
    },
    // Disable all Wednesdays
    {
      dayOfWeek: 3
    },
    // Disable all prime day numbers
    function isPrimeDate(date: Date) {
      return [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31].includes(date.getDate());
    }]
  }
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    defaultSelected: {
      from: firstDayOfNextMonth,
      to: fourthDayOfNextMonth
    },
    defaultMonth: firstDayOfNextMonth
  }
}`,...d.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function DateCalendarWithTimeZone(args) {
    const [range, setRange] = useState<typeof args.selected | null>(null);
    useEffect(() => {
      setRange(
      // Select from one week from today to two weeks from today
      // every time the timezone changes.
      {
        from: new TZDate(new Date().setDate(new Date().getDate() + 7), args.timeZone),
        to: new TZDate(new Date().setDate(new Date().getDate() + 14), args.timeZone)
      });
    }, [args.timeZone]);
    return <>
                <DateRangeCalendar {...args} selected={range} onSelect={(selectedDate, ...rest) => {
        setRange(
        // Set controlled state to null if there's no selection
        !selectedDate || selectedDate.from === undefined && selectedDate.to === undefined ? null : selectedDate);
        args.onSelect?.(selectedDate, ...rest);
      }} disabled={[{
        // Disable any date before today
        before: new TZDate(new Date(), args.timeZone)
      }]} />
                <p>
                    Calendar set to {args.timeZone ?? 'current'} timezone,
                    disabling selection for all dates before today, and starting
                    with a default date range of 1 week from today to 2 weeks
                    from today.
                </p>
            </>;
  },
  args: {
    timeZone: 'Pacific/Auckland'
  },
  argTypes: {
    disabled: {
      control: false
    }
  }
}`,...f.parameters?.docs?.source},description:{story:"When working with time zones, use the `TZDate` object exported by this package instead of the native `Date` object.",...f.parameters?.docs?.description}}};export{m as Default,u as DisabledDates,d as WithSelectedRangeAndMonth,f as WithTimeZone,Me as default};
