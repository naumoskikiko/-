
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Company from "./pages/Company";
import Admin from "./pages/Admin";
import ProductDetail from "./pages/ProductDetail";
import PipesCategory from "./pages/PipesCategory";
import FaucetsCategory from "./pages/FaucetsCategory";
import FittingsCategory from "./pages/FittingsCategory";
import WaterHeatersCategory from "./pages/WaterHeatersCategory";
import SanitaryWareCategory from "./pages/SanitaryWareCategory";
import TilesLaminatesCategory from "./pages/TilesLaminatesCategory";
import AccessoriesCategory from "./pages/AccessoriesCategory";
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
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/company" element={<Company />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/category/pipes" element={<PipesCategory />} />
          <Route path="/category/faucets" element={<FaucetsCategory />} />
          <Route path="/category/fittings" element={<FittingsCategory />} />
          <Route path="/category/water-heaters" element={<WaterHeatersCategory />} />
          <Route path="/category/sanitary-ware" element={<SanitaryWareCategory />} />
          <Route path="/category/tiles-laminates" element={<TilesLaminatesCategory />} />
          <Route path="/category/accessories" element={<AccessoriesCategory />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
