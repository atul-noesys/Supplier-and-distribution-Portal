import{o as ce,c as G,a as C,b as Co,g as So,d as _o,e as F,f as Y,h as To,i as v,u as ye,j as m,t as $,k as Nr,l as Lt,r as Hr,m as at,n as Z,p as f,s as P,q as fe,v as Oe,w as Ne,x as Fr,y as Mo,z as Io,A as Po,B as st,P as Xr,S as W,T as lt,C as Ao,D as tt,E as oe,F as Ie,G as Je,H as ge,I as qt,J as Eo,K as mt,L as Ee,M as Do,N as Ro,O as zo,Q as Qe,R as qr,U as Lo,V as Bo,W as Oo,X as No,Y as Ur,Z as Ho,_ as se,$ as vt,a0 as Re,a1 as Ut,a2 as xe,a3 as Fo,a4 as bt,a5 as Fe,a6 as Xo,a7 as qo,a8 as Bt,a9 as Uo,aa as jo,ab as Wo,ac as Ko,ad as Vo,ae as Yo,af as Go,ag as jt}from"./RVI7YCPX.DjGIXr0L.js";import{bS as Zo,bT as Wt}from"./init-Co4dhKfe-CyrdepFr.Bsf1UHh-.js";import{c as Te}from"./pdf.Cryo77-C.js";import"./icons.DQkRIt_D.js";import"./draw.BlDLbm-c.js";import"./charts.SqwbFiAJ.js";var Jo="plugin-container",Kt="plugin-title-container";function Qo(t){return t!==null&&(typeof t=="object"||typeof t=="function")}const et=(t,e)=>t===e||t.length===e.length&&t.every((r,o)=>r===e[o]),Vt=t=>typeof t=="function"&&!t.length?t():t,Yt=t=>Array.isArray(t)?t:t?[t]:[];function Gt(t,...e){return typeof t=="function"?t(...e):t}const en=ce;function ze(t,e,r,o){return t.addEventListener(e,r,o),en(t.removeEventListener.bind(t,e,r,o))}function Zt(t,e,r,o){const i=()=>{Yt(Vt(t)).forEach(n=>{n&&Yt(Vt(e)).forEach(d=>ze(n,d,r,o))})};typeof t=="function"?G(i):C(i)}function Ot(t,e=So()){let r=0,o,i;return()=>(r++,ce(()=>{r--,queueMicrotask(()=>{!r&&i&&(i(),i=o=void 0)})}),i||Co(n=>o=t(i=n),e),o)}function Jt(t,e){for(let r=t.length-1;r>=0;r--){const o=e.slice(0,r+1);if(!et(t[r],o))return!1}return!0}const jr=Ot(()=>{const[t,e]=F(null);return ze(window,"keydown",r=>{e(r),setTimeout(()=>e(null))}),t}),Wr=Ot(()=>{const[t,e]=F([]),r=()=>e([]),o=jr();return ze(window,"keydown",i=>{if(i.repeat||typeof i.key!="string")return;const n=i.key.toUpperCase(),d=t();if(d.includes(n))return;const a=[...d,n];d.length===0&&n!=="ALT"&&n!=="CONTROL"&&n!=="META"&&n!=="SHIFT"&&(i.shiftKey&&a.unshift("SHIFT"),i.altKey&&a.unshift("ALT"),i.ctrlKey&&a.unshift("CONTROL"),i.metaKey&&a.unshift("META")),e(a)}),ze(window,"keyup",i=>{if(typeof i.key!="string")return;const n=i.key.toUpperCase();e(d=>d.filter(a=>a!==n))}),ze(window,"blur",r),ze(window,"contextmenu",i=>{i.defaultPrevented||r()}),t[0]=t,t[1]={event:o},t[Symbol.iterator]=function*(){yield t[0],yield t[1]},t}),tn=Ot(()=>{const t=Wr();return Y(e=>t().length===0?[]:[...e,t()],[])});function rn(t,e,r={}){if(!t.length)return;t=t.map(l=>l.toUpperCase());const{preventDefault:o=!0}=r,i=jr(),n=tn();let d=!1;const a=l=>{if(!l.length)return d=!1;if(d)return;const s=i();l.length<t.length?Jt(l,t.slice(0,l.length))?o&&s&&s.preventDefault():d=!0:(d=!0,Jt(l,t)&&(o&&s&&s.preventDefault(),e(s)))},u=l=>{const s=l.at(-1);if(!s)return;const c=i();if(o&&s.length<t.length){et(s,t.slice(0,t.length-1))&&c&&c.preventDefault();return}if(et(s,t)){const g=l.at(-2);(!g||et(g,t.slice(0,t.length-1)))&&(o&&c&&c.preventDefault(),e(c))}};G(_o(n,r.requireReset?a:u))}var on=$("<span style=display:contents>"),Kr=Nr(void 0),nn=t=>{const[e,r]=F(t.theme);G(()=>{r(t.theme)});const[o,i]=F();return G(()=>{const n=o();n&&To(n.ownerDocument)}),v(Kr.Provider,{value:{theme:e,setTheme:r},get children(){var n=on();return ye(i,n),m(n,()=>t.children),n}})};function an(){const t=Lt(Kr);if(!t)throw new Error("createTheme must be used within a ThemeContextProvider");return t}let sn={data:""},ln=t=>{if(typeof window=="object"){let e=(t?t.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return e.nonce=window.__nonce__,e.parentNode||(t||document.head).appendChild(e),e.firstChild}return t||sn},cn=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,dn=/\/\*[^]*?\*\/|  +/g,Qt=/\n+/g,Me=(t,e)=>{let r="",o="",i="";for(let n in t){let d=t[n];n[0]=="@"?n[1]=="i"?r=n+" "+d+";":o+=n[1]=="f"?Me(d,n):n+"{"+Me(d,n[1]=="k"?"":e)+"}":typeof d=="object"?o+=Me(d,e?e.replace(/([^,])+/g,a=>n.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,u=>/&/.test(u)?u.replace(/&/g,a):a?a+" "+u:u)):n):d!=null&&(n=/^--/.test(n)?n:n.replace(/[A-Z]/g,"-$&").toLowerCase(),i+=Me.p?Me.p(n,d):n+":"+d+";")}return r+(e&&i?e+"{"+i+"}":i)+o},we={},Vr=t=>{if(typeof t=="object"){let e="";for(let r in t)e+=r+Vr(t[r]);return e}return t},un=(t,e,r,o,i)=>{let n=Vr(t),d=we[n]||(we[n]=(u=>{let l=0,s=11;for(;l<u.length;)s=101*s+u.charCodeAt(l++)>>>0;return"go"+s})(n));if(!we[d]){let u=n!==t?t:(l=>{let s,c,g=[{}];for(;s=cn.exec(l.replace(dn,""));)s[4]?g.shift():s[3]?(c=s[3].replace(Qt," ").trim(),g.unshift(g[0][c]=g[0][c]||{})):g[0][s[1]]=s[2].replace(Qt," ").trim();return g[0]})(t);we[d]=Me(i?{["@keyframes "+d]:u}:u,r?"":"."+d)}let a=r&&we.g?we.g:null;return r&&(we.g=we[d]),((u,l,s,c)=>{c?l.data=l.data.replace(c,u):l.data.indexOf(u)===-1&&(l.data=s?u+l.data:l.data+u)})(we[d],e,o,a),d},pn=(t,e,r)=>t.reduce((o,i,n)=>{let d=e[n];if(d&&d.call){let a=d(r),u=a&&a.props&&a.props.className||/^go/.test(a)&&a;d=u?"."+u:a&&typeof a=="object"?a.props?"":Me(a,""):a===!1?"":a}return o+i+(d??"")},"");function ct(t){let e=this||{},r=t.call?t(e.p):t;return un(r.unshift?r.raw?pn(r,[].slice.call(arguments,1),e.p):r.reduce((o,i)=>Object.assign(o,i&&i.call?i(e.p):i),{}):r,ln(e.target),e.g,e.o,e.k)}ct.bind({g:1});let qe=ct.bind({k:1});var z=ct,er=t=>{const e=Hr(t),r=(a,u)=>t==="light"?a:u,o=a=>{const u=a==="danger"?"error":a==="primary"||a==="secondary"?"neutral":a,l=e.color.status[u],s=l.text,c=l.text,g=l.solidFill,h=l.border,p=l.solidFill,y=l.onFill,x=l.border;return{ghost:z`
        background: transparent;
        color: ${s};
        border-color: transparent;
        &:hover {
          background: ${e.color.state.hover};
          color: ${c};
        }
        &:active {
          background: ${e.color.state.pressed};
          color: ${c};
        }
      `,outline:z`
        background: transparent;
        color: ${s};
        border-color: ${s};
        &:hover {
          background: ${e.color.state.hover};
          color: ${c};
          border-color: ${c};
        }
        &:active {
          background: ${e.color.state.pressed};
          color: ${c};
          border-color: ${c};
        }
      `,solid:z`
        background: ${g};
        color: ${y};
        border-color: ${x};
        &:hover {
          background: ${h};
          border-color: ${h};
          box-shadow: ${e.shadow.xs};
        }
        &:active {
          background: ${p};
          border-color: ${p};
          box-shadow: ${e.shadow.sm};
        }
      `}},i={primary:o("primary"),secondary:o("secondary"),info:o("info"),warning:o("warning"),danger:o("danger"),success:o("success")},n=320,d=a=>{const u=a==="red"?"error":a==="yellow"?"warning":a==="green"?"success":a==="blue"||a==="cyan"||a==="teal"?"info":"neutral";return e.color.status[u].solidFill};return{logo:z`
      cursor: pointer;
      display: flex;
      flex-direction: column;
      background-color: transparent;
      border: none;
      width: 48px;
      height: 48px;
      font-family: ${e.font.body};
      gap: ${e.gap.tight};
      padding: 0;
      &:hover {
        opacity: 0.7;
      }
    `,selectWrapper:z`
      width: 100%;
      max-width: ${n}px;
      display: flex;
      flex-direction: column;
      gap: ${e.gap.tight};
    `,selectContainer:z`
      width: 100%;
      &::selection,
      & *::selection {
        background: ${e.color.state.selectionFill};
        color: ${e.color.state.selectionText};
      }
    `,selectLabel:z`
      font: ${e.type.labelSm.weight} ${e.type.labelSm.size} /
        ${e.type.labelSm.lineHeight} ${e.font.body};
      letter-spacing: ${e.type.labelSm.tracking};
      color: ${e.color.text.primary};
      text-align: left;
    `,selectDescription:z`
      font: ${e.type.bodyXs.weight} ${e.type.bodyXs.size} /
        ${e.type.bodyXs.lineHeight} ${e.font.body};
      color: ${e.color.text.secondary};
      margin: 0;
      text-align: left;
    `,select:z`
      /* The platform chevron is drawn in the OS accent, which reads as foreign
         next to the rest of the panel — draw our own from currentColor instead
         so it follows the theme. */
      appearance: none;
      -webkit-appearance: none;
      width: 100%;
      box-sizing: border-box;
      padding: ${e.padding.controlBlock} 28px
        ${e.padding.controlBlock} ${e.padding.controlInline};
      border-radius: ${e.radius.control};
      background-color: ${e.color.surface.elevated};
      background-image:
        linear-gradient(45deg, transparent 50%, currentColor 50%),
        linear-gradient(135deg, currentColor 50%, transparent 50%);
      background-position:
        right 14px center,
        right 9px center;
      background-size:
        5px 5px,
        5px 5px;
      background-repeat: no-repeat;
      color: ${e.color.text.primary};
      border: 1px solid ${e.color.border.control};
      font: ${e.type.bodySm.weight} ${e.type.bodySm.size} /
        ${e.type.bodySm.lineHeight} ${e.font.body};
      transition:
        border-color 0.15s ease,
        background-color 0.15s ease;
      cursor: pointer;

      &:hover {
        border-color: ${e.color.border.focus};
      }

      &:focus-visible {
        outline: 2px solid ${e.color.border.focus};
        outline-offset: 2px;
      }
      /* The custom chevron is decorative; let the platform draw its own when
         the user forces system colours. */
      @media (forced-colors: active) {
        appearance: auto;
        background-image: none;
      }
      @media (prefers-reduced-motion: reduce) {
        transition: none;
      }
    `,inputWrapper:z`
      width: 100%;
      max-width: ${n}px;
      display: flex;
      flex-direction: column;
      gap: ${e.gap.tight};
    `,inputContainer:z`
      width: 100%;
      &::selection,
      & *::selection {
        background: ${e.color.state.selectionFill};
        color: ${e.color.state.selectionText};
      }
    `,inputLabel:z`
      font: ${e.type.labelSm.weight} ${e.type.labelSm.size} /
        ${e.type.labelSm.lineHeight} ${e.font.body};
      letter-spacing: ${e.type.labelSm.tracking};
      color: ${e.color.text.primary};
      text-align: left;
    `,inputDescription:z`
      font: ${e.type.bodyXs.weight} ${e.type.bodyXs.size} /
        ${e.type.bodyXs.lineHeight} ${e.font.body};
      color: ${e.color.text.secondary};
      margin: 0;
      text-align: left;
    `,input:z`
      appearance: none;
      box-sizing: border-box;
      width: 100%;
      padding: ${e.padding.controlBlock}
        ${e.padding.controlInline};
      border-radius: ${e.radius.control};
      background-color: ${e.color.surface.elevated};
      color: ${e.color.text.primary};
      border: 1px solid ${e.color.border.control};
      font: ${e.type.bodySm.weight} ${e.type.bodySm.size} /
        ${e.type.bodySm.lineHeight} ${e.font.body};
      transition: all 0.15s ease;

      &::placeholder {
        color: ${e.color.text.secondary};
      }

      &:hover {
        border-color: ${e.color.border.focus};
      }

      &:focus {
        outline: 2px solid ${e.color.border.focus};
        outline-offset: 2px;
      }
    `,checkboxWrapper:z`
      display: flex;
      align-items: flex-start;
      gap: ${e.gap.control};
      cursor: pointer;
      user-select: none;
      padding: ${e.padding.controlBlock}
        ${e.padding.controlInline};
      border-radius: ${e.radius.control};
      transition: background-color 0.15s ease;

      &:hover {
        background-color: ${e.color.state.hover};
      }
    `,checkboxContainer:z`
      width: 100%;
      &::selection,
      & *::selection {
        background: ${e.color.state.selectionFill};
        color: ${e.color.state.selectionText};
      }
    `,checkboxLabelContainer:z`
      display: flex;
      flex-direction: column;
      gap: ${e.gap.tight};
      flex: 1;
    `,checkbox:z`
      appearance: none;
      width: ${e.space[4]};
      height: ${e.space[4]};
      border: 2px solid ${e.color.border.control};
      border-radius: ${e.radius.control};
      background-color: ${e.color.surface.elevated};
      display: grid;
      place-items: center;
      transition: all 0.15s ease;
      flex-shrink: 0;
      margin-top: ${e.space[1]};

      &:hover {
        border-color: ${e.color.border.focus};
      }

      &:focus-visible {
        outline: 2px solid ${e.color.border.focus};
        outline-offset: 2px;
      }

      &:checked {
        background-color: ${e.color.state.selectionFill};
        border-color: ${e.color.state.selectionFill};
      }

      &:checked::after {
        content: '';
        width: ${e.space[1]};
        height: ${e.space[2]};
        border: solid ${e.color.state.selectionText};
        border-width: 0 2px 2px 0;
        transform: rotate(45deg);
        margin-top: -3px;
      }
    `,checkboxLabel:z`
      color: ${e.color.text.primary};
      font: ${e.type.labelSm.weight} ${e.type.labelSm.size} /
        ${e.type.labelSm.lineHeight} ${e.font.body};
      letter-spacing: ${e.type.labelSm.tracking};
      text-align: left;
    `,checkboxDescription:z`
      color: ${e.color.text.secondary};
      font: ${e.type.bodyXs.weight} ${e.type.bodyXs.size} /
        ${e.type.bodyXs.lineHeight} ${e.font.body};
      text-align: left;
    `,button:{base:z`
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-family: ${e.font.body};
        font-size: ${e.type.bodyXs.size};
        line-height: ${e.type.bodyXs.lineHeight};
        font-weight: ${e.type.labelSm.weight};
        border-radius: ${e.radius.control};
        padding: ${e.padding.controlBlock}
          ${e.padding.controlInline};
        cursor: pointer;
        transition:
          background 0.15s,
          color 0.15s,
          border 0.15s,
          box-shadow 0.15s;
        &:focus-visible {
          outline: 2px solid ${e.color.border.focus};
          outline-offset: 2px;
        }
        border-width: 1px;
        border-style: solid;
        &:disabled {
          cursor: not-allowed;
          opacity: 0.6;
        }
      `,variant(a,u,l){const s=i[a];return l?s.ghost:u?s.outline:s.solid}},tag:{dot:a=>z`
        width: ${e.space[1]};
        height: ${e.space[1]};
        border-radius: 9999px;
        background-color: ${d(a)};
      `,base:z`
        display: flex;
        gap: ${e.gap.tight};
        box-sizing: border-box;
        background: ${e.color.surface.subtle};
        color: ${e.color.text.primary};
        border-radius: ${e.radius.control};
        font-size: ${e.type.bodyXs.size};
        line-height: ${e.type.bodyXs.lineHeight};
        font-family: ${e.font.body};
        padding: ${e.padding.controlBlock}
          ${e.padding.controlInline};
        align-items: center;
        font-weight: ${e.type.labelSm.weight};
        border: 1px solid ${e.color.border.control};
        user-select: none;
        position: relative;
        &::selection,
        & *::selection {
          background: ${e.color.state.selectionFill};
          color: ${e.color.state.selectionText};
        }
        &:focus-visible {
          outline-offset: 2px;
          outline: 2px solid ${e.color.border.focus};
        }
      `,label:z`
        font-size: ${e.type.bodyXs.size};
        line-height: ${e.type.bodyXs.lineHeight};
        font-family: ${e.font.body};
        letter-spacing: ${e.type.labelSm.tracking};
      `,count:z`
        font-size: ${e.type.bodyXs.size};
        padding: 0 ${e.space[1]};
        display: flex;
        align-items: center;
        justify-content: center;
        color: ${e.color.text.secondary};
        background-color: ${e.color.state.hover};
        border-radius: ${e.radius.control};
        line-height: ${e.type.bodyXs.lineHeight};
        font-family: ${e.font.body};
        font-variant-numeric: tabular-nums;
        min-height: ${e.space[4]};
      `},tree:{info:z`
        color: ${e.color.text.secondary};
        font-size: ${e.type.bodyXs.size};
        margin-right: ${e.space[1]};
      `,actionButton:z`
        background-color: transparent;
        color: ${e.color.text.secondary};
        border: none;
        display: inline-flex;
        padding: 0;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        width: ${e.space[3]};
        height: ${e.space[3]};
        position: relative;
        z-index: 1;

        &:hover svg {
          color: ${e.color.text.primary};
        }

        &:focus-visible {
          border-radius: ${e.radius.control};
          outline: 2px solid ${e.color.border.focus};
          outline-offset: 2px;
        }
      `,actionSuccess:z`
        color: ${e.color.status.success.text};
      `,actionError:z`
        color: ${e.color.status.error.text};
      `,expanderContainer:z`
        position: relative;
      `,expander:z`
        position: absolute;
        cursor: pointer;
        left: -16px;
        top: 3px;
        & path {
          stroke: ${e.color.text.link};
        }
        & svg {
          width: ${e.space[3]};
          height: ${e.space[3]};
        }

        display: inline-flex;
        align-items: center;
        transition: all 0.1s ease;
        &:focus-visible {
          border-radius: ${e.radius.control};
          outline: 2px solid ${e.color.border.focus};
          outline-offset: 2px;
        }
      `,expandedLine:a=>z`
        display: block;
        padding-left: ${e.space[3]};
        margin-left: -${e.space[3]};
        ${a?`border-left: 1px solid ${e.color.border.decorative};`:""}
      `,collapsible:z`
        cursor: pointer;
        transition: all 0.2s ease;
        &:hover {
          background-color: ${e.color.state.hover};
          border-radius: ${e.radius.control};
          padding: 0 ${e.space[1]};
        }
      `,actions:z`
        display: inline-flex;
        margin-left: ${e.space[2]};
        gap: ${e.gap.control};
        align-items: center;
        & svg {
          height: 12px;
          width: 12px;
        }
      `,valueCollapsed:z`
        color: ${e.color.text.secondary};
      `,valueFunction:z`
        color: ${e.color.syntax.keyword};
      `,valueString:z`
        color: ${e.color.syntax.string};
      `,valueNumber:z`
        color: ${e.color.syntax.number};
      `,valueBoolean:z`
        color: ${e.color.syntax.keyword};
      `,valueNull:z`
        color: ${e.color.syntax.comment};
        font-style: italic;
      `,valueKey:z`
        color: ${e.color.syntax.property};
      `,valueBraces:z`
        color: ${e.color.syntax.punctuation};
      `,valueContainer:a=>z`
        display: block;
        font-family: ${e.font.mono};
        &::selection,
        & *::selection {
          background: ${e.color.state.selectionFill};
          color: ${e.color.state.selectionText};
        }
        & [data-tsd-syntax]::selection {
          background: ${e.color.syntax.selectionFill};
          color: ${e.color.syntax.selectionText};
        }
        margin-left: ${a?"0":e.space[4]};

        &:not(:hover) .actions {
          display: none;
        }

        &:hover .actions {
          display: inline-flex;
        }
      `},header:{row:z`
        display: flex;
        justify-content: space-between;
        align-items: center;
        &::selection,
        & *::selection {
          background: ${e.color.state.selectionFill};
          color: ${e.color.state.selectionText};
        }
        padding: ${e.space[2]} ${e.space[3]};
        gap: ${e.gap.control};
        background: ${e.color.surface.elevated};
        color: ${e.color.text.primary};
        border-bottom: ${e.color.border.decorative} 1px solid;
        align-items: center;
      `,logoAndToggleContainer:z`
        display: flex;
        gap: ${e.gap.section};
        align-items: center;
        & > button {
          padding: 0;
          background: transparent;
          border: none;
          display: flex;
          gap: ${e.gap.tight};
          flex-direction: column;
        }
      `,logo:z`
        cursor: pointer;
        display: flex;
        flex-direction: column;
        background-color: transparent;
        border: none;
        gap: ${e.gap.tight};
        padding: 0;
        &:hover {
          opacity: 0.7;
        }
        &:focus-visible {
          outline-offset: 2px;
          border-radius: ${e.radius.control};
          outline: 2px solid ${e.color.border.focus};
        }
      `,tanstackLogo:z`
        font-size: ${e.type.headingPane.size};
        line-height: ${e.type.headingPane.lineHeight};
        font-family: ${e.font.display};
        font-weight: ${e.type.headingPane.weight};
        white-space: nowrap;
        color: ${e.color.text.primary};
      `,flavorLogo:(a,u)=>z`
        font-weight: ${e.type.labelSm.weight};
        font-size: ${e.type.labelSm.size};
        line-height: ${e.type.labelSm.lineHeight};
        font-family: ${e.font.body};
        letter-spacing: ${e.type.labelSm.tracking};
        color: ${r(a,u)};
        white-space: nowrap;
      `},section:{main:z`
        margin-bottom: ${e.space[4]};
        padding: ${e.space[4]};
        background-color: ${e.color.surface.subtle};
        border: 1px solid ${e.color.border.decorative};
        border-radius: ${e.radius.overlay};
        box-shadow: ${e.shadow.xs};
        &::selection,
        & *::selection {
          background: ${e.color.state.selectionFill};
          color: ${e.color.state.selectionText};
        }
      `,title:z`
        font-size: ${e.type.headingPane.size};
        line-height: ${e.type.headingPane.lineHeight};
        font-weight: ${e.type.headingPane.weight};
        color: ${e.color.text.primary};
        font-family: ${e.font.display};
        margin: 0 0 ${e.space[3]} 0;
        padding-bottom: ${e.space[2]};
        border-bottom: 1px solid ${e.color.border.decorative};
        display: flex;
        align-items: center;
        gap: ${e.gap.control};
        text-align: left;
      `,icon:z`
        height: 18px;
        width: 18px;
        & > svg {
          height: 100%;
          width: 100%;
        }
        color: ${e.color.text.secondary};
      `,description:z`
        color: ${e.color.text.secondary};
        font: ${e.type.bodyXs.weight} ${e.type.bodyXs.size} /
          ${e.type.bodyXs.lineHeight} ${e.font.body};
        margin: 0 0 ${e.space[4]} 0;
        text-align: left;
      `},mainPanel:{panel:a=>z`
        /* space[4] keeps the panel's own gutter equal to the workbench gutter,
           so a destination's content lines up with the tab strip above it. */
        padding: ${a?e.space[4]:0};
        background: ${e.color.surface.workspace};
        color: ${e.color.text.primary};
        overflow-y: auto;
        /* Keep a scroll gesture inside the devtools instead of chaining it on
           to the host page once this panel hits its end. */
        overscroll-behavior: contain;
        scrollbar-width: thin;
        scrollbar-color: ${e.color.border.control} transparent;
        &::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        &::-webkit-scrollbar-track {
          background: transparent;
        }
        &::-webkit-scrollbar-thumb {
          background-color: ${e.color.border.control};
          border-radius: 999px;
          border: 2px solid transparent;
          background-clip: padding-box;
        }
        &::-webkit-scrollbar-thumb:hover {
          background-color: ${e.color.text.muted};
        }
        &::-webkit-scrollbar-corner {
          background: transparent;
        }
        height: 100%;
        &::selection,
        & *::selection {
          background: ${e.color.state.selectionFill};
          color: ${e.color.state.selectionText};
        }
      `}}};function Ce(){const{theme:t}=an(),[e,r]=F(er(t()));return G(()=>{r(er(t()))}),e}var gn=$("<div><label><input data-tsd-control type=checkbox><div>"),tr=$("<span>");function Xe(t){const e=Ce(),[r,o]=F(t.checked||!1),i=`${at()}-description`,n=d=>{const a=d.target.checked;o(a),t.onChange?.(a)};return(()=>{var d=gn(),a=d.firstChild,u=a.firstChild,l=u.nextSibling;return u.$$input=n,m(l,(()=>{var s=Z(()=>!!t.label);return()=>s()&&(()=>{var c=tr();return m(c,()=>t.label),C(()=>f(c,e().checkboxLabel)),c})()})(),null),m(l,(()=>{var s=Z(()=>!!t.description);return()=>s()&&(()=>{var c=tr();return P(c,"id",i),m(c,()=>t.description),C(()=>f(c,e().checkboxDescription)),c})()})(),null),C(s=>{var c=e().checkboxContainer,g=e().checkboxWrapper,h=r()?"true":void 0,p=t.description?i:void 0,y=e().checkbox,x=e().checkboxLabelContainer;return c!==s.e&&f(d,s.e=c),g!==s.t&&f(a,s.t=g),h!==s.a&&P(u,"data-tsd-selected",s.a=h),p!==s.o&&P(u,"aria-describedby",s.o=p),y!==s.i&&f(u,s.i=y),x!==s.n&&f(l,s.n=x),s},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),C(()=>u.checked=t.checked??r()),d})()}fe(["input"]);var hn=$("<div><div><input data-tsd-control>"),fn=$("<label>"),mn=$("<p>");function Yr(t){const e=Ce(),[r,o]=F(t.value||""),i=at(),n=`${i}-description`,d=a=>{const u=a.target.value;o(l=>l!==u?u:l),t.onChange?.(u)};return(()=>{var a=hn(),u=a.firstChild,l=u.firstChild;return m(u,(()=>{var s=Z(()=>!!t.label);return()=>s()&&(()=>{var c=fn();return P(c,"for",i),m(c,()=>t.label),C(()=>f(c,e().inputLabel)),c})()})(),l),m(u,(()=>{var s=Z(()=>!!t.description);return()=>s()&&(()=>{var c=mn();return P(c,"id",n),m(c,()=>t.description),C(()=>f(c,e().inputDescription)),c})()})(),l),l.$$input=d,P(l,"id",i),C(s=>{var c=e().inputContainer,g=e().inputWrapper,h=t.description?n:void 0,p=t.type||"text",y=e().input,x=t.placeholder;return c!==s.e&&f(a,s.e=c),g!==s.t&&f(u,s.t=g),h!==s.a&&P(l,"aria-describedby",s.a=h),p!==s.o&&P(l,"type",s.o=p),y!==s.i&&f(l,s.i=y),x!==s.n&&P(l,"placeholder",s.n=x),s},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),C(()=>l.value=r()),a})()}fe(["input"]);var vn=$("<div><div><select data-tsd-control>"),bn=$("<label>"),yn=$("<p>"),xn=$("<option>");function Ue(t){const e=Ce(),[r,o]=F(t.value??t.options[0]?.value),i=at(),n=`${i}-description`;G(()=>{t.value!==void 0&&o(()=>t.value)});const d=a=>{const u=a.target.value,l=t.options.find(s=>String(s.value)===u);l&&(o(()=>l.value),t.onChange?.(l.value))};return(()=>{var a=vn(),u=a.firstChild,l=u.firstChild;return m(u,(()=>{var s=Z(()=>!!t.label);return()=>s()&&(()=>{var c=bn();return P(c,"for",i),m(c,()=>t.label),C(()=>f(c,e().selectLabel)),c})()})(),l),m(u,(()=>{var s=Z(()=>!!t.description);return()=>s()&&(()=>{var c=yn();return P(c,"id",n),m(c,()=>t.description),C(()=>f(c,e().selectDescription)),c})()})(),l),l.addEventListener("change",d),P(l,"id",i),m(l,()=>t.options.map(s=>(()=>{var c=xn();return m(c,()=>s.label),C(()=>c.value=s.value),c})())),C(s=>{var c=e().selectContainer,g=e().selectWrapper,h=t.description?n:void 0,p=e().select;return c!==s.e&&f(a,s.e=c),g!==s.t&&f(u,s.t=g),h!==s.a&&P(l,"aria-describedby",s.a=h),p!==s.o&&f(l,s.o=p),s},{e:void 0,t:void 0,a:void 0,o:void 0}),C(()=>l.value=r()),a})()}var wn=$('<svg xmlns=http://www.w3.org/2000/svg width=24 height=24 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"></path><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"></path><path d="M12 2v2"></path><path d="M12 22v-2"></path><path d="m17 20.66-1-1.73"></path><path d="M11 10.27 7 3.34"></path><path d="m20.66 17-1.73-1"></path><path d="m3.34 7 1.73 1"></path><path d="M14 12h8"></path><path d="M2 12h2"></path><path d="m20.66 7-1.73 1"></path><path d="m3.34 17 1.73-1"></path><path d="m17 3.34-1 1.73"></path><path d="m11 13.73-4 6.93">'),kn=$('<svg xmlns=http://www.w3.org/2000/svg width=20 height=20 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="m10 9-3 3 3 3"></path><path d="m14 15 3-3-3-3"></path><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719">'),$n=$('<svg xmlns=http://www.w3.org/2000/svg width=20 height=20 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="M10 8h.01"></path><path d="M12 12h.01"></path><path d="M14 8h.01"></path><path d="M16 12h.01"></path><path d="M18 8h.01"></path><path d="M6 8h.01"></path><path d="M7 16h10"></path><path d="M8 12h.01"></path><rect width=20 height=16 x=2 y=4 rx=2>'),Cn=$('<svg xmlns=http://www.w3.org/2000/svg width=20 height=20 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx=12 cy=10 r=3>'),Sn=$('<svg xmlns=http://www.w3.org/2000/svg width=20 height=20 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="M9 17H7A5 5 0 0 1 7 7h2"></path><path d="M15 7h2a5 5 0 1 1 0 10h-2"></path><line x1=8 x2=16 y1=12 y2=12>'),_n=$('<svg xmlns=http://www.w3.org/2000/svg width=24 height=24 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="M18 6 6 18"></path><path d="m6 6 12 12">'),Tn=$('<svg width=20 height=20 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M16.5 9.39999L7.5 4.20999M12 17.5L12 3M21 16V7.99999C20.9996 7.64926 20.9071 7.30481 20.7315 7.00116C20.556 6.69751 20.3037 6.44536 20 6.26999L13 2.26999C12.696 2.09446 12.3511 2.00204 12 2.00204C11.6489 2.00204 11.304 2.09446 11 2.26999L4 6.26999C3.69626 6.44536 3.44398 6.69751 3.26846 7.00116C3.09294 7.30481 3.00036 7.64926 3 7.99999V16C3.00036 16.3507 3.09294 16.6952 3.26846 16.9988C3.44398 17.3025 3.69626 17.5546 4 17.73L11 21.73C11.304 21.9055 11.6489 21.998 12 21.998C12.3511 21.998 12.696 21.9055 13 21.73L20 17.73C20.3037 17.5546 20.556 17.3025 20.7315 16.9988C20.9071 16.6952 20.9996 16.3507 21 16Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'),Mn=$('<svg width=18 height=18 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.7088 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.76489 14.1003 1.98232 16.07 2.85999M22 4L12 14.01L9 11.01"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'),In=$('<svg width=18 height=18 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M15 9L9 15M9 9L15 15M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'),Pn=$('<svg width=20 height=20 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M6 9L12 15L18 9"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'),An=$('<svg width=18 height=18 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'),En=$('<svg width=12 height=12 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M21 13V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H11M15 3H21M21 3V9M21 3L10 14"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'),Dn=$('<svg width=20 height=20 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round></path><path d="M19.4 15C19.2669 15.3016 19.2272 15.6362 19.286 15.9606C19.3448 16.285 19.4995 16.5843 19.73 16.82L19.79 16.88C19.976 17.0657 20.1235 17.2863 20.2241 17.5291C20.3248 17.7719 20.3766 18.0322 20.3766 18.295C20.3766 18.5578 20.3248 18.8181 20.2241 19.0609C20.1235 19.3037 19.976 19.5243 19.79 19.71C19.6043 19.896 19.3837 20.0435 19.1409 20.1441C18.8981 20.2448 18.6378 20.2966 18.375 20.2966C18.1122 20.2966 17.8519 20.2448 17.6091 20.1441C17.3663 20.0435 17.1457 19.896 16.96 19.71L16.9 19.65C16.6643 19.4195 16.365 19.2648 16.0406 19.206C15.7162 19.1472 15.3816 19.1869 15.08 19.32C14.7842 19.4468 14.532 19.6572 14.3543 19.9255C14.1766 20.1938 14.0813 20.5082 14.08 20.83V21C14.08 21.5304 13.8693 22.0391 13.4942 22.4142C13.1191 22.7893 12.6104 23 12.08 23C11.5496 23 11.0409 22.7893 10.6658 22.4142C10.2907 22.0391 10.08 21.5304 10.08 21V20.91C10.0723 20.579 9.96512 20.258 9.77251 19.9887C9.5799 19.7194 9.31074 19.5143 9 19.4C8.69838 19.2669 8.36381 19.2272 8.03941 19.286C7.71502 19.3448 7.41568 19.4995 7.18 19.73L7.12 19.79C6.93425 19.976 6.71368 20.1235 6.47088 20.2241C6.22808 20.3248 5.96783 20.3766 5.705 20.3766C5.44217 20.3766 5.18192 20.3248 4.93912 20.2241C4.69632 20.1235 4.47575 19.976 4.29 19.79C4.10405 19.6043 3.95653 19.3837 3.85588 19.1409C3.75523 18.8981 3.70343 18.6378 3.70343 18.375C3.70343 18.1122 3.75523 17.8519 3.85588 17.6091C3.95653 17.3663 4.10405 17.1457 4.29 16.96L4.35 16.9C4.58054 16.6643 4.73519 16.365 4.794 16.0406C4.85282 15.7162 4.81312 15.3816 4.68 15.08C4.55324 14.7842 4.34276 14.532 4.07447 14.3543C3.80618 14.1766 3.49179 14.0813 3.17 14.08H3C2.46957 14.08 1.96086 13.8693 1.58579 13.4942C1.21071 13.1191 1 12.6104 1 12.08C1 11.5496 1.21071 11.0409 1.58579 10.6658C1.96086 10.2907 2.46957 10.08 3 10.08H3.09C3.42099 10.0723 3.742 9.96512 4.0113 9.77251C4.28059 9.5799 4.48572 9.31074 4.6 9C4.73312 8.69838 4.77282 8.36381 4.714 8.03941C4.65519 7.71502 4.50054 7.41568 4.27 7.18L4.21 7.12C4.02405 6.93425 3.87653 6.71368 3.77588 6.47088C3.67523 6.22808 3.62343 5.96783 3.62343 5.705C3.62343 5.44217 3.67523 5.18192 3.77588 4.93912C3.87653 4.69632 4.02405 4.47575 4.21 4.29C4.39575 4.10405 4.61632 3.95653 4.85912 3.85588C5.10192 3.75523 5.36217 3.70343 5.625 3.70343C5.88783 3.70343 6.14808 3.75523 6.39088 3.85588C6.63368 3.95653 6.85425 4.10405 7.04 4.29L7.1 4.35C7.33568 4.58054 7.63502 4.73519 7.95941 4.794C8.28381 4.85282 8.61838 4.81312 8.92 4.68H9C9.29577 4.55324 9.54802 4.34276 9.72569 4.07447C9.90337 3.80618 9.99872 3.49179 10 3.17V3C10 2.46957 10.2107 1.96086 10.5858 1.58579C10.9609 1.21071 11.4696 1 12 1C12.5304 1 13.0391 1.21071 13.4142 1.58579C13.7893 1.96086 14 2.46957 14 3V3.09C14.0013 3.41179 14.0966 3.72618 14.2743 3.99447C14.452 4.26276 14.7042 4.47324 15 4.6C15.3016 4.73312 15.6362 4.77282 15.9606 4.714C16.285 4.65519 16.5843 4.50054 16.82 4.27L16.88 4.21C17.0657 4.02405 17.2863 3.87653 17.5291 3.77588C17.7719 3.67523 18.0322 3.62343 18.295 3.62343C18.5578 3.62343 18.8181 3.67523 19.0609 3.77588C19.3037 3.87653 19.5243 4.02405 19.71 4.21C19.896 4.39575 20.0435 4.61632 20.1441 4.85912C20.2448 5.10192 20.2966 5.36217 20.2966 5.625C20.2966 5.88783 20.2448 6.14808 20.1441 6.39088C20.0435 6.63368 19.896 6.85425 19.71 7.04L19.65 7.1C19.4195 7.33568 19.2648 7.63502 19.206 7.95941C19.1472 8.28381 19.1869 8.61838 19.32 8.92V9C19.4468 9.29577 19.6572 9.54802 19.9255 9.72569C20.1938 9.90337 20.5082 9.99872 20.83 10H21C21.5304 10 22.0391 10.2107 22.4142 10.5858C22.7893 10.9609 23 11.4696 23 12C23 12.5304 22.7893 13.0391 22.4142 13.4142C22.0391 13.7893 21.5304 14 21 14H20.91C20.5882 14.0013 20.2738 14.0966 20.0055 14.2743C19.7372 14.452 19.5268 14.7042 19.4 15Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'),Rn=$('<svg width=20 height=20 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M18 6L6 18M6 6L18 18"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'),zn=$('<svg xmlns=http://www.w3.org/2000/svg width=24 height=24 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="M2 10h6V4"></path><path d="m2 4 6 6"></path><path d="M21 10V7a2 2 0 0 0-2-2h-7"></path><path d="M3 14v2a2 2 0 0 0 2 2h3"></path><rect x=12 y=14 width=10 height=7 rx=1>');function Ln(){return wn()}function Bn(){return kn()}function On(){return $n()}function Nn(){return Cn()}function Hn(){return Sn()}function Gr(){return _n()}function Zr(){return Tn()}function Fn(){return Mn()}function Xn(){return In()}function Jr(){return Pn()}function qn(){return An()}function Un(){return En()}function jn(){return Dn()}function Wn(){return Rn()}function Kn(){return zn()}var Vn=$("<button data-tsd-control>");function Qr(t){const e=Ce(),r=Y(()=>{const o=t.variant||"primary";return Te(e().button.base,e().button.variant(o,t.outline,t.ghost),t.className)});return(()=>{var o=Vn();return Oe(o,Ne(t,{get class(){return r()}}),!1),m(o,()=>t.children),o})()}var Yn=$("<div data-tsd-surface>"),eo=({className:t,children:e,class:r,withPadding:o})=>{const i=Ce();return(()=>{var n=Yn();return m(n,e),C(()=>f(n,Te(i().mainPanel.panel(!!o),t,r))),n})()},Gn=$("<section data-tsd-surface>"),Zn=$("<h3 data-tsd-separator>"),Jn=$("<p>"),Qn=$("<span>"),Le=({children:t,...e})=>{const r=Ce();return(()=>{var o=Gn();return Oe(o,Ne({get class(){return Te(r().section.main,e.class)}},e),!1),m(o,t),o})()},je=({children:t,...e})=>{const r=Ce();return(()=>{var o=Zn();return Oe(o,Ne({get class(){return Te(r().section.title,e.class)}},e),!1),m(o,t),o})()},Be=({children:t,...e})=>{const r=Ce();return(()=>{var o=Jn();return Oe(o,Ne({get class(){return Te(r().section.description,e.class)}},e),!1),m(o,t),o})()},We=({children:t,...e})=>{const r=Ce();return(()=>{var o=Qn();return Oe(o,Ne({get class(){return Te(r().section.icon,e.class)}},e),!1),m(o,t),o})()},ei=class extends Zo{constructor(){super({pluginId:"tanstack-devtools-core"})}},be=new ei;const ti=Nr();function ri(){return Lt(ti)}function oi(t){const e=t??ri();let r=null;return{join:(n,d)=>{r=e?.add(n,d)??null},leave:()=>{r?.(),r=null}}}function Nt(t,e,r,o){return{shift:t,ctrl:e,alt:r,meta:o}}function ni(t){return Nt(t.shiftKey,t.ctrlKey,t.altKey,t.metaKey)}function ii(t){return Nt(t.shiftKey,t.ctrlKey,t.altKey,t.metaKey)}function yt(t,e,r){return{kind:"pointer",phase:e,clientX:t.clientX,clientY:t.clientY,target:t.target,modifiers:ni(t),timestamp:t.timeStamp,delta:r,native:t,pointer:{pointerId:t.pointerId,pointerType:t.pointerType,button:t.button,buttons:t.buttons,pressure:t.pressure}}}function xt(t){const e=t.native??null,r=t.modifiers?{shift:t.modifiers.shift??!1,ctrl:t.modifiers.ctrl??!1,alt:t.modifiers.alt??!1,meta:t.modifiers.meta??!1}:e?ii(e):Nt(!1,!1,!1,!1);return{kind:"keyboard",phase:t.phase,clientX:t.clientX,clientY:t.clientY,target:t.target??e?.target??null,modifiers:r,timestamp:t.timestamp??e?.timeStamp??performance.now(),delta:t.delta,native:e,keyboard:{key:t.key,code:t.code??e?.code??t.key,repeat:t.repeat??e?.repeat??!1},pointerId:t.pointerId??-1}}function Tt(t){return t.kind==="pointer"}function wt(t){return t.kind==="pointer"?t.pointer.pointerId:t.pointerId}function $e(t,e,r,o){return t.addEventListener(e,r,o),()=>t.removeEventListener(e,r,o)}let ai=0;function si(t){return`${t}-${++ai}`}const rr=new Set;function li(t,e){rr.has(t)||(rr.add(t),console.warn(e))}const or=typeof SVGTransform<"u"?SVGTransform.SVG_TRANSFORM_TRANSLATE:2,ci=Symbol("neodrag.translate.default"),rt=new WeakMap,Mt=new WeakMap;function _e(t,e,r,o=ci){let i=rt.get(t);i||(i=new Map,rt.set(t,i));const n=i.get(o);if(n){if(n.x===e&&n.y===r)return;n.x=e,n.y=r}else i.set(o,{x:e,y:r});di(t,i)}function Ke(t,e){rt.get(t)&&(rt.delete(t),Mt.delete(t),to(t,0,0,!0))}function di(t,e){let r=0,o=0;for(const n of e.values())r+=n.x,o+=n.y;const i=Mt.get(t);i&&i.x===r&&i.y===o||(i?(i.x=r,i.y=o):Mt.set(t,{x:r,y:o}),to(t,r,o,!1))}function to(t,e,r,o){if(t instanceof SVGElement){const i=t,n=i.transform?.baseVal;if(!n)return;if(o){for(let u=n.numberOfItems-1;u>=0;u--)n.getItem(u).type===or&&n.removeItem(u);return}const d=i.ownerSVGElement;if(!d)return;for(let u=0;u<n.numberOfItems;u++)if(n.getItem(u).type===or){n.getItem(u).setTranslate(e,r);return}const a=d.createSVGTransform();a.setTranslate(e,r),n.insertItemBefore(a,0);return}t.style.translate=o?"":`${e}px ${r}px`}const nr=new WeakMap;let ui=0;function pe(t){if(t!=null&&typeof t=="object"){const e=t;if("id"in e)return String(e.id);if("key"in e)return String(e.key);let r=nr.get(e);return r===void 0&&nr.set(e,r=`⁣${ui+=1}`),r}return String(t)}function It(t,e){const r=t.find(n=>pe(n)===e.itemId);if(!r)return t.slice();const o=t.filter(n=>pe(n)!==e.itemId);if(e.afterId===null)return[r,...o];const i=o.findIndex(n=>pe(n)===e.afterId);return i===-1?[...o,r]:[...o.slice(0,i+1),r,...o.slice(i+1)]}function ir(t,e,r){const o=t[e],i=t.filter((n,d)=>d!==e);return{itemId:o,afterId:r<=0?null:i[r-1]??null}}function ar(t,e){const r=[];for(let o=0;o<t.length;o++){const i=t[o],n=e==="x"?(i.left+i.right)/2:(i.top+i.bottom)/2;r.push({key:i.key,mid:n,index:o})}return r.sort((o,i)=>o.mid-i.mid),r}function pi(t,e,r,o,i={}){if(t.length===0)return 0;const n=i.edgeThresholdPx??0,d=(r?t.find(u=>u.key===r):void 0)?.index??-1;if(!i.skipDragDeadZone&&i.dragFootprint&&d>=0){const{start:u,end:l}=i.dragFootprint;if(e>=u&&e<=l)return d}let a=0;for(const u of t)u.key!==r&&e>u.mid+n&&a++;return Math.min(Math.max(a,0),o)}function gi(t,e,r,o,i){if(t<0||t===e||Math.abs(e-t)!==1)return e;if(e>t){const n=o[t];if(n!==void 0&&r<n+i)return t}else{const n=o[e];if(n!==void 0&&r>n-i)return t}return e}function hi(t,e,r,o,i){if(t<0||t===e||Math.abs(e-t)!==1||o.length===0)return e;if(o.length===1){const n=o[0].mid,d=Math.max(24,i*2);return e>t&&r<n+d||e<t&&r>n-d?t:e}if(e>t){if(r<(o[t].mid+o[t+1].mid)/2+i)return t}else if(r>(o[e].mid+o[e+1].mid)/2-i)return t;return e}function fi(t){return{x:(t.left+t.right)/2,y:(t.top+t.bottom)/2}}function mi(t,e,r){return e>=t.left&&e<=t.right&&r>=t.top&&r<=t.bottom}function vi(t,e,r,o="closestCenter"){if(t.length===0)return 0;if(o==="pointerWithin"){for(let d=0;d<t.length;d++)if(mi(t[d],e,r))return d}let i=0,n=1/0;for(let d=0;d<t.length;d++){const a=fi(t[d]),u=e-a.x,l=r-a.y,s=u*u+l*l;s<n&&(n=s,i=d)}return i}function bi(t,e,r){const o=new Map;if(e===r)return o;const i=n=>({x:t[n].left,y:t[n].top});if(r>e)for(let n=e+1;n<=r&&n<t.length;n++){const d=i(n),a=i(n-1);o.set(n,{x:a.x-d.x,y:a.y-d.y})}else for(let n=r;n<e&&n>=0;n++){const d=i(n),a=i(n+1);o.set(n,{x:a.x-d.x,y:a.y-d.y})}return o}const Pt="cubic-bezier(0.22, 1, 0.36, 1)";function yi(t){return typeof t.animate=="function"}function xi(t){if(typeof t.getAnimations=="function")for(const e of t.getAnimations())e.cancel()}function kt(t){typeof requestAnimationFrame=="function"?requestAnimationFrame(t):t()}function sr(t){const e=new Map;for(const r of t)e.set(r,r.getBoundingClientRect());return e}async function Ve(t,e,r){if(r<=0)return;const o=[...t],i=[];for(const n of o){const d=e.get(n);if(!d)continue;const a=n.getBoundingClientRect(),u=d.left-a.left,l=d.top-a.top;if(Math.abs(u)<2&&Math.abs(l)<2||!yi(n))continue;const s=n.animate({transform:[`translate(${u}px, ${l}px)`,"translate(0px, 0px)"]},{duration:r,easing:Pt,fill:"none"});i.push(s)}if(i.length!==0){await Promise.all(i.map(n=>n.finished.catch(()=>{n.cancel()})));for(const n of o)xi(n)}}function $t(t){return t===void 0||t===!0?200:t===!1?0:Math.max(0,t)}const ro="data-neodrag-sortable-lifted",wi="data-neodrag-sortable-placeholder";function ki(t){if(t.transform&&t.transform!=="none"||t.translate&&t.translate!=="none"||t.perspective&&t.perspective!=="none"||t.filter&&t.filter!=="none"||t.backdropFilter&&t.backdropFilter!=="none")return!0;const e=t.willChange;if(!e||e==="auto")return!1;for(const r of e.split(",")){const o=r.trim();if(o==="transform"||o==="perspective")return!0}return!1}function $i(t){let e=t.parentElement;const r=t.ownerDocument?.documentElement??document.documentElement;for(;e&&e!==r;){if(ki(getComputedStyle(e)))return e;e=e.parentElement}return r}function Ci(t,e){const r=$i(t);if(r===(t.ownerDocument?.documentElement??document.documentElement))return{left:e.left,top:e.top};const o=r.getBoundingClientRect();return{left:e.left-o.left,top:e.top-o.top}}function Si(t){const e=t.getBoundingClientRect(),r=t.style,o={position:r.position,left:r.left,top:r.top,width:r.width,height:r.height,margin:r.margin,zIndex:r.zIndex,translate:r.translate,placeholder:null},i=t.parentElement;if(i){const a=t.ownerDocument.createElement(t.tagName);a.setAttribute(wi,""),a.style.minWidth=`${e.width}px`,a.style.minHeight=`${e.height}px`,a.style.flexShrink="0",a.style.visibility="hidden",a.style.pointerEvents="none",i.insertBefore(a,t),o.placeholder={node:a,minWidth:a.style.minWidth,minHeight:a.style.minHeight,flexShrink:a.style.flexShrink}}const{left:n,top:d}=Ci(t,e);return r.position="fixed",r.left=`${n}px`,r.top=`${d}px`,r.width=`${e.width}px`,r.height=`${e.height}px`,r.margin="0",r.zIndex="1000",r.translate="",t.setAttribute(ro,""),o}function _i(t,e,r){t.style.translate=`${e}px ${r}px`}function Ti(t,e){for(const o of t.getAnimations())o.cancel();const r=t.style;r.position=e.position,r.left=e.left,r.top=e.top,r.width=e.width,r.height=e.height,r.margin=e.margin,r.zIndex=e.zIndex,r.translate=e.translate,t.removeAttribute(ro),e.placeholder&&e.placeholder.node.remove()}const lr=0,cr=1e3,Mi=2e3,Ii=3e3;function oo(t){if(!t.length)return null;let e=1/0,r=1/0,o=-1/0,i=-1/0;for(const n of t)e=Math.min(e,n.left),r=Math.min(r,n.top),o=Math.max(o,n.right),i=Math.max(i,n.bottom);return{left:e,top:r,right:o,bottom:i}}function At(t,e,r){const o=(r.left+r.right)/2,i=(r.top+r.bottom)/2;return Math.hypot(t-o,e-i)}function Et(t,e,r,o){return o==="x"?Math.max(r.left-t,0,t-r.right):Math.max(r.top-e,0,e-r.bottom)}function no(t,e,r,o){return o==="x"?e>=r.top&&e<=r.bottom:t>=r.left&&t<=r.right}function Pi(t,e,r){return t>=r.left&&t<=r.right&&e>=r.top&&e<=r.bottom}function ot(t,e,r){const o=t.rect();return Pi(e,r,o)&&no(e,r,o,t.axis)}function dr(t,e,r,o,i,n,d,a){if(!no(t,e,r,o))return null;const u=Et(t,e,r,o);return u===0?d+At(t,e,r):!n||u>i?null:a+u}function Ai(t,e,r,o,i,n){const d=t.rects(),a=d.length>0,u=oo(d)??t.rect(),l=t.axis,s=ot(t,e,r),c=ot(t,o,i);if(!s&&!c)return null;const g=dr(e,r,u,l,n,a,lr,Mi)??1/0,h=dr(o,i,u,l,n,a,cr,Ii)??1/0;let p=g;if(Number.isFinite(p)||(p=h),!Number.isFinite(p))if(s)p=lr+Et(e,r,u,l)+At(e,r,u);else if(c)p=cr+Et(o,i,u,l)+At(o,i,u);else return null;return p}var Ei=class{#e=new Map;register(t){this.#e.set(t.id,t)}unregister(t){this.#e.delete(t)}get(t){return this.#e.get(t)}pickBestForeignTarget(t,e,r,o,i,n,d){if(!t.group)return null;let a=null,u=1/0;for(const l of this.#e.values()){if(l.id===t.id||l.group!==t.group||d&&!d(l))continue;const s=Ai(l,e,r,o,i,n);s==null||s>=u||(u=s,a=l)}return a}findByContainerPointer(t,e,r,o){if(!t.group)return null;for(const i of this.#e.values())if(i.id!==t.id&&i.group===t.group&&!(o&&!o(i))&&ot(i,e,r))return i;return null}};function ur(t,e,r){const o=t.rects(),i=o.length;if(i===0)return 0;const n=t.axis,d=oo(o);if(n==="x"?e>d.right:r>d.bottom)return i;const a=n==="x"?e:r;let u=0;for(let l=0;l<i;l++){const s=o[l];if(a>(n==="x"?(s.left+s.right)/2:(s.top+s.bottom)/2))u=l+1;else break}return Math.min(Math.max(u,0),i)}function Di(){return{stickyTargetId:null}}function Ri(t,e,r,o,i,n,d,a,u){let l=t.pickBestForeignTarget(r,o,i,n,d,a,u);if(l||(l=t.findByContainerPointer(r,o,i,u),l))return e.stickyTargetId=l.id,l;if(e.stickyTargetId){const s=t.get(e.stickyTargetId)??null;if(s&&(!u||u(s))&&ot(s,o,i))return s;e.stickyTargetId=null}return null}const ke="data-neodrag-sortable-key",pr="data-neodrag-sortable-dragging",Ye="9999",gr="data-neodrag-sortable-elevated-source",zi="data-neodrag-sortable-indicator",Li="data-neodrag-sortable-ghost",Bi="data-neodrag-sortable-remote-ghost";function Oi(t){return Tt(t)?t.native.composedPath():t.target?[t.target]:[]}let Ni=0;var Hi=class{container;options;id=Symbol(`sortable-${Ni++}`);auto_target_id=si("sortable");commit_subscribers=new Set;presence_subscribers=new Set;remote_ghosts=new Map;constructor(t,e){this.container=t,this.options=e}get axis(){return this.options.axis??"y"}get strategy(){return this.options.strategy??"list"}get targetId(){return this.options.id??this.auto_target_id}get hasExplicitId(){return this.options.id!=null}keys(){return this.options.items.map(t=>pe(t))}},Fi=class{context;items;from_index;axis;slot;to_index;applied_to;lift=null;foreign_target=null;transfer_state=Di();boundaries;mids;footprint={start:0,end:0};constructor(t,e,r,o,i,n){this.context=t,this.items=e,this.from_index=r,this.axis=o,this.slot=i,this.to_index=r,this.applied_to=r,this.mids=n;const d=e[r]?.key;this.boundaries=n.filter(a=>a.key!==d).sort((a,u)=>a.mid-u.mid).map(a=>a.mid)}},Xi=class{#e;#t;constructor(t,e){this.#e=t,this.#t=e}update(t){Object.assign(this.#t.options,t)}get targetId(){return this.#t.targetId}get hasExplicitId(){return this.#t.hasExplicitId}keys(){return this.#t.keys()}onCommit(t){return this.#t.commit_subscribers.add(t),()=>this.#t.commit_subscribers.delete(t)}onPresence(t){return this.#t.presence_subscribers.add(t),()=>this.#t.presence_subscribers.delete(t)}applyExternal(t){if(!("type"in t)){const e=It(this.#t.options.items,t);this.#t.options.onReorder(e,t);return}this.#e.applyExternalOp(this.#t,t)}showRemotePresence(t,e){t.type==="sortable"&&this.#e.showRemotePresence(this.#t,t,e)}clearRemotePresence(t,e){this.#e.clearRemotePresence(this.#t,t,e)}presence(){return this.#e.presenceFor(this.#t)}destroy(){this.#e._unbind(this.#t)}};const qi=Symbol("neodrag.sortable");var hr=class{key=qi;name="sortable";priority=0;#e=new Map;#t=new Ei;#r=null;#i=null;#s=-1;#l=new Set;#a=null;#g="";#n="";#o=null;#h="";#f="";#d=null;#u=new Map;#p=new Map;#b=()=>{this.#u.clear(),this.#p.clear()};#c=[];bind(t,e){const r=new Hi(t,e);return e.onCommit&&e.id==null&&li("sortable:id","this sortable uses onCommit but has no `id` — auto ids are peer-local and will not match across collaborating clients. Give it a stable `id`."),this.#e.set(t,r),this.#t.register(this.#R(r)),new Xi(this,r)}_unbind(t){this.#e.delete(t.container),this.#t.unregister(t.id)}resolve(t){for(const e of Oi(t)){if(!(e instanceof HTMLElement)){if(e===document)break;continue}if(!e.hasAttribute("data-neodrag-sortable-key"))continue;let r=e.parentElement;for(;r;){const o=this.#e.get(r);if(o)return o.options.disabled?null:{node:e,data:{ctx:o,key:e.getAttribute(ke)}};r=r.parentElement}}return null}start(t){const{ctx:e,key:r}=t.target.data,o=this.#M(e),i=o.findIndex(s=>s.key===r);if(i===-1)return;const n=this.#F(o,i,e.axis),d=ar(this.#w(o),e.axis);this.#r=new Fi(e,o,i,e.axis,n,d);const a=o[i].node;a.setAttribute(pr,"");const u=e.options.indicator==="line";this.#$(),(e.options.lift||u)&&(this.#r.lift=Si(a)),u&&this.#r.lift&&this.#A(a,this.#r.lift),this.#m(a,e,!!this.#r.lift);const l=$t(e.options.animation);if(!u&&l>0){const s=`translate ${l}ms ${Pt}`;for(let c=0;c<o.length;c++)c!==i&&(o[c].node.style.transition=s)}this.#i=null,this.#s=-1,this.#l.clear(),e.options.group&&(this.#u.clear(),this.#p.clear(),this.#z())}move(t){const e=this.#r;if(!e)return;const r=t.input.clientX-t.startInput.clientX,o=t.input.clientY-t.startInput.clientY,i=e.items[e.from_index].node,n=this.#B(e,t.input);if(n){e.foreign_target!==n&&(this.#j(e),this.#k(!0),e.foreign_target=n),this.#D(n,e,t.input),this.#y(i,e,r,o),this.#T(e);return}e.foreign_target&&(e.foreign_target=null,this.#k(!0),this.#I(e));const d=this.#X(e,t.input);d!==e.to_index&&(e.to_index=d,this.#q(e)),this.#y(i,e,r,o),this.#T(e)}end(t,e){const r=this.#r;if(!r)return;this.#r=null,this.#L(),this.#u.clear(),this.#p.clear();const o=r.context;for(const p of o.presence_subscribers)p(null);const i=r.items[r.from_index].node,n=$t(o.options.animation),d=Math.min(r.from_index,r.to_index,r.applied_to),a=Math.max(r.from_index,r.to_index,r.applied_to),u=[];for(let p=d;p<=a;p++)u.push(r.items[p].node);const l=n>0?sr(u):null;let s=null;if(n>0&&e!=="cancel"&&r.foreign_target){const p=this.#v(r.foreign_target.id),y=o.options.items[r.from_index];p&&y!==void 0&&(s={key:pe(y),drop_rect:i.getBoundingClientRect(),target_ctx:p,foreign_before:sr(this.#x(p))})}const c=e!=="cancel"&&r.foreign_target?this.#N(r,t.input):!1;for(const p of r.items)p.node.style.transition="";for(const p of this.#l)p.style.transition="";if(this.#l.clear(),this.#k(!1),this.#I(r),this.#$(),this.#P(),r.lift?(Ti(i,r.lift),r.lift=null):Ke(i),i.removeAttribute(pr),c){if(s){const p=s;kt(()=>{Ve([...p.foreign_before.keys()],p.foreign_before,n);const y=this.#x(p.target_ctx).find(x=>x.getAttribute(ke)===p.key);if(y){const x=y.style.zIndex,k=y.style.position;getComputedStyle(y).position==="static"&&(y.style.position="relative"),y.style.zIndex=Ye,Ve([y],new Map([[y,p.drop_rect]]),n).then(()=>{y.style.zIndex=x,y.style.position=k})}})}return}if(e==="cancel"||r.to_index===r.from_index){l&&kt(()=>{Ve(u,l,n)});return}const g=ir(r.items.map(p=>p.key),r.from_index,r.to_index),h=It(o.options.items,g);o.options.onReorder(h,g),o.options.onCommit?.(g),this.#_(o,{type:"move",target:o.targetId,itemId:g.itemId,afterId:g.afterId}),l&&kt(()=>{Ve(u,l,n)})}presenceFor(t){const e=this.#r;return!e||e.context!==t?null:{dragKey:e.items[e.from_index].key,fromIndex:e.from_index,toIndex:e.to_index}}#y(t,e,r,o){e.lift?_i(t,r,o):_e(t,r,o)}#m(t,e,r){if(r||(this.#a=t,this.#g=t.style.zIndex,this.#n=t.style.position,getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.style.zIndex=Ye),e.options.group){const o=e.container;this.#o=o,this.#h=o.style.zIndex,this.#f=o.style.position,getComputedStyle(o).position==="static"&&(o.style.position="relative"),o.style.zIndex=Ye,o.setAttribute(gr,"")}}#P(){this.#a&&(this.#a.style.zIndex=this.#g,this.#a.style.position=this.#n,this.#a=null),this.#o&&(this.#o.style.zIndex=this.#h,this.#o.style.position=this.#f,this.#o.removeAttribute(gr),this.#o=null)}#A(t,e){const r=e.placeholder?.node;r&&(r.setAttribute(Li,""),r.className=t.className,r.innerHTML=t.innerHTML,r.style.visibility="",r.style.opacity=r.style.opacity||"0.4",r.style.pointerEvents="none")}#E(){if(this.#d)return this.#d;const t=document.createElement("div");return t.setAttribute(zi,""),Object.assign(t.style,{position:"fixed",zIndex:Ye,background:"currentColor",borderRadius:"2px",pointerEvents:"none"}),document.body.appendChild(t),this.#d=t,t}#$(){this.#d?.remove(),this.#d=null}#C(t,e,r,o,i){const n=this.#E(),d=o==="x"||i==="grid";if(e.length===0){const l=t.getBoundingClientRect();Object.assign(n.style,d?{left:`${l.left}px`,top:`${l.top+4}px`,width:"2px",height:`${Math.max(l.height-8,8)}px`}:{left:`${l.left+4}px`,top:`${l.top}px`,width:`${Math.max(l.width-8,8)}px`,height:"2px"});return}const a=r<e.length,u=a?e[r]:e[e.length-1];if(d){const l=a?u.left:u.right,s=Math.min(...e.map(g=>g.top)),c=Math.max(...e.map(g=>g.bottom));Object.assign(n.style,{left:`${l-1}px`,top:`${s}px`,width:"2px",height:`${c-s}px`})}else{const l=a?u.top:u.bottom,s=Math.min(...e.map(g=>g.left)),c=Math.max(...e.map(g=>g.right));Object.assign(n.style,{left:`${s}px`,top:`${l-1}px`,width:`${c-s}px`,height:"2px"})}}#x(t){return Array.from(t.container.querySelectorAll(`[${ke}]`))}#D(t,e,r){const o=this.#v(t.id);if(!o)return;const i=t.axis,n=ur(t,r.clientX,r.clientY),d=t.id===this.#i?this.#s:-1,a=i==="x"?r.clientX:r.clientY,u=o.options.hysteresis??3,l=hi(d,n,a,ar(t.rects(),i),u);if(t.id===this.#i&&l===this.#s)return;if(this.#i=t.id,this.#s=l,e.context.options.indicator==="line"){this.#C(o.container,t.rects(),l,i,o.strategy);return}const s=e.items[e.from_index].node.getBoundingClientRect(),c=i==="x"?s.width:s.height,g=$t(o.options.animation),h=g>0?`translate ${g}ms ${Pt}`:"",p=this.#x(o);for(let y=0;y<p.length;y++){const x=p[y];h&&(x.style.transition=h,this.#l.add(x));const k=y>=l?c:0;i==="x"?_e(x,k,0):_e(x,0,k)}}#k(t){if(this.#i==null)return;const e=this.#v(this.#i);if(e)for(const r of this.#x(e))t||(r.style.transition=""),Ke(r);this.#i=null,this.#s=-1}#R(t){const e=this;return{id:t.id,get group(){return t.options.group},node:t.container,get axis(){return t.axis},rects(){let r=e.#u.get(t.id);return r||(r=e.#w(e.#M(t)),e.#u.set(t.id,r)),r},rect(){let r=e.#p.get(t.id);return r||(r=t.container.getBoundingClientRect(),e.#p.set(t.id,r)),r},accepts(r,o){const i=t.options.accepts;if(!i)return!0;try{return i(r,{from:o,to:t.container})}catch{return!1}}}}#z(){typeof window>"u"||this.#c.push($e(window,"scroll",this.#b,{capture:!0,passive:!0}),$e(window,"resize",this.#b,{passive:!0}))}#L(){for(const t of this.#c)t();this.#c.length=0}#B(t,e){const r=t.context;if(!r.options.group)return null;const o=this.#t.get(r.id);if(!o)return null;const i=t.items[t.from_index].node,n=i.getBoundingClientRect(),d=(n.left+n.right)/2,a=(n.top+n.bottom)/2,u=r.options.foreignProximity??this.#O(n),l=r.options.items[t.from_index],s=c=>c.accepts(l,i);return Ri(this.#t,t.transfer_state,o,e.clientX,e.clientY,d,a,u,s)}#O(t){return Math.max(24,Math.min(t.width,t.height)*.35)}#N(t,e){const r=t.foreign_target;if(!r)return!1;const o=t.context,i=this.#v(r.id);if(!i)return!1;const n=o.options.items[t.from_index];if(n===void 0)return!1;const d=ur(r,e.clientX,e.clientY),a=d>0?pe(i.options.items[d-1]):null,u={item:n,fromContainer:o.id,toContainer:i.id,from:t.from_index,to:d},l=o.options.items.filter((c,g)=>g!==t.from_index),s=ir(t.items.map(c=>c.key),t.from_index,t.from_index);if(o.options.onReorder(l,s),i.options.onTransfer)i.options.onTransfer(u);else{const c=i.options.items.slice();c.splice(d,0,n);const g=d>0?pe(c[d-1]):null;i.options.onReorder(c,{itemId:pe(n),afterId:g})}return this.#_(o,{type:"transfer",target:i.targetId,from:o.targetId,itemId:pe(n),afterId:a}),!0}#v(t){for(const e of this.#e.values())if(e.id===t)return e}#S(t){for(const e of this.#e.values())if(e.targetId===t)return e}#_(t,e){for(const r of t.commit_subscribers)r(e)}#T(t){const e=t.context;if(e.presence_subscribers.size===0)return;const r=t.items[t.from_index]?.key;if(r==null)return;const o={type:"sortable",target:((t.foreign_target?this.#v(t.foreign_target.id):e)??e).targetId,fromTarget:e.targetId,itemId:r,insertIndex:t.to_index,rel:null};for(const i of e.presence_subscribers)i(o)}applyExternalOp(t,e){if(e.type==="move"){if(e.target!==t.targetId)return;const r={itemId:e.itemId,afterId:e.afterId},o=It(t.options.items,r);t.options.onReorder(o,r)}else e.type==="transfer"&&this.#H(e)}#H(t){const e=this.#S(t.from),r=this.#S(t.target);if(!e||!r)return;const o=e.options.items.findIndex(l=>pe(l)===t.itemId);if(o===-1)return;const i=e.options.items[o],n=r.options.items.filter(l=>pe(l)!==t.itemId),d=t.afterId===null?0:(()=>{const l=n.findIndex(s=>pe(s)===t.afterId);return l===-1?n.length:l+1})(),a=e.options.items.filter((l,s)=>s!==o);e.options.onReorder(a,{itemId:t.itemId,afterId:null});const u={item:i,fromContainer:e.id,toContainer:r.id,from:o,to:d};if(r.options.onTransfer)r.options.onTransfer(u);else{const l=r.options.items.slice();l.splice(d,0,i),r.options.onReorder(l,{itemId:t.itemId,afterId:t.afterId})}}showRemotePresence(t,e,r){if(e.target!==t.targetId){this.clearRemotePresence(t,e.peerId);return}let o=t.remote_ghosts.get(e.peerId);o||(o=document.createElement("li"),o.setAttribute(Bi,e.peerId),o.style.pointerEvents="none",t.remote_ghosts.set(e.peerId,o));const i=Array.from(t.container.children).filter(n=>n.hasAttribute("data-neodrag-sortable-key"))[e.insertIndex]??null;t.container.insertBefore(o,i)}clearRemotePresence(t,e,r){if(e){const o=t.remote_ghosts.get(e);o&&(o.remove(),t.remote_ghosts.delete(e));return}for(const o of t.remote_ghosts.values())o.remove();t.remote_ghosts.clear()}#M(t){const e=t.container.querySelectorAll(`[${ke}]`);return Array.from(e,r=>({key:r.getAttribute(ke),node:r,rect:r.getBoundingClientRect()}))}#w(t){return t.map(e=>({key:e.key,left:e.rect.left,top:e.rect.top,right:e.rect.right,bottom:e.rect.bottom}))}#F(t,e,r){const o=n=>r==="y"?n.top:n.left;if(e+1<t.length)return o(t[e+1].rect)-o(t[e].rect);if(e>0)return o(t[e].rect)-o(t[e-1].rect);const i=t[e].rect;return r==="y"?i.height:i.width}#X(t,e){if(t.context.strategy==="grid")return vi(this.#w(t.items),e.clientX,e.clientY,"closestCenter");const r=t.axis==="y"?e.clientY:e.clientX,o=t.items[t.from_index].rect,i=t.items[t.from_index].key,n=t.footprint;t.axis==="y"?(n.start=o.top,n.end=o.bottom):(n.start=o.left,n.end=o.right);const d=pi(t.mids,r,i,t.items.length,{dragFootprint:t.lift?null:n,skipDragDeadZone:!!t.lift}),a=t.context.options.hysteresis??3;return gi(t.to_index,d,r,t.boundaries,a)}#q(t){if(t.context.options.indicator==="line"){this.#C(t.context.container,t.items.map(u=>u.rect),t.to_index,t.axis,t.context.strategy);return}if(t.context.strategy==="grid"){this.#U(t);return}const{items:e,from_index:r,to_index:o,axis:i,slot:n}=t,d=Math.min(r,t.applied_to,o),a=Math.max(r,t.applied_to,o);for(let u=d;u<=a;u++){if(u===r)continue;let l=0;o>r&&u>r&&u<=o?l=-n:o<r&&u>=o&&u<r&&(l=n),i==="y"?_e(e[u].node,0,l):_e(e[u].node,l,0)}t.applied_to=o}#U(t){const e=bi(this.#w(t.items),t.from_index,t.to_index),r=Math.min(t.from_index,t.applied_to,t.to_index),o=Math.max(t.from_index,t.applied_to,t.to_index);for(let i=r;i<=o;i++){if(i===t.from_index)continue;const n=e.get(i);n?_e(t.items[i].node,n.x,n.y):Ke(t.items[i].node)}t.applied_to=t.to_index}#I(t){const e=Math.min(t.from_index,t.applied_to),r=Math.max(t.from_index,t.applied_to);for(let o=e;o<=r;o++)o!==t.from_index&&Ke(t.items[o].node);t.applied_to=t.from_index}#j(t){if(t.context.options.indicator==="line")return;const{items:e,from_index:r,axis:o,slot:i}=t;for(let n=0;n<e.length;n++){if(n===r)continue;const d=n>r?-i:0;o==="y"?_e(e[n].node,0,d):_e(e[n].node,d,0)}t.applied_to=Math.max(r,e.length-1)}},Ht=class{setup(t){return this.attach(t)}};const Dt=new WeakMap;function Ui(t){return Dt.get(t)}function ji(t){let e=t instanceof Element?t:t instanceof Node?t.parentElement:null;for(;e;){if(Dt.has(e))return e;e=e.parentElement}const r=document.activeElement;return r instanceof HTMLElement&&Dt.has(r)?r:null}function Wi(t){let e=0,r=0,o=0,i=!1,n=!1;const d=a=>{if(i)return;o||(o=a);const u=n?t.fastInterval:t.slowInterval;!n&&a-o>=t.speedupDelay&&(n=!0,r=a),a-r>=u&&(r=a,t.onTick(n)),e=requestAnimationFrame(d)};return e=requestAnimationFrame(d),{stop(){i=!0,e&&cancelAnimationFrame(e)}}}const Ki=Symbol("neodrag.sensor.keyboard");var Vi=class io extends Ht{static key=Ki;key=io.key;#e;constructor(e={}){super(),this.#e=new Set(e?.cancelKeys??["Escape"])}attach(e){const r=e.getDelegate();return $e(r,"keydown",i=>{this.#e.has(i.key)&&e.cancelActive("cancel")},{passive:!0})}};const Yi=Symbol("neodrag.sensor.keyboardMove"),Gi=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function Zi(t,e,r){let o=0,i=0;if(t==="ArrowLeft")o=-e;else if(t==="ArrowRight")o=e;else if(t==="ArrowUp")i=-e;else if(t==="ArrowDown")i=e;else return null;return r==="x"&&(i=0),r==="y"&&(o=0),{x:o,y:i}}function Ji(t){const e=t.getBoundingClientRect();return{x:e.left+e.width/2,y:e.top+e.height/2}}function fr(t,e){return t===e||e==="Space"&&t===" "}var Qi=class ao extends Ht{static key=Yi;key=ao.key;attach(e){const r=e.getDelegate();let o=null;const i=()=>{o?.repeat?.stop(),o&&(o.repeat=null)},n=(c,g,h)=>{const p=Zi(g,h?c.config.fastStep:c.config.step,c.config.axis);p&&(c.clientX+=p.x,c.clientY+=p.y,e.onInteractionMove(xt({phase:"move",clientX:c.clientX,clientY:c.clientY,key:g,delta:p,target:c.node,repeat:!0})))},d=()=>{o&&(i(),e.onInteractionEnd(xt({phase:"end",clientX:o.clientX,clientY:o.clientY,key:o.config.grabKey,target:o.node})),o=null)},a=c=>{if(c.defaultPrevented)return;if(c.key==="Escape"&&o){c.preventDefault(),i(),o=null,e.cancelActive("cancel");return}const g=ji(c.target);if(!g){o&&fr(c.key,o.config.grabKey)&&(c.preventDefault(),d());return}const h=Ui(g);if(fr(c.key,h.grabKey)){if(c.preventDefault(),o?.node===g){d();return}o&&d();const p=Ji(g);o={node:g,clientX:p.x,clientY:p.y,config:h,repeat:null,last_key:h.grabKey},e.onInteractionStart(xt({phase:"start",clientX:o.clientX,clientY:o.clientY,key:c.key,target:g,native:c}));return}if(!(!o||o.node!==g)&&Gi.has(c.key)){if(c.preventDefault(),o.last_key=c.key,i(),!c.repeat){n(o,c.key,!1);return}o.repeat=Wi({slowInterval:h.slowInterval,speedupDelay:h.speedupDelay,fastInterval:h.fastInterval,onTick:p=>{o&&n(o,o.last_key,p)}})}},u=()=>{o&&d()},l=$e(r,"keydown",a,{passive:!1}),s=$e(r,"blur",u,{passive:!0,capture:!0});return()=>{i(),o=null,l(),s()}}};const ea=Symbol("neodrag.sensor.pointer");var ta=class so extends Ht{static key=ea;key=so.key;#e;constructor(e={}){super(),this.#e=e?.buttons??[0]}attach(e){const r=e.getDelegate();let o=!1,i=null;const n=()=>{i?.abort(),i=null,o=!1};e.setPointerDisarm(n);const d=()=>{if(o)return;o=!0;const l=(i=new AbortController).signal;$e(r,"pointermove",c=>e.onInteractionMove(yt(c,"move")),{passive:!1,capture:!0,signal:l});const s=c=>{n(),e.onInteractionEnd(yt(c,"end"))};$e(r,"pointerup",s,{passive:!0,capture:!0,signal:l}),$e(r,"pointercancel",s,{passive:!0,capture:!0,signal:l})},u=$e(r,"pointerdown",l=>{this.#e.includes(l.button)&&(e.onInteractionStart(yt(l,"start")),d())},{passive:!0,capture:!0});return()=>{e.setPointerDisarm(null),n(),u()}}};function ra(t){t(new ta),t(new Vi),t(new Qi)}var oa=class{#e=0;#t="";apply(){if(!(typeof document>"u")){if(this.#e===0){const t=document.body;this.#t=t.style.userSelect,t.style.userSelect="none",t.style.setProperty("-webkit-user-select","none")}this.#e+=1}}release(){if(!(typeof document>"u"||this.#e===0)&&(this.#e-=1,this.#e===0)){const t=document.body;t.style.userSelect=this.#t,t.style.removeProperty("-webkit-user-select")}}};const mr=new oa,na=()=>document.documentElement;var ia=class{#e=[];#t=[];#r=new Map;#i;#s;host;#l=[];#a=!1;#g=null;#n=null;#o=null;#h=null;#f=-1;constructor(t={}){this.#i=t.delegate??na,this.#s=t.defaultSensors!==!1,this.host={getDelegate:()=>this.#i(),setPointerDisarm:e=>{this.#g=e},onInteractionStart:e=>this.#u(e),onInteractionMove:e=>this.#p(e),onInteractionEnd:e=>this.#b(e),cancelActive:e=>{this.#n&&this.#c(e)}}}get session(){return this.#n}use(...t){for(const e of t)this.#e.push(e);return this.#e.sort((e,r)=>(r.priority??0)-(e.priority??0)),this.#l=this.#e.filter(e=>typeof e.observe=="function"),this.#d(),this}registerSensor(t){return this.#t.some(e=>e.key===t.key)||this.#t.push(t),this.#a&&!this.#r.has(t.key)&&this.#r.set(t.key,t.setup(this.host)),this}dispose(){this.#n&&this.#c("cancel");for(const t of this.#r.values())t();this.#r.clear(),this.#a=!1,this.#g=null}#d(){if(!this.#a){this.#a=!0,this.#s&&this.#t.length===0&&ra(t=>this.#t.push(t));for(const t of this.#t)this.#r.has(t.key)||this.#r.set(t.key,t.setup(this.host))}}#u(t){if(!this.#n&&!(Tt(t)&&t.pointer.button===2))for(const e of this.#e){const r=e.resolve(t);if(r){this.#o=wt(t),this.#n={capability:e,target:r,pointerId:this.#o,startInput:t,input:t,started:!1,end:o=>this.#c(o)};return}}}#p(t){const e=this.#n;if(e&&!(this.#o!==null&&wt(t)!==this.#o)){if(e.input=t,!e.started){if(!(e.capability.shouldStart?.(e)??!0))return;if(e.started=!0,e.capability.start(e),e.userSelect!==!1&&mr.apply(),Tt(t))try{const r=e.target.node;r.setPointerCapture?.(t.pointer.pointerId),this.#h=r,this.#f=t.pointer.pointerId}catch{}this.#m(e,"start")}e.capability.move(e),this.#m(e,"move")}}#b(t){const e=this.#n;e&&(this.#o!==null&&wt(t)!==this.#o||(e.input=t,this.#c("no-target")))}#c(t){const e=this.#n;e&&(this.#n=null,this.#o=null,this.#y(),e.started&&(e.capability.end(e,t),e.userSelect!==!1&&mr.release(),this.#m(e,"end",t)),this.#g?.())}#y(){const t=this.#h;if(!t)return;const e=this.#f;this.#h=null,this.#f=-1;try{t.hasPointerCapture?.(e)&&t.releasePointerCapture?.(e)}catch{}}#m(t,e,r){if(this.#l.length!==0)for(const o of this.#l)o!==t.capability&&o.observe?.(t,e,r)}};let aa=null;const vr=new Map;function sa(){return aa??=new ia}function la(t,e){let r=vr.get(t);return r||(r=e(),vr.set(t,r),sa().use(r)),r}var ca=class{#e;constructor(t,e){this.#e=la(hr,()=>new hr).bind(t,e)}row(t){return{[ke]:pe(t)}}registerRow(t,e){return t.setAttribute(ke,e),()=>t.removeAttribute(ke)}update(t){this.#e.update(t)}presence(){return this.#e.presence()}get targetId(){return this.#e.targetId}get hasExplicitId(){return this.#e.hasExplicitId}keys(){return this.#e.keys()}onCommit(t){return this.#e.onCommit(t)}onPresence(t){return this.#e.onPresence(t)}applyExternal(t){this.#e.applyExternal(t)}showRemotePresence(t,e){this.#e.showRemotePresence(t,e)}clearRemotePresence(t,e){this.#e.clearRemotePresence(t,e)}destroy(){this.#e.destroy()}};function da(t){let e=null;const{join:r,leave:o}=oi(t.room),i=n=>{o(),e?.destroy(),e=new ca(n,{...t}),r(e,t.id),ce(()=>{o(),e?.destroy(),e=null})};return G(()=>{const n={...t};e?.update(n)}),{ref:i,row:n=>({[ke]:n})}}function ua(t){const e={...t},r={...t},o={},i=d=>{let a=o[d];if(!a){if(!Io())return e[d];o[d]=a=F(e[d],{internal:!0}),delete e[d]}return a[0]()};for(const d in t)Object.defineProperty(r,d,{get:()=>i(d),enumerable:!0});const n=(d,a)=>{const u=o[d];if(u)return u[1](a);d in e&&(e[d]=Gt(a,e[d]))};return[r,(d,a)=>{if(Qo(d)){const u=Fr(()=>Object.entries(Gt(d,r)));Mo(()=>{for(const[l,s]of u)n(l,()=>s)})}else n(d,a);return r}]}const lo={width:null,height:null};function Ct(t){if(!t)return{...lo};const{width:e,height:r}=t.getBoundingClientRect();return{width:e,height:r}}function pa(t){const e=typeof t=="function",[r,o]=ua(Po.context||e?lo:Ct(t)),i=new ResizeObserver(([n])=>o(Ct(n.target)));return ce(()=>i.disconnect()),e?G(()=>{const n=t();n&&(o(Ct(n)),i.observe(n),ce(()=>i.unobserve(n)))}):(i.observe(t),ce(()=>i.unobserve(t))),r}var dt=()=>{const t=Lt(Ho);if(t===void 0)throw new Error("createDevtoolsContext must be used within a ShellContextProvider");return t};function ut(){const{settings:t,setSettings:e}=Ae();return{theme:Y(()=>t().theme),setTheme:o=>e({theme:o})}}var pt=()=>{const{store:t,setStore:e}=dt(),r=Y(()=>t.plugins),o=Y(()=>mt(t.state.layout),[],{equals:(a,u)=>a.length===u.length&&a.every((l,s)=>l===u[s])}),i=Y(()=>t.state.layout),n=a=>{e(u=>({...u,state:{...u.state,layout:a}}))};return{plugins:r,toggleActivePlugins:a=>{const u=t.state.layout;if(mt(u).includes(a)){n(qr(u,a));return}mt(u).length>=Qe||n(Fo(u,a))},activePlugins:o,layout:i,setLayout:n}},Pe=()=>{const{store:t,setStore:e}=dt();return{state:Y(()=>t.state),setState:i=>{e(n=>({...n,state:{...n.state,...i}}))}}},Ae=()=>{const{store:t,setStore:e}=dt(),r=Y(()=>t.settings);return{setSettings:i=>{e(n=>({...n,settings:{...n.settings,...i}}))},settings:r}},ga=()=>{const{state:t,setState:e}=Pe();return{persistOpen:Y(()=>t().persistOpen),setPersistOpen:i=>{e({persistOpen:i})}}},gt=()=>{const{state:t,setState:e}=Pe(),r=Y(()=>t().subheaderCollapsed),o=i=>{const n=typeof i=="function"?i(t().subheaderCollapsed):i;e({subheaderCollapsed:n})};return{isCollapsed:r,toggleCollapsed:()=>o(i=>!i),setCollapsed:o}},co=()=>{const{paneDragBridge:t}=dt();return{acceptStripDrags:e=>{t.handler=e,ce(()=>{t.handler===e&&(t.handler=null)})},beginStripDrag:(e,r)=>t.handler?.(e,r)}},Ft=()=>{const{state:t,setState:e}=Pe();return{height:Y(()=>t().height),setHeight:i=>{e({height:i})}}},uo=(t,e=!0)=>{e?t.setAttribute("tabIndex","-1"):t.removeAttribute("tabIndex");for(const r of t.children)uo(r,e)},ha=t=>{G(()=>{const e=document.getElementById(lt);e&&uo(e,!t())})},fa=t=>t.includes("CtrlOrMeta")?[t.map(e=>e==="CtrlOrMeta"?"Control":e),t.map(e=>e==="CtrlOrMeta"?"Meta":e)]:[t],po=t=>fa(t).flatMap(r=>{const o=r.filter(d=>Wt.includes(d)),i=r.filter(d=>!Wt.includes(d));return o.length===0?[i]:Ao(o).map(d=>[...d,...i])}),ma=(t,e)=>{const r=po(e),o=t.map(i=>i.toUpperCase());return r.some(i=>i.every(n=>o.includes(String(n).toUpperCase()))&&o.every(n=>i.map(d=>String(d).toUpperCase()).includes(n)))},br="tanstack-devtools-workbench-geometry",va=t=>{if(t.getElementById(br))return;const e=t.createElement("style");e.id=br,e.textContent=`
@media (max-width: 360px) {
  .tsd-workbench-wordmark { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .tsd-workbench-secondary-tabs, .tsd-workbench-secondary-tabs > * { transition: none !important; }
  .tsd-motion-safe { animation: none !important; transition: none !important; transform: none !important; }
  /* Core controls and surfaces animate on hover/active by default; drop all of
     it in one place. Both markers are stamped by core only, so this never
     reaches inside a plugin's own markup. */
  [data-tsd-control], [data-tsd-surface] { transition: none !important; }
}`,t.head.appendChild(e)},yr=qe`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ba=qe`
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
`,ya=qe`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,xr=qe`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,xa=qe`
  to {
    transform: rotate(360deg);
  }
`,wr=t=>{const e=Hr(t),r=ct,o=`
    scrollbar-width: thin;
    scrollbar-color: ${e.color.border.control} transparent;
    &::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    &::-webkit-scrollbar-track {
      background: transparent;
    }
    &::-webkit-scrollbar-thumb {
      background-color: ${e.color.border.control};
      border-radius: 999px;
      border: 2px solid transparent;
      background-clip: padding-box;
    }
    &::-webkit-scrollbar-thumb:hover {
      background-color: ${e.color.text.muted};
    }
    &::-webkit-scrollbar-corner {
      background: transparent;
    }
  `;return{seoWorkspace:r`
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 100%;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
    `,seoContent:r`
      flex: 1 1 auto;
      height: auto;
      min-height: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
      ${o}
    `,seoPreviewSection:r`
      display: flex;
      flex-direction: row;
      gap: 16px;
      margin-bottom: 0;
      justify-content: flex-start;
      align-items: flex-start;
      overflow-x: auto;
      flex-wrap: wrap;
      padding-bottom: 0.5rem;
    `,seoPreviewCard:r`
      border: 1px solid ${e.color.border.decorative};
      border-radius: ${e.radius.overlay};
      padding: 12px;
      background: ${e.color.surface.elevated};
      margin-bottom: 0;
      box-shadow: ${e.shadow.xs};
      display: flex;
      flex-direction: column;
      align-items: stretch;
      min-width: 200px;
      max-width: 240px;
      font-size: ${e.type.bodySm.size};
      gap: ${e.gap.tight};
    `,seoPreviewHeader:r`
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: ${e.type.bodyXs.size};
      font-weight: 600;
      letter-spacing: ${e.type.labelSm.tracking};
      text-transform: uppercase;
      margin-bottom: 0;
      color: ${e.color.text.secondary};
    `,seoPreviewNetworkDot:r`
      width: 8px;
      height: 8px;
      flex: 0 0 8px;
      border-radius: 50%;
      box-shadow: inset 0 0 0 1px ${e.color.state.hover};
      @media (forced-colors: active) {
        forced-color-adjust: none;
      }
    `,seoPreviewImage:r`
      width: 100%;
      max-width: 100%;
      box-sizing: border-box;
      border-radius: ${e.radius.group};
      margin-bottom: 6px;
      background: ${e.color.surface.subtle};
      height: 120px;
      object-fit: cover;
    `,seoPreviewImagePlaceholder:r`
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${e.color.text.muted};
      font-size: ${e.type.bodyXs.size};
      border: 1px dashed ${e.color.border.decorative};
    `,seoPreviewTitle:r`
      font-family: ${e.font.display};
      font-size: ${e.type.bodySm.size};
      line-height: ${e.type.bodySm.lineHeight};
      font-weight: 700;
      margin-bottom: 2px;
      color: ${e.color.text.primary};
    `,seoPreviewDesc:r`
      color: ${e.color.text.secondary};
      margin-bottom: 4px;
      font-size: ${e.type.bodyXs.size};
      line-height: ${e.type.bodyXs.lineHeight};
    `,seoPreviewUrl:r`
      color: ${e.color.text.muted};
      font-family: ${e.font.mono};
      font-size: 11px;
      margin-bottom: 0;
      word-break: break-all;
    `,seoMissingTagsSection:r`
      margin-top: 6px;
      font-size: ${e.type.bodyXs.size};
      line-height: ${e.type.bodyXs.lineHeight};
      color: ${e.color.status.error.text};
    `,seoMissingTagsList:r`
      margin: 4px 0 0 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      max-width: 240px;
    `,seoMissingTag:r`
      background: ${e.color.status.error.subtleFill};
      color: ${e.color.status.error.text};
      border-radius: ${e.radius.control};
      padding: 2px 6px;
      font-family: ${e.font.mono};
      font-size: 11px;
      font-weight: 500;
    `,serpPreviewBlock:r`
      margin-bottom: ${se}px;
      &:last-child {
        margin-bottom: 0;
      }
    `,serpPreviewLabel:r`
      font-size: ${e.type.bodyXs.size};
      font-weight: 600;
      letter-spacing: ${e.type.labelSm.tracking};
      text-transform: uppercase;
      margin-bottom: 6px;
      color: ${e.color.text.secondary};
    `,serpSnippet:r`
      border: 1px solid ${e.color.border.decorative};
      border-radius: 8px;
      padding: 1rem 1.25rem;
      background: ${e.color.surface.elevated};
      max-width: 600px;
      font-family: ${e.font.body};
      box-shadow: ${e.shadow.xs};
    `,serpSnippetMobile:r`
      border: 1px solid ${e.color.border.decorative};
      border-radius: 8px;
      padding: 1rem 1.25rem;
      background: ${e.color.surface.elevated};
      max-width: 380px;
      font-family: ${e.font.body};
      box-shadow: ${e.shadow.xs};
    `,serpSnippetDescMobile:r`
      font-size: 0.875rem;
      color: ${e.color.text.secondary};
      margin: 0;
      line-height: 1.5;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
      overflow: hidden;
    `,serpSnippetTopRow:r`
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 8px;
    `,serpSnippetFavicon:r`
      width: 28px;
      height: 28px;
      border-radius: 50%;
      flex-shrink: 0;
      object-fit: contain;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    `,serpSnippetDefaultFavicon:r`
      width: 28px;
      height: 28px;
      background-color: ${e.color.surface.subtle};
      border-radius: 50%;
      flex-shrink: 0;
      object-fit: contain;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    `,serpSnippetSiteColumn:r`
      display: flex;
      flex-direction: column;
      gap: 0;
      min-width: 0;
    `,serpSnippetSiteName:r`
      font-size: 0.875rem;
      color: ${e.color.text.primary};
      line-height: 1.4;
      margin: 0;
    `,serpSnippetSiteUrl:r`
      font-size: 0.75rem;
      color: ${e.color.text.muted};
      line-height: 1.4;
      margin: 0;
    `,serpSnippetTitle:r`
      font-size: 1.25rem;
      font-weight: 400;
      color: ${e.color.text.link};
      margin: 0 0 4px 0;
      line-height: 1.3;
    `,serpSnippetDesc:r`
      font-size: 0.875rem;
      color: ${e.color.text.secondary};
      margin: 0;
      line-height: 1.5;
    `,serpErrorList:r`
      margin: 4px 0 0 0;
      padding-left: 1.25rem;
      list-style-type: disc;
    `,serpReportItem:r`
      margin-top: 0.25rem;
      color: ${e.color.status.error.text};
      font-size: 0.875rem;
    `,devtoolsPanelContainer:(i,n)=>r`
      direction: ltr;
      position: fixed;
      overflow: visible;
      ${i}: 0;
      inset-inline: 0;
      z-index: 99999;
      inline-size: 100%;
      max-inline-size: 100%;
      box-sizing: border-box;
      ${n?"":"max-height: 90%;"}
      border: 0;
      box-shadow: none;
      transition: transform 160ms ease-out;
      @media (prefers-reduced-motion: reduce) {
        transition-duration: 0ms;
      }
    `,devtoolsPanelContainerVisibility:i=>r`
        visibility: ${i?"visible":"hidden"};
        height: ${i?"auto":"0"};
      `,devtoolsPanelContainerResizing:i=>i()?r`
          transition: none;
        `:r`
        transition: transform 160ms ease-out;
        @media (prefers-reduced-motion: reduce) {
          transition-duration: 0ms;
        }
      `,devtoolsDrawerContent:r`
      width: 100%;
      height: 100%;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
    `,devtoolsPanel:r`
      display: grid;
      font-size: ${e.type.bodySm.size};
      font-family: ${e.font.body};
      background-color: ${e.color.surface.workspace};
      color: ${e.color.text.primary};
      width: 100%;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
      grid-template-rows: ${xe}px minmax(0, 1fr);
      /* The strip row is auto-sized so the strip's own animated height drives
         it — a fixed 44px row would snap instead of sliding. */
      &:has([data-testid='plugins-strip']) {
        grid-template-rows: ${xe}px auto minmax(0, 1fr);
      }
      overflow-x: hidden;
      overflow-y: hidden;
      height: 100%;
    `,workbenchHeader:r`
      display: flex;
      align-items: center;
      gap: ${e.gap.control};
      min-width: 0;
      height: ${xe}px;
      /* No trailing gutter: the action icons run to the panel edge. */
      padding: 0 0 0 ${se}px;
      box-sizing: border-box;
      background: ${e.color.surface.brand};
      color: ${e.color.text.mutedOnBrand};
      /* A translucent ink rule, not border.decorative — decorative *is* the
         cream brand surface, so it disappears on the chrome band itself. */
      border-bottom: 1px solid ${e.color.state.pressed};
      & button {
        min-width: 28px;
        height: 100%;
        box-sizing: border-box;
        border: 0;
        border-radius: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        cursor: pointer;
      }
      & button {
        transition: all 0.3s ease;
      }
      & button:hover:not([data-tsd-selected='true']) {
        background: ${e.color.state.hover};
      }
      @media (prefers-reduced-motion: reduce) {
        & button {
          transition: none;
        }
      }
      & button:focus-visible {
        outline: 2px solid ${e.color.border.focus};
        outline-offset: 2px;
      }
      @media (max-width: 430px) {
        gap: ${e.gap.tight};
        padding-inline-start: ${vt}px;
        & button {
          min-width: 24px;
        }
      }
      @media (max-width: 360px) {
        gap: 2px;
        padding-inline-start: 4px;
        & button {
          padding-inline: 3px;
          font-size: 11px;
        }
      }
    `,workbenchLogo:r`
      display: inline-flex;
      align-items: center;
      width: 16px;
      height: 21px;
      flex: 0 0 16px;
      color: ${e.color.text.primary};
      & > svg {
        width: 100%;
        height: 100%;
      }
      @media (max-width: 360px) {
        width: 14px;
        height: 18px;
        flex-basis: 14px;
      }
    `,workbenchDestinations:r`
      display: inline-flex;
      align-items: stretch;
      align-self: stretch;
      gap: 0;
      /* The destinations are the part that must survive a narrow panel: let
         them scroll rather than letting flex squeeze the labels together. */
      min-width: 0;
      flex: 0 1 auto;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
      &::-webkit-scrollbar {
        display: none;
      }
      margin: 0;
      padding: 0;
      & > button {
        flex: 0 0 auto;
      }
    `,workbenchNavButton:r`
      margin: 0;
      padding-inline: 10px;
      font-size: ${e.type.bodyXs.size};
      font-weight: ${e.type.labelSm.weight};
      letter-spacing: ${e.type.labelSm.tracking};
      color: ${e.color.text.mutedOnBrand};
      &[data-tsd-selected='true'] {
        background: ${e.color.state.pressed};
        color: ${e.color.text.primary};
        font-weight: 700;
      }
      @media (max-width: 361px) {
        padding-inline: 4px;
      }
    `,workbenchActions:r`
      display: inline-flex;
      align-items: center;
      gap: ${e.gap.tight};
      height: 100%;
      margin-left: auto;
      @media (max-width: 360px) {
        gap: 0;
      }
    `,workbenchActionButton:r`
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: ${xe}px;
      min-width: ${xe}px;
      height: ${xe}px;
      flex: 0 0 ${xe}px;
      padding: 0;
      color: ${e.color.text.mutedOnBrand};
      & svg {
        width: 20px;
        height: 20px;
      }
      &[data-tsd-selected='true'] {
        background: ${e.color.state.pressed};
        color: ${e.color.text.primary};
      }
      @media (max-width: 360px) {
        width: 32px;
        min-width: 32px;
        flex-basis: 32px;
      }
    `,workbenchCollapseToggle:i=>r`
      position: absolute;
      top: ${i?xe:xe+Ut}px;
      inset-inline-end: 7%;
      z-index: 10;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 20px;
      box-sizing: border-box;
      padding: 0;
      /* Open at the top so it reads as attached to the band above it. */
      border: 1px solid ${e.color.state.pressed};
      border-top: 0;
      border-radius: 0 0 ${e.radius.group} ${e.radius.group};
      background: ${e.color.surface.brand};
      color: ${e.color.text.mutedOnBrand};
      cursor: pointer;
      transition: all 0.3s ease;
      &:hover {
        height: 24px;
        color: ${e.color.text.primary};
        background: ${e.color.surface.subtle};
      }
      &:focus-visible {
        outline: 2px solid ${e.color.border.focus};
        outline-offset: 2px;
      }
      @media (prefers-reduced-motion: reduce) {
        transition: none;
        &:hover {
          height: 20px;
        }
      }
    `,workbenchCollapseIcon:r`
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      transition: transform 0.3s ease;
      & svg {
        width: 18px;
        height: 18px;
      }
      @media (prefers-reduced-motion: reduce) {
        transition-duration: 0ms;
      }
    `,workbenchWordmark:r`
      white-space: nowrap;
      /* A wordmark is display type, not body copy. */
      font-family: ${e.font.display};
      font-size: ${e.type.headingCompact.size};
      font-weight: ${e.type.headingCompact.weight};
      line-height: ${e.type.headingCompact.lineHeight};
      letter-spacing: -0.01em;
      color: ${e.color.text.primary};
      margin-inline-end: ${e.space[2]};
      /* Give up the wordmark before the destination labels start colliding —
         the emblem still carries the branding. */
      @media (max-width: 560px) {
        display: none;
      }
    `,workbenchSecondaryTabs:i=>r`
      display: flex;
      align-items: center;
      gap: ${e.gap.control};
      min-width: 0;
      box-sizing: border-box;
      padding-block: ${i?"0px":"6px"};
      padding-inline-start: ${se}px;
      padding-inline-end: ${se}px;
      scroll-padding-inline-start: ${se}px;
      scroll-padding-inline-end: ${se}px;
      height: ${i?0:Ut}px;
      min-height: 0;
      flex: 0 0 auto;
      opacity: ${i?0:1};
      /* Chrome band: the strip belongs to the header, not to the canvas. */
      background: ${e.color.surface.brand};
      border-bottom: ${i?"0":"1px"} solid
        ${e.color.state.pressed};
      overflow-x: ${i?"hidden":"auto"};
      overflow-y: hidden;
      white-space: nowrap;
      ${o}
      transition: opacity 0.3s ease, height 0.3s ease, padding 0.3s ease,
        border-color 0.3s ease;
      /* Tabs must not shift as the strip scrolls, but they still animate their
         own hover and selected states. */
      & > * {
        transform: none;
      }
      & > :last-child {
        scroll-margin-inline-end: ${se}px;
      }
      @media (max-width: 430px) {
        padding-inline: ${vt}px;
      }
      @media (prefers-reduced-motion: reduce) {
        transition: none;
      }
    `,workbenchSecondaryTab:r`
      display: inline-flex;
      align-items: center;
      justify-content: center;
      /* A plugin entry can be dragged down into the workspace to place its pane,
         so it advertises that rather than looking like a plain button. */
      &[data-plugin-title-control] {
        cursor: grab;
      }
      min-height: 32px;
      padding: ${e.padding.controlBlock}
        ${e.padding.controlInline};
      border: 1px solid transparent;
      border-radius: ${e.radius.control};
      background: transparent;
      color: ${e.color.text.secondary};
      font-family: ${e.font.body};
      font-size: ${e.type.labelSm.size};
      font-weight: ${e.type.labelSm.weight};
      line-height: ${e.type.labelSm.lineHeight};
      letter-spacing: ${e.type.labelSm.tracking};
      cursor: pointer;
      flex: 0 0 auto;
      appearance: none;
      transition: all 0.3s ease;
      &:hover {
        background: ${e.color.state.hover};
        color: ${e.color.text.primary};
      }
      &[data-tsd-selected='true'] {
        background: ${e.color.state.selectionFill};
        border-color: ${e.color.state.selectionFill};
        color: ${e.color.state.selectionText};
      }
      &:focus-visible {
        outline: 2px solid ${e.color.border.focus};
        outline-offset: 2px;
      }
    `,pluginTitleText:r`
      margin: 0;
      color: inherit;
      font-family: ${e.font.body};
      font-size: inherit;
      font-weight: inherit;
      line-height: inherit;
      letter-spacing: inherit;
    `,dragHandle:i=>r`
      position: absolute;
      left: 0;
      ${i==="bottom"?"top":"bottom"}: 0;
      width: 100%;
      height: 5px;
      cursor: row-resize;
      user-select: none;
      touch-action: none;
      z-index: 100000;
      background-color: transparent;
      transition: all 0.3s ease;
      &:hover,
      &:focus-visible {
        background-color: ${e.color.border.control};
      }
      @media (prefers-reduced-motion: reduce) {
        transition: none;
      }
    `,mainCloseBtn:r`
      background: transparent;
      position: fixed;
      z-index: 99999;
      display: inline-flex;
      width: fit-content;
      cursor: pointer;
      appearance: none;
      border: 0;
      align-items: center;
      padding: 0;
      font-size: ${e.type.bodyXs.size};
      cursor: pointer;
      transition: opacity 0.25s ease-out;
      &:hide-until-hover {
        opacity: 0;
        pointer-events: none;
        visibility: hidden;
      }
      &:hide-until-hover:hover {
        opacity: 1;
        pointer-events: auto;
        visibility: visible;
      }
    `,mainCloseBtnDefault:r`
      /* The rainbow mark paints its own circle. Keep the button transparent
         so a theme fill does not frame or wash over it. 56px matches the
         trigger size before the square chip. */
      background: transparent;
      width: 56px;
      height: 56px;
      justify-content: center;
      border-radius: 50%;
      box-shadow:
        inset 0 0 0 1px transparent,
        ${e.shadow.sm};
      /* Never transition left/top: floating mode writes those inline on every
         pointer move, and animating them makes the mark lag then overshoot. */
      transition:
        opacity 0.3s ease,
        box-shadow 0.3s ease,
        scale 0.3s ease;
      & > svg {
        display: block;
        width: 100%;
        height: 100%;
        outline: none;
      }
      /*
       * Hover keeps the rainbow fill: this chip floats over the user's page,
       * so a translucent overlay would muddy the gradient. Hover brings in
       * the edge ring and scales the chip up a touch.
       *
       * It animates the scale property rather than a transform: floating mode
       * sets transform inline to drive the drag, so a transform here would be
       * overridden and never apply.
       */
      &:hover {
        box-shadow:
          inset 0 0 0 1px ${e.color.border.control},
          ${e.shadow.overlay};
        scale: 1.06;
      }
      &:active {
        scale: 0.98;
      }
      @media (prefers-reduced-motion: reduce) {
        transition-property: opacity;
        &:hover,
        &:active {
          scale: 1;
        }
      }
      &:focus-visible {
        outline: 2px solid ${e.color.border.focus};
        outline-offset: 2px;
      }
    `,mainCloseBtnFloating:r`
      /* Floating placement is driven by inline left/top, so don't animate
         position (would fight the drag/throw rAF loop). The hover treatment
         uses box-shadow and scale, both of which are safe to keep. */
      transition:
        opacity 0.3s ease,
        box-shadow 0.3s ease,
        scale 0.3s ease,
        background-color 0.3s ease,
        color 0.3s ease;
      /* Stays a pointer even though it is draggable: the trigger reads as a
         button first, and a grab cursor made it look like a handle. */
      cursor: pointer;
      touch-action: none;
      user-select: none;
    `,mainCloseBtnPosition:i=>r`
        ${i==="top-left"?`top: ${e.space[2]}; left: ${e.space[2]};`:""}
        ${i==="top-right"?`top: ${e.space[2]}; right: ${e.space[2]};`:""}
        ${i==="middle-left"?`top: 50%; left: ${e.space[2]}; transform: translateY(-50%);`:""}
        ${i==="middle-right"?`top: 50%; right: ${e.space[2]}; transform: translateY(-50%);`:""}
        ${i==="bottom-left"?`bottom: ${e.space[2]}; left: ${e.space[2]};`:""}
        ${i==="bottom-right"?`bottom: ${e.space[2]}; right: ${e.space[2]};`:""}
      `,mainCloseBtnAnimation:(i,n)=>i?r`
        opacity: 0;
        pointer-events: none;
        visibility: hidden;
      `:n?r`
              opacity: 0;

              &:hover {
                opacity: 1;
                pointer-events: auto;
                visibility: visible;
              }
            `:r`
              opacity: 1;
              pointer-events: auto;
              visibility: visible;
            `,tabContent:r`
      transition: all 0.2s ease-in-out;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      height: 100%;
      box-sizing: border-box;
      overflow-x: hidden;
    `,pluginsTabContent:r`
      /*
       * A positioning context per pane. Plugins position their own chrome
       * absolutely and assume their own root is the containing block, but a
       * plugin root is often statically positioned — without this, a top-zero
       * offset resolves against the whole Workbench and the plugin paints its
       * controls over our header. With three panes open they would all pile
       * into the same corner.
       */
      position: relative;
      width: 100%;
      height: 100%;
      min-width: 0;
      min-height: 0;
      overflow-y: auto;
      overflow-x: hidden;
      overscroll-behavior: contain;
      ${o}
      background: ${e.color.surface.workspace};
      border-radius: 0 0 ${e.radius.overlay} ${e.radius.overlay};
    `,pluginsEmptyState:r`
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: ${e.gap.control};
      min-width: 0;
      padding: ${se}px;
      text-align: center;
      background: ${e.color.surface.workspace};
    `,pluginsEmptyStateIcon:r`
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      margin-bottom: ${e.space[1]};
      border-radius: 50%;
      background: ${e.color.surface.subtle};
      color: ${e.color.text.muted};
      & svg {
        width: 22px;
        height: 22px;
      }
    `,pluginsEmptyStateTitle:r`
      margin: 0;
      font-family: ${e.font.display};
      font-size: ${e.type.headingPane.size};
      font-weight: ${e.type.headingPane.weight};
      line-height: ${e.type.headingPane.lineHeight};
      color: ${e.color.text.primary};
    `,pluginsEmptyStateHint:r`
      margin: 0;
      max-width: 42ch;
      font-size: ${e.type.bodySm.size};
      font-weight: ${e.type.bodySm.weight};
      line-height: ${e.type.bodySm.lineHeight};
      color: ${e.color.text.secondary};
    `,pluginWorkspace:r`
      position: relative;
      width: 100%;
      height: 100%;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
      background: ${e.color.surface.brand};
    `,pluginSrOnly:r`
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      padding: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
      border: 0;
    `,pluginGroupTabs:r`
      display: flex;
      align-items: stretch;
      gap: ${e.gap.tight};
      height: ${Re}px;
      min-width: 0;
      padding: ${e.space[1]};
      box-sizing: border-box;
      overflow-x: auto;
      overflow-y: hidden;
      white-space: nowrap;
      ${o}
      background: ${e.color.surface.workspace};
      border-radius: ${e.radius.overlay} ${e.radius.overlay} 0 0;
    `,pluginGroupTabItem:r`
      position: relative;
      display: inline-flex;
      align-items: stretch;
      flex: 0 0 auto;
      max-width: 200px;
      background: transparent;
      border: 0;
      border-radius: ${e.radius.control};
      box-sizing: border-box;
      transition: background 0.2s ease;
      &[data-tsd-selected='true'] {
        background: ${e.color.surface.brand};
      }
      &:hover:not([data-tsd-selected='true']) {
        background: ${e.color.state.hover};
      }
      &[data-tsd-held='true'] {
        outline: 2px solid ${e.color.border.focus};
        outline-offset: -2px;
      }
      @media (prefers-reduced-motion: reduce) {
        transition: none;
      }
    `,pluginGroupTabRow:r`
      display: inline-flex;
      align-items: stretch;
      min-width: 0;
    `,pluginGroupTab:r`
      display: inline-flex;
      align-items: center;
      min-width: 0;
      /* Room at the end for the close button, which sits over this one. */
      padding-inline: 8px 28px;
      border: 0;
      border-radius: 0;
      background: transparent;
      color: ${e.color.text.mutedOnBrand};
      font-family: ${e.font.body};
      font-size: ${e.type.bodyXs.size};
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      cursor: grab;
      &[aria-pressed='true'] {
        color: ${e.color.text.primary};
        cursor: default;
      }
    `,pluginGroupTabClose:r`
      position: absolute;
      inset-inline-end: 2px;
      top: 50%;
      transform: translateY(-50%);
      z-index: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      padding: 0;
      border: 0;
      border-radius: 2px;
      background: transparent;
      color: ${e.color.text.mutedOnBrand};
      cursor: pointer;
      &:hover {
        background: ${e.color.state.pressed};
      }
      & svg {
        width: 10px;
        height: 10px;
      }
    `,pluginSplitter:i=>r`
      position: absolute;
      z-index: 20;
      box-sizing: border-box;
      background: transparent;
      cursor: ${i==="row"?"col-resize":"row-resize"};
      touch-action: none;
      user-select: none;
      pointer-events: auto;
      &::after {
        content: '';
        position: absolute;
        pointer-events: none;
        background: transparent;
        border-radius: 999px;
        transition: background-color 0.15s ease;
        ${i==="row"?"top: 8px; bottom: 8px; left: 50%; width: 4px; transform: translateX(-50%);":"left: 8px; right: 8px; top: 50%; height: 4px; transform: translateY(-50%);"}
      }
      &:hover::after,
      &:focus-visible::after {
        background: ${e.color.border.focus};
      }
      @media (prefers-reduced-motion: reduce) {
        &::after {
          transition: none;
        }
      }
      @media (forced-colors: active) {
        &:hover::after,
        &:focus-visible::after {
          background: Highlight;
        }
      }
    `,pluginDragPreview:r`
      position: fixed;
      z-index: 2147483646;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      max-width: 220px;
      height: ${Re}px;
      padding-inline: 10px;
      box-sizing: border-box;
      pointer-events: none;
      border: 1px solid ${e.color.border.focus};
      border-radius: 3px;
      background: ${e.color.surface.brand};
      color: ${e.color.text.primary};
      font-family: ${e.font.body};
      font-size: ${e.type.bodyXs.size};
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      opacity: 0.95;
      /* Sits just off the cursor so it never covers the pointer itself. */
      transform: translate(12px, 12px);
      @media (forced-colors: active) {
        border-color: Highlight;
      }
    `,pluginDraggingCursor:r`
      &,
      & * {
        cursor: grabbing !important;
      }
    `,pluginDropOverlay:r`
      position: absolute;
      z-index: 3;
      pointer-events: none;
      box-sizing: border-box;
      border: 2px solid ${e.color.border.focus};
      background: ${e.color.state.hover};
      @media (forced-colors: active) {
        border-color: Highlight;
      }
    `,pluginPaneSeparator:r`
      flex: 0 0 1px;
      align-self: stretch;
      /* Plugins paint their own surface, which may be lighter or darker than
         ours, so this rule needs a mid tone that shows against both. */
      background: ${e.color.border.control};
      @media (forced-colors: active) {
        background: CanvasText;
      }
    `,settingsGroup:r`
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    `,conditionalSetting:r`
      margin-top: ${e.space[2]};
      margin-inline-start: ${se}px;
      padding: ${e.space[3]};
      border-inline-start: 2px solid ${e.color.border.decorative};
      background-color: ${e.color.surface.subtle};
      border-start-end-radius: ${e.radius.group};
      border-end-end-radius: ${e.radius.group};
    `,settingRow:r`
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;

      @media (max-width: 768px) {
        grid-template-columns: 1fr;
      }
    `,settingsModifiers:r`
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    `,hotkeyTitle:r`
      margin: 0;
      font-family: ${e.font.display};
      font-size: ${e.type.headingCompact.size};
      line-height: ${e.type.headingCompact.lineHeight};
      font-weight: ${e.type.headingCompact.weight};
      color: ${e.color.text.primary};
    `,hotkeyDescription:r`
      margin: 0;
      font-size: ${e.type.bodyXs.size};
      line-height: ${e.type.bodyXs.lineHeight};
      color: ${e.color.text.secondary};
    `,hotkeyResult:r`
      display: flex;
      align-items: center;
      gap: 6px;
      margin: 0;
      font-size: ${e.type.bodyXs.size};
      color: ${e.color.text.secondary};
    `,hotkeyResultKeys:r`
      padding: 1px 6px;
      border: 1px solid ${e.color.border.decorative};
      border-radius: ${e.radius.control};
      background: ${e.color.surface.subtle};
      color: ${e.color.text.primary};
      font-family: ${e.font.mono};
      font-size: 11px;
    `,settingsStack:r`
      display: flex;
      flex-direction: column;
      gap: 1rem;
    `,pluginMarketplace:r`
      position: relative;
      display: flex;
      flex-direction: column;
      font-family: ${e.font.body};
      color: ${e.color.text.primary};
      width: 100%;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      height: 100%;
      min-height: 0;
      overflow: hidden;
      background: ${e.color.surface.workspace};
      animation: ${yr} 0.3s ease;
      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `,pluginMarketplaceScroll:r`
      flex: 1 1 auto;
      min-height: 0;
      min-width: 0;
      box-sizing: border-box;
      overflow-y: auto;
      overscroll-behavior: contain;
      ${o}
      padding: ${se}px;
      @media (max-width: 430px) {
        padding: ${vt}px;
      }
    `,pluginMarketplaceHeader:r`
      margin-bottom: ${se}px;
      padding-bottom: ${e.space[3]};
      border-bottom: 1px solid ${e.color.border.decorative};
    `,pluginMarketplaceTitleRow:r`
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: ${se}px;
      margin-bottom: 0;
      flex-wrap: wrap;
    `,pluginMarketplaceTitleBlock:r`
      display: flex;
      flex-direction: column;
      gap: ${e.gap.tight};
      min-width: 0;
    `,pluginMarketplaceControls:r`
      display: flex;
      align-items: center;
      flex: 1 1 320px;
      width: 100%;
      max-width: 448px;
      min-width: 0;
      margin-left: auto;
    `,pluginMarketplaceTitle:r`
      font-family: ${e.font.display};
      font-size: 1.125rem;
      line-height: 1.3;
      font-weight: 700;
      color: ${e.color.text.primary};
      margin: 0;
      letter-spacing: -0.02em;
    `,pluginMarketplaceDescription:r`
      font-size: ${e.type.bodyXs.size};
      line-height: ${e.type.bodyXs.lineHeight};
      color: ${e.color.text.secondary};
      margin: 0;
      max-width: 72ch;
    `,pluginMarketplaceSearchWrapper:r`
      position: relative;
      display: flex;
      align-items: center;
      flex: 1 1 0%;
      width: auto;
      max-width: 400px;
      min-width: 0;
      @media (max-width: 430px) {
        width: 100%;
        max-width: none;
      }

      svg {
        position: absolute;
        left: 8px;
        width: 14px;
        height: 14px;
        color: ${e.color.text.muted};
        pointer-events: none;
      }
    `,pluginMarketplaceSearch:r`
      width: 100%;
      box-sizing: border-box;
      padding: 5px 10px 5px 28px;
      background: ${e.color.surface.app};
      border: 1px solid ${e.color.border.decorative};
      border-radius: ${e.radius.control};
      color: ${e.color.text.primary};
      font-size: ${e.type.bodyXs.size};
      line-height: ${e.type.bodyXs.lineHeight};
      font-family: ${e.font.body};
      transition: all 0.3s ease;

      &::placeholder {
        color: ${e.color.text.muted};
      }

      &:hover {
        border-color: ${e.color.border.control};
      }

      &:focus {
        outline: none;
        border-color: ${e.color.border.focus};
        background: ${e.color.surface.elevated};
        box-shadow: 0 0 0 2px ${e.color.state.pressed};
      }
      @media (prefers-reduced-motion: reduce) {
        transition: none;
      }
    `,pluginMarketplaceTagsContainer:r`
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: ${e.space[3]};
      padding: 0;
      background: transparent;
      border: 0;
    `,pluginMarketplaceTagButton:r`
      padding: 3px 10px;
      font-size: ${e.type.bodyXs.size};
      line-height: ${e.type.bodyXs.lineHeight};
      font-weight: 500;
      background: ${e.color.surface.subtle};
      border: 1px solid ${e.color.border.decorative};
      border-radius: 999px;
      color: ${e.color.text.secondary};
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        background: ${e.color.state.hover};
        border-color: ${e.color.border.control};
        color: ${e.color.text.primary};
      }
      @media (prefers-reduced-motion: reduce) {
        transition: none;
      }
    `,pluginMarketplaceTagButtonActive:r`
      background: ${e.color.state.selectionFill} !important;
      border-color: ${e.color.state.selectionFill} !important;
      color: ${e.color.state.selectionText} !important;

      &:hover {
        background: ${e.color.state.selectionFill} !important;
        border-color: ${e.color.border.focus} !important;
      }
    `,pluginMarketplaceSettingsButton:r`
      display: flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 auto;
      padding: 5px;
      background: ${e.color.surface.subtle};
      border: 1px solid ${e.color.border.decorative};
      border-radius: ${e.radius.control};
      color: ${e.color.text.secondary};
      cursor: pointer;
      transition: all 0.3s ease;
      margin-left: 6px;

      & svg {
        width: 14px;
        height: 14px;
      }

      &:hover {
        background: ${e.color.state.hover};
        border-color: ${e.color.border.control};
        color: ${e.color.text.primary};
      }
      @media (prefers-reduced-motion: reduce) {
        transition: none;
      }
    `,pluginMarketplaceSettingsPanel:r`
      position: absolute;
      inset-block: 0;
      inset-inline-end: 0;
      width: 320px;
      max-width: 100%;
      box-sizing: border-box;
      background: ${e.color.surface.elevated};
      border-inline-start: 1px solid ${e.color.border.decorative};
      box-shadow: ${e.shadow.overlay};
      z-index: 2;
      display: flex;
      flex-direction: column;
      animation: ${ba} 0.3s ease;
      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `,pluginMarketplaceSettingsPanelHeader:r`
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: ${e.gap.control};
      padding: ${e.space[3]} ${se}px;
      border-bottom: 1px solid ${e.color.border.decorative};
    `,pluginMarketplaceSettingsPanelTitle:r`
      font-family: ${e.font.display};
      font-size: ${e.type.headingCompact.size};
      line-height: ${e.type.headingCompact.lineHeight};
      font-weight: 700;
      color: ${e.color.text.primary};
      margin: 0;
    `,pluginMarketplaceSettingsPanelClose:r`
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.5rem;
      background: transparent;
      border: none;
      color: ${e.color.text.secondary};
      cursor: pointer;
      border-radius: 0.375rem;
      transition: all 0.3s ease;

      &:hover {
        background: ${e.color.state.hover};
        color: ${e.color.text.primary};
      }
    `,pluginMarketplaceSettingsPanelContent:r`
      flex: 1;
      min-height: 0;
      padding: ${se}px;
      overflow-y: auto;
      overscroll-behavior: contain;
      ${o}
    `,pluginMarketplaceGrid:r`
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
      gap: ${e.gap.section};
      animation: ${ya} 0.4s ease;
      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `,pluginMarketplaceCard:r`
      background: ${e.color.surface.elevated};
      border: 1px solid ${e.color.border.decorative};
      border-radius: ${e.radius.overlay};
      padding: ${se}px;
      display: flex;
      flex-direction: column;
      gap: ${e.gap.section};
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;

      /* Cards stay grounded: hover raises the shadow a step instead of lifting
         the card off the page. */
      &:hover {
        border-color: ${e.color.border.control};
        box-shadow: ${e.shadow.sm};
      }
      @media (prefers-reduced-motion: reduce) {
        transition: none;
      }
    `,pluginMarketplaceCardIcon:r`
      width: 32px;
      height: 32px;
      flex: 0 0 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: ${e.color.surface.subtle};
      border: 1px solid ${e.color.border.decorative};
      border-radius: ${e.radius.group};
      color: ${e.color.text.secondary};

      svg {
        width: 16px;
        height: 16px;
      }
    `,pluginMarketplaceCardHeader:r`
      flex: 1;
    `,pluginMarketplaceCardTitle:r`
      font-family: ${e.font.display};
      font-size: ${e.type.bodySm.size};
      line-height: ${e.type.bodySm.lineHeight};
      font-weight: 700;
      color: ${e.color.text.primary};
      /* Room on the trailing side so a long name never runs under the badge. */
      margin: 0 72px 4px 0;
    `,pluginMarketplaceCardPackageBadge:r`
      margin-top: 4px;
      margin-bottom: 8px;
      font-size: 0.6875rem;
      font-family: ${e.font.mono};
      color: ${e.color.text.muted};
      padding: 0;
      word-break: break-all;
      display: inline-block;
    `,pluginMarketplaceCardDescriptionText:r`
      margin-top: 0;
      font-size: ${e.type.bodyXs.size};
      line-height: ${e.type.bodySm.lineHeight};
      color: ${e.color.text.secondary};
    `,pluginMarketplaceCardVersionInfo:r`
      margin-top: 8px;
      font-size: 0.6875rem;
      font-family: ${e.font.mono};
    `,pluginMarketplaceCardVersionSatisfied:r`
      color: ${e.color.status.success.text};
    `,pluginMarketplaceCardVersionUnsatisfied:r`
      color: ${e.color.status.error.text};
    `,pluginMarketplaceCardDocsLink:r`
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      font-size: 0.75rem;
      color: ${e.color.text.link};
      text-decoration: none;
      margin-top: 0.5rem;
      transition: all 0.3s ease;

      &:hover {
        color: ${e.color.text.link};
        text-decoration: underline;
      }

      svg {
        width: 12px;
        height: 12px;
      }
    `,pluginMarketplaceCardTags:r`
      display: flex;
      flex-wrap: wrap;
      gap: 0.375rem;
      margin-top: 0.75rem;
    `,pluginMarketplaceCardTag:r`
      font-size: 0.6875rem;
      font-weight: 500;
      padding: 0.25rem 0.5rem;
      background: ${e.color.surface.subtle};
      border: 1px solid ${e.color.border.decorative};
      border-radius: 999px;
      color: ${e.color.text.secondary};
    `,pluginMarketplaceCardImage:r`
      width: 28px;
      height: 28px;
      object-fit: contain;
    `,pluginMarketplaceNewBanner:r`
      display: inline-block;
      vertical-align: middle;
      margin-inline-start: 6px;
      background-color: ${e.color.status.success.subtleFill};
      color: ${e.color.status.success.text};
      padding: 1px 6px;
      font-family: ${e.font.body};
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      border-radius: 999px;
      letter-spacing: 0.05em;
    `,pluginMarketplaceCardFeatured:r`
      border-color: ${e.color.border.control};
    `,pluginMarketplaceCardActive:r`
      border-inline-start: 3px solid ${e.color.status.success.border};
    `,pluginMarketplaceCardStatus:r`
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: ${e.color.status.success.text};
      animation: ${xr} 0.3s ease;

      svg {
        width: 18px;
        height: 18px;
        animation: ${xr} 120ms ease-out;
      }
    `,pluginMarketplaceCardSpinner:r`
      width: 18px;
      height: 18px;
      border: 2px solid ${e.color.border.decorative};
      border-top-color: ${e.color.status.info.border};
      border-radius: 50%;
      animation: ${xa} 0.8s linear infinite;
    `,pluginMarketplaceCardStatusText:r`
      font-size: 0.875rem;
      font-weight: 600;
    `,pluginMarketplaceCardStatusTextError:r`
      font-size: 0.875rem;
      font-weight: 600;
      color: ${e.color.status.error.text};
    `,pluginMarketplaceEmpty:r`
      padding: 3rem 2rem;
      text-align: center;
      background: ${e.color.surface.elevated};
      border: 2px dashed ${e.color.border.control};
      border-radius: 0.75rem;
      animation: ${yr} 0.3s ease;
    `,pluginMarketplaceEmptyText:r`
      font-size: 0.95rem;
      color: ${e.color.text.secondary};
      margin: 0;
      line-height: 1.6;
    `,pluginMarketplaceSection:r`
      margin-bottom: ${se*1.5}px;

      &:last-child {
        margin-bottom: 0;
      }
    `,pluginMarketplaceSectionHeader:r`
      margin-bottom: ${e.gap.section};
      padding: 0 0 6px;
      display: flex;
      align-items: center;
      gap: ${e.gap.tight};
      cursor: pointer;
      user-select: none;
      background: transparent;
      border: 0;
      border-bottom: 1px solid ${e.color.border.decorative};
      border-radius: 0;
      transition: all 0.3s ease;

      &:hover {
        border-bottom-color: ${e.color.border.control};
      }
      &:hover h3 {
        color: ${e.color.text.primary};
      }
      @media (prefers-reduced-motion: reduce) {
        transition: none;
      }
    `,pluginMarketplaceSectionContent:r`
      display: flex;
      flex-direction: column;
      gap: ${e.gap.sectionLarge};
    `,pluginMarketplaceSectionHeaderLeft:r`
      display: flex;
      align-items: center;
      gap: 0.5rem;
    `,pluginMarketplaceSectionChevron:r`
      width: 18px;
      height: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${e.color.text.secondary};
      transition: transform 0.2s ease;
    `,pluginMarketplaceSectionChevronCollapsed:r`
      transform: rotate(-90deg);
    `,pluginMarketplaceSectionTitle:r`
      font-family: ${e.font.display};
      font-size: ${e.type.headingPane.size};
      line-height: ${e.type.headingPane.lineHeight};
      font-weight: 700;
      color: ${e.color.text.secondary};
      margin: 0;
      display: flex;
      align-items: center;
      gap: ${e.gap.control};
      transition: all 0.3s ease;
      @media (prefers-reduced-motion: reduce) {
        transition: none;
      }
    `,pluginMarketplaceFeatureBanner:r`
      margin-top: 0;
      padding: ${e.space[3]} ${se}px;
      background: ${e.color.surface.brand};
      border-radius: ${e.radius.overlay};
      border: 1px solid ${e.color.border.decorative};
      border-inline-start: 3px solid ${e.color.state.selectionFill};
      box-shadow: none;
    `,pluginMarketplaceFeatureBannerContent:r`
      display: flex;
      flex-direction: column;
      gap: ${e.gap.control};
      align-items: flex-start;
    `,pluginMarketplaceFeatureBannerTitle:r`
      font-family: ${e.font.display};
      font-size: ${e.type.headingCompact.size};
      line-height: ${e.type.headingCompact.lineHeight};
      font-weight: 700;
      color: ${e.color.text.primary};
      margin: 0;
      display: flex;
      align-items: center;
      gap: 6px;
    `,pluginMarketplaceFeatureBannerIcon:r`
      width: 14px;
      height: 14px;
      display: inline-flex;
      color: ${e.color.text.secondary};
    `,pluginMarketplaceFeatureBannerText:r`
      font-size: ${e.type.bodyXs.size};
      color: ${e.color.text.mutedOnBrand};
      line-height: ${e.type.bodySm.lineHeight};
      max-width: 78ch;
      margin: 0;
    `,pluginMarketplaceFeatureBannerButton:r`
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      background: ${e.color.state.selectionFill};
      color: ${e.color.state.selectionText};
      font-weight: 600;
      font-size: ${e.type.bodyXs.size};
      border-radius: ${e.radius.control};
      border: none;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      align-self: flex-start;
      box-shadow: none;

      &:hover {
        opacity: 0.85;
      }
      &:focus-visible {
        outline: 2px solid ${e.color.border.focus};
        outline-offset: 2px;
      }
      @media (prefers-reduced-motion: reduce) {
        transition: none;
      }
    `,pluginMarketplaceFeatureBannerButtonIcon:r`
      width: 14px;
      height: 14px;
    `,pluginMarketplaceCardDisabled:r`
      opacity: 0.6;
      filter: grayscale(0.3);
      cursor: not-allowed;

      &:hover {
        transform: none;
        box-shadow: none;
      }
    `,pluginMarketplaceCardBadge:r`
      position: absolute;
      top: ${se}px;
      right: ${se}px;
      padding: 1px 6px;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      border-radius: 999px;
      letter-spacing: 0.05em;
    `,pluginMarketplaceCardBadgeInstall:r`
      background: ${e.color.status.success.subtleFill};
      color: ${e.color.status.success.text};
    `,pluginMarketplaceCardBadgeActive:r`
      background: ${e.color.status.success.subtleFill};
      color: ${e.color.status.success.text};
    `,pluginMarketplaceCardBadgeAdd:r`
      background: ${e.color.status.info.subtleFill};
      color: ${e.color.status.info.text};
    `,pluginMarketplaceCardBadgeBlocked:r`
      background: ${e.color.status.warning.subtleFill};
      color: ${e.color.status.warning.text};
    `,pluginMarketplaceCardBadgeRequires:r`
      background: ${e.color.status.neutral.subtleFill};
      color: ${e.color.status.neutral.text};
    `,pluginMarketplaceButtonInstalled:r`
      opacity: 0.5;
    `}};function ne(){const{theme:t}=ut(),[e,r]=F(wr(t()));return G(()=>{r(wr(t()))}),e}var wa=$('<svg xmlns=http://www.w3.org/2000/svg viewBox="0 0 18 18"fill=none aria-hidden=true width=18 height=18><circle cx=9 cy=9 r=9 fill-opacity=0.99></circle><path d="M11.223 13.665C10.5529 13.665 10.1862 13.8488 9.89289 13.9958C9.63954 14.1227 9.43953 14.2229 8.99949 14.2229C8.55946 14.2229 8.35944 14.1227 8.10609 13.9958C7.81274 13.8488 7.44604 13.665 6.77599 13.665C6.10594 13.665 5.73925 13.8488 5.44589 13.9958C5.19254 14.1227 4.99252 14.2229 4.55249 14.2229V15.1984C5.22254 15.1984 5.58924 15.0146 5.88259 14.8677C6.13594 14.7407 6.33596 14.6405 6.77599 14.6405C7.21602 14.6405 7.41604 14.7407 7.66939 14.8677C7.96275 15.0146 8.32944 15.1984 8.99949 15.1984C9.66954 15.1984 10.0362 15.0146 10.3296 14.8677C10.5829 14.7407 10.783 14.6405 11.223 14.6405C11.663 14.6405 11.863 14.7407 12.1164 14.8677C12.4097 15.0146 12.7764 15.1984 13.4465 15.1984V14.2229C13.0065 14.2229 12.8064 14.1227 12.5531 13.9958C12.2597 13.8488 11.893 13.665 11.223 13.665Z"fill=#171717></path><path d="M12.5534 12.1082C12.26 11.9612 11.8933 11.7775 11.2233 11.7775C10.5532 11.7775 10.1865 11.9612 9.89316 12.1082C9.81648 12.1449 9.74648 12.1817 9.67314 12.2117C9.61647 12.1616 9.58313 12.0982 9.5798 12.0313L9.42312 6.80995L11.5433 8.72747C12.05 9.18513 12.82 8.59718 12.5067 7.98919C12.3333 7.65513 12.1 7.34445 11.8066 7.08054C11.3533 6.66964 10.8132 6.4191 10.2398 6.30886H12.83C13.5168 6.30886 13.6934 5.33674 13.0434 5.11292C12.6567 4.98263 12.2433 4.90914 11.8133 4.90914C11.0266 4.90914 10.2965 5.153 9.68647 5.5639L11.5433 3.88357C12.05 3.4259 11.5433 2.59743 10.9099 2.84798C10.5599 2.98828 10.2298 3.18872 9.93649 3.45597C9.47646 3.87355 9.16643 4.39802 8.99975 4.96927C8.83308 4.39802 8.52305 3.87355 8.06302 3.45597C7.76966 3.19206 7.43964 2.98828 7.08961 2.84798C6.45623 2.59743 5.94952 3.4259 6.45623 3.88357L8.31304 5.5639C7.70632 5.153 6.97627 4.90914 6.18621 4.90914C5.75618 4.90914 5.34281 4.97929 4.95612 5.11292C4.30607 5.3334 4.48608 6.30886 5.16947 6.30886H7.75966C7.18962 6.4191 6.64624 6.67298 6.19288 7.08054C5.89952 7.34445 5.66617 7.65179 5.49282 7.98919C5.17947 8.59384 5.94952 9.18179 6.45623 8.72747L8.54639 6.84002L8.38971 12.0347C8.38971 12.0982 8.35304 12.1583 8.30637 12.2084C8.2397 12.1783 8.17636 12.1483 8.10635 12.1115C7.813 11.9645 7.4463 11.7808 6.77625 11.7808C6.1062 11.7808 5.73951 11.9645 5.44615 12.1115C5.1928 12.2385 4.99279 12.3387 4.55275 12.3387V13.3141C5.2228 13.3141 5.5895 13.1304 5.88285 12.9834C6.13621 12.8565 6.33622 12.7563 6.77625 12.7563C7.21629 12.7563 7.4163 12.8565 7.66965 12.9834C7.96301 13.1304 8.3297 13.3141 8.99975 13.3141C9.66981 13.3141 10.0365 13.1304 10.3299 12.9834C10.5832 12.8565 10.7832 12.7563 11.2233 12.7563C11.6633 12.7563 11.8633 12.8565 12.1167 12.9834C12.41 13.1304 12.7767 13.3141 13.4468 13.3141V12.3387C13.0067 12.3387 12.8067 12.2385 12.5534 12.1115V12.1082Z"fill=#171717></path><defs><linearGradient x1=8 y1=0 x2=8 y2=18 gradientUnits=userSpaceOnUse><stop stop-color=#FF5F5F></stop><stop offset=0.344449 stop-color=#FFA05C></stop><stop offset=0.733354 stop-color=#FFF27C></stop><stop offset=1 stop-color=#74DCFF>'),ka=()=>{const t=`tsd-trigger-mark-${at()}`;return(()=>{var e=wa(),r=e.firstChild,o=r.nextSibling,i=o.nextSibling,n=i.nextSibling,d=n.firstChild,a=d.firstChild,u=a.nextSibling,l=u.nextSibling;return l.nextSibling,P(r,"fill",`url(#${t})`),P(d,"id",t),e})()},$a=$("<div>"),Ca=$('<button type=button data-tsd-control aria-label="Open TanStack Devtools">'),Sa=.95,kr=.5,$r=.1,_a=4,Ta=.5,De=(t,e,r)=>Math.max(e,Math.min(r,t)),Cr=(t,e,r,o)=>{let i=t+e,n=e*Sa;return i<=r?(i=r,n=-n*kr):i>=o&&(i=o,n=-n*kr),{pos:i,vel:n}},Ma=t=>{const{settings:e,setSettings:r}=Ae(),[o,i]=F(),[n,d]=F(),[a,u]=F(e().triggerCoords??null),l=ne(),s=Y(()=>e().triggerMode==="floating"),c=Y(()=>Te(l().mainCloseBtn,(!s()||!a())&&l().mainCloseBtnPosition(e().position),!e().customTrigger&&l().mainCloseBtnDefault,l().mainCloseBtnAnimation(t.isOpen(),e().hideUntilHover),s()&&l().mainCloseBtnFloating)),g=_=>{const D=parseFloat(getComputedStyle(_).getPropertyValue("--tsrd-font-size"));return(Number.isFinite(D)?D:16)*Ta},h=_=>{const D=g(_),O=_.getBoundingClientRect();return{minX:D,minY:D,maxX:window.innerWidth-O.width-D,maxY:window.innerHeight-O.height-D}};let p=!1,y=!1,x=0,k=0,M=0,R=0,H=0,J=0,Q=0,ie=0,N=0,q;const le=()=>{q!==void 0&&(cancelAnimationFrame(q),q=void 0)},A=()=>r({triggerCoords:a()??void 0}),U=()=>{le();const _=()=>{const D=n(),O=a();if(!D||!O){q=void 0;return}const re=h(D),me=Cr(O.x,ie,re.minX,re.maxX),ve=Cr(O.y,N,re.minY,re.maxY);ie=me.vel,N=ve.vel,u({x:me.pos,y:ve.pos}),Math.hypot(ie,N)>$r?q=requestAnimationFrame(_):(q=void 0,A())};q=requestAnimationFrame(_)},B=_=>{if(!s()||_.button!==0)return;const D=n(),O=a();!D||!O||(le(),p=!0,y=!1,D.setPointerCapture(_.pointerId),x=_.clientX,k=_.clientY,M=O.x,R=O.y,H=_.clientX,J=_.clientY,Q=_.timeStamp,ie=0,N=0,_.preventDefault())},K=_=>{if(!p)return;_.preventDefault();const D=n();if(!D)return;const O=_.clientX-x,re=_.clientY-k;Math.hypot(O,re)>_a&&(y=!0);const me=h(D);u({x:De(M+O,me.minX,me.maxX),y:De(R+re,me.minY,me.maxY)});const ve=_.timeStamp-Q;ve>0&&(ie=(_.clientX-H)/ve*16,N=(_.clientY-J)/ve*16),H=_.clientX,J=_.clientY,Q=_.timeStamp},ee=(_,D)=>{if(!p)return;p=!1;const O=n();O?.hasPointerCapture(_.pointerId)&&O.releasePointerCapture(_.pointerId),_.timeStamp-Q>50&&(ie=0,N=0),D&&y&&Math.hypot(ie,N)>$r?U():A()},ae=_=>ee(_,!0),de=_=>ee(_,!1),te=()=>{if(y){y=!1;return}t.setIsOpen(!t.isOpen())};return G(()=>{if(!s())return;const _=n();_&&Fr(()=>{const D=a();if(!D){const re=_.getBoundingClientRect();u({x:re.left,y:re.top});return}const O=h(_);u({x:De(D.x,O.minX,O.maxX),y:De(D.y,O.minY,O.maxY)})})}),G(()=>{if(!s())return;const _=()=>{const D=n(),O=a();if(!D||!O)return;const re=h(D);u({x:De(O.x,re.minX,re.maxX),y:De(O.y,re.minY,re.maxY)}),A()};window.addEventListener("resize",_),ce(()=>window.removeEventListener("resize",_))}),ce(le),G(()=>{const _=e().customTrigger,D=o();_&&D&&_(D,{theme:e().theme})}),v(W,{get when(){return!e().triggerHidden},get children(){var _=Ca();return _.addEventListener("pointercancel",de),_.$$pointerup=ae,_.$$pointermove=K,_.$$pointerdown=B,_.$$click=te,ye(d,_),m(_,v(W,{get when(){return e().customTrigger},get fallback(){return v(ka,{})},get children(){var D=$a();return ye(i,D),D}})),C(D=>{var O=c(),re=s()&&a()?{left:`${a().x}px`,top:`${a().y}px`,right:"auto",bottom:"auto",transform:"none"}:void 0;return O!==D.e&&f(_,D.e=O),D.t=tt(_,re,D.t),D},{e:void 0,t:void 0}),_}})};fe(["click","pointerdown","pointermove","pointerup"]);var Ia=$("<nav data-workbench-secondary-tabs data-tsd-surface>"),Pa=$("<button type=button data-testid=workbench-collapse-toggle data-tsd-control><span aria-hidden=true>"),Aa=$("<button type=button data-workbench-secondary-tab data-tsd-control>"),go=t=>{const e=ne(),{isCollapsed:r}=gt();return(()=>{var o=Ia();return m(o,()=>t.children),C(i=>{var n=t.ariaLabel,d=t.dataTestId,a=r()?"true":void 0,u=r()||void 0,l=r()?"true":void 0,s=`${e().workbenchSecondaryTabs(r())} tsd-workbench-secondary-tabs`;return n!==i.e&&P(o,"aria-label",i.e=n),d!==i.t&&P(o,"data-testid",i.t=d),a!==i.a&&P(o,"data-collapsed",i.a=a),u!==i.o&&(o.inert=i.o=u),l!==i.i&&P(o,"aria-hidden",i.i=l),s!==i.n&&f(o,i.n=s),i},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),o})()},Ea=()=>{const t=ne(),{isCollapsed:e,toggleCollapsed:r}=gt(),o=()=>`${e()?"Show":"Hide"} the plugin and section tabs`;return(()=>{var i=Pa(),n=i.firstChild;return Ie(i,"click",r,!0),m(n,v(Jr,{})),C(d=>{var a=o(),u=o(),l=!e(),s=t().workbenchCollapseToggle(e()),c=t().workbenchCollapseIcon,g=e()?"rotate(0deg)":"rotate(180deg)";return a!==d.e&&P(i,"aria-label",d.e=a),u!==d.t&&P(i,"title",d.t=u),l!==d.a&&P(i,"aria-expanded",d.a=l),s!==d.o&&f(i,d.o=s),c!==d.i&&f(n,d.i=c),g!==d.n&&oe(n,"transform",d.n=g),d},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),i})()},Rt=t=>{const e=ne();return(()=>{var r=Aa();return Ie(r,"click",t.onClick,!0),r.$$pointerdown=o=>t.onPointerDown?.(o),r.addEventListener("focus",o=>o.currentTarget.scrollIntoView({block:"nearest",inline:"nearest"})),m(r,()=>t.children),C(o=>{var i=t.ariaCurrent,n=t.ariaPressed,d=t.ariaLabelledBy,a=t.pluginTitleControl?"":void 0,u=t.selected?"true":void 0,l=e().workbenchSecondaryTab;return i!==o.e&&P(r,"aria-current",o.e=i),n!==o.t&&P(r,"aria-pressed",o.t=n),d!==o.a&&P(r,"aria-labelledby",o.a=d),a!==o.o&&P(r,"data-plugin-title-control",o.o=a),u!==o.i&&P(r,"data-tsd-selected",o.i=u),l!==o.n&&f(r,o.n=l),o},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),r})()};fe(["click","pointerdown"]);var Da=$("<div data-testid=tanstack-devtools-panel data-tsd-surface style=max-inline-size:100%;inset-inline:0px;box-sizing:border-box><div data-testid=devtools-drawer-content>"),Ra=t=>{const e=ne(),{height:r}=Ft(),{settings:o}=Ae(),i=st(),n=()=>i().pipWindow??(typeof window>"u"?null:window),d=()=>{const g=n();return g?g.document.documentElement.clientWidth||g.innerWidth:0},[a,u]=F(d());G(()=>{const g=n();if(!g)return;const h=g.document.documentElement,p=()=>{u(h.clientWidth||g.innerWidth)};p(),g.addEventListener("resize",p);const y=g.ResizeObserver??globalThis.ResizeObserver,x=y?new y(p):null;x?.observe(h),ce(()=>{g.removeEventListener("resize",p),x?.disconnect()})});const l=()=>i().pipWindow===null,s=()=>i().pipWindow?"100vh":`${r()}px`,c=()=>!l()||t.isOpen()?"translateY(0px)":o().panelLocation==="top"?"translateY(-100%)":"translateY(100%)";return(()=>{var g=Da(),h=g.firstChild;return P(g,"id",lt),m(h,()=>t.children),m(g,(()=>{var p=Z(()=>!!t.hasSubheader());return()=>p()?v(Ea,{}):null})(),null),C(p=>{var y=String(t.isOpen()),x=String(t.isCollapsed()),k=s(),M=l()&&a()>0?`${a()}px`:"100%",R=c(),H=s(),J=Te(e().devtoolsPanelContainer(o().panelLocation,!!i().pipWindow),e().devtoolsPanelContainerVisibility(t.isOpen()),e().devtoolsPanelContainerResizing(t.isResizing)),Q=e().devtoolsDrawerContent;return y!==p.e&&P(g,"data-open",p.e=y),x!==p.t&&P(g,"data-subheader-collapsed",p.t=x),k!==p.a&&oe(g,"height",p.a=k),M!==p.o&&oe(g,"inline-size",p.o=M),R!==p.i&&oe(g,"transform",p.i=R),H!==p.n&&oe(g,"--tsd-main-panel-height",p.n=H),J!==p.s&&f(g,p.s=J),Q!==p.h&&f(h,p.h=Q),p},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),g})()},za=$("<div data-testid=tanstack-devtools-content-panel data-tsd-surface style=flex-direction:column>"),La=$('<div data-testid=tsd-resize-handle data-tsd-control data-tsd-separator=resize role=separator aria-orientation=horizontal aria-label="Resize TanStack Devtools panel"tabindex=0>'),Ba=t=>{const e=ne(),{settings:r}=Ae(),{height:o}=Ft(),i=st(),n=()=>Math.floor(window.innerHeight*Eo),d=()=>Math.min(n(),Math.max(Je,Math.round(o()))),a=u=>{const l=u.shiftKey?50:10,s=r().panelLocation==="bottom"&&u.key==="ArrowUp"||r().panelLocation==="top"&&u.key==="ArrowDown",c=r().panelLocation==="bottom"&&u.key==="ArrowDown"||r().panelLocation==="top"&&u.key==="ArrowUp";let g;s&&(g=d()+l),c&&(g=d()-l),u.key==="Home"&&(g=Je),u.key==="End"&&(g=n()),g!==void 0&&(u.preventDefault(),t.handleHeightChange?.(Math.min(n(),g)))};return(()=>{var u=za(),l=t.ref;return typeof l=="function"?ye(l,u):t.ref=u,m(u,(()=>{var s=Z(()=>!!(t.handleDragStart&&i().pipWindow===null));return()=>s()?(()=>{var c=La();return c.$$keydown=a,Ie(c,"mousedown",t.handleDragStart,!0),P(c,"aria-valuemin",Je),C(g=>{var h=e().dragHandle(r().panelLocation),p=n(),y=d();return h!==g.e&&f(c,g.e=h),p!==g.t&&P(c,"aria-valuemax",g.t=p),y!==g.a&&P(c,"aria-valuenow",g.a=y),g},{e:void 0,t:void 0,a:void 0}),c})():null})(),null),m(u,()=>t.children,null),C(()=>f(u,e().devtoolsPanel)),u})()};fe(["mousedown","keydown"]);var Oa=$("<div><h4></h4><p></p><div></div><p>Final shortcut is <kbd>"),Na={Shift:"Shift",Alt:"Alt",Meta:"Meta",Control:"Control",CtrlOrMeta:"Ctrl Or Meta"},Sr=t=>{const e=ne(),r=d=>{if(t.hotkey.includes(d))t.onHotkeyChange(t.hotkey.filter(a=>a!==d));else{const a=t.hotkey.filter(l=>t.modifiers.includes(l)),u=t.hotkey.filter(l=>!t.modifiers.includes(l));t.onHotkeyChange([...a,d,...u])}},o=()=>t.hotkey.filter(d=>!t.modifiers.includes(d)).join("+"),i=d=>{const a=s=>{if(s.length===1)return[jt(s)];const c=[];for(const g of s){const h=jt(g);c.includes(h)||c.push(h)}return c},u=t.hotkey.filter(s=>t.modifiers.includes(s)),l=d.split("+").flatMap(s=>a(s)).filter(Boolean);t.onHotkeyChange([...u,...l])},n=()=>t.hotkey.join(" + ");return(()=>{var d=Oa(),a=d.firstChild,u=a.nextSibling,l=u.nextSibling,s=l.nextSibling,c=s.firstChild,g=c.nextSibling;return m(a,()=>t.title),m(u,()=>t.description),m(l,v(W,{keyed:!0,get when(){return t.hotkey},get children(){return t.modifiers.map(h=>{const p=t.hotkey.includes(h);return v(Qr,{variant:"secondary","aria-pressed":p,onclick:()=>r(h),outline:!p,get children(){return Na[h]||h}})})}})),m(d,v(Yr,{label:"Key",description:"Use '+' to combine keys (e.g., 'a+b' or 'd'). This will be used with the enabled modifiers from above",placeholder:"a",get value(){return o()},onChange:i}),s),m(g,n),C(h=>{var p=e().settingsGroup,y=e().hotkeyTitle,x=e().hotkeyDescription,k=e().settingsModifiers,M=e().hotkeyResult,R=e().hotkeyResultKeys;return p!==h.e&&f(d,h.e=p),y!==h.t&&f(a,h.t=y),x!==h.a&&f(u,h.a=x),k!==h.o&&f(l,h.o=k),M!==h.i&&f(s,h.i=M),R!==h.n&&f(g,h.n=R),h},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),d})()},Ge=$("<div>"),Ha=$("<div><div>"),Fa=$("<div data-testid=settings-workspace data-tsd-surface style=height:100%;min-height:0px>"),Xa=()=>{const{setSettings:t,settings:e}=Ae(),r=ne(),o=["CtrlOrMeta","Alt","Shift"];return(()=>{var i=Fa();return m(i,v(eo,{withPadding:!0,get children(){return[v(Le,{get children(){return[v(je,{get children(){return[v(We,{get children(){return v(Bn,{})}}),"General"]}}),v(Be,{children:"Configure general behavior of the devtools panel."}),(()=>{var n=Ge();return m(n,v(Xe,{label:"Default open",description:"Automatically open the devtools panel when the page loads",onChange:()=>t({defaultOpen:!e().defaultOpen}),get checked(){return e().defaultOpen}}),null),m(n,v(Xe,{label:"Hide trigger until hovered",description:"Keep the devtools trigger button hidden until you hover over its area",onChange:()=>t({hideUntilHover:!e().hideUntilHover}),get checked(){return e().hideUntilHover}}),null),m(n,v(Xe,{label:"Completely hide trigger",description:"Completely removes the trigger from the DOM (you can still open it with the hotkey)",onChange:()=>t({triggerHidden:!e().triggerHidden}),get checked(){return e().triggerHidden}}),null),m(n,v(Ue,{label:"Theme",options:[{label:"Dark",value:"dark"},{label:"Light",value:"light"}],get value(){return e().theme},onChange:d=>t({theme:d})}),null),C(()=>f(n,r().settingsGroup)),n})()]}}),v(Le,{get children(){return[v(je,{get children(){return[v(We,{get children(){return v(Hn,{})}}),"URL Configuration"]}}),v(Be,{children:"Control when devtools are available based on URL parameters."}),(()=>{var n=Ge();return m(n,v(Xe,{label:"Require URL Flag",description:"Only show devtools when a specific URL parameter is present",get checked(){return e().requireUrlFlag},onChange:d=>t({requireUrlFlag:d})}),null),m(n,v(W,{get when(){return e().requireUrlFlag},get children(){var d=Ge();return m(d,v(Yr,{label:"URL flag",description:"Enter the URL parameter name (for example, 'debug' for ?debug=true)",placeholder:"debug",get value(){return e().urlFlag},onChange:a=>t({urlFlag:a})})),C(()=>f(d,r().conditionalSetting)),d}}),null),C(()=>f(n,r().settingsGroup)),n})()]}}),v(Le,{get children(){return[v(je,{get children(){return[v(We,{get children(){return v(On,{})}}),"Keyboard"]}}),v(Be,{children:"Customize keyboard shortcuts for quick access."}),(()=>{var n=Ge();return m(n,v(Sr,{title:"Open/Close Devtools",description:"Hotkey to open/close devtools",get hotkey(){return e().openHotkey},modifiers:o,onHotkeyChange:d=>t({openHotkey:d})}),null),m(n,v(Sr,{title:"Source Inspector",description:"Hotkey to open source inspector",get hotkey(){return e().inspectHotkey},modifiers:o,onHotkeyChange:d=>t({inspectHotkey:d})}),null),C(()=>f(n,r().settingsStack)),n})()]}}),v(Le,{get children(){return[v(je,{get children(){return[v(We,{get children(){return v(Nn,{})}}),"Position"]}}),v(Be,{children:"Adjust the position of the trigger button and devtools panel."}),(()=>{var n=Ha(),d=n.firstChild;return m(n,v(Ue,{label:"Trigger Mode",description:"Fixed anchors the trigger to a corner. Floating lets you drag and throw it.",get value(){return e().triggerMode},options:[{label:"Fixed",value:"fixed"},{label:"Floating",value:"floating"}],onChange:a=>t({triggerMode:a})}),d),m(d,v(W,{get when(){return e().triggerMode==="fixed"},get children(){return v(Ue,{label:"Trigger Position",options:[{label:"Bottom Right",value:"bottom-right"},{label:"Bottom Left",value:"bottom-left"},{label:"Top Right",value:"top-right"},{label:"Top Left",value:"top-left"},{label:"Middle Right",value:"middle-right"},{label:"Middle Left",value:"middle-left"}],get value(){return e().position},onChange:a=>t({position:a})})}}),null),m(d,v(Ue,{label:"Panel Position",get value(){return e().panelLocation},options:[{label:"Top",value:"top"},{label:"Bottom",value:"bottom"}],onChange:a=>t({panelLocation:a})}),null),C(a=>{var u=r().settingsGroup,l=r().settingRow;return u!==a.e&&f(n,a.e=u),l!==a.t&&f(d,a.t=l),a},{e:void 0,t:void 0}),n})()]}})]}})),i})()},qa=t=>{if(t.status==="installing")return"Installing...";if(t.status==="success")return"Installed!";if(t.status==="error")return"Error";switch(t.actionType){case"install":return"Install";case"install-devtools":return"Install Devtools";case"add-to-devtools":return"Add to Devtools";case"requires-package":return`Requires ${t.requiredPackageName}`;case"wrong-framework":return"Different Framework";case"already-installed":return"Already Installed";case"bump-version":return"Bump Version";case"version-mismatch":return"Version Mismatch";default:return"Install"}},Ua=t=>t.actionType==="requires-package"||t.actionType==="wrong-framework"||t.actionType==="version-mismatch"?"danger":t.actionType==="bump-version"?"warning":t.actionType==="already-installed"?"secondary":"primary",ja=(t,e)=>{const r=e(),o=r.pluginMarketplaceCardBadge;switch(t.actionType){case"install":case"install-devtools":return`${o} ${r.pluginMarketplaceCardBadgeInstall}`;case"add-to-devtools":return`${o} ${r.pluginMarketplaceCardBadgeAdd}`;case"already-installed":return`${o} ${r.pluginMarketplaceCardBadgeActive}`;case"bump-version":case"version-mismatch":return`${o} ${r.pluginMarketplaceCardBadgeBlocked}`;case"requires-package":case"wrong-framework":return`${o} ${r.pluginMarketplaceCardBadgeRequires}`;default:return o}},Wa=t=>{switch(t.actionType){case"install":case"install-devtools":return"Available";case"add-to-devtools":return"Installed";case"already-installed":return"Active";case"version-mismatch":return"Incompatible";case"requires-package":return"Unavailable";case"wrong-framework":return"Other Framework";default:return""}},Ka=$("<img>"),Va=$("<span>New"),Ya=$("<span>v<!> • min v"),Ga=$("<p>"),Za=$('<a target=_blank rel="noopener noreferrer">Documentation '),_r=$("<div>"),Ja=$("<div data-tsd-surface style=position:relative><span></span><div></div><div><h3></h3><p></p><p>"),Qa=$("<span>v<!> • requires v<!>+"),Tr=$("<span>"),es=$("<span>Installing..."),ts=$("<span>Installed!"),rs=$("<div role=status>"),os=t=>{const e=ne(),{card:r}=t;return(()=>{var o=Ja(),i=o.firstChild,n=i.nextSibling,d=n.nextSibling,a=d.firstChild,u=a.nextSibling,l=u.nextSibling;return m(i,()=>Wa(r)),m(n,v(W,{get when(){return r.metadata?.logoUrl},get fallback(){return v(Zr,{})},get children(){var s=Ka();return C(c=>{var g=r.metadata?.logoUrl,h=r.metadata?.title||r.devtoolsPackage,p=e().pluginMarketplaceCardImage;return g!==c.e&&P(s,"src",c.e=g),h!==c.t&&P(s,"alt",c.t=h),p!==c.a&&f(s,c.a=p),c},{e:void 0,t:void 0,a:void 0}),s}})),m(a,()=>r.metadata?.title||r.devtoolsPackage,null),m(a,v(W,{get when(){return r.metadata?.isNew},get children(){var s=Va();return C(()=>f(s,e().pluginMarketplaceNewBanner)),s}}),null),m(u,()=>r.devtoolsPackage),m(l,(()=>{var s=Z(()=>r.actionType==="requires-package");return()=>s()?`Requires ${r.requiredPackageName}`:Z(()=>r.actionType==="wrong-framework")()?"For different framework projects":Z(()=>r.actionType==="already-installed")()?"Active in your devtools":Z(()=>r.actionType==="version-mismatch")()?r.versionInfo?.reason||"Version incompatible":r.metadata?.description||`For ${r.requiredPackageName}`})()),m(d,v(W,{get when(){return r.versionInfo},get children(){var s=Ga();return m(s,v(W,{get when(){return r.versionInfo?.satisfied},get fallback(){return(()=>{var c=Qa(),g=c.firstChild,h=g.nextSibling,p=h.nextSibling,y=p.nextSibling;return y.nextSibling,m(c,()=>r.versionInfo?.current,h),m(c,()=>r.versionInfo?.required,y),C(()=>f(c,e().pluginMarketplaceCardVersionUnsatisfied)),c})()},get children(){var c=Ya(),g=c.firstChild,h=g.nextSibling;return h.nextSibling,m(c,()=>r.versionInfo?.current,h),m(c,()=>r.versionInfo?.required,null),C(()=>f(c,e().pluginMarketplaceCardVersionSatisfied)),c}})),C(()=>f(s,e().pluginMarketplaceCardVersionInfo)),s}}),null),m(d,v(W,{get when(){return r.metadata?.docsUrl},get children(){var s=Za();return s.firstChild,m(s,v(Un,{}),null),C(c=>{var g=r.metadata?.docsUrl,h=e().pluginMarketplaceCardDocsLink;return g!==c.e&&P(s,"href",c.e=g),h!==c.t&&f(s,c.t=h),c},{e:void 0,t:void 0}),s}}),null),m(d,v(W,{get when(){return Z(()=>!!r.metadata?.tags)()&&r.metadata.tags.length>0},get children(){var s=_r();return m(s,v(ge,{get each(){return r.metadata?.tags},children:c=>(()=>{var g=Tr();return m(g,c),C(()=>f(g,e().pluginMarketplaceCardTag)),g})()})),C(()=>f(s,e().pluginMarketplaceCardTags)),s}}),null),m(o,v(W,{get when(){return r.status==="idle"},get fallback(){return(()=>{var s=rs();return m(s,v(W,{get when(){return r.status==="installing"},get children(){return[(()=>{var c=_r();return C(()=>f(c,e().pluginMarketplaceCardSpinner)),c})(),(()=>{var c=es();return C(()=>f(c,e().pluginMarketplaceCardStatusText)),c})()]}}),null),m(s,v(W,{get when(){return r.status==="success"},get children(){return[v(Fn,{}),(()=>{var c=ts();return C(()=>f(c,e().pluginMarketplaceCardStatusText)),c})()]}}),null),m(s,v(W,{get when(){return r.status==="error"},get children(){return[v(Xn,{}),(()=>{var c=Tr();return m(c,()=>r.error||"Failed to install"),C(()=>f(c,e().pluginMarketplaceCardStatusTextError)),c})()]}}),null),C(()=>f(s,e().pluginMarketplaceCardStatus)),s})()},get children(){return v(Qr,{get variant(){return Ua(r)},onClick:()=>t.onAction(r),get disabled(){return r.status!=="idle"||r.actionType==="requires-package"||r.actionType==="wrong-framework"||r.actionType==="already-installed"||r.actionType==="version-mismatch"},get class(){return Z(()=>r.actionType==="already-installed")()?e().pluginMarketplaceButtonInstalled:""},get children(){return qa(r)}})}}),null),C(s=>{var c=e().pluginMarketplaceCard,g={[e().pluginMarketplaceCardDisabled]:!r.isCurrentFramework&&r.actionType!=="already-installed",[e().pluginMarketplaceCardFeatured]:!!r.metadata?.featured&&r.actionType!=="already-installed",[e().pluginMarketplaceCardActive]:r.actionType==="already-installed"},h=ja(r,e),p=e().pluginMarketplaceCardIcon,y=!!r.metadata?.logoUrl,x=e().pluginMarketplaceCardHeader,k=e().pluginMarketplaceCardTitle,M=e().pluginMarketplaceCardPackageBadge,R=e().pluginMarketplaceCardDescriptionText;return c!==s.e&&f(o,s.e=c),s.t=Bt(o,g,s.t),h!==s.a&&f(i,s.a=h),p!==s.o&&f(n,s.o=p),y!==s.i&&n.classList.toggle("custom-logo",s.i=y),x!==s.n&&f(d,s.n=x),k!==s.s&&f(a,s.s=k),M!==s.h&&f(u,s.h=M),R!==s.r&&f(l,s.r=R),s},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0}),o})()},ns=$('<svg xmlns=http://www.w3.org/2000/svg viewBox="0 0 24 24"fill=currentColor><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z">'),is=$('<svg xmlns=http://www.w3.org/2000/svg viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><rect x=2 y=4 width=20 height=16 rx=2></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7">'),as=$(`<div><div><h4><span></span>Want to be featured here?</h4><p>If you've built a plugin for TanStack Devtools and would like to showcase it in the featured section, we'd love to hear from you! Reach out to us to discuss partnership opportunities.</p><a href="mailto:partners+devtools@tanstack.com?subject=Featured%20Plugin%20Partnership%20Inquiry"><span></span>Contact Us`),ss=$("<div><div>"),ls=$("<div><div role=button tabindex=0 data-tsd-control><div><div></div><h3>"),cs=()=>ns(),ds=()=>is(),us=t=>{const e=ne();return(()=>{var r=ls(),o=r.firstChild,i=o.firstChild,n=i.firstChild,d=n.nextSibling;return o.$$keydown=a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),t.onToggleCollapse())},Ie(o,"click",t.onToggleCollapse,!0),m(n,v(Jr,{})),m(d,()=>t.section.displayName),m(r,v(W,{get when(){return!t.isCollapsed()},get children(){var a=ss(),u=a.firstChild;return m(a,v(W,{get when(){return t.section.id==="featured"},get children(){var l=as(),s=l.firstChild,c=s.firstChild,g=c.firstChild,h=c.nextSibling,p=h.nextSibling,y=p.firstChild;return m(g,v(cs,{})),m(y,v(ds,{})),C(x=>{var k=e().pluginMarketplaceFeatureBanner,M=e().pluginMarketplaceFeatureBannerContent,R=e().pluginMarketplaceFeatureBannerTitle,H=e().pluginMarketplaceFeatureBannerIcon,J=e().pluginMarketplaceFeatureBannerText,Q=e().pluginMarketplaceFeatureBannerButton,ie=e().pluginMarketplaceFeatureBannerButtonIcon;return k!==x.e&&f(l,x.e=k),M!==x.t&&f(s,x.t=M),R!==x.a&&f(c,x.a=R),H!==x.o&&f(g,x.o=H),J!==x.i&&f(h,x.i=J),Q!==x.n&&f(p,x.n=Q),ie!==x.s&&f(y,x.s=ie),x},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),l}}),u),m(u,v(ge,{get each(){return t.section.cards},children:l=>v(os,{card:l,get onAction(){return t.onCardAction}})})),C(l=>{var s=e().pluginMarketplaceSectionContent,c=e().pluginMarketplaceGrid;return s!==l.e&&f(a,l.e=s),c!==l.t&&f(u,l.t=c),l},{e:void 0,t:void 0}),a}}),null),C(a=>{var u=e().pluginMarketplaceSection,l=!t.isCollapsed(),s=e().pluginMarketplaceSectionHeader,c=e().pluginMarketplaceSectionHeaderLeft,g=e().pluginMarketplaceSectionChevron,h={[e().pluginMarketplaceSectionChevronCollapsed]:t.isCollapsed()},p=e().pluginMarketplaceSectionTitle;return u!==a.e&&f(r,a.e=u),l!==a.t&&P(o,"aria-expanded",a.t=l),s!==a.a&&f(o,a.a=s),c!==a.o&&f(i,a.o=c),g!==a.i&&f(n,a.i=g),a.n=Bt(n,h,a.n),p!==a.s&&f(d,a.s=p),a},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),r})()};fe(["click","keydown"]);var ps=$('<div data-tsd-surface role=dialog aria-label="Marketplace settings"><div><h3>Marketplace Settings</h3><button type=button aria-label="Close marketplace settings"data-tsd-control></button></div><div>'),gs=t=>{const e=ne();return v(W,{get when(){return t.isOpen()},get children(){var r=ps(),o=r.firstChild,i=o.firstChild,n=i.nextSibling,d=o.nextSibling;return Ie(n,"click",t.onClose,!0),m(n,v(Wn,{})),m(d,v(Xe,{label:"Show active plugins",description:"Display installed plugins in a separate section",get checked(){return t.showActivePlugins()},onChange:a=>t.setShowActivePlugins(a)})),C(a=>{var u=e().pluginMarketplaceSettingsPanel,l=e().pluginMarketplaceSettingsPanelHeader,s=e().pluginMarketplaceSettingsPanelTitle,c=e().pluginMarketplaceSettingsPanelClose,g=e().pluginMarketplaceSettingsPanelContent;return u!==a.e&&f(r,a.e=u),l!==a.t&&f(o,a.t=l),s!==a.a&&f(i,a.a=s),c!==a.o&&f(n,a.o=c),g!==a.i&&f(d,a.i=g),a},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),r}})};fe(["click"]);var hs=$("<div>"),fs=$("<button type=button data-tsd-control>"),ms=t=>{const e=ne();return v(W,{get when(){return t.tags().length>0},get children(){var r=hs();return m(r,v(ge,{get each(){return t.tags()},children:o=>(()=>{var i=fs();return i.$$click=()=>t.onToggleTag(o),m(i,o),C(n=>{var d=t.selectedTags().has(o),a=t.selectedTags().has(o),u=e().pluginMarketplaceTagButton,l={[e().pluginMarketplaceTagButtonActive]:t.selectedTags().has(o)};return d!==n.e&&P(i,"data-tsd-selected",n.e=d),a!==n.t&&P(i,"aria-pressed",n.t=a),u!==n.a&&f(i,n.a=u),n.o=Bt(i,l,n.o),n},{e:void 0,t:void 0,a:void 0,o:void 0}),i})()})),C(()=>f(r,e().pluginMarketplaceTagsContainer)),r}})};fe(["click"]);var vs=$('<div><div><div><h2>Plugin Marketplace</h2><p>Discover and install devtools for TanStack Query, Router, Form, and Pacer</p></div><div data-testid=marketplace-controls><div><input type=text aria-label="Search plugins"data-tsd-control placeholder="Search plugins..."></div><button type=button aria-label="Marketplace settings"data-tsd-control>'),bs=t=>{const e=ne();return(()=>{var r=vs(),o=r.firstChild,i=o.firstChild,n=i.firstChild,d=n.nextSibling,a=i.nextSibling,u=a.firstChild,l=u.firstChild,s=u.nextSibling;return m(u,v(qn,{}),l),l.$$input=c=>t.onSearchInput(c.currentTarget.value),Ie(s,"click",t.onSettingsClick,!0),m(s,v(jn,{})),m(r,v(ms,{get tags(){return t.tags},get selectedTags(){return t.selectedTags},get onToggleTag(){return t.onToggleTag}}),null),C(c=>{var g=e().pluginMarketplaceHeader,h=e().pluginMarketplaceTitleRow,p=e().pluginMarketplaceTitleBlock,y=e().pluginMarketplaceTitle,x=e().pluginMarketplaceDescription,k=e().pluginMarketplaceControls,M=e().pluginMarketplaceSearchWrapper,R=e().pluginMarketplaceSearch,H=e().pluginMarketplaceSettingsButton;return g!==c.e&&f(r,c.e=g),h!==c.t&&f(o,c.t=h),p!==c.a&&f(i,c.a=p),y!==c.o&&f(n,c.o=y),x!==c.i&&f(d,c.i=x),k!==c.n&&f(a,c.n=k),M!==c.s&&f(u,c.s=M),R!==c.h&&f(l,c.h=R),H!==c.r&&f(s,c.r=H),c},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0}),C(()=>l.value=t.searchInput()),r})()};fe(["input","click"]);var Mr=["react","solid","vue","svelte","angular"],ys={"@tanstack/react-query-devtools":{packageName:"@tanstack/react-query-devtools",title:"TanStack Query Devtools",description:"Powerful devtools for TanStack Query - inspect queries, mutations, and cache",requires:{packageName:"@tanstack/react-query",minVersion:"5.0.0"},pluginId:"tanstack-query",docsUrl:"https://tanstack.com/query/latest/docs/devtools",author:"TanStack",framework:"react",featured:!0,tags:["TanStack","data-fetching","caching","state-management"]},"@tanstack/solid-query-devtools":{packageName:"@tanstack/solid-query-devtools",title:"TanStack Query Devtools",description:"Powerful devtools for TanStack Query - inspect queries, mutations, and cache",requires:{packageName:"@tanstack/solid-query",minVersion:"5.0.0"},pluginId:"tanstack-query",docsUrl:"https://tanstack.com/query/latest/docs/devtools",author:"TanStack",framework:"solid",tags:["TanStack","data-fetching","caching","state-management"]},"@tanstack/react-router-devtools":{packageName:"@tanstack/react-router-devtools",title:"TanStack Router Devtools",description:"Inspect routes, navigation, and router state in real-time",requires:{packageName:"@tanstack/react-router",minVersion:"1.0.0"},pluginId:"tanstack-router",docsUrl:"https://tanstack.com/router/latest/docs/devtools",author:"TanStack",framework:"react",featured:!0,tags:["TanStack","routing","navigation"]},"@tanstack/solid-router-devtools":{packageName:"@tanstack/solid-router-devtools",title:"TanStack Router Devtools",description:"Inspect routes, navigation, and router state in real-time",requires:{packageName:"@tanstack/solid-router",minVersion:"1.0.0"},pluginId:"tanstack-router",docsUrl:"https://tanstack.com/router/latest/docs/devtools",author:"TanStack",framework:"solid",tags:["TanStack","routing","navigation"]},"@tanstack/react-form-devtools":{packageName:"@tanstack/react-form-devtools",title:"TanStack Form Devtools",description:"Debug form state, validation, and field values",requires:{packageName:"@tanstack/react-form",minVersion:"1.23.0"},pluginImport:{importName:"FormDevtoolsPlugin",type:"function"},pluginId:"tanstack-form",docsUrl:"https://tanstack.com/form/latest/docs/devtools",author:"TanStack",framework:"react",isNew:!0,tags:["TanStack","forms","validation"]},"@tanstack/solid-form-devtools":{packageName:"@tanstack/solid-form-devtools",title:"TanStack Form Devtools",description:"Debug form state, validation, and field values",requires:{packageName:"@tanstack/solid-form",minVersion:"1.23.0"},pluginImport:{importName:"FormDevtoolsPlugin",type:"function"},pluginId:"tanstack-form",docsUrl:"https://tanstack.com/form/latest/docs/devtools",author:"TanStack",isNew:!0,framework:"solid",tags:["TanStack","forms","validation"]},"@tanstack/react-pacer-devtools":{packageName:"@tanstack/react-pacer-devtools",title:"Pacer Devtools",description:"Monitor and debug your Pacer animations and transitions",requires:{packageName:"@tanstack/react-pacer",minVersion:"0.16.4"},author:"TanStack",framework:"react",isNew:!0,tags:["TanStack"]},"@tanstack/solid-pacer-devtools":{packageName:"@tanstack/solid-pacer-devtools",title:"Pacer Devtools",description:"Monitor and debug your Pacer animations and transitions",requires:{packageName:"@tanstack/solid-pacer",minVersion:"0.14.4"},author:"TanStack",framework:"solid",isNew:!0,tags:["TanStack"]},"@tanstack/devtools-a11y":{packageName:"@tanstack/devtools-a11y",title:"Accessibility Devtools",description:"Audit accessibility issues in real-time with axe-core. Supports WCAG 2.1/2.2, live monitoring, and visual overlays.",pluginImport:{importName:"createA11yPlugin",type:"function"},pluginId:"devtools-a11y",docsUrl:"https://tanstack.com/devtools/latest/docs/plugins/a11y",author:"TanStack",framework:"react",isNew:!0,tags:["TanStack","a11y"]},"@tanstack/react-ai-devtools":{packageName:"@tanstack/react-ai-devtools",title:"TanStack AI Devtools",description:"Debug TanStack AI - inspect messages, token usage, streaming chunks, tool calls, and reasoning.",requires:{packageName:"@tanstack/ai-react",minVersion:"0.8.0"},pluginImport:{importName:"aiDevtoolsPlugin",type:"function"},pluginId:"tanstack-ai",docsUrl:"https://tanstack.com/ai",repoUrl:"https://github.com/TanStack/ai",author:"TanStack",framework:"react",isNew:!0,tags:["TanStack","AI","streaming"]},"@dimano/ts-devtools-plugin-prefetch-heatmap":{packageName:"@dimano/ts-devtools-plugin-prefetch-heatmap",title:"Prefetch Heatmap",description:"Visualize TanStack Router prefetch intent, hits, and waste with a color overlay and a live metrics panel.",requires:{packageName:"@tanstack/react-router",minVersion:"1.0.0"},pluginImport:{importName:"registerPrefetchHeatmapPlugin",type:"function"},pluginId:"prefetch-heatmap",logoUrl:"https://raw.githubusercontent.com/dimitrianoudi/tanstack-prefetch-heatmap/main/assets/prefetch-heatmap-card.png",docsUrl:"https://github.com/dimitrianoudi/tanstack-prefetch-heatmap#prefetch-heatmap-devtools-plugin",repoUrl:"https://github.com/dimitrianoudi/tanstack-prefetch-heatmap",author:"Dimitris Anoudis (@dimitrianoudi)",framework:"react",isNew:!0,tags:["Router","Prefetch","Analytics","Overlay","TanStack"]},"@santosvilanculos/bevor-react":{packageName:"@santosvilanculos/bevor-react",title:"Inertia 3 Devtools",description:"Inertia 3 devtools built on top of TanStack DevTools",pluginImport:{importName:"inertiaDevtoolsPlugin",type:"function"},pluginId:"inertia-devtools",logoUrl:"https://raw.githubusercontent.com/santosvilanculos/bevor/main/logo.png",docsUrl:"https://github.com/SantosVilanculos/bevor/tree/main/packages/react",repoUrl:"https://github.com/SantosVilanculos/bevor",author:"Santos Vilanculos (santosvilanculos@yahoo.com)",framework:"react",isNew:!0,tags:["TanStack","React","Inertia","Laravel"]}};function xs(){return Object.values(ys)}function nt(t){if(!t)return null;const e=t.replace(/^[v^~]/,"").split("-")[0]?.split("+")[0];if(!e)return null;const r=e.split(".");if(r.length<2)return null;const o=parseInt(r[0]??"0",10),i=parseInt(r[1]??"0",10),n=parseInt(r[2]??"0",10);return isNaN(o)||isNaN(i)||isNaN(n)?null:{major:o,minor:i,patch:n,raw:t}}function ho(t,e){return t.major!==e.major?t.major-e.major:t.minor!==e.minor?t.minor-e.minor:t.patch-e.patch}function ws(t,e){const r=nt(t),o=nt(e);return!r||!o?!0:ho(r,o)>=0}function ks(t,e){const r=nt(t),o=nt(e);return!r||!o?!0:ho(r,o)<=0}function $s(t,e,r){return!e&&!r?{satisfied:!0}:e&&!ws(t,e)?{satisfied:!1,reason:`Requires v${e} or higher (current: v${t})`}:r&&!ks(t,r)?{satisfied:!1,reason:`Requires v${r} or lower (current: v${t})`}:{satisfied:!0}}var Ir=(t,e)=>{const r={...t.dependencies,...t.devDependencies},o={react:["react","react-dom"],vue:["vue","@vue/core"],solid:["solid-js"],svelte:["svelte"],angular:["@angular/core"]};for(const i of e){const n=o[i];if(n&&n.some(d=>r[d]))return i}return"unknown"},Cs=(t,e,r,o,i)=>{if(i)return Array.from(t).some(a=>{const u=a.toLowerCase(),l=i.toLowerCase();return u.startsWith(l)||u.includes(l)});if(t.has(e))return!0;const n=r.toLowerCase().split(/[-_/@]/).filter(a=>a.length>0),d=o.toLowerCase();return Array.from(t).some(a=>{const u=a.toLowerCase();if(u.includes(r.toLowerCase()))return!0;const l=n.filter(s=>u.includes(s));return!!(l.length>=2||u.includes(d)&&l.length>=1)})},Pr=(t,e,r,o)=>{const i={...t.dependencies,...t.devDependencies},n=[];return xs().forEach(a=>{const u=a.packageName,l=a.framework===e||a.framework==="other",s=a.requires?.packageName,c=s?!!i[s]:!1,g=!!i[u];let h;if(c&&a.requires){const k=s?i[s]:void 0;if(k){const M=$s(k,a.requires.minVersion,a.requires.maxVersion);h={current:k,required:a.requires.minVersion,satisfied:M.satisfied,reason:M.reason}}}const p=Cs(r,u,a.packageName,a.framework,a.pluginId);let y;l?a.requires&&!c?y="requires-package":h&&!h.satisfied?y="bump-version":g&&p?y="already-installed":g&&!p?y="add-to-devtools":!g&&a.requires&&c?y="install-devtools":y="install":y="wrong-framework";const x=o.find(k=>k.devtoolsPackage===u);n.push({requiredPackageName:s||"",devtoolsPackage:u,framework:a.framework,hasPackage:c,hasDevtools:g,isRegistered:p,actionType:y,status:x?.status||"idle",error:x?.error,isCurrentFramework:l,metadata:a,versionInfo:h})}),n},Ar=t=>{const e=[],r=t.filter(n=>n.metadata?.featured&&n.actionType!=="already-installed"&&n.isCurrentFramework);e.push({id:"featured",displayName:"Featured",cards:r});const o=t.filter(n=>n.actionType==="already-installed"&&n.isRegistered);o.length>0&&e.push({id:"active",displayName:"Active Plugins",cards:o});const i=t.filter(n=>n.isCurrentFramework&&n.actionType!=="already-installed"&&!n.metadata?.featured);return i.length>0&&e.push({id:"available",displayName:"Available Plugins",cards:i}),e},Ss=$("<div><p>"),_s=$("<div data-testid=plugin-marketplace data-tsd-surface><div>"),fo=()=>{const t=ne(),{plugins:e}=pt(),[r,o]=F([]),[i,n]=F(null),[d,a]=F(""),[u,l]=F(""),[s,c]=F(new Set),[g,h]=F(!0),[p,y]=F(new Set),[x,k]=F(!1);let M;const R=A=>{a(A),M&&clearTimeout(M),M=setTimeout(()=>{l(A)},300)},H=A=>{c(U=>{const B=new Set(U);return B.has(A)?B.delete(A):B.add(A),B})},J=(A,U)=>{if(!U)return!0;const B=U.toLowerCase();return A.devtoolsPackage.toLowerCase().includes(B)||A.requiredPackageName.toLowerCase().includes(B)||A.framework.toLowerCase().includes(B)},Q=()=>{const A=u(),U=g(),B=p(),K=i();if(!K)return[];const ee=Ir(K,Mr),ae=new Set(e()?.map(_=>_.id||"")||[]),de=Pr(K,ee,ae,r().flatMap(_=>_.cards));let te=Ar(de);return U||(te=te.filter(_=>_.id!=="active")),B.size>0&&(te=te.map(_=>({..._,cards:_.cards.filter(D=>D.metadata?.tags?D.metadata.tags.some(O=>B.has(O)):!1)})).filter(_=>_.cards.length>0)),A?te.map(_=>({..._,cards:_.cards.filter(D=>J(D,A))})).filter(_=>_.cards.length>0):te};Ur(()=>{const A=be.on("package-json-read",te=>{n(te.payload.packageJson),ie(te.payload.packageJson)}),U=be.on("package-json-updated",te=>{n(te.payload.packageJson),ie(te.payload.packageJson)}),B=be.on("devtools-installed",te=>{o(_=>_.map(D=>({...D,cards:D.cards.map(O=>O.devtoolsPackage===te.payload.packageName?{...O,status:te.payload.success?"success":"error",error:te.payload.error}:O)})))}),K=be.on("plugin-added",te=>{if(o(_=>_.map(D=>({...D,cards:D.cards.map(O=>O.devtoolsPackage===te.payload.packageName?{...O,status:te.payload.success?"success":"error",error:te.payload.error}:O)}))),te.payload.success){const _=i();_&&ie(_)}}),ee=()=>be.emit("mounted",void 0);let ae=0;const de=setInterval(()=>{if(i()||ae>=10){clearInterval(de);return}ae++,ee()},400);ce(()=>{A(),U(),B(),K(),clearInterval(de)}),ee()});const ie=A=>{if(!A)return;const U=Ir(A,Mr),B=new Set(e()?.map(ae=>ae.id||"")||[]),K=Pr(A,U,B,r().flatMap(ae=>ae.cards)),ee=Ar(K);o(ee)},N=A=>{if(!(A.actionType==="requires-package"||A.actionType==="wrong-framework"||A.actionType==="already-installed"||A.actionType==="version-mismatch")){if(o(U=>U.map(B=>({...B,cards:B.cards.map(K=>K.devtoolsPackage===A.devtoolsPackage?{...K,status:"installing"}:K)}))),A.actionType==="bump-version"){be.emit("bump-package-version",{packageName:A.requiredPackageName,devtoolsPackage:A.devtoolsPackage,pluginName:A.metadata?.title||A.devtoolsPackage,minVersion:A.metadata?.requires?.minVersion,pluginImport:A.metadata?.pluginImport});return}if(A.actionType==="add-to-devtools"){be.emit("add-plugin-to-devtools",{packageName:A.devtoolsPackage,pluginName:A.metadata?.title??A.devtoolsPackage,pluginImport:A.metadata?.pluginImport});return}be.emit("install-devtools",{packageName:A.devtoolsPackage,pluginName:A.metadata?.title??A.devtoolsPackage,pluginImport:A.metadata?.pluginImport})}},q=()=>{const A=new Set;return r().forEach(U=>{(U.id==="featured"||U.id==="available")&&U.cards.forEach(B=>{B.metadata?.tags&&B.metadata.tags.forEach(K=>A.add(K))})}),Array.from(A).sort()},le=A=>{y(U=>{const B=new Set(U);return B.has(A)?B.delete(A):B.add(A),B})};return(()=>{var A=_s(),U=A.firstChild;return m(U,v(bs,{searchInput:d,onSearchInput:R,onSettingsClick:()=>k(!x()),tags:q,selectedTags:p,onToggleTag:le}),null),m(U,v(W,{get when(){return Q().length>0},get children(){return v(ge,{get each(){return Q()},children:B=>v(us,{section:B,isCollapsed:()=>s().has(B.id),onToggleCollapse:()=>H(B.id),onCardAction:N})})}}),null),m(U,v(W,{get when(){return Q().length===0},get children(){var B=Ss(),K=B.firstChild;return m(K,(()=>{var ee=Z(()=>!!u());return()=>ee()?`No plugins found matching "${u()}"`:"No additional plugins available. You have all compatible devtools installed and registered!"})()),C(ee=>{var ae=t().pluginMarketplaceEmpty,de=t().pluginMarketplaceEmptyText;return ae!==ee.e&&f(B,ee.e=ae),de!==ee.t&&f(K,ee.t=de),ee},{e:void 0,t:void 0}),B}}),null),m(A,v(gs,{isOpen:x,onClose:()=>k(!1),showActivePlugins:g,setShowActivePlugins:h}),null),C(B=>{var K=t().pluginMarketplace,ee=t().pluginMarketplaceScroll;return K!==B.e&&f(A,B.e=K),ee!==B.t&&f(U,B.t=ee),B},{e:void 0,t:void 0}),A})()},Ts=$("<div data-tsd-surface>"),Ms=()=>{const{plugins:t}=pt(),e=ne();return v(W,{get when(){return(t()?.length??0)===0},get children(){var r=Ts();return m(r,v(fo,{})),C(()=>f(r,e().pluginsTabContent)),r}})},St=t=>(t.nodeType===3?t.parentNode:t)?.nodeName==="STYLE";function mo(t,e={}){const{attributes:r=!0,childList:o=!0,subtree:i=!0,observeTitle:n=!0}=e;Ur(()=>{const d=new MutationObserver(u=>{for(const l of u)if(l.type==="childList")l.addedNodes.forEach(s=>{St(s)||t({kind:"added",node:s},l)}),l.removedNodes.forEach(s=>{St(s)||t({kind:"removed",node:s},l)});else if(l.type==="attributes"){if(St(l.target))continue;const s=l.target;t({kind:"attr",target:s,name:l.attributeName,oldValue:l.oldValue??null},l)}else l.target.parentNode&&l.target.parentNode.tagName.toLowerCase()==="title"&&t({kind:"title",title:document.title},l)});d.observe(document.head,{childList:o,attributes:r,subtree:i,attributeOldValue:r,characterData:!0,characterDataOldValue:!1});let a;if(n){const u=document.head.querySelector("title")||document.head.appendChild(document.createElement("title"));a=new MutationObserver(()=>{t({kind:"title",title:document.title})}),a.observe(u,{childList:!0,characterData:!0,subtree:!0})}ce(()=>{d.disconnect(),a?.disconnect()})})}var Is=$("<div><div data-testid=social-preview-heading><span aria-hidden=true></span> Preview</div><div data-testid=social-preview-title></div><div></div><div>"),Ps=$("<img alt=Preview>"),As=$("<div>No image"),Er=$("<div>"),Es=$("<div><strong>Missing tags for <!>:</strong><ul>"),Ds=$("<li>"),Dr=[{network:"Facebook",tags:[{key:"og:title",prop:"title"},{key:"og:description",prop:"description"},{key:"og:image",prop:"image"},{key:"og:url",prop:"url"}],color:"#4267B2"},{network:"X/Twitter",tags:[{key:"twitter:title",prop:"title"},{key:"twitter:description",prop:"description"},{key:"twitter:image",prop:"image"},{key:"twitter:url",prop:"url"}],color:"#1DA1F2"},{network:"LinkedIn",tags:[{key:"og:title",prop:"title"},{key:"og:description",prop:"description"},{key:"og:image",prop:"image"},{key:"og:url",prop:"url"}],color:"#0077B5"},{network:"Discord",tags:[{key:"og:title",prop:"title"},{key:"og:description",prop:"description"},{key:"og:image",prop:"image"},{key:"og:url",prop:"url"}],color:"#5865F2"},{network:"Slack",tags:[{key:"og:title",prop:"title"},{key:"og:description",prop:"description"},{key:"og:image",prop:"image"},{key:"og:url",prop:"url"}],color:"#4A154B"},{network:"Mastodon",tags:[{key:"og:title",prop:"title"},{key:"og:description",prop:"description"},{key:"og:image",prop:"image"},{key:"og:url",prop:"url"}],color:"#6364FF"},{network:"Bluesky",tags:[{key:"og:title",prop:"title"},{key:"og:description",prop:"description"},{key:"og:image",prop:"image"},{key:"og:url",prop:"url"}],color:"#1185FE"}];function Rs(t){const e=ne();return(()=>{var r=Is(),o=r.firstChild,i=o.firstChild,n=i.nextSibling,d=o.nextSibling,a=d.nextSibling,u=a.nextSibling;return m(o,()=>t.network,n),m(r,(()=>{var l=Z(()=>!!t.meta.image);return()=>l()?(()=>{var s=Ps();return C(c=>{var g=t.meta.image,h=e().seoPreviewImage;return g!==c.e&&P(s,"src",c.e=g),h!==c.t&&f(s,c.t=h),c},{e:void 0,t:void 0}),s})():(()=>{var s=As();return C(()=>f(s,`${e().seoPreviewImage} ${e().seoPreviewImagePlaceholder}`)),s})()})(),d),m(d,()=>t.meta.title||"No Title"),m(a,()=>t.meta.description||"No Description"),m(u,()=>t.meta.url||window.location.href),C(l=>{var s=e().seoPreviewCard,c=e().seoPreviewHeader,g=e().seoPreviewNetworkDot,h=t.color,p=e().seoPreviewTitle,y=e().seoPreviewDesc,x=e().seoPreviewUrl;return s!==l.e&&f(r,l.e=s),c!==l.t&&f(o,l.t=c),g!==l.a&&f(i,l.a=g),h!==l.o&&oe(i,"background",l.o=h),p!==l.i&&f(d,l.i=p),y!==l.n&&f(a,l.n=y),x!==l.s&&f(u,l.s=x),l},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),r})()}function zs(){const[t,e]=F(o()),r=ne();function o(){const i=Array.from(document.head.querySelectorAll("meta")),n=[];for(const d of Dr){const a={},u=[];for(const l of d.tags){const s=i.find(c=>(l.key.includes("twitter:")?!1:c.getAttribute("property")===l.key)||c.getAttribute("name")===l.key);s&&s.getAttribute("content")?a[l.prop]=s.getAttribute("content")||void 0:u.push(l.key)}n.push({network:d.network,found:a,missing:u})}return n}return mo(()=>{e(o())}),v(Le,{get children(){return[v(Be,{children:"See how your current page will look when shared on popular social networks. The tool checks for essential meta tags and highlights any that are missing."}),(()=>{var i=Er();return m(i,v(ge,{get each(){return t()},children:(n,d)=>{const a=Dr[d()];return(()=>{var u=Er();return m(u,v(Rs,{get meta(){return n.found},get color(){return a.color},get network(){return a.network}}),null),m(u,(()=>{var l=Z(()=>n.missing.length>0);return()=>l()?(()=>{var s=Es(),c=s.firstChild,g=c.firstChild,h=g.nextSibling;h.nextSibling;var p=c.nextSibling;return m(c,()=>a?.network,h),m(p,v(ge,{get each(){return n.missing},children:y=>(()=>{var x=Ds();return m(x,y),C(()=>f(x,r().seoMissingTag)),x})()})),C(y=>{var x=r().seoMissingTagsSection,k=r().seoMissingTagsList;return x!==y.e&&f(s,y.e=x),k!==y.t&&f(p,y.t=k),y},{e:void 0,t:void 0}),s})():null})(),null),u})()}})),C(()=>f(i,r().seoPreviewSection)),i})()]}})}var Ls=$("<div><div data-testid=serp-preview-label></div><div><div><div><span data-testid=serp-preview-site-name></span><span></span></div></div><div data-testid=serp-preview-title>"),Bs=$('<img alt="favicon icon">'),_t=$("<div>"),Os=$("<div><strong>Issues for <!>:</strong><ul>"),Ns=$("<li>"),Rr=60,zr=158,Hs=120,Ze="...",Fs=[{message:"No favicon or icon set on the page.",hasIssue:t=>!t.favicon},{message:"No title tag set on the page.",hasIssue:t=>!t.title.trim()},{message:"No meta description set on the page.",hasIssue:t=>!t.description.trim()},{message:"The title is wider than 600px and it may not be displayed in full length.",hasIssue:(t,e)=>e.titleOverflow}],Xs=[{label:"Desktop preview",isMobile:!1,extraChecks:[{message:"The meta description may get trimmed at ~960 pixels on desktop and at ~680px on mobile. Keep it below ~158 characters.",hasIssue:(t,e)=>e.descriptionOverflow}]},{label:"Mobile preview",isMobile:!0,extraChecks:[{message:"Description exceeds the 3-line limit for mobile view. Please shorten your text to fit within 3 lines.",hasIssue:(t,e)=>e.descriptionOverflowMobile}]}];function Lr(t,e){return t.length<=e?t:e<=Ze.length?Ze:t.slice(0,e-Ze.length)+Ze}function Br(){const t=document.title||"",e=typeof window<"u"?window.location.href:"",r=Array.from(document.head.querySelectorAll("meta")),i=r.find(s=>s.getAttribute("name")?.toLowerCase()==="description")?.getAttribute("content")?.trim()||"",d=r.find(s=>s.getAttribute("property")==="og:site_name")?.getAttribute("content")?.trim()||(typeof window<"u"?window.location.hostname.replace(/^www\./,""):"");let l=Array.from(document.head.querySelectorAll("link")).find(s=>s.getAttribute("rel")?.toLowerCase().split(/\s+/).includes("icon"))?.getAttribute("href")||null;if(l&&typeof window<"u")try{l=new URL(l,e).href}catch{l=null}return{title:t,description:i,siteName:d,favicon:l,url:e}}function qs(t,e,r){return r.filter(o=>o.hasIssue(t,e)).map(o=>o.message)}function Us(t){const e=ne();return(()=>{var r=Ls(),o=r.firstChild,i=o.nextSibling,n=i.firstChild,d=n.firstChild,a=d.firstChild,u=a.nextSibling,l=n.nextSibling;return m(o,()=>t.label),m(n,(()=>{var s=Z(()=>!!t.data.favicon);return()=>s()?(()=>{var c=Bs();return C(g=>{var h=t.data.favicon,p=e().serpSnippetFavicon;return h!==g.e&&P(c,"src",g.e=h),p!==g.t&&f(c,g.t=p),g},{e:void 0,t:void 0}),c})():(()=>{var c=_t();return C(()=>f(c,e().serpSnippetDefaultFavicon)),c})()})(),d),m(a,()=>t.data.siteName||t.data.url),m(u,()=>t.data.url),m(l,()=>t.displayTitle||t.data.title||"No title"),m(i,(()=>{var s=Z(()=>!t.isMobile);return()=>s()&&(()=>{var c=_t();return m(c,()=>t.displayDescription||t.data.description||"No meta description."),C(()=>f(c,e().serpSnippetDesc)),c})()})(),null),m(i,(()=>{var s=Z(()=>!!t.isMobile);return()=>s()&&(()=>{var c=_t();return m(c,()=>t.displayDescription||t.data.description||"No meta description."),C(()=>f(c,e().serpSnippetDescMobile)),c})()})(),null),m(r,(()=>{var s=Z(()=>t.issues.length>0);return()=>s()?(()=>{var c=Os(),g=c.firstChild,h=g.firstChild,p=h.nextSibling;p.nextSibling;var y=g.nextSibling;return m(g,()=>t.label,p),m(y,v(ge,{get each(){return t.issues},children:x=>(()=>{var k=Ns();return m(k,x),C(()=>f(k,e().serpReportItem)),k})()})),C(x=>{var k=e().seoMissingTagsSection,M=e().serpErrorList;return k!==x.e&&f(c,x.e=k),M!==x.t&&f(y,x.t=M),x},{e:void 0,t:void 0}),c})():null})(),null),C(s=>{var c=e().serpPreviewBlock,g=e().serpPreviewLabel,h=t.isMobile?e().serpSnippetMobile:e().serpSnippet,p=e().serpSnippetTopRow,y=e().serpSnippetSiteColumn,x=e().serpSnippetSiteName,k=e().serpSnippetSiteUrl,M=e().serpSnippetTitle;return c!==s.e&&f(r,s.e=c),g!==s.t&&f(o,s.t=g),h!==s.a&&f(i,s.a=h),p!==s.o&&f(n,s.o=p),y!==s.i&&f(d,s.i=y),x!==s.n&&f(a,s.n=x),k!==s.s&&f(u,s.s=k),M!==s.h&&f(l,s.h=M),s},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),r})()}function js(){const[t,e]=F(Br());mo(()=>{e(Br())});const r=Y(()=>{const o=t(),i=o.title||"No title",n=o.description||"No meta description.",d=Lr(i,Rr),a=Lr(n,zr);return{displayTitle:d,displayDescription:a,overflow:{titleOverflow:i.length>Rr,descriptionOverflow:n.length>zr,descriptionOverflowMobile:n.length>Hs}}});return v(Le,{get children(){return[v(Be,{children:"See how your title tag and meta description may look in Google search results. Data is read from the current page."}),v(ge,{each:Xs,children:o=>{const i=Y(()=>qs(t(),r().overflow,[...Fs,...o.extraChecks]));return v(Us,{get data(){return t()},get displayTitle(){return r().displayTitle},get displayDescription(){return r().displayDescription},get isMobile(){return o.isMobile},get label(){return o.label},get issues(){return i()}})}})]}})}var Ws=$("<div data-testid=seo-workspace data-tsd-surface>"),Ks=()=>{const[t,e]=F("social-previews"),r=ne();return(()=>{var o=Ws();return m(o,v(go,{ariaLabel:"SEO sections",get children(){return[v(Rt,{get selected(){return t()==="social-previews"},get ariaCurrent(){return t()==="social-previews"?"page":void 0},onClick:()=>e("social-previews"),children:"Social previews"}),v(Rt,{get selected(){return t()==="serp-preview"},get ariaCurrent(){return t()==="serp-preview"?"page":void 0},onClick:()=>e("serp-preview"),children:"SERP preview"})]}}),null),m(o,v(eo,{withPadding:!0,get class(){return r().seoContent},get children(){return[v(W,{get when(){return t()==="social-previews"},get children(){return v(zs,{})}}),v(W,{get when(){return t()==="serp-preview"},get children(){return v(js,{})}})]}}),null),C(()=>f(o,r().seoWorkspace)),o})()},Vs=[{name:"Plugins",id:"plugins",component:()=>v(Ms,{})},{name:"SEO",id:"seo",component:()=>v(Ks,{})},{name:"Settings",id:"settings",component:()=>v(Xa,{})}],Ys=$('<div role=group aria-label="Panes in this group"style=position:absolute>'),Gs=$("<span><span><button type=button data-tsd-group-tab data-tsd-control></button></span><button type=button data-tsd-control>"),Zs=$("<div data-testid=plugins-empty-state data-tsd-surface style=position:absolute;inset:0><span aria-hidden=true></span><p>No plugin open</p><p>Pick a plugin from the strip above to open its panel. You can keep up to <!> open, split side by side or stacked as tabs."),Js=$("<div data-testid=plugins-workspace data-tsd-surface><p aria-live=polite data-testid=plugin-workspace-status></p><p id=tsd-pane-move-hint>Press Enter to pick this pane up and move it with the arrow keys."),Qs=$("<div data-plugin-mount data-tsd-surface style=position:absolute>"),el=$('<div role=separator tabindex=0 data-tsd-control data-tsd-separator=plugin-pane data-testid=plugin-splitter aria-label="Resize plugin panes"aria-valuemin=0 aria-valuemax=100>'),tl=$("<div data-testid=plugin-drop-overlay>"),rl=$("<span aria-hidden=true data-testid=plugin-drag-preview>"),ol=(t,e)=>({left:t.left+e,top:t.top+e,width:Math.max(t.width-e*2,0),height:Math.max(t.height-e*2,0)}),nl=(t,e)=>t.dir==="row"?{...t.rect,left:t.rect.left-e,width:t.rect.width+e*2}:{...t.rect,top:t.rect.top-e,height:t.rect.height+e*2},il=.02,al=.1,sl=500,ll=t=>{const e=ne(),r=da({get items(){return t.tabs},group:"tsd-plugin-panes",axis:"x",onReorder:o=>t.onReorder(o),onTransfer:({item:o,to:i})=>t.onTransfer(o,i)});return(()=>{var o=Ys(),i=r.ref;return typeof i=="function"?ye(i,o):r.ref=o,m(o,v(ge,{get each(){return t.tabs},children:(n,d)=>(()=>{var a=Gs(),u=a.firstChild,l=u.firstChild,s=u.nextSibling;return Oe(u,Ne(()=>r.row(n),{get class(){return e().pluginGroupTabRow}}),!1),l.$$click=()=>t.onSelect(n),l.$$keydown=c=>t.onKeyDown(n,c),l.$$pointerdown=c=>t.onPointerDown(n,c),P(l,"data-testid",`plugin-tab-${n}`),m(l,()=>t.titleOf(n)),s.$$click=()=>t.onClose(n),s.$$pointerup=()=>t.onClose(n),P(s,"data-testid",`plugin-tab-close-${n}`),m(s,v(Gr,{"aria-hidden":"true"})),C(c=>{var g=e().pluginGroupTabItem,h=d()===t.activeIndex?"true":void 0,p=t.heldTabId===n?"true":void 0,y=d()===t.activeIndex,x=t.moveHintId,k=e().pluginGroupTab,M=`Close ${t.titleOf(n)}`,R=e().pluginGroupTabClose;return g!==c.e&&f(a,c.e=g),h!==c.t&&P(a,"data-tsd-selected",c.t=h),p!==c.a&&P(a,"data-tsd-held",c.a=p),y!==c.o&&P(l,"aria-pressed",c.o=y),x!==c.i&&P(l,"aria-describedby",c.i=x),k!==c.n&&f(l,c.n=k),M!==c.s&&P(s,"aria-label",c.s=M),R!==c.h&&f(s,c.h=R),c},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),a})()})),C(n=>{var d=t.groupId,a=`plugin-group-tabs-${t.groupId}`,u=e().pluginGroupTabs,l=`${t.rect?.left??0}px`,s=`${t.rect?.top??0}px`,c=`${t.rect?.width??0}px`;return d!==n.e&&P(o,"data-tsd-group-tabs",n.e=d),a!==n.t&&P(o,"data-testid",n.t=a),u!==n.a&&f(o,n.a=u),l!==n.o&&oe(o,"left",n.o=l),s!==n.i&&oe(o,"top",n.i=s),c!==n.n&&oe(o,"width",n.n=c),n},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),o})()},cl=t=>{const{plugins:e,activePlugins:r,layout:o,setLayout:i}=pt(),{acceptStripDrags:n}=co(),{theme:d}=ut(),a=ne(),[u,l]=F(new Map),[s,c]=F({w:0,h:0}),[g,h]=F(null),[p,y]=F(null),[x,k]=F(""),[M,R]=F(null);let H;const J="tsd-pane-move-hint",Q=()=>{if(!H)return;const b=H.getBoundingClientRect();b.width===0&&b.height===0||c({w:b.width,h:b.height})},ie=b=>{H=b,Q();const w=globalThis.ResizeObserver;if(!w)return;const L=new w(Q);L.observe(b),ce(()=>L.disconnect())};G(()=>{t.visible,t.isOpen,Q()});const N=Y(()=>({w:Math.max(s().w-Ee*2,0),h:Math.max(s().h-Ee*2,0)})),q=b=>({...b,left:b.left+Ee,top:b.top+Ee}),le=Y(()=>{const b=Do(o(),N(),bt);return Object.fromEntries(Object.entries(b).map(([w,L])=>[w,q(L)]))}),A=Y(()=>Ro(o(),N(),bt).map(b=>({...b,rect:q(b.rect)}))),U=Y(()=>zo(o())),B=Y(()=>[...r()].sort(),[],{equals:(b,w)=>b.length===w.length&&b.every((L,I)=>L===w[I])}),K=b=>le()[b]??null,ee=b=>{const w=K(b);return w?{...w,height:Re}:null},ae=b=>{const w=K(b);return w?{left:w.left,top:w.top+Re,width:w.width,height:Math.max(w.height-Re,0)}:null},de=b=>qo(o(),b),te=b=>{const w=de(b);return w!==null&&w.tabs[w.active]===b},_=b=>e()?.find(w=>w.id===b),D=b=>{const w=_(b);return w===void 0?b:typeof w.name=="string"?w.name:b};G(()=>{for(const b of r()){const w=_(b),L=u().get(b);w&&L&&w.render(L,{theme:d(),devtoolsOpen:t.isOpen})}});const O=()=>{h(null),y(null),R(null)};G(()=>{const b=H?.closest(`#${lt}`);if(!b)return;const w=a().pluginDraggingCursor;if(M()===null){b.classList.remove(w);return}b.classList.add(w),ce(()=>b.classList.remove(w))});const re=b=>k(b),me=(b,w)=>{const L=le()[b];if(!L)return null;if(w.y<=L.top+Re)return{groupId:b,zone:"center",willStack:!0};const I=Ko(w,ae(b)??L,Go),E=I==="center"||!Vo(o(),b,I,Fe,N(),bt);return{groupId:b,zone:I,willStack:E}},ve=(b,w)=>{if(b===null)return;if(b.groupId===null){i(Uo([w]));return}const L=b.willStack?jo(o(),b.groupId,w):Wo(o(),b.groupId,b.zone,w);i(L)},ht=b=>{const w=H?.getBoundingClientRect();return{x:b.x-(w?.left??0),y:b.y-(w?.top??0)}},Xt=b=>ht({x:b.clientX,y:b.clientY}),vo=(b,w)=>{if(w.button!==0)return;Q();let L=!1,I={x:w.clientX,y:w.clientY};const E=window.setTimeout(()=>{L=!0,h({tabId:b}),R(I),y(ft(ht(I)))},sl),T=V=>{I={x:V.clientX,y:V.clientY},L&&(R(I),y(ft(Xt(V))))},S=()=>{window.clearTimeout(E),document.removeEventListener("pointermove",T),document.removeEventListener("pointerup",S),L&&ve(p(),b),O()};document.addEventListener("pointermove",T),document.addEventListener("pointerup",S)},bo=b=>U().find(w=>{const L=le()[w.id];return L!==void 0&&b.x>=L.left&&b.x<=L.left+L.width&&b.y>=L.top&&b.y<=L.top+L.height}),yo=b=>b.x>=0&&b.y>=0&&b.x<=s().w&&b.y<=s().h,ft=b=>{if(o()===null)return yo(b)?{groupId:null,zone:"center",willStack:!0}:null;const w=bo(b);return w?me(w.id,b):null};n((b,w)=>{const L=r().includes(b);if(!L&&r().length>=Qe){re(`Already at the limit of ${Qe} open plugins`);return}Q(),h({tabId:b}),R(w);const I=S=>y(ft(S));I(ht(w));const E=S=>{R({x:S.clientX,y:S.clientY}),I(Xt(S))},T=()=>{document.removeEventListener("pointermove",E),document.removeEventListener("pointerup",T);const S=p();S===null?L||re(`${D(b)} was not placed`):(ve(S,b),re(`${D(b)} ${S.willStack?"stacked as a tab":`split to the ${S.zone}`}`)),O()};document.addEventListener("pointermove",E),document.addEventListener("pointerup",T)});const xo=(b,w)=>{if(w.button!==0)return;w.preventDefault();const L=w.currentTarget;L instanceof HTMLElement&&L.setPointerCapture(w.pointerId);const I=b.dir==="row"?w.clientX:w.clientY,E=o(),T=b.extent>0?(b.dir==="row"?Fe.w:Fe.h)/b.extent:0,S=document.body.style.userSelect;document.body.style.userSelect="none";const V=X=>{X.preventDefault();const ue=b.dir==="row"?X.clientX:X.clientY;i(Yo(E,b.path,b.gutterIndex,ue-I,b.extent,T))},j=X=>{L instanceof HTMLElement&&L.hasPointerCapture(X.pointerId)&&L.releasePointerCapture(X.pointerId),document.body.style.userSelect=S,document.removeEventListener("pointermove",V),document.removeEventListener("pointerup",j)};document.addEventListener("pointermove",V),document.addEventListener("pointerup",j)},wo=(b,w)=>{const L=w.shiftKey?al:il,I=b.dir==="row"?w.key==="ArrowRight":w.key==="ArrowDown",E=b.dir==="row"?w.key==="ArrowLeft":w.key==="ArrowUp";let T;if(I&&(T=L),E&&(T=-L),w.key==="Home"&&(T=-1),w.key==="End"&&(T=1),T===void 0)return;w.preventDefault();const S=b.extent>0?(b.dir==="row"?Fe.w:Fe.h)/b.extent:0;i(Xo(o(),b.path,b.gutterIndex,T,S))},ko=(b,w)=>{const L=g()?.tabId===b;if(w.key==="Escape"&&L){w.preventDefault(),O(),re(`${D(b)} left where it was`);return}if(w.key==="Enter"||w.key===" "){if(w.preventDefault(),!L){h({tabId:b}),y(null),re(`${D(b)} picked up. Use the arrow keys to choose a place, Enter to drop, Escape to cancel.`);return}const j=p();j===null?(O(),re(`${D(b)} left where it was`)):(ve(j,b),O(),re(`${D(b)} ${j.willStack?"stacked as a tab":`split to the ${j.zone}`}`));return}if(!L)return;const E={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"top",ArrowDown:"bottom"}[w.key];if(E===void 0)return;w.preventDefault();const T=de(b);if(T===null)return;const S=le()[T.id],V=U().find(j=>{if(j.id===T.id)return!1;const X=le()[j.id];return!X||!S?!1:E==="left"?X.left+X.width<=S.left+1:E==="right"?X.left>=S.left+S.width-1:E==="top"?X.top+X.height<=S.top+1:X.top>=S.top+S.height-1});y(V?{groupId:V.id,zone:"center",willStack:!0}:me(T.id,{x:(S?.left??0)+(E==="left"?1:E==="right"?(S?.width??0)-1:(S?.width??0)/2),y:(S?.top??0)+(E==="top"?1:E==="bottom"?(S?.height??0)-1:(S?.height??0)/2)}))},$o=Y(()=>{const b=p();if(b===null)return null;if(b.groupId===null)return ol({left:0,top:0,width:s().w,height:s().h},Ee);const w=K(b.groupId);if(!w)return null;if(b.willStack)return w;const L=I=>I/2;return b.zone==="left"?{...w,width:L(w.width)}:b.zone==="right"?{left:w.left+L(w.width),top:w.top,width:L(w.width),height:w.height}:b.zone==="top"?{...w,height:L(w.height)}:{left:w.left,top:w.top+L(w.height),width:w.width,height:L(w.height)}});return(()=>{var b=Js(),w=b.firstChild,L=w.nextSibling;return ye(ie,b),m(b,v(W,{get when(){return r().length>0},get children(){return[v(ge,{get each(){return U()},children:I=>v(ll,{get groupId(){return I.id},get tabs(){return I.tabs},get activeIndex(){return I.active},get rect(){return ee(I.id)},get heldTabId(){return g()?.tabId??null},titleOf:D,moveHintId:J,onReorder:E=>i(Oo(o(),I.id,E)),onTransfer:(E,T)=>i(Bo(o(),E,I.id,T)),onSelect:E=>i(Lo(o(),E)),onClose:E=>i(qr(o(),E)),onPointerDown:vo,onKeyDown:ko})}),v(ge,{get each(){return B()},children:I=>{ce(()=>{_(I)?.destroy?.(I),l(T=>{const S=new Map(T);return S.delete(I),S})});const E=()=>ae(de(I)?.id??"");return(()=>{var T=Qs();return ye(S=>{l(V=>{const j=new Map(V);return j.set(I,S),j})},T),P(T,"id",`${Jo}-${I}`),P(T,"data-testid",`plugin-pane-${I}`),C(S=>{var V=a().pluginsTabContent,j=`${E()?.left??0}px`,X=`${E()?.top??0}px`,ue=`${E()?.width??0}px`,he=`${E()?.height??0}px`,Se=te(I)?"block":"none";return V!==S.e&&f(T,S.e=V),j!==S.t&&oe(T,"left",S.t=j),X!==S.a&&oe(T,"top",S.a=X),ue!==S.o&&oe(T,"width",S.o=ue),he!==S.i&&oe(T,"height",S.i=he),Se!==S.n&&oe(T,"display",S.n=Se),S},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),T})()}}),v(No,{get each(){return A()},children:I=>{const E=()=>nl(I(),Ee);return(()=>{var T=el();return T.$$keydown=S=>wo(I(),S),T.$$pointerdown=S=>xo(I(),S),C(S=>{var V=I().dir==="row"?"vertical":"horizontal",j=Math.round((I().dir==="row"?I().rect.left:I().rect.top)/Math.max(I().extent,1)*100),X=a().pluginSplitter(I().dir),ue=`${E().left}px`,he=`${E().top}px`,Se=`${E().width}px`,He=`${E().height}px`;return V!==S.e&&P(T,"aria-orientation",S.e=V),j!==S.t&&P(T,"aria-valuenow",S.t=j),X!==S.a&&f(T,S.a=X),ue!==S.o&&oe(T,"left",S.o=ue),he!==S.i&&oe(T,"top",S.i=he),Se!==S.n&&oe(T,"width",S.n=Se),He!==S.s&&oe(T,"height",S.s=He),S},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),T})()}})]}}),w),m(b,v(W,{get when(){return $o()},children:I=>(()=>{var E=tl();return C(T=>{var S=p()?.willStack?"stack":"split",V=a().pluginDropOverlay,j=`${I().left}px`,X=`${I().top}px`,ue=`${I().width}px`,he=`${I().height}px`;return S!==T.e&&P(E,"data-tsd-drop-intent",T.e=S),V!==T.t&&f(E,T.t=V),j!==T.a&&oe(E,"left",T.a=j),X!==T.o&&oe(E,"top",T.o=X),ue!==T.i&&oe(E,"width",T.i=ue),he!==T.n&&oe(E,"height",T.n=he),T},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),E})()}),w),m(b,v(W,{get when(){return M()},children:I=>v(Xr,{get mount(){return document.body},get children(){var E=rl();return m(E,()=>D(g()?.tabId??"")),C(T=>{var S=a().pluginDragPreview,V=`${I().x}px`,j=`${I().y}px`;return S!==T.e&&f(E,T.e=S),V!==T.t&&oe(E,"left",T.t=V),j!==T.a&&oe(E,"top",T.a=j),T},{e:void 0,t:void 0,a:void 0}),E}})}),w),m(w,x),m(b,v(W,{get when(){return r().length===0},get children(){var I=Zs(),E=I.firstChild,T=E.nextSibling,S=T.nextSibling,V=S.firstChild,j=V.nextSibling;return j.nextSibling,m(E,v(Zr,{})),m(S,Qe,j),C(X=>{var ue=a().pluginsEmptyState,he=a().pluginsEmptyStateIcon,Se=a().pluginsEmptyStateTitle,He=a().pluginsEmptyStateHint;return ue!==X.e&&f(I,X.e=ue),he!==X.t&&f(E,X.t=he),Se!==X.a&&f(T,X.a=Se),He!==X.o&&f(S,X.o=He),X},{e:void 0,t:void 0,a:void 0,o:void 0}),I}}),null),C(I=>{var E=g()?"true":void 0,T=a().pluginWorkspace,S=t.visible?"block":"none",V=a().pluginSrOnly,j=a().pluginSrOnly;return E!==I.e&&P(b,"data-tsd-dragging",I.e=E),T!==I.t&&f(b,I.t=T),S!==I.a&&oe(b,"display",I.a=S),V!==I.o&&f(w,I.o=V),j!==I.i&&f(L,I.i=j),I},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),b})()};fe(["pointerdown","keydown","click","pointerup"]);var dl=$('<div data-tsd-surface style="flex:1 1 0;min-height:0;position:relative">'),ul=t=>{const{state:e}=Pe(),r=ne(),o=Y(()=>Vs.find(n=>n.id===e().activeTab)?.component||null),i=()=>!t.showMarketplace&&e().activeTab==="plugins";return(()=>{var n=dl();return m(n,v(cl,{get isOpen(){return t.isOpen},get visible(){return i()}}),null),m(n,(()=>{var d=Z(()=>!!t.showMarketplace);return()=>d()?v(fo,{}):o()?.({isOpen:t.isOpen})})(),null),C(()=>f(n,r().tabContent)),n})()},Or=$("<div style=pointer-events:none>"),pl=()=>{const{settings:t}=Ae(),e=()=>({element:null,bounding:{width:0,height:0,left:0,top:0},dataSource:""}),[r,o]=qt(e()),i=()=>{o(e())},[n,d]=F(null),a=pa(()=>n()),[u,l]=qt({x:0,y:0});Zt(document,"mousemove",k=>{l({x:k.clientX,y:k.clientY})});const s=Wr(),[c,g]=F(!1),h=Y(()=>ma(s(),t().inspectHotkey));G(()=>{h()||g(!1)});const p=Y(()=>h()&&!c());G(()=>{p()?document.body.style.cursor="pointer":document.body.style.cursor=""}),G(()=>{if(!p()){i();return}const k=document.elementFromPoint(u.x,u.y);if(!(k instanceof HTMLElement)){i();return}if(k===r.element)return;const M=k.getAttribute("data-tsd-source");if(!M){i();return}const R=k.getBoundingClientRect(),H={width:R.width,height:R.height,left:R.left,top:R.top};o({element:k,bounding:H,dataSource:M})}),Zt(document,"click",k=>{if(!r.element)return;const M=r.dataSource;if(window.getSelection()?.removeAllRanges(),k.preventDefault(),k.stopPropagation(),g(!0),t().sourceAction==="copy-path"){navigator.clipboard.writeText(M).catch(()=>{});return}const R=new URL("/v8/",location.origin),H=new URL(`__tsd/open-source?source=${encodeURIComponent(M)}`,R);fetch(H).catch(()=>{})});const y=Y(()=>r.element?{display:"block",width:`${r.bounding.width}px`,height:`${r.bounding.height}px`,left:`${r.bounding.left}px`,top:`${r.bounding.top}px`,"background-color":"oklch(55.4% 0.046 257.417 /0.25)",transition:"all 0.05s linear",position:"fixed","z-index":9999}:{display:"none"}),x=Y(()=>{if(r.element&&n()){const k=window.innerWidth,M=a.height||26,R=a.width||0;let H=r.bounding.left,J=r.bounding.top-M-4;return J<0&&(J=r.bounding.top+r.bounding.height+4),H+R>k&&(H=k-R-4),H<0&&(H=4),{position:"fixed",left:`${H}px`,top:`${J}px`,"background-color":"oklch(55.4% 0.046 257.417 /0.80)",color:"white",padding:"2px 4px",fontSize:"12px","border-radius":"2px","z-index":1e4,visibility:"visible",transition:"all 0.05s linear"}}return{display:"none"}});return[(()=>{var k=Or();return ye(d,k),m(k,()=>r.dataSource),C(M=>tt(k,{...x()},M)),k})(),(()=>{var k=Or();return C(M=>tt(k,{...y()},M)),k})()]},gl=$('<svg xmlns=http://www.w3.org/2000/svg viewBox="0 0 64.04 83.84"fill=currentColor><path d=M32.02,0c23.15,0,32.02,14.33,32.02,41.92s-8.87,41.92-32.02,41.92S0,69.53,0,41.92C0,14.33,8.87,0,32.02,0ZM42.61,61.08c-3.01,0-4.65.82-5.97,1.48-1.14.57-2.03,1.02-4.01,1.02s-2.87-.45-4.01-1.02c-1.32-.66-2.96-1.48-5.97-1.48s-4.65.82-5.97,1.48c-1.14.57-2.03,1.02-4.01,1.02v4.37c3.01,0,4.65-.82,5.97-1.48,1.14-.57,2.03-1.02,4.01-1.02s2.87.45,4.01,1.02c1.32.66,2.96,1.48,5.97,1.48s4.65-.82,5.97-1.48c1.14-.57,2.03-1.02,4.01-1.02s2.87.45,4.01,1.02c1.32.66,2.96,1.48,5.97,1.48v-4.37c-1.97,0-2.87-.45-4.01-1.02-1.32-.66-2.96-1.48-5.97-1.48ZM44.04,17.29c2.27-2.05,0-5.76-2.84-4.64-1.57.63-3.05,1.53-4.37,2.72-2.06,1.87-3.45,4.22-4.2,6.78-.75-2.56-2.14-4.91-4.2-6.78-1.32-1.18-2.8-2.09-4.37-2.72-2.84-1.12-5.11,2.59-2.84,4.64l8.33,7.52c-2.72-1.84-6-2.93-9.54-2.93-1.93,0-3.78.31-5.52.91-2.92.99-2.11,5.35.96,5.35h11.62c-2.56.49-4.99,1.63-7.03,3.45-1.32,1.18-2.36,2.56-3.14,4.07-1.41,2.71,2.05,5.34,4.32,3.31l9.38-8.45-.7,23.25c0,.28-.16.55-.37.78-.3-.13-.58-.27-.9-.43-1.32-.66-2.96-1.48-5.97-1.48s-4.65.82-5.97,1.48c-1.14.57-2.03,1.02-4.01,1.02v4.37c3.01,0,4.65-.82,5.97-1.48,1.14-.57,2.03-1.02,4.01-1.02s2.87.45,4.01,1.02c1.32.66,2.96,1.48,5.97,1.48s4.65-.82,5.97-1.48c1.14-.57,2.03-1.02,4.01-1.02s2.87.45,4.01,1.02c1.32.66,2.96,1.48,5.97,1.48v-4.37c-1.97,0-2.87-.45-4.01-1.02v-.02c-1.32-.66-2.96-1.48-5.97-1.48s-4.65.82-5.97,1.48c-.34.16-.66.33-.99.46-.25-.22-.4-.51-.42-.81l-.7-23.37,9.51,8.58c2.27,2.05,5.73-.58,4.32-3.31-.78-1.5-1.82-2.89-3.14-4.07-2.03-1.84-4.46-2.96-7.03-3.45h11.62c3.08,0,3.87-4.35.96-5.35-1.73-.58-3.59-.91-5.52-.91-3.53,0-6.8,1.09-9.54,2.93l8.33-7.52Z>'),hl=$("<title>"),fl=t=>(()=>{var e=gl(),r=e.firstChild;return m(e,(()=>{var o=Z(()=>!!t.title);return()=>o()?(()=>{var i=hl();return m(i,()=>t.title),i})():null})(),r),C(o=>{var i=t.title?void 0:"true",n=t.title?"img":void 0;return i!==o.e&&P(e,"aria-hidden",o.e=i),n!==o.t&&P(e,"role",o.t=n),o},{e:void 0,t:void 0}),e})(),ml=$('<header aria-label="TanStack Devtools"data-testid=workbench-header data-tsd-surface><span data-testid=workbench-logo aria-hidden=true></span><strong data-testid=workbench-wordmark>TanStack Devtools</strong><nav aria-label="Workbench destinations"data-testid=workbench-destinations></nav><span><button type=button aria-label=Settings title=Settings data-testid=tsd-tab-settings data-tsd-control data-icon=cogs>'),vl=$("<button type=button data-tsd-control>"),bl=$('<button type=button aria-label="Detach TanStack Devtools"title="Detach into its own window"data-testid=tsd-pip-button data-tsd-control>'),yl=$('<button type=button aria-label="Close TanStack Devtools"title="Close TanStack Devtools"data-testid=tsd-close-button data-tsd-control>'),xl=t=>{const{state:e,setState:r}=Pe(),o=st(),i=ne();va(document);const n=u=>{if(u==="marketplace"){r({activeTab:"plugins"}),t.setShowMarketplace(!0);return}t.setShowMarketplace(!1),r({activeTab:u})},d=u=>u==="marketplace"?t.showMarketplace():!t.showMarketplace()&&e().activeTab===u,a=()=>{o().requestPipWindow(`width=${window.innerWidth},height=${e().height},top=${window.screen.height},left=${window.screenLeft}`)};return(()=>{var u=ml(),l=u.firstChild,s=l.nextSibling,c=s.nextSibling,g=c.nextSibling,h=g.firstChild;return m(l,v(fl,{})),m(c,()=>["plugins","marketplace","seo"].map(p=>{const y=p==="seo"?"SEO":p[0].toUpperCase()+p.slice(1);return(()=>{var x=vl();return x.$$click=()=>n(p),P(x,"data-testid",`tsd-tab-${p}`),m(x,y),C(k=>{var M=i().workbenchNavButton,R=d(p)?"true":void 0,H=d(p)?"page":void 0;return M!==k.e&&f(x,k.e=M),R!==k.t&&P(x,"data-tsd-selected",k.t=R),H!==k.a&&P(x,"aria-current",k.a=H),k},{e:void 0,t:void 0,a:void 0}),x})()})),h.$$click=()=>n("settings"),m(h,v(Ln,{})),m(g,(()=>{var p=Z(()=>o().pipWindow===null);return()=>p()?[(()=>{var y=bl();return y.$$click=a,m(y,v(Kn,{})),C(()=>f(y,i().workbenchActionButton)),y})(),(()=>{var y=yl();return Ie(y,"click",t.toggleOpen,!0),m(y,v(Gr,{})),C(()=>f(y,i().workbenchActionButton)),y})()]:null})(),null),C(p=>{var y=i().workbenchHeader,x=i().workbenchLogo,k=`${i().workbenchWordmark} tsd-workbench-wordmark`,M=i().workbenchDestinations,R=i().workbenchActions,H=i().workbenchActionButton,J=d("settings")?"true":void 0,Q=d("settings")?"page":void 0;return y!==p.e&&f(u,p.e=y),x!==p.t&&f(l,p.t=x),k!==p.a&&f(s,p.a=k),M!==p.o&&f(c,p.o=M),R!==p.i&&f(g,p.i=R),H!==p.n&&f(h,p.n=H),J!==p.s&&P(h,"data-tsd-selected",p.s=J),Q!==p.h&&P(h,"aria-current",p.h=Q),p},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),u})()};fe(["click"]);var wl=$("<h3>"),kl=500,$l=t=>{const{plugins:e,activePlugins:r,toggleActivePlugins:o}=pt(),{setState:i}=Pe(),{beginStripDrag:n}=co(),{setCollapsed:d}=gt(),{theme:a}=ut(),u=ne();let l=!1;const s=h=>{i({activeTab:"plugins"}),o(h)},c=(h,p)=>{if(p.button!==0)return;l=!1;let y={x:p.clientX,y:p.clientY};const x=window.setTimeout(()=>{l=!0,document.removeEventListener("pointermove",k),n(h,y)},kl),k=R=>{y={x:R.clientX,y:R.clientY}},M=()=>{window.clearTimeout(x),document.removeEventListener("pointermove",k),document.removeEventListener("pointerup",M)};document.addEventListener("pointermove",k),document.addEventListener("pointerup",M)},g=Y(()=>(e()??[]).filter(h=>!r().includes(h.id)));return G(h=>{const p=g().length===0;return p&&h===!1&&d(!0),!p&&h===!0&&d(!1),p}),v(go,{ariaLabel:"Plugin panels",dataTestId:"plugins-strip",get children(){return v(ge,{get each(){return g()},children:h=>{let p;const y=()=>{p&&(typeof h.name=="string"?p.textContent=h.name:h.name(p,{theme:a(),devtoolsOpen:t.isOpen()}))};let x=!1;return G(()=>{if(a(),t.isOpen(),!x){x=!0;return}y()}),v(Rt,{get ariaLabelledBy(){return`${Kt}-${h.id}`},pluginTitleControl:!0,selected:!1,onPointerDown:k=>c(h.id,k),onClick:()=>{l||s(h.id)},get children(){var k=wl();return ye(M=>{p=M,y()},k),C(M=>{var R=`${Kt}-${h.id}`,H=typeof h.name=="function"?{all:"initial"}:void 0,J=typeof h.name=="string"?u().pluginTitleText:void 0;return R!==M.e&&P(k,"id",M.e=R),M.t=tt(k,H,M.t),J!==M.a&&f(k,M.a=J),M},{e:void 0,t:void 0,a:void 0}),k}})}})}})},Cl=$("<div>"),it=new WeakMap,zt=new WeakMap,Sl=(t,e,r)=>{let o=it.get(t);o||(o=new Map,it.set(t,o),zt.set(t,t.documentElement.getAttribute("data-tanstack-devtools-theme"))),o.delete(e),o.set(e,r),t.documentElement.dataset.tanstackDevtoolsTheme=r},_l=(t,e)=>{const r=it.get(t);if(!r)return;r.delete(e);const o=[...r.values()],i=o[o.length-1];if(i){t.documentElement.dataset.tanstackDevtoolsTheme=i;return}const n=zt.get(t);n==null?delete t.documentElement.dataset.tanstackDevtoolsTheme:t.documentElement.dataset.tanstackDevtoolsTheme=n,it.delete(t),zt.delete(t)};function Dl(){const{settings:t}=Ae(),{state:e}=Pe(),{setHeight:r}=Ft(),{persistOpen:o,setPersistOpen:i}=ga(),[n,d]=F(),[a,u]=F(t().defaultOpen||o()),l=st();let s;const[c,g]=F(!1),{isCollapsed:h}=gt(),[p,y]=F(!1),x=Symbol("tanstack-devtools-theme"),k=N=>{r(N),u(N>=Je)},M=()=>{if(l().pipWindow)return;const N=!a();u(N),i(N),be.emit("trigger-toggled",{isOpen:N})};G(()=>{const N=be.on("trigger-toggled",q=>{if(l().pipWindow)return;const le=q.payload;le.isOpen!==a()&&(u(le.isOpen),i(le.isOpen))});ce(N)});const R=()=>e().activeTab==="plugins"&&!p(),H=()=>e().activeTab==="seo"&&!p(),J=()=>R()||H(),Q=(N,q)=>{if(q.button!==0||!N)return;q.preventDefault(),g(!0);const le=N.getBoundingClientRect().height,A=q.clientY,U=document.body.style.userSelect;document.body.style.userSelect="none";const B=ee=>{ee.preventDefault();const ae=A-ee.clientY,de=t().panelLocation==="bottom"?le+ae:le-ae;k(de)},K=()=>{document.body.style.userSelect=U,g(!1),document.removeEventListener("mousemove",B),document.removeEventListener("mouseup",K)};document.addEventListener("mousemove",B),document.addEventListener("mouseup",K)};G(()=>{const N=q=>{q.key==="Escape"&&a()&&M()};window.addEventListener("keydown",N),ce(()=>window.removeEventListener("keydown",N))}),ha(a),G(()=>{const N=n();N&&N.style.setProperty("--tsrd-font-size",getComputedStyle(N).fontSize)}),G(()=>{const N=q=>!q||!(q instanceof HTMLElement)?!1:q.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(q.tagName)?!0:q.getAttribute("role")==="textbox";for(const q of po(t().openHotkey))rn(q,()=>{N(document.activeElement)||M()})});const{theme:ie}=ut();return G(()=>{const N=l().pipWindow?.document??document;Sl(N,x,ie()),ce(()=>_l(N,x))}),v(nn,{get theme(){return ie()},get children(){return v(Xr,{get mount(){return(l().pipWindow??window).document.body},get children(){var N=Cl();return ye(d,N),P(N,"data-testid",lt),m(N,v(W,{get when(){return Z(()=>l().pipWindow!==null)()?!0:Z(()=>!!t().requireUrlFlag)()?window.location.search.includes(t().urlFlag):!0},get children(){return[v(Ma,{isOpen:a,setIsOpen:M}),v(Ra,{isResizing:c,isOpen:a,isCollapsed:h,hasSubheader:J,get children(){return v(Ba,{ref:q=>s=q,handleDragStart:q=>Q(s,q),handleHeightChange:k,get children(){return[v(xl,{showMarketplace:p,setShowMarketplace:y,toggleOpen:M}),v(W,{get when(){return R()},get children(){return v($l,{isOpen:a})}}),v(ul,{get isOpen(){return a()},get showMarketplace(){return p()}})]}})}})]}}),null),m(N,v(pl,{}),null),N}})}})}export{Dl as default};
