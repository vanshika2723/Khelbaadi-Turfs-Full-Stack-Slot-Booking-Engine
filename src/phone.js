
// Indian mobile numbers. booking-rules.md section 4.
// Customers type the same number in many ways; we always store 10 digits.

/** Returns the 10-digit mobile number, or null if the text is not a valid Indian mobile number. */
export function normalisePhone(raw) {
  if (typeof raw !== 'string') return null;

  let phone = raw.trim().replace(/[\s-]/g, '');

  if (phone.startsWith('+91')) {
    phone = phone.slice(3);
  } else if (phone.length === 12 && phone.startsWith('91')) {
    phone = phone.slice(2);
  } else if (phone.length === 11 && phone.startsWith('0')) {
    phone = phone.slice(1);
  }

  return /^[6-9]\d{9}$/.test(phone) ? phone : null;
}
