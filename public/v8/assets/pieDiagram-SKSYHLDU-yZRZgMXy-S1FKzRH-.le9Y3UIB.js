import{G as N}from"./treemap-KZPCXAKY-C55iwUV5-Cmk79B8z.D69Lp7Pk.js";import{y as W,v as _,_ as P,i as B,x as L,k as V,a as p,h as O,q as j,c as q,e as G,Q,s as F,g as H,o as I,l as J,t as h,u as K,z as k}from"./arc-BIklaKH7-BvpF42dE.BQ-Wrxnl.js";import{t as U}from"./chunk-4BX2VUAB-OF8sbfGy-Cq4uwFe7.DkLtuQNr.js";import{s as X}from"./ordinal-95c16pGC-BVTf2mWN.57vo28_X.js";import"./pdf.Cryo77-C.js";import"./icons.DQkRIt_D.js";import"./charts.SqwbFiAJ.js";import"./ai-chat-redux.yfEK4g-h.js";import"./init-Co4dhKfe-CyrdepFr.Bsf1UHh-.js";import"./draw.BlDLbm-c.js";import"./clone-DIGEZsKS-YfdZeaA6.B7MYjyQp.js";import"./_basePickBy-BL4DHvHb-S76-27HW.CiVFgpCb.js";function Y(t,a){return a<t?-1:a>t?1:a>=t?0:NaN}function Z(t){return t}function tt(){var t=Z,a=Y,d=null,s=h(0),o=h(k),x=h(0);function l(e){var n,i=(e=K(e)).length,g,$,A=0,y=Array(i),u=Array(i),v=+s.apply(this,arguments),b=Math.min(k,Math.max(-k,o.apply(this,arguments)-v)),f,T=Math.min(Math.abs(b)/i,x.apply(this,arguments)),w=T*(b<0?-1:1),c;for(n=0;n<i;++n)(c=u[y[n]=n]=+t(e[n],n,e))>0&&(A+=c);for(a==null?d!=null&&y.sort(function(m,S){return d(e[m],e[S])}):y.sort(function(m,S){return a(u[m],u[S])}),n=0,$=A?(b-i*w)/A:0;n<i;++n,v=f)g=y[n],c=u[g],f=v+(c>0?c*$:0)+w,u[g]={data:e[g],index:n,value:c,startAngle:v,endAngle:f,padAngle:T};return u}return l.value=function(e){return arguments.length?(t=typeof e=="function"?e:h(+e),l):t},l.sortValues=function(e){return arguments.length?(a=e,d=null,l):a},l.sort=function(e){return arguments.length?(d=e,a=null,l):d},l.startAngle=function(e){return arguments.length?(s=typeof e=="function"?e:h(+e),l):s},l.endAngle=function(e){return arguments.length?(o=typeof e=="function"?e:h(+e),l):o},l.padAngle=function(e){return arguments.length?(x=typeof e=="function"?e:h(+e),l):x},l}var et=J.pie,z={sections:new Map,showData:!1},D=z.sections,M=z.showData,at=structuredClone(et),R={getConfig:p(()=>structuredClone(at),"getConfig"),clear:p(()=>{D=new Map,M=z.showData,I()},"clear"),setDiagramTitle:V,getDiagramTitle:L,setAccTitle:B,getAccTitle:P,setAccDescription:_,getAccDescription:W,addSection:p(({label:t,value:a})=>{if(a<0)throw Error(`"${t}" has invalid value: ${a}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);D.has(t)||(D.set(t,a),O.debug(`added new section: ${t}, with value: ${a}`))},"addSection"),getSections:p(()=>D,"getSections"),setShowData:p(t=>{M=t},"setShowData"),getShowData:p(()=>M,"getShowData")},rt=p((t,a)=>{U(t,a),a.setShowData(t.showData),t.sections.map(a.addSection)},"populateDb"),it={parse:p(async t=>{let a=await N("pie",t);O.debug(a),rt(a,R)},"parse")},nt=p(t=>`
  .pieCircle{
    stroke: ${t.pieStrokeColor};
    stroke-width : ${t.pieStrokeWidth};
    opacity : ${t.pieOpacity};
  }
  .pieOuterCircle{
    stroke: ${t.pieOuterStrokeColor};
    stroke-width: ${t.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${t.pieTitleTextSize};
    fill: ${t.pieTitleTextColor};
    font-family: ${t.fontFamily};
  }
  .slice {
    font-family: ${t.fontFamily};
    fill: ${t.pieSectionTextColor};
    font-size:${t.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${t.pieLegendTextColor};
    font-family: ${t.fontFamily};
    font-size: ${t.pieLegendTextSize};
  }
`,"getStyles"),lt=p(t=>{let a=[...t.values()].reduce((s,o)=>s+o,0),d=[...t.entries()].map(([s,o])=>({label:s,value:o})).filter(s=>s.value/a*100>=1).sort((s,o)=>o.value-s.value);return tt().value(s=>s.value)(d)},"createPieArcs"),vt={parser:it,db:R,renderer:{draw:p((t,a,d,s)=>{O.debug(`rendering pie chart
`+t);let o=s.db,x=j(),l=q(o.getConfig(),x.pie),e=G(a),n=e.append("g");n.attr("transform","translate(225,225)");let{themeVariables:i}=x,[g]=Q(i.pieOuterStrokeWidth);g??=2;let $=l.textPosition,A=F().innerRadius(0).outerRadius(185),y=F().innerRadius(185*$).outerRadius(185*$);n.append("circle").attr("cx",0).attr("cy",0).attr("r",185+g/2).attr("class","pieOuterCircle");let u=o.getSections(),v=lt(u),b=[i.pie1,i.pie2,i.pie3,i.pie4,i.pie5,i.pie6,i.pie7,i.pie8,i.pie9,i.pie10,i.pie11,i.pie12],f=0;u.forEach(r=>{f+=r});let T=v.filter(r=>(r.data.value/f*100).toFixed(0)!=="0"),w=X(b);n.selectAll("mySlices").data(T).enter().append("path").attr("d",A).attr("fill",r=>w(r.data.label)).attr("class","pieCircle"),n.selectAll("mySlices").data(T).enter().append("text").text(r=>(r.data.value/f*100).toFixed(0)+"%").attr("transform",r=>"translate("+y.centroid(r)+")").style("text-anchor","middle").attr("class","slice"),n.append("text").text(o.getDiagramTitle()).attr("x",0).attr("y",-400/2).attr("class","pieTitleText");let c=[...u.entries()].map(([r,C])=>({label:r,value:C})),m=n.selectAll(".legend").data(c).enter().append("g").attr("class","legend").attr("transform",(r,C)=>{let E=22*c.length/2;return"translate(216,"+(C*22-E)+")"});m.append("rect").attr("width",18).attr("height",18).style("fill",r=>w(r.label)).style("stroke",r=>w(r.label)),m.append("text").attr("x",22).attr("y",14).text(r=>o.getShowData()?`${r.label} [${r.value}]`:r.label);let S=512+Math.max(...m.selectAll("text").nodes().map(r=>r?.getBoundingClientRect().width??0));e.attr("viewBox",`0 0 ${S} 450`),H(e,450,S,l.useMaxWidth)},"draw")},styles:nt};export{vt as diagram};
