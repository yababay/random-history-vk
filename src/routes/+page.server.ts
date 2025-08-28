import { sendIntoChannel } from '$lib/server/vk'

export const load = async () => {
    return { hello: 'world' }
}

export const actions = {
    default: async () => {
        const response = await sendIntoChannel('hello from vk-io')
        console.log('response', response)
        return { hello: 'world' }
    }
}
