# Website Tracking CI/CD Project

This project demonstrates a simple CI/CD pipeline using GitHub Actions.

## Project Structure
- `index.html`: The main website landing page.
- `tracking.js`: A mock tracking script.
- `test.js`: A simple Node.js script that verifies the site structure.
- `.github/workflows/ci-cd.yml`: The CI/CD configuration.

## How to Run locally
1.  Open `index.html` in your browser to see the site.
2.  Run `node test.js` to run the tests locally (requires Node.js).

## Setup instructions for GitHub
1.  Create a new repository on GitHub.
2.  Push this code to the repository:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin <YOUR_REPO_URL>
    git push -u origin main
    ```
3.  **Important**: Go to your repository **Settings** -> **Pages**.
4.  Under **Build and deployment**, select **Source** as **GitHub Actions**.
5.  The pipeline will automatically run on push, test the code, and deploy to GitHub Pages.
