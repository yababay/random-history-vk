<script lang="ts">
    import * as VKID from '@vkid/sdk' 
    import { onMount } from 'svelte'
    import { PUBLIC_VK_APPLICATION_ID, PUBLIC_VK_REDIRECT } from '$env/static/public'
    import type { PKSE } from '@vkid/sdk/dist-sdk/types/core/config/types';
    import type { ChallengeAndVerifier } from '$lib/types';
    
    export let data: ChallengeAndVerifier

    const { state, codeChallenge, codeVerifier } = data
    
    onMount(async () => {

        const d = new Date
        const m = d.getMinutes()
        d.setMinutes(m + 100)
        
        document.cookie = `code_verifier=${codeVerifier}; expires=${d.toUTCString()}; path=/`

        const props: Pick<VKID.ConfigData, "app" | "redirectUrl"> & (PKSE & Partial<VKID.ConfigData>) = {
            app: +PUBLIC_VK_APPLICATION_ID,
            codeChallenge,
            state,
            scope: 'groups',
            redirectUrl: PUBLIC_VK_REDIRECT
        }
        VKID.Config.init(props)
        /*VKID.Config.init({
            app: +PUBLIC_VK_APPLICATION_ID,
            redirectUrl: PUBLIC_VK_REDIRECT,
            responseMode: VKID.ConfigResponseMode.Callback,
            source: VKID.ConfigSource.LOWCODE,
            scope: 'groups', // Заполните нужными доступами по необходимости
      });*/

        const container = document.getElementById('VkIdSdkOneTap');

        if (container) {
            const oneTap = new VKID.OneTap();

            oneTap.render({ container })
                .on(VKID.WidgetEvents.ERROR, console.log) // handleError — какой-либо обработчик ошибки.
                .on(VKID.OneTapInternalEvents.LOGIN_SUCCESS, function (payload: any) {
                    const code = payload.code;
                    const deviceId = payload.device_id;

                    VKID.Auth.exchangeCode(code, deviceId)
                    .then(vkidOnSuccess)
                    .catch(vkidOnError);
                });

            function vkidOnSuccess(body: any) {
                /*const { state } = body
                if(!state) throw 'bad state'
                fetch(`/api/tokens/${state}`, {
                    method: 'POST', // or 'PUT', 'PATCH'
                    headers: {
                        'Content-Type': 'application/json'
                    },
                        body: JSON.stringify(body)
                    })
                    .then(response => {

                        // Handle the response, e.g., check response.ok and parse JSON
                        if (!response.ok) throw new Error(`HTTP during saving tokens! status: ${response.status}`);
                        console.log(response.body)
                        return response.json(); // Parse the JSON response from the server
                    })
                    .then(data => {
                        console.log('Success:', data);
                        window.location.pathname = '/'
                    })
                    .catch(error => {
                        console.error('Error during saving tokens:', error);
                    });*/
                console.log('success', data)
            }
            
            function vkidOnError(error: any) {
                console.log('error', error)
            }            
        }
    })

</script>

<div id="VkIdSdkOneTap"></div>

<style lang="scss">
    #VkIdSdkOneTap {
        min-width: 300px;        
        max-width: 90%;  
        margin: 0;
        padding: 0;      
    }
</style>
