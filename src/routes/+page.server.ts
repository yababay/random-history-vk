import { getOldestDraft, updateMessages, checkConnection, skipRecord, getQueueKey } from "$lib/server/db"
import { emptyMedia, type Collection } from "$lib/types"
import { PUBLIC_POSTGRES_COLLECTION } from '$env/static/public'

export const csr = true

const client = await checkConnection()

export const load = async ({ url }) => {
    const { hostname } = url
    if( hostname === 'localhost' ) return emptyMedia
    return await getOldestDraft()
}

export const actions = {

    skip: async ({ request }) => {
        const data = await request.formData()
        let id: string | undefined | number = data.get('id')?.toString()
        if(typeof id !== 'string') throw 'bad id for skiping'
        await skipRecord(+id)
        return await getOldestDraft()
    },

    save: async ({ request, url }) => {
        const data = await request.formData()
        try {
            const link = data.get('link')?.toString().trim()
            const collection = (data.get('collection')?.toString().trim() || PUBLIC_POSTGRES_COLLECTION) as Collection
            const message = data.get('message')?.toString().trim()
            const vk = !!data.get('vk')
            const tags: string[] = (data.get('tags')?.toString().trim().split(' ') || new Array<string>()).filter(el => !!el.trim())
            let id: string | undefined | number = data.get('id')?.toString()
            console.log('props', vk, link, message, collection, tags, id)
            if(typeof id === 'string') id = +id
            if(typeof id !== 'number' || isNaN(id)) throw 'bad id in request' 
            if(!link) throw 'bad link in request'
            if(!message) throw 'bad message in request'
            if(!collection) throw 'bad collection in request'
            if(!(tags && Array.isArray(tags))) throw 'bad tags in request'
            const { hostname } = url
            if( hostname === 'localhost' ) return emptyMedia
            await updateMessages(id, message, collection, tags)
            console.log('record with id', id, 'is updated')
            if(vk) await client.lPush( getQueueKey(), id + '')
        }
        catch(err){ console.log(err) }
        return await getOldestDraft()
    }
}
