# GitHub Push Instructions

## Error: Permission Denied (403)

This means you need to authenticate with GitHub. Follow these steps:

### Option 1: Using GitHub Personal Access Token (Recommended)

1. **Create a Personal Access Token:**
   - Go to https://github.com/settings/tokens
   - Click "Generate new token" → "Generate new token (classic)"
   - Select scopes: `repo` (all)
   - Click "Generate token"
   - Copy the token (you won't see it again!)

2. **Push with Token Authentication:**
   ```bash
   cd C:\tmp\student-gallery
   git push -u origin main
   ```
   - When prompted for password, paste your Personal Access Token

### Option 2: Using GitHub CLI

1. **Install GitHub CLI:**
   - Download from https://cli.github.com/

2. **Authenticate:**
   ```bash
   gh auth login
   ```
   - Select "GitHub.com"
   - Select "HTTPS"
   - Authenticate with your browser

3. **Push:**
   ```bash
   cd C:\tmp\student-gallery
   git push -u origin main
   ```

### Option 3: Using SSH Keys (Advanced)

1. **Generate SSH key:**
   ```bash
   ssh-keygen -t ed25519 -C "your-email@example.com"
   ```

2. **Add to GitHub:**
   - Go to https://github.com/settings/keys
   - Add your public key

3. **Update remote:**
   ```bash
   cd C:\tmp\student-gallery
   git remote remove origin
   git remote add origin git@github.com:UPENDRA-2400030679/endsem.git
   git push -u origin main
   ```

---

## Quick Start (Option 1 - Easiest)

1. Go to: https://github.com/settings/tokens/new
2. Create token with `repo` scope
3. Copy the token
4. Run: `cd C:\tmp\student-gallery && git push -u origin main`
5. Username: `UPENDRA-2400030679`
6. Password: `<paste your token>`

Then your code will be on GitHub! 🚀
