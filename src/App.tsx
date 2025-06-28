
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Contact from "./pages/Contact";
import CountryDetail from "./pages/CountryDetail";
import CountryPackages from "./pages/CountryPackages";
import CountryPackageDetail from "./pages/CountryPackageDetail";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminCountryPackages from "./pages/AdminCountryPackages";
import AdminCustomerImages from "./pages/AdminCustomerImages";
import AITravel from "./pages/AITravel";
import FloatingChatWidget from "./components/ai-travel/FloatingChatWidget";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/countries/:countryName" element={<CountryDetail />} />
          <Route path="/packages" element={<CountryPackages />} />
          <Route path="/packages/:packageId" element={<CountryPackageDetail />} />
          <Route path="/ai-travel" element={<AITravel />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/packages" element={<AdminCountryPackages />} />
          <Route path="/admin/images" element={<AdminCustomerImages />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <FloatingChatWidget />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
