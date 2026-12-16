import { useEffect, useState } from "react";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import Cards from "../components/Cards";
import { getProperties } from "../api/properties";

const HomePage = () => {
  const [logements, setLogements] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProperties = async () => {
      try {
        setLogements(await getProperties());
      } catch (requestError) {
        setError(requestError.message);
      }
    };

    loadProperties();
  }, []);

  return (
    <>
      <Header />
      <main>
        <section className="hero-banner">
          <h2>Chez vous, partout et ailleurs</h2>
        </section>
        <section className="cards-grid" aria-label="Logements disponibles">
          {error && <p role="alert">{error}</p>}
          {logements.map((logement) => (
            <Cards key={logement.id} logement={logement} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
};

export default HomePage;