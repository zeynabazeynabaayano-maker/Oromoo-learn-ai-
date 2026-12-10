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

app.post('/api/chat', async (req, res) => {
  try {
    const { question, language, subject, responseLength } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({ error: 'Maaloo gaaffii kee barreessi.' });
    }

    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return res.status(500).json({ error: 'Gemini API Key hin jiru.' });
    }

    const prompt = `Ati Oromoo Learn AI barsiisaa AI dha.
Afaan gaaffii fayyadamaa ofumaan adda baasi.
Yoo Afaan Ingiliziitiin gaafate, Afaan Ingiliziitiin deebisi.
Yoo Afaan Oromootiin gaafate, Afaan Oromootiin deebisi.
Yoo afaan biraatiin gaafate, afaan sanaan deebisi.
Afaan filatame: ${language || "auto"}
Mata duree: ${subject || "Waliigalaa"}
AI gargaaraa waliigalaa dha; barnoota KG hanga Yunivarsiitii fi beekumsa addunyaa irratti deebii kenni.
Hamma deebii: ${responseLength === "detailed" ? "Bal’inaan ibsi, fakkeenya dabaladhu." : "Gabaabaa fi ifa ta’i."}
Yoo gaafatame, hundeessaan Oromoo Learn AI Abdurezak Bariso Shukeri dha.
Dhugaa hin uumini; yoo hin beekne ifatti ibsi.
Gaaffii: ${question}`;

    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': key
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 512 }
        }),
        signal: AbortSignal.timeout(45000)
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error('Google API error:', response.status, data);
      return res.status(502).json({
        error: 'Google AI deebii kennuu dide.', googleStatus: response.status, googleMessage: data.error?.message || 'Sababni hin ibsamne'
      });
    }

    const answer = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || '')
      .join('');

    if (!answer) {
      return res.status(502).json({ error: 'Deebiin AI hin argamne.' });
    }

    res.json({ status: 'success', answer });

  } catch (error) {
    console.error('Chat error:', error.message);
    res.status(500).json({ error: 'Rakkoo AI: ' + error.message });
  }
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
.history button{display:block;width:100%;text-align:left;background:transparent;color:white;border:0;padding:11px;border-radius:8px;white-space:normal;overflow-wrap:anywhere;cursor:pointer}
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
.voice,.speak{background:#e8f2eb;color:#075b3b;border:1px solid #16834a;border-radius:12px;width:42px;height:42px;flex:0 0 42px;font-size:18px;cursor:pointer}.speak{align-self:flex-end}
.note{text-align:center;color:#52736a;font-size:11px;margin-top:8px}
@media(max-width:650px){.sidebar{position:fixed;z-index:5;top:0;bottom:0;left:-270px;transition:.2s}.sidebar.open{left:0}.menu{display:block}.composer-area{left:0}.top{padding:0 12px}.settings{gap:4px}select{max-width:100px;padding:7px 4px;font-size:12px}.welcome{margin-top:17vh}.welcome h1{font-size:25px}}

/* OROMOO LEARN AI - PREMIUM REDESIGN */
body {
  background: #f1f5f2;
  color: #18382e;
  font-family: system-ui, Arial, sans-serif;
}
.sidebar {
  background: linear-gradient(160deg,#052f25,#08734c);
  width: 275px;
  padding: 22px 18px;
  box-shadow: 5px 0 25px #062f2518;
}
.brand {
  font-size: 21px;
  letter-spacing: -.6px;
  padding: 15px 5px;
}
.new {
  background: linear-gradient(110deg,#f2d78b,#d5ad48);
  border-radius: 14px;
  padding: 15px;
  box-shadow: 0 5px 15px #0002;
  transition: .2s;
}
.new:hover { transform: translateY(-2px); }
.main {
  background: #f5f8f5;
}
.top {
  height: 68px;
  border: 0;
  background: rgba(255,255,255,.94);
  box-shadow: 0 2px 15px #173b320c;
  padding: 0 24px;
}
.top strong {
  font-size: 19px;
  letter-spacing: -.5px;
}
select {
  border: 1px solid #d5e5da;
  border-radius: 12px;
  padding: 10px;
  background: #f8fbf8;
  font-weight: 600;
}
.messages {
  padding: 25px 18px 155px;
}
.welcome {
  max-width: 680px;
  margin: 13vh auto 0;
  padding: 36px 25px;
  border-radius: 26px;
  background: linear-gradient(145deg,#ffffff,#eaf5ed);
  border: 1px solid #dcebe0;
  box-shadow: 0 15px 45px #164c3010;
}
.welcome:before {
  content: "✦  YOUR AI LEARNING PARTNER";
  display: inline-block;
  color: #08734c;
  background: #dff2e5;
  padding: 9px 15px;
  border-radius: 30px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.2px;
}
.welcome h1 {
  font-size: clamp(27px,5vw,39px);
  line-height: 1.2;
  color: #075b3b;
  letter-spacing: -1px;
  margin-top: 23px;
}
.welcome p {
  font-size: 15px;
  line-height: 1.9;
  color: #59766a;
}
.message {
  gap: 12px;
  margin: 22px auto;
  max-width: 780px;
}
.avatar {
  width: 38px;
  height: 38px;
  border-radius: 13px;
  background: linear-gradient(145deg,#e5c56e,#f6e5ad);
  box-shadow: 0 3px 9px #0001;
}
.bubble {
  padding: 15px 17px;
  border: 1px solid #e2ebe4;
  border-radius: 5px 18px 18px 18px;
  box-shadow: 0 4px 15px #173b3208;
  line-height: 1.85;
  color: #244638;
}
.composer-area {
  left: 275px;
  padding: 20px 20px 15px;
  background: linear-gradient(transparent,#f5f8f5 22%);
}
.composer {
  max-width: 780px;
  border: 1.5px solid #b5d7c2;
  border-radius: 22px;
  padding: 10px 12px;
  box-shadow: 0 8px 30px #173b3214;
  transition: .2s;
}
.composer:focus-within {
  border-color: #07804e;
  box-shadow: 0 8px 30px #08734c20;
}
textarea {
  font-size: 16px;
}
.send {
  width: 46px;
  height: 46px;
  border: 0;
  border-radius: 15px;
  background: linear-gradient(145deg,#08734c,#064b36);
  color: white;
  box-shadow: 0 4px 12px #075b3b35;
}
.send:hover { transform: translateY(-2px); }
.note {
  font-size: 11px;
  padding-top: 5px;
}
.history button {
  border-radius: 11px;
  padding: 13px 11px;
}
.history button:hover {
  background: #ffffff20;
}
@media(max-width:650px) {
  .sidebar { width: 270px; }
  .composer-area { left: 0; padding: 13px 12px 10px; }
  .top { height: 62px; padding: 0 10px; }
  .top strong { font-size: 15px; }
  .welcome {
    margin: 11vh auto 0;
    padding: 27px 19px;
    border-radius: 22px;
  }
  .welcome h1 { font-size: 28px; }
  .messages { padding: 18px 11px 135px; }
  .message { gap: 9px; }
  .bubble { padding: 12px; font-size: 14px; }
}
\n
/* SELECTED OROMOO LEARN AI DESIGN */
.sidebar{background:linear-gradient(160deg,#062c22,#08734b);width:275px}
.brand{color:#f4d783;font-size:22px;padding:20px 5px}
.new{background:linear-gradient(110deg,#f4df9f,#d5ad48);border-radius:13px}
.main{background:#f4f8f5}
.top{height:70px;background:white;border:0;box-shadow:0 3px 18px #123b2410}
.welcome{max-width:790px;margin:5vh auto 25px;padding:30px 25px;text-align:center;background:linear-gradient(145deg,#fff,#edf7ef);border:1px solid #dcebe0;border-radius:26px;box-shadow:0 15px 45px #164c3010}
.hero-label{display:inline-block;background:#dff2e5;color:#08734c;padding:10px 17px;border-radius:30px;font-size:11px;font-weight:800;letter-spacing:1px}
.robot{width:105px;height:105px;margin:22px auto 12px;border-radius:30px;background:#e4f2e7;display:grid;place-items:center;font-size:65px}
.welcome h1{font-size:clamp(25px,4vw,36px);color:#075b3b;margin:12px 0}
.welcome p{color:#59766a;line-height:1.8}
.feature-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:28px}
.feature{background:white;border:1px solid #dcebe0;border-radius:16px;padding:18px 8px;display:flex;flex-direction:column;align-items:center;gap:7px;cursor:pointer}
.feature span{font-size:27px}
.feature b{color:#075b3b;font-size:14px}
.feature small{color:#71877b;font-size:11px}
.composer-area{left:275px}
@media(max-width:650px){
.welcome{margin:3vh 8px 20px;padding:23px 13px}
.robot{width:85px;height:85px;font-size:52px}
.feature-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.composer-area{left:0}
}

/* FULL SELECTED OROMOO LEARN AI DESIGN */
body{background:#f3f7f4;color:#102e25;font-family:Arial,sans-serif}
.sidebar{width:275px;flex-shrink:0;background:linear-gradient(160deg,#003b28,#005b3b 70%,#063b2d);padding:22px 18px;gap:13px;box-shadow:4px 0 20px #002e2018}
.brand{text-align:center;padding:8px 0 18px}
.brand-logo{font-size:66px;line-height:1.2}
.brand-name{font-size:30px;font-weight:800;line-height:1.05;color:white}
.brand-tag{font-size:13px;color:#e4f0e7;margin-top:13px}
.new{background:linear-gradient(110deg,#ffe477,#e9b91e);color:#102b1d;border:0;border-radius:30px;padding:17px;font-size:18px;text-align:center;box-shadow:0 5px 15px #0002}
.nav-title{font-size:10px;color:#a9cdb9;letter-spacing:2px;margin:12px 5px 0}
.nav-item{width:100%;border:0;background:transparent;color:white;padding:12px 13px;border-radius:12px;text-align:left;font-size:16px;display:flex;align-items:center;gap:13px;cursor:pointer}
.nav-item.active,.nav-item:hover{background:#08784e}
.nav-item span{font-size:15px}
.history{flex:1;min-height:20px;max-height:38vh;min-height:180px;overflow:auto}
.history button{color:white}
.sidebar-footer{margin-top:auto;border-radius:15px;padding:18px 8px;text-align:center;background:linear-gradient(145deg,#075b3b,#003d2b);color:#fff;font-size:24px}
.sidebar-footer b{font-size:15px;line-height:1.5}
.founder{font-size:10px;text-align:center;color:#d9e9df}
.main{background:#f5f7f6;min-width:0}
.top{height:72px;flex-shrink:0;background:#fff;border:0;border-bottom:1px solid #e0e8e2;box-shadow:0 2px 10px #123b2408;padding:0 25px}
.top strong{font-size:22px;color:#063d2b}
.settings{align-items:center;gap:12px}
.theme-btn{border:0;background:transparent;font-size:20px;cursor:pointer}
.settings select{max-width:165px;border-radius:20px;padding:10px;border:1px solid #d8e2dc}
.messages{padding:15px 25px 155px}
.welcome{max-width:1000px;margin:0 auto;padding:0;background:transparent;border:0;box-shadow:none;text-align:left}
.welcome:before{content:none}
.hero-banner{min-height:330px;border-radius:25px;overflow:hidden;position:relative;display:flex;align-items:center;padding:35px 45px;background:linear-gradient(110deg,#9bdfb6,#e4f5ce 60%,#b4e6b4);box-shadow:0 8px 25px #174e2812}
.hero-copy{position:relative;z-index:2;max-width:60%}
.hero-greeting{font-size:clamp(25px,3vw,36px);font-weight:800;color:#06442d}
.hero-copy h1{font-size:clamp(32px,4vw,55px);margin:7px 0;color:#06442d}
.hero-copy p{font-size:18px;line-height:1.5;color:#102e25}
.hero-action{background:linear-gradient(110deg,#ffe477,#e7b51c);border:0;border-radius:30px;padding:15px 25px;font-size:17px;font-weight:bold;color:#142b1e;cursor:pointer}
.hero-art{position:absolute;width:43%;height:95%;right:1%;bottom:0}
.chat-preview{padding:5px 8px 15px}
.preview-row{display:flex;align-items:center;gap:15px;margin:24px 0}
.bot-avatar,.user-avatar{width:62px;height:62px;border-radius:50%;background:#b9ead8;display:grid;place-items:center;font-size:32px;flex-shrink:0}
.preview-bubble,.user-bubble{padding:17px 23px;border:1px solid #e0e8e2;background:#fff;border-radius:25px;box-shadow:0 4px 12px #102e250c;font-size:17px;line-height:1.5}
.preview-user{display:flex;justify-content:flex-end;align-items:center;gap:15px;margin:25px 0}
.user-bubble{background:#d6f2d0}
.user-avatar{background:#08734c;color:white}
.feature-strip{display:flex;justify-content:center;flex-wrap:wrap;gap:28px;padding:15px 5px;color:#183a2c;font-size:13px}
.message{max-width:850px}
.message.user{justify-content:flex-end}
.message.user .avatar{order:2;background:#08734c;color:white}
.message.user .bubble{background:#d8f2d2;border-radius:18px 5px 18px 18px}
.composer-area{left:275px;background:linear-gradient(transparent,#f5f7f6 20%);padding:18px 25px 12px}
.composer{max-width:1000px;border-radius:22px;border:1.5px solid #81c9a4;box-shadow:0 5px 18px #123b2410}
.send{width:52px;height:52px;border:0;border-radius:15px;background:linear-gradient(145deg,#078052,#004b35);font-size:22px}
.note{font-size:12px}
body.dark{background:#10251d;color:#e8f2eb}
body.dark .main,body.dark .messages{background:#142b22}
body.dark .top,body.dark .composer,body.dark .preview-bubble{background:#1d382c;color:#edf7ef}
body.dark .top strong,body.dark .preview-bubble{color:#edf7ef}
body.dark .composer-area{background:linear-gradient(transparent,#142b22 20%)}
body.dark .note,body.dark .feature-strip{color:#d8e9dc}
@media(max-width:650px){
.sidebar{position:fixed;z-index:10;top:0;bottom:0;left:-290px;width:275px;transition:left .2s}
.sidebar.open{left:0}
.menu{display:block}
.top{height:62px;padding:0 12px}
.top strong{font-size:16px}
.settings{gap:4px}
.settings select{max-width:115px;font-size:11px;padding:7px}
.theme-btn{font-size:15px}
.messages{padding:12px 10px 145px}
.hero-banner{min-height:420px;display:block;padding:25px 20px}
.hero-copy{max-width:100%}
.hero-copy p{font-size:15px;max-width:90%}
.hero-art{width:70%;height:48%;right:0;bottom:0}
.hero-greeting{font-size:25px}
.hero-copy h1{font-size:34px}
.chat-preview{padding:4px 0}
.bot-avatar,.user-avatar{width:42px;height:42px;font-size:23px}
.preview-bubble,.user-bubble{font-size:14px;padding:12px;border-radius:17px}
.feature-strip{gap:10px;font-size:10px}
.composer-area{left:0;padding:12px 10px 8px}
.composer{padding:7px}
.send{width:44px;height:44px}
}

/* MESSAGE COLORS AND READABILITY */
.message{font-size:17px;line-height:1.8}
.message.user .bubble{background:#d9f5df;color:#14532d;border:1px solid #75c98b}
.message.ai .bubble{background:#102f55;color:#fff;border:1px solid #244d79}
.message.error .bubble{background:#fee2e2;color:#991b1b;border:1px solid #ef4444}
.avatar{font-size:19px}
textarea{font-size:17px}

</style>
</head>
<body>
<aside class="sidebar" id="sidebar">
<div class="brand">
<div class="brand-logo">📖🌱</div>
<div class="brand-name">Oromoo<br>Learn AI</div>
<div class="brand-tag">Baradhu • Hubadhu • Guddadhu</div>
</div>
<button class="new" onclick="newChat()">＋ Haasaa haaraa</button>
<div class="nav-title">MENU</div>
<button class="nav-item active" onclick="drawHistory()">💬 <span>Seenaa Haasawaa</span></button>
<div class="history" id="history"></div>
<button class="nav-item" onclick="openLibrary()">📖 <span>Kitaabota Barnootaa</span></button>
<div class="nav-item" onclick="question.focus()">🤖 <span>AI Chat</span></div>
<div class="nav-item">🌐 <span>Afaanota</span></div>
<div class="nav-item">❔ <span>Deeggarsa</span></div>
<div class="nav-item">⭐ <span>Warraqa Kennataa</span></div>
<div class="nav-item">⚙️ <span>Settings</span></div>
<div class="nav-item">ⓘ <span>About</span></div>
<div class="sidebar-footer">
🌱<br><b>Oromoo fi AI<br>Walitti Guddadhu</b>
</div>
<div class="founder">Hundeessaa: Abdurezak Bariso Shukeri</div>
</aside>
<main class="main">
<header class="top">
<button class="menu" onclick="toggleMenu()">☰</button>
<strong>Oromoo Learn AI</strong>
<div class="settings">
<button class="theme-btn" onclick="toggleTheme()" aria-label="Dark mode">☀️ <span>🟢</span> 🌙</button>
<select id="language" aria-label="Afaan">
<option value="om">🇪🇹 Afaan Oromoo</option>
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
<div class="hero-banner">
<div class="hero-copy">
<div class="hero-greeting">Baga Nagaan dhuftan!</div>
<h1>Oromoo Learn AI</h1>
<p>AI waliin barachuu, hubachuu fi guddachuu akka dandeessan si gargaara.</p>
<button class="hero-action" onclick="question.focus()">🚀 Eegaa, gaafadhu...</button>
</div>
<svg class="hero-art" viewBox="0 0 430 310" role="img" aria-label="Robot barataa kitaaba dubbisu">
<path d="M0 245 Q90 190 175 240 T430 210 V310 H0Z" fill="#73c98b"/>
<path d="M0 270 Q120 220 230 265 T430 245 V310 H0Z" fill="#3eae70"/>
<circle cx="85" cy="150" r="43" fill="#a2dba0" opacity=".7"/>
<path d="M64 210 Q80 160 98 210 M81 175 L46 150 M84 180 L119 145" stroke="#398c56" stroke-width="12" fill="none" stroke-linecap="round"/>
<circle cx="82" cy="132" r="43" fill="#55a967"/>
<path d="M65 134 Q80 91 104 133 Q83 120 65 134" fill="#247b45"/>
<rect x="202" y="125" width="145" height="145" rx="45" fill="#eaf6f1" stroke="#08734c" stroke-width="7"/>
<rect x="219" y="145" width="111" height="79" rx="30" fill="#063d32"/>
<path d="M243 180 Q251 162 260 180 M290 180 Q299 162 307 180" stroke="#62e5bd" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M264 200 Q276 211 289 200" stroke="#62e5bd" stroke-width="6" fill="none" stroke-linecap="round"/>
<rect x="185" y="161" width="18" height="48" rx="9" fill="#0b9569"/>
<rect x="347" y="161" width="18" height="48" rx="9" fill="#0b9569"/>
<path d="M190 128 L215 80 L324 80 L355 128Z" fill="#075b3b"/>
<path d="M215 80 L270 54 L324 80Z" fill="#0b9569"/>
<path d="M270 54 L270 30" stroke="#d6ad35" stroke-width="5"/>
<circle cx="270" cy="25" r="8" fill="#e9c34f"/>
<path d="M215 233 L185 260 M332 233 L360 260" stroke="#d9eee3" stroke-width="18" stroke-linecap="round"/>
<path d="M218 248 L276 232 L333 250 L276 281Z" fill="#075b3b"/>
<path d="M276 232 L276 281" stroke="#e8ce70" stroke-width="3"/>
<path d="M220 248 L276 264 L329 249" fill="none" stroke="#e8ce70" stroke-width="3"/>
<path d="M230 249 L255 242 M294 242 L319 249" stroke="#a8db77" stroke-width="4"/>
</svg>
</div>
<div class="feature-strip">
<span>⚡ Deebiin dheeffannaa hin qabdu</span>
<span>🌐 Afaanota hedduu</span>
<span>🛡️ Salphaa fi amanamaa</span>
</div>
</div>
</section>
<div class="composer-area">
<div class="composer">
<textarea id="question" rows="1" placeholder="Gaaffii kee barreessi..."></textarea>
 <button class="voice" id="voice" type="button" onclick="startVoiceInput()">🎤</button>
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
item.className='message '+type;
const avatar=document.createElement('div');
avatar.className='avatar';
avatar.textContent=type==='user'?'👤':'🤖';
const bubble=document.createElement('div');
bubble.className='bubble';
bubble.textContent=text;
item.append(avatar,bubble);
if(type==='ai'){const speak=document.createElement('button');speak.type='button';speak.className='speak';speak.textContent='🔊';speak.title='Deebii dhaggeeffadhu';speak.onclick=()=>speakText(bubble.textContent);item.appendChild(speak);}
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
function toggleTheme(){document.body.classList.toggle('dark');}

function selectedSpeechLanguage(){const v=document.getElementById("language").value;return {om:"om-ET",en:"en-US",am:"am-ET",ar:"ar-SA"}[v]||v;}
function startVoiceInput(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){alert("Browser kee dubbii gara barruutti jijjiiruu hin deeggaru.");return;}const rec=new SR();rec.lang=selectedSpeechLanguage();rec.interimResults=false;rec.onresult=e=>{const t=e.results[0][0].transcript;question.value+=(question.value?" ":"")+t;question.dispatchEvent(new Event("input"));};rec.onerror=()=>alert("Sagalee hubachuun hin milkoofne. Afaan ykn hayyama microphone ilaali.");rec.start();}
function speakText(text){if(!("speechSynthesis" in window)){alert("Sagalee dubbisuu browser kee hin deeggaru.");return;}const words=text.replace(/[\p{P}]/gu," ").replace(/\s+/g," ").trim();if(!words)return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(words);u.lang=selectedSpeechLanguage();window.speechSynthesis.speak(u);}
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
if(response.ok===false){answer.parentElement.classList.add('error');} answer.textContent=response.ok?(data.answer||'Deebiin hin argamne.'):(data.error||'Rakkoon uumame.');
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

function openLibrary(){const q=prompt("Maqaa kitaabaa ykn mata-duree barbaaddu galchi:");if(!q)return;window.open("https://books.google.com/books?q="+encodeURIComponent(q),"_blank");}
</script>
</body>
</html>`);
});
const PORT = process.env.PORT || 3000;
app.listen(PORT,'0.0.0.0',()=>{
console.log('Oromoo Learn AI hojjechaa jira: ' + PORT);
});
