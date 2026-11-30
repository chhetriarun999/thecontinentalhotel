export const ROOMS = Object.freeze({
  "King": {
    "name": "King Room",
    "bed": "1 king bed",
    "image": "king-room.jpg",
    "cents": 17054
  },
  "Queen": {
    "name": "Queen Room",
    "bed": "2 queen beds",
    "image": "queen-room.jpg",
    "cents": 20099
  },
  "PSuit": {
    "name": "Presidential Suite",
    "bed": "1 king bed",
    "image": "presidential-suite-living-room.avif",
    "cents": 25075
  }
});

// Use integer cents and calendar dates to avoid floating-point and timezone drift.
export function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false;
  const date = new Date(value+'T00:00:00Z');
  return Number.isFinite(date.valueOf()) && date.toISOString().slice(0,10) === value;
}
export function localToday(date=new Date()) {
  return [date.getFullYear(),date.getMonth()+1,date.getDate()].map((x,i)=>String(x).padStart(i===0?4:2,'0')).join('-');
}
export function readStay(params,today=localToday()) {
  const room=params.get('roomtype'), date=params.get('date');
  const integer=(key,fallback,min,max)=>{
    const raw=params.get(key) ?? fallback;
    return /^\d+$/.test(raw || '') && Number(raw)>=min && Number(raw)<=max ? Number(raw):null;
  };
  const nights=integer('nights',params.get('days'),1,10);
  const adults=integer('adults','1',1,10), children=integer('children','0',0,10);
  if (!Object.hasOwn(ROOMS,room) || !validDate(date) || date<today || [nights,adults,children].includes(null)) return null;
  return {room,date,nights,adults,children};
}
export function checkoutDate(date,nights) {
  const d=new Date(date+'T00:00:00Z');
  d.setUTCDate(d.getUTCDate()+nights);
  return d.toISOString().slice(0,10);
}
export function calculatePrice(room,nights,coupon='') {
  if (!Object.hasOwn(ROOMS,room) || !Number.isInteger(nights) || nights<1 || nights>10) throw new RangeError('Invalid stay');
  const nightly=ROOMS[room].cents, subtotal=nightly*nights;
  const validCoupon=['save10','arun'].includes(coupon.trim().toLowerCase());
  const discount=validCoupon?Math.round(subtotal*.1):0, tax=854;
  return {nightly,subtotal,discount,tax,payNow:subtotal-discount,total:subtotal-discount+tax,validCoupon};
}
