import {buildPost, validateVacancy} from './vacancy.js';
import {submitVacancy} from './submission.js';

const byId = id => document.getElementById(id);
const form = byId('vacancy');
const required = [...form.querySelectorAll('[required]')];
const panels = ['editor', 'preview', 'success'];
const steps = [...document.querySelectorAll('.steps li')];
let draftId = crypto.randomUUID();
let screen = 'editor';
let sending = false;

function showScreen(name) {
  screen = name;
  for (const id of panels) byId(id).hidden = id !== name;
  steps.forEach((step, index) => {
    step.classList.toggle('complete', index < panels.indexOf(name));
    if (panels[index] === name) step.setAttribute('aria-current', 'step');
    else step.removeAttribute('aria-current');
  });
  byId('dock').hidden = name !== 'editor';
  byId(name).querySelector('h1').focus({preventScroll: true});
  window.scrollTo(0, 0);
}

function values() {
  return Object.fromEntries(new FormData(form));
}

function updateProgress() {
  const count = required.filter(field => field.value.trim()).length;
  byId('progress').textContent = 'Обязательные поля: ' + count + ' из ' + required.length;
  document.querySelectorAll('.progress-track i').forEach((part, i) => part.classList.toggle('filled', i < count));
}

function setError(field, message) {
  const error = byId('error-' + field.name);
  error.textContent = message || '';
  error.hidden = !message;
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
}

for (const field of required) {
  field.addEventListener('blur', () => setError(field, validateVacancy(values())[field.name]));
  field.addEventListener('input', () => {
    if (field.hasAttribute('aria-invalid')) setError(field, validateVacancy(values())[field.name]);
    updateProgress();
  });
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function renderPost(post) {
  const content = document.createDocumentFragment();
  content.append(element('h2', post.title));
  if (post.company) content.append(element('p', post.company, 'company'));
  const location = element('p', '', 'location');
  const pin = byId('pin-icon').content.cloneNode(true);
  location.append(pin, element('span', post.location));
  content.append(location);
  if (post.facts.length) {
    const facts = element('dl');
    for (const {label, value} of post.facts) facts.append(element('dt', label), element('dd', value));
    content.append(facts);
  }
  for (const {label, value} of post.sections) {
    const section = element('section', '', 'post-section');
    section.append(element('h3', label), element('p', value));
    content.append(section);
  }
  const reply = element('div', '', 'reply');
  reply.append(element('h3', 'Контакт для отклика'), element('p', post.contact));
  content.append(reply);
  byId('post').replaceChildren(content);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (screen !== 'editor') return;
  const draft = values();
  const errors = validateVacancy(draft);
  for (const field of required) {
    setError(field, errors[field.name]);
    if (errors[field.name]) field.closest('details').open = true;
  }
  const firstInvalid = required.find(field => errors[field.name]);
  if (firstInvalid) {
    firstInvalid.focus();
    firstInvalid.scrollIntoView({block: 'center'});
    return;
  }
  renderPost(buildPost(draft));
  byId('send-error').hidden = true;
  showScreen('preview');
});

byId('edit').addEventListener('click', () => showScreen('editor'));
byId('send').addEventListener('click', async () => {
  if (sending || screen !== 'preview') return;
  sending = true;
  const send = byId('send');
  send.disabled = byId('edit').disabled = true;
  send.querySelector('span').textContent = 'Принимаем заявку…';
  byId('send-error').hidden = true;
  try {
    await submitVacancy(values(), draftId);
    showScreen('success');
  } catch {
    byId('send-error').textContent = 'Не удалось принять заявку. Попробуйте ещё раз.';
    byId('send-error').hidden = false;
  } finally {
    sending = false;
    send.disabled = byId('edit').disabled = false;
    send.querySelector('span').textContent = 'Отправить на модерацию';
  }
});

byId('again').addEventListener('click', () => {
  form.reset();
  for (const field of required) setError(field);
  form.querySelectorAll('details').forEach((group, index) => { group.open = index === 0; });
  draftId = crypto.randomUUID();
  byId('post').replaceChildren();
  updateProgress();
  showScreen('editor');
});
updateProgress();
