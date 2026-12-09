import { useAuth } from "../../context/auth-context";
import HeroImage from "./components/heroImage/HeroImage";
import LatestReviewedTracks from "./components/latestReviewedTracks/LatestReviewedTracks";
import FeatureSection from "./components/featureSection/FeatureSection";
import TopLists from "./components/topLists/TopLists";
import LatestReviews from "./components/latestReviews/LatestReviews";
import Reveal from "./components/reveal/Reveal";
import Feed from "./components/feed/Feed";
import "./HomePage.css";

const HomePage = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <p className="app-container home-loading status-message">Cargando...</p>
    );
  }

  if (user) return <Feed />;

  return (
    <>
      <HeroImage />
      <div className="app-container home-sections">
        <FeatureSection />
        <Reveal>
          <LatestReviewedTracks />
        </Reveal>
        <Reveal>
          <TopLists />
        </Reveal>
        <Reveal>
          <LatestReviews />
        </Reveal>
      </div>
    </>
  );
};

export default HomePage;
