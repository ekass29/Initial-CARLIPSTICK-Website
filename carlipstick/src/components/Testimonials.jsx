"use client";

import { useState } from "react";

export default function Testimonials() {
  const [reviews, setReviews] = useState([
    {
      name: "Rohit S.",
      review: "Excellent shine and premium feel. My car looks brand new every week.",
      rating: 5,
    },
    {
      name: "Arjun M.",
      review: "Best tyre shine I've used. Long-lasting results.",
      rating: 5,
    },
    {
      name: "Neha T.",
      review: "Professional detailing quality at home.",
      rating: 5,
    },
    {
      name: "Akshit C.",
      review: "Must Try.",
      rating: 5,
    },
    {
      name: "Shaurya S.",
      review: "Excellent product and service.",
      rating: 5,
    },
  ]);

  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !review) return;

    const newReview = {
      name,
      review,
      rating,
    };

    setReviews([newReview, ...reviews]);

    setName("");
    setReview("");
    setRating(5);
  };

  return (
    <section id="testimonials" className="scroll-mt-20">
      <div className="max-w-[1600px] mx-auto px-8">

        <h2 className="text-white text-5xl font-bold text-center mt-8 mb-8">
          
          What Car Enthusiasts Say
        </h2>

        {/* Review Form */}
        <div className="bg-black border border-red-900/30 rounded-2xl p-8 mb-16 max-w-3xl mx-auto">
          <h3 className="text-white text-2xl font-semibold mb-6">
            Leave a Review
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-zinc-900 text-white p-4 rounded-lg border border-zinc-700 focus:outline-none focus:border-red-500"
            />

            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="w-full bg-zinc-900 text-white p-4 rounded-lg border border-zinc-700"
            >
              <option value={5}>⭐⭐⭐⭐⭐</option>
              <option value={4}>⭐⭐⭐⭐</option>
              <option value={3}>⭐⭐⭐</option>
              <option value={2}>⭐⭐</option>
              <option value={1}>⭐</option>
            </select>

            <textarea
              rows="4"
              placeholder="Write your review..."
              value={review}
              onChange={(e) => setReview(e.target.value)}
              className="w-full bg-zinc-900 text-white p-4 rounded-lg border border-zinc-700 focus:outline-none focus:border-red-500"
            />

            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Submit Review
            </button>

          </form>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-black border border-red-900/20 rounded-2xl p-8 hover:border-red-500/40 transition"
            >
              <div className="text-red-500 text-2xl">
                {"★".repeat(item.rating)}
              </div>

              <p className="text-gray-300 mt-5">
                {item.review}
              </p>

              <h4 className="text-white mt-6 font-semibold">
                — {item.name}
              </h4>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}