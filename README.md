# Aviz Networks — Vendor Lock-In Assessment

Interactive 5-question assessment that scores enterprise network teams on vendor concentration risk.

---

## Deploy to Vercel in 5 minutes (no coding required)

### Step 1: Create a GitHub account (if you don't have one)
Go to github.com and sign up. It's free.

### Step 2: Upload this project to GitHub
1. Go to github.com/new
2. Name the repo `aviz-lockin-quiz`
3. Click **Create repository**
4. Click **uploading an existing file**
5. Drag the entire contents of this folder into the upload area
6. Click **Commit changes**

### Step 3: Deploy to Vercel
1. Go to vercel.com and sign up with your GitHub account
2. Click **Add New Project**
3. Select your `aviz-lockin-quiz` repository
4. Leave all settings as default — Vercel auto-detects React
5. Click **Deploy**
6. In ~60 seconds you'll get a live URL like `aviz-lockin-quiz.vercel.app`

### Step 4: Add a custom domain (optional but recommended)
1. In your Vercel project, go to **Settings → Domains**
2. Add `quiz.aviznetworks.com` or similar
3. Your IT team adds a DNS CNAME record pointing to Vercel
4. Done — you now have `quiz.aviznetworks.com`

---

## Share on LinkedIn

Recommended post copy:

> Most enterprise networks run on one vendor's NOS.
> That's efficient — until the roadmap diverges, the price goes up, or the acquisition closes.
> 
> We built a 5-question assessment to measure vendor lock-in exposure honestly.
> Most teams score a D or below.
> 
> What's yours? [link]
> 
> #OpenNetworking #SONiC #NetworkStrategy #EnterpriseIT

---

## Make changes to the quiz

All questions, answers, and result copy live in `src/App.jsx` at the top of the file.
The `QUESTIONS` array controls the quiz. The `RESULTS` array controls the outcome pages.
Edit them in any text editor (Notepad, TextEdit, VS Code) and re-upload to GitHub.
Vercel will automatically redeploy within 30 seconds.

---

Built with React. Deployed via Vercel. No backend required.
