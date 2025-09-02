
<script lang="ts">

    import Editor from '$lib/components/editor/index.svelte'
    import { type Collection, type MessageAttributes } from '$lib/types'
    import { PUBLIC_POSTGRES_COLLECTION } from '$env/static/public'

    export let data: MessageAttributes

</script>

<Editor data={{collection: PUBLIC_POSTGRES_COLLECTION as Collection, record: data}} />
