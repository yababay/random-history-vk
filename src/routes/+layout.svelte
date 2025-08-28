<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
    import { BareLayout } from '@yababay67/sveltekit-components'

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<BareLayout>
	{@render children?.()}
</BareLayout>
