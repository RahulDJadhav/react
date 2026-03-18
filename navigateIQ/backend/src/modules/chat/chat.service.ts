import { Injectable, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { SnowflakeAnalystService } from '../snowflake-analyst/snowflake-analyst.service';
import { OpenAIService } from '../openai/openai.service';

@Injectable()
export class ChatService {
  constructor(
    private readonly snowflake: SnowflakeAnalystService,
    private readonly openai: OpenAIService
  ) {}

  async processMessage(message: string, sessionId?: string, conversationHistory?: Array<{role: 'user' | 'assistant', content: string}>) {
    const maxRetries = 2;
    let retryCount = 0;
    
    // Build context-aware message
    const contextualMessage = this.buildContextualMessage(message, conversationHistory);
    
    while (retryCount <= maxRetries) {
      try {
        const result = await this.snowflake.ask(contextualMessage);

        const cortexResponse = {
          success: true,
          query: message,
          explanation: result.explanation || null,
          results: result.results || [],
          sql: result.sql || null,
          request_id: result.request_id,
          timestamp: new Date().toISOString(),
          sessionId: sessionId
        };

        const enhancedResponse = await this.openai.enhanceResponse(cortexResponse, contextualMessage);
        return enhancedResponse;
        
      } catch (error) {
        const errorMessage = error.message || 'Failed to process query';
        
        // Check if it's a connection-related error
        const isConnectionError = this.isConnectionError(errorMessage);
        
        if (isConnectionError && retryCount < maxRetries) {
          console.log(`Connection error in message processing, retrying (${retryCount + 1}/${maxRetries})...`);
          retryCount++;
          
          // Wait before retry
          await new Promise(resolve => setTimeout(resolve, 1000 * retryCount));
          continue;
        }
        
        // If not a connection error or max retries reached, throw the error
        throw new InternalServerErrorException(errorMessage);
      }
    }
  }

  async *processMessageStream(message: string, sessionId?: string, conversationHistory?: Array<{role: 'user' | 'assistant', content: string}>): AsyncGenerator<any, void, unknown> {
    const maxRetries = 2;
    let retryCount = 0;
    
    // Build context-aware message
    const contextualMessage = this.buildContextualMessage(message, conversationHistory);
    
    while (retryCount <= maxRetries) {
      try {
        const result = await this.snowflake.ask(contextualMessage);

        const cortexResponse = {
          success: true,
          query: message,
          explanation: result.explanation || null,
          results: result.results || [],
          sql: result.sql || null,
          request_id: result.request_id,
          timestamp: new Date().toISOString(),
          sessionId: sessionId
        };

        const streamGenerator = this.openai.enhanceResponseStream(cortexResponse, contextualMessage);
        
        for await (const chunk of streamGenerator) {
          yield chunk;
        }
        
        return; // Success, exit retry loop
        
      } catch (error) {
        const errorMessage = error.message || 'Failed to process streaming query';
        
        // Check if it's a connection-related error
        const isConnectionError = this.isConnectionError(errorMessage);
        
        if (isConnectionError && retryCount < maxRetries) {
          console.log(`Connection error in stream processing, retrying (${retryCount + 1}/${maxRetries})...`);
          retryCount++;
          
          // Wait before retry
          await new Promise(resolve => setTimeout(resolve, 1000 * retryCount));
          continue;
        }
        
        // If not a connection error or max retries reached, throw the error
        throw new InternalServerErrorException(errorMessage);
      }
    }
  }
  
  private buildContextualMessage(message: string, conversationHistory?: Array<{role: 'user' | 'assistant', content: string}>): string {
    if (!conversationHistory || conversationHistory.length === 0) {
      return message;
    }

    // Check if current message is asking about a completely different topic
    const isTopicChange = this.detectTopicChange(message, conversationHistory);
    
    if (isTopicChange) {
      // For topic changes, don't include previous context to avoid confusion
      return message;
    }

    // Build context from conversation history for related topics
    const contextLines = ['Previous conversation context:'];
    
    // Take last 4 messages for context (2 exchanges)
    const recentHistory = conversationHistory.slice(-4);
    
    recentHistory.forEach((msg, index) => {
      const role = msg.role === 'user' ? 'User' : 'Assistant';
      contextLines.push(`${role}: ${msg.content}`);
    });
    
    contextLines.push('');
    contextLines.push('Current question (please answer considering the above context):');
    contextLines.push(message);
    
    return contextLines.join('\n');
  }

  private detectTopicChange(currentMessage: string, conversationHistory: Array<{role: 'user' | 'assistant', content: string}>): boolean {
    if (conversationHistory.length === 0) return false;
    
    // Get the last user message to compare topics
    const lastUserMessage = conversationHistory
      .slice()
      .reverse()
      .find(msg => msg.role === 'user');
    
    if (!lastUserMessage) return false;
    
    // Define topic keywords for different business areas
    const topicKeywords = {
      sales: ['sales', 'rep', 'representative', 'revenue', 'deals', 'pipeline', 'quota', 'performance'],
      marketing: ['mqa', 'marketing', 'qualified', 'account', 'campaign', 'lead', 'engagement'],
      finance: ['revenue', 'cost', 'budget', 'profit', 'expense', 'financial'],
      operations: ['operations', 'process', 'efficiency', 'workflow', 'system'],
      analytics: ['data', 'analytics', 'metrics', 'kpi', 'dashboard', 'report']
    };
    
    // Determine topics for both messages
    const currentTopic = this.getMessageTopic(currentMessage.toLowerCase(), topicKeywords);
    const lastTopic = this.getMessageTopic(lastUserMessage.content.toLowerCase(), topicKeywords);
    
    // If both messages have clear topics and they're different, it's a topic change
    if (currentTopic && lastTopic && currentTopic !== lastTopic) {
      return true;
    }
    
    // Special case: if current message is a predefined question, check if it's unrelated
    const predefinedQuestions = [
      'which accounts are approaching mqa',
      'is our early-stage funnel filling enough',
      'what top 5 campaigns has had the largest role',
      'what\'s the win rate for low vs high engagement',
      'how has my data changed since past 30 days'
    ];
    
    const isCurrentPredefined = predefinedQuestions.some(q => 
      currentMessage.toLowerCase().includes(q.toLowerCase().substring(0, 20))
    );
    
    if (isCurrentPredefined && lastTopic === 'sales') {
      return true; // Predefined questions should start fresh after sales topics
    }
    
    return false;
  }
  
  private getMessageTopic(message: string, topicKeywords: any): string | null {
    let maxMatches = 0;
    let detectedTopic = null;
    
    for (const [topic, keywords] of Object.entries(topicKeywords)) {
      const matches = (keywords as string[]).filter(keyword => 
        message.includes(keyword)
      ).length;
      
      if (matches > maxMatches) {
        maxMatches = matches;
        detectedTopic = topic;
      }
    }
    
    return maxMatches > 0 ? detectedTopic : null;
  }

  private isConnectionError(errorMessage: string): boolean {
    if (!errorMessage) return false;
    
    const connectionErrorPatterns = [
      'terminated connection',
      'connection lost',
      'connection closed',
      'network error',
      'Unable to perform operation using terminated connection'
    ];
    
    const lowerErrorMessage = errorMessage.toLowerCase();
    return connectionErrorPatterns.some(pattern => 
      lowerErrorMessage.includes(pattern.toLowerCase())
    );
  }
}
