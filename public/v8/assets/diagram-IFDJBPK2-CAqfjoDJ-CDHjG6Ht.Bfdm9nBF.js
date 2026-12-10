import{G as A}from"./treemap-KZPCXAKY-C55iwUV5-Cmk79B8z.D69Lp7Pk.js";import{v as O,y as S,x as I,k as E,_ as F,i as z,a as o,e as P,o as R,c as y,l as B,X as b,h as D,B as G,g as _}from"./arc-BIklaKH7-BvpF42dE.BQ-Wrxnl.js";import{t as V}from"./chunk-4BX2VUAB-OF8sbfGy-Cq4uwFe7.DkLtuQNr.js";import"./pdf.Cryo77-C.js";import"./icons.DQkRIt_D.js";import"./charts.SqwbFiAJ.js";import"./ai-chat-redux.yfEK4g-h.js";import"./init-Co4dhKfe-CyrdepFr.Bsf1UHh-.js";import"./draw.BlDLbm-c.js";import"./clone-DIGEZsKS-YfdZeaA6.B7MYjyQp.js";import"./_basePickBy-BL4DHvHb-S76-27HW.CiVFgpCb.js";var h={showLegend:!0,ticks:5,max:null,min:0,graticule:"circle"},w={axes:[],curves:[],options:h},u=structuredClone(w),W=B.radar,j=o(()=>y({...W,...b().radar}),"getConfig"),M=o(()=>u.axes,"getAxes"),H=o(()=>u.curves,"getCurves"),N=o(()=>u.options,"getOptions"),X=o(a=>{u.axes=a.map(t=>({name:t.name,label:t.label??t.name}))},"setAxes"),Z=o(a=>{u.curves=a.map(t=>({name:t.name,label:t.label??t.name,entries:q(t.entries)}))},"setCurves"),q=o(a=>{if(a[0].axis==null)return a.map(e=>e.value);let t=M();if(t.length===0)throw Error("Axes must be populated before curves for reference entries");return t.map(e=>{let r=a.find(i=>i.axis?.$refText===e.name);if(r===void 0)throw Error("Missing entry for axis "+e.label);return r.value})},"computeCurveEntries"),m={getAxes:M,getCurves:H,getOptions:N,setAxes:X,setCurves:Z,setOptions:o(a=>{let t=a.reduce((e,r)=>(e[r.name]=r,e),{});u.options={showLegend:t.showLegend?.value??h.showLegend,ticks:t.ticks?.value??h.ticks,max:t.max?.value??h.max,min:t.min?.value??h.min,graticule:t.graticule?.value??h.graticule}},"setOptions"),getConfig:j,clear:o(()=>{R(),u=structuredClone(w)},"clear"),setAccTitle:z,getAccTitle:F,setDiagramTitle:E,getDiagramTitle:I,getAccDescription:S,setAccDescription:O},J=o(a=>{V(a,m);let{axes:t,curves:e,options:r}=a;m.setAxes(t),m.setCurves(e),m.setOptions(r)},"populate"),K={parse:o(async a=>{let t=await A("radar",a);D.debug(t),J(t)},"parse")},Q=o((a,t,e,r)=>{let i=r.db,n=i.getAxes(),l=i.getCurves(),s=i.getOptions(),c=i.getConfig(),p=i.getDiagramTitle(),d=U(P(t),c),g=s.max??Math.max(...l.map(f=>Math.max(...f.entries))),x=s.min,$=Math.min(c.width,c.height)/2;Y(d,n,$,s.ticks,s.graticule),tt(d,n,$,c),C(d,n,l,x,g,s.graticule,c),k(d,l,s.showLegend,c),d.append("text").attr("class","radarTitle").text(p).attr("x",0).attr("y",-c.height/2-c.marginTop)},"draw"),U=o((a,t)=>{let e=t.width+t.marginLeft+t.marginRight,r=t.height+t.marginTop+t.marginBottom,i={x:t.marginLeft+t.width/2,y:t.marginTop+t.height/2};return _(a,r,e,t.useMaxWidth??!0),a.attr("viewBox",`0 0 ${e} ${r}`),a.append("g").attr("transform",`translate(${i.x}, ${i.y})`)},"drawFrame"),Y=o((a,t,e,r,i)=>{if(i==="circle")for(let n=0;n<r;n++){let l=e*(n+1)/r;a.append("circle").attr("r",l).attr("class","radarGraticule")}else if(i==="polygon"){let n=t.length;for(let l=0;l<r;l++){let s=e*(l+1)/r,c=t.map((p,d)=>{let g=2*d*Math.PI/n-Math.PI/2;return`${s*Math.cos(g)},${s*Math.sin(g)}`}).join(" ");a.append("polygon").attr("points",c).attr("class","radarGraticule")}}},"drawGraticule"),tt=o((a,t,e,r)=>{let i=t.length;for(let n=0;n<i;n++){let l=t[n].label,s=2*n*Math.PI/i-Math.PI/2;a.append("line").attr("x1",0).attr("y1",0).attr("x2",e*r.axisScaleFactor*Math.cos(s)).attr("y2",e*r.axisScaleFactor*Math.sin(s)).attr("class","radarAxisLine"),a.append("text").text(l).attr("x",e*r.axisLabelFactor*Math.cos(s)).attr("y",e*r.axisLabelFactor*Math.sin(s)).attr("class","radarAxisLabel")}},"drawAxes");function C(a,t,e,r,i,n,l){let s=t.length,c=Math.min(l.width,l.height)/2;e.forEach((p,d)=>{if(p.entries.length!==s)return;let g=p.entries.map((x,$)=>{let f=2*Math.PI*$/s-Math.PI/2,v=L(x,r,i,c);return{x:v*Math.cos(f),y:v*Math.sin(f)}});n==="circle"?a.append("path").attr("d",T(g,l.curveTension)).attr("class",`radarCurve-${d}`):n==="polygon"&&a.append("polygon").attr("points",g.map(x=>`${x.x},${x.y}`).join(" ")).attr("class",`radarCurve-${d}`)})}o(C,"drawCurves");function L(a,t,e,r){return r*(Math.min(Math.max(a,t),e)-t)/(e-t)}o(L,"relativeRadius");function T(a,t){let e=a.length,r=`M${a[0].x},${a[0].y}`;for(let i=0;i<e;i++){let n=a[(i-1+e)%e],l=a[i],s=a[(i+1)%e],c=a[(i+2)%e],p={x:l.x+(s.x-n.x)*t,y:l.y+(s.y-n.y)*t},d={x:s.x-(c.x-l.x)*t,y:s.y-(c.y-l.y)*t};r+=` C${p.x},${p.y} ${d.x},${d.y} ${s.x},${s.y}`}return`${r} Z`}o(T,"closedRoundCurve");function k(a,t,e,r){if(!e)return;let i=(r.width/2+r.marginRight)*3/4,n=-(r.height/2+r.marginTop)*3/4;t.forEach((l,s)=>{let c=a.append("g").attr("transform",`translate(${i}, ${n+s*20})`);c.append("rect").attr("width",12).attr("height",12).attr("class",`radarLegendBox-${s}`),c.append("text").attr("x",16).attr("y",0).attr("class","radarLegendText").text(l.label)})}o(k,"drawLegend");var et={draw:Q},at=o((a,t)=>{let e="";for(let r=0;r<a.THEME_COLOR_LIMIT;r++){let i=a[`cScale${r}`];e+=`
		.radarCurve-${r} {
			color: ${i};
			fill: ${i};
			fill-opacity: ${t.curveOpacity};
			stroke: ${i};
			stroke-width: ${t.curveStrokeWidth};
		}
		.radarLegendBox-${r} {
			fill: ${i};
			fill-opacity: ${t.curveOpacity};
			stroke: ${i};
		}
		`}return e},"genIndexStyles"),rt=o(a=>{let t=y(G(),b().themeVariables);return{themeVariables:t,radarOptions:y(t.radar,a)}},"buildRadarStyleOptions"),ht={parser:K,db:m,renderer:et,styles:o(({radar:a}={})=>{let{themeVariables:t,radarOptions:e}=rt(a);return`
	.radarTitle {
		font-size: ${t.fontSize};
		color: ${t.titleColor};
		dominant-baseline: hanging;
		text-anchor: middle;
	}
	.radarAxisLine {
		stroke: ${e.axisColor};
		stroke-width: ${e.axisStrokeWidth};
	}
	.radarAxisLabel {
		dominant-baseline: middle;
		text-anchor: middle;
		font-size: ${e.axisLabelFontSize}px;
		color: ${e.axisColor};
	}
	.radarGraticule {
		fill: ${e.graticuleColor};
		fill-opacity: ${e.graticuleOpacity};
		stroke: ${e.graticuleColor};
		stroke-width: ${e.graticuleStrokeWidth};
	}
	.radarLegendText {
		text-anchor: start;
		font-size: ${e.legendFontSize}px;
		dominant-baseline: hanging;
	}
	${at(t,e)}
	`},"styles")};export{ht as diagram};
