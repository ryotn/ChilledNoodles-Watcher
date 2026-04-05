const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL

class DiscordWebhook {
    constructor() {
    }

    async post(text) {
        try {
            const response = await fetch(DISCORD_WEBHOOK_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    content: text,
                }),
            });

            if (!response.ok) {
                console.error(`HTTP error! status: ${response.status}`);
                return false;
            }

            return true;
        } catch (error) {
            console.error('Discord webhook error:', error);
            return false;
        }
    }

}

export default DiscordWebhook;