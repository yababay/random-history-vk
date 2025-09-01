import axios from 'axios'
import { checkConnection } from "$lib/server/db/redis"
import { redirect } from "@sveltejs/kit"
import { VK_TOKEN_PREFIX, VK_COOKIE_NAME, VK_PROTECTED_KEY, VK_SERVICE_KEY } from '$env/static/private'

const client = await checkConnection()

export const handle = async ( { event, resolve } ) => {
    const { cookies, url } = event
    const { pathname, hostname } = url
    if(pathname === '/login' || pathname === '/auth' || hostname === 'localhost' || pathname.includes('publish')) return await resolve(event)
    const state = cookies.get(VK_COOKIE_NAME) || ''
    const key = `${VK_TOKEN_PREFIX}:${state}`
    if(!await client.exists(key)) throw redirect(302, '/login')
    const access_token = await client.hGet(key, 'access_token')
    if(!access_token) throw redirect(302, '/login')
    const { data } = await axios.get(`https://api.vk.com/method/secure.checkToken?token=${access_token}&client_secret=${VK_PROTECTED_KEY}&access_token=${VK_SERVICE_KEY}&v=5.131`)
    if(data.error || !data.response.success) throw redirect(302, '/login')
    return await resolve(event)
}
