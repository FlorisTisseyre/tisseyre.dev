// The French snapshot keeps the boards' own strings (Jarvis is written in French). Only the names of the tools Floris
// runs them in are said generically, as in the English snapshot (english.mjs): the terminal, the IDE.
// FR_SUB [file, from, to]: an exact substring of the (comment-free) code; FR_LABELS: action labels of the board.json files.

export const FR_SUB = [
  ['cerveau/pilot.js', "label: 'cmux ↗'", "label: 'terminal ↗'"],
  ['sujet/board.js', "label: 'Ouvrir dans cmux'", "label: 'Ouvrir dans le terminal'"],
  ['review/board.js', "}, 'IntelliJ')", "}, 'IDE')"],
  ['review/board.js', ' : ouvre le fichier dans IntelliJ', " : ouvre le fichier dans l'IDE"],
  ['review/board.js', 'Trop gros pour la page : ouvre-le dans IntelliJ.', "Trop gros pour la page : ouvre-le dans l\\'IDE."],
]

export const FR_LABELS = { cmux: 'terminal', IntelliJ: 'IDE' }
