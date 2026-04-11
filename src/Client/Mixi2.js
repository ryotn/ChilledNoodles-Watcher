import { OAuth2Authenticator, Client } from 'mixi2-js'
import { tokenUrl, apiAddress } from 'mixi2-js/helpers'
import { PostBuilder } from 'mixi2-js/helpers'

const CLIENT_ID = process.env.MIXI2_CLIENT_ID
const CLIENT_SECRET = process.env.MIXI2_CLIENT_SECRET

class Mixi2 {
    constructor() {
        this.authenticator = new OAuth2Authenticator({clientId: CLIENT_ID, clientSecret: CLIENT_SECRET, tokenUrl: tokenUrl})
        this.client = new Client({
            apiAddress: apiAddress,
            authenticator: this.authenticator,
        })
    }

    async post(text) {
        const request = new PostBuilder(text).build()
        await this.client.createPost(request)
    }
}

export default Mixi2