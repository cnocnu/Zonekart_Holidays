
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface TravelRequest {
  destination?: string;
  departure_city?: string;
  travel_dates?: any;
  travelers_count?: number;
  budget_range?: string;
  preferences?: any;
}

class TravelAgent {
  private openaiKey: string;
  private serpApiKey: string;
  private sendgridKey: string;
  private supabase: any;

  constructor(openaiKey: string, serpApiKey: string, sendgridKey: string, supabase: any) {
    this.openaiKey = openaiKey;
    this.serpApiKey = serpApiKey;
    this.sendgridKey = sendgridKey;
    this.supabase = supabase;
  }

  async processMessage(sessionId: string, userMessage: string, conversationHistory: ChatMessage[]): Promise<string> {
    try {
      // Analyze user intent using OpenAI
      const intent = await this.analyzeIntent(userMessage, conversationHistory);
      console.log('Analyzed intent:', intent);

      // Route to appropriate tool based on intent
      switch (intent.action) {
        case 'search_flights':
          return await this.searchFlights(sessionId, intent.parameters);
        case 'search_hotels':
          return await this.searchHotels(sessionId, intent.parameters);
        case 'generate_itinerary':
          return await this.generateItinerary(sessionId, intent.parameters);
        case 'send_email':
          return await this.sendItineraryEmail(sessionId, intent.parameters);
        case 'general_chat':
        default:
          return await this.generalTravelChat(userMessage, conversationHistory);
      }
    } catch (error) {
      console.error('Error processing message:', error);
      return "I apologize, but I encountered an error. Could you please try again?";
    }
  }

