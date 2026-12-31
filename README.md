# Chess Realm 3D: go online

## 1. Supabase
Project, room policies and config.js are already set up: only step 2 is left (skip 1, 3, 4 and 5).
1. Create a project at supabase.com (Mumbai region is closest for India).
2. Authentication > Sign In / Providers: turn on **Allow anonymous sign-ins**.
3. SQL Editor: paste all of `supabase.sql` and run it once.
4. Settings > API Keys: copy the publishable key. Copy the Project URL from **Connect**.
5. Put both into `config.js`.

## 2. Test on your computer
    python -m http.server
Open http://localhost:8000 in a normal window and a private window. Create a room in one, join with the code in the other.

## 3. Git and GitHub Pages
Create an empty **public** repository named `chess-realm-3d` on github.com (no README). Then, in this folder:

    git init
    git add .
    git commit -m "Chess Realm 3D"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/chess-realm-3d.git
    git push -u origin main

On GitHub: Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save.
After a few minutes the game is at https://YOUR-USERNAME.github.io/chess-realm-3d/

Later updates:

    git add .
    git commit -m "Describe the change"
    git push

## Limits
Casual play only. Anyone who has your site's key can sign in anonymously and join a room whose code they know.
There is no server-side move validation, saved match history, online rating or chat.
