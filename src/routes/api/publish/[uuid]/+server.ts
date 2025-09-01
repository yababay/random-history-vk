import { VK_PUBLISH_KEY } from '$env/static/private'
import { getPublication } from '$lib/server/db'
import { chatPost } from '$lib/server/vk'

export const GET = async ({ params }) => {
    const { uuid } = params
    if( uuid !== VK_PUBLISH_KEY) return new Response('restricted', { status: 401 })
    const record = await getPublication()
    const { message, link } = record
    await chatPost(message, link)
    return new Response()
    //return new Response(JSON.stringify(record), { headers: { 'Content-Type': 'application/json' } })
}
