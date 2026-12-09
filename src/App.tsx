import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import Upgrade from "./pages/Upgrade";
import ProgramaIndicacao from "./pages/ProgramaIndicacao";
import MassaruEmoto from "./pages/MassaruEmoto";
import MassaruEmotoHistoria from "./pages/MassaruEmotoHistoria";
import FiltroDeBarro from "./pages/FiltroDeBarro";
import Terracota from "./pages/Terracota";
import ComunidadeAcqualive from "./pages/ComunidadeAcqualive";
import ApresentacaoComunidade from "./pages/ApresentacaoComunidade";
import IndicaPDF from "./pages/IndicaPDF";
import IndicaClub from "./pages/IndicaClub";
import EmailTemplates from "./pages/EmailTemplates";
import EmailRefilTemplates from "./pages/EmailRefilTemplates";
import BlogTemplates from "./pages/BlogTemplates";
import EmailsFranquias from "./pages/EmailsFranquias";
import IndicaAcqualive2026 from "./pages/IndicaAcqualive2026";
import DayanSiebra from "./pages/DayanSiebra";
import FernandoBeteti from "./pages/FernandoBeteti";
import ShowerCare from "./pages/ShowerCare";
import CalculadoraAcqualive from "./pages/CalculadoraAcqualive";
import CleanCare from "./pages/CleanCare";
import CalculadoraAcqualiveResultados from "./pages/CalculadoraAcqualiveResultados";
import Demandas from "./pages/Demandas";
import FunilCalculadora from "./pages/FunilCalculadora";
import DemandasSolicitadas from "./pages/DemandasSolicitadas";
import EbookQuantidadeAgua from "./pages/EbookQuantidadeAgua";
import MidiaKit from "./pages/MidiaKit";
import ParceriasCafe from "./pages/ParceriasCafe";
import Acqualive1000Dias from "./pages/Acqualive1000Dias";
import EmailMaeNutrida from "./pages/EmailMaeNutrida";
import MapaSolo from "./pages/MapaSolo";
import AdminFranqueados from "./pages/AdminFranqueados";
import AcqualiveEmpresas from "./pages/AcqualiveEmpresas";
import OldEmpresas from "./pages/OldEmpresas";
import PortalCientifico from "./pages/PortalCientifico";
import EstudoDraJuliana from "./pages/EstudoDraJuliana";
import Links from "./pages/Links";
import AguaLimpa from "./pages/AguaLimpa";
import AguaLimpaFalarSerio from "./pages/AguaLimpaFalarSerio";
import AguaLimpaPh from "./pages/AguaLimpaPh";
import NotFound from "./pages/NotFound";
import SaoPaulo from "./pages/SaoPaulo";
import BlackFriday from "./pages/BlackFriday";
import BlackTerracota from "./pages/BlackTerracota";
import BlackPremium from "./pages/BlackPremium";
import Guarida from "./pages/Guarida";
import Imobiliaria from "./pages/Imobiliaria";
import Sindicos from "./pages/Sindicos";
import Restaurantes from "./pages/Restaurantes";
import RouteSeo from "./components/RouteSeo";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <RouteSeo />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/upgrade" element={<Upgrade />} />
            <Route path="/sao-paulo" element={<SaoPaulo />} />
            <Route path="/programa-de-indicacao" element={<ProgramaIndicacao />} />
            <Route path="/massaru-emoto" element={<MassaruEmoto />} />
            <Route path="/massaru-emoto-historia" element={<MassaruEmotoHistoria />} />
            <Route path="/filtro-de-barro" element={<FiltroDeBarro />} />
            <Route path="/terracota" element={<Terracota />} />
            <Route path="/comunidade-acqualive" element={<ComunidadeAcqualive />} />
            <Route path="/apresentacao-comunidade-projeto" element={<ApresentacaoComunidade />} />
            <Route path="/indica-pdf" element={<IndicaPDF />} />
            <Route path="/indica-club" element={<IndicaClub />} />
            <Route path="/email-templates" element={<EmailTemplates />} />
            <Route path="/email-refil" element={<EmailRefilTemplates />} />
            <Route path="/blog-templates" element={<BlogTemplates />} />
            <Route path="/emails-franquias" element={<EmailsFranquias />} />
            <Route path="/indica-acqualive-2026" element={<IndicaAcqualive2026 />} />
            <Route path="/indicado-acqualive" element={<IndicaAcqualive2026 />} />
            <Route path="/dayan-siebra" element={<DayanSiebra />} />
            <Route path="/fernando-beteti" element={<FernandoBeteti />} />
            <Route path="/acqualive-shower" element={<ShowerCare />} />
            <Route path="/clean-care" element={<CleanCare />} />
            <Route path="/calculadora-acqualive" element={<CalculadoraAcqualive />} />
            <Route path="/calculadora-acqualive-resultados" element={<CalculadoraAcqualiveResultados />} />
            <Route path="/demandas" element={<Demandas />} />
            <Route path="/funil-calculadora" element={<FunilCalculadora />} />
            <Route path="/demandas-solicitadas" element={<DemandasSolicitadas />} />
            <Route path="/ebook-quantidade-agua" element={<EbookQuantidadeAgua />} />
            <Route path="/midia-kit" element={<MidiaKit />} />
            <Route path="/midia-kit/:slug" element={<MidiaKit />} />
            <Route path="/parcerias-cafe" element={<ParceriasCafe />} />
            <Route path="/1000-dias" element={<Acqualive1000Dias />} />
            <Route path="/acqualive1000dias" element={<Acqualive1000Dias />} />
            <Route path="/email-mae-nutrida" element={<EmailMaeNutrida />} />
            <Route path="/franquias-solo" element={<MapaSolo />} />
            <Route path="/mapa-solo" element={<Navigate to="/franquias-solo" replace />} />
            <Route path="/acqualive-empresas" element={<AcqualiveEmpresas />} />
            <Route path="/acqualive-duo-empresas" element={<OldEmpresas />} />
            <Route path="/old-empresas" element={<Navigate to="/acqualive-duo-empresas" replace />} />
            <Route path="/portal-cientifico" element={<PortalCientifico />} />
            <Route path="/agua-alcalina-inflamacao" element={<EstudoDraJuliana />} />
            <Route path="/agua-alcalina-estudo-cientifico" element={<Navigate to="/agua-alcalina-inflamacao" replace />} />
            <Route path="/estudo-dra-juliana" element={<Navigate to="/agua-alcalina-inflamacao" replace />} />
            <Route path="/link" element={<Links />} />
            <Route path="/links" element={<Navigate to="/link" replace />} />
            <Route path="/agua-limpa" element={<AguaLimpa />} />
            <Route path="/agua-limpa-falar-serio" element={<AguaLimpaFalarSerio />} />
            <Route path="/agua-limpa-nagle" element={<Navigate to="/agua-limpa-falar-serio" replace />} />
            <Route path="/agua-limpa-ph" element={<AguaLimpaPh />} />
            <Route path="/black-friday-26" element={<BlackFriday />} />
            <Route path="/black-terracota-26" element={<BlackTerracota />} />
            <Route path="/black-premium-26" element={<BlackPremium />} />
            <Route path="/guarida" element={<Guarida />} />
            <Route path="/imobiliaria" element={<Imobiliaria />} />
            <Route path="/sindicos" element={<Sindicos />} />
            <Route path="/restaurantes" element={<Restaurantes />} />
            <Route path="/black-refis-26" element={<Navigate to="/black-friday-26" replace />} />
            <Route path="/admin/franqueados" element={<AdminFranqueados />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
