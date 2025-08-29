import { wallPost, getChats, chatPost } from '$lib/server/vk'

export const load = async () => {
    return { hello: 'world' }
}

export const actions = {
    default: async () => {
        //let response = await wallPost('hello from js')
        //console.log('hello', response)
        //const { data } = await getChats()
        //console.log('chats', data.response.items[0].conversation.peer)
        let { data } = await chatPost('hello from js')
        console.log('chat', data)
        return { hello: 'world' }
    }
}
