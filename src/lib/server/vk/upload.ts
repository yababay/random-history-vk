import fs from 'fs'
import axios from 'axios'
import { VK } from 'vk-io'
import { VK_API_GROUP_KEY, VK_GROUP_ID, VK_CHANNEL_ID } from '$env/static/private'
import { checkConnection } from '../db'

const client = await checkConnection()

const peer_id = 2000000000 + +VK_CHANNEL_ID

const vk = new VK({
    token: VK_API_GROUP_KEY
})

export const sendIntoChannel = async (message: string) => {
    return await vk.api.messages.send({
        peer_id: +VK_CHANNEL_ID * -1,
        message,
        random_id: Math.round(Math.random() * 1000000)
    })
}

/*const apiPrefix = 'https://api.vk.com/method'

export const pullApi = async (apiPostfix: string, body: {[key: string]: string} = {}, withKey = true) => {
    if(withKey) body = { ...body,  access_token: VK_API_GROUP_KEY, v: '5.131' }
    return await axios.post(`${apiPrefix}/${apiPostfix}`, body, { headers: { 'Content-Type': 'multipart/form-data' }})
}

export const downloadImage = async (url: string = 'http://bit.ly/2mTM3nY') => { //'https://historical-pictures.website.yandexcloud.net/media/173547344388_0.jpg') => {
    let [ _, fn ] = /.*\/([^\/]+)$/.exec(url) || []
    fn = `/tmp/${fn}`
    if(!/.*\.[a-z]{3,5}$/.test(fn)) fn += '.jpg'
    await axios({
        url,
        method: 'GET', // or POST, depending on your API
        responseType: 'stream', // Important: tells Axios to expect a Blob
      })
      .then(function (response) {
            const { data } = response
            return data.pipe(fs.createWriteStream(fn))
    })
    return fn
}

export const vkUploadForWall = async (fn: string) => {
    const { id } = await vk.upload.wallPhoto(
        {
            source: {
                value: fn
            }
        }
    )
    fs.unlinkSync(fn)
    return `photo-${VK_GROUP_ID}_${id}`
}
*/

/*
export const vkSend = async (message: string, id: number) => {
    return await vk.api.messages.send({
        message,
        attachment: `photo-${VK_GROUP_ID}_${id}`,
        random_id: Math.round(Math.random() * 100000),
        user_id: +VK_USER_ID
    })
}

export const vkPost = async (message: string, id: number = 0) => {
    const props = {
        message,
        random_id: Math.round(Math.random() * 100000),
        user_id: +VK_GROUP_ID * -1
    }
    //attachment: `photo-${VK_GROUP_ID}_${id}`,
    return await vk.api.wall.post(props)
}

import { spawn } from 'child_process';

export const vkUpload = (fn: string, url: string) => new Promise((yep, nop) => {
    const args = ['-F', `'photo=@${fn}'`, `'${url}'`]
    const ls = spawn('curl', args);
    console.log('curl', args.join(' '))

    const buff = new Array<string>()

    ls.stdout.on('data', (data) => {
        buff.push(`${data}`)
    });

    ls.stderr.on('data', (data) => {
        //console.error(`stderr: ${data}`);
        nop(data)
    });

    ls.on('close', (code) => {
        //console.log(`upload exited with code ${code}`);
        console.log('curl', args.join(' '))
        yep(buff.join(''))
    });
})*/
