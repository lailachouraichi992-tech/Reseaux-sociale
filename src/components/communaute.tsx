
import "../styles/communaute.css";
import { Link } from "react-router-dom";

export default function Communaute() {



  return (
    <>
   
      <div id="right-section">
        <i id="First-icon" className="ri-threads-fill"></i>

        <i id="Last-icon" className="ri-notification-line"></i>

        <input
          className="First-input"
          type="text"
          placeholder="Rechercher..."
        />
      </div>

      
      <div className="section-J">
        <Link to="/accueil">
          <i className="ri-home-line"></i>
        </Link>
        <br />

        <Link to="/communaute">
          <i className="ri-group-line"></i>
        </Link>
        <br />

        <Link to="/message">
          <i className="ri-chat-2-line"></i>
        </Link>
        <br />

        <Link to="/notifications">
          <i className="ri-notification-line"></i>
        </Link>
        <br />

        <Link to="/profil">
          <i className="ri-user-line"></i>
        </Link>
        <br />
      </div>


      

      {/* PROFIL */}
      <div className="Section-K">

        <div>
          <img
            id="img-A"
            src="/img/amie/homme-gai-tenant-icone-facebook_53876-71093.avif"
            alt="Profil"
          />
        </div>

        <div>
          <h3 className="first-title">
            <b>CHOURAICHI LAILA</b>
          </h3>

          <p id="Second-title">Compléter votre profil</p>
        </div>

        {/* COMMUNAUTÉS */}
        <div className="section-1">

          {/* COMMUNAUTÉ 1 */}
          <div className="section-2">
            <img
              className="img-J"
              src="/img/amie/onok-ukraine-14-juillet-2021-homme-affaires-tient-clique-icone-facebook-dans-ses-mains-reseau-social-reseau-mondial-connexion-client-donnees-reseau-international_150455-13919.jpg"
              alt="Communauté"
            />

            <h3 className="Title-1">CHOURAICHI Laila</h3>

            <p className="Phrase-2">
              Informatique / Natation / Voyage
            </p>

        
          </div>

          {/* COMMUNAUTÉ 2 */}
          <div id="section-3">
            <img
              className="img-J"
              src="/img/amie/onok-ukraine-14-juillet-2021-homme-affaires-tient-clique-icone-facebook-dans-ses-mains-reseau-social-reseau-mondial-connexion-client-donnees-reseau-international_150455-13919.jpg"
              alt="Communauté informatique"
            />

            <h3 className="Title-2">Informatique</h3>

            <p className="Phrase-2">
              Soutenance et présentation du projet final "Threads"
            </p>

          </div>

          <div id="section-4">
            <img
              className="img-J"
              src="/img/amie/onok-ukraine-14-juillet-2021-homme-affaires-tient-clique-icone-facebook-dans-ses-mains-reseau-social-reseau-mondial-connexion-client-donnees-reseau-international_150455-13919.jpg"
              alt="Création de threads"
            />

            <h3 className="Title-3">Créer un Threads</h3>

            <p className="Phrase-2">
              Organisation et adaptation
              <br />
              Création des applications Web
              <br />
              Capacité à travailler sur des projets
            </p>

          </div>

        </div>
      </div>
    </>
  );
}
