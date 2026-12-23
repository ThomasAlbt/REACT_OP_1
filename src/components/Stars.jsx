const Stars = ({ rating }) => {
  const score = Number(rating);

  return (
    <div className="stars" aria-label={`Note : ${score} sur 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span className={star <= score ? "star is-active" : "star"} key={star} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  );
};

export default Stars;