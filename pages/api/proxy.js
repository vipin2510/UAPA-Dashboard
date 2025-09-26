import fetch from "node-fetch";

export default async function handler(req, res) {
  try {
    const targetUrl = process.env.TARGET_URL;
    const response = await fetch(targetUrl, {
      method: req.method,
      headers: {
        ...req.headers,
        host: new URL(targetUrl).host, // overwrite host
      },
    });

    const body = await response.text();

    // forward headers
    res.setHeader("Content-Type", response.headers.get("content-type") || "text/html");

    res.status(response.status).send(body);
  } catch (err) {
    console.error("Proxy error:", err);
    res.status(500).send("Proxy failed");
  }
}
