// @ts-check

import assert from 'node:assert/strict';
import test from 'node:test';

import * as cheerio from 'cheerio';

import { optimizePageAssets } from './page-assets.mjs';

/** @param {string} content */
function page(content) {
	const $ = cheerio.load(`<!doctype html><html><head>
		<link id="mdbook-highlight-css" href="highlight-123.css" rel="stylesheet">
		<link id="mdbook-tomorrow-night-css" href="tomorrow-night-123.css" rel="stylesheet">
		<link id="mdbook-ayu-highlight-css" href="ayu-highlight-123.css" rel="stylesheet">
		<link href="../assets/fancybox/fancybox-123.css" rel="stylesheet">
		<script src="https://cdn.jsdelivr.net/npm/mathjax@4/tex-mml-chtml.js"></script>
	</head><body><div id="mdbook-content"><main>${content}</main></div>
		<script src="../clipboard-123.min.js"></script>
		<script src="../highlight-123.js"></script>
		<script src="../book-123.js"></script>
		<script src="../assets/fancybox/fancybox-123.umd.js"></script>
		<script src="../assets/search/fzf-123.umd.js"></script>
		<script src="../assets/js/fingerprintjs-123.js"></script>
	</body></html>`);
	optimizePageAssets($);
	return $;
}

test('ordinary pages omit unused resources and preserve search and analytics', () => {
	const $ = page(
		'<div data-doc-lang="zh-CN"><p>Example <code>inline</code></p></div>'
	);
	assert.equal($('script[src*="highlight-"]').length, 0);
	assert.equal($('script[src*="clipboard-"]').length, 0);
	assert.equal(
		$(
			'[id^="mdbook-"][id$="highlight-css"][href], #mdbook-tomorrow-night-css[href]'
		).length,
		0
	);
	assert.equal(
		$(
			'script[src*="fancybox"], link[href*="fancybox"], script[src*="mathjax"]'
		).length,
		0
	);
	assert.equal(
		$('script[src*="/search/"], script[src*="fingerprintjs"]').length,
		2
	);
	assert.match(
		$('script:not([src])').text(),
		/window\.hljs=.*window\.ClipboardJS/su
	);
});

test('plain code keeps copying without loading syntax highlighting', () => {
	const $ = page('<pre><code class="language-text">example</code></pre>');
	assert.equal($('script[src*="clipboard-"]').length, 1);
	assert.equal($('script[src*="highlight-"]').length, 0);
	assert.match($('script:not([src])').text(), /window\.hljs=/u);
	assert.match($('style').text(), /overflow-x:auto/u);
	assert.doesNotMatch($('script:not([src])').text(), /window\.ClipboardJS/u);
});

test('content in any language retains required resources', () => {
	const $ = page(
		'<div data-doc-lang="zh-CN">text</div><div data-doc-lang="ja"><pre><code class="language-csharp">class C {}</code></pre><a data-fancybox="gallery" href="x.png">image</a><p>$$x^2$$</p></div>'
	);
	assert.equal($('script[src*="highlight-"]').length, 1);
	assert.equal($('script[src*="clipboard-"]').length, 1);
	assert.equal($('#mdbook-highlight-css[href]').length, 1);
	assert.equal(
		$('script[src*="fancybox"], link[href*="fancybox"]').length,
		2
	);
	assert.equal($('script[src*="mathjax"]').length, 1);
	assert.equal($('script:not([src])').length, 0);
});

test('mdBook image controls retain Fancybox resources', () => {
	const $ = page(
		'<div data-doc-lang="en"><p><label class="checkbox-label"><input class="checkbox-img" type="checkbox"><img src="x.png"><span class="img-wrapper"><img src="x.png"></span></label></p></div>'
	);
	assert.equal(
		$('script[src*="fancybox"], link[href*="fancybox"]').length,
		2
	);
});
