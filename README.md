# Madhura Khandkar — Portfolio

React + Vite portfolio. Hosted on GitHub Pages. Contact form powered by EmailJS.

---

## Local Development

```bash
npm install
npm run dev
```
Open `http://localhost:5173`

---

## 1. Configure GitHub Pages base path

In `vite.config.js`, change `YOUR-REPO-NAME` to your actual GitHub repo name:

```js
base: '/portfolio/',   // if your repo is github.com/madhurakhandkar/portfolio
```

---

## 2. Set up EmailJS (contact form backend)

EmailJS lets your React app send emails **without a server** — perfect for GitHub Pages.

1. Create a free account at [emailjs.com](https://www.emailjs.com)
2. **Add an Email Service**: Settings → Email Services → Add Service (connect Gmail / Outlook)  
   Copy your **Service ID**
3. **Create an Email Template**: Email Templates → Create New Template  
   Use these variable names in the template body:
   ```
   From: {{name}} ({{email}})
   Message: {{message}}
   ```
   Copy your **Template ID**
4. **Get your Public Key**: Account → General → Public Key

5. Open `src/components/Contact.jsx` and replace the three constants at the top:

```js
const EJ_SERVICE  = 'service_abc123'    // ← your Service ID
const EJ_TEMPLATE = 'template_xyz789'   // ← your Template ID
const EJ_KEY      = 'abcDEFghiJKL'     // ← your Public Key
```

---

## 3. Deploy to GitHub Pages

```bash
# First time — add remote if needed
git remote add origin https://github.com/madhurakhandkar/YOUR-REPO-NAME.git

# Deploy (builds + pushes dist/ to gh-pages branch)
npm run deploy
```

Then in your GitHub repo:  
**Settings → Pages → Source → Deploy from branch → `gh-pages` → `/ (root)`**

Your site will be live at:  
`https://madhurakhandkar.github.io/YOUR-REPO-NAME/`

### Subsequent deploys
```bash
git add .
git commit -m "Update portfolio"
git push origin main
npm run deploy
```

---

## File Structure

```
portfolio/
├── index.html
├── vite.config.js
├── package.json
├── .gitignore
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Experience.jsx
        ├── Projects.jsx
        ├── Skills.jsx
        ├── Contact.jsx
        └── Footer.jsx
```
