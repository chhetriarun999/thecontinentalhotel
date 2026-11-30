// Public test fixtures only. This is not authentication or payment processing.
export function validDemoLogin(username, password) {
  return username.trim() === 'guest' && password === 'Continental123';
}
export function validDemoPayment(holder, number, expiry, cvv) {
  return holder.trim() === 'Demo Guest' && number.replace(/ /g, '') === '0000000000000000' && expiry.trim() === '12/30' && cvv === '000';
}
