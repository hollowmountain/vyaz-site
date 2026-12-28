const required = {
  role: 'Укажите должность.',
  city: 'Укажите город работы.',
  contact: 'Укажите контакт для отклика.'
};

const facts = {rate: 'Оплата', schedule: 'График', hours: 'Рабочие часы'};
const sections = {
  duties: 'Обязанности',
  requirements: 'Требования',
  conditions: 'Условия',
  extra: 'Дополнительно'
};

export function validateVacancy(values) {
  return Object.fromEntries(Object.entries(required).filter(([id]) => !values[id]?.trim()));
}

function filledEntries(fields, values) {
  return Object.entries(fields)
    .map(([id, label]) => ({label, value: values[id]?.trim()}))
    .filter(entry => entry.value);
}

export function buildPost(values) {
  return {
    title: values.role.trim(),
    company: values.company?.trim(),
    location: [values.city, values.address].map(v => v?.trim()).filter(Boolean).join(', '),
    facts: filledEntries(facts, values),
    sections: filledEntries(sections, values),
    contact: values.contact.trim()
  };
}
