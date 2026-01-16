import{r as a,f as v,j as t,F as T,c as V}from"./iframe-8EAZKkpm.js";import{f as b}from"./story-utils-ut1puEQo.js";import{D as S}from"./index-CEp3C1yT.js";import{B as x}from"./index-BfkDvmD8.js";import{M as O}from"./index-B2l1zTj2.js";import{V as i}from"./input-control-DvPzlzNl.js";import{V as C}from"./component-BXxvc5D_.js";import{H as _}from"./component-96HaOQFt.js";import{d as I}from"./index-ChLxn6tX.js";const{expect:F,userEvent:j,waitFor:P,within:W}=__STORYBOOK_MODULE_TEST__,D={title:"Components/Selection & Input/Validated Form Controls/Overview",id:"components-validated-form-controls-overview",parameters:{controls:{disable:!0}}},p={decorators:b,render:function(){const[o,r]=a.useState(""),[e,s]=a.useState("");return v(T,{children:[t(i,{label:"Text",required:!0,value:o,help:"The word 'error' will trigger an error.",onChange:r,customValidity:o?.toLowerCase()==="error"?{type:"invalid",message:'The word "error" is not allowed.'}:void 0}),t(i,{label:"Text",required:!0,value:e,help:"The word 'error' will trigger an error.",onChange:s,customValidity:e?.toLowerCase()==="error"?{type:"invalid",message:'The word "error" is not allowed.'}:void 0})]})}},m={decorators:b,render:function(){const[o,r]=a.useState(""),e=o?.toLowerCase()==="error";return v(T,{children:[t("style",{children:`
                .my-control:has(:invalid[data-validity-visible]) .my-control__help:not(.is-visible) {
                    display: none;
                }
                `}),t(i,{className:"my-control",label:"Text",required:!0,value:o,help:t("span",{className:V("my-control__help",!e&&"is-visible"),children:'The word "error" is not allowed.'}),onChange:r,customValidity:e?{type:"invalid",message:'The word "error" is not allowed.'}:void 0})]})}},d={decorators:b,render:function({...o}){const[r,e]=a.useState(""),[s,n]=a.useState(void 0),c=a.useRef(),w=a.useCallback(I(l=>{l!==""&&(n({type:"validating",message:"Validating..."}),c.current=setTimeout(()=>{l?.toString().toLowerCase()==="error"?n({type:"invalid",message:'The word "error" is not allowed.'}):n({type:"valid",message:"Validated"})},1500))},500),[]);return t(i,{...o,value:r,onChange:l=>{e(l??""),n(void 0),clearTimeout(c.current),w(l)},customValidity:s})},args:{label:"Text",help:'The word "error" will trigger an error asynchronously.',required:!0}};({...d});const h={decorators:b,args:{label:"Text",required:!0,help:'The word "error" will trigger an error.'},render:function({...o}){const[r,e]=a.useState("error");return t(T,{children:t(i,{...o,value:r,onChange:e,customValidity:r==="error"?{type:"invalid",message:'The word "error" is not allowed.'}:void 0})})}},f={args:{label:"Text",required:!0,help:'The word "error" will trigger an error.'},decorators:[],render:function({...o}){const[r,e]=a.useState("error"),s=a.useRef(null);return v(C,{spacing:4,alignment:"left",children:[t(i,{ref:s,...o,value:r,onChange:e,customValidity:r==="error"?{type:"invalid",message:'The word "error" is not allowed.'}:void 0}),t(x,{__next40pxDefaultSize:!0,variant:"secondary",onClick:()=>s.current?.reportValidity(),children:"Report validity"})]})}},g={render:function({...o}){const[r,e]=a.useState(!1),[s,n]=a.useState("");return v(T,{children:[t(x,{variant:"secondary",__next40pxDefaultSize:!0,onClick:()=>e(!0),children:"Open in modal"}),r&&t(O,{title:"Dialog title",onRequestClose:()=>e(!1),shouldCloseOnClickOutside:!1,shouldCloseOnEsc:!1,isDismissible:!1,children:t("form",{onSubmit:c=>{c.preventDefault(),e(!1)},children:v(C,{spacing:2,children:[t(i,{...o,value:s,onChange:n,customValidity:s==="error"?{type:"invalid",message:'The word "error" is not allowed.'}:void 0}),v(_,{justify:"flex-end",spacing:2,children:[t(x,{variant:"tertiary",__next40pxDefaultSize:!0,onClick:()=>e(!1),children:"Cancel"}),t(x,{variant:"primary",__next40pxDefaultSize:!0,type:"submit",children:"Save"})]})]})})})]})},args:{label:"Text",required:!0,help:'The word "error" will trigger an error.'}},y={render:function({...o}){const[r,e]=a.useState(!1),s=a.useRef(null),[n,c]=a.useState("");return t(S,{popoverProps:{placement:"bottom-start"},open:r,onToggle:w=>{if(w)e(!0);else{const l=s.current?.reportValidity();e(!l)}},renderContent:()=>t("form",{ref:s,onSubmit:w=>{w.preventDefault(),e(!1)},children:t(i,{...o,value:n,onChange:c,customValidity:n==="error"?{type:"invalid",message:'The word "error" is not allowed.'}:void 0})}),renderToggle:()=>t(x,{__next40pxDefaultSize:!0,variant:"secondary",onClick:()=>e(!r),"aria-expanded":r,children:"Open in popover"})})},args:{label:"Text",help:'The word "error" will trigger an error.',required:!0,style:{width:"200px"}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  decorators: formDecorator,
  render: function Template() {
    const [text, setText] = useState<string | undefined>('');
    const [text2, setText2] = useState<string | undefined>('');
    return <>
                <ValidatedInputControl label="Text" required value={text} help="The word 'error' will trigger an error." onChange={setText} customValidity={text?.toLowerCase() === 'error' ? {
        type: 'invalid',
        message: 'The word "error" is not allowed.'
      } : undefined} />
                <ValidatedInputControl label="Text" required value={text2} help="The word 'error' will trigger an error." onChange={setText2} customValidity={text2?.toLowerCase() === 'error' ? {
        type: 'invalid',
        message: 'The word "error" is not allowed.'
      } : undefined} />
            </>;
  }
}`,...p.parameters?.docs?.source},description:{story:`When there are multiple controls with errors, attempting to submit will
move focus to the first control with an error.`,...p.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  decorators: formDecorator,
  render: function Template() {
    const [text, setText] = useState<string | undefined>('');
    const isInvalid = text?.toLowerCase() === 'error';
    return <>
                <style>
                    {\`
                .my-control:has(:invalid[data-validity-visible]) .my-control__help:not(.is-visible) {
                    display: none;
                }
                \`}
                </style>
                <ValidatedInputControl className="my-control" label="Text" required value={text} help={<span className={clsx('my-control__help', !isInvalid && 'is-visible')}>
                            The word &quot;error&quot; is not allowed.
                        </span>} onChange={setText} customValidity={isInvalid ? {
        type: 'invalid',
        message: 'The word "error" is not allowed.'
      } : undefined} />
            </>;
  }
}`,...m.parameters?.docs?.source},description:{story:`Help text can be configured to be hidden when a custom error is reported. Whether to opt for this approach
will depend on context.`,...m.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  decorators: formDecorator,
  render: function Template({
    ...args
  }) {
    const [text, setText] = useState('');
    const [customValidity, setCustomValidity] = useState<React.ComponentProps<typeof ValidatedInputControl>['customValidity']>(undefined);
    const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const debouncedValidate = useCallback(debounce(v => {
      if (v === '') {
        return;
      }
      setCustomValidity({
        type: 'validating',
        message: 'Validating...'
      });
      timeoutRef.current = setTimeout(() => {
        if (v?.toString().toLowerCase() === 'error') {
          setCustomValidity({
            type: 'invalid',
            message: 'The word "error" is not allowed.'
          });
        } else {
          setCustomValidity({
            type: 'valid',
            message: 'Validated'
          });
        }
      }, 1500);
    }, 500), []);
    return <ValidatedInputControl {...args} value={text} onChange={newValue => {
      setText(newValue ?? '');
      setCustomValidity(undefined);
      clearTimeout(timeoutRef.current);
      debouncedValidate(newValue);
    }} customValidity={customValidity} />;
  },
  args: {
    label: 'Text',
    help: 'The word "error" will trigger an error asynchronously.',
    required: true
  }
}`,...d.parameters?.docs?.source},description:{story:`To provide feedback from server-side validation, the \`customValidity\` prop can be used
to show additional status indicators while waiting for the server response,
and after the response is received.

These indicators are intended for asynchronous validation calls that may take more than 1 second to complete.
They may be unnecessary when responses are generally quick.`,...d.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  decorators: formDecorator,
  args: {
    label: 'Text',
    required: true,
    help: 'The word "error" will trigger an error.'
  },
  render: function Template({
    ...args
  }) {
    const [text, setText] = useState<string | undefined>('error');
    return <>
                <ValidatedInputControl {...args} value={text} onChange={setText} customValidity={text === 'error' ? {
        type: 'invalid',
        message: 'The word "error" is not allowed.'
      } : undefined} />
            </>;
  }
}`,...h.parameters?.docs?.source},description:{story:`Custom validity errors are effective immediately, even when they are not yet visible
to the user. For example, in this form where the initial value is already invalid,
the error message will be shown to the user once the submit button is clicked,
even if the input has never been interacted with.`,...h.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Text',
    required: true,
    help: 'The word "error" will trigger an error.'
  },
  decorators: [],
  render: function Template({
    ...args
  }) {
    const [text, setText] = useState<string | undefined>('error');
    const ref = useRef<HTMLInputElement>(null);
    return <VStack spacing={4} alignment="left">
                <ValidatedInputControl ref={ref} {...args} value={text} onChange={setText} customValidity={text === 'error' ? {
        type: 'invalid',
        message: 'The word "error" is not allowed.'
      } : undefined} />
                <Button __next40pxDefaultSize variant="secondary" onClick={() => ref.current?.reportValidity()}>
                    Report validity
                </Button>
            </VStack>;
  }
}`,...f.parameters?.docs?.source},description:{story:'While it is recommended to rely on the built-in behavior for showing errors by\nusing a `form` element and `type="submit"` button around validated fields,\nit is also possible to show errors at arbitrary times.\nThis can be done by calling the [`reportValidity()` method](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/reportValidity)\non a ref of the field itself, or the wrapping `form` element.',...f.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Template({
    ...args
  }) {
    const [isOpen, setIsOpen] = useState(false);
    const [text, setText] = useState<string | undefined>('');
    return <>
                <Button variant="secondary" __next40pxDefaultSize onClick={() => setIsOpen(true)}>
                    Open in modal
                </Button>
                {isOpen && <Modal title="Dialog title" onRequestClose={() => setIsOpen(false)} shouldCloseOnClickOutside={false} shouldCloseOnEsc={false} isDismissible={false}>
                        <form onSubmit={event => {
          event.preventDefault();
          setIsOpen(false);
        }}>
                            <VStack spacing={2}>
                                <ValidatedInputControl {...args} value={text} onChange={setText} customValidity={text === 'error' ? {
              type: 'invalid',
              message: 'The word "error" is not allowed.'
            } : undefined} />

                                <HStack justify="flex-end" spacing={2}>
                                    <Button variant="tertiary" __next40pxDefaultSize onClick={() => setIsOpen(false)}>
                                        Cancel
                                    </Button>
                                    <Button variant="primary" __next40pxDefaultSize type="submit">
                                        Save
                                    </Button>
                                </HStack>
                            </VStack>
                        </form>
                    </Modal>}
            </>;
  },
  args: {
    label: 'Text',
    required: true,
    help: 'The word "error" will trigger an error.'
  }
}`,...g.parameters?.docs?.source},description:{story:'A `form` wrapper and `type="submit"` button can be used to force validation when\nthe user tries to commit their changes, while still allowing the modal to be closed by canceling.\nOptionally, the `shouldCloseOnClickOutside`, `isDismissible`, and `shouldCloseOnEsc` props\non `Modal` can be disabled to force users to more explicitly signal whether they are trying to\n"submit close" or "cancel close" the dialog, as well as preventing data loss on accidental closures.',...g.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Template({
    ...args
  }) {
    const [isOpen, setIsOpen] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);
    const [text, setText] = useState<string | undefined>('');
    return <Dropdown popoverProps={{
      placement: 'bottom-start'
    }} open={isOpen} onToggle={willOpen => {
      if (!willOpen) {
        const isValid = formRef.current?.reportValidity();
        setIsOpen(!isValid);
      } else {
        setIsOpen(true);
      }
    }} renderContent={() => <form ref={formRef} onSubmit={event => {
      event.preventDefault();
      setIsOpen(false);
    }}>
                            <ValidatedInputControl {...args} value={text} onChange={setText} customValidity={text === 'error' ? {
        type: 'invalid',
        message: 'The word "error" is not allowed.'
      } : undefined} />
                        </form>} renderToggle={() => {
      return <Button __next40pxDefaultSize variant="secondary" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>
                                Open in popover
                            </Button>;
    }} />;
  },
  args: {
    label: 'Text',
    help: 'The word "error" will trigger an error.',
    required: true,
    style: {
      width: '200px'
    }
  }
}`,...y.parameters?.docs?.source},description:{story:"[Form methods](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement#instance_methods) like\n`reportValidity()` can be used to validate the fields when a popover is about to be closed,\nand prevent the closing of the popover when invalid.",...y.parameters?.docs?.description}}};const A=Object.freeze(Object.defineProperty({__proto__:null,AsyncValidation:d,CustomErrorsOnSubmit:h,ShowingErrorsAtArbitraryTimes:f,ValidateInModal:g,ValidateOnPopoverClose:y,WithHelpTextReplacement:m,WithMultipleControls:p,default:D},Symbol.toStringTag,{value:"Module"}));export{A as O};
