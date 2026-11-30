/**
 * JemaChess i18n
 *
 * The UI is written in French and English in different places. This module
 * keeps a single FR <-> EN dictionary and translates the DOM at runtime, so the
 * whole interface follows the user's system language (or a manual choice).
 */

export type Lang = 'fr' | 'en';
export type LangPref = 'system' | 'fr' | 'en';

const LANG_KEY = 'jemachess-lang';

/** Every visible string, French first, English second. */
const PAIRS: ReadonlyArray<readonly [string, string]> = [
  // ── Settings ────────────────────────────────────────────────────────────
  ['Paramètres', 'Settings'],
  ['Apparence', 'Appearance'],
  ["Thème de l'interface", 'Interface theme'],
  [
    'Suit automatiquement le mode clair/sombre de Windows, ChromeOS, macOS ou Linux.',
    'Automatically follows the light/dark mode of Windows, ChromeOS, macOS or Linux.',
  ],
  ['Langue', 'Language'],
  ['Français', 'French'],
  ['Thème des pièces', 'Piece theme'],
  ['Classique', 'Classic'],
  ['Égyptien', 'Egyptian'],
  ['Grec', 'Greek'],
  ['Afficher les coordonnées', 'Show coordinates'],
  ["Afficher les lettres et chiffres sur l'échiquier", 'Show letters and numbers on the board'],
  ['Afficher les coups légaux', 'Show legal moves'],
  ['Mettre en surbrillance les coups possibles', 'Highlight possible moves'],
  ['Promotion automatique', 'Auto promotion'],
  ['Promouvoir automatiquement les pions en dame', 'Automatically promote pawns to a queen'],
  ['Son', 'Sound'],
  ['Effets sonores', 'Sound effects'],
  ['Jouer des sons pour les coups et événements', 'Play sounds for moves and events'],
  ['Système', 'System'],
  ['Clair', 'Light'],
  ['Sombre', 'Dark'],

  // ── Landing / menu ──────────────────────────────────────────────────────
  ['Jouer', 'Play'],
  ['Apprendre', 'Learn'],
  ['Jouer en ligne', 'Play online'],
  ['Jouer avec un ami', 'Play with a friend'],
  ["Jouer contre l'ordinateur", 'Play against the computer'],
  ["Jouer contre l'", 'Play against the '],
  ['ordinateur', 'computer'],
  ['Entrez votre pseudo', 'Enter your nickname'],
  ['Cliquez pour modifier votre pseudo', 'Click to edit your nickname'],
  [
    "ELO évolue en fonction de vos parties contre l'",
    'ELO changes based on your games against the ',
  ],
  ['Invité', 'Guest'],
  ['Toggle menu', 'Toggle menu'],
  ['Chess', 'Échecs'],
  ['Built with WebRTC for peer-to-peer gameplay', 'Built with WebRTC for peer-to-peer games'],
  ['Jouez aux échecs', 'Play chess'],
  ['Rejoignez des milliers d’utilisateurs de JemaChess', 'Join thousands of JemaChess players'],
  ["Rejoignez des milliers d'utilisateurs de JemaChess", 'Join thousands of JemaChess players'],
  ['Nouvelle partie', 'New game'],
  ["Contre l'IA", 'Against the AI'],
  ['4 niveaux de difficulté', '4 difficulty levels'],
  ['Avec un ami', 'With a friend'],
  ['Sur le même appareil', 'On the same device'],
  ['En ligne', 'Online'],
  ['Joueurs du monde entier', 'Players from around the world'],
  ['Mode Coach', 'Coach mode'],
  ['Avec indices et conseils', 'With hints and tips'],
  ['Parties', 'Games'],
  ['Coups', 'Moves'],
  ['Réglages', 'Settings'],
  ['Modifier le profil', 'Edit profile'],
  ['Pseudo', 'Nickname'],
  ['Votre pseudo sera sauvegardé localement', 'Your nickname will be saved locally'],
  ['Votre ELO', 'Your ELO'],
  ["L'ELO évolue en fonction de vos parties contre l'IA", 'ELO changes based on your games against the AI'],
  ['Annuler', 'Cancel'],
  ['Enregistrer', 'Save'],
  ['Développé par', 'Built by'],
  ['© 2025 • Open Source & Libre', '© 2025 • Open Source & Free'],

  // ── Lobby / online ──────────────────────────────────────────────────────
  ['Salle de jeu', 'Game room'],
  ['Créer une salle', 'Create a room'],
  ['Créer la salle', 'Create room'],
  ['Rejoindre une salle', 'Join a room'],
  ['Code de la salle', 'Room code'],
  ['Entrez le code (ex: abc123-def456...)', 'Enter the code (e.g. abc123-def456...)'],
  ['Votre nom', 'Your name'],
  ['Entrez votre nom', 'Enter your name'],
  ['Veuillez entrer votre nom', 'Please enter your name'],
  ['Veuillez entrer un code de salle', 'Please enter a room code'],
  ['Prêt', 'Ready'],
  ['Quitter', 'Leave'],
  ['Code copié !', 'Code copied!'],
  ['Code collé !', 'Code pasted!'],
  ['Échec de la copie', 'Copy failed'],
  ['Impossible de créer la salle', 'Could not create the room'],
  [
    'Impossible de rejoindre la salle. Vérifiez le code.',
    'Could not join the room. Check the code.',
  ],
  ['En attente...', 'Waiting...'],
  ['Adversaire connecté !', 'Opponent connected!'],
  ['Adversaire déconnecté', 'Opponent disconnected'],

  // ── Game screen ─────────────────────────────────────────────────────────
  ['Blancs', 'White'],
  ['Noirs', 'Black'],
  ['Les Blancs', 'White'],
  ['Les Noirs', 'Black'],
  ['Abandonner', 'Resign'],
  ['Êtes-vous sûr de vouloir abandonner ?', 'Are you sure you want to resign?'],
  ['Changer le thème des pièces', 'Change the piece theme'],
  ['Retourner le plateau (F)', 'Flip the board (F)'],
  ['Plein écran', 'Fullscreen'],
  ['Quitter le plein écran', 'Exit fullscreen'],
  [
    'Mode Coach activé - Appuyez sur H pour les indices',
    'Coach mode on - press H for hints',
  ],

  // ── Game over ───────────────────────────────────────────────────────────
  ['Partie terminée', 'Game over'],
  ['Partie terminée !', 'Game over!'],
  ['Échec et Mat !', 'Checkmate!'],
  [
    'Les Blancs gagnent - Le roi noir est capturé !',
    'White wins - the black king is captured!',
  ],
  [
    'Les Noirs gagnent - Le roi blanc est capturé !',
    'Black wins - the white king is captured!',
  ],
  ['Les Blancs ont abandonné', 'White resigned'],
  ['Les Noirs ont abandonné', 'Black resigned'],
  ['Les Blancs ont épuisé leur temps', 'White ran out of time'],
  ['Les Noirs ont épuisé leur temps', 'Black ran out of time'],
  ['Match nul', 'Draw'],
  ['Règle des 50 coups', 'Fifty-move rule'],
  ['Triple répétition de position', 'Threefold repetition'],
  ['Matériel insuffisant pour mater', 'Insufficient material'],
  ['Les joueurs ont accepté la nulle', 'Players agreed to a draw'],
  ['Temps écoulé', 'Time expired'],
  ['Aucun coup légal possible', 'No legal move available'],
  ['Aucune partie à revoir', 'No game to review'],

  // ── Toasts / status ─────────────────────────────────────────────────────
  ['Démarrage de la partie...', 'Starting the game...'],
  ['Paramètres enregistrés', 'Settings saved'],
  ['Partie restaurée !', 'Game restored!'],
  ['Nulle proposée', 'Draw offered'],
  ['Nulle refusée', 'Draw declined'],
  ['Revanche demandée', 'Rematch requested'],
  ['Connexion réussie !', 'Connected!'],
  ['Erreur de connexion', 'Connection error'],
  ['Erreur de synchronisation', 'Sync error'],
  ['Reconnexion échouée', 'Reconnection failed'],
  ['Reconnexion impossible - Nouvelle salle créée', 'Reconnection failed - new room created'],
  ['Tutoriel non disponible', 'Tutorial unavailable'],
  ['Actualités', 'News'],
  ['Création de tournoi - Bientôt disponible', 'Tournament creation - coming soon'],
  ['Inscription au tournoi - Bientôt disponible', 'Tournament registration - coming soon'],
  ['Aucun indice disponible', 'No hint available'],
  ["Coup rejeté par l'adversaire", 'Move rejected by the opponent'],
  ['Échec et mat ! Les Blancs gagnent !', 'Checkmate! White wins!'],
  ['Échec et mat ! Les Noirs gagnent !', 'Checkmate! Black wins!'],
  ['Les Blancs abandonnent. Les Noirs gagnent !', 'White resigns. Black wins!'],
  ['Les Noirs abandonnent. Les Blancs gagnent !', 'Black resigns. White wins!'],
  [
    'Temps écoulé pour les Blancs. Les Noirs gagnent !',
    'White ran out of time. Black wins!',
  ],
  [
    'Temps écoulé pour les Noirs. Les Blancs gagnent !',
    'Black ran out of time. White wins!',
  ],
  ['Pat ! La partie est nulle.', 'Stalemate! The game is a draw.'],
  ['Nulle par accord mutuel.', 'Draw by agreement.'],
  ['Nulle par matériel insuffisant.', 'Draw by insufficient material.'],
  ['Nulle par triple répétition.', 'Draw by threefold repetition.'],
  ['Nulle par la règle des 50 coups.', 'Draw by the fifty-move rule.'],
  ['Échec et mat !', 'Checkmate!'],
  ['Vous êtes hors ligne. Le jeu continue en mode local.', 'You are offline. The game continues locally.'],
  ['Vous êtes hors ligne. Le jeu fonctionne en mode local.', 'You are offline. The game works locally.'],
  ['Connexion rétablie', 'Back online'],
  ['Mise à jour disponible !', 'Update available!'],
  ['Mettre à jour', 'Update'],
  ['Mise à jour...', 'Updating...'],
  ['JemaChess est disponible hors ligne !', 'JemaChess is available offline!'],
  ['Erreur de chargement', 'Loading error'],
  ['Rafraîchir la page', 'Reload the page'],

  // ── Difficulty (component is in English) ────────────────────────────────
  // NOTE: these are [english, french]. They are listed in a dedicated array
  // below (EN_SOURCE_PAIRS) so the French->English map never treats an English
  // word as a French source (which created a Facile<->Easy cycle and crashed
  // the tab). The French-first duplicates live in the "Added 2026-11" block.
  ['Perfect for beginners. Makes occasional mistakes.', 'Parfait pour débuter. Fait parfois des erreurs.'],
  ['A balanced challenge. Plays solid moves.', 'Un défi équilibré. Joue des coups solides.'],
  ['Strong play. Finds tactical combinations.', 'Jeu solide. Trouve les combinaisons tactiques.'],
  ['Expert level. Deep calculation and strategy.', 'Niveau expert. Calcul et stratégie profonds.'],

  // ── Chat ────────────────────────────────────────────────────────────────
  ['Joueur', 'Player'],
  ['Adversaire', 'Opponent'],
  ['Réduire', 'Minimize'],
  ['Fermer', 'Close'],
  ['Connexion...', 'Connecting...'],
  ['Déconnecté', 'Disconnected'],
  ['Votre pseudo...', 'Your nickname...'],

  // ── Analysis / review (components are in English) ───────────────────────
  ['Analyze position', 'Analyser la position'],
  ['Analyzing...', 'Analyse...'],
  ['Ready', 'Prêt'],
  ['Analysis complete', 'Analyse terminée'],
  ['Close', 'Fermer'],
  ['Start', 'Début'],
  ['End', 'Fin'],
  ['Blunder', 'Gaffe'],
  ['Mistake', 'Erreur'],
  ['Inaccuracy', 'Imprécision'],
  ['Good', 'Bon'],
  ['Book', 'Théorie'],

  // ── Tutorial ────────────────────────────────────────────────────────────
  ['Les bases des échecs', 'Chess basics'],
  ['Introduction aux échecs', 'Introduction to chess'],
  ['Les Ouvertures', 'Openings'],
  ['Le Milieu de partie', 'Middlegame'],
  ['Finales Roi et Pion', 'King and pawn endgames'],
  ['Mats élémentaires', 'Basic mates'],
  ['Principes stratégiques', 'Strategic principles'],
  ['Apprenez les règles fondamentales et le mouvement des pièces', 'Learn the basic rules and how the pieces move'],
  ['Découvrez les débuts de partie les plus populaires', 'Discover the most popular openings'],
  ['Techniques essentielles pour conclure la partie', 'Essential techniques to finish the game'],
  ['Le Roi', 'The King'],
  ['La Dame', 'The Queen'],
  ['La Tour', 'The Rook'],
  ['Le Fou', 'The Bishop'],
  ['Le Cavalier', 'The Knight'],
  ['Le Pion', 'The Pawn'],
  ['Le Roque', 'Castling'],
  ['Le Clouage', 'The Pin'],
  ['La Défense Sicilienne', 'The Sicilian Defense'],
  ['La Partie Espagnole (Ruy Lopez)', 'The Spanish Game (Ruy Lopez)'],
  ['La Partie Italienne', 'The Italian Game'],
  ['Le Gambit Dame', "The Queen's Gambit"],
  ['Les Blancs jouent toujours en premier', 'White always moves first'],
  ['Roquez dans les 10-15 premiers coups', 'Castle within the first 10-15 moves'],
  ['Ne sortez pas votre dame trop tôt dans la partie', "Don't bring your queen out too early"],
  ['Protégez toujours votre dame', 'Always protect your queen'],
  ['La technique est plus importante que la créativité', 'Technique matters more than creativity'],
  // ── Added 2026-11: full Learn/Tutorial, chat, lobby, toasts coverage ──
  ['Facile', 'Easy'],
  ['Moyen', 'Medium'],
  ['Difficile', 'Hard'],
  ['Maître', 'Master'],
  ['Choisir la difficulté', 'Choose difficulty'],
  ['Classement ~800', 'Rating ~800'],
  ['Classement ~1200', 'Rating ~1200'],
  ['Classement ~1600', 'Rating ~1600'],
  ['Classement ~2000', 'Rating ~2000'],
  ["Partie contre l'IA Facile", 'Game against the AI: Easy'],
  ["Partie contre l'IA Moyen", 'Game against the AI: Medium'],
  ["Partie contre l'IA Difficile", 'Game against the AI: Hard'],
  ["Partie contre l'IA Maître", 'Game against the AI: Master'],
  ['IA (Facile)', 'AI (Easy)'],
  ['IA (Moyen)', 'AI (Medium)'],
  ['IA (Difficile)', 'AI (Hard)'],
  ['IA (Maître)', 'AI (Master)'],
  ['Les bases', 'The basics'],
  ['Règles et mouvements des pièces', 'Rules and how the pieces move'],
  ['Ouvertures', 'Openings'],
  ['Débuts de partie populaires', 'Popular openings'],
  ['Milieu de partie', 'Middlegame'],
  ['Stratégies et tactiques', 'Strategy and tactics'],
  ['Finales', 'Endgames'],
  ['Techniques de fin de partie', 'Endgame techniques'],
  ['Chat Global', 'Global Chat'],
  ['Rejoindre le chat', 'Join the chat'],
  ['Entrez un pseudo pour rejoindre le chat global', 'Enter a nickname to join the global chat'],
  ['Rejoindre', 'Join'],
  ['Écrivez un message...', 'Write a message...'],
  ['Ouvrir le chat', 'Open chat'],
  ['Aucun message', 'No messages'],
  ['Créez une nouvelle partie et invitez un ami', 'Create a new game and invite a friend'],
  ['Rejoignez une partie avec un code de salle', 'Join a game with a room code'],
  ['Coller le code', 'Paste code'],
  ['Copier le code', 'Copy code'],
  ["Impossible d'accéder au presse-papiers", 'Could not access the clipboard'],
  ['Joueurs', 'Players'],
  ["En attente d'un adversaire...", 'Waiting for an opponent...'],
  ["Jouer contre l'IA", 'Play against the AI'],
  ["Jouer avec l'entraîneur", 'Play with the coach'],
  ['Relancer la partie', 'Restart game'],
  ['Abandon', 'Resignation'],
  ['Pat', 'Stalemate'],
  ["Impossible d'activer le plein écran", 'Could not enable fullscreen'],
  ['🔄 Partie en cours', '🔄 Game in progress'],
  ['Une partie en ligne a été interrompue.', 'An online game was interrupted.'],
  ['Adversaire:', 'Opponent:'],
  ['Vous jouez:', 'You play:'],
  ['Voulez-vous vous reconnecter ?', 'Do you want to reconnect?'],
  ['Reconnecter', 'Reconnect'],
  ['Reconnexion en cours...', 'Reconnecting...'],
  ['Vous', 'You'],
  ['Indices non disponibles', 'Hints unavailable'],
  ['Indice', 'Hint'],
  ["L'adversaire propose une nulle", 'Your opponent offers a draw'],
  ['Vous jouez les Blancs', 'You play White'],
  ['Vous jouez les Noirs', 'You play Black'],
  ['Temps écoulé ! Les Noirs gagnent !', "Time's up! Black wins!"],
  ['Temps écoulé ! Les Blancs gagnent !', "Time's up! White wins!"],
  ['Joueur 1', 'Player 1'],
  ['Joueur 2', 'Player 2'],
  ['Impossible de se connecter au serveur. Veuillez réessayer.', 'Could not connect to the server. Please try again.'],
  ['Délai de connexion dépassé', 'Connection timed out'],
  ['Impossible de rejoindre la salle', 'Could not join the room'],
  ['Délai de connexion au serveur dépassé', 'Server connection timed out'],
  ["Impossible de se connecter à l'hôte. La salle n'existe peut-être plus.", 'Could not connect to the host. The room may no longer exist.'],
  ['Déconnecté du serveur de signalisation', 'Disconnected from the signaling server'],
  ['Les Finales', 'The Endgames'],
  ['Stratégies et tactiques pour dominer le jeu', 'Strategy and tactics to dominate the game'],
  ["Principes d'ouverture", 'Opening principles'],
  ['Introduction aux tactiques', 'Introduction to tactics'],
  ['La Fourchette', 'The Fork'],
  ["L'attaque sur le roi", 'Attacking the king'],
  ['Introduction aux finales', 'Introduction to endgames'],
  ['Finales de Tours', 'Rook endgames'],
  ['💡 Conseils', '💡 Tips'],
  ['Précédent', 'Previous'],
  ['Suivant', 'Next'],
  ['La dame blanche se place sur une case blanche, la dame noire sur une case noire', 'The white queen starts on a light square, the black queen on a dark square'],
  ['Chaque partie commence avec la même position initiale', 'Every game starts with the same initial position'],
  ['Les échecs sont un jeu de stratégie pour deux joueurs qui se joue sur un échiquier de 64 cases (8x8).', 'Chess is a strategy game for two players played on a board of 64 squares (8x8).'],
  ['Chaque joueur commence avec', 'Each player starts with'],
  ['16 pièces', '16 pieces'],
  ["L'objectif est de mettre le roi adverse en", 'The goal is to put the enemy king in'],
  ['échec et mat', 'checkmate'],
  [", c'est-à-dire dans une position où il est attaqué et ne peut pas s'échapper.", ', that is, in a position where it is attacked and cannot escape.'],
  ['1 Roi (♔/♚)', '1 King (♔/♚)'],
  ['1 Dame (♕/♛)', '1 Queen (♕/♛)'],
  ['2 Tours (♖/♜)', '2 Rooks (♖/♜)'],
  ['2 Fous (♗/♝)', '2 Bishops (♗/♝)'],
  ['2 Cavaliers (♘/♞)', '2 Knights (♘/♞)'],
  ['8 Pions (♙/♟)', '8 Pawns (♙/♟)'],
  ['Mouvement :', 'Movement:'],
  ['Règles spéciales :', 'Special rules:'],
  ['Règle spéciale :', 'Special rule:'],
  ['Valeur :', 'Value:'],
  ['pion', 'pawn'],
  ['Le', 'The'],
  ['La', 'The'],
  ['Les', 'The'],
  ["L'", 'The'],
  ['est la pièce la plus nombreuse mais aussi la plus faible.', 'is the most numerous but also the weakest piece.'],
  ["Avance d'une case vers l'avant", 'Moves one square forward'],
  ['Peut avancer de 2 cases lors de son premier mouvement', 'Can move 2 squares on its first move'],
  ["Capture en diagonale vers l'avant", 'Captures diagonally forward'],
  [': Un pion qui atteint la dernière rangée peut être promu en Dame, Tour, Fou ou Cavalier', ': A pawn that reaches the last rank can be promoted to a Queen, Rook, Bishop or Knight'],
  ['Prise en passant', 'En passant'],
  [": Capture spéciale possible juste après qu'un pion adverse ait avancé de 2 cases", ': Special capture possible just after an enemy pawn has advanced 2 squares'],
  ['Les pions ne peuvent jamais reculer', 'Pawns can never move backward'],
  ['Un pion bloqué par une pièce devant lui ne peut plus avancer', 'A pawn blocked by a piece in front of it can no longer advance'],
  ['La promotion en Dame est presque toujours le meilleur choix', 'Promoting to a queen is almost always the best choice'],
  ['cavalier', 'knight'],
  ['est la seule pièce qui peut sauter par-dessus les autres.', 'is the only piece that can jump over others.'],
  ['Se déplace en forme de "L" : 2 cases dans une direction + 1 case perpendiculaire', 'Moves in an "L" shape: 2 squares in one direction + 1 square perpendicular'],
  ['Peut sauter par-dessus toutes les pièces', 'Can jump over any piece'],
  ['Alterne toujours entre cases blanches et noires', 'Always alternates between light and dark squares'],
  ['Le cavalier vaut environ', 'The knight is worth about'],
  ['(équivalent à un fou ou 3 pions).', '(equivalent to a bishop or 3 pawns).'],
  ["Le cavalier est plus efficace au centre de l'échiquier", 'The knight is most effective in the center of the board'],
  ['Un cavalier en bord de plateau contrôle moins de cases', 'A knight on the edge of the board controls fewer squares'],
  ['Les cavaliers sont forts dans les positions fermées', 'Knights are strong in closed positions'],
  ['fou', 'bishop'],
  ["se déplace en diagonale sur n'importe quelle distance.", 'moves diagonally any distance.'],
  ['Se déplace en diagonale, autant de cases que souhaité', 'Moves diagonally, any number of squares'],
  ['Ne peut pas sauter par-dessus les autres pièces', 'Cannot jump over other pieces'],
  ['Reste toujours sur la même couleur de case', 'Always stays on the same square color'],
  ['Le fou vaut environ', 'The bishop is worth about'],
  ['. La paire de fous est souvent considérée comme un avantage.', '. The bishop pair is often considered an advantage.'],
  ['Chaque joueur a un fou sur cases blanches et un sur cases noires', 'Each player has one light-squared bishop and one dark-squared bishop'],
  ['Les fous sont plus forts dans les positions ouvertes', 'Bishops are stronger in open positions'],
  ['La paire de fous peut être très puissante en finale', 'The bishop pair can be very powerful in the endgame'],
  ['tour', 'rook'],
  ['est une pièce majeure très puissante.', 'is a very powerful major piece.'],
  ['Se déplace horizontalement ou verticalement', 'Moves horizontally or vertically'],
  ["Peut parcourir n'importe quelle distance", 'Can travel any distance'],
  ['La tour vaut environ', 'The rook is worth about'],
  ['Les tours sont plus efficaces sur les colonnes ouvertes', 'Rooks are most effective on open files'],
  ['Connectez vos tours (placez-les sur la même rangée ou colonne)', 'Connect your rooks (place them on the same rank or file)'],
  ['Les tours sont très puissantes en finale', 'Rooks are very powerful in the endgame'],
  ['dame', 'queen'],
  ['est la pièce la plus puissante du jeu.', 'is the most powerful piece in the game.'],
  ['Combine les mouvements de la tour et du fou', 'Combines the moves of the rook and the bishop'],
  ['Se déplace horizontalement, verticalement et en diagonale', 'Moves horizontally, vertically and diagonally'],
  ['La dame vaut environ', 'The queen is worth about'],
  ['La dame est excellente pour créer des menaces multiples', 'The queen is excellent at creating multiple threats'],
  ['roi', 'king'],
  ['est la pièce la plus importante - si vous le perdez, vous perdez la partie !', 'is the most important piece - if you lose it, you lose the game!'],
  ["Se déplace d'une seule case dans n'importe quelle direction", 'Moves a single square in any direction'],
  ['Ne peut jamais se mettre en échec', 'Can never move into check'],
  ['Échec', 'Check'],
  [': Le roi est attaqué', ': The king is attacked'],
  ['Échec et mat', 'Checkmate'],
  [": Le roi est attaqué et ne peut pas s'échapper", ': The king is attacked and cannot escape'],
  ['Roque', 'Castling'],
  [': Mouvement spécial avec une tour pour mettre le roi en sécurité', ': Special move with a rook to make the king safe'],
  ['Roquez tôt pour mettre votre roi en sécurité', 'Castle early to keep your king safe'],
  ['En finale, le roi devient une pièce active', 'In the endgame, the king becomes an active piece'],
  ['Ne laissez jamais votre roi exposé au centre', 'Never leave your king exposed in the center'],
  ['roque', 'castling'],
  ['est un mouvement spécial impliquant le roi et une tour.', 'is a special move involving the king and a rook.'],
  ['est un mouvement spécial qui permet de mettre le roi en sécurité tout en activant une tour.', 'is a special move that makes the king safe while activating a rook.'],
  ['Comment roquer :', 'How to castle:'],
  ['Petit roque (O-O)', 'Kingside castling (O-O)'],
  ['Grand roque (O-O-O)', 'Queenside castling (O-O-O)'],
  [': Le roi se déplace de 2 cases vers la tour côté roi', ': The king moves 2 squares toward the kingside rook'],
  [': Le roi se déplace de 2 cases vers la tour côté dame', ': The king moves 2 squares toward the queenside rook'],
  ['Conditions :', 'Conditions:'],
  ["Le roi et la tour n'ont jamais bougé", 'The king and the rook have never moved'],
  ['Aucune pièce entre le roi et la tour', 'No pieces between the king and the rook'],
  ["Le roi n'est pas en échec", 'The king is not in check'],
  ['Le roi ne traverse pas une case attaquée', 'The king does not cross an attacked square'],
  ['Roquez généralement côté roi (petit roque)', 'Usually castle kingside (short castling)'],
  ['Ne roquez pas vers une attaque adverse', 'Do not castle into an enemy attack'],
  ['premiers coups', 'first moves'],
  ["d'une partie sont cruciaux pour établir une bonne position.", 'of a game are crucial to establish a good position.'],
  ['Les 4 principes fondamentaux :', 'The 4 fundamental principles:'],
  ['Contrôlez le centre', 'Control the center'],
  ['- Les cases e4, d4, e5, d5 sont les plus importantes', '- The squares e4, d4, e5, d5 are the most important'],
  ['Développez vos pièces', 'Develop your pieces'],
  ['- Sortez cavaliers et fous rapidement', '- Bring out knights and bishops quickly'],
  ['Roquez tôt', 'Castle early'],
  ['- Mettez votre roi en sécurité', '- Make your king safe'],
  ['Connectez vos tours', 'Connect your rooks'],
  ['- Terminez le développement', '- Finish development'],
  ['Ne jouez pas la même pièce deux fois en ouverture', 'Do not move the same piece twice in the opening'],
  ['Ne sortez pas la dame trop tôt', 'Do not bring the queen out too early'],
  ['Développez les cavaliers avant les fous', 'Develop knights before bishops'],
  ['Coups :', 'Moves:'],
  ['Idées :', 'Ideas:'],
  ['Partie Italienne', 'Italian Game'],
  ["est l'une des ouvertures les plus anciennes et les plus instructives.", 'is one of the oldest and most instructive openings.'],
  ['Contrôle du centre avec e4', 'Control of the center with e4'],
  ['Développement rapide des pièces', 'Rapid development of the pieces'],
  ['Pression sur f7 (point faible noir)', "Pressure on f7 (Black's weak point)"],
  ['Idéale pour les débutants', 'Ideal for beginners'],
  ['Permet un jeu ouvert et tactique', 'Leads to open, tactical play'],
  ['Prépare le petit roque', 'Prepares kingside castling'],
  ['Partie Espagnole', 'Spanish Game'],
  ["est l'ouverture la plus jouée au plus haut niveau.", 'is the most played opening at the highest level.'],
  ['Pression sur le cavalier c6 qui défend e5', 'Pressure on the c6 knight that defends e5'],
  ['Préparation de d4 pour dominer le centre', 'Preparing d4 to dominate the center'],
  ['Jeu positionnel à long terme', 'Long-term positional play'],
  ['Ouverture très riche en théorie', 'An opening very rich in theory'],
  ['Favorise les Blancs à long terme', 'Favors White in the long run'],
  ['Nécessite une bonne compréhension positionnelle', 'Requires good positional understanding'],
  ['Défense Sicilienne', 'Sicilian Defense'],
  ['est la réponse la plus populaire à 1.e4.', 'is the most popular response to 1.e4.'],
  ['Déséquilibre immédiat de la position', 'Immediate imbalance in the position'],
  ["Contre-jeu sur l'aile dame", 'Counterplay on the queenside'],
  ['Lutte pour le contrôle de d4', 'Fight for control of d4'],
  ['Variantes principales :', 'Main variations:'],
  ['Ouverture combative et déséquilibrée', 'A combative, unbalanced opening'],
  ['Excellente pour jouer pour la victoire avec les Noirs', 'Excellent for playing for a win with Black'],
  ['Nécessite une bonne préparation théorique', 'Requires good theoretical preparation'],
  ['Gambit Dame', "Queen's Gambit"],
  ["est l'ouverture principale commençant par 1.d4.", 'is the main opening starting with 1.d4.'],
  ['Attaque le pion d5 pour gagner le centre', 'Attacks the d5 pawn to gain the center'],
  ["Ce n'est pas un vrai gambit (le pion peut être récupéré)", 'It is not a true gambit (the pawn can be recovered)'],
  ['Jeu positionnel et stratégique', 'Positional and strategic play'],
  ['Réponses noires :', 'Black responses:'],
  ['Accepté', 'Accepted'],
  ['Refusé', 'Declined'],
  ['Slave', 'Slav'],
  ['Ouverture solide et positionnelle', 'A solid, positional opening'],
  ['Populaire à tous les niveaux', 'Popular at all levels'],
  ['Mène souvent à des positions stratégiques complexes', 'Often leads to complex strategic positions'],
  ['tactiques', 'tactics'],
  ['sont des séquences de coups forcés qui gagnent du matériel ou créent un avantage.', 'are sequences of forced moves that win material or create an advantage.'],
  ['Motifs tactiques principaux :', 'Main tactical motifs:'],
  ['Fourchette', 'Fork'],
  [': Une pièce attaque deux cibles simultanément', ': One piece attacks two targets simultaneously'],
  ['Clouage', 'Pin'],
  [': Une pièce ne peut pas bouger car elle protège une pièce plus importante', ': A piece cannot move because it shields a more important piece'],
  ['Enfilade', 'Skewer'],
  [': Attaque sur une ligne avec une pièce importante devant', ': Attack along a line with an important piece in front'],
  ['Découverte', 'Discovered attack'],
  [": Une pièce bouge et révèle une attaque d'une autre pièce", ': A piece moves and reveals an attack from another piece'],
  ['Cherchez toujours les échecs, captures et menaces', 'Always look for checks, captures and threats'],
  ['Calculez les variantes forcées en premier', 'Calculate forced lines first'],
  ['Les tactiques naissent souvent de positions actives', 'Tactics often arise from active positions'],
  ['fourchette', 'fork'],
  ['est une attaque double où une pièce menace deux cibles ou plus.', 'is a double attack where one piece threatens two or more targets.'],
  ['Types de fourchettes :', 'Types of forks:'],
  ['Fourchette de cavalier', 'Knight fork'],
  [': La plus courante, le cavalier attaque deux pièces', ': The most common, the knight attacks two pieces'],
  ['Fourchette de pion', 'Pawn fork'],
  [': Un pion avance et attaque deux pièces', ': A pawn advances and attacks two pieces'],
  ['Fourchette royale', 'Royal fork'],
  [': Attaque simultanée du roi et de la dame', ': Simultaneous attack on the king and the queen'],
  ['Les cavaliers sont excellents pour les fourchettes', 'Knights are excellent at forks'],
  ['Cherchez les fourchettes après chaque coup adverse', 'Look for forks after every opponent move'],
  ['Une fourchette roi-dame est souvent décisive', 'A king-queen fork is often decisive'],
  ['clouage', 'pin'],
  ['immobilise une pièce qui protège une pièce plus importante derrière elle.', 'immobilizes a piece that shields a more important piece behind it.'],
  ['Types de clouages :', 'Types of pins:'],
  ['Clouage absolu', 'Absolute pin'],
  [': La pièce clouée protège le roi (mouvement illégal)', ': The pinned piece shields the king (illegal move)'],
  ['Clouage relatif', 'Relative pin'],
  [': La pièce clouée protège une pièce de valeur (mouvement possible mais désavantageux)', ': The pinned piece shields a valuable piece (move possible but disadvantageous)'],
  ['Pièces qui clouent :', 'Pieces that pin:'],
  ['Fous (en diagonale)', 'Bishops (diagonally)'],
  ['Tours (horizontalement/verticalement)', 'Rooks (horizontally/vertically)'],
  ['Dame (toutes directions)', 'Queen (all directions)'],
  ['Exploitez les clouages pour gagner du matériel', 'Exploit pins to win material'],
  ['Ajoutez de la pression sur les pièces clouées', 'Add pressure on pinned pieces'],
  ['Évitez de vous faire clouer en développant prudemment', 'Avoid getting pinned by developing carefully'],
  ['stratégie', 'strategy'],
  ["concerne les plans à long terme et l'amélioration de votre position.", 'concerns long-term plans and improving your position.'],
  ['Concepts stratégiques clés :', 'Key strategic concepts:'],
  ['Structure de pions', 'Pawn structure'],
  [': La disposition des pions détermine le caractère de la position', ': The pawn arrangement determines the character of the position'],
  ['Cases faibles', 'Weak squares'],
  [': Cases qui ne peuvent plus être défendues par des pions', ': Squares that can no longer be defended by pawns'],
  ['Colonnes ouvertes', 'Open files'],
  [': Colonnes sans pions, idéales pour les tours', ': Files without pawns, ideal for rooks'],
  ['Pièces actives vs passives', 'Active vs passive pieces'],
  [": Activez vos pièces, limitez celles de l'adversaire", ": Activate your pieces, restrict your opponent's"],
  ['Améliorez votre pire pièce', 'Improve your worst piece'],
  ['Créez des faiblesses dans le camp adverse', "Create weaknesses in the opponent's camp"],
  ['Coordonnez vos pièces vers un objectif commun', 'Coordinate your pieces toward a common goal'],
  ['attaque sur le roi', 'attack on the king'],
  ["est souvent l'objectif principal du milieu de partie.", 'is often the main goal of the middlegame.'],
  ['Conditions pour attaquer :', 'Conditions for attacking:'],
  ["Supériorité de pièces dans la zone d'attaque", 'Superiority of pieces in the attack zone'],
  ['Roi adverse mal protégé ou exposé', 'Enemy king poorly protected or exposed'],
  ['Colonnes ou diagonales ouvertes vers le roi', 'Open files or diagonals toward the king'],
  ["Techniques d'attaque :", 'Attacking techniques:'],
  ['Sacrifice pour ouvrir la position du roi', "Sacrifice to open up the king's position"],
  ['Accumulation de pièces autour du roi', 'Accumulation of pieces around the king'],
  ['Élimination des défenseurs', 'Eliminating the defenders'],
  ["N'attaquez que si vous avez un avantage de développement", 'Only attack if you have a development advantage'],
  ['Les roques opposés favorisent les attaques mutuelles', 'Opposite-side castling favors mutual attacks'],
  ['Gardez toujours un œil sur la défense de votre propre roi', 'Always keep an eye on the defense of your own king'],
  ['finale', 'endgame'],
  ["est la phase où il reste peu de pièces sur l'échiquier.", 'is the phase where few pieces remain on the board.'],
  ['Caractéristiques des finales :', 'Endgame characteristics:'],
  ['Le roi devient une pièce active', 'The king becomes an active piece'],
  ['Les pions deviennent très importants (promotion)', 'Pawns become very important (promotion)'],
  ['La précision est cruciale', 'Precision is crucial'],
  ['Principes généraux :', 'General principles:'],
  ['Activez votre roi', 'Activate your king'],
  ['Créez des pions passés', 'Create passed pawns'],
  ['Centralisez vos pièces', 'Centralize your pieces'],
  ['En finale, le roi est une pièce de combat', 'In the endgame, the king is a fighting piece'],
  ['Un pion passé peut décider de la partie', 'A passed pawn can decide the game'],
  ['Les finales', 'The endgames'],
  ['Roi et Pion contre Roi', 'King and Pawn vs King'],
  ['sont fondamentales à maîtriser.', 'are fundamental to master.'],
  ['Concepts clés :', 'Key concepts:'],
  ["L'opposition :", 'The opposition:'],
  [': Les rois face à face avec une case entre eux', ': The kings face to face with one square between them'],
  ["Le joueur qui n'a PAS le trait quand les rois sont en opposition a l'avantage.", 'The player who does NOT have the move when the kings are in opposition has the advantage.'],
  ['Cases clés', 'Key squares'],
  [': Cases que le roi doit atteindre pour gagner', ': Squares the king must reach to win'],
  ['Règle du carré', 'Rule of the square'],
  [': Détermine si un roi peut rattraper un pion', ': Determines whether a king can catch a pawn'],
  ["Maîtrisez l'opposition - c'est la clé des finales de pions", 'Master the opposition - it is the key to pawn endgames'],
  ['Utilisez la règle du carré pour calculer rapidement', 'Use the rule of the square to calculate quickly'],
  ['Le roi doit être devant son pion pour gagner', 'The king must be in front of its pawn to win'],
  ['finales de tours', 'rook endgames'],
  ['sont les plus fréquentes et les plus complexes.', 'are the most frequent and the most complex.'],
  ['Principes :', 'Principles:'],
  ['Tour active', 'Active rook'],
  [': Placez votre tour derrière les pions passés', ': Place your rook behind passed pawns'],
  ['7ème rangée', '7th rank'],
  [': Une tour sur la 7ème rangée est très puissante', ': A rook on the 7th rank is very powerful'],
  ['Roi actif', 'Active king'],
  [': Le roi doit participer activement', ': The king must participate actively'],
  ['Positions théoriques :', 'Theoretical positions:'],
  ['Position de Lucena', 'Lucena position'],
  [': Technique pour gagner avec Tour + Pion', ': Technique to win with Rook + Pawn'],
  ['Position de Philidor', 'Philidor position'],
  [': Technique de défense', ': Defensive technique'],
  ['Les finales de tours sont souvent nulles avec un bon jeu', 'Rook endgames are often drawn with good play'],
  ['Activité des pièces > matériel en finale de tours', 'Piece activity > material in rook endgames'],
  ['Apprenez Lucena et Philidor par cœur', 'Learn Lucena and Philidor by heart'],
  ['Savoir', 'Knowing how to'],
  ['mater avec peu de matériel', 'checkmate with little material'],
  ['est essentiel.', 'is essential.'],
  ['Mats à connaître :', 'Mates to know:'],
  ['Dame + Roi vs Roi', 'Queen + King vs King'],
  [": Technique de l'escalier", ': The staircase technique'],
  ['Tour + Roi vs Roi', 'Rook + King vs King'],
  [': Pousser le roi vers le bord', ': Push the king to the edge'],
  ['2 Fous + Roi vs Roi', '2 Bishops + King vs King'],
  [': Technique du triangle', ': The triangle technique'],
  ['Mats impossibles :', 'Impossible mates:'],
  ['Fou + Roi vs Roi (nulle)', 'Bishop + King vs King (draw)'],
  ['Cavalier + Roi vs Roi (nulle)', 'Knight + King vs King (draw)'],
  ['2 Cavaliers + Roi vs Roi (nulle, sauf erreur)', '2 Knights + King vs King (draw, unless a mistake)'],
  ["Pratiquez ces mats jusqu'à les faire automatiquement", 'Practice these mates until you can do them automatically'],
  ['Utilisez votre roi pour aider à mater', 'Use your king to help deliver mate'],
  ["Ne laissez pas le roi adverse s'échapper vers le centre", 'Do not let the enemy king escape toward the center'],
  ['Puzzle du jour', 'Daily puzzle'],
  ['Un nouveau défi chaque jour', 'A new challenge every day'],
  ['Tactiques', 'Tactics'],
  ['Améliorez vos combinaisons', 'Improve your combinations'],
  ['Maîtrisez les fins de partie', 'Master the endgame'],
  ['Mat en X coups', 'Mate in X moves'],
  ['Trouvez le mat forcé', 'Find the forced mate'],
  ['Puzzles résolus', 'Puzzles solved'],
  ['Classement Puzzle', 'Puzzle rating'],
  ['Taux de réussite', 'Success rate'],
  ['Regarder', 'Watch'],
  ['Parties en direct', 'Live games'],
  ['Regardez des parties en temps réel', 'Watch games in real time'],
  ['12 en cours', '12 in progress'],
  ['Top joueurs', 'Top players'],
  ['Suivez les meilleurs', 'Follow the best'],
  ['Tournois', 'Tournaments'],
  ['Compétitions en cours', 'Ongoing competitions'],
  ['Rediffusions', 'Replays'],
  ['Parties célèbres', 'Famous games'],
  ["Aujourd'hui", 'Today'],
  ['Bienvenue sur Chess Royale !', 'Welcome to Chess Royale!'],
  ["Découvrez notre nouvelle application d'échecs avec IA intégrée.", 'Discover our new chess app with built-in AI.'],
  ['Hier', 'Yesterday'],
  ['Nouveau mode Coach', 'New Coach mode'],
  ["Apprenez avec notre système d'indices intelligent.", 'Learn with our smart hint system.'],
  ['Cette semaine', 'This week'],
  ['Tournoi hebdomadaire', 'Weekly tournament'],
  ['Participez à notre tournoi chaque dimanche à 20h.', 'Join our tournament every Sunday at 8pm.'],
  ['Ce mois', 'This month'],
  ['Mise à jour des puzzles', 'Puzzle update'],
  ['Plus de 1000 nouveaux puzzles ajoutés !', 'Over 1000 new puzzles added!'],
  ['Joueur invité', 'Guest player'],
  ['Connectez-vous pour sauvegarder votre progression', 'Sign in to save your progress'],
  ['Amis', 'Friends'],
  ['0 ami en ligne', '0 friends online'],
  ['Rejoignez une communauté', 'Join a community'],
  ['0 nouveau message', '0 new messages'],
  ['Classement', 'Leaderboard'],
  ['Votre position mondiale', 'Your world ranking'],
  ['🔴 En cours', '🔴 In progress'],
  ['Tournoi du dimanche', 'Sunday tournament'],
  ['Blitz 3+0 • 24 joueurs', 'Blitz 3+0 • 24 players'],
  ['⏰ Dans 2h', '⏰ In 2h'],
  ['Tournoi Rapide', 'Rapid tournament'],
  ['Rapide 10+0 • 16 joueurs max', 'Rapid 10+0 • 16 players max'],
  ["S'inscrire", 'Register'],
  ['📅 Demain', '📅 Tomorrow'],
  ['Championnat mensuel', 'Monthly championship'],
  ['Classique 15+10 • 32 joueurs', 'Classical 15+10 • 32 players'],
  ['+ Créer un tournoi', '+ Create a tournament'],
  ['Classements', 'Rankings'],
  ['Mondial', 'World'],
];

