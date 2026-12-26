'use strict';

const { FREQUENCIES, FEATURES, EXPERIENCE } = require('./formOptions.cjs');

const { clean, EMAIL_RE, PHONE_RE, NAME_RE } = require('./validationRules.cjs');

/** Validates a waitlist submission. Returns { errors, data }. */
function validateRegistration(body) {
  const b = body && typeof body === 'object' ? body : {};
  const errors = {};

  const full_name = clean(b.full_name);
  if (!full_name) errors.full_name = 'Please enter your full name.';
  else if (full_name.length < 2 || full_name.length > 80 || !NAME_RE.test(full_name))
    errors.full_name = 'Please enter a valid name (letters only, 2–80 characters).';

  const email = clean(b.email).toLowerCase();
  if (!email) errors.email = 'Please enter your email address.';
  else if (email.length > 254 || !EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';

  const city = clean(b.city);
  if (!city) errors.city = 'Please enter your city.';
  else if (city.length < 2 || city.length > 60 || !NAME_RE.test(city)) errors.city = 'Please enter a valid city name.';

  const phone = clean(b.phone);
  if (phone && !PHONE_RE.test(phone)) errors.phone = 'Please enter a valid phone number, e.g. +92 300 1234567.';

  const motorcycle_model = clean(b.motorcycle_model);
  if (motorcycle_model.length > 80) errors.motorcycle_model = 'Motorcycle model is too long.';

  const riding_experience = clean(b.riding_experience);
  if (riding_experience && !EXPERIENCE.includes(riding_experience)) errors.riding_experience = 'Please choose an option from the list.';

  const riding_frequency = clean(b.riding_frequency);
  if (riding_frequency && !FREQUENCIES.includes(riding_frequency)) errors.riding_frequency = 'Please choose an option from the list.';

  const interested_features = clean(b.interested_features);
  if (interested_features && !FEATURES.includes(interested_features)) errors.interested_features = 'Please choose an option from the list.';

  const consent = b.marketing_consent === true || b.marketing_consent === 'true' || b.marketing_consent === 'on' || b.marketing_consent === 1;
  if (!consent) errors.marketing_consent = 'Please tick the box so we can send you launch updates.';

  return {
    errors,
    data: {
      full_name,
      email,
      phone: phone || null,
      city,
      motorcycle_model: motorcycle_model || null,
      riding_experience: riding_experience || null,
      riding_frequency: riding_frequency || null,
      interested_features: interested_features || null,
      marketing_consent: consent ? 1 : 0,
    },
  };
}

module.exports = { validateRegistration, FREQUENCIES, FEATURES, EXPERIENCE };
