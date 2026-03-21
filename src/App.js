import "./App.css";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Header from "./component/header";
import Footer from "./component/footer";
import Dashboard from "./component/dashboard";
import { Provider, useSelector } from "react-redux";
import { store } from "./redux/store";
import "../src/i18n";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Sports from "./pages/sports";
import RTIInformation from "./pages/rTIInformation";
import FAQsAyushman from "./pages/faqsAyushman";
import FAQs from "./pages/faqs";
import WARB from "./pages/warb";
import ARWWA from "./pages/arwwa";
import ARGIS from "./pages/argis";
import ARESA from "./pages/aresa";
import OrganisationalStructure from "./pages/organisationalStructure";
import DirectorGenerals from "./pages/directorGenerals";
import History from "./pages/history";
import News from "./pages/news";
import About from "./pages/about";
import FeaturedPhotos from "./pages/featuredPhotos";
import FeaturedVideos from "./pages/featuredVideos";
import Commanders from "./pages/commanders";
import HonoursAndAwards from "./pages/honoursAndAwards";
import Contact from "./pages/contact";
import CaptchaPage from "./pages/captchaPage";
import ArPoliciesAndActs from "./pages/arPoliciesAndActs";
import HonoursAndAwards2 from "./pages/honoursAndAwards2";
import { useEffect, useState } from "react";
import LoadingScreen from "./component/commonLoading";
import DGSection from "./pages/dgSection";
import ARNews from "./pages/arNews";
import LatestPublications from "./pages/latestPublications";
import DhaiMoorti from "./pages/dhaiMurti";
import SiteMap from "./pages/siteMap";
import PublicCooperation from "./pages/publicCooperation";
import VendorPresentation from "./pages/vendorPresentation";
import JoinAssamRifles from "./pages/joinAssamRifles";
import VisitorTracker from "./component/visitTracker";
import ComingSoon from "./pages/commingSoon";
import IGARSouth from "./pages/IgarSouth";
import IGARNorth from "./pages/IgArNorth";
import IGAREast from "./pages/IgArEast";
import HQDGAR from "./pages/HqDgAr";
import ARTC from "./pages/ARTC";
import RoleOfAR from "./pages/roleAR";
import ActAndRule from "./pages/actAndRule";
import OfficerHoldKeyPost from "./pages/officerHoldKeyPost";
import SpecialUnits from "./pages/specialUnits";
import MartyrGallery from "./pages/martyrGallery";
import OperationAchievement from "./pages/operationAchievement";
import CyberSecurity from "./pages/nationalCyberSecurity";
import ARRecruitmentsPDFViewer from "./pages/arRecruitmentPdfViewer";
import JankariPDFViewer from "./pages/jankariPdfViewer";
import ArRegulationPdfViewer from "./pages/ARRegulationViewer";
import PressReleaseDetails from "./pages/pressReleaseDetails";
import HarGharTiranga from "./pages/hargartiranga";
import WebsitePolicy from "./pages/websitePolicy";
import NewsPDFViewer from "./pages/newsPdfViewer";
import DisableInspect from "./component/DisableInspect";
import ShiroiPDFViewer from "./pages/siroiPdfViewer";
import ARInSportPDFViewer from "./pages/arInSportPdfViewer";
import OurHerosPDFViewer from "./pages/ourHerosPdfViewer";
import UserManualPDFViewer from "./pages/userManualPdfViewer";
import HospitalPDFViewer from "./pages/hospitalPdfViewer";

// const ProtectedRoute = ({ element }) => {
//   const isVerified = localStorage.getItem("captchaVerified") === "true";
//   const expiryTime = localStorage.getItem("captchaExpiry");

//   // Check if captcha is verified and not expired
//   const isCaptchaValid = () => {
//     if (!isVerified || !expiryTime) return false;

//     const now = new Date().getTime();
//     return now < parseInt(expiryTime);
//   };

//   return isCaptchaValid() ? element : <Navigate to="/captcha" />;
// };

