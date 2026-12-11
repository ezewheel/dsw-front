import { getDeletedReviews } from "../../../../api/reviews";
import Pagination from "../../../../components/pagination/Pagination";
import ReviewList from "../../../../components/reviewList/ReviewList";
import { usePagedReviews } from "../../../../hooks/usePagedReviews";
import { formatDate } from "../../../../utils/format";
import "./DeletedReviews.css";

const PAGE_SIZE = 10;

const loadDeletedReviews = (page: number) =>
  getDeletedReviews({ page, pageSize: PAGE_SIZE });

const DeletedReviews = () => {
  const { listRef, page, changePage, data, loading, error } =
    usePagedReviews(loadDeletedReviews);

  return (
    <div
      ref={listRef}
      className={`deleted-reviews${loading ? " deleted-reviews-loading" : ""}`}
      aria-busy={loading}
    >
      {!data && loading && (
        <p className="status-message">Cargando reseñas...</p>
      )}
      {error && (
        <p className="status-message">No se pudieron cargar las reseñas.</p>
      )}
      {!loading && !error && data?.items.length === 0 && (
        <p className="status-message">
          Todavía no se eliminó ninguna reseña por moderación.
        </p>
      )}
      {!error && data && data.items.length > 0 && (
        <>
          <ReviewList
            reviews={data.items}
            renderActions={({ deletedAt, deletedBy }) => (
              <span className="deleted-reviews-detail">
                Eliminada por {deletedBy.nickname} el {formatDate(deletedAt)}
              </span>
            )}
          />
          <Pagination
            currentPage={page}
            totalPages={data.totalPages}
            onPageChange={changePage}
          />
        </>
      )}
    </div>
  );
};

export default DeletedReviews;
