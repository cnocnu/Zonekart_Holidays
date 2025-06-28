
import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, X, Minimize2 } from "lucide-react";
import TravelChatbot from './TravelChatbot';

const FloatingChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    setIsMinimized(false);
  };

  const minimizeChat = () => {
    setIsMinimized(true);
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <Button
          onClick={toggleChat}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-zonekart-blue to-zonekart-coral hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          size="sm"
        >
          <MessageCircle className="h-6 w-6 text-white" />
        </Button>
      )}

      {/* Chat Widget */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 z-50 w-96 h-[500px] shadow-2xl border-2 border-zonekart-blue/20">
          <div className="flex items-center justify-between p-3 bg-gradient-to-r from-zonekart-blue to-zonekart-coral text-white rounded-t-lg">
            <h3 className="font-semibold text-sm">AI Travel Assistant</h3>
            <div className="flex gap-1">
              <Button
                onClick={minimizeChat}
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 text-white hover:bg-white/20"
              >
                <Minimize2 className="h-3 w-3" />
              </Button>
              <Button
                onClick={toggleChat}
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 text-white hover:bg-white/20"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
          
          {!isMinimized && (
            <CardContent className="p-0 h-[calc(100%-48px)]">
              <div className="h-full">
                <TravelChatbot />
              </div>
            </CardContent>
          )}
          
          {isMinimized && (
            <CardContent className="p-4 text-center">
              <p className="text-sm text-gray-600">Chat minimized</p>
              <Button
                onClick={() => setIsMinimized(false)}
                variant="outline"
                size="sm"
                className="mt-2"
              >
                Restore Chat
              </Button>
            </CardContent>
          )}
        </Card>
      )}
    </>
  );
};

export default FloatingChatWidget;
