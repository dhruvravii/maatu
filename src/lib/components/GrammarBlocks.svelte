<script lang="ts">
	import { getPack } from '#lib/core/context.ts';
	import { settings } from '#lib/core/settings.svelte.ts';
	import type { GrammarBlock } from '#lib/core/types.ts';
	import PhraseView from './PhraseView.svelte';
	import RichText from './RichText.svelte';

	let { blocks }: { blocks: GrammarBlock[] } = $props();
	const pack = getPack();
	const fmt = (s: string) => pack.script.formatRoman(s, settings.romanStyle);
</script>

<div class="blocks">
	{#each blocks as b, i (i)}
		{#if b.type === 'h'}
			<h3>{b.text}</h3>
		{:else if b.type === 'p'}
			<p><RichText text={b.text} /></p>
		{:else if b.type === 'tip'}
			<aside class="tip"><RichText text={b.text} /></aside>
		{:else if b.type === 'list'}
			<ul>
				{#each b.items as item, j (j)}<li><RichText text={item} /></li>{/each}
			</ul>
		{:else if b.type === 'examples'}
			<div class="examples">
				{#each b.items as item, j (j)}<div class="ex"><PhraseView phrase={item} /></div>{/each}
			</div>
		{:else if b.type === 'table'}
			<div class="table-wrap">
				<table>
					{#if b.caption}<caption>{b.caption}</caption>{/if}
					{#if b.head.some(Boolean)}
						<thead><tr>{#each b.head as hcell, j (j)}<th>{hcell}</th>{/each}</tr></thead>
					{/if}
					<tbody>
						{#each b.rows as row, r (r)}
							<tr>
								{#each row as cell, c (c)}
									<td class:roman={b.romanCols?.includes(c)}>
										{#if b.romanCols?.includes(c)}{fmt(cell)}{#if settings.showScript && /^[a-zA-Z ?!.,]+$/.test(cell)}<div class="kn tiny muted">{pack.script.toNative(cell)}</div>{/if}{:else}<RichText
												text={cell}
											/>{/if}
									</td>
								{/each}
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{/if}
	{/each}
</div>

<style>
	.blocks h3 {
		margin-top: 1.25rem;
	}
	.blocks h3:first-child {
		margin-top: 0;
	}
	.tip {
		background: var(--gold-soft);
		border-left: 4px solid var(--gold);
		padding: 10px 12px;
		border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
		margin: 0 0 0.75rem;
		font-size: 0.95rem;
	}
	ul {
		padding-left: 1.2rem;
		margin: 0 0 0.75rem;
	}
	li {
		margin-bottom: 4px;
	}
	.examples {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin: 0 0 0.9rem;
		padding: 12px;
		background: var(--surface-2);
		border-radius: var(--radius-sm);
	}
	.table-wrap {
		overflow-x: auto;
		margin: 0 0 0.9rem;
		-webkit-overflow-scrolling: touch;
	}
	table {
		border-collapse: collapse;
		font-size: 0.9rem;
		min-width: 100%;
	}
	caption {
		text-align: left;
		font-size: 0.8rem;
		color: var(--ink-3);
		padding-bottom: 4px;
	}
	th,
	td {
		text-align: left;
		padding: 6px 10px;
		border-bottom: 1px solid var(--line);
		vertical-align: top;
	}
	th {
		font-size: 0.75rem;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: var(--ink-3);
	}
	td.roman {
		font-weight: 600;
		white-space: nowrap;
	}
</style>
