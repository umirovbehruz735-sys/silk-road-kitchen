import test from 'node:test'
import assert from 'node:assert/strict'
import { timeAt, minute, availableTable } from '../src/tables.ts'
import { makeBooking, canPreorder, kitchenTicket, makePreorder } from '../src/service.ts'
import { Session } from '../src/session.ts'
const slot = { date:'2026-12-25', time:'19:00', guests:4 }
const now = timeAt(slot.date,'17:00')
const person = {name:'Test', phone:'+998900000000'}
const qty = {plov:1,achichuk:2}

test('Friday for four, one plov and two salads', () => {
  const b = makeBooking(person,slot,qty,[],now)
  assert.equal(b.reference,'SRK-0001')
  assert.equal(b.status,'confirmed')
  assert.equal(b.table.number,2)
  assert.equal(b.preorder.total,99000)
  assert.equal(b.preorder.items[1].subtotal,44000)
  assert.equal(b.preorder.startTime,'18:00')
  const t = kitchenTicket(b)
  assert.deepEqual(t.dishes,[{name:'Tashkent Plov',quantity:1},{name:'Achichuk',quantity:2}])
  assert.equal(t.arrival,'19:00')
  assert.equal(t.start,'18:00')
})
test('pre-orders close after the exact two hour boundary', () => {
  assert.ok(canPreorder(slot,now))
  assert.ok(!canPreorder(slot,now+minute))
  assert.throws(()=>makeBooking(person,slot,qty,[],now+1),/2 hours/)
  const b = makeBooking(person,slot,{},[],now+minute)
  assert.equal(b.preorder,undefined)
  assert.equal(kitchenTicket(b),undefined)
})
test('zero removes the line, longest cooking time wins and invalid amounts fail', () => {
  assert.equal(makePreorder(slot,{tea:0}),undefined)
  assert.equal(makePreorder(slot,{manti:3,tea:1}).startTime,'18:20')
  assert.throws(()=>makePreorder(slot,{tea:1.5}))
  assert.throws(()=>makePreorder(slot,{tea:-1}))
  assert.throws(()=>makePreorder(slot,{pizza:1}))
})
test('recheck prevents double assignment even with overlapping drafts',()=>{
  const records=[]
  for(const n of [2,3,4]){
    const b=makeBooking(person,slot,qty,records,now)
    assert.equal(b.table.number,n)
    records.push(b)
  }
  assert.equal(availableTable(slot,records,now),undefined)
  assert.throws(()=>makeBooking(person,slot,qty,records,now),/available/)
  assert.throws(()=>makeBooking({...person,phone:'xx'},slot,qty,[],now),/phone/)
})
test('an unsuccessful write cannot create a confirmation',async()=>{
  const m=new Session({getItem:async()=>null,setItem:async()=>{throw Error('full')}})
  await m.load()
  m.customer=person; m.slot=slot; m.quantities=qty
  await m.confirm(()=>assert.fail('unexpected navigation'),false,now)
  assert.equal(m.bookings.length,0)
  assert.match(m.message,/save/)
  assert.equal(m.portions,3)
})
