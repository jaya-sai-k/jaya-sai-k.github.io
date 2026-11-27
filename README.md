# Jaya Sai Kotamsetti — Portfolio

Static HTML/CSS/JavaScript portfolio. No package manager, build step, or backend is required.

## Deploy
Create a public GitHub repository named `YOUR_USERNAME.github.io`. Upload the contents of this ZIP to the repository root, including `index.html` and `.nojekyll`. Under Settings → Pages, choose Deploy from a branch, `main`, `/ (root)`.

## Customize
- `roleTitles` in index.html controls the typewriter headline; a pause button and reduced-motion support are included.
- Skills, experience, case studies and contact details are rendered as HTML.
- LinkedIn and email links are taken from the majority of supplied resumes. Confirm them before publishing.
- A public GitHub profile link and a downloadable resume have not been added because no approved public URL or resume variant was selected.
- Contact includes direct email and a Formspree-ready message form. Complete the setup below before using the form.
- Architecture is an illustrative reference, not client infrastructure. No actual client source code, private documents or resume archive is included.
- Resume versions disagree on cloud assignments, job titles and contact details. Career dates and role labels follow the base Agentic AI resume; clouds are grouped at capability level rather than assigned to each client.

## Enable the message form
1. Register at https://formspree.io/ and verify your email address.
2. Create a form named Portfolio Contact and set the target/notification email to your intended Gmail address.
3. Copy the public form endpoint in the Integration section.
4. In `index.html`, replace `https://formspree.io/f/YOUR_FORM_ID` in the form action with your actual endpoint. Commit the change. No private API key or password belongs in the repository.
5. Open your live website, submit a test inquiry, confirm success and check your Formspree submissions and Gmail inbox (including Spam). The form is disabled until configured; direct email remains available.
6. Check the GitHub Pages deployment in the Actions tab after each commit.

The form handles validation, sending, success and failure states. Formspree setup and live email delivery require your account and have not been verified.
