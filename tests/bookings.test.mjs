import test from 'node:test'
import assert from 'node:assert/strict'
import { timeAt, availableTable } from '../src/tables.ts'
import { Session } from '../src/session.ts'

const slot = {date:'2026-12-25',time:'19:00',guests:4}
const now = timeAt(slot.date,'16:00')
const mockCustomer = {name:'Guest',phone:'+998900000000'}
function store(){
  return {
    data:null,
    async getItem(){return this.data},
    async setItem(key,value){this.data=value},
  }
}

test('one confirmation for a double tap, saved and restored with a ticket',async()=>{
  const storage=store()
  const m=new Session(storage)
  await m.load()
  m.customer=mockCustomer; m.slot=slot; m.adjust('plov',1); m.adjust('achichuk',2)
  const screens=[]
  const go=s=>screens.push(s)
  await Promise.all([m.confirm(go,false,now),m.confirm(go,false,now)])
  assert.deepEqual(screens,['confirmed'])
  assert.equal(m.portions,0)
  const after=new Session(storage)
  await after.load()
  assert.equal(after.bookings[0].preorder.total,99000)
  assert.equal(JSON.parse(storage.data).tickets.length,1)
  assert.equal(availableTable(slot,after.bookings,now).number,3)
})
test('cancel frees the table, removes the kitchen ticket and keeps the reference',async()=>{
  const storage=store()
  const m=new Session(storage)
  await m.load()
  m.slot=slot; m.customer=mockCustomer; m.adjust('tea',1)
  await m.confirm(()=>{},false,now)
  await m.cancel('SRK-0001',now)
  assert.equal(JSON.parse(storage.data).tickets.length,0)
  assert.equal(m.bookings[0].status,'cancelled')
  const after=new Session(storage)
  await after.load()
  assert.equal(availableTable(slot,after.bookings,now).number,2)
  after.slot=slot; after.customer=mockCustomer
  await after.confirm(()=>{},true,now)
  assert.equal(after.bookings[1].reference,'SRK-0002')
  assert.equal(after.bookings[1].table.number,2)
  assert.equal(after.bookings[1].preorder,undefined)
})
test('past visits cannot be cancelled and storage errors do not erase the current booking',async()=>{
  const storage=store()
  const m=new Session(storage)
  await m.load(); m.slot=slot; m.customer=mockCustomer
  await m.confirm(()=>{},true,now)
  await m.cancel('SRK-0001',timeAt(slot.date,'19:00'))
  assert.equal(m.bookings[0].status,'confirmed')
  storage.setItem=async()=>{throw Error('full')}
  await m.cancel('SRK-0001',now)
  assert.equal(m.bookings[0].status,'confirmed')
  assert.match(m.cancelError,/save/)
})
test('an unreadable data record is never overwritten silently',async()=>{
  const storage=store()
  storage.data='broken'
  const m=new Session(storage)
  await m.load()
  assert.equal(m.ready,false);assert.ok(m.storageError)
  await m.confirm(()=>assert.fail('should be blocked'),true,now)
  assert.equal(storage.data,'broken')
})
