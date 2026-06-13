# songho_version_distante
jeu de semaille pratique originellement chez les Ekang du cameroun. regroupe mathematique et loqique. dans cette version les joueur peuvent etre sur des site differents


RAPPORT DE PROJET : JEU DE SONGO – VERSION 2 (RÉSEAU DISTRIBUÉE SOUS XAMPP)
1. Principe et Fonctionnement du Jeu

La Version 2 fait évoluer le projet vers une architecture distribuée en réseau local (Client-Serveur). Elle permet à deux joueurs de s'affronter en temps réel depuis deux ordinateurs distincts connectés au même réseau (Wi-Fi ou Ethernet), en utilisant l'environnement XAMPP.

    Attribution des rôles : À l'ouverture de l'application, un menu déroulant (<select>) permet à chaque joueur de s'attribuer une identité ("Joueur SUD" sur le premier PC, "Joueur NORD" sur le second PC).

    Sécurité et contrôle des flux : Le système empêche un joueur d'interagir avec le plateau si ce n'est pas son tour, ou s'il tente de cliquer sur le camp adverse. L'application garantit ainsi l'intégrité de la partie à distance.

    Principe de synchronisation : Lorsqu'un joueur joue sur son écran, son action modifie l'état de la partie sur le serveur. Le second PC détecte automatiquement ce changement à distance et met à jour son propre affichage sans aucune action manuelle.

2. Algorithme de Synchronisation Distribuée

Pour faire communiquer les deux machines de façon transparente, l'application implémente un algorithme basé sur le Polling HTTP via des requêtes AJAX asynchrones :
Flux de l'action du joueur actif (Émission) :

    Le joueur effectue un coup valide sur sa machine → Le script JavaScript local calcule le semis.

    Une fois le coup calculé, le script appelle une fonction de sauvegarde (sauvegarderEtatPartie).

    Cette fonction effectue une requête HTTP en méthode POST vers le script serveur.php, en lui transmettant l'état complet du jeu encapsulé au format JSON (état des 14 cases, scores, tour actuel).

    Le serveur écrase le fichier centralisé partie.json avec ces nouvelles données.

Flux de la machine passive (Réception en temps réel) :

    Un processus d'écoute automatisé (setInterval) s'exécute en arrière-plan toutes les 1000 millisecondes (1 seconde) sur les deux machines.

    Il déclenche une requête HTTP silencieuse en méthode GET vers serveur.php pour lire le fichier partie.json.

    Condition de mise à jour : Si l'état récupéré depuis le serveur indique un changement de tour ou de plateau par rapport à la mémoire locale, le script réaffiche immédiatement le nouveau plateau à l'écran.

3. Organisation du Code et Architecture

L'architecture de la version réseau est décentralisée. Le projet quitte le répertoire personnel pour être déployé dans le répertoire de publication de XAMPP sous Linux (/opt/lampp/htdocs/songo/). La structure est découpée comme suit :

    songo.php (Interface Web Dynamique) : Ce fichier remplace le HTML pur. Il conserve le design et la structure d'origine (couleurs bisque, boutons imbriqués) mais intègre le bloc d'attribution de rôle (<div id="select-role-container">) permettant aux deux navigateurs de se différencier.

    songo.js (Moteur Client & Requêtes AJAX) : Il centralise la logique de calcul du jeu héritée de la version 1, à laquelle ont été greffées les fonctions réseau (technologie fetch ou XMLHttpRequest) pour envoyer (POST) et interroger (GET) l'état du serveur de manière asynchrone toutes les secondes.

    serveur.php (Le Cerveau Central - Script Backend) : Ce script s'exécute sur le serveur Apache de XAMPP. Il sert d'aiguillage : si on lui envoie des données, il utilise la fonction PHP file_put_contents() pour mettre à jour la partie ; si on l'interroge, il utilise file_get_contents() pour renvoyer l'état actuel.

    partie.json (Fichier de Persistance) : Ce fichier texte fait office de base de données ultra-légère. C'est l'unique source de vérité du jeu. C'est en lisant et en écrivant dans ce même fichier que les deux machines distantes partagent exactement la même réalité de jeu.
