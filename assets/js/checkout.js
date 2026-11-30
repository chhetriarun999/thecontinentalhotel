import {ROOMS,readStay,checkoutDate,calculatePrice} from './booking.mjs';
import {validDemoLogin,validDemoPayment} from './demo.mjs';
const stay=readStay(new URLSearchParams(location.search));
const byId=id=>document.getElementById(id);
const set=(id,value)=>{byId(id).textContent=value;};
const money=cents=>new Intl.NumberFormat('en-CA',{style:'currency',currency:'CAD'}).format(cents/100);
const formatDate=date=>new Intl.DateTimeFormat('en-CA',{dateStyle:'long',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z'));
if (!stay) {
  byId('booking-error').hidden=false;
  set('booking-error','Choose a valid room, current or future check-in date, and 1–10 nights on the homepage.');
} else {
  const room=ROOMS[stay.room], photo=byId('room-image');
  photo.src='assets/images/'+room.image; photo.alt=room.name;
  set('room-type',room.name+' · '+room.bed);
  set('check-in-date',formatDate(stay.date));
  set('check-out-date',formatDate(checkoutDate(stay.date,stay.nights)));
  set('guests',stay.adults+' adult(s), '+stay.children+' child(ren)');
  let requests='None';
  try {
    const saved=JSON.parse(sessionStorage.getItem('continental-requests')||'null');
    if(saved && JSON.stringify(saved.stay)===JSON.stringify(stay)) requests=String(saved.text||'None').slice(0,200);
  } catch { /* Optional requests are not required. */ }
  set('special-requests',requests); set('total-nights',stay.nights);
  function render(coupon='') {
    const price=calculatePrice(stay.room,stay.nights,coupon);
    for (const [id,key] of Object.entries({'room-price':'nightly','subtotal':'subtotal','discount':'discount','local-tax':'tax','total-price':'total','pay-now':'payNow','pay-at-property':'tax'})) set(id,money(price[key]));
    return price;
  }
  render(); byId('booking-details').hidden=false;
  byId('coupon-form').addEventListener('submit',event=>{
    event.preventDefault();
    const code=byId('coupon-code').value.trim(), price=render(code);
    set('coupon-message',price.validCoupon?'10% discount applied.':code?'Invalid coupon. No discount applied.':'Coupon removed.');
  });
  const demoForm = byId('demo-checkout-form');
  demoForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!validDemoLogin(byId('demo-user').value, byId('demo-password').value)) {
      byId('demo-password').value = '';
      set('demo-error', 'Use the displayed demo username and password only.');
      byId('demo-user').focus();
      return;
    }
    if (!validDemoPayment(byId('demo-cardholder').value, byId('demo-card').value, byId('demo-expiry').value, byId('demo-cvv').value)) {
      byId('demo-card').value = ''; byId('demo-cvv').value = '';
      set('demo-error', 'Use the displayed fictional payment details only.');
      byId('demo-card').focus();
      return;
    }
    demoForm.reset();
    try {sessionStorage.removeItem('continental-requests');sessionStorage.setItem('continental-confirmed','true');} catch {}
    location.href='confirmation.html';
  });
  byId('complete-booking').disabled = false;
}
