// components/Reviews.tsx

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      name: "Aisha R.",
      image:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=800",
      comment:
        "The basket felt so warm and personal. Everything inside felt hand-picked with love.",
    },
    {
      id: 2,
      name: "Sarah K.",
      image:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=800",
      comment:
        "Such a cozy gift! The presentation was beautiful and smelled amazing. Highly recommended!",
    },
    {
      id: 3,
      name: "Maria L.",
      image:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=800",
      comment:
        "Felt like something a close friend made. Super homey and thoughtful. Loved every detail!",
    },
    {
      id: 4,
      name: "Emily S.",
      image:
        "https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=800",
      comment:
        "The perfect gift! You can feel the care put into every basket. Will buy again.",
    },
  ];

  return (
    <section className="py-20 bg-background border-t border-border">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <h2 className="text-3xl font-semibold text-center text-foreground mb-3">
          What Our Customers Say
        </h2>
        <p className="text-center text-muted mb-10">
          Real thoughts from people who’ve gifted a Mano basket.
        </p>

        {/* Slider */}
        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-none">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="min-w-[260px] snap-center rounded-2xl border border-border bg-white shadow-sm p-5 flex flex-col gap-4"
            >
              {/* Reviewer image */}
              <div className="flex items-center gap-3">
                <img
                  src={review.image}
                  alt={review.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground">{review.name}</p>
                  <div className="text-primary text-sm">★★★★★</div>
                </div>
              </div>

              {/* Comment */}
              <p className="text-sm text-muted leading-relaxed">
                {review.comment}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
