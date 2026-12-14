// TOEFL ITP Section 2 question bank: every question is unique; keys spread evenly across A–D in each part.
const masterQuestions = [
 {
  "id": "P01-S01",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The Kuiper Belt, a vast region of icy bodies lying beyond the orbit of Neptune, _______ to be the source of many short-period comets that periodically enter the inner solar system.",
  "options": [
   "believed",
   "which is believed",
   "being believed",
   "is believed"
  ],
  "answer": 3,
  "explanation": "Missing main verb: the subject \"The Kuiper Belt\" has no main verb (the phrase between the commas is only an appositive). \"is believed\" supplies the passive predicate; \"which is believed\" creates a relative clause instead, so the sentence still has no main verb.",
  "detail": "Missing main verb"
 },
 {
  "id": "P01-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ Venus is farther from the Sun than Mercury is, its thick carbon dioxide atmosphere traps so much heat that its surface is the hottest of any planet in the solar system.",
  "options": [
   "Despite",
   "Although",
   "Because",
   "However"
  ],
  "answer": 1,
  "explanation": "The blank is followed by a full clause (\"Venus is ...\") whose meaning contrasts with the main clause, so the contrast conjunction \"Although\" is needed. \"Despite\" is a preposition that must be followed by a noun phrase, \"Because\" expresses cause and does not fit the meaning, and \"However\" is a conjunctive adverb that cannot join two clauses with only a comma.",
  "detail": "Adverb clause connector vs. preposition"
 },
 {
  "id": "P01-S03",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Pulsars are rapidly rotating neutron stars _______ beams of electromagnetic radiation that sweep past Earth with extraordinary regularity, much like the light from a lighthouse.",
  "options": [
   "they emit",
   "are emitting",
   "emitting",
   "emitted"
  ],
  "answer": 2,
  "explanation": "This is a reduced adjective clause (\"that emit\" becomes \"emitting\"); the -ing form is used because the meaning is active: the stars emit the beams. \"emitted\" is passive and cannot take the object \"beams\", while \"are emitting\" adds a second verb with no connector.",
  "detail": "Reduced adjective clause (participial phrase)"
 },
 {
  "id": "P01-S04",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "The Hubble Space Telescope, _______ was launched in 1990, has provided images that allowed astronomers to refine estimates of the age and expansion rate of the universe.",
  "options": [
   "it",
   "that",
   "which",
   "who"
  ],
  "answer": 2,
  "explanation": "A nonrestrictive adjective clause (set off by commas) about a thing uses \"which\". \"that\" is not used in nonrestrictive clauses, \"who\" is only for people, and \"it\" creates two clauses with no connector.",
  "detail": "Adjective clause: relative pronoun"
 },
 {
  "id": "P01-S05",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "_______, Titan is the only moon in the solar system known to possess a dense atmosphere and stable bodies of liquid on its surface.",
  "options": [
   "It is the largest satellite of Saturn",
   "Saturn's largest satellite is",
   "Being that Saturn's largest satellite",
   "The largest satellite of Saturn"
  ],
  "answer": 3,
  "explanation": "Appositive: the noun phrase \"The largest satellite of Saturn\" renames \"Titan\". \"It is the largest satellite of Saturn\" is a complete clause and creates a comma splice, and \"Saturn's largest satellite is\" leaves a verb with no complement.",
  "detail": "Appositive"
 },
 {
  "id": "P01-S06",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ dark energy is a property of space itself or a dynamic field that changes over time remains one of the central unanswered questions in modern cosmology.",
  "options": [
   "If",
   "What",
   "Because",
   "Whether"
  ],
  "answer": 3,
  "explanation": "Noun clause as subject: the clause \"Whether ... or ...\" is the subject of the verb \"remains\". \"If\" cannot begin a noun clause used as a subject, and \"What\" does not fit because the clause is already complete (nothing is missing from it).",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P01-S07",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the invention of the telescope in the early seventeenth century _______ that the Milky Way is composed of countless individual stars.",
  "options": [
   "astronomers realized",
   "did astronomers realize",
   "astronomers did realize",
   "realized astronomers"
  ],
  "answer": 1,
  "explanation": "Inversion after \"Not until\": when a negative expression like \"Not until ...\" begins the sentence, the main clause must invert with an auxiliary: \"did astronomers realize\". \"astronomers did realize\" is not inverted, and \"realized astronomers\" inverts the main verb without the auxiliary \"did\".",
  "detail": "Inversion after Not until"
 },
 {
  "id": "P01-S08",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ stabilized the tilt of Earth's axis, the planet's climate might have undergone far more extreme fluctuations over geological time.",
  "options": [
   "Had the Moon not",
   "If the Moon not",
   "Were the Moon not",
   "The Moon had not"
  ],
  "answer": 0,
  "explanation": "This is a third conditional without \"if\", using the inversion \"Had + subject + past participle\": \"Had the Moon not stabilized\" (= If the Moon had not stabilized). \"If the Moon not\" is missing the auxiliary \"had\", and \"The Moon had not\" forms a clause with no connector (a run-on).",
  "detail": "Conditional inversion without if"
 },
 {
  "id": "P01-S09",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Deep within the core of the Sun, where temperatures exceed fifteen million degrees Celsius, _______ that convert hydrogen into helium and release enormous quantities of energy.",
  "options": [
   "nuclear reactions occurring",
   "occur nuclear reactions",
   "nuclear reactions to occur",
   "occurring nuclear reactions"
  ],
  "answer": 1,
  "explanation": "An expression of place at the start of the sentence is followed by verb + subject inversion: \"occur nuclear reactions\". The other options have no finite verb (\"occurring\", \"to occur\"), so the sentence would have no predicate.",
  "detail": "Inversion after place expression"
 },
 {
  "id": "P01-S10",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The more massive a star is at birth, _______ it consumes its nuclear fuel and the shorter its lifetime on the main sequence.",
  "options": [
   "more rapidly",
   "the more rapidly",
   "the most rapidly",
   "it is more rapid"
  ],
  "answer": 1,
  "explanation": "The pattern \"the + comparative ..., the + comparative ...\" requires \"the more rapidly\" to parallel \"The more massive\" and \"the shorter\". \"more rapidly\" is missing \"the\", and \"the most rapidly\" is a superlative.",
  "detail": "Double comparative (the more ... the more)"
 },
 {
  "id": "P01-S11",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the first confirmed detection in 1995 of a planet orbiting a Sun-like star, thousands of exoplanets _______ by ground-based observatories and space telescopes such as Kepler and TESS.",
  "options": [
   "were discovering",
   "have discovered",
   "have been discovered",
   "had been discovered"
  ],
  "answer": 2,
  "explanation": "The time marker \"Since ...\" requires the present perfect, and the agent phrase \"by ...\" requires the passive: \"have been discovered\". \"have discovered\" is active (the planets did not do the discovering), and the past perfect \"had been discovered\" does not fit \"since\", which continues up to the present.",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P01-S12",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The gravitational pull of a black hole is _______ nothing, not even light, can escape once it crosses the event horizon.",
  "options": [
   "so strong that",
   "such strong that",
   "so strong as",
   "too strong that"
  ],
  "answer": 0,
  "explanation": "The pattern \"so + adjective + that + clause\" expresses cause and effect: \"so strong that nothing can escape\". \"such\" must be followed by a noun phrase, \"so ... as\" needs an infinitive (so ... as to), and \"too\" does not pair with \"that\".",
  "detail": "So ... that"
 },
 {
  "id": "P01-S13",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "It is essential that a spacecraft returning from orbit _______ the atmosphere at a precise angle, since too steep a descent produces extreme heating and too shallow a path may cause it to skip back into space.",
  "options": [
   "to enter",
   "will enter",
   "entering",
   "enter"
  ],
  "answer": 3,
  "explanation": "After \"It is essential that\", the subjunctive is used, which is the base form of the verb with no -s: \"enter\". \"will enter\" uses a modal, while \"to enter\" and \"entering\" are not finite verbs, so the \"that\" clause would have no predicate.",
  "detail": "Subjunctive after essential that"
 },
 {
  "id": "P01-S14",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "It was the American astronomer Edwin Hubble _______ demonstrated in the 1920s that the Andromeda nebula lies far beyond the Milky Way and is a separate galaxy.",
  "options": [
   "that he",
   "which",
   "who",
   "whom he"
  ],
  "answer": 2,
  "explanation": "The cleft sentence \"It was + person + who + verb\" uses \"who\" as the subject of the clause. \"that he\" and \"whom he\" add a second subject (an extra pronoun), and \"which\" is not used for people.",
  "detail": "Cleft sentence (It was ... who)"
 },
 {
  "id": "P01-S15",
  "part": "Part A: Structure",
  "topic": "Participial Phrases",
  "question": "Launched in 1977 to study Jupiter and Saturn, _______ the most distant human-made object, now traveling through interstellar space more than twenty billion kilometers from Earth.",
  "options": [
   "Voyager 1 has since become",
   "the status of Voyager 1 is now",
   "it has since become Voyager 1",
   "Voyager 1's journey has made it"
  ],
  "answer": 0,
  "explanation": "The participial phrase \"Launched in 1977 ...\" must be followed directly by the thing that was launched: \"Voyager 1\". In \"the status of Voyager 1 is now\" and \"Voyager 1's journey has made it\", the subject is \"status\" or \"journey\" (a dangling modifier), and \"it has since become Voyager 1\" is ungrammatical.",
  "detail": "Introductory participial phrase with correct agent"
 },
 {
  "id": "P01-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "intense",
    "underline": true,
    "label": "A"
   },
   {
    "text": " radiation ",
    "underline": false
   },
   {
    "text": "emitted by",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "accretion disks",
    "underline": true,
    "label": "C"
   },
   {
    "text": " surrounding supermassive black holes ",
    "underline": false
   },
   {
    "text": "make",
    "underline": true,
    "label": "D"
   },
   {
    "text": " some quasars visible across billions of light-years.",
    "underline": false
   }
  ],
  "options": [
   "intense",
   "emitted by",
   "accretion disks",
   "make"
  ],
  "answer": 3,
  "correction": "make → makes",
  "explanation": "Subject-verb agreement: the subject of the sentence is \"radiation\" (singular and uncountable), not \"black holes\" in the intervening phrase. Therefore \"make\" must be \"makes\".",
  "detail": "Subject-verb agreement (intervening phrase)"
 },
 {
  "id": "P01-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "When ",
    "underline": false
   },
   {
    "text": "a comet",
    "underline": true,
    "label": "A"
   },
   {
    "text": " approaches the Sun, ",
    "underline": false
   },
   {
    "text": "the heat",
    "underline": true,
    "label": "B"
   },
   {
    "text": " causes ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "C"
   },
   {
    "text": " icy nucleus to release gas and dust, ",
    "underline": false
   },
   {
    "text": "forming",
    "underline": true,
    "label": "D"
   },
   {
    "text": " a glowing coma and a long tail.",
    "underline": false
   }
  ],
  "options": [
   "a comet",
   "the heat",
   "their",
   "forming"
  ],
  "answer": 2,
  "correction": "their → its",
  "explanation": "A pronoun must agree with its antecedent; \"a comet\" is singular, so \"their\" must be replaced with \"its\".",
  "detail": "Pronoun-antecedent agreement"
 },
 {
  "id": "P01-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Jupiter's moon Europa, ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "A"
   },
   {
    "text": " is covered by ",
    "underline": false
   },
   {
    "text": "a thick shell",
    "underline": true,
    "label": "B"
   },
   {
    "text": " of ice, ",
    "underline": false
   },
   {
    "text": "is considered",
    "underline": true,
    "label": "C"
   },
   {
    "text": " one of the ",
    "underline": false
   },
   {
    "text": "most promising",
    "underline": true,
    "label": "D"
   },
   {
    "text": " places to search for life beyond Earth.",
    "underline": false
   }
  ],
  "options": [
   "who",
   "a thick shell",
   "is considered",
   "most promising"
  ],
  "answer": 0,
  "correction": "who → which",
  "explanation": "The relative pronoun \"who\" is only for people; Europa is a thing (a moon), so \"which\" must be used.",
  "detail": "Pronoun form (who vs. which)"
 },
 {
  "id": "P01-W04",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Because the Moon ",
    "underline": false
   },
   {
    "text": "always keeps",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "same face",
    "underline": true,
    "label": "B"
   },
   {
    "text": " turned toward Earth, its far side remained ",
    "underline": false
   },
   {
    "text": "complete",
    "underline": true,
    "label": "C"
   },
   {
    "text": " unknown ",
    "underline": false
   },
   {
    "text": "until",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the Soviet probe Luna 3 photographed it in 1959.",
    "underline": false
   }
  ],
  "options": [
   "always keeps",
   "same face",
   "complete",
   "until"
  ],
  "answer": 2,
  "correction": "complete → completely",
  "explanation": "A word that modifies the adjective \"unknown\" must be an adverb, so \"complete\" must be \"completely\".",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P01-W05",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "By ",
    "underline": false
   },
   {
    "text": "analyzing",
    "underline": true,
    "label": "A"
   },
   {
    "text": " shifts in the spectral lines of distant galaxies, astronomers ",
    "underline": false
   },
   {
    "text": "can determine",
    "underline": true,
    "label": "B"
   },
   {
    "text": " how ",
    "underline": false
   },
   {
    "text": "rapidly",
    "underline": true,
    "label": "C"
   },
   {
    "text": " those galaxies are moving and estimate their ",
    "underline": false
   },
   {
    "text": "distant",
    "underline": true,
    "label": "D"
   },
   {
    "text": " from the Milky Way.",
    "underline": false
   }
  ],
  "options": [
   "analyzing",
   "can determine",
   "rapidly",
   "distant"
  ],
  "answer": 3,
  "correction": "distant → distance",
  "explanation": "After the possessive \"their\", and as the object of \"estimate\", a noun is needed, not an adjective; \"distant\" must be \"distance\".",
  "detail": "Word form (adjective vs. noun)"
 },
 {
  "id": "P01-W06",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Olympus Mons, ",
    "underline": false
   },
   {
    "text": "an enormous",
    "underline": true,
    "label": "A"
   },
   {
    "text": " shield volcano ",
    "underline": false
   },
   {
    "text": "on Mars",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", is roughly two and a half ",
    "underline": false
   },
   {
    "text": "times the height",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of Mount Everest and ranks as one of the largest ",
    "underline": false
   },
   {
    "text": "volcano",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in the solar system.",
    "underline": false
   }
  ],
  "options": [
   "an enormous",
   "on Mars",
   "times the height",
   "volcano"
  ],
  "answer": 3,
  "correction": "volcano → volcanoes",
  "explanation": "After \"one of the + superlative\", the noun must be plural, so \"volcano\" must be \"volcanoes\".",
  "detail": "Plural noun after one of the"
 },
 {
  "id": "P01-W07",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "The amount of",
    "underline": true,
    "label": "A"
   },
   {
    "text": " exoplanets ",
    "underline": false
   },
   {
    "text": "identified",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in the habitable zones of their stars ",
    "underline": false
   },
   {
    "text": "has grown",
    "underline": true,
    "label": "C"
   },
   {
    "text": " steadily as detection techniques ",
    "underline": false
   },
   {
    "text": "have improved",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "The amount of",
   "identified",
   "has grown",
   "have improved"
  ],
  "answer": 0,
  "correction": "The amount of → The number of",
  "explanation": "\"Exoplanets\" is a plural countable noun, so the correct form is \"The number of\", not \"The amount of\", which is used with uncountable nouns.",
  "detail": "Countable vs. uncountable (amount/number)"
 },
 {
  "id": "P01-W08",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Astronauts on long missions ",
    "underline": false
   },
   {
    "text": "must to exercise",
    "underline": true,
    "label": "A"
   },
   {
    "text": " for about two hours each day because prolonged weightlessness ",
    "underline": false
   },
   {
    "text": "causes",
    "underline": true,
    "label": "B"
   },
   {
    "text": " their muscles and bones ",
    "underline": false
   },
   {
    "text": "to weaken",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "gradually",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "must to exercise",
   "causes",
   "to weaken",
   "gradually"
  ],
  "answer": 0,
  "correction": "must to exercise → must exercise",
  "explanation": "The modal \"must\" is followed directly by the base form of the verb without \"to\", so \"must to exercise\" must be \"must exercise\".",
  "detail": "Verb form after modal"
 },
 {
  "id": "P01-W09",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Since its launch ",
    "underline": false
   },
   {
    "text": "in 2021",
    "underline": true,
    "label": "A"
   },
   {
    "text": ", the James Webb Space Telescope ",
    "underline": false
   },
   {
    "text": "has observed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " galaxies that ",
    "underline": false
   },
   {
    "text": "had already began",
    "underline": true,
    "label": "C"
   },
   {
    "text": " forming stars ",
    "underline": false
   },
   {
    "text": "within",
    "underline": true,
    "label": "D"
   },
   {
    "text": " a few hundred million years of the Big Bang.",
    "underline": false
   }
  ],
  "options": [
   "in 2021",
   "has observed",
   "had already began",
   "within"
  ],
  "answer": 2,
  "correction": "had already began → had already begun",
  "explanation": "After \"had\", a past participle is needed; the past participle of \"begin\" is \"begun\", not \"began\" (the simple past).",
  "detail": "Irregular past participle"
 },
 {
  "id": "P01-W10",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Many people find the ",
    "underline": false
   },
   {
    "text": "vast",
    "underline": true,
    "label": "A"
   },
   {
    "text": " distances between stars ",
    "underline": false
   },
   {
    "text": "astonished",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", since even the ",
    "underline": false
   },
   {
    "text": "nearest",
    "underline": true,
    "label": "C"
   },
   {
    "text": " star system lies more than four light-years ",
    "underline": false
   },
   {
    "text": "away from",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the Sun.",
    "underline": false
   }
  ],
  "options": [
   "vast",
   "astonished",
   "nearest",
   "away from"
  ],
  "answer": 1,
  "correction": "astonished → astonishing",
  "explanation": "The distances between stars cause the feeling of astonishment, so the -ing adjective \"astonishing\" is used; the -ed form \"astonished\" describes how a person feels.",
  "detail": "Participial adjective (-ing vs. -ed)"
 },
 {
  "id": "P01-W11",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Engineers ",
    "underline": false
   },
   {
    "text": "designing",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the Mars rovers ",
    "underline": false
   },
   {
    "text": "avoided to use",
    "underline": true,
    "label": "B"
   },
   {
    "text": " components that ",
    "underline": false
   },
   {
    "text": "could fail",
    "underline": true,
    "label": "C"
   },
   {
    "text": " in the extreme cold of Martian nights, when temperatures often drop ",
    "underline": false
   },
   {
    "text": "below",
    "underline": true,
    "label": "D"
   },
   {
    "text": " minus seventy degrees Celsius.",
    "underline": false
   }
  ],
  "options": [
   "designing",
   "avoided to use",
   "could fail",
   "below"
  ],
  "answer": 1,
  "correction": "avoided to use → avoided using",
  "explanation": "The verb \"avoid\" is followed by a gerund, not an infinitive, so \"avoided to use\" must be \"avoided using\".",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P01-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "An",
    "underline": true,
    "label": "A"
   },
   {
    "text": " European spacecraft named Rosetta ",
    "underline": false
   },
   {
    "text": "became",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the first ",
    "underline": false
   },
   {
    "text": "to orbit",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a comet and ",
    "underline": false
   },
   {
    "text": "to deliver",
    "underline": true,
    "label": "D"
   },
   {
    "text": " a lander to its surface in 2014.",
    "underline": false
   }
  ],
  "options": [
   "An",
   "became",
   "to orbit",
   "to deliver"
  ],
  "answer": 0,
  "correction": "An → A",
  "explanation": "The article depends on the first sound: \"European\" begins with the consonant sound /j/ (a \"y\" sound), so it takes \"A\", not \"An\".",
  "detail": "Article (a vs. an)"
 },
 {
  "id": "P01-W13",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Of all ",
    "underline": false
   },
   {
    "text": "the planets",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in the solar system, Venus ",
    "underline": false
   },
   {
    "text": "rotates",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the slowest on its axis, and its day is ",
    "underline": false
   },
   {
    "text": "actually",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "more longer",
    "underline": true,
    "label": "D"
   },
   {
    "text": " than its year.",
    "underline": false
   }
  ],
  "options": [
   "the planets",
   "rotates",
   "actually",
   "more longer"
  ],
  "answer": 3,
  "correction": "more longer → longer",
  "explanation": "One-syllable adjectives form the comparative with -er alone; \"more longer\" is a double comparative and must be \"longer\".",
  "detail": "Comparative form (double comparative)"
 },
 {
  "id": "P01-W14",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "Astronomers use radio telescopes to ",
    "underline": false
   },
   {
    "text": "detect",
    "underline": true,
    "label": "A"
   },
   {
    "text": " cold hydrogen gas, ",
    "underline": false
   },
   {
    "text": "mapping",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the structure of the galaxy, and ",
    "underline": false
   },
   {
    "text": "to study",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the faint ",
    "underline": false
   },
   {
    "text": "afterglow",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of the Big Bang.",
    "underline": false
   }
  ],
  "options": [
   "detect",
   "mapping",
   "to study",
   "afterglow"
  ],
  "answer": 1,
  "correction": "mapping → to map",
  "explanation": "Items in a series must be parallel: \"to detect ..., to map ..., and to study ...\". The -ing form \"mapping\" breaks the parallelism and must be \"to map\".",
  "detail": "Parallel structure"
 },
 {
  "id": "P01-W15",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "success",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the New Horizons flyby of Pluto ",
    "underline": false
   },
   {
    "text": "in 2015",
    "underline": true,
    "label": "B"
   },
   {
    "text": " depended ",
    "underline": false
   },
   {
    "text": "of",
    "underline": true,
    "label": "C"
   },
   {
    "text": " precise navigation ",
    "underline": false
   },
   {
    "text": "over",
    "underline": true,
    "label": "D"
   },
   {
    "text": " a journey of nearly ten years.",
    "underline": false
   }
  ],
  "options": [
   "success",
   "in 2015",
   "of",
   "over"
  ],
  "answer": 2,
  "correction": "of → on",
  "explanation": "The verb \"depend\" pairs with the preposition \"on\" (depend on), not \"of\".",
  "detail": "Preposition in fixed expression"
 },
 {
  "id": "P01-W16",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Ocean tides ",
    "underline": false
   },
   {
    "text": "raise",
    "underline": true,
    "label": "A"
   },
   {
    "text": " and fall about twice a day ",
    "underline": false
   },
   {
    "text": "mainly",
    "underline": true,
    "label": "B"
   },
   {
    "text": " because of the ",
    "underline": false
   },
   {
    "text": "gravitational pull",
    "underline": true,
    "label": "C"
   },
   {
    "text": " that the Moon exerts on ",
    "underline": false
   },
   {
    "text": "Earth's oceans",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "raise",
   "mainly",
   "gravitational pull",
   "Earth's oceans"
  ],
  "answer": 0,
  "correction": "raise → rise",
  "explanation": "\"Raise\" is a transitive verb that needs an object, but tides go up on their own, so the correct verb is the intransitive \"rise\".",
  "detail": "Word choice (rise vs. raise)"
 },
 {
  "id": "P01-W17",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "After ",
    "underline": false
   },
   {
    "text": "collecting",
    "underline": true,
    "label": "A"
   },
   {
    "text": " samples from the asteroid Bennu, the OSIRIS-REx spacecraft ",
    "underline": false
   },
   {
    "text": "returned back",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to Earth's vicinity and ",
    "underline": false
   },
   {
    "text": "released",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a capsule that ",
    "underline": false
   },
   {
    "text": "landed",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in the Utah desert in 2023.",
    "underline": false
   }
  ],
  "options": [
   "collecting",
   "returned back",
   "released",
   "landed"
  ],
  "answer": 1,
  "correction": "returned back → returned",
  "explanation": "\"Returned\" already means went back, so \"back\" is unnecessary (redundant); \"returned\" alone is enough.",
  "detail": "Redundancy"
 },
 {
  "id": "P01-W18",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Because Mercury ",
    "underline": false
   },
   {
    "text": "has",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "hardly no",
    "underline": true,
    "label": "B"
   },
   {
    "text": " atmosphere to retain heat, temperatures on its surface ",
    "underline": false
   },
   {
    "text": "swing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " between ",
    "underline": false
   },
   {
    "text": "extreme",
    "underline": true,
    "label": "D"
   },
   {
    "text": " heat during the day and intense cold at night.",
    "underline": false
   }
  ],
  "options": [
   "has",
   "hardly no",
   "swing",
   "extreme"
  ],
  "answer": 1,
  "correction": "hardly no → hardly any",
  "explanation": "\"Hardly\" already has a negative meaning, so it cannot be combined with \"no\" (a double negative); the correct form is \"hardly any\".",
  "detail": "Double negative"
 },
 {
  "id": "P01-W19",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "The light we see from the Andromeda Galaxy ",
    "underline": false
   },
   {
    "text": "left",
    "underline": true,
    "label": "A"
   },
   {
    "text": " it about 2.5 million years ",
    "underline": false
   },
   {
    "text": "ago",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", long before ",
    "underline": false
   },
   {
    "text": "modern humans",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "have appeared",
    "underline": true,
    "label": "D"
   },
   {
    "text": " on Earth.",
    "underline": false
   }
  ],
  "options": [
   "left",
   "ago",
   "modern humans",
   "have appeared"
  ],
  "answer": 3,
  "correction": "have appeared → appeared",
  "explanation": "Tense with a past time marker: \"long before modern humans ... on Earth\" refers to an event completed in the past (parallel to \"left ... ago\"), so it must be the simple past \"appeared\". The present perfect \"have appeared\" is not used for a specific past time.",
  "detail": "Tense with time marker (ago)"
 },
 {
  "id": "P01-W20",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "The Oort Cloud, the distant region ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " most long-period comets ",
    "underline": false
   },
   {
    "text": "are thought",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to originate, ",
    "underline": false
   },
   {
    "text": "has never been",
    "underline": true,
    "label": "C"
   },
   {
    "text": " observed ",
    "underline": false
   },
   {
    "text": "directly",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "which",
   "are thought",
   "has never been",
   "directly"
  ],
  "answer": 0,
  "correction": "which → from which",
  "explanation": "The verb \"originate\" needs the preposition \"from\" (originate from), and the relative clause has no gap for \"which\" to fill as subject or object; it must be \"from which\".",
  "detail": "Relative pronoun misuse"
 },
 {
  "id": "P01-W21",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Among the ",
    "underline": false
   },
   {
    "text": "most striking",
    "underline": true,
    "label": "A"
   },
   {
    "text": " effects of the solar wind ",
    "underline": false
   },
   {
    "text": "are",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the auroras, ",
    "underline": false
   },
   {
    "text": "luminous",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "phenomenon",
    "underline": true,
    "label": "D"
   },
   {
    "text": " that appear near Earth's polar regions.",
    "underline": false
   }
  ],
  "options": [
   "most striking",
   "are",
   "luminous",
   "phenomenon"
  ],
  "answer": 3,
  "correction": "phenomenon → phenomena",
  "explanation": "This word describes \"the auroras\", which is plural, and it is followed by \"appear\", so it must use the irregular plural \"phenomena\", not \"phenomenon\".",
  "detail": "Irregular plural (phenomenon/phenomena)"
 },
 {
  "id": "P01-W22",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The number of ",
    "underline": false
   },
   {
    "text": "active satellites",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in orbit around Earth ",
    "underline": false
   },
   {
    "text": "have increased",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "sharply",
    "underline": true,
    "label": "C"
   },
   {
    "text": " in recent years, ",
    "underline": false
   },
   {
    "text": "largely",
    "underline": true,
    "label": "D"
   },
   {
    "text": " because of the launch of commercial constellations.",
    "underline": false
   }
  ],
  "options": [
   "active satellites",
   "have increased",
   "sharply",
   "largely"
  ],
  "answer": 1,
  "correction": "have increased → has increased",
  "explanation": "A subject of the form \"The number of ...\" is singular, so the verb is \"has increased\", not \"have increased\".",
  "detail": "Subject-verb agreement (the number of)"
 },
 {
  "id": "P01-W23",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Alike",
    "underline": true,
    "label": "A"
   },
   {
    "text": " Earth, Mars ",
    "underline": false
   },
   {
    "text": "experiences",
    "underline": true,
    "label": "B"
   },
   {
    "text": " seasons because its rotational axis is ",
    "underline": false
   },
   {
    "text": "tilted",
    "underline": true,
    "label": "C"
   },
   {
    "text": " relative to the plane of ",
    "underline": false
   },
   {
    "text": "its orbit",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "Alike",
   "experiences",
   "tilted",
   "its orbit"
  ],
  "answer": 0,
  "correction": "Alike → Like",
  "explanation": "To make a comparison before a noun, the preposition \"Like\" is used; \"alike\" is an adjective or adverb and cannot take an object.",
  "detail": "Word choice (like vs. alike)"
 },
 {
  "id": "P01-W24",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "In 1965, Arno Penzias and Robert Wilson ",
    "underline": false
   },
   {
    "text": "detected",
    "underline": true,
    "label": "A"
   },
   {
    "text": " a faint microwave signal ",
    "underline": false
   },
   {
    "text": "coming",
    "underline": true,
    "label": "B"
   },
   {
    "text": " from every direction in the sky, a ",
    "underline": false
   },
   {
    "text": "discover",
    "underline": true,
    "label": "C"
   },
   {
    "text": " that ",
    "underline": false
   },
   {
    "text": "strongly supported",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the Big Bang theory.",
    "underline": false
   }
  ],
  "options": [
   "detected",
   "coming",
   "discover",
   "strongly supported"
  ],
  "answer": 2,
  "correction": "discover → discovery",
  "explanation": "After the article \"a\", a noun is needed for the appositive, so the verb \"discover\" must become the noun \"discovery\".",
  "detail": "Word form (verb vs. noun)"
 },
 {
  "id": "P01-W25",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Saturn is so ",
    "underline": false
   },
   {
    "text": "low",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in density that it would float in water, a property that ",
    "underline": false
   },
   {
    "text": "makes",
    "underline": true,
    "label": "B"
   },
   {
    "text": " it ",
    "underline": false
   },
   {
    "text": "different with",
    "underline": true,
    "label": "C"
   },
   {
    "text": " every ",
    "underline": false
   },
   {
    "text": "other",
    "underline": true,
    "label": "D"
   },
   {
    "text": " planet in the solar system.",
    "underline": false
   }
  ],
  "options": [
   "low",
   "makes",
   "different with",
   "other"
  ],
  "answer": 2,
  "correction": "different with → different from",
  "explanation": "The standard expression in written American English is \"different from\", not \"different with\".",
  "detail": "Preposition (different from)"
 },
 {
  "id": "P02-S01",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ the Articles of Confederation created a national legislature, they gave Congress no power to levy taxes directly on individuals, a weakness that crippled the early republic.",
  "options": [
   "Despite",
   "Although",
   "Because of",
   "In spite"
  ],
  "answer": 1,
  "explanation": "Adverb clause connector vs. preposition: the blank is followed by a full clause (subject + the verb \"created\"), so it needs the conjunction \"Although\", which also fits the contrast in meaning. \"Despite\" and \"Because of\" are prepositions that can only be followed by a noun phrase, not a clause.",
  "detail": "Adverb clause connector vs preposition"
 },
 {
  "id": "P02-S02",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The Federalist Papers, a series of eighty-five essays written by Alexander Hamilton, James Madison, and John Jay, _______ New York voters to ratify the proposed Constitution in 1787 and 1788.",
  "options": [
   "urging",
   "which urged",
   "to urge",
   "urged"
  ],
  "answer": 3,
  "explanation": "Missing main verb: the subject \"The Federalist Papers\" is followed by a long appositive and then needs the finite verb \"urged\". \"which urged\" creates a relative clause, so the sentence still has no main verb; \"urging\" and \"to urge\" are not finite verbs.",
  "detail": "Missing main verb"
 },
 {
  "id": "P02-S03",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "The first ten amendments _______ to the Constitution in 1791 are collectively known as the Bill of Rights, a set of guarantees that limits the power of the federal government over individuals.",
  "options": [
   "they were added",
   "were added",
   "having added",
   "added"
  ],
  "answer": 3,
  "explanation": "Reduced adjective clause: \"added\" is the short form of \"that were added\" (passive) and modifies \"The first ten amendments\". \"were added\" produces two main verbs (\"were added\" and \"are\"), while \"having added\" is active, even though the amendments are the things that were added.",
  "detail": "Reduced adjective clause (past participle)"
 },
 {
  "id": "P02-S04",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Thurgood Marshall, _______ arguments before the Supreme Court helped win the Brown v. Board of Education decision in 1954, later became the first African American justice to serve on that Court.",
  "options": [
   "who",
   "whose",
   "his",
   "whom"
  ],
  "answer": 1,
  "explanation": "Adjective clause with a possessive relative pronoun: \"whose arguments\" means the arguments belonging to Thurgood Marshall. \"who\" and \"whom\" cannot be followed directly by the noun \"arguments\" to show possession, and \"his\" is not a clause connector, so the sentence breaks down.",
  "detail": "Relative pronoun (whose)"
 },
 {
  "id": "P02-S05",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the Nineteenth Amendment was ratified in 1920 _______ the right to vote in elections throughout the United States.",
  "options": [
   "did women gain",
   "women gained",
   "women did gain",
   "gained women"
  ],
  "answer": 0,
  "explanation": "Inversion after a negative expression at the start of a sentence: after \"Not until ...\", the main clause must follow the pattern auxiliary + subject + verb, which is \"did women gain\". \"women gained\" uses normal word order, so it is wrong, and \"gained women\" inverts the order without an auxiliary.",
  "detail": "Inversion after Not until"
 },
 {
  "id": "P02-S06",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ the Electoral College fail to produce a majority for any presidential candidate, the House of Representatives would choose the president from among the top three contenders.",
  "options": [
   "Should",
   "Whether",
   "Had",
   "Were"
  ],
  "answer": 0,
  "explanation": "Conditional inversion without \"if\": \"Should + subject + base verb (fail)\" means \"If the Electoral College should fail\". \"Had\" would have to be followed by a past participle (failed), and \"Were\" by \"to fail\", so neither fits the base form \"fail\".",
  "detail": "Conditional inversion without if"
 },
 {
  "id": "P02-S07",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "_______, the Louisiana Purchase of 1803 roughly doubled the territory of the United States at a cost of about fifteen million dollars.",
  "options": [
   "It was a land deal negotiated with France",
   "Was a land deal negotiated with France",
   "A land deal negotiated with France",
   "Which was a land deal negotiated with France"
  ],
  "answer": 2,
  "explanation": "Appositive: the noun phrase \"A land deal negotiated with France\" describes the subject \"the Louisiana Purchase\". \"It was a land deal ...\" is a complete clause separated from the main clause only by a comma (a comma splice), and \"Which was ...\" cannot open a sentence as a relative clause.",
  "detail": "Appositive"
 },
 {
  "id": "P02-S08",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ the Constitution should be interpreted strictly or broadly was a central dispute between Thomas Jefferson and Alexander Hamilton during the debate over a national bank.",
  "options": [
   "Whether",
   "If",
   "What",
   "Because"
  ],
  "answer": 0,
  "explanation": "Noun clause as subject: \"Whether ... or ...\" forms the subject of the verb \"was\" and matches the choice \"strictly or broadly\". \"If\" is not used for a noun clause in subject position, and \"What\" needs a missing element inside its clause.",
  "detail": "Noun clause as subject (whether)"
 },
 {
  "id": "P02-S09",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the Twenty-second Amendment took effect in 1951, no president _______ more than twice.",
  "options": [
   "has been elected",
   "has elected",
   "was electing",
   "had been elected"
  ],
  "answer": 0,
  "explanation": "Passive with the present perfect: \"since + a point in past time\" requires the present perfect, and a president is elected by others (passive), so \"has been elected\". \"has elected\" is active, and \"had been elected\" (past perfect) does not fit \"since\", which continues up to the present.",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P02-S10",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The Stamp Act of 1765 provoked _______ widespread resistance in the American colonies that Parliament repealed it the following year.",
  "options": [
   "so",
   "a such",
   "very",
   "such"
  ],
  "answer": 3,
  "explanation": "The \"such ... that\" structure: before an adjective + uncountable noun (\"widespread resistance\"), \"such\" is used, not \"so\". \"so\" is followed directly by an adjective or adverb with no noun, and \"very\" cannot pair with \"that\" to express a result.",
  "detail": "Such ... that"
 },
 {
  "id": "P02-S11",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "The Constitution requires that a person _______ at least thirty-five years old in order to serve as president of the United States.",
  "options": [
   "is being",
   "will be",
   "be",
   "to be"
  ],
  "answer": 2,
  "explanation": "Subjunctive after \"require that\": the verb in the \"that\" clause uses the base form, which is \"be\". \"will be\" and \"is being\" are not subjunctive forms, and \"to be\" cannot be the finite verb in a \"that\" clause.",
  "detail": "Subjunctive after require that"
 },
 {
  "id": "P02-S12",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "It was the Supreme Court's ruling in Marbury v. Madison _______ firmly established the principle of judicial review in American constitutional law.",
  "options": [
   "it",
   "that",
   "what",
   "when"
  ],
  "answer": 1,
  "explanation": "The cleft sentence \"It was ... that\": the emphasized part (\"the Supreme Court's ruling in Marbury v. Madison\") is followed by \"that\", which also serves as the subject of \"established\". \"what\" is not used in this cleft pattern, and \"it\" adds a subject with no connector.",
  "detail": "Cleft sentence (It was ... that)"
 },
 {
  "id": "P02-S13",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The longer the debate over the Equal Rights Amendment continued during the 1970s, _______ its opponents became in their campaign against ratification.",
  "options": [
   "more determined",
   "the most determined",
   "the more determined",
   "so more determined"
  ],
  "answer": 2,
  "explanation": "The double comparative pattern \"the + comparative ..., the + comparative ...\": because the first part is \"The longer\", the second part must be \"the more determined\". \"more determined\" is missing \"the\", and \"the most determined\" is a superlative, not a comparative.",
  "detail": "Double comparative (the more ... the more)"
 },
 {
  "id": "P02-S14",
  "part": "Part A: Structure",
  "topic": "Paired Conjunctions",
  "question": "The Civil Rights Act of 1964 not only outlawed discrimination in public accommodations _______ employment discrimination based on race, color, religion, sex, or national origin.",
  "options": [
   "and prohibited also",
   "but it prohibiting",
   "but also prohibited",
   "as well prohibited"
  ],
  "answer": 2,
  "explanation": "The correlative conjunction \"not only ... but also\": \"not only outlawed\" must be paired with \"but also prohibited\", whose verb form is parallel. \"but it prohibiting\" uses an -ing form that is not parallel with \"outlawed\", and \"and prohibited also\" does not complete the \"not only\" pair.",
  "detail": "Not only ... but also"
 },
 {
  "id": "P02-S15",
  "part": "Part A: Structure",
  "topic": "Participial Phrases",
  "question": "Drafted largely by Thomas Jefferson and adopted by the Second Continental Congress in July 1776, _______ the reasons the thirteen colonies were declaring their independence from Great Britain.",
  "options": [
   "the colonists used the Declaration to state",
   "Jefferson's Declaration of Independence explaining",
   "there was an explanation in the Declaration of",
   "the Declaration of Independence explained"
  ],
  "answer": 3,
  "explanation": "An introductory participial phrase must modify the correct subject: the thing that was \"drafted\" and \"adopted\" is the declaration, so the subject is \"the Declaration of Independence\" with the verb \"explained\". \"the colonists used ...\" makes the opening phrase dangle, because the colonists were not drafted by Jefferson, and \"Jefferson's Declaration ... explaining\" has no main verb.",
  "detail": "Introductory participial phrase (agent)"
 },
 {
  "id": "P02-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "Each of the ",
    "underline": false
   },
   {
    "text": "three branches",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the federal government ",
    "underline": false
   },
   {
    "text": "has",
    "underline": true,
    "label": "B"
   },
   {
    "text": " specific powers, but the system of checks and balances among them ",
    "underline": false
   },
   {
    "text": "prevent",
    "underline": true,
    "label": "C"
   },
   {
    "text": " any single branch from ",
    "underline": false
   },
   {
    "text": "becoming",
    "underline": true,
    "label": "D"
   },
   {
    "text": " too powerful.",
    "underline": false
   }
  ],
  "options": [
   "three branches",
   "has",
   "prevent",
   "becoming"
  ],
  "answer": 2,
  "correction": "prevent → prevents",
  "explanation": "Subject-verb agreement: the subject is \"the system\" (singular), not \"checks and balances\" or \"them\" in the intervening phrase, so the verb must be \"prevents\", not \"prevent\".",
  "detail": "Subject-verb agreement"
 },
 {
  "id": "P02-W02",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Abraham Lincoln's ",
    "underline": false
   },
   {
    "text": "careful",
    "underline": true,
    "label": "A"
   },
   {
    "text": " worded Emancipation Proclamation ",
    "underline": false
   },
   {
    "text": "applied",
    "underline": true,
    "label": "B"
   },
   {
    "text": " only to areas in rebellion against the Union, so it ",
    "underline": false
   },
   {
    "text": "did not",
    "underline": true,
    "label": "C"
   },
   {
    "text": " free enslaved people in the loyal border ",
    "underline": false
   },
   {
    "text": "states",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "careful",
   "applied",
   "did not",
   "states"
  ],
  "answer": 0,
  "correction": "careful → carefully",
  "explanation": "Adjective vs. adverb: a word that modifies the participle \"worded\" must be the adverb \"carefully\", not the adjective \"careful\".",
  "detail": "Adjective vs adverb"
 },
 {
  "id": "P02-W03",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Under the Constitution, each ",
    "underline": false
   },
   {
    "text": "state",
    "underline": true,
    "label": "A"
   },
   {
    "text": " is ",
    "underline": false
   },
   {
    "text": "entitled",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to two senators regardless of ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "C"
   },
   {
    "text": " population, but the number of representatives a state sends to the House depends on ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "D"
   },
   {
    "text": " population.",
    "underline": false
   }
  ],
  "options": [
   "state",
   "entitled",
   "its",
   "their"
  ],
  "answer": 3,
  "correction": "their → its",
  "explanation": "Pronoun-antecedent agreement: \"their\" refers to \"a state\", which is singular, so it must be \"its\", just like \"its population\" earlier in the sentence.",
  "detail": "Pronoun-antecedent agreement"
 },
 {
  "id": "P02-W04",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Before the Sixteenth Amendment ",
    "underline": false
   },
   {
    "text": "was ratified",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in 1913, a federal income tax was ",
    "underline": false
   },
   {
    "text": "difficult",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "to impose",
    "underline": true,
    "label": "C"
   },
   {
    "text": " because the Supreme Court had insisted on ",
    "underline": false
   },
   {
    "text": "to treat",
    "underline": true,
    "label": "D"
   },
   {
    "text": " it as a direct tax that had to be apportioned among the states by population.",
    "underline": false
   }
  ],
  "options": [
   "was ratified",
   "difficult",
   "to impose",
   "to treat"
  ],
  "answer": 3,
  "correction": "to treat → treating",
  "explanation": "Gerund vs. infinitive: after the preposition \"on\" (insisted on), the gerund \"treating\" must be used, not the infinitive \"to treat\".",
  "detail": "Gerund vs infinitive"
 },
 {
  "id": "P02-W05",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "One of the most ",
    "underline": false
   },
   {
    "text": "significant amendment",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ratified during Reconstruction, the Fourteenth Amendment ",
    "underline": false
   },
   {
    "text": "granted",
    "underline": true,
    "label": "B"
   },
   {
    "text": " citizenship to all persons ",
    "underline": false
   },
   {
    "text": "born",
    "underline": true,
    "label": "C"
   },
   {
    "text": " or naturalized in the United States and ",
    "underline": false
   },
   {
    "text": "promised",
    "underline": true,
    "label": "D"
   },
   {
    "text": " equal protection of the laws to every person within a state's jurisdiction.",
    "underline": false
   }
  ],
  "options": [
   "significant amendment",
   "granted",
   "born",
   "promised"
  ],
  "answer": 0,
  "correction": "significant amendment → significant amendments",
  "explanation": "The noun after \"one of the most ...\" must be plural: \"one of the most significant amendments\", not \"amendment\".",
  "detail": "Plural noun after one of the"
 },
 {
  "id": "P02-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Under the Constitution, a bill that ",
    "underline": false
   },
   {
    "text": "has passed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " both houses of Congress ",
    "underline": false
   },
   {
    "text": "must sent",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to the president, who ",
    "underline": false
   },
   {
    "text": "may sign",
    "underline": true,
    "label": "C"
   },
   {
    "text": " it into law or ",
    "underline": false
   },
   {
    "text": "return",
    "underline": true,
    "label": "D"
   },
   {
    "text": " it with objections.",
    "underline": false
   }
  ],
  "options": [
   "has passed",
   "must sent",
   "may sign",
   "return"
  ],
  "answer": 1,
  "correction": "must sent → must be sent",
  "explanation": "Verb form after a modal: the bill is sent by someone (passive), so \"must\" must be followed by \"be sent\"; \"must sent\" is wrong because a modal must be followed by a base form.",
  "detail": "Verb form after modal"
 },
 {
  "id": "P02-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "By the time the Constitutional Convention ",
    "underline": false
   },
   {
    "text": "adjourned",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in September 1787, ",
    "underline": false
   },
   {
    "text": "its delegates",
    "underline": true,
    "label": "B"
   },
   {
    "text": " had ",
    "underline": false
   },
   {
    "text": "wrote",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a document that ",
    "underline": false
   },
   {
    "text": "would establish",
    "underline": true,
    "label": "D"
   },
   {
    "text": " a far stronger national government.",
    "underline": false
   }
  ],
  "options": [
   "adjourned",
   "its delegates",
   "wrote",
   "would establish"
  ],
  "answer": 2,
  "correction": "wrote → written",
  "explanation": "Irregular past participle: after \"had\" (past perfect), the past participle \"written\" is needed, not the simple past \"wrote\".",
  "detail": "Irregular past participle"
 },
 {
  "id": "P02-W08",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "John Marshall, ",
    "underline": false
   },
   {
    "text": "the",
    "underline": true,
    "label": "A"
   },
   {
    "text": " chief justice ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " led the Supreme Court from 1801 to 1835, ",
    "underline": false
   },
   {
    "text": "greatly",
    "underline": true,
    "label": "C"
   },
   {
    "text": " strengthened the federal judiciary through rulings that ",
    "underline": false
   },
   {
    "text": "asserted",
    "underline": true,
    "label": "D"
   },
   {
    "text": " national authority over the states.",
    "underline": false
   }
  ],
  "options": [
   "the",
   "which",
   "greatly",
   "asserted"
  ],
  "answer": 1,
  "correction": "which → who",
  "explanation": "Relative pronoun for people: a \"chief justice\" is a person, so \"who\" must be used, not \"which\", which is used for things.",
  "detail": "Relative pronoun who vs which"
 },
 {
  "id": "P02-W09",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "ratification",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the Thirteenth Amendment in 1865 ",
    "underline": false
   },
   {
    "text": "formally",
    "underline": true,
    "label": "B"
   },
   {
    "text": " abolished slavery throughout the United States, except as ",
    "underline": false
   },
   {
    "text": "punish",
    "underline": true,
    "label": "C"
   },
   {
    "text": " for a crime, ",
    "underline": false
   },
   {
    "text": "ending",
    "underline": true,
    "label": "D"
   },
   {
    "text": " a system that had existed since colonial times.",
    "underline": false
   }
  ],
  "options": [
   "ratification",
   "formally",
   "punish",
   "ending"
  ],
  "answer": 2,
  "correction": "punish → punishment",
  "explanation": "Word form: after \"except as\", the noun \"punishment\" is needed, not the verb \"punish\".",
  "detail": "Word form (verb vs noun)"
 },
 {
  "id": "P02-W10",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Franklin D. Roosevelt's New Deal ",
    "underline": false
   },
   {
    "text": "established",
    "underline": true,
    "label": "A"
   },
   {
    "text": " so ",
    "underline": false
   },
   {
    "text": "many",
    "underline": true,
    "label": "B"
   },
   {
    "text": " new federal programs that critics complained about the ",
    "underline": false
   },
   {
    "text": "amount",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of agencies ",
    "underline": false
   },
   {
    "text": "competing",
    "underline": true,
    "label": "D"
   },
   {
    "text": " for authority in Washington.",
    "underline": false
   }
  ],
  "options": [
   "established",
   "many",
   "amount",
   "competing"
  ],
  "answer": 2,
  "correction": "amount → number",
  "explanation": "Countable vs. uncountable nouns: \"agencies\" is a plural countable noun, so it must be \"the number of agencies\", not \"the amount of\", which is used with uncountable nouns.",
  "detail": "Amount vs number"
 },
 {
  "id": "P02-W11",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "In ",
    "underline": false
   },
   {
    "text": "an",
    "underline": true,
    "label": "A"
   },
   {
    "text": " unanimous decision ",
    "underline": false
   },
   {
    "text": "handed down",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in 1954, the Supreme Court ",
    "underline": false
   },
   {
    "text": "declared",
    "underline": true,
    "label": "C"
   },
   {
    "text": " that state laws establishing separate public schools for Black and white students ",
    "underline": false
   },
   {
    "text": "were",
    "underline": true,
    "label": "D"
   },
   {
    "text": " unconstitutional.",
    "underline": false
   }
  ],
  "options": [
   "an",
   "handed down",
   "declared",
   "were"
  ],
  "answer": 0,
  "correction": "an → a",
  "explanation": "Article: \"unanimous\" begins with the consonant sound /j/ (\"yu-\"), so the article is \"a unanimous\", not \"an\".",
  "detail": "Article a vs an"
 },
 {
  "id": "P02-W12",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Many Anti-Federalists ",
    "underline": false
   },
   {
    "text": "opposed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the Constitution because they ",
    "underline": false
   },
   {
    "text": "feared",
    "underline": true,
    "label": "B"
   },
   {
    "text": " that a strong central government would ",
    "underline": false
   },
   {
    "text": "eventually",
    "underline": true,
    "label": "C"
   },
   {
    "text": " deprive citizens ",
    "underline": false
   },
   {
    "text": "from",
    "underline": true,
    "label": "D"
   },
   {
    "text": " their individual liberties.",
    "underline": false
   }
  ],
  "options": [
   "opposed",
   "feared",
   "eventually",
   "from"
  ],
  "answer": 3,
  "correction": "from → of",
  "explanation": "Preposition in a fixed expression: the verb \"deprive\" pairs with \"of\" (deprive someone of something), not \"from\".",
  "detail": "Preposition in fixed expression"
 },
 {
  "id": "P02-W13",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "When the Continental Congress ",
    "underline": false
   },
   {
    "text": "needed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " money to fight the Revolutionary War, it ",
    "underline": false
   },
   {
    "text": "could not",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "rise",
    "underline": true,
    "label": "C"
   },
   {
    "text": " taxes directly, so it ",
    "underline": false
   },
   {
    "text": "relied",
    "underline": true,
    "label": "D"
   },
   {
    "text": " heavily on loans and paper currency.",
    "underline": false
   }
  ],
  "options": [
   "needed",
   "could not",
   "rise",
   "relied"
  ],
  "answer": 2,
  "correction": "rise → raise",
  "explanation": "The rise/raise pair: \"raise\" is a transitive verb that needs an object (taxes), while \"rise\" is intransitive, so it must be \"raise taxes\".",
  "detail": "Rise vs raise"
 },
 {
  "id": "P02-W14",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "After the Philadelphia convention ended, many delegates ",
    "underline": false
   },
   {
    "text": "returned back",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to their home states, where they ",
    "underline": false
   },
   {
    "text": "campaigned",
    "underline": true,
    "label": "B"
   },
   {
    "text": " vigorously ",
    "underline": false
   },
   {
    "text": "for",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ratification ",
    "underline": false
   },
   {
    "text": "before",
    "underline": true,
    "label": "D"
   },
   {
    "text": " specially elected state conventions.",
    "underline": false
   }
  ],
  "options": [
   "returned back",
   "campaigned",
   "for",
   "before"
  ],
  "answer": 0,
  "correction": "returned back → returned",
  "explanation": "Redundancy: \"return\" already means go back, so \"back\" is unnecessary; \"returned\" alone is enough.",
  "detail": "Redundancy"
 },
 {
  "id": "P02-W15",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Under the Articles of Confederation, the national government ",
    "underline": false
   },
   {
    "text": "had",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "hardly no",
    "underline": true,
    "label": "B"
   },
   {
    "text": " power to regulate commerce among the states, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "C"
   },
   {
    "text": " often ",
    "underline": false
   },
   {
    "text": "imposed",
    "underline": true,
    "label": "D"
   },
   {
    "text": " tariffs on one another's goods.",
    "underline": false
   }
  ],
  "options": [
   "had",
   "hardly no",
   "which",
   "imposed"
  ],
  "answer": 1,
  "correction": "hardly no → hardly any",
  "explanation": "Double negative: \"hardly\" already has a negative meaning, so it cannot be combined with \"no\"; the correct form is \"hardly any\".",
  "detail": "Double negative"
 },
 {
  "id": "P02-W16",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "The Supreme Court ",
    "underline": false
   },
   {
    "text": "has decided",
    "underline": true,
    "label": "A"
   },
   {
    "text": " Marbury v. Madison in 1803, and that ruling ",
    "underline": false
   },
   {
    "text": "has served",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ever since as the ",
    "underline": false
   },
   {
    "text": "foundation",
    "underline": true,
    "label": "C"
   },
   {
    "text": " for the power of federal courts to ",
    "underline": false
   },
   {
    "text": "strike down",
    "underline": true,
    "label": "D"
   },
   {
    "text": " unconstitutional laws.",
    "underline": false
   }
  ],
  "options": [
   "has decided",
   "has served",
   "foundation",
   "strike down"
  ],
  "answer": 0,
  "correction": "has decided → decided",
  "explanation": "Tense with a time marker: \"in 1803\" is a specific past time, so it must be the simple past \"decided\", not the present perfect \"has decided\".",
  "detail": "Tense with time marker"
 },
 {
  "id": "P02-W17",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "The Homestead Act of 1862 ",
    "underline": false
   },
   {
    "text": "allowed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " settlers to claim 160 acres of public land ",
    "underline": false
   },
   {
    "text": "provided that",
    "underline": true,
    "label": "B"
   },
   {
    "text": " they lived on it for five years, ",
    "underline": false
   },
   {
    "text": "built",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a dwelling, and ",
    "underline": false
   },
   {
    "text": "cultivating",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the soil.",
    "underline": false
   }
  ],
  "options": [
   "allowed",
   "provided that",
   "built",
   "cultivating"
  ],
  "answer": 3,
  "correction": "cultivating → cultivated",
  "explanation": "Parallel structure: the series \"lived ..., built ..., and ...\" uses past tense forms, so the last item must be \"cultivated\", not \"cultivating\".",
  "detail": "Parallel structure"
 },
 {
  "id": "P02-W18",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "The Civil War, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " lasted from 1861 to 1865, remains ",
    "underline": false
   },
   {
    "text": "the most deadliest",
    "underline": true,
    "label": "B"
   },
   {
    "text": " war in United States history, having ",
    "underline": false
   },
   {
    "text": "claimed",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the lives of ",
    "underline": false
   },
   {
    "text": "more than",
    "underline": true,
    "label": "D"
   },
   {
    "text": " 600,000 soldiers.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "the most deadliest",
   "claimed",
   "more than"
  ],
  "answer": 1,
  "correction": "the most deadliest → the deadliest",
  "explanation": "Superlative form: \"deadly\" already forms its superlative with -est (\"the deadliest\"), so \"most\" must not be added as well.",
  "detail": "Superlative form"
 },
 {
  "id": "P02-W19",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Many colonists ",
    "underline": false
   },
   {
    "text": "became",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "deeply",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "frustrated",
    "underline": true,
    "label": "C"
   },
   {
    "text": " by the Coercive Acts of 1774, which they regarded as a ",
    "underline": false
   },
   {
    "text": "humiliated",
    "underline": true,
    "label": "D"
   },
   {
    "text": " punishment for the Boston Tea Party.",
    "underline": false
   }
  ],
  "options": [
   "became",
   "deeply",
   "frustrated",
   "humiliated"
  ],
  "answer": 3,
  "correction": "humiliated → humiliating",
  "explanation": "-ing vs. -ed participial adjectives: the punishment is what causes the feeling of humiliation, so \"humiliating\" is used; \"humiliated\" describes a person who feels humiliated.",
  "detail": "Present vs past participle adjective"
 },
 {
  "id": "P02-W20",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "In free speech cases, the Supreme Court ",
    "underline": false
   },
   {
    "text": "has developed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " several ",
    "underline": false
   },
   {
    "text": "criterion",
    "underline": true,
    "label": "B"
   },
   {
    "text": " for deciding ",
    "underline": false
   },
   {
    "text": "whether",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a government restriction on expression ",
    "underline": false
   },
   {
    "text": "is",
    "underline": true,
    "label": "D"
   },
   {
    "text": " constitutional.",
    "underline": false
   }
  ],
  "options": [
   "has developed",
   "criterion",
   "whether",
   "is"
  ],
  "answer": 1,
  "correction": "criterion → criteria",
  "explanation": "Irregular plural: after \"several\", a plural is needed, and the plural of \"criterion\" is \"criteria\".",
  "detail": "Irregular plural (criteria)"
 },
 {
  "id": "P02-W21",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The power to declare war, ",
    "underline": false
   },
   {
    "text": "along with",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the authority to raise armies and maintain a navy, ",
    "underline": false
   },
   {
    "text": "belong",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to Congress rather than ",
    "underline": false
   },
   {
    "text": "to",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the president, ",
    "underline": false
   },
   {
    "text": "according to",
    "underline": true,
    "label": "D"
   },
   {
    "text": " Article I.",
    "underline": false
   }
  ],
  "options": [
   "along with",
   "belong",
   "to",
   "according to"
  ],
  "answer": 1,
  "correction": "belong → belongs",
  "explanation": "Subject-verb agreement: the subject is \"The power\" (singular); the phrase \"along with ...\" does not make the subject plural, so the verb is \"belongs\".",
  "detail": "Subject-verb agreement"
 },
 {
  "id": "P02-W22",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Although the Fifteenth Amendment ",
    "underline": false
   },
   {
    "text": "prohibited",
    "underline": true,
    "label": "A"
   },
   {
    "text": " racial discrimination in voting, ",
    "underline": false
   },
   {
    "text": "many",
    "underline": true,
    "label": "B"
   },
   {
    "text": " Southern states used poll taxes, literacy tests, and ",
    "underline": false
   },
   {
    "text": "another",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "restrictive",
    "underline": true,
    "label": "D"
   },
   {
    "text": " devices to keep Black citizens from the polls for decades.",
    "underline": false
   }
  ],
  "options": [
   "prohibited",
   "many",
   "another",
   "restrictive"
  ],
  "answer": 2,
  "correction": "another → other",
  "explanation": "The other/another pair: \"another\" is only for singular nouns, but \"devices\" is plural, so it must be \"other\".",
  "detail": "Other vs another"
 },
 {
  "id": "P02-W23",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "The Northwest Ordinance of 1787, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "established",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a process ",
    "underline": false
   },
   {
    "text": "by which",
    "underline": true,
    "label": "C"
   },
   {
    "text": " new states could join the Union, also prohibited slavery in the territory ",
    "underline": false
   },
   {
    "text": "what",
    "underline": true,
    "label": "D"
   },
   {
    "text": " it governed.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "established",
   "by which",
   "what"
  ],
  "answer": 3,
  "correction": "what → that",
  "explanation": "Relative pronoun: to modify the noun \"the territory\", \"that\" (or \"which\") is used, not \"what\", which has no antecedent.",
  "detail": "Relative pronoun misuse"
 },
 {
  "id": "P02-W24",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "The Declaration of Independence ",
    "underline": false
   },
   {
    "text": "lists",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "much",
    "underline": true,
    "label": "B"
   },
   {
    "text": " grievances against King George III, ",
    "underline": false
   },
   {
    "text": "accusing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " him of ",
    "underline": false
   },
   {
    "text": "imposing",
    "underline": true,
    "label": "D"
   },
   {
    "text": " taxes without the consent of the colonists.",
    "underline": false
   }
  ],
  "options": [
   "lists",
   "much",
   "accusing",
   "imposing"
  ],
  "answer": 1,
  "correction": "much → many",
  "explanation": "Countable vs. uncountable nouns: \"grievances\" is a plural countable noun, so it must be \"many\", not \"much\".",
  "detail": "Much vs many"
 },
 {
  "id": "P02-W25",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Suffragists ",
    "underline": false
   },
   {
    "text": "had campaign",
    "underline": true,
    "label": "A"
   },
   {
    "text": " for the right to vote for ",
    "underline": false
   },
   {
    "text": "more than",
    "underline": true,
    "label": "B"
   },
   {
    "text": " seventy years ",
    "underline": false
   },
   {
    "text": "before",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the Nineteenth Amendment ",
    "underline": false
   },
   {
    "text": "finally",
    "underline": true,
    "label": "D"
   },
   {
    "text": " secured that right for women in 1920.",
    "underline": false
   }
  ],
  "options": [
   "had campaign",
   "more than",
   "before",
   "finally"
  ],
  "answer": 0,
  "correction": "had campaign → had campaigned",
  "explanation": "Verb form after the auxiliary \"had\": the past perfect needs a past participle, so \"had campaigned\", not \"had campaign\".",
  "detail": "Verb form after had"
 },
 {
  "id": "P03-S01",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The giant sequoias of the Sierra Nevada, some of which are estimated to be more than two thousand years old, _______ among the most massive single-stem trees known to science.",
  "options": [
   "being counted",
   "which are counted",
   "to be counted",
   "are counted"
  ],
  "answer": 3,
  "explanation": "The sentence is missing a main verb for the subject \"The giant sequoias\"; the clause \"some of which...\" is only an interrupting modifier, so \"are counted\" completes the predicate. The option \"which are counted\" just creates another relative clause, so the sentence still has no main verb.",
  "detail": "Missing main verb"
 },
 {
  "id": "P03-S02",
  "part": "Part A: Structure",
  "topic": "Missing Subject / Subject + Verb",
  "question": "In tropical rain forests, _______ compete intensely for the limited sunlight that filters through the dense upper canopy.",
  "options": [
   "because epiphytes and young trees",
   "epiphytes and young trees that",
   "epiphytes and young trees, they",
   "epiphytes and young trees"
  ],
  "answer": 3,
  "explanation": "The verb \"compete\" needs a subject, and the noun phrase \"epiphytes and young trees\" fills that slot correctly. \"because ...\" turns it into a dependent clause so there is no main clause, \"...that\" creates a relative clause with no main verb, and \"..., they\" produces a double subject.",
  "detail": "Missing subject"
 },
 {
  "id": "P03-S03",
  "part": "Part A: Structure",
  "topic": "Missing Subject / Subject + Verb",
  "question": "During the height of summer, _______ well over a thousand eggs in a single day, a combined mass that can exceed her own body weight.",
  "options": [
   "a healthy honeybee queen laying",
   "laying a healthy honeybee queen",
   "a healthy honeybee queen can lay",
   "that a healthy honeybee queen lays"
  ],
  "answer": 2,
  "explanation": "The sentence is missing both a subject and a main verb, and \"a healthy honeybee queen can lay\" supplies both. The option \"that a healthy honeybee queen lays\" only forms a noun clause (a dependent clause), and \"a healthy honeybee queen laying\" has no finite verb.",
  "detail": "Missing subject and verb"
 },
 {
  "id": "P03-S04",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ their name, the flying lemurs of Southeast Asia are neither true lemurs nor capable of powered flight; instead, they glide between trees on broad membranes of skin.",
  "options": [
   "Despite",
   "Although",
   "Even though",
   "In spite"
  ],
  "answer": 0,
  "explanation": "After the blank there is only the noun phrase \"their name\" (no verb), so the preposition \"Despite\" is needed. \"Although\" and \"Even though\" are conjunctions that must be followed by a clause (subject + verb), and \"In spite\" is incomplete without \"of\".",
  "detail": "Preposition vs. adverb-clause connector"
 },
 {
  "id": "P03-S05",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "The coelacanth, a lobe-finned fish _______ to have vanished along with the dinosaurs, was rediscovered off the coast of South Africa in 1938.",
  "options": [
   "once believing",
   "once believed",
   "was once believed",
   "which once believed"
  ],
  "answer": 1,
  "explanation": "A passive reduced adjective clause is needed (\"which was once believed\" → \"once believed\") because the fish is the thing that was believed to be extinct, not the one doing the believing. \"which once believed\" has an active meaning, so it is wrong, and \"was once believed\" adds a second verb outside any clause.",
  "detail": "Reduced adjective clause (participial phrase)"
 },
 {
  "id": "P03-S06",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Mycorrhizal fungi form close partnerships with the roots of most land plants, _______ the fungi receive sugars in exchange for supplying water and mineral nutrients.",
  "options": [
   "which",
   "in which",
   "that",
   "whose"
  ],
  "answer": 1,
  "explanation": "The clause after the blank is already complete (\"the fungi receive sugars\"), so what is needed is a preposition + relative pronoun, \"in which\" (= in that partnership). \"which\" alone is wrong because the clause has no empty subject or object position, and \"that\" cannot be used after a comma.",
  "detail": "Adjective clause with preposition + relative pronoun"
 },
 {
  "id": "P03-S07",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "_______, the axolotl typically retains its larval features, including feathery external gills, throughout its adult life, a condition known as neoteny.",
  "options": [
   "A salamander native to lakes near Mexico City",
   "It is a salamander native to lakes near Mexico City",
   "Being native salamander to lakes near Mexico City",
   "The salamander is native to lakes near Mexico City"
  ],
  "answer": 0,
  "explanation": "This opening part must be an appositive (a noun phrase that describes \"the axolotl\"), namely \"A salamander native to lakes near Mexico City\". The options \"It is a salamander...\" and \"The salamander is native...\" are complete clauses, so they create a comma splice.",
  "detail": "Appositive"
 },
 {
  "id": "P03-S08",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ migrating monarch butterflies find their way to the same overwintering forests in central Mexico remains a subject of active research, since the butterflies that arrive there have never made the journey before.",
  "options": [
   "How",
   "That how",
   "The way how",
   "How do"
  ],
  "answer": 0,
  "explanation": "The subject of the sentence is the noun clause \"How migrating monarch butterflies find their way...\" in statement word order (subject + verb), and the main verb is \"remains\". \"How do\" is wrong because it uses question word order inside a noun clause, and \"The way how\" is not standard English.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P03-S09",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the development of the electron microscope in the twentieth century _______ the fine internal structure of mitochondria and chloroplasts in detail.",
  "options": [
   "scientists could observe",
   "could observe scientists",
   "scientists did observe",
   "could scientists observe"
  ],
  "answer": 3,
  "explanation": "A sentence that begins with \"Not until...\" requires inversion in the main clause: the auxiliary comes before the subject, giving \"could scientists observe\". \"scientists could observe\" is not inverted, and \"could observe scientists\" places the subject after the main verb.",
  "detail": "Inversion after negative expression (Not until)"
 },
 {
  "id": "P03-S10",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ the wolves not been reintroduced to Yellowstone National Park in the mid-1990s, elk populations might have continued to overbrowse the willows along its streams.",
  "options": [
   "If",
   "Have",
   "Were",
   "Had"
  ],
  "answer": 3,
  "explanation": "This is a type 3 conditional with inversion and no \"if\": \"Had the wolves not been reintroduced\" (= If the wolves had not been reintroduced). \"If\" is wrong because \"If the wolves not been\" has no auxiliary \"had\", and \"Were\" does not fit with \"been\".",
  "detail": "Conditional inversion without if"
 },
 {
  "id": "P03-S11",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Beneath the bark of a woody stem _______, the tissue whose cell divisions produce new layers of xylem and phloem each growing season.",
  "options": [
   "the vascular cambium it lies",
   "lies the vascular cambium",
   "lying the vascular cambium",
   "does the vascular cambium lie"
  ],
  "answer": 1,
  "explanation": "This is inversion after a place expression: when a phrase of place opens the sentence, an intransitive main verb can come before the subject (\"lies the vascular cambium\"), and the appositive \"the tissue...\" then attaches to that subject. \"does the vascular cambium lie\" is wrong because inversion with the auxiliary \"do\" is used after negative expressions or \"only\", not after a place phrase; \"the vascular cambium it lies\" has a double subject, and \"lying\" is not a finite verb.",
  "detail": "Inversion after place expression"
 },
 {
  "id": "P03-S12",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "In many plant species, the longer a seed remains in storage, _______ its chances of germinating successfully once conditions become favorable.",
  "options": [
   "lower are",
   "the lower",
   "the lowest",
   "so lower"
  ],
  "answer": 1,
  "explanation": "The structure \"the + comparative..., the + comparative...\" requires the second part to begin with \"the\" as well: \"the lower its chances\". \"lower are\" is missing \"the\", and \"the lowest\" is a superlative, not a comparative.",
  "detail": "Double comparative (the -er..., the -er...)"
 },
 {
  "id": "P03-S13",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "The double-helix structure of DNA, which _______ in 1953 with the help of X-ray diffraction images produced by Rosalind Franklin, suggested a mechanism by which genetic information could be copied.",
  "options": [
   "was describing",
   "has been described",
   "was described",
   "described"
  ],
  "answer": 2,
  "explanation": "The structure of DNA was described by scientists, so the passive voice is needed, and the time expression \"in 1953\" calls for the simple past: \"was described\". \"described\" is active (as if the structure did the describing), and \"has been described\" (present perfect) cannot be used with a specific year.",
  "detail": "Passive voice with correct tense"
 },
 {
  "id": "P03-S14",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The venom of the geographic cone snail, a predatory marine mollusk of the Indo-Pacific, is _______ that its sting has proved fatal to humans on a number of occasions.",
  "options": [
   "so potent",
   "such potent",
   "too potent",
   "very potent"
  ],
  "answer": 0,
  "explanation": "The pattern \"so + adjective + that\" expresses a result: \"so potent that...\". \"such potent\" is wrong because \"such\" must be followed by a noun phrase (e.g., such a potent venom), and \"too\" and \"very\" do not pair with \"that\" to express a result.",
  "detail": "so...that"
 },
 {
  "id": "P03-S15",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "To prevent the spread of invasive aquatic plants, many conservation agencies require that every boat entering a protected lake _______ thoroughly inspected and cleaned beforehand.",
  "options": [
   "is",
   "will be",
   "be",
   "being"
  ],
  "answer": 2,
  "explanation": "After verbs like \"require that\", standard American English uses the subjunctive, which is the base form: \"be inspected\". \"is\" and \"will be\" are indicative forms that are incorrect here, and \"being\" cannot serve as the verb of the clause.",
  "detail": "Subjunctive after require that"
 },
 {
  "id": "P03-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The arching prop roots of the red mangrove ",
    "underline": false
   },
   {
    "text": "is",
    "underline": true,
    "label": "A"
   },
   {
    "text": " adapted ",
    "underline": false
   },
   {
    "text": "both",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to anchor the tree in soft mud and ",
    "underline": false
   },
   {
    "text": "to supply",
    "underline": true,
    "label": "C"
   },
   {
    "text": " oxygen to tissues ",
    "underline": false
   },
   {
    "text": "buried",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in waterlogged sediment.",
    "underline": false
   }
  ],
  "options": [
   "is",
   "both",
   "to supply",
   "buried"
  ],
  "answer": 0,
  "correction": "is → are",
  "explanation": "The subject of the sentence is \"The arching prop roots\" (plural); the phrase \"of the red mangrove\" is only a modifier. So the verb must be \"are\", not \"is\".",
  "detail": "Subject-verb agreement across intervening phrase"
 },
 {
  "id": "P03-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Unlike most fish, female seahorses ",
    "underline": false
   },
   {
    "text": "deposit",
    "underline": true,
    "label": "A"
   },
   {
    "text": " their eggs into ",
    "underline": false
   },
   {
    "text": "a pouch",
    "underline": true,
    "label": "B"
   },
   {
    "text": " on the male's body, and the male then carries ",
    "underline": false
   },
   {
    "text": "the developing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " embryos in ",
    "underline": false
   },
   {
    "text": "her",
    "underline": true,
    "label": "D"
   },
   {
    "text": " pouch until they emerge as tiny young.",
    "underline": false
   }
  ],
  "options": [
   "deposit",
   "a pouch",
   "the developing",
   "her"
  ],
  "answer": 3,
  "correction": "her → his",
  "explanation": "A pronoun must agree with its antecedent, which is \"the male\" (masculine, singular). Therefore \"her\" must be changed to \"his\".",
  "detail": "Pronoun-antecedent agreement (gender)"
 },
 {
  "id": "P03-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Gregor Mendel, ",
    "underline": false
   },
   {
    "text": "an Augustinian",
    "underline": true,
    "label": "A"
   },
   {
    "text": " friar ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " bred thousands of pea plants in a monastery garden, ",
    "underline": false
   },
   {
    "text": "is now regarded",
    "underline": true,
    "label": "C"
   },
   {
    "text": " as the founder of ",
    "underline": false
   },
   {
    "text": "modern",
    "underline": true,
    "label": "D"
   },
   {
    "text": " genetics.",
    "underline": false
   }
  ],
  "options": [
   "an Augustinian",
   "which",
   "is now regarded",
   "modern"
  ],
  "answer": 1,
  "correction": "which → who",
  "explanation": "The relative pronoun for a person (\"friar\") is \"who\", not \"which\", which is used for things or animals.",
  "detail": "Pronoun form (who vs. which)"
 },
 {
  "id": "P03-W04",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Hummingbirds can hover ",
    "underline": false
   },
   {
    "text": "in place",
    "underline": true,
    "label": "A"
   },
   {
    "text": " because ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "B"
   },
   {
    "text": " wings rotate at the shoulder, allowing them to generate lift ",
    "underline": false
   },
   {
    "text": "efficient",
    "underline": true,
    "label": "C"
   },
   {
    "text": " on both the forward and ",
    "underline": false
   },
   {
    "text": "the backward",
    "underline": true,
    "label": "D"
   },
   {
    "text": " strokes.",
    "underline": false
   }
  ],
  "options": [
   "in place",
   "their",
   "efficient",
   "the backward"
  ],
  "answer": 2,
  "correction": "efficient → efficiently",
  "explanation": "The word that modifies the verb \"generate\" must be an adverb, so \"efficient\" (an adjective) must be changed to \"efficiently\".",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P03-W05",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "ability",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of planarian flatworms to regenerate an entire body from a ",
    "underline": false
   },
   {
    "text": "small",
    "underline": true,
    "label": "B"
   },
   {
    "text": " fragment has made them a ",
    "underline": false
   },
   {
    "text": "value",
    "underline": true,
    "label": "C"
   },
   {
    "text": " model for studying ",
    "underline": false
   },
   {
    "text": "how",
    "underline": true,
    "label": "D"
   },
   {
    "text": " stem cells function.",
    "underline": false
   }
  ],
  "options": [
   "ability",
   "small",
   "value",
   "how"
  ],
  "answer": 2,
  "correction": "value → valuable",
  "explanation": "The position before the noun \"model\" requires an adjective. \"value\" is a noun/verb, so it must be replaced with the adjective \"valuable\".",
  "detail": "Word form (noun vs. adjective)"
 },
 {
  "id": "P03-W06",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Many bird",
    "underline": true,
    "label": "A"
   },
   {
    "text": " that evolved on remote oceanic islands ",
    "underline": false
   },
   {
    "text": "have lost",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the ability to fly, ",
    "underline": false
   },
   {
    "text": "largely because",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the absence of ground predators made strong flight ",
    "underline": false
   },
   {
    "text": "unnecessary",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "Many bird",
   "have lost",
   "largely because",
   "unnecessary"
  ],
  "answer": 0,
  "correction": "Many bird → Many birds",
  "explanation": "The quantifier \"many\" must be followed by a plural countable noun, so \"Many bird\" must become \"Many birds\" (which also agrees with the plural verb \"have lost\").",
  "detail": "Singular/plural noun after quantifier"
 },
 {
  "id": "P03-W07",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Because coral reefs occupy ",
    "underline": false
   },
   {
    "text": "a tiny fraction",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the ocean floor yet ",
    "underline": false
   },
   {
    "text": "support",
    "underline": true,
    "label": "B"
   },
   {
    "text": " roughly a quarter of all known marine species, ",
    "underline": false
   },
   {
    "text": "even",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a small decline in reef area can affect a large ",
    "underline": false
   },
   {
    "text": "amount",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of organisms.",
    "underline": false
   }
  ],
  "options": [
   "a tiny fraction",
   "support",
   "even",
   "amount"
  ],
  "answer": 3,
  "correction": "amount → number",
  "explanation": "\"Organisms\" is a plural countable noun, so the phrase must be \"a large number of\", not \"amount\", which is used only with uncountable nouns.",
  "detail": "Countable vs. uncountable (amount/number)"
 },
 {
  "id": "P03-W08",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Some tardigrades ",
    "underline": false
   },
   {
    "text": "survive",
    "underline": true,
    "label": "A"
   },
   {
    "text": " extreme drying by entering a dormant state ",
    "underline": false
   },
   {
    "text": "called",
    "underline": true,
    "label": "B"
   },
   {
    "text": " anhydrobiosis, from which they can ",
    "underline": false
   },
   {
    "text": "to recover",
    "underline": true,
    "label": "C"
   },
   {
    "text": " even after years without water and quickly ",
    "underline": false
   },
   {
    "text": "resume",
    "underline": true,
    "label": "D"
   },
   {
    "text": " normal activity.",
    "underline": false
   }
  ],
  "options": [
   "survive",
   "called",
   "to recover",
   "resume"
  ],
  "answer": 2,
  "correction": "to recover → recover",
  "explanation": "After the modal \"can\", the base form of the verb is used without \"to\", so \"can to recover\" must become \"can recover\".",
  "detail": "Verb form after modal"
 },
 {
  "id": "P03-W09",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "By the time the first hard frost ",
    "underline": false
   },
   {
    "text": "arrives",
    "underline": true,
    "label": "A"
   },
   {
    "text": ", most deciduous trees in temperate forests have already ",
    "underline": false
   },
   {
    "text": "began",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to shed ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "C"
   },
   {
    "text": " leaves, a process ",
    "underline": false
   },
   {
    "text": "triggered",
    "underline": true,
    "label": "D"
   },
   {
    "text": " largely by shorter days.",
    "underline": false
   }
  ],
  "options": [
   "arrives",
   "began",
   "their",
   "triggered"
  ],
  "answer": 1,
  "correction": "began → begun",
  "explanation": "After \"have\" (present perfect), a past participle is needed. The past participle of \"begin\" is \"begun\"; \"began\" is the simple past.",
  "detail": "Irregular past participle"
 },
 {
  "id": "P03-W10",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Biologists studying the ",
    "underline": false
   },
   {
    "text": "newly described",
    "underline": true,
    "label": "A"
   },
   {
    "text": " species of glass frog were ",
    "underline": false
   },
   {
    "text": "struck",
    "underline": true,
    "label": "B"
   },
   {
    "text": " by its ",
    "underline": false
   },
   {
    "text": "amazed",
    "underline": true,
    "label": "C"
   },
   {
    "text": " transparency, which allows ",
    "underline": false
   },
   {
    "text": "observers",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to see its beating heart through the skin of its belly.",
    "underline": false
   }
  ],
  "options": [
   "newly described",
   "struck",
   "amazed",
   "observers"
  ],
  "answer": 2,
  "correction": "amazed → amazing",
  "explanation": "An -ed adjective describes how a person feels, while an -ing adjective describes the thing that causes the feeling. It is the frog's transparency that causes amazement, so the word must be \"amazing\".",
  "detail": "Present vs. past participle adjective (-ing/-ed)"
 },
 {
  "id": "P03-W11",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Arctic ground squirrels can ",
    "underline": false
   },
   {
    "text": "lower",
    "underline": true,
    "label": "A"
   },
   {
    "text": " their core body temperature ",
    "underline": false
   },
   {
    "text": "slightly below",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the freezing point of water during hibernation, yet their bodies ",
    "underline": false
   },
   {
    "text": "somehow",
    "underline": true,
    "label": "C"
   },
   {
    "text": " avoid ",
    "underline": false
   },
   {
    "text": "to form",
    "underline": true,
    "label": "D"
   },
   {
    "text": " damaging ice crystals.",
    "underline": false
   }
  ],
  "options": [
   "lower",
   "slightly below",
   "somehow",
   "to form"
  ],
  "answer": 3,
  "correction": "to form → forming",
  "explanation": "The verb \"avoid\" is always followed by a gerund (-ing), not an infinitive. So \"avoid to form\" must become \"avoid forming\".",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P03-W12",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "Earthworms improve soil quality by ",
    "underline": false
   },
   {
    "text": "loosening",
    "underline": true,
    "label": "A"
   },
   {
    "text": " compacted earth, ",
    "underline": false
   },
   {
    "text": "mixing",
    "underline": true,
    "label": "B"
   },
   {
    "text": " organic matter into deeper layers, and ",
    "underline": false
   },
   {
    "text": "they increase",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the amount of space ",
    "underline": false
   },
   {
    "text": "available",
    "underline": true,
    "label": "D"
   },
   {
    "text": " for air and water.",
    "underline": false
   }
  ],
  "options": [
   "loosening",
   "mixing",
   "they increase",
   "available"
  ],
  "answer": 2,
  "correction": "they increase → increasing",
  "explanation": "The items in the series after \"by\" must be parallel gerunds (\"loosening\", \"mixing\"), so \"they increase\" must be replaced with \"increasing\".",
  "detail": "Parallel structure"
 },
 {
  "id": "P03-W13",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Of all the land mammals ",
    "underline": false
   },
   {
    "text": "alive",
    "underline": true,
    "label": "A"
   },
   {
    "text": " today, the African bush elephant ",
    "underline": false
   },
   {
    "text": "has",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "most large",
    "underline": true,
    "label": "C"
   },
   {
    "text": " body mass, with adult males ",
    "underline": false
   },
   {
    "text": "sometimes",
    "underline": true,
    "label": "D"
   },
   {
    "text": " weighing more than six metric tons.",
    "underline": false
   }
  ],
  "options": [
   "alive",
   "has",
   "most large",
   "sometimes"
  ],
  "answer": 2,
  "correction": "most large → largest",
  "explanation": "One-syllable adjectives such as \"large\" form the superlative with the ending -est, not with \"most\". So \"the most large\" must become \"the largest\".",
  "detail": "Superlative form"
 },
 {
  "id": "P03-W14",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "A unusual",
    "underline": true,
    "label": "A"
   },
   {
    "text": " feature of the platypus is ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the male possesses venomous spurs on ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "C"
   },
   {
    "text": " hind legs, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "D"
   },
   {
    "text": " it can use against rivals during the breeding season.",
    "underline": false
   }
  ],
  "options": [
   "A unusual",
   "that",
   "its",
   "which"
  ],
  "answer": 0,
  "correction": "A unusual → An unusual",
  "explanation": "The article \"an\" is used before a word that begins with a vowel sound; \"unusual\" begins with a vowel sound, so \"A unusual\" must become \"An unusual\".",
  "detail": "Article (a/an)"
 },
 {
  "id": "P03-W15",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Legumes are ",
    "underline": false
   },
   {
    "text": "valued",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in crop rotation because bacteria ",
    "underline": false
   },
   {
    "text": "living",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in their root nodules convert atmospheric nitrogen into forms ",
    "underline": false
   },
   {
    "text": "usable by",
    "underline": true,
    "label": "C"
   },
   {
    "text": " plants, leaving the soil richer ",
    "underline": false
   },
   {
    "text": "of",
    "underline": true,
    "label": "D"
   },
   {
    "text": " nitrogen after harvest.",
    "underline": false
   }
  ],
  "options": [
   "valued",
   "living",
   "usable by",
   "of"
  ],
  "answer": 3,
  "correction": "of → in",
  "explanation": "The fixed expression is \"rich in\", so \"richer of nitrogen\" must become \"richer in nitrogen\".",
  "detail": "Preposition in fixed expression"
 },
 {
  "id": "P03-W16",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "When ocean temperatures ",
    "underline": false
   },
   {
    "text": "remain",
    "underline": true,
    "label": "A"
   },
   {
    "text": " unusually high for weeks and continue to ",
    "underline": false
   },
   {
    "text": "raise",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", reef-building corals often expel the algae ",
    "underline": false
   },
   {
    "text": "living",
    "underline": true,
    "label": "C"
   },
   {
    "text": " in their tissues and turn ",
    "underline": false
   },
   {
    "text": "white",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "remain",
   "raise",
   "living",
   "white"
  ],
  "answer": 1,
  "correction": "raise → rise",
  "explanation": "\"Raise\" is a transitive verb that needs an object, while \"rise\" is intransitive (to go up by itself). Ocean temperatures go up without an object, so the word must be \"rise\".",
  "detail": "Word choice (rise vs. raise)"
 },
 {
  "id": "P03-W17",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "Most adult Pacific salmon ",
    "underline": false
   },
   {
    "text": "return back",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to the freshwater streams ",
    "underline": false
   },
   {
    "text": "in which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " they hatched, ",
    "underline": false
   },
   {
    "text": "guided",
    "underline": true,
    "label": "C"
   },
   {
    "text": " largely by their keen sense of smell, and die ",
    "underline": false
   },
   {
    "text": "shortly",
    "underline": true,
    "label": "D"
   },
   {
    "text": " after spawning.",
    "underline": false
   }
  ],
  "options": [
   "return back",
   "in which",
   "guided",
   "shortly"
  ],
  "answer": 0,
  "correction": "return back → return",
  "explanation": "\"Return\" already means to go back, so \"back\" is redundant. Simply write \"return\".",
  "detail": "Redundancy"
 },
 {
  "id": "P03-W18",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Before the early twentieth century, the okapi was ",
    "underline": false
   },
   {
    "text": "virtually",
    "underline": true,
    "label": "A"
   },
   {
    "text": " unknown to European naturalists, and there were ",
    "underline": false
   },
   {
    "text": "hardly no",
    "underline": true,
    "label": "B"
   },
   {
    "text": " specimens of ",
    "underline": false
   },
   {
    "text": "the animal",
    "underline": true,
    "label": "C"
   },
   {
    "text": " in ",
    "underline": false
   },
   {
    "text": "any",
    "underline": true,
    "label": "D"
   },
   {
    "text": " museum collection.",
    "underline": false
   }
  ],
  "options": [
   "virtually",
   "hardly no",
   "the animal",
   "any"
  ],
  "answer": 1,
  "correction": "hardly no → hardly any",
  "explanation": "\"Hardly\" already has a negative meaning, so it cannot be combined with \"no\" (a double negative). The correct form is \"hardly any\".",
  "detail": "Double negative"
 },
 {
  "id": "P03-W19",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "The ginkgo tree, ",
    "underline": false
   },
   {
    "text": "often described",
    "underline": true,
    "label": "A"
   },
   {
    "text": " as a living fossil, has leaves that ",
    "underline": false
   },
   {
    "text": "closely resemble",
    "underline": true,
    "label": "B"
   },
   {
    "text": " fossil leaves ",
    "underline": false
   },
   {
    "text": "from",
    "underline": true,
    "label": "C"
   },
   {
    "text": " trees that ",
    "underline": false
   },
   {
    "text": "have grown",
    "underline": true,
    "label": "D"
   },
   {
    "text": " more than 200 million years ago.",
    "underline": false
   }
  ],
  "options": [
   "often described",
   "closely resemble",
   "from",
   "have grown"
  ],
  "answer": 3,
  "correction": "have grown → grew",
  "explanation": "The time expression \"... years ago\" refers to a specific time in the past, so the simple past \"grew\" must be used, not the present perfect \"have grown\".",
  "detail": "Tense with time marker (ago)"
 },
 {
  "id": "P03-W20",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Angraecum sesquipedale, a Madagascan orchid ",
    "underline": false
   },
   {
    "text": "with",
    "underline": true,
    "label": "A"
   },
   {
    "text": " an extraordinarily long nectar spur, ",
    "underline": false
   },
   {
    "text": "led",
    "underline": true,
    "label": "B"
   },
   {
    "text": " Charles Darwin to predict the existence of a moth ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "C"
   },
   {
    "text": " tongue was long enough ",
    "underline": false
   },
   {
    "text": "to reach",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the nectar.",
    "underline": false
   }
  ],
  "options": [
   "with",
   "led",
   "which",
   "to reach"
  ],
  "answer": 2,
  "correction": "which → whose",
  "explanation": "To show possession (the tongue belongs to the moth), the correct relative pronoun is \"whose\", not \"which\".",
  "detail": "Relative pronoun (whose vs. which)"
 },
 {
  "id": "P03-W21",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Modern taxonomists ",
    "underline": false
   },
   {
    "text": "no longer",
    "underline": true,
    "label": "A"
   },
   {
    "text": " classify organisms ",
    "underline": false
   },
   {
    "text": "solely",
    "underline": true,
    "label": "B"
   },
   {
    "text": " on the basis of visible anatomy but instead ",
    "underline": false
   },
   {
    "text": "rely",
    "underline": true,
    "label": "C"
   },
   {
    "text": " on genetic data and several other ",
    "underline": false
   },
   {
    "text": "criterion",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "no longer",
   "solely",
   "rely",
   "criterion"
  ],
  "answer": 3,
  "correction": "criterion → criteria",
  "explanation": "After \"several other\", a plural noun is needed. The irregular plural of \"criterion\" is \"criteria\".",
  "detail": "Irregular plural noun"
 },
 {
  "id": "P03-W22",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "survive",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the monarch butterfly depends ",
    "underline": false
   },
   {
    "text": "largely",
    "underline": true,
    "label": "B"
   },
   {
    "text": " on milkweeds, the ",
    "underline": false
   },
   {
    "text": "only",
    "underline": true,
    "label": "C"
   },
   {
    "text": " plants that its caterpillars ",
    "underline": false
   },
   {
    "text": "are able",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to eat.",
    "underline": false
   }
  ],
  "options": [
   "survive",
   "largely",
   "only",
   "are able"
  ],
  "answer": 0,
  "correction": "survive → survival",
  "explanation": "After the article \"The\", and as the subject of the sentence, a noun is needed. \"survive\" is a verb, so it must be replaced with the noun \"survival\".",
  "detail": "Word form (noun vs. verb)"
 },
 {
  "id": "P03-W23",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The rapid decline of amphibian populations in many parts of the world, ",
    "underline": false
   },
   {
    "text": "attributed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in part to a deadly fungal disease, ",
    "underline": false
   },
   {
    "text": "have alarmed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " biologists, many of ",
    "underline": false
   },
   {
    "text": "whom",
    "underline": true,
    "label": "C"
   },
   {
    "text": " now consider it ",
    "underline": false
   },
   {
    "text": "one of",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the most serious threats to global biodiversity.",
    "underline": false
   }
  ],
  "options": [
   "attributed",
   "have alarmed",
   "whom",
   "one of"
  ],
  "answer": 1,
  "correction": "have alarmed → has alarmed",
  "explanation": "The subject of the sentence is \"The rapid decline\" (singular); the phrases \"of amphibian populations...\" and \"attributed...\" are only interrupters. So the verb must be \"has alarmed\".",
  "detail": "Subject-verb agreement across intervening phrase"
 },
 {
  "id": "P03-W24",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "A honeybee colony regulates ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "A"
   },
   {
    "text": " internal temperature ",
    "underline": false
   },
   {
    "text": "with remarkable",
    "underline": true,
    "label": "B"
   },
   {
    "text": " precision, ",
    "underline": false
   },
   {
    "text": "keeping",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the brood nest close to 35 degrees Celsius ",
    "underline": false
   },
   {
    "text": "even when",
    "underline": true,
    "label": "D"
   },
   {
    "text": " outside temperatures fluctuate widely.",
    "underline": false
   }
  ],
  "options": [
   "their",
   "with remarkable",
   "keeping",
   "even when"
  ],
  "answer": 0,
  "correction": "their → its",
  "explanation": "The antecedent is \"A honeybee colony\" (singular), so the correct possessive pronoun is \"its\", not \"their\".",
  "detail": "Pronoun form (its vs. their)"
 },
 {
  "id": "P03-W25",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Although bats and toothed whales ",
    "underline": false
   },
   {
    "text": "evolved",
    "underline": true,
    "label": "A"
   },
   {
    "text": " from very different ancestors, the two groups are remarkably ",
    "underline": false
   },
   {
    "text": "like",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "C"
   },
   {
    "text": " use of echolocation ",
    "underline": false
   },
   {
    "text": "to locate",
    "underline": true,
    "label": "D"
   },
   {
    "text": " prey in darkness or murky water.",
    "underline": false
   }
  ],
  "options": [
   "evolved",
   "like",
   "their",
   "to locate"
  ],
  "answer": 1,
  "correction": "like → alike",
  "explanation": "After the linking verb \"are\" with no object, the correct word is the adjective \"alike\" (similar to each other); \"like\" is a preposition that needs an object.",
  "detail": "Word choice (like vs. alike)"
 },
 {
  "id": "P04-S01",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "In the North Atlantic, the Mid-Atlantic Ridge, an underwater mountain range that rises roughly halfway between Europe and North America, _______ where the North American and Eurasian plates slowly pull apart.",
  "options": [
   "marking the boundary",
   "marks the boundary",
   "which marks the boundary",
   "it marks the boundary"
  ],
  "answer": 1,
  "explanation": "The sentence is missing a main verb: the subject 'the Mid-Atlantic Ridge' is followed by an appositive, so the finite verb 'marks the boundary' is needed. 'which marks the boundary' only forms a relative clause, leaving the sentence without a main verb, while 'it marks the boundary' adds a double subject.",
  "detail": "missing main verb"
 },
 {
  "id": "P04-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ the Atacama Desert lies beside the Pacific Ocean, cold coastal currents and a persistent high-pressure system keep the region among the driest places on Earth.",
  "options": [
   "Despite",
   "Although",
   "In spite",
   "Because of"
  ],
  "answer": 1,
  "explanation": "Adverb-clause connector vs. preposition: after the blank there is a complete clause (subject 'the Atacama Desert' + verb 'lies'), so the conjunction 'Although' is needed. 'Despite' and 'Because of' are prepositions that must be followed by a noun phrase, and 'In spite' is incomplete without 'of'.",
  "detail": "adverb-clause connector vs preposition"
 },
 {
  "id": "P04-S03",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Much of the fine sediment _______ by the Mississippi River into the Gulf of Mexico settles near the river mouth, where it gradually builds a delta that extends the coastline outward.",
  "options": [
   "is carried",
   "carrying",
   "carried",
   "that carried"
  ],
  "answer": 2,
  "explanation": "Reduced adjective clause: the sediment is carried by the river, so the passive past participle 'carried' is correct. 'carrying' has an active meaning (the sediment doing the carrying), 'is carried' creates two finite verbs, and 'that carried' is missing 'was'.",
  "detail": "reduced adjective clause (past participle)"
 },
 {
  "id": "P04-S04",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the development of sensitive seismographs in the late nineteenth century _______ to record earthquakes occurring on the opposite side of the globe.",
  "options": [
   "scientists were able",
   "were able scientists",
   "were scientists able",
   "scientists able were"
  ],
  "answer": 2,
  "explanation": "Inversion after 'Not until': the main clause must be inverted to auxiliary + subject, giving 'were scientists able'. 'scientists were able' uses normal word order, which is wrong after 'Not until', and the other two options have scrambled word order.",
  "detail": "inversion after Not until"
 },
 {
  "id": "P04-S05",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ the residents of the coastal town recognized the sudden retreat of the sea as a warning sign, far more of them might have reached higher ground before the tsunami arrived.",
  "options": [
   "Had",
   "If had",
   "Were",
   "Should"
  ],
  "answer": 0,
  "explanation": "Conditional inversion without 'if' (type 3): 'Had the residents ... recognized' means 'If the residents had recognized', which matches 'might have reached'. 'Were' and 'Should' cannot be followed by the past participle 'recognized' to express a past condition, and 'If had' is in the wrong order.",
  "detail": "conditional inversion without if"
 },
 {
  "id": "P04-S06",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ the Earth's magnetic field has reversed its polarity many times over geological history is recorded in the magnetized minerals of volcanic rocks on the seafloor.",
  "options": [
   "That",
   "What",
   "It is that",
   "Because"
  ],
  "answer": 0,
  "explanation": "Noun clause as subject: the complete clause 'the Earth's magnetic field has reversed its polarity' becomes the subject with 'That', and the main verb is 'is recorded'. 'What' is used only when the clause is missing a subject or object, but this clause is already complete; 'Because' leaves the sentence without a subject.",
  "detail": "noun clause as subject"
 },
 {
  "id": "P04-S07",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "Alfred Wegener, _______, argued in 1912 that the continents had once formed a single landmass, an idea that most geologists rejected for several decades.",
  "options": [
   "he was a German meteorologist",
   "a German meteorologist",
   "was a German meteorologist",
   "being he a German meteorologist"
  ],
  "answer": 1,
  "explanation": "Appositive: the noun phrase 'a German meteorologist' describes 'Alfred Wegener' between two commas. 'he was a German meteorologist' and 'was a German meteorologist' add a clause or verb, so the sentence ends up with two main verbs and no connector.",
  "detail": "appositive"
 },
 {
  "id": "P04-S08",
  "part": "Part A: Structure",
  "topic": "Comparatives & Superlatives",
  "question": "The warmer the surface waters of a tropical ocean become, _______ the amount of energy available to strengthen a developing hurricane over those waters.",
  "options": [
   "the greater",
   "greater",
   "the greatest",
   "so greater"
  ],
  "answer": 0,
  "explanation": "The pattern 'the + comparative ..., the + comparative': the first part 'The warmer ...' must be paired with 'the greater'. 'greater' without 'the' and 'the greatest' (a superlative) do not fit this pattern.",
  "detail": "the + comparative, the + comparative"
 },
 {
  "id": "P04-S09",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the first automated ocean floats were deployed around the year 2000, millions of temperature and salinity profiles _______ from the upper two kilometers of the world's oceans.",
  "options": [
   "have collected",
   "were collecting",
   "have been collected",
   "had been collected"
  ],
  "answer": 2,
  "explanation": "Passive voice with the correct tense: 'Since' + a past time calls for the present perfect, and the profiles are collected (passive), so 'have been collected'. 'have collected' is active (as if the profiles did the collecting), and 'had been collected' (past perfect) does not fit 'Since', which refers to a period lasting up to now.",
  "detail": "passive voice with present perfect"
 },
 {
  "id": "P04-S10",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The eruption of Mount Tambora in 1815 ejected _______ volcanic ash and sulfur dioxide into the atmosphere that much of the Northern Hemisphere experienced unusually cold weather the following year.",
  "options": [
   "so many",
   "such many",
   "so much of",
   "so much"
  ],
  "answer": 3,
  "explanation": "The 'so ... that' structure: 'ash' and 'sulfur dioxide' are uncountable nouns, so 'so much volcanic ash ... that'. 'so many' is for countable nouns, 'such many' is ungrammatical, and 'so much of' cannot be followed directly by a noun without a determiner.",
  "detail": "so...that"
 },
 {
  "id": "P04-S11",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "Seismologists maintain that it is essential that every new hospital in an earthquake-prone region _______ to withstand strong ground shaking without collapsing.",
  "options": [
   "will be designed",
   "designs",
   "be designed",
   "being designed"
  ],
  "answer": 2,
  "explanation": "Subjunctive after 'it is essential that': the verb takes the base form, and since the hospital is designed (passive), the form is 'be designed'. 'will be designed' is not a subjunctive form, while 'designs' is active and has the -s ending.",
  "detail": "subjunctive after essential that"
 },
 {
  "id": "P04-S12",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "It was the discovery of hydrothermal vents near the Galápagos Islands in 1977 _______ that entire ecosystems could thrive in the deep ocean without sunlight.",
  "options": [
   "that revealed",
   "revealed",
   "which it revealed",
   "and revealing"
  ],
  "answer": 0,
  "explanation": "Cleft sentence 'It was ... that': the focused part 'the discovery of hydrothermal vents...' is followed by 'that revealed'. 'revealed' without 'that' makes two verbs collide, and 'which it revealed' adds an unnecessary pronoun 'it'.",
  "detail": "it was...that cleft sentence"
 },
 {
  "id": "P04-S13",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Beneath the thick ice sheet that covers much of East Antarctica _______, the largest of which is a vast body of liquid water known as Lake Vostok.",
  "options": [
   "there lying numerous hidden lakes",
   "lie numerous hidden lakes",
   "numerous hidden lakes lying",
   "lying numerous hidden lakes"
  ],
  "answer": 1,
  "explanation": "Inversion after a place expression: the phrase 'Beneath the thick ice sheet...' at the start of the sentence is followed by the verb and then the subject, giving 'lie numerous hidden lakes'. The other options use only 'lying', so the sentence has no finite verb.",
  "detail": "inversion after place expression"
 },
 {
  "id": "P04-S14",
  "part": "Part A: Structure",
  "topic": "Paired Conjunctions",
  "question": "Coral reefs benefit coastal communities not only by absorbing much of the energy of incoming waves _______ habitat for the fish on which many local fisheries depend.",
  "options": [
   "and also by providing",
   "but also they provide",
   "but also provide",
   "but also by providing"
  ],
  "answer": 3,
  "explanation": "The correlative 'not only ... but also' must be parallel: 'by absorbing' is paired with 'by providing'. 'but also provide' is not parallel (a verb vs. a 'by + -ing' phrase), and 'and also by providing' does not complete the 'not only' pair.",
  "detail": "not only...but also (parallel)"
 },
 {
  "id": "P04-S15",
  "part": "Part A: Structure",
  "topic": "Participial Phrases",
  "question": "Formed over millions of years as layers of calcium carbonate were slowly deposited and compressed on ancient seafloors, _______.",
  "options": [
   "geologists can read the history of ancient seas in it",
   "the history of ancient seas is read by geologists in it",
   "there is a record of ancient seas preserved in it",
   "limestone preserves a detailed record of ancient seas"
  ],
  "answer": 3,
  "explanation": "An opening participial phrase must modify the correct subject: what was formed over millions of years from calcium carbonate is limestone, so the subject must be 'limestone'. 'geologists can read the history of ancient seas in it' and the other options create a dangling modifier, because geologists or history are not formed from calcium carbonate.",
  "detail": "introductory participial phrase (correct agent)"
 },
 {
  "id": "P04-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The gradual movement of the rigid plates that form the Earth's outer shell ",
    "underline": false
   },
   {
    "text": "are",
    "underline": true,
    "label": "A"
   },
   {
    "text": " responsible for most earthquakes, ",
    "underline": false
   },
   {
    "text": "many",
    "underline": true,
    "label": "B"
   },
   {
    "text": " volcanic eruptions, and the ",
    "underline": false
   },
   {
    "text": "slow",
    "underline": true,
    "label": "C"
   },
   {
    "text": " uplift of great mountain ",
    "underline": false
   },
   {
    "text": "ranges",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "are",
   "many",
   "slow",
   "ranges"
  ],
  "answer": 0,
  "correction": "are → is",
  "explanation": "Subject–verb agreement: the head of the subject is 'The gradual movement' (singular), not 'plates', so the verb must be 'is', not 'are'.",
  "detail": "subject-verb agreement (intervening phrase)"
 },
 {
  "id": "P04-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "The Great Barrier Reef, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " stretches for more than 2,000 kilometers along the coast of Queensland, ",
    "underline": false
   },
   {
    "text": "is",
    "underline": true,
    "label": "B"
   },
   {
    "text": " so large that ",
    "underline": false
   },
   {
    "text": "parts",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "D"
   },
   {
    "text": " outline can be seen from space.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "is",
   "parts",
   "their"
  ],
  "answer": 3,
  "correction": "their → its",
  "explanation": "Pronoun–antecedent agreement: the pronoun refers to 'The Great Barrier Reef' (singular), so it must be 'its', not 'their'.",
  "detail": "pronoun-antecedent agreement"
 },
 {
  "id": "P04-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Glaciers move ",
    "underline": false
   },
   {
    "text": "extreme",
    "underline": true,
    "label": "A"
   },
   {
    "text": " slowly, often advancing only a few centimeters a day, yet over centuries ",
    "underline": false
   },
   {
    "text": "they",
    "underline": true,
    "label": "B"
   },
   {
    "text": " can carve ",
    "underline": false
   },
   {
    "text": "deep",
    "underline": true,
    "label": "C"
   },
   {
    "text": " valleys and transport boulders ",
    "underline": false
   },
   {
    "text": "the size",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of houses.",
    "underline": false
   }
  ],
  "options": [
   "extreme",
   "they",
   "deep",
   "the size"
  ],
  "answer": 0,
  "correction": "extreme → extremely",
  "explanation": "Adjective vs. adverb: a word that modifies the adverb 'slowly' must itself be an adverb, so 'extreme' should be replaced with 'extremely'.",
  "detail": "adjective vs adverb"
 },
 {
  "id": "P04-W04",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Located on the boundary ",
    "underline": false
   },
   {
    "text": "between",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the Pacific and North American plates, the San Andreas Fault ",
    "underline": false
   },
   {
    "text": "has been studied",
    "underline": true,
    "label": "B"
   },
   {
    "text": " more ",
    "underline": false
   },
   {
    "text": "intensively",
    "underline": true,
    "label": "C"
   },
   {
    "text": " than almost any other fault and remains one of the most closely monitored ",
    "underline": false
   },
   {
    "text": "geological feature",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in the world.",
    "underline": false
   }
  ],
  "options": [
   "between",
   "has been studied",
   "intensively",
   "geological feature"
  ],
  "answer": 3,
  "correction": "geological feature → geological features",
  "explanation": "After 'one of the most ...' the noun must be plural, so 'geological feature' becomes 'geological features'.",
  "detail": "singular/plural after one of the"
 },
 {
  "id": "P04-W05",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Weather satellites ",
    "underline": false
   },
   {
    "text": "orbiting",
    "underline": true,
    "label": "A"
   },
   {
    "text": " far above the equator ",
    "underline": false
   },
   {
    "text": "allow",
    "underline": true,
    "label": "B"
   },
   {
    "text": " forecasters to follow a large ",
    "underline": false
   },
   {
    "text": "amount",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of developing storms across ",
    "underline": false
   },
   {
    "text": "entire",
    "underline": true,
    "label": "D"
   },
   {
    "text": " ocean basins.",
    "underline": false
   }
  ],
  "options": [
   "orbiting",
   "allow",
   "amount",
   "entire"
  ],
  "answer": 2,
  "correction": "amount → number",
  "explanation": "Countable vs. uncountable: 'storms' can be counted, so the correct word is 'number', not 'amount', which is used for uncountable nouns.",
  "detail": "countable vs uncountable (amount/number)"
 },
 {
  "id": "P04-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Scientists warn that if global temperatures ",
    "underline": false
   },
   {
    "text": "continue",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to climb, ",
    "underline": false
   },
   {
    "text": "melting",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ice sheets in Greenland and Antarctica could eventually ",
    "underline": false
   },
   {
    "text": "caused",
    "underline": true,
    "label": "C"
   },
   {
    "text": " sea levels to rise high enough to ",
    "underline": false
   },
   {
    "text": "threaten",
    "underline": true,
    "label": "D"
   },
   {
    "text": " many coastal cities.",
    "underline": false
   }
  ],
  "options": [
   "continue",
   "melting",
   "caused",
   "threaten"
  ],
  "answer": 2,
  "correction": "caused → cause",
  "explanation": "After the modal 'could', the base form of the verb is required, so 'caused' should be replaced with 'cause'.",
  "detail": "verb form after modal"
 },
 {
  "id": "P04-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Over millions of years, the Colorado River ",
    "underline": false
   },
   {
    "text": "has",
    "underline": true,
    "label": "A"
   },
   {
    "text": " steadily ",
    "underline": false
   },
   {
    "text": "wore",
    "underline": true,
    "label": "B"
   },
   {
    "text": " away layer after layer of rock, ",
    "underline": false
   },
   {
    "text": "exposing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " nearly two billion years of geological history in the walls of ",
    "underline": false
   },
   {
    "text": "the",
    "underline": true,
    "label": "D"
   },
   {
    "text": " Grand Canyon.",
    "underline": false
   }
  ],
  "options": [
   "has",
   "wore",
   "exposing",
   "the"
  ],
  "answer": 1,
  "correction": "wore → worn",
  "explanation": "Irregular past participle: after 'has', the past participle of 'wear' is needed, which is 'worn', not the past tense form 'wore'.",
  "detail": "irregular past participle"
 },
 {
  "id": "P04-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Many visitors ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "A"
   },
   {
    "text": " watch Old Faithful erupt find the ",
    "underline": false
   },
   {
    "text": "surprised",
    "underline": true,
    "label": "B"
   },
   {
    "text": " regularity of the geyser just as ",
    "underline": false
   },
   {
    "text": "impressive",
    "underline": true,
    "label": "C"
   },
   {
    "text": " as the height ",
    "underline": false
   },
   {
    "text": "of",
    "underline": true,
    "label": "D"
   },
   {
    "text": " its column of water.",
    "underline": false
   }
  ],
  "options": [
   "who",
   "surprised",
   "impressive",
   "of"
  ],
  "answer": 1,
  "correction": "surprised → surprising",
  "explanation": "-ing vs. -ed adjectives: the geyser's regularity is what causes surprise, so the word should be 'surprising', not 'surprised' (which is used for the person who feels it).",
  "detail": "-ing vs -ed participial adjective"
 },
 {
  "id": "P04-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Engineers who design offshore platforms cannot afford ",
    "underline": false
   },
   {
    "text": "ignoring",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the risk of rogue waves, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " can reach heights ",
    "underline": false
   },
   {
    "text": "far greater",
    "underline": true,
    "label": "C"
   },
   {
    "text": " than those predicted by ",
    "underline": false
   },
   {
    "text": "standard",
    "underline": true,
    "label": "D"
   },
   {
    "text": " statistical models.",
    "underline": false
   }
  ],
  "options": [
   "ignoring",
   "which",
   "far greater",
   "standard"
  ],
  "answer": 0,
  "correction": "ignoring → to ignore",
  "explanation": "Gerund vs. infinitive: 'afford' is followed by a to-infinitive, so 'ignoring' must become 'to ignore'.",
  "detail": "gerund vs infinitive"
 },
 {
  "id": "P04-W10",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "Geologists estimate the age of rock layers by ",
    "underline": false
   },
   {
    "text": "examining",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the fossils ",
    "underline": false
   },
   {
    "text": "they",
    "underline": true,
    "label": "B"
   },
   {
    "text": " contain, ",
    "underline": false
   },
   {
    "text": "measuring",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the decay of radioactive isotopes, and ",
    "underline": false
   },
   {
    "text": "they compare",
    "underline": true,
    "label": "D"
   },
   {
    "text": " them with layers of known age elsewhere.",
    "underline": false
   }
  ],
  "options": [
   "examining",
   "they",
   "measuring",
   "they compare"
  ],
  "answer": 3,
  "correction": "they compare → comparing",
  "explanation": "Parallel structure: after 'by examining' and 'measuring', the third item must also be the gerund 'comparing', not the clause 'they compare'.",
  "detail": "parallel structure"
 },
 {
  "id": "P04-W11",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "The Mariana Trench, the ",
    "underline": false
   },
   {
    "text": "most deepest",
    "underline": true,
    "label": "A"
   },
   {
    "text": " part of the world's oceans, ",
    "underline": false
   },
   {
    "text": "reaches",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a depth of nearly eleven kilometers, ",
    "underline": false
   },
   {
    "text": "where",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the water pressure is more than a thousand times ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "D"
   },
   {
    "text": " at sea level.",
    "underline": false
   }
  ],
  "options": [
   "most deepest",
   "reaches",
   "where",
   "that"
  ],
  "answer": 0,
  "correction": "most deepest → deepest",
  "explanation": "Superlative form: 'deep' simply becomes 'deepest'; 'most deepest' is a double superlative.",
  "detail": "superlative form"
 },
 {
  "id": "P04-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "Earthquakes ",
    "underline": false
   },
   {
    "text": "that occur",
    "underline": true,
    "label": "A"
   },
   {
    "text": " beneath the seafloor can displace ",
    "underline": false
   },
   {
    "text": "a",
    "underline": true,
    "label": "B"
   },
   {
    "text": " enormous volume of water and ",
    "underline": false
   },
   {
    "text": "generate",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a series of waves that ",
    "underline": false
   },
   {
    "text": "travel",
    "underline": true,
    "label": "D"
   },
   {
    "text": " across entire oceans.",
    "underline": false
   }
  ],
  "options": [
   "that occur",
   "a",
   "generate",
   "travel"
  ],
  "answer": 1,
  "correction": "a → an",
  "explanation": "Articles: before a word that begins with a vowel sound, such as 'enormous', use 'an', not 'a'.",
  "detail": "article misuse"
 },
 {
  "id": "P04-W13",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "The climate of western Europe is ",
    "underline": false
   },
   {
    "text": "considerably",
    "underline": true,
    "label": "A"
   },
   {
    "text": " milder than that of regions ",
    "underline": false
   },
   {
    "text": "at",
    "underline": true,
    "label": "B"
   },
   {
    "text": " similar latitudes in eastern North America, a difference ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "C"
   },
   {
    "text": " is often attributed ",
    "underline": false
   },
   {
    "text": "on",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the warm waters of the Gulf Stream.",
    "underline": false
   }
  ],
  "options": [
   "considerably",
   "at",
   "that",
   "on"
  ],
  "answer": 3,
  "correction": "on → to",
  "explanation": "Preposition in a fixed expression: the correct form is 'attributed to', not 'attributed on'.",
  "detail": "preposition in fixed expression"
 },
 {
  "id": "P04-W14",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "During El Niño years, the weakening of the trade winds ",
    "underline": false
   },
   {
    "text": "allows",
    "underline": true,
    "label": "A"
   },
   {
    "text": " warm water to spread eastward across the Pacific, ",
    "underline": false
   },
   {
    "text": "causing",
    "underline": true,
    "label": "B"
   },
   {
    "text": " sea surface temperatures off the coast of Peru ",
    "underline": false
   },
   {
    "text": "to raise",
    "underline": true,
    "label": "C"
   },
   {
    "text": " by a few degrees and ",
    "underline": false
   },
   {
    "text": "disrupting",
    "underline": true,
    "label": "D"
   },
   {
    "text": " local fisheries.",
    "underline": false
   }
  ],
  "options": [
   "allows",
   "causing",
   "to raise",
   "disrupting"
  ],
  "answer": 2,
  "correction": "to raise → to rise",
  "explanation": "Rise vs. raise: 'raise' is transitive (it needs an object), while temperatures that go up by themselves take 'rise', so 'to raise' becomes 'to rise'.",
  "detail": "word choice (rise/raise)"
 },
 {
  "id": "P04-W15",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "After the 1980 eruption of Mount St. Helens ",
    "underline": false
   },
   {
    "text": "devastated",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the surrounding forests, scientists were surprised at how quickly plants and animals ",
    "underline": false
   },
   {
    "text": "began",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to ",
    "underline": false
   },
   {
    "text": "return back",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to ",
    "underline": false
   },
   {
    "text": "the",
    "underline": true,
    "label": "D"
   },
   {
    "text": " area.",
    "underline": false
   }
  ],
  "options": [
   "devastated",
   "began",
   "return back",
   "the"
  ],
  "answer": 2,
  "correction": "return back → return",
  "explanation": "Redundancy: 'return' already means to go back, so 'back' is redundant; 'return' alone is enough.",
  "detail": "redundancy"
 },
 {
  "id": "P04-W16",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "In the ",
    "underline": false
   },
   {
    "text": "extremely",
    "underline": true,
    "label": "A"
   },
   {
    "text": " dry valleys of Antarctica, strong winds ",
    "underline": false
   },
   {
    "text": "remove",
    "underline": true,
    "label": "B"
   },
   {
    "text": " moisture so efficiently that ",
    "underline": false
   },
   {
    "text": "almost",
    "underline": true,
    "label": "C"
   },
   {
    "text": " no snow accumulates on the valley floors and there is hardly ",
    "underline": false
   },
   {
    "text": "no",
    "underline": true,
    "label": "D"
   },
   {
    "text": " vegetation on the rocky ground.",
    "underline": false
   }
  ],
  "options": [
   "extremely",
   "remove",
   "almost",
   "no"
  ],
  "answer": 3,
  "correction": "no → any",
  "explanation": "Double negative: 'hardly' already has a negative meaning, so 'hardly no' must become 'hardly any'.",
  "detail": "double negative"
 },
 {
  "id": "P04-W17",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "The Chicxulub crater, ",
    "underline": false
   },
   {
    "text": "buried",
    "underline": true,
    "label": "A"
   },
   {
    "text": " beneath the Yucatán Peninsula, ",
    "underline": false
   },
   {
    "text": "has formed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " about 66 million years ago when an asteroid ",
    "underline": false
   },
   {
    "text": "roughly",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ten kilometers wide ",
    "underline": false
   },
   {
    "text": "slammed",
    "underline": true,
    "label": "D"
   },
   {
    "text": " into the Earth.",
    "underline": false
   }
  ],
  "options": [
   "buried",
   "has formed",
   "roughly",
   "slammed"
  ],
  "answer": 1,
  "correction": "has formed → formed",
  "explanation": "Tense with a time marker: 'about 66 million years ago' calls for the simple past 'formed', not the present perfect 'has formed'.",
  "detail": "tense with time marker (ago)"
 },
 {
  "id": "P04-W18",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Seismologists ",
    "underline": false
   },
   {
    "text": "who study",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the seismic waves ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "B"
   },
   {
    "text": " pass through the planet's interior have identified a liquid outer core, ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "C"
   },
   {
    "text": " surrounds a solid inner core ",
    "underline": false
   },
   {
    "text": "made",
    "underline": true,
    "label": "D"
   },
   {
    "text": " largely of iron and nickel.",
    "underline": false
   }
  ],
  "options": [
   "who study",
   "that",
   "who",
   "made"
  ],
  "answer": 2,
  "correction": "who → which",
  "explanation": "Relative pronouns: 'who' is only for people, while 'a liquid outer core' is a thing, so it must be 'which'.",
  "detail": "relative pronoun (who/which)"
 },
 {
  "id": "P04-W19",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Among the most destructive weather ",
    "underline": false
   },
   {
    "text": "phenomenon",
    "underline": true,
    "label": "A"
   },
   {
    "text": " on Earth ",
    "underline": false
   },
   {
    "text": "are",
    "underline": true,
    "label": "B"
   },
   {
    "text": " tornadoes, ",
    "underline": false
   },
   {
    "text": "whose",
    "underline": true,
    "label": "C"
   },
   {
    "text": " winds can exceed 400 kilometers per hour in ",
    "underline": false
   },
   {
    "text": "the",
    "underline": true,
    "label": "D"
   },
   {
    "text": " strongest cases.",
    "underline": false
   }
  ],
  "options": [
   "phenomenon",
   "are",
   "whose",
   "the"
  ],
  "answer": 0,
  "correction": "phenomenon → phenomena",
  "explanation": "Irregular plural: after 'Among the most destructive', the plural form 'phenomena' is needed, not the singular 'phenomenon'.",
  "detail": "irregular plural noun"
 },
 {
  "id": "P04-W20",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "erode",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of coastlines by waves and currents ",
    "underline": false
   },
   {
    "text": "is",
    "underline": true,
    "label": "B"
   },
   {
    "text": " greatly accelerated when powerful storms ",
    "underline": false
   },
   {
    "text": "strike",
    "underline": true,
    "label": "C"
   },
   {
    "text": " during ",
    "underline": false
   },
   {
    "text": "unusually",
    "underline": true,
    "label": "D"
   },
   {
    "text": " high tides.",
    "underline": false
   }
  ],
  "options": [
   "erode",
   "is",
   "strike",
   "unusually"
  ],
  "answer": 0,
  "correction": "erode → erosion",
  "explanation": "Word form: after 'The' and before 'of', the noun 'erosion' is needed, not the verb 'erode'.",
  "detail": "word form (noun vs verb)"
 },
 {
  "id": "P04-W21",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Typhoons ",
    "underline": false
   },
   {
    "text": "that form",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in the western Pacific are ",
    "underline": false
   },
   {
    "text": "structurally",
    "underline": true,
    "label": "B"
   },
   {
    "text": " identical to Atlantic hurricanes; ",
    "underline": false
   },
   {
    "text": "alike",
    "underline": true,
    "label": "C"
   },
   {
    "text": " hurricanes, they draw their energy from warm water and ",
    "underline": false
   },
   {
    "text": "rotate",
    "underline": true,
    "label": "D"
   },
   {
    "text": " counterclockwise in the Northern Hemisphere.",
    "underline": false
   }
  ],
  "options": [
   "that form",
   "structurally",
   "alike",
   "rotate"
  ],
  "answer": 2,
  "correction": "alike → like",
  "explanation": "Like vs. alike: 'like' is a preposition followed by an object ('like hurricanes'), while 'alike' cannot be followed directly by a noun.",
  "detail": "word choice (like/alike)"
 },
 {
  "id": "P04-W22",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The amount of salt dissolved in seawater, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " averages about 35 grams per kilogram, ",
    "underline": false
   },
   {
    "text": "varies",
    "underline": true,
    "label": "B"
   },
   {
    "text": " from place to place, and the regions with the ",
    "underline": false
   },
   {
    "text": "highest",
    "underline": true,
    "label": "C"
   },
   {
    "text": " salinity ",
    "underline": false
   },
   {
    "text": "is",
    "underline": true,
    "label": "D"
   },
   {
    "text": " found where evaporation exceeds precipitation.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "varies",
   "highest",
   "is"
  ],
  "answer": 3,
  "correction": "is → are",
  "explanation": "Subject–verb agreement: the subject of the second clause is 'the regions' (plural), so the verb is 'are', not 'is'; the phrase 'with the highest salinity' does not change the subject.",
  "detail": "subject-verb agreement"
 },
 {
  "id": "P04-W23",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Large deposits of oil and natural gas ",
    "underline": false
   },
   {
    "text": "often",
    "underline": true,
    "label": "A"
   },
   {
    "text": " form where organic material ",
    "underline": false
   },
   {
    "text": "buried",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in ancient seafloor sediments ",
    "underline": false
   },
   {
    "text": "is",
    "underline": true,
    "label": "C"
   },
   {
    "text": " slowly heated and compressed, and many such deposits have ",
    "underline": false
   },
   {
    "text": "remain",
    "underline": true,
    "label": "D"
   },
   {
    "text": " trapped beneath the Gulf of Mexico for millions of years.",
    "underline": false
   }
  ],
  "options": [
   "often",
   "buried",
   "is",
   "remain"
  ],
  "answer": 3,
  "correction": "remain → remained",
  "explanation": "After the auxiliary 'have', a past participle is needed, so 'remain' must become 'remained'.",
  "detail": "verb form after have"
 },
 {
  "id": "P04-W24",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Because desert soils absorb water poorly, ",
    "underline": false
   },
   {
    "text": "even",
    "underline": true,
    "label": "A"
   },
   {
    "text": " a short thunderstorm can deliver ",
    "underline": false
   },
   {
    "text": "too many",
    "underline": true,
    "label": "B"
   },
   {
    "text": " water for the ground to hold, ",
    "underline": false
   },
   {
    "text": "producing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " flash floods that ",
    "underline": false
   },
   {
    "text": "sweep",
    "underline": true,
    "label": "D"
   },
   {
    "text": " through dry streambeds.",
    "underline": false
   }
  ],
  "options": [
   "even",
   "too many",
   "producing",
   "sweep"
  ],
  "answer": 1,
  "correction": "too many → too much",
  "explanation": "Countable vs. uncountable: 'water' is uncountable, so it must be 'too much', not 'too many'.",
  "detail": "countable vs uncountable (much/many)"
 },
 {
  "id": "P04-W25",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "By the time the storm surge ",
    "underline": false
   },
   {
    "text": "reached",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the coastline, most residents ",
    "underline": false
   },
   {
    "text": "have already",
    "underline": true,
    "label": "B"
   },
   {
    "text": " evacuated to shelters ",
    "underline": false
   },
   {
    "text": "located",
    "underline": true,
    "label": "C"
   },
   {
    "text": " farther ",
    "underline": false
   },
   {
    "text": "inland",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "reached",
   "have already",
   "located",
   "inland"
  ],
  "answer": 1,
  "correction": "have already → had already",
  "explanation": "Tense with 'By the time' + simple past: the main clause uses the past perfect 'had already', not the present perfect 'have already'.",
  "detail": "tense with by the time"
 },
 {
  "id": "P05-S01",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The Harlem Renaissance, a flowering of African American literature, music, and visual art during the 1920s and 1930s, _______ writers such as Langston Hughes and Zora Neale Hurston to national prominence.",
  "options": [
   "bringing",
   "which brought",
   "brought",
   "having brought"
  ],
  "answer": 2,
  "explanation": "The sentence needs a main verb for the subject \"The Harlem Renaissance\"; the phrase between the commas is only an appositive. \"brought\" completes the sentence, whereas \"which brought\" turns it into a relative clause, so the sentence would still have no main verb.",
  "detail": "missing main verb"
 },
 {
  "id": "P05-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ Vincent van Gogh completed hundreds of paintings in little more than a decade of work, he sold very few of them during his lifetime and died largely unrecognized.",
  "options": [
   "Although",
   "Despite",
   "In spite of",
   "Even so"
  ],
  "answer": 0,
  "explanation": "The blank must be followed by a full clause (subject + verb): \"Vincent van Gogh completed...\". \"Although\" is a conjunction that can introduce a clause, while \"Despite\" and \"In spite of\" are prepositions that can only be followed by a noun or gerund.",
  "detail": "adverb-clause connector vs preposition (although/despite)"
 },
 {
  "id": "P05-S03",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "The Bayeux Tapestry is an embroidered cloth nearly 70 meters long _______ the events leading up to the Norman conquest of England in 1066.",
  "options": [
   "it depicts",
   "depicting",
   "depicted",
   "was depicting"
  ],
  "answer": 1,
  "explanation": "This is a reduced adjective clause: \"which depicts\" is shortened to \"depicting\" to describe \"cloth\". \"depicted\" has a passive meaning, so it cannot take the object \"the events\" directly, and \"it depicts\" creates two clauses with no connector.",
  "detail": "reduced adjective clause (participial phrase)"
 },
 {
  "id": "P05-S04",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Johann Sebastian Bach, _______ works were performed relatively rarely for decades after his death, is now regarded as one of the greatest composers in the history of Western music.",
  "options": [
   "whose",
   "who",
   "his",
   "whom"
  ],
  "answer": 0,
  "explanation": "The possessive relative pronoun \"whose\" (the works belong to Bach) is needed before the noun \"works\". \"who\" and \"whom\" cannot be followed directly by a noun to show possession, and \"his\" starts a new clause with no connector.",
  "detail": "adjective clause with whose"
 },
 {
  "id": "P05-S05",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "Gabriel García Márquez, _______, blended ordinary events with the fantastic in novels such as One Hundred Years of Solitude, which brought him an enormous international readership.",
  "options": [
   "who a leading figure of magical realism",
   "a leading figure of magical realism",
   "was a leading figure of magical realism",
   "he was a leading figure of magical realism"
  ],
  "answer": 1,
  "explanation": "The part between the commas is an appositive, a noun phrase with no verb that describes the subject: \"a leading figure of magical realism\". \"he was a leading figure...\" adds a new subject and verb and breaks the sentence, and \"who a leading figure...\" is a relative clause with no verb.",
  "detail": "appositive"
 },
 {
  "id": "P05-S06",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ the young woman in Johannes Vermeer's Girl with a Pearl Earring actually was remains uncertain, since the painter left no record identifying his model.",
  "options": [
   "Who was",
   "What was",
   "It is unclear who",
   "Who"
  ],
  "answer": 3,
  "explanation": "The subject of the sentence is the noun clause \"Who the young woman ... actually was\", which uses statement word order (subject before verb), and the main verb is \"remains\". \"Who was\" uses question word order and produces two instances of \"was\", and \"It is unclear who\" adds a second main clause.",
  "detail": "noun clause as subject"
 },
 {
  "id": "P05-S07",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the late nineteenth century _______ to gain acceptance among critics, many of whom had initially dismissed their loose brushwork as unfinished.",
  "options": [
   "did the Impressionists begin",
   "the Impressionists began",
   "the Impressionists did begin",
   "began the Impressionists"
  ],
  "answer": 0,
  "explanation": "A sentence beginning with \"Not until ...\" requires inversion with an auxiliary: did + subject + base verb, giving \"did the Impressionists begin\". \"the Impressionists began\" uses normal word order, but a negative expression at the front requires inversion.",
  "detail": "inversion after Not until"
 },
 {
  "id": "P05-S08",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ his friend's instructions to burn the unpublished manuscripts, the world might never have read Franz Kafka's novels The Trial and The Castle.",
  "options": [
   "Max Brod had followed",
   "If had Max Brod followed",
   "Had Max Brod followed",
   "Did Max Brod follow"
  ],
  "answer": 2,
  "explanation": "This is a third conditional without \"if\": \"Had + subject + past participle\" replaces \"If Max Brod had followed\". Without \"if\", \"Max Brod had followed\" becomes a disconnected clause, and \"If had Max Brod followed\" uses \"if\" and inversion at the same time.",
  "detail": "conditional inversion without if (Had)"
 },
 {
  "id": "P05-S09",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The more closely scholars study the notebooks of Leonardo da Vinci, _______ the range of his interests in anatomy, engineering, and optics appears.",
  "options": [
   "more remarkable",
   "the most remarkable",
   "the more remarkable",
   "so remarkable"
  ],
  "answer": 2,
  "explanation": "The double comparative pattern is \"The more ..., the more ...\", so the second part must also be \"the + comparative\": \"the more remarkable\". \"more remarkable\" is missing \"the\", and \"the most remarkable\" is a superlative.",
  "detail": "the more ... the more comparative"
 },
 {
  "id": "P05-S10",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "The Sistine Chapel ceiling, which _______ by Michelangelo between 1508 and 1512, underwent an extensive and controversial cleaning in the 1980s and 1990s.",
  "options": [
   "painted",
   "was painted",
   "has been painted",
   "was painting"
  ],
  "answer": 1,
  "explanation": "The ceiling was painted by Michelangelo, so the passive voice is needed, and the specific past time (1508–1512) requires the simple past: \"was painted\". \"has been painted\" is present perfect, which cannot be used with a specific past time.",
  "detail": "passive voice with correct tense"
 },
 {
  "id": "P05-S11",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "Gustav Mahler, who was famously exacting as a conductor, demanded that every member of the orchestra _______ strictly to the tempo and dynamic markings in the score.",
  "options": [
   "adheres",
   "to adhere",
   "adhering",
   "adhere"
  ],
  "answer": 3,
  "explanation": "After a verb of demand such as \"demanded that\", the subjunctive is used, which is the base form of the verb without -s: \"adhere\". \"adheres\" is the indicative form, and \"to adhere\" and \"adhering\" cannot serve as the main verb of the clause.",
  "detail": "subjunctive after demand that"
 },
 {
  "id": "P05-S12",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The 1913 Paris premiere of Igor Stravinsky's ballet The Rite of Spring provoked _______ that members of the audience reportedly jeered, whistled, and argued loudly during the performance.",
  "options": [
   "so a strong reaction",
   "such a strong reaction",
   "such strong reaction",
   "a so strong reaction"
  ],
  "answer": 1,
  "explanation": "The correct pattern is \"such + a + adjective + singular noun + that\": \"such a strong reaction\". \"such strong reaction\" is missing the article required by a singular countable noun, and \"so\" cannot be placed before \"a + adjective + noun\" in that order.",
  "detail": "such ... that"
 },
 {
  "id": "P05-S13",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Among the many treasures in the Louvre's collection _______, a relatively small portrait on a poplar panel that attracts millions of visitors every year.",
  "options": [
   "the Mona Lisa which hangs",
   "hanging the Mona Lisa",
   "hangs the Mona Lisa",
   "does the Mona Lisa hang"
  ],
  "answer": 2,
  "explanation": "After an expression of place at the start of a sentence, an intransitive verb can come before the subject: \"hangs the Mona Lisa\". \"does the Mona Lisa hang\" is wrong because inversion with the auxiliary \"do\" is not used after a place expression, and \"the Mona Lisa which hangs\" leaves the sentence without a main verb.",
  "detail": "inversion after place expression"
 },
 {
  "id": "P05-S14",
  "part": "Part A: Structure",
  "topic": "Parallel Structure",
  "question": "Throughout her long career, the novelist Toni Morrison was widely praised for her lyrical prose, her morally complex characters, and _______ of African American history and memory.",
  "options": [
   "she explored deeply",
   "exploring deeply",
   "how deeply she explored",
   "her deep exploration"
  ],
  "answer": 3,
  "explanation": "The items in the series after \"praised for\" are noun phrases (\"her lyrical prose\", \"her ... characters\"), so the third item must also be a noun phrase: \"her deep exploration\". \"how deeply she explored\" is a clause and cannot be followed by \"of\", so it is not parallel.",
  "detail": "parallel structure in a series"
 },
 {
  "id": "P05-S15",
  "part": "Part A: Structure",
  "topic": "Causatives",
  "question": "Before releasing his novels as complete books, Charles Dickens usually _______ in monthly or weekly installments, a practice that built suspense and greatly widened his readership.",
  "options": [
   "had them to appear",
   "had them appeared",
   "let them to appear",
   "had them appear"
  ],
  "answer": 3,
  "explanation": "The active causative is \"have + object + base verb\": \"had them appear\". \"had them to appear\" and \"let them to appear\" are wrong because \"have\" and \"let\" are not followed by a to-infinitive, and \"had them appeared\" wrongly uses the past form.",
  "detail": "causative have"
 },
 {
  "id": "P05-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The striking use of Prussian blue in many of Hokusai's woodblock prints ",
    "underline": false
   },
   {
    "text": "reflect",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the artist's ",
    "underline": false
   },
   {
    "text": "interest",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in a synthetic pigment ",
    "underline": false
   },
   {
    "text": "that was",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "then",
    "underline": true,
    "label": "D"
   },
   {
    "text": " new to Japan.",
    "underline": false
   }
  ],
  "options": [
   "reflect",
   "interest",
   "that was",
   "then"
  ],
  "answer": 0,
  "correction": "reflect → reflects",
  "explanation": "The subject of the sentence is \"The striking use\" (singular), not \"prints\", which is inside the intervening phrase. Therefore the verb must be \"reflects\", not \"reflect\".",
  "detail": "subject-verb agreement"
 },
 {
  "id": "P05-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Charlotte, Emily, and Anne Brontë ",
    "underline": false
   },
   {
    "text": "originally",
    "underline": true,
    "label": "A"
   },
   {
    "text": " published ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "B"
   },
   {
    "text": " novels under the names Currer, Ellis, and Acton Bell, ",
    "underline": false
   },
   {
    "text": "fearing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " that critics would treat ",
    "underline": false
   },
   {
    "text": "her",
    "underline": true,
    "label": "D"
   },
   {
    "text": " writing unfairly.",
    "underline": false
   }
  ],
  "options": [
   "originally",
   "their",
   "fearing",
   "her"
  ],
  "answer": 3,
  "correction": "her → their",
  "explanation": "A pronoun must agree with its antecedent; it refers to the three Brontë sisters (plural). So \"her\" must be replaced with \"their\".",
  "detail": "pronoun-antecedent agreement"
 },
 {
  "id": "P05-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "intense",
    "underline": true,
    "label": "A"
   },
   {
    "text": " detailed altarpieces of Jan van Eyck ",
    "underline": false
   },
   {
    "text": "demonstrate",
    "underline": true,
    "label": "B"
   },
   {
    "text": " how ",
    "underline": false
   },
   {
    "text": "effectively",
    "underline": true,
    "label": "C"
   },
   {
    "text": " oil paint could ",
    "underline": false
   },
   {
    "text": "be used",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to render light and texture.",
    "underline": false
   }
  ],
  "options": [
   "intense",
   "demonstrate",
   "effectively",
   "be used"
  ],
  "answer": 0,
  "correction": "intense → intensely",
  "explanation": "A word that modifies the adjective \"detailed\" must be an adverb. So \"intense\" (an adjective) must be replaced with \"intensely\".",
  "detail": "adjective vs adverb"
 },
 {
  "id": "P05-W04",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "After ",
    "underline": false
   },
   {
    "text": "years of",
    "underline": true,
    "label": "A"
   },
   {
    "text": " working as a bank clerk, T. S. Eliot ",
    "underline": false
   },
   {
    "text": "eventually",
    "underline": true,
    "label": "B"
   },
   {
    "text": " decided ",
    "underline": false
   },
   {
    "text": "leaving",
    "underline": true,
    "label": "C"
   },
   {
    "text": " his position ",
    "underline": false
   },
   {
    "text": "in order to",
    "underline": true,
    "label": "D"
   },
   {
    "text": " join the publishing firm Faber and Gwyer.",
    "underline": false
   }
  ],
  "options": [
   "years of",
   "eventually",
   "leaving",
   "in order to"
  ],
  "answer": 2,
  "correction": "leaving → to leave",
  "explanation": "The verb \"decide\" is followed by a to-infinitive, not a gerund. So \"decided leaving\" must become \"decided to leave\".",
  "detail": "gerund vs infinitive"
 },
 {
  "id": "P05-W05",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "Frida Kahlo's ",
    "underline": false
   },
   {
    "text": "self-portraits",
    "underline": true,
    "label": "A"
   },
   {
    "text": ", many of which ",
    "underline": false
   },
   {
    "text": "were painted",
    "underline": true,
    "label": "B"
   },
   {
    "text": " during long periods of illness, ",
    "underline": false
   },
   {
    "text": "reflection",
    "underline": true,
    "label": "C"
   },
   {
    "text": " her ",
    "underline": false
   },
   {
    "text": "lifelong",
    "underline": true,
    "label": "D"
   },
   {
    "text": " struggle with physical pain.",
    "underline": false
   }
  ],
  "options": [
   "self-portraits",
   "were painted",
   "reflection",
   "lifelong"
  ],
  "answer": 2,
  "correction": "reflection → reflect",
  "explanation": "The subject \"Frida Kahlo's self-portraits\" needs a main verb, but \"reflection\" is a noun. The correct form is the plural verb \"reflect\".",
  "detail": "word form (noun vs verb)"
 },
 {
  "id": "P05-W06",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Pride and Prejudice, which Jane Austen ",
    "underline": false
   },
   {
    "text": "first drafted",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in the 1790s, remains one of the most widely read ",
    "underline": false
   },
   {
    "text": "novel",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in the English language and ",
    "underline": false
   },
   {
    "text": "has inspired",
    "underline": true,
    "label": "C"
   },
   {
    "text": " countless ",
    "underline": false
   },
   {
    "text": "adaptations",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "first drafted",
   "novel",
   "has inspired",
   "adaptations"
  ],
  "answer": 1,
  "correction": "novel → novels",
  "explanation": "After \"one of the + superlative\", a plural noun is required because it means one out of many novels. So \"novel\" must become \"novels\".",
  "detail": "singular/plural after one of the"
 },
 {
  "id": "P05-W07",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "amount",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of composers who ",
    "underline": false
   },
   {
    "text": "studied",
    "underline": true,
    "label": "B"
   },
   {
    "text": " with Nadia Boulanger ",
    "underline": false
   },
   {
    "text": "is",
    "underline": true,
    "label": "C"
   },
   {
    "text": " remarkable, and ",
    "underline": false
   },
   {
    "text": "her",
    "underline": true,
    "label": "D"
   },
   {
    "text": " pupils included figures as different as Aaron Copland and Philip Glass.",
    "underline": false
   }
  ],
  "options": [
   "amount",
   "studied",
   "is",
   "her"
  ],
  "answer": 0,
  "correction": "amount → number",
  "explanation": "\"Amount\" is used with uncountable nouns, while \"composers\" is countable. So \"amount\" must be replaced with \"number\" (and \"The number ... is\" stays singular).",
  "detail": "amount vs number"
 },
 {
  "id": "P05-W08",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "A skilled restorer ",
    "underline": false
   },
   {
    "text": "must",
    "underline": true,
    "label": "A"
   },
   {
    "text": " examine the layers of varnish ",
    "underline": false
   },
   {
    "text": "carefully",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", since even a small mistake ",
    "underline": false
   },
   {
    "text": "can damaged",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the original surface ",
    "underline": false
   },
   {
    "text": "of",
    "underline": true,
    "label": "D"
   },
   {
    "text": " a centuries-old painting.",
    "underline": false
   }
  ],
  "options": [
   "must",
   "carefully",
   "can damaged",
   "of"
  ],
  "answer": 2,
  "correction": "can damaged → can damage",
  "explanation": "After a modal such as \"can\", the base form of the verb must be used. So \"can damaged\" must become \"can damage\".",
  "detail": "verb form after modal"
 },
 {
  "id": "P05-W09",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "By the time Ernest Hemingway ",
    "underline": false
   },
   {
    "text": "received",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the Nobel Prize in Literature in 1954, he had ",
    "underline": false
   },
   {
    "text": "wrote",
    "underline": true,
    "label": "B"
   },
   {
    "text": " several novels that ",
    "underline": false
   },
   {
    "text": "are now considered",
    "underline": true,
    "label": "C"
   },
   {
    "text": " classics of ",
    "underline": false
   },
   {
    "text": "modern",
    "underline": true,
    "label": "D"
   },
   {
    "text": " American fiction.",
    "underline": false
   }
  ],
  "options": [
   "received",
   "wrote",
   "are now considered",
   "modern"
  ],
  "answer": 1,
  "correction": "wrote → written",
  "explanation": "The past perfect uses \"had + past participle\". The past participle of \"write\" is \"written\", not \"wrote\" (the simple past).",
  "detail": "irregular past participle"
 },
 {
  "id": "P05-W10",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Audiences ",
    "underline": false
   },
   {
    "text": "attending",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the first performances of Arnold Schoenberg's atonal works ",
    "underline": false
   },
   {
    "text": "were often",
    "underline": true,
    "label": "B"
   },
   {
    "text": " puzzled, and some ",
    "underline": false
   },
   {
    "text": "found",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the music deeply ",
    "underline": false
   },
   {
    "text": "disturbed",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "attending",
   "were often",
   "found",
   "disturbed"
  ],
  "answer": 3,
  "correction": "disturbed → disturbing",
  "explanation": "The music is what causes the uneasy feeling, so the -ing adjective is used: \"disturbing\". The -ed form (\"disturbed\") is used for the people who experience the feeling.",
  "detail": "-ing vs -ed participial adjective"
 },
 {
  "id": "P05-W11",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "The Bauhaus school ",
    "underline": false
   },
   {
    "text": "encouraged",
    "underline": true,
    "label": "A"
   },
   {
    "text": " students to experiment with new materials, to collaborate across disciplines, and ",
    "underline": false
   },
   {
    "text": "designing",
    "underline": true,
    "label": "B"
   },
   {
    "text": " objects that ",
    "underline": false
   },
   {
    "text": "could be",
    "underline": true,
    "label": "C"
   },
   {
    "text": " mass-produced ",
    "underline": false
   },
   {
    "text": "cheaply",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "encouraged",
   "designing",
   "could be",
   "cheaply"
  ],
  "answer": 1,
  "correction": "designing → to design",
  "explanation": "The series after \"encouraged students\" uses to-infinitives (\"to experiment\", \"to collaborate\"), so the third item must also be \"to design\", not \"designing\".",
  "detail": "parallel structure"
 },
 {
  "id": "P05-W12",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Because the piano ",
    "underline": false
   },
   {
    "text": "allowed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " performers to vary loudness ",
    "underline": false
   },
   {
    "text": "through",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the force of their touch, many composers came to regard it as ",
    "underline": false
   },
   {
    "text": "far more",
    "underline": true,
    "label": "C"
   },
   {
    "text": " expressive and ",
    "underline": false
   },
   {
    "text": "more richer",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in tone than the harpsichord.",
    "underline": false
   }
  ],
  "options": [
   "allowed",
   "through",
   "far more",
   "more richer"
  ],
  "answer": 3,
  "correction": "more richer → richer",
  "explanation": "The short adjective \"rich\" forms its comparative with the -er ending alone. \"more richer\" is a double comparative, so it must be \"richer\".",
  "detail": "comparative form"
 },
 {
  "id": "P05-W13",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "Claude Monet ",
    "underline": false
   },
   {
    "text": "painted",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the facade of Rouen Cathedral more than thirty times, ",
    "underline": false
   },
   {
    "text": "a",
    "underline": true,
    "label": "B"
   },
   {
    "text": " approach that allowed him ",
    "underline": false
   },
   {
    "text": "to record",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "changing",
    "underline": true,
    "label": "D"
   },
   {
    "text": " effects of light at different hours.",
    "underline": false
   }
  ],
  "options": [
   "painted",
   "a",
   "to record",
   "changing"
  ],
  "answer": 1,
  "correction": "a → an",
  "explanation": "The article \"an\" is used before a word that begins with a vowel sound. Because \"approach\" begins with a vowel sound, \"a\" must be replaced with \"an\".",
  "detail": "article a/an"
 },
 {
  "id": "P05-W14",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Emily Dickinson, who ",
    "underline": false
   },
   {
    "text": "rarely",
    "underline": true,
    "label": "A"
   },
   {
    "text": " left her family home in Amherst, was ",
    "underline": false
   },
   {
    "text": "interested on",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the themes of death and immortality, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "C"
   },
   {
    "text": " appear ",
    "underline": false
   },
   {
    "text": "throughout",
    "underline": true,
    "label": "D"
   },
   {
    "text": " her nearly 1,800 poems.",
    "underline": false
   }
  ],
  "options": [
   "rarely",
   "interested on",
   "which",
   "throughout"
  ],
  "answer": 1,
  "correction": "interested on → interested in",
  "explanation": "The standard English expression is \"interested in\", not \"interested on\".",
  "detail": "preposition in fixed expression"
 },
 {
  "id": "P05-W15",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "raise",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the novel as a popular form in eighteenth-century England ",
    "underline": false
   },
   {
    "text": "was closely",
    "underline": true,
    "label": "B"
   },
   {
    "text": " linked to ",
    "underline": false
   },
   {
    "text": "growing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " literacy and the ",
    "underline": false
   },
   {
    "text": "expansion",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of the reading public.",
    "underline": false
   }
  ],
  "options": [
   "raise",
   "was closely",
   "growing",
   "expansion"
  ],
  "answer": 0,
  "correction": "raise → rise",
  "explanation": "\"Rise\" means the emergence or increase of something on its own, while \"raise\" as a noun means an increase in pay. For the emergence of the novel as a literary form, the correct word is \"rise\".",
  "detail": "word choice (rise/raise)"
 },
 {
  "id": "P05-W16",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "Although she ",
    "underline": false
   },
   {
    "text": "was born",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in Pennsylvania, the painter Mary Cassatt spent ",
    "underline": false
   },
   {
    "text": "most of",
    "underline": true,
    "label": "B"
   },
   {
    "text": " her adult life in France and never ",
    "underline": false
   },
   {
    "text": "returned back",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to live ",
    "underline": false
   },
   {
    "text": "permanently",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in the United States.",
    "underline": false
   }
  ],
  "options": [
   "was born",
   "most of",
   "returned back",
   "permanently"
  ],
  "answer": 2,
  "correction": "returned back → returned",
  "explanation": "\"Return\" already means to go back, so \"back\" is redundant. \"returned\" alone is enough.",
  "detail": "redundancy"
 },
 {
  "id": "P05-W17",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Before the invention of sound recording, there ",
    "underline": false
   },
   {
    "text": "was",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "hardly no",
    "underline": true,
    "label": "B"
   },
   {
    "text": " way for listeners to hear a symphony ",
    "underline": false
   },
   {
    "text": "unless",
    "underline": true,
    "label": "C"
   },
   {
    "text": " they attended ",
    "underline": false
   },
   {
    "text": "a live",
    "underline": true,
    "label": "D"
   },
   {
    "text": " performance.",
    "underline": false
   }
  ],
  "options": [
   "was",
   "hardly no",
   "unless",
   "a live"
  ],
  "answer": 1,
  "correction": "hardly no → hardly any",
  "explanation": "\"Hardly\" already has a negative meaning, so it cannot be combined with \"no\" (a double negative). The correct form is \"hardly any\".",
  "detail": "double negative"
 },
 {
  "id": "P05-W18",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "Since its founding in 1842, the New York Philharmonic ",
    "underline": false
   },
   {
    "text": "gave",
    "underline": true,
    "label": "A"
   },
   {
    "text": " thousands of concerts and ",
    "underline": false
   },
   {
    "text": "has introduced",
    "underline": true,
    "label": "B"
   },
   {
    "text": " audiences to ",
    "underline": false
   },
   {
    "text": "many",
    "underline": true,
    "label": "C"
   },
   {
    "text": " new works, ",
    "underline": false
   },
   {
    "text": "among them",
    "underline": true,
    "label": "D"
   },
   {
    "text": " Antonín Dvořák's New World Symphony.",
    "underline": false
   }
  ],
  "options": [
   "gave",
   "has introduced",
   "many",
   "among them"
  ],
  "answer": 0,
  "correction": "gave → has given",
  "explanation": "\"Since\" + a point in past time requires the present perfect. So \"gave\" must become \"has given\", parallel with \"has introduced\".",
  "detail": "tense with since"
 },
 {
  "id": "P05-W19",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "The Globe Theatre, ",
    "underline": false
   },
   {
    "text": "where",
    "underline": true,
    "label": "A"
   },
   {
    "text": " many of Shakespeare's plays ",
    "underline": false
   },
   {
    "text": "were first",
    "underline": true,
    "label": "B"
   },
   {
    "text": " staged, was ",
    "underline": false
   },
   {
    "text": "rebuilt",
    "underline": true,
    "label": "C"
   },
   {
    "text": " near its original site in London largely through the efforts of Sam Wanamaker, an American actor and director ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "D"
   },
   {
    "text": " spent more than two decades raising funds for the project.",
    "underline": false
   }
  ],
  "options": [
   "where",
   "were first",
   "rebuilt",
   "which"
  ],
  "answer": 3,
  "correction": "which → who",
  "explanation": "The relative pronoun for a person (Sam Wanamaker) is \"who\", not \"which\", which is used for things.",
  "detail": "relative pronoun (who/which)"
 },
 {
  "id": "P05-W20",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "The eligibility ",
    "underline": false
   },
   {
    "text": "criterias",
    "underline": true,
    "label": "A"
   },
   {
    "text": " for the Booker Prize ",
    "underline": false
   },
   {
    "text": "have changed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " over the decades, most notably in 2014, when novels by writers of ",
    "underline": false
   },
   {
    "text": "any",
    "underline": true,
    "label": "C"
   },
   {
    "text": " nationality became eligible ",
    "underline": false
   },
   {
    "text": "provided that",
    "underline": true,
    "label": "D"
   },
   {
    "text": " they were written in English and published in the UK.",
    "underline": false
   }
  ],
  "options": [
   "criterias",
   "have changed",
   "any",
   "provided that"
  ],
  "answer": 0,
  "correction": "criterias → criteria",
  "explanation": "\"Criteria\" is already the plural of \"criterion\", so -s cannot be added. The correct form is \"criteria\".",
  "detail": "irregular plural (criteria)"
 },
 {
  "id": "P05-W21",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "The only surviving manuscript of Beowulf, an Old English epic ",
    "underline": false
   },
   {
    "text": "composed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " by an unknown poet, ",
    "underline": false
   },
   {
    "text": "was partly",
    "underline": true,
    "label": "B"
   },
   {
    "text": " damaged in a fire in 1731 and then ",
    "underline": false
   },
   {
    "text": "laid",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "largely",
    "underline": true,
    "label": "D"
   },
   {
    "text": " unstudied until the early nineteenth century.",
    "underline": false
   }
  ],
  "options": [
   "composed",
   "was partly",
   "laid",
   "largely"
  ],
  "answer": 2,
  "correction": "laid → lay",
  "explanation": "The intransitive verb \"lie\" (to be located or to rest) has the past form \"lay\", while \"laid\" is the past form of \"lay\" (to put something down), which needs an object. So \"laid\" must be replaced with \"lay\".",
  "detail": "word choice (lie/lay)"
 },
 {
  "id": "P05-W22",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "The Rijksmuseum in Amsterdam, which ",
    "underline": false
   },
   {
    "text": "houses",
    "underline": true,
    "label": "A"
   },
   {
    "text": " Rembrandt's The Night Watch, ",
    "underline": false
   },
   {
    "text": "reopened",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in 2013 after ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "C"
   },
   {
    "text": " renovation, a project that ",
    "underline": false
   },
   {
    "text": "had kept",
    "underline": true,
    "label": "D"
   },
   {
    "text": " much of the building closed for about ten years.",
    "underline": false
   }
  ],
  "options": [
   "houses",
   "reopened",
   "their",
   "had kept"
  ],
  "answer": 2,
  "correction": "their → its",
  "explanation": "The antecedent is \"The Rijksmuseum\" (singular, a thing), so the correct possessive pronoun is \"its\", not \"their\".",
  "detail": "pronoun form (its/their)"
 },
 {
  "id": "P05-W23",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Scholars ",
    "underline": false
   },
   {
    "text": "who study",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the poetry of Rumi ",
    "underline": false
   },
   {
    "text": "have noted",
    "underline": true,
    "label": "B"
   },
   {
    "text": " that his verses, ",
    "underline": false
   },
   {
    "text": "originally",
    "underline": true,
    "label": "C"
   },
   {
    "text": " written in Persian, have ",
    "underline": false
   },
   {
    "text": "became",
    "underline": true,
    "label": "D"
   },
   {
    "text": " popular with American readers through modern English translations.",
    "underline": false
   }
  ],
  "options": [
   "who study",
   "have noted",
   "originally",
   "became"
  ],
  "answer": 3,
  "correction": "became → become",
  "explanation": "The present perfect uses \"have + past participle\". The past participle of \"become\" is \"become\", not \"became\" (the simple past).",
  "detail": "past participle after have"
 },
 {
  "id": "P05-W24",
  "part": "Part B: Written Expression",
  "topic": "So/Such ... That",
  "sentenceParts": [
   {
    "text": "The songs of George Gershwin, ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "A"
   },
   {
    "text": " combined elements of jazz ",
    "underline": false
   },
   {
    "text": "with",
    "underline": true,
    "label": "B"
   },
   {
    "text": " classical forms, ",
    "underline": false
   },
   {
    "text": "remain",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "such",
    "underline": true,
    "label": "D"
   },
   {
    "text": " popular that they are still performed by singers and orchestras around the world.",
    "underline": false
   }
  ],
  "options": [
   "who",
   "with",
   "remain",
   "such"
  ],
  "answer": 3,
  "correction": "such → so",
  "explanation": "\"so ... that\" is used before an adjective with no noun (\"popular\"); \"such\" is used before a noun phrase. So \"such popular\" must become \"so popular\".",
  "detail": "so vs such"
 },
 {
  "id": "P05-W25",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Alike",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the Impressionists ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "B"
   },
   {
    "text": " preceded them, Post-Impressionist painters such as Paul Cézanne ",
    "underline": false
   },
   {
    "text": "continued",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to work with bright colors but ",
    "underline": false
   },
   {
    "text": "placed",
    "underline": true,
    "label": "D"
   },
   {
    "text": " greater emphasis on structure and form.",
    "underline": false
   }
  ],
  "options": [
   "Alike",
   "who",
   "continued",
   "placed"
  ],
  "answer": 0,
  "correction": "Alike → Like",
  "explanation": "\"Like\" is a preposition meaning \"similar to\" and is followed by a noun, while \"alike\" is an adjective or adverb that usually comes after a verb (e.g., \"they are alike\"). At the start of the sentence, before a noun, it must be \"Like\".",
  "detail": "word choice (like/alike)"
 },
 {
  "id": "P06-S01",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The invention of the movable-type printing press in fifteenth-century Europe _______ the cost of producing books and helped spread literacy far beyond monasteries and royal courts.",
  "options": [
   "sharply reduced",
   "sharply reducing",
   "which sharply reduced",
   "was sharply reduced"
  ],
  "answer": 0,
  "explanation": "The sentence has no main verb yet for the subject \"The invention\", and \"sharply reduced\" is parallel with \"helped spread\". \"which sharply reduced\" turns it into a relative clause, so the sentence would still have no main verb, while \"was sharply reduced\" (passive) cannot be followed by the object \"the cost\".",
  "detail": "Missing main verb"
 },
 {
  "id": "P06-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ the early steam engines were extremely inefficient by modern standards, they transformed mining in eighteenth-century Britain by pumping water out of deep shafts.",
  "options": [
   "Despite",
   "Because of",
   "In spite",
   "Although"
  ],
  "answer": 3,
  "explanation": "The blank is followed by a full clause (subject + verb: \"the early steam engines were\"), so the contrast conjunction \"Although\" is needed. \"Despite\" and \"Because of\" are prepositions that can only be followed by a noun phrase, and \"In spite\" is incomplete without \"of\".",
  "detail": "Adverb clause connector vs. preposition"
 },
 {
  "id": "P06-S03",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the development of reliable refrigerated railcars in the late nineteenth century _______ to ship fresh meat across great distances at a reasonable cost.",
  "options": [
   "was it possible",
   "it was possible",
   "was possible",
   "it possible"
  ],
  "answer": 0,
  "explanation": "The negative phrase \"Not until ...\" at the start of a sentence requires inversion: auxiliary + subject + complement, giving \"was it possible\". \"it was possible\" uses normal word order, which is wrong after a fronted negative expression; \"was possible\" has no subject, and \"it possible\" has no verb.",
  "detail": "Inversion after Not until"
 },
 {
  "id": "P06-S04",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "The Silk Road, a network of trade routes _______ China with the Mediterranean world, carried not only goods such as silk and spices but also ideas and technologies.",
  "options": [
   "connected",
   "it connected",
   "were connecting",
   "connecting"
  ],
  "answer": 3,
  "explanation": "A reduced adjective clause is needed (= \"that connected\"); the active form \"connecting\" is correct because it is followed by the object \"China\". \"connected\" has a passive meaning, so it cannot take an object, while \"it connected\" and \"were connecting\" form clauses with no connector.",
  "detail": "Reduced adjective clause (participial phrase)"
 },
 {
  "id": "P06-S05",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Adam Smith, _______ book The Wealth of Nations appeared in 1776, argued that the division of labor greatly increases the productivity of workers.",
  "options": [
   "who",
   "whose",
   "whom",
   "which his"
  ],
  "answer": 1,
  "explanation": "A relative clause showing possession (the book belongs to Adam Smith) uses \"whose\" + noun (\"whose book\"). \"who\" and \"whom\" cannot be followed directly by the noun \"book\", and \"which his\" is wrong because \"which\" is used for things, not people, and \"his\" becomes an extra pronoun.",
  "detail": "Adjective clause: relative pronoun (whose)"
 },
 {
  "id": "P06-S06",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "_______, the Bretton Woods agreement of 1944 established a system of fixed exchange rates that tied many currencies to the United States dollar.",
  "options": [
   "A landmark in monetary cooperation",
   "It was a landmark in monetary cooperation",
   "Was a landmark in monetary cooperation",
   "That a landmark in monetary cooperation"
  ],
  "answer": 0,
  "explanation": "The blank is an appositive (a noun phrase with no verb) that describes \"the Bretton Woods agreement\". \"It was a landmark in monetary cooperation\" is a complete clause and creates a comma splice, while the other two options are grammatically incomplete.",
  "detail": "Appositive"
 },
 {
  "id": "P06-S07",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ the Dutch East India Company issued shares to the public in the early seventeenth century is often cited as a milestone in the history of modern stock markets.",
  "options": [
   "Because",
   "What",
   "That",
   "It was"
  ],
  "answer": 2,
  "explanation": "The subject of the sentence is a noun clause that is already complete (\"the Dutch East India Company issued shares\"), so the connector is \"That\". \"What\" is used only when the clause is missing an element (a subject or object), but here the clause is complete; \"Because\" leaves \"is\" without a subject.",
  "detail": "Noun clause as subject (that)"
 },
 {
  "id": "P06-S08",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "By the end of the nineteenth century, most of the major cities of Europe and North America _______ to one another by an extensive network of telegraph lines.",
  "options": [
   "had been connected",
   "having been connected",
   "have been connected",
   "had connecting"
  ],
  "answer": 0,
  "explanation": "The phrase \"By the end of the nineteenth century\" calls for the past perfect, and the agent \"by an extensive network\" shows the passive, so the answer is \"had been connected\". \"have been connected\" is present perfect, which does not fit a past time frame, and \"having been connected\" is not a main verb.",
  "detail": "Passive voice with past perfect"
 },
 {
  "id": "P06-S09",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ the Federal Reserve acted more aggressively to expand the money supply in the early 1930s, many economists believe, the Great Depression might have been far less severe.",
  "options": [
   "If had",
   "Were",
   "Had",
   "Should"
  ],
  "answer": 2,
  "explanation": "This is a third conditional without \"if\" (\"might have been\"), so the inversion \"Had + subject + past participle\" is used: \"Had the Federal Reserve acted\". \"Were\" and \"Should\" do not fit with the form \"acted\", and \"If had\" has the wrong word order.",
  "detail": "Conditional inversion without if (Had)"
 },
 {
  "id": "P06-S10",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The more widely a new technology is adopted, _______ its unit cost tends to become, a pattern that economists often associate with economies of scale and learning by doing.",
  "options": [
   "the lower than",
   "lower",
   "the most low",
   "the lower"
  ],
  "answer": 3,
  "explanation": "The double comparative structure \"The more ..., the + comparative ...\" requires \"the lower\". \"lower\" is missing \"the\", \"the lower than\" adds an unnecessary \"than\", and \"the most low\" is an incorrect superlative form.",
  "detail": "Double comparative (the more ... the -er)"
 },
 {
  "id": "P06-S11",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The tulip bulbs traded in the Dutch Republic during the 1630s became _______ that a single rare bulb was reportedly worth more than a fine house in Amsterdam.",
  "options": [
   "such expensive",
   "so expensive as",
   "so expensive",
   "very expensive"
  ],
  "answer": 2,
  "explanation": "The pattern \"so + adjective + that\" expresses a result: \"so expensive that\". \"such\" must be followed by a noun phrase (e.g., \"such high prices\"), not an adjective alone, and \"very\" cannot be paired with \"that\" to express a result.",
  "detail": "so ... that"
 },
 {
  "id": "P06-S12",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "During the crisis, the board of directors insisted that the chief executive _______ a detailed plan for reducing the company's debt before the next shareholder meeting.",
  "options": [
   "presents",
   "present",
   "presenting",
   "to present"
  ],
  "answer": 1,
  "explanation": "After a verb of demand such as \"insisted that\", the subjunctive is used, which is the base form of the verb without -s: \"present\". \"presents\" is the indicative form, which is not correct here, while \"presenting\" and \"to present\" are not finite verbs.",
  "detail": "Subjunctive after insist"
 },
 {
  "id": "P06-S13",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "_______ the introduction of the container ship in the 1950s that dramatically lowered the cost of transporting manufactured goods across oceans.",
  "options": [
   "Because it was",
   "What was",
   "It being",
   "It was"
  ],
  "answer": 3,
  "explanation": "This is a cleft sentence, \"It was + X + that ...\", which emphasizes \"the introduction of the container ship\". \"Because it was\" leaves only a dependent clause, \"It being\" has no finite verb, and \"What was\" is not a correct pattern.",
  "detail": "Cleft sentence (It was ... that)"
 },
 {
  "id": "P06-S14",
  "part": "Part A: Structure",
  "topic": "Reduced Adverb Clauses",
  "question": "_______ by enough users, a communication network such as the telephone system becomes more valuable to each member, a phenomenon known as the network effect.",
  "options": [
   "Once it adopting",
   "Once adopting",
   "Once adopted",
   "Once was adopted"
  ],
  "answer": 2,
  "explanation": "This is a reduced adverb clause with a passive meaning (the network is \"adopted by\" users), so the answer is \"Once adopted\". \"Once adopting\" has an active meaning, which conflicts with the agent \"by enough users\", and the other two options are ungrammatical.",
  "detail": "Reduced adverb clause (once + past participle)"
 },
 {
  "id": "P06-S15",
  "part": "Part A: Structure",
  "topic": "Paired Conjunctions",
  "question": "The assembly line introduced by Henry Ford in 1913 not only cut the time needed to build a Model T dramatically _______ made automobiles affordable for millions of ordinary families.",
  "options": [
   "and also",
   "but also",
   "as well as",
   "but as well"
  ],
  "answer": 1,
  "explanation": "The correlative conjunction \"not only\" must be paired with \"but also\": \"not only cut ... but also made\". \"and also\" and \"as well as\" cannot pair with \"not only\", and \"but as well\" is not standard.",
  "detail": "Correlative conjunction (not only ... but also)"
 },
 {
  "id": "P06-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "rapid growth",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of railroads in the United States during the nineteenth century, together with the expansion of the telegraph, ",
    "underline": false
   },
   {
    "text": "were",
    "underline": true,
    "label": "B"
   },
   {
    "text": " largely responsible ",
    "underline": false
   },
   {
    "text": "for creating",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a ",
    "underline": false
   },
   {
    "text": "national market",
    "underline": true,
    "label": "D"
   },
   {
    "text": " for manufactured goods.",
    "underline": false
   }
  ],
  "options": [
   "rapid growth",
   "were",
   "for creating",
   "national market"
  ],
  "answer": 1,
  "correction": "were → was",
  "explanation": "The subject is \"The rapid growth\" (singular); the phrase \"together with the expansion of the telegraph\" does not make the subject plural. Therefore \"were\" must be replaced with \"was\".",
  "detail": "Subject–verb agreement (intervening phrase)"
 },
 {
  "id": "P06-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "When a central bank ",
    "underline": false
   },
   {
    "text": "raises",
    "underline": true,
    "label": "A"
   },
   {
    "text": " interest rates, commercial banks usually ",
    "underline": false
   },
   {
    "text": "pass on",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the higher cost of borrowing to ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "C"
   },
   {
    "text": " customers in the form of ",
    "underline": false
   },
   {
    "text": "more expensive",
    "underline": true,
    "label": "D"
   },
   {
    "text": " loans.",
    "underline": false
   }
  ],
  "options": [
   "raises",
   "pass on",
   "its",
   "more expensive"
  ],
  "answer": 2,
  "correction": "its → their",
  "explanation": "The possessive pronoun must refer to the plural \"commercial banks\", so \"its\" is wrong and must become \"their\".",
  "detail": "Pronoun–antecedent agreement"
 },
 {
  "id": "P06-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "remarkable fast",
    "underline": true,
    "label": "A"
   },
   {
    "text": " spread of the personal computer during the 1980s ",
    "underline": false
   },
   {
    "text": "was made",
    "underline": true,
    "label": "B"
   },
   {
    "text": " possible by the steady decline in the ",
    "underline": false
   },
   {
    "text": "price of",
    "underline": true,
    "label": "C"
   },
   {
    "text": " microprocessors and ",
    "underline": false
   },
   {
    "text": "memory chips",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "remarkable fast",
   "was made",
   "price of",
   "memory chips"
  ],
  "answer": 0,
  "correction": "remarkable fast → remarkably fast",
  "explanation": "A word that modifies the adjective \"fast\" must be an adverb. So \"remarkable fast\" must be changed to \"remarkably fast\".",
  "detail": "Word form: adjective vs. adverb"
 },
 {
  "id": "P06-W04",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "One of the most ",
    "underline": false
   },
   {
    "text": "influential invention",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the Industrial Revolution, the spinning jenny ",
    "underline": false
   },
   {
    "text": "allowed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a single worker ",
    "underline": false
   },
   {
    "text": "to operate",
    "underline": true,
    "label": "C"
   },
   {
    "text": " several spindles ",
    "underline": false
   },
   {
    "text": "at once",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "influential invention",
   "allowed",
   "to operate",
   "at once"
  ],
  "answer": 0,
  "correction": "influential invention → influential inventions",
  "explanation": "After \"one of the most ...\", the noun must be plural because it picks one out of many. So \"influential invention\" must become \"influential inventions\".",
  "detail": "Plural noun after one of the"
 },
 {
  "id": "P06-W05",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Because online banking requires ",
    "underline": false
   },
   {
    "text": "far fewer",
    "underline": true,
    "label": "A"
   },
   {
    "text": " employees and ",
    "underline": false
   },
   {
    "text": "less",
    "underline": true,
    "label": "B"
   },
   {
    "text": " branches than traditional banking, it allows financial institutions ",
    "underline": false
   },
   {
    "text": "to reduce",
    "underline": true,
    "label": "C"
   },
   {
    "text": " their operating costs ",
    "underline": false
   },
   {
    "text": "considerably",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "far fewer",
   "less",
   "to reduce",
   "considerably"
  ],
  "answer": 1,
  "correction": "less → fewer",
  "explanation": "\"branches\" is a plural countable noun, so it must take \"fewer\", not \"less\", which is used with uncountable nouns.",
  "detail": "Countable vs. uncountable (less/fewer)"
 },
 {
  "id": "P06-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Economists have long argued that a country ",
    "underline": false
   },
   {
    "text": "with abundant",
    "underline": true,
    "label": "A"
   },
   {
    "text": " natural resources ",
    "underline": false
   },
   {
    "text": "does not",
    "underline": true,
    "label": "B"
   },
   {
    "text": " necessarily grow faster than one without them, since ",
    "underline": false
   },
   {
    "text": "such wealth",
    "underline": true,
    "label": "C"
   },
   {
    "text": " can ",
    "underline": false
   },
   {
    "text": "encouraging",
    "underline": true,
    "label": "D"
   },
   {
    "text": " corruption and neglect of other industries.",
    "underline": false
   }
  ],
  "options": [
   "with abundant",
   "does not",
   "such wealth",
   "encouraging"
  ],
  "answer": 3,
  "correction": "encouraging → encourage",
  "explanation": "After the modal \"can\", the base form of the verb must be used. So \"encouraging\" must be replaced with \"encourage\".",
  "detail": "Verb form after a modal"
 },
 {
  "id": "P06-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "By the time the first transatlantic telegraph cable ",
    "underline": false
   },
   {
    "text": "was completed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in 1858, investors ",
    "underline": false
   },
   {
    "text": "had already",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "sinked",
    "underline": true,
    "label": "C"
   },
   {
    "text": " enormous sums into ",
    "underline": false
   },
   {
    "text": "earlier attempts",
    "underline": true,
    "label": "D"
   },
   {
    "text": " that had failed.",
    "underline": false
   }
  ],
  "options": [
   "was completed",
   "had already",
   "sinked",
   "earlier attempts"
  ],
  "answer": 2,
  "correction": "sinked → sunk",
  "explanation": "\"sink\" is an irregular verb (sink–sank–sunk), so after \"had\" the correct form is \"sunk\", not \"sinked\".",
  "detail": "Irregular past participle"
 },
 {
  "id": "P06-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Many investors were ",
    "underline": false
   },
   {
    "text": "deeply",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "shocking",
    "underline": true,
    "label": "B"
   },
   {
    "text": " by the ",
    "underline": false
   },
   {
    "text": "sudden collapse",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of the stock market in October 1929, which wiped out fortunes ",
    "underline": false
   },
   {
    "text": "almost overnight",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "deeply",
   "shocking",
   "sudden collapse",
   "almost overnight"
  ],
  "answer": 1,
  "correction": "shocking → shocked",
  "explanation": "The investors are the ones who feel the shock (they are affected \"by the sudden collapse\"), so the -ed adjective \"shocked\" is used, not \"shocking\", which means causing shock.",
  "detail": "Participial adjective (-ing vs. -ed)"
 },
 {
  "id": "P06-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "After the Second World War, many European governments ",
    "underline": false
   },
   {
    "text": "decided",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "to nationalize",
    "underline": true,
    "label": "B"
   },
   {
    "text": " key industries such as coal and railways, hoping ",
    "underline": false
   },
   {
    "text": "avoiding",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the economic chaos ",
    "underline": false
   },
   {
    "text": "of the",
    "underline": true,
    "label": "D"
   },
   {
    "text": " interwar years.",
    "underline": false
   }
  ],
  "options": [
   "decided",
   "to nationalize",
   "avoiding",
   "of the"
  ],
  "answer": 2,
  "correction": "avoiding → to avoid",
  "explanation": "The verb \"hope\" is followed by an infinitive (to + base verb), not a gerund. So \"hoping avoiding\" must become \"hoping to avoid\".",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P06-W10",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "Double-entry bookkeeping, ",
    "underline": false
   },
   {
    "text": "which spread",
    "underline": true,
    "label": "A"
   },
   {
    "text": " widely in Renaissance Italy, allowed merchants to record transactions, ",
    "underline": false
   },
   {
    "text": "tracking",
    "underline": true,
    "label": "B"
   },
   {
    "text": " debts, and ",
    "underline": false
   },
   {
    "text": "calculate",
    "underline": true,
    "label": "C"
   },
   {
    "text": " profits ",
    "underline": false
   },
   {
    "text": "with greater",
    "underline": true,
    "label": "D"
   },
   {
    "text": " accuracy.",
    "underline": false
   }
  ],
  "options": [
   "which spread",
   "tracking",
   "calculate",
   "with greater"
  ],
  "answer": 1,
  "correction": "tracking → track",
  "explanation": "The series after \"to\" must be parallel in the base form: \"record ..., track ..., and calculate ...\". The form \"tracking\" breaks the parallelism and must become \"track\".",
  "detail": "Parallel structure"
 },
 {
  "id": "P06-W11",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Although the Japanese economy ",
    "underline": false
   },
   {
    "text": "grew",
    "underline": true,
    "label": "A"
   },
   {
    "text": " rapidly in the decades after 1950, its expansion ",
    "underline": false
   },
   {
    "text": "had slowed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " sharply by the 1990s, a decade that many analysts regard as ",
    "underline": false
   },
   {
    "text": "one of",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "most weakest",
    "underline": true,
    "label": "D"
   },
   {
    "text": " periods in its modern history.",
    "underline": false
   }
  ],
  "options": [
   "grew",
   "had slowed",
   "one of",
   "most weakest"
  ],
  "answer": 3,
  "correction": "most weakest → weakest",
  "explanation": "The superlative of a short adjective is formed with -est alone; \"most weakest\" is a double superlative. The correct form is \"the weakest\".",
  "detail": "Superlative form"
 },
 {
  "id": "P06-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "The transistor, ",
    "underline": false
   },
   {
    "text": "developed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " at Bell Laboratories in 1947, gradually ",
    "underline": false
   },
   {
    "text": "replaced",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the bulky vacuum tube and ",
    "underline": false
   },
   {
    "text": "eventually turned",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the portable radio into ",
    "underline": false
   },
   {
    "text": "a ordinary",
    "underline": true,
    "label": "D"
   },
   {
    "text": " household item.",
    "underline": false
   }
  ],
  "options": [
   "developed",
   "replaced",
   "eventually turned",
   "a ordinary"
  ],
  "answer": 3,
  "correction": "a ordinary → an ordinary",
  "explanation": "The article \"a\" changes to \"an\" before a word that begins with a vowel sound. Because \"ordinary\" begins with a vowel sound, it must be \"an ordinary\".",
  "detail": "Article (a vs. an)"
 },
 {
  "id": "P06-W13",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Many small businesses ",
    "underline": false
   },
   {
    "text": "in developing",
    "underline": true,
    "label": "A"
   },
   {
    "text": " countries depend ",
    "underline": false
   },
   {
    "text": "of",
    "underline": true,
    "label": "B"
   },
   {
    "text": " microloans ",
    "underline": false
   },
   {
    "text": "to purchase",
    "underline": true,
    "label": "C"
   },
   {
    "text": " equipment and ",
    "underline": false
   },
   {
    "text": "expand",
    "underline": true,
    "label": "D"
   },
   {
    "text": " their operations.",
    "underline": false
   }
  ],
  "options": [
   "in developing",
   "of",
   "to purchase",
   "expand"
  ],
  "answer": 1,
  "correction": "of → on",
  "explanation": "The standard expression is \"depend on\", not \"depend of\". So the preposition \"of\" must be replaced with \"on\".",
  "detail": "Preposition in fixed expression"
 },
 {
  "id": "P06-W14",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "When OPEC ",
    "underline": false
   },
   {
    "text": "members",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "rose",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the price of crude oil sharply in 1973, many industrialized nations ",
    "underline": false
   },
   {
    "text": "experienced",
    "underline": true,
    "label": "C"
   },
   {
    "text": " both inflation and ",
    "underline": false
   },
   {
    "text": "slow growth",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "members",
   "rose",
   "experienced",
   "slow growth"
  ],
  "answer": 1,
  "correction": "rose → raised",
  "explanation": "\"rise\" is an intransitive verb that cannot take an object, but here there is an object, \"the price\". So the transitive verb \"raised\" must be used.",
  "detail": "Word choice: rise vs. raise"
 },
 {
  "id": "P06-W15",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "Investors who ",
    "underline": false
   },
   {
    "text": "returned back",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to the stock market after the crash of 1929 ",
    "underline": false
   },
   {
    "text": "discovered that",
    "underline": true,
    "label": "B"
   },
   {
    "text": " share prices ",
    "underline": false
   },
   {
    "text": "had fallen",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to ",
    "underline": false
   },
   {
    "text": "a small fraction",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of their earlier peaks.",
    "underline": false
   }
  ],
  "options": [
   "returned back",
   "discovered that",
   "had fallen",
   "a small fraction"
  ],
  "answer": 0,
  "correction": "returned back → returned",
  "explanation": "\"return\" already means to go back, so \"back\" is redundant. \"returned\" alone is enough.",
  "detail": "Redundancy"
 },
 {
  "id": "P06-W16",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Before the introduction of standardized time zones in 1883, there was ",
    "underline": false
   },
   {
    "text": "hardly no",
    "underline": true,
    "label": "A"
   },
   {
    "text": " agreement among railroad companies ",
    "underline": false
   },
   {
    "text": "about",
    "underline": true,
    "label": "B"
   },
   {
    "text": " what time it was in different towns, which ",
    "underline": false
   },
   {
    "text": "caused",
    "underline": true,
    "label": "C"
   },
   {
    "text": " considerable confusion for ",
    "underline": false
   },
   {
    "text": "travelers",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "hardly no",
   "about",
   "caused",
   "travelers"
  ],
  "answer": 0,
  "correction": "hardly no → hardly any",
  "explanation": "\"hardly\" already has a negative meaning, so it cannot be combined with \"no\" (a double negative). The correct form is \"hardly any\".",
  "detail": "Double negative"
 },
 {
  "id": "P06-W17",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "Although the euro ",
    "underline": false
   },
   {
    "text": "was introduced",
    "underline": true,
    "label": "A"
   },
   {
    "text": " as an accounting currency in 1999, its banknotes and coins ",
    "underline": false
   },
   {
    "text": "did not enter",
    "underline": true,
    "label": "B"
   },
   {
    "text": " circulation ",
    "underline": false
   },
   {
    "text": "until",
    "underline": true,
    "label": "C"
   },
   {
    "text": " 2002, and they ",
    "underline": false
   },
   {
    "text": "are used",
    "underline": true,
    "label": "D"
   },
   {
    "text": " by millions of people ever since.",
    "underline": false
   }
  ],
  "options": [
   "was introduced",
   "did not enter",
   "until",
   "are used"
  ],
  "answer": 3,
  "correction": "are used → have been used",
  "explanation": "The phrase \"ever since\" describes a situation from the past up to now, so it requires the present perfect. So \"are used\" must become \"have been used\".",
  "detail": "Verb tense with time marker (ever since)"
 },
 {
  "id": "P06-W18",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Thomas Edison, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " established one of the first industrial research laboratories in Menlo Park, New Jersey, ",
    "underline": false
   },
   {
    "text": "is often",
    "underline": true,
    "label": "B"
   },
   {
    "text": " credited with inventing the light bulb, although he actually ",
    "underline": false
   },
   {
    "text": "improved on",
    "underline": true,
    "label": "C"
   },
   {
    "text": " designs ",
    "underline": false
   },
   {
    "text": "developed by",
    "underline": true,
    "label": "D"
   },
   {
    "text": " earlier inventors.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "is often",
   "improved on",
   "developed by"
  ],
  "answer": 0,
  "correction": "which → who",
  "explanation": "The antecedent is a person (Thomas Edison), so the correct relative pronoun is \"who\", not \"which\", which is used for things.",
  "detail": "Relative pronoun (who vs. which)"
 },
 {
  "id": "P06-W19",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "When ",
    "underline": false
   },
   {
    "text": "choosing among",
    "underline": true,
    "label": "A"
   },
   {
    "text": " competing investment projects, corporate managers ",
    "underline": false
   },
   {
    "text": "usually",
    "underline": true,
    "label": "B"
   },
   {
    "text": " evaluate each proposal ",
    "underline": false
   },
   {
    "text": "according to",
    "underline": true,
    "label": "C"
   },
   {
    "text": " several financial ",
    "underline": false
   },
   {
    "text": "criterion",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "choosing among",
   "usually",
   "according to",
   "criterion"
  ],
  "answer": 3,
  "correction": "criterion → criteria",
  "explanation": "\"several\" requires a plural noun; the plural of \"criterion\" is \"criteria\" (an irregular plural).",
  "detail": "Irregular plural (criteria)"
 },
 {
  "id": "P06-W20",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "widespread",
    "underline": true,
    "label": "A"
   },
   {
    "text": " adoption of electricity in American factories in the 1920s ",
    "underline": false
   },
   {
    "text": "led to",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a significant ",
    "underline": false
   },
   {
    "text": "increasing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " in labor ",
    "underline": false
   },
   {
    "text": "productivity",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "widespread",
   "led to",
   "increasing",
   "productivity"
  ],
  "answer": 2,
  "correction": "increasing → increase",
  "explanation": "After the article \"a\" and the adjective \"significant\", a noun is needed, which is \"increase\", not the -ing form \"increasing\".",
  "detail": "Word form: noun vs. verb"
 },
 {
  "id": "P06-W21",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "Matthew Boulton, ",
    "underline": false
   },
   {
    "text": "a manufacturer",
    "underline": true,
    "label": "A"
   },
   {
    "text": " from Birmingham, provided the capital that allowed James Watt and ",
    "underline": false
   },
   {
    "text": "he",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to produce ",
    "underline": false
   },
   {
    "text": "improved",
    "underline": true,
    "label": "C"
   },
   {
    "text": " steam engines ",
    "underline": false
   },
   {
    "text": "on a",
    "underline": true,
    "label": "D"
   },
   {
    "text": " commercial scale.",
    "underline": false
   }
  ],
  "options": [
   "a manufacturer",
   "he",
   "improved",
   "on a"
  ],
  "answer": 1,
  "correction": "he → him",
  "explanation": "The pronoun after the verb \"allowed\" functions as an object, so the object form \"him\" must be used, not the subject form \"he\".",
  "detail": "Pronoun form (subject vs. object case)"
 },
 {
  "id": "P06-W22",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Unlike ",
    "underline": false
   },
   {
    "text": "earlier",
    "underline": true,
    "label": "A"
   },
   {
    "text": " calculating machines, the first stored-program computers could ",
    "underline": false
   },
   {
    "text": "be instructed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to perform ",
    "underline": false
   },
   {
    "text": "another",
    "underline": true,
    "label": "C"
   },
   {
    "text": " kinds of tasks ",
    "underline": false
   },
   {
    "text": "without",
    "underline": true,
    "label": "D"
   },
   {
    "text": " any rewiring of their circuits.",
    "underline": false
   }
  ],
  "options": [
   "earlier",
   "be instructed",
   "another",
   "without"
  ],
  "answer": 2,
  "correction": "another → other",
  "explanation": "\"another\" is followed only by a singular noun, but \"kinds\" is plural. So it must be \"other kinds\".",
  "detail": "Word choice: other vs. another"
 },
 {
  "id": "P06-W23",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "number",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of people ",
    "underline": false
   },
   {
    "text": "who own",
    "underline": true,
    "label": "B"
   },
   {
    "text": " smartphones in developing countries ",
    "underline": false
   },
   {
    "text": "has grown",
    "underline": true,
    "label": "C"
   },
   {
    "text": " rapidly, and the availability of mobile payment services in many rural areas ",
    "underline": false
   },
   {
    "text": "have",
    "underline": true,
    "label": "D"
   },
   {
    "text": " expanded access to banking.",
    "underline": false
   }
  ],
  "options": [
   "number",
   "who own",
   "has grown",
   "have"
  ],
  "answer": 3,
  "correction": "have → has",
  "explanation": "The subject of the second clause is \"the availability\" (singular); the phrase \"of mobile payment services in many rural areas\" is only a modifier. So \"have\" must become \"has\".",
  "detail": "Subject–verb agreement (intervening phrase)"
 },
 {
  "id": "P06-W24",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "Economy",
    "underline": true,
    "label": "A"
   },
   {
    "text": " historians generally agree that the Black Death, by sharply ",
    "underline": false
   },
   {
    "text": "reducing",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the labor supply in fourteenth-century Europe, ",
    "underline": false
   },
   {
    "text": "helped",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to raise the wages of ",
    "underline": false
   },
   {
    "text": "surviving",
    "underline": true,
    "label": "D"
   },
   {
    "text": " peasants and workers.",
    "underline": false
   }
  ],
  "options": [
   "Economy",
   "reducing",
   "helped",
   "surviving"
  ],
  "answer": 0,
  "correction": "Economy → Economic",
  "explanation": "A word that modifies the noun \"historians\" must be an adjective, which is \"Economic\", not the noun \"Economy\".",
  "detail": "Word form: noun vs. adjective"
 },
 {
  "id": "P06-W25",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Many small automobile manufacturers ",
    "underline": false
   },
   {
    "text": "went out",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of business in the 1920s because they ",
    "underline": false
   },
   {
    "text": "could not",
    "underline": true,
    "label": "B"
   },
   {
    "text": " afford ",
    "underline": false
   },
   {
    "text": "competing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " with the ",
    "underline": false
   },
   {
    "text": "low prices",
    "underline": true,
    "label": "D"
   },
   {
    "text": " offered by Ford and General Motors.",
    "underline": false
   }
  ],
  "options": [
   "went out",
   "could not",
   "competing",
   "low prices"
  ],
  "answer": 2,
  "correction": "competing → to compete",
  "explanation": "The verb \"afford\" is followed by an infinitive, so \"afford competing\" must become \"afford to compete\".",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P07-S01",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The Rosetta Stone, a granodiorite stele inscribed with the same decree in hieroglyphic, Demotic, and Greek scripts, _______ scholars with the key to deciphering Egyptian hieroglyphs.",
  "options": [
   "providing",
   "which provided",
   "having provided",
   "provided"
  ],
  "answer": 3,
  "explanation": "The sentence needs a main verb for the subject \"The Rosetta Stone\"; the phrase between the commas is only an appositive. So \"provided\" is correct, while \"which provided\" turns that part into an adjective clause, leaving the sentence still without a main verb.",
  "detail": "Missing main verb"
 },
 {
  "id": "P07-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ the Indus Valley script appears on thousands of seals and tablets, linguists have still not reached agreement on the language it represents.",
  "options": [
   "Although",
   "Despite",
   "In spite of",
   "Regardless"
  ],
  "answer": 0,
  "explanation": "The gap is followed by a complete clause (subject \"the Indus Valley script\" + verb \"appears\"), so the conjunction \"Although\" is needed. \"Despite\" and \"In spite of\" are prepositions, which can be followed only by a noun phrase, not a clause.",
  "detail": "Adverb clause connector vs preposition"
 },
 {
  "id": "P07-S03",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the radiocarbon method was developed in the mid-twentieth century _______ assign reliable absolute dates to many organic remains found at prehistoric sites.",
  "options": [
   "were archaeologists able to",
   "archaeologists were able to",
   "archaeologists able to",
   "were able archaeologists to"
  ],
  "answer": 0,
  "explanation": "When the negative expression \"Not until ...\" begins a sentence, the main clause must be inverted (auxiliary before subject), so \"were archaeologists able to\" is correct. \"archaeologists were able to\" is not inverted, and \"were able archaeologists to\" has scrambled word order.",
  "detail": "Inversion after Not until"
 },
 {
  "id": "P07-S04",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Many of the clay tablets _______ in the ancient library at Nineveh record omens, medical recipes, and literary works such as the Epic of Gilgamesh.",
  "options": [
   "were discovered",
   "which discovered",
   "discovered",
   "they were discovered"
  ],
  "answer": 2,
  "explanation": "This is a reduced adjective clause: \"discovered\" (= which were discovered) describes \"clay tablets\", and the main verb is \"record\". \"were discovered\" creates two main verbs, and \"which discovered\" has an active meaning (tablets that discovered something), so it is wrong.",
  "detail": "Reduced adjective clause (participial phrase)"
 },
 {
  "id": "P07-S05",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ the first Americans arrived by a coastal route or through an ice-free inland corridor remains one of the most debated questions in North American archaeology.",
  "options": [
   "If",
   "What",
   "Whether",
   "Because"
  ],
  "answer": 2,
  "explanation": "The subject of the sentence is a noun clause expressing a choice (\"... or ...\"), so it must begin with \"Whether\". \"If\" cannot begin a noun clause that functions as a subject, and \"What\" is wrong because the clause after it is already complete, with nothing missing.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P07-S06",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ the eruption of Mount Vesuvius in 79 CE not buried Pompeii under thick layers of ash, much of the evidence of daily Roman life preserved there would have been lost.",
  "options": [
   "If",
   "Had",
   "Has",
   "Were"
  ],
  "answer": 1,
  "explanation": "This is an inverted third conditional without \"if\": \"Had + subject + past participle\", which matches \"would have been lost\". \"If\" alone does not work because the clause becomes \"If the eruption ... not buried\" with no auxiliary \"had\", and \"Were\" and \"Has\" do not fit \"buried\" and \"would have been\".",
  "detail": "Conditional inversion without if (Had)"
 },
 {
  "id": "P07-S07",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The more closely linguists compare the core vocabularies of two related languages, _______ they can estimate the time since the languages diverged.",
  "options": [
   "more accurately",
   "the most accurately",
   "the more accurately",
   "and more accurate"
  ],
  "answer": 2,
  "explanation": "The double comparative requires the pattern \"The more ..., the more ...\", so the second part must be \"the more accurately\" (an adverb modifying \"estimate\"). \"more accurately\" without \"the\" breaks the pattern, and \"the most accurately\" uses the superlative form.",
  "detail": "Double comparative (the more ... the more)"
 },
 {
  "id": "P07-S08",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the late nineteenth century, thousands of oracle bones inscribed with early Chinese characters _______ at Anyang, the site of a late Shang dynasty capital.",
  "options": [
   "have unearthed",
   "have been unearthed",
   "were unearthing",
   "being unearthed"
  ],
  "answer": 1,
  "explanation": "The time marker \"Since ...\" requires the present perfect, and the oracle bones receive the action (they were dug up), so the passive \"have been unearthed\" is needed. \"have unearthed\" is active, meaning the bones did the digging, and \"being unearthed\" is not a main verb.",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P07-S09",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "_______, Franz Boas challenged the prevailing view that cultures could be ranked along a single scale of evolutionary progress.",
  "options": [
   "A German-born pioneer of American anthropology",
   "He was a German-born pioneer of American anthropology",
   "Being that a German-born pioneer of American anthropology",
   "That a German-born pioneer of American anthropology"
  ],
  "answer": 0,
  "explanation": "The part before the comma is an appositive (a noun phrase) describing \"Franz Boas\", so \"A German-born pioneer of American anthropology\" is correct. \"He was a German-born pioneer ...\" is a complete clause, so it creates a comma splice (two clauses joined only by a comma).",
  "detail": "Appositive"
 },
 {
  "id": "P07-S10",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The handwriting on many Linear B tablets is so consistent _______ scholars have been able to identify individual scribes who worked at the palace of Knossos.",
  "options": [
   "that",
   "so that",
   "which",
   "as"
  ],
  "answer": 0,
  "explanation": "The pattern \"so + adjective + that + clause\" expresses a result, so \"that\" is correct. \"so that\" repeats \"so\" and expresses purpose, while \"which\" and \"as\" do not form this result pattern.",
  "detail": "so ... that"
 },
 {
  "id": "P07-S11",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "Field linguists documenting an endangered language consider it essential that every recording _______ accompanied by detailed notes on the speaker, the setting, and the date.",
  "options": [
   "is being",
   "be",
   "will be",
   "to be"
  ],
  "answer": 1,
  "explanation": "After the expression \"essential that\", the subjunctive is used, which is the base form of the verb with no -s and no auxiliary, so \"be\" is correct. \"will be\" and \"is being\" are not subjunctive forms, and \"to be\" cannot be the main verb of the clause.",
  "detail": "Subjunctive after essential that"
 },
 {
  "id": "P07-S12",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Beneath the floors of many houses at Çatalhöyük, one of the largest Neolithic settlements in Anatolia, _______ who had once lived in those dwellings.",
  "options": [
   "the remains of people lying",
   "did lie the remains of people",
   "lying the remains of people",
   "lay the remains of people"
  ],
  "answer": 3,
  "explanation": "After an expression of place at the start of a sentence, an intransitive verb can come before the subject: \"lay the remains of people\". \"the remains of people lying\" has no main verb, and \"did lie\" is wrong because inversion after a place expression does not use do-support.",
  "detail": "Inversion after place expression"
 },
 {
  "id": "P07-S13",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "_______ in the early nineteenth century that the regular consonant shifts distinguishing the Germanic languages from other Indo-European branches were first systematically described.",
  "options": [
   "There was",
   "It was",
   "When it was",
   "Since it was"
  ],
  "answer": 1,
  "explanation": "This is a cleft sentence that emphasizes time: \"It was + adverbial + that + clause\". \"There was\" is not used in the cleft pattern, while \"When it was\" and \"Since it was\" turn the whole sentence into a dependent clause with no main clause (a fragment).",
  "detail": "Cleft sentence (it was ... that)"
 },
 {
  "id": "P07-S14",
  "part": "Part A: Structure",
  "topic": "Reduced Adverb Clauses",
  "question": "_______ from layers of undisturbed sediment, pollen grains can reveal how the vegetation surrounding an ancient settlement changed over several thousand years.",
  "options": [
   "Once extracting",
   "Once they extracted",
   "Once extract",
   "Once extracted"
  ],
  "answer": 3,
  "explanation": "A reduced adverb clause uses the past participle because the subject of the main clause, \"pollen grains\", is what gets extracted (passive meaning): \"Once extracted\" (= once they are extracted). \"Once extracting\" and \"Once they extracted\" have an active meaning, as if the pollen grains did the extracting, and \"Once extract\" is not a correct form after \"once\".",
  "detail": "Reduced adverb clause (once + past participle)"
 },
 {
  "id": "P07-S15",
  "part": "Part A: Structure",
  "topic": "Parallel Structure",
  "question": "Ethnographers conducting participant observation typically live within the community they study, learn the local language, and _______ in everyday activities over an extended period.",
  "options": [
   "participating",
   "to participate",
   "they participated",
   "take part"
  ],
  "answer": 3,
  "explanation": "Items in a series must be parallel: \"live ..., learn ..., and take part ...\" are all base-form verbs after the subject \"Ethnographers\". \"participating\" and \"to participate\" are not parallel, and \"they participated\" adds a subject and changes the tense.",
  "detail": "Parallel structure in a series"
 },
 {
  "id": "P07-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "earliest",
    "underline": true,
    "label": "A"
   },
   {
    "text": " evidence of ",
    "underline": false
   },
   {
    "text": "domesticated",
    "underline": true,
    "label": "B"
   },
   {
    "text": " wheat and barley in the Fertile Crescent, ",
    "underline": false
   },
   {
    "text": "recovered",
    "underline": true,
    "label": "C"
   },
   {
    "text": " from several sites in present-day Syria and Turkey, ",
    "underline": false
   },
   {
    "text": "date",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to more than ten thousand years ago.",
    "underline": false
   }
  ],
  "options": [
   "earliest",
   "domesticated",
   "recovered",
   "date"
  ],
  "answer": 3,
  "correction": "date → dates",
  "explanation": "The subject of the sentence is \"evidence\" (singular, uncountable); the phrase \"of domesticated wheat and barley ...\" only comes between the subject and the verb. The verb must be \"dates\", not \"date\".",
  "detail": "Subject-verb agreement across intervening phrase"
 },
 {
  "id": "P07-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Virtually every Bantu language spoken across central and southern Africa ",
    "underline": false
   },
   {
    "text": "groups",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "B"
   },
   {
    "text": " nouns into classes that are ",
    "underline": false
   },
   {
    "text": "marked",
    "underline": true,
    "label": "C"
   },
   {
    "text": " by distinctive prefixes, ",
    "underline": false
   },
   {
    "text": "a feature",
    "underline": true,
    "label": "D"
   },
   {
    "text": " inherited from a common ancestor.",
    "underline": false
   }
  ],
  "options": [
   "groups",
   "their",
   "marked",
   "a feature"
  ],
  "answer": 1,
  "correction": "their → its",
  "explanation": "The antecedent is \"every Bantu language\" (singular), so the possessive pronoun must be \"its\", not \"their\".",
  "detail": "Pronoun-antecedent agreement"
 },
 {
  "id": "P07-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Although the Maya script was long ",
    "underline": false
   },
   {
    "text": "assumed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to be purely ideographic, scholars now recognize that it ",
    "underline": false
   },
   {
    "text": "combines",
    "underline": true,
    "label": "B"
   },
   {
    "text": " logograms with syllabic signs that are read ",
    "underline": false
   },
   {
    "text": "phonetic",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", ",
    "underline": false
   },
   {
    "text": "allowing",
    "underline": true,
    "label": "D"
   },
   {
    "text": " scribes to spell words by sound.",
    "underline": false
   }
  ],
  "options": [
   "assumed",
   "combines",
   "phonetic",
   "allowing"
  ],
  "answer": 2,
  "correction": "phonetic → phonetically",
  "explanation": "A word that modifies the verb \"are read\" must be an adverb, so \"phonetic\" (an adjective) must be changed to \"phonetically\".",
  "detail": "Word form: adjective vs adverb"
 },
 {
  "id": "P07-W04",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Göbekli Tepe, ",
    "underline": false
   },
   {
    "text": "one of",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the oldest ",
    "underline": false
   },
   {
    "text": "monument",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "known",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to archaeologists, was built by people who, according to most researchers, ",
    "underline": false
   },
   {
    "text": "had not yet",
    "underline": true,
    "label": "D"
   },
   {
    "text": " adopted agriculture.",
    "underline": false
   }
  ],
  "options": [
   "one of",
   "monument",
   "known",
   "had not yet"
  ],
  "answer": 1,
  "correction": "monument → monuments",
  "explanation": "\"One of the + superlative\" must be followed by a plural noun, so \"monument\" should be \"monuments\".",
  "detail": "Singular/plural noun after one of the"
 },
 {
  "id": "P07-W05",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "amount",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of distinct languages spoken in Papua New Guinea, ",
    "underline": false
   },
   {
    "text": "estimated",
    "underline": true,
    "label": "B"
   },
   {
    "text": " at more than eight hundred, makes the country ",
    "underline": false
   },
   {
    "text": "one of",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the most linguistically ",
    "underline": false
   },
   {
    "text": "diverse",
    "underline": true,
    "label": "D"
   },
   {
    "text": " places on Earth.",
    "underline": false
   }
  ],
  "options": [
   "amount",
   "estimated",
   "one of",
   "diverse"
  ],
  "answer": 0,
  "correction": "amount → number",
  "explanation": "\"Languages\" is a countable (plural) noun, so \"number\" must be used, not \"amount\", which is only for uncountable nouns.",
  "detail": "Countable vs uncountable (amount/number)"
 },
 {
  "id": "P07-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Because organic materials such as wood and textiles ",
    "underline": false
   },
   {
    "text": "decay",
    "underline": true,
    "label": "A"
   },
   {
    "text": " quickly in most soils, archaeologists working in humid regions ",
    "underline": false
   },
   {
    "text": "must often",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "relied",
    "underline": true,
    "label": "C"
   },
   {
    "text": " on pottery and stone tools ",
    "underline": false
   },
   {
    "text": "to reconstruct",
    "underline": true,
    "label": "D"
   },
   {
    "text": " past ways of life.",
    "underline": false
   }
  ],
  "options": [
   "decay",
   "must often",
   "relied",
   "to reconstruct"
  ],
  "answer": 2,
  "correction": "relied → rely",
  "explanation": "After the modal \"must\" (even with \"often\" in between), the verb must be in the base form, so \"relied\" should be \"rely\".",
  "detail": "Verb form after modal"
 },
 {
  "id": "P07-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "The Dead Sea Scrolls, which ",
    "underline": false
   },
   {
    "text": "had been",
    "underline": true,
    "label": "A"
   },
   {
    "text": " stored in clay jars in caves near Qumran, ",
    "underline": false
   },
   {
    "text": "were found",
    "underline": true,
    "label": "B"
   },
   {
    "text": " by Bedouin shepherds ",
    "underline": false
   },
   {
    "text": "in the late",
    "underline": true,
    "label": "C"
   },
   {
    "text": " 1940s and have since ",
    "underline": false
   },
   {
    "text": "drew",
    "underline": true,
    "label": "D"
   },
   {
    "text": " intense scholarly interest.",
    "underline": false
   }
  ],
  "options": [
   "had been",
   "were found",
   "in the late",
   "drew"
  ],
  "answer": 3,
  "correction": "drew → drawn",
  "explanation": "The present perfect requires a past participle; the past participle of \"draw\" is \"drawn\", not \"drew\" (the simple past).",
  "detail": "Irregular past participle"
 },
 {
  "id": "P07-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Early European visitors to Easter Island were ",
    "underline": false
   },
   {
    "text": "puzzled",
    "underline": true,
    "label": "A"
   },
   {
    "text": " by the ",
    "underline": false
   },
   {
    "text": "massive",
    "underline": true,
    "label": "B"
   },
   {
    "text": " stone statues, and many researchers today still find the methods ",
    "underline": false
   },
   {
    "text": "used to transport",
    "underline": true,
    "label": "C"
   },
   {
    "text": " them ",
    "underline": false
   },
   {
    "text": "fascinated",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "puzzled",
   "massive",
   "used to transport",
   "fascinated"
  ],
  "answer": 3,
  "correction": "fascinated → fascinating",
  "explanation": "It is \"the methods\" that cause the fascination, so the -ing adjective \"fascinating\" is used; \"fascinated\" describes how a person feels.",
  "detail": "Participial adjective (-ing vs -ed)"
 },
 {
  "id": "P07-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Geneticists working with ancient bones must avoid ",
    "underline": false
   },
   {
    "text": "to contaminate",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the samples with modern DNA, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " can easily ",
    "underline": false
   },
   {
    "text": "overwhelm",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "faint",
    "underline": true,
    "label": "D"
   },
   {
    "text": " traces of genetic material that survive.",
    "underline": false
   }
  ],
  "options": [
   "to contaminate",
   "which",
   "overwhelm",
   "faint"
  ],
  "answer": 0,
  "correction": "to contaminate → contaminating",
  "explanation": "The verb \"avoid\" is always followed by a gerund, so \"to contaminate\" must be changed to \"contaminating\".",
  "detail": "Gerund vs infinitive"
 },
 {
  "id": "P07-W10",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "During the first season, the team ",
    "underline": false
   },
   {
    "text": "surveying",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the site, ",
    "underline": false
   },
   {
    "text": "recorded",
    "underline": true,
    "label": "B"
   },
   {
    "text": " each artifact's position, and ",
    "underline": false
   },
   {
    "text": "collected",
    "underline": true,
    "label": "C"
   },
   {
    "text": " soil samples ",
    "underline": false
   },
   {
    "text": "for",
    "underline": true,
    "label": "D"
   },
   {
    "text": " radiocarbon dating.",
    "underline": false
   }
  ],
  "options": [
   "surveying",
   "recorded",
   "collected",
   "for"
  ],
  "answer": 0,
  "correction": "surveying → surveyed",
  "explanation": "The three verbs in the series must be parallel in the past tense (\"recorded\", \"collected\"), so \"surveying\" must become \"surveyed\"; otherwise the sentence also lacks its first main verb.",
  "detail": "Parallel structure"
 },
 {
  "id": "P07-W11",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Because it ",
    "underline": false
   },
   {
    "text": "required",
    "underline": true,
    "label": "A"
   },
   {
    "text": " only about two dozen signs, the Phoenician alphabet was ",
    "underline": false
   },
   {
    "text": "far",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "more simpler",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to learn than the cuneiform and hieroglyphic systems ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "D"
   },
   {
    "text": " preceded it.",
    "underline": false
   }
  ],
  "options": [
   "required",
   "far",
   "more simpler",
   "that"
  ],
  "answer": 2,
  "correction": "more simpler → simpler",
  "explanation": "The comparative form of \"simple\" is \"simpler\"; adding \"more\" before an -er form is an incorrect double comparative.",
  "detail": "Comparative form"
 },
 {
  "id": "P07-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "The Basque language, spoken in ",
    "underline": false
   },
   {
    "text": "a region",
    "underline": true,
    "label": "A"
   },
   {
    "text": " straddling the border between Spain and France, is ",
    "underline": false
   },
   {
    "text": "widely",
    "underline": true,
    "label": "B"
   },
   {
    "text": " regarded as ",
    "underline": false
   },
   {
    "text": "an unique",
    "underline": true,
    "label": "C"
   },
   {
    "text": " case because no ",
    "underline": false
   },
   {
    "text": "relationship",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to any other living language has been demonstrated.",
    "underline": false
   }
  ],
  "options": [
   "a region",
   "widely",
   "an unique",
   "relationship"
  ],
  "answer": 2,
  "correction": "an unique → a unique",
  "explanation": "The choice of article depends on sound: \"unique\" begins with the consonant sound /j/ (\"you\"), so the article is \"a\", not \"an\".",
  "detail": "Article misuse"
 },
 {
  "id": "P07-W13",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Contemporary anthropologists ",
    "underline": false
   },
   {
    "text": "increasingly",
    "underline": true,
    "label": "A"
   },
   {
    "text": " insist ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the importance of ",
    "underline": false
   },
   {
    "text": "collaborating",
    "underline": true,
    "label": "C"
   },
   {
    "text": " with the communities they study, ",
    "underline": false
   },
   {
    "text": "rather than",
    "underline": true,
    "label": "D"
   },
   {
    "text": " treating those communities merely as sources of data.",
    "underline": false
   }
  ],
  "options": [
   "increasingly",
   "in",
   "collaborating",
   "rather than"
  ],
  "answer": 1,
  "correction": "in → on",
  "explanation": "The fixed expression is \"insist on\", so the preposition \"in\" is wrong and must be changed to \"on\".",
  "detail": "Preposition in fixed expression"
 },
 {
  "id": "P07-W14",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Alike",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the Romance languages, which ",
    "underline": false
   },
   {
    "text": "developed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " from spoken Latin, the Indo-Aryan languages of northern India ",
    "underline": false
   },
   {
    "text": "trace",
    "underline": true,
    "label": "C"
   },
   {
    "text": " their origins to ",
    "underline": false
   },
   {
    "text": "a common",
    "underline": true,
    "label": "D"
   },
   {
    "text": " ancestral tongue.",
    "underline": false
   }
  ],
  "options": [
   "Alike",
   "developed",
   "trace",
   "a common"
  ],
  "answer": 0,
  "correction": "Alike → Like",
  "explanation": "To make a comparison before a noun phrase at the start of a sentence, the preposition \"Like\" is used; \"alike\" is an adjective/adverb that usually comes after a verb (for example, \"they are alike\").",
  "detail": "Word choice: like vs alike"
 },
 {
  "id": "P07-W15",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "Several European museums ",
    "underline": false
   },
   {
    "text": "have recently",
    "underline": true,
    "label": "A"
   },
   {
    "text": " agreed to ",
    "underline": false
   },
   {
    "text": "return back",
    "underline": true,
    "label": "B"
   },
   {
    "text": " objects ",
    "underline": false
   },
   {
    "text": "that were",
    "underline": true,
    "label": "C"
   },
   {
    "text": " taken from the Kingdom of Benin ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "D"
   },
   {
    "text": " 1897.",
    "underline": false
   }
  ],
  "options": [
   "have recently",
   "return back",
   "that were",
   "in"
  ],
  "answer": 1,
  "correction": "return back → return",
  "explanation": "\"Return\" already means to give or bring back, so \"back\" is redundant; \"return\" alone is enough.",
  "detail": "Redundancy"
 },
 {
  "id": "P07-W16",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Despite more than a century of ",
    "underline": false
   },
   {
    "text": "effort",
    "underline": true,
    "label": "A"
   },
   {
    "text": ", linguists and codebreakers have ",
    "underline": false
   },
   {
    "text": "not hardly",
    "underline": true,
    "label": "B"
   },
   {
    "text": " made ",
    "underline": false
   },
   {
    "text": "any",
    "underline": true,
    "label": "C"
   },
   {
    "text": " convincing progress toward ",
    "underline": false
   },
   {
    "text": "deciphering",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the Voynich manuscript.",
    "underline": false
   }
  ],
  "options": [
   "effort",
   "not hardly",
   "any",
   "deciphering"
  ],
  "answer": 1,
  "correction": "not hardly → hardly",
  "explanation": "\"Hardly\" already has a negative meaning, so \"not hardly\" is a double negative; \"hardly\" alone is enough.",
  "detail": "Double negative"
 },
 {
  "id": "P07-W17",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "The cave paintings at Lascaux, which ",
    "underline": false
   },
   {
    "text": "depict",
    "underline": true,
    "label": "A"
   },
   {
    "text": " horses, bulls, and deer, ",
    "underline": false
   },
   {
    "text": "were created",
    "underline": true,
    "label": "B"
   },
   {
    "text": " roughly seventeen thousand years ago and ",
    "underline": false
   },
   {
    "text": "have been discovered",
    "underline": true,
    "label": "C"
   },
   {
    "text": " by a group of teenagers ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "D"
   },
   {
    "text": " 1940.",
    "underline": false
   }
  ],
  "options": [
   "depict",
   "were created",
   "have been discovered",
   "in"
  ],
  "answer": 2,
  "correction": "have been discovered → were discovered",
  "explanation": "The specific past time marker \"in 1940\" requires the simple past, so the present perfect \"have been discovered\" must become \"were discovered\".",
  "detail": "Tense with time marker"
 },
 {
  "id": "P07-W18",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "systematic",
    "underline": true,
    "label": "A"
   },
   {
    "text": " study of how languages change over time, ",
    "underline": false
   },
   {
    "text": "known as",
    "underline": true,
    "label": "B"
   },
   {
    "text": " historical linguistics, relies heavily on the ",
    "underline": false
   },
   {
    "text": "careful",
    "underline": true,
    "label": "C"
   },
   {
    "text": " side-by-side ",
    "underline": false
   },
   {
    "text": "compare",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of related words across languages.",
    "underline": false
   }
  ],
  "options": [
   "systematic",
   "known as",
   "careful",
   "compare"
  ],
  "answer": 3,
  "correction": "compare → comparison",
  "explanation": "After the article \"the\" and the adjective \"careful\", a noun is needed, so the verb \"compare\" must be changed to \"comparison\".",
  "detail": "Word form: noun vs verb"
 },
 {
  "id": "P07-W19",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "The Hadza of Tanzania, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " still obtain much of their food by foraging, ",
    "underline": false
   },
   {
    "text": "have been",
    "underline": true,
    "label": "B"
   },
   {
    "text": " studied ",
    "underline": false
   },
   {
    "text": "extensively",
    "underline": true,
    "label": "C"
   },
   {
    "text": " by researchers ",
    "underline": false
   },
   {
    "text": "interested in",
    "underline": true,
    "label": "D"
   },
   {
    "text": " human diet and sleep patterns.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "have been",
   "extensively",
   "interested in"
  ],
  "answer": 0,
  "correction": "which → who",
  "explanation": "\"The Hadza\" refers to a group of people, so the relative pronoun must be \"who\", not \"which\", which is used for things or animals.",
  "detail": "Relative pronoun (who vs which)"
 },
 {
  "id": "P07-W20",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "Inca administrators recorded census data on knotted cords called khipu, ",
    "underline": false
   },
   {
    "text": "and",
    "underline": true,
    "label": "A"
   },
   {
    "text": " specialists known as khipukamayuq ",
    "underline": false
   },
   {
    "text": "were responsible",
    "underline": true,
    "label": "B"
   },
   {
    "text": " for ",
    "underline": false
   },
   {
    "text": "knotting",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the cords and interpreting ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "D"
   },
   {
    "text": " for imperial officials.",
    "underline": false
   }
  ],
  "options": [
   "and",
   "were responsible",
   "knotting",
   "their"
  ],
  "answer": 3,
  "correction": "their → them",
  "explanation": "After the verb \"interpreting\", an object pronoun is needed, not a possessive; \"their\" must be changed to \"them\" (referring to \"the cords\").",
  "detail": "Pronoun form (possessive vs object)"
 },
 {
  "id": "P07-W21",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "How the builders of Stonehenge ",
    "underline": false
   },
   {
    "text": "managed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to ",
    "underline": false
   },
   {
    "text": "transport",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the bluestones from Wales and ",
    "underline": false
   },
   {
    "text": "rise",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the massive sarsens into position ",
    "underline": false
   },
   {
    "text": "remains",
    "underline": true,
    "label": "D"
   },
   {
    "text": " a subject of debate.",
    "underline": false
   }
  ],
  "options": [
   "managed",
   "transport",
   "rise",
   "remains"
  ],
  "answer": 2,
  "correction": "rise → raise",
  "explanation": "The verb that takes an object (\"the massive sarsens\") is \"raise\" (transitive); \"rise\" is intransitive, so it cannot be followed by an object.",
  "detail": "Word choice: rise vs raise"
 },
 {
  "id": "P07-W22",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Linguists use several ",
    "underline": false
   },
   {
    "text": "different",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "criterion",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to decide whether two speech varieties ",
    "underline": false
   },
   {
    "text": "should be",
    "underline": true,
    "label": "C"
   },
   {
    "text": " treated as separate languages or as dialects ",
    "underline": false
   },
   {
    "text": "of a",
    "underline": true,
    "label": "D"
   },
   {
    "text": " single language.",
    "underline": false
   }
  ],
  "options": [
   "different",
   "criterion",
   "should be",
   "of a"
  ],
  "answer": 1,
  "correction": "criterion → criteria",
  "explanation": "\"Several\" requires a plural form; the plural of \"criterion\" is \"criteria\".",
  "detail": "Irregular plural noun (criteria)"
 },
 {
  "id": "P07-W23",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The analysis of isotopes in human teeth ",
    "underline": false
   },
   {
    "text": "allow",
    "underline": true,
    "label": "A"
   },
   {
    "text": " researchers to determine where a person ",
    "underline": false
   },
   {
    "text": "grew up",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", ",
    "underline": false
   },
   {
    "text": "since",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the chemistry of local water and food ",
    "underline": false
   },
   {
    "text": "is recorded",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in tooth enamel.",
    "underline": false
   }
  ],
  "options": [
   "allow",
   "grew up",
   "since",
   "is recorded"
  ],
  "answer": 0,
  "correction": "allow → allows",
  "explanation": "The subject is \"The analysis\" (singular); the phrase \"of isotopes in human teeth\" only comes between the subject and the verb, so the verb must be \"allows\".",
  "detail": "Subject-verb agreement across intervening phrase"
 },
 {
  "id": "P07-W24",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Because the dry climate of the Atacama Desert ",
    "underline": false
   },
   {
    "text": "has preserved",
    "underline": true,
    "label": "A"
   },
   {
    "text": " mummified remains ",
    "underline": false
   },
   {
    "text": "so well",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", researchers there face ",
    "underline": false
   },
   {
    "text": "less",
    "underline": true,
    "label": "C"
   },
   {
    "text": " problems with decay than ",
    "underline": false
   },
   {
    "text": "colleagues",
    "underline": true,
    "label": "D"
   },
   {
    "text": " working in tropical regions.",
    "underline": false
   }
  ],
  "options": [
   "has preserved",
   "so well",
   "less",
   "colleagues"
  ],
  "answer": 2,
  "correction": "less → fewer",
  "explanation": "\"Problems\" is a plural countable noun, so \"fewer\" must be used; \"less\" is for uncountable nouns.",
  "detail": "Countable vs uncountable (less/fewer)"
 },
 {
  "id": "P07-W25",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Archaeologists working at Pompeii ",
    "underline": false
   },
   {
    "text": "have uncovered",
    "underline": true,
    "label": "A"
   },
   {
    "text": " graffiti, election notices, and ",
    "underline": false
   },
   {
    "text": "advertisements",
    "underline": true,
    "label": "B"
   },
   {
    "text": " painted on walls, offering ",
    "underline": false
   },
   {
    "text": "a vivid",
    "underline": true,
    "label": "C"
   },
   {
    "text": " glimpse into the concerns of ",
    "underline": false
   },
   {
    "text": "many ordinary resident",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "have uncovered",
   "advertisements",
   "a vivid",
   "many ordinary resident"
  ],
  "answer": 3,
  "correction": "many ordinary resident → many ordinary residents",
  "explanation": "The quantifier \"many\" must be followed by a plural noun, so \"resident\" must become \"residents\".",
  "detail": "Singular/plural noun after quantifier (many)"
 },
 {
  "id": "P08-S01",
  "part": "Part A: Structure",
  "topic": "Missing Subject / Subject + Verb",
  "question": "In the early nineteenth century, _______ demonstrated that an electric current flowing through a wire produces a magnetic field around it, a discovery that linked electricity and magnetism.",
  "options": [
   "when Hans Christian Oersted",
   "it was Hans Christian Oersted",
   "Hans Christian Oersted",
   "Hans Christian Oersted, who"
  ],
  "answer": 2,
  "explanation": "The sentence is missing a subject for the verb \"demonstrated\", so \"Hans Christian Oersted\" is correct. \"Hans Christian Oersted, who\" turns the subject into a relative clause, leaving the sentence without a main verb, while \"it was Hans Christian Oersted\" would need \"who/that\" before \"demonstrated\".",
  "detail": "missing subject"
 },
 {
  "id": "P08-S02",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "Penicillin, one of the earliest antibiotics used in medicine, _______ by Alexander Fleming in 1928 after he noticed that a mold had killed the bacteria growing around it in a culture dish.",
  "options": [
   "discovering",
   "which was discovered",
   "having been discovered",
   "was discovered"
  ],
  "answer": 3,
  "explanation": "The sentence has no main verb yet; the subject \"Penicillin\" needs the complete passive verb \"was discovered\". \"which was discovered\" only forms a relative clause, so the sentence still has no predicate, and \"having been discovered\" is not a main verb.",
  "detail": "missing main verb"
 },
 {
  "id": "P08-S03",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ mercury is a metal, it remains a liquid at ordinary room temperature, a property that once made it useful in thermometers and barometers.",
  "options": [
   "Although",
   "Despite",
   "In spite of",
   "Even"
  ],
  "answer": 0,
  "explanation": "The gap is followed by a complete clause (subject + verb: \"mercury is a metal\"), so the conjunction \"Although\" is needed. \"Despite\" and \"In spite of\" are prepositions that must be followed by a noun phrase, not a clause, and \"Even\" is not a conjunction.",
  "detail": "adverb clause connector vs preposition"
 },
 {
  "id": "P08-S04",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Radioactive tracers _______ in nuclear medicine allow physicians to observe how organs such as the thyroid and the heart are functioning without performing invasive surgery.",
  "options": [
   "used",
   "are used",
   "that used",
   "they are used"
  ],
  "answer": 0,
  "explanation": "This is a reduced adjective clause (participial phrase): \"used in nuclear medicine\" = \"which are used in nuclear medicine\". \"are used\" creates two main verbs in one clause, and \"that used\" has an active meaning, although the tracers are the ones being used (passive).",
  "detail": "reduced adjective clause"
 },
 {
  "id": "P08-S05",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Marie Curie, _______ research on radioactivity earned her Nobel Prizes in both physics and chemistry, was the first person to receive the award in two different sciences.",
  "options": [
   "who",
   "whose",
   "her",
   "that her"
  ],
  "answer": 1,
  "explanation": "An adjective clause that shows possession (the research belongs to Marie Curie) requires \"whose\". \"who\" is wrong because it cannot be followed directly by a noun to show possession, and \"her\" does not connect the clause to the sentence.",
  "detail": "adjective clause with relative pronoun"
 },
 {
  "id": "P08-S06",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "_______, insulin regulates the concentration of glucose in the blood by enabling the body's cells to absorb sugar from the bloodstream.",
  "options": [
   "It is a hormone produced in the pancreas",
   "A hormone is produced in the pancreas",
   "A hormone produced in the pancreas",
   "Which is a hormone produced in the pancreas"
  ],
  "answer": 2,
  "explanation": "An appositive (a noun phrase describing \"insulin\") is needed: \"A hormone produced in the pancreas\". \"It is a hormone ...\" and \"A hormone is produced ...\" are complete clauses, so they create a comma splice, while \"Which is ...\" cannot stand at the beginning of the sentence before its antecedent.",
  "detail": "appositive"
 },
 {
  "id": "P08-S07",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ certain elements emit light of characteristic colors when heated allowed nineteenth-century chemists to identify substances by examining their spectra.",
  "options": [
   "That",
   "What",
   "It is that",
   "Because"
  ],
  "answer": 0,
  "explanation": "The subject of the sentence is the noun clause \"That certain elements emit light ... when heated\", followed by the main verb \"allowed\". \"Because\" creates an adverb clause, leaving \"allowed\" without a subject, and \"What\" is wrong because the clause is already complete (it already has the object \"light\").",
  "detail": "noun clause as subject"
 },
 {
  "id": "P08-S08",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the germ theory of disease gained wide acceptance in the late nineteenth century _______ the importance of sterilizing surgical instruments.",
  "options": [
   "doctors fully understood",
   "fully understood doctors",
   "did doctors fully understand",
   "doctors did fully understand"
  ],
  "answer": 2,
  "explanation": "When the negative expression \"Not until ...\" begins a sentence, the main clause must be inverted with an auxiliary: \"did doctors fully understand\". \"doctors fully understood\" and \"doctors did fully understand\" do not invert the subject and the auxiliary.",
  "detail": "inversion after negative expression"
 },
 {
  "id": "P08-S09",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ not noticed a faint glow on a fluorescent screen across his laboratory in 1895, the discovery of X-rays might have been delayed for many years.",
  "options": [
   "Had Wilhelm Roentgen",
   "If Wilhelm Roentgen",
   "Wilhelm Roentgen had",
   "Has Wilhelm Roentgen"
  ],
  "answer": 0,
  "explanation": "This is a third conditional without \"if\" that uses the inversion \"Had + subject + past participle\": \"Had Wilhelm Roentgen not noticed\". \"If Wilhelm Roentgen\" is wrong because without \"had\" the verb becomes \"not noticed\", which is ungrammatical, and \"Has\" does not match \"might have been\".",
  "detail": "conditional inversion without if"
 },
 {
  "id": "P08-S10",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The higher the temperature of a gas in a sealed container, _______ the molecules strike the walls, and therefore the greater the pressure becomes.",
  "options": [
   "more frequently",
   "the frequently more",
   "the more frequently",
   "more frequently than"
  ],
  "answer": 2,
  "explanation": "The double comparative \"the + comparative ..., the + comparative ...\" requires \"the more frequently\" to parallel \"The higher\". \"more frequently\" without \"the\" breaks the pattern, and \"the frequently more\" has the wrong word order.",
  "detail": "the more ... the more comparative"
 },
 {
  "id": "P08-S11",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the middle of the twentieth century, many infectious diseases that once killed millions _______ through vaccination programs and improved sanitation.",
  "options": [
   "have controlled",
   "have been controlled",
   "were controlling",
   "had been controlling"
  ],
  "answer": 1,
  "explanation": "The time marker \"Since ...\" requires the present perfect, and the diseases were controlled (passive), so the answer is \"have been controlled\". \"have controlled\" is active, meaning the diseases controlled something, and it also has no object.",
  "detail": "passive voice with present perfect"
 },
 {
  "id": "P08-S12",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The core of a neutron star is _______ that a single teaspoon of its material would weigh roughly a billion tons on the surface of the Earth.",
  "options": [
   "such dense",
   "so dense matter",
   "very dense",
   "so dense"
  ],
  "answer": 3,
  "explanation": "The pattern \"so + adjective + that\" expresses a result: \"so dense that\". \"such dense\" is wrong because \"such\" must be followed by a noun phrase, \"so dense matter\" is wrong because \"so + adjective + noun\" is ungrammatical, and \"very\" cannot be paired with \"that\" to express a result.",
  "detail": "so ... that"
 },
 {
  "id": "P08-S13",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "It is essential that a patient _______ the full course of antibiotics prescribed, even after the symptoms disappear, to reduce the risk of bacterial resistance.",
  "options": [
   "completes",
   "complete",
   "will complete",
   "completing"
  ],
  "answer": 1,
  "explanation": "After \"It is essential that\", standard American English uses the subjunctive, which is the base form of the verb: \"complete\". \"completes\" uses the ordinary indicative (-s) form, so it is wrong in this structure, and \"will complete\" is not used either.",
  "detail": "subjunctive after essential that"
 },
 {
  "id": "P08-S14",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "It was the Russian chemist Dmitri Mendeleev _______ arranged the known elements by atomic weight and left gaps for elements that had not yet been discovered.",
  "options": [
   "who he",
   "he who",
   "whom",
   "who"
  ],
  "answer": 3,
  "explanation": "The cleft sentence \"It was + person + who/that + verb\" emphasizes the doer, so \"who\" is needed as the subject of the relative clause. \"who he\" creates a double subject, \"whom\" is an object form when a subject is needed for \"arranged\", and \"he who\" breaks the cleft pattern.",
  "detail": "cleft sentence it was ... who"
 },
 {
  "id": "P08-S15",
  "part": "Part A: Structure",
  "topic": "Paired Conjunctions",
  "question": "Aspirin not only relieves pain and reduces fever _______ the risk of dangerous blood clots in certain patients who have a history of heart disease.",
  "options": [
   "and also lowers",
   "but also lowers",
   "but lowering also",
   "as well lowers"
  ],
  "answer": 1,
  "explanation": "The paired conjunction \"not only ... but also\" must be complete and parallel: \"not only relieves ... but also lowers\". \"and also lowers\" is wrong because the partner of \"not only\" is \"but also\", not \"and also\", and \"but lowering also\" is not parallel in verb form.",
  "detail": "not only ... but also"
 },
 {
  "id": "P08-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The half-life of radioactive isotopes such as carbon-14 ",
    "underline": false
   },
   {
    "text": "are",
    "underline": true,
    "label": "A"
   },
   {
    "text": " measured with great precision, which ",
    "underline": false
   },
   {
    "text": "allows",
    "underline": true,
    "label": "B"
   },
   {
    "text": " archaeologists ",
    "underline": false
   },
   {
    "text": "to estimate",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the age of ",
    "underline": false
   },
   {
    "text": "ancient organic",
    "underline": true,
    "label": "D"
   },
   {
    "text": " remains.",
    "underline": false
   }
  ],
  "options": [
   "are",
   "allows",
   "to estimate",
   "ancient organic"
  ],
  "answer": 0,
  "correction": "are → is",
  "explanation": "Subject-verb agreement: the subject is \"The half-life\" (singular), not \"isotopes\", which is inside a prepositional phrase. So \"are\" must be changed to \"is\".",
  "detail": "subject-verb agreement"
 },
 {
  "id": "P08-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "When a metal such as sodium is placed in water, it ",
    "underline": false
   },
   {
    "text": "reacts",
    "underline": true,
    "label": "A"
   },
   {
    "text": " vigorously and releases hydrogen gas, and ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "B"
   },
   {
    "text": " reaction can be ",
    "underline": false
   },
   {
    "text": "violent enough",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to ",
    "underline": false
   },
   {
    "text": "ignite",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the gas.",
    "underline": false
   }
  ],
  "options": [
   "reacts",
   "their",
   "violent enough",
   "ignite"
  ],
  "answer": 1,
  "correction": "their → its",
  "explanation": "Pronoun-antecedent agreement: \"their\" refers to \"a metal such as sodium\", which is singular, so it must be \"its\".",
  "detail": "pronoun-antecedent agreement"
 },
 {
  "id": "P08-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Lasers produce light that is ",
    "underline": false
   },
   {
    "text": "highly",
    "underline": true,
    "label": "A"
   },
   {
    "text": " concentrated and travels in an ",
    "underline": false
   },
   {
    "text": "extreme",
    "underline": true,
    "label": "B"
   },
   {
    "text": " narrow beam, ",
    "underline": false
   },
   {
    "text": "making",
    "underline": true,
    "label": "C"
   },
   {
    "text": " them useful in ",
    "underline": false
   },
   {
    "text": "delicate",
    "underline": true,
    "label": "D"
   },
   {
    "text": " eye surgery.",
    "underline": false
   }
  ],
  "options": [
   "highly",
   "extreme",
   "making",
   "delicate"
  ],
  "answer": 1,
  "correction": "extreme → extremely",
  "explanation": "Adjective vs. adverb: a word that modifies the adjective \"narrow\" must be an adverb, so \"extreme\" must be changed to \"extremely\".",
  "detail": "adjective vs adverb"
 },
 {
  "id": "P08-W04",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "One of the most important ",
    "underline": false
   },
   {
    "text": "discovery",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in modern medicine ",
    "underline": false
   },
   {
    "text": "was",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the realization that many diseases ",
    "underline": false
   },
   {
    "text": "are caused",
    "underline": true,
    "label": "C"
   },
   {
    "text": " by microorganisms ",
    "underline": false
   },
   {
    "text": "rather than",
    "underline": true,
    "label": "D"
   },
   {
    "text": " by bad air.",
    "underline": false
   }
  ],
  "options": [
   "discovery",
   "was",
   "are caused",
   "rather than"
  ],
  "answer": 0,
  "correction": "discovery → discoveries",
  "explanation": "After \"one of the + superlative\", the noun must be plural, so \"discovery\" must be changed to \"discoveries\". The verb \"was\" is already correct because the subject is \"One\".",
  "detail": "singular/plural after one of the"
 },
 {
  "id": "P08-W05",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "amount",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of electrons in the outer shell of an atom largely ",
    "underline": false
   },
   {
    "text": "determines",
    "underline": true,
    "label": "B"
   },
   {
    "text": " how ",
    "underline": false
   },
   {
    "text": "readily",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the element forms bonds with ",
    "underline": false
   },
   {
    "text": "other",
    "underline": true,
    "label": "D"
   },
   {
    "text": " atoms.",
    "underline": false
   }
  ],
  "options": [
   "amount",
   "determines",
   "readily",
   "other"
  ],
  "answer": 0,
  "correction": "amount → number",
  "explanation": "Countable vs. uncountable nouns: \"electrons\" can be counted, so \"number\" must be used, not \"amount\", which is for uncountable nouns.",
  "detail": "countable vs uncountable"
 },
 {
  "id": "P08-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Patients ",
    "underline": false
   },
   {
    "text": "who suffer",
    "underline": true,
    "label": "A"
   },
   {
    "text": " from severe allergies to insect stings are often advised ",
    "underline": false
   },
   {
    "text": "to carry",
    "underline": true,
    "label": "B"
   },
   {
    "text": " an injection of epinephrine, which ",
    "underline": false
   },
   {
    "text": "in many cases",
    "underline": true,
    "label": "C"
   },
   {
    "text": " can ",
    "underline": false
   },
   {
    "text": "counteracting",
    "underline": true,
    "label": "D"
   },
   {
    "text": " a life-threatening reaction within minutes.",
    "underline": false
   }
  ],
  "options": [
   "who suffer",
   "to carry",
   "in many cases",
   "counteracting"
  ],
  "answer": 3,
  "correction": "counteracting → counteract",
  "explanation": "After the modal \"can\", the base form of the verb must be used, so \"counteracting\" must be changed to \"counteract\".",
  "detail": "verb form after modal"
 },
 {
  "id": "P08-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "By the time",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the two reagents had been fully stirred, the temperature of the solution ",
    "underline": false
   },
   {
    "text": "in the flask",
    "underline": true,
    "label": "B"
   },
   {
    "text": " had ",
    "underline": false
   },
   {
    "text": "rose",
    "underline": true,
    "label": "C"
   },
   {
    "text": " by more than twenty degrees, ",
    "underline": false
   },
   {
    "text": "indicating",
    "underline": true,
    "label": "D"
   },
   {
    "text": " that the reaction released heat.",
    "underline": false
   }
  ],
  "options": [
   "By the time",
   "in the flask",
   "rose",
   "indicating"
  ],
  "answer": 2,
  "correction": "rose → risen",
  "explanation": "After \"had\" (past perfect), a past participle is needed. The past participle of the irregular verb \"rise\" is \"risen\", not \"rose\" (the simple past).",
  "detail": "irregular past participle"
 },
 {
  "id": "P08-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "The results of the experiment were so ",
    "underline": false
   },
   {
    "text": "unexpected",
    "underline": true,
    "label": "A"
   },
   {
    "text": " that the physicists ",
    "underline": false
   },
   {
    "text": "who conducted",
    "underline": true,
    "label": "B"
   },
   {
    "text": " it were ",
    "underline": false
   },
   {
    "text": "confusing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " by data that ",
    "underline": false
   },
   {
    "text": "appeared",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to contradict established theory.",
    "underline": false
   }
  ],
  "options": [
   "unexpected",
   "who conducted",
   "confusing",
   "appeared"
  ],
  "answer": 2,
  "correction": "confusing → confused",
  "explanation": "-ing vs. -ed participial adjectives: the physicists feel the confusion (they are made confused by the data), so it must be \"confused\"; \"confusing\" means causing confusion in others.",
  "detail": "-ing vs -ed participial adjective"
 },
 {
  "id": "P08-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Doctors recommend ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "A"
   },
   {
    "text": " people avoid ",
    "underline": false
   },
   {
    "text": "to eat",
    "underline": true,
    "label": "B"
   },
   {
    "text": " large amounts of processed food, since diets ",
    "underline": false
   },
   {
    "text": "high in",
    "underline": true,
    "label": "C"
   },
   {
    "text": " sodium ",
    "underline": false
   },
   {
    "text": "are linked",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to elevated blood pressure.",
    "underline": false
   }
  ],
  "options": [
   "that",
   "to eat",
   "high in",
   "are linked"
  ],
  "answer": 1,
  "correction": "to eat → eating",
  "explanation": "The verb \"avoid\" must be followed by a gerund, not an infinitive, so \"to eat\" must be changed to \"eating\".",
  "detail": "gerund vs infinitive"
 },
 {
  "id": "P08-W10",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "Modern imaging techniques allow physicians to ",
    "underline": false
   },
   {
    "text": "detect",
    "underline": true,
    "label": "A"
   },
   {
    "text": " tumors, ",
    "underline": false
   },
   {
    "text": "monitor",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the progress of a disease, and ",
    "underline": false
   },
   {
    "text": "the evaluation of",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the effectiveness of ",
    "underline": false
   },
   {
    "text": "a treatment",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "detect",
   "monitor",
   "the evaluation of",
   "a treatment"
  ],
  "answer": 2,
  "correction": "the evaluation of → evaluate",
  "explanation": "Parallel structure: the items in the list after \"to\" are base-form verbs (\"detect\", \"monitor\"), so the noun phrase \"the evaluation of\" must be changed to the verb \"evaluate\".",
  "detail": "parallel structure"
 },
 {
  "id": "P08-W11",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Of all the elements in the periodic table, fluorine ",
    "underline": false
   },
   {
    "text": "is",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the one ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "B"
   },
   {
    "text": " has the ",
    "underline": false
   },
   {
    "text": "most strongest",
    "underline": true,
    "label": "C"
   },
   {
    "text": " tendency to ",
    "underline": false
   },
   {
    "text": "attract",
    "underline": true,
    "label": "D"
   },
   {
    "text": " electrons in a chemical bond.",
    "underline": false
   }
  ],
  "options": [
   "is",
   "that",
   "most strongest",
   "attract"
  ],
  "answer": 2,
  "correction": "most strongest → strongest",
  "explanation": "Double superlative: \"strongest\" is already a superlative, so \"most\" is redundant. The correct form is \"the strongest\".",
  "detail": "superlative form"
 },
 {
  "id": "P08-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "Before the microscope was invented, scientists ",
    "underline": false
   },
   {
    "text": "had",
    "underline": true,
    "label": "A"
   },
   {
    "text": " no means ",
    "underline": false
   },
   {
    "text": "of observing",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the tiny organisms ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "C"
   },
   {
    "text": " cause cholera, ",
    "underline": false
   },
   {
    "text": "a",
    "underline": true,
    "label": "D"
   },
   {
    "text": " infectious disease that spreads through contaminated water.",
    "underline": false
   }
  ],
  "options": [
   "had",
   "of observing",
   "that",
   "a"
  ],
  "answer": 3,
  "correction": "a → an",
  "explanation": "Article use: \"infectious\" begins with a vowel sound, so the correct article is \"an\", not \"a\".",
  "detail": "article misuse"
 },
 {
  "id": "P08-W13",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Vitamin C is ",
    "underline": false
   },
   {
    "text": "essential for",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the formation of collagen, and a diet that is deficient ",
    "underline": false
   },
   {
    "text": "of",
    "underline": true,
    "label": "B"
   },
   {
    "text": " this vitamin can ",
    "underline": false
   },
   {
    "text": "eventually",
    "underline": true,
    "label": "C"
   },
   {
    "text": " lead ",
    "underline": false
   },
   {
    "text": "to",
    "underline": true,
    "label": "D"
   },
   {
    "text": " scurvy.",
    "underline": false
   }
  ],
  "options": [
   "essential for",
   "of",
   "eventually",
   "to"
  ],
  "answer": 1,
  "correction": "of → in",
  "explanation": "Preposition in a fixed expression: the correct form is \"deficient in\", not \"deficient of\".",
  "detail": "preposition in fixed expression"
 },
 {
  "id": "P08-W14",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "When salt is ",
    "underline": false
   },
   {
    "text": "dissolved",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in water, it ",
    "underline": false
   },
   {
    "text": "rises",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the boiling point of the solution ",
    "underline": false
   },
   {
    "text": "slightly",
    "underline": true,
    "label": "C"
   },
   {
    "text": " and lowers ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "D"
   },
   {
    "text": " freezing point.",
    "underline": false
   }
  ],
  "options": [
   "dissolved",
   "rises",
   "slightly",
   "its"
  ],
  "answer": 1,
  "correction": "rises → raises",
  "explanation": "Word choice rise/raise: \"rise\" is intransitive (it takes no object), but here there is an object, \"the boiling point\", so it must be \"raises\".",
  "detail": "word choice rise/raise"
 },
 {
  "id": "P08-W15",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "After the patient's fever ",
    "underline": false
   },
   {
    "text": "had subsided",
    "underline": true,
    "label": "A"
   },
   {
    "text": ", the doctors ",
    "underline": false
   },
   {
    "text": "decided",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to continue the medication for ",
    "underline": false
   },
   {
    "text": "several more days",
    "underline": true,
    "label": "C"
   },
   {
    "text": " so that the infection would not ",
    "underline": false
   },
   {
    "text": "return back",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "had subsided",
   "decided",
   "several more days",
   "return back"
  ],
  "answer": 3,
  "correction": "return back → return",
  "explanation": "Redundancy: \"return\" already means to come back, so \"back\" is redundant. \"return\" alone is enough.",
  "detail": "redundancy"
 },
 {
  "id": "P08-W16",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "Researchers ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " study the chemistry of the upper atmosphere ",
    "underline": false
   },
   {
    "text": "have shown",
    "underline": true,
    "label": "B"
   },
   {
    "text": " that certain ",
    "underline": false
   },
   {
    "text": "man-made",
    "underline": true,
    "label": "C"
   },
   {
    "text": " compounds can ",
    "underline": false
   },
   {
    "text": "destroy",
    "underline": true,
    "label": "D"
   },
   {
    "text": " ozone molecules.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "have shown",
   "man-made",
   "destroy"
  ],
  "answer": 0,
  "correction": "which → who",
  "explanation": "Relative pronoun form: the antecedent is \"Researchers\" (people), so it must be \"who\", not \"which\", which is used for things.",
  "detail": "pronoun form who/which"
 },
 {
  "id": "P08-W17",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Because the noble gases have ",
    "underline": false
   },
   {
    "text": "completely",
    "underline": true,
    "label": "A"
   },
   {
    "text": " filled outer electron shells, they ",
    "underline": false
   },
   {
    "text": "seldom react",
    "underline": true,
    "label": "B"
   },
   {
    "text": " with ",
    "underline": false
   },
   {
    "text": "other elements",
    "underline": true,
    "label": "C"
   },
   {
    "text": " and are hardly ",
    "underline": false
   },
   {
    "text": "never",
    "underline": true,
    "label": "D"
   },
   {
    "text": " found in naturally occurring compounds.",
    "underline": false
   }
  ],
  "options": [
   "completely",
   "seldom react",
   "other elements",
   "never"
  ],
  "answer": 3,
  "correction": "never → ever",
  "explanation": "Double negative: \"hardly\" already has a negative meaning, so it cannot be followed by \"never\". The correct form is \"hardly ever\".",
  "detail": "double negative"
 },
 {
  "id": "P08-W18",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "The first successful human heart transplant ",
    "underline": false
   },
   {
    "text": "was performed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in South Africa in 1967, and since then surgeons ",
    "underline": false
   },
   {
    "text": "around",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the world ",
    "underline": false
   },
   {
    "text": "performed",
    "underline": true,
    "label": "C"
   },
   {
    "text": " thousands of ",
    "underline": false
   },
   {
    "text": "similar",
    "underline": true,
    "label": "D"
   },
   {
    "text": " operations.",
    "underline": false
   }
  ],
  "options": [
   "was performed",
   "around",
   "performed",
   "similar"
  ],
  "answer": 2,
  "correction": "performed → have performed",
  "explanation": "The time marker \"since then\" requires the present perfect, so \"performed\" must be changed to \"have performed\".",
  "detail": "tense with time marker"
 },
 {
  "id": "P08-W19",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Physicists ",
    "underline": false
   },
   {
    "text": "have proposed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " several theories to ",
    "underline": false
   },
   {
    "text": "account for",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the strange behavior of particles at very low temperatures, but none of these theories ",
    "underline": false
   },
   {
    "text": "fully",
    "underline": true,
    "label": "C"
   },
   {
    "text": " explains all of the observed ",
    "underline": false
   },
   {
    "text": "phenomenons",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "have proposed",
   "account for",
   "fully",
   "phenomenons"
  ],
  "answer": 3,
  "correction": "phenomenons → phenomena",
  "explanation": "Irregular plural noun: the plural of \"phenomenon\" is \"phenomena\", not \"phenomenons\".",
  "detail": "irregular plural noun"
 },
 {
  "id": "P08-W20",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Although carbon-14 ",
    "underline": false
   },
   {
    "text": "contains",
    "underline": true,
    "label": "A"
   },
   {
    "text": " two more neutrons than carbon-12, ",
    "underline": false
   },
   {
    "text": "it",
    "underline": true,
    "label": "B"
   },
   {
    "text": " behaves in ",
    "underline": false
   },
   {
    "text": "chemical",
    "underline": true,
    "label": "C"
   },
   {
    "text": " reactions almost exactly ",
    "underline": false
   },
   {
    "text": "alike",
    "underline": true,
    "label": "D"
   },
   {
    "text": " its lighter counterpart.",
    "underline": false
   }
  ],
  "options": [
   "contains",
   "it",
   "chemical",
   "alike"
  ],
  "answer": 3,
  "correction": "alike → like",
  "explanation": "Word choice like/alike: \"like\" is a preposition that takes an object (\"its lighter counterpart\"), while \"alike\" cannot be followed by an object. So it must be \"like\".",
  "detail": "word choice like/alike"
 },
 {
  "id": "P08-W21",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "Chemists classify substances as acids or bases according to ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ability to donate or accept protons, a ",
    "underline": false
   },
   {
    "text": "distinction",
    "underline": true,
    "label": "B"
   },
   {
    "text": " that is ",
    "underline": false
   },
   {
    "text": "importance",
    "underline": true,
    "label": "C"
   },
   {
    "text": " for ",
    "underline": false
   },
   {
    "text": "predicting",
    "underline": true,
    "label": "D"
   },
   {
    "text": " how they will react.",
    "underline": false
   }
  ],
  "options": [
   "their",
   "distinction",
   "importance",
   "predicting"
  ],
  "answer": 2,
  "correction": "importance → important",
  "explanation": "Word form: after \"is\", an adjective is needed as the complement, so the noun \"importance\" must be changed to \"important\".",
  "detail": "noun vs adjective form"
 },
 {
  "id": "P08-W22",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "discover",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of nuclear fission in the late 1930s ",
    "underline": false
   },
   {
    "text": "led",
    "underline": true,
    "label": "B"
   },
   {
    "text": " directly to the ",
    "underline": false
   },
   {
    "text": "development",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of both nuclear weapons and nuclear ",
    "underline": false
   },
   {
    "text": "power plants",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "discover",
   "led",
   "development",
   "power plants"
  ],
  "answer": 0,
  "correction": "discover → discovery",
  "explanation": "Word form: after the article \"The\", and as the subject, a noun is needed, so the verb \"discover\" must be changed to \"discovery\".",
  "detail": "noun vs verb form"
 },
 {
  "id": "P08-W23",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "The Bunsen burner, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " was named after the German chemist Robert Bunsen, produces a flame ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "B"
   },
   {
    "text": " temperature can be ",
    "underline": false
   },
   {
    "text": "adjusted",
    "underline": true,
    "label": "C"
   },
   {
    "text": " by ",
    "underline": false
   },
   {
    "text": "regulating",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the flow of air.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "who",
   "adjusted",
   "regulating"
  ],
  "answer": 1,
  "correction": "who → whose",
  "explanation": "Relative pronoun: the temperature belongs to the flame, so the possessive relative pronoun \"whose\" is needed, not \"who\".",
  "detail": "relative pronoun misuse"
 },
 {
  "id": "P08-W24",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Compared with ",
    "underline": false
   },
   {
    "text": "traditional",
    "underline": true,
    "label": "A"
   },
   {
    "text": " incandescent bulbs, light-emitting diodes convert ",
    "underline": false
   },
   {
    "text": "a larger share",
    "underline": true,
    "label": "B"
   },
   {
    "text": " of electrical energy into light and ",
    "underline": false
   },
   {
    "text": "consequently",
    "underline": true,
    "label": "C"
   },
   {
    "text": " give off ",
    "underline": false
   },
   {
    "text": "fewer",
    "underline": true,
    "label": "D"
   },
   {
    "text": " heat.",
    "underline": false
   }
  ],
  "options": [
   "traditional",
   "a larger share",
   "consequently",
   "fewer"
  ],
  "answer": 3,
  "correction": "fewer → less",
  "explanation": "Uncountable nouns: \"heat\" cannot be counted, so \"less\" must be used; \"fewer\" is only for plural countable nouns.",
  "detail": "less vs fewer"
 },
 {
  "id": "P08-W25",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "The influenza vaccine does not ",
    "underline": false
   },
   {
    "text": "provides",
    "underline": true,
    "label": "A"
   },
   {
    "text": " lifelong immunity, because the viruses ",
    "underline": false
   },
   {
    "text": "that cause",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the disease change ",
    "underline": false
   },
   {
    "text": "so rapidly",
    "underline": true,
    "label": "C"
   },
   {
    "text": " that a new version ",
    "underline": false
   },
   {
    "text": "must be developed",
    "underline": true,
    "label": "D"
   },
   {
    "text": " each year.",
    "underline": false
   }
  ],
  "options": [
   "provides",
   "that cause",
   "so rapidly",
   "must be developed"
  ],
  "answer": 0,
  "correction": "provides → provide",
  "explanation": "After the auxiliary \"does not\", the base form of the verb must be used, so \"provides\" must be changed to \"provide\".",
  "detail": "verb form after auxiliary"
 },
 {
  "id": "P09-S01",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "The Brooklyn Bridge, _______ in 1883 after more than a decade of construction, was among the first suspension bridges to use cables spun from steel wire.",
  "options": [
   "which completed",
   "completed",
   "was completed",
   "it was completed"
  ],
  "answer": 1,
  "explanation": "Reduced adjective clause (participial phrase): \"completed\" (past participle, passive meaning) modifies \"The Brooklyn Bridge\" because the bridge was completed; it did not complete anything. \"which completed\" is wrong because it has an active meaning (the bridge completed something), and \"was completed\" would give the sentence two main verbs.",
  "detail": "Reduced adjective clause (past participle)"
 },
 {
  "id": "P09-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ the high cost of tunneling beneath dense urban neighborhoods, many cities continue to expand their subway networks because underground rail moves large numbers of people efficiently.",
  "options": [
   "Although",
   "Even though",
   "Despite",
   "In spite"
  ],
  "answer": 2,
  "explanation": "Conjunction vs. preposition: the blank is followed only by a noun phrase (\"the high cost of tunneling...\"), so the preposition \"Despite\" is needed. \"Although\" and \"Even though\" must be followed by a clause (subject + verb), and \"In spite\" is missing \"of\".",
  "detail": "Adverb-clause connector vs. preposition"
 },
 {
  "id": "P09-S03",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until Elisha Otis publicly demonstrated his safety brake in the 1850s _______ considered safe enough for widespread use in tall commercial buildings.",
  "options": [
   "were passenger elevators",
   "passenger elevators were",
   "passenger elevators being",
   "did passenger elevators"
  ],
  "answer": 0,
  "explanation": "Inversion after \"Not until\": the main clause must be inverted (auxiliary before subject), and because the clause is passive (\"considered\"), the correct form is \"were passenger elevators\". \"passenger elevators were\" is not inverted, and \"did passenger elevators\" cannot be followed by the past participle \"considered\".",
  "detail": "Inversion after Not until"
 },
 {
  "id": "P09-S04",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ Baron Haussmann not carried out his sweeping renovation of Paris in the mid-1800s, many of the wide, tree-lined boulevards admired by visitors today would not exist.",
  "options": [
   "Had",
   "If",
   "Were",
   "Should"
  ],
  "answer": 0,
  "explanation": "Conditional inversion without \"if\" (third conditional): \"Had + subject + not + past participle\" replaces \"If Haussmann had not carried out\". \"If\" is wrong because without \"had\" the clause becomes \"If Haussmann not carried out\", which is ungrammatical; \"Were\" and \"Should\" do not fit with the past participle \"carried out\".",
  "detail": "Conditional inversion without if (Had)"
 },
 {
  "id": "P09-S05",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ makes the Gothic cathedral so remarkable is its use of flying buttresses, which allowed builders to raise thin walls filled with enormous windows of stained glass.",
  "options": [
   "That",
   "It",
   "Which",
   "What"
  ],
  "answer": 3,
  "explanation": "Noun clause as subject: \"What makes the Gothic cathedral so remarkable\" is the subject of \"is\", and \"what\" is also the subject of \"makes\". \"That\" cannot serve as the subject of \"makes\" in this noun clause, and \"It\" creates two main verbs (\"makes\" and \"is\") with no connector.",
  "detail": "Noun clause as subject (what)"
 },
 {
  "id": "P09-S06",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The more densely a neighborhood is built, _______ for residents to rely on walking, cycling, and public transit instead of private automobiles.",
  "options": [
   "the easier it becomes",
   "it becomes easier",
   "the easier becomes it",
   "easier it becomes"
  ],
  "answer": 0,
  "explanation": "The \"the + comparative ..., the + comparative ...\" pattern: the second half must be \"the easier it becomes\", with normal subject-verb order. \"it becomes easier\" breaks the parallel \"the more..., the...\" pattern, and \"the easier becomes it\" has the wrong word order.",
  "detail": "Double comparative (the more... the more)"
 },
 {
  "id": "P09-S07",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The Panama Canal, which links the Atlantic and Pacific Oceans through a series of locks and an artificial lake, _______ ships to avoid the long and dangerous voyage around the southern tip of South America.",
  "options": [
   "allowing",
   "to allow",
   "allows",
   "which allows"
  ],
  "answer": 2,
  "explanation": "Missing main verb: the subject \"The Panama Canal\" (followed by the inserted clause \"which links...\") needs the finite verb \"allows\". \"allowing\" and \"to allow\" are not finite verbs, and \"which allows\" only adds another adjective clause, so the sentence still has no main verb.",
  "detail": "Missing main verb"
 },
 {
  "id": "P09-S08",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "Modern accessibility standards demand that every new subway station _______ elevators, tactile paving, and audible announcements so that riders with limited mobility or vision can travel independently.",
  "options": [
   "includes",
   "including",
   "to include",
   "include"
  ],
  "answer": 3,
  "explanation": "Subjunctive after \"demand that\": the verb in the \"that\" clause takes the base form without -s, \"include\". \"includes\" is wrong in standard American English for this structure, and \"including\" and \"to include\" are not finite verbs.",
  "detail": "Subjunctive after demand"
 },
 {
  "id": "P09-S09",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the 1990s, several of the elevated highways that once divided American downtowns _______, replaced by parks, boulevards, and new housing.",
  "options": [
   "have demolished",
   "were demolished",
   "have been demolished",
   "had been demolished"
  ],
  "answer": 2,
  "explanation": "Passive with the present perfect: the time marker \"Since the 1990s\" calls for the present perfect, and the highways were demolished (passive), so the answer is \"have been demolished\". \"were demolished\" (simple past) does not fit with \"since\", and \"have demolished\" is active and would need an object.",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P09-S10",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "The Golden Gate Bridge, _______ in the United States, is painted a distinctive reddish-orange color that keeps it visible to ships in the frequent San Francisco fog.",
  "options": [
   "it is among the most photographed landmarks",
   "one of the most photographed landmarks",
   "is one of the most photographed landmarks",
   "which one of the most photographed landmarks"
  ],
  "answer": 1,
  "explanation": "Appositive: the noun phrase \"one of the most photographed landmarks\", set off by commas, describes \"The Golden Gate Bridge\". \"is one of...\" adds a second verb with no connector, \"it is among...\" adds an unnecessary subject, and \"which one of...\" is a clause with no verb.",
  "detail": "Appositive"
 },
 {
  "id": "P09-S11",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "Japan's high-speed Shinkansen trains operate with _______ that their average delay per train is typically less than a minute.",
  "options": [
   "so great punctuality",
   "such great a punctuality",
   "so punctuality great",
   "such great punctuality"
  ],
  "answer": 3,
  "explanation": "The pattern \"such + (adjective) + noun + that\": because \"punctuality\" is an uncountable noun, the correct form is \"such great punctuality\". \"so great punctuality\" is wrong because \"so\" is followed by an adjective or adverb alone, not by a noun, and \"such great a punctuality\" has the article in the wrong place.",
  "detail": "Such... that"
 },
 {
  "id": "P09-S12",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "_______ the introduction of steel-frame construction in the late nineteenth century that made the first skyscrapers of Chicago possible.",
  "options": [
   "Because of",
   "It was",
   "It being",
   "Owing to"
  ],
  "answer": 1,
  "explanation": "Cleft sentence \"It was ... that ...\": \"It was the introduction of steel-frame construction ... that made ... possible\" emphasizes the cause. \"Because of\" and \"Owing to\" are prepositions, which leave the sentence without a main verb, and \"It being\" does not form a main clause either.",
  "detail": "Cleft sentence (It was... that)"
 },
 {
  "id": "P09-S13",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "At the center of the old city of Siena _______, a fan-shaped public square famous for the horse race held there twice each summer.",
  "options": [
   "lying the Piazza del Campo",
   "lies the Piazza del Campo",
   "the Piazza del Campo lying",
   "does lie the Piazza del Campo"
  ],
  "answer": 1,
  "explanation": "Inversion after an introductory place expression: the verb \"lies\" comes before the subject \"the Piazza del Campo\". \"the Piazza del Campo lying\" and \"lying the Piazza del Campo\" have no finite verb, and \"does lie\" is not used in this kind of place inversion.",
  "detail": "Inversion after a place expression"
 },
 {
  "id": "P09-S14",
  "part": "Part A: Structure",
  "topic": "Paired Conjunctions",
  "question": "The Erie Canal, completed in 1825, _______ lowered the cost of shipping goods from the Great Lakes to New York City but also helped make that city the leading port in the nation.",
  "options": [
   "both",
   "either",
   "not only",
   "as well as"
  ],
  "answer": 2,
  "explanation": "Correlative conjunction: \"but also\" must be paired with \"not only\". \"both\" pairs with \"and\" and \"either\" with \"or\", while \"as well as\" cannot be followed by \"but also\".",
  "detail": "Correlative conjunction (not only... but also)"
 },
 {
  "id": "P09-S15",
  "part": "Part A: Structure",
  "topic": "Participial Phrases",
  "question": "Designed to withstand powerful earthquakes, _______ on base-isolation systems that absorb much of the energy of ground motion before it reaches the upper floors.",
  "options": [
   "engineers have placed many Tokyo towers",
   "the placement of many Tokyo towers is",
   "it is common for many Tokyo towers to rest",
   "many towers in Tokyo now rest"
  ],
  "answer": 3,
  "explanation": "An introductory participial phrase must be followed by its logical subject: what was \"designed to withstand powerful earthquakes\" is the buildings, so \"many towers in Tokyo now rest\" is correct. \"engineers have placed...\" is wrong because the engineers were not designed to withstand earthquakes (a dangling modifier), and the same problem affects \"it is common...\" and \"the placement...\".",
  "detail": "Introductory participial phrase with correct agent"
 },
 {
  "id": "P09-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The network of elevated railways that once ",
    "underline": false
   },
   {
    "text": "ran",
    "underline": true,
    "label": "A"
   },
   {
    "text": " above the avenues of Manhattan ",
    "underline": false
   },
   {
    "text": "were",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "gradually",
    "underline": true,
    "label": "C"
   },
   {
    "text": " dismantled after new subway lines opened ",
    "underline": false
   },
   {
    "text": "beneath",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the streets.",
    "underline": false
   }
  ],
  "options": [
   "ran",
   "were",
   "gradually",
   "beneath"
  ],
  "answer": 1,
  "correction": "were → was",
  "explanation": "Subject-verb agreement: the main subject is \"The network\" (singular), not \"railways\" or \"avenues\" in the intervening phrase, so \"were\" must be changed to \"was\".",
  "detail": "Subject-verb agreement across intervening phrase"
 },
 {
  "id": "P09-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Roman engineers ",
    "underline": false
   },
   {
    "text": "designed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " their aqueducts with ",
    "underline": false
   },
   {
    "text": "such a",
    "underline": true,
    "label": "B"
   },
   {
    "text": " gentle and steady slope that ",
    "underline": false
   },
   {
    "text": "several of",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the structures still carried water to Rome centuries after ",
    "underline": false
   },
   {
    "text": "it was",
    "underline": true,
    "label": "D"
   },
   {
    "text": " completed.",
    "underline": false
   }
  ],
  "options": [
   "designed",
   "such a",
   "several of",
   "it was"
  ],
  "answer": 3,
  "correction": "it was → they were",
  "explanation": "Pronoun-antecedent agreement: what was completed is \"the structures\" (plural), so \"it was\" must become \"they were\".",
  "detail": "Pronoun-antecedent agreement"
 },
 {
  "id": "P09-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Studies show that modern ",
    "underline": false
   },
   {
    "text": "roundabouts",
    "underline": true,
    "label": "A"
   },
   {
    "text": " reduce serious collisions ",
    "underline": false
   },
   {
    "text": "dramatic",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", largely because ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "C"
   },
   {
    "text": " curved design prevents the high-speed, right-angle crashes ",
    "underline": false
   },
   {
    "text": "common",
    "underline": true,
    "label": "D"
   },
   {
    "text": " at signalized intersections.",
    "underline": false
   }
  ],
  "options": [
   "roundabouts",
   "dramatic",
   "their",
   "common"
  ],
  "answer": 1,
  "correction": "dramatic → dramatically",
  "explanation": "Word form: the word modifies the verb \"reduce\", so the adverb \"dramatically\" is needed, not the adjective \"dramatic\".",
  "detail": "Word form: adjective vs. adverb"
 },
 {
  "id": "P09-W04",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Bicycle-sharing programs, which ",
    "underline": false
   },
   {
    "text": "first appeared",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in European cities, ",
    "underline": false
   },
   {
    "text": "have since",
    "underline": true,
    "label": "B"
   },
   {
    "text": " spread to ",
    "underline": false
   },
   {
    "text": "hundreds of",
    "underline": true,
    "label": "C"
   },
   {
    "text": " urban areas, including ",
    "underline": false
   },
   {
    "text": "several city",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in South America and Asia.",
    "underline": false
   }
  ],
  "options": [
   "first appeared",
   "have since",
   "hundreds of",
   "several city"
  ],
  "answer": 3,
  "correction": "several city → several cities",
  "explanation": "The quantifier \"several\" must be followed by a plural noun, so \"several city\" must become \"several cities\".",
  "detail": "Plural noun after quantifier"
 },
 {
  "id": "P09-W05",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "When the highway bypass finally ",
    "underline": false
   },
   {
    "text": "opened",
    "underline": true,
    "label": "A"
   },
   {
    "text": ", ",
    "underline": false
   },
   {
    "text": "the amount of",
    "underline": true,
    "label": "B"
   },
   {
    "text": " heavy trucks rumbling through the historic town center ",
    "underline": false
   },
   {
    "text": "fell",
    "underline": true,
    "label": "C"
   },
   {
    "text": " by ",
    "underline": false
   },
   {
    "text": "nearly half",
    "underline": true,
    "label": "D"
   },
   {
    "text": " within a single year.",
    "underline": false
   }
  ],
  "options": [
   "opened",
   "the amount of",
   "fell",
   "nearly half"
  ],
  "answer": 1,
  "correction": "the amount of → the number of",
  "explanation": "Countable vs. uncountable nouns: \"trucks\" is a plural countable noun, so it takes \"the number of\", not \"the amount of\", which is used with uncountable nouns.",
  "detail": "Countable vs. uncountable (amount/number)"
 },
 {
  "id": "P09-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Engineers warned that the aging bridge could ",
    "underline": false
   },
   {
    "text": "collapsed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " under heavy loads unless its ",
    "underline": false
   },
   {
    "text": "corroded",
    "underline": true,
    "label": "B"
   },
   {
    "text": " steel cables ",
    "underline": false
   },
   {
    "text": "were replaced",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "as soon as",
    "underline": true,
    "label": "D"
   },
   {
    "text": " possible.",
    "underline": false
   }
  ],
  "options": [
   "collapsed",
   "corroded",
   "were replaced",
   "as soon as"
  ],
  "answer": 0,
  "correction": "collapsed → collapse",
  "explanation": "Verb form after a modal: the modal \"could\" must be followed by the base form of the verb, so \"collapsed\" must become \"collapse\".",
  "detail": "Verb form after modal"
 },
 {
  "id": "P09-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "The original Pennsylvania Station in New York, a grand Beaux-Arts building that was ",
    "underline": false
   },
   {
    "text": "tore",
    "underline": true,
    "label": "A"
   },
   {
    "text": " down in the 1960s, is ",
    "underline": false
   },
   {
    "text": "often cited",
    "underline": true,
    "label": "B"
   },
   {
    "text": " as the loss that ",
    "underline": false
   },
   {
    "text": "inspired",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the city's ",
    "underline": false
   },
   {
    "text": "landmark preservation",
    "underline": true,
    "label": "D"
   },
   {
    "text": " law.",
    "underline": false
   }
  ],
  "options": [
   "tore",
   "often cited",
   "inspired",
   "landmark preservation"
  ],
  "answer": 0,
  "correction": "tore → torn",
  "explanation": "Irregular past participle: the passive \"was ... down\" requires the past participle of \"tear\", which is \"torn\", not the past tense \"tore\".",
  "detail": "Irregular past participle"
 },
 {
  "id": "P09-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Visitors ",
    "underline": false
   },
   {
    "text": "entering",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the Sagrada Família in Barcelona are often ",
    "underline": false
   },
   {
    "text": "amazing",
    "underline": true,
    "label": "B"
   },
   {
    "text": " by the tree-like columns that ",
    "underline": false
   },
   {
    "text": "branch",
    "underline": true,
    "label": "C"
   },
   {
    "text": " out ",
    "underline": false
   },
   {
    "text": "to support",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the vaulted ceiling high above the nave.",
    "underline": false
   }
  ],
  "options": [
   "entering",
   "amazing",
   "branch",
   "to support"
  ],
  "answer": 1,
  "correction": "amazing → amazed",
  "explanation": "Participial adjectives: the visitors feel the amazement (they are affected by the columns), so it must be \"amazed\" (-ed), not \"amazing\", which means causing amazement.",
  "detail": "Present vs. past participle adjective"
 },
 {
  "id": "P09-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Many city governments have considered ",
    "underline": false
   },
   {
    "text": "to charge",
    "underline": true,
    "label": "A"
   },
   {
    "text": " drivers a fee for ",
    "underline": false
   },
   {
    "text": "entering",
    "underline": true,
    "label": "B"
   },
   {
    "text": " congested downtown districts, a policy that London ",
    "underline": false
   },
   {
    "text": "adopted",
    "underline": true,
    "label": "C"
   },
   {
    "text": " in 2003 and Stockholm ",
    "underline": false
   },
   {
    "text": "made permanent",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in 2007.",
    "underline": false
   }
  ],
  "options": [
   "to charge",
   "entering",
   "adopted",
   "made permanent"
  ],
  "answer": 0,
  "correction": "to charge → charging",
  "explanation": "Gerund vs. infinitive: the verb \"consider\" is followed by a gerund, so \"to charge\" must become \"charging\".",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P09-W10",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "Good station design makes it ",
    "underline": false
   },
   {
    "text": "easy",
    "underline": true,
    "label": "A"
   },
   {
    "text": " for passengers to find their platforms, ",
    "underline": false
   },
   {
    "text": "to transfer",
    "underline": true,
    "label": "B"
   },
   {
    "text": " between lines, and ",
    "underline": false
   },
   {
    "text": "exiting",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the building ",
    "underline": false
   },
   {
    "text": "quickly",
    "underline": true,
    "label": "D"
   },
   {
    "text": " during an emergency.",
    "underline": false
   }
  ],
  "options": [
   "easy",
   "to transfer",
   "exiting",
   "quickly"
  ],
  "answer": 2,
  "correction": "exiting → to exit",
  "explanation": "Parallel structure: the series \"to find..., to transfer..., and ...\" must use the same infinitive form, so \"exiting\" must become \"to exit\".",
  "detail": "Parallel structure"
 },
 {
  "id": "P09-W11",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "The main span of Japan's Akashi Kaikyō Bridge is ",
    "underline": false
   },
   {
    "text": "more longer",
    "underline": true,
    "label": "A"
   },
   {
    "text": " than that of ",
    "underline": false
   },
   {
    "text": "any other",
    "underline": true,
    "label": "B"
   },
   {
    "text": " suspension bridge completed ",
    "underline": false
   },
   {
    "text": "during",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the twentieth century, ",
    "underline": false
   },
   {
    "text": "stretching",
    "underline": true,
    "label": "D"
   },
   {
    "text": " nearly two kilometers across the strait.",
    "underline": false
   }
  ],
  "options": [
   "more longer",
   "any other",
   "during",
   "stretching"
  ],
  "answer": 0,
  "correction": "more longer → longer",
  "explanation": "Comparative form: the short adjective \"long\" simply adds -er, so \"more longer\" (a double comparative) must become \"longer\".",
  "detail": "Comparative form"
 },
 {
  "id": "P09-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "Venice, built on more than one hundred small islands in ",
    "underline": false
   },
   {
    "text": "a shallow",
    "underline": true,
    "label": "A"
   },
   {
    "text": " lagoon, relies ",
    "underline": false
   },
   {
    "text": "mainly",
    "underline": true,
    "label": "B"
   },
   {
    "text": " on boats and footbridges because ",
    "underline": false
   },
   {
    "text": "an automobile",
    "underline": true,
    "label": "C"
   },
   {
    "text": " traffic is not ",
    "underline": false
   },
   {
    "text": "permitted",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in the historic center.",
    "underline": false
   }
  ],
  "options": [
   "a shallow",
   "mainly",
   "an automobile",
   "permitted"
  ],
  "answer": 2,
  "correction": "an automobile → automobile",
  "explanation": "Article use: \"traffic\" is an uncountable noun, so it cannot take the article \"an\"; \"an automobile traffic\" must become \"automobile traffic\".",
  "detail": "Article misuse"
 },
 {
  "id": "P09-W13",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Teachers at the Bauhaus were deeply ",
    "underline": false
   },
   {
    "text": "interested on",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "combining",
    "underline": true,
    "label": "B"
   },
   {
    "text": " fine art with industrial production, and their ideas ",
    "underline": false
   },
   {
    "text": "later shaped",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "design of",
    "underline": true,
    "label": "D"
   },
   {
    "text": " countless modern buildings.",
    "underline": false
   }
  ],
  "options": [
   "interested on",
   "combining",
   "later shaped",
   "design of"
  ],
  "answer": 0,
  "correction": "interested on → interested in",
  "explanation": "Preposition in a fixed expression: the adjective \"interested\" always pairs with \"in\", so \"interested on\" must become \"interested in\".",
  "detail": "Preposition in fixed expression"
 },
 {
  "id": "P09-W14",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Whenever a tall ship ",
    "underline": false
   },
   {
    "text": "travels",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "up",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the Thames toward the city, operators ",
    "underline": false
   },
   {
    "text": "rise",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the two massive bascules of Tower Bridge so that the vessel ",
    "underline": false
   },
   {
    "text": "can pass",
    "underline": true,
    "label": "D"
   },
   {
    "text": " safely underneath.",
    "underline": false
   }
  ],
  "options": [
   "travels",
   "up",
   "rise",
   "can pass"
  ],
  "answer": 2,
  "correction": "rise → raise",
  "explanation": "Word choice (rise/raise): this sentence needs a transitive verb because it has the object \"the two massive bascules\", so \"rise\" (intransitive) must be replaced with \"raise\".",
  "detail": "Word choice (rise/raise)"
 },
 {
  "id": "P09-W15",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "After the morning rush hour, many commuter trains ",
    "underline": false
   },
   {
    "text": "return back",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to the rail yard, where crews ",
    "underline": false
   },
   {
    "text": "clean",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the cars and ",
    "underline": false
   },
   {
    "text": "inspect",
    "underline": true,
    "label": "C"
   },
   {
    "text": " them ",
    "underline": false
   },
   {
    "text": "before",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the evening service begins.",
    "underline": false
   }
  ],
  "options": [
   "return back",
   "clean",
   "inspect",
   "before"
  ],
  "answer": 0,
  "correction": "return back → return",
  "explanation": "Redundancy: \"return\" already means to go back, so \"back\" is unnecessary; \"return back\" should be just \"return\".",
  "detail": "Redundancy"
 },
 {
  "id": "P09-W16",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Because the medieval town ",
    "underline": false
   },
   {
    "text": "was laid out",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "long before",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the invention of the automobile, its narrow lanes ",
    "underline": false
   },
   {
    "text": "can't hardly",
    "underline": true,
    "label": "C"
   },
   {
    "text": " accommodate the delivery trucks that ",
    "underline": false
   },
   {
    "text": "serve",
    "underline": true,
    "label": "D"
   },
   {
    "text": " its shops.",
    "underline": false
   }
  ],
  "options": [
   "was laid out",
   "long before",
   "can't hardly",
   "serve"
  ],
  "answer": 2,
  "correction": "can't hardly → can hardly",
  "explanation": "Double negative: \"hardly\" already has a negative meaning, so it cannot be combined with \"can't\"; \"can't hardly\" must become \"can hardly\".",
  "detail": "Double negative"
 },
 {
  "id": "P09-W17",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "In 1888, Richmond, Virginia, ",
    "underline": false
   },
   {
    "text": "became",
    "underline": true,
    "label": "A"
   },
   {
    "text": " one of the first cities to ",
    "underline": false
   },
   {
    "text": "operate",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a large electric streetcar system successfully, and ",
    "underline": false
   },
   {
    "text": "since that time",
    "underline": true,
    "label": "C"
   },
   {
    "text": " electric rail transit ",
    "underline": false
   },
   {
    "text": "spreads",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to cities around the world.",
    "underline": false
   }
  ],
  "options": [
   "became",
   "operate",
   "since that time",
   "spreads"
  ],
  "answer": 3,
  "correction": "spreads → has spread",
  "explanation": "Tense with a time marker: \"since that time\" requires the present perfect, so \"spreads\" must become \"has spread\".",
  "detail": "Tense with time marker (since)"
 },
 {
  "id": "P09-W18",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Jane Jacobs was a journalist ",
    "underline": false
   },
   {
    "text": "and activist",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " argued that busy sidewalks, short blocks, and mixed land uses ",
    "underline": false
   },
   {
    "text": "help to",
    "underline": true,
    "label": "C"
   },
   {
    "text": " keep city neighborhoods ",
    "underline": false
   },
   {
    "text": "safe",
    "underline": true,
    "label": "D"
   },
   {
    "text": " and lively.",
    "underline": false
   }
  ],
  "options": [
   "and activist",
   "which",
   "help to",
   "safe"
  ],
  "answer": 1,
  "correction": "which → who",
  "explanation": "Relative pronoun: the antecedent is a person (\"a journalist and activist\"), so \"who\" must be used, not \"which\", which is for things.",
  "detail": "Relative pronoun (who/which)"
 },
 {
  "id": "P09-W19",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "The judges ",
    "underline": false
   },
   {
    "text": "evaluated",
    "underline": true,
    "label": "A"
   },
   {
    "text": " every entry in the ",
    "underline": false
   },
   {
    "text": "design competition",
    "underline": true,
    "label": "B"
   },
   {
    "text": " according to several ",
    "underline": false
   },
   {
    "text": "criterion",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", ",
    "underline": false
   },
   {
    "text": "including",
    "underline": true,
    "label": "D"
   },
   {
    "text": " cost, energy efficiency, and harmony with the surrounding streets.",
    "underline": false
   }
  ],
  "options": [
   "evaluated",
   "design competition",
   "criterion",
   "including"
  ],
  "answer": 2,
  "correction": "criterion → criteria",
  "explanation": "Irregular plural: after \"several\" the plural of \"criterion\" is needed, which is \"criteria\".",
  "detail": "Irregular plural (criterion/criteria)"
 },
 {
  "id": "P09-W20",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "rapid",
    "underline": true,
    "label": "A"
   },
   {
    "text": " growth of American suburbs after World War II ",
    "underline": false
   },
   {
    "text": "was made",
    "underline": true,
    "label": "B"
   },
   {
    "text": " possible largely by the ",
    "underline": false
   },
   {
    "text": "expand",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of highway networks and the ",
    "underline": false
   },
   {
    "text": "widespread",
    "underline": true,
    "label": "D"
   },
   {
    "text": " availability of affordable cars.",
    "underline": false
   }
  ],
  "options": [
   "rapid",
   "was made",
   "expand",
   "widespread"
  ],
  "answer": 2,
  "correction": "expand → expansion",
  "explanation": "Word form: after the article \"the\" and before \"of\", a noun is needed, so the verb \"expand\" must be replaced with the noun \"expansion\".",
  "detail": "Word form: noun vs. verb"
 },
 {
  "id": "P09-W21",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "The Eiffel Tower, built as the entrance arch for the 1889 World's Fair, ",
    "underline": false
   },
   {
    "text": "was intended",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to stand for ",
    "underline": false
   },
   {
    "text": "only",
    "underline": true,
    "label": "B"
   },
   {
    "text": " twenty years, but ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "C"
   },
   {
    "text": " value as a radio antenna helped to secure ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "D"
   },
   {
    "text": " survival.",
    "underline": false
   }
  ],
  "options": [
   "was intended",
   "only",
   "its",
   "their"
  ],
  "answer": 3,
  "correction": "their → its",
  "explanation": "Possessive pronoun form: the referent is \"The Eiffel Tower\" (singular, a thing), so \"their\" must become \"its\".",
  "detail": "Pronoun form (its/their)"
 },
 {
  "id": "P09-W22",
  "part": "Part B: Written Expression",
  "topic": "So/Such ... That",
  "sentenceParts": [
   {
    "text": "When the Hagia Sophia ",
    "underline": false
   },
   {
    "text": "was completed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in Constantinople in 537, ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "B"
   },
   {
    "text": " central dome ",
    "underline": false
   },
   {
    "text": "seemed",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "such weightless",
    "underline": true,
    "label": "D"
   },
   {
    "text": " that observers said it appeared to hang from heaven on a golden chain.",
    "underline": false
   }
  ],
  "options": [
   "was completed",
   "its",
   "seemed",
   "such weightless"
  ],
  "answer": 3,
  "correction": "such weightless → so weightless",
  "explanation": "Word choice (so/such): before an adjective with no noun (\"weightless\"), use \"so\", not \"such\"; \"such weightless\" becomes \"so weightless\".",
  "detail": "Word choice (so/such)"
 },
 {
  "id": "P09-W23",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "In Copenhagen, the number of residents who ",
    "underline": false
   },
   {
    "text": "commute",
    "underline": true,
    "label": "A"
   },
   {
    "text": " by bicycle ",
    "underline": false
   },
   {
    "text": "have",
    "underline": true,
    "label": "B"
   },
   {
    "text": " grown steadily ",
    "underline": false
   },
   {
    "text": "since",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the city began ",
    "underline": false
   },
   {
    "text": "building",
    "underline": true,
    "label": "D"
   },
   {
    "text": " separated cycle tracks along its major streets.",
    "underline": false
   }
  ],
  "options": [
   "commute",
   "have",
   "since",
   "building"
  ],
  "answer": 1,
  "correction": "have → has",
  "explanation": "Subject-verb agreement: the subject \"the number of residents\" is singular (its head is \"the number\"), so \"have\" must become \"has\"; \"commute\" is correct because it agrees with \"residents\".",
  "detail": "Subject-verb agreement (the number of)"
 },
 {
  "id": "P09-W24",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "most tallest",
    "underline": true,
    "label": "A"
   },
   {
    "text": " building in the world, the Burj Khalifa in Dubai, ",
    "underline": false
   },
   {
    "text": "rises",
    "underline": true,
    "label": "B"
   },
   {
    "text": " more than 800 meters and ",
    "underline": false
   },
   {
    "text": "contains",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "a mix",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of offices, private residences, and a luxury hotel.",
    "underline": false
   }
  ],
  "options": [
   "most tallest",
   "rises",
   "contains",
   "a mix"
  ],
  "answer": 0,
  "correction": "most tallest → tallest",
  "explanation": "Superlative form: the short adjective \"tall\" simply takes -est, so \"most tallest\" (a double superlative) must become \"tallest\".",
  "detail": "Superlative form"
 },
 {
  "id": "P09-W25",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Compared with private automobiles, electric buses ",
    "underline": false
   },
   {
    "text": "powered",
    "underline": true,
    "label": "A"
   },
   {
    "text": " by renewable energy carry ",
    "underline": false
   },
   {
    "text": "far more",
    "underline": true,
    "label": "B"
   },
   {
    "text": " passengers per vehicle and ",
    "underline": false
   },
   {
    "text": "release",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "less",
    "underline": true,
    "label": "D"
   },
   {
    "text": " pollutants into the urban air.",
    "underline": false
   }
  ],
  "options": [
   "powered",
   "far more",
   "release",
   "less"
  ],
  "answer": 3,
  "correction": "less → fewer",
  "explanation": "Countable vs. uncountable nouns: \"pollutants\" is a plural countable noun, so \"fewer\" must be used, not \"less\".",
  "detail": "Countable vs. uncountable (less/fewer)"
 },
 {
  "id": "P10-S01",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The Green Revolution of the mid-twentieth century, which introduced high-yielding wheat and rice varieties to many developing countries, _______ food production dramatically in parts of Asia and Latin America.",
  "options": [
   "increasing",
   "that increased",
   "increased",
   "to increase"
  ],
  "answer": 2,
  "explanation": "Missing main verb: the subject \"The Green Revolution\" needs a main verb (the clause \"which introduced...\" is only a modifier). \"increased\" is the past-tense main verb; \"that increased\" just creates another relative clause, so the sentence still has no main verb.",
  "detail": "Missing main verb"
 },
 {
  "id": "P10-S02",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until researchers began tracking children over several decades _______ how strongly early self-control predicts adult health and income.",
  "options": [
   "psychologists did understand",
   "psychologists understood",
   "understood psychologists",
   "did psychologists understand"
  ],
  "answer": 3,
  "explanation": "Inversion after a negative expression: when \"Not until ...\" begins a sentence, the main clause must be inverted as auxiliary + subject + base verb: \"did psychologists understand\". \"psychologists understood\" is not inverted, and \"understood psychologists\" inverts the main verb instead of an auxiliary.",
  "detail": "Inversion after negative expression"
 },
 {
  "id": "P10-S03",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ rice paddies produce a considerable share of global methane emissions, alternate wetting and drying techniques can reduce these emissions without lowering yields.",
  "options": [
   "Although",
   "Despite",
   "In spite of",
   "Regardless of"
  ],
  "answer": 0,
  "explanation": "Conjunction vs. preposition: the blank is followed by a complete clause (subject \"rice paddies\" + verb \"produce\"), so the conjunction \"Although\" is needed. \"Despite\", \"In spite of\", and \"Regardless of\" are prepositions that can be followed only by a noun or gerund, not a clause.",
  "detail": "Adverb-clause connector vs preposition"
 },
 {
  "id": "P10-S04",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Children _______ in classrooms where mistakes are treated as opportunities for learning tend to persist longer on difficult tasks than those who fear failure.",
  "options": [
   "are taught",
   "whom taught",
   "taught",
   "they are taught"
  ],
  "answer": 2,
  "explanation": "Reduced adjective clause: \"Children (who are) taught in classrooms ...\", with the main verb \"tend\". \"are taught\" creates two main verbs in one clause, and \"they are taught\" adds a second subject.",
  "detail": "Reduced adjective clause (past participle)"
 },
 {
  "id": "P10-S05",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ students space their study sessions over several days rather than cramming them into one night strongly affects how much they remember weeks later.",
  "options": [
   "If",
   "That whether",
   "Because",
   "Whether"
  ],
  "answer": 3,
  "explanation": "Noun clause as subject: the subject of the sentence is a noun clause, and the correct marker is \"Whether\". \"If\" cannot introduce a noun clause in subject position, and \"Because\" forms an adverb clause, leaving the verb \"affects\" without a subject.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P10-S06",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ farmers in the region adopted drought-resistant maize varieties earlier, the losses from the prolonged dry season would have been far smaller.",
  "options": [
   "If had",
   "Had",
   "Have",
   "Were"
  ],
  "answer": 1,
  "explanation": "Third conditional with inversion and no \"if\": \"Had + subject + past participle\" (= If farmers had adopted). \"If had\" is wrong because \"if\" cannot be used together with inversion, and \"Were\" cannot be followed by the active past participle \"adopted\".",
  "detail": "Conditional inversion without if"
 },
 {
  "id": "P10-S07",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "Jean Piaget, _______, proposed that children pass through a series of distinct stages as their capacity for logical thought develops.",
  "options": [
   "was a Swiss psychologist who studied cognitive development",
   "a Swiss psychologist who studied cognitive development",
   "he was a Swiss psychologist studying cognitive development",
   "who a Swiss psychologist studied cognitive development"
  ],
  "answer": 1,
  "explanation": "Appositive: between the two commas a noun phrase that describes \"Jean Piaget\" is needed. \"was a Swiss psychologist...\" adds a verb, giving the sentence two main verbs, and \"he was...\" adds an unnecessary subject and verb.",
  "detail": "Appositive"
 },
 {
  "id": "P10-S08",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The more frequently children encounter a particular food in early childhood, _______ they are to accept it as part of their regular diet later in life.",
  "options": [
   "the more likely",
   "more likely",
   "the likelier than",
   "they are more likely"
  ],
  "answer": 0,
  "explanation": "Double comparative: the structure is \"The more ..., the more ...\", so the second half must also begin with \"the\": \"the more likely they are\". \"more likely\" is missing \"the\", and \"they are more likely\" creates a duplicate subject and verb.",
  "detail": "The more ... the more comparison"
 },
 {
  "id": "P10-S09",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the early twentieth century, thousands of new wheat cultivars _______ by plant breeders seeking higher yields and greater resistance to disease.",
  "options": [
   "have developed",
   "have been developed",
   "were developing",
   "had been developing"
  ],
  "answer": 1,
  "explanation": "Passive with the present perfect: the cultivars were developed by someone (\"by plant breeders\"), so the passive is needed, and \"Since\" calls for the present perfect: \"have been developed\". \"have developed\" is active, so it does not fit with the agent \"by plant breeders\".",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P10-S10",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "Many educational psychologists consider it essential that feedback on student writing _______ promptly, while the assignment is still fresh in the learner's mind.",
  "options": [
   "to be given",
   "gives",
   "be giving",
   "be given"
  ],
  "answer": 3,
  "explanation": "Subjunctive after \"essential that\": the verb takes the base form, and because the feedback is given (passive), the form is \"be given\". \"to be given\" is wrong because the \"that\" clause needs a finite base-form verb, not an infinitive.",
  "detail": "Subjunctive after essential that"
 },
 {
  "id": "P10-S11",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The soil in some parts of the region had become _______ that even native grasses struggled to establish roots after the heavy rains.",
  "options": [
   "so compacted",
   "such compacted",
   "so compacted soil",
   "too compacted"
  ],
  "answer": 0,
  "explanation": "The pattern \"so + adjective + that\" expresses cause and effect: \"so compacted that\". \"such\" must be followed by a noun, and \"too\" does not pair with \"that\".",
  "detail": "So ... that"
 },
 {
  "id": "P10-S12",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "_______ the psychologist Elizabeth Loftus showed that eyewitness memories can be altered by misleading questions asked after an event.",
  "options": [
   "Was it in the 1970s that",
   "It was the 1970s when that",
   "That it was in the 1970s",
   "It was in the 1970s that"
  ],
  "answer": 3,
  "explanation": "Cleft sentence emphasizing time: the pattern is \"It was + adverbial + that + clause\": \"It was in the 1970s that\". \"Was it in the 1970s that\" is a question form although the sentence is a statement, and \"when that\" uses two connectors at once.",
  "detail": "It was ... that cleft"
 },
 {
  "id": "P10-S13",
  "part": "Part A: Structure",
  "topic": "Reduced Adverb Clauses",
  "question": "_______ from the field, many fruits and vegetables continue to respire, which is why rapid cooling is essential for preserving their quality during transport.",
  "options": [
   "Once harvested",
   "Once harvesting",
   "Once they harvested",
   "Once were harvested"
  ],
  "answer": 0,
  "explanation": "Reduced adverb clause with passive meaning: \"Once (they are) harvested\", because the fruits and vegetables are harvested; they do not harvest anything. \"Once harvesting\" has an active meaning, so its implied subject is wrong, and \"Once were harvested\" is missing a subject.",
  "detail": "Reduced adverb clause (once + past participle)"
 },
 {
  "id": "P10-S14",
  "part": "Part A: Structure",
  "topic": "Parallel Structure",
  "question": "Effective school breakfast programs have been linked to better attendance, higher concentration in morning lessons, and _______.",
  "options": [
   "students misbehave less often",
   "to reduce misbehavior",
   "fewer disciplinary problems",
   "they lower disciplinary problems"
  ],
  "answer": 2,
  "explanation": "Parallel structure: items in a series must match \"better attendance\" and \"higher concentration\", so the third must also be a noun phrase, \"fewer disciplinary problems\". \"students misbehave less often\" is a clause, so it is not parallel with the two noun phrases before it.",
  "detail": "Parallel structure in a series"
 },
 {
  "id": "P10-S15",
  "part": "Part A: Structure",
  "topic": "Paired Conjunctions",
  "question": "Cognitive behavioral therapy has been shown not only to reduce symptoms of depression _______ the likelihood of relapse after treatment ends.",
  "options": [
   "and also lowering",
   "but it also lowers",
   "but also to lower",
   "but also lowering"
  ],
  "answer": 2,
  "explanation": "The correlative pair \"not only ... but also\" must join parallel forms: \"to reduce\" with \"to lower\". \"but it also lowers\" uses a full clause, so it is not parallel with the infinitive \"to reduce\".",
  "detail": "Not only ... but also"
 },
 {
  "id": "P10-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The effects of chronic sleep deprivation on the memory of adolescents ",
    "underline": false
   },
   {
    "text": "is",
    "underline": true,
    "label": "A"
   },
   {
    "text": " now ",
    "underline": false
   },
   {
    "text": "well documented",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in longitudinal studies ",
    "underline": false
   },
   {
    "text": "conducted",
    "underline": true,
    "label": "C"
   },
   {
    "text": " across ",
    "underline": false
   },
   {
    "text": "several",
    "underline": true,
    "label": "D"
   },
   {
    "text": " countries.",
    "underline": false
   }
  ],
  "options": [
   "is",
   "well documented",
   "conducted",
   "several"
  ],
  "answer": 0,
  "correction": "is → are",
  "explanation": "Subject-verb agreement: the subject is \"The effects\" (plural), not \"adolescents\" in the intervening phrase, so the verb must be \"are\", not \"is\".",
  "detail": "Subject-verb agreement"
 },
 {
  "id": "P10-W02",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Children who are ",
    "underline": false
   },
   {
    "text": "consistent",
    "underline": true,
    "label": "A"
   },
   {
    "text": " praised for effort rather than ability are ",
    "underline": false
   },
   {
    "text": "more likely",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to choose challenging tasks ",
    "underline": false
   },
   {
    "text": "and",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to recover quickly ",
    "underline": false
   },
   {
    "text": "from",
    "underline": true,
    "label": "D"
   },
   {
    "text": " setbacks.",
    "underline": false
   }
  ],
  "options": [
   "consistent",
   "more likely",
   "and",
   "from"
  ],
  "answer": 0,
  "correction": "consistent → consistently",
  "explanation": "Adjective vs. adverb: the word that modifies the verb \"praised\" must be an adverb, so \"consistent\" must be replaced with \"consistently\".",
  "detail": "Adjective vs adverb"
 },
 {
  "id": "P10-W03",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Drip irrigation, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " delivers water directly to plant roots, ",
    "underline": false
   },
   {
    "text": "allows",
    "underline": true,
    "label": "B"
   },
   {
    "text": " farmers to grow crops with ",
    "underline": false
   },
   {
    "text": "considerably",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "less",
    "underline": true,
    "label": "D"
   },
   {
    "text": " gallons of water than flood irrigation requires.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "allows",
   "considerably",
   "less"
  ],
  "answer": 3,
  "correction": "less → fewer",
  "explanation": "\"Gallons\" is a plural countable noun, so the comparison word is \"fewer\", not \"less\", which is used with uncountable nouns.",
  "detail": "Countable vs uncountable (less/fewer)"
 },
 {
  "id": "P10-W04",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Many ",
    "underline": false
   },
   {
    "text": "farmers",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in semi-arid regions have changed ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "B"
   },
   {
    "text": " planting schedules ",
    "underline": false
   },
   {
    "text": "in response to",
    "underline": true,
    "label": "C"
   },
   {
    "text": " increasingly ",
    "underline": false
   },
   {
    "text": "unpredictable",
    "underline": true,
    "label": "D"
   },
   {
    "text": " rainfall.",
    "underline": false
   }
  ],
  "options": [
   "farmers",
   "its",
   "in response to",
   "unpredictable"
  ],
  "answer": 1,
  "correction": "its → their",
  "explanation": "Pronoun-antecedent agreement: the pronoun must agree with the plural antecedent \"farmers\", so \"its\" must be replaced with \"their\".",
  "detail": "Pronoun-antecedent agreement"
 },
 {
  "id": "P10-W05",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "One of the ",
    "underline": false
   },
   {
    "text": "earliest crop",
    "underline": true,
    "label": "A"
   },
   {
    "text": " domesticated in the Fertile Crescent was einkorn wheat, a ",
    "underline": false
   },
   {
    "text": "hardy",
    "underline": true,
    "label": "B"
   },
   {
    "text": " grain that ",
    "underline": false
   },
   {
    "text": "is",
    "underline": true,
    "label": "C"
   },
   {
    "text": " still grown ",
    "underline": false
   },
   {
    "text": "in small quantities",
    "underline": true,
    "label": "D"
   },
   {
    "text": " today.",
    "underline": false
   }
  ],
  "options": [
   "earliest crop",
   "hardy",
   "is",
   "in small quantities"
  ],
  "answer": 0,
  "correction": "earliest crop → earliest crops",
  "explanation": "After \"one of the\", a plural noun must be used, so \"earliest crop\" must become \"earliest crops\".",
  "detail": "Plural noun after one of the"
 },
 {
  "id": "P10-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Researchers suggest that teachers who ",
    "underline": false
   },
   {
    "text": "routinely",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ask students to explain their reasoning aloud ",
    "underline": false
   },
   {
    "text": "can",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "helping",
    "underline": true,
    "label": "C"
   },
   {
    "text": " them detect gaps ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "D"
   },
   {
    "text": " their own understanding.",
    "underline": false
   }
  ],
  "options": [
   "routinely",
   "can",
   "helping",
   "in"
  ],
  "answer": 2,
  "correction": "helping → help",
  "explanation": "Verb form after a modal: \"can\" must be followed by the base form of the verb, so \"helping\" must be replaced with \"help\".",
  "detail": "Verb form after modal"
 },
 {
  "id": "P10-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "After the potato blight ",
    "underline": false
   },
   {
    "text": "had destroyed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " much of Ireland's harvest in the ",
    "underline": false
   },
   {
    "text": "late 1840s",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", ",
    "underline": false
   },
   {
    "text": "roughly",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a million people died and many others ",
    "underline": false
   },
   {
    "text": "were drove",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to emigrate.",
    "underline": false
   }
  ],
  "options": [
   "had destroyed",
   "late 1840s",
   "roughly",
   "were drove"
  ],
  "answer": 3,
  "correction": "were drove → were driven",
  "explanation": "The passive requires be + past participle; the past participle of \"drive\" is \"driven\", not \"drove\" (the past tense), so it should be \"were driven\".",
  "detail": "Irregular past participle"
 },
 {
  "id": "P10-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Students who receive vague feedback on ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "A"
   },
   {
    "text": " essays often feel ",
    "underline": false
   },
   {
    "text": "uncertain",
    "underline": true,
    "label": "B"
   },
   {
    "text": " about how to improve and may find the ",
    "underline": false
   },
   {
    "text": "revision",
    "underline": true,
    "label": "C"
   },
   {
    "text": " process ",
    "underline": false
   },
   {
    "text": "frustrated",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "their",
   "uncertain",
   "revision",
   "frustrated"
  ],
  "answer": 3,
  "correction": "frustrated → frustrating",
  "explanation": "An -ing adjective describes something that causes a feeling, while an -ed adjective describes the person who feels it. The revision process is what causes the frustration, so it must be \"frustrating\".",
  "detail": "Present vs past participle adjective"
 },
 {
  "id": "P10-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Although toddlers ",
    "underline": false
   },
   {
    "text": "often",
    "underline": true,
    "label": "A"
   },
   {
    "text": " resist ",
    "underline": false
   },
   {
    "text": "to try",
    "underline": true,
    "label": "B"
   },
   {
    "text": " unfamiliar vegetables, repeated exposure ",
    "underline": false
   },
   {
    "text": "over",
    "underline": true,
    "label": "C"
   },
   {
    "text": " several weeks ",
    "underline": false
   },
   {
    "text": "can",
    "underline": true,
    "label": "D"
   },
   {
    "text": " greatly increase their acceptance.",
    "underline": false
   }
  ],
  "options": [
   "often",
   "to try",
   "over",
   "can"
  ],
  "answer": 1,
  "correction": "to try → trying",
  "explanation": "Gerund vs. infinitive: the verb \"resist\" is followed by a gerund, not an infinitive, so \"to try\" must be replaced with \"trying\".",
  "detail": "Gerund vs infinitive"
 },
 {
  "id": "P10-W10",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "Effective study habits include ",
    "underline": false
   },
   {
    "text": "to review",
    "underline": true,
    "label": "A"
   },
   {
    "text": " notes daily, ",
    "underline": false
   },
   {
    "text": "testing",
    "underline": true,
    "label": "B"
   },
   {
    "text": " oneself frequently, and ",
    "underline": false
   },
   {
    "text": "sleeping",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "adequately",
    "underline": true,
    "label": "D"
   },
   {
    "text": " before exams.",
    "underline": false
   }
  ],
  "options": [
   "to review",
   "testing",
   "sleeping",
   "adequately"
  ],
  "answer": 0,
  "correction": "to review → reviewing",
  "explanation": "Parallel structure: items in the series must match \"testing\" and \"sleeping\" (gerunds), so \"to review\" must become \"reviewing\".",
  "detail": "Parallel structure"
 },
 {
  "id": "P10-W11",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Sorghum is ",
    "underline": false
   },
   {
    "text": "more hardier",
    "underline": true,
    "label": "A"
   },
   {
    "text": " than maize in hot, dry climates, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " makes it ",
    "underline": false
   },
   {
    "text": "an important",
    "underline": true,
    "label": "C"
   },
   {
    "text": " staple ",
    "underline": false
   },
   {
    "text": "across",
    "underline": true,
    "label": "D"
   },
   {
    "text": " much of Africa.",
    "underline": false
   }
  ],
  "options": [
   "more hardier",
   "which",
   "an important",
   "across"
  ],
  "answer": 0,
  "correction": "more hardier → hardier",
  "explanation": "Comparative form: the short adjective \"hardy\" forms its comparative with -er alone; \"more hardier\" is a double comparative, so just \"hardier\" is correct.",
  "detail": "Comparative form"
 },
 {
  "id": "P10-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "Ivan Pavlov, ",
    "underline": false
   },
   {
    "text": "whose",
    "underline": true,
    "label": "A"
   },
   {
    "text": " experiments with dogs ",
    "underline": false
   },
   {
    "text": "revealed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the principles of classical conditioning, was awarded the Nobel Prize in 1904 for ",
    "underline": false
   },
   {
    "text": "a research",
    "underline": true,
    "label": "C"
   },
   {
    "text": " on the ",
    "underline": false
   },
   {
    "text": "digestive",
    "underline": true,
    "label": "D"
   },
   {
    "text": " system.",
    "underline": false
   }
  ],
  "options": [
   "whose",
   "revealed",
   "a research",
   "digestive"
  ],
  "answer": 2,
  "correction": "a research → research",
  "explanation": "\"Research\" is an uncountable noun, so it cannot take the article \"a\"; just \"research\" is correct.",
  "detail": "Article misuse"
 },
 {
  "id": "P10-W13",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Brain imaging studies ",
    "underline": false
   },
   {
    "text": "suggest",
    "underline": true,
    "label": "A"
   },
   {
    "text": " that adolescents are ",
    "underline": false
   },
   {
    "text": "especially",
    "underline": true,
    "label": "B"
   },
   {
    "text": " sensitive ",
    "underline": false
   },
   {
    "text": "on",
    "underline": true,
    "label": "C"
   },
   {
    "text": " peer approval, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "D"
   },
   {
    "text": " may help explain their greater willingness to take risks in groups.",
    "underline": false
   }
  ],
  "options": [
   "suggest",
   "especially",
   "on",
   "which"
  ],
  "answer": 2,
  "correction": "on → to",
  "explanation": "Preposition in a fixed expression: the correct expression is \"sensitive to\", not \"sensitive on\".",
  "detail": "Preposition in fixed expression"
 },
 {
  "id": "P10-W14",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Scientists warn that ",
    "underline": false
   },
   {
    "text": "prolonged",
    "underline": true,
    "label": "A"
   },
   {
    "text": " droughts could ",
    "underline": false
   },
   {
    "text": "rise",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the price of staple grains ",
    "underline": false
   },
   {
    "text": "significantly",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", ",
    "underline": false
   },
   {
    "text": "particularly",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in countries that depend on imports.",
    "underline": false
   }
  ],
  "options": [
   "prolonged",
   "rise",
   "significantly",
   "particularly"
  ],
  "answer": 1,
  "correction": "rise → raise",
  "explanation": "Word choice (rise/raise): a transitive verb is needed because there is an object, \"the price\"; \"rise\" is intransitive, so it must be \"raise\".",
  "detail": "Word choice (rise/raise)"
 },
 {
  "id": "P10-W15",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "After completing their degrees, ",
    "underline": false
   },
   {
    "text": "many",
    "underline": true,
    "label": "A"
   },
   {
    "text": " graduates ",
    "underline": false
   },
   {
    "text": "return back",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to their home countries, ",
    "underline": false
   },
   {
    "text": "where",
    "underline": true,
    "label": "C"
   },
   {
    "text": " they ",
    "underline": false
   },
   {
    "text": "apply",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the agricultural techniques they learned.",
    "underline": false
   }
  ],
  "options": [
   "many",
   "return back",
   "where",
   "apply"
  ],
  "answer": 1,
  "correction": "return back → return",
  "explanation": "Redundancy: \"Return\" already means to go back, so \"back\" is unnecessary; just \"return\" is correct.",
  "detail": "Redundancy"
 },
 {
  "id": "P10-W16",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "The diagnostic ",
    "underline": false
   },
   {
    "text": "criterions",
    "underline": true,
    "label": "A"
   },
   {
    "text": " for generalized anxiety disorder ",
    "underline": false
   },
   {
    "text": "include",
    "underline": true,
    "label": "B"
   },
   {
    "text": " excessive worry ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "C"
   },
   {
    "text": " persists for ",
    "underline": false
   },
   {
    "text": "at least",
    "underline": true,
    "label": "D"
   },
   {
    "text": " six months.",
    "underline": false
   }
  ],
  "options": [
   "criterions",
   "include",
   "that",
   "at least"
  ],
  "answer": 0,
  "correction": "criterions → criteria",
  "explanation": "Irregular plural: the plural of \"criterion\" is \"criteria\", not \"criterions\".",
  "detail": "Irregular plural noun"
 },
 {
  "id": "P10-W17",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Some students ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "A"
   },
   {
    "text": " experience test anxiety ",
    "underline": false
   },
   {
    "text": "report",
    "underline": true,
    "label": "B"
   },
   {
    "text": " that they ",
    "underline": false
   },
   {
    "text": "can't hardly",
    "underline": true,
    "label": "C"
   },
   {
    "text": " recall material they ",
    "underline": false
   },
   {
    "text": "knew",
    "underline": true,
    "label": "D"
   },
   {
    "text": " well the night before.",
    "underline": false
   }
  ],
  "options": [
   "who",
   "report",
   "can't hardly",
   "knew"
  ],
  "answer": 2,
  "correction": "can't hardly → can hardly",
  "explanation": "\"Hardly\" already has a negative meaning, so \"can't hardly\" is a double negative; the correct form is \"can hardly\".",
  "detail": "Double negative"
 },
 {
  "id": "P10-W18",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "Since the 1990s, the ",
    "underline": false
   },
   {
    "text": "number",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of certified organic farms in the United States ",
    "underline": false
   },
   {
    "text": "grew",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "steadily",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", ",
    "underline": false
   },
   {
    "text": "reflecting",
    "underline": true,
    "label": "D"
   },
   {
    "text": " rising consumer demand for food produced without synthetic pesticides.",
    "underline": false
   }
  ],
  "options": [
   "number",
   "grew",
   "steadily",
   "reflecting"
  ],
  "answer": 1,
  "correction": "grew → has grown",
  "explanation": "Tense with a time marker: \"Since the 1990s\" requires the present perfect, so \"grew\" must become \"has grown\".",
  "detail": "Tense with time marker (since)"
 },
 {
  "id": "P10-W19",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Lev Vygotsky, ",
    "underline": false
   },
   {
    "text": "whose",
    "underline": true,
    "label": "A"
   },
   {
    "text": " work emphasized the social nature of learning, ",
    "underline": false
   },
   {
    "text": "introduced",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the concept of the zone of proximal development, ",
    "underline": false
   },
   {
    "text": "a range",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of tasks ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "D"
   },
   {
    "text": " a learner can complete only with guidance.",
    "underline": false
   }
  ],
  "options": [
   "whose",
   "introduced",
   "a range",
   "who"
  ],
  "answer": 3,
  "correction": "who → that",
  "explanation": "Relative pronoun: the antecedent \"tasks\" refers to things, not people, so the relative pronoun must be \"that\" (or \"which\"), not \"who\".",
  "detail": "Relative pronoun misuse"
 },
 {
  "id": "P10-W20",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Composting kitchen waste ",
    "underline": false
   },
   {
    "text": "reduces",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the amount of material sent to landfills and ",
    "underline": false
   },
   {
    "text": "improves",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "fertile",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of garden soil ",
    "underline": false
   },
   {
    "text": "over",
    "underline": true,
    "label": "D"
   },
   {
    "text": " time.",
    "underline": false
   }
  ],
  "options": [
   "reduces",
   "improves",
   "fertile",
   "over"
  ],
  "answer": 2,
  "correction": "fertile → fertility",
  "explanation": "Word form: after \"the\" and before \"of\", a noun is needed, so the adjective \"fertile\" must be replaced with \"fertility\".",
  "detail": "Word form (adjective vs noun)"
 },
 {
  "id": "P10-W21",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "For the experiment, the researcher ",
    "underline": false
   },
   {
    "text": "randomly",
    "underline": true,
    "label": "A"
   },
   {
    "text": " assigned the twins to separate groups and then ",
    "underline": false
   },
   {
    "text": "compared",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "they",
    "underline": true,
    "label": "C"
   },
   {
    "text": " with ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "D"
   },
   {
    "text": " classmates on several reading tests.",
    "underline": false
   }
  ],
  "options": [
   "randomly",
   "compared",
   "they",
   "their"
  ],
  "answer": 2,
  "correction": "they → them",
  "explanation": "Pronoun case: the verb \"compared\" needs an object, so the pronoun must be the object form \"them\", not the subject form \"they\".",
  "detail": "Pronoun form (case)"
 },
 {
  "id": "P10-W22",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Some schools have replaced letter grades with ",
    "underline": false
   },
   {
    "text": "detailed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " written reports, while ",
    "underline": false
   },
   {
    "text": "another",
    "underline": true,
    "label": "B"
   },
   {
    "text": " schools ",
    "underline": false
   },
   {
    "text": "have adopted",
    "underline": true,
    "label": "C"
   },
   {
    "text": " standards-based systems ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "D"
   },
   {
    "text": " measure mastery of specific skills.",
    "underline": false
   }
  ],
  "options": [
   "detailed",
   "another",
   "have adopted",
   "that"
  ],
  "answer": 1,
  "correction": "another → other",
  "explanation": "Word choice (other/another): \"Another\" is used only with singular nouns; with the plural noun \"schools\", \"other\" must be used.",
  "detail": "Word choice (other/another)"
 },
 {
  "id": "P10-W23",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "In ",
    "underline": false
   },
   {
    "text": "recent",
    "underline": true,
    "label": "A"
   },
   {
    "text": " years, a number of ",
    "underline": false
   },
   {
    "text": "study",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "have examined",
    "underline": true,
    "label": "C"
   },
   {
    "text": " how school gardens influence ",
    "underline": false
   },
   {
    "text": "children's",
    "underline": true,
    "label": "D"
   },
   {
    "text": " willingness to eat vegetables.",
    "underline": false
   }
  ],
  "options": [
   "recent",
   "study",
   "have examined",
   "children's"
  ],
  "answer": 1,
  "correction": "study → studies",
  "explanation": "After \"a number of\", a plural noun must be used, so \"study\" must become \"studies\".",
  "detail": "Plural noun after a number of"
 },
 {
  "id": "P10-W24",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "B. F. Skinner, ",
    "underline": false
   },
   {
    "text": "whose",
    "underline": true,
    "label": "A"
   },
   {
    "text": " research focused ",
    "underline": false
   },
   {
    "text": "on",
    "underline": true,
    "label": "B"
   },
   {
    "text": " reinforcement, ",
    "underline": false
   },
   {
    "text": "designed",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a mechanical teaching machine that he ",
    "underline": false
   },
   {
    "text": "has demonstrated",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to educators more than sixty years ago.",
    "underline": false
   }
  ],
  "options": [
   "whose",
   "on",
   "designed",
   "has demonstrated"
  ],
  "answer": 3,
  "correction": "has demonstrated → demonstrated",
  "explanation": "Tense with a time marker: \"ago\" points to a specific time in the past, so the simple past \"demonstrated\" must be used, not the present perfect \"has demonstrated\".",
  "detail": "Tense with time marker (ago)"
 },
 {
  "id": "P10-W25",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Cognitive psychologists have ",
    "underline": false
   },
   {
    "text": "documented",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "many",
    "underline": true,
    "label": "B"
   },
   {
    "text": " memory distortions, ",
    "underline": false
   },
   {
    "text": "including",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the false memory ",
    "underline": false
   },
   {
    "text": "phenomenons",
    "underline": true,
    "label": "D"
   },
   {
    "text": " observed in laboratory word-list experiments.",
    "underline": false
   }
  ],
  "options": [
   "documented",
   "many",
   "including",
   "phenomenons"
  ],
  "answer": 3,
  "correction": "phenomenons → phenomena",
  "explanation": "Irregular plural: the plural of \"phenomenon\" is \"phenomena\", not \"phenomenons\".",
  "detail": "Irregular plural noun"
 },
 {
  "id": "P11-S01",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ the ancient Olympic Games were held in honor of Zeus is confirmed by inscriptions and temple remains excavated at Olympia in the nineteenth century.",
  "options": [
   "Because",
   "That",
   "The idea of",
   "What"
  ],
  "answer": 1,
  "explanation": "The sentence needs a noun clause as the subject of \"is confirmed\"; \"That\" introduces a complete clause used as a noun. \"What\" fails because the clause after it is already complete, and \"Because\" leaves the main verb with no subject.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P11-S02",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the late nineteenth century _______ standardized rules that allowed teams from different schools to compete against one another.",
  "options": [
   "American football adopted",
   "adopted American football",
   "American football did adopt",
   "did American football adopt"
  ],
  "answer": 3,
  "explanation": "A sentence that begins with \"Not until\" requires question-style inversion (auxiliary + subject + base verb), so \"did American football adopt\" is correct. \"American football did adopt\" keeps normal subject-first order, which is wrong after a negative opener.",
  "detail": "Inversion after negative expression"
 },
 {
  "id": "P11-S03",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "Basketball, which James Naismith invented in 1891 as an indoor activity for students at a Massachusetts training school, _______ peach baskets as goals.",
  "options": [
   "originally used",
   "originally using",
   "was originally used",
   "that originally used"
  ],
  "answer": 0,
  "explanation": "The subject \"Basketball\" needs a finite main verb, and \"originally used\" supplies it with \"peach baskets\" as its object. \"was originally used\" is passive and cannot take the object \"peach baskets\".",
  "detail": "Missing main verb"
 },
 {
  "id": "P11-S04",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "The modern marathon, _______ on the legend of a Greek messenger who ran from Marathon to Athens, was first contested at the 1896 Olympic Games.",
  "options": [
   "which based",
   "based",
   "it was based",
   "basing"
  ],
  "answer": 1,
  "explanation": "A past participle phrase (\"based on...\") reduces the clause \"which was based on...\" and modifies \"marathon\". \"which based\" is missing \"was\", and \"basing\" wrongly makes the marathon the doer of the action.",
  "detail": "Reduced adjective clause"
 },
 {
  "id": "P11-S05",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ chess was considered a pastime of the nobility in medieval Europe, it gradually spread to merchants and townspeople as printed books later made instruction more widely available.",
  "options": [
   "Despite",
   "Due to",
   "Although",
   "In spite of"
  ],
  "answer": 2,
  "explanation": "A full clause (subject \"chess\" + verb \"was considered\") must be introduced by a conjunction, so \"Although\" is correct. \"Despite\" and \"In spite of\" are prepositions and can only be followed by a noun phrase, not a clause.",
  "detail": "Adverb clause connector vs. preposition"
 },
 {
  "id": "P11-S06",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ the 1980 Moscow Games not been boycotted by dozens of nations, many athletes who had trained for years would have had a chance to compete for Olympic medals.",
  "options": [
   "If",
   "Were",
   "Had",
   "Should"
  ],
  "answer": 2,
  "explanation": "This is a past unreal conditional with \"if\" omitted, so the auxiliary \"Had\" moves before the subject: \"Had the Games not been boycotted.\" \"If\" would require \"had\" after the subject, and \"Were\" cannot combine with \"been boycotted\".",
  "detail": "Conditional inversion without \"if\""
 },
 {
  "id": "P11-S07",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "_______, the Tour de France was founded in 1903 as a publicity event to increase the sales of a sports newspaper.",
  "options": [
   "One of the oldest cycling races in existence",
   "It is one of the oldest cycling races in existence",
   "That it is one of the oldest cycling races",
   "Which is one of the oldest cycling races"
  ],
  "answer": 0,
  "explanation": "An appositive noun phrase placed before the subject renames \"the Tour de France\", so \"One of the oldest cycling races in existence\" fits. \"It is one of the oldest...\" is a full clause, which creates a comma splice.",
  "detail": "Appositive"
 },
 {
  "id": "P11-S08",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The more frequently gutta-percha golf balls were struck, _______ their surfaces became, which led players to notice that scuffed balls actually flew farther and more truly.",
  "options": [
   "rougher",
   "the rougher",
   "the roughest",
   "the more rougher"
  ],
  "answer": 1,
  "explanation": "The structure \"The more..., the -er...\" requires \"the\" plus a comparative in the second half, so \"the rougher\" is correct. \"rougher\" lacks \"the\", and \"the more rougher\" doubles the comparative.",
  "detail": "Double comparative (the more... the -er)"
 },
 {
  "id": "P11-S09",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "By the time the first Winter Olympics were organized in 1924, figure skating _______ in the Summer Games on two earlier occasions.",
  "options": [
   "had already contested",
   "has already been contested",
   "had already been contested",
   "was already contesting"
  ],
  "answer": 2,
  "explanation": "\"By the time\" + a past event calls for the past perfect, and figure skating is the thing contested, so the passive \"had already been contested\" is needed. \"had already contested\" is active, wrongly making the sport the competitor, and \"has already been contested\" uses the wrong tense.",
  "detail": "Passive voice with past perfect"
 },
 {
  "id": "P11-S10",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "Baseball in the early 1900s was played with _______ that home runs were rare and teams scored mostly through bunts, steals, and base hits.",
  "options": [
   "so a soft, heavily used ball",
   "a such soft, heavily used ball",
   "so soft, heavily used balls",
   "such a soft, heavily used ball"
  ],
  "answer": 3,
  "explanation": "Before a singular count noun with an article, the pattern is \"such a + adjective + noun ... that,\" so \"such a soft, heavily used ball\" is correct. \"So\" must come directly before the adjective (as in \"so soft a ball\"), so \"so a soft ...\" is wrong; \"so\" cannot modify a plain plural noun phrase, so \"so soft, heavily used balls\" is wrong; and \"a such\" reverses the required order.",
  "detail": "Such... that"
 },
 {
  "id": "P11-S11",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "Pierre de Coubertin insisted that the revived Olympic Games _______ in a different city every four years so that the movement would gain international support.",
  "options": [
   "be held",
   "are held",
   "were holding",
   "to be held"
  ],
  "answer": 0,
  "explanation": "After verbs of demand such as \"insisted that,\" standard written English uses the base-form subjunctive, so the passive form is \"be held.\" \"are held\" is an indicative present form, and \"to be held\" cannot serve as the verb of a that-clause.",
  "detail": "Subjunctive after \"insist\""
 },
 {
  "id": "P11-S12",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Abner Doubleday, _______ was long credited with inventing baseball in Cooperstown, New York, is now regarded by historians as having had little or no connection to the game.",
  "options": [
   "who he",
   "he",
   "whom",
   "who"
  ],
  "answer": 3,
  "explanation": "The relative pronoun is the subject of \"was long credited\" and refers to a person, so \"who\" is required. \"who he\" adds an unnecessary repeated subject, \"he\" turns the clause into a comma splice, and \"whom\" is the object form.",
  "detail": "Relative pronoun for a person"
 },
 {
  "id": "P11-S13",
  "part": "Part A: Structure",
  "topic": "Reduced Adverb Clauses",
  "question": "_______ in Britain during the 1870s, lawn tennis spread quickly to the United States, France, and other countries.",
  "options": [
   "Once popularized",
   "Once it popularized",
   "Once was popularized",
   "Once popularizing"
  ],
  "answer": 0,
  "explanation": "A reduced adverb clause uses \"Once\" + past participle when its understood subject (lawn tennis) receives the action, so \"Once popularized\" is correct. \"Once popularizing\" is active and wrongly makes tennis the doer, and \"Once was popularized\" lacks a subject.",
  "detail": "Reduced adverb clause (once + past participle)"
 },
 {
  "id": "P11-S14",
  "part": "Part A: Structure",
  "topic": "Parallel Structure",
  "question": "Early versions of football played at English public schools differed widely in the number of players allowed, the size of the field, and _______.",
  "options": [
   "whether or not was handling allowed",
   "they allowed the ball to be handled",
   "to allow handling of the ball",
   "the rules on handling the ball"
  ],
  "answer": 3,
  "explanation": "The series after \"in\" lists noun phrases (\"the number...\", \"the size...\"), so the third item must also be a noun phrase: \"the rules on handling the ball.\" \"to allow handling of the ball\" is an infinitive and cannot follow \"in\" or match the series.",
  "detail": "Parallel structure in a series"
 },
 {
  "id": "P11-S15",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "At the center of the ancient Roman Circus Maximus _______, a long barrier decorated with statues, shrines, and obelisks around which the chariots raced.",
  "options": [
   "where stood the spina",
   "stood the spina",
   "the spina standing",
   "did the spina stand"
  ],
  "answer": 1,
  "explanation": "After an introductory place expression, the verb may come before the subject, so \"stood the spina\" gives the sentence its main clause. \"where stood the spina\" turns it into a dependent clause with no main verb, and \"did the spina stand\" uses question inversion, which is not used after place expressions.",
  "detail": "Inversion after place expression"
 },
 {
  "id": "P11-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "earliest",
    "underline": true,
    "label": "A"
   },
   {
    "text": " rules of ice hockey, written down by students at McGill University in the 1870s, ",
    "underline": false
   },
   {
    "text": "was based",
    "underline": true,
    "label": "B"
   },
   {
    "text": " largely ",
    "underline": false
   },
   {
    "text": "on",
    "underline": true,
    "label": "C"
   },
   {
    "text": " those of field hockey ",
    "underline": false
   },
   {
    "text": "and",
    "underline": true,
    "label": "D"
   },
   {
    "text": " rugby.",
    "underline": false
   }
  ],
  "options": [
   "earliest",
   "was based",
   "on",
   "and"
  ],
  "answer": 1,
  "correction": "was based → were based",
  "explanation": "The subject is the plural \"rules,\" not \"ice hockey\" in the intervening phrase, so the verb must be \"were based,\" not \"was based.\"",
  "detail": "Subject-verb agreement"
 },
 {
  "id": "P11-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "When the Negro National League ",
    "underline": false
   },
   {
    "text": "was founded",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in 1920, ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "B"
   },
   {
    "text": " organizers hoped to give Black players a stable league of ",
    "underline": false
   },
   {
    "text": "his",
    "underline": true,
    "label": "C"
   },
   {
    "text": " own and ",
    "underline": false
   },
   {
    "text": "to keep",
    "underline": true,
    "label": "D"
   },
   {
    "text": " profits within Black communities.",
    "underline": false
   }
  ],
  "options": [
   "was founded",
   "its",
   "his",
   "to keep"
  ],
  "answer": 2,
  "correction": "his → their",
  "explanation": "The pronoun refers to the plural noun \"players,\" so it must be \"their,\" not the singular \"his.\"",
  "detail": "Pronoun-antecedent agreement"
 },
 {
  "id": "P11-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Go, an ancient board game ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "A"
   },
   {
    "text": " originated in China, ",
    "underline": false
   },
   {
    "text": "is",
    "underline": true,
    "label": "B"
   },
   {
    "text": " still ",
    "underline": false
   },
   {
    "text": "widely",
    "underline": true,
    "label": "C"
   },
   {
    "text": " played today, and its strategy is considered ",
    "underline": false
   },
   {
    "text": "extraordinary",
    "underline": true,
    "label": "D"
   },
   {
    "text": " deep by players and computer scientists alike.",
    "underline": false
   }
  ],
  "options": [
   "that",
   "is",
   "widely",
   "extraordinary"
  ],
  "answer": 3,
  "correction": "extraordinary → extraordinarily",
  "explanation": "A word that modifies the adjective \"deep\" must be an adverb, so \"extraordinary\" should be \"extraordinarily.\"",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P11-W04",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "One of the oldest ",
    "underline": false
   },
   {
    "text": "sport",
    "underline": true,
    "label": "A"
   },
   {
    "text": " still played in North America, lacrosse ",
    "underline": false
   },
   {
    "text": "was adapted",
    "underline": true,
    "label": "B"
   },
   {
    "text": " from a game that many Indigenous nations ",
    "underline": false
   },
   {
    "text": "had played",
    "underline": true,
    "label": "C"
   },
   {
    "text": " for centuries ",
    "underline": false
   },
   {
    "text": "before",
    "underline": true,
    "label": "D"
   },
   {
    "text": " European contact.",
    "underline": false
   }
  ],
  "options": [
   "sport",
   "was adapted",
   "had played",
   "before"
  ],
  "answer": 0,
  "correction": "sport → sports",
  "explanation": "\"One of the\" must be followed by a plural noun, so \"sport\" should be \"sports.\"",
  "detail": "Plural noun after \"one of the\""
 },
 {
  "id": "P11-W05",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "The amount of",
    "underline": true,
    "label": "A"
   },
   {
    "text": " franchises in the National Football League ",
    "underline": false
   },
   {
    "text": "has increased",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "considerably",
    "underline": true,
    "label": "C"
   },
   {
    "text": " since the 1960s, reaching thirty-two ",
    "underline": false
   },
   {
    "text": "after",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the Houston Texans joined in 2002.",
    "underline": false
   }
  ],
  "options": [
   "The amount of",
   "has increased",
   "considerably",
   "after"
  ],
  "answer": 0,
  "correction": "The amount of → The number of",
  "explanation": "\"Franchises\" is a countable plural noun, so it takes \"the number of\"; \"the amount of\" is used only with uncountable nouns.",
  "detail": "Countable vs. uncountable (amount/number)"
 },
 {
  "id": "P11-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Walter Camp's ",
    "underline": false
   },
   {
    "text": "introduction",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the system of downs in 1882 ",
    "underline": false
   },
   {
    "text": "was",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a turning point, since without it American football ",
    "underline": false
   },
   {
    "text": "might",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "have remain",
    "underline": true,
    "label": "D"
   },
   {
    "text": " little more than a variant of rugby.",
    "underline": false
   }
  ],
  "options": [
   "introduction",
   "was",
   "might",
   "have remain"
  ],
  "answer": 3,
  "correction": "have remain → have remained",
  "explanation": "After a modal, \"have\" must be followed by a past participle, so \"have remain\" should be \"have remained.\"",
  "detail": "Verb form after modal + have"
 },
 {
  "id": "P11-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Gertrude Ederle, ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "A"
   },
   {
    "text": " became ",
    "underline": false
   },
   {
    "text": "the first",
    "underline": true,
    "label": "B"
   },
   {
    "text": " woman to swim the English Channel in 1926, ",
    "underline": false
   },
   {
    "text": "completed",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the crossing faster than any of the men who ",
    "underline": false
   },
   {
    "text": "had swam",
    "underline": true,
    "label": "D"
   },
   {
    "text": " it before her.",
    "underline": false
   }
  ],
  "options": [
   "who",
   "the first",
   "completed",
   "had swam"
  ],
  "answer": 3,
  "correction": "had swam → had swum",
  "explanation": "The past perfect needs the past participle of \"swim,\" which is \"swum\"; \"swam\" is the simple past form.",
  "detail": "Irregular past participle"
 },
 {
  "id": "P11-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "The 1896 Olympic marathon ",
    "underline": false
   },
   {
    "text": "ended",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in ",
    "underline": false
   },
   {
    "text": "a",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "thrilled",
    "underline": true,
    "label": "C"
   },
   {
    "text": " victory for the host nation, as spectators ",
    "underline": false
   },
   {
    "text": "cheered",
    "underline": true,
    "label": "D"
   },
   {
    "text": " wildly when Spyridon Louis, a water carrier from a village near Athens, entered the stadium in first place.",
    "underline": false
   }
  ],
  "options": [
   "ended",
   "a",
   "thrilled",
   "cheered"
  ],
  "answer": 2,
  "correction": "thrilled → thrilling",
  "explanation": "A victory causes excitement in others, so the active-meaning adjective \"thrilling\" is needed; \"thrilled\" describes a person who feels the emotion.",
  "detail": "Present vs. past participle adjective"
 },
 {
  "id": "P11-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "In the early 1900s, several college presidents ",
    "underline": false
   },
   {
    "text": "threatened",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "to abolish",
    "underline": true,
    "label": "B"
   },
   {
    "text": " football unless officials agreed ",
    "underline": false
   },
   {
    "text": "changing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the rules to reduce ",
    "underline": false
   },
   {
    "text": "the number of",
    "underline": true,
    "label": "D"
   },
   {
    "text": " serious injuries.",
    "underline": false
   }
  ],
  "options": [
   "threatened",
   "to abolish",
   "changing",
   "the number of"
  ],
  "answer": 2,
  "correction": "changing → to change",
  "explanation": "The verb \"agree\" is followed by an infinitive, not a gerund, so \"agreed changing\" should be \"agreed to change.\"",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P11-W10",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "popular",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of miniature golf ",
    "underline": false
   },
   {
    "text": "grew",
    "underline": true,
    "label": "B"
   },
   {
    "text": " so rapidly in the late 1920s that thousands of courses ",
    "underline": false
   },
   {
    "text": "were built",
    "underline": true,
    "label": "C"
   },
   {
    "text": " across the United States ",
    "underline": false
   },
   {
    "text": "within",
    "underline": true,
    "label": "D"
   },
   {
    "text": " just a few years.",
    "underline": false
   }
  ],
  "options": [
   "popular",
   "grew",
   "were built",
   "within"
  ],
  "answer": 0,
  "correction": "popular → popularity",
  "explanation": "The subject position after \"The\" and before \"of\" requires a noun, so the adjective \"popular\" should be the noun \"popularity.\"",
  "detail": "Word form (noun vs. adjective)"
 },
 {
  "id": "P11-W11",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "The sport of badminton ",
    "underline": false
   },
   {
    "text": "owes",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "B"
   },
   {
    "text": " name to Badminton House, an English country estate ",
    "underline": false
   },
   {
    "text": "where",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the game ",
    "underline": false
   },
   {
    "text": "became",
    "underline": true,
    "label": "D"
   },
   {
    "text": " fashionable among guests in the 1860s and 1870s.",
    "underline": false
   }
  ],
  "options": [
   "owes",
   "their",
   "where",
   "became"
  ],
  "answer": 1,
  "correction": "their → its",
  "explanation": "The possessive refers to the singular noun \"sport,\" so it must be \"its,\" not the plural \"their.\"",
  "detail": "Pronoun form (its/their)"
 },
 {
  "id": "P11-W12",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Of all the contests at the ancient Olympic Games, the four-horse chariot race ",
    "underline": false
   },
   {
    "text": "was",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "perhaps the most",
    "underline": true,
    "label": "B"
   },
   {
    "text": " prestigious, ",
    "underline": false
   },
   {
    "text": "because",
    "underline": true,
    "label": "C"
   },
   {
    "text": " it could be entered only by the ",
    "underline": false
   },
   {
    "text": "most wealthiest",
    "underline": true,
    "label": "D"
   },
   {
    "text": " citizens and rulers.",
    "underline": false
   }
  ],
  "options": [
   "was",
   "perhaps the most",
   "because",
   "most wealthiest"
  ],
  "answer": 3,
  "correction": "most wealthiest → wealthiest",
  "explanation": "\"Wealthiest\" is already a superlative, so adding \"most\" creates a double superlative; it should be simply \"wealthiest.\"",
  "detail": "Superlative form"
 },
 {
  "id": "P11-W13",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "Table tennis, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " began as ",
    "underline": false
   },
   {
    "text": "a",
    "underline": true,
    "label": "B"
   },
   {
    "text": " after-dinner amusement among the upper classes in England ",
    "underline": false
   },
   {
    "text": "during",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the 1880s, ",
    "underline": false
   },
   {
    "text": "later",
    "underline": true,
    "label": "D"
   },
   {
    "text": " developed into a fast-paced Olympic sport.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "a",
   "during",
   "later"
  ],
  "answer": 1,
  "correction": "a → an",
  "explanation": "The indefinite article before a word beginning with a vowel sound (\"after-dinner\") must be \"an,\" not \"a.\"",
  "detail": "Article (a/an)"
 },
 {
  "id": "P11-W14",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Cycling grew ",
    "underline": false
   },
   {
    "text": "enormously",
    "underline": true,
    "label": "A"
   },
   {
    "text": " popular in the 1890s, when professional riders took part ",
    "underline": false
   },
   {
    "text": "on",
    "underline": true,
    "label": "B"
   },
   {
    "text": " grueling six-day races ",
    "underline": false
   },
   {
    "text": "held",
    "underline": true,
    "label": "C"
   },
   {
    "text": " inside crowded arenas ",
    "underline": false
   },
   {
    "text": "such as",
    "underline": true,
    "label": "D"
   },
   {
    "text": " Madison Square Garden.",
    "underline": false
   }
  ],
  "options": [
   "enormously",
   "on",
   "held",
   "such as"
  ],
  "answer": 1,
  "correction": "on → in",
  "explanation": "The fixed expression is \"take part in,\" so \"took part on\" should be \"took part in.\"",
  "detail": "Preposition in a fixed expression"
 },
 {
  "id": "P11-W15",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "In the 1920s, the ",
    "underline": false
   },
   {
    "text": "immense",
    "underline": true,
    "label": "A"
   },
   {
    "text": " popularity of Babe Ruth ",
    "underline": false
   },
   {
    "text": "helped",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the New York Yankees ",
    "underline": false
   },
   {
    "text": "to build",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a new stadium and ",
    "underline": false
   },
   {
    "text": "rise",
    "underline": true,
    "label": "D"
   },
   {
    "text": " ticket revenue to record levels.",
    "underline": false
   }
  ],
  "options": [
   "immense",
   "helped",
   "to build",
   "rise"
  ],
  "answer": 3,
  "correction": "rise → raise",
  "explanation": "\"Rise\" is intransitive and cannot take an object; with the object \"ticket revenue,\" the transitive verb \"raise\" is required.",
  "detail": "Word choice (rise/raise)"
 },
 {
  "id": "P11-W16",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "The forward pass ",
    "underline": false
   },
   {
    "text": "was legalized",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in American football in 1906, and the reason ",
    "underline": false
   },
   {
    "text": "was because",
    "underline": true,
    "label": "B"
   },
   {
    "text": " reformers hoped ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "C"
   },
   {
    "text": " spreading play across the field would ",
    "underline": false
   },
   {
    "text": "reduce",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the violent mass formations of the era.",
    "underline": false
   }
  ],
  "options": [
   "was legalized",
   "was because",
   "that",
   "reduce"
  ],
  "answer": 1,
  "correction": "was because → was that",
  "explanation": "In formal written English, \"the reason ... was because\" is considered redundant, since \"reason\" already expresses cause; use \"the reason was that.\"",
  "detail": "Redundancy (the reason... because)"
 },
 {
  "id": "P11-W17",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Because Naismith's original thirteen rules ",
    "underline": false
   },
   {
    "text": "did not permit",
    "underline": true,
    "label": "A"
   },
   {
    "text": " running with the ball, a player ",
    "underline": false
   },
   {
    "text": "in possession",
    "underline": true,
    "label": "B"
   },
   {
    "text": " had ",
    "underline": false
   },
   {
    "text": "scarcely no",
    "underline": true,
    "label": "C"
   },
   {
    "text": " choice ",
    "underline": false
   },
   {
    "text": "but",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to pass or shoot from the spot where the ball was caught.",
    "underline": false
   }
  ],
  "options": [
   "did not permit",
   "in possession",
   "scarcely no",
   "but"
  ],
  "answer": 2,
  "correction": "scarcely no → scarcely any",
  "explanation": "\"Scarcely\" is already negative, so combining it with \"no\" creates a double negative; it should be \"scarcely any.\"",
  "detail": "Double negative"
 },
 {
  "id": "P11-W18",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "The Wimbledon Championships ",
    "underline": false
   },
   {
    "text": "are held",
    "underline": true,
    "label": "A"
   },
   {
    "text": " at the All England Club since 1877, making ",
    "underline": false
   },
   {
    "text": "them",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the oldest tennis tournament ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the world ",
    "underline": false
   },
   {
    "text": "still",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in existence.",
    "underline": false
   }
  ],
  "options": [
   "are held",
   "them",
   "in",
   "still"
  ],
  "answer": 0,
  "correction": "are held → have been held",
  "explanation": "An action continuing from a past point (\"since 1877\") to now requires the present perfect, so \"are held\" should be \"have been held.\"",
  "detail": "Tense with time marker (since)"
 },
 {
  "id": "P11-W19",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Jim Thorpe, ",
    "underline": false
   },
   {
    "text": "whose",
    "underline": true,
    "label": "A"
   },
   {
    "text": " performance at the 1912 Stockholm Olympics ",
    "underline": false
   },
   {
    "text": "astonished",
    "underline": true,
    "label": "B"
   },
   {
    "text": " observers, later ",
    "underline": false
   },
   {
    "text": "competed",
    "underline": true,
    "label": "C"
   },
   {
    "text": " in professional football and baseball, two sports ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "D"
   },
   {
    "text": " rewarded speed and strength.",
    "underline": false
   }
  ],
  "options": [
   "whose",
   "astonished",
   "competed",
   "who"
  ],
  "answer": 3,
  "correction": "who → that",
  "explanation": "The relative pronoun refers to \"sports,\" which are things, so it must be \"that\" or \"which,\" not \"who.\"",
  "detail": "Relative pronoun misuse"
 },
 {
  "id": "P11-W20",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Early figure skating judges ",
    "underline": false
   },
   {
    "text": "evaluated",
    "underline": true,
    "label": "A"
   },
   {
    "text": " competitors on ",
    "underline": false
   },
   {
    "text": "several",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "criterion",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", ",
    "underline": false
   },
   {
    "text": "including",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the precision of the compulsory figures traced on the ice.",
    "underline": false
   }
  ],
  "options": [
   "evaluated",
   "several",
   "criterion",
   "including"
  ],
  "answer": 2,
  "correction": "criterion → criteria",
  "explanation": "\"Several\" requires a plural noun, and the plural of \"criterion\" is \"criteria.\"",
  "detail": "Irregular plural (criteria)"
 },
 {
  "id": "P11-W21",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Another",
    "underline": true,
    "label": "A"
   },
   {
    "text": " bat-and-ball games, ",
    "underline": false
   },
   {
    "text": "such as",
    "underline": true,
    "label": "B"
   },
   {
    "text": " rounders and town ball, ",
    "underline": false
   },
   {
    "text": "were played",
    "underline": true,
    "label": "C"
   },
   {
    "text": " in England and the early United States ",
    "underline": false
   },
   {
    "text": "long before",
    "underline": true,
    "label": "D"
   },
   {
    "text": " baseball's rules were formalized in the 1840s.",
    "underline": false
   }
  ],
  "options": [
   "Another",
   "such as",
   "were played",
   "long before"
  ],
  "answer": 0,
  "correction": "Another → Other",
  "explanation": "\"Another\" is used only with a singular noun; before the plural \"games,\" the correct word is \"Other.\"",
  "detail": "Word choice (other/another)"
 },
 {
  "id": "P11-W22",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "Pierre de Coubertin hoped that the modern Olympics would ",
    "underline": false
   },
   {
    "text": "promote",
    "underline": true,
    "label": "A"
   },
   {
    "text": " international understanding, ",
    "underline": false
   },
   {
    "text": "encourage",
    "underline": true,
    "label": "B"
   },
   {
    "text": " physical fitness among young people, and ",
    "underline": false
   },
   {
    "text": "the revival of",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the ideals of ancient Greece ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "D"
   },
   {
    "text": " modern form.",
    "underline": false
   }
  ],
  "options": [
   "promote",
   "encourage",
   "the revival of",
   "in"
  ],
  "answer": 2,
  "correction": "the revival of → revive",
  "explanation": "The items after \"would\" are parallel base verbs (\"promote,\" \"encourage\"), so the noun phrase \"the revival of\" should be the verb \"revive.\"",
  "detail": "Parallel structure"
 },
 {
  "id": "P11-W23",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The remarkable popularity of inexpensive home games ",
    "underline": false
   },
   {
    "text": "such as",
    "underline": true,
    "label": "A"
   },
   {
    "text": " jigsaw puzzles and Monopoly during the Great Depression ",
    "underline": false
   },
   {
    "text": "were",
    "underline": true,
    "label": "B"
   },
   {
    "text": " largely a result of ",
    "underline": false
   },
   {
    "text": "families'",
    "underline": true,
    "label": "C"
   },
   {
    "text": " need for cheap ",
    "underline": false
   },
   {
    "text": "entertainment",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "such as",
   "were",
   "families'",
   "entertainment"
  ],
  "answer": 1,
  "correction": "were → was",
  "explanation": "The subject is the singular noun \"popularity,\" not the plural nouns in the intervening phrases, so the verb must be \"was.\"",
  "detail": "Subject-verb agreement"
 },
 {
  "id": "P11-W24",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Much",
    "underline": true,
    "label": "A"
   },
   {
    "text": " small towns in Ohio and Pennsylvania ",
    "underline": false
   },
   {
    "text": "fielded",
    "underline": true,
    "label": "B"
   },
   {
    "text": " professional football teams in the early 1900s, ",
    "underline": false
   },
   {
    "text": "long before",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the league ",
    "underline": false
   },
   {
    "text": "that became",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the NFL was organized in 1920.",
    "underline": false
   }
  ],
  "options": [
   "Much",
   "fielded",
   "long before",
   "that became"
  ],
  "answer": 0,
  "correction": "Much → Many",
  "explanation": "\"Towns\" is a countable plural noun, so it takes \"many\"; \"much\" is used only with uncountable nouns.",
  "detail": "Countable vs. uncountable (much/many)"
 },
 {
  "id": "P11-W25",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The Mesoamerican ball game, ",
    "underline": false
   },
   {
    "text": "played",
    "underline": true,
    "label": "A"
   },
   {
    "text": " with a solid rubber ball, held ",
    "underline": false
   },
   {
    "text": "deep",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "religion",
    "underline": true,
    "label": "C"
   },
   {
    "text": " significance for the Maya, ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "D"
   },
   {
    "text": " connected it with stories of creation and the underworld.",
    "underline": false
   }
  ],
  "options": [
   "played",
   "deep",
   "religion",
   "who"
  ],
  "answer": 2,
  "correction": "religion → religious",
  "explanation": "A word modifying the noun \"significance\" must be an adjective, so the noun \"religion\" should be \"religious.\"",
  "detail": "Word form (noun vs. adjective)"
 },
 {
  "id": "P12-S01",
  "part": "Part A: Structure",
  "topic": "Missing Subject / Subject + Verb",
  "question": "Although many people associate investigative journalism with the Watergate era, _______ muckraking reporters exposing corporate abuses and political corruption more than half a century earlier.",
  "options": [
   "there were",
   "were there",
   "there being",
   "having been"
  ],
  "answer": 0,
  "explanation": "The main clause after the adverb clause needs a subject and a finite verb, and \"there were\" supplies both. \"were there\" uses question word order in a statement, while \"there being\" and \"having been\" contain no finite verb.",
  "detail": "Missing subject and verb"
 },
 {
  "id": "P12-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ the relatively high cost of early receivers, the number of American households owning a television set grew remarkably quickly during the 1950s.",
  "options": [
   "Although",
   "Even though",
   "Despite",
   "In spite"
  ],
  "answer": 2,
  "explanation": "The blank is followed by a noun phrase, not a clause, so a preposition is required: \"Despite\". \"Although\" and \"Even though\" must introduce a clause with a subject and verb, and \"In spite\" is incomplete without \"of\".",
  "detail": "Preposition vs. adverb-clause connector"
 },
 {
  "id": "P12-S03",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "The Associated Press, _______ by several New York newspapers in the 1840s to share the expense of gathering news, eventually became one of the largest news agencies in the world.",
  "options": [
   "was founded",
   "founded",
   "which founded",
   "it was founded"
  ],
  "answer": 1,
  "explanation": "The phrase between the commas is a reduced relative clause (\"which was founded\"), so the past participle \"founded\" is correct. \"which founded\" is active and leaves \"by several New York newspapers\" without a logical role, and \"was founded\" or \"it was founded\" would create a second main verb.",
  "detail": "Reduced adjective clause (past participle)"
 },
 {
  "id": "P12-S04",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the invention of the telegraph _______ able to transmit reports from distant battlefields to their editors within hours rather than weeks.",
  "options": [
   "newspaper correspondents were",
   "were newspaper correspondents",
   "newspaper correspondents being",
   "did newspaper correspondents"
  ],
  "answer": 1,
  "explanation": "A sentence that begins with \"Not until\" requires question-style inversion in the main clause, so \"were newspaper correspondents\" is correct. \"newspaper correspondents were\" is not inverted, and \"did newspaper correspondents\" cannot be followed by the adjective \"able\".",
  "detail": "Inversion after \"Not until\""
 },
 {
  "id": "P12-S05",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ a particular event is considered newsworthy often depends on its timeliness, its proximity to the audience, and the prominence of the people involved.",
  "options": [
   "What",
   "Whether is",
   "It is whether",
   "Whether"
  ],
  "answer": 3,
  "explanation": "The subject of \"depends\" is a noun clause, and \"Whether\" correctly introduces a yes/no noun clause. \"What\" cannot introduce a clause that already has a complete subject and complement, and \"It is whether\" adds an extra subject and verb.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P12-S06",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ the two reporters not promised to protect the identity of their confidential informant, the details of the scandal might never have reached the public.",
  "options": [
   "Had",
   "If",
   "Have",
   "Should"
  ],
  "answer": 0,
  "explanation": "This is a past unreal conditional with the \"if\" omitted, so the auxiliary \"Had\" is inverted before the subject: \"Had the two reporters not promised\". \"If\" would need \"had\" after the subject, and \"Should\" must be followed by a base verb, not \"promised\".",
  "detail": "Conditional inversion without \"if\""
 },
 {
  "id": "P12-S07",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the late twentieth century, many local newspapers _______ by large media corporations, a trend that critics say has reduced coverage of community affairs.",
  "options": [
   "have purchased",
   "were purchasing",
   "had been purchased",
   "have been purchased"
  ],
  "answer": 3,
  "explanation": "The newspapers receive the action (\"by large media corporations\"), and \"Since\" requires the present perfect, so the passive \"have been purchased\" is correct. \"have purchased\" is active, and \"had been purchased\" is past perfect, which does not fit a period continuing to the present.",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P12-S08",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "_______ a news outlet relies on anonymous sources, the more difficult it becomes for readers to judge the reliability of its reporting.",
  "options": [
   "The more heavily",
   "More heavily",
   "The heavier",
   "The more heavy"
  ],
  "answer": 0,
  "explanation": "The parallel comparative \"the more ..., the more ...\" needs \"the\" in both halves, and the verb \"relies\" must be modified by an adverb: \"The more heavily\". \"The heavier\" and \"The more heavy\" use adjectives, and \"More heavily\" lacks \"the\".",
  "detail": "Double comparative (the more ... the more)"
 },
 {
  "id": "P12-S09",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "Edward R. Murrow, _______, became widely known for his live radio reports from London during the German bombing raids of the Second World War.",
  "options": [
   "was a correspondent for CBS",
   "he was a correspondent for CBS",
   "a correspondent for CBS",
   "whom a correspondent for CBS"
  ],
  "answer": 2,
  "explanation": "A noun phrase between commas can rename the subject as an appositive, so \"a correspondent for CBS\" is correct. \"he was a correspondent for CBS\" and \"was a correspondent for CBS\" add an extra clause or verb, and \"whom\" has no verb to complete its clause.",
  "detail": "Appositive"
 },
 {
  "id": "P12-S10",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "Orson Welles's 1938 radio adaptation of The War of the Worlds was _______ that some listeners reportedly believed an actual Martian invasion was under way.",
  "options": [
   "so a realistic drama",
   "such realistic a drama",
   "a so realistic drama",
   "such a realistic drama"
  ],
  "answer": 3,
  "explanation": "Before a singular countable noun phrase, the result structure is \"such a + adjective + noun + that\": \"such a realistic drama\". \"so\" cannot be placed directly before \"a\", and \"such realistic a drama\" puts the article in the wrong position.",
  "detail": "Such ... that"
 },
 {
  "id": "P12-S11",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "Most codes of journalistic ethics state that it is essential that a reporter _______ any personal or financial interest that could compromise the fairness of a story.",
  "options": [
   "disclose",
   "discloses",
   "will disclose",
   "disclosing"
  ],
  "answer": 0,
  "explanation": "After \"it is essential that\", standard written American English uses the subjunctive base form, so \"disclose\" is correct even with a singular subject. \"discloses\" and \"will disclose\" are indicative forms, and \"disclosing\" is not a finite verb.",
  "detail": "Subjunctive after \"essential that\""
 },
 {
  "id": "P12-S12",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "_______ the so-called penny press of the 1830s that first made daily newspapers affordable to ordinary working people in large American cities.",
  "options": [
   "It was in",
   "It was",
   "That it was",
   "It being"
  ],
  "answer": 1,
  "explanation": "This is a cleft sentence that emphasizes a noun: \"It was + noun + that + verb\". \"It was in\" turns the noun into a prepositional phrase, leaving \"made\" without a subject, and \"It being\" has no finite verb.",
  "detail": "Cleft sentence (It was ... that)"
 },
 {
  "id": "P12-S13",
  "part": "Part A: Structure",
  "topic": "Reduced Adverb Clauses",
  "question": "Once _______ by an editor, a news article is usually sent to a copy desk, where it is checked for accuracy, style, and length before publication.",
  "options": [
   "approving",
   "it approved",
   "approved",
   "has approved"
  ],
  "answer": 2,
  "explanation": "\"Once approved\" is a reduced form of \"Once it is approved\"; the article receives the action, so the past participle is required. \"approving\" is active and does not fit \"by an editor\", and \"it approved\" and \"has approved\" are active forms.",
  "detail": "Reduced adverb clause (Once + past participle)"
 },
 {
  "id": "P12-S14",
  "part": "Part A: Structure",
  "topic": "Parallel Structure",
  "question": "A successful radio news anchor must be able to read copy smoothly, adjust quickly to breaking developments, and _______ calm when technical problems interrupt a live broadcast.",
  "options": [
   "remaining",
   "to be remained",
   "remain",
   "remains"
  ],
  "answer": 2,
  "explanation": "The series after \"be able to\" consists of base verbs (\"read\", \"adjust\"), so the third item must be \"remain\". \"remaining\" breaks the parallel pattern, and \"remains\" is a finite form that cannot follow \"to\".",
  "detail": "Parallel structure in a series"
 },
 {
  "id": "P12-S15",
  "part": "Part A: Structure",
  "topic": "Participial Phrases",
  "question": "Working under tight deadlines and often in dangerous conditions, _______ to verify every detail before filing their reports.",
  "options": [
   "the need of war correspondents is",
   "war correspondents must still try",
   "it is still necessary for war correspondents",
   "there is still pressure on war correspondents"
  ],
  "answer": 1,
  "explanation": "The subject of the main clause must be the people doing the \"working\", so \"war correspondents must still try\" is correct. \"it is still necessary for war correspondents\" and the other options make \"it\", \"there\", or \"the need\" the subject, which creates a dangling modifier.",
  "detail": "Introductory participial phrase (correct agent)"
 },
 {
  "id": "P12-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The number of daily newspapers ",
    "underline": false
   },
   {
    "text": "published",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in the United States ",
    "underline": false
   },
   {
    "text": "have declined",
    "underline": true,
    "label": "B"
   },
   {
    "text": " steadily ",
    "underline": false
   },
   {
    "text": "since",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the middle of the twentieth century, ",
    "underline": false
   },
   {
    "text": "largely because of",
    "underline": true,
    "label": "D"
   },
   {
    "text": " competition from broadcast media.",
    "underline": false
   }
  ],
  "options": [
   "published",
   "have declined",
   "since",
   "largely because of"
  ],
  "answer": 1,
  "correction": "have declined → has declined",
  "explanation": "The subject is the singular \"The number\", not \"newspapers\", which is inside a prepositional phrase. The verb must be singular: \"has declined\".",
  "detail": "Subject–verb agreement"
 },
 {
  "id": "P12-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Early radio networks ",
    "underline": false
   },
   {
    "text": "such as",
    "underline": true,
    "label": "A"
   },
   {
    "text": " NBC and CBS sold advertising time ",
    "underline": false
   },
   {
    "text": "to sponsors",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", who often produced entire programs and placed ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "C"
   },
   {
    "text": " brand names ",
    "underline": false
   },
   {
    "text": "directly",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in the titles of the shows.",
    "underline": false
   }
  ],
  "options": [
   "such as",
   "to sponsors",
   "its",
   "directly"
  ],
  "answer": 2,
  "correction": "its → their",
  "explanation": "The pronoun refers to \"sponsors\" (through \"who\"), which is plural. The singular \"its\" must be changed to the plural \"their\".",
  "detail": "Pronoun–antecedent agreement"
 },
 {
  "id": "P12-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Satellite technology ",
    "underline": false
   },
   {
    "text": "allowed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " television networks ",
    "underline": false
   },
   {
    "text": "to broadcast",
    "underline": true,
    "label": "B"
   },
   {
    "text": " events live from distant continents, making international news seem ",
    "underline": false
   },
   {
    "text": "considerable",
    "underline": true,
    "label": "C"
   },
   {
    "text": " more immediate to ",
    "underline": false
   },
   {
    "text": "ordinary viewers",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "allowed",
   "to broadcast",
   "considerable",
   "ordinary viewers"
  ],
  "answer": 2,
  "correction": "considerable → considerably",
  "explanation": "A word that modifies the comparative adjective \"more immediate\" must be an adverb. The adjective \"considerable\" should be \"considerably\".",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P12-W04",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "rapid",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "grow",
    "underline": true,
    "label": "B"
   },
   {
    "text": " of online news sites ",
    "underline": false
   },
   {
    "text": "has forced",
    "underline": true,
    "label": "C"
   },
   {
    "text": " many traditional newspapers to reduce their print editions and invest ",
    "underline": false
   },
   {
    "text": "heavily",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in digital subscriptions.",
    "underline": false
   }
  ],
  "options": [
   "rapid",
   "grow",
   "has forced",
   "heavily"
  ],
  "answer": 1,
  "correction": "grow → growth",
  "explanation": "After the article \"The\" and the adjective \"rapid\", a noun is required as the subject. The verb \"grow\" must be replaced by the noun \"growth\".",
  "detail": "Word form (noun vs. verb)"
 },
 {
  "id": "P12-W05",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Walter Cronkite, one of the ",
    "underline": false
   },
   {
    "text": "most trusted",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "anchorman",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in American television history, ",
    "underline": false
   },
   {
    "text": "delivered",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the evening news on CBS for ",
    "underline": false
   },
   {
    "text": "nearly",
    "underline": true,
    "label": "D"
   },
   {
    "text": " two decades.",
    "underline": false
   }
  ],
  "options": [
   "most trusted",
   "anchorman",
   "delivered",
   "nearly"
  ],
  "answer": 1,
  "correction": "anchorman → anchormen",
  "explanation": "The expression \"one of the\" must be followed by a plural noun. The singular \"anchorman\" should be the plural \"anchormen\".",
  "detail": "Plural noun after \"one of the\""
 },
 {
  "id": "P12-W06",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Less",
    "underline": true,
    "label": "A"
   },
   {
    "text": " newspapers ",
    "underline": false
   },
   {
    "text": "are delivered",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to homes today ",
    "underline": false
   },
   {
    "text": "than",
    "underline": true,
    "label": "C"
   },
   {
    "text": " in the 1980s, as many readers now ",
    "underline": false
   },
   {
    "text": "prefer to get",
    "underline": true,
    "label": "D"
   },
   {
    "text": " their news from websites and mobile applications.",
    "underline": false
   }
  ],
  "options": [
   "Less",
   "are delivered",
   "than",
   "prefer to get"
  ],
  "answer": 0,
  "correction": "Less → Fewer",
  "explanation": "\"Newspapers\" is a plural countable noun, so it takes \"fewer\", not \"less\", which is used with uncountable nouns.",
  "detail": "Countable vs. uncountable (less/fewer)"
 },
 {
  "id": "P12-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Under the fairness doctrine, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the Federal Communications Commission ",
    "underline": false
   },
   {
    "text": "enforced",
    "underline": true,
    "label": "B"
   },
   {
    "text": " for several decades, broadcasters were required to cover controversial issues of public importance and could not ",
    "underline": false
   },
   {
    "text": "ignored",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "contrasting",
    "underline": true,
    "label": "D"
   },
   {
    "text": " viewpoints on those issues.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "enforced",
   "ignored",
   "contrasting"
  ],
  "answer": 2,
  "correction": "ignored → ignore",
  "explanation": "A modal such as \"could\" (here \"could not\") must be followed by the base form of the verb. \"ignored\" should be \"ignore\".",
  "detail": "Verb form after a modal"
 },
 {
  "id": "P12-W08",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Many ",
    "underline": false
   },
   {
    "text": "early",
    "underline": true,
    "label": "A"
   },
   {
    "text": " radio dramas were ",
    "underline": false
   },
   {
    "text": "wrote",
    "underline": true,
    "label": "B"
   },
   {
    "text": " by playwrights who ",
    "underline": false
   },
   {
    "text": "had previously worked",
    "underline": true,
    "label": "C"
   },
   {
    "text": " for the stage, and they relied ",
    "underline": false
   },
   {
    "text": "heavily",
    "underline": true,
    "label": "D"
   },
   {
    "text": " on sound effects to create a sense of place.",
    "underline": false
   }
  ],
  "options": [
   "early",
   "wrote",
   "had previously worked",
   "heavily"
  ],
  "answer": 1,
  "correction": "wrote → written",
  "explanation": "The passive voice requires \"be\" + past participle. The past participle of \"write\" is \"written\", not the simple past \"wrote\".",
  "detail": "Irregular past participle"
 },
 {
  "id": "P12-W09",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Audiences ",
    "underline": false
   },
   {
    "text": "in the 1930s",
    "underline": true,
    "label": "A"
   },
   {
    "text": " found President Franklin Roosevelt's radio fireside chats ",
    "underline": false
   },
   {
    "text": "reassuring",
    "underline": true,
    "label": "B"
   },
   {
    "text": " because he spoke in a calm, ",
    "underline": false
   },
   {
    "text": "conversational",
    "underline": true,
    "label": "C"
   },
   {
    "text": " tone that made complicated economic policies seem less ",
    "underline": false
   },
   {
    "text": "frightened",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "in the 1930s",
   "reassuring",
   "conversational",
   "frightened"
  ],
  "answer": 3,
  "correction": "frightened → frightening",
  "explanation": "The policies cause fear in listeners rather than feel fear themselves, so the present participle adjective is needed. \"frightened\" should be \"frightening\".",
  "detail": "Present vs. past participle adjective"
 },
 {
  "id": "P12-W10",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "After ",
    "underline": false
   },
   {
    "text": "several weeks",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of investigation, the editors of the newspaper ",
    "underline": false
   },
   {
    "text": "finally",
    "underline": true,
    "label": "B"
   },
   {
    "text": " agreed ",
    "underline": false
   },
   {
    "text": "publishing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the leaked documents, which their reporters ",
    "underline": false
   },
   {
    "text": "had verified",
    "underline": true,
    "label": "D"
   },
   {
    "text": " with two independent sources.",
    "underline": false
   }
  ],
  "options": [
   "several weeks",
   "finally",
   "publishing",
   "had verified"
  ],
  "answer": 2,
  "correction": "publishing → to publish",
  "explanation": "The verb \"agree\" is followed by an infinitive, not a gerund. \"agreed publishing\" should be \"agreed to publish\".",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P12-W11",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "Critics complained that early television newscasts relied too heavily on dramatic film footage, ",
    "underline": false
   },
   {
    "text": "neglect",
    "underline": true,
    "label": "A"
   },
   {
    "text": " complicated policy issues, and ",
    "underline": false
   },
   {
    "text": "treated",
    "underline": true,
    "label": "B"
   },
   {
    "text": " political ",
    "underline": false
   },
   {
    "text": "campaigns",
    "underline": true,
    "label": "C"
   },
   {
    "text": " as ",
    "underline": false
   },
   {
    "text": "a form of",
    "underline": true,
    "label": "D"
   },
   {
    "text": " entertainment.",
    "underline": false
   }
  ],
  "options": [
   "neglect",
   "treated",
   "campaigns",
   "a form of"
  ],
  "answer": 0,
  "correction": "neglect → neglected",
  "explanation": "The three verbs in the series must be parallel past tense forms: \"relied\", \"neglected\", and \"treated\". The base form \"neglect\" breaks the pattern.",
  "detail": "Parallel structure"
 },
 {
  "id": "P12-W12",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Of all",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the news formats ",
    "underline": false
   },
   {
    "text": "that emerged",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in the twentieth century, the twenty-four-hour cable news channel ",
    "underline": false
   },
   {
    "text": "may have had",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "the most great",
    "underline": true,
    "label": "D"
   },
   {
    "text": " effect on the pace of political coverage.",
    "underline": false
   }
  ],
  "options": [
   "Of all",
   "that emerged",
   "may have had",
   "the most great"
  ],
  "answer": 3,
  "correction": "the most great → the greatest",
  "explanation": "A one-syllable adjective forms its superlative with \"-est\", not \"most\". \"the most great\" should be \"the greatest\".",
  "detail": "Superlative form"
 },
 {
  "id": "P12-W13",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "Joseph Pulitzer, ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "A"
   },
   {
    "text": " was ",
    "underline": false
   },
   {
    "text": "an",
    "underline": true,
    "label": "B"
   },
   {
    "text": " Hungarian-born immigrant, ",
    "underline": false
   },
   {
    "text": "built",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the New York World into one of the ",
    "underline": false
   },
   {
    "text": "most widely read",
    "underline": true,
    "label": "D"
   },
   {
    "text": " newspapers in the country.",
    "underline": false
   }
  ],
  "options": [
   "who",
   "an",
   "built",
   "most widely read"
  ],
  "answer": 1,
  "correction": "an → a",
  "explanation": "The article \"an\" is used before a vowel sound, but \"Hungarian\" begins with a consonant sound /h/. The correct article is \"a\".",
  "detail": "Article (a/an)"
 },
 {
  "id": "P12-W14",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Investigative reporters often ",
    "underline": false
   },
   {
    "text": "spend months",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "gathering",
    "underline": true,
    "label": "B"
   },
   {
    "text": " documents and ",
    "underline": false
   },
   {
    "text": "conducting",
    "underline": true,
    "label": "C"
   },
   {
    "text": " interviews, since a single story may depend ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "D"
   },
   {
    "text": " dozens of separate sources.",
    "underline": false
   }
  ],
  "options": [
   "spend months",
   "gathering",
   "conducting",
   "in"
  ],
  "answer": 3,
  "correction": "in → on",
  "explanation": "The verb \"depend\" takes the preposition \"on\" in this meaning, so \"depend in\" should be \"depend on\".",
  "detail": "Preposition in a fixed expression"
 },
 {
  "id": "P12-W15",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Newspaper publishers were forced to ",
    "underline": false
   },
   {
    "text": "rise",
    "underline": true,
    "label": "A"
   },
   {
    "text": " subscription prices ",
    "underline": false
   },
   {
    "text": "sharply",
    "underline": true,
    "label": "B"
   },
   {
    "text": " when ",
    "underline": false
   },
   {
    "text": "the cost of",
    "underline": true,
    "label": "C"
   },
   {
    "text": " newsprint ",
    "underline": false
   },
   {
    "text": "increased",
    "underline": true,
    "label": "D"
   },
   {
    "text": " during the war.",
    "underline": false
   }
  ],
  "options": [
   "rise",
   "sharply",
   "the cost of",
   "increased"
  ],
  "answer": 0,
  "correction": "rise → raise",
  "explanation": "\"Rise\" is intransitive and cannot take an object. Because the verb has the object \"subscription prices\", the transitive \"raise\" is required.",
  "detail": "Word choice (rise/raise)"
 },
 {
  "id": "P12-W16",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "Media scholars ",
    "underline": false
   },
   {
    "text": "argue",
    "underline": true,
    "label": "A"
   },
   {
    "text": " that ",
    "underline": false
   },
   {
    "text": "the main reason",
    "underline": true,
    "label": "B"
   },
   {
    "text": " local newspapers ",
    "underline": false
   },
   {
    "text": "have lost",
    "underline": true,
    "label": "C"
   },
   {
    "text": " readers ",
    "underline": false
   },
   {
    "text": "is because",
    "underline": true,
    "label": "D"
   },
   {
    "text": " classified advertising moved to free websites.",
    "underline": false
   }
  ],
  "options": [
   "argue",
   "the main reason",
   "have lost",
   "is because"
  ],
  "answer": 3,
  "correction": "is because → is that",
  "explanation": "\"Reason\" already expresses cause, so \"the reason ... is because\" is redundant. Standard written English uses \"the reason ... is that\".",
  "detail": "Redundancy (the reason is because)"
 },
 {
  "id": "P12-W17",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Because early radio stations ",
    "underline": false
   },
   {
    "text": "operated",
    "underline": true,
    "label": "A"
   },
   {
    "text": " with ",
    "underline": false
   },
   {
    "text": "tiny budgets",
    "underline": true,
    "label": "B"
   },
   {
    "text": " and untrained staff, ",
    "underline": false
   },
   {
    "text": "many of them",
    "underline": true,
    "label": "C"
   },
   {
    "text": " could ",
    "underline": false
   },
   {
    "text": "hardly never",
    "underline": true,
    "label": "D"
   },
   {
    "text": " afford to maintain a regular news department.",
    "underline": false
   }
  ],
  "options": [
   "operated",
   "tiny budgets",
   "many of them",
   "hardly never"
  ],
  "answer": 3,
  "correction": "hardly never → hardly",
  "explanation": "\"Hardly\" is already negative, so adding \"never\" creates a double negative. Use \"hardly\" alone (\"could hardly afford\") or \"hardly ever\".",
  "detail": "Double negative"
 },
 {
  "id": "P12-W18",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "The BBC ",
    "underline": false
   },
   {
    "text": "has begun",
    "underline": true,
    "label": "A"
   },
   {
    "text": " regular television broadcasts ",
    "underline": false
   },
   {
    "text": "in 1936",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", ",
    "underline": false
   },
   {
    "text": "making it",
    "underline": true,
    "label": "C"
   },
   {
    "text": " one of the first organizations in the world ",
    "underline": false
   },
   {
    "text": "to offer",
    "underline": true,
    "label": "D"
   },
   {
    "text": " a scheduled television service.",
    "underline": false
   }
  ],
  "options": [
   "has begun",
   "in 1936",
   "making it",
   "to offer"
  ],
  "answer": 0,
  "correction": "has begun → began",
  "explanation": "A specific past time such as \"in 1936\" requires the simple past, not the present perfect. \"has begun\" should be \"began\".",
  "detail": "Tense with a past time marker"
 },
 {
  "id": "P12-W19",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "The reporters ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "uncovered",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the Watergate scandal, Bob Woodward and Carl Bernstein, ",
    "underline": false
   },
   {
    "text": "later described",
    "underline": true,
    "label": "C"
   },
   {
    "text": " their investigation in a ",
    "underline": false
   },
   {
    "text": "best-selling",
    "underline": true,
    "label": "D"
   },
   {
    "text": " book.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "uncovered",
   "later described",
   "best-selling"
  ],
  "answer": 0,
  "correction": "which → who",
  "explanation": "The antecedent \"reporters\" refers to people, so the relative pronoun must be \"who\", not \"which\".",
  "detail": "Relative pronoun (who/which)"
 },
 {
  "id": "P12-W20",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Editors ",
    "underline": false
   },
   {
    "text": "use",
    "underline": true,
    "label": "A"
   },
   {
    "text": " several ",
    "underline": false
   },
   {
    "text": "criterion",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to decide ",
    "underline": false
   },
   {
    "text": "which stories",
    "underline": true,
    "label": "C"
   },
   {
    "text": " appear on the front page, including the significance of an event and ",
    "underline": false
   },
   {
    "text": "its likely interest",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to readers.",
    "underline": false
   }
  ],
  "options": [
   "use",
   "criterion",
   "which stories",
   "its likely interest"
  ],
  "answer": 1,
  "correction": "criterion → criteria",
  "explanation": "\"Several\" requires a plural noun, and the plural of \"criterion\" is the irregular form \"criteria\".",
  "detail": "Irregular plural noun (criteria)"
 },
 {
  "id": "P12-W21",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "The managing editor told the interns that the senior reporters and ",
    "underline": false
   },
   {
    "text": "her",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "would review",
    "underline": true,
    "label": "B"
   },
   {
    "text": " every article ",
    "underline": false
   },
   {
    "text": "before it",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "was sent",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to the printer.",
    "underline": false
   }
  ],
  "options": [
   "her",
   "would review",
   "before it",
   "was sent"
  ],
  "answer": 0,
  "correction": "her → she",
  "explanation": "The pronoun is part of the compound subject of \"would review\", so the subject form \"she\" is required, not the object form \"her\".",
  "detail": "Pronoun form (subject case)"
 },
 {
  "id": "P12-W22",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The archive of recordings ",
    "underline": false
   },
   {
    "text": "made",
    "underline": true,
    "label": "A"
   },
   {
    "text": " by radio correspondents ",
    "underline": false
   },
   {
    "text": "during",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the Second World War ",
    "underline": false
   },
   {
    "text": "remain",
    "underline": true,
    "label": "C"
   },
   {
    "text": " an invaluable resource for historians ",
    "underline": false
   },
   {
    "text": "studying",
    "underline": true,
    "label": "D"
   },
   {
    "text": " public opinion.",
    "underline": false
   }
  ],
  "options": [
   "made",
   "during",
   "remain",
   "studying"
  ],
  "answer": 2,
  "correction": "remain → remains",
  "explanation": "The subject is the singular \"The archive\"; \"of recordings made by radio correspondents\" is only a modifier. The verb must be singular: \"remains\".",
  "detail": "Subject–verb agreement"
 },
 {
  "id": "P12-W23",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "The invention of the rotary printing press in the nineteenth century ",
    "underline": false
   },
   {
    "text": "made it possible",
    "underline": true,
    "label": "A"
   },
   {
    "text": " for newspapers ",
    "underline": false
   },
   {
    "text": "to print",
    "underline": true,
    "label": "B"
   },
   {
    "text": " thousands of copies an hour at a ",
    "underline": false
   },
   {
    "text": "much lower",
    "underline": true,
    "label": "C"
   },
   {
    "text": " cost and with greater ",
    "underline": false
   },
   {
    "text": "efficient",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "made it possible",
   "to print",
   "much lower",
   "efficient"
  ],
  "answer": 3,
  "correction": "efficient → efficiency",
  "explanation": "After the preposition \"with\" and the adjective \"greater\", a noun is required. The adjective \"efficient\" should be the noun \"efficiency\".",
  "detail": "Word form (adjective vs. noun)"
 },
 {
  "id": "P12-W24",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Newspaper reporters and radio broadcasters often ",
    "underline": false
   },
   {
    "text": "competed fiercely",
    "underline": true,
    "label": "A"
   },
   {
    "text": " for ",
    "underline": false
   },
   {
    "text": "the same stories",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", yet in emergencies they ",
    "underline": false
   },
   {
    "text": "sometimes shared",
    "underline": true,
    "label": "C"
   },
   {
    "text": " information with ",
    "underline": false
   },
   {
    "text": "each another",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "competed fiercely",
   "the same stories",
   "sometimes shared",
   "each another"
  ],
  "answer": 3,
  "correction": "each another → each other",
  "explanation": "The reciprocal pronoun for two parties is \"each other\"; \"each another\" is not a correct expression.",
  "detail": "Word choice (each other/another)"
 },
 {
  "id": "P12-W25",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "In the United States, the Federal Communications Commission, ",
    "underline": false
   },
   {
    "text": "established",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "in 1934",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", is ",
    "underline": false
   },
   {
    "text": "responsible of",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "issuing licenses",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to radio and television broadcasters.",
    "underline": false
   }
  ],
  "options": [
   "established",
   "in 1934",
   "responsible of",
   "issuing licenses"
  ],
  "answer": 2,
  "correction": "responsible of → responsible for",
  "explanation": "The adjective \"responsible\" is followed by the preposition \"for\" when it names a duty. \"responsible of\" should be \"responsible for\".",
  "detail": "Preposition in a fixed expression"
 },
 {
  "id": "P13-S01",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "Geothermal power plants, which tap the heat stored beneath the earth's surface, _______ a steady supply of electricity regardless of daily or seasonal weather conditions.",
  "options": [
   "provide",
   "providing",
   "to provide",
   "which provide"
  ],
  "answer": 0,
  "explanation": "The subject \"Geothermal power plants\" needs a main verb, and \"provide\" supplies it. \"which provide\" only adds a second relative clause, so the sentence would still have no main verb.",
  "detail": "missing main verb"
 },
 {
  "id": "P13-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ the initial cost of installing solar panels remains high, many homeowners recover their investment within a decade through lower monthly utility bills.",
  "options": [
   "Despite",
   "Although",
   "Because of",
   "In spite"
  ],
  "answer": 1,
  "explanation": "A full clause (subject \"the initial cost\" + verb \"remains\") must follow a conjunction, so \"Although\" is correct. \"Despite\" is a preposition and can only take a noun phrase, not a clause.",
  "detail": "adverb clause connector vs preposition"
 },
 {
  "id": "P13-S03",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Wind turbines _______ in shallow coastal waters can take advantage of stronger and more consistent breezes than those built on land.",
  "options": [
   "are installed",
   "they are installed",
   "installed",
   "which installed"
  ],
  "answer": 2,
  "explanation": "The past participle phrase \"installed in shallow coastal waters\" is a reduced form of \"which are installed\" and modifies \"Wind turbines\"; the main verb is \"can take.\" \"are installed\" would give the sentence two main verbs with no connector.",
  "detail": "reduced adjective clause (participial phrase)"
 },
 {
  "id": "P13-S04",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ carbon dioxide traps heat in the atmosphere was demonstrated experimentally in the nineteenth century by scientists such as John Tyndall.",
  "options": [
   "Because",
   "It is that",
   "What",
   "That"
  ],
  "answer": 3,
  "explanation": "The subject of \"was demonstrated\" is a noun clause, and \"That\" introduces a complete clause used as a noun. \"What\" also begins noun clauses, but it needs a missing subject or object inside the clause, and \"carbon dioxide traps heat\" is already complete.",
  "detail": "noun clause as subject"
 },
 {
  "id": "P13-S05",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the oil crises of the 1970s _______ seriously consider policies to reduce their dependence on imported petroleum.",
  "options": [
   "many governments did",
   "did many governments",
   "many governments",
   "governments that did"
  ],
  "answer": 1,
  "explanation": "A sentence that begins with \"Not until\" requires question-style inversion, so the auxiliary comes before the subject: \"did many governments ... consider.\" \"many governments did\" keeps normal word order, which is incorrect after this negative opening.",
  "detail": "inversion after negative expression"
 },
 {
  "id": "P13-S06",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the early 2000s, millions of hectares of degraded land in Africa and Asia _______ with trees in an effort to restore forests that absorb carbon dioxide.",
  "options": [
   "have been replanted",
   "have replanted",
   "were replanting",
   "being replanted"
  ],
  "answer": 0,
  "explanation": "The land receives the action, so the passive is needed, and \"Since the early 2000s\" calls for the present perfect: \"have been replanted.\" \"have replanted\" is active and would mean the land itself did the planting.",
  "detail": "passive voice with present perfect"
 },
 {
  "id": "P13-S07",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The higher the temperature of the steam entering a turbine, _______ the power plant converts heat into electricity.",
  "options": [
   "more efficiently",
   "the more efficiently",
   "the most efficient",
   "it is more efficient"
  ],
  "answer": 1,
  "explanation": "The double comparative pattern needs \"the\" + comparative in both halves: \"The higher ..., the more efficiently ...\" The adverb modifies \"converts.\" \"more efficiently\" lacks the required \"the.\"",
  "detail": "the more ... the more comparative"
 },
 {
  "id": "P13-S08",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "Hydropower, _______ in the world, generates electricity by channeling flowing water through turbines connected to generators.",
  "options": [
   "it is the largest source of renewable electricity",
   "the largest source of renewable electricity",
   "is the largest source of renewable electricity",
   "which the largest source of renewable electricity"
  ],
  "answer": 1,
  "explanation": "A noun phrase set off by commas renames \"Hydropower\" as an appositive, and the main verb is \"generates.\" \"is the largest source ...\" adds a second verb between the subject and \"generates,\" and \"which the largest source\" is a relative clause with no verb.",
  "detail": "appositive"
 },
 {
  "id": "P13-S09",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "Some coal deposits contain _______ sulfur that burning them without scrubbers releases large quantities of the pollutants that cause acid rain.",
  "options": [
   "so much",
   "such much",
   "so many",
   "too much"
  ],
  "answer": 0,
  "explanation": "The result pattern is \"so much/many + noun + that\"; \"sulfur\" is uncountable, so \"so much\" is correct. \"so many\" is used only with countable plural nouns, and \"too much\" is followed by an infinitive, not a \"that\" result clause.",
  "detail": "so ... that"
 },
 {
  "id": "P13-S10",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "Environmental regulators in many countries require that a company _______ the potential ecological effects of a proposed dam before construction can begin.",
  "options": [
   "assesses",
   "will assess",
   "assess",
   "is assessing"
  ],
  "answer": 2,
  "explanation": "After verbs of demand such as \"require that,\" the subjunctive uses the base form of the verb for every subject: \"a company assess.\" \"assesses\" is the ordinary present tense and is not used in this subjunctive pattern.",
  "detail": "subjunctive after require"
 },
 {
  "id": "P13-S11",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ available decades ago, electric vehicles might have replaced gasoline-powered cars much sooner.",
  "options": [
   "More efficient batteries had been",
   "If more efficient batteries",
   "Had been more efficient batteries",
   "Had more efficient batteries been"
  ],
  "answer": 3,
  "explanation": "A past unreal condition can drop \"if\" and invert \"had\" with the subject: \"Had more efficient batteries been available.\" \"If more efficient batteries\" has no verb, and \"More efficient batteries had been\" creates a full clause joined to another with only a comma.",
  "detail": "conditional inversion without if"
 },
 {
  "id": "P13-S12",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Within the frozen soils of the Arctic tundra _______, which could be released into the atmosphere as the ground continues to thaw.",
  "options": [
   "vast stores of organic carbon lying",
   "lying vast stores of organic carbon",
   "lie vast stores of organic carbon",
   "do vast stores of organic carbon lie"
  ],
  "answer": 2,
  "explanation": "After an opening place expression, the verb can come before the subject: \"Within the frozen soils ... lie vast stores of organic carbon.\" \"do vast stores ... lie\" wrongly uses do-support, which is for negative openings, and the \"lying\" options leave the sentence with no main verb.",
  "detail": "inversion after place expression"
 },
 {
  "id": "P13-S13",
  "part": "Part A: Structure",
  "topic": "Parallel Structure",
  "question": "Professional energy audits, which typically include infrared scans and blower-door tests, help building owners locate air leaks, reduce heating demand, and _______ on their monthly utility bills.",
  "options": [
   "saving money",
   "money is saved",
   "to saving money",
   "save money"
  ],
  "answer": 3,
  "explanation": "The series after \"help building owners\" uses base verbs (\"locate,\" \"reduce\"), so the third item must also be a base verb: \"save money.\" \"saving money\" is a gerund and breaks the parallel series.",
  "detail": "parallel structure"
 },
 {
  "id": "P13-S14",
  "part": "Part A: Structure",
  "topic": "Reduced Adverb Clauses",
  "question": "_______ into the atmosphere, methane traps, ton for ton, roughly eighty times as much heat as carbon dioxide over a twenty-year period.",
  "options": [
   "Once it releasing",
   "Once releasing",
   "Once released",
   "Once was released"
  ],
  "answer": 2,
  "explanation": "\"Once released\" is a reduced form of \"Once it is released\"; the past participle is passive because methane is released, not doing the releasing. \"Once releasing\" is active and would mean methane releases something.",
  "detail": "reduced adverb clause (once + past participle)"
 },
 {
  "id": "P13-S15",
  "part": "Part A: Structure",
  "topic": "Causatives",
  "question": "Some electric utilities offer reduced rates to customers who let the company _______ their air conditioners briefly during periods of peak demand on hot summer afternoons.",
  "options": [
   "to switch off",
   "switching off",
   "switched off",
   "switch off"
  ],
  "answer": 3,
  "explanation": "The causative \"let\" is followed by an object and the base form of the verb: \"let the company switch off.\" \"to switch off\" is wrong because \"let,\" unlike \"allow,\" never takes a to-infinitive.",
  "detail": "causative let"
 },
 {
  "id": "P13-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The combined output of the thousands of wind turbines installed across the plains of Texas ",
    "underline": false
   },
   {
    "text": "now exceed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " that ",
    "underline": false
   },
   {
    "text": "of",
    "underline": true,
    "label": "B"
   },
   {
    "text": " any other state, making Texas ",
    "underline": false
   },
   {
    "text": "the leading",
    "underline": true,
    "label": "C"
   },
   {
    "text": " producer of wind power ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the nation.",
    "underline": false
   }
  ],
  "options": [
   "now exceed",
   "of",
   "the leading",
   "in"
  ],
  "answer": 0,
  "correction": "now exceed → now exceeds",
  "explanation": "The subject is the singular noun \"output,\" not \"turbines,\" which belongs to the intervening phrase, so the verb must be \"now exceeds.\"",
  "detail": "subject-verb agreement"
 },
 {
  "id": "P13-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Because the reservoir behind a hydroelectric dam ",
    "underline": false
   },
   {
    "text": "floods",
    "underline": true,
    "label": "A"
   },
   {
    "text": " large areas of land, ",
    "underline": false
   },
   {
    "text": "such",
    "underline": true,
    "label": "B"
   },
   {
    "text": " projects often ",
    "underline": false
   },
   {
    "text": "displace",
    "underline": true,
    "label": "C"
   },
   {
    "text": " entire communities and disrupt salmon that rely on free-flowing rivers to reach ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "D"
   },
   {
    "text": " spawning grounds.",
    "underline": false
   }
  ],
  "options": [
   "floods",
   "such",
   "displace",
   "its"
  ],
  "answer": 3,
  "correction": "its → their",
  "explanation": "The pronoun refers to \"salmon,\" which is plural here (\"salmon that rely\"), so the singular \"its\" must be \"their.\"",
  "detail": "pronoun-antecedent agreement"
 },
 {
  "id": "P13-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Solar ",
    "underline": false
   },
   {
    "text": "thermal",
    "underline": true,
    "label": "A"
   },
   {
    "text": " plants that store heat in molten salt can generate electricity ",
    "underline": false
   },
   {
    "text": "continuous",
    "underline": true,
    "label": "B"
   },
   {
    "text": " after sunset, ",
    "underline": false
   },
   {
    "text": "a feature",
    "underline": true,
    "label": "C"
   },
   {
    "text": " that gives them an advantage over ",
    "underline": false
   },
   {
    "text": "conventional",
    "underline": true,
    "label": "D"
   },
   {
    "text": " photovoltaic panels.",
    "underline": false
   }
  ],
  "options": [
   "thermal",
   "continuous",
   "a feature",
   "conventional"
  ],
  "answer": 1,
  "correction": "continuous → continuously",
  "explanation": "The word modifies the verb \"generate,\" so the adverb \"continuously\" is needed instead of the adjective \"continuous.\"",
  "detail": "adjective vs adverb"
 },
 {
  "id": "P13-W04",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Iceland, which ",
    "underline": false
   },
   {
    "text": "sits",
    "underline": true,
    "label": "A"
   },
   {
    "text": " on one of the most volcanically active ",
    "underline": false
   },
   {
    "text": "region",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in the world, ",
    "underline": false
   },
   {
    "text": "obtains",
    "underline": true,
    "label": "C"
   },
   {
    "text": " nearly all of its electricity from geothermal and ",
    "underline": false
   },
   {
    "text": "hydroelectric",
    "underline": true,
    "label": "D"
   },
   {
    "text": " sources.",
    "underline": false
   }
  ],
  "options": [
   "sits",
   "region",
   "obtains",
   "hydroelectric"
  ],
  "answer": 1,
  "correction": "region → regions",
  "explanation": "The expression \"one of the most ...\" must be followed by a plural noun, so \"region\" should be \"regions.\"",
  "detail": "plural noun after one of the"
 },
 {
  "id": "P13-W05",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "amount",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of electric cars sold in Norway ",
    "underline": false
   },
   {
    "text": "has risen",
    "underline": true,
    "label": "B"
   },
   {
    "text": " so sharply that such vehicles now make up ",
    "underline": false
   },
   {
    "text": "the majority",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of new car sales ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the country.",
    "underline": false
   }
  ],
  "options": [
   "amount",
   "has risen",
   "the majority",
   "in"
  ],
  "answer": 0,
  "correction": "amount → number",
  "explanation": "\"Cars\" is a countable plural noun, so it takes \"number of,\" not \"amount of,\" which is used with uncountable nouns.",
  "detail": "countable vs uncountable (amount/number)"
 },
 {
  "id": "P13-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Coastal cities ",
    "underline": false
   },
   {
    "text": "must to prepare",
    "underline": true,
    "label": "A"
   },
   {
    "text": " for rising sea levels by ",
    "underline": false
   },
   {
    "text": "strengthening",
    "underline": true,
    "label": "B"
   },
   {
    "text": " seawalls, restoring wetlands ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "C"
   },
   {
    "text": " absorb storm surges, and ",
    "underline": false
   },
   {
    "text": "limiting",
    "underline": true,
    "label": "D"
   },
   {
    "text": " new construction in flood-prone areas.",
    "underline": false
   }
  ],
  "options": [
   "must to prepare",
   "strengthening",
   "that",
   "limiting"
  ],
  "answer": 0,
  "correction": "must to prepare → must prepare",
  "explanation": "A modal such as \"must\" is followed directly by the base form of a verb, without \"to,\" so \"must to prepare\" should be \"must prepare.\"",
  "detail": "verb form after modal"
 },
 {
  "id": "P13-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Researchers ",
    "underline": false
   },
   {
    "text": "studying",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the 2010 Deepwater Horizon spill ",
    "underline": false
   },
   {
    "text": "found",
    "underline": true,
    "label": "B"
   },
   {
    "text": " that a ",
    "underline": false
   },
   {
    "text": "significant",
    "underline": true,
    "label": "C"
   },
   {
    "text": " portion of the released oil had ",
    "underline": false
   },
   {
    "text": "sank",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to the floor of the Gulf of Mexico.",
    "underline": false
   }
  ],
  "options": [
   "studying",
   "found",
   "significant",
   "sank"
  ],
  "answer": 3,
  "correction": "sank → sunk",
  "explanation": "The past perfect \"had\" requires the past participle, and the past participle of \"sink\" is \"sunk\"; \"sank\" is the simple past form.",
  "detail": "irregular past participle"
 },
 {
  "id": "P13-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Many residents ",
    "underline": false
   },
   {
    "text": "living",
    "underline": true,
    "label": "A"
   },
   {
    "text": " near the proposed offshore wind farm ",
    "underline": false
   },
   {
    "text": "were",
    "underline": true,
    "label": "B"
   },
   {
    "text": " initially opposed to the project, but ",
    "underline": false
   },
   {
    "text": "several",
    "underline": true,
    "label": "C"
   },
   {
    "text": " became more ",
    "underline": false
   },
   {
    "text": "interesting",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in it after learning how much tax revenue it would bring.",
    "underline": false
   }
  ],
  "options": [
   "living",
   "were",
   "several",
   "interesting"
  ],
  "answer": 3,
  "correction": "interesting → interested",
  "explanation": "The residents feel the interest, so the -ed adjective \"interested\" is required; \"interesting\" describes something that causes interest.",
  "detail": "-ing vs -ed participial adjective"
 },
 {
  "id": "P13-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Several countries have ",
    "underline": false
   },
   {
    "text": "considered to ban",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the construction of new coal-fired power plants, a policy ",
    "underline": false
   },
   {
    "text": "intended",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to cut emissions ",
    "underline": false
   },
   {
    "text": "from",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "electricity",
    "underline": true,
    "label": "D"
   },
   {
    "text": " sector.",
    "underline": false
   }
  ],
  "options": [
   "considered to ban",
   "intended",
   "from",
   "electricity"
  ],
  "answer": 0,
  "correction": "considered to ban → considered banning",
  "explanation": "The verb \"consider\" takes a gerund object, not an infinitive, so \"considered to ban\" should be \"considered banning.\"",
  "detail": "gerund vs infinitive"
 },
 {
  "id": "P13-W10",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "Algae are attractive as a source of biofuel because they grow ",
    "underline": false
   },
   {
    "text": "rapidly",
    "underline": true,
    "label": "A"
   },
   {
    "text": ", need ",
    "underline": false
   },
   {
    "text": "no",
    "underline": true,
    "label": "B"
   },
   {
    "text": " fertile farmland, and ",
    "underline": false
   },
   {
    "text": "producing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " oil yields far higher than those of ",
    "underline": false
   },
   {
    "text": "conventional",
    "underline": true,
    "label": "D"
   },
   {
    "text": " crops.",
    "underline": false
   }
  ],
  "options": [
   "rapidly",
   "no",
   "producing",
   "conventional"
  ],
  "answer": 2,
  "correction": "producing → produce",
  "explanation": "The three items in the series after \"they\" must be parallel verbs (\"grow,\" \"need\"), so \"producing\" should be \"produce.\"",
  "detail": "parallel structure"
 },
 {
  "id": "P13-W11",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Because natural gas ",
    "underline": false
   },
   {
    "text": "releases",
    "underline": true,
    "label": "A"
   },
   {
    "text": " about half as much carbon dioxide as coal when burned, it is often described as a ",
    "underline": false
   },
   {
    "text": "more cleaner",
    "underline": true,
    "label": "B"
   },
   {
    "text": " fuel, ",
    "underline": false
   },
   {
    "text": "although",
    "underline": true,
    "label": "C"
   },
   {
    "text": " methane that leaks from wells ",
    "underline": false
   },
   {
    "text": "and",
    "underline": true,
    "label": "D"
   },
   {
    "text": " pipelines reduces this advantage.",
    "underline": false
   }
  ],
  "options": [
   "releases",
   "more cleaner",
   "although",
   "and"
  ],
  "answer": 1,
  "correction": "more cleaner → cleaner",
  "explanation": "\"Cleaner\" is already a comparative form, so adding \"more\" is a double comparative; the correct form is \"a cleaner fuel.\"",
  "detail": "comparative form"
 },
 {
  "id": "P13-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "Nuclear power plants ",
    "underline": false
   },
   {
    "text": "generate",
    "underline": true,
    "label": "A"
   },
   {
    "text": " electricity without ",
    "underline": false
   },
   {
    "text": "emitting",
    "underline": true,
    "label": "B"
   },
   {
    "text": " carbon dioxide, but ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "C"
   },
   {
    "text": " spent fuel must eventually be isolated in ",
    "underline": false
   },
   {
    "text": "a underground",
    "underline": true,
    "label": "D"
   },
   {
    "text": " repository for thousands of years.",
    "underline": false
   }
  ],
  "options": [
   "generate",
   "emitting",
   "their",
   "a underground"
  ],
  "answer": 3,
  "correction": "a underground → an underground",
  "explanation": "The article \"an\" is used before a word that begins with a vowel sound, so \"a underground\" should be \"an underground.\"",
  "detail": "article (a/an)"
 },
 {
  "id": "P13-W13",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Contrary of",
    "underline": true,
    "label": "A"
   },
   {
    "text": " a common assumption, the manufacture of a wind turbine ",
    "underline": false
   },
   {
    "text": "produces",
    "underline": true,
    "label": "B"
   },
   {
    "text": " far less carbon dioxide than the turbine ",
    "underline": false
   },
   {
    "text": "itself",
    "underline": true,
    "label": "C"
   },
   {
    "text": " prevents over its ",
    "underline": false
   },
   {
    "text": "operating",
    "underline": true,
    "label": "D"
   },
   {
    "text": " lifetime.",
    "underline": false
   }
  ],
  "options": [
   "Contrary of",
   "produces",
   "itself",
   "operating"
  ],
  "answer": 0,
  "correction": "Contrary of → Contrary to",
  "explanation": "The fixed expression is \"contrary to,\" not \"contrary of.\"",
  "detail": "preposition in fixed expression"
 },
 {
  "id": "P13-W14",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "As the climate warms, seawater ",
    "underline": false
   },
   {
    "text": "expands",
    "underline": true,
    "label": "A"
   },
   {
    "text": " and mountain glaciers ",
    "underline": false
   },
   {
    "text": "shrink",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", two processes that cause the sea level to ",
    "underline": false
   },
   {
    "text": "raise",
    "underline": true,
    "label": "C"
   },
   {
    "text": " along coastlines ",
    "underline": false
   },
   {
    "text": "throughout",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the world.",
    "underline": false
   }
  ],
  "options": [
   "expands",
   "shrink",
   "raise",
   "throughout"
  ],
  "answer": 2,
  "correction": "raise → rise",
  "explanation": "\"Raise\" is transitive and needs an object, while \"rise\" is intransitive; since the sea level goes up by itself, the verb should be \"rise.\"",
  "detail": "word choice (rise/raise)"
 },
 {
  "id": "P13-W15",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "Many ",
    "underline": false
   },
   {
    "text": "economists",
    "underline": true,
    "label": "A"
   },
   {
    "text": " argue that ",
    "underline": false
   },
   {
    "text": "the main",
    "underline": true,
    "label": "B"
   },
   {
    "text": " reason solar power has spread so quickly ",
    "underline": false
   },
   {
    "text": "during",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the past decade ",
    "underline": false
   },
   {
    "text": "is because",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the cost of panels has fallen dramatically.",
    "underline": false
   }
  ],
  "options": [
   "economists",
   "the main",
   "during",
   "is because"
  ],
  "answer": 3,
  "correction": "is because → is that",
  "explanation": "\"Reason\" already expresses cause, so \"the reason ... is because\" is redundant; standard usage is \"the reason ... is that.\"",
  "detail": "redundancy (the reason ... is because)"
 },
 {
  "id": "P13-W16",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Without ",
    "underline": false
   },
   {
    "text": "adequate",
    "underline": true,
    "label": "A"
   },
   {
    "text": " protection, the coastal wetlands ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "B"
   },
   {
    "text": " buffer inland areas from storms will ",
    "underline": false
   },
   {
    "text": "not hardly",
    "underline": true,
    "label": "C"
   },
   {
    "text": " survive the combined pressures of development and ",
    "underline": false
   },
   {
    "text": "rising",
    "underline": true,
    "label": "D"
   },
   {
    "text": " seas.",
    "underline": false
   }
  ],
  "options": [
   "adequate",
   "that",
   "not hardly",
   "rising"
  ],
  "answer": 2,
  "correction": "not hardly → not",
  "explanation": "\"Hardly\" is already negative in meaning, so combining it with \"not\" creates a double negative; use either \"will not survive\" or \"will hardly survive.\"",
  "detail": "double negative"
 },
 {
  "id": "P13-W17",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "Atmospheric carbon dioxide, ",
    "underline": false
   },
   {
    "text": "whose",
    "underline": true,
    "label": "A"
   },
   {
    "text": " concentration ",
    "underline": false
   },
   {
    "text": "has stood",
    "underline": true,
    "label": "B"
   },
   {
    "text": " at about 280 parts per million roughly 250 years ago, ",
    "underline": false
   },
   {
    "text": "now exceeds",
    "underline": true,
    "label": "C"
   },
   {
    "text": " 420 parts per million, ",
    "underline": false
   },
   {
    "text": "largely",
    "underline": true,
    "label": "D"
   },
   {
    "text": " because of the burning of fossil fuels.",
    "underline": false
   }
  ],
  "options": [
   "whose",
   "has stood",
   "now exceeds",
   "largely"
  ],
  "answer": 1,
  "correction": "has stood → stood",
  "explanation": "A finished past time expressed with \"ago\" requires the simple past, not the present perfect, so \"has stood\" should be \"stood.\"",
  "detail": "tense with time marker (ago)"
 },
 {
  "id": "P13-W18",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Wangari Maathai, the Kenyan activist ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "A"
   },
   {
    "text": " founded the Green Belt Movement, ",
    "underline": false
   },
   {
    "text": "inspired",
    "underline": true,
    "label": "B"
   },
   {
    "text": " thousands of rural women ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "C"
   },
   {
    "text": " went on to plant ",
    "underline": false
   },
   {
    "text": "millions",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of trees across Kenya.",
    "underline": false
   }
  ],
  "options": [
   "who",
   "inspired",
   "which",
   "millions"
  ],
  "answer": 2,
  "correction": "which → who",
  "explanation": "The relative pronoun refers to \"women,\" who are people, so \"who\" must replace \"which,\" which is used only for things.",
  "detail": "relative pronoun (who/which)"
 },
 {
  "id": "P13-W19",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "criterias",
    "underline": true,
    "label": "A"
   },
   {
    "text": " used to certify a building as energy-efficient ",
    "underline": false
   },
   {
    "text": "typically",
    "underline": true,
    "label": "B"
   },
   {
    "text": " include insulation quality, the ",
    "underline": false
   },
   {
    "text": "performance",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of heating systems, and ",
    "underline": false
   },
   {
    "text": "the use",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of renewable power.",
    "underline": false
   }
  ],
  "options": [
   "criterias",
   "typically",
   "performance",
   "the use"
  ],
  "answer": 0,
  "correction": "criterias → criteria",
  "explanation": "\"Criteria\" is already the plural of \"criterion,\" so \"criterias\" is incorrect; the plural verb \"include\" confirms that \"criteria\" is needed.",
  "detail": "irregular plural noun (criteria)"
 },
 {
  "id": "P13-W20",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "Farmers ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "A"
   },
   {
    "text": " adopt cover crops can ",
    "underline": false
   },
   {
    "text": "reduction",
    "underline": true,
    "label": "B"
   },
   {
    "text": " soil erosion, ",
    "underline": false
   },
   {
    "text": "improve",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the retention of water, and store additional carbon ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "D"
   },
   {
    "text": " their fields.",
    "underline": false
   }
  ],
  "options": [
   "who",
   "reduction",
   "improve",
   "in"
  ],
  "answer": 1,
  "correction": "reduction → reduce",
  "explanation": "After the modal \"can\" a verb is required, but \"reduction\" is a noun; the verb form \"reduce\" is also parallel with \"improve\" and \"store.\"",
  "detail": "word form (noun vs verb)"
 },
 {
  "id": "P13-W21",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "Residents of the valley ",
    "underline": false
   },
   {
    "text": "insisted",
    "underline": true,
    "label": "A"
   },
   {
    "text": " that the cost of cleaning up the polluted river be ",
    "underline": false
   },
   {
    "text": "shared",
    "underline": true,
    "label": "B"
   },
   {
    "text": " between the mining company and ",
    "underline": false
   },
   {
    "text": "they",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", since both had profited from the mine ",
    "underline": false
   },
   {
    "text": "for",
    "underline": true,
    "label": "D"
   },
   {
    "text": " decades.",
    "underline": false
   }
  ],
  "options": [
   "insisted",
   "shared",
   "they",
   "for"
  ],
  "answer": 2,
  "correction": "they → them",
  "explanation": "A pronoun that is the object of the preposition \"between\" must be in the object case, so \"they\" should be \"them.\"",
  "detail": "pronoun form (object case)"
 },
 {
  "id": "P13-W22",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Peat, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " accumulates slowly in waterlogged bogs, is burned for fuel in some regions and, ",
    "underline": false
   },
   {
    "text": "alike",
    "underline": true,
    "label": "B"
   },
   {
    "text": " coal, releases ",
    "underline": false
   },
   {
    "text": "large",
    "underline": true,
    "label": "C"
   },
   {
    "text": " amounts of carbon dioxide when ",
    "underline": false
   },
   {
    "text": "it",
    "underline": true,
    "label": "D"
   },
   {
    "text": " burns.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "alike",
   "large",
   "it"
  ],
  "answer": 1,
  "correction": "alike → like",
  "explanation": "Before a noun object, the preposition \"like\" is needed; \"alike\" is an adjective or adverb used after the things compared (\"peat and coal are alike\").",
  "detail": "word choice (like/alike)"
 },
 {
  "id": "P13-W23",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "Each of the turbines in the new offshore array ",
    "underline": false
   },
   {
    "text": "are capable",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of generating ",
    "underline": false
   },
   {
    "text": "enough",
    "underline": true,
    "label": "B"
   },
   {
    "text": " electricity to power ",
    "underline": false
   },
   {
    "text": "several thousand",
    "underline": true,
    "label": "C"
   },
   {
    "text": " homes, ",
    "underline": false
   },
   {
    "text": "according to",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the developer.",
    "underline": false
   }
  ],
  "options": [
   "are capable",
   "enough",
   "several thousand",
   "according to"
  ],
  "answer": 0,
  "correction": "are capable → is capable",
  "explanation": "The subject \"Each\" is singular even though it is followed by \"of the turbines,\" so the verb must be \"is capable.\"",
  "detail": "subject-verb agreement (each of)"
 },
 {
  "id": "P13-W24",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "The Three Gorges Dam, ",
    "underline": false
   },
   {
    "text": "located",
    "underline": true,
    "label": "A"
   },
   {
    "text": " on the Yangtze River in China, ",
    "underline": false
   },
   {
    "text": "has",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "most greatest",
    "underline": true,
    "label": "C"
   },
   {
    "text": " installed capacity of any power station ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the world.",
    "underline": false
   }
  ],
  "options": [
   "located",
   "has",
   "most greatest",
   "in"
  ],
  "answer": 2,
  "correction": "most greatest → greatest",
  "explanation": "\"Greatest\" is already a superlative, so \"most greatest\" is a double superlative; the correct form is \"the greatest.\"",
  "detail": "superlative form"
 },
 {
  "id": "P13-W25",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Because LED bulbs ",
    "underline": false
   },
   {
    "text": "last",
    "underline": true,
    "label": "A"
   },
   {
    "text": " many years longer than incandescent ones, households ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "B"
   },
   {
    "text": " switch to them ",
    "underline": false
   },
   {
    "text": "generally",
    "underline": true,
    "label": "C"
   },
   {
    "text": " purchase ",
    "underline": false
   },
   {
    "text": "less",
    "underline": true,
    "label": "D"
   },
   {
    "text": " replacement bulbs over the course of a decade.",
    "underline": false
   }
  ],
  "options": [
   "last",
   "that",
   "generally",
   "less"
  ],
  "answer": 3,
  "correction": "less → fewer",
  "explanation": "\"Bulbs\" is a countable plural noun, so it takes \"fewer\"; \"less\" is used with uncountable nouns.",
  "detail": "countable vs uncountable (less/fewer)"
 },
 {
  "id": "P14-S01",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The simplex algorithm, which George Dantzig devised in the late 1940s to solve linear programming problems, _______ among the most widely used optimization methods in industry today.",
  "options": [
   "it remains",
   "remaining",
   "that remains",
   "remains"
  ],
  "answer": 3,
  "explanation": "The sentence needs a main verb for the subject \"The simplex algorithm\"; \"remains\" supplies it. \"that remains\" turns the rest into another relative clause, so the sentence still has no main verb, and \"it remains\" adds a redundant subject.",
  "detail": "Missing main verb"
 },
 {
  "id": "P14-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ the four-color theorem was proved in 1976 with extensive computer assistance, some mathematicians initially refused to accept the proof as complete.",
  "options": [
   "Despite",
   "In spite of",
   "Due to",
   "Although"
  ],
  "answer": 3,
  "explanation": "A full clause with a subject and verb (\"the four-color theorem was proved\") must be introduced by a conjunction such as \"Although\". \"Despite\" and \"In spite of\" are prepositions and must be followed by a noun phrase, not a clause.",
  "detail": "Adverb-clause connector vs. preposition"
 },
 {
  "id": "P14-S03",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Boolean algebra, _______ by George Boole in the mid-nineteenth century, provides the logical foundation on which modern digital circuit design is built.",
  "options": [
   "was first described",
   "it was first described",
   "first described",
   "first describing"
  ],
  "answer": 2,
  "explanation": "A reduced passive adjective clause (\"which was first described\" → \"first described\") modifies \"Boolean algebra\". \"was first described\" would give the subject two main verbs, and \"first describing\" is active, wrongly saying the algebra did the describing.",
  "detail": "Reduced adjective clause (past participle)"
 },
 {
  "id": "P14-S04",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ every even integer greater than two can be expressed as the sum of two primes is a conjecture that has resisted proof for nearly three centuries.",
  "options": [
   "That",
   "What",
   "It is that",
   "Because"
  ],
  "answer": 0,
  "explanation": "A complete statement used as the subject of \"is\" must be a noun clause introduced by \"That\". \"What\" requires a missing element inside the clause, but this clause is already complete.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P14-S05",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the development of electronic computers in the mid-twentieth century _______ to calculate the digits of pi to thousands of decimal places.",
  "options": [
   "were mathematicians able",
   "mathematicians were able",
   "mathematicians able were",
   "able were mathematicians"
  ],
  "answer": 0,
  "explanation": "After an introductory \"Not until\" phrase, the auxiliary comes before the subject: \"were mathematicians able\". \"mathematicians were able\" keeps normal word order, which is not allowed after this negative expression.",
  "detail": "Inversion after a negative expression"
 },
 {
  "id": "P14-S06",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ the records been sorted in advance, the program could have used a binary search, locating the target value in logarithmic rather than linear time.",
  "options": [
   "If",
   "Were",
   "Had",
   "Having"
  ],
  "answer": 2,
  "explanation": "A past unreal condition can omit \"if\" by inverting \"had\" and the subject: \"Had the records been sorted\". \"If the records been sorted\" lacks the auxiliary \"had\", and \"Were\" cannot combine with \"been\".",
  "detail": "Conditional inversion without if"
 },
 {
  "id": "P14-S07",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The larger the sample drawn from a population, _______ the sample mean is likely to be to the true population mean, a principle formalized in the law of large numbers.",
  "options": [
   "the closer",
   "closer",
   "the closest",
   "so closer"
  ],
  "answer": 0,
  "explanation": "The parallel comparative pattern \"The larger ..., the closer ...\" requires \"the\" plus a comparative in both halves. \"closer\" drops the required \"the\", and \"the closest\" is a superlative, not a comparative.",
  "detail": "Double comparative (the -er..., the -er)"
 },
 {
  "id": "P14-S08",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the 1990s, public-key cryptography, which allows two parties to communicate securely without first sharing a secret key, _______ to protect billions of online transactions.",
  "options": [
   "has used",
   "is using",
   "was used",
   "has been used"
  ],
  "answer": 3,
  "explanation": "\"Since the 1990s\" calls for the present perfect, and cryptography is the thing being used, so the passive \"has been used\" is needed. \"was used\" is simple past, which does not fit with \"since\", and \"has used\" is active.",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P14-S09",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "Alan Turing, _______, proposed in 1936 an abstract machine that could carry out any computation that can be described by a precise set of rules.",
  "options": [
   "was a British mathematician and logician",
   "a British mathematician and logician",
   "who a British mathematician and logician",
   "he was a British mathematician and logician"
  ],
  "answer": 1,
  "explanation": "An appositive noun phrase set off by commas renames \"Alan Turing\" without adding a verb. \"who a British mathematician and logician\" has a relative pronoun but no verb, and \"was a British...\" gives the subject a second main verb.",
  "detail": "Appositive"
 },
 {
  "id": "P14-S10",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "It is essential that a statistician _______ whether the data satisfy the assumptions of a test before drawing conclusions from its results.",
  "options": [
   "verifies",
   "verified",
   "will verify",
   "verify"
  ],
  "answer": 3,
  "explanation": "After \"It is essential that\", standard written American English uses the base-form subjunctive: \"a statistician verify\". \"verifies\" is the ordinary present-tense form, which is not used in this structure.",
  "detail": "Subjunctive after \"essential that\""
 },
 {
  "id": "P14-S11",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "Some cryptographic hash functions are _______ that finding two inputs that produce the same output would take conventional computers longer than the age of the universe.",
  "options": [
   "such secure",
   "so secure as",
   "so secure",
   "too secure"
  ],
  "answer": 2,
  "explanation": "An adjective alone followed by a result clause takes \"so + adjective + that\": \"so secure that\". \"such\" must be followed by a noun phrase, and \"too secure\" cannot introduce a \"that\" clause.",
  "detail": "so ... that"
 },
 {
  "id": "P14-S12",
  "part": "Part A: Structure",
  "topic": "Reduced Adverb Clauses",
  "question": "Once _______, a well-designed sorting algorithm can be reused across countless programs without any modification to its underlying logic.",
  "options": [
   "it implemented correctly",
   "implementing correctly",
   "implemented correctly",
   "correctly implementing it"
  ],
  "answer": 2,
  "explanation": "\"Once implemented correctly\" is a reduced form of \"Once it has been implemented correctly\"; the passive participle fits because the algorithm is implemented by someone. \"implementing correctly\" is active, wrongly making the algorithm the one doing the implementing.",
  "detail": "Reduced adverb clause (once + past participle)"
 },
 {
  "id": "P14-S13",
  "part": "Part A: Structure",
  "topic": "Parallel Structure",
  "question": "Data scientists typically spend much of their time collecting raw information, cleaning it of errors, and _______ before any statistical model can be applied.",
  "options": [
   "to organize it into tables",
   "organizing it into tables",
   "they organize it into tables",
   "organization of it into tables"
  ],
  "answer": 1,
  "explanation": "Items in a series must be parallel; after \"collecting\" and \"cleaning\", the third item must also be an -ing form, \"organizing it into tables\". \"to organize it into tables\" switches to an infinitive and breaks the parallel structure.",
  "detail": "Parallel structure in a series"
 },
 {
  "id": "P14-S14",
  "part": "Part A: Structure",
  "topic": "Paired Conjunctions",
  "question": "The Fibonacci sequence appears not only in pure number theory _______ in computer science, where it describes the worst-case behavior of the Euclidean algorithm for finding greatest common divisors.",
  "options": [
   "and also",
   "but also",
   "but it also",
   "as well as also"
  ],
  "answer": 1,
  "explanation": "The correlative conjunction \"not only\" must be completed by \"but also\". \"but it also\" adds a subject with no verb, and \"and also\" is not the correct partner for \"not only\".",
  "detail": "not only ... but also"
 },
 {
  "id": "P14-S15",
  "part": "Part A: Structure",
  "topic": "Participial Phrases",
  "question": "Having analyzed millions of game positions, _______ that certain opening moves in chess gave one side a measurable advantage.",
  "options": [
   "the computer scientists concluded",
   "the conclusion of the computer scientists was",
   "it was concluded by the computer scientists",
   "the computer scientists' conclusion was"
  ],
  "answer": 0,
  "explanation": "The subject right after an introductory participial phrase must be the one who performed the action; the computer scientists did the analyzing. \"the conclusion of the computer scientists was\" makes \"the conclusion\" the doer, creating a dangling modifier.",
  "detail": "Introductory participial phrase (correct agent)"
 },
 {
  "id": "P14-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "rapid",
    "underline": true,
    "label": "A"
   },
   {
    "text": " growth of computing power over the past several decades ",
    "underline": false
   },
   {
    "text": "have made",
    "underline": true,
    "label": "B"
   },
   {
    "text": " it possible to simulate ",
    "underline": false
   },
   {
    "text": "complex",
    "underline": true,
    "label": "C"
   },
   {
    "text": " systems that were once ",
    "underline": false
   },
   {
    "text": "far too",
    "underline": true,
    "label": "D"
   },
   {
    "text": " difficult to model.",
    "underline": false
   }
  ],
  "options": [
   "rapid",
   "have made",
   "complex",
   "far too"
  ],
  "answer": 1,
  "correction": "have made → has made",
  "explanation": "The subject is the singular noun \"growth\", not \"decades\" in the intervening phrase, so the verb must be singular: \"has made\".",
  "detail": "Subject-verb agreement"
 },
 {
  "id": "P14-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "A prime number ",
    "underline": false
   },
   {
    "text": "is defined as",
    "underline": true,
    "label": "A"
   },
   {
    "text": " a whole number greater than one whose only divisors are one and ",
    "underline": false
   },
   {
    "text": "themselves",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", a property that makes ",
    "underline": false
   },
   {
    "text": "such",
    "underline": true,
    "label": "C"
   },
   {
    "text": " numbers ",
    "underline": false
   },
   {
    "text": "essential to",
    "underline": true,
    "label": "D"
   },
   {
    "text": " modern encryption.",
    "underline": false
   }
  ],
  "options": [
   "is defined as",
   "themselves",
   "such",
   "essential to"
  ],
  "answer": 1,
  "correction": "themselves → itself",
  "explanation": "The reflexive pronoun refers to the singular \"a whole number\", so it must be \"itself\", not the plural \"themselves\".",
  "detail": "Pronoun-antecedent agreement"
 },
 {
  "id": "P14-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Statistical software allows researchers to analyze ",
    "underline": false
   },
   {
    "text": "large",
    "underline": true,
    "label": "A"
   },
   {
    "text": " data sets in seconds, a task that once required teams of clerks working ",
    "underline": false
   },
   {
    "text": "for weeks",
    "underline": true,
    "label": "B"
   },
   {
    "text": " and that was ",
    "underline": false
   },
   {
    "text": "often",
    "underline": true,
    "label": "C"
   },
   {
    "text": " performed ",
    "underline": false
   },
   {
    "text": "inaccurate",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "large",
   "for weeks",
   "often",
   "inaccurate"
  ],
  "answer": 3,
  "correction": "inaccurate → inaccurately",
  "explanation": "The word modifies the verb \"performed\", so it must be the adverb \"inaccurately\", not the adjective \"inaccurate\".",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P14-W04",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "One of the oldest ",
    "underline": false
   },
   {
    "text": "algorithm",
    "underline": true,
    "label": "A"
   },
   {
    "text": " still in use today, Euclid's method for finding the greatest common divisor ",
    "underline": false
   },
   {
    "text": "of two",
    "underline": true,
    "label": "B"
   },
   {
    "text": " integers relies on ",
    "underline": false
   },
   {
    "text": "repeated",
    "underline": true,
    "label": "C"
   },
   {
    "text": " division ",
    "underline": false
   },
   {
    "text": "rather than",
    "underline": true,
    "label": "D"
   },
   {
    "text": " factorization.",
    "underline": false
   }
  ],
  "options": [
   "algorithm",
   "of two",
   "repeated",
   "rather than"
  ],
  "answer": 0,
  "correction": "algorithm → algorithms",
  "explanation": "\"One of the\" + superlative must be followed by a plural noun, so \"algorithm\" should be \"algorithms\".",
  "detail": "Plural noun after \"one of the\""
 },
 {
  "id": "P14-W05",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "amount",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of possible passwords grows exponentially as each additional character is added, which is why longer passwords are ",
    "underline": false
   },
   {
    "text": "considerably",
    "underline": true,
    "label": "B"
   },
   {
    "text": " harder to ",
    "underline": false
   },
   {
    "text": "crack",
    "underline": true,
    "label": "C"
   },
   {
    "text": " than ",
    "underline": false
   },
   {
    "text": "shorter ones",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "amount",
   "considerably",
   "crack",
   "shorter ones"
  ],
  "answer": 0,
  "correction": "amount → number",
  "explanation": "\"Passwords\" is a countable plural noun, so it takes \"number\"; \"amount\" is used only with uncountable nouns.",
  "detail": "Countable vs. uncountable (amount/number)"
 },
 {
  "id": "P14-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "In a well-designed experiment, researchers assign subjects ",
    "underline": false
   },
   {
    "text": "randomly",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to groups so that any differences ",
    "underline": false
   },
   {
    "text": "observed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in the outcome can ",
    "underline": false
   },
   {
    "text": "attributed",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to the treatment rather than to ",
    "underline": false
   },
   {
    "text": "other",
    "underline": true,
    "label": "D"
   },
   {
    "text": " factors.",
    "underline": false
   }
  ],
  "options": [
   "randomly",
   "observed",
   "attributed",
   "other"
  ],
  "answer": 2,
  "correction": "attributed → be attributed",
  "explanation": "A modal must be followed by a base-form verb; because the differences receive the action, the passive \"can be attributed\" is required.",
  "detail": "Verb form after a modal"
 },
 {
  "id": "P14-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "By the 1890s, Georg Cantor, ",
    "underline": false
   },
   {
    "text": "whose",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ideas about infinity were controversial in his lifetime, had ",
    "underline": false
   },
   {
    "text": "wrote",
    "underline": true,
    "label": "B"
   },
   {
    "text": " several papers demonstrating that some infinite sets are ",
    "underline": false
   },
   {
    "text": "strictly",
    "underline": true,
    "label": "C"
   },
   {
    "text": " larger ",
    "underline": false
   },
   {
    "text": "than others",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "whose",
   "wrote",
   "strictly",
   "than others"
  ],
  "answer": 1,
  "correction": "wrote → written",
  "explanation": "The past perfect is formed with \"had\" + past participle; the past participle of \"write\" is \"written\", not the simple past \"wrote\".",
  "detail": "Irregular past participle"
 },
 {
  "id": "P14-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Many students find the Monty Hall problem ",
    "underline": false
   },
   {
    "text": "puzzling",
    "underline": true,
    "label": "A"
   },
   {
    "text": " because the correct strategy, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " is to switch doors, seems to contradict ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "C"
   },
   {
    "text": " intuition, and even professional mathematicians have been ",
    "underline": false
   },
   {
    "text": "confusing",
    "underline": true,
    "label": "D"
   },
   {
    "text": " by it.",
    "underline": false
   }
  ],
  "options": [
   "puzzling",
   "which",
   "their",
   "confusing"
  ],
  "answer": 3,
  "correction": "confusing → confused",
  "explanation": "The mathematicians experience the feeling and the agent is given with \"by it\", so the past participle \"confused\" is needed, not \"confusing\".",
  "detail": "Present vs. past participle adjective"
 },
 {
  "id": "P14-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Programmers who want ",
    "underline": false
   },
   {
    "text": "avoiding",
    "underline": true,
    "label": "A"
   },
   {
    "text": " subtle errors in their code often write automated tests ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "B"
   },
   {
    "text": " check whether each function behaves ",
    "underline": false
   },
   {
    "text": "as expected",
    "underline": true,
    "label": "C"
   },
   {
    "text": " under ",
    "underline": false
   },
   {
    "text": "a variety of",
    "underline": true,
    "label": "D"
   },
   {
    "text": " conditions.",
    "underline": false
   }
  ],
  "options": [
   "avoiding",
   "that",
   "as expected",
   "a variety of"
  ],
  "answer": 0,
  "correction": "avoiding → to avoid",
  "explanation": "The verb \"want\" is followed by an infinitive, not a gerund, so it should be \"want to avoid\".",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P14-W10",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "A good statistical graph should present data clearly, ",
    "underline": false
   },
   {
    "text": "avoid",
    "underline": true,
    "label": "A"
   },
   {
    "text": " misleading scales, and ",
    "underline": false
   },
   {
    "text": "highlighting",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the patterns ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the analyst wishes ",
    "underline": false
   },
   {
    "text": "to communicate",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "avoid",
   "highlighting",
   "that",
   "to communicate"
  ],
  "answer": 1,
  "correction": "highlighting → highlight",
  "explanation": "The three verbs after \"should\" must be parallel base forms: \"present\", \"avoid\", and \"highlight\", not \"highlighting\".",
  "detail": "Parallel structure"
 },
 {
  "id": "P14-W11",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Of all the sorting algorithms commonly ",
    "underline": false
   },
   {
    "text": "taught",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in introductory courses, quicksort is ",
    "underline": false
   },
   {
    "text": "generally",
    "underline": true,
    "label": "B"
   },
   {
    "text": " considered one of the ",
    "underline": false
   },
   {
    "text": "most fastest",
    "underline": true,
    "label": "C"
   },
   {
    "text": " in practice, although its worst-case ",
    "underline": false
   },
   {
    "text": "performance",
    "underline": true,
    "label": "D"
   },
   {
    "text": " is poor.",
    "underline": false
   }
  ],
  "options": [
   "taught",
   "generally",
   "most fastest",
   "performance"
  ],
  "answer": 2,
  "correction": "most fastest → fastest",
  "explanation": "\"Fastest\" is already a superlative, so adding \"most\" is a double superlative; it should be \"one of the fastest\".",
  "detail": "Superlative form"
 },
 {
  "id": "P14-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "Long before electronic computers ",
    "underline": false
   },
   {
    "text": "existed",
    "underline": true,
    "label": "A"
   },
   {
    "text": ", Ada Lovelace published ",
    "underline": false
   },
   {
    "text": "a detailed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " description of ",
    "underline": false
   },
   {
    "text": "a",
    "underline": true,
    "label": "C"
   },
   {
    "text": " algorithm for computing Bernoulli numbers on Charles Babbage's proposed Analytical Engine, and many historians regard that algorithm as the ",
    "underline": false
   },
   {
    "text": "first published",
    "underline": true,
    "label": "D"
   },
   {
    "text": " computer program.",
    "underline": false
   }
  ],
  "options": [
   "existed",
   "a detailed",
   "a",
   "first published"
  ],
  "answer": 2,
  "correction": "a → an",
  "explanation": "\"Algorithm\" begins with a vowel sound, so the indefinite article must be \"an\", not \"a\".",
  "detail": "Article (a/an)"
 },
 {
  "id": "P14-W13",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "The reliability of ",
    "underline": false
   },
   {
    "text": "any",
    "underline": true,
    "label": "A"
   },
   {
    "text": " survey's conclusions depends heavily ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "B"
   },
   {
    "text": " how carefully its sample was selected, since even a ",
    "underline": false
   },
   {
    "text": "very large",
    "underline": true,
    "label": "C"
   },
   {
    "text": " sample can produce ",
    "underline": false
   },
   {
    "text": "misleading",
    "underline": true,
    "label": "D"
   },
   {
    "text": " results if it is biased.",
    "underline": false
   }
  ],
  "options": [
   "any",
   "in",
   "very large",
   "misleading"
  ],
  "answer": 1,
  "correction": "in → on",
  "explanation": "The verb \"depend\" takes the preposition \"on\", so the phrase should be \"depends heavily on\".",
  "detail": "Preposition in a fixed expression"
 },
 {
  "id": "P14-W14",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "As integrated circuits improved during the late twentieth century, the number of transistors ",
    "underline": false
   },
   {
    "text": "placed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " on a single chip ",
    "underline": false
   },
   {
    "text": "raised",
    "underline": true,
    "label": "B"
   },
   {
    "text": " roughly as Gordon Moore ",
    "underline": false
   },
   {
    "text": "had predicted",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", doubling about ",
    "underline": false
   },
   {
    "text": "every two",
    "underline": true,
    "label": "D"
   },
   {
    "text": " years.",
    "underline": false
   }
  ],
  "options": [
   "placed",
   "raised",
   "had predicted",
   "every two"
  ],
  "answer": 1,
  "correction": "raised → rose",
  "explanation": "\"Raise\" is transitive and needs an object; with no object, the intransitive verb \"rise\" is needed, so the past form should be \"rose\".",
  "detail": "Word choice (rise/raise)"
 },
 {
  "id": "P14-W15",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "Because most decimal fractions cannot be represented ",
    "underline": false
   },
   {
    "text": "exactly",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in binary, tiny rounding errors ",
    "underline": false
   },
   {
    "text": "may accumulate",
    "underline": true,
    "label": "B"
   },
   {
    "text": " during a long computation, so programmers ",
    "underline": false
   },
   {
    "text": "sometimes",
    "underline": true,
    "label": "C"
   },
   {
    "text": " check intermediate values and then ",
    "underline": false
   },
   {
    "text": "return back",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to earlier steps to locate the source of a discrepancy.",
    "underline": false
   }
  ],
  "options": [
   "exactly",
   "may accumulate",
   "sometimes",
   "return back"
  ],
  "answer": 3,
  "correction": "return back → return",
  "explanation": "\"Return\" already means \"go back\", so \"return back\" is redundant; \"back\" should be removed.",
  "detail": "Redundancy"
 },
 {
  "id": "P14-W16",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Gödel's first incompleteness theorem shows that no consistent formal system capable of expressing basic arithmetic can ",
    "underline": false
   },
   {
    "text": "never",
    "underline": true,
    "label": "A"
   },
   {
    "text": " prove ",
    "underline": false
   },
   {
    "text": "all",
    "underline": true,
    "label": "B"
   },
   {
    "text": " true statements ",
    "underline": false
   },
   {
    "text": "about",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the natural ",
    "underline": false
   },
   {
    "text": "numbers",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "never",
   "all",
   "about",
   "numbers"
  ],
  "answer": 0,
  "correction": "never → ever",
  "explanation": "The sentence already contains the negative \"no\", so \"never\" creates a double negative; the correct word is \"ever\".",
  "detail": "Double negative"
 },
 {
  "id": "P14-W17",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "The term algorithm ",
    "underline": false
   },
   {
    "text": "derives",
    "underline": true,
    "label": "A"
   },
   {
    "text": " from the name of al-Khwarizmi, a ninth-century Persian scholar ",
    "underline": false
   },
   {
    "text": "whose",
    "underline": true,
    "label": "B"
   },
   {
    "text": " book on Hindu-Arabic numerals, translated into Latin, ",
    "underline": false
   },
   {
    "text": "has introduced",
    "underline": true,
    "label": "C"
   },
   {
    "text": " those numerals to many European readers ",
    "underline": false
   },
   {
    "text": "more than",
    "underline": true,
    "label": "D"
   },
   {
    "text": " eight centuries ago.",
    "underline": false
   }
  ],
  "options": [
   "derives",
   "whose",
   "has introduced",
   "more than"
  ],
  "answer": 2,
  "correction": "has introduced → introduced",
  "explanation": "A completed action at a specific past time marked by \"ago\" requires the simple past \"introduced\", not the present perfect.",
  "detail": "Tense with a time marker (ago)"
 },
 {
  "id": "P14-W18",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Grace Hopper, ",
    "underline": false
   },
   {
    "text": "a",
    "underline": true,
    "label": "A"
   },
   {
    "text": " pioneering computer scientist, helped develop COBOL, a programming language ",
    "underline": false
   },
   {
    "text": "designed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " for business applications, and she championed the idea of compilers, ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "C"
   },
   {
    "text": " translate human-readable instructions into ",
    "underline": false
   },
   {
    "text": "machine code",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "a",
   "designed",
   "who",
   "machine code"
  ],
  "answer": 2,
  "correction": "who → which",
  "explanation": "The antecedent \"compilers\" refers to programs, not people, so the relative pronoun must be \"which\" (or \"that\"), not \"who\".",
  "detail": "Relative pronoun (who/which)"
 },
 {
  "id": "P14-W19",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Before a new encryption standard is adopted, experts evaluate candidate algorithms ",
    "underline": false
   },
   {
    "text": "according to",
    "underline": true,
    "label": "A"
   },
   {
    "text": " several ",
    "underline": false
   },
   {
    "text": "strict",
    "underline": true,
    "label": "B"
   },
   {
    "text": " requirements; the most important of these ",
    "underline": false
   },
   {
    "text": "is",
    "underline": true,
    "label": "C"
   },
   {
    "text": " security, but speed and simplicity are also key ",
    "underline": false
   },
   {
    "text": "criterias",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "according to",
   "strict",
   "is",
   "criterias"
  ],
  "answer": 3,
  "correction": "criterias → criteria",
  "explanation": "\"Criteria\" is already the plural of \"criterion\", so \"criterias\" is an incorrect double plural.",
  "detail": "Irregular plural noun (criteria)"
 },
 {
  "id": "P14-W20",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "invent",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the electronic spreadsheet in the late 1970s ",
    "underline": false
   },
   {
    "text": "transformed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " accounting and ",
    "underline": false
   },
   {
    "text": "financial",
    "underline": true,
    "label": "C"
   },
   {
    "text": " planning by allowing users to see the ",
    "underline": false
   },
   {
    "text": "effects",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of changing a single value instantly.",
    "underline": false
   }
  ],
  "options": [
   "invent",
   "transformed",
   "financial",
   "effects"
  ],
  "answer": 0,
  "correction": "invent → invention",
  "explanation": "After \"The\" and before \"of\", a noun is required; \"invent\" is a verb, so it should be \"invention\".",
  "detail": "Word form (noun vs. verb)"
 },
 {
  "id": "P14-W21",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "During training, an artificial neural network ",
    "underline": false
   },
   {
    "text": "gradually",
    "underline": true,
    "label": "A"
   },
   {
    "text": " adjusts ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "B"
   },
   {
    "text": " internal weights so that the difference between ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "C"
   },
   {
    "text": " predictions and the correct answers ",
    "underline": false
   },
   {
    "text": "becomes",
    "underline": true,
    "label": "D"
   },
   {
    "text": " smaller.",
    "underline": false
   }
  ],
  "options": [
   "gradually",
   "their",
   "its",
   "becomes"
  ],
  "answer": 1,
  "correction": "their → its",
  "explanation": "The possessive refers to the singular \"an artificial neural network\", so it must be \"its\", matching the later \"its predictions\".",
  "detail": "Pronoun form (its/their)"
 },
 {
  "id": "P14-W22",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Even the ",
    "underline": false
   },
   {
    "text": "most carefully",
    "underline": true,
    "label": "A"
   },
   {
    "text": " tested software may contain bugs, since programmers, ",
    "underline": false
   },
   {
    "text": "like",
    "underline": true,
    "label": "B"
   },
   {
    "text": " all people, ",
    "underline": false
   },
   {
    "text": "occasionally",
    "underline": true,
    "label": "C"
   },
   {
    "text": " overlook unusual cases and make several ",
    "underline": false
   },
   {
    "text": "kind",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of errors when writing complex code.",
    "underline": false
   }
  ],
  "options": [
   "most carefully",
   "like",
   "occasionally",
   "kind"
  ],
  "answer": 3,
  "correction": "kind → kinds",
  "explanation": "The quantifier \"several\" must be followed by a plural countable noun, so \"kind\" should be \"kinds\".",
  "detail": "Plural noun after a quantifier"
 },
 {
  "id": "P14-W23",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "PageRank, an algorithm ",
    "underline": false
   },
   {
    "text": "originally",
    "underline": true,
    "label": "A"
   },
   {
    "text": " developed at Stanford University, ranks web pages ",
    "underline": false
   },
   {
    "text": "partly",
    "underline": true,
    "label": "B"
   },
   {
    "text": " by counting the ",
    "underline": false
   },
   {
    "text": "number of",
    "underline": true,
    "label": "C"
   },
   {
    "text": " links ",
    "underline": false
   },
   {
    "text": "what",
    "underline": true,
    "label": "D"
   },
   {
    "text": " point to them from other pages.",
    "underline": false
   }
  ],
  "options": [
   "originally",
   "partly",
   "number of",
   "what"
  ],
  "answer": 3,
  "correction": "what → that",
  "explanation": "An adjective clause modifying the noun \"links\" needs the relative pronoun \"that\" (or \"which\"); \"what\" cannot follow a noun antecedent.",
  "detail": "Relative pronoun misuse (what/that)"
 },
 {
  "id": "P14-W24",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Graph theory is often traced to 1736, when Leonhard Euler showed that it was ",
    "underline": false
   },
   {
    "text": "impossible",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to walk through the city of Königsberg crossing ",
    "underline": false
   },
   {
    "text": "each of",
    "underline": true,
    "label": "B"
   },
   {
    "text": " its seven bridges exactly once, and ",
    "underline": false
   },
   {
    "text": "another",
    "underline": true,
    "label": "C"
   },
   {
    "text": " mathematicians later extended his methods to ",
    "underline": false
   },
   {
    "text": "many",
    "underline": true,
    "label": "D"
   },
   {
    "text": " new problems.",
    "underline": false
   }
  ],
  "options": [
   "impossible",
   "each of",
   "another",
   "many"
  ],
  "answer": 2,
  "correction": "another → other",
  "explanation": "\"Another\" is used only with a singular noun; before the plural \"mathematicians\", \"other\" is required.",
  "detail": "Word choice (other/another)"
 },
 {
  "id": "P14-W25",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Much",
    "underline": true,
    "label": "A"
   },
   {
    "text": " modern programming languages, such as Java and Python, ",
    "underline": false
   },
   {
    "text": "automatically",
    "underline": true,
    "label": "B"
   },
   {
    "text": " reclaim memory that is no longer in use, sparing programmers the ",
    "underline": false
   },
   {
    "text": "tedious",
    "underline": true,
    "label": "C"
   },
   {
    "text": " task of ",
    "underline": false
   },
   {
    "text": "freeing",
    "underline": true,
    "label": "D"
   },
   {
    "text": " it by hand.",
    "underline": false
   }
  ],
  "options": [
   "Much",
   "automatically",
   "tedious",
   "freeing"
  ],
  "answer": 0,
  "correction": "Much → Many",
  "explanation": "\"Languages\" is a plural countable noun, so it takes \"Many\"; \"Much\" is used only with uncountable nouns.",
  "detail": "Countable vs. uncountable (much/many)"
 },
 {
  "id": "P15-S01",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the late eighteenth century _______ able to determine longitude at sea with reliable accuracy, largely thanks to the marine chronometer perfected by John Harrison.",
  "options": [
   "navigators were",
   "were navigators being",
   "navigators had been",
   "were navigators"
  ],
  "answer": 3,
  "explanation": "When a sentence opens with \"Not until ...\", the subject and auxiliary of the main clause must be inverted, so \"were navigators\" is required. \"navigators were\" keeps normal word order, and \"were navigators being\" adds an unnecessary and ungrammatical \"being\" before \"able\".",
  "detail": "Inversion after a negative expression"
 },
 {
  "id": "P15-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ the Northwest Passage had been sought by European explorers for centuries, it was not successfully navigated by ship until Roald Amundsen's expedition completed the voyage in 1906.",
  "options": [
   "Despite of",
   "Although",
   "Even",
   "Nevertheless"
  ],
  "answer": 1,
  "explanation": "A full clause (\"the Northwest Passage had been sought ...\") needs a subordinating conjunction of contrast, so \"Although\" is correct. \"Despite of\" is not standard English (the forms are \"despite\" or \"in spite of\", both prepositions), \"Even\" alone is an adverb that cannot introduce a clause, and \"Nevertheless\" is a sentence adverb that cannot make the first clause dependent.",
  "detail": "Adverb-clause connector vs. preposition"
 },
 {
  "id": "P15-S03",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "The Strait of Magellan, _______ the southern tip of mainland South America from Tierra del Fuego, provided sixteenth-century sailors with a passage between the Atlantic and Pacific oceans.",
  "options": [
   "separating",
   "it separates",
   "which separating",
   "separated"
  ],
  "answer": 0,
  "explanation": "The present participle \"separating\" reduces the clause \"which separates\" and takes the object \"the southern tip\". \"separated\" is a passive participle that cannot take that object, and \"which separating\" mixes a relative pronoun with a participle and lacks a finite verb.",
  "detail": "Reduced adjective clause (participial phrase)"
 },
 {
  "id": "P15-S04",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "Mercator's projection, first published in 1569 as a world map intended for navigators, _______ lines of constant compass bearing as straight lines, although it greatly distorts the size of landmasses near the poles.",
  "options": [
   "represents",
   "representing",
   "which represents",
   "to represent"
  ],
  "answer": 0,
  "explanation": "The subject \"Mercator's projection\" needs a main verb, and only \"represents\" supplies one. \"representing\", \"which represents\" and \"to represent\" all leave the main clause without a finite verb.",
  "detail": "Missing main verb"
 },
 {
  "id": "P15-S05",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ Christopher Columbus had reached the outskirts of Asia, rather than a continent unknown to Europeans, was a conviction he apparently held until his death in 1506.",
  "options": [
   "What",
   "Because",
   "That",
   "It was"
  ],
  "answer": 2,
  "explanation": "A complete statement used as the subject of \"was\" must be introduced by \"That\". \"What\" would need a missing element inside the clause, but \"had reached the outskirts of Asia\" is already complete; \"Because\" makes an adverb clause and leaves \"was\" without a subject.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P15-S06",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ the battle on Mactan in 1521, he would have personally led the first expedition to complete a circumnavigation of the globe.",
  "options": [
   "If Magellan survived",
   "Had Magellan survived",
   "Magellan had survived",
   "Were Magellan survived"
  ],
  "answer": 1,
  "explanation": "An unreal past condition can drop \"if\" and invert \"had\": \"Had Magellan survived\" matches \"would have led\". \"If Magellan survived\" uses the wrong tense for a past counterfactual, and \"Magellan had survived\" creates two independent clauses joined only by a comma. \"Were Magellan survived\" wrongly combines the \"were\" inversion (used for present unreal conditions) with a past participle, producing an ungrammatical passive.",
  "detail": "Conditional inversion without \"if\""
 },
 {
  "id": "P15-S07",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The farther north early Arctic expeditions ventured, _______ they faced from pack ice, extreme cold, and dwindling supplies.",
  "options": [
   "the dangers greater",
   "greater were the dangers",
   "the greatest dangers",
   "the greater the dangers"
  ],
  "answer": 3,
  "explanation": "The parallel comparative pattern \"The farther ..., the greater ...\" requires \"the\" plus a comparative adjective before the noun: \"the greater the dangers\". \"greater were the dangers\" lacks \"the\", and \"the greatest dangers\" uses a superlative instead of a comparative.",
  "detail": "Double comparative (the more ... the more)"
 },
 {
  "id": "P15-S08",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the launch of the first Landsat satellite in 1972, the surface of the Earth _______ continuously from orbit, giving cartographers an unprecedented record of changing coastlines and forests.",
  "options": [
   "has photographed",
   "has been imaged",
   "was being imaged",
   "is imaging"
  ],
  "answer": 1,
  "explanation": "\"Since 1972\" calls for the present perfect, and the surface receives the action, so the passive \"has been imaged\" is correct. \"has photographed\" is active, wrongly making the surface the photographer, and \"was being imaged\" does not fit with \"since\".",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P15-S09",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "_______, Ptolemy compiled a Geography that listed the coordinates of thousands of places and shaped European mapmaking for centuries.",
  "options": [
   "He was a scholar in second-century Alexandria",
   "Being that a scholar in second-century Alexandria",
   "A scholar living in second-century Alexandria",
   "Who was a scholar in second-century Alexandria"
  ],
  "answer": 2,
  "explanation": "An appositive noun phrase, \"A scholar living in second-century Alexandria\", can rename the subject \"Ptolemy\". \"He was a scholar ...\" is a full clause that creates a comma splice, and \"Who was ...\" cannot begin a sentence as a relative clause.",
  "detail": "Appositive"
 },
 {
  "id": "P15-S10",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The coastline of Antarctica was _______ by ice and fog that its outline remained largely unmapped until well into the twentieth century.",
  "options": [
   "such obscured",
   "so heavily obscured",
   "very heavily obscured",
   "so heavy obscured"
  ],
  "answer": 1,
  "explanation": "The result pattern \"so + adverb/adjective + that\" requires \"so heavily obscured\". \"very\" cannot pair with \"that\" to express result, \"such\" is used before a noun, and \"heavy\" is an adjective where an adverb is needed to modify \"obscured\".",
  "detail": "so ... that"
 },
 {
  "id": "P15-S11",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "At the mouth of the Amazon River, which discharges more water than any other river on Earth, _______ an island roughly the size of Switzerland called Marajó.",
  "options": [
   "it lies",
   "lying",
   "lies",
   "where lies"
  ],
  "answer": 2,
  "explanation": "When an adverbial of place begins the sentence, the verb can precede the subject: \"lies an island ...\". \"it lies\" adds a redundant subject, \"lying\" is not a finite verb, and \"where lies\" turns the main clause into a dependent one.",
  "detail": "Inversion after a place expression"
 },
 {
  "id": "P15-S12",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "Many nineteenth-century geographical societies required that every expedition they funded _______ detailed records of its route, including compass bearings and estimated distances.",
  "options": [
   "keep",
   "keeps",
   "to keep",
   "keeping"
  ],
  "answer": 0,
  "explanation": "After verbs of demand such as \"required that\", standard American English uses the base-form subjunctive: \"every expedition ... keep\". \"keeps\" is the ordinary indicative, and \"to keep\" and \"keeping\" are not finite verbs for the that-clause.",
  "detail": "Subjunctive after \"require that\""
 },
 {
  "id": "P15-S13",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "_______ the Portuguese navigator Bartolomeu Dias rounded the southern tip of Africa, opening a sea route that later led Vasco da Gama to India.",
  "options": [
   "In 1488 it was when",
   "It was in 1488 when that",
   "Was it in 1488 that",
   "It was in 1488 that"
  ],
  "answer": 3,
  "explanation": "The cleft pattern \"It was + focus + that + clause\" gives \"It was in 1488 that Bartolomeu Dias rounded ...\". \"It was in 1488 when that\" doubles the connector, and \"Was it in 1488 that\" turns the statement into a question.",
  "detail": "Cleft sentence (it was ... that)"
 },
 {
  "id": "P15-S14",
  "part": "Part A: Structure",
  "topic": "Reduced Adverb Clauses",
  "question": "Once _______ accurately by the Great Trigonometrical Survey of India in the 1850s, the summit then known as Peak XV was recognized as the highest mountain in the world.",
  "options": [
   "measured",
   "it measured",
   "measuring",
   "had measured"
  ],
  "answer": 0,
  "explanation": "\"Once measured\" is a reduced form of \"Once it was measured\", with the passive participle agreeing with the subject \"the summit\". \"it measured\" is active and illogical, and \"measuring\" would mean the summit did the measuring.",
  "detail": "Reduced adverb clause (once + past participle)"
 },
 {
  "id": "P15-S15",
  "part": "Part A: Structure",
  "topic": "Paired Conjunctions",
  "question": "The voyages of James Cook in the Pacific not only produced remarkably accurate charts of New Zealand and eastern Australia _______ valuable observations of plants, animals, and peoples unknown to Europeans.",
  "options": [
   "but also they recorded",
   "and also recording",
   "but also recording",
   "but also recorded"
  ],
  "answer": 3,
  "explanation": "\"Not only ... but also\" must join parallel elements; \"produced\" is a past-tense verb, so \"but also recorded\" is required. \"but also recording\" breaks the parallelism, and \"but also they recorded\" adds an unnecessary subject.",
  "detail": "Correlative conjunction (not only ... but also)"
 },
 {
  "id": "P15-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "detailed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " charts produced by Portuguese pilots during the fifteenth century ",
    "underline": false
   },
   {
    "text": "were",
    "underline": true,
    "label": "B"
   },
   {
    "text": " closely guarded, because the knowledge of coastal routes ",
    "underline": false
   },
   {
    "text": "were considered",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a valuable ",
    "underline": false
   },
   {
    "text": "state",
    "underline": true,
    "label": "D"
   },
   {
    "text": " secret.",
    "underline": false
   }
  ],
  "options": [
   "detailed",
   "were",
   "were considered",
   "state"
  ],
  "answer": 2,
  "correction": "were considered → was considered",
  "explanation": "The subject of the second clause is the singular noun \"knowledge\", not \"routes\" in the intervening phrase, so the verb must be \"was considered\", not \"were considered\".",
  "detail": "Subject–verb agreement"
 },
 {
  "id": "P15-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Polynesian navigators, ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "A"
   },
   {
    "text": " crossed vast stretches of the Pacific without instruments, relied on ",
    "underline": false
   },
   {
    "text": "his",
    "underline": true,
    "label": "B"
   },
   {
    "text": " knowledge of stars, ocean swells, and bird flight ",
    "underline": false
   },
   {
    "text": "to locate",
    "underline": true,
    "label": "C"
   },
   {
    "text": " islands far ",
    "underline": false
   },
   {
    "text": "beyond",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the horizon.",
    "underline": false
   }
  ],
  "options": [
   "who",
   "his",
   "to locate",
   "beyond"
  ],
  "answer": 1,
  "correction": "his → their",
  "explanation": "The pronoun refers to the plural noun \"navigators\", so it must be \"their\", not the singular \"his\".",
  "detail": "Pronoun–antecedent agreement"
 },
 {
  "id": "P15-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "The Moroccan ",
    "underline": false
   },
   {
    "text": "scholar",
    "underline": true,
    "label": "A"
   },
   {
    "text": " Ibn Battuta journeyed across ",
    "underline": false
   },
   {
    "text": "much of",
    "underline": true,
    "label": "B"
   },
   {
    "text": " North Africa, the Middle East, and Asia in the fourteenth century, and his memoir ",
    "underline": false
   },
   {
    "text": "describes",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the places he visited in ",
    "underline": false
   },
   {
    "text": "remarkable vivid",
    "underline": true,
    "label": "D"
   },
   {
    "text": " detail.",
    "underline": false
   }
  ],
  "options": [
   "scholar",
   "much of",
   "describes",
   "remarkable vivid"
  ],
  "answer": 3,
  "correction": "remarkable vivid → remarkably vivid",
  "explanation": "An adverb is needed to modify the adjective \"vivid\", so \"remarkable vivid\" should be \"remarkably vivid\".",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P15-W04",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Lake Baikal in Siberia, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " holds roughly a fifth of the world's unfrozen surface fresh water, is ",
    "underline": false
   },
   {
    "text": "also",
    "underline": true,
    "label": "B"
   },
   {
    "text": " one of the ",
    "underline": false
   },
   {
    "text": "oldest lake",
    "underline": true,
    "label": "C"
   },
   {
    "text": " on Earth, having formed ",
    "underline": false
   },
   {
    "text": "more than",
    "underline": true,
    "label": "D"
   },
   {
    "text": " twenty million years ago.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "also",
   "oldest lake",
   "more than"
  ],
  "answer": 2,
  "correction": "oldest lake → oldest lakes",
  "explanation": "The expression \"one of the\" must be followed by a plural noun, so \"oldest lake\" should be \"oldest lakes\".",
  "detail": "Plural noun after \"one of the\""
 },
 {
  "id": "P15-W05",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Because early European mapmakers ",
    "underline": false
   },
   {
    "text": "received",
    "underline": true,
    "label": "A"
   },
   {
    "text": " only ",
    "underline": false
   },
   {
    "text": "a small amount of",
    "underline": true,
    "label": "B"
   },
   {
    "text": " reports about the interior of Africa, they often ",
    "underline": false
   },
   {
    "text": "filled",
    "underline": true,
    "label": "C"
   },
   {
    "text": " blank regions with imaginary mountains ",
    "underline": false
   },
   {
    "text": "and",
    "underline": true,
    "label": "D"
   },
   {
    "text": " decorative animals.",
    "underline": false
   }
  ],
  "options": [
   "received",
   "a small amount of",
   "filled",
   "and"
  ],
  "answer": 1,
  "correction": "a small amount of → a small number of",
  "explanation": "\"Reports\" is a countable plural noun, so it takes \"a small number of\"; \"amount\" is used only with uncountable nouns.",
  "detail": "Countable vs. uncountable noun"
 },
 {
  "id": "P15-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Sailors who lacked an accurate clock often had to ",
    "underline": false
   },
   {
    "text": "relying",
    "underline": true,
    "label": "A"
   },
   {
    "text": " on dead reckoning, a method ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "B"
   },
   {
    "text": " combined the vessel's speed, heading, and ",
    "underline": false
   },
   {
    "text": "elapsed",
    "underline": true,
    "label": "C"
   },
   {
    "text": " time to estimate ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "D"
   },
   {
    "text": " position.",
    "underline": false
   }
  ],
  "options": [
   "relying",
   "that",
   "elapsed",
   "its"
  ],
  "answer": 0,
  "correction": "relying → rely",
  "explanation": "The semi-modal \"had to\" must be followed by the base form of the verb, so \"relying\" should be \"rely\".",
  "detail": "Verb form after a modal"
 },
 {
  "id": "P15-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "By the end of the nineteenth century, surveyors had ",
    "underline": false
   },
   {
    "text": "mapped",
    "underline": true,
    "label": "A"
   },
   {
    "text": " much of ",
    "underline": false
   },
   {
    "text": "the world's",
    "underline": true,
    "label": "B"
   },
   {
    "text": " coastline, but the interiors of several continents had not yet been ",
    "underline": false
   },
   {
    "text": "drew",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "in detail",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "mapped",
   "the world's",
   "drew",
   "in detail"
  ],
  "answer": 2,
  "correction": "drew → drawn",
  "explanation": "The passive \"had not yet been\" requires the past participle of \"draw\", which is \"drawn\", not the simple past \"drew\".",
  "detail": "Irregular past participle"
 },
 {
  "id": "P15-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Members of Ernest Shackleton's crew, ",
    "underline": false
   },
   {
    "text": "stranded",
    "underline": true,
    "label": "A"
   },
   {
    "text": " on the Antarctic ice after their ship ",
    "underline": false
   },
   {
    "text": "was crushed",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", endured months of hardship before ",
    "underline": false
   },
   {
    "text": "all of them",
    "underline": true,
    "label": "C"
   },
   {
    "text": " were rescued, an outcome many historians still find ",
    "underline": false
   },
   {
    "text": "astonished",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "stranded",
   "was crushed",
   "all of them",
   "astonished"
  ],
  "answer": 3,
  "correction": "astonished → astonishing",
  "explanation": "The outcome causes the feeling of surprise, so the active -ing adjective \"astonishing\" is required; \"astonished\" describes the person who feels it.",
  "detail": "Present vs. past participle adjective"
 },
 {
  "id": "P15-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Early Norse voyagers managed ",
    "underline": false
   },
   {
    "text": "reaching",
    "underline": true,
    "label": "A"
   },
   {
    "text": " North America around the year 1000, ",
    "underline": false
   },
   {
    "text": "establishing",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a short-lived settlement at L'Anse aux Meadows in ",
    "underline": false
   },
   {
    "text": "what is now",
    "underline": true,
    "label": "C"
   },
   {
    "text": " Newfoundland, ",
    "underline": false
   },
   {
    "text": "long before",
    "underline": true,
    "label": "D"
   },
   {
    "text": " Columbus crossed the Atlantic.",
    "underline": false
   }
  ],
  "options": [
   "reaching",
   "establishing",
   "what is now",
   "long before"
  ],
  "answer": 0,
  "correction": "reaching → to reach",
  "explanation": "The verb \"manage\" is followed by an infinitive, not a gerund, so \"reaching\" should be \"to reach\".",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P15-W10",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "Geographic information systems allow researchers to ",
    "underline": false
   },
   {
    "text": "combine",
    "underline": true,
    "label": "A"
   },
   {
    "text": " data on rainfall, elevation, and population, to ",
    "underline": false
   },
   {
    "text": "measure",
    "underline": true,
    "label": "B"
   },
   {
    "text": " distances with great precision, and ",
    "underline": false
   },
   {
    "text": "producing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " maps ",
    "underline": false
   },
   {
    "text": "tailored",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to specific questions.",
    "underline": false
   }
  ],
  "options": [
   "combine",
   "measure",
   "producing",
   "tailored"
  ],
  "answer": 2,
  "correction": "producing → to produce",
  "explanation": "The three items in the series after \"allow researchers\" must be parallel infinitives, so \"producing\" should be \"to produce\" to match \"to combine\" and \"to measure\".",
  "detail": "Parallel structure"
 },
 {
  "id": "P15-W11",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Although Mount Everest rises highest above sea level, Mauna Kea in Hawaii is ",
    "underline": false
   },
   {
    "text": "actually",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "more taller",
    "underline": true,
    "label": "B"
   },
   {
    "text": " when measured from ",
    "underline": false
   },
   {
    "text": "its base",
    "underline": true,
    "label": "C"
   },
   {
    "text": " on the ocean floor to ",
    "underline": false
   },
   {
    "text": "its peak",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "actually",
   "more taller",
   "its base",
   "its peak"
  ],
  "answer": 1,
  "correction": "more taller → taller",
  "explanation": "A one-syllable adjective forms its comparative with -er alone, so \"more taller\" is a double comparative and should be \"taller\".",
  "detail": "Comparative form"
 },
 {
  "id": "P15-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "A Sahara",
    "underline": true,
    "label": "A"
   },
   {
    "text": ", which covers much of northern Africa, is ",
    "underline": false
   },
   {
    "text": "the largest",
    "underline": true,
    "label": "B"
   },
   {
    "text": " hot desert in the world, although Antarctica is larger ",
    "underline": false
   },
   {
    "text": "if",
    "underline": true,
    "label": "C"
   },
   {
    "text": " cold deserts are ",
    "underline": false
   },
   {
    "text": "included",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "A Sahara",
   "the largest",
   "if",
   "included"
  ],
  "answer": 0,
  "correction": "A Sahara → The Sahara",
  "explanation": "The name of a specific, unique desert takes the definite article, so \"A Sahara\" should be \"The Sahara\".",
  "detail": "Article misuse"
 },
 {
  "id": "P15-W13",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Zheng He's fleets, which ",
    "underline": false
   },
   {
    "text": "reached",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the coast of East Africa in the early fifteenth century, were ",
    "underline": false
   },
   {
    "text": "reportedly",
    "underline": true,
    "label": "B"
   },
   {
    "text": " composed ",
    "underline": false
   },
   {
    "text": "from",
    "underline": true,
    "label": "C"
   },
   {
    "text": " scores of vessels, some of ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "D"
   },
   {
    "text": " were far larger than European ships of the period.",
    "underline": false
   }
  ],
  "options": [
   "reached",
   "reportedly",
   "from",
   "which"
  ],
  "answer": 2,
  "correction": "from → of",
  "explanation": "The fixed expression is \"composed of\", so the preposition \"from\" should be \"of\".",
  "detail": "Preposition in a fixed expression"
 },
 {
  "id": "P15-W14",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Because global sea levels have ",
    "underline": false
   },
   {
    "text": "raised",
    "underline": true,
    "label": "A"
   },
   {
    "text": " steadily over the past century, mapmakers must ",
    "underline": false
   },
   {
    "text": "periodically",
    "underline": true,
    "label": "B"
   },
   {
    "text": " revise ",
    "underline": false
   },
   {
    "text": "the outlines",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of low-lying coasts ",
    "underline": false
   },
   {
    "text": "such as",
    "underline": true,
    "label": "D"
   },
   {
    "text": " those of Bangladesh.",
    "underline": false
   }
  ],
  "options": [
   "raised",
   "periodically",
   "the outlines",
   "such as"
  ],
  "answer": 0,
  "correction": "raised → risen",
  "explanation": "\"Raise\" is transitive and needs an object; sea levels go up by themselves, so the intransitive verb is needed: \"have risen\".",
  "detail": "Word choice (rise vs. raise)"
 },
 {
  "id": "P15-W15",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "Commanded by Juan Sebastián Elcano ",
    "underline": false
   },
   {
    "text": "after",
    "underline": true,
    "label": "A"
   },
   {
    "text": " Magellan's death, the Victoria ",
    "underline": false
   },
   {
    "text": "was",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the only ship of the original five ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "C"
   },
   {
    "text": " eventually ",
    "underline": false
   },
   {
    "text": "returned back",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to Spain in 1522.",
    "underline": false
   }
  ],
  "options": [
   "after",
   "was",
   "that",
   "returned back"
  ],
  "answer": 3,
  "correction": "returned back → returned",
  "explanation": "\"Return\" already means \"come back\", so \"returned back\" is redundant and should be simply \"returned\".",
  "detail": "Redundancy"
 },
 {
  "id": "P15-W16",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Medieval European world maps ",
    "underline": false
   },
   {
    "text": "hardly never",
    "underline": true,
    "label": "A"
   },
   {
    "text": " reflected the true proportions of the continents, ",
    "underline": false
   },
   {
    "text": "since",
    "underline": true,
    "label": "B"
   },
   {
    "text": " their makers were ",
    "underline": false
   },
   {
    "text": "more concerned",
    "underline": true,
    "label": "C"
   },
   {
    "text": " with religious symbolism ",
    "underline": false
   },
   {
    "text": "than with",
    "underline": true,
    "label": "D"
   },
   {
    "text": " accurate measurement.",
    "underline": false
   }
  ],
  "options": [
   "hardly never",
   "since",
   "more concerned",
   "than with"
  ],
  "answer": 0,
  "correction": "hardly never → hardly ever",
  "explanation": "\"Hardly\" is already negative, so combining it with \"never\" creates a double negative; the correct form is \"hardly ever\".",
  "detail": "Double negative"
 },
 {
  "id": "P15-W17",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "Working",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in Alexandria, the Greek scholar Eratosthenes ",
    "underline": false
   },
   {
    "text": "compared",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the angles of shadows in two Egyptian cities and ",
    "underline": false
   },
   {
    "text": "has estimated",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the circumference of the Earth ",
    "underline": false
   },
   {
    "text": "more than",
    "underline": true,
    "label": "D"
   },
   {
    "text": " two thousand years ago.",
    "underline": false
   }
  ],
  "options": [
   "Working",
   "compared",
   "has estimated",
   "more than"
  ],
  "answer": 2,
  "correction": "has estimated → estimated",
  "explanation": "A finished action with the past time marker \"ago\" requires the simple past, so the present perfect \"has estimated\" should be \"estimated\", parallel with \"compared\".",
  "detail": "Tense with a time marker"
 },
 {
  "id": "P15-W18",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "The Andes, which ",
    "underline": false
   },
   {
    "text": "stretch",
    "underline": true,
    "label": "A"
   },
   {
    "text": " for roughly 7,000 kilometers along ",
    "underline": false
   },
   {
    "text": "the western edge",
    "underline": true,
    "label": "B"
   },
   {
    "text": " of South America, are home to Indigenous communities ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ancestors built ",
    "underline": false
   },
   {
    "text": "an extensive",
    "underline": true,
    "label": "D"
   },
   {
    "text": " network of mountain roads.",
    "underline": false
   }
  ],
  "options": [
   "stretch",
   "the western edge",
   "which",
   "an extensive"
  ],
  "answer": 2,
  "correction": "which → whose",
  "explanation": "The relative pronoun must show possession (the communities' ancestors), so \"which\" should be \"whose\".",
  "detail": "Relative pronoun misuse"
 },
 {
  "id": "P15-W19",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Early polar explorers ",
    "underline": false
   },
   {
    "text": "were",
    "underline": true,
    "label": "A"
   },
   {
    "text": " astonished by mirages, sun dogs, and ",
    "underline": false
   },
   {
    "text": "other",
    "underline": true,
    "label": "B"
   },
   {
    "text": " optical effects, and many ",
    "underline": false
   },
   {
    "text": "of them",
    "underline": true,
    "label": "C"
   },
   {
    "text": " recorded these strange ",
    "underline": false
   },
   {
    "text": "phenomenon",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in their journals.",
    "underline": false
   }
  ],
  "options": [
   "were",
   "other",
   "of them",
   "phenomenon"
  ],
  "answer": 3,
  "correction": "phenomenon → phenomena",
  "explanation": "After the plural determiner \"these\", the plural form of \"phenomenon\" is required, which is \"phenomena\".",
  "detail": "Irregular plural noun"
 },
 {
  "id": "P15-W20",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The French ",
    "underline": false
   },
   {
    "text": "explore",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the Mekong River in the 1860s revealed that the waterway was ",
    "underline": false
   },
   {
    "text": "too",
    "underline": true,
    "label": "B"
   },
   {
    "text": " obstructed by rapids ",
    "underline": false
   },
   {
    "text": "to serve",
    "underline": true,
    "label": "C"
   },
   {
    "text": " as a trade route ",
    "underline": false
   },
   {
    "text": "into",
    "underline": true,
    "label": "D"
   },
   {
    "text": " southern China.",
    "underline": false
   }
  ],
  "options": [
   "explore",
   "too",
   "to serve",
   "into"
  ],
  "answer": 0,
  "correction": "explore → exploration",
  "explanation": "The subject position after the article \"The\" and the adjective \"French\" needs a noun, so the verb \"explore\" should be the noun \"exploration\".",
  "detail": "Word form (noun vs. verb)"
 },
 {
  "id": "P15-W21",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "Greenland, ",
    "underline": false
   },
   {
    "text": "the world's",
    "underline": true,
    "label": "A"
   },
   {
    "text": " largest island, is largely covered by an ice sheet ",
    "underline": false
   },
   {
    "text": "that is",
    "underline": true,
    "label": "B"
   },
   {
    "text": " nearly three kilometers thick ",
    "underline": false
   },
   {
    "text": "at its center",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", yet ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "D"
   },
   {
    "text": " ice-free coastal fringes support small human communities.",
    "underline": false
   }
  ],
  "options": [
   "the world's",
   "that is",
   "at its center",
   "their"
  ],
  "answer": 3,
  "correction": "their → its",
  "explanation": "The possessive refers to the singular noun \"Greenland\", so it must be \"its\", not the plural \"their\".",
  "detail": "Possessive pronoun (its vs. their)"
 },
 {
  "id": "P15-W22",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "The Nile and the Amazon are ",
    "underline": false
   },
   {
    "text": "often",
    "underline": true,
    "label": "A"
   },
   {
    "text": " compared because of their similar lengths, but ",
    "underline": false
   },
   {
    "text": "much",
    "underline": true,
    "label": "B"
   },
   {
    "text": " differences between ",
    "underline": false
   },
   {
    "text": "the two rivers",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", such as the volume of water they carry, are ",
    "underline": false
   },
   {
    "text": "far more",
    "underline": true,
    "label": "D"
   },
   {
    "text": " striking than that similarity.",
    "underline": false
   }
  ],
  "options": [
   "often",
   "much",
   "the two rivers",
   "far more"
  ],
  "answer": 1,
  "correction": "much → many",
  "explanation": "\"Differences\" is a countable plural noun, so it takes \"many\"; \"much\" is used only with uncountable nouns.",
  "detail": "Quantifiers (much vs. many)"
 },
 {
  "id": "P15-W23",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "During the Great Trigonometrical Survey of India, teams of surveyors ",
    "underline": false
   },
   {
    "text": "measured",
    "underline": true,
    "label": "A"
   },
   {
    "text": " a chain of triangles ",
    "underline": false
   },
   {
    "text": "across",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the subcontinent, and the angles of ",
    "underline": false
   },
   {
    "text": "the triangles",
    "underline": true,
    "label": "C"
   },
   {
    "text": " were checked repeatedly so that ",
    "underline": false
   },
   {
    "text": "every of",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the calculated positions would be reliable.",
    "underline": false
   }
  ],
  "options": [
   "measured",
   "across",
   "the triangles",
   "every of"
  ],
  "answer": 3,
  "correction": "every of → each of",
  "explanation": "\"Every\" cannot be followed directly by \"of\"; before \"of the + plural noun\", the correct form is \"each of\".",
  "detail": "Word choice (each vs. every)"
 },
 {
  "id": "P15-W24",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "The city of Timbuktu, ",
    "underline": false
   },
   {
    "text": "long",
    "underline": true,
    "label": "A"
   },
   {
    "text": " imagined in Europe as a place of fabulous wealth, ",
    "underline": false
   },
   {
    "text": "lays",
    "underline": true,
    "label": "B"
   },
   {
    "text": " near the southern edge of the Sahara, and few Europeans ",
    "underline": false
   },
   {
    "text": "succeeded in",
    "underline": true,
    "label": "C"
   },
   {
    "text": " reaching it ",
    "underline": false
   },
   {
    "text": "before",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the nineteenth century.",
    "underline": false
   }
  ],
  "options": [
   "long",
   "lays",
   "succeeded in",
   "before"
  ],
  "answer": 1,
  "correction": "lays → lies",
  "explanation": "The intransitive verb meaning \"is located\" is \"lie\"; \"lay\" is transitive and needs an object, so \"lays\" should be \"lies\".",
  "detail": "Word choice (lie vs. lay)"
 },
 {
  "id": "P15-W25",
  "part": "Part B: Written Expression",
  "topic": "So/Such ... That",
  "sentenceParts": [
   {
    "text": "The Darién Gap, a roadless stretch of rainforest and swamp ",
    "underline": false
   },
   {
    "text": "between",
    "underline": true,
    "label": "A"
   },
   {
    "text": " Panama and Colombia, is ",
    "underline": false
   },
   {
    "text": "so a",
    "underline": true,
    "label": "B"
   },
   {
    "text": " formidable obstacle that the Pan-American Highway ",
    "underline": false
   },
   {
    "text": "has never been",
    "underline": true,
    "label": "C"
   },
   {
    "text": " extended ",
    "underline": false
   },
   {
    "text": "across",
    "underline": true,
    "label": "D"
   },
   {
    "text": " it.",
    "underline": false
   }
  ],
  "options": [
   "between",
   "so a",
   "has never been",
   "across"
  ],
  "answer": 1,
  "correction": "so a → such a",
  "explanation": "Before a singular noun phrase with \"a\", the result pattern is \"such a + adjective + noun + that\", so \"so a formidable obstacle\" should be \"such a formidable obstacle\" (the formal alternative is \"so formidable an obstacle\").",
  "detail": "Word choice (so vs. such)"
 },
 {
  "id": "P16-S01",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The Federal Theatre Project, a New Deal program created in 1935, _______ thousands of unemployed actors, designers, and stagehands during the Great Depression.",
  "options": [
   "employing",
   "which employed",
   "it employed",
   "employed"
  ],
  "answer": 3,
  "explanation": "The subject \"The Federal Theatre Project\" needs a main verb, and \"employed\" supplies it. \"which employed\" turns the rest into a relative clause, so the sentence would have no main verb; \"it employed\" adds a redundant subject.",
  "detail": "Missing main verb"
 },
 {
  "id": "P16-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ early sound cameras were bulky and noisy, directors in the late 1920s were often forced to enclose them in soundproof booths during filming.",
  "options": [
   "Because of",
   "Due to the fact",
   "Because",
   "In spite of"
  ],
  "answer": 2,
  "explanation": "A full clause (\"early sound cameras were bulky and noisy\") must follow a conjunction such as \"Because\". \"Because of\" and \"In spite of\" are prepositions that need a noun phrase, and \"Due to the fact\" needs \"that\" before a clause.",
  "detail": "Adverb clause connector vs. preposition"
 },
 {
  "id": "P16-S03",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "The Steadicam, a camera stabilizer _______ by cinematographer Garrett Brown in the 1970s, allowed filmmakers to capture smooth moving shots without laying down dolly tracks.",
  "options": [
   "inventing",
   "was invented",
   "it was invented",
   "invented"
  ],
  "answer": 3,
  "explanation": "The past participle \"invented\" forms a reduced passive clause (= which was invented) modifying \"a camera stabilizer\". \"was invented\" would add a second finite verb inside the appositive, and \"inventing\" is active, though the stabilizer did not invent anything.",
  "detail": "Reduced adjective clause (past participle)"
 },
 {
  "id": "P16-S04",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Martha Graham, _______ choreography drew on Greek myth and American folklore, developed a dance technique built on the contrast between contraction and release.",
  "options": [
   "whose",
   "who her",
   "which",
   "that her"
  ],
  "answer": 0,
  "explanation": "\"whose\" is the possessive relative pronoun linking \"Martha Graham\" to \"choreography\". \"who her\" and \"that her\" add a redundant pronoun, and \"which\" cannot refer to a person or show possession here.",
  "detail": "Adjective clause: relative pronoun (whose)"
 },
 {
  "id": "P16-S05",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ silent film actors had to convey emotion without dialogue explains the exaggerated gestures seen in many early movies.",
  "options": [
   "That",
   "Because",
   "What",
   "It is that"
  ],
  "answer": 0,
  "explanation": "The subject of \"explains\" must be a noun clause, and \"That\" introduces a complete clause used as a noun. \"What\" needs a missing subject or object in its clause, but this clause is already complete; \"Because\" makes an adverb clause, leaving \"explains\" without a subject.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P16-S06",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the introduction of synchronized sound in the late 1920s _______ to rely on spoken dialogue rather than printed intertitles to advance their plots.",
  "options": [
   "filmmakers began",
   "began filmmakers",
   "did filmmakers begin",
   "filmmakers did begin"
  ],
  "answer": 2,
  "explanation": "A sentence opening with \"Not until\" requires question-style inversion with an auxiliary: \"did filmmakers begin\". \"filmmakers began\" keeps normal word order, and \"began filmmakers\" inverts the main verb without the auxiliary \"did\".",
  "detail": "Inversion after negative expression (Not until)"
 },
 {
  "id": "P16-S07",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ a nearly complete print of Fritz Lang's Metropolis not been discovered in Buenos Aires in 2008, much of the film's missing footage would never have been restored.",
  "options": [
   "If",
   "Had",
   "Has",
   "Were"
  ],
  "answer": 1,
  "explanation": "A past unreal conditional can omit \"if\" by inverting \"had\": \"Had ... not been discovered\" = \"If ... had not been discovered\". \"If\" alone leaves \"not been discovered\" without its auxiliary, and \"Were\" and \"Has\" do not combine with \"been\" in this pattern.",
  "detail": "Conditional inversion without \"if\" (Had)"
 },
 {
  "id": "P16-S08",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The more convincingly a puppeteer conceals the mechanics of a performance, _______ the audience becomes in the illusion of a living character.",
  "options": [
   "more absorbed",
   "the absorbed more",
   "most absorbed",
   "the more absorbed"
  ],
  "answer": 3,
  "explanation": "The parallel comparative \"The more ..., the more ...\" requires \"the\" plus a comparative in the second half: \"the more absorbed\". \"more absorbed\" lacks \"the\", and \"most absorbed\" is a superlative.",
  "detail": "Double comparative (the more ... the more)"
 },
 {
  "id": "P16-S09",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since it was first held in 1946, the Cannes Film Festival _______ by many critics as the most prestigious event of its kind in the world.",
  "options": [
   "has been regarded",
   "has regarded",
   "regarding",
   "have been regarded"
  ],
  "answer": 0,
  "explanation": "The festival is the receiver of the action, and \"Since\" calls for the present perfect, so the passive \"has been regarded\" is needed. \"has regarded\" is active (the festival does not regard anyone), and \"have been regarded\" does not agree with the singular subject.",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P16-S10",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The premiere of Stravinsky's The Rite of Spring in Paris in 1913 provoked _______ loud disturbance among the spectators that the dancers reportedly struggled to hear the orchestra.",
  "options": [
   "so a",
   "such a",
   "so much",
   "such as"
  ],
  "answer": 1,
  "explanation": "Before \"a(n) + adjective + singular noun\", the pattern is \"such a ... that\". \"so a\" is wrong word order (it would have to be \"so loud a\"), and \"so much\" cannot modify a countable noun phrase like \"loud disturbance\".",
  "detail": "such ... that"
 },
 {
  "id": "P16-S11",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "Many classical ballet companies require that each dancer _______ a daily technique class, even on days when no performance is scheduled.",
  "options": [
   "attends",
   "attending",
   "attend",
   "will attend"
  ],
  "answer": 2,
  "explanation": "After verbs of demand or requirement such as \"require that\", American English uses the base-form subjunctive: \"each dancer attend\". \"attends\" is the ordinary present tense, and \"attending\" is not a finite verb.",
  "detail": "Subjunctive after require"
 },
 {
  "id": "P16-S12",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "_______ at a Paris café in December 1895 that the Lumière brothers held one of the first public film screenings for a paying audience.",
  "options": [
   "There was",
   "It was",
   "Since it was",
   "That it was"
  ],
  "answer": 1,
  "explanation": "A cleft sentence emphasizes a phrase with \"It was + focus + that ...\", here the place and time \"at a Paris café in December 1895\". \"There was\" cannot introduce a cleft, and \"Since it was\" and \"That it was\" make dependent clauses, leaving no main clause.",
  "detail": "Cleft sentence (It was ... that)"
 },
 {
  "id": "P16-S13",
  "part": "Part A: Structure",
  "topic": "Parallel Structure",
  "question": "A successful stage manager must schedule rehearsals, record the blocking of every scene, and _______ during each performance.",
  "options": [
   "the calling of light and sound cues",
   "call the light and sound cues",
   "calling the light and sound cues",
   "to call the light and sound cues"
  ],
  "answer": 1,
  "explanation": "All three items follow the modal \"must\", so they must be base-form verbs: \"schedule\", \"record\", and \"call\". \"calling\" and \"to call\" break the parallel series, and \"the calling of\" is a noun phrase.",
  "detail": "Parallel structure in a series"
 },
 {
  "id": "P16-S14",
  "part": "Part A: Structure",
  "topic": "Reduced Adverb Clauses",
  "question": "After _______ in small regional theaters for several years, many young actors audition for roles with larger professional companies in major cities.",
  "options": [
   "worked",
   "they working",
   "working",
   "to work"
  ],
  "answer": 2,
  "explanation": "When the subject of an adverb clause matches the main subject, \"After\" can be followed by a gerund: \"After working\". \"After worked\" uses a bare past form, and \"they working\" has a subject but no finite verb.",
  "detail": "Reduced adverb clause (after + -ing)"
 },
 {
  "id": "P16-S15",
  "part": "Part A: Structure",
  "topic": "Participial Phrases",
  "question": "Filmed almost entirely on a single apartment set, _______.",
  "options": [
   "Alfred Hitchcock's Rope uses long, continuous takes to create a feeling of confinement",
   "Alfred Hitchcock used long, continuous takes in Rope to create a feeling of confinement",
   "long, continuous takes create a feeling of confinement in Alfred Hitchcock's Rope",
   "there is a feeling of confinement created by the long takes in Hitchcock's Rope"
  ],
  "answer": 0,
  "explanation": "An introductory participial phrase must modify the subject that follows it; the film Rope is what was \"filmed\". In the other options the subject is Hitchcock, the takes, or \"there\", so the participle dangles.",
  "detail": "Introductory participial phrase (correct agent)"
 },
 {
  "id": "P16-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "Many of the techniques ",
    "underline": false
   },
   {
    "text": "developed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " by early animators ",
    "underline": false
   },
   {
    "text": "at",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the Disney studio ",
    "underline": false
   },
   {
    "text": "are still",
    "underline": true,
    "label": "C"
   },
   {
    "text": " used today, although the tools of the craft ",
    "underline": false
   },
   {
    "text": "has changed",
    "underline": true,
    "label": "D"
   },
   {
    "text": " dramatically.",
    "underline": false
   }
  ],
  "options": [
   "developed",
   "at",
   "are still",
   "has changed"
  ],
  "answer": 3,
  "correction": "has changed → have changed",
  "explanation": "The subject of the clause is the plural \"tools\", not \"craft\" in the intervening phrase, so the verb must be \"have changed\", not \"has changed\".",
  "detail": "Subject–verb agreement"
 },
 {
  "id": "P16-W02",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "During the blackout, the stagehands moved so ",
    "underline": false
   },
   {
    "text": "silent",
    "underline": true,
    "label": "A"
   },
   {
    "text": " across the darkened stage that ",
    "underline": false
   },
   {
    "text": "the audience",
    "underline": true,
    "label": "B"
   },
   {
    "text": " did not notice the scenery ",
    "underline": false
   },
   {
    "text": "being changed",
    "underline": true,
    "label": "C"
   },
   {
    "text": " between ",
    "underline": false
   },
   {
    "text": "the two",
    "underline": true,
    "label": "D"
   },
   {
    "text": " scenes.",
    "underline": false
   }
  ],
  "options": [
   "silent",
   "the audience",
   "being changed",
   "the two"
  ],
  "answer": 0,
  "correction": "silent → silently",
  "explanation": "The word modifies the verb \"moved\", so it must be the adverb \"silently\", not the adjective \"silent\".",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P16-W03",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "When the touring company arrived ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the city, ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "B"
   },
   {
    "text": " members discovered that the theater had sold all of ",
    "underline": false
   },
   {
    "text": "her",
    "underline": true,
    "label": "C"
   },
   {
    "text": " tickets weeks ",
    "underline": false
   },
   {
    "text": "in advance",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "in",
   "its",
   "her",
   "in advance"
  ],
  "answer": 2,
  "correction": "her → its",
  "explanation": "The antecedent is \"the theater\", a thing, so the possessive pronoun must be \"its\", not \"her\".",
  "detail": "Pronoun–antecedent agreement"
 },
 {
  "id": "P16-W04",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Charlie Chaplin was one of ",
    "underline": false
   },
   {
    "text": "the few",
    "underline": true,
    "label": "A"
   },
   {
    "text": " silent ",
    "underline": false
   },
   {
    "text": "film star",
    "underline": true,
    "label": "B"
   },
   {
    "text": " who ",
    "underline": false
   },
   {
    "text": "continued to",
    "underline": true,
    "label": "C"
   },
   {
    "text": " make successful films ",
    "underline": false
   },
   {
    "text": "well after",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the arrival of synchronized sound.",
    "underline": false
   }
  ],
  "options": [
   "the few",
   "film star",
   "continued to",
   "well after"
  ],
  "answer": 1,
  "correction": "film star → film stars",
  "explanation": "\"One of the few\" must be followed by a plural noun, so \"film star\" should be \"film stars\".",
  "detail": "Plural noun after \"one of the\""
 },
 {
  "id": "P16-W05",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Although the ",
    "underline": false
   },
   {
    "text": "newly built",
    "underline": true,
    "label": "A"
   },
   {
    "text": " theater has a smaller stage ",
    "underline": false
   },
   {
    "text": "than",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the old one, it can seat a ",
    "underline": false
   },
   {
    "text": "far greater",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "amount of",
    "underline": true,
    "label": "D"
   },
   {
    "text": " spectators.",
    "underline": false
   }
  ],
  "options": [
   "newly built",
   "than",
   "far greater",
   "amount of"
  ],
  "answer": 3,
  "correction": "amount of → number of",
  "explanation": "\"Spectators\" is a countable plural noun, so it takes \"number of\"; \"amount of\" is used only with uncountable nouns.",
  "detail": "Countable vs. uncountable (amount/number)"
 },
 {
  "id": "P16-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "A skilled film editor can ",
    "underline": false
   },
   {
    "text": "dramatically",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "changes",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the mood of a scene simply by ",
    "underline": false
   },
   {
    "text": "altering",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the length ",
    "underline": false
   },
   {
    "text": "of each",
    "underline": true,
    "label": "D"
   },
   {
    "text": " shot.",
    "underline": false
   }
  ],
  "options": [
   "dramatically",
   "changes",
   "altering",
   "of each"
  ],
  "answer": 1,
  "correction": "changes → change",
  "explanation": "A modal such as \"can\" is followed by the base form of the verb, so \"changes\" should be \"change\".",
  "detail": "Verb form after a modal"
 },
 {
  "id": "P16-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Because the screenplay ",
    "underline": false
   },
   {
    "text": "had already",
    "underline": true,
    "label": "A"
   },
   {
    "text": " been ",
    "underline": false
   },
   {
    "text": "revised",
    "underline": true,
    "label": "B"
   },
   {
    "text": " several times, ",
    "underline": false
   },
   {
    "text": "few",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of the actors realized how much of the original dialogue had been ",
    "underline": false
   },
   {
    "text": "rewrote",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "had already",
   "revised",
   "few",
   "rewrote"
  ],
  "answer": 3,
  "correction": "rewrote → rewritten",
  "explanation": "The past perfect passive needs the past participle of \"rewrite\", which is \"rewritten\"; \"rewrote\" is the simple past form.",
  "detail": "Irregular past participle"
 },
 {
  "id": "P16-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Audiences ",
    "underline": false
   },
   {
    "text": "at",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the premiere were so ",
    "underline": false
   },
   {
    "text": "exciting",
    "underline": true,
    "label": "B"
   },
   {
    "text": " by the final duet that they ",
    "underline": false
   },
   {
    "text": "rose to",
    "underline": true,
    "label": "C"
   },
   {
    "text": " their feet and applauded ",
    "underline": false
   },
   {
    "text": "for nearly",
    "underline": true,
    "label": "D"
   },
   {
    "text": " ten minutes.",
    "underline": false
   }
  ],
  "options": [
   "at",
   "exciting",
   "rose to",
   "for nearly"
  ],
  "answer": 1,
  "correction": "exciting → excited",
  "explanation": "The audiences experienced the feeling, so the past participle adjective \"excited\" is required; \"exciting\" describes something that causes excitement.",
  "detail": "Participial adjective (-ing vs. -ed)"
 },
 {
  "id": "P16-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Many stage actors who ",
    "underline": false
   },
   {
    "text": "move into",
    "underline": true,
    "label": "A"
   },
   {
    "text": " film work admit that they ",
    "underline": false
   },
   {
    "text": "initially",
    "underline": true,
    "label": "B"
   },
   {
    "text": " found it difficult ",
    "underline": false
   },
   {
    "text": "to perform",
    "underline": true,
    "label": "C"
   },
   {
    "text": " without a live audience and ",
    "underline": false
   },
   {
    "text": "missed to hear",
    "underline": true,
    "label": "D"
   },
   {
    "text": " its laughter.",
    "underline": false
   }
  ],
  "options": [
   "move into",
   "initially",
   "to perform",
   "missed to hear"
  ],
  "answer": 3,
  "correction": "missed to hear → missed hearing",
  "explanation": "The verb \"miss\" is followed by a gerund, not an infinitive, so \"missed to hear\" should be \"missed hearing\".",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P16-W10",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "A film's sound designer is responsible ",
    "underline": false
   },
   {
    "text": "for recording",
    "underline": true,
    "label": "A"
   },
   {
    "text": " effects, ",
    "underline": false
   },
   {
    "text": "mixing",
    "underline": true,
    "label": "B"
   },
   {
    "text": " dialogue, and ",
    "underline": false
   },
   {
    "text": "to balance",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the music ",
    "underline": false
   },
   {
    "text": "so that",
    "underline": true,
    "label": "D"
   },
   {
    "text": " no element overwhelms the others.",
    "underline": false
   }
  ],
  "options": [
   "for recording",
   "mixing",
   "to balance",
   "so that"
  ],
  "answer": 2,
  "correction": "to balance → balancing",
  "explanation": "The items after \"responsible for\" must all be gerunds: \"recording\", \"mixing\", and \"balancing\"; the infinitive \"to balance\" breaks the parallel series.",
  "detail": "Parallel structure"
 },
 {
  "id": "P16-W11",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Among the ",
    "underline": false
   },
   {
    "text": "most oldest",
    "underline": true,
    "label": "A"
   },
   {
    "text": " surviving theaters in the world ",
    "underline": false
   },
   {
    "text": "is",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the Teatro Olimpico in Vicenza, Italy, ",
    "underline": false
   },
   {
    "text": "which was",
    "underline": true,
    "label": "C"
   },
   {
    "text": " completed ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "D"
   },
   {
    "text": " 1585.",
    "underline": false
   }
  ],
  "options": [
   "most oldest",
   "is",
   "which was",
   "in"
  ],
  "answer": 0,
  "correction": "most oldest → oldest",
  "explanation": "A one-syllable adjective forms its superlative with -est alone; \"most oldest\" is a double superlative and should be \"oldest\".",
  "detail": "Superlative form"
 },
 {
  "id": "P16-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "In 1917 the Ballets Russes ",
    "underline": false
   },
   {
    "text": "presented",
    "underline": true,
    "label": "A"
   },
   {
    "text": " Parade, a ballet ",
    "underline": false
   },
   {
    "text": "for which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " Pablo Picasso designed ",
    "underline": false
   },
   {
    "text": "an elaborate",
    "underline": true,
    "label": "C"
   },
   {
    "text": " cubist costumes ",
    "underline": false
   },
   {
    "text": "as well as",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the stage curtain.",
    "underline": false
   }
  ],
  "options": [
   "presented",
   "for which",
   "an elaborate",
   "as well as"
  ],
  "answer": 2,
  "correction": "an elaborate → elaborate",
  "explanation": "The indefinite article \"an\" can only be used with a singular countable noun, but \"costumes\" is plural, so the article must be removed: \"elaborate cubist costumes\".",
  "detail": "Article misuse"
 },
 {
  "id": "P16-W13",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "unexpected",
    "underline": true,
    "label": "A"
   },
   {
    "text": " success of the Broadway revival was ",
    "underline": false
   },
   {
    "text": "dependent of",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the popularity of its lead performer, ",
    "underline": false
   },
   {
    "text": "whose",
    "underline": true,
    "label": "C"
   },
   {
    "text": " departure from the cast ",
    "underline": false
   },
   {
    "text": "caused",
    "underline": true,
    "label": "D"
   },
   {
    "text": " ticket sales to fall sharply.",
    "underline": false
   }
  ],
  "options": [
   "unexpected",
   "dependent of",
   "whose",
   "caused"
  ],
  "answer": 1,
  "correction": "dependent of → dependent on",
  "explanation": "The adjective \"dependent\" takes the preposition \"on\" (\"dependent on\"), not \"of\".",
  "detail": "Preposition in a fixed expression"
 },
 {
  "id": "P16-W14",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Using a system of ropes and counterweights, the stagehands ",
    "underline": false
   },
   {
    "text": "rose",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the heavy painted backdrop ",
    "underline": false
   },
   {
    "text": "into",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the fly space ",
    "underline": false
   },
   {
    "text": "above",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the stage ",
    "underline": false
   },
   {
    "text": "before",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the second act began.",
    "underline": false
   }
  ],
  "options": [
   "rose",
   "into",
   "above",
   "before"
  ],
  "answer": 0,
  "correction": "rose → raised",
  "explanation": "The verb has a direct object (\"the heavy painted backdrop\"), so the transitive verb \"raise\" (past \"raised\") is needed; \"rise\" (past \"rose\") is intransitive.",
  "detail": "Word choice (rise/raise)"
 },
 {
  "id": "P16-W15",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "After a long tour ",
    "underline": false
   },
   {
    "text": "across",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the country, the dance company ",
    "underline": false
   },
   {
    "text": "returned back",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to its home theater ",
    "underline": false
   },
   {
    "text": "in time for",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "D"
   },
   {
    "text": " annual winter season.",
    "underline": false
   }
  ],
  "options": [
   "across",
   "returned back",
   "in time for",
   "its"
  ],
  "answer": 1,
  "correction": "returned back → returned",
  "explanation": "\"Return\" already means \"go back\", so \"returned back\" is redundant and should be simply \"returned\".",
  "detail": "Redundancy"
 },
 {
  "id": "P16-W16",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "In the ",
    "underline": false
   },
   {
    "text": "earliest",
    "underline": true,
    "label": "A"
   },
   {
    "text": " days of cinema, many viewers ",
    "underline": false
   },
   {
    "text": "had never seen",
    "underline": true,
    "label": "B"
   },
   {
    "text": " moving images and ",
    "underline": false
   },
   {
    "text": "could not hardly",
    "underline": true,
    "label": "C"
   },
   {
    "text": " believe ",
    "underline": false
   },
   {
    "text": "what",
    "underline": true,
    "label": "D"
   },
   {
    "text": " they were watching.",
    "underline": false
   }
  ],
  "options": [
   "earliest",
   "had never seen",
   "could not hardly",
   "what"
  ],
  "answer": 2,
  "correction": "could not hardly → could hardly",
  "explanation": "\"Hardly\" is already negative, so using it with \"not\" creates a double negative; it should be \"could hardly\".",
  "detail": "Double negative"
 },
 {
  "id": "P16-W17",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "Shakespeare's Globe, a reconstruction of the Elizabethan playhouse, ",
    "underline": false
   },
   {
    "text": "has opened",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to the public in 1997 and ",
    "underline": false
   },
   {
    "text": "now",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "stages",
    "underline": true,
    "label": "C"
   },
   {
    "text": " plays ",
    "underline": false
   },
   {
    "text": "under",
    "underline": true,
    "label": "D"
   },
   {
    "text": " conditions similar to those of Shakespeare's time.",
    "underline": false
   }
  ],
  "options": [
   "has opened",
   "now",
   "stages",
   "under"
  ],
  "answer": 0,
  "correction": "has opened → opened",
  "explanation": "A specific past time (\"in 1997\") requires the simple past, so \"has opened\" should be \"opened\"; the present perfect is not used with a finished past date.",
  "detail": "Verb tense with a past time marker"
 },
 {
  "id": "P16-W18",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "choreograph",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of a full-length ballet ",
    "underline": false
   },
   {
    "text": "can take",
    "underline": true,
    "label": "B"
   },
   {
    "text": " months, ",
    "underline": false
   },
   {
    "text": "requiring",
    "underline": true,
    "label": "C"
   },
   {
    "text": " close collaboration among the choreographer, the composer, and ",
    "underline": false
   },
   {
    "text": "the",
    "underline": true,
    "label": "D"
   },
   {
    "text": " dancers.",
    "underline": false
   }
  ],
  "options": [
   "choreograph",
   "can take",
   "requiring",
   "the"
  ],
  "answer": 0,
  "correction": "choreograph → choreography",
  "explanation": "The subject position after \"The\" requires a noun, so the verb \"choreograph\" should be the noun \"choreography\".",
  "detail": "Word form (noun vs. verb)"
 },
 {
  "id": "P16-W19",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Ingmar Bergman, ",
    "underline": false
   },
   {
    "text": "whose",
    "underline": true,
    "label": "A"
   },
   {
    "text": " films often explored questions of faith and mortality, relied on a small group of performers ",
    "underline": false
   },
   {
    "text": "whom",
    "underline": true,
    "label": "B"
   },
   {
    "text": " he ",
    "underline": false
   },
   {
    "text": "cast",
    "underline": true,
    "label": "C"
   },
   {
    "text": " repeatedly, including Liv Ullmann, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "D"
   },
   {
    "text": " appeared in many of his productions.",
    "underline": false
   }
  ],
  "options": [
   "whose",
   "whom",
   "cast",
   "which"
  ],
  "answer": 3,
  "correction": "which → who",
  "explanation": "The relative pronoun refers to a person, Liv Ullmann, and is the subject of \"appeared\", so it must be \"who\", not \"which\".",
  "detail": "Relative pronoun (who/which)"
 },
 {
  "id": "P16-W20",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "The two directors ",
    "underline": false
   },
   {
    "text": "grew up",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in the same city and ",
    "underline": false
   },
   {
    "text": "studied",
    "underline": true,
    "label": "B"
   },
   {
    "text": " at the same film school, and critics have noted that their visual styles are ",
    "underline": false
   },
   {
    "text": "remarkably",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "like",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "grew up",
   "studied",
   "remarkably",
   "like"
  ],
  "answer": 3,
  "correction": "like → alike",
  "explanation": "After a linking verb with no following object, the predicate adjective \"alike\" is required; \"like\" is a preposition and needs an object.",
  "detail": "Word choice (like/alike)"
 },
 {
  "id": "P16-W21",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Before the festival opened, the jury ",
    "underline": false
   },
   {
    "text": "announced",
    "underline": true,
    "label": "A"
   },
   {
    "text": " that all entries ",
    "underline": false
   },
   {
    "text": "would be",
    "underline": true,
    "label": "B"
   },
   {
    "text": " judged according to three ",
    "underline": false
   },
   {
    "text": "criterion",
    "underline": true,
    "label": "C"
   },
   {
    "text": ": originality, technical skill, and ",
    "underline": false
   },
   {
    "text": "emotional",
    "underline": true,
    "label": "D"
   },
   {
    "text": " impact.",
    "underline": false
   }
  ],
  "options": [
   "announced",
   "would be",
   "criterion",
   "emotional"
  ],
  "answer": 2,
  "correction": "criterion → criteria",
  "explanation": "After the number \"three\", a plural noun is required, and the plural of \"criterion\" is the irregular form \"criteria\".",
  "detail": "Irregular plural noun"
 },
 {
  "id": "P16-W22",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "The casting director noticed such strong chemistry between the two performers ",
    "underline": false
   },
   {
    "text": "during",
    "underline": true,
    "label": "A"
   },
   {
    "text": " auditions ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the producers decided to cast ",
    "underline": false
   },
   {
    "text": "they",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "as",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the estranged siblings at the center of the film.",
    "underline": false
   }
  ],
  "options": [
   "during",
   "that",
   "they",
   "as"
  ],
  "answer": 2,
  "correction": "they → them",
  "explanation": "The pronoun is the object of the verb \"cast\", so the object form \"them\" is required, not the subject form \"they\".",
  "detail": "Pronoun case (subject vs. object)"
 },
 {
  "id": "P16-W23",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "After the final scene, the actor playing the king must ",
    "underline": false
   },
   {
    "text": "lay",
    "underline": true,
    "label": "A"
   },
   {
    "text": " motionless ",
    "underline": false
   },
   {
    "text": "on",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the stage ",
    "underline": false
   },
   {
    "text": "while",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the remaining characters ",
    "underline": false
   },
   {
    "text": "deliver",
    "underline": true,
    "label": "D"
   },
   {
    "text": " their closing lines.",
    "underline": false
   }
  ],
  "options": [
   "lay",
   "on",
   "while",
   "deliver"
  ],
  "answer": 0,
  "correction": "lay → lie",
  "explanation": "The meaning is \"to rest in a flat position\" with no object, so the intransitive verb \"lie\" is needed; \"lay\" is transitive and requires an object.",
  "detail": "Word choice (lie/lay)"
 },
 {
  "id": "P16-W24",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "At the end of the audition, ",
    "underline": false
   },
   {
    "text": "the panel",
    "underline": true,
    "label": "A"
   },
   {
    "text": " asked ",
    "underline": false
   },
   {
    "text": "every of",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the candidates to perform a short ",
    "underline": false
   },
   {
    "text": "improvised",
    "underline": true,
    "label": "C"
   },
   {
    "text": " solo ",
    "underline": false
   },
   {
    "text": "to",
    "underline": true,
    "label": "D"
   },
   {
    "text": " music they had never heard before.",
    "underline": false
   }
  ],
  "options": [
   "the panel",
   "every of",
   "improvised",
   "to"
  ],
  "answer": 1,
  "correction": "every of → each of",
  "explanation": "\"Every\" cannot be followed directly by \"of\"; with \"of the + plural noun\", \"each of\" is required (or \"every one of\").",
  "detail": "Word choice (each/every)"
 },
 {
  "id": "P16-W25",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The number of films ",
    "underline": false
   },
   {
    "text": "produced",
    "underline": true,
    "label": "A"
   },
   {
    "text": " each year ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "B"
   },
   {
    "text": " India, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "C"
   },
   {
    "text": " has one of the largest film industries in the world, ",
    "underline": false
   },
   {
    "text": "exceed",
    "underline": true,
    "label": "D"
   },
   {
    "text": " that of any other country.",
    "underline": false
   }
  ],
  "options": [
   "produced",
   "in",
   "which",
   "exceed"
  ],
  "answer": 3,
  "correction": "exceed → exceeds",
  "explanation": "The subject is \"The number\", which is singular, so the verb must be \"exceeds\"; the plural \"films\" belongs to the intervening phrase.",
  "detail": "Subject–verb agreement"
 },
 {
  "id": "P17-S01",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The demographic transition model, first proposed in the early twentieth century to explain population change in industrializing nations, _______ that societies move from high birth and death rates to low ones.",
  "options": [
   "suggesting",
   "which suggests",
   "it suggests",
   "suggests"
  ],
  "answer": 3,
  "explanation": "The subject \"The demographic transition model\" needs a main verb, and \"suggests\" supplies it. \"which suggests\" turns the rest into a relative clause and leaves the sentence with no main verb, while \"it suggests\" adds a redundant second subject.",
  "detail": "Missing main verb"
 },
 {
  "id": "P17-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ many couples in urban areas postpone marriage until their thirties, average family size in cities tends to be smaller than in rural regions.",
  "options": [
   "Because of",
   "Owing to",
   "Because",
   "As a result"
  ],
  "answer": 2,
  "explanation": "A full clause (subject \"many couples\" + verb \"postpone\") must be introduced by a subordinating conjunction, so \"Because\" is correct. \"Because of\" and \"Owing to\" are prepositions that take a noun phrase, not a clause, and \"As a result\" would create a comma splice.",
  "detail": "Adverb clause connector vs. preposition"
 },
 {
  "id": "P17-S03",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Households _______ by a single parent are statistically more likely than two-parent households to experience periods of economic hardship, according to numerous census-based studies.",
  "options": [
   "are headed",
   "headed",
   "they are headed",
   "which heading"
  ],
  "answer": 1,
  "explanation": "The past participle \"headed\" begins a reduced adjective clause (= households that are headed by a single parent), and \"are\" later in the sentence is the main verb. \"are headed\" would give the sentence two main verbs, and \"they are headed\" adds a redundant subject.",
  "detail": "Reduced adjective clause (participial phrase)"
 },
 {
  "id": "P17-S04",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Émile Durkheim, _______ study of suicide rates across European countries helped establish sociology as an empirical discipline, argued that social integration protects individuals from despair.",
  "options": [
   "who",
   "whose",
   "his",
   "that his"
  ],
  "answer": 1,
  "explanation": "The possessive relative pronoun \"whose\" is needed before the noun \"study\" to show that the study belonged to Durkheim. \"who\" cannot modify a noun, and \"his\" would create an independent clause wedged inside the sentence without a connector.",
  "detail": "Adjective clause: relative pronoun"
 },
 {
  "id": "P17-S05",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "_______, the United States census is mandated by the Constitution and has been conducted every ten years since 1790.",
  "options": [
   "A complete count of the nation's residents",
   "It is a complete count of the nation's residents",
   "Counting completely the nation's residents is",
   "Which is a complete count of the nation's residents"
  ],
  "answer": 0,
  "explanation": "An appositive noun phrase, \"A complete count of the nation's residents,\" renames the subject \"the United States census.\" \"It is a complete count of the nation's residents\" is a full clause and would produce a comma splice, and the other options are not grammatical sentence openers.",
  "detail": "Appositive"
 },
 {
  "id": "P17-S06",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ remains a subject of debate among sociologists, since rising rates of cohabitation can reflect economic pressures as much as changing values.",
  "options": [
   "Why do couples choose to cohabit rather than marry",
   "Couples choose to cohabit rather than marry",
   "Because couples choose to cohabit rather than marry",
   "Why couples choose to cohabit rather than marry"
  ],
  "answer": 3,
  "explanation": "The subject of \"remains\" must be a noun clause, and a noun clause uses statement word order: \"Why couples choose to cohabit rather than marry.\" \"Why do couples choose...\" wrongly uses question word order, and \"Because couples choose...\" is an adverb clause that leaves the verb without a subject.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P17-S07",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the early 1960s _______ widely available in the United States, a development that many demographers link to later declines in fertility.",
  "options": [
   "did oral contraceptives become",
   "oral contraceptives became",
   "oral contraceptives did become",
   "became oral contraceptives"
  ],
  "answer": 0,
  "explanation": "When a sentence begins with \"Not until,\" the main clause requires question-style inversion with an auxiliary: \"did oral contraceptives become.\" \"oral contraceptives became\" keeps normal word order, which is not allowed after this limiting expression.",
  "detail": "Inversion after negative expression (Not until)"
 },
 {
  "id": "P17-S08",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ parish priests in early modern England not kept careful baptismal and burial registers, historical demographers would know far less about family size in that period.",
  "options": [
   "If had",
   "Should",
   "Unless",
   "Had"
  ],
  "answer": 3,
  "explanation": "This is a past unreal conditional with \"if\" omitted, so \"Had\" moves before the subject: \"Had parish priests ... not kept.\" \"Should\" would require the base form \"keep,\" and \"Unless\" leaves the clause without an auxiliary before \"kept.\"",
  "detail": "Conditional inversion without if (Had)"
 },
 {
  "id": "P17-S09",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The more education women receive, _______ they tend to have, a pattern observed in nearly every region of the world.",
  "options": [
   "fewer children",
   "the children are fewer",
   "the fewer children",
   "the less children"
  ],
  "answer": 2,
  "explanation": "The structure \"The more ..., the + comparative ...\" requires \"the\" in both halves, so \"the fewer children\" is correct. \"fewer children\" lacks \"the,\" and \"the less children\" uses \"less\" with a countable plural noun.",
  "detail": "Double comparative (the more ... the fewer)"
 },
 {
  "id": "P17-S10",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the 1980s, the household categories in many national surveys _______ by statistical agencies to include cohabiting couples, stepfamilies, and multigenerational households.",
  "options": [
   "have revised",
   "were revised",
   "revising",
   "have been revised"
  ],
  "answer": 3,
  "explanation": "The categories receive the action and the agent is given with \"by statistical agencies,\" so a passive verb is needed, and \"Since the 1980s\" calls for the present perfect: \"have been revised.\" \"were revised\" is passive but uses the simple past, which does not fit with \"since.\"",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P17-S11",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "Rural-to-urban migration in China since the 1980s has been on _______ that it is often described as the largest internal migration in human history.",
  "options": [
   "a so vast scale",
   "such vast a scale",
   "such a vast scale",
   "so vast scale"
  ],
  "answer": 2,
  "explanation": "Before an adjective + singular countable noun, use \"such a + adjective + noun ... that\": \"such a vast scale.\" \"such vast a scale\" puts the article in the wrong place, \"a so vast scale\" puts \"so\" after the article, and \"so vast scale\" drops the article that the singular noun \"scale\" requires.",
  "detail": "Such ... that"
 },
 {
  "id": "P17-S12",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "Many family-policy experts recommend that paid parental leave _______ available to fathers as well as mothers so that caregiving responsibilities are shared more equally.",
  "options": [
   "is made",
   "be made",
   "to be made",
   "making"
  ],
  "answer": 1,
  "explanation": "After verbs of recommendation such as \"recommend that,\" standard written American English uses the base-form subjunctive: \"be made.\" \"is made\" is the ordinary indicative form, which is not used in this formal subjunctive structure.",
  "detail": "Subjunctive after recommend"
 },
 {
  "id": "P17-S13",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "_______ the sociologist W. E. B. Du Bois published The Philadelphia Negro, one of the first empirical community studies conducted in the United States.",
  "options": [
   "In 1899 it was",
   "It was 1899 when that",
   "It was in 1899 that",
   "Was it in 1899 that"
  ],
  "answer": 2,
  "explanation": "A cleft sentence that emphasizes a time phrase follows the pattern \"It was + phrase + that + clause\": \"It was in 1899 that.\" \"In 1899 it was\" breaks this pattern and leaves two clauses improperly joined, and \"Was it in 1899 that\" turns the statement into a question.",
  "detail": "Cleft sentence (It was ... that)"
 },
 {
  "id": "P17-S14",
  "part": "Part A: Structure",
  "topic": "Reduced Adverb Clauses",
  "question": "Once _______, the data from a national household survey can be weighted to reflect the age and sex distribution of the entire population.",
  "options": [
   "collecting",
   "collected",
   "they collected",
   "be collected"
  ],
  "answer": 1,
  "explanation": "The reduced adverb clause \"Once collected\" means \"once they are collected,\" and the past participle is correct because the data receive the action. \"collecting\" would wrongly mean that the data do the collecting, and \"they collected\" leaves the transitive verb without an object.",
  "detail": "Reduced adverb clause (once + past participle)"
 },
 {
  "id": "P17-S15",
  "part": "Part A: Structure",
  "topic": "Paired Conjunctions",
  "question": "Grandparents in many multigenerational households not only provide daily child care _______ to the household's income through pensions or part-time work.",
  "options": [
   "but also contribute",
   "but also contributing",
   "and also contribute",
   "but also contributes"
  ],
  "answer": 0,
  "explanation": "The correlative pair \"not only ... but also\" must join parallel elements, so the plural present verb \"provide\" is matched by \"contribute\": \"but also contribute.\" \"but also contributes\" breaks agreement with the plural subject \"Grandparents,\" and \"and also\" is not the correct partner for \"not only.\"",
  "detail": "Not only ... but also (parallel verbs)"
 },
 {
  "id": "P17-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The size of households in most Western European nations ",
    "underline": false
   },
   {
    "text": "have declined",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "steadily",
    "underline": true,
    "label": "B"
   },
   {
    "text": " since the end of World War II, partly ",
    "underline": false
   },
   {
    "text": "because",
    "underline": true,
    "label": "C"
   },
   {
    "text": " more adults now ",
    "underline": false
   },
   {
    "text": "live alone",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "have declined",
   "steadily",
   "because",
   "live alone"
  ],
  "answer": 0,
  "correction": "have declined → has declined",
  "explanation": "The subject is the singular noun \"size,\" not \"households\" or \"nations\" in the intervening prepositional phrases, so the verb must be singular: \"has declined.\"",
  "detail": "Subject-verb agreement (intervening phrase)"
 },
 {
  "id": "P17-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Sociologists who study ",
    "underline": false
   },
   {
    "text": "immigrant",
    "underline": true,
    "label": "A"
   },
   {
    "text": " families have found that children often serve as ",
    "underline": false
   },
   {
    "text": "translators",
    "underline": true,
    "label": "B"
   },
   {
    "text": " for ",
    "underline": false
   },
   {
    "text": "his",
    "underline": true,
    "label": "C"
   },
   {
    "text": " parents when dealing with schools, banks, and ",
    "underline": false
   },
   {
    "text": "government agencies",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "immigrant",
   "translators",
   "his",
   "government agencies"
  ],
  "answer": 2,
  "correction": "his → their",
  "explanation": "The pronoun refers to the plural noun \"children,\" so it must be the plural possessive \"their,\" not the singular \"his.\"",
  "detail": "Pronoun-antecedent agreement"
 },
 {
  "id": "P17-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Census officials ",
    "underline": false
   },
   {
    "text": "attempt",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to count every resident, but people ",
    "underline": false
   },
   {
    "text": "without",
    "underline": true,
    "label": "B"
   },
   {
    "text": " permanent housing are ",
    "underline": false
   },
   {
    "text": "notorious",
    "underline": true,
    "label": "C"
   },
   {
    "text": " difficult to ",
    "underline": false
   },
   {
    "text": "enumerate",
    "underline": true,
    "label": "D"
   },
   {
    "text": " accurately.",
    "underline": false
   }
  ],
  "options": [
   "attempt",
   "without",
   "notorious",
   "enumerate"
  ],
  "answer": 2,
  "correction": "notorious → notoriously",
  "explanation": "An adverb is needed to modify the adjective \"difficult,\" so the adjective \"notorious\" must be changed to the adverb \"notoriously.\"",
  "detail": "Word form: adjective vs. adverb"
 },
 {
  "id": "P17-W04",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "The decline in infant mortality is ",
    "underline": false
   },
   {
    "text": "widely",
    "underline": true,
    "label": "A"
   },
   {
    "text": " regarded as one of the most important ",
    "underline": false
   },
   {
    "text": "cause",
    "underline": true,
    "label": "B"
   },
   {
    "text": " of ",
    "underline": false
   },
   {
    "text": "the",
    "underline": true,
    "label": "C"
   },
   {
    "text": " rapid population growth that ",
    "underline": false
   },
   {
    "text": "occurred",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in the twentieth century.",
    "underline": false
   }
  ],
  "options": [
   "widely",
   "cause",
   "the",
   "occurred"
  ],
  "answer": 1,
  "correction": "cause → causes",
  "explanation": "The expression \"one of the most important\" must be followed by a plural noun, so \"cause\" should be \"causes.\"",
  "detail": "Plural noun after one of the"
 },
 {
  "id": "P17-W05",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "The amount of",
    "underline": true,
    "label": "A"
   },
   {
    "text": " single-person households in large cities ",
    "underline": false
   },
   {
    "text": "has increased",
    "underline": true,
    "label": "B"
   },
   {
    "text": " sharply, reflecting both longer ",
    "underline": false
   },
   {
    "text": "life expectancy",
    "underline": true,
    "label": "C"
   },
   {
    "text": " and a ",
    "underline": false
   },
   {
    "text": "greater",
    "underline": true,
    "label": "D"
   },
   {
    "text": " willingness to live independently.",
    "underline": false
   }
  ],
  "options": [
   "The amount of",
   "has increased",
   "life expectancy",
   "greater"
  ],
  "answer": 0,
  "correction": "The amount of → The number of",
  "explanation": "\"Households\" is a countable plural noun, so it takes \"the number of\"; \"amount\" is used only with uncountable nouns.",
  "detail": "Countable vs. uncountable (amount/number)"
 },
 {
  "id": "P17-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Demographers warn that a country whose fertility rate remains below replacement level for several generations ",
    "underline": false
   },
   {
    "text": "may",
    "underline": true,
    "label": "A"
   },
   {
    "text": " eventually ",
    "underline": false
   },
   {
    "text": "faced",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a shortage of workers ",
    "underline": false
   },
   {
    "text": "to support",
    "underline": true,
    "label": "C"
   },
   {
    "text": " its ",
    "underline": false
   },
   {
    "text": "aging",
    "underline": true,
    "label": "D"
   },
   {
    "text": " population.",
    "underline": false
   }
  ],
  "options": [
   "may",
   "faced",
   "to support",
   "aging"
  ],
  "answer": 1,
  "correction": "faced → face",
  "explanation": "A modal auxiliary such as \"may\" must be followed by the base form of the verb, so \"faced\" should be \"face.\"",
  "detail": "Verb form after modal"
 },
 {
  "id": "P17-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "By the end of the twentieth century, the stigma once attached to divorce had ",
    "underline": false
   },
   {
    "text": "shrank",
    "underline": true,
    "label": "A"
   },
   {
    "text": " considerably in most industrialized societies, ",
    "underline": false
   },
   {
    "text": "allowing",
    "underline": true,
    "label": "B"
   },
   {
    "text": " more people ",
    "underline": false
   },
   {
    "text": "to leave",
    "underline": true,
    "label": "C"
   },
   {
    "text": " unhappy marriages ",
    "underline": false
   },
   {
    "text": "without",
    "underline": true,
    "label": "D"
   },
   {
    "text": " social penalty.",
    "underline": false
   }
  ],
  "options": [
   "shrank",
   "allowing",
   "to leave",
   "without"
  ],
  "answer": 0,
  "correction": "shrank → shrunk",
  "explanation": "The past perfect requires \"had\" + past participle; \"shrank\" is the simple past form of \"shrink,\" so it must be the participle \"shrunk.\"",
  "detail": "Wrong past participle (irregular verb)"
 },
 {
  "id": "P17-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Many young adults who ",
    "underline": false
   },
   {
    "text": "return",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to live with their parents after college describe the ",
    "underline": false
   },
   {
    "text": "arrangement",
    "underline": true,
    "label": "B"
   },
   {
    "text": " as practical, although some admit that it ",
    "underline": false
   },
   {
    "text": "can be",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "frustrated",
    "underline": true,
    "label": "D"
   },
   {
    "text": " at times.",
    "underline": false
   }
  ],
  "options": [
   "return",
   "arrangement",
   "can be",
   "frustrated"
  ],
  "answer": 3,
  "correction": "frustrated → frustrating",
  "explanation": "The pronoun \"it\" refers to the arrangement, which causes the feeling, so the present participle adjective \"frustrating\" is needed; \"frustrated\" describes a person who feels the emotion.",
  "detail": "Participial adjective (-ing vs. -ed)"
 },
 {
  "id": "P17-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Researchers ",
    "underline": false
   },
   {
    "text": "studying",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the effects of divorce on children have found that a stable relationship with ",
    "underline": false
   },
   {
    "text": "at least one",
    "underline": true,
    "label": "B"
   },
   {
    "text": " parent helps children ",
    "underline": false
   },
   {
    "text": "adjust",
    "underline": true,
    "label": "C"
   },
   {
    "text": " and reduces their risk of ",
    "underline": false
   },
   {
    "text": "to drop",
    "underline": true,
    "label": "D"
   },
   {
    "text": " out of school.",
    "underline": false
   }
  ],
  "options": [
   "studying",
   "at least one",
   "adjust",
   "to drop"
  ],
  "answer": 3,
  "correction": "to drop → dropping",
  "explanation": "The preposition \"of\" must be followed by a gerund, not an infinitive, so \"to drop\" should be \"dropping.\"",
  "detail": "Gerund after preposition"
 },
 {
  "id": "P17-W10",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "Time-use surveys show that women in many dual-earner households still spend more hours than men ",
    "underline": false
   },
   {
    "text": "cooking",
    "underline": true,
    "label": "A"
   },
   {
    "text": " meals, ",
    "underline": false
   },
   {
    "text": "caring",
    "underline": true,
    "label": "B"
   },
   {
    "text": " for children, and ",
    "underline": false
   },
   {
    "text": "the cleaning of",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "home",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "cooking",
   "caring",
   "the cleaning of",
   "home"
  ],
  "answer": 2,
  "correction": "the cleaning of → cleaning",
  "explanation": "Items in a series must be parallel; the first two items are gerund phrases (\"cooking meals,\" \"caring for children\"), so the noun phrase \"the cleaning of\" should be the gerund \"cleaning.\"",
  "detail": "Parallel structure"
 },
 {
  "id": "P17-W11",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Children raised in ",
    "underline": false
   },
   {
    "text": "more larger",
    "underline": true,
    "label": "A"
   },
   {
    "text": " families tend to have ",
    "underline": false
   },
   {
    "text": "slightly",
    "underline": true,
    "label": "B"
   },
   {
    "text": " lower average educational attainment than ",
    "underline": false
   },
   {
    "text": "those",
    "underline": true,
    "label": "C"
   },
   {
    "text": " from smaller families, a pattern ",
    "underline": false
   },
   {
    "text": "known as",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the resource dilution hypothesis.",
    "underline": false
   }
  ],
  "options": [
   "more larger",
   "slightly",
   "those",
   "known as"
  ],
  "answer": 0,
  "correction": "more larger → larger",
  "explanation": "A one-syllable adjective forms its comparative with \"-er\" alone; using both \"more\" and \"-er\" is a double comparative, so \"more larger\" should be \"larger.\"",
  "detail": "Comparative form (double comparative)"
 },
 {
  "id": "P17-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "In ",
    "underline": false
   },
   {
    "text": "the",
    "underline": true,
    "label": "A"
   },
   {
    "text": " early decades of ",
    "underline": false
   },
   {
    "text": "an",
    "underline": true,
    "label": "B"
   },
   {
    "text": " twentieth century, ",
    "underline": false
   },
   {
    "text": "large",
    "underline": true,
    "label": "C"
   },
   {
    "text": " numbers of rural families moved to cities ",
    "underline": false
   },
   {
    "text": "in search of",
    "underline": true,
    "label": "D"
   },
   {
    "text": " factory work.",
    "underline": false
   }
  ],
  "options": [
   "the",
   "an",
   "large",
   "in search of"
  ],
  "answer": 1,
  "correction": "an → the",
  "explanation": "A specific century named with an ordinal number takes the definite article, so \"an twentieth century\" should be \"the twentieth century.\"",
  "detail": "Article misuse"
 },
 {
  "id": "P17-W13",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Policies ",
    "underline": false
   },
   {
    "text": "aimed on",
    "underline": true,
    "label": "A"
   },
   {
    "text": " reducing child poverty often combine cash ",
    "underline": false
   },
   {
    "text": "benefits",
    "underline": true,
    "label": "B"
   },
   {
    "text": " with ",
    "underline": false
   },
   {
    "text": "access to",
    "underline": true,
    "label": "C"
   },
   {
    "text": " affordable child care and ",
    "underline": false
   },
   {
    "text": "health",
    "underline": true,
    "label": "D"
   },
   {
    "text": " services.",
    "underline": false
   }
  ],
  "options": [
   "aimed on",
   "benefits",
   "access to",
   "health"
  ],
  "answer": 0,
  "correction": "aimed on → aimed at",
  "explanation": "The fixed expression is \"aimed at\" + noun or gerund; \"aimed on\" uses the wrong preposition.",
  "detail": "Preposition in fixed expression"
 },
 {
  "id": "P17-W14",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "As the cost of housing in major cities continues to climb, many young couples ",
    "underline": false
   },
   {
    "text": "have decided",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to delay marriage until they ",
    "underline": false
   },
   {
    "text": "can afford",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a home ",
    "underline": false
   },
   {
    "text": "in which",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to ",
    "underline": false
   },
   {
    "text": "rise",
    "underline": true,
    "label": "D"
   },
   {
    "text": " children.",
    "underline": false
   }
  ],
  "options": [
   "have decided",
   "can afford",
   "in which",
   "rise"
  ],
  "answer": 3,
  "correction": "rise → raise",
  "explanation": "\"Rise\" is intransitive and cannot take an object; to bring up children is \"raise children,\" using the transitive verb \"raise.\"",
  "detail": "Word choice (rise vs. raise)"
 },
 {
  "id": "P17-W15",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "Surveys of internal migrants show that many ",
    "underline": false
   },
   {
    "text": "eventually",
    "underline": true,
    "label": "A"
   },
   {
    "text": " go home, and the main reason ",
    "underline": false
   },
   {
    "text": "is because",
    "underline": true,
    "label": "B"
   },
   {
    "text": " they ",
    "underline": false
   },
   {
    "text": "wish",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to care for ",
    "underline": false
   },
   {
    "text": "aging",
    "underline": true,
    "label": "D"
   },
   {
    "text": " parents.",
    "underline": false
   }
  ],
  "options": [
   "eventually",
   "is because",
   "wish",
   "aging"
  ],
  "answer": 1,
  "correction": "is because → is that",
  "explanation": "\"The reason is because\" is redundant, since \"reason\" already expresses cause; standard written English uses \"the reason is that.\"",
  "detail": "Redundancy (the reason is because)"
 },
 {
  "id": "P17-W16",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "In some rural communities, ",
    "underline": false
   },
   {
    "text": "elderly",
    "underline": true,
    "label": "A"
   },
   {
    "text": " parents who have no pension ",
    "underline": false
   },
   {
    "text": "depend",
    "underline": true,
    "label": "B"
   },
   {
    "text": " almost entirely on their adult children, because the state provides ",
    "underline": false
   },
   {
    "text": "them with",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "hardly no",
    "underline": true,
    "label": "D"
   },
   {
    "text": " financial assistance.",
    "underline": false
   }
  ],
  "options": [
   "elderly",
   "depend",
   "them with",
   "hardly no"
  ],
  "answer": 3,
  "correction": "hardly no → hardly any",
  "explanation": "\"Hardly\" is already negative, so pairing it with \"no\" creates a double negative; the correct form is \"hardly any.\"",
  "detail": "Double negative"
 },
 {
  "id": "P17-W17",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "Ever since the 1960s, the share of Americans living in ",
    "underline": false
   },
   {
    "text": "suburban",
    "underline": true,
    "label": "A"
   },
   {
    "text": " areas ",
    "underline": false
   },
   {
    "text": "grows",
    "underline": true,
    "label": "B"
   },
   {
    "text": " steadily, ",
    "underline": false
   },
   {
    "text": "driven",
    "underline": true,
    "label": "C"
   },
   {
    "text": " largely by families seeking ",
    "underline": false
   },
   {
    "text": "larger",
    "underline": true,
    "label": "D"
   },
   {
    "text": " homes and better schools.",
    "underline": false
   }
  ],
  "options": [
   "suburban",
   "grows",
   "driven",
   "larger"
  ],
  "answer": 1,
  "correction": "grows → has grown",
  "explanation": "\"Ever since the 1960s\" describes a change continuing from a past point to the present, which requires the present perfect \"has grown,\" not the simple present \"grows.\"",
  "detail": "Tense with time marker (since)"
 },
 {
  "id": "P17-W18",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Adoption agencies ",
    "underline": false
   },
   {
    "text": "carefully",
    "underline": true,
    "label": "A"
   },
   {
    "text": " screen ",
    "underline": false
   },
   {
    "text": "prospective",
    "underline": true,
    "label": "B"
   },
   {
    "text": " parents and give priority to ",
    "underline": false
   },
   {
    "text": "applicants",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "D"
   },
   {
    "text": " can demonstrate financial and emotional stability.",
    "underline": false
   }
  ],
  "options": [
   "carefully",
   "prospective",
   "applicants",
   "which"
  ],
  "answer": 3,
  "correction": "which → who",
  "explanation": "The antecedent \"applicants\" refers to people, so the relative pronoun must be \"who\"; \"which\" is used only for things.",
  "detail": "Relative pronoun (who vs. which)"
 },
 {
  "id": "P17-W19",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Sociologists ",
    "underline": false
   },
   {
    "text": "consider",
    "underline": true,
    "label": "A"
   },
   {
    "text": " several ",
    "underline": false
   },
   {
    "text": "distinct",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "criterion",
    "underline": true,
    "label": "C"
   },
   {
    "text": " when ",
    "underline": false
   },
   {
    "text": "defining",
    "underline": true,
    "label": "D"
   },
   {
    "text": " a household, including shared residence, shared meals, and pooled income.",
    "underline": false
   }
  ],
  "options": [
   "consider",
   "distinct",
   "criterion",
   "defining"
  ],
  "answer": 2,
  "correction": "criterion → criteria",
  "explanation": "\"Several\" requires a plural noun, and the plural of \"criterion\" is the irregular form \"criteria.\"",
  "detail": "Irregular plural (criterion/criteria)"
 },
 {
  "id": "P17-W20",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "Sociologists have long debated whether the ",
    "underline": false
   },
   {
    "text": "rising",
    "underline": true,
    "label": "A"
   },
   {
    "text": " cost of child care is a ",
    "underline": false
   },
   {
    "text": "significance",
    "underline": true,
    "label": "B"
   },
   {
    "text": " factor in ",
    "underline": false
   },
   {
    "text": "declining",
    "underline": true,
    "label": "C"
   },
   {
    "text": " birth rates among ",
    "underline": false
   },
   {
    "text": "educated",
    "underline": true,
    "label": "D"
   },
   {
    "text": " women.",
    "underline": false
   }
  ],
  "options": [
   "rising",
   "significance",
   "declining",
   "educated"
  ],
  "answer": 1,
  "correction": "significance → significant",
  "explanation": "An adjective is needed to modify the noun \"factor,\" so the noun \"significance\" should be the adjective \"significant.\"",
  "detail": "Word form: noun vs. adjective"
 },
 {
  "id": "P17-W21",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "When the census taker arrived, the grandparents explained that ",
    "underline": false
   },
   {
    "text": "them",
    "underline": true,
    "label": "A"
   },
   {
    "text": " and their grandchildren had lived ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the same house ",
    "underline": false
   },
   {
    "text": "for",
    "underline": true,
    "label": "C"
   },
   {
    "text": " more than ",
    "underline": false
   },
   {
    "text": "twenty years",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "them",
   "in",
   "for",
   "twenty years"
  ],
  "answer": 0,
  "correction": "them → they",
  "explanation": "The pronoun is part of the subject of the clause \"... had lived,\" so the subject form \"they\" is required, not the object form \"them.\"",
  "detail": "Pronoun case (subject vs. object)"
 },
 {
  "id": "P17-W22",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "findings",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the long-term study of ",
    "underline": false
   },
   {
    "text": "working",
    "underline": true,
    "label": "B"
   },
   {
    "text": " mothers, which followed more than two thousand families, ",
    "underline": false
   },
   {
    "text": "suggests",
    "underline": true,
    "label": "C"
   },
   {
    "text": " that children can ",
    "underline": false
   },
   {
    "text": "benefit",
    "underline": true,
    "label": "D"
   },
   {
    "text": " from high-quality child care outside the home.",
    "underline": false
   }
  ],
  "options": [
   "findings",
   "working",
   "suggests",
   "benefit"
  ],
  "answer": 2,
  "correction": "suggests → suggest",
  "explanation": "The subject is the plural noun \"findings,\" not \"study\" or \"families\" in the intervening phrase and clause, so the verb must be the plural \"suggest.\"",
  "detail": "Subject-verb agreement (intervening clause)"
 },
 {
  "id": "P17-W23",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Alike",
    "underline": true,
    "label": "A"
   },
   {
    "text": " many other industrialized nations, South Korea ",
    "underline": false
   },
   {
    "text": "has experienced",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a sharp drop in fertility, ",
    "underline": false
   },
   {
    "text": "with",
    "underline": true,
    "label": "C"
   },
   {
    "text": " its rate now among the ",
    "underline": false
   },
   {
    "text": "lowest",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in the world.",
    "underline": false
   }
  ],
  "options": [
   "Alike",
   "has experienced",
   "with",
   "lowest"
  ],
  "answer": 0,
  "correction": "Alike → Like",
  "explanation": "A preposition meaning \"similar to\" is needed before the noun phrase \"many other industrialized nations,\" so \"Alike\" must be \"Like\"; \"alike\" is used as an adjective or adverb after the things compared.",
  "detail": "Word choice (like vs. alike)"
 },
 {
  "id": "P17-W24",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Of all the ",
    "underline": false
   },
   {
    "text": "living",
    "underline": true,
    "label": "A"
   },
   {
    "text": " arrangements recorded in the survey, the nuclear family remained ",
    "underline": false
   },
   {
    "text": "the most",
    "underline": true,
    "label": "B"
   },
   {
    "text": " common, although the single-person household was the ",
    "underline": false
   },
   {
    "text": "most fastest",
    "underline": true,
    "label": "C"
   },
   {
    "text": "-",
    "underline": false
   },
   {
    "text": "growing",
    "underline": true,
    "label": "D"
   },
   {
    "text": " category.",
    "underline": false
   }
  ],
  "options": [
   "living",
   "the most",
   "most fastest",
   "growing"
  ],
  "answer": 2,
  "correction": "most fastest → fastest",
  "explanation": "\"Fast\" forms its superlative with \"-est\" alone; combining \"most\" with \"fastest\" is a double superlative, so \"most fastest\" should be \"fastest.\"",
  "detail": "Superlative form (double superlative)"
 },
 {
  "id": "P17-W25",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "China ",
    "underline": false
   },
   {
    "text": "introduced",
    "underline": true,
    "label": "A"
   },
   {
    "text": " its one-child policy around 1980 to slow ",
    "underline": false
   },
   {
    "text": "population",
    "underline": true,
    "label": "B"
   },
   {
    "text": " growth, but ",
    "underline": false
   },
   {
    "text": "mounting",
    "underline": true,
    "label": "C"
   },
   {
    "text": " concern about an aging workforce led the government to replace it with a two-child policy, a change that ",
    "underline": false
   },
   {
    "text": "has taken",
    "underline": true,
    "label": "D"
   },
   {
    "text": " effect in 2016.",
    "underline": false
   }
  ],
  "options": [
   "introduced",
   "population",
   "mounting",
   "has taken"
  ],
  "answer": 3,
  "correction": "has taken → took",
  "explanation": "A specific finished past time such as \"in 2016\" requires the simple past \"took,\" not the present perfect \"has taken.\"",
  "detail": "Tense with specific past time"
 },
 {
  "id": "P18-S01",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the Jacquard loom was introduced in the early nineteenth century _______ able to produce intricate patterns without an assistant to raise the warp threads by hand.",
  "options": [
   "were weavers",
   "weavers were",
   "weavers who were",
   "did weavers"
  ],
  "answer": 0,
  "explanation": "When a sentence begins with \"Not until\" plus a clause, the main clause must use question word order, so \"were weavers\" is correct. \"weavers were\" keeps normal order, and \"did weavers\" cannot be followed by the adjective \"able\" without a main verb.",
  "detail": "Inversion after a negative expression"
 },
 {
  "id": "P18-S02",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "The Windsor chair, _______ with a solid wooden seat into which the legs and spindles are fitted directly, became one of the most widely produced chair forms in eighteenth-century England and America.",
  "options": [
   "which constructed",
   "was constructed",
   "it was constructed",
   "constructed"
  ],
  "answer": 3,
  "explanation": "A reduced passive adjective clause is needed to describe the subject before the main verb \"became\", so \"constructed\" (short for \"which was constructed\") fits. \"which constructed\" is active and wrongly makes the chair the builder, while \"was constructed\" adds a second main verb.",
  "detail": "Reduced adjective clause (past participle)"
 },
 {
  "id": "P18-S03",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ the high cost of hand-loomed silk brocade, demand for the fabric among wealthy European families remained strong throughout the seventeenth century.",
  "options": [
   "Although",
   "Even though",
   "In spite",
   "Despite"
  ],
  "answer": 3,
  "explanation": "The blank is followed by a noun phrase (\"the high cost\"), not a clause, so the preposition \"Despite\" is required. \"Although\" and \"Even though\" need a subject and verb, and \"In spite\" is incomplete without \"of\".",
  "detail": "Preposition vs. adverb-clause connector"
 },
 {
  "id": "P18-S04",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ Shaker furniture makers avoided carved ornament was rooted in their religious belief that simplicity and honest workmanship were forms of devotion.",
  "options": [
   "Because",
   "Since",
   "That",
   "What"
  ],
  "answer": 2,
  "explanation": "The sentence needs a noun clause to act as the subject of \"was rooted\", and a complete clause after the blank calls for \"That\". \"What\" must fill a missing part inside its clause, but \"avoided carved ornament\" already has an object; \"Because\" and \"Since\" create adverb clauses and leave \"was rooted\" without a subject.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P18-S05",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The higher the thread count of a woven cotton sheet, _______ the fabric generally feels against the skin.",
  "options": [
   "smoother",
   "the smoother",
   "the smoothest",
   "the more smoothly"
  ],
  "answer": 1,
  "explanation": "The pattern \"The higher..., the smoother...\" requires \"the\" plus a comparative in both halves, and \"feels\" is a linking verb, so an adjective is needed: \"the smoother\". \"the more smoothly\" is an adverb, which cannot follow the linking verb \"feels\".",
  "detail": "Double comparative (the -er..., the -er...)"
 },
 {
  "id": "P18-S06",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ the drawers of the antique cabinet been joined with dovetails rather than nails, their fronts would not have pulled loose after decades of heavy use.",
  "options": [
   "If",
   "Were",
   "Had",
   "Should"
  ],
  "answer": 2,
  "explanation": "A past unreal condition can drop \"if\" and invert the auxiliary: \"Had the drawers been joined...\" matches \"would not have pulled\". \"If\" would need \"had\" after the subject (\"If the drawers had been\"), and \"Were\" and \"Should\" cannot combine with the participle \"been\" here.",
  "detail": "Conditional inversion without \"if\""
 },
 {
  "id": "P18-S07",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "Michael Thonet, _______, developed a method of softening solid beechwood with steam so that it could be bent into the curved frames of his famous café chairs.",
  "options": [
   "he was a German-born cabinetmaker",
   "a German-born cabinetmaker",
   "was a German-born cabinetmaker",
   "who a German-born cabinetmaker"
  ],
  "answer": 1,
  "explanation": "An appositive noun phrase set off by commas renames the subject, so \"a German-born cabinetmaker\" is correct. \"he was a German-born cabinetmaker\" inserts a full clause without a connector, and \"who a German-born cabinetmaker\" lacks the verb \"was\".",
  "detail": "Appositive"
 },
 {
  "id": "P18-S08",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "Batik, a resist-dyeing technique practiced for centuries on the Indonesian island of Java, _______ hot wax to cover the areas of the cloth that are meant to keep their original color.",
  "options": [
   "uses",
   "using",
   "which uses",
   "to use"
  ],
  "answer": 0,
  "explanation": "The subject \"Batik\" is followed by an appositive, so the sentence still needs a main verb: \"uses\". \"using\", \"which uses\", and \"to use\" are not finite main verbs, leaving the sentence without a predicate.",
  "detail": "Missing main verb"
 },
 {
  "id": "P18-S09",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the middle of the twentieth century, many molded plastic chairs _______ in a single operation by injecting molten polymer into a steel mold.",
  "options": [
   "have been produced",
   "have produced",
   "were producing",
   "had been produced"
  ],
  "answer": 0,
  "explanation": "\"Since\" plus a starting point calls for the present perfect, and the chairs receive the action, so the passive \"have been produced\" is correct. \"have produced\" is active and makes the chairs the producers, while \"had been produced\" is past perfect, which does not fit a period continuing to the present.",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P18-S10",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "Some nineteenth-century Navajo blankets were woven _______ that they could reportedly hold water, a quality that made them highly prized in trade.",
  "options": [
   "such tightly",
   "so tightly",
   "too tightly",
   "very tightly"
  ],
  "answer": 1,
  "explanation": "The result structure is \"so + adverb/adjective + that\", so \"so tightly\" correctly modifies \"woven\". \"such\" is used before a noun phrase, and \"too\" and \"very\" cannot introduce a \"that\" result clause.",
  "detail": "so...that"
 },
 {
  "id": "P18-S11",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "It is essential that a fragile antique tapestry _______ from direct sunlight, which can fade natural dyes and weaken the fibers over time.",
  "options": [
   "to be protected",
   "protecting",
   "being protected",
   "be protected"
  ],
  "answer": 3,
  "explanation": "After \"It is essential that\", the clause takes the base-form subjunctive, here the passive \"be protected\". \"to be protected\", \"protecting\", and \"being protected\" are not finite verbs, so the \"that\" clause would have no verb.",
  "detail": "Subjunctive after \"essential that\""
 },
 {
  "id": "P18-S12",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "On the ground floor of the restored textile mill _______, its leather drive belts still connected to the iron shafts that once carried power from the waterwheel.",
  "options": [
   "standing an original power loom",
   "does an original power loom stand",
   "stands an original power loom",
   "an original power loom standing"
  ],
  "answer": 2,
  "explanation": "After an introductory place expression, the verb may come before the subject: \"stands an original power loom\". \"does... stand\" uses do-support, which is only for inversion after negative or limiting expressions, and the \"standing\" options lack a main verb.",
  "detail": "Inversion after a place expression"
 },
 {
  "id": "P18-S13",
  "part": "Part A: Structure",
  "topic": "Parallel Structure",
  "question": "Dieter Rams argued that good design should be innovative, useful, and _______, a principle reflected in the radios and record players he designed for Braun.",
  "options": [
   "it should be understandable",
   "making it understandable",
   "understandable",
   "to understand"
  ],
  "answer": 2,
  "explanation": "The series after \"should be\" lists adjectives, so the last item must also be an adjective: \"understandable\". \"to understand\" and \"making it understandable\" break the parallel pattern, and \"it should be understandable\" adds a redundant clause.",
  "detail": "Parallel structure in a series"
 },
 {
  "id": "P18-S14",
  "part": "Part A: Structure",
  "topic": "Reduced Adverb Clauses",
  "question": "Once _______ in a kiln at a sufficiently high temperature, stoneware clay becomes dense and nearly waterproof even without a glaze.",
  "options": [
   "fired",
   "to fire",
   "it was fired",
   "is fired"
  ],
  "answer": 0,
  "explanation": "\"Once fired\" is a reduced form of \"Once it is fired\", with the clay as the receiver of the action. \"it was fired\" uses the past tense, which clashes with the general-truth present \"becomes\", and \"is fired\" has no subject.",
  "detail": "Reduced adverb clause (once + past participle)"
 },
 {
  "id": "P18-S15",
  "part": "Part A: Structure",
  "topic": "Paired Conjunctions",
  "question": "The Arts and Crafts movement not only revived traditional handcraft techniques _______ the poor quality of many machine-made goods in Victorian England.",
  "options": [
   "and also criticized",
   "but also criticizing",
   "but also it criticized",
   "but also criticized"
  ],
  "answer": 3,
  "explanation": "\"Not only\" must be paired with \"but also\", followed by a form parallel to \"revived\": \"but also criticized\". \"and also\" breaks the pair, \"criticizing\" is not parallel to \"revived\", and \"it criticized\" adds an unneeded subject.",
  "detail": "not only...but also"
 },
 {
  "id": "P18-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The intricate patterns ",
    "underline": false
   },
   {
    "text": "woven",
    "underline": true,
    "label": "A"
   },
   {
    "text": " into songket, a Malay and Indonesian brocade ",
    "underline": false
   },
   {
    "text": "made",
    "underline": true,
    "label": "B"
   },
   {
    "text": " with gold or silver thread, ",
    "underline": false
   },
   {
    "text": "requires",
    "underline": true,
    "label": "C"
   },
   {
    "text": " considerable skill and ",
    "underline": false
   },
   {
    "text": "patience",
    "underline": true,
    "label": "D"
   },
   {
    "text": " from the weaver.",
    "underline": false
   }
  ],
  "options": [
   "woven",
   "made",
   "requires",
   "patience"
  ],
  "answer": 2,
  "correction": "requires → require",
  "explanation": "The subject is the plural \"patterns\", not \"songket\" or \"thread\" in the intervening phrases, so the verb must be \"require\", not \"requires\".",
  "detail": "Subject–verb agreement"
 },
 {
  "id": "P18-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "The quilters of Gee's Bend, Alabama, gained national recognition for ",
    "underline": false
   },
   {
    "text": "her",
    "underline": true,
    "label": "A"
   },
   {
    "text": " bold, improvised designs, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " were often pieced ",
    "underline": false
   },
   {
    "text": "from",
    "underline": true,
    "label": "C"
   },
   {
    "text": " worn work clothes and ",
    "underline": false
   },
   {
    "text": "feed sacks",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "her",
   "which",
   "from",
   "feed sacks"
  ],
  "answer": 0,
  "correction": "her → their",
  "explanation": "The pronoun refers to the plural noun \"quilters\", so the singular \"her\" must be the plural \"their\".",
  "detail": "Pronoun–antecedent agreement"
 },
 {
  "id": "P18-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "In counted-thread embroidery, ",
    "underline": false
   },
   {
    "text": "every",
    "underline": true,
    "label": "A"
   },
   {
    "text": " stitch is placed ",
    "underline": false
   },
   {
    "text": "precise",
    "underline": true,
    "label": "B"
   },
   {
    "text": " according to the woven grid of the fabric, ",
    "underline": false
   },
   {
    "text": "so",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the finished design ",
    "underline": false
   },
   {
    "text": "depends on",
    "underline": true,
    "label": "D"
   },
   {
    "text": " accurate counting.",
    "underline": false
   }
  ],
  "options": [
   "every",
   "precise",
   "so",
   "depends on"
  ],
  "answer": 1,
  "correction": "precise → precisely",
  "explanation": "The word modifies the verb \"is placed\", so the adverb \"precisely\" is required instead of the adjective \"precise\".",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P18-W04",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "The Shakers, ",
    "underline": false
   },
   {
    "text": "known",
    "underline": true,
    "label": "A"
   },
   {
    "text": " for their devotion to ",
    "underline": false
   },
   {
    "text": "simplicity",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", produced an oval wooden box ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "C"
   },
   {
    "text": " remains one of the most admired ",
    "underline": false
   },
   {
    "text": "example",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of American craftsmanship.",
    "underline": false
   }
  ],
  "options": [
   "known",
   "simplicity",
   "that",
   "example"
  ],
  "answer": 3,
  "correction": "example → examples",
  "explanation": "\"One of the\" must be followed by a plural noun, so \"example\" should be \"examples\".",
  "detail": "Singular/plural noun after \"one of the\""
 },
 {
  "id": "P18-W05",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Because a hand-thrown porcelain bowl can crack ",
    "underline": false
   },
   {
    "text": "during",
    "underline": true,
    "label": "A"
   },
   {
    "text": " firing, potters often make several ",
    "underline": false
   },
   {
    "text": "extra",
    "underline": true,
    "label": "B"
   },
   {
    "text": " pieces to compensate ",
    "underline": false
   },
   {
    "text": "for",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "amount",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of bowls that break in the kiln.",
    "underline": false
   }
  ],
  "options": [
   "during",
   "extra",
   "for",
   "amount"
  ],
  "answer": 3,
  "correction": "amount → number",
  "explanation": "\"Bowls\" is a plural countable noun, so it takes \"number of\"; \"amount of\" is used only with uncountable nouns.",
  "detail": "Countable vs. uncountable (amount/number)"
 },
 {
  "id": "P18-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "A good industrial designer must ",
    "underline": false
   },
   {
    "text": "considers",
    "underline": true,
    "label": "A"
   },
   {
    "text": " not only how a product looks but also how ",
    "underline": false
   },
   {
    "text": "easily",
    "underline": true,
    "label": "B"
   },
   {
    "text": " it can be ",
    "underline": false
   },
   {
    "text": "manufactured",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", repaired, and ",
    "underline": false
   },
   {
    "text": "recycled",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "considers",
   "easily",
   "manufactured",
   "recycled"
  ],
  "answer": 0,
  "correction": "considers → consider",
  "explanation": "A modal such as \"must\" is followed by the base form of the verb, so \"considers\" should be \"consider\".",
  "detail": "Verb form after a modal"
 },
 {
  "id": "P18-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "By the late eighteenth century, the spinning jenny, which ",
    "underline": false
   },
   {
    "text": "allowed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " one worker ",
    "underline": false
   },
   {
    "text": "to operate",
    "underline": true,
    "label": "B"
   },
   {
    "text": " several spindles at once, had ",
    "underline": false
   },
   {
    "text": "became",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a common sight ",
    "underline": false
   },
   {
    "text": "throughout",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the English textile districts.",
    "underline": false
   }
  ],
  "options": [
   "allowed",
   "to operate",
   "became",
   "throughout"
  ],
  "answer": 2,
  "correction": "became → become",
  "explanation": "The past perfect requires the past participle after \"had\"; the participle of \"become\" is \"become\", not the simple past \"became\".",
  "detail": "Irregular past participle"
 },
 {
  "id": "P18-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Visitors to the furniture exhibition were ",
    "underline": false
   },
   {
    "text": "clearly",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "fascinating",
    "underline": true,
    "label": "B"
   },
   {
    "text": " by the way the designer ",
    "underline": false
   },
   {
    "text": "had bent",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a single sheet of plywood into a ",
    "underline": false
   },
   {
    "text": "curved",
    "underline": true,
    "label": "D"
   },
   {
    "text": " seat.",
    "underline": false
   }
  ],
  "options": [
   "clearly",
   "fascinating",
   "had bent",
   "curved"
  ],
  "answer": 1,
  "correction": "fascinating → fascinated",
  "explanation": "The visitors experience the feeling, so the past participle \"fascinated\" is needed; \"fascinating\" describes the thing that causes the feeling.",
  "detail": "Present vs. past participle adjective"
 },
 {
  "id": "P18-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Many weavers who ",
    "underline": false
   },
   {
    "text": "once",
    "underline": true,
    "label": "A"
   },
   {
    "text": " relied on synthetic dyes have ",
    "underline": false
   },
   {
    "text": "recently",
    "underline": true,
    "label": "B"
   },
   {
    "text": " begun experimenting with plants such as indigo and madder, and some ",
    "underline": false
   },
   {
    "text": "even",
    "underline": true,
    "label": "C"
   },
   {
    "text": " avoid ",
    "underline": false
   },
   {
    "text": "to use",
    "underline": true,
    "label": "D"
   },
   {
    "text": " metal mordants altogether.",
    "underline": false
   }
  ],
  "options": [
   "once",
   "recently",
   "even",
   "to use"
  ],
  "answer": 3,
  "correction": "to use → using",
  "explanation": "The verb \"avoid\" is followed by a gerund, not an infinitive, so \"to use\" should be \"using\".",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P18-W10",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "The blacksmith's basic process consists of heating steel in a forge, ",
    "underline": false
   },
   {
    "text": "shaping",
    "underline": true,
    "label": "A"
   },
   {
    "text": " it on an anvil, and ",
    "underline": false
   },
   {
    "text": "it is quenched",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in water or oil ",
    "underline": false
   },
   {
    "text": "so that",
    "underline": true,
    "label": "C"
   },
   {
    "text": " it reaches ",
    "underline": false
   },
   {
    "text": "the desired",
    "underline": true,
    "label": "D"
   },
   {
    "text": " hardness.",
    "underline": false
   }
  ],
  "options": [
   "shaping",
   "it is quenched",
   "so that",
   "the desired"
  ],
  "answer": 1,
  "correction": "it is quenched → quenching it",
  "explanation": "The items after \"consists of\" are gerund phrases (\"heating\", \"shaping\"), so the last item must also be a gerund: \"quenching it\", not the clause \"it is quenched\".",
  "detail": "Parallel structure"
 },
 {
  "id": "P18-W11",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Of all the furniture ",
    "underline": false
   },
   {
    "text": "designed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " by Charles and Ray Eames, the lounge chair ",
    "underline": false
   },
   {
    "text": "introduced",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in 1956 ",
    "underline": false
   },
   {
    "text": "is probably",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "more famous",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "designed",
   "introduced",
   "is probably",
   "more famous"
  ],
  "answer": 3,
  "correction": "more famous → most famous",
  "explanation": "When one item is compared with all the others in a group of more than two (\"Of all the furniture\"), the superlative \"most famous\" is required, not the comparative \"more famous\".",
  "detail": "Comparative vs. superlative"
 },
 {
  "id": "P18-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "Felt, ",
    "underline": false
   },
   {
    "text": "one of",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the oldest known textiles, is ",
    "underline": false
   },
   {
    "text": "made",
    "underline": true,
    "label": "B"
   },
   {
    "text": " by matting wool fibers together ",
    "underline": false
   },
   {
    "text": "through",
    "underline": true,
    "label": "C"
   },
   {
    "text": " heat, moisture, and ",
    "underline": false
   },
   {
    "text": "a pressure",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "one of",
   "made",
   "through",
   "a pressure"
  ],
  "answer": 3,
  "correction": "a pressure → pressure",
  "explanation": "\"Pressure\" is used here as an uncountable noun, like \"heat\" and \"moisture\", so it cannot take the article \"a\".",
  "detail": "Article misuse"
 },
 {
  "id": "P18-W13",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Indigo dye is famous ",
    "underline": false
   },
   {
    "text": "with",
    "underline": true,
    "label": "A"
   },
   {
    "text": " its deep blue color, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " develops only ",
    "underline": false
   },
   {
    "text": "after",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the dyed cloth is exposed ",
    "underline": false
   },
   {
    "text": "to",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the oxygen in the air.",
    "underline": false
   }
  ],
  "options": [
   "with",
   "which",
   "after",
   "to"
  ],
  "answer": 0,
  "correction": "with → for",
  "explanation": "The adjective \"famous\" takes the preposition \"for\" (famous for something), not \"with\".",
  "detail": "Preposition in a fixed expression"
 },
 {
  "id": "P18-W14",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Each region of Japan developed ",
    "underline": false
   },
   {
    "text": "its own",
    "underline": true,
    "label": "A"
   },
   {
    "text": " style of lacquerware, and techniques ",
    "underline": false
   },
   {
    "text": "perfected",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in one area were ",
    "underline": false
   },
   {
    "text": "not always",
    "underline": true,
    "label": "C"
   },
   {
    "text": " shared with ",
    "underline": false
   },
   {
    "text": "another",
    "underline": true,
    "label": "D"
   },
   {
    "text": " regions.",
    "underline": false
   }
  ],
  "options": [
   "its own",
   "perfected",
   "not always",
   "another"
  ],
  "answer": 3,
  "correction": "another → other",
  "explanation": "\"Another\" is used only with a singular noun; before the plural \"regions\" the correct word is \"other\".",
  "detail": "Word choice (other/another)"
 },
 {
  "id": "P18-W15",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "One reason that Danish modern furniture ",
    "underline": false
   },
   {
    "text": "became",
    "underline": true,
    "label": "A"
   },
   {
    "text": " popular in the United States ",
    "underline": false
   },
   {
    "text": "during",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the 1950s ",
    "underline": false
   },
   {
    "text": "is because",
    "underline": true,
    "label": "C"
   },
   {
    "text": " its clean lines suited ",
    "underline": false
   },
   {
    "text": "smaller",
    "underline": true,
    "label": "D"
   },
   {
    "text": " postwar homes.",
    "underline": false
   }
  ],
  "options": [
   "became",
   "during",
   "is because",
   "smaller"
  ],
  "answer": 2,
  "correction": "is because → is that",
  "explanation": "After \"reason\", the word \"because\" repeats the same idea; standard written English uses \"the reason ... is that\".",
  "detail": "Redundancy (the reason is because)"
 },
 {
  "id": "P18-W16",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Thonet's bentwood chairs ",
    "underline": false
   },
   {
    "text": "hardly never",
    "underline": true,
    "label": "A"
   },
   {
    "text": " required glue at their joints, because the steamed beechwood parts were ",
    "underline": false
   },
   {
    "text": "simply",
    "underline": true,
    "label": "B"
   },
   {
    "text": " screwed together, which ",
    "underline": false
   },
   {
    "text": "made",
    "underline": true,
    "label": "C"
   },
   {
    "text": " them easy ",
    "underline": false
   },
   {
    "text": "to ship",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in pieces.",
    "underline": false
   }
  ],
  "options": [
   "hardly never",
   "simply",
   "made",
   "to ship"
  ],
  "answer": 0,
  "correction": "hardly never → hardly ever",
  "explanation": "\"Hardly\" is already negative, so pairing it with \"never\" creates a double negative; the correct form is \"hardly ever\".",
  "detail": "Double negative"
 },
 {
  "id": "P18-W17",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "Synthetic fibers ",
    "underline": false
   },
   {
    "text": "transformed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the clothing industry ",
    "underline": false
   },
   {
    "text": "ever since",
    "underline": true,
    "label": "B"
   },
   {
    "text": " nylon stockings ",
    "underline": false
   },
   {
    "text": "first went",
    "underline": true,
    "label": "C"
   },
   {
    "text": " on sale in the United States in 1940, ",
    "underline": false
   },
   {
    "text": "offering",
    "underline": true,
    "label": "D"
   },
   {
    "text": " durability at low cost.",
    "underline": false
   }
  ],
  "options": [
   "transformed",
   "ever since",
   "first went",
   "offering"
  ],
  "answer": 0,
  "correction": "transformed → have transformed",
  "explanation": "An action that began in the past and continues with \"ever since\" requires the present perfect, so \"transformed\" should be \"have transformed\".",
  "detail": "Tense with a time marker (since)"
 },
 {
  "id": "P18-W18",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "In",
    "underline": true,
    "label": "A"
   },
   {
    "text": " 1754 Thomas Chippendale published a pattern book ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "B"
   },
   {
    "text": " designs were copied by cabinetmakers ",
    "underline": false
   },
   {
    "text": "throughout",
    "underline": true,
    "label": "C"
   },
   {
    "text": " Britain and ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "D"
   },
   {
    "text": " American colonies.",
    "underline": false
   }
  ],
  "options": [
   "In",
   "who",
   "throughout",
   "its"
  ],
  "answer": 1,
  "correction": "who → whose",
  "explanation": "A possessive relative pronoun is needed to show that the designs belong to the book, so \"who\" must be \"whose\".",
  "detail": "Relative pronoun misuse"
 },
 {
  "id": "P18-W19",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Furniture designers who follow ",
    "underline": false
   },
   {
    "text": "the principles",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of ergonomics use several ",
    "underline": false
   },
   {
    "text": "different",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "criterion",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", such as seat height and back support, ",
    "underline": false
   },
   {
    "text": "to judge",
    "underline": true,
    "label": "D"
   },
   {
    "text": " comfort.",
    "underline": false
   }
  ],
  "options": [
   "the principles",
   "different",
   "criterion",
   "to judge"
  ],
  "answer": 2,
  "correction": "criterion → criteria",
  "explanation": "\"Several\" requires a plural noun, and the plural of \"criterion\" is \"criteria\".",
  "detail": "Irregular plural noun (criteria)"
 },
 {
  "id": "P18-W20",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Linen, which is made from the ",
    "underline": false
   },
   {
    "text": "fibers",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the flax plant, is ",
    "underline": false
   },
   {
    "text": "highly",
    "underline": true,
    "label": "B"
   },
   {
    "text": " valued for its ",
    "underline": false
   },
   {
    "text": "strong",
    "underline": true,
    "label": "C"
   },
   {
    "text": " and its ability ",
    "underline": false
   },
   {
    "text": "to absorb",
    "underline": true,
    "label": "D"
   },
   {
    "text": " moisture.",
    "underline": false
   }
  ],
  "options": [
   "fibers",
   "highly",
   "strong",
   "to absorb"
  ],
  "answer": 2,
  "correction": "strong → strength",
  "explanation": "After the possessive \"its\" and parallel to the noun \"ability\", a noun is required: \"strength\", not the adjective \"strong\".",
  "detail": "Word form (adjective vs. noun)"
 },
 {
  "id": "P18-W21",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "The Panton chair, ",
    "underline": false
   },
   {
    "text": "designed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " by Verner Panton in the 1960s, is admired because ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "B"
   },
   {
    "text": " entire form, from the seat to the base, was molded ",
    "underline": false
   },
   {
    "text": "from",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a ",
    "underline": false
   },
   {
    "text": "single",
    "underline": true,
    "label": "D"
   },
   {
    "text": " piece of plastic.",
    "underline": false
   }
  ],
  "options": [
   "designed",
   "their",
   "from",
   "single"
  ],
  "answer": 1,
  "correction": "their → its",
  "explanation": "The possessive refers to the singular noun \"chair\", so it must be \"its\", not the plural \"their\".",
  "detail": "Pronoun form (its/their)"
 },
 {
  "id": "P18-W22",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The collection of feathered Pomo baskets ",
    "underline": false
   },
   {
    "text": "displayed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in the gallery ",
    "underline": false
   },
   {
    "text": "were",
    "underline": true,
    "label": "B"
   },
   {
    "text": " assembled over several decades by a single family of collectors, and the baskets are ",
    "underline": false
   },
   {
    "text": "widely",
    "underline": true,
    "label": "C"
   },
   {
    "text": " considered among ",
    "underline": false
   },
   {
    "text": "the finest",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in the world.",
    "underline": false
   }
  ],
  "options": [
   "displayed",
   "were",
   "widely",
   "the finest"
  ],
  "answer": 1,
  "correction": "were → was",
  "explanation": "The subject is the singular noun \"collection\", not \"baskets\" in the prepositional phrase, so the verb must be \"was\".",
  "detail": "Subject–verb agreement"
 },
 {
  "id": "P18-W23",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Woodworkers let freshly sawn boards ",
    "underline": false
   },
   {
    "text": "lay",
    "underline": true,
    "label": "A"
   },
   {
    "text": " stacked in a covered shed for months ",
    "underline": false
   },
   {
    "text": "so that",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the wood can ",
    "underline": false
   },
   {
    "text": "dry",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "evenly",
    "underline": true,
    "label": "D"
   },
   {
    "text": " before it is cut into furniture parts.",
    "underline": false
   }
  ],
  "options": [
   "lay",
   "so that",
   "dry",
   "evenly"
  ],
  "answer": 0,
  "correction": "lay → lie",
  "explanation": "The intransitive verb meaning \"to rest\" is \"lie\"; \"lay\" is transitive and needs an object, so \"let boards lay\" should be \"let boards lie\".",
  "detail": "Word choice (lie/lay)"
 },
 {
  "id": "P18-W24",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Industrial designer Raymond Loewy ",
    "underline": false
   },
   {
    "text": "applied",
    "underline": true,
    "label": "A"
   },
   {
    "text": " streamlined forms to ",
    "underline": false
   },
   {
    "text": "everyday",
    "underline": true,
    "label": "B"
   },
   {
    "text": " objects, making even a pencil sharpener look ",
    "underline": false
   },
   {
    "text": "remarkable",
    "underline": true,
    "label": "C"
   },
   {
    "text": " fast and ",
    "underline": false
   },
   {
    "text": "modern",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "applied",
   "everyday",
   "remarkable",
   "modern"
  ],
  "answer": 2,
  "correction": "remarkable → remarkably",
  "explanation": "The word modifies the adjectives \"fast\" and \"modern\", so the adverb \"remarkably\" is required instead of the adjective \"remarkable\".",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P18-W25",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Because teak ",
    "underline": false
   },
   {
    "text": "is",
    "underline": true,
    "label": "A"
   },
   {
    "text": " resistant ",
    "underline": false
   },
   {
    "text": "from",
    "underline": true,
    "label": "B"
   },
   {
    "text": " rot and insects, it ",
    "underline": false
   },
   {
    "text": "has long been",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "a favorite",
    "underline": true,
    "label": "D"
   },
   {
    "text": " material for outdoor furniture and boat decks.",
    "underline": false
   }
  ],
  "options": [
   "is",
   "from",
   "has long been",
   "a favorite"
  ],
  "answer": 1,
  "correction": "from → to",
  "explanation": "The adjective \"resistant\" is followed by the preposition \"to\" (resistant to something), not \"from\".",
  "detail": "Preposition in a fixed expression"
 },
 {
  "id": "P19-S01",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ the germ theory of disease was supported by mounting evidence, many nineteenth-century physicians continued to examine patients and operate without washing their hands.",
  "options": [
   "Despite",
   "Because of",
   "Regardless",
   "Although"
  ],
  "answer": 3,
  "explanation": "A full clause (subject \"the germ theory\" + verb \"was supported\") must be introduced by a conjunction such as \"Although\". \"Despite\" and \"Because of\" are prepositions that take only a noun phrase, and \"Regardless\" would need \"of\" and a noun phrase.",
  "detail": "Adverb clause connector vs. preposition"
 },
 {
  "id": "P19-S02",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The Hôtel-Dieu in Paris, founded in the seventh century on the Île de la Cité, _______ one of the oldest hospitals still in operation in Europe.",
  "options": [
   "being often described as",
   "which is often described as",
   "often described as",
   "is often described as"
  ],
  "answer": 3,
  "explanation": "The subject \"The Hôtel-Dieu\" needs a main verb, and \"is often described as\" supplies it. \"which is often described as\" turns the rest into a relative clause, so the sentence would still have no main verb; the participle forms are not finite verbs.",
  "detail": "Missing main verb"
 },
 {
  "id": "P19-S03",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ cholera spread through contaminated water rather than through foul air was demonstrated by John Snow's careful mapping of cases in London in 1854.",
  "options": [
   "That",
   "What",
   "Because",
   "It was that"
  ],
  "answer": 0,
  "explanation": "A complete clause used as the subject of \"was demonstrated\" is introduced by \"That\". \"What\" cannot be used because the clause after it is already complete (nothing is missing), and \"Because\" makes an adverb clause, leaving \"was demonstrated\" without a subject.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P19-S04",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the late nineteenth century _______ routinely sterilize their instruments before performing operations in hospitals.",
  "options": [
   "did most surgeons begin to",
   "most surgeons began to",
   "most surgeons did begin to",
   "began most surgeons to"
  ],
  "answer": 0,
  "explanation": "When a sentence opens with \"Not until\", the main clause takes question-like word order: auxiliary + subject + base verb, as in \"did most surgeons begin to\". \"most surgeons began to\" keeps normal word order, which is not allowed after this negative opener.",
  "detail": "Inversion after a negative expression"
 },
 {
  "id": "P19-S05",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Public bathhouses _______ in many European cities during the nineteenth century gave working families without indoor plumbing a place to wash regularly.",
  "options": [
   "they were built",
   "were built",
   "which built",
   "built"
  ],
  "answer": 3,
  "explanation": "The past participle \"built\" begins a reduced relative clause (\"which were built\") modifying \"bathhouses\", and \"gave\" is the main verb. \"were built\" would create a second main verb, and \"which built\" is active, wrongly saying the bathhouses did the building.",
  "detail": "Reduced adjective clause (participial phrase)"
 },
 {
  "id": "P19-S06",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ the city's engineers not constructed an extensive sewer system after the Great Stink of 1858, outbreaks of waterborne disease in London might have continued for decades.",
  "options": [
   "Had",
   "If",
   "Were",
   "Should"
  ],
  "answer": 0,
  "explanation": "This is a past unreal condition with \"if\" omitted, so the auxiliary \"Had\" moves before the subject: \"Had the engineers not constructed\". \"If\" would require \"had not constructed\", and \"Were\" or \"Should\" cannot combine with the past participle \"constructed\".",
  "detail": "Conditional inversion without \"if\""
 },
 {
  "id": "P19-S07",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The more thoroughly hospital staff wash their hands between patients, _______ the risk that infections will be carried from one bed to the next.",
  "options": [
   "lower is",
   "the lower than",
   "the lower",
   "it is lower"
  ],
  "answer": 2,
  "explanation": "The pattern \"The more ..., the + comparative ...\" requires \"the lower\" in the second half. \"lower is\" omits the required \"the\", and \"the lower than\" adds a \"than\" that has nothing to compare.",
  "detail": "Double comparative (the more ... the ...)"
 },
 {
  "id": "P19-S08",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "Infection-control guidelines state that it is essential that every visitor to an isolation ward _______ a gown and mask before entering the patient's room.",
  "options": [
   "wears",
   "will wear",
   "wear",
   "wearing"
  ],
  "answer": 2,
  "explanation": "After \"it is essential that\", formal American English uses the base-form subjunctive, so \"wear\" is correct even with the singular subject \"every visitor\". \"wears\" is the ordinary present tense, which is not used in this construction.",
  "detail": "Subjunctive after \"essential that\""
 },
 {
  "id": "P19-S09",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "Florence Nightingale, _______, used statistical diagrams to persuade British officials that preventable disease was killing more soldiers than battlefield wounds.",
  "options": [
   "she was a nurse who served in the Crimean War",
   "a nurse who served in the Crimean War",
   "was a nurse serving in the Crimean War",
   "who a nurse in the Crimean War"
  ],
  "answer": 1,
  "explanation": "A noun phrase set off by commas, \"a nurse who served in the Crimean War\", renames the subject as an appositive. \"she was a nurse ...\" inserts a full clause with an extra subject, and \"who a nurse ...\" is a relative clause with no verb.",
  "detail": "Appositive"
 },
 {
  "id": "P19-S10",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "By 1980, after more than a decade of intensive vaccination campaigns, smallpox _______ throughout the world, making it the first human disease ever to be eradicated.",
  "options": [
   "had eradicated",
   "had been eradicated",
   "has been eradicating",
   "was eradicating"
  ],
  "answer": 1,
  "explanation": "Smallpox received the action, so the verb must be passive, and \"By 1980\" calls for the past perfect: \"had been eradicated\". \"had eradicated\" is active and wrongly makes smallpox the agent.",
  "detail": "Passive voice with past perfect"
 },
 {
  "id": "P19-S11",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The wards of many eighteenth-century hospitals were _______ that patients often left in worse health than they had been in when they arrived.",
  "options": [
   "such crowded and dirty",
   "so crowded and dirty conditions",
   "very crowded and dirty",
   "so crowded and dirty"
  ],
  "answer": 3,
  "explanation": "Adjectives without a following noun take \"so ... that\": \"so crowded and dirty that\". \"such\" must be followed by a noun phrase, and \"very\" cannot introduce a result clause with \"that\".",
  "detail": "so ... that"
 },
 {
  "id": "P19-S12",
  "part": "Part A: Structure",
  "topic": "Reduced Adverb Clauses",
  "question": "After _______ that the ward staffed by medical students had a far higher rate of maternal deaths than the ward staffed by midwives, Ignaz Semmelweis required doctors to wash their hands in a chlorinated lime solution.",
  "options": [
   "observed",
   "observing",
   "being observed",
   "to observe"
  ],
  "answer": 1,
  "explanation": "The preposition \"After\" is followed by a gerund in a reduced adverb clause whose understood subject is Semmelweis, so \"observing\" is correct. \"being observed\" is passive and does not fit with the object clause \"that ...\", and \"After\" cannot be followed by a bare past participle or an infinitive.",
  "detail": "Reduced adverb clause (after + -ing)"
 },
 {
  "id": "P19-S13",
  "part": "Part A: Structure",
  "topic": "Paired Conjunctions",
  "question": "The sanitary reform movement of the nineteenth century improved not only the supply of clean drinking water _______ the removal of household waste from crowded city streets.",
  "options": [
   "and also",
   "as well",
   "but also",
   "or else"
  ],
  "answer": 2,
  "explanation": "\"Not only\" must be completed by \"but also\". \"and also\" and \"as well\" do not form the correlative pair with \"not only\", and \"or else\" belongs with \"either\".",
  "detail": "Paired conjunction (not only ... but also)"
 },
 {
  "id": "P19-S14",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Hospitals in medieval Europe were often run by religious orders, _______ members cared for the poor, the elderly, and travelers as well as the sick.",
  "options": [
   "who",
   "whose",
   "which",
   "their"
  ],
  "answer": 1,
  "explanation": "The possessive relative pronoun \"whose\" links \"religious orders\" to \"members\" (the orders' members). \"their\" would create two independent clauses joined only by a comma, and \"who\" or \"which\" cannot be followed directly by a noun subject here.",
  "detail": "Adjective clause with the correct relative pronoun"
 },
 {
  "id": "P19-S15",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "It was the widespread filtration and chlorination of municipal water supplies during the early twentieth century _______ typhoid fever rates to fall dramatically in many American cities.",
  "options": [
   "that caused",
   "caused",
   "it caused",
   "which causing"
  ],
  "answer": 0,
  "explanation": "A cleft sentence follows the pattern \"It was X that + verb\", so \"that caused\" is needed. \"caused\" alone leaves two finite verbs with no connector, and \"it caused\" adds a redundant subject.",
  "detail": "Cleft sentence (it was ... that)"
 },
 {
  "id": "P19-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "construction",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of public drinking fountains ",
    "underline": false
   },
   {
    "text": "in the",
    "underline": true,
    "label": "B"
   },
   {
    "text": " crowded districts of Victorian cities ",
    "underline": false
   },
   {
    "text": "were",
    "underline": true,
    "label": "C"
   },
   {
    "text": " intended partly to ",
    "underline": false
   },
   {
    "text": "provide",
    "underline": true,
    "label": "D"
   },
   {
    "text": " residents with an alternative to contaminated wells.",
    "underline": false
   }
  ],
  "options": [
   "construction",
   "in the",
   "were",
   "provide"
  ],
  "answer": 2,
  "correction": "were → was",
  "explanation": "The subject is the singular noun \"construction\"; the plural \"fountains\" is inside the prepositional phrase. The verb must therefore be singular: \"was intended\".",
  "detail": "Subject-verb agreement"
 },
 {
  "id": "P19-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Under the pavilion plan, ",
    "underline": false
   },
   {
    "text": "each",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ward of the hospital was built as a separate wing so that ",
    "underline": false
   },
   {
    "text": "sunlight",
    "underline": true,
    "label": "B"
   },
   {
    "text": " and fresh air could reach ",
    "underline": false
   },
   {
    "text": "every bed",
    "underline": true,
    "label": "C"
   },
   {
    "text": " along ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "D"
   },
   {
    "text": " walls.",
    "underline": false
   }
  ],
  "options": [
   "each",
   "sunlight",
   "every bed",
   "their"
  ],
  "answer": 3,
  "correction": "their → its",
  "explanation": "The pronoun refers to the singular noun \"ward\", so the plural \"their\" must be changed to the singular \"its\".",
  "detail": "Pronoun-antecedent agreement"
 },
 {
  "id": "P19-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Although soap had been ",
    "underline": false
   },
   {
    "text": "available",
    "underline": true,
    "label": "A"
   },
   {
    "text": " for centuries, regular handwashing did not become ",
    "underline": false
   },
   {
    "text": "a widely",
    "underline": true,
    "label": "B"
   },
   {
    "text": " accepted practice among surgeons until ",
    "underline": false
   },
   {
    "text": "relative",
    "underline": true,
    "label": "C"
   },
   {
    "text": " late in the ",
    "underline": false
   },
   {
    "text": "nineteenth",
    "underline": true,
    "label": "D"
   },
   {
    "text": " century.",
    "underline": false
   }
  ],
  "options": [
   "available",
   "a widely",
   "relative",
   "nineteenth"
  ],
  "answer": 2,
  "correction": "relative → relatively",
  "explanation": "The word modifies the adverb \"late\", so an adverb is required: \"relatively\", not the adjective \"relative\".",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P19-W04",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Cholera was one of the most feared ",
    "underline": false
   },
   {
    "text": "diseases",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the nineteenth century, and several major ",
    "underline": false
   },
   {
    "text": "epidemic",
    "underline": true,
    "label": "B"
   },
   {
    "text": " swept through European and American cities ",
    "underline": false
   },
   {
    "text": "between",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the 1830s and ",
    "underline": false
   },
   {
    "text": "the 1860s",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "diseases",
   "epidemic",
   "between",
   "the 1860s"
  ],
  "answer": 1,
  "correction": "epidemic → epidemics",
  "explanation": "The quantifier \"several\" must be followed by a plural countable noun, and the plural verb \"swept\" confirms this, so \"epidemic\" should be \"epidemics\".",
  "detail": "Plural noun after a quantifier"
 },
 {
  "id": "P19-W05",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Researchers ",
    "underline": false
   },
   {
    "text": "studying",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the 1918 influenza pandemic have found that cities ",
    "underline": false
   },
   {
    "text": "that closed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " schools and theaters early ",
    "underline": false
   },
   {
    "text": "generally recorded",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a smaller ",
    "underline": false
   },
   {
    "text": "amount of",
    "underline": true,
    "label": "D"
   },
   {
    "text": " deaths than cities that waited.",
    "underline": false
   }
  ],
  "options": [
   "studying",
   "that closed",
   "generally recorded",
   "amount of"
  ],
  "answer": 3,
  "correction": "amount of → number of",
  "explanation": "\"Deaths\" is a plural countable noun, so it takes \"number of\"; \"amount of\" is used only with uncountable nouns.",
  "detail": "Countable vs. uncountable (amount/number)"
 },
 {
  "id": "P19-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Health inspectors in the early twentieth century ",
    "underline": false
   },
   {
    "text": "could order",
    "underline": true,
    "label": "A"
   },
   {
    "text": " a restaurant to close if its kitchen ",
    "underline": false
   },
   {
    "text": "was found",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to be unsanitary, and they might ",
    "underline": false
   },
   {
    "text": "revoked",
    "underline": true,
    "label": "C"
   },
   {
    "text": " its license ",
    "underline": false
   },
   {
    "text": "entirely",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "could order",
   "was found",
   "revoked",
   "entirely"
  ],
  "answer": 2,
  "correction": "revoked → revoke",
  "explanation": "A modal auxiliary such as \"might\" must be followed by the base form of the verb, so \"revoked\" should be \"revoke\".",
  "detail": "Verb form after a modal"
 },
 {
  "id": "P19-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "By the time the first modern sewer systems were completed, cholera had ",
    "underline": false
   },
   {
    "text": "already",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "took",
    "underline": true,
    "label": "B"
   },
   {
    "text": " thousands of lives in cities ",
    "underline": false
   },
   {
    "text": "whose",
    "underline": true,
    "label": "C"
   },
   {
    "text": " residents drew ",
    "underline": false
   },
   {
    "text": "their drinking",
    "underline": true,
    "label": "D"
   },
   {
    "text": " water from polluted rivers.",
    "underline": false
   }
  ],
  "options": [
   "already",
   "took",
   "whose",
   "their drinking"
  ],
  "answer": 1,
  "correction": "took → taken",
  "explanation": "The past perfect is formed with \"had\" + past participle. The past participle of \"take\" is \"taken\"; \"took\" is the simple past form.",
  "detail": "Irregular past participle"
 },
 {
  "id": "P19-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Many people in the early nineteenth century ",
    "underline": false
   },
   {
    "text": "avoided",
    "underline": true,
    "label": "A"
   },
   {
    "text": " hospitals altogether, because the ",
    "underline": false
   },
   {
    "text": "frightened",
    "underline": true,
    "label": "B"
   },
   {
    "text": " prospect of surgery without anesthesia seemed ",
    "underline": false
   },
   {
    "text": "to them",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "even worse",
    "underline": true,
    "label": "D"
   },
   {
    "text": " than the illness itself.",
    "underline": false
   }
  ],
  "options": [
   "avoided",
   "frightened",
   "to them",
   "even worse"
  ],
  "answer": 1,
  "correction": "frightened → frightening",
  "explanation": "The prospect causes fear rather than feels it, so the present participle \"frightening\" is needed; \"frightened\" describes a person who feels fear.",
  "detail": "-ing vs. -ed participial adjective"
 },
 {
  "id": "P19-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Tuberculosis patients were urged to avoid ",
    "underline": false
   },
   {
    "text": "to cough",
    "underline": true,
    "label": "A"
   },
   {
    "text": " without covering ",
    "underline": false
   },
   {
    "text": "their mouths",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", and many cities ",
    "underline": false
   },
   {
    "text": "posted",
    "underline": true,
    "label": "C"
   },
   {
    "text": " signs ",
    "underline": false
   },
   {
    "text": "prohibiting",
    "underline": true,
    "label": "D"
   },
   {
    "text": " spitting on sidewalks.",
    "underline": false
   }
  ],
  "options": [
   "to cough",
   "their mouths",
   "posted",
   "prohibiting"
  ],
  "answer": 0,
  "correction": "to cough → coughing",
  "explanation": "The verb \"avoid\" is followed by a gerund, not an infinitive, so \"to cough\" should be \"coughing\".",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P19-W10",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "The sanitary measures ",
    "underline": false
   },
   {
    "text": "adopted",
    "underline": true,
    "label": "A"
   },
   {
    "text": " at the military hospital in Scutari included scrubbing the floors, ",
    "underline": false
   },
   {
    "text": "washing",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the bedding, and ",
    "underline": false
   },
   {
    "text": "to flush",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "blocked",
    "underline": true,
    "label": "D"
   },
   {
    "text": " sewers beneath the building.",
    "underline": false
   }
  ],
  "options": [
   "adopted",
   "washing",
   "to flush",
   "blocked"
  ],
  "answer": 2,
  "correction": "to flush → flushing",
  "explanation": "Items in a series must share the same form. The first two items are gerunds (\"scrubbing\", \"washing\"), so the infinitive \"to flush\" should be the gerund \"flushing\".",
  "detail": "Parallel structure"
 },
 {
  "id": "P19-W11",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Of all the reforms in ",
    "underline": false
   },
   {
    "text": "nineteenth-century",
    "underline": true,
    "label": "A"
   },
   {
    "text": " public health, the provision of clean water was probably ",
    "underline": false
   },
   {
    "text": "the more effective",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in ",
    "underline": false
   },
   {
    "text": "reducing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " deaths from ",
    "underline": false
   },
   {
    "text": "intestinal",
    "underline": true,
    "label": "D"
   },
   {
    "text": " diseases.",
    "underline": false
   }
  ],
  "options": [
   "nineteenth-century",
   "the more effective",
   "reducing",
   "intestinal"
  ],
  "answer": 1,
  "correction": "the more effective → the most effective",
  "explanation": "\"Of all the reforms\" compares more than two things, so the superlative \"the most effective\" is required, not the comparative \"the more effective\".",
  "detail": "Superlative form"
 },
 {
  "id": "P19-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "The Public Health Act of 1848, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " created ",
    "underline": false
   },
   {
    "text": "a central",
    "underline": true,
    "label": "B"
   },
   {
    "text": " Board of Health in Britain, gave towns ",
    "underline": false
   },
   {
    "text": "the authority",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to build sewers but failed to impose ",
    "underline": false
   },
   {
    "text": "an",
    "underline": true,
    "label": "D"
   },
   {
    "text": " uniform standard of sanitation on every community.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "a central",
   "the authority",
   "an"
  ],
  "answer": 3,
  "correction": "an → a",
  "explanation": "The choice of article depends on sound: \"uniform\" begins with a consonant sound (/j/), so it takes \"a\", not \"an\".",
  "detail": "Article (a/an)"
 },
 {
  "id": "P19-W13",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "In contrast of",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the crowded charity wards of earlier centuries, modern hospital rooms ",
    "underline": false
   },
   {
    "text": "are designed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to limit the ",
    "underline": false
   },
   {
    "text": "spread",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of infection ",
    "underline": false
   },
   {
    "text": "between",
    "underline": true,
    "label": "D"
   },
   {
    "text": " patients.",
    "underline": false
   }
  ],
  "options": [
   "In contrast of",
   "are designed",
   "spread",
   "between"
  ],
  "answer": 0,
  "correction": "In contrast of → In contrast to",
  "explanation": "The fixed expression is \"in contrast to\" (or \"in contrast with\"); \"in contrast of\" is not standard English.",
  "detail": "Preposition in a fixed expression"
 },
 {
  "id": "P19-W14",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Midwives, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " attended the majority of births before hospitals became common, ",
    "underline": false
   },
   {
    "text": "were",
    "underline": true,
    "label": "B"
   },
   {
    "text": " often ",
    "underline": false
   },
   {
    "text": "the first",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to recognize signs of ",
    "underline": false
   },
   {
    "text": "infection",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in new mothers.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "were",
   "the first",
   "infection"
  ],
  "answer": 0,
  "correction": "which → who",
  "explanation": "The relative pronoun refers to people (\"Midwives\"), so \"who\" is required; \"which\" is used for things.",
  "detail": "Relative pronoun for people (who/which)"
 },
 {
  "id": "P19-W15",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "Under modern infection-control rules, surgical instruments ",
    "underline": false
   },
   {
    "text": "that have been",
    "underline": true,
    "label": "A"
   },
   {
    "text": " used on one patient must be cleaned ",
    "underline": false
   },
   {
    "text": "and sterilized",
    "underline": true,
    "label": "B"
   },
   {
    "text": " before they ",
    "underline": false
   },
   {
    "text": "can be",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "returned back",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to the operating room.",
    "underline": false
   }
  ],
  "options": [
   "that have been",
   "and sterilized",
   "can be",
   "returned back"
  ],
  "answer": 3,
  "correction": "returned back → returned",
  "explanation": "\"Return\" already means \"go or bring back\", so \"returned back\" is redundant; the correct form is simply \"returned\".",
  "detail": "Redundancy"
 },
 {
  "id": "P19-W16",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "The spread of indoor plumbing in American homes during the early twentieth century ",
    "underline": false
   },
   {
    "text": "helped",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to reduce typhoid fever and ",
    "underline": false
   },
   {
    "text": "contributed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to ",
    "underline": false
   },
   {
    "text": "the steady",
    "underline": true,
    "label": "C"
   },
   {
    "text": " increase in life expectancy, which continued to ",
    "underline": false
   },
   {
    "text": "raise",
    "underline": true,
    "label": "D"
   },
   {
    "text": " for decades.",
    "underline": false
   }
  ],
  "options": [
   "helped",
   "contributed",
   "the steady",
   "raise"
  ],
  "answer": 3,
  "correction": "raise → rise",
  "explanation": "\"Raise\" is transitive and needs an object, while \"rise\" is intransitive. Life expectancy goes up by itself here, so the verb should be \"rise\".",
  "detail": "Word choice (rise/raise)"
 },
 {
  "id": "P19-W17",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Before the acceptance of germ theory, ",
    "underline": false
   },
   {
    "text": "most",
    "underline": true,
    "label": "A"
   },
   {
    "text": " surgeons saw ",
    "underline": false
   },
   {
    "text": "little reason",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to wash their hands between operations and ",
    "underline": false
   },
   {
    "text": "hardly never",
    "underline": true,
    "label": "C"
   },
   {
    "text": " changed their ",
    "underline": false
   },
   {
    "text": "blood-stained",
    "underline": true,
    "label": "D"
   },
   {
    "text": " coats.",
    "underline": false
   }
  ],
  "options": [
   "most",
   "little reason",
   "hardly never",
   "blood-stained"
  ],
  "answer": 2,
  "correction": "hardly never → hardly ever",
  "explanation": "\"Hardly\" is already negative, so combining it with \"never\" creates a double negative; the correct expression is \"hardly ever\".",
  "detail": "Double negative"
 },
 {
  "id": "P19-W18",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "Hand-washing campaigns ",
    "underline": false
   },
   {
    "text": "have been",
    "underline": true,
    "label": "A"
   },
   {
    "text": " promoted by ",
    "underline": false
   },
   {
    "text": "international",
    "underline": true,
    "label": "B"
   },
   {
    "text": " health agencies for decades, and the ",
    "underline": false
   },
   {
    "text": "first",
    "underline": true,
    "label": "C"
   },
   {
    "text": " Global Handwashing Day ",
    "underline": false
   },
   {
    "text": "has been held",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in 2008.",
    "underline": false
   }
  ],
  "options": [
   "have been",
   "international",
   "first",
   "has been held"
  ],
  "answer": 3,
  "correction": "has been held → was held",
  "explanation": "A specific finished past time (\"in 2008\") requires the simple past, so \"has been held\" should be \"was held\". The present perfect cannot be used with a definite past time expression.",
  "detail": "Verb tense with a past time marker"
 },
 {
  "id": "P19-W19",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "introduce",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of compulsory smallpox vaccination in several European countries during the nineteenth century ",
    "underline": false
   },
   {
    "text": "met",
    "underline": true,
    "label": "B"
   },
   {
    "text": " with ",
    "underline": false
   },
   {
    "text": "considerable",
    "underline": true,
    "label": "C"
   },
   {
    "text": " resistance from citizens who ",
    "underline": false
   },
   {
    "text": "distrusted",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the procedure.",
    "underline": false
   }
  ],
  "options": [
   "introduce",
   "met",
   "considerable",
   "distrusted"
  ],
  "answer": 0,
  "correction": "introduce → introduction",
  "explanation": "After the article \"The\" and before \"of\", a noun is needed to serve as the subject, so the verb \"introduce\" should be the noun \"introduction\".",
  "detail": "Word form (verb vs. noun)"
 },
 {
  "id": "P19-W20",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "In order to receive accreditation, a hospital ",
    "underline": false
   },
   {
    "text": "must demonstrate",
    "underline": true,
    "label": "A"
   },
   {
    "text": " that its procedures for handling medical waste ",
    "underline": false
   },
   {
    "text": "satisfy",
    "underline": true,
    "label": "B"
   },
   {
    "text": " several ",
    "underline": false
   },
   {
    "text": "criterions",
    "underline": true,
    "label": "C"
   },
   {
    "text": " established ",
    "underline": false
   },
   {
    "text": "by",
    "underline": true,
    "label": "D"
   },
   {
    "text": " national regulators.",
    "underline": false
   }
  ],
  "options": [
   "must demonstrate",
   "satisfy",
   "criterions",
   "by"
  ],
  "answer": 2,
  "correction": "criterions → criteria",
  "explanation": "\"Criterion\" has the irregular Greek plural \"criteria\"; \"criterions\" is not standard in academic English.",
  "detail": "Irregular plural noun (criteria)"
 },
 {
  "id": "P19-W21",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "The eighteenth century was ",
    "underline": false
   },
   {
    "text": "the period",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " many of London's voluntary hospitals, such as the Westminster Hospital, were founded ",
    "underline": false
   },
   {
    "text": "through",
    "underline": true,
    "label": "C"
   },
   {
    "text": " charitable ",
    "underline": false
   },
   {
    "text": "donations",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "the period",
   "which",
   "through",
   "donations"
  ],
  "answer": 1,
  "correction": "which → when",
  "explanation": "The clause after the blank is complete (it has its own subject and passive verb), so it needs a relative adverb of time: \"when\" (or \"in which\"). \"Which\" alone cannot introduce a complete clause modifying a time noun.",
  "detail": "Relative pronoun misuse"
 },
 {
  "id": "P19-W22",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "After surgery in the nineteenth century, patients were ",
    "underline": false
   },
   {
    "text": "usually",
    "underline": true,
    "label": "A"
   },
   {
    "text": " told ",
    "underline": false
   },
   {
    "text": "to remain",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in bed and ",
    "underline": false
   },
   {
    "text": "lay",
    "underline": true,
    "label": "C"
   },
   {
    "text": " quietly for ",
    "underline": false
   },
   {
    "text": "many days",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "usually",
   "to remain",
   "lay",
   "many days"
  ],
  "answer": 2,
  "correction": "lay → lie",
  "explanation": "\"Lay\" is transitive and requires an object, while \"lie\" means to recline. After \"told to remain ... and\", the base form \"lie\" is needed.",
  "detail": "Word choice (lie/lay)"
 },
 {
  "id": "P19-W23",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "In a widely cited study, hospitals that ",
    "underline": false
   },
   {
    "text": "adopted",
    "underline": true,
    "label": "A"
   },
   {
    "text": " strict checklists for inserting catheters reported ",
    "underline": false
   },
   {
    "text": "less",
    "underline": true,
    "label": "B"
   },
   {
    "text": " bloodstream infections than hospitals ",
    "underline": false
   },
   {
    "text": "that relied",
    "underline": true,
    "label": "C"
   },
   {
    "text": " on ",
    "underline": false
   },
   {
    "text": "informal",
    "underline": true,
    "label": "D"
   },
   {
    "text": " routines.",
    "underline": false
   }
  ],
  "options": [
   "adopted",
   "less",
   "that relied",
   "informal"
  ],
  "answer": 1,
  "correction": "less → fewer",
  "explanation": "\"Infections\" is a plural countable noun, so it takes \"fewer\"; \"less\" is used with uncountable nouns.",
  "detail": "Countable vs. uncountable (less/fewer)"
 },
 {
  "id": "P19-W24",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "phenomena",
    "underline": true,
    "label": "A"
   },
   {
    "text": " known as hospitalism, in which patients in large hospitals died from infections ",
    "underline": false
   },
   {
    "text": "acquired",
    "underline": true,
    "label": "B"
   },
   {
    "text": " on the wards, was ",
    "underline": false
   },
   {
    "text": "widely",
    "underline": true,
    "label": "C"
   },
   {
    "text": " discussed by ",
    "underline": false
   },
   {
    "text": "Victorian",
    "underline": true,
    "label": "D"
   },
   {
    "text": " surgeons.",
    "underline": false
   }
  ],
  "options": [
   "phenomena",
   "acquired",
   "widely",
   "Victorian"
  ],
  "answer": 0,
  "correction": "phenomena → phenomenon",
  "explanation": "The name hospitalism refers to a single condition, and the singular verb \"was\" agrees with a singular subject, so the plural \"phenomena\" must be the singular \"phenomenon\".",
  "detail": "Singular vs. plural noun (phenomenon/phenomena)"
 },
 {
  "id": "P19-W25",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "There ",
    "underline": false
   },
   {
    "text": "was",
    "underline": true,
    "label": "A"
   },
   {
    "text": " several explanations proposed for why the death rate in the maternity clinic run by physicians ",
    "underline": false
   },
   {
    "text": "exceeded",
    "underline": true,
    "label": "B"
   },
   {
    "text": " that of the clinic ",
    "underline": false
   },
   {
    "text": "staffed by",
    "underline": true,
    "label": "C"
   },
   {
    "text": " midwives, but Semmelweis traced the difference to ",
    "underline": false
   },
   {
    "text": "contamination",
    "underline": true,
    "label": "D"
   },
   {
    "text": " from autopsy rooms.",
    "underline": false
   }
  ],
  "options": [
   "was",
   "exceeded",
   "staffed by",
   "contamination"
  ],
  "answer": 0,
  "correction": "was → were",
  "explanation": "In a \"there + be\" sentence the verb agrees with the noun that follows it. The subject \"several explanations\" is plural, so \"was\" should be \"were\".",
  "detail": "Subject-verb agreement (there + be)"
 },
 {
  "id": "P20-S01",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the experiments of Louis Pasteur in the 1860s _______ the long-held theory that microorganisms arise spontaneously from nonliving matter.",
  "options": [
   "scientists did largely abandon",
   "scientists largely abandoned",
   "largely abandoned scientists",
   "did scientists largely abandon"
  ],
  "answer": 3,
  "explanation": "When a sentence begins with the limiting expression \"Not until,\" the main clause must use question-style inversion with an auxiliary before the subject, so \"did scientists largely abandon\" is correct. \"scientists largely abandoned\" keeps normal subject-verb order, which is not allowed after \"Not until.\"",
  "detail": "Inversion after Not until"
 },
 {
  "id": "P20-S02",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Penicillium chrysogenum, a mold _______ on decaying fruit and bread, became the main industrial source of penicillin during the 1940s.",
  "options": [
   "it commonly found",
   "is commonly found",
   "commonly found",
   "which commonly found"
  ],
  "answer": 2,
  "explanation": "A past participial phrase (a reduced form of \"which is commonly found\") correctly modifies \"a mold,\" so \"commonly found\" fits. \"which commonly found\" makes the mold the active doer of \"found\"; it would need \"which is\" to be correct.",
  "detail": "Reduced adjective clause (participial phrase)"
 },
 {
  "id": "P20-S03",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ termites are frequently mistaken for ants because of their pale bodies and large colonies, genetic studies show that they are more closely related to cockroaches.",
  "options": [
   "Despite",
   "In spite of",
   "Although",
   "Regardless of"
  ],
  "answer": 2,
  "explanation": "The blank introduces a full clause with a subject and verb (\"termites are frequently mistaken\"), so a subordinating conjunction such as \"Although\" is needed. \"Despite\" and \"In spite of\" are prepositions and must be followed by a noun phrase, not a clause.",
  "detail": "Adverb-clause connector vs. preposition"
 },
 {
  "id": "P20-S04",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "_______, Saccharomyces cerevisiae has been used for thousands of years in baking and brewing and is now one of the most thoroughly studied organisms in genetics.",
  "options": [
   "A single-celled fungus",
   "It is a single-celled fungus",
   "Which is a single-celled fungus",
   "Because a single-celled fungus"
  ],
  "answer": 0,
  "explanation": "An appositive noun phrase, \"A single-celled fungus,\" can stand before the subject it renames. \"It is a single-celled fungus\" creates a complete clause joined to another by only a comma (a comma splice), and \"Which is...\" cannot begin a sentence as a relative clause.",
  "detail": "Appositive"
 },
 {
  "id": "P20-S05",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ certain fungi can form vast underground networks linking the roots of different trees has changed the way ecologists think about forest communities.",
  "options": [
   "That",
   "What",
   "It is that",
   "Because"
  ],
  "answer": 0,
  "explanation": "The subject of \"has changed\" must be a noun clause, and because the clause after the blank is already complete, \"That\" is the correct introducer. \"What\" requires a missing element inside its clause, and \"Because\" would leave \"has changed\" without a subject.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P20-S06",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ in a region to decline sharply, many fruit and nut crops that depend on insect pollination would produce far smaller harvests.",
  "options": [
   "If honeybee populations",
   "Were honeybee populations",
   "Honeybee populations were",
   "Had honeybee populations"
  ],
  "answer": 1,
  "explanation": "An unreal conditional can drop \"if\" and invert \"were\" with the subject: \"Were honeybee populations ... to decline.\" \"If honeybee populations\" lacks the verb \"were\" before \"to decline,\" and \"Had\" cannot be followed by an infinitive.",
  "detail": "Conditional inversion without if"
 },
 {
  "id": "P20-S07",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "Within the range of temperatures an insect can tolerate, the warmer the air becomes, _______ a grasshopper is able to move, feed, and digest its food.",
  "options": [
   "more quickly",
   "the more quickly",
   "the quicker than",
   "so more quickly"
  ],
  "answer": 1,
  "explanation": "The double comparative pattern \"the + comparative ..., the + comparative ...\" requires \"the more quickly\" to match \"the warmer.\" \"more quickly\" omits the required \"the,\" and \"the quicker than\" adds a \"than\" that has nothing to compare.",
  "detail": "The more ... the more comparison"
 },
 {
  "id": "P20-S08",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "It is essential that a home canner _______ low-acid vegetables in a pressure cooker, because the spores of Clostridium botulinum can survive the temperature of ordinary boiling water.",
  "options": [
   "to process",
   "processing",
   "be processed",
   "process"
  ],
  "answer": 3,
  "explanation": "After \"It is essential that,\" the verb takes the base-form subjunctive, so \"process\" is correct. \"be processed\" is passive and cannot take the direct object \"low-acid vegetables,\" while \"to process\" and \"processing\" are not finite verbs.",
  "detail": "Subjunctive after it is essential that"
 },
 {
  "id": "P20-S09",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The spores of most mushrooms are _______ that billions of them can be released from a single cap in only a few days without being visible to the naked eye.",
  "options": [
   "such small",
   "so small",
   "so smaller",
   "very small"
  ],
  "answer": 1,
  "explanation": "An adjective alone is intensified with \"so\" in the pattern \"so + adjective + that,\" giving \"so small.\" \"such\" is used before a noun phrase, not a bare adjective, and \"very\" cannot introduce a result clause with \"that.\"",
  "detail": "So ... that"
 },
 {
  "id": "P20-S10",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "_______ that Alexander Fleming noticed a mold of the genus Penicillium killing the Staphylococcus bacteria growing on one of his culture plates.",
  "options": [
   "In 1928 it was",
   "It was 1928 in",
   "It was in 1928",
   "Was it in 1928"
  ],
  "answer": 2,
  "explanation": "A cleft sentence emphasizes an element with the pattern \"It was + emphasized phrase + that ...,\" so \"It was in 1928\" is correct. \"Was it in 1928\" is question word order in a statement, and \"In 1928 it was\" places the emphasized phrase outside the cleft frame.",
  "detail": "It was ... that cleft sentence"
 },
 {
  "id": "P20-S11",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The tiny wasps of the family Mymaridae, some of which measure less than a quarter of a millimeter in length, _______ among the smallest insects known to science.",
  "options": [
   "being",
   "which are",
   "are",
   "to be"
  ],
  "answer": 2,
  "explanation": "The subject \"The tiny wasps\" needs a finite main verb, and \"are\" supplies it. \"which are\" would turn the rest into another relative clause and leave the sentence without a main verb, and \"being\" and \"to be\" are not finite verbs.",
  "detail": "Missing main verb"
 },
 {
  "id": "P20-S12",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the discovery of the first antibiotics, thousands of compounds with antibacterial properties _______ from soil microbes, particularly from bacteria of the genus Streptomyces.",
  "options": [
   "have isolated",
   "have been isolated",
   "were isolating",
   "being isolated"
  ],
  "answer": 1,
  "explanation": "The compounds receive the action, and \"Since\" calls for the present perfect, so the passive \"have been isolated\" is correct. \"have isolated\" is active and would wrongly make the compounds do the isolating.",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P20-S13",
  "part": "Part A: Structure",
  "topic": "Participial Phrases",
  "question": "Attracted by the carbon dioxide and body heat that people give off, _______ from distances of many meters.",
  "options": [
   "female mosquitoes can locate a host",
   "the host can be located by female mosquitoes",
   "there are female mosquitoes locating a host",
   "a host's location is found by female mosquitoes"
  ],
  "answer": 0,
  "explanation": "An introductory participial phrase must be followed by the noun that performs or receives its action; the mosquitoes are the ones attracted, so \"female mosquitoes can locate a host\" is correct. \"the host can be located by female mosquitoes\" creates a dangling modifier that says the host was attracted.",
  "detail": "Introductory participial phrase with correct agent"
 },
 {
  "id": "P20-S14",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Beneath the bark of a dying tree _______, feeding on the softened wood and on the fungi that grow within it.",
  "options": [
   "live the larvae of many beetles",
   "the larvae of many beetles living",
   "living the larvae of many beetles",
   "do the larvae of many beetles live"
  ],
  "answer": 0,
  "explanation": "When a sentence opens with a prepositional phrase of place, the full verb may come before the subject: \"live the larvae of many beetles.\" \"do the larvae ... live\" wrongly uses auxiliary inversion, which is reserved for negative or limiting expressions, and the other choices lack a finite verb.",
  "detail": "Inversion after a place expression"
 },
 {
  "id": "P20-S15",
  "part": "Part A: Structure",
  "topic": "Paired Conjunctions",
  "question": "Lichens are composite organisms consisting not only of a fungus _______ an alga or a cyanobacterium living in close partnership with it.",
  "options": [
   "and also of",
   "but of also",
   "as well of",
   "but also of"
  ],
  "answer": 3,
  "explanation": "The correlative pair \"not only ... but also\" must be completed with \"but also,\" and the parallel preposition \"of\" follows it: \"but also of.\" \"and also of\" breaks the fixed pair, and \"but of also\" has the wrong word order.",
  "detail": "Not only ... but also"
 },
 {
  "id": "P20-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ability of ",
    "underline": false
   },
   {
    "text": "certain",
    "underline": true,
    "label": "A"
   },
   {
    "text": " bacteria ",
    "underline": false
   },
   {
    "text": "to survive",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in extremely hot springs ",
    "underline": false
   },
   {
    "text": "have led",
    "underline": true,
    "label": "C"
   },
   {
    "text": " researchers to search for heat-stable enzymes that are ",
    "underline": false
   },
   {
    "text": "useful in",
    "underline": true,
    "label": "D"
   },
   {
    "text": " laboratory techniques such as DNA amplification.",
    "underline": false
   }
  ],
  "options": [
   "certain",
   "to survive",
   "have led",
   "useful in"
  ],
  "answer": 2,
  "correction": "have led → has led",
  "explanation": "The subject is the singular noun \"ability,\" not \"bacteria\" or \"springs\" in the intervening phrases, so the verb must be \"has led,\" not \"have led.\"",
  "detail": "Subject-verb agreement"
 },
 {
  "id": "P20-W02",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Although the ",
    "underline": false
   },
   {
    "text": "total",
    "underline": true,
    "label": "A"
   },
   {
    "text": " number of insect species on Earth may be several million, ",
    "underline": false
   },
   {
    "text": "only about",
    "underline": true,
    "label": "B"
   },
   {
    "text": " one million have been formally described, and researchers have studied an even smaller ",
    "underline": false
   },
   {
    "text": "amount",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of them ",
    "underline": false
   },
   {
    "text": "in detail",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "total",
   "only about",
   "amount",
   "in detail"
  ],
  "answer": 2,
  "correction": "amount → number",
  "explanation": "\"Amount\" is used with uncountable nouns, but species can be counted, so the sentence needs \"number\": \"an even smaller number of them.\"",
  "detail": "Countable vs. uncountable noun"
 },
 {
  "id": "P20-W03",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Leafcutter ants do not eat the leaves ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "A"
   },
   {
    "text": " they cut; instead, they use ",
    "underline": false
   },
   {
    "text": "it",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to grow a fungus ",
    "underline": false
   },
   {
    "text": "whose",
    "underline": true,
    "label": "C"
   },
   {
    "text": " swollen tips ",
    "underline": false
   },
   {
    "text": "provide",
    "underline": true,
    "label": "D"
   },
   {
    "text": " food for the entire colony.",
    "underline": false
   }
  ],
  "options": [
   "that",
   "it",
   "whose",
   "provide"
  ],
  "answer": 1,
  "correction": "it → them",
  "explanation": "The pronoun refers to the plural noun \"leaves,\" so it must be the plural \"them,\" not the singular \"it.\"",
  "detail": "Pronoun-antecedent agreement (number)"
 },
 {
  "id": "P20-W04",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Under ideal laboratory conditions, a single bacterium such as Escherichia coli ",
    "underline": false
   },
   {
    "text": "can divide",
    "underline": true,
    "label": "A"
   },
   {
    "text": " about ",
    "underline": false
   },
   {
    "text": "every",
    "underline": true,
    "label": "B"
   },
   {
    "text": " twenty minutes, so ",
    "underline": false
   },
   {
    "text": "a population",
    "underline": true,
    "label": "C"
   },
   {
    "text": " can grow ",
    "underline": false
   },
   {
    "text": "extreme",
    "underline": true,
    "label": "D"
   },
   {
    "text": " rapidly.",
    "underline": false
   }
  ],
  "options": [
   "can divide",
   "every",
   "a population",
   "extreme"
  ],
  "answer": 3,
  "correction": "extreme → extremely",
  "explanation": "A word that modifies the adverb \"rapidly\" must itself be an adverb, so the adjective \"extreme\" should be \"extremely.\"",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P20-W05",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Monarch butterflies that have ",
    "underline": false
   },
   {
    "text": "flew",
    "underline": true,
    "label": "A"
   },
   {
    "text": " thousands of kilometers to central Mexico spend the winter ",
    "underline": false
   },
   {
    "text": "clustered",
    "underline": true,
    "label": "B"
   },
   {
    "text": " on fir trees, ",
    "underline": false
   },
   {
    "text": "where",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the cool mountain air ",
    "underline": false
   },
   {
    "text": "slows",
    "underline": true,
    "label": "D"
   },
   {
    "text": " their metabolism.",
    "underline": false
   }
  ],
  "options": [
   "flew",
   "clustered",
   "where",
   "slows"
  ],
  "answer": 0,
  "correction": "flew → flown",
  "explanation": "The present perfect requires the past participle after \"have\"; the past participle of \"fly\" is \"flown,\" not the simple past \"flew.\"",
  "detail": "Wrong past participle (irregular verb)"
 },
 {
  "id": "P20-W06",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Penicillin was one of the first ",
    "underline": false
   },
   {
    "text": "antibiotics",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to be mass-produced, and ",
    "underline": false
   },
   {
    "text": "several drug",
    "underline": true,
    "label": "B"
   },
   {
    "text": " developed after it were derived from ",
    "underline": false
   },
   {
    "text": "other",
    "underline": true,
    "label": "C"
   },
   {
    "text": " molds ",
    "underline": false
   },
   {
    "text": "or from",
    "underline": true,
    "label": "D"
   },
   {
    "text": " soil bacteria.",
    "underline": false
   }
  ],
  "options": [
   "antibiotics",
   "several drug",
   "other",
   "or from"
  ],
  "answer": 1,
  "correction": "several drug → several drugs",
  "explanation": "The quantifier \"several\" must be followed by a plural countable noun, and the plural verb \"were\" confirms this, so \"several drug\" should be \"several drugs.\"",
  "detail": "Plural noun after quantifier"
 },
 {
  "id": "P20-W07",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "In some species of fireflies, males are known ",
    "underline": false
   },
   {
    "text": "for producing",
    "underline": true,
    "label": "A"
   },
   {
    "text": " light in ",
    "underline": false
   },
   {
    "text": "synchronized",
    "underline": true,
    "label": "B"
   },
   {
    "text": " flashes, and females ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "C"
   },
   {
    "text": " recognize the pattern of their own species usually avoid ",
    "underline": false
   },
   {
    "text": "to respond",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to the flashes of other species.",
    "underline": false
   }
  ],
  "options": [
   "for producing",
   "synchronized",
   "that",
   "to respond"
  ],
  "answer": 3,
  "correction": "to respond → responding",
  "explanation": "The verb \"avoid\" is followed by a gerund, not an infinitive, so \"avoid to respond\" should be \"avoid responding.\"",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P20-W08",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "Fungi ",
    "underline": false
   },
   {
    "text": "support",
    "underline": true,
    "label": "A"
   },
   {
    "text": " forest ecosystems by breaking down dead wood, ",
    "underline": false
   },
   {
    "text": "returning",
    "underline": true,
    "label": "B"
   },
   {
    "text": " nutrients to ",
    "underline": false
   },
   {
    "text": "the soil",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", and ",
    "underline": false
   },
   {
    "text": "they form",
    "underline": true,
    "label": "D"
   },
   {
    "text": " partnerships with tree roots that help the trees absorb water and minerals.",
    "underline": false
   }
  ],
  "options": [
   "support",
   "returning",
   "the soil",
   "they form"
  ],
  "answer": 3,
  "correction": "they form → forming",
  "explanation": "The items in the series after \"by\" are gerund phrases (\"breaking,\" \"returning\"), so the last item must also be a gerund: \"forming,\" not the clause \"they form.\"",
  "detail": "Parallel structure"
 },
 {
  "id": "P20-W09",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "Although many people think of yeast as ",
    "underline": false
   },
   {
    "text": "a single",
    "underline": true,
    "label": "A"
   },
   {
    "text": " organism used in baking, ",
    "underline": false
   },
   {
    "text": "the most",
    "underline": true,
    "label": "B"
   },
   {
    "text": " yeast species live ",
    "underline": false
   },
   {
    "text": "on",
    "underline": true,
    "label": "C"
   },
   {
    "text": " plant surfaces, ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "D"
   },
   {
    "text": " soil, or inside the bodies of insects.",
    "underline": false
   }
  ],
  "options": [
   "a single",
   "the most",
   "on",
   "in"
  ],
  "answer": 1,
  "correction": "the most → most",
  "explanation": "When \"most\" means \"the majority of,\" it takes no article; \"the most\" is used only in superlatives, so \"the most yeast species\" should be \"most yeast species.\"",
  "detail": "Article misuse"
 },
 {
  "id": "P20-W10",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "survive",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of many flowering plants ",
    "underline": false
   },
   {
    "text": "depends",
    "underline": true,
    "label": "B"
   },
   {
    "text": " on insects that carry pollen ",
    "underline": false
   },
   {
    "text": "from one",
    "underline": true,
    "label": "C"
   },
   {
    "text": " blossom to ",
    "underline": false
   },
   {
    "text": "another",
    "underline": true,
    "label": "D"
   },
   {
    "text": ", a relationship that has shaped the evolution of both groups over millions of years.",
    "underline": false
   }
  ],
  "options": [
   "survive",
   "depends",
   "from one",
   "another"
  ],
  "answer": 0,
  "correction": "survive → survival",
  "explanation": "After the article \"The\" and before \"of,\" a noun is required as the subject; the verb \"survive\" should be the noun \"survival.\"",
  "detail": "Word form (noun vs. verb)"
 },
 {
  "id": "P20-W11",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Scientists studying the waggle dance of the honeybee have learned that the ",
    "underline": false
   },
   {
    "text": "angle",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the dance ",
    "underline": false
   },
   {
    "text": "indicates",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the direction of a food source, a discovery that many people ",
    "underline": false
   },
   {
    "text": "still",
    "underline": true,
    "label": "C"
   },
   {
    "text": " find ",
    "underline": false
   },
   {
    "text": "amazed",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "angle",
   "indicates",
   "still",
   "amazed"
  ],
  "answer": 3,
  "correction": "amazed → amazing",
  "explanation": "The discovery causes the feeling, so the active -ing adjective is needed: people find the discovery \"amazing,\" not \"amazed,\" which describes the person who feels it.",
  "detail": "Present vs. past participle adjective"
 },
 {
  "id": "P20-W12",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Certain strains of bacteria can ",
    "underline": false
   },
   {
    "text": "to break down",
    "underline": true,
    "label": "A"
   },
   {
    "text": " petroleum compounds, an ability that ",
    "underline": false
   },
   {
    "text": "makes",
    "underline": true,
    "label": "B"
   },
   {
    "text": " them ",
    "underline": false
   },
   {
    "text": "valuable",
    "underline": true,
    "label": "C"
   },
   {
    "text": " for cleaning up oil spills ",
    "underline": false
   },
   {
    "text": "along",
    "underline": true,
    "label": "D"
   },
   {
    "text": " coastlines.",
    "underline": false
   }
  ],
  "options": [
   "to break down",
   "makes",
   "valuable",
   "along"
  ],
  "answer": 0,
  "correction": "to break down → break down",
  "explanation": "A modal such as \"can\" is followed by the base form of the verb without \"to,\" so \"can to break down\" should be \"can break down.\"",
  "detail": "Verb form after modal"
 },
 {
  "id": "P20-W13",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Of all the insects ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "A"
   },
   {
    "text": " migrate, the desert locust is perhaps ",
    "underline": false
   },
   {
    "text": "the most",
    "underline": true,
    "label": "B"
   },
   {
    "text": " destructive, since its swarms can ",
    "underline": false
   },
   {
    "text": "cover",
    "underline": true,
    "label": "C"
   },
   {
    "text": " hundreds of square kilometers and travel ",
    "underline": false
   },
   {
    "text": "more farther",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in a day than most other insects.",
    "underline": false
   }
  ],
  "options": [
   "that",
   "the most",
   "cover",
   "more farther"
  ],
  "answer": 3,
  "correction": "more farther → farther",
  "explanation": "\"Farther\" is already a comparative form, so adding \"more\" creates a double comparative; it should be simply \"farther.\"",
  "detail": "Comparative form"
 },
 {
  "id": "P20-W14",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "The chytrid fungus Batrachochytrium dendrobatidis is ",
    "underline": false
   },
   {
    "text": "widely",
    "underline": true,
    "label": "A"
   },
   {
    "text": " considered responsible ",
    "underline": false
   },
   {
    "text": "of",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the decline of hundreds of amphibian species, ",
    "underline": false
   },
   {
    "text": "making",
    "underline": true,
    "label": "C"
   },
   {
    "text": " it one of the most destructive ",
    "underline": false
   },
   {
    "text": "pathogens",
    "underline": true,
    "label": "D"
   },
   {
    "text": " ever recorded.",
    "underline": false
   }
  ],
  "options": [
   "widely",
   "of",
   "making",
   "pathogens"
  ],
  "answer": 1,
  "correction": "of → for",
  "explanation": "The adjective \"responsible\" takes the preposition \"for\" when naming what is caused, so \"responsible of\" should be \"responsible for.\"",
  "detail": "Preposition in fixed expression"
 },
 {
  "id": "P20-W15",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "When the temperature inside a beehive ",
    "underline": false
   },
   {
    "text": "falls",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in winter, worker bees cluster together and shiver their flight muscles to ",
    "underline": false
   },
   {
    "text": "generate",
    "underline": true,
    "label": "B"
   },
   {
    "text": " heat, which ",
    "underline": false
   },
   {
    "text": "rises",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the temperature ",
    "underline": false
   },
   {
    "text": "of the",
    "underline": true,
    "label": "D"
   },
   {
    "text": " cluster.",
    "underline": false
   }
  ],
  "options": [
   "falls",
   "generate",
   "rises",
   "of the"
  ],
  "answer": 2,
  "correction": "rises → raises",
  "explanation": "\"Rise\" is intransitive and cannot take an object; because the verb has the object \"the temperature,\" the transitive verb \"raises\" is required.",
  "detail": "Word choice (rise/raise)"
 },
 {
  "id": "P20-W16",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "After ",
    "underline": false
   },
   {
    "text": "returning back",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to the hive, a forager bee ",
    "underline": false
   },
   {
    "text": "passes",
    "underline": true,
    "label": "B"
   },
   {
    "text": " its nectar to younger workers, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "C"
   },
   {
    "text": " process it into honey by ",
    "underline": false
   },
   {
    "text": "evaporating",
    "underline": true,
    "label": "D"
   },
   {
    "text": " much of its water.",
    "underline": false
   }
  ],
  "options": [
   "returning back",
   "passes",
   "which",
   "evaporating"
  ],
  "answer": 0,
  "correction": "returning back → returning",
  "explanation": "\"Return\" already means \"go back,\" so \"returning back\" is redundant; it should be simply \"returning.\"",
  "detail": "Redundancy"
 },
 {
  "id": "P20-W17",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Although some bacteria ",
    "underline": false
   },
   {
    "text": "cause",
    "underline": true,
    "label": "A"
   },
   {
    "text": " disease, most are harmless to humans, and many ",
    "underline": false
   },
   {
    "text": "scarcely never",
    "underline": true,
    "label": "B"
   },
   {
    "text": " come into contact ",
    "underline": false
   },
   {
    "text": "with",
    "underline": true,
    "label": "C"
   },
   {
    "text": " people, while others are ",
    "underline": false
   },
   {
    "text": "actually",
    "underline": true,
    "label": "D"
   },
   {
    "text": " beneficial.",
    "underline": false
   }
  ],
  "options": [
   "cause",
   "scarcely never",
   "with",
   "actually"
  ],
  "answer": 1,
  "correction": "scarcely never → scarcely ever",
  "explanation": "\"Scarcely\" is already negative, so combining it with \"never\" creates a double negative; the correct form is \"scarcely ever.\"",
  "detail": "Double negative"
 },
 {
  "id": "P20-W18",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "Insects ",
    "underline": false
   },
   {
    "text": "first",
    "underline": true,
    "label": "A"
   },
   {
    "text": " appeared about 400 million years ago, and ",
    "underline": false
   },
   {
    "text": "by the time",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the earliest dinosaurs evolved, insects ",
    "underline": false
   },
   {
    "text": "already developed",
    "underline": true,
    "label": "C"
   },
   {
    "text": " wings ",
    "underline": false
   },
   {
    "text": "capable of",
    "underline": true,
    "label": "D"
   },
   {
    "text": " powered flight.",
    "underline": false
   }
  ],
  "options": [
   "first",
   "by the time",
   "already developed",
   "capable of"
  ],
  "answer": 2,
  "correction": "already developed → had already developed",
  "explanation": "\"By the time\" plus a past-tense clause signals an action completed earlier, which requires the past perfect: \"had already developed,\" not \"already developed.\"",
  "detail": "Tense with time marker"
 },
 {
  "id": "P20-W19",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Antonie van Leeuwenhoek, ",
    "underline": false
   },
   {
    "text": "a",
    "underline": true,
    "label": "A"
   },
   {
    "text": " Dutch tradesman ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " built his own microscopes, was among the first people ",
    "underline": false
   },
   {
    "text": "to observe",
    "underline": true,
    "label": "C"
   },
   {
    "text": " bacteria, ",
    "underline": false
   },
   {
    "text": "describing",
    "underline": true,
    "label": "D"
   },
   {
    "text": " them in letters to the Royal Society of London.",
    "underline": false
   }
  ],
  "options": [
   "a",
   "which",
   "to observe",
   "describing"
  ],
  "answer": 1,
  "correction": "which → who",
  "explanation": "The relative pronoun refers to a person, \"a Dutch tradesman,\" so it must be \"who,\" not \"which,\" which is used for things.",
  "detail": "Relative pronoun"
 },
 {
  "id": "P20-W20",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "criterias",
    "underline": true,
    "label": "A"
   },
   {
    "text": " that microbiologists use to classify bacteria ",
    "underline": false
   },
   {
    "text": "include",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the shape of the cells, ",
    "underline": false
   },
   {
    "text": "the way",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the cells react to certain stains, and ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "D"
   },
   {
    "text": " genetic sequences.",
    "underline": false
   }
  ],
  "options": [
   "criterias",
   "include",
   "the way",
   "their"
  ],
  "answer": 0,
  "correction": "criterias → criteria",
  "explanation": "\"Criteria\" is already the plural of \"criterion,\" so adding -s to form \"criterias\" is incorrect.",
  "detail": "Irregular plural noun"
 },
 {
  "id": "P20-W21",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Termites can digest wood only because ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "A"
   },
   {
    "text": " guts contain ",
    "underline": false
   },
   {
    "text": "countless",
    "underline": true,
    "label": "B"
   },
   {
    "text": " microbes, and without these partners ",
    "underline": false
   },
   {
    "text": "much",
    "underline": true,
    "label": "C"
   },
   {
    "text": " termite species ",
    "underline": false
   },
   {
    "text": "would starve",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "their",
   "countless",
   "much",
   "would starve"
  ],
  "answer": 2,
  "correction": "much → many",
  "explanation": "\"Much\" is used with uncountable nouns, but \"species\" here is a countable plural, so it must be \"many termite species.\"",
  "detail": "Much vs. many"
 },
 {
  "id": "P20-W22",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "Some bioluminescent fungi, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " glow faintly ",
    "underline": false
   },
   {
    "text": "in",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the dark, may use ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "C"
   },
   {
    "text": " light to attract insects that ",
    "underline": false
   },
   {
    "text": "carries",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the spores to new logs.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "in",
   "their",
   "carries"
  ],
  "answer": 3,
  "correction": "carries → carry",
  "explanation": "The relative pronoun \"that\" refers to the plural noun \"insects,\" so the verb in the relative clause must be plural: \"carry,\" not \"carries.\"",
  "detail": "Subject-verb agreement"
 },
 {
  "id": "P20-W23",
  "part": "Part B: Written Expression",
  "topic": "So/Such ... That",
  "sentenceParts": [
   {
    "text": "Periodical cicadas remain underground as nymphs for ",
    "underline": false
   },
   {
    "text": "so a",
    "underline": true,
    "label": "A"
   },
   {
    "text": " long time that their mass emergence, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " occurs every 13 or 17 years, ",
    "underline": false
   },
   {
    "text": "can",
    "underline": true,
    "label": "C"
   },
   {
    "text": " surprise people who ",
    "underline": false
   },
   {
    "text": "have never",
    "underline": true,
    "label": "D"
   },
   {
    "text": " seen it before.",
    "underline": false
   }
  ],
  "options": [
   "so a",
   "which",
   "can",
   "have never"
  ],
  "answer": 0,
  "correction": "so a → such a",
  "explanation": "Before a noun phrase with an article (\"a long time\"), the result pattern uses \"such a ... that\"; \"so a long time\" is incorrect.",
  "detail": "So vs. such"
 },
 {
  "id": "P20-W24",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "If ",
    "underline": false
   },
   {
    "text": "a person",
    "underline": true,
    "label": "A"
   },
   {
    "text": " eats a death cap mushroom, symptoms may not appear for ",
    "underline": false
   },
   {
    "text": "several",
    "underline": true,
    "label": "B"
   },
   {
    "text": " hours, and by then ",
    "underline": false
   },
   {
    "text": "you",
    "underline": true,
    "label": "C"
   },
   {
    "text": " may already ",
    "underline": false
   },
   {
    "text": "have suffered",
    "underline": true,
    "label": "D"
   },
   {
    "text": " serious liver damage.",
    "underline": false
   }
  ],
  "options": [
   "a person",
   "several",
   "you",
   "have suffered"
  ],
  "answer": 2,
  "correction": "you → that person",
  "explanation": "The antecedent \"a person\" is third person, so switching to the second-person \"you\" is an error in pronoun person; it should be \"that person\" (or \"he or she\").",
  "detail": "Pronoun-antecedent agreement (person)"
 },
 {
  "id": "P20-W25",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Over the past several decades, mosquitoes ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "A"
   },
   {
    "text": " carry malaria parasites have developed resistance ",
    "underline": false
   },
   {
    "text": "to",
    "underline": true,
    "label": "B"
   },
   {
    "text": " many insecticides, and some of the parasites ",
    "underline": false
   },
   {
    "text": "themselves",
    "underline": true,
    "label": "C"
   },
   {
    "text": " have ",
    "underline": false
   },
   {
    "text": "became",
    "underline": true,
    "label": "D"
   },
   {
    "text": " resistant to common drugs.",
    "underline": false
   }
  ],
  "options": [
   "that",
   "to",
   "themselves",
   "became"
  ],
  "answer": 3,
  "correction": "became → become",
  "explanation": "After the auxiliary \"have,\" the past participle is required; the past participle of \"become\" is \"become,\" not the simple past \"became.\"",
  "detail": "Verb form after have"
 },
 {
  "id": "P21-S01",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The Wright Flyer, which made its first controlled flight near Kitty Hawk, North Carolina, in December 1903, _______ a wingspan of slightly more than forty feet.",
  "options": [
   "featured",
   "featuring",
   "it featured",
   "that featured"
  ],
  "answer": 0,
  "explanation": "The subject \"The Wright Flyer\" is followed by a nonrestrictive clause and still needs a main verb, so \"featured\" completes the sentence. \"It featured\" adds a second subject, and \"featuring\" and \"that featured\" leave the sentence without a main verb.",
  "detail": "Missing main verb"
 },
 {
  "id": "P21-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ early airplanes were fragile and underpowered, military planners quickly recognized their value for observation during the First World War.",
  "options": [
   "Despite",
   "Although",
   "In spite of",
   "Due to"
  ],
  "answer": 1,
  "explanation": "A full clause with a subject and verb (\"early airplanes were\") must be introduced by a conjunction such as \"Although\". \"Despite\", \"In spite of\", and \"Due to\" are prepositions and can only be followed by a noun phrase, not a clause.",
  "detail": "Adverb-clause connector vs. preposition"
 },
 {
  "id": "P21-S03",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Charles Lindbergh's Spirit of St. Louis, a single-engine monoplane _______ by the Ryan Airlines company in San Diego, carried him nonstop from New York to Paris in 1927.",
  "options": [
   "built",
   "was built",
   "building",
   "which built"
  ],
  "answer": 0,
  "explanation": "The past participle \"built\" is a reduced form of \"which was built\" and correctly gives the passive meaning. \"Was built\" adds a second finite verb inside the appositive, and \"building\" and \"which built\" wrongly make the monoplane the builder.",
  "detail": "Reduced adjective clause (past participle)"
 },
 {
  "id": "P21-S04",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until jet airliners entered regular service in the late 1950s _______ to travel between New York and London in roughly half the time required by piston-engine aircraft.",
  "options": [
   "passengers were able",
   "were passengers able",
   "passengers able were",
   "able were passengers"
  ],
  "answer": 1,
  "explanation": "When \"Not until\" plus a time clause begins a sentence, the main clause must use question-style inversion: auxiliary + subject, as in \"were passengers able\". \"Passengers were able\" keeps normal word order, which is not allowed after this negative opener.",
  "detail": "Inversion after a negative expression"
 },
 {
  "id": "P21-S05",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ the Hindenburg been filled with helium rather than hydrogen, the 1937 disaster at Lakehurst might have been far less deadly.",
  "options": [
   "If",
   "Had",
   "Should",
   "Were"
  ],
  "answer": 1,
  "explanation": "A past unreal condition can drop \"if\" and invert the auxiliary: \"Had the Hindenburg been filled\" equals \"If the Hindenburg had been filled.\" \"If\" alone leaves \"the Hindenburg been filled\" without its auxiliary \"had\", and \"Were\" or \"Should\" cannot combine with \"been filled\" here.",
  "detail": "Conditional inversion without \"if\""
 },
 {
  "id": "P21-S06",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ the Wright brothers solved the problem of lateral control through wing warping is often cited as their most important contribution to aeronautics.",
  "options": [
   "What",
   "Because",
   "That",
   "Although"
  ],
  "answer": 2,
  "explanation": "The sentence needs a noun clause as the subject of \"is often cited\", and \"That\" introduces a complete clause used as a noun. \"What\" cannot be used because \"solved\" already has its object (\"the problem\"), and \"Because\" and \"Although\" create adverb clauses, leaving \"is\" without a subject.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P21-S07",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The higher an aircraft climbs into the thin upper atmosphere, _______ air its engines can draw in for combustion, a problem that early designers addressed with superchargers.",
  "options": [
   "less",
   "the less is",
   "and the less",
   "the less"
  ],
  "answer": 3,
  "explanation": "The parallel comparative pattern \"The higher ..., the less ...\" requires \"the\" before the second comparative with no extra verb or conjunction. \"Less\" omits \"the\", \"the less is\" inserts an unneeded verb, and \"and the less\" adds a conjunction that breaks the pattern.",
  "detail": "Double comparative (the more ... the more)"
 },
 {
  "id": "P21-S08",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the first scheduled passenger airline began operating in Florida in 1914, countless travelers _______ across the world by commercial carriers.",
  "options": [
   "have carried",
   "were carried",
   "have been carried",
   "had been carrying"
  ],
  "answer": 2,
  "explanation": "\"Since\" with a starting point calls for the present perfect, and \"by commercial carriers\" shows the travelers receive the action, so the passive \"have been carried\" is needed. \"Have carried\" is active, and \"were carried\" is simple past, which does not fit \"since\". \"Had been carrying\" is past perfect progressive and active, so it fits neither the present-perfect time frame nor the passive meaning.",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P21-S09",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The Concorde flew at _______ that a flight from London to New York took only about three and a half hours.",
  "options": [
   "so high speed",
   "such high a speed",
   "such a high speed",
   "so a high speed"
  ],
  "answer": 2,
  "explanation": "Before \"a/an + adjective + singular noun\", English uses \"such\": \"such a high speed ... that\". \"So\" is used directly before an adjective (\"so high that\"), so \"so high speed\" and \"so a high speed\" are wrong, and \"such high a speed\" has incorrect word order.",
  "detail": "Such ... that"
 },
 {
  "id": "P21-S10",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "Aviation regulators require that each commercial pilot _______ a recurrent proficiency check in a flight simulator at regular intervals throughout a flying career.",
  "options": [
   "completing",
   "complete",
   "to complete",
   "will complete"
  ],
  "answer": 1,
  "explanation": "After verbs of requirement such as \"require that\", the clause takes the base-form subjunctive: \"each commercial pilot complete\". \"Completing\" and \"to complete\" leave the clause without a finite verb, and \"will complete\" is not used in this subjunctive structure.",
  "detail": "Subjunctive after \"require that\""
 },
 {
  "id": "P21-S11",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "_______ in 1909 that Louis Bleriot became the first person to fly an airplane across the English Channel, landing near Dover after a flight lasting just over half an hour.",
  "options": [
   "Since it was",
   "There was",
   "When was it",
   "It was"
  ],
  "answer": 3,
  "explanation": "The cleft pattern \"It was + emphasized element + that + clause\" highlights the date: \"It was in 1909 that ...\". \"There was\" cannot introduce a cleft, \"When was it\" is question word order, and \"Since it was\" turns the whole sentence into a subordinate clause with no main clause.",
  "detail": "Cleft sentence (it was ... that)"
 },
 {
  "id": "P21-S12",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "Amelia Earhart, _______ to fly solo across the Atlantic, disappeared over the Pacific Ocean in 1937 while attempting to fly around the world.",
  "options": [
   "the first woman",
   "she was the first woman",
   "was the first woman",
   "who the first woman"
  ],
  "answer": 0,
  "explanation": "The noun phrase \"the first woman to fly solo across the Atlantic\" is an appositive renaming Amelia Earhart. \"She was the first woman\" adds a full clause between commas, \"was the first woman\" gives the subject two verbs, and \"who the first woman\" is a relative clause missing its verb.",
  "detail": "Appositive"
 },
 {
  "id": "P21-S13",
  "part": "Part A: Structure",
  "topic": "Parallel Structure",
  "question": "Early airmail pilots in the United States faced open cockpits, unreliable engines, and _______, which made night flying especially dangerous.",
  "options": [
   "navigated with few aids",
   "they had few navigation aids",
   "to navigate with few aids",
   "few navigation aids"
  ],
  "answer": 3,
  "explanation": "Items in a series must have the same form; \"open cockpits\" and \"unreliable engines\" are noun phrases, so the third item must be the noun phrase \"few navigation aids\". The other options use a verb phrase, a full clause, or an infinitive, breaking the parallel series.",
  "detail": "Parallel structure in a series"
 },
 {
  "id": "P21-S14",
  "part": "Part A: Structure",
  "topic": "Paired Conjunctions",
  "question": "The Douglas DC-3, introduced in the mid-1930s, not only allowed airlines to earn a profit from passengers alone _______ helped make air travel a practical option for business travelers.",
  "options": [
   "and also",
   "as well as",
   "but also",
   "but too"
  ],
  "answer": 2,
  "explanation": "The correlative conjunction \"not only\" must be completed by \"but also\". \"And also\" and \"as well as\" do not pair with \"not only\", and \"but too\" is not a standard form of the correlative.",
  "detail": "Not only ... but also"
 },
 {
  "id": "P21-S15",
  "part": "Part A: Structure",
  "topic": "Participial Phrases",
  "question": "Designed to carry several hundred passengers, _______ in 1970 and quickly earned the nickname \"Jumbo Jet.\"",
  "options": [
   "Pan American began flying the Boeing 747",
   "the Boeing 747's service began",
   "the Boeing 747 entering commercial service",
   "the Boeing 747 entered commercial service"
  ],
  "answer": 3,
  "explanation": "An introductory participial phrase must modify the subject that follows, and only the Boeing 747 was \"designed to carry several hundred passengers.\" With \"Pan American\" or \"the Boeing 747's service\" as the subject the modifier dangles, and \"the Boeing 747 entering\" has no main verb to pair with \"earned\".",
  "detail": "Introductory participial phrase (correct agent)"
 },
 {
  "id": "P21-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "earliest",
    "underline": true,
    "label": "A"
   },
   {
    "text": " gliders ",
    "underline": false
   },
   {
    "text": "built by",
    "underline": true,
    "label": "B"
   },
   {
    "text": " Otto Lilienthal in the 1890s, which ",
    "underline": false
   },
   {
    "text": "provided",
    "underline": true,
    "label": "C"
   },
   {
    "text": " valuable data on wing lift, ",
    "underline": false
   },
   {
    "text": "was",
    "underline": true,
    "label": "D"
   },
   {
    "text": " admired by aviation pioneers around the world.",
    "underline": false
   }
  ],
  "options": [
   "earliest",
   "built by",
   "provided",
   "was"
  ],
  "answer": 3,
  "correction": "was → were",
  "explanation": "The plural subject \"gliders\" requires the plural verb \"were\"; the intervening participial phrase and relative clause do not change the subject.",
  "detail": "Subject-verb agreement"
 },
 {
  "id": "P21-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "When a student pilot ",
    "underline": false
   },
   {
    "text": "first",
    "underline": true,
    "label": "A"
   },
   {
    "text": " practices ",
    "underline": false
   },
   {
    "text": "stall recovery",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", ",
    "underline": false
   },
   {
    "text": "you",
    "underline": true,
    "label": "C"
   },
   {
    "text": " must ",
    "underline": false
   },
   {
    "text": "remain",
    "underline": true,
    "label": "D"
   },
   {
    "text": " calm and lower the nose to regain airspeed.",
    "underline": false
   }
  ],
  "options": [
   "first",
   "stall recovery",
   "you",
   "remain"
  ],
  "answer": 2,
  "correction": "you → he or she",
  "explanation": "The antecedent \"a student pilot\" is third person, so the pronoun must be third person (\"he or she\"), not the second-person \"you\".",
  "detail": "Pronoun-antecedent agreement (person)"
 },
 {
  "id": "P21-W03",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "The Concorde was retired in 2003, partly because ",
    "underline": false
   },
   {
    "text": "of",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the high cost of ",
    "underline": false
   },
   {
    "text": "operating",
    "underline": true,
    "label": "B"
   },
   {
    "text": " it and partly because ",
    "underline": false
   },
   {
    "text": "public confidence",
    "underline": true,
    "label": "C"
   },
   {
    "text": " in ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "D"
   },
   {
    "text": " safety had declined after a crash in 2000.",
    "underline": false
   }
  ],
  "options": [
   "of",
   "operating",
   "public confidence",
   "their"
  ],
  "answer": 3,
  "correction": "their → its",
  "explanation": "The pronoun refers to the singular noun \"the Concorde\", so the singular possessive \"its\" is required instead of \"their\".",
  "detail": "Pronoun form (its/their)"
 },
 {
  "id": "P21-W04",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Lindbergh ",
    "underline": false
   },
   {
    "text": "had to",
    "underline": true,
    "label": "A"
   },
   {
    "text": " watch his compass ",
    "underline": false
   },
   {
    "text": "careful",
    "underline": true,
    "label": "B"
   },
   {
    "text": " throughout the night, especially since the ",
    "underline": false
   },
   {
    "text": "extra fuel tank",
    "underline": true,
    "label": "C"
   },
   {
    "text": " mounted ahead of the cockpit ",
    "underline": false
   },
   {
    "text": "blocked",
    "underline": true,
    "label": "D"
   },
   {
    "text": " his forward view.",
    "underline": false
   }
  ],
  "options": [
   "had to",
   "careful",
   "extra fuel tank",
   "blocked"
  ],
  "answer": 1,
  "correction": "careful → carefully",
  "explanation": "The word modifies the verb \"watch\", so the adverb \"carefully\" is needed, not the adjective \"careful\".",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P21-W05",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "invent",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the jet engine, credited ",
    "underline": false
   },
   {
    "text": "independently",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to Frank Whittle in Britain and Hans von Ohain in Germany, ",
    "underline": false
   },
   {
    "text": "transformed",
    "underline": true,
    "label": "C"
   },
   {
    "text": " both military and ",
    "underline": false
   },
   {
    "text": "civil",
    "underline": true,
    "label": "D"
   },
   {
    "text": " aviation.",
    "underline": false
   }
  ],
  "options": [
   "invent",
   "independently",
   "transformed",
   "civil"
  ],
  "answer": 0,
  "correction": "invent → invention",
  "explanation": "After \"The\" and before \"of\", a noun is required, so the verb \"invent\" must be changed to the noun \"invention\".",
  "detail": "Word form (noun vs. verb)"
 },
 {
  "id": "P21-W06",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "One of the ",
    "underline": false
   },
   {
    "text": "first airliner",
    "underline": true,
    "label": "A"
   },
   {
    "text": " built largely of metal, the Ford Trimotor ",
    "underline": false
   },
   {
    "text": "carried",
    "underline": true,
    "label": "B"
   },
   {
    "text": " about a dozen passengers and ",
    "underline": false
   },
   {
    "text": "became",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a familiar sight at American airports ",
    "underline": false
   },
   {
    "text": "during",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the late 1920s.",
    "underline": false
   }
  ],
  "options": [
   "first airliner",
   "carried",
   "became",
   "during"
  ],
  "answer": 0,
  "correction": "first airliner → first airliners",
  "explanation": "The expression \"one of the\" must be followed by a plural noun, so \"airliner\" should be \"airliners\".",
  "detail": "Plural noun after \"one of the\""
 },
 {
  "id": "P21-W07",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Because jet engines ",
    "underline": false
   },
   {
    "text": "burn",
    "underline": true,
    "label": "A"
   },
   {
    "text": " fuel far more ",
    "underline": false
   },
   {
    "text": "efficiently",
    "underline": true,
    "label": "B"
   },
   {
    "text": " at high altitudes, airlines can reduce the ",
    "underline": false
   },
   {
    "text": "amount",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of stops ",
    "underline": false
   },
   {
    "text": "required",
    "underline": true,
    "label": "D"
   },
   {
    "text": " on long routes.",
    "underline": false
   }
  ],
  "options": [
   "burn",
   "efficiently",
   "amount",
   "required"
  ],
  "answer": 2,
  "correction": "amount → number",
  "explanation": "\"Stops\" is a countable plural noun, so it takes \"number of\"; \"amount of\" is used only with uncountable nouns.",
  "detail": "Countable vs. uncountable (amount/number)"
 },
 {
  "id": "P21-W08",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Before the development of radar, air traffic controllers ",
    "underline": false
   },
   {
    "text": "relied",
    "underline": true,
    "label": "A"
   },
   {
    "text": " on radio reports ",
    "underline": false
   },
   {
    "text": "from pilots",
    "underline": true,
    "label": "B"
   },
   {
    "text": " and could ",
    "underline": false
   },
   {
    "text": "tracked",
    "underline": true,
    "label": "C"
   },
   {
    "text": " aircraft only ",
    "underline": false
   },
   {
    "text": "by estimating",
    "underline": true,
    "label": "D"
   },
   {
    "text": " their positions on paper maps.",
    "underline": false
   }
  ],
  "options": [
   "relied",
   "from pilots",
   "tracked",
   "by estimating"
  ],
  "answer": 2,
  "correction": "tracked → track",
  "explanation": "A modal such as \"could\" must be followed by the base form of the verb, so \"tracked\" should be \"track\".",
  "detail": "Verb form after a modal"
 },
 {
  "id": "P21-W09",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Pilots who had ",
    "underline": false
   },
   {
    "text": "flew",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in combat during World War I ",
    "underline": false
   },
   {
    "text": "often found",
    "underline": true,
    "label": "B"
   },
   {
    "text": " work as barnstormers, ",
    "underline": false
   },
   {
    "text": "performing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " daring stunts at county fairs ",
    "underline": false
   },
   {
    "text": "across",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the United States.",
    "underline": false
   }
  ],
  "options": [
   "flew",
   "often found",
   "performing",
   "across"
  ],
  "answer": 0,
  "correction": "flew → flown",
  "explanation": "The past perfect needs \"had\" plus the past participle; the past participle of \"fly\" is \"flown\", not the simple past \"flew\".",
  "detail": "Irregular past participle"
 },
 {
  "id": "P21-W10",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "At the 1909 air meet in Reims, ",
    "underline": false
   },
   {
    "text": "large crowds",
    "underline": true,
    "label": "A"
   },
   {
    "text": " watched aviators ",
    "underline": false
   },
   {
    "text": "compete",
    "underline": true,
    "label": "B"
   },
   {
    "text": " for prizes, and spectators were ",
    "underline": false
   },
   {
    "text": "amazing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " by how ",
    "underline": false
   },
   {
    "text": "long",
    "underline": true,
    "label": "D"
   },
   {
    "text": " some of the airplanes stayed aloft.",
    "underline": false
   }
  ],
  "options": [
   "large crowds",
   "compete",
   "amazing",
   "long"
  ],
  "answer": 2,
  "correction": "amazing → amazed",
  "explanation": "The spectators experienced the feeling, and \"by\" signals a passive meaning, so the past participle \"amazed\" is required instead of \"amazing\".",
  "detail": "Participial adjective (-ing vs. -ed)"
 },
 {
  "id": "P21-W11",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "After years of experimentation, Igor Sikorsky succeeded ",
    "underline": false
   },
   {
    "text": "to build",
    "underline": true,
    "label": "A"
   },
   {
    "text": " a practical single-rotor helicopter, the VS-300, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " first flew in 1939 and ",
    "underline": false
   },
   {
    "text": "led",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to designs ",
    "underline": false
   },
   {
    "text": "used",
    "underline": true,
    "label": "D"
   },
   {
    "text": " by military and rescue services.",
    "underline": false
   }
  ],
  "options": [
   "to build",
   "which",
   "led",
   "used"
  ],
  "answer": 0,
  "correction": "to build → in building",
  "explanation": "The verb \"succeed\" is followed by \"in\" plus a gerund, so \"succeeded to build\" should be \"succeeded in building\".",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P21-W12",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "Modern flight simulators allow trainees to practice engine failures, ",
    "underline": false
   },
   {
    "text": "severe",
    "underline": true,
    "label": "A"
   },
   {
    "text": " storms, and emergency landings ",
    "underline": false
   },
   {
    "text": "without",
    "underline": true,
    "label": "B"
   },
   {
    "text": " risking ",
    "underline": false
   },
   {
    "text": "their lives",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", damaging aircraft, or ",
    "underline": false
   },
   {
    "text": "to waste",
    "underline": true,
    "label": "D"
   },
   {
    "text": " fuel.",
    "underline": false
   }
  ],
  "options": [
   "severe",
   "without",
   "their lives",
   "to waste"
  ],
  "answer": 3,
  "correction": "to waste → wasting",
  "explanation": "The objects of \"without\" form a series of gerunds (\"risking\", \"damaging\"), so the last item must also be a gerund, \"wasting\", not the infinitive \"to waste\".",
  "detail": "Parallel structure"
 },
 {
  "id": "P21-W13",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "The Hughes H-4 Hercules, nicknamed the \"Spruce Goose,\" had ",
    "underline": false
   },
   {
    "text": "a wingspan",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "more wider",
    "underline": true,
    "label": "B"
   },
   {
    "text": " than that of any other aircraft built ",
    "underline": false
   },
   {
    "text": "before",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the twenty-first century, yet it ",
    "underline": false
   },
   {
    "text": "flew",
    "underline": true,
    "label": "D"
   },
   {
    "text": " only once, in 1947.",
    "underline": false
   }
  ],
  "options": [
   "a wingspan",
   "more wider",
   "before",
   "flew"
  ],
  "answer": 1,
  "correction": "more wider → wider",
  "explanation": "A one-syllable adjective forms its comparative with -er alone, so \"more wider\" is a double comparative and should be \"wider\".",
  "detail": "Comparative form"
 },
 {
  "id": "P21-W14",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "The Boeing 747's ",
    "underline": false
   },
   {
    "text": "upper deck",
    "underline": true,
    "label": "A"
   },
   {
    "text": ", housed in ",
    "underline": false
   },
   {
    "text": "an unique",
    "underline": true,
    "label": "B"
   },
   {
    "text": " hump behind the cockpit, ",
    "underline": false
   },
   {
    "text": "was originally",
    "underline": true,
    "label": "C"
   },
   {
    "text": " intended as a lounge for ",
    "underline": false
   },
   {
    "text": "first-class",
    "underline": true,
    "label": "D"
   },
   {
    "text": " passengers.",
    "underline": false
   }
  ],
  "options": [
   "upper deck",
   "an unique",
   "was originally",
   "first-class"
  ],
  "answer": 1,
  "correction": "an unique → a unique",
  "explanation": "\"Unique\" begins with a consonant sound (/j/), so the correct article is \"a\", not \"an\".",
  "detail": "Article (a/an)"
 },
 {
  "id": "P21-W15",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "In contrast of",
    "underline": true,
    "label": "A"
   },
   {
    "text": " earlier piston-powered airliners, the de Havilland Comet ",
    "underline": false
   },
   {
    "text": "offered",
    "underline": true,
    "label": "B"
   },
   {
    "text": " passengers a smoother, quieter ride, but a series of ",
    "underline": false
   },
   {
    "text": "fatal",
    "underline": true,
    "label": "C"
   },
   {
    "text": " accidents ",
    "underline": false
   },
   {
    "text": "caused by",
    "underline": true,
    "label": "D"
   },
   {
    "text": " metal fatigue grounded it in 1954.",
    "underline": false
   }
  ],
  "options": [
   "In contrast of",
   "offered",
   "fatal",
   "caused by"
  ],
  "answer": 0,
  "correction": "In contrast of → In contrast to",
  "explanation": "The fixed expression is \"in contrast to\" (or \"in contrast with\"), not \"in contrast of\".",
  "detail": "Preposition in a fixed expression"
 },
 {
  "id": "P21-W16",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Pilots of most modern airliners ",
    "underline": false
   },
   {
    "text": "rise",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the landing gear shortly after takeoff ",
    "underline": false
   },
   {
    "text": "to reduce",
    "underline": true,
    "label": "B"
   },
   {
    "text": " drag, ",
    "underline": false
   },
   {
    "text": "allowing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the aircraft to climb ",
    "underline": false
   },
   {
    "text": "more efficiently",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "rise",
   "to reduce",
   "allowing",
   "more efficiently"
  ],
  "answer": 0,
  "correction": "rise → raise",
  "explanation": "A verb with a direct object (\"the landing gear\") must be the transitive \"raise\"; \"rise\" is intransitive and cannot take an object.",
  "detail": "Word choice (rise/raise)"
 },
 {
  "id": "P21-W17",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "Because of rapidly worsening weather, the mail pilot ",
    "underline": false
   },
   {
    "text": "was forced",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to ",
    "underline": false
   },
   {
    "text": "return back",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to the airfield ",
    "underline": false
   },
   {
    "text": "from which",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the flight ",
    "underline": false
   },
   {
    "text": "had begun",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "was forced",
   "return back",
   "from which",
   "had begun"
  ],
  "answer": 1,
  "correction": "return back → return",
  "explanation": "\"Return\" already means \"go back\", so \"return back\" is redundant and should be simply \"return\".",
  "detail": "Redundancy"
 },
 {
  "id": "P21-W18",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Before radio beacons were installed along airmail routes, pilots flying through thick fog ",
    "underline": false
   },
   {
    "text": "could",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "not hardly",
    "underline": true,
    "label": "B"
   },
   {
    "text": " see the ground and ",
    "underline": false
   },
   {
    "text": "frequently",
    "underline": true,
    "label": "C"
   },
   {
    "text": " had to ",
    "underline": false
   },
   {
    "text": "rely on",
    "underline": true,
    "label": "D"
   },
   {
    "text": " dead reckoning.",
    "underline": false
   }
  ],
  "options": [
   "could",
   "not hardly",
   "frequently",
   "rely on"
  ],
  "answer": 1,
  "correction": "not hardly → hardly",
  "explanation": "\"Hardly\" is already negative in meaning, so \"not hardly\" is a double negative; the correct form is \"could hardly see\".",
  "detail": "Double negative"
 },
 {
  "id": "P21-W19",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "Commercial airlines ",
    "underline": false
   },
   {
    "text": "have used",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the Boeing 737 ",
    "underline": false
   },
   {
    "text": "since",
    "underline": true,
    "label": "B"
   },
   {
    "text": " it ",
    "underline": false
   },
   {
    "text": "first entered",
    "underline": true,
    "label": "C"
   },
   {
    "text": " service in 1968, and more than ten thousand of the jets ",
    "underline": false
   },
   {
    "text": "are built",
    "underline": true,
    "label": "D"
   },
   {
    "text": " since then.",
    "underline": false
   }
  ],
  "options": [
   "have used",
   "since",
   "first entered",
   "are built"
  ],
  "answer": 3,
  "correction": "are built → have been built",
  "explanation": "\"Since then\" describes a period continuing up to the present, which requires the present perfect passive \"have been built\" rather than the simple present \"are built\".",
  "detail": "Tense with a time marker"
 },
 {
  "id": "P21-W20",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Bessie Coleman, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " became the first African American woman to earn an international pilot's license, ",
    "underline": false
   },
   {
    "text": "traveled",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to France because flight schools in the United States ",
    "underline": false
   },
   {
    "text": "refused",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to ",
    "underline": false
   },
   {
    "text": "admit",
    "underline": true,
    "label": "D"
   },
   {
    "text": " her.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "traveled",
   "refused",
   "admit"
  ],
  "answer": 0,
  "correction": "which → who",
  "explanation": "The relative pronoun refers to a person, Bessie Coleman, so \"who\" must be used instead of \"which\".",
  "detail": "Relative pronoun"
 },
 {
  "id": "P21-W21",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Aviation researchers who study ",
    "underline": false
   },
   {
    "text": "wind shear",
    "underline": true,
    "label": "A"
   },
   {
    "text": ", ",
    "underline": false
   },
   {
    "text": "microbursts",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", and other dangerous ",
    "underline": false
   },
   {
    "text": "phenomenon",
    "underline": true,
    "label": "C"
   },
   {
    "text": " near airports ",
    "underline": false
   },
   {
    "text": "have helped",
    "underline": true,
    "label": "D"
   },
   {
    "text": " airlines prevent many accidents during takeoff and landing.",
    "underline": false
   }
  ],
  "options": [
   "wind shear",
   "microbursts",
   "phenomenon",
   "have helped"
  ],
  "answer": 2,
  "correction": "phenomenon → phenomena",
  "explanation": "\"Other\" in this plural series requires a plural noun, and the plural of \"phenomenon\" is \"phenomena\".",
  "detail": "Irregular plural noun"
 },
 {
  "id": "P21-W22",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "number",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of passengers traveling by air in the United States ",
    "underline": false
   },
   {
    "text": "have grown",
    "underline": true,
    "label": "B"
   },
   {
    "text": " enormously since airline deregulation in 1978, ",
    "underline": false
   },
   {
    "text": "partly because",
    "underline": true,
    "label": "C"
   },
   {
    "text": " fares ",
    "underline": false
   },
   {
    "text": "fell",
    "underline": true,
    "label": "D"
   },
   {
    "text": " sharply on many routes.",
    "underline": false
   }
  ],
  "options": [
   "number",
   "have grown",
   "partly because",
   "fell"
  ],
  "answer": 1,
  "correction": "have grown → has grown",
  "explanation": "The subject is the singular \"The number\", not \"passengers\", so the verb must be the singular \"has grown\".",
  "detail": "Subject-verb agreement"
 },
 {
  "id": "P21-W23",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Hot-air balloons and airships, ",
    "underline": false
   },
   {
    "text": "both",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of which ",
    "underline": false
   },
   {
    "text": "rise",
    "underline": true,
    "label": "B"
   },
   {
    "text": " because they contain gas ",
    "underline": false
   },
   {
    "text": "lighter",
    "underline": true,
    "label": "C"
   },
   {
    "text": " than the surrounding air, are ",
    "underline": false
   },
   {
    "text": "like",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in depending on buoyancy rather than wings for lift.",
    "underline": false
   }
  ],
  "options": [
   "both",
   "rise",
   "lighter",
   "like"
  ],
  "answer": 3,
  "correction": "like → alike",
  "explanation": "After a linking verb with a plural subject and no object, the adjective \"alike\" is required (\"are alike in\"); \"like\" is a preposition and needs an object.",
  "detail": "Word choice (like/alike)"
 },
 {
  "id": "P21-W24",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Many historians attribute the Wright brothers' success to their ",
    "underline": false
   },
   {
    "text": "methodical",
    "underline": true,
    "label": "A"
   },
   {
    "text": " approach, their mechanical ",
    "underline": false
   },
   {
    "text": "skill",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", and their ",
    "underline": false
   },
   {
    "text": "persistent",
    "underline": true,
    "label": "C"
   },
   {
    "text": " in the face of ",
    "underline": false
   },
   {
    "text": "repeated",
    "underline": true,
    "label": "D"
   },
   {
    "text": " failures.",
    "underline": false
   }
  ],
  "options": [
   "methodical",
   "skill",
   "persistent",
   "repeated"
  ],
  "answer": 2,
  "correction": "persistent → persistence",
  "explanation": "After the possessive \"their\", and parallel with the nouns \"approach\" and \"skill\", a noun is required, so the adjective \"persistent\" should be the noun \"persistence\".",
  "detail": "Word form (adjective vs. noun)"
 },
 {
  "id": "P21-W25",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Modern turbofan engines are ",
    "underline": false
   },
   {
    "text": "quieter",
    "underline": true,
    "label": "A"
   },
   {
    "text": " and ",
    "underline": false
   },
   {
    "text": "more reliable",
    "underline": true,
    "label": "B"
   },
   {
    "text": " than the turbojets ",
    "underline": false
   },
   {
    "text": "of the",
    "underline": true,
    "label": "C"
   },
   {
    "text": " 1950s, and they need ",
    "underline": false
   },
   {
    "text": "less",
    "underline": true,
    "label": "D"
   },
   {
    "text": " maintenance inspections per flight hour.",
    "underline": false
   }
  ],
  "options": [
   "quieter",
   "more reliable",
   "of the",
   "less"
  ],
  "answer": 3,
  "correction": "less → fewer",
  "explanation": "\"Inspections\" is a countable plural noun, so it takes \"fewer\"; \"less\" is used with uncountable nouns.",
  "detail": "Countable vs. uncountable (less/fewer)"
 },
 {
  "id": "P22-S01",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The daguerreotype, which was introduced in France in 1839, _______ one of the first photographic processes to be made available to the public.",
  "options": [
   "being",
   "was",
   "it was",
   "having been"
  ],
  "answer": 1,
  "explanation": "The subject \"The daguerreotype\" is followed by a nonrestrictive clause, so the sentence still needs a main verb; \"was\" supplies it. \"it was\" adds a second, redundant subject, and \"being\" and \"having been\" are not finite verbs.",
  "detail": "Missing main verb"
 },
 {
  "id": "P22-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ early photographers had to keep their subjects motionless for long periods, many portraits from the 1840s show stiff, serious faces.",
  "options": [
   "Because of",
   "Due to",
   "Because",
   "As a result of"
  ],
  "answer": 2,
  "explanation": "The blank introduces a full clause with a subject and verb (\"early photographers had to keep\"), so a conjunction is needed: \"Because\". \"Because of\", \"Due to\" and \"As a result of\" are prepositions and must be followed by a noun phrase, not a clause.",
  "detail": "Adverb-clause connector vs. preposition"
 },
 {
  "id": "P22-S03",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until gelatin dry plates became widely available in the late nineteenth century _______ able to take photographs without preparing each plate just before exposure.",
  "options": [
   "were photographers",
   "photographers were",
   "photographers being",
   "did photographers"
  ],
  "answer": 0,
  "explanation": "When \"Not until...\" begins a sentence, the main clause must use question-style inversion, so \"were photographers\" is correct. \"photographers were\" keeps normal word order, and \"did photographers\" cannot be followed by the adjective \"able\" without a verb.",
  "detail": "Inversion after a negative expression"
 },
 {
  "id": "P22-S04",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "The Gutenberg Bible, _______ in Mainz around the middle of the fifteenth century, is generally regarded as the first major book printed in Europe with movable metal type.",
  "options": [
   "it was produced",
   "was produced",
   "produced",
   "which producing"
  ],
  "answer": 2,
  "explanation": "The past participle \"produced\" forms a reduced adjective clause (= which was produced) describing the Bible. \"was produced\" would give the sentence two main verbs, and \"it was produced\" adds a redundant subject.",
  "detail": "Reduced adjective clause (participial phrase)"
 },
 {
  "id": "P22-S05",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ Johannes Gutenberg personally invented every component of his printing system remains a subject of debate among historians.",
  "options": [
   "That if",
   "Although",
   "Whether",
   "It is whether"
  ],
  "answer": 2,
  "explanation": "The subject of \"remains\" must be a noun clause, and \"Whether\" correctly introduces one that expresses uncertainty. \"Although\" makes an adverb clause, leaving \"remains\" without a subject; \"That if\" and \"It is whether\" are ungrammatical combinations.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P22-S06",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ more sensitive materials, his earliest surviving camera photograph would not have required an exposure lasting many hours.",
  "options": [
   "Had Niépce possessed",
   "Niépce had possessed",
   "If Niépce possessing",
   "Did Niépce possess"
  ],
  "answer": 0,
  "explanation": "A past unreal condition can drop \"if\" and invert the auxiliary: \"Had Niépce possessed\" = \"If Niépce had possessed\", matching \"would not have required\". \"Niépce had possessed\" creates two independent clauses joined only by a comma, and \"Did Niépce possess\" is a question form, not a condition.",
  "detail": "Conditional inversion without \"if\""
 },
 {
  "id": "P22-S07",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The longer a photographic print is exposed to direct sunlight, _______ its colors are to fade.",
  "options": [
   "the more likely",
   "more likely",
   "the most likely",
   "so much more likely"
  ],
  "answer": 0,
  "explanation": "The structure \"The + comparative..., the + comparative...\" requires \"the more likely\" to match \"The longer\". \"more likely\" lacks the required \"the\", \"the most likely\" is a superlative, and \"so much more likely\" does not fit the pattern.",
  "detail": "Double comparative (the more... the more)"
 },
 {
  "id": "P22-S08",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the late 1830s, a wide variety of chemical methods _______ for fixing photographic images so that they no longer darken when exposed to light.",
  "options": [
   "devised",
   "have devised",
   "were devising",
   "have been devised"
  ],
  "answer": 3,
  "explanation": "\"Since\" calls for the present perfect, and methods are devised by people, so the passive \"have been devised\" is required. \"have devised\" is active and needs an object, while \"devised\" alone leaves the sentence without a main verb.",
  "detail": "Passive voice with correct tense"
 },
 {
  "id": "P22-S09",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "In nineteenth-century print shops, some lithographic stones were _______ that several workers were needed to lift them onto the press.",
  "options": [
   "such heavy",
   "very heavy",
   "too heavy",
   "so heavy"
  ],
  "answer": 3,
  "explanation": "A result clause beginning with \"that\" pairs with \"so + adjective\", giving \"so heavy that\". \"such\" must be followed by a noun phrase, and \"very\" and \"too\" cannot introduce a \"that\" result clause.",
  "detail": "So... that"
 },
 {
  "id": "P22-S10",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "Conservators recommend that a rare book with a fragile binding _______ on a padded cradle rather than opened flat on a table.",
  "options": [
   "is supported",
   "supports",
   "be supported",
   "will be supported"
  ],
  "answer": 2,
  "explanation": "After verbs of recommendation such as \"recommend that\", formal American English uses the base-form subjunctive, here the passive \"be supported\". \"is supported\" and \"will be supported\" are indicative forms, and active \"supports\" gives the wrong meaning.",
  "detail": "Subjunctive after \"recommend that\""
 },
 {
  "id": "P22-S11",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "_______ the Kodak camera, introduced by George Eastman in 1888, that made photography practical for people with no technical training.",
  "options": [
   "Largely being",
   "Largely was",
   "Because largely",
   "It was largely"
  ],
  "answer": 3,
  "explanation": "The pattern \"It was + focus + that...\" forms a cleft sentence, so \"It was largely\" is needed to give the sentence a subject and verb. \"Largely was\" lacks a subject, and \"Because largely\" leaves no main clause.",
  "detail": "Cleft sentence (it was... that)"
 },
 {
  "id": "P22-S12",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "Aldus Manutius, _______ in Venice, popularized small, portable editions of classical texts that readers could carry with ease.",
  "options": [
   "a Renaissance printer working",
   "who a Renaissance printer working",
   "was a Renaissance printer working",
   "he was a Renaissance printer"
  ],
  "answer": 0,
  "explanation": "The noun phrase \"a Renaissance printer working in Venice\" is an appositive that renames Aldus Manutius. \"was a Renaissance printer working\" and \"he was a Renaissance printer\" add a second verb (and subject) between the subject and its verb \"popularized\".",
  "detail": "Appositive"
 },
 {
  "id": "P22-S13",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "At the end of many fifteenth-century printed books _______, a brief note recording the name of the printer and the date the work was completed.",
  "options": [
   "appearing a colophon",
   "appears a colophon",
   "a colophon appearing",
   "does a colophon appear"
  ],
  "answer": 1,
  "explanation": "After an introductory place expression, the verb can come before the subject: \"appears a colophon\". \"appearing a colophon\" and \"a colophon appearing\" have no finite verb, and \"does... appear\" is used only after negative expressions.",
  "detail": "Inversion after a place expression"
 },
 {
  "id": "P22-S14",
  "part": "Part A: Structure",
  "topic": "Reduced Adverb Clauses",
  "question": "_______, a photographic negative can be used to produce a large number of positive prints.",
  "options": [
   "Once it developing",
   "Once developed",
   "Once developing it",
   "Once was developed"
  ],
  "answer": 1,
  "explanation": "\"Once developed\" is a reduced form of \"Once it has been developed\"; the negative is the thing developed, so the past participle is correct. \"Once developing it\" wrongly makes the negative the doer, and \"Once was developed\" lacks a subject.",
  "detail": "Reduced adverb clause (once + past participle)"
 },
 {
  "id": "P22-S15",
  "part": "Part A: Structure",
  "topic": "Participial Phrases",
  "question": "Working with a large-format camera on a heavy tripod, _______.",
  "options": [
   "the landscapes of Yosemite were photographed by Ansel Adams in remarkable detail",
   "Ansel Adams's photographs of Yosemite captured remarkable detail",
   "remarkable detail was captured in Ansel Adams's Yosemite photographs",
   "Ansel Adams captured the landscapes of Yosemite in remarkable detail"
  ],
  "answer": 3,
  "explanation": "The person \"working with a large-format camera\" must be the subject of the main clause, so \"Ansel Adams captured...\" is correct. In the other choices the subject is the landscapes, the photographs, or the detail, which creates a dangling modifier.",
  "detail": "Introductory participial phrase with correct agent"
 },
 {
  "id": "P22-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "collection",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of rare photographs ",
    "underline": false
   },
   {
    "text": "donated",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to the university library ",
    "underline": false
   },
   {
    "text": "include",
    "underline": true,
    "label": "C"
   },
   {
    "text": " several early ",
    "underline": false
   },
   {
    "text": "daguerreotypes",
    "underline": true,
    "label": "D"
   },
   {
    "text": " by unknown artists.",
    "underline": false
   }
  ],
  "options": [
   "collection",
   "donated",
   "include",
   "daguerreotypes"
  ],
  "answer": 2,
  "correction": "include → includes",
  "explanation": "The subject is the singular noun \"collection\", not \"photographs\" in the intervening phrase, so the verb must be \"includes\".",
  "detail": "Subject-verb agreement"
 },
 {
  "id": "P22-W02",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Because digital cameras ",
    "underline": false
   },
   {
    "text": "allow",
    "underline": true,
    "label": "A"
   },
   {
    "text": " photographers ",
    "underline": false
   },
   {
    "text": "to check",
    "underline": true,
    "label": "B"
   },
   {
    "text": " each image instantly, studios now waste ",
    "underline": false
   },
   {
    "text": "far",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "less",
    "underline": true,
    "label": "D"
   },
   {
    "text": " sheets of photographic paper than they did in the past.",
    "underline": false
   }
  ],
  "options": [
   "allow",
   "to check",
   "far",
   "less"
  ],
  "answer": 3,
  "correction": "less → fewer",
  "explanation": "\"Sheets\" is a plural countable noun, so it takes \"fewer\", not \"less\", which is used with uncountable nouns.",
  "detail": "Countable vs. uncountable (less/fewer)"
 },
 {
  "id": "P22-W03",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "invent",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of photography in the 1830s ",
    "underline": false
   },
   {
    "text": "changed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the way people ",
    "underline": false
   },
   {
    "text": "recorded",
    "underline": true,
    "label": "C"
   },
   {
    "text": " historical ",
    "underline": false
   },
   {
    "text": "events",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "invent",
   "changed",
   "recorded",
   "events"
  ],
  "answer": 0,
  "correction": "invent → invention",
  "explanation": "After \"The\" and before \"of\", a noun is needed; \"invent\" is a verb, so it should be \"invention\".",
  "detail": "Word form (noun vs. verb)"
 },
 {
  "id": "P22-W04",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Many early photographers ",
    "underline": false
   },
   {
    "text": "prepared",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "his",
    "underline": true,
    "label": "B"
   },
   {
    "text": " own light-sensitive plates ",
    "underline": false
   },
   {
    "text": "shortly",
    "underline": true,
    "label": "C"
   },
   {
    "text": " before ",
    "underline": false
   },
   {
    "text": "each",
    "underline": true,
    "label": "D"
   },
   {
    "text": " exposure.",
    "underline": false
   }
  ],
  "options": [
   "prepared",
   "his",
   "shortly",
   "each"
  ],
  "answer": 1,
  "correction": "his → their",
  "explanation": "The antecedent \"photographers\" is plural, so the possessive pronoun must be \"their\", not the singular \"his\".",
  "detail": "Pronoun-antecedent agreement"
 },
 {
  "id": "P22-W05",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Archivists ",
    "underline": false
   },
   {
    "text": "avoid to expose",
    "underline": true,
    "label": "A"
   },
   {
    "text": " old photographs to bright light because ",
    "underline": false
   },
   {
    "text": "prolonged",
    "underline": true,
    "label": "B"
   },
   {
    "text": " exposure can ",
    "underline": false
   },
   {
    "text": "cause",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the images ",
    "underline": false
   },
   {
    "text": "to fade",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "avoid to expose",
   "prolonged",
   "cause",
   "to fade"
  ],
  "answer": 0,
  "correction": "avoid to expose → avoid exposing",
  "explanation": "The verb \"avoid\" is followed by a gerund, not an infinitive, so it should be \"avoid exposing\".",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P22-W06",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "The Gutenberg Bible, ",
    "underline": false
   },
   {
    "text": "of which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " fewer than fifty copies ",
    "underline": false
   },
   {
    "text": "survive",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", ",
    "underline": false
   },
   {
    "text": "is",
    "underline": true,
    "label": "C"
   },
   {
    "text": " among the ",
    "underline": false
   },
   {
    "text": "most rarest",
    "underline": true,
    "label": "D"
   },
   {
    "text": " printed books in the world.",
    "underline": false
   }
  ],
  "options": [
   "of which",
   "survive",
   "is",
   "most rarest"
  ],
  "answer": 3,
  "correction": "most rarest → rarest",
  "explanation": "\"Rarest\" is already a superlative, so adding \"most\" is a double superlative; it should be \"the rarest\".",
  "detail": "Superlative form"
 },
 {
  "id": "P22-W07",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "The",
    "underline": true,
    "label": "A"
   },
   {
    "text": " camera obscura, ",
    "underline": false
   },
   {
    "text": "a",
    "underline": true,
    "label": "B"
   },
   {
    "text": " optical device known since ancient times, ",
    "underline": false
   },
   {
    "text": "projects",
    "underline": true,
    "label": "C"
   },
   {
    "text": " an inverted image ",
    "underline": false
   },
   {
    "text": "onto",
    "underline": true,
    "label": "D"
   },
   {
    "text": " a surface.",
    "underline": false
   }
  ],
  "options": [
   "The",
   "a",
   "projects",
   "onto"
  ],
  "answer": 1,
  "correction": "a → an",
  "explanation": "\"Optical\" begins with a vowel sound, so the indefinite article must be \"an\", not \"a\".",
  "detail": "Article (a/an)"
 },
 {
  "id": "P22-W08",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Many early photographers ",
    "underline": false
   },
   {
    "text": "had been",
    "underline": true,
    "label": "A"
   },
   {
    "text": " trained as painters and were ",
    "underline": false
   },
   {
    "text": "deeply",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "interested on",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "possibilities",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of the new medium.",
    "underline": false
   }
  ],
  "options": [
   "had been",
   "deeply",
   "interested on",
   "possibilities"
  ],
  "answer": 2,
  "correction": "interested on → interested in",
  "explanation": "The adjective \"interested\" takes the preposition \"in\", so the phrase should be \"interested in\".",
  "detail": "Preposition in a fixed expression"
 },
 {
  "id": "P22-W09",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Because the Linotype machine ",
    "underline": false
   },
   {
    "text": "produced",
    "underline": true,
    "label": "A"
   },
   {
    "text": " each line of type ",
    "underline": false
   },
   {
    "text": "as",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a single metal slug, newspaper publishers ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "C"
   },
   {
    "text": " installed it could ",
    "underline": false
   },
   {
    "text": "rise",
    "underline": true,
    "label": "D"
   },
   {
    "text": " their daily output dramatically.",
    "underline": false
   }
  ],
  "options": [
   "produced",
   "as",
   "who",
   "rise"
  ],
  "answer": 3,
  "correction": "rise → raise",
  "explanation": "\"Rise\" is intransitive and cannot take an object; with the object \"their daily output\", the transitive verb \"raise\" is required.",
  "detail": "Word choice (rise/raise)"
 },
 {
  "id": "P22-W10",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Hardly no",
    "underline": true,
    "label": "A"
   },
   {
    "text": " photographs from the 1840s ",
    "underline": false
   },
   {
    "text": "show",
    "underline": true,
    "label": "B"
   },
   {
    "text": " people smiling, partly because long exposure times ",
    "underline": false
   },
   {
    "text": "made",
    "underline": true,
    "label": "C"
   },
   {
    "text": " it difficult to ",
    "underline": false
   },
   {
    "text": "hold",
    "underline": true,
    "label": "D"
   },
   {
    "text": " an expression.",
    "underline": false
   }
  ],
  "options": [
   "Hardly no",
   "show",
   "made",
   "hold"
  ],
  "answer": 0,
  "correction": "Hardly no → Hardly any",
  "explanation": "\"Hardly\" is already negative, so combining it with \"no\" creates a double negative; it should be \"Hardly any\".",
  "detail": "Double negative"
 },
 {
  "id": "P22-W11",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Offset lithography, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " became the leading commercial printing method ",
    "underline": false
   },
   {
    "text": "during",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the twentieth century, transfers ink ",
    "underline": false
   },
   {
    "text": "from",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a rubber blanket to paper ",
    "underline": false
   },
   {
    "text": "efficient",
    "underline": true,
    "label": "D"
   },
   {
    "text": " and at high speed.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "during",
   "from",
   "efficient"
  ],
  "answer": 3,
  "correction": "efficient → efficiently",
  "explanation": "The word modifies the verb \"transfers\", so the adverb \"efficiently\" is needed, parallel to the adverbial phrase \"at high speed\".",
  "detail": "Word form (adjective vs. adverb)"
 },
 {
  "id": "P22-W12",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Visitors ",
    "underline": false
   },
   {
    "text": "to",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the exhibition were ",
    "underline": false
   },
   {
    "text": "clearly",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "fascinating",
    "underline": true,
    "label": "C"
   },
   {
    "text": " by the ",
    "underline": false
   },
   {
    "text": "enlarged",
    "underline": true,
    "label": "D"
   },
   {
    "text": " prints of nineteenth-century city streets.",
    "underline": false
   }
  ],
  "options": [
   "to",
   "clearly",
   "fascinating",
   "enlarged"
  ],
  "answer": 2,
  "correction": "fascinating → fascinated",
  "explanation": "The visitors experienced the feeling, and \"by\" signals a passive meaning, so the past participle \"fascinated\" is required, not \"fascinating\".",
  "detail": "Present vs. past participle adjective"
 },
 {
  "id": "P22-W13",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "By the 1890s, many amateur photographers ",
    "underline": false
   },
   {
    "text": "had",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "began",
    "underline": true,
    "label": "B"
   },
   {
    "text": " using roll film, which ",
    "underline": false
   },
   {
    "text": "was",
    "underline": true,
    "label": "C"
   },
   {
    "text": " far ",
    "underline": false
   },
   {
    "text": "lighter",
    "underline": true,
    "label": "D"
   },
   {
    "text": " than glass plates.",
    "underline": false
   }
  ],
  "options": [
   "had",
   "began",
   "was",
   "lighter"
  ],
  "answer": 1,
  "correction": "began → begun",
  "explanation": "The past perfect is formed with \"had\" plus the past participle; the past participle of \"begin\" is \"begun\", not the simple past \"began\".",
  "detail": "Wrong past participle"
 },
 {
  "id": "P22-W14",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Rare book dealers ",
    "underline": false
   },
   {
    "text": "generally",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "consider",
    "underline": true,
    "label": "B"
   },
   {
    "text": " several ",
    "underline": false
   },
   {
    "text": "criterion",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", such as condition, edition, and provenance, when ",
    "underline": false
   },
   {
    "text": "determining",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the value of a volume.",
    "underline": false
   }
  ],
  "options": [
   "generally",
   "consider",
   "criterion",
   "determining"
  ],
  "answer": 2,
  "correction": "criterion → criteria",
  "explanation": "\"Several\" requires a plural noun, and the plural of \"criterion\" is \"criteria\".",
  "detail": "Irregular plural noun"
 },
 {
  "id": "P22-W15",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "One of the ",
    "underline": false
   },
   {
    "text": "earliest technique",
    "underline": true,
    "label": "A"
   },
   {
    "text": " for reproducing illustrations in books ",
    "underline": false
   },
   {
    "text": "was",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the woodcut, in which the ",
    "underline": false
   },
   {
    "text": "raised",
    "underline": true,
    "label": "C"
   },
   {
    "text": " areas of a carved block ",
    "underline": false
   },
   {
    "text": "received",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the ink.",
    "underline": false
   }
  ],
  "options": [
   "earliest technique",
   "was",
   "raised",
   "received"
  ],
  "answer": 0,
  "correction": "earliest technique → earliest techniques",
  "explanation": "The expression \"one of the\" must be followed by a plural noun, so it should be \"earliest techniques\".",
  "detail": "Singular/plural after \"one of the\""
 },
 {
  "id": "P22-W16",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "Joseph Nicéphore Niépce, a French inventor ",
    "underline": false
   },
   {
    "text": "whose",
    "underline": true,
    "label": "A"
   },
   {
    "text": " experiments ",
    "underline": false
   },
   {
    "text": "with",
    "underline": true,
    "label": "B"
   },
   {
    "text": " light-sensitive materials lasted many years, is the person ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "created",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the oldest surviving camera photograph.",
    "underline": false
   }
  ],
  "options": [
   "whose",
   "with",
   "which",
   "created"
  ],
  "answer": 2,
  "correction": "which → who",
  "explanation": "The relative pronoun refers to \"the person\", a human being, so it must be \"who\", not \"which\".",
  "detail": "Relative pronoun (who/which)"
 },
 {
  "id": "P22-W17",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "A traditional bookbinder ",
    "underline": false
   },
   {
    "text": "folds",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the printed sheets, ",
    "underline": false
   },
   {
    "text": "sewing",
    "underline": true,
    "label": "B"
   },
   {
    "text": " them into sections, and ",
    "underline": false
   },
   {
    "text": "attaches",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the finished text block ",
    "underline": false
   },
   {
    "text": "to",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the cover.",
    "underline": false
   }
  ],
  "options": [
   "folds",
   "sewing",
   "attaches",
   "to"
  ],
  "answer": 1,
  "correction": "sewing → sews",
  "explanation": "The three verbs in the series must be parallel present-tense forms: \"folds\", \"sews\", and \"attaches\"; \"sewing\" breaks the parallelism.",
  "detail": "Parallel structure"
 },
 {
  "id": "P22-W18",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "After a brief ",
    "underline": false
   },
   {
    "text": "experiment",
    "underline": true,
    "label": "A"
   },
   {
    "text": " with cheaper paper, the publisher ",
    "underline": false
   },
   {
    "text": "reverted back",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to the ",
    "underline": false
   },
   {
    "text": "heavier",
    "underline": true,
    "label": "C"
   },
   {
    "text": " stock ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "D"
   },
   {
    "text": " it had used before.",
    "underline": false
   }
  ],
  "options": [
   "experiment",
   "reverted back",
   "heavier",
   "that"
  ],
  "answer": 1,
  "correction": "reverted back → reverted",
  "explanation": "\"Revert\" already means \"go back\", so \"back\" is redundant; it should be simply \"reverted\".",
  "detail": "Redundancy"
 },
 {
  "id": "P22-W19",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "Small 35-millimeter cameras ",
    "underline": false
   },
   {
    "text": "such as",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the Leica ",
    "underline": false
   },
   {
    "text": "have been",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "popular",
    "underline": true,
    "label": "C"
   },
   {
    "text": " with photojournalists ever since they ",
    "underline": false
   },
   {
    "text": "become",
    "underline": true,
    "label": "D"
   },
   {
    "text": " widely available in the 1920s and 1930s.",
    "underline": false
   }
  ],
  "options": [
   "such as",
   "have been",
   "popular",
   "become"
  ],
  "answer": 3,
  "correction": "become → became",
  "explanation": "The clause refers to a completed past time (\"in the 1920s and 1930s\"), so it requires the simple past \"became\", not the present \"become\".",
  "detail": "Verb tense with a time marker"
 },
 {
  "id": "P22-W20",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "Ansel Adams was admired for the ",
    "underline": false
   },
   {
    "text": "technical",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "precise",
    "underline": true,
    "label": "B"
   },
   {
    "text": " of his prints as much as ",
    "underline": false
   },
   {
    "text": "for",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the ",
    "underline": false
   },
   {
    "text": "grandeur",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of his subjects.",
    "underline": false
   }
  ],
  "options": [
   "technical",
   "precise",
   "for",
   "grandeur"
  ],
  "answer": 1,
  "correction": "precise → precision",
  "explanation": "After \"the technical\" and before \"of\", a noun is required, so the adjective \"precise\" should be the noun \"precision\".",
  "detail": "Word form (noun vs. adjective)"
 },
 {
  "id": "P22-W21",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "invention",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of high-speed rotary presses in the nineteenth century ",
    "underline": false
   },
   {
    "text": "were",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a major reason ",
    "underline": false
   },
   {
    "text": "why",
    "underline": true,
    "label": "C"
   },
   {
    "text": " inexpensive books ",
    "underline": false
   },
   {
    "text": "became",
    "underline": true,
    "label": "D"
   },
   {
    "text": " widely available.",
    "underline": false
   }
  ],
  "options": [
   "invention",
   "were",
   "why",
   "became"
  ],
  "answer": 1,
  "correction": "were → was",
  "explanation": "The subject is the singular noun \"invention\", not \"presses\" in the prepositional phrase, so the verb must be \"was\".",
  "detail": "Subject-verb agreement"
 },
 {
  "id": "P22-W22",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Photographs printed ",
    "underline": false
   },
   {
    "text": "on",
    "underline": true,
    "label": "A"
   },
   {
    "text": " acid-free paper ",
    "underline": false
   },
   {
    "text": "may last",
    "underline": true,
    "label": "B"
   },
   {
    "text": " for ",
    "underline": false
   },
   {
    "text": "many",
    "underline": true,
    "label": "C"
   },
   {
    "text": " generations, but collectors should still ",
    "underline": false
   },
   {
    "text": "protects",
    "underline": true,
    "label": "D"
   },
   {
    "text": " them from heat and humidity.",
    "underline": false
   }
  ],
  "options": [
   "on",
   "may last",
   "many",
   "protects"
  ],
  "answer": 3,
  "correction": "protects → protect",
  "explanation": "A modal such as \"should\" must be followed by the base form of the verb, so \"protects\" should be \"protect\".",
  "detail": "Verb form after a modal"
 },
 {
  "id": "P22-W23",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Another",
    "underline": true,
    "label": "A"
   },
   {
    "text": " printers in fifteenth-century Europe quickly ",
    "underline": false
   },
   {
    "text": "adopted",
    "underline": true,
    "label": "B"
   },
   {
    "text": " Gutenberg's methods, and by 1500 presses ",
    "underline": false
   },
   {
    "text": "were operating",
    "underline": true,
    "label": "C"
   },
   {
    "text": " in ",
    "underline": false
   },
   {
    "text": "more than",
    "underline": true,
    "label": "D"
   },
   {
    "text": " two hundred towns.",
    "underline": false
   }
  ],
  "options": [
   "Another",
   "adopted",
   "were operating",
   "more than"
  ],
  "answer": 0,
  "correction": "Another → Other",
  "explanation": "\"Another\" is used only with a singular noun; with the plural \"printers\", the correct word is \"Other\".",
  "detail": "Word choice (another/other)"
 },
 {
  "id": "P22-W24",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Because glass plate negatives ",
    "underline": false
   },
   {
    "text": "were",
    "underline": true,
    "label": "A"
   },
   {
    "text": " extremely fragile, nineteenth-century photographers had to ",
    "underline": false
   },
   {
    "text": "handle",
    "underline": true,
    "label": "B"
   },
   {
    "text": " them ",
    "underline": false
   },
   {
    "text": "careful",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "to avoid",
    "underline": true,
    "label": "D"
   },
   {
    "text": " cracking or scratching the emulsion.",
    "underline": false
   }
  ],
  "options": [
   "were",
   "handle",
   "careful",
   "to avoid"
  ],
  "answer": 2,
  "correction": "careful → carefully",
  "explanation": "The word modifies the verb \"handle\", so the adverb \"carefully\" is required, not the adjective \"careful\".",
  "detail": "Word form (adjective vs. adverb)"
 },
 {
  "id": "P22-W25",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "William Henry Fox Talbot, ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "A"
   },
   {
    "text": " calotype process allowed multiple prints to be ",
    "underline": false
   },
   {
    "text": "made",
    "underline": true,
    "label": "B"
   },
   {
    "text": " from a ",
    "underline": false
   },
   {
    "text": "single",
    "underline": true,
    "label": "C"
   },
   {
    "text": " negative, ",
    "underline": false
   },
   {
    "text": "patented",
    "underline": true,
    "label": "D"
   },
   {
    "text": " his method in 1841.",
    "underline": false
   }
  ],
  "options": [
   "who",
   "made",
   "single",
   "patented"
  ],
  "answer": 0,
  "correction": "who → whose",
  "explanation": "The relative pronoun must show possession (Talbot's calotype process), so it should be \"whose\", not \"who\".",
  "detail": "Pronoun form (who/whose)"
 },
 {
  "id": "P23-S01",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ the Colorado River once flowed freely to the Gulf of California, extensive diversions for farms and cities now prevent it from reaching the sea in most years.",
  "options": [
   "Despite",
   "Owing to",
   "Although",
   "In contrast to"
  ],
  "answer": 2,
  "explanation": "The blank must introduce a full clause (subject \"the Colorado River\" + verb \"flowed\"), so the conjunction \"Although\" is needed to show contrast. \"Despite\", \"Owing to\" and \"In contrast to\" are prepositions and can only be followed by a noun phrase, not a clause.",
  "detail": "Adverb clause connector vs. preposition"
 },
 {
  "id": "P23-S02",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The Aswan High Dam, completed in 1970 on the Nile River in southern Egypt, _______ the annual floods that had once spread fertile silt across the river's floodplain.",
  "options": [
   "largely ending",
   "which has largely ended",
   "it has largely ended",
   "has largely ended"
  ],
  "answer": 3,
  "explanation": "The subject \"The Aswan High Dam\" has no main verb, because \"completed in 1970...\" is only a modifying phrase; \"has largely ended\" supplies it. \"which has largely ended\" turns the rest into a relative clause and leaves the sentence without a main verb, and \"it has largely ended\" adds a redundant subject.",
  "detail": "Missing main verb"
 },
 {
  "id": "P23-S03",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the Clean Water Act was passed in 1972 _______ required to obtain federal permits before discharging pollutants into the nation's rivers and lakes.",
  "options": [
   "were most factories",
   "most factories were",
   "most factories being",
   "that most factories were"
  ],
  "answer": 0,
  "explanation": "When a sentence begins with the limiting expression \"Not until...\", the main clause must use question-style inversion, so \"were most factories\" is correct. \"most factories were\" keeps normal word order, and \"that most factories were\" would only work in the cleft pattern \"It was not until... that\".",
  "detail": "Inversion after Not until"
 },
 {
  "id": "P23-S04",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "The Danube River, _______ some 2,850 kilometers from Germany's Black Forest to the Black Sea, passes through ten countries, more than any other river in the world.",
  "options": [
   "it flows",
   "flowed",
   "which flowing",
   "flowing"
  ],
  "answer": 3,
  "explanation": "The phrase between the commas is a reduced adjective clause (\"which flows\" reduced to \"flowing\"), so the active present participle \"flowing\" is correct. \"it flows\" adds a second subject and verb, creating a run-on; \"flowed\" cannot act as a passive past-participle modifier because \"flow\" is intransitive; and \"which flowing\" mixes a relative pronoun with a participle, leaving the clause without a finite verb.",
  "detail": "Reduced adjective clause (participial phrase)"
 },
 {
  "id": "P23-S05",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ the levees along the lower Mississippi been built to withstand a larger flood, the damage caused by the high water of 1927 might have been far less severe.",
  "options": [
   "Had",
   "If",
   "Were",
   "Should"
  ],
  "answer": 0,
  "explanation": "This is a past unreal conditional with \"if\" omitted, so the auxiliary \"Had\" moves before the subject: \"Had the levees... been built\". \"If the levees been built\" lacks the auxiliary \"had\", and \"Were\" and \"Should\" cannot combine with the past participle \"been\" in this pattern.",
  "detail": "Conditional inversion without if"
 },
 {
  "id": "P23-S06",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ the dams on the lower Snake River should be removed to help endangered salmon has been debated by scientists, tribes, farmers, and power companies for decades.",
  "options": [
   "Because",
   "Although",
   "Whether or",
   "Whether"
  ],
  "answer": 3,
  "explanation": "The whole clause up to \"salmon\" is the subject of \"has been debated\", so it must be a noun clause introduced by \"Whether\". \"Because\" and \"Although\" introduce adverb clauses, which cannot act as subjects, and \"Whether or\" is incomplete without a following alternative such as \"or not\".",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P23-S07",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "_______ sediment a reservoir traps behind its dam, the less storage capacity remains for holding water during the dry season.",
  "options": [
   "The more",
   "More",
   "The most",
   "As more"
  ],
  "answer": 0,
  "explanation": "The second half begins \"the less...\", so the parallel double comparative \"The more... the less\" is required. \"More\" without \"the\" breaks the fixed pattern, and \"The most\" is a superlative, not a comparative.",
  "detail": "Double comparative (the more... the less)"
 },
 {
  "id": "P23-S08",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Over the past few decades, more than a thousand aging dams _______ from rivers across the United States to restore fish habitat and eliminate safety hazards.",
  "options": [
   "have removed",
   "have been removed",
   "were removing",
   "has been removed"
  ],
  "answer": 1,
  "explanation": "The dams receive the action, so the passive is needed, and the time phrase \"Over the past few decades\" calls for the present perfect: \"have been removed\". \"have removed\" is active and wrongly suggests the dams removed something, and \"has been removed\" does not agree with the plural subject \"dams\".",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P23-S09",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "_______, Hoover Dam was built during the Great Depression and impounds Lake Mead, the largest reservoir in the United States when filled to capacity.",
  "options": [
   "A massive arch-gravity dam on the Colorado",
   "It is a massive arch-gravity dam on the Colorado",
   "Which is a massive arch-gravity dam on the Colorado",
   "That a massive arch-gravity dam on the Colorado"
  ],
  "answer": 0,
  "explanation": "An introductory noun phrase set off by a comma can rename the subject \"Hoover Dam\" as an appositive. \"It is a massive...\" creates a second independent clause joined only by a comma (a comma splice), and \"Which is...\" cannot begin a sentence as a relative clause before its noun.",
  "detail": "Appositive"
 },
 {
  "id": "P23-S10",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The flow of the Amazon River is _______ that its fresh water can be detected in the Atlantic Ocean far beyond the river's mouth.",
  "options": [
   "such enormous",
   "so enormous",
   "so enormous volume",
   "such an enormously"
  ],
  "answer": 1,
  "explanation": "An adjective alone (\"enormous\") followed by a that-clause of result takes \"so\": \"so enormous that\". \"such\" must be followed by a noun phrase, so \"such enormous\" is incomplete, and \"so enormous volume\" wrongly puts \"so\" before an adjective + noun.",
  "detail": "so... that"
 },
 {
  "id": "P23-S11",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "During the drought, it was essential that every household _______ lawn watering to two days a week until the reservoir levels had recovered.",
  "options": [
   "limits",
   "limiting",
   "limit",
   "to limit"
  ],
  "answer": 2,
  "explanation": "After \"it was essential that\", standard American English requires the base-form subjunctive verb, so \"limit\" is correct even with the singular subject \"every household\". \"limits\" is the ordinary indicative form, and \"limiting\" and \"to limit\" are not finite verbs.",
  "detail": "Subjunctive after it is essential that"
 },
 {
  "id": "P23-S12",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Just downstream from Manaus, Brazil, _______, a stretch where the dark Rio Negro and the muddy Solimões flow side by side for several kilometers before fully mixing.",
  "options": [
   "lying the famous Meeting of Waters",
   "does lie the famous Meeting of Waters",
   "lies the famous Meeting of Waters",
   "the famous Meeting of Waters lying"
  ],
  "answer": 2,
  "explanation": "After an introductory place expression, the verb may come before the subject: \"lies the famous Meeting of Waters\". \"does lie\" wrongly uses do-support, which is not used in place inversion, and the -ing forms \"lying\" leave the sentence with no main verb.",
  "detail": "Inversion after a place expression"
 },
 {
  "id": "P23-S13",
  "part": "Part A: Structure",
  "topic": "Parallel Structure",
  "question": "Wetlands bordering large lakes filter pollutants from farm runoff, provide habitat for migrating birds, and _______ during periods of heavy rain.",
  "options": [
   "the absorption of floodwaters",
   "absorbing floodwaters",
   "floodwaters are absorbed",
   "absorb floodwaters"
  ],
  "answer": 3,
  "explanation": "The series of verbs after \"Wetlands\" is \"filter... provide... and ___\", so the third item must also be a present-tense verb: \"absorb floodwaters\". \"absorbing floodwaters\" is a gerund and \"the absorption of floodwaters\" is a noun phrase, so both break the parallel pattern.",
  "detail": "Parallel structure in a series"
 },
 {
  "id": "P23-S14",
  "part": "Part A: Structure",
  "topic": "Reduced Adverb Clauses",
  "question": "Once _______ to meet federal drinking-water standards, water drawn from rivers must still be monitored as it travels through aging pipes to homes and businesses.",
  "options": [
   "treats",
   "treated",
   "it treated",
   "treating"
  ],
  "answer": 1,
  "explanation": "This is a reduced adverb clause from \"Once it is treated\"; because the water receives the action, the past participle \"treated\" is correct. \"treating\" is active and would mean the water treats something, \"it treated\" is an active clause with the wrong meaning and tense, and \"treats\" is a finite active verb with no subject and cannot follow \"Once\" in a reduced clause.",
  "detail": "Reduced adverb clause"
 },
 {
  "id": "P23-S15",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "_______ the disastrous North Sea flood of 1953 that prompted the Dutch government to begin the Delta Works, a vast system of dams, sluices, and storm surge barriers.",
  "options": [
   "Because of",
   "It was",
   "It being",
   "What was"
  ],
  "answer": 1,
  "explanation": "The structure \"___ X that prompted...\" is a cleft sentence that emphasizes the flood, so \"It was\" is needed. \"Because of\" leaves the sentence without a main clause, and \"It being\" is a participial phrase with no finite verb.",
  "detail": "Cleft sentence (It was... that)"
 },
 {
  "id": "P23-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "network",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of levees and floodwalls surrounding New Orleans ",
    "underline": false
   },
   {
    "text": "were",
    "underline": true,
    "label": "B"
   },
   {
    "text": " significantly strengthened ",
    "underline": false
   },
   {
    "text": "after",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the catastrophic failures ",
    "underline": false
   },
   {
    "text": "that occurred",
    "underline": true,
    "label": "D"
   },
   {
    "text": " during Hurricane Katrina in 2005.",
    "underline": false
   }
  ],
  "options": [
   "network",
   "were",
   "after",
   "that occurred"
  ],
  "answer": 1,
  "correction": "were → was",
  "explanation": "The subject is the singular noun \"network\"; the prepositional phrase \"of levees and floodwalls\" does not change its number. The verb must therefore be \"was\", not \"were\".",
  "detail": "Subject-verb agreement"
 },
 {
  "id": "P23-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Lake Superior, ",
    "underline": false
   },
   {
    "text": "which holds",
    "underline": true,
    "label": "A"
   },
   {
    "text": " more water than ",
    "underline": false
   },
   {
    "text": "all the other",
    "underline": true,
    "label": "B"
   },
   {
    "text": " Great Lakes combined, renews ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "C"
   },
   {
    "text": " water so slowly that pollutants can persist ",
    "underline": false
   },
   {
    "text": "for",
    "underline": true,
    "label": "D"
   },
   {
    "text": " many decades.",
    "underline": false
   }
  ],
  "options": [
   "which holds",
   "all the other",
   "their",
   "for"
  ],
  "answer": 2,
  "correction": "their → its",
  "explanation": "The pronoun refers to the singular noun \"Lake Superior\", so the plural \"their\" must be the singular possessive \"its\".",
  "detail": "Pronoun-antecedent agreement"
 },
 {
  "id": "P23-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Dam operators ",
    "underline": false
   },
   {
    "text": "monitor",
    "underline": true,
    "label": "A"
   },
   {
    "text": " reservoir levels ",
    "underline": false
   },
   {
    "text": "especially",
    "underline": true,
    "label": "B"
   },
   {
    "text": " carefully in late spring, when snowmelt from the surrounding mountains ",
    "underline": false
   },
   {
    "text": "can cause",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the water to rise ",
    "underline": false
   },
   {
    "text": "dramatic",
    "underline": true,
    "label": "D"
   },
   {
    "text": " within a few days.",
    "underline": false
   }
  ],
  "options": [
   "monitor",
   "especially",
   "can cause",
   "dramatic"
  ],
  "answer": 3,
  "correction": "dramatic → dramatically",
  "explanation": "The word modifies the verb \"rise\", so an adverb is required. The adjective \"dramatic\" should be \"dramatically\".",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P23-W04",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Several factor",
    "underline": true,
    "label": "A"
   },
   {
    "text": ", including heavy diversions for agriculture and a ",
    "underline": false
   },
   {
    "text": "prolonged",
    "underline": true,
    "label": "B"
   },
   {
    "text": " drought, ",
    "underline": false
   },
   {
    "text": "have contributed",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to the sharp decline of the Great Salt Lake ",
    "underline": false
   },
   {
    "text": "in recent",
    "underline": true,
    "label": "D"
   },
   {
    "text": " decades.",
    "underline": false
   }
  ],
  "options": [
   "Several factor",
   "prolonged",
   "have contributed",
   "in recent"
  ],
  "answer": 0,
  "correction": "Several factor → Several factors",
  "explanation": "The quantifier \"several\" must be followed by a plural countable noun, so \"Several factor\" should be \"Several factors\", which also agrees with the plural verb \"have contributed\".",
  "detail": "Plural noun after quantifier"
 },
 {
  "id": "P23-W05",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "During the drought, ",
    "underline": false
   },
   {
    "text": "residents",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the city were asked to reduce ",
    "underline": false
   },
   {
    "text": "the amount",
    "underline": true,
    "label": "B"
   },
   {
    "text": " of water they used, and ",
    "underline": false
   },
   {
    "text": "a large amount",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of swimming pools were left ",
    "underline": false
   },
   {
    "text": "empty",
    "underline": true,
    "label": "D"
   },
   {
    "text": " for the summer.",
    "underline": false
   }
  ],
  "options": [
   "residents",
   "the amount",
   "a large amount",
   "empty"
  ],
  "answer": 2,
  "correction": "a large amount → a large number",
  "explanation": "\"Amount\" is used with uncountable nouns such as \"water\", but \"swimming pools\" is a plural countable noun, which requires \"a large number of\".",
  "detail": "Countable vs. uncountable (amount/number)"
 },
 {
  "id": "P23-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Without ",
    "underline": false
   },
   {
    "text": "regular dredging",
    "underline": true,
    "label": "A"
   },
   {
    "text": ", the sediment that the Mississippi River carries downstream ",
    "underline": false
   },
   {
    "text": "would gradually blocking",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the shipping channels ",
    "underline": false
   },
   {
    "text": "leading",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to ",
    "underline": false
   },
   {
    "text": "the port",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of New Orleans.",
    "underline": false
   }
  ],
  "options": [
   "regular dredging",
   "would gradually blocking",
   "leading",
   "the port"
  ],
  "answer": 1,
  "correction": "would gradually blocking → would gradually block",
  "explanation": "A modal auxiliary such as \"would\" must be followed by the base form of the verb. \"would gradually blocking\" should be \"would gradually block\".",
  "detail": "Verb form after modal"
 },
 {
  "id": "P23-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "By the end of the dry season, the reservoir ",
    "underline": false
   },
   {
    "text": "had",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "fallen so",
    "underline": true,
    "label": "B"
   },
   {
    "text": " low that the ruins of a village ",
    "underline": false
   },
   {
    "text": "submerged decades",
    "underline": true,
    "label": "C"
   },
   {
    "text": " earlier ",
    "underline": false
   },
   {
    "text": "had became",
    "underline": true,
    "label": "D"
   },
   {
    "text": " visible to visitors once again.",
    "underline": false
   }
  ],
  "options": [
   "had",
   "fallen so",
   "submerged decades",
   "had became"
  ],
  "answer": 3,
  "correction": "had became → had become",
  "explanation": "The past perfect requires \"had\" plus the past participle. The past participle of the irregular verb \"become\" is \"become\", not the simple past \"became\", so \"had became\" should be \"had become\".",
  "detail": "Irregular past participle"
 },
 {
  "id": "P23-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Residents ",
    "underline": false
   },
   {
    "text": "living",
    "underline": true,
    "label": "A"
   },
   {
    "text": " downstream were ",
    "underline": false
   },
   {
    "text": "alarming",
    "underline": true,
    "label": "B"
   },
   {
    "text": " when officials announced that the aging earthen dam ",
    "underline": false
   },
   {
    "text": "showed",
    "underline": true,
    "label": "C"
   },
   {
    "text": " signs of seepage ",
    "underline": false
   },
   {
    "text": "after",
    "underline": true,
    "label": "D"
   },
   {
    "text": " several days of heavy rain.",
    "underline": false
   }
  ],
  "options": [
   "living",
   "alarming",
   "showed",
   "after"
  ],
  "answer": 1,
  "correction": "alarming → alarmed",
  "explanation": "The residents experienced the feeling, so the past participle adjective \"alarmed\" is needed. \"Alarming\" describes something that causes alarm, such as the news itself.",
  "detail": "Present vs. past participle adjective"
 },
 {
  "id": "P23-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Farmers in the valley ",
    "underline": false
   },
   {
    "text": "have",
    "underline": true,
    "label": "A"
   },
   {
    "text": " long ",
    "underline": false
   },
   {
    "text": "avoided to plant",
    "underline": true,
    "label": "B"
   },
   {
    "text": " water-intensive crops during years ",
    "underline": false
   },
   {
    "text": "when",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the river's flow is ",
    "underline": false
   },
   {
    "text": "expected",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to be low.",
    "underline": false
   }
  ],
  "options": [
   "have",
   "avoided to plant",
   "when",
   "expected"
  ],
  "answer": 1,
  "correction": "avoided to plant → avoided planting",
  "explanation": "The verb \"avoid\" is followed by a gerund, not an infinitive, so \"avoided to plant\" should be \"avoided planting\".",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P23-W10",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "Constructed wetlands are used to ",
    "underline": false
   },
   {
    "text": "remove",
    "underline": true,
    "label": "A"
   },
   {
    "text": " excess nutrients, ",
    "underline": false
   },
   {
    "text": "trap",
    "underline": true,
    "label": "B"
   },
   {
    "text": " fine sediment, and ",
    "underline": false
   },
   {
    "text": "the breakdown of",
    "underline": true,
    "label": "C"
   },
   {
    "text": " certain pollutants before treated water ",
    "underline": false
   },
   {
    "text": "is returned",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to rivers.",
    "underline": false
   }
  ],
  "options": [
   "remove",
   "trap",
   "the breakdown of",
   "is returned"
  ],
  "answer": 2,
  "correction": "the breakdown of → break down",
  "explanation": "The items after \"used to\" are verbs (\"remove\", \"trap\"), so the third item must also be a verb. The noun phrase \"the breakdown of\" should be \"break down\".",
  "detail": "Parallel structure"
 },
 {
  "id": "P23-W11",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Although the Nile ",
    "underline": false
   },
   {
    "text": "has",
    "underline": true,
    "label": "A"
   },
   {
    "text": " traditionally been considered the longest river in the world, ",
    "underline": false
   },
   {
    "text": "some",
    "underline": true,
    "label": "B"
   },
   {
    "text": " researchers argue that the Amazon is ",
    "underline": false
   },
   {
    "text": "more longer",
    "underline": true,
    "label": "C"
   },
   {
    "text": " when its ",
    "underline": false
   },
   {
    "text": "most distant",
    "underline": true,
    "label": "D"
   },
   {
    "text": " source is included.",
    "underline": false
   }
  ],
  "options": [
   "has",
   "some",
   "more longer",
   "most distant"
  ],
  "answer": 2,
  "correction": "more longer → longer",
  "explanation": "A one-syllable adjective forms its comparative with -er alone; using both \"more\" and \"-er\" is a double comparative. \"more longer\" should be \"longer\".",
  "detail": "Comparative form"
 },
 {
  "id": "P23-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "A Mekong",
    "underline": true,
    "label": "A"
   },
   {
    "text": " River, which flows through ",
    "underline": false
   },
   {
    "text": "six",
    "underline": true,
    "label": "B"
   },
   {
    "text": " countries from China to Vietnam, supports one of ",
    "underline": false
   },
   {
    "text": "the world's",
    "underline": true,
    "label": "C"
   },
   {
    "text": " largest inland fisheries ",
    "underline": false
   },
   {
    "text": "despite",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the recent construction of many upstream dams.",
    "underline": false
   }
  ],
  "options": [
   "A Mekong",
   "six",
   "the world's",
   "despite"
  ],
  "answer": 0,
  "correction": "A Mekong → The Mekong",
  "explanation": "Names of rivers take the definite article \"the\", and a specific, unique river cannot take the indefinite article \"a\". \"A Mekong\" should be \"The Mekong\".",
  "detail": "Article misuse"
 },
 {
  "id": "P23-W13",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "In addition of",
    "underline": true,
    "label": "A"
   },
   {
    "text": " generating hydroelectric power, the Three Gorges Dam ",
    "underline": false
   },
   {
    "text": "was designed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to reduce flooding ",
    "underline": false
   },
   {
    "text": "along",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the middle and lower Yangtze River ",
    "underline": false
   },
   {
    "text": "and to improve",
    "underline": true,
    "label": "D"
   },
   {
    "text": " navigation.",
    "underline": false
   }
  ],
  "options": [
   "In addition of",
   "was designed",
   "along",
   "and to improve"
  ],
  "answer": 0,
  "correction": "In addition of → In addition to",
  "explanation": "The fixed expression is \"in addition to\", followed here by the gerund \"generating\". \"In addition of\" uses the wrong preposition.",
  "detail": "Preposition in fixed expression"
 },
 {
  "id": "P23-W14",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "During wet years, operators ",
    "underline": false
   },
   {
    "text": "often",
    "underline": true,
    "label": "A"
   },
   {
    "text": " lower the reservoir ",
    "underline": false
   },
   {
    "text": "in early",
    "underline": true,
    "label": "B"
   },
   {
    "text": " spring so that runoff from melting snow ",
    "underline": false
   },
   {
    "text": "will not",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "rise",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the water above the crest of the spillway.",
    "underline": false
   }
  ],
  "options": [
   "often",
   "in early",
   "will not",
   "rise"
  ],
  "answer": 3,
  "correction": "rise → raise",
  "explanation": "\"Rise\" is intransitive and cannot take an object, but here the verb has the object \"the water\". The transitive verb \"raise\" is required.",
  "detail": "Word choice (rise/raise)"
 },
 {
  "id": "P23-W15",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "After passing through the turbines, the water ",
    "underline": false
   },
   {
    "text": "is released",
    "underline": true,
    "label": "A"
   },
   {
    "text": " into the river ",
    "underline": false
   },
   {
    "text": "below",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the dam and ",
    "underline": false
   },
   {
    "text": "returns back",
    "underline": true,
    "label": "C"
   },
   {
    "text": " to its ",
    "underline": false
   },
   {
    "text": "natural",
    "underline": true,
    "label": "D"
   },
   {
    "text": " course.",
    "underline": false
   }
  ],
  "options": [
   "is released",
   "below",
   "returns back",
   "natural"
  ],
  "answer": 2,
  "correction": "returns back → returns",
  "explanation": "\"Return\" already means \"go back\", so \"returns back\" is redundant. The word \"back\" should be removed, leaving \"returns\".",
  "detail": "Redundancy"
 },
 {
  "id": "P23-W16",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "The first concrete dam on the river ",
    "underline": false
   },
   {
    "text": "was completed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "nearly a century",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ago, and since then the town downstream ",
    "underline": false
   },
   {
    "text": "did not experience",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a ",
    "underline": false
   },
   {
    "text": "single",
    "underline": true,
    "label": "D"
   },
   {
    "text": " major flood.",
    "underline": false
   }
  ],
  "options": [
   "was completed",
   "nearly a century",
   "did not experience",
   "single"
  ],
  "answer": 2,
  "correction": "did not experience → has not experienced",
  "explanation": "\"Since then\" refers to a period continuing up to the present, which requires the present perfect. \"did not experience\" should be \"has not experienced\".",
  "detail": "Tense with time marker (since)"
 },
 {
  "id": "P23-W17",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "The hydrologists ",
    "underline": false
   },
   {
    "text": "who studied",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the river after the flood ",
    "underline": false
   },
   {
    "text": "identified",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a series of ",
    "underline": false
   },
   {
    "text": "narrow",
    "underline": true,
    "label": "C"
   },
   {
    "text": " bridges, ",
    "underline": false
   },
   {
    "text": "who had",
    "underline": true,
    "label": "D"
   },
   {
    "text": " trapped debris and forced the water over its banks.",
    "underline": false
   }
  ],
  "options": [
   "who studied",
   "identified",
   "narrow",
   "who had"
  ],
  "answer": 3,
  "correction": "who had → which had",
  "explanation": "The relative pronoun refers to \"bridges\", which are things, so \"which\" must be used instead of \"who\", which refers only to people.",
  "detail": "Relative pronoun (who/which)"
 },
 {
  "id": "P23-W18",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "Because the Dead Sea ",
    "underline": false
   },
   {
    "text": "lacks",
    "underline": true,
    "label": "A"
   },
   {
    "text": " a natural outlet, salts ",
    "underline": false
   },
   {
    "text": "carried",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in by the Jordan River ",
    "underline": false
   },
   {
    "text": "have accumulated",
    "underline": true,
    "label": "C"
   },
   {
    "text": " for thousands of years, and ",
    "underline": false
   },
   {
    "text": "hardly no",
    "underline": true,
    "label": "D"
   },
   {
    "text": " fish can survive in its waters.",
    "underline": false
   }
  ],
  "options": [
   "lacks",
   "carried",
   "have accumulated",
   "hardly no"
  ],
  "answer": 3,
  "correction": "hardly no → hardly any",
  "explanation": "\"Hardly\" is already negative, so combining it with \"no\" creates a double negative. \"hardly no\" should be \"hardly any\".",
  "detail": "Double negative"
 },
 {
  "id": "P23-W19",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "construct",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the Itaipu Dam on the Paraná River ",
    "underline": false
   },
   {
    "text": "required",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the cooperation of Brazil and Paraguay, ",
    "underline": false
   },
   {
    "text": "whose",
    "underline": true,
    "label": "C"
   },
   {
    "text": " border the river ",
    "underline": false
   },
   {
    "text": "forms",
    "underline": true,
    "label": "D"
   },
   {
    "text": " at that point.",
    "underline": false
   }
  ],
  "options": [
   "construct",
   "required",
   "whose",
   "forms"
  ],
  "answer": 0,
  "correction": "construct → construction",
  "explanation": "After \"The\" and before \"of\", the sentence needs a noun meaning the act of building. \"construct\" is used here as a verb form and should be the noun \"construction\".",
  "detail": "Word form (noun vs. verb)"
 },
 {
  "id": "P23-W20",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "In ",
    "underline": false
   },
   {
    "text": "severe",
    "underline": true,
    "label": "A"
   },
   {
    "text": " drought years, the Rio Grande, ",
    "underline": false
   },
   {
    "text": "alike",
    "underline": true,
    "label": "B"
   },
   {
    "text": " many other rivers in arid regions, ",
    "underline": false
   },
   {
    "text": "can run",
    "underline": true,
    "label": "C"
   },
   {
    "text": " dry for long stretches ",
    "underline": false
   },
   {
    "text": "before",
    "underline": true,
    "label": "D"
   },
   {
    "text": " it reaches the Gulf of Mexico.",
    "underline": false
   }
  ],
  "options": [
   "severe",
   "alike",
   "can run",
   "before"
  ],
  "answer": 1,
  "correction": "alike → like",
  "explanation": "To compare one thing with a following noun phrase, the preposition \"like\" is used. \"Alike\" is an adjective or adverb that cannot take an object, so \"alike many other rivers\" should be \"like many other rivers\".",
  "detail": "Word choice (like/alike)"
 },
 {
  "id": "P23-W21",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "When regulators ",
    "underline": false
   },
   {
    "text": "evaluate",
    "underline": true,
    "label": "A"
   },
   {
    "text": " whether a river is safe ",
    "underline": false
   },
   {
    "text": "for swimming",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", they apply strict ",
    "underline": false
   },
   {
    "text": "criterias",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "based on",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the concentration of bacteria in the water.",
    "underline": false
   }
  ],
  "options": [
   "evaluate",
   "for swimming",
   "criterias",
   "based on"
  ],
  "answer": 2,
  "correction": "criterias → criteria",
  "explanation": "\"Criteria\" is already the plural of \"criterion\", so adding -s is incorrect. \"criterias\" should be \"criteria\".",
  "detail": "Irregular plural noun (criteria)"
 },
 {
  "id": "P23-W22",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Both dam",
    "underline": true,
    "label": "A"
   },
   {
    "text": " on the Elwha River in Washington ",
    "underline": false
   },
   {
    "text": "were removed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " between 2011 and 2014, ",
    "underline": false
   },
   {
    "text": "allowing",
    "underline": true,
    "label": "C"
   },
   {
    "text": " salmon to reach ",
    "underline": false
   },
   {
    "text": "spawning grounds",
    "underline": true,
    "label": "D"
   },
   {
    "text": " that had been blocked for about a century.",
    "underline": false
   }
  ],
  "options": [
   "Both dam",
   "were removed",
   "allowing",
   "spawning grounds"
  ],
  "answer": 0,
  "correction": "Both dam → Both dams",
  "explanation": "The quantifier \"both\" refers to two things and must be followed by a plural noun, which also agrees with the plural verb \"were removed\". \"Both dam\" should be \"Both dams\".",
  "detail": "Plural noun after quantifier"
 },
 {
  "id": "P23-W23",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Since the ",
    "underline": false
   },
   {
    "text": "upgraded",
    "underline": true,
    "label": "A"
   },
   {
    "text": " treatment plant ",
    "underline": false
   },
   {
    "text": "began",
    "underline": true,
    "label": "B"
   },
   {
    "text": " operating, phosphorus levels in the lake, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "C"
   },
   {
    "text": " once fueled large algae blooms each summer, ",
    "underline": false
   },
   {
    "text": "have decline",
    "underline": true,
    "label": "D"
   },
   {
    "text": " sharply.",
    "underline": false
   }
  ],
  "options": [
   "upgraded",
   "began",
   "which",
   "have decline"
  ],
  "answer": 3,
  "correction": "have decline → have declined",
  "explanation": "The present perfect is formed with \"have\" plus the past participle, not the base form. \"have decline\" should be \"have declined\".",
  "detail": "Verb form after have"
 },
 {
  "id": "P23-W24",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Lake Titicaca, ",
    "underline": false
   },
   {
    "text": "located",
    "underline": true,
    "label": "A"
   },
   {
    "text": " on the border between Peru and Bolivia, is often described as ",
    "underline": false
   },
   {
    "text": "a highest",
    "underline": true,
    "label": "B"
   },
   {
    "text": " navigable lake in the world ",
    "underline": false
   },
   {
    "text": "because",
    "underline": true,
    "label": "C"
   },
   {
    "text": " large vessels ",
    "underline": false
   },
   {
    "text": "operate",
    "underline": true,
    "label": "D"
   },
   {
    "text": " on its surface.",
    "underline": false
   }
  ],
  "options": [
   "located",
   "a highest",
   "because",
   "operate"
  ],
  "answer": 1,
  "correction": "a highest → the highest",
  "explanation": "A superlative adjective such as \"highest\" requires the definite article \"the\", not the indefinite article \"a\". \"a highest\" should be \"the highest\".",
  "detail": "Article with superlative"
 },
 {
  "id": "P23-W25",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "Reliably",
    "underline": true,
    "label": "A"
   },
   {
    "text": " forecasts of river flow ",
    "underline": false
   },
   {
    "text": "allow",
    "underline": true,
    "label": "B"
   },
   {
    "text": " reservoir managers to release water ",
    "underline": false
   },
   {
    "text": "ahead of",
    "underline": true,
    "label": "C"
   },
   {
    "text": " major storms, ",
    "underline": false
   },
   {
    "text": "reducing",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the risk of flooding downstream.",
    "underline": false
   }
  ],
  "options": [
   "Reliably",
   "allow",
   "ahead of",
   "reducing"
  ],
  "answer": 0,
  "correction": "Reliably → Reliable",
  "explanation": "The word modifies the noun \"forecasts\", so an adjective is needed. The adverb \"Reliably\" should be the adjective \"Reliable\".",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P24-S01",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The Lantern Festival, which marks the final day of the Chinese New Year celebrations, _______ families to hang paper lanterns and to solve riddles written on them.",
  "options": [
   "traditionally encouraging",
   "which traditionally encourages",
   "traditionally to encourage",
   "traditionally encourages"
  ],
  "answer": 3,
  "explanation": "The subject \"The Lantern Festival\" needs a main verb after the nonrestrictive clause, and \"traditionally encourages\" supplies it. \"which traditionally encourages\" adds a second relative clause, so the sentence still has no main verb; the -ing and infinitive forms are not finite verbs.",
  "detail": "Missing main verb"
 },
 {
  "id": "P24-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ the festival of Diwali is most closely associated with Hindu communities, it is also observed by many Sikhs, Jains, and some Buddhists across South Asia.",
  "options": [
   "Although",
   "Despite",
   "Because of",
   "Even though that"
  ],
  "answer": 0,
  "explanation": "A full clause (subject \"the festival of Diwali\" + verb \"is\") follows the blank, so a conjunction such as \"Although\" is required. \"Despite\" and \"Because of\" are prepositions that must be followed by a noun phrase, and \"Even though that\" adds an extra word.",
  "detail": "Adverb-clause connector vs. preposition"
 },
 {
  "id": "P24-S03",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Carnival celebrations _______ in Rio de Janeiro each year attract millions of spectators who come to watch samba schools parade through the Sambadrome.",
  "options": [
   "are staged",
   "they are staged",
   "staged",
   "which staged"
  ],
  "answer": 2,
  "explanation": "The past participle \"staged\" is a reduced form of \"which are staged\" and modifies \"Carnival celebrations\"; the main verb is \"attract.\" \"are staged\" creates a second main verb, and \"which staged\" wrongly makes the celebrations the doers of the staging.",
  "detail": "Reduced adjective clause (participial phrase)"
 },
 {
  "id": "P24-S04",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Día de los Muertos, observed mainly in Mexico in early November, honors deceased relatives, _______ spirits are believed to return home briefly to visit the living.",
  "options": [
   "who",
   "whose",
   "their",
   "which"
  ],
  "answer": 1,
  "explanation": "A possessive relative pronoun is needed to link \"relatives\" with \"spirits,\" so \"whose\" is correct. \"their\" turns the second part into an independent clause joined only by a comma (a comma splice), and \"who\" cannot stand before a noun.",
  "detail": "Adjective clause: relative pronoun \"whose\""
 },
 {
  "id": "P24-S05",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "Hanukkah, _______, commemorates the rededication of the Second Temple in Jerusalem and is celebrated by lighting candles on a menorah over eight nights.",
  "options": [
   "a Jewish festival of lights",
   "is a Jewish festival of lights",
   "it is a Jewish festival of lights",
   "which a Jewish festival of lights"
  ],
  "answer": 0,
  "explanation": "Between the commas an appositive noun phrase renames \"Hanukkah,\" so \"a Jewish festival of lights\" fits; the main verb is \"commemorates.\" \"which a Jewish festival of lights\" lacks a verb, and the other options add a verb that clashes with \"commemorates.\"",
  "detail": "Appositive"
 },
 {
  "id": "P24-S06",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ each year puzzles many people, but the holiday's timing is tied to the first full moon following the spring equinox.",
  "options": [
   "The date of Easter changes",
   "Because the date of Easter changes",
   "What the date of Easter changes",
   "That the date of Easter changes"
  ],
  "answer": 3,
  "explanation": "The verb \"puzzles\" needs a subject, and the noun clause \"That the date of Easter changes\" can serve as one. \"Because the date of Easter changes\" is an adverb clause and cannot be a subject; \"What\" requires a missing noun inside the clause, but \"changes\" is complete.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P24-S07",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until the mid-nineteenth century _______ a widespread custom in the United States, largely through the influence of popular magazines and German immigrant traditions.",
  "options": [
   "decorating Christmas trees became",
   "did decorating Christmas trees become",
   "decorating Christmas trees did become",
   "did decorating Christmas trees became"
  ],
  "answer": 1,
  "explanation": "A sentence opening with \"Not until\" requires question-style inversion with an auxiliary: \"did decorating Christmas trees become.\" \"did ... became\" wrongly keeps the past tense after \"did,\" and the other options have normal word order.",
  "detail": "Inversion after \"Not until\""
 },
 {
  "id": "P24-S08",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ not adjusted the launch schedule, strong morning winds might have grounded hundreds of hot-air balloons at the annual Albuquerque International Balloon Fiesta.",
  "options": [
   "The organizers had",
   "Had the organizers",
   "If the organizers",
   "Have the organizers"
  ],
  "answer": 1,
  "explanation": "A past unreal condition can drop \"if\" and invert the auxiliary: \"Had the organizers not adjusted\" = \"If the organizers had not adjusted.\" \"If the organizers\" lacks the auxiliary \"had,\" and \"The organizers had\" creates a second independent clause joined only by a comma.",
  "detail": "Conditional inversion without \"if\""
 },
 {
  "id": "P24-S09",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Atop each float in the New Orleans Mardi Gras parades _______, tossing beads, doubloons, and other trinkets to the cheering crowds below.",
  "options": [
   "costumed riders standing",
   "do costumed riders stand",
   "stand costumed riders",
   "costumed riders who stand"
  ],
  "answer": 2,
  "explanation": "After an introductory place expression the verb may come before the subject: \"stand costumed riders.\" \"do costumed riders stand\" wrongly uses \"do,\" which is not used for inversion after place expressions, and the other two options contain no main verb.",
  "detail": "Inversion after a place expression"
 },
 {
  "id": "P24-S10",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "According to a popular belief associated with the Lunar New Year, the more thoroughly a family cleans its home before the holiday, _______ the household is expected to be in the coming year.",
  "options": [
   "luckier",
   "the luckiest",
   "the luckier",
   "so luckier"
  ],
  "answer": 2,
  "explanation": "The structure \"the more ..., the + comparative\" requires \"the luckier\" in the second half. \"luckier\" omits the required \"the,\" and \"the luckiest\" is superlative, not comparative.",
  "detail": "Double comparative (the more ... the -er)"
 },
 {
  "id": "P24-S11",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since the early 2000s, a number of traditional festivals, including Belgium's Carnival of Binche, _______ to UNESCO's lists of intangible cultural heritage.",
  "options": [
   "have been added",
   "have added",
   "were adding",
   "has been added"
  ],
  "answer": 0,
  "explanation": "\"Since\" calls for the present perfect, and the festivals receive the action, so the passive \"have been added\" is needed; \"a number of\" takes a plural verb. \"has been added\" is singular, and \"have added\" is active with no object.",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P24-S12",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The fireworks over Sydney Harbour on New Year's Eve are _______ that enormous crowds gather along the foreshore hours in advance to secure a view.",
  "options": [
   "such spectacular",
   "so spectacular",
   "such a spectacular",
   "very spectacular"
  ],
  "answer": 1,
  "explanation": "An adjective alone before a \"that\" result clause takes \"so\": \"so spectacular that.\" \"such\" must be followed by a noun phrase (\"such a spectacular display\"), and \"very\" cannot introduce a result clause.",
  "detail": "so ... that"
 },
 {
  "id": "P24-S13",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "Custom in many Korean households requires that younger family members _______ deeply to their elders on the morning of Seollal before receiving gifts of money.",
  "options": [
   "bows",
   "are bowing",
   "to bow",
   "bow"
  ],
  "answer": 3,
  "explanation": "After verbs of requirement such as \"requires that,\" the subjunctive uses the base form of the verb: \"bow.\" \"bows\" is an ordinary present-tense form, and \"to bow\" is not a finite verb.",
  "detail": "Subjunctive after \"requires that\""
 },
 {
  "id": "P24-S14",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "_______ in the nineteenth century that mass-produced greeting cards made the exchange of valentines affordable for ordinary people in Britain and the United States.",
  "options": [
   "There was",
   "Being",
   "It was",
   "Was it"
  ],
  "answer": 2,
  "explanation": "The cleft structure \"It was + focus + that ...\" emphasizes the time phrase \"in the nineteenth century.\" \"There was\" cannot introduce a cleft with a prepositional phrase, and \"Was it\" makes a question, which does not fit a statement ending in a period.",
  "detail": "Cleft sentence (It was ... that)"
 },
 {
  "id": "P24-S15",
  "part": "Part A: Structure",
  "topic": "Paired Conjunctions",
  "question": "During the Mid-Autumn Festival, which falls on the fifteenth day of the eighth lunar month, families in China and Vietnam not only share mooncakes but also _______.",
  "options": [
   "gather to admire the full moon",
   "gathering to admire the full moon",
   "they gather to admire the full moon",
   "to gather admiring the full moon"
  ],
  "answer": 0,
  "explanation": "\"not only ... but also\" must join parallel forms; \"share\" is a base-form verb, so \"gather\" must match it. \"they gather\" adds an unparallel subject, and \"gathering\" and \"to gather\" do not match \"share.\"",
  "detail": "Paired conjunction: not only ... but also"
 },
 {
  "id": "P24-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The procession of giant figures, brass bands, and costumed dancers ",
    "underline": false
   },
   {
    "text": "fill",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the streets of Pamplona on ",
    "underline": false
   },
   {
    "text": "several",
    "underline": true,
    "label": "B"
   },
   {
    "text": " mornings during the San Fermín festival, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "C"
   },
   {
    "text": " is held ",
    "underline": false
   },
   {
    "text": "every",
    "underline": true,
    "label": "D"
   },
   {
    "text": " July.",
    "underline": false
   }
  ],
  "options": [
   "fill",
   "several",
   "which",
   "every"
  ],
  "answer": 0,
  "correction": "fill → fills",
  "explanation": "The subject is the singular noun \"procession\"; the phrase \"of giant figures, brass bands, and costumed dancers\" does not change its number. The verb must be \"fills,\" not \"fill.\"",
  "detail": "Subject–verb agreement across an intervening phrase"
 },
 {
  "id": "P24-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Sky lanterns ",
    "underline": false
   },
   {
    "text": "launched",
    "underline": true,
    "label": "A"
   },
   {
    "text": " during the Yi Peng festival in northern Thailand are kept very light so that ",
    "underline": false
   },
   {
    "text": "it",
    "underline": true,
    "label": "B"
   },
   {
    "text": " can rise ",
    "underline": false
   },
   {
    "text": "easily",
    "underline": true,
    "label": "C"
   },
   {
    "text": " on the warm air ",
    "underline": false
   },
   {
    "text": "produced",
    "underline": true,
    "label": "D"
   },
   {
    "text": " by a small flame inside.",
    "underline": false
   }
  ],
  "options": [
   "launched",
   "it",
   "easily",
   "produced"
  ],
  "answer": 1,
  "correction": "it → they",
  "explanation": "The pronoun refers to the plural noun \"Sky lanterns,\" so it must be the plural \"they,\" not the singular \"it.\"",
  "detail": "Pronoun–antecedent agreement"
 },
 {
  "id": "P24-W03",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "During Songkran, the Thai New Year, people ",
    "underline": false
   },
   {
    "text": "pour",
    "underline": true,
    "label": "A"
   },
   {
    "text": " water on one another ",
    "underline": false
   },
   {
    "text": "in the",
    "underline": true,
    "label": "B"
   },
   {
    "text": " streets, a lively custom ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "C"
   },
   {
    "text": " grew out of the older practice of pouring scented water ",
    "underline": false
   },
   {
    "text": "gentle",
    "underline": true,
    "label": "D"
   },
   {
    "text": " over the hands of elders.",
    "underline": false
   }
  ],
  "options": [
   "pour",
   "in the",
   "that",
   "gentle"
  ],
  "answer": 3,
  "correction": "gentle → gently",
  "explanation": "The word describes how the water is poured, so it modifies the verb \"pouring\" and must be the adverb \"gently,\" not the adjective \"gentle.\"",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P24-W04",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "One of the oldest ",
    "underline": false
   },
   {
    "text": "celebration",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in the Andes, Inti Raymi ",
    "underline": false
   },
   {
    "text": "was revived",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in the twentieth century ",
    "underline": false
   },
   {
    "text": "after",
    "underline": true,
    "label": "C"
   },
   {
    "text": " centuries of suppression, and ",
    "underline": false
   },
   {
    "text": "today",
    "underline": true,
    "label": "D"
   },
   {
    "text": " it draws large crowds to Cusco every June.",
    "underline": false
   }
  ],
  "options": [
   "celebration",
   "was revived",
   "after",
   "today"
  ],
  "answer": 0,
  "correction": "celebration → celebrations",
  "explanation": "The expression \"one of the + superlative\" must be followed by a plural noun, so \"celebration\" should be \"celebrations.\"",
  "detail": "Plural noun after \"one of the\""
 },
 {
  "id": "P24-W05",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Workers at the Harbin International Ice and Snow Festival ",
    "underline": false
   },
   {
    "text": "cut",
    "underline": true,
    "label": "A"
   },
   {
    "text": " enormous blocks of ice from the ",
    "underline": false
   },
   {
    "text": "frozen",
    "underline": true,
    "label": "B"
   },
   {
    "text": " Songhua River, and each year a large ",
    "underline": false
   },
   {
    "text": "amount",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of artists ",
    "underline": false
   },
   {
    "text": "compete",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to transform them into towering sculptures.",
    "underline": false
   }
  ],
  "options": [
   "cut",
   "frozen",
   "amount",
   "compete"
  ],
  "answer": 2,
  "correction": "amount → number",
  "explanation": "\"Artists\" is a plural countable noun, so it takes \"a large number of,\" not \"a large amount of,\" which is used with uncountable nouns.",
  "detail": "Countable vs. uncountable (amount/number)"
 },
 {
  "id": "P24-W06",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "According to the Scottish custom of first-footing, the first visitor ",
    "underline": false
   },
   {
    "text": "to cross",
    "underline": true,
    "label": "A"
   },
   {
    "text": " a home's threshold after midnight on Hogmanay ",
    "underline": false
   },
   {
    "text": "is thought",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to determine the household's luck, so ",
    "underline": false
   },
   {
    "text": "many",
    "underline": true,
    "label": "C"
   },
   {
    "text": " families hope this guest will ",
    "underline": false
   },
   {
    "text": "arrives",
    "underline": true,
    "label": "D"
   },
   {
    "text": " carrying gifts such as coal or shortbread.",
    "underline": false
   }
  ],
  "options": [
   "to cross",
   "is thought",
   "many",
   "arrives"
  ],
  "answer": 3,
  "correction": "arrives → arrive",
  "explanation": "A modal such as \"will\" must be followed by the base form of the verb, so \"will arrives\" should be \"will arrive.\"",
  "detail": "Verb form after a modal"
 },
 {
  "id": "P24-W07",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "The Kumbh Mela, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " rotates among four cities in India, has ",
    "underline": false
   },
   {
    "text": "drew",
    "underline": true,
    "label": "B"
   },
   {
    "text": " tens of millions of pilgrims ",
    "underline": false
   },
   {
    "text": "to",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the banks of sacred rivers, making it one of ",
    "underline": false
   },
   {
    "text": "the largest",
    "underline": true,
    "label": "D"
   },
   {
    "text": " religious gatherings on Earth.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "drew",
   "to",
   "the largest"
  ],
  "answer": 1,
  "correction": "drew → drawn",
  "explanation": "The present perfect requires the past participle after \"has.\" The past participle of \"draw\" is \"drawn\"; \"drew\" is the simple past.",
  "detail": "Irregular past participle"
 },
 {
  "id": "P24-W08",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Spectators ",
    "underline": false
   },
   {
    "text": "gathered",
    "underline": true,
    "label": "A"
   },
   {
    "text": " along the street ",
    "underline": false
   },
   {
    "text": "during",
    "underline": true,
    "label": "B"
   },
   {
    "text": " Lunar New Year celebrations ",
    "underline": false
   },
   {
    "text": "cheer",
    "underline": true,
    "label": "C"
   },
   {
    "text": " as lion dancers move to the beat of drums, and children who watch for the first time are often ",
    "underline": false
   },
   {
    "text": "amazing",
    "underline": true,
    "label": "D"
   },
   {
    "text": " by the dancers' acrobatic leaps.",
    "underline": false
   }
  ],
  "options": [
   "gathered",
   "during",
   "cheer",
   "amazing"
  ],
  "answer": 3,
  "correction": "amazing → amazed",
  "explanation": "The children experience the feeling, and the phrase \"by the dancers' acrobatic leaps\" shows they receive it, so the past participle \"amazed\" is required, not the -ing form \"amazing.\"",
  "detail": "Present vs. past participle adjective"
 },
 {
  "id": "P24-W09",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "Many American families enjoy ",
    "underline": false
   },
   {
    "text": "to carve",
    "underline": true,
    "label": "A"
   },
   {
    "text": " pumpkins into jack-o'-lanterns, a custom ",
    "underline": false
   },
   {
    "text": "adapted",
    "underline": true,
    "label": "B"
   },
   {
    "text": " from an Irish tradition ",
    "underline": false
   },
   {
    "text": "in which",
    "underline": true,
    "label": "C"
   },
   {
    "text": " turnips ",
    "underline": false
   },
   {
    "text": "were hollowed",
    "underline": true,
    "label": "D"
   },
   {
    "text": " out and lit from within.",
    "underline": false
   }
  ],
  "options": [
   "to carve",
   "adapted",
   "in which",
   "were hollowed"
  ],
  "answer": 0,
  "correction": "to carve → carving",
  "explanation": "The verb \"enjoy\" is followed by a gerund, not an infinitive, so \"enjoy to carve\" should be \"enjoy carving.\"",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P24-W10",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "During the Fallas festival in Valencia, neighborhood committees display ",
    "underline": false
   },
   {
    "text": "enormous",
    "underline": true,
    "label": "A"
   },
   {
    "text": " satirical figures, ",
    "underline": false
   },
   {
    "text": "compete for",
    "underline": true,
    "label": "B"
   },
   {
    "text": " prizes, and ",
    "underline": false
   },
   {
    "text": "finally",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "burning",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the figures on the night of March 19.",
    "underline": false
   }
  ],
  "options": [
   "enormous",
   "compete for",
   "finally",
   "burning"
  ],
  "answer": 3,
  "correction": "burning → burn",
  "explanation": "The three verbs in the series must be parallel. \"display\" and \"compete\" are present-tense verbs, so \"burning\" should be \"burn.\"",
  "detail": "Parallel structure"
 },
 {
  "id": "P24-W11",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Although Thanksgiving is celebrated in both the United States and Canada, the Canadian holiday falls ",
    "underline": false
   },
   {
    "text": "earlier",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in the autumn, ",
    "underline": false
   },
   {
    "text": "on",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the second Monday of October, and is often described as ",
    "underline": false
   },
   {
    "text": "more quieter",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "than",
    "underline": true,
    "label": "D"
   },
   {
    "text": " its American counterpart.",
    "underline": false
   }
  ],
  "options": [
   "earlier",
   "on",
   "more quieter",
   "than"
  ],
  "answer": 2,
  "correction": "more quieter → quieter",
  "explanation": "A one- or two-syllable adjective that takes -er should not also take \"more\"; \"more quieter\" is a double comparative and should be \"quieter.\"",
  "detail": "Comparative form"
 },
 {
  "id": "P24-W12",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "Munich's Oktoberfest, which ",
    "underline": false
   },
   {
    "text": "actually begins",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in September, originated in 1810 as ",
    "underline": false
   },
   {
    "text": "an",
    "underline": true,
    "label": "B"
   },
   {
    "text": " royal wedding celebration and ",
    "underline": false
   },
   {
    "text": "has since grown",
    "underline": true,
    "label": "C"
   },
   {
    "text": " into ",
    "underline": false
   },
   {
    "text": "one of the",
    "underline": true,
    "label": "D"
   },
   {
    "text": " largest folk festivals in the world.",
    "underline": false
   }
  ],
  "options": [
   "actually begins",
   "an",
   "has since grown",
   "one of the"
  ],
  "answer": 1,
  "correction": "an → a",
  "explanation": "The article \"an\" is used only before a vowel sound. \"Royal\" begins with a consonant sound, so the article must be \"a.\"",
  "detail": "Article (a/an)"
 },
 {
  "id": "P24-W13",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "The Japanese festival of Obon is ",
    "underline": false
   },
   {
    "text": "devoted",
    "underline": true,
    "label": "A"
   },
   {
    "text": " to honoring the spirits of ancestors, ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "B"
   },
   {
    "text": " are believed to return home briefly, and it is ",
    "underline": false
   },
   {
    "text": "characterized from",
    "underline": true,
    "label": "C"
   },
   {
    "text": " lively folk dances ",
    "underline": false
   },
   {
    "text": "known as",
    "underline": true,
    "label": "D"
   },
   {
    "text": " Bon Odori.",
    "underline": false
   }
  ],
  "options": [
   "devoted",
   "who",
   "characterized from",
   "known as"
  ],
  "answer": 2,
  "correction": "characterized from → characterized by",
  "explanation": "The fixed expression is \"characterized by,\" not \"characterized from.\"",
  "detail": "Preposition in a fixed expression"
 },
 {
  "id": "P24-W14",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Alike",
    "underline": true,
    "label": "A"
   },
   {
    "text": " many harvest festivals, the Jewish holiday of Sukkot ",
    "underline": false
   },
   {
    "text": "celebrates",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the gathering of crops, and during the holiday families eat ",
    "underline": false
   },
   {
    "text": "their",
    "underline": true,
    "label": "C"
   },
   {
    "text": " meals in temporary huts ",
    "underline": false
   },
   {
    "text": "built",
    "underline": true,
    "label": "D"
   },
   {
    "text": " outdoors.",
    "underline": false
   }
  ],
  "options": [
   "Alike",
   "celebrates",
   "their",
   "built"
  ],
  "answer": 0,
  "correction": "Alike → Like",
  "explanation": "Before a noun phrase the preposition \"like\" is needed to mean \"similar to\"; \"alike\" is an adjective or adverb and cannot take an object. \"Alike\" should be \"Like.\"",
  "detail": "Word choice: like vs. alike"
 },
 {
  "id": "P24-W15",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "Each year, millions of Chinese workers ",
    "underline": false
   },
   {
    "text": "travel",
    "underline": true,
    "label": "A"
   },
   {
    "text": " home for the Spring Festival and later ",
    "underline": false
   },
   {
    "text": "return back",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to the cities, a mass movement ",
    "underline": false
   },
   {
    "text": "that is",
    "underline": true,
    "label": "C"
   },
   {
    "text": " often described as ",
    "underline": false
   },
   {
    "text": "the largest",
    "underline": true,
    "label": "D"
   },
   {
    "text": " annual human migration on Earth.",
    "underline": false
   }
  ],
  "options": [
   "travel",
   "return back",
   "that is",
   "the largest"
  ],
  "answer": 1,
  "correction": "return back → return",
  "explanation": "\"Return\" already means \"go back,\" so \"return back\" is redundant; the correct form is simply \"return.\"",
  "detail": "Redundancy"
 },
 {
  "id": "P24-W16",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "During Ramadan, healthy adult Muslims do not eat ",
    "underline": false
   },
   {
    "text": "nothing",
    "underline": true,
    "label": "A"
   },
   {
    "text": " between dawn and sunset, and ",
    "underline": false
   },
   {
    "text": "they",
    "underline": true,
    "label": "B"
   },
   {
    "text": " typically break ",
    "underline": false
   },
   {
    "text": "the fast",
    "underline": true,
    "label": "C"
   },
   {
    "text": " each evening with a meal ",
    "underline": false
   },
   {
    "text": "called",
    "underline": true,
    "label": "D"
   },
   {
    "text": " iftar.",
    "underline": false
   }
  ],
  "options": [
   "nothing",
   "they",
   "the fast",
   "called"
  ],
  "answer": 0,
  "correction": "nothing → anything",
  "explanation": "\"do not eat nothing\" is a double negative. With \"not\" already in the verb, the object should be \"anything.\"",
  "detail": "Double negative"
 },
 {
  "id": "P24-W17",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "The Notting Hill Carnival in London, ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "has begun",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in the 1960s as a celebration of Caribbean culture, now draws ",
    "underline": false
   },
   {
    "text": "huge",
    "underline": true,
    "label": "C"
   },
   {
    "text": " crowds every August and ",
    "underline": false
   },
   {
    "text": "features",
    "underline": true,
    "label": "D"
   },
   {
    "text": " steel bands and elaborate costumes.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "has begun",
   "huge",
   "features"
  ],
  "answer": 1,
  "correction": "has begun → began",
  "explanation": "The phrase \"in the 1960s\" refers to a finished past time, so the simple past \"began\" is required; the present perfect \"has begun\" cannot be used with a specific past time.",
  "detail": "Tense with a past time marker"
 },
 {
  "id": "P24-W18",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "The mummers ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "A"
   },
   {
    "text": " parade through Philadelphia on New Year's Day spend ",
    "underline": false
   },
   {
    "text": "much",
    "underline": true,
    "label": "B"
   },
   {
    "text": " of the year sewing ",
    "underline": false
   },
   {
    "text": "elaborate",
    "underline": true,
    "label": "C"
   },
   {
    "text": " costumes, ",
    "underline": false
   },
   {
    "text": "some of which",
    "underline": true,
    "label": "D"
   },
   {
    "text": " are decorated with thousands of sequins and feathers.",
    "underline": false
   }
  ],
  "options": [
   "which",
   "much",
   "elaborate",
   "some of which"
  ],
  "answer": 0,
  "correction": "which → who",
  "explanation": "The antecedent \"mummers\" refers to people, so the relative pronoun must be \"who,\" not \"which.\" (\"some of which\" is correct because it refers to the costumes.)",
  "detail": "Relative pronoun (who vs. which)"
 },
 {
  "id": "P24-W19",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Judges ",
    "underline": false
   },
   {
    "text": "at",
    "underline": true,
    "label": "A"
   },
   {
    "text": " Rio de Janeiro's Carnival evaluate each samba school according to several ",
    "underline": false
   },
   {
    "text": "criterion",
    "underline": true,
    "label": "B"
   },
   {
    "text": ", ",
    "underline": false
   },
   {
    "text": "including",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the quality of its music, the creativity of its floats, and ",
    "underline": false
   },
   {
    "text": "the coordination",
    "underline": true,
    "label": "D"
   },
   {
    "text": " of its dancers.",
    "underline": false
   }
  ],
  "options": [
   "at",
   "criterion",
   "including",
   "the coordination"
  ],
  "answer": 1,
  "correction": "criterion → criteria",
  "explanation": "\"Several\" requires a plural noun. The plural of \"criterion\" is \"criteria.\"",
  "detail": "Irregular plural noun"
 },
 {
  "id": "P24-W20",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "According to legend, the Dragon Boat Festival ",
    "underline": false
   },
   {
    "text": "commemorates",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the poet Qu Yuan, and villagers ",
    "underline": false
   },
   {
    "text": "are said",
    "underline": true,
    "label": "B"
   },
   {
    "text": " to have raced out in boats in a ",
    "underline": false
   },
   {
    "text": "desperation",
    "underline": true,
    "label": "C"
   },
   {
    "text": " attempt ",
    "underline": false
   },
   {
    "text": "to rescue",
    "underline": true,
    "label": "D"
   },
   {
    "text": " him from the river.",
    "underline": false
   }
  ],
  "options": [
   "commemorates",
   "are said",
   "desperation",
   "to rescue"
  ],
  "answer": 2,
  "correction": "desperation → desperate",
  "explanation": "An adjective is needed to modify the noun \"attempt,\" so the noun \"desperation\" should be the adjective \"desperate.\"",
  "detail": "Word form: noun vs. adjective"
 },
 {
  "id": "P24-W21",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Forms",
  "sentenceParts": [
   {
    "text": "The Carnival of Venice, ",
    "underline": false
   },
   {
    "text": "famous",
    "underline": true,
    "label": "A"
   },
   {
    "text": " for its elaborate masks, ",
    "underline": false
   },
   {
    "text": "was",
    "underline": true,
    "label": "B"
   },
   {
    "text": " revived in the late 1970s after a long absence, and today ",
    "underline": false
   },
   {
    "text": "many",
    "underline": true,
    "label": "C"
   },
   {
    "text": " visitors wear masks that conceal ",
    "underline": false
   },
   {
    "text": "theirs",
    "underline": true,
    "label": "D"
   },
   {
    "text": " identities.",
    "underline": false
   }
  ],
  "options": [
   "famous",
   "was",
   "many",
   "theirs"
  ],
  "answer": 3,
  "correction": "theirs → their",
  "explanation": "Before a noun the possessive adjective \"their\" is used; \"theirs\" is a possessive pronoun that stands alone. \"theirs identities\" should be \"their identities.\"",
  "detail": "Possessive pronoun form"
 },
 {
  "id": "P24-W22",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "In many towns in the United States, the Fourth of July ",
    "underline": false
   },
   {
    "text": "begins",
    "underline": true,
    "label": "A"
   },
   {
    "text": " with a morning parade, ",
    "underline": false
   },
   {
    "text": "during which",
    "underline": true,
    "label": "B"
   },
   {
    "text": " local veterans ",
    "underline": false
   },
   {
    "text": "rise",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the national flag ",
    "underline": false
   },
   {
    "text": "while",
    "underline": true,
    "label": "D"
   },
   {
    "text": " a band plays.",
    "underline": false
   }
  ],
  "options": [
   "begins",
   "during which",
   "rise",
   "while"
  ],
  "answer": 2,
  "correction": "rise → raise",
  "explanation": "The verb takes an object (\"the national flag\"), so the transitive verb \"raise\" is required. \"Rise\" is intransitive and cannot take an object.",
  "detail": "Word choice: rise vs. raise"
 },
 {
  "id": "P24-W23",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "During Holi, ",
    "underline": false
   },
   {
    "text": "participants",
    "underline": true,
    "label": "A"
   },
   {
    "text": " throw colored powders at one another, and the brilliant hues ",
    "underline": false
   },
   {
    "text": "that",
    "underline": true,
    "label": "B"
   },
   {
    "text": " cover ",
    "underline": false
   },
   {
    "text": "everyone's",
    "underline": true,
    "label": "C"
   },
   {
    "text": " clothing ",
    "underline": false
   },
   {
    "text": "symbolizes",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the arrival of spring.",
    "underline": false
   }
  ],
  "options": [
   "participants",
   "that",
   "everyone's",
   "symbolizes"
  ],
  "answer": 3,
  "correction": "symbolizes → symbolize",
  "explanation": "The subject is the plural \"hues\"; the clause \"that cover everyone's clothing\" does not change its number. The verb must be \"symbolize,\" not \"symbolizes.\"",
  "detail": "Subject–verb agreement across a relative clause"
 },
 {
  "id": "P24-W24",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Saint Lucia's Day, ",
    "underline": false
   },
   {
    "text": "observed",
    "underline": true,
    "label": "A"
   },
   {
    "text": " in Sweden on December 13, ",
    "underline": false
   },
   {
    "text": "features",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a procession led by a girl wearing a crown of candles, and it ",
    "underline": false
   },
   {
    "text": "is celebrated",
    "underline": true,
    "label": "C"
   },
   {
    "text": " in homes, schools, churches, and ",
    "underline": false
   },
   {
    "text": "another",
    "underline": true,
    "label": "D"
   },
   {
    "text": " community spaces.",
    "underline": false
   }
  ],
  "options": [
   "observed",
   "features",
   "is celebrated",
   "another"
  ],
  "answer": 3,
  "correction": "another → other",
  "explanation": "\"Another\" is used only with a singular countable noun. Before the plural \"community spaces,\" the correct word is \"other.\"",
  "detail": "Word choice: other vs. another"
 },
 {
  "id": "P24-W25",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "Communities across Europe ",
    "underline": false
   },
   {
    "text": "have long",
    "underline": true,
    "label": "A"
   },
   {
    "text": " marked the summer solstice with bonfires, and in Sweden families ",
    "underline": false
   },
   {
    "text": "still",
    "underline": true,
    "label": "B"
   },
   {
    "text": " gather around maypoles at Midsummer, a holiday that has ",
    "underline": false
   },
   {
    "text": "became",
    "underline": true,
    "label": "C"
   },
   {
    "text": " one of ",
    "underline": false
   },
   {
    "text": "the most",
    "underline": true,
    "label": "D"
   },
   {
    "text": " cherished celebrations in the country.",
    "underline": false
   }
  ],
  "options": [
   "have long",
   "still",
   "became",
   "the most"
  ],
  "answer": 2,
  "correction": "became → become",
  "explanation": "The present perfect requires the past participle after \"has.\" The past participle of \"become\" is \"become\"; \"became\" is the simple past.",
  "detail": "Past participle after \"has\""
 },
 {
  "id": "P25-S01",
  "part": "Part A: Structure",
  "topic": "Missing Main Verb",
  "question": "The atomic clocks maintained at national standards laboratories around the world _______ precise enough to keep time without gaining or losing a full second over millions of years, a level of accuracy essential to satellite navigation.",
  "options": [
   "which remain",
   "remaining",
   "they remain",
   "remain"
  ],
  "answer": 3,
  "explanation": "The sentence needs a main verb for the subject \"The atomic clocks\"; \"remain\" supplies it. \"which remain\" turns the rest into a relative clause and leaves the sentence without a main verb, and \"they remain\" adds a second subject.",
  "detail": "Missing main verb"
 },
 {
  "id": "P25-S02",
  "part": "Part A: Structure",
  "topic": "Connectors: Conjunction vs. Preposition",
  "question": "_______ the Julian calendar overestimated the length of the solar year by about eleven minutes, the date of the spring equinox gradually drifted earlier over the centuries.",
  "options": [
   "Because of",
   "Because",
   "Due to",
   "Despite"
  ],
  "answer": 1,
  "explanation": "A full clause with a subject and verb follows the blank, so a conjunction is needed; \"Because\" fits. \"Because of\" and \"Due to\" are prepositions that must be followed by a noun phrase, not a clause.",
  "detail": "Adverb-clause connector vs. preposition"
 },
 {
  "id": "P25-S03",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "Sundials _______ on the walls of churches and town halls across Europe were once the standard by which local mechanical clocks were reset, since the sun offered the only reliable reference.",
  "options": [
   "were installed",
   "installed",
   "which installed",
   "having installed"
  ],
  "answer": 1,
  "explanation": "The past participle \"installed\" is a reduced form of \"which were installed\" and modifies \"Sundials\"; the main verb is \"were.\" \"were installed\" would create two main verbs, and \"which installed\" wrongly makes the sundials do the installing.",
  "detail": "Reduced adjective clause (past participle)"
 },
 {
  "id": "P25-S04",
  "part": "Part A: Structure",
  "topic": "Adjective (Relative) Clauses",
  "question": "The meter, _______ was first defined in France during the 1790s, was originally intended to equal one ten-millionth of the distance from the North Pole to the equator.",
  "options": [
   "what",
   "whose",
   "which",
   "it"
  ],
  "answer": 2,
  "explanation": "A nonrestrictive adjective clause about a thing needs \"which\" as its subject. \"it\" would create a comma splice inside the sentence, and \"whose\" must be followed by a noun.",
  "detail": "Adjective clause with relative pronoun"
 },
 {
  "id": "P25-S05",
  "part": "Part A: Structure",
  "topic": "Appositives",
  "question": "_______, the Gregorian calendar was introduced in 1582 to correct the drift that had accumulated under the older Julian system.",
  "options": [
   "A reform named after Pope Gregory XIII",
   "It was a reform named after Pope Gregory XIII",
   "Was a reform named after Pope Gregory XIII",
   "A reform it was named after Pope Gregory XIII"
  ],
  "answer": 0,
  "explanation": "An introductory appositive (a noun phrase) renames \"the Gregorian calendar,\" so \"A reform named after Pope Gregory XIII\" fits. \"It was a reform named after Pope Gregory XIII\" is a full clause and would create a comma splice.",
  "detail": "Appositive"
 },
 {
  "id": "P25-S06",
  "part": "Part A: Structure",
  "topic": "Noun Clauses",
  "question": "_______ the ancient Egyptians divided both the daytime and the nighttime into twelve parts is one reason that modern clocks still count twenty-four hours in a day.",
  "options": [
   "Because",
   "What",
   "Since",
   "That"
  ],
  "answer": 3,
  "explanation": "The subject of \"is\" must be a noun clause, and \"That\" introduces a complete clause used as a noun. \"What\" cannot be used because the clause after it is already complete, and \"Because\" introduces an adverb clause, which cannot serve as a subject.",
  "detail": "Noun clause as subject"
 },
 {
  "id": "P25-S07",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Not until 1883, when the confusion caused by hundreds of different local times had become intolerable, _______ a system of standard time zones across the United States and Canada.",
  "options": [
   "the railroads adopted",
   "adopted the railroads",
   "did the railroads adopt",
   "the railroads did adopt"
  ],
  "answer": 2,
  "explanation": "A sentence beginning with \"Not until\" requires question-like inversion: auxiliary + subject + base verb, as in \"did the railroads adopt.\" \"the railroads did adopt\" keeps normal word order and is therefore wrong.",
  "detail": "Inversion after \"Not until\""
 },
 {
  "id": "P25-S08",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "_______ the Earth taken exactly 365 days to orbit the Sun, calendar makers would never have needed to insert the extra day that appears in February every leap year.",
  "options": [
   "If",
   "Were",
   "Had",
   "Having"
  ],
  "answer": 2,
  "explanation": "This is a past unreal conditional with \"if\" omitted, so \"Had\" moves before the subject (\"Had the Earth taken\"). \"If the Earth taken\" lacks the auxiliary \"had,\" and \"Were\" cannot combine with the past participle \"taken.\"",
  "detail": "Conditional inversion without \"if\""
 },
 {
  "id": "P25-S09",
  "part": "Part A: Structure",
  "topic": "Inversion",
  "question": "Inside the clock tower at the north end of the Palace of Westminster _______, the great bell whose nickname is often mistakenly applied to the entire tower.",
  "options": [
   "hangs Big Ben",
   "Big Ben hanging",
   "it hangs Big Ben",
   "does Big Ben hang"
  ],
  "answer": 0,
  "explanation": "After an introductory place expression, a verb of position can come before the subject: \"hangs Big Ben.\" \"does Big Ben hang\" uses question inversion, which is not used after place expressions, and \"Big Ben hanging\" has no finite verb.",
  "detail": "Inversion after a place expression"
 },
 {
  "id": "P25-S10",
  "part": "Part A: Structure",
  "topic": "Double Comparatives (The more..., the more...)",
  "question": "The longer a pendulum is, _______ it takes to complete a single swing, a relationship that early clockmakers exploited to regulate the speed of their timepieces.",
  "options": [
   "the more slowly",
   "the more time",
   "more time",
   "the time more"
  ],
  "answer": 1,
  "explanation": "The double comparative needs \"the\" + comparative in both halves, and \"takes\" needs a noun object, so \"the more time\" fits. \"the more slowly\" is an adverb and cannot be the object of \"takes,\" and \"more time\" lacks the required \"the.\"",
  "detail": "\"The more ... the more\" comparison"
 },
 {
  "id": "P25-S11",
  "part": "Part A: Structure",
  "topic": "Passive Voice",
  "question": "Since 1967, the second _______ by the frequency of radiation from cesium atoms rather than by the motion of the Earth, a change that made timekeeping far more precise.",
  "options": [
   "has been defined",
   "was defining",
   "has defined",
   "had been defined"
  ],
  "answer": 0,
  "explanation": "\"Since 1967\" calls for the present perfect, and the second is defined by scientists, so the passive \"has been defined\" is needed. \"has defined\" is active and wrongly makes the second the doer, and \"had been defined\" is past perfect, which does not fit a period continuing to now.",
  "detail": "Passive voice with present perfect"
 },
 {
  "id": "P25-S12",
  "part": "Part A: Structure",
  "topic": "So/Such ... That",
  "question": "The earliest mechanical clocks, built in European towers during the fourteenth century, were _______ that they often had to be reset every day against a sundial.",
  "options": [
   "such inaccurate",
   "very inaccurate",
   "too inaccurate",
   "so inaccurate"
  ],
  "answer": 3,
  "explanation": "Before an adjective with no noun, the result structure is \"so + adjective + that.\" \"such\" must be followed by a noun phrase, and \"too\" and \"very\" cannot be followed by a \"that\" result clause.",
  "detail": "\"So ... that\" structure"
 },
 {
  "id": "P25-S13",
  "part": "Part A: Structure",
  "topic": "Subjunctive",
  "question": "The International Meridian Conference of 1884 recommended that the meridian passing through Greenwich, England, _______ as the prime meridian for measuring longitude around the world.",
  "options": [
   "it be adopted",
   "adopting",
   "be adopted",
   "to be adopted"
  ],
  "answer": 2,
  "explanation": "After \"recommended that,\" the verb is in the base-form subjunctive, here the passive \"be adopted.\" \"to be adopted\" is an infinitive and gives the clause no verb, and \"it be adopted\" adds a second subject.",
  "detail": "Subjunctive after \"recommend that\""
 },
 {
  "id": "P25-S14",
  "part": "Part A: Structure",
  "topic": "Cleft Sentences (It is/was ... that)",
  "question": "_______ the base-sixty counting system of ancient Mesopotamia that the practice of dividing each hour into sixty minutes ultimately had its roots, as most historians of timekeeping agree.",
  "options": [
   "It was",
   "It was in",
   "In which",
   "Was it in"
  ],
  "answer": 1,
  "explanation": "This is a cleft sentence focusing on a prepositional phrase: \"It was in ... that the practice had its roots.\" \"It was\" alone drops the preposition that \"had its roots\" needs, and \"Was it in\" turns the statement into a question.",
  "detail": "Cleft sentence (\"It was ... that\")"
 },
 {
  "id": "P25-S15",
  "part": "Part A: Structure",
  "topic": "Participial Phrases",
  "question": "Designed in the eighteenth century to keep accurate time aboard rolling ships, _______ allowed navigators to determine their longitude far more reliably than had previously been possible.",
  "options": [
   "navigators said John Harrison's chronometer",
   "John Harrison built a chronometer that",
   "it was John Harrison's chronometer",
   "John Harrison's marine chronometer"
  ],
  "answer": 3,
  "explanation": "The opening phrase \"Designed ... to keep accurate time\" must modify the thing that was designed, so the subject must be \"John Harrison's marine chronometer.\" \"John Harrison built a chronometer that\" makes Harrison the thing that was designed, a dangling modifier.",
  "detail": "Introductory participial phrase with correct agent"
 },
 {
  "id": "P25-W01",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "precision",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of the atomic clocks ",
    "underline": false
   },
   {
    "text": "used aboard",
    "underline": true,
    "label": "B"
   },
   {
    "text": " navigation satellites ",
    "underline": false
   },
   {
    "text": "is so",
    "underline": true,
    "label": "C"
   },
   {
    "text": " great that even errors of a few billionths of a second ",
    "underline": false
   },
   {
    "text": "becomes",
    "underline": true,
    "label": "D"
   },
   {
    "text": " significant for receivers on the ground.",
    "underline": false
   }
  ],
  "options": [
   "precision",
   "used aboard",
   "is so",
   "becomes"
  ],
  "answer": 3,
  "correction": "becomes → become",
  "explanation": "The plural subject \"errors\" (separated from the verb by \"of a few billionths of a second\") needs the plural verb \"become,\" not \"becomes.\"",
  "detail": "Subject-verb agreement"
 },
 {
  "id": "P25-W02",
  "part": "Part B: Written Expression",
  "topic": "Pronoun Agreement",
  "sentenceParts": [
   {
    "text": "Most ancient ",
    "underline": false
   },
   {
    "text": "civilizations",
    "underline": true,
    "label": "A"
   },
   {
    "text": " developed ",
    "underline": false
   },
   {
    "text": "its",
    "underline": true,
    "label": "B"
   },
   {
    "text": " own calendars, ",
    "underline": false
   },
   {
    "text": "basing them",
    "underline": true,
    "label": "C"
   },
   {
    "text": " on the observed cycles of the moon, the sun, ",
    "underline": false
   },
   {
    "text": "or both",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "civilizations",
   "its",
   "basing them",
   "or both"
  ],
  "answer": 1,
  "correction": "its → their",
  "explanation": "The pronoun refers to the plural noun \"civilizations,\" so it must be \"their,\" not the singular \"its.\"",
  "detail": "Pronoun-antecedent agreement"
 },
 {
  "id": "P25-W03",
  "part": "Part B: Written Expression",
  "topic": "Countable & Uncountable Nouns",
  "sentenceParts": [
   {
    "text": "Because twelve lunar months ",
    "underline": false
   },
   {
    "text": "fall short",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of a solar year by roughly eleven days, a purely lunar calendar ",
    "underline": false
   },
   {
    "text": "loses",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a considerable ",
    "underline": false
   },
   {
    "text": "amount of",
    "underline": true,
    "label": "C"
   },
   {
    "text": " days ",
    "underline": false
   },
   {
    "text": "relative to",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the seasons each year.",
    "underline": false
   }
  ],
  "options": [
   "fall short",
   "loses",
   "amount of",
   "relative to"
  ],
  "answer": 2,
  "correction": "amount of → number of",
  "explanation": "\"Days\" is a countable plural noun, so it takes \"number of\"; \"amount of\" is used with uncountable nouns.",
  "detail": "Countable vs. uncountable noun"
 },
 {
  "id": "P25-W04",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "A well-made pendulum clock, ",
    "underline": false
   },
   {
    "text": "kept in",
    "underline": true,
    "label": "A"
   },
   {
    "text": " a room of ",
    "underline": false
   },
   {
    "text": "fairly constant",
    "underline": true,
    "label": "B"
   },
   {
    "text": " temperature, ",
    "underline": false
   },
   {
    "text": "is capable",
    "underline": true,
    "label": "C"
   },
   {
    "text": " of keeping time to within a few seconds a week, yet even the finest such clock will ",
    "underline": false
   },
   {
    "text": "eventually drifts",
    "underline": true,
    "label": "D"
   },
   {
    "text": " without adjustment.",
    "underline": false
   }
  ],
  "options": [
   "kept in",
   "fairly constant",
   "is capable",
   "eventually drifts"
  ],
  "answer": 3,
  "correction": "eventually drifts → eventually drift",
  "explanation": "A modal such as \"will\" must be followed by the base form of the verb, so \"will eventually drifts\" should be \"will eventually drift.\"",
  "detail": "Verb form after a modal"
 },
 {
  "id": "P25-W05",
  "part": "Part B: Written Expression",
  "topic": "Verb Forms",
  "sentenceParts": [
   {
    "text": "By the 1850s, factories in Connecticut ",
    "underline": false
   },
   {
    "text": "had begun",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "producing",
    "underline": true,
    "label": "B"
   },
   {
    "text": " inexpensive brass clocks ",
    "underline": false
   },
   {
    "text": "so efficiently",
    "underline": true,
    "label": "C"
   },
   {
    "text": " that the price of a reliable clock ",
    "underline": false
   },
   {
    "text": "had fell",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to a level that most families could afford.",
    "underline": false
   }
  ],
  "options": [
   "had begun",
   "producing",
   "so efficiently",
   "had fell"
  ],
  "answer": 3,
  "correction": "had fell → had fallen",
  "explanation": "The past perfect requires the past participle; the past participle of \"fall\" is \"fallen,\" not the simple past \"fell.\"",
  "detail": "Irregular past participle"
 },
 {
  "id": "P25-W06",
  "part": "Part B: Written Expression",
  "topic": "Gerunds & Infinitives",
  "sentenceParts": [
   {
    "text": "In recent years, international timekeeping ",
    "underline": false
   },
   {
    "text": "authorities",
    "underline": true,
    "label": "A"
   },
   {
    "text": " have ",
    "underline": false
   },
   {
    "text": "considered to eliminate",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the leap second, ",
    "underline": false
   },
   {
    "text": "partly because",
    "underline": true,
    "label": "C"
   },
   {
    "text": " its irregular insertion causes problems for computer networks ",
    "underline": false
   },
   {
    "text": "that depend",
    "underline": true,
    "label": "D"
   },
   {
    "text": " on precise time.",
    "underline": false
   }
  ],
  "options": [
   "authorities",
   "considered to eliminate",
   "partly because",
   "that depend"
  ],
  "answer": 1,
  "correction": "considered to eliminate → considered eliminating",
  "explanation": "The verb \"consider\" is followed by a gerund, not an infinitive, so it should be \"considered eliminating.\"",
  "detail": "Gerund vs. infinitive"
 },
 {
  "id": "P25-W07",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "remarkable accurate",
    "underline": true,
    "label": "A"
   },
   {
    "text": " quartz watch, which became ",
    "underline": false
   },
   {
    "text": "widely available",
    "underline": true,
    "label": "B"
   },
   {
    "text": " in the 1970s, ",
    "underline": false
   },
   {
    "text": "relies on",
    "underline": true,
    "label": "C"
   },
   {
    "text": " a tiny crystal that vibrates ",
    "underline": false
   },
   {
    "text": "at a",
    "underline": true,
    "label": "D"
   },
   {
    "text": " steady frequency when an electric current is applied.",
    "underline": false
   }
  ],
  "options": [
   "remarkable accurate",
   "widely available",
   "relies on",
   "at a"
  ],
  "answer": 0,
  "correction": "remarkable accurate → remarkably accurate",
  "explanation": "An adverb is needed to modify the adjective \"accurate,\" so \"remarkable\" should be \"remarkably.\"",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P25-W08",
  "part": "Part B: Written Expression",
  "topic": "Prepositions",
  "sentenceParts": [
   {
    "text": "Customary units such as the foot and the pound ",
    "underline": false
   },
   {
    "text": "remain",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "on wide",
    "underline": true,
    "label": "B"
   },
   {
    "text": " use in the United States, ",
    "underline": false
   },
   {
    "text": "even though",
    "underline": true,
    "label": "C"
   },
   {
    "text": " nearly every other nation ",
    "underline": false
   },
   {
    "text": "has adopted",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the metric system for everyday purposes.",
    "underline": false
   }
  ],
  "options": [
   "remain",
   "on wide",
   "even though",
   "has adopted"
  ],
  "answer": 1,
  "correction": "on wide → in wide",
  "explanation": "The fixed expression is \"in use\" (here \"in wide use\"); the preposition \"on\" is incorrect.",
  "detail": "Preposition in a fixed expression"
 },
 {
  "id": "P25-W09",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "accurate",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of a sundial depends ",
    "underline": false
   },
   {
    "text": "largely on",
    "underline": true,
    "label": "B"
   },
   {
    "text": " whether its gnomon ",
    "underline": false
   },
   {
    "text": "is aligned",
    "underline": true,
    "label": "C"
   },
   {
    "text": " parallel to the Earth's axis, which requires ",
    "underline": false
   },
   {
    "text": "pointing it",
    "underline": true,
    "label": "D"
   },
   {
    "text": " toward the celestial pole.",
    "underline": false
   }
  ],
  "options": [
   "accurate",
   "largely on",
   "is aligned",
   "pointing it"
  ],
  "answer": 0,
  "correction": "accurate → accuracy",
  "explanation": "After \"The\" and before \"of,\" a noun is required as the subject, so the adjective \"accurate\" should be the noun \"accuracy.\"",
  "detail": "Word form (noun vs. adjective)"
 },
 {
  "id": "P25-W10",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "The Long Count, ",
    "underline": false
   },
   {
    "text": "one of",
    "underline": true,
    "label": "A"
   },
   {
    "text": " several calendars ",
    "underline": false
   },
   {
    "text": "who",
    "underline": true,
    "label": "B"
   },
   {
    "text": " the ancient Maya maintained, recorded dates ",
    "underline": false
   },
   {
    "text": "by counting",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the days that ",
    "underline": false
   },
   {
    "text": "had elapsed",
    "underline": true,
    "label": "D"
   },
   {
    "text": " since a mythical starting point.",
    "underline": false
   }
  ],
  "options": [
   "one of",
   "who",
   "by counting",
   "had elapsed"
  ],
  "answer": 1,
  "correction": "who → which",
  "explanation": "\"Who\" refers only to people; the antecedent \"calendars\" is a thing, so the relative pronoun should be \"which\" (or \"that\").",
  "detail": "Pronoun form (who vs. which)"
 },
 {
  "id": "P25-W11",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "Several calendar",
    "underline": true,
    "label": "A"
   },
   {
    "text": " still in use today, including the Hebrew and Chinese calendars, ",
    "underline": false
   },
   {
    "text": "combine",
    "underline": true,
    "label": "B"
   },
   {
    "text": " lunar months with ",
    "underline": false
   },
   {
    "text": "occasional",
    "underline": true,
    "label": "C"
   },
   {
    "text": " extra months ",
    "underline": false
   },
   {
    "text": "so that",
    "underline": true,
    "label": "D"
   },
   {
    "text": " major festivals stay in their proper seasons.",
    "underline": false
   }
  ],
  "options": [
   "Several calendar",
   "combine",
   "occasional",
   "so that"
  ],
  "answer": 0,
  "correction": "Several calendar → Several calendars",
  "explanation": "The quantifier \"several\" must be followed by a plural countable noun, so \"calendar\" should be \"calendars.\"",
  "detail": "Plural noun after a quantifier"
 },
 {
  "id": "P25-W12",
  "part": "Part B: Written Expression",
  "topic": "-ing vs. -ed Adjectives",
  "sentenceParts": [
   {
    "text": "Before 1883, passengers ",
    "underline": false
   },
   {
    "text": "traveling",
    "underline": true,
    "label": "A"
   },
   {
    "text": " across the United States ",
    "underline": false
   },
   {
    "text": "were often",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "frustrating",
    "underline": true,
    "label": "C"
   },
   {
    "text": " by the dozens of different local times ",
    "underline": false
   },
   {
    "text": "observed by",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the various railroads.",
    "underline": false
   }
  ],
  "options": [
   "traveling",
   "were often",
   "frustrating",
   "observed by"
  ],
  "answer": 2,
  "correction": "frustrating → frustrated",
  "explanation": "The passengers experienced the feeling, and \"by\" introduces its cause, so the past participle \"frustrated\" is needed, not \"frustrating.\"",
  "detail": "Participial adjective (-ing vs. -ed)"
 },
 {
  "id": "P25-W13",
  "part": "Part B: Written Expression",
  "topic": "Comparatives & Superlatives",
  "sentenceParts": [
   {
    "text": "Although cesium clocks ",
    "underline": false
   },
   {
    "text": "are among",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the most reliable ",
    "underline": false
   },
   {
    "text": "instruments",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ever built, the optical clocks ",
    "underline": false
   },
   {
    "text": "now being",
    "underline": true,
    "label": "C"
   },
   {
    "text": " developed in laboratories are ",
    "underline": false
   },
   {
    "text": "even more stabler",
    "underline": true,
    "label": "D"
   },
   {
    "text": ".",
    "underline": false
   }
  ],
  "options": [
   "are among",
   "instruments",
   "now being",
   "even more stabler"
  ],
  "answer": 3,
  "correction": "even more stabler → even more stable",
  "explanation": "A comparative uses either \"more\" or \"-er,\" never both, so \"more stabler\" should be \"more stable.\"",
  "detail": "Comparative form"
 },
 {
  "id": "P25-W14",
  "part": "Part B: Written Expression",
  "topic": "Articles",
  "sentenceParts": [
   {
    "text": "For more than a century the kilogram ",
    "underline": false
   },
   {
    "text": "was defined",
    "underline": true,
    "label": "A"
   },
   {
    "text": " by a metal cylinder ",
    "underline": false
   },
   {
    "text": "stored",
    "underline": true,
    "label": "B"
   },
   {
    "text": " near Paris, but since 2019 it has been ",
    "underline": false
   },
   {
    "text": "based on",
    "underline": true,
    "label": "C"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "an universal",
    "underline": true,
    "label": "D"
   },
   {
    "text": " constant of nature known as Planck's constant.",
    "underline": false
   }
  ],
  "options": [
   "was defined",
   "stored",
   "based on",
   "an universal"
  ],
  "answer": 3,
  "correction": "an universal → a universal",
  "explanation": "\"Universal\" begins with a consonant sound (/j/), so the article must be \"a,\" not \"an.\"",
  "detail": "Article"
 },
 {
  "id": "P25-W15",
  "part": "Part B: Written Expression",
  "topic": "Parallel Structure",
  "sentenceParts": [
   {
    "text": "A traditional mechanical watch ",
    "underline": false
   },
   {
    "text": "contains",
    "underline": true,
    "label": "A"
   },
   {
    "text": " a mainspring that stores energy, a balance wheel that ",
    "underline": false
   },
   {
    "text": "regulates",
    "underline": true,
    "label": "B"
   },
   {
    "text": " its rhythm, ",
    "underline": false
   },
   {
    "text": "gears transmit",
    "underline": true,
    "label": "C"
   },
   {
    "text": " power, and a dial ",
    "underline": false
   },
   {
    "text": "on which",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the hands show the time.",
    "underline": false
   }
  ],
  "options": [
   "contains",
   "regulates",
   "gears transmit",
   "on which"
  ],
  "answer": 2,
  "correction": "gears transmit → gears that transmit",
  "explanation": "Every item in the series is a noun followed by a modifier (\"a mainspring that stores,\" \"a balance wheel that regulates\"), so the third item must be \"gears that transmit,\" not the clause \"gears transmit.\"",
  "detail": "Parallel structure"
 },
 {
  "id": "P25-W16",
  "part": "Part B: Written Expression",
  "topic": "Adjective (Relative) Clauses",
  "sentenceParts": [
   {
    "text": "The prime meridian, ",
    "underline": false
   },
   {
    "text": "established",
    "underline": true,
    "label": "A"
   },
   {
    "text": " by international agreement in 1884, ",
    "underline": false
   },
   {
    "text": "passes through",
    "underline": true,
    "label": "B"
   },
   {
    "text": " Greenwich, the London district ",
    "underline": false
   },
   {
    "text": "which",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the Royal Observatory ",
    "underline": false
   },
   {
    "text": "was founded",
    "underline": true,
    "label": "D"
   },
   {
    "text": " in 1675.",
    "underline": false
   }
  ],
  "options": [
   "established",
   "passes through",
   "which",
   "was founded"
  ],
  "answer": 2,
  "correction": "which → where",
  "explanation": "The relative clause describes a place in which something happened and has no missing subject or object, so \"where\" (or \"in which\") is needed, not \"which.\"",
  "detail": "Relative pronoun misuse"
 },
 {
  "id": "P25-W17",
  "part": "Part B: Written Expression",
  "topic": "Redundancy",
  "sentenceParts": [
   {
    "text": "In most of the United States, clocks ",
    "underline": false
   },
   {
    "text": "are set",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ahead one hour ",
    "underline": false
   },
   {
    "text": "in March",
    "underline": true,
    "label": "B"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "to observe",
    "underline": true,
    "label": "C"
   },
   {
    "text": " daylight saving time, and in November they ",
    "underline": false
   },
   {
    "text": "return back",
    "underline": true,
    "label": "D"
   },
   {
    "text": " to standard time.",
    "underline": false
   }
  ],
  "options": [
   "are set",
   "in March",
   "to observe",
   "return back"
  ],
  "answer": 3,
  "correction": "return back → return",
  "explanation": "\"Return\" already means \"go back,\" so \"return back\" is redundant; \"back\" should be removed.",
  "detail": "Redundancy"
 },
 {
  "id": "P25-W18",
  "part": "Part B: Written Expression",
  "topic": "Double Negatives",
  "sentenceParts": [
   {
    "text": "The Julian calendar, ",
    "underline": false
   },
   {
    "text": "introduced",
    "underline": true,
    "label": "A"
   },
   {
    "text": " by Julius Caesar, ",
    "underline": false
   },
   {
    "text": "inserted",
    "underline": true,
    "label": "B"
   },
   {
    "text": " a leap day every fourth year without ",
    "underline": false
   },
   {
    "text": "no exceptions",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", so it ",
    "underline": false
   },
   {
    "text": "gradually drifted",
    "underline": true,
    "label": "D"
   },
   {
    "text": " out of step with the solar year by about one day every 128 years.",
    "underline": false
   }
  ],
  "options": [
   "introduced",
   "inserted",
   "no exceptions",
   "gradually drifted"
  ],
  "answer": 2,
  "correction": "no exceptions → exception",
  "explanation": "\"Without\" is already negative, so adding \"no\" creates a double negative; the correct phrase is \"without exception.\"",
  "detail": "Double negative"
 },
 {
  "id": "P25-W19",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "Although Pope Gregory XIII ",
    "underline": false
   },
   {
    "text": "introduced",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the new calendar in 1582, Britain and its American colonies ",
    "underline": false
   },
   {
    "text": "have not adopted",
    "underline": true,
    "label": "B"
   },
   {
    "text": " it until 1752, ",
    "underline": false
   },
   {
    "text": "when eleven",
    "underline": true,
    "label": "C"
   },
   {
    "text": " days ",
    "underline": false
   },
   {
    "text": "were dropped",
    "underline": true,
    "label": "D"
   },
   {
    "text": " from September.",
    "underline": false
   }
  ],
  "options": [
   "introduced",
   "have not adopted",
   "when eleven",
   "were dropped"
  ],
  "answer": 1,
  "correction": "have not adopted → did not adopt",
  "explanation": "The specific past time \"until 1752\" requires the simple past, so the present perfect \"have not adopted\" should be \"did not adopt.\"",
  "detail": "Tense with a time marker"
 },
 {
  "id": "P25-W20",
  "part": "Part B: Written Expression",
  "topic": "Singular & Plural Nouns",
  "sentenceParts": [
   {
    "text": "An equinox, ",
    "underline": false
   },
   {
    "text": "an astronomical",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "phenomena",
    "underline": true,
    "label": "B"
   },
   {
    "text": " that occurs twice a year, ",
    "underline": false
   },
   {
    "text": "marks",
    "underline": true,
    "label": "C"
   },
   {
    "text": " the moment when the sun ",
    "underline": false
   },
   {
    "text": "crosses",
    "underline": true,
    "label": "D"
   },
   {
    "text": " the celestial equator.",
    "underline": false
   }
  ],
  "options": [
   "an astronomical",
   "phenomena",
   "marks",
   "crosses"
  ],
  "answer": 1,
  "correction": "phenomena → phenomenon",
  "explanation": "After the singular article \"an\" and with the singular verb \"occurs,\" the singular form \"phenomenon\" is needed; \"phenomena\" is plural.",
  "detail": "Irregular plural noun"
 },
 {
  "id": "P25-W21",
  "part": "Part B: Written Expression",
  "topic": "Adjective vs. Adverb",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "relative simple",
    "underline": true,
    "label": "A"
   },
   {
    "text": " design of the ancient water clock ",
    "underline": false
   },
   {
    "text": "allowed",
    "underline": true,
    "label": "B"
   },
   {
    "text": " time to be measured ",
    "underline": false
   },
   {
    "text": "at night",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", when sundials ",
    "underline": false
   },
   {
    "text": "were of",
    "underline": true,
    "label": "D"
   },
   {
    "text": " no use.",
    "underline": false
   }
  ],
  "options": [
   "relative simple",
   "allowed",
   "at night",
   "were of"
  ],
  "answer": 0,
  "correction": "relative simple → relatively simple",
  "explanation": "An adverb must modify the adjective \"simple,\" so \"relative\" should be \"relatively.\"",
  "detail": "Adjective vs. adverb"
 },
 {
  "id": "P25-W22",
  "part": "Part B: Written Expression",
  "topic": "Word Forms",
  "sentenceParts": [
   {
    "text": "The ",
    "underline": false
   },
   {
    "text": "introduce",
    "underline": true,
    "label": "A"
   },
   {
    "text": " of standard time zones in 1883 ",
    "underline": false
   },
   {
    "text": "made it",
    "underline": true,
    "label": "B"
   },
   {
    "text": " possible for railroads to publish ",
    "underline": false
   },
   {
    "text": "timetables that",
    "underline": true,
    "label": "C"
   },
   {
    "text": " travelers could read ",
    "underline": false
   },
   {
    "text": "without converting",
    "underline": true,
    "label": "D"
   },
   {
    "text": " between dozens of local times.",
    "underline": false
   }
  ],
  "options": [
   "introduce",
   "made it",
   "timetables that",
   "without converting"
  ],
  "answer": 0,
  "correction": "introduce → introduction",
  "explanation": "The subject after \"The\" must be a noun, so the verb \"introduce\" should be the noun \"introduction.\"",
  "detail": "Word form (noun vs. verb)"
 },
 {
  "id": "P25-W23",
  "part": "Part B: Written Expression",
  "topic": "Word Choice",
  "sentenceParts": [
   {
    "text": "Travelers ",
    "underline": false
   },
   {
    "text": "moving",
    "underline": true,
    "label": "A"
   },
   {
    "text": " eastward across the United States ",
    "underline": false
   },
   {
    "text": "must set",
    "underline": true,
    "label": "B"
   },
   {
    "text": " their watches ahead one hour each time they pass from one time zone ",
    "underline": false
   },
   {
    "text": "into other",
    "underline": true,
    "label": "C"
   },
   {
    "text": ", ",
    "underline": false
   },
   {
    "text": "a practice",
    "underline": true,
    "label": "D"
   },
   {
    "text": " that quickly becomes routine on long trips.",
    "underline": false
   }
  ],
  "options": [
   "moving",
   "must set",
   "into other",
   "a practice"
  ],
  "answer": 2,
  "correction": "into other → into another",
  "explanation": "\"Other\" cannot stand alone as a singular pronoun after a preposition; to mean \"one more time zone\" the sentence needs \"another\" (= another time zone), which pairs with \"from one time zone\".",
  "detail": "Word choice (other vs. another)"
 },
 {
  "id": "P25-W24",
  "part": "Part B: Written Expression",
  "topic": "Verb Tense",
  "sentenceParts": [
   {
    "text": "More than two thousand years ago, the Romans ",
    "underline": false
   },
   {
    "text": "have divided",
    "underline": true,
    "label": "A"
   },
   {
    "text": " the period of daylight into twelve hours ",
    "underline": false
   },
   {
    "text": "whose length",
    "underline": true,
    "label": "B"
   },
   {
    "text": " varied ",
    "underline": false
   },
   {
    "text": "with the",
    "underline": true,
    "label": "C"
   },
   {
    "text": " seasons, ",
    "underline": false
   },
   {
    "text": "so that",
    "underline": true,
    "label": "D"
   },
   {
    "text": " a summer hour was longer than a winter one.",
    "underline": false
   }
  ],
  "options": [
   "have divided",
   "whose length",
   "with the",
   "so that"
  ],
  "answer": 0,
  "correction": "have divided → divided",
  "explanation": "The time marker \"ago\" requires the simple past, so the present perfect \"have divided\" should be \"divided.\"",
  "detail": "Tense with a time marker"
 },
 {
  "id": "P25-W25",
  "part": "Part B: Written Expression",
  "topic": "Subject-Verb Agreement",
  "sentenceParts": [
   {
    "text": "Each of the twelve months in the Gregorian calendar ",
    "underline": false
   },
   {
    "text": "contain",
    "underline": true,
    "label": "A"
   },
   {
    "text": " ",
    "underline": false
   },
   {
    "text": "at least",
    "underline": true,
    "label": "B"
   },
   {
    "text": " twenty-eight days, ",
    "underline": false
   },
   {
    "text": "but only",
    "underline": true,
    "label": "C"
   },
   {
    "text": " February ",
    "underline": false
   },
   {
    "text": "ever has",
    "underline": true,
    "label": "D"
   },
   {
    "text": " fewer than thirty.",
    "underline": false
   }
  ],
  "options": [
   "contain",
   "at least",
   "but only",
   "ever has"
  ],
  "answer": 0,
  "correction": "contain → contains",
  "explanation": "The subject is \"Each,\" which is singular, so the verb must be \"contains\"; the plural phrase \"of the twelve months\" does not change the subject.",
  "detail": "Subject-verb agreement"
 }
];

const testPackages = [
 {
  "id": 1,
  "name": "Test 01 — Astronomy & Space",
  "questionIds": [
   "P01-S01",
   "P01-S02",
   "P01-S03",
   "P01-S04",
   "P01-S05",
   "P01-S06",
   "P01-S07",
   "P01-S08",
   "P01-S09",
   "P01-S10",
   "P01-S11",
   "P01-S12",
   "P01-S13",
   "P01-S14",
   "P01-S15",
   "P01-W01",
   "P01-W02",
   "P01-W03",
   "P01-W04",
   "P01-W05",
   "P01-W06",
   "P01-W07",
   "P01-W08",
   "P01-W09",
   "P01-W10",
   "P01-W11",
   "P01-W12",
   "P01-W13",
   "P01-W14",
   "P01-W15",
   "P01-W16",
   "P01-W17",
   "P01-W18",
   "P01-W19",
   "P01-W20",
   "P01-W21",
   "P01-W22",
   "P01-W23",
   "P01-W24",
   "P01-W25"
  ]
 },
 {
  "id": 2,
  "name": "Test 02 — U.S. History & Government",
  "questionIds": [
   "P02-S01",
   "P02-S02",
   "P02-S03",
   "P02-S04",
   "P02-S05",
   "P02-S06",
   "P02-S07",
   "P02-S08",
   "P02-S09",
   "P02-S10",
   "P02-S11",
   "P02-S12",
   "P02-S13",
   "P02-S14",
   "P02-S15",
   "P02-W01",
   "P02-W02",
   "P02-W03",
   "P02-W04",
   "P02-W05",
   "P02-W06",
   "P02-W07",
   "P02-W08",
   "P02-W09",
   "P02-W10",
   "P02-W11",
   "P02-W12",
   "P02-W13",
   "P02-W14",
   "P02-W15",
   "P02-W16",
   "P02-W17",
   "P02-W18",
   "P02-W19",
   "P02-W20",
   "P02-W21",
   "P02-W22",
   "P02-W23",
   "P02-W24",
   "P02-W25"
  ]
 },
 {
  "id": 3,
  "name": "Test 03 — Biology",
  "questionIds": [
   "P03-S01",
   "P03-S02",
   "P03-S03",
   "P03-S04",
   "P03-S05",
   "P03-S06",
   "P03-S07",
   "P03-S08",
   "P03-S09",
   "P03-S10",
   "P03-S11",
   "P03-S12",
   "P03-S13",
   "P03-S14",
   "P03-S15",
   "P03-W01",
   "P03-W02",
   "P03-W03",
   "P03-W04",
   "P03-W05",
   "P03-W06",
   "P03-W07",
   "P03-W08",
   "P03-W09",
   "P03-W10",
   "P03-W11",
   "P03-W12",
   "P03-W13",
   "P03-W14",
   "P03-W15",
   "P03-W16",
   "P03-W17",
   "P03-W18",
   "P03-W19",
   "P03-W20",
   "P03-W21",
   "P03-W22",
   "P03-W23",
   "P03-W24",
   "P03-W25"
  ]
 },
 {
  "id": 4,
  "name": "Test 04 — Geology, Oceans & Weather",
  "questionIds": [
   "P04-S01",
   "P04-S02",
   "P04-S03",
   "P04-S04",
   "P04-S05",
   "P04-S06",
   "P04-S07",
   "P04-S08",
   "P04-S09",
   "P04-S10",
   "P04-S11",
   "P04-S12",
   "P04-S13",
   "P04-S14",
   "P04-S15",
   "P04-W01",
   "P04-W02",
   "P04-W03",
   "P04-W04",
   "P04-W05",
   "P04-W06",
   "P04-W07",
   "P04-W08",
   "P04-W09",
   "P04-W10",
   "P04-W11",
   "P04-W12",
   "P04-W13",
   "P04-W14",
   "P04-W15",
   "P04-W16",
   "P04-W17",
   "P04-W18",
   "P04-W19",
   "P04-W20",
   "P04-W21",
   "P04-W22",
   "P04-W23",
   "P04-W24",
   "P04-W25"
  ]
 },
 {
  "id": 5,
  "name": "Test 05 — Art, Music & Literature",
  "questionIds": [
   "P05-S01",
   "P05-S02",
   "P05-S03",
   "P05-S04",
   "P05-S05",
   "P05-S06",
   "P05-S07",
   "P05-S08",
   "P05-S09",
   "P05-S10",
   "P05-S11",
   "P05-S12",
   "P05-S13",
   "P05-S14",
   "P05-S15",
   "P05-W01",
   "P05-W02",
   "P05-W03",
   "P05-W04",
   "P05-W05",
   "P05-W06",
   "P05-W07",
   "P05-W08",
   "P05-W09",
   "P05-W10",
   "P05-W11",
   "P05-W12",
   "P05-W13",
   "P05-W14",
   "P05-W15",
   "P05-W16",
   "P05-W17",
   "P05-W18",
   "P05-W19",
   "P05-W20",
   "P05-W21",
   "P05-W22",
   "P05-W23",
   "P05-W24",
   "P05-W25"
  ]
 },
 {
  "id": 6,
  "name": "Test 06 — Economics, Business & Technology",
  "questionIds": [
   "P06-S01",
   "P06-S02",
   "P06-S03",
   "P06-S04",
   "P06-S05",
   "P06-S06",
   "P06-S07",
   "P06-S08",
   "P06-S09",
   "P06-S10",
   "P06-S11",
   "P06-S12",
   "P06-S13",
   "P06-S14",
   "P06-S15",
   "P06-W01",
   "P06-W02",
   "P06-W03",
   "P06-W04",
   "P06-W05",
   "P06-W06",
   "P06-W07",
   "P06-W08",
   "P06-W09",
   "P06-W10",
   "P06-W11",
   "P06-W12",
   "P06-W13",
   "P06-W14",
   "P06-W15",
   "P06-W16",
   "P06-W17",
   "P06-W18",
   "P06-W19",
   "P06-W20",
   "P06-W21",
   "P06-W22",
   "P06-W23",
   "P06-W24",
   "P06-W25"
  ]
 },
 {
  "id": 7,
  "name": "Test 07 — Anthropology, Archaeology & Linguistics",
  "questionIds": [
   "P07-S01",
   "P07-S02",
   "P07-S03",
   "P07-S04",
   "P07-S05",
   "P07-S06",
   "P07-S07",
   "P07-S08",
   "P07-S09",
   "P07-S10",
   "P07-S11",
   "P07-S12",
   "P07-S13",
   "P07-S14",
   "P07-S15",
   "P07-W01",
   "P07-W02",
   "P07-W03",
   "P07-W04",
   "P07-W05",
   "P07-W06",
   "P07-W07",
   "P07-W08",
   "P07-W09",
   "P07-W10",
   "P07-W11",
   "P07-W12",
   "P07-W13",
   "P07-W14",
   "P07-W15",
   "P07-W16",
   "P07-W17",
   "P07-W18",
   "P07-W19",
   "P07-W20",
   "P07-W21",
   "P07-W22",
   "P07-W23",
   "P07-W24",
   "P07-W25"
  ]
 },
 {
  "id": 8,
  "name": "Test 08 — Medicine, Chemistry & Physics",
  "questionIds": [
   "P08-S01",
   "P08-S02",
   "P08-S03",
   "P08-S04",
   "P08-S05",
   "P08-S06",
   "P08-S07",
   "P08-S08",
   "P08-S09",
   "P08-S10",
   "P08-S11",
   "P08-S12",
   "P08-S13",
   "P08-S14",
   "P08-S15",
   "P08-W01",
   "P08-W02",
   "P08-W03",
   "P08-W04",
   "P08-W05",
   "P08-W06",
   "P08-W07",
   "P08-W08",
   "P08-W09",
   "P08-W10",
   "P08-W11",
   "P08-W12",
   "P08-W13",
   "P08-W14",
   "P08-W15",
   "P08-W16",
   "P08-W17",
   "P08-W18",
   "P08-W19",
   "P08-W20",
   "P08-W21",
   "P08-W22",
   "P08-W23",
   "P08-W24",
   "P08-W25"
  ]
 },
 {
  "id": 9,
  "name": "Test 09 — Architecture, Cities & Transportation",
  "questionIds": [
   "P09-S01",
   "P09-S02",
   "P09-S03",
   "P09-S04",
   "P09-S05",
   "P09-S06",
   "P09-S07",
   "P09-S08",
   "P09-S09",
   "P09-S10",
   "P09-S11",
   "P09-S12",
   "P09-S13",
   "P09-S14",
   "P09-S15",
   "P09-W01",
   "P09-W02",
   "P09-W03",
   "P09-W04",
   "P09-W05",
   "P09-W06",
   "P09-W07",
   "P09-W08",
   "P09-W09",
   "P09-W10",
   "P09-W11",
   "P09-W12",
   "P09-W13",
   "P09-W14",
   "P09-W15",
   "P09-W16",
   "P09-W17",
   "P09-W18",
   "P09-W19",
   "P09-W20",
   "P09-W21",
   "P09-W22",
   "P09-W23",
   "P09-W24",
   "P09-W25"
  ]
 },
 {
  "id": 10,
  "name": "Test 10 — Psychology, Education & Food",
  "questionIds": [
   "P10-S01",
   "P10-S02",
   "P10-S03",
   "P10-S04",
   "P10-S05",
   "P10-S06",
   "P10-S07",
   "P10-S08",
   "P10-S09",
   "P10-S10",
   "P10-S11",
   "P10-S12",
   "P10-S13",
   "P10-S14",
   "P10-S15",
   "P10-W01",
   "P10-W02",
   "P10-W03",
   "P10-W04",
   "P10-W05",
   "P10-W06",
   "P10-W07",
   "P10-W08",
   "P10-W09",
   "P10-W10",
   "P10-W11",
   "P10-W12",
   "P10-W13",
   "P10-W14",
   "P10-W15",
   "P10-W16",
   "P10-W17",
   "P10-W18",
   "P10-W19",
   "P10-W20",
   "P10-W21",
   "P10-W22",
   "P10-W23",
   "P10-W24",
   "P10-W25"
  ]
 },
 {
  "id": 11,
  "name": "Test 11 — Sports & Games",
  "questionIds": [
   "P11-S01",
   "P11-S02",
   "P11-S03",
   "P11-S04",
   "P11-S05",
   "P11-S06",
   "P11-S07",
   "P11-S08",
   "P11-S09",
   "P11-S10",
   "P11-S11",
   "P11-S12",
   "P11-S13",
   "P11-S14",
   "P11-S15",
   "P11-W01",
   "P11-W02",
   "P11-W03",
   "P11-W04",
   "P11-W05",
   "P11-W06",
   "P11-W07",
   "P11-W08",
   "P11-W09",
   "P11-W10",
   "P11-W11",
   "P11-W12",
   "P11-W13",
   "P11-W14",
   "P11-W15",
   "P11-W16",
   "P11-W17",
   "P11-W18",
   "P11-W19",
   "P11-W20",
   "P11-W21",
   "P11-W22",
   "P11-W23",
   "P11-W24",
   "P11-W25"
  ]
 },
 {
  "id": 12,
  "name": "Test 12 — Journalism & Broadcasting",
  "questionIds": [
   "P12-S01",
   "P12-S02",
   "P12-S03",
   "P12-S04",
   "P12-S05",
   "P12-S06",
   "P12-S07",
   "P12-S08",
   "P12-S09",
   "P12-S10",
   "P12-S11",
   "P12-S12",
   "P12-S13",
   "P12-S14",
   "P12-S15",
   "P12-W01",
   "P12-W02",
   "P12-W03",
   "P12-W04",
   "P12-W05",
   "P12-W06",
   "P12-W07",
   "P12-W08",
   "P12-W09",
   "P12-W10",
   "P12-W11",
   "P12-W12",
   "P12-W13",
   "P12-W14",
   "P12-W15",
   "P12-W16",
   "P12-W17",
   "P12-W18",
   "P12-W19",
   "P12-W20",
   "P12-W21",
   "P12-W22",
   "P12-W23",
   "P12-W24",
   "P12-W25"
  ]
 },
 {
  "id": 13,
  "name": "Test 13 — Energy & Environment",
  "questionIds": [
   "P13-S01",
   "P13-S02",
   "P13-S03",
   "P13-S04",
   "P13-S05",
   "P13-S06",
   "P13-S07",
   "P13-S08",
   "P13-S09",
   "P13-S10",
   "P13-S11",
   "P13-S12",
   "P13-S13",
   "P13-S14",
   "P13-S15",
   "P13-W01",
   "P13-W02",
   "P13-W03",
   "P13-W04",
   "P13-W05",
   "P13-W06",
   "P13-W07",
   "P13-W08",
   "P13-W09",
   "P13-W10",
   "P13-W11",
   "P13-W12",
   "P13-W13",
   "P13-W14",
   "P13-W15",
   "P13-W16",
   "P13-W17",
   "P13-W18",
   "P13-W19",
   "P13-W20",
   "P13-W21",
   "P13-W22",
   "P13-W23",
   "P13-W24",
   "P13-W25"
  ]
 },
 {
  "id": 14,
  "name": "Test 14 — Mathematics & Computing",
  "questionIds": [
   "P14-S01",
   "P14-S02",
   "P14-S03",
   "P14-S04",
   "P14-S05",
   "P14-S06",
   "P14-S07",
   "P14-S08",
   "P14-S09",
   "P14-S10",
   "P14-S11",
   "P14-S12",
   "P14-S13",
   "P14-S14",
   "P14-S15",
   "P14-W01",
   "P14-W02",
   "P14-W03",
   "P14-W04",
   "P14-W05",
   "P14-W06",
   "P14-W07",
   "P14-W08",
   "P14-W09",
   "P14-W10",
   "P14-W11",
   "P14-W12",
   "P14-W13",
   "P14-W14",
   "P14-W15",
   "P14-W16",
   "P14-W17",
   "P14-W18",
   "P14-W19",
   "P14-W20",
   "P14-W21",
   "P14-W22",
   "P14-W23",
   "P14-W24",
   "P14-W25"
  ]
 },
 {
  "id": 15,
  "name": "Test 15 — Exploration & Geography",
  "questionIds": [
   "P15-S01",
   "P15-S02",
   "P15-S03",
   "P15-S04",
   "P15-S05",
   "P15-S06",
   "P15-S07",
   "P15-S08",
   "P15-S09",
   "P15-S10",
   "P15-S11",
   "P15-S12",
   "P15-S13",
   "P15-S14",
   "P15-S15",
   "P15-W01",
   "P15-W02",
   "P15-W03",
   "P15-W04",
   "P15-W05",
   "P15-W06",
   "P15-W07",
   "P15-W08",
   "P15-W09",
   "P15-W10",
   "P15-W11",
   "P15-W12",
   "P15-W13",
   "P15-W14",
   "P15-W15",
   "P15-W16",
   "P15-W17",
   "P15-W18",
   "P15-W19",
   "P15-W20",
   "P15-W21",
   "P15-W22",
   "P15-W23",
   "P15-W24",
   "P15-W25"
  ]
 },
 {
  "id": 16,
  "name": "Test 16 — Theater, Dance & Film",
  "questionIds": [
   "P16-S01",
   "P16-S02",
   "P16-S03",
   "P16-S04",
   "P16-S05",
   "P16-S06",
   "P16-S07",
   "P16-S08",
   "P16-S09",
   "P16-S10",
   "P16-S11",
   "P16-S12",
   "P16-S13",
   "P16-S14",
   "P16-S15",
   "P16-W01",
   "P16-W02",
   "P16-W03",
   "P16-W04",
   "P16-W05",
   "P16-W06",
   "P16-W07",
   "P16-W08",
   "P16-W09",
   "P16-W10",
   "P16-W11",
   "P16-W12",
   "P16-W13",
   "P16-W14",
   "P16-W15",
   "P16-W16",
   "P16-W17",
   "P16-W18",
   "P16-W19",
   "P16-W20",
   "P16-W21",
   "P16-W22",
   "P16-W23",
   "P16-W24",
   "P16-W25"
  ]
 },
 {
  "id": 17,
  "name": "Test 17 — Sociology & Population",
  "questionIds": [
   "P17-S01",
   "P17-S02",
   "P17-S03",
   "P17-S04",
   "P17-S05",
   "P17-S06",
   "P17-S07",
   "P17-S08",
   "P17-S09",
   "P17-S10",
   "P17-S11",
   "P17-S12",
   "P17-S13",
   "P17-S14",
   "P17-S15",
   "P17-W01",
   "P17-W02",
   "P17-W03",
   "P17-W04",
   "P17-W05",
   "P17-W06",
   "P17-W07",
   "P17-W08",
   "P17-W09",
   "P17-W10",
   "P17-W11",
   "P17-W12",
   "P17-W13",
   "P17-W14",
   "P17-W15",
   "P17-W16",
   "P17-W17",
   "P17-W18",
   "P17-W19",
   "P17-W20",
   "P17-W21",
   "P17-W22",
   "P17-W23",
   "P17-W24",
   "P17-W25"
  ]
 },
 {
  "id": 18,
  "name": "Test 18 — Crafts & Design",
  "questionIds": [
   "P18-S01",
   "P18-S02",
   "P18-S03",
   "P18-S04",
   "P18-S05",
   "P18-S06",
   "P18-S07",
   "P18-S08",
   "P18-S09",
   "P18-S10",
   "P18-S11",
   "P18-S12",
   "P18-S13",
   "P18-S14",
   "P18-S15",
   "P18-W01",
   "P18-W02",
   "P18-W03",
   "P18-W04",
   "P18-W05",
   "P18-W06",
   "P18-W07",
   "P18-W08",
   "P18-W09",
   "P18-W10",
   "P18-W11",
   "P18-W12",
   "P18-W13",
   "P18-W14",
   "P18-W15",
   "P18-W16",
   "P18-W17",
   "P18-W18",
   "P18-W19",
   "P18-W20",
   "P18-W21",
   "P18-W22",
   "P18-W23",
   "P18-W24",
   "P18-W25"
  ]
 },
 {
  "id": 19,
  "name": "Test 19 — Public Health",
  "questionIds": [
   "P19-S01",
   "P19-S02",
   "P19-S03",
   "P19-S04",
   "P19-S05",
   "P19-S06",
   "P19-S07",
   "P19-S08",
   "P19-S09",
   "P19-S10",
   "P19-S11",
   "P19-S12",
   "P19-S13",
   "P19-S14",
   "P19-S15",
   "P19-W01",
   "P19-W02",
   "P19-W03",
   "P19-W04",
   "P19-W05",
   "P19-W06",
   "P19-W07",
   "P19-W08",
   "P19-W09",
   "P19-W10",
   "P19-W11",
   "P19-W12",
   "P19-W13",
   "P19-W14",
   "P19-W15",
   "P19-W16",
   "P19-W17",
   "P19-W18",
   "P19-W19",
   "P19-W20",
   "P19-W21",
   "P19-W22",
   "P19-W23",
   "P19-W24",
   "P19-W25"
  ]
 },
 {
  "id": 20,
  "name": "Test 20 — Insects, Microbes & Fungi",
  "questionIds": [
   "P20-S01",
   "P20-S02",
   "P20-S03",
   "P20-S04",
   "P20-S05",
   "P20-S06",
   "P20-S07",
   "P20-S08",
   "P20-S09",
   "P20-S10",
   "P20-S11",
   "P20-S12",
   "P20-S13",
   "P20-S14",
   "P20-S15",
   "P20-W01",
   "P20-W02",
   "P20-W03",
   "P20-W04",
   "P20-W05",
   "P20-W06",
   "P20-W07",
   "P20-W08",
   "P20-W09",
   "P20-W10",
   "P20-W11",
   "P20-W12",
   "P20-W13",
   "P20-W14",
   "P20-W15",
   "P20-W16",
   "P20-W17",
   "P20-W18",
   "P20-W19",
   "P20-W20",
   "P20-W21",
   "P20-W22",
   "P20-W23",
   "P20-W24",
   "P20-W25"
  ]
 },
 {
  "id": 21,
  "name": "Test 21 — Aviation & Flight",
  "questionIds": [
   "P21-S01",
   "P21-S02",
   "P21-S03",
   "P21-S04",
   "P21-S05",
   "P21-S06",
   "P21-S07",
   "P21-S08",
   "P21-S09",
   "P21-S10",
   "P21-S11",
   "P21-S12",
   "P21-S13",
   "P21-S14",
   "P21-S15",
   "P21-W01",
   "P21-W02",
   "P21-W03",
   "P21-W04",
   "P21-W05",
   "P21-W06",
   "P21-W07",
   "P21-W08",
   "P21-W09",
   "P21-W10",
   "P21-W11",
   "P21-W12",
   "P21-W13",
   "P21-W14",
   "P21-W15",
   "P21-W16",
   "P21-W17",
   "P21-W18",
   "P21-W19",
   "P21-W20",
   "P21-W21",
   "P21-W22",
   "P21-W23",
   "P21-W24",
   "P21-W25"
  ]
 },
 {
  "id": 22,
  "name": "Test 22 — Photography, Printing & Books",
  "questionIds": [
   "P22-S01",
   "P22-S02",
   "P22-S03",
   "P22-S04",
   "P22-S05",
   "P22-S06",
   "P22-S07",
   "P22-S08",
   "P22-S09",
   "P22-S10",
   "P22-S11",
   "P22-S12",
   "P22-S13",
   "P22-S14",
   "P22-S15",
   "P22-W01",
   "P22-W02",
   "P22-W03",
   "P22-W04",
   "P22-W05",
   "P22-W06",
   "P22-W07",
   "P22-W08",
   "P22-W09",
   "P22-W10",
   "P22-W11",
   "P22-W12",
   "P22-W13",
   "P22-W14",
   "P22-W15",
   "P22-W16",
   "P22-W17",
   "P22-W18",
   "P22-W19",
   "P22-W20",
   "P22-W21",
   "P22-W22",
   "P22-W23",
   "P22-W24",
   "P22-W25"
  ]
 },
 {
  "id": 23,
  "name": "Test 23 — Rivers, Lakes & Water",
  "questionIds": [
   "P23-S01",
   "P23-S02",
   "P23-S03",
   "P23-S04",
   "P23-S05",
   "P23-S06",
   "P23-S07",
   "P23-S08",
   "P23-S09",
   "P23-S10",
   "P23-S11",
   "P23-S12",
   "P23-S13",
   "P23-S14",
   "P23-S15",
   "P23-W01",
   "P23-W02",
   "P23-W03",
   "P23-W04",
   "P23-W05",
   "P23-W06",
   "P23-W07",
   "P23-W08",
   "P23-W09",
   "P23-W10",
   "P23-W11",
   "P23-W12",
   "P23-W13",
   "P23-W14",
   "P23-W15",
   "P23-W16",
   "P23-W17",
   "P23-W18",
   "P23-W19",
   "P23-W20",
   "P23-W21",
   "P23-W22",
   "P23-W23",
   "P23-W24",
   "P23-W25"
  ]
 },
 {
  "id": 24,
  "name": "Test 24 — Festivals & Traditions",
  "questionIds": [
   "P24-S01",
   "P24-S02",
   "P24-S03",
   "P24-S04",
   "P24-S05",
   "P24-S06",
   "P24-S07",
   "P24-S08",
   "P24-S09",
   "P24-S10",
   "P24-S11",
   "P24-S12",
   "P24-S13",
   "P24-S14",
   "P24-S15",
   "P24-W01",
   "P24-W02",
   "P24-W03",
   "P24-W04",
   "P24-W05",
   "P24-W06",
   "P24-W07",
   "P24-W08",
   "P24-W09",
   "P24-W10",
   "P24-W11",
   "P24-W12",
   "P24-W13",
   "P24-W14",
   "P24-W15",
   "P24-W16",
   "P24-W17",
   "P24-W18",
   "P24-W19",
   "P24-W20",
   "P24-W21",
   "P24-W22",
   "P24-W23",
   "P24-W24",
   "P24-W25"
  ]
 },
 {
  "id": 25,
  "name": "Test 25 — Clocks, Calendars & Measurement",
  "questionIds": [
   "P25-S01",
   "P25-S02",
   "P25-S03",
   "P25-S04",
   "P25-S05",
   "P25-S06",
   "P25-S07",
   "P25-S08",
   "P25-S09",
   "P25-S10",
   "P25-S11",
   "P25-S12",
   "P25-S13",
   "P25-S14",
   "P25-S15",
   "P25-W01",
   "P25-W02",
   "P25-W03",
   "P25-W04",
   "P25-W05",
   "P25-W06",
   "P25-W07",
   "P25-W08",
   "P25-W09",
   "P25-W10",
   "P25-W11",
   "P25-W12",
   "P25-W13",
   "P25-W14",
   "P25-W15",
   "P25-W16",
   "P25-W17",
   "P25-W18",
   "P25-W19",
   "P25-W20",
   "P25-W21",
   "P25-W22",
   "P25-W23",
   "P25-W24",
   "P25-W25"
  ]
 }
];
