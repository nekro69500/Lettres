/* Dictionnaire intégré de « Lettres de Noël ».
   Mots de base écrits en clair, puis pluriels, féminins et conjugaisons générés.
   Au Scrabble, les accents ne comptent pas : tout est:est ramené en majuscules sans accents. */
(function (G) {
'use strict';

const NOMS = `
abeille abri abricot accent accident accord accueil achat acier acte acteur actrice action activité addition adresse adulte affaire affiche âge agence agenda agneau aide aigle aiguille ail aile aimant air aire album alcool algue aliment allée allumette alouette alphabet amande amant amateur ambulance âme amende ami amie amitié amour ampoule amusement an ananas ancêtre âne ange angle animal anneau année anniversaire annonce anorak antenne appareil appartement appel appétit apprenti  aquarium araignée arbitre arbre arc arche argent argile arme armoire arôme arrêt arrivée art article artiste as ascenseur asperge aspirateur assiette atelier atout attente attention aube auberge aubergine auteur auto autobus automne autoroute autruche avance avenir avenue averse avion avis avocat avoine azur
bagage bague baguette baie baignoire bain baiser balai balance balcon baleine balle ballon banane banc bande banque banquet baptême barbe barque barrage barre bas base bassin bassine bataille bateau bâton batterie beauté bébé bec beignet belette  berceau berger bergère besoin bétail bête beurre biberon bibliothèque biche bicyclette bidon bien bijou bille billet biscuit bise bison blague blé blessure bleuet bloc blouse blouson bocal boeuf bois boisson boîte bol bombe bonbon bonheur bonhomme:bonshommes bonjour bonnet bonsoir bord botte bouche boucher bouchon boucle boudin boue bouée bougie bouillon bouillotte boulanger boulangerie boule bouleau bouquet bouquin bourgeon bourse bout bouteille boutique bouton bracelet branche bras brebis bretelle brin brindille brioche brique brise broche brochette brocoli brosse brouillard bruit brume bulle bureau but buisson bûche
cabane cabinet câble cachet cadeau cadre café cage cahier caille caillou caisse calendrier calme camarade camion camp campagne canal canapé canard canari canne canot cantine caramel caravane carnaval carnet carotte carré carreau carte carton cascade case casque casquette casserole cassis castor cave caverne ceinture céleri cercle céréale cerf cerise cerisier cerveau chagrin chaîne chair chaise châle chaleur chambre chameau champ champignon chance chanson chant chanteur chapeau chapitre charbon charcuterie chariot charme chasse chat chaton château chaton chaussette chaussure chef chemin cheminée chemise chêne chenille chèque cheval chevalier cheveu cheville chèvre chien chiffon chiffre choix chocolat chorale chose chou chouette ciboulette ciel cigale cigogne cil cime ciment cinéma cirque ciseau citron citrouille clairière clarté classe clavier clé clef client climat cloche clocher clou clown cochon code coeur coffre coin col colère colis collier colline colombe colonne commerce commode compote comptoir concert concombre confiture conseil conte copain copine coq coquelicot coquillage coquille corbeau corbeille corde corps costume côte coton cou couche coude couette couleur couloir coup coupe cour courage courgette couronne courrier cours course cousin cousine coussin couteau coutume couvercle couverture crabe craie crapaud cravate crayon crème crêpe creux crocodile croissant croix cuillère cuir cuisine cuisinier cuisse cygne cyprès
dame danger danse danseur date dauphin dé début décor défaut degré déjeuner délice demande dent dentelle dentiste départ dés désert désir dessert dessin destin détail devoir diable diamant dimanche dinde dindon dîner disque doigt domaine dommage don dos dossier douane douceur douche doute dragon drap drapeau droit dune
eau écharpe échelle éclair école écorce écran écriture écureuil effort église élan élève éléphant émotion empire encre endroit enfance enfant énigme ennui enveloppe envie épaule épi épice épicerie épinard éponge époque équipe erreur escalier escargot espace espoir esprit essai est étable étage étagère étang état été étoile étude évier exemple
fable face facteur faim famille farine fatigue faute fauteuil faveur fée femme fenêtre fer ferme fermier festin festival fête feu feuille feutre fève ficelle fierté figue fil filet fille film fils fin flamme flaque flèche fleur fleuve flocon flûte foi foie foin foire fois folie fond fontaine forêt forme fort fortune fossé fou fouet foule four fourchette fourmi fraise framboise frein frère frisson frite froid fromage front fruit fumée fusée
galette galop gant garage garçon garde gare gâteau gazon gel gelée gendre genou genre gens gibier gilet girafe glace gland gloire gomme gorge goût goutte grain graine   grange grappe gratin grenier grenouille grille griotte grotte groupe guêpe guerre guide guirlande guitare
habit habitude haie hamac hameau hanche haricot harpe hasard hauteur herbe hérisson héron héros heure hibou hirondelle histoire hiver homard homme honneur hôpital horloge hôtel houx huile huître humeur humour hutte
idée île image impression incendie infirmière insecte instant instrument invitation invité
jambe jambon jardin jardinier jasmin jeton jeu jeudi joie jonquille joue jouet joueur jour journal journée juge jumeau jupe jus
kayak kilo kiosque kiwi
lac lacet laine lait laitue lampe lance langue lapin lard larme lavande leçon lecture légume lendemain lettre lever lèvre lézard liberté librairie lien lierre lieu lièvre ligne lilas limace lime limonade linge lion lit litre livre loi loisir loup loupe lumière lundi lune lunette lutin lys
machine madame magasin magie main maire mairie maison maître maîtresse mal malade maladie malle maman manche mandarine manège manière manteau marché mardi marée mari mariage marin marmite marron mars marteau masque matin matinée mélodie melon membre ménage mensonge menthe menton menu mer mercredi mère merle merveille message messe mesure métal météo métier meuble midi miel miette mimosa minuit minute miroir mode moineau mois moisson moitié moment monde monnaie monsieur montagne montre morceau mot moteur mouche mouchoir mouette moulin moustache mouton mouvement mûre muguet mur musée musique myrtille
nappe navet navire neige neveu nez nid niche nièce noce noeud noël noisette noix nom nombre nord:nord note nouille nourriture nuage nuit numéro
oasis objet océan odeur oeil:yeux oeuf oeuvre oie oignon oiseau olive olivier ombre omelette oncle ongle opéra or orage orange orchestre ordre oreille oreiller orge orgue orteil os otarie ouest:ouest ours outil ouvrage ouvrier
page paille pain paire paix palais pâle palmier panier panneau pantalon pantoufle paon papa papier papillon pâquerette paquet parapluie parc pardon parent parfum parole part partie pas passage passé passion pastèque pâte patin pâtisserie patte paume paupière pause pavé pays paysage peau pêche pêcheur peigne peine peintre peinture pelle pelote pelouse pensée pente perle perroquet persil personne pétale pétanque   peuplier peur phare photo phrase piano pie pièce pied pierre piéton pigeon pin pinceau  piscine piste placard place plafond plage plaine plaisir plan planche planète plante plat plateau pli pluie plume pneu poche poêle poème poésie poète poids poignée poil point poire poireau poisson poitrine poivre poivron pôle police pomme pommier pompe pont porc port porte portrait poste pot potage potager poterie pouce poudre poule poulet poupée pré prénom présent printemps prix problème prune puce puits pull purée pyjama
quai qualité quartier question queue quiche
racine radio radis raisin rameau rang râteau rayon recette récolte récréation refuge regard règle reine renard repas repos réponse requin rêve réveil réveillon revue rhume riche rideau rire rivière riz robe robinet roche rocher roi rond ronde rose roseau roue  route ruban ruche rue ruisseau
sable sabot sac sage saison salade salle salon samedi sandale sang santé sapin sardine sauce saucisse saule saumon saut savon scie séance seau secret sel semaine sentier serpent serre serviette siècle siège sieste signe silence singe sirop ski soeur soie soif soir soirée sol soldat soleil solitude sommeil sommet son songe sonnette sorcière sort sortie souci soucoupe souffle soupe source sourire souris souvenir sport stylo sucre sucrerie sud:sud sueur surprise
table tableau tablier tabouret tache taille tambour tante tapis tarte tartine tasse taupe taureau taxi téléphone télévision tempête temps tennis tente terrain terre tête thé théâtre thym tige tigre tilleul timbre tiroir tissu titre toile toit tomate tonneau tonnerre torchon tortue tour tourte toux train traîneau tranche travail trésor tricot trou troupeau truite tulipe tunnel
univers usine ustensile
vache vacances vague vaisselle valise vallée valse vanille vapeur vase veau vélo vendredi vent ventre ver verger vérité verre veste vêtement viande vie vieillard village ville vin vinaigre violette violon visage visite vitrail vitre vitrine voeu voile voisin voisine voiture voix vol volcan volet volume voyage vue
wagon 
yaourt zèbre zéro
album algèbre baroque boussole calepin carafe chandail cravate denim galimatias jovial limousine mansarde marmelade mayonnaise pipelette poubelle silhouette sandwich guillotine zénith belladone
abat abeille abîme accès acrobate adieu agate agrume aigrette ajonc alcôve alizé amarre ambre anis anse appui ardoise armure arpent atlas atoll aulne aune avoine axe azalée
babiole badaud badine bagou bahut baie bal ballade balade bambou bandeau baraque barbecue baril baume bazar béret berge bermuda besace bichon bigoudi binette biscotte bistrot bitume blason bobine bocage bohème boa bogue bonbonne bonsaï borne bosquet bougeoir bouillie boule bourrasque bourriche boussole bouvreuil braise brasier brocante bruine brugnon buffet buis bulletin
cabas cabri cacao cadenas cafetière caftan cajou calèche calice calin camée camélia canevas canif canne cape capuche carafe carillon carpe carrosse cartable cassette cèdre cep cerceau cerfeuil chaland chalet chalumeau chamois chapelle charade chardon charrette chaton chaume chaumière chausson chevreuil chignon chimère chiot chicorée choucroute ciboule cidre cierge cil citadelle civet clafoutis clairon clapotis clémentine clin colibri colza comète compas comptine conifère cornet corsage coteau cotillon couffin coulis couplet crèche crécelle crêpière cresson crinière crochet croquis crumble cumin
dahlia dais damier dattier datte dentelle diadème digue dodo domino donjon dorade dragée duvet
écrin écume édredon églantine égout élixir émail embrun émeraude enclos épagneul éphémère épouvantail escarpin estuaire étain étal étui éventail
faïence fanfare fanion farandole fardeau fauvette fenouil fétu feuillage fiacre filin flan flanelle flipper florin foulard fourneau fourrure frégate frêne frimas fuseau fusain
gabarit galet gamelle ganache garrigue gaufre gazette geai genêt gerbe geyser gingembre girofle glaïeul glycine godet goéland goujon gourde gousse grêle grelot grenade griffe grillon groseille gué gui guimauve
halte hamster hanneton harmonie hautbois hêtre hortensia hotte houle houppette hublot
icône igloo iris ivoire
jabot jacinthe jade jarre jars  jockey jonc joyau jujube
képi kermesse
lagune lampion landau lanterne laurier lavoir layette liane lin linotte litière lotus loutre luge luciole luth
magnolia maillot malice mandoline marelle margelle marguerite marmotte marraine mazurka médaillon mélèze menuet mésange meunier miette mirabelle mistral moelleux mollet mosaïque mouette muscat musette
narcisse nacre nectar nénuphar noisetier nougat
ocre oeillet ogre onyx opale orchidée orme ortie osier oursin
pagode pain palet palette pampa panache papillote parasol parrain passerelle pastel patio pavot pélican pendule péniche pépin percale  pervenche pétunia phalène  pinson pivoine plaid platane plumier pochette poivrière polka pompon potiron praline primevère prunelle pupitre
quenouille quille quinquet
rabot radeau ragoût raifort ramier rampe rapace rascasse ratatouille ravioli récif réglisse renoncule résine ricochet rillettes rossignol rotin roulotte
safran saphir sarment satin saucisson sauge sauterelle sentinelle séquoia serin sérénade sorbet soufflé sureau
tamis tapisserie tarot terrine tilleul tisane toboggan topaze torrent toupie tourterelle trèfle tricycle troène tulle turquoise
valériane velours vermicelle véranda verveine vigne vinaigrette viorne virelai vitrail volière
zeste

abattoir abonnement aboiement abus accolade accordéon achèvement acompte adepte adjectif admiration adversaire aéroport affection agacement agrafe agrément aisance alarme alcôve alibi allure allusion alouette altitude amarre ambiance amertume ampleur amulette ancre anecdote anguille anneau annuaire antiquaire apéritif apparence appartenance applaudissement apprentissage aquarelle arbuste archive ardeur arène argument arrosoir artichaut ascension aspect assortiment astre atelier atmosphère attelage audace aumône aurore autel automate avalanche aventure aveu aviron
bagatelle baignade bâillement balade balancoire ballerine banlieue banquette baromètre barrière bassine bavardage bécasse bénévole béquille berline besogne bêtise bibelot bienfait bijouterie bilan biscotte blancheur blondeur bobine bonté bordure bosse bouillotte bouleversement bourdon bousculade bouture bravoure bricolage brochure broderie brouette brouhaha bulle burette
cachette cadence cadran cahute caissière calcul calembour câlin cambrioleur camomille canicule cantique capitale caprice caractère carafon caresse carillon carrefour carrière cartouche causerie cavalier ceinture célébration cendre centaine  certitude chaleur chandelle chanteuse chapelet charabia charpente chasseur chaudron chauffeur chaussée chevelure chiffonnier chimie chirurgien chouquette chuchotement cigarette circonstance citadin citation civilité clameur clarinette clémence clignotant clochette cocotte coiffeur coiffure colline colombier comédie commerçant compagnie compagnon complicité compliment comptable concours confidence confort congé connaissance conquête conscience constellation conteur contrebasse conversation coquelicot cordonnier corniche cortège costumier côtelette coupole courtoisie couturière crapule crayonnage crépuscule crevette critique croquette croûte cueillette cuvette
dalle débarras débat décision déclic découverte défilé dégustation délicatesse déluge demeure dentelle dépanneur dépense désordre dessinateur devinette dialogue dictée dictionnaire dignité dilemme diligence discours distraction divan dizaine docteur dolmen dorure douzaine dragée drôlerie dynastie
éblouissement échange échantillon échappée échoppe éclaircie économie écrivain édition éducation effluve égalité élégance éloge embarcadère émerveillement émission émotion empreinte encadrement enchantement encouragement énergie enfantillage engouement enthousiasme entracte entrain entrée entretien envolée épargne épicier épilogue épisode épopée équilibre équinoxe escale escapade espièglerie estampe estrade étincelle étoffe étourderie évasion évènement exposition
fabrique fâcherie faïencerie familiarité fanfreluche fantaisie farandole farceur fatras félicité ferveur festivité feuilleton fiançailles ficelle figurine filature finesse flânerie flocon floraison fonte forgeron fougère fourmilière fraîcheur fredaine friandise frimousse fringale frivolité frontière fugue fumet futaie
gaieté galerie gamin gaminerie garnement gaufrette gazouillis gentillesse géographie gerboise gigot glissade glycine gondole gourmandise gourmet grâce gratitude gravure grelottement grignotage grimace grisaille grivoiserie guéridon guinguette
habitant halo harmonica hauteur héritage hésitation heurt hommage horizon hospitalité humanité hymne
idylle illusion illustration imagination impatience imprévu indulgence infusion ingrédient insouciance inspiration intimité invention ivresse
jacasserie jalousie jardinière jasmin jeunesse joaillier jongleur journaliste jovialité jubilation
kaléidoscope
labeur labyrinthe laitière lampadaire langage lanterne largesse lassitude lecteur légende lenteur lessive libraire limpidité linotte littérature livret louange lucarne lueur lumignon lunetier
mâchoire maçon magicien magnolia majesté maladresse malice manivelle manucure maraîcher marchand marmelade marquise mascotte matelas maturité mausolée médaille mélancolie mémoire ménagerie mendiant menuisier merveille métairie meunière mignardise minauderie miniature minutie miracle mirage modestie moisissure molécule monastère mosquée motif moulinet mousse moustique muraille muscle mystère
naissance naïveté navette nécessaire négligence nervosité netteté noblesse nonchalance nostalgie nouveauté nuance
obligeance observatoire obstacle occasion offrande ombrelle opinion opulence orangerie orfèvre organdi orgueil originalité ornement orthographe oubli ouragan ourlet ouverture
pagaille paillasson paillette palette palissade panorama papeterie paquebot parade paradis parapet parchemin parfumerie paroisse partition passant passementerie pastille patience patrimoine pavillon paysan pèlerinage pendentif pénombre pépinière perfection péripétie permission persévérance personnage pétillement pharmacie philosophie pianiste pinède piqûre pittoresque plaisanterie plénitude politesse pommade porcelaine portail pourboire précaution prélude prestige prière primeur probité prodige promenade promesse prospérité proverbe providence prudence publicité pudeur
quiétude quinzaine quolibet
raffinement rafraîchissement rayonnement réconfort récréation reflet refrain régal remerciement rempart renouveau répit réplique repos résidence retraite réunion rêverie rigolade rivage romance rondeur roseraie rosée rouleau ruelle rumeur
sagesse saisonnier salière salutation sanctuaire sarabande satisfaction saveur sculpture séjour sentiment sérénité silhouette simplicité sincérité société soieries solidarité sollicitude sonate sortilège soupière souplesse sourire spectacle splendeur statue subtilité suavité succès suggestion supplément sympathie symphonie
talisman tambourin tapisserie taquinerie tendresse ténacité terrasse théière tiédeur timbale tirelire toilette tonalité tonnelle torpeur tourbillon tournesol tradition tranquillité transat trésorerie tribu tricoteuse trottoir troubadour trousseau turbulence
unisson urbanité
vacarme vaillance vaisselier valeur vanité vannerie vélocité vendange ventilateur verdure vernissage vertu vestibule vigueur vinaigrier violoncelle virtuose vitalité vivacité voilier volupté voyageur
zèle

abandon abattement abbaye abdomen abîme abonné aboutissement abrégé abreuvoir abri absence absolu abstention académie acajou accalmie accélérateur acceptation accessoire accompagnement accroc accusation acharnement achat acidité acier acné acompte acquisition acrobatie activité adaptation adhérent adjoint administration admirateur adolescent adoption adoration adresse adversité aération affiche affluence affront affût agacement agenouilloir agglomération agitation agonie agrandissement agriculteur agriculture aigreur aiguillon aimant aîné ajout alambic alerte algue aliment allégresse alliance alligator allocation allumage alluvion almanach alpage alpiniste alternance altesse alto amabilité amandier amas ambassade ambassadeur ambition amélioration aménagement amiral amphithéâtre ampleur amplificateur analyse ananas anchois ancrage âne ânesse angine angoisse anguille animateur animation anis anniversaire annonceur anomalie anorak antilope antiquité anxiété apaisement apéro apogée apostrophe apothicaire appareil appât appentis applique apport appréciation approbation approche aptitude aquarelliste arabesque arbitrage arboretum archer archet architecte architecture ardoise arête argenterie aristocrate arithmétique armateur armée armoirie arpège arrangement arrestation arrière arrivant arrosage arsenal artère artifice artisan artisanat ascenseur asile aspirine assaisonnement assemblée assiettée assistance assistant association assurance astronome astuce atelier athlète atlas atome atout attachement attelle attentat attirail attraction aubade aubaine aubépine audience audition augmentation aumônier auréole aurore auteur autobiographie autocar automobile autonomie autorité autruche auvent avant avantage avare avenant avion avocat avocatier axe babouin bâche badge bagarre baguier baie baignoire bâillon bain baladeur balafre balai balancier balayeur balise ballerine ballot balustrade banane bananier bandage bandit banquier baptême baraquement barbe barbier barde baril barquette barrique basilic basilique basket bassin bastide bataillon bateleur batelier bâtiment battement baudet baume bavette bazar béatitude beignet bélier belvédère bénédiction bénéfice berceuse berlingot besoin bétise beurrier biche bicoque bidet bienfaiteur bienvenue bière bifteck bigorneau billard billet billetterie biologie biscuiterie bistouri bivouac blaireau blason blessé bleuet blocage blondinet bocal bohémien bois boiserie boîtier bolet bonbonnière bondieuserie bonnetier bonsoir bordereau bosquet botaniste bottine bouc boucherie boucle bouddha bouderie bouée bouffée bougeotte bouilloire boulangère boulet boulevard bouquiniste bourg bourgade bourgeois bourrelet boussole bouteille boutonnière bovin box bracelet braderie brancard brasserie bretelle breuvage bricoleur brigade brin brique brochet brodeuse bronze brosse brouillon broussaille bruyère buanderie bûcheron buffle bulldozer buvard cabaret cabine cabinet cabriolet cacahuète cachemire cactus cadet café cafard cageot cahot caille caisson calamar calcaire calice calvaire camaïeu cambrure caméléon camelot camion camionnette camomille camping canal canari candeur caneton canicule canif caniche canneberge canoë cantatrice cantonnier caoutchouc capitaine capot capsule capucine carafe caramel carapace caravane cardigan cargaison caricature carnaval carpette carré carrelage carrosserie cartable carton cascadeur casier casino casserole castagnette catalogue catastrophe cathédrale cauchemar cavalier caverne cédille ceinturon célébrité céleri cellier cellule cendrier centaure centenaire centimètre centre cerceau cérémonie cerisaie certificat chablis chagrin chaînette chalumeau chambranle chamois champagne championnat chanceux chandelier chanoine chantier chanvre chaperon chapiteau charade charcutier chardonneret charme charmille charnière charpentier charrue chasselas châtaigne châtaignier châtelain chaudière chaumière chausson chemisier chêne chenil chevalet chevet chevreau chicorée chiffonnade chimiste chinchilla chipolata chirurgie chocolatier choeur chope chorale chorégraphie chrysanthème ciboire cible cidre cigogne cimetière cinéaste cintre cirage circuit cirque ciseleur citadelle citerne citronnade citronnier civière clairon clapier claquette clarté clavecin clématite clerc climat clocheton cloître clôture clown club cocarde coccinelle cochonnet cocktail coco cocon code coeur coffret cognac coin col colère colibri collation collège collègue collier colombe colonel colonie coloriage colosse combat comédien comète comique commande commentaire commissaire commode commune compagne complainte comptoir comte comtesse concert concierge concombre conducteur confiance confiserie confiseur confiture confrérie congère conifère conjugaison conseiller conserve consigne consommé constructeur conte contenu continent contrebande contremaître contrôleur convive copeau coq coquelet coquetier corail corbeau corbillard cordage cordon cornemuse cornichon corsaire cortège cosmos costume côté coteau coton cottage couchant coucou coulée coulisse couloir coupe couplet coupure courant coureur couronne courtisan coussinet couteau coutelier couturier couvée couvent couvert crabe cravache crème crémerie crépi cresson crête creuset cric crin criquet cristal crochet crocus croisière croissance croquant crosse croupe crustacé cuisinière cuivre culotte cultivateur culture curé curiosité cyclamen cycliste cygne cymbale dactylo daim dalle dame damier danseuse dard datte dauphin débarcadère débris début décembre décennie déclinaison décor décorateur découpage dédicace défaite défense défi déguisement déjeuner délégué délice demoiselle dentier dentifrice dépanneuse départ dépliant dépôt député dérive dessinatrice dessous dessus destinataire détente détour détective dévouement diable diadème dialecte diamant dictateur diète digue dimanche dinosaure diplôme directeur directrice discothèque discussion disque distance distributeur divan docteur doctorat documentaire domestique domino dompteur donateur dorade dormeur dortoir dossier douanier doublure douceâtre douche douve dragée dramaturge drap drapeau dressoir droguerie dromadaire duc duchesse duel dune duo duplex durée duvet ébauche ébène ébéniste écaille échafaudage échalote écharpe échasse échec échiquier écho éclat éclipse écluse écolier écorce écran écrevisse écritoire écrou écu écuelle écurie écuyer édifice éditeur édredon effigie égalité églantier égoïsme élan électricien électricité élégie éléphanteau élevage éleveur élite embarcation embouchure embrasure émeraude émeute émir emmental empereur emplette employé encens encensoir enchère enclume encrier endive énergie enfer engrais énigme enjeu enquête enseigne entonnoir entrepôt entreprise entresol épagneul épargne épaulette épave épée éperon épervier épicéa épine épingle épisode éponge époux épreuve équateur équerre équinoxe érable ermite escabeau escadron escalope escarpement escrime espadon espadrille espalier esquimau essaim essence estampe estomac estragon étable établi étalage étalon étang étape étau étendard éternité étiquette étoffe étourneau étrier étudiant étuve euphorie évangile éventail évêque éventaire excursion exil expédition expert explorateur explosion exportation exposé express extrait fabricant façade facette facteur fagot faïence faisan falaise fanal fanfare fantôme farce farceur fard fardeau farine fauconnier faune fauve faveur fée fenaison fenil ferblantier fermière fermoir ferronnerie festin feuillage feutre février fiacre fiancé fiancée fibre ficelle fidélité figuier figurant filature filleul filleule finale financier fissure flacon flamant flambeau flamme flanc flâneur fléau flèche flétan fleuriste fleuron flocon flottille flûtiste foire folklore fondant fontaine forain forgeron forteresse fosse fossette fou fouine fougue fourmi fourneau fourrure foyer fracas fragment fraisier franchise frangipane frelon fresque fret friche fripier frise friteuse fromager fronton frugalité fruitier fumoir funambule furet futaille gâchette gage gagnant galant galerie galion galopin gambas gant garage garçonnet gardien garnison garniture gâteau gaufrier gavotte gazelle gazette géant gelée gendarme genévrier gentilhomme:gentilshommes géologue géomètre gerbe germe geste gibecière gilet girafe girouette gitan glace glacier gladiateur glaïeul glaise globe gloriette glossaire gnome gobelet golf gondolier gong gorille gouache goudron goujat gourde gourmet gousset gouttière gouvernail gouverneur grâce gradin graffiti grain grammaire granit grappe gravier greffier grenadine grenier griffon grillage grimoire griotte grisaille grondement groom grossiste grue gué guépard guerrier guichet guignol guinguette guirlande guitariste gymnase habitude hache hachoir haie halle hallebarde hamac hameau hanneton haquet hareng harfang haricot harmonica harnais harpiste hasard hauban hautbois hélice hélicoptère herbier hérisson héritier hermine héron hêtraie heurtoir hibiscus hiver hochet homard hôpital horloger hortensia hôte hôtelier hotte houblon housse hublot huissier humoriste hutte hydravion hymne icône idole if igloo île îlot imagier imprimerie incendie inconnu indigo infante infirmier ingénieur inscription insigne instituteur institutrice intendant intérieur interprète inventaire inventeur invitée iris ivoire jabot jacquard jaguar jambonneau jante jardinet jarret jasmin javelot jersey jetée jeton jeudi joaillerie jockey jongleuse jonquille joueuse jour journaliste joute jubilé judo juge jugement juillet juin jument jungle jupon juré juriste justaucorps kangourou képi kilomètre kimono kiosque koala laboratoire laboureur laitage laiton lama lambeau lampion lancier landau langouste lapereau laquais lard larron lavabo lavandière layette leçon lecteur lectrice légion légume lentille léopard lessiveuse levain lévrier lexique liasse libellule libraire lieutenant ligue limace limonadier linge lingère lingot liqueur lisière litière livreur locataire locomotive loge logis loisir longueur lorgnette losange lotion loto loueur louve louveteau loyer luciole lumignon lune lutrin lutteur luxe lycée lyre macaron mâchefer madeleine magistrat magnétophone maillon maillot majordome malle mammouth manche manchot mandarin mangue manoir mansarde manuscrit maquereau maquette marais marbre marchepied mardi mare marée margelle marguerite marin marinade marionnette marmot marmotte maroquinerie marquis marraine marron marronnier marteau martinet masque massif mât matador matelot matériau maternelle matou mazurka mécanicien médaillon médecin mélasse melon ménestrel menthe menu menuet mercerie mercier merlan merle messager métairie météore métier métronome meunier meurtrière miche micro miel milan milieu militaire millefeuille millier mime minaret minerai mineur minuterie miroitier missive mitaine mobilier moine moineau moisson molaire mollusque monarque monastère moniteur monnaie monologue monticule monument moquette moraine morille morse mortier morue mosaïque motard mouchoir mouflon mouillette moule moulin moulinet mousquetaire moussaillon mousseline moustiquaire mouton muguet mulet mulot muscade muse musette musicien myosotis myrtille nageur nageuse naïade nain napperon narcisse nasse navet navigateur nébuleuse nectarine nèfle négociant neige nénuphar néon nerf neveu niche nid nièce nigelle noble noce noisetier nomade nonne notaire nougatine nounours novembre noyau noyer nuage nuée nuque oasis obélisque objectif obole océan octobre odyssée oeillet oeuvre office officier offrande ogive oie oignon oiseleur olive olivier ombelle omelette onde ongle opale opticien orage orateur orchidée ordonnance oreiller organiste orgue orme ornière orphelin orteil ortie otarie ouate ouragan ourlet oursin outil outre ouvrière ovation pacha pagaie page pagode paillasse paillote paladin palefrenier palmier palombe pamplemousse panache panda panier panneau panorama pantin paon papetier papillote paquebot parachute paravent parc parchemin pardessus parfumeur pari parloir parquet parrain parterre partisan passager passementier passerelle passoire pastel pastèque pastille patineur patinoire pâtissier patron patronne patte pâturage paupière pavot paysagiste peignoir pèlerin pèlerine pelisse pelote pelouse pendule pensionnaire pépite percolateur perdrix perron persienne personnage pervenche pétale pétanque pétrin peuplier phare pharmacien phoque photographe pianiste picotin pièce piédestal pierrot pilier pinceau pingouin pinson pionnier pipeau piquet pirate pirogue pistache piste pistil pivert placard plafonnier plaine plastron platane plateau plâtrier plein pleureuse plongeoir plumage pochette poêlon poignet poinçon pointillé poireau pois poissonnerie poitrail polichinelle polka pommeau pompier ponton porcelaine porche port portail portier portique potager poterie potier poucet poulailler poulain poularde poupon pourpoint poussin praire prairie prélat préau précepteur presbytère prieuré primeur prince princesse printemps prisme procession profil promeneur prophète proue prunier pull puma pupitre quadrille quai quartier quatuor quenelle quiche quincaillier quintette rabbin racine radeau radis rafale rageur raie raisin rajah rameur ramoneur rangée rapière raquette ratatouille ravin rayon rebord récif récital récolte recueil redingote refuge régate régiment reine reinette religieuse remorqueur renarde renne réservoir résidence résine restaurant retable réverbère révérence revue rhinocéros ribambelle richesse ricochet rideau rigole rivière robinet rocaille rôdeur rognon romarin roman romancier ronce ronde roquette rosier rossignol rôtisserie rotonde rouet rouleau roulotte royaume ruban rubis ruisseau rumba rustre sable sablier sabotier sabre sachet sacristain safari saint saison salamandre salon saltimbanque samouraï sandale sanglier santon sapeur sardinier satellite saucière saule saumon sauterelle sauveteur savane savetier savonnette saxophone scaphandre scarabée sceptre scierie scribe sculpteur séance secrétaire sécateur seigle seigneur sel selle semailles semeur sénateur sentinelle sérail serpe serpentin servante serveur serveuse sextant shampoing sifflet signal silo singe sirène sirop skieur sloop smoking soc soeur sofa soldat sole sommelier sonnet sorbier sorcier soubrette souche soufflet soulier soupape soupirail source sourcil souricière soutane souverain spatule sphinx squelette stade statue statuette steppe store studio sucrier sultan surfeur sweat sycomore symphonie tabac tabatière tablette tablier tabouret tailleur taillis talus tambourin tamis tanche tandem tanière tante tapir tapissier taquet tartelette tasse taureau taverne teinturier télégramme télescope témoin tempête templier tenancier tendron ténor tente terrier terrine tétard théière thon tiare tigre tilleul timbale timonier tireur tisserand titan toboggan toile toiletteur tomate tombereau tonnelier topaze torche torrent tortue toucan toupie tourelle tourmaline tournevis tourniquet tourte tourterelle trac tracteur traîneau tram trapèze trapéziste trappeur treille trèfle tréteau tribunal tricorne trident trilogie trio triporteur trombone trompette tronc trophée troubadour troupeau truffe truie truite tuba tuile tulipe tunique turban tutu tuyau ukulélé uniforme usine ustensile vacher vagabond vaisseau valet vallon valse vampire vandale vanille vannier varappe vase vautour veilleur veilleuse vélo vendeur vendeuse vent ventilateur verger vernis verre verrier verrou vestiaire vétérinaire viaduc vicomte vieillard vigneron vignette vigie villa village villageois violette violoniste vipère virgule visiteur vitrail vitrier vivier voilette voisin volaille volcan volet voleur voltigeur voûte voyageuse voyelle wagon xylophone yacht yack yeti yoga zèbre zébu zéphyr zinc zodiaque zoo messieurs:messieurs mesdames:mesdames mesdemoiselles:mesdemoiselles mademoiselle
`;

const ADJ = `
agréable aigre aimable aisé allègre amer:amère amical amusant ancien ancienne:ancienne âgé aimé
beau:belle bas:basse blanc:blanche bleu blond bon:bonne brave bref:brève brillant brun brusque
calme carré célèbre certain charmant chaud cher:chère chic:chic clair classique commun complet:complète content court coquet:coquette courageux cruel curieux
délicat délicieux dernier difficile digne direct discret:discrète divin doré doux:douce drôle dur
élégant énorme entier épais:épaisse étrange étroit exact excellent
facile faible fameux familier fatigué faux:fausse favori:favorite fier fin fidèle fleuri fort fou:folle frais:fraîche franc:franche froid
gai gentil:gentille glacé gourmand gracieux grand gras:grasse gris gros:grosse
habile haut heureux honnête humble humide
idéal immense important inquiet:inquiète intime inutile
jaloux:jalouse jaune jeune joli joyeux juste
laid large léger lent libre lisse long:longue lointain lourd
magique magnifique maigre malin:maligne mauvais méchant meilleur merveilleux mignon mince moderne modeste mou:molle mûr muet
naïf nerveux net:nette neuf noble noir nouveau:nouvelle nu
obscur orange ordinaire
pâle pareil parfait patient pauvre paisible petit peureux plat plein poli populaire précieux premier pressé profond propre prudent pur
radieux rapide rare ravi rêveur:rêveuse riche rond rose rouge roux:rousse
sage sain salé sauvage savant scolaire sec:sèche second secret:secrète sérieux seul simple sincère solide sombre sot:sotte soudain souple sourd souriant subtil sucré superbe sûr
tendre têtu timide tiède tranquille triste
unique utile
vaste vert vide vieux:vieille vif:vive violet:violette vivant vrai

adorable affectueux agile aimable alerte ancestral attentif audacieux bavard béat bienveillant bucolique câlin capricieux chaleureux champêtre charitable chatoyant chétif cocasse coloré confortable cordial coquin craintif crémeux croustillant délicieux dévoué discret:discrète docile dodu douillet:douillette éclatant enjoué espiègle étincelant exquis fabuleux féerique fougueux fragile fringant frileux fruité furtif généreux gourmet gracile grandiose guilleret harmonieux hilare hospitalier ingénieux insolite joufflu limpide lumineux majestueux malicieux mélodieux minuscule moelleux mystérieux nacré onctueux opulent paisible parfumé pétillant pittoresque poétique potelé précieux pétulant rêveur:rêveuse rieur:rieuse romantique rustique savoureux scintillant sensible serein simple soyeux spontané splendide studieux suave sublime taquin tendre tranquille velouté vigoureux vivace volubile

abondant absent absolu absurde accueillant actif:active adroit affamé affreux agacé agréable aigu:aiguë aimant ailé aisé allongé amoureux ample amusé ancien:ancienne anglais angoissé animé annuel anonyme antique anxieux appétissant ardent argenté aride arrondi assis astucieux attentionné attristé audacieux authentique automatique autoritaire avare aveugle azuré bavard béni bienheureux bizarre blafard blessé blotti boisé bondé bossu bouclé bouillant bourru boursouflé branlant breton brodé brûlant brumeux brutal bruyant caché calme carré célèbre central chagriné chanceux charnu chauve chevelu chic:chic choqué civil clairsemé classique clément coloré comique commode compact complexe compliqué concret:concrète confiant confus content convenable coquin cordial correct cossu costaud courbé courtois couvert craquant crédule creux:creuse crispé crochu croustillant cuit cultivé curieux débordé décidé décoré délicieux délié démodé dense dentelé dépaysé désert désolé détendu dévoué diabolique différent digne discret:discrète disponible distrait divers dodu doré drôle dur ébloui ébouriffé éclairé économe effrayé égal élancé élégant embarrassé émerveillé émouvant ému enchanté endormi énergique enflammé enneigé ennuyeux énorme enrhumé enroué ensoleillé entêté enthousiaste épais:épaisse épatant épicé épuisé équitable érudit étendu éternel étincelant étoilé étonné étourdi étrange exact excellent exotique expert explosif:explosive fâché fade faible familial fané farouche fascinant fatigué fauve fervent festif:festive fidèle fier:fière figé filiforme fin flamboyant flexible fleuri flou fluet fondant fort fortuné fou:folle fougueux frais:fraîche franc:franche fraternel frêle frisé froissé frugal fruité fumant furieux futé gaillard galant gelé gêné géant glacé glacial gonflé gourmand gracieux gradué grand grandiose gratuit grave grêle grincheux grisé grognon grossier habile hardi hâtif:hâtive haut héroïque hésitant heureux hirsute historique honnête honteux horrible hostile humain humble humide hurlant idéal ignorant illuminé illustre immobile impatient impeccable important impossible imprévu incliné inconnu indécis indulgent infatigable infini ingénieux inné inoubliable inquiet:inquiète insolent instruit intelligent intense interdit intrépide inutile invisible irrésistible jaloux:jalouse jeune joli joufflu jovial joyeux juste juteux lâche laiteux large las:lasse léger:légère lent lisse local loyal lucide lugubre lumineux maigre majeur maladroit malheureux malin:maligne marbré marin matinal maussade méfiant mélancolique ménager:ménagère menu merveilleux mesquin mince minuscule miraculeux modeste moelleux moqueur:moqueuse mouillé mousseux muet mûr musical mystérieux nacré naïf:naïve natal naturel neigeux nerveux net:nette neutre noble nocturne nombreux normal nostalgique notable nourrissant nouveau:nouvelle nuageux nul:nulle obéissant obscur occupé odorant officiel ombragé onctueux opaque orageux ordinaire original orné osé oublié pacifique paisible pâle pareil parfait parfumé particulier:particulière passionné patient pauvre peiné pensif:pensive perché perdu perplexe petit pétillant peureux pimpant piquant placide plaisant plat plein pliant plissé pointu poli poilu pommelé ponctuel populaire potelé poudreux poussiéreux pratique précis précoce premier:première pressé prêt prodigieux profond propre prospère prudent public:publique puissant pur rabougri radieux rafraîchi raide raisonnable rapide rassasié rassuré ravi réel:réelle reconnaissant réfléchi rembourré remuant reposé réservé résistant respectueux réveillé rêveur:rêveuse riche rieur:rieuse rigide rigolo:rigolote robuste roucoulant rouillé royal rude rusé rustique sablonneux sage sain salé satisfait sauvage savant savoureux scintillant sec:sèche secret:secrète sensible sentimental serein sérieux serré seul sévère sinueux soigné solaire solennel solide sombre songeur:songeuse sonore soucieux soudain soumis souple sourd souriant soyeux spacieux splendide sportif:sportive stable studieux sucré suffisant superbe sûr surpris svelte sympathique tacheté taciturne taquin tardif:tardive têtu timide tiède tordu touffu tranquille transparent travailleur:travailleuse tremblant triangulaire tricolore triste troublé turbulent uni unique usé utile vague vaillant vain valeureux vaniteux vaste velouté venteux véritable vernissé vertical vertueux vif:vive vigilant vigoureux violent visible vivant voisin volage volontaire vorace vrai zélé
`;

const VERBES_ER = `
accepter accompagner accrocher acheter adorer affirmer agiter aider aimer ajouter allumer amener amuser animer apporter apprécier approcher arracher arrêter arriver arroser aspirer attacher attraper avancer avaler
baigner baisser balancer balayer bavarder bercer blesser bondir:x border boucher briller brosser brûler bouger
cacher calculer calmer camper caresser casser causer céder chanter charger chasser chatouiller chauffer chercher choisir:x chuchoter citer coller colorer commander commencer compter conserver consoler continuer copier coucher couper couler courber coûter créer creuser crier croquer cueillir:x cuisiner danser
danser décider déchirer décorer découper déjeuner demander démarrer déménager dépenser déposer déranger désirer dessiner deviner dîner diriger discuter distribuer donner dorer doubler douter durer
échanger éclairer écouter effacer égarer emballer embrasser emmener emporter emprunter encourager enfermer enlever entourer entrer envoler épargner éplucher espérer essayer étaler éternuer étonner étudier éviter exister expliquer exprimer
fabriquer fâcher façonner fermer fêter fixer flâner flatter flotter former frapper frissonner fumer
gagner garder gaspiller gâter geler glisser goûter gonfler gratter griller grimper gronder guetter guider
habiller habiter hésiter
ignorer imaginer imiter inventer inviter
jardiner jouer juger jurer
laisser lancer laver lever libérer lier livrer loger louer lutter
manger manquer marcher marier masquer mélanger mériter mesurer monter montrer moquer
nager noter nouer
oser oublier
parler partager passer patiner pêcher peigner penser peser piquer placer planter pleurer plier plonger porter poser pousser préférer préparer présenter prêter prier profiter prononcer protéger
quitter
raconter ramasser ranger rappeler raser rater rattraper réchauffer réclamer recommencer recopier refuser regarder régler regretter relever remarquer remercier remplacer remuer rencontrer rentrer renverser réparer repasser répéter reposer respirer ressembler rester retourner retrouver réveiller rêver rigoler rimer rouler
sauter sauver sécher sembler séparer serrer siffler signer soigner sonner souffler souhaiter soulever sourciller sucrer supposer
taper téléphoner tenter terminer tirer tomber toucher tourner tracer traîner travailler traverser tricoter tromper trouver tutoyer
user
valser vérifier verser visiter voler voter voyager
appeler jeter épeler feuilleter ficeler renouveler projeter
nettoyer employer essuyer appuyer ennuyer aboyer noyer broyer tutoyer vouvoyer
payer

abandonner abîmer aborder accorder accoucher accumuler accuser acheminer admirer adopter affronter agacer agrafer ajuster alerter allonger alterner améliorer amorcer annoncer apaiser apercevoir:x apostropher applaudir:x apprivoiser approuver arpenter articuler assembler assister assurer attirer augmenter autoriser baptiser bâiller barrer bavarder bichonner blaguer bloquer bombarder bouder bouleverser bourdonner boutonner braver briser broder brouiller brunir:x bûcher cajoler câliner cambrioler capter caresser chamailler chanceler:x chantonner charmer chiffonner chiner chouchouter circuler classer cligner clouer cocher coiffer collectionner combler comparer compliquer composer confectionner confier confirmer consacrer consulter contempler conter contrôler convoquer coopérer corriger costumer cuisiner débarrasser déballer débrouiller décharger déclarer décoller décrocher dédier défiler dégager dégivrer dégoûter dégringoler déguster délasser délivrer démêler dénicher dépanner dépasser dépêcher déplacer déposer désherber dessaler détacher détester dévorer dialoguer dicter différer diminuer dorloter dresser écarter échapper échouer éclater économiser écraser effectuer égayer élever éliminer embellir:x emménager émouvoir:x encadrer enchanter endormir:x enfiler enflammer engager enjamber enregistrer ensoleiller entamer entasser envelopper envisager épater éplucher éprouver équiper escalader esquisser estimer étirer étouffer évaluer évoquer exagérer examiner exciter excuser exercer exiger explorer exposer fabriquer façonner faufiler favoriser féliciter fermenter feuilleter:x fignoler filer filmer flairer fléchir:x flotter fonctionner forcer fouiller fredonner frôler froncer gambader garnir:x gazouiller gêner glaner gommer graver griffonner grignoter griller guérir:x habiter hacher hériter honorer humer illuminer illustrer imprimer indiquer informer inquiéter installer interroger inventer jongler jubiler laper lasser lécher limiter lisser loucher lustrer mâcher maquiller marchander masser mastiquer méditer mendier mépriser mijoter mimer modeler modifier moucher murmurer muser narrer naviguer nouer observer occuper offenser orner pagayer palper papoter parfumer parier parsemer patienter pédaler peigner peinturer percer perfectionner persister pétiller photographier picorer pincer piocher piétiner plaisanter plisser pointer polir:x pomper pratiquer précipiter presser procurer progresser prolonger promener proposer protester puiser raccommoder raccrocher raffoler rafraîchir:x ramer randonner rapporter rassembler rassurer rayonner réaliser récolter recoudre:x reculer redouter refermer refléter régaler relier remarquer remonter rempailler remporter rentrer replier reporter représenter respecter rêvasser revisiter ricaner rincer risquer rôder ronronner roucouler saluer savourer sculpter secouer sélectionner sermonner siroter soupirer soutenir:x stationner subjuguer succomber surveiller survoler taquiner tamiser tarder tasser témoigner tinter tirailler tolérer touiller tracasser transformer transporter tressaillir:x tricher trier trinquer triompher troquer trotter tutoyer valider vanter veiller vénérer vibrer virer visser voguer voltiger

abaisser abattre:x aboutir:x abriter accabler accaparer accélérer accentuer acclamer accommoder accoster accoutumer accroupir:x accueillir:x acquitter actionner adapter additionner adhérer adoucir:x adresser affiler affirmer affliger affûter agenouiller agglutiner agrandir:x agrémenter aiguiser aimanter alimenter alléger allier allumer altérer amadouer amasser amplifier analyser animer annoter anticiper apaiser aplatir:x apostropher appareiller apprêter approfondir:x approvisionner arbitrer argenter armer arrimer arrondir:x asperger aspirer assaisonner assécher assiéger associer assoupir:x assouplir:x astiquer attabler attarder attendrir:x atténuer attester attiser attraper attrister augurer avertir:x aviser avouer bâcler badigeonner bafouiller bagarrer baigner balader balbutier baliser bander baratiner barbouiller barricader basculer batifoler bécoter bégayer bénir:x bercer bétonner beurrer biffer biner blâmer blanchir:x blêmir:x blinder blottir:x boiter bomber bonifier bosser botter boucler bouffer bouillonner bouquiner bourgeonner bousculer boutonner braconner brader bramer brandir:x brasser bricoler brider briguer brocarder brosser brouter brunir:x buriner cabosser cacheter cadrer cajoler calfeutrer calibrer calmer calquer camoufler canaliser capturer caramboler caricaturer carreler cartonner caser causer cautionner ceinturer célébrer censurer cercler certifier chagriner chahuter chaparder charrier chatouiller chauffer chausser chavirer chicaner chiffrer choyer chronométrer cibler cimenter cingler cirer ciseler:x citer clamer claquer clarifier classer clôturer coaliser cogner coiffer collaborer colmater coloniser colorier commenter communiquer compléter compresser concentrer concilier condamner confesser configurer confisquer consoler consolider constater consterner consulter contacter contaminer contempler contenter contester contourner contraster contrarier convoiter coopérer copier corner costumer coter côtoyer coucher couronner courtiser couver craquer créditer crêper crever cribler crisper critiquer crocheter croiser crouler cuisiner culbuter cultiver daigner damer dandiner débarquer débattre:x débloquer déboucher débourser débrancher décaper décerner déchaîner déchiffrer décimer déclamer déclencher décliner décoder décongeler décorer décortiquer découler décourager décrasser décréter dédaigner dédommager défaire:x défier défiler défricher dégeler dégonfler dégourdir:x dégrafer déguiser délayer délecter délibérer délimiter demeurer démolir:x démontrer dénicher dénoncer dénouer dépeigner dépenser déplier déplorer déporter dépoussiérer déprimer déraciner dérouler désaltérer désarmer descendre:x désennuyer déshabiller désigner désinfecter désobéir:x dessécher destiner détailler détecter détourner dévaler dévaliser développer deviner dévisager dévoiler dicter dissiper distinguer divaguer diviser documenter dompter doper doser doter doubler draguer dramatiser drainer dribbler durcir:x ébahir:x ébaucher ébranler écailler écarquiller échafauder échauffer éclabousser éclaircir:x écosser écourter écrémer écumer édifier éduquer effeuiller effleurer effrayer égarer égoutter égratigner élaguer élargir:x électrifier embarquer embaumer emballer embarrasser embaucher embellir:x emboîter embrocher embrouiller émerveiller émietter emmêler emmitoufler émousser empailler empaqueter:x emparer empêcher empiler emplir:x empoigner empoisonner emporter empresser encaisser encercler enchaîner encombrer endimancher endosser endurer énerver enfariner enfoncer enfouir:x enfourcher enfreindre:x engloutir:x engourdir:x enguirlander enivrer enjoliver enlacer enneiger enquêter enraciner enrichir:x enrouler enseigner ensevelir:x entailler entamer entériner enterrer entonner entortiller entourer entraîner entraver entrelacer entreposer envahir:x envelopper envier envoûter épancher épargner éparpiller épauler épeler:x épier épingler éponger épouser épousseter:x époustoufler éprouver épuiser équilibrer escamoter espionner esquiver essorer estimer étaler étayer éteindre:x étendre:x étiqueter:x étoffer étonner étrangler étrenner étriller évacuer évader évaporer éveiller exaucer excuser exhiber exhorter exiler expédier expérimenter exploiter exporter exprimer extirper fabuler faciliter faconner faner farcir:x farder fasciner fatiguer faucher favoriser feindre:x fendiller ferrer fertiliser fesser festoyer feuilleter:x ficher figer filtrer financer flageoler flamber flancher flatter flemmarder fleurer flirter floconner flouter foisonner fomenter forer forger formuler fortifier fouetter fouler fourbir:x fourrer fracasser fractionner franchir:x frapper frelater fréquenter frictionner frire:x friser frotter fructifier fusionner gâcher gainer galvaniser garantir:x garer garnir:x gaspiller gaver geindre:x gerber gicler gifler glacer glorifier glouglouter godiller gondoler gonfler goudronner gouverner gracier graduer graisser grappiller gratifier graviter greffer grêler grillager grimer grincer grisonner grogner grommeler:x gronder grossir:x grouper guetter guider guinder habituer haleter:x hameçonner handicaper hanter harmoniser harnacher hasarder hausser héberger hennir:x hérisser heurter hiberner hisser hocher honorer horrifier huiler humecter humidifier humilier hurler hypnotiser idolâtrer illuminer imbiber immerger immobiliser immortaliser impatienter implanter implorer importer importuner imposer impressionner inaugurer incarner incendier inciser incliner incruster inculquer indiquer infliger influencer informer infuser initier injecter inonder inscrire:x insérer insister inspecter inspirer installer instruire:x insulter intégrer intensifier intercaler intéresser interpeller interpréter intervertir:x intimider intituler intriguer introduire:x inventorier inverser investir:x irriguer isoler jacasser jaillir:x jalonner japper jardiner jauger jaunir:x jouxter juxtaposer klaxonner labourer lacer lacérer lambiner lamenter languir:x lapider larguer lécher légaliser léguer lésiner lessiver lester lever libeller licencier lier ligoter limer liquider lister livrer localiser lorgner lotir:x loucher lubrifier lustrer macérer mâchonner magnifier maintenir:x maîtriser malaxer maltraiter manigancer manipuler manœuvrer maquiller marier marmonner marquer marteler:x masquer mater matérialiser maudire:x maugréer mécaniser médailler méditer mélanger mémoriser ménager mendier mentionner mépriser mesurer meubler miauler mimer miner minuter miroiter mitonner mobiliser modérer moderniser moduler moisir:x mollir:x monopoliser monter moraliser mordiller morceler:x mortifier motiver moucheter:x mouliner mousser muer multiplier munir:x murer mûrir:x musarder muter mutiler napper narguer naturaliser naviguer négliger négocier neutraliser niveler:x noircir:x nommer normaliser noter nouer nourrir:x noyauter numéroter objecter obliger oblitérer obscurcir:x observer obstiner obtenir:x octroyer offusquer ombrager onduler opérer opposer opprimer orchestrer ordonner organiser orienter orner orthographier osciller ourler outiller outrager ouvrager oxygéner pacifier pactiser pailleter:x palabrer palper palpiter panacher paniquer panser parachever parachuter parader paraphraser parer parfaire:x parfumer parodier parquer parrainer partager participer passionner patauger pâtir:x patrouiller paver pavoiser peaufiner pêcher pédaler peindre:x peler pencher pendre:x pénétrer penser percher percuter perfectionner perforer perpétuer persuader perturber pétrifier pétrir:x peupler philosopher pianoter picoter piéger pigmenter piloter pimenter pincer piquer pirater pister pivoter placarder plafonner plaider planer planifier plaquer plastifier plâtrer pleurnicher plier plomber plumer pocher poinçonner poivrer polir:x polluer pommader ponctuer pondre:x populariser positionner posséder poster potasser poudrer pouffer pourchasser pourrir:x poursuivre:x pousser pratiquer préciser prédire:x préfacer prélever préluder préméditer prénommer préoccuper préserver présider pressentir:x prévaloir:x priser privilégier procréer prodiguer profaner proférer programmer prohiber projeter:x prolonger promulguer prôner propager prophétiser proportionner propulser proscrire:x prospecter protéger provoquer publier puiser pulvériser punaiser purifier qualifier quémander questionner quêter quintupler raboter raccommoder raccourcir:x racheter racler racoler radier radoter radoucir:x raffermir:x raffiner rafistoler rafler rager raidir:x railler raisonner rajeunir:x rajouter ralentir:x rallier rallonger rallumer ramasser ramener ramollir:x ramoner ranimer rapetisser rapiécer rappeler:x rapprocher raser rassasier ratisser rattacher raturer ravauder ravir:x raviver rayer réaffirmer réajuster rebondir:x reboucher recenser réchauffer rechercher réciter réclamer recoller récompenser réconcilier reconstituer recopier recouvrer récréer rectifier recueillir:x recycler redécorer redemander redessiner redonner redoubler redresser réduire:x refaire:x refléter refleurir:x réformer refroidir:x regagner regarnir:x régénérer régler régner regrouper réhabiliter rehausser réimprimer réjouir:x relancer relater relayer relever relire:x reluire:x remanier remballer remédier remeubler remorquer remplir:x remuer renâcler renchérir:x renfermer renflouer renforcer renifler renommer rénover renseigner renvoyer:x réorganiser repeindre:x repérer répertorier repeupler replanter replâtrer reposer repousser reprocher réquisitionner réserver résigner résonner résumer rétablir:x retaper retarder retenir:x retirer retoucher retracer retrousser réunir:x réveiller révéler revendiquer rêver révérer revigorer réviser revivre:x ricocher rider rigoler rimer rincer riposter rissoler rivaliser river rogner rondir:x ronger rosir:x rouiller roulotter rudoyer ruisseler:x ruminer rythmer sabler sablonner saborder saccader saccager sacrer sacrifier saigner saisir:x saler salir:x saluer sanctifier sangloter saper saturer saupoudrer sauter sautiller sauvegarder savonner scander sceller schématiser scintiller scruter sculpter sécher secourir:x sectionner séduire:x sélectionner semer sensibiliser seriner sermonner sertir:x servir:x sevrer sidérer sillonner simplifier simuler singer siphonner situer soigner solder solliciter sonder songer sortir:x soucier souder soulager souligner soumettre:x soupçonner souper soupeser sourire:x souscrire:x soutirer spécifier stabiliser stériliser stimuler stocker structurer subir:x sublimer submerger subsister substituer subtiliser subvenir:x succéder sucer suffoquer suggérer suivre:x superposer superviser supplier supporter supprimer surgir:x surmonter surnommer surpasser surprendre:x sursauter susciter suspecter symboliser synchroniser tacher tâcher tailler taire:x talonner tamponner tanguer taper tapisser tapoter taquiner tartiner tatouer teinter télécharger téléphoner témoigner tempérer tenailler tendre:x tenir:x terrasser terrifier tester tiédir:x timbrer tirer tisser tituber tolérer tondre:x tonner tortiller toiletter totaliser toucher tourmenter tournoyer tracter traduire:x trahir:x traiter trancher tranquilliser transcrire:x transférer transfigurer transpercer transpirer transplanter trapper traquer travestir:x trébucher treillisser trembler tremper tresser tricher triturer tromper trôner troubler trouer truffer tuer tutoyer ulcérer unifier uniformiser urbaniser user usurper utiliser vacciner vaciller vadrouiller vagabonder valoriser vaporiser varier végéter véhiculer veiller vendanger venger ventiler verbaliser verdir:x vérifier vernir:x verrouiller verser vexer vibrer vider vieillir:x vilipender virevolter viser visionner visualiser vitrer vivifier vocaliser voiler voisiner volatiliser voleter:x vomir:x voter vouer voûter voyager vrombir:x zébrer zézayer zigzaguer zoomer
`;

const VERBES_IR = `
agir applaudir atterrir bâtir blanchir bondir choisir finir fleurir franchir grandir grossir guérir jaillir maigrir mincir mûrir nourrir obéir pâlir punir ralentir réagir réfléchir remplir réunir réussir rôtir rougir saisir salir unir vieillir
 aboutir accroupir adoucir agrandir alourdir amincir amoindrir anéantir aplatir appauvrir approfondir arrondir assagir assombrir assoupir assouplir attendrir avertir blanchir blêmir blottir brunir chérir choisir convertir définir démolir dégourdir durcir ébahir éclaircir élargir embellir emplir enfouir engloutir engourdir enrichir ensevelir envahir épanouir établir étourdir faiblir farcir fléchir fournir fourbir franchir frémir garantir garnir gémir grossir hennir intervertir investir jaillir jaunir languir moisir mollir munir mûrir noircir nourrir obscurcir pâtir pétrir polir pourrir raccourcir radoucir raffermir rafraîchir raidir rajeunir ralentir ravir rebondir refleurir refroidir regarnir réjouir remplir resplendir rétablir réunir rosir rougir rugir saisir salir sertir subir surgir tiédir trahir travestir unir verdir vernir vieillir vomir vrombir
`;
const VERBES_IR3 = `partir sortir dormir sentir mentir servir`;
const VERBES_RE = `attendre défendre descendre entendre fondre mordre pendre perdre rendre répandre répondre suspendre tendre tondre tordre vendre confondre correspondre dépendre détendre distendre étendre fendre mévendre morfondre parfendre pondre redescendre refendre refondre rependre reperdre retendre retondre revendre`;

/* Verbes irréguliers : imp = radical de l'imparfait, fut = radical du futur, f = autres formes */
const IRR = [
 {inf:'être', imp:'ét', fut:'ser', f:'suis es est sommes êtes sont fus fut fûmes fûtes furent sois soit soyons soyez soient fusse fût été étant'},
 {inf:'avoir', imp:'av', fut:'aur', f:'ai as a avons avez ont eus eut eûmes eûtes eurent aie aies ait ayons ayez aient eusse eût eu eue eus eues ayant'},
 {inf:'aller', imp:'all', fut:'ir', f:'vais vas va allons allez vont allai allas alla allâmes allèrent aille ailles aillent allions alliez allé allée allés allées allant'},
 {inf:'faire', imp:'fais', fut:'fer', f:'fais fait faisons faites font fis fit fîmes firent fasse fasses fassions fassiez fassent faite faits faisant'},
 {inf:'dire', imp:'dis', fut:'dir', f:'dis dit disons dites disent dîmes dirent dise dises disions disiez dite dits disant'},
 {inf:'voir', imp:'voy', fut:'verr', f:'vois voit voyons voyez voient vis vit vîmes virent voie voies vu vue vus vues voyant'},
 {inf:'prendre', imp:'pren', fut:'prendr', f:'prends prend prenons prenez prennent pris prit prîmes prirent prenne prennes prenions preniez prise prises prenant'},
 {inf:'apprendre', imp:'appren', fut:'apprendr', f:'apprends apprend apprenons apprenez apprennent appris apprit apprenne apprise apprises apprenant'},
 {inf:'comprendre', imp:'compren', fut:'comprendr', f:'comprends comprend comprenons comprenez comprennent compris comprit comprenne comprise comprises comprenant'},
 {inf:'venir', imp:'ven', fut:'viendr', f:'viens vient venons venez viennent vins vint vînmes vinrent vienne viennes venions veniez venu venue venus venues venant'},
 {inf:'tenir', imp:'ten', fut:'tiendr', f:'tiens tient tenons tenez tiennent tins tint tienne tiennes tenions teniez tenu tenue tenus tenues tenant'},
 {inf:'pouvoir', imp:'pouv', fut:'pourr', f:'peux peut pouvons pouvez peuvent pus put purent puisse puisses puissions puissiez puissent pu pouvant'},
 {inf:'vouloir', imp:'voul', fut:'voudr', f:'veux veut voulons voulez veulent voulus voulut voulurent veuille veuilles veuillent voulions vouliez voulu voulue voulus voulues voulant'},
 {inf:'savoir', imp:'sav', fut:'saur', f:'sais sait savons savez savent sus sut surent sache saches sachions sachiez sachent su sue sus sues sachant'},
 {inf:'mettre', imp:'mett', fut:'mettr', f:'mets met mettons mettez mettent mis mit mîmes mirent mette mettes mettions mettiez mise mises mettant'},
 {inf:'devoir', imp:'dev', fut:'devr', f:'dois doit devons devez doivent dus dut durent doive doives doivent devions deviez dû due dues devant'},
 {inf:'lire', imp:'lis', fut:'lir', f:'lis lit lisons lisez lisent lus lut lurent lise lises lisions lisiez lu lue lus lues lisant'},
 {inf:'écrire', imp:'écriv', fut:'écrir', f:'écris écrit écrivons écrivez écrivent écrivis écrivit écrive écrives écrite écrits écrites écrivant'},
 {inf:'boire', imp:'buv', fut:'boir', f:'bois boit buvons buvez boivent bus but burent boive boives buvions buviez bu bue bus bues buvant'},
 {inf:'croire', imp:'croy', fut:'croir', f:'crois croit croyons croyez croient crus crut crurent croie croies cru crue crus crues croyant'},
 {inf:'courir', imp:'cour', fut:'courr', f:'cours court courons courez courent courus courut coure coures couru courue courus courues courant'},
 {inf:'ouvrir', imp:'ouvr', fut:'ouvrir', f:'ouvre ouvres ouvrons ouvrez ouvrent ouvris ouvrit ouvert ouverte ouverts ouvertes ouvrant'},
 {inf:'offrir', imp:'offr', fut:'offrir', f:'offre offres offrons offrez offrent offris offrit offert offerte offerts offertes offrant'},
 {inf:'couvrir', imp:'couvr', fut:'couvrir', f:'couvre couvres couvrons couvrez couvrent couvris couvrit couvert couverte couverts couvertes couvrant'},
 {inf:'cueillir', imp:'cueill', fut:'cueiller', f:'cueille cueilles cueillons cueillez cueillent cueillis cueillit cueilli cueillie cueillis cueillies cueillant'},
 {inf:'connaître', imp:'connaiss', fut:'connaîtr', f:'connais connaît connaissons connaissez connaissent connus connut connurent connaisse connaisses connu connue connus connues connaissant'},
 {inf:'vivre', imp:'viv', fut:'vivr', f:'vis vit vivons vivez vivent vécus vécut vive vives vécu vécue vivant'},
 {inf:'suivre', imp:'suiv', fut:'suivr', f:'suis suit suivons suivez suivent suivis suivit suive suives suivi suivie suivis suivies suivant'},
 {inf:'rire', imp:'ri', fut:'rir', f:'ris rit rions riez rient rie ries ri riant'},
 {inf:'sourire', imp:'souri', fut:'sourir', f:'souris sourit sourions souriez sourient sourie souri souriant'},
 {inf:'plaire', imp:'plais', fut:'plair', f:'plais plaît plaisons plaisez plaisent plut plaise plu plaisant'},
 {inf:'peindre', imp:'peign', fut:'peindr', f:'peins peint peignons peignez peignent peignis peignit peigne peintes peinte peints peignant'},
 {inf:'éteindre', imp:'éteign', fut:'éteindr', f:'éteins éteint éteignons éteignez éteignent éteigne éteinte éteints éteintes éteignant'},
 {inf:'craindre', imp:'craign', fut:'craindr', f:'crains craint craignons craignez craignent craigne crainte craints craintes craignant'},
 {inf:'conduire', imp:'conduis', fut:'conduir', f:'conduis conduit conduisons conduisez conduisent conduise conduite conduits conduites conduisant'},
 {inf:'construire', imp:'construis', fut:'construir', f:'construis construit construisons construisez construisent construise construite construits construites construisant'},
 {inf:'cuire', imp:'cuis', fut:'cuir', f:'cuis cuit cuisons cuisez cuisent cuise cuite cuits cuites cuisant'},
 {inf:'battre', imp:'batt', fut:'battr', f:'bats bat battons battez battent battis battit batte battu battue battus battues battant'},
 {inf:'recevoir', imp:'recev', fut:'recevr', f:'reçois reçoit recevons recevez reçoivent reçus reçut reçoive reçu reçue reçus reçues recevant'},
 {inf:'naître', imp:'naiss', fut:'naîtr', f:'nais naît naissons naissez naissent naquit naquirent naisse né née nés nées naissant'},
 {inf:'mourir', imp:'mour', fut:'mourr', f:'meurs meurt mourons mourez meurent mourut meure mort morte morts mortes mourant'},
 {inf:'coudre', imp:'cous', fut:'coudr', f:'couds coud cousons cousez cousent couse cousu cousue cousus cousues cousant'},
 {inf:'envoyer', imp:'envoy', fut:'enverr', f:'envoie envoies envoyons envoyez envoient envoyai envoya envoyèrent envoyé envoyée envoyés envoyées envoyant'},
 {inf:'s\'asseoir', imp:'assey', fut:'assiér', f:'asseoir assieds assied asseyons asseyez asseyent assis assise assises asseyant'},
 {impers:1, inf:'falloir', imp:'fall', fut:'faudr', f:'faut fallut faille fallu'},
 {impers:1, inf:'pleuvoir', imp:'pleuv', fut:'pleuvr', f:'pleut plut pleuve plu pleuvant'},
 {inf:'valoir', imp:'val', fut:'vaudr', f:'vaux vaut valons valez valent valut vaille valu value valant'},
];

/* Mots invariables et petits mots (très utiles au Scrabble) */
const INV = `
ah ai an as au bu ça ce ci de do du eh en es et eu ex fa fi ha hé hi ho il in je la le là li lu ma me mi mu na ne ni nu oh om on or os ou où pi pu ra re ré ri ru sa se si su ta te tu un us ut va vu xi
ail air ami ane ans api arc art aux axe bac bal ban bar bas bec bel  bip bis bit  bob bol bon box bru bus but cap car cas cep ces cet cil cri cru  dan dé des dés dis dit dix don dos dot duc due dur eau ego  elle ému ère est été eue eus eut far fax fée fer  feu fez fia fil fin fis fit foi fol for fou fui fun gag gai gaz gel gin gnu  gré gui hop hue ici ile  jet jeu job jus kif kit lac lai las lei les leu lie lin lis lit loi lot lui lux lys mai mal man mat max mec mél mer mes met mie mil mis mit moi mol mon mot mou mue mur mus nef net nez nid nié nom non nos nui nul ode oie ole ont  ors osé oui ours pain pal pan par pas pat paf pep  pet peu pie pif pin pis pli plu  pop pot pou pré  pro pua pub pue pur put  que qui rab rai rap ras rat   ria rif  riz roc roi rot rue rut sac sas sel ses set sic sis six ski soc soi sol son sot sou spa  suc sud sue sur tac tag tan tas  tel tes tic tif tir toc toi  ton top tôt tri tub tue tus une uni uns usa use vas vert vie vif vil vin vis vit vol vos vue zen zig zoo
abord ainsi alors après assez aujourd'hui aussi autant autour autre avant avec beaucoup bientôt bravo car ceci cela chacun chaque chez combien comme comment contre dans dedans dehors déjà demain depuis derrière dès dessous dessus devant donc dont durant elle elles encore enfin ensemble ensuite entre envers environ eux guère hélas hier hors ici jadis jamais jusque loin longtemps lors lorsque maintenant mais malgré même merci moins mon nous parfois parmi partout pendant peu plus plusieurs plutôt pour pourquoi pourtant presque puis quand quelque quoi rien sans selon sinon sitôt soudain souvent sous surtout tant tantôt tard tôt toujours tout toute toutes tous très trop vers vite voici voilà volontiers vous
un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize vingt trente quarante cinquante soixante cent mille million
mien mienne miens miennes tien tienne tiens tiennes sien sienne siens siennes leur leurs notre votre nôtre vôtre celui celle ceux celles lequel laquelle lesquels lesquelles quel quelle quels quelles aucun aucune nul nulle

absolument actuellement admirablement agréablement ailleurs alentour alors apparemment après-demain arrière assurément aucunement auparavant aussitôt autrefois autrement avant-hier bientôt calmement certainement certes chaleureusement clairement complètement constamment couramment davantage debout dedans dehors délicatement désormais dessous dessus difficilement directement doucement drôlement durement également enfin énormément ensemble entièrement environ essentiellement évidemment exactement exprès extrêmement facilement fièrement finalement fortement franchement généralement gentiment gracieusement grandement guère habilement habituellement hardiment heureusement hier honnêtement humblement ici immédiatement jadis joliment joyeusement justement largement légèrement lentement librement longuement lors lourdement mal malheureusement naguère naturellement néanmoins nettement notamment pareillement parfaitement parfois partout pas patiemment péniblement plutôt poliment précisément premièrement presque prochainement profondément proprement prudemment puis quasiment rapidement rarement récemment réellement rudement sagement sans sauf secrètement seulement simplement sincèrement soigneusement soudainement souvent spécialement subitement suffisamment sûrement surtout tantôt tard tellement tendrement terriblement timidement tôt totalement toujours tranquillement tristement trop vaguement vivement volontairement vraiment vraisemblablement bah bof bravo chut coucou euh hein hélas hop hourra miam oh ohé ouf ouille oups pfff zut adieu allo allô bigre bis
`;

/* Mot du jour : définition et petite histoire */
const MOTS_DU_JOUR = [
 ['noël','Fête de la Nativité, le 25 décembre.','Vient du latin natalis (dies), « jour de naissance ».'],
 ['réveillon','Repas de fête pris pendant la nuit de Noël ou du Nouvel An.','Dérivé de « réveiller » : on veille tard pour partager ce repas.'],
 ['poubelle','Récipient destiné aux ordures ménagères.','Du nom d\'Eugène Poubelle, préfet de la Seine, qui imposa ces boîtes aux Parisiens en 1884.'],
 ['silhouette','Contour d\'une personne ou d\'un objet, vu en ombre.','Du nom d\'Étienne de Silhouette, ministre des Finances en 1759, moqué pour ses économies… et ses portraits de profil tracés à l\'ombre.'],
 ['sandwich','Deux tranches de pain garnies.','Du comte de Sandwich, qui l\'aurait réclamé pour ne pas quitter sa table de jeu.'],
 ['pantalon','Vêtement couvrant les jambes séparément.','De Pantalone, vieillard vêtu d\'une culotte longue dans la commedia dell\'arte.'],
 ['cravate','Bande d\'étoffe nouée autour du cou.','Des cavaliers croates (« Hrvati ») au service de Louis XIII, qui portaient un foulard noué.'],
 ['copain','Camarade, ami.','Du latin companio : « celui avec qui l\'on partage le pain ».'],
 ['jovial','D\'une gaieté franche et communicative.','Du latin jovialis, « né sous le signe de Jupiter », planète qui portait bonheur.'],
 ['zénith','Point du ciel situé à la verticale de l\'observateur.','D\'une expression arabe signifiant « chemin au-dessus de la tête », mal recopiée par les copistes.'],
 ['algèbre','Branche des mathématiques qui calcule avec des lettres.','De l\'arabe al-jabr, « la réduction », titre d\'un traité du savant al-Khwârizmî.'],
 ['carnaval','Fête populaire costumée qui précède le Carême.','De l\'italien carnevale, rattaché à carne levare, « ôter la viande ».'],
 ['bureau','Table de travail ; pièce où l\'on travaille.','De « bure », la grosse étoffe qui recouvrait autrefois les tables de travail.'],
 ['coquelicot','Fleur des champs d\'un rouge vif.','Vient de « coquerico », le cri du coq : sa couleur rappelle la crête du coq.'],
 ['pipelette','Personne bavarde, qui aime les commérages.','De M. et Mme Pipelet, concierges très bavards des « Mystères de Paris » d\'Eugène Sue.'],
 ['mansarde','Pièce sous les toits, aux murs inclinés.','Du nom de l\'architecte François Mansart, qui popularisa ce type de toit.'],
 ['calepin','Petit carnet de notes.','D\'Ambrogio Calepino, auteur d\'un célèbre dictionnaire latin au XVe siècle.'],
 ['biscuit','Petit gâteau sec.','Littéralement « cuit deux fois » : on le recuisait pour qu\'il se conserve.'],
 ['chandail','Gros pull-over de laine.','Abréviation de « marchand d\'ail » : le tricot des vendeurs de légumes des Halles de Paris.'],
 ['limousine','Grande voiture luxueuse.','D\'abord le grand manteau des cochers du Limousin, puis la voiture fermée.'],
 ['denim','Toile de coton servant à faire les jeans.','De « serge de Nîmes », tissu fabriqué dans cette ville.'],
 ['jean','Pantalon de toile solide.','De « Gênes », port italien d\'où partait cette toile.'],
 ['bougie','Bâton de cire muni d\'une mèche.','De Bougie (Béjaïa), en Algérie, d\'où venait une cire réputée.'],
 ['croissant','Viennoiserie en forme de lune.','Sa forme rappelle le croissant de lune.'],
 ['belladone','Plante aux baies noires, à ne pas croquer !','De l\'italien bella donna, « belle dame » : les élégantes l\'utilisaient pour dilater leurs pupilles.'],
 ['marmelade','Confiture de fruits très cuits.','Du portugais marmelada, pâte de coing (marmelo).'],
 ['kiosque','Petit pavillon où l\'on vend journaux ou fleurs.','Du turc köşk, « pavillon de jardin ».'],
 ['tulipe','Fleur à bulbe aux couleurs vives.','Du turc tülbent, « turban », dont elle rappelle la forme.'],
 ['orange','Fruit de l\'oranger.','Du persan nârang, passé par l\'arabe puis l\'italien.'],
 ['dimanche','Septième jour de la semaine.','Du latin dies dominicus, « jour du Seigneur ».'],
 ['lundi','Premier jour de la semaine.','« Jour de la Lune » (lunae dies). Mardi est le jour de Mars, mercredi celui de Mercure…'],
 ['abricot','Fruit à noyau, orangé et velouté.','Du catalan abercoc, venu de l\'arabe, lui-même tiré du latin praecoquum, « précoce ».'],
 ['baroque','D\'une forme bizarre, irrégulière.','Du portugais barroco, qui désignait une perle irrégulière.'],
 ['boussole','Instrument dont l\'aiguille indique le nord.','De l\'italien bussola, « petite boîte ».'],
 ['café','Boisson tirée des graines du caféier.','Du turc kahve, venu de l\'arabe qahwa.'],
 ['chouchou','Personne préférée, favorite.','Simple redoublement de « chou », mot tendre.'],
 ['tohu-bohu','Grand désordre bruyant.','De l\'hébreu tohu wa-bohu, qui décrit le chaos au début de la Genèse.'],
 ['escargot','Petit mollusque à coquille.','De l\'occitan escaragol.'],
 ['mayonnaise','Sauce froide à l\'oeuf et à l\'huile.','Origine discutée : on la rattache souvent à Port-Mahon, sur l\'île de Minorque.'],
 ['sapin','Conifère toujours vert, star de Noël.','Du latin sappinus. La tradition du sapin décoré vient d\'Alsace et d\'Allemagne.'],
 ['bûche','Gros morceau de bois ; gâteau roulé de Noël.','Le gâteau imite la bûche que l\'on brûlait autrefois dans l\'âtre la nuit de Noël.'],
];

/* ---------- Génération des formes ---------- */
function norm(w) {
  return w.normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/œ/gi, 'oe').replace(/æ/gi, 'ae')
    .replace(/[-' ]/g, '').toUpperCase();
}
function mots(s) { return s.split(/\s+/).filter(Boolean); }

const PL_S_AL = new Set(['bal','carnaval','chacal','festival','récital','régal','cal','narval','pal','banal','fatal','final','natal','naval','bancal']);
const PL_AUX_AIL = new Set(['travail','vitrail','corail','émail','bail','soupirail','vantail']);
const PL_X_OU = new Set(['bijou','caillou','chou','genou','hibou','joujou','pou']);
const PL_S_EU = new Set(['pneu','bleu','émeu']);

function pluriel(w) {
  if (/[sxz]$/.test(w)) return w;
  if (/al$/.test(w) && !PL_S_AL.has(w)) return w.slice(0, -2) + 'aux';
  if (PL_AUX_AIL.has(w)) return w.slice(0, -3) + 'aux';
  if (PL_X_OU.has(w)) return w + 'x';
  if (/eau$|au$/.test(w) && w !== 'landau') return w + 'x';
  if (/eu$/.test(w) && !PL_S_EU.has(w)) return w + 'x';
  return w + 's';
}
function feminin(w) {
  if (/e$/.test(w)) return w;
  if (/eux$/.test(w)) return w.slice(0, -1) + 'se';
  if (/if$/.test(w)) return w.slice(0, -1) + 've';
  if (/er$/.test(w)) return w.slice(0, -2) + 'ère';
  if (/(el|eil|en|on)$/.test(w)) return w + w.slice(-1) + 'e';
  if (/et$/.test(w)) return w + 'te';
  return w + 'e';
}

const TERM = {
  pres: ['e','es','e','ons','ez','ent'],
  imp: ['ais','ais','ait','ions','iez','aient'],
  ps: ['ai','as','a','âmes','âtes','èrent'],
  fut: ['ai','as','a','ons','ez','ont'],
  cond: ['ais','ais','ait','ions','iez','aient'],
  subj: ['e','es','e','ions','iez','ent'],
  subji: ['asse','asses','ât','assions','assiez','assent'],
};
const SANS_FEM = new Set(['geindre','appartenir','intervenir','subvenir','bafouiller','balbutier','batifoler','bégayer','bramer','boiter','coopérer','coutumier','dandiner','divaguer','flageoler','flancher','flemmarder','flirter','floconner','glouglouter','godiller','graviter','grisonner','hiberner','jacasser','japper','lambiner','lésiner','miauler','musarder','palabrer','palpiter','patauger','pleurnicher','pouffer','rager','rigoler','sangloter','sautiller','scintiller','sursauter','tituber','tournoyer','trébucher','vadrouiller','vagabonder','végéter','virevolter','voisiner','zigzaguer','babiller','sourciller','lésiner','grogner','pianoter','maugréer','ruisseler','voleter','haleter','subsister','transpirer','trembler','osciller','pivoter','résonner','rivaliser','tanguer','tonner','trôner','vaciller','parader','pactiser','philosopher','bouillonner','bourgeonner','foisonner','fructifier','rugir','frémir','gémir','faiblir','resplendir','rebondir','surgir','languir','pâtir','blêmir','hennir','vrombir','aboutir','mollir','correspondre','morfondre','gambader','jubiler','patienter','pédaler','persister','pétiller','progresser','rêvasser','rôder','ronronner','ricaner','loucher','papoter','randonner','succomber','tinter','trinquer','triompher','trotter','voguer','voltiger','stationner','circuler','coopérer','dialoguer','fermenter','fonctionner','jongler','muser','tarder','vibrer','bâiller','chamailler','bavarder','déjeuner','dîner','douter','éternuer','exister','flâner','frissonner','hésiter','jardiner','lutter','nager','rigoler','sembler','sourciller','voyager','valser','marcher','profiter','ressembler','téléphoner','atterrir','réagir','maigrir','mincir','pâlir','agir','bondir','jaillir','dormir','mentir','répondre']);
const DOUBLE = new Set(['grommeler','niveler','morceler','moucheter','pailleter','étiqueter','empaqueter','épousseter','ruisseler','voleter','appeler','rappeler','jeter','rejeter','projeter','épeler','feuilleter','ficeler','renouveler']);

function conjugueER(inf, add) {
  const r = inf.slice(0, -2);
  const ge = /ger$/.test(inf);
  const yi = /(oy|uy)er$/.test(inf);
  const dbl = DOUBLE.has(inf);
  // radical devant un e muet
  let rMuet = r;
  if (yi) rMuet = r.slice(0, -1) + 'i';
  if (dbl) rMuet = r + r.slice(-1);
  const rad = t => (ge && /^[aâo]/.test(t)) ? r + 'e' : r;
  add(inf);
  TERM.pres.forEach((t, i) => add(([0,1,2,5].includes(i) ? rMuet : rad(t)) + t));
  TERM.imp.forEach(t => add(rad(t) + t));
  TERM.ps.forEach(t => add(rad(t) + t));
  TERM.subji.forEach(t => add(rad(t) + t));
  TERM.subj.forEach((t, i) => add(([0,1,2,5].includes(i) ? rMuet : r) + t));
  const rf = rMuet + 'er';
  TERM.fut.forEach(t => add(rf + t));
  TERM.cond.forEach(t => add(rf + t));
  add(rad('a') + 'ant');
  add(r + 'é');
  if (!SANS_FEM.has(inf)) ['ée','és','ées'].forEach(t => add(r + t));
}
function conjugueIR(inf, add) {
  const r = inf.slice(0, -2);
  add(inf);
  ['is','is','it','issons','issez','issent','issais','issait','issions','issiez','issaient',
   'îmes','îtes','irent','isse','isses','issent','ît','issant','i'].forEach(t => add(r + t));
  if (!SANS_FEM.has(inf)) ['ie','ies'].forEach(t => add(r + t));
  TERM.fut.forEach(t => add(inf + t));
  TERM.cond.forEach(t => add(inf + t));
}
function conjugueIR3(inf, add) {
  const full = inf.slice(0, -2), court = full.slice(0, -1);
  add(inf);
  [court+'s', court+'t'].forEach(add);
  ['ons','ez','ent','ais','ait','ions','iez','aient','is','it','îmes','îtes','irent','e','es',
   'isse','ît','ant','i'].forEach(t => add(full + t));
  if (!SANS_FEM.has(inf)) ['ie','ies'].forEach(t => add(full + t));
  TERM.fut.forEach(t => add(inf + t));
  TERM.cond.forEach(t => add(inf + t));
}
function conjugueRE(inf, add) {
  const r = inf.slice(0, -2);
  add(inf);
  ['s','','ons','ez','ent','ais','ait','ions','iez','aient','is','it','îmes','îtes','irent',
   'e','es','isse','ît','ant','u'].forEach(t => add(r + t));
  if (!SANS_FEM.has(inf)) ['ue','us','ues'].forEach(t => add(r + t));
  const rf = r + 'r';
  TERM.fut.forEach(t => add(rf + t));
  TERM.cond.forEach(t => add(rf + t));
}

function conjugueNDRE(inf, add) { // peindre, craindre, joindre…
  const x = inf.slice(0, -4);
  add(inf);
  [x + 'ns', x + 'nt', x + 'gnons', x + 'gnez', x + 'gnent', x + 'gnais', x + 'gnait', x + 'gnions', x + 'gniez', x + 'gnaient',
   x + 'gnis', x + 'gnit', x + 'gnirent', x + 'gne', x + 'gnes', x + 'gnant'].forEach(add);
  add(x + 'nt');
  if (!SANS_FEM.has(inf)) [x + 'nte', x + 'nts', x + 'ntes'].forEach(add);
  TERM.fut.forEach(t => add(x + 'ndr' + t));
  TERM.cond.forEach(t => add(x + 'ndr' + t));
}
const VERBES_NDRE = `atteindre teindre déteindre feindre geindre enfreindre ceindre astreindre restreindre étreindre plaindre contraindre joindre rejoindre adjoindre disjoindre repeindre dépeindre`;
/* Dérivés des verbes irréguliers : [verbe modèle, début remplacé, nouveau début] */
const DERIVES = [
  ['tenir','t','appart'],['tenir','t','cont'],['tenir','t','entret'],['tenir','t','maint'],['tenir','t','obt'],['tenir','t','ret'],['tenir','t','sout'],['tenir','t','dét'],
  ['venir','v','dev'],['venir','v','rev'],['venir','v','souv'],['venir','v','prév'],['venir','v','parv'],['venir','v','conv'],['venir','v','interv'],['venir','v','subv'],
  ['prendre','p','surp'],['prendre','p','rep'],['prendre','p','entrep'],
  ['mettre','m','adm'],['mettre','m','perm'],['mettre','m','prom'],['mettre','m','rem'],['mettre','m','soum'],['mettre','m','comm'],
  ['conduire','cond','prod'],['conduire','cond','réd'],['conduire','cond','trad'],['conduire','cond','séd'],['conduire','cond','introd'],['conduire','cond','déd'],['conduire','cond','end'],['conduire','cond','recond'],
  ['construire','constr','instr'],['construire','constr','détr'],['construire','constr','reconstr'],
  ['écrire','é','dé'],['écrire','é','ins'],['écrire','é','pres'],['écrire','é','sous'],['écrire','é','trans'],['écrire','é','réé'],
  ['suivre','s','pours'],['vivre','v','rev'],['vivre','v','surv'],
  ['battre','b','ab'],['battre','b','comb'],['battre','b','déb'],['battre','b','rab'],
  ['faire','f','déf'],['faire','f','ref'],['faire','f','satisf'],
  ['lire','l','rel'],['lire','l','él'],
  ['ouvrir','o','ro'],['ouvrir','o','entro'],['couvrir','c','déc'],['couvrir','c','rec'],['offrir','off','souff'],
  ['courir','c','parc'],['courir','c','acc'],['courir','c','sec'],['courir','c','rec'],
  ['cueillir','c','acc'],['cueillir','c','rec'],
  ['connaître','c','rec'],['connaître','conn','par'],['connaître','conn','appar'],['connaître','conn','dispar'],['connaître','conn','repar'],
  ['plaire','pl','dépl'],['recevoir','rec','aperc'],['recevoir','rec','conc'],['recevoir','rec','déc'],['recevoir','rec','perc'],
  ['voir','v','rev'],['voir','v','entrev'],['naître','n','ren'],['envoyer','e','re'],['sourire','s','s'],
];
const PARTIR_LIKE = `repartir ressortir endormir rendormir consentir pressentir ressentir desservir démentir`;

function construire() {
  const set = new Set();
  const lemme = new Map();   // forme normalisée -> mot affiché (pour les définitions)
  const add = base => f => {
    const n = norm(f);
    if (n.length < 2 || !/^[A-Z]+$/.test(n)) return;
    set.add(n);
    if (!lemme.has(n)) lemme.set(n, base);
  };
  mots(NOMS).forEach(e => {
    const [w, pl] = e.split(':');
    const a = add(w);
    a(w); a(pl || pluriel(w));
  });
  mots(ADJ).forEach(e => {
    const [m, f0] = e.split(':');
    const f = f0 || feminin(m);
    const a = add(m);
    a(m); a(f); a(pluriel(m)); a(f + 's');
    if (m === 'beau') a('bel'); if (m === 'nouveau') a('nouvel'); if (m === 'vieux') a('vieil');
  });
  mots(VERBES_ER).forEach(e => {
    const [v, x] = e.split(':');
    if (!/er$/.test(v)) return;
    if (x && !DOUBLE.has(v) && !['marteler', 'ciseler', 'haleter'].includes(v)) return;
    conjugueER(v, add(v));
  });
  mots(VERBES_IR).forEach(v => conjugueIR(v, add(v)));
  mots(VERBES_IR3).forEach(v => conjugueIR3(v, add(v)));
  mots(VERBES_RE).forEach(v => conjugueRE(v, add(v)));
  const formesIRR = v => {
    const inf = v.inf.replace("s'", ''), f = [inf].concat(mots(v.f));
    if (v.impers) return f.concat([v.imp + 'ait', v.fut + 'a', v.fut + 'ait']);
    TERM.imp.forEach(t => f.push(v.imp + t));
    TERM.fut.forEach(t => f.push(v.fut + t));
    TERM.cond.forEach(t => f.push(v.fut + t));
    return f;
  };
  IRR.forEach(v => { const inf = v.inf.replace("s'", ''), a = add(inf); formesIRR(v).forEach(a); });
  DERIVES.forEach(([modele, ancien, nouveau]) => {
    const v = IRR.find(x => x.inf === modele); if (!v || nouveau === ancien) return;
    const inf = nouveau + modele.slice(ancien.length), a = add(inf);
    formesIRR(v).forEach(f => {
      if (!norm(f).startsWith(norm(ancien))) return;
      if (SANS_FEM.has(inf) && /(ue|ues|us)$/.test(f)) return;
      a(nouveau + f.slice(ancien.length));
    });
  });
  mots(VERBES_NDRE).forEach(v => conjugueNDRE(v, add(v)));
  mots(PARTIR_LIKE).forEach(v => conjugueIR3(v, add(v)));
  mots(INV).forEach(w => add(w)(w));
  MOTS_DU_JOUR.forEach(([w]) => { const a = add(w); a(w); if (!w.includes('-')) a(pluriel(w)); });
  return { set, lemme };
}

const D = construire();
G.DICO = {
  mots: D.set,
  lemme: D.lemme,
  norm,
  motsDuJour: MOTS_DU_JOUR,
  complet: new Set(), // grande liste (mots.txt) : sert à vérifier les mots de la joueuse, pas à l'ordinateur
  ajouter(liste) {
    const c = G.DICO.complet;
    liste.split(/\r?\n/).forEach(w => { if (w) c.add(/^[A-Z]+$/.test(w) ? w : norm(w)); });
    return c.size;
  },
  connu(m) { return D.set.has(m) || G.DICO.complet.has(m); },
};
})(typeof window !== 'undefined' ? window : globalThis);
