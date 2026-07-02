const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://edusaathi-backend-lbr5.onrender.com';
async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.error || `Request failed: ${response.status}`);
  }

  return response.json();
}

export async function generateAnswerFromBackend(payload) {
  const data = await request('/api/ai/doubt-solver', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  return data.answer;
}

export async function getDoubtHistory() {
  const data = await request('/api/doubts');
  return data.data || [];
}

export async function saveDoubtToBackend(doubt) {
  const data = await request('/api/doubts', {
    method: 'POST',
    body: JSON.stringify(doubt)
  });
  return data.data;
}

export async function getNotesFromBackend() {
  const data = await request('/api/notes');
  return data.data || [];
}

export async function getQuizzesFromBackend() {
  const data = await request('/api/quizzes');
  return data.data || [];
}

export async function getCareersFromBackend() {
  const data = await request('/api/careers');
  return data.data || [];
}

export async function saveQuizScoreToBackend(scoreData) {
  const data = await request('/api/quiz-scores', {
    method: 'POST',
    body: JSON.stringify(scoreData)
  });
  return data.data;
}
