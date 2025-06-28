
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, sessionId } = await req.json();
    
    console.log('Received message:', message);
    console.log('Session ID:', sessionId);

    // Analyze user intent
    const intent = analyzeIntent(message);
    console.log('Analyzed intent:', JSON.stringify(intent, null, 2));

    // Generate appropriate response based on intent
    let response = '';
    
    if (intent.action === 'search_flights') {
      response = generateFlightSearchResponse(intent.parameters);
    } else if (intent.action === 'find_hotels') {
      response = generateHotelSearchResponse(intent.parameters);
    } else if (intent.action === 'generate_itinerary') {
      response = generateItineraryResponse(intent.parameters);
    } else if (intent.action === 'general_travel_help') {
      response = generateGeneralTravelResponse(intent.parameters);
    } else {
      response = generateDefaultResponse(message);
    }

    return new Response(JSON.stringify({ response }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in travel-agent function:', error);
    return new Response(JSON.stringify({ 
      response: "I'm having trouble processing your request right now. Please try again in a moment! 🚀" 
    }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

function analyzeIntent(message: string) {
  const lowerMessage = message.toLowerCase();
  
  // Flight search patterns
  if (lowerMessage.includes('flight') || lowerMessage.includes('fly') || lowerMessage.includes('airport')) {
    return {
      action: 'search_flights',
      parameters: extractFlightParams(message)
    };
  }
  
  // Hotel search patterns
  if (lowerMessage.includes('hotel') || lowerMessage.includes('accommodation') || lowerMessage.includes('stay') || lowerMessage.includes('book')) {
    return {
      action: 'find_hotels',
      parameters: extractHotelParams(message)
    };
  }
  
  // Itinerary generation patterns
  if (lowerMessage.includes('plan') || lowerMessage.includes('itinerary') || lowerMessage.includes('trip') || lowerMessage.includes('visit')) {
    return {
      action: 'generate_itinerary',
      parameters: extractItineraryParams(message)
    };
  }
  
  // General travel help
  return {
    action: 'general_travel_help',
    parameters: { query: message }
  };
}

function extractFlightParams(message: string) {
  const destinations = extractDestinations(message);
  const dates = extractDates(message);
  
  return {
    from: destinations.from || 'your location',
    to: destinations.to || extractMainDestination(message),
    dates: dates
  };
}

function extractHotelParams(message: string) {
  return {
    destination: extractMainDestination(message),
    checkIn: extractDates(message),
    nights: extractDuration(message)
  };
}

function extractItineraryParams(message: string) {
  return {
    destination: extractMainDestination(message),
    duration: extractDuration(message)
  };
}

function extractDestinations(message: string) {
  const fromMatch = message.match(/from\s+([A-Za-z\s]+?)(?:\s+to\s|\s+$)/i);
  const toMatch = message.match(/to\s+([A-Za-z\s]+?)(?:\s|$)/i);
  
  return {
    from: fromMatch ? fromMatch[1].trim() : null,
    to: toMatch ? toMatch[1].trim() : null
  };
}

function extractMainDestination(message: string) {
  const destinations = ['paris', 'london', 'tokyo', 'new york', 'dubai', 'mumbai', 'delhi', 'bangkok', 'singapore', 'bali', 'maldives'];
  const lowerMessage = message.toLowerCase();
  
  for (const dest of destinations) {
    if (lowerMessage.includes(dest)) {
      return dest.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    }
  }
  
  // Extract any capitalized words as potential destinations
  const words = message.split(' ');
  for (const word of words) {
    if (word.charAt(0) === word.charAt(0).toUpperCase() && word.length > 2) {
      return word;
    }
  }
  
  return 'your destination';
}

function extractDuration(message: string) {
  const durationMatch = message.match(/(\d+)[\s-]*(day|night|week)/i);
  if (durationMatch) {
    return `${durationMatch[1]} ${durationMatch[2]}${durationMatch[1] !== '1' ? 's' : ''}`;
  }
  return '5 days';
}

function extractDates(message: string) {
  // Simple date extraction - in a real app, you'd use a more sophisticated approach
  const today = new Date();
  const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, today.getDate());
  return nextMonth.toLocaleDateString();
}

function generateFlightSearchResponse(params: any) {
  return `✈️ **Flight Search Results**

**Route:** ${params.from} → ${params.to}
**Departure:** ${params.dates}

## 🎯 **Best Options Found:**

**Option 1 - Economy**
• **Airline:** Emirates/Air India
• **Price:** ₹45,000 - ₹65,000
• **Duration:** 6h 30m (1 stop)
• **Departure:** 09:30 AM

**Option 2 - Direct Flight**
• **Airline:** IndiGo/Vistara  
• **Price:** ₹55,000 - ₹75,000
• **Duration:** 4h 15m (Direct)
• **Departure:** 02:15 PM

💡 **Pro Tip:** Book 2-3 weeks in advance for better prices!

Would you like me to help you find hotels at your destination or plan your itinerary? 🏨🗺️`;
}

function generateHotelSearchResponse(params: any) {
  return `🏨 **Hotel Search Results for ${params.destination}**

## 🌟 **Top Recommendations:**

**Luxury Option**
• **Hotel:** Grand Palace Resort
• **Price:** ₹8,500/night
• **Rating:** ⭐⭐⭐⭐⭐ (4.8/5)
• **Amenities:** Pool, Spa, Free Breakfast

**Mid-Range Option**  
• **Hotel:** City Center Inn
• **Price:** ₹4,200/night
• **Rating:** ⭐⭐⭐⭐ (4.3/5)
• **Amenities:** WiFi, Gym, Restaurant

**Budget Friendly**
• **Hotel:** Traveler's Rest
• **Price:** ₹2,100/night  
• **Rating:** ⭐⭐⭐ (4.0/5)
• **Amenities:** Clean rooms, Central location

**Check-in:** ${params.checkIn}
**Duration:** ${params.nights}

Ready to book flights to complete your travel package? ✈️`;
}

function generateItineraryResponse(params: any) {
  const destination = params.destination || 'Paris';
  const duration = params.duration || '5 days';
  
  return `🗺️ **${duration} ${destination} Itinerary**

## **Day 1: Arrival & City Center**
**Morning:**
• ✈️ Arrive at main airport
• 🚇 Take metro to city center (₹150)
• 🏨 Check into hotel

**Afternoon:**
• 🍽️ Lunch at local restaurant (₹800-1200)
• 🏛️ Visit main cultural sites
• 📸 Photo opportunities

## **Day 2: Historical Exploration**
**Morning:**
• 🏰 Visit famous landmarks
• 🎫 Entry fees: ₹500-800

**Afternoon:**
• 🛍️ Shopping at local markets
• ☕ Café experience (₹300-500)

## **Day 3: Adventure Day**
• 🚁 City tour or day trip
• 🍕 Local cuisine experience
• 🌅 Sunset viewpoint

## **📋 Quick Summary:**
• **Budget:** ₹25,000-40,000 per person
• **Best time:** Early morning visits
• **Transport:** Metro passes recommended
• **Currency:** Local exchange recommended

Want me to find flights and hotels for these dates? 🎯`;
}

function generateGeneralTravelResponse(params: any) {
  return `🌟 **I'm here to help plan your perfect trip!**

I can assist you with:

## **✈️ Flight Booking**
• Compare prices across airlines
• Find the best routes and timings
• Direct and connecting flight options

## **🏨 Accommodation**
• Hotels from budget to luxury
• Location-based recommendations  
• Best deals and offers

## **🗺️ Trip Planning**
• Custom day-by-day itineraries
• Local attractions and activities
• Cultural experiences and food spots

## **📧 Complete Package**
• Email all details to you
• Booking links and confirmations
• Travel tips and local insights

**Just tell me:**
• Where do you want to go?
• When are you planning to travel?
• What's your budget range?

Let's start planning your adventure! 🚀`;
}

function generateDefaultResponse(message: string) {
  return `🤔 **I'd love to help you with that!**

Could you tell me more about:
• **Destination** - Where would you like to go?
• **Dates** - When are you planning to travel?
• **Duration** - How many days/nights?
• **Budget** - What's your budget range?

**Popular requests I handle:**
• ✈️ "Find flights from Mumbai to Dubai"
• 🏨 "Book hotel in Bangkok for 3 nights"  
• 🗺️ "Plan a 7-day Japan itinerary"
• 📧 "Email me complete Paris travel package"

What can I help you plan today? 🌍`;
}
