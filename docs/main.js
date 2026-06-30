// ============ THEME ============
function setTheme(t){
  document.documentElement.setAttribute('data-theme',t);
  ['dark','black','color'].forEach(x=>document.getElementById('btn-'+x).classList.remove('active'));
  document.getElementById('btn-'+t).classList.add('active');
  localStorage.setItem('bl-theme',t);
}
(function(){const s=localStorage.getItem('bl-theme');if(s)setTheme(s);})();

// ============ KEYWORDS ============
const KW=[
  ['শুরু কর ভাই','start',false],
  ['শেষ করলাম','end',false],
  ['ধইরা লও','variable',false],
  ['চিল্লাও','print',false],
  ['বলো ভাই','input',true],   // ← newly changed, highlighted
  ['যদি','if',false],
  ['নাইলে যদি','elif',false],
  ['নাইলে','else',false],
  ['ঘুরতে থাকো','while',false],
  ['এক এক করো','for',false],
  ['কাজকাম','function',false],
  ['ডাক দাও','call',false],
  ['ফেরত পাঠাও','return',false],
  ['থামো ভাই','break',false],
  ['আগাও ভাই','continue',false],
  ['সমস্যা','error',false],
  ['সত্যি','true',false],
  ['মিছা','false',false],
  ['ফাঁকা','null',false],
  ['দৈর্ঘ্য()','length',false],
  ['বর্গমূল()','sqrt',false],
  ['পূর্ণসংখ্যা()','floor',false],
  ['এলোমেলো()','random',false],
  ['মোট()','sum',false],
  ['স্ট্রিং()','to string',false],
  ['সংখ্যা()','to number',false],
];

// Keyword side panel
const kl=document.getElementById('kwList');
KW.forEach(([b,e,isNew])=>{
  const d=document.createElement('div');
  d.className='kw-item'+(isNew?' highlight':'');
  d.innerHTML=`<span class="kw-b">${b}${isNew?' 🆕':''}</span><span class="kw-e">${e}</span>`;
  d.onclick=()=>{const ed=document.getElementById('editor');const s=ed.selectionStart;ed.value=ed.value.slice(0,s)+b+ed.value.slice(s);ed.focus();ed.selectionStart=ed.selectionEnd=s+b.length};
  kl.appendChild(d);
});

// Keyword showcase (top section)
const ks=document.getElementById('kwShowcase');
KW.slice(0,15).forEach(([b,e,isNew])=>{
  const d=document.createElement('div');
  d.className='kw-tag'+(isNew?' new-kw':'');
  d.innerHTML=`<span class="kw-bn">${b}${isNew?' 🆕':''}</span><span class="kw-en">${e}</span>`;
  ks.appendChild(d);
});

