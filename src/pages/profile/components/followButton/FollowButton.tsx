import { useCallback, useState } from "react";
import { FaUserMinus, FaUserPlus } from "react-icons/fa";
import { getErrorMessage } from "../../../../api/client";
import { followUser, isFollowing, unfollowUser } from "../../../../api/follow";
import type { UserDetail } from "../../../../api/user";
import { useAuthModals } from "../../../../components/authModals/auth-modals-context";
import ConfirmModal from "../../../../components/confirmModal/ConfirmModal";
import { useAuth } from "../../../../context/auth-context";
import { useFetch } from "../../../../hooks/useFetch";
import { unfollowMessage } from "../../../../utils/confirm-messages";
import "./FollowButton.css";

type FollowButtonProps = {
  user: UserDetail;
  onChange: () => void;
};

const FollowButton = ({ user, onChange }: FollowButtonProps) => {
  const { user: viewer } = useAuth();
  const { openLogin } = useAuthModals();
  const {
    data: following,
    loading,
    reload,
  } = useFetch(
    useCallback(
      () => (viewer ? isFollowing(user.id) : Promise.resolve(false)),
      [viewer, user.id],
    ),
    { keepPreviousData: true },
  );
  const [confirming, setConfirming] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const changeFollow = async (
    request: (userId: number) => Promise<void>,
    fallbackError: string,
  ) => {
    setConfirming(false);
    setPending(true);
    setError("");

    try {
      await request(user.id);
      reload();
      onChange();
    } catch (followError) {
      setError(getErrorMessage(followError, fallbackError));
    } finally {
      setPending(false);
    }
  };

  const handleClick = () => {
    if (!viewer) openLogin();
    else if (following) setConfirming(true);
    else changeFollow(followUser, "No se pudo seguir al usuario.");
  };

  return (
    <div className="follow-user">
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      <button
        type="button"
        className={`app-btn ${following ? "app-btn-secondary" : "app-btn-primary"} follow-user-button`}
        onClick={handleClick}
        disabled={pending || loading}
      >
        {following ? (
          <FaUserMinus aria-hidden="true" />
        ) : (
          <FaUserPlus aria-hidden="true" />
        )}
        {following ? "Dejar de seguir" : "Seguir"}
      </button>
      {confirming && (
        <ConfirmModal
          title="Dejar de seguir"
          message={unfollowMessage(user.nickname)}
          confirmLabel="Dejar de seguir"
          onConfirm={() =>
            changeFollow(unfollowUser, "No se pudo dejar de seguir al usuario.")
          }
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  );
};

export default FollowButton;
