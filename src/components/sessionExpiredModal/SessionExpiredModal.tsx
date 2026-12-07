import Modal from "../modal/Modal";
import "./SessionExpiredModal.css";

const SessionExpiredModal = ({ onClose }: { onClose: () => void }) => (
  <Modal title="Tu sesión venció" onClose={onClose}>
    <p className="session-expired-text">
      Se cerró tu sesión. Volvé a iniciar sesión para seguir usando tu cuenta.
    </p>
    <button
      type="button"
      className="app-btn app-btn-primary app-btn-block"
      onClick={onClose}
    >
      Entendido
    </button>
  </Modal>
);

export default SessionExpiredModal;
