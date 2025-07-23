
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminCountryPackages from "./pages/AdminCountryPackages";
import AdminCustomerImages from "./pages/AdminCustomerImages";
import CountryPackages from "./pages/CountryPackages";
import CountryPackageDetail from "./pages/CountryPackageDetail";
import CountryDetail from "./pages/CountryDetail";
import Contact from "./pages/Contact";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/country-packages" element={<AdminCountryPackages />} />
          <Route path="/admin/customer-images" element={<AdminCustomerImages />} />
          <Route path="/countries" element={<CountryPackages />} />
          <Route path="/countries/:id" element={<CountryPackageDetail />} />
          <Route path="/country/:name" element={<CountryDetail />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
