import{a as e}from"./rolldown-runtime-BWaJ3C7D.js";import{n as t,t as n}from"./jsx-runtime-DApVmHJR.js";import{r}from"./supabase-CvpDFoxq.js";import{t as i}from"./button-CiIF0LZN.js";import{t as a}from"./input-DQj3jbax.js";import{t as o}from"./label-CEGs1D9I.js";var s=e(t(),1),c=n();function l(){let[e,t]=(0,s.useState)(``),[n,l]=(0,s.useState)(``),[u,d]=(0,s.useState)(``),[f,p]=(0,s.useState)(`email`),[m,h]=(0,s.useState)(!1),[g,_]=(0,s.useState)(``);return f===`code`?(0,c.jsxs)(`div`,{"data-auth":`1`,className:`flex min-h-svh items-center justify-center p-4`,children:[(0,c.jsx)(`style`,{children:`@supports not (color: oklch(1 0 0)){[data-auth]{display:flex;min-height:100vh;align-items:center;justify-content:center;padding:1rem;box-sizing:border-box}
[data-auth]{display:flex;min-height:100vh;align-items:center;justify-content:center;padding:1rem;background-color:#ffffff}[data-auth] *{box-sizing:border-box}[data-auth] label{display:block;font-size:.875rem;font-weight:500;line-height:1.25rem;color:#0d0d12;margin-bottom:.5rem}[data-auth] .text-destructive{color:#dc2626}
[data-auth] .flex{display:flex}
[data-auth] .inline-flex{display:inline-flex}
[data-auth] .min-h-svh{min-height:100vh}
[data-auth] .items-center{align-items:center}
[data-auth] .justify-center{justify-content:center}
[data-auth] .p-4{padding:1rem}
[data-auth] .w-full{width:100%}
[data-auth] .max-w-sm{max-width:24rem}
[data-auth] .space-y-6>*+*{margin-top:1.5rem}
[data-auth] .space-y-4>*+*{margin-top:1rem}
[data-auth] .space-y-2>*+*{margin-top:.5rem}
[data-auth] .space-y-1>*+*{margin-top:.25rem}
[data-auth] .text-center{text-align:center}
[data-auth] .text-2xl{font-size:1.5rem;line-height:2rem}
[data-auth] .text-sm{font-size:.875rem;line-height:1.25rem}
[data-auth] .text-xs{font-size:.75rem;line-height:1rem}
[data-auth] .text-base{font-size:1rem;line-height:1.5rem}
[data-auth] .font-semibold{font-weight:600}
[data-auth] .font-medium{font-weight:500}
[data-auth] .text-muted-foreground{color:#6e7380}
[data-auth] .text-foreground{color:#0d0d12}
[data-auth] .relative{position:relative}
[data-auth] .absolute{position:absolute}
[data-auth] .inset-0{top:0;right:0;bottom:0;left:0}
[data-auth] .border-t{border-top:1px solid #d0d5dd}
[data-auth] .border{border:1px solid #d0d5dd}
[data-auth] .border-input{border-color:#d0d5dd}
[data-auth] .bg-background{background-color:#fff}
[data-auth] .bg-primary{background-color:#14151f}
[data-auth] .text-primary-foreground{color:#fafbfc}
[data-auth] .rounded-md{border-radius:.375rem}
[data-auth] .h-9{height:2.25rem}
[data-auth] .h-4{height:1rem}
[data-auth] .w-4{width:1rem}
[data-auth] .px-3{padding-left:.75rem;padding-right:.75rem}
[data-auth] .px-2{padding-left:.5rem;padding-right:.5rem}
[data-auth] .py-2{padding-top:.5rem;padding-bottom:.5rem}
[data-auth] .py-1{padding-top:.25rem;padding-bottom:.25rem}
[data-auth] .mr-2{margin-right:.5rem}
[data-auth] .uppercase{text-transform:uppercase}
[data-auth] .underline{text-decoration:underline}
[data-auth] .gap-2{gap:.5rem}
[data-auth] .shadow-xs{box-shadow:0 1px 2px 0 rgba(0,0,0,.05)}
[data-auth] .whitespace-nowrap{white-space:nowrap}
[data-auth] .shrink-0{flex-shrink:0}
[data-auth] input[type='email'],[data-auth] input[type='text']{display:block;width:100%;height:2.25rem;border:1px solid #d0d5dd;border-radius:.375rem;padding:.25rem .75rem;font-size:.875rem;line-height:1.25rem;background:#fff;color:#0d0d12}
[data-auth] button{cursor:pointer;font:inherit;color:inherit}
[data-auth] form button[type='submit']{display:inline-flex;align-items:center;justify-content:center;width:100%;height:2.25rem;padding:0 1rem;border:1px solid #14151f;border-radius:.375rem;background-color:#14151f;color:#fafbfc;font-size:.875rem;font-weight:500}
[data-auth] button[type='button']{display:inline-flex;align-items:center;justify-content:center;width:100%;height:2.25rem;padding:0 1rem;border:1px solid #d0d5dd;border-radius:.375rem;background-color:#fff;color:#0d0d12;font-size:.875rem;font-weight:500}}}`}),(0,c.jsxs)(`div`,{className:`w-full max-w-sm space-y-6`,children:[(0,c.jsxs)(`div`,{className:`space-y-1 text-center`,children:[(0,c.jsx)(`h1`,{className:`text-2xl font-semibold`,children:`Check your email`}),(0,c.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`We sent a 6-digit code to `,(0,c.jsx)(`strong`,{children:e})]})]}),(0,c.jsxs)(`form`,{onSubmit:async t=>{t.preventDefault(),_(``),h(!0);let{error:i}=await r.auth.verifyOtp({email:e,token:u,type:`email`});i?(h(!1),_(`Invalid code. Please try again.`)):(n.trim()&&await r.auth.updateUser({data:{company:n.trim()}}),h(!1),window.location.href=`/`)},className:`space-y-4`,children:[(0,c.jsxs)(`div`,{className:`space-y-2`,children:[(0,c.jsx)(o,{htmlFor:`code`,children:`Verification code`}),(0,c.jsx)(a,{id:`code`,type:`text`,inputMode:`numeric`,placeholder:`123456`,maxLength:8,value:u,onChange:e=>d(e.target.value.replace(/\D/g,``)),required:!0,autoFocus:!0})]}),g&&(0,c.jsx)(`p`,{className:`text-sm text-destructive`,children:g}),(0,c.jsx)(i,{type:`submit`,className:`w-full`,disabled:m,children:m?`Verifying...`:`Continue`})]}),(0,c.jsx)(`button`,{onClick:()=>{p(`email`),d(``),_(``)},className:`w-full text-center text-sm text-muted-foreground underline`,children:`Use a different email`})]})]}):(0,c.jsxs)(`div`,{"data-auth":`1`,className:`flex min-h-svh items-center justify-center p-4`,children:[(0,c.jsx)(`style`,{children:`@supports not (color: oklch(1 0 0)){[data-auth]{display:flex;min-height:100vh;align-items:center;justify-content:center;padding:1rem;box-sizing:border-box}
[data-auth]{display:flex;min-height:100vh;align-items:center;justify-content:center;padding:1rem;background-color:#ffffff}[data-auth] *{box-sizing:border-box}[data-auth] label{display:block;font-size:.875rem;font-weight:500;line-height:1.25rem;color:#0d0d12;margin-bottom:.5rem}[data-auth] .text-destructive{color:#dc2626}
[data-auth] .flex{display:flex}
[data-auth] .inline-flex{display:inline-flex}
[data-auth] .min-h-svh{min-height:100vh}
[data-auth] .items-center{align-items:center}
[data-auth] .justify-center{justify-content:center}
[data-auth] .p-4{padding:1rem}
[data-auth] .w-full{width:100%}
[data-auth] .max-w-sm{max-width:24rem}
[data-auth] .space-y-6>*+*{margin-top:1.5rem}
[data-auth] .space-y-4>*+*{margin-top:1rem}
[data-auth] .space-y-2>*+*{margin-top:.5rem}
[data-auth] .space-y-1>*+*{margin-top:.25rem}
[data-auth] .text-center{text-align:center}
[data-auth] .text-2xl{font-size:1.5rem;line-height:2rem}
[data-auth] .text-sm{font-size:.875rem;line-height:1.25rem}
[data-auth] .text-xs{font-size:.75rem;line-height:1rem}
[data-auth] .text-base{font-size:1rem;line-height:1.5rem}
[data-auth] .font-semibold{font-weight:600}
[data-auth] .font-medium{font-weight:500}
[data-auth] .text-muted-foreground{color:#6e7380}
[data-auth] .text-foreground{color:#0d0d12}
[data-auth] .relative{position:relative}
[data-auth] .absolute{position:absolute}
[data-auth] .inset-0{top:0;right:0;bottom:0;left:0}
[data-auth] .border-t{border-top:1px solid #d0d5dd}
[data-auth] .border{border:1px solid #d0d5dd}
[data-auth] .border-input{border-color:#d0d5dd}
[data-auth] .bg-background{background-color:#fff}
[data-auth] .bg-primary{background-color:#14151f}
[data-auth] .text-primary-foreground{color:#fafbfc}
[data-auth] .rounded-md{border-radius:.375rem}
[data-auth] .h-9{height:2.25rem}
[data-auth] .h-4{height:1rem}
[data-auth] .w-4{width:1rem}
[data-auth] .px-3{padding-left:.75rem;padding-right:.75rem}
[data-auth] .px-2{padding-left:.5rem;padding-right:.5rem}
[data-auth] .py-2{padding-top:.5rem;padding-bottom:.5rem}
[data-auth] .py-1{padding-top:.25rem;padding-bottom:.25rem}
[data-auth] .mr-2{margin-right:.5rem}
[data-auth] .uppercase{text-transform:uppercase}
[data-auth] .underline{text-decoration:underline}
[data-auth] .gap-2{gap:.5rem}
[data-auth] .shadow-xs{box-shadow:0 1px 2px 0 rgba(0,0,0,.05)}
[data-auth] .whitespace-nowrap{white-space:nowrap}
[data-auth] .shrink-0{flex-shrink:0}
[data-auth] input[type='email'],[data-auth] input[type='text']{display:block;width:100%;height:2.25rem;border:1px solid #d0d5dd;border-radius:.375rem;padding:.25rem .75rem;font-size:.875rem;line-height:1.25rem;background:#fff;color:#0d0d12}
[data-auth] button{cursor:pointer;font:inherit;color:inherit}
[data-auth] form button[type='submit']{display:inline-flex;align-items:center;justify-content:center;width:100%;height:2.25rem;padding:0 1rem;border:1px solid #14151f;border-radius:.375rem;background-color:#14151f;color:#fafbfc;font-size:.875rem;font-weight:500}
[data-auth] button[type='button']{display:inline-flex;align-items:center;justify-content:center;width:100%;height:2.25rem;padding:0 1rem;border:1px solid #d0d5dd;border-radius:.375rem;background-color:#fff;color:#0d0d12;font-size:.875rem;font-weight:500}}}`}),(0,c.jsxs)(`div`,{className:`w-full max-w-sm space-y-6`,children:[(0,c.jsxs)(`div`,{className:`space-y-2 text-center`,children:[(0,c.jsx)(`h1`,{className:`text-2xl font-semibold`,children:`FreightAuditor`}),(0,c.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:`FreightAuditor audits carrier invoices against your rate agreements, flags overbilling and duplicates, and assembles a claim document for each finding.`}),(0,c.jsx)(`p`,{className:`text-center`,children:(0,c.jsx)(`span`,{className:`inline-flex rounded-md border px-3 py-1 text-xs font-medium`,children:`Free while in beta — no card, no upload limit`})})]}),(0,c.jsxs)(i,{variant:`outline`,className:`w-full`,onClick:async()=>{await r.auth.signInWithOAuth({provider:`google`,options:{redirectTo:window.location.origin+`/`}})},type:`button`,children:[(0,c.jsxs)(`svg`,{className:`mr-2 h-4 w-4`,viewBox:`0 0 24 24`,children:[(0,c.jsx)(`path`,{d:`M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z`,fill:`#4285F4`}),(0,c.jsx)(`path`,{d:`M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z`,fill:`#34A853`}),(0,c.jsx)(`path`,{d:`M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z`,fill:`#FBBC05`}),(0,c.jsx)(`path`,{d:`M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z`,fill:`#EA4335`})]}),`Continue with Google`]}),(0,c.jsxs)(`div`,{className:`relative`,children:[(0,c.jsx)(`div`,{className:`absolute inset-0 flex items-center`,children:(0,c.jsx)(`span`,{className:`w-full border-t`})}),(0,c.jsx)(`div`,{className:`relative flex justify-center text-xs uppercase`,children:(0,c.jsx)(`span`,{className:`bg-background px-2 text-muted-foreground`,children:`or`})})]}),(0,c.jsxs)(`form`,{onSubmit:async t=>{t.preventDefault(),_(``),h(!0);let{error:n}=await r.auth.signInWithOtp({email:e,options:{shouldCreateUser:!0,emailRedirectTo:window.location.origin+`/`}});h(!1),n?_(n.message||`Something went wrong. Try again.`):p(`code`)},className:`space-y-4`,children:[(0,c.jsxs)(`div`,{className:`space-y-2`,children:[(0,c.jsx)(o,{htmlFor:`email`,children:`Email`}),(0,c.jsx)(a,{id:`email`,type:`email`,value:e,onChange:e=>t(e.target.value),required:!0})]}),(0,c.jsxs)(`div`,{className:`space-y-2`,children:[(0,c.jsx)(o,{htmlFor:`company`,children:`Company`}),(0,c.jsx)(a,{id:`company`,type:`text`,value:n,onChange:e=>l(e.target.value),placeholder:`Your company name`})]}),g&&(0,c.jsx)(`p`,{className:`text-sm text-destructive`,children:g}),(0,c.jsx)(i,{type:`submit`,className:`w-full`,disabled:m,children:m?`Sending code...`:`Continue with email`})]}),(0,c.jsx)(`p`,{className:`text-center text-xs text-muted-foreground`,children:`We'll email you a 6-digit code. There is no password, so returning customers use the same form.`})]})]})}export{l as t};