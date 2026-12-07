import { useCallback, useState } from "react";
import { FaHeart } from "react-icons/fa";
import { getErrorMessage } from "../../../../api/client";
import { getUserFavorites, removeFavorite } from "../../../../api/favorite";
import type { MusicalEntityType } from "../../../../api/musical-entity";
import type { ReviewedEntity } from "../../../../api/reviews";
import Modal from "../../../../components/modal/Modal";
import Pagination from "../../../../components/pagination/Pagination";
import ResultItem from "../../../../components/resultItem/ResultItem";
import { usePagedReviews } from "../../../../hooks/usePagedReviews";
import { entityPath } from "../../../../utils/routes";
import "./FavoritesModal.css";

const PAGE_SIZE = 10;

type FavoriteTab = {
  type: MusicalEntityType;
  label: string;
  empty: string;
};

const FAVORITE_TABS: FavoriteTab[] = [
  { type: "track", label: "Canciones", empty: "No hay canciones favoritas." },
  { type: "album", label: "Álbumes", empty: "No hay álbumes favoritos." },
  { type: "artist", label: "Artistas", empty: "No hay artistas favoritos." },
];

type FavoritesModalProps = {
  userId: number;
  onFavoriteRemoved?: () => void;
  onClose: () => void;
};

const FavoritesModal = ({
  userId,
  onFavoriteRemoved,
  onClose,
}: FavoritesModalProps) => {
  const [tab, setTab] = useState(FAVORITE_TABS[0]);
  const { listRef, page, setPage, changePage, data, loading, error, reload } =
    usePagedReviews(
      useCallback(
        (page: number) =>
          getUserFavorites(userId, tab.type, { page, pageSize: PAGE_SIZE }),
        [userId, tab],
      ),
    );
  const [removing, setRemoving] = useState(false);
  const [removeError, setRemoveError] = useState("");

  const selectTab = (nextTab: FavoriteTab) => {
    setTab(nextTab);
    setPage(1);
    setRemoveError("");
  };

  const remove = async (entity: ReviewedEntity) => {
    setRemoving(true);
    setRemoveError("");

    try {
      await removeFavorite(entity.type, entity.externalId);
      reload();
      onFavoriteRemoved?.();
    } catch (removeFailure) {
      setRemoveError(
        getErrorMessage(removeFailure, "No se pudo quitar de favoritos."),
      );
    } finally {
      setRemoving(false);
    }
  };

  return (
    <Modal title="Favoritos" onClose={onClose}>
      <div className="favorites-tabs" role="tablist">
        {FAVORITE_TABS.map((favoriteTab) => (
          <button
            key={favoriteTab.type}
            type="button"
            role="tab"
            className="favorites-tab"
            aria-selected={favoriteTab === tab}
            onClick={() => selectTab(favoriteTab)}
          >
            {favoriteTab.label}
          </button>
        ))}
      </div>
      {removeError && (
        <div className="alert alert-danger" role="alert">
          {removeError}
        </div>
      )}
      <div
        ref={listRef}
        role="tabpanel"
        className={`favorites-list${loading ? " favorites-list-loading" : ""}`}
        aria-busy={loading}
      >
        {!data && loading && <p className="status-message">Cargando...</p>}
        {error && (
          <p className="status-message">No se pudo cargar la lista.</p>
        )}
        {!loading && !error && data?.items.length === 0 && (
          <p className="status-message">{tab.empty}</p>
        )}
        {!error && data && data.items.length > 0 && (
          <>
            {data.items.map((entity) => {
              const title = entity.title ?? "Contenido no disponible";
              return (
                <ResultItem
                  key={entity.externalId}
                  path={entityPath(entity.type, entity.externalId)}
                  image={entity.cover}
                  title={title}
                  meta={entity.artist ?? undefined}
                  action={
                    onFavoriteRemoved && (
                      <button
                        type="button"
                        className="favorites-list-remove"
                        onClick={() => remove(entity)}
                        disabled={removing || loading}
                        aria-label={`Quitar ${title} de favoritos`}
                        title="Quitar de favoritos"
                      >
                        <FaHeart aria-hidden="true" />
                      </button>
                    )
                  }
                />
              );
            })}
            <Pagination
              currentPage={page}
              totalPages={data.totalPages}
              onPageChange={changePage}
            />
          </>
        )}
      </div>
    </Modal>
  );
};

export default FavoritesModal;
