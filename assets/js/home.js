import {ROOMS,localToday,readStay} from './booking.mjs';
import {setupTourPlayback} from './tour.mjs';
const form=document.getElementById('form'), date=document.getElementById('date');
date.min=localToday();
if (!date.value) date.value=date.min;
const room=new URLSearchParams(location.search).get('roomtype');
if (Object.hasOwn(ROOMS,room)) {
  for (const radio of form.elements.roomtype) radio.checked=radio.value===room;
}
form.addEventListener('submit',event=>{
  const stay=readStay(new URLSearchParams(new FormData(form)));
  if (!stay) {
    event.preventDefault();
    document.getElementById('booking-error').textContent='Choose a valid room, date and guest count.';
    return;
  }
  try {
    sessionStorage.removeItem('continental-confirmed');
    sessionStorage.setItem('continental-requests',JSON.stringify({stay,text:document.getElementById('requests').value.trim()}));
  } catch { /* Optional requests are omitted if storage is unavailable. */ }
});

// The tour starts only when enough of it is visible; native controls remain available.
setupTourPlayback(document.getElementById('hotel-tour'));
