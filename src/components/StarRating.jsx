export default function StarRating({ value = 0, onChange, readOnly = false, size = "medium" }) {
  const rating = Math.min(5, Math.max(0, Number(value) || 0));

  return (
    <div
      className={`star-rating star-rating-${size}${readOnly ? " is-readonly" : ""}`}
      role={readOnly ? "img" : "radiogroup"}
      aria-label={readOnly ? `Rating: ${rating} out of 5` : "Choose a rating from 1 to 5"}
    >
      {[1, 2, 3, 4, 5].map((star) =>
        readOnly ? (
          <span className={star <= rating ? "star is-filled" : "star"} key={star} aria-hidden="true">
            ★
          </span>
        ) : (
          <button
            className={star <= rating ? "star is-filled" : "star"}
            type="button"
            key={star}
            role="radio"
            aria-checked={rating === star}
            aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
            onClick={() => onChange?.(star)}
          >
            ★
          </button>
        )
      )}
    </div>
  );
}
