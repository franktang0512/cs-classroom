/* ================= 教學用迷你 Java 直譯器 =================
   把程式每一步的狀態錄成快照：目前的行、Stack（方法與變數）、Heap（物件）、輸出、說明。
   只支援 AP CSA 會用到的部分：int、double、boolean、char、String、陣列、二維陣列、ArrayList、
   類別（欄位、建構子、方法、static、this、super、繼承、抽象類別、介面、多型）、遞迴。
   沒有寫 class 的程式片段，會自動包進 main 裡執行。
   說明一律寫成 {zh, en}，切換語言不用重跑。 */
(function(){
'use strict';
const LIMIT0=3000,DEPTH=150;
const Z=(zh,en)=>({zh,en:en??zh});
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const C=s=>`<code>${esc(s)}</code>`;
const CE=(pos,zh,en)=>({cerr:true,pos,msg:Z(zh,en)});
const JX=(type,jmsg,zh,en)=>({jex:true,type,jmsg,msg:Z(zh,en)});
const LIM={lim:true};
const KW=new Set('abstract boolean break case catch char class continue default do double else extends final finally float for if implements import instanceof int interface long new null package private protected public return short static super switch this throw throws try void while true false byte'.split(' '));
const PRIMS=new Set(['int','double','boolean','char']);
const NUM=new Set(['int','double','char']);
const WRAP={Integer:'int',Double:'double',Boolean:'boolean',Character:'char'};
const base=t=>t.replace(/(\[\])+$/,'').replace(/<.*>$/,'');
const elemT=t=>t.endsWith('[]')?t.slice(0,-2):null;
const targ=t=>{const m=/^\w+<(.+)>$/.exec(t);return m&&m[1]?m[1]:'Object'};
const I=v=>({t:'int',v}),D=v=>({t:'double',v}),B=v=>({t:'boolean',v}),CH=v=>({t:'char',v});
const NUL={t:'null'},VOID={t:'void'},R=id=>({t:'ref',id});
const defVal=t=>t==='int'?I(0):t==='double'?D(0):t==='boolean'?B(false):t==='char'?CH(0):NUL;
const hash=id=>((0x1b6d3586+id*0x2c1b3c6d)>>>0).toString(16);
function fmtD(x){
  if(Number.isNaN(x))return'NaN';if(!isFinite(x))return x>0?'Infinity':'-Infinity';
  if(x===0)return Object.is(x,-0)?'-0.0':'0.0';
  const a=Math.abs(x);
  if(a>=1e-3&&a<1e7){const s=String(x);return/[.e]/.test(s)?s:s+'.0'}
  let[m,e]=x.toExponential().split('e');if(!m.includes('.'))m+='.0';return m+'E'+(+e);
}
function charLit(c){const s=String.fromCharCode(c);return c===10?"'\\n'":c===9?"'\\t'":c===0?"'\\u0000'":`'${s}'`}
const unesc=c=>({n:'\n',t:'\t','"':'"',"'":"'",'\\':'\\','0':'\0',r:'\r',b:'\b'})[c]??c;

/* ---------- 斷詞 ---------- */
function lex(src){
  const out=[];let i=0,line=1;const n=src.length;
  const OPS=['==','!=','<=','>=','&&','||','++','--','+=','-=','*=','/=','%=','->','::'];
  while(i<n){
    const c=src[i];
    if(c==='\n'){line++;i++;continue}
    if(/\s/.test(c)){i++;continue}
    if(c==='/'&&src[i+1]==='/'){while(i<n&&src[i]!=='\n')i++;continue}
    if(c==='/'&&src[i+1]==='*'){const s=i;i+=2;while(i<n&&!(src[i]==='*'&&src[i+1]==='/')){if(src[i]==='\n')line++;i++}
      if(i>=n)throw CE(s,'註解 /* 沒有用 */ 結束','The comment /* is never closed with */');i+=2;continue}
    const s=i;
    if(/[A-Za-z_$]/.test(c)){while(i<n&&/[\w$]/.test(src[i]))i++;const w=src.slice(s,i);out.push({t:KW.has(w)?'kw':'id',v:w,s,e:i,line});continue}
    if(/\d/.test(c)||(c==='.'&&/\d/.test(src[i+1]||''))){
      let d=false;
      if(c==='0'&&/[xX]/.test(src[i+1]||'')){i+=2;while(/[\da-fA-F_]/.test(src[i]||''))i++;out.push({t:'num',v:parseInt(src.slice(s+2,i).replace(/_/g,''),16),d:false,s,e:i,line});continue}
      while(/[\d_]/.test(src[i]||''))i++;
      if(src[i]==='.'&&/\d/.test(src[i+1]||'')){d=true;i++;while(/[\d_]/.test(src[i]||''))i++}
      else if(src[i]==='.'&&!/[A-Za-z_]/.test(src[i+1]||'')){d=true;i++}
      if(/[eE]/.test(src[i]||'')&&/[\d+-]/.test(src[i+1]||'')){d=true;i++;if(/[+-]/.test(src[i]))i++;while(/\d/.test(src[i]||''))i++}
      const txt=src.slice(s,i).replace(/_/g,'');
      if(/[dDfF]/.test(src[i]||'')){d=true;i++}else if(/[lL]/.test(src[i]||''))throw CE(s,'這個網頁不支援 long，請用 int','long is not supported on this page; use int');
      const v=Number(txt);
      if(!d&&v>2147483648)throw CE(s,`整數 ${txt} 太大了，int 最大只到 2147483647`,`The integer ${txt} is too large; an int can be at most 2147483647`);
      out.push({t:'num',v,d,s,e:i,line});continue}
    if(c==='"'){i++;let v='';
      while(i<n&&src[i]!=='"'){if(src[i]==='\n')throw CE(s,'字串少了結尾的雙引號 "','The string is missing its closing double quote "');if(src[i]==='\\'){i++;v+=unesc(src[i])}else v+=src[i];i++}
      if(i>=n)throw CE(s,'字串少了結尾的雙引號 "','The string is missing its closing double quote "');
      i++;out.push({t:'str',v,s,e:i,line});continue}
    if(c==="'"){i++;let v;if(src[i]==='\\'){i++;v=unesc(src[i])}else v=src[i];i++;
      if(src[i]!=="'")throw CE(s,"char 要用單引號包住剛好一個字，例如 'a'；字串要用雙引號","A char holds exactly one character in single quotes, like 'a'; strings use double quotes");
      i++;out.push({t:'chr',v:(v||'\0').charCodeAt(0),s,e:i,line});continue}
    const op=OPS.find(o=>src.startsWith(o,i));
    if(op){if(op==='->'||op==='::')throw CE(s,'這個網頁不支援 lambda（->）和 ::','Lambdas (->) and :: are not supported on this page');i+=op.length;out.push({t:'op',v:op,s,e:i,line});continue}
    if('+-*/%=<>!&|^~?:;,.(){}[]@'.includes(c)){i++;out.push({t:'op',v:c,s,e:i,line});continue}
    throw CE(s,`看不懂的符號 ${c}`,`Unexpected character ${c}`);
  }
  out.push({t:'eof',v:'',s:n,e:n,line});
  return out;
}

/* ---------- 語法分析 ---------- */
function parse(src){
  const tk=lex(src);let p=0;
  const peek=(o=0)=>tk[Math.min(p+o,tk.length-1)];
  const is=(v,o=0)=>{const t=peek(o);return(t.t==='op'||t.t==='kw')&&t.v===v};
  const next=()=>tk[Math.min(p++,tk.length-1)];
  const prev=()=>tk[Math.max(p-1,0)];
  const expect=(v,zh,en)=>{if(!is(v)){const t=peek();
      if(t.t==='eof')throw CE(t.s,`程式好像沒寫完：這裡應該要有 ${v}`,`The program seems unfinished: expected ${v}`);
      throw CE(t.s,zh||`這裡應該要有 ${v}，但看到的是 ${t.v}`,en||`Expected ${v} here but found ${t.v}`)}return next()};
  const semi=()=>{if(!is(';'))throw CE(prev().e,'這一行最後少了分號 ;','Missing a semicolon ; at the end of this statement');return next()};
  const ident=()=>{const t=peek();if(t.t!=='id')throw CE(t.s,t.t==='eof'?'程式好像沒寫完':`這裡應該要有一個名字，但看到的是 ${t.v}`,t.t==='eof'?'The program seems unfinished':`Expected a name here but found ${t.v}`);return next()};
  const many=(f)=>{const a=[f()];while(is(',')){next();a.push(f())}return a};

  function typeArgs(){expect('<');if(is('>')){next();return'<>'}const a=many(parseType);expect('>');return'<'+a.join(', ')+'>'}
  function parseType(){
    const t=peek();let name;
    if(t.t==='kw'&&(PRIMS.has(t.v)||t.v==='void')){next();name=t.v}
    else if(t.t==='kw'&&['long','float','short','byte'].includes(t.v))throw CE(t.s,`這個網頁不支援 ${t.v}，請用 int 或 double`,`${t.v} is not supported on this page; use int or double`);
    else if(t.t==='id'){next();name=t.v;while(is('.')&&peek(1).t==='id'){next();name=next().v}if(is('<'))name+=typeArgs()}
    else throw CE(t.s,'這裡應該是一個型別','Expected a type here');
    while(is('[')&&is(']',1)){next();next();name+='[]'}
    return name;
  }
  function tryType(){const save=p;try{return parseType()}catch(e){if(e.cerr){p=save;return null}throw e}}
  function declStart(){const save=p;if(is('final'))next();const ty=tryType();const ok=ty&&peek().t==='id'&&(is('=',1)||is(';',1)||is(',',1)||is(':',1));p=save;return!!ok}

  /* 敘述 */
  function block(){const o=expect('{');const body=[];
    while(!is('}')){if(peek().t==='eof')throw CE(o.s,'這個 { 少了對應的右大括號 }','This { is missing its closing brace }');body.push(stmt())}
    const c=next();return{k:'block',body,s:o.s,e:c.e,line:o.line,endLine:c.line}}
  function declNoSemi(){const t=peek();let fin=false;if(is('final')){next();fin=true}
    const type=parseType();if(type==='void')throw CE(t.s,'變數不能是 void','A variable cannot be void');
    const vars=many(()=>{const nm=ident();let init=null;if(is('=')){next();init=is('{')?arrInit(type):expr()}return{name:nm.v,init,s:nm.s}});
    return{k:'decl',type,vars,fin,s:t.s,e:prev().e,line:t.line}}
  function stmt(){
    const t=peek();
    if(is('{'))return block();
    if(is(';')){next();return{k:'empty',s:t.s,e:t.e,line:t.line}}
    if(is('if')){next();expect('(');const c=expr();const r=expect(')');const a=stmt();let b=null;if(is('else')){next();b=stmt()}return{k:'if',c,a,b,s:t.s,e:r.e,line:t.line}}
    if(is('while')){next();expect('(');const c=expr();const r=expect(')');const body=stmt();return{k:'while',c,body,s:t.s,e:r.e,line:t.line}}
    if(is('do')){next();const body=stmt();const w=expect('while');expect('(');const c=expr();expect(')');semi();return{k:'do',body,c,s:t.s,e:prev().e,line:t.line,wline:w.line}}
    if(is('for')){next();expect('(');
      const save=p;if(is('final'))next();const ty=tryType();
      if(ty&&peek().t==='id'&&is(':',1)){const nm=next();next();const x=expr();const r=expect(')');const body=stmt();return{k:'foreach',type:ty,name:nm.v,x,body,s:t.s,e:r.e,line:t.line}}
      p=save;let init=[];
      if(!is(';')){if(declStart())init=[declNoSemi()];else init=many(()=>{const x=expr();return{k:'expr',x,s:x.s,e:x.e,line:t.line}})}
      expect(';');const c=is(';')?null:expr();expect(';');
      const upd=is(')')?[]:many(expr);const r=expect(')');const body=stmt();
      return{k:'for',init,c,upd,body,s:t.s,e:r.e,line:t.line}}
    if(is('return')){next();const x=is(';')?null:expr();semi();return{k:'ret',x,s:t.s,e:prev().e,line:t.line}}
    if(is('break')){next();semi();return{k:'brk',s:t.s,e:prev().e,line:t.line}}
    if(is('continue')){next();semi();return{k:'cnt',s:t.s,e:prev().e,line:t.line}}
    if(is('throw')){next();const x=expr();semi();return{k:'throw',x,s:t.s,e:prev().e,line:t.line}}
    if(is('switch')||is('try')||is('catch'))throw CE(t.s,`這個網頁還沒有支援 ${t.v}`,`${t.v} is not supported on this page yet`);
    if(is('class')||is('interface')||is('public')||is('private')||is('static'))throw CE(t.s,'類別和方法要寫在最外層，不能寫在方法裡面','Classes and methods must be written at the top level, not inside a method');
    if(declStart()){const d=declNoSemi();semi();return d}
    const x=expr();semi();
    if(!['asg','pre','post','call','new','ctorcall'].includes(x.k))throw CE(x.s,'這不是一個完整的敘述：算出來的值沒有存起來，也沒有用到','This is not a statement: the value is computed but never stored or used');
    return{k:'expr',x,s:t.s,e:prev().e,line:t.line}
  }
  function arrInit(type){const o=expect('{');const et=elemT(type);
    if(!et)throw CE(o.s,'只有陣列可以用 { } 給初始值',"Only arrays can be initialised with { }");
    const items=[];while(!is('}')){items.push(is('{')?arrInit(et):expr());if(!is(','))break;next()}
    const c=expect('}');return{k:'arrlit',type,items,s:o.s,e:c.e}}

  /* 運算式 */
  function expr(){return assign()}
  function assign(){const l=cond();
    if(peek().t==='op'&&['=','+=','-=','*=','/=','%='].includes(peek().v)){const op=next().v;
      if(!['name','fld','idx'].includes(l.k))throw CE(l.s,'等號左邊要是一個變數（或欄位、陣列的一格）','The left side of = must be a variable, field or array element');
      const r=assign();return{k:'asg',op,t:l,x:r,s:l.s,e:r.e}}
    return l}
  function cond(){const c=or();if(is('?')){next();const a=assign();expect(':');const b=cond();return{k:'cond',c,a,b,s:c.s,e:b.e}}return c}
  const binL=(sub,ops)=>()=>{let l=sub();while(peek().t==='op'&&ops.includes(peek().v)){const op=next().v;const r=sub();l={k:'bin',op,a:l,b:r,s:l.s,e:r.e}}return l};
  const mul=binL(unary,['*','/','%']),add=binL(mul,['+','-']);
  function rel(){let l=add();for(;;){
    if(peek().t==='op'&&['<','>','<=','>='].includes(peek().v)){const op=next().v;const r=add();l={k:'bin',op,a:l,b:r,s:l.s,e:r.e}}
    else if(is('instanceof')){next();const ty=parseType();l={k:'inst',x:l,type:ty,s:l.s,e:prev().e}}
    else return l}}
  const eq=binL(rel,['==','!=']),and=binL(eq,['&&']),or=binL(and,['||']);
  function unary(){const t=peek();
    if(t.t==='op'&&(t.v==='++'||t.v==='--')){next();const x=unary();return{k:'pre',op:t.v,x,s:t.s,e:x.e}}
    if(t.t==='op'&&(t.v==='-'||t.v==='+'||t.v==='!')){next();const x=unary();
      if(t.v==='-'&&x.k==='lit'&&(x.val.t==='int'||x.val.t==='double'))return{k:'lit',val:{t:x.val.t,v:-x.val.v},s:t.s,e:x.e};
      return{k:'un',op:t.v,x,s:t.s,e:x.e}}
    if(t.t==='op'&&(t.v==='&'||t.v==='|'||t.v==='~'||t.v==='^'))throw CE(t.s,`這個網頁不支援位元運算 ${t.v}`,`The bitwise operator ${t.v} is not supported on this page`);
    if(is('(')){const save=p;next();const ty=tryType();
      if(ty&&is(')')){const af=peek(1);
        const prim=PRIMS.has(ty)||ty==='String';
        if(prim&&!(af.t==='op'&&[')',';',',','+','*','/','%','=','<','>'].includes(af.v))||(!prim&&(af.t==='id'||af.t==='str'||af.t==='num'||(af.t==='kw'&&['this','new','super','null'].includes(af.v))||(af.t==='op'&&af.v==='(')))){
          next();const x=unary();return{k:'cast',type:ty,x,s:t.s,e:x.e}}}
      p=save}
    return postfix(primary())}
  function args(){expect('(');const a=is(')')?[]:many(expr);expect(')');return a}
  function postfix(x){for(;;){
    if(is('.')){next();const n=ident();
      if(is('('))x={k:'call',o:x,n:n.v,args:args(),s:x.s,e:prev().e};
      else x={k:'fld',o:x,n:n.v,s:x.s,e:n.e}}
    else if(is('[')){next();const i=expr();const r=expect(']');x={k:'idx',o:x,i,s:x.s,e:r.e}}
    else if(peek().t==='op'&&(peek().v==='++'||peek().v==='--')){const op=next();x={k:'post',op:op.v,x,s:x.s,e:op.e}}
    else return x}}
  function primary(){const t=peek();
    if(t.t==='num'){next();return{k:'lit',val:t.d?D(t.v):I(t.v),s:t.s,e:t.e}}
    if(t.t==='str'){next();return{k:'lit',val:{t:'String',v:t.v},s:t.s,e:t.e}}
    if(t.t==='chr'){next();return{k:'lit',val:CH(t.v),s:t.s,e:t.e}}
    if(is('true')||is('false')){next();return{k:'lit',val:B(t.v==='true'),s:t.s,e:t.e}}
    if(is('null')){next();return{k:'lit',val:NUL,s:t.s,e:t.e}}
    if(is('this')){next();if(is('('))return{k:'ctorcall',which:'this',args:args(),s:t.s,e:prev().e};return{k:'this',s:t.s,e:t.e}}
    if(is('super')){next();if(is('('))return{k:'ctorcall',which:'super',args:args(),s:t.s,e:prev().e};
      expect('.');const n=ident();if(is('('))return{k:'call',o:null,sup:true,n:n.v,args:args(),s:t.s,e:prev().e};
      return{k:'fld',o:{k:'this',s:t.s,e:t.e},n:n.v,s:t.s,e:n.e}}
    if(is('new'))return newExpr();
    if(is('(')){next();const x=expr();const r=expect(')');return{k:'par',x,s:t.s,e:r.e}}
    if(t.t==='id'&&t.v==='java'&&is('.',1)){next();while(is('.')&&peek(1).t==='id'&&/^[a-z]/.test(peek(1).v)&&is('.',2)){next();next()}next();const c=peek();if(c.t!=='id')throw CE(c.s,'這裡應該是類別名稱','Expected a class name here');next();return{k:'name',n:c.v,s:t.s,e:c.e}}
    if(t.t==='id'){next();if(is('('))return{k:'call',o:null,n:t.v,args:args(),s:t.s,e:prev().e};return{k:'name',n:t.v,s:t.s,e:t.e}}
    if(t.t==='eof')throw CE(t.s,'程式好像沒寫完','The program seems unfinished');
    throw CE(t.s,`這裡不應該出現 ${t.v}`,`Unexpected ${t.v} here`)}
  function newExpr(){const t=next();const tt=peek();let b;
    if(tt.t==='kw'&&PRIMS.has(tt.v)){next();b=tt.v}
    else{b=ident().v;while(is('.')&&peek(1).t==='id'){next();b=next().v}if(is('<'))b+=typeArgs()}
    if(is('[')){const dims=[];let extra=0;
      while(is('[')){next();if(is(']')){next();extra++}else{if(extra)throw CE(peek().s,'陣列大小要從左邊開始寫','Array sizes must be given from the left');dims.push(expr());expect(']')}}
      const type=b+'[]'.repeat(dims.length+extra);
      if(!dims.length){if(!is('{'))throw CE(peek().s,'要寫陣列大小，例如 new int[5]','Give the array size, for example new int[5]');return arrInit(type)}
      if(is('{'))throw CE(peek().s,'有給大小就不能再用 { } 給值','You cannot give both a size and { } values');
      return{k:'newarr',type,dims,s:t.s,e:prev().e}}
    if(is('{'))throw CE(peek().s,'這個網頁不支援匿名類別','Anonymous classes are not supported on this page');
    return{k:'new',type:b,args:args(),s:t.s,e:prev().e}}

  /* 類別 */
  function mods(){const m={};for(;;){
    if(is('@')){next();ident();continue}
    const t=peek();if(t.t==='kw'&&['public','private','protected','static','final','abstract','default'].includes(t.v)){next();m[t.v]=true}else return m}}
  function paramList(){expect('(');const ps=is(')')?[]:many(()=>{if(is('final'))next();const ty=parseType();const n=ident();return{type:ty,name:n.v}});expect(')');
    if(is('throws')){next();many(parseType)}return ps}
  function classDecl(m){const kw=next();const nm=ident();const name=nm.v;let sup=null,ifs=[];
    if(is('<'))throw CE(peek().s,'這個網頁不支援自己寫泛型類別','Generic classes are not supported on this page');
    const iface=kw.v==='interface';
    if(is('extends')){next();if(iface)ifs=many(parseType);else sup=parseType()}
    if(is('implements')){next();ifs=many(parseType)}
    expect('{');
    const c={name,sup:iface?null:(sup?base(sup):'Object'),ifs:ifs.map(base),iface,abstract:!!m.abstract||iface,fields:[],ctors:[],methods:[],line:kw.line,s:nm.s,pub:!!m.public};
    while(!is('}')){if(peek().t==='eof')throw CE(kw.s,`類別 ${name} 少了最後的右大括號 }`,`Class ${name} is missing its closing brace }`);member(c)}
    c.endLine=next().line;return c}
  function member(c,top){const t=peek();const m=mods();
    if(is('class')||is('interface'))throw CE(t.s,'這個網頁不支援在類別裡面再寫類別，請把它移到外面','Nested classes are not supported here; move it outside');
    if(!top&&peek().t==='id'&&peek().v===c.name&&is('(',1)){const n=next();const params=paramList();const body=block();
      c.ctors.push({name:c.name,params,body,priv:!!m.private,line:n.line,endLine:body.endLine,cls:c.name,ctor:true,s:n.s});return}
    const ty=parseType();const n=ident();
    if(is('(')){const params=paramList();let body=null;
      if(is(';')){next();if(!m.abstract&&!c.iface)throw CE(n.s,'方法沒有內容 { }；只有 abstract 方法才可以直接用分號結尾','A method needs a body { }; only abstract methods end with a semicolon')}
      else{if(m.abstract)throw CE(n.s,'abstract 方法不能有內容，直接用分號結尾','An abstract method cannot have a body; end it with a semicolon');body=block()}
      c.methods.push({name:n.v,ret:ty,params,body,static:!!m.static||!!top,abstract:!body,priv:!!m.private,prot:!!m.protected,line:n.line,endLine:body?body.endLine:n.line,cls:c.name,s:n.s});return}
    if(top)throw CE(n.s,'這裡應該是方法','Expected a method here');
    let nm=n;
    for(;;){let init=null;if(is('=')){next();init=is('{')?arrInit(ty):expr()}
      c.fields.push({name:nm.v,type:ty,static:!!m.static||c.iface,priv:!!m.private,prot:!!m.protected,fin:!!m.final||c.iface,init,line:nm.line,cls:c.name,s:nm.s});
      if(is(',')){next();nm=ident();continue}break}
    semi()}

  /* 整個程式：有 class 就照 class 跑；沒有的話，最外層的敘述就是 main */
  const classes=[];
  const syn={name:'Main',syn:true,sup:'Object',ifs:[],fields:[],ctors:[],methods:[],line:1,s:0};
  const stmts=[];
  while(peek().t!=='eof'){
    if(is('import')||is('package')){while(!is(';')&&peek().t!=='eof')next();next();continue}
    const save=p;const m=mods();
    if(is('class')||is('interface')){classes.push(classDecl(m));continue}
    const ty=tryType();
    if(ty&&peek().t==='id'&&is('(',1)){p=save;member(syn,true);continue}
    p=save;stmts.push(stmt());
  }
  if(stmts.length){const f=stmts[0],l=stmts[stmts.length-1];
    syn.methods.push({name:'main',ret:'void',params:[{type:'String[]',name:'args'}],body:{k:'block',body:stmts,s:f.s,e:l.e},static:true,line:-1,endLine:-1,cls:'Main',s:f.s})}
  if(syn.methods.length)classes.push(syn);
  return classes;
}

/* ---------- 執行 ---------- */
function run(src,opts={}){
  const LIMIT=opts.limit||LIMIT0;
  const LS=[0];for(let i=0;i<src.length;i++)if(src[i]==='\n')LS.push(i+1);
  const lineOf=pos=>{let lo=0,hi=LS.length-1;while(lo<hi){const m=(lo+hi+1)>>1;if(LS[m]<=pos)lo=m;else hi=m-1}return lo+1};
  const srcOf=x=>src.slice(x.s,x.e).replace(/\s+/g,' ');
  let classes;
  try{classes=parse(src)}catch(e){if(e.cerr)return{cerr:{line:lineOf(e.pos),msg:e.msg},steps:[],classes:[]};throw e}

  const CL=new Map([['Object',{name:'Object',builtin:true,sup:null,ifs:[],fields:[],ctors:[],methods:[]}]]);
  const BUILTIN_IF=new Set(['Comparable']);
  const BUILTIN_CLS=new Set(['Math','System','Integer','Double','String','Arrays','Character','Boolean','Object','ArrayList','List','Collections','Scanner','File']);
  const FILES=opts.files||{};
  let stdin=null;   // 從鍵盤讀的 Scanner 的狀態 {text, pos}
  const heap=new Map(),statics=new Map(),frames=[],steps=[];
  let nid=0,sid=0,out='',evs=[],curLine=-1,gcPrev=new Set();
  const intern=new Map();
  const Str=v=>({t:'String',v,id:++sid});
  const lit=v=>{if(!intern.has(v))intern.set(v,Str(v));return intern.get(v)};
  const top=()=>frames[frames.length-1];
  const pins=[];   // 還在算的運算式裡暫時拿著的物件（例如陣列 { } 裡已經建好的物件），敘述結束前不能回收
  const alloc=o=>{o.id=++nid;heap.set(o.id,o);pins.push(o.id);return R(o.id)};
  const hint=z=>evs.push(Z(`<span class="jv-tip">${z.zh}</span>`,`<span class="jv-tip">${z.en}</span>`));

  /* --- 型別 --- */
  function rtype(v){if(v.t==='ref'){const o=heap.get(v.id);return o.k==='obj'?o.cls:o.type}return v.t==='null'?'null':v.t}
  const tname=v=>v.t==='ref'?rtype(v):v.t;
  function subOf(a,b){if(a===b||b==='Object')return true;const c=CL.get(a);if(!c||c.builtin)return false;
    if(c.sup&&subOf(c.sup,b))return true;return c.ifs.some(i=>subOf(i,b))}
  function assignable(rt,t){if(t==='Object')return true;
    if(t.endsWith('[]')||rt.endsWith('[]'))return rt.replace(/<.*?>/g,'')===t.replace(/<.*?>/g,'');
    const bt=base(t),br=base(rt);
    if(br==='ArrayList')return['ArrayList','List','Collection'].includes(bt);
    return subOf(br,bt)}
  function fieldDecl(cn,name){for(let k=CL.get(cn);k&&!k.builtin;k=CL.get(k.sup)){const f=k.fields.find(f=>f.name===name);if(f)return f;
      for(const i of k.ifs){const ic=CL.get(i);const g=ic&&ic.fields.find(f=>f.name===name);if(g)return g}}return null}
  const sigOf=m=>m.name+'('+m.params.map(p=>p.type).join(',')+')';
  const sigTxt=m=>`${m.name}(${m.params.map(p=>p.type+' '+p.name).join(', ')})`;
  function methodsOf(cn,name){const out=[],seen=new Set();
    const add=m=>{const s=sigOf(m);if(!seen.has(s)){seen.add(s);out.push(m)}};
    const visitI=i=>{const ic=CL.get(i);if(!ic||ic.builtin)return;ic.methods.filter(m=>m.name===name).forEach(add);ic.ifs.forEach(visitI)};
    for(let k=CL.get(cn);k&&!k.builtin;k=CL.get(k.sup))k.methods.filter(m=>m.name===name).forEach(add);
    for(let k=CL.get(cn);k&&!k.builtin;k=CL.get(k.sup))k.ifs.forEach(visitI);
    return out}
  function conv(v,t){
    if(v.t==='void')return 0;
    if(t==='Object')return 1;
    if(PRIMS.has(t)||WRAP[t]){const pt=WRAP[t]||t;
      if(v.t===pt)return 2;if(pt==='double'&&(v.t==='int'||v.t==='char'))return 1;if(pt==='int'&&v.t==='char')return 1;if(WRAP[t]&&v.t==='null')return 1;return 0}
    if(v.t==='null')return 1;
    if(t==='String')return v.t==='String'?2:0;
    if(v.t!=='ref')return 0;
    const rt=rtype(v);return rt===t?2:assignable(rt,t)?1:0}
  function pick(ms,a){let best=null,bs=-1;
    for(const m of ms){if(m.params.length!==a.length)continue;let s=0,ok=true;
      for(let i=0;i<a.length;i++){const c=conv(a[i],m.params[i].type);if(!c){ok=false;break}s+=c}
      if(ok&&s>bs){best=m;bs=s}}
    return best}
  /* 編譯器看到的型別（只算得出簡單的情況；算不出來就回傳 null，不檢查） */
  function stype(x){if(!x)return null;
    switch(x.k){
    case'lit':return x.val.t==='null'?null:x.val.t;
    case'par':return stype(x.x);
    case'name':{const s=findLocal(x.n);if(s)return s.type;const f=top()&&fieldDecl(top().cls,x.n);return f?f.type:null}
    case'this':return top()?top().cls:null;
    case'fld':{const t=stype(x.o);if(t&&CL.has(base(t))&&!t.endsWith('[]')){const f=fieldDecl(base(t),x.n);return f?f.type:null}if(t&&t.endsWith('[]')&&x.n==='length')return'int';return null}
    case'call':{let t=x.o?stype(x.o):top()&&top().cls;if(x.sup)return null;
      if(t&&CL.has(base(t))&&!t.endsWith('[]')){const ms=methodsOf(base(t),x.n);return ms.length?ms[0].ret:null}
      if(t&&/^(ArrayList|List)</.test(t)&&(x.n==='get'||x.n==='remove'||x.n==='set'))return targ(t);
      return null}
    case'new':return x.type.endsWith('<>')?null:x.type;
    case'cast':return x.type;
    case'idx':{const t=stype(x.o);return t&&t.endsWith('[]')?t.slice(0,-2):null}
    }return null}

  /* --- 顯示 --- */
  function show(v){if(v===undefined)return Z('（還沒有值）','(no value yet)');
    switch(v.t){
    case'int':return Z(C(String(v.v)));case'double':return Z(C(fmtD(v.v)));case'boolean':return Z(C(String(v.v)));
    case'char':return Z(C(charLit(v.v)));case'String':return Z(C(JSON.stringify(v.v)));case'null':return Z(C('null'));
    case'ref':{const o=heap.get(v.id);
      if(o.k==='obj')return Z(`${o.cls} 物件 #${v.id}`,`${o.cls} object #${v.id}`);
      if(o.k==='arr')return Z(`${o.type} 陣列 #${v.id}`,`${o.type} array #${v.id}`);
      return Z(`${o.type.replace('<>','')} #${v.id}`)}}
    return Z('?')}
  function txt(v){if(v===undefined)return'?';switch(v.t){case'int':return String(v.v);case'double':return fmtD(v.v);case'boolean':return String(v.v);case'char':return charLit(v.v);case'String':return JSON.stringify(v.v);case'null':return'null';case'ref':return'#'+v.id}return'?'}
  const disp=v=>v&&v.t==='ref'?{r:v.id}:{p:txt(v),u:v===undefined?1:0};
  function reach(){const seen=new Set(),st=[];const add=v=>{if(v&&v.t==='ref'&&!seen.has(v.id)){seen.add(v.id);st.push(v.id)}};
    frames.forEach(f=>{if(f.this)add(f.this);f.scopes.forEach(sc=>sc.forEach(s=>add(s.v)))});
    pins.forEach(id=>add(R(id)));
    statics.forEach(a=>a.forEach(s=>add(s.v)));
    while(st.length){const o=heap.get(st.pop());if(o)(o.k==='obj'?o.f.map(x=>x.v):o.a).forEach(add)}
    return seen}
  function snap(line,note,err){
    if(steps.length>=LIMIT)throw LIM;
    const rs=reach();
    for(const id of[...heap.keys()])if(!rs.has(id)&&gcPrev.has(id))heap.delete(id);   // 上一步就沒人指向的物件，這一步回收
    gcPrev=new Set([...heap.keys()].filter(id=>!rs.has(id)));
    steps.push({line,note,err:!!err,out,inPos:stdin?stdin.pos:null,
      frames:frames.map(f=>({label:f.label,tag:f.ctor?'ctor':f.cls,vars:[...(f.this?[{n:'this',type:f.cls,v:{r:f.this.id}}]:[]),...f.scopes.flat().map(s=>({n:s.n,type:s.type,v:disp(s.v)}))]})),
      heap:[...heap.values()].map(o=>({id:o.id,k:o.k,type:o.k==='obj'?o.cls:o.type.replace('<>',''),reach:rs.has(o.id),
        f:o.k==='obj'?o.f.map(x=>({n:x.n,type:x.type,v:disp(x.v),cls:x.cls})):null,a:o.k!=='obj'?o.a.map(disp):null})),
      statics:[...statics].filter(([,a])=>a.length).map(([c,a])=>({cls:c,f:a.map(x=>({n:x.n,type:x.type,v:disp(x.v)}))}))});
  }
  const join=(a,list)=>{const l=[a,...list].filter(Boolean);return Z(l.map(z=>z.zh).join('<br>'),l.map(z=>z.en).join('<br>'))};

  /* --- 變數 --- */
  function findLocal(n){const f=top();if(!f)return null;for(let i=f.scopes.length-1;i>=0;i--){const s=f.scopes[i].find(s=>s.n===n);if(s)return s}return null}
  function declare(n,type,v,pos,extra){const f=top();
    if(f.scopes.some(sc=>sc.some(s=>s.n===n)))throw CE(pos,`變數 ${n} 已經宣告過了，同一個方法裡不能再宣告一個同名的變數`,`Variable ${n} is already defined in this method`);
    const s={n,type,v,...extra};f.scopes[f.scopes.length-1].push(s);return s}
  function privCheck(d,x){if(d.priv&&d.cls!==top().cls){const what=d.params?Z('方法','method'):Z('變數','variable');
    throw CE(x.s,`${d.name} 是 ${d.cls} 的 private ${what.zh}，只有 ${d.cls} 類別裡面的程式可以用。在 ${top().cls==='Main'?'這裡':top().cls+' 裡'}要透過 ${d.cls} 的 public 方法來存取`,`${d.name} has private access in ${d.cls}: only code inside ${d.cls} can use it. Go through a public method of ${d.cls} instead`)}}
  function resolveName(x){
    const s=findLocal(x.n);if(s)return{kind:'local',slot:s};
    const f=top();const fd=fieldDecl(f.cls,x.n);
    if(fd){
      if(fd.priv&&fd.cls!==f.cls)throw CE(x.s,`${x.n} 是父類別 ${fd.cls} 的 private 變數，子類別 ${f.cls} 也不能直接用，要透過 ${fd.cls} 的 public 方法（例如 getter）`,`${x.n} is private in the superclass ${fd.cls}, so even the subclass ${f.cls} cannot use it directly; use a public method of ${fd.cls} such as a getter`);
      if(fd.static)return{kind:'static',slot:statics.get(fd.cls).find(s=>s.n===x.n)};
      if(!f.this)throw CE(x.s,`${x.n} 是 instance variable（每個物件各有一份），可是 static 方法裡沒有 this，不知道要用哪一個物件的 ${x.n}`,`${x.n} is an instance variable (each object has its own), but a static method has no this, so Java cannot tell whose ${x.n} you mean`);
      const o=heap.get(f.this.id);return{kind:'field',slot:o.f.find(s=>s.n===x.n&&s.cls===fd.cls),obj:o}}
    if(CL.has(x.n)||BUILTIN_CLS.has(x.n))return{kind:'class',n:x.n};
    throw CE(x.s,`找不到 ${x.n}：是不是還沒宣告，或是打錯字了？（變數只在宣告它的那對大括號 { } 裡面有效）`,`Cannot find symbol ${x.n}: it may not be declared yet, or it may be misspelled (a variable only exists inside the braces { } where it is declared)`)}
  function nameGet(x){const r=resolveName(x);
    if(r.kind==='class')throw CE(x.s,`${x.n} 是類別名稱，不是變數`,`${x.n} is a class name, not a variable`);
    if(r.slot.v===undefined)throw CE(x.s,`變數 ${x.n} 還沒有給值就拿來用了`,`Variable ${x.n} might not have been initialized`);
    return r.slot.v}
  const slotRef=(s,desc,extra)=>({get:()=>s.v,set:v=>{s.v=v},type:s.type,desc,slot:s,...extra});
  const npe=(x,what)=>JX('NullPointerException',`Cannot use ${what} because "${srcOf(x)}" is null`,`${C(srcOf(x))} 是 null（沒有指向任何物件），所以不能用 ${C(what)}`,`${C(srcOf(x))} is null (it refers to no object), so ${C(what)} cannot be used`);
  function recv(x){if(x.k==='name'){const r=resolveName(x);if(r.kind==='class')return{t:'class',n:x.n}}return ev(x)}
  const BCONST={'Integer.MAX_VALUE':I(2147483647),'Integer.MIN_VALUE':I(-2147483648),'Math.PI':D(Math.PI),'Math.E':D(Math.E),'Double.MAX_VALUE':D(Number.MAX_VALUE),'Double.MIN_VALUE':D(Number.MIN_VALUE)};
  function fldRef(x){
    const o=recv(x.o);
    if(o.t==='class'){
      if(CL.has(o.n)){const fd=fieldDecl(o.n,x.n);
        if(!fd)throw CE(x.s,`${o.n} 沒有 ${x.n} 這個欄位`,`${o.n} has no field ${x.n}`);
        if(!fd.static)throw CE(x.s,`${x.n} 不是 static，它屬於每一個物件，要透過物件來用，例如 物件.${x.n}`,`${x.n} is not static: it belongs to each object, so use it through an object, like obj.${x.n}`);
        privCheck(fd,x);return slotRef(statics.get(fd.cls).find(s=>s.n===x.n),`${o.n}.${x.n}`)}
      const k=o.n+'.'+x.n;
      if(k in BCONST)return{get:()=>BCONST[k],set:()=>{throw CE(x.s,`${k} 是常數，不能改`,`${k} is a constant and cannot be changed`)},type:BCONST[k].t,desc:k};
      if(k==='System.out')throw CE(x.s,'System.out 要接 .println(...) 或 .print(...)','System.out must be followed by .println(...) or .print(...)');
      throw CE(x.s,`找不到 ${k}`,`Cannot find ${k}`)}
    if(o.t==='null')throw npe(x.o,'.'+x.n);
    if(o.t==='String')throw CE(x.s,x.n==='length'?'字串的長度要寫 length()，要有括號；陣列才是寫 .length 沒有括號':`String 沒有 ${x.n} 這個欄位`,x.n==='length'?'A String’s length is length() with brackets; only arrays use .length without brackets':`String has no field ${x.n}`);
    if(o.t!=='ref')throw CE(x.s,`${srcOf(x.o)} 是基本型別 ${o.t}，沒有 .${x.n} 可以用`,`${srcOf(x.o)} is a primitive ${o.t}, so it has no .${x.n}`);
    const h=heap.get(o.id);
    if(h.k==='arr'){if(x.n==='length')return{get:()=>I(h.a.length),set:()=>{throw CE(x.s,'陣列的 length 不能改：陣列建好之後大小就固定了','An array’s length cannot be changed: its size is fixed once it is created')},type:'int',desc:srcOf(x)};
      throw CE(x.s,`陣列只有 .length，沒有 .${x.n}`,`An array only has .length, not .${x.n}`)}
    if(h.k==='list')throw CE(x.s,x.n==='size'||x.n==='length'?'ArrayList 的長度要寫 size()，要有括號':`ArrayList 沒有 ${x.n} 這個欄位`,x.n==='size'||x.n==='length'?'An ArrayList’s length is size() with brackets':`ArrayList has no field ${x.n}`);
    const st=stype(x.o);const sc=st&&CL.has(base(st))?base(st):h.cls;
    const fd=fieldDecl(sc,x.n);
    if(!fd)throw CE(x.s,`${sc} 沒有 ${x.n} 這個欄位`,`${sc} has no field ${x.n}`);
    privCheck(fd,x);
    if(fd.static)return slotRef(statics.get(fd.cls).find(s=>s.n===x.n),srcOf(x));
    return slotRef(h.f.find(s=>s.n===x.n&&s.cls===fd.cls),srcOf(x),{obj:h})}
  function idxRef(x){const a=ev(x.o);const i=ev(x.i);
    if(a.t==='null')throw npe(x.o,'[ ]');
    if(a.t==='String')throw CE(x.s,`字串不能用 [ ] 取字元，要用 ${srcOf(x.o)}.substring(i, i + 1) 或 ${srcOf(x.o)}.charAt(i)`,`A String cannot be indexed with [ ]; use ${srcOf(x.o)}.substring(i, i + 1) or ${srcOf(x.o)}.charAt(i)`);
    if(a.t!=='ref')throw CE(x.s,`${srcOf(x.o)} 不是陣列，不能用 [ ]`,`${srcOf(x.o)} is not an array, so [ ] cannot be used`);
    const h=heap.get(a.id);
    if(h.k==='list')throw CE(x.s,`ArrayList 不能用 [ ]，要用 ${srcOf(x.o)}.get(i)`,`An ArrayList cannot use [ ]; use ${srcOf(x.o)}.get(i)`);
    if(h.k!=='arr')throw CE(x.s,`${srcOf(x.o)} 不是陣列，不能用 [ ]`,`${srcOf(x.o)} is not an array, so [ ] cannot be used`);
    if(i.t!=='int'&&i.t!=='char')throw CE(x.i.s,'陣列的索引要是 int','An array index must be an int');
    const k=i.v,L=h.a.length;
    if(k<0||k>=L)throw JX('ArrayIndexOutOfBoundsException',`Index ${k} out of bounds for length ${L}`,
      L?`索引 ${k} 超出範圍：${C(srcOf(x.o))} 的長度是 ${L}，索引只能是 0 到 ${L-1}`:`${C(srcOf(x.o))} 是空陣列（長度 0），沒有任何一格可以用`,
      L?`Index ${k} is out of bounds: ${C(srcOf(x.o))} has length ${L}, so valid indexes are 0 to ${L-1}`:`${C(srcOf(x.o))} is empty (length 0), so it has no elements`);
    return{get:()=>h.a[k],set:v=>{h.a[k]=v},type:elemT(h.type),desc:`${srcOf(x.o)}[${k}]`,arr:h}}
  function lval(x){
    if(x.k==='name'){const r=resolveName(x);if(r.kind==='class')throw CE(x.s,`${x.n} 是類別名稱，不能給值`,`${x.n} is a class name and cannot be assigned`);return slotRef(r.slot,x.n,{obj:r.obj})}
    if(x.k==='fld')return fldRef(x);
    if(x.k==='idx')return idxRef(x);
    throw CE(x.s,'這裡應該是一個變數','Expected a variable here')}
  function finCheck(lv,x){const s=lv.slot;if(!s||!s.fin)return;
    if(s.v===undefined)return;
    if(lv.obj&&top().ctor&&s.cls===top().cls)return;
    throw CE(x.s,`${lv.desc} 是 final，給過值之後就不能再改`,`${lv.desc} is final: once it has a value it cannot be changed`)}

  /* --- 型別轉換 --- */
  function coerce(t,v,x){
    const pos=x?x.s:0;
    if(v.t==='void')throw CE(pos,`${x?srcOf(x):'這個方法'} 是 void 方法，沒有回傳值，不能拿來用`,`${x?srcOf(x):'This method'} is a void method: it returns nothing, so its result cannot be used`);
    const bad=()=>CE(pos,`型別不合：${tname(v)} 不能存進 ${t}`,`Incompatible types: ${tname(v)} cannot be converted to ${t}`);
    if(t==='double'||t==='Double'){if(v.t==='double')return v;if(v.t==='int'||v.t==='char')return D(v.v);if(t==='Double'&&v.t==='null')return v;throw bad()}
    if(t==='int'||t==='Integer'){if(v.t==='int')return v;if(v.t==='char')return I(v.v);if(t==='Integer'&&v.t==='null')return v;
      if(v.t==='double')throw CE(pos,'不能把 double 直接存進 int：小數會不見，Java 不讓你這樣做。如果確定要，請寫 (int) 轉型','A double cannot be stored in an int directly because the fraction would be lost. If you mean it, write an (int) cast');throw bad()}
    if(t==='char'||t==='Character'){if(v.t==='char')return v;if(v.t==='int'&&x&&x.k==='lit'&&v.v>=0&&v.v<65536)return CH(v.v);throw bad()}
    if(t==='boolean'||t==='Boolean'){if(v.t==='boolean')return v;throw bad()}
    if(t==='String'){if(v.t==='String'||v.t==='null')return v;throw bad()}
    if(t==='Object'||!PRIMS.has(t)&&!CL.has(base(t))&&!t.endsWith('[]')&&!/^(ArrayList|List)\b/.test(t)&&BUILTIN_IF.has(base(t)))return v;
    if(v.t==='null')return v;
    if(v.t!=='ref')throw bad();
    const st=x?stype(x):null;
    if(st&&CL.has(base(st))&&CL.has(base(t))&&!st.endsWith('[]')&&!t.endsWith('[]')&&!subOf(base(st),base(t))){
      if(subOf(base(t),base(st)))throw CE(pos,`${C(srcOf(x))} 的型別是 ${st}，不能直接存進 ${t}：編譯器只知道它是 ${st}，不確定它真的是 ${t}。如果確定，要先轉型：(${t}) ${srcOf(x)}`,`${C(srcOf(x))} has type ${st}, which cannot be stored in a ${t} directly: the compiler only knows it is a ${st}, not that it is a ${t}. If you are sure, cast it: (${t}) ${srcOf(x)}`);
      throw CE(pos,`型別不合：${st} 不能存進 ${t}`,`Incompatible types: ${st} cannot be converted to ${t}`)}
    if(!assignable(rtype(v),t))throw bad();
    const o=heap.get(v.id);if(o.k==='list'&&o.type.endsWith('<>'))o.type=t.replace(/^\w+/,'ArrayList');
    return v}

  /* --- 字串化（println 與 + 會用到；物件會呼叫自己的 toString） --- */
  function toStr(v){
    switch(v.t){case'int':return String(v.v);case'double':return fmtD(v.v);case'char':return String.fromCharCode(v.v);case'boolean':return String(v.v);case'String':return v.v;case'null':return'null'}
    if(v.t!=='ref')throw CE(0,'這個值不能變成文字','This value cannot be turned into text');
    const o=heap.get(v.id);
    if(o.k==='arr'){const et=elemT(o.type);hint(Z(`陣列沒有好看的 toString()，所以印出「型別@雜湊碼」這種看不懂的文字。要印內容，要用迴圈或 Arrays.toString(${o.type})`,`An array has no readable toString(), so Java prints “type@hashcode”. To print the contents, loop over it or use Arrays.toString()`));
      return`[${{int:'I',double:'D',boolean:'Z',char:'C'}[et]||'L'+(et==='String'?'java.lang.String':et)+';'}@${hash(o.id)}`}
    if(o.k==='list')return'['+o.a.map(toStr).join(', ')+']';
    const ms=methodsOf(o.cls,'toString').filter(m=>!m.params.length&&!m.abstract);
    if(ms.length){const sv=show(v);const r=invoke(ms[0],v,[],Z(`Java 要把 ${sv.zh} 變成文字，所以自動呼叫它的 ${C('toString()')}`,`Java needs ${sv.en} as text, so it calls its ${C('toString()')} automatically`));return r.t==='null'?'null':r.v}
    hint(Z(`${o.cls} 沒有寫 toString()，所以用 Object 的版本，印出「類別名@雜湊碼」`,`${o.cls} has no toString(), so Object’s version prints “ClassName@hashcode”`));
    return`${o.cls}@${hash(o.id)}`}
  function eqls(a,b){
    if(NUM.has(a.t)&&NUM.has(b.t))return a.v===b.v;
    if(a.t==='String'&&b.t==='String')return a.v===b.v;
    if(a.t==='boolean'&&b.t==='boolean')return a.v===b.v;
    if(a.t==='ref'){const o=heap.get(a.id);if(o.k==='obj'){const m=pick(methodsOf(o.cls,'equals'),[b]);if(m){const r=invoke(m,a,[b],Z(`比較時 Java 會呼叫 ${o.cls} 的 ${C('equals')}`,`To compare, Java calls ${o.cls}’s ${C('equals')}`));return r.v}}}
    return a.t===b.t&&(a.t==='null'||a.id===b.id)}

  /* --- 運算式 --- */
  function ev(x){const v=ev0(x);if(v.t==='void')throw CE(x.s,`${srcOf(x)} 是 void 方法，沒有回傳值，不能拿來用`,`${srcOf(x)} is a void method: it returns nothing, so its result cannot be used`);return v}
  function needBool(v,x){if(v.t!=='boolean')throw CE(x.s,`這裡需要 true 或 false，但 ${srcOf(x)} 是 ${tname(v)}${x.k==='asg'?'。比較要用 ==，= 是給值':''}`,`A boolean is needed here, but ${srcOf(x)} is ${tname(v)}${x.k==='asg'?'. Use == to compare; = assigns':''}`)}
  const sideEff=x=>x&&typeof x==='object'&&(['call','idx','asg','pre','post','new'].includes(x.k)||(x.k==='bin'&&(x.op==='/'||x.op==='%'))||Object.values(x).some(v=>v&&typeof v==='object'&&v.k&&sideEff(v)));
  function ev0(x){
    switch(x.k){
    case'lit':return x.val.t==='String'?lit(x.val.v):x.val;
    case'par':return ev0(x.x);
    case'name':return nameGet(x);
    case'this':{const f=top();if(!f.this)throw CE(x.s,'static 方法裡沒有 this：static 方法不屬於任何一個物件','There is no this inside a static method: a static method does not belong to any object');return f.this}
    case'fld':return fldRef(x).get();
    case'idx':return idxRef(x).get();
    case'un':{const v=ev(x.x);
      if(x.op==='!'){needBool(v,x.x);return B(!v.v)}
      if(!NUM.has(v.t))throw CE(x.s,`${x.op} 只能用在數字上`,`${x.op} only works on numbers`);
      if(x.op==='-')return v.t==='double'?D(-v.v):I((-v.v)|0);return v.t==='char'?I(v.v):v}
    case'pre':case'post':{const lv=lval(x.x);finCheck(lv,x);const old=lv.get();
      if(old===undefined)throw CE(x.s,`變數 ${lv.desc} 還沒有給值`,`Variable ${lv.desc} might not have been initialized`);
      if(!NUM.has(old.t))throw CE(x.s,`${x.op} 只能用在數字上`,`${x.op} only works on numbers`);
      const d=x.op==='++'?1:-1;const nv=old.t==='double'?D(old.v+d):old.t==='char'?CH((old.v+d)&0xffff):I((old.v+d)|0);
      lv.set(nv);evs.push(Z(`${C(lv.desc)} 從 ${C(txt(old))} 變成 ${C(txt(nv))}`,`${C(lv.desc)} goes from ${C(txt(old))} to ${C(txt(nv))}`));
      return x.k==='pre'?nv:old}
    case'bin':return binary(x);
    case'cond':{const c=ev(x.c);needBool(c,x.c);return c.v?ev(x.a):ev(x.b)}
    case'asg':return assign(x);
    case'cast':return cast(x);
    case'inst':{const v=ev(x.x);if(v.t==='null')return B(false);return B(assignable(rtype(v),x.type))}
    case'call':return call(x);
    case'new':return construct(x);
    case'newarr':return newArr(x);
    case'arrlit':return arrLit(x,x.type);
    case'ctorcall':throw CE(x.s,`${x.which}(...) 只能寫在建構子的第一行`,`${x.which}(...) may only appear as the first line of a constructor`);
    }
    throw CE(x.s,'看不懂這個運算式','Cannot understand this expression')}
  function binary(x){const op=x.op;
    if(op==='&&'||op==='||'){const a=ev(x.a);needBool(a,x.a);
      if(op==='&&'?!a.v:a.v){if(sideEff(x.b))hint(Z(`短路求值：${C(srcOf(x.a))} 已經是 ${a.v}，${op} 的結果確定了，右邊的 ${C(srcOf(x.b))} 根本不會執行`,`Short-circuit: ${C(srcOf(x.a))} is already ${a.v}, so the result of ${op} is settled and ${C(srcOf(x.b))} on the right never runs`));return B(a.v)}
      const b=ev(x.b);needBool(b,x.b);return B(b.v)}
    const a=ev(x.a),b=ev(x.b);
    if(op==='+'&&(a.t==='String'||b.t==='String'))return Str(toStr(a)+toStr(b));
    if(op==='=='||op==='!='){const e=same(a,b,x);x._v=[a,b];return B(op==='=='?e:!e)}
    if(!NUM.has(a.t)||!NUM.has(b.t)){
      if(a.t==='String'&&b.t==='String')throw CE(x.s,`字串不能用 ${op} 比大小，要用 compareTo，例如 a.compareTo(b) < 0`,`Strings cannot be compared with ${op}; use compareTo, e.g. a.compareTo(b) < 0`);
      throw CE(x.s,`${op} 不能用在 ${tname(a)} 和 ${tname(b)} 上`,`${op} cannot be applied to ${tname(a)} and ${tname(b)}`)}
    x._v=[a,b];
    switch(op){case'<':return B(a.v<b.v);case'>':return B(a.v>b.v);case'<=':return B(a.v<=b.v);case'>=':return B(a.v>=b.v)}
    return arith(op,a,b,x)}
  function arith(op,a,b,x){
    if(a.t==='double'||b.t==='double'){const p=a.v,q=b.v;return D(op==='+'?p+q:op==='-'?p-q:op==='*'?p*q:op==='/'?p/q:p%q)}
    const p=a.v,q=b.v;let r,w;
    if((op==='/'||op==='%')&&q===0)throw JX('ArithmeticException','/ by zero',`整數不能除以 0（${C(srcOf(x))}）`,`An integer cannot be divided by 0 (${C(srcOf(x))})`);
    switch(op){case'+':r=p+q;w=r|0;break;case'-':r=p-q;w=r|0;break;case'*':r=p*q;w=Math.imul(p,q);break;
      case'/':r=Math.trunc(p/q);w=r|0;if(p%q!==0)hint(Z(`整數除法：${p} / ${q} 的結果是 ${w}，小數部分直接捨去（兩邊都是 int，結果就是 int）`,`Integer division: ${p} / ${q} gives ${w}; the fraction is dropped (int / int gives an int)`));break;
      case'%':r=p%q;w=r;break}
    if(w!==r)hint(Z(`溢位：正確答案 ${r} 超出 int 的範圍（−2147483648 到 2147483647），結果繞回變成 ${w}`,`Overflow: the true answer ${r} is outside the int range (−2147483648 to 2147483647), so it wraps around to ${w}`));
    return I(w)}
  function same(a,b,x){
    if(NUM.has(a.t)&&NUM.has(b.t))return a.v===b.v;
    if(a.t==='boolean'&&b.t==='boolean')return a.v===b.v;
    const id=v=>v.t==='null'?'n':v.t==='ref'?'r'+v.id:v.t==='String'?'s'+v.id:null;
    const ia=id(a),ib=id(b);
    if(ia===null||ib===null)throw CE(x.s,`不能用 == 比較 ${tname(a)} 和 ${tname(b)}`,`== cannot compare ${tname(a)} with ${tname(b)}`);
    if(a.t==='String'&&b.t==='String'&&a.v===b.v&&ia!==ib)hint(Z(`注意：兩個字串內容一樣，但 == 比的是「是不是同一個物件」，它們是不同的物件，所以不相等。比字串內容要用 ${C('.equals()')}`,`Careful: both strings hold the same text, but == checks whether they are the same object, and they are not. Compare string contents with ${C('.equals()')}`));
    if(a.t==='ref'&&b.t==='ref'&&ia!==ib)hint(Z(`== 比的是參考：#${a.id} 和 #${b.id} 是兩個不同的物件，所以不相等（就算欄位的值一樣）`,`== compares references: #${a.id} and #${b.id} are different objects, so they are not equal (even if their fields match)`));
    return ia===ib}
  function assign(x){
    const lv=lval(x.t);finCheck(lv,x);
    if(x.op==='='){let v=x.x.k==='arrlit'?arrLit(x.x,lv.type):ev(x.x);v=coerce(lv.type,v,x.x);lv.set(v);
      if(lv.slot&&lv.slot.fe)hint(Z(`改的只是迴圈變數 ${C(lv.desc)} 這份複本，原本的陣列 / ArrayList 不會跟著改`,`This only changes the loop variable ${C(lv.desc)}, a copy; the original array or ArrayList does not change`));
      evs.push(asgNote(lv.desc,v,x.x,lv.obj));return v}
    const old=lv.get();if(old===undefined)throw CE(x.s,`變數 ${lv.desc} 還沒有給值`,`Variable ${lv.desc} might not have been initialized`);
    const r=ev(x.x);const op=x.op[0];let nv;
    if(op==='+'&&old.t==='String')nv=Str(old.v+toStr(r));
    else{if(!NUM.has(old.t)||!NUM.has(r.t))throw CE(x.s,`${x.op} 只能用在數字（或用 += 接字串）`,`${x.op} only works on numbers (or += on a String)`);
      nv=arith(op,old,r,x);
      if(lv.type==='int'||lv.type==='Integer')nv=nv.t==='double'?I(clampInt(nv.v)):nv;else if(lv.type==='char')nv=CH(nv.v&0xffff)}
    lv.set(nv);evs.push(Z(`${C(lv.desc+' '+x.op+' '+srcOf(x.x))}：${C(lv.desc)} 從 ${C(txt(old))} 變成 ${C(txt(nv))}`,`${C(lv.desc+' '+x.op+' '+srcOf(x.x))}: ${C(lv.desc)} goes from ${C(txt(old))} to ${C(txt(nv))}`));
    return nv}
  const clampInt=v=>Number.isNaN(v)?0:Math.max(-2147483648,Math.min(2147483647,Math.trunc(v)));
  const isCopy=r=>r&&(['name','fld','idx'].includes(r.k)||(r.k==='par'&&isCopy(r.x)));
  function asgNote(desc,v,rhs,obj){const sv=show(v);
    const own=obj?Z(`（物件 #${obj.id} 的欄位）`,` (a field of object #${obj.id})`):Z('','');
    if(v.t==='ref'){
      if(isCopy(rhs))return Z(`${C(desc)}${own.zh} 複製了 ${C(srcOf(rhs))} 裡的參考：兩個變數現在指向<b>同一個</b>${sv.zh}，並沒有產生新的物件`,`${C(desc)}${own.en} copies the reference held by ${C(srcOf(rhs))}: both now refer to the <b>same</b> ${sv.en}; no new object is made`);
      return Z(`${C(desc)}${own.zh} 存入${sv.zh}的參考（箭頭指向它）`,`${C(desc)}${own.en} now holds a reference to ${sv.en} (the arrow points to it)`)}
    if(v.t==='null')return Z(`${C(desc)}${own.zh} 變成 null：不再指向任何物件`,`${C(desc)}${own.en} becomes null: it no longer refers to any object`);
    return Z(`${C(desc)}${own.zh} 變成 ${sv.zh}`,`${C(desc)}${own.en} becomes ${sv.en}`)}
  function cast(x){const v=ev(x.x),t=x.type;
    if(t==='int'){if(v.t==='double'){const r=I(clampInt(v.v));if(r.v!==v.v)hint(Z(`${C('(int)')} 會直接<b>捨去</b>小數，不是四捨五入：${fmtD(v.v)} → ${r.v}`,`${C('(int)')} <b>drops</b> the fraction; it does not round: ${fmtD(v.v)} → ${r.v}`));return r}
      if(v.t==='char')return I(v.v);if(v.t==='int')return v}
    else if(t==='double'){if(NUM.has(v.t))return D(v.v)}
    else if(t==='char'){if(v.t==='int'||v.t==='char')return CH(v.v&0xffff)}
    else if(t==='boolean'){if(v.t==='boolean')return v}
    else if(t==='String'){if(v.t==='String'||v.t==='null')return v}
    else{if(v.t==='null')return v;
      if(v.t==='ref'){const rt=rtype(v);
        if(!assignable(rt,t))throw JX('ClassCastException',`class ${rt} cannot be cast to class ${t}`,`轉型失敗：${C(srcOf(x.x))} 實際指向的是 ${rt} 物件，它不是 ${t}，所以不能轉成 ${t}`,`The cast fails: ${C(srcOf(x.x))} actually refers to a ${rt} object, which is not a ${t}`);
        return v}}
    throw CE(x.s,`${tname(v)} 不能轉型成 ${t}`,`${tname(v)} cannot be cast to ${t}`)}
  function newArr(x){const ds=x.dims.map(d=>{const v=ev(d);if(v.t!=='int'&&v.t!=='char')throw CE(d.s,'陣列大小要是 int','An array size must be an int');return v.v});
    const mk=(t,ds)=>{const n=ds[0];if(n<0)throw JX('NegativeArraySizeException',String(n),`陣列大小不能是負的（${n}）`,`An array size cannot be negative (${n})`);
      const et=elemT(t),a=[];for(let i=0;i<n;i++)a.push(ds.length>1?mk(et,ds.slice(1)):defVal(et));return alloc({k:'arr',type:t,a})};
    const r=mk(x.type,ds);const dv=txt(defVal(elemT(x.type)));
    evs.push(ds.length>1?Z(`${C(srcOf(x))} 建立一個 ${ds[0]} 列 × ${ds[1]} 行的二維陣列 #${r.id}：其實是「陣列的陣列」，每一格先放預設值 ${C(dv=='null'?txt(defVal(elemT(elemT(x.type)))):dv)}`,`${C(srcOf(x))} creates a ${ds[0]} × ${ds[1]} 2D array #${r.id}: really an array of arrays, each cell starting at its default value`)
      :Z(`${C(srcOf(x))} 建立長度 ${ds[0]} 的陣列 #${r.id}，每一格先放預設值 ${C(dv)}`,`${C(srcOf(x))} creates array #${r.id} of length ${ds[0]}, each element starting at the default value ${C(dv)}`));
    return r}
  function arrLit(x,t){if(!t||!t.endsWith('[]'))throw CE(x.s,'只有陣列可以用 { } 給初始值','Only arrays can be initialised with { }');
    const et=elemT(t);const a=x.items.map(it=>it.k==='arrlit'?arrLit(it,et):coerce(et,ev(it),it));return alloc({k:'arr',type:t,a})}

  /* --- 方法呼叫 --- */
  function call(x){
    if(x.o&&x.o.k==='fld'&&x.o.n==='out'&&x.o.o.k==='name'&&x.o.o.n==='System'&&!findLocal('System')){
      if(x.n==='println'||x.n==='print'){
        if(x.args.length>1)throw CE(x.s,`${x.n} 只能放一個值；要印好幾個，用 + 接起來`,`${x.n} takes one value; join several with +`);
        if(x.n==='print'&&!x.args.length)throw CE(x.s,'print() 裡面要放東西','print() needs something to print');
        const s=x.args.length?toStr(ev(x.args[0])):'';
        out+=s+(x.n==='println'?'\n':'');
        evs.push(x.n==='println'?Z(`印出 ${C(s||' ')}，然後換行`,`Prints ${C(s||' ')} and moves to a new line`):Z(`印出 ${C(s)}（不換行）`,`Prints ${C(s)} (no new line)`));
        return VOID}
      throw CE(x.s,`這個網頁只支援 System.out.println 和 System.out.print`,`Only System.out.println and System.out.print are supported on this page`)}
    if(x.sup)return superCall(x);
    if(!x.o)return localCall(x);
    const o=recv(x.o);
    if(o.t==='class')return staticCall(o.n,x);
    const a=x.args.map(ev);
    if(o.t==='null')throw npe(x.o,`.${x.n}()`);
    if(o.t==='String')return strCall(o,x,a);
    if(o.t!=='ref'&&o.t!=='null'&&!PRIMS.has(stype(x.o)||'int')&&['equals','compareTo','intValue','doubleValue','toString'].includes(x.n))return boxedCall(o,x,a);
    if(o.t!=='ref')throw CE(x.s,`${srcOf(x.o)} 是基本型別 ${o.t}，基本型別沒有方法可以呼叫`,`${srcOf(x.o)} is a primitive ${o.t}; primitives have no methods`);
    const h=heap.get(o.id);
    if(h.k==='list')return listCall(h,x,a);
    if(h.sc)return scanCall(h,x,a);
    if(h.k==='arr')throw CE(x.s,x.n==='length'?'陣列的長度是 .length，沒有括號':`陣列沒有 ${x.n}() 這個方法`,x.n==='length'?'An array’s length is .length, without brackets':`Arrays have no method ${x.n}()`);
    return objCall(o,h,x,a)}
  const argsZ=(m,a)=>m.params.length?Z('，參數 '+m.params.map((p,i)=>`${C(p.name)} = ${show(coerceQuiet(p.type,a[i])).zh}`).join('、'),', with '+m.params.map((p,i)=>`${C(p.name)} = ${show(coerceQuiet(p.type,a[i])).en}`).join(', ')):Z('');
  const coerceQuiet=(t,v)=>(t==='double'||t==='Double')&&(v.t==='int'||v.t==='char')?D(v.v):v;
  function depthZ(m){const k=frames.filter(f=>f.m===m).length;return k?Z(`（遞迴：這是第 ${k+1} 層 ${m.name}，前面的 ${m.name} 都還在等它回傳）`,` (recursion: this is call ${k+1} of ${m.name}; the earlier calls are still waiting for it to return)`):Z('')}
  function done(m,x,r){if(m.ret!=='void')evs.push(Z(`${C(srcOf(x))} 回傳了 ${show(r).zh}`,`${C(srcOf(x))} returned ${show(r).en}`));return r}
  function objCall(o,h,x,a){
    const st=stype(x.o);const sc=st&&CL.has(base(st))&&!st.endsWith('[]')?base(st):h.cls;
    const statMs=methodsOf(sc,x.n);
    if(!statMs.length&&!['toString','equals','hashCode'].includes(x.n)){
      const has=methodsOf(h.cls,x.n).length&&sc!==h.cls;
      throw CE(x.s,`${sc} 沒有 ${x.n}() 這個方法。`+(has?`雖然 ${srcOf(x.o)} 現在指向 ${h.cls} 物件，但編譯器只看宣告的型別 ${sc}。要先轉型：((${h.cls}) ${srcOf(x.o)}).${x.n}(...)`:'是不是打錯字了？'),
        `${sc} has no method ${x.n}(). `+(has?`Even though ${srcOf(x.o)} refers to a ${h.cls} object right now, the compiler only looks at the declared type ${sc}. Cast first: ((${h.cls}) ${srcOf(x.o)}).${x.n}(...)`:'Is it misspelled?'))}
    const sm=statMs.length?pick(statMs,a):null;
    if(statMs.length&&!sm&&!['toString','equals','hashCode'].includes(x.n))throw CE(x.s,`${x.n} 的參數不對：傳進去的是 (${a.map(tname).join(', ')})，但 ${sc} 的 ${x.n} 是 ${statMs.map(sigTxt).join(' 或 ')}`,`Wrong arguments for ${x.n}: got (${a.map(tname).join(', ')}), but ${sc} has ${statMs.map(sigTxt).join(' or ')}`);
    if(sm)privCheck(sm,x);
    if(sm&&sm.static)return done(sm,x,invoke(sm,null,a,Z(`呼叫 static 方法 ${C(srcOf(x))}${argsZ(sm,a).zh}`,`Calls the static method ${C(srcOf(x))}${argsZ(sm,a).en}`)));
    const dm=sm?(methodsOf(h.cls,x.n).find(m=>sigOf(m)===sigOf(sm))||sm):pick(methodsOf(h.cls,x.n),a);
    if(!dm){
      if(x.n==='toString'&&!a.length)return Str(toStr(o));
      if(x.n==='equals'&&a.length===1){hint(Z(`${h.cls} 沒有覆寫 equals，所以用 Object 的版本：只有「同一個物件」才算相等，跟 == 一樣`,`${h.cls} does not override equals, so Object’s version is used: equal only if it is the same object, just like ==`));return B(a[0].t==='ref'&&a[0].id===o.id)}
      if(x.n==='hashCode'&&!a.length)return I(parseInt(hash(o.id),16)|0);
      throw CE(x.s,`${h.cls} 沒有 ${x.n}() 這個方法`,`${h.cls} has no method ${x.n}()`)}
    if(dm.abstract)throw CE(x.s,`${dm.name}() 是抽象方法，沒有內容可以執行`,`${dm.name}() is abstract and has no body to run`);
    const sv=show(o);
    let extra=Z('');
    if(st&&base(st)!==h.cls&&dm.cls!==base(st)&&statMs.length)extra=Z(`<br><b>多型</b>：${C(srcOf(x.o))} 宣告的型別是 ${base(st)}，但實際指向 ${h.cls} 物件，所以執行的是 ${dm.cls} 的 ${C(x.n+'()')}`,`<br><b>Polymorphism</b>: ${C(srcOf(x.o))} is declared as ${base(st)} but actually refers to a ${h.cls} object, so ${dm.cls}’s ${C(x.n+'()')} runs`);
    else if(dm.cls!==h.cls&&!CL.get(dm.cls).iface)extra=Z(`<br><b>繼承</b>：${h.cls} 自己沒有寫 ${C(x.n+'()')}，用的是從 ${dm.cls} 繼承來的版本`,`<br><b>Inheritance</b>: ${h.cls} has no ${C(x.n+'()')} of its own, so it uses the version inherited from ${dm.cls}`);
    const d=depthZ(dm),ar=argsZ(dm,a);
    return done(dm,x,invoke(dm,o,a,Z(`呼叫 ${C(srcOf(x))}：${C(srcOf(x.o))} 指向${sv.zh}，所以在這個方法裡 ${C('this')} 就是 #${o.id}${ar.zh}${d.zh}${extra.zh}`,`Calls ${C(srcOf(x))}: ${C(srcOf(x.o))} refers to ${sv.en}, so inside the method ${C('this')} is #${o.id}${ar.en}${d.en}${extra.en}`)))}
  function localCall(x){const f=top();const a=x.args.map(ev);
    const ms=methodsOf(f.cls,x.n);
    if(!ms.length)throw CE(x.s,`找不到方法 ${x.n}()：是不是打錯字，或是忘了寫「物件.」在前面？`,`Cannot find method ${x.n}(): is it misspelled, or is an object. missing in front?`);
    const sm=pick(ms,a);
    if(!sm)throw CE(x.s,`${x.n} 的參數不對：傳進去的是 (${a.map(tname).join(', ')})，但方法是 ${ms.map(sigTxt).join(' 或 ')}`,`Wrong arguments for ${x.n}: got (${a.map(tname).join(', ')}), but the method is ${ms.map(sigTxt).join(' or ')}`);
    const d=depthZ(sm),ar=argsZ(sm,a);
    if(!sm.static){
      if(!f.this)throw CE(x.s,`${x.n}() 不是 static 方法，要有物件才能呼叫。static 的 main 裡沒有 this，要先 new 一個物件，再用 物件.${x.n}()`,`${x.n}() is not static, so it needs an object. The static main has no this: create an object with new first, then call obj.${x.n}()`);
      const h=heap.get(f.this.id);const dm=methodsOf(h.cls,x.n).find(m=>sigOf(m)===sigOf(sm))||sm;
      return done(dm,x,invoke(dm,f.this,a,Z(`呼叫 ${C(srcOf(x))}：前面沒寫物件，就是 ${C('this')}（目前這個物件 #${f.this.id}）的方法${ar.zh}${d.zh}`,`Calls ${C(srcOf(x))}: with no object in front, it is a method of ${C('this')} (the current object #${f.this.id})${ar.en}${d.en}`)))}
    return done(sm,x,invoke(sm,null,a,Z(`呼叫 ${C(srcOf(x))}，開一個新的框架（frame）放它的參數和變數${ar.zh}${d.zh}`,`Calls ${C(srcOf(x))} and opens a new frame for its parameters and variables${ar.en}${d.en}`)))}
  function superCall(x){const f=top();
    if(!f.this)throw CE(x.s,'static 方法裡不能用 super','super cannot be used in a static method');
    const sc=CL.get(CL.get(f.m.cls).sup);
    if(!sc||sc.builtin){if(x.n==='toString'&&!x.args.length){const o=heap.get(f.this.id);return Str(`${o.cls}@${hash(o.id)}`)}throw CE(x.s,`${f.m.cls} 沒有父類別的 ${x.n}() 可以呼叫`,`${f.m.cls} has no superclass method ${x.n}() to call`)}
    const a=x.args.map(ev);const m=pick(methodsOf(sc.name,x.n),a);
    if(!m)throw CE(x.s,`父類別 ${sc.name} 沒有 ${x.n}() 這個方法`,`The superclass ${sc.name} has no method ${x.n}()`);
    if(m.abstract)throw CE(x.s,`${sc.name} 的 ${x.n}() 是抽象方法，沒有內容可以呼叫`,`${sc.name}’s ${x.n}() is abstract and has no body to call`);
    privCheck(m,x);
    return done(m,x,invoke(m,f.this,a,Z(`${C(srcOf(x))}：執行父類別 ${m.cls} 的版本，物件還是同一個（this 還是 #${f.this.id}）`,`${C(srcOf(x))} runs the superclass ${m.cls}’s version on the same object (this is still #${f.this.id})`)))}
  function staticCall(cn,x){
    if(CL.has(cn)&&!CL.get(cn).builtin){const a=x.args.map(ev);const ms=methodsOf(cn,x.n);const m=pick(ms,a);
      if(!m)throw CE(x.s,ms.length?`${cn}.${x.n} 的參數不對`:`${cn} 沒有 ${x.n}() 這個方法`,ms.length?`Wrong arguments for ${cn}.${x.n}`:`${cn} has no method ${x.n}()`);
      if(!m.static)throw CE(x.s,`${x.n}() 不是 static 方法，不能用「類別名稱.${x.n}()」呼叫。要先 new 一個 ${cn} 物件，再用 物件.${x.n}()`,`${x.n}() is not static, so it cannot be called as ${cn}.${x.n}(). Create a ${cn} object with new, then call obj.${x.n}()`);
      privCheck(m,x);const ar=argsZ(m,a),d=depthZ(m);
      return done(m,x,invoke(m,null,a,Z(`呼叫 static 方法 ${C(srcOf(x))}：它屬於類別，不屬於任何物件，所以沒有 this${ar.zh}${d.zh}`,`Calls the static method ${C(srcOf(x))}: it belongs to the class, not to an object, so there is no this${ar.en}${d.en}`)))}
    return builtin(cn,x,x.args.map(ev))}
  function invoke(m,thisRef,a,note){
    if(frames.length>=DEPTH)throw JX('StackOverflowError','',`方法一層呼叫一層，超過 ${DEPTH} 層了：遞迴可能停不下來，檢查 base case（終止條件）`,`More than ${DEPTH} nested calls: the recursion may never stop. Check the base case`);
    const f={label:sigTxt(m),cls:m.cls,m,this:m.static?null:thisRef,scopes:[[]]};
    m.params.forEach((p,i)=>f.scopes[0].push({n:p.name,type:p.type,v:coerce(p.type,a[i],null)}));
    frames.push(f);curLine=m.line;snap(m.line,note);
    const r=block(m.body.body,false);
    let v=VOID;
    if(r&&r.ret)v=r.v;
    else{if(m.ret!=='void')throw CE(m.body.e-1,`${m.name}() 宣告會回傳 ${m.ret}，但執行到結尾都沒有 return`,`${m.name}() must return a ${m.ret}, but it reached its end without a return`);
      curLine=m.endLine;snap(m.endLine,Z(`${C(m.name+'()')} 執行到結尾，結束並回到呼叫它的地方`,`${C(m.name+'()')} reaches its end and returns to where it was called`))}
    frames.pop();if(v.t==='ref')pins.push(v.id);return v}

  /* --- 建立物件 --- */
  const EXC=/(Exception|Error)$/;
  function construct(x){const t=x.type,b=base(t);
    if(b==='ArrayList'){if(x.args.length)throw CE(x.s,'這個網頁的 new ArrayList 不放參數','On this page, new ArrayList takes no arguments');
      const r=alloc({k:'list',type:t,a:[],mod:0});evs.push(Z(`${C(srcOf(x))} 建立一個空的 ArrayList #${r.id}（size 是 0）`,`${C(srcOf(x))} creates an empty ArrayList #${r.id} (size 0)`));return r}
    if(b==='String'){const a=x.args.map(ev);if(!a.length)return Str('');if(a[0].t!=='String')throw CE(x.s,'new String(...) 裡面要放字串','new String(...) needs a String');
      hint(Z(`${C('new String(...)')} 一定會做出一個<b>新的</b>字串物件，就算內容和別的字串一樣`,`${C('new String(...)')} always makes a <b>new</b> String object, even if the text matches another string`));return Str(a[0].v)}
    if(b==='Integer'||b==='Double'){const a=x.args.map(ev);return coerce(b,a[0],x.args[0])}
    if(b==='File'){const a=x.args.map(ev);if(a.length!==1||a[0].t!=='String')throw CE(x.s,'new File(...) 裡面要放檔名字串','new File(...) needs a file name');
      const r=alloc({k:'obj',cls:'File',f:[{n:'name',type:'String',v:a[0],cls:'File'}]});evs.push(Z(`${C(srcOf(x))} 建立一個代表檔案 ${C(a[0].v)} 的 File 物件（還沒有開始讀）`,`${C(srcOf(x))} makes a File object for ${C(a[0].v)} (nothing is read yet)`));return r}
    if(b==='Scanner'){if(x.args.length!==1)throw CE(x.s,'new Scanner(...) 要放 System.in 或一個 File','new Scanner(...) needs System.in or a File');
      const g=x.args[0];let sc;
      if(g.k==='fld'&&g.n==='in'&&g.o.k==='name'&&g.o.n==='System'){if(!stdin)stdin={text:opts.input||'',pos:0};sc=stdin}
      else{const f=ev(g);const o=f.t==='ref'&&heap.get(f.id);if(!o||o.cls!=='File')throw CE(g.s,'new Scanner(...) 要放 System.in 或一個 File','new Scanner(...) needs System.in or a File');
        const nm=o.f[0].v.v;if(!(nm in FILES))throw JX('FileNotFoundException',`${nm} (No such file or directory)`,`找不到檔案 ${C(nm)}`,`The file ${C(nm)} does not exist`);sc={text:FILES[nm],pos:0}}
      const r=alloc({k:'obj',cls:'Scanner',f:[{n:'rest',type:'String',v:Str(sc.text),cls:'Scanner'}],sc});
      evs.push(Z(`${C(srcOf(x))} 建立 Scanner #${r.id}，準備從${sc===stdin?'鍵盤（輸入區）':'檔案'}一筆一筆讀資料`,`${C(srcOf(x))} creates Scanner #${r.id}, ready to read from ${sc===stdin?'the keyboard (the input box)':'the file'} item by item`));return r}
    if(b==='Object'){if(x.args.length)throw CE(x.s,'new Object() 不放參數','new Object() takes no arguments');return alloc({k:'obj',cls:'Object',f:[]})}
    if(EXC.test(b)&&!CL.has(b))throw CE(x.s,'例外物件請搭配 throw 使用，例如 throw new IllegalArgumentException("...")','Use exception objects with throw, e.g. throw new IllegalArgumentException("...")');
    const c=CL.get(b);
    if(!c||c.syn)throw CE(x.s,['Scanner','File','Random'].includes(b)?`這個網頁還不能模擬 ${b}`:`找不到類別 ${b}`,['Scanner','File','Random'].includes(b)?`${b} cannot be simulated on this page yet`:`Cannot find class ${b}`);
    if(c.iface)throw CE(x.s,`${b} 是介面（interface），不能 new。要 new 一個實作它的類別`,`${b} is an interface and cannot be instantiated; create an object of a class that implements it`);
    if(c.abstract)throw CE(x.s,`${b} 是抽象類別（abstract），不能直接 new，要 new 它的子類別`,`${b} is abstract and cannot be instantiated; create an object of one of its subclasses`);
    const a=x.args.map(ev);
    const ct=c.ctors.length?pick(c.ctors,a):null;
    if(c.ctors.length&&!ct)throw CE(x.s,`${b} 沒有接受 (${a.map(tname).join(', ')}) 的建構子。現有的建構子：${c.ctors.map(sigTxt).join('、')}`,`${b} has no constructor taking (${a.map(tname).join(', ')}). Its constructors: ${c.ctors.map(sigTxt).join(', ')}`);
    if(!c.ctors.length&&a.length)throw CE(x.s,`${b} 沒有寫建構子，Java 只會自動給一個不帶參數的 ${b}()，所以不能傳參數進去`,`${b} has no constructor, so Java only provides the no-argument ${b}(); you cannot pass arguments`);
    if(ct)privCheck(ct,x);
    const chain=[];for(let k=c;k&&!k.builtin;k=CL.get(k.sup))chain.unshift(k);
    const fs=[];for(const k of chain)for(const f of k.fields)if(!f.static)fs.push({n:f.name,type:f.type,v:defVal(f.type),cls:k.name,fin:f.fin});
    const ref=alloc({k:'obj',cls:b,f:fs});
    const dv=fs.map(f=>`${f.n} = ${txt(f.v)}`).join(', ');
    curLine=lineOf(x.s);
    snap(curLine,Z(`${C('new '+b)} 先在 heap 開一個新的 ${b} 物件 #${ref.id}。${fs.length?`欄位先放預設值（${C(dv)}），`:''}接著執行建構子`,`${C('new '+b)} first makes a new ${b} object #${ref.id} on the heap. ${fs.length?`Its fields start at their default values (${C(dv)}); `:''}next the constructor runs`));
    runCtor(c,ct,ref,a,null);
    evs.push(Z(`${C(srcOf(x))} 完成：${b} 物件 #${ref.id} 建好了，new 回傳它的參考`,`${C(srcOf(x))} is done: ${b} object #${ref.id} is ready, and new returns a reference to it`));
    return ref}
  function runCtor(c,ct,ref,a,how){
    const f={label:ct?sigTxt(ct):`${c.name}()`,cls:c.name,m:ct||{name:c.name,ret:'void',params:[],cls:c.name},this:ref,scopes:[[]],ctor:true};
    if(ct)ct.params.forEach((p,i)=>f.scopes[0].push({n:p.name,type:p.type,v:coerce(p.type,a[i],null)}));
    frames.push(f);
    const line=ct?ct.line:c.line;curLine=line;
    const ar=ct?argsZ(ct,a):Z('');
    snap(line,how||(ct?Z(`執行建構子 ${C(f.label)}：${C('this')} 指向剛建好的物件 #${ref.id}${ar.zh}。建構子的工作是幫欄位設定初始值`,`Runs the constructor ${C(f.label)}: ${C('this')} refers to the new object #${ref.id}${ar.en}. A constructor’s job is to give the fields their starting values`)
      :Z(`${c.name} 沒有寫建構子，Java 自動提供一個不帶參數、什麼都不做的預設建構子`,`${c.name} has no constructor, so Java supplies a default one that takes no arguments and does nothing`)));
    const body=ct?ct.body.body:[];let rest=body,viaThis=false;
    const first=body[0];
    if(first&&first.k==='expr'&&first.x.k==='ctorcall'){
      rest=body.slice(1);const cc=first.x;const sv=evs;evs=[];const a2=cc.args.map(ev);evs=sv;
      if(cc.which==='this'){viaThis=true;const ct2=pick(c.ctors,a2);if(!ct2)throw CE(cc.s,`${c.name} 沒有符合 ${srcOf(cc)} 的建構子`,`${c.name} has no constructor matching ${srcOf(cc)}`);
        runCtor(c,ct2,ref,a2,Z(`${C(srcOf(cc))}：先呼叫同一個類別的另一個建構子 ${C(sigTxt(ct2))}`,`${C(srcOf(cc))} first calls another constructor of the same class, ${C(sigTxt(ct2))}`))}
      else{const sc=CL.get(c.sup);
        if(sc.builtin){if(a2.length)throw CE(cc.s,`${c.name} 沒有父類別可以接收這些參數`,`${c.name} has no superclass to receive these arguments`)}
        else{const ct2=sc.ctors.length?pick(sc.ctors,a2):null;
          if(sc.ctors.length&&!ct2||!sc.ctors.length&&a2.length)throw CE(cc.s,`父類別 ${sc.name} 沒有符合 ${srcOf(cc)} 的建構子`,`The superclass ${sc.name} has no constructor matching ${srcOf(cc)}`);
          runCtor(sc,ct2,ref,a2,Z(`${C(srcOf(cc))}：先執行父類別 ${sc.name} 的建構子${ct2?' '+C(sigTxt(ct2)):''}，設定從 ${sc.name} 繼承來的欄位。物件還是同一個 #${ref.id}`,`${C(srcOf(cc))} first runs the superclass ${sc.name}’s constructor${ct2?' '+C(sigTxt(ct2)):''} to set up the fields inherited from ${sc.name}. It is still the same object #${ref.id}`))}}
      curLine=first.line;snap(first.line,Z(`回到 ${C(f.label)}，繼續執行下面的程式`,`Back in ${C(f.label)}; the rest of it runs next`));
    }else{const sc=CL.get(c.sup);
      if(sc&&!sc.builtin){
        if(sc.ctors.length&&!sc.ctors.some(k=>!k.params.length))throw CE(ct?ct.s:c.s,`父類別 ${sc.name} 沒有不帶參數的建構子，所以 ${c.name} 的建構子第一行一定要寫 super(...)`,`The superclass ${sc.name} has no no-argument constructor, so the first line of ${c.name}’s constructor must be super(...)`);
        runCtor(sc,sc.ctors.find(k=>!k.params.length)||null,ref,[],Z(`${c.name} 的建構子沒有寫 super(...)，Java 會自動先呼叫父類別的 ${C(sc.name+'()')}`,`${c.name}’s constructor does not call super(...), so Java first calls the superclass ${C(sc.name+'()')} automatically`))}}
    if(!viaThis)for(const fd of c.fields)if(!fd.static&&fd.init){const sv=evs;evs=[];
      const v=coerce(fd.type,fd.init.k==='arrlit'?arrLit(fd.init,fd.type):ev(fd.init),fd.init);
      heap.get(ref.id).f.find(s=>s.n===fd.name&&s.cls===c.name).v=v;evs=sv;
      curLine=fd.line;snap(fd.line,Z(`欄位宣告時就寫了初始值：${C(fd.name)} = ${show(v).zh}`,`The field declaration gives a starting value: ${C(fd.name)} = ${show(v).en}`))}
    const r=block(rest,true);
    if(r&&r.ret&&r.v.t!=='void')throw CE(0,'建構子不能回傳值','A constructor cannot return a value');
    if(ct){curLine=ct.endLine;snap(ct.endLine,Z(`${C(f.label)} 結束：物件 #${ref.id} 的欄位設定好了`,`${C(f.label)} ends: object #${ref.id} has its fields set`))}
    frames.pop()}

  /* --- 內建：String、ArrayList、Math…… --- */
  const intArg=(v,x)=>{if(v.t!=='int'&&v.t!=='char')throw CE(x.s,'這裡要放 int','An int is needed here');return v.v};
  const strArg=(v,x,what)=>{if(v.t==='null')throw npe(x,what);if(v.t!=='String')throw CE(x.s,'這裡要放 String','A String is needed here');return v.v};
  const STR_NEW=new Set(['toUpperCase','toLowerCase','trim','substring','replace','concat']);
  function strCall(s,x,a){const v=s.v,n=x.n,L=v.length;
    const need=k=>{if(a.length!==k)throw CE(x.s,`${n}() 要放 ${k} 個參數`,`${n}() takes ${k} argument(s)`)};
    const arg=i=>x.args[i];
    switch(n){
    case'length':need(0);return I(L);
    case'substring':{if(a.length<1||a.length>2)throw CE(x.s,'substring 要放 1 或 2 個參數','substring takes 1 or 2 arguments');
      const b=intArg(a[0],arg(0)),e=a.length>1?intArg(a[1],arg(1)):L;
      if(b<0||e>L||b>e)throw JX('StringIndexOutOfBoundsException',`begin ${b}, end ${e}, length ${L}`,`substring 的範圍不合法：${C(JSON.stringify(v))} 長度是 ${L}，要 0 ≤ 開始 ≤ 結束 ≤ ${L}，但給的是 ${b} 和 ${e}`,`Invalid substring range: ${C(JSON.stringify(v))} has length ${L}, so 0 ≤ begin ≤ end ≤ ${L} is needed, but got ${b} and ${e}`);
      const r=Str(v.slice(b,e));
      evs.push(Z(`${C(srcOf(x))} 取出索引 ${b} 到 ${e-1} 的字（不含 ${e}）：${C(JSON.stringify(r.v))}`,`${C(srcOf(x))} takes indexes ${b} to ${e-1} (not ${e}): ${C(JSON.stringify(r.v))}`));return r}
    case'indexOf':case'lastIndexOf':{if(a.length<1)need(1);const t=a[0].t==='char'?String.fromCharCode(a[0].v):strArg(a[0],arg(0),'indexOf');
      return I(n==='indexOf'?v.indexOf(t,a[1]?intArg(a[1],arg(1)):0):v.lastIndexOf(t))}
    case'charAt':{need(1);const i=intArg(a[0],arg(0));if(i<0||i>=L)throw JX('StringIndexOutOfBoundsException',`Index ${i} out of bounds for length ${L}`,`索引 ${i} 超出範圍：字串長度是 ${L}`,`Index ${i} is out of bounds: the string has length ${L}`);return CH(v.charCodeAt(i))}
    case'equals':need(1);return B(a[0].t==='String'&&a[0].v===v);
    case'equalsIgnoreCase':need(1);return B(a[0].t==='String'&&a[0].v.toLowerCase()===v.toLowerCase());
    case'compareTo':{need(1);const o=strArg(a[0],arg(0),'compareTo');let r=v.length-o.length;
      for(let i=0;i<Math.min(L,o.length);i++)if(v[i]!==o[i]){r=v.charCodeAt(i)-o.charCodeAt(i);break}
      evs.push(Z(`${C(srcOf(x))} 回傳 ${r}：${r<0?'負數，表示前面的字串在字典順序裡排在前面':r>0?'正數，表示前面的字串排在後面':'0，表示兩個字串一樣'}`,`${C(srcOf(x))} returns ${r}: ${r<0?'negative, so the first string comes earlier in dictionary order':r>0?'positive, so the first string comes later':'0, so the strings are equal'}`));return I(r)}
    case'toUpperCase':need(0);return Str(v.toUpperCase());
    case'toLowerCase':need(0);return Str(v.toLowerCase());
    case'trim':need(0);return Str(v.trim());
    case'isEmpty':need(0);return B(!L);
    case'contains':need(1);return B(v.includes(strArg(a[0],arg(0),'contains')));
    case'startsWith':need(1);return B(v.startsWith(strArg(a[0],arg(0),'startsWith')));
    case'endsWith':need(1);return B(v.endsWith(strArg(a[0],arg(0),'endsWith')));
    case'concat':need(1);return Str(v+strArg(a[0],arg(0),'concat'));
    case'replace':{need(2);const f=a[0].t==='char'?String.fromCharCode(a[0].v):strArg(a[0],arg(0),'replace'),t=a[1].t==='char'?String.fromCharCode(a[1].v):strArg(a[1],arg(1),'replace');return Str(v.split(f).join(t))}
    case'split':{need(1);const re=strArg(a[0],arg(0),'split');let parts=L?v.split(new RegExp(re)):[''];while(parts.length>1&&parts[parts.length-1]==='')parts.pop();
      const r=alloc({k:'arr',type:'String[]',a:parts.map(Str)});evs.push(Z(`${C(srcOf(x))} 把字串切開，放進新的 String 陣列 #${r.id}（${parts.length} 個）`,`${C(srcOf(x))} splits the string into a new String array #${r.id} (${parts.length} pieces)`));return r}
    case'hashCode':{let h=0;for(const c of v)h=(Math.imul(h,31)+c.charCodeAt(0))|0;return I(h)}
    case'toString':need(0);return s;
    }
    throw CE(x.s,`String 沒有 ${n}() 這個方法（或是這個網頁還沒有支援）`,`String has no method ${n}() (or it is not supported on this page yet)`)}
  function listCall(h,x,a){const n=x.n,L=h.a.length,et=targ(h.type);
    const ioobe=i=>JX('IndexOutOfBoundsException',`Index ${i} out of bounds for length ${L}`,L?`索引 ${i} 超出範圍：${C(srcOf(x.o))} 現在有 ${L} 個元素，索引只能是 0 到 ${L-1}`:`${C(srcOf(x.o))} 是空的，沒有任何元素`,L?`Index ${i} is out of bounds: ${C(srcOf(x.o))} has ${L} elements, so valid indexes are 0 to ${L-1}`:`${C(srcOf(x.o))} is empty`);
    const need=k=>{if(a.length!==k)throw CE(x.s,`${n}() 要放 ${k} 個參數`,`${n}() takes ${k} argument(s)`)};
    const ix=i=>intArg(a[i],x.args[i]);
    switch(n){
    case'size':need(0);return I(L);
    case'isEmpty':need(0);return B(!L);
    case'add':
      if(a.length===1){h.a.push(coerce(et,a[0],x.args[0]));h.mod++;evs.push(Z(`${C(srcOf(x))}：加在最後面（索引 ${L}），size 變成 ${L+1}`,`${C(srcOf(x))} adds it at the end (index ${L}); size becomes ${L+1}`));return B(true)}
      {need(2);const i=ix(0);if(i<0||i>L)throw ioobe(i);h.a.splice(i,0,coerce(et,a[1],x.args[1]));h.mod++;
        evs.push(Z(`${C(srcOf(x))}：插入到索引 ${i}${i<L?`，原本索引 ${i} 以後的元素<b>全部往後移一格</b>`:''}，size 變成 ${L+1}`,`${C(srcOf(x))} inserts at index ${i}${i<L?`; everything from index ${i} on <b>shifts right by one</b>`:''}; size becomes ${L+1}`));return VOID}
    case'get':{need(1);const i=ix(0);if(i<0||i>=L)throw ioobe(i);return h.a[i]}
    case'set':{need(2);const i=ix(0);if(i<0||i>=L)throw ioobe(i);const old=h.a[i];h.a[i]=coerce(et,a[1],x.args[1]);
      evs.push(Z(`${C(srcOf(x))}：把索引 ${i} 換成新的值，並回傳原本的值 ${show(old).zh}`,`${C(srcOf(x))} replaces index ${i} and returns the old value ${show(old).en}`));return old}
    case'remove':{need(1);
      if(a[0].t==='int'){const i=a[0].v;if(i<0||i>=L)throw ioobe(i);const old=h.a.splice(i,1)[0];h.mod++;
        evs.push(Z(`${C(srcOf(x))}：移除索引 ${i} 的元素 ${show(old).zh}${i<L-1?`，後面的元素<b>全部往前移一格</b>`:''}，size 變成 ${L-1}`,`${C(srcOf(x))} removes ${show(old).en} at index ${i}${i<L-1?`; everything after it <b>shifts left by one</b>`:''}; size becomes ${L-1}`));
        if(et==='Integer')hint(Z(`ArrayList&lt;Integer&gt; 的 remove(int) 是用<b>索引</b>刪除，不是刪除那個數字`,`For an ArrayList&lt;Integer&gt;, remove(int) removes by <b>index</b>, not by value`));return old}
      const i=h.a.findIndex(e=>eqls(e,a[0]));if(i>=0){h.a.splice(i,1);h.mod++}return B(i>=0)}
    case'contains':need(1);return B(h.a.some(e=>eqls(e,a[0])));
    case'indexOf':need(1);return I(h.a.findIndex(e=>eqls(e,a[0])));
    case'clear':need(0);h.a.length=0;h.mod++;return VOID;
    case'toString':need(0);return Str(toStr(R(h.id)));
    }
    throw CE(x.s,`ArrayList 沒有 ${n}() 這個方法（或是這個網頁還沒有支援）`,`ArrayList has no method ${n}() (or it is not supported on this page yet)`)}
  function boxedCall(o,x,a){
    switch(x.n){
    case'equals':return B(a.length===1&&a[0].t===o.t&&a[0].v===o.v);
    case'compareTo':{if(a.length!==1||!NUM.has(a[0].t))throw CE(x.s,'compareTo 要放一個數字','compareTo needs a number');return I(Math.sign(o.v-a[0].v))}
    case'intValue':return I(o.t==='double'?clampInt(o.v):o.v);
    case'doubleValue':return D(o.v);
    case'toString':return Str(toStr(o));
    }}
  function scanCall(h,x,a){const sc=h.sc,T=sc.text;
    const ws=()=>{while(sc.pos<T.length&&/\s/.test(T[sc.pos]))sc.pos++};
    const peekTok=()=>{let i=sc.pos;while(i<T.length&&/\s/.test(T[i]))i++;let j=i;while(j<T.length&&!/\s/.test(T[j]))j++;return T.slice(i,j)};
    const nse=()=>JX('NoSuchElementException','',sc===stdin?'輸入已經讀完了，沒有下一筆資料（在輸入區多打一些資料試試）':'檔案已經讀完了，沒有下一筆資料',sc===stdin?'The input has run out: there is nothing left to read (type more into the input box)':'The file has run out: there is nothing left to read');
    const upd=()=>{h.f[0].v=Str(T.slice(sc.pos))};
    const tok=()=>{ws();if(sc.pos>=T.length)throw nse();const s=peekTok();sc.pos+=s.length;return s};
    const from=sc===stdin?Z('輸入','the input'):Z('檔案','the file');
    switch(x.n){
    case'nextInt':{const save=sc.pos;const s=tok();if(!/^[+-]?\d+$/.test(s)){sc.pos=save;throw JX('InputMismatchException',`For input string: "${s}"`,`nextInt() 讀到 ${C(s)}，它不是整數`,`nextInt() read ${C(s)}, which is not an integer`)}
      upd();const v=I(clampInt(parseInt(s,10)));evs.push(Z(`${C(srcOf(x))} 從${from.zh}讀到下一個整數 ${C(s)}（換行還留在${from.zh}裡）`,`${C(srcOf(x))} reads the next integer from ${from.en}: ${C(s)} (the line break stays behind)`));return v}
    case'nextDouble':{const save=sc.pos;const s=tok();const v=Number(s);if(Number.isNaN(v)){sc.pos=save;throw JX('InputMismatchException',`For input string: "${s}"`,`nextDouble() 讀到 ${C(s)}，它不是數字`,`nextDouble() read ${C(s)}, which is not a number`)}
      upd();evs.push(Z(`${C(srcOf(x))} 從${from.zh}讀到下一個數字 ${C(s)}`,`${C(srcOf(x))} reads the next number from ${from.en}: ${C(s)}`));return D(v)}
    case'next':{const s=tok();upd();evs.push(Z(`${C(srcOf(x))} 從${from.zh}讀到下一個字（遇到空白就停）：${C(s)}`,`${C(srcOf(x))} reads the next word from ${from.en} (it stops at a space): ${C(s)}`));return Str(s)}
    case'nextLine':{if(sc.pos>=T.length)throw nse();let j=T.indexOf('\n',sc.pos);if(j<0)j=T.length;const s=T.slice(sc.pos,j).replace(/\r$/,'');sc.pos=Math.min(j+1,T.length);upd();
      evs.push(s?Z(`${C(srcOf(x))} 讀到這一行剩下的全部：${C(s)}`,`${C(srcOf(x))} reads the rest of the line: ${C(s)}`):Z(`${C(srcOf(x))} 讀到的是<b>空字串</b>：前一次 nextInt() 留下的換行被它讀走了`,`${C(srcOf(x))} reads an <b>empty string</b>: it picked up the line break left behind by the previous nextInt()`));return Str(s)}
    case'hasNext':return B(peekTok()!=='');
    case'hasNextInt':return B(/^[+-]?\d+$/.test(peekTok()));
    case'hasNextDouble':{const t=peekTok();return B(t!==''&&!Number.isNaN(Number(t)))}
    case'hasNextLine':return B(sc.pos<T.length);
    case'close':evs.push(Z(`${C(srcOf(x))}：讀完了，關掉 Scanner`,`${C(srcOf(x))}: done reading, so the Scanner is closed`));return VOID;
    }
    throw CE(x.s,`Scanner 沒有 ${x.n}() 這個方法（或是這個網頁還沒有支援）`,`Scanner has no method ${x.n}() (or it is not supported on this page yet)`)}
  function builtin(cn,x,a){const k=cn+'.'+x.n;
    const num=i=>{const v=a[i];if(!v||!NUM.has(v.t))throw CE(x.s,`${k} 需要數字`,`${k} needs a number`);return v.v};
    const anyD=()=>a.some(v=>v.t==='double');
    switch(k){
    case'Math.abs':return a[0].t==='double'?D(Math.abs(num(0))):I(Math.abs(num(0))|0);
    case'Math.pow':return D(Math.pow(num(0),num(1)));
    case'Math.sqrt':return D(Math.sqrt(num(0)));
    case'Math.random':{const r=D(Math.random());evs.push(Z(`${C('Math.random()')} 產生 0.0（含）到 1.0（不含）之間的隨機小數：${fmtD(r.v)}`,`${C('Math.random()')} gives a random double from 0.0 (inclusive) to 1.0 (exclusive): ${fmtD(r.v)}`));return r}
    case'Math.max':return anyD()?D(Math.max(num(0),num(1))):I(Math.max(num(0),num(1)));
    case'Math.min':return anyD()?D(Math.min(num(0),num(1))):I(Math.min(num(0),num(1)));
    case'Math.round':return I(clampInt(Math.floor(num(0)+0.5)));
    case'Math.floor':return D(Math.floor(num(0)));
    case'Math.ceil':return D(Math.ceil(num(0)));
    case'Integer.parseInt':case'Integer.valueOf':{if(a[0].t==='int')return a[0];const s=strArg(a[0],x.args[0],k);if(!/^[+-]?\d+$/.test(s))throw JX('NumberFormatException',`For input string: "${s}"`,`"${s}" 不是整數，不能轉成 int`,`"${s}" is not an integer, so it cannot become an int`);return I(clampInt(parseInt(s,10)))}
    case'Double.parseDouble':case'Double.valueOf':{if(NUM.has(a[0].t))return D(a[0].v);const s=strArg(a[0],x.args[0],k);const v=Number(s);if(s.trim()===''||Number.isNaN(v))throw JX('NumberFormatException',`For input string: "${s}"`,`"${s}" 不是數字`,`"${s}" is not a number`);return D(v)}
    case'Integer.toString':case'String.valueOf':case'Double.toString':return Str(toStr(a[0]));
    case'Integer.compare':return I(Math.sign(num(0)-num(1)));
    case'Double.compare':return I(Math.sign(num(0)-num(1)));
    case'Arrays.toString':{const v=a[0];if(v.t==='null')return lit('null');const o=v.t==='ref'&&heap.get(v.id);if(!o||o.k!=='arr')throw CE(x.s,'Arrays.toString 要放陣列','Arrays.toString needs an array');return Str('['+o.a.map(toStr).join(', ')+']')}
    case'Collections.sort':{const v=a[0];const o=v&&v.t==='ref'&&heap.get(v.id);if(!o||o.k!=='list')throw CE(x.s,'Collections.sort 要放 ArrayList','Collections.sort needs an ArrayList');
      const cmp=(p,q)=>{if(NUM.has(p.t)&&NUM.has(q.t))return p.v-q.v;if(p.t==='String'&&q.t==='String')return p.v<q.v?-1:p.v>q.v?1:0;
        if(p.t==='ref'){const h=heap.get(p.id);const m=h.k==='obj'&&pick(methodsOf(h.cls,'compareTo'),[q]);if(m)return invoke(m,p,[q],Z(`排序時 Java 呼叫 ${C(`#${p.id}.compareTo(#${q.id})`)} 來決定誰排前面`,`To sort, Java calls ${C(`#${p.id}.compareTo(#${q.id})`)} to decide which comes first`)).v}
        throw CE(x.s,'這些元素不能比大小：要實作 Comparable 的 compareTo','These elements cannot be compared: implement Comparable’s compareTo')};
      const arr=o.a;for(let i=1;i<arr.length;i++){const k=arr[i];let j=i-1;while(j>=0&&cmp(arr[j],k)>0){arr[j+1]=arr[j];j--}arr[j+1]=k}o.mod++;
      evs.push(Z(`${C(srcOf(x))} 把 ArrayList 由小到大排好`,`${C(srcOf(x))} sorts the ArrayList from smallest to largest`));return VOID}
    case'Character.isDigit':return B(/\d/.test(String.fromCharCode(num(0))));
    case'Character.isLetter':return B(/\p{L}/u.test(String.fromCharCode(num(0))));
    case'Character.isUpperCase':{const c=String.fromCharCode(num(0));return B(c!==c.toLowerCase())}
    case'Character.toUpperCase':return CH(String.fromCharCode(num(0)).toUpperCase().charCodeAt(0));
    case'Character.toLowerCase':return CH(String.fromCharCode(num(0)).toLowerCase().charCodeAt(0));
    }
    throw CE(x.s,`找不到 ${k}()（或是這個網頁還沒有支援）`,`Cannot find ${k}() (or it is not supported on this page yet)`)}

  /* --- 敘述 --- */
  function block(body,scope){const f=top();if(scope)f.scopes.push([]);
    for(const st of body){const r=exec(st);if(r){if(scope)f.scopes.pop();return r}}
    if(scope)f.scopes.pop()}
  function plain(s,fn,fallback){const sv=evs;evs=[];fn();const ls=evs;evs=sv;curLine=s.line;
    snap(s.line,ls.length?join(null,ls):fallback||Z(`執行 ${C(srcOf(s))}`,`Runs ${C(srcOf(s))}`))}
  function condNote(c,v){const vs=c.k==='bin'&&c._v&&!(c.a.k==='lit'&&c.b.k==='lit')?`（${txt(c._v[0])} ${c.op} ${txt(c._v[1])}）`:'';
    const ve=vs?` (${txt(c._v[0])} ${c.op} ${txt(c._v[1])})`:'';
    return Z(`條件 ${C(srcOf(c))}${vs} 是 <b>${v}</b>`,`The condition ${C(srcOf(c))}${ve} is <b>${v}</b>`)}
  function test(c){const sv=evs;evs=[];const v=ev(c);needBool(v,c);const ls=evs;evs=sv;return[v.v,ls]}
  function declInit(s){for(const d of s.vars){let v;
      if(d.init){v=d.init.k==='arrlit'?arrLit(d.init,s.type):ev(d.init);v=coerce(s.type,v,d.init)}
      declare(d.name,s.type,d.init?v:undefined,d.s,{fin:s.fin});
      const dc=C(s.type+' '+d.name);
      if(!d.init)evs.push(Z(`宣告 ${dc}，還沒有給值`,`Declares ${dc} with no value yet`));
      else if(v.t==='ref'&&d.init.k==='new')evs.push(Z(`宣告 ${dc}，存入物件 #${v.id} 的<b>參考</b>：變數裡放的不是物件本身，而是「物件在哪裡」（箭頭）`,`Declares ${dc} and stores a <b>reference</b> to object #${v.id}: the variable holds where the object is (the arrow), not the object itself`));
      else if(v.t==='ref'&&isCopy(d.init))evs.push(Z(`宣告 ${dc}，複製 ${C(srcOf(d.init))} 裡的參考：兩個變數指向<b>同一個</b>${show(v).zh}，沒有產生新的物件`,`Declares ${dc} and copies the reference in ${C(srcOf(d.init))}: both refer to the <b>same</b> ${show(v).en}; no new object is made`));
      else evs.push(Z(`宣告 ${dc}，值是 ${show(v).zh}`,`Declares ${dc} with the value ${show(v).en}`))}}
  function exec(s){const mark=pins.length;try{return exec0(s)}finally{if(pins.length>mark)pins.length=mark}}
  function exec0(s){
    curLine=s.line;
    switch(s.k){
    case'block':return block(s.body,true);
    case'empty':return;
    case'decl':plain(s,()=>declInit(s));return;
    case'expr':{const x=s.x;
      if(x.k==='ctorcall')throw CE(x.s,`${x.which}(...) 只能寫在建構子的第一行`,`${x.which}(...) may only appear as the first line of a constructor`);
      plain(s,()=>{const v=ev0(x);
        if(x.k==='call'&&x.o&&v.t==='String'&&STR_NEW.has(x.n)&&stype(x.o)==='String')hint(Z(`字串不可變（immutable）：${C(srcOf(x))} 回傳一個<b>新的</b>字串，${C(srcOf(x.o))} 本身沒有變。結果沒有存起來，就這樣丟掉了`,`Strings are immutable: ${C(srcOf(x))} returns a <b>new</b> string, and ${C(srcOf(x.o))} itself is unchanged. The result is not stored, so it is lost`));
        else if(x.k==='call'&&v.t!=='void'&&!evs.length)evs.push(Z(`${C(srcOf(x))} 回傳 ${show(v).zh}，但沒有存起來`,`${C(srcOf(x))} returns ${show(v).en}, but it is not stored`));
      },x.k==='call'?Z(`回到 ${C(top().label)}：${C(srcOf(x))} 執行完了`,`Back in ${C(top().label)}: ${C(srcOf(x))} has finished`):null);return}
    case'if':{const[v,ls]=test(s.c);curLine=s.line;
      const tail=v?Z('，執行 if 底下的區塊',', so the if block runs'):s.b?(s.b.k==='if'?Z('，接著檢查 else if',', so the else if is checked next'):Z('，執行 else 的區塊',', so the else block runs')):Z('，跳過 if 的區塊',', so the if block is skipped');
      snap(s.line,mergeComma(condNote(s.c,v),tail,ls));
      return v?exec(s.a):s.b?exec(s.b):undefined}
    case'while':{for(let it=1;;it++){const[v,ls]=test(s.c);curLine=s.line;
        snap(s.line,mergeComma(condNote(s.c,v),v?Z(`，進入迴圈（第 ${it} 圈）`,`, so the loop runs (pass ${it})`):Z('，離開迴圈',', so the loop ends'),ls));
        if(!v)return;const r=exec(s.body);if(r){if(r.brk)return;if(r.ret)return r}}}
    case'do':{for(let it=1;;it++){const r=exec(s.body);if(r){if(r.brk)return;if(r.ret)return r}
        const[v,ls]=test(s.c);curLine=s.wline;snap(s.wline,mergeComma(condNote(s.c,v),v?Z('，回到 do 再跑一圈',', so it goes back to do'):Z('，離開迴圈',', so the loop ends'),ls));if(!v)return}}
    case'for':{const f=top();f.scopes.push([]);
      if(s.init.length){const sv=evs;evs=[];for(const st of s.init){if(st.k==='decl')declInit(st);else ev0(st.x)}const ls=evs;evs=sv;curLine=s.line;
        snap(s.line,join(Z('for 迴圈開始，先做初始設定：','The for loop starts with its setup: '),ls))}
      for(let it=1;;it++){
        let v=true,ls=[];if(s.c)[v,ls]=test(s.c);curLine=s.line;
        snap(s.line,s.c?mergeComma(condNote(s.c,v),v?Z(`，執行第 ${it} 圈`,`, so pass ${it} runs`):Z('，迴圈結束',', so the loop ends'),ls):Z(`執行第 ${it} 圈`,`Pass ${it}`));
        if(!v)break;
        const r=exec(s.body);
        if(r&&r.brk)break;if(r&&r.ret)return r;
        if(s.upd.length){const sv=evs;evs=[];s.upd.forEach(u=>ev0(u));const ls2=evs;evs=sv;curLine=s.line;snap(s.line,join(Z('這一圈結束，更新：','End of the pass; the update runs: '),ls2))}}
      f.scopes.pop();return}
    case'foreach':{const col=ev(s.x);if(col.t==='null')throw npe(s.x,'for-each');
      if(col.t==='String')throw CE(s.x.s,'字串不能直接用 for-each 走訪；要用一般的 for 迴圈配合 substring','A String cannot be used in a for-each loop; use a regular for loop with substring');
      const h=col.t==='ref'&&heap.get(col.id);if(!h||h.k==='obj')throw CE(s.x.s,'for-each 只能走訪陣列或 ArrayList','for-each only works on arrays and ArrayLists');
      const mc=h.mod;
      for(let i=0;;i++){
        if(h.k==='list'&&h.mod!==mc)throw JX('ConcurrentModificationException','','用 for-each 走訪 ArrayList 的時候，迴圈裡不能 add 或 remove，會讓走訪亂掉。要刪除元素，請改用一般的 for 迴圈（最好倒著走）','You cannot add or remove while a for-each loop walks an ArrayList. To remove elements, use a regular for loop (ideally going backwards)');
        curLine=s.line;
        if(i>=h.a.length){snap(s.line,Z(`${C(srcOf(s.x))} 的元素都走完了，迴圈結束`,`Every element of ${C(srcOf(s.x))} has been visited; the loop ends`));break}
        top().scopes.push([]);
        const v=coerce(s.type,h.a[i],null);declare(s.name,s.type,v,s.s,{fe:true});
        snap(s.line,Z(`第 ${i+1} 圈：${C(s.name)} 拿到第 ${i} 個元素的值 ${show(v).zh}`+(i===0&&PRIMS.has(s.type)?`。${C(s.name)} 是複製出來的值，改它不會改到原本的${h.k==='list'?' ArrayList':'陣列'}`:''),`Pass ${i+1}: ${C(s.name)} gets the value of element ${i}, ${show(v).en}`+(i===0&&PRIMS.has(s.type)?`. ${C(s.name)} is a copy, so changing it does not change the original`:'')));
        const r=exec(s.body);top().scopes.pop();
        if(r&&r.brk)break;if(r&&r.ret)return r}
      return}
    case'ret':{const f=top();const m=f.m;let v=VOID;
      if(s.x){if(f.ctor||m.ret==='void')throw CE(s.x.s,f.ctor?'建構子不能回傳值':'void 方法不能回傳值',f.ctor?'A constructor cannot return a value':'A void method cannot return a value');
        const sv=evs;evs=[];v=coerce(m.ret,ev(s.x),s.x);const ls=evs;evs=sv;curLine=s.line;
        snap(s.line,join(null,[...ls,Z(`回傳 ${show(v).zh}，${C(m.name+'()')} 結束，回到呼叫它的地方`,`Returns ${show(v).en}; ${C(m.name+'()')} ends and goes back to where it was called`)]))}
      else{if(m.ret&&m.ret!=='void'&&!f.ctor)throw CE(s.s,`${m.name}() 要回傳一個 ${m.ret}`,`${m.name}() must return a ${m.ret}`);curLine=s.line;
        snap(s.line,Z(`return：${C(m.name+'()')} 在這裡直接結束`,`return: ${C(m.name+'()')} ends here`))}
      return{ret:true,v}}
    case'brk':snap(s.line,Z('break：立刻跳出迴圈','break: leave the loop right away'));return{brk:true};
    case'cnt':snap(s.line,Z('continue：跳過這一圈剩下的程式，直接進入下一圈','continue: skip the rest of this pass and go on to the next'));return{cnt:true};
    case'throw':{const x=s.x;
      if(x.k==='new'&&EXC.test(base(x.type))&&!CL.has(base(x.type))){const m=x.args.length?toStr(ev(x.args[0])):'';throw JX(base(x.type),m,`程式自己丟出 ${base(x.type)}${m?'：'+esc(m):''}`,`The program throws ${base(x.type)}${m?': '+esc(m):''}`)}
      throw CE(x.s,'throw 後面請寫 new 某某Exception(...)','Write throw new SomeException(...)')}
    }
    throw CE(s.s,'看不懂這個敘述','Cannot understand this statement')}
  function mergeComma(a,b,ls){return join(Z(a.zh+b.zh,a.en+b.en),ls)}

  /* --- 開始執行 --- */
  const PKG={ConcurrentModificationException:'java.util.',InputMismatchException:'java.util.',NoSuchElementException:'java.util.',FileNotFoundException:'java.io.'};
  let mainC=null,mainM=null,limited=false;
  try{
    for(const c of classes){if(CL.has(c.name))throw CE(c.s,`類別 ${c.name} 寫了兩次`,`Class ${c.name} is defined twice`);CL.set(c.name,c)}
    for(const c of classes){
      if(c.sup&&!CL.has(c.sup))throw CE(c.s,`找不到父類別 ${c.sup}`,`Cannot find the superclass ${c.sup}`);
      if(c.sup&&CL.get(c.sup).iface)throw CE(c.s,`${c.sup} 是介面，要用 implements，不是 extends`,`${c.sup} is an interface: use implements, not extends`);
      for(const i of c.ifs){if(!CL.has(i)&&!BUILTIN_IF.has(i))throw CE(c.s,`找不到介面 ${i}`,`Cannot find the interface ${i}`);
        if(CL.has(i)&&!CL.get(i).iface&&!CL.get(i).builtin)throw CE(c.s,`${i} 是類別，要用 extends，不是 implements`,`${i} is a class: use extends, not implements`)}
      for(let k=CL.get(c.sup),n=0;k&&!k.builtin;k=CL.get(k.sup))if(++n>50||k===c)throw CE(c.s,'類別的繼承繞成一圈了','The class hierarchy loops back on itself');
      if(!c.abstract){const need=[];
        const walkI=i=>{const ic=CL.get(i);if(!ic||ic.builtin)return;ic.methods.forEach(m=>{if(m.abstract)need.push([m,i])});ic.ifs.forEach(walkI)};
        for(let k=c;k&&!k.builtin;k=CL.get(k.sup)){k.methods.forEach(m=>{if(m.abstract)need.push([m,k.name])});k.ifs.forEach(walkI)}
        const has=m=>{for(let k=c;k&&!k.builtin;k=CL.get(k.sup))if(k.methods.some(x=>x.name===m.name&&x.params.length===m.params.length&&!x.abstract))return true;
          const wi=i=>{const ic=CL.get(i);return ic&&!ic.builtin&&(ic.methods.some(x=>x.name===m.name&&x.params.length===m.params.length&&!x.abstract)||ic.ifs.some(wi))};
          for(let k=c;k&&!k.builtin;k=CL.get(k.sup))if(k.ifs.some(wi))return true;return false};
        const miss=need.find(([m])=>!has(m));
        if(miss)throw CE(c.s,`${c.name} 不是 abstract 類別，所以一定要寫出 ${miss[1]} 的抽象方法 ${sigTxt(miss[0])}`,`${c.name} is not abstract, so it must implement the abstract method ${sigTxt(miss[0])} from ${miss[1]}`)}
      statics.set(c.name,c.fields.filter(f=>f.static).map(f=>({n:f.name,type:f.type,v:defVal(f.type),cls:c.name,fin:f.fin})))}
    for(const c of classes){const fs=c.fields.filter(f=>f.static&&f.init);if(!fs.length)continue;
      frames.push({label:'static',cls:c.name,m:{name:'static',ret:'void',params:[],cls:c.name},this:null,scopes:[[]],ctor:false});
      for(const fd of fs){const v=coerce(fd.type,fd.init.k==='arrlit'?arrLit(fd.init,fd.type):ev(fd.init),fd.init);statics.get(c.name).find(s=>s.n===fd.name).v=v}
      frames.pop()}
    evs=[];
    for(const c of classes){const m=c.methods.find(m=>m.name==='main'&&m.static&&m.params.length===1&&m.params[0].type==='String[]');if(m&&(!mainM||c.pub)){mainC=c;mainM=m}}
    if(!mainM)throw CE(0,'找不到 main 方法：程式要從 public static void main(String[] args) 開始執行','No main method: a program starts at public static void main(String[] args)');
    frames.push({label:'main',cls:mainC.name,m:mainM,this:null,scopes:[[]]});
    const syn=!!mainC.syn;
    snap(syn?-1:mainM.line,syn?Z('按「下一步」開始，一次執行一行','Press Next to start; each step runs one line'):Z('程式從 main 方法開始執行','The program starts in the main method'));
    const r=block(mainM.body.body,false);
    curLine=syn?-1:mainM.endLine;
    snap(curLine,r&&r.ret?Z('main 在 return 結束，程式執行完畢','main returns, so the program ends'):Z('main 結束，程式執行完畢','main ends, so the program is finished'));
  }catch(e){
    if(e.cerr)return{cerr:{line:e.pos?lineOf(e.pos):curLine,msg:e.msg},steps:[],classes:[]};
    if(e.jex){const full=(PKG[e.type]||'java.lang.')+e.type;out+=`Exception in thread "main" ${full}${e.jmsg?': '+e.jmsg:''}\n`;
      if(steps.length>=LIMIT)steps.pop();
      snap(curLine,Z(`<b>執行時發生錯誤 ${e.type}</b>：${e.msg.zh}`,`<b>Run-time error ${e.type}</b>: ${e.msg.en}`),true)}
    else if(e===LIM){limited=true;const last=steps[steps.length-1];
      last.note=Z(`已經執行了 ${LIMIT} 步，先停在這裡（可能是無窮迴圈，或程式太長）。<br>`+last.note.zh,`Stopped after ${LIMIT} steps (maybe an infinite loop, or the program is too long).<br>`+last.note.en);last.err=true}
    else{console.error(e);return{cerr:{line:curLine,msg:Z('直譯器內部錯誤：'+esc(e&&e.message||e),'Internal error: '+esc(e&&e.message||e))},steps:[],classes:[]}}
  }
  const info=classes.filter(c=>!c.syn&&(c.fields.length||c.ctors.length||c.methods.some(m=>!m.static)||c.iface||c.abstract||c.sup!=='Object'||classes.some(k=>k.sup===c.name||k.ifs.includes(c.name)))).map(c=>({
    name:c.name,sup:c.sup&&c.sup!=='Object'?c.sup:null,ifs:c.ifs,iface:c.iface,abstract:c.abstract&&!c.iface,
    fields:c.fields.map(f=>({n:f.name,type:f.type,static:f.static,priv:f.priv,prot:f.prot})),
    ctors:c.ctors.map(m=>({sig:sigTxt(m),priv:m.priv})),
    methods:c.methods.filter(m=>m.name!=='main').map(m=>({sig:`${sigTxt(m)} : ${m.ret}`,priv:m.priv,prot:m.prot,static:m.static,abstract:m.abstract}))}));
  return{steps,classes:info,limit:limited,stdin:!!stdin};
}

window.JInterp={run,fmtD};
})();
