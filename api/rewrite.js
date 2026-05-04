export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const { text } = req.body;
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
        return res.status(500).json({ error: "API Key not configured" });
    }

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
                "HTTP-Referer": process.env.VERCEL_URL || ""
            },
            body: JSON.stringify({
                model: "openai/gpt-3.5-turbo",
                messages: [{ role: "user", content: `Paraphrase this text: ${text}` }]
            })
        });

        const data = await response.json();
        const output = data.choices?.[0]?.message?.content || "No response from AI.";
        res.status(200).json({ result: output });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
