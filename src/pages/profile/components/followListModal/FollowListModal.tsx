import { useCallback, useState } from "react";
import { FaUserMinus, FaUserPlus } from "react-icons/fa";
import { getErrorMessage } from "../../../../api/client";
import {
  followUser,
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

const LIST_TEXTS: Record<
  FollowList,
  { title: string; empty: string; ownEmpty: string }
> = {
  followers: {
    title: "Seguidores",
    empty: "Todavía no tiene seguidores.",
    ownEmpty: "Todavía no tenés seguidores.",
  },
  following: {
    title: "Seguidos",
    empty: "Todavía no sigue a nadie.",
    ownEmpty: "Todavía no seguís a nadie.",
  },
};

type FollowListModalProps = {
  userId: number;
  list: FollowList;
  onFollowChange?: () => void;
  onClose: () => void;
};

const FollowListModal = ({
  userId,
  list,
  onFollowChange,
  onClose,
}: FollowListModalProps) => {
  const { listRef, page, changePage, data, loading, error } = usePagedReviews(
    useCallback(
      (page: number) =>
        getFollowList(userId, list, { page, pageSize: PAGE_SIZE }),
      [userId, list],
    ),
  );
  const [pendingUnfollow, setPendingUnfollow] = useState<UserSummary | null>(
    null,
  );
  const [unfollowedIds, setUnfollowedIds] = useState<Set<number>>(
    () => new Set(),
  );
  const [pendingId, setPendingId] = useState<number | null>(null);
  const [followChanged, setFollowChanged] = useState(false);
  const [followError, setFollowError] = useState("");
  const texts = LIST_TEXTS[list];
  const isOwnProfile = Boolean(onFollowChange);
  const canUnfollow = list === "following" && isOwnProfile;

  const changeFollow = async (followed: UserSummary, unfollow: boolean) => {
    setPendingUnfollow(null);
    setPendingId(followed.id);
    setFollowError("");

    try {
      await (unfollow ? unfollowUser : followUser)(followed.id);
      setUnfollowedIds((ids) => {
        const nextIds = new Set(ids);
        if (unfollow) nextIds.add(followed.id);
        else nextIds.delete(followed.id);
        return nextIds;
      });
      setFollowChanged(true);
    } catch (followFailure) {
      setFollowError(
        getErrorMessage(
          followFailure,
          unfollow
            ? "No se pudo dejar de seguir al usuario."
            : "No se pudo seguir al usuario.",
        ),
      );
    } finally {
      setPendingId(null);
    }
  };

  const close = () => {
    if (followChanged) onFollowChange?.();
    onClose();
  };

  return (
    <Modal title={texts.title} onClose={close}>
      {followError && (
        <div className="alert alert-danger" role="alert">
          {followError}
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
          <p className="status-message">
            {isOwnProfile ? texts.ownEmpty : texts.empty}
          </p>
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
                  canUnfollow &&
                  (unfollowedIds.has(user.id) ? (
                    <button
                      type="button"
                      className="app-btn app-btn-primary follow-list-action"
                      onClick={() => changeFollow(user, false)}
                      disabled={pendingId === user.id}
                      aria-label={`Seguir a ${user.nickname}`}
                    >
                      <FaUserPlus aria-hidden="true" />
                      Seguir
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="app-btn app-btn-secondary follow-list-action"
                      onClick={() => setPendingUnfollow(user)}
                      disabled={pendingId === user.id}
                      aria-label={`Dejar de seguir a ${user.nickname}`}
                    >
                      <FaUserMinus aria-hidden="true" />
                      Dejar de seguir
                    </button>
                  ))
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
          onConfirm={() => changeFollow(pendingUnfollow, true)}
          onCancel={() => setPendingUnfollow(null)}
        />
      )}
    </Modal>
  );
};

export default FollowListModal;
