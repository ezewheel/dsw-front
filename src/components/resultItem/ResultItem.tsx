import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import "./ResultItem.css";

type ResultItemProps = {
  path: string;
  image: string | null;
  title: string;
  meta?: string;
  onClick?: () => void;
  action?: ReactNode;
};

const ResultItem = ({
  path,
  image,
  title,
  meta,
  onClick,
  action,
}: ResultItemProps) => (
  <div className="result-item">
    <Link to={path} className="result-item-link" onClick={onClick}>
      {image ? (
        <img src={image} alt={`Portada de ${title}`} />
      ) : (
        <span className="result-item-avatar" aria-hidden="true">
          {title.charAt(0).toUpperCase()}
        </span>
      )}
      <div className="result-item-info">
        <div className="result-item-title">{title}</div>
        {meta && <div className="result-item-meta">{meta}</div>}
      </div>
    </Link>
    {action}
  </div>
);

export default ResultItem;
