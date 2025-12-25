<script>
	let isAuth = $state(true);
</script>

<header class="header">
	<div class="header__container">
		<a href="/" class="header__logo">BlogDEV</a>

		<nav class="header__menu">
			<a href="/blog" class="header__link">Блог</a>
			<a href="/projects" class="header__link">Проекты</a>
			<a href="/about" class="header__link">О нас</a>
		</nav>

		<div class="header__auth">
			{#if !isAuth}
				<a href="/login" class="header__link">Войти</a>
			{:else}
				<a href="/profile" class="header__link">Профиль</a>
				<a href="/logout" class="header__link">Выйти</a>
			{/if}
		</div>
	</div>
</header>

<style lang="scss">
	.header {
		background-color: var(--color-bg-secondary);
		border-bottom: 1px solid var(--color-surface-muted);
		padding: 1.25rem 0;
		width: 100%;

		&__container {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 0 2rem;
		}

		&__logo {
			font-size: 1.5rem;
			font-weight: 800;
			color: var(--color-text-heading);
			text-decoration: none;
			letter-spacing: -0.02em;
			transition: transform 0.2s ease;

			&:hover {
				color: var(--color-text-inverse);
				transform: scale(1.02);
			}
		}

		&__menu {
			display: flex;
			gap: 2.5rem;
		}

		&__auth {
			display: flex;
			gap: 1.5rem;
			align-items: center;
			padding-left: 2rem;
			border-left: 1px solid var(--color-surface-muted);
		}

		&__link {
			text-decoration: none;
			font-weight: 500;
			font-size: 0.95rem;
			color: var(--color-text-primary);
			transition: color 0.2s ease-in-out;
			position: relative;

			&:hover {
				color: var(--color-accent-secondary);
			}

			// Линия при наведении
			&::after {
				content: '';
				position: absolute;
				bottom: -4px;
				left: 0;
				width: 0;
				height: 2px;
				background-color: var(--color-accent-primary);
				transition: width 0.3s ease;
			}

			&:hover::after {
				width: 100%;
			}

			// Выделение последней ссылки в блоке авторизации (например, "Выйти" или "Войти")
			.header__auth & {
				&:last-child {
					color: var(--color-text-strong);
					font-weight: 700;
				}
			}
		}
	}
</style>
