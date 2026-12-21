"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { MessageSquarePlus, Star } from "lucide-react";

interface StoredReview {
  id: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
}

const STORAGE_KEY = "dasari_travels_reviews_v1";
const REVIEWS_UPDATED_EVENT = "dasari-reviews-updated";

function subscribeReviews(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(REVIEWS_UPDATED_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(REVIEWS_UPDATED_EVENT, callback);
  };
}

function getReviewsSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getServerReviewsSnapshot() {
  return "[]";
}

function parseStoredReviews(raw: string): StoredReview[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is StoredReview =>
        typeof item === "object" &&
        item !== null &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        typeof item.rating === "number" &&
        typeof item.comment === "string" &&
        typeof item.createdAt === "string"
    );
  } catch {
    return [];
  }
}

export function ReviewsSection() {
  const rawReviews = useSyncExternalStore(
    subscribeReviews,
    getReviewsSnapshot,
    getServerReviewsSnapshot
  );
  const reviews = useMemo(() => parseStoredReviews(rawReviews), [rawReviews]);

  const [name, setName] = useState("");
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return null;
    const sum = reviews.reduce((acc, item) => acc + item.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedComment = comment.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (rating < 1 || rating > 5) {
      setError("Please select a star rating.");
      return;
    }
    if (trimmedComment.length < 4) {
      setError("Please write a short comment about your experience.");
      return;
    }

    const newReview: StoredReview = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      rating,
      comment: trimmedComment,
      createdAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    try {
      const next = [newReview, ...reviews];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(REVIEWS_UPDATED_EVENT));
      setName("");
      setRating(5);
      setComment("");
      setError("");
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } catch {
      setError("Unable to save your review in browser storage.");
    }
  };

  const displayStar = hoverRating || rating;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-20 py-12 sm:py-16 bg-black"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-[#FACC15]/55 bg-[#07080B] px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10 shadow-[0_24px_80px_rgba(0,0,0,0.92),0_0_28px_rgba(250,204,21,0.12)]">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <div className="inline-flex items-center gap-1.5">
                <span className="-skew-x-[18deg] inline-flex items-center rounded-md bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#EAB308] px-4 py-1 shadow-[0_6px_18px_rgba(250,204,21,0.3)]">
                  <span className="skew-x-[18deg] text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.14em] text-black">
                    Passenger Reviews
                  </span>
                </span>
              </div>
              <h2
                id="reviews-heading"
                className="mt-3 font-sans text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white"
              >
                Share Your <span className="text-[#FACC15]">Experience</span>
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-neutral-300">
                Rate our service and leave a comment for fellow passengers.
              </p>
            </div>

            {averageRating ? (
              <div className="inline-flex items-center gap-2.5 self-start sm:self-auto rounded-full border border-[#FACC15]/60 bg-black/75 px-4 py-2 text-sm font-bold text-white shadow-[0_0_20px_rgba(250,204,21,0.2)]">
                <Star
                  className="h-4 w-4 fill-[#FACC15] text-[#FACC15]"
                  aria-hidden="true"
                />
                <span className="text-[#FACC15] font-extrabold">
                  {averageRating} / 5
                </span>
                <span className="text-xs text-neutral-300">
                  ({reviews.length} {reviews.length === 1 ? "Review" : "Reviews"})
                </span>
              </div>
            ) : null}
          </div>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Column: Write a Review Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-5 rounded-2xl border border-[#FACC15]/45 bg-black/75 p-5 sm:p-6 space-y-4 shadow-[inset_0_0_24px_rgba(250,204,21,0.08)]"
            >
              <div className="flex items-center gap-2 text-white">
                <MessageSquarePlus
                  className="h-5 w-5 text-[#FACC15]"
                  aria-hidden="true"
                />
                <h3 className="font-sans text-lg font-extrabold">
                  Write a Review
                </h3>
              </div>

              {/* Interactive Star Picker */}
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-white/95 mb-2">
                  Your Rating
                </span>
                <div className="flex items-center gap-2">
                  <div
                    className="flex items-center gap-1"
                    role="radiogroup"
                    aria-label="Star rating"
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    {[1, 2, 3, 4, 5].map((star) => {
                      const active = star <= displayStar;
                      return (
                        <button
                          key={star}
                          type="button"
                          role="radio"
                          aria-checked={rating === star}
                          aria-label={`${star} star${star > 1 ? "s" : ""}`}
                          onMouseEnter={() => setHoverRating(star)}
                          onClick={() => {
                            setRating(star);
                            setError("");
                          }}
                          className="p-1 rounded-lg transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] cursor-pointer"
                        >
                          <Star
                            className={`h-7 w-7 transition-colors ${
                              active
                                ? "fill-[#FACC15] text-[#FACC15] drop-shadow-[0_0_8px_rgba(250,204,21,0.55)]"
                                : "text-neutral-600"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-xs font-bold text-[#FDE047] ml-1">
                    {displayStar} / 5
                  </span>
                </div>
              </div>

              {/* Reviewer Name */}
              <div>
                <label
                  htmlFor="review-name"
                  className="block text-xs font-bold uppercase tracking-wider text-white/95 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="review-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your name"
                  maxLength={60}
                  className="w-full rounded-xl border border-[#FACC15]/40 bg-[#0C0D12] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#FACC15]/50"
                />
              </div>

              {/* Review Comment */}
              <div>
                <label
                  htmlFor="review-comment"
                  className="block text-xs font-bold uppercase tracking-wider text-white/95 mb-1.5"
                >
                  Comment
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  value={comment}
                  onChange={(e) => {
                    setComment(e.target.value);
                    setError("");
                  }}
                  placeholder="Share how your trip or car rental went..."
                  maxLength={400}
                  className="w-full rounded-xl border border-[#FACC15]/40 bg-[#0C0D12] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#FACC15]/50 resize-none"
                />
              </div>

              {error ? (
                <p className="text-xs font-medium text-[#FDE047]">{error}</p>
              ) : null}

              {submitted ? (
                <p className="text-xs font-semibold text-emerald-400">
                  Thank you! Your review is now displayed.
                </p>
              ) : null}

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#FEF08A] via-[#FACC15] to-[#F59E0B] px-6 py-3 text-sm font-extrabold text-black shadow-[0_6px_22px_rgba(250,204,21,0.4)] hover:brightness-105 active:scale-[0.99] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                Submit Review
              </button>
            </form>

            {/* Right Column: Stored Reviews (Stars & Comments) */}
            <div className="lg:col-span-7">
              {reviews.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#FACC15]/35 bg-black/50 p-8 sm:p-10 text-center space-y-3">
                  <div className="flex items-center justify-center gap-1.5 text-[#FACC15]/75">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-5 w-5" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="font-sans text-base font-bold text-white">
                    No reviews yet
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-400 max-w-md mx-auto">
                    Be the first to rate your ride or rental experience — your
                    stars and comment will appear right here.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[420px] overflow-y-auto pr-1">
                  {reviews.map((review) => (
                    <article
                      key={review.id}
                      className="rounded-2xl border border-[#FACC15]/40 bg-gradient-to-br from-[#121318] via-[#0B0C10] to-[#110E05] p-5 flex flex-col justify-between gap-3.5 shadow-[0_10px_28px_rgba(0,0,0,0.75)]"
                    >
                      <div className="space-y-2.5">
                        <div
                          className="flex items-center gap-1"
                          aria-label={`${review.rating} out of 5 stars`}
                        >
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${
                                star <= review.rating
                                  ? "fill-[#FACC15] text-[#FACC15]"
                                  : "text-neutral-700"
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <p className="text-sm text-neutral-200 leading-relaxed break-words">
                          &ldquo;{review.comment}&rdquo;
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10 text-xs">
                        <span className="font-bold text-[#FDE047] truncate">
                          {review.name}
                        </span>
                        <span className="text-neutral-400 shrink-0">
                          {review.createdAt}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
