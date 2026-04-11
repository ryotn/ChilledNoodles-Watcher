import Hidakaya from "./Store/Hidakaya.js";
import ccClient from "./Client/Concrnt.js";
import Mixi2 from "./Client/Mixi2.js";
import Discord from "./Client/Discord.js";

const hidakaya = new Hidakaya()
const cc = await ccClient.create()
const mixi2 = new Mixi2()
const discord = new Discord()

async function main() {
  scheduleCheckAtJstNoon()
}

function scheduleCheckAtJstNoon() {
  const now = new Date();
  const target = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 3, 0, 0, 0));
  if (now.getTime() >= target.getTime()) target.setUTCDate(target.getUTCDate() + 1);
  const ms = target.getTime() - now.getTime();
  console.log(`check が次回実行される日時: ${target.toString()} (JST 正午)`);

  setTimeout(() => {
    check().catch(err => console.error('check error:', err));
    setInterval(() => {
      check().catch(err => console.error('check error:', err));
    }, 24 * 60 * 60 * 1000);
  }, ms);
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