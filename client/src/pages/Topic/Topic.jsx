import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";

import SuccessMessage from "../../components/SuccessMessage/SuccessMessage";
import { useTopic } from "../../hooks/Topics/useTopics";

import "./Topic.css";

export default function Topic() {
  // GET search param
  const { title } = useParams();

  const { topic, loading } = useTopic(title);

  return loading ? (
    <li className="loading">Loading...</li>
  ) : (
    <>
      <Helmet>
        <title>{topic.title}</title>
        <meta name="description" content="Topic description" />
        {/* Topic Description */}
      </Helmet>
      <main className="topic-theme">
        <section className="intro-section topic-section">
          <SuccessMessage></SuccessMessage>

          <h1>{topic.title}</h1>
          <p className="topic-txt">{topic.description}</p>
        </section>
        {topic.sections &&
          topic.sections.map((section) => (
            <section
              key={section.id_section}
              className={`section-${section.id_section} topic-section`}
            >
              <h2>{section.title}</h2>

              {section.image_path && section.image_path !== "" && (
                <>
                  <button
                    type="button"
                    className="btn btn-primary lightboxBtn"
                    data-bs-toggle="modal"
                    data-bs-target={`#lightbox-${section.id_section}`}
                  >
                    <img
                      className="topic-img"
                      src={section.image_path}
                      alt={`Illustration: ${section.title}`}
                      referrerPolicy="no-referrer"
                    />
                  </button>

                  {/* img lightbox */}
                  <div
                    className="modal fade lightbox"
                    id={`lightbox-${section.id_section}`}
                    tabIndex="-1"
                    role="dialog"
                    aria-labelledby="lightbox-label"
                    aria-hidden="true"
                  >
                    <div
                      className="modal-dialog modal-dialog-centered"
                      id={`lightbox-dialog-${section.id_section}`}
                      role="document"
                    >
                      <div className="modal-content">
                        <div className="modal-header" hidden>
                          <h5 className="modal-title" id="lightbox-label">
                            {`Lightbox: ${section.title}`}
                          </h5>
                        </div>
                        <button
                          type="button"
                          className="close lightbox-closeBtn"
                          data-bs-dismiss="modal"
                          aria-label="Close"
                        >
                          <span aria-hidden="true">
                            <i className="bi bi-x-lg lightbox-close-icon"></i>
                          </span>
                        </button>
                        <img
                          className="topic-img--modal"
                          src={section.image_path}
                          alt={`Illustration: ${section.title}`}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}

              <p className="topic-txt">{section.text}</p>
            </section>
          ))}
      </main>
    </>
  );
}
