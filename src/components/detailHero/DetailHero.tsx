import type { ReactNode } from "react";
import type { MusicalEntityType } from "../../api/musical-entity";
import AverageRating from "../averageRating/AverageRating";
import FavoriteButton from "../favoriteButton/FavoriteButton";
import "./DetailHero.css";

type DetailHeroProps = {
  entityType: MusicalEntityType;
  externalId: string;
  image: string;
  title: string;
  rating: number | null;
  children?: ReactNode;
};

const DetailHero = ({
  entityType,
  externalId,
  image,
  title,
  rating,
  children,
}: DetailHeroProps) => (
  <header className="detail-hero">
    <div className="detail-hero-media">
      <img src={image} alt={title} className="detail-hero-img" />
      <div className="detail-hero-overlay">
        <h1>{title}</h1>
        <AverageRating value={rating} size="lg" />
      </div>
      <FavoriteButton entityType={entityType} externalId={externalId} />
    </div>
    {children}
  </header>
);

export default DetailHero;