function AppRoutes() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => setLoading(false), 2000); // fake delay for effect
    return () => clearTimeout(timeout);
  }, [location]);
  if (loading) return <LoadingScreen />;

  // const Layout = () => {
  //   return (
  //     <div className="app w-full">
  //       <Header />
  //       <Outlet />
  //       <Footer />
  //     </div>
  //   );
  // };
  return (
    <Routes>
      {/* <Route path="/captcha" element={<CaptchaPage />} /> */}
      {/* <Route path="/admin" element={<Layout />}>
        <Route index element={<AdminDashboard />}>
          <Route path="users" element={<Users />} />
        </Route>
      </Route> */}
      {/* Open */}
      <Route
        path="/"
        element={
          <div className="app w-full">
            <Header />
            <Dashboard />
            <Footer />
          </div>
        }
      />
      <Route
        path="/coming-soon"
        element={
          <div className="app w-full">
            <Header />
            <ComingSoon />
            <Footer />
          </div>
        }
      />
      <Route
        path="/honours-and-awards"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <HonoursAndAwards />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/honours-and-awards2"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <HonoursAndAwards2 />
            <Footer />
          </div>
          // }
          // />
        }
      />
      <Route
        path="/commanders"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <Commanders />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/featured-videos"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <FeaturedVideos />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/featured-photos"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <FeaturedPhotos />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/about"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <About />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/news"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <News />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/news-pdf-viewer/:id"
        element={
          <div className="app">
            <NewsPDFViewer />
          </div>
        }
      />
      <Route
        path="/latest-publications"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <LatestPublications />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/ar-news"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <ARNews />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/ar-recruitment-pdf-viewer/:id"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            {/* <Header /> */}
            <ARRecruitmentsPDFViewer />
            {/* <Footer /> */}
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/contact"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <Contact />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      {/* About-AR */}
      <Route
        path="/history"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <History />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/director-generals"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <DirectorGenerals />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/organisational-structure"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <OrganisationalStructure />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/role-ar"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <RoleOfAR />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/act-rule"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <ActAndRule />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/officer-key-post"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <OfficerHoldKeyPost />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/special-units"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <SpecialUnits />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/martyr-gallery"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <MartyrGallery />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/operation-achievement"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <OperationAchievement />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/cyber-security"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <CyberSecurity />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/jankariPdfViewer"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            {/* <Header /> */}
            <JankariPDFViewer />
            {/* <Footer /> */}
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/ar_regulation"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <ArRegulationPdfViewer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/siroi-pdf-viewer"
        element={
          <div className="app">
            <ShiroiPDFViewer />
          </div>
        }
      /><Route
        path="/ar-in-sport-pdf-viewer"
        element={
          <div className="app">
            <ARInSportPDFViewer />
          </div>
        }
      /><Route
        path="/hero-pdf-viewer"
        element={
          <div className="app">
            <OurHerosPDFViewer />
          </div>
        }
      /><Route
        path="/hospital-pdf-viewer"
        element={
          <div className="app">
            <HospitalPDFViewer />
          </div>
        }
      /><Route
        path="/user-manual-pdf-viewer"
        element={
          <div className="app">
            <UserManualPDFViewer />
          </div>
        }
      />
      <Route
        path="/press-release-deatials/:id"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            {/* <Header /> */}
            <PressReleaseDetails />
            {/* <Footer /> */}
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/hq-dgar"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <HQDGAR />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/har-gar-tiranga"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <HarGharTiranga />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/website-policy"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <WebsitePolicy />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/ig-east"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <IGAREast />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/ig-north"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <IGARNorth />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/ig-south"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <IGARSouth />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/artc"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <ARTC />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      {/* Organisations */}
      <Route
        path="/aresa"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <ARESA />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/argis"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <ARGIS />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/arwwa"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <ARWWA />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/warb"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <WARB />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/faqs"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <FAQs />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/faqs-ayushman"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <FAQsAyushman />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      {/* Publications */}
      <Route
        path="/ar-policies-and-acts"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <ArPoliciesAndActs />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/rti-information"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <RTIInformation />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/sports"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <Sports />
            <Footer />
          </div>
          //   }
          // />
        }
      />
      <Route
        path="/dg-section"
        // element={
        //   <ProtectedRoute
        element={
          <div className="app">
            <Header />
            <DGSection />
            <Footer />
          </div>
        }
        //   />
        // }
      />
      <Route
        path="/dhai-moorti"
        // element={
        //   <ProtectedRoute
        element={
          <div className="app">
            <Header />
            <DhaiMoorti />
            <Footer />
          </div>
        }
        //   />
        // }
      />
      <Route
        path="/site-map"
        // element={
        //   <ProtectedRoute
        element={
          <div className="app">
            <Header />
            <SiteMap />
            <Footer />
          </div>
        }
        //   />
        // }
      />
      <Route
        path="/public-support"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <PublicCooperation />
            <Footer />
          </div>
        }
        //   />
        // }
      />
      <Route
        path="/vendor-presentation"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <VendorPresentation />
            <Footer />
          </div>
        }
        //   />
        // }
      />
      <Route
        path="/join-assam-rifles"
        element={
          // <ProtectedRoute
          //   element={
          <div className="app">
            <Header />
            <JoinAssamRifles />
            <Footer />
          </div>
        }
        //   />
        // }
      />
    </Routes>
  );
}

const ThemeHandler = () => {
  const darkMode = useSelector((state) => state.theme.darkMode);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return null;
};
const App = () => {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <BrowserRouter>
          <ThemeHandler />
          <DisableInspect />
          <VisitorTracker />
          <AppRoutes />
        </BrowserRouter>
      </Provider>
    </QueryClientProvider>
  );
};

export default App;