/** [english, french] pairs for components written in English. EN->FR only. */
const EN_SOURCE_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ['Easy', 'Facile'],
  ['Medium', 'Moyen'],
  ['Hard', 'Difficile'],
  ['Master', 'Maître'],
];

/**
 * Build a one-way translation map while dropping any pair that would create a
 * translation cycle (A -> B when B -> A already exists).
 *
 * The dictionary mixes French-first and English-first entries (some components
 * were written in English), so a naive map ended up with both `Facile -> Easy`
 * and `Easy -> Facile`. The MutationObserver re-translates every text node it
 * writes, so such a cycle flipped a string back and forth forever: the main
 * thread locked up and the tab crashed when the difficulty modal opened.
 * Keeping the map acyclic makes translation idempotent and lets it settle.
 */
function buildTranslationMap(sourceIndex: 0 | 1): Map<string, string> {
  const map = new Map<string, string>();
  const targetIndex = (sourceIndex === 0 ? 1 : 0) as 0 | 1;
  const pairs: ReadonlyArray<readonly [string, string]> =
    sourceIndex === 1 ? [...PAIRS, ...EN_SOURCE_PAIRS] : PAIRS;
  for (const pair of pairs) {
    const source = pair[sourceIndex];
    const target = pair[targetIndex];
    if (!source || source === target) continue;
    // Skip if it would create a 2-cycle with a pair already registered.
    if (map.get(target) === source) continue;
    if (!map.has(source)) map.set(source, target);
  }
  return map;
}

