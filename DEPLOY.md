# Deploying to GitHub Pages

## Setup Instructions

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Setup for GitHub Pages"
   git push origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click on **Settings** tab
   - Scroll down to **Pages** in the left sidebar
   - Under **Source**, select **GitHub Actions**
   - The workflow will automatically build and deploy your site when you push to `main`

3. **Access your site**
   - After the workflow completes, your site will be available at:
     `https://YOUR_USERNAME.github.io/readingapp/`
   - It may take a few minutes for the first deployment to complete

## Manual Deployment (Alternative)

If you prefer to deploy manually:

1. Build the project:
   ```bash
   npm run build
   ```

2. Push the `dist` folder contents to the `gh-pages` branch, or use a tool like `gh-pages`:
   ```bash
   npm install --save-dev gh-pages
   ```

   Add to `package.json` scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```

   Then run:
   ```bash
   npm run deploy
   ```

## Important Notes

- The site is configured to work at `/readingapp/` path. If your repository name is different, update `VITE_BASE` in `.github/workflows/deploy.yml`
- If deploying to `username.github.io` repository (root domain), change the base in `vite.config.js` to `/` instead of `/readingapp/`

