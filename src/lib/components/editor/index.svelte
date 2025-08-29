<script lang="ts">

    import { emptyMedia } from '$lib/types'
    import type { Collection } from '$lib/types'
    import type { CreateAttributes, MessageAttributes } from '$lib/types'
    import Picture from '$lib/components/editor/picture/index.svelte'

    export let data: { collection: Collection, record?: CreateAttributes }

    const { record } = data
    const media = record as MessageAttributes || emptyMedia

</script>

<Picture values={media} />
