<script>
	import Header from '$lib/components/Header.svelte';
	let { children } = $props();
	import '$lib/scss/styles.scss';
</script>

<Header />
{@render children()}
