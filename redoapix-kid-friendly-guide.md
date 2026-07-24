# 🚀 How to Put Your Website on the Internet
### (The Super Easy Version — No Computer Genius Needed!)

Think of your website like a new toy shop. Right now, the shop is built, but it's sitting in
your garage. We need to (1) get some tools, (2) move the shop to a real street, and (3) put a
sign with your shop's name on it. That's it! Let's go, step by step. 🧸

---

## 🧰 STEP 1: Get Your Tools

Before we build anything, we need 4 tools. All of them are **free**.

1. **Node.js** — this is like the "engine" that makes your website run.
   👉 Go to [nodejs.org](https://nodejs.org), click the big green button that says **LTS**,
   and install it just like you'd install a game (keep clicking "Next" until it's done).

2. **VS Code** — this is like a notebook where we'll keep all your website's pages.
   👉 Go to [code.visualstudio.com](https://code.visualstudio.com) and install it the same way.

3. **A GitHub account** — this is like a locker in the cloud where your website lives safely.
   👉 Go to [github.com/join](https://github.com/join) and make a free account.

4. **A Vercel account** — this is the "magic mailman" who takes your website and puts it on the
   internet for everyone to see.
   👉 Go to [vercel.com/signup](https://vercel.com/signup) and click **Continue with GitHub**.

✅ **Checkpoint:** You now have 4 things installed/created. High five! ✋

---

## 📦 STEP 2: Unpack Your Website

1. Find the `redoapix.zip` file you downloaded.
2. Right-click it → **Extract All** (Windows) or double-click it (Mac).
3. You'll get a folder called `redoapix`. Put it somewhere easy to find, like your **Documents**
   folder.

That folder is your whole website — every page, every picture spot, everything!

---

## 🖥️ STEP 3: Open It Up

1. Open **VS Code**.
2. Click **File → Open Folder**.
3. Pick the `redoapix` folder you just unpacked.

You'll see a list of files on the left. Don't touch anything yet — just look! 👀

---

## 🪄 STEP 4: Wake Up the Website (Install Its "Food")

Your website needs some extra ingredients to run, kind of like a recipe needs flour and eggs.

1. In VS Code, click **Terminal → New Terminal** (a black box will pop up at the bottom).
2. Type this and press **Enter**:
   ```
   npm install
   ```
3. Wait a minute or two. You'll see lots of text scroll by — that's normal! It's just gathering
   ingredients. When it stops and gives you your cursor back, it's done.

---

## 👀 STEP 5: Peek at Your Website (On Your Computer Only)

1. In the same black terminal box, type:
   ```
   npm run dev
   ```
2. Press Enter. Wait a few seconds.
3. Open your web browser (Chrome, Edge, etc.) and go to:
   ```
   http://localhost:3000
   ```
4. 🎉 **Ta-da!** You should see your RedoApix homepage!

This is just a **private preview** — only you can see it right now, on your own computer.
To stop the preview, click the black terminal box and press `Ctrl + C`.

---

## ☁️ STEP 6: Put It in Your Cloud Locker (GitHub)

This step saves your website safely online so the "magic mailman" (Vercel) can find it.

1. Go to [github.com/new](https://github.com/new).
2. Type a name, like `redoapix`.
3. Click the green **Create repository** button.
4. GitHub will show you some grey commands — ignore those for now. Go back to VS Code's
   terminal and type these one at a time, pressing Enter after each:
   ```
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/redoapix.git
   git push -u origin main
   ```
   ⚠️ Replace `YOUR-USERNAME` with your actual GitHub username!

5. Refresh your GitHub page — you should now see all your website's files sitting there safely. 🔒

---

## 🌍 STEP 7: Send It Live! (Vercel)

Now the magic mailman delivers your website to the whole world.

1. Go to [vercel.com/new](https://vercel.com/new).
2. Find your `redoapix` project in the list and click **Import**.
3. Don't change any settings. Just click the big black **Deploy** button.
4. Wait about a minute. Confetti might even pop up! 🎊

You'll get a free web address like `redoapix.vercel.app` — **that's your website, live on the
internet, for real, right now.** Anyone in the world can visit it!

---

## 🏠 STEP 8: Give It Your Own Address (Your Domain Name)

You already bought a domain name (like `redoapix.com`). Let's connect it.

1. In Vercel, click your project, then **Settings → Domains**.
2. Type your domain name and click **Add**.
3. Vercel will show you a couple of lines of text/numbers (called DNS records).
4. Go to the website where you bought your domain (like GoDaddy or Hostinger), find
   **DNS Settings**, and copy those exact lines in.
5. Wait a little while (sometimes minutes, sometimes a few hours) — Vercel will show a green ✅
   once it's connected.

That's it — your padlock icon (🔒 HTTPS) turns on automatically. You don't have to do
anything else for that part. Vercel handles it like magic. ✨

---

## 🎈 YOU DID IT!

Your website is now:
- ✅ Built
- ✅ Saved safely on GitHub
- ✅ Live on the internet
- ✅ Living at your very own domain name

---

## 🔧 Little Jobs You Can Do Later

| I want to... | What to do |
|---|---|
| **Change a business's phone number or info** | Open the file `lib/data.ts` in VS Code, find that business, change the text between the quote marks, save it |
| **Add a brand-new business** | In `lib/data.ts`, copy one whole business block, paste it at the bottom, change its details |
| **Make a QR code for a business** | Go to [qr-code-generator.com](https://www.qr-code-generator.com), paste in the business's web address (like `redoapix.com/business/the-clay-oven-pune`), download the QR code, print it |
| **Show my changes on the real website** | In the terminal, type:<br>`git add .`<br>`git commit -m "made a change"`<br>`git push`<br>Vercel updates the live site automatically! |

---

## 🆘 If Something Looks Broken

Don't panic — this happens to everyone, even professionals!

- **Red text in the terminal?** It's usually just a typo somewhere. Read the message — it tells
  you which file to look at.
- **Website looks blank?** Make sure you typed `npm run dev` and the terminal says "Ready".
- **Not sure what went wrong?** Copy the red error message and ask me — paste it right here in
  our chat and I'll help you fix it. 🙂