const FR_TO_EN = buildTranslationMap(0);
const EN_TO_FR = buildTranslationMap(1);

/**
 * Interpolated messages (names, counts, codes) render as a single text node,
 * so exact-match pairs cannot cover them. These patterns translate the whole
 * node, preserving the dynamic part. Order matters: most specific first.
 */
const FR_TO_EN_PATTERNS: ReadonlyArray<readonly [RegExp, string]> = [
  [/^(\d+) en ligne$/, '$1 online'],
  [/^Vous avez rejoint le chat en tant que (.+)$/, 'You joined the chat as $1'],
  [/^Reconnecté en tant que (.+)$/, 'Reconnected as $1'],
  [/^(.+) a rejoint le chat$/, '$1 joined the chat'],
  [/^(.+) a quitté le chat$/, '$1 left the chat'],
  [/^Chat avec (.+)$/, 'Chat with $1'],
  [/^Salle créée ! Code: (.+)$/, 'Room created! Code: $1'],
  [/^Déconnecté : (.+)$/, 'Disconnected: $1'],
  [/^Erreur de connexion: (.+)$/, 'Connection error: $1'],
  [/^Chargement du puzzle (.+)\.\.\.$/, 'Loading puzzle $1...'],
  [/^Section (.+) - Bientôt disponible$/, 'Section $1 - coming soon'],
  [/^Partie contre l'IA (.+)$/, 'Game against the AI: $1'],
  [/^IA \((.+)\)$/, 'AI ($1)'],
];
const EN_TO_FR_PATTERNS: ReadonlyArray<readonly [RegExp, string]> = [
  [/^(\d+) online$/, '$1 en ligne'],
  [/^You joined the chat as (.+)$/, 'Vous avez rejoint le chat en tant que $1'],
  [/^Reconnected as (.+)$/, 'Reconnecté en tant que $1'],
  [/^(.+) joined the chat$/, '$1 a rejoint le chat'],
  [/^(.+) left the chat$/, '$1 a quitté le chat'],
  [/^Chat with (.+)$/, 'Chat avec $1'],
  [/^Room created! Code: (.+)$/, 'Salle créée ! Code: $1'],
  [/^Disconnected: (.+)$/, 'Déconnecté : $1'],
  [/^Connection error: (.+)$/, 'Erreur de connexion: $1'],
  [/^Loading puzzle (.+)\.\.\.$/, 'Chargement du puzzle $1...'],
  [/^Section (.+) - coming soon$/, 'Section $1 - Bientôt disponible'],
  [/^Game against the AI: (.+)$/, "Partie contre l'IA $1"],
  [/^AI \((.+)\)$/, 'IA ($1)'],
];

function readStoredPref(): LangPref {
  try {
    const value = localStorage.getItem(LANG_KEY);
    if (value === 'system' || value === 'fr' || value === 'en') return value;
  } catch {
    // storage unavailable
  }
  return 'system';
}

function systemLang(): Lang {
  const languages =
    typeof navigator !== 'undefined'
      ? navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language]
      : [];
  const first = (languages[0] || 'en').toLowerCase();
  return first.startsWith('fr') ? 'fr' : 'en';
}

