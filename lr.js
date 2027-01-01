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
 },
 {
  "id": "R02-P1-01",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The rise and end of a fast mail service across the West",
   "The building of the first telegraph line in the United States",
   "The daily lives of settlers who moved to California",
   "The business methods of freight companies in the 1800s"
  ],
  "answer": 0,
  "explanation": "Paragraph 1 gives the need for faster mail, paragraph 2 the start and system of the Pony Express, paragraph 3 its riders and paragraph 4 its failure and end, so the passage covers the whole life of one mail service.",
  "ex": {
   "hint": "Topic that runs through every paragraph → the Pony Express from start to finish",
   "evidence": "answered that demand by launching the Pony Express",
   "keys": [
    "launching the Pony Express"
   ],
   "check": "Look at the first sentence of each paragraph and find the one subject they share.",
   "why": "Paragraph 1 gives the need for faster mail, paragraph 2 the start and system of the Pony Express, paragraph 3 its riders and paragraph 4 its failure and end, so the passage covers the whole life of one mail service.",
   "ws": [
    [
     "launching",
     "the beginning of the service"
    ],
    [
     "stopped operating",
     "the end of the service"
    ]
   ],
   "others": {
    "1": "The telegraph appears only in paragraph 4 as the reason the Pony Express closed; it is a detail, not the main subject.",
    "2": "Settlers and California are background in paragraph 1; their daily lives are never described.",
    "3": "Russell, Majors, and Waddell are named once; the passage does not discuss freight companies' methods in general."
   },
   "rule": "A main idea answer must cover all the paragraphs. Reject options that match only one paragraph or a detail.",
   "trap": {
    "bad": "The building of the first telegraph line",
    "badNote": "The telegraph is a memorable detail near the end, so it feels important.",
    "good": "The rise and end of the Pony Express",
    "goodNote": "Every paragraph is about the Pony Express; the telegraph only explains its end."
   }
  },
  "passage": "R02-P1",
  "highlight": null
 },
 {
  "id": "R02-P1-02",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"remote\" in paragraph 1 is closest in meaning to",
  "options": [
   "crowded",
   "dangerous",
   "wealthy",
   "distant"
  ],
  "answer": 3,
  "explanation": "Letters took weeks or months to reach California, so to people in the East it seemed far away, which is the meaning of \"distant.\"",
  "ex": {
   "hint": "\"remote\" + slow mail that took months → far away",
   "evidence": "To many Americans, California seemed remote, even though it had become a state in 1850.",
   "keys": [
    "seemed remote"
   ],
   "check": "Read the sentences around the word: they describe how long it took mail to reach California.",
   "why": "Letters took weeks or months to reach California, so to people in the East it seemed far away, which is the meaning of \"distant.\"",
   "ws": [
    [
     "weeks or even months",
     "a long distance to travel"
    ],
    [
     "even though it had become a state",
     "contrast: part of the country, yet felt far off"
    ]
   ],
   "others": {
    "0": "\"Crowded\" is about many people; the population growth comes later and is not the meaning of \"remote.\"",
    "1": "Nothing in the sentence speaks of danger; the problem described is slowness and distance.",
    "2": "The gold rush may suggest money, but \"remote\" describes location, not wealth."
   },
   "rule": "For vocabulary in context, replace the word with each option and keep the one that fits the meaning of the sentence and the sentences around it.",
   "trap": {
    "bad": "wealthy",
    "badNote": "The gold rush in the next sentence makes people think of riches.",
    "good": "distant",
    "goodNote": "The paragraph is about how long mail took to travel, which points to distance."
   }
  },
  "passage": "R02-P1",
  "highlight": "remote"
 },
 {
  "id": "R02-P1-03",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, why did people want a faster mail service to California?",
  "options": [
   "Ships had stopped sailing around South America.",
   "The government had closed the stagecoach routes.",
   "Letters sent overland were often lost or stolen.",
   "California's population had grown quickly."
  ],
  "answer": 3,
  "explanation": "The passage links the demand for faster mail directly to the rapid growth of California's population after the gold rush.",
  "ex": {
   "hint": "\"As its population grew rapidly ... demanded a faster way\" → growth caused the demand",
   "evidence": "As its population grew rapidly after the gold rush, businesspeople and government officials demanded a faster way to send messages across the continent.",
   "keys": [
    "population grew rapidly",
    "demanded a faster way"
   ],
   "check": "Find the sentence with \"demanded\" and see what reason it gives.",
   "why": "The passage links the demand for faster mail directly to the rapid growth of California's population after the gold rush.",
   "ws": [
    [
     "As its population grew",
     "gives the cause"
    ],
    [
     "demanded a faster way",
     "the result"
    ]
   ],
   "others": {
    "0": "Ships are described as still carrying mail, only slowly; the passage never says they stopped.",
    "1": "Stagecoaches are named as one way mail traveled; nothing says the routes were closed.",
    "2": "The problem in paragraph 1 is slowness, not lost or stolen letters."
   },
   "rule": "For stated detail questions, find the exact sentence that answers the question and pick the option that restates it.",
   "trap": {
    "bad": "Ships had stopped sailing around South America.",
    "badNote": "The ships and South America are mentioned, so the option looks familiar.",
    "good": "California's population had grown quickly.",
    "goodNote": "The word \"demanded\" sits in the same sentence as the population growth."
   }
  },
  "passage": "R02-P1",
  "highlight": null
 },
 {
  "id": "R02-P1-04",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Reference",
  "question": "The word \"It\" in paragraph 2 refers to",
  "options": [
   "the saddle",
   "the fresh horse",
   "the mochila",
   "the relay station"
  ],
  "answer": 2,
  "explanation": "The noun just before \"It\" is the mochila, a leather cover, and only a cover can fit over a saddle and be moved quickly between horses.",
  "ex": {
   "hint": "\"It fit over the saddle\" → the thing that covers the saddle = the mochila",
   "evidence": "a light leather mail cover called a mochila. It fit over the saddle and could be moved from one horse to another in seconds.",
   "keys": [
    "a mochila",
    "It fit over the saddle"
   ],
   "check": "Look at the noun just before \"It\" and test each option in the sentence.",
   "why": "The noun just before \"It\" is the mochila, a leather cover, and only a cover can fit over a saddle and be moved quickly between horses.",
   "ws": [
    [
     "mail cover",
     "what the object is"
    ],
    [
     "from one horse to another",
     "it is carried by the horses, so it is not a horse"
    ]
   ],
   "others": {
    "0": "A saddle cannot fit over the saddle; the saddle is what \"It\" covers.",
    "1": "A horse is not moved from one horse to another.",
    "3": "A relay station is a fixed place and cannot fit over a saddle."
   },
   "rule": "For reference questions, put each option in place of the pronoun; the right one makes sense and is usually the closest matching noun before it.",
   "trap": {
    "bad": "the saddle",
    "badNote": "\"saddle\" is the nearest noun after \"It\".",
    "good": "the mochila",
    "goodNote": "A pronoun points back, and the mochila is the noun just before it."
   }
  },
  "passage": "R02-P1",
  "highlight": "It fit over the saddle"
 },
 {
  "id": "R02-P1-05",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as part of the Pony Express system?",
  "options": [
   "Guards who rode beside each rider",
   "Stations placed along the route",
   "A supply of fresh horses",
   "A leather cover for the mail"
  ],
  "answer": 0,
  "explanation": "Paragraph 2 lists stations, fresh horses and the mochila, but guards are never mentioned.",
  "ex": {
   "hint": "List of three in paragraph 2 → stations, horses, mochila; guards are missing",
   "evidence": "The system depended on three things: a chain of relay stations about ten to fifteen miles apart, a supply of fresh horses, and a light leather mail cover called a mochila.",
   "keys": [
    "relay stations",
    "fresh horses",
    "leather mail cover"
   ],
   "check": "Find the sentence that lists the parts of the system and tick off each option.",
   "why": "Paragraph 2 lists stations, fresh horses and the mochila, but guards are never mentioned.",
   "ws": [
    [
     "three things",
     "a list follows"
    ]
   ],
   "others": {
    "1": "Stated: \"a chain of relay stations about ten to fifteen miles apart.\"",
    "2": "Stated: \"a supply of fresh horses.\"",
    "3": "Stated: \"a light leather mail cover called a mochila.\""
   },
   "rule": "For NOT/EXCEPT questions, find the three options in the passage; the one you cannot find is the answer.",
   "trap": {
    "bad": "A leather cover for the mail",
    "badNote": "The word \"mochila\" is unusual, so readers may not match it with \"leather cover.\"",
    "good": "Guards who rode beside each rider",
    "goodNote": "Guards appear nowhere in the passage."
   }
  },
  "passage": "R02-P1",
  "highlight": null
 },
 {
  "id": "R02-P1-06",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"grueling\" in paragraph 3 is closest in meaning to",
  "options": [
   "brief",
   "well paid",
   "exhausting",
   "enjoyable"
  ],
  "answer": 2,
  "explanation": "Riding 75 to 100 miles across deserts and mountains, at night and in bad weather, is extremely tiring work, so \"grueling\" means \"exhausting.\"",
  "ex": {
   "hint": "\"grueling\" + 75-100 miles, deserts, night, bad weather → very tiring",
   "evidence": "Each rider covered about 75 to 100 miles before handing the mail to the next rider, and the work was grueling.",
   "keys": [
    "75 to 100 miles",
    "grueling"
   ],
   "check": "Read the next sentence: it lists the hard conditions that explain the word.",
   "why": "Riding 75 to 100 miles across deserts and mountains, at night and in bad weather, is extremely tiring work, so \"grueling\" means \"exhausting.\"",
   "ws": [
    [
     "deserts, mountains, and rivers",
     "hard conditions"
    ],
    [
     "through the night and in bad weather",
     "more hardship"
    ]
   ],
   "others": {
    "0": "Riding up to 100 miles is long, not brief.",
    "1": "Pay is never mentioned in the passage.",
    "3": "The conditions described are difficult, not pleasant."
   },
   "rule": "Use the examples and details around an unknown word; they usually explain its meaning.",
   "trap": {
    "bad": "enjoyable",
    "badNote": "The riders later became popular heroes, which sounds positive.",
    "good": "exhausting",
    "goodNote": "The details right after the word are all hardships."
   }
  },
  "passage": "R02-P1",
  "highlight": "grueling"
 },
 {
  "id": "R02-P1-07",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, why were Pony Express riders usually small?",
  "options": [
   "A light rider helped a horse run fast over long distances.",
   "Small riders were easier to hide from attackers.",
   "Young riders did not need to be paid much money.",
   "The mochila could not hold the weight of a large rider."
  ],
  "answer": 0,
  "explanation": "The passage says riders were small because a lighter rider let a horse run fast for longer distances.",
  "ex": {
   "hint": "\"since a lighter rider allowed a horse to run fast\" → reason = speed of the horse",
   "evidence": "Pony Express riders were usually young and small, since a lighter rider allowed a horse to run fast for longer distances.",
   "keys": [
    "since a lighter rider allowed a horse to run fast"
   ],
   "check": "Look for a reason word such as \"since\" in the sentence about the riders' size.",
   "why": "The passage says riders were small because a lighter rider let a horse run fast for longer distances.",
   "ws": [
    [
     "since",
     "introduces the reason"
    ]
   ],
   "others": {
    "1": "Attacks are mentioned, but hiding from attackers is never given as a reason.",
    "2": "The passage says nothing about how much riders were paid.",
    "3": "The mochila held the mail, not the rider; its weight limit is not discussed."
   },
   "rule": "Cause words such as \"since,\" \"because\" and \"as\" often mark the exact answer to a \"why\" detail question.",
   "trap": {
    "bad": "Small riders were easier to hide from attackers.",
    "badNote": "Attacks appear in the same paragraph, so the idea feels connected.",
    "good": "A light rider helped a horse run fast.",
    "goodNote": "The reason comes right after \"since\" in the first sentence."
   }
  },
  "passage": "R02-P1",
  "highlight": null
 },
 {
  "id": "R02-P1-08",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention \"deserts, mountains, and rivers\" in paragraph 3?",
  "options": [
   "To describe the places where relay stations were built",
   "To explain why the route was so long",
   "To compare the Pony Express route with other routes",
   "To show how difficult the riders' work was"
  ],
  "answer": 3,
  "explanation": "The author has just said the work was grueling, and the list of deserts, mountains, rivers, night riding and attacks gives examples of that hardship.",
  "ex": {
   "hint": "Examples right after \"the work was grueling\" → they support the idea of hard work",
   "evidence": "Riders crossed deserts, mountains, and rivers, rode through the night and in bad weather, and sometimes faced attacks.",
   "keys": [
    "deserts, mountains, and rivers",
    "sometimes faced attacks"
   ],
   "check": "Ask what idea the sentence before the examples states; the examples usually support it.",
   "why": "The author has just said the work was grueling, and the list of deserts, mountains, rivers, night riding and attacks gives examples of that hardship.",
   "ws": [
    [
     "the work was grueling",
     "the idea the examples support"
    ]
   ],
   "others": {
    "0": "Stations are described in paragraph 2; this sentence is about what riders crossed, not where stations stood.",
    "1": "The length of the route is given in paragraph 2 as nearly 2,000 miles; these examples describe hardship, not length.",
    "2": "No other route is compared here."
   },
   "rule": "For \"Why does the author mention X?\", look at the sentence just before X; the mention usually supports or illustrates that point.",
   "trap": {
    "bad": "To explain why the route was so long",
    "badNote": "Crossing many kinds of land sounds like a long trip.",
    "good": "To show how difficult the riders' work was",
    "goodNote": "The examples follow \"the work was grueling.\""
   }
  },
  "passage": "R02-P1",
  "highlight": null
 },
 {
  "id": "R02-P1-09",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Inference",
  "question": "It can be inferred from the passage that most customers of the Pony Express were",
  "options": [
   "settlers who were moving to California",
   "businesses and officials who could pay high fees",
   "gold miners sending letters to their families",
   "riders who wanted to send news back home"
  ],
  "answer": 1,
  "explanation": "Paragraph 1 says businesspeople and government officials wanted faster mail, and paragraph 4 says ordinary customers could not afford the fees, so the main users must have been businesses and officials.",
  "ex": {
   "hint": "Fees too high for ordinary people + businesspeople and officials wanted fast mail → they were the users",
   "evidence": "The service was expensive to operate, and its fees were too high for most ordinary customers.",
   "keys": [
    "too high for most ordinary customers"
   ],
   "check": "Combine who demanded faster mail in paragraph 1 with who could afford it in paragraph 4.",
   "why": "Paragraph 1 says businesspeople and government officials wanted faster mail, and paragraph 4 says ordinary customers could not afford the fees, so the main users must have been businesses and officials.",
   "ws": [
    [
     "too high for most ordinary customers",
     "ordinary people rarely used it"
    ],
    [
     "businesspeople and government officials",
     "the group that wanted it"
    ]
   ],
   "others": {
    "0": "Settlers were ordinary customers, and the fees were too high for most of them.",
    "2": "Gold miners were ordinary people too; the gold rush is mentioned only as a cause of population growth.",
    "3": "Nothing suggests riders were the customers; they carried the mail."
   },
   "rule": "An inference is not stated directly but must follow from facts in the passage; join two facts and reject options that go beyond them.",
   "trap": {
    "bad": "gold miners sending letters to their families",
    "badNote": "The gold rush is mentioned, so miners seem like natural users.",
    "good": "businesses and officials who could pay high fees",
    "goodNote": "Only they both wanted fast mail and could afford it."
   }
  },
  "passage": "R02-P1",
  "highlight": null
 },
 {
  "id": "R02-P1-10",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention the transcontinental telegraph line in paragraph 4?",
  "options": [
   "To show that the Pony Express competed with it successfully",
   "To explain why the Pony Express was no longer needed",
   "To describe how messages were sent before 1860",
   "To praise the courage of the workers who built it"
  ],
  "answer": 1,
  "explanation": "The telegraph sent messages in minutes instead of days, and within a few days the Pony Express stopped, so the author mentions it to explain why the mail service was no longer needed.",
  "ex": {
   "hint": "\"Its fate was sealed ... when workers completed the ... telegraph\" → the telegraph ended the Pony Express",
   "evidence": "Its fate was sealed in October 1861, when workers completed the transcontinental telegraph line, which could send a message across the country in minutes rather than days. Within a few days, the Pony Express stopped operating.",
   "keys": [
    "Its fate was sealed",
    "in minutes rather than days",
    "stopped operating"
   ],
   "check": "Notice what happens to the Pony Express right after the telegraph is mentioned.",
   "why": "The telegraph sent messages in minutes instead of days, and within a few days the Pony Express stopped, so the author mentions it to explain why the mail service was no longer needed.",
   "ws": [
    [
     "Its fate was sealed",
     "its end became certain"
    ],
    [
     "minutes rather than days",
     "the telegraph was much faster"
    ]
   ],
   "others": {
    "0": "The Pony Express stopped within days, so it did not compete successfully.",
    "2": "The telegraph was completed in 1861; methods before 1860 are ships and stagecoaches in paragraph 1.",
    "3": "The workers are mentioned only briefly; the author does not praise them."
   },
   "rule": "To find an author's purpose, ask what the detail does in the paragraph: explain a cause, give an example, or make a contrast.",
   "trap": {
    "bad": "To describe how messages were sent before 1860",
    "badNote": "The telegraph is another way of sending messages, so it seems to belong with the history of mail.",
    "good": "To explain why the Pony Express was no longer needed",
    "goodNote": "The next sentence says the Pony Express stopped within days."
   }
  },
  "passage": "R02-P1",
  "highlight": null
 },
 {
  "id": "R02-P2-01",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The engineering methods used to build canal locks",
   "The political career of Governor DeWitt Clinton",
   "The building of the Erie Canal and its effects",
   "The competition between canals and railroads"
  ],
  "answer": 2,
  "explanation": "Paragraphs 1 and 2 explain why and how the Erie Canal was built (\"Construction began in 1817\"), and paragraphs 3 and 4 describe what it changed (\"The canal's effects were felt almost at once\"), so the passage covers the canal's construction and its effects.",
  "ex": {
   "hint": "Main idea → the topic that runs through ALL four paragraphs: building the canal (1-2) + its results (3-4)",
   "evidence": "Construction began in 1817 and was completed in 1825.",
   "keys": [
    "Construction began"
   ],
   "check": "Read the first sentence of each paragraph and find the idea they share.",
   "why": "Paragraphs 1 and 2 explain why and how the Erie Canal was built (\"Construction began in 1817\"), and paragraphs 3 and 4 describe what it changed (\"The canal's effects were felt almost at once\"), so the passage covers the canal's construction and its effects.",
   "ws": [
    [
     "Construction began",
     "paragraph 2 = how it was built"
    ],
    [
     "effects",
     "paragraphs 3-4 = what it changed"
    ]
   ],
   "others": {
    "0": "Too narrow: locks are mentioned in only one sentence of paragraph 2.",
    "1": "Too narrow: Clinton appears only in paragraph 1 as a supporter of the plan.",
    "3": "Railroads are mentioned only in the last sentence; that is the next topic, not this one."
   },
   "rule": "A main-idea answer must cover the whole passage. Reject options that match only one paragraph or one sentence.",
   "trap": {
    "bad": "The competition between canals and railroads",
    "badNote": "It is the last thing you read, so it feels important.",
    "good": "The building of the Erie Canal and its effects",
    "goodNote": "Every paragraph is about the canal: why, how, and what happened next."
   }
  },
  "passage": "R02-P2",
  "highlight": null
 },
 {
  "id": "R02-P2-02",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"championed\" in paragraph 1 is closest in meaning to",
  "options": [
   "criticized",
   "supported",
   "designed",
   "delayed"
  ],
  "answer": 1,
  "explanation": "To champion an idea is to argue for it and promote it, so \"supported\" is closest; the phrase \"with great energy\" and the contrast with the skeptics confirm it.",
  "ex": {
   "hint": "\"championed the idea with great energy\" → pushed for it → supported",
   "evidence": "DeWitt Clinton, who later became governor of New York, championed the idea with great energy",
   "keys": [
    "championed",
    "with great energy"
   ],
   "check": "Look at the contrast in the next sentence: Skeptics were against the plan, so Clinton was on the other side.",
   "why": "To champion an idea is to argue for it and promote it, so \"supported\" is closest; the phrase \"with great energy\" and the contrast with the skeptics confirm it.",
   "ws": [
    [
     "Skeptics",
     "people on the opposite side from Clinton"
    ],
    [
     "with great energy",
     "active, positive effort"
    ]
   ],
   "others": {
    "0": "Opposite meaning: the skeptics criticized the plan, not Clinton.",
    "2": "The passage says engineers built the canal; Clinton promoted the idea, not its design.",
    "3": "Nothing suggests Clinton slowed the project; he pushed it forward."
   },
   "rule": "For vocabulary in context, replace the word with each option and check it against the clues around it, especially contrasts.",
   "trap": {
    "bad": "designed",
    "badNote": "A governor linked to a big project may seem to be its planner.",
    "good": "supported",
    "goodNote": "He promoted the idea; engineers did the design work."
   }
  },
  "passage": "R02-P2",
  "highlight": "championed"
 },
 {
  "id": "R02-P2-03",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"mocked\" in paragraph 1 is closest in meaning to",
  "options": [
   "ridiculed",
   "admired",
   "funded",
   "measured"
  ],
  "answer": 0,
  "explanation": "Skeptics doubted the canal, and calling it a mere \"ditch\" was a way of making fun of it, so \"mocked\" means \"ridiculed.\"",
  "ex": {
   "hint": "Skeptics + nickname \"Clinton's Ditch\" → made fun of it → ridiculed",
   "evidence": "Skeptics mocked the plan as \"Clinton's Ditch,\"",
   "keys": [
    "Skeptics",
    "mocked",
    "Clinton's Ditch"
   ],
   "check": "Ask who did the action: skeptics, people who doubted the plan.",
   "why": "Skeptics doubted the canal, and calling it a mere \"ditch\" was a way of making fun of it, so \"mocked\" means \"ridiculed.\"",
   "ws": [
    [
     "Skeptics",
     "people who doubt → negative action"
    ],
    [
     "Ditch",
     "an insulting word for a great canal"
    ]
   ],
   "others": {
    "1": "Opposite tone: skeptics did not admire the plan.",
    "2": "The skeptics did not pay for anything; the state financed the project.",
    "3": "The sentence is about a nickname, not about measuring the canal."
   },
   "rule": "The subject of the verb often reveals its tone. A negative subject like \"skeptics\" usually goes with a negative verb.",
   "trap": {
    "bad": "measured",
    "badNote": "\"Ditch\" makes you think of digging and size.",
    "good": "ridiculed",
    "goodNote": "A doubter calling a canal a ditch is making fun of it."
   }
  },
  "passage": "R02-P2",
  "highlight": "mocked"
 },
 {
  "id": "R02-P2-04",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, why did the state of New York pay for the canal by itself?",
  "options": [
   "Governor Clinton wanted the state to own the canal.",
   "The federal government declined to pay for it.",
   "The project was expected to be very inexpensive.",
   "Private companies had already bought the land."
  ],
  "answer": 1,
  "explanation": "The passage says the state decided to finance the canal by itself when the federal government declined to pay, so the federal refusal is the stated reason.",
  "ex": {
   "hint": "Stated detail → find \"finance the project by itself\" and read the clause just before it",
   "evidence": "when the federal government declined to pay for it, the state of New York decided to finance the project by itself",
   "keys": [
    "federal government declined to pay",
    "finance the project by itself"
   ],
   "check": "Scan paragraph 1 for \"finance\" or \"by itself\" and read the \"when\" clause.",
   "why": "The passage says the state decided to finance the canal by itself when the federal government declined to pay, so the federal refusal is the stated reason.",
   "ws": [
    [
     "when",
     "introduces the situation that led to the state's decision"
    ],
    [
     "declined",
     "refused"
    ]
   ],
   "others": {
    "0": "The passage never says Clinton wanted state ownership; it only says he supported the idea.",
    "2": "The passage never calls the project inexpensive; skeptics doubted it.",
    "3": "Private companies and land purchases are not mentioned."
   },
   "rule": "For stated-detail questions, the answer restates words in the passage. If an option adds a reason the passage does not give, reject it.",
   "trap": {
    "bad": "Governor Clinton wanted the state to own the canal.",
    "badNote": "Clinton is the main figure in the paragraph, so he seems to be the reason.",
    "good": "The federal government declined to pay for it.",
    "goodNote": "The \"when\" clause gives the reason directly."
   }
  },
  "passage": "R02-P2",
  "highlight": null
 },
 {
  "id": "R02-P2-05",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Reference",
  "question": "The word \"them\" in the phrase \"many of them\" in paragraph 2 refers to",
  "options": [
   "the locks",
   "the chambers",
   "the builders",
   "the boats"
  ],
  "answer": 2,
  "explanation": "Only people can learn engineering on the job, and the nearest plural noun for people is \"the builders,\" who lacked formal training.",
  "ex": {
   "hint": "\"Few of the builders ... so many of them learned engineering\" → them = the builders",
   "evidence": "Few of the builders had any formal training, so many of them learned engineering on the job.",
   "keys": [
    "Few of the builders",
    "many of them"
   ],
   "check": "Look back in the same sentence for a plural noun that could learn something.",
   "why": "Only people can learn engineering on the job, and the nearest plural noun for people is \"the builders,\" who lacked formal training.",
   "ws": [
    [
     "Few of the builders ... many of them",
     "same group counted two ways"
    ],
    [
     "learned",
     "the referent must be people"
    ]
   ],
   "others": {
    "0": "Locks are structures; they cannot learn engineering.",
    "1": "Chambers are parts of the locks, not people.",
    "3": "Boats are lifted by the locks; they cannot learn anything."
   },
   "rule": "A pronoun usually refers to the nearest earlier noun that agrees in number and makes sense with the verb.",
   "trap": {
    "bad": "the chambers",
    "badNote": "It is a plural noun close to the pronoun in the previous sentence.",
    "good": "the builders",
    "goodNote": "\"Learned engineering\" needs people, and the builders are in the same sentence."
   }
  },
  "passage": "R02-P2",
  "highlight": "many of them"
 },
 {
  "id": "R02-P2-06",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"sharply\" in paragraph 3 is closest in meaning to",
  "options": [
   "slowly",
   "briefly",
   "unexpectedly",
   "dramatically"
  ],
  "answer": 3,
  "explanation": "\"Fell sharply\" describes a large, sudden drop, and the paragraph stresses big changes (\"far more quickly\"), so \"dramatically\" fits.",
  "ex": {
   "hint": "cost \"fell sharply\" + effects \"almost at once\" → a big drop → dramatically",
   "evidence": "The cost of shipping freight between Buffalo and New York City fell sharply, and shipments reached the coast far more quickly than before.",
   "keys": [
    "fell sharply",
    "far more quickly"
   ],
   "check": "Ask what kind of change the paragraph describes: small or large?",
   "why": "\"Fell sharply\" describes a large, sudden drop, and the paragraph stresses big changes (\"far more quickly\"), so \"dramatically\" fits.",
   "ws": [
    [
     "almost at once",
     "fast, strong effects"
    ],
    [
     "far more",
     "a large degree of change"
    ]
   ],
   "others": {
    "0": "Opposite: the effects came \"almost at once,\" not slowly.",
    "1": "\"Briefly\" means for a short time; nothing suggests costs rose again.",
    "2": "The canal was built to cut costs, so the drop was expected, not a surprise."
   },
   "rule": "Adverbs of change (sharply, steadily, slightly) describe size and speed. Match the option to the size of the change shown in the context.",
   "trap": {
    "bad": "unexpectedly",
    "badNote": "\"Sharp\" can suggest something sudden, which feels like a surprise.",
    "good": "dramatically",
    "goodNote": "The key idea is how much costs fell, and they fell a lot."
   }
  },
  "passage": "R02-P2",
  "highlight": "sharply"
 },
 {
  "id": "R02-P2-07",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Stated detail",
  "question": "According to paragraph 3, what did farmers in western New York and Ohio do after the canal opened?",
  "options": [
   "They moved their farms closer to New York City.",
   "They bought manufactured goods from Boston.",
   "They stopped growing grain for sale.",
   "They shipped their grain east by water."
  ],
  "answer": 3,
  "explanation": "The passage says these farmers began sending their grain east by water, which the option restates.",
  "ex": {
   "hint": "Stated detail → find \"Farmers in western New York and Ohio\" → \"sending their grain east by water\"",
   "evidence": "Farmers in western New York and Ohio began sending their grain east by water, while manufactured goods traveled west to frontier markets.",
   "keys": [
    "sending their grain east by water"
   ],
   "check": "Scan paragraph 3 for the words \"Farmers\" and \"Ohio.\"",
   "why": "The passage says these farmers began sending their grain east by water, which the option restates.",
   "ws": [
    [
     "began",
     "a new activity that started because of the canal"
    ],
    [
     "while",
     "contrasts goods going east with goods going west"
    ]
   ],
   "others": {
    "0": "Nothing says farmers moved; their grain moved.",
    "1": "Manufactured goods went west, but Boston is named only as a rival port, not as a source.",
    "2": "The opposite: they kept growing grain and sold it in the east."
   },
   "rule": "Find the key words of the question in the passage and read that sentence closely. The correct option paraphrases it without adding new facts.",
   "trap": {
    "bad": "They bought manufactured goods from Boston.",
    "badNote": "It joins two real details from the paragraph in a false way.",
    "good": "They shipped their grain east by water.",
    "goodNote": "The sentence about farmers says exactly this."
   }
  },
  "passage": "R02-P2",
  "highlight": null
 },
 {
  "id": "R02-P2-08",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as a port that New York City surpassed?",
  "options": [
   "Boston",
   "Charleston",
   "Philadelphia",
   "Baltimore"
  ],
  "answer": 1,
  "explanation": "The passage lists Boston, Philadelphia, and Baltimore as the rivals New York City surpassed; Charleston does not appear in the passage at all.",
  "ex": {
   "hint": "NOT question → tick off the three cities in the list; the one left over is the answer",
   "evidence": "New York City soon became the busiest port in the nation, surpassing rivals such as Boston, Philadelphia, and Baltimore.",
   "keys": [
    "Boston, Philadelphia, and Baltimore"
   ],
   "check": "Find \"surpassing rivals\" in paragraph 3 and check each city against the list.",
   "why": "The passage lists Boston, Philadelphia, and Baltimore as the rivals New York City surpassed; Charleston does not appear in the passage at all.",
   "ws": [
    [
     "surpassing rivals such as",
     "a list of the ports that were passed"
    ]
   ],
   "others": {
    "0": "Boston is named as a rival that New York City surpassed.",
    "2": "Philadelphia is named in the same list of rivals.",
    "3": "Baltimore is the last city in the list of rivals."
   },
   "rule": "For NOT/EXCEPT questions, find each option in the passage. The three that are there are wrong answers; the one missing is correct.",
   "trap": {
    "bad": "Baltimore",
    "badNote": "Test takers who stop after the first two names may think the list ends there.",
    "good": "Charleston",
    "goodNote": "It is the only city not in the list."
   }
  },
  "passage": "R02-P2",
  "highlight": null
 },
 {
  "id": "R02-P2-09",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 4 that most of the canals built by other states",
  "options": [
   "were longer than the Erie Canal",
   "were paid for by the federal government",
   "earned less money than the Erie Canal",
   "were replaced by the Erie Canal"
  ],
  "answer": 2,
  "explanation": "If few of the other canals were as profitable as the Erie, then most of them made less money, which is a safe inference from the comparison.",
  "ex": {
   "hint": "\"few proved as profitable as the Erie\" → most earned less than the Erie",
   "evidence": "Its success encouraged other states to launch canal projects of their own, although few proved as profitable as the Erie.",
   "keys": [
    "few proved as profitable as the Erie"
   ],
   "check": "Focus on the word \"although\" and the comparison after it.",
   "why": "If few of the other canals were as profitable as the Erie, then most of them made less money, which is a safe inference from the comparison.",
   "ws": [
    [
     "although",
     "introduces a limit on the success of other canals"
    ],
    [
     "few ... as profitable as",
     "most were less profitable"
    ]
   ],
   "others": {
    "0": "The passage compares profit, not length.",
    "1": "The passage says nothing about who paid for other states' canals.",
    "3": "Other states' canals were built after the Erie and elsewhere; nothing says the Erie replaced them."
   },
   "rule": "A good inference follows directly from what the passage says; it does not add new facts. \"Few were as X as\" means most were less X.",
   "trap": {
    "bad": "were paid for by the federal government",
    "badNote": "Paragraph 1 mentions the federal government, so it seems linked.",
    "good": "earned less money than the Erie Canal",
    "goodNote": "\"Few proved as profitable\" tells you most earned less."
   }
  },
  "passage": "R02-P2",
  "highlight": null
 },
 {
  "id": "R02-P2-10",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "how railroads came to compete with the Erie Canal",
   "why DeWitt Clinton supported the canal idea",
   "how the locks of the canal were designed",
   "which towns grew along the canal route"
  ],
  "answer": 0,
  "explanation": "The passage ends by saying the railroad began to challenge the canal but gives no details, so the next paragraph most likely explains that competition.",
  "ex": {
   "hint": "Last sentence introduces a new subject (\"the railroad\") → the next paragraph develops it",
   "evidence": "Within a few decades, however, a faster and more flexible form of transportation had begun to challenge the canal's position: the railroad.",
   "keys": [
    "however",
    "challenge the canal's position",
    "the railroad"
   ],
   "check": "Read the passage's final sentence and look for a new idea that is not explained yet.",
   "why": "The passage ends by saying the railroad began to challenge the canal but gives no details, so the next paragraph most likely explains that competition.",
   "ws": [
    [
     "however",
     "a turn to a new development"
    ],
    [
     "had begun to challenge",
     "a new story that is just starting"
    ]
   ],
   "others": {
    "1": "Clinton's support was already covered in paragraph 1.",
    "2": "The locks were already described in paragraph 2.",
    "3": "The growing towns were already named in paragraph 3."
   },
   "rule": "For a following-topic question, the answer is the new idea introduced at the very end of the passage, not a topic already discussed.",
   "trap": {
    "bad": "which towns grew along the canal route",
    "badNote": "It is an interesting detail that feels unfinished.",
    "good": "how railroads came to compete with the Erie Canal",
    "goodNote": "Only the railroad is introduced at the end and left unexplained."
   }
  },
  "passage": "R02-P2",
  "highlight": null
 },
 {
  "id": "R02-P3-01",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The reasons the Articles of Confederation failed",
   "How the Constitution divides power and lets each branch limit the others",
   "The steps by which a bill becomes a federal law",
   "The history of the Supreme Court's most important decisions"
  ],
  "answer": 1,
  "explanation": "Paragraph 1 introduces the division of power, paragraphs 2 and 3 show how Congress, the president and the courts limit one another, and paragraph 4 defends the design, so the whole passage is about checks and balances.",
  "ex": {
   "hint": "Topic sentence of paragraph 1 + what every paragraph describes → checks and balances",
   "evidence": "to divide authority among three separate branches, the legislative, the executive, and the judicial, and to give each branch ways to limit the others",
   "keys": [
    "divide authority among three separate branches",
    "ways to limit the others"
   ],
   "check": "Read the last two sentences of paragraph 1, then see what paragraphs 2-4 each describe.",
   "why": "Paragraph 1 introduces the division of power, paragraphs 2 and 3 show how Congress, the president and the courts limit one another, and paragraph 4 defends the design, so the whole passage is about checks and balances.",
   "ws": [
    [
     "checks and balances",
     "the name of the passage's central subject"
    ],
    [
     "further safeguard",
     "another example of the same system, not a new topic"
    ]
   ],
   "others": {
    "0": "The Articles are mentioned only once, as background; their failure is not explained.",
    "2": "Paragraph 2 mentions bills and vetoes only as one example of a check; it is too narrow.",
    "3": "Only one case, Marbury v. Madison, is named; the passage is not a history of the Court."
   },
   "rule": "A main-idea answer must cover all the paragraphs, not just one detail or the opening background.",
   "trap": {
    "bad": "The steps by which a bill becomes a federal law",
    "badNote": "Paragraph 2 describes a bill going to the president, so this looks familiar.",
    "good": "How power is divided and checked",
    "goodNote": "The bill is only one example; paragraphs 3 and 4 are about the courts and the framers' reasoning."
   }
  },
  "passage": "R02-P3",
  "highlight": null
 },
 {
  "id": "R02-P3-02",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"wary\" in paragraph 1 is closest in meaning to",
  "options": [
   "eager",
   "proud",
   "cautious",
   "ignorant"
  ],
  "answer": 2,
  "explanation": "After fighting a war against a tyrannical monarch, the framers distrusted concentrated power, so \"wary\" means cautious or suspicious.",
  "ex": {
   "hint": "\"wary of concentrated power\" + they had just fought a tyrant → careful, distrustful",
   "evidence": "were deeply wary of concentrated power",
   "keys": [
    "wary"
   ],
   "check": "Read the next sentence: what had the framers just experienced?",
   "why": "After fighting a war against a tyrannical monarch, the framers distrusted concentrated power, so \"wary\" means cautious or suspicious.",
   "ws": [
    [
     "tyrannical",
     "a bad experience with power, so the framers distrust it"
    ],
    [
     "restrained enough to protect liberty",
     "they wanted to limit power, not embrace it"
    ]
   ],
   "others": {
    "0": "\"Eager\" is the opposite: they did not want concentrated power.",
    "1": "Being proud of power does not fit their wish to restrain it.",
    "3": "They understood power very well; they were not ignorant of it."
   },
   "rule": "For vocabulary in context, use the surrounding sentences as clues and test each option in place of the word.",
   "trap": {
    "bad": "eager",
    "badNote": "The framers wanted a strong government, so a quick reader may think they liked power.",
    "good": "cautious",
    "goodNote": "They wanted power divided and limited because they distrusted it."
   }
  },
  "passage": "R02-P3",
  "highlight": "wary"
 },
 {
  "id": "R02-P3-03",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Stated detail",
  "question": "According to paragraph 1, the plan to divide authority among three branches was influenced by",
  "options": [
   "the British Parliament",
   "a French philosopher",
   "the Articles of Confederation",
   "earlier state governments"
  ],
  "answer": 1,
  "explanation": "The passage states directly that the solution of three separate branches was influenced by the French philosopher Montesquieu.",
  "ex": {
   "hint": "Scan paragraph 1 for \"influenced by\"",
   "evidence": "Their solution, influenced by the French philosopher Montesquieu, was to divide authority among three separate branches",
   "keys": [
    "influenced by the French philosopher Montesquieu"
   ],
   "check": "Find the words \"influenced by\" in paragraph 1.",
   "why": "The passage states directly that the solution of three separate branches was influenced by the French philosopher Montesquieu.",
   "ws": [
    [
     "influenced by",
     "introduces the source of the idea"
    ]
   ],
   "others": {
    "0": "The British Parliament is not mentioned anywhere in the passage.",
    "2": "The Articles of Confederation are mentioned for their weaknesses, not as a model for the three branches.",
    "3": "Earlier state governments are never mentioned."
   },
   "rule": "For a stated-detail question, find the key phrase from the question in the passage and read that sentence exactly.",
   "trap": {
    "bad": "the Articles of Confederation",
    "badNote": "It appears in the same paragraph, just before the answer.",
    "good": "a French philosopher",
    "goodNote": "The Articles showed what to avoid; Montesquieu is named with \"influenced by\"."
   }
  },
  "passage": "R02-P3",
  "highlight": null
 },
 {
  "id": "R02-P3-04",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned in paragraph 2 as a way in which Congress or the Senate can limit another branch?",
  "options": [
   "Overriding a presidential veto",
   "Controlling federal spending",
   "Approving treaties",
   "Calling early national elections"
  ],
  "answer": 3,
  "explanation": "Paragraph 2 mentions overriding a veto, controlling spending and approving treaties, but it says nothing about calling early elections.",
  "ex": {
   "hint": "Tick off each option in paragraph 2; the one you cannot find is the answer",
   "evidence": "Congress can override it with a two-thirds vote in each chamber, a threshold that is difficult but not impossible to reach. Congress also controls federal spending, and the Senate must approve many presidential appointments, including cabinet members and federal judges, as well as treaties negotiated by the executive.",
   "keys": [
    "override it with a two-thirds vote",
    "controls federal spending",
    "treaties negotiated by the executive"
   ],
   "check": "Look for each option in paragraph 2 one at a time.",
   "why": "Paragraph 2 mentions overriding a veto, controlling spending and approving treaties, but it says nothing about calling early elections.",
   "ws": [
    [
     "also",
     "adds another power to the list"
    ],
    [
     "as well as",
     "adds one more item to the Senate's powers"
    ]
   ],
   "others": {
    "0": "Stated: Congress \"can override it with a two-thirds vote.\"",
    "1": "Stated: \"Congress also controls federal spending.\"",
    "2": "Stated: the Senate must approve \"treaties negotiated by the executive.\""
   },
   "rule": "In a NOT/EXCEPT question, three options are in the passage; eliminate them and choose the one that is missing.",
   "trap": {
    "bad": "Approving treaties",
    "badNote": "It is mentioned last, after a long list, so it is easy to overlook.",
    "good": "Calling early national elections",
    "goodNote": "Elections are never mentioned in paragraph 2."
   }
  },
  "passage": "R02-P3",
  "highlight": null
 },
 {
  "id": "R02-P3-05",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Reference",
  "question": "The word \"its\" in paragraph 2 refers to",
  "options": [
   "the president",
   "the Senate",
   "Congress",
   "a bill"
  ],
  "answer": 2,
  "explanation": "The sentence says Congress holds the power to make laws, but its authority is not absolute, so \"its\" means Congress's.",
  "ex": {
   "hint": "\"its\" = the subject of the first clause: Congress",
   "evidence": "Congress, the legislative branch, holds the power to make laws, but its authority is far from absolute.",
   "keys": [
    "Congress",
    "its authority"
   ],
   "check": "Find the noun before \"its\" that holds \"the power to make laws.\"",
   "why": "The sentence says Congress holds the power to make laws, but its authority is not absolute, so \"its\" means Congress's.",
   "ws": [
    [
     "but its authority",
     "contrast about the same subject, Congress"
    ]
   ],
   "others": {
    "0": "The president is mentioned in the next sentence, after \"its.\"",
    "1": "The Senate is only one part of Congress and is mentioned later.",
    "3": "A bill does not have authority; it is introduced in the following sentence."
   },
   "rule": "A pronoun usually refers to the nearest earlier noun that fits in number and meaning; check by substituting it.",
   "trap": {
    "bad": "the president",
    "badNote": "The president is the branch that limits Congress, so readers connect them.",
    "good": "Congress",
    "goodNote": "Substitute: \"Congress holds the power to make laws, but Congress's authority is far from absolute.\""
   }
  },
  "passage": "R02-P3",
  "highlight": "its authority"
 },
 {
  "id": "R02-P3-06",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"shield\" in paragraph 3 is closest in meaning to",
  "options": [
   "reward",
   "expose",
   "train",
   "protect"
  ],
  "answer": 3,
  "explanation": "Lifetime tenure keeps judges away from political pressure, so \"shield\" means protect.",
  "ex": {
   "hint": "\"shield them from political pressure\" → keep pressure away → protect",
   "evidence": "an arrangement designed to shield them from political pressure",
   "keys": [
    "shield them from"
   ],
   "check": "Notice the preposition \"from\": the judges are kept away from something.",
   "why": "Lifetime tenure keeps judges away from political pressure, so \"shield\" means protect.",
   "ws": [
    [
     "from political pressure",
     "something harmful being kept away"
    ],
    [
     "for life",
     "a secure position that cannot easily be taken away"
    ]
   ],
   "others": {
    "0": "Judges are not rewarded from pressure; the phrase does not make sense.",
    "1": "\"Expose\" is the opposite: it would leave them open to pressure.",
    "2": "Training has nothing to do with the judges' tenure."
   },
   "rule": "A preposition after the word (here \"from\") is often a strong clue to its meaning.",
   "trap": {
    "bad": "expose",
    "badNote": "It also goes with pressure and danger, but in the opposite direction.",
    "good": "protect",
    "goodNote": "\"Protect them from pressure\" keeps the meaning of the sentence."
   }
  },
  "passage": "R02-P3",
  "highlight": "shield"
 },
 {
  "id": "R02-P3-07",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that the framers believed judges who could easily be removed from office would",
  "options": [
   "be more qualified to interpret the law",
   "be more vulnerable to political influence",
   "refuse to review executive actions",
   "stay in office longer than necessary"
  ],
  "answer": 1,
  "explanation": "If long tenure protects judges from political pressure, the framers must have thought that judges who could easily lose their jobs would give in to such pressure more easily.",
  "ex": {
   "hint": "Lifetime tenure is \"designed to shield them from political pressure\" → without it, pressure would reach them",
   "evidence": "which in practice means that they may hold office for life, an arrangement designed to shield them from political pressure",
   "keys": [
    "hold office for life",
    "shield them from political pressure"
   ],
   "check": "Ask why the framers gave judges lifetime tenure, then reverse it.",
   "why": "If long tenure protects judges from political pressure, the framers must have thought that judges who could easily lose their jobs would give in to such pressure more easily.",
   "ws": [
    [
     "designed to",
     "states the purpose of the arrangement"
    ]
   ],
   "others": {
    "0": "The passage links tenure to independence, not to the judges' qualifications.",
    "2": "Nothing suggests removable judges would refuse to review actions; this is not supported.",
    "3": "Judges who could easily be removed would probably stay for a shorter time, not longer."
   },
   "rule": "An inference answer follows logically from what is stated; it is not written in the passage but must not go beyond it.",
   "trap": {
    "bad": "stay in office longer than necessary",
    "badNote": "It repeats the idea of time in office from the passage.",
    "good": "be more vulnerable to political influence",
    "goodNote": "It is the reverse of the stated purpose: tenure shields them from pressure."
   }
  },
  "passage": "R02-P3",
  "highlight": null
 },
 {
  "id": "R02-P3-08",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Organization & location",
  "question": "Where in the passage does the author explain how the judicial branch itself can be limited?",
  "options": [
   "The end of paragraph 3",
   "The beginning of paragraph 3",
   "The end of paragraph 2",
   "The beginning of paragraph 4"
  ],
  "answer": 0,
  "explanation": "The last sentence of paragraph 3 says the courts are themselves checked, because judges can be impeached and the Constitution can be amended.",
  "ex": {
   "hint": "Look for \"the courts are themselves checked\"",
   "evidence": "Yet the courts are themselves checked, since Congress may impeach and remove judges, and the Constitution can be amended to overturn a judicial interpretation.",
   "keys": [
    "the courts are themselves checked",
    "impeach and remove judges"
   ],
   "check": "Find the paragraph about the courts and read its last sentence.",
   "why": "The last sentence of paragraph 3 says the courts are themselves checked, because judges can be impeached and the Constitution can be amended.",
   "ws": [
    [
     "Yet",
     "turns from the courts' power to the limits on that power"
    ],
    [
     "themselves checked",
     "the checker is also checked"
    ]
   ],
   "others": {
    "1": "The beginning of paragraph 3 presents the courts as a safeguard against the other branches (life tenure, judicial review), not the limits on the courts themselves.",
    "2": "The end of paragraph 2 says the Senate approves federal judges; that is a step in choosing judges, not a limit on the courts' power.",
    "3": "The beginning of paragraph 4 reports critics' complaint that the whole design is slow, not how the courts are checked."
   },
   "rule": "For a location question, identify the paragraph's main subject and then scan for the exact idea asked about.",
   "trap": {
    "bad": "The end of paragraph 2",
    "badNote": "It mentions federal judges being approved by the Senate.",
    "good": "The end of paragraph 3",
    "goodNote": "Approving judges is a step in choosing them; the limits on the courts come in the last sentence of paragraph 3."
   }
  },
  "passage": "R02-P3",
  "highlight": null
 },
 {
  "id": "R02-P3-09",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Tone & attitude",
  "question": "The author's attitude toward the system of checks and balances can best be described as",
  "options": [
   "informative and generally respectful",
   "openly hostile",
   "amused and dismissive",
   "anxious and pessimistic"
  ],
  "answer": 0,
  "explanation": "The author explains the system calmly and uses approving words such as \"safeguard\" and \"cornerstone,\" while presenting the critics' complaint without mocking it.",
  "ex": {
   "hint": "Neutral facts + positive words (\"safeguard\", \"cornerstone\") → informative, respectful",
   "evidence": "The judiciary provides a further safeguard.",
   "keys": [
    "further safeguard"
   ],
   "check": "Look at the adjectives and nouns the author uses for the system.",
   "why": "The author explains the system calmly and uses approving words such as \"safeguard\" and \"cornerstone,\" while presenting the critics' complaint without mocking it.",
   "ws": [
    [
     "safeguard",
     "a positive word for the system"
    ],
    [
     "cornerstone",
     "shows the author sees it as essential"
    ]
   ],
   "others": {
    "1": "The author never attacks the system; the criticism is reported as the critics' view.",
    "2": "Nothing in the passage is humorous or dismissive.",
    "3": "The author does not predict bad outcomes or express worry."
   },
   "rule": "Judge tone from the writer's own word choices across the whole passage, not from opinions the writer only reports.",
   "trap": {
    "bad": "openly hostile",
    "badNote": "Paragraph 4 opens with critics' complaints about deadlock.",
    "good": "informative and generally respectful",
    "goodNote": "The complaint belongs to critics, and the author answers it with the framers' reasoning."
   }
  },
  "passage": "R02-P3",
  "highlight": null
 },
 {
  "id": "R02-P3-10",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Organization & location",
  "question": "How is the information in paragraph 4 organized?",
  "options": [
   "Several examples are given, followed by a definition.",
   "A problem is described and then solved by a new law.",
   "A criticism is presented and then answered with the framers' reasoning.",
   "Two historical events are compared in the order they occurred."
  ],
  "answer": 2,
  "explanation": "Paragraph 4 first states the critics' complaint that the system is slow, then uses \"however\" to turn to the framers' view, supported by Madison's argument, that this friction is intentional.",
  "ex": {
   "hint": "\"Critics have sometimes complained\" ... \"however\" → criticism, then response",
   "evidence": "Critics have sometimes complained that this intricate design makes government slow and prone to deadlock. To many of the framers, however, such friction was not a flaw but a deliberate feature.",
   "keys": [
    "Critics have sometimes complained",
    "however",
    "not a flaw but a deliberate feature"
   ],
   "check": "Notice the first sentence and the signal word at the start of the second.",
   "why": "Paragraph 4 first states the critics' complaint that the system is slow, then uses \"however\" to turn to the framers' view, supported by Madison's argument, that this friction is intentional.",
   "ws": [
    [
     "Critics have sometimes complained",
     "introduces an objection"
    ],
    [
     "however",
     "signals the answer to that objection"
    ],
    [
     "In this view",
     "sums up the framers' response"
    ]
   ],
   "others": {
    "0": "No definition is given, and there is only one objection, not a list of examples.",
    "1": "The paragraph proposes no new law; the friction is defended, not solved.",
    "3": "No historical events are compared; Madison's words are an argument, not an event."
   },
   "rule": "For organization questions, follow the signal words (however, in this view) to see how each sentence relates to the one before it.",
   "trap": {
    "bad": "A problem is described and then solved by a new law.",
    "badNote": "The paragraph does begin with a problem, slowness and deadlock.",
    "good": "A criticism is answered with the framers' reasoning",
    "goodNote": "The \"problem\" is not solved; it is defended as a deliberate feature."
   }
  },
  "passage": "R02-P3",
  "highlight": null
 },
 {
  "id": "R02-P4-01",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The reasons Southern lawmakers opposed the settlement of the West",
   "The farming methods that allowed families to survive droughts on the Plains",
   "The role that railroad companies played in settling the American West",
   "The origins, terms, and mixed results of a law that gave land to settlers"
  ],
  "answer": 3,
  "explanation": "Every paragraph is about the Homestead Act: how it came to pass, what it required, how settlers coped on the Plains, and its ambiguous legacy.",
  "ex": {
   "hint": "Main idea → cover all 4 paragraphs: why passed (P1), terms (P2), hardships (P3), legacy (P4)",
   "evidence": "in 1862 President Abraham Lincoln signed the Homestead Act into law",
   "keys": [
    "signed the Homestead Act into law"
   ],
   "check": "Read the first sentence of each paragraph and find the one topic they all share.",
   "why": "Every paragraph is about the Homestead Act: how it came to pass, what it required, how settlers coped on the Plains, and its ambiguous legacy.",
   "ws": [
    [
     "Homestead Act",
     "the topic named in paragraph 1"
    ],
    [
     "legacy is therefore ambiguous",
     "the last paragraph judges the results as mixed"
    ]
   ],
   "others": {
    "0": "Too narrow: Southern opposition is only the background in paragraph 1.",
    "1": "Too narrow: farming methods appear in only one sentence of paragraph 3.",
    "2": "Too narrow: railroads are mentioned once, in paragraph 4, as a side point."
   },
   "rule": "The main idea must fit the whole passage. An option that matches only one paragraph or one sentence is too narrow.",
   "trap": {
    "bad": "Farming methods for droughts on the Plains",
    "badNote": "Paragraph 3 is vivid and detailed, so it feels important.",
    "good": "The Homestead Act: origins, terms, results",
    "goodNote": "Only this option covers paragraphs 1, 2, 3 and 4 together."
   }
  },
  "passage": "R02-P4",
  "highlight": null
 },
 {
  "id": "R02-P4-02",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"stalled\" in paragraph 1 is closest in meaning to",
  "options": [
   "gained support",
   "were revised",
   "made no progress",
   "passed quickly"
  ],
  "answer": 2,
  "explanation": "The proposals met strong opposition for decades and became law only after that opposition disappeared, so they made no progress.",
  "ex": {
   "hint": "\"stalled\" + \"Much of the opposition\" → proposals stopped moving",
   "evidence": "For decades before the Civil War, proposals to give public land in the West to ordinary settlers stalled in Congress. Much of the opposition came from Southern lawmakers",
   "keys": [
    "stalled in Congress",
    "opposition"
   ],
   "check": "Look at the next sentence: it explains what happened to the proposals and why.",
   "why": "The proposals met strong opposition for decades and became law only after that opposition disappeared, so they made no progress.",
   "ws": [
    [
     "For decades",
     "a long time without a result"
    ],
    [
     "opposition",
     "something blocked the proposals"
    ]
   ],
   "others": {
    "0": "Opposite: the next sentence describes opposition, not support.",
    "1": "Not supported: nothing says the proposals were changed, only that they were blocked.",
    "3": "Opposite: they were blocked for decades, not passed quickly."
   },
   "rule": "For a vocabulary question, use the sentences around the word. Put each option in place of the word and keep the one that fits the logic.",
   "trap": {
    "bad": "were revised",
    "badNote": "Bills in Congress are often revised, so it sounds natural.",
    "good": "made no progress",
    "goodNote": "\"For decades\" and \"opposition\" show the proposals were stuck."
   }
  },
  "passage": "R02-P4",
  "highlight": "stalled"
 },
 {
  "id": "R02-P4-03",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"stipulated\" in paragraph 2 is closest in meaning to",
  "options": [
   "assumed",
   "recommended",
   "specified",
   "prohibited"
  ],
  "answer": 2,
  "explanation": "The next sentence calls them \"these conditions,\" so the law stated them as firm requirements; \"specified\" means stated exactly as a requirement.",
  "ex": {
   "hint": "\"The law stipulated that each claimant live...\" → the law set these as conditions",
   "evidence": "The law stipulated that each claimant live on the land for five years, build a dwelling there, and bring part of the acreage under cultivation. Once these conditions were met",
   "keys": [
    "stipulated",
    "Once these conditions were met"
   ],
   "check": "Find how the next sentence refers back to the things the law stipulated.",
   "why": "The next sentence calls them \"these conditions,\" so the law stated them as firm requirements; \"specified\" means stated exactly as a requirement.",
   "ws": [
    [
     "these conditions",
     "the stipulated items are requirements"
    ]
   ],
   "others": {
    "0": "Wrong meaning: a law does not guess or assume; it sets rules.",
    "1": "Too weak: a recommendation is optional, but these were conditions for getting title.",
    "3": "Opposite: the law required these actions; it did not forbid them."
   },
   "rule": "For a vocabulary question, use the sentences around the word. Put each option in place of the word and keep the one that fits the logic.",
   "trap": {
    "bad": "recommended",
    "badNote": "It also introduces what someone should do, so it seems close.",
    "good": "specified",
    "goodNote": "\"Conditions\" that must be \"met\" are requirements, not advice."
   }
  },
  "passage": "R02-P4",
  "highlight": "stipulated"
 },
 {
  "id": "R02-P4-04",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Reference",
  "question": "The word \"which\" in the phrase \"which could then be sold\" in paragraph 2 refers to",
  "options": [
   "the filing fee",
   "the homesteader",
   "the five years",
   "the property"
  ],
  "answer": 3,
  "explanation": "\"Which\" follows \"the property\" directly, and only land can be sold, mortgaged, and left to heirs.",
  "ex": {
   "hint": "\"full title to the property, which could then be sold, mortgaged, or passed on\" → the nearest noun that can be sold",
   "evidence": "received full title to the property, which could then be sold, mortgaged, or passed on to heirs",
   "keys": [
    "the property, which"
   ],
   "check": "Look at the noun right before \"which\" and test it with \"sold, mortgaged, or passed on to heirs.\"",
   "why": "\"Which\" follows \"the property\" directly, and only land can be sold, mortgaged, and left to heirs.",
   "ws": [
    [
     "mortgaged",
     "only property can be mortgaged"
    ],
    [
     "passed on to heirs",
     "something owned and inherited"
    ]
   ],
   "others": {
    "0": "A fee is paid, not mortgaged or passed on to heirs.",
    "1": "A person cannot be sold or mortgaged; the homesteader is the one who receives title.",
    "2": "A period of time cannot be sold or inherited."
   },
   "rule": "A relative pronoun like \"which\" usually refers to the noun just before it. Check that the verb after it makes sense with that noun.",
   "trap": {
    "bad": "the homesteader",
    "badNote": "The homesteader is the subject of the sentence, so it feels like the focus.",
    "good": "the property",
    "goodNote": "It sits right before \"which\" and fits \"sold, mortgaged.\""
   }
  },
  "passage": "R02-P4",
  "highlight": "which could then be sold"
 },
 {
  "id": "R02-P4-05",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as a requirement for obtaining title to a homestead?",
  "options": [
   "Living on the land for five years",
   "Building a home on the claim",
   "Farming part of the land",
   "Showing previous farming experience"
  ],
  "answer": 3,
  "explanation": "The law listed residence, a dwelling, and cultivation; it never required settlers to prove earlier farming experience.",
  "ex": {
   "hint": "NOT question → tick off the three items in the \"stipulated\" list; the leftover is the answer",
   "evidence": "The law stipulated that each claimant live on the land for five years, build a dwelling there, and bring part of the acreage under cultivation.",
   "keys": [
    "live on the land for five years",
    "build a dwelling there",
    "bring part of the acreage under cultivation"
   ],
   "check": "Find the sentence that lists the requirements and match each option to it.",
   "why": "The law listed residence, a dwelling, and cultivation; it never required settlers to prove earlier farming experience.",
   "ws": [
    [
     "stipulated",
     "a list of legal requirements follows"
    ]
   ],
   "others": {
    "0": "Stated: \"live on the land for five years.\"",
    "1": "Stated: \"build a dwelling there\" (dwelling = home).",
    "2": "Stated: \"bring part of the acreage under cultivation\" (cultivation = farming)."
   },
   "rule": "For NOT/EXCEPT questions, find the three options that are in the passage (often in one list) and choose the one that is missing.",
   "trap": {
    "bad": "Farming part of the land",
    "badNote": "The passage says \"cultivation,\" not \"farming,\" so the match is easy to miss.",
    "good": "Showing previous farming experience",
    "goodNote": "Experience is never mentioned; cultivation means farming the land."
   }
  },
  "passage": "R02-P4",
  "highlight": null
 },
 {
  "id": "R02-P4-06",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 2 that a settler who bought a claim after six months",
  "options": [
   "paid nothing except the filing fee",
   "became the owner sooner than a settler who met the residence requirement",
   "was allowed to claim more than one quarter section",
   "did not need to be a citizen or declare the intention to become one"
  ],
  "answer": 1,
  "explanation": "The usual route took five years of residence, while buying was possible after \"only six months,\" so the buyer owned the land much sooner.",
  "ex": {
   "hint": "six months < five years → buying the claim was a faster route to ownership",
   "evidence": "Alternatively, after only six months of residence, a settler could purchase the claim outright at $1.25 per acre.",
   "keys": [
    "Alternatively",
    "after only six months",
    "purchase the claim outright"
   ],
   "check": "Compare the six months here with the five years required in the earlier sentence.",
   "why": "The usual route took five years of residence, while buying was possible after \"only six months,\" so the buyer owned the land much sooner.",
   "ws": [
    [
     "Alternatively",
     "a second way to get the land"
    ],
    [
     "only six months",
     "shorter than the five years"
    ]
   ],
   "others": {
    "0": "Contradicted: this settler paid $1.25 per acre, far more than a filing fee.",
    "2": "Not supported: the claim was still 160 acres; nothing allows more than one quarter section.",
    "3": "Not supported: the citizenship rule applied to every applicant; buying did not remove it."
   },
   "rule": "An inference must follow from the passage's facts. Combine two stated facts (here, six months vs. five years) instead of adding outside ideas.",
   "trap": {
    "bad": "paid nothing except the filing fee",
    "badNote": "The filing fee is in the sentence just before, so it is easy to mix the two routes.",
    "good": "owned the land sooner",
    "goodNote": "\"Only six months\" is contrasted with five years of residence."
   }
  },
  "passage": "R02-P4",
  "highlight": null
 },
 {
  "id": "R02-P4-07",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, many settlers on the Great Plains built houses of sod because",
  "options": [
   "local laws banned the cutting of timber",
   "the region had few trees to supply lumber",
   "sod houses could easily be moved to a new claim",
   "the Homestead Act required houses made of earth"
  ],
  "answer": 1,
  "explanation": "The passage says the region was \"largely treeless,\" so settlers used blocks of turf instead of wood.",
  "ex": {
   "hint": "\"largely treeless, so ... sod houses\" → no trees, so no wood",
   "evidence": "The region was largely treeless, so many newcomers cut blocks of prairie turf to build sod houses",
   "keys": [
    "largely treeless, so",
    "sod houses"
   ],
   "check": "Find the words \"sod houses\" and read what comes just before \"so.\"",
   "why": "The passage says the region was \"largely treeless,\" so settlers used blocks of turf instead of wood.",
   "ws": [
    [
     "so",
     "result: cause comes before it"
    ],
    [
     "treeless",
     "no trees for lumber"
    ]
   ],
   "others": {
    "0": "Not stated: no law against cutting timber is mentioned; there simply were few trees.",
    "2": "Not stated: nothing says sod houses could be moved.",
    "3": "Not stated: the act required a dwelling, not a particular material."
   },
   "rule": "For a stated detail question, scan for the key words, then read the whole sentence. The answer restates the passage in different words.",
   "trap": {
    "bad": "the Homestead Act required houses made of earth",
    "badNote": "The act did require a dwelling, so the idea sounds familiar.",
    "good": "few trees for lumber",
    "goodNote": "\"Treeless, so\" gives the reason directly."
   }
  },
  "passage": "R02-P4",
  "highlight": null
 },
 {
  "id": "R02-P4-08",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that, compared with the Great Plains, Ohio",
  "options": [
   "usually received more dependable rainfall",
   "had far fewer settlers who farmed",
   "offered homesteads of a larger size",
   "had soil that required windmills to water"
  ],
  "answer": 0,
  "explanation": "The sentence blames the Plains' failure on scant, erratic rainfall, and it comes right after \"Water posed an even greater challenge,\" so Ohio must have had more reliable rain.",
  "ex": {
   "hint": "same 160 acres: enough in Ohio, not enough on the Plains \"where rainfall was scant and notoriously erratic\" → Ohio had better rain",
   "evidence": "A quarter section that could comfortably sustain a family in Ohio often proved inadequate on the Plains, where rainfall was scant and notoriously erratic.",
   "keys": [
    "comfortably sustain a family in Ohio",
    "inadequate on the Plains",
    "scant and notoriously erratic"
   ],
   "check": "Find why the same quarter section worked in Ohio but failed on the Plains.",
   "why": "The sentence blames the Plains' failure on scant, erratic rainfall, and it comes right after \"Water posed an even greater challenge,\" so Ohio must have had more reliable rain.",
   "ws": [
    [
     "Water posed an even greater challenge",
     "water is the difference being discussed"
    ],
    [
     "scant and notoriously erratic",
     "little and unpredictable rain"
    ]
   ],
   "others": {
    "1": "Not supported: the passage says nothing about how many people farmed in Ohio.",
    "2": "Contradicted: a quarter section is the same 160 acres in both places.",
    "3": "Not supported: windmills are linked to the Plains, not to Ohio."
   },
   "rule": "An inference must follow from the passage's facts. Look at what is contrasted and why, and do not add details the passage does not give.",
   "trap": {
    "bad": "offered homesteads of a larger size",
    "badNote": "A family could live well there, so it seems the land was bigger.",
    "good": "more dependable rainfall",
    "goodNote": "The same quarter section is used; only the rainfall differs."
   }
  },
  "passage": "R02-P4",
  "highlight": null
 },
 {
  "id": "R02-P4-09",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention speculators and cattle companies in paragraph 4?",
  "options": [
   "To show that the act did not benefit only the families it was meant to help",
   "To explain how barbed wire came to be used on the Great Plains",
   "To argue that the act should have given land only to railroads",
   "To describe how settlers raised money to pay their filing fees"
  ],
  "answer": 0,
  "explanation": "The author first calls the legacy \"ambiguous\" and then gives speculators and cattle companies as examples of groups that used loopholes to gain land meant for settlers.",
  "ex": {
   "hint": "\"legacy is therefore ambiguous\" + \"exploited its loopholes\" → example of a downside",
   "evidence": "The act's legacy is therefore ambiguous. Speculators and cattle companies exploited its loopholes",
   "keys": [
    "ambiguous",
    "exploited its loopholes"
   ],
   "check": "Read the sentence before the example: the author states the point that the example supports.",
   "why": "The author first calls the legacy \"ambiguous\" and then gives speculators and cattle companies as examples of groups that used loopholes to gain land meant for settlers.",
   "ws": [
    [
     "ambiguous",
     "both good and bad results"
    ],
    [
     "exploited",
     "used unfairly for their own gain"
    ]
   ],
   "others": {
    "1": "Barbed wire is discussed in paragraph 3, not with speculators.",
    "2": "The author never argues that railroads should have received all the land.",
    "3": "Filing fees are in paragraph 2; speculators are not connected to settlers raising money."
   },
   "rule": "For an author's purpose question, ask what point the detail supports. The answer is usually stated in the sentence just before or after the example.",
   "trap": {
    "bad": "To argue that land should go only to railroads",
    "badNote": "Railroads appear in the same sentence, so the option looks linked.",
    "good": "To show others also benefited from the act",
    "goodNote": "The example follows \"legacy is therefore ambiguous.\""
   }
  },
  "passage": "R02-P4",
  "highlight": null
 },
 {
  "id": "R02-P4-10",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "the construction of the first transcontinental railroad",
   "later laws that increased the size of homesteads in dry regions",
   "the debates over slavery that led to the Civil War",
   "the daily routines of families living in sod houses"
  ],
  "answer": 1,
  "explanation": "The passage ends by introducing \"several laws that enlarged the acreage,\" so the next paragraph would most likely explain those laws.",
  "ex": {
   "hint": "last sentence → \"Congress eventually passed several laws that enlarged the acreage\" → next: those laws",
   "evidence": "Recognizing that 160 acres was poorly suited to arid country, Congress eventually passed several laws that enlarged the acreage available to settlers farther west.",
   "keys": [
    "several laws that enlarged the acreage",
    "farther west"
   ],
   "check": "Read the final sentence of the passage: it introduces the next topic.",
   "why": "The passage ends by introducing \"several laws that enlarged the acreage,\" so the next paragraph would most likely explain those laws.",
   "ws": [
    [
     "eventually passed several laws",
     "a new topic is introduced at the end"
    ],
    [
     "arid country",
     "dry regions"
    ]
   ],
   "others": {
    "0": "Railroads were mentioned only briefly in paragraph 4 and are not where the passage is heading.",
    "2": "The debates over slavery belong to paragraph 1, the beginning of the story.",
    "3": "Sod houses were covered in paragraph 3; the passage has moved on to later laws."
   },
   "rule": "For a following-topic question, look at the last sentence. It usually introduces the topic that the next paragraph develops.",
   "trap": {
    "bad": "daily routines in sod houses",
    "badNote": "Sod houses are a memorable detail from paragraph 3.",
    "good": "later laws enlarging homesteads",
    "goodNote": "The last sentence points forward to these laws."
   }
  },
  "passage": "R02-P4",
  "highlight": null
 },
 {
  "id": "R02-P5-01",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The reasons the framers created a Congress with two chambers",
   "The role of journalists in exposing corruption in the Senate",
   "How and why the method of choosing senators was changed",
   "The procedures governors follow to fill vacant Senate seats"
  ],
  "answer": 2,
  "explanation": "The passage explains the original system of selection by legislatures, why it was criticized, how reformers pushed for change and how the Seventeenth Amendment replaced it, so the option covers the whole passage.",
  "ex": {
   "hint": "Original method (P1) → criticism (P2) → reform efforts (P3) → amendment (P4) → debate (P5)",
   "evidence": "Under the Constitution as originally ratified, senators were not chosen directly by the voters but were elected by the legislatures of their states.",
   "keys": [
    "originally ratified",
    "elected by the legislatures of their states"
   ],
   "check": "Look at what every paragraph has in common: the way senators are chosen.",
   "why": "The passage explains the original system of selection by legislatures, why it was criticized, how reformers pushed for change and how the Seventeenth Amendment replaced it, so the option covers the whole passage.",
   "ws": [
    [
     "originally ratified",
     "starts with the old method"
    ],
    [
     "Reformers pursued change",
     "the passage moves toward the reform"
    ],
    [
     "Assessments of the reform",
     "ends by judging the change"
    ]
   ],
   "others": {
    "0": "The framers' reasons concern only how senators were chosen, in paragraph 1; a two-chamber Congress is not the topic.",
    "1": "Phillips's magazine articles are one example in paragraph 2, too narrow for the whole passage.",
    "3": "Vacancies are a single detail of the amendment in paragraph 4."
   },
   "rule": "The main idea must fit every paragraph; an option built on one example or one detail is too narrow.",
   "trap": {
    "bad": "The role of journalists in exposing corruption",
    "badNote": "Phillips and his articles are the most vivid detail.",
    "good": "How and why senators' election was changed",
    "goodNote": "Every paragraph is about the method of choosing senators."
   }
  },
  "passage": "R02-P5",
  "highlight": null
 },
 {
  "id": "R02-P5-02",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"tangible\" in paragraph 1 is closest in meaning to",
  "options": [
   "concrete",
   "temporary",
   "secret",
   "minor"
  ],
  "answer": 0,
  "explanation": "The framers wanted state governments to have a real, definite share in the national government, and \"concrete\" means real and definite.",
  "ex": {
   "hint": "tangible stake → a real, concrete share in the national system",
   "evidence": "the method would give state governments a tangible stake in the new national system",
   "keys": [
    "tangible stake"
   ],
   "check": "Ask what kind of stake the framers wanted the states to have.",
   "why": "The framers wanted state governments to have a real, definite share in the national government, and \"concrete\" means real and definite.",
   "ws": [
    [
     "give state governments",
     "the states receive something real"
    ],
    [
     "stake in the new national system",
     "a share or interest in the system"
    ]
   ],
   "others": {
    "1": "Nothing suggests the framers meant the states' role to be short-lived.",
    "2": "The legislatures' choice was open and official, not hidden.",
    "3": "The framers wanted a meaningful role for the states, not a small one."
   },
   "rule": "Replace the word with each option; the right one keeps the writer's purpose (here, giving the states a real role).",
   "trap": {
    "bad": "minor",
    "badNote": "A \"stake\" can be small, so a size word seems to fit.",
    "good": "concrete",
    "goodNote": "The point is that the states' role was real and definite."
   }
  },
  "passage": "R02-P5",
  "highlight": "tangible"
 },
 {
  "id": "R02-P5-03",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"temper\" in paragraph 1 is closest in meaning to",
  "options": [
   "reveal",
   "imitate",
   "provoke",
   "moderate"
  ],
  "answer": 3,
  "explanation": "A Senate shielded from popular pressure was expected to restrain or soften the hasty tendencies of the House, which is what \"moderate\" means as a verb.",
  "ex": {
   "hint": "insulated from popular pressure → calm, restrain → moderate",
   "evidence": "In addition, a chamber insulated from immediate popular pressure was expected to temper the more impetuous inclinations of the House of Representatives.",
   "keys": [
    "insulated from immediate popular pressure",
    "temper the more impetuous inclinations"
   ],
   "check": "Notice that a calm chamber acts on the \"impetuous\" (hasty) House.",
   "why": "A Senate shielded from popular pressure was expected to restrain or soften the hasty tendencies of the House, which is what \"moderate\" means as a verb.",
   "ws": [
    [
     "insulated from immediate popular pressure",
     "the Senate is calmer"
    ],
    [
     "impetuous",
     "hasty; the thing to be controlled"
    ]
   ],
   "others": {
    "0": "The Senate was meant to check hasty tendencies, not to expose them.",
    "1": "An insulated chamber was meant to differ from the House, not copy it.",
    "2": "Provoking would make hasty tendencies stronger, the opposite of the framers' aim."
   },
   "rule": "For a verb, check its object and the logic of the sentence: a calm body acting on hasty impulses restrains them.",
   "trap": {
    "bad": "provoke",
    "badNote": "\"Temper\" also means anger, which suggests stirring things up.",
    "good": "moderate",
    "goodNote": "A calm chamber softens the House's hasty impulses."
   }
  },
  "passage": "R02-P5",
  "highlight": "temper"
 },
 {
  "id": "R02-P5-04",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Reference",
  "question": "The word \"those\" in paragraph 2 refers to",
  "options": [
   "seats",
   "interests",
   "votes",
   "cases"
  ],
  "answer": 2,
  "explanation": "The sentence compares the legislators' votes with the votes of all the voters, so \"those\" stands for \"votes.\"",
  "ex": {
   "hint": "\"whose votes were far easier to influence than those of an entire electorate\" → votes vs. votes",
   "evidence": "whose votes were far easier to influence than those of an entire electorate",
   "keys": [
    "votes",
    "those of an entire electorate"
   ],
   "check": "Find the plural noun that is being compared with \"an entire electorate.\"",
   "why": "The sentence compares the legislators' votes with the votes of all the voters, so \"those\" stands for \"votes.\"",
   "ws": [
    [
     "far easier to influence than",
     "a comparison of two similar things"
    ],
    [
     "those of",
     "replaces a plural noun already used"
    ]
   ],
   "others": {
    "0": "Interests wanted to win seats, but the electorate does not have seats to influence.",
    "1": "The interests are the ones doing the influencing, not what is compared with the electorate.",
    "3": "\"Cases\" names instances of bribery; it is not compared with an electorate."
   },
   "rule": "In a comparison (easier than those of ...), \"those\" repeats the noun on the other side of \"than.\"",
   "trap": {
    "bad": "interests",
    "badNote": "\"Corporate interests\" is the subject of the sentence.",
    "good": "votes",
    "goodNote": "\"votes ... than those of an entire electorate\""
   }
  },
  "passage": "R02-P5",
  "highlight": "those of an entire electorate"
 },
 {
  "id": "R02-P5-05",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as a problem with the selection of senators by state legislatures?",
  "options": [
   "It sometimes left a state without full representation in the Senate.",
   "It gave less populous states an unfair advantage in the Senate.",
   "It took legislators' attention away from their usual work.",
   "It allowed wealthy interests to win seats through improper influence."
  ],
  "answer": 1,
  "explanation": "Paragraph 2 names vacant seats, distraction from lawmaking and the buying of influence, but it never complains about small states having an advantage.",
  "ex": {
   "hint": "Tick off the problems in paragraph 2: vacant seat, distraction, corporate money",
   "evidence": "Rival factions in a legislature sometimes deadlocked for months, occasionally leaving a state with a vacant seat for long periods, and such protracted contests also distracted legislators from the ordinary business of lawmaking. Critics further charged that wealthy corporate interests could secure seats by courting, and in some notorious cases bribing, a small number of legislators",
   "keys": [
    "leaving a state with a vacant seat",
    "distracted legislators from the ordinary business of lawmaking",
    "bribing"
   ],
   "check": "Match each option with a sentence in paragraph 2 and cross it out.",
   "why": "Paragraph 2 names vacant seats, distraction from lawmaking and the buying of influence, but it never complains about small states having an advantage.",
   "ws": [
    [
     "also",
     "adds a second problem"
    ],
    [
     "Critics further charged",
     "adds a third problem"
    ]
   ],
   "others": {
    "0": "Stated: deadlocks left \"a state with a vacant seat for long periods.\"",
    "2": "Stated: the contests \"distracted legislators from the ordinary business of lawmaking.\"",
    "3": "Stated: corporate interests could win seats by courting and \"bribing\" legislators."
   },
   "rule": "For NOT/EXCEPT, find and cross out the three options the passage states; the remaining one is the answer, even if it sounds true in real life.",
   "trap": {
    "bad": "It gave less populous states an unfair advantage",
    "badNote": "It is a familiar complaint about the Senate, so it feels like it belongs.",
    "good": "Not in the passage",
    "goodNote": "The passage lists only vacancies, distraction and improper influence."
   }
  },
  "passage": "R02-P5",
  "highlight": null
 },
 {
  "id": "R02-P5-06",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that the Oregon system",
  "options": [
   "did not legally bind legislators to follow the voters' choice",
   "was passed by Congress as a national law in 1912",
   "removed state legislatures from the selection process entirely",
   "was opposed by most of the voters who took part in it"
  ],
  "answer": 0,
  "explanation": "Candidates were only encouraged to promise to honor the voters' choice, and senators were chosen by the voters only \"in effect,\" so legislators still cast the formal vote and were not legally required to follow the primary.",
  "ex": {
   "hint": "\"encouraged to pledge\" + \"in effect\" → the voters chose, but only through a promise",
   "evidence": "candidates for the legislature were encouraged to pledge that they would honor the popular choice, so that many senators were in effect selected by the voters",
   "keys": [
    "encouraged to pledge",
    "in effect"
   ],
   "check": "Ask who formally made the choice under the Oregon system and what made them follow the voters.",
   "why": "Candidates were only encouraged to promise to honor the voters' choice, and senators were chosen by the voters only \"in effect,\" so legislators still cast the formal vote and were not legally required to follow the primary.",
   "ws": [
    [
     "encouraged to pledge",
     "a promise, not a legal duty"
    ],
    [
     "in effect",
     "in practice, though not officially"
    ]
   ],
   "others": {
    "1": "The Oregon system was a state practice; Congress approved the amendment in 1912, not this system.",
    "2": "Legislators still cast the votes; they merely pledged to follow the primary.",
    "3": "Voters expressed their preference in it; nothing suggests they opposed it."
   },
   "rule": "An inference goes one small step beyond the text; words like \"encouraged\" and \"in effect\" show that something was informal rather than required.",
   "trap": {
    "bad": "removed state legislatures from the selection",
    "badNote": "The voters seemed to decide, so legislatures look irrelevant.",
    "good": "did not legally bind legislators",
    "goodNote": "They only pledged; senators were chosen this way \"in effect.\""
   }
  },
  "passage": "R02-P5",
  "highlight": null
 },
 {
  "id": "R02-P5-07",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, why did many senators regard a national convention with apprehension?",
  "options": [
   "It would give the House control over amendments.",
   "It might consider matters other than the election of senators.",
   "It would require every state to adopt the Oregon system.",
   "It might remove senators from office before their terms ended."
  ],
  "answer": 1,
  "explanation": "The passage says senators feared a convention because it \"might not confine itself to a single question,\" that is, it might take up other issues too.",
  "ex": {
   "hint": "\"since such a body might not confine itself to a single question\" → the reason",
   "evidence": "a prospect that many senators regarded with apprehension, since such a body might not confine itself to a single question",
   "keys": [
    "since",
    "might not confine itself to a single question"
   ],
   "check": "Find \"apprehension\" in paragraph 3 and read the clause after \"since.\"",
   "why": "The passage says senators feared a convention because it \"might not confine itself to a single question,\" that is, it might take up other issues too.",
   "ws": [
    [
     "since",
     "introduces the reason"
    ],
    [
     "confine itself",
     "stay within limits"
    ]
   ],
   "others": {
    "0": "The House passed resolutions, but the passage does not link a convention to House control.",
    "2": "The Oregon system was a state practice; the convention is not said to impose it.",
    "3": "Nothing is said about a convention removing sitting senators."
   },
   "rule": "In detail questions, the answer usually restates the sentence; look for reason signals such as \"since\" or \"because.\"",
   "trap": {
    "bad": "It would give the House control over amendments",
    "badNote": "The House appears in the same paragraph.",
    "good": "It might go beyond senatorial elections",
    "goodNote": "\"might not confine itself to a single question\""
   }
  },
  "passage": "R02-P5",
  "highlight": null
 },
 {
  "id": "R02-P5-08",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"relented\" in paragraph 4 is closest in meaning to",
  "options": [
   "adjourned",
   "divided",
   "hesitated",
   "gave in"
  ],
  "answer": 3,
  "explanation": "After resisting for years, the Senate yielded to pressure and the amendment was approved, so \"relented\" means \"gave in.\"",
  "ex": {
   "hint": "mounting pressure → at last relented → Congress approved → gave in",
   "evidence": "Confronted with this mounting pressure, the Senate at last relented. Congress approved the Seventeenth Amendment in 1912",
   "keys": [
    "at last relented",
    "Congress approved"
   ],
   "check": "Read the next sentence: what did the Senate finally do?",
   "why": "After resisting for years, the Senate yielded to pressure and the amendment was approved, so \"relented\" means \"gave in.\"",
   "ws": [
    [
     "Confronted with this mounting pressure",
     "pressure is applied"
    ],
    [
     "at last",
     "ends a long resistance"
    ]
   ],
   "others": {
    "0": "Adjourning means ending a session; the Senate acted by approving the amendment.",
    "1": "The passage shows the Senate ending its resistance, not splitting into opposing sides.",
    "2": "The Senate had already delayed for years; \"at last\" marks the end of that hesitation."
   },
   "rule": "Use the cause and result around the word: pressure followed by approval shows yielding.",
   "trap": {
    "bad": "hesitated",
    "badNote": "The Senate had been slow, so a word about delay seems natural.",
    "good": "gave in",
    "goodNote": "\"at last relented\" is followed by approval."
   }
  },
  "passage": "R02-P5",
  "highlight": "relented"
 },
 {
  "id": "R02-P5-09",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Organization & location",
  "question": "Where in the passage does the author describe how some states let voters' preferences shape the choice of senators before the Constitution was amended?",
  "options": [
   "Paragraph 1",
   "Paragraph 2",
   "Paragraph 3",
   "Paragraph 4"
  ],
  "answer": 2,
  "explanation": "Paragraph 3 explains the Oregon system, through which states let voters' preferences shape the legislature's choice before the amendment existed.",
  "ex": {
   "hint": "\"devised ways to circumvent the obstacle\" → the Oregon system → paragraph 3",
   "evidence": "Frustrated, a number of states devised ways to circumvent the obstacle. Under the so-called Oregon system, voters stated their preference for senator in a primary",
   "keys": [
    "devised ways to circumvent the obstacle",
    "Oregon system"
   ],
   "check": "Look for the paragraph about what states did to involve voters while the Senate refused to act.",
   "why": "Paragraph 3 explains the Oregon system, through which states let voters' preferences shape the legislature's choice before the amendment existed.",
   "ws": [
    [
     "circumvent the obstacle",
     "a way around the Senate's refusal"
    ],
    [
     "so-called Oregon system",
     "names the method"
    ]
   ],
   "others": {
    "0": "Paragraph 1 describes the original method, in which legislatures chose senators without any role for the voters' preferences.",
    "1": "Paragraph 2 lists criticisms of the old method, not a remedy.",
    "3": "Paragraph 4 describes the amendment itself, after the Constitution was changed."
   },
   "rule": "For location questions, match the key idea of the question (voters' preferences before the amendment) to what the paragraph actually describes.",
   "trap": {
    "bad": "Paragraph 4",
    "badNote": "It mentions how senators are chosen after the reform.",
    "good": "Paragraph 3",
    "goodNote": "The Oregon system came before the amendment."
   }
  },
  "passage": "R02-P5",
  "highlight": null
 },
 {
  "id": "R02-P5-10",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Tone & attitude",
  "question": "The author's attitude toward the Seventeenth Amendment can best be described as",
  "options": [
   "impartial",
   "enthusiastic",
   "disapproving",
   "indifferent"
  ],
  "answer": 0,
  "explanation": "The author presents the views of supporters and skeptics fairly and refuses to choose between them (\"Whichever view one finds more persuasive\"), which is an impartial attitude.",
  "ex": {
   "hint": "\"Supporters contend ... Skeptics, by contrast, maintain ... Whichever view\" → both sides, no verdict",
   "evidence": "Supporters contend that it made the Senate more accountable to the citizens it represents and ended the deadlocks that had disrupted state legislatures. Skeptics, by contrast, maintain that it diminished the influence of state governments",
   "keys": [
    "Supporters contend",
    "Skeptics, by contrast, maintain"
   ],
   "check": "Read the last paragraph: does the author take a side?",
   "why": "The author presents the views of supporters and skeptics fairly and refuses to choose between them (\"Whichever view one finds more persuasive\"), which is an impartial attitude.",
   "ws": [
    [
     "Whichever view one finds more persuasive",
     "the author leaves the judgment to the reader"
    ],
    [
     "by contrast",
     "sets the two views side by side"
    ]
   ],
   "others": {
    "1": "The author reports praise from supporters but does not share it.",
    "2": "The skeptics' criticism is reported as their view, not the author's.",
    "3": "The author calls the change fundamental and treats it seriously, so not uninterested."
   },
   "rule": "Tone comes from word choice: reporting verbs like \"contend\" and \"maintain\" for both sides signal a neutral, balanced author.",
   "trap": {
    "bad": "indifferent",
    "badNote": "Neutral writing can look uninterested.",
    "good": "impartial",
    "goodNote": "Balanced, but the author still calls the change fundamental."
   }
  },
  "passage": "R02-P5",
  "highlight": null
 },
 {
  "id": "R03-P1-01",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The career of the scientist Karl von Frisch",
   "The ways honeybees collect nectar and pollen",
   "How honeybees use a dance to show where food is",
   "Why honeybee colonies are able to live in darkness"
  ],
  "answer": 2,
  "explanation": "Paragraph 1 introduces the waggle dance as a message about food, and paragraphs 2-4 explain how it shows direction, distance and quality and how other bees read it.",
  "ex": {
   "hint": "Main idea → the topic that every paragraph develops: the waggle dance as a food map",
   "evidence": "the dance carries surprisingly precise information about where food can be found",
   "keys": [
    "the dance",
    "where food can be found"
   ],
   "check": "Read the last sentences of paragraph 1 and the first sentence of each later paragraph.",
   "why": "Paragraph 1 introduces the waggle dance as a message about food, and paragraphs 2-4 explain how it shows direction, distance and quality and how other bees read it.",
   "ws": [
    [
     "waggle dance",
     "the subject named in paragraph 1 and followed all the way through"
    ],
    [
     "Distance is communicated",
     "a new part of the same topic: how the dance gives distance"
    ]
   ],
   "others": {
    "0": "Von Frisch is mentioned in only one sentence; the passage is about the bees, not his career.",
    "1": "Nectar and pollen are mentioned only in the first sentence; the passage does not explain how bees collect them.",
    "3": "The darkness of the hive is a detail that explains how bees follow the dance, not the main topic."
   },
   "rule": "For a main-idea question, choose the option that covers the whole passage, not one paragraph or one detail.",
   "trap": {
    "bad": "The career of Karl von Frisch",
    "badNote": "A famous name stands out, so it looks important.",
    "good": "How the dance shows where food is",
    "goodNote": "Every paragraph after the first is about the dance itself."
   }
  },
  "passage": "R03-P1",
  "highlight": null
 },
 {
  "id": "R03-P1-02",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Vocabulary in context",
  "question": "The phrase \"rich patch\" in paragraph 1 is closest in meaning to",
  "options": [
   "abundant area",
   "wealthy district",
   "bright garden",
   "distant field"
  ],
  "answer": 0,
  "explanation": "A rich patch of flowers is an area with plenty of flowers and food, so abundant area is the closest meaning.",
  "ex": {
   "hint": "\"rich\" + flowers → full of food (not money)",
   "evidence": "When a forager discovers a rich patch of flowers, it does not keep the discovery to itself.",
   "keys": [
    "rich patch of flowers"
   ],
   "check": "Look at what the patch contains: flowers that give food to the colony.",
   "why": "A rich patch of flowers is an area with plenty of flowers and food, so abundant area is the closest meaning.",
   "ws": [
    [
     "find nectar and pollen",
     "the forager is looking for food, so rich means full of food"
    ]
   ],
   "others": {
    "1": "Rich here means full of food, not full of money; the sentence is about how much the flowers offer the bees, not about people who live there.",
    "2": "Bright describes color; the passage says nothing about how colorful the flowers are.",
    "3": "Nothing in the sentence says the flowers are far away."
   },
   "rule": "For vocabulary in context, choose the meaning that fits this sentence, not the most common meaning of the word.",
   "trap": {
    "bad": "wealthy district",
    "badNote": "Rich usually means having a lot of money, and a district is also a place, so it looks close.",
    "good": "abundant area",
    "goodNote": "Here rich describes flowers that offer a lot of food."
   }
  },
  "passage": "R03-P1",
  "highlight": "rich patch"
 },
 {
  "id": "R03-P1-03",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, when a bee waggles straight up the comb, the food is",
  "options": [
   "in the same direction as the sun",
   "directly below the hive entrance",
   "very close to the hive",
   "at a right angle to the sun"
  ],
  "answer": 0,
  "explanation": "The passage states directly that a straight-up waggle run means the food lies in the same direction as the sun.",
  "ex": {
   "hint": "straight up the comb = toward the sun",
   "evidence": "If the bee waggles straight up the comb, the food lies in the same direction as the sun.",
   "keys": [
    "straight up the comb",
    "same direction as the sun"
   ],
   "check": "Scan paragraph 2 for the words \"straight up\".",
   "why": "The passage states directly that a straight-up waggle run means the food lies in the same direction as the sun.",
   "ws": [
    [
     "If the bee waggles",
     "a condition and its result: the rule for reading direction"
    ]
   ],
   "others": {
    "1": "The passage never links the upward run to a place below the hive.",
    "2": "Food close to the hive is shown by the round dance (paragraph 3), not by an upward waggle run.",
    "3": "An angle away from vertical means an angle away from the sun; a straight-up run means no angle at all."
   },
   "rule": "For a stated-detail question, find the key words of the question in the passage and choose the option that restates that sentence.",
   "trap": {
    "bad": "very close to the hive",
    "badNote": "Closeness is discussed in the passage, so it sounds familiar.",
    "good": "in the same direction as the sun",
    "goodNote": "The upward run gives direction, not distance."
   }
  },
  "passage": "R03-P1",
  "highlight": null
 },
 {
  "id": "R03-P1-04",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"resembles\" in paragraph 2 is closest in meaning to",
  "options": [
   "crosses",
   "looks like",
   "follows",
   "replaces"
  ],
  "answer": 1,
  "explanation": "The bee's path has the shape of an 8, so resembles means looks like.",
  "ex": {
   "hint": "path \"resembles\" a figure eight → its shape is like an 8",
   "evidence": "so that its path resembles a figure eight",
   "keys": [
    "resembles a figure eight"
   ],
   "check": "Picture the path: a straight run with a loop to the right and a loop to the left.",
   "why": "The bee's path has the shape of an 8, so resembles means looks like.",
   "ws": [
    [
     "turning alternately to the right and to the left",
     "describes a shape with two loops, like the number 8"
    ]
   ],
   "others": {
    "0": "The path does not cross a figure eight; it has that shape.",
    "2": "There is no figure eight for the bee to follow; the word compares shapes.",
    "3": "Nothing is being replaced; the sentence describes what the path is like."
   },
   "rule": "Replace the word with each option and keep the one that gives the sentence the same meaning.",
   "trap": {
    "bad": "follows",
    "badNote": "A path often follows something, so it sounds natural.",
    "good": "looks like",
    "goodNote": "The sentence compares the path's shape to an 8."
   }
  },
  "passage": "R03-P1",
  "highlight": "resembles"
 },
 {
  "id": "R03-P1-05",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Reference",
  "question": "The word \"which\" in paragraph 3 refers to",
  "options": [
   "the hive",
   "the food source",
   "each waggle run",
   "a simpler round dance"
  ],
  "answer": 3,
  "explanation": "The round dance is the noun right before \"which\", and it is the dance that tells nestmates to search nearby.",
  "ex": {
   "hint": "\"which tells nestmates\" → the thing that gives a message = the round dance",
   "evidence": "foragers often perform a simpler round dance instead, which tells nestmates to search nearby without indicating an exact direction",
   "keys": [
    "a simpler round dance",
    "which tells"
   ],
   "check": "Look at the noun just before the comma and ask what can tell nestmates something.",
   "why": "The round dance is the noun right before \"which\", and it is the dance that tells nestmates to search nearby.",
   "ws": [
    [
     ", which",
     "a relative pronoun that points back to the noun just before it"
    ]
   ],
   "others": {
    "0": "The hive is a place; it does not tell nestmates where to search.",
    "1": "The food source is what the bees look for, not what gives the instruction.",
    "2": "Waggle runs show an exact direction, but the thing referred to gives no exact direction."
   },
   "rule": "For a reference question, put each option in place of the pronoun and choose the one that makes sense; usually it is the nearest fitting noun before it.",
   "trap": {
    "bad": "each waggle run",
    "badNote": "It is also a dance movement mentioned in the same paragraph.",
    "good": "a simpler round dance",
    "goodNote": "The round dance gives no exact direction; a waggle run does."
   }
  },
  "passage": "R03-P1",
  "highlight": "which tells"
 },
 {
  "id": "R03-P1-06",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Inference",
  "question": "It can be inferred from the passage that a forager that dances weakly and repeats the pattern only a few times has probably found",
  "options": [
   "flowers that are very far away",
   "a food source of fairly low quality",
   "a patch of flowers near the hive",
   "food in the same direction as the sun"
  ],
  "answer": 1,
  "explanation": "If a very sweet source makes a bee dance more vigorously and more times, a weak, short dance suggests a source that is not very good.",
  "ex": {
   "hint": "strong dance = very sweet food → weak dance = less sweet food",
   "evidence": "A bee that has found an especially sweet source dances more vigorously and repeats the pattern more times, attracting more recruits.",
   "keys": [
    "especially sweet source",
    "more vigorously",
    "more times"
   ],
   "check": "Find what the energy of the dance depends on, then reverse it.",
   "why": "If a very sweet source makes a bee dance more vigorously and more times, a weak, short dance suggests a source that is not very good.",
   "ws": [
    [
     "The energy of the performance also matters",
     "energy is linked to the quality of the food"
    ],
    [
     "more vigorously",
     "the opposite, weakly, suggests the opposite quality"
    ]
   ],
   "others": {
    "0": "Distance is shown by how long each waggle run lasts, not by how weakly the bee dances.",
    "2": "Nearby flowers are shown by a round dance; the question is about the strength of the dance.",
    "3": "Direction comes from the angle of the run, not from its energy."
   },
   "rule": "An inference is not stated word for word but must follow clearly from the passage; here you reverse a stated relationship.",
   "trap": {
    "bad": "flowers that are very far away",
    "badNote": "Distance and energy are in the same paragraph, so they are easy to mix up.",
    "good": "a food source of fairly low quality",
    "goodNote": "Energy goes with sweetness; run length goes with distance."
   }
  },
  "passage": "R03-P1",
  "highlight": null
 },
 {
  "id": "R03-P1-07",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: NOT / EXCEPT",
  "question": "All of the following are mentioned as ways that workers receive the dancer's message EXCEPT",
  "options": [
   "feeling its vibrations",
   "watching it in the light",
   "sensing air currents it makes",
   "smelling the flowers on its body"
  ],
  "answer": 1,
  "explanation": "The passage says the other workers cannot simply watch the dancer because the hive is dark, so watching is the only option not given as a way they get the message.",
  "ex": {
   "hint": "Three senses are listed; the hive is dark, so watching is out",
   "evidence": "They follow behind it, sensing the vibrations and air currents it produces, and they pick up the scent of the flowers clinging to its body.",
   "keys": [
    "vibrations",
    "air currents",
    "scent of the flowers"
   ],
   "check": "Find the sentence in paragraph 4 that lists how the workers follow the dancer and tick off each option.",
   "why": "The passage says the other workers cannot simply watch the dancer because the hive is dark, so watching is the only option not given as a way they get the message.",
   "ws": [
    [
     "cannot simply watch",
     "tells you directly that sight is not how they get the message"
    ]
   ],
   "others": {
    "0": "Vibrations are named in paragraph 4.",
    "2": "Air currents are named in the same sentence.",
    "3": "The scent of the flowers clinging to the dancer's body is also named."
   },
   "rule": "For NOT/EXCEPT, find the three options that are in the passage; the one left over is the answer.",
   "trap": {
    "bad": "sensing air currents it makes",
    "badNote": "Air currents sound unusual, so test-takers doubt it is in the passage.",
    "good": "watching it in the light",
    "goodNote": "The passage says the hive is dark and workers cannot simply watch."
   }
  },
  "passage": "R03-P1",
  "highlight": null
 },
 {
  "id": "R03-P1-08",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Tone & attitude",
  "question": "The author's attitude toward the bees' ability to adjust their dance as the sun moves can best be described as",
  "options": [
   "doubtful",
   "indifferent",
   "amused",
   "impressed"
  ],
  "answer": 3,
  "explanation": "The author introduces the fact with \"Remarkably\" and stresses it with \"even\", which shows admiration.",
  "ex": {
   "hint": "\"Remarkably\" → the author is impressed",
   "evidence": "Remarkably, the system even accounts for time, since foragers adjust the angle of their dance as the sun moves across the sky.",
   "keys": [
    "Remarkably",
    "even accounts for time"
   ],
   "check": "Look for an opinion word placed before the fact about the sun.",
   "why": "The author introduces the fact with \"Remarkably\" and stresses it with \"even\", which shows admiration.",
   "ws": [
    [
     "Remarkably",
     "a sentence adverb that shows admiration or surprise"
    ],
    [
     "even",
     "stresses that this ability goes beyond what you might expect"
    ]
   ],
   "others": {
    "0": "The author states the fact as true and shows no doubt about it.",
    "1": "Words like \"Remarkably\" and \"even\" show that the author cares about the point.",
    "2": "The author admires the ability but does not treat it as funny."
   },
   "rule": "For an attitude question, look for opinion words such as adverbs and adjectives that show how the author feels about the fact.",
   "trap": {
    "bad": "amused",
    "badNote": "Surprise can feel like amusement.",
    "good": "impressed",
    "goodNote": "Remarkably signals admiration, not humor."
   }
  },
  "passage": "R03-P1",
  "highlight": null
 },
 {
  "id": "R03-P1-09",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"compact\" in paragraph 4 is closest in meaning to",
  "options": [
   "crowded",
   "fragile",
   "condensed",
   "secret"
  ],
  "answer": 2,
  "explanation": "The dance packs a lot of information into a few short movements, so compact here means condensed.",
  "ex": {
   "hint": "\"compact\" code → a lot of information in a small space",
   "evidence": "Such a compact and flexible code is one of the most elegant examples of animal communication known to biologists.",
   "keys": [
    "compact and flexible code"
   ],
   "check": "Think of how much the short dance tells: direction, distance and quality in a few movements.",
   "why": "The dance packs a lot of information into a few short movements, so compact here means condensed.",
   "ws": [
    [
     "Such",
     "points back to everything the dance communicates in the earlier paragraphs"
    ]
   ],
   "others": {
    "0": "Crowded means full of people or things; a code cannot be crowded.",
    "1": "Nothing suggests that the code breaks easily; the passage praises it.",
    "3": "The code is shared openly with nestmates, so it is not secret."
   },
   "rule": "Use the surrounding ideas, here the summary word \"Such\", to test which meaning of the word fits.",
   "trap": {
    "bad": "crowded",
    "badNote": "Compact can describe a small, tightly packed space.",
    "good": "condensed",
    "goodNote": "Here compact describes information packed into a short form."
   }
  },
  "passage": "R03-P1",
  "highlight": "compact"
 },
 {
  "id": "R03-P1-10",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Tone & attitude",
  "question": "The tone of the passage as a whole can best be described as",
  "options": [
   "critical and skeptical",
   "amused and informal",
   "anxious and urgent",
   "informative and admiring"
  ],
  "answer": 3,
  "explanation": "The passage explains the dance step by step, like a textbook, and the author calls it one of the most elegant examples of animal communication.",
  "ex": {
   "hint": "Facts explained clearly + \"elegant\" → informative and admiring",
   "evidence": "Such a compact and flexible code is one of the most elegant examples of animal communication known to biologists.",
   "keys": [
    "most elegant examples"
   ],
   "check": "Notice how the author presents the facts and which opinion words appear at the end.",
   "why": "The passage explains the dance step by step, like a textbook, and the author calls it one of the most elegant examples of animal communication.",
   "ws": [
    [
     "elegant",
     "positive judgment, shows admiration"
    ],
    [
     "surprisingly precise",
     "the author is impressed by how exact the dance is"
    ]
   ],
   "others": {
    "0": "The author never questions the research or the bees' abilities.",
    "1": "The language is formal and academic, with no jokes.",
    "2": "Nothing in the passage warns of a problem or calls for quick action."
   },
   "rule": "For overall tone, combine the style (formal or informal) with any opinion words the author uses.",
   "trap": {
    "bad": "amused and informal",
    "badNote": "Bees dancing may sound playful.",
    "good": "informative and admiring",
    "goodNote": "The style is academic, and the judgment words are positive."
   }
  },
  "passage": "R03-P1",
  "highlight": null
 },
 {
  "id": "R03-P2-01",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "How tardigrades survive harsh conditions by becoming dormant",
   "The many places on Earth where tardigrades are found",
   "The reasons scientists sent tardigrades into orbit",
   "The way biologists classify microscopic animals"
  ],
  "answer": 0,
  "explanation": "Paragraphs 2 to 4 all explain how tardigrades get through drying, cold, radiation and space by entering and leaving the tun state, so survival through dormancy is the main idea.",
  "ex": {
   "hint": "Topic of every paragraph → survival through a dormant state, not one detail",
   "evidence": "To cope with these changes, many tardigrades can enter a state called cryptobiosis, in which the signs of life almost disappear.",
   "keys": [
    "To cope with these changes",
    "cryptobiosis"
   ],
   "check": "Read the first sentence of each paragraph and find the idea they share.",
   "why": "Paragraphs 2 to 4 all explain how tardigrades get through drying, cold, radiation and space by entering and leaving the tun state, so survival through dormancy is the main idea.",
   "ws": [
    [
     "To cope with",
     "introduces the survival strategy the rest of the passage develops"
    ],
    [
     "While in the tun state",
     "links the hardiness in paragraph 3 to the dormant form"
    ]
   ],
   "others": {
    "1": "Too narrow: their habitats appear only in paragraph 1 as background.",
    "2": "Too narrow: the space study is one example in paragraph 3, and the passage gives no reason for it.",
    "3": "Not discussed: the passage never explains how animals are classified."
   },
   "rule": "A main idea answer must cover the whole passage, not one paragraph or one example.",
   "trap": {
    "bad": "The many places on Earth where tardigrades are found",
    "badNote": "It is the first big fact in paragraph 1, so it feels like the topic.",
    "good": "Surviving harsh conditions through dormancy",
    "goodNote": "Paragraphs 2, 3 and 4 all return to the tun and survival."
   }
  },
  "passage": "R03-P2",
  "highlight": null
 },
 {
  "id": "R03-P2-02",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"cling\" in paragraph 1 is closest in meaning to",
  "options": [
   "flow",
   "evaporate",
   "stick",
   "belong"
  ],
  "answer": 2,
  "explanation": "Thin films of water that cling to moss stay attached to its surface, so \"stick\" is the closest meaning.",
  "ex": {
   "hint": "\"cling to mosses\" → the water holds on to the moss → stick",
   "evidence": "Many familiar species live in the thin films of water that cling to mosses and lichens.",
   "keys": [
    "cling to mosses and lichens"
   ],
   "check": "Replace the word with each option and see which keeps the meaning of the sentence.",
   "why": "Thin films of water that cling to moss stay attached to its surface, so \"stick\" is the closest meaning.",
   "ws": [
    [
     "thin films of water",
     "water resting on a surface, holding on to it"
    ]
   ],
   "others": {
    "0": "\"Flow\" means move along; a thin film that stays on moss is not moving.",
    "1": "\"Evaporate\" is what the water later does when the moss dries, not what \"cling\" means.",
    "3": "\"Belong\" means be owned by or be part of; it does not fit \"water that belong to mosses\" here."
   },
   "rule": "For vocabulary questions, use the words around the target and test each option in the sentence.",
   "trap": {
    "bad": "evaporate",
    "badNote": "The next sentence talks about moss becoming dry, so water leaving seems related.",
    "good": "stick",
    "goodNote": "Water that clings stays on the surface."
   }
  },
  "passage": "R03-P2",
  "highlight": "cling"
 },
 {
  "id": "R03-P2-03",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, mosses and lichens are difficult habitats because",
  "options": [
   "they provide very little food",
   "they grow only on mountaintops",
   "they contain many predators",
   "their moisture can change quickly"
  ],
  "answer": 3,
  "explanation": "The passage says these habitats are unstable because moss can be wet one day and dry the next, so the problem is how quickly their moisture changes.",
  "ex": {
   "hint": "\"far from stable\" + \"soaked ... one day and completely dry the next\" → moisture changes fast",
   "evidence": "Such habitats are far from stable, since a clump of moss may be soaked by rain one day and completely dry the next.",
   "keys": [
    "far from stable",
    "soaked by rain one day and completely dry the next"
   ],
   "check": "Find the sentence right after mosses and lichens are named and look for the reason word \"since\".",
   "why": "The passage says these habitats are unstable because moss can be wet one day and dry the next, so the problem is how quickly their moisture changes.",
   "ws": [
    [
     "since",
     "gives the reason the habitats are unstable"
    ],
    [
     "far from stable",
     "signals a difficulty"
    ]
   ],
   "others": {
    "0": "Food is never mentioned in the passage.",
    "1": "Mountaintops are named as one place tardigrades live, not as the only place moss grows.",
    "2": "Predators are never mentioned in the passage."
   },
   "rule": "A stated detail answer restates what the passage says directly; reject options that add facts the passage does not give.",
   "trap": {
    "bad": "they grow only on mountaintops",
    "badNote": "\"mountaintops\" appears in the same paragraph, so the word looks familiar.",
    "good": "their moisture can change quickly",
    "goodNote": "The \"since\" clause gives wet one day, dry the next."
   }
  },
  "passage": "R03-P2",
  "highlight": null
 },
 {
  "id": "R03-P2-04",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"dormant\" in paragraph 2 is closest in meaning to",
  "options": [
   "damaged",
   "inactive",
   "frozen",
   "hidden"
  ],
  "answer": 1,
  "explanation": "The tardigrade's metabolism almost stops and it later \"begins moving again,\" so during this time it is inactive.",
  "ex": {
   "hint": "metabolism \"difficult to measure\" + later \"begin moving again\" → dormant = inactive",
   "evidence": "In this condition, a tardigrade may remain dormant for years. When water returns, it can rehydrate and begin moving again within a few hours.",
   "keys": [
    "remain dormant for years",
    "begin moving again"
   ],
   "check": "Look at what happens before and after the word: is the animal doing anything?",
   "why": "The tardigrade's metabolism almost stops and it later \"begins moving again,\" so during this time it is inactive.",
   "ws": [
    [
     "begin moving again",
     "shows that before this it was not active"
    ],
    [
     "In this condition",
     "refers back to the near-stopped metabolism"
    ]
   ],
   "others": {
    "0": "The animal is not harmed; it recovers within hours when water returns.",
    "2": "The condition described is dryness, not freezing; cold is discussed only in paragraph 3.",
    "3": "Nothing says the tun is hidden; the word describes its activity, not its location."
   },
   "rule": "Use contrast clues: if the next sentence says something starts again, the target word often means it had stopped.",
   "trap": {
    "bad": "frozen",
    "badNote": "Tardigrades survive cold, so \"frozen\" seems to fit dormancy.",
    "good": "inactive",
    "goodNote": "The paragraph is about drying out and slowing down, not ice."
   }
  },
  "passage": "R03-P2",
  "highlight": "dormant"
 },
 {
  "id": "R03-P2-05",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Reference",
  "question": "The word \"it\" in the phrase \"it can rehydrate\" in paragraph 2 refers to",
  "options": [
   "water",
   "this condition",
   "its metabolism",
   "a tardigrade"
  ],
  "answer": 3,
  "explanation": "Only a living animal can take water back in and start moving again, and the nearest such noun is \"a tardigrade\" in the sentence before.",
  "ex": {
   "hint": "Who can \"rehydrate and begin moving again\"? → a tardigrade",
   "evidence": "In this condition, a tardigrade may remain dormant for years. When water returns, it can rehydrate and begin moving again within a few hours.",
   "keys": [
    "a tardigrade",
    "it can rehydrate and begin moving again"
   ],
   "check": "Put each option in place of \"it\" and check which one can both rehydrate and move.",
   "why": "Only a living animal can take water back in and start moving again, and the nearest such noun is \"a tardigrade\" in the sentence before.",
   "ws": [
    [
     "When water returns",
     "water is the thing that comes back, not the thing that rehydrates"
    ]
   ],
   "others": {
    "0": "Water is what returns; water cannot rehydrate itself or begin moving.",
    "1": "A condition cannot move; \"this condition\" is the state the animal leaves.",
    "2": "Metabolism is mentioned earlier, but a metabolism does not rehydrate or walk."
   },
   "rule": "For reference questions, the antecedent must agree in number and make sense with the verb that follows the pronoun.",
   "trap": {
    "bad": "water",
    "badNote": "\"water\" is the closest noun, right before \"it\".",
    "good": "a tardigrade",
    "goodNote": "Only the animal can rehydrate and begin moving."
   }
  },
  "passage": "R03-P2",
  "highlight": "it can rehydrate"
 },
 {
  "id": "R03-P2-06",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as a condition that dried tardigrades can survive?",
  "options": [
   "Extreme cold",
   "Strong radiation",
   "Very salty water",
   "The vacuum of space"
  ],
  "answer": 2,
  "explanation": "Paragraph 3 lists cold close to absolute zero, radiation and the vacuum of space; salty water is never mentioned.",
  "ex": {
   "hint": "Check each option in paragraph 3: cold ✓, radiation ✓, space ✓, salt ✗",
   "evidence": "Experiments show that they can endure temperatures close to absolute zero as well as doses of radiation far stronger than those that would kill a human. In one well-known study, dried tardigrades were carried into orbit and exposed to the vacuum of space.",
   "keys": [
    "temperatures close to absolute zero",
    "doses of radiation",
    "vacuum of space"
   ],
   "check": "Scan paragraph 3 and tick off each condition the passage lists.",
   "why": "Paragraph 3 lists cold close to absolute zero, radiation and the vacuum of space; salty water is never mentioned.",
   "ws": [
    [
     "as well as",
     "adds a second condition to the list"
    ],
    [
     "In one well-known study",
     "adds a third condition, space"
    ]
   ],
   "others": {
    "0": "Mentioned: \"temperatures close to absolute zero\" is extreme cold.",
    "1": "Mentioned: \"doses of radiation far stronger than those that would kill a human.\"",
    "3": "Mentioned: dried tardigrades were \"exposed to the vacuum of space.\""
   },
   "rule": "For NOT/EXCEPT questions, find three options in the passage; the one you cannot find is the answer.",
   "trap": {
    "bad": "The vacuum of space",
    "badNote": "Space sounds the most extreme, so it feels like something no animal could survive.",
    "good": "Very salty water",
    "goodNote": "Salt is the only option never named in the passage."
   }
  },
  "passage": "R03-P2",
  "highlight": null
 },
 {
  "id": "R03-P2-07",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that in the space study",
  "options": [
   "all of the tardigrades were active during the flight",
   "not all of the tardigrades survived the exposure",
   "the return to Earth harmed the tardigrades more than space",
   "most of the tardigrades produced offspring in orbit"
  ],
  "answer": 1,
  "explanation": "If only some of the tardigrades revived, the others did not, so not every animal survived the trip.",
  "ex": {
   "hint": "\"some of them revived\" → others did not",
   "evidence": "After returning to Earth, some of them revived, and a few even produced healthy offspring.",
   "keys": [
    "some of them revived",
    "a few"
   ],
   "check": "Notice limiting words such as \"some\" and \"a few\".",
   "why": "If only some of the tardigrades revived, the others did not, so not every animal survived the trip.",
   "ws": [
    [
     "some",
     "only part of the group"
    ],
    [
     "a few even",
     "an even smaller part, a surprising extra"
    ]
   ],
   "others": {
    "0": "The passage says \"dried tardigrades\" were sent, so they were in the tun state, not active.",
    "2": "The passage does not compare harm from the return with harm from space.",
    "3": "Only \"a few\" had offspring, and this happened \"after returning to Earth,\" not in orbit."
   },
   "rule": "An inference must follow from the exact words; quantity words like \"some\" and \"a few\" often carry the inference.",
   "trap": {
    "bad": "most of the tardigrades produced offspring in orbit",
    "badNote": "The offspring detail is memorable and appears in the same sentence.",
    "good": "not all of them survived",
    "goodNote": "\"Some\" revived means the rest did not."
   }
  },
  "passage": "R03-P2",
  "highlight": null
 },
 {
  "id": "R03-P2-08",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Organization & location",
  "question": "Where in the passage does the author describe an experiment carried out beyond Earth's atmosphere?",
  "options": [
   "Paragraph 1",
   "Paragraph 2",
   "Paragraph 3",
   "Paragraph 4"
  ],
  "answer": 2,
  "explanation": "The only experiment outside Earth's atmosphere is the orbit study, which is described in paragraph 3.",
  "ex": {
   "hint": "\"carried into orbit\" → space experiment → paragraph 3",
   "evidence": "In one well-known study, dried tardigrades were carried into orbit and exposed to the vacuum of space.",
   "keys": [
    "carried into orbit",
    "vacuum of space"
   ],
   "check": "Look for words about orbit or space and note which paragraph holds them.",
   "why": "The only experiment outside Earth's atmosphere is the orbit study, which is described in paragraph 3.",
   "ws": [
    [
     "In one well-known study",
     "introduces a specific experiment"
    ],
    [
     "carried into orbit",
     "the experiment took place beyond the atmosphere"
    ]
   ],
   "others": {
    "0": "Paragraph 1 describes where tardigrades live on Earth, from mountaintops to ocean floors.",
    "1": "Paragraph 2 explains the tun and cryptobiosis; it describes no experiment.",
    "3": "Paragraph 4 discusses protective molecules and research interest, not a space experiment."
   },
   "rule": "For location questions, match the key idea of the question to one clear signal phrase in a paragraph.",
   "trap": {
    "bad": "Paragraph 4",
    "badNote": "Paragraph 4 talks about radiation and research, which sound like space science.",
    "good": "Paragraph 3",
    "goodNote": "Only paragraph 3 mentions orbit."
   }
  },
  "passage": "R03-P2",
  "highlight": null
 },
 {
  "id": "R03-P2-09",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 4 that a tardigrade is most likely to be killed by harsh conditions when it",
  "options": [
   "meets them while it is still active",
   "has built up a supply of trehalose",
   "has already curled into a tun",
   "is exposed to them in orbit"
  ],
  "answer": 0,
  "explanation": "The passage says active tardigrades are fragile and die when they cannot form a tun in time, so harsh conditions are most dangerous while the animal is still active.",
  "ex": {
   "hint": "\"Active tardigrades are fairly fragile\" → danger comes before the tun forms",
   "evidence": "Active tardigrades are fairly fragile, and many die if their surroundings dry too quickly for a tun to form.",
   "keys": [
    "Active tardigrades are fairly fragile",
    "dry too quickly for a tun to form"
   ],
   "check": "Find the sentence that contrasts active tardigrades with tardigrades in the tun state.",
   "why": "The passage says active tardigrades are fragile and die when they cannot form a tun in time, so harsh conditions are most dangerous while the animal is still active.",
   "ws": [
    [
     "however",
     "marks the contrast: they survive but do not thrive"
    ],
    [
     "Active tardigrades",
     "the state that is weak"
    ],
    [
     "too quickly",
     "the animal has no time to protect itself"
    ]
   ],
   "others": {
    "1": "Trehalose is described as a protective sugar, so building it up would make survival more likely, not less.",
    "2": "The tun is the hardy state described in paragraph 3, so it protects the animal.",
    "3": "The orbit study used dried tardigrades, and some of them survived."
   },
   "rule": "For inference questions, combine two stated facts and choose the option that must be true, not one that merely sounds related.",
   "trap": {
    "bad": "is exposed to them in orbit",
    "badNote": "Space sounds like the harshest place, so it seems the most deadly.",
    "good": "still active",
    "goodNote": "Paragraph 4 says active tardigrades are fragile."
   }
  },
  "passage": "R03-P2",
  "highlight": null
 },
 {
  "id": "R03-P2-10",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "possible uses of tardigrade molecules to preserve medicines",
   "the origin of the nickname \"water bears\"",
   "other small animals that live in moss",
   "the way tardigrades find food and mates"
  ],
  "answer": 0,
  "explanation": "The passage ends by saying that scientists who store vaccines are interested in how tardigrades keep living material intact, so the next paragraph most likely explains such uses.",
  "ex": {
   "hint": "Last sentence → interest from scientists who store vaccines → next: practical uses",
   "evidence": "an idea that has attracted attention from scientists who develop ways to store vaccines and other delicate medical products",
   "keys": [
    "store vaccines",
    "delicate medical products"
   ],
   "check": "Read the last sentence of the passage and ask what topic it opens.",
   "why": "The passage ends by saying that scientists who store vaccines are interested in how tardigrades keep living material intact, so the next paragraph most likely explains such uses.",
   "ws": [
    [
     "For this reason",
     "leads to the final new idea"
    ],
    [
     "has attracted attention from",
     "points to a new group and a new topic to be developed"
    ]
   ],
   "others": {
    "1": "The nickname was already explained in paragraph 1, so it would not come next.",
    "2": "Other moss animals are never mentioned, and the passage has moved far from habitats.",
    "3": "Food and mates are not mentioned anywhere, and the last sentence does not lead there."
   },
   "rule": "The following topic is usually the new idea introduced in the passage's final sentence.",
   "trap": {
    "bad": "the origin of the nickname \"water bears\"",
    "badNote": "It is a memorable fact from the beginning of the passage.",
    "good": "uses of tardigrade molecules to preserve medicines",
    "goodNote": "The final sentence introduces vaccine storage."
   }
  },
  "passage": "R03-P2",
  "highlight": null
 },
 {
  "id": "R03-P3-01",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "Why some butterflies feed on poisonous plants",
   "The career of Henry Walter Bates in the Amazon",
   "Two ways butterflies benefit from resembling other species",
   "How birds find butterflies in tropical forests"
  ],
  "answer": 2,
  "explanation": "Paragraph 1 announces two explanations of mimicry, paragraphs 2 and 3 describe Batesian and Müllerian mimicry, and paragraph 4 compares them, so the whole passage is about butterflies gaining protection by looking like other species.",
  "ex": {
   "hint": "Main idea → the idea that runs through every paragraph: two kinds of mimicry",
   "evidence": "their observations led to two classic explanations of mimicry",
   "keys": [
    "two classic explanations of mimicry"
   ],
   "check": "Read the last sentence of paragraph 1 and the first sentence of each later paragraph.",
   "why": "Paragraph 1 announces two explanations of mimicry, paragraphs 2 and 3 describe Batesian and Müllerian mimicry, and paragraph 4 compares them, so the whole passage is about butterflies gaining protection by looking like other species.",
   "ws": [
    [
     "two classic explanations",
     "the passage will present two ideas"
    ],
    [
     "The first",
     "paragraph 2 gives the first idea"
    ],
    [
     "a different explanation",
     "paragraph 3 gives the second idea"
    ]
   ],
   "others": {
    "0": "Toxic plants are mentioned only briefly as the source of the chemicals; they are a detail, not the topic.",
    "1": "Bates is discussed in one paragraph only, and his career is not described; too narrow.",
    "3": "The passage explains how birds learn to avoid patterns, not how they find butterflies."
   },
   "rule": "For a main idea question, choose the answer that covers all the paragraphs, not just one detail or one paragraph.",
   "trap": {
    "bad": "The career of Henry Walter Bates",
    "badNote": "His name and the Amazon stand out in paragraph 2, so the option looks familiar.",
    "good": "Two ways of benefiting from resemblance",
    "goodNote": "Bates is only one half of the passage; Müller and the comparison fill the rest."
   }
  },
  "passage": "R03-P3",
  "highlight": null
 },
 {
  "id": "R03-P3-02",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Reference",
  "question": "The word \"their\" in the phrase \"their caterpillars\" in paragraph 1 refers to",
  "options": [
   "birds and other predators",
   "the plants",
   "species that contain bitter or toxic chemicals",
   "bold patterns"
  ],
  "answer": 2,
  "explanation": "Only butterfly species have caterpillars; the caterpillars of these toxic species eat the plants and take in the chemicals.",
  "ex": {
   "hint": "\"their caterpillars\" → whose young? → the butterfly species",
   "evidence": "Species that contain bitter or toxic chemicals, often absorbed from the plants their caterpillars eat",
   "keys": [
    "Species that contain bitter or toxic chemicals",
    "their caterpillars"
   ],
   "check": "Find the plural noun before \"their\" that can have caterpillars.",
   "why": "Only butterfly species have caterpillars; the caterpillars of these toxic species eat the plants and take in the chemicals.",
   "ws": [
    [
     "their caterpillars",
     "the owner must be something that produces caterpillars"
    ],
    [
     "absorbed from the plants",
     "the plants are what is eaten, not the owner"
    ]
   ],
   "others": {
    "0": "Birds and predators do not have caterpillars; they eat the butterflies.",
    "1": "The plants are eaten by the caterpillars; \"their\" is not the plants' caterpillars.",
    "3": "Patterns are colors on the wings and cannot have caterpillars."
   },
   "rule": "For a reference question, put each option in place of the pronoun and keep the one that makes sense in the sentence.",
   "trap": {
    "bad": "the plants",
    "badNote": "\"the plants\" is the noun right before \"their\", so it looks like the closest antecedent.",
    "good": "the toxic species",
    "goodNote": "Plants do not have caterpillars; only the toxic butterfly species do."
   }
  },
  "passage": "R03-P3",
  "highlight": "their caterpillars"
 },
 {
  "id": "R03-P3-03",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"exploited\" in paragraph 1 is closest in meaning to",
  "options": [
   "discovered",
   "used to advantage",
   "ignored",
   "tested"
  ],
  "answer": 1,
  "explanation": "Mimics profit from the fact that birds have learned to avoid a pattern, so the lesson is used to their advantage.",
  "ex": {
   "hint": "\"this lesson could be exploited\" → other species can use the birds' lesson for their own benefit",
   "evidence": "naturalists exploring tropical forests realized that this lesson could be exploited",
   "keys": [
    "this lesson could be exploited"
   ],
   "check": "Ask what other butterflies can do with a lesson that birds have learned.",
   "why": "Mimics profit from the fact that birds have learned to avoid a pattern, so the lesson is used to their advantage.",
   "ws": [
    [
     "this lesson",
     "the birds' learned avoidance"
    ],
    [
     "mimicry",
     "copying a pattern to get protection"
    ]
   ],
   "others": {
    "0": "It was the naturalists who discovered something; the lesson itself is not discovered but used.",
    "2": "Ignoring the lesson would give no protection; the opposite of the idea.",
    "3": "Nothing in the sentence is about testing the lesson."
   },
   "rule": "For vocabulary in context, replace the word with each option and choose the one that keeps the meaning of the sentence and paragraph.",
   "trap": {
    "bad": "discovered",
    "badNote": "\"realized\" is in the same sentence, so an idea of finding something seems to fit.",
    "good": "used to advantage",
    "goodNote": "Paragraph 2 shows mimics gaining protection from the lesson."
   }
  },
  "passage": "R03-P3",
  "highlight": "exploited"
 },
 {
  "id": "R03-P3-04",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Stated detail",
  "question": "According to paragraph 2, Batesian mimicry works best when",
  "options": [
   "the mimics are rare compared with their models",
   "the mimic and the model are closely related",
   "predators have never tasted the model",
   "the mimic tastes worse than the model"
  ],
  "answer": 0,
  "explanation": "The passage says mimics should be scarce compared with the models they copy; if they become too common, birds ignore the signal.",
  "ex": {
   "hint": "\"works best when\" → scan paragraph 2 for the same words",
   "evidence": "The arrangement works best when mimics are scarce relative to the species they copy.",
   "keys": [
    "works best when",
    "scarce relative to the species they copy"
   ],
   "check": "Look for the phrase \"works best\" in paragraph 2.",
   "why": "The passage says mimics should be scarce compared with the models they copy; if they become too common, birds ignore the signal.",
   "ws": [
    [
     "works best when",
     "the condition for success follows"
    ],
    [
     "too common",
     "the opposite condition makes it fail"
    ]
   ],
   "others": {
    "1": "The passage says the model species are unrelated to the mimics.",
    "2": "Predators must taste the model to learn the warning; the system depends on that.",
    "3": "In Batesian mimicry the mimic is harmless and palatable, not worse-tasting."
   },
   "rule": "For a stated detail question, find the words of the question in the passage and choose the option that restates that sentence.",
   "trap": {
    "bad": "closely related",
    "badNote": "Resemblance suggests family ties, so it feels logical.",
    "good": "mimics are rare",
    "goodNote": "\"scarce relative to the species they copy\" = rare compared with their models."
   }
  },
  "passage": "R03-P3",
  "highlight": null
 },
 {
  "id": "R03-P3-05",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"retain\" in paragraph 2 is closest in meaning to",
  "options": [
   "abandon",
   "keep",
   "exaggerate",
   "share"
  ],
  "answer": 1,
  "explanation": "The males are not mimics, so they still have the coloring their ancestors had; they keep it.",
  "ex": {
   "hint": "females change, while males retain the old coloring → males keep it",
   "evidence": "only the females are mimics, while the males retain the coloring of their ancestors",
   "keys": [
    "while the males retain the coloring of their ancestors"
   ],
   "check": "Notice the contrast word \"while\": females change, males do not.",
   "why": "The males are not mimics, so they still have the coloring their ancestors had; they keep it.",
   "ws": [
    [
     "while",
     "contrast between females and males"
    ],
    [
     "their ancestors",
     "the older, original coloring"
    ]
   ],
   "others": {
    "0": "Abandoning the old coloring is what the mimic females did, not the males.",
    "2": "Nothing says the males make the coloring stronger.",
    "3": "The sentence is not about sharing coloring with another group."
   },
   "rule": "For vocabulary in context, use contrast words such as \"while\" or \"but\" to see whether the word means change or no change.",
   "trap": {
    "bad": "abandon",
    "badNote": "The sentence is about change, so a change word seems to fit.",
    "good": "keep",
    "goodNote": "The contrast with the mimic females shows the males did not change."
   }
  },
  "passage": "R03-P3",
  "highlight": "retain"
 },
 {
  "id": "R03-P3-06",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 2 that a distasteful model in Batesian mimicry",
  "options": [
   "actively seeks out its mimics",
   "is always more common than its predators",
   "benefits as much as its mimic does",
   "would be better protected if it had fewer mimics"
  ],
  "answer": 3,
  "explanation": "Each tasty mimic a bird eats weakens the warning that protects the model, so with fewer mimics the model's warning would be learned faster and protect it better.",
  "ex": {
   "hint": "model \"gains nothing and may even suffer\" → mimics hurt it → fewer mimics = better for it",
   "evidence": "while the model gains nothing and may even suffer, since predators that eat a tasty mimic are slower to learn the warning",
   "keys": [
    "may even suffer",
    "slower to learn the warning"
   ],
   "check": "Find what the passage says happens to the model, not the mimic.",
   "why": "Each tasty mimic a bird eats weakens the warning that protects the model, so with fewer mimics the model's warning would be learned faster and protect it better.",
   "ws": [
    [
     "gains nothing",
     "no benefit for the model"
    ],
    [
     "may even suffer",
     "the mimic can harm the model"
    ]
   ],
   "others": {
    "0": "Nothing suggests the model looks for its mimics.",
    "1": "The passage compares mimics with models, not models with predators.",
    "2": "The model \"gains nothing\", so it does not benefit as much as the mimic."
   },
   "rule": "For an inference question, choose the idea that must follow from the stated facts, without going beyond them.",
   "trap": {
    "bad": "benefits as much as its mimic",
    "badNote": "In Müllerian mimicry all species benefit, and the two types are easy to mix up.",
    "good": "better off with fewer mimics",
    "goodNote": "\"gains nothing and may even suffer\" shows the mimics cost the model."
   }
  },
  "passage": "R03-P3",
  "highlight": null
 },
 {
  "id": "R03-P3-07",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Stated detail",
  "question": "According to Müller's explanation, distasteful species benefit from sharing a pattern because",
  "options": [
   "predators cannot see a shared pattern clearly",
   "a shared pattern makes each species taste worse",
   "the species can then feed on the same plants",
   "the losses caused by predators' learning are spread out"
  ],
  "answer": 3,
  "explanation": "Birds must kill some butterflies while they learn; when several species share one pattern, those deaths are divided among them, so each species loses fewer.",
  "ex": {
   "hint": "\"this cost is divided among them\" → fewer deaths for each species",
   "evidence": "When two or more distasteful species share the same pattern, this cost is divided among them, so each species loses fewer members.",
   "keys": [
    "this cost is divided among them",
    "each species loses fewer members"
   ],
   "check": "Find what \"this cost\" means in the sentence before it.",
   "why": "Birds must kill some butterflies while they learn; when several species share one pattern, those deaths are divided among them, so each species loses fewer.",
   "ws": [
    [
     "this cost",
     "the butterflies killed while predators learn"
    ],
    [
     "divided among them",
     "the loss is shared"
    ]
   ],
   "others": {
    "0": "The passage says nothing about predators failing to see the pattern; they learn it.",
    "1": "Sharing a pattern does not change taste; the species are already distasteful.",
    "2": "Food plants are not part of Müller's explanation."
   },
   "rule": "For a stated detail question, follow \"this\" or \"that\" back to the earlier sentence to understand the detail fully.",
   "trap": {
    "bad": "makes each species taste worse",
    "badNote": "The paragraph is about distasteful species, so taste words seem relevant.",
    "good": "losses are spread out",
    "goodNote": "\"divided among them\" = spread across species."
   }
  },
  "passage": "R03-P3",
  "highlight": null
 },
 {
  "id": "R03-P3-08",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned about Heliconius butterflies?",
  "options": [
   "Their caterpillars feed on milkweed.",
   "They live in Central and South America.",
   "Species that are not closely related match one another.",
   "Their patterns differ from one region to another."
  ],
  "answer": 0,
  "explanation": "The Heliconius sentence mentions their range, matching between unrelated species and regional changes in pattern; milkweed is mentioned only for the monarch.",
  "ex": {
   "hint": "Check each option against the Heliconius sentence; milkweed belongs to the monarch in paragraph 4",
   "evidence": "The Heliconius butterflies of Central and South America provide a striking example: species that are not closely related match one another precisely, and where the pattern of one species changes from region to region, the pattern of its partner changes as well.",
   "keys": [
    "Central and South America",
    "not closely related match one another",
    "changes from region to region"
   ],
   "check": "Find the one sentence about Heliconius and tick off the three options it mentions.",
   "why": "The Heliconius sentence mentions their range, matching between unrelated species and regional changes in pattern; milkweed is mentioned only for the monarch.",
   "ws": [
    [
     "Heliconius",
     "the only place these butterflies are described"
    ],
    [
     "milkweed",
     "belongs to the monarch, a different butterfly"
    ]
   ],
   "others": {
    "1": "Stated: \"The Heliconius butterflies of Central and South America\".",
    "2": "Stated: \"species that are not closely related match one another precisely\".",
    "3": "Stated: \"the pattern of one species changes from region to region\"."
   },
   "rule": "For a NOT/EXCEPT question, find the three options the passage does state; the remaining option is the answer.",
   "trap": {
    "bad": "Their patterns differ from one region to another.",
    "badNote": "The passage says the pattern \"changes from region to region\", not \"differs\", so some readers think this is not mentioned.",
    "good": "Their caterpillars feed on milkweed.",
    "goodNote": "Milkweed is in the passage, but it is food for the monarch, not for Heliconius."
   }
  },
  "passage": "R03-P3",
  "highlight": null
 },
 {
  "id": "R03-P3-09",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention the viceroy in paragraph 4?",
  "options": [
   "To describe a butterfly that Bates collected in the Amazon",
   "To explain how milkweed makes butterflies toxic",
   "To show that a case once thought Batesian may be partly Müllerian",
   "To argue that Batesian mimicry does not really exist"
  ],
  "answer": 2,
  "explanation": "The viceroy was long cited as a Batesian mimic, but experiments showed it is distasteful too, so it illustrates how a case can fall between the two categories.",
  "ex": {
   "hint": "paragraph 4 topic: real cases do not fit one category → viceroy = an example of that",
   "evidence": "Later feeding experiments, however, showed that viceroys can themselves be unpleasant to birds, suggesting that the relationship is at least partly Müllerian.",
   "keys": [
    "however",
    "at least partly Müllerian"
   ],
   "check": "Read the first sentence of paragraph 4 to see what the viceroy is an example of.",
   "why": "The viceroy was long cited as a Batesian mimic, but experiments showed it is distasteful too, so it illustrates how a case can fall between the two categories.",
   "ws": [
    [
     "do not always fall neatly",
     "an example of a mixed case will follow"
    ],
    [
     "however",
     "the old view was changed"
    ]
   ],
   "others": {
    "0": "The viceroy is North American; the passage does not link it to Bates's Amazon work.",
    "1": "Milkweed is mentioned only to describe the monarch, not explained.",
    "3": "Too strong: the author says the relationship is \"partly\" Müllerian and still treats Batesian mimicry as real."
   },
   "rule": "For an author's purpose question, ask what general point the example supports, usually stated just before it.",
   "trap": {
    "bad": "Batesian mimicry does not exist",
    "badNote": "The example weakens one famous Batesian case, so it seems to attack the idea itself.",
    "good": "a Batesian case may be partly Müllerian",
    "goodNote": "\"at least partly\" shows a mixed case, not a rejection."
   }
  },
  "passage": "R03-P3",
  "highlight": null
 },
 {
  "id": "R03-P3-10",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Tone & attitude",
  "question": "The author's attitude toward the ideas of Bates and Müller can best be described as",
  "options": [
   "respectful, while noting that real cases can blur them",
   "dismissive, since both ideas have been disproved",
   "doubtful about whether mimicry occurs at all",
   "enthusiastic about Batesian mimicry only"
  ],
  "answer": 0,
  "explanation": "The author calls the patterns Bates and Müller described some of the clearest examples of natural selection, yet also says real cases lie on a continuum; that is respect with a qualification.",
  "ex": {
   "hint": "\"remain among the clearest demonstrations\" = praise; \"continuum\" = the categories overlap",
   "evidence": "Because palatability varies among species and even among individuals, many biologists now view the two forms of mimicry as ends of a continuum rather than as separate boxes. Either way, the patterns first described by Bates and Müller remain among the clearest demonstrations of natural selection acting on appearance.",
   "keys": [
    "ends of a continuum",
    "remain among the clearest demonstrations"
   ],
   "check": "Look at the author's final sentence, where opinions usually appear.",
   "why": "The author calls the patterns Bates and Müller described some of the clearest examples of natural selection, yet also says real cases lie on a continuum; that is respect with a qualification.",
   "ws": [
    [
     "Either way",
     "the author's overall judgment follows"
    ],
    [
     "the clearest demonstrations",
     "a positive evaluation"
    ]
   ],
   "others": {
    "1": "The author says the ideas remain among the clearest demonstrations; nothing was disproved.",
    "2": "The author treats mimicry as a well-observed fact, not something doubtful.",
    "3": "Both Bates and Müller are praised together in the final sentence."
   },
   "rule": "For a tone question, look for evaluative words (clearest, striking, neatly) and choose the option that matches both the praise and any limits the author adds.",
   "trap": {
    "bad": "dismissive, since both ideas have been disproved",
    "badNote": "Paragraph 4 says real cases do not fit neatly, which can sound like criticism.",
    "good": "respectful, with a qualification",
    "goodNote": "\"Either way\" introduces continued praise after the qualification."
   }
  },
  "passage": "R03-P3",
  "highlight": null
 },
 {
  "id": "R03-P4-01",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "A widespread partnership between plant roots and soil fungi",
   "The ways in which fungi cause disease in forest trees",
   "How the earliest plants first moved from water onto land",
   "Methods of increasing crop yields with phosphate fertilizer"
  ],
  "answer": 0,
  "explanation": "All four paragraphs describe the mycorrhizal association: what it is, what is traded, its two forms, and its debated and practical importance.",
  "ex": {
   "hint": "Topic in paragraph 1 → every later paragraph develops the root-fungus partnership",
   "evidence": "The roots of the great majority of land plants are joined to the threadlike bodies of certain soil fungi, forming a combined structure called a mycorrhiza",
   "keys": [
    "great majority of land plants",
    "soil fungi",
    "mycorrhiza"
   ],
   "check": "Read the first paragraph, then check that each later paragraph (exchange, two types, debate and farming) is about the same subject.",
   "why": "All four paragraphs describe the mycorrhizal association: what it is, what is traded, its two forms, and its debated and practical importance.",
   "ws": [
    [
     "partnership",
     "the central subject of the passage"
    ],
    [
     "Far from being a curiosity",
     "the author stresses how common it is"
    ]
   ],
   "others": {
    "1": "The fungi help plants, even increasing resistance to root pathogens; disease is not the topic.",
    "2": "Early land plants are mentioned in only one sentence of paragraph 1 as supporting evidence.",
    "3": "Fertilizer appears only in paragraph 4, and there it harms the partnership; this is too narrow."
   },
   "rule": "The main idea must cover the whole passage. Reject options that match only one sentence or one paragraph.",
   "trap": {
    "bad": "How the earliest plants moved onto land",
    "badNote": "It comes from the striking fossil sentence at the end of paragraph 1.",
    "good": "A widespread root-fungus partnership",
    "goodNote": "It is the one idea that runs through all four paragraphs."
   }
  },
  "passage": "R03-P4",
  "highlight": null
 },
 {
  "id": "R03-P4-02",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"strikingly\" in paragraph 1 is closest in meaning to",
  "options": [
   "slightly",
   "recently",
   "remarkably",
   "occasionally"
  ],
  "answer": 2,
  "explanation": "The similarity is strong enough to serve as evidence, so \"strikingly\" means to a notable degree, that is, remarkably.",
  "ex": {
   "hint": "\"strikingly similar\" → so similar that it catches attention → remarkably",
   "evidence": "contain fungal structures strikingly similar to modern mycorrhizae, which suggests that the alliance may have helped plants",
   "keys": [
    "strikingly similar",
    "which suggests"
   ],
   "check": "Ask how similar the fossils must be if they are used as proof that the alliance is ancient.",
   "why": "The similarity is strong enough to serve as evidence, so \"strikingly\" means to a notable degree, that is, remarkably.",
   "ws": [
    [
     "which suggests",
     "the similarity is strong enough to be evidence"
    ]
   ],
   "others": {
    "0": "\"Slightly\" is the opposite: a slight similarity would not support the conclusion.",
    "1": "The word describes degree, not time; the fossils are about 400 million years old.",
    "3": "\"Occasionally\" describes frequency, which does not fit with \"similar.\""
   },
   "rule": "For vocabulary items, replace the word with each option and keep the one that fits the logic of the whole sentence.",
   "trap": {
    "bad": "slightly",
    "badNote": "Some readers guess a cautious meaning for an adverb before an adjective.",
    "good": "remarkably",
    "goodNote": "The similarity is used as proof, so it must be strong."
   }
  },
  "passage": "R03-P4",
  "highlight": "strikingly"
 },
 {
  "id": "R03-P4-03",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, why is phosphorus hard for roots to obtain without help?",
  "options": [
   "It dissolves too quickly in water for roots to hold it.",
   "It is found only deep below the zone that roots reach.",
   "It moves so slowly that the supply near a root runs out.",
   "It is absorbed first by root pathogens in the soil."
  ],
  "answer": 2,
  "explanation": "The passage says phosphorus moves slowly through soil, so roots soon use up what lies around them; the option restates this with \"runs out.\"",
  "ex": {
   "hint": "Find \"phosphorus\" in paragraph 2 → \"moves so slowly ... exhaust the supply\"",
   "evidence": "particularly phosphorus, which moves so slowly through soil that roots alone quickly exhaust the supply around them",
   "keys": [
    "moves so slowly",
    "exhaust the supply around them"
   ],
   "check": "Scan paragraph 2 for the word \"phosphorus\" and read the clause that follows it.",
   "why": "The passage says phosphorus moves slowly through soil, so roots soon use up what lies around them; the option restates this with \"runs out.\"",
   "ws": [
    [
     "which moves so slowly",
     "the reason clause"
    ],
    [
     "roots alone",
     "without the fungus"
    ]
   ],
   "others": {
    "0": "The passage says phosphorus moves slowly, not that it dissolves or moves quickly.",
    "1": "The problem is the area around the root, not depth; depth is never mentioned.",
    "3": "Pathogens appear later in the paragraph, but they are not linked to phosphorus."
   },
   "rule": "For stated-detail questions, locate the key word and choose the option that paraphrases the exact sentence, not one built from nearby words.",
   "trap": {
    "bad": "It is absorbed first by root pathogens",
    "badNote": "\"Root pathogens\" appears in the same paragraph.",
    "good": "The supply near a root runs out",
    "goodNote": "\"Exhaust the supply around them\" means the same thing."
   }
  },
  "passage": "R03-P4",
  "highlight": null
 },
 {
  "id": "R03-P4-04",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Reference",
  "question": "The word \"It\" in paragraph 2 refers to",
  "options": [
   "the supply",
   "the fungus",
   "phosphorus",
   "the root"
  ],
  "answer": 1,
  "explanation": "The fungus is the subject that absorbs the nutrients, and it then passes some of them to its host plant; a fungus, not a mineral or a root, has a host.",
  "ex": {
   "hint": "\"It then delivers ... to its host\" → only the fungus has a host",
   "evidence": "Through this web, the fungus absorbs water and minerals, particularly phosphorus, which moves so slowly through soil that roots alone quickly exhaust the supply around them. It then delivers a portion of these nutrients to its host.",
   "keys": [
    "the fungus absorbs",
    "It then delivers",
    "to its host"
   ],
   "check": "Find the subject of the previous main clause and test each option in place of \"It.\"",
   "why": "The fungus is the subject that absorbs the nutrients, and it then passes some of them to its host plant; a fungus, not a mineral or a root, has a host.",
   "ws": [
    [
     "then",
     "continues the action of the same subject"
    ],
    [
     "its host",
     "the partner of the fungus"
    ]
   ],
   "others": {
    "0": "\"The supply\" is what roots exhaust; a supply cannot deliver nutrients to a host.",
    "2": "Phosphorus is one of the nutrients delivered, so it cannot be the one delivering them.",
    "3": "The root belongs to the host plant; it receives nutrients rather than delivering them to a host."
   },
   "rule": "A pronoun usually refers to the subject of the preceding clause; confirm by substituting each option and checking that the sentence still makes sense.",
   "trap": {
    "bad": "phosphorus",
    "badNote": "It is the nearest singular noun before the pronoun.",
    "good": "the fungus",
    "goodNote": "Only the fungus can deliver nutrients \"to its host.\""
   }
  },
  "passage": "R03-P4",
  "highlight": "It then delivers"
 },
 {
  "id": "R03-P4-05",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: NOT / EXCEPT",
  "question": "According to paragraph 2, host plants may benefit from the fungi in all of the following ways EXCEPT",
  "options": [
   "readier access to phosphorus",
   "protection from leaf-eating insects",
   "improved tolerance of drought",
   "resistance to some root pathogens"
  ],
  "answer": 1,
  "explanation": "The passage lists phosphorus, drought tolerance and resistance to root pathogens, but it never mentions insects or any protection of the leaves.",
  "ex": {
   "hint": "Tick off the three listed benefits → the one left over is the answer",
   "evidence": "Host plants therefore gain readier access to phosphorus, and they frequently show improved tolerance of drought and greater resistance to certain root pathogens as well.",
   "keys": [
    "readier access to phosphorus",
    "improved tolerance of drought",
    "resistance to certain root pathogens"
   ],
   "check": "Find the sentence in paragraph 2 that lists the benefits and match each option against it.",
   "why": "The passage lists phosphorus, drought tolerance and resistance to root pathogens, but it never mentions insects or any protection of the leaves.",
   "ws": [
    [
     "therefore",
     "introduces the benefits"
    ],
    [
     "as well",
     "adds more items to the list"
    ]
   ],
   "others": {
    "0": "Stated: \"readier access to phosphorus.\"",
    "2": "Stated: \"improved tolerance of drought.\"",
    "3": "Stated: \"greater resistance to certain root pathogens.\""
   },
   "rule": "In NOT/EXCEPT questions, three options are in the passage; find them, and the one you cannot find is the answer.",
   "trap": {
    "bad": "resistance to some root pathogens",
    "badNote": "It sounds like a risk rather than a benefit, so some readers pick it.",
    "good": "protection from leaf-eating insects",
    "goodNote": "Insects and leaves are never mentioned."
   }
  },
  "passage": "R03-P4",
  "highlight": null
 },
 {
  "id": "R03-P4-06",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"dubbed\" in paragraph 3 is closest in meaning to",
  "options": [
   "doubted",
   "measured",
   "named",
   "copied"
  ],
  "answer": 2,
  "explanation": "A label in quotation marks follows \"dubbed,\" so the idea has been given that popular name.",
  "ex": {
   "hint": "\"a notion popularly dubbed the 'wood wide web'\" → given the nickname → named",
   "evidence": "a notion popularly dubbed the \"wood wide web.\"",
   "keys": [
    "popularly dubbed",
    "\"wood wide web.\""
   ],
   "check": "Notice that the word is followed by a label in quotation marks.",
   "why": "A label in quotation marks follows \"dubbed,\" so the idea has been given that popular name.",
   "ws": [
    [
     "popularly",
     "the public uses this label"
    ],
    [
     "wood wide web",
     "the name itself, in quotation marks"
    ]
   ],
   "others": {
    "0": "\"Doubted\" looks and sounds similar, but the sentence gives a name, not a judgment.",
    "1": "Nothing is measured; a name in quotation marks follows the word.",
    "3": "\"Copied\" does not fit before a new label for an idea."
   },
   "rule": "When a word is followed by a term in quotation marks, it often means \"called\" or \"named\"; watch for sound-alike options.",
   "trap": {
    "bad": "doubted",
    "badNote": "\"Dubbed\" looks like \"doubted,\" and paragraph 4 does express doubt.",
    "good": "named",
    "goodNote": "A popular label in quotation marks comes right after it."
   }
  },
  "passage": "R03-P4",
  "highlight": "dubbed"
 },
 {
  "id": "R03-P4-07",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that the mushrooms seen on temperate forest floors in autumn",
  "options": [
   "are produced by fungi that partner with tree roots",
   "grow inside the cells of the roots of oaks and pines",
   "are the main source of sugar for many forest trees",
   "appear only where arbuscular fungi are common"
  ],
  "answer": 0,
  "explanation": "The mushrooms come from the same ectomycorrhizal fungi that are joined to tree roots, so they are made by the trees' fungal partners.",
  "ex": {
   "hint": "Fungi that link tree roots \"whose mushrooms appear\" → the mushrooms belong to the root partners",
   "evidence": "where it links the roots of pines, oaks, and birches with fungi whose mushrooms appear on the forest floor each autumn",
   "keys": [
    "links the roots of pines, oaks, and birches",
    "whose mushrooms appear"
   ],
   "check": "Ask whose mushrooms they are: the relative clause \"whose mushrooms\" refers back to the fungi.",
   "why": "The mushrooms come from the same ectomycorrhizal fungi that are joined to tree roots, so they are made by the trees' fungal partners.",
   "ws": [
    [
     "whose mushrooms",
     "the mushrooms belong to these fungi"
    ],
    [
     "This type dominates",
     "ectomycorrhizal fungi"
    ]
   ],
   "others": {
    "1": "Ectomycorrhizal fungi \"never enter the root cells\"; it is the arbuscular type that goes inside cells.",
    "2": "It is the reverse: the plant supplies sugars to the fungus, not the fungus to the tree.",
    "3": "These forests are dominated by the ectomycorrhizal type, not arbuscular fungi."
   },
   "rule": "An inference must follow from the passage's words without adding new facts; reject options that reverse a stated relationship.",
   "trap": {
    "bad": "grow inside the cells of the roots",
    "badNote": "Going inside cells is described in the same paragraph, but for the other type.",
    "good": "are produced by the trees' fungal partners",
    "goodNote": "\"whose mushrooms\" links the mushrooms to the root fungi."
   }
  },
  "passage": "R03-P4",
  "highlight": null
 },
 {
  "id": "R03-P4-08",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Organization & location",
  "question": "Where in the passage does the author describe farming practices that can weaken the partnership between crops and fungi?",
  "options": [
   "Paragraph 1",
   "Paragraph 2",
   "Paragraph 3",
   "Paragraph 4"
  ],
  "answer": 3,
  "explanation": "Paragraph 4 names two farming practices, plowing and heavy fertilizer use, and says they reduce colonization.",
  "ex": {
   "hint": "Farming harm → \"plowing tears apart\" + \"phosphate fertilizer\" → paragraph 4",
   "evidence": "Repeated plowing tears apart fungal networks, and heavy use of phosphate fertilizer can lead crops to reduce the carbon they allocate to their fungal partners, so that colonization declines.",
   "keys": [
    "Repeated plowing tears apart",
    "phosphate fertilizer",
    "colonization declines"
   ],
   "check": "Look for words about farming and damage, such as plowing, fertilizer and decline.",
   "why": "Paragraph 4 names two farming practices, plowing and heavy fertilizer use, and says they reduce colonization.",
   "ws": [
    [
     "agriculture",
     "the paragraph turns to farming"
    ],
    [
     "declines",
     "the partnership becomes weaker"
    ]
   ],
   "others": {
    "0": "Paragraph 1 mentions farm fields only as places where the partnership exists.",
    "1": "Paragraph 2 explains the exchange of nutrients and sugars, not farming practices.",
    "2": "Paragraph 3 says crops form arbuscular partnerships, but it describes no practice that harms them."
   },
   "rule": "For location questions, find the paragraph where the specific idea is actually developed, not one that only mentions a related word.",
   "trap": {
    "bad": "Paragraph 3",
    "badNote": "It mentions \"crops,\" a farming word.",
    "good": "Paragraph 4",
    "goodNote": "Only it explains how plowing and fertilizer weaken the partnership."
   }
  },
  "passage": "R03-P4",
  "highlight": null
 },
 {
  "id": "R03-P4-09",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Tone & attitude",
  "question": "The author's attitude toward the idea of the \"wood wide web\" can best be described as",
  "options": [
   "cautious, because the evidence for it is still limited",
   "enthusiastic, because experiments have fully proven it",
   "dismissive, because no carbon can move between trees",
   "indifferent, because it has no practical importance"
  ],
  "answer": 0,
  "explanation": "The author accepts that some carbon moves but warns that the larger claims go beyond the evidence, which is a cautious, measured view.",
  "ex": {
   "hint": "\"Enthusiasm ... has outpaced the evidence\" but \"some carbon can pass\" → cautious, not dismissive",
   "evidence": "Enthusiasm for this idea has outpaced the evidence, however. Experiments show that some carbon can pass between connected plants, yet how much moves, and whether it meaningfully helps the recipient, remain in lively dispute",
   "keys": [
    "outpaced the evidence",
    "some carbon can pass",
    "lively dispute"
   ],
   "check": "Read the opening of paragraph 4 and note both what the author accepts and what the author doubts.",
   "why": "The author accepts that some carbon moves but warns that the larger claims go beyond the evidence, which is a cautious, measured view.",
   "ws": [
    [
     "however",
     "signals a reservation about the idea"
    ],
    [
     "go well beyond what has been demonstrated",
     "some claims lack support"
    ]
   ],
   "others": {
    "1": "The author says enthusiasm has outpaced the evidence, so the idea is not fully proven.",
    "2": "Too extreme: the author states that \"some carbon can pass between connected plants.\"",
    "3": "The author discusses the idea at length and clearly cares about the evidence."
   },
   "rule": "For attitude questions, avoid extreme options; a writer who accepts part of an idea and questions the rest is cautious or skeptical, not dismissive.",
   "trap": {
    "bad": "dismissive, because no carbon can move",
    "badNote": "The words \"however\" and \"dispute\" sound completely negative.",
    "good": "cautious, evidence still limited",
    "goodNote": "The author admits that some carbon does pass between plants."
   }
  },
  "passage": "R03-P4",
  "highlight": null
 },
 {
  "id": "R03-P4-10",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "the chemical makeup of the sheaths around root tips",
   "further experiments on carbon moving between trees",
   "the fossil record of the earliest land plants",
   "farming methods designed to protect mycorrhizal fungi"
  ],
  "answer": 3,
  "explanation": "The passage ends by asking how farming could be changed to keep the fungi, so the next paragraph would most likely describe such methods.",
  "ex": {
   "hint": "Last sentence: agronomists ask whether farming methods could preserve these allies → next paragraph describes such methods",
   "evidence": "Such findings have prompted agronomists to ask whether farming methods could be adjusted to preserve these ancient allies rather than replace them.",
   "keys": [
    "farming methods could be adjusted",
    "preserve these ancient allies"
   ],
   "check": "Read the final sentence closely; it raises the question that the next paragraph should answer.",
   "why": "The passage ends by asking how farming could be changed to keep the fungi, so the next paragraph would most likely describe such methods.",
   "ws": [
    [
     "Such findings have prompted",
     "a new line of thought begins"
    ],
    [
     "ask whether",
     "a question the next paragraph takes up"
    ]
   ],
   "others": {
    "0": "Root sheaths were described in paragraph 3, and the discussion has already moved past them.",
    "1": "The carbon-transfer debate ended earlier in paragraph 4, when the author turned to agriculture.",
    "2": "Fossils appeared in paragraph 1; a return to them would not follow from the last sentence."
   },
   "rule": "The following topic usually continues the last idea of the final paragraph, often a question or problem raised in the last sentence.",
   "trap": {
    "bad": "further experiments on carbon moving between trees",
    "badNote": "It is the debate discussed at the start of the same paragraph.",
    "good": "farming methods that protect the fungi",
    "goodNote": "The last sentence points straight to it."
   }
  },
  "passage": "R03-P4",
  "highlight": null
 },
 {
  "id": "R03-P5-01",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The history of plant research in eighteenth-century France",
   "The nature, regulation, and effects of the internal daily clock",
   "The role of melatonin in causing sleep disorders",
   "The methods physicians use to treat jet lag in travelers"
  ],
  "answer": 1,
  "explanation": "Every paragraph develops circadian rhythms: their discovery, their molecular basis, their resetting by light, and the results of disruption. Only this option covers all of that.",
  "ex": {
   "hint": "Whole passage → rhythm exists (P1), how it works (P2), how it is reset (P3), what happens when it fails (P4)",
   "evidence": "Biologists call these cycles circadian rhythms, from the Latin circa diem, \"about a day.\"",
   "keys": [
    "circadian rhythms"
   ],
   "check": "Read the first sentence of each paragraph and find the idea they all share.",
   "why": "Every paragraph develops circadian rhythms: their discovery, their molecular basis, their resetting by light, and the results of disruption. Only this option covers all of that.",
   "ws": [
    [
     "Modern research has revealed",
     "P2 turns to the mechanism"
    ],
    [
     "When internal and external time fall out of step",
     "P4 turns to effects"
    ]
   ],
   "others": {
    "0": "The mimosa observation is only one example in paragraph 1; too narrow.",
    "2": "Melatonin is mentioned once in paragraph 3, and the passage does not say it causes sleep disorders.",
    "3": "Jet lag is one example of misalignment in paragraph 4; the passage describes no treatments for it."
   },
   "rule": "The main idea must cover every paragraph. Options built on one detail are too narrow.",
   "trap": {
    "bad": "The history of plant research",
    "badNote": "Paragraph 1 opens with a vivid historical example, so it feels central.",
    "good": "The internal clock: what it is, how it works, what it does",
    "goodNote": "Each later paragraph moves past the mimosa to a new aspect of the clock."
   }
  },
  "passage": "R03-P5",
  "highlight": null
 },
 {
  "id": "R03-P5-02",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"persisted\" in paragraph 1 is closest in meaning to",
  "options": [
   "continued",
   "weakened",
   "reversed",
   "accelerated"
  ],
  "answer": 0,
  "explanation": "The leaves \"kept opening\" and \"folding\" in a dark cupboard, so the movements continued even with no sunlight.",
  "ex": {
   "hint": "persisted without any signal → went on / continued",
   "evidence": "Because the movements persisted without any signal of sunrise or sunset, the observation hinted that the timing originated within the organism itself.",
   "keys": [
    "persisted without any signal"
   ],
   "check": "Look at the sentence before: the leaves kept opening and folding in the dark.",
   "why": "The leaves \"kept opening\" and \"folding\" in a dark cupboard, so the movements continued even with no sunlight.",
   "ws": [
    [
     "kept opening",
     "the movement did not stop"
    ],
    [
     "without any signal",
     "it went on anyway"
    ]
   ],
   "others": {
    "1": "Nothing says the movements became weaker; the point is that they did not stop.",
    "2": "The leaves did not change direction; they still opened in the morning and folded at dusk.",
    "3": "Nothing says the movements became faster."
   },
   "rule": "Replace the word with each option and check it against the nearby context, not just general knowledge.",
   "trap": {
    "bad": "weakened",
    "badNote": "Without sunlight, a test-taker may expect the plant to weaken.",
    "good": "continued",
    "goodNote": "\"kept opening\" in the previous sentence shows the movements went on."
   }
  },
  "passage": "R03-P5",
  "highlight": "persisted"
 },
 {
  "id": "R03-P5-03",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention a mimosa plant in paragraph 1?",
  "options": [
   "To show that daily rhythms can continue without cues from the sun",
   "To explain how plants use sunlight to produce energy",
   "To contrast the rhythms of plants with those of animals",
   "To show that plants react to light faster than animals do"
  ],
  "answer": 0,
  "explanation": "The old belief was that rhythms were passive responses to daylight; the mimosa kept its rhythm in the dark, showing the timing comes from inside.",
  "ex": {
   "hint": "Example after \"however\" → it disproves the old idea that rhythms are only responses to daylight",
   "evidence": "In the eighteenth century, however, a French scientist noticed that the leaves of a mimosa plant kept opening in the morning and folding at dusk even when the plant was confined to a dark cupboard.",
   "keys": [
    "however",
    "confined to a dark cupboard"
   ],
   "check": "Find the belief stated just before the example and see what the example does to it.",
   "why": "The old belief was that rhythms were passive responses to daylight; the mimosa kept its rhythm in the dark, showing the timing comes from inside.",
   "ws": [
    [
     "however",
     "the example challenges the earlier assumption"
    ],
    [
     "dark cupboard",
     "no sunlight reached the plant"
    ]
   ],
   "others": {
    "1": "Photosynthesis is never discussed; the plant was in darkness.",
    "2": "Animals are not compared with plants in paragraph 1.",
    "3": "Speed of reaction to light is never discussed."
   },
   "rule": "For \"Why does the author mention X?\", ask what point X supports in its paragraph, usually the claim right before or after it.",
   "trap": {
    "bad": "How plants use sunlight",
    "badNote": "Plants and light together suggest photosynthesis.",
    "good": "Rhythm continues without the sun",
    "goodNote": "The plant was kept in a dark cupboard and still moved on schedule."
   }
  },
  "passage": "R03-P5",
  "highlight": null
 },
 {
  "id": "R03-P5-04",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, what allows the clock genes to become active again?",
  "options": [
   "The arrival of morning light at the cell nucleus",
   "The transcription of a second set of clock genes",
   "The gradual breakdown of the inhibitory proteins",
   "The movement of proteins out of the nucleus"
  ],
  "answer": 2,
  "explanation": "The passage says the suppression is lifted as the inhibitory proteins are slowly degraded, that is, broken down.",
  "ex": {
   "hint": "suppression is lifted ← proteins slowly degraded",
   "evidence": "As the inhibitory proteins are slowly degraded, the suppression is lifted and the cycle begins anew.",
   "keys": [
    "slowly degraded",
    "the suppression is lifted"
   ],
   "check": "Find the sentence that says when the suppression of the genes ends.",
   "why": "The passage says the suppression is lifted as the inhibitory proteins are slowly degraded, that is, broken down.",
   "ws": [
    [
     "As",
     "gives the cause"
    ],
    [
     "begins anew",
     "the genes start again"
    ]
   ],
   "others": {
    "0": "Light is discussed in paragraph 3 as a reset signal, not as what ends the suppression inside the cell.",
    "1": "No second set of genes is mentioned.",
    "3": "The proteins move into the nucleus, not out of it; this reverses the passage."
   },
   "rule": "Stated-detail answers restate one sentence in new words (degraded → breakdown). Check the direction of every action.",
   "trap": {
    "bad": "movement of proteins out of the nucleus",
    "badNote": "The paragraph talks about proteins moving and the nucleus, so the words look familiar.",
    "good": "breakdown of the inhibitory proteins",
    "goodNote": "\"degraded\" means broken down; the proteins moved INTO the nucleus."
   }
  },
  "passage": "R03-P5",
  "highlight": null
 },
 {
  "id": "R03-P5-05",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Reference",
  "question": "The word \"them\" in paragraph 2 refers to",
  "options": [
   "clock genes",
   "these proteins",
   "cells",
   "the nucleus"
  ],
  "answer": 1,
  "explanation": "The genes encode and produce proteins, so \"them\" refers to these proteins, the subject of the same sentence.",
  "ex": {
   "hint": "genes that produced them → the genes made the proteins",
   "evidence": "Once sufficiently concentrated, these proteins migrate back into the nucleus and suppress the very genes that produced them.",
   "keys": [
    "these proteins",
    "produced them"
   ],
   "check": "Ask: what did the genes produce? Look back for a plural noun that fits.",
   "why": "The genes encode and produce proteins, so \"them\" refers to these proteins, the subject of the same sentence.",
   "ws": [
    [
     "the proteins they encode",
     "genes make proteins"
    ],
    [
     "them",
     "plural, something the genes produced"
    ]
   ],
   "others": {
    "0": "The genes are the producers; genes cannot have produced themselves here.",
    "2": "Cells are where the process happens; the genes do not produce cells.",
    "3": "\"the nucleus\" is singular, but \"them\" is plural."
   },
   "rule": "Substitute each option for the pronoun and check number (singular/plural) and logic.",
   "trap": {
    "bad": "clock genes",
    "badNote": "\"genes\" is the closest plural noun to \"them\".",
    "good": "these proteins",
    "goodNote": "Genes produce proteins, so only proteins make sense."
   }
  },
  "passage": "R03-P5",
  "highlight": "them"
 },
 {
  "id": "R03-P5-06",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Stated detail",
  "question": "According to paragraph 3, why do the sleep-wake cycles of isolated people drift?",
  "options": [
   "Their bodies stop producing melatonin at night.",
   "Their clock genes are no longer transcribed.",
   "Their social activities become irregular.",
   "Their internal cycle lasts a little more than a day."
  ],
  "answer": 3,
  "explanation": "The passage gives the reason directly: the human clock's intrinsic period is slightly longer than twenty-four hours.",
  "ex": {
   "hint": "drift, because ... slightly longer than twenty-four hours",
   "evidence": "In people isolated from environmental cues, sleep-wake cycles drift, because the intrinsic period of the human clock is, on average, slightly longer than twenty-four hours.",
   "keys": [
    "because",
    "slightly longer than twenty-four hours"
   ],
   "check": "Find \"drift\" and read the clause after \"because\".",
   "why": "The passage gives the reason directly: the human clock's intrinsic period is slightly longer than twenty-four hours.",
   "ws": [
    [
     "because",
     "introduces the reason"
    ],
    [
     "intrinsic period",
     "the clock's own cycle length"
    ]
   ],
   "others": {
    "0": "Melatonin release is described later; the passage never says it stops in isolation.",
    "1": "Nothing says the genes stop working; the clock keeps running, just not on exactly 24 hours.",
    "2": "Social activity is listed as a possible reset signal, not as the reason for drifting."
   },
   "rule": "For \"why\" detail questions, look for because, since, so, therefore near the key word.",
   "trap": {
    "bad": "Their social activities become irregular.",
    "badNote": "Social activity appears in the same paragraph as a time cue.",
    "good": "The internal cycle is a bit longer than 24 hours",
    "goodNote": "The \"because\" clause gives the answer."
   }
  },
  "passage": "R03-P5",
  "highlight": null
 },
 {
  "id": "R03-P5-07",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as a zeitgeber that can reset the clock?",
  "options": [
   "Temperature",
   "Air pressure",
   "Mealtimes",
   "Social activity"
  ],
  "answer": 1,
  "explanation": "Temperature, mealtimes, and social activity are all listed; air pressure appears nowhere in the passage.",
  "ex": {
   "hint": "Check each option against the list → air pressure is missing",
   "evidence": "Temperature, mealtimes, and social activity can all serve this function, but light is the most potent.",
   "keys": [
    "Temperature, mealtimes, and social activity"
   ],
   "check": "Find the list of cues in paragraph 3 and tick off each option.",
   "why": "Temperature, mealtimes, and social activity are all listed; air pressure appears nowhere in the passage.",
   "ws": [
    [
     "can all serve this function",
     "the list of zeitgebers"
    ],
    [
     "but light",
     "a fourth cue, the strongest"
    ]
   ],
   "others": {
    "0": "Temperature is the first item in the list.",
    "2": "Mealtimes are the second item in the list.",
    "3": "Social activity is the third item in the list."
   },
   "rule": "For NOT/EXCEPT, find where the passage lists items and eliminate the three that appear.",
   "trap": {
    "bad": "Social activity",
    "badNote": "It sounds less biological, so it seems unlikely to affect a clock.",
    "good": "Air pressure",
    "goodNote": "It is the only option missing from the list."
   }
  },
  "passage": "R03-P5",
  "highlight": null
 },
 {
  "id": "R03-P5-08",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"exacerbate\" in paragraph 4 is closest in meaning to",
  "options": [
   "reveal",
   "prevent",
   "measure",
   "worsen"
  ],
  "answer": 3,
  "explanation": "The paragraph is about problems caused by clocks falling out of step; bright screens add to the mismatch, so \"exacerbate\" means make worse.",
  "ex": {
   "hint": "screens may exacerbate the mismatch → make a bad situation worse",
   "evidence": "Late-evening exposure to bright screens may exacerbate the mismatch.",
   "keys": [
    "exacerbate the mismatch"
   ],
   "check": "Note that the paragraph lists harms of misalignment; this sentence adds one more harmful factor.",
   "why": "The paragraph is about problems caused by clocks falling out of step; bright screens add to the mismatch, so \"exacerbate\" means make worse.",
   "ws": [
    [
     "consequences can be considerable",
     "the paragraph is about harm"
    ],
    [
     "mismatch",
     "a problem that can grow"
    ]
   ],
   "others": {
    "0": "Screens do not show the mismatch; they affect it.",
    "1": "This is the opposite meaning; the paragraph lists things that harm, not protect.",
    "2": "Screens are not a tool for measuring anything."
   },
   "rule": "With a hard word, use the tone of the paragraph: here every sentence describes harm, so the word adds harm.",
   "trap": {
    "bad": "prevent",
    "badNote": "A reader who guesses may pick a word that sounds like a solution.",
    "good": "worsen",
    "goodNote": "The paragraph lists problems, and screens add to them."
   }
  },
  "passage": "R03-P5",
  "highlight": "exacerbate"
 },
 {
  "id": "R03-P5-09",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Inference",
  "question": "What can be inferred from paragraph 4 about the link between circadian disruption and illness?",
  "options": [
   "Researchers have not yet confirmed that the disruption directly causes illness.",
   "Illness usually causes the disruption rather than the reverse.",
   "The link has been found only among night-shift workers.",
   "Recent studies have shown that no such link exists."
  ],
  "answer": 0,
  "explanation": "Studies found a link, but proving direct causation has been difficult, so the causal role is not yet confirmed.",
  "ex": {
   "hint": "linked ... although establishing direct causation has proved difficult → link found, cause not proven",
   "evidence": "Epidemiological studies have linked such prolonged disruption to sleep disorders and metabolic problems, although establishing direct causation has proved difficult.",
   "keys": [
    "linked",
    "establishing direct causation has proved difficult"
   ],
   "check": "Look for a word that limits the claim, such as although.",
   "why": "Studies found a link, but proving direct causation has been difficult, so the causal role is not yet confirmed.",
   "ws": [
    [
     "although",
     "limits the claim"
    ],
    [
     "proved difficult",
     "not yet achieved"
    ]
   ],
   "others": {
    "1": "The passage never says illness causes the disruption.",
    "2": "The studies concern prolonged disruption in general, not only night-shift workers.",
    "3": "The passage says a link has been found, the opposite of no link."
   },
   "rule": "An inference must follow from the text with no added facts; words like although and difficult show the limits of a claim.",
   "trap": {
    "bad": "Recent studies have shown that no such link exists.",
    "badNote": "\"proved difficult\" can be misread as \"disproved\".",
    "good": "Link found, cause not yet confirmed",
    "goodNote": "\"linked\" shows a connection; \"difficult\" shows the cause is unproven."
   }
  },
  "passage": "R03-P5",
  "highlight": null
 },
 {
  "id": "R03-P5-10",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Tone & attitude",
  "question": "The author's attitude toward chronotherapy can best be described as",
  "options": [
   "dismissive",
   "alarmed",
   "cautiously hopeful",
   "unreservedly enthusiastic"
  ],
  "answer": 2,
  "explanation": "The author introduces chronotherapy with \"Intriguingly\" and says it may reshape medicine, but also notes it remains in its infancy; that mix is cautious hope.",
  "ex": {
   "hint": "Although ... in its infancy (caution) + may yet reshape modern medicine (hope)",
   "evidence": "Although this approach remains in its infancy, it illustrates how an ancient biological mechanism may yet reshape modern medicine.",
   "keys": [
    "remains in its infancy",
    "may yet reshape modern medicine"
   ],
   "check": "Look for both positive and limiting words in the last sentences.",
   "why": "The author introduces chronotherapy with \"Intriguingly\" and says it may reshape medicine, but also notes it remains in its infancy; that mix is cautious hope.",
   "ws": [
    [
     "Intriguingly",
     "positive interest"
    ],
    [
     "in its infancy",
     "a limit: still early"
    ],
    [
     "may yet",
     "hope, not certainty"
    ]
   ],
   "others": {
    "0": "The author sees promise in the approach, so the attitude is not dismissive.",
    "1": "Nothing expresses fear or worry about chronotherapy.",
    "3": "\"remains in its infancy\" and \"may\" show reservations, so the enthusiasm is not unreserved."
   },
   "rule": "For tone, weigh every attitude word; when praise and hedges appear together, choose a mixed, moderate option.",
   "trap": {
    "bad": "unreservedly enthusiastic",
    "badNote": "\"Intriguingly\" and \"reshape modern medicine\" sound very positive.",
    "good": "cautiously hopeful",
    "goodNote": "\"in its infancy\" and \"may yet\" add caution."
   }
  },
  "passage": "R03-P5",
  "highlight": null
 },
 {
  "id": "R04-P1-01",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "How wind builds sand dunes and makes them move",
   "Why deserts contain such large amounts of loose sand",
   "The damage that moving sand causes to farmland",
   "The difference between particles of dust and sand"
  ],
  "answer": 0,
  "explanation": "Paragraph 1 explains how a dune starts, paragraph 2 how wind moves sand, paragraph 3 how a dune advances, and paragraph 4 how fast dunes travel and how people slow them.",
  "ex": {
   "hint": "Main idea → the topic every paragraph develops: dunes forming and moving",
   "evidence": "A dune is a mound or ridge of sand piled up by the wind.",
   "keys": [
    "piled up by the wind"
   ],
   "check": "Read the first sentence of each paragraph and ask what they have in common.",
   "why": "Paragraph 1 explains how a dune starts, paragraph 2 how wind moves sand, paragraph 3 how a dune advances, and paragraph 4 how fast dunes travel and how people slow them.",
   "ws": [
    [
     "far from permanent",
     "the passage will explain how dunes change and move"
    ],
    [
     "the whole dune gradually advances",
     "the central process of the passage"
    ]
   ],
   "others": {
    "1": "The passage says a supply of loose sand is needed, but it never explains why deserts have so much of it.",
    "2": "Damage to farmland is one detail in paragraph 4, not the topic of the whole passage.",
    "3": "Dust is mentioned in only one sentence of paragraph 2; it is too narrow."
   },
   "rule": "For a main-idea question, choose the option that covers the whole passage, not one paragraph or one detail.",
   "trap": {
    "bad": "The damage that moving sand causes",
    "badNote": "The last paragraph is vivid and stays in memory.",
    "good": "How wind builds dunes and makes them move",
    "goodNote": "Three of the four paragraphs are about formation and movement."
   }
  },
  "passage": "R04-P1",
  "highlight": null
 },
 {
  "id": "R04-P1-02",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as a condition needed for a dune to form?",
  "options": [
   "A large supply of loose sand",
   "A wind strong enough to move sand",
   "A layer of damp soil under the sand",
   "An obstacle where sand can collect"
  ],
  "answer": 2,
  "explanation": "The passage lists loose sand, a strong wind and an obstacle or rough ground; damp soil is never mentioned.",
  "ex": {
   "hint": "NOT question → find the list of three conditions and cross out each one that appears",
   "evidence": "three conditions are usually needed: a large supply of loose sand, a wind strong enough to move it, and an obstacle or a patch of rough ground where the sand can begin to collect",
   "keys": [
    "a large supply of loose sand",
    "a wind strong enough to move it",
    "an obstacle"
   ],
   "check": "Look for the word \"conditions\" in paragraph 1 and read the list after the colon.",
   "why": "The passage lists loose sand, a strong wind and an obstacle or rough ground; damp soil is never mentioned.",
   "ws": [
    [
     "three conditions",
     "a list of exactly three items follows"
    ]
   ],
   "others": {
    "0": "Stated: \"a large supply of loose sand.\"",
    "1": "Stated: \"a wind strong enough to move it.\"",
    "3": "Stated: \"an obstacle or a patch of rough ground where the sand can begin to collect.\""
   },
   "rule": "For NOT/EXCEPT questions, check every option against the passage; three will be found, and the one that is missing is the answer.",
   "trap": {
    "bad": "An obstacle where sand can collect",
    "badNote": "It sounds less important than sand and wind, so it feels like the odd one out.",
    "good": "A layer of damp soil under the sand",
    "goodNote": "Moisture and soil never appear anywhere in paragraph 1."
   }
  },
  "passage": "R04-P1",
  "highlight": null
 },
 {
  "id": "R04-P1-03",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"distinctive\" in paragraph 2 is closest in meaning to",
  "options": [
   "rapid",
   "dangerous",
   "visible",
   "characteristic"
  ],
  "answer": 3,
  "explanation": "The paragraph then describes a particular method, saltation, that belongs to sand; \"distinctive\" means typical of one thing and different from others, so \"characteristic\" fits.",
  "ex": {
   "hint": "\"a distinctive way\" → a special way of its own → characteristic",
   "evidence": "Wind moves sand in a distinctive way.",
   "keys": [
    "distinctive way"
   ],
   "check": "Read the sentences after the word: they describe the special way sand moves.",
   "why": "The paragraph then describes a particular method, saltation, that belongs to sand; \"distinctive\" means typical of one thing and different from others, so \"characteristic\" fits.",
   "ws": [
    [
     "saltation",
     "the name of the special way, which explains \"distinctive\""
    ]
   ],
   "others": {
    "0": "The grains move in short hops and some are pushed \"slowly\"; the word is not about speed.",
    "1": "Nothing in paragraph 2 says the way sand moves is harmful.",
    "2": "The word is about the kind of movement, not about whether people can see it."
   },
   "rule": "For vocabulary in context, replace the word with each option and keep the one that fits the meaning of the nearby sentences.",
   "trap": {
    "bad": "rapid",
    "badNote": "Wind suggests fast movement.",
    "good": "characteristic",
    "goodNote": "The paragraph explains a particular method, not a speed."
   }
  },
  "passage": "R04-P1",
  "highlight": "distinctive"
 },
 {
  "id": "R04-P1-04",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Reference",
  "question": "The phrase \"they travel\" in paragraph 2 refers to",
  "options": [
   "the finest particles",
   "most sand grains",
   "larger grains",
   "short hops"
  ],
  "answer": 1,
  "explanation": "The sentence says most sand grains are too heavy to fly as dust, so they, the same grains, move by saltation.",
  "ex": {
   "hint": "Pronoun → look back in the same sentence for a plural noun that can travel by saltation",
   "evidence": "Most sand grains are too heavy for that, so they travel by saltation, a series of short hops close to the ground.",
   "keys": [
    "Most sand grains",
    "they travel"
   ],
   "check": "Find the subject of the first half of the same sentence.",
   "why": "The sentence says most sand grains are too heavy to fly as dust, so they, the same grains, move by saltation.",
   "ws": [
    [
     "too heavy for that",
     "contrast with the dust in the sentence before; the heavy grains are the subject"
    ],
    [
     "so",
     "joins the cause (too heavy) to the result (they travel)"
    ]
   ],
   "others": {
    "0": "The finest particles are carried high into the air as dust; they do not hop.",
    "2": "Larger grains are introduced later and cannot be lifted at all; they are pushed.",
    "3": "Short hops are the way of traveling, not the things that travel."
   },
   "rule": "For a reference question, put each option in place of the pronoun; the correct noun usually comes just before it and makes the sentence true.",
   "trap": {
    "bad": "short hops",
    "badNote": "It is the nearest plural noun, right after the pronoun.",
    "good": "most sand grains",
    "goodNote": "A pronoun usually points back, and only grains can travel."
   }
  },
  "passage": "R04-P1",
  "highlight": "they travel"
 },
 {
  "id": "R04-P1-05",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, what happens to sand grains that are too large to be lifted by the wind?",
  "options": [
   "They are carried high into the air as dust.",
   "They move forward in a series of short hops.",
   "They stay completely still on the surface.",
   "They are pushed along by other grains' impacts."
  ],
  "answer": 3,
  "explanation": "The passage says larger grains are pushed along the surface when hopping grains strike them.",
  "ex": {
   "hint": "Detail → scan for \"cannot be lifted\" in paragraph 2",
   "evidence": "Larger grains that cannot be lifted at all are pushed slowly along the surface by the impacts of the hopping grains.",
   "keys": [
    "cannot be lifted at all",
    "pushed slowly along the surface"
   ],
   "check": "Scan paragraph 2 for words that match \"too large to be lifted\".",
   "why": "The passage says larger grains are pushed along the surface when hopping grains strike them.",
   "ws": [
    [
     "Larger grains",
     "the key words of the question, restated"
    ],
    [
     "by the impacts",
     "tells what moves the large grains"
    ]
   ],
   "others": {
    "0": "Only the finest particles become dust.",
    "1": "Short hops describe middle-sized grains that can be lifted, not grains that cannot.",
    "2": "They are not still; they are pushed slowly along."
   },
   "rule": "For stated detail, find the words from the question in the passage and read that sentence carefully; the answer restates it.",
   "trap": {
    "bad": "They move in short hops.",
    "badNote": "Saltation is the main idea of the paragraph, so it seems to apply to all grains.",
    "good": "They are pushed along by impacts.",
    "goodNote": "The question is only about grains that cannot be lifted."
   }
  },
  "passage": "R04-P1",
  "highlight": null
 },
 {
  "id": "R04-P1-06",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"accumulates\" in paragraph 3 is closest in meaning to",
  "options": [
   "shrinks",
   "hardens",
   "scatters",
   "builds up"
  ],
  "answer": 3,
  "explanation": "The sand keeps collecting at the top until the pile is too big and slides; \"accumulates\" means gathers or builds up.",
  "ex": {
   "hint": "\"accumulates ... until the pile becomes unstable\" → collects more and more → builds up",
   "evidence": "Sand accumulates at the top of the slip face until the pile becomes unstable, and then it slides down in small avalanches.",
   "keys": [
    "accumulates",
    "until the pile becomes unstable"
   ],
   "check": "Ask what must happen to the sand for a pile to become unstable.",
   "why": "The sand keeps collecting at the top until the pile is too big and slides; \"accumulates\" means gathers or builds up.",
   "ws": [
    [
     "the pile",
     "sand is gathering into a heap"
    ],
    [
     "deposited on the slip face",
     "sand is added there, supporting the meaning \"builds up\""
    ]
   ],
   "others": {
    "0": "A pile that shrinks would not become unstable and slide.",
    "1": "Nothing says the sand becomes hard; it slides in avalanches, so it stays loose.",
    "2": "Scattering is the opposite of gathering into a pile."
   },
   "rule": "When a word is new, use the result in the same sentence (here, the pile becomes unstable) to work out its meaning.",
   "trap": {
    "bad": "scatters",
    "badNote": "The sand later slides down, which looks like spreading out.",
    "good": "builds up",
    "goodNote": "The sliding happens only after the sand has piled up."
   }
  },
  "passage": "R04-P1",
  "highlight": "accumulates"
 },
 {
  "id": "R04-P1-07",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that if the wind always blew from the east, a dune would",
  "options": [
   "gradually move toward the east",
   "remain in exactly the same place",
   "gradually move toward the west",
   "have its steep side facing east"
  ],
  "answer": 2,
  "explanation": "A wind from the east blows toward the west, and the passage says a dune advances in the direction the wind blows, so it would move west.",
  "ex": {
   "hint": "The dune advances in the direction the wind blows → wind from the east blows west",
   "evidence": "the whole dune gradually advances in the direction the wind blows",
   "keys": [
    "advances in the direction the wind blows"
   ],
   "check": "Decide which way a wind \"from the east\" pushes sand.",
   "why": "A wind from the east blows toward the west, and the passage says a dune advances in the direction the wind blows, so it would move west.",
   "ws": [
    [
     "The side that faces the wind",
     "the gentle windward side would face east"
    ],
    [
     "advances",
     "the dune moves; it does not stay still"
    ]
   ],
   "others": {
    "0": "This reverses the direction: a wind from the east carries sand away from the east.",
    "1": "The passage says sand is constantly moved from one side to the other, so the dune advances.",
    "3": "The steep slip face is on the side away from the wind, which would be the west side."
   },
   "rule": "For an inference, apply what the passage states to a new case; do not add facts the passage does not give.",
   "trap": {
    "bad": "move toward the east",
    "badNote": "\"East\" is the only direction in the question, so it is easy to repeat it.",
    "good": "move toward the west",
    "goodNote": "A wind is named for where it comes from, not where it goes."
   }
  },
  "passage": "R04-P1",
  "highlight": null
 },
 {
  "id": "R04-P1-08",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Organization & location",
  "question": "How is the information in paragraph 3 organized?",
  "options": [
   "The two sides of a dune are described, and then the dune's movement is explained.",
   "Several kinds of dunes are compared, and then they are ranked by their size.",
   "A problem caused by dunes is stated, and then possible solutions are given.",
   "An early theory about dunes is presented, and then it is shown to be wrong."
  ],
  "answer": 0,
  "explanation": "Paragraph 3 first describes the gentle windward slope and the steep slip face, and its last sentence uses both sides to explain how the dune moves forward.",
  "ex": {
   "hint": "Windward slope → slip face → \"the whole dune gradually advances\"",
   "evidence": "As sand is continually removed from the windward side and deposited on the slip face, the whole dune gradually advances in the direction the wind blows.",
   "keys": [
    "windward side",
    "slip face",
    "the whole dune gradually advances"
   ],
   "check": "Follow the paragraph sentence by sentence and note what each part describes.",
   "why": "Paragraph 3 first describes the gentle windward slope and the steep slip face, and its last sentence uses both sides to explain how the dune moves forward.",
   "ws": [
    [
     "windward slope",
     "first side described"
    ],
    [
     "slip face",
     "second side described"
    ]
   ],
   "others": {
    "1": "Paragraph 3 describes one typical dune; it does not compare kinds or rank them by size.",
    "2": "Problems and solutions are the plan of paragraph 4, not paragraph 3.",
    "3": "No theory is presented or rejected anywhere in the passage."
   },
   "rule": "For an organization question, label what each sentence of the paragraph does, then choose the option that matches that order.",
   "trap": {
    "bad": "A problem is stated, then solutions are given.",
    "badNote": "This is a real pattern in the passage, but in the wrong paragraph.",
    "good": "Two sides are described, then the movement is explained.",
    "goodNote": "Check the paragraph number in the question."
   }
  },
  "passage": "R04-P1",
  "highlight": null
 },
 {
  "id": "R04-P1-09",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 4 that a dune covered with grasses and shrubs would most likely",
  "options": [
   "move more slowly than a dune with no plants",
   "travel faster because roots loosen the sand",
   "bury nearby roads sooner than a bare dune",
   "lose its windward slope within a single year"
  ],
  "answer": 0,
  "explanation": "People plant grasses and shrubs to slow dune migration because their roots hold the sand, so a dune covered with plants would probably move more slowly than a bare one.",
  "ex": {
   "hint": "Roots \"hold the sand in place\" → less sand moves → the dune moves more slowly",
   "evidence": "To slow it down, communities plant grasses and shrubs whose roots hold the sand in place",
   "keys": [
    "To slow it down",
    "hold the sand in place"
   ],
   "check": "Find why communities plant grasses and shrubs.",
   "why": "People plant grasses and shrubs to slow dune migration because their roots hold the sand, so a dune covered with plants would probably move more slowly than a bare one.",
   "ws": [
    [
     "To slow it down",
     "states the purpose of the planting"
    ],
    [
     "hold the sand in place",
     "the roots stop grains from being blown away"
    ]
   ],
   "others": {
    "1": "The passage says roots hold the sand; it never says they loosen it.",
    "2": "Plants are used to prevent sand from burying roads, not to make it happen sooner.",
    "3": "The passage gives no information about a dune losing its windward slope."
   },
   "rule": "An inference must follow logically from the passage; reject options that contradict it or go beyond it.",
   "trap": {
    "bad": "bury nearby roads sooner",
    "badNote": "Roads and burying are words taken from the same paragraph.",
    "good": "move more slowly",
    "goodNote": "The stated purpose of planting is to slow dunes down."
   }
  },
  "passage": "R04-P1",
  "highlight": null
 },
 {
  "id": "R04-P1-10",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Tone & attitude",
  "question": "Which of the following best describes the author's attitude toward human efforts to control dunes?",
  "options": [
   "Strongly critical",
   "Cautiously positive",
   "Completely indifferent",
   "Openly amused"
  ],
  "answer": 1,
  "explanation": "The author says the efforts can influence where dunes go, which is positive, but adds \"sometimes,\" which limits the claim, so the attitude is cautiously positive.",
  "ex": {
   "hint": "\"can sometimes influence\" → positive (can) but limited (sometimes) → cautiously positive",
   "evidence": "These efforts suggest that, although dunes are shaped by natural forces, human action can sometimes influence where they go.",
   "keys": [
    "can sometimes influence"
   ],
   "check": "Look at the author's final sentence about the efforts and notice the hedging word.",
   "why": "The author says the efforts can influence where dunes go, which is positive, but adds \"sometimes,\" which limits the claim, so the attitude is cautiously positive.",
   "ws": [
    [
     "sometimes",
     "a hedge: the author does not claim complete success"
    ],
    [
     "although",
     "admits that natural forces are still strong"
    ]
   ],
   "others": {
    "0": "The author never says the efforts are useless or harmful.",
    "2": "The author judges the efforts in the last sentence, so the author is not indifferent.",
    "3": "The style is serious and academic; nothing is presented as funny."
   },
   "rule": "For tone or attitude, look at the judging words and hedges (can, sometimes, may) the author uses about the subject.",
   "trap": {
    "bad": "Strongly critical",
    "badNote": "\"Although\" and \"natural forces\" seem to downplay human action.",
    "good": "Cautiously positive",
    "goodNote": "\"can ... influence\" is approval; \"sometimes\" makes it careful."
   }
  },
  "passage": "R04-P1",
  "highlight": null
 },
 {
  "id": "R04-P2-01",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "How Benjamin Franklin mapped the Atlantic Ocean",
   "Why western Europe has mild winters",
   "How hurricanes gain strength over warm water",
   "The path, causes, and effects of a major current"
  ],
  "answer": 3,
  "explanation": "Paragraph 1 traces where the current flows, paragraph 2 how sailors used it, paragraph 3 what drives it and what it does, and paragraph 4 its effect on Europe, so the whole passage is about one major current.",
  "ex": {
   "hint": "Each paragraph covers one side of the Gulf Stream → route, history, causes, effects",
   "evidence": "The Gulf Stream is one of the most powerful ocean currents on Earth.",
   "keys": [
    "one of the most powerful ocean currents"
   ],
   "check": "Read the first sentence of each paragraph and find the idea they all share.",
   "why": "Paragraph 1 traces where the current flows, paragraph 2 how sailors used it, paragraph 3 what drives it and what it does, and paragraph 4 its effect on Europe, so the whole passage is about one major current.",
   "ws": [
    [
     "Modern oceanographers know",
     "signals the causes section"
    ],
    [
     "Popular accounts often claim",
     "signals a discussion of the current's effects"
    ]
   ],
   "others": {
    "0": "Too narrow: Franklin appears only in paragraph 2, and he charted one current, not the whole ocean.",
    "1": "Too narrow: Europe's winters are discussed only in paragraph 4.",
    "2": "Too narrow: hurricanes are mentioned in a single clause in paragraph 3."
   },
   "rule": "The main idea must cover every paragraph; an option that fits only one paragraph is too narrow.",
   "trap": {
    "bad": "How Benjamin Franklin mapped the Atlantic",
    "badNote": "The story about Franklin is vivid and easy to remember.",
    "good": "The path, causes, and effects of the current",
    "goodNote": "Only this option covers all four paragraphs."
   }
  },
  "passage": "R04-P2",
  "highlight": null
 },
 {
  "id": "R04-P2-02",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, where does the Gulf Stream turn away from the coast of the United States?",
  "options": [
   "In the Straits of Florida",
   "Near Cape Hatteras, North Carolina",
   "Where it leaves the Gulf of Mexico",
   "Along the coast of southern Florida"
  ],
  "answer": 1,
  "explanation": "The passage says the current turns away from the shore near Cape Hatteras and then heads northeast into the open ocean.",
  "ex": {
   "hint": "\"turns away from the shore\" = leaves the coast → Cape Hatteras",
   "evidence": "Near Cape Hatteras, North Carolina, it turns away from the shore and heads northeast across the open Atlantic.",
   "keys": [
    "Near Cape Hatteras, North Carolina",
    "turns away from the shore"
   ],
   "check": "Scan paragraph 1 for words that mean leaving the coast.",
   "why": "The passage says the current turns away from the shore near Cape Hatteras and then heads northeast into the open ocean.",
   "ws": [
    [
     "From there",
     "moves the description along the route, step by step"
    ],
    [
     "turns away from the shore",
     "the exact point asked about"
    ]
   ],
   "others": {
    "0": "The Straits of Florida are where the current passes early on, before it moves north along the coast.",
    "2": "The Gulf of Mexico is where the current begins, not where it leaves the coast.",
    "3": "Southern Florida is at the start of the route; the current then follows the coast northward."
   },
   "rule": "For a stated detail, find the sentence that restates the question's key words and take the answer from it.",
   "trap": {
    "bad": "In the Straits of Florida",
    "badNote": "It is another place name from the same paragraph.",
    "good": "Near Cape Hatteras",
    "goodNote": "Only this place goes with \"turns away from the shore.\""
   }
  },
  "passage": "R04-P2",
  "highlight": null
 },
 {
  "id": "R04-P2-03",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention Benjamin Franklin in paragraph 2?",
  "options": [
   "To argue that Franklin was the first person to discover the current",
   "To explain how mail was delivered in the American colonies",
   "To show that sailors used the current before it was scientifically explained",
   "To suggest that merchant ships were built better than mail ships"
  ],
  "answer": 2,
  "explanation": "The paragraph opens by saying sailors knew the current before science explained it, and the Franklin story shows whalers and, later, other captains using that knowledge to plan their routes.",
  "ex": {
   "hint": "Topic sentence \"Sailors noticed the current long before scientists could explain it\" → Franklin is the example",
   "evidence": "Sailors noticed the current long before scientists could explain it.",
   "keys": [
    "long before scientists could explain it"
   ],
   "check": "Read the first sentence of paragraph 2; the Franklin story supports it.",
   "why": "The paragraph opens by saying sailors knew the current before science explained it, and the Franklin story shows whalers and, later, other captains using that knowledge to plan their routes.",
   "ws": [
    [
     "Sailors noticed",
     "the general point that the example supports"
    ],
    [
     "With such charts",
     "shows the practical use of the knowledge"
    ]
   ],
   "others": {
    "0": "Franklin learned about the current from a whaling captain, so the passage does not present him as its discoverer.",
    "1": "The postal service is only background for Franklin's question; the paragraph is about the current.",
    "3": "The passage never compares how the ships were built; the difference in travel time came from the current."
   },
   "rule": "When asked why an author mentions something, look at the point the paragraph makes, usually in its first sentence; the detail is there to support that point.",
   "trap": {
    "bad": "Franklin was the first to discover the current",
    "badNote": "Famous names suggest a discovery story.",
    "good": "Sailors used the current before science explained it",
    "goodNote": "He learned of the current from a whaler, so he was not first."
   }
  },
  "passage": "R04-P2",
  "highlight": null
 },
 {
  "id": "R04-P2-04",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 2 that the mail ships sailing from England to America",
  "options": [
   "were much larger than most merchant ships",
   "used the charts that Franklin had published",
   "were commanded by experienced whaling captains",
   "often sailed against the current on their way west"
  ],
  "answer": 3,
  "explanation": "Franklin's question was why the mail ships were slower, and the answer he got was that crews who knew the current kept out of it; the mail ships must therefore have been sailing against it.",
  "ex": {
   "hint": "Whalers avoided sailing against the current + mail ships were slower → mail ships did not avoid it",
   "evidence": "He learned from an experienced whaling captain that whalers knew the current well and avoided sailing against it.",
   "keys": [
    "avoided sailing against it"
   ],
   "check": "Ask what the whaler's explanation tells you about why the mail ships were slow.",
   "why": "Franklin's question was why the mail ships were slower, and the answer he got was that crews who knew the current kept out of it; the mail ships must therefore have been sailing against it.",
   "ws": [
    [
     "wondered why",
     "sets up a puzzle that the next sentence answers"
    ],
    [
     "avoided sailing against it",
     "what the slow ships were not doing"
    ]
   ],
   "others": {
    "0": "The size of the ships is never mentioned; the delay is linked to the current.",
    "1": "The charts were published later, after Franklin had asked his question, so the slow voyages did not use them.",
    "2": "The whaling captain only gave Franklin information; nothing says whalers commanded the mail ships."
   },
   "rule": "An inference must follow from what the passage says, combined step by step; it is never a new fact the passage does not support.",
   "trap": {
    "bad": "They used the charts Franklin published",
    "badNote": "The charts appear in the same paragraph.",
    "good": "They sailed against the current",
    "goodNote": "The word \"later\" shows the charts came after the slow trips."
   }
  },
  "passage": "R04-P2",
  "highlight": null
 },
 {
  "id": "R04-P2-05",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The phrase \"steer clear of\" in paragraph 2 is closest in meaning to",
  "options": [
   "avoid",
   "follow closely",
   "measure",
   "cross quickly"
  ],
  "answer": 0,
  "explanation": "Captains rode the current going east but, as the whalers did, kept away from it going west, so \"steer clear of\" means avoid.",
  "ex": {
   "hint": "\"ride the current\" east vs. \"steer clear of it\" west → opposite of riding it",
   "evidence": "With such charts, captains could ride the current when traveling east and steer clear of it when sailing west.",
   "keys": [
    "ride the current",
    "steer clear of it"
   ],
   "check": "Look at the contrast in the same sentence: east and west, ride and steer clear of.",
   "why": "Captains rode the current going east but, as the whalers did, kept away from it going west, so \"steer clear of\" means avoid.",
   "ws": [
    [
     "and steer clear of",
     "contrasts with riding the current"
    ],
    [
     "avoided sailing against it",
     "the earlier sentence uses avoid for the same idea"
    ]
   ],
   "others": {
    "1": "Following the current closely is riding it, the opposite of what the phrase describes.",
    "2": "The sentence is about choosing a route, not measuring the current.",
    "3": "Crossing the current quickly would still put the ship in it; the point is to stay out of it."
   },
   "rule": "For vocabulary, find a contrast or a restatement near the word and test each option in the sentence.",
   "trap": {
    "bad": "follow closely",
    "badNote": "\"Steer\" sounds like guiding a ship along a path.",
    "good": "avoid",
    "goodNote": "The contrast with \"ride the current\" means staying away."
   }
  },
  "passage": "R04-P2",
  "highlight": "steer clear of"
 },
 {
  "id": "R04-P2-06",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Reference",
  "question": "The word \"it\" in the phrase \"it becomes\" in paragraph 3 refers to",
  "options": [
   "the Earth's spin",
   "the flow",
   "the western edge",
   "the ocean basin"
  ],
  "answer": 1,
  "explanation": "The Earth's spin pushes the flow against the western edge, and there the flow becomes fast and narrow; an edge or a basin cannot move fast.",
  "ex": {
   "hint": "What becomes fast and narrow? Only moving water → the flow",
   "evidence": "the Earth's spin concentrates the flow along the western edge of the ocean basin, where it becomes fast and narrow",
   "keys": [
    "concentrates the flow",
    "it becomes fast and narrow"
   ],
   "check": "Put each option in place of \"it\" and see which can become fast and narrow.",
   "why": "The Earth's spin pushes the flow against the western edge, and there the flow becomes fast and narrow; an edge or a basin cannot move fast.",
   "ws": [
    [
     "where",
     "points back to the place, the western edge, where the change happens"
    ],
    [
     "fast and narrow",
     "describes moving water"
    ]
   ],
   "others": {
    "0": "The Earth's spin causes the change; it is not what becomes fast and narrow.",
    "2": "The western edge is the place where the change happens, marked by \"where\"; an edge does not move.",
    "3": "The ocean basin is the whole area, and it does not flow or become narrow."
   },
   "rule": "Replace the pronoun with each option; the right antecedent makes sense with the verb and its description.",
   "trap": {
    "bad": "the western edge",
    "badNote": "It is the noun closest to \"it\".",
    "good": "the flow",
    "goodNote": "Only the flow can become fast and narrow."
   }
  },
  "passage": "R04-P2",
  "highlight": "it becomes"
 },
 {
  "id": "R04-P2-07",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as an effect of the Gulf Stream's warm water?",
  "options": [
   "Giving off heat to the air",
   "Adding moisture to weather systems",
   "Making some hurricanes stronger",
   "Slowing the winds over the Atlantic"
  ],
  "answer": 3,
  "explanation": "The passage lists heat, moisture and stronger hurricanes as effects; winds appear only as a cause that drives the current, and nothing says the current slows them.",
  "ex": {
   "hint": "Three effects listed in one sentence: heat, moisture, hurricanes → winds are a cause, not an effect",
   "evidence": "As the warm water moves north, it gives off heat to the air above it, adds moisture to passing weather systems, and can strengthen hurricanes that cross its path.",
   "keys": [
    "gives off heat",
    "adds moisture",
    "can strengthen hurricanes"
   ],
   "check": "Find the sentence that lists what the warm water does and tick off each option.",
   "why": "The passage lists heat, moisture and stronger hurricanes as effects; winds appear only as a cause that drives the current, and nothing says the current slows them.",
   "ws": [
    [
     "As the warm water moves north",
     "introduces the list of effects"
    ],
    [
     "driven mainly by wind",
     "winds are named as a cause, not an effect"
    ]
   ],
   "others": {
    "0": "Stated: the water \"gives off heat to the air above it.\"",
    "1": "Stated: it \"adds moisture to passing weather systems.\"",
    "2": "Stated: it \"can strengthen hurricanes that cross its path.\""
   },
   "rule": "For NOT/EXCEPT, find each option in the passage; the three you find are wrong answers, and the one you cannot find is the answer.",
   "trap": {
    "bad": "Giving off heat to the air",
    "badNote": "Students sometimes pick the first option they recognize without reading the question word NOT.",
    "good": "Slowing the winds over the Atlantic",
    "goodNote": "Wind is mentioned, but only as a cause of the current."
   }
  },
  "passage": "R04-P2",
  "highlight": null
 },
 {
  "id": "R04-P2-08",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"prevailing\" in paragraph 4 is closest in meaning to",
  "options": [
   "strong",
   "seasonal",
   "most common",
   "warm"
  ],
  "answer": 2,
  "explanation": "Prevailing winds are the usual, dominant winds in a region; here the westerlies regularly carry ocean heat onto land, so \"most common\" fits.",
  "ex": {
   "hint": "\"prevailing westerly winds\" = the winds that usually blow there → most common",
   "evidence": "many climate scientists point out that prevailing westerly winds, which carry warmth from the ocean onto land, are also important",
   "keys": [
    "prevailing westerly winds"
   ],
   "check": "Think about what kind of winds could carry ocean warmth to land all winter long.",
   "why": "Prevailing winds are the usual, dominant winds in a region; here the westerlies regularly carry ocean heat onto land, so \"most common\" fits.",
   "ws": [
    [
     "westerly winds",
     "the usual direction of wind in that region"
    ],
    [
     "which carry warmth",
     "describes a regular, steady role"
    ]
   ],
   "others": {
    "0": "Strength is not the idea; prevailing winds are the usual ones, whether strong or not.",
    "1": "Seasonal means only at certain times of year, but the passage describes a steady pattern.",
    "3": "The winds carry warmth, but \"prevailing\" does not describe their temperature; \"warm\" comes from the next clause."
   },
   "rule": "Test each option in the sentence; an option that borrows a nearby word (warmth) is often a trap.",
   "trap": {
    "bad": "strong",
    "badNote": "\"Prevail\" sounds like winning, so it suggests power.",
    "good": "most common",
    "goodNote": "Prevailing winds are the ones that blow most often."
   }
  },
  "passage": "R04-P2",
  "highlight": "prevailing"
 },
 {
  "id": "R04-P2-09",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Tone & attitude",
  "question": "What is the author's attitude toward the claim that the Gulf Stream by itself keeps western Europe mild?",
  "options": [
   "The author fully accepts the claim as correct.",
   "The author thinks the claim is partly true but overstated.",
   "The author rejects the claim as completely false.",
   "The author shows no interest in whether the claim is true."
  ],
  "answer": 1,
  "explanation": "The author calls the view \"somewhat exaggerated\" yet agrees that the current \"does carry heat\" toward Europe, so the claim is seen as partly true but too strong.",
  "ex": {
   "hint": "\"somewhat exaggerated\" + \"does carry heat ... but ... also important\" → partly true, overstated",
   "evidence": "This view is somewhat exaggerated. The current does carry heat toward Europe through its extension, the North Atlantic Current, but many climate scientists point out that prevailing westerly winds",
   "keys": [
    "somewhat exaggerated",
    "does carry heat",
    "but"
   ],
   "check": "Look for the author's own judgment words right after the claim.",
   "why": "The author calls the view \"somewhat exaggerated\" yet agrees that the current \"does carry heat\" toward Europe, so the claim is seen as partly true but too strong.",
   "ws": [
    [
     "somewhat exaggerated",
     "a mild, qualified criticism"
    ],
    [
     "does carry heat",
     "the author grants part of the claim"
    ]
   ],
   "others": {
    "0": "The author calls the view exaggerated, so it is not fully accepted.",
    "2": "\"Somewhat\" and \"does carry heat\" show the author accepts part of it, so it is not completely false.",
    "3": "The author gives a clear judgment and reasons, so there is interest."
   },
   "rule": "For tone, notice softening words like \"somewhat\" or \"partly\"; they point to a moderate attitude, not an extreme one.",
   "trap": {
    "bad": "rejects the claim as completely false",
    "badNote": "\"Exaggerated\" looks like total disagreement.",
    "good": "partly true but overstated",
    "goodNote": "\"Somewhat\" and \"does carry heat\" keep part of the claim."
   }
  },
  "passage": "R04-P2",
  "highlight": null
 },
 {
  "id": "R04-P2-10",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "how researchers detect changes in the Gulf Stream",
   "the rest of Benjamin Franklin's scientific career",
   "why the Gulf Stream starts in the Gulf of Mexico",
   "how hurricanes form over the Gulf of Mexico"
  ],
  "answer": 0,
  "explanation": "The passage ends by saying researchers watch the current for signs of change, so the next paragraph would most naturally explain how they do this.",
  "ex": {
   "hint": "Last sentence: \"watch it closely for signs of change\" → next: how scientists watch for change",
   "evidence": "researchers continue to watch it closely for signs of change.",
   "keys": [
    "watch it closely",
    "signs of change"
   ],
   "check": "Read the last sentence of the passage; it usually introduces the next topic.",
   "why": "The passage ends by saying researchers watch the current for signs of change, so the next paragraph would most naturally explain how they do this.",
   "ws": [
    [
     "continue to watch",
     "points forward to ongoing research"
    ],
    [
     "Even so",
     "turns from the Europe debate to the current's wider importance"
    ]
   ],
   "others": {
    "1": "Franklin belongs to paragraph 2; the passage has moved on and does not return to him at the end.",
    "2": "Where the current starts was already covered in paragraph 1.",
    "3": "Hurricanes were mentioned only briefly in paragraph 3, and the ending does not lead back to them."
   },
   "rule": "The following topic continues the idea in the final sentence, not a topic from an earlier paragraph.",
   "trap": {
    "bad": "why the Gulf Stream starts in the Gulf of Mexico",
    "badNote": "It uses the current's name and sounds related.",
    "good": "how researchers detect changes",
    "goodNote": "It continues \"watch it closely for signs of change.\""
   }
  },
  "passage": "R04-P2",
  "highlight": null
 },
 {
  "id": "R04-P3-01",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "Why most lightning stays inside storm clouds",
   "How to judge the distance of an approaching storm",
   "The history of scientific research on thunderstorms",
   "How lightning and thunder form and what effects they have"
  ],
  "answer": 3,
  "explanation": "The passage explains how charge builds and lightning strikes, how thunder is made, and how lightning affects nature and people, so only this option covers the whole passage.",
  "ex": {
   "hint": "Look at all four paragraphs → charge (1), flash (2), thunder (3), effects (4)",
   "evidence": "Few natural events are as dramatic as a thunderstorm, yet the processes behind its flashes and booms are still only partly understood.",
   "keys": [
    "the processes behind its flashes and booms"
   ],
   "check": "Read the first sentence of each paragraph and find the idea that covers all of them.",
   "why": "The passage explains how charge builds and lightning strikes, how thunder is made, and how lightning affects nature and people, so only this option covers the whole passage.",
   "ws": [
    [
     "flashes and booms",
     "the passage is about both lightning and thunder"
    ],
    [
     "plays a useful role",
     "the last paragraph turns to lightning's effects"
    ]
   ],
   "others": {
    "0": "Lightning inside clouds is only one sentence at the end of paragraph 2; too narrow.",
    "1": "Counting seconds to estimate distance is one detail in paragraph 3; too narrow.",
    "2": "The passage never tells the history of storm research or names scientists."
   },
   "rule": "A main idea answer must cover every paragraph; an option that fits only one paragraph is too narrow.",
   "trap": {
    "bad": "How to judge the distance of a storm",
    "badNote": "It is a memorable, practical detail, so it feels important.",
    "good": "How lightning and thunder form and their effects",
    "goodNote": "Check that the option fits paragraphs 1, 2, 3 and 4, not just one."
   }
  },
  "passage": "R04-P3",
  "highlight": null
 },
 {
  "id": "R04-P3-02",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"acquire\" in paragraph 1 is closest in meaning to",
  "options": [
   "lose",
   "gain",
   "share",
   "measure"
  ],
  "answer": 1,
  "explanation": "When ice crystals and graupel collide, charge passes between them, and the crystals come to have a positive charge; so \"acquire\" means \"gain.\"",
  "ex": {
   "hint": "\"tend to acquire a positive charge\" → the crystals come to have a charge → gain",
   "evidence": "The lighter crystals, which tend to acquire a positive charge",
   "keys": [
    "acquire a positive charge"
   ],
   "check": "Put each option in place of \"acquire\" and see which keeps the meaning of the sentence.",
   "why": "When ice crystals and graupel collide, charge passes between them, and the crystals come to have a positive charge; so \"acquire\" means \"gain.\"",
   "ws": [
    [
     "charge passes between them",
     "charge moves from one particle to another, so one side gains it"
    ],
    [
     "carrying a negative charge",
     "the graupel ends up with the opposite charge"
    ]
   ],
   "others": {
    "0": "The crystals end up with a positive charge; they do not lose one.",
    "2": "Nothing says the crystals share the charge; each kind of particle ends up with its own charge.",
    "3": "The sentence is about the charge the crystals get, not about measuring it."
   },
   "rule": "For vocabulary in context, replace the word with each option and choose the one that fits the sentence's logic.",
   "trap": {
    "bad": "lose",
    "badNote": "Charge passes between the particles, so it is easy to think the crystals give charge away.",
    "good": "gain",
    "goodNote": "The crystals end up holding a positive charge, so they gain it."
   }
  },
  "passage": "R04-P3",
  "highlight": "acquire"
 },
 {
  "id": "R04-P3-03",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Stated detail",
  "question": "According to paragraph 1, the negatively charged particles in a storm cloud are",
  "options": [
   "found mainly in the lower and middle parts of the cloud",
   "carried by updrafts to the top of the cloud",
   "smaller and lighter than the ice crystals",
   "formed in air that is above freezing"
  ],
  "answer": 0,
  "explanation": "The graupel carries a negative charge and gathers in the lower and middle regions of the cloud.",
  "ex": {
   "hint": "negative charge → heavier graupel → lower and middle regions",
   "evidence": "The lighter crystals, which tend to acquire a positive charge, are swept toward the top of the cloud, while the heavier graupel, carrying a negative charge, accumulates in the lower and middle regions.",
   "keys": [
    "carrying a negative charge",
    "in the lower and middle regions"
   ],
   "check": "Find the words \"negative charge\" and read what the sentence says about those particles.",
   "why": "The graupel carries a negative charge and gathers in the lower and middle regions of the cloud.",
   "ws": [
    [
     "lighter crystals",
     "positive charge goes to the top"
    ],
    [
     "heavier graupel",
     "negative charge stays lower"
    ]
   ],
   "others": {
    "1": "It is the positively charged crystals that are swept to the top.",
    "2": "The negative graupel is heavier and larger, not smaller and lighter.",
    "3": "The droplets are carried into air that is well below freezing."
   },
   "rule": "For a stated detail question, find the key word of the question in the passage and match the option to that exact sentence.",
   "trap": {
    "bad": "carried by updrafts to the top",
    "badNote": "Updrafts and the top of the cloud are both in the paragraph, but they describe the positive crystals.",
    "good": "lower and middle parts",
    "goodNote": "Match \"negative\" with \"heavier graupel\", not with \"lighter crystals\"."
   }
  },
  "passage": "R04-P3",
  "highlight": null
 },
 {
  "id": "R04-P3-04",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Reference",
  "question": "The word \"their\" in the phrase \"streamers of their own\" in paragraph 2 refers to",
  "options": [
   "short jumps",
   "neighboring clouds",
   "observers",
   "tall objects"
  ],
  "answer": 3,
  "explanation": "Trees and buildings send up their own streamers to meet the leader, so \"their\" refers to the tall objects.",
  "ex": {
   "hint": "Who sends up streamers? → tall objects such as trees and buildings",
   "evidence": "As it nears the ground, tall objects such as trees and buildings send up streamers of their own",
   "keys": [
    "tall objects such as trees and buildings",
    "streamers of their own"
   ],
   "check": "Find the subject of \"send up\"; the owner of the streamers is the same thing.",
   "why": "Trees and buildings send up their own streamers to meet the leader, so \"their\" refers to the tall objects.",
   "ws": [
    [
     "such as trees and buildings",
     "examples of the tall objects"
    ],
    [
     "of their own",
     "the streamers belong to the subject of the same clause"
    ]
   ],
   "others": {
    "0": "The short jumps describe how the leader moves; jumps do not send up streamers.",
    "1": "Neighboring clouds appear later, in the last sentence about lightning between clouds.",
    "2": "Observers only see the flash; they do not send up streamers."
   },
   "rule": "For a reference question, put each option in place of the pronoun and keep the one that makes sense in the sentence.",
   "trap": {
    "bad": "short jumps",
    "badNote": "\"short jumps\" is the plural noun just before the sentence, so it looks like the closest antecedent.",
    "good": "tall objects",
    "goodNote": "The subject of the same clause, \"tall objects\", is what sends up streamers."
   }
  },
  "passage": "R04-P3",
  "highlight": "streamers of their own"
 },
 {
  "id": "R04-P3-05",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"surges\" in paragraph 2 is closest in meaning to",
  "options": [
   "rushes",
   "leaks",
   "pauses",
   "circles"
  ],
  "answer": 0,
  "explanation": "A powerful current that makes a brilliant flash moves suddenly and with force, so \"surges\" means \"rushes\".",
  "ex": {
   "hint": "\"A powerful current then surges\" → moves suddenly and strongly",
   "evidence": "A powerful current then surges along the channel in what is called the return stroke, producing the brilliant flash that observers see.",
   "keys": [
    "A powerful current then surges"
   ],
   "check": "Notice \"powerful\" and \"brilliant flash\"; the verb must describe strong, fast movement.",
   "why": "A powerful current that makes a brilliant flash moves suddenly and with force, so \"surges\" means \"rushes\".",
   "ws": [
    [
     "powerful current",
     "strong movement is expected"
    ],
    [
     "brilliant flash",
     "the result is sudden and intense"
    ]
   ],
   "others": {
    "1": "\"Leaks\" means escapes slowly and weakly, the opposite of a powerful current.",
    "2": "\"Pauses\" means stops for a moment, but the current flows along the channel.",
    "3": "The current runs along a path from cloud to ground; it does not go around in circles."
   },
   "rule": "Use clue words near the target word (adjectives, results) to decide the strength and direction of its meaning.",
   "trap": {
    "bad": "leaks",
    "badNote": "\"Leaks\" is also about something flowing along a path, so it sounds related.",
    "good": "rushes",
    "goodNote": "\"Powerful\" shows the flow is strong and fast, not slow."
   }
  },
  "passage": "R04-P3",
  "highlight": "surges"
 },
 {
  "id": "R04-P3-06",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned in paragraph 2 as part of a cloud-to-ground lightning strike?",
  "options": [
   "A faint channel moving down from the cloud",
   "A leader that rises from the top of the cloud",
   "Streamers sent up by objects on the ground",
   "A strong current that produces a bright flash"
  ],
  "answer": 1,
  "explanation": "The paragraph says the stepped leader moves downward toward the ground; it never mentions a leader rising from the top of the cloud.",
  "ex": {
   "hint": "Tick the mentioned ones: leader down ✓, streamers up ✓, return stroke flash ✓ → the rest is the answer",
   "evidence": "a faint channel of charged air called a stepped leader zigzags downward from the cloud in a series of short jumps. As it nears the ground, tall objects such as trees and buildings send up streamers of their own, and when the two meet, a path is completed. A powerful current then surges along the channel in what is called the return stroke, producing the brilliant flash that observers see.",
   "keys": [
    "zigzags downward from the cloud",
    "send up streamers",
    "producing the brilliant flash"
   ],
   "check": "Find each option in paragraph 2 and cross out the three that are described.",
   "why": "The paragraph says the stepped leader moves downward toward the ground; it never mentions a leader rising from the top of the cloud.",
   "ws": [
    [
     "zigzags downward",
     "the leader travels down, not up"
    ],
    [
     "send up",
     "only the streamers from the ground move upward"
    ]
   ],
   "others": {
    "0": "Mentioned: the stepped leader is a faint channel that zigzags downward from the cloud.",
    "2": "Mentioned: tall objects such as trees and buildings send up streamers.",
    "3": "Mentioned: the return stroke is a powerful current that produces the brilliant flash."
   },
   "rule": "For NOT/EXCEPT questions, find and cross out the three options the passage states; the one left is the answer.",
   "trap": {
    "bad": "Streamers sent up by objects on the ground",
    "badNote": "\"Up\" appears in the passage, so a reader may mix up which thing goes up.",
    "good": "A leader that rises from the top of the cloud",
    "goodNote": "The leader goes downward; only the streamers rise, and they come from the ground."
   }
  },
  "passage": "R04-P3",
  "highlight": null
 },
 {
  "id": "R04-P3-07",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that if a person sees a flash and hears the thunder about nine seconds later, the lightning struck",
  "options": [
   "about nine kilometers away",
   "less than one kilometer away",
   "roughly three kilometers away",
   "directly above the person"
  ],
  "answer": 2,
  "explanation": "The passage says to divide the seconds by three to get kilometers, and nine divided by three is about three kilometers.",
  "ex": {
   "hint": "seconds ÷ 3 = kilometers → 9 ÷ 3 = 3 km",
   "evidence": "By counting the seconds between the two and dividing by three, a listener can roughly estimate the distance to the strike in kilometers.",
   "keys": [
    "dividing by three",
    "in kilometers"
   ],
   "check": "Find the rule for estimating distance and apply it to nine seconds.",
   "why": "The passage says to divide the seconds by three to get kilometers, and nine divided by three is about three kilometers.",
   "ws": [
    [
     "dividing by three",
     "the number of seconds must be divided"
    ],
    [
     "before the thunder arrives",
     "the delay grows with distance"
    ]
   ],
   "others": {
    "0": "This uses the seconds directly as kilometers and forgets to divide by three.",
    "1": "A nine-second delay means the strike was several kilometers away, not very close.",
    "3": "A strike directly overhead would give almost no delay between flash and thunder."
   },
   "rule": "For an inference question, combine what the passage states with the situation in the question; the answer must follow logically from the text.",
   "trap": {
    "bad": "about nine kilometers away",
    "badNote": "The number nine is in the question, so it is easy to copy it into the answer.",
    "good": "roughly three kilometers away",
    "goodNote": "Apply the rule in the passage: divide the seconds by three."
   }
  },
  "passage": "R04-P3",
  "highlight": null
 },
 {
  "id": "R04-P3-08",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"prolong\" in paragraph 3 is closest in meaning to",
  "options": [
   "soften",
   "repeat",
   "absorb",
   "extend"
  ],
  "answer": 3,
  "explanation": "The sentence explains why thunder is long and rolling; echoes add to this and make it last even longer, so \"prolong\" means \"extend\".",
  "ex": {
   "hint": "\"long, rolling character\" ... \"prolong it further\" → make it last longer",
   "evidence": "The long, rolling character of thunder arises because sound from different parts of the long channel reaches the listener at slightly different times, and echoes from hills and buildings prolong it further.",
   "keys": [
    "The long, rolling character",
    "prolong it further"
   ],
   "check": "See what the sentence explains: why thunder lasts a long time.",
   "why": "The sentence explains why thunder is long and rolling; echoes add to this and make it last even longer, so \"prolong\" means \"extend\".",
   "ws": [
    [
     "long, rolling character",
     "the topic is how long thunder lasts"
    ],
    [
     "further",
     "adds more of the same effect: more length"
    ]
   ],
   "others": {
    "0": "Nothing says echoes make thunder quieter or gentler.",
    "1": "Echoes do send sound back, but the point is that the rumble lasts longer, not that the thunder happens again.",
    "2": "\"Absorb\" means take in; hills that echo send sound back instead of taking it in."
   },
   "rule": "When a word connects to an idea stated earlier in the same sentence, use that idea to choose the meaning.",
   "trap": {
    "bad": "repeat",
    "badNote": "Echoes suggest a sound being heard again, so \"repeat\" seems logical.",
    "good": "extend",
    "goodNote": "The sentence is about the thunder's length; \"further\" adds to its long, rolling character."
   }
  },
  "passage": "R04-P3",
  "highlight": "prolong"
 },
 {
  "id": "R04-P3-09",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention nitrogen and oxygen in paragraph 4?",
  "options": [
   "To identify the gases that carry charge inside a storm cloud",
   "To show why lightning often starts wildfires in forests",
   "To explain one way lightning is helpful to living things",
   "To describe the gases that produce the sound of thunder"
  ],
  "answer": 2,
  "explanation": "The gases are an example of lightning's useful role: the compounds they form reach the soil and help feed plants.",
  "ex": {
   "hint": "\"plays a useful role\" → nitrogen and oxygen combine → compounds nourish plants",
   "evidence": "Although lightning is often viewed simply as a hazard, it also plays a useful role in the natural world. The intense heat of a stroke causes nitrogen and oxygen in the air to combine, forming compounds that rain carries down to the soil, where they help nourish plants.",
   "keys": [
    "plays a useful role",
    "help nourish plants"
   ],
   "check": "Read the sentence before the mention; it tells you what the example is meant to support.",
   "why": "The gases are an example of lightning's useful role: the compounds they form reach the soil and help feed plants.",
   "ws": [
    [
     "Although lightning is often viewed simply as a hazard",
     "contrast: now a positive side"
    ],
    [
     "help nourish plants",
     "the benefit the example shows"
    ]
   ],
   "others": {
    "0": "Charge in the cloud is carried by ice crystals and graupel (paragraph 1), not by these gases.",
    "1": "Wildfires are a separate point in the next sentence and are not linked to nitrogen and oxygen.",
    "3": "Thunder comes from heated air expanding (paragraph 3); these gases are not mentioned as the source of the sound."
   },
   "rule": "For an author's purpose question, ask what point the example supports; the topic sentence of the paragraph usually tells you.",
   "trap": {
    "bad": "To show why lightning starts wildfires",
    "badNote": "Wildfires are in the same paragraph, right after the gases.",
    "good": "To show a helpful effect of lightning",
    "goodNote": "The gases form compounds that nourish plants, which supports \"a useful role\"."
   }
  },
  "passage": "R04-P3",
  "highlight": "nitrogen and oxygen"
 },
 {
  "id": "R04-P3-10",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Tone & attitude",
  "question": "The author's attitude toward lightning can best be described as",
  "options": [
   "appreciative of its benefits but mindful of its dangers",
   "mainly fearful of its destructive power",
   "doubtful that scientists will ever explain it",
   "indifferent to its effects on people"
  ],
  "answer": 0,
  "explanation": "The author points out lightning's useful role in nature but also says its dangers should never be underestimated, a balanced and respectful view.",
  "ex": {
   "hint": "\"useful role\" + \"dangers should never be underestimated\" → balanced view",
   "evidence": "Although lightning is often viewed simply as a hazard, it also plays a useful role in the natural world.",
   "keys": [
    "plays a useful role"
   ],
   "check": "Look for the author's own judgments, especially words that show value or warning, in the last paragraph.",
   "why": "The author points out lightning's useful role in nature but also says its dangers should never be underestimated, a balanced and respectful view.",
   "ws": [
    [
     "plays a useful role",
     "positive view of lightning's benefits"
    ],
    [
     "Nevertheless, its dangers should never be underestimated",
     "warning about its risks"
    ]
   ],
   "others": {
    "1": "The author does not focus only on harm and argues against seeing lightning simply as a hazard.",
    "2": "The passage says the processes are still only partly understood, which is not doubt that they will ever be explained.",
    "3": "The author warns about the dangers and passes on safety advice, which shows concern for people, not indifference."
   },
   "rule": "For a tone question, collect the author's evaluative words from the whole passage; a balanced passage needs a balanced answer.",
   "trap": {
    "bad": "doubtful that scientists will ever explain it",
    "badNote": "The first sentence says the processes are \"only partly understood\", which sounds doubtful.",
    "good": "appreciative but mindful of dangers",
    "goodNote": "\"Partly understood\" is a fact about today, not a doubt about the future; the last paragraph shows both benefit and danger."
   }
  },
  "passage": "R04-P3",
  "highlight": null
 },
 {
  "id": "R04-P4-01",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The history of cave exploration in Slovenia and Italy",
   "Methods of cleaning groundwater in sandy aquifers",
   "The growth of stalactites and stalagmites in caves",
   "How karst terrain and caves form and why they matter"
  ],
  "answer": 3,
  "explanation": "The passage defines karst, explains how acidic water dissolves the rock, shows how caves form and decorate, and ends with why karst aquifers need protection; only this option covers all of it.",
  "ex": {
   "hint": "Karst defined in paragraph 1 → its chemistry, its caves and its water problems follow",
   "evidence": "Geologists call such terrain karst, after a limestone region along the border of Slovenia and Italy where it was first studied in detail",
   "keys": [
    "call such terrain karst"
   ],
   "check": "Read paragraph 1 for the topic, then check that paragraphs 2-4 (dissolving, caves, water supply) all develop it.",
   "why": "The passage defines karst, explains how acidic water dissolves the rock, shows how caves form and decorate, and ends with why karst aquifers need protection; only this option covers all of it.",
   "ws": [
    [
     "karst",
     "the key term the whole passage explains"
    ],
    [
     "more than a scenic curiosity",
     "the last paragraph turns to why karst matters"
    ]
   ],
   "others": {
    "0": "Slovenia and Italy appear only to explain where the name comes from; exploration history is not discussed.",
    "1": "Sandy aquifers are mentioned in one sentence of paragraph 4 only as a contrast with karst.",
    "2": "Stalactites and stalagmites are one detail at the end of paragraph 3; this is too narrow."
   },
   "rule": "The main idea must cover the whole passage. Reject options that match only one sentence or one paragraph.",
   "trap": {
    "bad": "The growth of stalactites and stalagmites",
    "badNote": "These vivid cave formations are easy to remember.",
    "good": "How soluble rock becomes karst and caves, and why it matters",
    "goodNote": "Only this idea runs through all four paragraphs."
   }
  },
  "passage": "R04-P4",
  "highlight": null
 },
 {
  "id": "R04-P4-02",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"pocked\" in paragraph 1 is closest in meaning to",
  "options": [
   "flooded",
   "surrounded",
   "dotted",
   "enriched"
  ],
  "answer": 2,
  "explanation": "Fields covered here and there with many small hollows are dotted with them, so \"dotted\" keeps the meaning of the sentence.",
  "ex": {
   "hint": "\"pocked with bowl-shaped depressions\" → marked here and there with holes → dotted",
   "evidence": "fields are pocked with bowl-shaped depressions called sinkholes",
   "keys": [
    "pocked with bowl-shaped depressions"
   ],
   "check": "Look at what the fields are pocked with: many separate hollows spread across them.",
   "why": "Fields covered here and there with many small hollows are dotted with them, so \"dotted\" keeps the meaning of the sentence.",
   "ws": [
    [
     "bowl-shaped depressions",
     "many separate hollows scattered over the surface"
    ]
   ],
   "others": {
    "0": "The water vanishes into the ground; the sentence does not say the fields are under water.",
    "1": "The hollows are in the fields, not around their edges.",
    "3": "Nothing is added to improve the fields; sinkholes are holes, not riches."
   },
   "rule": "For vocabulary in context, replace the word with each option and keep the one that fits the sentence's meaning.",
   "trap": {
    "bad": "flooded",
    "badNote": "The paragraph is full of water words (rivers, streams, springs).",
    "good": "dotted",
    "goodNote": "The fields have many separate holes spread over them."
   }
  },
  "passage": "R04-P4",
  "highlight": "pocked"
 },
 {
  "id": "R04-P4-03",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"exploits\" in paragraph 2 is closest in meaning to",
  "options": [
   "damages",
   "avoids",
   "makes use of",
   "fills in"
  ],
  "answer": 2,
  "explanation": "The water takes advantage of existing cracks and layers as paths and then widens them, so it makes use of them.",
  "ex": {
   "hint": "Water exploits cracks → uses the weak places to move through → makes use of",
   "evidence": "Water exploits joints and bedding planes, the cracks and layers that divide a rock mass, and gradually enlarges them into channels",
   "keys": [
    "exploits",
    "enlarges them into channels"
   ],
   "check": "See what the water does with the joints and bedding planes next: it travels along them and widens them.",
   "why": "The water takes advantage of existing cracks and layers as paths and then widens them, so it makes use of them.",
   "ws": [
    [
     "The attack is not uniform",
     "water chooses certain paths, the ones it can use"
    ],
    [
     "gradually enlarges them",
     "the water follows and widens these paths"
    ]
   ],
   "others": {
    "0": "The water does widen the cracks later, but \"exploits\" means using them as paths, not harming them.",
    "1": "The water goes into the cracks, the opposite of avoiding them.",
    "3": "The cracks become larger channels, not filled ones."
   },
   "rule": "Words like \"exploit\" have several meanings; choose the one the context needs, not the most familiar or negative one.",
   "trap": {
    "bad": "damages",
    "badNote": "\"Exploit\" often sounds negative, and the rock is dissolved.",
    "good": "makes use of",
    "goodNote": "The water uses the cracks as ready-made routes."
   }
  },
  "passage": "R04-P4",
  "highlight": "exploits"
 },
 {
  "id": "R04-P4-04",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Reference",
  "question": "The word \"it\" in the phrase \"it reacts\" in paragraph 2 refers to",
  "options": [
   "rainwater",
   "the weak acid solution",
   "decaying plants",
   "calcite"
  ],
  "answer": 1,
  "explanation": "Only an acid can be \"feeble compared with laboratory acids,\" and the sentence before names a weak solution of carbonic acid, so \"it\" refers to that solution.",
  "ex": {
   "hint": "\"Although feeble compared with laboratory acids, it reacts\" → something that is an acid → the carbonic acid solution",
   "evidence": "The result is a weak solution of carbonic acid. Although feeble compared with laboratory acids, it reacts readily with calcite",
   "keys": [
    "a weak solution of carbonic acid",
    "it reacts readily with calcite"
   ],
   "check": "Go back one sentence and find the noun that can be compared with laboratory acids.",
   "why": "Only an acid can be \"feeble compared with laboratory acids,\" and the sentence before names a weak solution of carbonic acid, so \"it\" refers to that solution.",
   "ws": [
    [
     "compared with laboratory acids",
     "the thing meant is itself an acid"
    ],
    [
     "The result is",
     "introduces the noun the next sentence talks about"
    ]
   ],
   "others": {
    "0": "Rainwater is the subject of the sentence before, but once it absorbs the gas the passage calls the result an acid solution; rainwater itself is not compared with acids.",
    "2": "Decaying plants raise carbon dioxide in the soil; it does not react with calcite.",
    "3": "Calcite is what the acid reacts with, so it cannot also be the thing that reacts."
   },
   "rule": "For a pronoun, look at the nearest earlier noun that matches it in number and fits every word of the pronoun's own sentence.",
   "trap": {
    "bad": "rainwater",
    "badNote": "Rainwater is the subject of the sentence just before.",
    "good": "the weak acid solution",
    "goodNote": "Only an acid can be compared with laboratory acids."
   }
  },
  "passage": "R04-P4",
  "highlight": "it reacts"
 },
 {
  "id": "R04-P4-05",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: NOT / EXCEPT",
  "question": "All of the following are mentioned in paragraph 3 as forms in which calcite is deposited in caves EXCEPT",
  "options": [
   "formations that hang from the ceiling",
   "bowl-shaped hollows in the floor",
   "formations that build up from the floor",
   "columns that join the ceiling and floor"
  ],
  "answer": 1,
  "explanation": "Paragraph 3 lists stalactites, stalagmites and columns; bowl-shaped hollows are the sinkholes of paragraph 1, which are holes in the land surface, not calcite deposits.",
  "ex": {
   "hint": "List after the colon: stalactites, stalagmites, columns → hollows are not deposits",
   "evidence": "the mineral is deposited in characteristic forms: stalactites that hang from the ceiling, stalagmites that build upward from the floor, and columns where the two eventually join",
   "keys": [
    "stalactites that hang from the ceiling",
    "stalagmites that build upward from the floor",
    "columns where the two eventually join"
   ],
   "check": "Find the list after \"deposited in characteristic forms\" and tick off each option.",
   "why": "Paragraph 3 lists stalactites, stalagmites and columns; bowl-shaped hollows are the sinkholes of paragraph 1, which are holes in the land surface, not calcite deposits.",
   "ws": [
    [
     "deposited in characteristic forms",
     "a list of the deposit types follows"
    ]
   ],
   "others": {
    "0": "Stalactites \"hang from the ceiling\" are listed.",
    "2": "Stalagmites \"build upward from the floor\" are listed.",
    "3": "Columns form \"where the two eventually join\" are listed."
   },
   "rule": "For NOT/EXCEPT, find the place where the passage lists the items, cross off each option that appears there, and pick the one left over.",
   "trap": {
    "bad": "columns that join the ceiling and floor",
    "badNote": "Columns come last and are described only briefly, so readers may miss them.",
    "good": "bowl-shaped hollows in the floor",
    "goodNote": "These are the sinkholes of paragraph 1, holes in the land, not deposits."
   }
  },
  "passage": "R04-P4",
  "highlight": null
 },
 {
  "id": "R04-P4-06",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that in a cave with passages at several levels, the highest passages",
  "options": [
   "are still being filled with groundwater",
   "contain no stalactites or stalagmites",
   "generally formed earlier than the lower ones",
   "were carved mainly by the nearby river"
  ],
  "answer": 2,
  "explanation": "Passages form at the water table; when it falls, the old ones are left above and new ones form lower down, so upper passages are normally the older ones.",
  "ex": {
   "hint": "Water table falls → old passages drain, new ones form lower → upper = older",
   "evidence": "If a nearby river later cuts its valley deeper, the water table falls, and these passages drain, leaving air-filled galleries while new conduits begin to form at the lower level",
   "keys": [
    "the water table falls",
    "new conduits begin to form at the lower level"
   ],
   "check": "Follow the order of events: where do passages form first, and where do the new ones form after the water table drops?",
   "why": "Passages form at the water table; when it falls, the old ones are left above and new ones form lower down, so upper passages are normally the older ones.",
   "ws": [
    [
     "later",
     "marks the order of events"
    ],
    [
     "at the lower level",
     "newer passages are found lower down"
    ]
   ],
   "others": {
    "0": "Passages left above a falling water table drain and become air-filled; they are not filling with groundwater.",
    "1": "Decoration begins only after a passage drains, so the high, drained passages are the ones that can hold stalactites.",
    "3": "The river only deepens its valley and lowers the water table; groundwater dissolves the passages."
   },
   "rule": "An inference must follow from the passage's facts without adding new ones; trace cause and effect or time order step by step.",
   "trap": {
    "bad": "contain no stalactites or stalagmites",
    "badNote": "Readers remember that caves decorate only at a certain stage and mix up which stage.",
    "good": "formed earlier than the lower ones",
    "goodNote": "New conduits form below after the water table falls."
   }
  },
  "passage": "R04-P4",
  "highlight": null
 },
 {
  "id": "R04-P4-07",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, calcite is deposited in caves because",
  "options": [
   "dripping water gives off carbon dioxide to the cave air",
   "the water table rises and floods the passages",
   "river water carries fine sand into the cave",
   "soil above the cave adds carbon dioxide to the water"
  ],
  "answer": 0,
  "explanation": "The passage says dripping water releases carbon dioxide into the cave air, so it can no longer hold as much calcite, and the mineral is deposited.",
  "ex": {
   "hint": "Drip loses CO2 → water can hold less calcite → calcite is left behind",
   "evidence": "Water dripping from the ceiling releases carbon dioxide into the cave air; having lost the gas, it can hold less dissolved calcite, and the mineral is deposited",
   "keys": [
    "releases carbon dioxide into the cave air",
    "hold less dissolved calcite"
   ],
   "check": "Scan paragraph 3 for \"deposited\" and read the cause just before it.",
   "why": "The passage says dripping water releases carbon dioxide into the cave air, so it can no longer hold as much calcite, and the mineral is deposited.",
   "ws": [
    [
     "having lost the gas",
     "the cause that leads to deposition"
    ]
   ],
   "others": {
    "1": "Deposits form after passages drain, when the water table has fallen, not risen.",
    "2": "No sand from rivers is mentioned; the deposits are calcite.",
    "3": "Soil carbon dioxide makes water acidic and able to dissolve rock (paragraph 2), the opposite effect."
   },
   "rule": "For stated detail, find the key word of the question in the passage and read the sentence around it; the answer restates it.",
   "trap": {
    "bad": "soil adds carbon dioxide to the water",
    "badNote": "Carbon dioxide is mentioned in both paragraphs 2 and 3.",
    "good": "dripping water gives off carbon dioxide",
    "goodNote": "Gaining CO2 dissolves rock; losing it deposits calcite."
   }
  },
  "passage": "R04-P4",
  "highlight": null
 },
 {
  "id": "R04-P4-08",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Tone & attitude",
  "question": "The author's attitude toward karst aquifers as sources of drinking water can best be described as",
  "options": [
   "aware of their value but concerned about their vulnerability",
   "confident that they are naturally protected from pollution",
   "doubtful that they supply much water to anyone",
   "eager to see their use expanded without restriction"
  ],
  "answer": 0,
  "explanation": "The author stresses that karst aquifers serve many people and are productive, yet calls them unusually vulnerable and says they need protecting, which shows value plus concern.",
  "ex": {
   "hint": "\"so productive\" + \"unusually vulnerable\" → values them but worries",
   "evidence": "Its fractured rock forms aquifers that supply drinking water to a large share of the world's population, yet the same openings that make these aquifers so productive also make them unusually vulnerable",
   "keys": [
    "supply drinking water to a large share",
    "unusually vulnerable"
   ],
   "check": "Look for the author's evaluating words in paragraph 4, on both sides of \"yet\".",
   "why": "The author stresses that karst aquifers serve many people and are productive, yet calls them unusually vulnerable and says they need protecting, which shows value plus concern.",
   "ws": [
    [
     "yet",
     "turns from the benefit to the problem"
    ],
    [
     "Protecting such terrain",
     "the author thinks action is needed"
    ]
   ],
   "others": {
    "1": "The author says pollutants reach wells within hours almost unaltered, the opposite of being protected.",
    "2": "The author says they supply a large share of the world's population.",
    "3": "The author calls for protection, not unlimited use."
   },
   "rule": "For tone, collect the author's judging words (adjectives, adverbs, contrast words) and choose the option that matches all of them.",
   "trap": {
    "bad": "eager to see their use expanded",
    "badNote": "The author praises how productive they are.",
    "good": "valued but vulnerable",
    "goodNote": "The word \"yet\" adds the worry that follows the praise."
   }
  },
  "passage": "R04-P4",
  "highlight": null
 },
 {
  "id": "R04-P4-09",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Stated detail",
  "question": "According to paragraph 4, why are karst aquifers more easily polluted than sandy aquifers?",
  "options": [
   "Karst regions use more fertilizer than other regions.",
   "The water in karst is too acidic to remove contaminants.",
   "Cavities beneath roads and buildings may collapse.",
   "Water moves quickly through open channels with little filtering."
  ],
  "answer": 3,
  "explanation": "In sandy aquifers, slow movement through tiny pores filters out contaminants; in karst, water rushes through open conduits in hours, so pollutants arrive almost unchanged.",
  "ex": {
   "hint": "Sandy: slow, tiny pores, filtered → karst: open conduits, hours, almost unaltered",
   "evidence": "In karst, by contrast, runoff can pour down a sinkhole and travel through open conduits to a well or spring within hours, carrying fertilizer, sewage, or spilled chemicals almost unaltered",
   "keys": [
    "open conduits",
    "within hours",
    "almost unaltered"
   ],
   "check": "Compare the two sentences joined by \"by contrast\": how does water move in each kind of aquifer?",
   "why": "In sandy aquifers, slow movement through tiny pores filters out contaminants; in karst, water rushes through open conduits in hours, so pollutants arrive almost unchanged.",
   "ws": [
    [
     "by contrast",
     "the difference between the two aquifers follows"
    ],
    [
     "filtered out",
     "what sandy aquifers do and karst does not"
    ]
   ],
   "others": {
    "0": "Fertilizer is named as one pollutant carried, not as something karst regions use more of.",
    "1": "Acidity is discussed in paragraph 2 as the cause of dissolving rock, not as a reason for pollution.",
    "2": "Collapses are a separate \"further hazard,\" not the reason water is polluted."
   },
   "rule": "When a question asks for a reason, find the contrast or cause words; a true fact from the passage is wrong if it answers a different question.",
   "trap": {
    "bad": "Cavities beneath roads may collapse",
    "badNote": "It is true and in the same paragraph.",
    "good": "fast flow through open channels, little filtering",
    "goodNote": "Collapse is a \"further hazard,\" not the cause of pollution."
   }
  },
  "passage": "R04-P4",
  "highlight": null
 },
 {
  "id": "R04-P4-10",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "the chemical reaction between carbonic acid and calcite",
   "famous karst caves that are open to tourists",
   "how scientists measure the age of stalagmites",
   "techniques for tracing the underground paths of water"
  ],
  "answer": 3,
  "explanation": "The passage ends by announcing that hydrologists have methods for tracing where water goes underground without describing them, so the next paragraph most likely explains those methods.",
  "ex": {
   "hint": "Last sentence: \"several ingenious methods for tracing these hidden routes\" → next = those methods",
   "evidence": "hydrologists have devised several ingenious methods for tracing these hidden routes",
   "keys": [
    "several ingenious methods",
    "tracing these hidden routes"
   ],
   "check": "Read the final sentence of the passage and see what it introduces but does not yet explain.",
   "why": "The passage ends by announcing that hydrologists have methods for tracing where water goes underground without describing them, so the next paragraph most likely explains those methods.",
   "ws": [
    [
     "several ingenious methods",
     "a new topic is introduced to be explained next"
    ]
   ],
   "others": {
    "0": "The chemistry was already covered in paragraph 2; the passage has moved past it.",
    "1": "Tourism is never mentioned, and the final paragraph is about water protection.",
    "2": "Stalagmites were discussed in paragraph 3; dating them is not prepared by the last sentence."
   },
   "rule": "For the following topic, base your answer on the last sentence or two; the next paragraph continues what they introduce.",
   "trap": {
    "bad": "the reaction between carbonic acid and calcite",
    "badNote": "It is a major idea of the passage and feels important.",
    "good": "techniques for tracing underground water",
    "goodNote": "The last sentence mentions methods but does not describe them."
   }
  },
  "passage": "R04-P4",
  "highlight": null
 },
 {
  "id": "R04-P5-01",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The decline of the anchovy fishery along the coasts of Peru and Ecuador",
   "The role of the trade winds in creating productive fisheries",
   "The reasons a warming climate is making El Niño more frequent",
   "The mechanism, effects, and forecasting of a recurring Pacific climate pattern"
  ],
  "answer": 3,
  "explanation": "The passage introduces ENSO, explains how it works, describes its effects, and discusses how it is predicted, so only the broad option covers the whole passage.",
  "ex": {
   "hint": "Each paragraph covers one part: name → mechanism → effects → prediction → whole ENSO system",
   "evidence": "Because the two are coupled, scientists treat them as a single system, abbreviated ENSO.",
   "keys": [
    "a single system",
    "ENSO"
   ],
   "check": "Read the first sentence of each paragraph and find the idea that covers all four.",
   "why": "The passage introduces ENSO, explains how it works, describes its effects, and discusses how it is predicted, so only the broad option covers the whole passage.",
   "ws": [
    [
     "Under ordinary conditions",
     "paragraph 2 explains the mechanism"
    ],
    [
     "The consequences",
     "paragraph 3 turns to effects"
    ],
    [
     "frustrated forecasters",
     "paragraph 4 turns to prediction"
    ]
   ],
   "others": {
    "0": "The anchovy decline is only a detail in the first sentence.",
    "1": "The fisheries are mentioned only as part of the normal pattern in paragraph 2.",
    "2": "The passage says the effect of a warming climate is still debated; it does not claim El Niño is becoming more frequent."
   },
   "rule": "A main idea answer must cover every paragraph; options that match only one sentence are too narrow, and options that add claims are unsupported.",
   "trap": {
    "bad": "The decline of the anchovy fishery...",
    "badNote": "It comes from the very first sentence, so it feels like the topic.",
    "good": "Mechanism, effects, and forecasting of ENSO",
    "goodNote": "Check that the option fits paragraphs 2, 3 and 4 too."
   }
  },
  "passage": "R04-P5",
  "highlight": null
 },
 {
  "id": "R04-P5-02",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, why did fishermen call the warm current El Niño?",
  "options": [
   "Because it brought an unusually large anchovy catch",
   "Because it first appeared off the coast of Spain",
   "Because it tended to arrive around Christmas",
   "Because it was a small and local current"
  ],
  "answer": 2,
  "explanation": "The current appeared around Christmas, and El Niño means \"the Christ child,\" so the name came from the season.",
  "ex": {
   "hint": "around the Christmas season + \"the Christ child\" → named for the time it came",
   "evidence": "fishermen noticed that in certain years a current of unusually warm water appeared around the Christmas season",
   "keys": [
    "around the Christmas season"
   ],
   "check": "Find the sentence about the fishermen and the sentence that translates the name.",
   "why": "The current appeared around Christmas, and El Niño means \"the Christ child,\" so the name came from the season.",
   "ws": [
    [
     "Christmas season",
     "time of year the current came"
    ],
    [
     "the Christ child",
     "meaning of the name"
    ]
   ],
   "others": {
    "0": "The passage says the catch declined sharply, not that it was large.",
    "1": "Spanish is the language of the name; the current appeared off Peru and Ecuador, not Spain.",
    "3": "The word local is used for the old meaning of the name, not as the reason for it."
   },
   "rule": "For a stated detail, find the sentence with the key words of the question and choose the option that restates it.",
   "trap": {
    "bad": "Because it first appeared off the coast of Spain",
    "badNote": "\"Spanish\" makes test-takers think of Spain.",
    "good": "It came around Christmas",
    "goodNote": "The name means \"the Christ child,\" linked to the Christmas season."
   }
  },
  "passage": "R04-P5",
  "highlight": null
 },
 {
  "id": "R04-P5-03",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"inseparable\" in paragraph 1 is closest in meaning to",
  "options": [
   "impossible to detect",
   "closely connected",
   "easily confused",
   "entirely distinct"
  ],
  "answer": 1,
  "explanation": "The warming and the pressure seesaw cannot be separated; the next sentence says they are coupled, so closely connected fits.",
  "ex": {
   "hint": "inseparable = cannot be separated → closely connected; next sentence: \"the two are coupled\"",
   "evidence": "Meteorologists now recognize that this oceanic warming is inseparable from an atmospheric counterpart",
   "keys": [
    "inseparable from"
   ],
   "check": "Read the next sentence: it restates the idea with the word coupled.",
   "why": "The warming and the pressure seesaw cannot be separated; the next sentence says they are coupled, so closely connected fits.",
   "ws": [
    [
     "coupled",
     "joined together"
    ],
    [
     "a single system",
     "treated as one"
    ]
   ],
   "others": {
    "0": "Nothing says the warming cannot be detected.",
    "2": "Being confused with something is different from being linked to it.",
    "3": "Entirely distinct is the opposite of inseparable."
   },
   "rule": "Break the word into parts (in- + separ- + -able) and test your meaning in the sentence and the sentence after it.",
   "trap": {
    "bad": "easily confused",
    "badNote": "Things that cannot be separated may seem hard to tell apart.",
    "good": "closely connected",
    "goodNote": "\"coupled\" in the next sentence confirms a link, not confusion."
   }
  },
  "passage": "R04-P5",
  "highlight": "inseparable"
 },
 {
  "id": "R04-P5-04",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Reference",
  "question": "The word \"it\" in the phrase \"maintain it\" in paragraph 2 refers to",
  "options": [
   "the El Niño episode",
   "the temperature gradient",
   "the warm pool",
   "the western Pacific"
  ],
  "answer": 1,
  "explanation": "The winds are what keep the temperature difference in place, and a weaker difference weakens those same winds; so it is the temperature gradient.",
  "ex": {
   "hint": "the winds that maintain it → the winds keep up the gradient (weaker gradient weakens winds that maintain it)",
   "evidence": "Once set in motion, the process tends to amplify itself, for a weaker temperature gradient further weakens the winds that maintain it.",
   "keys": [
    "a weaker temperature gradient",
    "the winds that maintain it"
   ],
   "check": "Find the singular noun in the same clause that the winds keep in place.",
   "why": "The winds are what keep the temperature difference in place, and a weaker difference weakens those same winds; so it is the temperature gradient.",
   "ws": [
    [
     "reinforces the winds themselves",
     "gradient and winds support each other"
    ],
    [
     "weaker temperature gradient",
     "the noun it points back to"
    ]
   ],
   "others": {
    "0": "The winds do not maintain the El Niño episode; weaker winds allow it.",
    "2": "The warm pool drifts eastward when winds slacken; the sentence is about the gradient.",
    "3": "The western Pacific is a place, not something the winds maintain in this sentence."
   },
   "rule": "A pronoun usually refers to the nearest noun that agrees in number and makes sense; test each option in place of the pronoun.",
   "trap": {
    "bad": "the El Niño episode",
    "badNote": "The sentence is inside the description of an El Niño episode.",
    "good": "the temperature gradient",
    "goodNote": "Say \"the winds that maintain the gradient\": it makes sense."
   }
  },
  "passage": "R04-P5",
  "highlight": "maintain it"
 },
 {
  "id": "R04-P5-05",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"falters\" in paragraph 2 is closest in meaning to",
  "options": [
   "weakens",
   "reverses",
   "repeats",
   "intensifies"
  ],
  "answer": 0,
  "explanation": "After the colon, the winds slacken and upwelling is suppressed, so the normal arrangement weakens.",
  "ex": {
   "hint": "falters: + winds slacken, upwelling is suppressed → the pattern loses strength",
   "evidence": "During an El Niño episode, this arrangement falters: the trade winds slacken, the warm pool drifts eastward, and the upwelling of cold water is suppressed.",
   "keys": [
    "falters",
    "slacken",
    "suppressed"
   ],
   "check": "Read what comes after the colon: it gives examples of what falters means.",
   "why": "After the colon, the winds slacken and upwelling is suppressed, so the normal arrangement weakens.",
   "ws": [
    [
     "slacken",
     "become weaker"
    ],
    [
     "suppressed",
     "held down"
    ]
   ],
   "others": {
    "1": "The pattern weakens; the passage does not say it turns completely backward.",
    "2": "Nothing is repeated here; the arrangement loses strength.",
    "3": "Intensifies is the opposite; the passage uses intensification for La Niña."
   },
   "rule": "A colon often introduces details that explain the word before it; use them as a definition clue.",
   "trap": {
    "bad": "reverses",
    "badNote": "The warm pool moving east sounds like a reversal.",
    "good": "weakens",
    "goodNote": "slacken and suppressed both mean losing strength."
   }
  },
  "passage": "R04-P5",
  "highlight": "falters"
 },
 {
  "id": "R04-P5-06",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Organization & location",
  "question": "Where in the passage does the author explain why the trade winds normally stay strong?",
  "options": [
   "\"Meteorologists now recognize that this oceanic warming . . .\" (paragraph 1)",
   "\"Through shifts in the jet streams . . .\" (paragraph 3)",
   "\"The resulting contrast in temperature reinforces the winds themselves . . .\" (paragraph 2)",
   "\"This irregularity long frustrated forecasters . . .\" (paragraph 4)"
  ],
  "answer": 2,
  "explanation": "Paragraph 2 says the temperature contrast reinforces the winds because air rises in the west and sinks in the east.",
  "ex": {
   "hint": "reinforces the winds themselves → paragraph 2, normal conditions",
   "evidence": "The resulting contrast in temperature reinforces the winds themselves, since air rises over the warm west and sinks over the cool east.",
   "keys": [
    "reinforces the winds themselves",
    "since"
   ],
   "check": "Scan for the trade winds and a word of cause such as since.",
   "why": "Paragraph 2 says the temperature contrast reinforces the winds because air rises in the west and sinks in the east.",
   "ws": [
    [
     "Under ordinary conditions",
     "normal pattern"
    ],
    [
     "since",
     "gives a reason"
    ]
   ],
   "others": {
    "0": "This sentence links the ocean warming to the Southern Oscillation; it says nothing about the trade winds.",
    "1": "This sentence describes how El Niño changes weather at higher latitudes, not why the trade winds stay strong.",
    "3": "This sentence is about how hard ENSO was to forecast, not about the winds."
   },
   "rule": "For location questions, scan for the key words of the question and a signal of the needed function (reason, example, contrast).",
   "trap": {
    "bad": "\"Meteorologists now recognize that this oceanic warming . . .\" (paragraph 1)",
    "badNote": "This sentence mentions air pressure, which sounds like wind.",
    "good": "\"The resulting contrast in temperature reinforces the winds themselves . . .\" (paragraph 2)",
    "goodNote": "Only this sentence names a force that keeps the winds strong and gives a reason with \"since.\""
   }
  },
  "passage": "R04-P5",
  "highlight": null
 },
 {
  "id": "R04-P5-07",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as a possible effect of El Niño?",
  "options": [
   "Heavy rain and flooding in coastal Peru",
   "Drought and wildfires in Indonesia",
   "Milder winters in parts of Canada",
   "Drier conditions in the southern United States"
  ],
  "answer": 3,
  "explanation": "The passage says El Niño brings wetter conditions to the southern United States, the opposite of drier.",
  "ex": {
   "hint": "southern United States → wetter, not drier",
   "evidence": "regions that are normally arid, such as coastal Peru, may experience torrential downpours and flooding, whereas Indonesia and northern Australia become prone to drought and wildfires. Through shifts in the jet streams, El Niño also alters weather patterns at higher latitudes; it tends, for instance, to bring milder winters to parts of Canada and wetter conditions to the southern United States.",
   "keys": [
    "torrential downpours and flooding",
    "drought and wildfires",
    "milder winters to parts of Canada",
    "wetter conditions to the southern United States"
   ],
   "check": "Check each option against paragraph 3 and cross out the ones you find.",
   "why": "The passage says El Niño brings wetter conditions to the southern United States, the opposite of drier.",
   "ws": [
    [
     "whereas",
     "contrasts the two regions"
    ],
    [
     "for instance",
     "introduces examples of effects"
    ]
   ],
   "others": {
    "0": "Stated: coastal Peru may get torrential downpours and flooding.",
    "1": "Stated: Indonesia becomes prone to drought and wildfires.",
    "2": "Stated: El Niño tends to bring milder winters to parts of Canada."
   },
   "rule": "In NOT/EXCEPT questions, find three options in the passage; the answer is the one missing or changed.",
   "trap": {
    "bad": "Milder winters in parts of Canada",
    "badNote": "Canada and the southern United States appear in the same sentence, so people mix up which region gets which effect.",
    "good": "Drier conditions in the southern United States",
    "goodNote": "The south gets wetter conditions, not drier ones."
   }
  },
  "passage": "R04-P5",
  "highlight": null
 },
 {
  "id": "R04-P5-08",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Stated detail",
  "question": "According to paragraph 3, how does El Niño affect weather at higher latitudes?",
  "options": [
   "By shifting the paths of the jet streams",
   "By carrying cold water toward the poles",
   "By strengthening the trade winds",
   "By spreading smoke from wildfires"
  ],
  "answer": 0,
  "explanation": "The passage says El Niño alters weather at higher latitudes through shifts in the jet streams.",
  "ex": {
   "hint": "Through shifts in the jet streams → way El Niño reaches higher latitudes",
   "evidence": "Through shifts in the jet streams, El Niño also alters weather patterns at higher latitudes",
   "keys": [
    "Through shifts in the jet streams",
    "higher latitudes"
   ],
   "check": "Find higher latitudes and look for the word through, which shows the means.",
   "why": "The passage says El Niño alters weather at higher latitudes through shifts in the jet streams.",
   "ws": [
    [
     "Through",
     "shows the means or way"
    ]
   ],
   "others": {
    "1": "Cold water is mentioned for upwelling off South America, not movement toward the poles.",
    "2": "El Niño weakens the trade winds; it does not strengthen them.",
    "3": "Wildfires are an effect in Indonesia and Australia, not the way weather changes at higher latitudes."
   },
   "rule": "For a how question, look for words that show means, such as through, by or by means of.",
   "trap": {
    "bad": "By spreading smoke from wildfires",
    "badNote": "Wildfires are in the same paragraph, just before.",
    "good": "Shifts in the jet streams",
    "goodNote": "Through names the means directly."
   }
  },
  "passage": "R04-P5",
  "highlight": null
 },
 {
  "id": "R04-P5-09",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that during a La Niña event",
  "options": [
   "coastal Peru is likely to stay dry or become even drier",
   "Indonesia is likely to suffer severe drought",
   "the trade winds are likely to become much weaker",
   "the eastern Pacific is likely to be warmer than usual"
  ],
  "answer": 0,
  "explanation": "Coastal Peru is normally arid and gets floods in El Niño; La Niña strengthens the normal pattern and has opposite effects, so Peru should stay dry or become drier.",
  "ex": {
   "hint": "La Niña = intensification of the normal pattern + opposite effects → arid Peru stays dry",
   "evidence": "Its counterpart, La Niña, involves an intensification of the normal pattern, with unusually cool waters in the eastern Pacific and roughly opposite effects.",
   "keys": [
    "intensification of the normal pattern",
    "roughly opposite effects"
   ],
   "check": "Combine the La Niña sentence with the El Niño effects and the normal state of coastal Peru.",
   "why": "Coastal Peru is normally arid and gets floods in El Niño; La Niña strengthens the normal pattern and has opposite effects, so Peru should stay dry or become drier.",
   "ws": [
    [
     "intensification",
     "the normal pattern becomes stronger"
    ],
    [
     "roughly opposite effects",
     "reverse the El Niño results"
    ],
    [
     "normally arid",
     "Peru's usual state is dry"
    ]
   ],
   "others": {
    "1": "Drought in Indonesia is an El Niño effect; opposite effects would bring more rain there.",
    "2": "Strengthening the normal pattern means stronger trade winds, not weaker ones.",
    "3": "The passage says La Niña brings unusually cool waters in the eastern Pacific."
   },
   "rule": "An inference joins two stated facts; an option that repeats an El Niño effect for La Niña ignores the word opposite.",
   "trap": {
    "bad": "Indonesia is likely to suffer severe drought",
    "badNote": "It is stated in the same paragraph, but for El Niño.",
    "good": "Coastal Peru stays dry",
    "goodNote": "Opposite of El Niño floods plus a normally arid coast."
   }
  },
  "passage": "R04-P5",
  "highlight": null
 },
 {
  "id": "R04-P5-10",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Organization & location",
  "question": "Where in the passage does the author point out a question about ENSO that scientists have not yet settled?",
  "options": [
   "\"Meteorologists now recognize that this oceanic warming...\" (paragraph 1)",
   "\"Nevertheless, how a warming climate will modify...\" (paragraph 4)",
   "\"Once set in motion, the process tends to amplify...\" (paragraph 2)",
   "\"This irregularity long frustrated forecasters...\" (paragraph 4)"
  ],
  "answer": 1,
  "explanation": "Only this sentence says that something about ENSO is still being debated now.",
  "ex": {
   "hint": "remains a matter of active debate → still unsettled",
   "evidence": "Nevertheless, how a warming climate will modify the frequency and intensity of ENSO remains a matter of active debate.",
   "keys": [
    "remains a matter of active debate"
   ],
   "check": "Look for words of present uncertainty, such as remains or debate.",
   "why": "Only this sentence says that something about ENSO is still being debated now.",
   "ws": [
    [
     "Nevertheless",
     "contrast with the progress just described"
    ],
    [
     "remains",
     "still true now"
    ]
   ],
   "others": {
    "0": "This sentence states something meteorologists now recognize, which is settled.",
    "2": "This sentence explains how El Niño strengthens itself; it raises no open question.",
    "3": "Forecasters were frustrated in the past, but the next words say buoys and models now allow forecasts."
   },
   "rule": "For location questions, test each quoted sentence against the exact function asked for; past problems that were solved do not count as open questions.",
   "trap": {
    "bad": "\"This irregularity long frustrated forecasters...\"",
    "badNote": "Frustrated sounds like an unsolved problem.",
    "good": "\"Nevertheless, how a warming climate...\"",
    "goodNote": "Long frustrated is past; remains a matter of debate is present."
   }
  },
  "passage": "R04-P5",
  "highlight": null
 },
 {
  "id": "R05-P1-01",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The role of the banjo in jazz and bluegrass bands",
   "The way gourds were dried to make instruments",
   "The reasons minstrel shows became popular in America",
   "How an instrument with African roots became the modern banjo"
  ],
  "answer": 3,
  "explanation": "Every paragraph follows one stage in the banjo's history, from its West African ancestors to the factory-made American instrument and its later uses.",
  "ex": {
   "hint": "Main idea → the passage moves from West Africa to factories to today",
   "evidence": "The banjo is often thought of as a symbol of rural American music, but its roots lie in West Africa.",
   "keys": [
    "its roots lie in West Africa"
   ],
   "check": "Read the first sentence of each paragraph and see what they have in common.",
   "why": "Every paragraph follows one stage in the banjo's history, from its West African ancestors to the factory-made American instrument and its later uses.",
   "ws": [
    [
     "but its roots lie in West Africa",
     "sets up the topic: where the banjo came from and how it changed"
    ],
    [
     "In the nineteenth century",
     "marks the next stage of the history"
    ]
   ],
   "others": {
    "0": "Jazz and bluegrass are mentioned only briefly in paragraph 4; too narrow.",
    "1": "Gourds are described only in paragraph 1 as one part of the story; too narrow.",
    "2": "Minstrel shows are mentioned in one sentence, and the passage does not explain why they were popular."
   },
   "rule": "The main idea covers the whole passage, not one paragraph. Check that your choice fits every paragraph.",
   "trap": {
    "bad": "The banjo in jazz and bluegrass",
    "badNote": "These familiar styles stand out near the end of the passage.",
    "good": "How the banjo developed from African roots",
    "goodNote": "All four paragraphs describe stages of that development."
   }
  },
  "passage": "R05-P1",
  "highlight": null
 },
 {
  "id": "R05-P1-02",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Vocabulary in context",
  "question": "The phrase \"served as\" in paragraph 1 is closest in meaning to",
  "options": [
   "was offered as",
   "functioned as",
   "was shaped like",
   "was measured as"
  ],
  "answer": 1,
  "explanation": "The stick worked as the neck of the instrument, so \"functioned as\" is the meaning.",
  "ex": {
   "hint": "\"a wooden stick served as the neck\" → the stick did the job of a neck",
   "evidence": "A piece of animal skin was stretched tightly over the open side of the gourd, and a wooden stick served as the neck.",
   "keys": [
    "a wooden stick served as the neck"
   ],
   "check": "Put each option in place of \"served as\" and see which keeps the meaning of the sentence.",
   "why": "The stick worked as the neck of the instrument, so \"functioned as\" is the meaning.",
   "ws": [
    [
     "a wooden stick",
     "the thing that does the job"
    ],
    [
     "the neck",
     "the job it does"
    ]
   ],
   "others": {
    "0": "\"Serve\" can mean to offer food, but nothing is being offered here.",
    "2": "The sentence tells what the stick was used for, not what it looked like.",
    "3": "Nothing is measured in the sentence."
   },
   "rule": "For vocabulary in context, choose the meaning that fits this sentence, not the most common meaning of the word.",
   "trap": {
    "bad": "was offered as",
    "badNote": "\"Serve\" often means to give food or drinks to someone.",
    "good": "functioned as",
    "goodNote": "Here \"serve as\" means to do the work of something."
   }
  },
  "passage": "R05-P1",
  "highlight": "served as"
 },
 {
  "id": "R05-P1-03",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as a part of the early West African instruments?",
  "options": [
   "Frets made of thin metal strips",
   "A body made from a dried gourd",
   "A covering of stretched animal skin",
   "A short string played with the thumb"
  ],
  "answer": 0,
  "explanation": "Paragraph 1 mentions the gourd body, the animal skin and the thumb string, but frets are never listed as part of the West African instruments; paragraph 2 even says early banjos had no frets.",
  "ex": {
   "hint": "NOT question → find three parts in paragraph 1; the one left over is the answer",
   "evidence": "A piece of animal skin was stretched tightly over the open side of the gourd, and a wooden stick served as the neck. Many of these instruments also had a short string that was played with the thumb and sounded a single repeated note.",
   "keys": [
    "animal skin",
    "the gourd",
    "a short string that was played with the thumb"
   ],
   "check": "Check each option against paragraph 1 and cross out the ones you find.",
   "why": "Paragraph 1 mentions the gourd body, the animal skin and the thumb string, but frets are never listed as part of the West African instruments; paragraph 2 even says early banjos had no frets.",
   "ws": [
    [
     "also had",
     "adds another part to the list"
    ],
    [
     "no frets",
     "frets were missing from the early instruments"
    ]
   ],
   "others": {
    "1": "Paragraph 1 says the instruments were made from a gourd that was dried and hollowed out.",
    "2": "Paragraph 1 says animal skin was stretched over the gourd.",
    "3": "Paragraph 1 mentions a short string played with the thumb."
   },
   "rule": "For NOT/EXCEPT questions, find the three options that the passage does state; the remaining one is the answer.",
   "trap": {
    "bad": "A short string played with the thumb",
    "badNote": "It sounds unusual, so it may seem invented.",
    "good": "Frets made of thin metal strips",
    "goodNote": "Frets appear only in paragraph 2, and there the passage says the early banjos had none."
   }
  },
  "passage": "R05-P1",
  "highlight": null
 },
 {
  "id": "R05-P1-04",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Reference",
  "question": "The word \"they\" in the phrase \"they carried\" in paragraph 2 refers to",
  "options": [
   "these instruments",
   "musicians in West Africa",
   "the Caribbean and North America",
   "enslaved Africans"
  ],
  "answer": 3,
  "explanation": "The people who were brought to the Americas are the ones who carried the memory of the instruments, so \"they\" means enslaved Africans.",
  "ex": {
   "hint": "\"they carried the memory\" → who was brought and carried the memory?",
   "evidence": "When enslaved Africans were brought to the Caribbean and North America, they carried the memory of these instruments with them.",
   "keys": [
    "enslaved Africans",
    "they carried the memory"
   ],
   "check": "Look back to the nearest plural noun that can carry a memory.",
   "why": "The people who were brought to the Americas are the ones who carried the memory of the instruments, so \"they\" means enslaved Africans.",
   "ws": [
    [
     "When enslaved Africans were brought",
     "introduces the subject that \"they\" repeats"
    ],
    [
     "the memory",
     "only people can carry a memory"
    ]
   ],
   "others": {
    "0": "The instruments are what was remembered; they did not carry the memory.",
    "1": "Musicians in West Africa are the subject of paragraph 1, not of this sentence; the people who were brought to the Americas are enslaved Africans.",
    "2": "These are places, and places cannot carry a memory."
   },
   "rule": "For reference questions, put each option in place of the pronoun and check that the sentence still makes sense.",
   "trap": {
    "bad": "musicians in West Africa",
    "badNote": "They are people, and they played the instruments in paragraph 1.",
    "good": "enslaved Africans",
    "goodNote": "They are the people who were brought to the Americas in the same sentence."
   }
  },
  "passage": "R05-P1",
  "highlight": "they carried"
 },
 {
  "id": "R05-P1-05",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"accounts\" in paragraph 2 is closest in meaning to",
  "options": [
   "descriptions",
   "bills",
   "savings",
   "agreements"
  ],
  "answer": 0,
  "explanation": "The accounts are written records that tell what people saw, so \"descriptions\" fits.",
  "ex": {
   "hint": "\"Written accounts ... describe\" → accounts are written descriptions",
   "evidence": "Written accounts from the 1700s describe such instruments being played at gatherings and celebrations",
   "keys": [
    "Written accounts",
    "describe"
   ],
   "check": "Notice what the accounts do in the sentence: they describe something.",
   "why": "The accounts are written records that tell what people saw, so \"descriptions\" fits.",
   "ws": [
    [
     "Written",
     "the accounts are texts"
    ],
    [
     "describe",
     "tells what the accounts do"
    ]
   ],
   "others": {
    "1": "Bills are money owed; the sentence is about reports of music.",
    "2": "Savings belong to a bank account, which is a different meaning.",
    "3": "Nothing in the sentence suggests any agreement."
   },
   "rule": "Many words have a money meaning and a general meaning; use the verbs around the word to pick the meaning used here.",
   "trap": {
    "bad": "savings",
    "badNote": "\"Account\" is often used for a bank account.",
    "good": "descriptions",
    "goodNote": "Accounts that \"describe\" something are written reports."
   }
  },
  "passage": "R05-P1",
  "highlight": "accounts"
 },
 {
  "id": "R05-P1-06",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention \"a guitar neck\" in paragraph 2?",
  "options": [
   "To show that the banjo developed from the guitar",
   "To compare the sounds of the two instruments",
   "To help explain what frets are",
   "To suggest that banjo players also played guitar"
  ],
  "answer": 2,
  "explanation": "The phrase set off by commas defines \"frets\" by pointing to a familiar instrument, the guitar.",
  "ex": {
   "hint": "\"frets, the thin metal strips that mark the notes on a guitar neck\" → a definition",
   "evidence": "These early banjos had no frets, the thin metal strips that mark the notes on a guitar neck, so players could slide smoothly from one pitch to another.",
   "keys": [
    "no frets, the thin metal strips",
    "on a guitar neck"
   ],
   "check": "Look at the phrase right after \"frets\" and the commas around it.",
   "why": "The phrase set off by commas defines \"frets\" by pointing to a familiar instrument, the guitar.",
   "ws": [
    [
     "no frets, the thin metal strips",
     "a phrase after a comma that defines the word before it"
    ]
   ],
   "others": {
    "0": "The passage says the banjo came from West African gourd instruments, not from the guitar.",
    "1": "No sounds of the guitar are compared.",
    "3": "The passage says nothing about what other instruments the players used."
   },
   "rule": "For author's purpose, ask what job the words do in the paragraph: define, give an example, contrast or support a point.",
   "trap": {
    "bad": "The banjo came from the guitar",
    "badNote": "Both instruments are named in the same sentence.",
    "good": "To explain what frets are",
    "goodNote": "The guitar is only a familiar example in a definition."
   }
  },
  "passage": "R05-P1",
  "highlight": "guitar neck"
 },
 {
  "id": "R05-P1-07",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Stated detail",
  "question": "According to paragraph 3, what did manufacturers use in place of the gourd?",
  "options": [
   "A square box made of thin metal",
   "A round wooden frame like a drum's",
   "A hollow piece of animal horn",
   "A larger gourd with a metal rim"
  ],
  "answer": 1,
  "explanation": "The passage says the gourd was replaced with a round wooden frame similar to a drum body.",
  "ex": {
   "hint": "Detail → scan paragraph 3 for \"replaced the gourd\"",
   "evidence": "Manufacturers replaced the gourd with a round wooden frame, similar to the body of a drum",
   "keys": [
    "replaced the gourd with a round wooden frame",
    "similar to the body of a drum"
   ],
   "check": "Find the verb \"replaced\" and read what comes after \"with\".",
   "why": "The passage says the gourd was replaced with a round wooden frame similar to a drum body.",
   "ws": [
    [
     "replaced the gourd with",
     "what follows \"with\" is the new part"
    ]
   ],
   "others": {
    "0": "The frame was round and wooden; metal was used only for the hooks.",
    "2": "Animal horn is never mentioned.",
    "3": "The gourd was removed, not replaced by a larger gourd."
   },
   "rule": "For stated detail, find the question's key words in the passage and choose the option that restates that sentence.",
   "trap": {
    "bad": "A larger gourd with a metal rim",
    "badNote": "It combines words from the paragraph: gourd and metal.",
    "good": "A round wooden frame",
    "goodNote": "The gourd itself was replaced."
   }
  },
  "passage": "R05-P1",
  "highlight": null
 },
 {
  "id": "R05-P1-08",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Inference",
  "question": "It can be inferred from the passage that the banjos made in factories in the nineteenth century",
  "options": [
   "were still built with gourd bodies",
   "were played mainly in West Africa",
   "could not be adjusted in damp weather",
   "were quite different from the first banjos in the Americas"
  ],
  "answer": 3,
  "explanation": "Factory banjos had a wooden frame, metal hooks and frets, while the first banjos in the Americas had gourd bodies and no frets, so they must have been very different.",
  "ex": {
   "hint": "Compare paragraph 2 (gourd, no frets) with paragraph 3 (wooden frame, hooks, frets)",
   "evidence": "Manufacturers replaced the gourd with a round wooden frame, similar to the body of a drum, and added metal hooks that allowed the skin to be adjusted. Frets were gradually added as well",
   "keys": [
    "replaced the gourd",
    "added metal hooks",
    "Frets were gradually added"
   ],
   "check": "List what changed in paragraph 3 and compare it with the early banjos in paragraph 2.",
   "why": "Factory banjos had a wooden frame, metal hooks and frets, while the first banjos in the Americas had gourd bodies and no frets, so they must have been very different.",
   "ws": [
    [
     "replaced",
     "something old was taken away"
    ],
    [
     "added",
     "something new was put in"
    ]
   ],
   "others": {
    "0": "Paragraph 3 says the gourd was replaced.",
    "1": "The factories and audiences described are in America, not West Africa.",
    "2": "The metal hooks let the skin be adjusted, and paragraph 4 says a loose skin could now be tightened."
   },
   "rule": "An inference is not stated directly but must follow from facts in the passage; reject options that the passage contradicts.",
   "trap": {
    "bad": "They could not be adjusted in damp weather",
    "badNote": "Damp weather is mentioned, so the option sounds familiar.",
    "good": "They differed from the first banjos",
    "goodNote": "The hooks solved the problem of damp weather."
   }
  },
  "passage": "R05-P1",
  "highlight": null
 },
 {
  "id": "R05-P1-09",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, in the early twentieth century banjos were heard in",
  "options": [
   "dance orchestras and early jazz bands",
   "minstrel shows and traveling circuses",
   "country and bluegrass groups",
   "celebrations in West African villages"
  ],
  "answer": 0,
  "explanation": "The sentence that begins with \"In the early twentieth century\" names dance orchestras and early jazz bands.",
  "ex": {
   "hint": "Detail with a time → scan for \"early twentieth century\"",
   "evidence": "In the early twentieth century, banjos were heard in dance orchestras and early jazz bands, and later the instrument became essential to country and bluegrass music.",
   "keys": [
    "In the early twentieth century",
    "dance orchestras and early jazz bands"
   ],
   "check": "Find the exact time phrase from the question and read the words right after it.",
   "why": "The sentence that begins with \"In the early twentieth century\" names dance orchestras and early jazz bands.",
   "ws": [
    [
     "In the early twentieth century",
     "the time asked about"
    ],
    [
     "and later",
     "what follows is a different, later time"
    ]
   ],
   "others": {
    "1": "Minstrel shows belong to the nineteenth century, and circuses are not mentioned.",
    "2": "Country and bluegrass came \"later\", after the early twentieth century.",
    "3": "West African gatherings are about the instrument's roots, not the twentieth century."
   },
   "rule": "When a detail question gives a time, match the time exactly; words like \"later\" move to a different period.",
   "trap": {
    "bad": "country and bluegrass groups",
    "badNote": "They appear in the same sentence.",
    "good": "dance orchestras and early jazz bands",
    "goodNote": "\"Later\" separates country and bluegrass from the early twentieth century."
   }
  },
  "passage": "R05-P1",
  "highlight": null
 },
 {
  "id": "R05-P1-10",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention musicians and historians who build gourd banjos?",
  "options": [
   "To argue that modern banjos should be made from gourds",
   "To describe how bluegrass musicians learn to play",
   "To show that interest in the banjo's African origins continues today",
   "To explain why factories stopped making banjos"
  ],
  "answer": 2,
  "explanation": "The example shows that people today are still interested in where the banjo came from, which supports the final point about continuity and change.",
  "ex": {
   "hint": "\"Today ... returning to the instrument's African beginnings\" → the African past still matters now",
   "evidence": "Today, some musicians and historians are returning to the instrument's African beginnings, building gourd banjos and studying older playing styles.",
   "keys": [
    "Today",
    "returning to the instrument's African beginnings"
   ],
   "check": "Read the sentence about these people and the sentence after it, which gives their meaning.",
   "why": "The example shows that people today are still interested in where the banjo came from, which supports the final point about continuity and change.",
   "ws": [
    [
     "Today",
     "moves the history to the present"
    ],
    [
     "a reminder",
     "the author states the point of the example"
    ]
   ],
   "others": {
    "0": "The author reports what some people do but does not say all banjos should be made this way.",
    "1": "Bluegrass is mentioned in the previous sentence, not in connection with these builders.",
    "3": "The passage never says factories stopped making banjos."
   },
   "rule": "For author's purpose, look at the sentence after an example; it often states why the example was given.",
   "trap": {
    "bad": "To argue that banjos should be made from gourds",
    "badNote": "The builders do make gourd banjos.",
    "good": "To show continuing interest in African origins",
    "goodNote": "The author describes, but does not recommend."
   }
  },
  "passage": "R05-P1",
  "highlight": null
 },
 {
  "id": "R05-P2-01",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The steps required to sew a quilt by hand",
   "The history and importance of quilt making as an American folk art",
   "Daily life on farms and the frontier in the nineteenth century",
   "A museum exhibition that changed how people viewed quilts"
  ],
  "answer": 1,
  "explanation": "The passage defines a quilt, explains why and how early Americans made quilts, describes the social customs around them, and shows how quilts came to be seen as art, so the whole passage is about quilt making as American folk art.",
  "ex": {
   "hint": "Each paragraph covers a stage of quilting's story in America → history and importance of the folk art",
   "evidence": "in the United States quilt making grew into one of the nation's most widely practiced forms of folk art",
   "keys": [
    "quilt making",
    "widely practiced forms of folk art"
   ],
   "check": "Read the first sentence of each paragraph and find the idea that ties all four together.",
   "why": "The passage defines a quilt, explains why and how early Americans made quilts, describes the social customs around them, and shows how quilts came to be seen as art, so the whole passage is about quilt making as American folk art.",
   "ws": [
    [
     "folk art",
     "the passage's overall subject"
    ],
    [
     "Quilting was also a social activity",
     "adds another side of the same topic"
    ]
   ],
   "others": {
    "0": "Only paragraph 1 briefly describes a quilt's layers and stitching; the passage does not give sewing steps.",
    "2": "Farms and the frontier are mentioned only as background in paragraphs 2 and 3; daily life is not the topic.",
    "3": "The 1971 exhibition appears only in paragraph 4, so this answer is too narrow."
   },
   "rule": "A main idea answer must cover every paragraph; options that match only one paragraph are too narrow, and options about background details are off-topic.",
   "trap": {
    "bad": "A museum exhibition that changed how people viewed quilts",
    "badNote": "It is a vivid detail near the end, so it stays in memory.",
    "good": "The history and importance of quilt making",
    "goodNote": "Only this covers the definition, the customs and the later recognition."
   }
  },
  "passage": "R05-P2",
  "highlight": null
 },
 {
  "id": "R05-P2-02",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"costly\" in paragraph 2 is closest in meaning to",
  "options": [
   "rare",
   "heavy",
   "expensive",
   "fragile"
  ],
  "answer": 2,
  "explanation": "\"Costly\" means that something costs a lot of money; families reused scraps because new fabric was expensive.",
  "ex": {
   "hint": "Fabric was \"costly\", so women saved scraps → expensive",
   "evidence": "fabric was costly for many American families, especially those living on farms or along the frontier. Thrifty women therefore saved scraps from worn-out clothing",
   "keys": [
    "fabric was costly",
    "therefore saved scraps"
   ],
   "check": "Look at what the women did as a result: they saved and reused old cloth.",
   "why": "\"Costly\" means that something costs a lot of money; families reused scraps because new fabric was expensive.",
   "ws": [
    [
     "therefore",
     "the saving of scraps is a result of the cost"
    ],
    [
     "saved scraps",
     "the result of the high cost"
    ]
   ],
   "others": {
    "0": "Rare means hard to find; the passage speaks about the price of fabric, not whether it could be found.",
    "1": "Weight has nothing to do with why families saved scraps.",
    "3": "Fragile means easily broken; the clothing was worn out, but \"costly\" describes the fabric's price."
   },
   "rule": "Use the cause-and-effect link around the word: what people did because of it shows what it means.",
   "trap": {
    "bad": "rare",
    "badNote": "Things that are hard to get are often also expensive, so the ideas feel close.",
    "good": "expensive",
    "goodNote": "\"Costly\" contains \"cost\": it is about price."
   }
  },
  "passage": "R05-P2",
  "highlight": "costly"
 },
 {
  "id": "R05-P2-03",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"Thrifty\" in paragraph 2 is closest in meaning to",
  "options": [
   "careful with money",
   "highly skilled",
   "hardworking",
   "fashionable"
  ],
  "answer": 0,
  "explanation": "A thrifty person avoids waste and spends money carefully, which is exactly what saving old cloth shows.",
  "ex": {
   "hint": "\"Thrifty\" women saved scraps instead of buying cloth → careful with money",
   "evidence": "Thrifty women therefore saved scraps from worn-out clothing and leftover pieces from sewing projects",
   "keys": [
    "Thrifty women",
    "saved scraps",
    "leftover pieces"
   ],
   "check": "Ask what kind of person saves scraps and leftover pieces instead of throwing them away.",
   "why": "A thrifty person avoids waste and spends money carefully, which is exactly what saving old cloth shows.",
   "ws": [
    [
     "saved scraps",
     "avoiding waste"
    ],
    [
     "costly",
     "the reason for saving money"
    ]
   ],
   "others": {
    "1": "Skill is needed to make a quilt, but the sentence is about saving cloth, not about ability.",
    "2": "Hard work is not what saving scraps shows; the idea is avoiding waste.",
    "3": "Worn-out clothing and leftover pieces are the opposite of fashionable."
   },
   "rule": "Replace the word with each option and keep the one that explains the action described right after it.",
   "trap": {
    "bad": "hardworking",
    "badNote": "Pioneer women are often described as hardworking, so it sounds natural.",
    "good": "careful with money",
    "goodNote": "The action is saving, which points to money, not effort."
   }
  },
  "passage": "R05-P2",
  "highlight": "Thrifty"
 },
 {
  "id": "R05-P2-04",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Reference",
  "question": "The word \"it\" in the phrase \"set it aside\" in paragraph 2 refers to",
  "options": [
   "a spare moment",
   "the fire",
   "a full top",
   "a single block"
  ],
  "answer": 3,
  "explanation": "The woman finishes a block and then puts that block away until she has enough blocks, so \"it\" means a single block.",
  "ex": {
   "hint": "finish a single block ... set it aside → it = a single block",
   "evidence": "a woman could finish a single block in a spare moment by the fire and set it aside until enough blocks had accumulated to join into a full top",
   "keys": [
    "finish a single block",
    "set it aside"
   ],
   "check": "Find the singular noun before \"it\" that a woman could finish and then put away.",
   "why": "The woman finishes a block and then puts that block away until she has enough blocks, so \"it\" means a single block.",
   "ws": [
    [
     "until enough blocks had accumulated",
     "the thing set aside is one of many blocks"
    ]
   ],
   "others": {
    "0": "A moment is a period of time; it cannot be put aside to be joined later.",
    "1": "The fire is only where she sat; it is not stored until later.",
    "2": "The full top is made only after the blocks are joined, so it does not exist yet."
   },
   "rule": "Put each option in place of the pronoun; the right one makes sense with the verb (set aside) and the rest of the sentence.",
   "trap": {
    "bad": "a full top",
    "badNote": "It is the last noun in the sentence and a quilt word.",
    "good": "a single block",
    "goodNote": "Only a finished block can be saved until enough blocks are ready."
   }
  },
  "passage": "R05-P2",
  "highlight": "set it aside"
 },
 {
  "id": "R05-P2-05",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: NOT / EXCEPT",
  "question": "According to paragraph 3, the women at a quilting bee did all of the following EXCEPT",
  "options": [
   "stitch the layers of a quilt together",
   "talk about local news",
   "share a meal",
   "choose a design for a new top"
  ],
  "answer": 3,
  "explanation": "The passage says the women stitched the layers, exchanged news and shared a meal, but the bee took place after the top was finished, so choosing its design is never mentioned.",
  "ex": {
   "hint": "frame, stitching, news, meal are all stated; the top was already finished → choosing a design is not mentioned",
   "evidence": "When a top was finished, neighbors often gathered for a quilting bee, at which several women sat around a large wooden frame, stitched the three layers together, and exchanged news while they worked. A meal was usually shared at the end of the day.",
   "keys": [
    "stitched the three layers together",
    "exchanged news",
    "A meal was usually shared"
   ],
   "check": "Tick off each option in the two sentences about the quilting bee.",
   "why": "The passage says the women stitched the layers, exchanged news and shared a meal, but the bee took place after the top was finished, so choosing its design is never mentioned.",
   "ws": [
    [
     "When a top was finished",
     "the design was already done before the bee"
    ]
   ],
   "others": {
    "0": "Stated: the women \"stitched the three layers together.\"",
    "1": "Stated: they \"exchanged news while they worked.\"",
    "2": "Stated: \"A meal was usually shared at the end of the day.\""
   },
   "rule": "In NOT/EXCEPT questions, find three options in the passage; the one left over is the answer.",
   "trap": {
    "bad": "share a meal",
    "badNote": "The meal is in a separate sentence, so a quick reader may miss it.",
    "good": "choose a design for a new top",
    "goodNote": "The top was already finished when the bee began."
   }
  },
  "passage": "R05-P2",
  "highlight": null
 },
 {
  "id": "R05-P2-06",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that a family who received a friendship quilt probably valued it because it",
  "options": [
   "helped them remember the people they had left behind",
   "was warmer than quilts sold in stores",
   "could be sold for a high price in the West",
   "was made from the finest new fabrics"
  ],
  "answer": 0,
  "explanation": "The quilt carried the names of friends and relatives the family might never see again, so it would remind them of the community they had left.",
  "ex": {
   "hint": "signed by friends + family moving west, might never see them again → a keepsake of loved ones",
   "evidence": "each block was made and signed by a different friend or relative. Such quilts were often presented to a family preparing to move west, who might never see those friends again",
   "keys": [
    "signed by a different friend or relative",
    "might never see those friends again"
   ],
   "check": "Connect the signatures on the blocks with the fact that the family was leaving for good.",
   "why": "The quilt carried the names of friends and relatives the family might never see again, so it would remind them of the community they had left.",
   "ws": [
    [
     "signed",
     "each block shows who made it"
    ],
    [
     "might never see those friends again",
     "a reason for the quilt's personal value"
    ]
   ],
   "others": {
    "1": "Nothing compares friendship quilts with store-bought quilts for warmth.",
    "2": "The passage never suggests the quilts were sold; they were gifts.",
    "3": "The passage says nothing about fine new fabrics; paragraph 2 describes tops pieced from saved scraps."
   },
   "rule": "An inference must follow from stated facts; reject options that add ideas (price, warmth) the passage never gives.",
   "trap": {
    "bad": "was made from the finest new fabrics",
    "badNote": "A special gift sounds as if it should use special cloth.",
    "good": "helped them remember the people they had left behind",
    "goodNote": "The signatures and the farewell point to memory, not material."
   }
  },
  "passage": "R05-P2",
  "highlight": null
 },
 {
  "id": "R05-P2-07",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, what was notable about the 1971 exhibition at the Whitney Museum of American Art?",
  "options": [
   "It was the first show of folk art ever held in New York.",
   "It included only quilts made in Alabama.",
   "It displayed quilts on walls in the way paintings are shown.",
   "It taught visitors how to make their own quilts."
  ],
  "answer": 2,
  "explanation": "The passage states that the exhibition hung quilts on the walls like abstract paintings, treating them as art rather than household goods.",
  "ex": {
   "hint": "\"hung quilts on the walls in the manner of abstract paintings\" → shown like paintings",
   "evidence": "In 1971, an influential exhibition at the Whitney Museum of American Art in New York hung quilts on the walls in the manner of abstract paintings",
   "keys": [
    "hung quilts on the walls",
    "in the manner of abstract paintings"
   ],
   "check": "Find the sentence with 1971 and read what the exhibition did with the quilts.",
   "why": "The passage states that the exhibition hung quilts on the walls like abstract paintings, treating them as art rather than household goods.",
   "ws": [
    [
     "in the manner of",
     "in the same way as"
    ],
    [
     "rather than as works of art",
     "the change the exhibition helped bring about"
    ]
   ],
   "others": {
    "0": "The passage does not say it was the first folk art show in New York.",
    "1": "Alabama is mentioned only for the later quilts of Gee's Bend, not the 1971 exhibition.",
    "3": "Nothing says visitors were taught to make quilts; they looked at them."
   },
   "rule": "For stated-detail questions, scan for the key term (here 1971) and match the option to the exact words in that sentence.",
   "trap": {
    "bad": "It included only quilts made in Alabama.",
    "badNote": "Alabama appears in the very next sentence, so the details blend together.",
    "good": "It displayed quilts on walls in the way paintings are shown.",
    "goodNote": "Keep each detail with its own sentence: Alabama goes with Gee's Bend, which came later."
   }
  },
  "passage": "R05-P2",
  "highlight": null
 },
 {
  "id": "R05-P2-08",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Organization & location",
  "question": "Where in the passage does the author describe a quilt in which each block was the work of a different person?",
  "options": [
   "Paragraph 1",
   "Paragraph 2",
   "Paragraph 3",
   "Paragraph 4"
  ],
  "answer": 2,
  "explanation": "Paragraph 3 explains that in a friendship quilt each block was made and signed by a different person, so many people made one quilt.",
  "ex": {
   "hint": "friendship quilt: each block by a different friend or relative → Paragraph 3",
   "evidence": "Another custom produced the friendship quilt, in which each block was made and signed by a different friend or relative.",
   "keys": [
    "the friendship quilt",
    "a different friend or relative"
   ],
   "check": "Look for a single quilt whose blocks came from several different makers.",
   "why": "Paragraph 3 explains that in a friendship quilt each block was made and signed by a different person, so many people made one quilt.",
   "ws": [
    [
     "Another custom",
     "introduces the friendship quilt as a second social practice"
    ]
   ],
   "others": {
    "0": "Paragraph 1 defines a quilt and folk art but says nothing about who made each part.",
    "1": "Paragraph 2 describes one woman making blocks alone in spare moments.",
    "3": "Paragraph 4 is about museums and Gee's Bend, not quilts made by many people."
   },
   "rule": "For location questions, recall the main point of each paragraph first, then check the one that fits.",
   "trap": {
    "bad": "Paragraph 2",
    "badNote": "It talks about joining many blocks, which sounds like many makers.",
    "good": "Paragraph 3",
    "goodNote": "Many blocks in paragraph 2 came from one woman; different makers appear only in paragraph 3."
   }
  },
  "passage": "R05-P2",
  "highlight": null
 },
 {
  "id": "R05-P2-09",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"improvised\" in paragraph 4 is closest in meaning to",
  "options": [
   "created freely without a fixed plan",
   "copied carefully from older patterns",
   "sewn slowly with great care",
   "made especially for sale"
  ],
  "answer": 0,
  "explanation": "Designs that ignore traditional patterns are invented freely as the quilter works, which is what \"improvised\" means.",
  "ex": {
   "hint": "\"improvised designs, which often ignore traditional patterns\" → made up freely",
   "evidence": "won wide praise for their improvised designs, which often ignore traditional patterns",
   "keys": [
    "improvised designs",
    "ignore traditional patterns"
   ],
   "check": "Read the clause right after the word: it explains what the designs do.",
   "why": "Designs that ignore traditional patterns are invented freely as the quilter works, which is what \"improvised\" means.",
   "ws": [
    [
     "which often ignore traditional patterns",
     "defines the word by contrast with fixed patterns"
    ]
   ],
   "others": {
    "1": "This is the opposite: the designs ignore traditional patterns instead of copying them.",
    "2": "The word describes how the design was planned, not the speed or care of the sewing.",
    "3": "The passage says nothing about selling these quilts."
   },
   "rule": "A relative clause right after a difficult word often explains it; an option that says the opposite of that clause is a trap.",
   "trap": {
    "bad": "copied carefully from older patterns",
    "badNote": "\"Traditional patterns\" appears in the sentence, so the option looks connected.",
    "good": "created freely without a fixed plan",
    "goodNote": "The designs ignore those patterns, so they were not copied."
   }
  },
  "passage": "R05-P2",
  "highlight": "improvised"
 },
 {
  "id": "R05-P2-10",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "the history of the Whitney Museum of American Art",
   "the tools and materials used by quilters today",
   "the way frontier families traveled west",
   "how batting is made for the middle layer of a quilt"
  ],
  "answer": 1,
  "explanation": "The passage ends by saying that modern quilters' tools and fabrics differ in important ways from older ones, so the next paragraph would most likely explain those tools and materials.",
  "ex": {
   "hint": "Last sentence: modern quilters' tools and fabrics differ → next: today's tools and materials",
   "evidence": "Today the craft continues to thrive, although the tools and fabrics that modern quilters use differ in important ways from those of earlier generations.",
   "keys": [
    "the tools and fabrics that modern quilters use",
    "differ in important ways"
   ],
   "check": "Read the last sentence and ask what new topic it opens but does not explain.",
   "why": "The passage ends by saying that modern quilters' tools and fabrics differ in important ways from older ones, so the next paragraph would most likely explain those tools and materials.",
   "ws": [
    [
     "Today",
     "moves the passage to the present"
    ],
    [
     "differ in important ways",
     "promises details still to come"
    ]
   ],
   "others": {
    "0": "The museum was mentioned earlier only for one exhibition; the passage has moved on.",
    "2": "Moving west appeared in paragraph 3 and is not where the passage ends.",
    "3": "Batting is defined in paragraph 1; the ending does not lead back to it."
   },
   "rule": "The next paragraph usually develops the idea introduced in the passage's final sentence.",
   "trap": {
    "bad": "the history of the Whitney Museum of American Art",
    "badNote": "It is the most recent proper name in the passage.",
    "good": "the tools and materials used by quilters today",
    "goodNote": "The final sentence, not an earlier detail, points to what comes next."
   }
  },
  "passage": "R05-P2",
  "highlight": null
 },
 {
  "id": "R05-P3-01",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The life and major works of Langston Hughes",
   "The causes and effects of the Great Migration",
   "The influence of jazz on American radio in the 1920s",
   "An African American cultural movement and its achievements"
  ],
  "answer": 3,
  "explanation": "The passage describes the Harlem Renaissance from its roots to its writers, musicians and painters, its inner debate, its decline and its lasting influence, so only this option covers the whole passage.",
  "ex": {
   "hint": "All four paragraphs → origins (1), writers (2), music, art and debate (3), decline and legacy (4)",
   "evidence": "The Harlem Renaissance was a flowering of African American literature, music, and visual art",
   "keys": [
    "flowering of African American literature, music, and visual art"
   ],
   "check": "Read the first sentence of each paragraph and look for the idea that covers all of them.",
   "why": "The passage describes the Harlem Renaissance from its roots to its writers, musicians and painters, its inner debate, its decline and its lasting influence, so only this option covers the whole passage.",
   "ws": [
    [
     "flowering",
     "the passage is about a period of rich creative growth"
    ],
    [
     "Nevertheless, the achievements",
     "the last paragraph sums up what the movement achieved"
    ]
   ],
   "others": {
    "0": "Hughes appears in paragraphs 2 and 3 only as one of many figures; too narrow.",
    "1": "The Great Migration is the background in paragraph 1 only; too narrow.",
    "2": "Radio is mentioned once in paragraph 3; the passage is not about radio."
   },
   "rule": "A main idea answer must fit every paragraph; an option that fits only one paragraph or one person is too narrow.",
   "trap": {
    "bad": "The causes and effects of the Great Migration",
    "badNote": "It is the first big idea in paragraph 1, so it looks like the topic.",
    "good": "An African American cultural movement",
    "goodNote": "Paragraphs 2-4 are about the movement itself, not the migration."
   }
  },
  "passage": "R05-P3",
  "highlight": null
 },
 {
  "id": "R05-P3-02",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Stated detail",
  "question": "According to paragraph 1, why did many Black Southerners move to northern cities?",
  "options": [
   "To attend universities that had recently opened to them",
   "To join artistic communities that welcomed newcomers",
   "To find factory work and escape segregation",
   "To follow Caribbean immigrants who had settled there"
  ],
  "answer": 2,
  "explanation": "The passage says the migrants went north looking for factory jobs and relief from segregation, which this option restates.",
  "ex": {
   "hint": "\"in search of factory jobs and relief from segregation\" → the reason for moving",
   "evidence": "the movement of more than a million Black Southerners to northern cities in search of factory jobs and relief from segregation",
   "keys": [
    "in search of factory jobs and relief from segregation"
   ],
   "check": "Find the sentence about the Great Migration and look for a purpose phrase such as \"in search of\".",
   "why": "The passage says the migrants went north looking for factory jobs and relief from segregation, which this option restates.",
   "ws": [
    [
     "in search of",
     "introduces the purpose of the move"
    ]
   ],
   "others": {
    "0": "Universities are never mentioned in the passage.",
    "1": "The art movement grew later out of the migration; it was not the reason people moved.",
    "3": "Caribbean immigrants are mentioned as another group in Harlem, not as people the migrants followed."
   },
   "rule": "For a stated detail, find the exact sentence and choose the option that restates it; reject options that mix in other groups or later results.",
   "trap": {
    "bad": "To join artistic communities",
    "badNote": "The passage is about art, so an artistic reason feels right.",
    "good": "To find factory work and escape segregation",
    "goodNote": "The sentence itself gives jobs and segregation as the reasons."
   }
  },
  "passage": "R05-P3",
  "highlight": null
 },
 {
  "id": "R05-P3-03",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"demeaning\" in paragraph 2 is closest in meaning to",
  "options": [
   "outdated",
   "familiar",
   "degrading",
   "humorous"
  ],
  "answer": 2,
  "explanation": "Demeaning stereotypes are images that lower the dignity of the people they show, so \"degrading\" fits the meaning.",
  "ex": {
   "hint": "\"rejected the demeaning stereotypes\" → insulting images that lowered people's dignity",
   "evidence": "a generation of authors who rejected the demeaning stereotypes of earlier popular culture",
   "keys": [
    "rejected the demeaning stereotypes"
   ],
   "check": "Notice that the authors \"rejected\" these stereotypes; the word must describe something harmful or insulting.",
   "why": "Demeaning stereotypes are images that lower the dignity of the people they show, so \"degrading\" fits the meaning.",
   "ws": [
    [
     "rejected",
     "the stereotypes were unwelcome and harmful"
    ]
   ],
   "others": {
    "0": "The stereotypes came from \"earlier\" culture, but the word itself means insulting, not old.",
    "1": "Being familiar is not why authors would reject them.",
    "3": "Stereotypes can appear in comedy, but \"demeaning\" describes their effect, not whether they are funny."
   },
   "rule": "For vocabulary in context, replace the word with each option and keep the one that fits the logic of the whole sentence.",
   "trap": {
    "bad": "outdated",
    "badNote": "\"earlier popular culture\" suggests something old.",
    "good": "degrading",
    "goodNote": "Ask why the authors rejected them: because they insulted Black people."
   }
  },
  "passage": "R05-P3",
  "highlight": "demeaning"
 },
 {
  "id": "R05-P3-04",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: NOT / EXCEPT",
  "question": "According to paragraph 2, all of the following helped writers of the Harlem Renaissance EXCEPT",
  "options": [
   "grants from the federal government",
   "literary contests sponsored by magazines",
   "financial support from wealthy patrons",
   "publication of their work in magazines"
  ],
  "answer": 0,
  "explanation": "The passage names magazine publication, literary contests and money from patrons, but it never mentions any help from the government.",
  "ex": {
   "hint": "EXCEPT → find the three helps that are stated; the one left over is the answer",
   "evidence": "Magazines such as The Crisis and Opportunity printed their work and sponsored literary contests, and wealthy patrons, many of them white, offered financial support",
   "keys": [
    "printed their work",
    "sponsored literary contests",
    "offered financial support"
   ],
   "check": "Locate the sentence that lists the kinds of help and tick off each option you find there.",
   "why": "The passage names magazine publication, literary contests and money from patrons, but it never mentions any help from the government.",
   "ws": [
    [
     "such as",
     "introduces examples of the magazines that helped writers"
    ]
   ],
   "others": {
    "1": "Stated: the magazines \"sponsored literary contests\".",
    "2": "Stated: \"wealthy patrons ... offered financial support\".",
    "3": "Stated: the magazines \"printed their work\"."
   },
   "rule": "In a NOT/EXCEPT question, three options are in the passage; check each one and choose the option you cannot find.",
   "trap": {
    "bad": "financial support from wealthy patrons",
    "badNote": "\"Financial support\" sounds like grants, so it seems to be the odd one.",
    "good": "grants from the federal government",
    "goodNote": "Patrons are private people; the government is never named."
   }
  },
  "passage": "R05-P3",
  "highlight": null
 },
 {
  "id": "R05-P3-05",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, Aaron Douglas's artwork was notable for",
  "options": [
   "blending African motifs with modern geometric design",
   "illustrating the folktales collected by Zora Neale Hurston",
   "portraying the nightclubs where jazz musicians performed",
   "presenting a dignified image of Black life to white audiences"
  ],
  "answer": 0,
  "explanation": "The passage says Douglas combined African motifs with modern geometric design, and \"blending\" restates \"combined\".",
  "ex": {
   "hint": "\"combined African motifs with modern geometric design\" → blending the two",
   "evidence": "The painter Aaron Douglas combined African motifs with modern geometric design in murals and book illustrations.",
   "keys": [
    "combined African motifs with modern geometric design"
   ],
   "check": "Scan for the name Aaron Douglas and read only that sentence.",
   "why": "The passage says Douglas combined African motifs with modern geometric design, and \"blending\" restates \"combined\".",
   "ws": [
    [
     "combined",
     "two styles were joined in one work"
    ]
   ],
   "others": {
    "1": "Douglas made book illustrations, but the passage never links them to Hurston's folktales.",
    "2": "Nightclubs are where Ellington played; the passage does not say Douglas painted them.",
    "3": "This is Du Bois's view of what art should do, not a description of Douglas's work."
   },
   "rule": "For a stated detail, match the option to the sentence about that person; an option built from nearby sentences about other people is a trap.",
   "trap": {
    "bad": "illustrating Hurston's folktales",
    "badNote": "\"book illustrations\" and Hurston's folktales both appear in the passage.",
    "good": "blending African motifs with modern design",
    "goodNote": "Only the Douglas sentence counts, and it says \"combined\"."
   }
  },
  "passage": "R05-P3",
  "highlight": null
 },
 {
  "id": "R05-P3-06",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Reference",
  "question": "The word \"they\" in the phrase \"they should be free\" in paragraph 3 refers to",
  "options": [
   "older leaders",
   "younger artists",
   "ordinary people",
   "Black and white audiences"
  ],
  "answer": 1,
  "explanation": "The younger artists argued that they themselves should be free to portray ordinary people, so \"they\" means the younger artists.",
  "ex": {
   "hint": "Who \"countered\"? → younger artists; they want freedom for themselves",
   "evidence": "Younger artists, including Hughes, countered that they should be free to portray ordinary people",
   "keys": [
    "Younger artists",
    "they should be free"
   ],
   "check": "Find the subject of \"countered\" and test each option in place of \"they\".",
   "why": "The younger artists argued that they themselves should be free to portray ordinary people, so \"they\" means the younger artists.",
   "ws": [
    [
     "countered",
     "the younger artists are answering the older leaders"
    ]
   ],
   "others": {
    "0": "The older leaders held the opposite view; \"they\" is in the younger artists' reply.",
    "2": "Ordinary people are what the artists wanted to portray, not the ones who should be free to portray.",
    "3": "The audiences are the ones whose approval the artists did not want to seek."
   },
   "rule": "For a reference question, put each option in place of the pronoun; the right one makes the sentence keep its meaning.",
   "trap": {
    "bad": "ordinary people",
    "badNote": "It is a plural noun in the same clause, so it seems to fit.",
    "good": "younger artists",
    "goodNote": "Artists are the ones who \"portray\"; people are what they portray."
   }
  },
  "passage": "R05-P3",
  "highlight": "they should be free"
 },
 {
  "id": "R05-P3-07",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Tone & attitude",
  "question": "The author's presentation of the disagreement described in paragraph 3 can best be described as",
  "options": [
   "openly critical of the older leaders",
   "strongly in favor of Du Bois's view",
   "balanced between the two positions",
   "doubtful that the disagreement was real"
  ],
  "answer": 2,
  "explanation": "The author reports each view without praising or attacking it and ends by saying both sides had a shared aim, which is a balanced presentation.",
  "ex": {
   "hint": "\"Both sides, in their own way\" → the author treats each side fairly",
   "evidence": "Both sides, in their own way, sought to define what it meant to be Black in modern America.",
   "keys": [
    "Both sides, in their own way"
   ],
   "check": "Look for judging words about either side, and read the sentence that closes the debate.",
   "why": "The author reports each view without praising or attacking it and ends by saying both sides had a shared aim, which is a balanced presentation.",
   "ws": [
    [
     "Both sides",
     "the author gives credit to each position"
    ],
    [
     "Yet the movement was never free of disagreement",
     "the author states the debate as a fact"
    ]
   ],
   "others": {
    "0": "The author reports the older leaders' view without any negative words.",
    "1": "The author gives the younger artists' reply equal space and does not take Du Bois's side.",
    "3": "The author says the movement was \"never free of disagreement\", so the debate was real."
   },
   "rule": "For tone and attitude, look for the author's own judging words; if both views are reported and credited, the tone is neutral or balanced.",
   "trap": {
    "bad": "strongly in favor of Du Bois's view",
    "badNote": "Du Bois's view sounds noble (\"dignified\", \"civil rights\").",
    "good": "balanced between the two positions",
    "goodNote": "The closing sentence gives credit to both sides."
   }
  },
  "passage": "R05-P3",
  "highlight": null
 },
 {
  "id": "R05-P3-08",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 4 that many artists of the Harlem Renaissance",
  "options": [
   "lost interest in African American themes after 1929",
   "moved to the South to join the civil rights movement",
   "earned most of their income from radio broadcasts",
   "relied on outside financial support to continue their work"
  ],
  "answer": 3,
  "explanation": "When patrons stopped giving money, many artists had to leave to find work, which shows that they had depended on that outside support.",
  "ex": {
   "hint": "Support withdrawn → artists left to find work → they had depended on that support",
   "evidence": "Patrons withdrew their support, publishers grew cautious, and many artists left Harlem in search of work.",
   "keys": [
    "Patrons withdrew their support",
    "left Harlem in search of work"
   ],
   "check": "Ask what must have been true before the Depression if losing patrons forced artists to leave.",
   "why": "When patrons stopped giving money, many artists had to leave to find work, which shows that they had depended on that outside support.",
   "ws": [
    [
     "withdrew their support",
     "money that artists had received was taken away"
    ],
    [
     "in search of work",
     "artists now needed another way to earn a living"
    ]
   ],
   "others": {
    "0": "The passage blames money problems, not a loss of interest, and says the achievements lasted.",
    "1": "The passage says artists left Harlem, not where they went; the civil rights era came later.",
    "2": "Radio is mentioned only as a way jazz reached listeners, not as artists' main income."
   },
   "rule": "An inference must follow from the stated facts; reject options that add places, reasons or numbers the passage never gives.",
   "trap": {
    "bad": "moved to the South to join the civil rights movement",
    "badNote": "\"left Harlem\" and \"civil rights era\" are both in the paragraph.",
    "good": "relied on outside financial support",
    "goodNote": "Losing patrons made them leave, so the money had been necessary."
   }
  },
  "passage": "R05-P3",
  "highlight": null
 },
 {
  "id": "R05-P3-09",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"durable\" in paragraph 4 is closest in meaning to",
  "options": [
   "lasting",
   "popular",
   "expensive",
   "controversial"
  ],
  "answer": 0,
  "explanation": "Although the movement faded, its achievements continued to inspire people up to today, so \"durable\" means lasting.",
  "ex": {
   "hint": "Movement weakened, \"Nevertheless\" its achievements stayed → lasting",
   "evidence": "Nevertheless, the achievements of the era proved remarkably durable.",
   "keys": [
    "remarkably durable"
   ],
   "check": "Notice the contrast with \"weakened\" and the later words \"inspired later generations\" and \"Today\".",
   "why": "Although the movement faded, its achievements continued to inspire people up to today, so \"durable\" means lasting.",
   "ws": [
    [
     "Nevertheless",
     "contrast: the movement weakened, but its results did not"
    ],
    [
     "Today",
     "the works still matter now"
    ]
   ],
   "others": {
    "1": "The works are read around the world, but \"durable\" is about surviving over time, not being liked.",
    "2": "Nothing in the sentence is about cost.",
    "3": "The debate was in paragraph 3; the word here describes lasting achievements."
   },
   "rule": "For vocabulary in context, use contrast words such as \"nevertheless\" to find the meaning the sentence needs.",
   "trap": {
    "bad": "popular",
    "badNote": "The last sentence says the works are studied around the world.",
    "good": "lasting",
    "goodNote": "\"Nevertheless\" contrasts the weakened movement with achievements that lasted."
   }
  },
  "passage": "R05-P3",
  "highlight": "durable"
 },
 {
  "id": "R05-P3-10",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Tone & attitude",
  "question": "Which of the following best describes the author's attitude toward the legacy of the Harlem Renaissance?",
  "options": [
   "Indifferent",
   "Appreciative",
   "Skeptical",
   "Disappointed"
  ],
  "answer": 1,
  "explanation": "The author praises the movement's achievements as lasting, rich and inspiring, which shows an appreciative attitude.",
  "ex": {
   "hint": "\"remarkably durable\", \"rich source of serious art\", \"inspired\" → positive judgment",
   "evidence": "Its writers and musicians demonstrated that African American experience was a rich source of serious art, and their example inspired later generations",
   "keys": [
    "rich source of serious art",
    "inspired later generations"
   ],
   "check": "Collect the author's evaluating words in the last paragraph and decide if they are positive or negative.",
   "why": "The author praises the movement's achievements as lasting, rich and inspiring, which shows an appreciative attitude.",
   "ws": [
    [
     "remarkably",
     "the author is impressed"
    ],
    [
     "inspired later generations",
     "the legacy is presented as valuable"
    ]
   ],
   "others": {
    "0": "The author uses strong positive words such as \"remarkably\" and \"rich\", so the author is not indifferent.",
    "2": "The author does not question the value of the legacy.",
    "3": "The decline during the Depression is reported, but the author's judgment of the legacy is positive."
   },
   "rule": "For attitude questions, list the author's judging words (adjectives, adverbs) and choose the option with the same feeling.",
   "trap": {
    "bad": "Disappointed",
    "badNote": "The paragraph begins with the movement being weakened by the Depression.",
    "good": "Appreciative",
    "goodNote": "After \"Nevertheless\", every judging word is positive."
   }
  },
  "passage": "R05-P3",
  "highlight": null
 },
 {
  "id": "R05-P4-01",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The life and career of the painter Pierre-Auguste Renoir",
   "The chemistry of lapis lazuli and artificial ultramarine",
   "How new paint technology contributed to Impressionist painting",
   "Why academic painters refused to work outdoors"
  ],
  "answer": 2,
  "explanation": "Paragraphs 2 and 3 describe the paint tube and the new synthetic pigments, and paragraph 4 weighs how much these materials explain; the whole passage is about new paint technology and Impressionism.",
  "ex": {
   "hint": "Debate in paragraph 1 (vision vs. materials) → tubes (P2), new pigments (P3), limits of that view (P4)",
   "evidence": "Art historians have long debated how far the Impressionist movement of late nineteenth-century France depended on the vision of its painters and how far it depended on changes in their materials",
   "keys": [
    "changes in their materials"
   ],
   "check": "Read the first sentence for the question the passage asks, then check that every paragraph answers it.",
   "why": "Paragraphs 2 and 3 describe the paint tube and the new synthetic pigments, and paragraph 4 weighs how much these materials explain; the whole passage is about new paint technology and Impressionism.",
   "ws": [
    [
     "changes in their materials",
     "announces the topic: materials behind Impressionism"
    ],
    [
     "Equally significant",
     "adds a second technology (pigments) to the first (tubes)"
    ]
   ],
   "others": {
    "0": "Renoir appears only once, in a single quoted remark at the end of paragraph 2.",
    "1": "Lapis lazuli and ultramarine are one example in paragraph 3; this is far too narrow.",
    "3": "Academic painters are mentioned briefly in paragraph 4, and the passage never says they refused to work outdoors."
   },
   "rule": "The main idea must cover the whole passage. Reject options that match only one name, one example or one sentence.",
   "trap": {
    "bad": "The life and career of Renoir",
    "badNote": "A famous name stands out and is easy to remember.",
    "good": "Paint tubes and new pigments behind Impressionism",
    "goodNote": "Only this idea runs through all four paragraphs."
   }
  },
  "passage": "R05-P4",
  "highlight": null
 },
 {
  "id": "R05-P4-02",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"cumbersome\" in paragraph 1 is closest in meaning to",
  "options": [
   "costly",
   "fragile",
   "unpleasant",
   "unwieldy"
  ],
  "answer": 3,
  "explanation": "Because the supplies were cumbersome, painting stayed in the studio, so the word must mean awkward and hard to carry, which is \"unwieldy\".",
  "ex": {
   "hint": "\"cumbersome to transport\" + \"confined to the studio\" → hard to carry = unwieldy",
   "evidence": "Such supplies were cumbersome to transport, and most painting was therefore confined to the studio",
   "keys": [
    "cumbersome to transport",
    "therefore confined to the studio"
   ],
   "check": "Look at the result clause after \"and ... therefore\": what happens because the supplies were cumbersome?",
   "why": "Because the supplies were cumbersome, painting stayed in the studio, so the word must mean awkward and hard to carry, which is \"unwieldy\".",
   "ws": [
    [
     "therefore",
     "the next clause is the result of being cumbersome"
    ],
    [
     "to transport",
     "the word describes how hard the supplies were to move"
    ]
   ],
   "others": {
    "0": "Nothing in the sentence is about price; cost is not the reason the painters stayed indoors.",
    "1": "The bladders did split, but that is said in the previous sentence; \"cumbersome\" describes moving the supplies, not breaking them.",
    "2": "\"Unpleasant\" is too vague; the sentence is about carrying the supplies, not about how they felt or smelled."
   },
   "rule": "For vocabulary questions, replace the word with each option and keep the one that fits the logic of the sentence (here the cause-result link).",
   "trap": {
    "bad": "fragile",
    "badNote": "The bladders \"split or leaked\" just before, so fragility seems to fit.",
    "good": "unwieldy (hard to carry)",
    "goodNote": "\"to transport\" ... \"therefore confined to the studio\" points to difficulty in moving them."
   }
  },
  "passage": "R05-P4",
  "highlight": "cumbersome"
 },
 {
  "id": "R05-P4-03",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Reference",
  "question": "The word \"it\" in the phrase \"it was usually stored\" in paragraph 1 refers to",
  "options": [
   "the stone slab",
   "the mixture",
   "the air",
   "the oil"
  ],
  "answer": 1,
  "explanation": "The subject of the \"because\" clause is \"the mixture\" of pigment and oil, and that same mixture is what was stored in the bladder pouches.",
  "ex": {
   "hint": "\"Because the mixture hardened quickly ..., it was usually stored\" → it = the mixture",
   "evidence": "Because the mixture hardened quickly once exposed to air, it was usually stored in small pouches made from pig bladders",
   "keys": [
    "the mixture",
    "it was usually stored"
   ],
   "check": "Find the subject of the \"because\" clause and test it in place of \"it\": what could be stored in pouches?",
   "why": "The subject of the \"because\" clause is \"the mixture\" of pigment and oil, and that same mixture is what was stored in the bladder pouches.",
   "ws": [
    [
     "Because",
     "the same subject continues from the cause clause into the main clause"
    ],
    [
     "stored in small pouches",
     "what is stored must be the paint mixture"
    ]
   ],
   "others": {
    "0": "A stone slab is a grinding surface; it could not be kept in small pouches.",
    "2": "\"Air\" is the thing the paint had to be protected from, not the thing stored.",
    "3": "The oil is only one ingredient; the stored substance is the finished mixture of pigment and oil."
   },
   "rule": "A pronoun usually refers to the nearest noun that agrees in number and makes sense with the verb. Test each option in place of the pronoun.",
   "trap": {
    "bad": "the air",
    "badNote": "\"air\" is the noun closest to \"it\".",
    "good": "the mixture",
    "goodNote": "Only paint can be \"stored in small pouches\"; air is what hardened it."
   }
  },
  "passage": "R05-P4",
  "highlight": "it was usually stored"
 },
 {
  "id": "R05-P4-04",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, one advantage of the collapsible metal tube was that it",
  "options": [
   "allowed painters to mix colors inside it",
   "was cheaper to make than a pig bladder",
   "kept paint from hardening for long periods",
   "made the new synthetic pigments safer to use"
  ],
  "answer": 2,
  "explanation": "Paragraph 2 says the tube \"kept paint moist for long periods\", which means it stopped the paint from hardening the way it did in bladders.",
  "ex": {
   "hint": "\"kept paint moist for long periods\" → it kept paint from hardening",
   "evidence": "The tube kept paint moist for long periods, could be carried in a pocket or a box, and allowed the artist to squeeze out precisely the amount required",
   "keys": [
    "kept paint moist for long periods"
   ],
   "check": "Scan paragraph 2 for the list of things the tube did.",
   "why": "Paragraph 2 says the tube \"kept paint moist for long periods\", which means it stopped the paint from hardening the way it did in bladders.",
   "ws": [
    [
     "kept paint moist",
     "the stated advantage, restated as \"kept paint from hardening\""
    ]
   ],
   "others": {
    "0": "The tube let artists squeeze out paint; nothing says colors were mixed inside it.",
    "1": "The passage never compares the cost of tubes and bladders.",
    "3": "Safety is never mentioned, and the tube is not linked to synthetic pigments at all."
   },
   "rule": "Stated-detail answers usually paraphrase the passage. Match the meaning (moist = not hardened), not the exact words.",
   "trap": {
    "bad": "cheaper to make than a pig bladder",
    "badNote": "Tubes replaced bladders, so a cost advantage sounds likely.",
    "good": "kept paint from hardening",
    "goodNote": "\"moist for long periods\" is the same idea in other words."
   }
  },
  "passage": "R05-P4",
  "highlight": null
 },
 {
  "id": "R05-P4-05",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"precisely\" in paragraph 2 is closest in meaning to",
  "options": [
   "exactly",
   "quickly",
   "roughly",
   "generously"
  ],
  "answer": 0,
  "explanation": "Squeezing out \"precisely the amount required\" means taking exactly what is needed, with no waste.",
  "ex": {
   "hint": "\"squeeze out precisely the amount required\" → exactly the amount needed",
   "evidence": "allowed the artist to squeeze out precisely the amount required",
   "keys": [
    "precisely the amount required"
   ],
   "check": "Ask what kind of amount an artist would want to squeeze out: the needed amount, no more and no less.",
   "why": "Squeezing out \"precisely the amount required\" means taking exactly what is needed, with no waste.",
   "ws": [
    [
     "the amount required",
     "the word describes how closely the amount matches the need"
    ]
   ],
   "others": {
    "1": "Speed is not the point; the phrase modifies \"the amount\", not the action.",
    "2": "\"Roughly\" means approximately, the opposite of precisely.",
    "3": "\"Generously\" suggests more than needed, which is the opposite of the tube's advantage."
   },
   "rule": "When a word modifies a noun phrase like \"the amount required\", test which option keeps the amount logical.",
   "trap": {
    "bad": "roughly",
    "badNote": "It also describes an amount and fits grammatically.",
    "good": "exactly",
    "goodNote": "\"required\" means the needed amount, so it must be exact."
   }
  },
  "passage": "R05-P4",
  "highlight": "precisely"
 },
 {
  "id": "R05-P4-06",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 2 that before ready-made paints were sold in tubes,",
  "options": [
   "Renoir had designed an earlier kind of paint container",
   "color merchants refused to sell pigments to painters",
   "most painters worked only with synthetic pigments",
   "working directly from nature outdoors was difficult"
  ],
  "answer": 3,
  "explanation": "If painters \"could now\" work outdoors from nature because of tubes, then before tubes this was difficult; paragraph 1 agrees that painting was \"confined to the studio\".",
  "ex": {
   "hint": "\"a painter could now set up an easel ... and work directly from nature\" → before, this was hard",
   "evidence": "a painter could now set up an easel beside a river or in a wheat field and work directly from nature",
   "keys": [
    "could now",
    "work directly from nature"
   ],
   "check": "Notice the word \"now\": it contrasts the new situation with the situation before the tubes.",
   "why": "If painters \"could now\" work outdoors from nature because of tubes, then before tubes this was difficult; paragraph 1 agrees that painting was \"confined to the studio\".",
   "ws": [
    [
     "could now",
     "signals a new possibility, so it was not easy before"
    ],
    [
     "confined to the studio",
     "paragraph 1 confirms the earlier limit"
    ]
   ],
   "others": {
    "0": "Renoir is quoted only as commenting on tubes; he designed nothing. Rand patented the tube.",
    "1": "Merchants are mentioned only as selling tube paints later; nothing suggests they refused earlier.",
    "2": "Synthetic pigments are discussed in paragraph 3 and were new; traditional pigments came first."
   },
   "rule": "An inference must follow from the passage with no extra assumptions. Look for time words like \"now\" or \"soon\" that imply a contrast with the past.",
   "trap": {
    "bad": "Renoir had designed an earlier kind of paint container",
    "badNote": "Renoir is the famous name in paragraph 2.",
    "good": "outdoor painting from nature was difficult before",
    "goodNote": "\"could now\" implies it was not possible, or hardly possible, before."
   }
  },
  "passage": "R05-P4",
  "highlight": null
 },
 {
  "id": "R05-P4-07",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as a quality of the synthetic pigments?",
  "options": [
   "They were brighter than traditional colors.",
   "They were longer lasting than traditional colors.",
   "They were more uniform than traditional colors.",
   "They were often cheaper than traditional colors."
  ],
  "answer": 1,
  "explanation": "Paragraph 3 lists three qualities: brighter, more uniform and often cheaper. Lasting longer is never claimed; in fact paragraph 4 says some new pigments were chemically unstable and have darkened.",
  "ex": {
   "hint": "List in paragraph 3: brighter, more uniform, cheaper → \"longer lasting\" is missing (and paragraph 4 says some were unstable)",
   "evidence": "These manufactured colors were brighter, more uniform, and often far cheaper than their traditional counterparts",
   "keys": [
    "brighter",
    "more uniform",
    "often far cheaper"
   ],
   "check": "Find the sentence that lists the qualities and tick off each option.",
   "why": "Paragraph 3 lists three qualities: brighter, more uniform and often cheaper. Lasting longer is never claimed; in fact paragraph 4 says some new pigments were chemically unstable and have darkened.",
   "ws": [
    [
     "brighter, more uniform, and often far cheaper",
     "the list of stated qualities"
    ],
    [
     "chemically unstable",
     "paragraph 4 contradicts \"longer lasting\""
    ]
   ],
   "others": {
    "0": "\"brighter\" is stated in paragraph 3.",
    "2": "\"more uniform\" is stated in paragraph 3.",
    "3": "\"often far cheaper\" is stated in paragraph 3."
   },
   "rule": "For NOT/EXCEPT questions, find where the passage lists the items and eliminate every option that is stated; the one left is the answer.",
   "trap": {
    "bad": "They were often cheaper",
    "badNote": "\"cheaper\" seems too good to be true, so readers doubt it.",
    "good": "They were longer lasting",
    "goodNote": "This quality is absent, and paragraph 4 even says some faded or darkened."
   }
  },
  "passage": "R05-P4",
  "highlight": null
 },
 {
  "id": "R05-P4-08",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"fleeting\" in paragraph 3 is closest in meaning to",
  "options": [
   "brief",
   "brilliant",
   "distant",
   "gentle"
  ],
  "answer": 0,
  "explanation": "Sunlight effects change from minute to minute, so painters had to capture them before they passed; \"fleeting\" means brief or short-lived.",
  "ex": {
   "hint": "\"fleeting effects of sunlight\" ≈ \"transient perceptions\" (paragraph 4) → short-lived",
   "evidence": "The Impressionists exploited them to capture the fleeting effects of sunlight",
   "keys": [
    "capture the fleeting effects of sunlight"
   ],
   "check": "Think about why an artist must \"capture\" an effect of sunlight: because it changes and passes quickly.",
   "why": "Sunlight effects change from minute to minute, so painters had to capture them before they passed; \"fleeting\" means brief or short-lived.",
   "ws": [
    [
     "capture",
     "you capture something that will not stay"
    ],
    [
     "transient",
     "paragraph 4 repeats the idea with a synonym"
    ]
   ],
   "others": {
    "1": "Sunlight can be brilliant, but the sentence is about effects that must be captured before they change; \"fleeting\" is about how long they last, not how bright they are.",
    "2": "Nothing in the sentence is about distance.",
    "3": "\"Gentle\" describes softness, not how long an effect lasts."
   },
   "rule": "Use nearby synonyms in the passage as a check: here paragraph 4's \"transient perceptions\" restates the same idea.",
   "trap": {
    "bad": "brilliant",
    "badNote": "Sunlight is bright, so a word about brightness seems natural.",
    "good": "brief",
    "goodNote": "\"capture\" and \"transient\" point to something that quickly passes."
   }
  },
  "passage": "R05-P4",
  "highlight": "fleeting"
 },
 {
  "id": "R05-P4-09",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Tone & attitude",
  "question": "The author's attitude toward the view that tube paints and synthetic pigments created Impressionism can best be described as",
  "options": [
   "wholehearted enthusiasm",
   "strong disapproval",
   "amused indifference",
   "cautious, qualified agreement"
  ],
  "answer": 3,
  "explanation": "The author treats the tube and the pigments as truly important in paragraphs 2 and 3, but then says it is \"simplistic\" to credit them \"alone\"; this is agreement with a limit.",
  "ex": {
   "hint": "\"Equally significant\" (accepts the materials' role) + \"It would be simplistic, however, ... alone\" (limits it) → qualified agreement",
   "evidence": "It would be simplistic, however, to credit chemistry and packaging alone with a revolution in seeing",
   "keys": [
    "simplistic, however",
    "alone"
   ],
   "check": "Look for where the author stops describing and starts judging: the word \"however\" in paragraph 4.",
   "why": "The author treats the tube and the pigments as truly important in paragraphs 2 and 3, but then says it is \"simplistic\" to credit them \"alone\"; this is agreement with a limit.",
   "ws": [
    [
     "simplistic",
     "the author judges the one-cause view as too simple"
    ],
    [
     "alone",
     "the author rejects only the claim that materials were the only cause"
    ],
    [
     "Equally significant",
     "the author does accept that the materials mattered"
    ]
   ],
   "others": {
    "0": "The author calls the one-cause view \"simplistic\", so the support is not wholehearted.",
    "1": "The author spends two paragraphs showing the materials were important, so this is not strong disapproval.",
    "2": "The author argues the point seriously; nothing is amused or indifferent."
   },
   "rule": "For tone questions, weigh the whole passage. A \"however\" that limits but does not reject an idea signals a qualified or balanced attitude.",
   "trap": {
    "bad": "strong disapproval",
    "badNote": "\"It would be simplistic\" sounds like a rejection.",
    "good": "cautious, qualified agreement",
    "goodNote": "The key word is \"alone\": the author accepts the materials' role but not as the only cause."
   }
  },
  "passage": "R05-P4",
  "highlight": null
 },
 {
  "id": "R05-P4-10",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "the invention of other kinds of paint containers",
   "the training of painters in the academic manner",
   "methods conservators use to learn a painting's original colors",
   "the life of John Goffe Rand after he moved to London"
  ],
  "answer": 2,
  "explanation": "The passage ends by naming a new problem, finding out how darkened canvases originally looked, and calling it a central challenge for conservators; the next paragraph would most likely explain how they meet it.",
  "ex": {
   "hint": "Last sentence: \"Determining what those works originally looked like has become a central challenge\" → next: how conservators do it",
   "evidence": "Determining what those works originally looked like has become a central challenge for modern museum conservators",
   "keys": [
    "originally looked like",
    "central challenge for modern museum conservators"
   ],
   "check": "Read the last sentence of the passage: it introduces the problem the next paragraph will take up.",
   "why": "The passage ends by naming a new problem, finding out how darkened canvases originally looked, and calling it a central challenge for conservators; the next paragraph would most likely explain how they meet it.",
   "ws": [
    [
     "central challenge",
     "a new problem is introduced at the very end"
    ],
    [
     "conservators",
     "the people the next paragraph will be about"
    ]
   ],
   "others": {
    "0": "Paint containers were discussed in paragraph 2; the passage has already moved on.",
    "1": "The academic manner is mentioned once in paragraph 4 only as a contrast.",
    "3": "Rand is mentioned once, in paragraph 2, and the passage never returns to him."
   },
   "rule": "The following paragraph usually develops the last idea of the passage, often a new problem or question raised in the final sentence.",
   "trap": {
    "bad": "the training of painters in the academic manner",
    "badNote": "\"academic manner\" appears in the last paragraph.",
    "good": "how conservators find the original colors",
    "goodNote": "The very last sentence names this challenge."
   }
  },
  "passage": "R05-P4",
  "highlight": null
 },
 {
  "id": "R05-P5-01",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "How the American novel grew from a doubtful form into a national literature",
   "Why British novels remained more popular than American novels",
   "How copyright law shaped the career of Mark Twain",
   "The differences between the novels of Hawthorne and Melville"
  ],
  "answer": 0,
  "explanation": "The passage follows the novel from a precarious, mostly British form at the start of the century to an established American literature by its end.",
  "ex": {
   "hint": "Whole passage: doubtful start (P1) → growth (P2-P3) → national literature (P4)",
   "evidence": "yet by then they had already established a distinctly national literature",
   "keys": [
    "established a distinctly national literature"
   ],
   "check": "Read the first sentence of each paragraph and the last sentence of the passage to see the overall line of development.",
   "why": "The passage follows the novel from a precarious, mostly British form at the start of the century to an established American literature by its end.",
   "ws": [
    [
     "precarious position",
     "starting point of the story"
    ],
    [
     "By the middle of the century",
     "time order shows development"
    ],
    [
     "already established",
     "end point of the development"
    ]
   ],
   "others": {
    "1": "British dominance is described only at the start of the century; the passage shows American novels overcoming it.",
    "2": "Twain and copyright are details of paragraph 4, too narrow for the whole passage.",
    "3": "Hawthorne and Melville are mentioned together in one paragraph; their differences are never discussed."
   },
   "rule": "A main idea answer must cover all the paragraphs, not just one detail or one paragraph.",
   "trap": {
    "bad": "How copyright law shaped Twain's career",
    "badNote": "Copyright and Twain are both in the last paragraph, so they feel important.",
    "good": "The growth of the American novel",
    "goodNote": "Every paragraph is a stage in that growth."
   }
  },
  "passage": "R05-P5",
  "highlight": null
 },
 {
  "id": "R05-P5-02",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"frivolous\" in paragraph 1 is closest in meaning to",
  "options": [
   "trivial",
   "lengthy",
   "imported",
   "complicated"
  ],
  "answer": 0,
  "explanation": "Critics looked down on fiction as lacking seriousness or value, which is the meaning of trivial.",
  "ex": {
   "hint": "frivolous → not serious, of little value = trivial",
   "evidence": "Many clergymen and educators regarded prose fiction as frivolous, even morally hazardous, particularly for young readers",
   "keys": [
    "frivolous",
    "even morally hazardous"
   ],
   "check": "Look at how clergymen and educators judged fiction: they thought poorly of it.",
   "why": "Critics looked down on fiction as lacking seriousness or value, which is the meaning of trivial.",
   "ws": [
    [
     "even",
     "adds a stronger criticism after a milder one"
    ]
   ],
   "others": {
    "1": "Length is not the criticism being made.",
    "2": "Imported is suggested by the next clause about British volumes, but it does not describe how fiction was judged.",
    "3": "Nothing says the critics found fiction hard to understand."
   },
   "rule": "Use the surrounding clause: here \"even\" shows the next word is a stronger form of the same negative judgment.",
   "trap": {
    "bad": "imported",
    "badNote": "The same sentence says most volumes were British.",
    "good": "trivial",
    "goodNote": "Frivolous is a judgment of value, not of origin."
   }
  },
  "passage": "R05-P5",
  "highlight": "frivolous"
 },
 {
  "id": "R05-P5-03",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Stated detail",
  "question": "According to paragraph 1, why were American writers comparatively expensive to publish?",
  "options": [
   "They wrote much longer books than British authors did.",
   "Their readers lived far from the coastal printing cities.",
   "Educators demanded that their books be carefully edited.",
   "They expected payment, while British works could be reprinted free."
  ],
  "answer": 3,
  "explanation": "British books could be reprinted without paying the authors, but American writers wanted to be paid, so publishing them cost more.",
  "ex": {
   "hint": "without paying them anything vs. who expected compensation",
   "evidence": "American printers could reissue the works of Walter Scott and, later, Charles Dickens without paying them anything, a practice that made native writers, who expected compensation, comparatively expensive to publish",
   "keys": [
    "without paying them anything",
    "who expected compensation"
   ],
   "check": "Find the phrase comparatively expensive and read the reason given just before it.",
   "why": "British books could be reprinted without paying the authors, but American writers wanted to be paid, so publishing them cost more.",
   "ws": [
    [
     "Because",
     "introduces the cause"
    ],
    [
     "a practice that made",
     "links the cause to the result"
    ]
   ],
   "others": {
    "0": "The length of books is never compared.",
    "1": "Distance from coastal cities appears in paragraph 2, about distribution, not in paragraph 1.",
    "2": "Educators criticized fiction; they did not demand editing."
   },
   "rule": "For a why question, find the key words of the question in the passage and read the cause-and-effect words around them.",
   "trap": {
    "bad": "Readers lived far from coastal cities",
    "badNote": "Coastal cities are mentioned in the passage, but in another paragraph and for another reason.",
    "good": "They expected payment",
    "goodNote": "The reason is in the same sentence as expensive to publish."
   }
  },
  "passage": "R05-P5",
  "highlight": null
 },
 {
  "id": "R05-P5-04",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"facilitated\" in paragraph 2 is closest in meaning to",
  "options": [
   "delayed",
   "predicted",
   "made easier",
   "overshadowed"
  ],
  "answer": 2,
  "explanation": "The changes that follow (cheaper books, more readers, better distribution) all helped Cooper succeed, so facilitated means made easier.",
  "ex": {
   "hint": "facilitated by broader changes → helped along, made easier",
   "evidence": "Cooper's success was facilitated by broader changes in the nation itself. Steam-powered presses and cheaper paper lowered the cost of books",
   "keys": [
    "facilitated",
    "lowered the cost of books"
   ],
   "check": "Read the examples that follow: each change helped books reach more readers.",
   "why": "The changes that follow (cheaper books, more readers, better distribution) all helped Cooper succeed, so facilitated means made easier.",
   "ws": [
    [
     "broader changes",
     "the next sentence lists helpful examples"
    ]
   ],
   "others": {
    "0": "The changes helped his success; they did not slow it.",
    "1": "No one forecast his success; the changes caused it.",
    "3": "Overshadowed means made less noticeable, the opposite of the helpful effect described."
   },
   "rule": "When a sentence is followed by examples, use the examples to test the meaning of the unknown word.",
   "trap": {
    "bad": "overshadowed",
    "badNote": "Broader changes in the nation sound bigger than one writer.",
    "good": "made easier",
    "goodNote": "Every example lowers a barrier for the novelist."
   }
  },
  "passage": "R05-P5",
  "highlight": "facilitated"
 },
 {
  "id": "R05-P5-05",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned in paragraph 2 as a change that helped American novels reach readers?",
  "options": [
   "Books became cheaper to produce",
   "More people were able to read",
   "The government paid native authors",
   "Transportation routes expanded"
  ],
  "answer": 2,
  "explanation": "The passage never mentions government payments to writers; the other three options restate the three changes in the list.",
  "ex": {
   "hint": "Three listed changes: cheaper books, more literacy, canals/railroads → government pay not there",
   "evidence": "Steam-powered presses and cheaper paper lowered the cost of books, expanding literacy enlarged the reading public, and a growing network of canals and railroads allowed publishers to distribute their goods far beyond the coastal cities",
   "keys": [
    "lowered the cost of books",
    "expanding literacy",
    "canals and railroads"
   ],
   "check": "Find the list of changes in paragraph 2 and tick off each option you find in it.",
   "why": "The passage never mentions government payments to writers; the other three options restate the three changes in the list.",
   "ws": [
    [
     "Steam-powered presses and cheaper paper",
     "first item: cheaper books"
    ],
    [
     "and a growing network",
     "last item of the list"
    ]
   ],
   "others": {
    "0": "Stated: steam-powered presses and cheaper paper lowered the cost of books.",
    "1": "Stated: expanding literacy enlarged the reading public.",
    "3": "Stated: a growing network of canals and railroads."
   },
   "rule": "For NOT/EXCEPT, find the list in the passage and eliminate the three options that match; the answer is the one left over.",
   "trap": {
    "bad": "Transportation routes expanded",
    "badNote": "Canals and railroads are not the word transportation, so it is easy to miss the match.",
    "good": "The government paid native authors",
    "goodNote": "Payment to authors is discussed only in paragraph 1, and never by the government."
   }
  },
  "passage": "R05-P5",
  "highlight": null
 },
 {
  "id": "R05-P5-06",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Reference",
  "question": "The word \"Their\" in the phrase \"Their achievements\" in paragraph 3 refers to",
  "options": [
   "Stowe and her readers",
   "the nation's publishers",
   "the reviewers of Moby-Dick",
   "Hawthorne and Melville"
  ],
  "answer": 3,
  "explanation": "The sentence before says Hawthorne and Melville produced remarkable works, and those works are the achievements that contemporaries did not fully appreciate.",
  "ex": {
   "hint": "Their achievements → the people who just produced works of depth",
   "evidence": "In the same years, Nathaniel Hawthorne and Herman Melville produced works of remarkable psychological and philosophical depth. Their achievements, however, were not uniformly appreciated by contemporaries",
   "keys": [
    "Nathaniel Hawthorne and Herman Melville",
    "Their achievements"
   ],
   "check": "Look at the sentence just before the pronoun for a plural subject that produced something.",
   "why": "The sentence before says Hawthorne and Melville produced remarkable works, and those works are the achievements that contemporaries did not fully appreciate.",
   "ws": [
    [
     "however",
     "contrast: great works, yet not appreciated"
    ]
   ],
   "others": {
    "0": "Stowe is discussed in an earlier sentence, and her book was a great success, not unappreciated.",
    "1": "Publishers are not mentioned in paragraph 3.",
    "2": "The reviewers are the ones who failed to appreciate the achievements, not the ones who made them."
   },
   "rule": "A pronoun usually refers to the nearest earlier noun that agrees in number and makes sense in the sentence.",
   "trap": {
    "bad": "the reviewers of Moby-Dick",
    "badNote": "Reviewers are plural and in the same sentence.",
    "good": "Hawthorne and Melville",
    "goodNote": "Only the writers can have achievements that others judge."
   }
  },
  "passage": "R05-P5",
  "highlight": "Their achievements"
 },
 {
  "id": "R05-P5-07",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that the reputation of Moby-Dick",
  "options": [
   "was established at once by enthusiastic critics",
   "grew long after the novel first appeared",
   "suffered because of the success of Stowe's novel",
   "depended mainly on its sales to young readers"
  ],
  "answer": 1,
  "explanation": "The novel appeared in the nineteenth century and puzzled reviewers; it was praised as a masterpiece mainly in the twentieth century, so its reputation grew much later.",
  "ex": {
   "hint": "puzzled reviewers then + masterpiece in the twentieth century → reputation rose later",
   "evidence": "Melville's Moby-Dick puzzled most reviewers, and its reputation as a masterpiece was largely a twentieth-century development",
   "keys": [
    "puzzled most reviewers",
    "a twentieth-century development"
   ],
   "check": "Compare how the book was received at first with when it was called a masterpiece.",
   "why": "The novel appeared in the nineteenth century and puzzled reviewers; it was praised as a masterpiece mainly in the twentieth century, so its reputation grew much later.",
   "ws": [
    [
     "not uniformly appreciated by contemporaries",
     "first reaction was mixed"
    ],
    [
     "twentieth-century",
     "later time"
    ]
   ],
   "others": {
    "0": "This reverses the passage: most reviewers were puzzled by it.",
    "2": "No link is made between Stowe's success and Melville's reputation.",
    "3": "Young readers are mentioned only in paragraph 1, about criticism of fiction."
   },
   "rule": "An inference must follow from the stated facts; choose the option the passage makes true, not one it only mentions nearby.",
   "trap": {
    "bad": "It suffered because of Stowe's success",
    "badNote": "Stowe's bestseller is in the same paragraph, so a connection seems likely.",
    "good": "It grew long after the novel appeared",
    "goodNote": "Then puzzled, later a masterpiece."
   }
  },
  "passage": "R05-P5",
  "highlight": null
 },
 {
  "id": "R05-P5-08",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Organization & location",
  "question": "In which paragraph does the author explain how books came to reach readers outside the major cities?",
  "options": [
   "Paragraph 1",
   "Paragraph 2",
   "Paragraph 3",
   "Paragraph 4"
  ],
  "answer": 1,
  "explanation": "Paragraph 2 says canals and railroads let publishers send books far beyond the coastal cities.",
  "ex": {
   "hint": "canals and railroads + far beyond the coastal cities → paragraph 2",
   "evidence": "a growing network of canals and railroads allowed publishers to distribute their goods far beyond the coastal cities",
   "keys": [
    "canals and railroads",
    "far beyond the coastal cities"
   ],
   "check": "Scan for words about transport and distribution, such as railroads or distribute.",
   "why": "Paragraph 2 says canals and railroads let publishers send books far beyond the coastal cities.",
   "ws": [
    [
     "distribute",
     "how goods reach buyers"
    ]
   ],
   "others": {
    "0": "Paragraph 1 is about attitudes toward fiction and copyright, not distribution.",
    "2": "Paragraph 3 is about sales and the reception of mid-century novels.",
    "3": "Paragraph 4 is about realism and the later copyright change."
   },
   "rule": "For a location question, turn the question into key words and scan each paragraph for them or their synonyms.",
   "trap": {
    "bad": "Paragraph 3",
    "badNote": "Stowe's book sold in huge numbers, which sounds like reaching many readers.",
    "good": "Paragraph 2",
    "goodNote": "Only paragraph 2 explains how books were moved to distant places."
   }
  },
  "passage": "R05-P5",
  "highlight": null
 },
 {
  "id": "R05-P5-09",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 4 that, before Adventures of Huckleberry Finn,",
  "options": [
   "Twain had written only romances about the frontier",
   "Howells had criticized the use of informal speech",
   "vernacular speech was common in most serious novels",
   "informal speech was not widely thought suitable for serious fiction"
  ],
  "answer": 3,
  "explanation": "To say Twain demonstrated that a boy's vernacular could carry a serious novel implies this had not been generally accepted before.",
  "ex": {
   "hint": "demonstrated that ... could carry a serious novel → people had doubted it before",
   "evidence": "Mark Twain, in Adventures of Huckleberry Finn, demonstrated that the vernacular speech of an uneducated boy could carry a serious novel",
   "keys": [
    "demonstrated that",
    "could carry a serious novel"
   ],
   "check": "Ask why the author says Twain demonstrated something: what was being proved?",
   "why": "To say Twain demonstrated that a boy's vernacular could carry a serious novel implies this had not been generally accepted before.",
   "ws": [
    [
     "demonstrated",
     "proves something that was in doubt"
    ],
    [
     "vernacular",
     "everyday, informal speech"
    ]
   ],
   "others": {
    "0": "The passage says nothing about Twain's earlier books.",
    "1": "Howells is described as a champion of realism; no criticism of informal speech is mentioned.",
    "2": "This contradicts the implication that Twain proved something new."
   },
   "rule": "Words like demonstrated, proved or showed that often imply that the opposite was believed before.",
   "trap": {
    "bad": "vernacular speech was common in serious novels",
    "badNote": "It repeats the passage's key words vernacular and serious novel.",
    "good": "informal speech was not thought suitable",
    "goodNote": "Something common does not need to be demonstrated."
   }
  },
  "passage": "R05-P5",
  "highlight": null
 },
 {
  "id": "R05-P5-10",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention the extension of copyright protection to foreign authors in paragraph 4?",
  "options": [
   "To stress that American novels had flourished before free reprints stopped competing with them",
   "To explain why Twain's novel sold more copies than James's novels did",
   "To suggest that realism began as a protest against British law",
   "To show that the new law ruined most American publishers"
  ],
  "answer": 0,
  "explanation": "The author mentions the law to show that the problem from paragraph 1 ended only late, after American novelists had already built a national literature despite it.",
  "ex": {
   "hint": "no longer competing against free reprints—yet ... already established → success came before the law",
   "evidence": "American novelists were no longer competing against free reprints—yet by then they had already established a distinctly national literature",
   "keys": [
    "no longer competing against free reprints",
    "already established"
   ],
   "check": "Connect this sentence to paragraph 1, where free reprints made American writers expensive to publish.",
   "why": "The author mentions the law to show that the problem from paragraph 1 ended only late, after American novelists had already built a national literature despite it.",
   "ws": [
    [
     "yet",
     "contrast: the help came late"
    ],
    [
     "by then ... already",
     "the success came before the change"
    ]
   ],
   "others": {
    "1": "Sales of Twain's and James's books are never compared.",
    "2": "Realism is described as a move away from romance, not a protest against any law.",
    "3": "Nothing is said about the law harming publishers."
   },
   "rule": "For an author's purpose question, ask how the detail connects to the main point, often to an idea earlier in the passage.",
   "trap": {
    "bad": "Realism began as a protest against British law",
    "badNote": "Realism and copyright are in the same paragraph.",
    "good": "Success came before free reprints stopped",
    "goodNote": "Yet and already show the order of events."
   }
  },
  "passage": "R05-P5",
  "highlight": null
 },
 {
  "id": "R06-P1-01",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "How the first department stores changed the way people shopped",
   "The life and career of the founder of the Bon Marché",
   "The growth of newspaper advertising in large cities",
   "The reasons small shops disappeared from city centers"
  ],
  "answer": 0,
  "explanation": "Paragraph 1 states the topic, and the rest of the passage describes the early department stores and the new shopping habits they created.",
  "ex": {
   "hint": "Main idea → old shops (P1), first stores (P2), new practices (P3), causes and effects (P4)",
   "evidence": "The department store, which appeared in Europe and the United States in the mid-1800s, changed these habits and helped create the modern idea of shopping.",
   "keys": [
    "changed these habits",
    "helped create the modern idea of shopping"
   ],
   "check": "Read the last sentence of paragraph 1, then check that your choice fits all four paragraphs.",
   "why": "Paragraph 1 states the topic, and the rest of the passage describes the early department stores and the new shopping habits they created.",
   "ws": [
    [
     "changed these habits",
     "announces the topic: how shopping changed"
    ],
    [
     "The new stores also introduced practices",
     "continues the same topic with new details"
    ]
   ],
   "others": {
    "1": "Boucicaut is named only once in paragraph 2; his life and career are not described. Too narrow.",
    "2": "Newspaper advertisements appear in one sentence of paragraph 4. Too narrow.",
    "3": "The passage never says that small shops disappeared; it only describes how shopping was done before department stores."
   },
   "rule": "The main idea covers the whole passage, not one detail. Test each option against every paragraph.",
   "trap": {
    "bad": "The founder of the Bon Marché",
    "badNote": "A famous store and a personal name stand out in paragraph 2.",
    "good": "How department stores changed shopping",
    "goodNote": "Every paragraph adds to this one idea."
   }
  },
  "passage": "R06-P1",
  "highlight": null
 },
 {
  "id": "R06-P1-02",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, what did owners of small shops expect from people who entered their shops?",
  "options": [
   "They would ask for a fixed price.",
   "They would return unwanted goods.",
   "They would visit other merchants first.",
   "They would buy something before leaving."
  ],
  "answer": 3,
  "explanation": "The passage says shopkeepers expected visitors to buy something once they walked in, which is why just looking was uncommon.",
  "ex": {
   "hint": "\"expected visitors to buy something\" → entering meant buying",
   "evidence": "Shopkeepers also expected visitors to buy something once they walked in, so simply looking around was uncommon.",
   "keys": [
    "expected visitors to buy something"
   ],
   "check": "Find the word \"expected\" in paragraph 1 and read what follows it.",
   "why": "The passage says shopkeepers expected visitors to buy something once they walked in, which is why just looking was uncommon.",
   "ws": [
    [
     "expected visitors",
     "points straight to what shopkeepers wanted"
    ],
    [
     "so simply looking around was uncommon",
     "result that confirms the expectation"
    ]
   ],
   "others": {
    "0": "Fixed prices came with department stores (paragraph 3); in small shops prices were settled through bargaining.",
    "1": "Returning goods is a department store practice described in paragraph 3, not something small shops expected.",
    "2": "Visiting three merchants is what a customer might have to do, not what shopkeepers expected."
   },
   "rule": "For stated detail questions, find the key word from the question in the passage and read that sentence carefully.",
   "trap": {
    "bad": "They would return unwanted goods.",
    "badNote": "Returns are mentioned in the passage, but for a different kind of store.",
    "good": "They would buy something.",
    "goodNote": "Paragraph 1 says so directly."
   }
  },
  "passage": "R06-P1",
  "highlight": null
 },
 {
  "id": "R06-P1-03",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"modest\" in paragraph 2 is closest in meaning to",
  "options": [
   "shy",
   "costly",
   "small",
   "honest"
  ],
  "answer": 2,
  "explanation": "The shop grew into an enormous store, so at first it was small; here \"modest\" means small in size.",
  "ex": {
   "hint": "\"grew from a modest shop ... into an enormous store\" → modest is the opposite of enormous",
   "evidence": "One of the best-known early examples was the Bon Marché in Paris, which grew from a modest shop selling fabrics into an enormous store under the direction of Aristide Boucicaut.",
   "keys": [
    "grew from a modest shop",
    "into an enormous store"
   ],
   "check": "Look at the contrast \"from ... into an enormous store\" in the same sentence.",
   "why": "The shop grew into an enormous store, so at first it was small; here \"modest\" means small in size.",
   "ws": [
    [
     "grew from",
     "shows a change from one size to another"
    ],
    [
     "into an enormous store",
     "the contrast word tells you the opposite: small"
    ]
   ],
   "others": {
    "0": "\"Shy\" describes a person's manner; a shop cannot be shy.",
    "1": "\"Costly\" means expensive; nothing in the sentence is about price.",
    "3": "\"Honest\" describes character, not the size of a business."
   },
   "rule": "Vocabulary words often have several meanings. Choose the meaning that fits the sentence, and use contrast clues like \"from ... into ...\".",
   "trap": {
    "bad": "shy",
    "badNote": "\"Modest\" often describes a person who is shy or humble.",
    "good": "small",
    "goodNote": "The contrast with \"enormous\" shows the meaning is about size."
   }
  },
  "passage": "R06-P1",
  "highlight": "modest"
 },
 {
  "id": "R06-P1-04",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Reference",
  "question": "The word \"them\" in the phrase \"arranging them\" in paragraph 2 refers to",
  "options": [
   "these stores",
   "many kinds of goods",
   "separate sections",
   "large quantities"
  ],
  "answer": 1,
  "explanation": "The stores arranged the goods in sections; \"arranging many kinds of goods in separate sections\" makes sense.",
  "ex": {
   "hint": "\"gathered many kinds of goods ..., arranging them in separate sections\" → the goods were arranged",
   "evidence": "These stores gathered many kinds of goods under one roof, arranging them in separate sections, or departments, for clothing, furniture, household items, and much more.",
   "keys": [
    "many kinds of goods",
    "arranging them"
   ],
   "check": "Look for the plural noun just before \"arranging them\" and test it in place of the pronoun.",
   "why": "The stores arranged the goods in sections; \"arranging many kinds of goods in separate sections\" makes sense.",
   "ws": [
    [
     "gathered many kinds of goods",
     "the plural noun that \"them\" replaces"
    ]
   ],
   "others": {
    "0": "The stores are the ones doing the arranging, so they cannot also be what is arranged.",
    "2": "The sections are where things are placed; \"arranging sections in separate sections\" makes no sense.",
    "3": "\"Large quantities\" comes in a later sentence and is about buying merchandise."
   },
   "rule": "A pronoun usually refers to a noun that comes before it. Replace the pronoun with each option and check the meaning.",
   "trap": {
    "bad": "these stores",
    "badNote": "It is the subject of the sentence and the first plural noun you see.",
    "good": "many kinds of goods",
    "goodNote": "Only goods can be put into sections."
   }
  },
  "passage": "R06-P1",
  "highlight": "arranging them"
 },
 {
  "id": "R06-P1-05",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention the Bon Marché in paragraph 2?",
  "options": [
   "To argue that Paris had the finest stores in Europe",
   "To give an example of an early department store",
   "To explain why fabric shops were popular in Paris",
   "To show that department stores began in the United States"
  ],
  "answer": 1,
  "explanation": "The author calls the Bon Marché one of the best-known early examples, so it illustrates what an early department store was like.",
  "ex": {
   "hint": "\"One of the best-known early examples was the Bon Marché\" → it is an example",
   "evidence": "One of the best-known early examples was the Bon Marché in Paris,",
   "keys": [
    "One of the best-known early examples"
   ],
   "check": "Read the words just before the name of the store.",
   "why": "The author calls the Bon Marché one of the best-known early examples, so it illustrates what an early department store was like.",
   "ws": [
    [
     "early examples",
     "signals an illustration of the general idea"
    ]
   ],
   "others": {
    "0": "The author does not compare stores in Paris with other stores or call any of them the finest.",
    "2": "The store began as a fabric shop, but the author does not explain why fabric shops were popular.",
    "3": "The Bon Marché was in Paris, and paragraph 1 says the stores appeared in both Europe and the United States."
   },
   "rule": "For author's purpose questions, ask what job the detail does in the paragraph: example, contrast, cause, or evidence.",
   "trap": {
    "bad": "Fabric shops in Paris",
    "badNote": "\"Shop selling fabrics\" is in the same sentence.",
    "good": "An example of an early store",
    "goodNote": "The word \"examples\" tells you its role."
   }
  },
  "passage": "R06-P1",
  "highlight": null
 },
 {
  "id": "R06-P1-06",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"obligation\" in paragraph 3 is closest in meaning to",
  "options": [
   "requirement",
   "desire",
   "permission",
   "chance"
  ],
  "answer": 0,
  "explanation": "In the new stores, shoppers could look around and were not required to buy, so \"obligation\" means requirement.",
  "ex": {
   "hint": "\"welcome to ... browse without any obligation to buy\" → no one had to buy",
   "evidence": "Shoppers were welcome to enter and browse without any obligation to buy, and many stores allowed unwanted goods to be returned.",
   "keys": [
    "without any obligation to buy"
   ],
   "check": "Compare this sentence with paragraph 1, where shopkeepers expected visitors to buy something.",
   "why": "In the new stores, shoppers could look around and were not required to buy, so \"obligation\" means requirement.",
   "ws": [
    [
     "were welcome to enter and browse",
     "tells you shoppers were free, not forced"
    ],
    [
     "expected visitors to buy something",
     "the old rule that the new stores removed"
    ]
   ],
   "others": {
    "1": "\"Without any desire to buy\" changes the meaning; the point is about what was required, not what shoppers wanted.",
    "2": "\"Without any permission to buy\" would mean shoppers were not allowed to buy, which is the opposite of the idea.",
    "3": "\"Without any chance to buy\" would mean buying was impossible, which does not fit a store."
   },
   "rule": "Replace the word with each option and keep the one that fits the logic of the whole sentence and paragraph.",
   "trap": {
    "bad": "permission",
    "badNote": "Both words are about rules, so they feel close.",
    "good": "requirement",
    "goodNote": "An obligation is something you must do, not something you are allowed to do."
   }
  },
  "passage": "R06-P1",
  "highlight": "obligation"
 },
 {
  "id": "R06-P1-07",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as something department stores offered their customers?",
  "options": [
   "Prices marked on tags",
   "The return of unwanted goods",
   "Places to eat and read",
   "Delivery of purchases to their homes"
  ],
  "answer": 3,
  "explanation": "Paragraph 3 mentions price tags, returns, and restaurants and reading rooms, but it never says that stores delivered goods to customers' homes.",
  "ex": {
   "hint": "Check each option in paragraph 3; delivery is never mentioned",
   "evidence": "Each item carried a fixed price marked on a tag, so bargaining was no longer necessary. Shoppers were welcome to enter and browse without any obligation to buy, and many stores allowed unwanted goods to be returned. To attract crowds, owners installed large glass display windows and built grand interiors with wide staircases and, later, elevators. Some stores even offered restaurants, reading rooms, and restrooms,",
   "keys": [
    "a fixed price marked on a tag",
    "unwanted goods to be returned",
    "restaurants, reading rooms"
   ],
   "check": "Find each option in paragraph 3 and cross out the ones you find.",
   "why": "Paragraph 3 mentions price tags, returns, and restaurants and reading rooms, but it never says that stores delivered goods to customers' homes.",
   "ws": [
    [
     "many stores allowed unwanted goods to be returned",
     "option B is stated"
    ],
    [
     "restaurants, reading rooms",
     "option C is stated"
    ]
   ],
   "others": {
    "0": "Stated: \"Each item carried a fixed price marked on a tag.\"",
    "1": "Stated: \"many stores allowed unwanted goods to be returned.\"",
    "2": "Stated: \"Some stores even offered restaurants, reading rooms, and restrooms.\""
   },
   "rule": "In NOT/EXCEPT questions, three options are in the passage. Find and cross them out; the one left is the answer.",
   "trap": {
    "bad": "Prices marked on tags",
    "badNote": "Readers remember that prices used to be bargained and think tags were not offered.",
    "good": "Home delivery",
    "goodNote": "It is the only option that never appears in the passage."
   }
  },
  "passage": "R06-P1",
  "highlight": null
 },
 {
  "id": "R06-P1-08",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Inference",
  "question": "It can be inferred from the passage that before department stores appeared, two customers buying the same item in a shop",
  "options": [
   "usually paid the price shown on a tag",
   "had to order the item from another city",
   "received a discount for buying in large quantities",
   "might have paid different amounts for it"
  ],
  "answer": 3,
  "explanation": "If each price was agreed through bargaining, the result depended on the customer, so two people could pay different amounts for the same item.",
  "ex": {
   "hint": "Prices were \"settled through bargaining\" → each customer could get a different price",
   "evidence": "A customer who needed cloth, gloves, and a hat might have to visit three different merchants, and in each shop the price was usually settled through bargaining.",
   "keys": [
    "the price was usually settled through bargaining"
   ],
   "check": "Find how prices were set in the old shops in paragraph 1.",
   "why": "If each price was agreed through bargaining, the result depended on the customer, so two people could pay different amounts for the same item.",
   "ws": [
    [
     "settled through bargaining",
     "price was agreed person by person, not fixed"
    ],
    [
     "a fixed price marked on a tag",
     "the later system, which made prices the same for everyone"
    ]
   ],
   "others": {
    "0": "Price tags came with department stores; before them, prices were bargained.",
    "1": "Nothing suggests that items had to be ordered from another city.",
    "2": "Buying in large quantities is what department stores did (paragraph 2), not something customers did for a discount."
   },
   "rule": "An inference is not stated directly, but it must follow logically from what the passage says. Reject options that add new information.",
   "trap": {
    "bad": "paid the price shown on a tag",
    "badNote": "Price tags are mentioned in the passage, but for the later stores.",
    "good": "might have paid different amounts",
    "goodNote": "Bargaining means the price changed from customer to customer."
   }
  },
  "passage": "R06-P1",
  "highlight": null
 },
 {
  "id": "R06-P1-09",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Organization & location",
  "question": "Where in the passage does the author explain how department stores were able to keep their prices low?",
  "options": [
   "Paragraph 1",
   "Paragraph 2",
   "Paragraph 3",
   "Paragraph 4"
  ],
  "answer": 1,
  "explanation": "The last sentence of paragraph 2 gives the reason: buying in large quantities let the stores sell at lower prices and still make a profit.",
  "ex": {
   "hint": "\"bought merchandise in large quantities ... sell it at lower prices\" → paragraph 2",
   "evidence": "Because they bought merchandise in large quantities, they could sell it at lower prices and still earn a profit through a high volume of sales.",
   "keys": [
    "in large quantities",
    "lower prices"
   ],
   "check": "Scan for words about low prices and a reason word such as \"Because.\"",
   "why": "The last sentence of paragraph 2 gives the reason: buying in large quantities let the stores sell at lower prices and still make a profit.",
   "ws": [
    [
     "Because they bought",
     "signals the cause"
    ],
    [
     "lower prices",
     "matches the idea in the question"
    ]
   ],
   "others": {
    "0": "Paragraph 1 says prices in small shops were bargained, but it does not explain low prices.",
    "2": "Paragraph 3 says prices were fixed, not why they were low.",
    "3": "Paragraph 4 is about transportation, advertising, and effects on city life."
   },
   "rule": "For location questions, turn the question into key words (here: low prices + reason) and scan each paragraph for them.",
   "trap": {
    "bad": "Paragraph 3",
    "badNote": "It talks about prices on tags, so it seems to be about prices.",
    "good": "Paragraph 2",
    "goodNote": "Only it explains why prices were low."
   }
  },
  "passage": "R06-P1",
  "highlight": null
 },
 {
  "id": "R06-P1-10",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention railways and streetcars in paragraph 4?",
  "options": [
   "To explain why the stores were built beside train stations",
   "To contrast shoppers in the city with shoppers in the country",
   "To show how people from farther away could reach the stores",
   "To describe how large amounts of goods were shipped to the stores"
  ],
  "answer": 2,
  "explanation": "The paragraph lists developments that the stores depended on, and railways and streetcars are mentioned because they brought shoppers from distant places to the stores.",
  "ex": {
   "hint": "\"carried shoppers from distant neighborhoods\" → transport brought customers",
   "evidence": "Railways and streetcars carried shoppers from distant neighborhoods and nearby towns, while newspapers printed advertisements that announced sales and new arrivals.",
   "keys": [
    "carried shoppers from distant neighborhoods"
   ],
   "check": "Read the first sentence of paragraph 4 to see what point the example supports.",
   "why": "The paragraph lists developments that the stores depended on, and railways and streetcars are mentioned because they brought shoppers from distant places to the stores.",
   "ws": [
    [
     "depended on other developments",
     "the topic that the example supports"
    ],
    [
     "carried shoppers",
     "shows what the railways did for the stores"
    ]
   ],
   "others": {
    "0": "The passage never says where the stores were built.",
    "1": "Towns are mentioned only as places shoppers came from; city and country shoppers are not compared.",
    "3": "The railways are said to carry shoppers, not goods."
   },
   "rule": "To find the author's purpose for a detail, connect it to the main point of its paragraph, usually in the first sentence.",
   "trap": {
    "bad": "Goods shipped to the stores",
    "badNote": "Railways are often linked with moving goods, and the stores bought in large quantities.",
    "good": "Shoppers reaching the stores",
    "goodNote": "The sentence says the railways \"carried shoppers.\""
   }
  },
  "passage": "R06-P1",
  "highlight": null
 },
 {
  "id": "R06-P2-01",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "Why barter is still common in small communities today",
   "The role of Chinese dynasties in the growth of world trade",
   "The method the Lydians used to make the first coins",
   "How forms of money developed from barter to coins and paper notes"
  ],
  "answer": 3,
  "explanation": "Each paragraph describes the next stage in the history of money, from barter through commodity money and coins to paper notes, so the passage as a whole traces how money developed.",
  "ex": {
   "hint": "Barter (P1) → commodity money (P2) → coins (P3) → paper money (P4) → the history of money's forms",
   "evidence": "Long before money existed, people obtained the goods they needed through barter",
   "keys": [
    "Long before money existed"
   ],
   "check": "Read the first sentence of each paragraph and find the idea that links all four.",
   "why": "Each paragraph describes the next stage in the history of money, from barter through commodity money and coins to paper notes, so the passage as a whole traces how money developed.",
   "ws": [
    [
     "Long before money existed",
     "the story starts at the very beginning"
    ],
    [
     "appeared later",
     "the passage moves forward in time, stage by stage"
    ]
   ],
   "others": {
    "0": "The passage describes barter only as an early stage that was replaced; it says nothing about barter today.",
    "1": "China appears only in paragraph 4, and the topic there is paper money, not world trade in general.",
    "2": "The Lydian coins are one detail of paragraph 3, so this answer is too narrow."
   },
   "rule": "A main idea answer must cover every paragraph; an option that fits only one paragraph is too narrow.",
   "trap": {
    "bad": "The method the Lydians used to make the first coins",
    "badNote": "It is a memorable, specific detail in the middle of the passage.",
    "good": "How forms of money developed from barter to coins and paper notes",
    "goodNote": "Only this option includes all four stages the paragraphs describe."
   }
  },
  "passage": "R06-P2",
  "highlight": null
 },
 {
  "id": "R06-P2-02",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, what was the main weakness of barter?",
  "options": [
   "It could be used only for trading food.",
   "A trade required each person to want what the other offered.",
   "Neighbors in small communities did not trust one another.",
   "Economists did not approve of it."
  ],
  "answer": 1,
  "explanation": "The passage explains barter's weakness as the double coincidence of wants: a trade happened only when each person wanted exactly what the other had.",
  "ex": {
   "hint": "\"a serious weakness\" → the double coincidence of wants → both sides must want what the other has",
   "evidence": "a trade could take place only if each person happened to want exactly what the other had to offer",
   "keys": [
    "only if each person happened to want exactly what the other had to offer"
   ],
   "check": "Find the words \"serious weakness\" in paragraph 1 and read the sentence that follows.",
   "why": "The passage explains barter's weakness as the double coincidence of wants: a trade happened only when each person wanted exactly what the other had.",
   "ws": [
    [
     "serious weakness",
     "the answer is explained right after this"
    ],
    [
     "only if",
     "states the condition that made barter difficult"
    ]
   ],
   "others": {
    "0": "Barter included pottery, furs and tools, not just food.",
    "2": "The passage says barter worked well where neighbors knew one another; it does not say they lacked trust.",
    "3": "Economists only give the problem a name; the passage does not say they disapproved of barter."
   },
   "rule": "For a stated detail question, find the key words of the question in the passage and choose the option that restates that sentence.",
   "trap": {
    "bad": "Neighbors in small communities did not trust one another.",
    "badNote": "It repeats the words \"small communities\" and \"neighbors\" from the passage.",
    "good": "Each person had to want what the other offered.",
    "goodNote": "This restates the \"double coincidence of wants\"."
   }
  },
  "passage": "R06-P2",
  "highlight": null
 },
 {
  "id": "R06-P2-03",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"perishable\" in paragraph 2 is closest in meaning to",
  "options": [
   "heavy",
   "valuable",
   "common",
   "likely to spoil"
  ],
  "answer": 3,
  "explanation": "\"Perishable\" describes things that decay or go bad over time, which is a real problem for money made of grain or animals.",
  "ex": {
   "hint": "Grain and cattle cannot be kept forever → \"perishable\" = likely to spoil",
   "evidence": "Such items were useful, but they were often bulky, perishable, or hard to divide into smaller amounts.",
   "keys": [
    "but",
    "perishable"
   ],
   "check": "Notice that \"perishable\" is in a list of problems, after \"but\", and think about goods like grain and cattle.",
   "why": "\"Perishable\" describes things that decay or go bad over time, which is a real problem for money made of grain or animals.",
   "ws": [
    [
     "but they were often",
     "a list of disadvantages follows"
    ],
    [
     "Cattle, salt, grain, and shells",
     "some of these, such as grain and cattle, can spoil or die, which explains the word"
    ]
   ],
   "others": {
    "0": "\"Heavy\" is close to \"bulky\", the word just before it, but \"perishable\" names a different problem.",
    "1": "The word is in a list of drawbacks after \"but\", so it cannot be a positive quality such as \"valuable\".",
    "2": "Being common is not a problem listed here, and the word has nothing to do with how often the goods are found."
   },
   "rule": "When a word sits in a list after \"but\", it names a drawback; check that your choice is a drawback that fits the goods described.",
   "trap": {
    "bad": "heavy",
    "badNote": "It is suggested by the neighboring word \"bulky\".",
    "good": "likely to spoil",
    "goodNote": "Grain and cattle do not last, which is the meaning of \"perishable\"."
   }
  },
  "passage": "R06-P2",
  "highlight": "perishable"
 },
 {
  "id": "R06-P2-04",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as an item that served as commodity money?",
  "options": [
   "Salt",
   "Furs",
   "Cattle",
   "Shells"
  ],
  "answer": 1,
  "explanation": "Furs are mentioned only in paragraph 1, as something a hunter might trade in a barter exchange, not as commodity money.",
  "ex": {
   "hint": "Commodity money list = cattle, salt, grain, shells; furs appear only in the barter example",
   "evidence": "Cattle, salt, grain, and shells all served this purpose in different parts of the world.",
   "keys": [
    "Cattle, salt, grain, and shells"
   ],
   "check": "Find the list of commodity money in paragraph 2 and cross out each option that appears in it.",
   "why": "Furs are mentioned only in paragraph 1, as something a hunter might trade in a barter exchange, not as commodity money.",
   "ws": [
    [
     "served this purpose",
     "introduces the items used as commodity money"
    ],
    [
     "a hunter might offer furs",
     "furs belong to the barter example, not the money list"
    ]
   ],
   "others": {
    "0": "Salt is named in the list of commodity money in paragraph 2.",
    "2": "Cattle are the first item in that list.",
    "3": "Shells are in the list, and cowrie shells are given as an example."
   },
   "rule": "For NOT/EXCEPT questions, check every option against the passage; a word that appears elsewhere in a different role is still the answer.",
   "trap": {
    "bad": "Salt",
    "badNote": "Test-takers who do not check the list may pick any option that sounds unusual as money.",
    "good": "Furs",
    "goodNote": "Furs appear in the passage, but only as a barter good in paragraph 1."
   }
  },
  "passage": "R06-P2",
  "highlight": null
 },
 {
  "id": "R06-P2-05",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Reference",
  "question": "The word \"they\" in the phrase \"they had to be weighed\" in paragraph 3 refers to",
  "options": [
   "pieces of gold, silver, and copper",
   "the first true coins",
   "buyers",
   "many of these problems"
  ],
  "answer": 0,
  "explanation": "The subject of the sentence is \"Pieces of gold, silver, and copper\"; these pieces were easy to carry, yet they had to be weighed whenever something was sold.",
  "ex": {
   "hint": "What had to be weighed before coins existed? → the pieces of metal",
   "evidence": "Pieces of gold, silver, and copper were durable and could be carried easily, yet for a long time they had to be weighed at every sale.",
   "keys": [
    "Pieces of gold, silver, and copper",
    "they had to be weighed"
   ],
   "check": "Look for the plural noun in the same sentence that could be weighed.",
   "why": "The subject of the sentence is \"Pieces of gold, silver, and copper\"; these pieces were easy to carry, yet they had to be weighed whenever something was sold.",
   "ws": [
    [
     "yet",
     "the same subject continues after the contrast"
    ],
    [
     "weighed",
     "only a physical object such as metal can be weighed"
    ]
   ],
   "others": {
    "1": "The first true coins come in the next sentence and were stamped so that they did not need weighing.",
    "2": "Buyers are mentioned later and are the people who used scales, not the things weighed.",
    "3": "Problems cannot be weighed; this phrase is from the sentence before."
   },
   "rule": "A pronoun usually refers to the nearest earlier noun that agrees in number and makes sense in the sentence.",
   "trap": {
    "bad": "the first true coins",
    "badNote": "Coins are metal too, and they appear right after the pronoun.",
    "good": "pieces of gold, silver, and copper",
    "goodNote": "The weighing happened before coins existed; the stamp ended it."
   }
  },
  "passage": "R06-P2",
  "highlight": "they had to be weighed"
 },
 {
  "id": "R06-P2-06",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that the mark stamped on the first coins was important because it",
  "options": [
   "let people trust a coin's value without checking it themselves",
   "showed the name of the worker who made each coin",
   "made the coins stronger and harder to break",
   "allowed the coins to be used only inside Lydia"
  ],
  "answer": 0,
  "explanation": "Because the ruler guaranteed each coin's weight and purity, buyers no longer had to weigh the metal, which means they could accept the coin's value on trust.",
  "ex": {
   "hint": "Ruler guaranteed weight and purity → no scales needed → people could trust the coin as it was",
   "evidence": "were stamped with a mark showing that the ruler guaranteed their weight and purity. Because buyers no longer needed scales, trade became faster",
   "keys": [
    "the ruler guaranteed their weight and purity",
    "no longer needed scales"
   ],
   "check": "Connect what the mark showed with the result in the next sentence.",
   "why": "Because the ruler guaranteed each coin's weight and purity, buyers no longer had to weigh the metal, which means they could accept the coin's value on trust.",
   "ws": [
    [
     "guaranteed",
     "someone else has already checked, so users can rely on it"
    ],
    [
     "Because buyers no longer needed scales",
     "the result of the mark"
    ]
   ],
   "others": {
    "1": "The mark showed the ruler's guarantee; the passage says nothing about the names of workers.",
    "2": "Metal was already durable; the mark was about weight and purity, not strength.",
    "3": "The passage says the idea of coinage spread to Greece, Persia and beyond, so coins were not limited to Lydia."
   },
   "rule": "An inference must follow from what the passage states; link a cause and its result instead of adding outside details.",
   "trap": {
    "bad": "made the coins stronger and harder to break",
    "badNote": "The word \"durable\" appears just before, in the same paragraph.",
    "good": "let people trust a coin's value without checking it",
    "goodNote": "The guarantee replaced the scales."
   }
  },
  "passage": "R06-P2",
  "highlight": null
 },
 {
  "id": "R06-P2-07",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"issuing\" in paragraph 4 is closest in meaning to",
  "options": [
   "collecting",
   "questioning",
   "putting out",
   "hiding"
  ],
  "answer": 2,
  "explanation": "To issue money is to produce it and put it into circulation; the government took over this role from private agents.",
  "ex": {
   "hint": "The government began \"issuing printed notes\" → producing and putting them into use",
   "evidence": "In the early eleventh century, under the Song dynasty, the government itself began issuing printed notes.",
   "keys": [
    "the government itself began issuing printed notes"
   ],
   "check": "Ask what a government does with notes it has printed so that people can use them.",
   "why": "To issue money is to produce it and put it into circulation; the government took over this role from private agents.",
   "ws": [
    [
     "the government itself",
     "the government now did what merchants' agents had done"
    ],
    [
     "printed notes",
     "something made and given out for people to use"
    ]
   ],
   "others": {
    "0": "Collecting means taking in; a government that prints notes gives them out.",
    "1": "Questioning would mean doubting the notes, the opposite of supplying them.",
    "3": "Hiding makes no sense for money meant to be used in trade."
   },
   "rule": "Replace the word with each option; only the one that keeps the sentence's meaning and logic is correct.",
   "trap": {
    "bad": "collecting",
    "badNote": "Governments also collect money as taxes, so it sounds familiar.",
    "good": "putting out",
    "goodNote": "The notes were printed to be given out and used."
   }
  },
  "passage": "R06-P2",
  "highlight": "issuing"
 },
 {
  "id": "R06-P2-08",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention Marco Polo in paragraph 4?",
  "options": [
   "To explain how paper money first reached Venice",
   "To argue that Chinese paper notes had no real value",
   "To show that paper money was unfamiliar to Europeans at that time",
   "To suggest that Europeans used paper money before the Chinese did"
  ],
  "answer": 2,
  "explanation": "Europeans could hardly believe his report, which shows that paper money was still strange to them while China had used it for centuries.",
  "ex": {
   "hint": "Europeans \"found his account hard to believe\" → paper money was new to them",
   "evidence": "When the Venetian traveler Marco Polo described the paper currency of China in the thirteenth century, many Europeans found his account hard to believe.",
   "keys": [
    "many Europeans found his account hard to believe"
   ],
   "check": "Look at how Europeans reacted to Marco Polo's description.",
   "why": "Europeans could hardly believe his report, which shows that paper money was still strange to them while China had used it for centuries.",
   "ws": [
    [
     "hard to believe",
     "shows surprise at something unknown"
    ],
    [
     "Yet",
     "the author turns to why the idea still matters"
    ]
   ],
   "others": {
    "0": "The passage says Marco Polo described paper money; it does not say he brought it to Venice.",
    "1": "The author says money can be valuable because people trust it, so the passage does not call the notes worthless.",
    "3": "Paper money appeared in China and surprised Europeans, so Europe did not use it first."
   },
   "rule": "For author's purpose, ask what point the detail supports in its paragraph, not just what the detail says.",
   "trap": {
    "bad": "To explain how paper money first reached Venice",
    "badNote": "Marco Polo is described as Venetian, so readers connect him to Venice.",
    "good": "To show that paper money was unfamiliar to Europeans",
    "goodNote": "The reaction \"hard to believe\" is the point."
   }
  },
  "passage": "R06-P2",
  "highlight": null
 },
 {
  "id": "R06-P2-09",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Tone & attitude",
  "question": "The author's tone in the passage can best be described as",
  "options": [
   "critical",
   "humorous",
   "nostalgic",
   "informative"
  ],
  "answer": 3,
  "explanation": "The author explains terms, gives examples and describes stages of history in a neutral way, the style of a textbook that informs readers.",
  "ex": {
   "hint": "Definitions, examples, places and dates, no judgment → informative",
   "evidence": "Economists call it the problem of the \"double coincidence of wants\"",
   "keys": [
    "Economists call it"
   ],
   "check": "Notice the kind of language the author uses: definitions, examples and historical facts.",
   "why": "The author explains terms, gives examples and describes stages of history in a neutral way, the style of a textbook that informs readers.",
   "ws": [
    [
     "for example",
     "the author explains with examples"
    ],
    [
     "that is,",
     "the author defines a term for the reader"
    ]
   ],
   "others": {
    "0": "The author points out weaknesses of barter but does not attack anyone or any idea.",
    "1": "The fisherman example is simple, but the passage does not try to make readers laugh.",
    "2": "The author does not express longing for the past or a wish to return to older forms of money."
   },
   "rule": "In an academic passage full of definitions and facts without personal opinion, the tone is usually informative or objective.",
   "trap": {
    "bad": "critical",
    "badNote": "The passage mentions a \"serious weakness\" and \"problems\", which can sound negative.",
    "good": "informative",
    "goodNote": "Naming weaknesses is part of explaining history, not criticizing."
   }
  },
  "passage": "R06-P2",
  "highlight": null
 },
 {
  "id": "R06-P2-10",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "how trust supports the value of the money people use today",
   "how farmers and potters carried out barter exchanges",
   "the details of Marco Polo's journey to China",
   "the methods the Lydians used to mine gold and silver"
  ],
  "answer": 0,
  "explanation": "The passage ends by linking trust to modern currency, so the next paragraph would most likely explain how trust gives today's money its value.",
  "ex": {
   "hint": "Last sentence: trust \"remains the foundation of modern currency\" → next: trust and modern money",
   "evidence": "Yet the principle he observed, that money can be valuable simply because people trust it, remains the foundation of modern currency.",
   "keys": [
    "money can be valuable simply because people trust it",
    "foundation of modern currency"
   ],
   "check": "Read the last sentence of the passage and ask what topic it opens.",
   "why": "The passage ends by linking trust to modern currency, so the next paragraph would most likely explain how trust gives today's money its value.",
   "ws": [
    [
     "remains",
     "connects the past to the present"
    ],
    [
     "modern currency",
     "the new topic the passage points to"
    ]
   ],
   "others": {
    "1": "Barter was covered in paragraph 1; the passage has already moved past it.",
    "2": "Marco Polo is only a supporting detail; his journey is not the point of the final sentence.",
    "3": "Lydia was discussed in paragraph 3, and the passage never discusses mining."
   },
   "rule": "The following topic usually continues the idea in the passage's final sentence, not an earlier detail.",
   "trap": {
    "bad": "the details of Marco Polo's journey to China",
    "badNote": "Marco Polo is named in the last paragraph, so he seems recent.",
    "good": "how trust supports the value of today's money",
    "goodNote": "The last words point to modern currency."
   }
  },
  "passage": "R06-P2",
  "highlight": null
 },
 {
  "id": "R06-P3-01",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The reasons early automobiles were affordable only for the wealthy",
   "The development of the moving assembly line and its effects",
   "The role of Chicago meatpacking plants in American industry",
   "Ford's decision to raise the wages of its workers in 1914"
  ],
  "answer": 1,
  "explanation": "The passage explains where the moving assembly line came from, how it worked, what it changed and what it cost workers, so only this option covers the whole passage.",
  "ex": {
   "hint": "Cover all four paragraphs → old method (1), how the line worked (2), results (3), costs to workers (4)",
   "evidence": "Few innovations have reshaped industry as thoroughly as the moving assembly line",
   "keys": [
    "reshaped industry",
    "moving assembly line"
   ],
   "check": "Read the first sentence of each paragraph and find the one idea that ties them together.",
   "why": "The passage explains where the moving assembly line came from, how it worked, what it changed and what it cost workers, so only this option covers the whole passage.",
   "ws": [
    [
     "Few innovations have reshaped industry",
     "the opening sentence names the topic: the assembly line as a major innovation"
    ],
    [
     "The consequences were dramatic",
     "paragraph 3 turns to the effects of the line"
    ]
   ],
   "others": {
    "0": "Costly early cars are only the background in paragraph 1; too narrow.",
    "2": "The meatpacking plants are one example in paragraph 2; too narrow.",
    "3": "The five-dollar wage is one detail in paragraph 4; too narrow."
   },
   "rule": "A main idea answer must fit every paragraph; an option built on one detail or one paragraph is too narrow.",
   "trap": {
    "bad": "Ford's decision to raise wages in 1914",
    "badNote": "It is a memorable detail with a date and a number, so it stands out.",
    "good": "The assembly line and its effects",
    "goodNote": "The wage rise is only one of the effects discussed."
   }
  },
  "passage": "R06-P3",
  "highlight": null
 },
 {
  "id": "R06-P3-02",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"stationary\" in paragraph 1 is closest in meaning to",
  "options": [
   "motionless",
   "portable",
   "metal",
   "unfinished"
  ],
  "answer": 0,
  "explanation": "In the old method the car stayed in one spot while workers came to it, so the frame was motionless, the opposite of the moving line.",
  "ex": {
   "hint": "\"stationary frame\" is contrasted with the later \"moving\" line → not moving",
   "evidence": "teams of skilled workers gathering parts and fitting them together around a stationary frame",
   "keys": [
    "around a stationary frame"
   ],
   "check": "Compare the old method with the new one: in the new one the chassis moves.",
   "why": "In the old method the car stayed in one spot while workers came to it, so the frame was motionless, the opposite of the moving line.",
   "ws": [
    [
     "built in one spot",
     "the car did not move"
    ],
    [
     "moving assembly line",
     "the new method is defined by movement, the old one by its absence"
    ]
   ],
   "others": {
    "1": "Portable means easy to carry, nearly the opposite of staying in one spot.",
    "2": "The material of the frame is not described.",
    "3": "The frame was unfinished while being built, but that is not the meaning of the word."
   },
   "rule": "For vocabulary questions, use the surrounding sentence and any contrast in the passage; replace the word with each option and keep the one that keeps the meaning.",
   "trap": {
    "bad": "unfinished",
    "badNote": "A frame being built is not yet finished, so the option sounds logical.",
    "good": "motionless",
    "goodNote": "\"in one spot\" tells you the word is about not moving."
   }
  },
  "passage": "R06-P3",
  "highlight": "stationary"
 },
 {
  "id": "R06-P3-03",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention the meatpacking plants of Chicago in paragraph 2?",
  "options": [
   "To argue that factory work was more dangerous in the meat industry",
   "To explain why Ford chose to build its plant in the Midwest",
   "To show that one idea used in the assembly line already existed",
   "To contrast a slow, traditional industry with a modern one"
  ],
  "answer": 2,
  "explanation": "The paragraph begins by saying Ford's engineers did not invent everything, and the meatpacking plants show that moving work past a row of workers was already in use.",
  "ex": {
   "hint": "\"did not invent every element\" + \"already used\" → an example of an earlier idea Ford borrowed",
   "evidence": "Ford's engineers did not invent every element of the new system. Interchangeable parts, machined so precisely that any one could replace another of the same kind, had been developed during the nineteenth century, and the meatpacking plants of Chicago already used overhead trolleys to carry carcasses past a row of butchers.",
   "keys": [
    "did not invent every element",
    "already used overhead trolleys"
   ],
   "check": "Look at the topic sentence of paragraph 2 to see what the example is meant to support.",
   "why": "The paragraph begins by saying Ford's engineers did not invent everything, and the meatpacking plants show that moving work past a row of workers was already in use.",
   "ws": [
    [
     "did not invent every element",
     "the examples that follow are earlier inventions"
    ],
    [
     "already",
     "the practice existed before Ford"
    ]
   ],
   "others": {
    "0": "Danger in meatpacking is never discussed.",
    "1": "The location of Ford's plant is not linked to Chicago in any way.",
    "3": "The meatpacking plants already used a moving system, so they are not presented as slow or traditional."
   },
   "rule": "For author's purpose questions, ask what point the example supports; the answer is usually in the topic sentence just before it.",
   "trap": {
    "bad": "To contrast a slow, traditional industry with a modern one",
    "badNote": "Butchers and carcasses sound old-fashioned next to automobiles.",
    "good": "An earlier idea Ford borrowed",
    "goodNote": "\"already used\" shows similarity, not contrast."
   }
  },
  "passage": "R06-P3",
  "highlight": null
 },
 {
  "id": "R06-P3-04",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"precisely\" in paragraph 2 is closest in meaning to",
  "options": [
   "exactly",
   "rapidly",
   "cheaply",
   "roughly"
  ],
  "answer": 0,
  "explanation": "Parts can replace one another only if they are made to exactly the same measurements, so precisely means exactly.",
  "ex": {
   "hint": "\"so precisely that any one could replace another\" → made to the exact same size",
   "evidence": "machined so precisely that any one could replace another of the same kind",
   "keys": [
    "so precisely that any one could replace another"
   ],
   "check": "Read the result clause after \"so ... that\": what made the parts interchangeable?",
   "why": "Parts can replace one another only if they are made to exactly the same measurements, so precisely means exactly.",
   "ws": [
    [
     "so precisely that",
     "the result clause explains the adverb"
    ],
    [
     "Interchangeable parts",
     "parts that are identical and can be swapped"
    ]
   ],
   "others": {
    "1": "Speed of machining would not make parts interchangeable.",
    "2": "Cost is not the point of the sentence.",
    "3": "Roughly is nearly the opposite; rough parts would not fit in place of one another."
   },
   "rule": "In a \"so + adverb + that\" sentence, the result clause tells you what the adverb must mean.",
   "trap": {
    "bad": "rapidly",
    "badNote": "The passage is about speeding up production, so a speed word feels right.",
    "good": "exactly",
    "goodNote": "Only exact measurements let any part replace another."
   }
  },
  "passage": "R06-P3",
  "highlight": "precisely"
 },
 {
  "id": "R06-P3-05",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Stated detail",
  "question": "According to paragraph 2, what did each worker on the new assembly line do?",
  "options": [
   "Followed one chassis through every stage of the factory",
   "Gathered parts from storerooms for a team of builders",
   "Built a complete engine by hand at a separate bench",
   "Performed one limited task while staying in one place"
  ],
  "answer": 3,
  "explanation": "The passage says each worker stood at a fixed station and did a single, narrowly defined task, which this option restates.",
  "ex": {
   "hint": "\"fixed station\" + \"single, narrowly defined task\" → one job, one place",
   "evidence": "while each worker stood at a fixed station and performed a single, narrowly defined task",
   "keys": [
    "stood at a fixed station",
    "a single, narrowly defined task"
   ],
   "check": "Find the sentence that describes the new arrangement and look for what the worker, not the chassis, did.",
   "why": "The passage says each worker stood at a fixed station and did a single, narrowly defined task, which this option restates.",
   "ws": [
    [
     "In the new arrangement",
     "the sentence describes the new method"
    ],
    [
     "each worker",
     "the detail is about the individual worker"
    ]
   ],
   "others": {
    "0": "It was the chassis that moved through the factory, not the worker.",
    "1": "Gathering parts in teams describes the old method in paragraph 1.",
    "2": "Building a complete engine by hand is not mentioned and goes against the idea of one small task."
   },
   "rule": "For stated detail questions, find the exact sentence and match its meaning, not its words; watch for options that swap who does what.",
   "trap": {
    "bad": "Followed one chassis through every stage",
    "badNote": "The chassis does move through the factory, so the movement idea is familiar.",
    "good": "One limited task in one place",
    "goodNote": "The worker stood at a fixed station; only the chassis moved."
   }
  },
  "passage": "R06-P3",
  "highlight": null
 },
 {
  "id": "R06-P3-06",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: NOT / EXCEPT",
  "question": "According to paragraph 3, all of the following were results of the moving assembly line EXCEPT",
  "options": [
   "a lower price for the Model T",
   "more ordinary families owning cars",
   "the use of the method by other companies",
   "a need for many more factory workers"
  ],
  "answer": 3,
  "explanation": "The paragraph says Ford built more cars with the same number of workers, so needing many more workers was not a result; the other three are stated.",
  "ex": {
   "hint": "Price down ✓, families buying cars ✓, rivals copying ✓ → \"same number of workers\" rules out more workers",
   "evidence": "Because the company could now build far more cars with the same number of workers, it was able to lower the price of the Model T again and again, and millions of ordinary families purchased their first automobile. Rival manufacturers soon adopted the technique",
   "keys": [
    "with the same number of workers",
    "lower the price of the Model T",
    "Rival manufacturers soon adopted the technique"
   ],
   "check": "Tick off each option against paragraph 3; the one you cannot tick (or that the paragraph contradicts) is the answer.",
   "why": "The paragraph says Ford built more cars with the same number of workers, so needing many more workers was not a result; the other three are stated.",
   "ws": [
    [
     "far more cars",
     "output rose without extra workers"
    ],
    [
     "the same number of workers",
     "the workforce did not grow"
    ]
   ],
   "others": {
    "0": "Stated: the company was able to lower the price of the Model T again and again.",
    "1": "Stated: millions of ordinary families purchased their first automobile.",
    "2": "Stated: rival manufacturers soon adopted the technique."
   },
   "rule": "For NOT/EXCEPT questions, check every option against the passage; three are stated, and the answer is the one that is missing or contradicted.",
   "trap": {
    "bad": "a need for many more factory workers",
    "badNote": "More cars sounds as if it should mean more workers.",
    "good": "Same workforce, more cars",
    "goodNote": "The passage says \"the same number of workers\"."
   }
  },
  "passage": "R06-P3",
  "highlight": null
 },
 {
  "id": "R06-P3-07",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Reference",
  "question": "The word \"they\" in paragraph 4 refers to",
  "options": [
   "the workers",
   "the costs",
   "the films",
   "the engineers"
  ],
  "answer": 1,
  "explanation": "It is the costs that fell mainly on the workers; putting \"the costs\" in place of \"they\" keeps the sentence logical.",
  "ex": {
   "hint": "\"The system also had costs, and they fell ...\" → costs fall on someone",
   "evidence": "The system also had costs, and they fell mainly on the workers.",
   "keys": [
    "had costs",
    "they fell mainly on the workers"
   ],
   "check": "Look for the plural noun just before the pronoun and test it in the pronoun's place.",
   "why": "It is the costs that fell mainly on the workers; putting \"the costs\" in place of \"they\" keeps the sentence logical.",
   "ws": [
    [
     "also had costs",
     "the new plural noun that the pronoun picks up"
    ],
    [
     "fell mainly on",
     "something falls on the workers, so it cannot be the workers themselves"
    ]
   ],
   "others": {
    "0": "The workers are where the costs fell; they cannot fall on themselves.",
    "2": "Films are mentioned later in the paragraph, after the pronoun.",
    "3": "The engineers appear in paragraph 2, not in this sentence."
   },
   "rule": "A pronoun usually refers to the nearest earlier noun that agrees in number and makes sense; substitute each option to test it.",
   "trap": {
    "bad": "the workers",
    "badNote": "It is plural and sits right next to the pronoun.",
    "good": "the costs",
    "goodNote": "The workers come after the pronoun, as the ones who bear the costs."
   }
  },
  "passage": "R06-P3",
  "highlight": "they"
 },
 {
  "id": "R06-P3-08",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"monotonous\" in paragraph 4 is closest in meaning to",
  "options": [
   "tedious",
   "hazardous",
   "complicated",
   "brief"
  ],
  "answer": 0,
  "explanation": "Doing the same motion over and over is boring and repetitive, which is what tedious means.",
  "ex": {
   "hint": "\"Repeating the same motion hundreds of times a day\" → dull and repetitive",
   "evidence": "Repeating the same motion hundreds of times a day was exhausting and monotonous",
   "keys": [
    "Repeating the same motion hundreds of times a day"
   ],
   "check": "Look at the subject of the sentence: what is it like to repeat one motion all day?",
   "why": "Doing the same motion over and over is boring and repetitive, which is what tedious means.",
   "ws": [
    [
     "the same motion",
     "sameness points to boredom"
    ],
    [
     "hundreds of times a day",
     "constant repetition"
    ]
   ],
   "others": {
    "1": "Hazardous means dangerous; danger is not the point of the sentence.",
    "2": "Each task was simple and narrowly defined, not complicated.",
    "3": "The work went on all day, so it was not brief."
   },
   "rule": "Use the words around the target word, especially its subject and any words joined to it by \"and\", to guess its meaning.",
   "trap": {
    "bad": "hazardous",
    "badNote": "Factory work and \"exhausting\" suggest physical risk.",
    "good": "tedious",
    "goodNote": "\"the same motion hundreds of times\" describes boredom, not danger."
   }
  },
  "passage": "R06-P3",
  "highlight": "monotonous"
 },
 {
  "id": "R06-P3-09",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 4 that before 1914 the Ford Motor Company",
  "options": [
   "paid its workers more than other factories did",
   "kept most of its workers for many years",
   "had difficulty keeping enough employees",
   "had already shortened the working day"
  ],
  "answer": 2,
  "explanation": "Employees quit quickly and Ford raised wages in response to reduce turnover, so the company must have struggled to keep enough workers.",
  "ex": {
   "hint": "many quit after a few weeks + wage raised + \"reduced turnover\" → keeping workers was a problem",
   "evidence": "many employees quit after only a few weeks. In 1914 Ford responded by roughly doubling the daily wage to five dollars, a bold move that reduced turnover",
   "keys": [
    "quit after only a few weeks",
    "responded by",
    "reduced turnover"
   ],
   "check": "Ask what problem the 1914 wage increase was a response to.",
   "why": "Employees quit quickly and Ford raised wages in response to reduce turnover, so the company must have struggled to keep enough workers.",
   "ws": [
    [
     "responded by",
     "the wage rise answered an earlier problem"
    ],
    [
     "reduced turnover",
     "the problem was workers leaving"
    ]
   ],
   "others": {
    "0": "The passage never compares Ford's earlier wages with those of other factories, so this cannot be inferred.",
    "1": "This contradicts the statement that many employees quit after only a few weeks.",
    "3": "The length of the working day is never mentioned."
   },
   "rule": "An inference must follow from what the passage says; reject options that contradict it or add information it never gives.",
   "trap": {
    "bad": "paid its workers more than other factories did",
    "badNote": "The famous five-dollar wage was high, so it is easy to assume earlier wages were high too.",
    "good": "had difficulty keeping employees",
    "goodNote": "The question asks about before 1914, when workers were quitting."
   }
  },
  "passage": "R06-P3",
  "highlight": null
 },
 {
  "id": "R06-P3-10",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Tone & attitude",
  "question": "Which of the following best describes the author's attitude toward the moving assembly line?",
  "options": [
   "Wholly enthusiastic about its results",
   "Strongly opposed to its use in factories",
   "Uninterested in its effects on society",
   "Balanced, noting both benefits and drawbacks"
  ],
  "answer": 3,
  "explanation": "The author praises the line's achievements, devotes a paragraph to its human costs and criticism, and ends by noting its lasting importance, which is a balanced view.",
  "ex": {
   "hint": "Praise (\"reshaped industry\", \"dramatic\") + \"also had costs\" + \"Even so\" → both sides",
   "evidence": "Critics nonetheless argued that the assembly line turned people into mere extensions of machines, a complaint that later found vivid expression in films and novels. Even so, the principle of dividing work into simple, continuous steps remains central to modern manufacturing.",
   "keys": [
    "Critics nonetheless argued",
    "Even so",
    "remains central to modern manufacturing"
   ],
   "check": "Notice how the passage moves from achievements to costs and then weighs them in the last sentences.",
   "why": "The author praises the line's achievements, devotes a paragraph to its human costs and criticism, and ends by noting its lasting importance, which is a balanced view.",
   "ws": [
    [
     "The system also had costs",
     "the author turns to drawbacks"
    ],
    [
     "Even so",
     "the author weighs the criticism against the benefits"
    ]
   ],
   "others": {
    "0": "Not wholly enthusiastic: paragraph 4 describes exhausting, monotonous work and criticism.",
    "1": "Not opposed: the author calls the results dramatic and says the principle remains central.",
    "2": "The author discusses effects on families, workers and industry in detail, so the attitude is not uninterested."
   },
   "rule": "For tone questions, look at the whole passage and at contrast words such as \"also\", \"nonetheless\" and \"even so\"; extreme words like \"wholly\" or \"strongly\" are usually wrong for textbook passages.",
   "trap": {
    "bad": "Wholly enthusiastic about its results",
    "badNote": "The first three paragraphs praise the line's achievements.",
    "good": "Balanced",
    "goodNote": "Paragraph 4 adds the costs, and \"Even so\" weighs both sides."
   }
  },
  "passage": "R06-P3",
  "highlight": null
 },
 {
  "id": "R06-P4-01",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "How supply and demand interact to set and change market prices",
   "How droughts and frosts raise the prices of farm products",
   "Why governments should control the prices of essential goods",
   "How market economies replaced economies run by central authorities"
  ],
  "answer": 0,
  "explanation": "Every paragraph explains one part of how the forces of supply and demand produce prices and move them: the two laws, equilibrium, changes in conditions and the limits of the process.",
  "ex": {
   "hint": "P1 defines supply and demand → P2 equilibrium → P3 shifts → P4 limits and controls = how prices form",
   "evidence": "prices are not set by a central authority but emerge from the interaction of buyers and sellers, which economists analyze in terms of supply and demand",
   "keys": [
    "emerge from the interaction of buyers and sellers",
    "supply and demand"
   ],
   "check": "Read the first sentence of each paragraph and find the one idea that links all four.",
   "why": "Every paragraph explains one part of how the forces of supply and demand produce prices and move them: the two laws, equilibrium, changes in conditions and the limits of the process.",
   "ws": [
    [
     "in terms of supply and demand",
     "announces the topic of the whole passage"
    ],
    [
     "however",
     "paragraph 3 moves from a fixed equilibrium to changing prices"
    ]
   ],
   "others": {
    "1": "Droughts and frosts are only one example in paragraph 3; this is far too narrow.",
    "2": "Price controls appear only in paragraph 4, and the author presents them as debated, not as something governments should do.",
    "3": "The passage never tells the history of how market economies replaced other systems; the central authority is mentioned only as a contrast."
   },
   "rule": "The main idea must cover the whole passage. Reject options that match just one example or one paragraph, or that add an opinion the author does not give.",
   "trap": {
    "bad": "Governments should control prices",
    "badNote": "Paragraph 4 ends the passage, so its topic feels important.",
    "good": "How supply and demand set and change prices",
    "goodNote": "Only this idea runs through all four paragraphs."
   }
  },
  "passage": "R06-P4",
  "highlight": null
 },
 {
  "id": "R06-P4-02",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"emerge\" in paragraph 1 is closest in meaning to",
  "options": [
   "arise",
   "vanish",
   "compete",
   "decline"
  ],
  "answer": 0,
  "explanation": "Prices are not fixed by an authority; instead they come into being from what buyers and sellers do, so \"emerge\" means \"arise\".",
  "ex": {
   "hint": "\"not set by a central authority but emerge from the interaction\" → come out of = arise",
   "evidence": "prices are not set by a central authority but emerge from the interaction of buyers and sellers",
   "keys": [
    "not set by a central authority",
    "emerge from the interaction"
   ],
   "check": "Notice the contrast \"not ... but\": the word is the opposite of being set by someone.",
   "why": "Prices are not fixed by an authority; instead they come into being from what buyers and sellers do, so \"emerge\" means \"arise\".",
   "ws": [
    [
     "not set by a central authority but",
     "contrast: the word describes the other way prices come about"
    ],
    [
     "from the interaction",
     "the word tells where prices come from"
    ]
   ],
   "others": {
    "1": "\"Vanish\" means disappear, the opposite of coming out of the interaction.",
    "2": "Buyers and sellers may compete, but prices themselves do not \"compete from\" an interaction.",
    "3": "\"Decline\" means fall; the sentence is about where prices come from, not whether they go down."
   },
   "rule": "For vocabulary items, replace the word with each option and keep the one that fits the logic of the whole sentence, especially any contrast signal.",
   "trap": {
    "bad": "compete",
    "badNote": "Buyers and sellers competing is a familiar market idea.",
    "good": "arise",
    "goodNote": "\"emerge from\" = \"arise from\": come into being out of something."
   }
  },
  "passage": "R06-P4",
  "highlight": "emerge"
 },
 {
  "id": "R06-P4-03",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, producers tend to expand output when prices rise because",
  "options": [
   "consumers want to buy more at higher prices",
   "central authorities require them to do so",
   "raw materials become cheaper at the same time",
   "production becomes more profitable for them"
  ],
  "answer": 3,
  "explanation": "The passage states that a higher price makes production more profitable, and that is why firms produce more.",
  "ex": {
   "hint": "Law of supply: \"a higher price makes production more profitable\" → firms expand output",
   "evidence": "a higher price makes production more profitable and therefore encourages firms to expand output",
   "keys": [
    "more profitable",
    "therefore encourages firms to expand output"
   ],
   "check": "Find the sentence about the law of supply and read the cause before \"therefore\".",
   "why": "The passage states that a higher price makes production more profitable, and that is why firms produce more.",
   "ws": [
    [
     "therefore",
     "links the cause (more profit) to the result (more output)"
    ],
    [
     "the opposite tendency among producers",
     "the law of supply is being contrasted with the law of demand"
    ]
   ],
   "others": {
    "0": "This reverses the law of demand: the passage says consumers buy less when prices rise.",
    "1": "The passage says prices are not set by a central authority, and it never says anyone orders firms to produce.",
    "2": "The cost of raw materials is mentioned in paragraph 3 as a separate factor, not as the reason in the law of supply."
   },
   "rule": "For stated-detail questions, find the exact sentence in the passage and match its meaning; reject options that reverse a relation or borrow words from another part.",
   "trap": {
    "bad": "Consumers want to buy more at higher prices",
    "badNote": "It mixes up the two laws, which sit next to each other.",
    "good": "Production becomes more profitable",
    "goodNote": "The law of supply is about producers and profit."
   }
  },
  "passage": "R06-P4",
  "highlight": null
 },
 {
  "id": "R06-P4-04",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"accumulates\" in paragraph 2 is closest in meaning to",
  "options": [
   "spoils",
   "builds up",
   "is hidden",
   "is counted"
  ],
  "answer": 1,
  "explanation": "When sellers bring more than buyers take, the unsold goods grow into a pile, so \"accumulates\" means \"builds up\".",
  "ex": {
   "hint": "More goods than buyers want → unsold goods pile up = builds up",
   "evidence": "sellers bring more goods to market than buyers wish to take, and a surplus accumulates",
   "keys": [
    "more goods to market than buyers wish to take",
    "a surplus accumulates"
   ],
   "check": "Ask what happens to extra goods when buyers take fewer than sellers bring.",
   "why": "When sellers bring more than buyers take, the unsold goods grow into a pile, so \"accumulates\" means \"builds up\".",
   "ws": [
    [
     "more goods to market than buyers wish to take",
     "extra goods are left over, so the surplus grows"
    ],
    [
     "until the surplus is gone",
     "the surplus has become large enough to need removing"
    ]
   ],
   "others": {
    "0": "Nothing in the sentence says the goods go bad; they are simply unsold.",
    "2": "The surplus is not hidden; sellers notice it and cut prices.",
    "3": "Counting the goods does not follow from having too many; the point is that they pile up."
   },
   "rule": "Use the cause-and-result logic of the sentence to test each option in place of the word.",
   "trap": {
    "bad": "spoils",
    "badNote": "Unsold goods sometimes go bad in real life, so it sounds reasonable.",
    "good": "builds up",
    "goodNote": "A surplus that \"accumulates\" keeps growing."
   }
  },
  "passage": "R06-P4",
  "highlight": "accumulates"
 },
 {
  "id": "R06-P4-05",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Reference",
  "question": "The word \"it\" in the phrase \"bring it about\" in paragraph 2 refers to",
  "options": [
   "the price",
   "balance",
   "a shortage",
   "competition"
  ],
  "answer": 1,
  "explanation": "No single buyer or seller intends to cause the balance; it happens through the market, so \"it\" refers to balance.",
  "ex": {
   "hint": "\"moves toward balance without any single participant intending to bring it about\" → it = balance",
   "evidence": "The market thus moves toward balance without any single participant intending to bring it about",
   "keys": [
    "moves toward balance",
    "bring it about"
   ],
   "check": "Look for the nearest singular noun before \"it\" that makes sense with \"bring about\" (cause to happen).",
   "why": "No single buyer or seller intends to cause the balance; it happens through the market, so \"it\" refers to balance.",
   "ws": [
    [
     "thus",
     "the sentence sums up the result of the price adjustments"
    ],
    [
     "bring it about",
     "means cause something to happen; the thing caused is the balance"
    ]
   ],
   "others": {
    "0": "The price is what adjusts along the way; what no one intends to bring about is the overall balance the market moves toward.",
    "2": "A shortage is in the previous sentence and is what the market moves away from, not what it brings about.",
    "3": "Competition is a process among buyers, not the outcome that no one intends to create."
   },
   "rule": "For a pronoun, find the closest earlier noun that agrees in number and makes sense when you put it in place of the pronoun.",
   "trap": {
    "bad": "a shortage",
    "badNote": "It is a nearby singular noun in the sentence just before.",
    "good": "balance",
    "goodNote": "Put it back in: \"intending to bring balance about\" makes sense."
   }
  },
  "passage": "R06-P4",
  "highlight": "bring it about"
 },
 {
  "id": "R06-P4-06",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned in the passage as something that can change the supply of a good?",
  "options": [
   "The cost of raw materials",
   "Improvements in technology",
   "Taxes placed on producers",
   "Droughts or frosts"
  ],
  "answer": 2,
  "explanation": "The passage lists raw-material costs, technology and natural events as causes of supply changes, but it never mentions taxes on producers.",
  "ex": {
   "hint": "Supply list in paragraph 3: raw materials, technology, natural events; taxes never appear",
   "evidence": "Supply responds to changes in the cost of raw materials, to improvements in technology, and to natural events such as droughts or frosts that reduce harvests",
   "keys": [
    "cost of raw materials",
    "improvements in technology",
    "droughts or frosts"
   ],
   "check": "Find the sentence that lists what supply responds to and tick off each option.",
   "why": "The passage lists raw-material costs, technology and natural events as causes of supply changes, but it never mentions taxes on producers.",
   "ws": [
    [
     "Supply responds to",
     "introduces the list of supply factors"
    ],
    [
     "such as",
     "gives examples of natural events"
    ]
   ],
   "others": {
    "0": "Stated: supply responds to changes in the cost of raw materials.",
    "1": "Stated: supply responds to improvements in technology.",
    "3": "Stated: droughts or frosts are the natural events that reduce harvests."
   },
   "rule": "For NOT/EXCEPT items, find the passage's list and check off each option; the answer is the one you cannot find.",
   "trap": {
    "bad": "Droughts or frosts",
    "badNote": "They appear as examples inside \"such as\", so they may seem less official.",
    "good": "Taxes placed on producers",
    "goodNote": "Taxes sound like an economics idea but are never mentioned."
   }
  },
  "passage": "R06-P4",
  "highlight": null
 },
 {
  "id": "R06-P4-07",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Inference",
  "question": "It can be inferred from the coffee example in paragraph 3 that",
  "options": [
   "consumers soon stop buying coffee after a poor harvest",
   "coffee prices are usually set by central authorities",
   "a price can rise even when demand stays the same",
   "growers earn less from a poor harvest than from a good one"
  ],
  "answer": 2,
  "explanation": "In the example, only supply falls while consumers want coffee just as much, yet the price climbs; so a price can rise with no change in demand.",
  "ex": {
   "hint": "Supply falls + \"desire ... has not changed\" → price up with no change in demand",
   "evidence": "A poor coffee harvest, for instance, reduces the quantity reaching world markets, and the price of coffee typically climbs even though consumers' desire for the beverage has not changed",
   "keys": [
    "reduces the quantity reaching world markets",
    "even though consumers' desire for the beverage has not changed"
   ],
   "check": "Notice what changes in the example (supply) and what stays the same (consumers' desire).",
   "why": "In the example, only supply falls while consumers want coffee just as much, yet the price climbs; so a price can rise with no change in demand.",
   "ws": [
    [
     "even though",
     "signals something surprising: price up without more demand"
    ],
    [
     "for instance",
     "the coffee case is an example of a supply change"
    ]
   ],
   "others": {
    "0": "The passage says desire for coffee has not changed; nothing suggests people stop buying it.",
    "1": "The passage says prices in a market economy are not set by a central authority.",
    "3": "The passage says nothing about growers' earnings; a higher price might even raise them."
   },
   "rule": "An inference must follow directly from what the passage says; reject options that contradict it or add ideas it never mentions.",
   "trap": {
    "bad": "Growers earn less from a poor harvest",
    "badNote": "It sounds like common sense that a bad harvest hurts farmers.",
    "good": "A price can rise even when demand stays the same",
    "goodNote": "The example stresses that desire \"has not changed\"."
   }
  },
  "passage": "R06-P4",
  "highlight": null
 },
 {
  "id": "R06-P4-08",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Organization & location",
  "question": "Where in the passage does the author give an example of a government policy intended to help people who rent their homes?",
  "options": [
   "Paragraph 1",
   "Paragraph 2",
   "Paragraph 3",
   "Paragraph 4"
  ],
  "answer": 3,
  "explanation": "Rent controls are given in paragraph 4 as an example of a price ceiling, a measure meant to protect vulnerable consumers such as renters.",
  "ex": {
   "hint": "\"price ceilings, such as rent controls\" → paragraph 4",
   "evidence": "Governments sometimes intervene by imposing price ceilings, such as rent controls",
   "keys": [
    "Governments sometimes intervene",
    "rent controls"
   ],
   "check": "Scan for words about government and about renting or housing.",
   "why": "Rent controls are given in paragraph 4 as an example of a price ceiling, a measure meant to protect vulnerable consumers such as renters.",
   "ws": [
    [
     "such as rent controls",
     "the example of a price ceiling"
    ],
    [
     "protect vulnerable consumers",
     "shows the purpose of such measures"
    ]
   ],
   "others": {
    "0": "Paragraph 1 mentions a central authority only as a contrast and gives no government policy.",
    "1": "Paragraph 2 explains equilibrium, surpluses and shortages; no government action appears.",
    "2": "Paragraph 3 is about changes in supply and demand, such as the coffee harvest, not government policy."
   },
   "rule": "For location items, scan for key words from the question (or their synonyms) and check that the paragraph really contains that idea.",
   "trap": {
    "bad": "Paragraph 1",
    "badNote": "\"central authority\" in paragraph 1 sounds like government.",
    "good": "Paragraph 4",
    "goodNote": "Only paragraph 4 names a real policy: rent controls."
   }
  },
  "passage": "R06-P4",
  "highlight": null
 },
 {
  "id": "R06-P4-09",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Tone & attitude",
  "question": "The author's attitude toward government price controls can best be described as",
  "options": [
   "strongly supportive",
   "openly hostile",
   "completely indifferent",
   "cautious and balanced"
  ],
  "answer": 3,
  "explanation": "The author mentions the aims of price controls, reports economists' warnings and calls the question a debate that depends on the market, so the attitude is cautious and balanced.",
  "ex": {
   "hint": "Intended to protect ... but economists caution ... \"remains a subject of lively debate\" → balanced",
   "evidence": "Whether the benefits of these policies outweigh their costs remains a subject of lively debate, and the answer often depends on the particular market in question",
   "keys": [
    "benefits of these policies outweigh their costs",
    "remains a subject of lively debate",
    "depends on the particular market"
   ],
   "check": "Look for words that show both sides: purposes and benefits on one hand, costs and warnings on the other.",
   "why": "The author mentions the aims of price controls, reports economists' warnings and calls the question a debate that depends on the market, so the attitude is cautious and balanced.",
   "ws": [
    [
     "Although",
     "gives the good intention before the warning"
    ],
    [
     "lively debate",
     "the author does not take a side"
    ]
   ],
   "others": {
    "0": "The author never praises price controls and reports warnings about their effects.",
    "1": "The author notes the protective purpose of the measures and says the question is still debated, so the tone is not hostile.",
    "2": "The author discusses the benefits and costs with care, so the author is not indifferent."
   },
   "rule": "Judge tone from the author's own choice of words; a text that gives both sides and calls a question open is balanced, not for or against.",
   "trap": {
    "bad": "openly hostile",
    "badNote": "The warning that controls can create shortages sounds like criticism.",
    "good": "cautious and balanced",
    "goodNote": "The author gives both sides and leaves the debate open."
   }
  },
  "passage": "R06-P4",
  "highlight": null
 },
 {
  "id": "R06-P4-10",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "the definitions of supply and demand",
   "how price controls have worked in particular markets",
   "the history of coffee growing around the world",
   "how the market-clearing price was first discovered"
  ],
  "answer": 1,
  "explanation": "The passage ends by saying the value of price controls depends on the particular market, so the next paragraph would most likely look at how such policies have worked in specific markets.",
  "ex": {
   "hint": "Last sentence: the answer \"depends on the particular market\" → next: specific markets with price controls",
   "evidence": "Whether the benefits of these policies outweigh their costs remains a subject of lively debate, and the answer often depends on the particular market in question",
   "keys": [
    "these policies",
    "depends on the particular market in question"
   ],
   "check": "Read the last sentence and ask what the writer would naturally explain next.",
   "why": "The passage ends by saying the value of price controls depends on the particular market, so the next paragraph would most likely look at how such policies have worked in specific markets.",
   "ws": [
    [
     "the particular market in question",
     "points ahead to examples of specific markets"
    ],
    [
     "these policies",
     "price controls are the topic still open at the end"
    ]
   ],
   "others": {
    "0": "Supply and demand were already defined in paragraph 1.",
    "2": "Coffee was a single example in paragraph 3; the passage has moved on to government policy.",
    "3": "The passage never discusses who discovered the market-clearing price, and the ending does not lead there."
   },
   "rule": "The following paragraph continues the topic of the last sentence; reject topics already covered or mentioned only in passing earlier.",
   "trap": {
    "bad": "the history of coffee growing",
    "badNote": "The coffee example is vivid and memorable.",
    "good": "how price controls have worked in particular markets",
    "goodNote": "The last sentence points straight to particular markets."
   }
  },
  "passage": "R06-P4",
  "highlight": null
 },
 {
  "id": "R06-P5-01",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The scientific career of the physicist William Thomson",
   "The reasons the 1858 cable failed after a few weeks",
   "The use of codebooks by nineteenth-century trading firms",
   "The difficult creation of an Atlantic cable and its effect on trade"
  ],
  "answer": 3,
  "explanation": "The passage explains why the cable was wanted, traces the failed and successful attempts to lay it, and ends with its effect on commerce, so only this option covers the whole passage.",
  "ex": {
   "hint": "P1 the need + P2-P3 attempts + P4 effects on trade → the whole story of the cable",
   "evidence": "In the 1850s the American businessman Cyrus Field resolved to eliminate this delay by laying an insulated cable along the ocean floor between Ireland and Newfoundland",
   "keys": [
    "resolved to eliminate this delay",
    "laying an insulated cable"
   ],
   "check": "Read the first sentence of each paragraph and find the idea that links all four.",
   "why": "The passage explains why the cable was wanted, traces the failed and successful attempts to lay it, and ends with its effect on commerce, so only this option covers the whole passage.",
   "ws": [
    [
     "resolved to eliminate this delay",
     "the goal the rest of the passage follows"
    ],
    [
     "The commercial consequences",
     "the last paragraph turns to effects on trade"
    ]
   ],
   "others": {
    "0": "Thomson appears only in paragraphs 2 and 3, as one part of the story.",
    "1": "The 1858 failure is covered in paragraph 2 only; it is too narrow.",
    "2": "Codebooks are one detail in paragraph 4."
   },
   "rule": "A main idea answer must cover every paragraph; an option that fits only one paragraph is too narrow.",
   "trap": {
    "bad": "The reasons the 1858 cable failed",
    "badNote": "Paragraph 2 gives this in detail, so it feels important.",
    "good": "The cable's creation and its effect on trade",
    "goodNote": "Only this option also covers paragraphs 1, 3 and 4."
   }
  },
  "passage": "R06-P5",
  "highlight": null
 },
 {
  "id": "R06-P5-02",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"formidable\" in paragraph 1 is closest in meaning to",
  "options": [
   "celebrated",
   "costly",
   "daunting",
   "brief"
  ],
  "answer": 2,
  "explanation": "The colon introduces a list of severe difficulties, so formidable here means daunting, that is, very hard and likely to discourage people.",
  "ex": {
   "hint": "formidable: + a list of hard demands (span, withstand, remain watertight) → daunting",
   "evidence": "The undertaking was formidable: the line would have to span nearly the entire width of the North Atlantic, withstand enormous pressure at great depths, and remain watertight for years",
   "keys": [
    "formidable",
    "would have to span",
    "withstand enormous pressure"
   ],
   "check": "Read what follows the colon: it explains the word.",
   "why": "The colon introduces a list of severe difficulties, so formidable here means daunting, that is, very hard and likely to discourage people.",
   "ws": [
    [
     "formidable:",
     "the colon introduces an explanation"
    ],
    [
     "would have to",
     "a list of demands, i.e. difficulties"
    ]
   ],
   "others": {
    "0": "Nothing after the colon says the project was famous or praised.",
    "1": "Money is not mentioned in this sentence; the list is about physical challenges.",
    "3": "The project is described as long and demanding, the opposite of brief."
   },
   "rule": "For vocabulary in context, use the words around the target, especially a colon, dash or example list, which often define it.",
   "trap": {
    "bad": "costly",
    "badNote": "A huge project sounds expensive, so this feels logical.",
    "good": "daunting",
    "goodNote": "The colon's list is all about difficulty, not price."
   }
  },
  "passage": "R06-P5",
  "highlight": "formidable"
 },
 {
  "id": "R06-P5-03",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"sluggishly\" in paragraph 2 is closest in meaning to",
  "options": [
   "irregularly",
   "slowly",
   "faintly",
   "noisily"
  ],
  "answer": 1,
  "explanation": "The result is that a short message took hours, which means the signals moved slowly.",
  "ex": {
   "hint": "so sluggishly that ... took hours → slowly",
   "evidence": "Signals passed through the line so sluggishly that even a brief message took hours to transmit",
   "keys": [
    "so sluggishly that",
    "took hours to transmit"
   ],
   "check": "Look at the result in the so ... that clause.",
   "why": "The result is that a short message took hours, which means the signals moved slowly.",
   "ws": [
    [
     "so sluggishly that",
     "so ... that gives the result of the word"
    ],
    [
     "took hours",
     "a clue to lack of speed"
    ]
   ],
   "others": {
    "0": "Irregularly means at uneven intervals; the clue \"took hours to transmit\" is about lack of speed, not unevenness.",
    "2": "Faint describes weak strength; the clue 'took hours' is about time.",
    "3": "Sound is not mentioned at all."
   },
   "rule": "In a so ... that sentence, the that-clause shows the result and helps you guess the meaning of the word after so.",
   "trap": {
    "bad": "faintly",
    "badNote": "Weak signals and the later stronger currents make strength seem to be the point.",
    "good": "slowly",
    "goodNote": "'Took hours' measures time, so the word is about speed."
   }
  },
  "passage": "R06-P5",
  "highlight": "sluggishly"
 },
 {
  "id": "R06-P5-04",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Reference",
  "question": "The words \"he maintained\" in paragraph 2 refer to",
  "options": [
   "William Thomson",
   "James Buchanan",
   "the chief electrician",
   "Cyrus Field"
  ],
  "answer": 0,
  "explanation": "Thomson is the subject of 'had argued', and 'and he maintained' continues the same sentence with the same subject.",
  "ex": {
   "hint": "The physicist William Thomson ... had argued ..., and he maintained → Thomson",
   "evidence": "The physicist William Thomson, later Lord Kelvin, had argued that long submarine cables inevitably blur and retard electrical pulses, and he maintained that the remedy lay not in stronger currents",
   "keys": [
    "William Thomson",
    "had argued",
    "he maintained"
   ],
   "check": "Find the subject of the first half of the same sentence.",
   "why": "Thomson is the subject of 'had argued', and 'and he maintained' continues the same sentence with the same subject.",
   "ws": [
    [
     "and he maintained",
     "same subject as the first clause"
    ],
    [
     "not in stronger currents",
     "rejects the electrician's method, so he is not the electrician"
    ]
   ],
   "others": {
    "1": "Buchanan is mentioned only as exchanging greetings, in an earlier sentence.",
    "2": "The electrician used high voltages; 'he' rejects stronger currents, so it cannot be the electrician.",
    "3": "Field appears only in paragraph 1."
   },
   "rule": "A pronoun usually refers to the nearest noun that makes sense; check that the antecedent fits the meaning of the pronoun's clause.",
   "trap": {
    "bad": "the chief electrician",
    "badNote": "The electrician is the last man named in the sentence before.",
    "good": "William Thomson",
    "goodNote": "He is the subject of the same sentence, and he opposes stronger currents."
   }
  },
  "passage": "R06-P5",
  "highlight": "he maintained"
 },
 {
  "id": "R06-P5-05",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: NOT / EXCEPT",
  "question": "All of the following are mentioned in paragraph 1 as demands the cable would have to meet EXCEPT",
  "options": [
   "crossing almost the whole width of the ocean",
   "enduring great pressure in deep water",
   "resisting damage from ships' anchors",
   "staying watertight for many years"
  ],
  "answer": 2,
  "explanation": "The passage lists three demands: spanning the ocean, withstanding pressure and staying watertight. Nothing is said about anchors.",
  "ex": {
   "hint": "span + withstand pressure + remain watertight are listed; anchors are not",
   "evidence": "the line would have to span nearly the entire width of the North Atlantic, withstand enormous pressure at great depths, and remain watertight for years",
   "keys": [
    "span nearly the entire width",
    "withstand enormous pressure",
    "remain watertight for years"
   ],
   "check": "Find the list after 'formidable:' and tick off each option.",
   "why": "The passage lists three demands: spanning the ocean, withstanding pressure and staying watertight. Nothing is said about anchors.",
   "ws": [
    [
     "would have to",
     "introduces the list of demands"
    ]
   ],
   "others": {
    "0": "Stated: 'span nearly the entire width of the North Atlantic'.",
    "1": "Stated: 'withstand enormous pressure at great depths'.",
    "3": "Stated: 'remain watertight for years'."
   },
   "rule": "For NOT/EXCEPT, find the list in the passage and match three options to it; the one left over is the answer.",
   "trap": {
    "bad": "enduring great pressure in deep water",
    "badNote": "It uses different words (enduring, deep water) and may look unmentioned.",
    "good": "resisting damage from ships' anchors",
    "goodNote": "Anchors never appear in the passage."
   }
  },
  "passage": "R06-P5",
  "highlight": null
 },
 {
  "id": "R06-P5-06",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 2 that Thomson regarded the chief electrician's use of high voltages as",
  "options": [
   "the most practical solution then available",
   "based on a mistaken view of the problem",
   "too cautious to produce clear signals",
   "identical to the method he himself proposed"
  ],
  "answer": 1,
  "explanation": "The electrician tried to force signals through with high voltages, but Thomson said the answer was not stronger currents, so he must have seen that approach as mistaken.",
  "ex": {
   "hint": "remedy lay not in stronger currents but in ... → he thought the high-voltage method was wrong",
   "evidence": "he maintained that the remedy lay not in stronger currents but in a thicker conductor and a far more sensitive receiving instrument",
   "keys": [
    "not in stronger currents",
    "but in a thicker conductor"
   ],
   "check": "Compare what the electrician did with what Thomson said the remedy was.",
   "why": "The electrician tried to force signals through with high voltages, but Thomson said the answer was not stronger currents, so he must have seen that approach as mistaken.",
   "ws": [
    [
     "not in stronger currents but",
     "rejects one idea and gives another"
    ],
    [
     "excessively high voltages",
     "the electrician's method"
    ]
   ],
   "others": {
    "0": "Thomson rejected stronger currents, so he did not see them as the best solution.",
    "2": "Using excessive voltage is the opposite of being too cautious.",
    "3": "Thomson proposed a thicker conductor and a sensitive instrument, not higher voltage."
   },
   "rule": "In inference questions, connect two statements in the passage; the answer is what must be true if both are true.",
   "trap": {
    "bad": "too cautious to produce clear signals",
    "badNote": "The signals were weak, so a weak method seems to be the cause.",
    "good": "based on a mistaken view",
    "goodNote": "The voltages were excessive, and Thomson said stronger currents were not the remedy."
   }
  },
  "passage": "R06-P5",
  "highlight": null
 },
 {
  "id": "R06-P5-07",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, the Great Eastern was especially suited to the task because it",
  "options": [
   "had already laid the cable of 1858",
   "could hold the whole cable at one time",
   "was the fastest steamship of its day",
   "had been designed by William Thomson"
  ],
  "answer": 1,
  "explanation": "The passage says the ship was so large that it could carry the entire cable, which is what this option restates.",
  "ex": {
   "hint": "so immense that it could carry the entire cable → it could hold the whole cable",
   "evidence": "the Great Eastern, an iron steamship so immense that it could carry the entire cable in its holds",
   "keys": [
    "so immense",
    "carry the entire cable"
   ],
   "check": "Scan paragraph 3 for the ship's name and read the description after it.",
   "why": "The passage says the ship was so large that it could carry the entire cable, which is what this option restates.",
   "ws": [
    [
     "so immense that",
     "gives the ship's special quality and its result"
    ]
   ],
   "others": {
    "0": "The ship was chartered only when work resumed after the war; nothing links it to the 1858 cable.",
    "2": "Its size, not its speed, is mentioned.",
    "3": "Thomson's principles guided the cables, not the design of the ship."
   },
   "rule": "For a stated detail, find the key word (here the ship's name) and match the option to a paraphrase of that sentence.",
   "trap": {
    "bad": "had been designed by William Thomson",
    "badNote": "Thomson's name appears at the end of the same paragraph.",
    "good": "could hold the whole cable at one time",
    "goodNote": "It paraphrases 'carry the entire cable in its holds'."
   }
  },
  "passage": "R06-P5",
  "highlight": null
 },
 {
  "id": "R06-P5-08",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 4 that, before the cable was in service, cotton prices in New York and Liverpool",
  "options": [
   "were fixed by the same group of dealers",
   "rose steadily in both cities together",
   "were identical on any given day",
   "differed more widely than they did later"
  ],
  "answer": 3,
  "explanation": "If the gap narrowed after the cable, it must have been larger before it, so prices in the two cities differed more widely.",
  "ex": {
   "hint": "the gap ... narrowed markedly once dealers could respond → the gap was wider before",
   "evidence": "the gap between cotton prices quoted in New York and in Liverpool narrowed markedly once dealers could respond almost instantly to conditions abroad",
   "keys": [
    "the gap",
    "narrowed markedly",
    "once dealers could respond"
   ],
   "check": "Ask what 'narrowed' tells you about the gap before the change.",
   "why": "If the gap narrowed after the cable, it must have been larger before it, so prices in the two cities differed more widely.",
   "ws": [
    [
     "narrowed",
     "smaller after, so bigger before"
    ],
    [
     "once",
     "marks the time of the change"
    ]
   ],
   "others": {
    "0": "Dealers in both cities are mentioned, but nothing says one group fixed the prices.",
    "1": "The passage speaks of a gap between prices, not of prices rising.",
    "2": "A gap existed, so the prices were not identical."
   },
   "rule": "Words of change (narrowed, grew, fell) imply the earlier state: if something narrowed, it was wider before.",
   "trap": {
    "bad": "were identical on any given day",
    "badNote": "'Narrowed markedly' can make readers think of prices becoming equal, then mix up before and after.",
    "good": "differed more widely than later",
    "goodNote": "A gap that narrowed was wider before."
   }
  },
  "passage": "R06-P5",
  "highlight": null
 },
 {
  "id": "R06-P5-09",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Organization & location",
  "question": "Which of the following best describes the organization of the passage?",
  "options": [
   "A problem is described, efforts to solve it are traced, and the results are noted.",
   "Two rival theories are compared, and the weaker one is finally rejected.",
   "A device is defined and then classified according to its main parts.",
   "A series of events is presented in reverse order, from recent to earlier."
  ],
  "answer": 0,
  "explanation": "Paragraph 1 presents the problem of slow news, paragraphs 2 and 3 trace the attempts to lay a cable, and paragraph 4 describes its commercial results.",
  "ex": {
   "hint": "P1 slow news (problem) → P2-P3 attempts (1857, 1858, 1865, 1866) → P4 consequences",
   "evidence": "so merchants and diplomats on each side were obliged to act on reports that were already stale",
   "keys": [
    "obliged to act on reports that were already stale"
   ],
   "check": "Label each paragraph with one word (problem, attempt, attempt, result) and compare the pattern with the options.",
   "why": "Paragraph 1 presents the problem of slow news, paragraphs 2 and 3 trace the attempts to lay a cable, and paragraph 4 describes its commercial results.",
   "ws": [
    [
     "After an attempt in 1857",
     "the story of the attempts begins"
    ],
    [
     "The commercial consequences",
     "the results of the finished cable"
    ]
   ],
   "others": {
    "1": "Only Thomson's view is described; no two theories are weighed against each other.",
    "2": "The passage tells a history; it does not classify the cable's parts.",
    "3": "The dates move forward from the 1850s to 1866, not backward."
   },
   "rule": "For organization questions, summarize each paragraph's role in a word or two and look for the option with the same sequence.",
   "trap": {
    "bad": "Two rival theories are compared",
    "badNote": "Paragraph 2 contrasts the electrician's method with Thomson's view.",
    "good": "Problem, attempts, results",
    "goodNote": "That contrast is only one part of paragraph 2, not the plan of the whole passage."
   }
  },
  "passage": "R06-P5",
  "highlight": null
 },
 {
  "id": "R06-P5-10",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Organization & location",
  "question": "In which paragraph does the author explain how businesses reduced the expense of sending messages?",
  "options": [
   "Paragraph 1",
   "Paragraph 2",
   "Paragraph 3",
   "Paragraph 4"
  ],
  "answer": 3,
  "explanation": "Paragraph 4 says messages were charged by the word, so firms used codebooks in which one word replaced a whole phrase, which cut the cost.",
  "ex": {
   "hint": "charged by the word + codebooks (one word for a phrase) → paragraph 4",
   "evidence": "Because messages were charged by the word at steep rates, firms devised elaborate codebooks in which a single word could stand for an entire phrase",
   "keys": [
    "charged by the word",
    "codebooks",
    "a single word could stand for an entire phrase"
   ],
   "check": "Scan for words about cost, such as charged, rates or price.",
   "why": "Paragraph 4 says messages were charged by the word, so firms used codebooks in which one word replaced a whole phrase, which cut the cost.",
   "ws": [
    [
     "charged by the word at steep rates",
     "the cost problem"
    ],
    [
     "codebooks",
     "the firms' way to save money"
    ]
   ],
   "others": {
    "0": "Paragraph 1 is about slow news by ship and the design of the cable.",
    "1": "Paragraph 2 is about the 1858 cable and why it failed.",
    "2": "Paragraph 3 mentions financial misgivings about the project, not the cost of messages."
   },
   "rule": "For a location question, turn the question into key words and scan each paragraph for them or their synonyms.",
   "trap": {
    "bad": "Paragraph 3",
    "badNote": "'Financial misgivings' sounds like money and expense.",
    "good": "Paragraph 4",
    "goodNote": "Only paragraph 4 talks about the price of each message and how firms cut it."
   }
  },
  "passage": "R06-P5",
  "highlight": null
 },
 {
  "id": "R07-P1-01",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The history and features of the cliff dwellings at Mesa Verde",
   "The methods archaeologists use to date ancient buildings",
   "The farming practices of the modern Hopi people",
   "The reasons national parks were created in Colorado"
  ],
  "answer": 0,
  "explanation": "Each paragraph tells part of the story of the Mesa Verde cliff dwellings: who built them, how people lived before them, how they were built, and why they were left.",
  "ex": {
   "hint": "Topic in every paragraph: who built the cliff dwellings, how, and why they were left → history + features",
   "evidence": "These are the cliff dwellings of Mesa Verde, a name that means \"green table\" in Spanish.",
   "keys": [
    "cliff dwellings of Mesa Verde"
   ],
   "check": "Read the first sentence of each paragraph and find the idea they all share.",
   "why": "Each paragraph tells part of the story of the Mesa Verde cliff dwellings: who built them, how people lived before them, how they were built, and why they were left.",
   "ws": [
    [
     "cliff dwellings",
     "the subject named in paragraphs 1, 3 and 4"
    ],
    [
     "Mesa Verde",
     "the place the whole passage is about"
    ]
   ],
   "others": {
    "1": "Dating methods appear only in one phrase about tree rings in paragraph 4; too narrow.",
    "2": "The Hopi are mentioned once as descendants; their farming is not discussed.",
    "3": "The passage says the area is a national park but never explains why parks were created."
   },
   "rule": "A main idea answer must cover the whole passage, not one detail from a single paragraph.",
   "trap": {
    "bad": "The methods archaeologists use to date ancient buildings",
    "badNote": "Scientists and tree rings are mentioned, so it sounds academic and right.",
    "good": "History and features of the cliff dwellings",
    "goodNote": "Every paragraph is about the dwellings themselves."
   }
  },
  "passage": "R07-P1",
  "highlight": null
 },
 {
  "id": "R07-P1-02",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"shallow\" in paragraph 2 is closest in meaning to",
  "options": [
   "dark",
   "not deep",
   "very narrow",
   "damp"
  ],
  "answer": 1,
  "explanation": "An alcove is a small space cut back into a wall, so \"shallow\" caves are ones that are not deep.",
  "ex": {
   "hint": "\"shallow caves, or alcoves\" carved into a wall → caves that do not go far in → not deep",
   "evidence": "Only near the end of the 1100s did many families move down into the shallow caves, or alcoves, that wind and water had carved into the canyon walls.",
   "keys": [
    "shallow caves",
    "alcoves"
   ],
   "check": "Look at the noun it describes (caves) and the word that renames it (alcoves).",
   "why": "An alcove is a small space cut back into a wall, so \"shallow\" caves are ones that are not deep.",
   "ws": [
    [
     "or alcoves",
     "a second name that explains the caves"
    ]
   ],
   "others": {
    "0": "Caves are often dark, but the word describes their depth, not their light.",
    "2": "Narrow describes width, not how far the cave goes into the rock.",
    "3": "Nothing in the sentence talks about water inside the caves."
   },
   "rule": "For vocabulary questions, replace the word with each option and keep the one that fits the sentence and its clues.",
   "trap": {
    "bad": "dark",
    "badNote": "People picture caves as dark places.",
    "good": "not deep",
    "goodNote": "\"Shallow\" is about depth; alcoves are small, open spaces."
   }
  },
  "passage": "R07-P1",
  "highlight": "shallow"
 },
 {
  "id": "R07-P1-03",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"supported\" in paragraph 3 is closest in meaning to",
  "options": [
   "decorated",
   "held up",
   "covered",
   "replaced"
  ],
  "answer": 1,
  "explanation": "Beams are strong pieces of wood placed under a roof to carry its weight, so they held the roofs up.",
  "ex": {
   "hint": "Beams + roofs → beams keep roofs from falling → held up",
   "evidence": "Wooden beams supported the roofs.",
   "keys": [
    "Wooden beams supported the roofs"
   ],
   "check": "Ask what wooden beams do for a roof in a building.",
   "why": "Beams are strong pieces of wood placed under a roof to carry its weight, so they held the roofs up.",
   "ws": [
    [
     "Wooden beams",
     "building parts that carry weight"
    ]
   ],
   "others": {
    "0": "Beams are structural parts; the passage says nothing about decoration.",
    "2": "Covering is what a roof does, not what beams do to a roof.",
    "3": "Nothing was taken away or changed; the beams were part of the original building."
   },
   "rule": "Use the words around the target word (who does what to what) to decide its meaning here.",
   "trap": {
    "bad": "covered",
    "badNote": "Roofs and covering go together in everyday thinking.",
    "good": "held up",
    "goodNote": "Beams are under the roof and carry it."
   }
  },
  "passage": "R07-P1",
  "highlight": "supported"
 },
 {
  "id": "R07-P1-04",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Reference",
  "question": "The word \"it\" in paragraph 3 refers to",
  "options": [
   "the canyon floor",
   "the rock",
   "the high position of the alcoves",
   "the summer heat"
  ],
  "answer": 2,
  "explanation": "The sentence lists two benefits of the same thing: the position offered shelter, and it also made defense easier. The position is the alcoves' place high above the canyon floor.",
  "ex": {
   "hint": "\"This position offered shelter ..., and it may also have made the villages easier to defend\" → it = this position",
   "evidence": "This position offered shelter from winter winds and summer heat, and it may also have made the villages easier to defend.",
   "keys": [
    "This position",
    "it may also"
   ],
   "check": "Find the subject of the first half of the same sentence; \"also\" adds a second benefit of that subject.",
   "why": "The sentence lists two benefits of the same thing: the position offered shelter, and it also made defense easier. The position is the alcoves' place high above the canyon floor.",
   "ws": [
    [
     "This position",
     "the subject that \"it\" repeats"
    ],
    [
     "also",
     "adds a second benefit of the same thing"
    ]
   ],
   "others": {
    "0": "The canyon floor is below the villages; being far from it is the point, not the floor itself.",
    "1": "The rock has the handholds, but the sentence is about the benefits of the position.",
    "3": "Heat is something the position protected people from, not something that helped defense."
   },
   "rule": "For reference questions, put each option in place of the pronoun; the right one keeps the sentence logical and is usually the nearest matching noun phrase.",
   "trap": {
    "bad": "the rock",
    "badNote": "\"the rock\" is the last noun before \"This position,\" so it looks close.",
    "good": "the high position of the alcoves",
    "goodNote": "\"also\" shows \"it\" is the same thing that offered shelter."
   }
  },
  "passage": "R07-P1",
  "highlight": "it may also"
 },
 {
  "id": "R07-P1-05",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned as part of the construction of the cliff dwellings?",
  "options": [
   "Blocks of sandstone",
   "Mortar made of mud and water",
   "Wooden beams for the roofs",
   "Bricks made of baked clay"
  ],
  "answer": 3,
  "explanation": "The passage names sandstone blocks, mud mortar and wooden beams, but it never mentions bricks or baking clay.",
  "ex": {
   "hint": "Sandstone ✓ mortar ✓ beams ✓ → baked bricks ✗",
   "evidence": "Workers shaped blocks of sandstone and set them in a mortar of mud and water. Wooden beams supported the roofs",
   "keys": [
    "blocks of sandstone",
    "a mortar of mud and water",
    "Wooden beams"
   ],
   "check": "Find the sentences about how the dwellings were built and tick off each option.",
   "why": "The passage names sandstone blocks, mud mortar and wooden beams, but it never mentions bricks or baking clay.",
   "ws": [
    [
     "Workers shaped",
     "starts the list of building materials"
    ]
   ],
   "others": {
    "0": "Stated: \"Workers shaped blocks of sandstone.\"",
    "1": "Stated: \"set them in a mortar of mud and water.\"",
    "2": "Stated: \"Wooden beams supported the roofs.\""
   },
   "rule": "For NOT/EXCEPT questions, find three options in the passage; the one you cannot find is the answer.",
   "trap": {
    "bad": "Mortar made of mud and water",
    "badNote": "Mud sounds like clay, so learners mix it up with bricks.",
    "good": "Bricks made of baked clay",
    "goodNote": "The walls were stone blocks; no bricks are mentioned."
   }
  },
  "passage": "R07-P1",
  "highlight": null
 },
 {
  "id": "R07-P1-06",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 2 that the Ancestral Puebloans",
  "options": [
   "first settled in the alcoves of the canyon walls",
   "moved onto the mesa tops because of floods",
   "built stone villages before they dug pit houses",
   "lived at Mesa Verde for a long time before building in the cliffs"
  ],
  "answer": 3,
  "explanation": "If they did not live in the cliffs for most of their history there, they must have lived at Mesa Verde for a long time before moving into the cliff dwellings.",
  "ex": {
   "hint": "\"For most of their history ... did not live in the cliffs\" + \"Only near the end\" → long time first, cliffs later",
   "evidence": "For most of their history at Mesa Verde, the Ancestral Puebloans did not live in the cliffs at all.",
   "keys": [
    "For most of their history",
    "did not live in the cliffs"
   ],
   "check": "Follow the time words in paragraph 2: early homes, over time, only near the end.",
   "why": "If they did not live in the cliffs for most of their history there, they must have lived at Mesa Verde for a long time before moving into the cliff dwellings.",
   "ws": [
    [
     "For most of their history",
     "most of the time was spent elsewhere"
    ],
    [
     "Only near the end",
     "the cliff move came late"
    ]
   ],
   "others": {
    "0": "The opposite: their early homes were pit houses on top of the mesa.",
    "1": "No floods are mentioned; water is mentioned only for rainwater and carving the alcoves.",
    "2": "Reversed order: pit houses came first, then villages above ground."
   },
   "rule": "An inference must follow from what the passage states; reject options that reverse the order of events or add new causes.",
   "trap": {
    "bad": "built stone villages before they dug pit houses",
    "badNote": "Both homes are mentioned, so the option sounds familiar.",
    "good": "lived there a long time before the cliffs",
    "goodNote": "\"Early\" pit houses → \"over time\" villages → \"only near the end\" cliffs."
   }
  },
  "passage": "R07-P1",
  "highlight": null
 },
 {
  "id": "R07-P1-07",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, how did residents get in and out of the cliff dwellings?",
  "options": [
   "By crossing wooden bridges over the canyon",
   "By walking up stairways of sandstone",
   "By climbing holds cut into the rock",
   "By using ropes lowered from the mesa top"
  ],
  "answer": 2,
  "explanation": "The passage says residents climbed in and out using handholds and toeholds cut into the rock.",
  "ex": {
   "hint": "\"climbed in and out using handholds and toeholds cut into the rock\" → climbing holds",
   "evidence": "Because the alcoves were high above the canyon floor, residents climbed in and out using handholds and toeholds cut into the rock.",
   "keys": [
    "climbed in and out",
    "handholds and toeholds cut into the rock"
   ],
   "check": "Scan paragraph 3 for the question words \"in and out.\"",
   "why": "The passage says residents climbed in and out using handholds and toeholds cut into the rock.",
   "ws": [
    [
     "in and out",
     "the same words as the question"
    ]
   ],
   "others": {
    "0": "Wood is mentioned only for roof beams; no bridges are described.",
    "1": "Sandstone was used for walls, not stairways.",
    "3": "Ropes are never mentioned."
   },
   "rule": "For stated detail questions, find the question's key words in the passage and choose the option that restates that sentence.",
   "trap": {
    "bad": "By walking up stairways of sandstone",
    "badNote": "Sandstone is a word from the same paragraph.",
    "good": "By climbing holds cut into the rock",
    "goodNote": "\"handholds and toeholds\" are holds for hands and feet."
   }
  },
  "passage": "R07-P1",
  "highlight": null
 },
 {
  "id": "R07-P1-08",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Inference",
  "question": "What can be inferred from paragraph 4 about the study of tree rings?",
  "options": [
   "It proves that conflict was the only cause of the departure.",
   "It shows that ranchers built some of the dwellings.",
   "It was used by the Ancestral Puebloans to plan their harvests.",
   "It can reveal information about the climate of the past."
  ],
  "answer": 3,
  "explanation": "A drought is a climate event, and tree-ring scientists found evidence of one from about 700 years ago, so tree rings can tell us about past climate.",
  "ex": {
   "hint": "Tree-ring scientists found \"evidence of a long drought\" → tree rings tell us about past climate",
   "evidence": "Scientists who study tree rings have found evidence of a long drought during this period",
   "keys": [
    "study tree rings",
    "evidence of a long drought"
   ],
   "check": "Find who studies tree rings and what they found.",
   "why": "A drought is a climate event, and tree-ring scientists found evidence of one from about 700 years ago, so tree rings can tell us about past climate.",
   "ws": [
    [
     "evidence of a long drought",
     "tree rings record dry years"
    ]
   ],
   "others": {
    "0": "The passage says several causes \"together\" drove people away, and tree rings showed a drought, not conflict.",
    "1": "Ranchers only came upon the buildings in the late 1800s.",
    "2": "The passage says modern scientists study tree rings, not the Ancestral Puebloans."
   },
   "rule": "Choose the inference that goes only one small step beyond the text; reject options with extreme words like \"only\" that the passage does not support.",
   "trap": {
    "bad": "It proves that conflict was the only cause",
    "badNote": "Conflict is mentioned in the same sentence.",
    "good": "It can reveal information about past climate",
    "goodNote": "The finding was a drought, which is about climate."
   }
  },
  "passage": "R07-P1",
  "highlight": null
 },
 {
  "id": "R07-P1-09",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Organization & location",
  "question": "Where in the passage does the author suggest possible advantages of living in the alcoves?",
  "options": [
   "Paragraph 1",
   "Paragraph 2",
   "Paragraph 3",
   "Paragraph 4"
  ],
  "answer": 2,
  "explanation": "The last sentence of paragraph 3 gives two benefits of the alcoves: shelter from weather and, possibly, easier defense.",
  "ex": {
   "hint": "\"offered shelter\" + \"easier to defend\" = advantages → paragraph 3",
   "evidence": "This position offered shelter from winter winds and summer heat, and it may also have made the villages easier to defend.",
   "keys": [
    "offered shelter",
    "easier to defend"
   ],
   "check": "Scan for words that describe benefits, such as \"shelter\" or \"easier.\"",
   "why": "The last sentence of paragraph 3 gives two benefits of the alcoves: shelter from weather and, possibly, easier defense.",
   "ws": [
    [
     "may also have made",
     "signals a possible (suggested) benefit"
    ]
   ],
   "others": {
    "0": "Paragraph 1 introduces the dwellings and the park.",
    "1": "Paragraph 2 says when people moved into the alcoves, not why the alcoves were good places to live.",
    "3": "Paragraph 4 explains why people left the dwellings."
   },
   "rule": "For location questions, turn the question into key ideas (here: good points of the alcoves) and check each paragraph for them.",
   "trap": {
    "bad": "Paragraph 2",
    "badNote": "It is the first paragraph that mentions the alcoves.",
    "good": "Paragraph 3",
    "goodNote": "Only it says what the alcoves offered."
   }
  },
  "passage": "R07-P1",
  "highlight": null
 },
 {
  "id": "R07-P1-10",
  "section": "reading",
  "part": "Reading: Passage 1",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention \"a shortage of firewood and game\" in paragraph 4?",
  "options": [
   "To give examples of problems that may have led the people to leave",
   "To show that the people stopped hunting after the drought",
   "To describe the goods the people carried south with them",
   "To explain why the buildings remained in good condition"
  ],
  "answer": 0,
  "explanation": "The phrase is one item in a list of problems that researchers think together drove people away from Mesa Verde.",
  "ex": {
   "hint": "Listed with \"poor harvests\" and \"conflict\" that \"together drove the population away\" → examples of causes for leaving",
   "evidence": "many researchers believe that poor harvests, a shortage of firewood and game, and growing conflict together drove the population away",
   "keys": [
    "a shortage of firewood and game",
    "together drove the population away"
   ],
   "check": "Read the whole list the phrase belongs to and the verb that ends the sentence.",
   "why": "The phrase is one item in a list of problems that researchers think together drove people away from Mesa Verde.",
   "ws": [
    [
     "together drove the population away",
     "the list gives causes of leaving"
    ]
   ],
   "others": {
    "1": "A shortage of game means animals were scarce, not that people chose to stop hunting.",
    "2": "Nothing is said about goods carried south.",
    "3": "The buildings stayed intact because the rock protected them from rain, a different sentence."
   },
   "rule": "For purpose questions, ask what job the words do in their sentence: example, reason, contrast or evidence.",
   "trap": {
    "bad": "To show that the people stopped hunting",
    "badNote": "\"game\" means hunted animals, so hunting seems related.",
    "good": "Examples of problems that led people to leave",
    "goodNote": "The list ends with \"drove the population away.\""
   }
  },
  "passage": "R07-P1",
  "highlight": "a shortage of firewood and game"
 },
 {
  "id": "R07-P2-01",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "How radiocarbon dating uses the decay of carbon-14 to find the age of once-living things",
   "The career of Willard Libby and the awards he received for his research",
   "The way cosmic rays produce new elements in the upper atmosphere",
   "Why archaeologists cannot use radiocarbon dating on stone tools"
  ],
  "answer": 0,
  "explanation": "Every paragraph explains part of the same process: how carbon-14 enters living things, how it decays after death, and how scientists turn the remaining amount into an age.",
  "ex": {
   "hint": "P1 what it is → P2 where carbon-14 comes from → P3 how decay gives an age → P4 corrections and limits → how radiocarbon dating works",
   "evidence": "By measuring how much carbon-14 is left in a sample, scientists can calculate how long ago the organism died.",
   "keys": [
    "measuring how much carbon-14 is left",
    "how long ago the organism died"
   ],
   "check": "Read the first sentence of each paragraph and look for the one idea that ties all four together.",
   "why": "Every paragraph explains part of the same process: how carbon-14 enters living things, how it decays after death, and how scientists turn the remaining amount into an age.",
   "ws": [
    [
     "The method depends on",
     "the passage explains how the technique works"
    ],
    [
     "Libby's original method",
     "later improvements to the same method"
    ]
   ],
   "others": {
    "1": "Libby is mentioned only in paragraph 1 and at the start of paragraph 4; his career is not the topic.",
    "2": "Cosmic rays appear in one sentence of paragraph 2 as a detail about where carbon-14 comes from.",
    "3": "Stone tools are one detail in paragraph 3, so this answer is too narrow."
   },
   "rule": "The main idea must cover the whole passage; an option that matches only one sentence or one paragraph is too narrow.",
   "trap": {
    "bad": "The career of Willard Libby",
    "badNote": "His name appears in the first and last paragraphs, so it feels central.",
    "good": "How radiocarbon dating finds the age of once-living things",
    "goodNote": "Only this option fits all four paragraphs."
   }
  },
  "passage": "R07-P2",
  "highlight": null
 },
 {
  "id": "R07-P2-02",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"profoundly\" in paragraph 1 is closest in meaning to",
  "options": [
   "quickly",
   "deeply",
   "recently",
   "slightly"
  ],
  "answer": 1,
  "explanation": "The paragraph says scholars moved from only ordering layers to counting actual years, a very great change, so \"profoundly\" means deeply.",
  "ex": {
   "hint": "\"changed archaeology as profoundly as\" + the big change that follows → deeply",
   "evidence": "Few discoveries have changed archaeology as profoundly as radiocarbon dating.",
   "keys": [
    "profoundly"
   ],
   "check": "Read the sentences after the word to see how big the change was.",
   "why": "The paragraph says scholars moved from only ordering layers to counting actual years, a very great change, so \"profoundly\" means deeply.",
   "ws": [
    [
     "Few discoveries",
     "the change was unusually large"
    ],
    [
     "how many years had passed",
     "a major new ability, not a small one"
    ]
   ],
   "others": {
    "0": "The passage is about how great the change was, not how fast it happened.",
    "2": "\"Recently\" is about time; the sentence compares the size of the effect.",
    "3": "\"Slightly\" is the opposite: the paragraph describes a very large change."
   },
   "rule": "For vocabulary in context, replace the word with each option and keep the one that fits the meaning of the whole sentence and the sentences around it.",
   "trap": {
    "bad": "quickly",
    "badNote": "\"Changed quickly\" sounds natural in English.",
    "good": "deeply",
    "goodNote": "The paragraph stresses how big the change was, not its speed."
   }
  },
  "passage": "R07-P2",
  "highlight": "profoundly"
 },
 {
  "id": "R07-P2-03",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Reference",
  "question": "The word \"which\" in paragraph 2 refers to",
  "options": [
   "cosmic rays",
   "nitrogen atoms",
   "oxygen",
   "carbon dioxide"
  ],
  "answer": 3,
  "explanation": "\"Which\" follows \"carbon dioxide\" and tells what plants absorb during photosynthesis; plants take in carbon dioxide.",
  "ex": {
   "hint": "\"carbon dioxide, which plants absorb\" → the noun just before the comma",
   "evidence": "The new carbon combines with oxygen to form carbon dioxide, which plants absorb during photosynthesis.",
   "keys": [
    "carbon dioxide, which plants absorb"
   ],
   "check": "Look at the noun directly before \"which\" and test whether plants absorb it in photosynthesis.",
   "why": "\"Which\" follows \"carbon dioxide\" and tells what plants absorb during photosynthesis; plants take in carbon dioxide.",
   "ws": [
    [
     "to form carbon dioxide,",
     "the noun that the clause describes"
    ],
    [
     "plants absorb",
     "what plants take in during photosynthesis"
    ]
   ],
   "others": {
    "0": "Cosmic rays are in the previous sentence and are not absorbed by plants in photosynthesis.",
    "1": "Nitrogen atoms are what the particles strike, in the previous sentence.",
    "2": "Oxygen combines with the carbon; the clause describes the resulting compound, carbon dioxide."
   },
   "rule": "A relative pronoun like \"which\" usually refers to the noun right before it; check that the meaning makes sense when you put that noun in its place.",
   "trap": {
    "bad": "oxygen",
    "badNote": "It is a nearby noun in the same sentence.",
    "good": "carbon dioxide",
    "goodNote": "It stands directly before \"which\", and plants absorb it."
   }
  },
  "passage": "R07-P2",
  "highlight": "which plants absorb"
 },
 {
  "id": "R07-P2-04",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, how do animals take in carbon-14?",
  "options": [
   "By breathing it in directly from the upper atmosphere",
   "By eating plants or other animals",
   "By absorbing it from sunlight through their skin",
   "By drinking water that contains nitrogen"
  ],
  "answer": 1,
  "explanation": "The passage states directly that animals get carbon-14 when they eat plants or other animals.",
  "ex": {
   "hint": "\"Animals take in the same carbon when they eat\" → through food",
   "evidence": "Animals take in the same carbon when they eat plants or other animals.",
   "keys": [
    "when they eat plants or other animals"
   ],
   "check": "Scan paragraph 2 for the word \"Animals\".",
   "why": "The passage states directly that animals get carbon-14 when they eat plants or other animals.",
   "ws": [
    [
     "Animals take in",
     "the answer follows right here"
    ]
   ],
   "others": {
    "0": "Breathing is not mentioned; plants, not animals, absorb carbon dioxide in the passage.",
    "2": "Sunlight is never mentioned as a way carbon enters the body.",
    "3": "Nitrogen is mentioned only as the gas that cosmic-ray particles strike."
   },
   "rule": "For stated detail questions, find the key word from the question in the passage and choose the option that restates that sentence.",
   "trap": {
    "bad": "By breathing it in directly from the upper atmosphere",
    "badNote": "The paragraph talks about carbon-14 in the air, so breathing seems logical.",
    "good": "By eating plants or other animals",
    "goodNote": "The sentence about animals names eating, not breathing."
   }
  },
  "passage": "R07-P2",
  "highlight": null
 },
 {
  "id": "R07-P2-05",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"gradually\" in paragraph 3 is closest in meaning to",
  "options": [
   "suddenly",
   "partly",
   "repeatedly",
   "slowly"
  ],
  "answer": 3,
  "explanation": "The decay happens little by little at a steady rate over thousands of years, so \"gradually\" means slowly.",
  "ex": {
   "hint": "\"gradually ... at a steady, predictable rate\" + thousands of years → slowly",
   "evidence": "gradually turning back into nitrogen at a steady, predictable rate",
   "keys": [
    "gradually",
    "steady, predictable rate"
   ],
   "check": "Look at the words right after \"gradually\" that describe the rate.",
   "why": "The decay happens little by little at a steady rate over thousands of years, so \"gradually\" means slowly.",
   "ws": [
    [
     "steady, predictable rate",
     "a slow, even process"
    ],
    [
     "After about 5,730 years",
     "the change takes a very long time"
    ]
   ],
   "others": {
    "0": "\"Suddenly\" is the opposite of a steady process that takes thousands of years.",
    "1": "\"Partly\" is about amount, not about how the change happens over time.",
    "2": "The decay is continuous, not something that happens again and again."
   },
   "rule": "Use the nearby clue words (here \"steady, predictable rate\") to decide the meaning of an unfamiliar word.",
   "trap": {
    "bad": "partly",
    "badNote": "Only half disappears in each period, so \"partly\" seems to fit.",
    "good": "slowly",
    "goodNote": "The word describes how the change happens: little by little."
   }
  },
  "passage": "R07-P2",
  "highlight": "gradually"
 },
 {
  "id": "R07-P2-06",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned in paragraph 3 as a material that can be dated by the radiocarbon method?",
  "options": [
   "Charcoal",
   "Shell",
   "Iron",
   "Cloth"
  ],
  "answer": 2,
  "explanation": "Charcoal, shell and cloth are all in the list of datable materials in paragraph 3; iron is never mentioned.",
  "ex": {
   "hint": "List in paragraph 3: wood, charcoal, bone, shell, cloth → iron is missing",
   "evidence": "The technique can be used on wood, charcoal, bone, shell, and cloth, but not on stone tools, which never contained living carbon.",
   "keys": [
    "wood, charcoal, bone, shell, and cloth"
   ],
   "check": "Find the list of materials in paragraph 3 and tick off each option.",
   "why": "Charcoal, shell and cloth are all in the list of datable materials in paragraph 3; iron is never mentioned.",
   "ws": [
    [
     "can be used on",
     "a list of datable materials follows"
    ],
    [
     "never contained living carbon",
     "only once-living material works"
    ]
   ],
   "others": {
    "0": "Charcoal is named in the list of datable materials.",
    "1": "Shell is named in the list of datable materials.",
    "3": "Cloth is named at the end of the list of datable materials."
   },
   "rule": "For NOT/EXCEPT questions, find where the passage lists the items and eliminate every option that appears; the one left is the answer.",
   "trap": {
    "bad": "Cloth",
    "badNote": "It is the last item and the easiest to overlook.",
    "good": "Iron",
    "goodNote": "It never appears in the passage at all."
   }
  },
  "passage": "R07-P2",
  "highlight": null
 },
 {
  "id": "R07-P2-07",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that a piece of charcoal about 11,500 years old would contain",
  "options": [
   "about one-quarter of its original carbon-14",
   "about one-half of its original carbon-14",
   "no carbon-14 that could still be measured",
   "the same amount of carbon-14 as a living tree"
  ],
  "answer": 0,
  "explanation": "About 11,500 years is two periods of 5,730 years; half is lost in the first and half of the rest in the second, leaving about one-quarter.",
  "ex": {
   "hint": "5,730 years → half left; another 5,730 (about 11,500 in all) → half of a half = one-quarter",
   "evidence": "After about 5,730 years, half of the original carbon-14 has disappeared; after roughly another 5,730 years, half of what remained is gone, and so on.",
   "keys": [
    "half of the original carbon-14 has disappeared",
    "half of what remained is gone"
   ],
   "check": "Count how many 5,730-year periods fit into 11,500 years.",
   "why": "About 11,500 years is two periods of 5,730 years; half is lost in the first and half of the rest in the second, leaving about one-quarter.",
   "ws": [
    [
     "half of what remained",
     "the second loss is half of the half, not another half of the original"
    ],
    [
     "and so on",
     "the halving repeats"
    ]
   ],
   "others": {
    "1": "One-half would remain after only one period of about 5,730 years.",
    "2": "The passage says measurement fails only after about 50,000 years, far older than this.",
    "3": "After death the carbon-14 decays, so it cannot still match a living tree."
   },
   "rule": "An inference answer must follow logically from what the passage states; sometimes you must combine two facts or do a simple step of reasoning.",
   "trap": {
    "bad": "about one-half of its original carbon-14",
    "badNote": "\"Half\" is the number repeated in the sentence.",
    "good": "about one-quarter of its original carbon-14",
    "goodNote": "Two halvings leave half of a half."
   }
  },
  "passage": "R07-P2",
  "highlight": null
 },
 {
  "id": "R07-P2-08",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Stated detail",
  "question": "According to paragraph 4, why do scientists compare radiocarbon results with the growth rings of old trees?",
  "options": [
   "To learn exactly how old the trees themselves are",
   "To make the samples they need much smaller",
   "To raise the amount of carbon-14 in each sample",
   "To correct for past changes in the level of atmospheric carbon-14"
  ],
  "answer": 3,
  "explanation": "The sentence gives the purpose as correcting for \"these variations\", which the previous sentence identifies as changes in the atmospheric level of carbon-14.",
  "ex": {
   "hint": "\"To correct for these variations\" → variations in the level of carbon-14 in the air",
   "evidence": "To correct for these variations, scientists compare radiocarbon results with samples of known age, such as the annual growth rings of old trees, a process known as calibration.",
   "keys": [
    "To correct for these variations",
    "samples of known age"
   ],
   "check": "Find \"growth rings\" and read the purpose phrase at the start of the same sentence, then check what \"these variations\" refers to.",
   "why": "The sentence gives the purpose as correcting for \"these variations\", which the previous sentence identifies as changes in the atmospheric level of carbon-14.",
   "ws": [
    [
     "To correct for",
     "purpose of the comparison"
    ],
    [
     "had varied over time",
     "what the variations are"
    ]
   ],
   "others": {
    "0": "The rings are used because their age is already known; dating the trees is not the goal.",
    "1": "Tiny samples are an advantage of accelerator mass spectrometry, a different improvement.",
    "2": "Nothing in the passage says calibration adds carbon-14 to a sample."
   },
   "rule": "When a detail sentence uses \"these\" or \"this\", read the sentence before it to understand the full answer.",
   "trap": {
    "bad": "To make the samples they need much smaller",
    "badNote": "Small samples are mentioned in the very next sentence.",
    "good": "To correct for past changes in atmospheric carbon-14",
    "goodNote": "The purpose phrase \"To correct for these variations\" points back to the changing carbon-14 level."
   }
  },
  "passage": "R07-P2",
  "highlight": null
 },
 {
  "id": "R07-P2-09",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Organization & location",
  "question": "Where in the passage does the author point out an assumption in the original method that turned out to be incorrect?",
  "options": [
   "The sentence beginning \"Before the technique was introduced\" (paragraph 1)",
   "The sentence beginning \"Libby's original method assumed\" (paragraph 4)",
   "The sentence beginning \"As a result, every living organism\" (paragraph 2)",
   "The sentence beginning \"The technique can be used on wood\" (paragraph 3)"
  ],
  "answer": 1,
  "explanation": "This sentence states the original assumption of a constant carbon-14 level, and the next sentence says researchers found the level had varied, so the assumption was incorrect.",
  "ex": {
   "hint": "\"assumed ... always been constant\" + \"Researchers later found ... varied\" → an assumption that proved wrong",
   "evidence": "Libby's original method assumed that the level of carbon-14 in the atmosphere had always been constant.",
   "keys": [
    "original method assumed",
    "always been constant"
   ],
   "check": "Look for the words \"original\" and \"assumed\" and then for a sentence showing the idea was later proved wrong.",
   "why": "This sentence states the original assumption of a constant carbon-14 level, and the next sentence says researchers found the level had varied, so the assumption was incorrect.",
   "ws": [
    [
     "Researchers later found",
     "the earlier idea was corrected"
    ],
    [
     "original method",
     "the first version of the technique"
    ]
   ],
   "others": {
    "0": "This sentence describes what scholars could do before the method existed, not an assumption within it.",
    "2": "This sentence states a fact the method still relies on; the passage never says it was wrong.",
    "3": "This sentence gives a limit of the method, not a mistaken assumption that was later corrected."
   },
   "rule": "For location questions, match the exact idea in the question (here: an assumption later shown to be wrong) to one sentence, not just to a related topic.",
   "trap": {
    "bad": "The sentence beginning \"The technique can be used on wood\"",
    "badNote": "It mentions a weakness (stone tools cannot be dated), which feels like a problem with the method.",
    "good": "The sentence beginning \"Libby's original method assumed\"",
    "goodNote": "Only this sentence names an assumption that later research showed was false."
   }
  },
  "passage": "R07-P2",
  "highlight": null
 },
 {
  "id": "R07-P2-10",
  "section": "reading",
  "part": "Reading: Passage 2",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "the early life and education of Willard Libby",
   "the way trees form a new growth ring each year",
   "dating methods that can be used on remains older than radiocarbon can measure",
   "the effect of carbon dioxide on plant growth"
  ],
  "answer": 2,
  "explanation": "The passage ends by saying other techniques are needed for older remains, so the next paragraph most likely describes those techniques.",
  "ex": {
   "hint": "Last sentence: \"for older remains archaeologists must turn to other techniques\" → next: those other techniques",
   "evidence": "Even so, radiocarbon dating cannot reach far back in time, so for older remains archaeologists must turn to other techniques.",
   "keys": [
    "for older remains",
    "other techniques"
   ],
   "check": "Read the last sentence of the passage and ask what the writer has just set up.",
   "why": "The passage ends by saying other techniques are needed for older remains, so the next paragraph most likely describes those techniques.",
   "ws": [
    [
     "Even so",
     "a limitation is introduced at the end"
    ],
    [
     "other techniques",
     "the new topic the writer points toward"
    ]
   ],
   "others": {
    "0": "Libby's life was mentioned only briefly at the start and is not where the passage is heading.",
    "1": "Tree rings were a detail of calibration, and the passage has already moved past them.",
    "3": "Carbon dioxide in plants was covered in paragraph 2 and is not linked to the last sentence."
   },
   "rule": "For a following-topic question, base your answer on the final sentence; writers usually end a passage by pointing to what comes next.",
   "trap": {
    "bad": "the way trees form a new growth ring each year",
    "badNote": "Tree rings appear in the last paragraph, so the topic seems close.",
    "good": "dating methods for remains older than radiocarbon can measure",
    "goodNote": "The final sentence names \"other techniques\" for older remains."
   }
  },
  "passage": "R07-P2",
  "highlight": null
 },
 {
  "id": "R07-P3-01",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "The founding of the first schools for deaf students in the United States",
   "The way sign languages gradually developed out of spoken languages",
   "The differences between American and British Sign Language",
   "The evidence that sign languages are complete languages with complex structure"
  ],
  "answer": 3,
  "explanation": "Paragraph 1 states the claim that sign languages are full natural languages, and paragraphs 2-4 give evidence for it: independent origins, Stokoe's analysis of sign structure, spatial and facial grammar, and brain studies.",
  "ex": {
   "hint": "Thesis at the end of paragraph 1 → every later paragraph supports it",
   "evidence": "Decades of research have shown that sign languages are complete natural languages, with grammars as intricate as those of English or Japanese.",
   "keys": [
    "sign languages are complete natural languages",
    "grammars as intricate"
   ],
   "check": "Find the sentence in paragraph 1 that the rest of the passage keeps proving.",
   "why": "Paragraph 1 states the claim that sign languages are full natural languages, and paragraphs 2-4 give evidence for it: independent origins, Stokoe's analysis of sign structure, spatial and facial grammar, and brain studies.",
   "ws": [
    [
     "Decades of research have shown",
     "the thesis the passage will support"
    ],
    [
     "Perhaps the most persuasive evidence",
     "later paragraphs are evidence for that thesis"
    ]
   ],
   "others": {
    "0": "Too narrow: the school founded with Laurent Clerc is only one detail in paragraph 2.",
    "1": "Contradicts the passage, which says sign languages are not codes for spoken languages and arise independently.",
    "2": "Too narrow: the ASL and British Sign Language comparison is one example in paragraph 2."
   },
   "rule": "The main idea covers the whole passage; an option that matches only one paragraph or one example is too narrow.",
   "trap": {
    "bad": "The differences between American and British Sign Language",
    "badNote": "It is a memorable, specific example from paragraph 2.",
    "good": "Sign languages are complete, complex languages",
    "goodNote": "Every paragraph supports this one claim."
   }
  },
  "passage": "R07-P3",
  "highlight": null
 },
 {
  "id": "R07-P3-02",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"crude\" in paragraph 1 is closest in meaning to",
  "options": [
   "unsophisticated",
   "vulgar",
   "temporary",
   "ancient"
  ],
  "answer": 0,
  "explanation": "People who dismissed sign languages thought of them as simple, undeveloped gesture systems, so crude here means unsophisticated.",
  "ex": {
   "hint": "\"crude systems of gesture\" paired with \"mere codes\" → simple, unrefined",
   "evidence": "dismissed as crude systems of gesture or as mere codes for spoken languages",
   "keys": [
    "dismissed as crude systems of gesture"
   ],
   "check": "Look at \"dismissed as\": the word must describe something people saw as simple and inferior.",
   "why": "People who dismissed sign languages thought of them as simple, undeveloped gesture systems, so crude here means unsophisticated.",
   "ws": [
    [
     "dismissed as",
     "a negative judgment: the thing was seen as inferior"
    ],
    [
     "little more than pantomime",
     "the sign systems were thought to be simple"
    ]
   ],
   "others": {
    "1": "Crude can mean rude or vulgar, but the passage is about how simple the systems seemed, not about bad manners.",
    "2": "Nothing suggests the systems were thought to be short-lived.",
    "3": "Age is not the point; the criticism was about lack of complexity."
   },
   "rule": "Many words have several meanings; choose the one that fits the surrounding sentence, not the most common one.",
   "trap": {
    "bad": "vulgar",
    "badNote": "It is a familiar everyday meaning of crude.",
    "good": "unsophisticated",
    "goodNote": "The context is about simplicity versus intricate grammar."
   }
  },
  "passage": "R07-P3",
  "highlight": "crude"
 },
 {
  "id": "R07-P3-03",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Tone & attitude",
  "question": "The author's attitude toward the early belief that signing was little more than pantomime can best be described as",
  "options": [
   "approving",
   "uncertain",
   "critical",
   "amused"
  ],
  "answer": 2,
  "explanation": "The author calls the old assumptions badly mistaken and says linguists reject them, which is a clearly critical attitude.",
  "ex": {
   "hint": "\"badly mistaken\" + \"reject them\" → the author disagrees strongly",
   "evidence": "These assumptions, though widespread, were badly mistaken, and linguists today reject them almost entirely.",
   "keys": [
    "badly mistaken",
    "reject them almost entirely"
   ],
   "check": "Look for evaluative words the author uses right after describing the old belief.",
   "why": "The author calls the old assumptions badly mistaken and says linguists reject them, which is a clearly critical attitude.",
   "ws": [
    [
     "badly mistaken",
     "strong negative judgment by the author"
    ],
    [
     "though widespread",
     "admits the view was common but still wrong"
    ]
   ],
   "others": {
    "0": "The author rejects the belief rather than supporting it.",
    "1": "\"Badly mistaken\" and \"almost entirely\" show confidence, not doubt.",
    "3": "The author is serious; nothing suggests the belief is treated as a joke."
   },
   "rule": "For tone questions, find the author's own judgment words (adjectives and adverbs) instead of the views the author reports.",
   "trap": {
    "bad": "uncertain",
    "badNote": "The phrase \"though widespread\" sounds like a concession.",
    "good": "critical",
    "goodNote": "The concession is followed by \"badly mistaken\"."
   }
  },
  "passage": "R07-P3",
  "highlight": null
 },
 {
  "id": "R07-P3-04",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Stated detail",
  "question": "According to paragraph 2, ASL is historically related to French Sign Language because",
  "options": [
   "Americans and the French share the same spoken language",
   "a deaf teacher from France helped establish an early American school for deaf students",
   "British Sign Language developed much later than French Sign Language",
   "William Stokoe based his analysis of ASL on French signs"
  ],
  "answer": 1,
  "explanation": "The passage gives the reason directly: a deaf French teacher, Laurent Clerc, helped found the first permanent school for deaf students in the United States.",
  "ex": {
   "hint": "\"because\" in paragraph 2 → Laurent Clerc and the first school",
   "evidence": "ASL is historically closer to French Sign Language, because a deaf French teacher, Laurent Clerc, helped found the first permanent school for deaf students in the United States",
   "keys": [
    "because a deaf French teacher",
    "helped found the first permanent school"
   ],
   "check": "Scan paragraph 2 for \"French Sign Language\" and read the reason after \"because\".",
   "why": "The passage gives the reason directly: a deaf French teacher, Laurent Clerc, helped found the first permanent school for deaf students in the United States.",
   "ws": [
    [
     "because",
     "introduces the stated reason"
    ],
    [
     "Laurent Clerc",
     "the person who links France and the American school"
    ]
   ],
   "others": {
    "0": "Americans and the French do not share a spoken language, and the passage says shared speech does not decide sign language anyway.",
    "2": "The passage says nothing about when British Sign Language developed.",
    "3": "Stokoe is discussed in paragraph 3 and is not connected to French signs."
   },
   "rule": "For a stated-detail question, locate the key phrase in the named paragraph and read the words right around it.",
   "trap": {
    "bad": "Americans and the French share the same spoken language",
    "badNote": "Paragraph 2 talks about shared spoken languages, so the idea seems relevant.",
    "good": "A French deaf teacher helped found an American school",
    "goodNote": "The \"because\" clause names Laurent Clerc."
   }
  },
  "passage": "R07-P3",
  "highlight": null
 },
 {
  "id": "R07-P3-05",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Reference",
  "question": "The phrase \"one of them\" in paragraph 3 refers to one of the",
  "options": [
   "consonants and vowels of speech",
   "signs of ASL",
   "colleagues of Stokoe",
   "components of a sign"
  ],
  "answer": 3,
  "explanation": "The clause is about these components; changing one of them, such as the location (forehead instead of chin), produces a different sign.",
  "ex": {
   "hint": "\"these components ... replacing just one of them\" → one component",
   "evidence": "these components are limited in number, and replacing just one of them, as when a sign is made at the forehead rather than the chin, can produce an entirely different sign",
   "keys": [
    "these components",
    "replacing just one of them"
   ],
   "check": "Find the subject of the clause before \"one of them\" and test it with the forehead/chin example.",
   "why": "The clause is about these components; changing one of them, such as the location (forehead instead of chin), produces a different sign.",
   "ws": [
    [
     "these components",
     "the plural noun that \"them\" points back to"
    ],
    [
     "at the forehead rather than the chin",
     "a change of location, which is one component"
    ]
   ],
   "others": {
    "0": "Consonants and vowels are mentioned only as a comparison; the example of the forehead and chin is about signs, not speech.",
    "1": "Replacing one whole sign cannot be what produces a different sign; the change is inside a sign.",
    "2": "Stokoe's colleagues are mentioned in the next sentence and have nothing to do with making signs."
   },
   "rule": "For a reference question, put each option in place of the pronoun and keep the one that makes sense in the sentence.",
   "trap": {
    "bad": "consonants and vowels of speech",
    "badNote": "It is the nearest plural noun before \"them\".",
    "good": "components of a sign",
    "goodNote": "The example after the pronoun is about where a sign is made."
   }
  },
  "passage": "R07-P3",
  "highlight": "one of them"
 },
 {
  "id": "R07-P3-06",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 3 that before Stokoe's analysis",
  "options": [
   "many people regarded each sign as a single whole that could not be divided into parts",
   "ASL was not taught at any school in the United States",
   "Stokoe himself believed that signs were better described as pictures than as words",
   "his colleagues at Gallaudet College were already studying the parts of signs"
  ],
  "answer": 0,
  "explanation": "\"Far from being a holistic picture\" contrasts Stokoe's finding with the earlier view, and calling his work a turning point that met skepticism shows that most people had not seen signs as made of smaller parts.",
  "ex": {
   "hint": "\"far from being a holistic picture\" + \"turning point\" → the old view saw signs as undivided wholes",
   "evidence": "Stokoe showed that each sign, far from being a holistic picture, can be broken down into a small set of recurring components",
   "keys": [
    "far from being a holistic picture",
    "can be broken down"
   ],
   "check": "Ask what view Stokoe's finding corrected, given that it was a turning point and met skepticism.",
   "why": "\"Far from being a holistic picture\" contrasts Stokoe's finding with the earlier view, and calling his work a turning point that met skepticism shows that most people had not seen signs as made of smaller parts.",
   "ws": [
    [
     "far from being",
     "rejects an earlier or common view"
    ],
    [
     "turning point",
     "things were understood differently before"
    ],
    [
     "at first skeptical",
     "his idea was new and not yet accepted"
    ]
   ],
   "others": {
    "1": "Paragraph 2 says a school for deaf students existed in the early nineteenth century; nothing suggests signing was never taught.",
    "2": "This reverses Stokoe's position; he showed that signs are not holistic pictures.",
    "3": "His colleagues were skeptical, which suggests they were not already doing this kind of analysis."
   },
   "rule": "An inference must follow from the passage's words; contrast markers like \"far from\" often reveal the view that came before.",
   "trap": {
    "bad": "Stokoe believed signs were better described as pictures",
    "badNote": "The word \"picture\" appears in the sentence about Stokoe.",
    "good": "Before Stokoe, signs were seen as undivided wholes",
    "goodNote": "\"Far from being\" means Stokoe rejected the picture view."
   }
  },
  "passage": "R07-P3",
  "highlight": null
 },
 {
  "id": "R07-P3-07",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"intact\" in paragraph 4 is closest in meaning to",
  "options": [
   "hidden",
   "undamaged",
   "slower",
   "simplified"
  ],
  "answer": 1,
  "explanation": "The sentence contrasts signing with other skills that are impaired, so signing that stays intact is undamaged, still working normally.",
  "ex": {
   "hint": "left damage → language disorders; right damage → signing \"intact\" → undamaged",
   "evidence": "whereas damage to the right hemisphere tends to leave their signing intact even when other spatial skills are impaired",
   "keys": [
    "leave their signing intact",
    "impaired"
   ],
   "check": "Use the contrast with \"whereas\" and \"impaired\": intact must mean the opposite of damaged.",
   "why": "The sentence contrasts signing with other skills that are impaired, so signing that stays intact is undamaged, still working normally.",
   "ws": [
    [
     "whereas",
     "signals a contrast with the left-hemisphere result"
    ],
    [
     "even when",
     "contrasts intact signing with impaired skills"
    ]
   ],
   "others": {
    "0": "Nothing is concealed; the point is that signing still works.",
    "2": "Speed is not discussed; the contrast is between damaged and undamaged abilities.",
    "3": "The passage does not say the signing changes or becomes simpler."
   },
   "rule": "When a word is set against its opposite (here \"impaired\"), the contrast gives you its meaning.",
   "trap": {
    "bad": "simplified",
    "badNote": "Brain damage makes it seem that the signing must change somehow.",
    "good": "undamaged",
    "goodNote": "It is contrasted with \"impaired\"."
   }
  },
  "passage": "R07-P3",
  "highlight": "intact"
 },
 {
  "id": "R07-P3-08",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Organization & location",
  "question": "Where in the passage does the author discuss evidence from people with brain injuries?",
  "options": [
   "Paragraph 1",
   "Paragraph 2",
   "Paragraph 3",
   "Paragraph 4"
  ],
  "answer": 3,
  "explanation": "Paragraph 4 introduces evidence from neuroscience and describes signers with damage to the left or right hemisphere of the brain.",
  "ex": {
   "hint": "brain, hemisphere, neuroscience → last paragraph",
   "evidence": "Deaf signers with damage to the brain's left hemisphere often develop language disorders strikingly similar to those of hearing patients",
   "keys": [
    "damage to the brain's left hemisphere"
   ],
   "check": "Scan for words about the brain, such as \"neuroscience\" or \"hemisphere\".",
   "why": "Paragraph 4 introduces evidence from neuroscience and describes signers with damage to the left or right hemisphere of the brain.",
   "ws": [
    [
     "neuroscience",
     "the paragraph turns to brain evidence"
    ],
    [
     "hemisphere",
     "names the parts of the brain that were damaged"
    ]
   ],
   "others": {
    "0": "Paragraph 1 describes early beliefs and states the main claim; it mentions no brain studies.",
    "1": "Paragraph 2 is about the variety and history of sign languages.",
    "2": "Paragraph 3 is about Stokoe's analysis of the parts of signs."
   },
   "rule": "For location questions, scan each paragraph for key words that match the question instead of rereading everything.",
   "trap": {
    "bad": "Paragraph 3",
    "badNote": "It describes scientific research, which sounds like the right kind of evidence.",
    "good": "Paragraph 4",
    "goodNote": "Only paragraph 4 mentions the brain and damage to it."
   }
  },
  "passage": "R07-P3",
  "highlight": null
 },
 {
  "id": "R07-P3-09",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: NOT / EXCEPT",
  "question": "According to paragraph 4, signers can do all of the following EXCEPT",
  "options": [
   "assign a person to a point in the space in front of them",
   "refer to something by moving a verb toward a location",
   "follow the word order of the spoken language around them",
   "use raised eyebrows to mark a yes-no question"
  ],
  "answer": 2,
  "explanation": "Paragraph 4 mentions assigning people to points in space, moving verbs toward those points and using raised eyebrows for questions, but it never says signers follow the word order of a spoken language; paragraph 1 even rejects the idea that signing is a code for speech.",
  "ex": {
   "hint": "Check each option against paragraph 4 → word order of speech is never mentioned",
   "evidence": "Signers can assign a person or object to a point in the space before them and later refer to it by pointing to that spot or by moving a verb toward it. Facial expressions carry grammatical meaning as well; in ASL, raised eyebrows can mark a yes-no question.",
   "keys": [
    "assign a person or object to a point in the space",
    "moving a verb toward it",
    "raised eyebrows can mark a yes-no question"
   ],
   "check": "Tick off the three grammatical devices paragraph 4 describes and find the option that is left over.",
   "why": "Paragraph 4 mentions assigning people to points in space, moving verbs toward those points and using raised eyebrows for questions, but it never says signers follow the word order of a spoken language; paragraph 1 even rejects the idea that signing is a code for speech.",
   "ws": [
    [
     "as well",
     "adds one more device to the list"
    ],
    [
     "no exact counterpart in speech",
     "the devices are different from spoken grammar"
    ]
   ],
   "others": {
    "0": "Stated: signers can assign a person or object to a point in the space before them.",
    "1": "Stated: they can refer to it by moving a verb toward it.",
    "3": "Stated: in ASL, raised eyebrows can mark a yes-no question."
   },
   "rule": "In NOT/EXCEPT questions, three options are in the passage; check each one and choose the option you cannot find.",
   "trap": {
    "bad": "refer to something by moving a verb toward a location",
    "badNote": "Moving a verb sounds unusual, so it seems invented.",
    "good": "follow the word order of the spoken language",
    "goodNote": "The paragraph stresses devices with no counterpart in speech."
   }
  },
  "passage": "R07-P3",
  "highlight": null
 },
 {
  "id": "R07-P3-10",
  "section": "reading",
  "part": "Reading: Passage 3",
  "topic": "Reading: Tone & attitude",
  "question": "How does the author appear to regard the evidence from neuroscience described in paragraph 4?",
  "options": [
   "As interesting but too limited to support any conclusion",
   "As less convincing than the evidence from grammar",
   "As perhaps the strongest support for the passage's main claim",
   "As evidence that contradicts Stokoe's earlier findings"
  ],
  "answer": 2,
  "explanation": "The author calls the neuroscience findings perhaps the most persuasive evidence and uses them to conclude that language is not bound to the voice and ear, so the author sees them as the strongest support for the main claim.",
  "ex": {
   "hint": "\"Perhaps the most persuasive evidence\" → the author finds it especially convincing",
   "evidence": "Perhaps the most persuasive evidence, however, comes from neuroscience.",
   "keys": [
    "the most persuasive evidence"
   ],
   "check": "Find the author's own evaluation in the sentence that introduces the brain studies.",
   "why": "The author calls the neuroscience findings perhaps the most persuasive evidence and uses them to conclude that language is not bound to the voice and ear, so the author sees them as the strongest support for the main claim.",
   "ws": [
    [
     "most persuasive",
     "the author's own high rating of the evidence"
    ],
    [
     "Such findings suggest",
     "the author draws the main conclusion from them"
    ]
   ],
   "others": {
    "0": "The author draws a broad conclusion from these findings instead of calling them too limited.",
    "1": "This reverses the author's view: the neuroscience evidence is ranked above the grammatical evidence.",
    "3": "The brain studies support Stokoe's view that sign languages are real languages; nothing says they contradict him."
   },
   "rule": "An author's evaluation words (such as \"most persuasive\" or \"badly mistaken\") show the attitude; a hedge like \"perhaps\" softens it but does not reverse it.",
   "trap": {
    "bad": "As less convincing than the evidence from grammar",
    "badNote": "The word \"however\" seems to signal a weaker point.",
    "good": "Perhaps the strongest support for the main claim",
    "goodNote": "\"However\" introduces something more persuasive, not less."
   }
  },
  "passage": "R07-P3",
  "highlight": null
 },
 {
  "id": "R07-P4-01",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "Why teosinte was difficult for early farmers to grow and eat",
   "How maize spread from Mexico to other parts of the Americas",
   "The personal rivalry between George Beadle and Paul Mangelsdorf",
   "How researchers determined that maize was domesticated from teosinte"
  ],
  "answer": 3,
  "explanation": "Paragraph 1 poses the puzzle of where maize came from, and the rest of the passage shows how the debate, genetic studies and archaeological finds point to teosinte as its ancestor.",
  "ex": {
   "hint": "P1 the puzzle of maize's origin → P2 teosinte vs. a rival theory → P3 DNA answer → P4 archaeology = where maize came from",
   "evidence": "for much of the twentieth century its origin remained a puzzle",
   "keys": [
    "its origin remained a puzzle"
   ],
   "check": "Find the question raised in paragraph 1 and see whether the later paragraphs answer it.",
   "why": "Paragraph 1 poses the puzzle of where maize came from, and the rest of the passage shows how the debate, genetic studies and archaeological finds point to teosinte as its ancestor.",
   "ws": [
    [
     "its origin remained a puzzle",
     "sets up the question the whole passage answers"
    ],
    [
     "Genetic evidence has largely settled the question",
     "paragraph 3 gives the answer"
    ]
   ],
   "others": {
    "0": "The hard casing of teosinte is only one detail in paragraph 2; the passage does not discuss how hard teosinte was to farm.",
    "1": "The spread of maize is mentioned only in the last sentence of the passage; this is far too narrow.",
    "2": "The two scientists appear only in paragraph 2, and the passage describes a scientific debate, not a personal rivalry."
   },
   "rule": "The main idea must cover every paragraph. Reject options built on a single detail, a single paragraph or a closing sentence.",
   "trap": {
    "bad": "The rivalry between Beadle and Mangelsdorf",
    "badNote": "Named people stand out, so the debate in paragraph 2 feels central.",
    "good": "How scientists traced maize back to teosinte",
    "goodNote": "Paragraphs 1-4 all serve the question of maize's origin."
   }
  },
  "passage": "R07-P4",
  "highlight": null
 },
 {
  "id": "R07-P4-02",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"counterpart\" in paragraph 1 is closest in meaning to",
  "options": [
   "opponent",
   "successor",
   "equivalent",
   "explanation"
  ],
  "answer": 2,
  "explanation": "The author says maize looks like no wild plant, so its ears have no match or equivalent among wild plants.",
  "ex": {
   "hint": "\"no obvious counterpart in nature\" → nothing similar in the wild → equivalent",
   "evidence": "Its ears, packed with hundreds of plump kernels, have no obvious counterpart in nature",
   "keys": [
    "no obvious counterpart in nature"
   ],
   "check": "Reread the sentence before it: maize bears little resemblance to any wild plant.",
   "why": "The author says maize looks like no wild plant, so its ears have no match or equivalent among wild plants.",
   "ws": [
    [
     "bears little resemblance to any wild plant",
     "the next sentence repeats this idea: nothing similar exists"
    ]
   ],
   "others": {
    "0": "An opponent is someone or something that fights against another; nothing in the sentence is about conflict.",
    "1": "A successor comes after something; the sentence is about similarity, not order in time.",
    "3": "An explanation is a reason; the sentence does not say that maize's ears have no reason, but no match."
   },
   "rule": "For a vocabulary question, replace the word with each option and keep the one that fits the idea of the surrounding sentences.",
   "trap": {
    "bad": "successor",
    "badNote": "The passage is about ancestors and descendants, so a time word seems to fit.",
    "good": "equivalent",
    "goodNote": "The sentence before says maize resembles no wild plant: no match, no equivalent."
   }
  },
  "passage": "R07-P4",
  "highlight": "counterpart"
 },
 {
  "id": "R07-P4-03",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"propagate\" in paragraph 1 is closest in meaning to",
  "options": [
   "defend",
   "nourish",
   "reproduce",
   "support"
  ],
  "answer": 2,
  "explanation": "The reason is that the kernels, which are the seeds, do not fall and scatter, so the plant cannot produce new plants, that is, reproduce, on its own.",
  "ex": {
   "hint": "cannot propagate itself ... kernels stay fixed to the cob instead of scattering → cannot spread its seeds → reproduce",
   "evidence": "the plant cannot even propagate itself without human help, since its tightly wrapped kernels stay fixed to the cob instead of scattering to the ground",
   "keys": [
    "propagate itself",
    "instead of scattering to the ground"
   ],
   "check": "Look at the reason given after \"since\".",
   "why": "The reason is that the kernels, which are the seeds, do not fall and scatter, so the plant cannot produce new plants, that is, reproduce, on its own.",
   "ws": [
    [
     "since",
     "introduces the reason: the seeds do not scatter"
    ],
    [
     "scattering to the ground",
     "how wild plants start new plants"
    ]
   ],
   "others": {
    "0": "Nothing in the sentence is about protecting the plant from danger.",
    "1": "Feeding the plant is not the issue; the problem is that the seeds never reach the soil.",
    "3": "\"Support\" would mean holding the plant up, which has nothing to do with seeds scattering."
   },
   "rule": "Use the clause that explains the word (here the \"since\" clause) to test each option.",
   "trap": {
    "bad": "nourish",
    "badNote": "Human help with a crop often means watering or feeding it.",
    "good": "reproduce",
    "goodNote": "Seeds that never reach the ground mean no new plants."
   }
  },
  "passage": "R07-P4",
  "highlight": "propagate"
 },
 {
  "id": "R07-P4-04",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Reference",
  "question": "The word \"their\" in paragraph 2 refers to",
  "options": [
   "teosinte and maize",
   "Beadle and Mangelsdorf",
   "the ears and the seeds",
   "Mexico and Central America"
  ],
  "answer": 0,
  "explanation": "\"Their\" follows \"the two,\" which means teosinte and maize, the two plants that can be crossed and produce fertile offspring.",
  "ex": {
   "hint": "\"the two could be crossed ... and their offspring\" → the two = teosinte and maize",
   "evidence": "teosinte was the progenitor of maize, pointing out that the two could be crossed readily and that their offspring were fertile",
   "keys": [
    "the two could be crossed readily",
    "their offspring"
   ],
   "check": "Find the plural noun just before \"their\" that can be crossed and have offspring.",
   "why": "\"Their\" follows \"the two,\" which means teosinte and maize, the two plants that can be crossed and produce fertile offspring.",
   "ws": [
    [
     "the two",
     "a plural phrase standing for teosinte and maize"
    ],
    [
     "crossed",
     "only plants can be crossed and have offspring"
    ]
   ],
   "others": {
    "1": "Mangelsdorf is not mentioned until the next sentence, and scientists are not the ones being crossed.",
    "2": "The ears and seeds are discussed earlier, but parts of one plant cannot be crossed with each other to produce offspring.",
    "3": "Places are where teosinte grows; they cannot be crossed or have offspring."
   },
   "rule": "A pronoun usually refers to the nearest earlier noun phrase that makes sense with the verb around it.",
   "trap": {
    "bad": "Beadle and Mangelsdorf",
    "badNote": "Two names appear close by, and \"their\" seems to point to people.",
    "good": "teosinte and maize",
    "goodNote": "Only \"the two\" plants can be crossed and have offspring."
   }
  },
  "passage": "R07-P4",
  "highlight": "their"
 },
 {
  "id": "R07-P4-05",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: NOT / EXCEPT",
  "question": "Which of the following is NOT mentioned in the passage as a feature of teosinte?",
  "options": [
   "It has many branches.",
   "Its kernels are enclosed in hard casings.",
   "Its ears hold hundreds of kernels.",
   "Its ripe ears break apart."
  ],
  "answer": 2,
  "explanation": "Teosinte ears hold only about a dozen kernels; \"hundreds of plump kernels\" describes maize in paragraph 1.",
  "ex": {
   "hint": "Check each option in paragraph 2: branches ✓, stony casing ✓, shatter ✓, hundreds of kernels ✗ (that is maize)",
   "evidence": "Teosinte is bushy, with many branches, and each of its slender ears holds only about a dozen kernels, every one sealed inside a stony casing hard enough to chip a tooth. When ripe, the ears shatter, scattering the seeds.",
   "keys": [
    "with many branches",
    "only about a dozen kernels",
    "stony casing",
    "the ears shatter"
   ],
   "check": "Go to the description of teosinte in paragraph 2 and tick off each option.",
   "why": "Teosinte ears hold only about a dozen kernels; \"hundreds of plump kernels\" describes maize in paragraph 1.",
   "ws": [
    [
     "only about a dozen",
     "teosinte has few kernels per ear"
    ],
    [
     "hundreds of plump kernels",
     "this belongs to maize, not teosinte"
    ]
   ],
   "others": {
    "0": "Stated: teosinte is \"bushy, with many branches.\"",
    "1": "Stated: every kernel is \"sealed inside a stony casing.\"",
    "3": "Stated: \"When ripe, the ears shatter.\""
   },
   "rule": "For NOT/EXCEPT, find the three options the passage states; the answer is the one left over, often a detail that belongs to something else.",
   "trap": {
    "bad": "Its ears hold hundreds of kernels",
    "badNote": "The number \"hundreds\" does appear in the passage.",
    "good": "That number describes maize",
    "goodNote": "Teosinte has \"only about a dozen\" kernels per ear."
   }
  },
  "passage": "R07-P4",
  "highlight": null
 },
 {
  "id": "R07-P4-06",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Inference",
  "question": "It can be inferred from the passage that Mangelsdorf's explanation of the origin of maize",
  "options": [
   "was confirmed by later studies of maize DNA",
   "is no longer accepted by most researchers",
   "was proposed after the genetic studies were done",
   "was based on crossing maize with teosinte"
  ],
  "answer": 1,
  "explanation": "Mangelsdorf opposed Beadle, and the evidence has settled the question in Beadle's favor, so Mangelsdorf's idea of an extinct wild maize has lost support.",
  "ex": {
   "hint": "Rival school (P2) + \"largely settled the question in Beadle's favor\" (P3) → the rival view lost",
   "evidence": "Genetic evidence has largely settled the question in Beadle's favor.",
   "keys": [
    "largely settled the question in Beadle's favor"
   ],
   "check": "See which side the genetic evidence supports, then apply it to the rival side.",
   "why": "Mangelsdorf opposed Beadle, and the evidence has settled the question in Beadle's favor, so Mangelsdorf's idea of an extinct wild maize has lost support.",
   "ws": [
    [
     "rival school",
     "Mangelsdorf opposed Beadle"
    ],
    [
     "in Beadle's favor",
     "the debate was decided for the other side"
    ]
   ],
   "others": {
    "0": "The DNA evidence supports Beadle, the opposite of Mangelsdorf's view.",
    "2": "Mangelsdorf's view was part of a controversy that lasted for decades before the genetic studies settled it.",
    "3": "The crossing of maize and teosinte was Beadle's argument, not Mangelsdorf's."
   },
   "rule": "An inference must follow from stated facts. Combine two statements (who opposed whom, and who was proved right) to reach the conclusion.",
   "trap": {
    "bad": "based on crossing maize with teosinte",
    "badNote": "Crossing is mentioned in the same paragraph as Mangelsdorf.",
    "good": "no longer widely accepted",
    "goodNote": "The evidence went Beadle's way, against Mangelsdorf."
   }
  },
  "passage": "R07-P4",
  "highlight": null
 },
 {
  "id": "R07-P4-07",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, the gene teosinte branched1 affects the plant by",
  "options": [
   "limiting side branches so that the plant forms a few large ears",
   "removing the hard casing that surrounds each kernel",
   "causing the ripe ears to shatter and scatter their kernels",
   "increasing the number of branches on each stalk"
  ],
  "answer": 0,
  "explanation": "The passage says the gene holds back side branches, so the plant puts its resources into a few large ears.",
  "ex": {
   "hint": "teosinte branched1 \"suppresses the growth of side branches\" → few large ears",
   "evidence": "One of them, known as teosinte branched1, suppresses the growth of side branches, concentrating the plant's resources in a few large ears",
   "keys": [
    "suppresses the growth of side branches",
    "a few large ears"
   ],
   "check": "Find the gene's name in paragraph 3 and read what comes right after it.",
   "why": "The passage says the gene holds back side branches, so the plant puts its resources into a few large ears.",
   "ws": [
    [
     "suppresses",
     "holds back, limits"
    ],
    [
     "another",
     "a second gene with a different job begins"
    ]
   ],
   "others": {
    "1": "Changing the casing is the job of \"another\" gene, not teosinte branched1.",
    "2": "Shattering ears belong to wild teosinte; no gene in the passage is said to cause it.",
    "3": "This is the reverse: the gene suppresses branches instead of adding them."
   },
   "rule": "For a stated detail, find the exact sentence and match its meaning; watch for details that belong to a neighboring item.",
   "trap": {
    "bad": "removing the hard casing",
    "badNote": "It is in the same sentence, right after the semicolon.",
    "good": "fewer side branches, a few large ears",
    "goodNote": "\"another\" signals that the casing is a different gene."
   }
  },
  "passage": "R07-P4",
  "highlight": null
 },
 {
  "id": "R07-P4-08",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"complements\" in paragraph 4 is closest in meaning to",
  "options": [
   "contradicts",
   "adds to",
   "praises",
   "replaces"
  ],
  "answer": 1,
  "explanation": "The cobs and starch traces support and extend the genetic account, so archaeology adds to the picture.",
  "ex": {
   "hint": "\"Archaeology complements this picture\" + finds that agree with the DNA evidence → adds to",
   "evidence": "Archaeology complements this picture.",
   "keys": [
    "complements this picture"
   ],
   "check": "Check whether the archaeological finds agree or disagree with the genetic picture in paragraph 3.",
   "why": "The cobs and starch traces support and extend the genetic account, so archaeology adds to the picture.",
   "ws": [
    [
     "this picture",
     "refers back to the genetic findings of paragraph 3"
    ],
    [
     "push the record back even earlier",
     "archaeology extends the story"
    ]
   ],
   "others": {
    "0": "The finds agree with the genetic account; nothing in paragraph 4 contradicts it.",
    "2": "This is the sound-alike trap \"compliment\"; archaeology does not praise anything.",
    "3": "Archaeology works alongside the DNA evidence; it does not take its place."
   },
   "rule": "Watch for sound-alike words (complement / compliment). Decide meaning from what the paragraph actually does.",
   "trap": {
    "bad": "praises",
    "badNote": "\"Complement\" sounds like \"compliment.\"",
    "good": "adds to",
    "goodNote": "The finds support and extend the DNA picture."
   }
  },
  "passage": "R07-P4",
  "highlight": "complements"
 },
 {
  "id": "R07-P4-09",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Tone & attitude",
  "question": "The author's attitude toward Beadle's view of the origin of maize can best be described as",
  "options": [
   "doubtful, because maize and teosinte look so different",
   "approving, because later evidence supports it",
   "neutral, because the debate remains open",
   "critical, because it ignored archaeological evidence"
  ],
  "answer": 1,
  "explanation": "The author presents the DNA evidence as having settled the debate for Beadle and then adds archaeological support, so the author clearly accepts his view.",
  "ex": {
   "hint": "\"largely settled the question in Beadle's favor\" → the author accepts Beadle's view",
   "evidence": "Genetic evidence has largely settled the question in Beadle's favor.",
   "keys": [
    "in Beadle's favor"
   ],
   "check": "Look for evaluative words the author uses when reporting the outcome of the debate.",
   "why": "The author presents the DNA evidence as having settled the debate for Beadle and then adds archaeological support, so the author clearly accepts his view.",
   "ws": [
    [
     "largely settled",
     "the author treats the debate as decided"
    ],
    [
     "complements this picture",
     "more evidence agreeing with Beadle"
    ]
   ],
   "others": {
    "0": "The different appearance is described only as a first impression (\"At first glance\"), which the later evidence overturns.",
    "2": "The author says the question has been largely settled, not that it remains open.",
    "3": "The author never criticizes Beadle; archaeology is presented as agreeing with his view."
   },
   "rule": "Tone comes from the author's own judgments. Words like \"settled\" and \"in favor\" show acceptance.",
   "trap": {
    "bad": "doubtful, because they look so different",
    "badNote": "The passage stresses how unlike the two plants seemed.",
    "good": "approving, because evidence supports it",
    "goodNote": "\"At first glance\" signals a view the author later corrects."
   }
  },
  "passage": "R07-P4",
  "highlight": null
 },
 {
  "id": "R07-P4-10",
  "section": "reading",
  "part": "Reading: Passage 4",
  "topic": "Reading: Preceding or following topic",
  "question": "The paragraph following the passage most likely discusses",
  "options": [
   "the discovery of the gene teosinte branched1",
   "the later career of George Beadle",
   "the reasons that teosinte ears shatter when ripe",
   "the role of maize in the diet and culture of early American societies"
  ],
  "answer": 3,
  "explanation": "The passage ends by saying maize had become the basis of the diet in many societies, so the next paragraph would most likely describe that role.",
  "ex": {
   "hint": "Last sentence: maize became the foundation of the diet in many societies → next: maize in those societies",
   "evidence": "By the time maize had spread south into South America and north into what is now the southwestern United States, it had become the foundation of the diet in many societies.",
   "keys": [
    "the foundation of the diet in many societies"
   ],
   "check": "Read the last sentence of the passage; it usually introduces the next topic.",
   "why": "The passage ends by saying maize had become the basis of the diet in many societies, so the next paragraph would most likely describe that role.",
   "ws": [
    [
     "By the time",
     "moves the story forward to a later period"
    ],
    [
     "the foundation of the diet",
     "the new idea the next paragraph would develop"
    ]
   ],
   "others": {
    "0": "The gene was already covered in paragraph 3; the passage has moved past it.",
    "1": "Beadle appears only in the debate of paragraphs 2 and 3; the ending does not point back to him.",
    "2": "Shattering is a detail from paragraph 2, not the idea the final sentence opens up."
   },
   "rule": "The following paragraph usually develops the new idea introduced in the passage's final sentence, not a topic already discussed.",
   "trap": {
    "bad": "the discovery of teosinte branched1",
    "badNote": "The gene is a striking detail from earlier in the passage.",
    "good": "maize in the diet of early societies",
    "goodNote": "The final sentence opens exactly this topic."
   }
  },
  "passage": "R07-P4",
  "highlight": null
 },
 {
  "id": "R07-P5-01",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Main idea",
  "question": "What does the passage mainly discuss?",
  "options": [
   "How scholars gradually learned to read Maya writing",
   "Why Spanish missionaries destroyed most Maya books",
   "The long rivalry between Eric Thompson and Yuri Knorozov",
   "The Maya calendar and its base-twenty arithmetic"
  ],
  "answer": 0,
  "explanation": "The passage starts with a script nobody could read and follows each step until scholars can read most inscriptions, so it is about the whole decipherment.",
  "ex": {
   "hint": "P1 script unreadable → P2 numbers only → P3 new ideas → P4 most texts read = the story of the decipherment",
   "evidence": "Zealous missionaries had burned nearly all Maya books, and by the nineteenth century no living person could read the script",
   "keys": [
    "no living person could read the script"
   ],
   "check": "Read the first and last sentence of each paragraph and find the one idea that runs through all four.",
   "why": "The passage starts with a script nobody could read and follows each step until scholars can read most inscriptions, so it is about the whole decipherment.",
   "ws": [
    [
     "no living person could read the script",
     "the problem the passage sets out to explain"
    ],
    [
     "scholars can now read most known inscriptions",
     "the end point of the story"
    ]
   ],
   "others": {
    "1": "The burning of books is one sentence in paragraph 1; the passage does not explain the missionaries' reasons.",
    "2": "Thompson and Knorozov are two people in the story; their conflict is only part of paragraphs 2 to 4.",
    "3": "The calendar and base-twenty counting appear only in paragraph 2."
   },
   "rule": "The main idea must cover every paragraph; an option that fits only one paragraph or one person is too narrow.",
   "trap": {
    "bad": "The rivalry between Thompson and Knorozov",
    "badNote": "Both men are named more than once, so the conflict looks central.",
    "good": "How scholars learned to read Maya writing",
    "goodNote": "Only this option also covers Landa, Förstemann, Proskouriakoff and Palenque."
   }
  },
  "passage": "R07-P5",
  "highlight": null
 },
 {
  "id": "R07-P5-02",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"resurfaced\" in paragraph 1 is closest in meaning to",
  "options": [
   "was copied",
   "was rewritten",
   "was translated",
   "reappeared"
  ],
  "answer": 3,
  "explanation": "The manuscript had been out of sight for about three hundred years and then was found in a library, so it reappeared.",
  "ex": {
   "hint": "resurfaced = came back into view after being lost → reappeared",
   "evidence": "When his manuscript resurfaced in a Madrid library in the 1860s, however, efforts to read texts letter by letter yielded only nonsense",
   "keys": [
    "resurfaced in a Madrid library"
   ],
   "check": "Ask what happens to a centuries-old manuscript that scholars suddenly start using again.",
   "why": "The manuscript had been out of sight for about three hundred years and then was found in a library, so it reappeared.",
   "ws": [
    [
     "in a Madrid library in the 1860s",
     "found again in a place, long after it was written"
    ],
    [
     "When his manuscript",
     "the thing that came back into view"
    ]
   ],
   "others": {
    "0": "Nothing says anyone copied the manuscript; it was found.",
    "1": "The text was not changed; scholars used Landa's list as he left it.",
    "2": "Translation is about language; the sentence is about the manuscript being found."
   },
   "rule": "For a vocabulary question, replace the word with each option and keep the one that fits the whole sentence, not just the topic.",
   "trap": {
    "bad": "was translated",
    "badNote": "The passage is about reading a script, so a word about language feels right.",
    "good": "reappeared",
    "goodNote": "re- (again) + surface (come up): it came to light again."
   }
  },
  "passage": "R07-P5",
  "highlight": "resurfaced"
 },
 {
  "id": "R07-P5-03",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, Diego de Landa's account of Yucatán contained",
  "options": [
   "a description of how Maya books were made",
   "a translation of a complete Maya codex",
   "a list pairing Spanish letters with Maya signs",
   "a record of the dates of Maya kings"
  ],
  "answer": 2,
  "explanation": "The passage says Landa recorded a supposed alphabet that matched Spanish letters with glyphs, which is a list pairing letters with signs.",
  "ex": {
   "hint": "Landa → \"pairing Spanish letters with glyphs\" → a letter-and-sign list",
   "evidence": "In an account of Yucatán he recorded what he believed was a Maya alphabet, pairing Spanish letters with glyphs drawn by a native informant",
   "keys": [
    "what he believed was a Maya alphabet",
    "pairing Spanish letters with glyphs"
   ],
   "check": "Scan paragraph 1 for the name Yucatán and read that sentence only.",
   "why": "The passage says Landa recorded a supposed alphabet that matched Spanish letters with glyphs, which is a list pairing letters with signs.",
   "ws": [
    [
     "pairing",
     "matching two things one to one"
    ],
    [
     "what he believed was",
     "his idea, later shown to be wrong"
    ]
   ],
   "others": {
    "0": "The passage never explains how Maya books were made.",
    "1": "Landa burned books; he did not translate a codex. The codex in the passage is the one in Dresden.",
    "3": "Dates of kings come from monuments studied by Proskouriakoff, not from Landa."
   },
   "rule": "For a stated detail, find the key word from the question in the passage and choose the option that restates that sentence.",
   "trap": {
    "bad": "a translation of a complete Maya codex",
    "badNote": "Codex and Landa are both in the passage, so the option sounds familiar.",
    "good": "a list pairing Spanish letters with Maya signs",
    "goodNote": "The passage speaks of letters and glyphs, not of a whole book."
   }
  },
  "passage": "R07-P5",
  "highlight": null
 },
 {
  "id": "R07-P5-04",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Vocabulary in context",
  "question": "The word \"lopsided\" in paragraph 2 is closest in meaning to",
  "options": [
   "outdated",
   "hopeful",
   "unbalanced",
   "popular"
  ],
  "answer": 2,
  "explanation": "The findings were real but made scholars see only the calendar side of the script and ignore its language side, so the view was unbalanced.",
  "ex": {
   "hint": "lopsided = heavier on one side → unbalanced (only time and gods, no language)",
   "evidence": "These findings were genuine, yet they reinforced a lopsided view of the script",
   "keys": [
    "genuine, yet",
    "lopsided view"
   ],
   "check": "Read the next sentence: it shows what was wrong with the view of the script.",
   "why": "The findings were real but made scholars see only the calendar side of the script and ignore its language side, so the view was unbalanced.",
   "ws": [
    [
     "yet",
     "contrast: true findings, but a flawed result"
    ],
    [
     "concerned chiefly",
     "the view stressed one side only"
    ]
   ],
   "others": {
    "0": "The view was new and widely held then; being old is not the problem.",
    "1": "Hope has nothing to do with the contrast after yet.",
    "3": "The view was popular, but lopsided describes its flaw, not how many held it."
   },
   "rule": "A contrast word such as yet shows the target word carries a negative idea; use the following sentence to see exactly what that is.",
   "trap": {
    "bad": "popular",
    "badNote": "Thompson's view was widely held, so this looks true.",
    "good": "unbalanced",
    "goodNote": "The view stressed time and gods and left out sound, one side only."
   }
  },
  "passage": "R07-P5",
  "highlight": "lopsided"
 },
 {
  "id": "R07-P5-05",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Reference",
  "question": "The words \"His authority\" in paragraph 2 refer to the authority of",
  "options": [
   "Ernst Förstemann",
   "Eric Thompson",
   "Diego de Landa",
   "Yuri Knorozov"
  ],
  "answer": 1,
  "explanation": "The sentence before names Thompson as the dominant scholar who opposed phonetic ideas; his authority is why other proposals were not heard.",
  "ex": {
   "hint": "His → the last man named before it, who \"vigorously opposed\" → Thompson",
   "evidence": "The British scholar Eric Thompson, the dominant Mayanist of the mid-twentieth century, held that the inscriptions concerned chiefly the measurement of time and the worship of deities, and he vigorously opposed any suggestion that the glyphs recorded the sounds of spoken language",
   "keys": [
    "Eric Thompson",
    "the dominant Mayanist",
    "he vigorously opposed"
   ],
   "check": "Look at the sentence just before His and find the man who is its subject.",
   "why": "The sentence before names Thompson as the dominant scholar who opposed phonetic ideas; his authority is why other proposals were not heard.",
   "ws": [
    [
     "the dominant Mayanist",
     "a person with authority"
    ],
    [
     "dissenting proposals",
     "ideas that disagreed with him"
    ]
   ],
   "others": {
    "0": "Förstemann is named earlier in paragraph 2, but the sentence between them is about Thompson.",
    "2": "Landa is in paragraph 1 and lived centuries earlier.",
    "3": "Knorozov is named only in paragraph 3; he made one of the dissenting proposals."
   },
   "rule": "A pronoun usually refers to the nearest earlier noun that makes sense; test it by putting the option in its place.",
   "trap": {
    "bad": "Yuri Knorozov",
    "badNote": "He is the scholar whose idea was not given a fair hearing, so his name comes to mind.",
    "good": "Eric Thompson",
    "goodNote": "The authority belonged to the man who blocked the ideas, not to the man blocked."
   }
  },
  "passage": "R07-P5",
  "highlight": "His authority"
 },
 {
  "id": "R07-P5-06",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: NOT / EXCEPT",
  "question": "According to paragraph 3, Knorozov argued all of the following EXCEPT that",
  "options": [
   "Landa's list was really a partial syllabary",
   "the Maya had borrowed signs from Egyptian writing",
   "some Maya signs stood for entire words",
   "Landa's informant wrote syllables when asked for letters"
  ],
  "answer": 1,
  "explanation": "The passage only says Egyptian hieroglyphs use the same kind of mixture; it never says the Maya took signs from Egypt.",
  "ex": {
   "hint": "Check each option: syllabary ✓, whole words ✓, b → be ✓, borrowed from Egypt ✗",
   "evidence": "Landa's list was not an alphabet at all but a partial syllabary: the informant, asked for the Spanish letter b, had evidently written the sign for the syllable be. Knorozov concluded that the script mixed logograms, signs standing for whole words, with phonetic signs representing syllables, a mixture also used in Egyptian hieroglyphs",
   "keys": [
    "a partial syllabary",
    "the sign for the syllable be",
    "signs standing for whole words"
   ],
   "check": "Find each option in paragraph 3 and cross it out; the one left over is the answer.",
   "why": "The passage only says Egyptian hieroglyphs use the same kind of mixture; it never says the Maya took signs from Egypt.",
   "ws": [
    [
     "also used in",
     "a similarity, not a borrowing"
    ],
    [
     "not an alphabet at all but",
     "Knorozov's main claim"
    ]
   ],
   "others": {
    "0": "Stated: the list was not an alphabet but a partial syllabary.",
    "2": "Stated: logograms are signs standing for whole words.",
    "3": "Stated: asked for the letter b, the informant wrote the syllable be."
   },
   "rule": "In a NOT/EXCEPT question, three options are in the passage; an option that changes a comparison into a cause or a borrowing is a common answer.",
   "trap": {
    "bad": "the Maya had borrowed signs from Egyptian writing",
    "badNote": "Egyptian hieroglyphs are really mentioned, so the option feels stated.",
    "good": "this claim is not in the passage",
    "goodNote": "also used in means the two systems are alike, not that one copied the other."
   }
  },
  "passage": "R07-P5",
  "highlight": null
 },
 {
  "id": "R07-P5-07",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Stated detail",
  "question": "According to the passage, what did Proskouriakoff observe about the dates at Piedras Negras?",
  "options": [
   "They were carved only on temples and never on monuments.",
   "They matched the calendar cycles in the Dresden codex.",
   "They marked eclipses and other events in the sky.",
   "They fell into groups that each fit within one lifetime."
  ],
  "answer": 3,
  "explanation": "The passage says the dates formed groups no longer than a human life, which is what the option restates.",
  "ex": {
   "hint": "Piedras Negras → \"groups, none spanning more than a human lifetime\"",
   "evidence": "the dates on monuments at Piedras Negras fell into groups, none spanning more than a human lifetime, each beginning with a birth followed by an accession to the throne",
   "keys": [
    "fell into groups",
    "none spanning more than a human lifetime"
   ],
   "check": "Scan paragraph 3 for Piedras Negras and read what the dates did.",
   "why": "The passage says the dates formed groups no longer than a human life, which is what the option restates.",
   "ws": [
    [
     "none spanning more than",
     "a limit on length"
    ],
    [
     "each beginning with a birth",
     "a life story, not astronomy"
    ]
   ],
   "others": {
    "0": "The passage says the dates were on monuments, the opposite of this option.",
    "1": "The Dresden codex belongs to Förstemann's work in paragraph 2, not to Proskouriakoff.",
    "2": "Events in the sky fit Thompson's old view; Proskouriakoff found births and accessions."
   },
   "rule": "For a detail question, match the option to the exact sentence; an option that brings in another scholar's idea is a trap.",
   "trap": {
    "bad": "They marked eclipses and other events in the sky.",
    "badNote": "Maya dates and astronomy are often linked, and Thompson held that view.",
    "good": "groups that each fit within one lifetime",
    "goodNote": "Births and accessions are events in people's lives."
   }
  },
  "passage": "R07-P5",
  "highlight": null
 },
 {
  "id": "R07-P5-08",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Inference",
  "question": "It can be inferred from paragraph 4 that Thompson's death in 1975",
  "options": [
   "ended serious study of the Maya calendar",
   "removed a major obstacle to phonetic readings",
   "led Proskouriakoff to give up her historical approach",
   "delayed the scholarly conference held at Palenque"
  ],
  "answer": 1,
  "explanation": "Thompson fought phonetic readings until he died, and they were widely accepted only afterward, so his death took away the main barrier to them.",
  "ex": {
   "hint": "he attacked phonetic readings for life + only after his death did they gain acceptance → he was the obstacle",
   "evidence": "he attacked phonetic readings for the rest of his life, and only after his death in 1975 did they gain broad acceptance",
   "keys": [
    "attacked phonetic readings",
    "only after his death in 1975"
   ],
   "check": "Link what Thompson did while alive with what happened after he died.",
   "why": "Thompson fought phonetic readings until he died, and they were widely accepted only afterward, so his death took away the main barrier to them.",
   "ws": [
    [
     "only after",
     "the change waited for this event"
    ],
    [
     "for the rest of his life",
     "his opposition never stopped"
    ]
   ],
   "others": {
    "0": "Nothing says study of the calendar ended; paragraph 4 is about phonetic readings gaining acceptance.",
    "2": "Proskouriakoff's approach was used at Palenque and Thompson accepted it; she did not give it up.",
    "3": "The Palenque conference was in 1973, two years before his death."
   },
   "rule": "An inference answer is not written word for word but follows directly from two stated facts; check dates and names against the passage.",
   "trap": {
    "bad": "delayed the scholarly conference held at Palenque",
    "badNote": "The conference is in the same paragraph, right after his death is mentioned.",
    "good": "removed a major obstacle to phonetic readings",
    "goodNote": "1973 comes before 1975, and acceptance came only after he died."
   }
  },
  "passage": "R07-P5",
  "highlight": null
 },
 {
  "id": "R07-P5-09",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Author's purpose",
  "question": "Why does the author mention the 1973 conference at Palenque?",
  "options": [
   "To show how joining two new approaches brought quick results",
   "To show where Thompson finally accepted phonetic readings",
   "To identify the place where Landa's manuscript was found",
   "To explain why some inscriptions still cannot be read"
  ],
  "answer": 0,
  "explanation": "The author uses the conference as an example of the two new ideas working together, producing a king list in days and spreading quickly.",
  "ex": {
   "hint": "combining Knorozov's method with Proskouriakoff's approach + within days → proof that the new ideas worked fast",
   "evidence": "a small group combining Knorozov's method with Proskouriakoff's historical approach reconstructed, within days, a sequence of that city's kings. Their success proved contagious",
   "keys": [
    "combining Knorozov's method with Proskouriakoff's historical approach",
    "within days",
    "Their success proved contagious"
   ],
   "check": "Ask what the Palenque example proves about the two ideas from paragraph 3.",
   "why": "The author uses the conference as an example of the two new ideas working together, producing a king list in days and spreading quickly.",
   "ws": [
    [
     "combining",
     "two approaches used together"
    ],
    [
     "within days",
     "the results came fast"
    ]
   ],
   "others": {
    "1": "Thompson attacked phonetic readings for the rest of his life; he never accepted them.",
    "2": "Landa's manuscript was found in a Madrid library, not at Palenque.",
    "3": "The paragraph stresses that most inscriptions can now be read, not why some cannot."
   },
   "rule": "For an author's purpose question, ask what the example proves for the paragraph's main point, not just what it says.",
   "trap": {
    "bad": "To show where Thompson finally accepted phonetic readings",
    "badNote": "Thompson is named just before the conference, so readers link them.",
    "good": "joining two new approaches brought quick results",
    "goodNote": "The sentence names both Knorozov and Proskouriakoff and says within days."
   }
  },
  "passage": "R07-P5",
  "highlight": null
 },
 {
  "id": "R07-P5-10",
  "section": "reading",
  "part": "Reading: Passage 5",
  "topic": "Reading: Organization & location",
  "question": "Which of the following best describes the organization of the passage?",
  "options": [
   "A long-standing problem is described, followed by the steps that solved it.",
   "Two competing theories are described, and the author rejects both.",
   "A single discovery is presented, and its causes are then analyzed.",
   "Several examples are listed to support a definition of writing."
  ],
  "answer": 0,
  "explanation": "Paragraph 1 sets out a script nobody could read, paragraphs 2 and 3 give the steps toward reading it in time order, and paragraph 4 shows the problem largely solved.",
  "ex": {
   "hint": "P1 no one could read it (problem) → P2-P4 numbers, syllables, history, Palenque (steps) → most texts read (solved)",
   "evidence": "Their success proved contagious; scholars can now read most known inscriptions, which record royal marriages, wars, alliances and rituals",
   "keys": [
    "scholars can now read most known inscriptions"
   ],
   "check": "Label each paragraph in a few words, then compare the pattern with the options.",
   "why": "Paragraph 1 sets out a script nobody could read, paragraphs 2 and 3 give the steps toward reading it in time order, and paragraph 4 shows the problem largely solved.",
   "ws": [
    [
     "no living person could read the script",
     "the problem"
    ],
    [
     "Progress came first",
     "the first step of the solution"
    ],
    [
     "scholars can now read",
     "the problem is solved"
    ]
   ],
   "others": {
    "1": "The author accepts Knorozov's and Proskouriakoff's ideas; only Thompson's view is shown to be lopsided.",
    "2": "The passage covers many discoveries over a century, not one discovery and its causes.",
    "3": "The passage defines no general idea of writing; it tells the history of one script."
   },
   "rule": "For an organization question, summarize each paragraph first; the right option matches the order of those summaries, not just one part.",
   "trap": {
    "bad": "Two competing theories are described, and the author rejects both.",
    "badNote": "Thompson's view and Knorozov's view do compete in the passage.",
    "good": "A problem is described, followed by the steps that solved it",
    "goodNote": "The author sides with the new ideas and ends with the script read."
   }
  },
  "passage": "R07-P5",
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
 },
 "R02-P1": {
  "title": "The Pony Express",
  "paragraphs": [
   "Before 1860, sending a letter from the eastern United States to California was a slow process. Mail traveled by ship, either around the southern tip of South America or across Panama, or it was carried overland by stagecoach. A letter could take weeks or even months to arrive. To many Americans, California seemed remote, even though it had become a state in 1850. As its population grew rapidly after the gold rush, businesspeople and government officials demanded a faster way to send messages across the continent.",
   "In April 1860, the freight company of Russell, Majors, and Waddell answered that demand by launching the Pony Express. Its route stretched nearly 2,000 miles from St. Joseph, Missouri, to Sacramento, California. The system depended on three things: a chain of relay stations about ten to fifteen miles apart, a supply of fresh horses, and a light leather mail cover called a mochila. It fit over the saddle and could be moved from one horse to another in seconds. With this arrangement, the Pony Express could carry a letter across the West in about ten days.",
   "Pony Express riders were usually young and small, since a lighter rider allowed a horse to run fast for longer distances. Each rider covered about 75 to 100 miles before handing the mail to the next rider, and the work was grueling. Riders crossed deserts, mountains, and rivers, rode through the night and in bad weather, and sometimes faced attacks. Stories about these riders made them popular heroes, and later writers often exaggerated their adventures.",
   "Despite its fame, the Pony Express was a financial failure. The service was expensive to operate, and its fees were too high for most ordinary customers. Its fate was sealed in October 1861, when workers completed the transcontinental telegraph line, which could send a message across the country in minutes rather than days. Within a few days, the Pony Express stopped operating. Today, it is remembered less for its business record than as a symbol of the daring spirit of the American West."
  ],
  "n": 1
 },
 "R02-P2": {
  "title": "The Erie Canal and the Growth of New York",
  "paragraphs": [
   "In the early nineteenth century, moving goods between the Atlantic coast and the growing settlements west of the Appalachian Mountains was slow and expensive. Farm products from the Great Lakes region had to be hauled by wagon over rough roads, a journey that could take weeks and sometimes cost more than the goods themselves were worth. Many people dreamed of an artificial waterway that would link the Hudson River with Lake Erie, and DeWitt Clinton, who later became governor of New York, championed the idea with great energy. Skeptics mocked the plan as \"Clinton's Ditch,\" and when the federal government declined to pay for it, the state of New York decided to finance the project by itself.",
   "Construction began in 1817 and was completed in 1825. When finished, the canal stretched more than 350 miles from Albany, on the Hudson, to Buffalo, on the shore of Lake Erie. Much of the digging was done with picks, shovels, and teams of horses by local farmers and by immigrants, a large number of whom came from Ireland. Because the land near Lake Erie is considerably higher than the land along the Hudson, engineers built a series of locks, water-filled chambers that lift or lower boats from one level to the next. Few of the builders had any formal training, so many of them learned engineering on the job.",
   "The canal's effects were felt almost at once. The cost of shipping freight between Buffalo and New York City fell sharply, and shipments reached the coast far more quickly than before. Farmers in western New York and Ohio began sending their grain east by water, while manufactured goods traveled west to frontier markets. New York City soon became the busiest port in the nation, surpassing rivals such as Boston, Philadelphia, and Baltimore. Towns along the route, including Rochester and Syracuse, grew from small villages into thriving cities.",
   "The canal also influenced the settlement of the Midwest, since thousands of families used it to travel west in search of farmland. Its success encouraged other states to launch canal projects of their own, although few proved as profitable as the Erie. Within a few decades, however, a faster and more flexible form of transportation had begun to challenge the canal's position: the railroad."
  ],
  "n": 2
 },
 "R02-P3": {
  "title": "Checks and balances in the U.S. Constitution",
  "paragraphs": [
   "The framers of the U.S. Constitution, meeting in Philadelphia in 1787, were deeply wary of concentrated power. Having recently fought a war against a monarch they regarded as tyrannical, and having witnessed the weaknesses of the Articles of Confederation, they sought a government strong enough to govern yet restrained enough to protect liberty. Their solution, influenced by the French philosopher Montesquieu, was to divide authority among three separate branches, the legislative, the executive, and the judicial, and to give each branch ways to limit the others. This arrangement is commonly known as the system of checks and balances.",
   "Congress, the legislative branch, holds the power to make laws, but its authority is far from absolute. A bill passed by both the House of Representatives and the Senate must be sent to the president, who may sign it or veto it. A veto, however, is not necessarily final: Congress can override it with a two-thirds vote in each chamber, a threshold that is difficult but not impossible to reach. Congress also controls federal spending, and the Senate must approve many presidential appointments, including cabinet members and federal judges, as well as treaties negotiated by the executive.",
   "The judiciary provides a further safeguard. Federal judges, once confirmed, serve during \"good behavior,\" which in practice means that they may hold office for life, an arrangement designed to shield them from political pressure. Through the power of judicial review, the courts can declare a law or an executive action unconstitutional. Interestingly, this power is not spelled out in the Constitution itself; it was asserted by the Supreme Court in Marbury v. Madison in 1803 and has since become a cornerstone of American government. Yet the courts are themselves checked, since Congress may impeach and remove judges, and the Constitution can be amended to overturn a judicial interpretation.",
   "Critics have sometimes complained that this intricate design makes government slow and prone to deadlock. To many of the framers, however, such friction was not a flaw but a deliberate feature. James Madison argued in The Federalist that \"ambition must be made to counteract ambition,\" reasoning that officials jealous of their own branch's powers would resist encroachments by the others. In this view, a certain degree of inefficiency is a modest price to pay for preventing any single faction from dominating the nation."
  ],
  "n": 3
 },
 "R02-P4": {
  "title": "The Homestead Act and the Great Plains",
  "paragraphs": [
   "For decades before the Civil War, proposals to give public land in the West to ordinary settlers stalled in Congress. Much of the opposition came from Southern lawmakers, who feared that a wave of small, independent farmers would populate the new territories and eventually create free states hostile to slavery. When the Southern states seceded in 1860 and 1861, that resistance effectively disappeared, and in 1862 President Abraham Lincoln signed the Homestead Act into law.",
   "The terms of the act were remarkably generous and, for their era, unusually inclusive. Any person who headed a family or was at least twenty-one years old, including unmarried women and widows, could file a claim to 160 acres of federal land, known as a quarter section, provided that the applicant was a citizen or had declared the intention to become one. The law stipulated that each claimant live on the land for five years, build a dwelling there, and bring part of the acreage under cultivation. Once these conditions were met, the homesteader paid a modest filing fee and received full title to the property, which could then be sold, mortgaged, or passed on to heirs. Alternatively, after only six months of residence, a settler could purchase the claim outright at $1.25 per acre.",
   "Taking advantage of these terms on the Great Plains, however, demanded considerable ingenuity. The region was largely treeless, so many newcomers cut blocks of prairie turf to build sod houses and burned dried cornstalks or animal dung for fuel. Water posed an even greater challenge. A quarter section that could comfortably sustain a family in Ohio often proved inadequate on the Plains, where rainfall was scant and notoriously erratic. Windmills that pumped groundwater, barbed wire that made fencing possible without timber, and dry-farming methods gradually made settlement more viable, yet a substantial share of claimants abandoned their homesteads before completing the required five years.",
   "The act's legacy is therefore ambiguous. Speculators and cattle companies exploited its loopholes, sometimes paying individuals to file claims that were handed over to them, and railroads received far larger tracts of public land through separate grants. Moreover, the land opened to homesteaders had been taken from Native American nations, whose dispossession the law accelerated. Nevertheless, the act moved an immense area into private hands and helped entrench the ideal of the independent family farm. Recognizing that 160 acres was poorly suited to arid country, Congress eventually passed several laws that enlarged the acreage available to settlers farther west."
  ],
  "n": 4
 },
 "R02-P5": {
  "title": "The Seventeenth Amendment and the direct election of senators",
  "paragraphs": [
   "Under the Constitution as originally ratified, senators were not chosen directly by the voters but were elected by the legislatures of their states. Many framers believed that experienced legislators would select more seasoned statesmen than the general electorate might, and that the method would give state governments a tangible stake in the new national system. In addition, a chamber insulated from immediate popular pressure was expected to temper the more impetuous inclinations of the House of Representatives.",
   "By the late nineteenth century, however, the system had come under mounting criticism. Rival factions in a legislature sometimes deadlocked for months, occasionally leaving a state with a vacant seat for long periods, and such protracted contests also distracted legislators from the ordinary business of lawmaking. Critics further charged that wealthy corporate interests could secure seats by courting, and in some notorious cases bribing, a small number of legislators, whose votes were far easier to influence than those of an entire electorate. In 1906 a series of magazine articles by the journalist David Graham Phillips intensified these suspicions.",
   "Reformers pursued change along several avenues. The House repeatedly approved proposed amendments for popular election, but the Senate, whose members owed their positions to the existing method, declined to act on them. Frustrated, a number of states devised ways to circumvent the obstacle. Under the so-called Oregon system, voters stated their preference for senator in a primary, and candidates for the legislature were encouraged to pledge that they would honor the popular choice, so that many senators were in effect selected by the voters. Meanwhile, a growing number of state legislatures petitioned Congress for a national convention to propose amendments, a prospect that many senators regarded with apprehension, since such a body might not confine itself to a single question.",
   "Confronted with this mounting pressure, the Senate at last relented. Congress approved the Seventeenth Amendment in 1912, and the requisite three-fourths of the states ratified it the following year. The amendment provides that senators shall be elected by the people of each state and allows a legislature to let the governor fill a vacancy temporarily until an election is held.",
   "Assessments of the reform remain divided. Supporters contend that it made the Senate more accountable to the citizens it represents and ended the deadlocks that had disrupted state legislatures. Skeptics, by contrast, maintain that it diminished the influence of state governments, an outcome they believe the framers had deliberately sought to prevent. Whichever view one finds more persuasive, the amendment fundamentally altered the relationship between the Senate and the electorate."
  ],
  "n": 5
 },
 "R03-P1": {
  "title": "The honeybee waggle dance",
  "paragraphs": [
   "A honeybee colony depends on a small group of foragers to find nectar and pollen for thousands of nestmates. When a forager discovers a rich patch of flowers, it does not keep the discovery to itself. Instead, it returns to the hive and performs a series of movements known as the waggle dance. Research by the Austrian scientist Karl von Frisch showed that the dance carries surprisingly precise information about where food can be found.",
   "The dance takes place on the vertical surface of the honeycomb, in the darkness of the hive. The dancer runs forward in a straight line while shaking its abdomen from side to side. It then circles back to its starting point and repeats the run, turning alternately to the right and to the left, so that its path resembles a figure eight. The direction of this run carries the message. If the bee waggles straight up the comb, the food lies in the same direction as the sun. If it waggles at an angle to the right of vertical, the flowers lie at that same angle to the right of the sun.",
   "Distance is communicated in a different way. The longer each waggle run lasts, the farther away the food source is. For flowers close to the hive, foragers often perform a simpler round dance instead, which tells nestmates to search nearby without indicating an exact direction. The energy of the performance also matters. A bee that has found an especially sweet source dances more vigorously and repeats the pattern more times, attracting more recruits.",
   "Because the hive is dark, the other workers cannot simply watch the dancer. They follow behind it, sensing the vibrations and air currents it produces, and they pick up the scent of the flowers clinging to its body. Remarkably, the system even accounts for time, since foragers adjust the angle of their dance as the sun moves across the sky. Such a compact and flexible code is one of the most elegant examples of animal communication known to biologists."
  ],
  "n": 1
 },
 "R03-P2": {
  "title": "Tardigrades and survival in extreme conditions",
  "paragraphs": [
   "Tardigrades are tiny invertebrate animals that rarely grow longer than a millimeter. Because of their plump bodies, slow walk, and eight stubby legs, early naturalists nicknamed them \"water bears.\" Tardigrades have been found almost everywhere on Earth, from mountaintops to deep ocean floors. Many familiar species live in the thin films of water that cling to mosses and lichens. Such habitats are far from stable, since a clump of moss may be soaked by rain one day and completely dry the next.",
   "To cope with these changes, many tardigrades can enter a state called cryptobiosis, in which the signs of life almost disappear. As its surroundings dry out, the animal pulls in its head and legs and curls into a compact, barrel-shaped form known as a tun. It then loses nearly all of the water in its body, and its metabolism slows to a level so low that it is difficult to measure. In this condition, a tardigrade may remain dormant for years. When water returns, it can rehydrate and begin moving again within a few hours.",
   "While in the tun state, tardigrades are remarkably hardy. Experiments show that they can endure temperatures close to absolute zero as well as doses of radiation far stronger than those that would kill a human. In one well-known study, dried tardigrades were carried into orbit and exposed to the vacuum of space. After returning to Earth, some of them revived, and a few even produced healthy offspring.",
   "Scientists are still investigating how these animals protect their cells. Some species build up a sugar called trehalose, which is thought to help hold cell structures in place as water leaves. Others produce unusual proteins that turn into a glassy, gel-like material inside their cells, and one protein appears to shield DNA from radiation damage. However, tardigrades do not actually thrive in harsh conditions; they simply wait them out. Active tardigrades are fairly fragile, and many die if their surroundings dry too quickly for a tun to form. For this reason, some researchers see tardigrades less as invincible creatures than as models of how living material can be kept intact without water, an idea that has attracted attention from scientists who develop ways to store vaccines and other delicate medical products."
  ],
  "n": 2
 },
 "R03-P3": {
  "title": "Mimicry in Butterflies: Batesian and Müllerian",
  "paragraphs": [
   "Many butterflies protect themselves from birds and other predators not by hiding but by advertising. Species that contain bitter or toxic chemicals, often absorbed from the plants their caterpillars eat, tend to display bold patterns of orange, yellow, or black. A bird that tastes one soon avoids others that look alike. In the nineteenth century, naturalists exploring tropical forests realized that this lesson could be exploited, and their observations led to two classic explanations of mimicry.",
   "The first came from the English naturalist Henry Walter Bates, who worked for years in the Amazon. Bates noticed that certain harmless butterflies closely resembled unrelated species that birds found distasteful. In Batesian mimicry, the edible mimic gains protection by copying a dangerous model, while the model gains nothing and may even suffer, since predators that eat a tasty mimic are slower to learn the warning. The arrangement works best when mimics are scarce relative to the species they copy. If mimics become too common, birds learn to ignore the signal. In several swallowtail species, only the females are mimics, while the males retain the coloring of their ancestors.",
   "Later, the German naturalist Fritz Müller, working in Brazil, offered a different explanation for resemblances among species that are all distasteful. Predators kill a number of butterflies while learning to avoid a pattern. When two or more distasteful species share the same pattern, this cost is divided among them, so each species loses fewer members. Every participant is thus both model and mimic. The Heliconius butterflies of Central and South America provide a striking example: species that are not closely related match one another precisely, and where the pattern of one species changes from region to region, the pattern of its partner changes as well.",
   "The two types are often treated as opposites, but real cases do not always fall neatly into one type. The North American viceroy was long cited as a Batesian mimic of the monarch, whose caterpillars feed on toxic milkweed. Later feeding experiments, however, showed that viceroys can themselves be unpleasant to birds, suggesting that the relationship is at least partly Müllerian. Because palatability varies among species and even among individuals, many biologists now view the two forms of mimicry as ends of a continuum rather than as separate boxes. Either way, the patterns first described by Bates and Müller remain among the clearest demonstrations of natural selection acting on appearance."
  ],
  "n": 3
 },
 "R03-P4": {
  "title": "Mycorrhizal fungi and plant roots",
  "paragraphs": [
   "Beneath almost any forest or farm field lies a partnership that few people ever see. The roots of the great majority of land plants are joined to the threadlike bodies of certain soil fungi, forming a combined structure called a mycorrhiza. Far from being a curiosity, this association is the rule rather than the exception. Fossils of early land plants roughly 400 million years old contain fungal structures strikingly similar to modern mycorrhizae, which suggests that the alliance may have helped plants first colonize bare, nutrient-poor ground.",
   "The relationship is an exchange. Fungal hyphae, filaments far thinner than root hairs, penetrate tiny soil pores and spread well beyond the zone a root can reach. Through this web, the fungus absorbs water and minerals, particularly phosphorus, which moves so slowly through soil that roots alone quickly exhaust the supply around them. It then delivers a portion of these nutrients to its host. In return, the plant supplies the fungus with sugars made by photosynthesis. Host plants therefore gain readier access to phosphorus, and they frequently show improved tolerance of drought and greater resistance to certain root pathogens as well.",
   "Mycologists distinguish two principal forms. In arbuscular mycorrhizae, the more common type, hyphae penetrate cells in the root's outer tissue and branch into minute, treelike structures called arbuscules, where nutrients and sugars are traded. Most grasses, crops, and tropical trees form this partnership. Ectomycorrhizal fungi, by contrast, never enter the root cells; they wrap each root tip in a dense sheath. This type dominates many temperate and northern forests, where it links the roots of pines, oaks, and birches with fungi whose mushrooms appear on the forest floor each autumn. Because one fungus may link several trees at once, some researchers propose that carbon and chemical signals travel among neighbors through these shared threads, a notion popularly dubbed the \"wood wide web.\"",
   "Enthusiasm for this idea has outpaced the evidence, however. Experiments show that some carbon can pass between connected plants, yet how much moves, and whether it meaningfully helps the recipient, remain in lively dispute; claims that trees deliberately nurture their offspring go well beyond what has been demonstrated. Less controversial is the importance of mycorrhizae to agriculture. Repeated plowing tears apart fungal networks, and heavy use of phosphate fertilizer can lead crops to reduce the carbon they allocate to their fungal partners, so that colonization declines. Such findings have prompted agronomists to ask whether farming methods could be adjusted to preserve these ancient allies rather than replace them."
  ],
  "n": 4
 },
 "R03-P5": {
  "title": "Circadian rhythms and the biological clock",
  "paragraphs": [
   "Nearly every living thing, from cyanobacteria to humans, exhibits physiological and behavioral fluctuations that recur approximately once every twenty-four hours. Biologists call these cycles circadian rhythms, from the Latin circa diem, \"about a day.\" Such patterns were long assumed to be passive responses to daylight and darkness. In the eighteenth century, however, a French scientist noticed that the leaves of a mimosa plant kept opening in the morning and folding at dusk even when the plant was confined to a dark cupboard. Because the movements persisted without any signal of sunrise or sunset, the observation hinted that the timing originated within the organism itself.",
   "Modern research has revealed that this internal timekeeper operates at the molecular level. Within cells, certain clock genes are transcribed, and the proteins they encode gradually accumulate. Once sufficiently concentrated, these proteins migrate back into the nucleus and suppress the very genes that produced them. As the inhibitory proteins are slowly degraded, the suppression is lifted and the cycle begins anew. Because each turn of this self-regulating feedback loop takes roughly a day, it furnishes the cell with a dependable means of tracking time, a discovery in fruit flies honored with the 2017 Nobel Prize in Physiology or Medicine.",
   "Left to itself, however, the clock does not keep perfect time. In people isolated from environmental cues, sleep-wake cycles drift, because the intrinsic period of the human clock is, on average, slightly longer than twenty-four hours. The rhythm must therefore be reset, or entrained, daily by external signals termed zeitgebers, German for \"time givers.\" Temperature, mealtimes, and social activity can all serve this function, but light is the most potent. In mammals, specialized retinal cells relay information about ambient brightness to the suprachiasmatic nucleus, a tiny cluster of hypothalamic neurons that acts as a master pacemaker. This structure coordinates clocks in other tissues and governs the release of melatonin, a hormone that rises in darkness.",
   "When internal and external time fall out of step, the consequences can be considerable. Travelers crossing several time zones experience jet lag until their clocks adjust, and night-shift workers may remain chronically misaligned. Epidemiological studies have linked such prolonged disruption to sleep disorders and metabolic problems, although establishing direct causation has proved difficult. Late-evening exposure to bright screens may exacerbate the mismatch. Intriguingly, because some drugs work better at certain hours, physicians have begun exploring chronotherapy, timing treatments to match the body's rhythms. Although this approach remains in its infancy, it illustrates how an ancient biological mechanism may yet reshape modern medicine."
  ],
  "n": 5
 },
 "R04-P1": {
  "title": "How sand dunes form and move",
  "paragraphs": [
   "Sand dunes are among the most familiar features of deserts and coastlines, yet they are far from permanent. A dune is a mound or ridge of sand piled up by the wind. For a dune to form, three conditions are usually needed: a large supply of loose sand, a wind strong enough to move it, and an obstacle or a patch of rough ground where the sand can begin to collect. Once a small pile has started, it slows the air passing over it, and more grains settle in its shelter.",
   "Wind moves sand in a distinctive way. Only the finest particles are carried high into the air as dust. Most sand grains are too heavy for that, so they travel by saltation, a series of short hops close to the ground. A grain is lifted, carried forward a short distance, and then falls, striking other grains and knocking them loose. Larger grains that cannot be lifted at all are pushed slowly along the surface by the impacts of the hopping grains.",
   "These processes give a typical dune its shape. The side that faces the wind, called the windward slope, is long and gentle. Grains are blown up this slope until they reach the crest. The opposite side, known as the slip face, is much steeper. Sand accumulates at the top of the slip face until the pile becomes unstable, and then it slides down in small avalanches. As sand is continually removed from the windward side and deposited on the slip face, the whole dune gradually advances in the direction the wind blows.",
   "The speed of this movement varies greatly. Small dunes can travel many meters in a single year, while very large ones may shift only slightly. This migration can cause serious problems, since moving sand may bury roads, farmland, and even buildings. To slow it down, communities plant grasses and shrubs whose roots hold the sand in place, or they build fences that trap blowing grains. These efforts suggest that, although dunes are shaped by natural forces, human action can sometimes influence where they go."
  ],
  "n": 1
 },
 "R04-P2": {
  "title": "The Gulf Stream",
  "paragraphs": [
   "The Gulf Stream is one of the most powerful ocean currents on Earth. It begins where warm water flows out of the Gulf of Mexico and passes through the Straits of Florida, the channel between southern Florida and Cuba. From there, the current moves northward along the eastern coast of the United States. Near Cape Hatteras, North Carolina, it turns away from the shore and heads northeast across the open Atlantic. The Gulf Stream is warm, fast, and relatively narrow, yet it carries far more water than all of the world's rivers combined.",
   "Sailors noticed the current long before scientists could explain it. In the eighteenth century, Benjamin Franklin, who then served as a postal official in the American colonies, wondered why mail ships sailing from England to America often took much longer than merchant ships making the same trip. He learned from an experienced whaling captain that whalers knew the current well and avoided sailing against it. Franklin later helped publish one of the first printed charts of the Gulf Stream. With such charts, captains could ride the current when traveling east and steer clear of it when sailing west.",
   "Modern oceanographers know that the Gulf Stream is driven mainly by wind and by the rotation of the Earth. Steady winds push surface water around the North Atlantic in a huge circular pattern, and the Earth's spin concentrates the flow along the western edge of the ocean basin, where it becomes fast and narrow. As the warm water moves north, it gives off heat to the air above it, adds moisture to passing weather systems, and can strengthen hurricanes that cross its path.",
   "Popular accounts often claim that the Gulf Stream by itself keeps the winters of western Europe mild. This view is somewhat exaggerated. The current does carry heat toward Europe through its extension, the North Atlantic Current, but many climate scientists point out that prevailing westerly winds, which carry warmth from the ocean onto land, are also important. Even so, the Gulf Stream remains a key part of a larger system of ocean circulation, and researchers continue to watch it closely for signs of change."
  ],
  "n": 2
 },
 "R04-P3": {
  "title": "Lightning and Thunder",
  "paragraphs": [
   "Few natural events are as dramatic as a thunderstorm, yet the processes behind its flashes and booms are still only partly understood. Lightning begins inside towering cumulonimbus clouds, where powerful updrafts carry water droplets high into air that is well below freezing. There, tiny ice crystals collide with larger, softer ice pellets called graupel, and charge passes between them. The lighter crystals, which tend to acquire a positive charge, are swept toward the top of the cloud, while the heavier graupel, carrying a negative charge, accumulates in the lower and middle regions.",
   "When the imbalance between the charges becomes too great, a faint channel of charged air called a stepped leader zigzags downward from the cloud in a series of short jumps. As it nears the ground, tall objects such as trees and buildings send up streamers of their own, and when the two meet, a path is completed. A powerful current then surges along the channel in what is called the return stroke, producing the brilliant flash that observers see. Most flashes, however, never reach the ground; they travel within a cloud or between neighboring clouds.",
   "Thunder is produced by the same return stroke. The current heats the air in the channel to temperatures several times hotter than the surface of the Sun. The superheated air expands so violently that it creates a shock wave, which soon weakens into sound. Because light travels far faster than sound, the flash is seen before the thunder arrives. By counting the seconds between the two and dividing by three, a listener can roughly estimate the distance to the strike in kilometers. The long, rolling character of thunder arises because sound from different parts of the long channel reaches the listener at slightly different times, and echoes from hills and buildings prolong it further.",
   "Although lightning is often viewed simply as a hazard, it also plays a useful role in the natural world. The intense heat of a stroke causes nitrogen and oxygen in the air to combine, forming compounds that rain carries down to the soil, where they help nourish plants. The wildfires it sparks can also help some forests renew themselves. Nevertheless, its dangers should never be underestimated. Because a bolt can strike far from its storm, experts advise that anyone who can hear thunder should seek shelter in a sturdy building or an enclosed vehicle."
  ],
  "n": 3
 },
 "R04-P4": {
  "title": "Karst landscapes and the formation of caves",
  "paragraphs": [
   "In certain regions, the landscape seems to swallow its own rivers. Streams vanish abruptly into the ground, fields are pocked with bowl-shaped depressions called sinkholes, and water reappears as powerful springs miles away. Geologists call such terrain karst, after a limestone region along the border of Slovenia and Italy where it was first studied in detail. Karst develops wherever soluble bedrock, most commonly limestone but also dolomite and gypsum, lies near the surface.",
   "The process that produces karst is chemical rather than mechanical. Rainwater absorbs a little carbon dioxide from the air and far more from soil, where decaying plants and respiring roots keep the gas abundant. The result is a weak solution of carbonic acid. Although feeble compared with laboratory acids, it reacts readily with calcite, the mineral that makes up most limestone, and dissolves it. The attack is not uniform. Water exploits joints and bedding planes, the cracks and layers that divide a rock mass, and gradually enlarges them into channels.",
   "Most large caves originate at or just below the water table, where slowly moving groundwater dissolves limestone along its entire path. Over many millennia, the most efficient routes capture more of the flow and widen into tunnels. If a nearby river later cuts its valley deeper, the water table falls, and these passages drain, leaving air-filled galleries while new conduits begin to form at the lower level. Only then does a cave begin to decorate itself. Water dripping from the ceiling releases carbon dioxide into the cave air; having lost the gas, it can hold less dissolved calcite, and the mineral is deposited in characteristic forms: stalactites that hang from the ceiling, stalagmites that build upward from the floor, and columns where the two eventually join.",
   "Karst is more than a scenic curiosity. Its fractured rock forms aquifers that supply drinking water to a large share of the world's population, yet the same openings that make these aquifers so productive also make them unusually vulnerable. In ordinary sandy aquifers, water percolates slowly through tiny pores, and many contaminants are filtered out along the way. In karst, by contrast, runoff can pour down a sinkhole and travel through open conduits to a well or spring within hours, carrying fertilizer, sewage, or spilled chemicals almost unaltered. Collapsing cavities pose a further hazard to roads and buildings. Protecting such terrain requires knowing where water enters the ground and where it emerges, and hydrologists have devised several ingenious methods for tracing these hidden routes."
  ],
  "n": 4
 },
 "R04-P5": {
  "title": "El Niño and the Southern Oscillation",
  "paragraphs": [
   "Along the coasts of Peru and Ecuador, fishermen noticed that in certain years a current of unusually warm water appeared around the Christmas season, bringing a sharp decline in the anchovy catch. They called the phenomenon El Niño, Spanish for \"the Christ child.\" Today the name refers not to a local current but to a periodic warming of surface waters across the central and eastern tropical Pacific. Meteorologists now recognize that this oceanic warming is inseparable from an atmospheric counterpart, a seesaw in air pressure between the eastern and western Pacific known as the Southern Oscillation. Because the two are coupled, scientists treat them as a single system, abbreviated ENSO.",
   "Under ordinary conditions, the trade winds blow from east to west along the equator, pushing warm surface water toward Indonesia and Australia. As this water accumulates in the western Pacific, cold, nutrient-rich water wells up from the depths off South America to replace it, sustaining rich fisheries. The resulting contrast in temperature reinforces the winds themselves, since air rises over the warm west and sinks over the cool east. During an El Niño episode, this arrangement falters: the trade winds slacken, the warm pool drifts eastward, and the upwelling of cold water is suppressed. Once set in motion, the process tends to amplify itself, for a weaker temperature gradient further weakens the winds that maintain it.",
   "The consequences extend far beyond the Pacific basin. As the zone of heavy rainfall migrates east with the warm water, regions that are normally arid, such as coastal Peru, may experience torrential downpours and flooding, whereas Indonesia and northern Australia become prone to drought and wildfires. Through shifts in the jet streams, El Niño also alters weather patterns at higher latitudes; it tends, for instance, to bring milder winters to parts of Canada and wetter conditions to the southern United States. Its counterpart, La Niña, involves an intensification of the normal pattern, with unusually cool waters in the eastern Pacific and roughly opposite effects.",
   "ENSO episodes recur irregularly, typically every two to seven years, and vary greatly in strength. This irregularity long frustrated forecasters, but a network of moored buoys installed across the tropical Pacific by the 1990s enabled researchers to monitor ocean conditions continuously. Combined with satellite data and computer models, these measurements now allow meteorologists to anticipate an emerging El Niño months in advance, giving farmers and water managers time to prepare. Nevertheless, how a warming climate will modify the frequency and intensity of ENSO remains a matter of active debate."
  ],
  "n": 5
 },
 "R05-P1": {
  "title": "The banjo and its American form",
  "paragraphs": [
   "The banjo is often thought of as a symbol of rural American music, but its roots lie in West Africa. For centuries, musicians in that region have played plucked string instruments made from a gourd, a hard-shelled fruit that can be dried and hollowed out. A piece of animal skin was stretched tightly over the open side of the gourd, and a wooden stick served as the neck. Many of these instruments also had a short string that was played with the thumb and sounded a single repeated note.",
   "When enslaved Africans were brought to the Caribbean and North America, they carried the memory of these instruments with them. Using the materials at hand, they built similar instruments. Written accounts from the 1700s describe such instruments being played at gatherings and celebrations under names such as \"banjar\" and \"banza.\" These early banjos had no frets, the thin metal strips that mark the notes on a guitar neck, so players could slide smoothly from one pitch to another.",
   "In the nineteenth century, the banjo reached a much wider audience. It became a central instrument in minstrel shows, a popular form of stage entertainment that often presented cruel stereotypes of Black Americans. As demand grew, factories began producing banjos in large numbers. Manufacturers replaced the gourd with a round wooden frame, similar to the body of a drum, and added metal hooks that allowed the skin to be adjusted. Frets were gradually added as well, and the five-string banjo became the standard model.",
   "These changes gave the banjo a louder, brighter sound and made it more dependable in damp weather, since a loose skin could now be tightened. In the early twentieth century, banjos were heard in dance orchestras and early jazz bands, and later the instrument became essential to country and bluegrass music. Today, some musicians and historians are returning to the instrument's African beginnings, building gourd banjos and studying older playing styles. Their work is a reminder that the banjo's history is a story of both continuity and change."
  ],
  "n": 1
 },
 "R05-P2": {
  "title": "Quilt Making as American Folk Art",
  "paragraphs": [
   "A quilt is a bedcover made of three layers: a decorative top, a soft middle layer called batting, and a plain backing. The layers are held together by rows of small stitches, and this stitching is itself called quilting. People in Europe and Asia made quilted cloth for centuries, but in the United States quilt making grew into one of the nation's most widely practiced forms of folk art, that is, art created by ordinary people without formal training, usually for everyday use.",
   "In the eighteenth and nineteenth centuries, fabric was costly for many American families, especially those living on farms or along the frontier. Thrifty women therefore saved scraps from worn-out clothing and leftover pieces from sewing projects. They sewed these bits together into a patchwork top. Many quilters organized their designs into repeated blocks with names such as Log Cabin, Nine Patch, and Flying Geese. Because each block was small, a woman could finish a single block in a spare moment by the fire and set it aside until enough blocks had accumulated to join into a full top.",
   "Quilting was also a social activity. When a top was finished, neighbors often gathered for a quilting bee, at which several women sat around a large wooden frame, stitched the three layers together, and exchanged news while they worked. A meal was usually shared at the end of the day. Another custom produced the friendship quilt, in which each block was made and signed by a different friend or relative. Such quilts were often presented to a family preparing to move west, who might never see those friends again.",
   "For many years, quilts were regarded as household goods rather than as works of art. Attitudes began to change in the twentieth century. In 1971, an influential exhibition at the Whitney Museum of American Art in New York hung quilts on the walls in the manner of abstract paintings. Later, the quilts of Gee's Bend, a small African American community in Alabama, won wide praise for their improvised designs, which often ignore traditional patterns. Today the craft continues to thrive, although the tools and fabrics that modern quilters use differ in important ways from those of earlier generations."
  ],
  "n": 2
 },
 "R05-P3": {
  "title": "The Harlem Renaissance",
  "paragraphs": [
   "The Harlem Renaissance was a flowering of African American literature, music, and visual art that centered on the Harlem neighborhood of New York City during the 1920s and early 1930s. Its roots lay in the Great Migration, the movement of more than a million Black Southerners to northern cities in search of factory jobs and relief from segregation. By the early 1920s, Harlem had become one of the most vibrant Black communities in the nation, drawing migrants from the South, immigrants from the Caribbean, and ambitious young people from across the country.",
   "Writers were at the heart of the movement. In 1925 the philosopher Alain Locke published The New Negro, an anthology that introduced readers to a generation of authors who rejected the demeaning stereotypes of earlier popular culture. Langston Hughes drew on the rhythms of blues and jazz in his poetry, while Zora Neale Hurston, trained in anthropology, collected the folktales and speech of the rural South. Magazines such as The Crisis and Opportunity printed their work and sponsored literary contests, and wealthy patrons, many of them white, offered financial support that let some artists work full-time.",
   "Music and painting flourished alongside literature. Jazz musicians such as Duke Ellington performed in Harlem's nightclubs, and their music, spread by radio and records, reached listeners far beyond New York. The painter Aaron Douglas combined African motifs with modern geometric design in murals and book illustrations. Yet the movement was never free of disagreement. Older leaders such as W. E. B. Du Bois maintained that art should present a dignified image of Black life and thereby advance the struggle for civil rights. Younger artists, including Hughes, countered that they should be free to portray ordinary people without seeking the approval of either Black or white audiences. Both sides, in their own way, sought to define what it meant to be Black in modern America.",
   "The Great Depression, which began in 1929, gradually weakened the movement. Patrons withdrew their support, publishers grew cautious, and many artists left Harlem in search of work. Nevertheless, the achievements of the era proved remarkably durable. Its writers and musicians demonstrated that African American experience was a rich source of serious art, and their example inspired later generations, including the poets and activists of the civil rights era. Today their works are read, performed, and studied around the world."
  ],
  "n": 3
 },
 "R05-P4": {
  "title": "Impressionism and the new technology of paint",
  "paragraphs": [
   "Art historians have long debated how far the Impressionist movement of late nineteenth-century France depended on the vision of its painters and how far it depended on changes in their materials. For centuries, European artists had prepared their own paints by grinding mineral and plant pigments into oil on a stone slab. Because the mixture hardened quickly once exposed to air, it was usually stored in small pouches made from pig bladders, which were pierced with a tack whenever paint was needed and which frequently split or leaked. Such supplies were cumbersome to transport, and most painting was therefore confined to the studio.",
   "This situation changed in 1841, when the American portraitist John Goffe Rand, then working in London, patented a collapsible metal tube sealed with a screw cap. The tube kept paint moist for long periods, could be carried in a pocket or a box, and allowed the artist to squeeze out precisely the amount required. Color merchants soon began selling ready-made paints in tubes, and a painter could now set up an easel beside a river or in a wheat field and work directly from nature, a practice known as painting en plein air. Pierre-Auguste Renoir is reported to have remarked that without paints in tubes there would have been no Impressionism.",
   "Equally significant was the expansion of the palette itself. Early nineteenth-century chemists had produced several synthetic pigments, among them cobalt blue, chrome yellow, and an artificial ultramarine that replaced the costly blue once extracted from the semiprecious stone lapis lazuli. These manufactured colors were brighter, more uniform, and often far cheaper than their traditional counterparts. The Impressionists exploited them to capture the fleeting effects of sunlight, laying down strokes of pure, unmixed color side by side and rendering shadows not in brown or black but in blues and violets.",
   "It would be simplistic, however, to credit chemistry and packaging alone with a revolution in seeing. Many painters who bought the same tubes continued to produce dark, meticulously finished canvases in the academic manner; what distinguished Monet, Pissarro, and their associates was a deliberate decision to record transient perceptions rather than idealized forms. Moreover, not every innovation proved durable. Some of the new pigments were chemically unstable, and certain chrome yellows have darkened noticeably over the decades, so that some canvases no longer look as their creators intended. Determining what those works originally looked like has become a central challenge for modern museum conservators."
  ],
  "n": 4
 },
 "R05-P5": {
  "title": "The Rise of the American Novel",
  "paragraphs": [
   "At the opening of the nineteenth century, the novel occupied a precarious position in the United States. Many clergymen and educators regarded prose fiction as frivolous, even morally hazardous, particularly for young readers, and the volumes that did circulate were overwhelmingly British. Because no international copyright agreement protected foreign authors, American printers could reissue the works of Walter Scott and, later, Charles Dickens without paying them anything, a practice that made native writers, who expected compensation, comparatively expensive to publish. Under such conditions, it is hardly surprising that few Americans attempted to earn a living by writing novels.",
   "The first writer to overcome these obstacles on a large scale was James Fenimore Cooper, whose frontier romances, above all The Last of the Mohicans, demonstrated that American landscapes and American history could sustain fiction as absorbing as anything imported from Europe. Cooper's success was facilitated by broader changes in the nation itself. Steam-powered presses and cheaper paper lowered the cost of books, expanding literacy enlarged the reading public, and a growing network of canals and railroads allowed publishers to distribute their goods far beyond the coastal cities. Magazines, moreover, frequently serialized novels in installments, accustoming readers to following a story over many months.",
   "By the middle of the century, the novel had attained both commercial power and artistic ambition. Harriet Beecher Stowe's Uncle Tom's Cabin sold in unprecedented numbers and intensified the national debate over slavery, proving that fiction could shape public opinion. In the same years, Nathaniel Hawthorne and Herman Melville produced works of remarkable psychological and philosophical depth. Their achievements, however, were not uniformly appreciated by contemporaries; Melville's Moby-Dick puzzled most reviewers, and its reputation as a masterpiece was largely a twentieth-century development.",
   "In the decades after the Civil War, a new generation turned away from romance toward realism, the faithful representation of ordinary life. William Dean Howells championed this approach as an editor and critic, Henry James refined it in subtle studies of consciousness, and Mark Twain, in Adventures of Huckleberry Finn, demonstrated that the vernacular speech of an uneducated boy could carry a serious novel. When the United States finally extended copyright protection to foreign authors near the end of the century, American novelists were no longer competing against free reprints—yet by then they had already established a distinctly national literature."
  ],
  "n": 5
 },
 "R06-P1": {
  "title": "The first department stores",
  "paragraphs": [
   "Before the middle of the nineteenth century, most city shoppers bought goods in small, specialized shops. A customer who needed cloth, gloves, and a hat might have to visit three different merchants, and in each shop the price was usually settled through bargaining. Shopkeepers also expected visitors to buy something once they walked in, so simply looking around was uncommon. The department store, which appeared in Europe and the United States in the mid-1800s, changed these habits and helped create the modern idea of shopping.",
   "One of the best-known early examples was the Bon Marché in Paris, which grew from a modest shop selling fabrics into an enormous store under the direction of Aristide Boucicaut. Similar businesses opened in New York, Chicago, Philadelphia, and London during the same period. These stores gathered many kinds of goods under one roof, arranging them in separate sections, or departments, for clothing, furniture, household items, and much more. Because they bought merchandise in large quantities, they could sell it at lower prices and still earn a profit through a high volume of sales.",
   "The new stores also introduced practices that customers soon came to expect. Each item carried a fixed price marked on a tag, so bargaining was no longer necessary. Shoppers were welcome to enter and browse without any obligation to buy, and many stores allowed unwanted goods to be returned. To attract crowds, owners installed large glass display windows and built grand interiors with wide staircases and, later, elevators. Some stores even offered restaurants, reading rooms, and restrooms, which made these buildings comfortable places for middle-class women to spend an afternoon in the city.",
   "The growth of department stores depended on other developments of the period. Railways and streetcars carried shoppers from distant neighborhoods and nearby towns, while newspapers printed advertisements that announced sales and new arrivals. In turn, the stores reshaped urban life by turning shopping from a necessary chore into a popular leisure activity."
  ],
  "n": 1
 },
 "R06-P2": {
  "title": "From Barter to Coins and Paper Money",
  "paragraphs": [
   "Long before money existed, people obtained the goods they needed through barter, the direct exchange of one item for another. A farmer with extra grain might trade it to a potter for a set of bowls, or a hunter might offer furs in return for tools. Barter worked reasonably well in small communities where neighbors knew one another, but it had a serious weakness. Economists call it the problem of the \"double coincidence of wants\": a trade could take place only if each person happened to want exactly what the other had to offer. A fisherman who needed shoes could not easily trade with a shoemaker who did not care for fish.",
   "To overcome this difficulty, many societies began to use commodity money, that is, goods that were widely accepted in exchange because they had value of their own. Cattle, salt, grain, and shells all served this purpose in different parts of the world. Cowrie shells, for example, circulated as money across large areas of Africa and Asia. Such items were useful, but they were often bulky, perishable, or hard to divide into smaller amounts.",
   "Metal solved many of these problems. Pieces of gold, silver, and copper were durable and could be carried easily, yet for a long time they had to be weighed at every sale. The first true coins, made in the kingdom of Lydia in what is now Turkey around the seventh century B.C., were stamped with a mark showing that the ruler guaranteed their weight and purity. Because buyers no longer needed scales, trade became faster, and the idea of coinage soon spread to Greece, Persia, and beyond.",
   "Paper money appeared later, in China. As early as the Tang dynasty, merchants who did not want to carry heavy strings of coins began leaving them with trusted agents in exchange for paper certificates. In the early eleventh century, under the Song dynasty, the government itself began issuing printed notes. When the Venetian traveler Marco Polo described the paper currency of China in the thirteenth century, many Europeans found his account hard to believe. Yet the principle he observed, that money can be valuable simply because people trust it, remains the foundation of modern currency."
  ],
  "n": 2
 },
 "R06-P3": {
  "title": "The Moving Assembly Line",
  "paragraphs": [
   "Few innovations have reshaped industry as thoroughly as the moving assembly line, which the Ford Motor Company introduced at its Highland Park plant in Michigan in 1913. Before that time, automobiles were usually built in one spot, with teams of skilled workers gathering parts and fitting them together around a stationary frame. This method produced sturdy vehicles, but it was slow and costly, and cars remained a luxury that only the wealthy could afford.",
   "Ford's engineers did not invent every element of the new system. Interchangeable parts, machined so precisely that any one could replace another of the same kind, had been developed during the nineteenth century, and the meatpacking plants of Chicago already used overhead trolleys to carry carcasses past a row of butchers. The engineers' achievement was to combine these ideas and apply them to a far more complex product. In the new arrangement, a chassis was pulled slowly along the factory floor by a rope or chain, while each worker stood at a fixed station and performed a single, narrowly defined task. As a result, the time required to assemble a Model T chassis dropped from more than twelve hours to roughly an hour and a half.",
   "The consequences were dramatic. Because the company could now build far more cars with the same number of workers, it was able to lower the price of the Model T again and again, and millions of ordinary families purchased their first automobile. Rival manufacturers soon adopted the technique, and mass production spread to goods as varied as radios, refrigerators, and, later, aircraft.",
   "The system also had costs, and they fell mainly on the workers. Repeating the same motion hundreds of times a day was exhausting and monotonous, and many employees quit after only a few weeks. In 1914 Ford responded by roughly doubling the daily wage to five dollars, a bold move that reduced turnover and helped build a loyal workforce. Critics nonetheless argued that the assembly line turned people into mere extensions of machines, a complaint that later found vivid expression in films and novels. Even so, the principle of dividing work into simple, continuous steps remains central to modern manufacturing."
  ],
  "n": 3
 },
 "R06-P4": {
  "title": "Supply, demand and market prices",
  "paragraphs": [
   "In a market economy, prices are not set by a central authority but emerge from the interaction of buyers and sellers, which economists analyze in terms of supply and demand. Demand is the quantity of a good that consumers are willing and able to purchase at each possible price, while supply is the quantity that producers are willing to sell. According to the law of demand, when the price of a good rises, consumers generally buy less of it; they may turn to a cheaper alternative or simply go without. The law of supply predicts the opposite tendency among producers: a higher price makes production more profitable and therefore encourages firms to expand output.",
   "The point at which the quantity demanded equals the quantity supplied is called the equilibrium, and the corresponding price is known as the market-clearing price. If the price is above this level, sellers bring more goods to market than buyers wish to take, and a surplus accumulates. Sellers then cut prices until the surplus is gone. Conversely, a price below equilibrium produces a shortage, because eager buyers outnumber the available goods, and competition among buyers tends to push the price upward. The market thus moves toward balance without any single participant intending to bring it about.",
   "Equilibrium, however, is rarely fixed for long, because the conditions behind supply and demand are constantly changing. Demand for a product may increase when consumer incomes rise, when the price of a related good changes, or when tastes shift. Supply responds to changes in the cost of raw materials, to improvements in technology, and to natural events such as droughts or frosts that reduce harvests. A poor coffee harvest, for instance, reduces the quantity reaching world markets, and the price of coffee typically climbs even though consumers' desire for the beverage has not changed.",
   "None of this implies that markets always function smoothly. Housing, for example, takes years to build, so its supply adjusts only sluggishly to higher prices, and shortages can persist. Governments sometimes intervene by imposing price ceilings, such as rent controls, or price floors, such as guaranteed minimum prices for certain crops. Although such measures are usually intended to protect vulnerable consumers or producers, many economists caution that they can create lasting shortages or surpluses of precisely the kind that freely moving prices would otherwise eliminate. Whether the benefits of these policies outweigh their costs remains a subject of lively debate, and the answer often depends on the particular market in question."
  ],
  "n": 4
 },
 "R06-P5": {
  "title": "The Transatlantic Telegraph Cable",
  "paragraphs": [
   "For most of the nineteenth century, news crossed the Atlantic Ocean no faster than the ships that carried it. A letter sent from London typically needed more than a week to reach New York, so merchants and diplomats on each side were obliged to act on reports that were already stale. In the 1850s the American businessman Cyrus Field resolved to eliminate this delay by laying an insulated cable along the ocean floor between Ireland and Newfoundland. The undertaking was formidable: the line would have to span nearly the entire width of the North Atlantic, withstand enormous pressure at great depths, and remain watertight for years. Its copper core was therefore sheathed in gutta-percha, a rubbery substance obtained from the sap of Southeast Asian trees.",
   "After an attempt in 1857 ended when the cable snapped, a second expedition in 1858 joined the two shores, and Queen Victoria exchanged greetings with President James Buchanan. The public jubilation proved short-lived, however. Signals passed through the line so sluggishly that even a brief message took hours to transmit, and within a few weeks the cable fell silent altogether. Many engineers blamed the company's chief electrician, who had applied excessively high voltages in an effort to force signals through the wire and had thereby damaged its insulation. The physicist William Thomson, later Lord Kelvin, had argued that long submarine cables inevitably blur and retard electrical pulses, and he maintained that the remedy lay not in stronger currents but in a thicker conductor and a far more sensitive receiving instrument.",
   "Financial misgivings and the American Civil War postponed further efforts for several years. When work resumed, the promoters chartered the Great Eastern, an iron steamship so immense that it could carry the entire cable in its holds. A line laid in 1865 parted in mid-ocean, but in 1866 the vessel completed a new one, and its crew then retrieved the lost end of the earlier cable from the seabed and spliced it to finish a second connection. Built according to Thomson's principles, both cables operated dependably.",
   "The commercial consequences were swift. Because messages were charged by the word at steep rates, firms devised elaborate codebooks in which a single word could stand for an entire phrase. Even so, learning distant prices in minutes rather than days transformed trade. Economic historians have found that the gap between cotton prices quoted in New York and in Liverpool narrowed markedly once dealers could respond almost instantly to conditions abroad."
  ],
  "n": 5
 },
 "R07-P1": {
  "title": "The cliff dwellings of Mesa Verde",
  "paragraphs": [
   "In the canyons of southwestern Colorado stand some of the best-preserved ancient buildings in North America. These are the cliff dwellings of Mesa Verde, a name that means \"green table\" in Spanish. They were built more than seven hundred years ago by the Ancestral Puebloans, a farming people whose descendants include the modern Hopi and the Pueblo communities of New Mexico. Today the area is protected as a national park.",
   "For most of their history at Mesa Verde, the Ancestral Puebloans did not live in the cliffs at all. Their early homes were pit houses, partly dug into the ground on top of the mesa. Over time they began to build villages above ground, with rooms made of stone. On the flat mesa tops they grew corn, beans, and squash, and they collected rainwater in small reservoirs. Only near the end of the 1100s did many families move down into the shallow caves, or alcoves, that wind and water had carved into the canyon walls.",
   "There they built their famous dwellings. Workers shaped blocks of sandstone and set them in a mortar of mud and water. Wooden beams supported the roofs. The largest site, now called Cliff Palace, contains more than one hundred rooms as well as several kivas, round underground rooms used for ceremonies and meetings. Because the alcoves were high above the canyon floor, residents climbed in and out using handholds and toeholds cut into the rock. This position offered shelter from winter winds and summer heat, and it may also have made the villages easier to defend.",
   "Surprisingly, the cliff dwellings were occupied for less than a century. By about 1300, the people had left Mesa Verde and moved south into what is now New Mexico and Arizona. Scientists who study tree rings have found evidence of a long drought during this period, and many researchers believe that poor harvests, a shortage of firewood and game, and growing conflict together drove the population away. Protected from rain by the overhanging rock, the buildings they left behind remained remarkably intact until ranchers came upon them in the late 1800s."
  ],
  "n": 1
 },
 "R07-P2": {
  "title": "How Radiocarbon Dating Works",
  "paragraphs": [
   "Few discoveries have changed archaeology as profoundly as radiocarbon dating. Before the technique was introduced by the American chemist Willard Libby in the late 1940s, scholars could often say only that one layer of a site was older than another. Radiocarbon dating gave them a way to estimate how many years had passed since an ancient plant or animal died, and Libby later received the Nobel Prize in Chemistry for his work.",
   "The method depends on carbon-14, a rare, radioactive form of carbon. Carbon-14 is produced continuously in the upper atmosphere when particles created by cosmic rays strike nitrogen atoms. The new carbon combines with oxygen to form carbon dioxide, which plants absorb during photosynthesis. Animals take in the same carbon when they eat plants or other animals. As a result, every living organism contains a small amount of carbon-14, and the proportion in its tissues stays nearly the same as in the air.",
   "When an organism dies, however, it stops taking in carbon. The carbon-14 already in its body begins to decay, gradually turning back into nitrogen at a steady, predictable rate. After about 5,730 years, half of the original carbon-14 has disappeared; after roughly another 5,730 years, half of what remained is gone, and so on. By measuring how much carbon-14 is left in a sample, scientists can calculate how long ago the organism died. The technique can be used on wood, charcoal, bone, shell, and cloth, but not on stone tools, which never contained living carbon. Moreover, after about 50,000 years so little carbon-14 remains that it can no longer be measured reliably.",
   "Libby's original method assumed that the level of carbon-14 in the atmosphere had always been constant. Researchers later found that this level had varied over time, partly because of changes in the sun's activity and in Earth's magnetic field. To correct for these variations, scientists compare radiocarbon results with samples of known age, such as the annual growth rings of old trees, a process known as calibration. Modern laboratories also use accelerator mass spectrometry, which counts carbon-14 atoms directly and requires only a tiny sample. Even so, radiocarbon dating cannot reach far back in time, so for older remains archaeologists must turn to other techniques."
  ],
  "n": 2
 },
 "R07-P3": {
  "title": "Sign Languages as Full Natural Languages",
  "paragraphs": [
   "For centuries, the sign languages used by deaf communities were dismissed as crude systems of gesture or as mere codes for spoken languages. Many educators believed that signing was little more than pantomime, able to name concrete objects but not to express abstract ideas. These assumptions, though widespread, were badly mistaken, and linguists today reject them almost entirely. Decades of research have shown that sign languages are complete natural languages, with grammars as intricate as those of English or Japanese.",
   "Contrary to popular belief, there is no single universal sign language. Sign languages arise independently wherever deaf people form communities, and most are not mutually intelligible. American Sign Language (ASL) and British Sign Language, for example, are quite distinct, even though Americans and Britons largely share a spoken language. ASL is historically closer to French Sign Language, because a deaf French teacher, Laurent Clerc, helped found the first permanent school for deaf students in the United States in the early nineteenth century.",
   "The turning point in the scientific study of signing came in 1960, when William Stokoe, a professor at Gallaudet College, published an analysis of ASL. Stokoe showed that each sign, far from being a holistic picture, can be broken down into a small set of recurring components, such as handshape, location, and movement. Like the consonants and vowels of speech, these components are limited in number, and replacing just one of them, as when a sign is made at the forehead rather than the chin, can produce an entirely different sign. Many of his colleagues were at first skeptical, but his work eventually transformed the field.",
   "Sign languages also possess grammatical devices with no exact counterpart in speech. Signers can assign a person or object to a point in the space before them and later refer to it by pointing to that spot or by moving a verb toward it. Facial expressions carry grammatical meaning as well; in ASL, raised eyebrows can mark a yes-no question. Perhaps the most persuasive evidence, however, comes from neuroscience. Deaf signers with damage to the brain's left hemisphere often develop language disorders strikingly similar to those of hearing patients, whereas damage to the right hemisphere tends to leave their signing intact even when other spatial skills are impaired. Such findings suggest that the human capacity for language is not bound to the voice and the ear."
  ],
  "n": 3
 },
 "R07-P4": {
  "title": "The domestication of maize from teosinte",
  "paragraphs": [
   "Few crops have had a greater global impact than maize, known in the United States as corn. Today it is grown on every inhabited continent, yet for much of the twentieth century its origin remained a puzzle. The difficulty was that maize bears little resemblance to any wild plant. Its ears, packed with hundreds of plump kernels, have no obvious counterpart in nature, and the plant cannot even propagate itself without human help, since its tightly wrapped kernels stay fixed to the cob instead of scattering to the ground.",
   "The leading candidate for the wild ancestor was teosinte, a grass native to Mexico and Central America. At first glance, the two plants seemed an improbable pair. Teosinte is bushy, with many branches, and each of its slender ears holds only about a dozen kernels, every one sealed inside a stony casing hard enough to chip a tooth. When ripe, the ears shatter, scattering the seeds. In the 1930s the geneticist George Beadle nonetheless argued that teosinte was the progenitor of maize, pointing out that the two could be crossed readily and that their offspring were fertile. A rival school led by Paul Mangelsdorf held instead that maize descended from a wild maize that had since vanished, and the controversy persisted for decades.",
   "Genetic evidence has largely settled the question in Beadle's favor. DNA comparisons of maize and teosinte populations across Mexico indicate that maize was domesticated from a lowland variety of teosinte in the Balsas River valley of southern Mexico roughly 9,000 years ago, probably in a single process rather than in several regions. Researchers have also pinpointed a small number of genes with disproportionately large effects. One of them, known as teosinte branched1, suppresses the growth of side branches, concentrating the plant's resources in a few large ears; another alters the hard casing so that the kernels are exposed and easy to eat.",
   "Archaeology complements this picture. Tiny cobs recovered from a cave in the highlands of Oaxaca are among the oldest physical remains of maize, and traces of maize starch on ancient grinding stones from the Balsas region push the record back even earlier. Such finds suggest that the transformation was gradual: over thousands of years, early farmers who saved seed from plants with desirable traits slowly reshaped the crop. By the time maize had spread south into South America and north into what is now the southwestern United States, it had become the foundation of the diet in many societies."
  ],
  "n": 4
 },
 "R07-P5": {
  "title": "The Decipherment of Maya Writing",
  "paragraphs": [
   "For centuries after the Spanish conquest, the inscriptions carved on ancient Maya temples and monuments remained silent. Zealous missionaries had burned nearly all Maya books, and by the nineteenth century no living person could read the script. Ironically, one of the chief destroyers, the sixteenth-century Franciscan bishop Diego de Landa, also bequeathed the most valuable clue. In an account of Yucatán he recorded what he believed was a Maya alphabet, pairing Spanish letters with glyphs drawn by a native informant. When his manuscript resurfaced in a Madrid library in the 1860s, however, efforts to read texts letter by letter yielded only nonsense, and the supposed alphabet was dismissed as a colonial blunder.",
   "Progress came first with numbers. Studying a codex preserved in Dresden, the German librarian Ernst Förstemann demonstrated in the late nineteenth century that the Maya counted in a base-twenty system and tracked time through interlocking calendrical cycles. These findings were genuine, yet they reinforced a lopsided view of the script. The British scholar Eric Thompson, the dominant Mayanist of the mid-twentieth century, held that the inscriptions concerned chiefly the measurement of time and the worship of deities, and he vigorously opposed any suggestion that the glyphs recorded the sounds of spoken language. His authority was such that dissenting proposals were seldom given a fair hearing.",
   "This orthodoxy was challenged from two directions. In 1952 the Soviet linguist Yuri Knorozov argued that Landa's list was not an alphabet at all but a partial syllabary: the informant, asked for the Spanish letter b, had evidently written the sign for the syllable be. Knorozov concluded that the script mixed logograms, signs standing for whole words, with phonetic signs representing syllables, a mixture also used in Egyptian hieroglyphs. In 1960, the American scholar Tatiana Proskouriakoff noticed that the dates on monuments at Piedras Negras fell into groups, none spanning more than a human lifetime, each beginning with a birth followed by an accession to the throne. The texts, she reasoned, chronicled the careers of actual rulers.",
   "Thompson eventually conceded that Proskouriakoff was right, but he attacked phonetic readings for the rest of his life, and only after his death in 1975 did they gain broad acceptance. Younger epigraphers, however, had already begun to test them. At a 1973 conference at Palenque, a small group combining Knorozov's method with Proskouriakoff's historical approach reconstructed, within days, a sequence of that city's kings. Their success proved contagious; scholars can now read most known inscriptions, which record royal marriages, wars, alliances and rituals."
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
 },
 {
  "id": 302,
  "label": "Reading 02",
  "name": "Reading 02 — U.S. History & Government",
  "section": "reading",
  "questionIds": [
   "R02-P1-01",
   "R02-P1-02",
   "R02-P1-03",
   "R02-P1-04",
   "R02-P1-05",
   "R02-P1-06",
   "R02-P1-07",
   "R02-P1-08",
   "R02-P1-09",
   "R02-P1-10",
   "R02-P2-01",
   "R02-P2-02",
   "R02-P2-03",
   "R02-P2-04",
   "R02-P2-05",
   "R02-P2-06",
   "R02-P2-07",
   "R02-P2-08",
   "R02-P2-09",
   "R02-P2-10",
   "R02-P3-01",
   "R02-P3-02",
   "R02-P3-03",
   "R02-P3-04",
   "R02-P3-05",
   "R02-P3-06",
   "R02-P3-07",
   "R02-P3-08",
   "R02-P3-09",
   "R02-P3-10",
   "R02-P4-01",
   "R02-P4-02",
   "R02-P4-03",
   "R02-P4-04",
   "R02-P4-05",
   "R02-P4-06",
   "R02-P4-07",
   "R02-P4-08",
   "R02-P4-09",
   "R02-P4-10",
   "R02-P5-01",
   "R02-P5-02",
   "R02-P5-03",
   "R02-P5-04",
   "R02-P5-05",
   "R02-P5-06",
   "R02-P5-07",
   "R02-P5-08",
   "R02-P5-09",
   "R02-P5-10"
  ]
 },
 {
  "id": 303,
  "label": "Reading 03",
  "name": "Reading 03 — Biology",
  "section": "reading",
  "questionIds": [
   "R03-P1-01",
   "R03-P1-02",
   "R03-P1-03",
   "R03-P1-04",
   "R03-P1-05",
   "R03-P1-06",
   "R03-P1-07",
   "R03-P1-08",
   "R03-P1-09",
   "R03-P1-10",
   "R03-P2-01",
   "R03-P2-02",
   "R03-P2-03",
   "R03-P2-04",
   "R03-P2-05",
   "R03-P2-06",
   "R03-P2-07",
   "R03-P2-08",
   "R03-P2-09",
   "R03-P2-10",
   "R03-P3-01",
   "R03-P3-02",
   "R03-P3-03",
   "R03-P3-04",
   "R03-P3-05",
   "R03-P3-06",
   "R03-P3-07",
   "R03-P3-08",
   "R03-P3-09",
   "R03-P3-10",
   "R03-P4-01",
   "R03-P4-02",
   "R03-P4-03",
   "R03-P4-04",
   "R03-P4-05",
   "R03-P4-06",
   "R03-P4-07",
   "R03-P4-08",
   "R03-P4-09",
   "R03-P4-10",
   "R03-P5-01",
   "R03-P5-02",
   "R03-P5-03",
   "R03-P5-04",
   "R03-P5-05",
   "R03-P5-06",
   "R03-P5-07",
   "R03-P5-08",
   "R03-P5-09",
   "R03-P5-10"
  ]
 },
 {
  "id": 304,
  "label": "Reading 04",
  "name": "Reading 04 — Geology, Oceans & Weather",
  "section": "reading",
  "questionIds": [
   "R04-P1-01",
   "R04-P1-02",
   "R04-P1-03",
   "R04-P1-04",
   "R04-P1-05",
   "R04-P1-06",
   "R04-P1-07",
   "R04-P1-08",
   "R04-P1-09",
   "R04-P1-10",
   "R04-P2-01",
   "R04-P2-02",
   "R04-P2-03",
   "R04-P2-04",
   "R04-P2-05",
   "R04-P2-06",
   "R04-P2-07",
   "R04-P2-08",
   "R04-P2-09",
   "R04-P2-10",
   "R04-P3-01",
   "R04-P3-02",
   "R04-P3-03",
   "R04-P3-04",
   "R04-P3-05",
   "R04-P3-06",
   "R04-P3-07",
   "R04-P3-08",
   "R04-P3-09",
   "R04-P3-10",
   "R04-P4-01",
   "R04-P4-02",
   "R04-P4-03",
   "R04-P4-04",
   "R04-P4-05",
   "R04-P4-06",
   "R04-P4-07",
   "R04-P4-08",
   "R04-P4-09",
   "R04-P4-10",
   "R04-P5-01",
   "R04-P5-02",
   "R04-P5-03",
   "R04-P5-04",
   "R04-P5-05",
   "R04-P5-06",
   "R04-P5-07",
   "R04-P5-08",
   "R04-P5-09",
   "R04-P5-10"
  ]
 },
 {
  "id": 305,
  "label": "Reading 05",
  "name": "Reading 05 — Art, Music & Literature",
  "section": "reading",
  "questionIds": [
   "R05-P1-01",
   "R05-P1-02",
   "R05-P1-03",
   "R05-P1-04",
   "R05-P1-05",
   "R05-P1-06",
   "R05-P1-07",
   "R05-P1-08",
   "R05-P1-09",
   "R05-P1-10",
   "R05-P2-01",
   "R05-P2-02",
   "R05-P2-03",
   "R05-P2-04",
   "R05-P2-05",
   "R05-P2-06",
   "R05-P2-07",
   "R05-P2-08",
   "R05-P2-09",
   "R05-P2-10",
   "R05-P3-01",
   "R05-P3-02",
   "R05-P3-03",
   "R05-P3-04",
   "R05-P3-05",
   "R05-P3-06",
   "R05-P3-07",
   "R05-P3-08",
   "R05-P3-09",
   "R05-P3-10",
   "R05-P4-01",
   "R05-P4-02",
   "R05-P4-03",
   "R05-P4-04",
   "R05-P4-05",
   "R05-P4-06",
   "R05-P4-07",
   "R05-P4-08",
   "R05-P4-09",
   "R05-P4-10",
   "R05-P5-01",
   "R05-P5-02",
   "R05-P5-03",
   "R05-P5-04",
   "R05-P5-05",
   "R05-P5-06",
   "R05-P5-07",
   "R05-P5-08",
   "R05-P5-09",
   "R05-P5-10"
  ]
 },
 {
  "id": 306,
  "label": "Reading 06",
  "name": "Reading 06 — Economics, Business & Technology",
  "section": "reading",
  "questionIds": [
   "R06-P1-01",
   "R06-P1-02",
   "R06-P1-03",
   "R06-P1-04",
   "R06-P1-05",
   "R06-P1-06",
   "R06-P1-07",
   "R06-P1-08",
   "R06-P1-09",
   "R06-P1-10",
   "R06-P2-01",
   "R06-P2-02",
   "R06-P2-03",
   "R06-P2-04",
   "R06-P2-05",
   "R06-P2-06",
   "R06-P2-07",
   "R06-P2-08",
   "R06-P2-09",
   "R06-P2-10",
   "R06-P3-01",
   "R06-P3-02",
   "R06-P3-03",
   "R06-P3-04",
   "R06-P3-05",
   "R06-P3-06",
   "R06-P3-07",
   "R06-P3-08",
   "R06-P3-09",
   "R06-P3-10",
   "R06-P4-01",
   "R06-P4-02",
   "R06-P4-03",
   "R06-P4-04",
   "R06-P4-05",
   "R06-P4-06",
   "R06-P4-07",
   "R06-P4-08",
   "R06-P4-09",
   "R06-P4-10",
   "R06-P5-01",
   "R06-P5-02",
   "R06-P5-03",
   "R06-P5-04",
   "R06-P5-05",
   "R06-P5-06",
   "R06-P5-07",
   "R06-P5-08",
   "R06-P5-09",
   "R06-P5-10"
  ]
 },
 {
  "id": 307,
  "label": "Reading 07",
  "name": "Reading 07 — Anthropology, Archaeology & Linguistics",
  "section": "reading",
  "questionIds": [
   "R07-P1-01",
   "R07-P1-02",
   "R07-P1-03",
   "R07-P1-04",
   "R07-P1-05",
   "R07-P1-06",
   "R07-P1-07",
   "R07-P1-08",
   "R07-P1-09",
   "R07-P1-10",
   "R07-P2-01",
   "R07-P2-02",
   "R07-P2-03",
   "R07-P2-04",
   "R07-P2-05",
   "R07-P2-06",
   "R07-P2-07",
   "R07-P2-08",
   "R07-P2-09",
   "R07-P2-10",
   "R07-P3-01",
   "R07-P3-02",
   "R07-P3-03",
   "R07-P3-04",
   "R07-P3-05",
   "R07-P3-06",
   "R07-P3-07",
   "R07-P3-08",
   "R07-P3-09",
   "R07-P3-10",
   "R07-P4-01",
   "R07-P4-02",
   "R07-P4-03",
   "R07-P4-04",
   "R07-P4-05",
   "R07-P4-06",
   "R07-P4-07",
   "R07-P4-08",
   "R07-P4-09",
   "R07-P4-10",
   "R07-P5-01",
   "R07-P5-02",
   "R07-P5-03",
   "R07-P5-04",
   "R07-P5-05",
   "R07-P5-06",
   "R07-P5-07",
   "R07-P5-08",
   "R07-P5-09",
   "R07-P5-10"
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
