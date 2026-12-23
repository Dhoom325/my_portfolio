# Dhoom Kumar: developer portfolio (Angular 22)

    npm install
    npm start        # http://localhost:4200
    npm run build    # output: dist/portfolio/browser

## Where things are
| Change | File |
|---|---|
| Projects, skills, certificates, links | src/app/data/portfolio.data.ts |
| Home page text and layout | src/app/components/home.ts, home.html |
| Header, About, Experience, Education, Contact | src/app/app.html |
| Contact form | src/app/components/contact-form.ts |
| Fly-through animation | src/app/components/flight.ts |
| Colours, fonts, sizes | src/styles.css |
| Images and certificate pictures | public/img |
| Resume | public/Dhoom_Kumar_Resume.pdf (replace the file, keep the name) |

## Deploy on Netlify
Connect the repository (netlify.toml is included), or drag dist/portfolio/browser onto Netlify.
Contact form: enable form detection under Forms, redeploy, add an email notification, send a test.
