import axios from 'axios';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export class ChatbotService {
  private geminiApiKey: string;
  private conversationHistory: ChatMessage[] = [];

  constructor(apiKey: string) {
    this.geminiApiKey = apiKey;
  }

  async sendMessage(message: string): Promise<string> {
    try {
      // Add user message to history
      this.conversationHistory.push({
        role: 'user',
        content: message,
      });

      // Prepare context about DecoraBake
      const context = `You are a helpful customer service assistant for DecoraBake, an Australian cake decorating supplies store based in Canberra. 
      We sell premium cake decorating products including cake beads, sprinkles, cake toppers, candles, sparklers, fondant tools, piping bags and tips, and edible decorations.
      Be friendly, helpful, and professional. Answer questions about products, shipping, returns, and general cake decorating advice.
      If you don't know something specific, politely suggest the customer contact us directly.`;

      // Try Gemini API first
      try {
        const response = await axios.post(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${this.geminiApiKey}`,
          {
            contents: [
              {
                parts: [
                  {
                    text: `${context}\n\nConversation history:\n${this.conversationHistory
                      .slice(-6)
                      .map(msg => `${msg.role}: ${msg.content}`)
                      .join('\n')}\n\nRespond to the latest user message.`,
                  },
                ],
              },
            ],
          },
          {
            headers: {
              'Content-Type': 'application/json',
            },
          }
        );

        const assistantMessage =
          response.data.candidates[0].content.parts[0].text;

        this.conversationHistory.push({
          role: 'assistant',
          content: assistantMessage,
        });

        return assistantMessage;
      } catch (geminiError) {
        console.warn('Gemini API failed, trying fallback...', geminiError);
        return this.getFallbackResponse(message);
      }
    } catch (error) {
      console.error('Chatbot error:', error);
      return 'Sorry, I encountered an error. Please try again or contact our support team.';
    }
  }

  private getFallbackResponse(message: string): string {
    // Simple fallback responses
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('shipping') || lowerMessage.includes('delivery')) {
      return "We offer fast shipping across Australia! Orders are typically processed within 1-2 business days. Shipping times vary by location, but most orders arrive within 3-7 business days. For more specific information, please contact our team.";
    }

    if (lowerMessage.includes('return') || lowerMessage.includes('refund')) {
      return "We have a 30-day hassle-free return policy. If you're not satisfied with your purchase, you can return it within 30 days for a full refund or exchange. Products must be unused and in original packaging.";
    }

    if (lowerMessage.includes('payment')) {
      return "We accept all major payment methods including credit cards, debit cards, and PayPal. All transactions are 100% secure and encrypted.";
    }

    if (lowerMessage.includes('product') || lowerMessage.includes('stock')) {
      return "We carry a wide range of cake decorating supplies including sprinkles, toppers, fondant tools, piping equipment, and edible decorations. You can browse our full catalog on our products page. If you're looking for something specific, feel free to ask!";
    }

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return "Hello! Welcome to DecoraBake, your premium cake decorating supplies store in Canberra. How can I help you today?";
    }

    if (lowerMessage.includes('thank')) {
      return "You're welcome! If you have any other questions, feel free to ask. Happy baking! 🎂";
    }

    return "Thank you for your message! I'm here to help with any questions about our cake decorating products, shipping, returns, or general baking advice. What would you like to know?";
  }

  clearHistory() {
    this.conversationHistory = [];
  }
}
