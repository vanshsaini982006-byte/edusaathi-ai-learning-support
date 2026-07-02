function getLanguageInstruction(language) {
  if (language === 'Hindi') return 'Answer mainly in simple Hindi.';
  if (language === 'Hinglish') return 'Answer in simple Hinglish using easy Hindi + English words.';
  return 'Answer in simple English.';
}

export async function generateGeminiAnswer({ question, subject, language }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') return null;

  const prompt = `You are EduSaathi, an AI learning support assistant for first-generation learners. ${getLanguageInstruction(language)} Subject: ${subject}. Student question: ${question}. Give a simple step-by-step explanation, one example, key points, and one practice question. Keep the response student-friendly.`;

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    })
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Gemini API failed: ${response.status} ${text}`);
  }

  const data = await response.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
}
