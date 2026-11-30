import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validDate,readStay,checkoutDate,calculatePrice} from '../assets/js/booking.mjs';
test('invalid calendar date and past date',()=>{
  assert.equal(validDate('2027-02-30'),false);
  assert.equal(readStay(new URLSearchParams('roomtype=King&date=2027-01-01&nights=1'),'2027-01-02'),null);
});
test('queen booking, zero children and legacy days',()=>{
  const stay=readStay(new URLSearchParams('roomtype=Queen&date=2027-01-01&days=2&children=0'),'2027-01-01');
  assert.equal(stay.room,'Queen');assert.equal(stay.nights,2);assert.equal(stay.children,0);
});
test('invalid rooms and counts',()=>{
  for(const q of ['roomtype=toString&date=2027-01-01&nights=1','roomtype=King&date=2027-01-01&nights=-1','roomtype=King&date=2027-01-01&nights=11','roomtype=King&date=2027-01-01&nights=1&children=abc']) assert.equal(readStay(new URLSearchParams(q),'2027-01-01'),null);
});
test('checkout dates cross month and leap-year boundaries',()=>{
  assert.equal(checkoutDate('2028-02-28',2),'2028-03-01');assert.equal(checkoutDate('2027-12-31',1),'2028-01-01');
});
test('all three nightly rates',()=>{
  assert.equal(calculatePrice('King',1).total,17908);assert.equal(calculatePrice('Queen',1).total,20953);assert.equal(calculatePrice('PSuit',1).total,25929);
});
test('valid, case insensitive, invalid and cleared coupons',()=>{
  assert.equal(calculatePrice('Queen',2,' SAVE10 ').total,37032);assert.equal(calculatePrice('King',1,'arun').discount,1705);assert.equal(calculatePrice('Queen',2,'bad').total,41052);assert.equal(calculatePrice('Queen',2,'').discount,0);
});
test('invalid price inputs throw',()=>{
  assert.throws(()=>calculatePrice('toString',1));assert.throws(()=>calculatePrice('King',0));
});
