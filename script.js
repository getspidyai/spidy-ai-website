document.getElementById('year').textContent = new Date().getFullYear();
const menuBtn = document.getElementById('menuBtn');
const nav = document.querySelector('.nav nav');
menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

const log = document.getElementById('chatLog');
const answers = {
  price: 'Sample salon prices: Haircut ₹100, Buzz cut ₹120, Machine cut ₹150, Shave ₹70. Your chatbot will use your real price list.',
  timing: 'Sample timing: Open 9 AM – 9 PM, all days. Your chatbot will answer with your shop timing.',
  location: 'Sample location answer with map link will be added for your business address.',
  booking: 'Sure! Booking panna unga name + date + time sollunga. Example: Arun, tomorrow 6 PM.',
  default: 'Puriyudhu! Idhu demo assistant. Real chatbot unga business details vachu answer pannum. More details ku Instagram @getspidyai la DM pannunga.'
};
function addMsg(text, who) {
  const d = document.createElement('div');
  d.className = 'msg ' + who;
  d.textContent = text;
  log.appendChild(d);
  log.scrollTop = log.scrollHeight;
}
function reply(q) {
  const t = q.toLowerCase();
  let key = 'default';
  if (/price|rate|charge|evlo|₹/.test(t)) key = 'price';
  else if (/time|timing|open|close|eppo/.test(t)) key = 'timing';
  else if (/location|address|enga|map/.test(t)) key = 'location';
  else if (/book|appointment|slot/.test(t)) key = 'booking';
  setTimeout(() => addMsg(answers[key], 'bot'), 450);
}
document.querySelectorAll('.quick button').forEach(b => {
  b.addEventListener('click', () => { addMsg(b.textContent, 'user'); reply(b.dataset.q); });
});
document.getElementById('chatForm').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('chatInput');
  const q = input.value.trim();
  if (!q) return;
  addMsg(q, 'user');
  input.value = '';
  reply(q);
});