// ============ EXAMPLES ============
const EX={
hello:`// হ্যালো বাংলাদেশ! 😂
শুরু কর ভাই

চিল্লাও "হ্যালো বাংলাদেশ! 🇧🇩";
চিল্লাও "মজার ভাষায় কোড লেখা শুরু!";

ধইরা লও ক = 1;
ঘুরতে থাকো (ক < 6) {
  চিল্লাও ক;
  ধইরা লও ক = ক + 1;
}

যদি (ক == 6) {
  চিল্লাও "লুপ শেষ ভাই!";
} নাইলে {
  চিল্লাও "কিছু গণ্ডগোল হইছে";
}

শেষ করলাম`,

loop:`// Loop উদাহরণ 🔄
শুরু কর ভাই

চিল্লাও "১ থেকে ৫ পর্যন্ত:";
এক এক করো (ধইরা লও ক = 1; ক <= 5; ক = ক + 1) {
  চিল্লাও ক;
}

চিল্লাও "জোড় সংখ্যা:";
এক এক করো (ধইরা লও ক = 2; ক <= 10; ক = ক + 2) {
  চিল্লাও ক;
}

শেষ করলাম`,

fn:`// Function উদাহরণ 🛠️
শুরু কর ভাই

কাজকাম যোগ(ক, খ) {
  ফেরত পাঠাও ক + খ;
}

কাজকাম সালাম(নাম) {
  চিল্লাও "কী খবর " + নাম + " ভাই!";
}

ধইরা লও ফল = যোগ(15, 25);
চিল্লাও "যোগফল: " + ফল;

ডাক দাও সালাম("সামিউল");

শেষ করলাম`,

arr:`// Array উদাহরণ 📋
শুরু কর ভাই

ধইরা লও সংখ্যা = [10, 20, 30, 40, 50];
চিল্লাও সংখ্যা;
চিল্লাও "প্রথমটা: " + সংখ্যা[0];

শেষ করলাম`,

cond:`// যদি-নাইলে 🤔
শুরু কর ভাই

ধইরা লও নম্বর = 75;
যদি (নম্বর >= 80) {
  চিল্লাও "A+ পাইছো ভাই!";
} নাইলে যদি (নম্বর >= 70) {
  চিল্লাও "A পাইছো!";
} নাইলে যদি (নম্বর >= 60) {
  চিল্লাও "B পাইছো";
} নাইলে {
  চিল্লাও "ফেল! পড়াশুনা করো";
}

শেষ করলাম`,

input:`// বলো ভাই — Input নেওয়া! 📝
শুরু কর ভাই

বলো ভাই নাম "তোমার নাম কী ভাই?";
চিল্লাও "কী খবর " + নাম;

বলো ভাই বয়স "তোমার বয়স কত?";
যদি (বয়স >= 18) {
  চিল্লাও নাম + " বড় মানুষ!";
} নাইলে {
  চিল্লাও নাম + " এখনো ছোট!";
}

শেষ করলাম`,

builtin:`// Built-in functions 🔧
শুরু কর ভাই

চিল্লাও "দৈর্ঘ্য:";
চিল্লাও দৈর্ঘ্য("হ্যালো বাংলাদেশ");

চিল্লাও "বর্গমূল 25 এর:";
চিল্লাও বর্গমূল(25);

চিল্লাও "পূর্ণসংখ্যা:";
চিল্লাও পূর্ণসংখ্যা(3.7);

চিল্লাও "এলোমেলো সংখ্যা:";
চিল্লাও এলোমেলো(1, 100);

ধইরা লও তালিকা = [10, 20, 30, 40, 50];
চিল্লাও "মোট: " + মোট(তালিকা);

চিল্লাও স্ট্রিং(42);
চিল্লাও সংখ্যা("99");

শেষ করলাম`
};

function load(n){document.getElementById('editor').value=EX[n];clearOut();}
document.getElementById('editor').value=EX.hello;

// ============ TOKENIZER ============
const KEYWORDS_MAP={
  'শুরু কর ভাই':'TOKEN_START',
  'শেষ করলাম':'TOKEN_END',
  'ধইরা লও':'TOKEN_VAR',
  'চিল্লাও':'TOKEN_PRINT',
  'বলো ভাই':'TOKEN_INPUT',
  'যদি':'TOKEN_IF',
  'নাইলে যদি':'TOKEN_ELIF',
  'নাইলে':'TOKEN_ELSE',
  'ঘুরতে থাকো':'TOKEN_WHILE',
  'থামো ভাই':'TOKEN_BREAK',
  'আগাও ভাই':'TOKEN_CONTINUE',
  'কাজকাম':'TOKEN_FUNCTION',
  'ডাক দাও':'TOKEN_CALL',
  'ফেরত পাঠাও':'TOKEN_RETURN',
  'এক এক করো':'TOKEN_FOR',
  'সমস্যা':'TOKEN_ERROR',
  'সত্যি':'TOKEN_TRUE',
  'মিছা':'TOKEN_FALSE',
  'ফাঁকা':'TOKEN_NULL',
};

