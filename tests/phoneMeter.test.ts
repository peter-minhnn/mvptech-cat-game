import { test } from "node:test"
import assert from "node:assert/strict"
import { frameStats, median, roundStats } from "../src/phoneMeter.ts"
import { roundProbe, watchRounds } from "../src/roundProbe.ts"

test("Đo riêng tập và thi, bỏ thời gian tạm dừng, ngừng nhận mẫu khi kết thúc", () => {
  const stats = roundStats()
  const stop = watchRounds(stats.sample)
  roundProbe?.("Tập", 1)
  roundProbe?.("Tập", 17)
  roundProbe?.("Tập")
  roundProbe?.("Tập", 10000)
  roundProbe?.("Tập", 10060)
  roundProbe?.("Thi", 20000)
  roundProbe?.("Thi", 20050)
  stop()
  roundProbe?.("Thi", 30000)
  assert.deepEqual(stats.result(), [
    { label: "Tập", total: 2, slow: 1, p95: 60 },
    { label: "Thi", total: 1, slow: 0, p95: 50 },
  ])
})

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
