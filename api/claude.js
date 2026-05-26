export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { messages, system, max_tokens } = req.body

    // Convert Anthropic messages → Gemini format
    const contents = messages.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: typeof m.content === 'string' ? m.content : m.content[0]?.text || '' }]
    }))

    const geminiBody = {
      contents,
      generationConfig: {
        maxOutputTokens: max_tokens || 1000
      }
    }

    // Add system instruction if present
    if (system) {
      geminiBody.system_instruction = {
        parts: [{ text: system }]
      }
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(geminiBody)
      }
    )

    const data = await response.json()

    // Check for Gemini errors
    if (data.error) {
      return res.status(400).json({ error: data.error.message })
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || ''

    // Return in Anthropic format so App.jsx needs no changes
    return res.status(200).json({
      content: [{ type: 'text', text }]
    })

  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}