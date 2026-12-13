<script lang="ts">
	import { resolve } from '$app/paths';
	import { languages } from '#lib/languages/index.ts';
</script>

<div class="page stack">
	<header class="hero">
		<h1>Maatu <span class="kn">ಮಾತು</span></h1>
		<p class="muted">“Maatu” means speech. Learn to <em>speak</em> a language — grammar you can use, not phrase lists.</p>
	</header>
	{#each languages as l (l.code)}
		<a class="card lang" href={resolve('/[lang]', { lang: l.code })}>
			<div class="native kn">{l.nativeName}</div>
			<div>
				<h2>{l.name}</h2>
				<p class="muted small">{l.tagline}</p>
				<p class="tiny muted">{l.units.length} units · {l.units.reduce((a, u) => a + u.lessons.length, 0)} lessons · {l.drills.length} drill types</p>
			</div>
		</a>
	{/each}
	<p class="tiny muted">More languages can be added as language packs — see README.</p>
</div>

<style>
	.hero {
		padding: 24px 0 8px;
	}
	.hero h1 {
		font-size: 2rem;
	}
	.lang {
		display: flex;
		gap: 16px;
		align-items: center;
		text-decoration: none;
		color: inherit;
	}
	.native {
		font-size: 2rem;
		flex: none;
		width: 96px;
		text-align: center;
		color: var(--accent);
	}
	.lang p {
		margin: 0 0 4px;
	}
</style>
