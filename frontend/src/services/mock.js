// Mock chatbot service with contextual responses
export const questionTypes = {
  GREETING: 'greeting',
  HELP: 'help',
  PRICING: 'pricing',
  FEATURES: 'features',
  TECHNICAL: 'technical',
  CONTACT: 'contact',
  GENERAL: 'general'
};

const responses = {
  [questionTypes.GREETING]: [
    "Hello! 👋 I'm here to help you with any questions you might have.",
    "Hi there! How can I assist you today?",
    "Welcome! I'm your virtual assistant. What would you like to know?",
    "Hey! Great to see you here. How can I help?"
  ],
  [questionTypes.HELP]: [
    "I'm here to help! You can ask me about our features, pricing, technical questions, or anything else you'd like to know.",
    "I can assist you with information about our services, help with technical issues, or answer general questions. What do you need help with?",
    "Sure thing! I can help with various topics including product features, pricing, technical support, and more. What's on your mind?"
  ],
  [questionTypes.PRICING]: [
    "We offer flexible pricing plans to suit different needs. Our basic plan starts at $9/month, with premium features available in higher tiers.",
    "Our pricing is designed to be affordable and scalable. We have free tier for getting started, and paid plans from $9/month.",
    "Great question! We offer competitive pricing with a free plan to get you started, and premium plans starting at $9/month with advanced features."
  ],
  [questionTypes.FEATURES]: [
    "We offer a comprehensive set of features including real-time analytics, advanced reporting, team collaboration tools, and integrations with popular platforms.",
    "Our platform includes powerful features like automated workflows, custom dashboards, API access, and 24/7 monitoring.",
    "Key features include intuitive interface, robust security, scalable infrastructure, and seamless integrations with your existing tools."
  ],
  [questionTypes.TECHNICAL]: [
    "For technical issues, I recommend checking our documentation first. If you need further assistance, our technical support team is available 24/7.",
    "Technical questions are our specialty! We support REST APIs, webhooks, various authentication methods, and provide comprehensive SDKs.",
    "Our platform is built with modern technologies ensuring high performance and reliability. We offer detailed technical documentation and support."
  ],
  [questionTypes.CONTACT]: [
    "You can reach our team at support@company.com or through our contact form. We typically respond within 2-4 hours during business days.",
    "We'd love to hear from you! Contact us at support@company.com or schedule a demo call through our website.",
    "Feel free to reach out anytime! Email us at support@company.com or use our live chat for immediate assistance."
  ],
  [questionTypes.GENERAL]: [
    "That's an interesting question! Could you provide a bit more context so I can give you a more specific answer?",
    "I'd be happy to help with that! Can you tell me more about what you're looking for?",
    "Thanks for your question! While I may not have all the details, I'm here to help however I can.",
    "That's a great question! Let me know if you'd like me to connect you with a specialist who can provide more detailed information."
  ]
};

const keywords = {
  [questionTypes.GREETING]: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'],
  [questionTypes.HELP]: ['help', 'support', 'assist', 'guidance', 'how to', 'tutorial'],
  [questionTypes.PRICING]: ['price', 'pricing', 'cost', 'plan', 'subscription', 'fee', 'payment'],
  [questionTypes.FEATURES]: ['feature', 'functionality', 'capability', 'what can', 'what does', 'how does'],
  [questionTypes.TECHNICAL]: ['api', 'integration', 'technical', 'code', 'developer', 'sdk', 'error', 'bug'],
  [questionTypes.CONTACT]: ['contact', 'email', 'phone', 'reach', 'talk to', 'speak with', 'demo']
};

function categorizeQuestion(question) {
  const lowerQuestion = question.toLowerCase();
  
  for (const [type, keywordList] of Object.entries(keywords)) {
    if (keywordList.some(keyword => lowerQuestion.includes(keyword))) {
      return type;
    }
  }
  
  return questionTypes.GENERAL;
}

function getRandomResponse(responses) {
  return responses[Math.floor(Math.random() * responses.length)];
}

export function generateResponse(question) {
  const questionType = categorizeQuestion(question);
  const relevantResponses = responses[questionType];
  return getRandomResponse(relevantResponses);
}

// Simulate typing delay
export function simulateTypingDelay() {
  return new Promise(resolve => {
    const delay = Math.random() * 2000 + 1000; // 1-3 seconds
    setTimeout(resolve, delay);
  });
}

// Mock conversation starters
export const conversationStarters = [
  "What features do you offer?",
  "How much does it cost?",
  "Can you help me get started?",
  "I need technical support"
];