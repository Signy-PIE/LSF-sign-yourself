import { useState } from "react";
import posthog from "../posthog";
import "./Modal.css";

interface Props {
  onAccept: () => void;
  onDecline: () => void;
}

export default function ConsentModal({ onAccept, onDecline }: Props) {
  const [hasReadAndAgreed, setHasReadAndAgreed] = useState(false);
  const [showConditions, setShowConditions] = useState(false);

  function handleAccept() {
    posthog?.capture("consent_accepted");
    onAccept();
  }

  function handleDecline() {
    posthog?.capture("consent_declined");
    onDecline();
  }

  function handleConditionsOpen() {
    posthog?.capture("consent_conditions_opened");
    setShowConditions(true);
  }

  function handleConsentCheckboxChange(checked: boolean) {
    posthog?.capture("consent_checkbox_changed", { checked });
    setHasReadAndAgreed(checked);
  }

  return (
    <div className="modal-overlay">
      {showConditions ? (
        <section
          id="consent-terms-dialog"
          className="modal consent-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consent-title"
          aria-describedby="consent-intro"
        >
        <h2 id="consent-title">Conditions générales de contribution</h2>
        <p id="consent-intro" className="modal-lead">
          Ce site vous propose d'enregistrer de courts signes en langue des
          signes française (LSF) afin de participer à l'évolution de
          l'application. Lisez les informations ci-dessous avant de participer.
        </p>

        <section className="consent-section" aria-labelledby="data-collected">
          <h3 id="data-collected">Quelles données sont traitées ?</h3>
          <ul className="consent-list">
            <li>
              Une vidéo est capturée avec la caméra, sans piste audio.
            </li>
            <li>
              Le pseudo que vous choisissez (2 à 20 caractères), le mot signé
              et la date de dépôt sont associés à votre participation à
              l'évolution de l'application. Le pseudo et le nombre de signes
              apparaissent dans le classement public, sans durée maximale
              prédéfinie, jusqu'à une demande de suppression.
            </li>
            <li>
              Avant l'envoi, la vidéo reste dans la mémoire de cette page :
              vous pouvez la revoir, la refaire ou la supprimer. Elle n'est
              envoyée que si vous choisissez « Envoyer cette vidéo ».
            </li>
          </ul>
        </section>

        <section className="consent-section" aria-labelledby="ai-processing">
          <h3 id="ai-processing">Utilisation pour l'IA</h3>
          <p>
            La vidéo envoyée est d'abord examinée par une personne autorisée.
            Si elle est retenue, le projet prévoit d'en extraire des points
            avec MediaPipe. Il s'agit de repères situés sur les mains, les
            articulations du corps (par exemple les épaules, les coudes et les
            poignets) et certains éléments du visage (comme les yeux, le nez et
            la bouche). Pour chaque repère, le système enregistre des valeurs
            numériques de position en trois dimensions (x, y, z). Ces valeurs
            sont recentrées sur le milieu des épaules et mises à l'échelle
            selon la largeur des épaules. Une
            suite de ces positions au fil des images décrit le mouvement sous
            forme de données numériques, plutôt que sous forme de vidéo. Le
            projet prévoit d'utiliser ces données pour entraîner le modèle.
            La vidéo brute n'est pas destinée à entraîner le modèle ni à être
            partagée avec d'autres projets ou chercheurs.
            Les points extraits sont réservés à l'équipe du projet pour
            entraîner et évaluer le modèle, et ne sont pas communiqués à des
            partenaires ou chercheurs.
            L'extraction et l'entraînement ne sont pas déclenchés par l'envoi
            dans cette application ; ces traitements devront respecter ces
            finalités lorsqu'ils seront mis en œuvre.
          </p>
          <figure className="consent-keypoints-example">
            <img
              src={`${process.env.PUBLIC_URL}/lsf-tenseur-exemple.png`}
              alt="Illustration de repères MediaPipe placés sur le corps, puis représentés sous forme de squelette de points"
              width="706"
              height="691"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Illustration du repérage de points sur une image et de leur
              représentation sous forme de coordonnées. L'image sert
              d'exemple : les données exportées sont les valeurs numériques
              des repères, pas cette illustration.
            </figcaption>
          </figure>
          <p>
            Les points extraits et exportés sont conservés sans durée maximale
            prédéfinie pour l'entraînement et l'évaluation du modèle. Lors de
            l'export, le lien avec le pseudo et les données permettant
            d'identifier la personne est supprimé et n'est pas conservé.
            L'équipe ne peut donc plus relier les points exportés à la
            personne ni retrouver sa participation à partir de ces points.
          </p>
          <p>
            Un modèle déjà entraîné à partir de ces points pourra continuer à
            être utilisé même si la vidéo source et les données de contribution
            associées sont ensuite supprimées.
          </p>
        </section>

        <section className="consent-section" aria-labelledby="use-and-storage">
          <h3 id="use-and-storage">Envoi, conservation et accès</h3>
          <p>
            Lors de l'envoi, le serveur convertit la vidéo en MP4 et la place
            dans le stockage configuré pour le projet, en attente d'examen.
            Les membres autorisés de l'équipe Signy peuvent la visionner, la
            classer comme bonne ou non, et télécharger les vidéos. Le serveur
            conserve aussi le pseudo, le mot, le chemin du fichier et la date
            de dépôt.
          </p>
          <p>
            Les vidéos refusées après examen humain sont supprimées dans les
            24 heures suivant la décision. Pour les autres vidéos, vous pouvez
            demander leur suppression à tout moment par courriel à{" "}
            <a href="mailto:contact@signy.site">contact@signy.site</a>. Les
            serveurs hébergeant les données sont situés dans le centre de
            données OVHcloud de Gravelines (Nord, France). L'hébergeur est OVH
            SAS (RCS Lille Métropole 424 761 419), 2 rue Kellermann, 59100
            Roubaix, France.
          </p>
          <p>
            Les vidéos validées sont conservées sans durée maximale prédéfinie.
            Vous pouvez demander leur suppression par courriel. La demande
            entraînera aussi la suppression des données de contribution
            associées (pseudo, mot, date et chemin du fichier) ainsi que le
            retrait du pseudo et de son score du classement public. Le
            traitement de la demande est effectué par l'équipe et n'est pas
            automatisé par le site.
          </p>
        </section>

        <section className="consent-section" aria-labelledby="rights-and-contact">
          <h3 id="rights-and-contact">Vos choix et vos droits</h3>
          <p>
            Pour exercer vos droits ou demander la suppression d'une vidéo
            validée, contactez{" "}
            <a href="mailto:contact@signy.site">contact@signy.site</a>.
          </p>
        </section>

        <section className="consent-section" aria-labelledby="reference-videos">
          <h3 id="reference-videos">Vidéos de référence</h3>
          <p>
            Les vidéos d'exemple sont chargées depuis des services externes,
            notamment LSF Dico et Elix.
          </p>
        </section>

        <section className="consent-section" aria-labelledby="analytics">
          <h3 id="analytics">Mesure d'audience</h3>
          <p>
            PostHog mesure les actions dans l'application dès l'affichage de
            ce choix, que vous participiez ou non. Sont notamment enregistrés
            l'ouverture des conditions, les changements de la case et le choix
            « Je participe » ou « Je ne participe pas », ainsi que les actions
            de contribution (démarrage, fin ou suppression d'un enregistrement,
            envoi d'une vidéo, changement de mot et confirmation du pseudo).
            La vidéo et la valeur de votre pseudo ne sont pas envoyées à PostHog 
            par ces événements.
          </p>
        </section>

        <section className="consent-section" aria-labelledby="legal-basis">
          <h3 id="legal-basis">Base légale</h3>
          <p>
            Le projet retient votre consentement comme base légale envisagée
            pour les traitements décrits ci-dessus.
          </p>
        </section>

        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={() => setShowConditions(false)}>
            Retour au consentement
          </button>
        </div>
        </section>
      ) : (
        <section className="consent-prompt" aria-labelledby="consent-prompt-title">
          <h2 id="consent-prompt-title">Avant de continuer</h2>
          <p>
            Pour continuer, vous certifiez avoir lu et accepté les conditions
            générales de contribution, consultables{" "}
            <button
              className="consent-link"
              onClick={handleConditionsOpen}
              aria-haspopup="dialog"
              aria-controls="consent-terms-dialog"
            >
              ici
            </button>
            .
          </p>
          <div className="consent-prompt-actions">
            <label className="consent-checkbox">
              <input
                type="checkbox"
                checked={hasReadAndAgreed}
                onChange={(event) =>
                  handleConsentCheckboxChange(event.target.checked)
                }
              />
              <span>J'ai lu et j'accepte les conditions générales de contribution</span>
            </label>
            <div className="consent-prompt-buttons">
              <button
                className="btn btn-primary"
                onClick={handleAccept}
                disabled={!hasReadAndAgreed}
              >
                Je participe
              </button>
              <button className="btn btn-secondary" onClick={handleDecline}>
                Je ne participe pas
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
