export type QuestionCategory = 'love' | 'good-at' | 'paid-for' | 'world-needs';

export interface Question {
  id: string;
  category: QuestionCategory;
  question: string;
  description: string;
  suggestions: string[];
}

export const categoryInfo = {
  'love': {
    title: 'What You Love',
    color: 'bg-rose-100 border-rose-300',
    textColor: 'text-rose-900',
    icon: '❤️',
    description: 'This circle is about your passions and what brings you joy.'
  },
  'good-at': {
    title: 'What You Are Good At',
    color: 'bg-blue-100 border-blue-300',
    textColor: 'text-blue-900',
    icon: '⭐',
    description: 'This section is for your skills, talents, and strengths.'
  },
  'paid-for': {
    title: 'What You Can Be Paid For',
    color: 'bg-emerald-100 border-emerald-300',
    textColor: 'text-emerald-900',
    icon: '💰',
    description: 'This focuses on how you can earn a living.'
  },
  'world-needs': {
    title: 'What The World Needs',
    color: 'bg-amber-100 border-amber-300',
    textColor: 'text-amber-900',
    icon: '🌍',
    description: 'This is about finding your mission by looking at needs around you.'
  }
};

export const questions: Question[] = [
  // What You Love
  {
    id: 'love-1',
    category: 'love',
    question: 'What activities make you lose track of time?',
    description: 'Think about moments when you\'re so engaged that hours feel like minutes.',
    suggestions: [
      'Writing and creating content',
      'Designing and visual arts',
      'Solving complex problems',
      'Teaching and mentoring others',
      'Building or crafting things',
      'Playing music or performing',
      'Gardening or working with nature',
      'Cooking and experimenting with food'
    ]
  },
  {
    id: 'love-2',
    category: 'love',
    question: 'What topics can you talk about for hours?',
    description: 'What subjects energize you in conversation?',
    suggestions: [
      'Technology and innovation',
      'Psychology and human behavior',
      'History and culture',
      'Science and research',
      'Art and design',
      'Social justice and equality',
      'Environment and sustainability',
      'Health and wellness'
    ]
  },
  {
    id: 'love-3',
    category: 'love',
    question: 'What did you love to do as a child?',
    description: 'Childhood passions often reveal authentic interests.',
    suggestions: [
      'Building with blocks or LEGO',
      'Drawing and painting',
      'Reading and storytelling',
      'Playing sports or being active',
      'Performing or entertaining',
      'Exploring nature',
      'Taking things apart to see how they work',
      'Organizing and arranging things'
    ]
  },
  {
    id: 'love-4',
    category: 'love',
    question: 'What do you do in your free time that makes you happy?',
    description: 'How do you choose to spend your leisure time?',
    suggestions: [
      'Learning new skills',
      'Volunteering and helping others',
      'Creating content or art',
      'Physical activities and sports',
      'Reading and research',
      'Socializing and connecting with people',
      'Gaming or strategic thinking',
      'Traveling and exploring new places'
    ]
  },
  // What You Are Good At
  {
    id: 'good-at-1',
    category: 'good-at',
    question: 'What skills come naturally to you?',
    description: 'What abilities feel effortless or intuitive?',
    suggestions: [
      'Communication and public speaking',
      'Analytical and critical thinking',
      'Creative problem-solving',
      'Empathy and understanding others',
      'Technical and computer skills',
      'Organization and planning',
      'Leadership and motivation',
      'Attention to detail'
    ]
  },
  {
    id: 'good-at-2',
    category: 'good-at',
    question: 'What do people often ask you for help with?',
    description: 'Others often recognize our strengths before we do.',
    suggestions: [
      'Tech support and troubleshooting',
      'Advice and counseling',
      'Writing and editing',
      'Design and aesthetics',
      'Math and calculations',
      'Planning events or projects',
      'Fixing or building things',
      'Explaining complex concepts'
    ]
  },
  {
    id: 'good-at-3',
    category: 'good-at',
    question: 'What do you have training or education in?',
    description: 'Consider formal education and self-taught skills.',
    suggestions: [
      'Engineering or technical fields',
      'Business and management',
      'Arts and humanities',
      'Healthcare and medicine',
      'Education and teaching',
      'Marketing and communications',
      'Science and research',
      'Trades and craftsmanship'
    ]
  },
  {
    id: 'good-at-4',
    category: 'good-at',
    question: 'What skills have you worked hard to practice and improve?',
    description: 'What have you invested time in developing?',
    suggestions: [
      'Programming and software development',
      'Writing and content creation',
      'Musical instrument or singing',
      'Foreign languages',
      'Public speaking and presentation',
      'Data analysis',
      'Graphic design',
      'Project management'
    ]
  },
  // What You Can Be Paid For
  {
    id: 'paid-for-1',
    category: 'paid-for',
    question: 'What jobs or services are currently in demand?',
    description: 'What needs do you see in the job market?',
    suggestions: [
      'Software development',
      'Digital marketing',
      'Data science and AI',
      'Healthcare services',
      'Consulting and coaching',
      'Content creation',
      'Sustainable solutions',
      'Cybersecurity'
    ]
  },
  {
    id: 'paid-for-2',
    category: 'paid-for',
    question: 'What have you been paid for in the past?',
    description: 'Your work history shows proven market value.',
    suggestions: [
      'Technical expertise',
      'Creative services',
      'Professional services',
      'Physical labor or craft',
      'Teaching or training',
      'Sales or business development',
      'Customer service',
      'Administrative work'
    ]
  },
  {
    id: 'paid-for-3',
    category: 'paid-for',
    question: 'What skills do you have that people would be willing to pay for?',
    description: 'Consider both current and potential income sources.',
    suggestions: [
      'Specialized knowledge or expertise',
      'Problem-solving abilities',
      'Creative and design skills',
      'Technical abilities',
      'Interpersonal and coaching',
      'Strategic planning',
      'Writing and communication',
      'Manual and technical crafts'
    ]
  },
  {
    id: 'paid-for-4',
    category: 'paid-for',
    question: 'What work would you be doing if your current job did not exist?',
    description: 'This reveals alternative valuable skills.',
    suggestions: [
      'Entrepreneurship',
      'Freelance consulting',
      'Creative profession',
      'Teaching or mentoring',
      'Skilled trade',
      'Research or analysis',
      'Community organizing',
      'Service industry'
    ]
  },
  // What The World Needs
  {
    id: 'world-needs-1',
    category: 'world-needs',
    question: 'What problems in your community or the world frustrate you?',
    description: 'Frustration often points to where you want to make impact.',
    suggestions: [
      'Inequality and poverty',
      'Climate change and environment',
      'Education access',
      'Healthcare disparities',
      'Mental health awareness',
      'Technology accessibility',
      'Social injustice',
      'Loneliness and disconnection'
    ]
  },
  {
    id: 'world-needs-2',
    category: 'world-needs',
    question: 'What would you like to help improve?',
    description: 'Where do you want to see positive change?',
    suggestions: [
      'Sustainable living practices',
      'Educational systems',
      'Community well-being',
      'Workplace culture',
      'Access to opportunities',
      'Environmental conservation',
      'Health and wellness',
      'Creative expression outlets'
    ]
  },
  {
    id: 'world-needs-3',
    category: 'world-needs',
    question: 'What issues matter deeply to you?',
    description: 'What causes move you emotionally?',
    suggestions: [
      'Human rights',
      'Animal welfare',
      'Environmental protection',
      'Cultural preservation',
      'Youth development',
      'Elderly care',
      'Diversity and inclusion',
      'Innovation and progress'
    ]
  },
  {
    id: 'world-needs-4',
    category: 'world-needs',
    question: 'What values do you feel are most needed in the world?',
    description: 'What principles should guide society?',
    suggestions: [
      'Compassion and empathy',
      'Integrity and honesty',
      'Creativity and innovation',
      'Sustainability',
      'Collaboration and unity',
      'Critical thinking',
      'Courage and authenticity',
      'Mindfulness and presence'
    ]
  }
];

export const intersectionInfo = {
  passion: {
    title: 'Passion',
    description: 'What you love + What you are good at',
    categories: ['love', 'good-at'] as QuestionCategory[],
    color: 'bg-purple-100 border-purple-300',
    textColor: 'text-purple-900'
  },
  mission: {
    title: 'Mission',
    description: 'What you love + What the world needs',
    categories: ['love', 'world-needs'] as QuestionCategory[],
    color: 'bg-orange-100 border-orange-300',
    textColor: 'text-orange-900'
  },
  vocation: {
    title: 'Vocation',
    description: 'What the world needs + What you can be paid for',
    categories: ['world-needs', 'paid-for'] as QuestionCategory[],
    color: 'bg-teal-100 border-teal-300',
    textColor: 'text-teal-900'
  },
  profession: {
    title: 'Profession',
    description: 'What you are good at + What you can be paid for',
    categories: ['good-at', 'paid-for'] as QuestionCategory[],
    color: 'bg-indigo-100 border-indigo-300',
    textColor: 'text-indigo-900'
  }
};
