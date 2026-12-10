import{a as h,h as b,q as N,ab as Zt,ad as te,P as ee,U as se,_ as ie,i as re,y as ae,v as ne,k as oe,x as le,be as ce,K as M,o as he}from"./arc-BIklaKH7-BvpF42dE.BQ-Wrxnl.js";var Et=(function(){var t=h(function(r,c,p,f){for(p||={},f=r.length;f--;p[r[f]]=c);return p},"o"),e=[1,2],n=[1,3],s=[1,4],u=[2,4],l=[1,9],S=[1,11],m=[1,16],a=[1,17],g=[1,18],v=[1,19],E=[1,33],O=[1,20],D=[1,21],d=[1,22],T=[1,23],I=[1,24],L=[1,26],Y=[1,27],R=[1,28],B=[1,29],Z=[1,30],tt=[1,31],et=[1,32],st=[1,35],it=[1,36],rt=[1,37],at=[1,38],z=[1,34],y=[1,4,5,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,41,45,48,51,52,53,54,57],nt=[1,4,5,14,15,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,39,40,41,45,48,51,52,53,54,57],xt=[4,5,16,17,19,21,22,24,25,26,27,28,29,33,35,37,38,41,45,48,51,52,53,54,57],gt={trace:h(function(){},"trace"),yy:{},symbols_:{error:2,start:3,SPACE:4,NL:5,SD:6,document:7,line:8,statement:9,classDefStatement:10,styleStatement:11,cssClassStatement:12,idStatement:13,DESCR:14,"-->":15,HIDE_EMPTY:16,scale:17,WIDTH:18,COMPOSIT_STATE:19,STRUCT_START:20,STRUCT_STOP:21,STATE_DESCR:22,AS:23,ID:24,FORK:25,JOIN:26,CHOICE:27,CONCURRENT:28,note:29,notePosition:30,NOTE_TEXT:31,direction:32,acc_title:33,acc_title_value:34,acc_descr:35,acc_descr_value:36,acc_descr_multiline_value:37,CLICK:38,STRING:39,HREF:40,classDef:41,CLASSDEF_ID:42,CLASSDEF_STYLEOPTS:43,DEFAULT:44,style:45,STYLE_IDS:46,STYLEDEF_STYLEOPTS:47,class:48,CLASSENTITY_IDS:49,STYLECLASS:50,direction_tb:51,direction_bt:52,direction_rl:53,direction_lr:54,eol:55,";":56,EDGE_STATE:57,STYLE_SEPARATOR:58,left_of:59,right_of:60,$accept:0,$end:1},terminals_:{2:"error",4:"SPACE",5:"NL",6:"SD",14:"DESCR",15:"-->",16:"HIDE_EMPTY",17:"scale",18:"WIDTH",19:"COMPOSIT_STATE",20:"STRUCT_START",21:"STRUCT_STOP",22:"STATE_DESCR",23:"AS",24:"ID",25:"FORK",26:"JOIN",27:"CHOICE",28:"CONCURRENT",29:"note",31:"NOTE_TEXT",33:"acc_title",34:"acc_title_value",35:"acc_descr",36:"acc_descr_value",37:"acc_descr_multiline_value",38:"CLICK",39:"STRING",40:"HREF",41:"classDef",42:"CLASSDEF_ID",43:"CLASSDEF_STYLEOPTS",44:"DEFAULT",45:"style",46:"STYLE_IDS",47:"STYLEDEF_STYLEOPTS",48:"class",49:"CLASSENTITY_IDS",50:"STYLECLASS",51:"direction_tb",52:"direction_bt",53:"direction_rl",54:"direction_lr",56:";",57:"EDGE_STATE",58:"STYLE_SEPARATOR",59:"left_of",60:"right_of"},productions_:[0,[3,2],[3,2],[3,2],[7,0],[7,2],[8,2],[8,1],[8,1],[9,1],[9,1],[9,1],[9,1],[9,2],[9,3],[9,4],[9,1],[9,2],[9,1],[9,4],[9,3],[9,6],[9,1],[9,1],[9,1],[9,1],[9,4],[9,4],[9,1],[9,2],[9,2],[9,1],[9,5],[9,5],[10,3],[10,3],[11,3],[12,3],[32,1],[32,1],[32,1],[32,1],[55,1],[55,1],[13,1],[13,1],[13,3],[13,3],[30,1],[30,1]],performAction:h(function(r,c,p,f,_,i,H){var o=i.length-1;switch(_){case 3:return f.setRootDoc(i[o]),i[o];case 4:this.$=[];break;case 5:i[o]!="nl"&&(i[o-1].push(i[o]),this.$=i[o-1]);break;case 6:case 7:this.$=i[o];break;case 8:this.$="nl";break;case 12:this.$=i[o];break;case 13:let ct=i[o-1];ct.description=f.trimColon(i[o]),this.$=ct;break;case 14:this.$={stmt:"relation",state1:i[o-2],state2:i[o]};break;case 15:let ht=f.trimColon(i[o]);this.$={stmt:"relation",state1:i[o-3],state2:i[o-1],description:ht};break;case 19:this.$={stmt:"state",id:i[o-3],type:"default",description:"",doc:i[o-1]};break;case 20:var P=i[o],U=i[o-2].trim();if(i[o].match(":")){var lt=i[o].split(":");P=lt[0],U=[U,lt[1]]}this.$={stmt:"state",id:P,type:"default",description:U};break;case 21:this.$={stmt:"state",id:i[o-3],type:"default",description:i[o-5],doc:i[o-1]};break;case 22:this.$={stmt:"state",id:i[o],type:"fork"};break;case 23:this.$={stmt:"state",id:i[o],type:"join"};break;case 24:this.$={stmt:"state",id:i[o],type:"choice"};break;case 25:this.$={stmt:"state",id:f.getDividerId(),type:"divider"};break;case 26:this.$={stmt:"state",id:i[o-1].trim(),note:{position:i[o-2].trim(),text:i[o].trim()}};break;case 29:this.$=i[o].trim(),f.setAccTitle(this.$);break;case 30:case 31:this.$=i[o].trim(),f.setAccDescription(this.$);break;case 32:this.$={stmt:"click",id:i[o-3],url:i[o-2],tooltip:i[o-1]};break;case 33:this.$={stmt:"click",id:i[o-3],url:i[o-1],tooltip:""};break;case 34:case 35:this.$={stmt:"classDef",id:i[o-1].trim(),classes:i[o].trim()};break;case 36:this.$={stmt:"style",id:i[o-1].trim(),styleClass:i[o].trim()};break;case 37:this.$={stmt:"applyClass",id:i[o-1].trim(),styleClass:i[o].trim()};break;case 38:f.setDirection("TB"),this.$={stmt:"dir",value:"TB"};break;case 39:f.setDirection("BT"),this.$={stmt:"dir",value:"BT"};break;case 40:f.setDirection("RL"),this.$={stmt:"dir",value:"RL"};break;case 41:f.setDirection("LR"),this.$={stmt:"dir",value:"LR"};break;case 44:case 45:this.$={stmt:"state",id:i[o].trim(),type:"default",description:""};break;case 46:this.$={stmt:"state",id:i[o-2].trim(),classes:[i[o].trim()],type:"default",description:""};break;case 47:this.$={stmt:"state",id:i[o-2].trim(),classes:[i[o].trim()],type:"default",description:""};break}},"anonymous"),table:[{3:1,4:e,5:n,6:s},{1:[3]},{3:5,4:e,5:n,6:s},{3:6,4:e,5:n,6:s},t([1,4,5,16,17,19,22,24,25,26,27,28,29,33,35,37,38,41,45,48,51,52,53,54,57],u,{7:7}),{1:[2,1]},{1:[2,2]},{1:[2,3],4:l,5:S,8:8,9:10,10:12,11:13,12:14,13:15,16:m,17:a,19:g,22:v,24:E,25:O,26:D,27:d,28:T,29:I,32:25,33:L,35:Y,37:R,38:B,41:Z,45:tt,48:et,51:st,52:it,53:rt,54:at,57:z},t(y,[2,5]),{9:39,10:12,11:13,12:14,13:15,16:m,17:a,19:g,22:v,24:E,25:O,26:D,27:d,28:T,29:I,32:25,33:L,35:Y,37:R,38:B,41:Z,45:tt,48:et,51:st,52:it,53:rt,54:at,57:z},t(y,[2,7]),t(y,[2,8]),t(y,[2,9]),t(y,[2,10]),t(y,[2,11]),t(y,[2,12],{14:[1,40],15:[1,41]}),t(y,[2,16]),{18:[1,42]},t(y,[2,18],{20:[1,43]}),{23:[1,44]},t(y,[2,22]),t(y,[2,23]),t(y,[2,24]),t(y,[2,25]),{30:45,31:[1,46],59:[1,47],60:[1,48]},t(y,[2,28]),{34:[1,49]},{36:[1,50]},t(y,[2,31]),{13:51,24:E,57:z},{42:[1,52],44:[1,53]},{46:[1,54]},{49:[1,55]},t(nt,[2,44],{58:[1,56]}),t(nt,[2,45],{58:[1,57]}),t(y,[2,38]),t(y,[2,39]),t(y,[2,40]),t(y,[2,41]),t(y,[2,6]),t(y,[2,13]),{13:58,24:E,57:z},t(y,[2,17]),t(xt,u,{7:59}),{24:[1,60]},{24:[1,61]},{23:[1,62]},{24:[2,48]},{24:[2,49]},t(y,[2,29]),t(y,[2,30]),{39:[1,63],40:[1,64]},{43:[1,65]},{43:[1,66]},{47:[1,67]},{50:[1,68]},{24:[1,69]},{24:[1,70]},t(y,[2,14],{14:[1,71]}),{4:l,5:S,8:8,9:10,10:12,11:13,12:14,13:15,16:m,17:a,19:g,21:[1,72],22:v,24:E,25:O,26:D,27:d,28:T,29:I,32:25,33:L,35:Y,37:R,38:B,41:Z,45:tt,48:et,51:st,52:it,53:rt,54:at,57:z},t(y,[2,20],{20:[1,73]}),{31:[1,74]},{24:[1,75]},{39:[1,76]},{39:[1,77]},t(y,[2,34]),t(y,[2,35]),t(y,[2,36]),t(y,[2,37]),t(nt,[2,46]),t(nt,[2,47]),t(y,[2,15]),t(y,[2,19]),t(xt,u,{7:78}),t(y,[2,26]),t(y,[2,27]),{5:[1,79]},{5:[1,80]},{4:l,5:S,8:8,9:10,10:12,11:13,12:14,13:15,16:m,17:a,19:g,21:[1,81],22:v,24:E,25:O,26:D,27:d,28:T,29:I,32:25,33:L,35:Y,37:R,38:B,41:Z,45:tt,48:et,51:st,52:it,53:rt,54:at,57:z},t(y,[2,32]),t(y,[2,33]),t(y,[2,21])],defaultActions:{5:[2,1],6:[2,2],47:[2,48],48:[2,49]},parseError:h(function(r,c){if(c.recoverable)this.trace(r);else{var p=Error(r);throw p.hash=c,p}},"parseError"),parse:h(function(r){var c=this,p=[0],f=[],_=[null],i=[],H=this.table,o="",P=0,U=0,lt=0,ct=2,ht=1,Jt=i.slice.call(arguments,1),k=Object.create(this.lexer),G={yy:{}};for(var St in this.yy)Object.prototype.hasOwnProperty.call(this.yy,St)&&(G.yy[St]=this.yy[St]);k.setInput(r,G.yy),G.yy.lexer=k,G.yy.parser=this,k.yylloc===void 0&&(k.yylloc={});var mt=k.yylloc;i.push(mt);var qt=k.options&&k.options.ranges;typeof G.yy.parseError=="function"?this.parseError=G.yy.parseError:this.parseError=Object.getPrototypeOf(this).parseError;function Qt(A){p.length-=2*A,_.length-=A,i.length-=A}h(Qt,"popStack");function vt(){var A=f.pop()||k.lex()||ht;return typeof A!="number"&&(A instanceof Array&&(f=A,A=f.pop()),A=c.symbols_[A]||A),A}h(vt,"lex");for(var x,_t,j,$,bt,W={},dt,w,Lt,ut;;){if(j=p[p.length-1],this.defaultActions[j]?$=this.defaultActions[j]:(x??=vt(),$=H[j]&&H[j][x]),$===void 0||!$.length||!$[0]){var $t="";for(dt in ut=[],H[j])this.terminals_[dt]&&dt>ct&&ut.push("'"+this.terminals_[dt]+"'");$t=k.showPosition?"Parse error on line "+(P+1)+`:
`+k.showPosition()+`
Expecting `+ut.join(", ")+", got '"+(this.terminals_[x]||x)+"'":"Parse error on line "+(P+1)+": Unexpected "+(x==ht?"end of input":"'"+(this.terminals_[x]||x)+"'"),this.parseError($t,{text:k.match,token:this.terminals_[x]||x,line:k.yylineno,loc:mt,expected:ut})}if($[0]instanceof Array&&$.length>1)throw Error("Parse Error: multiple actions possible at state: "+j+", token: "+x);switch($[0]){case 1:p.push(x),_.push(k.yytext),i.push(k.yylloc),p.push($[1]),x=null,_t?(x=_t,_t=null):(U=k.yyleng,o=k.yytext,P=k.yylineno,mt=k.yylloc,lt>0);break;case 2:if(w=this.productions_[$[1]][1],W.$=_[_.length-w],W._$={first_line:i[i.length-(w||1)].first_line,last_line:i[i.length-1].last_line,first_column:i[i.length-(w||1)].first_column,last_column:i[i.length-1].last_column},qt&&(W._$.range=[i[i.length-(w||1)].range[0],i[i.length-1].range[1]]),bt=this.performAction.apply(W,[o,U,P,G.yy,$[1],_,i].concat(Jt)),bt!==void 0)return bt;w&&(p=p.slice(0,-1*w*2),_=_.slice(0,-1*w),i=i.slice(0,-1*w)),p.push(this.productions_[$[1]][0]),_.push(W.$),i.push(W._$),Lt=H[p[p.length-2]][p[p.length-1]],p.push(Lt);break;case 3:return!0}}return!0},"parse")};gt.lexer=(function(){return{EOF:1,parseError:h(function(r,c){if(this.yy.parser)this.yy.parser.parseError(r,c);else throw Error(r)},"parseError"),setInput:h(function(r,c){return this.yy=c||this.yy||{},this._input=r,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges&&(this.yylloc.range=[0,0]),this.offset=0,this},"setInput"),input:h(function(){var r=this._input[0];return this.yytext+=r,this.yyleng++,this.offset++,this.match+=r,this.matched+=r,r.match(/(?:\r\n?|\n).*/g)?(this.yylineno++,this.yylloc.last_line++):this.yylloc.last_column++,this.options.ranges&&this.yylloc.range[1]++,this._input=this._input.slice(1),r},"input"),unput:h(function(r){var c=r.length,p=r.split(/(?:\r\n?|\n)/g);this._input=r+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-c),this.offset-=c;var f=this.match.split(/(?:\r\n?|\n)/g);this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),p.length-1&&(this.yylineno-=p.length-1);var _=this.yylloc.range;return this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:p?(p.length===f.length?this.yylloc.first_column:0)+f[f.length-p.length].length-p[0].length:this.yylloc.first_column-c},this.options.ranges&&(this.yylloc.range=[_[0],_[0]+this.yyleng-c]),this.yyleng=this.yytext.length,this},"unput"),more:h(function(){return this._more=!0,this},"more"),reject:h(function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},"reject"),less:h(function(r){this.unput(this.match.slice(r))},"less"),pastInput:h(function(){var r=this.matched.substr(0,this.matched.length-this.match.length);return(r.length>20?"...":"")+r.substr(-20).replace(/\n/g,"")},"pastInput"),upcomingInput:h(function(){var r=this.match;return r.length<20&&(r+=this._input.substr(0,20-r.length)),(r.substr(0,20)+(r.length>20?"...":"")).replace(/\n/g,"")},"upcomingInput"),showPosition:h(function(){var r=this.pastInput(),c=Array(r.length+1).join("-");return r+this.upcomingInput()+`
`+c+"^"},"showPosition"),test_match:h(function(r,c){var p,f,_;if(this.options.backtrack_lexer&&(_={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges&&(_.yylloc.range=this.yylloc.range.slice(0))),f=r[0].match(/(?:\r\n?|\n).*/g),f&&(this.yylineno+=f.length),this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:f?f[f.length-1].length-f[f.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+r[0].length},this.yytext+=r[0],this.match+=r[0],this.matches=r,this.yyleng=this.yytext.length,this.options.ranges&&(this.yylloc.range=[this.offset,this.offset+=this.yyleng]),this._more=!1,this._backtrack=!1,this._input=this._input.slice(r[0].length),this.matched+=r[0],p=this.performAction.call(this,this.yy,this,c,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input&&(this.done=!1),p)return p;if(this._backtrack){for(var i in _)this[i]=_[i];return!1}return!1},"test_match"),next:h(function(){if(this.done)return this.EOF;this._input||(this.done=!0);var r,c,p,f;this._more||(this.yytext="",this.match="");for(var _=this._currentRules(),i=0;i<_.length;i++)if(p=this._input.match(this.rules[_[i]]),p&&(!c||p[0].length>c[0].length)){if(c=p,f=i,this.options.backtrack_lexer){if(r=this.test_match(p,_[i]),r!==!1)return r;if(this._backtrack){c=!1;continue}else return!1}else if(!this.options.flex)break}return c?(r=this.test_match(c,_[f]),r!==!1&&r):this._input===""?this.EOF:this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},"next"),lex:h(function(){return this.next()||this.lex()},"lex"),begin:h(function(r){this.conditionStack.push(r)},"begin"),popState:h(function(){return this.conditionStack.length-1>0?this.conditionStack.pop():this.conditionStack[0]},"popState"),_currentRules:h(function(){return this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1]?this.conditions[this.conditionStack[this.conditionStack.length-1]].rules:this.conditions.INITIAL.rules},"_currentRules"),topState:h(function(r){return r=this.conditionStack.length-1-Math.abs(r||0),r>=0?this.conditionStack[r]:"INITIAL"},"topState"),pushState:h(function(r){this.begin(r)},"pushState"),stateStackSize:h(function(){return this.conditionStack.length},"stateStackSize"),options:{"case-insensitive":!0},performAction:h(function(r,c,p,f){switch(p){case 0:return 38;case 1:return 40;case 2:return 39;case 3:return 44;case 4:return 51;case 5:return 52;case 6:return 53;case 7:return 54;case 8:break;case 9:break;case 10:return 5;case 11:break;case 12:break;case 13:break;case 14:break;case 15:return this.pushState("SCALE"),17;case 16:return 18;case 17:this.popState();break;case 18:return this.begin("acc_title"),33;case 19:return this.popState(),"acc_title_value";case 20:return this.begin("acc_descr"),35;case 21:return this.popState(),"acc_descr_value";case 22:this.begin("acc_descr_multiline");break;case 23:this.popState();break;case 24:return"acc_descr_multiline_value";case 25:return this.pushState("CLASSDEF"),41;case 26:return this.popState(),this.pushState("CLASSDEFID"),"DEFAULT_CLASSDEF_ID";case 27:return this.popState(),this.pushState("CLASSDEFID"),42;case 28:return this.popState(),43;case 29:return this.pushState("CLASS"),48;case 30:return this.popState(),this.pushState("CLASS_STYLE"),49;case 31:return this.popState(),50;case 32:return this.pushState("STYLE"),45;case 33:return this.popState(),this.pushState("STYLEDEF_STYLES"),46;case 34:return this.popState(),47;case 35:return this.pushState("SCALE"),17;case 36:return 18;case 37:this.popState();break;case 38:this.pushState("STATE");break;case 39:return this.popState(),c.yytext=c.yytext.slice(0,-8).trim(),25;case 40:return this.popState(),c.yytext=c.yytext.slice(0,-8).trim(),26;case 41:return this.popState(),c.yytext=c.yytext.slice(0,-10).trim(),27;case 42:return this.popState(),c.yytext=c.yytext.slice(0,-8).trim(),25;case 43:return this.popState(),c.yytext=c.yytext.slice(0,-8).trim(),26;case 44:return this.popState(),c.yytext=c.yytext.slice(0,-10).trim(),27;case 45:return 51;case 46:return 52;case 47:return 53;case 48:return 54;case 49:this.pushState("STATE_STRING");break;case 50:return this.pushState("STATE_ID"),"AS";case 51:return this.popState(),"ID";case 52:this.popState();break;case 53:return"STATE_DESCR";case 54:return 19;case 55:this.popState();break;case 56:return this.popState(),this.pushState("struct"),20;case 57:break;case 58:return this.popState(),21;case 59:break;case 60:return this.begin("NOTE"),29;case 61:return this.popState(),this.pushState("NOTE_ID"),59;case 62:return this.popState(),this.pushState("NOTE_ID"),60;case 63:this.popState(),this.pushState("FLOATING_NOTE");break;case 64:return this.popState(),this.pushState("FLOATING_NOTE_ID"),"AS";case 65:break;case 66:return"NOTE_TEXT";case 67:return this.popState(),"ID";case 68:return this.popState(),this.pushState("NOTE_TEXT"),24;case 69:return this.popState(),c.yytext=c.yytext.substr(2).trim(),31;case 70:return this.popState(),c.yytext=c.yytext.slice(0,-8).trim(),31;case 71:return 6;case 72:return 6;case 73:return 16;case 74:return 57;case 75:return 24;case 76:return c.yytext=c.yytext.trim(),14;case 77:return 15;case 78:return 28;case 79:return 58;case 80:return 5;case 81:return"INVALID"}},"anonymous"),rules:[/^(?:click\b)/i,/^(?:href\b)/i,/^(?:"[^"]*")/i,/^(?:default\b)/i,/^(?:.*direction\s+TB[^\n]*)/i,/^(?:.*direction\s+BT[^\n]*)/i,/^(?:.*direction\s+RL[^\n]*)/i,/^(?:.*direction\s+LR[^\n]*)/i,/^(?:%%(?!\{)[^\n]*)/i,/^(?:[^\}]%%[^\n]*)/i,/^(?:[\n]+)/i,/^(?:[\s]+)/i,/^(?:((?!\n)\s)+)/i,/^(?:#[^\n]*)/i,/^(?:%[^\n]*)/i,/^(?:scale\s+)/i,/^(?:\d+)/i,/^(?:\s+width\b)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:classDef\s+)/i,/^(?:DEFAULT\s+)/i,/^(?:\w+\s+)/i,/^(?:[^\n]*)/i,/^(?:class\s+)/i,/^(?:(\w+)+((,\s*\w+)*))/i,/^(?:[^\n]*)/i,/^(?:style\s+)/i,/^(?:[\w,]+\s+)/i,/^(?:[^\n]*)/i,/^(?:scale\s+)/i,/^(?:\d+)/i,/^(?:\s+width\b)/i,/^(?:state\s+)/i,/^(?:.*<<fork>>)/i,/^(?:.*<<join>>)/i,/^(?:.*<<choice>>)/i,/^(?:.*\[\[fork\]\])/i,/^(?:.*\[\[join\]\])/i,/^(?:.*\[\[choice\]\])/i,/^(?:.*direction\s+TB[^\n]*)/i,/^(?:.*direction\s+BT[^\n]*)/i,/^(?:.*direction\s+RL[^\n]*)/i,/^(?:.*direction\s+LR[^\n]*)/i,/^(?:["])/i,/^(?:\s*as\s+)/i,/^(?:[^\n\{]*)/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:[^\n\s\{]+)/i,/^(?:\n)/i,/^(?:\{)/i,/^(?:%%(?!\{)[^\n]*)/i,/^(?:\})/i,/^(?:[\n])/i,/^(?:note\s+)/i,/^(?:left of\b)/i,/^(?:right of\b)/i,/^(?:")/i,/^(?:\s*as\s*)/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:[^\n]*)/i,/^(?:\s*[^:\n\s\-]+)/i,/^(?:\s*:[^:\n;]+)/i,/^(?:[\s\S]*?end note\b)/i,/^(?:stateDiagram\s+)/i,/^(?:stateDiagram-v2\s+)/i,/^(?:hide empty description\b)/i,/^(?:\[\*\])/i,/^(?:[^:\n\s\-\{]+)/i,/^(?:\s*:(?:[^:\n;]|:[^:\n;])+)/i,/^(?:-->)/i,/^(?:--)/i,/^(?::::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{LINE:{rules:[12,13],inclusive:!1},struct:{rules:[12,13,25,29,32,38,45,46,47,48,57,58,59,60,74,75,76,77,78],inclusive:!1},FLOATING_NOTE_ID:{rules:[67],inclusive:!1},FLOATING_NOTE:{rules:[64,65,66],inclusive:!1},NOTE_TEXT:{rules:[69,70],inclusive:!1},NOTE_ID:{rules:[68],inclusive:!1},NOTE:{rules:[61,62,63],inclusive:!1},STYLEDEF_STYLEOPTS:{rules:[],inclusive:!1},STYLEDEF_STYLES:{rules:[34],inclusive:!1},STYLE_IDS:{rules:[],inclusive:!1},STYLE:{rules:[33],inclusive:!1},CLASS_STYLE:{rules:[31],inclusive:!1},CLASS:{rules:[30],inclusive:!1},CLASSDEFID:{rules:[28],inclusive:!1},CLASSDEF:{rules:[26,27],inclusive:!1},acc_descr_multiline:{rules:[23,24],inclusive:!1},acc_descr:{rules:[21],inclusive:!1},acc_title:{rules:[19],inclusive:!1},SCALE:{rules:[16,17,36,37],inclusive:!1},ALIAS:{rules:[],inclusive:!1},STATE_ID:{rules:[51],inclusive:!1},STATE_STRING:{rules:[52,53],inclusive:!1},FORK_STATE:{rules:[],inclusive:!1},STATE:{rules:[12,13,39,40,41,42,43,44,49,50,54,55,56],inclusive:!1},ID:{rules:[12,13],inclusive:!1},INITIAL:{rules:[0,1,2,3,4,5,6,7,8,9,10,11,13,14,15,18,20,22,25,29,32,35,38,56,60,71,72,73,74,75,76,77,79,80,81],inclusive:!0}}}})();function ot(){this.yy={}}return h(ot,"Parser"),ot.prototype=gt,gt.Parser=ot,new ot})();Et.parser=Et;var de=Et,ue="TB",Ft="TB",At="dir",V="state",K="root",Dt="relation",pe="classDef",ye="style",fe="applyClass",q="default",Yt="divider",Pt="fill:none",Gt="fill: #333",jt="c",Mt="markdown",zt="normal",kt="rect",Tt="rectWithTitle",ge="stateStart",Se="stateEnd",It="divider",Ot="roundedWithTitle",me="note",_e="noteGroup",Q="statediagram",be=`${Q}-state`,Ut="transition",ke="note",Te=`${Ut} note-edge`,Ee=`${Q}-${ke}`,De=`${Q}-cluster`,Ce=`${Q}-cluster-alt`,Wt="parent",Kt="note",xe="state",Ct="----",ve=`${Ct}${Kt}`,Nt=`${Ct}${Wt}`,Vt=h((t,e=Ft)=>{if(!t.doc)return e;let n=e;for(let s of t.doc)s.stmt==="dir"&&(n=s.value);return n},"getDir"),Le={getClasses:h(function(t,e){return e.db.getClasses()},"getClasses"),draw:h(async function(t,e,n,s){b.info("REF0:"),b.info("Drawing state diagram (v2)",e);let{securityLevel:u,state:l,layout:S}=N();s.db.extract(s.db.getRootDocV2());let m=s.db.getData(),a=Zt(e,u);m.type=s.type,m.layoutAlgorithm=S,m.nodeSpacing=l?.nodeSpacing||50,m.rankSpacing=l?.rankSpacing||50,m.markers=["barb"],m.diagramId=e,await te(m,a);try{(typeof s.db.getLinks=="function"?s.db.getLinks():new Map).forEach((g,v)=>{let E=typeof v=="string"?v:typeof v?.id=="string"?v.id:"";if(!E){b.warn("⚠️ Invalid or missing stateId from key:",JSON.stringify(v));return}let O=a.node()?.querySelectorAll("g"),D;if(O?.forEach(L=>{L.textContent?.trim()===E&&(D=L)}),!D){b.warn("⚠️ Could not find node matching text:",E);return}let d=D.parentNode;if(!d){b.warn("⚠️ Node has no parent, cannot wrap:",E);return}let T=document.createElementNS("http://www.w3.org/2000/svg","a"),I=g.url.replace(/^"+|"+$/g,"");if(T.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",I),T.setAttribute("target","_blank"),g.tooltip){let L=g.tooltip.replace(/^"+|"+$/g,"");T.setAttribute("title",L)}d.replaceChild(T,D),T.appendChild(D),b.info("🔗 Wrapped node in <a> tag for:",E,g.url)})}catch(g){b.error("❌ Error injecting clickable links:",g)}ee.insertTitle(a,"statediagramTitleText",l?.titleTopMargin??25,s.db.getDiagramTitle()),se(a,8,Q,l?.useMaxWidth??!0)},"draw"),getDir:Vt},yt=new Map,F=0;function ft(t="",e=0,n="",s=Ct){return`${xe}-${t}${n!==null&&n.length>0?`${s}${n}`:""}-${e}`}h(ft,"stateDomId");var $e=h((t,e,n,s,u,l,S,m)=>{b.trace("items",e),e.forEach(a=>{switch(a.stmt){case V:J(t,a,n,s,u,l,S,m);break;case q:J(t,a,n,s,u,l,S,m);break;case Dt:{J(t,a.state1,n,s,u,l,S,m),J(t,a.state2,n,s,u,l,S,m);let g={id:"edge"+F,start:a.state1.id,end:a.state2.id,arrowhead:"normal",arrowTypeEnd:"arrow_barb",style:Pt,labelStyle:"",label:M.sanitizeText(a.description??"",N()),arrowheadStyle:Gt,labelpos:jt,labelType:Mt,thickness:zt,classes:Ut,look:S};u.push(g),F++}break}})},"setupDoc"),wt=h((t,e=Ft)=>{let n=e;if(t.doc)for(let s of t.doc)s.stmt==="dir"&&(n=s.value);return n},"getDir");function X(t,e,n){if(!e.id||e.id==="</join></fork>"||e.id==="</choice>")return;e.cssClasses&&(Array.isArray(e.cssCompiledStyles)||(e.cssCompiledStyles=[]),e.cssClasses.split(" ").forEach(u=>{let l=n.get(u);l&&(e.cssCompiledStyles=[...e.cssCompiledStyles??[],...l.styles])}));let s=t.find(u=>u.id===e.id);s?Object.assign(s,e):t.push(e)}h(X,"insertOrUpdateNode");function Ht(t){return t?.classes?.join(" ")??""}h(Ht,"getClassesFromDbInfo");function Xt(t){return t?.styles??[]}h(Xt,"getStylesFromDbInfo");var J=h((t,e,n,s,u,l,S,m)=>{let a=e.id,g=n.get(a),v=Ht(g),E=Xt(g),O=N();if(b.info("dataFetcher parsedItem",e,g,E),a!=="root"){let D=kt;e.start===!0?D=ge:e.start===!1&&(D=Se),e.type!==q&&(D=e.type),yt.get(a)||yt.set(a,{id:a,shape:D,description:M.sanitizeText(a,O),cssClasses:`${v} ${be}`,cssStyles:E});let d=yt.get(a);e.description&&(Array.isArray(d.description)?(d.shape=Tt,d.description.push(e.description)):d.description?.length&&d.description.length>0?(d.shape=Tt,d.description===a?d.description=[e.description]:d.description=[d.description,e.description]):(d.shape=kt,d.description=e.description),d.description=M.sanitizeTextOrArray(d.description,O)),d.description?.length===1&&d.shape===Tt&&(d.type==="group"?d.shape=Ot:d.shape=kt),!d.type&&e.doc&&(b.info("Setting cluster for XCX",a,wt(e)),d.type="group",d.isGroup=!0,d.dir=wt(e),d.shape=e.type===Yt?It:Ot,d.cssClasses=`${d.cssClasses} ${De} ${l?Ce:""}`);let T={labelStyle:"",shape:d.shape,label:d.description,cssClasses:d.cssClasses,cssCompiledStyles:[],cssStyles:d.cssStyles,id:a,dir:d.dir,domId:ft(a,F),type:d.type,isGroup:d.type==="group",padding:8,rx:10,ry:10,look:S,labelType:"markdown"};if(T.shape===It&&(T.label=""),t&&t.id!=="root"&&(b.trace("Setting node ",a," to be child of its parent ",t.id),T.parentId=t.id),T.centerLabel=!0,e.note){let I={labelStyle:"",shape:me,label:e.note.text,labelType:"markdown",cssClasses:Ee,cssStyles:[],cssCompiledStyles:[],id:a+ve+"-"+F,domId:ft(a,F,Kt),type:d.type,isGroup:d.type==="group",padding:O.flowchart?.padding,look:S,position:e.note.position},L=a+Nt,Y={labelStyle:"",shape:_e,label:e.note.text,cssClasses:d.cssClasses,cssStyles:[],id:a+Nt,domId:ft(a,F,Wt),type:"group",isGroup:!0,padding:16,look:S,position:e.note.position};F++,Y.id=L,I.parentId=L,X(s,Y,m),X(s,I,m),X(s,T,m);let R=a,B=I.id;e.note.position==="left of"&&(R=I.id,B=a),u.push({id:R+"-"+B,start:R,end:B,arrowhead:"none",arrowTypeEnd:"",style:Pt,labelStyle:"",classes:Te,arrowheadStyle:Gt,labelpos:jt,labelType:Mt,thickness:zt,look:S})}else X(s,T,m)}e.doc&&(b.trace("Adding nodes children "),$e(e,e.doc,n,s,u,!l,S,m))},"dataFetcher"),Ae=h(()=>{yt.clear(),F=0},"reset"),C={START_NODE:"[*]",START_TYPE:"start",END_NODE:"[*]",END_TYPE:"end",COLOR_KEYWORD:"color",FILL_KEYWORD:"fill",BG_FILL:"bgFill",STYLECLASS_SEP:","},Rt=h(()=>new Map,"newClassesList"),Bt=h(()=>({relations:[],states:new Map,documents:{}}),"newDoc"),pt=h(t=>JSON.parse(JSON.stringify(t)),"clone"),Ie=class{constructor(t){this.version=t,this.nodes=[],this.edges=[],this.rootDoc=[],this.classes=Rt(),this.documents={root:Bt()},this.currentDocument=this.documents.root,this.startEndCount=0,this.dividerCnt=0,this.links=new Map,this.getAccTitle=ie,this.setAccTitle=re,this.getAccDescription=ae,this.setAccDescription=ne,this.setDiagramTitle=oe,this.getDiagramTitle=le,this.clear(),this.setRootDoc=this.setRootDoc.bind(this),this.getDividerId=this.getDividerId.bind(this),this.setDirection=this.setDirection.bind(this),this.trimColon=this.trimColon.bind(this)}static{h(this,"StateDB")}static{this.relationType={AGGREGATION:0,EXTENSION:1,COMPOSITION:2,DEPENDENCY:3}}extract(t){this.clear(!0);for(let s of Array.isArray(t)?t:t.doc)switch(s.stmt){case V:this.addState(s.id.trim(),s.type,s.doc,s.description,s.note);break;case Dt:this.addRelation(s.state1,s.state2,s.description);break;case pe:this.addStyleClass(s.id.trim(),s.classes);break;case ye:this.handleStyleDef(s);break;case fe:this.setCssClass(s.id.trim(),s.styleClass);break;case"click":this.addLink(s.id,s.url,s.tooltip);break}let e=this.getStates(),n=N();Ae(),J(void 0,this.getRootDocV2(),e,this.nodes,this.edges,!0,n.look,this.classes);for(let s of this.nodes)if(Array.isArray(s.label)){if(s.description=s.label.slice(1),s.isGroup&&s.description.length>0)throw Error(`Group nodes can only have label. Remove the additional description for node [${s.id}]`);s.label=s.label[0]}}handleStyleDef(t){let e=t.id.trim().split(","),n=t.styleClass.split(",");for(let s of e){let u=this.getState(s);if(!u){let l=s.trim();this.addState(l),u=this.getState(l)}u&&(u.styles=n.map(l=>l.replace(/;/g,"")?.trim()))}}setRootDoc(t){b.info("Setting root doc",t),this.rootDoc=t,this.version===1?this.extract(t):this.extract(this.getRootDocV2())}docTranslator(t,e,n){if(e.stmt===Dt){this.docTranslator(t,e.state1,!0),this.docTranslator(t,e.state2,!1);return}if(e.stmt===V&&(e.id===C.START_NODE?(e.id=t.id+(n?"_start":"_end"),e.start=n):e.id=e.id.trim()),e.stmt!==K&&e.stmt!==V||!e.doc)return;let s=[],u=[];for(let l of e.doc)if(l.type===Yt){let S=pt(l);S.doc=pt(u),s.push(S),u=[]}else u.push(l);if(s.length>0&&u.length>0){let l={stmt:V,id:ce(),type:"divider",doc:pt(u)};s.push(pt(l)),e.doc=s}e.doc.forEach(l=>this.docTranslator(e,l,!0))}getRootDocV2(){return this.docTranslator({id:K,stmt:K},{id:K,stmt:K,doc:this.rootDoc},!0),{id:K,doc:this.rootDoc}}addState(t,e=q,n=void 0,s=void 0,u=void 0,l=void 0,S=void 0,m=void 0){let a=t?.trim();if(!this.currentDocument.states.has(a))b.info("Adding state ",a,s),this.currentDocument.states.set(a,{stmt:V,id:a,descriptions:[],type:e,doc:n,note:u,classes:[],styles:[],textStyles:[]});else{let g=this.currentDocument.states.get(a);if(!g)throw Error(`State not found: ${a}`);g.doc||=n,g.type||=e}if(s&&(b.info("Setting state description",a,s),(Array.isArray(s)?s:[s]).forEach(g=>this.addDescription(a,g.trim()))),u){let g=this.currentDocument.states.get(a);if(!g)throw Error(`State not found: ${a}`);g.note=u,g.note.text=M.sanitizeText(g.note.text,N())}l&&(b.info("Setting state classes",a,l),(Array.isArray(l)?l:[l]).forEach(g=>this.setCssClass(a,g.trim()))),S&&(b.info("Setting state styles",a,S),(Array.isArray(S)?S:[S]).forEach(g=>this.setStyle(a,g.trim()))),m&&(b.info("Setting state styles",a,S),(Array.isArray(m)?m:[m]).forEach(g=>this.setTextStyle(a,g.trim())))}clear(t){this.nodes=[],this.edges=[],this.documents={root:Bt()},this.currentDocument=this.documents.root,this.startEndCount=0,this.classes=Rt(),t||(this.links=new Map,he())}getState(t){return this.currentDocument.states.get(t)}getStates(){return this.currentDocument.states}logDocuments(){b.info("Documents = ",this.documents)}getRelations(){return this.currentDocument.relations}addLink(t,e,n){this.links.set(t,{url:e,tooltip:n}),b.warn("Adding link",t,e,n)}getLinks(){return this.links}startIdIfNeeded(t=""){return t===C.START_NODE?(this.startEndCount++,`${C.START_TYPE}${this.startEndCount}`):t}startTypeIfNeeded(t="",e=q){return t===C.START_NODE?C.START_TYPE:e}endIdIfNeeded(t=""){return t===C.END_NODE?(this.startEndCount++,`${C.END_TYPE}${this.startEndCount}`):t}endTypeIfNeeded(t="",e=q){return t===C.END_NODE?C.END_TYPE:e}addRelationObjs(t,e,n=""){let s=this.startIdIfNeeded(t.id.trim()),u=this.startTypeIfNeeded(t.id.trim(),t.type),l=this.startIdIfNeeded(e.id.trim()),S=this.startTypeIfNeeded(e.id.trim(),e.type);this.addState(s,u,t.doc,t.description,t.note,t.classes,t.styles,t.textStyles),this.addState(l,S,e.doc,e.description,e.note,e.classes,e.styles,e.textStyles),this.currentDocument.relations.push({id1:s,id2:l,relationTitle:M.sanitizeText(n,N())})}addRelation(t,e,n){if(typeof t=="object"&&typeof e=="object")this.addRelationObjs(t,e,n);else if(typeof t=="string"&&typeof e=="string"){let s=this.startIdIfNeeded(t.trim()),u=this.startTypeIfNeeded(t),l=this.endIdIfNeeded(e.trim()),S=this.endTypeIfNeeded(e);this.addState(s,u),this.addState(l,S),this.currentDocument.relations.push({id1:s,id2:l,relationTitle:n?M.sanitizeText(n,N()):void 0})}}addDescription(t,e){let n=this.currentDocument.states.get(t),s=e.startsWith(":")?e.replace(":","").trim():e;n?.descriptions?.push(M.sanitizeText(s,N()))}cleanupLabel(t){return t.startsWith(":")?t.slice(2).trim():t.trim()}getDividerId(){return this.dividerCnt++,`divider-id-${this.dividerCnt}`}addStyleClass(t,e=""){this.classes.has(t)||this.classes.set(t,{id:t,styles:[],textStyles:[]});let n=this.classes.get(t);e&&n&&e.split(C.STYLECLASS_SEP).forEach(s=>{let u=s.replace(/([^;]*);/,"$1").trim();if(RegExp(C.COLOR_KEYWORD).exec(s)){let l=u.replace(C.FILL_KEYWORD,C.BG_FILL).replace(C.COLOR_KEYWORD,C.FILL_KEYWORD);n.textStyles.push(l)}n.styles.push(u)})}getClasses(){return this.classes}setCssClass(t,e){t.split(",").forEach(n=>{let s=this.getState(n);if(!s){let u=n.trim();this.addState(u),s=this.getState(u)}s?.classes?.push(e)})}setStyle(t,e){this.getState(t)?.styles?.push(e)}setTextStyle(t,e){this.getState(t)?.textStyles?.push(e)}getDirectionStatement(){return this.rootDoc.find(t=>t.stmt===At)}getDirection(){return this.getDirectionStatement()?.value??ue}setDirection(t){let e=this.getDirectionStatement();e?e.value=t:this.rootDoc.unshift({stmt:At,value:t})}trimColon(t){return t.startsWith(":")?t.slice(1).trim():t.trim()}getData(){let t=N();return{nodes:this.nodes,edges:this.edges,other:{},config:t,direction:Vt(this.getRootDocV2())}}getConfig(){return N().state}},Oe=h(t=>`
defs #statediagram-barbEnd {
    fill: ${t.transitionColor};
    stroke: ${t.transitionColor};
  }
g.stateGroup text {
  fill: ${t.nodeBorder};
  stroke: none;
  font-size: 10px;
}
g.stateGroup text {
  fill: ${t.textColor};
  stroke: none;
  font-size: 10px;

}
g.stateGroup .state-title {
  font-weight: bolder;
  fill: ${t.stateLabelColor};
}

g.stateGroup rect {
  fill: ${t.mainBkg};
  stroke: ${t.nodeBorder};
}

g.stateGroup line {
  stroke: ${t.lineColor};
  stroke-width: 1;
}

.transition {
  stroke: ${t.transitionColor};
  stroke-width: 1;
  fill: none;
}

.stateGroup .composit {
  fill: ${t.background};
  border-bottom: 1px
}

.stateGroup .alt-composit {
  fill: #e0e0e0;
  border-bottom: 1px
}

.state-note {
  stroke: ${t.noteBorderColor};
  fill: ${t.noteBkgColor};

  text {
    fill: ${t.noteTextColor};
    stroke: none;
    font-size: 10px;
  }
}

.stateLabel .box {
  stroke: none;
  stroke-width: 0;
  fill: ${t.mainBkg};
  opacity: 0.5;
}

.edgeLabel .label rect {
  fill: ${t.labelBackgroundColor};
  opacity: 0.5;
}
.edgeLabel {
  background-color: ${t.edgeLabelBackground};
  p {
    background-color: ${t.edgeLabelBackground};
  }
  rect {
    opacity: 0.5;
    background-color: ${t.edgeLabelBackground};
    fill: ${t.edgeLabelBackground};
  }
  text-align: center;
}
.edgeLabel .label text {
  fill: ${t.transitionLabelColor||t.tertiaryTextColor};
}
.label div .edgeLabel {
  color: ${t.transitionLabelColor||t.tertiaryTextColor};
}

.stateLabel text {
  fill: ${t.stateLabelColor};
  font-size: 10px;
  font-weight: bold;
}

.node circle.state-start {
  fill: ${t.specialStateColor};
  stroke: ${t.specialStateColor};
}

.node .fork-join {
  fill: ${t.specialStateColor};
  stroke: ${t.specialStateColor};
}

.node circle.state-end {
  fill: ${t.innerEndBackground};
  stroke: ${t.background};
  stroke-width: 1.5
}
.end-state-inner {
  fill: ${t.compositeBackground||t.background};
  // stroke: ${t.background};
  stroke-width: 1.5
}

.node rect {
  fill: ${t.stateBkg||t.mainBkg};
  stroke: ${t.stateBorder||t.nodeBorder};
  stroke-width: 1px;
}
.node polygon {
  fill: ${t.mainBkg};
  stroke: ${t.stateBorder||t.nodeBorder};;
  stroke-width: 1px;
}
#statediagram-barbEnd {
  fill: ${t.lineColor};
}

.statediagram-cluster rect {
  fill: ${t.compositeTitleBackground};
  stroke: ${t.stateBorder||t.nodeBorder};
  stroke-width: 1px;
}

.cluster-label, .nodeLabel {
  color: ${t.stateLabelColor};
  // line-height: 1;
}

.statediagram-cluster rect.outer {
  rx: 5px;
  ry: 5px;
}
.statediagram-state .divider {
  stroke: ${t.stateBorder||t.nodeBorder};
}

.statediagram-state .title-state {
  rx: 5px;
  ry: 5px;
}
.statediagram-cluster.statediagram-cluster .inner {
  fill: ${t.compositeBackground||t.background};
}
.statediagram-cluster.statediagram-cluster-alt .inner {
  fill: ${t.altBackground?t.altBackground:"#efefef"};
}

.statediagram-cluster .inner {
  rx:0;
  ry:0;
}

.statediagram-state rect.basic {
  rx: 5px;
  ry: 5px;
}
.statediagram-state rect.divider {
  stroke-dasharray: 10,10;
  fill: ${t.altBackground?t.altBackground:"#efefef"};
}

.note-edge {
  stroke-dasharray: 5;
}

.statediagram-note rect {
  fill: ${t.noteBkgColor};
  stroke: ${t.noteBorderColor};
  stroke-width: 1px;
  rx: 0;
  ry: 0;
}
.statediagram-note rect {
  fill: ${t.noteBkgColor};
  stroke: ${t.noteBorderColor};
  stroke-width: 1px;
  rx: 0;
  ry: 0;
}

.statediagram-note text {
  fill: ${t.noteTextColor};
}

.statediagram-note .nodeLabel {
  color: ${t.noteTextColor};
}
.statediagram .edgeLabel {
  color: red; // ${t.noteTextColor};
}

#dependencyStart, #dependencyEnd {
  fill: ${t.lineColor};
  stroke: ${t.lineColor};
  stroke-width: 1;
}

.statediagramTitleText {
  text-anchor: middle;
  font-size: 18px;
  fill: ${t.textColor};
}
`,"getStyles"),Ne={parser:de,get db(){return new Ie(2)},renderer:Le,styles:Oe,init:h(t=>{t.state||={},t.state.arrowMarkerAbsolute=t.arrowMarkerAbsolute},"init")};const Re=Object.freeze(Object.defineProperty({__proto__:null,diagram:Ne},Symbol.toStringTag,{value:"Module"}));export{de as _,Re as s,Ie as v,Oe as y};
