import { getFeed } from "../../../../api/reviews";
import ModeratedReviewList from "../../../../components/moderatedReviewList/ModeratedReviewList";
import Pagination from "../../../../components/pagination/Pagination";
import { usePagedReviews } from "../../../../hooks/usePagedReviews";
import "./Feed.css";

const PAGE_SIZE = 10;

const loadFeed = (page: number) => getFeed({ page, pageSize: PAGE_SIZE });

const Feed = () => {
  const { listRef, page, changePage, data, loading, error, reload } =
    usePagedReviews(loadFeed);

  return (
    <section className="app-container feed">
      <h1 className="section-title">Tu feed</h1>

      <div
        ref={listRef}
        className={`feed-list${loading ? " feed-list-loading" : ""}`}
        aria-busy={loading}
      >
        {!data && loading && (
          <p className="status-message">Cargando reseñas...</p>
        )}
        {error && (
          <p className="status-message">No se pudieron cargar las reseñas.</p>
        )}
        {!loading && !error && data?.items.length === 0 && (
          <>
            <h2 className="feed-welcome-title">Bienvenido a BeatGround</h2>
            <p className="status-message">
              Seguí usuarios o marcá favoritos para ver reseñas acá.
            </p>
          </>
        )}
        {!error && data && data.items.length > 0 && (
          <>
            <ModeratedReviewList
              reviews={data.items}
              onReviewDeleted={reload}
            />
            <Pagination
              currentPage={page}
              totalPages={data.totalPages}
              onPageChange={changePage}
            />
          </>
        )}
      </div>
    </section>
  );
};

export default Feed;
