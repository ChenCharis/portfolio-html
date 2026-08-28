# Portfolio on Cloudflare Pages

This is a dependency-free static site. Deploy it with Cloudflare Pages using `D:\portfolio-html` as the project directory.

## Dashboard deployment

1. Create a Pages project and choose **Direct Upload**.
2. Upload this folder (including `assets/` and `_headers`).
3. Leave the build command empty and set the output directory to the project root.

## Wrangler deployment

```powershell
npx wrangler pages deploy . --project-name your-project-name
```

The `_headers` file adds long-lived caching for exported images and baseline security headers.
