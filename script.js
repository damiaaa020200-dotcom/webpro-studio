
let code = "";

function updateTime() {
  let d = new Date();

  let t = d.toLocaleTimeString("ms-MY", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });

  document.getElementById("time").textContent = t;
  document.getElementById("clock").textContent = t;
  document.getElementById("hometime").textContent = t;

  document.getElementById("date").textContent =
    d.toLocaleDateString("ms-MY", {
      weekday: "long",
      day: "numeric",
      month: "long"
    });
}

updateTime();
setInterval(updateTime, 1000);

// PASSWORD KEYPAD

let keypad = document.getElementById("keypad");

[1,2,3,4,5,6,7,8,9,"",0,"⌫"].forEach(n => {
  let b = document.createElement("button");
  b.textContent = n;

  if(n !== "") {
    b.onclick = () => press(n);
  }

  keypad.appendChild(b);
});

function press(n) {
  if(n === "⌫") {
    code = code.slice(0,-1);
    dots();
    return;
  }

  if(code.length >= 4) return;

  code += n;
  dots();

  if(code.length === 4) {
    setTimeout(checkPassword, 200);
  }
}

function dots() {
  document.querySelectorAll(".dot").forEach((d,i) => {
    d.classList.toggle("active", i < code.length);
  });
}

function checkPassword() {
  if(code === "6767") {
    document.getElementById("password").style.display = "none";
    document.getElementById("lock").style.display = "none";
    document.getElementById("home").style.display = "block";
  } else {
    let p = document.getElementById("password");

    p.classList.remove("shake");
    void p.offsetWidth;
    p.classList.add("shake");

    if(navigator.vibrate) {
      navigator.vibrate([100,50,100]);
    }

    document.getElementById("error").textContent =
      "Password salah! Cuba lagi.";

    code = "";
    dots();
  }
}

// SLIDE LOCK SCREEN

let startY = 0;

document.getElementById("phone").addEventListener("touchstart", e => {
  startY = e.touches[0].clientY;
}, {passive:true});

document.getElementById("phone").addEventListener("touchend", e => {
  let endY = e.changedTouches[0].clientY;

  if(
    document.getElementById("lock").style.display !== "none" &&
    startY - endY > 40
  ) {
    document.getElementById("password").style.display = "flex";
  }
}, {passive:true});

// OPEN APPLICATION

function openApp(name) {
  document.getElementById("home").style.display = "none";
  document.getElementById("appscreen").style.display = "flex";
  document.getElementById("apptitle").textContent = name;

  let c = document.getElementById("content");
  c.innerHTML = "";

  if(name === "WhatsApp") {
    whatsapp(c);
  }

  else if(name === "YouTube") {
    c.innerHTML = `
      <h2 style="color:red">▶ YouTube</h2>
      <input placeholder="Search" style="padding:12px;width:90%">
      <div style="background:#222;color:white;padding:80px;text-align:center;margin-top:20px">▶</div>
      <h3>Video menarik untuk anda</h3>
      <p>Cadangan video XAVIE</p>
    `;
  }

  else if(name === "TikTok") {
    c.innerHTML = `
      <div style="background:#111;color:white;height:65vh;display:grid;place-items:center;font-size:65px">♪</div>
      <h3>For You</h3>
      <p>♡ Like　◉ Comment　↗ Share</p>
    `;
  }

  else if(name === "Instagram") {
    c.innerHTML = `
      <h2>◎ Instagram</h2>
      <p>＋ Your story</p>
      <div style="height:300px;background:linear-gradient(45deg,pink,purple,orange);display:grid;place-items:center;font-size:60px">📸</div>
      <h3>xavie.daily</h3>
      <p>Hari yang indah ✨ ♡ Like</p>
    `;
  }

  else if(name === "Safari") {
    c.innerHTML = `
      <h2>Safari</h2>
      <input placeholder="Search or enter website" style="padding:15px;width:90%;border-radius:20px;border:1px solid #ddd">
      <p style="margin-top:40px;text-align:center">Google　YouTube　Wikipedia</p>
    `;
  }

  else if(name === "Photos") {
    c.innerHTML = "<h2>Photos</h2><p>Recent photos 🌄</p>";
  }

  else if(name === "Camera") {
    c.innerHTML = "<h2>Camera 📷</h2><div style='height:65vh;background:#111'></div>";
  }

  else if(name === "Settings") {
    c.innerHTML = `
      <h2>Settings ⚙</h2>
      <p>👤 Apple Account</p>
      <p>📶 Wi-Fi</p>
      <p>🔋 Battery</p>
      <p>🔔 Notifications</p>
      <p>📱 General</p>
      <p>XAVIE iPhone 18 Pro Max 2TB Simulator</p>
    `;
  }

  else {
    c.innerHTML = "<h2>"+name+"</h2><p>Welcome to XAVIE!</p>";
  }
}

function goHome() {
  document.getElementById("appscreen").style.display = "none";
  document.getElementById("home").style.display = "block";
}

// WHATSAPP CONTACTS

let contacts = [
  ["Aisyah","Hai! Apa khabar?","🌸"],
  ["Amir","Jom lepak nanti!","😎"],
  ["Mama","Jangan lupa makan ❤️","👩"],
  ["Sofia","Cantiknya gambar tu!","🦋"],
  ["Daniel","Okay, terima kasih!","⭐"]
];

function whatsapp(c) {
  c.innerHTML = `
    <h2 style="color:#16a05b">WhatsApp</h2>
    <p>Chats　Updates　Calls</p>
    <div id="contacts"></div>
  `;

  let list = document.getElementById("contacts");

  contacts.forEach(p => {
    let b = document.createElement("button");
    b.className = "contact";

    b.innerHTML = `
      <span class="avatar">${p[2]}</span>
      <span>
        <b>${p[0]}</b>
        <small>${p[1]}</small>
      </span>
    `;

    b.onclick = () => openChat(p);
    list.appendChild(b);
  });
}

function openChat(p) {
  document.getElementById("apptitle").textContent = p[0];

  let c = document.getElementById("content");

  c.innerHTML = `
    <div class="chat">
      <div class="messages" id="messages">
        <div class="bubble">${p[1]}</div>
        <div class="bubble me">Hai! Apa khabar? 😊</div>
        <div class="bubble">${p[0] === "Mama" ? "Mama sayang awak ❤️" : "Saya okay, terima kasih!"}</div>
      </div>

      <form class="send" id="sendform">
        <input id="message" placeholder="Taip mesej...">
        <button>Send</button>
      </form>
    </div>
  `;

  document.getElementById("sendform").onsubmit = e => {
    e.preventDefault();

    let input = document.getElementById("message");
    let value = input.value.trim();

    if(!value) return;

    let msg = document.createElement("div");
    msg.className = "bubble me";
    msg.textContent = value;

    document.getElementById("messages").appendChild(msg);
    input.value = "";

    document.getElementById("messages").scrollTop =
      document.getElementById("messages").scrollHeight;
  };
}
