import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/auth-context";
import DeletedReviews from "./components/deletedReviews/DeletedReviews";
import "./ModerationPage.css";

const ModerationPage = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <p className="app-container moderation-page status-message">
        Cargando...
      </p>
    );
  }

  if (user?.role !== "moderator") return <Navigate to="/" replace />;

  return (
    <section className="app-container moderation-page">
      <h1 className="section-title">Historial de moderación</h1>
      <DeletedReviews />
    </section>
  );
};

export default ModerationPage;
