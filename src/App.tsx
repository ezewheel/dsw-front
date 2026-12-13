import { Route, Routes, useLocation } from "react-router-dom";
import NavBar from "./components/navBar/NavBar";
import Footer from "./components/footer/Footer";
import { AuthModalsProvider } from "./components/authModals/AuthModalsProvider";
import ErrorBoundary from "./components/errorBoundary/ErrorBoundary";
import HomePage from "./pages/home/HomePage";
import ProfilePage from "./pages/profile/ProfilePage";
import SearchPage from "./pages/search/SearchPage";
import TrackPage from "./pages/track/TrackPage";
import ArtistPage from "./pages/artist/ArtistPage";
import AlbumPage from "./pages/album/AlbumPage";
import ModerationPage from "./pages/moderation/ModerationPage";
import NotFoundPage from "./pages/notFound/NotFoundPage";

function App() {
  const { pathname } = useLocation();

  return (
    <AuthModalsProvider>
      <div className="app-shell">
        <NavBar />
        <main className="app-main">
          <ErrorBoundary key={pathname}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/track/:id" element={<TrackPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/user/:id" element={<ProfilePage />} />
              <Route path="/artist/:id" element={<ArtistPage />} />
              <Route path="/album/:id" element={<AlbumPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/moderation" element={<ModerationPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </ErrorBoundary>
        </main>
        <Footer />
      </div>
    </AuthModalsProvider>
  );
}

export default App;