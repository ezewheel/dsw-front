import { useCallback, useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { getErrorMessage } from "../../../../api/client";
import {
  addFavorite,
  getUserFavorites,
  removeFavorite,
} from "../../../../api/favorite";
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

const favoriteKey = (entity: ReviewedEntity) =>
  `${entity.type}-${entity.externalId}`;

type FavoritesModalProps = {
  userId: number;
  onFavoritesChange?: () => void;
  onClose: () => void;
};

const FavoritesModal = ({
  userId,
  onFavoritesChange,
  onClose,
}: FavoritesModalProps) => {
  const [tab, setTab] = useState(FAVORITE_TABS[0]);
  const { listRef, page, setPage, changePage, data, loading, error } =
    usePagedReviews(
      useCallback(
        (page: number) =>
          getUserFavorites(userId, tab.type, { page, pageSize: PAGE_SIZE }),
        [userId, tab],
      ),
    );
  const [removedKeys, setRemovedKeys] = useState<Set<string>>(
    () => new Set(),
  );
  const [pendingKey, setPendingKey] = useState<string | null>(null);
  const [favoritesChanged, setFavoritesChanged] = useState(false);
  const [favoriteError, setFavoriteError] = useState("");

  const selectTab = (nextTab: FavoriteTab) => {
    setTab(nextTab);
    setPage(1);
    setFavoriteError("");
  };

  const changeFavorite = async (entity: ReviewedEntity, remove: boolean) => {
    const key = favoriteKey(entity);
    setPendingKey(key);
    setFavoriteError("");

    try {
      await (remove ? removeFavorite : addFavorite)(
        entity.type,
        entity.externalId,
      );
      setRemovedKeys((keys) => {
        const nextKeys = new Set(keys);
        if (remove) nextKeys.add(key);
        else nextKeys.delete(key);
        return nextKeys;
      });
      setFavoritesChanged(true);
    } catch (favoriteFailure) {
      setFavoriteError(
        getErrorMessage(
          favoriteFailure,
          remove
            ? "No se pudo quitar de favoritos."
            : "No se pudo agregar a favoritos.",
        ),
      );
    } finally {
      setPendingKey(null);
    }
  };

  const close = () => {
    if (favoritesChanged) onFavoritesChange?.();
    onClose();
  };

  return (
    <Modal title="Favoritos" onClose={close}>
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
      {favoriteError && (
        <div className="alert alert-danger" role="alert">
          {favoriteError}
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
              const key = favoriteKey(entity);
              const removed = removedKeys.has(key);
              return (
                <ResultItem
                  key={key}
                  path={entityPath(entity.type, entity.externalId)}
                  image={entity.cover}
                  title={title}
                  meta={entity.artist ?? undefined}
                  action={
                    onFavoritesChange && (
                      <button
                        type="button"
                        className="favorites-list-toggle"
                        onClick={() => changeFavorite(entity, !removed)}
                        disabled={pendingKey === key}
                        aria-label={
                          removed
                            ? `Agregar ${title} a favoritos`
                            : `Quitar ${title} de favoritos`
                        }
                        title={
                          removed ? "Agregar a favoritos" : "Quitar de favoritos"
                        }
                      >
                        {removed ? (
                          <FaRegHeart aria-hidden="true" />
                        ) : (
                          <FaHeart aria-hidden="true" />
                        )}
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
