const StarRating = () => (
  <div
    className="flex items-center justify-center text-yellow-400"
    dir="ltr"
    aria-label="5 از 5"
  >
    {Array.from({ length: 5 }, (_, i) => (
      <span key={i} className="text-xl leading-none">
        ★
      </span>
    ))}
  </div>
);

export default StarRating