import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { KeynoteSpeakersPage } from "./pages/KeynoteSpeakersPage";
import { CommitteePage } from "./pages/CommitteePage";
import { TracksPage } from "./pages/TracksPage";
import { GuidelinesPage } from "./pages/GuidelinesPage";
import { RegistrationPage } from "./pages/RegistrationPage";
import { AcknowledgmentPage } from "./pages/AcknowledgmentPage";
import { ContactPage } from "./pages/ContactPage";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, hash]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/keynote-speakers" element={<KeynoteSpeakersPage />} />
            <Route path="/committee" element={<CommitteePage />} />
            <Route path="/technical-tracks" element={<TracksPage />} />
            <Route path="/author-guidelines" element={<GuidelinesPage variant="author" />} />
            <Route path="/editor-guidelines" element={<GuidelinesPage variant="editor" />} />
            <Route path="/reviewer-guidelines" element={<GuidelinesPage variant="reviewer" />} />
            <Route path="/review-process" element={<GuidelinesPage variant="reviewProcess" />} />
            <Route path="/registration" element={<RegistrationPage />} />
            <Route path="/acknowledgment" element={<AcknowledgmentPage />} />
            <Route path="/cmt-ack" element={<AcknowledgmentPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
