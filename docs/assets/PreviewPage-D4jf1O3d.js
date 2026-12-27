import{c as ye,r as x,j as p,L as Ks,A as Ae,u as Ys,a as qs,b as Xs,P as Zs,d as Js}from"./index-B82lPTXs.js";const Qs=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],eo=ye("arrow-left",Qs);const to=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],no=ye("badge-check",to);const io=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],ro=ye("pause",io);const so=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],oo=ye("play",so);const ao=[["path",{d:"M17 14V2",key:"8ymqnk"}],["path",{d:"M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z",key:"m61m77"}]],rr=ye("thumbs-down",ao);const lo=[["path",{d:"M7 10v12",key:"1qc93n"}],["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",key:"emmmcr"}]],sr=ye("thumbs-up",lo);const co=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],po=ye("triangle-alert",co),Ye={title:"RATS!",poster:"cinema-story/carousel-rats.jpg"},ho=[{key:"upvotes",title:"Upvotes",description:"Movies you want to watch (top = +3)",mode:"up",movies:[{...Ye,score:"+3"},{title:"Strawberry Mansion",score:"+2",poster:"cinema-story/carousel-strawberry-mansion.jpg"},{title:"The Lobster",score:"+1",poster:"cinema-story/carousel-lobster.jpg"}]},{key:"downvotes",title:"Downvotes",description:"Movies you’d rather skip (top = -3)",mode:"down",movies:[{title:"Dust Bunny",score:"-3",poster:"cinema-story/carousel-dust-bunny.jpg"},{title:"Napoleon Dynamite",score:"-2",poster:"cinema-story/carousel-napoleon-dynamite.jpg"},{title:"Eternity",score:"-1",poster:"cinema-story/carousel-eternity.jpg"}]}],uo=[{name:"Shudder Amazon Channel",kind:"Stream"},{name:"Amazon Video",kind:"Rent / buy"},{name:"Apple TV Store",kind:"Rent / buy"}];function mo(){const[e,t]=x.useState(4),[n,i]=x.useState(1),[r,o]=x.useState(null);function s(a){if(r===a){a==="up"?t(l=>l-1):i(l=>l-1),o(null);return}r==="up"&&t(l=>l-1),r==="down"&&i(l=>l-1),a==="up"?t(l=>l+1):i(l=>l+1),o(a)}return p.jsxs("article",{className:"winner-panel",children:[p.jsx("header",{className:"winner-panel__header",children:"Winner"}),p.jsxs("div",{className:"winner-panel__main",children:[p.jsx("img",{className:"winner-panel__poster",src:`/project-preview-assets/${Ye.poster}`,alt:`${Ye.title} movie poster`}),p.jsxs("div",{className:"winner-panel__details",children:[p.jsx("h3",{children:Ye.title}),p.jsxs("p",{className:"winner-panel__meta",children:[p.jsx("span",{children:"2025"}),p.jsx("span",{"data-runtime":!0,children:"1h 25m"}),p.jsx("span",{children:"Comedy"})]}),p.jsx("p",{className:"winner-panel__synopsis",children:"In 2007 Texas, a graffiti arrest throws a teenager into a bizarre local conspiracy."}),p.jsxs("div",{className:"winner-panel__votes","aria-label":"Simulated group votes",children:[p.jsxs("button",{type:"button",className:"winner-panel__vote winner-panel__vote--up","aria-label":`Upvote, ${e} votes`,"aria-pressed":r==="up",onClick:()=>s("up"),children:[p.jsx(sr,{size:17,"aria-hidden":"true"}),p.jsx("span",{children:e})]}),p.jsxs("button",{type:"button",className:"winner-panel__vote winner-panel__vote--down","aria-label":`Downvote, ${n} votes`,"aria-pressed":r==="down",onClick:()=>s("down"),children:[p.jsx(rr,{size:17,"aria-hidden":"true"}),p.jsx("span",{children:n})]}),p.jsxs("span",{className:"winner-panel__points",children:[e-n," pts"]})]})]})]}),p.jsxs("div",{className:"winner-panel__providers",children:[p.jsx("p",{className:"winner-panel__watch-label",children:"Selected watch options · US"}),p.jsx("ul",{className:"winner-panel__provider-list",role:"list",children:uo.map(a=>p.jsxs("li",{className:"winner-panel__provider",children:[p.jsx("span",{children:a.name}),p.jsx("span",{className:"winner-panel__provider-kind",children:a.kind})]},a.name))})]})]})}function fo(){const[e,t]=x.useState(0),[n,i]=x.useState(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches),[r,o]=x.useState(!1);return x.useEffect(()=>{const s=window.matchMedia("(prefers-reduced-motion: reduce)"),a=l=>i(l.matches);return s.addEventListener("change",a),()=>s.removeEventListener("change",a)},[]),x.useEffect(()=>{if(n||r)return;const s=window.setInterval(()=>{document.hidden||t(a=>(a+1)%3)},4e3);return()=>window.clearInterval(s)},[n,r]),p.jsxs("div",{className:"app-screenshot-pair",role:"region","aria-label":"Cinema Club group voting and winning movie","aria-roledescription":"carousel",onPointerEnter:s=>{s.pointerType==="mouse"&&o(!0)},onPointerLeave:()=>o(!1),children:[p.jsx("style",{children:`
        .app-screenshot-pair__slides { height: clamp(480px, 44vw, 520px); }
        .winner-panel { display:flex; width:100%; height:100%; flex-direction:column; overflow:hidden; border:1px solid #343431; border-radius:16px; background:#080907; color:#f5f1e7; }
        .winner-panel__header { display:flex; min-height:52px; align-items:center; padding:0 clamp(18px, 3vw, 31px); border-bottom:1px solid #343431; font-family:Georgia,serif; font-size:clamp(22px, 2.5vw, 30px); font-weight:700; }
        .winner-panel__main { display:grid; min-height:0; flex:1; grid-template-columns:clamp(100px, 19%, 176px) minmax(0, 1fr); align-items:center; gap:clamp(16px, 3vw, 28px); padding:clamp(15px, 2.5vw, 25px) clamp(18px, 4vw, 50px) 10px; }
        .winner-panel__poster { display:block; width:100%; aspect-ratio:0.69; object-fit:cover; border:1px solid #363632; border-radius:11px; }
        .winner-panel__details { min-width:0; }
        .winner-panel__details h3 { margin:0; color:#f5f1e7; font-family:Georgia,serif; font-size:clamp(25px, 3.3vw, 43px); font-weight:700; line-height:1.05; letter-spacing:-.035em; }
        .winner-panel__meta { display:flex; gap:18px; margin:8px 0 13px; color:#c6c3bd; font-family:"Geist Mono",monospace; font-size:16px; }
        .winner-panel__meta [data-runtime]::before { content:"◷"; margin-right:7px; }
        .winner-panel__synopsis { margin:0; padding:12px 15px; border-radius:9px; background:#141511; color:#eeeae0; font-size:18px; line-height:1.45; }
        .winner-panel__votes { display:flex; align-items:center; gap:9px; max-width:430px; margin:15px 0 0; padding-top:12px; border-top:1px solid #383833; }
        .winner-panel__vote { display:flex; min-width:83px; height:44px; align-items:center; justify-content:center; gap:8px; border:1px solid transparent; border-radius:8px; color:#f5f1e7; font:16px "Geist Mono",monospace; cursor:pointer; transition:filter .18s ease,border-color .18s ease; }
        .winner-panel__vote:hover { filter:brightness(1.18); }
        .winner-panel__vote:focus-visible { outline:2px solid #f5f1e7; outline-offset:2px; }
        .winner-panel__vote[aria-pressed="true"] { border-color:#f5f1e7; }
        .winner-panel__vote--up { background:#23180d; color:#de7304; }
        .winner-panel__vote--down { background:#281614; color:#f05a5d; }
        .winner-panel__points { display:grid; min-width:66px; height:44px; place-items:center; border-radius:8px; background:#bdb9b0; color:#10110b; font-size:16px; }
        .winner-panel__providers { flex-shrink:0; padding:10px clamp(14px, 3.5vw, 40px) 14px; color:#c1c0bb; }
        .winner-panel__watch-label { margin:0; font-size:14px; line-height:1.4; font-weight:600; }
        .winner-panel__provider-list { display:flex; flex-wrap:wrap; gap:8px; margin:8px 0; }
        .winner-panel__provider { display:inline-flex; min-height:40px; align-items:center; gap:9px; padding:8px 10px; border:1px solid #45453e; border-radius:6px; color:#f5f1e7; font-size:14px; line-height:1.3; }
        .winner-panel__provider-kind { color:#c6c3bd; }
        @media (max-width:680px) {
          .app-screenshot-pair__slides { height:570px; }
          .winner-panel { border-radius:12px; }
          .winner-panel__header { min-height:43px; }
          .winner-panel__main { grid-template-columns:clamp(85px, 28vw, 112px) minmax(0,1fr); gap:13px; padding:13px 13px 7px; }
          .winner-panel__poster { border-radius:8px; }
          .winner-panel__details h3 { font-size:clamp(24px, 6vw, 28px); }
          .winner-panel__meta { gap:10px; margin:6px 0 9px; font-size:14px; flex-wrap:wrap; }
          .winner-panel__synopsis { padding:8px 10px; font-size:16px; }
          .winner-panel__votes { gap:5px; margin-top:9px; padding-top:8px; }
          .winner-panel__vote { min-width:44px; height:44px; gap:4px; font-size:16px; }
          .winner-panel__vote svg { width:16px; height:16px; }
          .winner-panel__points { min-width:60px; height:44px; font-size:16px; }
          .winner-panel__providers { min-height:48px; padding:8px 13px 13px; }
        }
        @media (prefers-reduced-motion: reduce) { .winner-panel__vote { transition:none; } }
      `}),p.jsxs("div",{className:"app-screenshot-pair__slides",children:[ho.map((s,a)=>p.jsx("section",{className:"app-screenshot-pair__slide",hidden:e!==a,role:"group","aria-label":`${a+1} of 3`,"aria-roledescription":"slide",children:p.jsxs("div",{className:"movie-panel","data-vote-mode":s.mode,children:[p.jsxs("h2",{className:"movie-panel__heading",children:[s.mode==="up"?p.jsx(sr,{size:22,"aria-hidden":"true"}):p.jsx(rr,{size:22,"aria-hidden":"true"}),s.title]}),p.jsx("p",{className:"movie-panel__description",children:s.description}),p.jsx("div",{className:"movie-panel__list",children:s.movies.map(l=>p.jsxs("div",{className:"movie-panel__row",children:[p.jsx("img",{className:"movie-panel__poster",src:`/project-preview-assets/${l.poster}`,alt:`${l.title} movie poster`}),p.jsx("span",{className:"movie-panel__title",children:l.title}),p.jsx("span",{className:"movie-panel__score","aria-label":`${l.score} votes`,children:l.score})]},l.title))})]})},s.key)),p.jsx("section",{className:"app-screenshot-pair__slide",hidden:e!==2,role:"group","aria-label":"3 of 3","aria-roledescription":"slide",children:p.jsx(mo,{})})]}),p.jsxs("div",{className:"app-screenshot-pair__controls",children:[[{label:"Show upvotes",index:0},{label:"Show downvotes",index:1},{label:"Show winner",index:2}].map(({label:s,index:a})=>p.jsx("button",{type:"button",className:"app-screenshot-pair__dot","aria-label":s,"aria-pressed":e===a,onFocus:()=>i(!0),onClick:()=>{t(a),i(!0)},children:p.jsx("span",{})},s)),p.jsx("button",{type:"button",className:"app-screenshot-pair__playback","aria-label":n?"Play slideshow":"Pause slideshow",onClick:()=>i(s=>!s),children:n?p.jsx(oo,{size:13,"aria-hidden":"true"}):p.jsx(ro,{size:13,"aria-hidden":"true"})})]})]})}function zt({animated:e=!1,background:t="#f4eddb",label:n,className:i=""}){return p.jsx("div",{className:`acrylate-bubble-study ${e?"acrylate-bubble-study--animated":""} ${i}`.trim(),style:{"--glow-background":t},role:"img","aria-label":n??`A soft orange and red glow ${e?"gently bouncing":"resting"} on textured cream paper`,children:p.jsx("div",{className:"acrylate-bubble-study__shape","aria-hidden":"true"})})}function go(){return p.jsxs("section",{className:"acrylate-result-banners cinema-full-width","aria-label":"Example check results",children:[p.jsx("p",{className:"sr-only",children:"Two example result states from the app, not a check of your ingredients."}),p.jsxs("div",{className:"acrylate-result-banners__stack",children:[p.jsxs("div",{className:"acrylate-result-banner acrylate-result-banner--no-match","data-testid":"banner-no-match",children:[p.jsx("span",{className:"acrylate-result-banner__icon","aria-hidden":"true",children:p.jsx(no,{size:24,strokeWidth:1.6})}),p.jsxs("div",{children:[p.jsx("h2",{children:"No known acrylates found"}),p.jsx("p",{children:"Not a guarantee of safety."})]})]}),p.jsxs("div",{className:"acrylate-result-banner acrylate-result-banner--match","data-testid":"banner-match",children:[p.jsx("span",{className:"acrylate-result-banner__icon","aria-hidden":"true",children:p.jsx(po,{size:21,strokeWidth:1.6})}),p.jsxs("div",{children:[p.jsx("h2",{children:"Acrylate-related ingredients found"}),p.jsx("p",{children:"Found 1 acrylate-related item to review: ethyl acrylate."})]})]})]})]})}function yo(){return p.jsxs("section",{className:"acrylate-glow-variations","aria-label":"Acrylate background studies: orange glow, shape morph, and green glow",children:[p.jsx("div",{className:"acrylate-glow-variations__field acrylate-glow-variations__field--cream","data-glow-variant":"original",children:p.jsx(zt,{background:"#FBEEE4",label:"Soft orange Acrylate glow",className:"acrylate-glow-variations__bubble"})}),p.jsxs("div",{className:"acrylate-glow-variations__field acrylate-glow-variations__field--sketch","data-glow-variant":"sketch",role:"img","aria-label":"A circle sketch that morphs into a warm orange square and back",children:[p.jsx("span",{className:"acrylate-glow-variations__morph","aria-hidden":"true"}),p.jsx("img",{className:"acrylate-glow-variations__sketch",src:"/project-preview-assets/acrylate-circle-sketch.svg",alt:""})]}),p.jsx("div",{className:"acrylate-glow-variations__field acrylate-glow-variations__field--green","data-glow-variant":"green",children:p.jsx(zt,{background:"#9BC29F",label:"Deep green Acrylate glow",className:"acrylate-glow-variations__bubble acrylate-glow-variations__bubble--green"})})]})}function bt(){return p.jsxs("span",{className:"read-more-action project-read-more-pill",children:[p.jsxs("span",{className:"project-read-more-label",children:[p.jsx("span",{className:"project-read-more-closed-label",children:"Read More"}),p.jsx("span",{className:"project-read-more-open-label",children:"Read Less"})]}),p.jsxs("svg",{className:"project-read-more-icon",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7","aria-hidden":"true",children:[p.jsx("path",{d:"M4 12h16"}),p.jsx("path",{className:"project-read-more-icon-vertical",d:"M12 4v16"})]})]})}const zn="M21.33 4.57h-1.52V3.05H6.1v1.52H4.57v1.52H3.05v10.67h1.52v1.52H6.1v1.53h13.71v-1.53h1.52v-1.52h1.53V6.09h-1.53Z";function xo(){const e=x.useId(),t=`${e}-screen`,n=`${e}-wave`;return p.jsxs("svg",{className:"cinema-pixel-tv",viewBox:"0 0 40 40",role:"img","aria-label":"Cinema Club vintage television with a moving pixel picture",children:[p.jsxs("defs",{children:[p.jsx("clipPath",{id:t,children:p.jsx("path",{d:zn})}),p.jsx("pattern",{id:n,width:"12.16",height:"32",patternUnits:"userSpaceOnUse",children:p.jsx("path",{d:"M0 16h1.52v-1.52h1.52v-1.52h1.52v-1.52h1.52V9.92h1.52v1.52h1.52v1.52h1.52v1.52h1.52V16",fill:"none",stroke:"#000",strokeWidth:"1.52",strokeLinejoin:"miter"})})]}),p.jsx("image",{href:"/project-preview-assets/cinema-story/app-icon.svg",width:"40",height:"40"}),p.jsx("g",{transform:"translate(4 4)",shapeRendering:"crispEdges",children:p.jsxs("g",{clipPath:`url(#${t})`,children:[p.jsx("path",{d:zn,fill:"#fff"}),p.jsx("rect",{className:"cinema-pixel-tv__picture",x:"-12.16",y:"0",width:"60",height:"32",fill:`url(#${n})`})]})})]})}const bo=[{stage:"home",label:"Home",src:"/project-preview-assets/cinema-story/preview-home-ui.png",alt:"Cinema Club home screen"},{stage:"pool",label:"Movie Pool",src:"/project-preview-assets/cinema-story/preview-movie-pool-ui.png",alt:"Cinema Club movie pool screen"},{stage:"voting",label:"Voting",src:"/project-preview-assets/cinema-story/preview-voting-ui.png",alt:"Cinema Club voting screen"},{stage:"winner",label:"Winner",src:"/project-preview-assets/cinema-story/preview-winner-ui.png",alt:"Cinema Club winner screen showing This Is Spinal Tap"}];function vo(){const e=x.useRef(null),[t,n]=x.useState(!1),[i,r]=x.useState(!1);x.useEffect(()=>{const s=e.current;if(!s||typeof IntersectionObserver>"u")return;const a=new IntersectionObserver(([l])=>n(l.isIntersecting),{threshold:.08});return a.observe(s),()=>a.disconnect()},[]),x.useEffect(()=>{const s=window.matchMedia("(prefers-reduced-motion: reduce)"),a=()=>r(s.matches);return a(),s.addEventListener?.("change",a),()=>s.removeEventListener?.("change",a)},[]);const o=t&&!i;return p.jsx("section",{className:"cinema-mobile-showcase",ref:e,"data-playing":o?"true":"false","aria-label":"Cinema Club mobile experience",children:p.jsx("div",{className:"cinema-mobile-showcase__rail",children:bo.map((s,a)=>p.jsx("figure",{className:"cinema-mobile-showcase__preview","aria-label":s.label,"data-stage":s.stage,style:{"--stage-index":a},children:p.jsx("div",{className:"cinema-mobile-showcase__device",children:p.jsxs("div",{className:"cinema-mobile-showcase__screen",children:[p.jsx("span",{className:"cinema-mobile-showcase__screen-light","aria-hidden":"true"}),p.jsx("img",{src:s.src,alt:s.alt,loading:a===0?"eager":"lazy"})]})})},s.stage))})})}function In({title:e,subtitle:t,appUrl:n,changelogUrl:i}){return p.jsxs("header",{className:"story-intro",children:[p.jsxs(Ks,{href:"/projects",className:"story-eyebrow",children:[p.jsx(eo,{"aria-hidden":"true",size:13})," Projects"]}),p.jsx("h1",{children:e}),p.jsx("h2",{className:"story-deck",children:t}),p.jsxs("div",{className:"story-meta",children:[p.jsxs("a",{href:n,target:"_blank",rel:"noreferrer",className:"story-live-link",children:["Visit ",e," ",p.jsx(Ae,{"aria-hidden":"true",size:16})]}),i&&p.jsxs("a",{href:i,target:"_blank",rel:"noreferrer",className:"story-live-link",children:["Read the changelog ",p.jsx(Ae,{"aria-hidden":"true",size:16})]})]})]})}const re={left:2/400,top:25/100,right:395/400,bottom:64/100};function wo({width:e,height:t}){const n=e*re.left,i=e*re.right,r=t*re.top,o=t*re.bottom;return p.jsxs("svg",{className:"cinema-wordmark-study__guides",viewBox:`0 0 ${e} ${t}`,preserveAspectRatio:"none","aria-hidden":"true",children:[p.jsx("path",{className:"cinema-wordmark-study__guide-line",pathLength:"1",d:`M${n} ${o+10}v10 M${n} ${o+15}H${i} M${i} ${o+10}v10`}),p.jsx("path",{className:"cinema-wordmark-study__guide-line",pathLength:"1",d:`M${n-20} ${r}h10 M${n-15} ${r}V${o} M${n-20} ${o}h10`}),p.jsxs("g",{className:"cinema-wordmark-study__note",children:[p.jsx("path",{className:"cinema-wordmark-study__extensions",d:`M${n} ${o}v10 M${i} ${o}v10 M${n} ${r}h-10 M${n} ${o}h-10`}),p.jsxs("text",{x:(n+i)/2,y:o+30,textAnchor:"middle",children:[Math.round(i-n)," px"]}),p.jsxs("text",{transform:`translate(${n-22} ${(r+o)/2}) rotate(-90)`,textAnchor:"middle",children:[Math.round(o-r)," px"]})]})]})}function ko(){const e=x.useRef(null),t=x.useRef(null),[n,i]=x.useState(!1),[r,o]=x.useState(null),s=x.useCallback(()=>{const a=t.current;if(!a||!a.complete||!a.naturalWidth)return;const{width:l,height:c}=a.getBoundingClientRect();!l||!c||o(d=>d?.width===l&&d.height===c?d:{width:l,height:c})},[]);return x.useEffect(()=>{const a=t.current;if(a){if(s(),typeof ResizeObserver<"u"){const l=new ResizeObserver(s);return l.observe(a),()=>l.disconnect()}return window.addEventListener("resize",s),()=>window.removeEventListener("resize",s)}},[s]),x.useEffect(()=>{const a=e.current;if(!a)return;let l=typeof IntersectionObserver>"u";const c=()=>i(l&&!document.hidden),d=typeof IntersectionObserver<"u"?new IntersectionObserver(([h])=>{l=h.isIntersecting,c()},{threshold:.18}):null;return d?.observe(a),document.addEventListener("visibilitychange",c),c(),()=>{d?.disconnect(),document.removeEventListener("visibilitychange",c)}},[]),p.jsx("section",{ref:e,className:"cinema-wordmark-study","data-revealed":n?"true":"false","aria-label":"Cinema Club wordmark study",children:p.jsx("div",{className:"cinema-wordmark-study__stage",children:p.jsxs("div",{className:"cinema-wordmark-study__artboard",children:[p.jsx("span",{className:"cinema-wordmark-study__axis","aria-hidden":"true"}),p.jsxs("div",{className:"cinema-wordmark-study__selection",children:[p.jsx("img",{className:"cinema-wordmark-study__logo",ref:t,src:"/project-preview-assets/cinema-story/logo-light.png",alt:"Cinema Club",onLoad:s}),p.jsxs("div",{className:"cinema-wordmark-study__ink-bounds","aria-hidden":"true",style:{inset:`${re.top*100}% ${(1-re.right)*100}% ${(1-re.bottom)*100}% ${re.left*100}%`},children:[p.jsx("svg",{className:"cinema-wordmark-study__selection-outline",children:p.jsx("rect",{className:"cinema-wordmark-study__outline-path",width:"100%",height:"100%",pathLength:"1"})}),["tl","tm","tr","ml","mr","bl","bm","br"].map(a=>p.jsx("span",{className:`cinema-wordmark-study__handle cinema-wordmark-study__handle--${a}`},a))]}),r&&p.jsx(wo,{...r})]})]})})})}const or=x.createContext({});function dn(e){const t=x.useRef(null);return t.current===null&&(t.current=e()),t.current}const _o=typeof window<"u",ar=_o?x.useLayoutEffect:x.useEffect,pn=x.createContext(null);function hn(e,t){e.indexOf(t)===-1&&e.push(t)}function it(e,t){const n=e.indexOf(t);n>-1&&e.splice(n,1)}const ee=(e,t,n)=>n>t?t:n<e?e:n;let ut=()=>{};const oe={},lr=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),cr=e=>typeof e=="object"&&e!==null,dr=e=>/^0[^.\s]+$/u.test(e);function pr(e){let t;return()=>(t===void 0&&(t=e()),t)}const G=e=>e,Fe=(...e)=>e.reduce((t,n)=>i=>n(t(i))),Le=(e,t,n)=>{const i=t-e;return i?(n-e)/i:1};class un{constructor(){this.subscriptions=[]}add(t){return hn(this.subscriptions,t),()=>it(this.subscriptions,t)}notify(t,n,i){const r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](t,n,i);else for(let o=0;o<r;o++){const s=this.subscriptions[o];s&&s(t,n,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const $=e=>e*1e3,W=e=>e/1e3,hr=(e,t)=>t?e*(1e3/t):0,ur=(e,t,n)=>(((1-3*n+3*t)*e+(3*n-6*t))*e+3*t)*e,jo=1e-7,To=12;function So(e,t,n,i,r){let o,s,a=0;do s=t+(n-t)/2,o=ur(s,i,r)-e,o>0?n=s:t=s;while(Math.abs(o)>jo&&++a<To);return s}function Oe(e,t,n,i){if(e===t&&n===i)return G;const r=o=>So(o,0,1,e,n);return o=>o===0||o===1?o:ur(r(o),t,i)}const mr=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,fr=e=>t=>1-e(1-t),gr=Oe(.33,1.53,.69,.99),mn=fr(gr),yr=mr(mn),xr=e=>e>=1?1:(e*=2)<1?.5*mn(e):.5*(2-Math.pow(2,-10*(e-1))),fn=e=>1-Math.sin(Math.acos(e)),br=fr(fn),vr=mr(fn),Po=Oe(.42,0,1,1),Co=Oe(0,0,.58,1),wr=Oe(.42,0,.58,1),Ao=e=>Array.isArray(e)&&typeof e[0]!="number",kr=e=>Array.isArray(e)&&typeof e[0]=="number",Mo={linear:G,easeIn:Po,easeInOut:wr,easeOut:Co,circIn:fn,circInOut:vr,circOut:br,backIn:mn,backInOut:yr,backOut:gr,anticipate:xr},Vo=e=>typeof e=="string",Bn=e=>{if(kr(e)){ut(e.length===4);const[t,n,i,r]=e;return Oe(t,n,i,r)}else if(Vo(e))return Mo[e];return e},We=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function Eo(e){let t=new Set,n=new Set,i=!1,r=!1;const o=new WeakSet;let s={delta:0,timestamp:0,isProcessing:!1};function a(c){o.has(c)&&(l.schedule(c),e()),c(s)}const l={schedule:(c,d=!1,h=!1)=>{const f=h&&i?t:n;return d&&o.add(c),f.add(c),c},cancel:c=>{n.delete(c),o.delete(c)},process:c=>{if(s=c,i){r=!0;return}i=!0;const d=t;t=n,n=d,t.forEach(a),t.clear(),i=!1,r&&(r=!1,l.process(c))}};return l}const Do=40;function _r(e,t){let n=!1,i=!0;const r={delta:0,timestamp:0,isProcessing:!1},o=()=>n=!0,s=We.reduce((g,b)=>(g[b]=Eo(o),g),{}),{setup:a,read:l,resolveKeyframes:c,preUpdate:d,update:h,preRender:u,render:f,postRender:m}=s,y=()=>{const g=oe.useManualTiming,b=g?r.timestamp:performance.now();n=!1,g||(r.delta=i?1e3/60:Math.max(Math.min(b-r.timestamp,Do),1)),r.timestamp=b,r.isProcessing=!0,a.process(r),l.process(r),c.process(r),d.process(r),h.process(r),u.process(r),f.process(r),m.process(r),r.isProcessing=!1,n&&t&&(i=!1,e(y))},v=()=>{n=!0,i=!0,r.isProcessing||e(y)};return{schedule:We.reduce((g,b)=>{const j=s[b];return g[b]=(M,P=!1,T=!1)=>(n||v(),j.schedule(M,P,T)),g},{}),cancel:g=>{for(let b=0;b<We.length;b++)s[We[b]].cancel(g)},state:r,steps:s}}const{schedule:C,cancel:ie,state:I,steps:vt}=_r(typeof requestAnimationFrame<"u"?requestAnimationFrame:G,!0);let qe;function Ro(){qe=void 0}const B={now:()=>(qe===void 0&&B.set(I.isProcessing||oe.useManualTiming?I.timestamp:performance.now()),qe),set:e=>{qe=e,queueMicrotask(Ro)}},jr=e=>t=>typeof t=="string"&&t.startsWith(e),Tr=jr("--"),Lo=jr("var(--"),gn=e=>Lo(e)?No.test(e.split("/*")[0].trim()):!1,No=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Fn(e){return typeof e!="string"?!1:e.split("/*")[0].includes("var(--")}const je={test:e=>typeof e=="number",parse:parseFloat,transform:e=>e},Ne={...je,transform:e=>ee(0,1,e)},Ge={...je,default:1},Me=e=>Math.round(e*1e5)/1e5,yn=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function zo(e){return e==null}const Io=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,xn=(e,t)=>n=>!!(typeof n=="string"&&Io.test(n)&&n.startsWith(e)||t&&!zo(n)&&Object.prototype.hasOwnProperty.call(n,t)),Sr=(e,t,n)=>i=>{if(typeof i!="string")return i;const[r,o,s,a]=i.match(yn);return{[e]:parseFloat(r),[t]:parseFloat(o),[n]:parseFloat(s),alpha:a!==void 0?parseFloat(a):1}},Bo=e=>ee(0,255,e),wt={...je,transform:e=>Math.round(Bo(e))},he={test:xn("rgb","red"),parse:Sr("red","green","blue"),transform:({red:e,green:t,blue:n,alpha:i=1})=>"rgba("+wt.transform(e)+", "+wt.transform(t)+", "+wt.transform(n)+", "+Me(Ne.transform(i))+")"};function Fo(e){let t="",n="",i="",r="";return e.length>5?(t=e.substring(1,3),n=e.substring(3,5),i=e.substring(5,7),r=e.substring(7,9)):(t=e.substring(1,2),n=e.substring(2,3),i=e.substring(3,4),r=e.substring(4,5),t+=t,n+=n,i+=i,r+=r),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(i,16),alpha:r?parseInt(r,16)/255:1}}const It={test:xn("#"),parse:Fo,transform:he.transform},$e=e=>({test:t=>typeof t=="string"&&t.endsWith(e)&&t.split(" ").length===1,parse:parseFloat,transform:t=>`${t}${e}`}),ne=$e("deg"),Q=$e("%"),_=$e("px"),Oo=$e("vh"),$o=$e("vw"),On={...Q,parse:e=>Q.parse(e)/100,transform:e=>Q.transform(e*100)},ve={test:xn("hsl","hue"),parse:Sr("hue","saturation","lightness"),transform:({hue:e,saturation:t,lightness:n,alpha:i=1})=>"hsla("+Math.round(e)+", "+Q.transform(Me(t))+", "+Q.transform(Me(n))+", "+Me(Ne.transform(i))+")"},D={test:e=>he.test(e)||It.test(e)||ve.test(e),parse:e=>he.test(e)?he.parse(e):ve.test(e)?ve.parse(e):It.parse(e),transform:e=>typeof e=="string"?e:e.hasOwnProperty("red")?he.transform(e):ve.transform(e),getAnimatableNone:e=>{const t=D.parse(e);return t.alpha=0,D.transform(t)}},Uo=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function Wo(e){return isNaN(e)&&typeof e=="string"&&(e.match(yn)?.length||0)+(e.match(Uo)?.length||0)>0}const Pr="number",Cr="color",Go="var",Ho="var(",$n="${}",Ko=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function _e(e){const t=e.toString(),n=[],i={color:[],number:[],var:[]},r=[];let o=0;const a=t.replace(Ko,l=>(D.test(l)?(i.color.push(o),r.push(Cr),n.push(D.parse(l))):l.startsWith(Ho)?(i.var.push(o),r.push(Go),n.push(l)):(i.number.push(o),r.push(Pr),n.push(parseFloat(l))),++o,$n)).split($n);return{values:n,split:a,indexes:i,types:r}}function Yo(e){return _e(e).values}function Ar({split:e,types:t}){const n=e.length;return i=>{let r="";for(let o=0;o<n;o++)if(r+=e[o],i[o]!==void 0){const s=t[o];s===Pr?r+=Me(i[o]):s===Cr?r+=D.transform(i[o]):r+=i[o]}return r}}function qo(e){return Ar(_e(e))}const Xo=e=>typeof e=="number"?0:D.test(e)?D.getAnimatableNone(e):e,Zo=(e,t)=>typeof e=="number"?t?.trim().endsWith("/")?e:0:Xo(e);function Jo(e){const t=_e(e);return Ar(t)(t.values.map((i,r)=>Zo(i,t.split[r])))}const Y={test:Wo,parse:Yo,createTransformer:qo,getAnimatableNone:Jo};function kt(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function Qo({hue:e,saturation:t,lightness:n,alpha:i}){e/=360,t/=100,n/=100;let r=0,o=0,s=0;if(!t)r=o=s=n;else{const a=n<.5?n*(1+t):n+t-n*t,l=2*n-a;r=kt(l,a,e+1/3),o=kt(l,a,e),s=kt(l,a,e-1/3)}return{red:Math.round(r*255),green:Math.round(o*255),blue:Math.round(s*255),alpha:i}}function rt(e,t){return n=>n>0?t:e}const A=(e,t,n)=>e+(t-e)*n,_t=(e,t,n)=>{const i=e*e,r=n*(t*t-i)+i;return r<0?0:Math.sqrt(r)},ea=[It,he,ve],ta=e=>ea.find(t=>t.test(e));function Un(e){const t=ta(e);if(!t)return!1;let n=t.parse(e);return t===ve&&(n=Qo(n)),n}const Wn=(e,t)=>{const n=Un(e),i=Un(t);if(!n||!i)return rt(e,t);const r={...n};return o=>(r.red=_t(n.red,i.red,o),r.green=_t(n.green,i.green,o),r.blue=_t(n.blue,i.blue,o),r.alpha=A(n.alpha,i.alpha,o),he.transform(r))},Bt=new Set(["none","hidden"]);function na(e,t){return Bt.has(e)?n=>n<=0?e:t:n=>n>=1?t:e}function ia(e,t){return n=>A(e,t,n)}function bn(e){return typeof e=="number"?ia:typeof e=="string"?gn(e)?rt:D.test(e)?Wn:oa:Array.isArray(e)?Mr:typeof e=="object"?D.test(e)?Wn:ra:rt}function Mr(e,t){const n=[...e],i=n.length,r=e.map((o,s)=>bn(o)(o,t[s]));return o=>{for(let s=0;s<i;s++)n[s]=r[s](o);return n}}function ra(e,t){const n={...e,...t},i={};for(const r in n)e[r]!==void 0&&t[r]!==void 0&&(i[r]=bn(e[r])(e[r],t[r]));return r=>{for(const o in i)n[o]=i[o](r);return n}}function sa(e,t){const n=[],i={color:0,var:0,number:0};for(let r=0;r<t.values.length;r++){const o=t.types[r],s=e.indexes[o][i[o]],a=e.values[s]??0;n[r]=a,i[o]++}return n}const oa=(e,t)=>{const n=Y.createTransformer(t),i=_e(e),r=_e(t);return i.indexes.var.length===r.indexes.var.length&&i.indexes.color.length===r.indexes.color.length&&i.indexes.number.length>=r.indexes.number.length?Bt.has(e)&&!r.values.length||Bt.has(t)&&!i.values.length?na(e,t):Fe(Mr(sa(i,r),r.values),n):rt(e,t)};function Vr(e,t,n){return typeof e=="number"&&typeof t=="number"&&typeof n=="number"?A(e,t,n):bn(e)(e,t)}const aa=e=>{const t=({timestamp:n})=>e(n);return{start:(n=!0)=>C.update(t,n),stop:()=>ie(t),now:()=>I.isProcessing?I.timestamp:B.now()}},Er=(e,t,n=10)=>{let i="";const r=Math.max(Math.round(t/n),2);for(let o=0;o<r;o++)i+=Math.round(e(o/(r-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`},st=2e4;function vn(e){let t=0;const n=50;let i=e.next(t);for(;!i.done&&t<st;)t+=n,i=e.next(t);return t>=st?1/0:t}function la(e,t=100,n){const i=n({...e,keyframes:[0,t]}),r=Math.min(vn(i),st);return{type:"keyframes",ease:o=>i.next(r*o).value/t,duration:W(r)}}const V={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function Ft(e,t){return e*Math.sqrt(1-t*t)}const ca=12;function da(e,t,n){let i=n;for(let r=1;r<ca;r++)i=i-e(i)/t(i);return i}const jt=.001;function pa({duration:e=V.duration,bounce:t=V.bounce,velocity:n=V.velocity,mass:i=V.mass}){let r,o,s=1-t;s=ee(V.minDamping,V.maxDamping,s),e=ee(V.minDuration,V.maxDuration,W(e)),s<1?(r=c=>{const d=c*s,h=d*e,u=d-n,f=Ft(c,s),m=Math.exp(-h);return jt-u/f*m},o=c=>{const h=c*s*e,u=h*n+n,f=Math.pow(s,2)*Math.pow(c,2)*e,m=Math.exp(-h),y=Ft(Math.pow(c,2),s);return(-r(c)+jt>0?-1:1)*((u-f)*m)/y}):(r=c=>{const d=Math.exp(-c*e),h=(c-n)*e+1;return-jt+d*h},o=c=>{const d=Math.exp(-c*e),h=(n-c)*(e*e);return d*h});const a=5/e,l=da(r,o,a);if(e=$(e),isNaN(l))return{stiffness:V.stiffness,damping:V.damping,duration:e};{const c=Math.pow(l,2)*i;return{stiffness:c,damping:s*2*Math.sqrt(i*c),duration:e}}}const ha=["duration","bounce"],ua=["stiffness","damping","mass"];function Gn(e,t){return t.some(n=>e[n]!==void 0)}function ma(e){let t={velocity:V.velocity,stiffness:V.stiffness,damping:V.damping,mass:V.mass,isResolvedFromDuration:!1,...e};if(!Gn(e,ua)&&Gn(e,ha))if(t.velocity=0,e.visualDuration){const n=e.visualDuration,i=2*Math.PI/(n*1.2),r=i*i,o=2*ee(.05,1,1-(e.bounce||0))*Math.sqrt(r);t={...t,mass:V.mass,stiffness:r,damping:o}}else{const n=pa({...e,velocity:0});t={...t,...n,mass:V.mass},t.isResolvedFromDuration=!0}return t}function ot(e=V.visualDuration,t=V.bounce){const n=typeof e!="object"?{visualDuration:e,keyframes:[0,1],bounce:t}:e;let{restSpeed:i,restDelta:r}=n;const o=n.keyframes[0],s=n.keyframes[n.keyframes.length-1],a={done:!1,value:o},{stiffness:l,damping:c,mass:d,duration:h,velocity:u,isResolvedFromDuration:f}=ma({...n,velocity:-W(n.velocity||0)}),m=u||0,y=c/(2*Math.sqrt(l*d)),v=s-o,w=W(Math.sqrt(l/d)),k=Math.abs(v)<5;i||(i=k?V.restSpeed.granular:V.restSpeed.default),r||(r=k?V.restDelta.granular:V.restDelta.default);let g,b,j,M,P,T;if(y<1)j=Ft(w,y),M=(m+y*w*v)/j,g=S=>{const E=Math.exp(-y*w*S);return s-E*(M*Math.sin(j*S)+v*Math.cos(j*S))},P=y*w*M+v*j,T=y*w*v-M*j,b=S=>Math.exp(-y*w*S)*(P*Math.sin(j*S)+T*Math.cos(j*S));else if(y===1){g=E=>s-Math.exp(-w*E)*(v+(m+w*v)*E);const S=m+w*v;b=E=>Math.exp(-w*E)*(w*S*E-m)}else{const S=w*Math.sqrt(y*y-1);g=q=>{const te=Math.exp(-y*w*q),X=Math.min(S*q,300);return s-te*((m+y*w*v)*Math.sinh(X)+S*v*Math.cosh(X))/S};const E=(m+y*w*v)/S,O=y*w*E-v*S,le=y*w*v-E*S;b=q=>{const te=Math.exp(-y*w*q),X=Math.min(S*q,300);return te*(O*Math.sinh(X)+le*Math.cosh(X))}}const N={calculatedDuration:f&&h||null,velocity:S=>$(b(S)),next:S=>{if(!f&&y<1){const O=Math.exp(-y*w*S),le=Math.sin(j*S),q=Math.cos(j*S),te=s-O*(M*le+v*q),X=$(O*(P*le+T*q));return a.done=Math.abs(X)<=i&&Math.abs(s-te)<=r,a.value=a.done?s:te,a}const E=g(S);if(f)a.done=S>=h;else{const O=$(b(S));a.done=Math.abs(O)<=i&&Math.abs(s-E)<=r}return a.value=a.done?s:E,a},toString:()=>{const S=Math.min(vn(N),st),E=Er(O=>N.next(S*O).value,S,30);return S+"ms "+E},toTransition:()=>{}};return N}ot.applyToOptions=e=>{const t=la(e,100,ot);return e.ease=t.ease,e.duration=$(t.duration),e.type="keyframes",e};const fa=5;function Dr(e,t,n){const i=Math.max(t-fa,0);return hr(n-e(i),t-i)}function Ot({keyframes:e,velocity:t=0,power:n=.8,timeConstant:i=325,bounceDamping:r=10,bounceStiffness:o=500,modifyTarget:s,min:a,max:l,restDelta:c=.5,restSpeed:d}){const h=e[0],u={done:!1,value:h},f=T=>a!==void 0&&T<a||l!==void 0&&T>l,m=T=>a===void 0?l:l===void 0||Math.abs(a-T)<Math.abs(l-T)?a:l;let y=n*t;const v=h+y,w=s===void 0?v:s(v);w!==v&&(y=w-h);const k=T=>-y*Math.exp(-T/i),g=T=>w+k(T),b=T=>{const N=k(T),S=g(T);u.done=Math.abs(N)<=c,u.value=u.done?w:S};let j,M;const P=T=>{f(u.value)&&(j=T,M=ot({keyframes:[u.value,m(u.value)],velocity:Dr(g,T,u.value),damping:r,stiffness:o,restDelta:c,restSpeed:d}))};return P(0),{calculatedDuration:null,next:T=>{let N=!1;return!M&&j===void 0&&(N=!0,b(T),P(T)),j!==void 0&&T>=j?M.next(T-j):(!N&&b(T),u)}}}function ga(e,t,n){const i=[],r=n||oe.mix||Vr,o=e.length-1;for(let s=0;s<o;s++){let a=r(e[s],e[s+1]);if(t){const l=Array.isArray(t)?t[s]||G:t;a=Fe(l,a)}i.push(a)}return i}function Rr(e,t,{clamp:n=!0,ease:i,mixer:r}={}){const o=e.length;if(ut(o===t.length),o===1)return()=>t[0];if(o===2&&t[0]===t[1])return()=>t[1];const s=e[0]===e[1];e[0]>e[o-1]&&(e=[...e].reverse(),t=[...t].reverse());const a=ga(t,i,r),l=a.length,c=d=>{if(s&&d<e[0])return t[0];let h=0;if(l>1)for(;h<e.length-2&&!(d<e[h+1]);h++);const u=Le(e[h],e[h+1],d);return a[h](u)};return n?d=>c(ee(e[0],e[o-1],d)):c}function ya(e,t){const n=e[e.length-1];for(let i=1;i<=t;i++){const r=Le(0,t,i);e.push(A(n,1,r))}}function xa(e){const t=[0];return ya(t,e.length-1),t}function ba(e,t){return e.map(n=>n*t)}function va(e,t){return e.map(()=>t||wr).splice(0,e.length-1)}function Ve({duration:e=300,keyframes:t,times:n,ease:i="easeInOut"}){const r=Ao(i)?i.map(Bn):Bn(i),o={done:!1,value:t[0]},s=ba(n&&n.length===t.length?n:xa(t),e),a=Rr(s,t,{ease:Array.isArray(r)?r:va(t,r)});return{calculatedDuration:e,next:l=>(o.value=a(l),o.done=l>=e,o)}}const wa=e=>e!==null;function mt(e,{repeat:t,repeatType:n="loop"},i,r=1){const o=e.filter(wa),a=r<0||t&&n!=="loop"&&t%2===1?0:o.length-1;return!a||i===void 0?o[a]:i}const ka={decay:Ot,inertia:Ot,tween:Ve,keyframes:Ve,spring:ot};function Lr(e){typeof e.type=="string"&&(e.type=ka[e.type])}class wn{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(t=>{this.resolve=t})}notifyFinished(){this.resolve()}then(t,n){return this.finished.then(t,n)}}const _a=e=>e/100;class ze extends wn{constructor(t){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{const{motionValue:n}=this.options;n&&n.updatedAt!==B.now()&&this.tick(B.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=t,this.initAnimation(),this.play(),t.autoplay===!1&&this.pause()}initAnimation(){const{options:t}=this;Lr(t);const{type:n=Ve,repeat:i=0,repeatDelay:r=0,repeatType:o,velocity:s=0}=t;let{keyframes:a}=t;const l=n||Ve;l!==Ve&&typeof a[0]!="number"&&(this.mixKeyframes=Fe(_a,Vr(a[0],a[1])),a=[0,100]);const c=l({...t,keyframes:a});o==="mirror"&&(this.mirroredGenerator=l({...t,keyframes:[...a].reverse(),velocity:-s})),c.calculatedDuration===null&&(c.calculatedDuration=vn(c));const{calculatedDuration:d}=c;this.calculatedDuration=d,this.resolvedDuration=d+r,this.totalDuration=this.resolvedDuration*(i+1)-r,this.generator=c}updateTime(t){const n=Math.round(t-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=n}tick(t,n=!1){const{generator:i,totalDuration:r,mixKeyframes:o,mirroredGenerator:s,resolvedDuration:a,calculatedDuration:l}=this;if(this.startTime===null)return i.next(0);const{delay:c=0,keyframes:d,repeat:h,repeatType:u,repeatDelay:f,type:m,onUpdate:y,finalKeyframe:v}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,t):this.speed<0&&(this.startTime=Math.min(t-r/this.speed,this.startTime)),n?this.currentTime=t:this.updateTime(t);const w=this.currentTime-c*(this.playbackSpeed>=0?1:-1),k=this.playbackSpeed>=0?w<0:w>r;this.currentTime=Math.max(w,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=r);let g=this.currentTime,b=i;if(h){const T=Math.min(this.currentTime,r)/a;let N=Math.floor(T),S=T%1;!S&&T>=1&&(S=1),S===1&&N--,N=Math.min(N,h+1),N%2&&(u==="reverse"?(S=1-S,f&&(S-=f/a)):u==="mirror"&&(b=s)),g=ee(0,1,S)*a}let j;k?(this.delayState.value=d[0],j=this.delayState):j=b.next(g),o&&!k&&(j.value=o(j.value));let{done:M}=j;!k&&l!==null&&(M=this.playbackSpeed>=0?this.currentTime>=r:this.currentTime<=0);const P=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&M);return P&&m!==Ot&&(j.value=mt(d,this.options,v,this.speed)),y&&y(j.value),P&&this.finish(),j}then(t,n){return this.finished.then(t,n)}get duration(){return W(this.calculatedDuration)}get iterationDuration(){const{delay:t=0}=this.options||{};return this.duration+W(t)}get time(){return W(this.currentTime)}set time(t){t=$(t),this.currentTime=t,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=t:this.driver&&(this.startTime=this.driver.now()-t/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=t,this.tick(t))}getGeneratorVelocity(){const t=this.currentTime;if(t<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(t);const n=this.generator.next(t).value;return Dr(i=>this.generator.next(i).value,t,n)}get speed(){return this.playbackSpeed}set speed(t){const n=this.playbackSpeed!==t;n&&this.driver&&this.updateTime(B.now()),this.playbackSpeed=t,n&&this.driver&&(this.time=W(this.currentTime))}play(){if(this.isStopped)return;const{driver:t=aa,startTime:n}=this.options;this.driver||(this.driver=t(r=>this.tick(r))),this.options.onPlay?.();const i=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=i):this.holdTime!==null?this.startTime=i-this.holdTime:this.startTime||(this.startTime=n??i),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(B.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state="finished",this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(t){return this.startTime=0,this.tick(t,!0)}attachTimeline(t){return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),this.driver?.stop(),t.observe(this)}}function ja(e){for(let t=1;t<e.length;t++)e[t]??(e[t]=e[t-1])}const ue=e=>e*180/Math.PI,$t=e=>{const t=ue(Math.atan2(e[1],e[0]));return Ut(t)},Ta={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:e=>(Math.abs(e[0])+Math.abs(e[3]))/2,rotate:$t,rotateZ:$t,skewX:e=>ue(Math.atan(e[1])),skewY:e=>ue(Math.atan(e[2])),skew:e=>(Math.abs(e[1])+Math.abs(e[2]))/2},Ut=e=>(e=e%360,e<0&&(e+=360),e),Hn=$t,Kn=e=>Math.sqrt(e[0]*e[0]+e[1]*e[1]),Yn=e=>Math.sqrt(e[4]*e[4]+e[5]*e[5]),Sa={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Kn,scaleY:Yn,scale:e=>(Kn(e)+Yn(e))/2,rotateX:e=>Ut(ue(Math.atan2(e[6],e[5]))),rotateY:e=>Ut(ue(Math.atan2(-e[2],e[0]))),rotateZ:Hn,rotate:Hn,skewX:e=>ue(Math.atan(e[4])),skewY:e=>ue(Math.atan(e[1])),skew:e=>(Math.abs(e[1])+Math.abs(e[4]))/2};function Wt(e){return e.includes("scale")?1:0}function Gt(e,t){if(!e||e==="none")return Wt(t);const n=e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let i,r;if(n)i=Sa,r=n;else{const a=e.match(/^matrix\(([-\d.e\s,]+)\)$/u);i=Ta,r=a}if(!r)return Wt(t);const o=i[t],s=r[1].split(",").map(Ca);return typeof o=="function"?o(s):s[o]}const Pa=(e,t)=>{const{transform:n="none"}=getComputedStyle(e);return Gt(n,t)};function Ca(e){return parseFloat(e.trim())}const Te=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Se=new Set([...Te,"pathRotation"]),qn=e=>e===je||e===_,Aa=new Set(["x","y","z"]),Ma=Te.filter(e=>!Aa.has(e));function Va(e){const t=[];return Ma.forEach(n=>{const i=e.getValue(n);i!==void 0&&(t.push([n,i.get()]),i.set(n.startsWith("scale")?1:0))}),t}const se={width:({x:e},{paddingLeft:t="0",paddingRight:n="0",boxSizing:i})=>{const r=e.max-e.min;return i==="border-box"?r:r-parseFloat(t)-parseFloat(n)},height:({y:e},{paddingTop:t="0",paddingBottom:n="0",boxSizing:i})=>{const r=e.max-e.min;return i==="border-box"?r:r-parseFloat(t)-parseFloat(n)},top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:(e,{transform:t})=>Gt(t,"x"),y:(e,{transform:t})=>Gt(t,"y")};se.translateX=se.x;se.translateY=se.y;const me=new Set;let Ht=!1,Kt=!1,Yt=!1;function Nr(){if(Kt){const e=Array.from(me).filter(i=>i.needsMeasurement),t=new Set(e.map(i=>i.element)),n=new Map;t.forEach(i=>{const r=Va(i);r.length&&(n.set(i,r),i.render())}),e.forEach(i=>i.measureInitialState()),t.forEach(i=>{i.render();const r=n.get(i);r&&r.forEach(([o,s])=>{i.getValue(o)?.set(s)})}),e.forEach(i=>i.measureEndState()),e.forEach(i=>{i.suspendedScrollY!==void 0&&window.scrollTo(0,i.suspendedScrollY)})}Kt=!1,Ht=!1,me.forEach(e=>e.complete(Yt)),me.clear()}function zr(){me.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(Kt=!0)})}function Ea(){Yt=!0,zr(),Nr(),Yt=!1}class kn{constructor(t,n,i,r,o,s=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...t],this.onComplete=n,this.name=i,this.motionValue=r,this.element=o,this.isAsync=s}scheduleResolve(){this.state="scheduled",this.isAsync?(me.add(this),Ht||(Ht=!0,C.read(zr),C.resolveKeyframes(Nr))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:t,name:n,element:i,motionValue:r}=this;if(t[0]===null){const o=r?.get(),s=t[t.length-1];if(o!==void 0)t[0]=o;else if(i&&n){const a=i.readValue(n,s);a!=null&&(t[0]=a)}t[0]===void 0&&(t[0]=s),r&&o===void 0&&r.set(t[0])}ja(t)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(t=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,t),me.delete(this)}cancel(){this.state==="scheduled"&&(me.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const Da=e=>e.startsWith("--");function Ir(e,t,n){Da(t)?e.style.setProperty(t,n):e.style[t]=n}const Ra={};function Br(e,t){const n=pr(e);return()=>Ra[t]??n()}const La=Br(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),Fr=Br(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),Ce=([e,t,n,i])=>`cubic-bezier(${e}, ${t}, ${n}, ${i})`,Xn={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Ce([0,.65,.55,1]),circOut:Ce([.55,0,1,.45]),backIn:Ce([.31,.01,.66,-.59]),backOut:Ce([.33,1.53,.69,.99])};function Or(e,t){if(e)return typeof e=="function"?Fr()?Er(e,t):"ease-out":kr(e)?Ce(e):Array.isArray(e)?e.map(n=>Or(n,t)||Xn.easeOut):Xn[e]}function Na(e,t,n,{delay:i=0,duration:r=300,repeat:o=0,repeatType:s="loop",ease:a="easeOut",times:l}={},c=void 0){const d={[t]:n};l&&(d.offset=l);const h=Or(a,r);Array.isArray(h)&&(d.easing=h);const u={delay:i,duration:r,easing:Array.isArray(h)?"linear":h,fill:"both",iterations:o+1,direction:s==="reverse"?"alternate":"normal"};return c&&(u.pseudoElement=c),e.animate(d,u)}function $r(e){return typeof e=="function"&&"applyToOptions"in e}function za({type:e,...t}){return $r(e)&&Fr()?e.applyToOptions(t):(t.duration??(t.duration=300),t.ease??(t.ease="easeOut"),t)}class Ur extends wn{constructor(t){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!t)return;const{element:n,name:i,keyframes:r,pseudoElement:o,allowFlatten:s=!1,finalKeyframe:a,onComplete:l}=t;this.isPseudoElement=!!o,this.allowFlatten=s,this.options=t,ut(typeof t.type!="string");const c=za(t);this.animation=Na(n,i,r,c,o),c.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!o){const d=mt(r,this.options,a,this.speed);this.updateMotionValue&&this.updateMotionValue(d),Ir(n,i,d),this.animation.cancel()}l?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:t}=this;t==="idle"||t==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){const t=this.options?.element;!this.isPseudoElement&&t?.isConnected&&this.animation.commitStyles?.()}get duration(){const t=this.animation.effect?.getComputedTiming?.().duration||0;return W(Number(t))}get iterationDuration(){const{delay:t=0}=this.options||{};return this.duration+W(t)}get time(){return W(Number(this.animation.currentTime)||0)}set time(t){const n=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=$(t),n&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(t){t<0&&(this.finishedTime=null),this.animation.playbackRate=t}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(t){this.manualStartTime=this.animation.startTime=t}attachTimeline({timeline:t,rangeStart:n,rangeEnd:i,observe:r}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,t&&La()?(this.animation.timeline=t,n&&(this.animation.rangeStart=n),i&&(this.animation.rangeEnd=i),G):r(this)}}const Wr={anticipate:xr,backInOut:yr,circInOut:vr};function Ia(e){return e in Wr}function Ba(e){typeof e.ease=="string"&&Ia(e.ease)&&(e.ease=Wr[e.ease])}const Tt=10;class Fa extends Ur{constructor(t){Ba(t),Lr(t),super(t),t.startTime!==void 0&&t.autoplay!==!1&&(this.startTime=t.startTime),this.options=t}updateMotionValue(t){const{motionValue:n,onUpdate:i,onComplete:r,element:o,...s}=this.options;if(!n)return;if(t!==void 0){n.set(t);return}const a=new ze({...s,autoplay:!1}),l=Math.max(Tt,B.now()-this.startTime),c=ee(0,Tt,l-Tt),d=a.sample(l).value,{name:h}=this.options;o&&h&&Ir(o,h,d),n.setWithVelocity(a.sample(Math.max(0,l-c)).value,d,c),a.stop()}}const Zn=(e,t)=>t==="zIndex"?!1:!!(typeof e=="number"||Array.isArray(e)||typeof e=="string"&&(Y.test(e)||e==="0")&&!e.startsWith("url("));function Oa(e){const t=e[0];if(e.length===1)return!0;for(let n=0;n<e.length;n++)if(e[n]!==t)return!0}function $a(e,t,n,i){const r=e[0];if(r===null)return!1;if(t==="display"||t==="visibility")return!0;const o=e[e.length-1],s=Zn(r,t),a=Zn(o,t);return!s||!a?!1:Oa(e)||(n==="spring"||$r(n))&&i}function qt(e){e.duration=0,e.type="keyframes"}const Gr=new Set(["opacity","clipPath","filter","transform","backgroundColor"]),Ua=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function Wa(e){for(let t=0;t<e.length;t++)if(typeof e[t]=="string"&&Ua.test(e[t]))return!0;return!1}const Ga=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),Ha=pr(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function Ka(e){const{motionValue:t,name:n,repeatDelay:i,repeatType:r,damping:o,type:s,keyframes:a}=e,l=t?.owner?.current;if(!(l instanceof HTMLElement)&&!(l instanceof SVGElement))return!1;const{onUpdate:c,transformTemplate:d}=t.owner.getProps();return Ha()&&n&&(Gr.has(n)||Ga.has(n)&&Wa(a))&&(n!=="transform"||!d)&&!c&&!i&&r!=="mirror"&&o!==0&&s!=="inertia"}const Ya=40;class qa extends wn{constructor({autoplay:t=!0,delay:n=0,type:i="keyframes",repeat:r=0,repeatDelay:o=0,repeatType:s="loop",keyframes:a,name:l,motionValue:c,element:d,...h}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=B.now();const u={autoplay:t,delay:n,type:i,repeat:r,repeatDelay:o,repeatType:s,name:l,motionValue:c,element:d,...h},f=d?.KeyframeResolver||kn;this.keyframeResolver=new f(a,(m,y,v)=>this.onKeyframesResolved(m,y,u,!v),l,c,d),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(t,n,i,r){this.keyframeResolver=void 0;const{name:o,type:s,velocity:a,delay:l,isHandoff:c,onUpdate:d}=i;this.resolvedAt=B.now();let h=!0;$a(t,o,s,a)||(h=!1,(oe.instantAnimations||!l)&&d?.(mt(t,i,n)),t[0]=t[t.length-1],qt(i),i.repeat=0);const f={startTime:r?this.resolvedAt?this.resolvedAt-this.createdAt>Ya?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:n,...i,keyframes:t},m=h&&!c&&Ka(f),y=f.motionValue?.owner?.current;let v;if(m)try{v=new Fa({...f,element:y})}catch{v=new ze(f)}else v=new ze(f);v.finished.then(()=>{this.notifyFinished()}).catch(G),this.pendingTimeline&&(this.stopTimeline=v.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=v}get finished(){return this._animation?this.animation.finished:this._finished}then(t,n){return this.finished.finally(t).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),Ea()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(t){this.animation.time=t}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(t){this.animation.speed=t}get startTime(){return this.animation.startTime}attachTimeline(t){return this._animation?this.stopTimeline=this.animation.attachTimeline(t):this.pendingTimeline=t,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}}function Hr(e,t,n,i=0,r=1){const o=Array.from(e).sort((c,d)=>c.sortNodePosition(d)).indexOf(t),s=e.size,a=(s-1)*i;return typeof n=="function"?n(o,s):r===1?o*i:a-o*i}const Jn=30,Xa=e=>!isNaN(parseFloat(e)),Ee={current:void 0};class Za{constructor(t,n={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=i=>{const r=B.now();if(this.updatedAt!==r&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(i),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(const o of this.dependents)o.dirty()},this.hasAnimated=!1,this.setCurrent(t),this.owner=n.owner}setCurrent(t){this.current=t,this.updatedAt=B.now(),this.canTrackVelocity===null&&t!==void 0&&(this.canTrackVelocity=Xa(this.current))}setPrevFrameValue(t=this.current){this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt}onChange(t){return this.on("change",t)}on(t,n){this.events[t]||(this.events[t]=new un);const i=this.events[t].add(n);return t==="change"?()=>{i(),C.read(()=>{this.events.change.getSize()||this.stop()})}:i}clearListeners(){for(const t in this.events)this.events[t].clear()}attach(t,n){this.passiveEffect=t,this.stopPassiveEffect=n}set(t){this.passiveEffect?this.passiveEffect(t,this.updateAndNotify):this.updateAndNotify(t)}setWithVelocity(t,n,i){this.set(n),this.prev=void 0,this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt-i}jump(t,n=!0){this.updateAndNotify(t),this.prev=t,this.prevUpdatedAt=this.prevFrameValue=void 0,n&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(t){this.dependents||(this.dependents=new Set),this.dependents.add(t)}removeDependent(t){this.dependents&&this.dependents.delete(t)}get(){return Ee.current&&Ee.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){const t=B.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||t-this.updatedAt>Jn)return 0;const n=Math.min(this.updatedAt-this.prevUpdatedAt,Jn);return hr(parseFloat(this.current)-parseFloat(this.prevFrameValue),n)}start(t){return this.stop(),new Promise(n=>{this.hasAnimated=!0,this.animation=t(n),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function ge(e,t){return new Za(e,t)}function Kr(e,t){if(e?.inherit&&t){const{inherit:n,...i}=e;return{...t,...i}}return e}function _n(e,t){const n=e?.[t]??e?.default??e;return n!==e?Kr(n,e):n}const Ja={type:"spring",stiffness:500,damping:25,restSpeed:10},Qa=e=>({type:"spring",stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),el={type:"keyframes",duration:.8},tl={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},nl=(e,{keyframes:t})=>t.length>2?el:Se.has(e)?e.startsWith("scale")?Qa(t[1]):Ja:tl,il=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function rl(e){for(const t in e)if(!il.has(t))return!0;return!1}const jn=(e,t,n,i={},r,o)=>s=>{const a=_n(i,e)||{},l=a.delay||i.delay||0;let{elapsed:c=0}=i;c=c-$(l);const d={keyframes:Array.isArray(n)?n:[null,n],ease:"easeOut",velocity:t.getVelocity(),...a,delay:-c,onUpdate:u=>{t.set(u),a.onUpdate&&a.onUpdate(u)},onComplete:()=>{s(),a.onComplete&&a.onComplete()},name:e,motionValue:t,element:o?void 0:r};rl(a)||Object.assign(d,nl(e,d)),d.duration&&(d.duration=$(d.duration)),d.repeatDelay&&(d.repeatDelay=$(d.repeatDelay)),d.from!==void 0&&(d.keyframes[0]=d.from);let h=!1;if((d.type===!1||d.duration===0&&!d.repeatDelay)&&(qt(d),d.delay===0&&(h=!0)),(oe.instantAnimations||oe.skipAnimations||r?.shouldSkipAnimations||a.skipAnimations)&&(h=!0,qt(d),d.delay=0),d.allowFlatten=!a.type&&!a.ease,h&&!o&&t.get()!==void 0){const u=mt(d.keyframes,a);if(u!==void 0){C.update(()=>{d.onUpdate(u),d.onComplete()});return}}return a.isSync?new ze(d):new qa(d)},sl=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function ol(e){const t=sl.exec(e);if(!t)return[,];const[,n,i,r]=t;return[`--${n??i}`,r]}function Yr(e,t,n=1){const[i,r]=ol(e);if(!i)return;const o=window.getComputedStyle(t).getPropertyValue(i);if(o){const s=o.trim();return lr(s)?parseFloat(s):s}return gn(r)?Yr(r,t,n+1):r}function Qn(e){const t=[{},{}];return e?.values.forEach((n,i)=>{t[0][i]=n.get(),t[1][i]=n.getVelocity()}),t}function Tn(e,t,n,i){if(typeof t=="function"){const[r,o]=Qn(i);t=t(n!==void 0?n:e.custom,r,o)}if(typeof t=="string"&&(t=e.variants&&e.variants[t]),typeof t=="function"){const[r,o]=Qn(i);t=t(n!==void 0?n:e.custom,r,o)}return t}function fe(e,t,n){const i=e.getProps();return Tn(i,t,n!==void 0?n:i.custom,e)}const qr=new Set(["width","height","top","left","right","bottom",...Te]),Xt=e=>Array.isArray(e);function al(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,ge(n))}function ll(e){return Xt(e)?e[e.length-1]||0:e}function cl(e,t){const n=fe(e,t);let{transitionEnd:i={},transition:r={},...o}=n||{};o={...o,...i};for(const s in o){const a=ll(o[s]);al(e,s,a)}}const L=e=>!!(e&&e.getVelocity);function dl(e){return!!(L(e)&&e.add)}function Zt(e,t){const n=e.getValue("willChange");if(dl(n))return n.add(t);if(!n&&oe.WillChange){const i=new oe.WillChange("auto");e.addValue("willChange",i),i.add(t)}}function Sn(e){return e.replace(/([A-Z])/g,t=>`-${t.toLowerCase()}`)}const pl="framerAppearId",Xr="data-"+Sn(pl);function Zr(e){return e.props[Xr]}function hl({protectedKeys:e,needsAnimating:t},n){const i=e.hasOwnProperty(n)&&t[n]!==!0;return t[n]=!1,i}function Jr(e,t,{delay:n=0,transitionOverride:i,type:r}={}){let{transition:o,transitionEnd:s,...a}=t;const l=e.getDefaultTransition();o=o?Kr(o,l):l;const c=o?.reduceMotion,d=o?.skipAnimations;i&&(o=i);const h=[],u=r&&e.animationState&&e.animationState.getState()[r],f=o?.path;f&&f.animateVisualElement(e,a,o,n,h);for(const m in a){const y=e.getValue(m,e.latestValues[m]??null),v=a[m];if(v===void 0||u&&hl(u,m))continue;const w={delay:n,..._n(o||{},m)};d&&(w.skipAnimations=!0);const k=y.get();if(k!==void 0&&!y.isAnimating()&&!Array.isArray(v)&&v===k&&!w.velocity){C.update(()=>y.set(v));continue}let g=!1;if(window.MotionHandoffAnimation){const M=Zr(e);if(M){const P=window.MotionHandoffAnimation(M,m,C);P!==null&&(w.startTime=P,g=!0)}}Zt(e,m);const b=c??e.shouldReduceMotion;y.start(jn(m,y,v,b&&qr.has(m)?{type:!1}:w,e,g));const j=y.animation;j&&h.push(j)}if(s){const m=()=>C.update(()=>{s&&cl(e,s)});h.length?Promise.all(h).then(m):m()}return h}function Jt(e,t,n={}){const i=fe(e,t,n.type==="exit"?e.presenceContext?.custom:void 0);let{transition:r=e.getDefaultTransition()||{}}=i||{};n.transitionOverride&&(r=n.transitionOverride);const o=i?()=>Promise.all(Jr(e,i,n)):()=>Promise.resolve(),s=e.variantChildren&&e.variantChildren.size?(l=0)=>{const{delayChildren:c=0,staggerChildren:d,staggerDirection:h}=r;return ul(e,t,l,c,d,h,n)}:()=>Promise.resolve(),{when:a}=r;if(a){const[l,c]=a==="beforeChildren"?[o,s]:[s,o];return l().then(()=>c())}else return Promise.all([o(),s(n.delay)])}function ul(e,t,n=0,i=0,r=0,o=1,s){const a=[];for(const l of e.variantChildren)l.notify("AnimationStart",t),a.push(Jt(l,t,{...s,delay:n+(typeof i=="function"?0:i)+Hr(e.variantChildren,l,i,r,o)}).then(()=>l.notify("AnimationComplete",t)));return Promise.all(a)}function ml(e,t,n={}){e.notify("AnimationStart",t);let i;if(Array.isArray(t)){const r=t.map(o=>Jt(e,o,n));i=Promise.all(r)}else if(typeof t=="string")i=Jt(e,t,n);else{const r=typeof t=="function"?fe(e,t,n.custom):t;i=Promise.all(Jr(e,r,n))}return i.then(()=>{e.notify("AnimationComplete",t)})}const fl={test:e=>e==="auto",parse:e=>e},Qr=e=>t=>t.test(e),es=[je,_,Q,ne,$o,Oo,fl],ei=e=>es.find(Qr(e));function gl(e){return typeof e=="number"?e===0:e!==null?e==="none"||e==="0"||dr(e):!0}const yl=new Set(["brightness","contrast","saturate","opacity"]);function xl(e){const[t,n]=e.slice(0,-1).split("(");if(t==="drop-shadow")return e;const[i]=n.match(yn)||[];if(!i)return e;const r=n.replace(i,"");let o=yl.has(t)?1:0;return i!==n&&(o*=100),t+"("+o+r+")"}const bl=/\b([a-z-]*)\(.*?\)/gu,Qt={...Y,getAnimatableNone:e=>{const t=e.match(bl);return t?t.map(xl).join(" "):e}},en={...Y,getAnimatableNone:e=>{const t=Y.parse(e);return Y.createTransformer(e)(t.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}},ti={...je,transform:Math.round},vl={rotate:ne,pathRotation:ne,rotateX:ne,rotateY:ne,rotateZ:ne,scale:Ge,scaleX:Ge,scaleY:Ge,scaleZ:Ge,skew:ne,skewX:ne,skewY:ne,distance:_,translateX:_,translateY:_,translateZ:_,x:_,y:_,z:_,perspective:_,transformPerspective:_,opacity:Ne,originX:On,originY:On,originZ:_},at={borderWidth:_,borderTopWidth:_,borderRightWidth:_,borderBottomWidth:_,borderLeftWidth:_,borderRadius:_,borderTopLeftRadius:_,borderTopRightRadius:_,borderBottomRightRadius:_,borderBottomLeftRadius:_,width:_,maxWidth:_,height:_,maxHeight:_,top:_,right:_,bottom:_,left:_,inset:_,insetBlock:_,insetBlockStart:_,insetBlockEnd:_,insetInline:_,insetInlineStart:_,insetInlineEnd:_,padding:_,paddingTop:_,paddingRight:_,paddingBottom:_,paddingLeft:_,paddingBlock:_,paddingBlockStart:_,paddingBlockEnd:_,paddingInline:_,paddingInlineStart:_,paddingInlineEnd:_,margin:_,marginTop:_,marginRight:_,marginBottom:_,marginLeft:_,marginBlock:_,marginBlockStart:_,marginBlockEnd:_,marginInline:_,marginInlineStart:_,marginInlineEnd:_,fontSize:_,backgroundPositionX:_,backgroundPositionY:_,...vl,zIndex:ti,fillOpacity:Ne,strokeOpacity:Ne,numOctaves:ti},wl={...at,color:D,backgroundColor:D,outlineColor:D,fill:D,stroke:D,borderColor:D,borderTopColor:D,borderRightColor:D,borderBottomColor:D,borderLeftColor:D,filter:Qt,WebkitFilter:Qt,mask:en,WebkitMask:en},ts=e=>wl[e],kl=new Set([Qt,en]);function ns(e,t){let n=ts(e);return kl.has(n)||(n=Y),n.getAnimatableNone?n.getAnimatableNone(t):void 0}const _l=new Set(["auto","none","0"]);function jl(e,t,n){let i=0,r;for(;i<e.length&&!r;){const o=e[i];typeof o=="string"&&!_l.has(o)&&_e(o).values.length&&(r=e[i]),i++}if(r&&n)for(const o of t)e[o]=ns(n,r)}class Tl extends kn{constructor(t,n,i,r,o){super(t,n,i,r,o,!0)}readKeyframes(){const{unresolvedKeyframes:t,element:n,name:i}=this;if(!n||!n.current)return;super.readKeyframes();for(let d=0;d<t.length;d++){let h=t[d];if(typeof h=="string"&&(h=h.trim(),gn(h))){const u=Yr(h,n.current);u!==void 0&&(t[d]=u),d===t.length-1&&(this.finalKeyframe=h)}}if(this.resolveNoneKeyframes(),!qr.has(i)||t.length!==2)return;const[r,o]=t,s=ei(r),a=ei(o),l=Fn(r),c=Fn(o);if(l!==c&&se[i]){this.needsMeasurement=!0;return}if(s!==a)if(qn(s)&&qn(a))for(let d=0;d<t.length;d++){const h=t[d];typeof h=="string"&&(t[d]=parseFloat(h))}else se[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:t,name:n}=this,i=[];for(let r=0;r<t.length;r++)(t[r]===null||gl(t[r]))&&i.push(r);i.length&&jl(t,i,n)}measureInitialState(){const{element:t,unresolvedKeyframes:n,name:i}=this;if(!t||!t.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=se[i](t.measureViewportBox(),window.getComputedStyle(t.current)),n[0]=this.measuredOrigin;const r=n[n.length-1];r!==void 0&&t.getValue(i,r).jump(r,!1)}measureEndState(){const{element:t,name:n,unresolvedKeyframes:i}=this;if(!t||!t.current)return;const r=t.getValue(n);r&&r.jump(this.measuredOrigin,!1);const o=i.length-1,s=i[o];i[o]=se[n](t.measureViewportBox(),window.getComputedStyle(t.current)),s!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=s),this.removedTransforms?.length&&this.removedTransforms.forEach(([a,l])=>{t.getValue(a).set(l)}),this.resolveNoneKeyframes()}}const Pn=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function is(e,t,n){if(e==null)return[];if(e instanceof EventTarget)return[e];if(typeof e=="string"){let i=document;const r=n?.[e]??i.querySelectorAll(e);return r?Array.from(r):[]}return Array.from(e).filter(i=>i!=null)}const tn=(e,t)=>t&&typeof e=="number"?t.transform(e):e;function Sl(e){return cr(e)&&"offsetHeight"in e&&!("ownerSVGElement"in e)}const{schedule:Cn}=_r(queueMicrotask,!1),K={x:!1,y:!1};function rs(){return K.x||K.y}function Pl(e){return e==="x"||e==="y"?K[e]?null:(K[e]=!0,()=>{K[e]=!1}):K.x||K.y?null:(K.x=K.y=!0,()=>{K.x=K.y=!1})}function ss(e,t){const n=is(e),i=new AbortController,r={passive:!0,...t,signal:i.signal};return[n,r,()=>i.abort()]}function Cl(e){return!(e.pointerType==="touch"||rs())}function Al(e,t,n={}){const[i,r,o]=ss(e,n);return i.forEach(s=>{let a=!1,l=!1,c;const d=()=>{s.removeEventListener("pointerleave",m)},h=v=>{c&&(c(v),c=void 0),d()},u=v=>{a=!1,window.removeEventListener("pointerup",u),window.removeEventListener("pointercancel",u),l&&(l=!1,h(v))},f=()=>{a=!0,window.addEventListener("pointerup",u,r),window.addEventListener("pointercancel",u,r)},m=v=>{if(v.pointerType!=="touch"){if(a){l=!0;return}h(v)}},y=v=>{if(!Cl(v))return;l=!1;const w=t(s,v);typeof w=="function"&&(c=w,s.addEventListener("pointerleave",m,r))};s.addEventListener("pointerenter",y,r),s.addEventListener("pointerdown",f,r)}),o}const os=(e,t)=>t?e===t?!0:os(e,t.parentElement):!1,An=e=>e.pointerType==="mouse"?typeof e.button!="number"||e.button<=0:e.isPrimary!==!1,Ml=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Vl(e){return Ml.has(e.tagName)||e.isContentEditable===!0}const El=new Set(["INPUT","SELECT","TEXTAREA"]);function Dl(e){return El.has(e.tagName)||e.isContentEditable===!0}const Xe=new WeakSet;function ni(e){return t=>{t.key==="Enter"&&e(t)}}function St(e,t){e.dispatchEvent(new PointerEvent("pointer"+t,{isPrimary:!0,bubbles:!0}))}const Rl=(e,t)=>{const n=e.currentTarget;if(!n)return;const i=ni(()=>{if(Xe.has(n))return;St(n,"down");const r=ni(()=>{St(n,"up")}),o=()=>St(n,"cancel");n.addEventListener("keyup",r,t),n.addEventListener("blur",o,t)});n.addEventListener("keydown",i,t),n.addEventListener("blur",()=>n.removeEventListener("keydown",i),t)};function ii(e){return An(e)&&!rs()}const ri=new WeakSet;function Ll(e,t,n={}){const[i,r,o]=ss(e,n),s=a=>{const l=a.currentTarget;if(!ii(a)||ri.has(a))return;Xe.add(l),n.stopPropagation&&ri.add(a);const c=t(l,a),d={...r,capture:!0},h=(m,y)=>{window.removeEventListener("pointerup",u,d),window.removeEventListener("pointercancel",f,d),Xe.has(l)&&Xe.delete(l),ii(m)&&typeof c=="function"&&c(m,{success:y})},u=m=>{h(m,l===window||l===document||n.useGlobalTarget||os(l,m.target))},f=m=>{h(m,!1)};window.addEventListener("pointerup",u,d),window.addEventListener("pointercancel",f,d)};return i.forEach(a=>{(n.useGlobalTarget?window:a).addEventListener("pointerdown",s,r),Sl(a)&&(a.addEventListener("focus",c=>Rl(c,r)),!Vl(a)&&!a.hasAttribute("tabindex")&&(a.tabIndex=0))}),o}function Mn(e){return cr(e)&&"ownerSVGElement"in e}const Ze=new WeakMap;let Je;const as=(e,t,n)=>(i,r)=>r&&r[0]?r[0][e+"Size"]:Mn(i)&&"getBBox"in i?i.getBBox()[t]:i[n],Nl=as("inline","width","offsetWidth"),zl=as("block","height","offsetHeight");function Il({target:e,borderBoxSize:t}){Ze.get(e)?.forEach(n=>{n(e,{get width(){return Nl(e,t)},get height(){return zl(e,t)}})})}function Bl(e){e.forEach(Il)}function Fl(){typeof ResizeObserver>"u"||(Je=new ResizeObserver(Bl))}function Ol(e,t){Je||Fl();const n=is(e);return n.forEach(i=>{let r=Ze.get(i);r||(r=new Set,Ze.set(i,r)),r.add(t),Je?.observe(i)}),()=>{n.forEach(i=>{const r=Ze.get(i);r?.delete(t),r?.size||Je?.unobserve(i)})}}const Qe=new Set;let we;function $l(){we=()=>{const e={get width(){return window.innerWidth},get height(){return window.innerHeight}};Qe.forEach(t=>t(e))},window.addEventListener("resize",we)}function Ul(e){return Qe.add(e),we||$l(),()=>{Qe.delete(e),!Qe.size&&typeof we=="function"&&(window.removeEventListener("resize",we),we=void 0)}}function si(e,t){return typeof e=="function"?Ul(e):Ol(e,t)}function Wl(e){return Mn(e)&&e.tagName==="svg"}function Gl(...e){const t=!Array.isArray(e[0]),n=t?0:-1,i=e[0+n],r=e[1+n],o=e[2+n],s=e[3+n],a=Rr(r,o,s);return t?a(i):a}function Hl(e,t,n={}){const i=e.get();let r=null,o=i,s;const a=typeof i=="string"?i.replace(/[\d.-]/g,""):void 0,l=()=>{r&&(r.stop(),r=null),e.animation=void 0},c=()=>{const h=oi(e.get()),u=oi(o);if(h===u){l();return}const f=r?r.getGeneratorVelocity():e.getVelocity();l(),r=new ze({keyframes:[h,u],velocity:f,type:"spring",restDelta:.001,restSpeed:.01,...n,onUpdate:s})},d=()=>{c(),e.animation=r??void 0,e.events.animationStart?.notify(),r?.then(()=>{e.animation=void 0,e.events.animationComplete?.notify()})};if(e.attach((h,u)=>{o=h,s=f=>u(Pt(f,a)),C.postRender(d)},l),L(t)){let h=n.skipInitialAnimation===!0;const u=t.on("change",m=>{h?(h=!1,e.jump(Pt(m,a),!1)):e.set(Pt(m,a))}),f=e.on("destroy",u);return()=>{u(),f()}}return l}function Pt(e,t){return t?e+t:e}function oi(e){return typeof e=="number"?e:parseFloat(e)}const Kl=[...es,D,Y],Yl=e=>Kl.find(Qr(e)),ai=()=>({translate:0,scale:1,origin:0,originPoint:0}),ke=()=>({x:ai(),y:ai()}),li=()=>({min:0,max:0}),R=()=>({x:li(),y:li()}),ql=new WeakMap;function ft(e){return e!==null&&typeof e=="object"&&typeof e.start=="function"}function Ie(e){return typeof e=="string"||Array.isArray(e)}const Vn=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],En=["initial",...Vn];function gt(e){return ft(e.animate)||En.some(t=>Ie(e[t]))}function ls(e){return!!(gt(e)||e.variants)}function Xl(e,t,n){for(const i in t){const r=t[i],o=n[i];if(L(r))e.addValue(i,r);else if(L(o))e.addValue(i,ge(r,{owner:e}));else if(o!==r)if(e.hasValue(i)){const s=e.getValue(i);s.liveStyle===!0?s.jump(r):s.hasAnimated||s.set(r)}else{const s=e.getStaticValue(i);e.addValue(i,ge(s!==void 0?s:r,{owner:e}))}}for(const i in n)t[i]===void 0&&e.removeValue(i);return t}const nn={current:null},cs={current:!1},Zl=typeof window<"u";function Jl(){if(cs.current=!0,!!Zl)if(window.matchMedia){const e=window.matchMedia("(prefers-reduced-motion)"),t=()=>nn.current=e.matches;e.addEventListener("change",t),t()}else nn.current=!1}const ci=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let lt={};function ds(e){lt=e}function Ql(){return lt}class ec{scrapeMotionValuesFromProps(t,n,i){return{}}constructor({parent:t,props:n,presenceContext:i,reducedMotionConfig:r,skipAnimations:o,blockInitialAnimation:s,visualState:a},l={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=kn,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const f=B.now();this.renderScheduledAt<f&&(this.renderScheduledAt=f,C.render(this.render,!1,!0))};const{latestValues:c,renderState:d}=a;this.latestValues=c,this.baseTarget={...c},this.initialValues=n.initial?{...c}:{},this.renderState=d,this.parent=t,this.props=n,this.presenceContext=i,this.depth=t?t.depth+1:0,this.reducedMotionConfig=r,this.skipAnimationsConfig=o,this.options=l,this.blockInitialAnimation=!!s,this.isControllingVariants=gt(n),this.isVariantNode=ls(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(t&&t.current);const{willChange:h,...u}=this.scrapeMotionValuesFromProps(n,{},this);for(const f in u){const m=u[f];c[f]!==void 0&&L(m)&&m.set(c[f])}}mount(t){if(this.hasBeenMounted)for(const n in this.initialValues)this.values.get(n)?.jump(this.initialValues[n]),this.latestValues[n]=this.initialValues[n];this.current=t,ql.set(t,this),this.projection&&!this.projection.instance&&this.projection.mount(t),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((n,i)=>this.bindToMotionValue(i,n)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(cs.current||Jl(),this.shouldReduceMotion=nn.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),ie(this.notifyUpdate),ie(this.render),this.valueSubscriptions.forEach(t=>t()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(const t in this.events)this.events[t].clear();for(const t in this.features){const n=this.features[t];n&&(n.unmount(),n.isMounted=!1)}this.current=null}addChild(t){this.children.add(t),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(t)}removeChild(t){this.children.delete(t),this.enteringChildren&&this.enteringChildren.delete(t)}bindToMotionValue(t,n){if(this.valueSubscriptions.has(t)&&this.valueSubscriptions.get(t)(),n.accelerate&&Gr.has(t)&&this.current instanceof HTMLElement){const{factory:s,keyframes:a,times:l,ease:c,duration:d}=n.accelerate,h=new Ur({element:this.current,name:t,keyframes:a,times:l,ease:c,duration:$(d)}),u=s(h);this.valueSubscriptions.set(t,()=>{u(),h.cancel()});return}const i=Se.has(t);i&&this.onBindTransform&&this.onBindTransform();const r=n.on("change",s=>{this.latestValues[t]=s,this.props.onUpdate&&C.preRender(this.notifyUpdate),i&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let o;typeof window<"u"&&window.MotionCheckAppearSync&&(o=window.MotionCheckAppearSync(this,t,n)),this.valueSubscriptions.set(t,()=>{r(),o&&o()})}sortNodePosition(t){return!this.current||!this.sortInstanceNodePosition||this.type!==t.type?0:this.sortInstanceNodePosition(this.current,t.current)}updateFeatures(){let t="animation";for(t in lt){const n=lt[t];if(!n)continue;const{isEnabled:i,Feature:r}=n;if(!this.features[t]&&r&&i(this.props)&&(this.features[t]=new r(this)),this.features[t]){const o=this.features[t];o.isMounted?o.update():(o.mount(),o.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):R()}getStaticValue(t){return this.latestValues[t]}setStaticValue(t,n){this.latestValues[t]=n}update(t,n){(t.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=t,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;for(let i=0;i<ci.length;i++){const r=ci[i];this.propEventSubscriptions[r]&&(this.propEventSubscriptions[r](),delete this.propEventSubscriptions[r]);const o="on"+r,s=t[o];s&&(this.propEventSubscriptions[r]=this.on(r,s))}this.prevMotionValues=Xl(this,this.scrapeMotionValuesFromProps(t,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(t){return this.props.variants?this.props.variants[t]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(t){const n=this.getClosestVariantNode();if(n)return n.variantChildren&&n.variantChildren.add(t),()=>n.variantChildren.delete(t)}addValue(t,n){const i=this.values.get(t);n!==i&&(i&&this.removeValue(t),this.bindToMotionValue(t,n),this.values.set(t,n),this.latestValues[t]=n.get())}removeValue(t){this.values.delete(t);const n=this.valueSubscriptions.get(t);n&&(n(),this.valueSubscriptions.delete(t)),delete this.latestValues[t],this.removeValueFromRenderState(t,this.renderState)}hasValue(t){return this.values.has(t)}getValue(t,n){if(this.props.values&&this.props.values[t])return this.props.values[t];let i=this.values.get(t);return i===void 0&&n!==void 0&&(i=ge(n===null?void 0:n,{owner:this}),this.addValue(t,i)),i}readValue(t,n){let i=this.latestValues[t]!==void 0||!this.current?this.latestValues[t]:this.getBaseTargetFromProps(this.props,t)??this.readValueFromInstance(this.current,t,this.options);return i!=null&&(typeof i=="string"&&(lr(i)||dr(i))?i=parseFloat(i):!Yl(i)&&Y.test(n)&&(i=ns(t,n)),this.setBaseTarget(t,L(i)?i.get():i)),L(i)?i.get():i}setBaseTarget(t,n){this.baseTarget[t]=n}getBaseTarget(t){const{initial:n}=this.props;let i;if(typeof n=="string"||typeof n=="object"){const o=Tn(this.props,n,this.presenceContext?.custom);o&&(i=o[t])}if(n&&i!==void 0)return i;const r=this.getBaseTargetFromProps(this.props,t);return r!==void 0&&!L(r)?r:this.initialValues[t]!==void 0&&i===void 0?void 0:this.baseTarget[t]}on(t,n){return this.events[t]||(this.events[t]=new un),this.events[t].add(n)}notify(t,...n){this.events[t]&&this.events[t].notify(...n)}scheduleRenderMicrotask(){Cn.render(this.render)}}class ps extends ec{constructor(){super(...arguments),this.KeyframeResolver=Tl}sortInstanceNodePosition(t,n){return t.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(t,n){const i=t.style;return i?i[n]:void 0}removeValueFromRenderState(t,{vars:n,style:i}){delete n[t],delete i[t]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:t}=this.props;L(t)&&(this.childSubscription=t.on("change",n=>{this.current&&(this.current.textContent=`${n}`)}))}}class ae{constructor(t){this.isMounted=!1,this.node=t}update(){}}function hs({top:e,left:t,right:n,bottom:i}){return{x:{min:t,max:n},y:{min:e,max:i}}}function tc({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}function nc(e,t){if(!t)return e;const n=t({x:e.left,y:e.top}),i=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:i.y,right:i.x}}function Ct(e){return e===void 0||e===1}function rn({scale:e,scaleX:t,scaleY:n}){return!Ct(e)||!Ct(t)||!Ct(n)}function pe(e){return rn(e)||us(e)||e.z||e.rotate||e.rotateX||e.rotateY||e.skewX||e.skewY}function us(e){return di(e.x)||di(e.y)}function di(e){return e&&e!=="0%"}function ct(e,t,n){const i=e-n,r=t*i;return n+r}function pi(e,t,n,i,r){return r!==void 0&&(e=ct(e,r,i)),ct(e,n,i)+t}function sn(e,t=0,n=1,i,r){e.min=pi(e.min,t,n,i,r),e.max=pi(e.max,t,n,i,r)}function ms(e,{x:t,y:n}){sn(e.x,t.translate,t.scale,t.originPoint),sn(e.y,n.translate,n.scale,n.originPoint)}const hi=.999999999999,ui=1.0000000000001;function ic(e,t,n,i=!1){const r=n.length;if(!r)return;t.x=t.y=1;let o,s;for(let a=0;a<r;a++){o=n[a],s=o.projectionDelta;const{visualElement:l}=o.options;l&&l.props.style&&l.props.style.display==="contents"||(i&&o.options.layoutScroll&&o.scroll&&o!==o.root&&(J(e.x,-o.scroll.offset.x),J(e.y,-o.scroll.offset.y)),s&&(t.x*=s.x.scale,t.y*=s.y.scale,ms(e,s)),i&&pe(o.latestValues)&&et(e,o.latestValues,o.layout?.layoutBox))}t.x<ui&&t.x>hi&&(t.x=1),t.y<ui&&t.y>hi&&(t.y=1)}function J(e,t){e.min+=t,e.max+=t}function mi(e,t,n,i,r=.5){const o=A(e.min,e.max,r);sn(e,t,n,o,i)}function fi(e,t){return typeof e=="string"?parseFloat(e)/100*(t.max-t.min):e}function et(e,t,n){const i=n??e;mi(e.x,fi(t.x,i.x),t.scaleX,t.scale,t.originX),mi(e.y,fi(t.y,i.y),t.scaleY,t.scale,t.originY)}function fs(e,t){return hs(nc(e.getBoundingClientRect(),t))}function rc(e,t,n){const i=fs(e,n),{scroll:r}=t;return r&&(J(i.x,r.offset.x),J(i.y,r.offset.y)),i}const sc={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},oc=Te.length;function ac(e,t,n){let i="",r=!0;for(let s=0;s<oc;s++){const a=Te[s],l=e[a];if(l===void 0)continue;let c=!0;if(typeof l=="number")c=l===(a.startsWith("scale")?1:0);else{const d=parseFloat(l);c=a.startsWith("scale")?d===1:d===0}if(!c||n){const d=tn(l,at[a]);if(!c){r=!1;const h=sc[a]||a;i+=`${h}(${d}) `}n&&(t[a]=d)}}const o=e.pathRotation;return o&&(r=!1,i+=`rotate(${tn(o,at.pathRotation)}) `),i=i.trim(),n?i=n(t,r?"":i):r&&(i="none"),i}function Dn(e,t,n){const{style:i,vars:r,transformOrigin:o}=e;let s=!1,a=!1;for(const l in t){const c=t[l];if(Se.has(l)){s=!0;continue}else if(Tr(l)){r[l]=c;continue}else{const d=tn(c,at[l]);l.startsWith("origin")?(a=!0,o[l]=d):i[l]=d}}if(t.transform||(s||n?i.transform=ac(t,e.transform,n):i.transform&&(i.transform="none")),a){const{originX:l="50%",originY:c="50%",originZ:d=0}=o;i.transformOrigin=`${l} ${c} ${d}`}}function gs(e,{style:t,vars:n},i,r){const o=e.style;let s;for(s in t)o[s]=t[s];r?.applyProjectionStyles(o,i);for(s in n)o.setProperty(s,n[s])}function gi(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}const Pe={correct:(e,t)=>{if(!t.target)return e;if(typeof e=="string")if(_.test(e))e=parseFloat(e);else return e;const n=gi(e,t.target.x),i=gi(e,t.target.y);return`${n}% ${i}%`}},lc={correct:(e,{treeScale:t,projectionDelta:n})=>{const i=e,r=Y.parse(e);if(r.length>5)return i;const o=Y.createTransformer(e),s=typeof r[0]!="number"?1:0,a=n.x.scale*t.x,l=n.y.scale*t.y;r[0+s]/=a,r[1+s]/=l;const c=A(a,l,.5);return typeof r[2+s]=="number"&&(r[2+s]/=c),typeof r[3+s]=="number"&&(r[3+s]/=c),o(r)}},on={borderRadius:{...Pe,applyTo:[...Pn]},borderTopLeftRadius:Pe,borderTopRightRadius:Pe,borderBottomLeftRadius:Pe,borderBottomRightRadius:Pe,boxShadow:lc};function ys(e,{layout:t,layoutId:n}){return Se.has(e)||e.startsWith("origin")||(t||n!==void 0)&&(!!on[e]||e==="opacity")}function Rn(e,t,n){const i=e.style,r=t?.style,o={};if(!i)return o;for(const s in i)(L(i[s])||r&&L(r[s])||ys(s,e)||n?.getValue(s)?.liveStyle!==void 0)&&(o[s]=i[s]);return o}function cc(e){return window.getComputedStyle(e)}class dc extends ps{constructor(){super(...arguments),this.type="html",this.renderInstance=gs}mount(t){ut(!!t.style),super.mount(t)}readValueFromInstance(t,n){if(Se.has(n))return this.projection?.isProjecting?Wt(n):Pa(t,n);{const i=cc(t),r=(Tr(n)?i.getPropertyValue(n):i[n])||0;return typeof r=="string"?r.trim():r}}measureInstanceViewportBox(t,{transformPagePoint:n}){return fs(t,n)}build(t,n,i){Dn(t,n,i.transformTemplate)}scrapeMotionValuesFromProps(t,n,i){return Rn(t,n,i)}}const pc={offset:"stroke-dashoffset",array:"stroke-dasharray"},hc={offset:"strokeDashoffset",array:"strokeDasharray"};function uc(e,t,n=1,i=0,r=!0){e.pathLength=1;const o=r?pc:hc;e[o.offset]=`${-i}`,e[o.array]=`${t} ${n}`}const mc=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function xs(e,{attrX:t,attrY:n,attrScale:i,pathLength:r,pathSpacing:o=1,pathOffset:s=0,...a},l,c,d){if(Dn(e,a,c),l){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};const{attrs:h,style:u}=e;h.transform&&(u.transform=h.transform,delete h.transform),(u.transform||h.transformOrigin)&&(u.transformOrigin=h.transformOrigin??"50% 50%",delete h.transformOrigin),u.transform&&(u.transformBox=d?.transformBox??"fill-box",delete h.transformBox);for(const f of mc)h[f]!==void 0&&(u[f]=h[f],delete h[f]);t!==void 0&&(h.x=t),n!==void 0&&(h.y=n),i!==void 0&&(h.scale=i),r!==void 0&&uc(h,r,o,s,!1)}const bs=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),vs=e=>typeof e=="string"&&e.toLowerCase()==="svg";function fc(e,t,n,i){gs(e,t,void 0,i);for(const r in t.attrs)e.setAttribute(bs.has(r)?r:Sn(r),t.attrs[r])}function ws(e,t,n){const i=Rn(e,t,n);for(const r in e)if(L(e[r])||L(t[r])){const o=Te.indexOf(r)!==-1?"attr"+r.charAt(0).toUpperCase()+r.substring(1):r;i[o]=e[r]}return i}class gc extends ps{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=R}getBaseTargetFromProps(t,n){return t[n]}readValueFromInstance(t,n){if(Se.has(n)){const i=ts(n);return i&&i.default||0}return n=bs.has(n)?n:Sn(n),t.getAttribute(n)}scrapeMotionValuesFromProps(t,n,i){return ws(t,n,i)}build(t,n,i){xs(t,n,this.isSVGTag,i.transformTemplate,i.style)}renderInstance(t,n,i,r){fc(t,n,i,r)}mount(t){this.isSVGTag=vs(t.tagName),super.mount(t)}}const yc=En.length;function ks(e){if(!e)return;if(!e.isControllingVariants){const n=e.parent?ks(e.parent)||{}:{};return e.props.initial!==void 0&&(n.initial=e.props.initial),n}const t={};for(let n=0;n<yc;n++){const i=En[n],r=e.props[i];(Ie(r)||r===!1)&&(t[i]=r)}return t}function _s(e,t){if(!Array.isArray(t))return!1;const n=t.length;if(n!==e.length)return!1;for(let i=0;i<n;i++)if(t[i]!==e[i])return!1;return!0}const xc=[...Vn].reverse(),bc=Vn.length;function vc(e){return t=>Promise.all(t.map(({animation:n,options:i})=>ml(e,n,i)))}function wc(e){let t=vc(e),n=yi(),i=!0,r=!1;const o=c=>(d,h)=>{const u=fe(e,h,c==="exit"?e.presenceContext?.custom:void 0);if(u){const{transition:f,transitionEnd:m,...y}=u;d={...d,...y,...m}}return d};function s(c){t=c(e)}function a(c){const{props:d}=e,h=ks(e.parent)||{},u=[],f=new Set;let m={},y=1/0;for(let w=0;w<bc;w++){const k=xc[w],g=n[k],b=d[k]!==void 0?d[k]:h[k],j=Ie(b),M=k===c?g.isActive:null;M===!1&&(y=w);let P=b===h[k]&&b!==d[k]&&j;if(P&&(i||r)&&e.manuallyAnimateOnMount&&(P=!1),g.protectedKeys={...m},!g.isActive&&M===null||!b&&!g.prevProp||ft(b)||typeof b=="boolean")continue;if(k==="exit"&&g.isActive&&M!==!0){g.prevResolvedValues&&(m={...m,...g.prevResolvedValues});continue}const T=kc(g.prevProp,b);let N=T||k===c&&g.isActive&&!P&&j||w>y&&j,S=!1;const E=Array.isArray(b)?b:[b];let O=E.reduce(o(k),{});M===!1&&(O={});const{prevResolvedValues:le={}}=g,q={...le,...O},te=z=>{N=!0,f.has(z)&&(S=!0,f.delete(z)),g.needsAnimating[z]=!0;const U=e.getValue(z);U&&(U.liveStyle=!1)};for(const z in q){const U=O[z],ce=le[z];if(m.hasOwnProperty(z))continue;let xe=!1;Xt(U)&&Xt(ce)?xe=!_s(U,ce)||T:xe=U!==ce,xe?U!=null?te(z):f.add(z):U!==void 0&&f.has(z)?te(z):g.protectedKeys[z]=!0}g.prevProp=b,g.prevResolvedValues=O,g.isActive&&(m={...m,...O}),(i||r)&&e.blockInitialAnimation&&(N=!1);const X=P&&T;N&&(!X||S)&&u.push(...E.map(z=>{const U={type:k};if(typeof z=="string"&&(i||r)&&!X&&e.manuallyAnimateOnMount&&e.parent){const{parent:ce}=e,xe=fe(ce,z);if(ce.enteringChildren&&xe){const{delayChildren:Hs}=xe.transition||{};U.delay=Hr(ce.enteringChildren,e,Hs)}}return{animation:z,options:U}}))}if(f.size){const w={};if(typeof d.initial!="boolean"){const k=fe(e,Array.isArray(d.initial)?d.initial[0]:d.initial);k&&k.transition&&(w.transition=k.transition)}f.forEach(k=>{const g=e.getBaseTarget(k),b=e.getValue(k);b&&(b.liveStyle=!0),w[k]=g??null}),u.push({animation:w})}let v=!!u.length;return i&&(d.initial===!1||d.initial===d.animate)&&!e.manuallyAnimateOnMount&&(v=!1),i=!1,r=!1,v?t(u):Promise.resolve()}function l(c,d){if(n[c].isActive===d)return Promise.resolve();e.variantChildren?.forEach(u=>u.animationState?.setActive(c,d)),n[c].isActive=d;const h=a(c);for(const u in n)n[u].protectedKeys={};return h}return{animateChanges:a,setActive:l,setAnimateFunction:s,getState:()=>n,reset:()=>{n=yi(),r=!0}}}function kc(e,t){return typeof t=="string"?t!==e:Array.isArray(t)?!_s(t,e):!1}function de(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function yi(){return{animate:de(!0),whileInView:de(),whileHover:de(),whileTap:de(),whileDrag:de(),whileFocus:de(),exit:de()}}function an(e,t){e.min=t.min,e.max=t.max}function H(e,t){an(e.x,t.x),an(e.y,t.y)}function xi(e,t){e.translate=t.translate,e.scale=t.scale,e.originPoint=t.originPoint,e.origin=t.origin}const js=1e-4,_c=1-js,jc=1+js,Ts=.01,Tc=0-Ts,Sc=0+Ts;function F(e){return e.max-e.min}function Pc(e,t,n){return Math.abs(e-t)<=n}function bi(e,t,n,i=.5){e.origin=i,e.originPoint=A(t.min,t.max,e.origin),e.scale=F(n)/F(t),e.translate=A(n.min,n.max,e.origin)-e.originPoint,(e.scale>=_c&&e.scale<=jc||isNaN(e.scale))&&(e.scale=1),(e.translate>=Tc&&e.translate<=Sc||isNaN(e.translate))&&(e.translate=0)}function De(e,t,n,i){bi(e.x,t.x,n.x,i?i.originX:void 0),bi(e.y,t.y,n.y,i?i.originY:void 0)}function vi(e,t,n,i=0){const r=i?A(n.min,n.max,i):n.min;e.min=r+t.min,e.max=e.min+F(t)}function Cc(e,t,n,i){vi(e.x,t.x,n.x,i?.x),vi(e.y,t.y,n.y,i?.y)}function wi(e,t,n,i=0){const r=i?A(n.min,n.max,i):n.min;e.min=t.min-r,e.max=e.min+F(t)}function dt(e,t,n,i){wi(e.x,t.x,n.x,i?.x),wi(e.y,t.y,n.y,i?.y)}function ki(e,t,n,i,r){return e-=t,e=ct(e,1/n,i),r!==void 0&&(e=ct(e,1/r,i)),e}function Ac(e,t=0,n=1,i=.5,r,o=e,s=e){if(Q.test(t)&&(t=parseFloat(t),t=A(s.min,s.max,t/100)-s.min),typeof t!="number")return;let a=A(o.min,o.max,i);e===o&&(a-=t),e.min=ki(e.min,t,n,a,r),e.max=ki(e.max,t,n,a,r)}function _i(e,t,[n,i,r],o,s){Ac(e,t[n],t[i],t[r],t.scale,o,s)}const Mc=["x","scaleX","originX"],Vc=["y","scaleY","originY"];function ji(e,t,n,i){_i(e.x,t,Mc,n?n.x:void 0,i?i.x:void 0),_i(e.y,t,Vc,n?n.y:void 0,i?i.y:void 0)}function Ti(e){return e.translate===0&&e.scale===1}function Ss(e){return Ti(e.x)&&Ti(e.y)}function Si(e,t){return e.min===t.min&&e.max===t.max}function Ec(e,t){return Si(e.x,t.x)&&Si(e.y,t.y)}function Pi(e,t){return Math.round(e.min)===Math.round(t.min)&&Math.round(e.max)===Math.round(t.max)}function Ps(e,t){return Pi(e.x,t.x)&&Pi(e.y,t.y)}function Ci(e){return F(e.x)/F(e.y)}function Ai(e,t){return e.translate===t.translate&&e.scale===t.scale&&e.originPoint===t.originPoint}function Z(e){return[e("x"),e("y")]}function Dc(e,t,n){let i="";const r=e.x.translate/t.x,o=e.y.translate/t.y,s=n?.z||0;if((r||o||s)&&(i=`translate3d(${r}px, ${o}px, ${s}px) `),(t.x!==1||t.y!==1)&&(i+=`scale(${1/t.x}, ${1/t.y}) `),n){const{transformPerspective:c,rotate:d,pathRotation:h,rotateX:u,rotateY:f,skewX:m,skewY:y}=n;c&&(i=`perspective(${c}px) ${i}`),d&&(i+=`rotate(${d}deg) `),h&&(i+=`rotate(${h}deg) `),u&&(i+=`rotateX(${u}deg) `),f&&(i+=`rotateY(${f}deg) `),m&&(i+=`skewX(${m}deg) `),y&&(i+=`skewY(${y}deg) `)}const a=e.x.scale*t.x,l=e.y.scale*t.y;return(a!==1||l!==1)&&(i+=`scale(${a}, ${l})`),i||"none"}const Rc=Pn.length,Mi=e=>typeof e=="string"?parseFloat(e):e,Vi=e=>typeof e=="number"||_.test(e);function Lc(e,t,n,i,r,o){r?(e.opacity=A(0,n.opacity??1,Nc(i)),e.opacityExit=A(t.opacity??1,0,zc(i))):o&&(e.opacity=A(t.opacity??1,n.opacity??1,i));for(let s=0;s<Rc;s++){const a=Pn[s];let l=Ei(t,a),c=Ei(n,a);if(l===void 0&&c===void 0)continue;l||(l=0),c||(c=0),l===0||c===0||Vi(l)===Vi(c)?(e[a]=Math.max(A(Mi(l),Mi(c),i),0),(Q.test(c)||Q.test(l))&&(e[a]+="%")):e[a]=c}(t.rotate||n.rotate)&&(e.rotate=A(t.rotate||0,n.rotate||0,i))}function Ei(e,t){return e[t]!==void 0?e[t]:e.borderRadius}const Nc=Cs(0,.5,br),zc=Cs(.5,.95,G);function Cs(e,t,n){return i=>i<e?0:i>t?1:n(Le(e,t,i))}function Ic(e,t,n){const i=L(e)?e:ge(e);return i.start(jn("",i,t,n)),i.animation}function Be(e,t,n,i={passive:!0}){return e.addEventListener(t,n,i),()=>e.removeEventListener(t,n,i)}const Bc=(e,t)=>e.depth-t.depth;class Fc{constructor(){this.children=[],this.isDirty=!1}add(t){hn(this.children,t),this.isDirty=!0}remove(t){it(this.children,t),this.isDirty=!0}forEach(t){this.isDirty&&this.children.sort(Bc),this.isDirty=!1,this.children.forEach(t)}}function Oc(e,t){const n=B.now(),i=({timestamp:r})=>{const o=r-n;o>=t&&(ie(i),e(o-t))};return C.setup(i,!0),()=>ie(i)}function tt(e){return L(e)?e.get():e}class $c{constructor(){this.members=[]}add(t){hn(this.members,t);for(let n=this.members.length-1;n>=0;n--){const i=this.members[n];if(i===t||i===this.lead||i===this.prevLead)continue;const r=i.instance;(!r||r.isConnected===!1)&&!i.snapshot&&(it(this.members,i),i.unmount())}t.scheduleRender()}remove(t){if(it(this.members,t),t===this.prevLead&&(this.prevLead=void 0),t===this.lead){const n=this.members[this.members.length-1];n&&this.promote(n)}}relegate(t){for(let n=this.members.indexOf(t)-1;n>=0;n--){const i=this.members[n];if(i.isPresent!==!1&&i.instance?.isConnected!==!1)return this.promote(i),!0}return!1}promote(t,n){const i=this.lead;if(t!==i&&(this.prevLead=i,this.lead=t,t.show(),i)){i.updateSnapshot(),t.scheduleRender();const{layoutDependency:r}=i.options,{layoutDependency:o}=t.options;(r===void 0||r!==o)&&(t.resumeFrom=i,n&&(i.preserveOpacity=!0),i.snapshot&&(t.snapshot=i.snapshot,t.snapshot.latestValues=i.animationValues||i.latestValues),t.root?.isUpdating&&(t.isLayoutDirty=!0)),t.options.crossfade===!1&&i.hide()}}exitAnimationComplete(){this.members.forEach(t=>{t.options.onExitComplete?.(),t.resumingFrom?.options.onExitComplete?.()})}scheduleRender(){this.members.forEach(t=>t.instance&&t.scheduleRender(!1))}removeLeadSnapshot(){this.lead?.snapshot&&(this.lead.snapshot=void 0)}}const nt={hasAnimatedSinceResize:!0,hasEverUpdated:!1},At=["","X","Y","Z"],Uc=1e3;let Wc=0;function Mt(e,t,n,i){const{latestValues:r}=t;r[e]&&(n[e]=r[e],t.setStaticValue(e,0),i&&(i[e]=0))}function As(e){if(e.hasCheckedOptimisedAppear=!0,e.root===e)return;const{visualElement:t}=e.options;if(!t)return;const n=Zr(t);if(window.MotionHasOptimisedAnimation(n,"transform")){const{layout:r,layoutId:o}=e.options;window.MotionCancelOptimisedAnimation(n,"transform",C,!(r||o))}const{parent:i}=e;i&&!i.hasCheckedOptimisedAppear&&As(i)}function Ms({attachResizeListener:e,defaultParent:t,measureScroll:n,checkIsScrollRoot:i,resetTransform:r}){return class{constructor(s={},a=t?.()){this.id=Wc++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(Kc),this.nodes.forEach(Qc),this.nodes.forEach(ed),this.nodes.forEach(Yc)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=s,this.root=a?a.root||a:this,this.path=a?[...a.path,a]:[],this.parent=a,this.depth=a?a.depth+1:0;for(let l=0;l<this.path.length;l++)this.path[l].shouldResetTransform=!0;this.root===this&&(this.nodes=new Fc)}addEventListener(s,a){return this.eventHandlers.has(s)||this.eventHandlers.set(s,new un),this.eventHandlers.get(s).add(a)}notifyListeners(s,...a){const l=this.eventHandlers.get(s);l&&l.notify(...a)}hasListeners(s){return this.eventHandlers.has(s)}mount(s){if(this.instance)return;this.isSVG=Mn(s)&&!Wl(s),this.instance=s;const{layoutId:a,layout:l,visualElement:c}=this.options;if(c&&!c.current&&c.mount(s),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(l||a)&&(this.isLayoutDirty=!0),e){let d,h=0;const u=()=>this.root.updateBlockedByResize=!1;C.read(()=>{h=window.innerWidth}),e(s,()=>{const f=window.innerWidth;f!==h&&(h=f,this.root.updateBlockedByResize=!0,d&&d(),d=Oc(u,250),nt.hasAnimatedSinceResize&&(nt.hasAnimatedSinceResize=!1,this.nodes.forEach(Li)))})}a&&this.root.registerSharedNode(a,this),this.options.animate!==!1&&c&&(a||l)&&this.addEventListener("didUpdate",({delta:d,hasLayoutChanged:h,hasRelativeLayoutChanged:u,layout:f})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const m=this.options.transition||c.getDefaultTransition()||sd,{onLayoutAnimationStart:y,onLayoutAnimationComplete:v}=c.getProps(),w=!this.targetLayout||!Ps(this.targetLayout,f),k=!h&&u;if(this.options.layoutRoot||this.resumeFrom||k||h&&(w||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const g={..._n(m,"layout"),onPlay:y,onComplete:v};(c.shouldReduceMotion||this.options.layoutRoot)&&(g.delay=0,g.type=!1),this.startAnimation(g),this.setAnimationOrigin(d,k,g.path)}else h||Li(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=f})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const s=this.getStack();s&&s.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),ie(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(td),this.animationId++)}getTransformTemplate(){const{visualElement:s}=this.options;return s&&s.getProps().transformTemplate}willUpdate(s=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&As(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let d=0;d<this.path.length;d++){const h=this.path[d];h.shouldResetTransform=!0,(typeof h.latestValues.x=="string"||typeof h.latestValues.y=="string")&&(h.isLayoutDirty=!0),h.updateScroll("snapshot"),h.options.layoutRoot&&h.willUpdate(!1)}const{layoutId:a,layout:l}=this.options;if(a===void 0&&!l)return;const c=this.getTransformTemplate();this.prevTransformTemplateValue=c?c(this.latestValues,""):void 0,this.updateSnapshot(),s&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){const l=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),l&&this.nodes.forEach(Xc),this.nodes.forEach(Di);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(Ri);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(Zc),this.nodes.forEach(Jc),this.nodes.forEach(Gc),this.nodes.forEach(Hc)):this.nodes.forEach(Ri),this.clearAllSnapshots();const a=B.now();I.delta=ee(0,1e3/60,a-I.timestamp),I.timestamp=a,I.isProcessing=!0,vt.update.process(I),vt.preRender.process(I),vt.render.process(I),I.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Cn.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(qc),this.sharedNodes.forEach(nd)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,C.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){C.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!F(this.snapshot.measuredBox.x)&&!F(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let l=0;l<this.path.length;l++)this.path[l].updateScroll();const s=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=R()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:a}=this.options;a&&a.notify("LayoutMeasure",this.layout.layoutBox,s?s.layoutBox:void 0)}updateScroll(s="measure"){let a=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===s&&(a=!1),a&&this.instance){const l=i(this.instance);this.scroll={animationId:this.root.animationId,phase:s,isRoot:l,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:l}}}resetTransform(){if(!r)return;const s=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,a=this.projectionDelta&&!Ss(this.projectionDelta),l=this.getTransformTemplate(),c=l?l(this.latestValues,""):void 0,d=c!==this.prevTransformTemplateValue;s&&this.instance&&(a||pe(this.latestValues)||d)&&(r(this.instance,c),this.shouldResetTransform=!1,this.scheduleRender())}measure(s=!0){const a=this.measurePageBox();let l=this.removeElementScroll(a);return s&&(l=this.removeTransform(l)),od(l),{animationId:this.root.animationId,measuredBox:a,layoutBox:l,latestValues:{},source:this.id}}measurePageBox(){const{visualElement:s}=this.options;if(!s)return R();const a=s.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(ad))){const{scroll:c}=this.root;c&&(J(a.x,c.offset.x),J(a.y,c.offset.y))}return a}removeElementScroll(s){const a=R();if(H(a,s),this.scroll?.wasRoot)return a;for(let l=0;l<this.path.length;l++){const c=this.path[l],{scroll:d,options:h}=c;c!==this.root&&d&&h.layoutScroll&&(d.wasRoot&&H(a,s),J(a.x,d.offset.x),J(a.y,d.offset.y))}return a}applyTransform(s,a=!1,l){const c=l||R();H(c,s);for(let d=0;d<this.path.length;d++){const h=this.path[d];!a&&h.options.layoutScroll&&h.scroll&&h!==h.root&&(J(c.x,-h.scroll.offset.x),J(c.y,-h.scroll.offset.y)),pe(h.latestValues)&&et(c,h.latestValues,h.layout?.layoutBox)}return pe(this.latestValues)&&et(c,this.latestValues,this.layout?.layoutBox),c}removeTransform(s){const a=R();H(a,s);for(let l=0;l<this.path.length;l++){const c=this.path[l];if(!pe(c.latestValues))continue;let d;c.instance&&(rn(c.latestValues)&&c.updateSnapshot(),d=R(),H(d,c.measurePageBox())),ji(a,c.latestValues,c.snapshot?.layoutBox,d)}return pe(this.latestValues)&&ji(a,this.latestValues),a}setTargetDelta(s){this.targetDelta=s,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(s){this.options={...this.options,...s,crossfade:s.crossfade!==void 0?s.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==I.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(s=!1){const a=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=a.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=a.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=a.isSharedProjectionDirty);const l=!!this.resumingFrom||this!==a;if(!(s||l&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:d,layoutId:h}=this.options;if(!this.layout||!(d||h))return;this.resolvedRelativeTargetAt=I.timestamp;const u=this.getClosestProjectingParent();u&&this.linkedParentVersion!==u.layoutVersion&&!u.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&u&&u.layout?this.createRelativeTarget(u,this.layout.layoutBox,u.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=R(),this.targetWithTransforms=R()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),Cc(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):H(this.target,this.layout.layoutBox),ms(this.target,this.targetDelta)):H(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&u&&!!u.resumingFrom==!!this.resumingFrom&&!u.options.layoutScroll&&u.target&&this.animationProgress!==1?this.createRelativeTarget(u,this.target,u.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||rn(this.parent.latestValues)||us(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(s,a,l){this.relativeParent=s,this.linkedParentVersion=s.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=R(),this.relativeTargetOrigin=R(),dt(this.relativeTargetOrigin,a,l,this.options.layoutAnchor||void 0),H(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){const s=this.getLead(),a=!!this.resumingFrom||this!==s;let l=!0;if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(l=!1),a&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(l=!1),this.resolvedRelativeTargetAt===I.timestamp&&(l=!1),l)return;const{layout:c,layoutId:d}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(c||d))return;H(this.layoutCorrected,this.layout.layoutBox);const h=this.treeScale.x,u=this.treeScale.y;ic(this.layoutCorrected,this.treeScale,this.path,a),s.layout&&!s.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(s.target=s.layout.layoutBox,s.targetWithTransforms=R());const{target:f}=s;if(!f){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(xi(this.prevProjectionDelta.x,this.projectionDelta.x),xi(this.prevProjectionDelta.y,this.projectionDelta.y)),De(this.projectionDelta,this.layoutCorrected,f,this.latestValues),(this.treeScale.x!==h||this.treeScale.y!==u||!Ai(this.projectionDelta.x,this.prevProjectionDelta.x)||!Ai(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",f))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(s=!0){if(this.options.visualElement?.scheduleRender(),s){const a=this.getStack();a&&a.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=ke(),this.projectionDelta=ke(),this.projectionDeltaWithTransform=ke()}setAnimationOrigin(s,a=!1,l){const c=this.snapshot,d=c?c.latestValues:{},h={...this.latestValues},u=ke();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!a;const f=R(),m=c?c.source:void 0,y=this.layout?this.layout.source:void 0,v=m!==y,w=this.getStack(),k=!w||w.members.length<=1,g=!!(v&&!k&&this.options.crossfade===!0&&!this.path.some(rd));this.animationProgress=0;let b;const j=l?.interpolateProjection(s);this.mixTargetDelta=M=>{const P=M/1e3,T=j?.(P);T?(u.x.translate=T.x,u.x.scale=A(s.x.scale,1,P),u.x.origin=s.x.origin,u.x.originPoint=s.x.originPoint,u.y.translate=T.y,u.y.scale=A(s.y.scale,1,P),u.y.origin=s.y.origin,u.y.originPoint=s.y.originPoint):(Ni(u.x,s.x,P),Ni(u.y,s.y,P)),this.setTargetDelta(u),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(dt(f,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),id(this.relativeTarget,this.relativeTargetOrigin,f,P),b&&Ec(this.relativeTarget,b)&&(this.isProjectionDirty=!1),b||(b=R()),H(b,this.relativeTarget)),v&&(this.animationValues=h,Lc(h,d,this.latestValues,P,g,k)),T&&T.rotate!==void 0&&(this.animationValues||(this.animationValues=h),this.animationValues.pathRotation=T.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=P},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(s){this.notifyListeners("animationStart"),this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.pendingAnimation&&(ie(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=C.update(()=>{nt.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=ge(0)),this.motionValue.jump(0,!1),this.currentAnimation=Ic(this.motionValue,[0,1e3],{...s,velocity:0,isSync:!0,onUpdate:a=>{this.mixTargetDelta(a),s.onUpdate&&s.onUpdate(a)},onComplete:()=>{s.onComplete&&s.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const s=this.getStack();s&&s.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(Uc),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const s=this.getLead();let{targetWithTransforms:a,target:l,layout:c,latestValues:d}=s;if(!(!a||!l||!c)){if(this!==s&&this.layout&&c&&Vs(this.options.animationType,this.layout.layoutBox,c.layoutBox)){l=this.target||R();const h=F(this.layout.layoutBox.x);l.x.min=s.target.x.min,l.x.max=l.x.min+h;const u=F(this.layout.layoutBox.y);l.y.min=s.target.y.min,l.y.max=l.y.min+u}H(a,l),et(a,d),De(this.projectionDeltaWithTransform,this.layoutCorrected,a,d)}}registerSharedNode(s,a){this.sharedNodes.has(s)||this.sharedNodes.set(s,new $c),this.sharedNodes.get(s).add(a);const c=a.options.initialPromotionConfig;a.promote({transition:c?c.transition:void 0,preserveFollowOpacity:c&&c.shouldPreserveFollowOpacity?c.shouldPreserveFollowOpacity(a):void 0})}isLead(){const s=this.getStack();return s?s.lead===this:!0}getLead(){const{layoutId:s}=this.options;return s?this.getStack()?.lead||this:this}getPrevLead(){const{layoutId:s}=this.options;return s?this.getStack()?.prevLead:void 0}getStack(){const{layoutId:s}=this.options;if(s)return this.root.sharedNodes.get(s)}promote({needsReset:s,transition:a,preserveFollowOpacity:l}={}){const c=this.getStack();c&&c.promote(this,l),s&&(this.projectionDelta=void 0,this.needsReset=!0),a&&this.setOptions({transition:a})}relegate(){const s=this.getStack();return s?s.relegate(this):!1}resetSkewAndRotation(){const{visualElement:s}=this.options;if(!s)return;let a=!1;const{latestValues:l}=s;if((l.z||l.rotate||l.rotateX||l.rotateY||l.rotateZ||l.skewX||l.skewY)&&(a=!0),!a)return;const c={};l.z&&Mt("z",s,c,this.animationValues);for(let d=0;d<At.length;d++)Mt(`rotate${At[d]}`,s,c,this.animationValues),Mt(`skew${At[d]}`,s,c,this.animationValues);s.render();for(const d in c)s.setStaticValue(d,c[d]),this.animationValues&&(this.animationValues[d]=c[d]);s.scheduleRender()}applyProjectionStyles(s,a){if(!this.instance||this.isSVG)return;if(!this.isVisible){s.visibility="hidden";return}const l=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,s.visibility="",s.opacity="",s.pointerEvents=tt(a?.pointerEvents)||"",s.transform=l?l(this.latestValues,""):"none";return}const c=this.getLead();if(!this.projectionDelta||!this.layout||!c.target){this.options.layoutId&&(s.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,s.pointerEvents=tt(a?.pointerEvents)||""),this.hasProjected&&!pe(this.latestValues)&&(s.transform=l?l({},""):"none",this.hasProjected=!1);return}s.visibility="";const d=c.animationValues||c.latestValues;this.applyTransformsToTarget();let h=Dc(this.projectionDeltaWithTransform,this.treeScale,d);l&&(h=l(d,h)),s.transform=h;const{x:u,y:f}=this.projectionDelta;s.transformOrigin=`${u.origin*100}% ${f.origin*100}% 0`,c.animationValues?s.opacity=c===this?d.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:d.opacityExit:s.opacity=c===this?d.opacity!==void 0?d.opacity:"":d.opacityExit!==void 0?d.opacityExit:0;for(const m in on){if(d[m]===void 0)continue;const{correct:y,applyTo:v,isCSSVariable:w}=on[m],k=h==="none"?d[m]:y(d[m],c);if(v){const g=v.length;for(let b=0;b<g;b++)s[v[b]]=k}else w?this.options.visualElement.renderState.vars[m]=k:s[m]=k}this.options.layoutId&&(s.pointerEvents=c===this?tt(a?.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(s=>s.currentAnimation?.stop()),this.root.nodes.forEach(Di),this.root.sharedNodes.clear()}}}function Gc(e){e.updateLayout()}function Hc(e){const t=e.resumeFrom?.snapshot||e.snapshot;if(e.isLead()&&e.layout&&t&&e.hasListeners("didUpdate")){const{layoutBox:n,measuredBox:i}=e.layout,{animationType:r}=e.options,o=t.source!==e.layout.source;if(r==="size")Z(d=>{const h=o?t.measuredBox[d]:t.layoutBox[d],u=F(h);h.min=n[d].min,h.max=h.min+u});else if(r==="x"||r==="y"){const d=r==="x"?"y":"x";an(o?t.measuredBox[d]:t.layoutBox[d],n[d])}else Vs(r,t.layoutBox,n)&&Z(d=>{const h=o?t.measuredBox[d]:t.layoutBox[d],u=F(n[d]);h.max=h.min+u,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[d].max=e.relativeTarget[d].min+u)});const s=ke();De(s,n,t.layoutBox);const a=ke();o?De(a,e.applyTransform(i,!0),t.measuredBox):De(a,n,t.layoutBox);const l=!Ss(s);let c=!1;if(!e.resumeFrom){const d=e.getClosestProjectingParent();if(d&&!d.resumeFrom){const{snapshot:h,layout:u}=d;if(h&&u){const f=e.options.layoutAnchor||void 0,m=R();dt(m,t.layoutBox,h.layoutBox,f);const y=R();dt(y,n,u.layoutBox,f),Ps(m,y)||(c=!0),d.options.layoutRoot&&(e.relativeTarget=y,e.relativeTargetOrigin=m,e.relativeParent=d)}}}e.notifyListeners("didUpdate",{layout:n,snapshot:t,delta:a,layoutDelta:s,hasLayoutChanged:l,hasRelativeLayoutChanged:c})}else if(e.isLead()){const{onExitComplete:n}=e.options;n&&n()}e.options.transition=void 0}function Kc(e){e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||(e.isSharedProjectionDirty=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty)),e.isTransformDirty||(e.isTransformDirty=e.parent.isTransformDirty))}function Yc(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function qc(e){e.clearSnapshot()}function Di(e){e.clearMeasurements()}function Xc(e){e.isLayoutDirty=!0,e.updateLayout()}function Ri(e){e.isLayoutDirty=!1}function Zc(e){e.isAnimationBlocked&&e.layout&&!e.isLayoutDirty&&(e.snapshot=e.layout,e.isLayoutDirty=!0)}function Jc(e){const{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify("BeforeLayoutMeasure"),e.resetTransform()}function Li(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function Qc(e){e.resolveTargetDelta()}function ed(e){e.calcProjection()}function td(e){e.resetSkewAndRotation()}function nd(e){e.removeLeadSnapshot()}function Ni(e,t,n){e.translate=A(t.translate,0,n),e.scale=A(t.scale,1,n),e.origin=t.origin,e.originPoint=t.originPoint}function zi(e,t,n,i){e.min=A(t.min,n.min,i),e.max=A(t.max,n.max,i)}function id(e,t,n,i){zi(e.x,t.x,n.x,i),zi(e.y,t.y,n.y,i)}function rd(e){return e.animationValues&&e.animationValues.opacityExit!==void 0}const sd={duration:.45,ease:[.4,0,.1,1]},Ii=e=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),Bi=Ii("applewebkit/")&&!Ii("chrome/")?Math.round:G;function Fi(e){e.min=Bi(e.min),e.max=Bi(e.max)}function od(e){Fi(e.x),Fi(e.y)}function Vs(e,t,n){return e==="position"||e==="preserve-aspect"&&!Pc(Ci(t),Ci(n),.2)}function ad(e){return e!==e.root&&e.scroll?.wasRoot}const ld=Ms({attachResizeListener:(e,t)=>Be(e,"resize",t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body?.scrollLeft||0,y:document.documentElement.scrollTop||document.body?.scrollTop||0}),checkIsScrollRoot:()=>!0}),Vt={current:void 0},Es=Ms({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!Vt.current){const e=new ld({});e.mount(window),e.setOptions({layoutScroll:!0}),Vt.current=e}return Vt.current},resetTransform:(e,t)=>{e.style.transform=t!==void 0?t:"none"},checkIsScrollRoot:e=>window.getComputedStyle(e).position==="fixed"}),yt=x.createContext({transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"});function cd(e=!0){const t=x.useContext(pn);if(t===null)return[!0,null];const{isPresent:n,onExitComplete:i,register:r}=t,o=x.useId();x.useEffect(()=>{if(e)return r(o)},[e]);const s=x.useCallback(()=>e&&i&&i(o),[o,i,e]);return!n&&i?[!1,s]:[!0]}const Ds=x.createContext({strict:!1}),Oi={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let $i=!1;function dd(){if($i)return;const e={};for(const t in Oi)e[t]={isEnabled:n=>Oi[t].some(i=>!!n[i])};ds(e),$i=!0}function Rs(){return dd(),Ql()}function pd(e){const t=Rs();for(const n in e)t[n]={...t[n],...e[n]};ds(t)}const hd=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function pt(e){return e.startsWith("while")||e.startsWith("drag")&&e!=="draggable"||e.startsWith("layout")||e.startsWith("onTap")||e.startsWith("onPan")||e.startsWith("onLayout")||hd.has(e)}let Ls=e=>!pt(e);function ud(e){typeof e=="function"&&(Ls=t=>t.startsWith("on")?!pt(t):e(t))}try{ud(require("@emotion/is-prop-valid").default)}catch{}function md(e,t,n){const i={};for(const r in e)r==="values"&&typeof e.values=="object"||L(e[r])||(Ls(r)||n===!0&&pt(r)||!t&&!pt(r)||e.draggable&&r.startsWith("onDrag"))&&(i[r]=e[r]);return i}const xt=x.createContext({});function fd(e,t){if(gt(e)){const{initial:n,animate:i}=e;return{initial:n===!1||Ie(n)?n:void 0,animate:Ie(i)?i:void 0}}return e.inherit!==!1?t:{}}function gd(e){const{initial:t,animate:n}=fd(e,x.useContext(xt));return x.useMemo(()=>({initial:t,animate:n}),[Ui(t),Ui(n)])}function Ui(e){return Array.isArray(e)?e.join(" "):e}const Ln=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function Ns(e,t,n){for(const i in t)!L(t[i])&&!ys(i,n)&&(e[i]=t[i])}function yd({transformTemplate:e},t){return x.useMemo(()=>{const n=Ln();return Dn(n,t,e),Object.assign({},n.vars,n.style)},[t])}function xd(e,t){const n=e.style||{},i={};return Ns(i,n,e),Object.assign(i,yd(e,t)),i}function bd(e,t){const n={},i=xd(e,t);return e.drag&&e.dragListener!==!1&&(n.draggable=!1,i.userSelect=i.WebkitUserSelect=i.WebkitTouchCallout="none",i.touchAction=e.drag===!0?"none":`pan-${e.drag==="x"?"y":"x"}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(n.tabIndex=0),n.style=i,n}const zs=()=>({...Ln(),attrs:{}});function vd(e,t,n,i){const r=x.useMemo(()=>{const o=zs();return xs(o,t,vs(i),e.transformTemplate,e.style),{...o.attrs,style:{...o.style}}},[t]);if(e.style){const o={};Ns(o,e.style,e),r.style={...o,...r.style}}return r}const wd=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Nn(e){return typeof e!="string"||e.includes("-")?!1:!!(wd.indexOf(e)>-1||/[A-Z]/u.test(e))}function kd(e,t,n,{latestValues:i},r,o=!1,s){const l=(s??Nn(e)?vd:bd)(t,i,r,e),c=md(t,typeof e=="string",o),d=e!==x.Fragment?{...c,...l,ref:n}:{},{children:h}=t,u=x.useMemo(()=>L(h)?h.get():h,[h]);return x.createElement(e,{...d,children:u})}function _d({scrapeMotionValuesFromProps:e,createRenderState:t},n,i,r){return{latestValues:jd(n,i,r,e),renderState:t()}}function jd(e,t,n,i){const r={},o=i(e,{});for(const u in o)r[u]=tt(o[u]);let{initial:s,animate:a}=e;const l=gt(e),c=ls(e);t&&c&&!l&&e.inherit!==!1&&(s===void 0&&(s=t.initial),a===void 0&&(a=t.animate));let d=n?n.initial===!1:!1;d=d||s===!1;const h=d?a:s;if(h&&typeof h!="boolean"&&!ft(h)){const u=Array.isArray(h)?h:[h];for(let f=0;f<u.length;f++){const m=Tn(e,u[f]);if(m){const{transitionEnd:y,transition:v,...w}=m;for(const k in w){let g=w[k];if(Array.isArray(g)){const b=d?g.length-1:0;g=g[b]}g!==null&&(r[k]=g)}for(const k in y)r[k]=y[k]}}}return r}const Is=e=>(t,n)=>{const i=x.useContext(xt),r=x.useContext(pn),o=()=>_d(e,t,i,r);return n?o():dn(o)},Td=Is({scrapeMotionValuesFromProps:Rn,createRenderState:Ln}),Sd=Is({scrapeMotionValuesFromProps:ws,createRenderState:zs}),Pd=Symbol.for("motionComponentSymbol");function Cd(e,t,n){const i=x.useRef(n);x.useInsertionEffect(()=>{i.current=n});const r=x.useRef(null);return x.useCallback(o=>{o&&e.onMount?.(o),t&&(o?t.mount(o):t.unmount());const s=i.current;if(typeof s=="function")if(o){const a=s(o);typeof a=="function"&&(r.current=a)}else r.current?(r.current(),r.current=null):s(o);else s&&(s.current=o)},[t])}const Bs=x.createContext({});function be(e){return e&&typeof e=="object"&&Object.prototype.hasOwnProperty.call(e,"current")}function Ad(e,t,n,i,r,o){const{visualElement:s}=x.useContext(xt),a=x.useContext(Ds),l=x.useContext(pn),c=x.useContext(yt),d=c.reducedMotion,h=c.skipAnimations,u=x.useRef(null),f=x.useRef(!1);i=i||a.renderer,!u.current&&i&&(u.current=i(e,{visualState:t,parent:s,props:n,presenceContext:l,blockInitialAnimation:l?l.initial===!1:!1,reducedMotionConfig:d,skipAnimations:h,isSVG:o}),f.current&&u.current&&(u.current.manuallyAnimateOnMount=!0));const m=u.current,y=x.useContext(Bs);m&&!m.projection&&r&&(m.type==="html"||m.type==="svg")&&Md(u.current,n,r,y);const v=x.useRef(!1);x.useInsertionEffect(()=>{m&&v.current&&m.update(n,l)});const w=n[Xr],k=x.useRef(!!w&&typeof window<"u"&&!window.MotionHandoffIsComplete?.(w)&&window.MotionHasOptimisedAnimation?.(w));return ar(()=>{f.current=!0,m&&(v.current=!0,window.MotionIsMounted=!0,m.updateFeatures(),m.scheduleRenderMicrotask(),k.current&&m.animationState&&m.animationState.animateChanges())}),x.useEffect(()=>{m&&(!k.current&&m.animationState&&m.animationState.animateChanges(),k.current&&(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(w)}),k.current=!1),m.enteringChildren=void 0)}),m}function Md(e,t,n,i){const{layoutId:r,layout:o,drag:s,dragConstraints:a,layoutScroll:l,layoutRoot:c,layoutAnchor:d,layoutCrossfade:h}=t;e.projection=new n(e.latestValues,t["data-framer-portal-id"]?void 0:Fs(e.parent)),e.projection.setOptions({layoutId:r,layout:o,alwaysMeasureLayout:!!s||a&&be(a),visualElement:e,animationType:typeof o=="string"?o:"both",initialPromotionConfig:i,crossfade:h,layoutScroll:l,layoutRoot:c,layoutAnchor:d})}function Fs(e){if(e)return e.options.allowProjection!==!1?e.projection:Fs(e.parent)}function Et(e,{forwardMotionProps:t=!1,type:n}={},i,r){i&&pd(i);const o=n?n==="svg":Nn(e),s=o?Sd:Td;function a(c,d){let h;const u={...x.useContext(yt),...c,layoutId:Vd(c)},{isStatic:f}=u,m=gd(c),y=s(c,f);if(!f&&typeof window<"u"){Ed();const v=Dd(u);h=v.MeasureLayout,m.visualElement=Ad(e,y,u,r,v.ProjectionNode,o)}return p.jsxs(xt.Provider,{value:m,children:[h&&m.visualElement?p.jsx(h,{visualElement:m.visualElement,...u}):null,kd(e,c,Cd(y,m.visualElement,d),y,f,t,o)]})}a.displayName=`motion.${typeof e=="string"?e:`create(${e.displayName??e.name??""})`}`;const l=x.forwardRef(a);return l[Pd]=e,l}function Vd({layoutId:e}){const t=x.useContext(or).id;return t&&e!==void 0?t+"-"+e:e}function Ed(e,t){x.useContext(Ds).strict}function Dd(e){const t=Rs(),{drag:n,layout:i}=t;if(!n&&!i)return{};const r={...n,...i};return{MeasureLayout:n?.isEnabled(e)||i?.isEnabled(e)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}function Rd(e,t){if(typeof Proxy>"u")return Et;const n=new Map,i=(o,s)=>Et(o,s,e,t),r=(o,s)=>i(o,s);return new Proxy(r,{get:(o,s)=>s==="create"?i:(n.has(s)||n.set(s,Et(s,void 0,e,t)),n.get(s))})}const Ld=(e,t)=>t.isSVG??Nn(e)?new gc(t):new dc(t,{allowProjection:e!==x.Fragment});class Nd extends ae{constructor(t){super(t),t.animationState||(t.animationState=wc(t))}updateAnimationControlsSubscription(){const{animate:t}=this.node.getProps();ft(t)&&(this.unmountControls=t.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:t}=this.node.getProps(),{animate:n}=this.node.prevProps||{};t!==n&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}}let zd=0;class Id extends ae{constructor(){super(...arguments),this.id=zd++,this.isExitComplete=!1}update(){if(!this.node.presenceContext)return;const{isPresent:t,onExitComplete:n}=this.node.presenceContext,{isPresent:i}=this.node.prevPresenceContext||{};if(!this.node.animationState||t===i)return;if(t&&i===!1){if(this.isExitComplete){const{initial:o,custom:s}=this.node.getProps();if(typeof o=="string"||typeof o=="object"&&o!==null&&!Array.isArray(o)){const a=fe(this.node,o,s);if(a){const{transition:l,transitionEnd:c,...d}=a;for(const h in d)this.node.getValue(h)?.jump(d[h])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const r=this.node.animationState.setActive("exit",!t);n&&!t&&r.then(()=>{this.isExitComplete=!0,n(this.id)})}mount(){const{register:t,onExitComplete:n}=this.node.presenceContext||{};n&&n(this.id),t&&(this.unmount=t(this.id))}unmount(){}}const Bd={animation:{Feature:Nd},exit:{Feature:Id}};function Ue(e){return{point:{x:e.pageX,y:e.pageY}}}const Fd=e=>t=>An(t)&&e(t,Ue(t));function Re(e,t,n,i){return Be(e,t,Fd(n),i)}const Os=({current:e})=>e?e.ownerDocument.defaultView:null,Wi=(e,t)=>Math.abs(e-t);function Od(e,t){const n=Wi(e.x,t.x),i=Wi(e.y,t.y);return Math.sqrt(n**2+i**2)}const Gi=new Set(["auto","scroll"]);class $s{constructor(t,n,{transformPagePoint:i,contextWindow:r=window,dragSnapToOrigin:o=!1,distanceThreshold:s=3,element:a}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=m=>{this.handleScroll(m.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=He(this.lastRawMoveEventInfo,this.transformPagePoint));const m=Dt(this.lastMoveEventInfo,this.history),y=this.startEvent!==null,v=Od(m.offset,{x:0,y:0})>=this.distanceThreshold;if(!y&&!v)return;const{point:w}=m,{timestamp:k}=I;this.history.push({...w,timestamp:k});const{onStart:g,onMove:b}=this.handlers;y||(g&&g(this.lastMoveEvent,m),this.startEvent=this.lastMoveEvent),b&&b(this.lastMoveEvent,m)},this.handlePointerMove=(m,y)=>{this.lastMoveEvent=m,this.lastRawMoveEventInfo=y,this.lastMoveEventInfo=He(y,this.transformPagePoint),C.update(this.updatePoint,!0)},this.handlePointerUp=(m,y)=>{this.end();const{onEnd:v,onSessionEnd:w,resumeAnimation:k}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&k&&k(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const g=Dt(m.type==="pointercancel"?this.lastMoveEventInfo:He(y,this.transformPagePoint),this.history);this.startEvent&&v&&v(m,g),w&&w(m,g)},!An(t))return;this.dragSnapToOrigin=o,this.handlers=n,this.transformPagePoint=i,this.distanceThreshold=s,this.contextWindow=r||window;const l=Ue(t),c=He(l,this.transformPagePoint),{point:d}=c,{timestamp:h}=I;this.history=[{...d,timestamp:h}];const{onSessionStart:u}=n;u&&u(t,Dt(c,this.history));const f={passive:!0,capture:!0};this.removeListeners=Fe(Re(this.contextWindow,"pointermove",this.handlePointerMove,f),Re(this.contextWindow,"pointerup",this.handlePointerUp,f),Re(this.contextWindow,"pointercancel",this.handlePointerUp,f)),a&&this.startScrollTracking(a)}startScrollTracking(t){let n=t.parentElement;for(;n;){const i=getComputedStyle(n);(Gi.has(i.overflowX)||Gi.has(i.overflowY))&&this.scrollPositions.set(n,{x:n.scrollLeft,y:n.scrollTop}),n=n.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(t){const n=this.scrollPositions.get(t);if(!n)return;const i=t===window,r=i?{x:window.scrollX,y:window.scrollY}:{x:t.scrollLeft,y:t.scrollTop},o={x:r.x-n.x,y:r.y-n.y};o.x===0&&o.y===0||(i?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=o.x,this.lastMoveEventInfo.point.y+=o.y):this.history.length>0&&(this.history[0].x-=o.x,this.history[0].y-=o.y),this.scrollPositions.set(t,r),C.update(this.updatePoint,!0))}updateHandlers(t){this.handlers=t}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),ie(this.updatePoint)}}function He(e,t){return t?{point:t(e.point)}:e}function Hi(e,t){return{x:e.x-t.x,y:e.y-t.y}}function Dt({point:e},t){return{point:e,delta:Hi(e,Us(t)),offset:Hi(e,$d(t)),velocity:Ud(t,.1)}}function $d(e){return e[0]}function Us(e){return e[e.length-1]}function Ud(e,t){if(e.length<2)return{x:0,y:0};let n=e.length-1,i=null;const r=Us(e);for(;n>=0&&(i=e[n],!(r.timestamp-i.timestamp>$(t)));)n--;if(!i)return{x:0,y:0};i===e[0]&&e.length>2&&r.timestamp-i.timestamp>$(t)*2&&(i=e[1]);const o=W(r.timestamp-i.timestamp);if(o===0)return{x:0,y:0};const s={x:(r.x-i.x)/o,y:(r.y-i.y)/o};return s.x===1/0&&(s.x=0),s.y===1/0&&(s.y=0),s}function Wd(e,{min:t,max:n},i){return t!==void 0&&e<t?e=i?A(t,e,i.min):Math.max(e,t):n!==void 0&&e>n&&(e=i?A(n,e,i.max):Math.min(e,n)),e}function Ki(e,t,n){return{min:t!==void 0?e.min+t:void 0,max:n!==void 0?e.max+n-(e.max-e.min):void 0}}function Gd(e,{top:t,left:n,bottom:i,right:r}){return{x:Ki(e.x,n,r),y:Ki(e.y,t,i)}}function Yi(e,t){let n=t.min-e.min,i=t.max-e.max;return t.max-t.min<e.max-e.min&&([n,i]=[i,n]),{min:n,max:i}}function Hd(e,t){return{x:Yi(e.x,t.x),y:Yi(e.y,t.y)}}function Kd(e,t){let n=.5;const i=F(e),r=F(t);return r>i?n=Le(t.min,t.max-i,e.min):i>r&&(n=Le(e.min,e.max-r,t.min)),ee(0,1,n)}function Yd(e,t){const n={};return t.min!==void 0&&(n.min=t.min-e.min),t.max!==void 0&&(n.max=t.max-e.min),n}const ln=.35;function qd(e=ln){return e===!1?e=0:e===!0&&(e=ln),{x:qi(e,"left","right"),y:qi(e,"top","bottom")}}function qi(e,t,n){return{min:Xi(e,t),max:Xi(e,n)}}function Xi(e,t){return typeof e=="number"?e:e[t]||0}const Xd=new WeakMap;class Zd{constructor(t){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=R(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=t}start(t,{snapToCursor:n=!1,distanceThreshold:i}={}){const{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;const o=h=>{n&&this.snapToCursor(Ue(h).point),this.stopAnimation()},s=(h,u)=>{const{drag:f,dragPropagation:m,onDragStart:y}=this.getProps();if(f&&!m&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Pl(f),!this.openDragLock))return;this.latestPointerEvent=h,this.latestPanInfo=u,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Z(w=>{let k=this.getAxisMotionValue(w).get()||0;if(Q.test(k)){const{projection:g}=this.visualElement;if(g&&g.layout){const b=g.layout.layoutBox[w];b&&(k=F(b)*(parseFloat(k)/100))}}this.originPoint[w]=k}),y&&C.update(()=>y(h,u),!1,!0),Zt(this.visualElement,"transform");const{animationState:v}=this.visualElement;v&&v.setActive("whileDrag",!0)},a=(h,u)=>{this.latestPointerEvent=h,this.latestPanInfo=u;const{dragPropagation:f,dragDirectionLock:m,onDirectionLock:y,onDrag:v}=this.getProps();if(!f&&!this.openDragLock)return;const{offset:w}=u;if(m&&this.currentDirection===null){this.currentDirection=Qd(w),this.currentDirection!==null&&y&&y(this.currentDirection);return}this.updateAxis("x",u.point,w),this.updateAxis("y",u.point,w),this.visualElement.render(),v&&C.update(()=>v(h,u),!1,!0)},l=(h,u)=>{this.latestPointerEvent=h,this.latestPanInfo=u,this.stop(h,u),this.latestPointerEvent=null,this.latestPanInfo=null},c=()=>{const{dragSnapToOrigin:h}=this.getProps();(h||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:d}=this.getProps();this.panSession=new $s(t,{onSessionStart:o,onStart:s,onMove:a,onSessionEnd:l,resumeAnimation:c},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:d,distanceThreshold:i,contextWindow:Os(this.visualElement),element:this.visualElement.current})}stop(t,n){const i=t||this.latestPointerEvent,r=n||this.latestPanInfo,o=this.isDragging;if(this.cancel(),!o||!r||!i)return;const{velocity:s}=r;this.startAnimation(s);const{onDragEnd:a}=this.getProps();a&&C.postRender(()=>a(i,r))}cancel(){this.isDragging=!1;const{projection:t,animationState:n}=this.visualElement;t&&(t.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:i}=this.getProps();!i&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),n&&n.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(t,n,i){const{drag:r}=this.getProps();if(!i||!Ke(t,r,this.currentDirection))return;const o=this.getAxisMotionValue(t);let s=this.originPoint[t]+i[t];this.constraints&&this.constraints[t]&&(s=Wd(s,this.constraints[t],this.elastic[t])),o.set(s)}resolveConstraints(){const{dragConstraints:t,dragElastic:n}=this.getProps(),i=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,r=this.constraints;t&&be(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&i?this.constraints=Gd(i.layoutBox,t):this.constraints=!1,this.elastic=qd(n),r!==this.constraints&&!be(t)&&i&&this.constraints&&!this.hasMutatedConstraints&&Z(o=>{this.constraints!==!1&&this.getAxisMotionValue(o)&&(this.constraints[o]=Yd(i.layoutBox[o],this.constraints[o]))})}resolveRefConstraints(){const{dragConstraints:t,onMeasureDragConstraints:n}=this.getProps();if(!t||!be(t))return!1;const i=t.current,{projection:r}=this.visualElement;if(!r||!r.layout)return!1;r.root&&(r.root.scroll=void 0,r.root.updateScroll());const o=rc(i,r.root,this.visualElement.getTransformPagePoint());let s=Hd(r.layout.layoutBox,o);if(n){const a=n(tc(s));this.hasMutatedConstraints=!!a,a&&(s=hs(a))}return s}startAnimation(t){const{drag:n,dragMomentum:i,dragElastic:r,dragTransition:o,dragSnapToOrigin:s,onDragTransitionEnd:a}=this.getProps(),l=this.constraints||{},c=Z(d=>{if(!Ke(d,n,this.currentDirection))return;let h=l&&l[d]||{};(s===!0||s===d)&&(h={min:0,max:0});const u=r?200:1e6,f=r?40:1e7,m={type:"inertia",velocity:i?t[d]:0,bounceStiffness:u,bounceDamping:f,timeConstant:750,restDelta:1,restSpeed:10,...o,...h};return this.startAxisValueAnimation(d,m)});return Promise.all(c).then(a)}startAxisValueAnimation(t,n){const i=this.getAxisMotionValue(t);return Zt(this.visualElement,t),i.start(jn(t,i,0,n,this.visualElement,!1))}stopAnimation(){Z(t=>this.getAxisMotionValue(t).stop())}getAxisMotionValue(t){const n=`_drag${t.toUpperCase()}`,r=this.visualElement.getProps()[n];return r||this.visualElement.getValue(t,this.visualElement.latestValues[t]??0)}snapToCursor(t){Z(n=>{const{drag:i}=this.getProps();if(!Ke(n,i,this.currentDirection))return;const{projection:r}=this.visualElement,o=this.getAxisMotionValue(n);if(r&&r.layout){const{min:s,max:a}=r.layout.layoutBox[n],l=o.get()||0;o.set(t[n]-A(s,a,.5)+l)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:t,dragConstraints:n}=this.getProps(),{projection:i}=this.visualElement;if(!be(n)||!i||!this.constraints)return;this.stopAnimation();const r={x:0,y:0};Z(s=>{const a=this.getAxisMotionValue(s);if(a&&this.constraints!==!1){const l=a.get();r[s]=Kd({min:l,max:l},this.constraints[s])}});const{transformTemplate:o}=this.visualElement.getProps();this.visualElement.current.style.transform=o?o({},""):"none",i.root&&i.root.updateScroll(),i.updateLayout(),this.constraints=!1,this.resolveConstraints(),Z(s=>{if(!Ke(s,t,null))return;const a=this.getAxisMotionValue(s),{min:l,max:c}=this.constraints[s];a.set(A(l,c,r[s]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;Xd.set(this.visualElement,this);const t=this.visualElement.current,n=Re(t,"pointerdown",c=>{const{drag:d,dragListener:h=!0}=this.getProps(),u=c.target,f=u!==t&&Dl(u);d&&h&&!f&&this.start(c)});let i;const r=()=>{const{dragConstraints:c}=this.getProps();be(c)&&c.current&&(this.constraints=this.resolveRefConstraints(),i||(i=Jd(t,c.current,()=>this.scalePositionWithinConstraints())))},{projection:o}=this.visualElement,s=o.addEventListener("measure",r);o&&!o.layout&&(o.root&&o.root.updateScroll(),o.updateLayout()),C.read(r);const a=Be(window,"resize",()=>this.scalePositionWithinConstraints()),l=o.addEventListener("didUpdate",(({delta:c,hasLayoutChanged:d})=>{this.isDragging&&d&&(Z(h=>{const u=this.getAxisMotionValue(h);u&&(this.originPoint[h]+=c[h].translate,u.set(u.get()+c[h].translate))}),this.visualElement.render())}));return()=>{a(),n(),s(),l&&l(),i&&i()}}getProps(){const t=this.visualElement.getProps(),{drag:n=!1,dragDirectionLock:i=!1,dragPropagation:r=!1,dragConstraints:o=!1,dragElastic:s=ln,dragMomentum:a=!0}=t;return{...t,drag:n,dragDirectionLock:i,dragPropagation:r,dragConstraints:o,dragElastic:s,dragMomentum:a}}}function Zi(e){let t=!0;return()=>{if(t){t=!1;return}e()}}function Jd(e,t,n){const i=si(e,Zi(n)),r=si(t,Zi(n));return()=>{i(),r()}}function Ke(e,t,n){return(t===!0||t===e)&&(n===null||n===e)}function Qd(e,t=10){let n=null;return Math.abs(e.y)>t?n="y":Math.abs(e.x)>t&&(n="x"),n}class ep extends ae{constructor(t){super(t),this.removeGroupControls=G,this.removeListeners=G,this.controls=new Zd(t)}mount(){const{dragControls:t}=this.node.getProps();t&&(this.removeGroupControls=t.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||G}update(){const{dragControls:t}=this.node.getProps(),{dragControls:n}=this.node.prevProps||{};t!==n&&(this.removeGroupControls(),t&&(this.removeGroupControls=t.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const Rt=e=>(t,n)=>{e&&C.update(()=>e(t,n),!1,!0)};class tp extends ae{constructor(){super(...arguments),this.removePointerDownListener=G}onPointerDown(t){this.session=new $s(t,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Os(this.node)})}createPanHandlers(){const{onPanSessionStart:t,onPanStart:n,onPan:i,onPanEnd:r}=this.node.getProps();return{onSessionStart:Rt(t),onStart:Rt(n),onMove:Rt(i),onEnd:(o,s)=>{delete this.session,r&&C.postRender(()=>r(o,s))}}}mount(){this.removePointerDownListener=Re(this.node.current,"pointerdown",t=>this.onPointerDown(t))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let Lt=!1;class np extends x.Component{componentDidMount(){const{visualElement:t,layoutGroup:n,switchLayoutGroup:i,layoutId:r}=this.props,{projection:o}=t;o&&(n.group&&n.group.add(o),i&&i.register&&r&&i.register(o),Lt&&o.root.didUpdate(),o.addEventListener("animationComplete",()=>{this.safeToRemove()}),o.setOptions({...o.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),nt.hasEverUpdated=!0}getSnapshotBeforeUpdate(t){const{layoutDependency:n,visualElement:i,drag:r,isPresent:o}=this.props,{projection:s}=i;return s&&(s.isPresent=o,t.layoutDependency!==n&&s.setOptions({...s.options,layoutDependency:n}),Lt=!0,r||t.layoutDependency!==n||n===void 0||t.isPresent!==o?s.willUpdate():this.safeToRemove(),t.isPresent!==o&&(o?s.promote():s.relegate()||C.postRender(()=>{const a=s.getStack();(!a||!a.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:t,layoutAnchor:n}=this.props,{projection:i}=t;i&&(i.options.layoutAnchor=n,i.root.didUpdate(),Cn.postRender(()=>{!i.currentAnimation&&i.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:t,layoutGroup:n,switchLayoutGroup:i}=this.props,{projection:r}=t;Lt=!0,r&&(r.scheduleCheckAfterUnmount(),n&&n.group&&n.group.remove(r),i&&i.deregister&&i.deregister(r))}safeToRemove(){const{safeToRemove:t}=this.props;t&&t()}render(){return null}}function Ws(e){const[t,n]=cd(),i=x.useContext(or);return p.jsx(np,{...e,layoutGroup:i,switchLayoutGroup:x.useContext(Bs),isPresent:t,safeToRemove:n})}const ip={pan:{Feature:tp},drag:{Feature:ep,ProjectionNode:Es,MeasureLayout:Ws}};function Ji(e,t,n){const{props:i}=e;e.animationState&&i.whileHover&&e.animationState.setActive("whileHover",n==="Start");const r="onHover"+n,o=i[r];o&&C.postRender(()=>o(t,Ue(t)))}class rp extends ae{mount(){const{current:t}=this.node;t&&(this.unmount=Al(t,(n,i)=>(Ji(this.node,i,"Start"),r=>Ji(this.node,r,"End"))))}unmount(){}}class sp extends ae{constructor(){super(...arguments),this.isActive=!1}onFocus(){let t=!1;try{t=this.node.current.matches(":focus-visible")}catch{t=!0}!t||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Fe(Be(this.node.current,"focus",()=>this.onFocus()),Be(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Qi(e,t,n){const{props:i}=e;if(e.current instanceof HTMLButtonElement&&e.current.disabled)return;e.animationState&&i.whileTap&&e.animationState.setActive("whileTap",n==="Start");const r="onTap"+(n==="End"?"":n),o=i[r];o&&C.postRender(()=>o(t,Ue(t)))}class op extends ae{mount(){const{current:t}=this.node;if(!t)return;const{globalTapTarget:n,propagate:i}=this.node.props;this.unmount=Ll(t,(r,o)=>(Qi(this.node,o,"Start"),(s,{success:a})=>Qi(this.node,s,a?"End":"Cancel")),{useGlobalTarget:n,stopPropagation:i?.tap===!1})}unmount(){}}const cn=new WeakMap,Nt=new WeakMap,ap=e=>{const t=cn.get(e.target);t&&t(e)},lp=e=>{e.forEach(ap)};function cp({root:e,...t}){const n=e||document;Nt.has(n)||Nt.set(n,{});const i=Nt.get(n),r=JSON.stringify(t);return i[r]||(i[r]=new IntersectionObserver(lp,{root:e,...t})),i[r]}function dp(e,t,n){const i=cp(t);return cn.set(e,n),i.observe(e),()=>{cn.delete(e),i.unobserve(e)}}const pp={some:0,all:1};class hp extends ae{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.stopObserver?.();const{viewport:t={}}=this.node.getProps(),{root:n,margin:i,amount:r="some",once:o}=t,s={root:n?n.current:void 0,rootMargin:i,threshold:typeof r=="number"?r:pp[r]},a=l=>{const{isIntersecting:c}=l;if(this.isInView===c||(this.isInView=c,o&&!c&&this.hasEnteredView))return;c&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",c);const{onViewportEnter:d,onViewportLeave:h}=this.node.getProps(),u=c?d:h;u&&u(l)};this.stopObserver=dp(this.node.current,s,a)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:t,prevProps:n}=this.node;["amount","margin","root"].some(up(t,n))&&this.startObserver()}unmount(){this.stopObserver?.(),this.hasEnteredView=!1,this.isInView=!1}}function up({viewport:e={}},{viewport:t={}}={}){return n=>e[n]!==t[n]}const mp={inView:{Feature:hp},tap:{Feature:op},focus:{Feature:sp},hover:{Feature:rp}},fp={layout:{ProjectionNode:Es,MeasureLayout:Ws}},gp={...Bd,...mp,...ip,...fp},yp=Rd(gp,Ld);function ht(e){const t=dn(()=>ge(e)),{isStatic:n}=x.useContext(yt);if(n){const[,i]=x.useState(e);x.useEffect(()=>t.on("change",i),[])}return t}function Gs(e,t){const n=ht(t()),i=()=>n.set(t());return i(),ar(()=>{const r=()=>C.preRender(i,!1,!0),o=e.map(s=>s.on("change",r));return()=>{o.forEach(s=>s()),ie(i)}}),n}function xp(e){Ee.current=[],e();const t=Gs(Ee.current,e);return Ee.current=void 0,t}function bp(e,t,n,i){if(typeof e=="function")return xp(e);const o=Gl(t,n,i),s=Array.isArray(e)?er(e,o):er([e],([l])=>o(l)),a=Array.isArray(e)?void 0:e.accelerate;return a&&!a.isTransformed&&typeof t!="function"&&Array.isArray(n)&&i?.clamp!==!1&&(s.accelerate={...a,times:t,keyframes:n,isTransformed:!0}),s}function er(e,t){const n=dn(()=>[]);return Gs(e,()=>{n.length=0;const i=e.length;for(let r=0;r<i;r++)n[r]=e[r].get();return t(n)})}function vp(e,t={}){const{isStatic:n}=x.useContext(yt),i=()=>L(e)?e.get():e;if(n)return bp(i);const r=ht(i());return x.useInsertionEffect(()=>Hl(r,e,t),[r,JSON.stringify(t)]),r}function tr(e,t={}){return vp(e,{type:"spring",...t})}const nr={stiffness:320,damping:17,mass:.6};function wp({name:e,hex:t}){const[n,i]=x.useState(!1),r=ht(0),o=ht(0),s=tr(r,nr),a=tr(o,nr);x.useEffect(()=>{const c=matchMedia("(hover: hover) and (pointer: fine)"),d=matchMedia("(prefers-reduced-motion: reduce)"),h=()=>{const u=c.matches&&!d.matches;i(u),u||(r.set(0),o.set(0),s.jump(0),a.jump(0))};return h(),c.addEventListener("change",h),d.addEventListener("change",h),()=>{c.removeEventListener("change",h),d.removeEventListener("change",h)}},[s,a,r,o]);const l=()=>{r.set(0),o.set(0)};return p.jsxs(yp.span,{className:"inspiration-palette-carousel__swatch",style:{x:s,y:a},whileHover:n?{scale:1.045}:{scale:1},transition:{stiffness:420,damping:20,type:"spring"},onPointerMove:c=>{if(!n||c.pointerType==="touch")return;const d=c.currentTarget.getBoundingClientRect(),h=c.clientX-(d.left+d.width/2-s.get()),u=c.clientY-(d.top+d.height/2-a.get());r.set(Math.max(-8,Math.min(8,h*.22))),o.set(Math.max(-3.2,Math.min(3.2,u*.32)))},onPointerLeave:l,onPointerCancel:l,children:[p.jsx("span",{className:"inspiration-palette-carousel__swatch-color",style:{backgroundColor:t},"aria-hidden":"true"}),p.jsx("span",{className:"inspiration-palette-carousel__swatch-label","aria-hidden":"true",children:p.jsx("span",{className:"inspiration-palette-carousel__swatch-hex",children:t})}),p.jsxs("span",{className:"sr-only",children:[e,", ",t]})]})}function ir({label:e,images:t,initialIndex:n=0}){const i=x.useRef(null),r=x.useRef(null),[o,s]=x.useState(()=>Math.min(Math.max(n,0),t.length-1)),[a,l]=x.useState(!1),[c,d]=x.useState(!1),[h,u]=x.useState(!0),[f,m]=x.useState(!document.hidden),[y,v]=x.useState(()=>new Set);function w(g){g.pointerType==="mouse"&&g.button!==0||(r.current={pointerId:g.pointerId,x:g.clientX,y:g.clientY},g.currentTarget.setPointerCapture(g.pointerId))}function k(g){const b=r.current;if(r.current=null,!b||b.pointerId!==g.pointerId)return;const j=g.clientX-b.x,M=g.clientY-b.y,P=Math.max(36,g.currentTarget.clientWidth*.04);Math.abs(j)<P||Math.abs(j)<Math.abs(M)*1.25||s(T=>(T+(j<0?1:-1)+t.length)%t.length)}return x.useEffect(()=>{const g=window.matchMedia("(prefers-reduced-motion: reduce)"),b=()=>u(g.matches),j=()=>m(!document.hidden);return b(),g.addEventListener("change",b),document.addEventListener("visibilitychange",j),()=>{g.removeEventListener("change",b),document.removeEventListener("visibilitychange",j)}},[]),x.useEffect(()=>{if(!i.current||!("IntersectionObserver"in window))return;const g=new IntersectionObserver(([b])=>{l(b.isIntersecting&&b.intersectionRatio>=.2)},{threshold:[0,.2]});return g.observe(i.current),()=>g.disconnect()},[]),x.useEffect(()=>{if(h||c||!a||!f||t.length<2)return;const g=window.setInterval(()=>{s(b=>(b+1)%t.length)},2800);return()=>window.clearInterval(g)},[t.length,c,a,f,h]),p.jsx("div",{className:"inspiration-palette",children:p.jsxs("div",{ref:i,className:"inspiration-palette-carousel",role:"region","aria-roledescription":"carousel","aria-label":e,onPointerEnter:g=>{g.pointerType!=="touch"&&d(!0)},onPointerLeave:()=>d(!1),onPointerCancel:()=>d(!1),children:[p.jsx("div",{className:"inspiration-palette-carousel__slides",onPointerDown:w,onPointerUp:k,onPointerCancel:()=>{r.current=null},children:t.map((g,b)=>p.jsx("div",{className:`inspiration-palette-carousel__slide ${b===o?"is-active":""}`,role:"group","aria-roledescription":"slide","aria-label":`${b+1} of ${t.length}: ${g.alt}`,"aria-hidden":b!==o,children:!y.has(g.src)&&p.jsx("img",{src:g.src,alt:g.alt,draggable:!1,loading:b===o||b===(o+1)%t.length?"eager":"lazy",onError:()=>v(j=>new Set(j).add(g.src))})},g.src))}),p.jsx("div",{className:"inspiration-palette-carousel__colors","data-count":t[o].colors.length,role:"group","aria-label":`Colors from ${t[o].alt}`,children:t[o].colors.map(({name:g,hex:b})=>p.jsx(wp,{name:g,hex:b},b))},o),t.length>1&&p.jsx("div",{className:"inspiration-palette-carousel__pagination",role:"group","aria-label":"Choose inspiration photo",children:t.map((g,b)=>p.jsx("button",{type:"button","aria-label":`Show ${e.toLowerCase()} photo ${b+1} of ${t.length}`,"aria-pressed":b===o,onClick:()=>s(b)},g.src))})]})})}const kp=[{src:"/project-preview-assets/cinema-story/stained-glass-inspiration.jpg",alt:"Stained-glass window with blue, red, orange, and yellow details illuminated by sunlight",colors:[{name:"Blue",hex:"#0308BA",text:"#F5F1E7"},{name:"Red",hex:"#F4240A",text:"#10110B"},{name:"Orange",hex:"#DE7304",text:"#10110B"},{name:"Yellow",hex:"#F5DC3B",text:"#10110B"}]},{src:"/project-preview-assets/cinema-story/cinema-story-movie-audience.png",alt:"Black-and-white photograph of a crowded cinema audience wearing 3D glasses",colors:[{name:"Dark gray",hex:"#7A7A7A",text:"#F5F1E7"},{name:"Stone",hex:"#CBC4B8",text:"#10110B"},{name:"Cream",hex:"#F5F1E7",text:"#10110B"},{name:"Black",hex:"#10110B",text:"#F5F1E7"}]},{src:"/project-preview-assets/cinema-story/cinema-story-red-inspiration.png",alt:"A small movie audience gathered in a dim room with deep red carpet",colors:[{name:"Red",hex:"#85110D",text:"#F5F1E7"}]},{src:"/project-preview-assets/cinema-story/cinema-story-moonlit-ocean.jpg",alt:"A person looking out over the ocean toward a bright moon at night",colors:[{name:"Navy",hex:"#011D3C",text:"#F5F1E7"}]},{src:"/project-preview-assets/cinema-story/cinema-story-movie-night.png",alt:"Green-lit photograph of two friends sharing a movie night",colors:[{name:"Green",hex:"#398644",text:"#F5F1E7"}]}],_p=[{src:"/project-preview-assets/acrylate-story-orange-room.jpg",alt:"A person standing in a warm orange room with a glowing golden panel",colors:[{name:"Golden sand",hex:"#F9BF5B",text:"#10110B"},{name:"Warm orange",hex:"#E97A37",text:"#10110B"},{name:"Rust",hex:"#C73711",text:"#F5F1E7"}]},{src:"/project-preview-assets/acrylate-story/acrylate-washing-hands.png",alt:"Hands washing with soap against a soft stone backdrop",colors:[{name:"Stone",hex:"#E7D4C4",text:"#10110B"}]},{src:"/project-preview-assets/acrylate-story/acrylate-stones-green-reference.jpg",alt:"Smooth green and pale mint stones",colors:[{name:"Mint",hex:"#9BC29F",text:"#10110B"},{name:"Deep green",hex:"#1D392D",text:"#F5F1E7"}]},{src:"/project-preview-assets/acrylate-story/acrylate-sand-reference.jpg",alt:"Soft cream sand with flowing curved rake lines",colors:[{name:"Sand",hex:"#E1D4BA",text:"#10110B"}]}];function jp(e){const t=Xs(e.nativeEvent);t&&(e.preventDefault(),window.location.href=`mailto:${t}`)}function Tp(e){const[t]=qs();return e&&(t==="/project-preview"||t==="/project-preview/")?"/acrylate-checker":e?t.replace(/^\/project-preview/,""):t}function Sp({preview:e=!0}){const{isDark:t}=Ys(),n=Tp(e),i=n!=="/cinema-club"&&n!=="/acrylate-checker",r=n!=="/acrylate-checker";return x.useEffect(()=>{const o=document.title;return document.title=`${i?"Projects":r?"Cinema Club":"Acrylate Checker"} · Gab Valdes${e?" · Preview":""}`,window.scrollTo(0,0),()=>{document.title=o}},[n,i,r,e]),p.jsx("div",{className:`story-shell ${t?"story-dark dark":""}`,"data-testid":"page-home",children:p.jsx("main",{className:"story-main",children:i?p.jsx("section",{className:"story-home-screen","aria-label":"Portfolio home",children:p.jsxs("div",{className:"story-home-screen__message",children:[p.jsx("h1",{children:"WELCOME"}),p.jsx("p",{children:"SELECT A PROJECT"})]})}):r?p.jsxs("article",{className:"cinema-story",children:[p.jsx(In,{title:"Cinema Club",subtitle:"Discover a new movie with friends.",appUrl:"https://cinema-club.gabvaldes.com/",changelogUrl:e?void 0:"https://cinema-club.gabvaldes.com/changelog"}),p.jsx(vo,{}),p.jsxs("section",{className:"story-statement cinema-full-width","aria-label":"How Cinema Club works",children:[p.jsx("h2",{children:"An app for friends to curate their movie night"}),p.jsxs("details",{className:"read-more-section read-more-description",children:[p.jsx("summary",{className:"project-read-more-trigger","aria-controls":"cinema-club-description",children:p.jsx(bt,{})}),p.jsx("div",{className:"read-more-copy movie-night-guide",id:"cinema-club-description",children:p.jsxs("ol",{className:"movie-night-guide__steps",role:"list",children:[p.jsxs("li",{children:[p.jsx("span",{className:"movie-night-guide__number","aria-hidden":"true",children:"01"}),p.jsx("h4",{children:"Invite your friends"}),p.jsx("p",{children:"Start a session, share an invite link, and bring everyone into movie night."})]}),p.jsxs("li",{children:[p.jsx("span",{className:"movie-night-guide__number","aria-hidden":"true",children:"02"}),p.jsx("h4",{children:"Cultivate a movie pool"}),p.jsx("p",{children:"Add your own picks, generate a lineup, import a public Letterboxd watchlist, or choose a list curated by friends."})]}),p.jsxs("li",{children:[p.jsx("span",{className:"movie-night-guide__number","aria-hidden":"true",children:"03"}),p.jsx("h4",{children:"Cast votes"}),p.jsx("p",{children:"Review movie details, upvote three films you want to see, and downvote three you’d skip. Hosts can set a timer."})]}),p.jsxs("li",{children:[p.jsx("span",{className:"movie-night-guide__number","aria-hidden":"true",children:"04"}),p.jsx("h4",{children:"Watch and enjoy"}),p.jsx("p",{children:"The top-scoring movie wins. Check where it’s streaming, then settle in and enjoy it together."})]})]})})]})]}),p.jsx(ko,{}),p.jsxs("section",{className:"tech-section preview-tech-section","aria-label":"Letterboxd and The Movie Database",children:[p.jsxs("div",{className:"tech-logo-square",children:[p.jsx("img",{src:"/project-preview-assets/cinema-story/letterboxd.png",alt:"Letterboxd"}),p.jsx("img",{src:"/project-preview-assets/cinema-story/tmdb.png",alt:"The Movie Database"})]}),p.jsx("div",{className:"cinema-light-study",role:"img","aria-label":"Soft stained-glass colors shifting slowly through light"})]}),p.jsx("section",{className:"example-app-screenshots",children:p.jsx(fo,{})}),p.jsxs("section",{className:"community-statement cinema-full-width",children:[p.jsx("p",{children:"Inspired by real communities built for cinematic discovery."}),p.jsxs("details",{className:"read-more-section read-more-inspiration",children:[p.jsx("summary",{className:"project-read-more-trigger","aria-controls":"cinema-club-inspiration",children:p.jsx(bt,{})}),p.jsxs("div",{className:"read-more-copy",children:[p.jsx("p",{id:"cinema-club-inspiration",children:"Cinema Club grew out of Seneca Cinema Club, a local film-watching group. We met in a church, knowing only the theme for the night. The hosts curated a list of films, everyone voted in a Google Form, and one movie won."}),p.jsx("p",{children:"The club eventually closed as attendance varied. I went to its final showing with friends. It was a strange one. I wanted that experience to live on in a way my friends could use."}),p.jsx("p",{children:"The parts we wanted to keep:"}),p.jsxs("ul",{children:[p.jsx("li",{children:"A pool of movies to choose from"}),p.jsx("li",{children:"Simple upvotes and downvotes"}),p.jsx("li",{children:"A winner everyone gets to watch"})]}),p.jsx("p",{children:"Now that we were the curators and hosts, we also wanted to:"}),p.jsxs("ul",{children:[p.jsx("li",{children:"Bring in existing Letterboxd watchlists"}),p.jsx("li",{children:"Choose lists curated by friends"}),p.jsx("li",{children:"See movie details and where to stream"})]}),p.jsx("p",{children:"The first phase was making it work: build the logic, test the experience, and make it useful for my friends. The second phase is giving it life through refinement. That is where the project is now."})]})]})]}),p.jsxs("section",{className:"moodboard-section",children:[p.jsxs("div",{className:"story-icon-containers",children:[p.jsx("div",{className:"story-app-icon","aria-label":"Cinema Club app icon",children:p.jsx(xo,{})}),p.jsx("div",{className:"story-pixel-icons","aria-label":"Cinema Club pixel icon collection",children:[["invite","Invite friends"],["contenders","Add contenders"],["vote","Vote together"],["winner","Watch winner"],["popcorn","Curated lineups"],["pool","Pool ball"]].map(([o,s])=>p.jsx("img",{src:`/project-preview-assets/cinema-story/pixel-${o}.svg`,alt:s},o))})]}),p.jsx("div",{className:"moodboard-photos",children:p.jsx(ir,{label:"Cinema Club color inspiration",images:kp})})]}),p.jsx("section",{className:"story-app-visit cinema-full-width",children:p.jsxs("a",{className:"story-app-visit__link",href:"https://cinema-club.gabvaldes.com/",target:"_blank",rel:"noreferrer","aria-label":"Visit Cinema Club",children:[p.jsxs("span",{className:"story-app-visit__action",children:["Visit app ",p.jsx(Ae,{size:20,"aria-hidden":"true"})]}),p.jsx("span",{className:"story-app-visit__preview",children:p.jsx("img",{src:"/project-preview-assets/cinema-story/app-mobile-current.jpg",alt:"Current Cinema Club welcome screen and Start button",loading:"lazy"})})]})})]}):p.jsxs("section",{className:"acrylate-page",children:[p.jsx(In,{title:"Acrylate Checker",subtitle:"A simple app to check acrylate allergy risk.",appUrl:"https://acrylate-checker.gabvaldes.com/"}),p.jsxs("section",{className:"acrylate-presentation","aria-label":"Acrylate Checker preview",children:[p.jsx(zt,{animated:!0}),p.jsxs("a",{className:"acrylate-presentation__preview",href:"https://acrylate-checker.gabvaldes.com/",target:"_blank",rel:"noreferrer","aria-label":"Open Acrylate Checker",children:[p.jsx("div",{className:"acrylate-presentation__phone",children:p.jsx("div",{className:"acrylate-presentation__screen",children:p.jsx("img",{src:"/project-preview-assets/acrylate-story-mobile-app.png",alt:"Acrylate Checker mobile view",width:390,height:844,loading:"lazy"})})}),p.jsx(Ae,{"aria-hidden":"true",size:18})]})]}),p.jsx(go,{}),p.jsxs("section",{className:"acrylate-purpose cinema-full-width","aria-labelledby":"acrylate-purpose-title",children:[p.jsx("h2",{id:"acrylate-purpose-title",children:"Acrylate lookups should be simple and free."}),p.jsxs("details",{className:"acrylate-how-read-more",children:[p.jsx("summary",{className:"project-read-more-trigger","aria-controls":"acrylate-how-it-works",children:p.jsx(bt,{})}),p.jsxs("div",{id:"acrylate-how-it-works",children:[p.jsx("p",{children:"Paste an ingredient list or scan a product label with your camera. The checker flags known acrylates and related compounds so you know what to review."}),p.jsx("p",{children:"Built and maintained for a small community. No paid subscriptions needed."}),p.jsx("p",{className:"acrylate-purpose__caution",children:"This is an ingredient lookup, not medical advice. A clear result doesn’t guarantee a product is safe for you."}),p.jsxs("p",{className:"acrylate-purpose__contact",children:["Questions or feedback? ",p.jsx("a",{href:"/get-in-touch",onClick:jp,children:"Email me"}),"."]})]})]})]}),p.jsx(yo,{}),p.jsx("section",{className:"acrylate-color-references","aria-label":"Acrylate Checker color references",children:p.jsx(ir,{label:"Acrylate Checker color inspiration",images:_p,initialIndex:2})}),p.jsx("section",{className:"story-app-visit acrylate-app-visit cinema-full-width",children:p.jsxs("a",{className:"story-app-visit__link",href:"https://acrylate-checker.gabvaldes.com/",target:"_blank",rel:"noreferrer","aria-label":"Visit Acrylate Checker",children:[p.jsxs("span",{className:"story-app-visit__action",children:["Visit app ",p.jsx(Ae,{size:20,"aria-hidden":"true"})]}),p.jsx("span",{className:"story-app-visit__preview",children:p.jsx("img",{src:"/project-preview-assets/acrylate-story-mobile-app.png",alt:"Acrylate Checker mobile app preview",loading:"lazy"})})]})})]})})})}const Pp=`@import url("https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Geist+Mono:wght@100..900&display=swap");
@reference "../../../index.css";



@custom-variant dark (&:is(.dark *));

@theme inline {
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);

  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-card: hsl(var(--card));
  --color-card-foreground: hsl(var(--card-foreground));
  --color-popover: hsl(var(--popover));
  --color-popover-foreground: hsl(var(--popover-foreground));
  --color-primary: hsl(var(--primary));
  --color-primary-foreground: hsl(var(--primary-foreground));
  --color-secondary: hsl(var(--secondary));
  --color-secondary-foreground: hsl(var(--secondary-foreground));
  --color-muted: hsl(var(--muted));
  --color-muted-foreground: hsl(var(--muted-foreground));
  --color-accent: hsl(var(--accent));
  --color-accent-foreground: hsl(var(--accent-foreground));
  --color-destructive: hsl(var(--destructive));
  --color-destructive-foreground: hsl(var(--destructive-foreground));
  --color-border: hsl(var(--border));
  --color-primary-border: hsl(var(--primary-border));
  --color-accent-border: hsl(var(--accent-border));
  --color-card-border: hsl(var(--card-border));
  --color-input: hsl(var(--input));
  --color-ring: hsl(var(--ring));
  --color-chart-1: hsl(var(--chart-1));
  --color-chart-2: hsl(var(--chart-2));
  --color-chart-3: hsl(var(--chart-3));
  --color-chart-4: hsl(var(--chart-4));
  --color-chart-5: hsl(var(--chart-5));
  --color-sidebar: hsl(var(--sidebar));
  --color-sidebar-foreground: hsl(var(--sidebar-foreground));
  --color-sidebar-primary: hsl(var(--sidebar-primary));
  --color-sidebar-primary-foreground: hsl(var(--sidebar-primary-foreground));
  --color-sidebar-accent: hsl(var(--sidebar-accent));
  --color-sidebar-accent-foreground: hsl(var(--sidebar-accent-foreground));
  --color-sidebar-border: hsl(var(--sidebar-border));
  --color-sidebar-ring: hsl(var(--sidebar-ring));

  --color-sidebar-primary-border: var(--sidebar-primary-border);
  --color-sidebar-accent-border: var(--sidebar-accent-border);
  --color-primary-border: var(--primary-border);
  --color-secondary-border: var(--secondary-border);
  --color-muted-border: var(--muted-border);
  --color-accent-border: var(--accent-border);
  --color-destructive-border: var(--destructive-border);
}

/* LIGHT MODE */
:root {
  --button-outline: rgba(0, 0, 0, 0.1);
  --badge-outline: rgba(0, 0, 0, 0.05);

  --opaque-button-border-intensity: -8;

  --elevate-1: rgba(0, 0, 0, 0.03);
  --elevate-2: rgba(0, 0, 0, 0.08);

  /* Art direction: Warm Modern Palette */
  --background: 38 32% 97%;
  --foreground: 45 7% 11%;

  --card: 0 0% 100%;
  --card-foreground: 45 7% 11%;
  --card-border: 37 9% 84%;

  --popover: 0 0% 100%;
  --popover-foreground: 45 7% 11%;
  --popover-border: 37 9% 84%;

  --primary: 0 0% 9%;
  --primary-foreground: 0 0% 97%;

  --secondary: 0 0% 93%;
  --secondary-foreground: 0 0% 9%;

  --muted: 37 15% 93%;
  --muted-foreground: 43 4% 40%;

  --accent: 21 66% 56%;
  --accent-foreground: 0 0% 97%;

  --destructive: 0 70% 52%;
  --destructive-foreground: 0 0% 100%;

  --border: 37 9% 84%;
  --input: 37 9% 80%;
  --ring: 45 7% 11%;

  --chart-1: 221 38% 19%;
  --chart-2: 21 66% 56%;
  --chart-3: 170 45% 38%;
  --chart-4: 262 60% 54%;
  --chart-5: 203 70% 52%;

  --sidebar: 40 20% 99%;
  --sidebar-foreground: 221 38% 19%;
  --sidebar-border: 221 20% 85%;
  --sidebar-primary: 221 38% 19%;
  --sidebar-primary-foreground: 40 20% 97%;
  --sidebar-accent: 40 15% 93%;
  --sidebar-accent-foreground: 221 38% 19%;
  --sidebar-ring: 221 38% 19%;

  --font-sans: "Geist", ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji";
  --font-serif: "Fraunces", ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
  --font-mono: "Geist Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;

  --radius: 1.375rem;

  --shadow-2xs: 0 1px 0 0 hsl(0 0% 0% / 0.02);
  --shadow-xs: 0 1px 0 0 hsl(0 0% 0% / 0.03);
  --shadow-sm: 0 8px 24px rgba(0,0,0,0.04);
  --shadow: 0 12px 40px rgba(0,0,0,0.05);
  --shadow-md: 0 18px 48px rgba(0,0,0,0.08);
  --shadow-lg: 0 34px 80px -36px hsl(222 50% 10% / 0.28), 0 1px 0 0 hsl(0 0% 0% / 0.08);
  --shadow-xl: 0 46px 120px -54px hsl(222 50% 10% / 0.32);
  --shadow-2xl: 0 60px 160px -70px hsl(222 50% 10% / 0.35);

  --tracking-normal: 0em;
  --spacing: 0.25rem;

  --sidebar-primary-border: hsl(var(--sidebar-primary));
  --sidebar-primary-border: hsl(from hsl(var(--sidebar-primary)) h s calc(l + var(--opaque-button-border-intensity)) / alpha);

  --sidebar-accent-border: hsl(var(--sidebar-accent));
  --sidebar-accent-border: hsl(from hsl(var(--sidebar-accent)) h s calc(l + var(--opaque-button-border-intensity)) / alpha);

  --primary-border: hsl(var(--primary));
  --primary-border: hsl(from hsl(var(--primary)) h s calc(l + var(--opaque-button-border-intensity)) / alpha);

  --secondary-border: hsl(var(--secondary));
  --secondary-border: hsl(from hsl(var(--secondary)) h s calc(l + var(--opaque-button-border-intensity)) / alpha);

  --muted-border: hsl(var(--muted));
  --muted-border: hsl(from hsl(var(--muted)) h s calc(l + var(--opaque-button-border-intensity)) / alpha);

  --accent-border: hsl(var(--accent));
  --accent-border: hsl(from hsl(var(--accent)) h s calc(l + var(--opaque-button-border-intensity)) / alpha);

  --destructive-border: hsl(var(--destructive));
  --destructive-border: hsl(from hsl(var(--destructive)) h s calc(l + var(--opaque-button-border-intensity)) / alpha);

  --noise-opacity: 0.045;
}

.dark {
  --button-outline: rgba(255, 255, 255, 0.1);
  --badge-outline: rgba(255, 255, 255, 0.05);

  --opaque-button-border-intensity: 9;

  --elevate-1: rgba(255, 255, 255, 0.04);
  --elevate-2: rgba(255, 255, 255, 0.09);

  --background: 0 0% 10%;
  --foreground: 40 15% 92%;

  --card: 0 0% 13%;
  --card-foreground: 40 15% 92%;
  --card-border: 0 0% 22%;

  --popover: 0 0% 13%;
  --popover-foreground: 40 15% 92%;
  --popover-border: 0 0% 22%;

  --primary: 40 15% 92%;
  --primary-foreground: 0 0% 10%;

  --secondary: 0 0% 18%;
  --secondary-foreground: 40 15% 92%;

  --muted: 0 0% 18%;
  --muted-foreground: 0 0% 58%;

  --accent: 0 0% 22%;
  --accent-foreground: 40 15% 92%;

  --destructive: 0 70% 52%;
  --destructive-foreground: 0 0% 100%;

  --border: 0 0% 22%;
  --input: 0 0% 26%;
  --ring: 221 38% 50%;

  --chart-1: 40 20% 95%;
  --chart-2: 21 66% 56%;
  --chart-3: 170 45% 52%;
  --chart-4: 262 70% 68%;
  --chart-5: 203 80% 64%;

  --sidebar: 221 35% 14%;
  --sidebar-foreground: 40 20% 95%;
  --sidebar-border: 221 30% 25%;
  --sidebar-primary: 40 20% 95%;
  --sidebar-primary-foreground: 221 38% 12%;
  --sidebar-accent: 221 30% 18%;
  --sidebar-accent-foreground: 40 20% 95%;
  --sidebar-ring: 21 66% 56%;

  --noise-opacity: 0.06;
}

@layer base {
  * {
    @apply border-border;
  }
  html {
    text-rendering: geometricPrecision;
  }
  body {
    @apply font-sans antialiased bg-background text-foreground;
  }
}

@layer utilities {
  input[type="search"]::-webkit-search-cancel-button {
    @apply hidden;
  }

  [contenteditable][data-placeholder]:empty::before {
    content: attr(data-placeholder);
    color: hsl(var(--muted-foreground));
    pointer-events: none;
  }

  .toggle-elevate::before,
  .toggle-elevate-2::before {
    content: "";
    pointer-events: none;
    position: absolute;
    inset: 0px;
    border-radius: inherit;
    z-index: -1;
  }

  .toggle-elevate.toggle-elevated::before {
    background-color: var(--elevate-2);
  }

  .border.toggle-elevate::before {
    inset: -1px;
  }

  .hover-elevate:not(.no-default-hover-elevate),
  .active-elevate:not(.no-default-active-elevate),
  .hover-elevate-2:not(.no-default-hover-elevate),
  .active-elevate-2:not(.no-default-active-elevate) {
    position: relative;
    z-index: 0;
  }

  .hover-elevate:not(.no-default-hover-elevate)::after,
  .active-elevate:not(.no-default-active-elevate)::after,
  .hover-elevate-2:not(.no-default-hover-elevate)::after,
  .active-elevate-2:not(.no-default-active-elevate)::after {
    content: "";
    pointer-events: none;
    position: absolute;
    inset: 0px;
    border-radius: inherit;
    z-index: 999;
  }

  .hover-elevate:hover:not(.no-default-hover-elevate)::after,
  .active-elevate:active:not(.no-default-active-elevate)::after {
    background-color: var(--elevate-1);
  }

  .hover-elevate-2:hover:not(.no-default-hover-elevate)::after,
  .active-elevate-2:active:not(.no-default-active-elevate)::after {
    background-color: var(--elevate-2);
  }

  .border.hover-elevate:not(.no-hover-interaction-elevate)::after,
  .border.active-elevate:not(.no-active-interaction-elevate)::after,
  .border.hover-elevate-2:not(.no-hover-interaction-elevate)::after,
  .border.active-elevate-2:not(.no-active-interaction-elevate)::after,
  .border.hover-elevate:not(.no-hover-interaction-elevate)::after {
    inset: -1px;
  }

  .noise::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='.35'/%3E%3C/svg%3E");
    mix-blend-mode: soft-light;
    opacity: var(--noise-opacity);
  }

  .gradient-sheen {
    background: radial-gradient(1000px 500px at 10% 5%, color-mix(in srgb, #FF7623 17%, transparent), transparent 55%),
      radial-gradient(900px 520px at 88% 30%, color-mix(in srgb, #EC3707 18%, transparent), transparent 58%),
      radial-gradient(900px 520px at 50% 95%, color-mix(in srgb, #FF7623 13%, transparent), transparent 60%);
  }

  .dark .gradient-sheen {
    background: radial-gradient(1000px 500px at 10% 5%, color-mix(in srgb, #FF7623 13%, transparent), transparent 55%),
      radial-gradient(900px 520px at 88% 30%, color-mix(in srgb, #EC3707 14%, transparent), transparent 58%),
      radial-gradient(900px 520px at 50% 95%, color-mix(in srgb, #FF7623 10%, transparent), transparent 60%);
  }

  .card-glass {
    background: linear-gradient(
        to bottom,
        hsl(var(--card) / 0.72),
        hsl(var(--card) / 0.92)
      );
    backdrop-filter: blur(10px);
  }

  .focus-ring {
    outline: none;
    box-shadow: 0 0 0 3px hsl(var(--ring) / 0.28);
  }

  @keyframes glow-pulse {
    0%, 100% {
      opacity: 0.35;
      text-shadow: 0 0 6px hsl(var(--foreground) / 0.0);
    }
    50% {
      opacity: 0.75;
      text-shadow: 0 0 14px hsl(var(--foreground) / 0.25), 0 0 32px hsl(var(--foreground) / 0.10);
    }
  }

  .animate-glow-pulse {
    animation: glow-pulse 2.8s ease-in-out infinite;
  }
}
`,Cp=`.project-card {
  border: 1px solid rgba(0, 0, 0, .85);
  box-shadow: 0 2px 4px rgba(21, 23, 21, .11);
}`,Ap=`.story-shell {
  --story-cream: #f5f1e7;
  --story-ink: #10110b;
  --story-navy: #011d3c;
  --story-red: #85110d;
  --story-blue: #030bde;
  --story-orange: #de7304;
  --story-stone: #c8c4b8;
  display: flex;
  align-items: flex-start;
  width: 100%;
  min-height: 100dvh;
  overflow: visible;
  background: var(--story-cream);
  color: var(--story-ink);
  font-family: "Geist", sans-serif;
  transition: background-color .25s ease, color .25s ease;
}
.story-shell *, .story-shell *::before, .story-shell *::after { box-sizing: border-box; }
.read-more-section { padding: 86px 0; text-align: center; }
.read-more-description { padding: 22px 0 72px; }
.read-more-section > summary { display: flex; flex-direction: column; align-items: center; gap: 26px; cursor: pointer; list-style: none; }
.read-more-section > summary::-webkit-details-marker { display: none; }
.read-more-section > summary:focus-visible { outline: 2px solid var(--story-blue); outline-offset: 6px; }
.read-more-title { max-width: 100%; font-size: clamp(42px, 5.4vw, 70px); line-height: .98; font-weight: 500; letter-spacing: -.07em; }
.read-more-action { display: inline-flex; align-items: center; gap: 9px; padding: 9px 15px; border-radius: 999px; background: color-mix(in srgb, var(--story-ink) 7%, transparent); font-family: "Geist Mono", monospace; font-size: 11px; }
.read-more-plus { display: inline-block; font-family: "Geist", sans-serif; font-size: 17px; line-height: .8; transition: transform .2s ease; }
.read-more-section[open] .read-more-plus { transform: rotate(45deg); }
.read-more-copy { max-width: 560px; margin: 26px auto 0; }
.read-more-copy p { margin: 0; font-size: 14px; line-height: 1.6; color: color-mix(in srgb, var(--story-ink) 68%, transparent); }
.read-more-section:not([open]) > .read-more-copy { display: none; }
.story-dark {
  --story-cream: #171a1c;
  --story-ink: #f5f1e7;
  --story-stone: #596067;
  --story-muted: #bcb7a9;
  --story-link-hover: #ffac7d;
  --story-focus: #a9b8ff;
  color-scheme: dark;
}
.story-sidebar {
  position: sticky;
  top: 0;
  display: flex;
  flex: 0 0 230px;
  flex-direction: column;
  align-self: flex-start;
  width: 230px;
  height: 100dvh;
  padding: 0 15px 14px;
  background: var(--story-cream);
  z-index: 5;
}
.story-brand-button { display: block; padding: 0; border: 0; background: transparent; cursor: pointer; }
.story-brand-button img { display: block; width: 100%; height: auto; object-fit: contain; }
.story-desktop-brand { margin: 18px 0 15px; }
.story-side-rule { border-top: 1px solid color-mix(in srgb, var(--story-ink) 15%, transparent); }
.story-project-nav { display: flex; flex-direction: column; gap: 8px; padding-top: 17px; }
.story-nav-label, .story-topline, .section-kicker, .meta-label, .story-card-number,
.story-sidebar-foot small, .hero-index, .hero-edition, .hero-side-note, .phone-caption,
.statement-foot, .section-index, .placeholder-label, .placeholder-note, .gallery-count,
.gallery-corner, .gallery-placeholder-label, .gallery-controls, .photo-placeholder-copy,
.palette-label, .palette-chip code, .tech-disclaimer, .story-footer,
.acrylate-topline, .acrylate-preview > span {
  font-family: "Geist Mono", monospace;
}
.story-nav-label { display: block; padding: 0 2px 3px; color: color-mix(in srgb, var(--story-ink) 57%, transparent); font-size: 10px; letter-spacing: .13em; text-transform: uppercase; }
.story-project-card {
  position: relative;
  display: flex;
  min-height: 82px;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  padding: 11px 12px;
  overflow: hidden;
  border: 1px solid transparent;
  border-radius: 5px;
  cursor: pointer;
  text-align: left;
}
.story-project-card:hover { transform: translateY(-2px); }
.story-project-card:active { transform: scale(.985); }
.story-card-number { font-size: 10px; opacity: .72; }
.story-card-title { font-size: 13px; font-weight: 600; letter-spacing: -.02em; }
.story-project-card > svg { position: absolute; top: 10px; right: 10px; opacity: .7; }
.story-sidebar-foot { display: flex; flex-direction: column; gap: 12px; margin-top: auto; padding-top: 14px; border-top: 1px solid color-mix(in srgb, var(--story-ink) 15%, transparent); }
.story-sidebar-note { font-size: 12px; line-height: 1.5; color: color-mix(in srgb, var(--story-ink) 63%, transparent); }
.story-social-row, .story-mobile-social { display: flex; gap: 7px; }
.story-social-icon { display: flex; width: 36px; height: 36px; align-items: center; justify-content: center; border: 1px solid color-mix(in srgb, var(--story-ink) 15%, transparent); border-radius: 4px; color: color-mix(in srgb, var(--story-ink) 70%, transparent); background: transparent; text-decoration: none; cursor: pointer; transition: background .18s ease, color .18s ease, transform .18s ease; }
.story-social-icon:hover { color: var(--story-ink); background: color-mix(in srgb, var(--story-ink) 7%, transparent); transform: translateY(-1px); }
.story-sidebar-foot small { font-size: 9px; color: color-mix(in srgb, var(--story-ink) 45%, transparent); }
.story-main { flex: 1 1 auto; min-width: 0; overflow: visible; }
.cinema-story, .acrylate-page { --project-gutter: clamp(30px, 5.2vw, 78px); width: 100%; max-width: 1440px; margin: 0 auto; padding-inline: var(--project-gutter); }
.story-intro { container-type: inline-size; padding-block: clamp(48px, 6vw, 81px) 28px; }
.story-topline { display: flex; justify-content: space-between; color: color-mix(in srgb, var(--story-ink) 52%, transparent); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; }
.story-intro h1 { margin: 0; font-size: clamp(28px, 11.5cqi, 124px); line-height: .9; letter-spacing: -.085em; font-weight: 540; }
.story-period { color: var(--story-red); }
.story-deck { max-width: 23ch; margin: 16px 0 0; font-size: clamp(23px, 4.4cqi, 42px); line-height: 1.08; letter-spacing: -.055em; font-weight: 410; }
.story-meta { display: flex; flex-wrap: wrap; align-items: end; gap: 10px 24px; margin-top: 24px; padding-top: 17px; border-top: 1px solid color-mix(in srgb, var(--story-ink) 15%, transparent); font-size: 12px; }
.story-meta > div { display: flex; flex-direction: column; gap: 7px; }
.meta-label { color: color-mix(in srgb, var(--story-ink) 51%, transparent); font-size: 9px; letter-spacing: .1em; text-transform: uppercase; }
.story-live-link { display: inline-flex; align-items: center; gap: 8px; padding-bottom: 2px; color: var(--story-ink); text-decoration: none; border-bottom: 1px solid currentColor; transition: color .2s ease; }
.story-live-link:hover { color: var(--story-link-hover, var(--story-red)); }
.story-hero-media { position: relative; min-height: min(710px, 66vw); display: grid; grid-template-columns: 1.45fr .7fr; overflow: hidden; background: var(--story-navy); color: var(--story-cream); }
.hero-colorfield { position: relative; min-height: 570px; display: flex; align-items: center; justify-content: center; overflow: hidden; background: #091C3C; }
.hero-index { position: absolute; top: 25px; left: 27px; z-index: 2; font-size: 9px; letter-spacing: .1em; text-transform: uppercase; color: rgba(245,241,231,.68); }
.cinema-wordmark { position: relative; z-index: 2; width: min(73%, 510px); height: auto; }
.hero-edition { position: absolute; bottom: 25px; left: 27px; font-size: 9px; letter-spacing: .14em; color: rgba(245,241,231,.68); }
.phone-stage { position: relative; display: flex; align-items: center; justify-content: center; min-width: 0; padding: 34px 22px 54px; background: #d9d5c9; color: var(--story-ink); }
.phone-frame { position: relative; width: min(74%, 278px); padding: 9px; border: 1px solid rgba(16,17,11,.35); border-radius: 34px; background: #10110b; box-shadow: 0 25px 60px rgba(0,0,0,.24); transform: rotate(2deg); transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.phone-stage:hover .phone-frame { transform: rotate(0deg) translateY(-4px); }
.phone-frame img { display: block; width: 100%; height: auto; border-radius: 25px; }
.phone-speaker { position: absolute; z-index: 2; top: 12px; left: 50%; width: 27%; height: 10px; border-radius: 8px; background: #10110b; transform: translateX(-50%); }
.phone-caption { position: absolute; bottom: 20px; left: 20px; color: #4c4b45; font-size: 9px; letter-spacing: .04em; }
.hero-side-note { position: absolute; right: 14px; top: 20px; z-index: 2; font-size: 8px; line-height: 1.6; writing-mode: vertical-rl; color: rgba(245,241,231,.62); letter-spacing: .08em; }
.story-statement { padding: 138px 4vw 24px; text-align: center; }
.section-kicker { display: block; color: var(--story-red); font-size: 10px; letter-spacing: .12em; text-transform: uppercase; }
.story-statement > h2 { max-width: 1000px; margin: 0 auto 17px; font-size: clamp(32px, 5vw, 70px); font-weight: 450; line-height: 1.04; letter-spacing: -.065em; }
.story-statement > p { max-width: 720px; margin: 0 auto; color: color-mix(in srgb, var(--story-ink) 72%, transparent); font-size: clamp(16px, 1.55vw, 20px); font-weight: 400; line-height: 1.5; letter-spacing: -.025em; }
.statement-foot { display: flex; align-items: center; justify-content: center; gap: 18px; color: color-mix(in srgb, var(--story-ink) 53%, transparent); font-size: 9px; letter-spacing: .025em; }
.tech-section { display: grid; grid-template-columns: 1fr 2.15fr; gap: 35px; padding: 50px 0 112px; border-top: 1px solid color-mix(in srgb, var(--story-ink) 20%, transparent); }
.section-index { display: flex; gap: 18px; color: color-mix(in srgb, var(--story-ink) 57%, transparent); font-size: 10px; text-transform: uppercase; }
.section-index span:first-child { color: var(--story-red); }
.gallery-heading h2, .moodboard-intro h2, .tech-content h2 { margin: 0; font-size: clamp(36px, 5vw, 67px); line-height: .98; font-weight: 470; letter-spacing: -.07em; }
.copy-placeholder { border-left: 2px solid var(--story-orange); padding: 4px 0 4px 20px; }
.placeholder-label { color: var(--story-orange); font-size: 9px; letter-spacing: .08em; }
.copy-placeholder p { max-width: 310px; margin: 18px 0 20px; font-size: 15px; line-height: 1.6; }
.placeholder-note { color: color-mix(in srgb, var(--story-ink) 49%, transparent); font-size: 9px; }
.gallery-section { padding: 66px 0 120px; border-top: 1px solid color-mix(in srgb, var(--story-ink) 20%, transparent); }
.gallery-heading { display: flex; justify-content: space-between; align-items: end; margin-bottom: 27px; }
.gallery-heading .section-kicker { margin-bottom: 14px; }
.gallery-count { font-size: 12px; }
.gallery-count i { margin: 0 7px; color: color-mix(in srgb, var(--story-ink) 42%, transparent); font-style: normal; }
.gallery-frame { padding: 10px; background: #d9d5c9; }
.gallery-placeholder { min-height: 470px; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; background: #e7e1d4; }
.gallery-placeholder-2 { background: #e3ddd0; }
.gallery-placeholder-3 { background: #dcd7ca; }
.gallery-placeholder::before, .gallery-placeholder::after { content: ""; position: absolute; width: 45vw; aspect-ratio: 1; border: 1px solid rgba(1,29,60,.16); border-radius: 50%; transform: scaleY(.32) rotate(-22deg); }
.gallery-placeholder::after { width: 32vw; border-color: rgba(133,17,13,.23); transform: scaleY(.32) rotate(31deg); }
.gallery-corner, .gallery-placeholder-label { position: absolute; color: rgba(16,17,11,.55); font-size: 8px; letter-spacing: .12em; }
.gallery-corner { top: 19px; left: 20px; }
.gallery-placeholder-label { bottom: 20px; right: 20px; }
.placeholder-window { position: relative; z-index: 1; width: min(55%, 570px); min-width: 280px; padding: 19px 24px 30px; border: 1px solid rgba(16,17,11,.3); background: rgba(245,241,231,.86); box-shadow: 0 25px 70px rgba(16,17,11,.12); transform: rotate(-2deg); }
.window-dot { display: inline-block; width: 6px; height: 6px; margin-right: 5px; border-radius: 50%; background: var(--story-red); opacity: .55; }
.window-dot:nth-child(2) { background: var(--story-orange); }
.window-dot:nth-child(3) { background: var(--story-blue); }
.window-content { display: flex; min-height: 230px; flex-direction: column; align-items: center; justify-content: center; gap: 12px; }
.window-wordmark { margin-bottom: 10px; font-family: Georgia, serif; font-size: clamp(18px, 3vw, 28px); letter-spacing: .18em; }
.window-skeleton { display: block; height: 6px; background: #c8c4b8; }
.window-skeleton.wide { width: 72%; }
.window-skeleton.short { width: 43%; }
.window-pills { display: flex; gap: 8px; margin-top: 16px; }
.window-pills span { width: 58px; height: 27px; border: 1px solid #c8c4b8; border-radius: 20px; }
.gallery-controls { display: flex; align-items: center; justify-content: space-between; padding-top: 15px; color: color-mix(in srgb, var(--story-ink) 55%, transparent); font-size: 9px; }
.gallery-controls > div { display: flex; gap: 8px; }
.gallery-controls button { display: grid; width: 42px; height: 42px; place-items: center; border: 1px solid color-mix(in srgb, var(--story-ink) 30%, transparent); border-radius: 50%; background: transparent; color: var(--story-ink); cursor: pointer; transition: color .18s ease, background .18s ease, transform .18s ease; }
.gallery-controls button:hover { transform: translateY(-2px); color: var(--story-cream); background: var(--story-ink); }
.community-statement { position: relative; margin: 0 -5.15vw; padding: 112px 8vw 105px; background: var(--story-red); color: #f5f1e7; overflow: hidden; }
.community-statement::after { content: "CC"; position: absolute; right: -13px; bottom: -135px; color: rgba(245,241,231,.06); font-size: 390px; font-weight: 700; letter-spacing: -.12em; line-height: 1; }
.community-statement .section-kicker { color: #f5dc3b; }
.community-statement > p { position: relative; z-index: 1; max-width: 900px; margin: 24px 0 32px; font-size: clamp(38px, 6.6vw, 91px); font-weight: 450; line-height: .98; letter-spacing: -.075em; }
.community-rule { display: block; width: 74px; border-top: 1px solid rgba(245,241,231,.55); }
.community-small { position: relative; z-index: 1; display: block; margin-top: 19px; color: rgba(245,241,231,.72); font-size: 12px; }
.moodboard-section { padding: 115px 0 110px; }
.moodboard-intro { display: grid; grid-template-columns: 1fr 1.25fr 1fr; gap: 25px; align-items: start; margin-bottom: 42px; }
.moodboard-intro h2 { font-size: clamp(38px, 5.1vw, 68px); }
.moodboard-intro > p { margin: 4px 0 0; max-width: 295px; font-size: 13px; line-height: 1.65; color: color-mix(in srgb, var(--story-ink) 65%, transparent); }
.moodboard-photos { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px; align-items: stretch; }
.photo-placeholder-copy { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 7px; color: rgba(16,17,11,.64); text-align: center; }
.photo-placeholder-copy b { font-size: 10px; letter-spacing: .13em; }
.photo-placeholder-copy small { font-size: 9px; }
.photo-label { position: absolute; z-index: 2; top: 13px; left: 14px; color: rgba(16,17,11,.55); font-size: 8px; letter-spacing: .1em; }
.palette-index { margin-top: 34px; padding-top: 17px; border-top: 1px solid color-mix(in srgb, var(--story-ink) 19%, transparent); }
.palette-label { display: block; margin-bottom: 16px; color: color-mix(in srgb, var(--story-ink) 54%, transparent); font-size: 9px; }
.palette-list { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px 12px; }
.palette-chip { display: grid; grid-template-columns: 17px 1fr; align-items: center; gap: 2px 7px; min-width: 0; font-size: 9px; }
.palette-chip i { grid-row: span 2; width: 17px; height: 17px; border: 1px solid rgba(16,17,11,.15); border-radius: 50%; }
.palette-chip code { grid-column: 2; color: color-mix(in srgb, var(--story-ink) 50%, transparent); font-size: 8px; }
.tech-section { padding: 54px 0 110px; }
.tech-content { display: grid; grid-template-columns: 1fr 1fr; gap: 17px 32px; align-items: start; }
.tech-content h2 { grid-row: span 2; }
.tech-content > p { margin: 4px 0 0; font-size: 13px; line-height: 1.5; }
.tech-logos { display: flex; flex-wrap: wrap; gap: 28px; align-items: center; margin-top: 10px; }
.tech-logos a { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; color: var(--story-ink); text-decoration: none; }
.tech-logos img { width: 160px; max-height: 75px; object-fit: contain; object-position: left center; }
.tech-logos a:nth-child(2) img { width: 53px; height: 70px; object-position: left; }
.tech-logos a > span { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; }
.tech-logos a:hover > span { text-decoration: underline; text-underline-offset: 4px; }
.tech-content .tech-disclaimer { grid-column: 2; margin: -4px 0 0; color: color-mix(in srgb, var(--story-ink) 52%, transparent); font-size: 9px; }
.story-footer { display: flex; justify-content: space-between; padding: 20px 0 30px; border-top: 1px solid color-mix(in srgb, var(--story-ink) 20%, transparent); color: color-mix(in srgb, var(--story-ink) 55%, transparent); font-size: 9px; }
.story-footer a { display: inline-flex; align-items: center; gap: 6px; color: var(--story-ink); text-decoration: none; }
.story-footer a:hover { color: var(--story-red); }
.story-mobile-head, .story-mobile-dock { display: none; }
.acrylate-page { min-height: 100dvh; padding-bottom: 80px; }
.acrylate-topline { display: flex; justify-content: space-between; color: color-mix(in srgb, var(--story-ink) 53%, transparent); font-size: 10px; text-transform: uppercase; }
.acrylate-content { display: grid; grid-template-columns: .65fr 1.35fr; gap: 6vw; padding-top: 30px; border-top: 1px solid color-mix(in srgb, var(--story-ink) 20%, transparent); }
.acrylate-copy p { max-width: 260px; font-size: 14px; line-height: 1.55; }
.acrylate-copy ul { padding-left: 18px; font-size: 13px; line-height: 1.9; }
.acrylate-copy a { display: inline-flex; gap: 7px; align-items: center; margin-top: 15px; color: #fc5100; }
.acrylate-preview { min-height: 420px; display: flex; flex-direction: column; justify-content: space-between; padding: 18px; background: linear-gradient(140deg,#fff7f4,#ffe5d6); color: #10110b; text-decoration: none; }
.acrylate-preview > span { font-size: 9px; letter-spacing: .12em; }
.acrylate-preview > div { display: flex; justify-content: space-between; align-items: end; }
.acrylate-preview strong { font-size: clamp(22px, 3vw, 40px); letter-spacing: -.05em; }
.acrylate-preview small { display: inline-flex; align-items: center; gap: 5px; }
.story-mobile-head { display: none; }
@media (max-width: 900px) {
  .story-sidebar { flex-basis: 190px; width: 190px; padding-inline: 12px; }
  .community-statement { margin-inline: -4vw; }
  .story-hero-media { min-height: 590px; grid-template-columns: 1.1fr .8fr; }
  .hero-colorfield { min-height: 470px; }
  .phone-frame { width: 85%; }
  .moodboard-intro { grid-template-columns: .8fr 1fr 1fr; }
  .palette-list { grid-template-columns: repeat(4, 1fr); }
}
@media (max-width: 680px) {
  .story-shell { display: flex; flex-direction: column; }
  .story-sidebar { display: none; }
  .story-mobile-head { position: relative; display: flex; width: 100%; align-items: center; justify-content: space-between; padding: 12px 17px; border-bottom: 1px solid color-mix(in srgb, var(--story-ink) 15%, transparent); background: var(--story-cream); }
  .story-mobile-head .story-brand-button { width: 136px; }
  .story-mobile-caption { font-family: "Geist Mono", monospace; font-size: 9px; letter-spacing: .06em; text-transform: uppercase; color: color-mix(in srgb, var(--story-ink) 55%, transparent); }
  .story-main { width: 100%; }
  .cinema-story, .acrylate-page { --project-gutter: 19px; }
  .story-intro { padding-block: 46px 24px; }
  .story-topline { font-size: 8px; }
  .story-meta { gap: 10px 14px; }
  .story-meta > div { gap: 5px; }
  .story-live-link { grid-column: 1 / -1; justify-self: start; margin-top: 4px; font-size: 11px; }
  .story-hero-media { display: flex; min-height: 0; flex-direction: column; margin: 0 -19px; }
  .hero-colorfield { min-height: 310px; }
  .hero-index { top: 17px; left: 17px; font-size: 8px; }
  .cinema-wordmark { width: 77%; }
  .hero-orbit-one { width: 78vw; left: -3%; top: 28%; }
  .hero-orbit-two { width: 67vw; left: 30%; top: 35%; }
  .hero-edition { bottom: 17px; left: 17px; font-size: 8px; }
  .phone-stage { min-height: 495px; padding: 27px 20px 52px; }
  .phone-frame { width: min(61%, 244px); padding: 7px; border-radius: 29px; }
  .phone-frame img { border-radius: 22px; }
  .phone-speaker { top: 9px; }
  .phone-caption { bottom: 17px; left: 17px; font-size: 8px; }
  .hero-side-note { top: 17px; right: 13px; }
  .story-statement { padding: 86px 0 20px; }
  .story-statement > h2 { margin-bottom: 15px; font-size: clamp(33px, 9vw, 47px); }
  .story-statement > p { font-size: 16px; line-height: 1.45; }
  .statement-foot { gap: 10px; font-size: 8px; line-height: 1.5; }
  .read-more-section { padding: 64px 0 72px; }
  .read-more-description { padding: 20px 0 48px; }
  .tech-section { grid-template-columns: 1fr; gap: 28px; padding: 32px 0 78px; }
  .section-index { font-size: 9px; }
  .read-more-title { font-size: clamp(38px, 10vw, 52px); }
  .gallery-heading h2, .moodboard-intro h2, .tech-content h2 { font-size: clamp(39px, 11vw, 56px); }
  .gallery-section { padding: 55px 0 80px; }
  .gallery-heading { align-items: end; gap: 10px; }
  .gallery-placeholder { min-height: 340px; }
  .placeholder-window { width: 80%; min-width: 0; padding: 14px; }
  .window-content { min-height: 190px; }
  .window-wordmark { font-size: 18px; }
  .gallery-placeholder::before { width: 90vw; }
  .gallery-placeholder::after { width: 62vw; }
  .gallery-controls { font-size: 8px; }
  .gallery-controls button { width: 38px; height: 38px; }
  .community-statement { margin: 0 -19px; padding: 79px 24px 76px; }
  .community-statement > p { font-size: clamp(43px, 12vw, 62px); }
  .community-statement::after { right: -23px; bottom: -70px; font-size: 230px; }
  .community-small { max-width: 240px; font-size: 11px; line-height: 1.5; }
  .moodboard-section { padding: 79px 0 75px; }
  .moodboard-intro { grid-template-columns: 1fr; gap: 17px; margin-bottom: 27px; }
  .moodboard-intro > p { max-width: 360px; margin-top: 0; font-size: 12px; }
  .moodboard-photos { grid-template-columns: 1fr; gap: 10px; }
  .palette-list { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 11px; }
  .palette-chip { font-size: 8px; }
  .tech-section { padding: 34px 0 75px; }
  .tech-content { grid-template-columns: 1fr; gap: 18px; }
  .tech-content h2 { grid-row: auto; }
  .tech-content .tech-disclaimer { grid-column: auto; margin-top: -7px; }
  .tech-logos { gap: 24px; }
  .tech-logos img { width: 138px; }
  .tech-logos a:nth-child(2) img { width: 45px; }
  .story-footer { font-size: 8px; }
  .story-mobile-dock { position: relative; display: flex; width: 100%; flex-direction: column; gap: 9px; padding: 12px 15px 15px; border-top: 1px solid color-mix(in srgb, var(--story-ink) 15%, transparent); background: var(--story-cream); }
  .story-mobile-dock .story-nav-label { padding: 0; }
  .story-mobile-projects { display: flex; gap: 7px; }
  .story-mobile-projects .story-project-card { min-height: 51px; flex: 1; padding: 6px 8px; border-radius: 4px; }
  .story-mobile-projects .story-card-number { font-size: 8px; }
  .story-mobile-projects .story-card-title { font-size: 10px; }
  .story-mobile-projects .story-project-card > svg { width: 12px; top: 7px; right: 7px; }
  .story-mobile-social { gap: 7px; }
  .story-mobile-social .story-social-icon { width: auto; height: 35px; flex: 1; }
  .acrylate-page { min-height: calc(100dvh - 120px); padding-bottom: 55px; }
  .acrylate-content { grid-template-columns: 1fr; gap: 30px; }
  .acrylate-preview { min-height: 330px; }
}
@media (prefers-reduced-motion: reduce) {
  .story-shell *, .story-shell *::before, .story-shell *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; animation-duration: .01ms !important; }
}

.cinema-light-study {
  position: relative;
  isolation: isolate;
  width: min(100%, 420px);
  aspect-ratio: 1;
  margin: 0 auto 44px;
  overflow: hidden;
  background: #090a07;
}
.cinema-light-study::before,
.cinema-light-study::after {
  position: absolute;
  inset: 0;
  content: "";
  pointer-events: none;
}
.cinema-light-study::before {
  inset: -25%;
  background:
    linear-gradient(123deg, transparent 25%, rgba(3, 11, 222, .13) 35%, rgba(236, 10, 16, .12) 43%, rgba(245, 220, 59, .18) 49%, transparent 69%),
    radial-gradient(ellipse 48% 38% at 25% 37%, rgba(3, 8, 186, .66), transparent 80%),
    radial-gradient(ellipse 36% 43% at 53% 58%, rgba(244, 36, 10, .56), transparent 78%),
    radial-gradient(ellipse 38% 46% at 76% 34%, rgba(245, 220, 59, .43), transparent 76%),
    radial-gradient(ellipse 46% 37% at 68% 73%, rgba(222, 115, 4, .50), transparent 78%);
  filter: blur(32px) saturate(.9);
  transform: translate3d(-12%, -6%, 0) rotate(-4deg) scale(1.3);
  opacity: .88;
  will-change: transform;
  animation: cinema-light-drift 18s cubic-bezier(.45, 0, .55, 1) -6s infinite alternate;
}
.cinema-light-study::after {
  background: radial-gradient(ellipse at center, transparent 40%, rgba(5, 6, 4, .37) 100%);
}
@keyframes cinema-light-drift {
  0% {
    transform: translate3d(-12%, -6%, 0) rotate(-4deg) scale(1.3);
    opacity: .85;
  }
  50% {
    transform: translate3d(1%, 8%, 0) rotate(1deg) scale(1.38);
    opacity: 1;
  }
  100% {
    transform: translate3d(12%, 6%, 0) rotate(4deg) scale(1.3);
    opacity: .9;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cinema-light-study::before { animation: none; will-change: auto; }
}

/* Cinema Club story refinement — keep the portfolio shell quiet and precise. */
.story-shell:has(.cinema-story) .story-sidebar {
  flex-basis: 212px;
  width: 212px;
  padding: 0 16px 18px;
}

.story-shell:has(.cinema-story) .story-desktop-brand {
  margin: 19px 0 17px;
}

.story-shell:has(.cinema-story) .story-project-nav {
  gap: 6px;
  padding-top: 15px;
}

.story-shell:has(.cinema-story) .story-project-card {
  min-height: 70px;
  padding: 10px 11px;
  border-radius: 2px;
}

.story-shell:has(.cinema-story) .story-social-icon {
  border-radius: 2px;
}

.story-shell:has(.cinema-story) .story-hero-media {
  min-height: 0;
  aspect-ratio: 1.72 / 1;
  grid-template-columns: 1.4fr .82fr;
}

.story-shell:has(.cinema-story) .hero-colorfield {
  min-height: 0;
  background: #091c3c;
}

.story-shell:has(.cinema-story) .cinema-wordmark {
  width: min(69%, 500px);
}

.story-shell:has(.cinema-story) .phone-stage {
  padding: 30px 24px 44px;
  background: #cbc4b8;
}

.story-shell:has(.cinema-story) .phone-frame {
  width: min(76%, 272px);
  padding: 8px;
  border-radius: 26px;
  box-shadow: 0 15px 34px rgba(16, 17, 11, .16);
  transform: none;
}

.story-shell:has(.cinema-story) .phone-frame img {
  border-radius: 18px;
}

.story-shell:has(.cinema-story) .phone-stage:hover .phone-frame {
  transform: translateY(-3px);
}

.story-shell:has(.cinema-story) .phone-speaker {
  top: 11px;
  width: 25%;
  height: 8px;
}

.story-shell:has(.cinema-story) .story-statement {
  --story-ink: #10110b;
  margin-block: 24px;
  background: #CBC4B8;
  color: var(--story-ink);
  text-align: center;
}

.story-shell:has(.cinema-story) .story-statement > h2 {
  font-weight: 450;
}

.story-shell:has(.cinema-story) .read-more-section {
  padding: 30px 0 52px;
  text-align: left;
  border-top: 1px solid color-mix(in srgb, var(--story-ink) 17%, transparent);
}

.story-shell:has(.cinema-story) .read-more-description {
  padding: 0;
  border-top: 0;
}

.story-shell:has(.cinema-story) .story-statement .read-more-copy {
  max-width: 820px;
  margin-inline: auto;
}

.story-shell:has(.cinema-story) .read-more-section > summary {
  flex-direction: row;
  justify-content: space-between;
  gap: 20px;
}

.story-shell:has(.cinema-story) .read-more-action {
  gap: 11px;
  padding: 0;
  border-radius: 0;
  background: none;
  font-size: 10px;
  letter-spacing: .01em;
}

.story-shell:has(.cinema-story) .read-more-plus {
  display: grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border: 1px solid color-mix(in srgb, var(--story-ink) 25%, transparent);
  border-radius: 50%;
  font-size: 15px;
}

.story-shell:has(.cinema-story) .read-more-copy {
  max-width: none;
  margin: 20px 0 0;
}

.story-shell:has(.cinema-story) .example-app-screenshots {
  padding: 0 0 clamp(54px, 8vw, 92px);
}

.story-shell:has(.cinema-story) .tech-section {
  padding: 0 0 64px !important;
}

.story-shell:has(.cinema-story) .tech-logo-square {
  max-width: 440px;
}

.story-shell:has(.cinema-story) .community-statement {
  margin-block: 0;
  background: var(--story-red);
}

.story-shell :is(.cinema-story, .acrylate-page) .cinema-full-width {
  margin-inline: calc(-1 * var(--project-gutter));
}

.story-shell:has(.cinema-story) :is(.story-statement, .community-statement) {
  padding: clamp(64px, 9vw, 112px) clamp(30px, 8vw, 120px);
}

.story-shell:has(.cinema-story) .community-statement::after {
  display: none;
}

.story-shell:has(.cinema-story) :is(.story-statement > h2, .community-statement > p) {
  max-width: 820px;
  margin: 0 auto 27px;
  text-align: center;
  font-size: clamp(34px, 5.2vw, 68px);
  line-height: 1.03;
  letter-spacing: -.06em;
}

.story-shell:has(.cinema-story) .community-rule {
  width: 48px;
}

.story-shell:has(.cinema-story) .moodboard-section {
  padding: clamp(78px, 10vw, 122px) 0 88px;
}

.story-shell:has(.cinema-story) .moodboard-intro {
  display: block;
  margin-bottom: 31px;
}

.story-shell:has(.cinema-story) .moodboard-intro h2 {
  font-size: clamp(38px, 5vw, 64px);
}

.story-shell:has(.cinema-story) .cinema-light-study {
  width: min(100%, 360px);
  margin-bottom: clamp(38px, 6vw, 68px);
}

.story-shell:has(.cinema-story) .moodboard-photos {
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: start;
  gap: clamp(14px, 2vw, 24px);
  margin-left: 0;
  width: 100%;
}

.story-shell:has(.cinema-story) .moodboard-photos > .inspiration-palette {
  grid-column: 1 / -1;
  margin: 0;
  width: 60%;
}

.story-shell:has(.cinema-story) .story-footer {
  padding: 18px 0 28px;
}

@media (max-width: 900px) {
  .story-shell:has(.cinema-story) .story-sidebar {
    flex-basis: 184px;
    width: 184px;
  }

  .story-shell:has(.cinema-story) .story-hero-media {
    min-height: 0;
  }
}

@media (max-width: 680px) {
  .story-shell:has(.cinema-story) .story-mobile-head {
    padding: 12px 18px;
  }

  .story-shell:has(.cinema-story) .story-hero-media {
    aspect-ratio: auto;
    margin: 0 -19px;
  }

  .story-shell:has(.cinema-story) .hero-colorfield {
    min-height: 280px;
  }

  .story-shell:has(.cinema-story) .phone-stage {
    min-height: 440px;
  }

  .story-shell:has(.cinema-story) .phone-frame {
    width: min(64%, 235px);
  }

  .story-shell:has(.cinema-story) .read-more-section {
    padding: 24px 0 38px;
  }

  .story-shell:has(.cinema-story) .example-app-screenshots {
    padding-bottom: 52px;
  }

  .story-shell:has(.cinema-story) .tech-logo-square {
    width: min(100%, 360px) !important;
  }

  .story-shell:has(.cinema-story) :is(.story-statement, .community-statement) {
    padding: 62px 24px;
  }

  .story-shell:has(.cinema-story) :is(.story-statement > h2, .community-statement > p) {
    font-size: clamp(38px, 10vw, 55px);
  }

  .story-shell:has(.cinema-story) .moodboard-section {
    padding: 72px 0 61px;
  }

  .story-shell:has(.cinema-story) .cinema-light-study {
    width: min(100%, 310px);
    margin: 0 auto 38px;
  }

  .story-shell:has(.cinema-story) .moodboard-photos {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
    margin-left: 0;
    width: 100%;
  }

  .story-shell:has(.cinema-story) .moodboard-photos > .inspiration-palette {
    grid-column: 1 / -1;
    margin: 0;
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .story-shell:has(.cinema-story) .phone-frame,
  .story-shell:has(.cinema-story) .story-project-card,
  .story-shell:has(.cinema-story) .story-social-icon {
    transition: none;
  }
}
`,Mp=`.app-screenshot-pair {
  width: 100%;
  max-width: none;
  margin: 0 auto;
}

.app-screenshot-pair__slides {
  position: relative;
  width: 100%;
  height: clamp(300px, 35vw, 350px);
  overflow: hidden;
  background: #000;
}

.app-screenshot-pair__slide {
  position: absolute;
  inset: 0;
}

.app-screenshot-pair__slide[hidden] {
  display: none;
}

.movie-panel {
  display: flex;
  width: 100%;
  height: 100%;
  flex-direction: column;
  padding: clamp(17px, 2.8vw, 27px);
  background: #000;
  color: #f5f1e7;
}

.movie-panel__heading {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 22px;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -.02em;
}

.movie-panel[data-vote-mode="up"] .movie-panel__heading {
  color: #43c77b;
}

.movie-panel[data-vote-mode="down"] .movie-panel__heading {
  color: #f05a5d;
}

.movie-panel__description {
  margin: 6px 0 13px;
  color: #c6c3bd;
  font-size: 16px;
  line-height: 1.4;
}

.movie-panel__list {
  display: flex;
  min-height: 0;
  flex: 1;
  flex-direction: column;
  gap: 7px;
}

.movie-panel__row {
  display: flex;
  min-height: 0;
  flex: 1;
  align-items: center;
  gap: 11px;
  padding: 5px 9px;
  border: 1px solid #292929;
  background: #080808;
}

.movie-panel[data-vote-mode="up"] .movie-panel__row {
  border-color: #23432f;
}

.movie-panel[data-vote-mode="down"] .movie-panel__row {
  border-color: #4d2929;
}

.movie-panel__poster {
  display: block;
  width: 60px;
  height: 88px;
  flex: 0 0 60px;
  border: 1px solid #353535;
  object-fit: cover;
  object-position: center;
}

.movie-panel__title {
  min-width: 0;
  flex: 1;
  color: #f0efec;
  font-size: 20px;
  line-height: 1.4;
}

.movie-panel__score {
  flex: 0 0 auto;
  min-width: 44px;
  padding: 6px 8px;
  border-radius: 4px;
  color: #fff;
  font-family: "Geist Mono", monospace;
  font-size: 16px;
  line-height: 1.2;
  text-align: center;
}

.movie-panel[data-vote-mode="up"] .movie-panel__score {
  background: #24854a;
}

.movie-panel[data-vote-mode="down"] .movie-panel__score {
  background: #b62930;
}

.app-screenshot-pair__controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2px;
  margin-top: 12px;
}

.app-screenshot-pair__controls button {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--story-ink);
  cursor: pointer;
}

.app-screenshot-pair__controls button:focus-visible {
  outline: 2px solid var(--story-ink);
  outline-offset: 2px;
}

.app-screenshot-pair__dot span {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
  opacity: .3;
}

.app-screenshot-pair__dot[aria-pressed="true"] span {
  opacity: 1;
}

.app-screenshot-pair__playback {
  margin-left: 4px;
  border: 1px solid color-mix(in srgb, var(--story-ink) 24%, transparent) !important;
}

.story-shell:has(.cinema-story) .read-more-description > summary {
  justify-content: center;
  text-align: center;
}

.movie-night-guide {
  width: min(100%, 820px);
}

.movie-night-guide__steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.movie-night-guide__steps > li {
  display: flex;
  flex-direction: column;
  min-height: 190px;
  padding: 16px;
  border: 1px solid rgb(16 17 11 / .24);
  background: rgb(245 241 231 / .34);
}

.movie-night-guide__number {
  display: block;
  margin-bottom: 8px;
  font: 11px "Geist Mono", monospace;
  color: #85110d;
}

.movie-night-guide__steps h4 {
  margin: 0 0 7px;
  font-size: 17px;
  font-weight: 550;
  letter-spacing: -.045em;
}

.movie-night-guide__steps p {
  margin: 0;
  color: #27251f;
  font-size: 13px;
  line-height: 1.45;
}

@media (max-width: 760px) {
  .movie-night-guide__steps { grid-template-columns: minmax(0, 1fr); }
  .movie-night-guide__steps > li { aspect-ratio: auto; padding: 18px; }
}

.story-home-screen {
  display: grid;
  width: 100%;
  min-height: 100dvh;
  place-items: center;
  background: var(--story-cream);
  color: var(--story-ink);
}

.story-home-screen__message {
  padding: 32px;
  text-align: center;
}

.story-home-screen__message h1 {
  margin: 0;
  font-family: "Geist Mono", monospace;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -.04em;
}

.story-home-screen__message p {
  margin: 12px 0 0;
  font-family: "Geist Mono", monospace;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: .16em;
}

.acrylate-purpose {
  margin: clamp(24px, 3vw, 36px) 0 0;
  padding: clamp(24px, 4vw, 48px) clamp(18px, 4vw, 44px);
  background: #F9BF5B;
  color: #1d392d;
  text-align: center;
}

.acrylate-purpose h2 {
  max-width: 23ch;
  margin: 0 auto 18px;
  font-size: clamp(26px, 3.3vw, 42px);
  font-weight: 500;
  line-height: 1.03;
  letter-spacing: -.055em;
  text-wrap: balance;
}

.story-shell:has(.acrylate-page) .acrylate-how-read-more {
  margin: 30px 0 8px;
  border-top: 1px solid color-mix(in srgb, var(--story-ink) 18%, transparent);
  border-bottom: 1px solid color-mix(in srgb, var(--story-ink) 18%, transparent);
}

.acrylate-purpose p {
  max-width: 62ch;
  margin: 0 auto;
  font-size: clamp(14px, 1.35vw, 17px);
  line-height: 1.6;
}

.acrylate-purpose p + p { margin-top: 10px; }
.acrylate-purpose p.acrylate-purpose__caution { max-width: none; font-size: 14px; }
.acrylate-how-read-more > div { padding-top: 18px; }
.acrylate-purpose p.acrylate-purpose__contact { font-size: 14px; }
.acrylate-purpose__contact a { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
.acrylate-purpose a:focus-visible { outline: 2px solid #1d392d; outline-offset: 4px; }

.acrylate-how-read-more > summary::-webkit-details-marker {
  display: none;
}

.acrylate-how-read-more > summary:focus-visible {
  outline: 2px solid var(--acrylate-orange);
  outline-offset: 4px;
}

.acrylate-how-read-more__plus {
  display: grid;
  width: 26px;
  height: 26px;
  flex: 0 0 26px;
  place-items: center;
  border: 1px solid color-mix(in srgb, var(--story-ink) 35%, transparent);
  border-radius: 50%;
  font: 16px/1 "Geist", sans-serif;
  transition: transform .2s ease;
}

.acrylate-how-read-more[open] .acrylate-how-read-more__plus {
  transform: rotate(45deg);
}

.acrylate-purpose__action {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  gap: 9px;
  margin-block: 24px 14px;
  padding: 10px 18px;
  background: #1d392d;
  color: #f5f1e7;
  border-radius: 5px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.acrylate-purpose__action:hover { background: #2d4c3d; }

@media (max-width: 680px) {
  .story-shell:has(.acrylate-page) .acrylate-how-read-more {
    margin-top: 24px;
  }

}

@media (min-width: 681px) {
  .story-shell:has(.cinema-story) .story-hero-media {
    grid-template-columns: minmax(285px, .82fr) minmax(0, 1.45fr);
  }

  .story-shell:has(.cinema-story) .story-hero-media > .phone-stage {
    grid-column: 1;
    grid-row: 1;
  }

  .story-shell:has(.cinema-story) .story-hero-media > .hero-colorfield {
    grid-column: 2;
    grid-row: 1;
  }
}

.story-shell:has(.cinema-story) .preview-tech-section {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  align-items: stretch;
  gap: 24px;
  width: 100%;
  padding: 24px 0 !important;
  border: 0;
}

.preview-tech-section .tech-logo-square {
  display: grid;
  width: 100% !important;
  max-width: none !important;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: clamp(16px, 3vw, 28px);
  padding: clamp(20px, 3vw, 34px);
  background: #10110b;
}

.story-shell:has(.cinema-story) .preview-tech-section .cinema-light-study {
  display: block;
  width: 100%;
  margin: 0;
  background: #050504;
}

.preview-tech-section .cinema-light-study::after {
  background:
    linear-gradient(28deg, rgb(0 0 0 / .62), transparent 63%),
    radial-gradient(ellipse at 57% 48%, transparent 27%, rgb(0 0 0 / .50) 100%);
}

.acrylate-moodboard {
  margin: 0 0 clamp(64px, 8vw, 112px);
}

.story-shell:has(.acrylate-page) .acrylate-content {
  grid-template-columns: minmax(0, 1fr);
}

.story-shell:has(.acrylate-page) .acrylate-presentation {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, .75fr);
  align-items: stretch;
  gap: clamp(18px, 3vw, 42px);
  margin: 0 0 clamp(42px, 6vw, 76px);
}

.story-shell:has(.acrylate-page) .acrylate-presentation .acrylate-bubble-study {
  width: 100%;
  margin: 0;
}

.acrylate-presentation__preview {
  position: relative;
  display: grid;
  place-items: center;
  container-type: inline-size;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  aspect-ratio: auto;
  background: #E1D4BA;
  color: #10110b;
  border: 1px solid rgba(16, 17, 11, .12);
}

.acrylate-presentation__phone {
  position: relative;
  width: min(68%, 280px);
  padding: clamp(4px, 1.35cqw, 8px);
  border: 1px solid #575851;
  border-radius: clamp(19px, 5.7cqw, 36px);
  background: #171815;
  box-shadow: 0 0 0 1px #252522, 0 12px 26px rgb(16 17 11 / .26);
}

.acrylate-presentation__screen {
  position: relative;
  overflow: hidden;
  border-radius: clamp(15px, 4.5cqw, 28px);
  padding-block: clamp(10px, 3.6cqw, 22px) clamp(6px, 1.8cqw, 11px);
  background: #ebede1;
}

.acrylate-presentation__screen img {
  display: block;
  width: 100%;
  height: auto;
}

.acrylate-presentation__screen::before,
.acrylate-presentation__screen::after {
  position: absolute;
  left: 50%;
  translate: -50% 0;
  border-radius: 999px;
  background: #171815;
  content: "";
}

.acrylate-presentation__screen::before {
  top: clamp(3px, 1.1cqw, 7px);
  width: 26%;
  height: clamp(5px, 1.7cqw, 10px);
}

.acrylate-presentation__screen::after {
  bottom: clamp(2px, .65cqw, 4px);
  width: 34%;
  height: clamp(2px, .5cqw, 3px);
}

.acrylate-presentation__preview > svg {
  position: absolute;
  top: 13px;
  right: 13px;
  padding: 3px;
  background: #f5f1e7;
}

.story-shell:has(.acrylate-page) .acrylate-copy p {
  max-width: 520px;
}

.acrylate-moodboard h2 {
  margin: 0 0 24px;
  font-size: clamp(34px, 4.8vw, 62px);
  font-weight: 500;
  line-height: .98;
  letter-spacing: -.065em;
}

.acrylate-moodboard__grid {
  display: grid;
  grid-template-columns: repeat(15, minmax(0, 1fr));
  align-items: start;
  gap: clamp(12px, 1.7vw, 22px);
}

.acrylate-moodboard__grid figure {
  grid-column: span 3;
  margin: 0;
  overflow: hidden;
  background: #ded8ca;
}

.acrylate-moodboard__grid figure:nth-child(2) { margin-top: 28px; }
.acrylate-moodboard__grid figure:nth-child(3) { margin-top: 8px; }
.acrylate-moodboard__grid figure:nth-child(4) { margin-top: 36px; }
.acrylate-moodboard__grid figure:nth-child(5) { margin-top: 14px; }

.acrylate-moodboard__grid img {
  display: block;
  width: 100%;
  aspect-ratio: .7;
  object-fit: cover;
  transition: transform .45s cubic-bezier(.2, .7, .2, 1);
}

.acrylate-moodboard__grid figure:hover img { transform: scale(1.025); }

.story-shell:has(.acrylate-page) .acrylate-color-references {
  margin: clamp(34px, 5vw, 64px) 0 0;
}

.story-shell:has(.acrylate-page) .acrylate-color-references > .inspiration-palette {
  width: 50%;
  margin-inline: 0;
}

.acrylate-form-inspo {
  margin: clamp(34px, 5vw, 64px) 0 0;
}

.acrylate-form-inspo h2 {
  margin: 0 0 16px;
  font-size: clamp(22px, 3vw, 32px);
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -.045em;
}

.acrylate-form-inspo__tiles {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(12px, 2vw, 24px);
  padding: clamp(12px, 2vw, 22px);
  background: #d5d3d3;
}

.acrylate-form-inspo__tile {
  display: flex;
  min-width: 0;
  min-height: 180px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin: 0;
  padding: 12px;
  background: #f5f1e7;
}

.acrylate-form-inspo__tile > img {
  display: block;
  width: auto;
  max-width: 100%;
  height: min(300px, 55vw);
  object-fit: contain;
}

.acrylate-form-inspo__tile--bubbles svg {
  display: block;
  width: min(100%, 260px);
  height: auto;
}

.acrylate-form-inspo__tile--swirl svg {
  fill: none;
  stroke: #c73711;
  stroke-width: 3;
  stroke-linecap: round;
}

.acrylate-form-inspo__tile--bubbles svg {
  fill: #e97a37;
  stroke: #d0703c;
  stroke-width: 3;
}

.acrylate-form-inspo__tile--bubbles svg path {
  fill: none;
  stroke: #f5f1e7;
  stroke-width: 3;
  stroke-linecap: round;
}

.acrylate-form-inspo__tile figcaption {
  font: 10px "Geist Mono", monospace;
  color: #10110b;
}

@media (max-width: 680px) {
  .acrylate-form-inspo__tiles {
    grid-template-columns: minmax(0, 1fr);
  }

  .acrylate-form-inspo__tile {
    min-height: 160px;
  }
}

.story-shell:has(.cinema-story) .story-hero-media + .example-app-screenshots {
  padding: 24px 0 0;
}

.story-icon-containers {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  margin-bottom: 48px;
}

.story-app-icon,
.story-pixel-icons {
  display: grid;
  aspect-ratio: 1;
  align-items: center;
  justify-items: center;
}

.story-app-icon { background: #000; }
.story-app-icon .cinema-pixel-tv {
  display: block;
  width: 42%;
  height: auto;
  aspect-ratio: 1;
  image-rendering: pixelated;
}

.cinema-pixel-tv__picture {
  animation: cinema-tv-picture 1.6s steps(8, end) infinite;
}

@keyframes cinema-tv-picture {
  to { transform: translateX(-12.16px); }
}

@media (prefers-reduced-motion: reduce) {
  .cinema-pixel-tv__picture { animation: none; transform: none; }
}
.story-pixel-icons {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(2, 1fr);
  padding: clamp(20px, 4vw, 52px);
  gap: 24px;
  background: #cbc4b8;
}
.story-pixel-icons img { display: block; width: min(100%, 64px); height: auto; aspect-ratio: 1; }
.story-icon-credit {
  margin: 12px 0 48px;
  font-size: 10px;
  color: color-mix(in srgb, var(--story-ink) 65%, transparent);
}
.story-icon-credit a { color: inherit; text-underline-offset: 3px; }

.story-app-visit {
  margin: 0;
}

.story-shell:has(.cinema-story) .moodboard-section {
  padding-bottom: clamp(28px, 4vw, 52px);
}

.story-app-visit__link {
  display: grid;
  min-height: 540px;
  grid-template-columns: minmax(0, 1fr) minmax(0, .78fr);
  align-items: center;
  overflow: hidden;
  background: #000;
  color: #f5f1e7;
  text-decoration: none;
}

.story-app-visit__action {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 12px;
  margin-left: clamp(24px, 6vw, 84px);
  font-size: clamp(30px, 4.5vw, 58px);
  line-height: 1;
  letter-spacing: -.055em;
}

.story-app-visit__action svg {
  transition: transform .2s ease;
}

.story-app-visit__link:hover .story-app-visit__action svg {
  transform: translate(3px, -3px);
}

.story-app-visit__preview {
  display: flex;
  height: 540px;
  align-items: center;
  justify-content: center;
  padding: 18px;
  overflow: hidden;
  background: #000;
}

.story-app-visit__preview img {
  display: block;
  width: auto;
  height: 100%;
  max-width: 100%;
  object-fit: contain;
  object-position: center top;
  border-radius: 16px;
}

.story-app-visit__link:focus-visible {
  outline: 3px solid #030bde;
  outline-offset: 4px;
}

.story-app-visit.acrylate-app-visit {
  margin-top: clamp(36px, 5vw, 64px);
}

.acrylate-app-visit .story-app-visit__link {
  grid-template-columns: minmax(0, 1fr) minmax(0, .78fr);
  background: #E1D4BA;
  color: #10110B;
}

.acrylate-app-visit .story-app-visit__preview {
  background: #E1D4BA;
  padding: 28px;
}

.acrylate-app-visit .story-app-visit__preview img {
  width: auto;
  height: 100%;
  max-height: none;
  border-radius: 14px;
}

@media (max-width: 680px) {
  .story-home-screen { min-height: calc(100dvh - 58px - 168px); }

  .story-shell:has(.cinema-story) .preview-tech-section {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
  .preview-tech-section .tech-logo-square {
    aspect-ratio: 5 / 3;
  }
  .story-icon-containers {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .story-app-visit {
    margin-top: 66px;
  }

  .story-app-visit__link {
    min-height: 0;
    grid-template-columns: minmax(0, 1fr);
  }

  .story-app-visit__action {
    margin: 30px 24px;
    font-size: 38px;
  }

  .story-app-visit__preview {
    height: 480px;
    padding: 16px;
  }

  .story-app-visit__preview img {
    width: auto;
    height: 100%;
  }

  .acrylate-app-visit .story-app-visit__link {
    grid-template-columns: minmax(0, 1fr);
  }

  .acrylate-app-visit .story-app-visit__preview {
    height: 480px;
    min-height: 0;
    padding: 28px;
  }

  .acrylate-app-visit .story-app-visit__preview img {
    width: auto;
    height: 100%;
  }

  .acrylate-moodboard {
    margin-bottom: 52px;
  }

  .story-shell:has(.acrylate-page) .acrylate-color-references > .inspiration-palette {
    width: 100%;
  }

  .acrylate-moodboard__grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }

  .story-shell:has(.acrylate-page) .acrylate-presentation {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }

  .acrylate-presentation__preview {
    aspect-ratio: 4 / 5;
  }

  .acrylate-presentation__phone {
    width: min(54%, 260px);
  }

  .acrylate-moodboard__grid figure:nth-child(n) {
    grid-column: 1;
    margin-top: 0;
  }

  .acrylate-moodboard__grid img {
    aspect-ratio: 1.1;
  }
}

.preview-tech-section .tech-logo-square img {
  display: block;
  width: 100%;
  height: 72px;
  object-fit: contain;
  filter: brightness(0) invert(1);
}

@media (max-width: 680px) {
  .app-screenshot-pair__slides {
    height: 300px;
  }

  .movie-panel {
    padding: 16px;
  }

  .movie-panel__row {
    gap: 9px;
    padding: 5px 7px;
  }

  .movie-panel__title {
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .app-screenshot-pair__controls button {
    transition: none;
  }
}

/* Keep the inspiration disclosure visually attached to its red statement. */
.story-shell:has(.cinema-story) .community-statement .read-more-section {
  padding: 0;
  border: 0;
  color: #f5f1e7;
  text-align: center;
}

.story-shell:has(.cinema-story) .community-statement .read-more-section > summary {
  justify-content: center;
}

.story-shell:has(.cinema-story) .community-statement .read-more-action {
  color: inherit;
}

.story-shell:has(.cinema-story) .community-statement .read-more-plus {
  border-color: currentColor;
}

.story-shell:has(.cinema-story) .community-statement .read-more-copy,
.story-shell:has(.cinema-story) .community-statement .read-more-copy p {
  color: inherit;
}

.story-shell:has(.cinema-story) .community-statement .read-more-copy {
  width: min(100%, 820px);
  margin: 28px auto 0;
  text-align: left;
}

.story-shell:has(.cinema-story) .community-statement .read-more-copy p {
  margin: 0 0 18px;
  font-size: clamp(14px, 1.2vw, 16px);
  line-height: 1.65;
  color: rgba(255, 248, 238, .94);
}

.story-shell:has(.cinema-story) .community-statement .read-more-copy p:nth-of-type(3),
.story-shell:has(.cinema-story) .community-statement .read-more-copy p:nth-of-type(4) {
  margin: 30px 0 8px;
  font-family: "Geist Mono", monospace;
  font-size: 10px;
  line-height: 1.4;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: rgba(255, 248, 238, .72);
}

.story-shell:has(.cinema-story) .community-statement .read-more-copy ul {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin: 0 0 20px;
  padding: 0;
  list-style: none;
}

.story-shell:has(.cinema-story) .community-statement .read-more-copy li {
  display: flex;
  min-height: 72px;
  align-items: center;
  padding: 15px 16px;
  border: 1px solid rgba(255, 248, 238, .3);
  background: rgba(255, 248, 238, .075);
  font-size: 13px;
  line-height: 1.45;
  color: #fff8ee;
}

.story-shell:has(.cinema-story) .community-statement .read-more-copy p:last-child {
  margin-top: 26px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 248, 238, .28);
  color: rgba(255, 248, 238, .84);
}

.story-shell:has(.cinema-story) .community-rule {
  display: none;
}

@media (max-width: 680px) {
  .story-shell:has(.cinema-story) .community-statement .read-more-section {
    padding: 0;
  }

  .story-shell:has(.cinema-story) .community-statement .read-more-copy {
    margin-top: 24px;
  }

  .story-shell:has(.cinema-story) .community-statement .read-more-copy ul {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .story-shell:has(.cinema-story) .community-statement .read-more-copy li {
    min-height: 0;
    padding: 12px 14px;
    font-size: 14px;
  }
}

/* Keep project navigation geometry identical on both project views. */
.story-shell .story-sidebar {
  flex-basis: 212px;
  width: 212px;
  padding: 0 16px 18px;
}

.story-shell .story-desktop-brand {
  margin: 19px 0 17px;
}

.story-shell .story-project-nav {
  gap: 6px;
  padding-top: 15px;
}

.story-shell .story-project-card {
  min-height: 70px;
  padding: 10px 11px;
  border-radius: 2px;
}

.story-shell .story-social-icon {
  border-radius: 2px;
}

@media (max-width: 900px) and (min-width: 681px) {
  .story-shell .story-sidebar {
    flex-basis: 184px;
    width: 184px;
  }
}
`,Vp=`.acrylate-bubble-study {
  position: relative;
  isolation: isolate;
  width: min(100%, 560px);
  aspect-ratio: 4 / 5;
  margin: 56px auto;
  overflow: hidden;
  background: var(--glow-background, #f4eddb);
}

.acrylate-bubble-study::after {
  content: "";
  position: absolute;
  z-index: 2;
  inset: 0;
  pointer-events: none;
  opacity: .19;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.72' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%238b7858' filter='url(%23grain)' opacity='.6' d='M0 0h180v180H0z'/%3E%3C/svg%3E");
}

.acrylate-bubble-study__shape {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 78%;
  aspect-ratio: 1.15;
  border-radius: 47% 48% 42% 43% / 50% 48% 40% 43%;
  background:
    radial-gradient(ellipse at 23% 54%, #820f08 0%, transparent 51%),
    radial-gradient(ellipse at 58% 43%, #ee3927 0%, #d33e0b 26%, transparent 64%),
    radial-gradient(ellipse at 75% 27%, #e97406 8%, transparent 58%),
    linear-gradient(165deg, #edaa24 2%, #db5807 50%, #e9a617 92%);
  box-shadow: 0 6px 24px 6px #d88b3159, inset -12px -8px 32px #edb41f;
  filter: blur(13px);
  transform: translate(-50%, -50%);
}

.acrylate-bubble-study--animated .acrylate-bubble-study__shape {
  transform-origin: 50% 100%;
  animation: acrylate-bubble-bounce 4.8s ease-in-out infinite;
  will-change: transform;
}

@keyframes acrylate-bubble-bounce {
  0%, 100% { transform: translate(-50%, -50%) scale(1.025, .975) rotate(-2deg); }
  16% { transform: translate(-50%, -52%) scale(.98, 1.025) rotate(-1deg); }
  45% { transform: translate(-50%, -60%) scale(.975, 1.035) rotate(2deg); }
  72% { transform: translate(-50%, -52%) scale(.985, 1.02); }
  83% { transform: translate(-50%, -49%) scale(1.045, .95) rotate(-2deg); }
}

@media (max-width: 680px) {
  .acrylate-bubble-study { margin-block: 36px; }
  .acrylate-bubble-study__shape { filter: blur(10px); }
}

@media (prefers-reduced-motion: reduce) {
  .acrylate-bubble-study--animated .acrylate-bubble-study__shape {
    animation: none;
    will-change: auto;
  }
}

`,Ep=`.npc-dialog {
  position: absolute;
  z-index: 90;
  top: 16px;
  left: 14px;
  display: flex;
  width: min(390px, calc(100% - 30px));
  max-height: min(640px, calc(100% - 32px));
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #202421;
  border-radius: 12px;
  background: #faf8f5;
  box-shadow: 8px 8px 0 #202421, 16px 22px 42px rgba(21, 23, 21, .18);
  color: #202421;
  font-family: var(--font-mono);
  animation: npc-appear .2s ease-out both;
}

@keyframes npc-appear {
  from { opacity: 0; transform: translate(-8px, 4px) scale(.97); }
  to { opacity: 1; transform: translate(0, 0) scale(1); }
}

.npc-dialog-header {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 15px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .07em;
}

.npc-dialog-header { border-bottom: 1px solid rgba(32, 36, 33, .17); }
.npc-header-muted { color: #888b83; }

.npc-close {
  display: grid;
  width: 27px;
  height: 27px;
  flex-shrink: 0;
  place-items: center;
  border: 1px solid rgba(32, 36, 33, .2);
  border-radius: 5px;
  background: transparent;
  font-size: 21px;
  line-height: 1;
}

.npc-close:hover { background: #202421; color: #faf8f5; }

.npc-dialog-body {
  min-height: 0;
  overflow-y: auto;
  padding: 20px 17px 18px;
}

.npc-transcript {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.npc-line { max-width: 94%; }
.npc-line--you { align-self: flex-end; }

.npc-line > span {
  display: block;
  margin-bottom: 6px;
  color: #747970;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: .12em;
}

.npc-line--you > span { text-align: right; }

.npc-line p {
  margin: 0;
  white-space: pre-line;
  padding: 12px 14px;
  border: 1px solid #202421;
  border-radius: 4px 11px 11px 11px;
  background: #fff;
  font-size: 12px;
  font-weight: 550;
  line-height: 1.6;
}

.npc-line--you p {
  border-color: #030bde;
  border-radius: 11px 4px 11px 11px;
  background: #030bde;
  color: #fff;
}

.npc-caret {
  color: #fc5100;
  animation: npc-blink .7s steps(1) infinite;
}

@keyframes npc-blink { 50% { opacity: 0; } }

.npc-choices {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px dashed #b5b8ae;
}

.npc-choices button,
.npc-library-link,
.npc-contact-link {
  display: flex;
  width: 100%;
  min-height: 40px;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 9px 12px;
  border: 1px solid #202421;
  border-radius: 6px;
  background: transparent;
  color: #202421;
  font-size: 11px;
  font-weight: 650;
  line-height: 1.4;
  text-align: left;
  text-decoration: none;
  transition: background .15s, color .15s, transform .15s;
}

.npc-choices button:not(.npc-restart),
.npc-contact-link {
  background: #202421;
  color: #fff;
}

.npc-choices button:hover,
.npc-library-link:hover,
.npc-contact-link:hover {
  transform: translateX(2px);
}

.npc-choices button:not(.npc-restart):hover,
.npc-contact-link:hover {
  border-color: #030bde;
  background: #030bde;
  color: #fff;
}

.npc-choices .npc-restart:hover,
.npc-library-link:hover {
  background: #202421;
  color: #fff;
}

.npc-choices button:focus-visible,
.npc-library-link:focus-visible,
.npc-contact-link:focus-visible,
.npc-close:focus-visible {
  outline: 2px solid #030bde;
  outline-offset: 2px;
}

.npc-choices .npc-restart {
  border-color: transparent;
  color: #777a72;
}

.npc-library-link {
  background: #fc5100;
  color: #fff;
}

@media (max-width: 767px) {
  .npc-dialog {
    top: 16px;
    left: 16px;
    width: min(390px, calc(100% - 32px));
    max-height: calc(100% - 32px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .npc-dialog, .npc-caret { animation: none; }
  .npc-choices button, .npc-library-link, .npc-contact-link { transition: none; }
}`,Dp=`.acrylate-presentation:has(+ .acrylate-result-banners) {
  margin-bottom: clamp(24px, 3vw, 38px) !important;
}

.acrylate-result-banners {
  position: relative;
  isolation: isolate;
  padding-block: 14px;
  margin: 0 0 46px;
}

.acrylate-result-banners::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  border: 1px solid color-mix(in srgb, var(--story-ink) 12%, transparent);
  background-color: var(--story-cream);
  background-image:
    linear-gradient(to right, color-mix(in srgb, var(--story-ink) 12%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in srgb, var(--story-ink) 12%, transparent) 1px, transparent 1px);
  background-size: 16px 16px;
  content: "";
  pointer-events: none;
}

.acrylate-result-banners__stack {
  position: relative;
  display: flex;
  flex-direction: column;
  width: min(100%, 760px);
  margin-inline: auto;
}

.acrylate-result-banner {
  position: relative;
  display: flex;
  width: 94%;
  align-items: center;
  min-width: 0;
  gap: 13px;
  padding: clamp(16px, 2vw, 24px);
  border: 1px solid;
  border-radius: 14px;
}

.acrylate-result-banner--no-match {
  align-self: flex-start;
  z-index: 1;
  color: #29473a;
  background: #e6ebe0;
  border-color: #b6c5af;
  box-shadow: 0 2px 4px rgb(41 71 58 / 5%);
}

.acrylate-result-banner--match {
  align-self: flex-end;
  z-index: 2;
  margin-top: -8px;
  color: #703b21;
  background: #f5dfd1;
  border-color: #e2ad8d;
  box-shadow: 0 4px 12px rgb(112 59 33 / 10%);
}

.acrylate-result-banner__icon {
  display: grid;
  place-items: center;
  flex: 0 0 38px;
  height: 38px;
  border-radius: 50%;
  background: #d2ded0;
}

.acrylate-result-banner--match .acrylate-result-banner__icon {
  background: #eec3a5;
}

.acrylate-result-banner h2 {
  margin: 0;
  font-size: clamp(15px, 1.4vw, 18px);
  font-weight: 550;
  line-height: 1.25;
  letter-spacing: -.025em;
}

.acrylate-result-banner p {
  margin: 5px 0 0;
  font-size: 12px;
  line-height: 1.45;
}

`,Rp=`/* Imported normally on Home and as raw CSS inside the project stories' shadow root. */
:is(.home-shell, .story-shell) :is(
  .home-sidebar, .story-sidebar,
  .home-mobile-head, .story-mobile-head,
  .home-mobile-dock, .story-mobile-dock
) {
  background: var(--portfolio-nav-background);
  color: var(--portfolio-nav-ink);
  font-family: "Geist", sans-serif;
  font-weight: 400;
  line-height: 1.5;
}

:is(.home-shell, .story-shell) :is(.home-card-title, .story-card-title) {
  font-family: "Geist", sans-serif;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -.02em;
}

:is(.home-shell, .story-shell) :is(.home-card-number, .story-card-number) {
  font-family: "Geist Mono", monospace;
  font-size: 10px;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: normal;
  opacity: .72;
}

:is(.home-project-card, .story-project-card),
:is(.home-project-card, .story-project-card):not(.is-active) {
  background: var(--project-accent);
  color: #fff;
  opacity: 1;
  filter: none;
  transition: transform .2s ease, box-shadow .2s ease;
}

:is(.home-project-card, .story-project-card):hover {
  filter: none;
}

:is(.home-project-card, .story-project-card).is-active {
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 45%);
}

/* Let spring-driven buttons use the sidebar's existing padding without clipping. */
.home-project-scroll {
  margin-inline: -16px;
  padding-inline: 16px;
}

:is(.home-project-card, .story-project-card).magnetic-button {
  justify-content: center;
  transition: box-shadow .2s ease;
  touch-action: manipulation;
}

:is(.home-side-rule, .story-side-rule, .home-sidebar-foot, .story-sidebar-foot, .home-mobile-dock, .story-mobile-dock) {
  border-color: color-mix(in srgb, var(--portfolio-nav-ink) 15%, transparent);
}

:is(.home-nav-label, .story-nav-label) {
  color: color-mix(in srgb, var(--portfolio-nav-ink) 57%, transparent);
  font-family: "Geist Mono", monospace;
  font-size: 10px;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: .13em;
  text-transform: uppercase;
}

:is(.home-social-icon, .story-social-icon) {
  background: transparent;
  border-color: color-mix(in srgb, var(--portfolio-nav-ink) 15%, transparent);
  color: color-mix(in srgb, var(--portfolio-nav-ink) 70%, transparent);
}

:is(.home-social-icon, .story-social-icon):hover {
  background: color-mix(in srgb, var(--portfolio-nav-ink) 7%, transparent);
  color: var(--portfolio-nav-ink);
}

:is(.home-sidebar-foot, .story-sidebar-foot) small {
  color: color-mix(in srgb, var(--portfolio-nav-ink) 45%, transparent);
  font-family: "Geist Mono", monospace;
  font-size: 9px;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: normal;
}

@media (max-width: 680px) {
  :is(.home-shell, .story-shell) :is(.home-card-title, .story-card-title) { font-size: 10px; }
  :is(.home-shell, .story-shell) :is(.home-card-number, .story-card-number) { font-size: 8px; }
}

@media (prefers-reduced-motion: reduce) {
  :is(.home-project-card, .story-project-card) { transition: none; }
}
`,Lp=`.acrylate-glow-variations {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(12px, 2vw, 24px);
  margin: clamp(34px, 5vw, 64px) 0 0;
}

.acrylate-glow-variations__field {
  position: relative;
  min-width: 0;
  aspect-ratio: 1;
  overflow: hidden;
}

.acrylate-glow-variations__field--cream {
  background: #fbeee4;
}

.acrylate-glow-variations__field--sketch {
  display: grid;
  place-items: center;
  background: #e1d4ba;
}

.acrylate-glow-variations__field--green {
  background: #9bc29f;
}

.acrylate-glow-variations .acrylate-bubble-study {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  aspect-ratio: 1;
  margin: 0;
}

.acrylate-glow-variations .acrylate-bubble-study__shape {
  animation: none;
  will-change: auto;
}

.acrylate-glow-variations__bubble--green .acrylate-bubble-study__shape {
  animation: acrylate-green-drift 9s ease-in-out infinite;
  background:
    radial-gradient(ellipse at 24% 56%, #174f3b 0%, transparent 50%),
    radial-gradient(ellipse at 59% 42%, #4c9168 0%, #36744d 30%, transparent 65%),
    radial-gradient(ellipse at 75% 27%, #b4d58d 7%, transparent 58%),
    linear-gradient(165deg, #d0df91 2%, #4b8e5b 50%, #a8c875 92%);
  box-shadow: 0 6px 24px 6px #3c75564d, inset -12px -8px 32px #b6d78e;
}

@keyframes acrylate-green-drift {
  0%, 100% { transform: translate(-50%, -50%) rotate(-1deg) scale(1); }
  50% { transform: translate(-48%, -53%) rotate(2deg) scale(1.025, .985); }
}

.acrylate-glow-variations__sketch {
  display: none;
  width: 100%;
  height: 100%;
}

.acrylate-glow-variations__morph {
  position: relative;
  isolation: isolate;
  width: 70%;
  aspect-ratio: 1;
  border: 1px solid rgb(119 104 83 / .6);
  border-radius: 50%;
  animation: acrylate-shape-morph 7s ease-in-out infinite;
}

.acrylate-glow-variations__morph::before {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  content: "";
  background: radial-gradient(ellipse at 48% 42%, #ffd181, #efa047 53%, #da602b 100%);
  box-shadow: 0 0 22px 4px rgb(233 122 55 / .67);
  opacity: 0;
  animation: acrylate-shape-heat 7s ease-in-out infinite;
}

@keyframes acrylate-shape-morph {
  0%, 14%, 86%, 100% { border-radius: 50%; border-color: rgb(119 104 83 / .6); }
  43%, 57% { border-radius: 2%; border-color: #d9783b; }
}

@keyframes acrylate-shape-heat {
  0%, 16%, 84%, 100% { opacity: 0; }
  40%, 60% { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .acrylate-glow-variations__bubble--green .acrylate-bubble-study__shape { animation: none; }
  .acrylate-glow-variations__morph { display: none; animation: none; }
  .acrylate-glow-variations__morph::before { animation: none; }
  .acrylate-glow-variations__sketch { display: block; }
}

@media (max-width: 520px) {
  .acrylate-glow-variations {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
    max-width: 420px;
    margin-inline: auto;
  }
}
`,Np=`.story-shell summary.project-read-more-trigger {
  display: flex;
  width: max-content;
  min-height: 44px;
  margin-inline: auto;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  cursor: pointer;
  list-style: none;
  border-radius: 999px;
}

.story-shell summary.project-read-more-trigger::-webkit-details-marker {
  display: none;
}

.story-shell summary.project-read-more-trigger:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

.story-shell summary.project-read-more-trigger .project-read-more-pill {
  position: relative;
  display: block;
  box-sizing: border-box;
  width: 44px;
  height: 44px;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 999px;
  background: color-mix(in srgb, currentColor 5%, transparent);
  color: inherit;
  font: 600 16px/1 "Geist", sans-serif;
  letter-spacing: -.025em;
  transition: width .25s ease, background-color .2s ease;
}

.project-read-more-label {
  position: absolute;
  top: 50%;
  right: 42px;
  width: max-content;
  white-space: nowrap;
  opacity: 0;
  transform: translate(5px, -50%);
  transition: opacity .15s ease, transform .25s ease;
}

.project-read-more-icon {
  position: absolute;
  top: 12px;
  right: 12px;
  display: block;
}

.project-read-more-icon-vertical {
  transform-origin: 12px 12px;
  transition: transform .2s ease;
}

.project-read-more-open-label { display: none; }
details[open] > .project-read-more-trigger .project-read-more-closed-label { display: none; }
details[open] > .project-read-more-trigger .project-read-more-open-label { display: inline; }
details[open] > .project-read-more-trigger .project-read-more-icon-vertical { transform: scaleY(0); }

.story-shell summary.project-read-more-trigger:focus-visible .project-read-more-pill,
.story-shell details[open] > summary.project-read-more-trigger .project-read-more-pill {
  width: 148px;
  background: color-mix(in srgb, currentColor 10%, transparent);
}

.project-read-more-trigger:focus-visible .project-read-more-label,
details[open] > .project-read-more-trigger .project-read-more-label {
  opacity: 1;
  transform: translate(0, -50%);
}

@media (hover: hover) and (pointer: fine) {
  .story-shell summary.project-read-more-trigger:hover .project-read-more-pill {
    width: 148px;
    background: color-mix(in srgb, currentColor 10%, transparent);
  }
  .project-read-more-trigger:hover .project-read-more-label {
    opacity: 1;
    transform: translate(0, -50%);
  }
}

.story-shell:has(.acrylate-page) .acrylate-how-read-more {
  padding-block: 8px;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .project-read-more-pill,
  .project-read-more-label,
  .project-read-more-icon-vertical {
    transition: none !important;
  }
}
`,zp=`.cinema-mobile-showcase {
  --showcase-ink: #171512;
  --showcase-paper: #f1e9dc;
  --showcase-gold: #d7a86e;
  --showcase-muted: #b8afa3;
  position: relative;
  isolation: isolate;
  width: 100%;
  overflow: hidden;
  padding: clamp(34px, 5vw, 72px) clamp(18px, 4vw, 64px) clamp(26px, 3vw, 42px);
  color: var(--showcase-paper);
  border: 1px solid color-mix(in srgb, var(--story-ink) 10%, transparent);
  background-color: var(--story-cream);
  background-image:
    linear-gradient(to right, color-mix(in srgb, var(--story-ink) 8%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in srgb, var(--story-ink) 8%, transparent) 1px, transparent 1px);
  background-size: 24px 24px;
  background-position: center;
}

.cinema-mobile-showcase__rail {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: start;
  gap: clamp(12px, 2.4vw, 38px);
  width: min(100%, 1340px);
  margin: 0 auto;
}

.cinema-mobile-showcase__preview {
  position: relative;
  z-index: 1;
  min-width: 0;
  margin: 0;
}

.cinema-mobile-showcase__device {
  position: relative;
  width: 100%;
  padding: clamp(4px, .55vw, 8px);
  overflow: hidden;
  border: 1px solid rgba(248, 236, 218, .25);
  border-radius: clamp(14px, 1.7vw, 24px);
  background:
    linear-gradient(145deg, rgba(255, 255, 255, .18), transparent 19%),
    #171614;
  box-shadow:
    0 14px 34px rgba(0, 0, 0, .22),
    0 0 0 1px rgba(0, 0, 0, .45);
}

.cinema-mobile-showcase__screen {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: 100%;
  aspect-ratio: 390 / 844;
  border-radius: clamp(10px, 1.25vw, 18px);
  background: hsl(70 21.43% 5.49%);
}

.cinema-mobile-showcase__screen img {
  position: relative;
  z-index: 2;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.cinema-mobile-showcase__screen::after {
  position: absolute;
  z-index: 3;
  inset: 0;
  content: "";
  pointer-events: none;
  background: linear-gradient(115deg, rgba(255, 246, 229, .12), transparent 24%, transparent 82%, rgba(255, 246, 229, .04));
  opacity: .12;
}

.cinema-mobile-showcase__screen-light {
  position: absolute;
  z-index: 0;
  inset: 0;
  pointer-events: none;
  opacity: .58;
  background:
    linear-gradient(123deg, transparent 25%, rgb(3 11 222 / .1) 35%, rgb(236 10 16 / .1) 43%, rgb(245 220 59 / .16) 49%, transparent 69%),
    linear-gradient(118deg, transparent 31%, rgb(222 115 4 / .13) 45%, transparent 62%),
    radial-gradient(ellipse at 28% 12%, rgb(3 11 222 / .13), transparent 24%),
    radial-gradient(ellipse at 39% 16%, rgb(236 10 16 / .12), transparent 23%),
    linear-gradient(123deg, transparent 9%, rgb(57 134 68 / .11) 22%, transparent 38%),
    radial-gradient(ellipse at 20% 30%, hsl(211.525424 96.721311% 11.960784% / .6), transparent 65%);
  /* The app's 13rem/12rem by 18rem mobile light fields, scaled to a 390×844 screen. */
  background-size: 100% 100%, 100% 100%, 53.3333% 34.1232%, 49.2308% 34.1232%, 100% 100%, 100% 100%;
  background-repeat: no-repeat;
  background-position: center, center, 20% 0, 39% 0, center, center;
  animation: cinema-screen-light-drift 4.5s linear infinite alternate;
  animation-delay: calc(var(--stage-index) * -1.125s);
}

.cinema-mobile-showcase[data-playing="false"] *,
.cinema-mobile-showcase[data-playing="false"] *::before,
.cinema-mobile-showcase[data-playing="false"] *::after {
  animation-play-state: paused !important;
}

@keyframes cinema-screen-light-drift {
  from { transform: translate3d(-12%, -6%, 0) rotate(-4deg) scale(1.5); }
  to { transform: translate3d(12%, 6%, 0) rotate(4deg) scale(1.5); }
}

@media (max-width: 760px) {
  .cinema-mobile-showcase {
    padding: 28px 18px 30px;
  }

  .cinema-mobile-showcase__rail {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px clamp(16px, 5vw, 34px);
    width: min(100%, 540px);
  }

  .cinema-mobile-showcase__rail::before {
    top: 50%;
    right: 0;
    left: 0;
    opacity: .27;
  }

  .cinema-mobile-showcase__device {
    width: min(100%, 246px);
    margin: 0 auto;
    padding: 6px;
    border-radius: 20px;
  }

  .cinema-mobile-showcase__screen {
    border-radius: 14px;
  }

}

@media (max-width: 360px) {
  .cinema-mobile-showcase {
    padding-right: 12px;
    padding-left: 12px;
  }

  .cinema-mobile-showcase__rail {
    gap: 22px 12px;
  }

  .cinema-mobile-showcase__device {
    padding: 4px;
    border-radius: 16px;
  }

  .cinema-mobile-showcase__screen {
    border-radius: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cinema-mobile-showcase *,
  .cinema-mobile-showcase *::before,
  .cinema-mobile-showcase *::after {
    animation: none !important;
    scroll-behavior: auto !important;
    transition-duration: .01ms !important;
  }
}
`,Ip=`.cinema-wordmark-study {
  --cws-paper: #f5f1e7;
  --cws-ink: #011D3C;
  --cws-rule: rgba(241, 236, 223, 0.28);
  --cws-accent: #a9b8ff;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: clamp(26px, 5vw, 56px);
  color: var(--cws-paper);
  background: var(--cws-ink);
  font-family: "DM Mono", "SFMono-Regular", monospace;
}

.cinema-wordmark-study *,
.cinema-wordmark-study *::before,
.cinema-wordmark-study *::after {
  box-sizing: border-box;
}

.cinema-wordmark-study__stage {
  position: relative;
  display: grid;
  min-height: clamp(176px, 28vw, 252px);
  place-items: center;
  overflow: hidden;
}

.cinema-wordmark-study__artboard {
  position: relative;
  display: grid;
  width: 100%;
  min-height: inherit;
  place-items: center;
}

.cinema-wordmark-study__selection {
  position: relative;
  display: inline-block;
  width: min(78%, 410px, calc(100% - 72px));
  line-height: 0;
}

.cinema-wordmark-study__logo {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: auto;
  opacity: 1;
}

.cinema-wordmark-study__ink-bounds {
  position: absolute;
  z-index: 2;
  pointer-events: none;
}

.cinema-wordmark-study__selection-outline {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.cinema-wordmark-study__outline-path {
  fill: none;
  stroke: var(--cws-accent);
  stroke-width: 1px;
  vector-effect: non-scaling-stroke;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}

.cinema-wordmark-study__handle {
  position: absolute;
  z-index: 3;
  width: 6px;
  height: 6px;
  border: 1px solid var(--cws-accent);
  background: var(--cws-ink);
  visibility: hidden;
}

.cinema-wordmark-study__handle--tl { top: -3px; left: -3px; }
.cinema-wordmark-study__handle--tm { top: -3px; left: 50%; transform: translateX(-50%); }
.cinema-wordmark-study__handle--tr { top: -3px; right: -3px; }
.cinema-wordmark-study__handle--ml { top: 50%; left: -3px; transform: translateY(-50%); }
.cinema-wordmark-study__handle--mr { top: 50%; right: -3px; transform: translateY(-50%); }
.cinema-wordmark-study__handle--bl { bottom: -3px; left: -3px; }
.cinema-wordmark-study__handle--bm { bottom: -3px; left: 50%; transform: translateX(-50%); }
.cinema-wordmark-study__handle--br { right: -3px; bottom: -3px; }

.cinema-wordmark-study__axis {
  position: absolute;
  top: 8%;
  bottom: 8%;
  left: 50%;
  border-left: 1px dashed rgba(169, 184, 255, 0.36);
  transform: scaleY(0);
  transform-origin: top;
}

.cinema-wordmark-study__guides {
  position: absolute;
  z-index: 4;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.cinema-wordmark-study__guide-line,
.cinema-wordmark-study__extensions {
  fill: none;
  stroke: var(--cws-accent);
  stroke-width: 1px;
  vector-effect: non-scaling-stroke;
  opacity: .7;
}

.cinema-wordmark-study__guide-line {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}

.cinema-wordmark-study__extensions {
  stroke-dasharray: 2 2;
}

.cinema-wordmark-study__note {
  fill: #d6dcef;
  font-size: 9px;
  letter-spacing: 0.02em;
  visibility: hidden;
}

.cinema-wordmark-study__axis,
.cinema-wordmark-study__outline-path,
.cinema-wordmark-study__guide-line,
.cinema-wordmark-study__handle,
.cinema-wordmark-study__note {
  transition: none;
}

.cinema-wordmark-study[data-revealed="true"] .cinema-wordmark-study__axis {
  animation: cws-axis-cycle 8s ease-in-out infinite;
}

.cinema-wordmark-study[data-revealed="true"] .cinema-wordmark-study__outline-path {
  animation: cws-outline-cycle 8s ease-in-out infinite;
}

.cinema-wordmark-study[data-revealed="true"] .cinema-wordmark-study__guide-line {
  animation: cws-guide-cycle 8s ease-in-out infinite;
}

.cinema-wordmark-study[data-revealed="true"] .cinema-wordmark-study__handle {
  animation: cws-handle-cycle 8s steps(1, end) infinite;
}

.cinema-wordmark-study[data-revealed="true"] .cinema-wordmark-study__note {
  animation: cws-note-cycle 8s steps(1, end) infinite;
}

@keyframes cws-axis-cycle {
  0%, 5%, 88%, 100% { transform: scaleY(0); }
  18%, 74% { transform: scaleY(1); }
}

@keyframes cws-outline-cycle {
  0%, 12% { stroke-dashoffset: 1; }
  25%, 70% { stroke-dashoffset: 0; }
  84%, 100% { stroke-dashoffset: -1; }
}

@keyframes cws-handle-cycle {
  0%, 21%, 76%, 100% { visibility: hidden; }
  22%, 75% { visibility: visible; }
}

@keyframes cws-guide-cycle {
  0%, 23% { stroke-dashoffset: 1; }
  30%, 68% { stroke-dashoffset: 0; }
  79%, 100% { stroke-dashoffset: -1; }
}

@keyframes cws-note-cycle {
  0%, 28%, 69%, 100% { visibility: hidden; }
  29%, 68% { visibility: visible; }
}

@media (max-width: 420px) {
  .cinema-wordmark-study {
    padding: 24px 16px;
  }

  .cinema-wordmark-study__stage,
  .cinema-wordmark-study__artboard {
    min-height: 168px;
  }

  .cinema-wordmark-study__note {
    font-size: 8px;
  }

}

@media (prefers-reduced-motion: reduce) {
  .cinema-wordmark-study__axis,
  .cinema-wordmark-study__outline-path,
  .cinema-wordmark-study__guide-line,
  .cinema-wordmark-study__handle,
  .cinema-wordmark-study__note {
    animation: none !important;
    transition: none !important;
    visibility: visible !important;
  }

  .cinema-wordmark-study__axis {
    transform: scaleY(1);
  }

  .cinema-wordmark-study__outline-path,
  .cinema-wordmark-study__guide-line {
    stroke-dashoffset: 0;
  }
}
`,Bp=`.inspiration-palette {
  width: 100%;
}

.inspiration-palette-carousel {
  position: relative;
  width: 100%;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  isolation: isolate;
  background: #cbc4b8;
  perspective: 1400px;
}

.inspiration-palette-carousel__slides,
.inspiration-palette-carousel__slide {
  position: absolute;
  inset: 0;
}

.inspiration-palette-carousel__slides {
  touch-action: pan-y;
  user-select: none;
  cursor: grab;
}

.inspiration-palette-carousel__slides:active {
  cursor: grabbing;
}

.inspiration-palette-carousel__slide {
  z-index: 0;
  opacity: 0;
  transform: rotateY(90deg);
  backface-visibility: hidden;
  transition: transform .65s cubic-bezier(.4, 0, .2, 1), opacity .3s ease;
}

.inspiration-palette-carousel__slide.is-active {
  z-index: 1;
  opacity: 1;
  transform: rotateY(0deg);
  animation: palette-photo-flip .65s cubic-bezier(.4, 0, .2, 1);
}

.inspiration-palette-carousel__slide img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.inspiration-palette-carousel__colors {
  position: absolute;
  z-index: 2;
  top: 50%;
  left: 50%;
  display: grid;
  width: min(76%, 520px);
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  padding: 0;
  transform: translate(-50%, -50%);
  backface-visibility: hidden;
  animation: palette-swatch-flip .65s cubic-bezier(.4, 0, .2, 1);
}

@keyframes palette-photo-flip {
  from { transform: rotateY(-90deg); }
  to { transform: rotateY(0deg); }
}

@keyframes palette-swatch-flip {
  from { transform: translate(-50%, -50%) rotateY(-90deg); }
  to { transform: translate(-50%, -50%) rotateY(0deg); }
}

.inspiration-palette-carousel__colors[data-count="1"] {
  width: clamp(150px, 28vw, 220px);
  grid-template-columns: 1fr;
}

.inspiration-palette-carousel__colors[data-count="2"] {
  width: min(68%, 420px);
}

.inspiration-palette-carousel__swatch {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: clamp(88px, 11vw, 150px);
  overflow: hidden;
  border: 4px solid #fff;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 4px 16px rgb(0 0 0 / .22);
  transform-origin: center;
}

.inspiration-palette-carousel__swatch:hover {
  z-index: 1;
}

.inspiration-palette-carousel__swatch-color {
  display: block;
  flex: 1 1 auto;
  min-height: 48px;
}

.inspiration-palette-carousel__swatch-label {
  display: flex;
  flex: 0 0 32px;
  flex-direction: column;
  justify-content: center;
  padding: 3px 7px;
  background: #fff;
  color: #10110b;
  text-align: left;
}

.inspiration-palette-carousel__swatch-hex {
  font: 11px/1.2 "Geist Mono", monospace;
}

.inspiration-palette-carousel__colors[data-count="1"] .inspiration-palette-carousel__swatch {
  min-height: clamp(140px, 38vw, 190px);
}

.inspiration-palette-carousel__colors[data-count="3"] .inspiration-palette-carousel__swatch:last-child {
  width: 55%;
  grid-column: 1 / -1;
  justify-self: center;
}

.inspiration-palette-carousel__pagination {
  position: absolute;
  z-index: 3;
  display: grid;
  bottom: 12px;
  left: 50%;
  grid-auto-flow: column;
  gap: 2px;
  transform: translateX(-50%);
}

.inspiration-palette-carousel__pagination button {
  display: grid;
  width: 26px;
  height: 26px;
  place-items: center;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.inspiration-palette-carousel__pagination button::before {
  width: 8px;
  height: 8px;
  border: 1px solid #10110b;
  border-radius: 50%;
  background: #f5f1e7;
  box-shadow: 0 1px 3px rgb(0 0 0 / .4);
  content: "";
}

.inspiration-palette-carousel__pagination button[aria-pressed="true"]::before {
  border-color: #f5f1e7;
  background: #10110b;
  box-shadow: 0 0 0 1px #10110b;
}

.inspiration-palette-carousel__pagination button:focus-visible {
  outline: 2px solid #f5f1e7;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px #10110b;
}

@media (prefers-reduced-motion: reduce) {
  .inspiration-palette-carousel__slide,
  .inspiration-palette-carousel__slide.is-active {
    transition: none;
    animation: none;
  }

  .inspiration-palette-carousel__colors {
    animation: none;
  }

  .inspiration-palette-carousel__swatch {
    transition: none;
  }

  .inspiration-palette-carousel__swatch:hover {
    transform: none;
  }
}
`,Fp=`/* Loaded last: project pages share the landing screens' solid background. */
:host { min-height: 0; }

.story-shell.story-shell {
  --story-cream: hsl(36 33% 97%);
  display: block;
  min-height: calc(100dvh - 72px);
  background: var(--story-cream);
}

.story-shell.story-dark { --story-cream: hsl(0 0% 4%); }

.story-shell .story-intro { min-height: 0; padding-block: 34px 28px; }
.story-shell .story-intro h1 { margin-top: 0; }

.story-eyebrow {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  color: color-mix(in srgb, var(--story-ink) 65%, transparent);
  font-family: "Geist Mono", ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: .14em;
  text-transform: uppercase;
}

.story-eyebrow:hover { color: var(--story-ink); }

/* Acrylate Checker in dark mode: deep tints in place of the light panels. */
.story-shell.story-dark .acrylate-page .acrylate-bubble-study { background: #16120f; }
.story-shell.story-dark .acrylate-page .acrylate-presentation__preview { background: #17150f; border-color: #302b1f; }
.story-shell.story-dark .acrylate-page .acrylate-presentation__preview > svg { background: #26221a; color: #f5f1e7; }

.story-dark .acrylate-result-banner--no-match { color: #d3e6d6; background: #14221a; border-color: #35523f; box-shadow: none; }
.story-dark .acrylate-result-banner--match { color: #f6d3bd; background: #2a1a11; border-color: #6b432b; box-shadow: none; }
.story-dark .acrylate-result-banner__icon { background: #213a2b; }
.story-dark .acrylate-result-banner--match .acrylate-result-banner__icon { background: #4a2c1a; }

.story-shell.story-dark .acrylate-page .acrylate-purpose { background: #1d160a; color: #f9bf5b; }
.story-shell.story-dark .acrylate-page .acrylate-purpose a:focus-visible { outline-color: #f9bf5b; }
.story-shell.story-dark .acrylate-page .acrylate-purpose .read-more-action { background: rgb(249 191 91 / .12); color: inherit; }

.story-dark .acrylate-glow-variations__field--cream,
.story-dark .acrylate-glow-variations__field--cream .acrylate-bubble-study { background: #1a1210; }
.story-dark .acrylate-glow-variations__field--sketch { background: #17150f; }
.story-dark .acrylate-glow-variations__field--green,
.story-dark .acrylate-glow-variations__field--green .acrylate-bubble-study { background: #0e1a13; }
.story-dark .acrylate-glow-variations__sketch { filter: invert(.85); }

.story-shell.story-dark .acrylate-page .acrylate-app-visit .story-app-visit__link,
.story-shell.story-dark .acrylate-page .acrylate-app-visit .story-app-visit__preview { background: #17150f; color: #f5f1e7; }

/* Finger-sized hit areas without moving the underlined links. */
.story-shell .story-live-link { position: relative; }
.story-shell .story-live-link::after { content: ""; position: absolute; inset: -12px 0; }

/* Narrow palette tiles: smaller swatches so the slide dots sit clear of them. */
.story-shell .inspiration-palette-carousel { container-type: inline-size; }
@container (max-width: 420px) {
  .story-shell .inspiration-palette-carousel__colors { top: 44%; gap: 6px; }
  .story-shell .inspiration-palette-carousel__colors[data-count] .inspiration-palette-carousel__swatch { min-height: 0; }
  .story-shell .inspiration-palette-carousel__swatch-color { min-height: 34px; }
  .story-shell .inspiration-palette-carousel__swatch-label { flex-basis: 22px; }
  .story-shell .inspiration-palette-carousel__pagination { bottom: 4px; }
}
`,Op=`
:host { display:block; min-height:100dvh; font-size:16px; line-height:1.5; }
*,*::before,*::after { box-sizing:border-box; border:0 solid currentColor; }
button,input,textarea,select { font:inherit; letter-spacing:inherit; color:inherit; }
button { background:transparent; cursor:pointer; padding:0; }
h1,h2,h3,h4,p,figure { margin:0; font-size:inherit; font-weight:inherit; }
a { color:inherit; text-decoration:inherit; }
img,svg { display:block; vertical-align:middle; }
img { max-width:100%; height:auto; }
ul,ol { margin:0; padding:0; list-style:none; }
[hidden] { display:none!important; }
.h-5 { height:20px; } .w-5 { width:20px; }
.sr-only { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }
:focus-visible { outline:2px solid var(--story-focus, #0308ba); outline-offset:4px; }
`,$p=[Pp.replace(/^@import[^\n]*\n/gm,"").replace(/:root/g,":host"),Op,Cp,Ap,Mp,Vp,Ep,Dp,Rp,Lp,Np,zp,Ip,Bp,Fp].join(`
`);function Hp({preview:e=!0}){const t=x.useRef(null),[n,i]=x.useState(null);return x.useLayoutEffect(()=>{t.current&&i(t.current.shadowRoot??t.current.attachShadow({mode:"open"}));const r="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Geist+Mono:wght@100..900&display=swap";if(!document.querySelector(`link[href="${r}"]`)){const o=document.createElement("link");o.rel="stylesheet",o.href=r,document.head.append(o)}},[]),p.jsxs(p.Fragment,{children:[p.jsx("div",{className:"landing landing--header",children:p.jsx(Zs,{})}),p.jsx("div",{ref:t,"data-project-preview":!0,children:n&&Js.createPortal(p.jsxs(p.Fragment,{children:[p.jsx("style",{children:$p}),p.jsx(Sp,{preview:e})]}),n)})]})}export{Hp as default};