/* Spidy AI real assistant + clearly labelled salon/clinic demos */
let chatMode = 'spidy';
const chatData = {
  spidy: {
    label: '● Real Spidy AI assistant — ask about Spidy AI',
    greet: 'Vanakkam! Naan Spidy AI assistant. Price, services, timing, location, booking / free demo, contact — Tamil or English la kelunga. Ask me in Tamil or English.',
    quick: [['Price / விலை evlo?','price'],['Services / சேவைகள் enna?','services'],['Timing / நேரம்','timing'],['Location / இடம் enga?','location'],['Book free demo','booking'],['Contact / தொடர்பு','contact']],
    price: 'Spidy AI price: Starter ₹4,999 setup + ₹999/month. Growth ₹9,999 setup + ₹1,999/month. First free demo paathutu decide pannunga — see the free demo first, then decide.',
    services: 'Spidy AI services: 1) Business website, 2) Customer-reply chatbot (Tamil + English), 3) Automation — reminders, follow-ups, enquiry alerts, 4) Data reports. Salons, clinics, shops, restaurants and service businesses ku useful.',
    timing: 'Indha chatbot 24x7 reply pannum. Free demo ku eppo venalum message pannunga — message any time for a free demo, and we will reply to arrange it.',
    location: 'Spidy AI is based in Acharapakkam, Chengalpattu district, Tamil Nadu. Service online la yum kidaikkum — we also work online.',
    booking: 'Free demo book panna: Instagram @getspidyai la DM pannunga, illa getspidyai@gmail.com ku email pannunga. Unga business type (salon/clinic/shop), venum service, preferred date + time sollunga.',
    contact: 'Contact Spidy AI: Instagram @getspidyai (instagram.com/getspidyai) or email getspidyai@gmail.com.',
    hello: 'Vanakkam! Price, services, timing, location, illa free demo booking — edhu venum? What would you like to know?',
    fallback: 'Puriyudhu! Price, services, timing, location, booking / free demo, contact pathi kelunga. Vera kelvi na Instagram @getspidyai illa getspidyai@gmail.com la kelunga.'
  },
  salon: {
    label: 'Demo only — sample salon, not a real client',
    greet: 'Demo only: Vanakkam! Idhu sample salon demo, real client illa. Price, timing, location, booking kelunga.',
    quick: [['Haircut price evlo?','price'],['Timing enna?','timing'],['Location enga?','location'],['Book panna venum','booking']],
    price: 'Demo sample prices: Haircut ₹100, Buzz cut ₹120, Machine cut ₹150, Shave ₹70. Real chatbot unga salon oda real price list use pannum.',
    services: 'Demo sample services: haircut, buzz cut, machine cut, shave. Real chatbot unga services list vachu answer pannum.',
    timing: 'Demo sample timing: Open 9 AM – 9 PM, all days. Real chatbot unga shop timing sollum.',
    location: 'Demo only: inga unga salon address + Google Maps link varum. This is where your salon address and map link will appear.',
    booking: 'Demo booking: unga name + service + date + time sollunga. Example: Arun, haircut, tomorrow 6 PM.',
    contact: 'Demo only: inga unga salon contact varum. Indha demo Spidy AI build panninadhu — @getspidyai.',
    hello: 'Demo only: Vanakkam! Price, timing, location, booking — edhu venum?',
    fallback: 'Demo only: price, timing, location, booking pathi kelunga. Real salon chatbot unga details vachu answer pannum.'
  },
  clinic: {
    label: 'Demo only — sample clinic, not a real client',
    greet: 'Demo only: Vanakkam! Idhu sample clinic demo, real client illa. Consultation price, timing, location, appointment booking kelunga.',
    quick: [['Consultation price evlo?','price'],['Clinic timing enna?','timing'],['Location enga?','location'],['Appointment book panna venum','booking']],
    price: 'Demo sample price: consultation ₹300. Real chatbot unga clinic oda real fees sollum.',
    services: 'Demo sample: general consultation and appointment booking. Real chatbot unga clinic services list vachu answer pannum.',
    timing: 'Demo sample timing: 9 AM – 1 PM and 5 PM – 9 PM. Real chatbot unga clinic timing sollum.',
    location: 'Demo only: inga unga clinic address + Google Maps link varum. This is where your clinic address and map link will appear.',
    booking: 'Demo appointment: unga name + date + preferred time sollunga. Example: Priya, tomorrow 10 AM. Urgent problem na clinic ku direct aa contact pannunga — for urgent problems, contact the clinic directly.',
    contact: 'Demo only: inga unga clinic contact varum. Indha demo Spidy AI build panninadhu — @getspidyai.',
    hello: 'Demo only: Vanakkam! Price, timing, location, appointment booking — edhu venum?',
    fallback: 'Demo only: price, timing, location, appointment booking pathi kelunga. Medical advice ku doctor kitta direct aa kelunga.'
  }
};
function reply(q) {
  const t = String(q).toLowerCase();
  const d = chatData[chatMode];
  let key = 'fallback';
  if (/^(hi|hello|hey|vanakkam|வணக்கம்)/.test(t)) key = 'hello';
  else if (/book|appointment|demo|slot|reserve|புக்|முன்பதிவு/.test(t)) key = 'booking';
  else if (/price|rate|charge|cost|fee|evlo|vilai|₹|விலை|கட்டணம்/.test(t)) key = 'price';
  else if (/service|enna seiv|offer|சேவை/.test(t)) key = 'services';
  else if (/time|timing|open|close|eppo|நேரம்|எப்போ/.test(t)) key = 'timing';
  else if (/location|address|enga|map|where|இடம்|எங்கே|முகவரி/.test(t)) key = 'location';
  else if (/contact|instagram|email|mail|dm|தொடர்பு/.test(t)) key = 'contact';
  setTimeout(() => addMsg(d[key] || d.fallback, 'bot'), 350);
}
(function setupChatTabs() {
  const section = document.getElementById('demo');
  if (!section || !log) return;
  const h2 = section.querySelector('h2');
  const sub = section.querySelector('.sub');
  if (h2) h2.textContent = 'Chat with Spidy AI — real assistant, plus salon & clinic demos';
  if (sub) sub.textContent = 'The Spidy AI tab answers real questions about Spidy AI in Tamil and English. Salon and clinic tabs are demos only — sample businesses, not real clients.';
  const style = document.createElement('style');
  style.textContent = '.chat-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px}.chat-tabs button{border:1px solid #d7e3f4;background:#fff;border-radius:999px;padding:9px 14px;font-weight:700;cursor:pointer}.chat-tabs button.active{background:#0b5fff;color:#fff;border-color:#0b5fff}.chat-label{font-size:.9rem;font-weight:700;margin:0 0 10px;color:#0b5fff}';
  document.head.appendChild(style);
  const tabs = document.createElement('div');
  tabs.className = 'chat-tabs';
  tabs.setAttribute('role', 'tablist');
  tabs.innerHTML = '<button type="button" data-mode="spidy" class="active">Spidy AI (real)</button><button type="button" data-mode="salon">Salon demo</button><button type="button" data-mode="clinic">Clinic demo</button>';
  const label = document.createElement('p');
  label.className = 'chat-label';
  label.id = 'chatLabel';
  const chatBox = section.querySelector('.demo-box');
  chatBox.parentNode.insertBefore(tabs, chatBox);
  chatBox.parentNode.insertBefore(label, chatBox);
  const quick = section.querySelector('.quick');
  function render() {
    const d = chatData[chatMode];
    label.textContent = d.label;
    tabs.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.mode === chatMode));
    quick.innerHTML = '';
    d.quick.forEach(([text, key]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      b.dataset.q = key;
      quick.appendChild(b);
    });
    log.innerHTML = '';
    addMsg(d.greet, 'bot');
    const input = document.getElementById('chatInput');
    if (input) input.placeholder = chatMode === 'spidy' ? 'Ask Spidy AI: price, services, location…' : 'Demo: price, timing, location, booking…';
  }
  tabs.addEventListener('click', e => {
    const b = e.target.closest('button[data-mode]');
    if (!b) return;
    chatMode = b.dataset.mode;
    render();
  });
  quick.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || !b.dataset.q) return;
    addMsg(b.textContent, 'user');
    reply(b.dataset.q);
  });
  render();
})();
