<script>
	const { data } = $props();
	const blogs = data.data;

	import Blog from '$lib/components/HomePage/Blog.svelte';
</script>

<main class="main">
	<div class="main__container">
		<h1>Последние записи в блоге</h1>

		<div class="main__wrapper">
			{#each blogs as blog, index}
				<Blog {blog} />
			{/each}
		</div>
	</div>
</main>

<style lang="scss">
	.main {
		background-color: var(--color-bg-primary);
		padding: 4rem 0;
		min-height: 100vh;

		&__container {
			padding: 0 2rem;

			h1 {
				color: var(--color-text-heading);
				font-size: 2.5rem;
				margin-bottom: 3rem;
				font-weight: 800;
				text-align: left;
			}
		}
		&__wrapper {
			// Сетка карточек
			display: grid;
			grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
			gap: rem(20);
		}
	}
</style>
