(()=>{var W={title:"Développement mobile avec Flutter",subtitle:"Module : Développement mobile · 3BI",institution:"IHEC Carthage",author:"D'après le cours de Mme Mariem MEJRI",year:"2026-2027",
cover:{title:"Votre parcours",layout:"grid",cols:2,items:[{t:"1. Systèmes et applications mobiles",d:"SE mobiles, contraintes, natif / web / cross-platform."},{t:"2. L'environnement Flutter",d:"Flutter, Dart, outils, projet, hot reload, pubspec.yaml, main.dart."},{t:"3. Les widgets",d:"Tout est widget, arbre, build(), Stateless / Stateful, Row / Column."},{t:"4. Les fondamentaux de Dart",d:"Types, null safety, opérateurs, collections, fonctions, classes, exceptions."},{t:"5. Listes, mise en page, navigation",d:"Expanded, ListView.builder, GridView, Card, boutons, SnackBar, Navigator."},{t:"6. Ateliers MiniShop",d:"Les 3 TP corrigés, à refaire en complétant le code."}]}},
N=[
{term:"Système embarqué",def:"Système électronique (puce, carte…) et informatique (programme de contrôle codé « en dur ») autonome, dédié à une tâche et contenu dans un système englobant."},
{term:"Dispositif mobile",def:"Système embarqué sous forme d'appareil portable, avec souvent un écran et des accessoires d'interaction (caméra, microphone…) : tablette, smartphone, smartwatch, console portable…"},
{term:"SE mobile",def:"Système d'exploitation embarqué conçu pour un dispositif mobile. Son noyau gère les processus, la mémoire, les entrées/sorties et les fichiers."},
{term:"Widget (écran d'accueil)",def:"Petite fenêtre affichée sur l'écran d'accueil du téléphone, qui résume l'information d'une application (ex. date et heure). À ne pas confondre avec un widget Flutter."},
{term:"Responsive design",def:"Techniques permettant à une interface de s'adapter automatiquement aux différentes tailles d'écran (disposition, taille, regroupement derrière des menus)."},
{term:"Application native",def:"Codée dans le langage natif du SE ciblé (Kotlin/Java pour Android, Swift/Objective-C pour iOS), distribuée sur les stores, exécutée directement par le SE, avec un accès direct aux API."},
{term:"Application web mobile",def:"Site web (HTML5, CSS3, JavaScript) accessible via le navigateur, non publié sur les stores, compatible avec tous les SE, adapté par le responsive design."},
{term:"Cross-platform",def:"Application développée à partir d'une base de code commune pour plusieurs SE (Android et iOS) : Flutter, React Native, .NET MAUI, Ionic/Capacitor, Kotlin Multiplatform."},
{term:"Flutter",def:"Framework open source de Google : une seule base de code Dart pour Android, iOS, le Web et le bureau. Il possède son propre moteur de rendu et dessine chaque pixel."},
{term:"Dart",def:"Langage orienté objet de Google (2011), typé, compilé, avec null safety stricte depuis la version 3. Compilation JIT en développement, AOT en production."},
{term:"JIT / AOT",def:"JIT (Just-In-Time) : compilation à la volée pendant le développement, permet le hot reload. AOT (Ahead-Of-Time) : compilation à l'avance en code machine natif pour la production."},
{term:"Bridge",def:"Pont de React Native entre le code JavaScript et le natif : point de passage obligé qui peut ralentir les interfaces animées (remplacé progressivement par JSI)."},
{term:"Platform channels",def:"Canaux de messages entre le code Dart et le code natif (Kotlin/Java, Swift/Objective-C). On utilise surtout des plugins publiés sur pub.dev."},
{term:"flutter doctor",def:"Commande qui analyse le poste et indique ce qui est installé correctement et ce qui manque."},
{term:"Hot reload",def:"Touche r : injecte le code modifié dans l'application en cours, en moins d'une seconde, en conservant l'état."},
{term:"Hot restart",def:"Touche R : redémarre l'application depuis main() en quelques secondes ; l'état est réinitialisé."},
{term:"pubspec.yaml",def:"Fichier de configuration le plus important : nom, version, dépendances, assets, polices. Équivalent de package.json. Indentation par espaces, jamais de tabulations."},
{term:"Widget Flutter",def:"Composant qui décrit une partie de l'interface. Tout est widget : texte, bouton, page, et l'application elle-même."},
{term:"Arbre de widgets",def:"Chaque widget peut contenir des enfants : l'application est un arbre. Quand une donnée change, Flutter reconstruit seulement la partie concernée."},
{term:"build()",def:"Méthode de tout widget qui retourne un widget : elle décrit l'interface, est rappelée à chaque mise à jour et doit rester rapide (ni calcul lourd ni appel réseau)."},
{term:"StatelessWidget",def:"Widget sans état : son affichage ne change pas après sa construction ; il dépend seulement des données reçues à la création (final)."},
{term:"StatefulWidget",def:"Widget avec état : son affichage peut changer. Deux classes : le widget et sa classe State, qui contient l'état et build()."},
{term:"setState()",def:"Méthode qui prévient Flutter que l'état change : Flutter rappelle build() et met l'écran à jour. Toute modification de l'état doit s'y trouver."},
{term:"Pixel logique",def:"Unité des tailles Flutter : une même valeur donne une taille visuellement proche sur tous les écrans, quelle que soit la densité."},
{term:"Axe principal",def:"Sens dans lequel Column (vertical) ou Row (horizontal) range ses enfants ; réglé par mainAxisAlignment. L'axe secondaire est perpendiculaire (crossAxisAlignment)."},
{term:"Null safety",def:"Une variable ne peut contenir null que si son type l'autorise (Type?). Les erreurs liées à null sont détectées dès la compilation."},
{term:"late",def:"Déclare une variable non nullable initialisée plus tard, mais obligatoirement avant sa première utilisation, sinon LateInitializationError."},
{term:"final / const",def:"Valeur affectée une seule fois. final : connue à l'exécution. const : connue dès la compilation ; un widget const est construit une seule fois."},
{term:"Cascade ..",def:"Enchaîne plusieurs opérations sur le même objet sans répéter son nom."},
{term:"Expanded",def:"Donne à son enfant toute la place restante dans une Row ou une Column ; flex fixe la proportion entre plusieurs Expanded."},
{term:"Lazy loading",def:"Construction à la demande : ListView.builder et GridView.builder ne construisent que les éléments visibles, puis les suivants au fil du défilement."},
{term:"ListTile",def:"Ligne de liste toute prête avec quatre zones : leading (à gauche), title, subtitle, trailing (à droite), et onTap."},
{term:"InkWell",def:"Rend son enfant cliquable avec un effet d'onde (ripple). GestureDetector détecte plus de gestes, sans effet visuel."},
{term:"SnackBar",def:"Message temporaire en bas de l'écran, affiché avec ScaffoldMessenger.of(context).showSnackBar(...)."},
{term:"Pile d'écrans",def:"Flutter range les écrans dans une pile : Navigator.push pose un écran, Navigator.pop retire celui du dessus."},
{term:"Future",def:"Valeur disponible plus tard. await (dans une fonction async) met la fonction en pause jusqu'à ce que la valeur arrive, par exemple await Navigator.push(...)."}
],
g=(t,e,s,i)=>({q:t,options:e,correct:s,explanation:i}),
O=[
{id:"c1",title:"Systèmes d'exploitation et applications mobiles",icon:"book",spreads:[
{id:"c1s1",pageTitle:"Systèmes embarqués et dispositifs mobiles",objective:"Distinguer système embarqué, dispositif mobile et système d'exploitation mobile.",
theory:["Un <mark data-term='Système embarqué'>système embarqué</mark> associe du <b>matériel</b> (puce, carte…) et du <b>logiciel</b> (programme de contrôle, en général codé « en dur »). Il est <b>autonome</b>, <b>dédié à une tâche</b> et contenu dans un système englobant : un smartphone, ou même une machine à laver.","Un <mark data-term='Dispositif mobile'>dispositif mobile</mark> est un système embarqué portable, avec souvent un écran et des accessoires d'interaction (caméra, microphone…). Classes : tablette, téléphone portable, smartphone, smartwatch, lecteur multimédia, console de jeux portable.","Un <mark data-term='SE mobile'>SE mobile</mark> est un système d'exploitation embarqué adapté aux contraintes mobiles. Son noyau garde le rôle classique : gérer les <b>processus</b> (ordonnancement, coordination), la <b>mémoire</b>, les <b>entrées/sorties</b> et les <b>fichiers</b>."],
takeaway:"Système embarqué = matériel + logiciel ; dispositif mobile = système embarqué portable ; SE mobile = l'OS qui le fait tourner.",
visual:{type:"seq",data:{title:"Du système embarqué au SE mobile",items:[{t:"Système embarqué",sub:"matériel + logiciel",d:"Autonome, dédié à une tâche, contenu dans un système englobant."},{t:"Dispositif mobile",sub:"appareil portable",d:"Tablette, téléphone, smartphone, smartwatch, lecteur multimédia, console portable."},{t:"SE mobile",sub:"OS embarqué adapté au mobile",d:"Ses caractéristiques dépendent du dispositif et des contraintes mobiles."},{t:"Le noyau gère",sub:"processus · mémoire · E/S · fichiers",d:"Le rôle principal du SE reste classique."}]}},
checkpoint:g("Lequel n'est PAS géré par le noyau d'un SE mobile selon le cours ?",["Les processus","Les fichiers","Le responsive design"],2,"Le noyau gère processus, mémoire, entrées/sorties et fichiers. Le responsive design concerne l'interface.")},
{id:"c1s2",pageTitle:"Architecture d'un SE mobile",objective:"Situer les quatre couches d'un système d'exploitation mobile.",
theory:["Le noyau et les bibliothèques forment une <b>plateforme logicielle</b> sur laquelle fonctionnent les programmes d'application.","Quatre couches, de haut en bas : <b>Applications</b> → <b>Bibliothèques du SE</b> (OS libraries) → <b>Base du SE et noyau</b> (Kernel) → <b>Matériel bas niveau et pilotes</b> du constructeur.","Chaque couche s'appuie sur celle du dessous : une application <b>ne dialogue jamais directement avec le matériel</b>. Elle passe par les bibliothèques, puis le noyau, puis les pilotes : c'est l'<b>abstraction</b>."],
takeaway:"Application → bibliothèques → noyau → pilotes : jamais d'accès direct au matériel.",
visual:{type:"demo",data:{kind:"layers",title:"Les 4 couches d'un SE mobile"}},
checkpoint:g("Une application veut utiliser la caméra. Que se passe-t-il ?",["Elle accède directement au matériel","Elle passe par les bibliothèques du SE, puis le noyau, puis les pilotes","Elle passe par le Play Store"],1,"Chaque couche s'appuie sur celle du dessous : c'est l'abstraction.")},
{id:"c1s3",pageTitle:"Familles et historique des SE mobiles",objective:"Situer les grandes familles de SE mobiles dans le temps.",
theory:["Les SE mobiles se sont succédé : <b>Symbian</b> (Nokia), <b>Palm OS</b>, <b>Windows CE</b>, <b>BlackBerry</b> (RIM), <b>Maemo</b>, puis <b>iOS</b> (2007) et <b>Android</b> (2008).","Android repose sur un <b>noyau Linux</b> et a été lancé par l'<b>OHA</b> (Open Handset Alliance : Google, HTC, Sony, Dell, Intel, Motorola, Samsung, LG…).","L'évolution des parts de marché montre la <b>réussite d'Android</b> par rapport aux autres systèmes."],
takeaway:"Après Symbian, Palm, Windows et BlackBerry, le marché s'est concentré sur iOS et surtout Android.",
visual:{type:"timeline",data:{title:"Chronologie des SE mobiles",events:[{y:"1994",t:"IBM Simon",d:"Premier smartphone : écran tactile et fonctions de PDA."},{y:"1996",t:"Symbian OS",d:"Nokia : premier mobile avec Symbian OS."},{y:"2000",t:"Ericsson R380",d:"Symbian OS reconnu comme meilleur SE mobile."},{y:"2001",t:"Palm OS",d:"Kyocera 6035 : smartphone avec Palm OS."},{y:"2002",t:"Windows CE · BlackBerry",d:"Microsoft (Windows CE) et BlackBerry de RIM (Research In Motion)."},{y:"2005",t:"Maemo OS",d:"Nokia : première tablette connectée à Internet."},{y:"2007",t:"iOS",d:"Premier iPhone d'Apple."},{y:"2008",t:"Android",d:"T-Mobile G1 : premier smartphone Android (noyau Linux, OHA)."},{y:"2009",t:"Bada OS",d:"Samsung S8500."}]}},
checkpoint:g("Sur quel noyau repose Android ?",["Darwin","Linux","Monolithique Windows"],1,"Android : noyau Linux. iOS : Darwin.")},
{id:"c1s4",pageTitle:"Comparer Android, iOS et Windows Mobile",objective:"Comparer les caractéristiques des principaux SE mobiles.",
theory:["Android : langages système C, C++, Java ; noyau <b>Linux</b> ; IDE <b>Android Studio</b> ; applications en <b>Java, Kotlin</b> ; <b>Play Store</b>.","iOS : C, C++, Objective-C ; noyau <b>Darwin</b> ; IDE <b>Xcode</b> ; applications en <b>Objective-C, Swift</b> ; <b>App Store</b>. Multitâche et widgets : oui, récemment.","Un <mark data-term='Widget (écran d&apos;accueil)'>widget d'écran d'accueil</mark> est une petite fenêtre qui résume l'information d'une application (date, heure…). Windows Mobile : Live Tiles extensibles."],
takeaway:"Android = Linux + Android Studio + Kotlin/Java ; iOS = Darwin + Xcode + Swift/Objective-C.",
visual:{type:"compare",data:{title:"Tableau 1.1 · Les principaux SE mobiles",cols:["Critère","Android","iOS","Windows Mobile"],rows:[["Langages du système","C, C++, Java","C, C++, Objective-C","C, C++","Les langages dans lesquels le système lui-même est écrit."],["Noyau","Linux","Darwin","Monolithique","Question classique : Android = Linux, iOS = Darwin."],["IDE","Android Studio","Xcode","Visual Studio","Xcode n'existe que sous macOS."],["Langages des applications","Java, Kotlin","Objective-C, Swift","C#, .NET","Les langages pour développer des apps natives."],["Boutique","Play Store","App Store","Microsoft Store","Où l'on publie et télécharge les applications."],["Multitâche","Oui","Oui (récemment)","Oui (limité)",""],["Widgets","Oui","Oui (récemment)","Live Tiles","Widget d'écran d'accueil : petite fenêtre qui résume une information."]]}},
checkpoint:g("Quel IDE sert à développer des applications iOS natives ?",["Android Studio","Xcode","Visual Studio"],1,"Xcode, disponible uniquement sous macOS.")},
{id:"c1s5",pageTitle:"Les contraintes mobiles",objective:"Identifier les contraintes propres aux dispositifs mobiles.",
theory:["Les dispositifs mobiles ont des caractéristiques matérielles et environnementales différentes d'un ordinateur de bureau : SE et applications doivent en tenir compte.","Huit contraintes : <b>écran réduit</b>, <b>mémoire limitée</b>, <b>puissance de calcul limitée</b>, <b>autonomie de la batterie</b> (GPS, caméra, réseau consomment), <b>connectivité variable</b>, <b>diversité des dispositifs</b>, <b>interaction tactile</b> (éléments assez grands), <b>présence de capteurs</b> (GPS, accéléromètre, gyroscope, boussole, caméra, microphone).","Ces contraintes ne sont pas que des limites matérielles : elles influencent l'<b>architecture</b>, l'<b>interface</b>, les <b>communications réseau</b> et les choix de développement."],
takeaway:"Écran, mémoire, CPU, batterie, réseau, diversité, tactile, capteurs : une app mobile doit tout prendre en compte.",
visual:{type:"seq",data:{title:"8 contraintes mobiles",layout:"grid",cols:2,items:[{t:"Écran réduit",d:"L'interface doit s'adapter aux différentes tailles d'écran."},{t:"Mémoire limitée",d:"Éviter de garder inutilement de grandes quantités de données en mémoire."},{t:"Puissance limitée",d:"Limiter ou optimiser les traitements coûteux."},{t:"Batterie",d:"Traitements intensifs, GPS, caméra et réseau augmentent la consommation."},{t:"Connectivité variable",d:"Fonctionner malgré les déconnexions, limiter les échanges inutiles."},{t:"Diversité des dispositifs",d:"Écrans, densité de pixels, versions du SE très variables."},{t:"Interaction tactile",d:"Éléments graphiques assez grands et accessibles aux doigts."},{t:"Capteurs",d:"GPS, accéléromètre, gyroscope, boussole, caméra, microphone : usage maîtrisé."}]}},
checkpoint:g("Une application doit fonctionner malgré les déconnexions. Quelle contrainte ?",["Connectivité variable","Interaction tactile","Mémoire limitée"],0,"La connexion peut être lente, instable ou indisponible.")},
{id:"c1s6",pageTitle:"Responsive design et application mobile",objective:"Définir le responsive design et ce qu'est une application mobile.",
theory:["Le <mark data-term='Responsive design'>responsive design</mark> permet à une interface de s'adapter automatiquement à la taille de l'écran : les éléments changent de <b>disposition</b>, de <b>taille</b> ou sont <b>regroupés derrière des boutons et des menus</b>, ce qui limite redimensionnement et défilement.","Une <b>application mobile</b> est un logiciel conçu pour être exécuté sur un appareil mobile : smartphone, tablette, éventuellement smartwatch. Exemples : WhatsApp, Instagram, Uber, Spotify, applications bancaires, e-commerce.","Elle peut exploiter les fonctionnalités du téléphone : caméra, GPS, notifications, microphone, écran tactile, stockage, Internet, Bluetooth, biométrie."],
takeaway:"Responsive = une interface qui s'adapte ; une app mobile exploite les fonctions du téléphone.",
visual:{type:"seq",data:{title:"Ce qu'une application peut utiliser",layout:"grid",cols:3,items:[{t:"Caméra",d:""},{t:"GPS",d:""},{t:"Notifications",d:""},{t:"Microphone",d:""},{t:"Écran tactile",d:""},{t:"Stockage",d:""},{t:"Internet",d:""},{t:"Bluetooth",d:""},{t:"Biométrie",d:""}]}},
checkpoint:g("Le responsive design consiste à…",["Compiler l'app en code natif","Adapter automatiquement l'interface à la taille de l'écran","Publier l'app sur plusieurs stores"],1,"Disposition, taille et regroupement des éléments s'adaptent à l'espace disponible.")},
{id:"c1s7",pageTitle:"Natif, web mobile, cross-platform",objective:"Distinguer les trois grandes familles d'applications mobiles.",
theory:["<mark data-term='Application native'>Native</mark> : codée dans le langage natif du SE ; image binaire exécutable (package) ; distribuée sur les stores ; exécutée directement par le SE, sans conteneur ; accès direct aux API. D'où un accès <b>riche, direct et rapide</b> aux périphériques : meilleur rendu audiovisuel et fonctionnel.","<mark data-term='Application web mobile'>Web mobile</mark> : site web (HTML5, CSS3, JavaScript) dans le navigateur ; <b>pas sur les stores</b> ; compatible avec tous les SE sans code spécifique ; interface adaptée par le responsive design.","<mark data-term='Cross-platform'>Cross-platform</mark> : une <b>base de code commune</b> pour plusieurs SE (Android et iOS), en restant proche de l'expérience native. Outils natifs : iOS = Swift/Objective-C + Xcode ; Android = Kotlin/Java + Android Studio."],
takeaway:"Natif : un code par OS, accès direct. Web : navigateur, pas de store. Cross-platform : un code, plusieurs OS.",
visual:{type:"sort",data:{title:"À quelle famille appartient chaque caractéristique ?",zones:["Native","Web mobile","Cross-platform"],items:[{t:"Exécutée directement par le SE",z:0,why:"Native : sans conteneur ni interface intermédiaire."},{t:"Accès direct aux API du SE",z:0,why:"Native : sans composant intermédiaire."},{t:"HTML5, CSS3, JavaScript",z:1,why:"Web mobile : langages web."},{t:"Pas publiée sur les stores",z:1,why:"Web mobile : accessible via le navigateur."},{t:"Une base de code pour Android et iOS",z:2,why:"Cross-platform : code partagé."},{t:"Flutter, React Native",z:2,why:"Ce sont des frameworks cross-platform."},{t:"Swift + Xcode",z:0,why:"Outils du développement natif iOS."},{t:"Compatible avec tous les SE sans code spécifique",z:1,why:"Web mobile."}]}},
checkpoint:g("Laquelle n'est PAS publiée sur les app stores ?",["Application native","Application web mobile","Application cross-platform"],1,"L'application web est un site accessible via le navigateur.")},
{id:"c1s8",pageTitle:"Frameworks cross-platform et paquetages",objective:"Associer frameworks, langages et paquetages générés.",
theory:["Frameworks : <b>Flutter</b> (Dart), <b>React Native</b> (JavaScript), <b>.NET MAUI</b> (C#), <b>Ionic/Capacitor</b> (JavaScript), <b>Kotlin Multiplatform</b> (Kotlin). Ils réduisent la duplication du code, le temps et les coûts, et facilitent la maintenance.","Ils génèrent un <b>package par SE</b> : <code>.apk</code> (Android), <code>.ipa</code> (iOS), <code>.cod</code> (BlackBerry), <code>.appx</code> (Windows). Natif : écrire, tester, build pour chaque plateforme ; cross-platform : écrire et tester une fois, puis plusieurs builds.","Aujourd'hui Android publie surtout au format <code>.aab</code> (le <code>.apk</code> reste pour les tests) ; BlackBerry et Windows Mobile ne sont plus des cibles courantes."],
takeaway:"Un seul code cross-platform, mais un package par système : .apk/.aab, .ipa, .cod, .appx.",
visual:{type:"match",data:{title:"Associez",pairs:[["Flutter","Dart"],["React Native","JavaScript"],[".NET MAUI","C#"],["Kotlin Multiplatform","Kotlin"],[".ipa","Package iOS"],[".aab","Publication Play Store"],[".appx","Package Windows"],[".cod","Package BlackBerry"]],explain:"Flutter = Dart ; React Native et Ionic = JavaScript ; .NET MAUI = C#. .apk/.aab Android, .ipa iOS."}},
checkpoint:g("Quel langage utilise Flutter ?",["JavaScript","Dart","C#"],1,"Flutter = Dart.")},
{id:"c1s9",pageTitle:"Performances des trois approches",objective:"Comparer performance, accès au matériel, partage de code et coût.",
theory:["Les applications <b>natives</b> ont les plus hautes performances : UI, UX, accès rapide aux périphériques (écran, GPS, caméra, accéléromètre, boussole…).","Les applications <b>web</b> sont totalement portables mais les <b>moins performantes</b>.","Les applications <b>cross-platform</b> sont plus performantes que le web et <b>proches du natif</b>. Flutter est le framework cross-platform le plus utilisé, devant React Native."],
takeaway:"Natif = performance maximale mais coût élevé ; web = portable mais lent ; cross-platform = le compromis.",
visual:{type:"compare",data:{title:"Tableau 1.4 · Comparaison qualitative",cols:["Critère","Native","Web mobile","Cross-platform"],rows:[["Performance","Excellente","Faible","Très bonne",""],["Accès au matériel","Complet","Limité","Très large (plugins)","Le cross-platform passe par des plugins."],["Code partagé entre OS","Non","Oui","Oui","Le natif demande un code par plateforme."],["Publication sur les stores","Oui","Non","Oui",""],["Coût et délai","Élevés","Faibles","Réduits","Un code par OS coûte plus cher."]]}},
checkpoint:g("Quelle approche partage le code ET publie sur les stores ?",["Native","Web mobile","Cross-platform"],2,"Native ne partage pas le code ; web ne publie pas sur les stores.")}
]},
{id:"c2",title:"Mise en place de l'environnement Flutter",icon:"layers",spreads:[
{id:"c2s1",pageTitle:"Flutter, un framework qui dessine tout",objective:"Définir Flutter et ce qui le rend particulier.",
theory:["<mark data-term='Flutter'>Flutter</mark> est un framework <b>open source</b> de <b>Google</b> : à partir d'une <b>base de code unique</b>, il crée des applications pour Android, iOS, le Web et le bureau (Windows, macOS, Linux). Le code est écrit en <b>Dart</b> et compilé en <b>code natif</b>.","La version 1.0 a été annoncée le 4 décembre 2018.","Sa particularité : il possède <b>son propre moteur de rendu</b>. Il ne s'appuie pas sur les composants graphiques du système : il <b>dessine lui-même chaque pixel</b>. D'où un <b>rendu identique</b> sur toutes les plateformes et des performances proches du natif."],
takeaway:"Flutter = un code Dart, compilé en natif, qui dessine lui-même son interface.",
visual:{type:"seq",data:{title:"Flutter en 4 idées",items:[{t:"Open source, par Google",d:"Framework cross-platform."},{t:"Une base de code unique",sub:"Android · iOS · Web · bureau",d:"Windows, macOS et Linux pour le bureau."},{t:"Écrit en Dart",sub:"compilé en code natif",d:"Pas d'interpréteur JavaScript."},{t:"Son propre moteur de rendu",sub:"dessine chaque pixel",d:"Rendu identique sur toutes les plateformes."}]}},
checkpoint:g("Pourquoi une app Flutter a-t-elle le même aspect sur Android et iOS ?",["Elle utilise les composants natifs de chaque système","Son moteur dessine lui-même chaque pixel","Elle est exécutée dans le navigateur"],1,"Flutter ne s'appuie pas sur les composants graphiques du système.")},
{id:"c2s2",pageTitle:"Le langage Dart : JIT et AOT",objective:"Connaître Dart et ses deux modes de compilation.",
theory:["<mark data-term='Dart'>Dart</mark> est un langage <b>orienté objet</b> de Google présenté en <b>2011</b>, <b>typé</b>, <b>compilé</b>, avec depuis sa version 3 une gestion stricte de la nullité (<b>null safety</b>).","Conçu au départ pour remplacer JavaScript, il est devenu populaire grâce à Flutter.","Deux modes de compilation : <b>JIT</b> (Just-In-Time) pendant le développement, qui permet le <b>hot reload</b> ; <b>AOT</b> (Ahead-Of-Time) pour la production, en code machine natif, rapide au démarrage et à l'exécution."],
takeaway:"JIT pour développer (hot reload), AOT pour livrer (code natif rapide).",
visual:{type:"compare",data:{title:"Les deux compilations de Dart",cols:["","JIT","AOT"],rows:[["Nom","Just-In-Time","Ahead-Of-Time",""],["Quand","Pendant le développement","Pour la production",""],["Comment","Compilé à la volée","Compilé à l'avance en code machine natif",""],["Apport","Permet le hot reload","Démarrage et exécution rapides","Question piège : c'est le JIT qui permet le hot reload."]]}},
checkpoint:g("Quel mode de compilation permet le hot reload ?",["AOT","JIT","Aucun"],1,"JIT : compilation à la volée pendant le développement.")},
{id:"c2s3",pageTitle:"Architecture : Flutter vs React Native",objective:"Comparer la façon dont Flutter et React Native dessinent l'interface et accèdent au natif.",
theory:["<b>React Native</b> : présentation par ses composants convertis en <b>composants natifs OEM</b> (Material, UIKit) ; logique en <b>JavaScript</b> (React) ; accès au natif via un <mark data-term='Bridge'>bridge</mark>, point de passage obligé qui peut ralentir les interfaces animées (remplacé progressivement par <b>JSI</b> depuis 2024).","<b>Flutter</b> : ses propres <b>widgets Material et Cupertino</b>, dessinés par son moteur (<b>Impeller</b>, successeur de <b>Skia</b>) ; Dart compilé en <b>code natif ARM</b>, sans interpréteur JavaScript ; accès au natif par les <mark data-term='Platform channels'>platform channels</mark>, en pratique via des plugins de <b>pub.dev</b>.","Chez React Native, les composants graphiques sont du côté de la <b>plateforme</b> ; chez Flutter, les widgets font partie de l'<b>application</b>. Flutter ne passe par la plateforme que pour les <b>services</b> (caméra, GPS, capteurs…)."],
takeaway:"React Native : composants natifs + bridge JS. Flutter : widgets propres + code ARM + platform channels.",
visual:{type:"compare",data:{title:"Tableau 2.1 · React Native vs Flutter",cols:["Critère","React Native","Flutter"],rows:[["Langage","JavaScript (React)","Dart",""],["Exécution du code","Moteur JavaScript","Code natif ARM (compilé AOT)","Flutter n'a pas d'interpréteur JavaScript."],["Interface","Composants natifs du système (OEM)","Widgets propres, dessinés par l'Engine","Différence essentielle."],["Accès au natif","Bridge JavaScript (ou JSI)","Platform channels (plugins)","Plugins publiés sur pub.dev."],["Aspect","Suit le style de chaque système","Identique sur toutes les plateformes",""]]}},
checkpoint:g("Comment Flutter accède-t-il à la caméra ?",["Par un bridge JavaScript","Par des platform channels (plugins)","Il dessine la caméra lui-même"],1,"Les platform channels relient Dart au code natif ; on utilise des plugins de pub.dev.")},
{id:"c2s4",pageTitle:"Les outils nécessaires",objective:"Lister les outils à installer pour développer avec Flutter.",
theory:["Le <b>Flutter SDK</b> (framework, SDK Dart et outil <code>flutter</code>), <b>Android Studio</b> (SDK Android, outils de compilation, émulateur), un <b>éditeur</b> (VS Code avec extensions Flutter et Dart, ou Android Studio avec le plugin Flutter), <b>Xcode</b> uniquement pour iOS, et <b>Git</b> (utilisé par Flutter pour ses mises à jour).","<b>Attention</b> : impossible de compiler une application iOS sans un <b>Mac</b> (Xcode n'existe que sous macOS). Sous Windows ou Linux, on développe et on teste sur Android ; le code Dart reste le même pour iOS.","Installation : décompresser le SDK dans un dossier <b>sans espaces ni caractères spéciaux</b> (ex. <code>C:\\dev\\flutter</code>), ajouter <code>flutter/bin</code> au <b>PATH</b>, installer le SDK Android (SDK Manager, Command-line Tools, émulateur), les extensions, puis accepter les licences avec <code>flutter doctor --android-licenses</code>."],
takeaway:"SDK Flutter + Android Studio + éditeur + Git (+ Xcode sur Mac pour iOS).",
visual:{type:"seq",data:{title:"Les 5 étapes d'installation",items:[{t:"Télécharger le Flutter SDK",sub:"flutter.dev",d:"Le décompresser dans un dossier sans espaces (C:\\dev\\flutter)."},{t:"Ajouter flutter/bin au PATH",d:"Pour utiliser la commande flutter depuis n'importe quel terminal."},{t:"Installer Android Studio",sub:"SDK Manager",d:"SDK Android, Command-line Tools et émulateur."},{t:"Extensions Flutter et Dart",d:"Dans l'éditeur choisi."},{t:"Accepter les licences",sub:"flutter doctor --android-licenses",d:"Dernière étape."}]}},
checkpoint:g("Sous Windows, peut-on compiler une application iOS ?",["Oui, avec Android Studio","Non : il faut un Mac, car Xcode n'existe que sous macOS","Oui, avec flutter build ipa"],1,"On développe et teste sur Android ; le code Dart reste valable pour iOS.")},
{id:"c2s5",pageTitle:"Vérifier l'installation : flutter doctor",objective:"Lire le résultat de flutter doctor et choisir un appareil.",
theory:["<mark data-term='flutter doctor'>flutter doctor</mark> analyse le poste : coche verte pour ce qui est correct, croix rouge pour les problèmes, avec une indication pour les corriger. Sous Windows, la ligne Xcode n'apparaît pas : c'est normal.","Appareils d'exécution : un <b>émulateur Android</b> créé dans le Device Manager (<b>AVD</b>, Android Virtual Device) ; un <b>téléphone réel</b> en USB après activation des options développeurs et du débogage USB ; <b>Chrome</b> ou le bureau pour tester vite.","<code>flutter devices</code> liste les appareils disponibles."],
takeaway:"flutter doctor = diagnostic du poste ; flutter devices = liste des appareils.",
visual:{type:"code",data:{title:"Exemple de résultat",code:`$ flutter doctor
Doctor summary (to see all details, run flutter doctor -v):
[OK] Flutter (Channel stable)
[OK] Android toolchain - develop for Android devices
[X]  Xcode - develop for iOS and macOS
[OK] Chrome - develop for the web
[OK] Android Studio
[OK] VS Code
[OK] Connected device (2 available)`,notes:{"1":"La commande lance le diagnostic.","5":"Croix rouge : Xcode manque. Sur Mac c'est à corriger ; sous Windows, cette ligne n'apparaît même pas.","9":"Deux appareils détectés : par exemple un émulateur et Chrome."}}},
checkpoint:g("Quel est le rôle de flutter doctor ?",["Créer un projet","Vérifier l'installation et indiquer ce qui manque","Mettre à jour Flutter"],1,"Il analyse le poste ; flutter upgrade met à jour Flutter.")},
{id:"c2s6",pageTitle:"Créer et lancer un projet",objective:"Créer, nommer et lancer un projet Flutter.",
theory:["<code>flutter create mon_app</code> crée le projet, <code>cd mon_app</code> entre dans le dossier, <code>flutter run</code> compile et lance sur l'appareil connecté. Depuis VS Code : « Flutter : New Project », puis F5.","Flutter génère une application de démonstration : un <b>compteur</b> qui s'incrémente à chaque appui.","Le nom d'un projet s'écrit en <b>minuscules avec des tirets bas</b> (<code>mon_app</code>) : ni espaces, ni tirets, ni majuscules."],
takeaway:"flutter create nom_en_minuscules, puis flutter run.",
visual:{type:"sort",data:{title:"Nom de projet valide ou non ?",zones:["Valide","Invalide"],items:[{t:"mon_app",z:0,why:"Minuscules et tiret bas."},{t:"minishop",z:0,why:"Minuscules."},{t:"MonApp",z:1,why:"Pas de majuscules."},{t:"mon-app",z:1,why:"Pas de tirets."},{t:"mon app",z:1,why:"Pas d'espaces."},{t:"shop_v2",z:0,why:"Minuscules, chiffre et tiret bas : valide."}]}},
checkpoint:g("Quelle commande compile et lance l'application ?",["flutter create","flutter run","flutter pub get"],1,"flutter run.")},
{id:"c2s7",pageTitle:"Hot reload et hot restart",objective:"Distinguer hot reload et hot restart.",
theory:["Pendant l'exécution, Flutter montre les modifications du code sans relancer l'application.","<mark data-term='Hot reload'>Hot reload</mark> (<b>r</b>) : injecte le code modifié dans l'application en cours, en <b>moins d'une seconde</b>, l'<b>état est conservé</b>. Usage : modifier l'interface.","<mark data-term='Hot restart'>Hot restart</mark> (<b>R</b>) : redémarre depuis <code>main()</code>, en <b>quelques secondes</b>, l'<b>état est réinitialisé</b>. Usage : modifier <code>main()</code> ou l'état initial."],
takeaway:"r garde l'état, R le remet à zéro.",
visual:{type:"demo",data:{kind:"hotreload",title:"Expérience du TP 1 : r et R"}},
checkpoint:g("Après un hot restart (R), les cœurs mis en favori…",["Restent rouges","Redeviennent gris","Disparaissent de l'écran"],1,"L'application redémarre depuis main() : isFavorite revient à false.")},
{id:"c2s8",pageTitle:"Structure d'un projet Flutter",objective:"Connaître le rôle de chaque dossier et fichier générés.",
theory:["<code>flutter create</code> génère un projet complet. Presque tout le travail se fait dans <code>lib/</code> (avec <code>main.dart</code>, point d'entrée).","Les dossiers des plateformes (<code>android/</code>, <code>ios/</code>, <code>web/</code>, <code>windows/</code>, <code>macos/</code>, <code>linux/</code>) sont générés et ne se modifient que rarement (nom de l'app, permissions, icône…).","<code>pubspec.yaml</code> : dépendances et configuration ; <code>pubspec.lock</code> : versions exactes installées ; <code>analysis_options.yaml</code> : règles d'analyse (linting) ; <code>test/</code> : tests ; <code>README.md</code> : documentation."],
takeaway:"On travaille dans lib/ ; les dossiers de plateformes sont générés.",
visual:{type:"tree",data:{title:"Arborescence d'un projet",root:{t:"mon_app/",d:"Le projet généré par flutter create.",c:[{t:"lib/",k:"g",d:"Le code Dart de l'application : l'essentiel du travail.",c:[{t:"main.dart",d:"Point d'entrée de l'application."}]},{t:"android/",d:"Configuration spécifique à Android (générée). Ex. android/app/build.gradle."},{t:"ios/",d:"Configuration iOS (générée). Ex. ios/Runner/Info.plist."},{t:"web/",d:"Fichiers pour le Web (index.html…)."},{t:"windows/ macos/ linux/",d:"Applications de bureau."},{t:"test/",d:"Fichiers de tests."},{t:"pubspec.yaml",k:"g",d:"Dépendances et configuration : modification fréquente."},{t:"pubspec.lock",d:"Versions exactes des dépendances installées."},{t:"analysis_options.yaml",d:"Règles d'analyse du code (linting) : modification rare."},{t:"README.md",d:"Documentation du projet."}]}}},
checkpoint:g("Quel fichier contient les versions exactes des dépendances installées ?",["pubspec.yaml","pubspec.lock","analysis_options.yaml"],1,"pubspec.yaml déclare, pubspec.lock fige les versions exactes.")},
{id:"c2s9",pageTitle:"Le fichier pubspec.yaml",objective:"Lire et modifier pubspec.yaml.",
theory:["<mark data-term='pubspec.yaml'>pubspec.yaml</mark> définit le nom, la version, les dépendances et les ressources (assets). Il joue le rôle de <code>package.json</code> en Node.js.","En YAML, l'<b>indentation a un sens</b> : des espaces, <b>jamais de tabulations</b> ; une erreur d'indentation fait échouer le lancement.","Ajouter un paquet : modifier le fichier à la main puis <code>flutter pub get</code>, ou <code>flutter pub add nom</code> qui fait les deux. Les paquets sont sur <b>pub.dev</b>. <code>version: 1.0.0+1</code> = version + numéro de build."],
takeaway:"dependencies pour l'app, dev_dependencies pour le développement, flutter: pour les assets et polices.",
visual:{type:"code",data:{title:"Code 2.4 · pubspec.yaml",code:`name: mon_app                 # nom de l'application
description: Une nouvelle application Flutter.
version: 1.0.0+1              # version + numéro de build

environment:
  sdk: '>=3.0.0 <4.0.0'       # versions de Dart acceptées

dependencies:                 # paquets utilisés par l'application
  flutter:
    sdk: flutter
  http: ^1.2.0                # appels réseau (API)
  provider: ^6.1.0            # gestion d'état
  shared_preferences: ^2.2.0  # stockage local

dev_dependencies:             # paquets pour le développement seulement
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0       # règles de qualité du code

flutter:
  uses-material-design: true  # active les icônes Material
  assets:
    - assets/images/
  fonts:
    - family: Roboto
      fonts:
        - asset: assets/fonts/Roboto-Regular.ttf`,notes:{"3":"1.0.0 est la version, +1 le numéro de build.","6":"Plage de versions de Dart acceptées.","8":"Les paquets dont l'application a besoin pour fonctionner.","11":"http : appels réseau vers une API.","12":"provider : gestion d'état.","13":"shared_preferences : stockage local.","15":"dev_dependencies : utiles seulement pendant le développement (tests, lints).","20":"Section flutter : ressources de l'application.","21":"Active les icônes Material.","22":"Images et fichiers utilisés.","24":"Polices personnalisées."}}},
checkpoint:g("Quelle commande ajoute un paquet ET le télécharge ?",["flutter pub get","flutter pub add nom_du_paquet","flutter upgrade"],1,"pub add modifie pubspec.yaml et télécharge ; pub get télécharge seulement.")},
{id:"c2s10",pageTitle:"Exercice : compléter pubspec.yaml",objective:"Écrire les bonnes clés de pubspec.yaml.",
theory:["Rappel : la section <code>dependencies</code> contient les paquets de l'application ; <code>dev_dependencies</code> ceux du développement.","Le SDK Flutter lui-même est déclaré avec <code>sdk: flutter</code>.","Les images sont déclarées sous <code>flutter:</code> → <code>assets:</code>."],
takeaway:"Les clés YAML sont sensibles à l'indentation et à l'orthographe.",
visual:{type:"codeFill",data:{title:"Complétez pubspec.yaml",intro:"Complétez les clés manquantes.",code:`name: minishop
version: {{1.0.0+1}}

{{dependencies}}:
  flutter:
    sdk: {{flutter}}
  http: ^1.2.0

{{dev_dependencies}}:
  flutter_lints: ^4.0.0

flutter:
  {{uses-material-design}}: true
  {{assets}}:
    - assets/images/`,hint:"Version 1.0.0 et build 1 ; paquets de l'app puis paquets de développement ; icônes Material ; images.",explain:"version: 1.0.0+1, dependencies, sdk: flutter, dev_dependencies, uses-material-design, assets."}},
checkpoint:g("Dans un fichier YAML, l'indentation se fait avec…",["Des tabulations","Des espaces","Des accolades"],1,"Jamais de tabulations.")},
{id:"c2s11",pageTitle:"Le fichier main.dart",objective:"Comprendre le point d'entrée d'une application Flutter.",
theory:["Toute application démarre par <code>main()</code> dans <code>lib/main.dart</code>.","<code>runApp()</code> attache le widget racine à l'écran ; <code>MaterialApp</code> configure l'application (titre, thème, premier écran) ; <code>home</code> est le widget affiché au démarrage.","<code>debugShowCheckedModeBanner: false</code> masque la bannière « debug » ; <code>ColorScheme.fromSeed</code> génère un thème à partir d'une couleur ; <code>useMaterial3: true</code> active Material 3."],
takeaway:"main() → runApp(MyApp) → MaterialApp → home.",
visual:{type:"code",data:{title:"Code 2.5 · main.dart",code:`import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Mon application',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
        useMaterial3: true,
      ),
      home: const HomeScreen(),
    );
  }
}`,notes:{"1":"Importe la bibliothèque Material Design de Flutter.","3":"main() : point de départ de tout programme Dart.","4":"runApp() affiche le widget donné : c'est la racine de l'arbre.","7":"MyApp est le widget racine de l'application.","10":"@override : on redéfinit build() de la classe mère.","12":"MaterialApp configure l'application.","13":"Nom dans le gestionnaire de tâches.","14":"Masque la bannière « debug ».","15":"Thème global.","17":"Style Material 3.","19":"Premier écran affiché (HomeScreen, à définir)."}}},
checkpoint:g("Quel est le rôle de runApp() ?",["Compiler l'application","Attacher le widget racine à l'écran","Afficher la bannière debug"],1,"runApp() affiche le widget donné : la racine de l'arbre.")},
{id:"c2s12",pageTitle:"Exercice : main.dart de MiniShop (TP 1)",objective:"Réécrire de mémoire le main.dart du TP 1.",
theory:["Dans le TP 1, on vide <code>lib/main.dart</code> et on écrit <code>MyApp</code>, qui affiche <code>HomeScreen</code> importé depuis <code>screens/home_screen.dart</code>.","La couleur de base du thème est <code>Colors.teal</code>.","<code>void main() => runApp(const MyApp());</code> est la version fléchée (une seule expression)."],
takeaway:"Règle du TP : une classe par fichier ; écrans dans screens/, composants dans widgets/.",
visual:{type:"codeFill",data:{title:"Complétez lib/main.dart",intro:"Le main.dart du TP 1.",code:`import 'package:flutter/material.dart';
import '{{screens/home_screen.dart}}';

void main() => {{runApp}}(const MyApp());

class MyApp extends {{StatelessWidget}} {
  const MyApp({super.key});

  @override
  Widget {{build}}(BuildContext context) {
    return {{MaterialApp}}(
      title: 'MiniShop',
      debugShowCheckedModeBanner: {{false}},
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.{{teal}}),
        useMaterial3: true,
      ),
      {{home}}: const HomeScreen(),
    );
  }
}`,hint:"Le fichier de l'écran est dans screens/ ; la méthode qui décrit l'interface ; la propriété du premier écran.",explain:"MyApp est un StatelessWidget dont build() retourne un MaterialApp ; home désigne le premier écran."}},
checkpoint:g("Pourquoi MyApp est-il un StatelessWidget ?",["Parce qu'il n'a aucun état qui change","Parce qu'il contient un compteur","Parce que main() l'exige"],0,"Il se contente de configurer l'application.")},
{id:"c2s13",pageTitle:"Organiser le dossier lib/",objective:"Faire évoluer l'organisation du code avec la taille de l'application.",
theory:["Quand l'application grandit : <code>main.dart</code> (runApp), <code>app.dart</code> (MaterialApp), <code>screens/</code> (écrans complets), <code>widgets/</code> (composants réutilisables), <code>models/</code> (classes de données), <code>services/</code> (logique métier : API, base de données), <code>utils/</code> (fonctions utilitaires et constantes).","Inutile de tout créer dès le départ : la structure <b>évolue avec la complexité</b>.","Fichiers clés : <code>lib/main.dart</code> et <code>pubspec.yaml</code> (modification fréquente), <code>android/app/build.gradle</code> et <code>ios/Runner/Info.plist</code> (occasionnelle), <code>analysis_options.yaml</code> et <code>web/index.html</code> (rare)."],
takeaway:"Petite app → 2 à 5 écrans (screens/, widgets/, models/) → organisation par fonction (features/).",
visual:{type:"seq",data:{title:"Évolution de lib/",items:[{t:"Étape 1 : petite app",sub:"main.dart · home_page.dart",d:"Tout tient dans deux fichiers."},{t:"Étape 2 : 2 à 5 écrans",sub:"screens/ · widgets/ · models/",d:"On sépare écrans, composants et données."},{t:"Étape 3 : par fonction",sub:"features/auth · features/home · features/profile",d:"+ dossiers partagés (services, thème…)."}]}},
checkpoint:g("Où ranger une classe de données comme Product ?",["screens/","widgets/","models/"],2,"models/ : classes de données.")},
{id:"c2s14",pageTitle:"Les commandes essentielles",objective:"Associer chaque commande Flutter à son rôle.",
theory:["<code>flutter doctor</code>, <code>flutter devices</code>, <code>flutter create</code>, <code>flutter run</code> : installation, appareils, projet, lancement.","<code>flutter pub get</code> télécharge les dépendances ; <code>flutter pub add</code> ajoute un paquet.","<code>flutter build apk</code> génère le .apk ; <code>flutter build appbundle</code> le .aab pour le Play Store ; <code>flutter clean</code> supprime les fichiers de compilation ; <code>flutter upgrade</code> met Flutter à jour."],
takeaway:"build apk = tests ; build appbundle = publication Play Store.",
visual:{type:"match",data:{title:"Tableau 2.6 · Commande → rôle",pairs:[["flutter doctor","Vérifie l'installation"],["flutter devices","Liste les appareils disponibles"],["flutter create nom_app","Crée un nouveau projet"],["flutter run","Compile et lance l'application"],["flutter pub get","Télécharge les dépendances"],["flutter build appbundle","Génère le .aab pour le Play Store"],["flutter clean","Supprime les fichiers de compilation"],["flutter upgrade","Met à jour Flutter"]],explain:"À connaître par cœur pour le QCM."}},
checkpoint:g("Quelle commande génère le fichier pour publier sur le Play Store ?",["flutter build apk","flutter build appbundle","flutter clean"],1,"Le .aab est le format de publication Android.")}
]},
{id:"c3",title:"Les widgets Flutter",icon:"layers",spreads:[
{id:"c3s1",pageTitle:"Le minimum de Dart pour lire du Flutter",objective:"Reconnaître les éléments de Dart utilisés dans les widgets.",
theory:["Pour lire le code des widgets, il suffit de quelques éléments de Dart, détaillés au chapitre 4.","<code>class A extends B</code> : héritage ; <code>@override</code> : redéfinit une méthode de la classe mère ; <code>final</code> : attribut qui ne change plus ; <code>const MyApp({super.key})</code> : constructeur constant.","<code>{required this.name}</code> : paramètre nommé obligatoire copié dans l'attribut ; <code>'Bonjour $name !'</code> : interpolation ; <code>cond ? a : b</code> : ternaire ; <code>[w1, w2]</code> : liste ; <code>() {…}</code> : fonction anonyme ; <code>=></code> : fonction en une ligne."],
takeaway:"extends, @override, final, const, required this., $, ?:, [ ], () {}, => : de quoi lire tous les widgets.",
visual:{type:"match",data:{title:"Tableau 3.1 · Syntaxe → signification",pairs:[["class A extends B","A hérite de B"],["@override","Redéfinit une méthode de la classe mère"],["final String name;","Attribut qui ne change plus une fois défini"],["{required this.name}","Paramètre nommé obligatoire copié dans l'attribut"],["'Bonjour $name !'","Interpolation"],["cond ? a : b","Opérateur ternaire"],["() { ... }","Fonction anonyme"],["void main() => runApp(...);","Fonction en une ligne avec =>"]]}},
checkpoint:g("Que signifie @override ?",["La classe est privée","La méthode qui suit redéfinit une méthode de la classe mère","Le widget est constant"],1,"Comme en Java.")},
{id:"c3s2",pageTitle:"Tout est widget",objective:"Comprendre le concept central de Flutter.",
theory:["Un <mark data-term='Widget Flutter'>widget Flutter</mark> décrit une partie de l'interface : chaque élément visible (texte, bouton, page) est un widget, et <b>l'application elle-même</b> est un widget.","Comme des <b>briques de Lego</b> : chaque widget fait une seule chose et on les assemble. Même l'espacement (<code>Padding</code>), l'alignement (<code>Center</code>, <code>Align</code>) ou les gestes (<code>GestureDetector</code>) sont des widgets ; ils jouent le rôle des balises HTML.","Ne pas confondre avec le <b>widget d'écran d'accueil</b> du chapitre 1, petite fenêtre du système."],
takeaway:"Texte, bouton, espacement, alignement, page, application : tout est widget.",
visual:{type:"compare",data:{title:"Tableau 3.2 · Widgets courants",cols:["Élément","Widget","Rôle"],rows:[["Texte","Text","Affiche un texte",""],["Bouton","ElevatedButton","Bouton cliquable",""],["Image","Image","Affiche une image",""],["Zone de saisie","TextField","Permet à l'utilisateur d'écrire",""],["Disposition","Column, Row","Range ses enfants verticalement / horizontalement",""],["Espacement","SizedBox, Padding","Espace autour ou entre les widgets",""],["Structure d'écran","Scaffold","Fournit le squelette d'une page",""]]}},
checkpoint:g("En Flutter, l'espacement autour d'un élément est…",["Une propriété CSS","Un widget (Padding)","Impossible"],1,"Même l'espacement est un widget.")},
{id:"c3s3",pageTitle:"Les propriétés d'un widget",objective:"Configurer un widget par les paramètres de son constructeur.",
theory:["Un widget se configure par les <b>paramètres de son constructeur</b> : certains sont obligatoires (le texte d'un <code>Text</code>), la plupart optionnels avec une valeur par défaut.","<code>Container</code> : boîte avec <code>width</code>, <code>height</code>, <code>padding</code> (<code>EdgeInsets.all(16)</code>), <code>decoration</code> (<code>BoxDecoration</code> : couleur, <code>borderRadius</code>, <code>boxShadow</code>) et un <code>child</code>.","Les tailles sont en <mark data-term='Pixel logique'>pixels logiques</mark> : une valeur donne une taille visuellement proche sur tous les écrans, quelle que soit leur densité."],
takeaway:"Paramètres positionnels obligatoires + paramètres nommés optionnels.",
visual:{type:"code",data:{title:"Code 3.1 · Text et Container",code:`Text(
  'Hello World',
  style: TextStyle(
    fontSize: 24,
    fontWeight: FontWeight.bold,
    color: Colors.blue,
  ),
  textAlign: TextAlign.center,
)

Container(
  width: 200,
  height: 100,
  padding: const EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(12),
    boxShadow: const [BoxShadow(blurRadius: 5, color: Colors.black12)],
  ),
  child: const Text('Dans un Container'),
)`,notes:{"2":"Obligatoire : le texte (paramètre positionnel).","3":"Optionnel : le style (paramètre nommé).","8":"Optionnel : l'alignement.","12":"Largeur en pixels logiques.","14":"Marge intérieure.","15":"La décoration : couleur, coins arrondis, ombre.","17":"Coins arrondis de rayon 12.","20":"child : le widget contenu dans le Container."}}},
checkpoint:g("Dans Text('Hello', style: ...), 'Hello' est…",["Un paramètre nommé","Un paramètre positionnel obligatoire","Un attribut privé"],1,"style est nommé ; le texte est positionnel.")},
{id:"c3s4",pageTitle:"L'arbre de widgets",objective:"Dessiner l'arbre de widgets d'une application.",
theory:["Chaque widget peut contenir des enfants (<b>children</b>) : une application est un <mark data-term='Arbre de widgets'>arbre de widgets</mark> (Widget Tree).","Dans « First App » : <code>MaterialApp</code> configure l'application, <code>Scaffold</code> fournit la structure de la page, <code>AppBar</code> la barre de titre orange, <code>Center</code> centre son enfant, <code>Text</code> affiche « Hello ».","Flutter lit l'arbre et dessine l'interface. Quand une donnée change, il <b>reconstruit uniquement la partie concernée</b>. Bonne habitude : <b>dessiner l'arbre avant d'écrire le code</b>, puis coder de haut en bas."],
takeaway:"Dessinez l'arbre, puis codez de haut en bas.",
visual:{type:"tree",data:{title:"Arbre de « First App »",reveal:true,root:{t:"MyApp",d:"Le widget racine (StatelessWidget) passé à runApp().",c:[{t:"MaterialApp",d:"Configure l'application (thème, titre, premier écran).",c:[{t:"Scaffold",d:"Structure de la page : barre de titre, corps, bouton flottant…",c:[{t:"AppBar",d:"appBar : la barre de titre (backgroundColor: Colors.orange).",c:[{t:"Text('First App')",d:"title de l'AppBar."}]},{t:"Center",d:"body : centre son enfant.",c:[{t:"Text('Hello')",d:"style: TextStyle(fontSize: 30), textAlign: TextAlign.center."}]}]}]}]}}},
checkpoint:g("Quel widget fournit la barre de titre, le corps et le bouton flottant d'une page ?",["MaterialApp","Scaffold","Center"],1,"Scaffold = squelette de la page.")},
{id:"c3s5",pageTitle:"Exercice : un arbre Row / Column",objective:"Lire un arbre de widgets imbriqués.",
theory:["Exemple de la documentation : trois icônes avec leurs libellés. <code>debugPaintSizeEnabled = true</code> dessine un cadre autour de chaque widget pour voir la disposition.","Un <code>Container</code> contient une <code>Row</code> de trois <code>Column</code> ; chaque Column contient une <code>Icon</code> et un <code>Container</code> qui entoure un <code>Text</code>.","Row = côte à côte ; Column = empilé."],
takeaway:"Row → 3 × Column → (Icon + Container → Text).",
visual:{type:"tree",data:{title:"Trois icônes avec libellés",reveal:true,root:{t:"Container",c:[{t:"Row",d:"Place les trois colonnes côte à côte.",c:[{t:"Column",c:[{t:"Icon"},{t:"Container",c:[{t:"Text"}]}]},{t:"Column",c:[{t:"Icon"},{t:"Container",c:[{t:"Text"}]}]},{t:"Column",c:[{t:"Icon"},{t:"Container",c:[{t:"Text"}]}]}]}]}}},
checkpoint:g("Combien de widgets Text contient cet arbre ?",["1","3","6"],1,"Un Text par colonne.")},
{id:"c3s6",pageTitle:"La méthode build()",objective:"Connaître les règles de la méthode build().",
theory:["Tout widget possède une méthode <mark data-term='build()'>build()</mark> qui <b>retourne un autre widget</b>.","Elle <b>décrit</b> à quoi ressemble l'interface et elle est <b>appelée par Flutter chaque fois</b> que l'interface doit être mise à jour.","Elle doit <b>rester rapide</b> : on n'y place <b>ni calcul lourd, ni appel réseau</b>."],
takeaway:"build() décrit, est rappelée souvent, doit être rapide.",
visual:{type:"code",data:{title:"Code 3.3 · Forme générale",code:`@override
Widget build(BuildContext context) {
  return const Text('Je suis un widget !');
}`,notes:{"1":"On redéfinit la méthode build() de la classe mère.","2":"Elle reçoit un BuildContext et retourne un Widget.","3":"Elle doit retourner un widget."}}},
checkpoint:g("Où NE faut-il PAS placer un appel réseau ?",["Dans build()","Dans une fonction async","Dans un service"],0,"build() est rappelée souvent et doit rester rapide.")},
{id:"c3s7",pageTitle:"StatelessWidget : un widget qui ne change pas",objective:"Écrire un StatelessWidget.",
theory:["Un <mark data-term='StatelessWidget'>StatelessWidget</mark> a un affichage qui <b>ne change pas</b> après sa construction : il dépend uniquement des données reçues à la création.","Exemples : un titre, une étiquette, une carte au contenu fixe.","Les données sont des attributs <code>final</code>, reçus par le constructeur avec <code>required this.</code>."],
takeaway:"Données final reçues à la création + build() : c'est tout.",
visual:{type:"code",data:{title:"Code 3.4 · GreetingCard",code:`class GreetingCard extends StatelessWidget {
  final String name;

  const GreetingCard({super.key, required this.name});

  @override
  Widget build(BuildContext context) {
    return Text('Bonjour, $name !');
  }
}

// Utilisation :
// const GreetingCard(name: 'Adam')`,notes:{"1":"Hérite de StatelessWidget.","2":"Donnée reçue à la création : elle ne change pas (final).","4":"Constructeur constant, paramètre nommé obligatoire copié dans name.","8":"build() décrit l'interface ; $name est interpolé.","13":"On crée le widget en passant le nom."}}},
checkpoint:g("Pourquoi l'attribut name est-il final ?",["Pour pouvoir le modifier","Parce que la donnée reçue à la création ne change pas","Parce que Dart l'impose pour les String"],1,"Un StatelessWidget dépend de données fixes.")},
{id:"c3s8",pageTitle:"StatefulWidget et setState()",objective:"Comprendre le cycle de mise à jour d'un widget avec état.",
theory:["Un <mark data-term='StatefulWidget'>StatefulWidget</mark> a un affichage qui peut changer (action de l'utilisateur, nouvelles données). Les données qui changent forment son <b>état</b> (state). Exemples : bouton « J'aime », compteur, formulaire, animation.","Il s'écrit avec <b>deux classes</b> : le widget (avec <code>createState()</code>) et une classe <code>State</code> qui contient l'état et <code>build()</code>.","<mark data-term='setState()'>setState()</mark> prévient Flutter : appui → setState() modifie l'état → Flutter rappelle build() → l'écran affiche le nouvel état. <b>Attention</b> : sans setState(), la variable change mais l'écran n'est pas mis à jour."],
takeaway:"Toujours modifier l'état à l'intérieur de setState().",
visual:{type:"demo",data:{kind:"setstate",title:"Avec ou sans setState()"}},
checkpoint:g("On écrit isLiked = !isLiked; sans setState(). Que se passe-t-il ?",["L'écran se met à jour","La variable change mais l'écran n'est pas mis à jour","L'application plante"],1,"Flutter n'est pas prévenu.")},
{id:"c3s9",pageTitle:"Exercice : le bouton « J'aime »",objective:"Écrire un StatefulWidget complet.",
theory:["La classe d'état s'appelle <code>_LikeButtonState</code> : le <b>_</b> la rend privée (utilisée seulement par son widget, dans le même fichier).","<code>createState()</code> crée l'objet State ; l'état est ici le booléen <code>isLiked</code>.","L'icône et la couleur changent avec un ternaire."],
takeaway:"Widget + State + setState() + ternaire.",
visual:{type:"codeFill",data:{title:"Complétez LikeButton (code 3.5)",code:`class LikeButton extends {{StatefulWidget}} {
  const LikeButton({super.key});

  @override
  State<LikeButton> {{createState}}() => _LikeButtonState();
}

class _LikeButtonState extends {{State<LikeButton>}} {
  bool isLiked = {{false}};

  @override
  Widget build(BuildContext context) {
    return IconButton(
      icon: Icon(
        isLiked {{?}} Icons.favorite : Icons.favorite_border,
        color: isLiked ? Colors.red : Colors.grey,
      ),
      onPressed: () {
        {{setState}}(() {
          isLiked = {{!isLiked}};
        });
      },
    );
  }
}`,hint:"La classe d'état hérite de State<…> ; la méthode qui crée l'état ; on inverse la valeur dans setState.",explain:"StatefulWidget + createState() ; _LikeButtonState extends State<LikeButton> ; setState(() { isLiked = !isLiked; })."}},
checkpoint:g("Combien de classes faut-il pour un StatefulWidget ?",["Une","Deux","Trois"],1,"Le widget et sa classe State.")},
{id:"c3s10",pageTitle:"Stateless ou Stateful ?",objective:"Choisir le bon type de widget.",
theory:["<b>Stateless</b> : affichage fixe après la construction ; données reçues à la création (final) ; une classe ; pas de mise à jour. Ex. titre, icône, carte fixe.","<b>Stateful</b> : affichage qui change ; données reçues + état interne ; deux classes ; mise à jour par <code>setState()</code>. Ex. compteur, case à cocher, formulaire.","Dans le TP 1, <code>ProductCard</code> est Stateless (données fixes fournies par le parent) et <code>FavoriteButton</code> est Stateful (le cœur change)."],
takeaway:"Si quelque chose change à l'écran sans que le parent le reconstruise : Stateful.",
visual:{type:"sort",data:{title:"Classez chaque widget",zones:["StatelessWidget","StatefulWidget"],items:[{t:"Titre d'une page",z:0,why:"Affichage fixe."},{t:"Compteur",z:1,why:"La valeur change."},{t:"Case à cocher",z:1,why:"Son état coché change."},{t:"Carte produit (ProductCard)",z:0,why:"Données final fournies par le parent."},{t:"Bouton favori (FavoriteButton)",z:1,why:"isFavorite change avec setState()."},{t:"Icône décorative",z:0,why:"Ne change pas."},{t:"Formulaire",z:1,why:"Les saisies changent."},{t:"StatTile (statistique)",z:0,why:"Reçoit label et value."}]}},
checkpoint:g("Pourquoi ProductCard est-il un StatelessWidget dans le TP 1 ?",["Il a un compteur interne","Il affiche des données fixes (final) fournies par son parent","Il utilise setState()"],1,"Si les données changent, c'est le parent qui reconstruit la carte.")},
{id:"c3s11",pageTitle:"Première interface : la structure de base",objective:"Écrire la structure MaterialApp / Scaffold / AppBar / body.",
theory:["Toute application commence pareil : <code>MaterialApp</code> enveloppe l'application ; <code>Scaffold</code> fournit la mise en page avec une barre de titre (<code>appBar</code>) et un corps (<code>body</code>).","Analogies : MaterialApp = le conteneur de l'application ; Scaffold = le squelette de la page ; AppBar = l'en-tête ; Center = un cadre de centrage ; Text = une étiquette.","<code>void main() => runApp(const MyApp());</code>"],
takeaway:"MaterialApp → home: Scaffold → appBar: AppBar + body: Center → Text.",
visual:{type:"codeFill",data:{title:"Complétez (code 3.6)",code:`import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      {{home}}: {{Scaffold}}(
        {{appBar}}: AppBar(
          title: const Text('Ma première application'),
        ),
        {{body}}: const {{Center}}(
          {{child}}: Text('Hello World !'),
        ),
      ),
    );
  }
}`,hint:"La page s'appelle Scaffold ; ses deux zones : appBar et body ; un widget à un seul enfant utilise child.",explain:"home: Scaffold(appBar: AppBar(...), body: Center(child: Text(...)))."}},
checkpoint:g("Quelle propriété de Scaffold contient le contenu principal ?",["appBar","body","home"],1,"home appartient à MaterialApp.")},
{id:"c3s12",pageTitle:"Mettre en forme le texte : TextStyle",objective:"Utiliser les propriétés de TextStyle.",
theory:["<code>TextStyle</code> personnalise l'apparence : <code>fontSize</code> (taille), <code>fontWeight</code> (graisse : <code>FontWeight.bold</code>, <code>FontWeight.w300</code>), <code>fontStyle</code> (<code>FontStyle.italic</code>), <code>color</code>.","<code>letterSpacing</code> et <code>wordSpacing</code> : espacement entre lettres et entre mots.","<code>decoration</code> : soulignement ou barré (<code>TextDecoration.underline</code>)."],
takeaway:"Text('…', style: TextStyle(fontSize, fontWeight, color, letterSpacing…)).",
visual:{type:"demo",data:{kind:"textstyle",title:"Atelier TextStyle"}},
checkpoint:g("Quelle propriété met un texte en italique ?",["fontWeight: FontWeight.italic","fontStyle: FontStyle.italic","decoration: TextDecoration.italic"],1,"fontWeight règle la graisse ; fontStyle l'italique.")},
{id:"c3s13",pageTitle:"Disposer les widgets : Column, Row, SizedBox",objective:"Maîtriser l'axe principal et l'axe secondaire.",
theory:["<code>Column</code> empile ses enfants <b>verticalement</b> ; <code>Row</code> les place <b>horizontalement</b>. Les deux reçoivent une liste <code>children</code>. <code>SizedBox(height: 10)</code> ajoute un espace fixe.","<mark data-term='Axe principal'>Axe principal</mark> : le sens de rangement (vertical pour Column, horizontal pour Row), réglé par <code>mainAxisAlignment</code>. Axe secondaire : perpendiculaire, réglé par <code>crossAxisAlignment</code>.","Valeurs de <code>MainAxisAlignment</code> : start, center, end, spaceBetween, spaceAround, spaceEvenly."],
takeaway:"mainAxisAlignment = sens des enfants ; crossAxisAlignment = perpendiculaire.",
visual:{type:"demo",data:{kind:"axis",title:"Atelier Row / Column"}},
checkpoint:g("Dans une Column, mainAxisAlignment agit…",["Horizontalement","Verticalement","Sur la couleur"],1,"L'axe principal de Column est vertical.")},
{id:"c3s14",pageTitle:"Application : la carte de profil",objective:"Assembler un écran complet à partir de petits widgets.",
theory:["On découpe l'écran en trois widgets : <code>MyApp</code>, la carte <code>ProfileCard</code> et une statistique réutilisable <code>StatTile</code> (utilisée trois fois avec des paramètres différents).","<code>Container</code> : <code>padding</code> (marge intérieure), <code>margin</code> (extérieure), <code>BoxDecoration</code> (couleur, coins arrondis, ombre) ; <code>EdgeInsets</code> : all, symmetric, only ; <code>CircleAvatar</code> : image ou initiales dans un cercle.","<code>mainAxisSize: MainAxisSize.min</code> : la Column s'adapte à son contenu ; <code>foregroundColor</code> de l'AppBar : couleur du titre."],
takeaway:"Donner un nom aux petits widgets réutilisables plutôt que de recopier du code.",
visual:{type:"code",data:{title:"Code 3.10 · ProfileCard (extrait)",code:`return Container(
  padding: const EdgeInsets.all(24),
  margin: const EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(16),
    boxShadow: [BoxShadow(color: Colors.black.withValues(alpha: 0.1), blurRadius: 10, offset: const Offset(0, 4))],
  ),
  child: Column(
    mainAxisSize: MainAxisSize.min,
    children: [
      const CircleAvatar(radius: 50, backgroundColor: Colors.blue, child: Text('JD')),
      const SizedBox(height: 16),
      const Text('Jean Dupont', style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
      Text('Développeur Flutter', style: TextStyle(fontSize: 16, color: Colors.grey[600])),
      const Row(
        mainAxisAlignment: MainAxisAlignment.spaceEvenly,
        children: [
          StatTile(label: 'Posts', value: '42'),
          StatTile(label: 'Abonnés', value: '1,2 k'),
          StatTile(label: 'Abonnements', value: '180'),
        ],
      ),
    ],
  ),
);`,notes:{"2":"Marge intérieure.","3":"Marge extérieure.","7":"Ombre légère.","10":"La Column s'adapte au contenu.","12":"Avatar rond avec des initiales.","16":"Les trois statistiques côte à côte, espacées régulièrement.","18":"StatTile réutilisé trois fois."}}},
checkpoint:g("Quelle est la différence entre padding et margin ?",["Aucune","padding = marge intérieure, margin = marge extérieure","padding = couleur, margin = taille"],1,"Tableau 3.6.")},
{id:"c3s15",pageTitle:"Exercice : le widget StatTile",objective:"Écrire un widget réutilisable avec paramètres.",
theory:["<code>StatTile</code> reçoit deux données : <code>label</code> et <code>value</code>.","Il retourne une <code>Column</code> : la valeur en gras (taille 18), puis le libellé en gris (taille 12).","Il est Stateless : ses données sont fixes."],
takeaway:"Attributs final + constructeur avec required this. + build().",
visual:{type:"codeFill",data:{title:"Complétez StatTile (code 3.11)",code:`class StatTile extends StatelessWidget {
  {{final}} String label;
  final String value;

  const StatTile({super.key, {{required this.label}}, required this.value});

  @override
  Widget build(BuildContext context) {
    return {{Column}}(
      {{children}}: [
        Text(value, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.{{bold}})),
        Text({{label}}, style: const TextStyle(fontSize: 12, color: Colors.grey)),
      ],
    );
  }
}`,hint:"Les attributs ne changent pas ; le paramètre est nommé et obligatoire ; on empile verticalement.",explain:"final + required this.label ; Column(children: [...]) ; FontWeight.bold."}},
checkpoint:g("Pourquoi créer StatTile plutôt que recopier trois Column ?",["Pour réutiliser un composant nommé, avec des paramètres différents","Parce que Column est interdite","Pour utiliser setState"],0,"Bonne habitude : nommer les petits widgets réutilisables.")}
]},
{id:"c4",title:"Les fondamentaux de Dart",icon:"book",spreads:[
{id:"c4s1",pageTitle:"Premier programme Dart",objective:"Situer Dart par rapport à Java, C# et JavaScript.",
theory:["Dart est le langage de Flutter : moderne, <b>typé</b>, <b>orienté objet</b>, avec une syntaxe proche de Java, C# ou JavaScript.","Comme en C ou en Java, un programme commence par <code>main()</code>. Contrairement à Java, <b>une fonction n'a pas besoin d'être dans une classe</b>.","Pour tester sans créer de projet : <b>DartPad</b> (dartpad.dev), un éditeur en ligne qui exécute du Dart dans le navigateur."],
takeaway:"main() est le point d'entrée ; print() affiche une ligne dans la console.",
visual:{type:"code",data:{title:"Code 4.1",code:`void main() {
  print('Bonjour Dart !');
}`,notes:{"1":"Point d'entrée, hors de toute classe.","2":"Affiche une ligne dans la console."}}},
checkpoint:g("En Dart, une fonction doit-elle être dans une classe ?",["Oui, comme en Java","Non","Seulement main()"],1,"Les fonctions peuvent être déclarées au niveau du fichier.")},
{id:"c4s2",pageTitle:"Variables et types de données",objective:"Déclarer des variables avec var ou un type explicite.",
theory:["<code>var</code> : le type est <b>déduit</b> de la valeur initiale (inférence). Une fois déduit, il <b>ne peut plus changer</b> : après <code>var nom = 'Amira';</code>, <code>nom = 42;</code> est une erreur de compilation.","Types de base : <code>int</code> (entier), <code>double</code> (décimal), <code>num</code> (entier ou décimal), <code>String</code>, <code>bool</code>, <code>dynamic</code> (n'importe quel type, sans vérification).","Bonne pratique : <code>var</code> pour les variables locales évidentes, un <b>type explicite</b> pour les attributs et paramètres ; <b>éviter dynamic</b>, qui désactive les vérifications."],
takeaway:"var déduit le type une fois pour toutes ; dynamic désactive les vérifications.",
visual:{type:"match",data:{title:"Quel type déduit var ?",pairs:[["var nom = 'Amira';","String"],["var age = 21;","int"],["var taille = 1.65;","double"],["var estEtudiant = true;","bool"],["dynamic v = 1;","N'importe quel type, sans vérification"],["num x = 5;","Entier ou décimal"]]}},
checkpoint:g("var x = 'Amira'; puis x = 42; Que se passe-t-il ?",["x vaut 42","Erreur de compilation","x vaut '42'"],1,"Le type déduit (String) ne peut plus changer.")},
{id:"c4s3",pageTitle:"Interpolation de chaînes",objective:"Insérer des valeurs dans une chaîne sans concaténation.",
theory:["<code>$variable</code> insère une variable simple.","<code>\${expression}</code> insère une expression : calcul, appel de méthode.","Exemple : <code>'Âge l\\'an prochain : \${age + 1}'</code>."],
takeaway:"$nom pour une variable, ${…} pour une expression.",
visual:{type:"predict",data:{code:`var nom = 'Amira';
var age = 21;
print('$nom a \${age + 1} ans');
print('\${nom.toUpperCase()}');`,q:"Que s'affiche-t-il ?",options:["Amira a 22 ans\nAMIRA","Amira a age + 1 ans\nAMIRA","$nom a 22 ans\namira"],correct:0,explain:"$nom → Amira ; ${age + 1} → 22 ; ${nom.toUpperCase()} → AMIRA."}},
checkpoint:g("Pour insérer age + 1 dans une chaîne, on écrit…",["'$age + 1'","'${age + 1}'","'+age+1'"],1,"Une expression demande les accolades.")},
{id:"c4s4",pageTitle:"final et const",objective:"Distinguer final et const.",
theory:["Les deux déclarent une valeur affectée <b>une seule fois</b>. La différence : le <b>moment</b> où la valeur est connue.","<code>final</code> : peut être calculée <b>à l'exécution</b> (<code>final maintenant = DateTime.now();</code> est OK). <code>const</code> : connue <b>dès la compilation</b> (<code>const date = DateTime.now();</code> est une ERREUR).","Dans Flutter : <code>final</code> pour les attributs des widgets ; <code>const</code> pour les widgets fixes (<code>const Text('Bonjour')</code>), construits une seule fois puis réutilisés : l'éditeur conseille d'ajouter const partout où c'est possible."],
takeaway:"final = connu à l'exécution ; const = connu à la compilation.",
visual:{type:"sort",data:{title:"final, const, ou les deux ?",zones:["final seulement","const possible"],items:[{t:"DateTime.now()",z:0,why:"Connue seulement à l'exécution."},{t:"3.14159",z:1,why:"Littéral connu à la compilation."},{t:"0.19 (TVA)",z:1,why:"Connue à la compilation."},{t:"Text('Bonjour')",z:1,why:"Widget fixe : const."},{t:"Attribut name d'un widget",z:0,why:"Les attributs des widgets sont final."},{t:"Valeur lue au clavier",z:0,why:"Connue à l'exécution."}]}},
checkpoint:g("const date = DateTime.now(); est…",["Correct","Une erreur : la valeur n'est pas connue à la compilation","Un avertissement seulement"],1,"Il faut final.")},
{id:"c4s5",pageTitle:"La null safety",objective:"Comprendre les types nullables.",
theory:["La <mark data-term='Null safety'>null safety</mark> garantit qu'une variable ne contient <code>null</code> que si son type l'autorise : les erreurs liées à null sont détectées <b>dès la compilation</b>.","Les variables sont <b>non nullables par défaut</b> : <code>String ville = null;</code> est une erreur de compilation.","Pour autoriser null, on ajoute <code>?</code> : <code>String? surnom;</code> vaut null par défaut ; <code>int? score = null;</code> est OK."],
takeaway:"Type = jamais null ; Type? = peut être null.",
visual:{type:"sort",data:{title:"Compile ou ne compile pas ?",zones:["Compile","Erreur de compilation"],items:[{t:"String? surnom;",z:0,why:"Nullable : vaut null par défaut."},{t:"String ville = null;",z:1,why:"String n'accepte pas null."},{t:"int? score = null;",z:0,why:"Nullable."},{t:"int age = 21;",z:0,why:"Valeur fournie."},{t:"double? rating;",z:0,why:"C'est le rating du TP 2."},{t:"bool actif = null;",z:1,why:"bool est non nullable."}]}},
checkpoint:g("Pourquoi rating est-il double? dans la classe Product du TP 2 ?",["Pour gagner de la mémoire","Parce qu'un produit peut ne pas encore être noté : null veut dire « pas de note »","Parce que double est interdit"],1,"Mettre 0 serait trompeur : 0 voudrait dire très mal noté.")},
{id:"c4s6",pageTitle:"Les opérateurs de la null safety",objective:"Utiliser ?., ??, ??= et !",
theory:["<code>?.</code> accès sécurisé : renvoie null au lieu de planter. <code>??</code> valeur de remplacement si null. <code>??=</code> affecte seulement si la variable est null.","<code>!</code> affirme que la valeur n'est pas null : <b>plante à l'exécution</b> si elle l'est. Il désactive la protection : on préfère <code>??</code>, <code>?.</code> ou un test <code>if (x != null)</code>.","Quand l'utiliser : Type? si la valeur peut être absente ; ?. pour lire une propriété d'un objet qui peut être null ; ?? pour une valeur de secours ; ??= pour initialiser si null ; ! seulement si l'on est certain."],
takeaway:"?. ne plante pas, ?? remplace, ??= initialise, ! peut planter.",
visual:{type:"demo",data:{kind:"nulllab",title:"Laboratoire de la null safety"}},
checkpoint:g("Que vaut cheap?.title ?? 'aucun produit' si cheap est null ?",["Une erreur","'aucun produit'","null"],1,"?. donne null, puis ?? fournit la valeur de secours.")},
{id:"c4s7",pageTitle:"Le mot-clé late",objective:"Déclarer une variable non nullable initialisée plus tard.",
theory:["<mark data-term='late'>late</mark> déclare une variable <b>non nullable</b> sans l'initialiser immédiatement : elle sera initialisée <b>plus tard</b>, mais <b>obligatoirement avant sa première utilisation</b>.","Dans l'exemple, <code>identifiant</code> est déclarée sans valeur, la méthode <code>initialiser()</code> lui donne une valeur, puis on peut l'utiliser.","Si on l'utilise avant initialisation : erreur <b>à l'exécution</b>, <code>LateInitializationError</code>."],
takeaway:"late = « promis, je l'initialise avant de m'en servir ».",
visual:{type:"code",data:{title:"Code 4.7",code:`class Profil {
  late String identifiant;

  void initialiser(String id) {
    identifiant = id;
  }
}

void main() {
  Profil profil = Profil();
  profil.initialiser('USER123');
  print(profil.identifiant); // USER123
}`,notes:{"2":"Non nullable, mais pas encore de valeur : late.","5":"La valeur est donnée ici.","11":"Initialisation avant l'utilisation.","12":"Sans la ligne 11 : LateInitializationError à l'exécution."}}},
checkpoint:g("Quelle erreur si une variable late est lue avant d'être initialisée ?",["Erreur de compilation","LateInitializationError à l'exécution","Elle vaut null"],1,"L'erreur arrive à l'exécution.")},
{id:"c4s8",pageTitle:"Les opérateurs",objective:"Utiliser les opérateurs propres à Dart.",
theory:["Arithmétiques <code>+ - * / %</code> ; comparaison ; logiques <code>&&</code>, <code>||</code>, <code>!</code> ; affectation <code>+= -= *= ~/=</code> ; types <code>is</code>, <code>is!</code>, <code>as</code>.","<b>Attention</b> : <code>/</code> renvoie <b>toujours un double</b>, même entre deux entiers : <code>10 / 2</code> vaut <code>5.0</code>.","Pour un entier : la division entière <code>~/</code>. Avec a = 10 et b = 3 : <code>a / b</code> vaut 3.33, <code>a ~/ b</code> vaut 3, <code>a % b</code> vaut 1."],
takeaway:"/ donne un double, ~/ un entier, % le reste.",
visual:{type:"predict",data:{code:`int a = 10, b = 3;
print(a ~/ b);
print(a % b);
print(10 / 2);`,q:"Que s'affiche-t-il (dans l'ordre) ?",options:["3\n1\n5.0","3.33\n1\n5","3\n3\n5.0"],correct:0,explain:"~/ : division entière = 3 ; % : reste = 1 ; / renvoie toujours un double : 5.0."}},
checkpoint:g("Que vaut 10 / 2 en Dart ?",["5","5.0","Erreur"],1,"/ renvoie toujours un double.")},
{id:"c4s9",pageTitle:"Ternaire, cascade et tests de type",objective:"Utiliser ?:, .. et is.",
theory:["Le <b>ternaire</b> <code>condition ? a : b</code> est un if/else en une expression, omniprésent dans Flutter : <code>Text(estConnecte ? 'Bon retour !' : 'Veuillez vous connecter')</code>, <code>Icon(estFavori ? Icons.favorite : Icons.favorite_border)</code>.","La <mark data-term='Cascade ..'>cascade</mark> <code>..</code> enchaîne plusieurs opérations sur le même objet sans répéter son nom.","<code>is</code> teste un type, <code>is!</code> l'inverse, <code>as</code> convertit."],
takeaway:"?: pour choisir, .. pour enchaîner, is pour tester.",
visual:{type:"predict",data:{code:`var nombres = [1, 2, 3]
  ..add(4)
  ..add(5)
  ..remove(1);
print(nombres);
dynamic valeur = 42;
print(valeur is! String);`,q:"Que s'affiche-t-il ?",options:["[2, 3, 4, 5]\ntrue","[1, 2, 3, 4, 5]\nfalse","[2, 3, 4, 5]\nfalse"],correct:0,explain:"La cascade ajoute 4 et 5 puis retire 1 ; 42 n'est pas une String, donc is! String vaut true."}},
checkpoint:g("note = 14 : que vaut note >= 10 ? 'Admis' : 'Ajourné' ?",["'Ajourné'","'Admis'","true"],1,"La condition est vraie.")},
{id:"c4s10",pageTitle:"Conditions : if/else et switch",objective:"Connaître la particularité du switch en Dart 3.",
theory:["if / else if / else fonctionnent comme en Java ou en C.","Depuis <b>Dart 3</b>, un <code>case</code> qui contient des instructions <b>ne « tombe » pas</b> dans le suivant : le <code>break</code> n'est plus obligatoire.","Plusieurs <code>case</code> <b>vides</b> à la suite <b>partagent</b> le même bloc (samedi et dimanche)."],
takeaway:"Dart 3 : pas de break obligatoire ; des case vides partagent le bloc suivant.",
visual:{type:"predict",data:{code:`String jour = 'samedi';
switch (jour) {
  case 'samedi':
  case 'dimanche':
    print('Week-end');
  case 'lundi':
    print('Reprise du travail');
  default:
    print('Jour de semaine');
}`,q:"Que s'affiche-t-il ?",options:["Week-end","Week-end\nReprise du travail\nJour de semaine","Jour de semaine"],correct:0,explain:"samedi partage le bloc de dimanche ; en Dart 3 le case ne tombe pas dans le suivant."}},
checkpoint:g("Le break est-il obligatoire dans chaque case non vide en Dart 3 ?",["Oui, comme en Java","Non","Seulement pour default"],1,"Un case avec instructions ne tombe pas dans le suivant.")},
{id:"c4s11",pageTitle:"Les boucles",objective:"Utiliser for, for-in, while, do-while, break et continue.",
theory:["<code>for (int i = 0; i < 3; i++)</code> : boucle classique ; <code>for (String c in couleurs)</code> : parcours d'une collection (préféré quand l'indice est inutile).","<code>while</code> teste avant ; <code>do { } while ( );</code> exécute le corps <b>au moins une fois</b>.","<code>continue</code> passe à l'itération suivante ; <code>break</code> sort de la boucle. On évite de modifier une collection pendant qu'on la parcourt."],
takeaway:"for-in pour parcourir ; continue saute, break sort.",
visual:{type:"predict",data:{code:`for (int i = 0; i < 10; i++) {
  if (i == 3) continue;
  if (i == 6) break;
  print(i);
}`,q:"Quels nombres s'affichent ?",options:["0, 1, 2, 4, 5","0, 1, 2, 3, 4, 5, 6","0, 1, 2"],correct:0,explain:"3 est sauté par continue ; à 6, break sort de la boucle."}},
checkpoint:g("Quelle boucle exécute son corps au moins une fois ?",["while","do-while","for-in"],1,"La condition est testée après le corps.")},
{id:"c4s12",pageTitle:"Les listes",objective:"Manipuler une List.",
theory:["Une <code>List</code> est une collection <b>ordonnée</b> ; les indices commencent à <b>0</b> ; <code>length</code> donne la taille.","<code>add</code> ajoute à la fin, <code>remove</code> retire par valeur, <code>insert(1, x)</code> insère à l'indice 1.","<code>map((f) => …).toList()</code> transforme chaque élément ; <code>where((f) => …).toList()</code> filtre. <code>List&lt;int&gt;</code> est un <b>type générique</b>, comme <code>Map&lt;String, int&gt;</code> ou <code>State&lt;MonWidget&gt;</code>."],
takeaway:"map transforme, where filtre, toList() reconvertit en liste.",
visual:{type:"predict",data:{code:`var fruits = ['pomme', 'banane', 'cerise'];
fruits.add('datte');
fruits.remove('banane');
fruits.insert(1, 'myrtille');
print(fruits);
print(fruits.where((f) => f.length > 5).toList());`,q:"Que s'affiche-t-il ?",options:["[pomme, myrtille, cerise, datte]\n[myrtille, cerise]","[myrtille, pomme, cerise, datte]\n[myrtille]","[pomme, banane, myrtille, cerise, datte]\n[banane, myrtille, cerise]"],correct:0,explain:"Après add et remove : [pomme, cerise, datte] ; insert(1) → [pomme, myrtille, cerise, datte] ; plus de 5 lettres : myrtille (8) et cerise (6)."}},
checkpoint:g("Quel est l'indice du premier élément d'une List ?",["0","1","-1"],0,"Les indices commencent à 0.")},
{id:"c4s13",pageTitle:"Les Map",objective:"Utiliser une Map clé-valeur.",
theory:["Une <code>Map</code> associe des <b>clés</b> à des <b>valeurs</b> : <code>utilisateur['nom']</code>.","<code>Map&lt;String, dynamic&gt;</code> : clés String, valeurs de types variés. On ajoute une entrée avec <code>profil['ville'] = 'Sfax';</code>.","Dans Flutter, <code>Map&lt;String, dynamic&gt;</code> est la forme des <b>données JSON</b> reçues d'une API, converties ensuite en objet avec un constructeur <code>fromJson</code>."],
takeaway:"Map<String, dynamic> = du JSON.",
visual:{type:"codeFill",data:{title:"Complétez (code 4.13)",code:`{{Map}}<String, {{dynamic}}> profil = {
  'nom': 'Sami',
  'age': 23,
  'notes': [15, 12, 17],
};
profil[{{'ville'}}] = 'Sfax';   // ajout d'une entrée
print(profil['nom']);        // affiche {{Sami}}`,hint:"Le type des valeurs est variable ; on ajoute avec la clé entre crochets.",explain:"Map<String, dynamic> ; profil['ville'] = 'Sfax' ; profil['nom'] vaut Sami."}},
checkpoint:g("Sous quelle forme reçoit-on les données JSON d'une API ?",["List<int>","Map<String, dynamic>","String?"],1,"Puis on la convertit avec fromJson.")},
{id:"c4s14",pageTitle:"Les fonctions et leurs paramètres",objective:"Déclarer des fonctions et utiliser paramètres nommés et optionnels.",
theory:["Syntaxe fléchée : <code>=> expression</code> est un raccourci pour <code>{ return expression; }</code> ; <code>void</code> = pas de valeur de retour.","Paramètres <b>nommés</b> entre <code>{ }</code> : passés par leur nom, dans n'importe quel ordre ; <code>required</code> ou valeur par défaut. Paramètres <b>positionnels optionnels</b> entre <code>[ ]</code>.","Dans Flutter, la plupart des widgets utilisent des paramètres nommés : dans <code>Text('Bonjour', style: …)</code>, le texte est positionnel et <code>style</code> est nommé."],
takeaway:"{ } = nommés ; [ ] = positionnels optionnels ; required = obligatoire.",
visual:{type:"predict",data:{code:`void creerUtilisateur({required String nom, int age = 18, String? ville}) {
  print('$nom, $age ans, \${ville ?? "ville inconnue"}');
}

creerUtilisateur(nom: 'Sami', ville: 'Sfax');`,q:"Que s'affiche-t-il ?",options:["Sami, 18 ans, Sfax","Sami, null ans, Sfax","Erreur : age manque"],correct:0,explain:"age a une valeur par défaut (18) ; ville vaut 'Sfax', donc ?? n'est pas utilisé."}},
checkpoint:g("Comment appeler f({required String nom}) ?",["f('Ali')","f(nom: 'Ali')","f()"],1,"Un paramètre nommé se passe par son nom.")},
{id:"c4s15",pageTitle:"Classes et objets",objective:"Écrire une classe avec attributs, constructeur et méthode.",
theory:["Les classes sont les « plans de fabrication » des objets ; en Flutter, chaque widget est une classe.","Dans le constructeur, <code>this.nom</code> affecte directement le paramètre à l'attribut : c'est exactement la forme des widgets (<code>const GreetingCard({super.key, required this.name});</code>).","On crée un objet <b>sans mot-clé new</b> : <code>var u = Utilisateur(nom: 'Amira', age: 21);</code>."],
takeaway:"Attributs final + constructeur nommé avec required this. + méthodes.",
visual:{type:"codeFill",data:{title:"Complétez la classe Utilisateur (code 4.16)",code:`class Utilisateur {
  {{final}} String nom;
  final int age;

  Utilisateur({ {{required this.nom}}, required this.age});

  String saluer() {{=>}} 'Bonjour, je suis $nom';
}

var u = Utilisateur({{nom}}: 'Amira', age: 21);
print(u.saluer());  // Bonjour, je suis Amira`,hint:"Attribut qui ne change plus ; paramètre nommé obligatoire copié dans l'attribut ; fonction fléchée.",explain:"final, required this.nom, =>, et l'appel par nom : Utilisateur(nom: 'Amira', age: 21)."}},
checkpoint:g("Faut-il écrire new pour créer un objet en Dart ?",["Oui","Non","Seulement pour les widgets"],1,"var u = Utilisateur(...);")},
{id:"c4s16",pageTitle:"Membres privés, getters et setters",objective:"Contrôler l'accès aux attributs.",
theory:["Dart n'a <b>pas de mot-clé private</b> : un nom qui commence par <code>_</code> est privé, accessible seulement <b>dans le fichier</b> où il est déclaré. D'où <code>_LikeButtonState</code>.","Un <b>getter</b> (<code>double get aire => _largeur * hauteur;</code>) se lit comme un attribut ; il peut être calculé.","Un <b>setter</b> (<code>set largeur(double valeur)</code>) contrôle l'écriture, par exemple avec une validation."],
takeaway:"_ = privé au fichier ; get = lecture calculée ; set = écriture contrôlée.",
visual:{type:"predict",data:{code:`class Rectangle {
  double _largeur;
  double hauteur;
  Rectangle(this._largeur, this.hauteur);

  double get largeur => _largeur;
  double get aire => _largeur * hauteur;
  set largeur(double valeur) {
    if (valeur > 0) _largeur = valeur;
  }
}

var r = Rectangle(10, 5);
print(r.aire);
r.largeur = -3;
print(r.largeur);`,q:"Que s'affiche-t-il ?",options:["50.0\n10.0","50\n-3","50.0\n-3.0"],correct:0,explain:"aire = 10 × 5 = 50.0 (double) ; le setter ignore -3, donc largeur reste 10.0."}},
checkpoint:g("Comment rend-on un attribut privé en Dart ?",["Avec private","En commençant son nom par _","Avec final"],1,"Privé = accessible dans le même fichier.")},
{id:"c4s17",pageTitle:"Gérer les exceptions",objective:"Utiliser try, on, catch et finally.",
theory:["<code>try</code> contient le code qui peut échouer ; <code>on Type</code> intercepte un type précis ; <code>catch (e)</code> récupère l'exception ; <code>finally</code> s'exécute <b>toujours</b> ; <code>throw</code> lève une exception.","<code>int.parse('abc')</code> lève une <code>FormatException</code>.","On place les <code>on</code> les <b>plus précis avant les plus généraux</b>, et le <code>catch</code> générique en dernier."],
takeaway:"Du plus précis au plus général ; finally toujours exécuté.",
visual:{type:"predict",data:{code:`try {
  throw FormatException('Données invalides');
} on FormatException catch (e) {
  print('Erreur de format');
} on Exception catch (e) {
  print('Autre exception');
} catch (e) {
  print('Erreur inconnue');
} finally {
  print('Toujours exécuté');
}`,q:"Que s'affiche-t-il ?",options:["Erreur de format\nToujours exécuté","Erreur de format\nAutre exception\nToujours exécuté","Toujours exécuté"],correct:0,explain:"Seul le premier bloc on correspondant s'exécute, puis finally."}},
checkpoint:g("Quel bloc s'exécute qu'il y ait une erreur ou non ?",["catch","on","finally"],2,"finally sert au nettoyage.")},
{id:"c4s18",pageTitle:"Lever ses propres exceptions",objective:"Lever des exceptions et classer les erreurs.",
theory:["<code>throw ArgumentError('Âge invalide : $age');</code> lève une erreur si l'âge est hors de [0, 150].","Exception personnalisée : <code>class ApiException implements Exception</code> avec <code>message</code>, <code>codeHttp</code> et un <code>toString()</code> redéfini ; <code>throw ApiException('Utilisateur introuvable', 404);</code>.","Classer pour mieux traiter : <b>validation</b> (message sous le champ), <b>réseau</b> (message + bouton « Réessayer »), <b>autorisation</b> (retour à la connexion), <b>inconnue</b> (message général + journalisation)."],
takeaway:"Chaque type d'erreur a sa réaction dans l'application.",
visual:{type:"compare",data:{title:"Tableau 4.7 · Classer les erreurs",cols:["Type d'erreur","Exemple","Réaction"],rows:[["Validation","Email mal saisi","Message sous le champ concerné",""],["Réseau","Pas de connexion, délai dépassé","Message + bouton « Réessayer »",""],["Autorisation","Session expirée","Retour à l'écran de connexion",""],["Inconnue","Erreur inattendue","Message général + journalisation",""]]}},
checkpoint:g("Une session expirée doit provoquer…",["Un message sous le champ","Un retour à l'écran de connexion","Un bouton Réessayer"],1,"Erreur d'autorisation.")}
]},
{id:"c5",title:"Listes, mise en page et navigation",icon:"layers",spreads:[
{id:"c5s1",pageTitle:"Partager l'espace : Expanded et Spacer",objective:"Éviter les débordements dans une Row.",
theory:["Dans une Row, chaque enfant prend la place dont il a besoin ; si la somme dépasse la largeur, le contenu <b>déborde</b>. <mark data-term='Expanded'>Expanded</mark> donne à son enfant <b>toute la place restante, et pas plus</b> : un texte long passe alors à la ligne.","<code>Spacer()</code> est un espace vide qui prend la place restante : il <b>pousse</b> les widgets suivants vers la fin. <code>SizedBox</code> : espace de taille fixe.","Débordement : bande <b>jaune et noire</b> et message <code>A RenderFlex overflowed by … pixels</code>. Ce n'est <b>pas un plantage</b> mais une erreur de mise en page : Expanded pour une ligne trop large, défilement pour une colonne trop haute. <code>flex</code> : avec flex 2 et flex 1, le premier prend deux fois plus de place."],
takeaway:"Expanded remplit, Spacer pousse, SizedBox espace de façon fixe.",
visual:{type:"demo",data:{kind:"expanded",title:"Row sans et avec Expanded"}},
checkpoint:g("Le message « A RenderFlex overflowed » signifie…",["L'application a planté","Une erreur de mise en page : le contenu dépasse","Une erreur réseau"],1,"Ce n'est pas un plantage.")},
{id:"c5s2",pageTitle:"Faire défiler : SingleChildScrollView",objective:"Rendre une Column défilable.",
theory:["Quand une Column contient plus de widgets que l'écran ne peut en montrer, on l'entoure d'un <code>SingleChildScrollView</code> : l'utilisateur fait défiler avec le doigt.","<b>SingleChild</b> : il accepte <b>un seul enfant direct</b> (souvent une Column).","Il <b>construit tout son contenu</b>, même la partie cachée : il convient à un contenu <b>court et fixe</b> (formulaire, page de détail, quelques cartes). Pour une liste longue : <code>ListView.builder</code>."],
takeaway:"SingleChildScrollView = contenu court ; ListView.builder = liste longue.",
visual:{type:"codeFill",data:{title:"Complétez (code 5.3)",code:`Scaffold(
  appBar: AppBar(title: const Text('MiniShop')),
  body: {{SingleChildScrollView}}(
    padding: const EdgeInsets.all(16),
    {{child}}: Column(
      children: [
        // ... beaucoup de widgets ...
      ],
    ),
  ),
)`,hint:"Le widget qui rend un seul enfant défilable ; un seul enfant = child.",explain:"SingleChildScrollView(child: Column(...)) : c'est ce qu'on fait au TP 2 quand 6 cartes dépassent l'écran."}},
checkpoint:g("Combien d'enfants directs accepte SingleChildScrollView ?",["Un seul","Deux","Autant qu'on veut"],0,"D'où son nom : SingleChild.")},
{id:"c5s3",pageTitle:"ListView : une liste simple",objective:"Choisir entre SingleChildScrollView et ListView.",
theory:["<code>ListView</code> affiche ses enfants les uns après les autres dans le sens du défilement : de haut en bas par défaut, de gauche à droite avec <code>scrollDirection: Axis.horizontal</code>.","SingleChildScrollView : un seul enfant direct, idéal pour un formulaire, tout est construit dès le départ.","ListView : une liste d'éléments (100, 500, 1000…) ; avec <code>ListView.builder</code>, seuls les éléments visibles sont construits."],
takeaway:"Petite liste fixe écrite à la main : ListView ; liste de données : ListView.builder.",
visual:{type:"compare",data:{title:"Tableau 5.3 · Quel widget pour défiler ?",cols:["Widget","Quand l'utiliser","Exemple"],rows:[["SingleChildScrollView","Contenu court et fixe, de formes variées","Page de détail, formulaire",""],["ListView","Petite liste fixe, écrite à la main","Menu de réglages",""],["ListView.builder","Liste longue ou venant de données","Contacts, produits","Construit les widgets à la demande."],["GridView.builder","Données affichées en grille","Catalogue, galerie",""]]}},
checkpoint:g("Comment faire défiler une ListView de gauche à droite ?",["horizontal: true","scrollDirection: Axis.horizontal","direction: Row"],1,"Par défaut, une liste défile verticalement.")},
{id:"c5s4",pageTitle:"ListView.builder et le lazy loading",objective:"Comprendre la construction à la demande.",
theory:["<code>ListView.builder</code> reçoit <code>itemCount</code> (nombre d'éléments) et <code>itemBuilder</code> (fonction qui reçoit <code>context</code> et <code>index</code> et retourne le widget de l'élément).","Il construit les éléments <b>à la demande</b> (<mark data-term='Lazy loading'>lazy loading</mark>) : seulement les éléments visibles, puis les suivants au fil du défilement. 10 000 éléments restent aussi rapides que 10.","À l'inverse, une Column construit tout dès le départ (<b>eager rendering</b>)."],
takeaway:"builder = paresseux = rapide et économe en mémoire.",
visual:{type:"demo",data:{kind:"lazy",title:"Eager vs lazy"}},
checkpoint:g("Avec 1 000 produits, pourquoi préférer GridView.builder à une Column ?",["La Column est plus rapide","GridView.builder ne construit que les cases visibles et défile tout seul","Aucune différence"],1,"Réponse du TP 3 : la Column construit les 1 000 widgets d'un coup.")},
{id:"c5s5",pageTitle:"Exercice : une liste de villes",objective:"Écrire un ListView.builder.",
theory:["La liste <code>villes</code> contient Tunis, Sfax, Sousse, Bizerte, Gabès.","<code>itemCount</code> vaut la longueur de la liste.","<code>itemBuilder</code> retourne un <code>Text</code> pour l'élément numéro <code>index</code>."],
takeaway:"itemCount: liste.length ; itemBuilder: (context, index) => …",
visual:{type:"codeFill",data:{title:"Complétez (code 5.6)",code:`final List<String> villes = ['Tunis', 'Sfax', 'Sousse', 'Bizerte', 'Gabès'];

ListView.{{builder}}(
  {{itemCount}}: villes.{{length}},
  {{itemBuilder}}: (context, {{index}}) {
    return Text(villes[{{index}}]);
  },
)`,hint:"Les deux paramètres : le nombre d'éléments et la fonction qui construit un élément.",explain:"ListView.builder(itemCount: villes.length, itemBuilder: (context, index) { return Text(villes[index]); })."}},
checkpoint:g("Que reçoit la fonction itemBuilder ?",["Uniquement l'élément","context et index","La liste entière"],1,"Elle retourne le widget de l'élément numéro index.")},
{id:"c5s6",pageTitle:"ListTile : une ligne toute prête",objective:"Utiliser les zones d'un ListTile.",
theory:["<mark data-term='ListTile'>ListTile</mark> place automatiquement quatre zones : <code>leading</code> (à gauche), <code>title</code>, <code>subtitle</code> et <code>trailing</code> (à droite).","<code>onTap</code> réagit à l'appui sur la ligne.","Liste horizontale de puces : une liste horizontale a <b>besoin d'une hauteur</b>, d'où un <code>SizedBox(height: 56)</code> autour de la ListView."],
takeaway:"leading · title · subtitle · trailing · onTap.",
visual:{type:"demo",data:{kind:"listtile",title:"Les zones d'un ListTile"}},
checkpoint:g("Quelle zone d'un ListTile est à droite ?",["leading","subtitle","trailing"],2,"leading = à gauche.")},
{id:"c5s7",pageTitle:"Les grilles : GridView.builder",objective:"Configurer une grille avec gridDelegate.",
theory:["<code>GridView.builder</code> organise les éléments en <b>plusieurs colonnes et lignes</b>, construits progressivement comme ListView.builder.","<code>gridDelegate: SliverGridDelegateWithFixedCrossAxisCount</code> fixe le nombre de colonnes : <code>crossAxisCount</code> (colonnes), <code>mainAxisSpacing</code> (espace vertical entre les lignes), <code>crossAxisSpacing</code> (espace horizontal entre les colonnes), <code>childAspectRatio</code> (largeur / hauteur d'une case ; 1 = carrée).","Si le contenu d'une case déborde, on <b>diminue childAspectRatio</b> : la case devient plus haute."],
takeaway:"crossAxisCount = colonnes ; childAspectRatio = largeur / hauteur.",
visual:{type:"demo",data:{kind:"grid",title:"Atelier gridDelegate"}},
checkpoint:g("Le contenu d'une case déborde en bas. Que faire ?",["Augmenter childAspectRatio","Diminuer childAspectRatio","Augmenter crossAxisCount"],1,"La case devient plus haute.")},
{id:"c5s8",pageTitle:"Exercice : la grille du TP 3",objective:"Écrire le GridView.builder de MiniShop.",
theory:["Deux colonnes, 12 pixels d'espace, cases plus hautes que larges (0.75).","Chaque case est un <code>ProductTile</code>.","On récupère le produit avec <code>products[index]</code>."],
takeaway:"gridDelegate + itemCount + itemBuilder.",
visual:{type:"codeFill",data:{title:"Complétez le corps du Scaffold (TP 3)",code:`body: GridView.builder(
  padding: const EdgeInsets.all(12),
  {{gridDelegate}}: const SliverGridDelegateWithFixedCrossAxisCount(
    {{crossAxisCount}}: 2,
    mainAxisSpacing: 12,
    crossAxisSpacing: 12,
    {{childAspectRatio}}: 0.75,
  ),
  itemCount: products.{{length}},
  itemBuilder: (context, index) {
    final product = products[{{index}}];
    return ProductTile(product: product, onTap: () {});
  },
),`,hint:"La propriété qui configure la disposition ; le nombre de colonnes ; le rapport largeur / hauteur.",explain:"gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2, …, childAspectRatio: 0.75)."}},
checkpoint:g("Quelle classe fixe un nombre de colonnes ?",["SliverGridDelegateWithFixedCrossAxisCount","GridColumns","FixedGrid"],0,"Utilisée dans gridDelegate.")},
{id:"c5s9",pageTitle:"Card, InkWell et GestureDetector",objective:"Rendre une carte cliquable.",
theory:["<code>Card</code> : boîte toute prête (fond, coins arrondis, légère ombre) sans BoxDecoration. Elle n'est <b>pas cliquable</b> par défaut.","<mark data-term='InkWell'>InkWell</mark> rend son enfant cliquable avec un <b>effet d'onde</b> (ripple). <code>clipBehavior: Clip.antiAlias</code> garde l'onde dans les coins arrondis.","<code>GestureDetector</code> détecte plus de gestes <b>sans effet visuel</b> : <code>onTap</code> (appui simple), <code>onDoubleTap</code>, <code>onLongPress</code>, glissement…"],
takeaway:"Retour visuel : InkWell ; gestes variés sans effet : GestureDetector.",
visual:{type:"compare",data:{title:"Tableau 5.5 · Boîtes et zones cliquables",cols:["Widget","Rôle"],rows:[["Container","Boîte entièrement personnalisable (couleur, bordure, ombre…)",""],["Card","Boîte toute prête : fond, coins arrondis, ombre","Pas cliquable par défaut."],["InkWell","Rend son enfant cliquable, avec effet d'onde",""],["GestureDetector","Cliquable, sans effet visuel ; double appui, appui long…","onTap, onDoubleTap, onLongPress."]]}},
checkpoint:g("Pour détecter un appui long sans effet visuel, on utilise…",["InkWell","GestureDetector avec onLongPress","Card"],1,"GestureDetector détecte d'autres gestes.")},
{id:"c5s10",pageTitle:"Les boutons",objective:"Choisir le bon bouton et le désactiver.",
theory:["<code>ElevatedButton</code> : en relief, action principale ; <code>FilledButton</code> : plein, couleur du thème, action principale d'un écran ; <code>OutlinedButton</code> : bordure, action secondaire ; <code>TextButton</code> : texte seul, action discrète (« Annuler ») ; <code>IconButton</code> : icône seule (favori, panier, retour).","Tous ont une propriété <code>onPressed</code>.","Si <code>onPressed</code> vaut <code>null</code>, le bouton est <b>désactivé et grisé</b> : <code>onPressed: enStock ? () { … } : null</code>."],
takeaway:"onPressed: null = bouton grisé.",
visual:{type:"match",data:{title:"Tableau 5.6 · Bouton → usage",pairs:[["ElevatedButton","Bouton en relief, action principale"],["FilledButton","Bouton plein, action principale d'un écran"],["OutlinedButton","Bouton avec bordure, action secondaire"],["TextButton","Texte seul, action discrète (Annuler)"],["IconButton","Icône seule (favori, panier, retour)"]]}},
checkpoint:g("Comment désactiver un bouton ?",["enabled: false","onPressed: null","disabled: true"],1,"Il apparaît alors grisé.")},
{id:"c5s11",pageTitle:"SnackBar : un message temporaire",objective:"Afficher une confirmation en bas de l'écran.",
theory:["Une <mark data-term='SnackBar'>SnackBar</mark> apparaît quelques secondes en bas de l'écran puis disparaît : « Produit ajouté », « Message envoyé »…","<code>ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('…')));</code>","<code>context</code> donne la position du widget dans l'arbre ; <code>ScaffoldMessenger</code> est le gestionnaire chargé d'afficher les SnackBar du Scaffold."],
takeaway:"ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: …)).",
visual:{type:"demo",data:{kind:"button",title:"Bouton « Ajouter au panier » (TP 3)"}},
checkpoint:g("Qui affiche une SnackBar ?",["Navigator","ScaffoldMessenger","MaterialApp"],1,"ScaffoldMessenger.of(context).showSnackBar(...).")},
{id:"c5s12",pageTitle:"La pile d'écrans",objective:"Comprendre push et pop.",
theory:["Flutter range les écrans ouverts dans une <mark data-term='Pile d&apos;écrans'>pile</mark>, comme une pile d'assiettes : l'écran visible est celui du dessus.","<code>Navigator.push(context, MaterialPageRoute(builder: (context) => const DetailScreen()))</code> pose un nouvel écran. <code>MaterialPageRoute</code> décrit la transition (glissement latéral sur iOS, zoom ou fondu sur Android).","<code>Navigator.pop(context)</code> retire l'écran du dessus. Un écran ouvert avec push affiche <b>automatiquement une flèche de retour</b> dans son AppBar, qui appelle pop ; le bouton Retour d'Android fait pareil : on écrit rarement pop soi-même."],
takeaway:"push pose, pop retire ; la flèche de retour est automatique.",
visual:{type:"demo",data:{kind:"navstack",title:"Simulateur de navigation"}},
checkpoint:g("Après Navigator.pop(context), quel écran est visible ?",["Le premier écran de l'application","L'écran précédent, qui était juste en dessous","Aucun"],1,"pop retire l'écran du dessus.")},
{id:"c5s13",pageTitle:"Envoyer des données à un écran",objective:"Passer un paramètre au constructeur d'un écran.",
theory:["Un écran est un widget comme un autre : il reçoit ses données par son <b>constructeur</b>, avec un attribut <code>final</code> et un paramètre <code>required</code>.","Depuis la liste des villes : <code>VilleScreen(ville: villes[index])</code> dans le <code>builder</code> de MaterialPageRoute.","Dans le TP 3, <code>ProductDetailScreen(product: product)</code> : la fonction onTap de chaque case « capture » son produit ; aucune variable globale."],
takeaway:"Les données passent par le constructeur de l'écran.",
visual:{type:"codeFill",data:{title:"Complétez (code 5.15)",code:`class VilleScreen extends StatelessWidget {
  final String {{ville}};

  const VilleScreen({super.key, {{required this.ville}}});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(ville)),
      body: Center(child: Text('Bienvenue à $ville')),
    );
  }
}

// Depuis la liste des villes :
Navigator.{{push}}(
  context,
  {{MaterialPageRoute}}(
    builder: (context) => VilleScreen(ville: villes[index]),
  ),
);`,hint:"L'attribut reçu ; un paramètre nommé obligatoire ; la méthode qui ouvre un écran et la route Material.",explain:"final String ville ; required this.ville ; Navigator.push(context, MaterialPageRoute(builder: …))."}},
checkpoint:g("Comment l'écran de détail du TP 3 sait-il quel produit afficher ?",["Par une variable globale","Le produit lui est passé en paramètre du constructeur","Il le relit dans products_data"],1,"ProductDetailScreen(product: product).")},
{id:"c5s14",pageTitle:"Récupérer un résultat",objective:"Attendre la valeur renvoyée par un écran.",
theory:["Un écran peut renvoyer une valeur en se fermant : <code>Navigator.pop(context, 'Rouge')</code>.","L'écran appelant l'attend avec <code>await</code> : <code>Navigator.push</code> renvoie un <mark data-term='Future'>Future</mark>, une valeur disponible plus tard. <code>await</code> met la fonction en pause et ne s'utilise que dans une fonction <code>async</code>.","La valeur reçue est <code>null</code> si l'utilisateur revient en arrière sans choisir, d'où le type nullable <code>String?</code>."],
takeaway:"pop(context, valeur) d'un côté, await push<…>(…) de l'autre.",
visual:{type:"codeFill",data:{title:"Complétez (code 5.16)",code:`ListTile(
  title: const Text('Rouge'),
  onTap: () => Navigator.{{pop}}(context, {{'Rouge'}}),
)

ElevatedButton(
  onPressed: () {{async}} {
    final {{String?}} couleur = {{await}} Navigator.push<String>(
      context,
      MaterialPageRoute(builder: (context) => const ChoixCouleurScreen()),
    );
    if (couleur != {{null}}) {
      print('Couleur choisie : $couleur');
    }
  },
  child: const Text('Choisir une couleur'),
)`,hint:"pop renvoie la valeur ; la fonction doit être async pour utiliser await ; la valeur peut être null.",explain:"Navigator.pop(context, 'Rouge') ; onPressed: () async { final String? couleur = await Navigator.push<String>(…); if (couleur != null) … }."}},
checkpoint:g("Pourquoi couleur est-il de type String? ?",["Parce que await l'exige","Parce que la valeur vaut null si l'utilisateur revient sans choisir","Parce que Navigator renvoie toujours null"],1,"Null safety (section 4.3).")}
]},
{id:"c6",title:"Ateliers MiniShop (TP 1 à 3)",icon:"book",spreads:[
{id:"c6s1",pageTitle:"TP 1 : le premier écran de MiniShop",objective:"Situer les objectifs et les règles du TP 1.",
theory:["Objectifs : construire un écran avec MaterialApp, Scaffold et AppBar ; disposer avec Column, Row, SizedBox ; décorer un Container avec BoxDecoration ; créer un widget réutilisable (<code>ProductCard</code>) ; écrire un StatefulWidget avec setState() (<code>FavoriteButton</code>).","Règle : <b>une classe par fichier</b> ; les écrans dans <code>screens/</code>, les composants réutilisables dans <code>widgets/</code>.","Étapes : <code>flutter create minishop</code> ; main.dart ; HomeScreen (fond <code>Colors.grey[200]</code>, AppBar teal, titre blanc avec <code>foregroundColor</code>, icône panier dans <code>actions</code>) ; bannière promo ; ProductCard ; trois cartes séparées par des SizedBox de 12 ; FavoriteButton ; expérience r / R."],
takeaway:"MiniShop : main.dart → screens/home_screen.dart → widgets/product_card.dart + favorite_button.dart.",
visual:{type:"tree",data:{title:"Arbre de HomeScreen (TP 1)",reveal:true,root:{t:"Scaffold",d:"backgroundColor: Colors.grey[200].",c:[{t:"AppBar",d:"backgroundColor: Colors.teal, foregroundColor: Colors.white.",c:[{t:"Text('MiniShop')",d:"title."},{t:"Icon(Icons.shopping_cart)",d:"Dans la liste actions : à droite."}]},{t:"Column",d:"body : la bannière puis les cartes.",c:[{t:"Container (bannière)",k:"g",d:"BoxDecoration(color: Colors.teal, borderRadius: BorderRadius.circular(12)).",c:[{t:"Row",c:[{t:"Icon(Icons.local_offer)"},{t:"Text('-20 % sur tous les articles…')"}]}]},{t:"ProductCard ×3",k:"v",d:"Séparées par des SizedBox(height: 12)."}]}]}}},
checkpoint:g("Quelle propriété de l'AppBar met une icône à droite ?",["leading","actions","trailing"],1,"actions reçoit une liste de widgets.")},
{id:"c6s2",pageTitle:"TP 1 : le widget ProductCard",objective:"Écrire une carte produit réutilisable.",
theory:["<code>ProductCard</code> (StatelessWidget) a quatre propriétés <code>final</code> obligatoires : <code>name</code>, <code>category</code>, <code>price</code> (double) et <code>icon</code> (IconData).","C'est un Container blanc arrondi avec une ombre, qui contient une Row : une vignette 80 × 80 avec l'icône, puis (dans un <code>Expanded</code>) une Column avec le nom en gras, la catégorie en gris et le prix en teal.","Prix affiché avec <code>price.toStringAsFixed(2)</code> : deux chiffres après la virgule."],
takeaway:"Stateless car ses données sont fixes et fournies par le parent.",
visual:{type:"codeFill",data:{title:"Complétez widgets/product_card.dart",code:`class ProductCard extends StatelessWidget {
  final String name;
  final String category;
  final {{double}} price;
  final {{IconData}} icon;

  const ProductCard({
    super.key,
    required this.name,
    required this.category,
    required this.price,
    required this.icon,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: {{BoxDecoration}}(
        color: Colors.white,
        borderRadius: BorderRadius.{{circular}}(12),
        boxShadow: [BoxShadow(color: Colors.black.withValues(alpha: 0.08), blurRadius: 8, offset: const Offset(0, 3))],
      ),
      child: {{Row}}(
        children: [
          Container(width: {{80}}, height: 80, child: Icon(icon, size: 40, color: Colors.teal)),
          const SizedBox(width: 12),
          {{Expanded}}(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.{{start}},
              children: [
                Text(name, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                Text(category, style: TextStyle(color: Colors.grey[600])),
                Text('\${price.{{toStringAsFixed}}(2)} DT'),
              ],
            ),
          ),
        ],
      ),
    );
  }
}`,hint:"price est un nombre décimal ; icon est une IconData ; la Column doit prendre la place restante ; textes alignés à gauche.",explain:"double, IconData, BoxDecoration, circular, Row, 80, Expanded, start, toStringAsFixed."}},
checkpoint:g("Pourquoi entourer la Column d'un Expanded dans la carte ?",["Pour la rendre cliquable","Pour qu'elle prenne toute la place restante de la Row","Pour l'animer"],1,"Sans Expanded, un texte long déborderait.")},
{id:"c6s3",pageTitle:"TP 1 : le widget FavoriteButton",objective:"Écrire un StatefulWidget avec un état booléen.",
theory:["<code>FavoriteButton</code> est un StatefulWidget qui affiche un cœur. Son état est un booléen <code>isFavorite</code>, qui vaut <code>false</code> au départ.","Cœur vide et gris quand isFavorite est faux, plein et rouge quand il est vrai ; chaque appui inverse la valeur avec <code>setState()</code>.","On le place à droite de chaque carte, dans la Row de ProductCard (<code>const FavoriteButton()</code>)."],
takeaway:"isFavorite ? Icons.favorite : Icons.favorite_border.",
visual:{type:"codeFill",data:{title:"Complétez widgets/favorite_button.dart",code:`class FavoriteButton extends StatefulWidget {
  const FavoriteButton({super.key});

  @override
  State<FavoriteButton> createState() => {{_FavoriteButtonState}}();
}

class _FavoriteButtonState extends State<FavoriteButton> {
  bool isFavorite = {{false}};

  @override
  Widget build(BuildContext context) {
    return IconButton(
      icon: Icon(
        isFavorite ? Icons.{{favorite}} : Icons.favorite_border,
        color: isFavorite ? Colors.{{red}} : Colors.grey,
      ),
      onPressed: () => {{setState}}(() => isFavorite = !isFavorite),
    );
  }
}`,hint:"Nom de la classe d'état privée ; valeur initiale ; icône pleine ; couleur rouge ; méthode qui prévient Flutter.",explain:"_FavoriteButtonState, false, Icons.favorite, Colors.red, setState."}},
checkpoint:g("Après un hot reload (r), les cœurs rouges…",["Redeviennent gris","Restent rouges : l'état est conservé","Disparaissent"],1,"Le hot reload préserve l'état ; le hot restart le réinitialise.")},
{id:"c6s4",pageTitle:"TP 2 : la classe Product",objective:"Écrire un modèle de données avec null safety.",
theory:["Objectifs du TP 2 : classe avec attributs <code>final</code>, constructeur et getters ; null safety (<code>double?</code>, <code>??</code>, <code>?.</code>) ; boucle for-in ; switch, if, ternaire ; séparer <code>models/</code>, <code>data/</code>, <code>utils/</code> de l'interface.","<code>rating</code> est optionnel (null si absent), <code>stock</code> optionnel avec 0 par défaut, <code>thumbnail</code> optionnel.","Getter : <code>bool get inStock => stock > 0;</code> se lit comme un attribut. Syntaxe : <code>Type get nom => expression;</code>."],
takeaway:"required pour l'obligatoire, rien pour le nullable, = valeur pour le défaut.",
visual:{type:"codeFill",data:{title:"Complétez lib/models/product.dart",code:`class Product {
  final int id;
  final String title;
  final String description;
  final String category;
  final double price;
  final {{double?}} rating;
  final int stock;
  final String? thumbnail;

  const Product({
    required this.id,
    {{required this.title}},
    required this.description,
    required this.category,
    required this.price,
    {{this.rating}},          // optionnel : null si absent
    this.stock = {{0}},       // optionnel : 0 par défaut
    this.thumbnail,
  });

  bool get inStock => stock {{>}} 0;

  String {{get}} formattedPrice => '\${price.toStringAsFixed(2)} DT';
}`,hint:"rating peut être absent ; un paramètre optionnel nullable s'écrit sans required ; mot-clé du getter.",explain:"double?, required this.title, this.rating, this.stock = 0, >, get. 899 → « 899.00 DT », 12.5 → « 12.50 DT »."}},
checkpoint:g("Que donne formattedPrice pour un prix de 12.5 ?",["12.5 DT","12.50 DT","12 DT"],1,"toStringAsFixed(2) garde toujours deux chiffres.")},
{id:"c6s5",pageTitle:"TP 2 : les données et les fonctions utilitaires",objective:"Écrire cheapest et categories avec for-in.",
theory:["<code>lib/data/products_data.dart</code> contient <code>final List&lt;Product&gt; products = [...]</code> : 6 produits. Pour le canapé (pas de note), on <b>n'écrit pas la ligne rating</b> du tout.","<code>lib/utils/catalog_utils.dart</code> : <code>byCategory</code> et <code>averagePrice</code> sont donnés.","<code>cheapest</code> part du premier produit et le remplace chaque fois qu'on trouve moins cher ; renvoie <code>null</code> si la liste est vide. <code>categories</code> n'ajoute une catégorie que si elle n'est pas déjà dans la liste (<code>contains</code>)."],
takeaway:"Product? car la liste peut être vide ; contains évite les doublons.",
visual:{type:"codeFill",data:{title:"Complétez lib/utils/catalog_utils.dart",code:`{{Product?}} cheapest(List<Product> products) {
  if (products.{{isEmpty}}) return {{null}};
  Product moinsCher = products[{{0}}];
  for (final p {{in}} products) {
    if (p.price {{<}} moinsCher.price) {
      moinsCher = p;
    }
  }
  return moinsCher;
}

List<String> categories(List<Product> products) {
  List<String> resultat = [];
  for (final p in products) {
    if (!resultat.{{contains}}(p.category)) {
      resultat.{{add}}(p.category);
    }
  }
  return resultat;
}`,hint:"Le type de retour peut être null ; on part du premier produit ; on garde le plus petit prix ; on évite les doublons.",explain:"Product?, isEmpty, null, 0, in, <, contains, add."}},
checkpoint:g("Que s'affiche-t-il avec print(cheapest([])); ?",["Une erreur","null","0"],1,"cheapest renvoie null, autorisé par le type Product?. Lire cheapest([]).title serait refusé à la compilation sans ?.")},
{id:"c6s6",pageTitle:"TP 2 : le programme playground.dart",objective:"Prévoir la sortie du programme de test.",
theory:["Le fichier <code>bin/votre_nom/playground.dart</code> se lance avec <code>dart run bin/votre_nom/playground.dart</code>.","Il affiche le nombre de produits, le prix moyen, le moins cher, les catégories (<code>join(', ')</code>) puis la note de chaque produit.","<code>cheap?.title ?? 'aucun produit'</code> : ?. vérifie que cheap contient un produit ; ?? fournit la valeur de secours si le résultat est null."],
takeaway:"Le moins cher des 6 produits est le « Café moulu 250 g » (12.50).",
visual:{type:"predict",data:{code:`final cheap = cheapest(products);
print('Le moins cher : \${cheap?.title ?? 'aucun produit'}');
for (final p in products) {
  if (p.category == 'furniture') {
    print('\${p.title} : \${p.rating ?? 'pas encore noté'}');
  }
}`,q:"Avec les 6 produits du TP 2, que s'affiche-t-il ?",options:["Le moins cher : Café moulu 250 g\nCanapé deux places : pas encore noté","Le moins cher : aucun produit\nCanapé deux places : null","Le moins cher : Lampe de chevet\nCanapé deux places : 0"],correct:0,explain:"Le café coûte 12.50 ; le canapé n'a pas de rating, donc ?? affiche « pas encore noté »."}},
checkpoint:g("On ajoute un 7e produit. Combien de lignes changent dans home_screen.dart ?",["Une","Aucune : la boucle crée une carte par élément de la liste","Sept"],1,"Les données sont à part dans data/ : l'écran affiche ce que contient la liste.")},
{id:"c6s7",pageTitle:"TP 2 : la carte reçoit un Product",objective:"Utiliser switch et les ternaires dans l'interface.",
theory:["<code>ProductCard</code> reçoit maintenant un seul paramètre : <code>final Product product;</code>. On remplace name par <code>product.title</code> et le prix par <code>product.formattedPrice</code>.","<code>iconForCategory(String category)</code> retourne une icône avec un <code>switch</code> (smartphones → smartphone, laptops → laptop, mobile-accessories → headphones, furniture → chair, home-decoration → light, groceries → local_grocery_store, default → shopping_bag).","Note : <code>product.rating == null ? 'Pas encore noté' : '★ \${product.rating}'</code>. Stock : un seul Text, un ternaire pour le texte et un pour la couleur."],
takeaway:"switch pour l'icône, ternaires pour la note et le stock.",
visual:{type:"codeFill",data:{title:"Complétez (TP 2, questions 7 et 8)",code:`IconData iconForCategory(String category) {
  {{switch}} (category) {
    case 'smartphones':
      return Icons.smartphone;
    case 'laptops':
      return Icons.laptop;
    {{default}}:
      return Icons.shopping_bag;
  }
}

Text(
  product.rating {{==}} null
      ? 'Pas encore noté'
      : '★ \${product.{{rating}}}',
),
Text(
  product.{{inStock}} ? 'En stock' : 'Rupture de stock',
  style: TextStyle(
    color: product.inStock ? Colors.{{green}} : Colors.red,
  ),
),`,hint:"Structure qui choisit selon une valeur ; le cas par défaut ; le getter de stock.",explain:"switch, default, ==, rating, inStock, green."}},
checkpoint:g("Quelle icône renvoie iconForCategory('jouets') ?",["Icons.smartphone","Icons.shopping_bag (default)","null"],1,"Catégorie inconnue → default.")},
{id:"c6s8",pageTitle:"TP 2 : une boucle pour l'écran d'accueil",objective:"Construire une liste de widgets avec une boucle for-in.",
theory:["Au début de <code>build()</code>, on construit la liste des widgets de la Column : la bannière, un espace, puis une carte et un espace pour chaque produit.","Avec 6 produits, une Column simple dépasse l'écran (bande jaune et noire) : on l'entoure d'un <code>SingleChildScrollView</code>.","Import nécessaire : <code>../data/products_data.dart</code>."],
takeaway:"Les données pilotent l'écran : ajouter un produit ne touche pas à l'interface.",
visual:{type:"codeFill",data:{title:"Complétez screens/home_screen.dart",code:`@override
Widget build(BuildContext context) {
  List<{{Widget}}> elements = [const PromoBanner(), const SizedBox(height: 16)];

  {{for}} (final product in {{products}}) {
    elements.{{add}}(ProductCard(product: product));
    elements.add(const SizedBox(height: 12));
  }

  return Scaffold(
    // backgroundColor et appBar : inchangés
    body: {{SingleChildScrollView}}(
      padding: const EdgeInsets.all(16),
      child: Column(children: {{elements}}),
    ),
  );
}`,hint:"Le type des éléments de la liste ; la boucle sur la liste de données ; le widget qui défile.",explain:"List<Widget>, for (final product in products), add, SingleChildScrollView, children: elements."}},
checkpoint:g("Pourquoi entourer la Column d'un SingleChildScrollView ?",["Pour l'animer","Parce que 6 cartes dépassent la hauteur de l'écran","Pour la rendre cliquable"],1,"Sinon : bande jaune et noire (overflow).")},
{id:"c6s9",pageTitle:"TP 3 : ProductImage et RatingStars",objective:"Découper l'écran en petits widgets réutilisables.",
theory:["Objectifs du TP 3 : GridView.builder, liste horizontale avec ListView et des <code>ChoiceChip</code>, Navigator.push avec paramètre, SnackBar, découpage en petits widgets.","<code>ProductImage</code> : la vignette devient un widget (<code>width: double.infinity</code>), et <code>iconForCategory</code> déménage dans <code>product_image.dart</code>.","<code>RatingStars</code> reçoit <code>double? rating</code> ; si null, « Pas encore noté » ; sinon 5 icônes : pleine si <code>i <= r</code>, puis <code>r.toStringAsFixed(1)</code>. Pour 3.9 : <b>3 étoiles pleines</b>."],
takeaway:"i <= rating : pas d'arrondi, cela revient à la partie entière.",
visual:{type:"demo",data:{kind:"stars",title:"RatingStars : testez la règle i <= rating"}},
checkpoint:g("Combien d'étoiles pleines pour une note de 4.6 ?",["5","4","3"],1,"1, 2, 3 et 4 ≤ 4.6 ; 5 > 4.6.")},
{id:"c6s10",pageTitle:"TP 3 : le widget ProductTile",objective:"Écrire une case de grille cliquable.",
theory:["<code>ProductTile</code> reçoit un <code>product</code> et une fonction <code>onTap</code> de type <code>VoidCallback</code>.","Une <code>Card</code> avec <code>clipBehavior: Clip.antiAlias</code> et un <code>InkWell</code> (effet d'onde). De haut en bas : l'image (dans un Expanded), le titre en gras, le prix en teal, puis une Row avec les étoiles et le cœur.","Titre trop long : <code>Text(product.title, maxLines: 1, overflow: TextOverflow.ellipsis)</code> ; dans la Row, un Expanded autour de RatingStars pousse le cœur à droite."],
takeaway:"Card + InkWell + Column (Expanded image, titre, prix, Row étoiles + cœur).",
visual:{type:"codeFill",data:{title:"Complétez widgets/product_tile.dart",code:`class ProductTile extends StatelessWidget {
  final Product product;
  final {{VoidCallback}} onTap;

  const ProductTile({super.key, required this.product, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Card(
      clipBehavior: Clip.{{antiAlias}},
      child: {{InkWell}}(
        onTap: {{onTap}},
        child: Padding(
          padding: const EdgeInsets.all(8),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              {{Expanded}}(child: ProductImage(product: product)),
              Text(product.title, maxLines: {{1}}, overflow: TextOverflow.{{ellipsis}}),
              Text(product.formattedPrice, style: const TextStyle(color: Colors.teal)),
              Row(
                children: [
                  Expanded(child: RatingStars(rating: product.{{rating}})),
                  const FavoriteButton(),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}`,hint:"Type d'une fonction sans paramètre ni retour ; le widget à effet d'onde ; couper le titre sur une ligne avec des points de suspension.",explain:"VoidCallback, antiAlias, InkWell, onTap, Expanded, 1, ellipsis, rating."}},
checkpoint:g("Quel est le type d'une fonction onTap sans paramètre ni valeur de retour ?",["Function?","VoidCallback","Future"],1,"VoidCallback = void Function().")},
{id:"c6s11",pageTitle:"TP 3 : les filtres par catégorie",objective:"Ajouter un état de filtre et une liste horizontale de ChoiceChip.",
theory:["HomeScreen devient un <b>StatefulWidget</b> (HomeScreen + _HomeScreenState) avec l'état <code>String? selectedCategory;</code> (null = toutes).","La méthode <code>_chip(label, value)</code> retourne un <code>ChoiceChip</code> sélectionné si <code>selectedCategory == value</code> ; <code>onSelected</code> appelle <code>setState</code>.","Le corps est une Column : un <code>SizedBox(height: 56)</code> avec une <b>ListView horizontale</b> (« Tous » puis une puce par catégorie), puis la grille dans un <code>Expanded</code>. <code>visibleProducts</code> réutilise <code>byCategory()</code> du TP 2."],
takeaway:"État du filtre + ternaire + byCategory = grille filtrée.",
visual:{type:"codeFill",data:{title:"Complétez home_screen.dart (extrait)",code:`String? selectedCategory; // null = toutes les catégories

Widget _chip(String label, String? value) {
  return {{ChoiceChip}}(
    label: Text(label),
    selected: selectedCategory {{==}} value,
    onSelected: (_) => {{setState}}(() => selectedCategory = value),
  );
}

final visibleProducts = selectedCategory == null
    ? products
    : byCategory(products, selectedCategory{{!}});

SizedBox(
  height: {{56}},
  child: ListView(
    scrollDirection: Axis.{{horizontal}},
    children: [
      _chip('Tous', {{null}}),
      for (final c in categories(products)) _chip(c, c),
    ],
  ),
),`,hint:"La puce sélectionnable ; comparer la catégorie choisie ; « Tous » = aucune catégorie ; ! car on sait que ce n'est pas null dans cette branche.",explain:"ChoiceChip, ==, setState, ! (selectedCategory n'est pas null dans cette branche du ternaire), 56, horizontal, null."}},
checkpoint:g("Que vaut selectedCategory quand la puce « Tous » est choisie ?",["'Tous'","null","''"],1,"null = toutes les catégories.")},
{id:"c6s12",pageTitle:"TP 3 : l'écran de détail et le bouton",objective:"Ouvrir le détail d'un produit et désactiver un bouton.",
theory:["<code>ProductDetailScreen</code> (Stateless) reçoit un Product et affiche dans une <code>ListView</code> : l'image (hauteur 250), le titre en grand, une Row prix + étoiles (avec <code>Spacer</code>), une puce de stock (<code>Chip</code>) et la description.","Dans HomeScreen, <code>onTap</code> appelle <code>Navigator.push(context, MaterialPageRoute(builder: (context) => ProductDetailScreen(product: product)))</code> ; la flèche de retour apparaît toute seule.","En bas : <code>bottomNavigationBar</code> avec un <code>FilledButton.icon</code> « Ajouter au panier » ; <code>onPressed: product.inStock ? () { …showSnackBar… } : null</code>. Enfin, on supprime product_card.dart et promo_banner.dart, remplacés par ProductTile."],
takeaway:"push + constructeur pour la donnée ; onPressed null pour griser.",
visual:{type:"codeFill",data:{title:"Complétez (TP 3, questions 7 et 8)",code:`onTap: () {
  Navigator.{{push}}(
    context,
    MaterialPageRoute(
      builder: (context) => ProductDetailScreen({{product}}: product),
    ),
  );
},

bottomNavigationBar: SafeArea(
  child: FilledButton.icon(
    icon: const Icon(Icons.add_shopping_cart),
    label: const Text('Ajouter au panier'),
    onPressed: product.{{inStock}}
        ? () {
            {{ScaffoldMessenger}}.of(context).{{showSnackBar}}(
              SnackBar(content: Text('\${product.title} ajouté au panier')),
            );
          }
        : {{null}},
  ),
),`,hint:"Méthode qui ouvre un écran ; paramètre nommé de l'écran ; condition de stock ; gestionnaire des SnackBar ; null désactive.",explain:"push, product, inStock, ScaffoldMessenger, showSnackBar, null."}},
checkpoint:g("La « Lampe de chevet » a un stock de 0. Le bouton est…",["Actif","Grisé, car onPressed vaut null","Caché"],1,"product.inStock vaut false.")},
{id:"c6s13",pageTitle:"Structure finale de MiniShop",objective:"Récapituler l'organisation du projet après les 3 TP.",
theory:["Après le TP 3, <code>flutter analyze</code> ne signale aucune erreur et l'application se lance.","Les fichiers <code>product_card.dart</code> et <code>promo_banner.dart</code> ont été supprimés : ProductTile les remplace, et <code>iconForCategory</code> vit dans <code>product_image.dart</code>.","Chaque dossier a son rôle : modèles, données, calculs, écrans, composants."],
takeaway:"models/ · data/ · utils/ · screens/ · widgets/ : chaque chose à sa place.",
visual:{type:"tree",data:{title:"lib/ à la fin du TP 3",root:{t:"lib/",c:[{t:"main.dart",d:"runApp(MyApp) → MaterialApp → HomeScreen."},{t:"models/",k:"g",c:[{t:"product.dart",d:"Classe Product (final, rating nullable, getters inStock et formattedPrice)."}]},{t:"data/",k:"g",c:[{t:"products_data.dart",d:"La liste des 6 produits."}]},{t:"utils/",k:"g",c:[{t:"catalog_utils.dart",d:"byCategory, averagePrice, cheapest, categories."}]},{t:"screens/",k:"v",c:[{t:"home_screen.dart",d:"StatefulWidget : filtres + GridView.builder."},{t:"product_detail_screen.dart",d:"Détail + bouton Ajouter au panier."}]},{t:"widgets/",k:"v",c:[{t:"favorite_button.dart",d:"Le cœur (StatefulWidget)."},{t:"product_image.dart",d:"Vignette + iconForCategory."},{t:"rating_stars.dart",d:"5 étoiles + note."},{t:"product_tile.dart",d:"Une case de la grille."}]}]}}},
checkpoint:g("Dans quel fichier se trouve iconForCategory à la fin du TP 3 ?",["product_card.dart","product_image.dart","catalog_utils.dart"],1,"Elle y a été déplacée au TP 3.")}
]}
],
R=[
{q:"Lequel n'est PAS géré par le noyau d'un SE mobile ?",options:["La mémoire","Les processus","Le Play Store"],correct:2,explanation:"Processus, mémoire, E/S, fichiers."},
{q:"Quelle approche est la plus performante ?",options:["Native","Web mobile","Cross-platform"],correct:0,explanation:"Native : accès direct et rapide."},
{q:"Quel format Android sert aujourd'hui à publier sur le Play Store ?",options:[".apk",".aab",".ipa"],correct:1,explanation:".apk reste utilisé pour les tests."},
{q:"Comment Flutter dessine-t-il l'interface ?",options:["Avec les composants natifs","Avec son propre moteur de rendu","Avec le navigateur"],correct:1,explanation:"Impeller, successeur de Skia."},
{q:"Quel mode de compilation de Dart permet le hot reload ?",options:["AOT","JIT","Les deux"],correct:1,explanation:"JIT en développement, AOT en production."},
{q:"Hot restart (R) :",options:["Conserve l'état","Redémarre depuis main() et réinitialise l'état","Recompile en AOT"],correct:1,explanation:"Le hot reload (r) conserve l'état."},
{q:"Rôle de pubspec.lock ?",options:["Déclarer les dépendances","Figer les versions exactes installées","Règles de linting"],correct:1,explanation:"pubspec.yaml déclare, pubspec.lock fige."},
{q:"Quelle méthode décrit l'interface d'un widget ?",options:["main()","build()","createState()"],correct:1,explanation:"Elle retourne un widget."},
{q:"Sans setState(), modifier l'état…",options:["Met l'écran à jour","Change la variable sans mettre l'écran à jour","Fait planter"],correct:1,explanation:"Flutter n'est pas prévenu."},
{q:"Dans une Row, mainAxisAlignment agit…",options:["Horizontalement","Verticalement","Sur la couleur"],correct:0,explanation:"Axe principal de Row = horizontal."},
{q:"const date = DateTime.now(); est…",options:["Correct","Une erreur","Un avertissement"],correct:1,explanation:"const exige une valeur connue à la compilation."},
{q:"Que vaut null ?? 'Invité' ?",options:["null","'Invité'","Erreur"],correct:1,explanation:"?? fournit la valeur de secours."},
{q:"Quel opérateur peut faire planter l'application ?",options:["?.","??","!"],correct:2,explanation:"! affirme que la valeur n'est pas null."},
{q:"Que vaut 10 ~/ 3 ?",options:["3.33","3","1"],correct:1,explanation:"Division entière."},
{q:"Un nom qui commence par _ est…",options:["Constant","Privé au fichier","Nullable"],correct:1,explanation:"Dart n'a pas de mot-clé private."},
{q:"Le bloc qui s'exécute toujours :",options:["catch","finally","on"],correct:1,explanation:"Pour le nettoyage."},
{q:"Pour une liste de 10 000 éléments, on utilise…",options:["Column","SingleChildScrollView","ListView.builder"],correct:2,explanation:"Construction à la demande."},
{q:"childAspectRatio vaut…",options:["hauteur / largeur","largeur / hauteur","le nombre de colonnes"],correct:1,explanation:"1 = case carrée."},
{q:"Un bouton avec onPressed: null est…",options:["Caché","Désactivé et grisé","Rouge"],correct:1,explanation:"Utile pour un produit en rupture."},
{q:"Navigator.push renvoie…",options:["Un Widget","Un Future","Rien"],correct:1,explanation:"Qu'on attend avec await dans une fonction async."}
];
function _e(){return"#c7a35a"}var Ke="http://www.w3.org/2000/svg",y="#152058",C="#c7a35a",_="#2f9e63",B="#d1495b",T="#64708f",M="#eef0f8",Je="#ffffff",Z="#e4e6ee";function x(t,e={},s){let i=document.createElementNS(Ke,t);for(let n in e)i.setAttribute(n,e[n]);return s&&s.appendChild(i),i}function Ye(t,e){let s=String(t).split(" "),i=[],n="";return s.forEach(r=>{(n+" "+r).trim().length>e&&n?(i.push(n),n=r):n=(n+" "+r).trim()}),n&&i.push(n),i}function j(t,e,s,i,{size:n=12,color:r=y,weight:a=600,anchor:l="middle",n:c=0,lh:p=1.25}={}){let u=c?Ye(i,c):String(i).split(`
`),o=x("text",{x:e,y:s,"text-anchor":l,fill:r,"font-size":n,"font-weight":a,"font-family":"Inter, sans-serif"},t),d=-((u.length-1)*n*p)/2+n*.35;return u.forEach((m,f)=>{let b=x("tspan",{x:e,y:s+d+f*n*p},o);b.textContent=m}),o}function k(t,e=0,s=0){let i=x("g",{class:"sp"},t);return i.__h={x:e,y:s},i.style.opacity=0,i.style.transform=`translate(${e}px,${s}px)`,i}function L(t,e,{d:s=0,dx:i=0,dy:n=14,s:r=1,o:a=1}={}){let l=t.__h;t.style.transitionDelay=s+"s",t.style.opacity=e?a:0,t.style.transform=e?`translate(${l.x}px,${l.y}px) scale(${r})`:`translate(${l.x+i}px,${l.y+n}px) scale(${r*.92})`}function xe(t,e,s,i=1,n=0){t.style.transitionDelay=n+"s",t.style.transform=`translate(${e}px,${s}px) scale(${i})`}function K(t,e,s,{w:i=120,h:n=40,fill:r=Je,stroke:a=y,r:l=10,text:c="",size:p=12,color:u=y,weight:o=600,n:d=0}={}){let m=k(t,e,s);return x("rect",{x:-i/2,y:-n/2,width:i,height:n,rx:l,fill:r,stroke:a,"stroke-width":1.6,class:"tr"},m),c&&j(m,0,0,c,{size:p,color:u,weight:o,n:d}),m}function Le(t,e,s,i,n,r){let a=k(t,e,s),l=x("rect",{x:0,y:-n/2,width:i,height:n,rx:4,fill:r,class:"tr"},a);return l.style.transformBox="fill-box",l.style.transformOrigin="left center",l.style.transform="scaleX(0)",l.style.transition="transform .5s cubic-bezier(.3,.7,.2,1)",a.style.opacity=1,a.__r=l,a}function ke(t,e,s=0){t.__r.style.transitionDelay=s+"s",t.__r.style.transform=`scaleX(${e})`}function D(t,e){return j(t,280,24,e,{size:13,color:T,weight:600})}function se(t,e,{onInfo:s}){t.innerHTML="";let i=document.createElement("div");i.className="xp-wrap";let n=x("svg",{viewBox:"0 0 560 420",class:"xp-svg",preserveAspectRatio:"xMidYMid meet"}),r=document.createElement("div");r.className="xp-host",r.appendChild(n);let a=document.createElement("div");a.className="xp-ctrl",a.innerHTML=`<button class="xp-b" data-a="prev" aria-label="\xC9tape pr\xE9c\xE9dente">\u25C0</button>
    <button class="xp-b xp-play" data-a="play" aria-label="Lecture">\u25B6 Lecture</button>
    <button class="xp-b" data-a="next" aria-label="\xC9tape suivante">\u25B6</button>
    <div class="xp-dots"></div>`,i.appendChild(r),i.appendChild(a),t.appendChild(i);let l=e.build(n),c=e.steps.length,p=a.querySelector(".xp-dots");for(let v=0;v<c;v++){let h=document.createElement("button");h.className="xp-dot",h.setAttribute("aria-label","\xC9tape "+(v+1)),h.dataset.i=v,p.appendChild(h)}let u=0,o=null,d=a.querySelector(".xp-play");function m(){e.update(l,u);let v=e.steps[u];s(`\xC9tape ${u+1}/${c} \u2014 ${v.t}`,v.d),p.querySelectorAll(".xp-dot").forEach((h,q)=>h.classList.toggle("on",q===u)),a.querySelector('[data-a="prev"]').disabled=u===0,a.querySelector('[data-a="next"]').disabled=u===c-1}function f(){o&&(clearInterval(o),o=null),d.textContent=u>=c-1?"\u21BA Rejouer":"\u25B6 Lecture"}function b(){u>=c-1&&(u=0,m()),d.textContent="\u275A\u275A Pause",o=setInterval(()=>{u<c-1&&(u++,m()),u>=c-1&&f()},2800)}return a.addEventListener("click",v=>{let h=v.target.closest("button");if(!h)return;if(h.dataset.i!==void 0){f(),u=+h.dataset.i,m();return}let q=h.dataset.a;q==="prev"?(f(),u>0&&(u--,m())):q==="next"?(f(),u<c-1&&(u++,m())):q==="play"&&(o?f():b())}),m(),setTimeout(()=>{!o&&u===0&&t.isConnected&&b()},600),{dispose(){f(),t.innerHTML=""},resize(){}}}var re=[y,"#37479c",C,_,B,T];function Se(t){let e=t.items,s=e.length,i=t.layout||"col",n=t.cols||2,r=t.steps||e.map((a,l)=>({t:a.t,d:a.d||a.sub||"",upTo:l+1}));return{steps:r,build(a){let l={cards:[]};t.title&&D(a,t.title);let c=t.title?52:24;return e.forEach((p,u)=>{let o,d,m,f,b,v;if(i==="col"){let X=Math.min(70,(390-c)/s);m=440,f=X-8,o=280,d=c+X/2+u*X,b=52,v=70}else if(i==="row")m=Math.min(150,520/s-8),f=190,o=280-(s-1)*(m+8)/2+u*(m+8),d=215,b=Math.max(8,Math.floor(m/7.2)),v=Math.floor(m/5.6);else{m=520/n-10;let X=Math.ceil(s/n);f=Math.min(74,(380-c)/X-8),o=280-(n-1)*(m+10)/2+u%n*(m+10),d=c+f/2+Math.floor(u/n)*(f+8),b=Math.floor(m/7.4),v=Math.floor(m/5.6)}let h=p.c||re[u%re.length],q=k(a,o,d),V=x("rect",{x:-m/2,y:-f/2,width:m,height:f,rx:10,fill:M,stroke:h,"stroke-width":1.8},q),We=j(q,0,p.sub?i==="row"?-f/2+24:-f*.2:0,p.t,{size:12.5,color:y,weight:700,n:b}),je=null;p.sub&&(je=j(q,0,i==="row"?12:f*.2,p.sub,{size:10,color:T,weight:500,n:v})),q.__c={r:V,tl:We,sl:je,col:h},l.cards.push(q)}),l},update(a,l){let c=r[l].upTo??s,p=l>0?r[l-1].upTo??s:0;a.cards.forEach((u,o)=>{L(u,o<c,{d:o%4*.08});let d=r[l].focus?r[l].focus.includes(o):o>=p&&o<c||c===p&&o===c-1,{r:m,tl:f,sl:b,col:v}=u.__c;m.style.fill=d?v:M,f.style.fill=d?"#fff":y,b&&(b.style.fill=d?"rgba(255,255,255,.85)":T),u.style.opacity=o<c?d?1:.72:0})}}}function Xe(t){let e=t.events,s=e.length;return{steps:e.map(i=>({t:`${i.y} \u2014 ${i.t}`,d:i.d})),build(i){let n={dots:[]};return D(i,t.title||"Rep\xE8res historiques"),x("line",{x1:40,y1:210,x2:520,y2:210,stroke:Z,"stroke-width":4,"stroke-linecap":"round"},i),e.forEach((r,a)=>{let l=70+a*(420/(s-1)),c=a%2===0,p=k(i,l,210);x("line",{x1:0,y1:0,x2:0,y2:c?-48:48,stroke:C,"stroke-width":2},p);let u=x("circle",{r:11,fill:y,stroke:"#fff","stroke-width":3},p);j(p,0,c?-112:112,r.y,{size:16,color:y,weight:800}),j(p,0,c?-78:78,r.t,{size:10.5,color:T,weight:600,n:16}),p.__c=u,n.dots.push(p)}),n},update(i,n){i.dots.forEach((r,a)=>{L(r,a<=n,{dy:0}),r.__c.style.fill=a===n?C:y,r.style.opacity=a<=n?a===n?1:.6:0,xe(r,r.__h.x,r.__h.y,a===n?1.12:1)})}}}function Ze(t){let e=t.bars;return{steps:[...e.map((s,i)=>({t:`${s.value} % \u2014 ${s.label}`,d:s.d||t.note||""})),{t:"Un constat",d:t.conclusion}],build(s){let i={rows:[]};return D(s,t.title),e.forEach((n,r)=>{let a=85+r*70,l=j(s,40,a-24,n.label,{size:13,color:y,weight:700,anchor:"start"}),c=x("rect",{x:40,y:a-12,width:420,height:26,rx:13,fill:Z},s),p=Le(s,40,a+1,4.2*n.value,26,n.c||[B,C,y,T][r%4]),u=j(s,40+4.2*n.value+10,a+1,n.value+" %",{size:15,color:y,weight:800,anchor:"start"});[l,c,u].forEach(o=>{o.style.transition="opacity .5s",o.style.opacity=0}),i.rows.push({lab:l,track:c,g:p,v:u})}),i},update(s,i){s.rows.forEach((n,r)=>{let a=r<=i||i>=e.length;[n.lab,n.track,n.v].forEach(l=>l.style.opacity=a?1:0),ke(n.g,a?1:0,.1)})}}}function et(t){let e=t.phases;return{steps:[{t:"Le cycle de vie du projet",d:t.intro},...e.map(s=>({t:s.t,d:s.d})),{t:"Surveillance et ma\xEEtrise",d:t.transverse}],build(s){let i={ph:[]};D(s,"O\xF9 en sommes-nous dans le cycle de vie ?"),e.forEach((n,r)=>{let a=75+r*130,l=k(s,a,110);x("polygon",{points:"-58,-34 40,-34 60,0 40,34 -58,34 -38,0",fill:M,stroke:y,"stroke-width":1.8,class:"tr"},l),j(l,4,0,n.t,{size:12.5,color:y,weight:800}),i.ph.push(l)}),i.tv=k(s,280,190),x("rect",{x:-250,y:-22,width:500,height:44,rx:22,fill:M,stroke:C,"stroke-width":2,class:"tr"},i.tv),j(i.tv,0,0,"Surveillance et ma\xEEtrise \u2014 transversale, tout au long du projet",{size:12,color:y,weight:700}),i.box=k(s,280,310),i.boxR=x("rect",{x:-250,y:-75,width:500,height:150,rx:14,fill:"#fff",stroke:y,"stroke-width":1.6},i.box),i.boxT=j(i.box,0,-52,"",{size:14,color:y,weight:800}),i.chips=[];for(let n=0;n<6;n++){let r=j(i.box,-230,-26+n*17,"",{size:11,color:T,weight:500,anchor:"start"});i.chips.push(r)}return i},update(s,i){e.forEach((a,l)=>{let c=i===l+1,p=s.ph[l];p.style.opacity=1,L(p,!0);let u=p.querySelector("polygon");u.style.fill=c?y:M,p.querySelector("text").style.fill=c?"#fff":y});let n=i===e.length+1;s.tv.style.opacity=1,L(s.tv,!0),s.tv.querySelector("rect").style.fill=n?C:M;let r=i>=1&&i<=e.length?e[i-1]:n?{t:"Surveillance et ma\xEEtrise",k:t.tk}:null;L(s.box,!!r,{dy:12}),r&&(s.boxT.textContent=r.t,s.chips.forEach((a,l)=>{a.textContent=r.k[l]?"\u2022 "+r.k[l]:""}))}}}function tt(t){let e=t.groups;return{steps:[{t:"6 temps, 5 groupes de processus",d:t.intro},...e.map(s=>({t:`${s.n} \xB7 ${s.t}`,d:s.d})),{t:"Ce que le chef de projet doit retenir",d:t.outro}],build(s){let i={cols:[]};return D(s,"Les groupes de processus du management de projet"),x("rect",{x:20,y:100,width:520,height:10,rx:5,fill:C},s),e.forEach((n,r)=>{let a=20+r*87,l=k(s,a+43,70);x("rect",{x:-41,y:-34,width:82,height:68,rx:10,fill:M,stroke:y,"stroke-width":1.6,class:"tr"},l),j(l,0,-17,n.t,{size:10.5,color:y,weight:800,n:12}),j(l,0,10,n.sub,{size:7.6,color:T,weight:500,n:19});let c=k(s,a+43,105);x("circle",{r:11,fill:C,stroke:"#fff","stroke-width":2},c),j(c,0,0,String(n.n),{size:11,color:"#fff",weight:800});let p=k(s,a+43,128);n.items.forEach((u,o)=>j(p,0,8+o*24,u,{size:8.6,color:y,weight:500,n:17})),i.cols.push({c:l,dot:c,it:p})}),i},update(s,i){s.cols.forEach((n,r)=>{let a=i===r+1,l=i===0||i>e.length;L(n.c,!0),L(n.dot,!0),L(n.it,i>=r+1&&i<=e.length?a:i>e.length,{dy:8}),n.c.style.opacity=l||a?1:.35,n.dot.style.opacity=l||a?1:.35;let c=n.c.querySelector("rect");c.style.fill=a?y:M,n.c.querySelectorAll("text").forEach((p,u)=>p.style.fill=a?"#fff":u?T:y)})}}}function it(t){let e=t.branches;return{steps:[{t:"Le projet complet \xE0 la racine",d:t.d0},{t:"Un premier niveau de livrables",d:t.d1},...e.map(s=>({t:s.t,d:s.d})),{t:"Un d\xE9coupage vivant",d:t.last}],build(s){let i={br:[],kids:[]};return i.root=K(s,280,45,{w:190,h:42,text:t.root,size:14,fill:y,stroke:y,color:"#fff"}),i.lines=k(s,0,0),i.lines.__h={x:0,y:0},e.forEach((n,r)=>{let a=70+r*140;x("path",{d:`M 280 66 C 280 90, ${a} 80, ${a} 108`,fill:"none",stroke:Z,"stroke-width":2},i.lines),i.br.push(K(s,a,126,{w:124,h:36,text:n.t,size:11.5,fill:M,stroke:[C,_,"#37479c",B][r]})),i.kids.push(n.k.map((l,c)=>K(s,a,170+c*30,{w:128,h:25,text:l,size:9.2,fill:"#fff",stroke:"#b8bdcf",r:6})))}),i.more=K(s,280,385,{w:300,h:30,text:"La piscine ? Le garage ? Autre chose ?",size:12,fill:"#fff7e0",stroke:C}),i},update(s,i){L(s.root,!0),L(s.lines,i>=1),s.br.forEach((n,r)=>{L(n,i>=1,{d:r*.12}),n.style.opacity=i>=1?i===r+2||i<2||i>e.length+1?1:.55:0}),s.kids.forEach((n,r)=>n.forEach((a,l)=>{L(a,i>=r+2,{d:l*.06,dy:-8}),a.style.opacity=i>=r+2?i===r+2||i>e.length+1?1:.5:0})),L(s.more,i>=e.length+2)}}}function st(t){let e=t.items,s=e.length;return{steps:e.map(i=>({t:i.t,d:i.d})),build(i){let n={c:[]};D(i,t.title);let r=k(i,280,215);return x("circle",{r:62,fill:"#fff",stroke:Z,"stroke-width":3},r),j(r,0,0,t.center,{size:13,color:y,weight:800,n:12}),L(r,!0),e.forEach((a,l)=>{let c=-Math.PI/2+l*(2*Math.PI/s),p=280+Math.cos(c)*130,u=215+Math.sin(c)*120;n.c.push(K(i,p,u,{w:130,h:54,text:a.t,size:12.5,fill:M,stroke:re[l%6],n:16}))}),n},update(i,n){i.c.forEach((r,a)=>{L(r,a<=n,{dy:0});let l=r.querySelector("rect");l.style.fill=a===n?re[a%6]:M,r.querySelector("text").style.fill=a===n?"#fff":y,r.style.opacity=a<=n?a===n?1:.7:0})}}}function rt(){return{steps:[{t:"Une \xE9tape = un n\u0153ud",d:"On appelle \xE9tape le d\xE9but ou la fin d'une t\xE2che. On num\xE9rote les \xE9tapes et on indique, pour chacune, sa date au plus t\xF4t et sa date au plus tard."},{t:"Date au plus t\xF4t",d:"On cumule les dur\xE9es des t\xE2ches vers la droite. Quand deux t\xE2ches convergent, on choisit la plus grande valeur (max)."},{t:"Date au plus tard",d:"On d\xE9compte les dur\xE9es vers la gauche. Quand deux valeurs sont possibles, on choisit la plus petite (min)."},{t:"Marge libre",d:"Retard que peut prendre une t\xE2che sans retarder le d\xE9but au plus t\xF4t des t\xE2ches suivantes. ML = fin au plus t\xF4t \u2212 d\xE9but au plus t\xF4t \u2212 dur\xE9e."},{t:"Marge totale",d:"Retard que peut prendre une t\xE2che sans retarder le projet. MT = fin au plus tard \u2212 d\xE9but au plus t\xF4t \u2212 dur\xE9e. Chemin critique : marge nulle."}],build(t){let e={};return D(t,"Anatomie du r\xE9seau PERT"),e.node=k(t,110,200),x("circle",{r:62,fill:"#fff",stroke:y,"stroke-width":3},e.node),x("line",{x1:-62,y1:0,x2:62,y2:0,stroke:y,"stroke-width":2},e.node),x("line",{x1:0,y1:0,x2:0,y2:62,stroke:y,"stroke-width":2},e.node),j(e.node,0,-30,"n\xB0 4",{size:18,color:y,weight:800}),e.early=j(e.node,-31,31,"50",{size:17,color:_,weight:800}),e.late=j(e.node,31,31,"70",{size:17,color:B,weight:800}),e.nl=k(t,110,290),j(e.nl,0,0,"n\xB0 de l'\xE9tape",{size:10.5,color:T}),e.el=k(t,40,290),j(e.el,0,14,"au plus t\xF4t",{size:10.5,color:_,weight:700}),e.ll=k(t,180,290),j(e.ll,0,14,"au plus tard",{size:10.5,color:B,weight:700}),e.fw=k(t,390,130),x("rect",{x:-150,y:-34,width:300,height:68,rx:12,fill:"#e8f6ee",stroke:_},e.fw),j(e.fw,0,-10,"Plus t\xF4t : on avance, on garde le MAX",{size:12,color:"#1d6b43",weight:700}),j(e.fw,0,14,"ex. 0 \u2192 +30 \u2192 30 \u2192 +90 \u2192 120",{size:11,color:T}),e.bw=k(t,390,215),x("rect",{x:-150,y:-34,width:300,height:68,rx:12,fill:"#fdeaee",stroke:B},e.bw),j(e.bw,0,-10,"Plus tard : on recule, on garde le MIN",{size:12,color:B,weight:700}),j(e.bw,0,14,"ex. 220 \u2192 \u221210 \u2192 210 \u2192 \u221260 \u2192 150",{size:11,color:T}),e.ml=k(t,390,300),x("rect",{x:-150,y:-34,width:300,height:68,rx:12,fill:"#fff",stroke:C,"stroke-width":2},e.ml),e.mlT1=j(e.ml,0,-10,"",{size:11.5,color:y,weight:700}),e.mlT2=j(e.ml,0,14,"",{size:10.5,color:T}),e},update(t,e){L(t.node,!0),["nl","el","ll"].forEach(s=>L(t[s],e===0,{dy:0})),L(t.fw,e>=1&&e<3,{dx:20,dy:0}),L(t.bw,e>=2&&e<3,{dx:20,dy:0}),L(t.fw,e===1||e===2,{dx:20,dy:0}),L(t.bw,e===2,{dx:20,dy:0}),L(t.ml,e>=3,{dx:20,dy:0}),t.mlT1.textContent=e===3?"ML = Fin t\xF4t \u2212 D\xE9but t\xF4t \u2212 Dur\xE9e":"MT = Fin tard \u2212 D\xE9but t\xF4t \u2212 Dur\xE9e",t.mlT2.textContent=e===3?"ne d\xE9cale aucune t\xE2che suivante":"ne d\xE9cale pas la fin du projet",t.early.style.opacity=e===2?.4:1,t.late.style.opacity=e===1?.35:1}}}function nt(t){return Se({...t,layout:"col"})}var ne={seq:Se,timeline:Xe,barsPct:Ze,lifecycle:et,groups:tt,wbs:it,cycle:st,pertAnatomy:rt,definitions:nt};function J(t,e,s){let i=document.createElement(t);return e&&(i.className=e),s!==void 0&&(i.innerHTML=s),i}function Te(){}var I=t=>Math.round(t*100)/100===Math.round(t)?Math.round(t).toLocaleString("fr-FR").replace(/ /g," "):(Math.round(t*100)/100).toLocaleString("fr-FR");function w(t,e){t.classList.add("dom-visual");let s=J("div",e);return t.appendChild(s),{wrap:s,api:{dispose:()=>{t.innerHTML="",t.classList.remove("dom-visual")},resize:Te}}}function oe(t,e,s,i){let n=null,r=a=>{t.querySelectorAll(".chip.sel").forEach(l=>l.classList.remove("sel")),n=n===a?null:a,n&&a.classList.add("sel")};e.forEach(a=>{a.draggable=!0,a.addEventListener("dragstart",l=>{l.dataTransfer.setData("text/plain",a.dataset.i),r(a),n=a}),a.addEventListener("click",l=>{l.stopPropagation(),r(a)})}),s.forEach(a=>{let l=c=>{c&&(a.querySelector(".zone-body, .zone-list")?a.querySelector(".zone-body, .zone-list").appendChild(c):a.appendChild(c),c.classList.remove("sel"),n=null,i(c,a))};a.addEventListener("dragover",c=>c.preventDefault()),a.addEventListener("drop",c=>{c.preventDefault(),l(e.find(p=>p.dataset.i===c.dataTransfer.getData("text/plain")))}),a.addEventListener("click",()=>l(n))})}function at(t,e,{onInfo:s}){let{wrap:i,api:n}=w(t,"ap-wrap");i.innerHTML='<div class="ap-grid"></div><div class="ap-detail"><b>Choisissez un acteur</b><span>Cliquez une carte pour lire sa d\xE9finition (terminologie PMI du cours).</span></div>';let r=i.querySelector(".ap-grid"),a=i.querySelector(".ap-detail");return e.actors.forEach((l,c)=>{let p=J("button","ap-card",`<span class="ap-ico">${l.ico}</span><span>${l.n}</span>`);p.addEventListener("click",()=>{r.querySelectorAll(".ap-card").forEach(u=>u.classList.remove("on")),p.classList.add("on"),a.innerHTML=`<b>${l.n}</b><span>${l.d}</span>`,s(l.n,l.short)}),r.appendChild(p)}),s("Les acteurs du projet","10 acteurs \xE0 distinguer : cliquez chacun d'eux pour lire sa d\xE9finition."),n}function ot(t,e,{onInfo:s}){let{wrap:i,api:n}=w(t,"gs-wrap");i.innerHTML=`
    <div class="gs-zones">
      <div class="gs-zone" data-z="gestion"><div class="gs-h">La GESTION<small>niveau op\xE9rationnel \u2014 aide \xE0 la d\xE9cision</small></div><div class="zone-list"></div></div>
      <div class="gs-zone" data-z="direction"><div class="gs-h">La DIRECTION<small>niveau strat\xE9gique \u2014 d\xE9cision</small></div><div class="zone-list"></div></div>
    </div>
    <div class="gs-tray"></div><div class="gs-score"></div>`;let r=i.querySelector(".gs-tray"),a=i.querySelector(".gs-score"),c=e.items.map((o,d)=>({...o,i:d})).sort((o,d)=>(o.t.length*7+o.i*13)%5-(d.t.length*7+d.i*13)%5).map(o=>{let d=J("button","chip",o.t);return d.dataset.i=o.i,d.__z=o.z,r.appendChild(d),d}),p=0,u=0;return oe(i,c,[...i.querySelectorAll(".gs-zone")],(o,d)=>{let m=d.dataset.z===o.__z;o.classList.toggle("good",m),o.classList.toggle("bad",!m),p=c.filter(f=>f.classList.contains("good")).length,u=c.filter(f=>f.parentElement.classList.contains("zone-list")).length,a.textContent=`${p} bien class\xE9(s) sur ${u} plac\xE9(s) \u2014 ${c.length} \xE9l\xE9ments au total`,s(m?"Bien class\xE9":"\xC0 revoir",m?`\xAB ${o.textContent} \xBB rel\xE8ve bien de la ${d.dataset.z==="gestion"?"GESTION (op\xE9rationnel)":"DIRECTION (strat\xE9gique)"}.`:`\xAB ${o.textContent} \xBB ne rel\xE8ve pas de ce niveau : essayez l'autre colonne.`)}),s("Gestion ou Direction ?","S\xE9lectionnez un \xE9l\xE9ment puis cliquez une colonne (ou glissez-le) : 13 \xE9l\xE9ments \xE0 classer."),n}function lt(t,e,{onInfo:s}){let{wrap:i,api:n}=w(t,"sh-wrap");i.innerHTML=`
    <div class="sh-axes"><span class="sh-yl">Pouvoir \u25B2</span>
    <div class="sh-grid">
      <div class="sh-z" data-z="satisfaire"><div class="zone-body"></div><i>Satisfaire</i></div>
      <div class="sh-z" data-z="manager"><div class="zone-body"></div><i>Manager de pr\xE8s</i></div>
      <div class="sh-z" data-z="surveiller"><div class="zone-body"></div><i>Surveiller</i></div>
      <div class="sh-z" data-z="informer"><div class="zone-body"></div><i>Informer</i></div>
    </div><span class="sh-xl">Int\xE9r\xEAt \u25B6</span></div>
    <div class="gs-tray"></div>`;let r=i.querySelector(".gs-tray"),a=e.stakeholders.map((c,p)=>{let u=J("button","chip",c.t);return u.dataset.i=p,r.appendChild(u),u}),l={satisfaire:"Pouvoir \xE9lev\xE9, int\xE9r\xEAt faible : \xE0 satisfaire.",manager:"Pouvoir et int\xE9r\xEAt \xE9lev\xE9s : \xE0 manager de pr\xE8s.",surveiller:"Pouvoir et int\xE9r\xEAt faibles : \xE0 surveiller.",informer:"Pouvoir faible, int\xE9r\xEAt \xE9lev\xE9 : \xE0 informer."};return oe(i,a,[...i.querySelectorAll(".sh-z")],(c,p)=>{let u=e.stakeholders[+c.dataset.i];s(`${u.t} \u2192 ${p.dataset.z}`,`${l[p.dataset.z]} ${u.z===p.dataset.z?"C'est la proposition du cours.":"Proposition du cours : "+u.z+"."}`),c.classList.toggle("good",u.z===p.dataset.z),c.classList.toggle("bad",u.z!==p.dataset.z)}),s("Quelle strat\xE9gie par partie prenante ?","Placez chaque partie prenante de la famille Khadra selon son pouvoir et son int\xE9r\xEAt."),n}function ut(t,e,{onInfo:s}){let{wrap:i,api:n}=w(t,"ra-wrap"),r=["","R","A","C","I","S"],a=e.tasks.map(()=>e.roles.map(()=>0));i.innerHTML=`<div class="ra-legend">${e.legend.map(u=>`<span><b>${u[0]}</b> ${u[1]}</span>`).join("")}</div><div class="ra-scroll"><table class="ra-table"></table></div><div class="ra-check"></div>`;let l=i.querySelector(".ra-table"),c=i.querySelector(".ra-check");function p(){l.innerHTML=`<tr><th>T\xE2che (WBS)</th>${e.roles.map(o=>`<th>${o}</th>`).join("")}<th></th></tr>`+e.tasks.map((o,d)=>{let m=a[d].map(q=>r[q]),f=m.filter(q=>q==="A").length,b=m.filter(q=>q==="R").length,v=f===1&&b>=1,h=f===0?"il manque un A":f>1?"un seul A":b===0?"il manque un R":"\u2713";return`<tr><td class="ra-t">${o}</td>${a[d].map((q,V)=>`<td><button class="ra-c ra-${r[q]||"x"}" data-i="${d}" data-j="${V}">${r[q]||"\xB7"}</button></td>`).join("")}<td class="ra-s ${v?"ok":""}">${h}</td></tr>`}).join("");let u=e.tasks.every((o,d)=>a[d].filter(m=>r[m]==="A").length===1&&a[d].some(m=>r[m]==="R"));c.textContent=u?"\u2713 Matrice coh\xE9rente : chaque t\xE2che a exactement un A (responsable final) et au moins un R.":"R\xE8gle : pour chaque t\xE2che, un seul A (celui qui r\xE9pond du r\xE9sultat) et au moins un R (celui qui r\xE9alise).",c.className="ra-check"+(u?" ok":"")}return l.addEventListener("click",u=>{let o=u.target.closest(".ra-c");if(!o)return;let d=+o.dataset.i,m=+o.dataset.j;a[d][m]=(a[d][m]+1)%r.length,p();let f=r[a[d][m]],b=e.legend.find(v=>v[0]===f);b&&s(`${e.roles[m]} = ${f}`,`${b[1]}`)}),p(),s("Construisez la matrice RACI","Cliquez une case pour parcourir R \u2192 A \u2192 C \u2192 I \u2192 S. Chaque t\xE2che doit avoir un seul A et au moins un R."),n}function ct(t,e,{onInfo:s}){let{wrap:i,api:n}=w(t,"pc-wrap"),r=e.tasks.map(o=>({...o,d:o.d}));i.innerHTML='<div class="pc-scroll"><table class="pc-table"></table></div><div class="pc-gantt"></div><div class="pc-res"></div>';let a=i.querySelector(".pc-table"),l=i.querySelector(".pc-gantt"),c=i.querySelector(".pc-res");function p(){let o=Object.fromEntries(r.map(v=>[v.n,v])),d=[],m={},f=v=>{m[v]||(m[v]=1,o[v].pre.forEach(f),d.push(v))};r.forEach(v=>f(v.n)),d.forEach(v=>{let h=o[v];h.es=Math.max(0,...h.pre.map(q=>o[q].ef)),h.ef=h.es+h.d});let b=Math.max(...r.map(v=>v.ef));return r.forEach(v=>{v.suc=r.filter(h=>h.pre.includes(v.n)).map(h=>h.n)}),[...d].reverse().forEach(v=>{let h=o[v];h.lf=h.suc.length?Math.min(...h.suc.map(q=>o[q].ls)):b,h.ls=h.lf-h.d}),r.forEach(v=>{v.mt=v.ls-v.es,v.ml=(v.suc.length?Math.min(...v.suc.map(h=>o[h].es)):b)-v.ef,v.crit=v.mt===0}),b}function u(){let o=p();a.innerHTML="<tr><th>T\xE2che</th><th>Dur\xE9e</th><th>Ant\xE9r.</th><th>D\xE9but t\xF4t</th><th>Fin t\xF4t</th><th>D\xE9but tard</th><th>Fin tard</th><th>M. libre</th><th>M. totale</th></tr>"+r.map(d=>`<tr class="${d.crit?"crit":""}"><td><b>${d.n}</b> <small>${d.l}</small></td><td><input type="number" min="1" max="999" value="${d.d}" data-n="${d.n}"></td><td>${d.pre.join(", ")||"\u2013"}</td><td>${d.es}</td><td>${d.ef}</td><td>${d.ls}</td><td>${d.lf}</td><td>${d.ml}</td><td><b>${d.mt}</b></td></tr>`).join(""),l.innerHTML=`<div class="pc-g-head"><span>0</span><span>${Math.round(o/2)}</span><span>${o} min</span></div>`+r.map(d=>`<div class="pc-g-row"><label>${d.n}</label><div class="pc-g-track"><i class="${d.crit?"crit":""}" style="left:${d.es/o*100}%;width:${Math.max(1.2,d.d/o*100)}%"></i>${d.mt>0?`<u style="left:${d.ef/o*100}%;width:${d.mt/o*100}%"></u>`:""}</div></div>`).join(""),c.innerHTML=`Dur\xE9e du projet : <b>${o} min</b> \xB7 Chemin critique : <b>${r.filter(d=>d.crit).map(d=>d.n).join(" \u2013 ")}</b>`}return a.addEventListener("input",o=>{let d=o.target.closest("input");if(!d)return;let m=r.find(h=>h.n===d.dataset.n),f=Math.max(1,Math.min(999,+d.value||1));m.d=f;let b=d.selectionStart;u();let v=a.querySelector(`input[data-n="${m.n}"]`);if(v){v.focus();try{v.setSelectionRange(b,b)}catch{}}s("Recalcul instantan\xE9",`La dur\xE9e de ${m.n} passe \xE0 ${f} min : les dates au plus t\xF4t/au plus tard, les marges et le chemin critique sont recalcul\xE9s.`)}),u(),s("Exercice : pr\xE9parer un repas","Modifiez une dur\xE9e : le chemin critique (en rouge) peut changer. Marge totale nulle = t\xE2che critique."),n}function dt(t,e,{onInfo:s}){let{wrap:i,api:n}=w(t,"cc-wrap");i.innerHTML=`
    <div class="cc-tabs">${e.types.map((c,p)=>`<button data-i="${p}">${c.t}</button>`).join("")}</div>
    <div class="cc-body"></div>`;let r=i.querySelector(".cc-body"),a=i.querySelectorAll(".cc-tabs button");function l(c){a.forEach((u,o)=>u.classList.toggle("on",o===c));let p=e.types[c];if(c===0){r.innerHTML=`<p class="cc-p">${p.d}</p>
        <label>Dur\xE9e (jours) <input id="c1" type="range" min="5" max="60" value="30"><b id="v1"></b></label>
        <label>Affectation (%) <input id="c2" type="range" min="25" max="200" step="25" value="100"><b id="v2"></b></label>
        <label>Taux horaire (TND/h) <input id="c3" type="range" min="40" max="80" step="5" value="60"><b id="v3"></b></label>
        <div class="cc-f" id="f"></div>`;let u=()=>{let o=+r.querySelector("#c1").value,d=+r.querySelector("#c2").value,m=+r.querySelector("#c3").value;r.querySelector("#v1").textContent=o+" j",r.querySelector("#v2").textContent=d+" %",r.querySelector("#v3").textContent=m;let f=o*8*d/100;r.querySelector("#f").innerHTML=`${o} j \xD7 8 h \xD7 ${d} % = <b>${I(f)} h</b><br>${I(f)} h \xD7 ${m} TND/h = <b class="big">${I(f*m)} TND</b><small>Dur\xE9e \u2191 = co\xFBt \u2191 (t\xE2che D du cas : 30 j \u2192 14 400 TND)</small>`};r.querySelectorAll("input").forEach(o=>o.addEventListener("input",u)),u()}else if(c===1){r.innerHTML=`<p class="cc-p">${p.d}</p>
        <label>Quantit\xE9 de kits <input id="c1" type="range" min="10" max="200" step="10" value="40"><b id="v1"></b></label>
        <label>Prix unitaire (TND/kit) <input id="c2" type="range" min="15" max="60" step="5" value="35"><b id="v2"></b></label>
        <label>Dur\xE9e de la t\xE2che (jours) <input id="c3" type="range" min="1" max="20" value="5"><b id="v3"></b></label>
        <div class="cc-f" id="f"></div>`;let u=()=>{let o=+r.querySelector("#c1").value,d=+r.querySelector("#c2").value,m=+r.querySelector("#c3").value;r.querySelector("#v1").textContent=o,r.querySelector("#v2").textContent=d,r.querySelector("#v3").textContent=m+" j",r.querySelector("#f").innerHTML=`${o} kits \xD7 ${d} TND = <b class="big">${I(o*d)} TND</b><small>Modifiez la dur\xE9e (${m} j) : le co\xFBt ne bouge pas. Cas : 40 kits \xD7 35 = 1 400 TND.</small>`};r.querySelectorAll("input").forEach(o=>o.addEventListener("input",u)),u()}else{r.innerHTML=`<p class="cc-p">${p.d}</p>
        <label>Dur\xE9e de la t\xE2che I (jours) <input id="c1" type="range" min="5" max="60" value="15"><b id="v1"></b></label>
        <div class="cc-f" id="f"></div>`;let u=()=>{let o=+r.querySelector("#c1").value;r.querySelector("#v1").textContent=o+" j",r.querySelector("#f").innerHTML=`Forfait de la t\xE2che = <b class="big">6 000 TND</b><small>Quelle que soit la dur\xE9e (${o} j) : la prime d'assurance reste de 6 000 TND.</small>`};r.querySelectorAll("input").forEach(o=>o.addEventListener("input",u)),u()}s(p.t,p.info)}return a.forEach((c,p)=>c.addEventListener("click",()=>l(p))),l(0),n}function pt(t,e,{onInfo:s}){let{wrap:i,api:n}=w(t,"bm-wrap"),r=e.rows.map(u=>({...u}));i.innerHTML='<div class="bm-scroll"><table class="bm-table"></table></div><div class="bm-ph"></div><button class="bm-reset">\u21BA Valeurs du cours</button>';let a=i.querySelector(".bm-table"),l=i.querySelector(".bm-ph"),c=u=>r.reduce((o,d)=>o+(+d[u]||0),0);function p(){a.innerHTML="<tr><th>T\xE2che (WBS)</th><th>Travail</th><th>Consom.</th><th>Fixe</th><th>Total</th></tr>"+r.map((o,d)=>`<tr><td>${o.t}</td>${["w","c","f"].map(m=>`<td><input type="number" min="0" data-i="${d}" data-k="${m}" value="${o[m]}"></td>`).join("")}<td><b>${I(o.w+o.c+o.f)}</b></td></tr>`).join("")+`<tr class="tot"><td>Total</td><td>${I(c("w"))}</td><td>${I(c("c"))}</td><td>${I(c("f"))}</td><td><b>${I(c("w")+c("c")+c("f"))}</b></td></tr>`;let u=c("w")+c("c")+c("f");l.innerHTML=`<div class="bm-total">Budget total : <b>${I(u)} TND</b></div>`+e.phases.map(o=>`<div class="bm-pr"><span>${o.t}</span><div><i style="width:${o.v/157100*100}%"></i></div><b>${I(o.v)}</b></div>`).join("")}return a.addEventListener("input",u=>{let o=u.target.closest("input");if(!o)return;r[+o.dataset.i][o.dataset.k]=Math.max(0,+o.value||0);let d=o.selectionStart;p();let m=a.querySelector(`input[data-i="${o.dataset.i}"][data-k="${o.dataset.k}"]`);if(m){m.focus();try{m.setSelectionRange(d,d)}catch{}}s("Budget recalcul\xE9","Total t\xE2che = travail + consommable + co\xFBt fixe ; budget du projet = somme des t\xE2ches.")}),i.querySelector(".bm-reset").addEventListener("click",()=>{e.rows.forEach((u,o)=>Object.assign(r[o],u)),p()}),p(),s("WBS \xD7 RBS = budget","Chaque case croise une t\xE2che (WBS) et un type de ressource (RBS). Modifiez un montant et regardez le total."),n}function mt(t,e,{onInfo:s}){let{wrap:i,api:n}=w(t,"rk-wrap"),r=["Faible","Moyen","Significatif"],a=(b,v)=>{let h=(b+v)/2;return h<2?0:h<3?1:2},l=2,c=2;i.innerHTML=`<div class="rk-ex"></div>
    <div class="rk-sel"><label>Probabilit\xE9 <select class="rk-p">${e.p.map((b,v)=>`<option value="${v+1}">${v+1} \xB7 ${b.v}</option>`).join("")}</select></label>
    <label>Impact <select class="rk-i">${e.i.map((b,v)=>`<option value="${v+1}">${v+1} \xB7 ${b.v}</option>`).join("")}</select></label></div>
    <div class="rk-grid"></div><div class="rk-res"></div>`;let p=i.querySelector(".rk-grid"),u=i.querySelector(".rk-res"),o=i.querySelector(".rk-p"),d=i.querySelector(".rk-i"),m=i.querySelector(".rk-ex");p.innerHTML="<span></span>"+[1,2,3,4].map(b=>`<b class="rk-h">P${b}</b>`).join(""),[4,3,2,1].forEach(b=>{p.insertAdjacentHTML("beforeend",`<b class="rk-h rk-l">Impact ${b}</b>`),[1,2,3,4].forEach(v=>p.insertAdjacentHTML("beforeend",`<button class="rk-c rk-v${a(v,b)}" data-p="${v}" data-i="${b}">${r[a(v,b)]}</button>`))}),m.innerHTML="<span>Exemples du Project Book :</span>"+e.examples.map((b,v)=>`<button class="chip" data-k="${v}">${b.t}</button>`).join("");function f(b){o.value=l,d.value=c;let v=(l+c)/2,h=a(l,c);p.querySelectorAll(".rk-c").forEach(q=>q.classList.toggle("on",+q.dataset.p===l&&+q.dataset.i===c)),u.innerHTML=`<div class="rk-calc">Niveau = (P + I) / 2 = (${l} + ${c}) / 2 = <b>${String(v).replace(".",",")}</b> \u2192 <b class="rk-lv rk-v${h}">${r[h]}</b></div>${b||""}`,s(`Probabilit\xE9 ${l} \xD7 impact ${c}`,`${e.p[l-1].d} \u2014 ${e.i[c-1].d} Niveau ${r[h]} : ${e.advice[h]}`)}return o.addEventListener("change",()=>{l=+o.value,f()}),d.addEventListener("change",()=>{c=+d.value,f()}),p.addEventListener("click",b=>{let v=b.target.closest(".rk-c");v&&(l=+v.dataset.p,c=+v.dataset.i,f())}),m.addEventListener("click",b=>{let v=b.target.closest(".chip");if(!v)return;let h=e.examples[+v.dataset.k];m.querySelectorAll(".chip").forEach(q=>q.classList.remove("sel")),v.classList.add("sel"),l=h.p,c=h.i,f(`<div class="rk-row"><b>${h.r}</b> \u2014 ${h.a}<small>Propri\xE9taire : ${h.o}</small></div>`)}),f(),n}function vt(t,e,{onInfo:s}){let{wrap:i,api:n}=w(t,"gs-wrap");i.innerHTML=`<div class="cm-head">${e.head}</div><div class="cm-zones">${e.sections.map(p=>`<div class="gs-zone cm-z" data-z="${p.k}"><div class="gs-h">${p.t}<small>${p.sub}</small></div><div class="zone-list"></div></div>`).join("")}</div><div class="gs-tray"></div><div class="gs-score"></div>`;let r=i.querySelector(".gs-tray"),a=i.querySelector(".gs-score"),l=e.items.map((p,u)=>{let o=J("button","chip",p.t);return o.dataset.i=u,r.appendChild(o),o}),c=()=>{let p=l.filter(o=>o.classList.contains("good")).length,u=l.filter(o=>o.classList.contains("good")||o.classList.contains("bad")).length;a.textContent=`${p} / ${l.length} bien plac\xE9s${u===l.length&&p===l.length?" \u2014 la charte Khadra tient dans le mod\xE8le du Project Book.":""}`};return oe(i,l,[...i.querySelectorAll(".cm-z")],(p,u)=>{let o=e.items[+p.dataset.i],d=o.z===u.dataset.z;p.classList.toggle("good",d),p.classList.toggle("bad",!d),s(`${o.t} \u2192 section ${u.dataset.z}`,d?o.why:`Pas tout \xE0 fait. ${o.why}`),c()}),a.textContent=`0 / ${l.length} bien plac\xE9s`,s("O\xF9 va chaque \xE9l\xE9ment ?","Placez les 8 rubriques de la charte Khadra dans les 5 sections du mod\xE8le du Project Book."),n}function ft(t,e,{onInfo:s}){let{wrap:i,api:n}=w(t,"sh-wrap"),r={},a=[...e.interest,...e.power];a.forEach(u=>r[u.k]=!1),i.innerHTML=`<div class="ss-pre"><span>Profils exemples :</span>${e.presets.map((u,o)=>`<button class="chip" data-k="${o}">${u.t}</button>`).join("")}</div>
    <div class="ss-cols">
      <div class="ss-col"><div class="ss-h">Int\xE9r\xEAt <em class="ss-iv"></em></div><div class="ss-bar"><i class="ss-ib"></i><u></u></div>${e.interest.map(u=>l(u)).join("")}</div>
      <div class="ss-col"><div class="ss-h">Pouvoir <em class="ss-pv"></em></div><div class="ss-bar"><i class="ss-pb"></i><u></u></div>${e.power.map(u=>l(u)).join("")}</div>
    </div><div class="ss-res"></div>`;function l(u){return`<div class="ss-q" data-k="${u.k}"><span>${u.q}<small>${u.w} % si \xAB ${u.yes?"Oui":"Non"} \xBB</small></span><span class="ss-sw"><button data-v="1">Oui</button><button data-v="0">Non</button></span></div>`}let c=u=>u.reduce((o,d)=>o+(r[d.k]===d.yes?d.w:0),0);function p(u){a.forEach(h=>{i.querySelector(`.ss-q[data-k="${h.k}"]`).querySelectorAll("button").forEach(V=>V.classList.toggle("on",V.dataset.v==="1"===r[h.k]))});let o=c(e.interest),d=c(e.power),m=o>50,f=d>50;i.querySelector(".ss-iv").textContent=`${o} % \xB7 ${m?"\xC9lev\xE9":"Faible"}`,i.querySelector(".ss-pv").textContent=`${d} % \xB7 ${f?"\xC9lev\xE9":"Faible"}`,i.querySelector(".ss-ib").style.width=o+"%",i.querySelector(".ss-pb").style.width=d+"%";let b=f?m?"manager":"satisfaire":m?"informer":"surveiller",v=e.strat[b];i.querySelector(".ss-res").innerHTML=`<b>${v.t}</b> \u2014 ${v.d}${u?`<small>${u}</small>`:""}`,s(`Int\xE9r\xEAt ${o} % \xB7 pouvoir ${d} %`,`Seuil du mod\xE8le : 0\u201350 % = Faible, 51\u2013100 % = \xC9lev\xE9. Strat\xE9gie : ${v.t.toLowerCase()}.`)}return i.addEventListener("click",u=>{let o=u.target.closest(".ss-sw button");if(o){r[o.closest(".ss-q").dataset.k]=o.dataset.v==="1",i.querySelectorAll(".ss-pre .chip").forEach(f=>f.classList.remove("sel")),p();return}let d=u.target.closest(".ss-pre .chip");if(!d)return;let m=e.presets[+d.dataset.k];i.querySelectorAll(".ss-pre .chip").forEach(f=>f.classList.remove("sel")),d.classList.add("sel"),a.forEach(f=>r[f.k]=m.yes.includes(f.k)),p(m.n)}),p(),n}function bt(t,e,{onInfo:s}){let{wrap:i,api:n}=w(t,"cc-wrap");i.innerHTML=`<div class="sm-t">1 \xB7 Quelle formulation est un objectif SMART ?</div><div class="sm-opts">${e.options.map((d,m)=>`<button class="sm-o" data-k="${m}">${d.t}</button>`).join("")}</div>
    <div class="sm-crit"></div>
    <div class="sm-t">2 \xB7 Suivre l'avancement</div>
    <div class="sm-calc"><label>Initiale <input class="sm-a" type="number" value="${e.calc.a}"></label><label>Cible <input class="sm-b" type="number" value="${e.calc.b}"></label><label>Actuelle <input class="sm-c" type="number" value="${e.calc.c}"></label></div>
    <div class="sm-bar"><i></i></div><div class="sm-out"></div>`;let r=i.querySelector(".sm-crit");i.querySelector(".sm-opts").addEventListener("click",d=>{let m=d.target.closest(".sm-o");if(!m)return;let f=e.options[+m.dataset.k];i.querySelectorAll(".sm-o").forEach(b=>b.classList.remove("on")),m.classList.add("on"),r.innerHTML=e.criteria.map((b,v)=>`<div class="sm-c ${f.f[v]?"ok":"ko"}"><b>${b.l}</b> ${f.f[v]?"\u2713":"\u2717"}<small>${b.d}</small></div>`).join("")+`<div class="sm-v">${f.f.every(Boolean)?"Objectif SMART : les 5 crit\xE8res sont remplis.":f.why}</div>`,s(f.f.every(Boolean)?"Objectif SMART":"Objectif \xE0 reformuler",f.why)});let a=i.querySelector(".sm-a"),l=i.querySelector(".sm-b"),c=i.querySelector(".sm-c"),p=i.querySelector(".sm-out"),u=i.querySelector(".sm-bar i");function o(){let d=parseFloat(a.value),m=parseFloat(l.value),f=parseFloat(c.value);if([d,m,f].some(isNaN)||d===m){p.textContent="Saisissez trois valeurs, avec une cible diff\xE9rente de la valeur initiale.",u.style.width="0";return}let b=Math.max(0,Math.min(100,(f-d)/(m-d)*100));u.style.width=b+"%",p.innerHTML=`Avancement = (actuelle \u2212 initiale) / (cible \u2212 initiale) = (${f} \u2212 ${d}) / (${m} \u2212 ${d}) = <b>${(Math.round(b*10)/10).toString().replace(".",",")} %</b>`,s("Avancement d'un objectif",`${e.calc.note} Ici : ${Math.round(b)} % du chemin parcouru.`)}return[a,l,c].forEach(d=>d.addEventListener("input",o)),o(),s("Objectifs SMART","Choisissez une formulation : les cinq crit\xE8res s'affichent. Puis testez le calcul d'avancement."),n}function ht(t,e,{onInfo:s}){let{wrap:i,api:n}=w(t,"wc-wrap");i.innerHTML=`<div class="wc-card"><div class="wc-ico">\u25B6</div><h3>${e.title}</h3><p>${e.text}</p>
    <ul>${e.parts.map(c=>`<li><b>${c.t}</b> ${c.d}</li>`).join("")}</ul>
    <button class="wc-go">Ouvrir l'atelier en plein \xE9cran</button><a class="wc-new" href="${e.src}" target="_blank" rel="noopener">ou dans un nouvel onglet</a></div>`;let r=null,a=()=>{r&&(r.remove(),r=null,document.removeEventListener("keydown",l,!0))},l=c=>{c.key==="Escape"&&a()};return i.querySelector(".wc-go").addEventListener("click",()=>{a(),r=J("div","wc-ov",`<div class="wc-bar"><b>${e.title}</b><button class="wc-x">Fermer \u2715</button></div><iframe src="${e.src}" title="${e.title}"></iframe>`),document.body.appendChild(r),r.querySelector(".wc-x").addEventListener("click",a),document.addEventListener("keydown",l,!0),s("Atelier ouvert","Utilisez les fl\xE8ches du clavier ou les boutons Pr\xE9c\xE9dent / Suivant, puis le mode exercice.")}),s(e.title,"Cliquez sur le bouton pour d\xE9rouler les 76 \xE9tapes, du WBS au chemin critique."),{dispose:()=>{a(),n.dispose()},resize:Te}}var Ee={actors:at,gestionSort:ot,stakeholders:lt,raci:ut,pertCalc:ct,costCalc:dt,budget:pt,riskScore:mt,charteMap:vt,stakeScore:ft,smart:bt,wbsCpm:ht};Object.assign(Ee,window.__EXTRA_VIS||{});var F={toc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="14" y2="18"/></svg>',book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',help:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 2-3 4"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',chevLeft:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',chevRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>'};var ue=typeof window<"u"&&window.IHEC_ANALYTICS||{},gt=45e3,yt=15e3,qt=12,ce={course:"",part:""},te=[],de="",Ie="",S=null,ve=0,pe=0,$e=0,Ce=0,le=!1,jt=0,ae=()=>!1;function Me(t){let e=new Uint8Array(t);return(crypto||window.crypto).getRandomValues(e),[...e].map(s=>(s%36).toString(36)).join("")}function xt(t){try{return localStorage.getItem(t)}catch{return null}}function Lt(t,e){try{localStorage.setItem(t,e)}catch{}}function G(t,e={}){ae()&&(te.push({ts:new Date().toISOString(),course:ce.course,part:ce.part,uid:de,sid:Ie,type:t,spread:e.spread||S&&S.id||"",chapter:e.chapter||S&&S.chapter||"",label:(e.label||"").toString().slice(0,160),ok:e.ok===void 0||e.ok===null?"":e.ok?1:0,n:e.n===void 0?"":e.n,extra:e.extra?JSON.stringify(e.extra).slice(0,400):"",dev:window.innerWidth<800?"mobile":"desktop"}),te.length>=qt&&ee())}function ee(t){if(!ae()||!te.length)return;let e=JSON.stringify({events:te});te=[];try{if(t&&navigator.sendBeacon){navigator.sendBeacon(ue.endpoint,new Blob([e],{type:"text/plain"}));return}fetch(ue.endpoint,{method:"POST",mode:"no-cors",keepalive:!0,headers:{"Content-Type":"text/plain"},body:e}).catch(()=>{})}catch{}}function me(){let t=Date.now(),e=Math.min(t-pe,2e3);pe=t,document.visibilityState==="visible"&&t-ve<gt&&S&&(S.active+=e,$e+=e)}function we(){ve=Date.now()}function Pe(){S&&(me(),(S.active>0||S.clicks>0)&&G("page",{spread:S.id,chapter:S.chapter,label:S.title,n:Math.round(S.active/1e3),extra:{clicks:S.clicks,total:Math.round((Date.now()-S.t0)/1e3)}}),S=null)}var $={init(t){if(ce=t,!ae()||le)return;le=!0,de=xt("ihec-uid")||"u"+Me(9),Lt("ihec-uid",de),Ie="s"+Me(8),ve=pe=jt=Date.now(),["mousemove","keydown","touchstart","scroll","pointerdown"].forEach(s=>document.addEventListener(s,we,{passive:!0,capture:!0})),document.addEventListener("click",s=>{we(),Ce++,S&&S.clicks++},!0),setInterval(me,1e3),setInterval(()=>ee(),yt);let e=()=>{Pe(),G("session_end",{n:Math.round($e/1e3),extra:{clicks:Ce}}),ee(!0),le=!0};window.addEventListener("pagehide",e),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&(S&&me(),ee(!0))}),G("session_start",{spread:"",label:document.referrer?"ref":"direct"})},spread(t){ae()&&(Pe(),S={id:t.id,title:t.title||"",chapter:t.chapter||"",t0:Date.now(),active:0,clicks:0},G("view",{spread:t.id,chapter:t.chapter,label:t.title}))},answer(t){G("answer",{spread:t.id,chapter:t.chapter,label:t.q,ok:t.correct,n:t.attempt||1,extra:{kind:t.kind,choice:t.choice,choiceText:(t.choiceText||"").toString().slice(0,120)}})},tool(t,e){G("tool",{label:t,ok:e})},event(t,e){G(t,e||{})},flush:ee};$.init({course:"dev-mobile",part:"livre"});var Re="ihec-devmobile-book-progress-v1",P=[{type:"cover"},{type:"toc"}];O.forEach((t,e)=>{t.spreads.forEach((s,i)=>{P.push({type:"content",chapterIndex:e,spreadIndex:i,chapter:t,spread:s})})});var Ae=P.filter(t=>t.type==="content").length;function kt(){try{let t=localStorage.getItem(Re);if(t)return JSON.parse(t)}catch{}return{visited:[],checkpoints:{}}}function Be(){try{localStorage.setItem(Re,JSON.stringify(A))}catch{}}var A=kt();function De(t){A.visited.includes(t)||(A.visited.push(t),Be()),ze()}function ze(){let t=Ae?Math.round(A.visited.length/Ae*100):0;document.getElementById("progress-fill").style.width=t+"%",document.getElementById("progress-label").textContent=t+"% compl\xE9t\xE9",Mt()}var E=0,U=null;function He(){if(U&&U.dispose)try{U.dispose()}catch(t){console.warn(t)}U=null}function St(){return{left:`
      <div class="page-content theory" style="justify-content:center;align-items:center;">
        <div class="cover-wrap">
          <img class="cover-logo" src="logo-ihec.png" alt="IHEC Carthage">
          <h1>${W.title}</h1>
          <h2>${W.subtitle}</h2>
          <div class="cover-meta">${W.institution} \u2014 ${W.author}<br/>Ann\xE9e ${W.year}</div>
          <div class="cover-priv"></div>
          <button class="open-btn" id="btn-open-book">Ouvrir le livre</button>
        </div>
      </div>`,right:`
      <div class="page-content visual">
        <div class="visual-canvas-wrap">
          <div class="visual-stage" id="visual-stage"></div>
          <div class="visual-info" id="visual-info"></div>
        </div>
      </div>`}}function Tt(){return{left:`
      <div class="page-content theory">
        <div class="page-kicker">Sommaire</div>
        <div class="page-title">Table des mati\xE8res</div>
        <ul class="toc-list" id="toc-list-inline">${O.map((e,s)=>{let i=e.spreads.length,n=e.spreads.filter(r=>A.visited.includes(r.id)).length;return`<li data-chapter="${s}">
      <span class="num">${s+1}</span>
      <span>
        <span class="ch-title">${e.title}</span>
        <span class="ch-sub">${i} page${i>1?"s":""}</span>
      </span>
      <span class="toc-progress-dot ${n===i?"done":""}"></span>
    </li>`}).join("")}</ul>
      </div>`,right:`
      <div class="page-content visual">
        <div class="visual-canvas-wrap">
          <div class="visual-stage" id="visual-stage"></div>
          <div class="visual-info" id="visual-info"></div>
        </div>
      </div>`}}function Et(t){let{chapter:e,spread:s,chapterIndex:i,spreadIndex:n}=t,r=s.theory.map(l=>`<p class="theory-block">${l}</p>`).join(""),a=s.checkpoint?`<button class="checkpoint-btn" id="checkpoint-btn" data-done="${A.checkpoints[s.id]?"1":"0"}">
         ${A.checkpoints[s.id]?"\u2713 V\xE9rifi\xE9":"\u2713 V\xE9rifier ma compr\xE9hension"}
       </button>`:"";return{left:`
      <div class="page-content theory">
        <div class="page-kicker">${e.title} \xB7 ${n+1}/${e.spreads.length}</div>
        <div class="page-title">${s.pageTitle}</div>
        ${s.objective?`<div class="page-objective">\u{1F3AF} ${s.objective}</div>`:""}
        ${r}
        <div class="takeaway-box"><b>\xC0 retenir \u2014</b> ${s.takeaway}</div>
        ${a}
      </div>`,right:`
      <div class="page-content visual">
        <div class="visual-canvas-wrap">
          <div class="visual-stage" id="visual-stage"></div>
          <div class="visual-info" id="visual-info"></div>
        </div>
      </div>`}}function be(t){return t.type==="cover"?St():t.type==="toc"?Tt():Et(t)}function Ne(t){let e=document.getElementById("visual-stage"),s=document.getElementById("visual-info");if(!e)return;function i(p,u){s&&(s.innerHTML=`<b>${p}</b>${u}`)}let n=!0;function r(p,u){if(i(p,u),n)return;let o=String(p),d=/^(Bien class|Objectif SMART)/.test(o)?!0:/(À revoir|reformuler|Pas tout)/.test(o)||/Pas tout à fait/.test(String(u).slice(0,20))?!1:null;$.tool(o.replace(/<[^>]*>/g,""),d)}if(t.type==="cover"){let p=W.cover;U=se(e,ne.seq(p),{onInfo:i});return}if(t.type==="toc"){let p={title:"Votre parcours en "+O.length+" chapitres",layout:"grid",cols:2,items:O.map((u,o)=>({t:`${o+1}. ${u.title}`,sub:`${u.spreads.length} double${u.spreads.length>1?"s":""} page${u.spreads.length>1?"s":""}`,d:u.spreads.map(d=>d.pageTitle).join(" \xB7 ")}))};U=se(e,ne.seq(p),{onInfo:i});return}let a=t.spread.visual,l=ne[a.type],c=l?(p,u,o)=>se(p,l(u),o):Ee[a.type];if(!c){e.innerHTML='<div style="padding:20px;font-family:Inter,sans-serif;color:#999;">Visualisation indisponible.</div>';return}U=c(e,a.data,{onInfo:l?i:r}),n=!1}function Ct(t){let e=t.spread.checkpoint;if(!e)return;$.event("checkpoint_open",{spread:t.spread.id,chapter:t.chapter.title});let s=document.getElementById("page-right"),i=document.createElement("div");i.className="checkpoint-overlay",i.innerHTML=`
    <button class="checkpoint-close" id="cp-close">\u2715</button>
    <div class="tag">V\xE9rification rapide</div>
    <div class="quiz-q">${e.q}</div>
    <div id="cp-opts">
      ${e.options.map((n,r)=>`<button class="quiz-opt" data-i="${r}">${n}</button>`).join("")}
    </div>
    <div id="cp-explain" class="hidden"></div>
  `,s.appendChild(i),i.querySelector("#cp-close").addEventListener("click",()=>i.remove()),i.querySelectorAll(".quiz-opt").forEach(n=>{n.addEventListener("click",()=>{let r=+n.dataset.i;i.querySelectorAll(".quiz-opt").forEach((c,p)=>{c.disabled=!0,p===e.correct?c.classList.add("correct"):p===r&&c.classList.add("incorrect")});let a=i.querySelector("#cp-explain");a.className="quiz-explain",a.textContent=e.explanation,$.answer({kind:"checkpoint",id:t.spread.id,chapter:t.chapter.title,q:e.q,choice:r,choiceText:e.options[r],correct:r===e.correct}),A.checkpoints[t.spread.id]=!0,Be();let l=document.getElementById("checkpoint-btn");l&&(l.textContent="\u2713 V\xE9rifi\xE9",l.classList.add("done"))})})}function Oe(t){$.spread(t.type==="content"?{id:t.spread.id,title:t.spread.pageTitle,chapter:t.chapter.title}:{id:t.type,title:t.type==="cover"?"Couverture":"Sommaire",chapter:""})}function Fe(t){let e=P[t],s=be(e);document.getElementById("page-left").innerHTML=s.left,document.getElementById("page-right").innerHTML=s.right,He(),Ne(e),Ge(e),e.type==="content"&&De(e.spread.id),Oe(e),Ue(),ge()}function Ge(t){let e=document.getElementById("btn-open-book");if(e&&e.addEventListener("click",()=>H(2)),t.type==="toc"&&document.querySelectorAll("#toc-list-inline li").forEach(s=>{s.addEventListener("click",()=>{let i=+s.dataset.chapter,n=P.findIndex(r=>r.type==="content"&&r.chapterIndex===i);n>=0&&H(n)})}),t.type==="content"){document.querySelectorAll(".theory-block mark[data-term]").forEach(i=>{i.addEventListener("click",()=>Pt(i.dataset.term))});let s=document.getElementById("checkpoint-btn");s&&s.addEventListener("click",()=>Ct(t))}}var fe=!1;function H(t,{animate:e=!0}={}){if(t<0||t>=P.length||t===E||fe)return;let s=t>E?"next":"prev";if(!e){E=t,Fe(E);return}fe=!0;let i=document.getElementById("turn-page"),n=i.querySelector(".turn-face.front"),r=i.querySelector(".turn-face.back");if(s==="next"){n.innerHTML=document.getElementById("page-right").innerHTML;let l=P[t],c=be(l);r.innerHTML=c.left,document.getElementById("page-left").innerHTML=c.left,document.getElementById("page-right").innerHTML=c.right,i.style.transition="none",i.style.transform="rotateY(0deg)",i.offsetWidth,i.classList.add("flipping"),i.style.transition="",requestAnimationFrame(()=>{i.style.transform="rotateY(-180deg)"})}else{let l=P[t],c=be(l);n.innerHTML=document.getElementById("page-left").innerHTML,r.innerHTML=c.right,document.getElementById("page-left").innerHTML=c.left,document.getElementById("page-right").innerHTML=c.right,i.style.transition="none",i.style.transform="rotateY(-180deg)",i.offsetWidth,i.classList.add("flipping"),i.style.transition="",requestAnimationFrame(()=>{i.style.transform="rotateY(0deg)"})}let a=()=>{i.removeEventListener("transitionend",a),i.classList.remove("flipping"),i.style.transition="none",i.style.transform="rotateY(0deg)",n.innerHTML="",r.innerHTML="",E=t;let l=P[E];He(),Ne(l),Ge(l),l.type==="content"&&De(l.spread.id),Oe(l),Ue(),ge(),fe=!1};i.addEventListener("transitionend",a)}function Ue(){document.getElementById("nav-prev").toggleAttribute("disabled",E<=0),document.getElementById("nav-next").toggleAttribute("disabled",E>=P.length-1)}function Mt(){let t=document.getElementById("chapter-rail");t.innerHTML=O.map((e,s)=>`<div class="ch-dot ${e.spreads.every(n=>A.visited.includes(n.id))?"done":""}" data-chapter="${s}" title="${e.title}"></div>`).join(""),t.querySelectorAll(".ch-dot").forEach(e=>{e.addEventListener("click",()=>{let s=+e.dataset.chapter,i=P.findIndex(n=>n.type==="content"&&n.chapterIndex===s);i>=0&&H(i)})}),ge()}function ge(){let t=P[E];if(document.querySelectorAll(".ch-dot").forEach(e=>e.classList.remove("active")),t&&t.type==="content"){let e=document.querySelector(`.ch-dot[data-chapter="${t.chapterIndex}"]`);e&&e.classList.add("active")}}function ie(t){document.getElementById(t).classList.add("open")}function Qe(t){document.getElementById(t).classList.remove("open")}document.querySelectorAll("[data-close]").forEach(t=>{t.addEventListener("click",()=>Qe(t.dataset.close))});document.querySelectorAll(".modal-backdrop").forEach(t=>{t.addEventListener("click",e=>{e.target===t&&t.classList.remove("open")})});function wt(){let t=document.getElementById("toc-list");t.innerHTML=O.map((e,s)=>{let i=e.spreads.length,n=e.spreads.filter(r=>A.visited.includes(r.id)).length;return`<li data-chapter="${s}">
      <span class="num">${s+1}</span>
      <span><span class="ch-title">${e.title}</span><span class="ch-sub">${n}/${i} pages vues</span></span>
      <span class="toc-progress-dot ${n===i?"done":""}"></span>
    </li>`}).join(""),t.querySelectorAll("li").forEach(e=>{e.addEventListener("click",()=>{let s=+e.dataset.chapter,i=P.findIndex(n=>n.type==="content"&&n.chapterIndex===s);Qe("modal-toc"),i>=0&&H(i)})})}document.getElementById("btn-toc").addEventListener("click",()=>{wt(),ie("modal-toc")});function ye(t=""){let e=document.getElementById("glossary-list"),s=t.trim().toLowerCase(),i=N.filter(n=>!s||n.term.toLowerCase().includes(s)||n.def.toLowerCase().includes(s));e.innerHTML=i.map(n=>`<div class="glossary-item" id="gloss-${Ve(n.term)}"><b>${n.term}</b><span>${n.def}</span></div>`).join("")||'<div style="color:#999;font-size:.84rem;padding:14px 0;">Aucun terme trouv\xE9.</div>'}function Ve(t){return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-")}function Pt(t){$.event("glossary",{label:t}),ye(""),ie("modal-glossary"),document.getElementById("glossary-search").value="",requestAnimationFrame(()=>{let e=document.getElementById("gloss-"+Ve(t));e&&(e.scrollIntoView({block:"center"}),e.style.background="#eef0f8")})}document.getElementById("btn-glossary").addEventListener("click",()=>{ye(),ie("modal-glossary")});document.getElementById("glossary-search").addEventListener("input",t=>ye(t.target.value));var Q=0;function qe(){let t=N[Q];document.getElementById("flash-front").textContent=t.term,document.getElementById("flash-back").textContent=t.def,document.getElementById("flashcard").classList.remove("flipped"),document.getElementById("flash-progress").textContent=`${Q+1} / ${N.length}`}document.getElementById("btn-flash").addEventListener("click",()=>{Q=0,qe(),ie("modal-flash")});document.getElementById("flashcard").addEventListener("click",()=>document.getElementById("flashcard").classList.toggle("flipped"));document.getElementById("flash-prev").addEventListener("click",()=>{Q=(Q-1+N.length)%N.length,qe()});document.getElementById("flash-next").addEventListener("click",()=>{Q=(Q+1)%N.length,qe()});var z=0,Y=0;function he(){let t=document.getElementById("quiz-body");if(z>=R.length){let s=Math.round(Y/R.length*100);$.event("quiz_done",{spread:"quiz",chapter:"Quiz final",n:s,extra:{score:Y,total:R.length}}),t.innerHTML=`
      <div class="quiz-score">
        <div class="big">${Y} / ${R.length}</div>
        <p>${s}% de bonnes r\xE9ponses</p>
        <button class="quiz-next" id="quiz-restart">Recommencer le quiz</button>
      </div>`,document.getElementById("quiz-restart").addEventListener("click",()=>{z=0,Y=0,he()});return}let e=R[z];t.innerHTML=`
    <div class="quiz-progress">Question ${z+1} / ${R.length}</div>
    <div class="quiz-q">${e.q}</div>
    ${e.options.map((s,i)=>`<button class="quiz-opt" data-i="${i}">${s}</button>`).join("")}
    <div id="quiz-explain" class="hidden"></div>
  `,t.querySelectorAll(".quiz-opt").forEach(s=>{s.addEventListener("click",()=>{let i=+s.dataset.i;if(s.disabled)return;t.querySelectorAll(".quiz-opt").forEach((a,l)=>{a.disabled=!0,l===e.correct?a.classList.add("correct"):l===i&&a.classList.add("incorrect")}),i===e.correct&&Y++,$.answer({kind:"quiz",id:"quiz-"+(z+1),chapter:"Quiz final",q:e.q,choice:i,choiceText:e.options[i],correct:i===e.correct});let n=document.getElementById("quiz-explain");n.className="quiz-explain",n.textContent=e.explanation;let r=document.createElement("button");r.className="quiz-next",r.textContent=z===R.length-1?"Voir mon score":"Question suivante",r.addEventListener("click",()=>{z++,he()}),t.appendChild(r)})})}document.getElementById("btn-quiz").addEventListener("click",()=>{$.event("quiz_start",{spread:"quiz",chapter:"Quiz final"}),z=0,Y=0,he(),ie("modal-quiz")});document.getElementById("nav-prev").addEventListener("click",()=>H(E-1));document.getElementById("nav-next").addEventListener("click",()=>H(E+1));document.addEventListener("keydown",t=>{let e=document.querySelector(".modal-backdrop.open");if(e){t.key==="Escape"&&e.classList.remove("open");return}t.key==="ArrowRight"&&H(E+1),t.key==="ArrowLeft"&&H(E-1)});document.getElementById("btn-toc").innerHTML=F.toc;document.getElementById("btn-glossary").innerHTML=F.book;document.getElementById("btn-flash").innerHTML=F.layers;document.getElementById("btn-quiz").innerHTML=F.help;document.getElementById("nav-prev").innerHTML=F.chevLeft;document.getElementById("nav-next").innerHTML=F.chevRight;ze();Fe(0);})();
