import Modal from "../modal/Modal";
import "./SessionUnverifiedModal.css";

const SessionUnverifiedModal = ({ onClose }: { onClose: () => void }) => (
  <Modal title="No pudimos verificar tu sesión" onClose={onClose}>
    <p className="session-unverified-text">
      No pudimos conectarnos con el servidor. Tu sesión sigue guardada: probá
      de nuevo en unos minutos.
    </p>
    <button
      type="button"
      className="app-btn app-btn-primary app-btn-block"
      onClick={() => window.location.reload()}
    >
      Reintentar
    </button>
  </Modal>
);

export default SessionUnverifiedModal;
