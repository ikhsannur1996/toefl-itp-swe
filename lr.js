// TOEFL ITP Section 1 (Listening Comprehension) and Section 3 (Reading Comprehension) practice sets.
// Audio made with the Kokoro text-to-speech model (Apache-2.0). Built by build_lr.py; do not edit by hand.
const lrQuestions = [
 {
  "id": "L01-A01",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Location & speaker roles",
  "question": "Where does this conversation probably take place?",
  "options": [
   "At a planetarium ticket counter.",
   "In an astronomy classroom.",
   "At a campus bookstore.",
   "In a physics laboratory."
  ],
  "answer": 0,
  "explanation": "Buying tickets for a show and sitting under a dome only fit a planetarium box office.",
  "ex": {
   "hint": "Tickets + show + dome seats → planetarium",
   "evidence": "The dome seats aren't assigned",
   "keys": [
    "dome seats"
   ],
   "check": "Listen for place words: tickets, show, seats, dome.",
   "why": "Buying tickets for a show and sitting under a dome only fit a planetarium box office.",
   "ws": [
    [
     "tickets",
     "someone is buying entry to an event"
    ],
    [
     "dome seats",
     "a theater with a domed ceiling, a planetarium"
    ]
   ],
   "others": {
    "1": "A classroom does not sell tickets for a seven o'clock show.",
    "2": "A bookstore sells books, not show tickets or dome seats.",
    "3": "A lab has no shows or dome seating."
   },
   "rule": "For location questions, add up all the place clues in both turns; no single word is enough.",
   "trap": {
    "bad": "In an astronomy classroom.",
    "badNote": "The topic is the solar system, which sounds like a class.",
    "good": "At a planetarium ticket counter.",
    "goodNote": "Tickets and dome seats point to a show venue, not a class."
   }
  },
  "audio": "audio/l01/A01.mp3",
  "lines": [
   [
    "W",
    "Excuse me, I'd like two tickets for the seven o'clock show about the solar system."
   ],
   [
    "M",
    "Sure. The dome seats aren't assigned, so get here early if you want to sit near the middle."
   ]
  ]
 },
 {
  "id": "L01-A02",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Suggestions & advice",
  "question": "What does the woman suggest the man do?",
  "options": [
   "Ask a classmate to share his data.",
   "Turn in the report after Friday.",
   "Repeat his observations of the moon.",
   "Visit the professor to get some help."
  ],
  "answer": 3,
  "explanation": "Stopping by a professor's office hours means going to see the professor for help.",
  "ex": {
   "hint": "\"Why don't you ...?\" → a suggestion",
   "evidence": "Why don't you stop by Professor Grant's office hours tomorrow?",
   "keys": [
    "Why don't you",
    "office hours"
   ],
   "check": "Catch the verb right after \"Why don't you\".",
   "why": "Stopping by a professor's office hours means going to see the professor for help.",
   "ws": [
    [
     "Why don't you",
     "a suggestion follows"
    ],
    [
     "office hours",
     "time when a professor meets students"
    ]
   ],
   "others": {
    "0": "She never mentions a classmate or sharing data.",
    "1": "Friday is the deadline; she says nothing about handing it in late.",
    "2": "She suggests getting an explanation, not collecting new data."
   },
   "rule": "\"Why don't you ...\", \"Have you tried ...\" and \"You might want to ...\" all introduce advice; the advice is the verb that follows.",
   "trap": {
    "bad": "Turn in the report after Friday.",
    "badNote": "Friday is repeated from the audio.",
    "good": "Visit the professor to get some help.",
    "goodNote": "\"Stop by ... office hours\" = go see the professor."
   }
  },
  "audio": "audio/l01/A02.mp3",
  "lines": [
   [
    "M",
    "My lab report on the phases of the moon is due Friday, and I still don't understand my data."
   ],
   [
    "W",
    "Why don't you stop by Professor Grant's office hours tomorrow? She's great at explaining that kind of thing."
   ]
  ]
 },
 {
  "id": "L01-A03",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Negative expressions",
  "question": "What does the man mean?",
  "options": [
   "He enjoyed using the new telescope.",
   "The telescope had not been installed yet.",
   "Clouds prevented anyone from observing.",
   "Only a few students were allowed to use it."
  ],
  "answer": 2,
  "explanation": "A sky that never clears up stays cloudy, so the telescope could not be used by anyone.",
  "ex": {
   "hint": "never cleared up + nobody could → no one observed because of clouds",
   "evidence": "the sky never cleared up, so nobody could use it",
   "keys": [
    "never cleared up",
    "nobody could"
   ],
   "check": "Listen for the negatives \"never\" and \"nobody\" and what they cancel.",
   "why": "A sky that never clears up stays cloudy, so the telescope could not be used by anyone.",
   "ws": [
    [
     "never cleared up",
     "it stayed cloudy the whole night"
    ],
    [
     "nobody",
     "not a single person"
    ]
   ],
   "others": {
    "0": "He says no one could use it, so he did not enjoy using it.",
    "1": "The telescope is already on the roof; the problem was the sky.",
    "3": "\"Nobody\" means no one at all, not a few students."
   },
   "rule": "Negative words like never, nobody and no one deny the whole statement; restate the meaning positively before choosing.",
   "trap": {
    "bad": "Only a few students were allowed to use it.",
    "badNote": "It sounds like a limit on use.",
    "good": "Clouds prevented anyone from observing.",
    "goodNote": "\"Nobody could\" = zero people, because of the clouds."
   }
  },
  "audio": "audio/l01/A03.mp3",
  "lines": [
   [
    "W",
    "Did you get a chance to look through the new telescope on the roof last night?"
   ],
   [
    "M",
    "No, the sky never cleared up, so nobody could use it."
   ]
  ]
 },
 {
  "id": "L01-A04",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Plans & intentions",
  "question": "What will the woman probably do first?",
  "options": [
   "Take her star map to be copied.",
   "Go to the astronomy club meeting.",
   "Buy a new star map for the club.",
   "Meet a friend at the copy center."
  ],
  "answer": 0,
  "explanation": "She says that before the meeting she must leave her star map at the copy center, so copying it comes first.",
  "ex": {
   "hint": "\"but first I have to\" → the first action",
   "evidence": "first I have to drop off my star map at the copy center",
   "keys": [
    "first I have to",
    "drop off my star map"
   ],
   "check": "Listen for order words such as \"first\" and \"then\".",
   "why": "She says that before the meeting she must leave her star map at the copy center, so copying it comes first.",
   "ws": [
    [
     "planning to",
     "the meeting is a later plan"
    ],
    [
     "but first",
     "the action that comes before"
    ]
   ],
   "others": {
    "1": "She will go to the meeting, but only after the copy center.",
    "2": "She already has a star map; she is not buying one.",
    "3": "No friend is mentioned."
   },
   "rule": "When a speaker has two plans, words like first, before and after tell you the order; the question asks about one of them.",
   "trap": {
    "bad": "Go to the astronomy club meeting.",
    "badNote": "She does plan to go, so it sounds right.",
    "good": "Take her star map to be copied.",
    "goodNote": "\"First\" marks the copy center as the first step."
   }
  },
  "audio": "audio/l01/A04.mp3",
  "lines": [
   [
    "M",
    "Are you going to the astronomy club meeting tonight?"
   ],
   [
    "W",
    "I'm planning to, but first I have to drop off my star map at the copy center."
   ]
  ]
 },
 {
  "id": "L01-A05",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Sound-alike traps",
  "question": "What does the man mean?",
  "options": [
   "He is worried about the bright city lights.",
   "He has to get up early for a trip.",
   "He will take a shower before going out.",
   "He plans to watch it from the plane."
  ],
  "answer": 1,
  "explanation": "An early flight means he must wake up early to travel, so he will go to sleep instead of watching.",
  "ex": {
   "hint": "early flight + need sleep → can't stay up",
   "evidence": "I've got an early flight tomorrow, so I really need some sleep",
   "keys": [
    "early flight",
    "need some sleep"
   ],
   "check": "Ignore words that only sound like the audio (flight/light, shower).",
   "why": "An early flight means he must wake up early to travel, so he will go to sleep instead of watching.",
   "ws": [
    [
     "I'd love to, but",
     "a polite refusal"
    ],
    [
     "early flight",
     "a trip early in the morning"
    ]
   ],
   "others": {
    "0": "\"Lights\" only sounds like \"flight\"; city lights are never mentioned.",
    "2": "\"Shower\" here is a meteor shower, not taking a shower.",
    "3": "He mentions a flight, not watching from a plane."
   },
   "rule": "Sound-alike options reuse a word that sounds like one in the audio but changes the meaning; match the idea, not the sound.",
   "trap": {
    "bad": "He will take a shower before going out.",
    "badNote": "\"Shower\" is heard clearly.",
    "good": "He has to get up early for a trip.",
    "goodNote": "\"Early flight\" + \"need sleep\" = early trip."
   }
  },
  "audio": "audio/l01/A05.mp3",
  "lines": [
   [
    "W",
    "Are you staying up for the meteor shower tonight?"
   ],
   [
    "M",
    "I'd love to, but I've got an early flight tomorrow, so I really need some sleep."
   ]
  ]
 },
 {
  "id": "L01-A06",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Agreement & disagreement",
  "question": "What does the woman mean?",
  "options": [
   "She did not hear what the man said.",
   "She thought the show was too long.",
   "She agrees that the show was excellent.",
   "She wants to see the show a second time."
  ],
  "answer": 2,
  "explanation": "\"You can say that again\" means she completely agrees, and not wanting it to end shows she loved it.",
  "ex": {
   "hint": "\"You can say that again\" → strong agreement",
   "evidence": "You can say that again.",
   "keys": [
    "You can say that again"
   ],
   "check": "Know the fixed phrases for agreeing: You can say that again, I'll say, Tell me about it.",
   "why": "\"You can say that again\" means she completely agrees, and not wanting it to end shows she loved it.",
   "ws": [
    [
     "You can say that again",
     "I completely agree"
    ],
    [
     "didn't want it to end",
     "she enjoyed it very much"
    ]
   ],
   "others": {
    "0": "The phrase is not a request to repeat; it shows agreement.",
    "1": "Not wanting it to end means it was enjoyable, not too long.",
    "3": "\"Again\" is about saying, not seeing the show again."
   },
   "rule": "Agreement idioms often contain words like again or more that are not meant literally; learn them as whole phrases.",
   "trap": {
    "bad": "She did not hear what the man said.",
    "badNote": "\"Say that again\" sounds like a request to repeat.",
    "good": "She agrees that the show was excellent.",
    "goodNote": "It is a fixed phrase meaning \"I totally agree\"."
   }
  },
  "audio": "audio/l01/A06.mp3",
  "lines": [
   [
    "M",
    "That planetarium show about black holes was the best one this semester."
   ],
   [
    "W",
    "You can say that again. I didn't want it to end."
   ]
  ]
 },
 {
  "id": "L01-A07",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Passive & causative",
  "question": "What does the man mean?",
  "options": [
   "He bought a new telescope downtown.",
   "He repaired the lens by himself.",
   "He works at a camera shop downtown.",
   "Someone else fixed his telescope for him."
  ],
  "answer": 3,
  "explanation": "\"Had it repaired\" is causative: workers at the shop did the repair, not the man.",
  "ex": {
   "hint": "had it repaired → someone else did the repair",
   "evidence": "I had it repaired at the camera shop downtown",
   "keys": [
    "had it repaired"
   ],
   "check": "Listen for \"have/get + object + past participle\".",
   "why": "\"Had it repaired\" is causative: workers at the shop did the repair, not the man.",
   "ws": [
    [
     "No,",
     "he did not do it himself"
    ],
    [
     "had it repaired",
     "he arranged for another person to repair it"
    ]
   ],
   "others": {
    "0": "The telescope is his old one, now repaired, not a new purchase.",
    "1": "He answers \"No\" to doing it himself.",
    "2": "He is a customer of the shop, not an employee."
   },
   "rule": "In \"have something done\", the subject arranges the action and another person does it.",
   "trap": {
    "bad": "He repaired the lens by himself.",
    "badNote": "\"I ... repaired\" both appear in his sentence.",
    "good": "Someone else fixed his telescope for him.",
    "goodNote": "\"Had it repaired\" = paid someone to do it."
   }
  },
  "audio": "audio/l01/A07.mp3",
  "lines": [
   [
    "W",
    "Your old telescope looks brand new. Did you replace the lens yourself?"
   ],
   [
    "M",
    "No, I had it repaired at the camera shop downtown."
   ]
  ]
 },
 {
  "id": "L01-A08",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Almost-negative words",
  "question": "What does the woman say about the star party?",
  "options": [
   "It was too crowded to see well.",
   "Very few people attended it.",
   "It was moved indoors because of the cold.",
   "No one was able to see any stars."
  ],
  "answer": 1,
  "explanation": "\"Hardly anyone came\" means only a very small number of people attended.",
  "ex": {
   "hint": "Hardly anyone → almost no one, very few",
   "evidence": "Hardly anyone came.",
   "keys": [
    "Hardly anyone"
   ],
   "check": "Treat hardly, barely and scarcely as \"almost not\".",
   "why": "\"Hardly anyone came\" means only a very small number of people attended.",
   "ws": [
    [
     "Hardly anyone",
     "almost nobody, only a few"
    ],
    [
     "kept them home",
     "the reason people stayed away"
    ]
   ],
   "others": {
    "0": "Very few people came, so it was the opposite of crowded.",
    "2": "The cold kept people home; nothing was moved indoors.",
    "3": "She talks about attendance, not about whether stars could be seen."
   },
   "rule": "Almost-negative words (hardly, barely, scarcely, seldom) mean \"almost not\"; they are close to negative, not positive.",
   "trap": {
    "bad": "It was too crowded to see well.",
    "badNote": "Listeners miss \"hardly\" and hear only \"anyone came\".",
    "good": "Very few people attended it.",
    "goodNote": "\"Hardly anyone\" = almost nobody."
   }
  },
  "audio": "audio/l01/A08.mp3",
  "lines": [
   [
    "M",
    "How many people showed up for the star party on the soccer field?"
   ],
   [
    "W",
    "Hardly anyone came. I guess the cold weather kept them home."
   ]
  ]
 },
 {
  "id": "L01-A09",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Emphasis & comparison",
  "question": "What does the man say about the new textbook?",
  "options": [
   "It is easier than the old one.",
   "It is about as difficult as the old one.",
   "It has fewer chapters than the old one.",
   "It is more difficult than the old one."
  ],
  "answer": 3,
  "explanation": "\"Even harder\" means the new book is more difficult than the old one, which was already hard.",
  "ex": {
   "hint": "even harder → more difficult",
   "evidence": "It's even harder.",
   "keys": [
    "even harder"
   ],
   "check": "Catch the comparative word and its direction: harder, easier, as ... as.",
   "why": "\"Even harder\" means the new book is more difficult than the old one, which was already hard.",
   "ws": [
    [
     "even harder",
     "more difficult than the already hard old book"
    ],
    [
     "read every chapter twice",
     "evidence of difficulty"
    ]
   ],
   "others": {
    "0": "Harder is the opposite of easier.",
    "1": "\"As hard as\" was the question; he says it is harder, not equal.",
    "2": "He says nothing about the number of chapters."
   },
   "rule": "\"Even\" before a comparative adds emphasis: both are hard, but the second is more so.",
   "trap": {
    "bad": "It is about as difficult as the old one.",
    "badNote": "\"As hard as\" is heard in the question.",
    "good": "It is more difficult than the old one.",
    "goodNote": "\"Even harder\" goes beyond equal."
   }
  },
  "audio": "audio/l01/A09.mp3",
  "lines": [
   [
    "W",
    "Is the new astronomy textbook as hard as the old one?"
   ],
   [
    "M",
    "It's even harder. I have to read every chapter twice."
   ]
  ]
 },
 {
  "id": "L01-A10",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Idioms & expressions",
  "question": "What does the woman mean?",
  "options": [
   "The man should leave for the agency right away.",
   "The man should try to get the internship.",
   "The man might lose his current position.",
   "The internship is not worth the effort."
  ],
  "answer": 1,
  "explanation": "\"Go for it\" encourages him to apply, and \"nothing to lose\" means trying has no downside.",
  "ex": {
   "hint": "\"Go for it\" + \"nothing to lose\" → try",
   "evidence": "Go for it. You've got nothing to lose.",
   "keys": [
    "Go for it",
    "nothing to lose"
   ],
   "check": "Learn common encouragement idioms as whole units.",
   "why": "\"Go for it\" encourages him to apply, and \"nothing to lose\" means trying has no downside.",
   "ws": [
    [
     "Go for it",
     "do it, try"
    ],
    [
     "nothing to lose",
     "there is no risk in trying"
    ]
   ],
   "others": {
    "0": "\"Go\" is not about traveling to the agency.",
    "2": "\"Lose\" is used in the idiom meaning there is no risk.",
    "3": "She encourages him, so she thinks it is worth trying."
   },
   "rule": "Idioms are not literal: go for it = try it; nothing to lose = no risk.",
   "trap": {
    "bad": "The man might lose his current position.",
    "badNote": "\"Lose\" is heard directly.",
    "good": "The man should try to get the internship.",
    "goodNote": "\"Nothing to lose\" means no risk."
   }
  },
  "audio": "audio/l01/A10.mp3",
  "lines": [
   [
    "M",
    "I'm thinking about applying for that summer internship at the space agency."
   ],
   [
    "W",
    "Go for it. You've got nothing to lose."
   ]
  ]
 },
 {
  "id": "L01-A11",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Surprise & unexpected news",
  "question": "What does the man imply?",
  "options": [
   "He knew the launch would be canceled.",
   "He expected the launch to take place.",
   "He watched the launch on TV this morning.",
   "He prefers to watch launches in person."
  ],
  "answer": 1,
  "explanation": "He was sure the launch would go ahead, so the cancellation surprises him.",
  "ex": {
   "hint": "Really? + I was sure they'd go ahead → he expected the launch",
   "evidence": "Really? I was sure they'd go ahead",
   "keys": [
    "Really?",
    "I was sure"
   ],
   "check": "After \"Really?\", listen for what the speaker had believed.",
   "why": "He was sure the launch would go ahead, so the cancellation surprises him.",
   "ws": [
    [
     "called off",
     "canceled"
    ],
    [
     "I was sure they'd go ahead",
     "he expected it to happen"
    ]
   ],
   "others": {
    "0": "He is surprised, so he did not know it would be canceled.",
    "2": "The forecast was this morning; the launch was planned for tonight and was canceled.",
    "3": "He says nothing about how he likes to watch launches."
   },
   "rule": "In surprise items, the speaker's old belief (I thought, I was sure) is the opposite of the news.",
   "trap": {
    "bad": "He knew the launch would be canceled.",
    "badNote": "\"Called off\" is the news, so it seems known.",
    "good": "He expected the launch to take place.",
    "goodNote": "\"I was sure they'd go ahead\" = he expected it."
   }
  },
  "audio": "audio/l01/A11.mp3",
  "lines": [
   [
    "W",
    "They called off tonight's rocket launch because of high winds."
   ],
   [
    "M",
    "Really? I was sure they'd go ahead, since the forecast looked perfect this morning."
   ]
  ]
 },
 {
  "id": "L01-A12",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Assumptions & inference",
  "question": "What had the woman assumed?",
  "options": [
   "The man had already finished his sketches.",
   "The observatory had been repaired long ago.",
   "The man was not taking an astronomy class.",
   "The observatory was still closed."
  ],
  "answer": 3,
  "explanation": "She asks if it has finally reopened, which shows she believed it was still closed for repairs.",
  "ex": {
   "hint": "\"so they've finally reopened it?\" → she thought it was closed",
   "evidence": "so they've finally reopened it after the roof repairs?",
   "keys": [
    "finally reopened"
   ],
   "check": "A surprised question with \"so ... finally\" reveals the earlier belief.",
   "why": "She asks if it has finally reopened, which shows she believed it was still closed for repairs.",
   "ws": [
    [
     "Oh, so",
     "new information changes her belief"
    ],
    [
     "finally reopened",
     "it was closed before"
    ]
   ],
   "others": {
    "0": "He says he is going to finish them, so they are not finished.",
    "1": "\"Finally\" shows the repairs seemed to take a long time, not that they ended long ago.",
    "2": "Nothing in her reply is about his classes."
   },
   "rule": "\"What had the speaker assumed?\" asks for the belief before the news; it is usually the opposite of the new fact.",
   "trap": {
    "bad": "The observatory had been repaired long ago.",
    "badNote": "\"Repairs\" is heard.",
    "good": "The observatory was still closed.",
    "goodNote": "\"Finally reopened\" = she thought it was closed."
   }
  },
  "audio": "audio/l01/A12.mp3",
  "lines": [
   [
    "M",
    "I'm heading over to the observatory to finish my moon sketches."
   ],
   [
    "W",
    "Oh, so they've finally reopened it after the roof repairs?"
   ]
  ]
 },
 {
  "id": "L01-A13",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Double negatives",
  "question": "What does the man mean?",
  "options": [
   "Doctor Patel will probably refuse the request.",
   "The project must be finished in advance.",
   "They should not use the big telescope.",
   "There is a good chance of getting permission."
  ],
  "answer": 3,
  "explanation": "\"Not unlikely\" means fairly likely, so they will probably get permission if they ask early.",
  "ex": {
   "hint": "not unlikely → likely",
   "evidence": "It's not unlikely, as long as we ask well in advance.",
   "keys": [
    "not unlikely"
   ],
   "check": "Cancel the two negatives: not + unlikely = likely.",
   "why": "\"Not unlikely\" means fairly likely, so they will probably get permission if they ask early.",
   "ws": [
    [
     "not unlikely",
     "two negatives make a positive: likely"
    ],
    [
     "as long as",
     "the condition for permission"
    ]
   ],
   "others": {
    "0": "Two negatives make a positive, so refusal is not probable.",
    "1": "\"In advance\" is about asking early, not finishing the project.",
    "2": "He thinks they can use it; he gives no warning against it."
   },
   "rule": "A negative word (not, no) plus a negative prefix (un-, im-, dis-) makes a positive meaning.",
   "trap": {
    "bad": "Doctor Patel will probably refuse the request.",
    "badNote": "Two negative sounds make it feel negative.",
    "good": "There is a good chance of getting permission.",
    "goodNote": "not + unlikely = likely."
   }
  },
  "audio": "audio/l01/A13.mp3",
  "lines": [
   [
    "W",
    "Do you think Doctor Patel will let us use the big telescope for our project?"
   ],
   [
    "M",
    "It's not unlikely, as long as we ask well in advance."
   ]
  ]
 },
 {
  "id": "L01-A14",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Wishes & contrary-to-fact",
  "question": "What does the woman mean?",
  "options": [
   "She saw the eclipse while studying.",
   "She did not see the eclipse.",
   "She hopes to see an eclipse next week.",
   "She studied the eclipse for a class."
  ],
  "answer": 1,
  "explanation": "\"I wish I had\" means she did not see it, and she adds that she missed it.",
  "ex": {
   "hint": "\"I wish I had\" → she didn't",
   "evidence": "I wish I had.",
   "keys": [
    "I wish I had"
   ],
   "check": "A wish about the past means the opposite really happened.",
   "why": "\"I wish I had\" means she did not see it, and she adds that she missed it.",
   "ws": [
    [
     "I wish I had",
     "she did not see it"
    ],
    [
     "missed the whole thing",
     "none of it was seen"
    ]
   ],
   "others": {
    "0": "She fell asleep, so she did not watch while studying.",
    "2": "She does not mention a future eclipse.",
    "3": "She was studying, but not studying the eclipse."
   },
   "rule": "\"I wish + past perfect\" describes something that did not happen.",
   "trap": {
    "bad": "She saw the eclipse while studying.",
    "badNote": "\"Studying\" and the eclipse are both mentioned.",
    "good": "She did not see the eclipse.",
    "goodNote": "A past wish = it did not happen."
   }
  },
  "audio": "audio/l01/A14.mp3",
  "lines": [
   [
    "M",
    "Did you get to see the lunar eclipse on Tuesday night?"
   ],
   [
    "W",
    "I wish I had. I fell asleep studying and missed the whole thing."
   ]
  ]
 },
 {
  "id": "L01-A15",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Suggestions & advice",
  "question": "What does the man suggest the woman do?",
  "options": [
   "Order a map through the bookstore.",
   "Borrow a map from a classmate.",
   "Wait until the bookstore restocks.",
   "Look for a map at the planetarium."
  ],
  "answer": 3,
  "explanation": "He suggests checking the planetarium gift shop, which usually sells some star maps.",
  "ex": {
   "hint": "\"Have you tried ...?\" → suggestion",
   "evidence": "Have you tried the gift shop at the planetarium?",
   "keys": [
    "Have you tried"
   ],
   "check": "Treat \"Have you tried ...?\" as advice, not a real question.",
   "why": "He suggests checking the planetarium gift shop, which usually sells some star maps.",
   "ws": [
    [
     "Have you tried",
     "a suggestion follows"
    ],
    [
     "usually carry a few",
     "the shop sells them"
    ]
   ],
   "others": {
    "0": "The bookstore is sold out; he points her elsewhere.",
    "1": "No classmate is mentioned.",
    "2": "He gives another place to buy now, not a reason to wait."
   },
   "rule": "Questions such as \"Have you tried ...?\" or \"Why not ...?\" are suggestions; the place or action after them is the answer.",
   "trap": {
    "bad": "Wait until the bookstore restocks.",
    "badNote": "The bookstore is heard twice.",
    "good": "Look for a map at the planetarium.",
    "goodNote": "\"Have you tried the gift shop at the planetarium\" = go there."
   }
  },
  "audio": "audio/l01/A15.mp3",
  "lines": [
   [
    "W",
    "I can't find a star map anywhere on campus. The bookstore is completely sold out."
   ],
   [
    "M",
    "Have you tried the gift shop at the planetarium? They usually carry a few."
   ]
  ]
 },
 {
  "id": "L01-A16",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Location & speaker roles",
  "question": "Who is the woman most likely?",
  "options": [
   "An astronomy department secretary.",
   "A telescope repair technician.",
   "A planetarium tour guide.",
   "A student in his lab section."
  ],
  "answer": 0,
  "explanation": "She checks the department's schedule and processes his section change form, which is the work of department office staff.",
  "ex": {
   "hint": "department schedule + change form + I'll process it → office staff",
   "evidence": "Let me check the department schedule.",
   "keys": [
    "department schedule"
   ],
   "check": "Listen for job clues: who checks schedules and processes forms?",
   "why": "She checks the department's schedule and processes his section change form, which is the work of department office staff.",
   "ws": [
    [
     "department schedule",
     "she has access to department records"
    ],
    [
     "I'll process it",
     "she handles paperwork"
    ]
   ],
   "others": {
    "1": "Nothing is repaired; she handles a schedule change.",
    "2": "A tour guide would not change lab sections.",
    "3": "A classmate cannot process an official change form."
   },
   "rule": "For speaker-role questions, focus on what the person can do (check records, process forms, prescribe, grade).",
   "trap": {
    "bad": "A student in his lab section.",
    "badNote": "\"Lab section\" is mentioned.",
    "good": "An astronomy department secretary.",
    "goodNote": "Only office staff process a change form."
   }
  },
  "audio": "audio/l01/A16.mp3",
  "lines": [
   [
    "M",
    "I'd like to switch my astronomy lab section to Thursday afternoon, if there's still room."
   ],
   [
    "W",
    "Let me check the department schedule. Yes, Thursday has one seat open, so just fill out this change form and I'll process it."
   ]
  ]
 },
 {
  "id": "L01-A17",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Negative expressions",
  "question": "What does the man mean?",
  "options": [
   "He left the lecture before the end.",
   "He found the lecture very hard to understand.",
   "He enjoyed the slides more than the talk.",
   "He had already seen most of the slides."
  ],
  "answer": 1,
  "explanation": "He says it was not at all easy to follow; slides going over his head means he could not understand them.",
  "ex": {
   "hint": "Not in the least → not at all; over my head → too difficult",
   "evidence": "Not in the least. Most of the slides went right over my head.",
   "keys": [
    "Not in the least",
    "over my head"
   ],
   "check": "\"Not in the least\" is a strong negative: not at all.",
   "why": "He says it was not at all easy to follow; slides going over his head means he could not understand them.",
   "ws": [
    [
     "Not in the least",
     "not at all"
    ],
    [
     "went right over my head",
     "too difficult to understand"
    ]
   ],
   "others": {
    "0": "He never says he left early.",
    "2": "He says he could not understand the slides, not that he enjoyed them.",
    "3": "\"Went over my head\" is about understanding, not having seen them."
   },
   "rule": "Strong negatives (not in the least, by no means, not at all) completely deny the idea in the question.",
   "trap": {
    "bad": "He enjoyed the slides more than the talk.",
    "badNote": "Slides are the only thing he mentions.",
    "good": "He found the lecture very hard to understand.",
    "goodNote": "Not in the least easy = very hard."
   }
  },
  "audio": "audio/l01/A17.mp3",
  "lines": [
   [
    "W",
    "Was the guest lecture on dark matter easy to follow?"
   ],
   [
    "M",
    "Not in the least. Most of the slides went right over my head."
   ]
  ]
 },
 {
  "id": "L01-A18",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Idioms & expressions",
  "question": "What does the woman mean?",
  "options": [
   "She is well prepared for the presentation.",
   "She has not been sleeping well lately.",
   "She would rather present her project at night.",
   "She plans to rehearse once more tonight."
  ],
  "answer": 0,
  "explanation": "Rehearsing many times means she can give the talk easily, so she is well prepared.",
  "ex": {
   "hint": "\"could do it in my sleep\" → knows it perfectly",
   "evidence": "I've rehearsed it so many times I could do it in my sleep",
   "keys": [
    "rehearsed it so many times",
    "in my sleep"
   ],
   "check": "Ignore the literal meaning of sleep; hear the idiom.",
   "why": "Rehearsing many times means she can give the talk easily, so she is well prepared.",
   "ws": [
    [
     "rehearsed it so many times",
     "a lot of practice"
    ],
    [
     "could do it in my sleep",
     "it is very easy for her now"
    ]
   ],
   "others": {
    "1": "\"Sleep\" is part of the idiom, not a complaint about sleep.",
    "2": "She says nothing about the time of the presentation.",
    "3": "She has rehearsed enough already; no more practice is mentioned."
   },
   "rule": "\"Could do it in my sleep\" means something is so familiar it needs no effort.",
   "trap": {
    "bad": "She has not been sleeping well lately.",
    "badNote": "\"Sleep\" is heard at the end.",
    "good": "She is well prepared for the presentation.",
    "goodNote": "Doing it in your sleep = it is easy because of practice."
   }
  },
  "audio": "audio/l01/A18.mp3",
  "lines": [
   [
    "M",
    "Are you nervous about presenting your telescope project to the whole department?"
   ],
   [
    "W",
    "A little, but I've rehearsed it so many times I could do it in my sleep."
   ]
  ]
 },
 {
  "id": "L01-A19",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Plans & intentions",
  "question": "What will the man probably do this weekend?",
  "options": [
   "Drive to the desert with a friend.",
   "Rent a car to drive to the desert.",
   "Take photographs from a campus rooftop.",
   "Stay home and skip the photography."
  ],
  "answer": 2,
  "explanation": "His car is unavailable, so instead of the desert he will photograph from the science building's roof on campus.",
  "ex": {
   "hint": "I was, but ... instead → new plan",
   "evidence": "I'll just set up my camera on the roof of the science building instead",
   "keys": [
    "roof of the science building",
    "instead"
   ],
   "check": "When a plan changes, the words after \"but\" and \"instead\" give the new plan.",
   "why": "His car is unavailable, so instead of the desert he will photograph from the science building's roof on campus.",
   "ws": [
    [
     "I was, but",
     "the old plan is canceled"
    ],
    [
     "instead",
     "the new plan"
    ]
   ],
   "others": {
    "0": "His car is in the shop and no friend is mentioned.",
    "1": "He does not mention renting; he changes the location.",
    "3": "He still plans to photograph, just from a different place."
   },
   "rule": "\"I was going to ... but ...\" signals a changed plan; choose the replacement, not the original.",
   "trap": {
    "bad": "Rent a car to drive to the desert.",
    "badNote": "It seems a logical fix for the car problem.",
    "good": "Take photographs from a campus rooftop.",
    "goodNote": "\"Instead\" points to the roof of the science building."
   }
  },
  "audio": "audio/l01/A19.mp3",
  "lines": [
   [
    "W",
    "Weren't you going to drive out to the desert to photograph the Milky Way this weekend?"
   ],
   [
    "M",
    "I was, but my car's in the shop, so I'll just set up my camera on the roof of the science building instead."
   ]
  ]
 },
 {
  "id": "L01-A20",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Sound-alike traps",
  "question": "What does the woman say about the comet?",
  "options": [
   "The professor commented on it at length.",
   "It was visible during the lecture.",
   "It can be seen in the east next week.",
   "It passed close to Earth last week."
  ],
  "answer": 2,
  "explanation": "The professor said the comet will be visible in the eastern sky next week.",
  "ex": {
   "hint": "visible in the eastern sky next week → seen in the east",
   "evidence": "it'll be visible in the eastern sky next week",
   "keys": [
    "eastern sky",
    "next week"
   ],
   "check": "Separate comet from comment, and east from least.",
   "why": "The professor said the comet will be visible in the eastern sky next week.",
   "ws": [
    [
     "brief comment",
     "she spoke about it only a little"
    ],
    [
     "visible in the eastern sky",
     "where and when to see it"
    ]
   ],
   "others": {
    "0": "Her comment was brief, not at length.",
    "1": "It will be visible next week, not during the lecture.",
    "3": "She speaks of next week in the future, not of last week."
   },
   "rule": "When two words sound alike (comet / comment), check which one each option really refers to.",
   "trap": {
    "bad": "The professor commented on it at length.",
    "badNote": "\"Comment\" sounds like \"comet\" and is heard.",
    "good": "It can be seen in the east next week.",
    "goodNote": "\"Visible in the eastern sky next week\" restated."
   }
  },
  "audio": "audio/l01/A20.mp3",
  "lines": [
   [
    "M",
    "Did Professor Lin say anything about the comet in today's lecture?"
   ],
   [
    "W",
    "Just a brief comment at the end. She said it'll be visible in the eastern sky next week."
   ]
  ]
 },
 {
  "id": "L01-A21",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Agreement & disagreement",
  "question": "What does the man mean?",
  "options": [
   "He supports the idea but doubts it will happen.",
   "He disagrees because it would cost too much.",
   "He thinks the observatory is already open on weekends.",
   "He wants more information before he decides."
  ],
  "answer": 0,
  "explanation": "He fully agrees with opening it on weekends but doubts there is enough money to do it.",
  "ex": {
   "hint": "couldn't agree more → full agreement; though I doubt → but unlikely",
   "evidence": "I couldn't agree more, though I doubt the budget would stretch that far.",
   "keys": [
    "couldn't agree more",
    "I doubt the budget"
   ],
   "check": "Hear \"couldn't agree more\" as total agreement, then catch the \"though\" part.",
   "why": "He fully agrees with opening it on weekends but doubts there is enough money to do it.",
   "ws": [
    [
     "couldn't agree more",
     "I agree completely"
    ],
    [
     "though I doubt",
     "a reservation about whether it can happen"
    ]
   ],
   "others": {
    "1": "\"Couldn't\" here is agreement; he doubts the budget, not the idea.",
    "2": "He doubts it could happen, so it is not open now.",
    "3": "He already agrees; he does not ask for information."
   },
   "rule": "\"I couldn't agree more\" is strong agreement despite the negative; a following \"though\" adds a doubt, not disagreement.",
   "trap": {
    "bad": "He disagrees because it would cost too much.",
    "badNote": "\"Couldn't\" and \"budget\" sound negative.",
    "good": "He supports the idea but doubts it will happen.",
    "goodNote": "Total agreement + doubt about money."
   }
  },
  "audio": "audio/l01/A21.mp3",
  "lines": [
   [
    "W",
    "I think the department should open the observatory to the public on weekends."
   ],
   [
    "M",
    "I couldn't agree more, though I doubt the budget would stretch that far."
   ]
  ]
 },
 {
  "id": "L01-A22",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Double negatives",
  "question": "What does the woman imply about Maria?",
  "options": [
   "She never lets anyone use her binoculars.",
   "She has lent her binoculars to people before.",
   "She will be watching the meteor shower too.",
   "She has already lent them to someone else."
  ],
  "answer": 1,
  "explanation": "Saying it is not as though Maria never lends them means she does lend them, so she probably won't mind.",
  "ex": {
   "hint": "not as though she never lends → she does lend them",
   "evidence": "It's not as though she never lends them out.",
   "keys": [
    "not as though she never"
   ],
   "check": "Cancel the two negatives: not ... never = sometimes, does.",
   "why": "Saying it is not as though Maria never lends them means she does lend them, so she probably won't mind.",
   "ws": [
    [
     "not as though",
     "the following idea is false"
    ],
    [
     "never lends them out",
     "the idea that is denied"
    ]
   ],
   "others": {
    "0": "This is the idea the woman denies.",
    "2": "Nothing suggests Maria will watch the shower.",
    "3": "No other borrower is mentioned."
   },
   "rule": "\"It's not as though + negative\" denies the negative idea, so the meaning becomes positive.",
   "trap": {
    "bad": "She never lets anyone use her binoculars.",
    "badNote": "\"Never lends\" is heard word for word.",
    "good": "She has lent her binoculars to people before.",
    "goodNote": "not + never = she does lend them."
   }
  },
  "audio": "audio/l01/A22.mp3",
  "lines": [
   [
    "M",
    "Do you think Maria would mind if I borrowed her binoculars for the meteor shower?"
   ],
   [
    "W",
    "It's not as though she never lends them out. Just make sure you give them back by Monday."
   ]
  ]
 },
 {
  "id": "L01-A23",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Wishes & contrary-to-fact",
  "question": "What can be inferred about the man?",
  "options": [
   "He brought his notes but did not use them.",
   "Doctor Okafor did not attend the presentation.",
   "He knew the questions before the presentation.",
   "He was not prepared for a question about his data."
  ],
  "answer": 3,
  "explanation": "He did not know the question was coming and did not bring his notes, so he was unprepared for it.",
  "ex": {
   "hint": "If I'd known ... I would have brought → he didn't know and didn't bring notes",
   "evidence": "If I'd known Doctor Okafor was going to ask about my data, I would have brought my notes",
   "keys": [
    "If I'd known",
    "would have brought"
   ],
   "check": "Reverse both halves of a past contrary-to-fact sentence.",
   "why": "He did not know the question was coming and did not bring his notes, so he was unprepared for it.",
   "ws": [
    [
     "If I'd known",
     "he did not know"
    ],
    [
     "would have brought my notes",
     "he did not bring them"
    ]
   ],
   "others": {
    "0": "\"Would have brought\" means he did not bring them.",
    "1": "Doctor Okafor was there and asked a question.",
    "2": "\"If I'd known\" means he did not know beforehand."
   },
   "rule": "In \"If + had + past participle, would have + past participle\", both actions are the opposite of what happened.",
   "trap": {
    "bad": "He brought his notes but did not use them.",
    "badNote": "\"Brought my notes\" is heard.",
    "good": "He was not prepared for a question about his data.",
    "goodNote": "Both halves are untrue: he didn't know and didn't bring notes."
   }
  },
  "audio": "audio/l01/A23.mp3",
  "lines": [
   [
    "W",
    "How did your presentation on exoplanets go?"
   ],
   [
    "M",
    "If I'd known Doctor Okafor was going to ask about my data, I would have brought my notes."
   ]
  ]
 },
 {
  "id": "L01-A24",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Assumptions & inference",
  "question": "What had the woman assumed?",
  "options": [
   "Jenny would give the tour in the morning.",
   "The new students had already taken the tour.",
   "Jenny had not been hired as a guide.",
   "The planetarium would be closed this afternoon."
  ],
  "answer": 2,
  "explanation": "\"After all\" shows she had thought Jenny did not get the guide job.",
  "ex": {
   "hint": "\"after all\" → contrary to what she expected",
   "evidence": "so she got the guide job after all",
   "keys": [
    "after all"
   ],
   "check": "\"After all\" at the end means \"in spite of what I thought\".",
   "why": "\"After all\" shows she had thought Jenny did not get the guide job.",
   "ws": [
    [
     "Oh, so",
     "she reacts to new information"
    ],
    [
     "after all",
     "the result is different from what she expected"
    ]
   ],
   "others": {
    "0": "The time is this afternoon and she does not question it.",
    "1": "Nothing suggests the students already took it.",
    "3": "She is surprised about Jenny's job, not about the planetarium being open."
   },
   "rule": "Sentence-final \"after all\" means the outcome is the opposite of what the speaker expected; that expectation is the assumption.",
   "trap": {
    "bad": "The planetarium would be closed this afternoon.",
    "badNote": "\"This afternoon\" is mentioned.",
    "good": "Jenny had not been hired as a guide.",
    "goodNote": "\"After all\" = she expected the opposite."
   }
  },
  "audio": "audio/l01/A24.mp3",
  "lines": [
   [
    "M",
    "Jenny's giving the planetarium tour for the new students this afternoon."
   ],
   [
    "W",
    "Oh, so she got the guide job after all."
   ]
  ]
 },
 {
  "id": "L01-A25",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Idioms & expressions",
  "question": "What does the man mean?",
  "options": [
   "Sam will probably give up before the competition.",
   "Sam will likely finish at the last minute.",
   "The competition begins at eleven o'clock.",
   "Sam will need help to finish his rocket model."
  ],
  "answer": 1,
  "explanation": "\"Pull it off\" means succeed, and \"at the eleventh hour\" means at the last possible moment.",
  "ex": {
   "hint": "pull it off + at the eleventh hour → succeed at the last minute",
   "evidence": "he'll pull it off at the eleventh hour",
   "keys": [
    "pull it off",
    "the eleventh hour"
   ],
   "check": "Two idioms in one turn: decode both.",
   "why": "\"Pull it off\" means succeed, and \"at the eleventh hour\" means at the last possible moment.",
   "ws": [
    [
     "pull it off",
     "manage to succeed"
    ],
    [
     "at the eleventh hour",
     "at the last possible moment"
    ],
    [
     "like always",
     "he usually does this"
    ]
   ],
   "others": {
    "0": "\"Pull it off\" means he will succeed, not quit.",
    "2": "\"The eleventh hour\" is an idiom, not a clock time.",
    "3": "He expects Sam to finish, with no mention of help."
   },
   "rule": "Time idioms like \"at the eleventh hour\" are not real times; they mean very late, just before a deadline.",
   "trap": {
    "bad": "The competition begins at eleven o'clock.",
    "badNote": "\"Eleventh hour\" sounds like a time.",
    "good": "Sam will likely finish at the last minute.",
    "goodNote": "eleventh hour = last minute; pull it off = succeed."
   }
  },
  "audio": "audio/l01/A25.mp3",
  "lines": [
   [
    "W",
    "Do you think Sam will actually finish building his rocket model before the competition?"
   ],
   [
    "M",
    "Knowing him, he'll pull it off at the eleventh hour, like always."
   ]
  ]
 },
 {
  "id": "L01-A26",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Almost-negative words",
  "question": "What does the woman mean?",
  "options": [
   "She missed the beginning of the show.",
   "She arrived much earlier than she needed to.",
   "She got there just in time.",
   "She could not find a seat in the dark."
  ],
  "answer": 2,
  "explanation": "She made it, but barely: the lights were dimming at the moment she sat down.",
  "ex": {
   "hint": "Only just → yes, but barely",
   "evidence": "Only just. The lights were going down as I found my seat.",
   "keys": [
    "Only just",
    "as I found my seat"
   ],
   "check": "\"Only just\" means \"yes, but with almost no time left\".",
   "why": "She made it, but barely: the lights were dimming at the moment she sat down.",
   "ws": [
    [
     "Only just",
     "barely, with no time to spare"
    ],
    [
     "going down as I found my seat",
     "the show was starting as she sat"
    ]
   ],
   "others": {
    "0": "She did arrive before the show started, though barely.",
    "1": "\"Only just\" means very late, not early.",
    "3": "She says she found her seat."
   },
   "rule": "Almost-negative answers like \"only just\" and \"barely\" mean the action happened, but very nearly did not.",
   "trap": {
    "bad": "She missed the beginning of the show.",
    "badNote": "The lights going down suggests she was late.",
    "good": "She got there just in time.",
    "goodNote": "Only just = yes, barely in time."
   }
  },
  "audio": "audio/l01/A26.mp3",
  "lines": [
   [
    "M",
    "Did you make it to the planetarium before the show started?"
   ],
   [
    "W",
    "Only just. The lights were going down as I found my seat."
   ]
  ]
 },
 {
  "id": "L01-A27",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Surprise & unexpected news",
  "question": "What does the man imply?",
  "options": [
   "He has not started studying for the midterm.",
   "He thinks four chapters are too much material.",
   "He expected the test to include the stellar evolution chapter.",
   "He has already read the chapter on stellar evolution."
  ],
  "answer": 2,
  "explanation": "He is surprised because he felt certain the stellar evolution chapter would be on the midterm.",
  "ex": {
   "hint": "Only four? + I'd have bet anything → he expected more",
   "evidence": "I'd have bet anything the chapter on stellar evolution would be on it",
   "keys": [
    "I'd have bet anything"
   ],
   "check": "\"I'd have bet anything\" shows what he strongly expected before the news.",
   "why": "He is surprised because he felt certain the stellar evolution chapter would be on the midterm.",
   "ws": [
    [
     "Only four?",
     "surprise at the small number"
    ],
    [
     "I'd have bet anything",
     "he was sure of the opposite"
    ]
   ],
   "others": {
    "0": "He says nothing about his studying.",
    "1": "\"Only four?\" shows he expected more, not that four is too many.",
    "3": "He talks about the test content, not about his reading."
   },
   "rule": "Surprise is often shown by repeating the news as a question and then stating the earlier expectation.",
   "trap": {
    "bad": "He thinks four chapters are too much material.",
    "badNote": "He reacts strongly to \"four\".",
    "good": "He expected the test to include the stellar evolution chapter.",
    "goodNote": "\"Only four?\" = he expected more chapters."
   }
  },
  "audio": "audio/l01/A27.mp3",
  "lines": [
   [
    "W",
    "Professor Hayes says the midterm will cover only the first four chapters."
   ],
   [
    "M",
    "Only four? I'd have bet anything the chapter on stellar evolution would be on it."
   ]
  ]
 },
 {
  "id": "L01-A28",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Emphasis & comparison",
  "question": "What does the woman say about the new telescope?",
  "options": [
   "It gives a much sharper view than the old one.",
   "It is harder to point than the old one.",
   "It is no easier to aim than the old one.",
   "It is easier to use but not clearer than the old one."
  ],
  "answer": 3,
  "explanation": "She denies that the image is sharper but stresses that the new telescope is much easier to aim.",
  "ex": {
   "hint": "not any sharper + a whole lot easier to aim",
   "evidence": "I wouldn't say it was any sharper, but it was a whole lot easier to aim",
   "keys": [
    "any sharper",
    "a whole lot easier to aim"
   ],
   "check": "Sort two comparisons: one denied (sharper), one stressed (easier).",
   "why": "She denies that the image is sharper but stresses that the new telescope is much easier to aim.",
   "ws": [
    [
     "I wouldn't say",
     "polite denial of the next idea"
    ],
    [
     "a whole lot easier",
     "much easier"
    ]
   ],
   "others": {
    "0": "She denies that it is any sharper.",
    "1": "She says it is easier, not harder, to aim.",
    "2": "She says it is a whole lot easier to aim."
   },
   "rule": "When a speaker compares two features, check which one is denied and which one is emphasized.",
   "trap": {
    "bad": "It gives a much sharper view than the old one.",
    "badNote": "The man asked about a better view.",
    "good": "It is easier to use but not clearer than the old one.",
    "goodNote": "Not sharper, but much easier to aim."
   }
  },
  "audio": "audio/l01/A28.mp3",
  "lines": [
   [
    "M",
    "Was the view through the new telescope much better than through the old one?"
   ],
   [
    "W",
    "I wouldn't say it was any sharper, but it was a whole lot easier to aim."
   ]
  ]
 },
 {
  "id": "L01-A29",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Passive & causative",
  "question": "What does the man mean?",
  "options": [
   "Another student wrote the program, and he tested it.",
   "He wrote the program with help from an engineer.",
   "He taught an engineering student to write programs.",
   "He has not had a chance to test the program."
  ],
  "answer": 0,
  "explanation": "He arranged for an engineering student to write the program, and his only job was testing it.",
  "ex": {
   "hint": "got someone to write it + all I did was test → someone else wrote it",
   "evidence": "I got an engineering student to write it, and all I did was test it",
   "keys": [
    "got an engineering student to write it",
    "all I did was test it"
   ],
   "check": "Listen for \"get + person + to + verb\": the person does the action.",
   "why": "He arranged for an engineering student to write the program, and his only job was testing it.",
   "ws": [
    [
     "Not exactly",
     "the answer is mostly no"
    ],
    [
     "got an engineering student to write it",
     "the student did the writing"
    ],
    [
     "all I did was",
     "his role was limited"
    ]
   ],
   "others": {
    "1": "He did not write it at all; \"all I did was test it\".",
    "2": "He asked the student to write it; no teaching is mentioned.",
    "3": "He says he tested it."
   },
   "rule": "Causatives \"have someone do\" and \"get someone to do\" mean another person performs the action.",
   "trap": {
    "bad": "He wrote the program with help from an engineer.",
    "badNote": "\"Not exactly\" suggests partial credit.",
    "good": "Another student wrote the program, and he tested it.",
    "goodNote": "\"Got a student to write it\" = the student wrote it."
   }
  },
  "audio": "audio/l01/A29.mp3",
  "lines": [
   [
    "W",
    "Did you write the program that controls the observatory dome?"
   ],
   [
    "M",
    "Not exactly. I got an engineering student to write it, and all I did was test it."
   ]
  ]
 },
 {
  "id": "L01-A30",
  "section": "listening",
  "part": "Part A: Short Conversations",
  "topic": "Listening: Assumptions & inference",
  "question": "What does the woman imply about Kevin?",
  "options": [
   "He may arrive later than planned.",
   "He does not really enjoy star parties.",
   "He has already set up the telescopes.",
   "He has decided to stay in Denver."
  ],
  "answer": 0,
  "explanation": "Kevin always comes to star parties, but his late-landing flight means he will probably be late for the setup.",
  "ex": {
   "hint": "not one to miss + doesn't land until eight → he'll come, but late",
   "evidence": "his flight from Denver doesn't land until eight",
   "keys": [
    "doesn't land until eight"
   ],
   "check": "Combine both halves: his habit and his travel time.",
   "why": "Kevin always comes to star parties, but his late-landing flight means he will probably be late for the setup.",
   "ws": [
    [
     "not one to miss",
     "he would never skip it"
    ],
    [
     "doesn't land until eight",
     "he can't be there early"
    ]
   ],
   "others": {
    "1": "\"Not one to miss a star party\" means he loves them.",
    "2": "He is still traveling, so he cannot have set them up.",
    "3": "He is flying back from Denver, so he is not staying there."
   },
   "rule": "For inference, combine facts the speaker gives (habit + schedule) to reach a conclusion she does not state directly.",
   "trap": {
    "bad": "He does not really enjoy star parties.",
    "badNote": "\"Not\" and \"miss\" sound negative.",
    "good": "He may arrive later than planned.",
    "goodNote": "Committed to coming + late flight = late arrival."
   }
  },
  "audio": "audio/l01/A30.mp3",
  "lines": [
   [
    "M",
    "Is Kevin still coming to help set up the telescopes tonight?"
   ],
   [
    "W",
    "He's not one to miss a star party, but his flight from Denver doesn't land until eight."
   ]
  ]
 },
 {
  "id": "L01-B01",
  "section": "listening",
  "part": "Part B: Longer Conversations",
  "topic": "Listening: Main topic",
  "question": "What is the main topic of the conversation?",
  "options": [
   "How to set up a telescope for a night lab",
   "A problem with the man's observations of a star",
   "The professor's research on comparison stars",
   "Why the deadline for a lab report was changed"
  ],
  "answer": 1,
  "explanation": "The student comes to the professor because clouds may have spoiled his measurements of a variable star, and the whole conversation is about what that means and what to do.",
  "ex": {
   "hint": "Opening problem + 'Not very well' → the talk is about his troubled observation",
   "evidence": "I'm not sure if the star really faded or if it's just the clouds",
   "keys": [
    "not sure",
    "just the clouds"
   ],
   "check": "Listen to the first few turns: what problem does the student bring to the professor?",
   "why": "The student comes to the professor because clouds may have spoiled his measurements of a variable star, and the whole conversation is about what that means and what to do.",
   "ws": [
    [
     "Not very well",
     "a problem is about to be described"
    ],
    [
     "measuring the brightness of that variable star",
     "the task the problem concerns"
    ]
   ],
   "others": {
    "0": "He mentions setting up the telescope, but only in passing; setup is not discussed.",
    "2": "Comparison stars come up as a tool for checking his data, not as the professor's research.",
    "3": "The deadline is mentioned once and has not changed; it is still two weeks away."
   },
   "rule": "For a main topic question, ask what problem or subject the first speaker raises and what the rest of the conversation keeps returning to.",
   "trap": {
    "bad": "How to set up a telescope",
    "badNote": "'set up the telescope' is heard early, so it sounds like the topic.",
    "good": "A problem with his star observations",
    "goodNote": "Everything after the opening deals with the cloudy data."
   }
  },
  "group": "L01-B1",
  "qAudio": "audio/l01/B01q.mp3"
 },
 {
  "id": "L01-B02",
  "section": "listening",
  "part": "Part B: Longer Conversations",
  "topic": "Listening: Stated detail",
  "question": "What happened during the man's night lab?",
  "options": [
   "Clouds moved in after the first hour.",
   "The telescope stopped working at midnight.",
   "He could not find the variable star.",
   "Rain forced him to close the observatory."
  ],
  "answer": 0,
  "explanation": "He says he took images for the first hour and then clouds started rolling in, which is exactly what this option states.",
  "ex": {
   "hint": "'first hour, but then clouds' → clouds arrived after an hour",
   "evidence": "took images for the first hour, but then clouds started rolling in from the west",
   "keys": [
    "first hour",
    "clouds started rolling in"
   ],
   "check": "Listen for what went wrong after he set up the telescope.",
   "why": "He says he took images for the first hour and then clouds started rolling in, which is exactly what this option states.",
   "ws": [
    [
     "but then",
     "the change or problem comes next"
    ],
    [
     "rolling in",
     "clouds were arriving and covering the sky"
    ]
   ],
   "others": {
    "1": "Nothing is said about the telescope breaking down; he kept taking images.",
    "2": "He did find the star; he took about twenty images of it.",
    "3": "The problem was clouds, not rain, and he never closed the observatory."
   },
   "rule": "For a stated detail, match the option to the words actually heard; reject options that add events the speakers never mentioned.",
   "trap": {
    "bad": "Rain forced him to close the observatory",
    "badNote": "Bad weather was mentioned, so rain feels like a natural guess.",
    "good": "Clouds moved in after the first hour",
    "goodNote": "Only clouds were mentioned, and he kept working."
   }
  },
  "group": "L01-B1",
  "qAudio": "audio/l01/B02q.mp3"
 },
 {
  "id": "L01-B03",
  "section": "listening",
  "part": "Part B: Longer Conversations",
  "topic": "Listening: Reason & purpose",
  "question": "Why does the professor ask about the comparison stars?",
  "options": [
   "She thinks he forgot to photograph them.",
   "She wants him to study them in his next lab.",
   "She believes they are variable stars themselves.",
   "They can show whether the clouds caused the dimming."
  ],
  "answer": 3,
  "explanation": "Comparison stars stay constant, so if they also look dimmer, the clouds must be blocking light; that is how the professor tells a real change from a cloud effect.",
  "ex": {
   "hint": "Comparison stars dim too → clouds, not the star → they act as a control",
   "evidence": "If the comparison stars drop by the same amount, the variable star itself didn't change.",
   "keys": [
    "drop by the same amount",
    "didn't change"
   ],
   "check": "Listen for what the professor concludes once she hears his answer about the comparison stars.",
   "why": "Comparison stars stay constant, so if they also look dimmer, the clouds must be blocking light; that is how the professor tells a real change from a cloud effect.",
   "ws": [
    [
     "is there any way to tell the difference",
     "the next answer explains the purpose"
    ],
    [
     "The ones whose brightness stays the same",
     "comparison stars are a steady reference"
    ]
   ],
   "others": {
    "0": "She asks whether he measured them, but not because she suspects he forgot; she uses his answer to draw a conclusion.",
    "1": "She never suggests studying them in a future lab.",
    "2": "She says the opposite: their brightness stays the same."
   },
   "rule": "For a 'why does the speaker ask or mention' question, look at what the speaker does with the answer; the purpose is usually stated right after.",
   "trap": {
    "bad": "She thinks he forgot to photograph them",
    "badNote": "A question like 'did you measure...?' can sound like a check on a mistake.",
    "good": "They show whether the clouds caused it",
    "goodNote": "Her next line uses them to judge the clouds."
   }
  },
  "group": "L01-B1",
  "qAudio": "audio/l01/B03q.mp3"
 },
 {
  "id": "L01-B04",
  "section": "listening",
  "part": "Part B: Longer Conversations",
  "topic": "Listening: Next step & suggestion",
  "question": "What will the man probably do next?",
  "options": [
   "Write his report with images from the first hour",
   "Ask the professor for more time on the report",
   "Sign up for another night at the observatory",
   "Throw away the images from the second half of the night"
  ],
  "answer": 2,
  "explanation": "The professor tells him to sign up for another night, and he answers that he will put his name down for Thursday, which means signing up on the schedule.",
  "ex": {
   "hint": "'Sign up for another night' + 'I'll put my name down' → he will register for a new night",
   "evidence": "I'll put my name down for Thursday night, if it's still open.",
   "keys": [
    "put my name down",
    "Thursday night"
   ],
   "check": "Listen to the last two turns: the professor's advice and the student's reply.",
   "why": "The professor tells him to sign up for another night, and he answers that he will put his name down for Thursday, which means signing up on the schedule.",
   "ws": [
    [
     "Sign up for another night",
     "the professor's advice"
    ],
    [
     "put my name down",
     "idiom: register or sign up"
    ]
   ],
   "others": {
    "0": "He suggests this, but the professor says one hour isn't enough.",
    "1": "He never asks for an extension; the report isn't due for two weeks.",
    "3": "The professor says, 'I wouldn't throw it away.'"
   },
   "rule": "For a next-step question, the answer is usually in the last exchange: a suggestion from one speaker and agreement from the other.",
   "trap": {
    "bad": "Write the report with first-hour images",
    "badNote": "The man proposes it himself, so it sounds like his plan.",
    "good": "Sign up for another night",
    "goodNote": "The professor rejects his idea and he accepts her advice."
   }
  },
  "group": "L01-B1",
  "qAudio": "audio/l01/B04q.mp3"
 },
 {
  "id": "L01-B05",
  "section": "listening",
  "part": "Part B: Longer Conversations",
  "topic": "Listening: Main topic",
  "question": "What are the speakers mainly discussing?",
  "options": [
   "The requirements of an introductory astronomy course",
   "How comets leave trails of dust in space",
   "A part-time job at a state park",
   "Volunteering at a planetarium and seeing a meteor shower"
  ],
  "answer": 3,
  "explanation": "The first half is about volunteering at the campus planetarium and the second half is about watching the Perseid meteor shower, so only this option covers both parts.",
  "ex": {
   "hint": "Two subjects: planetarium flyer, then 'something else' = Perseids → answer covers both",
   "evidence": "There's something else I wanted to ask you.",
   "keys": [
    "something else"
   ],
   "check": "Notice when the conversation changes subject and make sure the answer covers the whole talk.",
   "why": "The first half is about volunteering at the campus planetarium and the second half is about watching the Perseid meteor shower, so only this option covers both parts.",
   "ws": [
    [
     "volunteering at the campus planetarium",
     "first subject"
    ],
    [
     "something else",
     "a second subject is introduced"
    ]
   ],
   "others": {
    "0": "The introductory course is mentioned only once, when the man worries about his background.",
    "1": "The comet's dust trail is a small detail, too narrow to be the main topic.",
    "2": "The state park is a place to watch meteors, not a job."
   },
   "rule": "When a conversation has two parts, the main topic option must cover both; options about one small detail are too narrow.",
   "trap": {
    "bad": "How comets leave trails of dust",
    "badNote": "It is a memorable science fact from the middle of the talk.",
    "good": "Planetarium volunteering and the meteor shower",
    "goodNote": "Count the subjects: there are two, and this option names both."
   }
  },
  "group": "L01-B2",
  "qAudio": "audio/l01/B05q.mp3"
 },
 {
  "id": "L01-B06",
  "section": "listening",
  "part": "Part B: Longer Conversations",
  "topic": "Listening: Stated detail",
  "question": "According to the woman, what do planetarium volunteers receive?",
  "options": [
   "Payment for each Friday show they work",
   "Course credit in the physics department",
   "Free admission to the special shows",
   "A pass to visit the state park"
  ],
  "answer": 2,
  "explanation": "The woman says volunteers get to attend the special shows for free, which is free admission.",
  "ex": {
   "hint": "'attend the special shows for free' → free admission",
   "evidence": "volunteers get to attend the special shows for free",
   "keys": [
    "special shows for free"
   ],
   "check": "Listen for what volunteers 'get' in return for helping.",
   "why": "The woman says volunteers get to attend the special shows for free, which is free admission.",
   "ws": [
    [
     "get to",
     "introduces a benefit or privilege"
    ],
    [
     "for free",
     "no cost"
    ]
   ],
   "others": {
    "0": "No pay is mentioned; it is volunteer work.",
    "1": "The physics building is only where the flyer is posted; no credit is offered.",
    "3": "The state park comes up later, in the meteor plan, and is not a volunteer benefit."
   },
   "rule": "For a stated detail, match the meaning of the speaker's words; options that borrow place names from elsewhere in the talk are traps.",
   "trap": {
    "bad": "Course credit in the physics department",
    "badNote": "'physics building' was heard, so 'physics department' sounds familiar.",
    "good": "Free admission to special shows",
    "goodNote": "The benefit named is attending special shows for free."
   }
  },
  "group": "L01-B2",
  "qAudio": "audio/l01/B06q.mp3"
 },
 {
  "id": "L01-B07",
  "section": "listening",
  "part": "Part B: Longer Conversations",
  "topic": "Listening: Speaker's attitude",
  "question": "How does the man feel about watching the meteor shower after midnight?",
  "options": [
   "He is willing to do it despite the late hour.",
   "He thinks it is too late and refuses to go.",
   "He is worried about driving in the dark.",
   "He would rather watch it from the campus."
  ],
  "answer": 0,
  "explanation": "He admits he doesn't usually stay up late, but he plans a nap and says he would hate to miss it, so he is willing to go.",
  "ex": {
   "hint": "'not exactly a night owl, but... I'd hate to miss it' → reluctant about the hour but willing",
   "evidence": "I'm not exactly a night owl, but I suppose I could take a nap first. I'd hate to miss it.",
   "keys": [
    "not exactly a night owl",
    "I'd hate to miss it"
   ],
   "check": "Listen to what comes after 'but' in the man's reply.",
   "why": "He admits he doesn't usually stay up late, but he plans a nap and says he would hate to miss it, so he is willing to go.",
   "ws": [
    [
     "night owl",
     "idiom: a person who likes staying up late"
    ],
    [
     "I'd hate to miss it",
     "he really wants to go"
    ]
   ],
   "others": {
    "1": "He doesn't refuse; he plans how to stay awake.",
    "2": "He never mentions the drive or any worry about it.",
    "3": "The woman explains that city lights make campus a poor place to watch, and he doesn't disagree."
   },
   "rule": "For attitude questions, the words after 'but' usually carry the speaker's real feeling.",
   "trap": {
    "bad": "He thinks it is too late and refuses",
    "badNote": "'After midnight? I'm not exactly a night owl' sounds like a complaint.",
    "good": "He is willing despite the late hour",
    "goodNote": "'but I suppose I could take a nap first' turns it into a yes."
   }
  },
  "group": "L01-B2",
  "qAudio": "audio/l01/B07q.mp3"
 },
 {
  "id": "L01-B08",
  "section": "listening",
  "part": "Part B: Longer Conversations",
  "topic": "Listening: Next step & suggestion",
  "question": "What will the speakers probably do next?",
  "options": [
   "Drive to the state park to find a viewing spot",
   "Go to the volunteer office to sign up",
   "Read the details on the planetarium flyer",
   "Buy blankets and warm clothes for the trip"
  ],
  "answer": 1,
  "explanation": "The man says that first they should go sign up for the planetarium because the volunteer office closes at five today.",
  "ex": {
   "hint": "'First, though, let's go sign up' + office closes at five → go sign up now",
   "evidence": "First, though, let's go sign up for the planetarium. The volunteer office closes at five today.",
   "keys": [
    "let's go sign up",
    "closes at five today"
   ],
   "check": "Listen to the very last turn for words like 'first' and 'let's'.",
   "why": "The man says that first they should go sign up for the planetarium because the volunteer office closes at five today.",
   "ws": [
    [
     "First, though",
     "what they will do before anything else"
    ],
    [
     "closes at five today",
     "reason to act right away"
    ]
   ],
   "others": {
    "0": "The trip to the park is for the meteor shower in August, not now.",
    "2": "He never says he will read the flyer; they are going straight to sign up.",
    "3": "The woman tells him to bring a blanket, but nothing is said about buying things now."
   },
   "rule": "For a next-step question, focus on the final turn; 'first' and a time limit usually point to the immediate action.",
   "trap": {
    "bad": "Buy blankets and warm clothes",
    "badNote": "The blanket advice comes right before the last line, so it is fresh in memory.",
    "good": "Go sign up at the volunteer office",
    "goodNote": "'First' marks the immediate step."
   }
  },
  "group": "L01-B2",
  "qAudio": "audio/l01/B08q.mp3"
 },
 {
  "id": "L01-C01",
  "section": "listening",
  "part": "Part C: Talks",
  "topic": "Listening: Main topic",
  "question": "What is the lecture mainly about?",
  "options": [
   "Why Pluto is no longer classified as a planet",
   "How Pluto was discovered in nineteen thirty",
   "The size and mass of the object called Eris",
   "How the Kuiper Belt formed beyond Neptune"
  ],
  "answer": 0,
  "explanation": "The professor opens by asking what happened to Pluto and spends the lecture explaining why it was reclassified as a dwarf planet.",
  "ex": {
   "hint": "Opening question 'what happened to Pluto?' → reclassification is the topic",
   "evidence": "Then, in two thousand six, it was reclassified as a dwarf planet.",
   "keys": [
    "reclassified as a dwarf planet"
   ],
   "check": "Listen to the question the professor asks at the very start; the lecture answers it.",
   "why": "The professor opens by asking what happened to Pluto and spends the lecture explaining why it was reclassified as a dwarf planet.",
   "ws": [
    [
     "what happened to Pluto",
     "the question the lecture will answer"
    ],
    [
     "reclassified",
     "the key change being explained"
    ]
   ],
   "others": {
    "1": "The discovery date is mentioned only as background.",
    "2": "Eris is one step in the story, too narrow for the main topic.",
    "3": "The Kuiper Belt is named, but its formation is never explained."
   },
   "rule": "In Part C, the main topic is usually announced in the first one or two sentences; details later in the talk support it.",
   "trap": {
    "bad": "The size and mass of Eris",
    "badNote": "Eris is described in detail and called the 'turning point'.",
    "good": "Why Pluto is no longer a planet",
    "goodNote": "Eris matters only because it led to Pluto's new status."
   }
  },
  "group": "L01-C1",
  "qAudio": "audio/l01/C01q.mp3"
 },
 {
  "id": "L01-C02",
  "section": "listening",
  "part": "Part C: Talks",
  "topic": "Listening: Sequence & organization",
  "question": "According to the professor, what was the turning point that led to the vote on a definition of a planet?",
  "options": [
   "Pluto was discovered beyond Neptune.",
   "Icy bodies were first detected beyond Neptune.",
   "Pluto was moved into the Kuiper Belt.",
   "An object about the size of Pluto was found."
  ],
  "answer": 3,
  "explanation": "Eris, an object about the same size as Pluto, was discovered in two thousand five, the year before the vote in two thousand six.",
  "ex": {
   "hint": "Order: 1930 Pluto → 1990s icy bodies → 2005 Eris → 2006 vote",
   "evidence": "The real turning point came in two thousand five, with the discovery of an object later named Eris.",
   "keys": [
    "two thousand five",
    "the discovery of an object later named Eris"
   ],
   "check": "Listen for the words 'turning point' and the discovery the professor names right after them.",
   "why": "Eris, an object about the same size as Pluto, was discovered in two thousand five, the year before the vote in two thousand six.",
   "ws": [
    [
     "The real turning point",
     "the event that triggered the decision"
    ],
    [
     "two thousand five",
     "the year just before the vote"
    ]
   ],
   "others": {
    "0": "Pluto's discovery was in nineteen thirty, decades earlier.",
    "1": "Icy bodies were first found in the nineteen nineties, earlier than Eris.",
    "2": "Pluto was never 'moved'; it has always orbited in that region."
   },
   "rule": "For sequence questions, note dates and order words such as 'beginning in', 'then' and 'turning point' as you listen; several options may be true events but only one fits the time asked.",
   "trap": {
    "bad": "Icy bodies were first detected beyond Neptune",
    "badNote": "It is true and happened before the vote, just not immediately before.",
    "good": "An object about Pluto's size was found",
    "goodNote": "Eris in two thousand five comes right before the vote in two thousand six."
   }
  },
  "group": "L01-C1",
  "qAudio": "audio/l01/C02q.mp3"
 },
 {
  "id": "L01-C03",
  "section": "listening",
  "part": "Part C: Talks",
  "topic": "Listening: Stated detail",
  "question": "Which requirement for a planet does Pluto fail to meet?",
  "options": [
   "It must orbit the Sun.",
   "It must be larger than Eris.",
   "It must have a nearly round shape.",
   "It must have cleared the area around its orbit."
  ],
  "answer": 3,
  "explanation": "Pluto orbits the Sun and is round, but it has not cleared the neighborhood around its orbit, which is the third criterion.",
  "ex": {
   "hint": "Passes tests one and two → fails test three = clearing the neighborhood",
   "evidence": "Pluto passes the first two tests easily. It orbits the Sun, and it's round. The problem is the third test.",
   "keys": [
    "passes the first two tests",
    "The problem is the third test"
   ],
   "check": "Remember the three criteria in order, then listen for which one is 'the problem'.",
   "why": "Pluto orbits the Sun and is round, but it has not cleared the neighborhood around its orbit, which is the third criterion.",
   "ws": [
    [
     "The problem is",
     "the failed requirement comes next"
    ],
    [
     "Pluto has not",
     "Pluto did not clear its neighborhood"
    ]
   ],
   "others": {
    "0": "Pluto passes this one: 'It orbits the Sun'.",
    "1": "Size compared with Eris is not one of the three criteria.",
    "2": "Pluto passes this one too: 'it's round'."
   },
   "rule": "When a speaker lists criteria and then evaluates them, match each criterion to 'passes' or 'fails' as you listen.",
   "trap": {
    "bad": "It must be larger than Eris",
    "badNote": "Eris was said to be more massive, which sounds like a reason Pluto lost.",
    "good": "It must have cleared the area around its orbit",
    "goodNote": "The professor names the third test as the problem."
   }
  },
  "group": "L01-C1",
  "qAudio": "audio/l01/C03q.mp3"
 },
 {
  "id": "L01-C04",
  "section": "listening",
  "part": "Part C: Talks",
  "topic": "Listening: Inference",
  "question": "What can be inferred about Eris?",
  "options": [
   "It is officially considered the tenth planet.",
   "It has not cleared the neighborhood around its orbit.",
   "It orbits closer to the Sun than Pluto does.",
   "It was discovered before Pluto."
  ],
  "answer": 1,
  "explanation": "A dwarf planet is a body that fails the third criterion, and Eris was placed in that category, so Eris has not cleared the neighborhood around its orbit.",
  "ex": {
   "hint": "Dwarf planet = meets criteria one and two but not three; Eris is a dwarf planet → it fails the third",
   "evidence": "for bodies that meet the first two criteria but not the third. Pluto and Eris both went into that category.",
   "keys": [
    "but not the third",
    "Pluto and Eris both"
   ],
   "check": "Combine the definition of 'dwarf planet' with the list of objects placed in that category.",
   "why": "A dwarf planet is a body that fails the third criterion, and Eris was placed in that category, so Eris has not cleared the neighborhood around its orbit.",
   "ws": [
    [
     "but not the third",
     "what every dwarf planet lacks"
    ],
    [
     "both went into that category",
     "Eris shares Pluto's classification"
    ]
   ],
   "others": {
    "0": "The tenth-planet idea was rejected; Eris became a dwarf planet.",
    "2": "The professor gives no comparison of their distances from the Sun.",
    "3": "Eris was found in two thousand five, long after Pluto's discovery in nineteen thirty."
   },
   "rule": "Inference answers are not said directly but follow from combining two things the speaker does say.",
   "trap": {
    "bad": "It is officially considered the tenth planet",
    "badNote": "'Either Eris was the tenth planet' was clearly heard.",
    "good": "It has not cleared its orbit",
    "goodNote": "The vote chose the other path: a new definition, and Eris became a dwarf planet."
   }
  },
  "group": "L01-C1",
  "qAudio": "audio/l01/C04q.mp3"
 },
 {
  "id": "L01-C05",
  "section": "listening",
  "part": "Part C: Talks",
  "topic": "Listening: Main topic",
  "question": "What is the talk mainly about?",
  "options": [
   "The types of meteorites and how to identify them",
   "The history of the museum's meteorite collection",
   "How meteorites are cut and polished in a laboratory",
   "Why most meteorites burn up before reaching Earth"
  ],
  "answer": 0,
  "explanation": "The guide says he will explain how meteorites are sorted into groups and how to tell a real one from an ordinary rock, and the talk does exactly that.",
  "ex": {
   "hint": "Guide's opening 'I'd like to explain' = sorting into groups + telling real from ordinary",
   "evidence": "explain how scientists sort meteorites into groups and how you can tell a real one from an ordinary rock",
   "keys": [
    "sort meteorites into groups",
    "tell a real one from an ordinary rock"
   ],
   "check": "Listen for the guide's plan in the first sentence: 'today I'd like to explain...'.",
   "why": "The guide says he will explain how meteorites are sorted into groups and how to tell a real one from an ordinary rock, and the talk does exactly that.",
   "ws": [
    [
     "today I'd like to explain",
     "announces the topic of the talk"
    ]
   ],
   "others": {
    "1": "The guide never describes how or when the museum built its collection.",
    "2": "Cutting and polishing appear in one example, not as the subject.",
    "3": "The talk is about meteorites that did reach Earth; burning up is not discussed."
   },
   "rule": "In tours and talks, the speaker usually states the plan right after the greeting; the main topic option restates that plan.",
   "trap": {
    "bad": "How meteorites are cut and polished",
    "badNote": "'cut one open and polish the surface' is a vivid detail.",
    "good": "Types of meteorites and how to identify them",
    "goodNote": "It matches the plan announced at the start."
   }
  },
  "group": "L01-C2",
  "qAudio": "audio/l01/C05q.mp3"
 },
 {
  "id": "L01-C06",
  "section": "listening",
  "part": "Part C: Talks",
  "topic": "Listening: Stated detail",
  "question": "According to the guide, which type of meteorite is the most common?",
  "options": [
   "Stony meteorites",
   "Iron meteorites",
   "Stony-iron meteorites",
   "Nickel meteorites"
  ],
  "answer": 0,
  "explanation": "The guide says the most common by far are stony meteorites.",
  "ex": {
   "hint": "'most common by far' → stony",
   "evidence": "The most common by far are stony meteorites",
   "keys": [
    "most common by far",
    "stony meteorites"
   ],
   "check": "Listen for superlatives such as 'most common' and 'rarest' as the guide lists the types.",
   "why": "The guide says the most common by far are stony meteorites.",
   "ws": [
    [
     "most common by far",
     "marks the most frequent type"
    ],
    [
     "the rarest",
     "marks the least frequent type"
    ]
   ],
   "others": {
    "1": "Iron meteorites are listed second, not as the most common.",
    "2": "Stony-iron meteorites are called the rarest.",
    "3": "Nickel is part of iron meteorites, not a separate type."
   },
   "rule": "When a speaker ranks items, write down each item with its rank word; the question often asks about the top or the bottom of the list.",
   "trap": {
    "bad": "Stony-iron meteorites",
    "badNote": "It is the type with the longest description and contains 'stony'.",
    "good": "Stony meteorites",
    "goodNote": "'Most common by far' goes with stony; stony-iron is 'the rarest'."
   }
  },
  "group": "L01-C2",
  "qAudio": "audio/l01/C06q.mp3"
 },
 {
  "id": "L01-C07",
  "section": "listening",
  "part": "Part C: Talks",
  "topic": "Listening: Reason & purpose",
  "question": "Why does the guide mention the crisscross pattern inside iron meteorites?",
  "options": [
   "To explain how the museum prepares its displays",
   "To show that iron meteorites are the rarest type",
   "To describe a feature that forms only through very slow cooling",
   "To compare iron meteorites with volcanic rocks"
  ],
  "answer": 2,
  "explanation": "The guide mentions the pattern because it forms only when molten metal cools extremely slowly, which shows the metal cooled deep inside an object in space.",
  "ex": {
   "hint": "Pattern 'forms only when molten metal cools extremely slowly' → evidence of slow cooling in space",
   "evidence": "That pattern forms only when molten metal cools extremely slowly, over millions of years",
   "keys": [
    "forms only when",
    "cools extremely slowly"
   ],
   "check": "Listen for what the guide says the pattern tells us.",
   "why": "The guide mentions the pattern because it forms only when molten metal cools extremely slowly, which shows the metal cooled deep inside an object in space.",
   "ws": [
    [
     "forms only when",
     "introduces the condition the pattern proves"
    ],
    [
     "so it's a sign that",
     "states what the pattern shows"
    ]
   ],
   "others": {
    "0": "Polishing is mentioned, but not to explain how the museum prepares displays.",
    "1": "Stony-iron meteorites, not iron ones, are called the rarest.",
    "3": "Volcanic rock comes up later, in the identification tips, not with this pattern."
   },
   "rule": "For 'why does the speaker mention X', listen for what the speaker says X shows, proves or is a sign of.",
   "trap": {
    "bad": "To compare them with volcanic rocks",
    "badNote": "Volcanic rock is mentioned in the talk, so it seems connected.",
    "good": "A feature formed by very slow cooling",
    "goodNote": "The guide links the pattern only to slow cooling."
   }
  },
  "group": "L01-C2",
  "qAudio": "audio/l01/C07q.mp3"
 },
 {
  "id": "L01-C08",
  "section": "listening",
  "part": "Part C: Talks",
  "topic": "Listening: Stated detail",
  "question": "What does the guide say about most of the rocks that visitors bring to the museum?",
  "options": [
   "Most of them are iron meteorites.",
   "Most of them turn out to be ordinary rocks.",
   "They are usually cleaned before they arrive.",
   "Many of them are put on display in the hall."
  ],
  "answer": 1,
  "explanation": "The guide says people hope they've found a meteorite and adds 'Most of them haven't', so most of the rocks are just ordinary Earth rocks.",
  "ex": {
   "hint": "'hoping they've found a meteorite. Most of them haven't.' → most are ordinary rocks",
   "evidence": "People bring rocks to the museum all the time, hoping they've found a meteorite. Most of them haven't.",
   "keys": [
    "hoping they've found a meteorite",
    "Most of them haven't"
   ],
   "check": "Listen to the short reply after the guide mentions what people hope.",
   "why": "The guide says people hope they've found a meteorite and adds 'Most of them haven't', so most of the rocks are just ordinary Earth rocks.",
   "ws": [
    [
     "Most of them haven't",
     "short form of 'have not found a meteorite'"
    ],
    [
     "hoping",
     "what visitors expect, not what is true"
    ]
   ],
   "others": {
    "0": "The guide implies most are not meteorites at all, let alone iron ones.",
    "2": "The guide asks people not to clean them; he never says they usually do.",
    "3": "Nothing suggests visitors' rocks are displayed; a specialist only examines them."
   },
   "rule": "Detail answers restate what the speaker says in different words; short replies such as 'Most of them haven't' leave out words, so supply the missing part from the sentence before.",
   "trap": {
    "bad": "They are usually cleaned before they arrive",
    "badNote": "'don't clean it' was heard near the end.",
    "good": "Most turn out to be ordinary rocks",
    "goodNote": "'Most of them haven't' means most found no meteorite."
   }
  },
  "group": "L01-C2",
  "qAudio": "audio/l01/C08q.mp3"
 },
 {
  "id": "L01-C09",
  "section": "listening",
  "part": "Part C: Talks",
  "topic": "Listening: Main topic",
  "question": "What is the lecture mainly about?",
  "options": [
   "Why stars appear to twinkle in the night sky",
   "An early problem with the Hubble Space Telescope and its solution",
   "The differences between the shuttles Discovery and Endeavour",
   "How astronauts are trained to carry out spacewalks"
  ],
  "answer": 1,
  "explanation": "The professor previews a story about Hubble that began as an embarrassment, the flawed mirror, and ended as a triumph, the repair, and the lecture follows that story.",
  "ex": {
   "hint": "'began as an embarrassment and ended as a triumph' → a problem and how it was solved",
   "evidence": "a story that began as an embarrassment and ended as a triumph",
   "keys": [
    "embarrassment",
    "triumph"
   ],
   "check": "Listen to how the professor previews the story in the first lines.",
   "why": "The professor previews a story about Hubble that began as an embarrassment, the flawed mirror, and ended as a triumph, the repair, and the lecture follows that story.",
   "ws": [
    [
     "Today I want to turn to",
     "introduces the new topic"
    ],
    [
     "began as an embarrassment and ended as a triumph",
     "preview: a problem, then a solution"
    ]
   ],
   "others": {
    "0": "Twinkling is one example of why space telescopes are useful, too narrow.",
    "2": "Both shuttles are named, but they are never compared.",
    "3": "Spacewalks are mentioned, but astronaut training is not discussed."
   },
   "rule": "A lecture's preview sentence often names the shape of the talk, such as problem and solution; the main topic option fits that shape.",
   "trap": {
    "bad": "Why stars appear to twinkle",
    "badNote": "It is an interesting fact explained early on.",
    "good": "Hubble's early problem and its solution",
    "goodNote": "Most of the lecture is the mirror flaw and the repair."
   }
  },
  "group": "L01-C3",
  "qAudio": "audio/l01/C09q.mp3"
 },
 {
  "id": "L01-C10",
  "section": "listening",
  "part": "Part C: Talks",
  "topic": "Listening: Reason & purpose",
  "question": "According to the professor, why was the telescope placed above the atmosphere?",
  "options": [
   "To avoid the way air blurs and absorbs light",
   "To be closer to the stars it would observe",
   "To protect its mirror from changes in temperature",
   "To make it easier for astronauts to repair"
  ],
  "answer": 0,
  "explanation": "The professor says the atmosphere blurs starlight and absorbs some kinds of light, and that a telescope above the air avoids both problems.",
  "ex": {
   "hint": "Atmosphere blurs (turbulence) + absorbs (ultraviolet, infrared) → orbit 'avoids both problems'",
   "evidence": "A telescope in orbit, above the air, avoids both problems.",
   "keys": [
    "above the air",
    "avoids both problems"
   ],
   "check": "Listen for the two problems the atmosphere causes and the sentence that ties them together.",
   "why": "The professor says the atmosphere blurs starlight and absorbs some kinds of light, and that a telescope above the air avoids both problems.",
   "ws": [
    [
     "The main reason is",
     "the reason is stated next"
    ],
    [
     "both problems",
     "refers back to blurring and absorbing light"
    ]
   ],
   "others": {
    "1": "Being a few hundred kilometers closer makes no real difference to distant stars, and the professor never says this.",
    "2": "Temperature is never mentioned.",
    "3": "Repairs came later and were a challenge, not the reason for going to space."
   },
   "rule": "For reason questions, listen for signals such as 'the main reason is' and summary phrases such as 'both problems' that gather the reasons into one.",
   "trap": {
    "bad": "To be closer to the stars",
    "badNote": "It sounds like common sense that space puts you closer.",
    "good": "To avoid air's blurring and absorbing of light",
    "goodNote": "The professor gives only atmospheric reasons."
   }
  },
  "group": "L01-C3",
  "qAudio": "audio/l01/C10q.mp3"
 },
 {
  "id": "L01-C11",
  "section": "listening",
  "part": "Part C: Talks",
  "topic": "Listening: Sequence & organization",
  "question": "What happened shortly after the telescope was launched?",
  "options": [
   "Astronauts installed a new main camera.",
   "Engineers replaced the main mirror in orbit.",
   "Engineers noticed that the images were blurry.",
   "The shuttle Endeavour made five spacewalks."
  ],
  "answer": 2,
  "explanation": "Within weeks of the launch in nineteen ninety, engineers noticed that the first images were fuzzy, that is, blurry.",
  "ex": {
   "hint": "Launch April 1990 → 'within weeks' fuzzy images → 1993 repair",
   "evidence": "But within weeks, engineers noticed that the first images were fuzzy.",
   "keys": [
    "within weeks",
    "the first images were fuzzy"
   ],
   "check": "Listen for time words right after the launch is described.",
   "why": "Within weeks of the launch in nineteen ninety, engineers noticed that the first images were fuzzy, that is, blurry.",
   "ws": [
    [
     "within weeks",
     "soon after the launch"
    ],
    [
     "fuzzy",
     "not sharp; blurry"
    ]
   ],
   "others": {
    "0": "The new camera was installed in nineteen ninety-three, years later.",
    "1": "The professor says replacing the mirror in orbit was impossible.",
    "3": "Spacewalks were made by astronauts in nineteen ninety-three, not shortly after launch."
   },
   "rule": "In sequence questions, separate early events from later ones using time words and dates; an event can be true but belong to a different time.",
   "trap": {
    "bad": "Astronauts installed a new main camera",
    "badNote": "It really happened, so it feels correct.",
    "good": "Engineers noticed blurry images",
    "goodNote": "'Within weeks' places it right after launch; the camera came in nineteen ninety-three."
   }
  },
  "group": "L01-C3",
  "qAudio": "audio/l01/C11q.mp3"
 },
 {
  "id": "L01-C12",
  "section": "listening",
  "part": "Part C: Talks",
  "topic": "Listening: Speaker's attitude",
  "question": "What is the professor's opinion of the nineteen ninety-three servicing mission?",
  "options": [
   "She thinks it was too costly to be repeated.",
   "She believes building a new telescope would have been wiser.",
   "She considers it as important as the telescope itself.",
   "She feels it was less successful than many people claim."
  ],
  "answer": 2,
  "explanation": "The professor says the repair mission deserves as much credit as the telescope itself, so she sees it as equally important.",
  "ex": {
   "hint": "'Frankly, I think... deserves as much credit as the telescope itself' → equally important",
   "evidence": "Frankly, I think the repair mission deserves as much credit as the telescope itself.",
   "keys": [
    "Frankly, I think",
    "as much credit as the telescope itself"
   ],
   "check": "Listen for opinion markers like 'Frankly' and 'I think' near the end.",
   "why": "The professor says the repair mission deserves as much credit as the telescope itself, so she sees it as equally important.",
   "ws": [
    [
     "Frankly, I think",
     "the speaker's own opinion follows"
    ],
    [
     "The results were stunning",
     "strong approval"
    ]
   ],
   "others": {
    "0": "Cost is never mentioned; she stresses what the mission proved, not what it cost.",
    "1": "She praises the repair; nothing suggests a new telescope would have been better.",
    "3": "She calls the results stunning, the opposite of less successful."
   },
   "rule": "Attitude is often signaled by markers such as 'frankly', 'I think' and strong adjectives; choose the option that matches both the direction and the strength of the opinion.",
   "trap": {
    "bad": "Less successful than people claim",
    "badNote": "'began as an embarrassment' may stick in memory.",
    "good": "As important as the telescope itself",
    "goodNote": "The embarrassment was the mirror; the mission was the triumph."
   }
  },
  "group": "L01-C3",
  "qAudio": "audio/l01/C12q.mp3"
 },
 {
  "id": "R01-P1-01",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The life and discoveries of Heinrich Schwabe",
   "The nature of sunspots and the cycle in which their numbers change",
   "The effects of solar flares on modern technology",
   "The methods used to measure the temperature of the Sun"
  ],
  "answer": 1,
  "explanation": "Every paragraph is about sunspots: what they are, what causes them, how their number rises and falls in the solar cycle, and why that matters.",
  "ex": {
   "hint": "Each paragraph = sunspots (what, why, cycle, effects) → whole passage = sunspots + solar cycle",
   "evidence": "Sunspots are dark patches that appear from time to time on the photosphere",
   "keys": [
    "Sunspots are dark patches"
   ],
   "check": "Read the first sentence of each paragraph and find the idea they share.",
   "why": "Every paragraph is about sunspots: what they are, what causes them, how their number rises and falls in the solar cycle, and why that matters.",
   "ws": [
    [
     "Sunspots are",
     "topic stated in the opening sentence"
    ],
    [
     "solar cycle",
     "second key idea that runs through paragraphs 3-4"
    ]
   ],
   "others": {
    "0": "Schwabe is mentioned only in paragraph 3; too narrow.",
    "2": "Flares and technology appear only in paragraph 4; too narrow.",
    "3": "Temperature is mentioned, but no measuring methods are described."
   },
   "rule": "The main idea covers the whole passage. Reject options that fit only one paragraph (too narrow) or go beyond the passage (too broad).",
   "trap": {
    "bad": "The life and discoveries of Heinrich Schwabe",
    "badNote": "His name is the most memorable detail in the passage.",
    "good": "Sunspots and the solar cycle",
    "goodNote": "Sunspots are the subject of every paragraph."
   }
  },
  "passage": "R01-P1",
  "highlight": null
 },
 {
  "id": "R01-P1-02",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"noticeably\" in paragraph 1 is closest in meaning to",
  "options": [
   "slightly",
   "gradually",
   "occasionally",
   "clearly"
  ],
  "answer": 3,
  "explanation": "The spot is cool enough to look dark next to the gas around it, so the difference is easy to see, which is what \"clearly\" means here.",
  "ex": {
   "hint": "noticeably cooler → cool enough to see the difference → clearly",
   "evidence": "it is noticeably cooler than the gas around it, so it gives off less light and looks dark by contrast",
   "keys": [
    "noticeably cooler",
    "looks dark by contrast"
   ],
   "check": "Read on: the difference in heat is big enough to make the spot look dark.",
   "why": "The spot is cool enough to look dark next to the gas around it, so the difference is easy to see, which is what \"clearly\" means here.",
   "ws": [
    [
     "looks dark by contrast",
     "the difference is visible, so it is clear"
    ]
   ],
   "others": {
    "0": "\"Slightly\" means a little; it is close to the opposite of \"noticeably.\"",
    "1": "\"Gradually\" describes slow change over time, not how obvious a difference is.",
    "2": "\"Occasionally\" means sometimes; it describes frequency."
   },
   "rule": "Replace the word with each option and reread the sentence. The right choice keeps the meaning of the sentence, not just a related idea.",
   "trap": {
    "bad": "slightly",
    "badNote": "\"Still extremely hot\" makes it seem the difference is small.",
    "good": "clearly",
    "goodNote": "A difference you can notice is a clear one."
   }
  },
  "passage": "R01-P1",
  "highlight": "noticeably"
 },
 {
  "id": "R01-P1-03",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, sunspots look dark because they",
  "options": [
   "contain no gas at all",
   "are cooler than the surrounding gas",
   "are located beneath the photosphere",
   "reflect sunlight away from Earth"
  ],
  "answer": 1,
  "explanation": "The passage says the gas in a spot is cooler than the gas around it, so it gives off less light and appears dark.",
  "ex": {
   "hint": "\"cooler than the gas around it ... looks dark by contrast\" → cooler",
   "evidence": "it is noticeably cooler than the gas around it, so it gives off less light and looks dark by contrast",
   "keys": [
    "cooler than the gas around it",
    "gives off less light"
   ],
   "check": "Find the sentence with \"so ... looks dark\" in paragraph 1.",
   "why": "The passage says the gas in a spot is cooler than the gas around it, so it gives off less light and appears dark.",
   "ws": [
    [
     "so",
     "introduces the result (looks dark) of the cause (cooler)"
    ],
    [
     "Despite their appearance",
     "warns that the dark look is misleading"
    ]
   ],
   "others": {
    "0": "The passage says \"The gas in a sunspot is still extremely hot,\" so spots do contain gas.",
    "2": "Sunspots appear on the photosphere, the visible surface, not beneath it.",
    "3": "Reflection is never mentioned; the spots give off less light."
   },
   "rule": "Find the sentence that answers the question, then pick the option that restates it in other words. Options using the passage's words with a changed meaning are traps.",
   "trap": {
    "bad": "contain no gas at all",
    "badNote": "\"Dark patches\" can suggest empty holes.",
    "good": "cooler than the surrounding gas",
    "goodNote": "The passage gives the cause with \"so.\""
   }
  },
  "passage": "R01-P1",
  "highlight": null
 },
 {
  "id": "R01-P1-04",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention that \"many are larger than the entire Earth\" in paragraph 1?",
  "options": [
   "To explain why sunspots are cooler than their surroundings",
   "To emphasize how large sunspots can be",
   "To compare the temperature of the Sun with that of Earth",
   "To show that sunspots can be seen without a telescope"
  ],
  "answer": 1,
  "explanation": "The sentence is about the size of sunspots, and comparing them with the whole Earth stresses how big they can be.",
  "ex": {
   "hint": "Sentence starts \"vary greatly in size\" → Earth comparison = shows size",
   "evidence": "Sunspots vary greatly in size, and many are larger than the entire Earth.",
   "keys": [
    "vary greatly in size",
    "larger than the entire Earth"
   ],
   "check": "Look at what the sentence containing the phrase is about.",
   "why": "The sentence is about the size of sunspots, and comparing them with the whole Earth stresses how big they can be.",
   "ws": [
    [
     "vary greatly in size",
     "the topic of the sentence is size"
    ]
   ],
   "others": {
    "0": "Temperature is explained in the previous sentence, not by the size comparison.",
    "2": "Earth is used to compare size, not temperature.",
    "3": "The passage never says how sunspots are seen."
   },
   "rule": "Ask why the author included the detail, not what it says. Look at the sentence around it to see what point it supports.",
   "trap": {
    "bad": "To show that sunspots can be seen without a telescope",
    "badNote": "Large things seem easy to see, but the passage says nothing about viewing.",
    "good": "To emphasize how large sunspots can be",
    "goodNote": "The sentence is about size."
   }
  },
  "passage": "R01-P1",
  "highlight": "many are larger than the entire Earth"
 },
 {
  "id": "R01-P1-05",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"intense\" in paragraph 2 is closest in meaning to",
  "options": [
   "strong",
   "hidden",
   "brief",
   "rising"
  ],
  "answer": 0,
  "explanation": "The fields are called \"powerful\" and \"concentrated\" just before, and they are strong enough to block heat, so \"intense\" means strong.",
  "ex": {
   "hint": "\"powerful magnetic field\" + \"concentrated bundles\" → intense fields = strong",
   "evidence": "These intense fields block some of the heat that normally rises from the Sun's interior",
   "keys": [
    "intense fields",
    "block some of the heat"
   ],
   "check": "Look back at how the fields were described in the sentences before.",
   "why": "The fields are called \"powerful\" and \"concentrated\" just before, and they are strong enough to block heat, so \"intense\" means strong.",
   "ws": [
    [
     "powerful",
     "earlier synonym for the same fields"
    ],
    [
     "concentrated",
     "shows the fields are packed and strong"
    ]
   ],
   "others": {
    "1": "The fields \"break through the surface\"; they are not hidden.",
    "2": "Nothing in the paragraph is about how long the fields last.",
    "3": "\"Rises\" describes the heat, not the fields; it is a word-repeat trap."
   },
   "rule": "Replace the word with each option and reread the sentence. The right choice keeps the meaning of the sentence, not just a related idea.",
   "trap": {
    "bad": "rising",
    "badNote": "\"Rises\" appears in the same sentence.",
    "good": "strong",
    "goodNote": "\"Powerful\" in the first sentence is the clue."
   }
  },
  "passage": "R01-P1",
  "highlight": "intense"
 },
 {
  "id": "R01-P1-06",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Inference",
  "question": "It can be inferred from the passage that Heinrich Schwabe",
  "options": [
   "worked as a professional astronomer at a large observatory",
   "predicted the length of the solar cycle before he observed it",
   "was the first person to observe sunspots through a telescope",
   "did not set out to study changes in the number of sunspots"
  ],
  "answer": 3,
  "explanation": "He was watching the Sun in the hope of finding an undiscovered planet near it, so the sunspot pattern was not what he had set out to study.",
  "ex": {
   "hint": "Looking for \"an undiscovered planet\" → noticed the sunspot pattern instead",
   "evidence": "who had been watching the Sun for years in the hope of finding an undiscovered planet near it, noticed that the number of spots rose and fell in a regular pattern",
   "keys": [
    "in the hope of finding an undiscovered planet",
    "noticed that the number of spots rose and fell"
   ],
   "check": "Compare what Schwabe was looking for with what he actually found.",
   "why": "He was watching the Sun in the hope of finding an undiscovered planet near it, so the sunspot pattern was not what he had set out to study.",
   "ws": [
    [
     "in the hope of finding",
     "his original goal"
    ],
    [
     "noticed",
     "an unplanned discovery"
    ]
   ],
   "others": {
    "0": "The passage calls him an \"amateur astronomer,\" not a professional.",
    "1": "He noticed the pattern from his observations; no prediction is mentioned.",
    "2": "The passage does not say who first saw sunspots."
   },
   "rule": "An inference is not written directly but must follow from what is written. Reject options that need outside knowledge or go further than the text.",
   "trap": {
    "bad": "was the first person to observe sunspots through a telescope",
    "badNote": "He is the only observer named, so he seems like the first.",
    "good": "found the cycle while looking for a planet",
    "goodNote": "Compare his goal with his result."
   }
  },
  "passage": "R01-P1",
  "highlight": null
 },
 {
  "id": "R01-P1-07",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Reference",
  "question": "The word \"it\" in the phrase \"closer and closer to it\" in paragraph 3 refers to",
  "options": [
   "a new spot",
   "the cycle",
   "the Sun's equator",
   "the Sun's surface"
  ],
  "answer": 2,
  "explanation": "Spots first form far from the equator and later appear closer to it, so \"it\" is the Sun's equator.",
  "ex": {
   "hint": "\"far from the Sun's equator ... closer and closer to it\" → it = the equator",
   "evidence": "new spots tend to form far from the Sun's equator, and as the cycle advances, they appear closer and closer to it",
   "keys": [
    "far from the Sun's equator",
    "closer and closer to it"
   ],
   "check": "Find the place the spots move \"far from\" and then \"closer to.\"",
   "why": "Spots first form far from the equator and later appear closer to it, so \"it\" is the Sun's equator.",
   "ws": [
    [
     "far from ... closer and closer",
     "contrast of distance from the same place"
    ]
   ],
   "others": {
    "0": "The spots are the things that move (\"they\"), not the place they move toward.",
    "1": "\"The cycle advances\"; spots do not move closer to the cycle.",
    "3": "Spots are always on the surface; they cannot move closer to it."
   },
   "rule": "Go back to the pronoun or phrase and look at the nouns before it. Substitute each option; only the true referent makes sense in the sentence.",
   "trap": {
    "bad": "the cycle",
    "badNote": "\"Cycle\" is the nearest noun before \"it.\"",
    "good": "the Sun's equator",
    "goodNote": "Match \"far from\" with \"closer to.\""
   }
  },
  "passage": "R01-P1",
  "highlight": "closer and closer to it"
 },
 {
  "id": "R01-P1-08",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as a result of increased solar activity near solar maximum?",
  "options": [
   "Interference with radio signals",
   "Changes in Earth's weather patterns",
   "Damage to orbiting satellites",
   "Auroras far from the polar regions"
  ],
  "answer": 1,
  "explanation": "Paragraph 4 lists radio interference, harm to satellites and auroras; weather on Earth is never mentioned.",
  "ex": {
   "hint": "List in paragraph 4: radio, satellites, auroras → weather is missing",
   "evidence": "These outbursts can interfere with radio signals, harm orbiting satellites, and produce brilliant auroras far from the polar regions.",
   "keys": [
    "interfere with radio signals",
    "harm orbiting satellites",
    "produce brilliant auroras"
   ],
   "check": "Find the list of effects in paragraph 4 and tick off each option.",
   "why": "Paragraph 4 lists radio interference, harm to satellites and auroras; weather on Earth is never mentioned.",
   "ws": [
    [
     "These outbursts can",
     "starts the list of effects"
    ]
   ],
   "others": {
    "0": "Stated: \"interfere with radio signals.\"",
    "2": "Stated: \"harm orbiting satellites.\"",
    "3": "Stated: \"auroras far from the polar regions.\""
   },
   "rule": "Check each option against the passage. Three are stated; the one you cannot find, or that the passage contradicts, is the answer.",
   "trap": {
    "bad": "Auroras far from the polar regions",
    "badNote": "\"Polar\" and \"far from\" make it sound changed or untrue.",
    "good": "Changes in Earth's weather patterns",
    "goodNote": "It sounds reasonable but is not in the list."
   }
  },
  "passage": "R01-P1",
  "highlight": null
 },
 {
  "id": "R01-P1-09",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Organization & location",
  "question": "Where in the passage does the author explain why the solar cycle is important to people on Earth?",
  "options": [
   "Paragraph 1",
   "Paragraph 2",
   "Paragraph 3",
   "Paragraph 4"
  ],
  "answer": 3,
  "explanation": "Paragraph 4 opens by saying the cycle matters to people on Earth and then lists its effects on radio, satellites and auroras.",
  "ex": {
   "hint": "\"matters to people on Earth\" = topic sentence of paragraph 4",
   "evidence": "The solar cycle matters to people on Earth as well.",
   "keys": [
    "matters to people on Earth"
   ],
   "check": "Scan the first sentence of each paragraph.",
   "why": "Paragraph 4 opens by saying the cycle matters to people on Earth and then lists its effects on radio, satellites and auroras.",
   "ws": [
    [
     "matters to people on Earth",
     "same idea as \"important to people on Earth\""
    ]
   ],
   "others": {
    "0": "Paragraph 1 describes what sunspots are.",
    "1": "Paragraph 2 explains what causes sunspots.",
    "2": "Paragraph 3 describes the discovery and pattern of the cycle, not its importance."
   },
   "rule": "Skim the first sentence of each paragraph to see what each one does, then match the question to the right paragraph or pattern.",
   "trap": {
    "bad": "Paragraph 3",
    "badNote": "It is the paragraph that introduces the solar cycle.",
    "good": "Paragraph 4",
    "goodNote": "Its first sentence answers the question."
   }
  },
  "passage": "R01-P1",
  "highlight": null
 },
 {
  "id": "R01-P1-10",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "how the umbra and penumbra of a sunspot were first identified",
   "Heinrich Schwabe's later search for an undiscovered planet",
   "the way auroras form above Earth's polar regions",
   "the methods scientists use to predict the strength of a solar maximum"
  ],
  "answer": 3,
  "explanation": "The passage ends with scientists trying to forecast each coming maximum, which naturally leads to how they make those predictions.",
  "ex": {
   "hint": "Last sentence: \"attempt to forecast ... remains surprisingly difficult\" → next: how forecasts are made",
   "evidence": "scientists observe sunspots closely and attempt to forecast the strength of each coming maximum, a task that remains surprisingly difficult",
   "keys": [
    "attempt to forecast the strength of each coming maximum",
    "remains surprisingly difficult"
   ],
   "check": "Read the final sentence of the passage carefully.",
   "why": "The passage ends with scientists trying to forecast each coming maximum, which naturally leads to how they make those predictions.",
   "ws": [
    [
     "attempt to forecast",
     "introduces a new topic to be developed"
    ],
    [
     "surprisingly difficult",
     "invites an explanation of the challenge"
    ]
   ],
   "others": {
    "0": "The umbra and penumbra were covered in paragraph 1; the passage has moved on.",
    "1": "Schwabe belongs to paragraph 3, not to the passage's ending.",
    "2": "Auroras are only one example of an effect; the last idea is forecasting."
   },
   "rule": "The last sentence of the passage usually points to the next topic. Pick the option that continues that final idea.",
   "trap": {
    "bad": "the way auroras form above Earth's polar regions",
    "badNote": "Auroras are mentioned in the last paragraph.",
    "good": "methods for forecasting a solar maximum",
    "goodNote": "The final sentence is about forecasting."
   }
  },
  "passage": "R01-P1",
  "highlight": null
 },
 {
  "id": "R01-P2-01",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Main idea",
  "question": "What is the main topic of the passage?",
  "options": [
   "Why planets around other stars cannot be detected",
   "Two indirect methods for finding planets around other stars",
   "The history of space telescopes such as Kepler and TESS",
   "The differences between rocky and gaseous planets"
  ],
  "answer": 1,
  "explanation": "Paragraph 1 says exoplanets are found indirectly, and the rest of the passage explains and compares two such methods, the transit method and the radial velocity method.",
  "ex": {
   "hint": "P1 problem (hard to see) → P2 transit → P3 radial velocity → P4 limits = two indirect methods",
   "evidence": "Nearly all of them were found indirectly, by studying the effects that planets have on their stars rather than by observing the planets themselves.",
   "keys": [
    "found indirectly"
   ],
   "check": "Notice how paragraph 1 ends and what paragraphs 2 and 3 introduce.",
   "why": "Paragraph 1 says exoplanets are found indirectly, and the rest of the passage explains and compares two such methods, the transit method and the radial velocity method.",
   "ws": [
    [
     "One of the most productive techniques",
     "introduces method one"
    ],
    [
     "A second approach",
     "introduces method two"
    ]
   ],
   "others": {
    "0": "The passage says thousands have been confirmed, so they can be detected.",
    "2": "Kepler and TESS are named only once, as an example.",
    "3": "Rocky and gaseous planets appear only in the last sentence."
   },
   "rule": "The main idea covers the whole passage. Reject options that fit only one paragraph (too narrow) or go beyond the passage (too broad).",
   "trap": {
    "bad": "Why planets around other stars cannot be detected",
    "badNote": "Paragraph 1 starts with the difficulty.",
    "good": "Two indirect detection methods",
    "goodNote": "Count the methods the passage explains."
   }
  },
  "passage": "R01-P2",
  "highlight": null
 },
 {
  "id": "R01-P2-02",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"feeble\" in paragraph 1 is closest in meaning to",
  "options": [
   "weak",
   "distant",
   "reflected",
   "colorful"
  ],
  "answer": 0,
  "explanation": "Planets are described as \"dim,\" and their light is overwhelmed by the bright glare of the star, so \"feeble\" means weak.",
  "ex": {
   "hint": "\"small and dim\" + \"overwhelmed by the glare\" → feeble light = weak",
   "evidence": "Planets are small and dim compared with the stars they orbit, and from many light-years away, their feeble light is overwhelmed by the glare of their parent stars.",
   "keys": [
    "small and dim",
    "feeble light is overwhelmed"
   ],
   "check": "Look for words in the same sentence that describe the planets' light.",
   "why": "Planets are described as \"dim,\" and their light is overwhelmed by the bright glare of the star, so \"feeble\" means weak.",
   "ws": [
    [
     "dim",
     "synonym clue for weak light"
    ],
    [
     "overwhelmed by the glare",
     "contrast with strong starlight"
    ]
   ],
   "others": {
    "1": "Distance is given by \"from many light-years away\"; \"feeble\" describes the light itself.",
    "2": "Planets do reflect light, but \"feeble\" describes its strength, not its source.",
    "3": "Color is not discussed in this sentence."
   },
   "rule": "Replace the word with each option and reread the sentence. The right choice keeps the meaning of the sentence, not just a related idea.",
   "trap": {
    "bad": "distant",
    "badNote": "\"Many light-years away\" is right next to the word.",
    "good": "weak",
    "goodNote": "\"Dim\" earlier in the sentence is the clue."
   }
  },
  "passage": "R01-P2",
  "highlight": "feeble"
 },
 {
  "id": "R01-P2-03",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, why is it difficult to photograph exoplanets directly?",
  "options": [
   "They move too quickly across the sky.",
   "Their light is overwhelmed by the light of their stars.",
   "They are hidden behind clouds of interstellar dust.",
   "They are too far away to reflect any light at all."
  ],
  "answer": 1,
  "explanation": "The passage says the planet's weak light is overwhelmed by its star's glare, and \"therefore\" photographing it directly is difficult.",
  "ex": {
   "hint": "\"overwhelmed by the glare ... therefore extremely difficult\" → glare of the star",
   "evidence": "their feeble light is overwhelmed by the glare of their parent stars. Photographing such a planet directly is therefore extremely difficult.",
   "keys": [
    "overwhelmed by the glare of their parent stars",
    "therefore extremely difficult"
   ],
   "check": "Find the sentence with \"therefore\" and look at the sentence before it.",
   "why": "The passage says the planet's weak light is overwhelmed by its star's glare, and \"therefore\" photographing it directly is difficult.",
   "ws": [
    [
     "therefore",
     "the reason is in the sentence just before"
    ]
   ],
   "others": {
    "0": "The speed of planets is never mentioned.",
    "2": "Interstellar dust is not mentioned.",
    "3": "The passage says their light is feeble and drowned out by the star's glare, not that they reflect no light."
   },
   "rule": "Find the sentence that answers the question, then pick the option that restates it in other words. Options using the passage's words with a changed meaning are traps.",
   "trap": {
    "bad": "They are hidden behind clouds of interstellar dust.",
    "badNote": "\"Hidden\" fits the idea of not being seen.",
    "good": "starlight overwhelms planet light",
    "goodNote": "\"Therefore\" points back to the cause."
   }
  },
  "passage": "R01-P2",
  "highlight": null
 },
 {
  "id": "R01-P2-04",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Reference",
  "question": "The word \"it\" in paragraph 2 refers to",
  "options": [
   "the planet",
   "the orbit",
   "Earth",
   "the star"
  ],
  "answer": 0,
  "explanation": "The planet passes in front of its star, and during that passage it blocks part of the starlight, so \"it\" is the planet.",
  "ex": {
   "hint": "\"the planet passes in front of its star ... it blocks\" → it = the planet",
   "evidence": "the planet passes in front of its star once per orbit. During each passage, or transit, it blocks a small fraction of the starlight",
   "keys": [
    "the planet passes in front of its star",
    "it blocks a small fraction of the starlight"
   ],
   "check": "Ask what object passes in front of the star and could block its light.",
   "why": "The planet passes in front of its star, and during that passage it blocks part of the starlight, so \"it\" is the planet.",
   "ws": [
    [
     "passes in front of",
     "the thing in front is the thing that blocks"
    ]
   ],
   "others": {
    "1": "An orbit is a path; a path cannot block light.",
    "2": "Earth is only the viewing point (\"as seen from Earth\").",
    "3": "The star gives the light that is blocked; it cannot block its own light."
   },
   "rule": "Go back to the pronoun or phrase and look at the nouns before it. Substitute each option; only the true referent makes sense in the sentence.",
   "trap": {
    "bad": "the star",
    "badNote": "\"Its star\" is the nearest noun before \"it.\"",
    "good": "the planet",
    "goodNote": "Substitute: \"the planet blocks the starlight.\""
   }
  },
  "passage": "R01-P2",
  "highlight": "it blocks"
 },
 {
  "id": "R01-P2-05",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 2 that a planet whose orbit is not lined up edge-on as seen from Earth",
  "options": [
   "blocks more starlight than other planets",
   "takes longer than other planets to complete one orbit",
   "cannot be detected by the transit method",
   "is smaller than planets that pass in front of their stars"
  ],
  "answer": 2,
  "explanation": "A transit happens only when the orbit is edge-on; without a transit the star never dims, so the transit method cannot find that planet.",
  "ex": {
   "hint": "\"If ... edge-on ... the planet passes in front\" → not edge-on = no transit = no detection",
   "evidence": "If a planet's orbit happens to be lined up edge-on as seen from Earth, the planet passes in front of its star once per orbit.",
   "keys": [
    "If a planet's orbit happens to be lined up edge-on"
   ],
   "check": "Notice the condition introduced by \"If.\"",
   "why": "A transit happens only when the orbit is edge-on; without a transit the star never dims, so the transit method cannot find that planet.",
   "ws": [
    [
     "If",
     "sets the condition for a transit"
    ],
    [
     "happens to be",
     "alignment is a matter of chance"
    ]
   ],
   "others": {
    "0": "A planet that never passes in front of its star blocks no starlight at all.",
    "1": "Alignment has no stated link to how long an orbit takes.",
    "3": "The passage does not connect alignment with size."
   },
   "rule": "An inference is not written directly but must follow from what is written. Reject options that need outside knowledge or go further than the text.",
   "trap": {
    "bad": "is smaller than planets that pass in front of their stars",
    "badNote": "Size is measured with the transit method, so it seems related.",
    "good": "cannot be found by the transit method",
    "goodNote": "Reverse the \"If\" condition."
   }
  },
  "passage": "R01-P2",
  "highlight": null
 },
 {
  "id": "R01-P2-06",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"recedes\" in paragraph 3 is closest in meaning to",
  "options": [
   "moves away",
   "slows down",
   "grows larger",
   "gives off light"
  ],
  "answer": 0,
  "explanation": "The sentence contrasts the star approaching with the star receding, and the star moves \"toward and away from Earth,\" so \"recedes\" means moves away.",
  "ex": {
   "hint": "\"approaches\" ↔ \"recedes\"; \"toward and away from Earth\" → recedes = moves away",
   "evidence": "When the star approaches, its light waves are compressed and shifted toward the blue end of the spectrum; when it recedes, they are stretched toward the red.",
   "keys": [
    "When the star approaches",
    "when it recedes"
   ],
   "check": "Find the word that \"recedes\" is set against in the same sentence.",
   "why": "The sentence contrasts the star approaching with the star receding, and the star moves \"toward and away from Earth,\" so \"recedes\" means moves away.",
   "ws": [
    [
     "approaches ... recedes",
     "opposite movements"
    ],
    [
     "toward and away from Earth",
     "the two directions of the wobble"
    ]
   ],
   "others": {
    "1": "The passage describes direction of movement, not speed.",
    "2": "Nothing suggests the star changes size.",
    "3": "The star gives off light in both cases; only the direction changes."
   },
   "rule": "Replace the word with each option and reread the sentence. The right choice keeps the meaning of the sentence, not just a related idea.",
   "trap": {
    "bad": "slows down",
    "badNote": "\"Stretched\" waves can sound like slowing.",
    "good": "moves away",
    "goodNote": "\"Recedes\" is the opposite of \"approaches.\""
   }
  },
  "passage": "R01-P2",
  "highlight": "recedes"
 },
 {
  "id": "R01-P2-07",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: NOT / EXCEPT",
  "question": "All of the following can be determined using the methods described in the passage EXCEPT a planet's",
  "options": [
   "size",
   "orbital period",
   "surface temperature",
   "minimum mass"
  ],
  "answer": 2,
  "explanation": "The transit method gives size and the time of one orbit, and the radial velocity method gives minimum mass; surface temperature is never mentioned.",
  "ex": {
   "hint": "Transit → size + orbit time; radial velocity → minimum mass; temperature = never",
   "evidence": "By measuring how much the light drops, astronomers can estimate the planet's size, and the time between transits reveals how long the planet takes to complete one orbit.",
   "keys": [
    "estimate the planet's size",
    "how long the planet takes to complete one orbit"
   ],
   "check": "Make a list of what each method measures in paragraphs 2 and 3.",
   "why": "The transit method gives size and the time of one orbit, and the radial velocity method gives minimum mass; surface temperature is never mentioned.",
   "ws": [
    [
     "can estimate",
     "marks what the transit method measures"
    ],
    [
     "can calculate",
     "marks what radial velocity measures"
    ]
   ],
   "others": {
    "0": "Stated in paragraph 2: \"estimate the planet's size.\"",
    "1": "Stated in paragraph 2: the time between transits shows how long one orbit takes.",
    "3": "Stated in paragraph 3: \"calculate the planet's minimum mass.\""
   },
   "rule": "Check each option against the passage. Three are stated; the one you cannot find, or that the passage contradicts, is the answer.",
   "trap": {
    "bad": "orbital period",
    "badNote": "The exact words \"orbital period\" do not appear.",
    "good": "surface temperature",
    "goodNote": "No method in the passage measures it."
   }
  },
  "passage": "R01-P2",
  "highlight": null
 },
 {
  "id": "R01-P2-08",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention Jupiter in paragraph 4?",
  "options": [
   "To name a planet that was discovered by the transit method",
   "To give an example of a gaseous planet",
   "To show that large planets are hard to detect",
   "To compare the density of Earth with the mass of Jupiter"
  ],
  "answer": 1,
  "explanation": "\"Like\" introduces an example: Earth is the example of a rocky planet and Jupiter the example of a gaseous one.",
  "ex": {
   "hint": "\"rocky like Earth or gaseous like Jupiter\" → Jupiter = example of a gas planet",
   "evidence": "whether it is likely to be rocky like Earth or gaseous like Jupiter",
   "keys": [
    "gaseous like Jupiter"
   ],
   "check": "Look at the word \"like\" right before Jupiter.",
   "why": "\"Like\" introduces an example: Earth is the example of a rocky planet and Jupiter the example of a gaseous one.",
   "ws": [
    [
     "like",
     "introduces an example"
    ]
   ],
   "others": {
    "0": "Jupiter is in our solar system; it was not found by the transit method.",
    "2": "Paragraph 4 says large planets are the easiest to detect, not hard.",
    "3": "Earth and Jupiter are compared as types of planets, not density against mass."
   },
   "rule": "Ask why the author included the detail, not what it says. Look at the sentence around it to see what point it supports.",
   "trap": {
    "bad": "To compare the density of Earth with the mass of Jupiter",
    "badNote": "Density, mass, Earth and Jupiter all appear in the sentence.",
    "good": "an example of a gaseous planet",
    "goodNote": "\"Like\" signals an example."
   }
  },
  "passage": "R01-P2",
  "highlight": "Jupiter"
 },
 {
  "id": "R01-P2-09",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Stated detail",
  "question": "According to paragraph 4, both methods work best for planets that are",
  "options": [
   "small and far from their stars",
   "rocky in composition, like Earth",
   "large and close to their stars",
   "aligned edge-on as seen from Earth"
  ],
  "answer": 2,
  "explanation": "The passage states that both methods are most sensitive to large planets close to their stars because those planets give the strongest signals.",
  "ex": {
   "hint": "\"most sensitive to large planets orbiting close\" → large + close",
   "evidence": "Both are most sensitive to large planets orbiting close to their stars, because such planets produce the strongest signals.",
   "keys": [
    "Both are most sensitive to large planets orbiting close to their stars"
   ],
   "check": "Find the sentence that begins with \"Both.\"",
   "why": "The passage states that both methods are most sensitive to large planets close to their stars because those planets give the strongest signals.",
   "ws": [
    [
     "Both",
     "refers to the two methods together"
    ],
    [
     "most sensitive",
     "same idea as \"work best\""
    ]
   ],
   "others": {
    "0": "This is the reverse of what the passage says.",
    "1": "Rocky planets are mentioned only as a result of density, not as easier to detect.",
    "3": "Edge-on alignment is needed only for the transit method, not both."
   },
   "rule": "Find the sentence that answers the question, then pick the option that restates it in other words. Options using the passage's words with a changed meaning are traps.",
   "trap": {
    "bad": "aligned edge-on as seen from Earth",
    "badNote": "It is a real requirement, but only for one method.",
    "good": "large and close to their stars",
    "goodNote": "The question says \"both.\""
   }
  },
  "passage": "R01-P2",
  "highlight": null
 },
 {
  "id": "R01-P2-10",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Organization & location",
  "question": "Which of the following best describes the organization of the passage?",
  "options": [
   "A problem is described, and its causes are ranked by importance.",
   "A theory is proposed and then shown to be incorrect.",
   "A difficulty is stated, two solutions are explained, and their limits are discussed.",
   "Two planets are described and then compared with each other."
  ],
  "answer": 2,
  "explanation": "Paragraph 1 states the difficulty of seeing exoplanets, paragraphs 2 and 3 explain two methods that solve it, and paragraph 4 discusses their limits.",
  "ex": {
   "hint": "P1 difficulty → P2 + P3 two methods → P4 \"limitations\"",
   "evidence": "Each technique has its limitations.",
   "keys": [
    "limitations"
   ],
   "check": "Name the job of each paragraph in two or three words.",
   "why": "Paragraph 1 states the difficulty of seeing exoplanets, paragraphs 2 and 3 explain two methods that solve it, and paragraph 4 discusses their limits.",
   "ws": [
    [
     "therefore extremely difficult",
     "paragraph 1 states a problem"
    ],
    [
     "A second approach",
     "a second solution"
    ],
    [
     "limitations",
     "paragraph 4 evaluates the solutions"
    ]
   ],
   "others": {
    "0": "No causes are ranked; the passage presents methods.",
    "1": "No theory is rejected; both methods are presented as useful.",
    "3": "Earth and Jupiter are only examples in the last sentence."
   },
   "rule": "Skim the first sentence of each paragraph to see what each one does, then match the question to the right paragraph or pattern.",
   "trap": {
    "bad": "A problem is described, and its causes are ranked by importance.",
    "badNote": "The passage does begin with a problem.",
    "good": "difficulty → two solutions → limits",
    "goodNote": "Paragraphs 2-4 are about methods, not causes."
   }
  },
  "passage": "R01-P2",
  "highlight": null
 },
 {
  "id": "R01-P3-01",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "How lunar samples helped scientists evaluate theories of the Moon's origin",
   "Why the Apollo program ended after six crewed landings",
   "The chemical composition of meteorites from distant regions",
   "How computer simulations replaced the study of lunar rocks"
  ],
  "answer": 0,
  "explanation": "Paragraph 1 sets out the competing origin theories and says the samples let them be tested; paragraphs 2-4 show what the samples revealed and which explanation emerged.",
  "ex": {
   "hint": "Old hypotheses → Apollo samples tested them → evidence → giant impact = samples vs. origin theories",
   "evidence": "allowed these competing ideas to be tested directly for the first time",
   "keys": [
    "tested directly for the first time"
   ],
   "check": "See how paragraph 1 ends and what the next paragraphs report.",
   "why": "Paragraph 1 sets out the competing origin theories and says the samples let them be tested; paragraphs 2-4 show what the samples revealed and which explanation emerged.",
   "ws": [
    [
     "these competing ideas",
     "the theories being tested"
    ],
    [
     "The samples yielded",
     "the evidence that follows"
    ]
   ],
   "others": {
    "1": "The landings are dated, but the passage never explains why the program ended.",
    "2": "Meteorites are mentioned only for comparison in paragraph 3.",
    "3": "Simulations appear in one sentence and do not replace rock studies."
   },
   "rule": "The main idea covers the whole passage. Reject options that fit only one paragraph (too narrow) or go beyond the passage (too broad).",
   "trap": {
    "bad": "The chemical composition of meteorites from distant regions",
    "badNote": "It sounds technical and scientific like the passage.",
    "good": "samples used to test origin theories",
    "goodNote": "Every paragraph links evidence to a hypothesis."
   }
  },
  "passage": "R01-P3",
  "highlight": null
 },
 {
  "id": "R01-P3-02",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"coalesced\" in paragraph 1 is closest in meaning to",
  "options": [
   "merged",
   "collided",
   "cooled",
   "separated"
  ],
  "answer": 0,
  "explanation": "Bodies that form from a cloud of debris do so by pieces joining together, so \"coalesced\" means merged.",
  "ex": {
   "hint": "\"coalesced side by side from the same cloud of debris\" → came together = merged",
   "evidence": "the co-accretion hypothesis maintained that the two bodies had coalesced side by side from the same cloud of debris",
   "keys": [
    "coalesced side by side from the same cloud of debris"
   ],
   "check": "Think about what happens to a cloud of debris when a body forms from it.",
   "why": "Bodies that form from a cloud of debris do so by pieces joining together, so \"coalesced\" means merged.",
   "ws": [
    [
     "from the same cloud of debris",
     "scattered pieces that join into one body"
    ]
   ],
   "others": {
    "1": "\"Collided\" is the idea of the later giant-impact model, not of forming side by side.",
    "2": "Temperature is not part of this hypothesis.",
    "3": "\"Separated\" is close to the fission idea (flung off), the opposite of joining."
   },
   "rule": "Replace the word with each option and reread the sentence. The right choice keeps the meaning of the sentence, not just a related idea.",
   "trap": {
    "bad": "separated",
    "badNote": "\"Side by side\" suggests two separate bodies.",
    "good": "merged",
    "goodNote": "Debris becomes a body by joining."
   }
  },
  "passage": "R01-P3",
  "highlight": "coalesced"
 },
 {
  "id": "R01-P3-03",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Reference",
  "question": "The phrase \"these competing ideas\" in paragraph 1 refers to",
  "options": [
   "the Apollo missions",
   "the three hypotheses",
   "the samples of rock and soil",
   "the Moon's orbit, size, and density"
  ],
  "answer": 1,
  "explanation": "The paragraph describes three hypotheses in a debate; those are the ideas that compete and that the samples allowed scientists to test.",
  "ex": {
   "hint": "\"Three hypotheses dominated the debate\" → these competing ideas = the three hypotheses",
   "evidence": "Three hypotheses dominated the debate.",
   "keys": [
    "Three hypotheses",
    "debate"
   ],
   "check": "Look back for a plural noun that names ideas in competition.",
   "why": "The paragraph describes three hypotheses in a debate; those are the ideas that compete and that the samples allowed scientists to test.",
   "ws": [
    [
     "debate",
     "ideas in competition"
    ],
    [
     "these",
     "points back to something already named"
    ]
   ],
   "others": {
    "0": "The missions brought back the samples; they are not ideas.",
    "2": "The samples are what tested the ideas, not the ideas themselves.",
    "3": "These are measurements that limited the early theories, not competing ideas."
   },
   "rule": "Go back to the pronoun or phrase and look at the nouns before it. Substitute each option; only the true referent makes sense in the sentence.",
   "trap": {
    "bad": "the samples of rock and soil",
    "badNote": "They are the nearest noun before the phrase.",
    "good": "the three hypotheses",
    "goodNote": "Only hypotheses can \"compete\" and be \"tested.\""
   }
  },
  "passage": "R01-P3",
  "highlight": "these competing ideas"
 },
 {
  "id": "R01-P3-04",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Stated detail",
  "question": "According to paragraph 2, the scarcity of volatile substances in lunar rocks indicates that the Moon's material",
  "options": [
   "was once exposed to extreme heat",
   "originally contained large amounts of water",
   "came from the outer edge of the solar system",
   "formed slowly at low temperatures"
  ],
  "answer": 0,
  "explanation": "Volatile substances vaporize at low temperatures, so their absence implies the material was once subjected to intense heat.",
  "ex": {
   "hint": "\"depleted in volatile substances ... implying ... intense heat\" → exposed to extreme heat",
   "evidence": "Lunar rocks proved strikingly depleted in volatile substances, such as water, that vaporize at low temperatures, implying that the material had once been subjected to intense heat.",
   "keys": [
    "depleted in volatile substances",
    "subjected to intense heat"
   ],
   "check": "Find what the depletion is \"implying.\"",
   "why": "Volatile substances vaporize at low temperatures, so their absence implies the material was once subjected to intense heat.",
   "ws": [
    [
     "implying that",
     "introduces the conclusion drawn from the evidence"
    ],
    [
     "depleted",
     "same idea as \"scarcity\""
    ]
   ],
   "others": {
    "1": "Water is named as an example of what is missing, not of what was present.",
    "2": "The passage says nothing about the outer solar system.",
    "3": "Paragraph 2 says a slowly formed body would not have melted, the opposite idea."
   },
   "rule": "Find the sentence that answers the question, then pick the option that restates it in other words. Options using the passage's words with a changed meaning are traps.",
   "trap": {
    "bad": "formed slowly at low temperatures",
    "badNote": "\"Low temperatures\" and \"slowly\" both appear in paragraph 2.",
    "good": "was once exposed to extreme heat",
    "goodNote": "Read the clause after \"implying that.\""
   }
  },
  "passage": "R01-P3",
  "highlight": null
 },
 {
  "id": "R01-P3-05",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"scarcely\" in paragraph 2 is closest in meaning to",
  "options": [
   "quickly",
   "certainly",
   "hardly",
   "partly"
  ],
  "answer": 2,
  "explanation": "The paragraph argues that the Moon melted because it formed violently; a gentle formation would almost not have melted at all, so \"scarcely\" means hardly.",
  "ex": {
   "hint": "\"formed slowly and gently would scarcely have melted\" → would hardly have melted",
   "evidence": "A body that had formed slowly and gently would scarcely have melted so extensively.",
   "keys": [
    "would scarcely have melted"
   ],
   "check": "Decide whether the sentence is positive or negative about melting.",
   "why": "The paragraph argues that the Moon melted because it formed violently; a gentle formation would almost not have melted at all, so \"scarcely\" means hardly.",
   "ws": [
    [
     "slowly and gently",
     "conditions that would not cause melting"
    ]
   ],
   "others": {
    "0": "\"Quickly\" describes speed and does not fit the negative meaning.",
    "1": "\"Certainly\" reverses the meaning: it would say a gentle body surely melted.",
    "3": "\"Partly\" means to some degree; \"scarcely\" means almost not."
   },
   "rule": "Replace the word with each option and reread the sentence. The right choice keeps the meaning of the sentence, not just a related idea.",
   "trap": {
    "bad": "partly",
    "badNote": "\"Partly melted\" sounds close to \"melted less.\"",
    "good": "hardly",
    "goodNote": "\"Scarcely\" is a negative word, like \"hardly.\""
   }
  },
  "passage": "R01-P3",
  "highlight": "scarcely"
 },
 {
  "id": "R01-P3-06",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned in the passage as evidence relevant to the origin of the Moon?",
  "options": [
   "The size of the Moon's iron core",
   "Liquid water found beneath the lunar surface",
   "Ratios of oxygen isotopes",
   "The composition of the lunar highlands"
  ],
  "answer": 1,
  "explanation": "Water appears only as a substance the rocks lack; the passage never mentions water found under the surface.",
  "ex": {
   "hint": "Core ✓ (P3), isotopes ✓ (P3), highlands ✓ (P2); water = only as missing volatile",
   "evidence": "Lunar rocks proved strikingly depleted in volatile substances, such as water",
   "keys": [
    "depleted in volatile substances, such as water"
   ],
   "check": "Check every option against paragraphs 2 and 3.",
   "why": "Water appears only as a substance the rocks lack; the passage never mentions water found under the surface.",
   "ws": [
    [
     "depleted",
     "water is missing, not found"
    ]
   ],
   "others": {
    "0": "Paragraph 3 mentions \"the Moon's small iron core.\"",
    "2": "Paragraph 3 calls oxygen isotopes the most revealing finding.",
    "3": "Paragraph 2 says the highlands consist largely of anorthosite."
   },
   "rule": "Check each option against the passage. Three are stated; the one you cannot find, or that the passage contradicts, is the answer.",
   "trap": {
    "bad": "The size of the Moon's iron core",
    "badNote": "The core is used against other hypotheses, so it may not seem like evidence.",
    "good": "Liquid water beneath the surface",
    "goodNote": "The passage says water is lacking."
   }
  },
  "passage": "R01-P3",
  "highlight": null
 },
 {
  "id": "R01-P3-07",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that if the Moon had been captured by Earth, its oxygen isotope ratios would probably",
  "options": [
   "be the same as those of Earth's rocks",
   "have been erased during the capture",
   "match those of a Mars-sized impactor",
   "differ noticeably from those of Earth's rocks"
  ],
  "answer": 3,
  "explanation": "Isotope ratios vary between regions of the solar system, and a captured Moon would have formed elsewhere, so its ratios should differ from Earth's; that is why the observed similarity is a problem for capture.",
  "ex": {
   "hint": "Ratios differ across the solar system + capture = formed elsewhere → different ratios expected",
   "evidence": "This similarity posed a serious problem for the capture hypothesis",
   "keys": [
    "similarity posed a serious problem for the capture hypothesis"
   ],
   "check": "Combine two facts: ratios vary by region, and a captured Moon formed elsewhere.",
   "why": "Isotope ratios vary between regions of the solar system, and a captured Moon would have formed elsewhere, so its ratios should differ from Earth's; that is why the observed similarity is a problem for capture.",
   "ws": [
    [
     "vary measurably among meteorites from different regions",
     "material from elsewhere has different ratios"
    ],
    [
     "posed a serious problem",
     "the evidence contradicts capture"
    ]
   ],
   "others": {
    "0": "This is what was actually found, and it is a problem for capture, not what capture predicts.",
    "1": "The passage gives no reason to think a capture would erase isotope ratios.",
    "2": "The impactor belongs to the giant-impact hypothesis, not to capture."
   },
   "rule": "An inference is not written directly but must follow from what is written. Reject options that need outside knowledge or go further than the text.",
   "trap": {
    "bad": "be the same as those of Earth's rocks",
    "badNote": "It repeats the real finding from the same paragraph.",
    "good": "differ from Earth's ratios",
    "goodNote": "Ask what capture would predict, not what was found."
   }
  },
  "passage": "R01-P3",
  "highlight": null
 },
 {
  "id": "R01-P3-08",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"meager\" in paragraph 4 is closest in meaning to",
  "options": [
   "unusual",
   "dense",
   "ancient",
   "small"
  ],
  "answer": 3,
  "explanation": "The list repeats earlier evidence; paragraph 3 described the Moon's \"small iron core,\" and the impact drew on \"iron-poor\" material, so \"meager\" means small.",
  "ex": {
   "hint": "\"iron-poor layers\" + P3 \"small iron core\" → meager core = small",
   "evidence": "The model accounts elegantly for the Moon's meager core, its lack of volatiles, and its early molten state.",
   "keys": [
    "the Moon's meager core"
   ],
   "check": "Link this list back to the evidence given in paragraphs 2 and 3.",
   "why": "The list repeats earlier evidence; paragraph 3 described the Moon's \"small iron core,\" and the impact drew on \"iron-poor\" material, so \"meager\" means small.",
   "ws": [
    [
     "small iron core",
     "the same core described in paragraph 3"
    ],
    [
     "iron-poor",
     "explains why the core is small"
    ]
   ],
   "others": {
    "0": "\"Unusual\" is too general; the point is the core's size.",
    "1": "Density is not what the word describes; little iron would make the core small, not dense.",
    "2": "Age is not discussed in this sentence."
   },
   "rule": "Replace the word with each option and reread the sentence. The right choice keeps the meaning of the sentence, not just a related idea.",
   "trap": {
    "bad": "unusual",
    "badNote": "A small core is unusual, so the option seems to fit.",
    "good": "small",
    "goodNote": "Paragraph 3 says \"small iron core.\""
   }
  },
  "passage": "R01-P3",
  "highlight": "meager"
 },
 {
  "id": "R01-P3-09",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Tone & attitude",
  "question": "The author's attitude toward the giant-impact hypothesis can best be described as",
  "options": [
   "dismissive",
   "uncritically enthusiastic",
   "favorable but cautious",
   "indifferent"
  ],
  "answer": 2,
  "explanation": "The author praises the model as explaining the evidence \"elegantly\" but then points out that it still has difficulties, which is a favorable yet cautious view.",
  "ex": {
   "hint": "\"accounts elegantly\" (positive) + \"Nevertheless ... not without difficulties\" (caution)",
   "evidence": "The model accounts elegantly for the Moon's meager core, its lack of volatiles, and its early molten state. Nevertheless, it is not without difficulties.",
   "keys": [
    "accounts elegantly",
    "not without difficulties"
   ],
   "check": "Look for evaluative words about the model and any contrast word after them.",
   "why": "The author praises the model as explaining the evidence \"elegantly\" but then points out that it still has difficulties, which is a favorable yet cautious view.",
   "ws": [
    [
     "elegantly",
     "positive judgment"
    ],
    [
     "Nevertheless",
     "introduces a reservation"
    ]
   ],
   "others": {
    "0": "The author praises the model, so the view is not dismissive.",
    "1": "The author openly names a problem, so the praise is not uncritical.",
    "3": "Words like \"elegantly\" show the author does have an opinion."
   },
   "rule": "Look for evaluative words (adjectives, adverbs, contrast words) that show the author's feelings. Extreme options are usually wrong.",
   "trap": {
    "bad": "uncritically enthusiastic",
    "badNote": "\"Elegantly\" is strong praise.",
    "good": "favorable but cautious",
    "goodNote": "Praise + \"Nevertheless\" = balanced view."
   }
  },
  "passage": "R01-P3",
  "highlight": null
 },
 {
  "id": "R01-P3-10",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "the reasons the Apollo program ended in 1972",
   "further details of the original fission hypothesis",
   "proposed explanations for the isotopic similarity of Earth and the Moon",
   "the formation of the planet Mars"
  ],
  "answer": 2,
  "explanation": "The passage ends with an unsolved problem: why Earth and the Moon have nearly identical isotopes; the next paragraph would likely present proposed solutions.",
  "ex": {
   "hint": "Ends on a problem: isotopes \"harder, not easier, to explain\" → next: attempts to explain them",
   "evidence": "which makes the near-identical isotopic signatures of the two bodies harder, not easier, to explain",
   "keys": [
    "near-identical isotopic signatures",
    "harder, not easier, to explain"
   ],
   "check": "Read the final sentence and ask what question it leaves open.",
   "why": "The passage ends with an unsolved problem: why Earth and the Moon have nearly identical isotopes; the next paragraph would likely present proposed solutions.",
   "ws": [
    [
     "Nevertheless",
     "turns to the model's open problem"
    ],
    [
     "harder, not easier, to explain",
     "an unanswered question to be addressed next"
    ]
   ],
   "others": {
    "0": "The Apollo dates belong to paragraph 1; the passage has moved past them.",
    "1": "The fission hypothesis was already set aside in paragraph 3.",
    "3": "Mars is mentioned only to give the impactor's size."
   },
   "rule": "The last sentence of the passage usually points to the next topic. Pick the option that continues that final idea.",
   "trap": {
    "bad": "the formation of the planet Mars",
    "badNote": "Mars appears in the last paragraph.",
    "good": "explanations for the isotope puzzle",
    "goodNote": "The final sentence states an open problem."
   }
  },
  "passage": "R01-P3",
  "highlight": null
 },
 {
  "id": "R01-P4-01",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The technical problems of early transatlantic telephone service",
   "How radio waves from the galaxy were found and how their study slowly developed",
   "Why astronomers refused to accept the findings of engineers in the 1930s",
   "The design of the dish antennas used by modern radio telescopes"
  ],
  "answer": 1,
  "explanation": "Paragraphs 1-2 describe how Jansky detected the hiss from the Milky Way, and paragraphs 3-4 trace the slow path until radio astronomy flourished, so the option that covers both halves is the main idea.",
  "ex": {
   "hint": "Story runs from Jansky's hiss → slow follow-up → Reber → radio astronomy flourishes",
   "evidence": "Only after the Second World War, when radar research had left behind sensitive receivers and a generation of skilled engineers, did radio astronomy flourish",
   "keys": [
    "did radio astronomy flourish"
   ],
   "check": "Read the first sentence of each paragraph and ask what links all four.",
   "why": "Paragraphs 1-2 describe how Jansky detected the hiss from the Milky Way, and paragraphs 3-4 trace the slow path until radio astronomy flourished, so the option that covers both halves is the main idea.",
   "ws": [
    [
     "Only after",
     "the field grew late, after a long delay"
    ],
    [
     "kept the idea alive",
     "the story continues past Jansky"
    ]
   ],
   "others": {
    "0": "Too narrow: the telephone service is only the reason for Jansky's assignment in paragraph 1.",
    "2": "Not stated: astronomers lacked training in electronics; the passage never says they refused to accept the findings.",
    "3": "Reber's backyard dish is one detail; modern dish design is not discussed."
   },
   "rule": "A main-idea answer must cover the whole passage, not one paragraph. Reject options that are too narrow (one detail) or that add claims the passage never makes.",
   "trap": {
    "bad": "The technical problems of transatlantic telephone service",
    "badNote": "It is the first thing the passage mentions, so it feels like the topic.",
    "good": "Discovery of galactic radio waves and the slow rise of radio astronomy",
    "goodNote": "Three of the four paragraphs are about the hiss and what happened to the idea."
   }
  },
  "passage": "R01-P4",
  "highlight": null
 },
 {
  "id": "R01-P4-02",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"persistent\" in paragraph 1 is closest in meaning to",
  "options": [
   "loud",
   "continual",
   "mysterious",
   "recent"
  ],
  "answer": 1,
  "explanation": "The static was a problem that kept coming back on those frequencies, which is why the company wanted its sources found; \"continual\" carries that meaning.",
  "ex": {
   "hint": "persistent nuisance → a problem that keeps going on → continual",
   "evidence": "static was a persistent nuisance on the shortwave frequencies it planned to use",
   "keys": [
    "persistent nuisance"
   ],
   "check": "Put each option into the sentence and see which keeps the meaning.",
   "why": "The static was a problem that kept coming back on those frequencies, which is why the company wanted its sources found; \"continual\" carries that meaning.",
   "ws": [
    [
     "nuisance",
     "a lasting annoyance, not a one-time event"
    ],
    [
     "identify the sources of that static",
     "the problem was ongoing enough to study"
    ]
   ],
   "others": {
    "0": "Static can be loud, but \"persistent\" is about lasting, not volume.",
    "2": "The mystery comes later (the third kind of hiss); \"persistent\" says nothing about being unexplained.",
    "3": "Nothing in the sentence is about how new the static was."
   },
   "rule": "For vocabulary in context, replace the word with each option and choose the one that keeps the sentence's meaning; ignore options that only fit the general topic.",
   "trap": {
    "bad": "loud",
    "badNote": "Static is noise, so a word about volume seems to fit.",
    "good": "continual",
    "goodNote": "\"Persistent\" = lasting, going on and on."
   }
  },
  "passage": "R01-P4",
  "highlight": "persistent"
 },
 {
  "id": "R01-P4-03",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, why did Jansky build an antenna that could be rotated?",
  "options": [
   "To find out the direction from which each signal arrived",
   "To transmit telephone calls across the Atlantic Ocean",
   "To photograph distant regions of the Milky Way",
   "To prove that the Sun produces radio waves"
  ],
  "answer": 0,
  "explanation": "The passage says the antenna could be rotated \"to reveal the direction from which a signal arrived,\" which the option restates.",
  "ex": {
   "hint": "Look for \"to\" + purpose right after the antenna is described",
   "evidence": "which could be rotated in a full circle to reveal the direction from which a signal arrived",
   "keys": [
    "to reveal the direction"
   ],
   "check": "Scan paragraph 1 for the antenna and read the purpose phrase that follows it.",
   "why": "The passage says the antenna could be rotated \"to reveal the direction from which a signal arrived,\" which the option restates.",
   "ws": [
    [
     "to reveal",
     "states the purpose of the rotation"
    ],
    [
     "directional antenna",
     "built to tell directions apart"
    ]
   ],
   "others": {
    "1": "The company wanted telephone service, but the antenna was built to study static, not to carry calls.",
    "2": "Photographs belong to the astronomers in paragraph 3, not to Jansky's antenna.",
    "3": "Jansky only suspected the Sun at first and later ruled it out; proving it was never the aim."
   },
   "rule": "Stated-detail answers paraphrase one sentence of the passage. Find the key word (here \"rotated\") and read the words around it.",
   "trap": {
    "bad": "To transmit telephone calls across the Atlantic",
    "badNote": "The Atlantic telephone service is mentioned right before the antenna.",
    "good": "To find the direction of the signals",
    "goodNote": "\"to reveal the direction from which a signal arrived\""
   }
  },
  "passage": "R01-P4",
  "highlight": null
 },
 {
  "id": "R01-P4-04",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"readily\" in paragraph 2 is closest in meaning to",
  "options": [
   "partly",
   "eventually",
   "reluctantly",
   "easily"
  ],
  "answer": 3,
  "explanation": "Thunderstorm static was explained without difficulty, unlike the third kind, whose origin was uncertain; \"easily\" fits that contrast.",
  "ex": {
   "hint": "readily explained vs. \"of uncertain origin\" → easily",
   "evidence": "Two were readily explained: crashes from nearby thunderstorms and a weaker crackle from distant ones. The third was a faint, steady hiss of uncertain origin.",
   "keys": [
    "readily explained",
    "of uncertain origin"
   ],
   "check": "Notice the contrast between the first two kinds of static and the third.",
   "why": "Thunderstorm static was explained without difficulty, unlike the third kind, whose origin was uncertain; \"easily\" fits that contrast.",
   "ws": [
    [
     "The third",
     "sets up a contrast with the first two"
    ],
    [
     "uncertain origin",
     "the opposite of easily explained"
    ]
   ],
   "others": {
    "0": "\"Partly\" would mean the thunderstorm static was only half understood, but its sources are named fully.",
    "1": "\"Eventually\" means after a long time; the contrast is about ease, not timing.",
    "2": "\"Reluctantly\" describes unwillingness, which does not fit how a cause is explained."
   },
   "rule": "Use contrast clues: when a passage sets two things against each other, the unknown word is often the opposite of the word on the other side.",
   "trap": {
    "bad": "eventually",
    "badNote": "\"After months of recording\" makes a time word feel right.",
    "good": "easily",
    "goodNote": "The first two kinds were simple to explain; the third was not."
   }
  },
  "passage": "R01-P4",
  "highlight": "readily"
 },
 {
  "id": "R01-P4-05",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Reference",
  "question": "The word \"its\" in paragraph 2 refers to",
  "options": [
   "the Sun",
   "the day",
   "the thunderstorm static",
   "the faint hiss"
  ],
  "answer": 3,
  "explanation": "The sentence before says the hiss \"rose and fell,\" and the next sentence describes when its peak arrived, so \"its\" is the hiss.",
  "ex": {
   "hint": "its peak → what was rising and falling → the hiss",
   "evidence": "At first Jansky suspected the Sun, because the hiss rose and fell over roughly a day. Careful timing, however, showed that its peak arrived about four minutes earlier each day.",
   "keys": [
    "the hiss rose and fell",
    "its peak"
   ],
   "check": "Ask what had a peak: which noun in the sentence before was rising and falling?",
   "why": "The sentence before says the hiss \"rose and fell,\" and the next sentence describes when its peak arrived, so \"its\" is the hiss.",
   "ws": [
    [
     "rose and fell",
     "something with a peak"
    ],
    [
     "however",
     "the timing corrects the guess about the Sun"
    ]
   ],
   "others": {
    "0": "The Sun was Jansky's first guess about the source; the peak belongs to the signal being timed, not to the Sun.",
    "1": "The day is the time span, not the thing that peaks.",
    "2": "The thunderstorm static was already explained; the timing is about the third kind."
   },
   "rule": "For reference questions, go back to the nearest earlier noun that agrees in number and makes sense when you put it in place of the pronoun.",
   "trap": {
    "bad": "the Sun",
    "badNote": "\"the Sun\" is the nearest noun before \"its\".",
    "good": "the faint hiss",
    "goodNote": "Only the hiss \"rose and fell\" and could have a peak."
   }
  },
  "passage": "R01-P4",
  "highlight": "its peak"
 },
 {
  "id": "R01-P4-06",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 2 that a signal coming from the Sun would",
  "options": [
   "grow about four minutes stronger every day",
   "be strongest in the direction of Sagittarius",
   "repeat every solar day rather than every sidereal day",
   "be impossible to detect with a rotating antenna"
  ],
  "answer": 2,
  "explanation": "The hiss followed Earth's turn relative to the stars rather than to the Sun, which is why the Sun was ruled out; a solar signal would therefore keep to the ordinary solar day.",
  "ex": {
   "hint": "Sidereal day = relative to the stars, \"rather than to the Sun\" → a solar signal would follow the solar day",
   "evidence": "The cycle thus matched the sidereal day, the time Earth takes to turn once relative to the distant stars rather than to the Sun.",
   "keys": [
    "relative to the distant stars rather than to the Sun"
   ],
   "check": "Work out why a four-minute shift each day made Jansky drop the Sun as the source.",
   "why": "The hiss followed Earth's turn relative to the stars rather than to the Sun, which is why the Sun was ruled out; a solar signal would therefore keep to the ordinary solar day.",
   "ws": [
    [
     "rather than",
     "sets the stars against the Sun"
    ],
    [
     "At first Jansky suspected the Sun",
     "a guess that the timing later rejects"
    ]
   ],
   "others": {
    "0": "The four minutes describe when the peak came, not a change in strength.",
    "1": "Sagittarius is where the galactic hiss was strongest, not where the Sun's signal would be.",
    "3": "Nothing suggests the Sun's signal could not be detected; the antenna picked up many signals."
   },
   "rule": "An inference must follow from what is stated. Combine two facts the passage gives (here: the cycle followed the stars, not the Sun) and choose the option that must then be true.",
   "trap": {
    "bad": "be strongest in the direction of Sagittarius",
    "badNote": "Sagittarius is a striking detail in the same paragraph.",
    "good": "would follow the solar day",
    "goodNote": "\"relative to the distant stars rather than to the Sun\""
   }
  },
  "passage": "R01-P4",
  "highlight": null
 },
 {
  "id": "R01-P4-07",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as a reason that Jansky's discovery received little scientific follow-up?",
  "options": [
   "Bell Laboratories assigned him to other projects.",
   "Most astronomers lacked training in electronics.",
   "Leading astronomers believed his measurements were inaccurate.",
   "Money for a new field of research was hard to find."
  ],
  "answer": 2,
  "explanation": "Paragraph 3 gives three reasons (new assignment, lack of electronics expertise, scarce funding) but never says astronomers doubted the accuracy of Jansky's measurements.",
  "ex": {
   "hint": "Tick off each reason in paragraph 3; the one you cannot find is the answer",
   "evidence": "Bell Laboratories, satisfied that the hiss posed no serious threat to its service, moved Jansky on to other projects. Professional astronomers were trained to work with lenses and photographic plates, and few of them possessed the expertise in electronics needed to pursue the matter. The Great Depression, moreover, made funding for an untested field scarcer still.",
   "keys": [
    "moved Jansky on to other projects",
    "expertise in electronics",
    "made funding for an untested field scarcer"
   ],
   "check": "Find paragraph 3 and match each option to a sentence there.",
   "why": "Paragraph 3 gives three reasons (new assignment, lack of electronics expertise, scarce funding) but never says astronomers doubted the accuracy of Jansky's measurements.",
   "ws": [
    [
     "moreover",
     "adds one more reason to the list"
    ],
    [
     "few of them possessed",
     "lack of skill, not lack of belief"
    ]
   ],
   "others": {
    "0": "Stated: Bell Laboratories \"moved Jansky on to other projects.\"",
    "1": "Stated: few astronomers \"possessed the expertise in electronics.\"",
    "3": "Stated: the Great Depression made \"funding for an untested field scarcer still.\""
   },
   "rule": "In NOT/EXCEPT questions, three options are in the passage; check each one against the text and choose the one that is missing or contradicted.",
   "trap": {
    "bad": "Most astronomers lacked training in electronics",
    "badNote": "It sounds like a criticism, so it seems like something the passage would not say.",
    "good": "Doubts about accuracy are never mentioned",
    "goodNote": "The passage blames skills, jobs and money, not disbelief."
   }
  },
  "passage": "R01-P4",
  "highlight": null
 },
 {
  "id": "R01-P4-08",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention the Great Depression in paragraph 3?",
  "options": [
   "To explain why Bell Laboratories hired Jansky",
   "To show that radio static grew worse during the 1930s",
   "To suggest that Jansky's antenna was cheap to build",
   "To give one more reason that the new field developed slowly"
  ],
  "answer": 3,
  "explanation": "The paragraph explains why the discovery led to little follow-up, and the Depression is added with \"moreover\" as another obstacle: there was even less money for an untested field.",
  "ex": {
   "hint": "\"moreover\" + \"made funding ... scarcer still\" → an extra reason for slow progress",
   "evidence": "The Great Depression, moreover, made funding for an untested field scarcer still.",
   "keys": [
    "moreover",
    "scarcer still"
   ],
   "check": "Ask what job the sentence does in the paragraph's list of reasons.",
   "why": "The paragraph explains why the discovery led to little follow-up, and the Depression is added with \"moreover\" as another obstacle: there was even less money for an untested field.",
   "ws": [
    [
     "moreover",
     "adds to the previous reasons"
    ],
    [
     "remarkably little scientific follow-up",
     "the point the reasons support"
    ]
   ],
   "others": {
    "0": "Jansky was already working at Bell Laboratories; the Depression is not linked to his hiring.",
    "1": "Static is not said to change over the decade.",
    "2": "The cost of the antenna is never discussed; the money point is about research funding."
   },
   "rule": "For author's-purpose questions, look at the role of the detail in its paragraph (example, contrast, extra reason) rather than at what the detail says by itself.",
   "trap": {
    "bad": "To suggest that the antenna was cheap",
    "badNote": "Money words (\"funding\") make a cost answer tempting.",
    "good": "Another reason the field grew slowly",
    "goodNote": "It joins the list of obstacles with \"moreover\"."
   }
  },
  "passage": "R01-P4",
  "highlight": null
 },
 {
  "id": "R01-P4-09",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Tone & attitude",
  "question": "The author's attitude toward Grote Reber's work can best be described as",
  "options": [
   "skeptical",
   "indifferent",
   "disapproving",
   "appreciative"
  ],
  "answer": 3,
  "explanation": "The author credits Reber with keeping the idea alive, stresses that he paid for the dish himself and notes that he confirmed Jansky's findings, all of which shows appreciation.",
  "ex": {
   "hint": "\"kept the idea alive\" + \"at his own expense\" → praise",
   "evidence": "The person who kept the idea alive was Grote Reber, a radio engineer and amateur enthusiast in Illinois. In 1937, largely at his own expense, Reber built a parabolic dish antenna in his backyard",
   "keys": [
    "kept the idea alive",
    "largely at his own expense"
   ],
   "check": "Look for the words the author chooses to describe Reber and what he achieved.",
   "why": "The author credits Reber with keeping the idea alive, stresses that he paid for the dish himself and notes that he confirmed Jansky's findings, all of which shows appreciation.",
   "ws": [
    [
     "kept the idea alive",
     "gives Reber credit"
    ],
    [
     "confirmed Jansky's findings",
     "presents his work as successful"
    ]
   ],
   "others": {
    "0": "The author never questions Reber's results; they are said to confirm Jansky's.",
    "1": "A whole paragraph praising his role is not indifferent.",
    "2": "The neighbors were baffled, but the author does not criticize Reber."
   },
   "rule": "Tone answers come from the author's word choice. Positive words about effort and results point to approval; a character in the passage (the neighbors) is not the author.",
   "trap": {
    "bad": "skeptical",
    "badNote": "The neighbors were \"baffled,\" which sounds doubtful.",
    "good": "appreciative",
    "goodNote": "The author credits Reber with keeping the idea alive."
   }
  },
  "passage": "R01-P4",
  "highlight": null
 },
 {
  "id": "R01-P4-10",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "objects in space that were first detected by radio telescopes",
   "Jansky's later work on telephone equipment",
   "the reactions of Reber's neighbors to his dish",
   "the use of photographic plates by optical astronomers"
  ],
  "answer": 0,
  "explanation": "The passage ends by saying postwar radio instruments began revealing objects no optical telescope had shown, so the next paragraph would naturally describe those objects.",
  "ex": {
   "hint": "Last sentence: postwar instruments \"began to reveal objects\" → next: those objects",
   "evidence": "the large instruments of the postwar years soon began to reveal objects that no optical telescope had ever shown",
   "keys": [
    "began to reveal objects"
   ],
   "check": "Read the final sentence closely; it usually points to what comes next.",
   "why": "The passage ends by saying postwar radio instruments began revealing objects no optical telescope had shown, so the next paragraph would naturally describe those objects.",
   "ws": [
    [
     "soon began to reveal",
     "opens a new topic that is not yet developed"
    ],
    [
     "no optical telescope had ever shown",
     "promises new discoveries"
    ]
   ],
   "others": {
    "1": "Jansky's later projects are mentioned once in paragraph 3; the passage has moved past him.",
    "2": "The neighbors are a passing detail that the passage has already left behind.",
    "3": "Photographic plates appear in paragraph 3 only to explain the astronomers' training."
   },
   "rule": "For following-topic questions, use the last sentence of the passage: the next paragraph continues the newest idea, not an old detail.",
   "trap": {
    "bad": "the reactions of Reber's neighbors",
    "badNote": "Reber is the last person named in the passage.",
    "good": "objects revealed by radio telescopes",
    "goodNote": "The final clause introduces them without explaining them."
   }
  },
  "passage": "R01-P4",
  "highlight": null
 },
 {
  "id": "R01-P5-01",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Main idea",
  "question": "What is the main topic of the passage?",
  "options": [
   "How an unexplained signal became evidence about the origin of the universe",
   "The difficulties of designing antennas for satellite communication",
   "The rivalry between Bell Laboratories and Princeton University",
   "The reasons that the steady-state theory was first proposed"
  ],
  "answer": 0,
  "explanation": "The passage traces a puzzling hiss in the antenna, its explanation as radiation left from a hot early universe and its role in supporting the Big Bang, which the option sums up.",
  "ex": {
   "hint": "Noise nobody could remove → explained by the Princeton group → support for the Big Bang",
   "evidence": "Consequently, the discovery is widely regarded as having tipped the balance decisively in favor of the Big Bang.",
   "keys": [
    "tipped the balance decisively in favor of the Big Bang"
   ],
   "check": "Follow the thread through all four paragraphs: puzzle, explanation, importance.",
   "why": "The passage traces a puzzling hiss in the antenna, its explanation as radiation left from a hot early universe and its role in supporting the Big Bang, which the option sums up.",
   "ws": [
    [
     "That proviso proved troublesome",
     "the puzzle begins"
    ],
    [
     "The implications were profound",
     "the result matters for cosmology"
    ]
   ],
   "others": {
    "1": "The antenna's original purpose is a background detail in paragraph 1.",
    "2": "The two groups published companion papers; the passage describes no rivalry.",
    "3": "The steady-state theory is mentioned only as the rival the discovery weakened."
   },
   "rule": "The main idea links the beginning and the end of a passage; an option that fits one paragraph or one sentence is too narrow.",
   "trap": {
    "bad": "The rivalry between Bell Laboratories and Princeton",
    "badNote": "\"Scooped\" sounds like a competition.",
    "good": "An unexplained signal that supported the Big Bang",
    "goodNote": "Puzzle in paragraph 2, meaning in paragraphs 3-4."
   }
  },
  "passage": "R01-P5",
  "highlight": null
 },
 {
  "id": "R01-P5-02",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"serendipity\" in paragraph 1 is closest in meaning to",
  "options": [
   "careful planning",
   "costly equipment",
   "fortunate accident",
   "public attention"
  ],
  "answer": 2,
  "explanation": "Penzias and Wilson found the background while trying to get rid of noise, so the discovery owed much to a lucky accident, which is what \"serendipity\" means.",
  "ex": {
   "hint": "serendipity → a lucky find you were not looking for (cf. \"seeking merely to eliminate an annoying source of error\")",
   "evidence": "Few discoveries in modern cosmology owe as much to serendipity as the detection of the cosmic microwave background.",
   "keys": [
    "serendipity"
   ],
   "check": "Check how the discovery actually happened later in the passage: was it planned?",
   "why": "Penzias and Wilson found the background while trying to get rid of noise, so the discovery owed much to a lucky accident, which is what \"serendipity\" means.",
   "ws": [
    [
     "Few discoveries ... owe as much to",
     "the word names the cause of the discovery"
    ],
    [
     "unexpected quarter",
     "the answer came from outside their plans"
    ]
   ],
   "others": {
    "0": "Careful planning is the opposite: they were not looking for the background at all.",
    "1": "The antenna was large, but \"serendipity\" is not about cost.",
    "3": "Fame came later; the word explains how the discovery happened, not how people reacted."
   },
   "rule": "When a word is hard, read on: the rest of the passage often illustrates it (here, an accidental discovery).",
   "trap": {
    "bad": "careful planning",
    "badNote": "Scientists usually plan, and the pair \"set out\" to do something.",
    "good": "fortunate accident",
    "goodNote": "They found it while trying to remove an error."
   }
  },
  "passage": "R01-P5",
  "highlight": "serendipity"
 },
 {
  "id": "R01-P5-03",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, the horn antenna had originally been built to",
  "options": [
   "search for radiation left over from the early universe",
   "carry out experiments in satellite communication",
   "study radio emission from the Milky Way",
   "measure interference from nearby cities"
  ],
  "answer": 1,
  "explanation": "Paragraph 1 states that the antenna \"had originally been constructed for experiments in satellite communication.\"",
  "ex": {
   "hint": "\"originally been constructed for\" → the answer follows",
   "evidence": "a large horn-shaped antenna that had originally been constructed for experiments in satellite communication",
   "keys": [
    "originally been constructed for experiments in satellite communication"
   ],
   "check": "Scan paragraph 1 for \"originally.\"",
   "why": "Paragraph 1 states that the antenna \"had originally been constructed for experiments in satellite communication.\"",
   "ws": [
    [
     "originally",
     "signals its first purpose, before the astronomers used it"
    ]
   ],
   "others": {
    "0": "That was the goal of Dicke's own receiver at Princeton, not of the horn antenna.",
    "2": "The Milky Way was a possible noise source the pair ruled out, not the antenna's original purpose.",
    "3": "New York City was ruled out as a noise source; the antenna was not built to measure it."
   },
   "rule": "In detail questions, watch for options that mix up two people or two instruments in the passage.",
   "trap": {
    "bad": "search for radiation left over from the early universe",
    "badNote": "It is the famous result, and a receiver was built for it.",
    "good": "satellite communication experiments",
    "goodNote": "\"originally been constructed for experiments in satellite communication\""
   }
  },
  "passage": "R01-P5",
  "highlight": null
 },
 {
  "id": "R01-P5-04",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Reference",
  "question": "The word \"it\" in paragraph 2 refers to",
  "options": [
   "the antenna",
   "the body",
   "the signal",
   "the season"
  ],
  "answer": 2,
  "explanation": "Both clauses describe the same thing: the signal was uniform in every direction, and it did not change with the time of day or the season.",
  "ex": {
   "hint": "\"The signal was ... uniform ..., and it did not vary\" → same subject",
   "evidence": "The signal was essentially uniform in every direction, and it did not vary with the time of day or the season",
   "keys": [
    "The signal was",
    "it did not vary"
   ],
   "check": "Find the subject of the first half of the sentence joined by \"and.\"",
   "why": "Both clauses describe the same thing: the signal was uniform in every direction, and it did not change with the time of day or the season.",
   "ws": [
    [
     "and",
     "joins two statements about the same subject"
    ],
    [
     "did not vary",
     "describes a measured quantity"
    ]
   ],
   "others": {
    "0": "The antenna was pointed in many directions; it is the signal that did not vary.",
    "1": "\"A body\" is in the previous sentence only as a comparison for the temperature.",
    "3": "The season is what the signal did not vary with; it cannot vary with itself."
   },
   "rule": "A pronoun after \"and\" in a compound sentence usually repeats the subject of the first clause; check by putting the noun in its place.",
   "trap": {
    "bad": "the antenna",
    "badNote": "The antenna is the main object in the paragraph.",
    "good": "the signal",
    "goodNote": "\"The signal was uniform ... and it did not vary\""
   }
  },
  "passage": "R01-P5",
  "highlight": "it did not vary"
 },
 {
  "id": "R01-P5-05",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Organization & location",
  "question": "Where in the passage does the author describe the steps taken to rule out a fault in the equipment?",
  "options": [
   "Paragraph 1",
   "Paragraph 2",
   "Paragraph 3",
   "Paragraph 4"
  ],
  "answer": 1,
  "explanation": "Paragraph 2 says the pair, suspecting a defect, inspected connections and components and even removed the pigeons and their droppings.",
  "ex": {
   "hint": "\"Suspecting a defect in their equipment\" → paragraph 2",
   "evidence": "Suspecting a defect in their equipment, they methodically inspected connections and components.",
   "keys": [
    "Suspecting a defect in their equipment",
    "methodically inspected"
   ],
   "check": "Look for the words \"defect\" or \"equipment\" and the actions that follow.",
   "why": "Paragraph 2 says the pair, suspecting a defect, inspected connections and components and even removed the pigeons and their droppings.",
   "ws": [
    [
     "Suspecting a defect",
     "introduces the checks"
    ],
    [
     "They even evicted",
     "the last, most unusual step"
    ]
   ],
   "others": {
    "0": "Paragraph 1 says noise sources had to be identified, but it describes no checks.",
    "2": "Paragraph 3 gives the Princeton explanation, not the equipment checks.",
    "3": "Paragraph 4 is about the meaning of the discovery and the Nobel Prize."
   },
   "rule": "For location questions, match the idea in the question with key words in each paragraph; paraphrases (fault = defect) are common.",
   "trap": {
    "bad": "Paragraph 1",
    "badNote": "It mentions \"every source of noise within the apparatus.\"",
    "good": "Paragraph 2",
    "goodNote": "The actual inspections and the pigeons are there."
   }
  },
  "passage": "R01-P5",
  "highlight": null
 },
 {
  "id": "R01-P5-06",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as a possible source of the noise that Penzias and Wilson considered?",
  "options": [
   "The Sun",
   "Signals from orbiting satellites",
   "Their own equipment",
   "The Milky Way"
  ],
  "answer": 1,
  "explanation": "Paragraph 2 names the Sun, New York City, the Milky Way and the equipment; satellites appear only in paragraph 1 as the antenna's original use, never as a suspected source.",
  "ex": {
   "hint": "Sun, New York City, Milky Way, equipment, pigeons are named; satellites are not",
   "evidence": "which ruled out the Sun, nearby New York City and, as far as they could tell, the Milky Way. Suspecting a defect in their equipment, they methodically inspected connections and components.",
   "keys": [
    "ruled out the Sun",
    "the Milky Way",
    "a defect in their equipment"
   ],
   "check": "List every source paragraph 2 names, then compare with the options.",
   "why": "Paragraph 2 names the Sun, New York City, the Milky Way and the equipment; satellites appear only in paragraph 1 as the antenna's original use, never as a suspected source.",
   "ws": [
    [
     "ruled out",
     "introduces sources that were considered"
    ],
    [
     "Suspecting",
     "one more possible cause"
    ]
   ],
   "others": {
    "0": "Stated: the pattern of the signal \"ruled out the Sun.\"",
    "2": "Stated: they suspected \"a defect in their equipment.\"",
    "3": "Stated: they ruled out the Milky Way \"as far as they could tell.\""
   },
   "rule": "In NOT questions, a word that appears elsewhere in the passage (here, satellites) can still be the answer if it is not mentioned in the role the question asks about.",
   "trap": {
    "bad": "Signals from orbiting satellites seem mentioned",
    "badNote": "\"Satellite\" appears in paragraph 1.",
    "good": "Satellites were never a suspected source",
    "goodNote": "They are named only as the antenna's original purpose."
   }
  },
  "passage": "R01-P5",
  "highlight": null
 },
 {
  "id": "R01-P5-07",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"feeble\" in paragraph 3 is closest in meaning to",
  "options": [
   "ancient",
   "steady",
   "hidden",
   "weak"
  ],
  "answer": 3,
  "explanation": "The radiation had cooled to a temperature barely above absolute zero and showed up only as a faint hiss, so \"feeble\" means weak.",
  "ex": {
   "hint": "feeble radiation = the faint hiss from paragraph 2 → weak",
   "evidence": "it should still be bathed in feeble radiation left over from that era, cooled by cosmic expansion to a temperature barely above absolute zero",
   "keys": [
    "feeble radiation",
    "barely above absolute zero"
   ],
   "check": "Connect the word to the faint hiss that the antenna picked up.",
   "why": "The radiation had cooled to a temperature barely above absolute zero and showed up only as a faint hiss, so \"feeble\" means weak.",
   "ws": [
    [
     "barely above absolute zero",
     "very little energy left"
    ],
    [
     "faint residual hiss",
     "the same radiation, described in paragraph 2"
    ]
   ],
   "others": {
    "0": "The radiation is old (\"left over from that era\"), but that idea is expressed by other words, not by \"feeble.\"",
    "1": "The signal was steady, but \"feeble\" describes strength, not constancy.",
    "2": "It was hard to explain, not hidden; the antenna recorded it everywhere."
   },
   "rule": "Watch for options that are true of the thing described but are not the meaning of the word itself.",
   "trap": {
    "bad": "ancient",
    "badNote": "The radiation is \"left over from that era,\" so an age word seems to fit.",
    "good": "weak",
    "goodNote": "It is faint and barely above absolute zero."
   }
  },
  "passage": "R01-P5",
  "highlight": "feeble"
 },
 {
  "id": "R01-P5-08",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that when Dicke said his team had been scooped, he meant that",
  "options": [
   "the Bell Labs pair had detected the radiation his group hoped to find",
   "the Bell Labs signal was caused by faulty equipment",
   "his group's receiver had already found the relic glow",
   "the steady-state theory had finally been proved correct"
  ],
  "answer": 0,
  "explanation": "Dicke's team was still building a receiver to look for the relic radiation when it learned that the Bell Labs antenna was already recording a hiss everywhere; being scooped means someone else got there first.",
  "ex": {
   "hint": "building its own receiver to search for this relic glow + \"scooped\" → someone else found it first",
   "evidence": "Dicke's team was already building its own receiver to search for this relic glow. When word of the Bell Labs puzzle reached Princeton, Dicke reportedly told his colleagues that they had been scooped.",
   "keys": [
    "already building its own receiver",
    "they had been scooped"
   ],
   "check": "Combine what Dicke's team was doing with what it heard from Bell Labs.",
   "why": "Dicke's team was still building a receiver to look for the relic radiation when it learned that the Bell Labs antenna was already recording a hiss everywhere; being scooped means someone else got there first.",
   "ws": [
    [
     "already building",
     "their search had not finished"
    ],
    [
     "scooped",
     "beaten to a result by others"
    ]
   ],
   "others": {
    "1": "Dicke's group explained the signal as real cosmic radiation, not an equipment fault.",
    "2": "Their receiver was still being built, so it had not found anything yet.",
    "3": "The discovery weakened the steady-state theory; it did not prove it."
   },
   "rule": "Inferences combine two stated facts. Do not choose an option that contradicts the passage (the receiver was still being built when the news came).",
   "trap": {
    "bad": "his group's receiver had already found the relic glow",
    "badNote": "\"already\" appears in the sentence about the receiver.",
    "good": "The Bell Labs pair found it first",
    "goodNote": "The team was still building its receiver when the news came."
   }
  },
  "passage": "R01-P5",
  "highlight": null
 },
 {
  "id": "R01-P5-09",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention that Penzias and Wilson \"had been seeking merely to eliminate an annoying source of error\"?",
  "options": [
   "To stress that their important discovery was unintended",
   "To criticize them for failing to understand their data",
   "To explain why they shared the prize with the Princeton group",
   "To show that their antenna had been poorly designed"
  ],
  "answer": 0,
  "explanation": "The clause sets a modest aim (removing an error) against a Nobel Prize, stressing that the discovery happened by chance, which echoes the \"serendipity\" of paragraph 1.",
  "ex": {
   "hint": "\"merely\" + Nobel Prize in the same sentence → contrast: small goal, huge result",
   "evidence": "Penzias and Wilson, who had been seeking merely to eliminate an annoying source of error, shared the Nobel Prize in Physics in 1978.",
   "keys": [
    "seeking merely to eliminate an annoying source of error",
    "shared the Nobel Prize"
   ],
   "check": "Notice the word \"merely\" and what it is set against in the same sentence.",
   "why": "The clause sets a modest aim (removing an error) against a Nobel Prize, stressing that the discovery happened by chance, which echoes the \"serendipity\" of paragraph 1.",
   "ws": [
    [
     "merely",
     "makes the original goal sound small"
    ],
    [
     "serendipity",
     "the opening idea the clause returns to"
    ]
   ],
   "others": {
    "1": "The tone is not critical; the clause highlights luck, not failure.",
    "2": "The passage does not say the prize was shared with Princeton.",
    "3": "Paragraph 1 says the antenna was exceptionally well suited to the work."
   },
   "rule": "When an author adds a detail with a limiting word such as \"merely\" or \"only,\" it usually sets up a contrast with a much bigger result.",
   "trap": {
    "bad": "To criticize them for failing to understand their data",
    "badNote": "They did need help from Princeton to explain the hiss.",
    "good": "Their great discovery was accidental",
    "goodNote": "small goal (\"merely\") vs. Nobel Prize"
   }
  },
  "passage": "R01-P5",
  "highlight": null
 },
 {
  "id": "R01-P5-10",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "the construction of the original horn antenna",
   "the early career of Robert Dicke",
   "arguments in favor of the steady-state theory",
   "slight irregularities in the background found by later instruments"
  ],
  "answer": 3,
  "explanation": "The passage ends by announcing that more sensitive instruments would show the background is not perfectly uniform, so the next paragraph would naturally describe those irregularities.",
  "ex": {
   "hint": "Last sentence: \"not perfectly uniform after all\" → next: those small variations",
   "evidence": "Investigations conducted with far more sensitive instruments, however, would eventually reveal that the background is not perfectly uniform after all.",
   "keys": [
    "not perfectly uniform after all"
   ],
   "check": "Read the final sentence and ask what new idea it introduces but does not explain.",
   "why": "The passage ends by announcing that more sensitive instruments would show the background is not perfectly uniform, so the next paragraph would naturally describe those irregularities.",
   "ws": [
    [
     "however",
     "turns to a new finding"
    ],
    [
     "would eventually reveal",
     "points to later work not yet described"
    ]
   ],
   "others": {
    "0": "The antenna's construction was covered briefly in paragraph 1; the passage has moved on.",
    "1": "Dicke appears only in paragraph 3, and his career is not the thread the passage ends on.",
    "2": "The steady-state theory was presented as the loser; the passage would not turn to support it."
   },
   "rule": "The next paragraph develops the newest idea in the last sentence; reject options about details the passage has already finished with.",
   "trap": {
    "bad": "arguments in favor of the steady-state theory",
    "badNote": "It is the last theory named before the final sentence.",
    "good": "irregularities in the background",
    "goodNote": "\"not perfectly uniform after all\""
   }
  },
  "passage": "R01-P5",
  "highlight": null
 }
];
const lrGroups = {
 "L01-B1": {
  "intro": "Questions 31 through 34. Listen to a conversation between a student and a professor.",
  "lines": [
   [
    "M",
    "Professor Lang, do you have a minute? It's about the night lab at the campus observatory."
   ],
   [
    "W",
    "Sure, Kevin. You were measuring the brightness of that variable star, weren't you? How did it go?"
   ],
   [
    "M",
    "Not very well. I set up the telescope and took images for the first hour, but then clouds started rolling in from the west."
   ],
   [
    "W",
    "That happens a lot in the fall. Did you get any usable images at all?"
   ],
   [
    "M",
    "About twenty. But in the later ones the star looks dimmer, and I'm not sure if the star really faded or if it's just the clouds."
   ],
   [
    "W",
    "That's exactly the right question to ask. Thin clouds block some of the light, so a star can look fainter even when it hasn't changed at all."
   ],
   [
    "M",
    "So is there any way to tell the difference?"
   ],
   [
    "W",
    "Well, did you measure the comparison stars in the same images? The ones whose brightness stays the same?"
   ],
   [
    "M",
    "I did. Now that I think about it, they got dimmer too."
   ],
   [
    "W",
    "Then the clouds are probably to blame. If the comparison stars drop by the same amount, the variable star itself didn't change."
   ],
   [
    "M",
    "So my data from the second half of the night is pretty much useless."
   ],
   [
    "W",
    "I wouldn't throw it away, but you can't rely on it either. The lab report isn't due for two weeks, so there's still time."
   ],
   [
    "M",
    "Should I just write the report with the images from the first hour, then?"
   ],
   [
    "W",
    "One hour isn't enough to show how the star changes. Sign up for another night on the observatory schedule, and check the weather forecast before you go."
   ],
   [
    "M",
    "OK. I'll put my name down for Thursday night, if it's still open."
   ]
  ],
  "audio": "audio/l01/B1.mp3",
  "voice": null
 },
 "L01-B2": {
  "intro": "Questions 35 through 38. Listen to a conversation between two students.",
  "lines": [
   [
    "W",
    "Hey, Marcus. Did you see the flyer about volunteering at the campus planetarium?"
   ],
   [
    "M",
    "The one on the bulletin board outside the physics building? I saw it, but I didn't read the details."
   ],
   [
    "W",
    "They need students to help with the public shows on Friday nights. Mostly greeting visitors and answering questions before the show starts."
   ],
   [
    "M",
    "Do you have to know a lot about astronomy? I've only taken the introductory course."
   ],
   [
    "W",
    "No, they give you a two-hour training session first. And volunteers get to attend the special shows for free."
   ],
   [
    "M",
    "That sounds great, actually. I've been looking for something to do on Friday nights besides homework."
   ],
   [
    "W",
    "There's something else I wanted to ask you. We're both here for the summer session, right? The Perseid meteor shower peaks in the middle of August."
   ],
   [
    "M",
    "I've heard of it. Isn't that the one caused by dust from a comet?"
   ],
   [
    "W",
    "Right. Earth passes through the trail of debris left by Comet Swift-Tuttle. But you can't see much from campus. The city lights wash out all but the brightest meteors."
   ],
   [
    "M",
    "So where would we go?"
   ],
   [
    "W",
    "My cousin says the state park about an hour north of here is really dark. And the best time to watch is after midnight, when our side of Earth faces into the stream of dust."
   ],
   [
    "M",
    "After midnight? I'm not exactly a night owl, but I suppose I could take a nap first. I'd hate to miss it."
   ],
   [
    "W",
    "Good. Bring a blanket and something warm. It gets cold out there, even in August."
   ],
   [
    "M",
    "Will do. First, though, let's go sign up for the planetarium. The volunteer office closes at five today."
   ]
  ],
  "audio": "audio/l01/B2.mp3",
  "voice": null
 },
 "L01-C1": {
  "intro": "Questions 39 through 42. Listen to part of a lecture in an astronomy class.",
  "lines": [
   [
    "P",
    "Today I want to talk about a question students still ask me every semester: what happened to Pluto? For seventy-six years after its discovery in nineteen thirty, Pluto was called the ninth planet. Then, in two thousand six, it was reclassified as a dwarf planet."
   ],
   [
    "P",
    "Now, this change didn't happen because Pluto itself changed. It happened because astronomers kept finding objects like it. Beginning in the nineteen nineties, telescopes revealed more and more icy bodies orbiting in the same distant region beyond Neptune, a region we call the Kuiper Belt."
   ],
   [
    "P",
    "The real turning point came in two thousand five, with the discovery of an object later named Eris. Eris turned out to be about the same size as Pluto, and actually somewhat more massive. So astronomers faced a choice. Either Eris was the tenth planet, or the definition of a planet had to be rewritten."
   ],
   [
    "P",
    "In two thousand six, the International Astronomical Union, the organization responsible for naming and classifying objects in space, met in Prague and voted on an official definition. Under that definition, a planet must meet three criteria. First, it must orbit the Sun. Second, it must have enough mass for its own gravity to pull it into a nearly round shape. And third, it must have cleared the neighborhood around its orbit."
   ],
   [
    "P",
    "Pluto passes the first two tests easily. It orbits the Sun, and it's round. The problem is the third test. Clearing the neighborhood means that a planet is so dominant gravitationally that it has swept up or scattered most of the smaller objects near its path. Earth and Jupiter have done this. Pluto has not. It shares its part of the solar system with thousands of other Kuiper Belt objects."
   ],
   [
    "P",
    "So the union created a new category, the dwarf planet, for bodies that meet the first two criteria but not the third. Pluto and Eris both went into that category. I should add that not every astronomer was happy with the decision, and some still argue that the third criterion is too vague. But for now, it remains the official definition."
   ]
  ],
  "audio": "audio/l01/C1.mp3",
  "voice": "W"
 },
 "L01-C2": {
  "intro": "Questions 43 through 46. Listen to a talk given by a guide at a science museum.",
  "lines": [
   [
    "P",
    "Welcome to the meteorite hall. Everything you see in these cases fell to Earth from space, and today I'd like to explain how scientists sort meteorites into groups and how you can tell a real one from an ordinary rock."
   ],
   [
    "P",
    "Meteorites are divided into three main types. The most common by far are stony meteorites, which are made mostly of silicate minerals, much like the rocks in Earth's crust. Next are iron meteorites, which consist mainly of iron mixed with nickel. And the rarest are stony-iron meteorites, which, as the name suggests, contain a mixture of metal and rock."
   ],
   [
    "P",
    "Take a look at the large specimen in the center case. It's an iron meteorite, and it's much heavier than a rock of the same size. If you cut one open and polish the surface, you'll see a crisscross pattern of metal crystals. That pattern forms only when molten metal cools extremely slowly, over millions of years, so it's a sign that the metal cooled deep inside an object in space."
   ],
   [
    "P",
    "Now, notice the thin black coating on the stony meteorite next to it. That's called a fusion crust. As a meteorite plunges through the atmosphere, the air in front of it is squeezed and heated so intensely that the outer surface melts. The melted layer then cools into a dark, glassy skin that's usually only about a millimeter thick."
   ],
   [
    "P",
    "People bring rocks to the museum all the time, hoping they've found a meteorite. Most of them haven't. So here are a few quick checks. A meteorite is usually heavy for its size, and because most meteorites contain some iron metal, a magnet will often stick to them. A fresh one should also have a fusion crust. On the other hand, if a rock is full of small holes, like a sponge, it's almost certainly not a meteorite. Those holes usually mean it's volcanic rock, or slag left over from making metal."
   ],
   [
    "P",
    "If you think you've found one, please don't clean it or try to break it open. Bring it to the information desk at the entrance, and our staff can arrange for a specialist to examine it."
   ]
  ],
  "audio": "audio/l01/C2.mp3",
  "voice": "M"
 },
 "L01-C3": {
  "intro": "Questions 47 through 50. Listen to part of a lecture in an astronomy class.",
  "lines": [
   [
    "P",
    "Last week we talked about how telescopes on the ground work. Today I want to turn to one of the most famous telescopes ever built, the Hubble Space Telescope, and to a story that began as an embarrassment and ended as a triumph."
   ],
   [
    "P",
    "First, why put a telescope in space at all? The main reason is the atmosphere. The air above us is always moving, and that turbulence blurs starlight. It's the reason stars appear to twinkle. The atmosphere also absorbs much of the ultraviolet and infrared light coming from space, so some kinds of light simply never reach the ground. A telescope in orbit, above the air, avoids both problems."
   ],
   [
    "P",
    "Hubble was carried into orbit by the space shuttle Discovery in April of nineteen ninety. Expectations were enormous. But within weeks, engineers noticed that the first images were fuzzy. Stars that should have appeared as sharp points were surrounded by a hazy glow."
   ],
   [
    "P",
    "The cause was eventually traced to the telescope's main mirror. It had been ground to the wrong shape. The error was tiny, a small fraction of the width of a human hair at the mirror's edge, but in optics, a tiny error is enough to spoil an image. Light striking the edge of the mirror came to a focus at a slightly different point than light striking the center."
   ],
   [
    "P",
    "Replacing the mirror in orbit was impossible. So the engineers did something clever instead. Because they knew exactly how the mirror was wrong, they could design corrective optics, essentially a pair of eyeglasses for the telescope. In December of nineteen ninety-three, astronauts on the space shuttle Endeavour flew the first servicing mission. Over five spacewalks, they installed the corrective device and replaced the main camera with a new one that had the correction built in."
   ],
   [
    "P",
    "The results were stunning. The first images after the repair were as sharp as the designers had originally promised. Frankly, I think the repair mission deserves as much credit as the telescope itself. It proved that a spacecraft in orbit could be visited, fixed and upgraded, and that's a big part of why Hubble has kept working for more than three decades."
   ]
  ],
  "audio": "audio/l01/C3.mp3",
  "voice": "W"
 }
};
const lrPassages = {
 "R01-P1": {
  "title": "Sunspots and the solar cycle",
  "paragraphs": [
   "Sunspots are dark patches that appear from time to time on the photosphere, the visible surface of the Sun. Despite their appearance, they are not truly dark. The gas in a sunspot is still extremely hot, but it is noticeably cooler than the gas around it, so it gives off less light and looks dark by contrast. Sunspots vary greatly in size, and many are larger than the entire Earth. Each one has a dark center, called the umbra, surrounded by a lighter, grayish border known as the penumbra.",
   "Sunspots are caused by the Sun's powerful magnetic field. In certain regions, concentrated bundles of magnetic field lines break through the surface. These intense fields block some of the heat that normally rises from the Sun's interior, and the surface in those regions cools as a result. Because a bundle of field lines usually leaves the surface at one point and returns at another, sunspots frequently occur in pairs or groups with opposite magnetic polarity.",
   "The number of sunspots is not constant. In the 1840s, the German amateur astronomer Heinrich Schwabe, who had been watching the Sun for years in the hope of finding an undiscovered planet near it, noticed that the number of spots rose and fell in a regular pattern. This pattern, now called the solar cycle, lasts about eleven years on average. At solar minimum, weeks may pass without a single spot, while at solar maximum, many groups may be visible at once. Early in each cycle, new spots tend to form far from the Sun's equator, and as the cycle advances, they appear closer and closer to it.",
   "The solar cycle matters to people on Earth as well. Near solar maximum, the Sun produces more flares and other violent eruptions. These outbursts can interfere with radio signals, harm orbiting satellites, and produce brilliant auroras far from the polar regions. For this reason, scientists observe sunspots closely and attempt to forecast the strength of each coming maximum, a task that remains surprisingly difficult."
  ],
  "n": 1
 },
 "R01-P2": {
  "title": "Detecting exoplanets",
  "paragraphs": [
   "For centuries, whether other stars have planets was a matter of speculation. Planets are small and dim compared with the stars they orbit, and from many light-years away, their feeble light is overwhelmed by the glare of their parent stars. Photographing such a planet directly is therefore extremely difficult. Since the 1990s, however, astronomers have confirmed thousands of these distant worlds, known as exoplanets. Nearly all of them were found indirectly, by studying the effects that planets have on their stars rather than by observing the planets themselves.",
   "One of the most productive techniques is the transit method. If a planet's orbit happens to be lined up edge-on as seen from Earth, the planet passes in front of its star once per orbit. During each passage, or transit, it blocks a small fraction of the starlight, and the star appears to dim very slightly. By measuring how much the light drops, astronomers can estimate the planet's size, and the time between transits reveals how long the planet takes to complete one orbit. Space telescopes such as Kepler and TESS have used this method to monitor large numbers of stars at once.",
   "A second approach, the radial velocity method, relies on the fact that a star and its planet both orbit their common center of mass, so the star moves in a small path of its own. This slight wobble carries the star alternately toward and away from Earth. When the star approaches, its light waves are compressed and shifted toward the blue end of the spectrum; when it recedes, they are stretched toward the red. From the size of these shifts, astronomers can calculate the planet's minimum mass.",
   "Each technique has its limitations. Both are most sensitive to large planets orbiting close to their stars, because such planets produce the strongest signals. The transit method works only for the small share of systems whose orbits are suitably aligned, and the radial velocity method cannot by itself reveal a planet's size. When the two methods are applied to the same planet, however, their results complement each other: size and mass together yield the planet's density, which indicates whether it is likely to be rocky like Earth or gaseous like Jupiter."
  ],
  "n": 2
 },
 "R01-P3": {
  "title": "Apollo samples and the Moon's origin",
  "paragraphs": [
   "Before the Apollo missions, theories about the origin of the Moon were largely speculative, constrained by little more than its orbit, size, and average density. Three hypotheses dominated the debate. The fission hypothesis proposed that a rapidly spinning early Earth had flung off part of its own mass; the capture hypothesis held that the Moon had formed elsewhere and was later seized by Earth's gravity; and the co-accretion hypothesis maintained that the two bodies had coalesced side by side from the same cloud of debris. The rock and soil returned by six crewed landings between 1969 and 1972 allowed these competing ideas to be tested directly for the first time.",
   "The samples yielded several surprises. Lunar rocks proved strikingly depleted in volatile substances, such as water, that vaporize at low temperatures, implying that the material had once been subjected to intense heat. Moreover, the lunar highlands consist largely of anorthosite, a pale rock composed mostly of feldspar. Such a crust could have accumulated only if the young Moon had been covered by a deep ocean of molten rock, in which light feldspar crystals floated upward while denser minerals sank. A body that had formed slowly and gently would scarcely have melted so extensively.",
   "Perhaps the most revealing finding concerned oxygen isotopes, whose ratios vary measurably among meteorites from different regions of the solar system, serving as a chemical fingerprint. Lunar samples turned out to be virtually indistinguishable from terrestrial rocks in this respect, suggesting that the two bodies were built from closely related material. This similarity posed a serious problem for the capture hypothesis, while the Moon's small iron core and the angular momentum of the Earth-Moon system proved difficult to reconcile with the other two.",
   "By the mid-1970s, these lines of evidence had led researchers to propose a new explanation, the giant-impact hypothesis, which gained wide acceptance in the 1980s. In this view, a protoplanet roughly the size of Mars struck the young Earth a glancing blow, ejecting vast quantities of material drawn largely from the outer, iron-poor layers of both bodies; this debris then gathered into the Moon. The model accounts elegantly for the Moon's meager core, its lack of volatiles, and its early molten state. Nevertheless, it is not without difficulties. Simulations typically predict that most lunar material should derive from the impactor rather than from Earth, which makes the near-identical isotopic signatures of the two bodies harder, not easier, to explain."
  ],
  "n": 3
 },
 "R01-P4": {
  "title": "Jansky, Reber and the birth of radio astronomy",
  "paragraphs": [
   "In the early 1930s, Karl Jansky, a young engineer at Bell Telephone Laboratories in New Jersey, received a thoroughly practical assignment. The company hoped to offer radiotelephone service across the Atlantic, and static was a persistent nuisance on the shortwave frequencies it planned to use. Jansky was asked to identify the sources of that static. To do so, he built a large directional antenna mounted on wheels, which could be rotated in a full circle to reveal the direction from which a signal arrived.",
   "After months of recording, Jansky sorted the static into three categories. Two were readily explained: crashes from nearby thunderstorms and a weaker crackle from distant ones. The third was a faint, steady hiss of uncertain origin. At first Jansky suspected the Sun, because the hiss rose and fell over roughly a day. Careful timing, however, showed that its peak arrived about four minutes earlier each day. The cycle thus matched the sidereal day, the time Earth takes to turn once relative to the distant stars rather than to the Sun. By 1933 Jansky had concluded that the hiss came from the Milky Way itself and was strongest toward the constellation Sagittarius, in the direction of the galactic center.",
   "The announcement attracted newspaper attention, yet it prompted remarkably little scientific follow-up. Bell Laboratories, satisfied that the hiss posed no serious threat to its service, moved Jansky on to other projects. Professional astronomers were trained to work with lenses and photographic plates, and few of them possessed the expertise in electronics needed to pursue the matter. The Great Depression, moreover, made funding for an untested field scarcer still.",
   "The person who kept the idea alive was Grote Reber, a radio engineer and amateur enthusiast in Illinois. In 1937, largely at his own expense, Reber built a parabolic dish antenna in his backyard, a structure that baffled his neighbors. With it he confirmed Jansky's findings and went on to produce the first rough maps of radio emission across the sky. Only after the Second World War, when radar research had left behind sensitive receivers and a generation of skilled engineers, did radio astronomy flourish, and the large instruments of the postwar years soon began to reveal objects that no optical telescope had ever shown."
  ],
  "n": 4
 },
 "R01-P5": {
  "title": "Penzias, Wilson and the cosmic microwave background",
  "paragraphs": [
   "Few discoveries in modern cosmology owe as much to serendipity as the detection of the cosmic microwave background. In 1964 Arno Penzias and Robert Wilson, two radio astronomers at Bell Telephone Laboratories in New Jersey, set out to use a large horn-shaped antenna that had originally been constructed for experiments in satellite communication. Because the instrument had been engineered to reject interference from the ground, it was exceptionally well suited to measuring faint emission from the sky, provided that every source of noise within the apparatus could be identified and accounted for.",
   "That proviso proved troublesome. Wherever they pointed the antenna, Penzias and Wilson recorded a faint residual hiss, equivalent to the radiation emitted by a body only a few degrees above absolute zero. The signal was essentially uniform in every direction, and it did not vary with the time of day or the season, which ruled out the Sun, nearby New York City and, as far as they could tell, the Milky Way. Suspecting a defect in their equipment, they methodically inspected connections and components. They even evicted a pair of pigeons that had nested inside the horn and scrubbed away the droppings the birds had left behind. Yet the stubborn noise remained.",
   "The explanation came from an unexpected quarter. At nearby Princeton University, a group led by the physicist Robert Dicke had independently reasoned that if the universe had begun in an extremely hot, dense state, it should still be bathed in feeble radiation left over from that era, cooled by cosmic expansion to a temperature barely above absolute zero. Dicke's team was already building its own receiver to search for this relic glow. When word of the Bell Labs puzzle reached Princeton, Dicke reportedly told his colleagues that they had been scooped. The two groups subsequently published companion papers, one reporting the measurement and the other offering a cosmological interpretation.",
   "The implications were profound. A pervasive background of this kind followed naturally from the Big Bang model but was exceedingly difficult to reconcile with the rival steady-state theory, which held that the universe had no beginning and had always looked much as it does now. Consequently, the discovery is widely regarded as having tipped the balance decisively in favor of the Big Bang. Penzias and Wilson, who had been seeking merely to eliminate an annoying source of error, shared the Nobel Prize in Physics in 1978. Investigations conducted with far more sensitive instruments, however, would eventually reveal that the background is not perfectly uniform after all."
  ],
  "n": 5
 }
};
const listeningPackages = [
 {
  "id": 201,
  "label": "Listening 01",
  "name": "Listening 01 — Astronomy & Space",
  "section": "listening",
  "questionIds": [
   "L01-A01",
   "L01-A02",
   "L01-A03",
   "L01-A04",
   "L01-A05",
   "L01-A06",
   "L01-A07",
   "L01-A08",
   "L01-A09",
   "L01-A10",
   "L01-A11",
   "L01-A12",
   "L01-A13",
   "L01-A14",
   "L01-A15",
   "L01-A16",
   "L01-A17",
   "L01-A18",
   "L01-A19",
   "L01-A20",
   "L01-A21",
   "L01-A22",
   "L01-A23",
   "L01-A24",
   "L01-A25",
   "L01-A26",
   "L01-A27",
   "L01-A28",
   "L01-A29",
   "L01-A30",
   "L01-B01",
   "L01-B02",
   "L01-B03",
   "L01-B04",
   "L01-B05",
   "L01-B06",
   "L01-B07",
   "L01-B08",
   "L01-C01",
   "L01-C02",
   "L01-C03",
   "L01-C04",
   "L01-C05",
   "L01-C06",
   "L01-C07",
   "L01-C08",
   "L01-C09",
   "L01-C10",
   "L01-C11",
   "L01-C12"
  ]
 }
];
const readingPackages = [
 {
  "id": 301,
  "label": "Reading 01",
  "name": "Reading 01 — Astronomy & Space",
  "section": "reading",
  "questionIds": [
   "R01-P1-01",
   "R01-P1-02",
   "R01-P1-03",
   "R01-P1-04",
   "R01-P1-05",
   "R01-P1-06",
   "R01-P1-07",
   "R01-P1-08",
   "R01-P1-09",
   "R01-P1-10",
   "R01-P2-01",
   "R01-P2-02",
   "R01-P2-03",
   "R01-P2-04",
   "R01-P2-05",
   "R01-P2-06",
   "R01-P2-07",
   "R01-P2-08",
   "R01-P2-09",
   "R01-P2-10",
   "R01-P3-01",
   "R01-P3-02",
   "R01-P3-03",
   "R01-P3-04",
   "R01-P3-05",
   "R01-P3-06",
   "R01-P3-07",
   "R01-P3-08",
   "R01-P3-09",
   "R01-P3-10",
   "R01-P4-01",
   "R01-P4-02",
   "R01-P4-03",
   "R01-P4-04",
   "R01-P4-05",
   "R01-P4-06",
   "R01-P4-07",
   "R01-P4-08",
   "R01-P4-09",
   "R01-P4-10",
   "R01-P5-01",
   "R01-P5-02",
   "R01-P5-03",
   "R01-P5-04",
   "R01-P5-05",
   "R01-P5-06",
   "R01-P5-07",
   "R01-P5-08",
   "R01-P5-09",
   "R01-P5-10"
  ]
 }
];
if (typeof ruleCards !== "undefined") Object.assign(ruleCards, {
 "Listening: Idioms & expressions": {
  "rule": "Idioms mean something other than their literal words. Choose the answer that restates the meaning.",
  "pattern": "Spoken idiom → paraphrased meaning, not literal words",
  "right": [
   "Hear: \"That exam was a piece of cake.\" → It was easy.",
   "Hear: \"I'm all ears.\" → He is ready to listen."
  ],
  "wrong": [
   "Hear \"cake\" → choose \"She ate dessert.\" ✗"
  ],
  "tip": "If an option repeats the idiom's literal words, it is usually a trap.",
  "signals": [
   "piece of cake",
   "hit the books",
   "call it a day",
   "under the weather",
   "up in the air",
   "all ears"
  ]
 },
 "Listening: Suggestions & advice": {
  "rule": "Some question forms are not real questions; they make a suggestion. Pick the option that states the advice.",
  "pattern": "Spoken: \"Why don't you ...?\" / \"How about ...?\" → suggestion",
  "right": [
   "Hear: \"Why don't you ask the TA?\" → He suggests asking the TA.",
   "Hear: \"You might want to check the star chart.\" → She advises checking it."
  ],
  "wrong": [
   "Hear \"Why don't you\" → choose \"He asks for a reason.\" ✗"
  ],
  "tip": "Answers often start with \"He suggests...\" or \"She recommends...\".",
  "signals": [
   "Why don't you",
   "How about",
   "Why not",
   "You'd better",
   "You might want to",
   "If I were you"
  ]
 },
 "Listening: Negative expressions": {
  "rule": "Track negatives carefully; the correct answer often restates the idea with a positive or different word.",
  "pattern": "Spoken: \"not + adjective\" → opposite meaning in the answer",
  "right": [
   "Hear: \"The lecture wasn't short.\" → It was long.",
   "Hear: \"Nobody missed the eclipse.\" → Everyone saw it."
  ],
  "wrong": [
   "Hear \"short\" → choose \"The lecture was short.\" ✗"
  ],
  "tip": "Look for an answer that means the same but uses an opposite word, e.g. not cheap = expensive.",
  "signals": [
   "not",
   "never",
   "nobody",
   "nothing",
   "none",
   "no longer"
  ]
 },
 "Listening: Almost-negative words": {
  "rule": "Words like hardly and barely mean almost not. Treat them as negatives.",
  "pattern": "hardly / barely / scarcely / rarely → almost none",
  "right": [
   "Hear: \"I barely finished the lab report.\" → She almost didn't finish.",
   "Hear: \"He hardly ever comes to class.\" → He rarely attends."
  ],
  "wrong": [
   "Hear \"finished\" → choose \"She finished easily.\" ✗"
  ],
  "tip": "Mentally replace the word with \"almost not\" and reread the sentence.",
  "signals": [
   "hardly",
   "barely",
   "scarcely",
   "rarely",
   "seldom",
   "only just"
  ]
 },
 "Listening: Double negatives": {
  "rule": "Two negatives cancel out and make a positive meaning.",
  "pattern": "not + un-/in- word or not + no → positive",
  "right": [
   "Hear: \"It's not unlikely to rain.\" → It will probably rain.",
   "Hear: \"There's no one who isn't tired.\" → Everyone is tired."
  ],
  "wrong": [
   "Hear \"not unlikely\" → choose \"Rain is unlikely.\" ✗"
  ],
  "tip": "Count the negatives: two negatives equal a positive.",
  "signals": [
   "not un-",
   "not im-",
   "no one ... not",
   "never ... without",
   "not uncommon",
   "not impossible"
  ]
 },
 "Listening: Agreement & disagreement": {
  "rule": "Some expressions with negative words actually show strong agreement. Listen to the whole phrase.",
  "pattern": "Spoken: \"I couldn't agree more.\" → strong agreement",
  "right": [
   "Hear: \"I couldn't agree more.\" → She strongly agrees.",
   "Hear: \"Neither do I.\" → He also doesn't."
  ],
  "wrong": [
   "Hear \"couldn't\" → choose \"She disagrees.\" ✗"
  ],
  "tip": "Learn so/neither/too/either patterns; they signal agreement.",
  "signals": [
   "couldn't agree more",
   "So do I",
   "Neither do I",
   "Me too",
   "You can say that again",
   "I'm not so sure"
  ]
 },
 "Listening: Wishes & contrary-to-fact": {
  "rule": "Wishes and unreal conditionals mean the opposite is true. Positive form = negative fact.",
  "pattern": "\"I wish I had ...\" → I don't have; \"If I had known ...\" → I didn't know",
  "right": [
   "Hear: \"I wish I had a telescope.\" → She doesn't have one.",
   "Hear: \"If I had studied, I'd have passed.\" → He didn't study."
  ],
  "wrong": [
   "Hear \"had a telescope\" → choose \"She has a telescope.\" ✗"
  ],
  "tip": "Flip the meaning: positive becomes negative, negative becomes positive.",
  "signals": [
   "I wish",
   "If only",
   "If I had",
   "would have",
   "could have",
   "had I known"
  ]
 },
 "Listening: Surprise & unexpected news": {
  "rule": "Expressions of surprise show the speaker expected the opposite.",
  "pattern": "Spoken: \"Oh, so you did go!\" → the speaker thought you didn't",
  "right": [
   "Hear: \"You mean the lab is open today?\" → He thought it was closed.",
   "Hear: \"Mark passed? Wow!\" → She didn't expect him to pass."
  ],
  "wrong": [
   "Hear \"the lab is open\" → choose \"He knew it was open.\" ✗"
  ],
  "tip": "Ask: what did the speaker believe before the news?",
  "signals": [
   "You mean",
   "Really?",
   "What a surprise",
   "I didn't expect",
   "So you did",
   "I can't believe"
  ]
 },
 "Listening: Assumptions & inference": {
  "rule": "Choose what the speaker had assumed or what can be concluded, not what was said word for word.",
  "pattern": "Spoken: \"You didn't take the bus?\" → assumed you did",
  "right": [
   "Hear: \"Didn't you read the chapter?\" → He thought she had read it.",
   "Hear: \"Your hands are freezing!\" → It is cold outside."
  ],
  "wrong": [
   "Pick an option that just repeats \"read the chapter\" ✗"
  ],
  "tip": "Negative questions often reveal the speaker's assumption.",
  "signals": [
   "Didn't you",
   "Aren't you",
   "I thought",
   "I assumed",
   "must be",
   "So"
  ]
 },
 "Listening: Plans & intentions": {
  "rule": "Listen for what the speaker will do, not what they did or were asked to do.",
  "pattern": "Spoken: \"I'm going to / I plan to ...\" → future plan",
  "right": [
   "Hear: \"I'm going to drop by the observatory later.\" → He plans to visit it.",
   "Hear: \"I'll sign up tomorrow.\" → She intends to register."
  ],
  "wrong": [
   "Choose a past action, e.g. \"She already registered.\" ✗"
  ],
  "tip": "Watch time words: later, tomorrow, next week point to the plan.",
  "signals": [
   "going to",
   "plan to",
   "intend to",
   "I'll",
   "thinking about",
   "be about to"
  ]
 },
 "Listening: Location & speaker roles": {
  "rule": "Use key vocabulary to decide where the talk happens or who the speakers are.",
  "pattern": "Context words → place or relationship",
  "right": [
   "Hear: \"Your books are due back on Friday.\" → library; librarian and student.",
   "Hear: \"Let's focus the lens on Jupiter.\" → observatory."
  ],
  "wrong": [
   "Hear \"books\" → choose \"a bookstore\" without checking \"due back\" ✗"
  ],
  "tip": "Collect two or three clue words before deciding.",
  "signals": [
   "due back",
   "check out",
   "prescription",
   "syllabus",
   "office hours",
   "ticket"
  ]
 },
 "Listening: Sound-alike traps": {
  "rule": "Wrong options often contain words that sound like what you heard. Focus on meaning, not sound.",
  "pattern": "Similar sounds ≠ same meaning",
  "right": [
   "Hear: \"He's working on his thesis.\" → He is writing a long paper.",
   "Hear: \"The class was canceled.\" → There was no class."
  ],
  "wrong": [
   "Hear \"thesis\" → choose \"He's reading this list.\" ✗",
   "Hear \"canceled\" → choose \"The class was counseled.\" ✗"
  ],
  "tip": "If an option sounds very close to the audio, check its meaning twice.",
  "signals": [
   "minimal pairs",
   "rhyming words",
   "repeated sounds",
   "homophones",
   "word stress"
  ]
 },
 "Listening: Passive & causative": {
  "rule": "Identify who does the action. In causatives, someone else does the work.",
  "pattern": "\"have/get something done\" → someone else does it",
  "right": [
   "Hear: \"I had my telescope repaired.\" → Someone repaired it for her.",
   "Hear: \"The paper was graded by the TA.\" → The TA graded it."
  ],
  "wrong": [
   "Hear \"had my telescope repaired\" → choose \"She repaired it.\" ✗"
  ],
  "tip": "Ask: who actually performed the action?",
  "signals": [
   "had ... done",
   "got ... fixed",
   "was + V3",
   "by",
   "made someone",
   "let someone"
  ]
 },
 "Listening: Emphasis & comparison": {
  "rule": "Comparatives and superlatives often express strong positive or negative opinions.",
  "pattern": "\"never better / couldn't be worse\" → extreme opinion",
  "right": [
   "Hear: \"I've never seen a clearer sky.\" → The sky is very clear.",
   "Hear: \"Nothing is more important than sleep.\" → Sleep is the most important."
  ],
  "wrong": [
   "Hear \"never\" → choose \"He hasn't seen the sky.\" ✗"
  ],
  "tip": "Never + comparative usually means the best or the most.",
  "signals": [
   "never ... -er",
   "nothing is more",
   "couldn't be better",
   "as ... as",
   "the most",
   "by far"
  ]
 },
 "Listening: Main topic": {
  "rule": "The main topic is usually introduced in the first few sentences of a talk or conversation.",
  "pattern": "Opening lines → main topic",
  "right": [
   "Hear: \"Today we'll look at how stars form.\" → Star formation.",
   "Hear: \"I need help choosing a minor.\" → Selecting a minor."
  ],
  "wrong": [
   "Choose a detail mentioned once in the middle ✗"
  ],
  "tip": "Pick the answer broad enough to cover the whole talk but not too general.",
  "signals": [
   "Today we'll discuss",
   "I want to talk about",
   "Let's turn to",
   "The topic",
   "I'm here about"
  ]
 },
 "Listening: Stated detail": {
  "rule": "Detail questions ask for facts said directly. Match the paraphrase, not exact words.",
  "pattern": "Question about a fact → paraphrase of what was said",
  "right": [
   "Hear: \"Mars has two small moons.\" → It has two moons.",
   "Hear: \"The office opens at nine.\" → It opens at 9 a.m."
  ],
  "wrong": [
   "Choose an option with the same words but wrong number or fact ✗"
  ],
  "tip": "Jot down numbers, names and key facts while listening.",
  "signals": [
   "numbers",
   "dates",
   "names",
   "for example",
   "first",
   "in fact"
  ]
 },
 "Listening: Inference": {
  "rule": "Inference answers are not stated directly but are strongly supported by what you heard.",
  "pattern": "Clues + logic → unstated conclusion",
  "right": [
   "Hear: \"Bring a jacket; the roof deck gets windy at night.\" → It will be cold.",
   "Hear: \"The professor extended the deadline.\" → Students need more time."
  ],
  "wrong": [
   "Choose an option that goes far beyond the talk ✗"
  ],
  "tip": "The answer must be supported by the audio, not just your background knowledge.",
  "signals": [
   "probably",
   "imply",
   "infer",
   "suggest",
   "most likely",
   "can be concluded"
  ]
 },
 "Listening: Reason & purpose": {
  "rule": "Listen for why something happened or why the speaker mentions something.",
  "pattern": "because / so that / in order to → reason or purpose",
  "right": [
   "Hear: \"I left early so I could catch the meteor shower.\" → To see the shower.",
   "Hear: \"The lab closed because of a leak.\" → A leak caused it."
  ],
  "wrong": [
   "Choose a result instead of the reason ✗"
  ],
  "tip": "Note the word right after because or so that.",
  "signals": [
   "because",
   "since",
   "so that",
   "in order to",
   "due to",
   "that's why"
  ]
 },
 "Listening: Speaker's attitude": {
  "rule": "Tone of voice and word choice show how the speaker feels.",
  "pattern": "Word choice + intonation → feeling or opinion",
  "right": [
   "Hear: \"Oh great, another quiz.\" (flat tone) → She is annoyed.",
   "Hear: \"That was fascinating!\" → He enjoyed it."
  ],
  "wrong": [
   "Hear \"great\" → choose \"She is happy about the quiz.\" ✗"
  ],
  "tip": "Listen to intonation; sarcasm flips the literal meaning.",
  "signals": [
   "great",
   "unfortunately",
   "frankly",
   "I doubt",
   "amazing",
   "not exactly"
  ]
 },
 "Listening: Next step & suggestion": {
  "rule": "Questions about what happens next are answered near the end of the conversation.",
  "pattern": "Closing lines → next action",
  "right": [
   "Hear: \"Let me grab my notes from the library.\" → She will go to the library.",
   "Hear: \"I'll email the professor now.\" → He will send an email."
  ],
  "wrong": [
   "Choose an action already finished earlier in the talk ✗"
  ],
  "tip": "Pay extra attention to the last two lines.",
  "signals": [
   "I'll",
   "Let's",
   "next",
   "then",
   "right now",
   "I'd better"
  ]
 },
 "Listening: Sequence & organization": {
  "rule": "Track the order of steps or how the talk is organized.",
  "pattern": "first / then / finally → order of events",
  "right": [
   "Hear: \"First the gas cloud collapses, then fusion begins.\" → Collapse comes before fusion.",
   "Hear: \"Let's compare comets and asteroids.\" → Comparison."
  ],
  "wrong": [
   "Choose an order that reverses two steps ✗"
  ],
  "tip": "Number the steps in your notes as you hear them.",
  "signals": [
   "first",
   "next",
   "after that",
   "finally",
   "in contrast",
   "for example"
  ]
 },
 "Reading: Main idea": {
  "rule": "The main idea covers the whole passage, usually stated in the first or last sentence of paragraph 1.",
  "pattern": "Topic sentence + repeated idea → main idea",
  "right": [
   "Passage about how black holes form → \"The formation of black holes.\"",
   "Each paragraph on campus clubs → \"Student organizations on campus.\""
  ],
  "wrong": [
   "Choose a detail from one paragraph only ✗",
   "Choose an idea too broad, like \"Space.\" ✗"
  ],
  "tip": "Check that the answer fits every paragraph, not just one.",
  "signals": [
   "mainly about",
   "primarily",
   "main idea",
   "best title",
   "topic",
   "purpose of the passage"
  ]
 },
 "Reading: Vocabulary in context": {
  "rule": "Choose the meaning that fits the sentence, not the most common meaning of the word.",
  "pattern": "Word + surrounding sentence → contextual meaning",
  "right": [
   "\"The star's brilliant light\" → bright.",
   "\"The lab offers a novel method\" → new."
  ],
  "wrong": [
   "\"novel\" → choose \"book\" ✗"
  ],
  "tip": "Replace the word with each option and reread the sentence.",
  "signals": [
   "closest in meaning",
   "the word",
   "refers to",
   "means",
   "in line",
   "as used in"
  ]
 },
 "Reading: Stated detail": {
  "rule": "The answer is directly in the passage, usually in paraphrased words.",
  "pattern": "Question keyword → scan → paraphrase match",
  "right": [
   "Text: \"Saturn's rings are mostly ice.\" → They are made largely of ice.",
   "Text: \"Fees are due in May.\" → Payment is required in May."
  ],
  "wrong": [
   "Choose an option with exact passage words but changed meaning ✗"
  ],
  "tip": "Scan for the question's keyword, then read the full sentence.",
  "signals": [
   "according to the passage",
   "the author states",
   "which is true",
   "mentioned",
   "in paragraph",
   "the passage indicates"
  ]
 },
 "Reading: NOT / EXCEPT": {
  "rule": "Three options are in the passage; the answer is the one not mentioned or not true.",
  "pattern": "Find 3 true options → remaining = answer",
  "right": [
   "Passage lists Mercury, Venus, Mars as rocky → \"Jupiter\" is NOT listed.",
   "Text names three dorm rules → the fourth option is the answer."
  ],
  "wrong": [
   "Stop after finding one true option and pick it ✗"
  ],
  "tip": "Check off each option in the passage one by one.",
  "signals": [
   "NOT",
   "EXCEPT",
   "LEAST",
   "not mentioned",
   "all of the following",
   "true EXCEPT"
  ]
 },
 "Reading: Inference": {
  "rule": "Inference answers are not stated but logically follow from the text.",
  "pattern": "Stated facts → logical conclusion",
  "right": [
   "Text: \"Early telescopes were costly.\" → Few people owned one.",
   "Text: \"Seats fill within an hour.\" → The class is popular."
  ],
  "wrong": [
   "Choose an option that uses outside knowledge, not the text ✗"
  ],
  "tip": "Look for the answer the passage strongly supports, not just possibly.",
  "signals": [
   "infer",
   "imply",
   "suggest",
   "most likely",
   "probably",
   "it can be concluded"
  ]
 },
 "Reading: Reference": {
  "rule": "Find the noun that a pronoun or phrase refers to, usually just before it.",
  "pattern": "Pronoun → nearest matching noun before it",
  "right": [
   "\"The comet lost its tail\" → its = the comet's.",
   "\"Students who pass them\" → them = the exams."
  ],
  "wrong": [
   "Pick the closest noun even if number or meaning doesn't match ✗"
  ],
  "tip": "Check singular/plural and substitute the noun back into the sentence.",
  "signals": [
   "it",
   "they",
   "them",
   "this",
   "which",
   "the former / the latter"
  ]
 },
 "Reading: Author's purpose": {
  "rule": "Ask why the author included a detail or wrote the passage.",
  "pattern": "Detail → function (explain, illustrate, contrast)",
  "right": [
   "Author mentions Halley's Comet → to give an example of a comet.",
   "Passage gives steps to register → to explain a process."
  ],
  "wrong": [
   "Choose what the detail says instead of why it is there ✗"
  ],
  "tip": "Look at the sentence before the detail; it often shows its purpose.",
  "signals": [
   "in order to",
   "why does the author",
   "for example",
   "to illustrate",
   "to contrast",
   "the purpose"
  ]
 },
 "Reading: Organization & location": {
  "rule": "Identify how ideas are arranged or where specific information appears.",
  "pattern": "Transition words → structure; keywords → paragraph",
  "right": [
   "\"In contrast, gas giants...\" → comparison.",
   "Where are housing fees discussed? → paragraph with \"rent\" and \"cost\"."
  ],
  "wrong": [
   "Choose a paragraph that has the keyword but a different focus ✗"
  ],
  "tip": "Skim first sentences of each paragraph to map the passage.",
  "signals": [
   "first",
   "however",
   "in contrast",
   "as a result",
   "for instance",
   "lines"
  ]
 },
 "Reading: Tone & attitude": {
  "rule": "Word choice shows the author's tone; most TOEFL passages are neutral or mildly positive.",
  "pattern": "Adjectives and adverbs → tone",
  "right": [
   "\"remarkably precise data\" → admiring.",
   "\"a questionable claim\" → skeptical."
  ],
  "wrong": [
   "Choose an extreme tone like \"angry\" for an academic text ✗"
  ],
  "tip": "Avoid extreme options unless the passage uses strong language.",
  "signals": [
   "remarkably",
   "unfortunately",
   "questionable",
   "admirable",
   "clearly",
   "critical"
  ]
 },
 "Reading: Preceding or following topic": {
  "rule": "Use the first paragraph for what came before and the last for what comes next.",
  "pattern": "First line → previous topic; last line → next topic",
  "right": [
   "Starts \"Besides comets, asteroids also...\" → comets came before.",
   "Ends \"Next, we look at Mars.\" → Mars comes next."
  ],
  "wrong": [
   "Choose a topic already covered in the passage ✗"
  ],
  "tip": "Read only the first or last sentence closely for this question.",
  "signals": [
   "besides",
   "in addition",
   "next",
   "another",
   "previously",
   "the following paragraph"
  ]
 }
});
