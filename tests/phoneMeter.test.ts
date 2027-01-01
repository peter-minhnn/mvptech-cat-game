import { test } from "node:test"
import assert from "node:assert/strict"
import { frameStats, median } from "../src/phoneMeter.ts"

test("Tính P95 theo thứ hạng, chỉ đếm khoảng trên 50 ms", () => {
  const stats = frameStats()
  assert.deepEqual(stats.result(), { total: 0, slow: 0, p95: null })
  for (let i = 0; i <= 19; i++) stats.frame(i * 16.66)
  stats.frame(400)
  assert.deepEqual(stats.result(), { total: 20, slow: 1, p95: 16.7 })
  stats.frame(450)
  assert.deepEqual(stats.result(), { total: 21, slow: 1, p95: 50 })
})

test("Không tính thời gian ra ngoài hoặc khung đầu khi mở lại", () => {
  const stats = frameStats()
  stats.frame(5)
  stats.frame(21)
  stats.pause()
  stats.pause()
  stats.frame(10021)
  stats.frame(10039)
  assert.equal(stats.elapsed(), 34)
  assert.deepEqual(stats.result(), { total: 2, slow: 0, p95: 18 })
})

test("Trung vị độ trễ phản hồi phân biệt chưa đo và 0 ms", () => {
  assert.equal(median([]), null)
  assert.equal(median([0]), 0)
  assert.equal(median([32, 9, 17]), 17)
  assert.equal(median([30, 16, 15, 9]), 15.5)
})
