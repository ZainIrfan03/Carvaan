const { clean, EMAIL_RE, PHONE_RE, NAME_RE } = require('./validationRules.cjs');

function validateContact(body = {}) {
  const name = clean(body.name);
  const email = clean(body.email).toLowerCase();
  const phone = clean(body.phone);
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const errors = {};

  if (!email) errors.email = 'Enter your email address.';
  else if (email.length > 254 || !EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.';

  if (!phone) errors.phone = 'Enter your phone number.';
  else if (phone.length > 20 || !PHONE_RE.test(phone) || phone.replace(/\D/g, '').length < 7)
    errors.phone = 'Enter a valid phone number.';

  if (!name) errors.name = 'Enter your full name.';
  else if (name.length < 2 || name.length > 80 || !NAME_RE.test(name)) errors.name = 'Enter a valid full name.';

  if (!message) errors.message = 'Tell us about your ride or question.';
  else if (message.length < 10) errors.message = 'Write at least 10 characters.';
  else if (message.length > 3000) errors.message = 'Keep your message under 3001 characters.';

  return { errors, data: { name, email, phone, message } };
}

module.exports = { validateContact };
