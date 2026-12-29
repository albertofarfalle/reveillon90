const QUESTIONS_QPUC = [
    // Géographie (10)
    { t: "Géographie", q: "Quelle est la capitale de l'Australie ?", r: "Canberra" },
    { t: "Géographie", q: "Quel fleuve traverse la ville de Budapest ?", r: "Le Danube" },
    { t: "Géographie", q: "Dans quel pays se trouve la ville de Samarcande ?", r: "L'Ouzbékistan" },
    { t: "Géographie", q: "Quel est le plus grand désert chaud du monde ?", r: "Le Sahara" },
    { t: "Géographie", q: "Quelle mer sépare l'Italie des Balkans ?", r: "La mer Adriatique" },
    { t: "Géographie", q: "Quel pays a pour capitale Reykjavik ?", r: "L'Islande" },
    { t: "Géographie", q: "Quelle chaîne de montagnes sépare la France et l'Espagne ?", r: "Les Pyrénées" },
    { t: "Géographie", q: "Quel État américain est surnommé 'The Sunshine State' ?", r: "La Floride" },
    { t: "Géographie", q: "Sur quel continent se trouve le mont Kilimandjaro ?", r: "L'Afrique" },
    { t: "Géographie", q: "Quelle ville canadienne est surnommée la 'Ville Reine' ?", r: "Toronto" },

    // Divertissement (10)
    { t: "Divertissement", q: "Quel réalisateur a signé 'Les Affranchis' (1990) et 'Casino' (1995) ?", r: "Martin Scorsese" },
    { t: "Divertissement", q: "Quel groupe a interprété 'Smells Like Teen Spirit' en 1991 ?", r: "Nirvana" },
    { t: "Divertissement", q: "Quel acteur incarne Hannibal Lecter dans 'Le Silence des agneaux' ?", r: "Anthony Hopkins" },
    { t: "Divertissement", q: "Quelle série des années 90 se déroule dans la ville fictive de Twin Peaks ?", r: "Twin Peaks" },
    { t: "Divertissement", q: "Qui a composé la bande originale du film 'Le Roi Lion' (1994) ?", r: "Hans Zimmer" },
    { t: "Divertissement", q: "Quel film de 1999 raconte la vie d'un agent immobilier interprété par Kevin Spacey ?", r: "American Beauty" },
    { t: "Divertissement", q: "Dans 'Pulp Fiction', quel actrice joue Mia Wallace ?", r: "Uma Thurman" },
    { t: "Divertissement", q: "Quel chanteur français a sorti l'album 'Samedi soir sur la Terre' en 1994 ?", r: "Francis Cabrel" },
    { t: "Divertissement", q: "Quelle actrice incarne Vivian Ward dans 'Pretty Woman' (1990) ?", r: "Julia Roberts" },
    { t: "Divertissement", q: "Quel réalisateur français a réalisé 'Le Grand Bleu' et 'Nikita' ?", r: "Luc Besson" },

    // Histoire (9)
    { t: "Histoire", q: "En quelle année l'Union soviétique (URSS) a-t-elle officiellement été dissoute ?", r: "1991" },
    { t: "Histoire", q: "Quel traité européen créé juridiquement l'Union Européenne le 7 février 1992 ?", r: "Le traité de Maastricht" },
    { t: "Histoire", q: "Qui a été élu président de l'Afrique du Sud en 1994 ?", r: "Nelson Mandela" },
    { t: "Histoire", q: "Quelle guerre a débuté en août 1990 suite à l'invasion du Koweït ?", r: "La guerre du Golfe" },
    { t: "Histoire", q: "En quelle année a eu lieu la réunification officielle de l'Allemagne ?", r: "1990" },
    { t: "Histoire", q: "Quel Premier ministre français a instauré les 35 heures en 1998 ?", r: "Lionel Jospin" },
    { t: "Histoire", q: "Quel roi de France était surnommé le 'Roi-Soleil' ?", r: "Louis XIV" },
    { t: "Histoire", q: "En quelle année a eu lieu la prise de la Bastille ?", r: "1789" },

    // Arts & Littérature (10)
    { t: "Arts & Littérature", q: "Qui a écrit le roman 'Les Misérables' ?", r: "Victor Hugo" },
    { t: "Arts & Littérature", q: "Quel peintre néerlandais est célèbre pour 'La Nuit étoilée' ?", r: "Vincent van Gogh" },
    { t: "Arts & Littérature", q: "Quel auteur britannique a publié 'Harry Potter à l'école des sorciers' en 1997 ?", r: "J. K. Rowling" },
    { t: "Arts & Littérature", q: "Qui a sculpté 'Le Penseur' ?", r: "Auguste Rodin" },
    { t: "Arts & Littérature", q: "Dans quelle ville peut-on admirer le plafond de la chapelle Sixtine ?", r: "Vatican (Rome)" },
    { t: "Arts & Littérature", q: "Quel écrivain français est l'auteur de 'L'Étranger' ?", r: "Albert Camus" },
    { t: "Arts & Littérature", q: "Quel courant artistique a été lancé par Claude Monet ?", r: "L'impressionnisme" },
    { t: "Arts & Littérature", q: "Qui a composé les 'Quatre Saisons' ?", r: "Antonio Vivaldi" },
    { t: "Arts & Littérature", q: "Quel peintre espagnol a peint 'Guernica' en 1937 ?", r: "Pablo Picasso" },

    // Sciences & Nature (10)
    { t: "Sciences & Nature", q: "Quel est le symbole chimique de l'or ?", r: "Au" },
    { t: "Sciences & Nature", q: "Quelle planète est la plus proche du Soleil ?", r: "Mercure" },
    { t: "Sciences & Nature", q: "En quelle année la brebis Dolly, premier mammifère cloné, est-elle née ?", r: "1996" },
    { t: "Sciences & Nature", q: "Combien de chromosomes possède une cellule humaine normale ?", r: "46 (23 paires)" },
    { t: "Sciences & Nature", q: "Quel gaz représente environ 78 % de l'atmosphère terrestre ?", r: "Le diazote (azote)" },
    { t: "Sciences & Nature", q: "Quel télescope spatial a été mis en orbite par la NASA en 1990 ?", r: "Hubble" },
    { t: "Sciences & Nature", q: "Quel est l'organe le plus grand du corps humain ?", r: "La peau" },
    { t: "Sciences & Nature", q: "Quelle est la vitesse approximative de la lumière dans le vide (en km/s) ?", r: "300 000 km/s (299 792)" },
    { t: "Sciences & Nature", q: "Quel animal marin est le plus grand mammifère ayant jamais vécu ?", r: "La baleine bleue" },
    { t: "Sciences & Nature", q: "Quel scientifique a formulé la théorie de la relativité générale ?", r: "Albert Einstein" },

    // Sports & Loisirs (10)
    { t: "Sports & Loisirs", q: "Quelle ville a accueilli les Jeux olympiques d'hiver de 1992 ?", r: "Albertville" },
    { t: "Sports & Loisirs", q: "Quel champion de Formule 1 brésilien a remporté trois titres mondiaux avant 1994 ?", r: "Ayrton Senna" },
    { t: "Sports & Loisirs", q: "Quel joueur de tennis américain a remporté 7 fois Wimbledon dans les années 90 ?", r: "Pete Sampras" },
    { t: "Sports & Loisirs", q: "Dans quel sport de raquettes utilise-t-on un 'volant' ?", r: "Le badminton" },
    { t: "Sports & Loisirs", q: "Quel pays a remporté la Coupe du monde de football en 1994 ?", r: "Le Brésil" },
    { t: "Sports & Loisirs", q: "Quelle équipe de NBA a remporté 6 titres dans les années 90 avec Michael Jordan ?", r: "Les Chicago Bulls" },
    { t: "Sports & Loisirs", q: "Quel jeu de plateau inventé en 1995 consiste à construire des routes et des colonies ?", r: "Les Colons de Catane" },
    { t: "Sports & Loisirs", q: "Quelle nageuse française a remporté l'or olympique sur 400m en 1992 ?", r: "Marie-José Pérec (athlétisme, 400m)" },
    { t: "Sports & Loisirs", q: "Combien de cases comporte un échiquier ?", r: "64" }
];
