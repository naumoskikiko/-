
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Company from "./pages/Company";
import Blog from "./pages/Blog";
import ProductDetail from "./pages/ProductDetail";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import PipesCategory from "./pages/PipesCategory";
import FittingsCategory from "./pages/FittingsCategory";
import FaucetsCategory from "./pages/FaucetsCategory";
import WaterHeatersCategory from "./pages/WaterHeatersCategory";
import SanitaryWareCategory from "./pages/SanitaryWareCategory";
import TilesCategory from "./pages/TilesCategory";
import LaminatesCategory from "./pages/LaminatesCategory";
import TilesLaminatesCategory from "./pages/TilesLaminatesCategory";
import AccessoriesCategory from "./pages/AccessoriesCategory";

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
          <Route path="/blog" element={<Blog />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/category/pipes" element={<PipesCategory />} />
          <Route path="/category/fittings" element={<FittingsCategory />} />
          <Route path="/category/faucets" element={<FaucetsCategory />} />
          <Route path="/category/water-heaters" element={<WaterHeatersCategory />} />
          <Route path="/category/sanitary-ware" element={<SanitaryWareCategory />} />
          <Route path="/category/tiles" element={<TilesCategory />} />
          <Route path="/category/laminates" element={<LaminatesCategory />} />
          <Route path="/category/tiles-laminates" element={<TilesLaminatesCategory />} />
          <Route path="/category/accessories" element={<AccessoriesCategory />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
