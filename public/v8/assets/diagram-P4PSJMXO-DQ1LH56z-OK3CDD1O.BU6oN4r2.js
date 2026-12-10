import{G as B}from"./treemap-KZPCXAKY-C55iwUV5-Cmk79B8z.D69Lp7Pk.js";import{a as f,c as m,e as C,g as v,h as u,i as P,_ as S,k as z,x as E,y as F,v as T,l as W,X as D,o as A}from"./arc-BIklaKH7-BvpF42dE.BQ-Wrxnl.js";import{t as _}from"./chunk-4BX2VUAB-OF8sbfGy-Cq4uwFe7.DkLtuQNr.js";import"./pdf.Cryo77-C.js";import"./icons.DQkRIt_D.js";import"./charts.SqwbFiAJ.js";import"./ai-chat-redux.yfEK4g-h.js";import"./init-Co4dhKfe-CyrdepFr.Bsf1UHh-.js";import"./draw.BlDLbm-c.js";import"./clone-DIGEZsKS-YfdZeaA6.B7MYjyQp.js";import"./_basePickBy-BL4DHvHb-S76-27HW.CiVFgpCb.js";var R=W.packet,y=class{constructor(){this.packet=[],this.setAccTitle=P,this.getAccTitle=S,this.setDiagramTitle=z,this.getDiagramTitle=E,this.getAccDescription=F,this.setAccDescription=T}static{f(this,"PacketDB")}getConfig(){let t=m({...R,...D().packet});return t.showBits&&(t.paddingY+=10),t}getPacket(){return this.packet}pushWord(t){t.length>0&&this.packet.push(t)}clear(){A(),this.packet=[]}},Y=1e4,H=f((t,e)=>{_(t,e);let r=-1,i=[],l=1,{bitsPerRow:n}=e.getConfig();for(let{start:a,end:s,bits:c,label:d}of t.blocks){if(a!==void 0&&s!==void 0&&s<a)throw Error(`Packet block ${a} - ${s} is invalid. End must be greater than start.`);if(a??=r+1,a!==r+1)throw Error(`Packet block ${a} - ${s??a} is not contiguous. It should start from ${r+1}.`);if(c===0)throw Error(`Packet block ${a} is invalid. Cannot have a zero bit field.`);for(s??=a+(c??1)-1,c??=s-a+1,r=s,u.debug(`Packet block ${a} - ${r} with label ${d}`);i.length<=n+1&&e.getPacket().length<Y;){let[p,o]=L({start:a,end:s,bits:c,label:d},l,n);if(i.push(p),p.end+1===l*n&&(e.pushWord(i),i=[],l++),!o)break;({start:a,end:s,bits:c,label:d}=o)}}e.pushWord(i)},"populate"),L=f((t,e,r)=>{if(t.start===void 0)throw Error("start should have been set during first phase");if(t.end===void 0)throw Error("end should have been set during first phase");if(t.start>t.end)throw Error(`Block start ${t.start} is greater than block end ${t.end}.`);if(t.end+1<=e*r)return[t,void 0];let i=e*r-1,l=e*r;return[{start:t.start,end:i,label:t.label,bits:i-t.start},{start:l,end:t.end,label:t.label,bits:t.end-l}]},"getNextFittingBlock"),x={parser:{yy:void 0},parse:f(async t=>{let e=await B("packet",t),r=x.parser?.yy;if(!(r instanceof y))throw Error("parser.parser?.yy was not a PacketDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.");u.debug(e),H(e,r)},"parse")},M=f((t,e,r,i)=>{let l=i.db,n=l.getConfig(),{rowHeight:a,paddingY:s,bitWidth:c,bitsPerRow:d}=n,p=l.getPacket(),o=l.getDiagramTitle(),b=a+s,h=b*(p.length+1)-(o?0:a),k=c*d+2,g=C(e);g.attr("viewBox",`0 0 ${k} ${h}`),v(g,h,k,n.useMaxWidth);for(let[w,$]of p.entries())X(g,$,w,n);g.append("text").text(o).attr("x",k/2).attr("y",h-b/2).attr("dominant-baseline","middle").attr("text-anchor","middle").attr("class","packetTitle")},"draw"),X=f((t,e,r,{rowHeight:i,paddingX:l,paddingY:n,bitWidth:a,bitsPerRow:s,showBits:c})=>{let d=t.append("g"),p=r*(i+n)+n;for(let o of e){let b=o.start%s*a+1,h=(o.end-o.start+1)*a-l;if(d.append("rect").attr("x",b).attr("y",p).attr("width",h).attr("height",i).attr("class","packetBlock"),d.append("text").attr("x",b+h/2).attr("y",p+i/2).attr("class","packetLabel").attr("dominant-baseline","middle").attr("text-anchor","middle").text(o.label),!c)continue;let k=o.end===o.start,g=p-2;d.append("text").attr("x",b+(k?h/2:0)).attr("y",g).attr("class","packetByte start").attr("dominant-baseline","auto").attr("text-anchor",k?"middle":"start").text(o.start),k||d.append("text").attr("x",b+h).attr("y",g).attr("class","packetByte end").attr("dominant-baseline","auto").attr("text-anchor","end").text(o.end)}},"drawWord"),j={draw:M},G={byteFontSize:"10px",startByteColor:"black",endByteColor:"black",labelColor:"black",labelFontSize:"12px",titleColor:"black",titleFontSize:"14px",blockStrokeColor:"black",blockStrokeWidth:"1",blockFillColor:"#efefef"},et={parser:x,get db(){return new y},renderer:j,styles:f(({packet:t}={})=>{let e=m(G,t);return`
	.packetByte {
		font-size: ${e.byteFontSize};
	}
	.packetByte.start {
		fill: ${e.startByteColor};
	}
	.packetByte.end {
		fill: ${e.endByteColor};
	}
	.packetLabel {
		fill: ${e.labelColor};
		font-size: ${e.labelFontSize};
	}
	.packetTitle {
		fill: ${e.titleColor};
		font-size: ${e.titleFontSize};
	}
	.packetBlock {
		stroke: ${e.blockStrokeColor};
		stroke-width: ${e.blockStrokeWidth};
		fill: ${e.blockFillColor};
	}
	`},"styles")};export{et as diagram};
