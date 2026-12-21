// Texte rund um die Mission: Teamnamen, Farben, Ränge, Witze
'use strict';
const NAME_A = ['Pingouin', 'Lutin', 'Renne', 'Traîneau', 'Hibou', 'Sapin', 'Lama', 'Castor', 'Flamant', 'Hérisson', 'Caribou', 'Escargot'];
const NAME_B = ['Cannelle', 'Croissant', 'Macaron', 'Guirlande', 'Chocolat', 'Praliné', 'Baguette', 'Nougat', 'Brioche', 'Pompon', 'Marron', 'Confetti', 'Caramel', 'Moutarde'];
const NAME_C = ['en pyjama', 'à lunettes', 'sur des skis', 'sans moustache', 'du pôle Nord', 'en retard', 'qui chante faux', 'avec trois écharpes', 'en chaussettes', 'sous la neige'];
const teamName = (n) => `Équipe ${NAME_A[n[0]]} ${NAME_B[n[1]]} ${NAME_C[n[2]]}`;
// Wer ist am Gerät dran? [Name, Farbe]
const WICHTEL = [['Rouge', '#d7263d'], ['Vert', '#1f7a5c'], ['Bleu', '#2458b8'], ['Orange', '#a85400']];
const RAENGE = [[0, 'Apprentis lutins', '🧦'], [1200, 'Petits flocons', '❄️'], [2600, 'Lutins chanteurs', '🎶'], [4000, 'Étoiles du chœur', '⭐'], [5400, 'Maîtres du résumé', '📜'], [6500, 'Légendes de Noël', '🌟']];
// [Witz, Worthilfe]
const WITZE = [
  ['Que dit un sapin de Noël qui arrive en retard ? « Oh non, je vais encore me faire enguirlander ! »', 'enguirlander = mit Girlanden schmücken, aber auch: ausschimpfen'],
  ['Quel est l’animal le plus heureux ? Le hibou, parce que sa femme est chouette.', 'la chouette = die Eule; chouette = toll'],
  ['Comment appelle-t-on un chat qui tombe dans un pot de peinture à Noël ? Un chat-peint de Noël.', 'le chat peint = die bemalte Katze; klingt fast wie „sapin“'],
  ['Qu’est-ce qui est jaune et qui attend ? Jonathan.', 'Laut lesen: „jaune attend“'],
  ['Pourquoi les plongeurs plongent-ils toujours en arrière ? Parce que sinon, ils tombent dans le bateau.', 'le plongeur = der Taucher; en arrière = rückwärts'],
  ['Quel est le comble pour un électricien ? De ne pas être au courant.', 'être au courant = Bescheid wissen; le courant = der Strom'],
];
const RS_WORDS = [
  ['Einleiten', [['La chanson « … » parle de …', 'Das Lied „…“ handelt von …'], ['Dans cette chanson, il s’agit de …', 'In diesem Lied geht es um …'], ['La chanson raconte …', 'Das Lied erzählt …']]],
  ['Ordnen', [['D’abord, …', 'Zuerst …'], ['Ensuite, …', 'Dann …'], ['Puis, …', 'Danach …'], ['Enfin, …', 'Schließlich …'], ['Dans la première strophe, …', 'In der ersten Strophe …'], ['Dans le refrain, …', 'Im Refrain …'], ['À la fin, …', 'Am Ende …']]],
  ['Erklären', [['parce que …', 'weil …'], ['La chanson explique que …', 'Das Lied erklärt, dass …'], ['C’est un symbole de …', 'Das ist ein Symbol für …']]],
];
