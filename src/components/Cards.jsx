import { Link } from "react-router";

const Cards = ({ logement }) => {
  return (
    <article className="card">
      <Link className="card-link" to={`/Logement/${logement.id}`}>
        <img className="card-image" src={logement.cover} alt={logement.title} />
        <h2 className="card-title">{logement.title}</h2>
      </Link>
    </article>
  );
};

export default Cards;