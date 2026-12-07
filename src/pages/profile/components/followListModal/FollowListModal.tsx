import { useCallback, useState } from "react";
import { FaUserMinus } from "react-icons/fa";
import { getErrorMessage } from "../../../../api/client";
import {
  getFollowList,
  unfollowUser,
  type FollowList,
} from "../../../../api/follow";
import type { UserSummary } from "../../../../api/user";
import ConfirmModal from "../../../../components/confirmModal/ConfirmModal";
import Modal from "../../../../components/modal/Modal";
import Pagination from "../../../../components/pagination/Pagination";
import ResultItem from "../../../../components/resultItem/ResultItem";
import { usePagedReviews } from "../../../../hooks/usePagedReviews";
import { unfollowMessage } from "../../../../utils/confirm-messages";
import { userPath } from "../../../../utils/routes";
import "./FollowListModal.css";

const PAGE_SIZE = 10;

const LIST_TEXTS: Record<FollowList, { title: string; empty: string }> = {
  followers: { title: "Seguidores", empty: "Todavía no tiene seguidores." },
  following: { title: "Seguidos", empty: "Todavía no sigue a nadie." },
};

type FollowListModalProps = {
  userId: number;
  list: FollowList;
  onUnfollow?: () => void;
  onClose: () => void;
};

const FollowListModal = ({
  userId,
  list,
  onUnfollow,
  onClose,
}: FollowListModalProps) => {
  const { listRef, page, changePage, data, loading, error, reload } =
    usePagedReviews(
      useCallback(
        (page: number) =>
          getFollowList(userId, list, { page, pageSize: PAGE_SIZE }),
        [userId, list],
      ),
    );
  const [pendingUnfollow, setPendingUnfollow] = useState<UserSummary | null>(
    null,
  );
  const [unfollowError, setUnfollowError] = useState("");
  const texts = LIST_TEXTS[list];
  const canUnfollow = list === "following" && onUnfollow;

  const confirmUnfollow = async () => {
    if (!pendingUnfollow || !onUnfollow) return;
    const followed = pendingUnfollow;
    setPendingUnfollow(null);
    setUnfollowError("");

    try {
      await unfollowUser(followed.id);
      reload();
      onUnfollow();
    } catch (unfollowFailure) {
      setUnfollowError(
        getErrorMessage(
          unfollowFailure,
          "No se pudo dejar de seguir al usuario.",
        ),
      );
    }
  };

  return (
    <Modal title={texts.title} onClose={onClose}>
      {unfollowError && (
        <div className="alert alert-danger" role="alert">
          {unfollowError}
        </div>
      )}
      <div
        ref={listRef}
        className={`follow-list${loading ? " follow-list-loading" : ""}`}
        aria-busy={loading}
      >
        {!data && loading && <p className="status-message">Cargando...</p>}
        {error && (
          <p className="status-message">No se pudo cargar la lista.</p>
        )}
        {!loading && !error && data?.items.length === 0 && (
          <p className="status-message">{texts.empty}</p>
        )}
        {!error && data && data.items.length > 0 && (
          <>
            {data.items.map((user) => (
              <ResultItem
                key={user.id}
                path={userPath(user.id)}
                image={null}
                title={user.nickname}
                action={
                  canUnfollow && (
                    <button
                      type="button"
                      className="app-btn app-btn-secondary follow-list-action"
                      onClick={() => setPendingUnfollow(user)}
                      aria-label={`Dejar de seguir a ${user.nickname}`}
                    >
                      <FaUserMinus aria-hidden="true" />
                      Dejar de seguir
                    </button>
                  )
                }
              />
            ))}
            <Pagination
              currentPage={page}
              totalPages={data.totalPages}
              onPageChange={changePage}
            />
          </>
        )}
      </div>
      {pendingUnfollow && (
        <ConfirmModal
          title="Dejar de seguir"
          message={unfollowMessage(pendingUnfollow.nickname)}
          confirmLabel="Dejar de seguir"
          onConfirm={confirmUnfollow}
          onCancel={() => setPendingUnfollow(null)}
        />
      )}
    </Modal>
  );
};

export default FollowListModal;
