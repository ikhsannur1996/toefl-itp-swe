// Rule cards: one short card per grammar topic, opened from explanations and the Weak topics screen.
const ruleCards = {
 "-ing vs. -ed Adjectives": {
  "rule": "An -ing adjective describes the thing that causes a feeling (a boring lecture); an -ed adjective describes the person who has the feeling (bored students).",
  "pattern": "cause + -ing adjective / person who feels + -ed adjective",
  "right": [
   "The results were surprising.",
   "The surprised researchers checked them twice."
  ],
  "wrong": [
   "The tired journey lasted ten hours → tiring",
   "The audience was amazing by the show → amazed"
  ],
  "tip": "Ask who or what feels the emotion: the feeler takes -ed, the cause takes -ing.",
  "signals": [
   "interesting / interested",
   "find + object + -ing adjective",
   "feel + -ed adjective",
   "emotion verbs: bore, amaze, confuse, frustrate"
  ]
 },
 "Absolute Phrase (with + noun + participle)": {
  "rule": "An absolute phrase, (with) + noun + participle, adds background to a main clause. Use -ing for active meaning (with its engines running) and the past participle for passive meaning (with the work finished).",
  "pattern": "(with) + noun + -ing / past participle, + main clause",
  "right": [
   "With the votes counted, the mayor gave a speech.",
   "The ship left port, its sails catching the wind."
  ],
  "wrong": [
   "With the bridge was closed, traffic moved slowly → With the bridge closed",
   "With prices rose, sales fell → rising"
  ],
  "tip": "If the sentence already has a main clause, the opening phrase cannot have a finite verb.",
  "signals": [
   "with + noun + participle",
   "comma + noun + -ing at the end",
   "main clause already complete"
  ]
 },
 "Active vs. Passive Voice": {
  "rule": "Use the active voice when the subject does the action and the passive (be + past participle) when the subject receives it (The bridge was built in 1932).",
  "pattern": "subject receives the action → be + past participle",
  "right": [
   "The letters were delivered at noon.",
   "The committee approved the plan."
  ],
  "wrong": [
   "The museum was opening in 1990 by the city → was opened",
   "The rare stamp purchased by a collector last year → was purchased"
  ],
  "tip": "Ask whether the subject can do the action; if not, choose a passive form.",
  "signals": [
   "by + agent",
   "subject is a thing that cannot act",
   "be + past participle"
  ]
 },
 "Adjective Clause (relative pronoun)": {
  "rule": "An adjective clause describes a noun: who for people, which for things, whose for possession. A clause set off by commas (nonrestrictive) uses which, not that.",
  "pattern": "noun + who / which / whose / that + clause",
  "right": [
   "The author, who lives in Maine, writes about the sea.",
   "The phone, which was patented in 1876, changed daily life."
  ],
  "wrong": [
   "The river, that runs through the city, floods often → which",
   "Scientists who their work is funded must report yearly → whose work"
  ],
  "tip": "A noun right after the blank usually signals whose.",
  "signals": [
   "comma + which",
   "whose + noun",
   "who for people",
   "which for things"
  ]
 },
 "Adjective vs. Adverb": {
  "rule": "An adjective modifies a noun; an adverb modifies a verb, a participle, an adjective or another adverb (a careful plan, a carefully planned trip).",
  "pattern": "adverb (-ly) + verb / participle / adjective; adjective + noun",
  "right": [
   "She spoke clearly.",
   "It was an unusually cold winter."
  ],
  "wrong": [
   "The report was careful written → carefully",
   "The engine runs quiet → quietly"
  ],
  "tip": "Find the word being described: a noun needs an adjective; anything else needs an adverb.",
  "signals": [
   "word before a participle",
   "word before an adjective",
   "verb + manner word",
   "linking verb (be, seem) + adjective"
  ]
 },
 "Adverb Placement (only, even, hardly, ever)": {
  "rule": "Frequency adverbs (ever, never, always, often) go before the main verb and after the first auxiliary. Only and even go right before the word or phrase they limit.",
  "pattern": "auxiliary + ever/never + main verb; only + phrase it limits",
  "right": [
   "She has never visited Rome.",
   "Only members may enter the lounge."
  ],
  "wrong": [
   "Have you tried ever sushi? → Have you ever tried",
   "He never has seen snow → has never seen"
  ],
  "tip": "Put the frequency adverb between the helper verb and the main verb.",
  "signals": [
   "have + ever + V3",
   "only + limited phrase",
   "hardly / even before the verb"
  ]
 },
 "Agreement with Correlative Subjects (neither ... nor, either ... or)": {
  "rule": "With neither ... nor and either ... or, the verb agrees with the subject closer to it (Neither the players nor the coach is here).",
  "pattern": "neither/either A nor/or B + verb agreeing with B",
  "right": [
   "Either the manager or the clerks are responsible.",
   "Neither the students nor the teacher was late."
  ],
  "wrong": [
   "Neither the cats nor the dog are hungry → is",
   "Either the teacher or the students is wrong → are"
  ],
  "tip": "Look only at the noun after nor or or to choose the verb.",
  "signals": [
   "neither ... nor",
   "either ... or",
   "not only ... but also",
   "the nearer subject"
  ]
 },
 "Anticipatory It (it + adjective + infinitive, it takes)": {
  "rule": "When the real subject is an infinitive, it fills the subject slot: it + be + adjective + (for someone) + to-verb (It is hard to wait). It takes + time + to-verb and find it + adjective + to-verb follow the same idea.",
  "pattern": "It + be + adjective + (for + person) + to + verb",
  "right": [
   "It is hard to predict earthquakes.",
   "It took ten years to finish the canal."
  ],
  "wrong": [
   "Is important to save water → It is important",
   "They found difficult to agree → found it difficult"
  ],
  "tip": "If the clause has no subject before is or took, the blank likely needs it.",
  "signals": [
   "It is + adjective + to",
   "It takes/took + time + to",
   "find it + adjective + to"
  ]
 },
 "Appositive": {
  "rule": "An appositive is a noun phrase that renames a nearby noun and has no verb of its own (A gifted writer, Twain wrote many books).",
  "pattern": "noun phrase (no verb), + subject + verb / subject, + noun phrase, + verb",
  "right": [
   "Mercury, the smallest planet, orbits the Sun quickly.",
   "A skilled pilot, Earhart flew across the Atlantic."
  ],
  "wrong": [
   "Mercury, it is the smallest planet, orbits quickly → the smallest planet",
   "Was a skilled pilot, Earhart crossed the Atlantic → A skilled pilot"
  ],
  "tip": "Between commas next to a noun, choose a noun phrase without a verb.",
  "signals": [
   "commas around a noun phrase",
   "blank + comma + subject",
   "no verb inside the phrase"
  ]
 },
 "Articles (a / an / the)": {
  "rule": "Use a before a consonant sound and an before a vowel sound, going by sound, not spelling (a university, an hour). Use the for something specific or unique.",
  "pattern": "a + consonant sound / an + vowel sound / the + specific noun",
  "right": [
   "She waited for an hour.",
   "He studies at a university."
  ],
  "wrong": [
   "It was an useful idea → a",
   "He became a honest leader → an"
  ],
  "tip": "Say the next word aloud and listen to its first sound.",
  "signals": [
   "silent h (hour, honest)",
   "u with a 'you' sound",
   "the + superlative",
   "unique nouns (the Sun)"
  ]
 },
 "Causative (have / make / let / get)": {
  "rule": "Active make, have and let take object + base verb (They made him wait); get takes object + to-infinitive (got him to wait). Use object + past participle when someone else does the action (had the car repaired).",
  "pattern": "make/have/let + object + base verb; get + object + to + verb; have + thing + V3",
  "right": [
   "The coach made the team run laps.",
   "She got her brother to help."
  ],
  "wrong": [
   "The teacher let us to leave early → let us leave",
   "They had the roof repair last year → repaired"
  ],
  "tip": "After make, have or let + a person, never add to before the verb.",
  "signals": [
   "make / have / let + object",
   "get + object + to",
   "have + thing + past participle"
  ]
 },
 "Cleft Sentence (It is / was ... that)": {
  "rule": "A cleft sentence (It is/was X who/that ...) highlights one part. Use who for a person and that for a thing, and do not add an extra pronoun.",
  "pattern": "It is/was + focus + who/that + verb",
  "right": [
   "It was Curie who discovered radium.",
   "It is the cost that worries voters."
  ],
  "wrong": [
   "It was Edison he invented the phonograph → who invented",
   "It was the storm what closed the road → that"
  ],
  "tip": "After It was + person, look for who; never what or a second subject.",
  "signals": [
   "It is/was ... that",
   "It was + person + who",
   "no extra pronoun after who/that"
  ]
 },
 "Commonly Confused Words (affect/effect, among/between, most/almost)": {
  "rule": "Affect is usually a verb (Noise affects sleep); effect is usually a noun (a strong effect). Between is for two, among for more than two; almost means nearly, most means the majority.",
  "pattern": "verb affect / noun effect; between two / among three or more; almost + all",
  "right": [
   "The drug had a strong effect.",
   "The prize was shared between two artists."
  ],
  "wrong": [
   "Cold weather can effect crops → affect",
   "Most all of the seats were taken → Almost all"
  ],
  "tip": "Check the part of speech the slot needs before choosing.",
  "signals": [
   "modal + affect",
   "a/the + effect",
   "between ... and",
   "almost + all/every"
  ]
 },
 "Comparative or Superlative": {
  "rule": "Short adjectives add -er/-est (long, longer, longest); long adjectives use more/most. Never use both, and use the + superlative for three or more.",
  "pattern": "adjective-er + than / more + long adjective + than / the + -est or most",
  "right": [
   "The Nile is longer than the Amazon.",
   "It is the most important rule of all."
  ],
  "wrong": [
   "This road is more longer → longer",
   "Of all the planets, Jupiter is larger → the largest"
  ],
  "tip": "Count the things compared: two take a comparative, three or more take the + superlative.",
  "signals": [
   "than",
   "of all / among all",
   "the + -est",
   "more / most"
  ]
 },
 "Comparison Structure (than/then, as ... as, different from)": {
  "rule": "Comparatives pair with than, equal comparisons with as ... as, and some words take a fixed preposition: different from, similar to, the same as.",
  "pattern": "comparative + than / as + adjective + as / different from / similar to",
  "right": [
   "Her style is different from mine.",
   "Gold is heavier than silver."
  ],
  "wrong": [
   "This model is different with that one → different from",
   "He is taller then his father → than"
  ],
  "tip": "Match the comparison word to its fixed partner.",
  "signals": [
   "than vs. then",
   "as ... as",
   "different from",
   "similar to",
   "the same as"
  ]
 },
 "Comparison of Unlike Items (than that of, than those of)": {
  "rule": "Compare like with like: use that of for a singular noun and those of for a plural (The climate of Spain is warmer than that of Norway).",
  "pattern": "the + noun + of A + than that of / those of B",
  "right": [
   "The population of Tokyo is larger than that of Paris.",
   "The prices of cars are higher than those of bikes."
  ],
  "wrong": [
   "The salary of a doctor is higher than a teacher → than that of a teacher",
   "The roots of oaks are deeper than that of grasses → those of"
  ],
  "tip": "Ask what is really being compared and repeat it with that of or those of.",
  "signals": [
   "than that of",
   "than those of",
   "the + noun + of ... than"
  ]
 },
 "Concession (no matter how / however + adjective)": {
  "rule": "However or no matter how is followed directly by an adjective or adverb, then subject + verb (However hard the task is, keep going).",
  "pattern": "However / No matter how + adjective + subject + verb, main clause",
  "right": [
   "However tired she was, she finished the race.",
   "No matter how quickly he ran, he missed the bus."
  ],
  "wrong": [
   "However it is difficult, try again → However difficult it is",
   "No matter how the test seems hard, stay calm → how hard the test seems"
  ],
  "tip": "Keep the adjective right after however; never split them.",
  "signals": [
   "however + adjective",
   "no matter how",
   "seem/be + adjective",
   "comma + main clause"
  ]
 },
 "Conditional Sentence (if-clause tense)": {
  "rule": "A third conditional (unreal past) uses If + had + past participle, and would/might/could have + past participle in the result (If it had rained, we would have stayed home).",
  "pattern": "If + had + V3, would/might/could have + V3",
  "right": [
   "If she had left earlier, she would have caught the train.",
   "If the dam had failed, the town might have flooded."
  ],
  "wrong": [
   "If he would have known, he would have called → had known",
   "If they had tried, they would succeed last year → would have succeeded"
  ],
  "tip": "Never put would in the if-clause; it belongs in the result.",
  "signals": [
   "would have + V3",
   "If + had",
   "might have",
   "past unreal meaning"
  ]
 },
 "Conditional Verb Forms": {
  "rule": "Unreal present: If + past, would + base verb (If I had time, I would help). Real conditional: If + present, will + base verb.",
  "pattern": "If + past / were, would + base; If + present, will + base",
  "right": [
   "If I were taller, I would play basketball.",
   "If it rains, we will stay inside."
  ],
  "wrong": [
   "If I had a car, I will drive to work → would drive",
   "If he has time, he would call → will call"
  ],
  "tip": "Match the if-clause tense first, then choose will or would.",
  "signals": [
   "If + past",
   "If + were",
   "would + base verb",
   "If + present → will"
  ]
 },
 "Confused Verbs (rise/raise, lie/lay, sit/set)": {
  "rule": "Raise, lay and set are transitive and need an object (raise prices); rise, lie and sit are intransitive and take no object (prices rise).",
  "pattern": "raise/lay/set + object; rise/lie/sit + no object",
  "right": [
   "The sun rises in the east.",
   "She laid the book on the desk."
  ],
  "wrong": [
   "The company will rise its fees → raise",
   "The cat is laying on the sofa → lying"
  ],
  "tip": "Look for an object after the verb: an object means raise, lay or set.",
  "signals": [
   "object after the verb",
   "rise-rose-risen",
   "lie-lay-lain",
   "lay-laid-laid"
  ]
 },
 "Confused Words (like/alike, other/another, make/do, so/such)": {
  "rule": "Like is a preposition before a noun (like Earth); alike comes after the things compared. Another goes with a singular noun, other with plural nouns; make goes with things you create, do with tasks.",
  "pattern": "like + noun / A and B are alike; another + singular / other + plural",
  "right": [
   "Like Mars, Venus has no moons.",
   "Other planets are much colder."
  ],
  "wrong": [
   "Alike its parent, the calf is brown → Like",
   "Another devices use less power → Other"
  ],
  "tip": "Check the noun after the word: singular or plural, present or absent.",
  "signals": [
   "like + noun",
   "are alike",
   "another + singular",
   "other + plural",
   "make a decision / do homework"
  ]
 },
 "Connector vs. Preposition (although/despite, because/because of)": {
  "rule": "Conjunctions (although, because, while) take subject + verb; prepositions (despite, in spite of, because of) take a noun phrase. Then choose by meaning: contrast or cause.",
  "pattern": "although/because + subject + verb; despite/because of + noun phrase",
  "right": [
   "Although it rained, the game continued.",
   "Despite the rain, the game continued."
  ],
  "wrong": [
   "Despite it rained, we went out → Although",
   "Because of the road was icy, we stayed home → Because"
  ],
  "tip": "Look right after the blank: a clause needs a conjunction, a noun phrase needs a preposition.",
  "signals": [
   "although / though",
   "despite / in spite of",
   "because / because of",
   "subject + verb after the blank"
  ]
 },
 "Countable vs. Uncountable (amount/number, less/fewer)": {
  "rule": "Use the number of, many and fewer with plural countable nouns, and the amount of, much and less with uncountable nouns. The number of takes a singular verb.",
  "pattern": "number/many/fewer + plural noun; amount/much/less + uncountable noun",
  "right": [
   "The number of visitors is rising.",
   "We need less sugar."
  ],
  "wrong": [
   "The amount of students has grown → number",
   "There are less cars today → fewer"
  ],
  "tip": "Ask whether you can count the noun one by one.",
  "signals": [
   "number of / amount of",
   "fewer / less",
   "many / much",
   "plural -s noun"
  ]
 },
 "Double Comparative (the more ..., the more ...)": {
  "rule": "The double comparative uses the + comparative in both parts (The harder you work, the more you earn). Each part needs the and a comparative, not a superlative.",
  "pattern": "The + comparative + S + V, the + comparative + S + V",
  "right": [
   "The older the wine, the better it tastes.",
   "The faster you drive, the more fuel you use."
  ],
  "wrong": [
   "The more you read, more you learn → the more",
   "The higher it flies, the coldest it gets → the colder"
  ],
  "tip": "If the sentence opens with The + -er, the second half needs the + -er too.",
  "signals": [
   "The + -er ..., the + -er",
   "the more ..., the more",
   "comma between the halves"
  ]
 },
 "Double Negative (hardly, scarcely, no/not)": {
  "rule": "Use only one negative word per idea. Hardly, scarcely, barely and never are already negative, so use any or ever with them, not no or never.",
  "pattern": "hardly / scarcely / barely + any / ever",
  "right": [
   "There is hardly any water left.",
   "She scarcely ever complains."
  ],
  "wrong": [
   "He hardly had no money → hardly had any",
   "They didn't see nobody → anybody"
  ],
  "tip": "Count the negatives; if there are two, change the second to any or ever.",
  "signals": [
   "hardly / scarcely / barely",
   "not + no",
   "never + nothing",
   "any / ever"
  ]
 },
 "Each Other, One Another and Reflexive Pronouns": {
  "rule": "Each other and one another show an action between people or things (They help each other); a reflexive pronoun (themselves) shows an action that returns to the same subject (They hurt themselves).",
  "pattern": "A and B + verb + each other; subject + verb + -self/-selves",
  "right": [
   "The twins write to each other weekly.",
   "The players prepared themselves for the final."
  ],
  "wrong": [
   "Mark and Lisa met themselves at the station → each other",
   "He hurt each other on the stairs → himself"
  ],
  "tip": "Two subjects acting on one another take each other; an action back on the doer takes -self.",
  "signals": [
   "each other / one another",
   "-self / -selves",
   "two subjects acting on one another"
  ]
 },
 "Elliptical Comparison (than do / than that of)": {
  "rule": "An elliptical comparison repeats only the auxiliary after than or as: than does/do/did, than is/are, than can (She runs faster than her brothers do, or than do her brothers).",
  "pattern": "than + subject + auxiliary / than + auxiliary + subject",
  "right": [
   "Owls see better at night than humans do.",
   "Cats sleep more than do dogs."
  ],
  "wrong": [
   "Gold costs more than silver is → does",
   "Lions sleep longer than tigers doing → do"
  ],
  "tip": "The auxiliary after than must match the main verb's tense and number.",
  "signals": [
   "than + do/does/did",
   "than + is/are",
   "than + can",
   "as ... as + auxiliary"
  ]
 },
 "Enough, Too and Very Placement": {
  "rule": "Enough goes after adjectives and adverbs (clear enough) and before nouns (enough time). Too + adjective + to-verb means more than is possible or needed (too faded to read).",
  "pattern": "adjective + enough; enough + noun; too + adjective + to + verb",
  "right": [
   "The water is warm enough to swim in.",
   "The sign was too faded to read."
  ],
  "wrong": [
   "The box is enough big → big enough",
   "The tea was very hot to drink → too hot"
  ],
  "tip": "Very cannot lead to to + verb; use too for that meaning.",
  "signals": [
   "adjective + enough",
   "enough + noun",
   "too + adjective + to",
   "very + adjective"
  ]
 },
 "Equality Comparison (as ... as, the same ... as)": {
  "rule": "Equality comparisons use as + adjective/adverb + as or the same + noun + as. A multiplier goes before the first as (twice as large as); than goes only with comparatives.",
  "pattern": "(twice) as + adjective + as; the same + noun + as",
  "right": [
   "The new hall is twice as large as the old one.",
   "Her bag is the same size as mine."
  ],
  "wrong": [
   "This box is as heavy than that one → as heavy as",
   "The lake is twice as deep the pond → as deep as"
  ],
  "tip": "Once you see the first as, look for a second as, never than.",
  "signals": [
   "as ... as",
   "twice / three times as ... as",
   "the same ... as",
   "not as ... as"
  ]
 },
 "Fronted Adjective Inversion (So rare is ... that)": {
  "rule": "For emphasis, so + adjective can start a sentence, followed by be + subject + that (So strong was the wind that trees fell). Such + be + noun + that works the same way.",
  "pattern": "So + adjective + be + subject + that ...; Such + be + noun + that ...",
  "right": [
   "So rare is the plant that few people have seen it.",
   "Such was the noise that we left early."
  ],
  "wrong": [
   "So rare the plant is that few have seen it → So rare is the plant",
   "So strong was the wind than trees fell → that"
  ],
  "tip": "After a fronted So + adjective, put the verb before the subject.",
  "signals": [
   "So + adjective at the start",
   "Such + be + noun",
   "... that + result clause"
  ]
 },
 "Gerund or Infinitive": {
  "rule": "Some verbs take a gerund (avoid, enjoy, finish, consider: avoid eating); others take an infinitive (want, decide, plan, refuse: decide to eat). After a preposition, always use a gerund.",
  "pattern": "avoid/enjoy/finish + -ing; want/decide/plan + to + verb; preposition + -ing",
  "right": [
   "She enjoys hiking.",
   "They decided to stay."
  ],
  "wrong": [
   "He avoided to answer → answering",
   "We plan visiting Bali → to visit"
  ],
  "tip": "Learn the common gerund verbs; most others take to + verb.",
  "signals": [
   "avoid / enjoy / finish / consider + -ing",
   "want / decide / refuse + to",
   "preposition + -ing",
   "look forward to + -ing"
  ]
 },
 "Infinitive of Purpose (to study, not for study)": {
  "rule": "Express purpose with to + base verb (She came to learn). For takes a noun or gerund (for practice, for cutting), never a base verb.",
  "pattern": "to + base verb (purpose); for + noun / -ing",
  "right": [
   "He saved money to buy a car.",
   "This knife is for cutting bread."
  ],
  "wrong": [
   "She went to the library for study → to study",
   "They raised funds for build a school → to build"
  ],
  "tip": "If a base verb follows, the purpose word must be to, not for.",
  "signals": [
   "in order to",
   "for + base verb (error)",
   "to + base verb after a clause"
  ]
 },
 "Infinitive or Gerund Phrase as Subject": {
  "rule": "A gerund phrase or an infinitive phrase can be the subject of a sentence and takes a singular verb (Swimming every day keeps her fit).",
  "pattern": "-ing phrase / to + verb phrase + singular verb",
  "right": [
   "Reading novels improves vocabulary.",
   "To win the cup was their goal."
  ],
  "wrong": [
   "Swim every day keeps her fit → Swimming",
   "Planting trees help the city → helps"
  ],
  "tip": "A base verb cannot start a sentence as its subject; change it to -ing.",
  "signals": [
   "sentence starts with -ing",
   "To + verb at the start",
   "singular verb after the phrase"
  ]
 },
 "Introductory Participial Phrase (correct agent)": {
  "rule": "An opening participial phrase describes the subject that comes right after the comma (Built in 1900, the house ...). If another noun comes first, the modifier dangles.",
  "pattern": "V3 / -ing phrase, + the noun that does or receives it + verb",
  "right": [
   "Built in 1889, the tower became a symbol of Paris.",
   "Walking home, she found a wallet."
  ],
  "wrong": [
   "Built in 1889, millions visit the tower → the tower is visited by millions",
   "Walking home, a wallet was found by her → she found a wallet"
  ],
  "tip": "Ask who or what does the action in the opening phrase; that noun must follow the comma.",
  "signals": [
   "opening V3 phrase + comma",
   "opening -ing phrase + comma",
   "noun right after the comma"
  ]
 },
 "Inversion after Negative or Limiting Expression": {
  "rule": "When a negative or limiting expression starts a sentence (Never, Rarely, Seldom, Not until, Only then), the main clause uses question order: auxiliary + subject + verb (Never have I seen it).",
  "pattern": "negative opener + auxiliary + subject + main verb",
  "right": [
   "Rarely does it snow here.",
   "Not until noon did the rain stop."
  ],
  "wrong": [
   "Seldom we see such talent → do we see",
   "Only later he realized the error → did he realize"
  ],
  "tip": "After a negative opener, look for an auxiliary before the subject.",
  "signals": [
   "Never / Rarely / Seldom",
   "Not until / Only then / Only after",
   "Under no circumstances",
   "Little did"
  ]
 },
 "Inversion after Place Expression or so/neither": {
  "rule": "When a place phrase starts a sentence, an intransitive verb like lie, stand or come can go before the subject, with no do (On the hill stands a castle). After so or neither, use auxiliary + subject (so do I, neither can she).",
  "pattern": "place phrase + verb + subject; so/neither + auxiliary + subject",
  "right": [
   "Beyond the river lies a small village.",
   "She likes jazz, and so does her brother."
  ],
  "wrong": [
   "On the wall does hang a map → hangs a map",
   "He can't swim, and neither she can → neither can she"
  ],
  "tip": "With a fronted place phrase the verb often comes before the subject; after so or neither, flip the auxiliary and subject.",
  "signals": [
   "place phrase at the start",
   "lie / stand / hang / come",
   "so + auxiliary + subject",
   "neither / nor + auxiliary + subject"
  ]
 },
 "Inverted Conditional (Had / Were / Should)": {
  "rule": "In formal English, if can be dropped by putting the auxiliary first: If it had rained = Had it rained; If I were = Were I; If you should need = Should you need.",
  "pattern": "Had + subject + V3 / Were + subject / Should + subject + base verb, result clause",
  "right": [
   "Had she known, she would have helped.",
   "Should you need help, call us."
  ],
  "wrong": [
   "Had she knew, she would have helped → known",
   "If had they left early, they would have arrived → Had they left"
  ],
  "tip": "If the result has would have but there is no if, the first word is probably Had.",
  "signals": [
   "Had + subject + V3",
   "Were + subject",
   "Should + subject",
   "would/might have in the result"
  ]
 },
 "Irregular Past Participle": {
  "rule": "Perfect tenses and the passive use the past participle (V3). Many verbs are irregular: begin-began-begun, write-wrote-written, swim-swam-swum (had begun, not had began).",
  "pattern": "have/has/had + V3; be + V3",
  "right": [
   "She has written three books.",
   "The race had begun by noon."
  ],
  "wrong": [
   "They have drank all the milk → drunk",
   "The bell had rang twice → rung"
  ],
  "tip": "After have, has, had or be, check that the verb is the third form.",
  "signals": [
   "have / has / had + verb",
   "be + verb (passive)",
   "began / begun",
   "wrote / written"
  ]
 },
 "Irregular Plurals (criteria, phenomena, data)": {
  "rule": "Some Greek and Latin nouns have irregular plurals: phenomenon-phenomena, criterion-criteria, datum-data, nucleus-nuclei. A noun that renames a plural noun must also be plural.",
  "pattern": "plural determiner + irregular plural (these criteria)",
  "right": [
   "These phenomena are rare.",
   "Several criteria were used."
  ],
  "wrong": [
   "Many phenomenon were seen → phenomena",
   "Each criteria is listed → criterion"
  ],
  "tip": "Check the quantifier and the verb to see whether the noun must be singular or plural.",
  "signals": [
   "-on / -a (phenomenon, phenomena)",
   "-us / -i (nucleus, nuclei)",
   "-is / -es (analysis, analyses)",
   "several / many / these"
  ]
 },
 "Missing Main Verb": {
  "rule": "Every sentence needs a main verb. A phrase set off by commas, a relative clause (which is believed) or a participle alone (believed, being believed) cannot be the main verb.",
  "pattern": "subject (+ modifiers) + finite verb",
  "right": [
   "The library, built in 1890, needs repairs.",
   "Coral reefs support many fish."
  ],
  "wrong": [
   "The museum, a famous landmark, attracting tourists → attracts",
   "The plan which was approved last week → The plan was approved last week"
  ],
  "tip": "Cross out the phrases between commas and check that a real verb remains.",
  "signals": [
   "subject + appositive + blank",
   "-ing form without be",
   "which/that clause with no main verb"
  ]
 },
 "Missing Subject": {
  "rule": "Every clause needs a subject. An opening prepositional phrase (In spring) is never the subject, so a noun phrase must come before the verb (In spring, birds sing).",
  "pattern": "prepositional phrase, + subject + verb",
  "right": [
   "In winter, many birds fly south.",
   "Because it was late, we left."
  ],
  "wrong": [
   "In the desert, can survive for weeks without water → camels can survive",
   "Because was late, we left → it was late"
  ],
  "tip": "Find the verb and ask what does it; if nothing does, the blank needs a noun.",
  "signals": [
   "opening prepositional phrase",
   "verb with no noun before it",
   "because/when + verb with no subject"
  ]
 },
 "Missing Subject + Verb": {
  "rule": "A sentence needs a main clause with a subject and a finite verb. An -ing form is not finite, and a clause starting with that or which is dependent.",
  "pattern": "subject + finite verb (main clause)",
  "right": [
   "Cumulus clouds form on warm days.",
   "After lunch, the team met."
  ],
  "wrong": [
   "After the storm, the roads closing → the roads closed",
   "When the queen lays eggs, that workers feed her → the workers feed her"
  ],
  "tip": "If the rest of the sentence is only phrases and clauses, the blank must supply both subject and verb.",
  "signals": [
   "no main verb anywhere",
   "dependent clause + comma + blank",
   "-ing form as the only verb"
  ]
 },
 "Modal + Perfect (must have / should have)": {
  "rule": "A modal perfect is modal + have + past participle (could have gone, should have seen), never modal + have + base verb or modal + had.",
  "pattern": "modal + have + V3",
  "right": [
   "She must have left early.",
   "They should have called."
  ],
  "wrong": [
   "He might have win the prize → won",
   "You should had told me → should have"
  ],
  "tip": "After a modal, write have, then check that the next verb is V3.",
  "signals": [
   "must have",
   "could / might have",
   "should have",
   "would have"
  ]
 },
 "No / Not / None Confusion": {
  "rule": "No goes before a noun (no money); none means not one and stands alone or before of (None of them came); not negates a verb, an adjective or words like all (not all).",
  "pattern": "no + noun; none (of); not + verb / adjective / all",
  "right": [
   "There is no milk left.",
   "None of the guests arrived late."
  ],
  "wrong": [
   "Not students passed the test → No",
   "No of the doors were open → None"
  ],
  "tip": "If a noun follows directly, use no; if of follows, use none.",
  "signals": [
   "no + noun",
   "none of",
   "not all / not every",
   "not + adjective"
  ]
 },
 "Noun Clause as Object (embedded question word order)": {
  "rule": "An embedded question inside a sentence uses statement word order: question word + subject + verb (I wonder why he left, not why did he leave).",
  "pattern": "verb + wh-word / whether + subject + verb",
  "right": [
   "Scientists cannot explain how the birds navigate.",
   "I don't know where she lives."
  ],
  "wrong": [
   "No one knows why did the ship sink → why the ship sank",
   "Tell me what time is it → what time it is"
  ],
  "tip": "Inside a sentence, put the subject before the verb, with no do, does or did.",
  "signals": [
   "know / wonder / determine + wh-word",
   "whether / if after a verb",
   "no do/does/did after the wh-word"
  ]
 },
 "Noun Clause as Subject": {
  "rule": "A noun clause can be the subject of a sentence (Whether it will rain is unclear). At the start use whether, not if; use what only when something is missing inside the clause (What he said surprised me).",
  "pattern": "That / Whether / What / How + S + V + main verb",
  "right": [
   "What she said surprised everyone.",
   "Whether the plan works is still unclear."
  ],
  "wrong": [
   "If the plan works is unclear → Whether",
   "That he said surprised us → What"
  ],
  "tip": "If the clause lacks a subject or object, start it with what; if it is complete, use that or whether.",
  "signals": [
   "clause before the main verb",
   "whether ... or",
   "what + incomplete clause",
   "that + complete clause"
  ]
 },
 "Noun as Adjective and Compound Modifiers (a five-year plan)": {
  "rule": "In a hyphenated modifier before a noun, the measure noun is singular (a five-year plan, a two-hour class), even when the number is more than one.",
  "pattern": "number-singular noun (hyphenated) + noun",
  "right": [
   "They signed a ten-year lease.",
   "She took a three-hour exam."
  ],
  "wrong": [
   "It was a two-weeks trip → two-week",
   "We walked a five-miles trail → five-mile"
  ],
  "tip": "If the measure comes before a noun, drop the -s; after the noun it keeps -s (five years long).",
  "signals": [
   "number + hyphen + noun",
   "measure word before a noun",
   "a + number-noun + noun"
  ]
 },
 "Number and Ordinal Words (first, twice, dozen, hundreds of)": {
  "rule": "With an exact number, hundred, thousand, million and dozen stay singular with no of (two thousand people). For an unspecified large amount, use the plural + of (thousands of people).",
  "pattern": "number + hundred/thousand + noun; hundreds/thousands of + noun",
  "right": [
   "Thousands of birds migrate here.",
   "The city has three million residents."
  ],
  "wrong": [
   "Five hundreds people came → hundred",
   "Thousand of fans cheered → Thousands of"
  ],
  "tip": "An exact number before hundred or thousand means no -s and no of.",
  "signals": [
   "hundred / hundreds of",
   "thousand / thousands of",
   "dozen",
   "the first / second",
   "twice / three times"
  ]
 },
 "Paired Conjunctions (both/and, either/or, not only/but also)": {
  "rule": "Paired conjunctions have fixed partners: both ... and, either ... or, neither ... nor, not only ... but also. The words after each part must be parallel.",
  "pattern": "both A and B; either A or B; neither A nor B; not only A but also B",
  "right": [
   "She speaks both French and German.",
   "He is not only smart but also kind."
  ],
  "wrong": [
   "Neither the bus or the train was late → nor",
   "She is both talented as well as kind → and"
  ],
  "tip": "When you see the first word of a pair, check its partner.",
  "signals": [
   "both ... and",
   "either ... or",
   "neither ... nor",
   "not only ... but also",
   "whether ... or"
  ]
 },
 "Parallel Structure": {
  "rule": "Items joined by and, or or but must have the same grammatical form (to swim, to run, and to bike; swimming, running, and biking).",
  "pattern": "A, B, and C in the same form",
  "right": [
   "She likes hiking, swimming, and cycling.",
   "The job requires speed and accuracy."
  ],
  "wrong": [
   "He likes to read, to write, and painting → to paint",
   "The city is clean, safe, and has charm → charming"
  ],
  "tip": "Line up the items in the list and make the odd one match the others.",
  "signals": [
   "and / or / but",
   "series with commas",
   "not only ... but also",
   "both ... and"
  ]
 },
 "Passive Voice": {
  "rule": "Use the passive (be + past participle) when the subject receives the action. Put be in the tense the time marker needs: a finished past time (in 1953) takes was/were + V3, not the present perfect.",
  "pattern": "be (correct tense) + V3 (+ by + agent)",
  "right": [
   "The bridge was opened in 1937.",
   "The results will be announced tomorrow."
  ],
  "wrong": [
   "The vaccine was develop in 1955 → developed",
   "The tower has been built in 1889 → was built"
  ],
  "tip": "Check two things: the subject receives the action, and the tense fits the time phrase.",
  "signals": [
   "by + agent",
   "in + past year",
   "be + V3",
   "since → has/have been + V3"
  ]
 },
 "Perfect Tense with Time Marker": {
  "rule": "By + a past time calls for the past perfect (By 2010, she had finished). Since, so far or by now, measured up to the present, takes the present perfect (have visited).",
  "pattern": "by + past time → had + V3; since / so far → has/have + V3",
  "right": [
   "By 1900, the railway had reached the coast.",
   "Since 2015, she has published four books."
  ],
  "wrong": [
   "By 1869, workers have finished the line → had finished",
   "Since 2010, prices rose sharply → have risen"
  ],
  "tip": "Find the time marker first, then pick the perfect tense that matches it.",
  "signals": [
   "by + past year",
   "since + starting point",
   "so far / up to now",
   "by the time"
  ]
 },
 "Possessive Pronoun Forms (their/theirs, her/hers, it/its)": {
  "rule": "Before a noun use a possessive determiner such as its, their or her (its size); it cannot come before a noun. Use a possessive pronoun (theirs, hers) alone, with no noun after it.",
  "pattern": "its / their / her + noun; theirs / hers (no noun)",
  "right": [
   "The company changed its logo.",
   "This car is theirs."
  ],
  "wrong": [
   "The tree lost it leaves → its",
   "The book is her's → hers"
  ],
  "tip": "If a noun follows, choose its, their or her; never it or it's.",
  "signals": [
   "pronoun + noun",
   "its vs. it's",
   "theirs / hers / ours alone",
   "no apostrophe in possessive pronouns"
  ]
 },
 "Preposition after Verb, Noun or Adjective (depend on, interest in)": {
  "rule": "Certain verbs, nouns and adjectives take a fixed preposition: depend on, consist of, insist on, rely on, result in, belong to, interest in.",
  "pattern": "verb / noun / adjective + fixed preposition",
  "right": [
   "Success depends on effort.",
   "The team consists of five players."
  ],
  "wrong": [
   "The book belongs for me → to",
   "She insisted in paying → on"
  ],
  "tip": "Learn the word and its preposition as one unit.",
  "signals": [
   "depend on",
   "consist of",
   "result in",
   "belong to",
   "interest in"
  ]
 },
 "Prepositional Phrase": {
  "rule": "Some prepositions are fixed phrases and must be complete: by means of, because of, in spite of, at the expense of, in addition to (by means of a lever).",
  "pattern": "complete fixed preposition + noun phrase",
  "right": [
   "The load was lifted by means of a crane.",
   "In addition to math, she teaches art."
  ],
  "wrong": [
   "The load was lifted by means a crane → by means of",
   "In spite the cold, they swam → In spite of"
  ],
  "tip": "Check that every part of the fixed phrase is there, including the final of or to.",
  "signals": [
   "by means of",
   "in spite of",
   "in addition to",
   "at the expense of",
   "because of"
  ]
 },
 "Prepositions in Fixed Expressions": {
  "rule": "Some verbs and adjectives take a fixed preposition: depend on, rely on, consist of, result in, deprive someone of something, capable of, responsible for.",
  "pattern": "word + its fixed preposition + noun / -ing",
  "right": [
   "The plant is capable of surviving drought.",
   "They rely on solar power."
  ],
  "wrong": [
   "She is responsible of the budget → for",
   "The war deprived them from food → of"
  ],
  "tip": "If the preposition sounds odd, test the partner you know from common phrases.",
  "signals": [
   "capable of",
   "responsible for",
   "deprive of",
   "rely on",
   "result in"
  ]
 },
 "Pronoun Case (subject, object, possessive, reflexive)": {
  "rule": "Use subject pronouns (I, he, she, we, they) before a verb and object pronouns (me, him, her, us, them) after a verb or preposition. Use a possessive before a noun and a reflexive only when it refers back to the subject.",
  "pattern": "subject pronoun + verb; verb/preposition + object pronoun",
  "right": [
   "The prize went to her and me.",
   "He and I agreed."
  ],
  "wrong": [
   "Between you and I, it failed → me",
   "Him and his wife moved → He"
  ],
  "tip": "Cover the other noun in a pair and test the pronoun alone.",
  "signals": [
   "preposition + pronoun",
   "verb + pronoun",
   "pronoun + noun (possessive)",
   "and + pronoun"
  ]
 },
 "Pronoun-Antecedent Agreement": {
  "rule": "A pronoun must agree in number with the noun it refers to: a singular noun takes it/its (the comet and its tail), a plural noun takes they/their.",
  "pattern": "singular noun → it/its; plural noun → they/their",
  "right": [
   "Each bird built its nest.",
   "The bees protect their hive."
  ],
  "wrong": [
   "A state sets their own laws → its",
   "The rivers change its course → their"
  ],
  "tip": "Find the noun the pronoun points back to and check whether it is singular or plural.",
  "signals": [
   "its / their",
   "each / every + noun",
   "a/an + singular noun",
   "it / they"
  ]
 },
 "Quantifiers and Articles": {
  "rule": "A few, few, many and a small number of go with plural countable nouns (a few cells). A little, little, much, a small amount of and a small fraction of go with uncountable nouns (a little water).",
  "pattern": "a few / many + plural noun; a little / much + uncountable noun",
  "right": [
   "A few students stayed late.",
   "There was very little rain."
  ],
  "wrong": [
   "A few information was missing → A little",
   "Much people attended → Many"
  ],
  "tip": "Decide whether the noun is countable before choosing the quantifier.",
  "signals": [
   "a few / a little",
   "many / much",
   "a number of / an amount of",
   "uncountable: water, energy, information"
  ]
 },
 "Reduced Adjective Clause (participial phrase after a noun)": {
  "rule": "A relative clause can be shortened by dropping who/which/that and be. Use -ing for active meaning (stars emitting light) and the past participle for passive meaning (light emitted by stars).",
  "pattern": "noun + -ing (active) / V3 (passive) phrase + main verb",
  "right": [
   "The man sitting by the door is my uncle.",
   "Goods made in Japan are popular."
  ],
  "wrong": [
   "The houses build in 1900 are historic → built",
   "Students wanted to join must apply → wanting"
  ],
  "tip": "Ask whether the noun does the action (-ing) or receives it (V3).",
  "signals": [
   "noun + -ing phrase",
   "noun + V3 phrase",
   "main verb later in the sentence",
   "by + agent"
  ]
 },
 "Reduced Adverb Clause (when/after/once + -ing or V3)": {
  "rule": "An adverb clause can drop its subject and be when its subject is the same as the main clause's: once/when + past participle for passive meaning (Once opened, eat it soon), + -ing for active meaning (When leaving, lock the door).",
  "pattern": "when / once / after / while + -ing or V3, + same subject + verb",
  "right": [
   "When leaving, lock the door.",
   "Once opened, the milk must be chilled."
  ],
  "wrong": [
   "Once adopting by users, the app grew → Once adopted",
   "While cook dinner, she sang → While cooking"
  ],
  "tip": "Check that the main-clause subject is the one doing or receiving the reduced action.",
  "signals": [
   "once / when / while + participle",
   "after / before + -ing",
   "same subject in both parts"
  ]
 },
 "Redundancy": {
  "rule": "Avoid redundancy: do not add a word whose meaning is already in another word (return, not return back; repeat, not repeat again).",
  "pattern": "one word for one meaning",
  "right": [
   "Please repeat the question.",
   "The final result was clear."
  ],
  "wrong": [
   "They returned back home → returned",
   "Please repeat the question again → repeat the question"
  ],
  "tip": "If a word's meaning is already inside another word, delete it.",
  "signals": [
   "return back",
   "repeat again",
   "advance forward",
   "each and every",
   "unexpected surprise"
  ]
 },
 "Relative Pronoun (who / which / whose / where)": {
  "rule": "Use who for people, which for things, whose for possession and where for places. After a comma, use which, not that, for things.",
  "pattern": "person + who; thing + which; noun + whose + noun; place + where + clause",
  "right": [
   "The city where I was born is small.",
   "The artist whose work sold is famous."
  ],
  "wrong": [
   "The moon, who orbits Jupiter, is icy → which",
   "The town which I grew up is quiet → where"
  ],
  "tip": "Look at the noun before the pronoun and at the words after it.",
  "signals": [
   "comma + which",
   "person + who",
   "whose + noun",
   "place + where + full clause"
  ]
 },
 "Singular or Plural after Quantifier": {
  "rule": "After one of the (+ superlative), use a plural noun, because you pick one from a group; the verb agrees with one and is singular. Each and every take a singular noun.",
  "pattern": "one of the + plural noun + singular verb; each/every + singular noun",
  "right": [
   "One of the oldest trees stands here.",
   "Every student has a locker."
  ],
  "wrong": [
   "One of the largest volcano is active → volcanoes",
   "Each students has a desk → student"
  ],
  "tip": "After one of, the noun is plural; after each or every, it is singular.",
  "signals": [
   "one of the + plural",
   "each / every + singular",
   "many / several + plural",
   "a number of + plural"
  ]
 },
 "So / Such ... That": {
  "rule": "Use so + adjective/adverb + that (so hot that ...) and such + (a) noun phrase + that (such a hot day that ...). Use so much or so many before a noun of quantity.",
  "pattern": "so + adjective + that; such + (a) + adjective + noun + that",
  "right": [
   "It was so cold that the lake froze.",
   "It was such a long trip that we slept."
  ],
  "wrong": [
   "It was such hot that we stayed in → so hot",
   "She is so a good singer that fans cry → such a good singer"
  ],
  "tip": "If a noun follows, use such; if only an adjective or adverb follows, use so.",
  "signals": [
   "so + adjective + that",
   "such + a + noun",
   "so much / so many",
   "that + result clause"
  ]
 },
 "Subject-Verb Agreement (intervening phrase)": {
  "rule": "The verb agrees with its subject, not with a nearby noun in a phrase between them (The box of apples is heavy). Uncountable nouns like radiation take a singular verb.",
  "pattern": "subject + (phrase) + verb agreeing with the subject",
  "right": [
   "The list of names is long.",
   "The effects of the storm were severe."
  ],
  "wrong": [
   "The quality of the photos are poor → is",
   "The leaders of the group was elected → were"
  ],
  "tip": "Cross out the phrase between the subject and the verb first.",
  "signals": [
   "of + plural noun before the verb",
   "along with / as well as",
   "who/which clause before the verb",
   "uncountable subject"
  ]
 },
 "Subject-Verb Agreement (there is, inverted, each/every, collective)": {
  "rule": "In there is/are and inverted sentences, the verb agrees with the subject that follows it (Among the guests were two doctors). Each, every and each of take a singular verb.",
  "pattern": "there + be + subject; place phrase + verb + subject; each (of) + singular verb",
  "right": [
   "There are three exits.",
   "Each of the rooms has a window."
  ],
  "wrong": [
   "There is many reasons → are",
   "Each of the players have a number → has"
  ],
  "tip": "Find the real subject, which often comes after the verb in these sentences.",
  "signals": [
   "there is / there are",
   "place phrase + verb",
   "each / every",
   "collective nouns (team, family)"
  ]
 },
 "Subjunctive (demand / insist / essential that)": {
  "rule": "After essential, important or necessary that and demand, insist or recommend that, use the base form of the verb for every subject (It is vital that he be on time; They insist that she leave).",
  "pattern": "demand / insist / essential + that + subject + base verb",
  "right": [
   "The doctor insisted that she rest.",
   "It is essential that every form be signed."
  ],
  "wrong": [
   "They require that he pays the fee → pay",
   "It is vital that she is present → be"
  ],
  "tip": "After these that-clauses, drop the -s and use be, not is or are.",
  "signals": [
   "insist / demand / suggest / recommend that",
   "essential / vital / necessary that",
   "base verb with a singular subject"
  ]
 },
 "Tenses: Conditional Tenses (if-clauses)": {
  "rule": "For an unreal condition in the past, use if + past perfect and would/could/might have + V3 in the result (If it had rained, we would have stayed home).",
  "pattern": "If + had + V3, would/could/might have + V3",
  "right": [
   "If he had studied, he would have passed.",
   "If the rain had stopped, we could have played."
  ],
  "wrong": [
   "If she would have asked, I would have helped → had asked",
   "If they had known, they would told us → would have told"
  ],
  "tip": "Keep would out of the if-clause; put had there instead.",
  "signals": [
   "If + had + V3",
   "would have + V3",
   "could / might have",
   "past unreal meaning"
  ]
 },
 "Tenses: Future Perfect (by + future time)": {
  "rule": "Use the future perfect (will have + V3) for an action that will be complete before a future time or event (By 2030 she will have finished). The time clause itself stays in the present (by the time it ends).",
  "pattern": "by + future time / by the time + present, will have + V3",
  "right": [
   "By next June, they will have built the bridge.",
   "By the time you arrive, I will have left."
  ],
  "wrong": [
   "By 2030, scientists will finish the map → will have finished",
   "By the time she will arrive, we will have eaten → arrives"
  ],
  "tip": "By + a future point signals will have + V3.",
  "signals": [
   "by + future time",
   "by the time + present",
   "will have + V3",
   "before + future event"
  ]
 },
 "Tenses: Future Perfect Progressive": {
  "rule": "The future perfect progressive (will have been + -ing) shows an activity that will have lasted for a period up to a future time (By June, she will have been teaching for ten years).",
  "pattern": "by + future time + for + length → will have been + -ing",
  "right": [
   "By May, he will have been working here for a year.",
   "Next week, we will have been waiting for a month."
  ],
  "wrong": [
   "By 2030, she will be teaching for ten years → will have been teaching",
   "By noon, they will have been drive for hours → driving"
  ],
  "tip": "A future end point plus for + a length of time calls for will have been + -ing.",
  "signals": [
   "by + future time",
   "for + length of time",
   "by the time + present",
   "will have been + -ing"
  ]
 },
 "Tenses: Future Progressive": {
  "rule": "The future progressive (will be + -ing) shows an action in progress at a certain time in the future (At 8 tomorrow I will be driving). After will, the base form be cannot be skipped.",
  "pattern": "will be + -ing (at a future moment)",
  "right": [
   "This time tomorrow, I will be flying to Rome.",
   "At noon, they will be eating lunch."
  ],
  "wrong": [
   "At 9 tomorrow, she will working → will be working",
   "This time next week, we are lie on the beach → will be lying"
  ],
  "tip": "A specific future moment plus an ongoing action means will be + -ing.",
  "signals": [
   "this time tomorrow / next week",
   "at + clock time + future",
   "will be + -ing"
  ]
 },
 "Tenses: Future in the Past (would, was going to)": {
  "rule": "To talk about the future as seen from the past, use would or was/were going to + base verb (In 1990 she said she would move abroad).",
  "pattern": "past verb + would / was going to + base verb",
  "right": [
   "He promised he would call.",
   "They knew the storm was going to hit."
  ],
  "wrong": [
   "She said she will visit us → would visit",
   "He promised that he would came → would come"
  ],
  "tip": "After a past reporting verb, change will to would.",
  "signals": [
   "said / promised / knew + would",
   "was / were going to",
   "past framing verb"
  ]
 },
 "Tenses: It is the first time / This is the + superlative + perfect": {
  "rule": "It is the first time and This is the + superlative take the present perfect (It is the first time I have flown). It was the first time takes the past perfect (It was the first time I had flown).",
  "pattern": "It is the first time + have/has + V3; It was the first time + had + V3",
  "right": [
   "This is the best meal I have ever eaten.",
   "It was the first time she had seen snow."
  ],
  "wrong": [
   "It is the first time I see the sea → have seen",
   "It was the first time he has driven → had driven"
  ],
  "tip": "Match the perfect tense to is (present perfect) or was (past perfect).",
  "signals": [
   "It is the first time",
   "It was the first time",
   "the + superlative + ever",
   "have/had + V3"
  ]
 },
 "Tenses: Mixed-Time Conditionals": {
  "rule": "A mixed conditional joins a past condition with a present result: If + past perfect, would + base verb (If I had studied medicine, I would be a doctor now).",
  "pattern": "If + had + V3 (past), would + base verb (now)",
  "right": [
   "If she had taken the job, she would live in Tokyo now.",
   "If I had slept, I would feel better today."
  ],
  "wrong": [
   "If he had saved money, he would have been rich now → would be",
   "If they had trained, they will be stronger today → would be"
  ],
  "tip": "Now or today in the result clause signals would + base verb.",
  "signals": [
   "If + had + V3",
   "now / today in the result",
   "would + base verb"
  ]
 },
 "Tenses: Modal + Perfect for Past Events": {
  "rule": "Modal + have + V3 talks about the past: must have (sure it happened), might/could have (possible), should have (expected but did not happen). After a modal, use have, never had.",
  "pattern": "must / might / could / should + have + V3",
  "right": [
   "The road is wet, so it must have rained.",
   "You should have taken a map."
  ],
  "wrong": [
   "She must had forgotten → must have forgotten",
   "They might have went home → gone"
  ],
  "tip": "A confident conclusion about the past usually needs must have + V3.",
  "signals": [
   "must have",
   "might / could have",
   "should have",
   "evidence about a past event"
  ]
 },
 "Tenses: Passive Voice across Tenses": {
  "rule": "The passive is be + V3, with be in the needed tense: is built, was built, has been built, had been built, will be built. Since + a past point needs have/has been + V3.",
  "pattern": "be (any tense) + V3",
  "right": [
   "The road has been repaired since May.",
   "The results will be published next week."
  ],
  "wrong": [
   "The stadium has built since 2019 → has been built",
   "The letter was wrote yesterday → written"
  ],
  "tip": "Choose the tense from the time marker, then add been or be + V3.",
  "signals": [
   "since + past point",
   "by + agent",
   "will be / has been / had been",
   "V3 after be"
  ]
 },
 "Tenses: Past Habits (used to, would, be used to)": {
  "rule": "Used to + base verb shows a past habit or state (She used to live here). Be used to + -ing means be accustomed to (She is used to living here). In a statement write used, not use.",
  "pattern": "used to + base verb; be/get used to + -ing",
  "right": [
   "He used to smoke.",
   "She is used to working nights."
  ],
  "wrong": [
   "They use to live in Lima → used to",
   "I am used to wake up early → waking"
  ],
  "tip": "If be or get comes before used to, the next verb takes -ing.",
  "signals": [
   "used to + base verb",
   "be used to + -ing",
   "get used to + -ing",
   "would for past habits"
  ]
 },
 "Tenses: Past Perfect (before, by the time)": {
  "rule": "Use the past perfect (had + V3) for an action or state completed before an earlier point in the past (By the time we arrived, the film had started). By the time + a past event is a strong signal.",
  "pattern": "by the time / before + past event, had + V3",
  "right": [
   "When we arrived, the train had left.",
   "She had finished the report before lunch."
  ],
  "wrong": [
   "By the time police arrived, the thief has fled → had fled",
   "Before 1900, the town had grow → had grown"
  ],
  "tip": "Find the earlier of two past actions; that one takes had + V3.",
  "signals": [
   "by the time + past",
   "before / after + past event",
   "already + past",
   "had + V3"
  ]
 },
 "Tenses: Past Perfect Progressive": {
  "rule": "Use the past perfect progressive (had been + -ing) for an activity that continued up to a point in the past (She had been working for hours when he called). Have been links to now, not to a past point.",
  "pattern": "had been + -ing + for/since ... + past event",
  "right": [
   "They had been waiting for an hour when the bus came.",
   "He had been studying since dawn."
  ],
  "wrong": [
   "She has been working for hours when he called → had been working",
   "We had been walk all day → walking"
  ],
  "tip": "A past event plus a duration up to it signals had been + -ing.",
  "signals": [
   "for + length + when + past",
   "had been + -ing",
   "before / until + past event"
  ]
 },
 "Tenses: Past Progressive (when, while)": {
  "rule": "Use the past progressive (was/were + -ing) for an action in progress when another past event happened (I was cooking when the phone rang). While usually introduces the longer action.",
  "pattern": "was/were + -ing + when + simple past",
  "right": [
   "She was reading when the lights went out.",
   "While they were sleeping, it snowed."
  ],
  "wrong": [
   "They were play chess when we arrived → were playing",
   "While we was driving, it rained → were"
  ],
  "tip": "The longer background action takes was/were + -ing; the short interruption takes the simple past.",
  "signals": [
   "when + simple past",
   "while + was/were + -ing",
   "at that moment",
   "was / were + -ing"
  ]
 },
 "Tenses: Perfect and Progressive Verb Forms": {
  "rule": "Perfect tenses use have/has/had + past participle (V3) and progressive tenses use be + -ing. Irregular verbs have special V3 forms: write-wrote-written, begin-began-begun, take-took-taken.",
  "pattern": "have/has/had + V3; be + -ing",
  "right": [
   "She has taken the test.",
   "They are building a dam."
  ],
  "wrong": [
   "He has took the bus → taken",
   "The river is rise quickly → rising"
  ],
  "tip": "After have, check for V3; after be, check for -ing or V3.",
  "signals": [
   "has / have / had + V3",
   "is / are / was + -ing",
   "irregular V3 forms"
  ]
 },
 "Tenses: Present Perfect Progressive": {
  "rule": "Use the present perfect progressive (have/has been + -ing) for an activity that began in the past and is still continuing (They have been building the bridge for three years).",
  "pattern": "have/has been + -ing + for / since",
  "right": [
   "She has been teaching for ten years.",
   "It has been raining since morning."
  ],
  "wrong": [
   "They are working here since 2019 → have been working",
   "He has been study all day → studying"
  ],
  "tip": "For or since plus an ongoing activity signals have/has been + -ing.",
  "signals": [
   "for + length of time",
   "since + starting point",
   "for the past + period",
   "all day / lately"
  ]
 },
 "Tenses: Present Perfect and Past Perfect Passive": {
  "rule": "Present perfect passive is have/has been + V3 (The bridge has been repaired twice since 2010). Past perfect passive is had been + V3.",
  "pattern": "have/has been + V3; had been + V3",
  "right": [
   "The museum has been renovated since 2015.",
   "The files had been deleted before the audit."
  ],
  "wrong": [
   "The road has repaired twice since May → has been repaired",
   "By 1900, the canal had be finished → had been"
  ],
  "tip": "When the subject receives the action and a perfect tense is needed, add been.",
  "signals": [
   "since / so far + passive",
   "by + past time + passive",
   "has been / had been + V3"
  ]
 },
 "Tenses: Present Perfect vs. Simple Past": {
  "rule": "A finished past time (in 1938, last year, two days ago) takes the simple past, not the present perfect (He visited Rome in 2015). Use the passive when the subject receives the action.",
  "pattern": "finished past time → simple past; time up to now → have/has + V3",
  "right": [
   "She moved to Paris in 2018.",
   "The fossil was found last year."
  ],
  "wrong": [
   "He has visited Rome in 2015 → visited",
   "The bridge has been built in 1932 → was built"
  ],
  "tip": "A specific past date rules out has or have.",
  "signals": [
   "in + past year",
   "last / ago / yesterday",
   "since / so far → present perfect"
  ]
 },
 "Tenses: Present Perfect with Since or For": {
  "rule": "Since + a starting point or for + a length of time, for a period that reaches the present, takes the present perfect (She has lived here since 2010). The since-clause itself uses the simple past.",
  "pattern": "have/has + V3 + since + point / for + length",
  "right": [
   "He has worked here since 2020.",
   "We have known them for years."
  ],
  "wrong": [
   "She lives here since 2010 → has lived",
   "They have been friends since they have met → met"
  ],
  "tip": "Since or for with a period up to now means have or has + V3.",
  "signals": [
   "since + year / event",
   "for + length of time",
   "ever since",
   "have / has + V3"
  ]
 },
 "Tenses: Present Progressive (now, currently)": {
  "rule": "Use the present progressive (am/is/are + -ing) for actions in progress now or around now (She is writing a report at the moment). The simple present is for habits and facts.",
  "pattern": "am/is/are + -ing + now / currently",
  "right": [
   "The team is testing a new engine now.",
   "Prices are rising this month."
  ],
  "wrong": [
   "Look, it rains → it is raining",
   "Currently, engineers designs a new bridge → are designing"
  ],
  "tip": "Now, currently and at the moment point to am/is/are + -ing.",
  "signals": [
   "now / right now",
   "currently",
   "at the moment",
   "this week / these days",
   "Look! / Listen!"
  ]
 },
 "Tenses: Present Tense in Future Time Clauses": {
  "rule": "After time words such as when, until, before, after, as soon as and once, use the present tense for future meaning (I will call you when I arrive, not when I will arrive).",
  "pattern": "will + base verb, when/until/as soon as + present tense",
  "right": [
   "We will start when everyone arrives.",
   "She will wait until the rain stops."
  ],
  "wrong": [
   "I will call you when I will land → land",
   "As soon as the store will open, we will go → opens"
  ],
  "tip": "Keep will in the main clause only.",
  "signals": [
   "when / until / before / after + future meaning",
   "as soon as / once",
   "will in the main clause"
  ]
 },
 "Tenses: Sequence of Tenses (past reporting verb)": {
  "rule": "After a past reporting verb, tenses move back: present to past, present perfect or past to past perfect (She said she had finished).",
  "pattern": "said / reported + that + backshifted verb",
  "right": [
   "He said he was tired.",
   "She reported that the team had won."
  ],
  "wrong": [
   "He said he is busy → was",
   "They reported that the rover has landed → had landed"
  ],
  "tip": "A past reporting verb usually pulls the next verb one step back in time.",
  "signals": [
   "said / told / reported that",
   "explained / claimed that",
   "had + V3 after a past verb"
  ]
 },
 "Tenses: Simple Future (will, be going to)": {
  "rule": "Use will or be going to + base verb for predictions and plans about the future (Prices will rise next year). Past and perfect forms say the event has already taken place.",
  "pattern": "will / be going to + base verb + future time",
  "right": [
   "The museum will open next spring.",
   "It is going to rain soon."
  ],
  "wrong": [
   "Next year, the city opened a new park → will open",
   "In the coming decades, sea levels will rising → will rise"
  ],
  "tip": "A future time marker needs will or be going to + base verb.",
  "signals": [
   "next year / next month",
   "in the coming decades",
   "tomorrow / soon",
   "will + base verb"
  ]
 },
 "Tenses: Simple Past with a Past Time Marker": {
  "rule": "Ago, yesterday, last + time and in + a past year take the simple past (He left ten minutes ago). The present perfect cannot be used with them.",
  "pattern": "simple past + ago / yesterday / last / in + past year",
  "right": [
   "The war ended in 1945.",
   "She called two hours ago."
  ],
  "wrong": [
   "He has left an hour ago → left",
   "The fire has begun in 1871 → began"
  ],
  "tip": "Ago always means simple past.",
  "signals": [
   "ago",
   "yesterday",
   "last week / year",
   "in + past year"
  ]
 },
 "Tenses: Simple Present for Facts and Habits": {
  "rule": "Use the simple present for facts that are always true and for habits (Water boils at 100°C). The progressive (is boiling) is for actions happening at the moment.",
  "pattern": "subject + base verb / verb-s (facts and habits)",
  "right": [
   "The Earth orbits the Sun.",
   "Bees collect nectar from flowers."
  ],
  "wrong": [
   "Ice is melting at 0°C as a rule → melts",
   "The sun rise in the east → rises"
  ],
  "tip": "Scientific facts and routines take the simple present, with -s for a singular subject.",
  "signals": [
   "always / usually / every day",
   "scientific facts",
   "general truths",
   "verb + -s with a singular subject"
  ]
 },
 "Tenses: Stative Verbs (no progressive)": {
  "rule": "Stative verbs (contain, consist, belong, know, own, seem, prefer, include) describe states and are normally not used in progressive forms (The box contains books, not is containing).",
  "pattern": "stative verb in simple form (contains, not is containing)",
  "right": [
   "This bottle contains water.",
   "The house belongs to my aunt."
  ],
  "wrong": [
   "The soup is containing nuts → contains",
   "I am knowing the answer → know"
  ],
  "tip": "If the verb describes a state, not an action, drop the -ing.",
  "signals": [
   "contain / consist / include",
   "know / believe / understand",
   "own / belong / possess",
   "seem / prefer / need"
  ]
 },
 "Tenses: Tense Consistency in Parallel Verbs": {
  "rule": "Verbs that describe the same past events should stay in past forms (She opened the letter and read it). Shift the tense only when the time changes.",
  "pattern": "past verb + and + past verb",
  "right": [
   "He entered the room and sat down.",
   "The team designed the car and tested it."
  ],
  "wrong": [
   "She opened the box and finds a key → found",
   "In 1935 he designed the plane and places it in service → placed"
  ],
  "tip": "Check every verb in the same story for the same tense.",
  "signals": [
   "and / then linking verbs",
   "same past date",
   "series of past actions"
  ]
 },
 "Tenses: Tense after Inversion (no sooner, hardly)": {
  "rule": "No sooner ... than and Hardly/Scarcely ... when show one past action quickly followed by another. Put had before the subject and use the past perfect for the first action (Hardly had we sat down when the lights went out).",
  "pattern": "No sooner had + S + V3 than + past; Hardly had + S + V3 when + past",
  "right": [
   "No sooner had she left than it rained.",
   "Scarcely had we arrived when the show began."
  ],
  "wrong": [
   "No sooner she had left than it rained → had she left",
   "Hardly had he sat down than the phone rang → when"
  ],
  "tip": "No sooner pairs with than; hardly and scarcely pair with when.",
  "signals": [
   "No sooner ... than",
   "Hardly ... when",
   "Scarcely ... when",
   "had + subject + V3"
  ]
 },
 "Tenses: Tense in Reported Questions": {
  "rule": "Reported questions use asked + wh-word/if + subject + verb, with the tense moved back and no do or did (Where were you? → She asked where I had been).",
  "pattern": "asked + wh-word / if + subject + backshifted verb",
  "right": [
   "She asked where I had been.",
   "He asked if we were ready."
  ],
  "wrong": [
   "She asked where did I live → where I lived",
   "He asked if we are ready → were"
  ],
  "tip": "Put the subject before the verb and move the tense back.",
  "signals": [
   "asked + wh-word",
   "asked if / whether",
   "wanted to know",
   "no did after the wh-word"
  ]
 },
 "Tenses: Time Markers (ago, since, for, already, yet)": {
  "rule": "Ago follows a length of time and takes the simple past (two years ago). Since goes before a starting point and for before a length of time, with a perfect tense. Already is used in positive sentences, yet in negatives and questions.",
  "pattern": "length + ago (simple past); since + point / for + length (perfect)",
  "right": [
   "She arrived two days ago.",
   "They have not finished yet."
  ],
  "wrong": [
   "He has lived here since ten years → for",
   "I met her since two weeks → two weeks ago"
  ],
  "tip": "Since needs a point in time; for needs a length of time.",
  "signals": [
   "ago",
   "since / for",
   "already",
   "yet",
   "still"
  ]
 },
 "Tenses: Unreal Past (wish, as if, it is time)": {
  "rule": "Wish + simple past is an unreal present (I wish I knew). Wish + past perfect is a regret about the past (I wish I had studied). As if and if only follow the same pattern, and it is time + subject takes a past form.",
  "pattern": "wish / as if + past (now); wish + had + V3 (past); it is time + S + past",
  "right": [
   "I wish I had more time.",
   "It is time we left."
  ],
  "wrong": [
   "I wish I studied harder last year → had studied",
   "It is high time she goes home → went"
  ],
  "tip": "Move the verb one step back in time after wish, if only and it is time.",
  "signals": [
   "wish",
   "if only",
   "as if / as though",
   "it is (high) time"
  ]
 },
 "Unneeded Pronoun or Extra Word (the river it flows)": {
  "rule": "A clause has only one subject. Do not repeat the subject with a pronoun (The river flows, not The river it flows).",
  "pattern": "subject + verb (no extra pronoun)",
  "right": [
   "The river flows into the sea.",
   "My brother lives in Ohio."
  ],
  "wrong": [
   "The expedition it reached the coast → The expedition reached",
   "The book that I bought it is long → that I bought"
  ],
  "tip": "If a noun subject is already there, delete the pronoun right after it.",
  "signals": [
   "noun + it / they + verb",
   "relative clause + extra it",
   "two subjects for one verb"
  ]
 },
 "Verb + Object + Infinitive (enable / allow / require ... to)": {
  "rule": "Verbs like enable, allow, require, permit, encourage and cause use the pattern verb + object + to-infinitive (allow students to leave).",
  "pattern": "enable / allow / require + object + to + base verb",
  "right": [
   "The grant allowed her to travel.",
   "The law requires drivers to wear belts."
  ],
  "wrong": [
   "The tool enables users detect errors → users to detect",
   "They encouraged us joining → us to join"
  ],
  "tip": "After the object of these verbs, look for to + base verb.",
  "signals": [
   "enable / allow / permit",
   "require / force / cause",
   "encourage / urge / persuade",
   "object + to + verb"
  ]
 },
 "Verb Form after Modal or Auxiliary": {
  "rule": "Modals (can, must, should, will, may) are followed by the base verb with no to (must go, not must to go). Compare have to, which does take to.",
  "pattern": "modal + base verb; modal + be + V3 (passive)",
  "right": [
   "You must wear a helmet.",
   "The bill can be paid online."
  ],
  "wrong": [
   "She can to swim → can swim",
   "The form must sent today → must be sent"
  ],
  "tip": "After a modal, check for a bare base verb, with be added for the passive.",
  "signals": [
   "can / could / may / might",
   "must / should / will / would",
   "modal + be + V3",
   "no to after a modal"
  ]
 },
 "Verb Tense with Time Marker": {
  "rule": "Use the simple past with a finished time (in 1803, last year) and the present perfect for time up to now (since, ever since, so far).",
  "pattern": "in + past year → simple past; since → have/has + V3",
  "right": [
   "The United States bought Louisiana in 1803.",
   "Since 1990, the town has grown."
  ],
  "wrong": [
   "In 1803, the president has decided to act → decided",
   "Since 2000, the lake shrank → has shrunk"
  ],
  "tip": "Let the time marker choose the tense.",
  "signals": [
   "in + past year",
   "last / ago",
   "since / ever since",
   "so far / up to now"
  ]
 },
 "Whether or Not / Whatever / Whoever Clauses": {
  "rule": "Whatever means no matter what, whoever means no matter who, however + adjective means no matter how, and whether ... or not means in either case.",
  "pattern": "whatever / whoever / however + clause; whether ... or not",
  "right": [
   "Whoever wins will get a medal.",
   "Whatever you decide, I will help."
  ],
  "wrong": [
   "Who wins the race gets a prize → Whoever",
   "What you choose, we will support it → Whatever"
  ],
  "tip": "When the meaning is no matter who or what, add -ever.",
  "signals": [
   "no matter what / who",
   "whatever / whoever",
   "whether ... or not",
   "however + adjective"
  ]
 },
 "Word Form (noun, verb, adjective)": {
  "rule": "Each slot needs the right word form: an adjective before a noun (a valuable model), a noun after the/a or before of (the erosion of), and an adverb before a verb or adjective.",
  "pattern": "adjective + noun; the + noun + of; adverb + verb / adjective",
  "right": [
   "It was a useful tool.",
   "The growth of the city was rapid."
  ],
  "wrong": [
   "It is a value model → valuable",
   "The erode of the coast is slow → erosion"
  ],
  "tip": "Look at the words on both sides of the slot to decide the part of speech.",
  "signals": [
   "the + ___ + of",
   "a/an + ___ + noun",
   "suffixes -tion, -ful, -ly, -ize",
   "be + adjective"
  ]
 },
 "Word Order (adjectives, enough, such a)": {
  "rule": "Enough comes after an adjective or adverb (tall enough) and usually before a noun (enough water). Such a comes before an adjective + noun (such a long day).",
  "pattern": "adjective + enough; enough + noun; such a + adjective + noun",
  "right": [
   "The room is large enough for ten people.",
   "It was such a quiet town."
  ],
  "wrong": [
   "The fence is enough high → high enough",
   "It was a such long day → such a long day"
  ],
  "tip": "When enough follows be + adjective, it goes after the adjective.",
  "signals": [
   "adjective + enough",
   "enough + noun",
   "such a + adjective + noun",
   "be + adjective + enough"
  ]
 }
};
