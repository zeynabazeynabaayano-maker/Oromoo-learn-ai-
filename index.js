const express = require('express');
require('dotenv').config();
const app = express();
app.use(express.json());
app.get('/health', (req, res) => {
  res.json({
    status: 'success',
    app: 'Oromoo Learn AI',
    founder: 'Abdurezak Bariso Shukeri'
  });
});

app.post('/api/chat', (req, res) => {
  const { question } = req.body;

  if (!question || !question.trim()) {
    return res.status(400).json({ error: 'Maaloo gaaffii kee barreessi.' });
  }

  const q = question.toLowerCase().trim();
  let answer = '';
  const math = q.match(/^(-?\d+(?:\.\d+)?)\s*([+−\-*×/÷])\s*(-?\d+(?:\.\d+)?)\s*=?$/);
  if (math) {
    const a = Number(math[1]), b = Number(math[3]), op = math[2];
    let result;
    if (op === '+') result = a + b;
    else if (op === '-' || op === '−') result = a - b;
    else if (op === '*' || op === '×') result = a * b;
    else if (op === '/' || op === '÷') result = b === 0 ? null : a / b;
    answer = result === null ? 'Lakkoofsa zeeroo irratti hiruun hin danda’amu.' : q + ' = ' + result;
  } else if (/as\s*wr\s*wb|assalamu|salaam|salam/.test(q)) {
    answer = 'Wa’alaaykum salaam warahmatullaahi wabarakaatuh. Baga nagaan dhuftan!';
  } else if (/iddoo.*jireenyaa.*eessa|iddoon.*jireenyaa.*eessa|iddoo.*jira.*eessa/.test(q)) {
    answer = 'Ani gargaaraa dijitaalaa AI ti. Bakka jireenyaa ykn qaama foonii hin qabu. Kompiitaraa fi interneetii irratti hojjedha.';
  } else if (/eenyu.*hundeess|hundeessaa kee|eenyu.*si.*uum|who created you/.test(q)) {
    answer = 'Oromoo Learn AI kan hundeesse Abdurezak Bariso Shukeri dha.';
  } else if (/kaffaltii|bilisaa|free|qarshii kaffal/.test(q)) {
    answer = 'Oromoo Learn AI yeroo ammaa tajaajila bilisaa dha. Kaffaltii si gaafatu hin jiru.';
  } else if (/chat.?gpt|link.*chat/.test(q)) {
    answer = 'ChatGPT fayyadamuuf marsariitii isaa kana bani: https://chatgpt.com';
  } else if (/^(akkam|akkam jirta|akkam jirtu|nagaa|hello|hi|hi how are you)[?!. ]*$/.test(q)) {
    answer = 'Nagaa dha, galatoomi! Ati hoo akkam jirta? Maal barachuu barbaadda?';
  } else if (/artificial intelligence|\bai\b|teeknoolojii/.test(q)) {
    answer = 'Artificial Intelligence (AI) jechuun dandeettii kompiitaraa odeeffannoo irraa baratee hojiiwwan akka gaaffii deebisuu fi rakkoo furuu hojjechuu danda’uudha.';
  } else if (/herrega|math|mathematics|2\s*\+\s*2/.test(q)) {
    answer = 'Herregni saayinsii lakkoofsotaa fi shallaggii ti. Fakkeenyaaf: 2 + 2 = 4. Gaaffii herregaa kee na gaafadhu.';
  } else if (/english|afaan ingilizii|grammar/.test(q)) {
    answer = 'English jechuun Afaan Ingilizii dha. Fakkeenyaaf: Book = Kitaaba; School = Mana barumsaa.';
  } else if (/saayinsii|science/.test(q)) {
    answer = 'Saayinsiin waa’ee uumamaa, lubbu-qabeeyyii fi naannoo qorata. Fakkeenyaaf, bishaan foormulaa H₂O qaba.';
  } else if (/ict|computer|kompiitara/.test(q)) {
    answer = 'ICT jechuun Teeknoolojii Odeeffannoo fi Quunnamtii jechuudha. Odeeffannoo kuusuu, qindeessuu fi dabarsuuf gargaara.';
  } else {
    answer = 'Dhiifama, gaaffii kee sirriitti hubachuu hin dandeenye. Mee gaaffii kee ifatti barreessi. Herrega, Afaan Ingilizii, Saayinsii ykn ICT irratti si gargaaruu nan danda’a.';
  }

  return res.json({ status: 'success', answer, mode: 'offline' });
});

