# Living Universe — Direct Android APK Download from GitHub

Is project me **Capacitor 9** aur **GitHub Actions** pehle se configure kar diye gaye hain. Aapko apne computer par Android Studio install karne ki zaroorat nahi hai.

## Step 1: GitHub par Push karein
AI Studio chat me **Open GitHub** button (ya top toolbar ka GitHub icon) dabakar is app ko apni GitHub repository me push karein.

## Step 2: APK Automatically Build Hoga
Push hote hi GitHub Actions ka **`Build Android APK`** workflow automatically start ho jayega (~4–6 minutes).
- Check karne ke liye repo me **Actions → Build Android APK** tab kholein.
- Manual run karne ke liye **Actions → Build Android APK → Run workflow** click karein.

## Step 3: Direct `.apk` Download & Install karein
Build complete hone ke baad APK do jagah se direct download kar sakte hain:

1. **Direct 1-Tap Release Link (Recommended)**  
   Repo ke **Releases** section me **`LivingUniverse.apk`** par tap karein — ya is permanent URL ko phone browser me kholein:
   ```text
   https://github.com/<AAPKA_USERNAME>/<REPO_NAME>/releases/latest/download/LivingUniverse.apk
   ```

2. **Actions Artifact**  
   **Actions → Latest Build → Artifacts → `LivingUniverse-APK-...`** download karke unzip karein.

Phone par install karte waqt agar permission mange to **"Install unknown apps"** allow karein.

## Optional: Signed Play Store Release APK
Default workflow bina kisi secret ke **direct-install debug-signed APK** banata hai.  
Agar aap apna Play Store signed release APK chahte hain, to GitHub **Settings → Secrets and variables → Actions** me ye 4 secrets add karein:
- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `KEY_ALIAS`
- `KEY_PASSWORD`
