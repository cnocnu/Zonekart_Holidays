
import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Bot, User, Plane } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const TravelChatbot = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    initializeSession();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const initializeSession = async () => {
    try {
      // Create a unique user ID with timestamp to ensure uniqueness
      const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      const { data: session, error } = await supabase
        .from('chat_sessions')
        .insert({
          user_id: userId,
          session_name: `Travel Chat ${new Date().toLocaleString()}`
        })
        .select()
        .single();

      if (error) throw error;
      
      setSessionId(session.id);
      console.log('Session initialized:', session.id);
      
      const welcomeMessage: Message = {
        id: `welcome_${Date.now()}`,
        role: 'assistant',
        content: `🌟 **Welcome to ZoneKart AI Travel Assistant!**

I can help you with:
• ✈️ **Flight searches** - Find the best deals
• 🏨 **Hotel bookings** - Perfect accommodations  
• 🗺️ **Custom itineraries** - Day-by-day plans
• 📧 **Email delivery** - Get everything sent to you

Just tell me where you'd like to go and I'll handle the rest! 🚀`,
        timestamp: new Date()
      };
      
      setMessages([welcomeMessage]);
    } catch (error) {
      console.error('Error initializing session:', error);
      toast({
        title: "Connection Error",
        description: "Failed to start chat session. Please refresh the page.",
        variant: "destructive",
      });
    }
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading || !sessionId) return;

    const userMessage: Message = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: inputMessage.trim(),
      timestamp: new Date()
    };

    console.log('Sending message:', userMessage.content);
    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputMessage.trim();
    setInputMessage('');
    setIsLoading(true);

    try {
      // Add timestamp to ensure unique requests
      const requestPayload = {
        message: currentInput,
        sessionId: sessionId,
        timestamp: Date.now(),
        messageId: userMessage.id
      };

      console.log('Request payload:', requestPayload);

      const { data, error } = await supabase.functions.invoke('travel-agent', {
        body: requestPayload
      });

      if (error) {
        console.error('Supabase function error:', error);
        throw error;
      }

      console.log('Response received:', data);

      const assistantMessage: Message = {
        id: `assistant_${Date.now()}`,
        role: 'assistant',
        content: data.response || "I apologize, but I didn't receive a proper response. Please try again.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: "Message Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
      
      const errorMessage: Message = {
        id: `error_${Date.now()}`,
        role: 'assistant',
        content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatMessage = (content: string) => {
    // Convert markdown-style formatting to HTML
    let formatted = content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/### (.*?)(\n|$)/g, '<h3 class="text-lg font-semibold mt-4 mb-2 text-zonekart-blue">$1</h3>')
      .replace(/## (.*?)(\n|$)/g, '<h2 class="text-xl font-bold mt-4 mb-3 text-zonekart-blue">$1</h2>')
      .replace(/# (.*?)(\n|$)/g, '<h1 class="text-2xl font-bold mt-4 mb-3 text-zonekart-blue">$1</h1>')
      .replace(/• (.*?)(\n|$)/g, '<div class="flex items-start gap-2 my-1"><span class="text-zonekart-coral">•</span><span>$1</span></div>')
      .replace(/- (.*?)(\n|$)/g, '<div class="flex items-start gap-2 my-1"><span class="text-zonekart-coral">-</span><span>$1</span></div>')
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>');
    
    return formatted;
  };

  return (
    <div className="w-full h-full flex flex-col">
      <Card className="flex-1 flex flex-col max-h-[600px]">
        <CardHeader className="border-b bg-gradient-to-r from-zonekart-blue to-zonekart-coral text-white py-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Plane className="h-5 w-5" />
            AI Travel Assistant
            <Bot className="h-4 w-4" />
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {message.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-full bg-zonekart-blue flex items-center justify-center flex-shrink-0">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                  )}
                  
                  <div
                    className={`max-w-[85%] rounded-lg px-4 py-3 ${
                      message.role === 'user'
                        ? 'bg-zonekart-blue text-white'
                        : 'bg-gray-50 text-gray-800 border'
                    }`}
                  >
                    <div 
                      className="text-sm leading-relaxed"
                      dangerouslySetInnerHTML={{ 
                        __html: message.role === 'assistant' 
                          ? formatMessage(message.content) 
                          : message.content 
                      }}
                    />
                    <div className={`text-xs mt-2 ${
                      message.role === 'user' ? 'text-white/70' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                  
                  {message.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-zonekart-coral flex items-center justify-center flex-shrink-0">
                      <User className="h-4 w-4 text-white" />
                    </div>
                  )}
                </div>
              ))}
              
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-full bg-zonekart-blue flex items-center justify-center">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-gray-50 rounded-lg px-4 py-3 border">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-zonekart-blue rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-zonekart-blue rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-zonekart-blue rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div ref={messagesEndRef} />
          </ScrollArea>
          
          <div className="border-t p-4 bg-white">
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about your next adventure..."
                disabled={isLoading}
                className="flex-1"
              />
              <Button
                onClick={sendMessage}
                disabled={isLoading || !inputMessage.trim()}
                className="bg-zonekart-blue hover:bg-zonekart-blue/90"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              💡 Try: "Plan a 5-day trip to Paris" or "Find flights from Mumbai to Dubai"
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TravelChatbot;
