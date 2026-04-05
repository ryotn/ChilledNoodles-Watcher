import { Client } from '@concrnt/worldlib'

const CC_SUBKEY = process.env.CC_SUBKEY
const CC_TIMELINE = process.env.CC_TIMELINE
const CC_PROFILE_ID = process.env.CC_PROFILE_ID

const profileOverride = {
    profileID: CC_PROFILE_ID,
}

const createCurrentOptions = {
    profileOverride: profileOverride,
}


class Concrnt {
    constructor() {
        this.client = null
    }

    static async create() {
        const ccClient = new Concrnt()
        ccClient.client = await Client.createFromSubkey(CC_SUBKEY)
        return ccClient
    }

    async post(text) {
        try {
            await this.client.createMarkdownCrnt(text, [CC_TIMELINE], createCurrentOptions)
            return true
        } catch (error) {
            console.error('Concrnt 投稿エラー:', error)
            return false
        }
    }
}

export default Concrnt