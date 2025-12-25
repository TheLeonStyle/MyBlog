<script>
	const { blog } = $props();

	console.log(blog);
</script>

<article class="blog">
	<img src={blog.image} alt="" class="blog__image" />
	<div class="blog__content">
		<p class="blog__date">{blog.date}</p>
		<h2 class="blog__title">
			<a href={blog.slug} class="blog__link">{blog.title}</a>
		</h2>
		<p class="blog__text">{blog.excerpt}</p>
		<ul class="blog__tags">
			{#each blog.tags as tag}
				<li class="blog__tag"><a href="/">{tag}</a></li>
			{/each}
		</ul>
	</div>
</article>

<style lang="scss">
	.blog {
		background-color: var(--color-bg-secondary);
		border-radius: 12px;
		overflow: hidden;
		display: flex;
		flex-direction: column;
		transition: box-shadow 0.3s ease;
		border: 1px solid var(--color-surface-muted);

		&:hover {
			box-shadow: 0 12px 24px rgba(111, 69, 24, 0.1);
			border-color: var(--color-accent-primary);
		}

		&__image {
			width: 100%;
			height: 220px;
			object-fit: cover;
			filter: sepia(20%); // Придаем фото теплый оттенок под палитру
		}

		&__content {
			display: flex;
			flex-direction: column;
			height: 100%;

			padding: 1.5rem;
			display: flex;
			flex-direction: column;
			gap: 0.75rem;
		}

		&__date {
			color: var(--color-text-muted);
			font-size: 0.85rem;
			font-weight: 600;
			text-transform: uppercase;
			letter-spacing: 0.05em;
		}

		&__title {
			color: var(--color-text-heading);
			font-size: 1.4rem;
			font-weight: 700;
			line-height: 1.3;
			transition: color 0.3s ease 0s;

			&:hover {
				color: var(--color-accent-primary);
			}
		}

		&__text {
			flex: 1;
			color: var(--color-text-primary);
			font-size: 1rem;
			line-height: 1.6;
			margin: 0;
			// Ограничение текста до 3 строк
			display: -webkit-box;
			-webkit-line-clamp: 3;
			-webkit-box-orient: vertical;
			overflow: hidden;
		}

		&__tags {
			list-style: none;
			padding: 0;
			margin-top: auto; // Прижимает теги к низу
			display: flex;
			flex-wrap: wrap;
			gap: 0.5rem;
			padding-top: 1rem;
		}

		&__tag {
			a {
				display: inline-block;
				padding: 0.25rem 0.75rem;
				background-color: var(--color-surface-muted);
				color: var(--color-text-strong);
				text-decoration: none;
				font-size: 0.8rem;
				font-weight: 600;
				border-radius: 100px;
				transition: all 0.2s ease;

				&:hover {
					background-color: var(--color-accent-primary);
					color: var(--color-bg-primary);
				}
			}
		}
	}
</style>
