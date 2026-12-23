const Tags = ({ tags }) => {
  return (
    <ul className="tags" aria-label="Étiquettes du logement">
      {tags.map((tag) => <li className="tag" key={tag}>{tag}</li>)}
    </ul>
  );
};

export default Tags;