export function getLangPref(): LangPref {
  return readStoredPref();
}

export function getLang(): Lang {
  const pref = readStoredPref();
  return pref === 'system' ? systemLang() : pref;
}

const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

/**
 * Translate a single string for the given language.
 * Exported for tests; returns null when nothing changes.
 */
export function translateForLang(value: string, lang: Lang): string | null {
  return translateText(value, lang === 'en' ? FR_TO_EN : EN_TO_FR);
}

function translateText(value: string, map: Map<string, string>): string | null {
  if (!value || !value.trim()) return null;
  const leading = value.match(/^\s*/)?.[0] ?? '';
  const trailing = value.match(/\s*$/)?.[0] ?? '';
  const core = value.trim();
  const target = map.get(core);
  if (target && target !== core && map.get(target) !== core) {
    return `${leading}${target}${trailing}`;
  }
  const patterns = map === FR_TO_EN ? FR_TO_EN_PATTERNS : EN_TO_FR_PATTERNS;
  for (const [pattern, replacement] of patterns) {
    if (pattern.test(core)) {
      const next = core.replace(pattern, replacement);
      // Guard: never return a result that translates straight back, which would
      // make the observer re-trigger itself in an endless loop.
      if (next !== core && map.get(next) !== core) return `${leading}${next}${trailing}`;
    }
  }
  return null;
}

