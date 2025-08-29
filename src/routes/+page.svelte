
<script lang="ts">

    import Editor from '$lib/components/editor/index.svelte'
    import { type MessageAttributes } from '$lib/types'

    export let data: MessageAttributes

</script>

<Editor data={{collection: 'drafts', record: data}} />
