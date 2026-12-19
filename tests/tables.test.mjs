import test from 'node:test'
import assert from 'node:assert/strict'
import { availableTable, alternatives, contactIssue, days, timeAt, validSlot, slots } from '../src/tables.ts'

const clock = Date.parse('2026-12-19T12:00:00+05:00')
const fri = '2026-12-25'
const slot = { date: fri, time: '19:00', guests: 4 }

test('dates follow Tashkent midnight, including year rollover', () => {
  const dates = days(Date.parse('2026-12-31T19:01:00Z'))
  assert.equal(dates[0], '2027-01-01')
  assert.equal(dates.length,14)
  assert.equal(timeAt(fri,'19:00'),Date.parse(fri+'T14:00:00Z'))
})
test('the smallest free table must fit the whole party', () => {
  assert.equal(availableTable(slot, [], clock).number,2)
  assert.equal(availableTable({...slot,guests:8}, [], clock).number,4)
  for (const guests of [0,-1,1.2,9]) assert.equal(availableTable({...slot,guests}, [], clock), undefined)
})
test('the busy Friday alternative includes 19:00', () => {
  const full = {...slot,time:'17:00'}
  assert.equal(availableTable(full, [], clock),undefined)
  assert.ok(alternatives(full, [], clock).includes('19:00'))
})
test('there are no reservations in the past, outside hours or outside the window', () => {
  assert.equal(slots.length,6)
  assert.ok(!validSlot({...slot,date:'2026-12-19',time:'11:00'},clock))
  assert.ok(!validSlot({...slot,time:'22:00'},clock))
  assert.ok(!validSlot({...slot,date:'2027-01-03'},clock))
  assert.ok(!validSlot({...slot,date:'2026-12-32'},clock))
})
test('contact validation requires a name and plausible phone format', () => {
  assert.ok(contactIssue({name:'  ',phone:'+998 90 000 00 00'}))
  assert.ok(contactIssue({name:'Guest',phone:'123a'}))
  assert.equal(contactIssue({name:'Guest',phone:'+998 (90) 000-00-00'}),'')
})
