(() => {
  "use strict";

  const STORAGE_KEY = "portfolio-language";
  const SUPPORTED_LANGUAGES = ["en", "de", "fr"];
  const NEXT_LANGUAGE = { en: "de", de: "fr", fr: "en" };

  const translations = {
    en: {},
    de: {
      pageTitle: "Ahmed Kandil | Computational Engineer · CFD · HPC",
      pageDescription: "Portfolio von Ahmed Kandil: CFD, numerische Methoden, wissenschaftliche Software, HPC, Simulationsvalidierung und Forschungserfahrung.",
      skip: "Zum Inhalt springen", "nav.projects": "Projekte", "nav.experience": "Erfahrung", "nav.education": "Ausbildung", "nav.skills": "Kompetenzen", "nav.cv": "Lebenslauf", "nav.contact": "Kontakt",
      "hero.eyebrow": "COMPUTATIONAL ENGINEER · WISSENSCHAFTLICHES RECHNEN",
      "hero.headline": "Ingenieursimulation, numerische Methoden und wissenschaftliche Software.",
      "hero.text": "Ich entwickle aus physikalischen Modellen reproduzierbare Rechenworkflows. Masterstudent an der Bergischen Universität Wuppertal mit Forschungserfahrung bei Fraunhofer FFB, der RWTH Aachen und der Universität Wuppertal sowie industrieller CFD-Erfahrung.",
      "actions.projects": "Projekte ansehen", "actions.downloadCv": "Lebenslauf herunterladen", "actions.viewCv": "Lebenslauf ansehen",
      "summary.title": "Auf einen Blick", "summary.researchLabel": "Forschungserfahrung", "summary.focusLabel": "Schwerpunkt", "summary.focus": "CFD · numerische Methoden · Validierung · HPC", "summary.programmingLabel": "Programmierung", "summary.parallelLabel": "Paralleles Rechnen", "summary.languagesLabel": "Sprachen", "summary.languages": "Englisch C1 · Deutsch B2 · Arabisch Muttersprache",
      "proof.physicsTitle": "Physik und Numerik", "proof.physicsText": "Grundgleichungen, Diskretisierung, Randbedingungen und Solverlogik.", "proof.softwareTitle": "Wissenschaftliche Software", "proof.softwareText": "Reproduzierbarer Code, strukturierte Ausgaben, Automatisierung und versionierte Workflows.", "proof.validationTitle": "Validierungsorientierung", "proof.validationText": "Analytische Prüfungen, Benchmarkdaten, Experimente, Datenqualitätsprüfungen und Grenzen.", "proof.hpcTitle": "HPC-Workflows", "proof.hpcText": "Serielle Baselines, MPI, OpenMP, CUDA-Prototypen, SLURM-Studien und Leistungsvergleiche.",
      "projects.eyebrow": "Ausgewählte Arbeiten im Scientific Computing", "projects.title": "Projekte", "projects.intro": "Die Projekte zeigen numerische Methode, Implementierungsentscheidungen, Validierungslogik, erzeugte Ergebnisse und aktuelle Grenzen.",
      "projects.feature.label": "In Arbeit · Hauptprojekt des Portfolios · CFD/HPC-Benchmark", "projects.feature.text": "Reproduzierbarer Vergleich von C-, C++-, Python- und MATLAB/Octave-Cavity-Solvern mit räumlicher MPI-Gebietszerlegung, OpenMP und hybrider Ausführung. CUDA bleibt experimentell.", "projects.feature.workflowLabel": "Forschungsworkflow:", "projects.feature.workflow": "Festschritt-Performance der Stromfunktion-Wirbelstärke-Formulierung von der Referenzvalidierung per Druckkorrektur trennen. Vergleichbare Rechenlasten, dokumentierte Grenzen und wiederholte Laufzeitmessungen.", "projects.caseStudy": "Fallstudie lesen", "projects.repository": "GitHub-Repository",
      "projects.rust.label": "Abgeschlossen · v1.0.0 · Rust · FVM", "projects.rust.text": "Abhängigkeitsfreier zweidimensionaler Solver für stationäre Wärmeleitung mit zellzentrierter Finite-Volumen-Methode und Gauss-Seidel-Iteration.", "projects.rust.proof": "80 × 80 Kontrollvolumen · Konvergenzüberwachung · CSV/SVG-Ausgabe · CI",
      "projects.lbm.label": "Abgeschlossen · C++ · LBM", "projects.lbm.text": "D2Q9-BGK-Solver für Kanalströmung mit Volumenkraft, Bounce-Back-Wänden und periodischer Behandlung in Strömungsrichtung.", "projects.lbm.proof": "Verifikation des Geschwindigkeitsprofils mit analytischer Lösung · GitHub Actions",
      "projects.tsp.label": "Abgeschlossen · korrigierter wiederholter Benchmark · C · MPI", "projects.tsp.text": "Parallel Tempering mit verteiltem Speicher, TSPLIB-kompatiblen EUC_2D-Tourgewichten und wiederholter Strong-Scaling-Messung mit festen Seeds.", "projects.tsp.proof": "30 Läufe · Berlin52-Optimum 7542 in jedem Lauf · Median 10,83× bei 24 MPI-Prozessen",
      "projects.jps.label": "Abgeschlossen · Python · Fußgängerdynamik", "projects.jps.text": "Workflow für Fußgängerströme und Evakuierung mit Gebäudegeometrie, Ausgangszuweisung, Trajektorien und Szenarienvergleich.", "projects.jps.proof": "WKT-Geometrie · SQLite-Trajektorien · Postprocessing",
      "projects.cpp.label": "Solver-Entwicklungsstudie · C++17 · CFD", "projects.cpp.text": "Finite-Differenzen-Solver mit Druckkorrektur, strukturierten Netzen, Konvergenzdiagnostik und Mittellinienvergleich mit Benchmarkdaten.",
      "projects.matlab.label": "Abgeschlossen · MATLAB · CFD", "projects.matlab.text": "MATLAB-Referenzimplementierung mit schleifenbasierten und vektorisierten Prädiktoren, automatisierten Parameterstudien und dokumentierten Konvergenzgrenzen.", "projects.matlab.proof": "72 konfigurierte Fälle · 44 innerhalb der gewählten Ghia-Grenzen",
      "experience.eyebrow": "Forschungs- und Berufserfahrung", "experience.title": "Engineering, Forschung und Validierung", "dates.present2026": "06/2026 - heute", "dates.presentJan2026": "01/2026 - heute", "experience.ffb.title": "Wissenschaftliche Hilfskraft – Simulation", "experience.ffb.text": "Forschungsunterstützung in Simulationsmethodik, numerischer Modellierung und reproduzierbarer Analyse. Projektdetails sind nicht öffentlich.", "experience.uni.title": "Wissenschaftliche Hilfskraft – Simulationsvalidierung", "experience.uni.org": "Bergische Universität Wuppertal", "experience.uni.text": "Validierung von Fußgängerdynamiksimulationen mit experimentellen Videodaten, Aufbau reproduzierbarer Python/OpenCV-Pipelines für Zählung und Datenqualitätsprüfung sowie Ableitung quantitativer Durchflusskennwerte für 30 s und 60 s.", "experience.vorwerk.title": "Werkstudent – CFD Engineer", "experience.vorwerk.text": "Entwicklung stationärer und transienter STAR-CCM+-Modelle für turbulente Innenströmungen, Wärme- und Stofftransport, Partikeltransport und Phasenwechsel; Automatisierung von Berichten und Diagrammen mit Java-Makros.", "experience.grind.title": "CFD Engineer", "experience.grind.text": "Durchführung dreidimensionaler ANSYS-Fluent-Studien für industrielle Luftströmung, HLK und Thermomanagement, einschließlich Geometrie, Vernetzung, Physiksetup, Verfeinerungsstudien und Kundenberichten.",
      "education.eyebrow": "Ausbildung und Qualifikationen", "education.title": "Akademischer Hintergrund", "education.msc.date": "2023 – heute · Studium läuft", "education.msc.text": "Masterstudium mit laufender Forschungsarbeit.", "education.msc.courses": "Relevante Studienbereiche: Hochleistungsrechnen, parallele Algorithmen, numerische Methoden, Computational Fluid Mechanics, OpenFOAM-Modellierung, Datenanalyse, mathematisches maschinelles Lernen und Bayesian Learning.", "education.bsc.title": "Bachelorabschluss in Mechatronik", "education.bsc.org": "Mansoura University · Ägypten", "education.bsc.grade": "CGPA 3,21/4,00; Gesamtnote B, Very Good (85,11 %); Bachelorarbeit A+.", "education.bsc.thesis": "Bachelorarbeit: Entwicklung eines effizienten mikroberippten Kühlsystems für das Thermomanagement von Mikroprozessoren.", "education.cswe.text": "Fortgeschrittene SOLIDWORKS-Zertifizierung als Ergänzung zu meinem Hintergrund in Konstruktion, CAD, Simulationsvorbereitung, Fertigungsgerechtigkeit und technischer Kommunikation.", "education.cswe.link": "Verifizierte Qualifikation ansehen",
      "skills.eyebrow": "Technische Kompetenzen", "skills.title": "Werkzeuge und Methoden", "skills.programming.title": "Programmierung", "skills.parallel.title": "Paralleles Rechnen und GPU", "skills.parallel.text": "MPI, OpenMP, CUDA, SLURM, Linux und HPC-Workflows", "skills.software.title": "Simulationssoftware", "skills.workflow.title": "Workflow für wissenschaftliche Software", "skills.workflow.text": "Git/GitHub, Cargo, Make, Linux-Kommandozeile, Skripting, reproduzierbare Ausgaben und GitHub Actions", "skills.data.title": "Datenanalyse und Computer Vision", "skills.data.text": "NumPy, pandas, OpenCV, automatisiertes Postprocessing, Datenqualitätsprüfungen und quantitative Vergleiche", "skills.numerics.title": "Numerische Methoden", "skills.numerics.text": "Finite-Volumen-Methoden, finite Differenzen, Druckkorrektur, Lattice-Boltzmann-Methoden, Konvergenzanalyse, Netzverfeinerung und Validierung", "skills.heat": "Wärmeübertragung", "skills.mass": "Stofftransport", "skills.humidity": "Feuchtetransport", "skills.validation": "Validierung",
      "contact.eyebrow": "Kontakt", "contact.title": "Engineering- und Forschungsanfragen", "contact.text": "Für technische Zusammenarbeit, berufliche Anfragen oder freiberufliche Engineering-Projekte kontaktieren Sie mich per E-Mail oder über mein Upwork-Profil.", "contact.email": "E-Mail", footer: "© 2026 Ahmed Kandil · Erstellt mit GitHub Pages",
      "cv.eyebrow": "Aktueller Lebenslauf", "cv.intro": "Computational Engineer und Masterstudent mit Schwerpunkt CFD, numerische Methoden, wissenschaftliche Software und HPC.", "cv.download": "Ahmed_Kandil_CV.pdf herunterladen", "cv.open": "PDF in neuem Tab öffnen", "cv.back": "Zurück zum Portfolio", "cv.details": "Lebenslaufdetails", "cv.focusLabel": "Fachlicher Schwerpunkt", "cv.focus": "Computational Engineering · CFD · HPC", "cv.positionsLabel": "Aktuelle Positionen", "cv.graduationLabel": "Abschluss", "cv.graduation": "Masterstudium läuft", "cv.locationLabel": "Standort", "cv.previewEyebrow": "PDF-Vorschau", "cv.full": "Vollständiger Lebenslauf", "cv.previewText": "Die Download-Schaltfläche speichert genau die hier angezeigte PDF als Ahmed_Kandil_CV.pdf.", "cv.footer": "© 2026 Ahmed Kandil · Lebenslauf"
    },
    fr: {
      pageTitle: "Ahmed Kandil | Ingénierie numérique · CFD · HPC",
      pageDescription: "Portfolio d’Ahmed Kandil : CFD, méthodes numériques, logiciels scientifiques, calcul haute performance, validation de simulations et expérience en recherche.",
      skip: "Aller au contenu", "nav.projects": "Projets", "nav.experience": "Expérience", "nav.education": "Formation", "nav.skills": "Compétences", "nav.cv": "CV", "nav.contact": "Contact",
      "hero.eyebrow": "INGÉNIEUR NUMÉRIQUE · CHERCHEUR EN CALCUL SCIENTIFIQUE",
      "hero.headline": "Simulation numérique, méthodes numériques et logiciels scientifiques.",
      "hero.text": "Je transforme les modèles physiques en workflows de calcul reproductibles. Étudiant en master à l’Université de Wuppertal, avec une expérience en recherche chez Fraunhofer FFB, à la RWTH Aachen et à l’Université de Wuppertal, ainsi qu’en CFD industrielle.",
      "actions.projects": "Voir les projets", "actions.downloadCv": "Télécharger le CV", "actions.viewCv": "Voir le CV",
      "summary.title": "En bref", "summary.researchLabel": "Expérience en recherche", "summary.focusLabel": "Domaines", "summary.focus": "CFD · méthodes numériques · validation · HPC", "summary.programmingLabel": "Programmation", "summary.parallelLabel": "Calcul parallèle", "summary.languagesLabel": "Langues", "summary.languages": "Anglais C1 · Allemand B2 · Arabe langue maternelle",
      "proof.physicsTitle": "Physique et méthodes numériques", "proof.physicsText": "Équations gouvernantes, discrétisation, conditions aux limites et logique des solveurs.", "proof.softwareTitle": "Logiciels scientifiques", "proof.softwareText": "Code reproductible, sorties structurées, automatisation et workflows versionnés.", "proof.validationTitle": "Approche de validation", "proof.validationText": "Vérifications analytiques, données de référence, expériences, contrôles de qualité des données et limites.", "proof.hpcTitle": "Workflows HPC", "proof.hpcText": "Références sérielles, MPI, OpenMP, prototypes CUDA, études SLURM et comparaison des performances.",
      "projects.eyebrow": "Sélection de travaux en calcul scientifique", "projects.title": "Projets", "projects.intro": "Les projets présentent la méthode numérique, les choix d’implémentation, la logique de validation, les résultats générés et les limites actuelles.",
      "projects.feature.label": "En cours · Projet principal du portfolio · Benchmark CFD/HPC", "projects.feature.text": "Comparaison reproductible de solveurs de cavité en C, C++, Python et MATLAB/Octave, avec décomposition spatiale MPI, OpenMP et exécution hybride. CUDA reste expérimental.", "projects.feature.workflowLabel": "Workflow de recherche :", "projects.feature.workflow": "Séparer les performances à pas fixes (fonction de courant–vorticité) de la validation de référence par correction de pression. Comparer des charges équivalentes, documenter les limites et archiver les mesures répétées.", "projects.caseStudy": "Lire l’étude de cas", "projects.repository": "Dépôt GitHub",
      "projects.rust.label": "Terminé · v1.0.0 · Rust · FVM", "projects.rust.text": "Solveur bidimensionnel sans dépendances pour la conduction thermique stationnaire, basé sur une formulation volumes finis centrée sur les cellules et une itération de Gauss-Seidel.", "projects.rust.proof": "80 × 80 volumes de contrôle · suivi de convergence · sorties CSV/SVG · CI",
      "projects.lbm.label": "Terminé · C++ · LBM", "projects.lbm.text": "Solveur D2Q9 BGK pour écoulement en canal, avec force volumique, parois bounce-back et traitement périodique dans la direction de l’écoulement.", "projects.lbm.proof": "Vérification analytique du profil de vitesse · GitHub Actions",
      "projects.tsp.label": "Terminé · benchmark répété corrigé · C · MPI", "projects.tsp.text": "Parallel tempering à mémoire distribuée avec poids EUC_2D compatibles TSPLIB et mesures répétées de strong scaling avec graines fixes.", "projects.tsp.proof": "30 exécutions · optimum Berlin52 de 7542 à chaque exécution · médiane 10,83× avec 24 processus MPI",
      "projects.jps.label": "Terminé · Python · Dynamique piétonne", "projects.jps.text": "Workflow d’écoulement piéton et d’évacuation avec géométrie du bâtiment, affectation des sorties, trajectoires et comparaison de scénarios.", "projects.jps.proof": "Géométrie WKT · trajectoires SQLite · post-traitement",
      "projects.cpp.label": "Étude de développement de solveur · C++17 · CFD", "projects.cpp.text": "Solveur par différences finies avec correction de pression, maillages structurés, diagnostics de convergence et comparaison des profils centraux avec des données de référence.",
      "projects.matlab.label": "Terminé · MATLAB · CFD", "projects.matlab.text": "Implémentation MATLAB de référence avec prédicteurs en boucles et vectorisés, études paramétriques automatisées et limites de convergence documentées.", "projects.matlab.proof": "72 cas configurés · 44 dans les limites Ghia sélectionnées",
      "experience.eyebrow": "Expérience en recherche et professionnelle", "experience.title": "Ingénierie, recherche et validation", "dates.present2026": "06/2026 - aujourd’hui", "dates.presentJan2026": "01/2026 - aujourd’hui", "experience.ffb.title": "Assistant de recherche – Simulation", "experience.ffb.text": "Soutien à la recherche en méthodologie de simulation, modélisation numérique et analyse reproductible. Les détails du projet ne sont pas publics.", "experience.uni.title": "Assistant de recherche – Validation de simulations", "experience.uni.org": "Université de Wuppertal", "experience.uni.text": "Validation de simulations de dynamique piétonne à partir de données vidéo expérimentales, développement de pipelines Python/OpenCV pour le comptage et le contrôle de qualité des données, et calcul de métriques quantitatives de débit sur 30 s et 60 s.", "experience.vorwerk.title": "Étudiant salarié – CFD", "experience.vorwerk.text": "Développement de modèles STAR-CCM+ stationnaires et transitoires pour les écoulements internes turbulents, les transferts de chaleur et de masse, le transport de particules et les changements de phase ; automatisation des rapports et graphiques avec des macros Java.", "experience.grind.title": "Ingénieur CFD", "experience.grind.text": "Réalisation d’études ANSYS Fluent tridimensionnelles pour des projets industriels d’écoulement d’air, de CVC et de gestion thermique, incluant géométrie, maillage, configuration physique, études de raffinement et rapports destinés aux clients.",
      "education.eyebrow": "Formation et certifications", "education.title": "Parcours académique", "education.msc.date": "2023 – aujourd’hui · diplôme en cours", "education.msc.text": "Master en cours, comprenant un mémoire de recherche.", "education.msc.courses": "Domaines d’étude pertinents : calcul haute performance, algorithmes parallèles, méthodes numériques, mécanique des fluides numérique, modélisation OpenFOAM, analyse de données, apprentissage automatique mathématique et apprentissage bayésien.", "education.bsc.title": "Licence en ingénierie mécatronique", "education.bsc.org": "Université de Mansoura · Égypte", "education.bsc.grade": "CGPA 3,21/4,00 ; note globale B, Very Good (85,11 %) ; mémoire de licence A+.", "education.bsc.thesis": "Mémoire : conception d’un système de refroidissement efficace à micro-ailettes pour la gestion thermique des microprocesseurs.", "education.cswe.text": "Certification avancée SOLIDWORKS complétant une expérience plus large en conception, CAO, préparation de simulations, aptitude à la fabrication et communication technique.", "education.cswe.link": "Voir la certification vérifiée",
      "skills.eyebrow": "Expertise technique", "skills.title": "Outils et méthodes", "skills.programming.title": "Programmation", "skills.parallel.title": "Calcul parallèle et GPU", "skills.parallel.text": "MPI, OpenMP, CUDA, SLURM, Linux et workflows HPC", "skills.software.title": "Logiciels de simulation", "skills.workflow.title": "Workflow de logiciel scientifique", "skills.workflow.text": "Git/GitHub, Cargo, Make, ligne de commande Linux, scripts, sorties reproductibles et GitHub Actions", "skills.data.title": "Données et vision par ordinateur", "skills.data.text": "NumPy, pandas, OpenCV, post-traitement automatisé, contrôles de qualité des données et comparaison quantitative", "skills.numerics.title": "Méthodes numériques", "skills.numerics.text": "Méthodes des volumes finis, différences finies, correction de pression, méthodes de Boltzmann sur réseau, analyse de convergence, raffinement de maillage et validation", "skills.heat": "Transfert thermique", "skills.mass": "Transfert de masse", "skills.humidity": "Transport de l’humidité", "skills.validation": "Validation",
      "contact.eyebrow": "Contact", "contact.title": "Échangeons sur vos projets d’ingénierie et de recherche", "contact.text": "Pour toute collaboration technique, demande professionnelle ou mission freelance en ingénierie, contactez-moi par e-mail ou via mon profil Upwork.", "contact.email": "E-mail", footer: "© 2026 Ahmed Kandil · Réalisé avec GitHub Pages",
      "cv.eyebrow": "Curriculum vitae actuel", "cv.intro": "Ingénieur numérique et étudiant en master spécialisé en CFD, méthodes numériques, logiciels scientifiques et HPC.", "cv.download": "Télécharger Ahmed_Kandil_CV.pdf", "cv.open": "Ouvrir le PDF dans un nouvel onglet", "cv.back": "Retour au portfolio", "cv.details": "Détails du CV", "cv.focusLabel": "Domaine professionnel", "cv.focus": "Ingénierie numérique · CFD · HPC", "cv.positionsLabel": "Postes actuels", "cv.graduationLabel": "Diplôme", "cv.graduation": "Master en cours", "cv.locationLabel": "Lieu", "cv.previewEyebrow": "Aperçu PDF", "cv.full": "CV complet", "cv.previewText": "Le bouton de téléchargement enregistre exactement le PDF affiché ici sous le nom Ahmed_Kandil_CV.pdf.", "cv.footer": "© 2026 Ahmed Kandil · Curriculum Vitae"
    }
  };

  Object.assign(translations.de, {
  "nav.services": "Dienstleistungen",
  "nav.upwork": "Upwork",
  "hero.eyebrow": "COMPUTATIONAL ENGINEER · WISSENSCHAFTLICHES RECHNEN",
  "hero.headline": "Ingenieursimulation, numerische Methoden und wissenschaftliche Software.",
  "hero.text": "Ich entwickle aus physikalischen Modellen reproduzierbare Rechenworkflows. Masterstudent an der Bergischen Universität Wuppertal mit Forschungserfahrung bei Fraunhofer FFB, der RWTH Aachen und der Universität Wuppertal sowie industrieller CFD-Erfahrung.",
  "actions.upwork": "Upwork-Profil ansehen",
  "actions.services": "Engineering-Dienstleistungen",
  "actions.viewCv": "Lebenslauf ansehen",
  "summary.researchLabel": "Forschungserfahrung",
  "projects.feature.text": "Reproduzierbarer Vergleich von C-, C++-, Python- und MATLAB/Octave-Cavity-Solvern mit räumlicher MPI-Gebietszerlegung, OpenMP und hybrider Ausführung. CUDA bleibt experimentell.",
  "projects.feature.workflow": "Festschritt-Performance der Stromfunktion-Wirbelstärke-Formulierung von der Referenzvalidierung per Druckkorrektur trennen. Vergleichbare Rechenlasten, dokumentierte Grenzen und wiederholte Laufzeitmessungen.",
  "feature.caption": "Druckkorrektur-Referenz · Re = 1000",
  "feature.metrics": "Ausgewählter archivierter Festschritt-Benchmark: N = 128, Re = 400, drei Wiederholungen pro Konfiguration. Speedup gegenüber der jeweiligen Ein-Kern-Referenz.",
  "services.title": "Engineering-Dienstleistungen",
  "services.intro": "Unabhängige Unterstützung bei Engineering und Programmierung. Problemstellung, Annahmen, Abnahmekriterien und Ergebnisse werden vor Projektbeginn vereinbart.",
  "services.cfd.title": "CFD & thermische Simulation",
  "services.cfd.text": "OpenFOAM, ANSYS Fluent und STAR-CCM+: Strömungs- und Wärmemodellierung, Netzprüfungen, Randbedingungen und aussagekräftige Diagramme.",
  "services.code.title": "Wissenschaftliche Software",
  "services.code.text": "Python, C/C++, MATLAB und Rust: numerische Solver, reproduzierbare Skripte, Dokumentation, Tests und strukturierte Ergebnisse.",
  "services.data.title": "Automatisierung & HPC",
  "services.data.text": "Postprocessing, Parameterstudien, Benchmark-Design, MPI/OpenMP-Workflows und Leistungsdiagnostik.",
  "services.cta": "Projekt auf Upwork besprechen",
  "services.note": "Aufträge unterliegen Verfügbarkeit, Vertraulichkeit und erforderlichen Genehmigungen.",
  "experience.rwth.title": "Wissenschaftliche Hilfskraft",
  "experience.rwth.text": "Forschungsunterstützung in Computational Engineering und wissenschaftlichem Rechnen. Projektdetails sind nicht öffentlich.",
  "dates.presentSep2026": "09/2026 – heute",
  "experience.ffb.text": "Forschungsunterstützung in Simulationsmethodik, numerischer Modellierung und reproduzierbarer Analyse. Projektdetails sind nicht öffentlich.",
  "education.msc.date": "2023 – heute · Studium läuft",
  "education.msc.text": "Masterstudium mit laufender Forschungsarbeit.",
  "contact.title": "Engineering- und Forschungsanfragen",
  "contact.text": "Für technische Zusammenarbeit, berufliche Anfragen oder freiberufliche Engineering-Projekte kontaktieren Sie mich per E-Mail oder über mein Upwork-Profil.",
  "cv.intro": "Computational Engineer und Masterstudent mit Schwerpunkt CFD, numerische Methoden, wissenschaftliche Software und HPC.",
  "cv.graduation": "Masterstudium läuft",
  "cv.print": "Drucken / als PDF speichern",
  "cv.public": "Öffentlicher Lebenslauf · Dezember 2026"
});
  Object.assign(translations.fr, {
  "nav.services": "Services",
  "nav.upwork": "Upwork",
  "hero.eyebrow": "INGÉNIEUR NUMÉRIQUE · CHERCHEUR EN CALCUL SCIENTIFIQUE",
  "hero.headline": "Simulation numérique, méthodes numériques et logiciels scientifiques.",
  "hero.text": "Je transforme les modèles physiques en workflows de calcul reproductibles. Étudiant en master à l’Université de Wuppertal, avec une expérience en recherche chez Fraunhofer FFB, à la RWTH Aachen et à l’Université de Wuppertal, ainsi qu’en CFD industrielle.",
  "actions.upwork": "Voir le profil Upwork",
  "actions.services": "Services d’ingénierie",
  "actions.viewCv": "Voir le CV",
  "summary.researchLabel": "Expérience en recherche",
  "projects.feature.text": "Comparaison reproductible de solveurs de cavité en C, C++, Python et MATLAB/Octave, avec décomposition spatiale MPI, OpenMP et exécution hybride. CUDA reste expérimental.",
  "projects.feature.workflow": "Séparer les performances à pas fixes (fonction de courant–vorticité) de la validation de référence par correction de pression. Comparer des charges équivalentes, documenter les limites et archiver les mesures répétées.",
  "feature.caption": "Référence par correction de pression · Re = 1000",
  "feature.metrics": "Benchmark archivé à nombre de pas fixes : N = 128, Re = 400, trois répétitions par configuration. Accélération par rapport à la référence monocœur de chaque implémentation.",
  "services.title": "Services d’ingénierie",
  "services.intro": "Assistance indépendante en ingénierie et programmation. Le problème, les hypothèses, les critères d’acceptation et les livrables sont définis avant le début du projet.",
  "services.cfd.title": "CFD et simulation thermique",
  "services.cfd.text": "OpenFOAM, ANSYS Fluent et STAR-CCM+ : modélisation des écoulements et des transferts thermiques, vérification du maillage, conditions aux limites et graphiques.",
  "services.code.title": "Logiciels scientifiques",
  "services.code.text": "Python, C/C++, MATLAB et Rust : solveurs numériques, scripts reproductibles, documentation, tests et résultats structurés.",
  "services.data.title": "Automatisation et HPC",
  "services.data.text": "Post-traitement, études paramétriques, conception de benchmarks, workflows MPI/OpenMP et diagnostics de performance.",
  "services.cta": "Discuter d’un projet sur Upwork",
  "services.note": "Les missions sont soumises à la disponibilité, à la confidentialité et aux autorisations applicables.",
  "experience.rwth.title": "Assistant de recherche",
  "experience.rwth.text": "Soutien à la recherche en ingénierie numérique et calcul scientifique. Les détails du projet ne sont pas publics.",
  "dates.presentSep2026": "09/2026 – aujourd’hui",
  "experience.ffb.text": "Soutien à la recherche en méthodologie de simulation, modélisation numérique et analyse reproductible. Les détails du projet ne sont pas publics.",
  "education.msc.date": "2023 – aujourd’hui · diplôme en cours",
  "education.msc.text": "Master en cours, comprenant un mémoire de recherche.",
  "contact.title": "Échangeons sur vos projets d’ingénierie et de recherche",
  "contact.text": "Pour toute collaboration technique, demande professionnelle ou mission freelance en ingénierie, contactez-moi par e-mail ou via mon profil Upwork.",
  "cv.intro": "Ingénieur numérique et étudiant en master spécialisé en CFD, méthodes numériques, logiciels scientifiques et HPC.",
  "cv.graduation": "Master en cours",
  "cv.print": "Imprimer / enregistrer en PDF",
  "cv.public": "CV public · décembre 2026"
});
  Object.assign(translations.de, {
  "home.nav.leadership": "Engagement",
  "home.freelance": "Freelance-Portfolio",
  "home.figure.label": "Aus dem öffentlichen Solver-Benchmark",
  "home.figure.caption": "MATLAB-Deckelströmung · Vergleich mit Referenzwerten von Ghia et al. Der Vergleich allein weist keine Konvergenz nach.",
  "home.stat.mpi": "Python-MPI-Beschleunigung, 16 Prozesse · feste Schrittzahl",
  "home.stat.tsp": "Mediane TSP-Beschleunigung, 24 MPI-Prozesse · 30 Läufe insgesamt",
  "home.stat.matlab": "MATLAB-Fälle innerhalb ausgewählter Ghia-Fehlergrenzen; alle erreichten das Iterationslimit",
  "home.demo.label": "Interaktives Ingenieurbeispiel",
  "home.demo.title": "Referenzrechner für laminare Rohrströmung",
  "home.demo.text": "Reynolds-Zahl, Druckverlust und analytisches Geschwindigkeitsprofil erkunden. Transparente Referenzrechnung mit CSV-Export, kein Kundenprojekt und keine CFD-Simulation.",
  "home.demo.cta": "Rechner öffnen (Englisch)",
  "home.leadership.title": "Ingenieurleitung und Jurytätigkeit",
  "home.leadership.swiss": "Design-Juror",
  "home.leadership.france": "Aerodynamik-Juror",
  "home.leadership.poland": "Juror für Kosten und Fertigung",
  "home.leadership.chief": "Chefingenieur und Leiter Aerodynamik",
  "home.leadership.chiefText": "Koordination eines Teams von etwa 60 Mitgliedern und Leitung eines siebenköpfigen Aerodynamikteams.",
  "home.leadership.green": "Erfahrung in einem deutschen Formula-Student-Team.",
  "home.motion": "Animation der Evakuierung in der Fallstudie verfügbar."
});
  Object.assign(translations.fr, {
  "home.nav.leadership": "Engagement",
  "home.freelance": "Portfolio freelance",
  "home.figure.label": "Issu du benchmark public du solveur",
  "home.figure.caption": "Cavité entraînée sous MATLAB · comparaison aux valeurs de référence de Ghia et al. La comparaison seule ne démontre pas la convergence.",
  "home.stat.mpi": "Accélération Python MPI, 16 processus · benchmark à pas fixes",
  "home.stat.tsp": "Accélération médiane TSP, 24 processus MPI · 30 exécutions au total",
  "home.stat.matlab": "Cas MATLAB respectant les seuils d’erreur Ghia choisis ; tous ont atteint la limite d’itérations",
  "home.demo.label": "Exemple interactif d’ingénierie",
  "home.demo.title": "Calculateur de référence pour l’écoulement laminaire en conduite",
  "home.demo.text": "Explorez le nombre de Reynolds, la perte de charge et le profil analytique de vitesse. Calcul de référence transparent avec export CSV, ni mission client ni simulation CFD.",
  "home.demo.cta": "Ouvrir le calculateur (anglais)",
  "home.leadership.title": "Leadership technique et jury",
  "home.leadership.swiss": "Juge de conception",
  "home.leadership.france": "Juge en aérodynamique",
  "home.leadership.poland": "Juge des coûts et de la fabrication",
  "home.leadership.chief": "Ingénieur en chef et responsable aérodynamique",
  "home.leadership.chiefText": "Coordination d’une équipe d’environ 60 membres et direction d’une équipe aérodynamique de sept personnes.",
  "home.leadership.green": "Expérience au sein d’une équipe Formula Student en Allemagne.",
  "home.motion": "Animation d’évacuation disponible dans l’étude de cas."
});

  Object.assign(translations.en, {
  "hero.headline": "CFD, numerical verification and scientific software.",
  "hero.text": "Computational engineer and M.Sc. candidate with industrial CFD experience at Vorwerk and GRIND and research experience at RWTH Aachen, Fraunhofer FFB and the University of Wuppertal. I build documented simulations, numerical solvers and reproducible analysis workflows.",
  "home.stat.lbm": "Relative maximum profile error, archived 80 × 30 LBM reference run",
  "projects.cpp.label": "Phase 2 verified · C++17 · CFD",
  "projects.cpp.text": "Staggered MAC-grid projection solver with compatible operators, manufactured Poisson tests and documented convergence checks.",
  "projects.cpp.proof": "Six selected N = 32 cases · N = 16/32/64 grid sequence · strict canonical convergence",
  "projects.lbm.proof": "0.0664% relative maximum profile error · archived 80 × 30 run · CI",
  "services.cfd.text": "Internal flow, thermal management and airflow studies in OpenFOAM, ANSYS Fluent or STAR-CCM+. Deliverables: setup assumptions, mesh checks, plots and engineering report.",
  "services.code.text": "Numerical solvers and engineering tools in Python, C/C++, MATLAB or Rust. Deliverables: source code, tests, reproducible examples and documentation.",
  "services.data.text": "Parameter sweeps, post-processing and MPI/OpenMP benchmarking. Deliverables: scripts, CSV results, performance plots and recommendations.",
  "dates.presentJan2026": "01–05/2026; 09/2026–present",
  "education.msc.text": "Master’s degree in progress · DAAD STIBET completion scholarship, 2026.",
  "cv.msc.text": "Master’s degree in progress.",
  "home.lab.label": "Engineering reference lab",
  "home.lab.title": "Practical verification examples",
  "home.lab.text": "Pressure loss, thermal fin modeling, aerodynamic load estimates and solver troubleshooting. Transparent calculations and reference workflows — not client projects.",
  "home.lab.cta": "Explore examples (English)",
  "cv.intro": "Computational engineer and M.Sc. candidate specializing in CFD, numerical methods, scientific software and HPC. The downloadable English CV retains the original two-page layout."
});
  Object.assign(translations.de, {
  "hero.headline": "CFD, numerische Verifikation und wissenschaftliche Software.",
  "hero.text": "Computational Engineer und Masterstudent mit industrieller CFD-Erfahrung bei Vorwerk und GRIND sowie Forschungserfahrung an der RWTH Aachen, bei Fraunhofer FFB und an der Universität Wuppertal. Ich entwickle dokumentierte Simulationen, numerische Löser und reproduzierbare Analyseverfahren.",
  "home.stat.lbm": "Relativer maximaler Profilfehler, archivierter LBM-Referenzlauf mit 80 × 30 Zellen",
  "projects.cpp.label": "Phase 2 verifiziert · C++17 · CFD",
  "projects.cpp.text": "Projektionslöser auf gestaffeltem MAC-Gitter mit kompatiblen Operatoren, Poisson-Tests und dokumentierten Konvergenzprüfungen.",
  "projects.cpp.proof": "Sechs ausgewählte N = 32 Fälle · Gitterfolge N = 16/32/64 · strikte Konvergenz des Referenzfalls",
  "projects.lbm.proof": "0,0664 % relativer maximaler Profilfehler · archivierter Lauf 80 × 30 · CI",
  "services.cfd.text": "Innenströmung, Wärmemanagement und Luftströmung in OpenFOAM, ANSYS Fluent oder STAR-CCM+. Ergebnisse: Modellannahmen, Gitterprüfungen, Diagramme und technischer Bericht.",
  "services.code.text": "Numerische Löser und Engineering-Tools in Python, C/C++, MATLAB oder Rust. Ergebnisse: Quellcode, Tests, reproduzierbare Beispiele und Dokumentation.",
  "services.data.text": "Parameterstudien, Nachbearbeitung und MPI/OpenMP-Benchmarks. Ergebnisse: Skripte, CSV-Daten, Leistungsdiagramme und Empfehlungen.",
  "dates.presentJan2026": "01–05/2026; seit 09/2026",
  "education.msc.text": "Masterstudium laufend · DAAD-STIBET-Abschlussstipendium, 2026.",
  "cv.msc.text": "Masterstudium laufend.",
  "home.lab.label": "Technische Referenzbeispiele",
  "home.lab.title": "Praxisnahe Verifikationsbeispiele",
  "home.lab.text": "Druckverlust, Kühlrippenmodell, aerodynamische Kräfte und Löserdiagnose. Transparente Berechnungen und Referenzverfahren, keine Kundenprojekte.",
  "home.lab.cta": "Beispiele ansehen (Englisch)",
  "cv.intro": "Computational Engineer und Masterstudent mit Schwerpunkt CFD, numerische Methoden, wissenschaftliche Software und HPC. Der englische PDF-Lebenslauf behält das ursprüngliche zweiseitige Layout bei."
});
  Object.assign(translations.fr, {
  "hero.headline": "CFD, vérification numérique et logiciels scientifiques.",
  "hero.text": "Ingénieur en calcul scientifique et étudiant en master, avec une expérience industrielle en CFD chez Vorwerk et GRIND et une expérience de recherche à la RWTH Aachen, au Fraunhofer FFB et à l’Université de Wuppertal. Je développe des simulations documentées, des solveurs et des analyses reproductibles.",
  "home.stat.lbm": "Erreur maximale relative du profil, calcul LBM archivé sur 80 × 30 cellules",
  "projects.cpp.label": "Phase 2 vérifiée · C++17 · CFD",
  "projects.cpp.text": "Solveur de projection sur grille MAC décalée, opérateurs compatibles, tests de Poisson et contrôles de convergence documentés.",
  "projects.cpp.proof": "Six cas N = 32 · séquence N = 16/32/64 · convergence stricte du cas de référence",
  "projects.lbm.proof": "0,0664 % d’erreur maximale relative du profil · calcul archivé 80 × 30 · CI",
  "services.cfd.text": "Écoulements internes, gestion thermique et aéraulique avec OpenFOAM, ANSYS Fluent ou STAR-CCM+. Livrables : hypothèses, contrôles du maillage, graphiques et rapport technique.",
  "services.code.text": "Solveurs numériques et outils d’ingénierie en Python, C/C++, MATLAB ou Rust. Livrables : code source, tests, exemples reproductibles et documentation.",
  "services.data.text": "Études paramétriques, post-traitement et benchmarks MPI/OpenMP. Livrables : scripts, données CSV, graphiques de performance et recommandations.",
  "dates.presentJan2026": "01–05/2026 ; depuis 09/2026",
  "education.msc.text": "Master en cours · bourse de fin d’études DAAD STIBET, 2026.",
  "cv.msc.text": "Master en cours.",
  "home.lab.label": "Laboratoire de références techniques",
  "home.lab.title": "Exemples pratiques de vérification",
  "home.lab.text": "Pertes de charge, modèle d’ailette thermique, estimation des forces aérodynamiques et diagnostic de solveurs. Calculs et méthodes transparents, sans projet client.",
  "home.lab.cta": "Voir les exemples (anglais)",
  "cv.intro": "Ingénieur en calcul scientifique et étudiant en master, spécialisé en CFD, méthodes numériques, logiciels scientifiques et HPC. Le CV PDF anglais conserve la structure originale sur deux pages."
});

  Object.assign(translations.de, {
  "applied.title": "Anwendungsnahe Engineering-Studien",
  "applied.intro": "Echte Berechnungen, transparente Annahmen und reproduzierbare Nachweise mit synthetischen Eingaben. Die Beispiele sind keine Kunden- oder vertraulichen Arbeitgeberprojekte.",
  "applied.duct.label": "Innenströmung",
  "applied.duct.title": "Druckverlust im Rechteckkanal",
  "applied.duct.text": "Druckverlust berechnen und Kanalhöhen bei festem Volumenstrom vergleichen.",
  "applied.duct.proof": "0,0146 % Leitwertabweichung zur analytischen Referenz",
  "applied.read": "Fallstudie lesen (Englisch)",
  "applied.thermal.label": "Wärmetechnik",
  "applied.thermal.title": "Hotspot-Analyse einer Wärmeverteilerplatte",
  "applied.thermal.text": "Material und Dicke bei gleicher Wärmeleistung und Konvektion vergleichen.",
  "applied.thermal.proof": "4,39 K niedrigere Spitzentemperatur · 2 auf 4 mm Aluminium",
  "applied.wing.label": "Aerodynamik",
  "applied.wing.title": "Lastanalyse eines endlichen Flügels",
  "applied.wing.text": "Abtrieb und induzierten Widerstand bei kleinen Anstellwinkeln mit Traglinientheorie abschätzen.",
  "applied.wing.proof": "49,8 N Abtrieb bei 6° · reduziertes Modell",
  "actions.applied": "Anwendungsstudien",
  "home.spreader.label": "Berechnetes Temperaturfeld",
  "home.spreader.caption": "Numerische Finite-Volumen-Referenz einer Wärmeverteilerplatte. 20 W, generische Platte, vorgegebene Konvektion; mit hergestellter Lösung verifiziert.",
  "service.process.input": "Was Sie bereitstellen",
  "service.process.inputText": "Geometrie, Solver-Dateien, Materialeigenschaften, Randbedingungen und Zielgrößen – oder eine kurze Problembeschreibung.",
  "service.process.check": "So wird der Auftrag definiert",
  "service.process.checkText": "Vor dem Start Referenzfall, Annahmen, Verifikationskriterien, erforderliche Modelltreue und Dateiformate vereinbaren.",
  "service.process.delivery": "Was Sie erhalten",
  "service.process.deliveryText": "Nachvollziehbares Modell oder Code, numerische Ergebnisse, Diagramme, Grenzen und ein Bericht passend zum vereinbarten Umfang."
});
  Object.assign(translations.fr, {
  "applied.title": "Études d’ingénierie appliquées",
  "applied.intro": "Calculs réels, hypothèses transparentes et résultats reproductibles à partir de données synthétiques. Ces démonstrations ne sont ni des projets clients ni des travaux confidentiels d’employeurs.",
  "applied.duct.label": "Écoulement interne",
  "applied.duct.title": "Pertes de charge en conduit rectangulaire",
  "applied.duct.text": "Calculer les pertes de charge et comparer les hauteurs à débit fixé.",
  "applied.duct.proof": "0,0146 % d’erreur de conductance par rapport à la référence",
  "applied.read": "Lire l’étude (anglais)",
  "applied.thermal.label": "Thermique",
  "applied.thermal.title": "Analyse du point chaud d’un diffuseur thermique",
  "applied.thermal.text": "Comparer les matériaux et les épaisseurs à apport thermique et convection identiques.",
  "applied.thermal.proof": "4,39 K de réduction du pic · aluminium 2 à 4 mm",
  "applied.wing.label": "Aérodynamique",
  "applied.wing.title": "Analyse des charges d’une aile d’envergure finie",
  "applied.wing.text": "Estimer l’appui et la traînée induite aux faibles incidences par la théorie de la ligne portante.",
  "applied.wing.proof": "49,8 N d’appui à 6° · modèle d’ordre réduit",
  "actions.applied": "Études appliquées",
  "home.spreader.label": "Champ thermique calculé",
  "home.spreader.caption": "Référence numérique par volumes finis : 20 W, plaque générique, convection imposée ; vérification par solution manufacturée.",
  "service.process.input": "Ce que vous fournissez",
  "service.process.inputText": "Géométrie, fichiers du solveur, propriétés, conditions aux limites et résultats attendus, ou un bref énoncé.",
  "service.process.check": "Comment le travail est cadré",
  "service.process.checkText": "Convenir du cas de référence, des hypothèses, des critères de vérification, de la fidélité et des formats avant de commencer.",
  "service.process.delivery": "Ce que vous recevez",
  "service.process.deliveryText": "Configuration ou code traçable, résultats numériques, graphiques, limites et rapport adapté au périmètre convenu."
});

  const description = document.querySelector('meta[name="description"]');
  translations.en.pageTitle = document.title;
  translations.en.pageDescription = description ? description.content : "";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations.en[key] === undefined) translations.en[key] = element.textContent;
  });

  function readStoredLanguage() { try { return localStorage.getItem(STORAGE_KEY); } catch { return null; } }
  function requestedLanguage() {
    const parameter = new URLSearchParams(window.location.search).get("lang");
    if (SUPPORTED_LANGUAGES.includes(parameter)) return parameter;
    const stored = readStoredLanguage();
    return SUPPORTED_LANGUAGES.includes(stored) ? stored : "en";
  }

  function applyLanguage(language) {
    const dictionary = translations[language] || translations.en;
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = dictionary[element.dataset.i18n];
      if (value !== undefined) element.textContent = value;
    });

    const isCvPage = document.body.querySelector(".cv-page");
    if (!isCvPage) {
      document.title = dictionary.pageTitle || translations.en.pageTitle;
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) metaDescription.content = dictionary.pageDescription || translations.en.pageDescription;
    }

    const nextLanguage = NEXT_LANGUAGE[language] || "en";
    const labels = {
      en: { text: "DE", aria: "Website auf Deutsch anzeigen" },
      de: { text: "FR", aria: "Afficher le site en français" },
      fr: { text: "EN", aria: "Show website in English" }
    };
    document.querySelectorAll("[data-language-toggle]").forEach((button) => {
      button.textContent = labels[language].text;
      button.setAttribute("aria-label", labels[language].aria);
      button.setAttribute("title", `${language.toUpperCase()} → ${nextLanguage.toUpperCase()}`);
    });

    try { localStorage.setItem(STORAGE_KEY, language); } catch {}
  }

  const initialLanguage = requestedLanguage();
  applyLanguage(initialLanguage);

  document.querySelectorAll("[data-language-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const currentLanguage = SUPPORTED_LANGUAGES.includes(document.documentElement.lang) ? document.documentElement.lang : "en";
      const nextLanguage = NEXT_LANGUAGE[currentLanguage];
      applyLanguage(nextLanguage);

      const url = new URL(window.location.href);
      if (nextLanguage === "en") url.searchParams.delete("lang");
      else url.searchParams.set("lang", nextLanguage);
      window.history.replaceState({}, "", url);
    });
  });
})();