function tokenize(code){
  const tokens=[];let i=0;
  while(i<code.length){
    if(/\s/.test(code[i])){i++;continue;}
    if(code[i]==='/'&&code[i+1]==='/'){while(i<code.length&&code[i]!=='\n')i++;continue;}
    if(code[i]==='"'){let s='';i++;while(i<code.length&&code[i]!=='"')s+=code[i++];i++;tokens.push({type:'TOKEN_STRING',value:s});continue;}
    if(/[0-9]/.test(code[i])){let n='';while(i<code.length&&/[0-9.]/.test(code[i]))n+=code[i++];tokens.push({type:'TOKEN_NUMBER',value:n});continue;}
    if(code[i]==='='&&code[i+1]==='='){tokens.push({type:'TOKEN_EQ',value:'=='});i+=2;continue;}
    if(code[i]==='!'&&code[i+1]==='='){tokens.push({type:'TOKEN_NEQ',value:'!='});i+=2;continue;}
    if(code[i]==='<'&&code[i+1]==='='){tokens.push({type:'TOKEN_LTE',value:'<='});i+=2;continue;}
    if(code[i]==='>'&&code[i+1]==='='){tokens.push({type:'TOKEN_GTE',value:'>='});i+=2;continue;}
    const sm={'=':'TOKEN_ASSIGN','+':'TOKEN_PLUS','-':'TOKEN_MINUS','*':'TOKEN_MULTIPLY','/':'TOKEN_DIVIDE','%':'TOKEN_MOD','(':'TOKEN_LPAREN',')':'TOKEN_RPAREN','{':'TOKEN_LBRACE','}':'TOKEN_RBRACE',';':'TOKEN_SEMICOLON','<':'TOKEN_LT','>':'TOKEN_GT',',':'TOKEN_COMMA','[':'TOKEN_LBRACKET',']':'TOKEN_RBRACKET'};
    if(sm[code[i]]){tokens.push({type:sm[code[i]],value:code[i]});i++;continue;}
    let w='';while(i<code.length&&!/[\s=+\-*\/%(){};><"0-9,\[\]]/.test(code[i]))w+=code[i++];
    if(!w){i++;continue;}
    const rest=code.slice(i);
    const t3=rest.match(/^\s+(\S+)\s+(\S+)/);if(t3){const tw=w+' '+t3[1]+' '+t3[2];if(KEYWORDS_MAP[tw]){tokens.push({type:KEYWORDS_MAP[tw],value:tw});i+=t3[0].length;continue;}}
    const t2=rest.match(/^\s+(\S+)/);if(t2){const tw=w+' '+t2[1];if(KEYWORDS_MAP[tw]){tokens.push({type:KEYWORDS_MAP[tw],value:tw});i+=t2[0].length;continue;}}
    tokens.push({type:KEYWORDS_MAP[w]||'TOKEN_IDENTIFIER',value:w});
  }
  tokens.push({type:'TOKEN_EOF',value:''});return tokens;
}

// ============ INTERPRETER ============
function interpret(tokens,printFn){
  let pos=0;const vars={};const fns={};
  const peek=()=>tokens[pos];const consume=()=>tokens[pos++];
  function expect(t){const x=consume();if(x.type!==t)throw new Error(`Syntax error: "${t}" expected, got "${x.value}"`);return x;}
  function parseExpr(){let l=parsePrimary();const ops=['TOKEN_PLUS','TOKEN_MINUS','TOKEN_MULTIPLY','TOKEN_DIVIDE','TOKEN_MOD','TOKEN_EQ','TOKEN_NEQ','TOKEN_LT','TOKEN_GT','TOKEN_LTE','TOKEN_GTE'];while(ops.includes(peek().type)){const op=consume().value;const r=parsePrimary();if(op==='+')l=typeof l==='string'?l+String(r):l+r;else if(op==='-')l=l-r;else if(op==='*')l=l*r;else if(op==='/')l=l/r;else if(op==='%')l=l%r;else if(op==='==')l=l===r;else if(op==='!=')l=l!==r;else if(op==='<')l=l<r;else if(op==='>')l=l>r;else if(op==='<=')l=l<=r;else if(op==='>=')l=l>=r;}return l;}
  function parsePrimary(){const t=consume();if(t.type==='TOKEN_NUMBER')return parseFloat(t.value);if(t.type==='TOKEN_STRING')return t.value;if(t.type==='TOKEN_TRUE')return true;if(t.type==='TOKEN_FALSE')return false;if(t.type==='TOKEN_NULL')return null;if(t.type==='TOKEN_LBRACKET'){const a=[];while(peek().type!=='TOKEN_RBRACKET'&&peek().type!=='TOKEN_EOF'){a.push(parseExpr());if(peek().type==='TOKEN_COMMA')consume();}expect('TOKEN_RBRACKET');return a;}if(t.type==='TOKEN_IDENTIFIER'){if(peek().type==='TOKEN_LPAREN'){consume();const a=[];while(peek().type!=='TOKEN_RPAREN'&&peek().type!=='TOKEN_EOF'){a.push(parseExpr());if(peek().type==='TOKEN_COMMA')consume();}expect('TOKEN_RPAREN');return callFn(t.value,a);}if(peek().type==='TOKEN_LBRACKET'){consume();const idx=parseExpr();expect('TOKEN_RBRACKET');const a=vars[t.value];if(!Array.isArray(a))throw new Error(`"${t.value}" তালিকা নয়`);return a[idx];}return vars[t.value]??0;}if(t.type==='TOKEN_LPAREN'){const v=parseExpr();expect('TOKEN_RPAREN');return v;}throw new Error(`Unexpected: "${t.value}"`);}
  const builtins={'দৈর্ঘ্য':a=>{const v=a[0];if(typeof v==='string'||Array.isArray(v))return v.length;throw new Error('দৈর্ঘ্য() শুধু string বা array এ কাজ করে');},'বর্গমূল':a=>Math.sqrt(a[0]),'পূর্ণসংখ্যা':a=>Math.floor(a[0]),'এলোমেলো':a=>Math.floor(Math.random()*(a[1]-a[0]+1))+a[0],'মোট':a=>{if(!Array.isArray(a[0]))throw new Error('মোট() শুধু array এ কাজ করে');return a[0].reduce((x,y)=>x+y,0);},'স্ট্রিং':a=>String(a[0]),'সংখ্যা':a=>parseFloat(a[0])};
  function callFn(name,args){if(builtins[name])return builtins[name](args);const fn=fns[name];if(!fn)throw new Error(`"${name}" নামে কোনো কাজকাম নেই`);const sv={...vars},sp=pos;fn.params.forEach((p,i)=>{vars[p]=args[i]??null;});let res=null;pos=fn.bodyPos;try{runBlock();}catch(e){if(e&&e.type==='RETURN')res=e.value;else throw e;}pos=sp;Object.keys(vars).forEach(k=>delete vars[k]);Object.assign(vars,sv);return res;}
  function skipBlock(){let d=1;while(d>0){const t=consume();if(t.type==='TOKEN_LBRACE')d++;if(t.type==='TOKEN_RBRACE')d--;}}
  function runBlock(){while(peek().type!=='TOKEN_RBRACE'&&peek().type!=='TOKEN_EOF')runStatement();}
  function runStatement(){
    const t=peek();
    if(t.type==='TOKEN_VAR'){consume();const n=expect('TOKEN_IDENTIFIER').value;expect('TOKEN_ASSIGN');vars[n]=parseExpr();if(peek().type==='TOKEN_SEMICOLON')consume();}
    else if(t.type==='TOKEN_INPUT'){consume();const n=expect('TOKEN_IDENTIFIER').value;const question=parseExpr();if(peek().type==='TOKEN_SEMICOLON')consume();const answer=window.prompt(question);const num=parseFloat(answer);vars[n]=isNaN(num)?answer:num;}
    else if(t.type==='TOKEN_PRINT'){consume();const v=parseExpr();printFn(Array.isArray(v)?JSON.stringify(v):String(v));if(peek().type==='TOKEN_SEMICOLON')consume();}
    else if(t.type==='TOKEN_ERROR'){consume();const m=parseExpr();throw new Error(`সমস্যা: ${m}`);}
    else if(t.type==='TOKEN_RETURN'){consume();const v=parseExpr();if(peek().type==='TOKEN_SEMICOLON')consume();throw{type:'RETURN',value:v};}
    else if(t.type==='TOKEN_IF'){consume();expect('TOKEN_LPAREN');const c=parseExpr();expect('TOKEN_RPAREN');expect('TOKEN_LBRACE');let matched=false;if(c){matched=true;runBlock();expect('TOKEN_RBRACE');}else skipBlock();while(peek().type==='TOKEN_ELIF'){consume();expect('TOKEN_LPAREN');const ec=parseExpr();expect('TOKEN_RPAREN');expect('TOKEN_LBRACE');if(!matched&&ec){matched=true;runBlock();expect('TOKEN_RBRACE');}else skipBlock();}if(peek().type==='TOKEN_ELSE'){consume();expect('TOKEN_LBRACE');if(!matched){runBlock();expect('TOKEN_RBRACE');}else skipBlock();}}
    else if(t.type==='TOKEN_WHILE'){consume();const cp=pos;expect('TOKEN_LPAREN');let c=parseExpr();expect('TOKEN_RPAREN');expect('TOKEN_LBRACE');const bp=pos;while(c){pos=bp;runBlock();pos=cp;expect('TOKEN_LPAREN');c=parseExpr();expect('TOKEN_RPAREN');expect('TOKEN_LBRACE');}skipBlock();}
    else if(t.type==='TOKEN_FOR'){consume();expect('TOKEN_LPAREN');if(peek().type==='TOKEN_VAR')consume();const iN=expect('TOKEN_IDENTIFIER').value;expect('TOKEN_ASSIGN');vars[iN]=parseExpr();if(peek().type==='TOKEN_SEMICOLON')consume();const cp=pos;parseExpr();if(peek().type==='TOKEN_SEMICOLON')consume();const uN=expect('TOKEN_IDENTIFIER').value;expect('TOKEN_ASSIGN');const up=pos;let d=0;while(true){const tt=peek();if(tt.type==='TOKEN_EOF')break;if(tt.type==='TOKEN_LPAREN'){d++;consume();continue;}if(tt.type==='TOKEN_RPAREN'){if(d===0)break;d--;consume();continue;}consume();}expect('TOKEN_RPAREN');expect('TOKEN_LBRACE');const bp=pos;pos=cp;let c=parseExpr();if(peek().type==='TOKEN_SEMICOLON')consume();while(c){pos=bp;runBlock();pos=up;vars[uN]=parseExpr();pos=cp;c=parseExpr();if(peek().type==='TOKEN_SEMICOLON')consume();}pos=bp;skipBlock();}
    else if(t.type==='TOKEN_FUNCTION'){consume();const n=expect('TOKEN_IDENTIFIER').value;expect('TOKEN_LPAREN');const p=[];while(peek().type!=='TOKEN_RPAREN'&&peek().type!=='TOKEN_EOF'){p.push(expect('TOKEN_IDENTIFIER').value);if(peek().type==='TOKEN_COMMA')consume();}expect('TOKEN_RPAREN');expect('TOKEN_LBRACE');fns[n]={params:p,bodyPos:pos};skipBlock();}
    else if(t.type==='TOKEN_CALL'){consume();const n=expect('TOKEN_IDENTIFIER').value;expect('TOKEN_LPAREN');const a=[];while(peek().type!=='TOKEN_RPAREN'&&peek().type!=='TOKEN_EOF'){a.push(parseExpr());if(peek().type==='TOKEN_COMMA')consume();}expect('TOKEN_RPAREN');if(peek().type==='TOKEN_SEMICOLON')consume();callFn(n,a);}
    else consume();
  }
  expect('TOKEN_START');while(peek().type!=='TOKEN_END'&&peek().type!=='TOKEN_EOF')runStatement();
}

function runCode(){
  const code=document.getElementById('editor').value;
  const out=document.getElementById('output');out.innerHTML='';
  try{
    const tokens=tokenize(code);const lines=[];
    interpret(tokens,l=>lines.push(l));
    if(lines.length===0)out.innerHTML='<span class="out-success">✓ প্রোগ্রাম সফলভাবে চলেছে ভাই! 🎉</span>';
    else out.innerHTML=lines.map(l=>`<span class="out-line">${esc(String(l))}</span>`).join('\n');
  }catch(e){out.innerHTML=`<span class="out-error">❌ ${esc(e.message)}</span>`;}
}

function clearOut(){document.getElementById('output').innerHTML='<span class="out-empty">// এখানে output দেখাবে 😄</span>';}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function copyNpm(){navigator.clipboard.writeText('npm i -g bangla-lang-by-samiul');const t=document.getElementById('toast');t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2000);}
document.getElementById('editor').addEventListener('keydown',e=>{if(e.ctrlKey&&e.key==='Enter')runCode();});
