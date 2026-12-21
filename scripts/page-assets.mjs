// @ts-check

/**
 * @param {import('cheerio').CheerioAPI} $
 */
export function optimizePageAssets($) {
	const content = $('#mdbook-content main');
	const hasHighlight = content
		.find('code[class*="language-"]')
		.toArray()
		.some((element) => {
			const classes = ($(element).attr('class') ?? '').split(/\s+/u);
			return (
				classes.some(
					(name) =>
						name.startsWith('language-') &&
						![
							'language-text',
							'language-plaintext',
							'language-plain',
						].includes(name)
				) && !classes.includes('nohighlight')
			);
		});
	const hasCodeBlocks = content.find('pre code').length > 0;
	const hasImages =
		content.find(
			'label.checkbox-label > input.checkbox-img + img, [data-fancybox]'
		).length > 0;
	const text = content.text();
	const hasMath = /\$\$|\\[([]/u.test(text);

	/** @param {RegExp} pattern */
	const removeScripts = (pattern) => {
		$('script[src]').each((_, element) => {
			const src = $(element).attr('src') ?? '';
			if (pattern.test(src.split('/').pop() ?? '')) $(element).remove();
		});
	};

	let fallback = '';
	if (!hasHighlight) {
		removeScripts(/^highlight(?:-[^.]+)?\.js$/u);
		$(
			'#mdbook-highlight-css, #mdbook-tomorrow-night-css, #mdbook-ayu-highlight-css'
		).removeAttr('href');
		$('head').append(`<style>
html{--doc-code-bg:#f6f7f6;--doc-code-fg:#000}
html.ayu{--doc-code-bg:#191f26;--doc-code-fg:#e6e1cf}
html.coal,html.navy{--doc-code-bg:#1d1f21;--doc-code-fg:#c5c8c6}
.hljs{display:block;overflow-x:auto;background:var(--doc-code-bg);color:var(--doc-code-fg)}
</style>`);
		fallback += 'window.hljs={configure(){},highlightBlock(){}};';
	}
	if (!hasCodeBlocks) {
		removeScripts(/^clipboard(?:-[^.]+)?\.min\.js$/u);
		fallback += 'window.ClipboardJS=class{on(){}};';
	}
	if (fallback) {
		$('script[src]')
			.filter((_, element) =>
				/^book(?:-[^.]+)?\.js$/u.test(
					($(element).attr('src') ?? '').split('/').pop() ?? ''
				)
			)
			.first()
			.before(`<script>${fallback}</script>`);
	}
	if (!hasImages) {
		$('script[src*="/fancybox/"]').remove();
		$('link[href*="/fancybox/"]').remove();
	}
	if (!hasMath) $('script[src*="mathjax"]').remove();
}
