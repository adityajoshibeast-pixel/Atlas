// /api/weather.js
// Runs only on Vercel's server — the browser never sees OWM_API_KEY.
export default async function handler(req, res) {
  const { city } = req.query;

  if (!city) {
    return res.status(400).json({ error: 'Missing "city" query param.' });
  }

  const key = process.env.OWM_API_KEY;
  if (!key) {
    return res.status(500).json({ error: 'Server is missing OWM_API_KEY. Add it in Vercel → Settings → Environment Variables.' });
  }

  try {
    const upstream = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${key}&units=metric`
    );
    const data = await upstream.json();
    res.status(upstream.status).json(data);
  } catch (err) {
    res.status(502).json({ error: 'Could not reach OpenWeatherMap.' });
  }
}
