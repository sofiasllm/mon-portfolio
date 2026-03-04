/* ═══════════════════════════════════════════════════════════
   Projects — modal with image, description & tech stack
   ═══════════════════════════════════════════════════════════ */
(function () {
    "use strict";

    const data = {
        lexiscan: {
            title: "LexiScan",
            image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=900&q=80",
            summary:
                "Outil d'analyse lexicale et sémantique de textes : nettoyage, tokenisation, extraction d'entités nommées et visualisation des tendances linguistiques.",
            details:
                "Ce projet explore le traitement automatique du langage naturel (NLP) appliqué au français. " +
                "Il nettoie des corpus de textes, extrait des mots-clés, analyse les fréquences et génère des nuages de mots. " +
                "L'objectif est d'identifier rapidement les motifs linguistiques utiles à l'analyse de contenu, " +
                "en combinant les bibliothèques NLTK et spaCy pour la lemmatisation, le POS-tagging et la reconnaissance d'entités.",
            stack: ["Python", "NLTK", "spaCy", "Pandas", "Matplotlib"],
            github: "https://github.com/sofiasllm/LexiScan.git",
        },
        bac: {
            title: "Analyse des Résultats du Bac",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
            summary:
                "Analyse exploratoire des résultats du Baccalauréat avec statistiques descriptives, heatmaps et graphiques comparatifs.",
            details:
                "Le projet permet de comprendre les écarts de performances entre filières, académies et années " +
                "grâce à des visualisations interactives. Les données sont nettoyées et agrégées avec Pandas, " +
                "puis représentées sous forme de barplots, heatmaps et boxplots via Matplotlib et Seaborn. " +
                "L'analyse met en lumière les inégalités territoriales et les tendances historiques du baccalauréat.",
            stack: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter"],
            github: "https://github.com/sofiasllm/Analyse_Resultats_Bac.git",
        },
        fraud: {
            title: "Financial Fraud Detection",
            image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900&q=80",
            summary:
                "Pipeline complet de détection de fraude financière : préparation des données, feature engineering, entraînement de modèles et évaluation.",
            details:
                "Ce projet traite un problème de classification fortement déséquilibré. " +
                "Les transactions frauduleuses représentent moins de 1 % du dataset. " +
                "Le pipeline inclut le rééchantillonnage (SMOTE), la sélection de features, " +
                "l'entraînement de modèles (Random Forest, XGBoost) et l'évaluation via " +
                "la matrice de confusion, le recall, la précision et l'AUC-ROC. " +
                "L'accent est mis sur la minimisation des faux négatifs pour ne laisser passer aucune fraude.",
            stack: ["Python", "NumPy", "Pandas"],
            github: "https://github.com/sofiasllm/Financial-Fraud-Detection.git",
        },
    };

    const overlay = document.getElementById("project-modal");
    const imgEl = document.getElementById("modal-img");
    const titleEl = document.getElementById("modal-title");
    const descEl = document.getElementById("modal-desc");
    const detailEl = document.getElementById("modal-details");
    const techsEl = document.getElementById("modal-techs");
    const linkEl = document.getElementById("modal-link");
    const closeBtn = document.getElementById("modal-close");

    if (!overlay) return;

    function open(key) {
        const project = data[key];
        if (!project) return;

        imgEl.src = project.image;
        imgEl.alt = project.title;
        titleEl.textContent = project.title;
        titleEl.dataset.text = project.title;
        descEl.textContent = project.summary;
        detailEl.textContent = project.details;
        linkEl.href = project.github;
        techsEl.innerHTML = "";
        project.stack.forEach((tech) => {
            const chip = document.createElement("span");
            chip.className = "tag";
            chip.textContent = tech;
            techsEl.appendChild(chip);
        });

        overlay.classList.add("open");
        document.body.style.overflow = "hidden";
    }

    function close() {
        overlay.classList.remove("open");
        document.body.style.overflow = "";
    }

    document.querySelectorAll(".project-card").forEach((card) => {
        card.addEventListener("click", () => open(card.dataset.project));
    });

    closeBtn?.addEventListener("click", close);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
})();
