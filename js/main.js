// === 1. Бургер-меню ===
const burger = document.getElementById('burger');
const navList = document.getElementById('navList');

burger.addEventListener('click', () => {
  const isOpen = navList.classList.toggle('open');
  burger.setAttribute('aria-expanded', isOpen);
});

// === 2. Переключатель темы ===
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') document.body.classList.add('dark');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  themeToggle.textContent = isDark ? '☀️ Светлая тема' : '🌙 Сменить тему';
});

// === 3. Динамические карточки проектов ===
const projects = [
  { title: 'Landing Page', desc: 'Адаптивный лендинг на SCSS.' },
  { title: 'Todo App', desc: 'SPA с localStorage.' },
  { title: 'Weather Widget', desc: 'Fetch API + анимации.' },
];

const grid = document.getElementById('projectsGrid');
projects.forEach(p => {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `<h3>${p.title}</h3><p>${p.desc}</p>`;
  grid.appendChild(card);
});

// === 4. Валидация формы ===
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

form.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name').trim();
  const email = data.get('email').trim();
  const message = data.get('message').trim();

  if (name.length < 2)  return showMsg('Введите имя (минимум 2 символа)', 'error');
  if (!/^\S+@\S+\.\S+$/.test(email)) return showMsg('Некорректный email', 'error');
  if (message.length < 10) return showMsg('Сообщение слишком короткое', 'error');

  showMsg('✅ Спасибо! Сообщение отправлено.', 'success');
  form.reset();
});

function showMsg(text, type) {
  formMsg.textContent = text;
  formMsg.className = `form__msg ${type}`;
}