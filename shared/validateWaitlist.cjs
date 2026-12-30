const { AGE_GROUPS, EXPERIENCE_LEVELS, FEATURES, FREQUENCIES } = require('./formOptions.cjs');
const { clean, EMAIL_RE, NAME_RE, PHONE_RE } = require('./validationRules.cjs');

function validateWaitlist(body = {}) {
  const data = {
    full_name: clean(body.full_name),
    email: clean(body.email).toLowerCase(),
    city: clean(body.city),
    age_group: clean(body.age_group),
    phone: clean(body.phone),
    motorcycle_model: clean(body.motorcycle_model),
    riding_experience: clean(body.riding_experience),
    riding_frequency: clean(body.riding_frequency),
    interested_features: clean(body.interested_features),
    marketing_consent: body.marketing_consent === 'yes' || body.marketing_consent === true,
  };
  const errors = {};

  if (data.full_name.length < 2 || data.full_name.length > 80 || !NAME_RE.test(data.full_name)) {
    errors.full_name = 'Enter a valid full name.';
  }
  if (data.email.length > 254 || !EMAIL_RE.test(data.email)) errors.email = 'Enter a valid email address.';
  if (!data.city || data.city.length > 60) errors.city = 'Enter your city (up to 60 characters).';
  if (!AGE_GROUPS.includes(data.age_group)) errors.age_group = 'Choose an age range or select Prefer not to say.';
  if (data.phone && (!PHONE_RE.test(data.phone) || data.phone.replace(/\D/g, '').length < 7)) {
    errors.phone = 'Enter a valid phone number.';
  }
  if (data.motorcycle_model.length > 80) errors.motorcycle_model = 'Use up to 80 characters.';
  if (data.riding_experience && !EXPERIENCE_LEVELS.includes(data.riding_experience)) errors.riding_experience = 'Choose a riding experience level.';
  if (data.riding_frequency && !FREQUENCIES.includes(data.riding_frequency)) errors.riding_frequency = 'Choose how often you ride.';
  if (data.interested_features && !FEATURES.includes(data.interested_features)) errors.interested_features = 'Choose a feature from the list.';
  if (!data.marketing_consent) errors.marketing_consent = 'Agree to receive a launch email to join the waitlist.';

  return { errors, data };
}

module.exports = { validateWaitlist };
