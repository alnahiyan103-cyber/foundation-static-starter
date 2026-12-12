# Foundation website starter

An accessible, responsive static website starter inspired by the **general section structure** of the reference site: introduction, vision/mission, programs, a story, gallery, and contact. It does not reuse the reference site's name, logo, photos, or copy. The text is intentionally generic and includes placeholders; replace it with verified information for your organization before publishing.

## Preview locally

No build tools or Node.js are required. Open `public/index.html` in a browser, or use a local web server if available.

## Edit before publishing

Start with `public/index.html`:

- Replace `Your Foundation` in the title, header, and footer.
- Replace the placeholder introduction, vision, mission, program descriptions, story, email, phone, and location.
- Remove any sections that do not fit your organization.
- Replace the original illustrations in `public/assets/` with photos you own or have permission to publish. Update each `alt` description to accurately describe its image; get permission before posting identifiable people.
- Update the page description in the `<meta name="description">` tag.

The supplied illustrations are original starter artwork, not photographs from the reference site. Styles are in `public/styles.css`; the small mobile menu and footer year are in `public/script.js`.

## Create a GitHub repository from Windows CMD

1. Download this project ZIP and extract it to a folder, for example `C:\Users\Bangladesh\foundation-static-starter`.
2. On GitHub, create a new empty repository (do not add a README or `.gitignore`; this project already has them). Copy its HTTPS URL, such as `https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git`.
3. Open **Command Prompt** in the extracted project folder and run these commands one at a time:

```cmd
cd /d C:\Users\Bangladesh\foundation-static-starter
git init
git add .
git commit -m "Create foundation website starter"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the example GitHub URL with your own repository URL. If Git asks who made the commit, set your identity once (use your real name and the email associated with GitHub):

```cmd
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Then repeat `git add .`, `git commit -m "Create foundation website starter"`, and `git push -u origin main`. Git for Windows must be installed. GitHub may open a browser window for sign-in; never paste a password or token into this README.

## Deploy from GitHub to Cloudflare Pages

1. Sign in to Cloudflare and open **Workers & Pages**.
2. Choose **Create application** and select **Pages** / **Import an existing Git repository**. Connect GitHub and select your new repository.
3. Use these settings for this plain static starter:
   - Production branch: `main`
   - Framework preset: `None` (or `None / Other`)
   - Build command: `exit 0` (no site-generation step is needed)
   - Build output directory: `public`
4. Select **Save and Deploy**. Cloudflare will build and publish the site at a `*.pages.dev` address. You do not need to buy a domain to test it.

After changing the site, push an update from CMD:

```cmd
git add .
git commit -m "Update website content"
git push
```

Cloudflare Pages will deploy the updated files automatically. A custom domain is optional and can be connected later.
