# Local Theme Images

Blogger-hosted theme images are downloaded into this directory by `scripts/vendor-blogger-images.mjs` during the static-theme GitHub Actions workflow.

The script rewrites published HTML and CSS references to use these same-origin assets. It validates each download and fails the workflow if an image source is unavailable, invalid, or still referenced remotely.
