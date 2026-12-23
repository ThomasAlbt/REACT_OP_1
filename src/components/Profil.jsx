const Profil = ({ host }) => {
  return (
    <div className="profil">
      <p className="profil-name">{host.name}</p>
      <img className="profil-picture" src={host.picture} alt={host.name} />
    </div>
  );
};

export default Profil;