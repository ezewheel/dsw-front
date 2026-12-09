import { useCallback } from "react";
import { useParams } from "react-router-dom";
import { getArtistDetail } from "../../api/musical-entity";
import TrackList from "../../components/trackList/TrackList";
import AlbumCarousel from "./components/albumCarousel/AlbumCarousel";
import EntityReviews from "../../components/entityReviews/EntityReviews";
import DetailHero from "../../components/detailHero/DetailHero";
import FavoriteButton from "../../components/favoriteButton/FavoriteButton";
import DetailMetaItem from "../../components/detailMetaItem/DetailMetaItem";
import ReviewCallToAction from "../../components/reviewCallToAction/ReviewCallToAction";
import NotFound from "../../components/notFound/NotFound";
import { useFetch } from "../../hooks/useFetch";
import { useOwnReview } from "../../hooks/useOwnReview";
import { entityPath } from "../../utils/routes";
import { formatCount } from "../../utils/format";
import { FaCommentDots, FaCompactDisc, FaUser } from "react-icons/fa";
import "../detail.css";

const ArtistPage = () => {
  const { id = "" } = useParams();

  const { data: artist, loading, error, reload } = useFetch(
    useCallback(() => getArtistDetail(id), [id]),
  );
  const ownReview = useOwnReview("artist", id);

  if (loading) {
    return (
      <div className="app-container detail-page">
        <p className="status-message">Cargando artista...</p>
      </div>
    );
  }

  if (error || !artist) {
    return (
      <div className="app-container detail-page">
        <NotFound
          icon={<FaUser />}
          title="Artista no encontrado"
          text="No encontramos un artista con ese id, o el servicio no está disponible en este momento."
        />
      </div>
    );
  }

  const trackItems = artist.topTracks.map((track) => ({
    externalId: track.externalId,
    title: track.title,
    subtitle: track.album.title,
    subtitlePath: entityPath("album", track.album.id),
    cover: track.album.cover,
    averageRating: track.averageRating,
  }));

  return (
    <div className="app-container detail-page">
      <div className="detail-top detail-top-compact">
        <DetailHero
          image={artist.cover}
          title={artist.name}
          rating={artist.averageRating}
        >
          <div className="detail-meta">
            <DetailMetaItem icon={FaCompactDisc}>
              {formatCount(artist.albums.length, "álbum", "álbumes")}
            </DetailMetaItem>
            <DetailMetaItem icon={FaCommentDots}>
              {formatCount(artist.ratingsCount, "reseña", "reseñas")}
            </DetailMetaItem>
          </div>
          <FavoriteButton entityType="artist" externalId={artist.externalId} />
          <ReviewCallToAction ownReview={ownReview} />
        </DetailHero>

        <TrackList
          title="Canciones mejor valoradas"
          emptyMessage="Nadie reseñó una canción de este artista aún. ¡Sé el primero!"
          tracks={trackItems}
        />
      </div>

      <AlbumCarousel key={artist.externalId} albums={artist.albums} />
      <EntityReviews
        entityType="artist"
        externalId={artist.externalId}
        ownReview={ownReview}
        onReviewChange={reload}
      />
    </div>
  );
};

export default ArtistPage;
