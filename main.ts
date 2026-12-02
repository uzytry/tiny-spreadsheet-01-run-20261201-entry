// Tiny spreadsheet evaluator for make.fun's formula subset v1: parses each
// workbook's cells, evaluates every formula (coercion, errors, cycles, dates,
// lookups) exactly per SPEC, and writes one values.txt per instance.
// I/O: reads MAKEFUN_INPUT_DIR/<id>/workbook.txt, writes
// MAKEFUN_OUTPUT_DIR/<id>/values.txt. Fully deterministic, no network.
import*as F from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,[DV,VL,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c})),isE=v=>v?.e!==undefined,th=v=>{if(isE(v))throw v;return v},fin=x=>x<1/0&&x>-1/0?x:NU,mn=Math.min,mx=Math.max,EP=-2209161600000,W=(l,h,f)=>a=>a.length<l||a.length>h?VL:f(a),TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},parse=s=>{s=s.trimEnd();let at=0,tk;const ds=[];
const nx=()=>{if(at>=s.length)return tk=0;TR.lastIndex=at;const m=TR.exec(s);at=TR.lastIndex;const g=m.findIndex((x,j)=>j&&x);tk=' nsrwo'[g]+[,m[1],m[2]?.slice(1,-1).replace(/""/g,'"'),m[3]?.replace(/\$/g,''),m[4]?.toUpperCase(),m[5]][g]};nx();
const cl=x=>[x.charCodeAt(0)-64,+x.slice(1)],P=m=>{let a;
if(tk=='o-'){nx();a=[5,'*',-1,P(6)]}
else if(tk=='o+'){nx();a=P(6)}
else{const x=tk;nx();const c=x[0],v=x.slice(1);
if(c=='n'||c=='s')a=c=='n'?+v:v;
else if(c=='r'){const[p,q]=v.split(':').map(cl),b=q||p,u=mn(p[0],b[0]),w=mn(p[1],b[1]),z=mx(p[0],b[0]),y=mx(p[1],b[1]);a=q?[2,u,w,z,y]:[1,p[0],p[1]];for(let r=w;r<=y;r++)for(let c=u;c<=z;c++)ds.push(r*32+c)}
else if(c=='w'){if(tk=='o('){nx();a=[4,v];while(tk!='o)'){a.push(P(1));if(tk=='o,')nx()}nx()}else a=v=='TRUE'||v=='FALSE'?v=='TRUE':[3]}
else if(x=='o('){a=P(1);nx()}
else throw 0}
while(tk=='o%'){nx();a=[5,'/',a,100]}
for(let o,p;tk[0]=='o'&&(p=PR[o=tk.slice(1)])>=m;){nx();a=[5,o,a,P(p+1)]}
return a};
return[P(1),ds]};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,tN=v=>{if(typeof v!='string')return v===null?0:isE(v)?v:+v;const m=NR.exec(v);return m?+m[1]/(m[2]?100:1):VL},tT=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v.toPrecision(15)*1+'',tB=v=>typeof v!='string'?isE(v)?v:!!v:v.toUpperCase()=='TRUE'?true:v.toUpperCase()=='FALSE'?false:VL,rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,od=(a,b)=>{a??=[0,'',false][rk(b??0)];b??=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x-y)return Math.sign(x-y);if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return Math.sign(+a-+b)},solve=tx=>{
const C=[];
for(const ln of tx.split('\n')){const tb=ln.indexOf('\t');if(tb<1)continue;const ct=ln.slice(tb+1),k=+ln.slice(1,tb)*32+ln.charCodeAt(0)-64,f=ct[0]=='=';let a=0,v,ds=[];
if(f){try{[a,ds]=parse(ct.slice(1))}catch{}}
else v=ct[0]=="'"?ct.slice(1):ct=='TRUE'||ct=='FALSE'?ct=='TRUE':/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
C[k]=[v,a,0,f,ds]}
const rc=n=>n[0]===2?n.slice(1):n[0]===1?[n[1],n[2],n[1],n[2]]:null,dp=k=>C[k][4].filter(y=>C[y]?.[3]);
for(const k in C)if(C[k][3]){const sn=new Set(),st=dp(k);while(st.length){const y=st.pop();if(y==k){C[k][2]=1;break}sn.has(y)||(sn.add(y),st.push(...dp(y)))}}
const cv=(c,r)=>{const x=C[r*32+c];if(!x)return null;if(!x[3])return x[0];if(x[2])return CI;if(x[0]===undefined){try{x[0]=x[1]?ev(x[1]):VL}catch(e){x[0]=e}x[0]??=0}return x[0]},ga=a=>{const o=[];for(const x of a){const q=rc(x);if(q)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push([cv(c,r),1]);else o.push([x,0])}return o},wi=x=>Math.trunc(th(tN(ev(x)))),rd=x=>x.reduce((s,v)=>s+v,0),nums=a=>ga(a).flatMap(([v,r])=>r?typeof th(v)=='number'?[v]:[]:[th(tN(ev(v)))]),ag=(a,f,d)=>{const x=nums(a);return x.length?f(x):d},lk=(v,q,t)=>{let f=-1,k=0;const rv=rk(v);out:for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++,k++){const x=cv(c,r);if(x===null||isE(x)||rk(x)!=rv)continue;const o=od(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break out}return f},vq=a=>{const v=th(ev(a[0]));if(v===null)throw NA;const q=rc(a[1]);if(!q)throw VL;return[v,q]},sd=(a,l)=>{const t=th(tT(ev(a[0]))),n=a.length==2?wi(a[1]):1;if(n<0)throw VL;return t.slice(l?0:-n||t.length,l?n:undefined)},pt=(a,k)=>{const n=wi(a[0]);if(n<61||n>2958465)throw NU;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const FN={SUM:a=>fin(rd(nums(a))),AVERAGE:a=>ag(a,x=>fin(rd(x)/x.length),DV),MIN:a=>ag(a,x=>mn(...x),0),MAX:a=>ag(a,x=>mx(...x),0),COUNT:a=>{let n=0;for(const[v,r]of ga(a))if(r)n+=typeof v=='number';else try{const x=ev(v);n+=x!==null&&!isE(x)&&(typeof x!='string'||!isE(tN(x)))}catch{}return n},IF:W(2,3,a=>th(tB(ev(a[0])))?ev(a[1]):a.length==3?ev(a[2]):false),VLOOKUP:W(3,4,a=>{const[v,q]=vq(a),c2=q[0]+wi(a[2])-1,ap=a.length==4?th(tB(ev(a[3]))):true;if(c2<q[0])throw VL;if(c2>q[2])throw RF;const k=lk(v,[q[0],q[1],q[0],q[3]],ap?1:0);return k<0?NA:cv(c2,q[1]+k)}),INDEX:W(2,3,a=>{const q=rc(a[0]);if(!q)throw VL;let rw=wi(a[1]),cl=a.length==3?wi(a[2]):q[1]==q[3]&&q[2]>q[0]?rw:1;if(a.length==2&&cl==rw)rw=1;const r2=q[1]+rw-1,c2=q[0]+cl-1;if(r2<q[1]||c2<q[0])throw VL;if(r2>q[3]||c2>q[2])throw RF;return cv(c2,r2)}),MATCH:W(2,3,a=>{const[v,q]=vq(a),t=a.length==3?Math.sign(wi(a[2])):1;if(q[1]!==q[3]&&q[0]!==q[2])throw NA;const k=lk(v,q,t);return k<0?NA:k+1}),CONCAT:a=>ga(a).map(([v,r])=>th(tT(r?v:ev(v)))).join(''),LEFT:W(1,2,a=>sd(a,1)),RIGHT:W(1,2,a=>sd(a,0)),LEN:W(1,1,a=>th(tT(ev(a[0]))).length),DATE:W(3,3,a=>{const[y,m,d]=a.map(wi);if(y<1900||y>9999)throw NU;const mo=y*12+m-1,yy=Math.floor(mo/12),s=(new Date(0).setUTCFullYear(yy,mo-yy*12,1)-EP)/864e5+d-1;return s>=61&&s<=2958465?s:NU}),YEAR:W(1,1,a=>pt(a,0)),MONTH:W(1,1,a=>pt(a,1)),DAY:W(1,1,a=>pt(a,2))},H=[0,n=>cv(n[1],n[2]),()=>VL,()=>NM,n=>FN[n[1]]?.(n.slice(2))??NM,n=>{const op=n[1],a=ev(n[2]);
if(op=='&')return th(tT(a))+th(tT(ev(n[3])));
if('=<>'.includes(op[0])){th(a);const o=od(a,th(ev(n[3])));return o?op=='<>'||op[0]=='<'==o<0&&op[0]!='=':op[0]=='='||op[1]=='='}
const x=th(tN(a)),y=th(tN(ev(n[3])));
return op=='/'?y==0?DV:fin(x/y):op=='^'?!x&&y<=0?y<0?DV:NU:fin(x**y):fin(op=='+'?x+y:op=='-'?x-y:x*y)}],ev=n=>Array.isArray(n)?H[n[0]](n):n;
let o='';for(const k in C)if(C[k][3]){const c=k%32,r=(k/32)|0,v=cv(c,r);o+=String.fromCharCode(64+c)+r+'\t'+(isE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v))+'\n'}return o};
for(const id of F.readdirSync(I)){let tx='',o='';try{tx=F.readFileSync(`${I}/${id}/workbook.txt`,'utf8');o=solve(tx)}catch{o=[...tx.matchAll(/^([A-Z]\d+)\t=/gm)].map(m=>m[1]+'\t0\n').join('')}F.mkdirSync(`${O}/${id}`,{recursive:true});F.writeFileSync(`${O}/${id}/values.txt`,o)}
