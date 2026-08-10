import Hidakaya from "./Store/Hidakaya.js";
import ccClient from "./Client/Concrnt.js";
import Mixi2 from "./Client/Mixi2.js";
import Discord from "./Client/Discord.js";

const hidakaya = new Hidakaya()
const cc = await ccClient.create()
const mixi2 = new Mixi2()
const discord = new Discord()

// 定数: インポート直下にまとめる
const TOLERANCE_MS = 5 * 60 * 1000 // 許容遅延 5分
const POLLING_INTERVAL_MS = 60 * 1000 // 1分ポーリング
const SCHEDULED_HOURS = [12, 19]

async function main() {
  //startPollingForJstTimes()
  check()
}

function startPollingForJstTimes() {
  // ポーリング方式: 1分ごとに JST の時刻を確認し、12:00 および 19:00 にそれぞれ一回だけ実行する
  let lastRunKey = null // YYYY-MM-DD-HH 形式で当日・時刻実行済みか確認

  const checkAndMaybeRun = async () => {
    const now = new Date()
    const ymd = now.toISOString().slice(0, 10)
    for (const h of SCHEDULED_HOURS) {
      const scheduled = new Date(now)
      scheduled.setHours(h, 0, 0, 0)
      const delta = now.getTime() - scheduled.getTime()
      // now が scheduled 時刻から 0 以上かつ許容遅延以内なら実行
      if (delta >= 0 && delta <= TOLERANCE_MS) {
        const key = `${ymd}-${h}`
        if (lastRunKey !== key) {
          lastRunKey = key
          console.log(`Polling: JST ${h}:00(+-${TOLERANCE_MS}ms) を検知しました。check を実行します。`, now.toISOString())
          try {
            await check()
          } catch (e) {
            console.error('check error:', e)
          }
        }
      }
    }
  }

  // 即時評価して、1分ごとにチェックする
  checkAndMaybeRun()
  setInterval(checkAndMaybeRun, POLLING_INTERVAL_MS)

  check()
}

async function check() {
  console.info('Checking for new information')
  const hidakayaResult = await hidakaya.start()
  if (hidakayaResult) {
    await post(hidakayaResult)
  }
}

async function post(result) {
  if (result) {
    const text = result.text + '\n' + result.url
    await cc.post(text)
    await discord.post(text)
    await mixi2.post(text)
  }
}

main()