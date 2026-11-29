import assert from 'node:assert/strict';
import '../assets/admin-metrics.js';
const m=globalThis.AllBeeMetrics;
const orders=[
 {payment_id:'p1',amount:1000,status:'Delivered',lead_id:'a'},
 {payment_id:'p2',amount:2000,status:'Payment Confirmed',lead_id:'a'},
 {payment_id:'p1',amount:1000,status:'Delivered',lead_id:'a'},
 {payment_id:'p3',amount:3000,status:'Refunded',lead_id:'b'},
 {payment_id:'p4',amount:4000,status:'Payment Failed',lead_id:'b'},
 {payment_id:'p5',amount:5000,status:'Cancelled',lead_id:'b'},
 {amount:6000,status:'Order Placed',lead_id:'b'},
 {payment_id:'p6',amount:0,status:'Delivered',lead_id:'b'},
 {payment_id:'p7',amount:7000,status:'Order Placed',lead_id:'b'}];
assert.equal(m.sum(m.paid(orders)),3000);
assert.deepEqual(m.linkedConversion(orders,[{id:'a'},{id:'b'},{id:'a'}]),{linked:1,total:2,rate:50});
assert.equal(m.linkedConversion(orders,[]).rate,null);
assert.equal(m.linkedConversion(orders,[{id:'b'}]).rate,0);
assert.equal(m.sum(m.paid([{payment_id:'same',amount:100,status:'Delivered'},{payment_id:'same',amount:100,status:'Refunded'}])),0);
console.log('Recorded paid value, excluded states, deduplication and linked-lead conversion PASS');