app.get('/api/lessons', (req, res) => {
  const data = require('./lessons.json');
  res.json(data.lessons);
});



app.get('/', (req, res) => {
res.send(`<!DOCTYPE html>
<html lang="om">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Oromoo Learn AI</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:Arial,sans-serif;background:#f5f8f4;color:#173b32;height:100vh;display:flex}
.sidebar{width:260px;background:#075b3b;color:white;padding:18px;display:flex;flex-direction:column;gap:14px}
.brand{font-size:20px;font-weight:bold;color:#fff;padding:10px 4px}
.new{background:#d4af37;color:#173b32;border:0;padding:13px;border-radius:10px;text-align:left;font-size:15px;font-weight:bold;cursor:pointer}
.new:hover{background:#edcf68}
.history{overflow:auto;flex:1}
.history button{display:block;width:100%;text-align:left;background:transparent;color:white;border:0;padding:11px;border-radius:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}
.history button:hover{background:#14734e}
.founder{font-size:12px;color:#e9dfb7;line-height:1.6}
.main{flex:1;display:flex;flex-direction:column;min-width:0;background:#f5f8f4}
.top{height:60px;display:flex;align-items:center;padding:0 20px;border-bottom:2px solid #d4af37;gap:12px;background:white}
.menu{display:none;background:none;border:0;color:#075b3b;font-size:22px}
.top strong{font-size:17px;color:#075b3b}
.settings{margin-left:auto;display:flex;gap:8px}
select{background:white;color:#075b3b;border:1px solid #16834a;border-radius:8px;padding:8px;max-width:125px}
.messages{flex:1;overflow:auto;padding:24px 15px 140px}
.welcome{max-width:700px;margin:14vh auto 0;text-align:center}
.welcome h1{font-size:30px;margin-bottom:12px;color:#075b3b}
.welcome p{color:#52736a;line-height:1.6}
.message{max-width:760px;margin:20px auto;display:flex;gap:13px;line-height:1.7;white-space:pre-wrap}
.avatar{width:32px;height:32px;border-radius:50%;background:#d4af37;color:#173b32;display:grid;place-items:center;flex-shrink:0}
.bubble{flex:1;overflow-wrap:anywhere;background:white;border:1px solid #e0e9e1;border-radius:13px;padding:12px}
.composer-area{position:absolute;bottom:0;left:260px;right:0;background:linear-gradient(transparent,#f5f8f4 18%);padding:20px 16px 12px}
.composer{max-width:760px;margin:auto;background:white;border:2px solid #16834a;border-radius:18px;padding:10px;display:flex;align-items:end;gap:8px}
textarea{flex:1;resize:none;max-height:150px;min-height:42px;background:transparent;color:#173b32;border:0;outline:0;padding:11px;font-size:16px;font-family:inherit}
.send{background:#075b3b;color:white;border:2px solid #d4af37;border-radius:12px;width:42px;height:42px;font-size:20px;cursor:pointer}
.send:disabled{opacity:.5}
.note{text-align:center;color:#52736a;font-size:11px;margin-top:8px}
@media(max-width:650px){.sidebar{position:fixed;z-index:5;top:0;bottom:0;left:-270px;transition:.2s}.sidebar.open{left:0}.menu{display:block}.composer-area{left:0}.top{padding:0 12px}.settings{gap:4px}select{max-width:100px;padding:7px 4px;font-size:12px}.welcome{margin-top:17vh}.welcome h1{font-size:25px}}
</style>
</head>
<body>
<aside class="sidebar" id="sidebar">
<div class="brand">📖 Oromoo Learn AI</div>
<button class="new" onclick="newChat()">＋ Haasaa haaraa</button>
<div class="history" id="history"></div>
<div class="founder">Baradhu • Hubadhu • Guddadhu<br>Hundeessaa: Abdurezak Bariso Shukeri</div>
</aside>
<main class="main">
<header class="top">
<button class="menu" onclick="toggleMenu()">☰</button>
<strong>Oromoo Learn AI</strong>
<div class="settings">
<select id="language" aria-label="Afaan">
<option value="om">Afaan Oromoo</option>
<option value="en">English</option>
<option value="am">አማርኛ</option>
<option value="ar">العربية</option>
</select>
<select id="answerLength" aria-label="Hamma deebii">
<option value="short">Gabaabaa</option>
<option value="long">Bal'aa</option>
</select>
</div>
</header>
<section class="messages" id="messages">
<div class="welcome" id="welcome">
<h1>Har'a maal barachuu barbaadda?</h1>
<p>Gaaffii kamiyyuu gaafadhu. Barnoota, saayinsii, teeknooloojii fi beekumsa addunyaa irratti Afaan filatteetiin si gargaarra.</p>
</div>
</section>
<div class="composer-area">
<div class="composer">
<textarea id="question" rows="1" placeholder="Gaaffii kee barreessi..."></textarea>
<button class="send" id="send" onclick="askQuestion()">↑</button>
</div>
<div class="note">Oromoo Learn AI — Baradhu • Hubadhu • Guddadhu</div>
</div>
</main>
<script>
const messages=document.getElementById('messages');
const question=document.getElementById('question');
const welcome=document.getElementById('welcome');
const historyBox=document.getElementById('history');
let chats=JSON.parse(localStorage.getItem('ola_chats')||'[]');
let currentId=null;

function saveAll(){localStorage.setItem('ola_chats',JSON.stringify(chats));}
function currentChat(){
let c=chats.find(x=>x.id===currentId);
if(!c){c={id:Date.now().toString(),title:'Haasaa haaraa',items:[]};chats.unshift(c);currentId=c.id;}
return c;
}
function drawHistory(){
historyBox.innerHTML='';
chats.forEach(c=>{
const b=document.createElement('button');
b.textContent='💬 '+c.title;
b.onclick=()=>openChat(c.id);
historyBox.appendChild(b);
});
}
function showMessage(text,type,save=true){
welcome.style.display='none';
const item=document.createElement('div');
item.className='message';
const avatar=document.createElement('div');
avatar.className='avatar';
avatar.textContent=type==='user'?'👤':'🤖';
const bubble=document.createElement('div');
bubble.className='bubble';
bubble.textContent=text;
item.append(avatar,bubble);
messages.appendChild(item);
messages.scrollTop=messages.scrollHeight;
if(save){currentChat().items.push({text,type});saveAll();}
return bubble;
}
function newChat(){
currentId=null;
messages.innerHTML='';
messages.appendChild(welcome);
welcome.style.display='block';
question.value='';
drawHistory();
document.getElementById('sidebar').classList.remove('open');
question.focus();
}
function openChat(id){
currentId=id;
messages.innerHTML='';
messages.appendChild(welcome);
welcome.style.display='none';
const c=chats.find(x=>x.id===id);
if(c)c.items.forEach(m=>showMessage(m.text,m.type,false));
document.getElementById('sidebar').classList.remove('open');
}
function toggleMenu(){document.getElementById('sidebar').classList.toggle('open');}
async function askQuestion(){
const q=question.value.trim();
if(!q)return;
const c=currentChat();
if(c.items.length===0)c.title=q.slice(0,35);
showMessage(q,'user');
question.value='';
question.style.height='42px';
const answer=showMessage('Deebii siif qopheessaa jira...','ai',false);
const send=document.getElementById('send');
send.disabled=true;
try{
const response=await fetch('/api/chat',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({
question:q,
language:document.getElementById('language').value,
subject:'Waliigalaa',
responseLength:document.getElementById('answerLength').value
})
});
const data=await response.json();
answer.textContent=response.ok?(data.answer||'Deebiin hin argamne.'):(data.error||'Rakkoon uumame.');
}catch(e){answer.textContent='AI server waliin walqunnamtiin hin milkoofne. Server 3001 ilaali.';}
c.items.push({text:answer.textContent,type:'ai'});
saveAll();
drawHistory();
send.disabled=false;
messages.scrollTop=messages.scrollHeight;
}
question.addEventListener('input',()=>{
question.style.height='42px';
question.style.height=Math.min(question.scrollHeight,150)+'px';
});
question.addEventListener('keydown',e=>{
if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();askQuestion();}
});
drawHistory();
</script>
</body>
</html>`);
});
const PORT = process.env.PORT || 3000;
app.listen(PORT,'0.0.0.0',()=>{
console.log('Oromoo Learn AI hojjechaa jira: ' + PORT);
});
