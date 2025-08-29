import { createClient, type RedisClientType } from 'redis'

let client: RedisClientType

const prepareUrl = (port: number | string) => `redis://localhost:${port}`

export const checkConnection = async (port: number | string = process.env.REDIS_PORT || 6379): Promise<RedisClientType> => {
    if(!client) {
	const url = prepareUrl(port)
        client = createClient({url})
    }
    if(!client.isOpen) await client.connect()
    return client
}
