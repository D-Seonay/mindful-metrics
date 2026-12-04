import type { Locale } from "@/lib/i18n";
import type { TestSlug } from "@/lib/tests";

interface TestContent {
  /** Search title and description (English: the server-rendered language). */
  seoTitle: string;
  seoDescription: string;
  /** How a run goes, in order. */
  steps: Record<Locale, string[]>;
  /** What the score means and what influences it. */
  notes: Record<Locale, string[]>;
}

export const TEST_CONTENT: Record<TestSlug, TestContent> = {
  "reflexes": {
    seoTitle: "Reaction Time Test: measure your reflexes in milliseconds",
    seoDescription:
      "Free reaction time test. Click as soon as the screen turns green, five times, and get your average in milliseconds with a grade. Then challenge a friend to beat it.",
    steps: {
      en: [
        "Click the panel to start, then wait. The delay before green is random, between 2 and 5 seconds.",
        "Click or press Space the moment the panel turns green.",
        "After five tries you get your average, your best try and a grade.",
      ],
      fr: [
        "Cliquez sur le panneau pour démarrer, puis attendez. Le délai avant le vert est aléatoire, entre 2 et 5 secondes.",
        "Cliquez ou appuyez sur Espace dès que le panneau passe au vert.",
        "Après cinq essais, vous obtenez votre moyenne, votre meilleur essai et une note.",
      ],
    },
    notes: {
      en: [
        "Your score includes the delay of your screen, mouse and browser, often 20 to 50 ms. Compare runs made on the same device.",
        "Clicking before green cancels the try. Guessing does not help: the delay changes every time.",
        "Sleep, caffeine and warm-up all move the result. Your first try of the day is rarely your best.",
      ],
      fr: [
        "Votre score inclut le délai de l'écran, de la souris et du navigateur, souvent 20 à 50 ms. Comparez des parties faites sur le même appareil.",
        "Cliquer avant le vert annule l'essai. Anticiper ne sert à rien : le délai change à chaque fois.",
        "Le sommeil, la caféine et l'échauffement font bouger le résultat. Le premier essai de la journée est rarement le meilleur.",
      ],
    },
  },
  "typing": {
    seoTitle: "Typing Speed Test: your WPM and accuracy",
    seoDescription:
      "Free typing test in English or French. Type for 15 to 120 seconds or a set number of words and get your words per minute, accuracy and a grade.",
    steps: {
      en: [
        "Pick a mode: a fixed time (15 to 120 seconds) or a fixed number of words (10 to 100).",
        "Start typing: the timer starts on your first key.",
        "At the end you get your words per minute, your accuracy and a grade. Press Tab to restart at any time.",
      ],
      fr: [
        "Choisissez un mode : une durée fixe (15 à 120 secondes) ou un nombre de mots fixe (10 à 100).",
        "Commencez à taper : le chrono démarre à la première touche.",
        "À la fin, vous obtenez vos mots par minute, votre précision et une note. Appuyez sur Tab pour recommencer à tout moment.",
      ],
    },
    notes: {
      en: [
        "A word counts as five characters, the usual convention, so scores are comparable between texts.",
        "Every wrong key lowers both speed and accuracy, even if you correct it. Slowing down slightly often raises the score.",
        "Punctuation can be switched off. Scores with and without it are not comparable.",
      ],
      fr: [
        "Un mot compte pour cinq caractères, la convention habituelle : les scores sont donc comparables d'un texte à l'autre.",
        "Chaque faute de frappe fait baisser la vitesse et la précision, même corrigée. Ralentir un peu fait souvent monter le score.",
        "La ponctuation peut être désactivée. Les scores avec et sans ne sont pas comparables.",
      ],
    },
  },
  "aim-trainer": {
    seoTitle: "Aim Trainer: test your mouse speed and precision",
    seoDescription:
      "Free aim trainer. Hit as many targets as you can in 30 seconds, or clear 20 targets as fast as possible. Static or moving targets, with accuracy and a grade.",
    steps: {
      en: [
        "Pick a mode: Time gives you 30 seconds, Precision gives you 20 targets to clear.",
        "Optionally make targets move or vanish after a delay.",
        "Click each target. Your score is the average time per target, shown with your accuracy.",
      ],
      fr: [
        "Choisissez un mode : Chrono vous donne 30 secondes, Précision vous donne 20 cibles à éliminer.",
        "Si vous le souhaitez, faites bouger les cibles ou faites-les disparaître après un délai.",
        "Cliquez sur chaque cible. Votre score est le temps moyen par cible, affiché avec votre précision.",
      ],
    },
    notes: {
      en: [
        "Missed clicks lower your accuracy but not your time per target. Watch both numbers.",
        "Mouse sensitivity and screen size change the distances to cover. Keep the same setup to track progress.",
        "It also works on a touchscreen, but touch and mouse scores are not comparable.",
      ],
      fr: [
        "Les clics manqués font baisser la précision, pas le temps par cible. Surveillez les deux chiffres.",
        "La sensibilité de la souris et la taille de l'écran changent les distances à parcourir. Gardez la même configuration pour suivre vos progrès.",
        "Le test fonctionne aussi au tactile, mais les scores au doigt et à la souris ne sont pas comparables.",
      ],
    },
  },
  "color-memory": {
    seoTitle: "Color Memory Test: how long a sequence can you remember?",
    seoDescription:
      "Free sequence memory game. Watch the colors light up, repeat the sequence, and go one step further each level. Sounds and keyboard shortcuts included.",
    steps: {
      en: [
        "Watch the tiles light up one after the other.",
        "Repeat the sequence by clicking the tiles, or with keys 1 to 9.",
        "Each success adds one step and speeds things up. One mistake ends the run.",
      ],
      fr: [
        "Regardez les cases s'allumer l'une après l'autre.",
        "Répétez la séquence en cliquant sur les cases, ou avec les touches 1 à 9.",
        "Chaque réussite ajoute une étape et accélère le rythme. Une erreur met fin à la partie.",
      ],
    },
    notes: {
      en: [
        "Your score is the number of levels completed.",
        "From level 10 the grid grows from 4 to 9 tiles, which is where most runs end.",
        "Each tile has its own note. Many players remember the melody more easily than the colors.",
      ],
      fr: [
        "Votre score est le nombre de niveaux réussis.",
        "À partir du niveau 10, la grille passe de 4 à 9 cases : c'est là que la plupart des parties s'arrêtent.",
        "Chaque case a sa propre note. Beaucoup de joueurs retiennent plus facilement la mélodie que les couleurs.",
      ],
    },
  },
  "time-perception": {
    seoTitle: "Time Perception Test: can you count 10 seconds exactly?",
    seoDescription:
      "Free time estimation test. Start the timer, stop it when you think 5, 10, 15 or 30 seconds have passed, and see how far off you are to the millisecond.",
    steps: {
      en: [
        "Pick a target: 5, 10, 15 or 30 seconds.",
        "Press Start. Nothing shows the time passing.",
        "Press again when you think the target is reached. You get your time and the gap.",
      ],
      fr: [
        "Choisissez une cible : 5, 10, 15 ou 30 secondes.",
        "Appuyez sur Démarrer. Rien n'indique le temps qui passe.",
        "Appuyez de nouveau quand vous pensez avoir atteint la cible. Vous obtenez votre temps et l'écart.",
      ],
    },
    notes: {
      en: [
        "Your score is the gap from the target, early or late. Smaller is better.",
        "Longer targets are harder: the same counting error adds up over 30 seconds.",
        "Counting in your head with a steady rhythm usually beats going by feel.",
      ],
      fr: [
        "Votre score est l'écart avec la cible, en avance ou en retard. Plus il est petit, mieux c'est.",
        "Les cibles longues sont plus difficiles : la même erreur de comptage s'accumule sur 30 secondes.",
        "Compter dans sa tête à un rythme régulier donne en général un meilleur résultat que l'intuition.",
      ],
    },
  },
  "peripheral-vision": {
    seoTitle: "Peripheral Vision Test: react to targets at the edge of your view",
    seoDescription:
      "Free peripheral vision test. Keep your cursor or finger on the center, react to targets that appear around it, and get your average reaction time over 10 targets.",
    steps: {
      en: [
        "Place your cursor on the center point and keep your eyes on it.",
        "A target appears somewhere around it after a random delay. Move to it and click.",
        "After 10 targets you get your average time and your accuracy.",
      ],
      fr: [
        "Placez votre curseur sur le point central et gardez les yeux dessus.",
        "Une cible apparaît autour après un délai aléatoire. Allez dessus et cliquez.",
        "Après 10 cibles, vous obtenez votre temps moyen et votre précision.",
      ],
    },
    notes: {
      en: [
        "On a touchscreen, press and hold the center instead of hovering it, then lift your finger to tap the target.",
        "Leaving the center before the target appears counts as a false start and lowers your accuracy.",
        "The time includes moving the cursor or your finger, so it is longer than a plain reaction time. Mouse and touch scores are not comparable.",
      ],
      fr: [
        "Sur un écran tactile, maintenez le doigt sur le centre au lieu de le survoler, puis levez-le pour toucher la cible.",
        "Quitter le centre avant l'apparition de la cible compte comme un faux départ et fait baisser la précision.",
        "Le temps inclut le déplacement du curseur ou du doigt : il est donc plus long qu'un simple temps de réaction. Les scores à la souris et au doigt ne sont pas comparables.",
      ],
    },
  },
  "circle-memory": {
    seoTitle: "Color Recall Test: reproduce a color from memory",
    seoDescription:
      "Free color recall test. Memorize a color for a few seconds, then rebuild it with hue, chroma and lightness sliders. Scored on how close you get, over several rounds.",
    steps: {
      en: [
        "A color is shown for a few seconds. Memorize it, or press Space to skip the wait.",
        "Rebuild it from memory with the hue, chroma and lightness sliders.",
        "Each round is scored from 0 to 100 on how close you are. Your result is the average of the rounds.",
      ],
      fr: [
        "Une couleur s'affiche quelques secondes. Mémorisez-la, ou appuyez sur Espace pour passer l'attente.",
        "Recomposez-la de mémoire avec les curseurs de teinte, de chroma et de luminosité.",
        "Chaque manche est notée de 0 à 100 selon la proximité. Votre résultat est la moyenne des manches.",
      ],
    },
    notes: {
      en: [
        "Three difficulty levels change the number of rounds and how strictly the gap is scored.",
        "The distance is measured in OKLCH, a color space built to match how differences are perceived.",
        "Screen calibration and night-light filters change what you see. Results vary between screens.",
      ],
      fr: [
        "Trois niveaux de difficulté changent le nombre de manches et la sévérité de la notation.",
        "L'écart est mesuré en OKLCH, un espace de couleur conçu pour correspondre aux différences perçues.",
        "Le calibrage de l'écran et les filtres de lumière nocturne changent ce que vous voyez. Les résultats varient d'un écran à l'autre.",
      ],
    },
  },
  "color-vision": {
    seoTitle: "Color Sensitivity Test: spot the odd shade",
    seoDescription:
      "Free color discrimination game. Find the one tile that is a slightly different shade, on a grid that grows and a difference that shrinks every level.",
    steps: {
      en: [
        "A grid of tiles appears. One of them is a slightly different shade.",
        "Click the odd one. The grid grows and the difference shrinks as you go.",
        "The run ends when the time or your lives run out. Your score is the number of levels completed.",
      ],
      fr: [
        "Une grille de cases apparaît. L'une d'elles a une nuance légèrement différente.",
        "Cliquez sur l'intruse. La grille grandit et l'écart diminue au fil des niveaux.",
        "La partie s'arrête quand le temps ou vos vies sont épuisés. Votre score est le nombre de niveaux réussis.",
      ],
    },
    notes: {
      en: [
        "Easy gives you lives instead of a timer; Hard ends on the first mistake.",
        "This is a game, not a medical test. It cannot diagnose color blindness.",
        "Screen brightness, ambient light and night-light filters all affect the result.",
      ],
      fr: [
        "Le mode Facile donne des vies au lieu d'un chrono ; le mode Difficile s'arrête à la première erreur.",
        "C'est un jeu, pas un examen médical. Il ne peut pas diagnostiquer un daltonisme.",
        "La luminosité de l'écran, l'éclairage ambiant et les filtres de lumière nocturne influencent le résultat.",
      ],
    },
  },
};
