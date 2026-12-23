import { useState } from "react";

const Dropdown = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="dropdown">
      <button
        className="dropdown-title"
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        {title}
        <span className={`dropdown-arrow${isOpen ? " is-open" : ""}`} aria-hidden="true">
         ⌃
        </span>
      </button>
      {isOpen && (
        <div className="dropdown-content">
          {Array.isArray(content) ? (
            <ul>
              {content.map((item) => <li key={item}>{item}</li>)}
            </ul>
          ) : (
            <p>{content}</p>
          )}
        </div>
      )}
    </section>
  );
};

export default Dropdown;