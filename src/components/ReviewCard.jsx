import StarRating from "./StarRating";

function formatDate(date) {
  if (!date) return "Recently";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "Recently";
  return parsed.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function ReviewCard({ review, isOwner, onEdit, onDelete }) {
  const initial = (review.userName || "U").trim().charAt(0).toUpperCase();

  return (
    <article className="review-card">
      <div className="review-avatar" aria-hidden="true">{initial}</div>
      <div className="review-content">
        <div className="review-heading">
          <div>
            <h3>{review.userName || "Hidden Gems member"}</h3>
            <span className="review-date">{formatDate(review.updatedAt || review.createdAt)}</span>
          </div>
          <StarRating value={review.rating} readOnly size="small" />
        </div>
        <p className="review-comment">{review.comment}</p>
        {isOwner && (
          <div className="review-actions">
            <button type="button" className="review-action" onClick={() => onEdit(review)}>Edit</button>
            <button type="button" className="review-action review-delete" onClick={() => onDelete(review)}>Delete</button>
          </div>
        )}
      </div>
    </article>
  );
}
