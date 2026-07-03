// /api/movie.js
// Runs only on Vercel's server — the browser never sees TMDB_API_KEY.
export default async function handler(req, res) {
  const { title } = req.query;

  if (!title) {
    return res.status(400).json({ error: 'Missing "title" query param.' });
  }

  const key = process.env.TMDB_API_KEY;
  if (!key) {
    return res.status(500).json({ error: 'Server is missing TMDB_API_KEY. Add it in Vercel → Settings → Environment Variables.' });
  }

  try {
    const upstream = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${key}&query=${encodeURIComponent(title)}`
    );
    const data = await upstream.json();
    res.status(upstream.status).json(data);
  } catch (err) {
    res.status(502).json({ error: 'Could not reach TMDB.' });
  }
}
