import { useEffect, useState } from 'react';

const storageKey = (storyId) => `atma-rekha-reviews:${storyId}`;

export default function ReviewModal({ isOpen, onClose, storyId, storyTitle }) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (!isOpen || !storyId) return;
    try {
      setReviews(JSON.parse(localStorage.getItem(storageKey(storyId)) || '[]'));
    } catch {
      setReviews([]);
    }
  }, [isOpen, storyId]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const review = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      user: name.trim() || 'Anonymous',
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    };
    if (!review.comment) return;

    const next = [review, ...reviews];
    setReviews(next);
    localStorage.setItem(storageKey(storyId), JSON.stringify(next));
    setName('');
    setRating(5);
    setComment('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
      <div className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-zinc-900 md:flex-row">
        <div className="w-full overflow-y-auto p-6 md:w-1/2 md:border-r md:border-zinc-200 dark:md:border-zinc-800">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold dark:text-white">Review: {storyTitle}</h2>
            <button onClick={onClose} className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-transparent px-4 py-2 dark:border-zinc-700 dark:text-white"
              placeholder="Your name"
            />
            <div>
              <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} type="button" onClick={() => setRating(star)} className={`text-2xl ${rating >= star ? 'text-yellow-400' : 'text-zinc-300 dark:text-zinc-700'}`}>
                    <i className="fa-solid fa-star"></i>
                  </button>
                ))}
              </div>
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-transparent px-4 py-2 dark:border-zinc-700 dark:text-white"
              rows="4"
              placeholder="What did you think?"
              required
            />
            <button type="submit" className="w-full rounded-lg bg-blue-600 py-2.5 font-medium text-white hover:bg-blue-700">
              Save Review
            </button>
          </form>
        </div>

        <div className="flex w-full flex-col bg-zinc-50 dark:bg-zinc-950 md:w-1/2">
          <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
            <h3 className="font-semibold text-zinc-900 dark:text-white">Community Reviews ({reviews.length})</h3>
            <button onClick={onClose} className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            {reviews.length === 0 ? (
              <p className="text-center text-sm text-zinc-500">No reviews yet. Be the first to review!</p>
            ) : reviews.map((review) => (
              <div key={review.id} className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-medium text-zinc-900 dark:text-white">{review.user}</span>
                  <span className="text-xs text-zinc-400">{new Date(review.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="mb-2 flex text-xs text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => <i key={star} className={star <= review.rating ? 'fa-solid fa-star' : 'fa-regular fa-star text-zinc-300 dark:text-zinc-700'} />)}
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
