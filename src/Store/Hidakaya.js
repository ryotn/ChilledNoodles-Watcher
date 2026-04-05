import { text } from "stream/consumers";
import Localstorage from "../Utils/Localstorage.js"
import fs from 'fs';

let StartMatch, EndMatch, NonMatch
try {
    StartMatch = JSON.parse(fs.readFileSync(new URL('../TestData/hidakaya/StartMatch.json', import.meta.url), 'utf8'))
    EndMatch = JSON.parse(fs.readFileSync(new URL('../TestData/hidakaya/EndMatch.json', import.meta.url), 'utf8'))
    NonMatch = JSON.parse(fs.readFileSync(new URL('../TestData/hidakaya/NonMatch.json', import.meta.url), 'utf8'))
} catch (err) {
    console.error('JSON 読み込み中にエラー:', err)
    process.exitCode = 1
}

const keys = {
    lastGetStartDate: 'hidakaya_lastGetStartDate',
    lastGetEndDate: 'hidakaya_lastGetEndDate'
}

class Hidakaya {
    async search() {
        const res = await fetch('https://search.yahoo.co.jp/realtime/api/v1/pagination?p=id:hidakaya_tweet&results=5', {
            method: 'GET',
        })
        const data = await res.json()
        return data.timeline?.entry
    }

    getStartPostUrl(entry) {
        let url = undefined

        entry.forEach(element => {

            const text = element.displayText
            if (text.includes('黒酢') && text.includes('販売開始日')) {
                url = element.url
            }

        })

        return url
    }

    getEndPostUrl(entry) {
        let url = undefined

        entry.forEach(element => {

            const text = element.displayText
            if (text.includes('黒酢') && text.includes('販売終了')) {
                url = element.url
            }

        })

        return url
    }

    async start() {
        const data = await this.search()
        //const data = StartMatch
        //const data = EndMatch
        console.log(data)

        if (!data) {
            console.log('データが取得できませんでした')
            return null
        }

        const lastGetStartDate = Localstorage.getItemDate(keys.lastGetStartDate)
        const lastGetEndDate = Localstorage.getItemDate(keys.lastGetEndDate)
        const now = new Date()

        if (lastGetStartDate.getFullYear() < now.getFullYear()) {
            const startPostUrl = this.getStartPostUrl(data)
            if (startPostUrl) {
                console.log('販売開始日が告知されました:', startPostUrl)
                Localstorage.setItemDate(keys.lastGetStartDate, now)
                return {
                    text: '[日高屋] 黒酢冷し麺の販売開始日が告知されました',
                    url: startPostUrl
                }
            }
        } else if (lastGetEndDate.getFullYear() < now.getFullYear()) {
            const endPostUrl = this.getEndPostUrl(data)
            if (endPostUrl) {
                console.log('販売終了日が告知されました:', endPostUrl)
                Localstorage.setItemDate(keys.lastGetEndDate, now)
                return {
                    text: '[日高屋] 黒酢冷し麺の販売終了日が告知されました',
                    url: endPostUrl
                }
            }
        }
    }
}

export default Hidakaya