  private async analyzeIntent(message: string, history: ChatMessage[]): Promise<any> {
    const systemPrompt = `You are a travel agent assistant. Analyze the user's message and determine their intent.
    
    Respond with a JSON object containing:
    - action: one of ['search_flights', 'search_hotels', 'generate_itinerary', 'send_email', 'general_chat']
    - parameters: extracted travel details like destination, dates, travelers, etc.
    
    Recent conversation context: ${history.slice(-3).map(m => `${m.role}: ${m.content}`).join('\n')}
    
    User message: ${message}`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.openaiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ],
        temperature: 0.3,
      }),
    });

    const data = await response.json();
    try {
      return JSON.parse(data.choices[0].message.content);
    } catch {
      return { action: 'general_chat', parameters: {} };
    }
  }

  private async searchFlights(sessionId: string, params: any): Promise<string> {
    try {
      // Extract flight search parameters
      const { departure_city, destination, departure_date, return_date, travelers = 1 } = params;
      
      if (!departure_city || !destination) {
        return "I'd be happy to help you search for flights! Could you please provide your departure city and destination?";
      }

      // Use SerpAPI for flight search
      const searchUrl = `https://serpapi.com/search.json?engine=google_flights&departure_id=${encodeURIComponent(departure_city)}&arrival_id=${encodeURIComponent(destination)}&outbound_date=${departure_date || '2024-07-01'}&return_date=${return_date || '2024-07-07'}&adults=${travelers}&api_key=${this.serpApiKey}`;
      
      const response = await fetch(searchUrl);
      const flightData = await response.json();

      // Store flight results in travel request
      await this.updateTravelRequest(sessionId, {
        departure_city,
        destination,
        travel_dates: { departure_date, return_date },
        travelers_count: travelers,
        flight_results: flightData
      });

      // Format response
      if (flightData.best_flights && flightData.best_flights.length > 0) {
        const topFlights = flightData.best_flights.slice(0, 3);
        let response = `🛫 Here are the best flight options from ${departure_city} to ${destination}:\n\n`;
        
        topFlights.forEach((flight: any, index: number) => {
          response += `${index + 1}. **${flight.flights[0]?.airline || 'Airline'}**\n`;
          response += `   💰 Price: $${flight.price || 'N/A'}\n`;
          response += `   ⏱️ Duration: ${flight.total_duration || 'N/A'}\n`;
          response += `   🛫 Departure: ${flight.flights[0]?.departure_airport?.time || 'N/A'}\n`;
          response += `   🛬 Arrival: ${flight.flights[0]?.arrival_airport?.time || 'N/A'}\n\n`;
        });

        response += "Would you like me to search for hotels at your destination or help you plan your itinerary?";
        return response;
      } else {
        return `I searched for flights from ${departure_city} to ${destination}, but couldn't find specific results at the moment. This might be due to API limitations. Would you like me to help you plan your itinerary or search for hotels instead?`;
      }
    } catch (error) {
      console.error('Flight search error:', error);
      return "I encountered an issue searching for flights. Would you like me to help you with hotel recommendations or itinerary planning instead?";
    }
  }

  private async searchHotels(sessionId: string, params: any): Promise<string> {
    try {
      const { destination, check_in, check_out, guests = 2 } = params;
      
      if (!destination) {
        return "I'd love to help you find hotels! Could you please tell me your destination?";
      }

      // Use SerpAPI for hotel search
      const searchUrl = `https://serpapi.com/search.json?engine=google_hotels&q=${encodeURIComponent(destination + ' hotels')}&check_in_date=${check_in || '2024-07-01'}&check_out_date=${check_out || '2024-07-03'}&adults=${guests}&api_key=${this.serpApiKey}`;
      
      const response = await fetch(searchUrl);
      const hotelData = await response.json();

      // Store hotel results
      await this.updateTravelRequest(sessionId, {
        destination,
        travel_dates: { check_in, check_out },
        hotel_results: hotelData
      });

      // Format response
      if (hotelData.properties && hotelData.properties.length > 0) {
        const topHotels = hotelData.properties.slice(0, 3);
        let response = `🏨 Here are great hotel options in ${destination}:\n\n`;
        
        topHotels.forEach((hotel: any, index: number) => {
          response += `${index + 1}. **${hotel.name || 'Hotel'}**\n`;
          response += `   ⭐ Rating: ${hotel.overall_rating || 'N/A'}/5\n`;
          response += `   💰 Price: $${hotel.rate_per_night?.lowest || 'N/A'}/night\n`;
          response += `   📍 ${hotel.neighborhood || hotel.district || 'Great location'}\n\n`;
        });

        response += "Would you like me to create a complete itinerary for your trip?";
        return response;
      } else {
        return `I searched for hotels in ${destination}, but couldn't retrieve specific results at the moment. Would you like me to create a general itinerary for your destination instead?`;
      }
    } catch (error) {
      console.error('Hotel search error:', error);
      return "I had trouble searching for hotels. Let me help you create an itinerary for your destination instead!";
    }
  }

  private async generateItinerary(sessionId: string, params: any): Promise<string> {
    try {
      const { destination, duration = '3 days', interests, budget } = params;
      
      if (!destination) {
        return "I'd be happy to create an itinerary for you! What destination are you planning to visit?";
      }

      // Get existing travel request data
      const { data: travelRequest } = await this.supabase
        .from('travel_requests')
        .select('*')
        .eq('session_id', sessionId)
        .single();

      const itineraryPrompt = `Create a detailed ${duration} travel itinerary for ${destination}.
      ${interests ? `Focus on: ${interests}` : ''}
      ${budget ? `Budget consideration: ${budget}` : ''}
      
      Include:
      - Daily activities and attractions
      - Restaurant recommendations
      - Transportation tips
      - Estimated costs
      - Best times to visit attractions
      
      Format as a day-by-day guide.`;

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.openaiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'You are an expert travel planner. Create detailed, practical itineraries.' },
            { role: 'user', content: itineraryPrompt }
          ],
          temperature: 0.7,
        }),
      });

      const data = await response.json();
      const itinerary = data.choices[0].message.content;

      // Store itinerary
      await this.updateTravelRequest(sessionId, {
        destination,
        itinerary: { content: itinerary, duration, interests, budget },
        status: 'completed'
      });

      return `🗺️ **Your ${destination} Itinerary**\n\n${itinerary}\n\n✉️ Would you like me to email this itinerary to you?`;
    } catch (error) {
      console.error('Itinerary generation error:', error);
      return "I had trouble generating your itinerary. Could you please try again with your destination and preferences?";
    }
  }

  private async sendItineraryEmail(sessionId: string, params: any): Promise<string> {
    try {
      const { email } = params;
      
      if (!email) {
        return "I'd be happy to email your itinerary! Could you please provide your email address?";
      }

      // Get travel request with itinerary
      const { data: travelRequest } = await this.supabase
        .from('travel_requests')
        .select('*')
        .eq('session_id', sessionId)
        .single();

      if (!travelRequest?.itinerary?.content) {
        return "I don't have an itinerary ready to send. Would you like me to create one first?";
      }

      // Send email using SendGrid
      const emailData = {
        personalizations: [{
          to: [{ email: email }],
          subject: `Your ${travelRequest.destination || 'Travel'} Itinerary from ZoneKart Adventures`
        }],
        from: { email: 'noreply@zonekart.com', name: 'ZoneKart Adventures AI' },
        content: [{
          type: 'text/html',
          value: `
            <h2>Your Personalized Travel Itinerary</h2>
            <p>Hello! Here's your custom itinerary generated by ZoneKart Adventures AI:</p>
            <div style="white-space: pre-line; font-family: Arial, sans-serif; line-height: 1.6;">
              ${travelRequest.itinerary.content.replace(/\n/g, '<br>')}
            </div>
            <p><strong>Happy travels!</strong><br>ZoneKart Adventures AI Team</p>
          `
        }]
      };

      const emailResponse = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.sendgridKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailData),
      });

      if (emailResponse.ok) {
        return `📧 Perfect! I've sent your ${travelRequest.destination || 'travel'} itinerary to ${email}. Check your inbox!`;
      } else {
        return "I had trouble sending the email. Could you please verify your email address and try again?";
      }
    } catch (error) {
      console.error('Email sending error:', error);
      return "I encountered an issue sending the email. Please try again later.";
    }
  }

  private async generalTravelChat(message: string, history: ChatMessage[]): Promise<string> {
    try {
      const systemPrompt = `You are a helpful AI travel assistant for ZoneKart Adventures. You help users plan trips, find flights and hotels, and create itineraries.
      
      You can:
      - Search for flights and hotels
      - Generate detailed itineraries
      - Send itineraries via email
      - Provide travel advice and recommendations
      
      Be friendly, helpful, and encourage users to use your travel planning capabilities.`;

      const messages = [
        { role: 'system', content: systemPrompt },
        ...history.slice(-5),
        { role: 'user', content: message }
      ];

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.openaiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages,
          temperature: 0.7,
        }),
      });

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('General chat error:', error);
      return "Hello! I'm your AI travel assistant. I can help you search for flights, find hotels, create itineraries, and send them to your email. What would you like to plan today?";
    }
  }

  private async updateTravelRequest(sessionId: string, updates: Partial<TravelRequest>) {
    try {
      const { data: existing } = await this.supabase
        .from('travel_requests')
        .select('*')
        .eq('session_id', sessionId)
        .single();

      if (existing) {
        await this.supabase
          .from('travel_requests')
          .update({ ...updates, updated_at: new Date().toISOString() })
          .eq('session_id', sessionId);
      } else {
        await this.supabase
          .from('travel_requests')
          .insert({ session_id: sessionId, ...updates });
      }
    } catch (error) {
      console.error('Error updating travel request:', error);
    }
  }
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, sessionId } = await req.json();

    if (!message || !sessionId) {
      return new Response(JSON.stringify({ error: 'Message and sessionId are required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Initialize Supabase client
    const supabaseUrl = 'https://rozsvpooqezlhltxszxp.supabase.co';
    const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvenN2cG9vcWV6bGhsdHhzenhwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDU5MTQ3NTEsImV4cCI6MjA2MTQ5MDc1MX0.ILcJSgxJZSNZO6jXnTKozAhCguVkNA8GsVtpVN093Xw';
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get API keys from Supabase secrets
    const openaiKey = Deno.env.get('OPENAI_API_KEY');
    const serpApiKey = Deno.env.get('SERPAPI_API_KEY');
    const sendgridKey = Deno.env.get('SENDGRID_API_KEY');

    if (!openaiKey || !serpApiKey || !sendgridKey) {
      return new Response(JSON.stringify({ error: 'API keys not configured' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Save user message
    await supabase.from('chat_messages').insert({
      session_id: sessionId,
      role: 'user',
      content: message,
    });

    // Get conversation history
    const { data: history } = await supabase
      .from('chat_messages')
      .select('role, content')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true })
      .limit(10);

    // Initialize travel agent
    const agent = new TravelAgent(openaiKey, serpApiKey, sendgridKey, supabase);
    
    // Process message
    const response = await agent.processMessage(sessionId, message, history || []);

    // Save assistant response
    await supabase.from('chat_messages').insert({
      session_id: sessionId,
      role: 'assistant',
      content: response,
    });

    return new Response(JSON.stringify({ response }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in travel-agent function:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
