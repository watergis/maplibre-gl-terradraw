import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'maplibre-gl-terradraw',
		compatibilityDate: '2026-05-30',
		compatibilityFlags: ['nodejs_compat'],
		env: {
			ASSETS: bindings.assets()
		},
		assets: {
			// The typedoc API docs under /docs are plain static HTML. They must be served by the
			// asset layer directly: it rewrites `foo.html` to the extensionless `/foo`, which the
			// SvelteKit worker does not recognise as an asset and would answer with a 404.
			runWorkerFirst: ['/*', '!/docs', '!/docs/*']
		},
		workersDev: true,
		previewUrls: true,
		observability: {
			enabled: true
		}
	}
});
