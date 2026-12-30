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
