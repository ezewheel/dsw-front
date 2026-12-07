import { useCallback, useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { getErrorMessage } from "../../api/client";
import { addFavorite, isFavorite, removeFavorite } from "../../api/favorite";
import type { MusicalEntityType } from "../../api/musical-entity";
import { useAuth } from "../../context/auth-context";
import { useFetch } from "../../hooks/useFetch";
import { useAuthModals } from "../authModals/auth-modals-context";
import "./FavoriteButton.css";

type FavoriteButtonProps = {
  entityType: MusicalEntityType;
  externalId: string;
};

const FavoriteButton = ({ entityType, externalId }: FavoriteButtonProps) => {
  const { user } = useAuth();
  const { openLogin } = useAuthModals();
  const {
    data: favorite,
    loading,
    reload,
  } = useFetch(
    useCallback(
      () =>
        user ? isFavorite(entityType, externalId) : Promise.resolve(false),
      [user, entityType, externalId],
    ),
    { keepPreviousData: true },
  );
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const toggleFavorite = async () => {
    setPending(true);
    setError("");

    try {
      const request = favorite ? removeFavorite : addFavorite;
      await request(entityType, externalId);
      reload();
    } catch (favoriteError) {
      setError(
        getErrorMessage(
          favoriteError,
          "No se pudieron actualizar tus favoritos.",
        ),
      );
    } finally {
      setPending(false);
    }
  };

  const label = favorite ? "Quitar de favoritos" : "Agregar a favoritos";

  return (
    <div className="favorite-button">
      <button
        type="button"
        className={`favorite-button-heart${favorite ? " favorite-button-active" : ""}`}
        onClick={user ? toggleFavorite : openLogin}
        disabled={pending || loading}
        aria-label={label}
        title={label}
      >
        {favorite ? (
          <FaHeart aria-hidden="true" />
        ) : (
          <FaRegHeart aria-hidden="true" />
        )}
      </button>
      {error && (
        <p className="favorite-button-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default FavoriteButton;
