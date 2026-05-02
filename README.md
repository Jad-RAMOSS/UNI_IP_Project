# Internetprogramming Project

This is a vanilla JavaScript project simulating an institutional procurement system.

## Deployment to Vercel

1. **Push to GitHub:**
   - Create a new repository on GitHub.
   - Run the following in your terminal:
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
     git push -u origin main
     ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com).
   - Click **"Add New..."** -> **"Project"**.
   - Import your GitHub repository.
   - Vercel will automatically detect it's a static site. Click **"Deploy"**.

3. **Automatic Updates:**
   - Every time you `git push`, Vercel will automatically redeploy the latest version.
