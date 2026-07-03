# ATLAS — Weather / Movie Finder

## Structure
```
index.html        → frontend, sirf apne /api routes call karta hai
api/weather.js     → serverless function, OpenWeatherMap ko proxy karta hai
api/movie.js       → serverless function, TMDB ko proxy karta hai
.env.example       → env var names ka template
```

Keys ab kahin bhi frontend code mein nahi hain. Browser sirf `/api/weather` aur
`/api/movie` ko call karta hai — asli API keys sirf Vercel ke server pe,
environment variables ke through, use hoti hain.

## Local testing (vercel dev)
1. `.env.example` ko copy karke `.env` banao, apni keys daalo:
   ```
   cp .env.example .env
   ```
2. `vercel dev` chalao (jaisa Tehzeeb project mein kiya tha).
3. Browser mein `http://localhost:3000` kholo.

## Vercel pe deploy karna
1. Is folder ko GitHub repo mein push karo (`.env` push mat karna — `.gitignore` mein already excluded hai).
2. Vercel dashboard → New Project → apna repo import karo.
3. **Settings → Environment Variables** mein ye do add karo:
   - `OWM_API_KEY` → apni OpenWeatherMap key
   - `TMDB_API_KEY` → apni TMDB key
4. Deploy dabao. Har request ab Vercel ke server se hoke jayegi — key browser
   mein kabhi visible nahi hogi (DevTools → Network tab mein check kar sakte ho,
   sirf `/api/weather?city=...` dikhega, koi appid/api_key query param nahi).

## Kyun ye zyada safe hai
Pehle wale version mein key seedha browser se OpenWeatherMap/TMDB ko jaati thi,
matlab koi bhi page source ya Network tab dekh ke key nikaal sakta tha. Ab keys
sirf Vercel ke server (`process.env`) mein hain — frontend ko unka pata bhi
nahi hai.
