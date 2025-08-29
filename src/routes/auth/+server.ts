import axios from 'axios'
import { PUBLIC_VK_APPLICATION_ID, PUBLIC_VK_REDIRECT } from "$env/static/public"
import { VK_TOKEN_PREFIX, VK_COOKIE_NAME } from '$env/static/private'
import { checkConnection } from '$lib/server/db/redis'
import { redirect } from '@sveltejs/kit'

const client = await checkConnection()

const grant_type = 'authorization_code'
const client_id = PUBLIC_VK_APPLICATION_ID
const redirect_uri = PUBLIC_VK_REDIRECT
const baseUrl = 'https://id.vk.com/oauth2/auth';

export const GET = async ({ url, cookies }) => {
    const device_id = url.searchParams.get('device_id') || ''
    const code = url.searchParams.get('code') || ''
    const _state = url.searchParams.get('state') || ''
    const code_verifier = cookies.get('code_verifier') || ''
    const searchParams = new URLSearchParams()
    searchParams.append('grant_type', grant_type)
    searchParams.append('code', code)
    searchParams.append('code_verifier', code_verifier)
    searchParams.append('client_id', client_id)
    searchParams.append('device_id', device_id)
    searchParams.append('state', _state)
    searchParams.append('redirect_uri', redirect_uri)
    const body = searchParams.toString()
    const { data } = await axios.post(baseUrl, body, {headers: {'Content-Type': 'application/x-www-form-urlencoded'}})
    const { access_token, refresh_token, id_token, expires_in, user_id, state } = data
    if(typeof access_token !== 'string') throw 'bad access token'
    if(typeof refresh_token !== 'string') throw 'bad refresh_token'
    if(typeof id_token !== 'string') throw 'bad id_token'
    if(typeof state !== 'string') throw 'bad state'
    if(typeof expires_in !== 'number') throw 'bad expires_in'
    if(typeof user_id !== 'number') throw 'bad user_id'
    const key = `${VK_TOKEN_PREFIX}:${state}`
    for(const _key of Reflect.ownKeys(data)){
        if(typeof _key === 'string')  await client.hSet(key, _key, data[_key])
    }
    await client.hSet(key, 'ts', new Date().toISOString())
    const maxAge = expires_in - 10
    await client.expire(key, maxAge)
    cookies.set(VK_COOKIE_NAME, state, { path: '/', maxAge })
    throw redirect(302, '/')
}
