// Mock API service for chat functionality
export interface ChatMessage {
  id: string;
  message: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  hasCrisisAlert?: boolean;
}

export interface ChatResponse {
  reply: string;
  hasCrisisAlert?: boolean;
}

// Mock AI responses with some crisis detection
const mockResponses = [
  "I understand you're going through a difficult time. It's completely normal to feel overwhelmed sometimes. Can you tell me more about what's been bothering you?",
  "Thank you for sharing that with me. Your feelings are valid, and it takes courage to open up. Have you tried any relaxation techniques recently?",
  "It sounds like you're dealing with a lot of stress. Remember that it's okay to take things one step at a time. What usually helps you feel calmer?",
  "I hear you, and I want you to know that you're not alone in this. Many people experience similar feelings. Have you considered talking to a counselor about this?",
  "🚨 I'm concerned about what you've shared. It sounds like you might be going through a crisis. Please consider reaching out to a mental health professional immediately. You deserve support and care.",
];

export const sendChatMessage = async (message: string): Promise<ChatResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
  
  // Simple crisis detection based on keywords
  const crisisKeywords = ['hurt myself', 'end it all', 'suicide', 'kill myself', 'want to die', 'no point living'];
  const hasCrisisAlert = crisisKeywords.some(keyword => 
    message.toLowerCase().includes(keyword)
  );
  
  let reply: string;
  if (hasCrisisAlert) {
    reply = mockResponses[4]; // Crisis response
  } else {
    reply = mockResponses[Math.floor(Math.random() * 4)];
  }
  
  return {
    reply,
    hasCrisisAlert
  };
};