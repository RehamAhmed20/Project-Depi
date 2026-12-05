import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import {
  addReview,
  editReview,
  getReviewsByPlace,
  removeReview,
} from "../services/reviewService";
import ReviewCard from "../components/ReviewCard";
import StarRating from "../components/StarRating";
import "../styles/details.css";

export default function PlaceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [place, setPlace] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [editingReview, setEditingReview] = useState(null);

  const currentUserReview = useMemo(
    () => reviews.find((review) => String(review.userId) === String(user?.id)),
    [reviews, user]
  );

  const averageRating = useMemo(() => {
    if (!reviews.length) return 0;
    return reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) / reviews.length;
  }, [reviews]);

  const loadPlaceData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [placeResponse, reviewData, categoryResponse] = await Promise.all([
        api.get(`/places/${id}`),
        getReviewsByPlace(id),
        api.get("/categories"),
      ]);
      setPlace(placeResponse.data);
      setReviews([...reviewData].sort((a, b) =>
        new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0)
      ));
      setCategories(categoryResponse.data);
    } catch (loadError) {
      console.error("Error loading place details:", loadError);
      setError("We couldn't load this place. Please check that the API server is running.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadPlaceData();
  }, [loadPlaceData]);

  useEffect(() => {
    if (editingReview) {
      setRating(Number(editingReview.rating));
      setComment(editingReview.comment || "");
    } else if (currentUserReview) {
      setRating(Number(currentUserReview.rating));
      setComment(currentUserReview.comment || "");
    } else {
      setRating(0);
      setComment("");
    }
  }, [editingReview, currentUserReview]);

  const category = categories.find((item) => String(item.id) === String(place?.categoryId));

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");

    if (!user) {
      navigate("/login", { state: { from: `/places/${id}` } });
      return;
    }
    if (rating < 1 || rating > 5) {
      setFormError("Please choose a rating from 1 to 5 stars.");
      return;
    }
    if (!comment.trim()) {
      setFormError("Please write a short review before submitting.");
      return;
    }

    setSaving(true);
    try {
      if (editingReview) {
        await editReview(editingReview.id, { rating, comment }, id);
        setEditingReview(null);
      } else if (currentUserReview) {
        await editReview(currentUserReview.id, { rating, comment }, id);
      } else {
        await addReview({ placeId: id, user, rating, comment });
      }
      await loadPlaceData();
    } catch (submitError) {
      console.error("Error saving review:", submitError);
      setFormError("Your review couldn't be saved. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(review) {
    const confirmed = window.confirm("Are you sure you want to delete your review?");
    if (!confirmed) return;
    setSaving(true);
    setFormError("");
    try {
      await removeReview(review.id, id);
      setEditingReview(null);
      setRating(0);
      setComment("");
      await loadPlaceData();
    } catch (deleteError) {
      console.error("Error deleting review:", deleteError);
      setFormError("Your review couldn't be deleted. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function startEditing(review) {
    setEditingReview(review);
    setFormError("");
    document.getElementById("review-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  if (loading) {
    return <main className="details-page"><div className="details-state">Loading place details...</div></main>;
  }

  if (error || !place) {
    return (
      <main className="details-page">
        <div className="details-state details-error">
          <h1>Place unavailable</h1>
          <p>{error || "This place could not be found."}</p>
          <Link className="details-back-link" to="/explore">Back to Explore</Link>
        </div>
      </main>
    );
  }

  const images = Array.isArray(place.images) ? place.images.filter(Boolean) : [];
  const ratingValue = reviews.length ? averageRating : Number(place.rating || 0);

  return (
    <main className="details-page">
      <div className="details-container">
        <Link to="/explore" className="details-back-link">← Back to Explore</Link>

        <section className="place-details-header">
          <div>
            {category && <span className="details-category">{category.name}</span>}
            <h1>{place.name}</h1>
            <p className="details-location">⌖ {place.address || place.city || "Egypt"}</p>
            <div className="details-rating-line">
              <StarRating value={ratingValue} readOnly />
              <strong>{reviews.length ? averageRating.toFixed(1) : place.rating != null ? Number(place.rating).toFixed(1) : "New"}</strong>
              <span>({reviews.length} {reviews.length === 1 ? "review" : "reviews"})</span>
            </div>
          </div>
          {place.city && <span className="details-city-pill">{place.city}</span>}
        </section>

        <section className="details-gallery" aria-label="Place photos">
          {images.length ? (
            images.slice(0, 5).map((image, index) => (
              <img key={`${image}-${index}`} src={image} alt={`${place.name} view ${index + 1}`} className={index === 0 ? "gallery-main" : ""} />
            ))
          ) : (
            <div className="gallery-placeholder"><span>✦</span><p>Photos of this place are coming soon</p></div>
          )}
        </section>

        <div className="details-content-grid">
          <section className="details-about panel">
            <h2>About this place</h2>
            <p>{place.description || "No description has been added for this place yet."}</p>
            {place.address && <p className="details-address"><strong>Address:</strong> {place.address}</p>}
          </section>
          <aside className="details-summary panel">
            <span className="summary-label">Community rating</span>
            <strong className="summary-rating">{reviews.length ? averageRating.toFixed(1) : "—"}<span>/5</span></strong>
            <StarRating value={ratingValue} readOnly />
            <span className="summary-count">Based on {reviews.length} {reviews.length === 1 ? "review" : "reviews"}</span>
          </aside>
        </div>

        <section className="details-reviews-section">
          <div className="details-section-heading">
            <div>
              <span className="details-eyebrow">Community voices</span>
              <h2>Reviews & ratings</h2>
            </div>
            <span className="review-total">{reviews.length} total</span>
          </div>

          <div className="details-review-layout">
            <div className="reviews-list">
              {reviews.length ? reviews.map((review) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  isOwner={String(review.userId) === String(user?.id)}
                  onEdit={startEditing}
                  onDelete={handleDelete}
                />
              )) : (
                <div className="details-empty-reviews">
                  <span>✧</span>
                  <h3>Be the first to review</h3>
                  <p>Share your experience and help others discover this place.</p>
                </div>
              )}
            </div>

            <form id="review-form" className="review-form panel" onSubmit={handleSubmit}>
              <h3>{editingReview || currentUserReview ? "Update your review" : "Write a review"}</h3>
              <p className="muted">Your experience can help someone plan their next visit.</p>
              {!user && <p className="review-login-note">Please <Link to="/login" state={{ from: `/places/${id}` }}>log in</Link> to leave a review.</p>}
              {formError && <p className="message message-error" role="alert">{formError}</p>}
              <label className="rating-label">Your rating</label>
              <StarRating value={rating} onChange={setRating} />
              <label htmlFor="review-comment">Your review</label>
              <textarea
                id="review-comment"
                rows="5"
                maxLength="1000"
                placeholder="What did you like about this place?"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                disabled={!user || saving}
              />
              <span className="review-character-count">{comment.length}/1000</span>
              <button className="btn btn-primary btn-block" type="submit" disabled={!user || saving}>
                {saving ? "Saving..." : editingReview || currentUserReview ? "Save changes" : "Submit review"}
              </button>
              {(editingReview || currentUserReview) && (
                <button
                  className="btn btn-outline btn-block"
                  type="button"
                  disabled={saving}
                  onClick={() => { setEditingReview(null); setFormError(""); }}
                >Cancel editing</button>
              )}
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