function translateElementAttributes(element: Element, map: Map<string, string>): void {
  for (const attr of ATTRS) {
    const current = element.getAttribute(attr);
    if (!current) continue;
    const next = translateText(current, map);
    if (next !== null) element.setAttribute(attr, next);
  }
}

function translateTree(root: Node, map: Map<string, string>): void {
  if (root.nodeType === Node.TEXT_NODE) {
    const next = translateText(root.nodeValue ?? '', map);
    if (next !== null) root.nodeValue = next;
    return;
  }
  if (!(root instanceof Element)) return;

  const tag = root.tagName;
  if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE' || tag === 'PRE') return;

  translateElementAttributes(root, map);

  for (const child of Array.from(root.childNodes)) {
    translateTree(child, map);
  }
}

let observer: MutationObserver | null = null;
/** True while the observer itself mutates the DOM, to ignore self-triggered records. */
let applying = false;

/** Re-translates the whole document for the current language. */
export function retranslate(): void {
  const lang = getLang();
  document.documentElement.lang = lang;
  const map = lang === 'en' ? FR_TO_EN : EN_TO_FR;
  translateTree(document.body, map);
}

/** Applies the language preference, persists it and re-translates the DOM. */
export function setLangPref(pref: LangPref): void {
  try {
    localStorage.setItem(LANG_KEY, pref);
  } catch {
    // storage unavailable
  }
  retranslate();
}

/** Starts the observer that translates content rendered after boot. */
export function initI18n(): void {
  if (typeof document === 'undefined') return;
  retranslate();

  if (observer) observer.disconnect();
  observer = new MutationObserver((mutations) => {
    if (applying) return;
    const map = getLang() === 'en' ? FR_TO_EN : EN_TO_FR;
    applying = true;
    try {
      for (const mutation of mutations) {
        if (mutation.type === 'characterData') {
          if (mutation.target.nodeType === Node.TEXT_NODE) {
            const next = translateText(mutation.target.nodeValue ?? '', map);
            if (next !== null) mutation.target.nodeValue = next;
          }
          continue;
        }
        for (const node of Array.from(mutation.addedNodes)) {
          translateTree(node, map);
        }
      }
    } finally {
      applying = false;
    }
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  });
}
