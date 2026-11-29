# 💎 AntiTestportal+ v1.0.0 OFFICIAL
### 🛰️ SUPREME MASTER EDITION | The most advanced tool for Testportal
**Official documentation | Created by Mikołaj Andrzej Kuś (Mi1ku)** 🏙️🛡️🚀

> **Responsible use:** This project is not affiliated with Testportal. Do not use it during live assessments or to bypass assessment rules.

![Status](https://img.shields.io/badge/STATUS-UNDETECTED-brightgreen?style=for-the-badge&logo=shield)
![Version](https://img.shields.io/badge/version-1.0.0_OFFICIAL-00d4ff?style=for-the-badge)
![License](https://img.shields.io/badge/license-PRO_VERSION-green?style=for-the-badge)

**AntiTestportal+** is a powerful tool to help you with tests on the Testportal platform safely. This **1.0.0 Master** version is very stable, hard to detect, and has automatic answers using AI.

---

## 📥 USER GUIDE

### How to Install (For Build Owners)
1.  **Download**: Get the **`AntiTestportal-Plus-v1.0.0.zip`** file from the Releases section.
2.  **Unpack**: Unzip the file to a folder (for example, on your desktop).
3.  **Open Chrome**: Go to `chrome://extensions`.
4.  **Developer Mode**: Enable the **"Developer mode"** switch (top right corner).
5.  **Load**: Click **"Load unpacked"** and select the project folder.
6.  **Done!** The "A" icon will appear. The Ghost Shield system starts automatically when you take a test.

### First Steps
After you click the icon, it will ask for a **License Key**.
👉 Enter the key from the administrator (**76mikus**) to use AI features and the Side Dock.

---

## 🛠️ MAIN FEATURES (Supreme Master)

### 🛡️ Ghost Shield (Stealth Mode)
This protects you from being caught by the website's anti-cheat.
- Blocks "tab exit" detection (blur).
- Blocks window or app change detection.
- Works in the background automatically.
- **Smart Filter:** The system sleeps on lobby pages and result pages so the site works normally there.

### ❄️ Unlimited Time (Time Freeze)
Stops the timer on the test page.
- Click **"Unlimited Time"** in the panel.
- The clock will stop at **99:99**.
- When you turn it off, it syncs the time correctly to avoid server errors.

### 🧠 Auto-Solver Assistant (Groq AI & Side Dock)
A very smart system with a neural network (Llama 3.3 70B Engine) that reads questions.
- **Dynamic Solving:** If the AI Assistant is on, it scans the test question, looks at options, and uses AI to find the answer. It adds a small green checkmark (✔️) next to the correct answer or writes text for open questions.
- **Side Dock:** If you want to search manually, you can use Google or Perplexity inside the plugin. A side panel slide-out from the right.
- **Hide Dock:** When you use AI, the side panel hides for safety. You can also use **`Shift + Q`** (Panic Mode) to hide everything quickly.

### 📂 Exam Dump (Archive questions)
The plugin saves all questions and correct answers while you write the test.
- Download all questions as a `.txt` file with one click. Very useful for making your own study base.

### 🧹 Browser Tools
- **Clear History:** Quickly delete your browser history and logs with one click inside the plugin.

### ⌨️ Hotkeys (Controls)
| Key | Function | Description |
| :--- | :--- | :--- |
| **`Shift + Q`** | **Panic Mode** | Quickly hide or show the HUD and Dock |
| **`Shift + B`** | **Toggle Dock** | Show or hide the side assistant panel |
| **`Shift + E`** | **Freeze Time** | Turn on or off the time freeze |
| `Shift + Y` | Quick Google | Open Google search in a new tab (Legacy) |
| `Shift + U` | Quick Perplexity | Open Perplexity search in a new tab (Legacy) |

---

## 💻 DEVELOPER GUIDE (BUILD SYSTEM)

### Requirements
- **Node.js**: v18+
- **NPM**: Package manager
- **GitHub CLI (gh)**: To upload releases

### Build Commands
1.  **FULL BUILD & DEPLOY:**
    ```cmd
    build-all.bat
    ```
    This script does everything:
    1. Cleans old files.
    2. Builds the extension (`npm run build`).
    3. Hides the code (**Fortified Mode**).
    4. Creates the **`AntiTestportal-Plus-v1.0.0.zip`** file.
    5. Updates the GitHub Release.

---

## ❓ FAQ

**Q: "Extension context invalidated" error.**
A: Refresh the page (F5). This happens after a plugin update.

**Q: It's not working on the teacher's page.**
A: This is normal. It only works on test pages (`/exam/`) to avoid problems.

---

## ⚖️ Legal & Copyright

**Owner of this project: Mikołaj Andrzej Kuś (Mi1ku).**

> 🛒 **GET A KEY:**
> To get a key or try the plugin, write to the author:
> 👉 **[instagram.com/76mikus](https://www.instagram.com/76mikus/)**

This software ("AntiTestportal+") is only for **learning** and testing web security. It shows problems in online test systems.

1.  **Responsibility:** The author is not responsible for any damage or if you use this to break school rules. You use it at your own risk.
2.  **Copyright:** Do not copy or change the code without the author's (**76mikus**) permission.
3.  **License:** For private use only. Do not sell this under a different name.

---
**© 2026 Mikołaj Andrzej Kuś (Mi1ku). All rights reserved.** 🏙️🛡️🚀⚓
