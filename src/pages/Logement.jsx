import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getProperties } from "../api/properties";
import Dropdown from "../components/Dropdown";
import Profil from "../components/Profil";
import Stars from "../components/Stars";
import Tags from "../components/Tags";
import Footer from "../layout/Footer";
import Header from "../layout/Header";
import Carousel from "../components/Carousel";
import "../assets/scss/logement/Logement.scss";
import "../assets/scss/logement/Carousel.scss";
import "../assets/scss/logement/Details.scss";
import "../assets/scss/logement/Dropdown.scss";

const LogementPage = () => {
  const { id } = useParams();
  const [result, setResult] = useState({ id: null, logement: null, error: "" });

  useEffect(() => {
    let isCurrent = true;

    const loadLogement = async () => {
      try {
        const logements = await getProperties();
        const selectedLogement = logements.find((property) => String(property.id) === id);

        if (!selectedLogement) {
          if (isCurrent) {
            setResult({ id, logement: null, error: "Logement introuvable." });
          }
          return;
        }

        if (isCurrent) {
          setResult({ id, logement: selectedLogement, error: "" });
        }
      } catch (requestError) {
        if (isCurrent) {
          setResult({ id, logement: null, error: requestError.message });
        }
      }
    };

    loadLogement();

    return () => {
      isCurrent = false;
    };
  }, [id]);

  if (result.id === id && result.error) {
    return (
      <>
        <Header />
        <main className="logement-page">
          <p className="logement-error" role="alert">{result.error}</p>
        </main>
        <Footer />
      </>
    );
  }

  if (result.id !== id || !result.logement) {
    return (
      <>
        <Header />
        <main className="logement-page">
          <p className="logement-loading">Chargement du logement...</p>
        </main>
        <Footer />
      </>
    );
  }

  const logement = result.logement;

  return (
    <>
      <Header />
      <main className="logement-page">
        <Carousel
          pictures={logement.pictures?.length ? logement.pictures : [logement.cover]}
          title={logement.title}
        />

        <section className="logement-details">
          <div className="logement-info">
            <h1>{logement.title}</h1>
            <p className="logement-location">{logement.location}</p>
            <Tags tags={logement.tags || []} />
          </div>

          <div className="logement-host">
            <Profil host={logement.host} />
            <Stars rating={logement.rating} />
          </div>
        </section>

        <section className="logement-dropdowns" aria-label="Informations sur le logement">
          <Dropdown title="Description" content={logement.description} />
          <Dropdown title="Équipements" content={logement.equipments || []} />
        </section>
      </main>
      <Footer />
    </>
  );
};

export default LogementPage;