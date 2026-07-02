import { generateAnswerFromBackend } from './api';

function mockBySubject(subject, question, language) {
  const lowerQuestion = question.toLowerCase();
  const lang = language === 'Hindi' ? 'Hindi' : language === 'Hinglish' ? 'Hinglish' : 'English';

  const base = {
    Mathematics: {
      explanation: 'Maths questions become easy when you identify the formula, write the given values, and solve step by step.',
      example: 'For percentage: Percentage = (Part / Total) × 100. If marks are 45 out of 60, percentage = 75%.',
      points: ['Write the formula first', 'Substitute values carefully', 'Check final unit or answer'],
      practice: 'Find 30% of 250.'
    },
    Science: {
      explanation: 'Science concepts are easier when you connect them with real-life examples and remember the main process.',
      example: 'In photosynthesis, plants use sunlight, carbon dioxide, and water to make food and release oxygen.',
      points: ['Understand the process', 'Remember keywords', 'Use real-life examples'],
      practice: 'Explain photosynthesis in your own words.'
    },
    English: {
      explanation: 'English improves by understanding grammar rules, reading examples, and practicing short sentences.',
      example: 'Present tense: I study. Past tense: I studied. Future tense: I will study.',
      points: ['Find the action word', 'Check the time of action', 'Practice with simple sentences'],
      practice: 'Write three sentences in present, past, and future tense.'
    },
    'Computer Science': {
      explanation: 'Computer Science is about solving problems using logic, data, and step-by-step instructions.',
      example: 'A variable stores data. Example: let age = 18; Here age stores the value 18.',
      points: ['Understand the concept', 'See a small code example', 'Practice by changing values'],
      practice: 'Create two variables: name and age, then print them.'
    },
    'General Knowledge': {
      explanation: 'General Knowledge improves when you connect facts with daily life, current affairs, and basic awareness.',
      example: 'ISRO stands for Indian Space Research Organisation, which works on India’s space missions.',
      points: ['Read small facts daily', 'Revise often', 'Connect facts with examples'],
      practice: 'Write 5 current affairs points from this week.'
    }
  };

  let selected = base[subject] || base['General Knowledge'];

  if (subject === 'Mathematics' && (lowerQuestion.includes('linear') || lowerQuestion.includes('equation'))) {
    selected = {
      explanation: 'A linear equation has variable power 1. To solve it, keep the variable on one side and numbers on the other side.',
      example: '2x + 3 = 9 → 2x = 6 → x = 3.',
      points: ['Move constants first', 'Divide by coefficient', 'Verify by putting the value back'],
      practice: 'Solve: 3x + 5 = 20.'
    };
  }

  if (subject === 'Computer Science' && (lowerQuestion.includes('html') || lowerQuestion.includes('css') || lowerQuestion.includes('javascript'))) {
    selected = {
      explanation: 'Web development has three basic parts: HTML for structure, CSS for design, and JavaScript for interactivity.',
      example: 'A button is made with HTML, styled with CSS, and made clickable with JavaScript.',
      points: ['HTML = structure', 'CSS = design', 'JavaScript = action'],
      practice: 'Create a webpage with a heading, paragraph, and button.'
    };
  }

  const prefix = lang === 'Hindi'
    ? 'सरल जवाब'
    : lang === 'Hinglish'
      ? 'Simple Answer'
      : 'Simple Answer';

  return `${prefix}

Question: ${question}

Simple Explanation:
${selected.explanation}

Example:
${selected.example}

Key Points:
- ${selected.points.join('\n- ')}

Practice Question:
${selected.practice}`;
}

export async function generateAIResponse({ question, subject, language }) {
  if (!question?.trim()) {
    return 'Please type your doubt first.';
  }

  // First try the Express backend. If backend is not running, the app still works using frontend mock mode.
  try {
    const backendAnswer = await generateAnswerFromBackend({ question, subject, language });
    if (backendAnswer) return backendAnswer;
  } catch (error) {
    console.warn('Backend AI failed, using frontend mock mode:', error);
  }

  return new Promise((resolve) => {
    setTimeout(() => resolve(mockBySubject(subject, question, language)), 700);
  });
}
