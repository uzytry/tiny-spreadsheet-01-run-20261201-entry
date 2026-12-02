import*as F from'fs';const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,[DV,VL,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e})),th=v=>v?.e?(()=>{throw v})():v,
fin=x=>isFinite(x)?x:NU,mn=Math.min,mx=Math.max,EP=-22091616e5,BL=[0,'',!1],W=(l,h,f)=>a=>a.length<l|a.length>h?VL:f(a),
TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
parse=s=>{s=s.trim();let at=0,tk,ds=[],nx=()=>{if(!s[at])return tk=0;TR.lastIndex=at;const m=TR.exec(s);at=TR.lastIndex;const g=m.findIndex((x,j)=>j&&x);
tk=' nsrwo'[g]+[,m[1],m[2]?.slice(1,-1).replace(/""/g,'"'),m[3]?.replace(/\$/g,''),m[4]?.toUpperCase(),m[5]][g]},
P=m=>{let a;if(tk=='o-'){nx();a=[5,'*',-1,P(6)]}else if(tk=='o+'){nx();a=P(6)}
else{const x=tk;nx();const c=x[0],v=x.slice(1);if(c=='n'||c=='s')a=c=='n'?+v:v;
else if(c=='r'){const[p,q]=v.split(':').map(x=>[x.charCodeAt(0)-64,+x.slice(1)]),b=q||p,u=mn(p[0],b[0]),w=mn(p[1],b[1]),z=mx(p[0],b[0]),y=mx(p[1],b[1]);a=q?[2,u,w,z,y]:[1,p[0],p[1]];
for(let r=w;r<=y;r++)for(let c=u;c<=z;c++)ds.push(r*32+c)}
else if(c=='w'){if(tk=='o('){nx();a=[4,v];while(tk!='o)'){a.push(P(1));tk=='o,'&&nx()}nx()}else a=v=='TRUE'?!0:v=='FALSE'?!1:[3]}
else if(x=='o('){a=P(1);nx()}else throw 0}while(tk=='o%'){nx();a=[5,'/',a,100]}
for(let o,p;tk[0]=='o'&&(p=[2,3,3,4,4,5]['&+-*/^'.indexOf(o=tk.slice(1))]??+(o[0]>'/'))>=m;){nx();a=[5,o,a,P(p+1)]}
return a};nx();return[P(1),ds]};
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i,tN=v=>typeof v=='string'?(m=>m?m[1]/100**!!m[2]:VL)(NR.exec(v)):v==null?0:v?.e?v:+v,
tT=v=>typeof v=='string'?v:v==null?'':v?.e?v:v===!0?'TRUE':v===!1?'FALSE':+v.toPrecision(15)+'',
tB=v=>typeof v!='string'?v?.e?v:!!v:{TRUE:1,FALSE:0}[v.toUpperCase()]??VL,rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,
od=(a,b)=>{a??=BL[rk(b??0)];b??=BL[rk(a)];const x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;
if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return(p>q)-(p<q)}return(+a>+b)-(+a<+b)},
solve=tx=>{const C=[];for(const ln of tx.split('\n')){const tb=ln.search('\t');if(tb<1)continue;const ct=ln.slice(tb+1),k=+ln.slice(1,tb)*32+ln.charCodeAt(0)-64,f=ct[0]=='=';let a=0,v,ds=[];
if(f){try{[a,ds]=parse(ct.slice(1))}catch{}}
else v=ct[0]=="'"?ct.slice(1):ct=='TRUE'?!0:ct=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;C[k]=[v,a,0,f,ds]}
const rc=n=>n[0]===2?n.slice(1):n[0]===1?[n[1],n[2],n[1],n[2]]:null,dp=k=>C[k][4].filter(y=>C[y]?.[3]);for(const k in C)if(C[k][3]){const sn=new Set(),st=dp(k);
while(st.length){const y=st.pop();if(y==k){C[k][2]=1;break}sn.has(y)||(sn.add(y),st.push(...dp(y)))}}
const cv=(c,r)=>{const x=C[r*32+c];if(!x||!x[3])return x?x[0]:null;if(x[2])return CI;if(x[0]==null){try{x[0]=x[1]?ev(x[1]):VL}catch(e){x[0]=e}x[0]??=0}return x[0]},
ga=a=>a.flatMap(x=>{const q=rc(x);if(!q)return[[x,0]];const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push([cv(c,r),1]);return o}),
wi=x=>Math.trunc(th(tN(ev(x)))),rd=x=>x.reduce((s,v)=>s+v,0),nums=a=>ga(a).flatMap(([v,r])=>r?typeof th(v)=='number'?[v]:[]:[th(tN(ev(v)))]),
ag=(a,f,d)=>{const x=nums(a);return x.length?f(x):d},lk=(v,q,t)=>{let f=-1,k=0;out:for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++,k++){
const x=cv(c,r);if(x==null||x?.e||rk(x)!=rk(v))continue;const o=od(x,v);
if(t?t>0?o<=0:o>=0:!o){if(!t)return k;f=k}else if(t)break out}return f},
vq=a=>{const v=th(ev(a[0]));v==null&&th(NA);const q=rc(a[1])||th(VL);return[v,q]},sd=(a,l)=>{const t=th(tT(ev(a[0]))),n=a.length==2?wi(a[1]):1;n<0&&th(VL);return t.slice(l?0:-n||1/0,l?n:1/0)},
pt=(a,k)=>{const n=wi(a[0]);(n<61||n>2958465)&&th(NU);const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
FN={SUM:a=>fin(rd(nums(a))),AVERAGE:a=>ag(a,x=>fin(rd(x)/x.length),DV),MIN:a=>ag(a,x=>mn(...x),0),MAX:a=>ag(a,x=>mx(...x),0),
COUNT:a=>{let n=0;for(const[v,r]of ga(a))if(r)n+=typeof v=='number';
else try{const x=ev(v);n+=x!=null&&!x?.e&&(typeof x!='string'||NR.test(x))}catch{}return n},
IF:W(2,3,a=>th(tB(ev(a[0])))?ev(a[1]):a.length==3?ev(a[2]):!1),VLOOKUP:W(3,4,a=>{const[v,q]=vq(a),c2=q[0]+wi(a[2])-1,ap=a.length==4?th(tB(ev(a[3]))):1;
c2<q[0]&&th(VL);c2>q[2]&&th(RF);const k=lk(v,[q[0],q[1],q[0],q[3]],ap);return k<0?NA:cv(c2,q[1]+k)}),
INDEX:W(2,3,a=>{const q=rc(a[0])||th(VL);let rw=wi(a[1]),cl=1;if(a.length==3)cl=wi(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){cl=rw;rw=1}const r2=q[1]+rw-1,c2=q[0]+cl-1;
(r2<q[1]||c2<q[0])&&th(VL);(r2>q[3]||c2>q[2])&&th(RF);return cv(c2,r2)}),
MATCH:W(2,3,a=>{const[v,q]=vq(a),t=a.length==3?Math.sign(wi(a[2])):1;q[1]!=q[3]&&q[0]!=q[2]&&th(NA);const k=lk(v,q,t);return k<0?NA:k+1}),
CONCAT:a=>ga(a).map(([v,r])=>th(tT(r?v:ev(v)))).join(''),LEFT:W(1,2,a=>sd(a,1)),RIGHT:W(1,2,a=>sd(a,0)),LEN:W(1,1,a=>th(tT(ev(a[0]))).length),
DATE:W(3,3,a=>{const[y,m,d]=a.map(wi);(y<1900||y>9999)&&th(NU);const mo=y*12+m-1,yy=Math.floor(mo/12),s=(new Date(0).setUTCFullYear(yy,mo%12,1)-EP)/864e5+d-1;
return s>=61&&s<=2958465?s:NU}),YEAR:W(1,1,a=>pt(a,0)),MONTH:W(1,1,a=>pt(a,1)),DAY:W(1,1,a=>pt(a,2))},
H=[0,n=>cv(n[1],n[2]),x=>VL,x=>NM,n=>FN[n[1]]?.(n.slice(2))??NM,n=>{const op=n[1],a=ev(n[2]);if(op=='&')return th(tT(a))+th(tT(ev(n[3])));if('=<>'.includes(op[0])){th(a);
const o=od(a,th(ev(n[3])));return o?op=='<>'||op[0]=='<'==o<0&&op[0]!='=':op.includes('=')}
const x=th(tN(a)),y=th(tN(ev(n[3])));return op=='/'?y==0?DV:fin(x/y):op=='^'?!x&&y<=0?y<0?DV:NU:fin(x**y):fin(op=='+'?x+y:op=='-'?x-y:x*y)}],
ev=n=>Array.isArray(n)?H[n[0]](n):n;let o='';for(const k in C)if(C[k][3]){const r=(k/32)|0,v=cv(k%32,r);o+=String.fromCharCode(64+k%32)+r+'\t'+(v?.e?v.e:v===!0?'TRUE':v===!1?'FALSE':typeof v=='string'?JSON.stringify(v):v+'')+'\n'}
return o};for(const id of F.readdirSync(I)){let tx='',o='';try{tx=F.readFileSync(`${I}/${id}/workbook.txt`,'utf8');o=solve(tx)}
catch{o='';for(const m of tx.matchAll(/^([A-Z]\d+)\t=/gm))o+=m[1]+'\t0\n'}F.mkdirSync(O+'/'+id,{recursive:true});F.writeFileSync(`${O}/${id}/values.txt`,o)}
