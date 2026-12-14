/**
 * Mastered Language Coach - 32-Module English Speaking & Grammar Quiz Bank (HIND TO ENG)
 * Strictly aligned with Official 32-Module Curriculum
 * Exactly 32 modules (keys "1" to "32"), 30 unique questions each = 960 questions total.
 * Pure English grammar, vocabulary, mistake correction & spoken conversation questions (no translations).
 * Schema: { id, question, options: [4], correctIndex: 0..3 }
 */
const HINDI_QUIZ_BANK = {
  "1": [
    {
      "id": 1,
      "question": "Choose the grammatically correct way to introduce yourself: 'Hello! _____ Arjun.'",
      "options": [
        "A) I is",
        "B) I are",
        "C) I am",
        "D) Me am"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Complete the self-introduction: 'I am _____ Delhi.'",
      "options": [
        "A) from",
        "B) to",
        "C) on",
        "D) at"
      ],
      "correctIndex": 0
    },
    {
      "id": 3,
      "question": "Choose the correct possessive word: '_____ hometown is Jaipur.'",
      "options": [
        "A) I",
        "B) My",
        "C) Me",
        "D) Am"
      ],
      "correctIndex": 1
    },
    {
      "id": 4,
      "question": "Fill in the blank with the right article: 'I work as _____ accountant in a firm.'",
      "options": [
        "A) a",
        "B) my",
        "C) at",
        "D) an"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Fix the common mistake: 'My name Priya.'",
      "options": [
        "A) My name is Priya.",
        "B) My name am Priya.",
        "C) I name is Priya.",
        "D) Mine name Priya."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Which sentence uses the article 'a' correctly?",
      "options": [
        "A) I am a engineer.",
        "B) I am a software developer.",
        "C) I am a artist.",
        "D) I am a orange seller."
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Complete the sentence about where you live: 'I _____ in Mumbai now.'",
      "options": [
        "A) lives",
        "B) living",
        "C) live",
        "D) am live"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Why do we say 'an honest person' instead of 'a honest person'?",
      "options": [
        "A) Because 'honest' is a plural noun",
        "B) Because 'honest' ends with a vowel",
        "C) Because all adjectives take 'an'",
        "D) Because the 'h' is silent, so it starts with a vowel sound"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Why do we say 'a useful book' instead of 'an useful book'?",
      "options": [
        "A) Because 'useful' begins with a consonant 'you' sound",
        "B) Because 'book' is singular",
        "C) Because 'u' is always silent",
        "D) Because 'useful' is an adjective"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Correct the sentence: 'I am teacher.'",
      "options": [
        "A) I is a teacher.",
        "B) I am a teacher.",
        "C) My am a teacher.",
        "D) I are a teacher."
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Which sentence correctly talks about a hobby?",
      "options": [
        "A) My hobby are cooking.",
        "B) I hobby is cooking.",
        "C) My hobby is cooking.",
        "D) Mine hobby is cook."
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Complete the polite greeting when meeting someone for the first time: 'I'm _____ to meet you.'",
      "options": [
        "A) nervously",
        "B) nicely",
        "C) hello",
        "D) glad"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Fix the error: 'I are excited to learn English.'",
      "options": [
        "A) I am excited to learn English.",
        "B) I is excited to learn English.",
        "C) I be excited to learn English.",
        "D) My am excited to learn English."
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Which word means 'believing in yourself and your ability to speak without fear'?",
      "options": [
        "A) Nervous",
        "B) Confident",
        "C) Shy",
        "D) Silent"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Complete the sentence: 'I have _____ important exam tomorrow morning.'",
      "options": [
        "A) a",
        "B) my",
        "C) an",
        "D) is"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "When someone says 'It's nice to meet you', what is a polite reply?",
      "options": [
        "A) Go away.",
        "B) My name is.",
        "C) I am from.",
        "D) Nice to meet you too."
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Which polite phrase expresses gratitude after someone listens to your introduction?",
      "options": [
        "A) Thank you for your time.",
        "B) Finish now.",
        "C) Tell your name fast.",
        "D) I am stop."
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Fill in the blank: 'I would like to _____ my English speaking skills this year.'",
      "options": [
        "A) career",
        "B) improve",
        "C) hobby",
        "D) confident"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Choose the grammatically correct sentence:",
      "options": [
        "A) I is from Lucknow.",
        "B) I from Lucknow.",
        "C) I am from Lucknow.",
        "D) My from Lucknow."
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Which word describes someone who puts steady, strong effort into their work?",
      "options": [
        "A) Lazy",
        "B) Nervous",
        "C) Careless",
        "D) Hardworking"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Complete the polite leave-taking expression: 'Have a _____ day!'",
      "options": [
        "A) great",
        "B) greatly",
        "C) happiness",
        "D) smile"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Which noun means 'what you hope to achieve in the future'?",
      "options": [
        "A) Habit",
        "B) Goal",
        "C) Mistake",
        "D) Silence"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Choose the option that correctly uses 'an':",
      "options": [
        "A) an university",
        "B) an doctor",
        "C) an umbrella",
        "D) an teacher"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Choose the option that correctly uses 'a':",
      "options": [
        "A) a apple",
        "B) a elephant",
        "C) a orange",
        "D) a university"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "How do you reply politely when someone says 'Thank you for helping me'?",
      "options": [
        "A) It's my pleasure.",
        "B) Don't say that.",
        "C) I am busy.",
        "D) Give me pen."
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Fill in the blank: 'My _____ is to get a promotion at work.'",
      "options": [
        "A) live",
        "B) goal",
        "C) from",
        "D) am"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Which sentence has a grammatical error?",
      "options": [
        "A) I am ready.",
        "B) My name is Rohan.",
        "C) I is a student.",
        "D) I work as a designer."
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Complete the introduction: 'Hello, I am Neha and I am _____ artist.'",
      "options": [
        "A) a",
        "B) my",
        "C) am",
        "D) an"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Which verb means 'to share thoughts clearly with another person in words'?",
      "options": [
        "A) Communicate",
        "B) Hesitate",
        "C) Worry",
        "D) Forget"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Complete the friendly goodbye: 'See you _____!'",
      "options": [
        "A) yesterday",
        "B) tomorrow",
        "C) ago",
        "D) last week"
      ],
      "correctIndex": 1
    }
  ],
  "2": [
    {
      "id": 1,
      "question": "Which pronoun replaces 'Rohan' when talking about him: '_____ is my colleague.'?",
      "options": [
        "A) She",
        "B) They",
        "C) He",
        "D) We"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Which pronoun replaces 'Ananya' when talking about her: '_____ is a nurse.'?",
      "options": [
        "A) He",
        "B) We",
        "C) They",
        "D) She"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Which helping verb pairs with 'He', 'She', and 'It' in the present tense?",
      "options": [
        "A) is",
        "B) are",
        "C) am",
        "D) be"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Which helping verb pairs with 'We', 'You', and 'They' in the present tense?",
      "options": [
        "A) is",
        "B) are",
        "C) am",
        "D) be"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Correct the mistake: 'He are my classmate.'",
      "options": [
        "A) He am my classmate.",
        "B) Him is my classmate.",
        "C) He is my classmate.",
        "D) He be my classmate."
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Correct the mistake: 'They is my neighbours.'",
      "options": [
        "A) They am my neighbours.",
        "B) Them are my neighbours.",
        "C) They is neighbour.",
        "D) They are my neighbours."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Fix the agreement error: 'We is happy to be here.'",
      "options": [
        "A) We are happy to be here.",
        "B) We am happy to be here.",
        "C) Us are happy to be here.",
        "D) We be happy to be here."
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Which word means 'a person who lives in the house or apartment next to yours'?",
      "options": [
        "A) Manager",
        "B) Neighbour",
        "C) Teammate",
        "D) Employee"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Which word describes someone who tells the truth and can be trusted?",
      "options": [
        "A) Rude",
        "B) Impatient",
        "C) Honest",
        "D) Lazy"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Complete the introduction of a female friend: 'Let me introduce _____. She is my teammate.'",
      "options": [
        "A) he",
        "B) she",
        "C) him",
        "D) her"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Complete the introduction of a male friend: 'Let me introduce _____. He works in finance.'",
      "options": [
        "A) him",
        "B) his",
        "C) he",
        "D) her"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Choose the grammatically correct sentence describing two brothers:",
      "options": [
        "A) He is my brothers.",
        "B) They are my brothers.",
        "C) They is my brothers.",
        "D) We is my brothers."
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Fill in the blank: 'My sister and I are in the same college. _____ study together every evening.'",
      "options": [
        "A) They",
        "B) He",
        "C) We",
        "D) She"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Which sentence describes a person's helpful character accurately?",
      "options": [
        "A) She are very helpful.",
        "B) Her is very helpful.",
        "C) She am very helpful.",
        "D) She is very helpful."
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Complete the sentence: 'My uncle _____ an engineer in Pune.'",
      "options": [
        "A) is",
        "B) are",
        "C) am",
        "D) be"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Which word means 'someone who plays on the same sports team or works in the same group'?",
      "options": [
        "A) Neighbour",
        "B) Teammate",
        "C) Stranger",
        "D) Driver"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Identify the sentence with a grammatical error:",
      "options": [
        "A) She is very intelligent.",
        "B) They are friendly.",
        "C) She are a nurse.",
        "D) We are ready."
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Fill in the blank: 'Amit is my classmate. He _____ very polite.'",
      "options": [
        "A) are",
        "B) am",
        "C) be",
        "D) is"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Complete the sentence: 'They live _____ our house, just two streets away.'",
      "options": [
        "A) nearby",
        "B) neighbour",
        "C) friendly",
        "D) team"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Which pronoun refers to a single thing or object, like a laptop?",
      "options": [
        "A) They",
        "B) It",
        "C) We",
        "D) You"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Fill in the blank: 'My friends _____ waiting outside the library.'",
      "options": [
        "A) is",
        "B) am",
        "C) are",
        "D) be"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Which word describes a person who takes their duties seriously and can be relied on?",
      "options": [
        "A) Careless",
        "B) Shy",
        "C) Impolite",
        "D) Responsible"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Complete the dialogue: 'Who is she?' -> '_____ is my English teacher.'",
      "options": [
        "A) She",
        "B) He",
        "C) We",
        "D) They"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Complete the dialogue: 'Who are they?' -> 'They _____ my cousins from Bhopal.'",
      "options": [
        "A) is",
        "B) are",
        "C) am",
        "D) be"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Which sentence uses 'classmate' correctly?",
      "options": [
        "A) Ravi are my classmate.",
        "B) Ravi am my classmate.",
        "C) Ravi is my classmate.",
        "D) Ravi be my classmate."
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Complete the workplace statement: 'Pooja and Neha are _____ at the same hospital.'",
      "options": [
        "A) doctor",
        "B) a doctors",
        "C) doctor's",
        "D) doctors"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Fix the error: 'They is really friendly.'",
      "options": [
        "A) They are really friendly.",
        "B) They am really friendly.",
        "C) Them are really friendly.",
        "D) They is friend."
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Which word means 'a person who works for a company or organisation'?",
      "options": [
        "A) Classmate",
        "B) Employee",
        "C) Cousin",
        "D) Child"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Fill in the blank: 'You _____ a very supportive friend.'",
      "options": [
        "A) is",
        "B) am",
        "C) are",
        "D) be"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Choose the grammatically correct sentence introducing your parents:",
      "options": [
        "A) My parents is very kind.",
        "B) My parents am very kind.",
        "C) My parents be very kind.",
        "D) My parents are very kind."
      ],
      "correctIndex": 3
    }
  ],
  "3": [
    {
      "id": 1,
      "question": "Complete the sentence to show ownership: 'My brother _____ a new bicycle.'",
      "options": [
        "A) has",
        "B) have",
        "C) having",
        "D) are have"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Fill in the blank: 'I _____ two sisters and one brother.'",
      "options": [
        "A) has",
        "B) have",
        "C) having",
        "D) haves"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Which demonstrative is used for ONE item right here in your hand?",
      "options": [
        "A) That",
        "B) These",
        "C) This",
        "D) Those"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Which demonstrative is used for MULTIPLE items near you?",
      "options": [
        "A) This",
        "B) That",
        "C) Those",
        "D) These"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Pointing to a distant mountain, which sentence is correct?",
      "options": [
        "A) That is a tall mountain.",
        "B) These is a tall mountain.",
        "C) Those is a tall mountain.",
        "D) This are a tall mountain."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Pointing to several birds high in the sky far away, which sentence is correct?",
      "options": [
        "A) This are birds.",
        "B) Those are birds.",
        "C) That are birds.",
        "D) These is birds."
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Correct the mistake: 'She have an old camera.'",
      "options": [
        "A) She having an old camera.",
        "B) She am have an old camera.",
        "C) She has an old camera.",
        "D) She haves an old camera."
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Correct the mistake: 'They has a large house.'",
      "options": [
        "A) They having a large house.",
        "B) They is have a large house.",
        "C) They haves a large house.",
        "D) They have a large house."
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Fix the demonstrative mistake: 'This are my keys.'",
      "options": [
        "A) These are my keys.",
        "B) That are my keys.",
        "C) Those is my keys.",
        "D) This is my keys."
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Which family word refers to your mother's or father's brother?",
      "options": [
        "A) Cousin",
        "B) Uncle",
        "C) Grandfather",
        "D) Nephew"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Which word means 'people connected to your family by blood or marriage'?",
      "options": [
        "A) Strangers",
        "B) Neighbours",
        "C) Relatives",
        "D) Managers"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Complete the possessive pronoun sentence: 'This bag belongs to me. It is _____.'",
      "options": [
        "A) my",
        "B) me",
        "C) I",
        "D) mine"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Complete the sentence: 'This pen belongs _____ my classmate.'",
      "options": [
        "A) to",
        "B) for",
        "C) of",
        "D) with"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Choose the correct possessive adjective: 'Ravi has a car. _____ car is blue.'",
      "options": [
        "A) Her",
        "B) His",
        "C) Their",
        "D) Its"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Choose the correct possessive adjective: 'Meera has a dog. _____ dog is very playful.'",
      "options": [
        "A) His",
        "B) Our",
        "C) Her",
        "D) Their"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Choose the correct possessive adjective: 'We live in a flat. _____ flat is on the third floor.'",
      "options": [
        "A) Their",
        "B) His",
        "C) Her",
        "D) Our"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Fill in the blank: 'The students brought _____ notebooks to class.'",
      "options": [
        "A) their",
        "B) his",
        "C) her",
        "D) its"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Which sentence uses 'its' correctly for a table or dog?",
      "options": [
        "A) The table has lost one of their legs.",
        "B) The dog is wagging its tail.",
        "C) The table is broken on his side.",
        "D) The cat is drinking her milk with our."
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Identify the sentence that is grammatically INCORRECT:",
      "options": [
        "A) These shoes are comfortable.",
        "B) That house looks peaceful.",
        "C) Those is my cousins.",
        "D) I have an idea."
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Complete the sentence: 'Do you _____ a spare charger I can borrow?'",
      "options": [
        "A) has",
        "B) having",
        "C) had to",
        "D) have"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Choose the correct question using 'Does': '_____ your sister have a laptop?'",
      "options": [
        "A) Does",
        "B) Do",
        "C) Is",
        "D) Are"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Fix the error: 'Does he has a bike?'",
      "options": [
        "A) Do he has a bike?",
        "B) Does he have a bike?",
        "C) Is he have a bike?",
        "D) Does he having a bike?"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Complete the family description: 'My _____ are very loving and always guide me.'",
      "options": [
        "A) parent",
        "B) child",
        "C) parents",
        "D) cousin"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "How do you draw someone's attention to a photo in your hand?",
      "options": [
        "A) Look at those over there.",
        "B) That is far.",
        "C) Take a look at those.",
        "D) Take a look at this."
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Which word means 'the person who legally possesses something'?",
      "options": [
        "A) Owner",
        "B) Relative",
        "C) Cousin",
        "D) Aunt"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Complete the sentence: 'I _____ a wonderful family.'",
      "options": [
        "A) has",
        "B) have",
        "C) am have",
        "D) haves"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Choose the right demonstrative for books on a shelf far across the room: 'Are _____ your books?'",
      "options": [
        "A) this",
        "B) that",
        "C) those",
        "D) these"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Complete the compliment: '_____ looks really nice!'",
      "options": [
        "A) Those",
        "B) These",
        "C) They",
        "D) That"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Which word means 'the close bond or connection between family members'?",
      "options": [
        "A) Relationship",
        "B) Backpack",
        "C) Furniture",
        "D) Bicycle"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Complete the sentence: 'Our company _____ three branch offices in India.'",
      "options": [
        "A) have",
        "B) has",
        "C) having",
        "D) are having"
      ],
      "correctIndex": 1
    }
  ],
  "4": [
    {
      "id": 1,
      "question": "Which sentence expresses ability correctly using 'can'?",
      "options": [
        "A) I can to swim.",
        "B) I can swims.",
        "C) I can swim.",
        "D) I am can swim."
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Which sentence politely asks a stranger for help?",
      "options": [
        "A) Help me fast.",
        "B) Could you to help me?",
        "C) You can helps me?",
        "D) Could you help me, please?"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Fill in the blank: 'My sister can _____ three languages fluently.'",
      "options": [
        "A) speak",
        "B) speaks",
        "C) speaking",
        "D) to speak"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Choose the correct negative sentence expressing inability:",
      "options": [
        "A) He can't to drive.",
        "B) He can't drive.",
        "C) He can't drives.",
        "D) He no can drive."
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Correct the mistake: 'She can sings very well.'",
      "options": [
        "A) She can to sing very well.",
        "B) She can singing very well.",
        "C) She can sing very well.",
        "D) She is can sing very well."
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Complete the polite classroom request: 'Could you _____ that word again, please?'",
      "options": [
        "A) to explain",
        "B) explaining",
        "C) explains",
        "D) explain"
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "How do you ask your coach to slow down while speaking?",
      "options": [
        "A) Could you speak a little slowly, please?",
        "B) Speak slow now.",
        "C) Could you to speak slowly?",
        "D) You can speaks slowly."
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Complete the question checking audio clarity on a call: '_____ you hear me clearly?'",
      "options": [
        "A) Are",
        "B) Can",
        "C) Does",
        "D) Have"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Fill in the blank: 'Can I _____ the window? It is quite warm in here.'",
      "options": [
        "A) opens",
        "B) opening",
        "C) open",
        "D) to open"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "What does 'ability' mean in English?",
      "options": [
        "A) A fear of speaking",
        "B) A traffic delay",
        "C) A polite refusal",
        "D) The power or skill to do something"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Which verb means 'to help someone complete a task'?",
      "options": [
        "A) Assist",
        "B) Refuse",
        "C) Forget",
        "D) Wait"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Which verb means 'to say the same thing one more time so the listener catches it'?",
      "options": [
        "A) Forget",
        "B) Repeat",
        "C) Drive",
        "D) Ignore"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Complete the polite offer: 'Let me _____ you with those heavy bags.'",
      "options": [
        "A) to help",
        "B) helping",
        "C) help",
        "D) helps"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Fix the error: 'Could you to repeat the question?'",
      "options": [
        "A) Could you repeating the question?",
        "B) Could you repeats the question?",
        "C) Can you to repeat the question?",
        "D) Could you repeat the question?"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Choose the natural reply when someone says 'Thank you for your help!'",
      "options": [
        "A) No problem, I'm happy to help.",
        "B) I can't to help.",
        "C) Repeat again.",
        "D) You are welcome to not."
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Complete the sentence: 'With daily _____, anyone can speak English smoothly.'",
      "options": [
        "A) slowly",
        "B) practice",
        "C) can't",
        "D) carefully"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Which sentence asks for permission politely?",
      "options": [
        "A) Can I to borrow your pen?",
        "B) Give me your pen.",
        "C) Could I borrow your pen for a moment?",
        "D) I borrowing your pen."
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Choose the right short negative reply to 'Can you play chess?'",
      "options": [
        "A) No, I don't.",
        "B) No, I am not.",
        "C) No, I didn't.",
        "D) No, I can't."
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Choose the right short affirmative reply to 'Can your brother cook?'",
      "options": [
        "A) Yes, he can.",
        "B) Yes, he does.",
        "C) Yes, he is.",
        "D) Yes, he can cooks."
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Which adverb means 'paying close attention to avoid mistakes'?",
      "options": [
        "A) Loudly",
        "B) Carefully",
        "C) Fast",
        "D) Late"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Fill in the blank: 'I couldn't attend the session yesterday, but I _____ join today.'",
      "options": [
        "A) could to",
        "B) am can",
        "C) can",
        "D) cans"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Which sentence using 'can' or 'could' has a grammatical error?",
      "options": [
        "A) I can ride a bicycle.",
        "B) Could you open the door?",
        "C) She can't find her keys.",
        "D) We can to start now."
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Complete the sentence: 'After you explained it, I _____ the rule clearly now.'",
      "options": [
        "A) understand",
        "B) understanding",
        "C) understoods",
        "D) to understand"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Fill in the blank: 'She has a natural _____ for public speaking.'",
      "options": [
        "A) explain",
        "B) talent",
        "C) slowly",
        "D) repeat"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "How do you express a past inability compared to a present ability?",
      "options": [
        "A) Last year I can't swim, now I can.",
        "B) Last year I couldn't to swim, now I can.",
        "C) Last year I couldn't swim, but now I can.",
        "D) Last year I not could swim, now I can."
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Complete the polite invitation to collaborate: '_____ practice together after class!'",
      "options": [
        "A) We can't to",
        "B) Could to",
        "C) Can't we to",
        "D) Let's"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Fill in the blank: 'Can he _____ a car in heavy traffic?'",
      "options": [
        "A) drive",
        "B) drives",
        "C) drove",
        "D) driving"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Which phrase means 'I understand your explanation right now'?",
      "options": [
        "A) I don't know.",
        "B) I understand now.",
        "C) Could you forget?",
        "D) I can't explain."
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Complete the sentence: 'They _____ understand fast speech, so please speak clearly.'",
      "options": [
        "A) can't to",
        "B) not can",
        "C) can't",
        "D) couldn't to"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Which sentence politely asks someone to spell a name?",
      "options": [
        "A) Spell name fast.",
        "B) Could you to spell your name?",
        "C) You can spells your name?",
        "D) Could you spell your name, please?"
      ],
      "correctIndex": 3
    }
  ],
  "5": [
    {
      "id": 1,
      "question": "Complete the obligation sentence: 'I _____ finish my report before 5 PM today.'",
      "options": [
        "A) have to",
        "B) has to",
        "C) having to",
        "D) should to"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Fill in the blank for a third-person singular obligation: 'My brother _____ wear a uniform at work.'",
      "options": [
        "A) have to",
        "B) has to",
        "C) having to",
        "D) should to"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Which sentence correctly describes a past obligation?",
      "options": [
        "A) I have to visit the bank yesterday.",
        "B) I has to visit the bank yesterday.",
        "C) I had to visit the bank yesterday.",
        "D) I had visit the bank yesterday."
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Which sentence correctly gives helpful advice?",
      "options": [
        "A) You should to sleep eight hours.",
        "B) You shoulds sleep eight hours.",
        "C) You has to sleep eight hours.",
        "D) You should sleep eight hours."
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Correct the mistake: 'She have to wake up at 6 AM.'",
      "options": [
        "A) She has to wake up at 6 AM.",
        "B) She having to wake up at 6 AM.",
        "C) She had to woke up at 6 AM.",
        "D) She should to wake up at 6 AM."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Correct the mistake: 'We had to stayed late at the office last night.'",
      "options": [
        "A) We had to staying late last night.",
        "B) We had to stay late at the office last night.",
        "C) We has to stay late last night.",
        "D) We should to stay late last night."
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Fix the error: 'He should practises every morning.'",
      "options": [
        "A) He should to practise every morning.",
        "B) He should practising every morning.",
        "C) He should practise every morning.",
        "D) He have to practise every morning."
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Which word means 'a duty or job that you are expected to take care of'?",
      "options": [
        "A) Hesitation",
        "B) Vacation",
        "C) Joke",
        "D) Responsibility"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Complete the workplace guidance: 'It is _____ to check your emails before the meeting.'",
      "options": [
        "A) important",
        "B) deadline",
        "C) duty",
        "D) habit"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Which sentence uses 'need to' correctly?",
      "options": [
        "A) You needs to study harder.",
        "B) You need to speak calmly during interviews.",
        "C) She need to leave early.",
        "D) They needs to finish the file."
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Complete the encouraging response: 'I made a small mistake in my speech.' -> '_____. Keep practising!'",
      "options": [
        "A) Stop now",
        "B) You should to quit",
        "C) Don't worry",
        "D) Never speak again"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "What does 'balance' mean in 'work-life balance'?",
      "options": [
        "A) Working without rest",
        "B) Avoiding all responsibilities",
        "C) Missing every deadline",
        "D) Giving the right amount of time to both work and personal life"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Choose the right verb after 'had to': 'Yesterday, my father had to _____ to Chennai for a meeting.'",
      "options": [
        "A) travel",
        "B) travelled",
        "C) travelling",
        "D) travels"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "How do you ask someone about their duties today?",
      "options": [
        "A) What you have to do today?",
        "B) What do you have to do today?",
        "C) What has you to do today?",
        "D) What do you has to do today?"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Complete the question about a friend's routine: 'Does he _____ travel far for work?'",
      "options": [
        "A) has to",
        "B) had to",
        "C) have to",
        "D) having to"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Which sentence is a polite suggestion for saving money?",
      "options": [
        "A) You must to save money.",
        "B) You has to save money.",
        "C) You should saving money.",
        "D) You should save a little money every month."
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Which word means 'self-control that helps you follow good habits every day'?",
      "options": [
        "A) Discipline",
        "B) Excuse",
        "C) Delay",
        "D) Complaint"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Fill in the blank: 'We _____ clean the kitchen before the guests arrive.'",
      "options": [
        "A) has to",
        "B) have to",
        "C) had to tomorrow",
        "D) should to"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "How do you react supportively when a teammate proposes a helpful plan?",
      "options": [
        "A) That is bad idea.",
        "B) You shouldn't to try.",
        "C) That's a good idea.",
        "D) We has to stop."
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Complete the negative advice: 'You _____ stay up too late before an exam.'",
      "options": [
        "A) shouldn't to",
        "B) doesn't should",
        "C) not should",
        "D) shouldn't"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Which word means 'an idea or plan you offer to help someone decide what to do'?",
      "options": [
        "A) Suggestion",
        "B) Mistake",
        "C) Emergency",
        "D) Deadline"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Complete the sentence: 'I have to _____ now, or I will miss my bus.'",
      "options": [
        "A) left",
        "B) leave",
        "C) leaving",
        "D) leaves"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Which sentence contains a grammatical error?",
      "options": [
        "A) We should respect elders.",
        "B) She has to submit the form.",
        "C) I has to attend a class.",
        "D) They had to wait for an hour."
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Complete the sentence: 'Every citizen has a _____ to keep public places clean.'",
      "options": [
        "A) should",
        "B) had to",
        "C) routine",
        "D) duty"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "What polite encouragement tells someone they are improving steadily?",
      "options": [
        "A) You'll improve every day.",
        "B) You has to stop.",
        "C) Never try again.",
        "D) You should to quit."
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Fill in the blank: 'He has an important client _____ at 3 PM.'",
      "options": [
        "A) should",
        "B) appointment",
        "C) necessary",
        "D) advise"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Choose the right verb form: 'What should I _____ if my internet disconnects?'",
      "options": [
        "A) does",
        "B) did",
        "C) do",
        "D) doing"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Complete the sentence: 'Parents _____ guide their children patiently.'",
      "options": [
        "A) should to",
        "B) has to",
        "C) had to yesterday",
        "D) should"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Which adjective means 'needed or essential, something you cannot skip'?",
      "options": [
        "A) Necessary",
        "B) Careless",
        "C) Optional",
        "D) Late"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Fix the error: 'They has to complete the assignment by Friday.'",
      "options": [
        "A) They had to completed the assignment by Friday.",
        "B) They have to complete the assignment by Friday.",
        "C) They should to complete the assignment by Friday.",
        "D) They has complete the assignment by Friday."
      ],
      "correctIndex": 1
    }
  ],
  "6": [
    {
      "id": 1,
      "question": "Which sentence is the most polite way to ask for a glass of water?",
      "options": [
        "A) Give water.",
        "B) Bring me water fast.",
        "C) Could I have a glass of water, please?",
        "D) I want water right now."
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Complete the polite wish: 'I _____ to speak English like a pro.'",
      "options": [
        "A) would like to",
        "B) would liking",
        "C) may to",
        "D) would like"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "How do you ask permission politely before entering a manager's cabin?",
      "options": [
        "A) May I come in?",
        "B) May I to come in?",
        "C) Come in me?",
        "D) Am I come in?"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Complete the polite request: 'Would you _____ opening the window?'",
      "options": [
        "A) please",
        "B) mind",
        "C) like to",
        "D) may"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Which modal expresses a smaller, less certain possibility: 'She _____ join us tomorrow if she finishes work early.'?",
      "options": [
        "A) would to",
        "B) has",
        "C) might",
        "D) must to"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Correct the mistake: 'I would like learn French.'",
      "options": [
        "A) I would like learning French.",
        "B) I would likes to learn French.",
        "C) I am would like learn French.",
        "D) I would like to learn French."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Fix the error: 'She might comes to the party.'",
      "options": [
        "A) She might come to the party.",
        "B) She might to come to the party.",
        "C) She mights come to the party.",
        "D) She may comes to the party."
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Fix the error: 'Would you likes some tea?'",
      "options": [
        "A) Would you to like some tea?",
        "B) Would you like some tea?",
        "C) May you likes some tea?",
        "D) Would you liking some tea?"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Which word means 'saying yes to an offer or invitation'?",
      "options": [
        "A) Refuse",
        "B) Delay",
        "C) Accept",
        "D) Forget"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Which adverb means 'maybe / possibly'?",
      "options": [
        "A) Definitely",
        "B) Never",
        "C) Always",
        "D) Perhaps"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "How do you decline a snack politely when you are full?",
      "options": [
        "A) No, thank you. I'm fine.",
        "B) Take it away.",
        "C) I refuse food.",
        "D) Don't give me."
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Which sentence politely asks a friend to go with you?",
      "options": [
        "A) Would you to come with me?",
        "B) Would you come with me?",
        "C) Come with me fast.",
        "D) May you comes with me?"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Complete the dialogue: 'May I borrow your dictionary?' -> 'Yes, you _____.'",
      "options": [
        "A) would",
        "B) might to",
        "C) may",
        "D) are"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Complete the polite preference statement: 'I _____ prefer a morning appointment if available.'",
      "options": [
        "A) may to",
        "B) might to",
        "C) am",
        "D) would"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Which phrase means 'a helpful moment or chance to achieve something good'?",
      "options": [
        "A) Opportunity",
        "B) Refusal",
        "C) Problem",
        "D) Mistake"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Fill in the blank: '_____ I ask you a quick question about the schedule?'",
      "options": [
        "A) Would like",
        "B) May",
        "C) Might to",
        "D) Am"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Which sentence expresses a 60% likelihood (stronger possibility) about the weather?",
      "options": [
        "A) It may to rain this evening.",
        "B) It may rains this evening.",
        "C) It may rain this evening.",
        "D) It mights rain this evening."
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Which polite reply warmly welcomes a visitor to your office?",
      "options": [
        "A) Why you came?",
        "B) Stand outside.",
        "C) Come fast.",
        "D) You're very welcome. Please have a seat."
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "How do you apologize politely when arriving a few minutes late?",
      "options": [
        "A) I'm sorry I'm late. Thank you for waiting.",
        "B) Why did you wait?",
        "C) I not late.",
        "D) Wait more."
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Complete the negative possibility: 'He _____ attend the meeting because he is travelling.'",
      "options": [
        "A) might not to",
        "B) might not",
        "C) not might",
        "D) doesn't might"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Which polite request or modal sentence has a grammatical error?",
      "options": [
        "A) I'd like to book a ticket.",
        "B) Would you help me carry this?",
        "C) May I to use your phone?",
        "D) We might visit Agra next month."
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Complete the polite hospitality question: '_____ you like something to drink?'",
      "options": [
        "A) May",
        "B) Might",
        "C) Should to",
        "D) Would"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Which word means 'being allowed to do something'?",
      "options": [
        "A) Permission",
        "B) Guest",
        "C) Doubt",
        "D) Silence"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Fill in the blank: 'They would like _____ a new business together.'",
      "options": [
        "A) start",
        "B) to start",
        "C) starting",
        "D) started"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Which polite opener softens an interruption at a busy colleague's desk?",
      "options": [
        "A) Listen to me!",
        "B) Stop working!",
        "C) Excuse me, do you have a minute?",
        "D) Answer me fast!"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Complete the polite wish using a contraction: '_____ like to thank everyone for coming.'",
      "options": [
        "A) I'm",
        "B) I've",
        "C) I'll",
        "D) I'd"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Which word refers to a person invited to your home or event?",
      "options": [
        "A) Guest",
        "B) Waiter",
        "C) Driver",
        "D) Stranger"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "How do you ask politely if you can turn up the fan or AC?",
      "options": [
        "A) On the fan.",
        "B) May I turn on the air conditioner?",
        "C) May I to turn on the AC?",
        "D) I turning on the AC."
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Which adverb means 'very likely / almost certainly'?",
      "options": [
        "A) Never",
        "B) Rarely",
        "C) Probably",
        "D) Hardly"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Complete the polite request: 'Could you speak a bit louder, _____?'",
      "options": [
        "A) may",
        "B) might",
        "C) would",
        "D) please"
      ],
      "correctIndex": 3
    }
  ],
  "7": [
    {
      "id": 1,
      "question": "Which question correctly asks about someone's profession?",
      "options": [
        "A) What do you do?",
        "B) What you do?",
        "C) What does you do?",
        "D) Who do you work?"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Fill in the blank to ask about location: '_____ did you buy this jacket?'",
      "options": [
        "A) Who",
        "B) Where",
        "C) Whom",
        "D) Whose"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Fill in the blank to ask about time: '_____ does the evening class begin?'",
      "options": [
        "A) Who",
        "B) Where",
        "C) When",
        "D) Which"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Fill in the blank to ask about a reason: '_____ did you choose this career?'",
      "options": [
        "A) Who",
        "B) Whose",
        "C) Where",
        "D) Why"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Fill in the blank to ask about ownership: '_____ keys are lying on the table?'",
      "options": [
        "A) Whose",
        "B) Who",
        "C) Whom",
        "D) Where"
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Choose the right question word when selecting from a few fixed options: '_____ train goes to Surat—the morning or evening one?'",
      "options": [
        "A) Who",
        "B) Which",
        "C) Whom",
        "D) Why"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Complete the formal object question: '_____ did you speak to at the reception desk?'",
      "options": [
        "A) Whose",
        "B) Which",
        "C) Whom",
        "D) When"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Correct the missing-auxiliary error: 'Where you work?'",
      "options": [
        "A) Where are you work?",
        "B) Where working you?",
        "C) Where does you work?",
        "D) Where do you work?"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Correct the word-order error: 'What your brother is doing?'",
      "options": [
        "A) What is your brother doing?",
        "B) What your brother doing is?",
        "C) What are your brother doing?",
        "D) What do your brother doing?"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Fix the error: 'How you reached here so fast?'",
      "options": [
        "A) How you did reach here?",
        "B) How did you reach here so fast?",
        "C) How were you reach here?",
        "D) How reached you here?"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Which question asks politely for directions to the nearest metro station?",
      "options": [
        "A) Metro station where?",
        "B) Tell metro way.",
        "C) Excuse me, how can I get to the nearest metro station?",
        "D) Go metro how?"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Complete the question asking about a person: '_____ is the manager of this branch?'",
      "options": [
        "A) Who",
        "B) Whom",
        "C) Whose",
        "D) Where"
      ],
      "correctIndex": 0
    },
    {
      "id": 13,
      "question": "How do you ask a store clerk politely for the price of an item?",
      "options": [
        "A) Money how?",
        "B) What rupees?",
        "C) Tell price fast.",
        "D) How much does this cost?"
      ],
      "correctIndex": 3
    },
    {
      "id": 14,
      "question": "How do you ask a colleague politely for their opinion on a proposal?",
      "options": [
        "A) Say your mind.",
        "B) What do you think about this idea?",
        "C) Why you think?",
        "D) Tell opinion now."
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Fill in the blank: '_____ many languages can you speak?'",
      "options": [
        "A) Who",
        "B) What",
        "C) How",
        "D) Which"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Complete the question: 'When _____ the meeting start?'",
      "options": [
        "A) do",
        "B) is",
        "C) are",
        "D) does"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Which question correctly asks who owns the red umbrella?",
      "options": [
        "A) Whose red umbrella is this?",
        "B) Who red umbrella is this?",
        "C) Whom red umbrella is this?",
        "D) Where red umbrella is this?"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Fix the mistake: 'Why she is crying?'",
      "options": [
        "A) Why crying she is?",
        "B) Why is she crying?",
        "C) Why does she crying?",
        "D) Why she crying?"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Which word means 'facts or details you want to find out about a person, place, or topic'?",
      "options": [
        "A) Mistake",
        "B) Silence",
        "C) Information",
        "D) Delay"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Which word means 'guidance telling you which way to turn to reach a place'?",
      "options": [
        "A) Answer",
        "B) Choice",
        "C) Reason",
        "D) Direction"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Complete the polite clarification request: 'Sorry, what do you _____ by that?'",
      "options": [
        "A) mean",
        "B) means",
        "C) meaning",
        "D) meant"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Complete the question about someone's best friend: '_____ is your best friend?'",
      "options": [
        "A) Whom",
        "B) Who",
        "C) Whose",
        "D) Which"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Which question asks about someone's health or mood politely?",
      "options": [
        "A) How you?",
        "B) What are you?",
        "C) How are you today?",
        "D) Who are you doing?"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Identify the grammatically INCORRECT question:",
      "options": [
        "A) Where are you going?",
        "B) What happened yesterday?",
        "C) Whose phone is ringing?",
        "D) When you will arrive?"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Fill in the blank: '_____ is the best way to learn new English words?'",
      "options": [
        "A) What",
        "B) Who",
        "C) Whom",
        "D) Where"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Complete the polite acknowledgement after receiving helpful directions:",
      "options": [
        "A) Why you help?",
        "B) Thank you for your help!",
        "C) Go straight now.",
        "D) Tell me faster."
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Fill in the blank: '_____ colour shirt are you looking for—blue or white?'",
      "options": [
        "A) Who",
        "B) Whom",
        "C) Which",
        "D) Where"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Complete the question: 'Where _____ your parents live?'",
      "options": [
        "A) does",
        "B) is",
        "C) are",
        "D) do"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Which verb means 'to find out something new for the first time'?",
      "options": [
        "A) Discover",
        "B) Ignore",
        "C) Hesitate",
        "D) Refuse"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "How do you ask politely when a job interview is scheduled?",
      "options": [
        "A) Interview time what?",
        "B) When is the interview scheduled?",
        "C) When interview is?",
        "D) Where time interview?"
      ],
      "correctIndex": 1
    }
  ],
  "8": [
    {
      "id": 1,
      "question": "Fill in the blank with the right preposition: 'My sister lives _____ Mumbai.'",
      "options": [
        "A) on",
        "B) at",
        "C) in",
        "D) to"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Fill in the blank: 'Our team meeting is _____ Friday morning.'",
      "options": [
        "A) in",
        "B) at",
        "C) to",
        "D) on"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Fill in the blank: 'The bus leaves _____ 7:30 AM sharp.'",
      "options": [
        "A) at",
        "B) on",
        "C) in",
        "D) for"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Which preposition shows direction or destination: 'He walked _____ the pharmacy.'?",
      "options": [
        "A) of",
        "B) to",
        "C) with",
        "D) from"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Which preposition shows origin or starting point: 'This flight arrives _____ Bengaluru.'?",
      "options": [
        "A) to",
        "B) with",
        "C) from",
        "D) on"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Fill in the blank to show duration: 'I waited at the station _____ thirty minutes.'",
      "options": [
        "A) of",
        "B) to",
        "C) at",
        "D) for"
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Fill in the blank to show companionship: 'I went to the market _____ my cousin.'",
      "options": [
        "A) with",
        "B) of",
        "C) for",
        "D) to"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Complete the common phrase: 'Could I have a glass _____ water, please?'",
      "options": [
        "A) with",
        "B) of",
        "C) for",
        "D) to"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Correct the preposition mistake: 'I am going in the office.'",
      "options": [
        "A) I am going at the office.",
        "B) I am going on the office.",
        "C) I am going to the office.",
        "D) I am going of the office."
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Correct the time preposition mistake: 'The exam is in 15 August.'",
      "options": [
        "A) The exam is at 15 August.",
        "B) The exam is to 15 August.",
        "C) The exam is for 15 August.",
        "D) The exam is on 15 August."
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Fill in the blank with the right article: 'Please close _____ door behind you.'",
      "options": [
        "A) the",
        "B) an",
        "C) at",
        "D) in"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Choose the correct plural form of 'person': 'There are ten _____ in the room.'",
      "options": [
        "A) persons",
        "B) people",
        "C) peoples",
        "D) person"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Choose the correct irregular plural of 'child': 'The _____ are playing in the park.'",
      "options": [
        "A) childs",
        "B) childrens",
        "C) children",
        "D) child"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Choose the correct irregular plural of 'foot': 'My _____ hurt after walking all day.'",
      "options": [
        "A) foots",
        "B) feets",
        "C) foot",
        "D) feet"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "How do you greet a neighbour politely in the morning?",
      "options": [
        "A) Good morning! How are you today?",
        "B) Morning fast.",
        "C) Where you go?",
        "D) Stop here."
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "How do you guide a visitor asking for the nearest pharmacy?",
      "options": [
        "A) Pharmacy go straight.",
        "B) Go straight and take the second left; it's next to the bank.",
        "C) Left turn pharmacy there is.",
        "D) In front pharmacy go."
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Which polite phrase means 'I didn't hear what you said in this noisy room'?",
      "options": [
        "A) Speak loud.",
        "B) Say again fast.",
        "C) Excuse me, could you repeat that, please?",
        "D) Noise too much stop."
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "If someone asks you 'What time is it?', how do you answer politely?",
      "options": [
        "A) Time 4.",
        "B) Four hour now.",
        "C) Watch says four.",
        "D) It's four o'clock."
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Which phrase means 'directly opposite or on the other side of the road'?",
      "options": [
        "A) Across the street",
        "B) Inside the box",
        "C) Between two chairs",
        "D) Far away"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Fill in the blank: 'The cafe is right _____ the bank and the bookstore.'",
      "options": [
        "A) across",
        "B) between",
        "C) inside",
        "D) from"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Which phrase means 'arriving right at the scheduled hour, not late'?",
      "options": [
        "A) By the way",
        "B) Right now",
        "C) On time",
        "D) Welcome to"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Fill in the blank: 'Wait for me at the main _____ of the mall.'",
      "options": [
        "A) journey",
        "B) far",
        "C) between",
        "D) entrance"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Complete the sentence: 'The keys are _____ my pocket.'",
      "options": [
        "A) in",
        "B) to",
        "C) for",
        "D) of"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Complete the sentence: 'There is a clock hanging _____ the wall.'",
      "options": [
        "A) in",
        "B) on",
        "C) to",
        "D) from"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Correct the error: 'She reached in the airport on time.'",
      "options": [
        "A) She reached on the airport on time.",
        "B) She reached of the airport on time.",
        "C) She arrived at the airport on time.",
        "D) She arrived to the airport on time."
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Which sentence uses 'men' and 'women' correctly?",
      "options": [
        "A) Five mans and three womans attended.",
        "B) Five man and three woman attended.",
        "C) Five mens and three womens attended.",
        "D) Five men and three women attended the workshop."
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Complete the polite shopkeeper greeting: 'Good afternoon! _____ to our store. How may I help you?'",
      "options": [
        "A) Welcome",
        "B) Goodbye",
        "C) Beside",
        "D) Across"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Complete the sentence: 'Please write your _____ clearly on the delivery form.'",
      "options": [
        "A) beside",
        "B) address",
        "C) between",
        "D) corner"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Fix the error: 'He goes to school in Monday to Friday.'",
      "options": [
        "A) He goes to school at Monday to Friday.",
        "B) He goes to school for Monday to Friday.",
        "C) He goes to school from Monday to Friday.",
        "D) He goes to school of Monday to Friday."
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Which preposition correctly fits: 'Please wait _____ home until the parcel arrives.'?",
      "options": [
        "A) on",
        "B) to",
        "C) of",
        "D) at"
      ],
      "correctIndex": 3
    }
  ],
  "9": [
    {
      "id": 1,
      "question": "Complete the daily routine sentence: 'I _____ up at 6:30 AM every morning.'",
      "options": [
        "A) wakes",
        "B) waking",
        "C) wake",
        "D) woke up tomorrow"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Fill in the blank for a third-person singular routine: 'My father _____ the newspaper after tea.'",
      "options": [
        "A) read",
        "B) reading",
        "C) is read",
        "D) reads"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Choose the grammatically correct Simple Present sentence:",
      "options": [
        "A) She brushes her teeth twice a day.",
        "B) She brush her teeth twice a day.",
        "C) She brushing her teeth twice a day.",
        "D) She is brush her teeth twice a day."
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Complete the negative daily routine sentence: 'He _____ eat heavy food at night.'",
      "options": [
        "A) don't",
        "B) doesn't",
        "C) isn't",
        "D) not"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Complete the question: 'What time _____ you leave for work every morning?'",
      "options": [
        "A) does",
        "B) are",
        "C) do",
        "D) is"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Fix the error: 'My sister go to college by metro.'",
      "options": [
        "A) My sister going to college by metro.",
        "B) My sister are go to college by metro.",
        "C) My sister is go to college by metro.",
        "D) My sister goes to college by metro."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Fix the error: 'They watches the news at 9 PM every day.'",
      "options": [
        "A) They watch the news at 9 PM every day.",
        "B) They watching the news every day.",
        "C) They is watch the news every day.",
        "D) They was watch the news every day."
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Complete the timetable sentence: 'The bank _____ at 10 AM from Monday to Friday.'",
      "options": [
        "A) open",
        "B) opens",
        "C) opening",
        "D) are open"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Which meal do you eat in the morning soon after waking up?",
      "options": [
        "A) Dinner",
        "B) Lunch",
        "C) Breakfast",
        "D) Supper"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Which question asks someone about their usual evening commute?",
      "options": [
        "A) How you goes home?",
        "B) How does you go home?",
        "C) How are you go home?",
        "D) How do you go home after work?"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Fill in the blank: 'After reaching home, I _____ for twenty minutes before dinner.'",
      "options": [
        "A) relax",
        "B) relaxes",
        "C) relaxing",
        "D) am relax"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Choose the right verb form: 'My mother _____ dinner for the whole family at 8 PM.'",
      "options": [
        "A) cook",
        "B) cooks",
        "C) cooking",
        "D) cooker"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Complete the negative sentence: 'We _____ work on Sundays.'",
      "options": [
        "A) doesn't",
        "B) aren't",
        "C) don't",
        "D) not"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "How do you ask a friend if they drink tea in the morning?",
      "options": [
        "A) Does you drink tea?",
        "B) Are you drink tea?",
        "C) You drinking tea?",
        "D) Do you drink tea in the morning?"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Complete the short reply: 'Does Priya live near the station?' -> 'Yes, she _____.'",
      "options": [
        "A) does",
        "B) do",
        "C) is",
        "D) lives"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Complete the short negative reply: 'Do you wake up at 5 AM?' -> 'No, I _____.'",
      "options": [
        "A) doesn't",
        "B) don't",
        "C) am not",
        "D) won't yesterday"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Fill in the blank: 'The last metro train _____ at 11 PM every night.'",
      "options": [
        "A) depart",
        "B) departing",
        "C) departs",
        "D) are depart"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Which sentence has a grammatical mistake?",
      "options": [
        "A) I check my messages after lunch.",
        "B) He goes for a jog every morning.",
        "C) We study together on weekends.",
        "D) She don't wake up early."
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Complete the routine sequence: 'First I wash my face. _____, I have a cup of tea.'",
      "options": [
        "A) Then",
        "B) Yesterday",
        "C) Tomorrow",
        "D) Never"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Fill in the blank: 'Amit _____ his homework right after school.'",
      "options": [
        "A) do",
        "B) does",
        "C) doing",
        "D) are doing"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Which word means 'Saturday and Sunday, the days away from work or school'?",
      "options": [
        "A) Morning",
        "B) Breakfast",
        "C) Weekend",
        "D) Evening"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Complete the sentence: 'I usually _____ to bed around 10:30 PM.'",
      "options": [
        "A) goes",
        "B) going",
        "C) am go",
        "D) go"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Fill in the blank: 'She _____ yoga for thirty minutes every morning.'",
      "options": [
        "A) practises",
        "B) practise",
        "C) practising",
        "D) is practise"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Correct the question mistake: 'Does she works in a bank?'",
      "options": [
        "A) Do she work in a bank?",
        "B) Does she work in a bank?",
        "C) Is she work in a bank?",
        "D) Does she working in a bank?"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Complete the sentence: 'At noon, my colleagues and I _____ lunch together in the canteen.'",
      "options": [
        "A) has",
        "B) having",
        "C) eat",
        "D) eats"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "How do you describe a quiet evening at home in Simple Present?",
      "options": [
        "A) In the evening, I reading a book.",
        "B) In the evening, I reads a book.",
        "C) In the evening, I am read a book.",
        "D) In the evening, I read a book and listen to music."
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Which word describes the part of the day between 12 PM and 5 PM?",
      "options": [
        "A) Afternoon",
        "B) Midnight",
        "C) Dawn",
        "D) Morning"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Fill in the blank: 'He always _____ his emails before leaving the office.'",
      "options": [
        "A) reply",
        "B) checks",
        "C) checking",
        "D) check"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Complete the question: 'When _____ your office shift end?'",
      "options": [
        "A) do",
        "B) is",
        "C) does",
        "D) are"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Choose the grammatically correct daily-routine sentence:",
      "options": [
        "A) My father drive to office every morning.",
        "B) My father driving to office every morning.",
        "C) My father is drive to office every morning.",
        "D) My father drives to the office every morning."
      ],
      "correctIndex": 3
    }
  ],
  "10": [
    {
      "id": 1,
      "question": "Which frequency adverb means you do a habit every single time (100%)?",
      "options": [
        "A) Always",
        "B) Rarely",
        "C) Sometimes",
        "D) Never"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Which frequency adverb means you almost never do something (around 10%)?",
      "options": [
        "A) Always",
        "B) Rarely",
        "C) Usually",
        "D) Often"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Which sentence shows the correct word order with a frequency adverb?",
      "options": [
        "A) I drink always warm water.",
        "B) Always I drinks warm water.",
        "C) I always drink warm water in the morning.",
        "D) I am always drink warm water."
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Complete the sentence about a healthy habit: 'She _____ skips breakfast because she knows energy matters.'",
      "options": [
        "A) always",
        "B) often",
        "C) usually",
        "D) never"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Fix the error: 'He never tell a lie.'",
      "options": [
        "A) He never tells a lie.",
        "B) He never telling a lie.",
        "C) He doesn't never tells a lie.",
        "D) He is never tell a lie."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Complete the lifestyle sentence: 'We _____ go for a long walk in the park on Sundays.'",
      "options": [
        "A) yesterday",
        "B) often",
        "C) tomorrow",
        "D) ago"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Which habit helps keep your body fit and healthy?",
      "options": [
        "A) Sleeping only two hours",
        "B) Skipping water all day",
        "C) Exercising regularly",
        "D) Eating junk food every hour"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Complete the question: 'How _____ do you practise speaking English with a friend?'",
      "options": [
        "A) always",
        "B) never",
        "C) rarely",
        "D) often"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Choose the right word order with the verb 'be': 'He _____ on time for class.'",
      "options": [
        "A) is always",
        "B) always is",
        "C) are always",
        "D) always be"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Fill in the blank: 'They _____ watch a movie together on Saturday evenings—about once or twice a month.'",
      "options": [
        "A) never",
        "B) sometimes",
        "C) always",
        "D) yesterday"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Which word means 'the way a person regularly lives, works, eats, and spends free time'?",
      "options": [
        "A) Accident",
        "B) Appointment",
        "C) Lifestyle",
        "D) Signature"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Fix the double negative mistake: 'I don't never eat sweets.'",
      "options": [
        "A) I not never eat sweets.",
        "B) I doesn't eat sweets.",
        "C) I never eats sweets.",
        "D) I never eat sweets."
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Complete the lifestyle statement: 'Most mornings, I _____ have oats or eggs for breakfast.'",
      "options": [
        "A) usually",
        "B) never",
        "C) rarely",
        "D) zero"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "How do you ask someone about their weekend lifestyle?",
      "options": [
        "A) How you spends your weekend?",
        "B) What do you usually do on weekends?",
        "C) What does you do on weekends?",
        "D) Why you weekend usually?"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Complete the sentence: 'My grandmother _____ drinks green tea after dinner.'",
      "options": [
        "A) every",
        "B) yesterday",
        "C) regularly",
        "D) tomorrow"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Which sentence describes a good study habit correctly?",
      "options": [
        "A) I reviews my notes daily.",
        "B) She review her notes daily.",
        "C) We are review notes daily.",
        "D) She reviews her notes for 15 minutes every evening."
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Complete the sentence: 'Do you _____ read before going to sleep?'",
      "options": [
        "A) usually",
        "B) yesterday",
        "C) reads",
        "D) reading"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Which word means 'giving strength and energy, good for your body and mind'?",
      "options": [
        "A) Boring",
        "B) Healthy",
        "C) Expensive",
        "D) Delayed"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Fill in the blank: 'He _____ drinks soda because he prefers fresh juice.'",
      "options": [
        "A) always",
        "B) daily",
        "C) rarely",
        "D) often"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Correct the mistake: 'Meera always walk to the bus stop.'",
      "options": [
        "A) Meera always walking to the bus stop.",
        "B) Meera is always walk to the bus stop.",
        "C) Meera always are walking to the bus stop.",
        "D) Meera always walks to the bus stop."
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Complete the reply: 'Do you eat out often?' -> 'No, I _____ cook at home.'",
      "options": [
        "A) usually",
        "B) never cooks",
        "C) rarely cooking",
        "D) am usually"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Which phrase means 'the hours when you do not have to work or study'?",
      "options": [
        "A) Work shift",
        "B) Free time",
        "C) Rush hour",
        "D) Deadline"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Complete the sentence: 'Drinking enough water every day is a great _____.'",
      "options": [
        "A) problem",
        "B) mistake",
        "C) habit",
        "D) delay"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Identify the habit sentence with a grammatical error:",
      "options": [
        "A) I often listen to English podcasts.",
        "B) They rarely eat fast food.",
        "C) We sometimes play badminton.",
        "D) He usually finish work at 6 PM."
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Fill in the blank: 'Whenever she feels stressed, she _____ a short walk outside.'",
      "options": [
        "A) takes",
        "B) take",
        "C) taking",
        "D) took tomorrow"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Which question asks about someone's sleeping schedule?",
      "options": [
        "A) What time you sleeps?",
        "B) What time do you usually go to bed?",
        "C) When does you sleep?",
        "D) How sleeps you usually?"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Complete the sentence: 'My parents _____ take a morning walk together at 6 AM.'",
      "options": [
        "A) takes",
        "B) is",
        "C) always",
        "D) doesn't"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Choose the right verb form: 'Good sleep _____ us stay energetic all day.'",
      "options": [
        "A) help",
        "B) helping",
        "C) to help",
        "D) helps"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Which frequency adverb falls between 'rarely' (10%) and 'often' (60%)?",
      "options": [
        "A) Sometimes",
        "B) Never",
        "C) Always",
        "D) Usually"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "How do you express a balanced daily routine clearly?",
      "options": [
        "A) I balances work and rest.",
        "B) I balance my work and rest by taking short breaks.",
        "C) I am balance my work and rest.",
        "D) I balancing work and rest."
      ],
      "correctIndex": 1
    }
  ],
  "11": [
    {
      "id": 1,
      "question": "Which sentence expresses a personal preference correctly?",
      "options": [
        "A) I am prefer working from home.",
        "B) I prefers working from home.",
        "C) I prefer working from home to commuting daily.",
        "D) I preferring work from home."
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Complete the sentence: 'I really _____ reading late at night when the house is quiet.'",
      "options": [
        "A) liking",
        "B) am like",
        "C) likes",
        "D) enjoy"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Choose the correct negative dislike for a third-person singular subject: 'Rohan _____ spicy street food.'",
      "options": [
        "A) doesn't like",
        "B) don't like",
        "C) isn't like",
        "D) not likes"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Fix the error: 'I am like cricket very much.'",
      "options": [
        "A) I likes cricket very much.",
        "B) I like cricket very much.",
        "C) I am liking cricket very much.",
        "D) I do likes cricket."
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Complete the opinion sentence: 'In my _____, early mornings are best for focused study.'",
      "options": [
        "A) think",
        "B) prefer",
        "C) opinion",
        "D) favourite"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Which sentence politely shares an opinion about smartphones?",
      "options": [
        "A) I am think smartphones are useful.",
        "B) I thinks smartphones are useful.",
        "C) Smartphones is useful in opinion.",
        "D) I think smartphones help people stay connected."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Complete the preference comparison: 'She prefers green tea _____ black coffee.'",
      "options": [
        "A) to",
        "B) than",
        "C) for",
        "D) from"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "How do you ask a friend about their favourite movie?",
      "options": [
        "A) Which you favourite movie?",
        "B) What is your favourite movie?",
        "C) What does your favourite movie?",
        "D) Who favourite movie yours?"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Complete the reply to 'What do you think of our city?'",
      "options": [
        "A) I am agree it's clean.",
        "B) I thinking it's clean.",
        "C) I believe it is peaceful and clean.",
        "D) Opinion mine is clean."
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Correct the mistake: 'She don't enjoy horror movies.'",
      "options": [
        "A) She not enjoy horror movies.",
        "B) She isn't enjoy horror movies.",
        "C) She don't enjoys horror movies.",
        "D) She doesn't enjoy horror movies."
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Which polite phrase keeps a friendly conversation going when someone mentions a hobby?",
      "options": [
        "A) Tell me more—what do you enjoy most about it?",
        "B) Stop talking about hobbies.",
        "C) I don't care at all.",
        "D) Why you like that?"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Complete the statement: 'They _____ that daily practice builds speaking fluency.'",
      "options": [
        "A) believes",
        "B) believe",
        "C) believing",
        "D) are believe"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Which adjective describes an activity that gives you energy and joy?",
      "options": [
        "A) Boring",
        "B) Dull",
        "C) Exciting",
        "D) Stressful"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "How do you express polite disagreement with someone's opinion?",
      "options": [
        "A) You are totally wrong!",
        "B) Shut up, bad idea!",
        "C) Your brain is wrong.",
        "D) I see your point, though I feel differently."
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Fill in the blank: 'My brother _____ listening to classical music while studying.'",
      "options": [
        "A) loves",
        "B) love",
        "C) loving",
        "D) is love"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Which polite reply agrees with 'Regular exercise keeps us active'?",
      "options": [
        "A) I am agree with you.",
        "B) I agree with you completely.",
        "C) Agree I am.",
        "D) I agrees you."
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Complete the sentence: 'I don't really _____ waiting in long queues.'",
      "options": [
        "A) likes",
        "B) liked",
        "C) like",
        "D) liking"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Choose the grammatically correct preference sentence:",
      "options": [
        "A) He prefers live in a quiet town.",
        "B) He prefer living in a quiet town.",
        "C) He preferring living in a quiet town.",
        "D) He prefers living in a quiet town."
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Which verb means 'to suggest something good based on your own positive experience'?",
      "options": [
        "A) Recommend",
        "B) Refuse",
        "C) Complain",
        "D) Hesitate"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Complete the question: 'Do you _____ city life or village life?'",
      "options": [
        "A) prefers",
        "B) prefer",
        "C) preferring",
        "D) preferred"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Which sentence expresses a strong opinion about healthy eating?",
      "options": [
        "A) I strongly believes in eating fresh vegetables.",
        "B) I am believe in eating fresh vegetables.",
        "C) I strongly believe that home-cooked meals are healthier.",
        "D) Strongly opinion I have fresh vegetables."
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Fix the error: 'What does you think about online classes?'",
      "options": [
        "A) What is you think about online classes?",
        "B) What you think about online classes?",
        "C) What are you thinking yesterday?",
        "D) What do you think about online classes?"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Complete the sentence: 'This chair is very _____; I can sit here for hours.'",
      "options": [
        "A) comfortable",
        "B) uncomfortable",
        "C) boring",
        "D) delicious"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "How do you ask a friend if they liked the restaurant you visited?",
      "options": [
        "A) How you think restaurant?",
        "B) Did you enjoy the food at that restaurant?",
        "C) What restaurant likes you?",
        "D) Why you opinion restaurant?"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Complete the sentence: 'My sister _____ that learning a new language opens great career opportunities.'",
      "options": [
        "A) think",
        "B) thinking",
        "C) thinks",
        "D) are think"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Which response is warm and natural when a colleague shares good news?",
      "options": [
        "A) Never tell me.",
        "B) That's terrible.",
        "C) I don't think.",
        "D) That's wonderful! I'm so happy for you."
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Fill in the blank: '_____ is your favourite cuisine—South Indian or Chinese?'",
      "options": [
        "A) Which",
        "B) Who",
        "C) Whom",
        "D) Where"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Choose the right verb form: 'Both of my parents _____ gardening on weekends.'",
      "options": [
        "A) enjoys",
        "B) enjoy",
        "C) enjoying",
        "D) is enjoy"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Which word describes a lecture or movie that fails to hold your interest?",
      "options": [
        "A) Helpful",
        "B) Exciting",
        "C) Boring",
        "D) Delicious"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Complete the friendly transition in conversation: 'I also enjoy cricket. What _____ you?'",
      "options": [
        "A) for",
        "B) with",
        "C) from",
        "D) about"
      ],
      "correctIndex": 3
    }
  ],
  "12": [
    {
      "id": 1,
      "question": "What are you doing right now? Choose the grammatically correct reply:",
      "options": [
        "A) I am typing an important email.",
        "B) I typing an important email.",
        "C) I is typing an important email.",
        "D) I are typing an important email."
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Complete the Present Continuous sentence: 'She _____ preparing lunch in the kitchen.'",
      "options": [
        "A) are",
        "B) is",
        "C) am",
        "D) be"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Fill in the blank: 'The children _____ playing cricket in the park right now.'",
      "options": [
        "A) is",
        "B) am",
        "C) are",
        "D) was"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Correct the mistake: 'They waiting outside the gate.'",
      "options": [
        "A) They is waiting outside the gate.",
        "B) They am waiting outside the gate.",
        "C) They be waiting outside the gate.",
        "D) They are waiting outside the gate."
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Choose the correctly spelled '-ing' form of 'run':",
      "options": [
        "A) running",
        "B) runing",
        "C) runying",
        "D) runsing"
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Choose the correctly spelled '-ing' form of 'sit':",
      "options": [
        "A) siting",
        "B) sitting",
        "C) sittting",
        "D) sitsing"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Fill in the blank: 'Look outside! It _____ raining heavily.'",
      "options": [
        "A) are",
        "B) am",
        "C) is",
        "D) be"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Complete the phone update: 'Please hold on; I _____ opening the file right now.'",
      "options": [
        "A) is",
        "B) are",
        "C) be",
        "D) am"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Which sentence shows an action happening around these days (current temporary period)?",
      "options": [
        "A) I am learning Spanish this month.",
        "B) I learned Spanish last year.",
        "C) I will learn Spanish next decade.",
        "D) I spoke Spanish yesterday."
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Fix the error: 'My brother are studying for his exams now.'",
      "options": [
        "A) My brother am studying for his exams now.",
        "B) My brother is studying for his exams now.",
        "C) My brother studying for his exams now.",
        "D) My brother be studying for his exams now."
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Choose the right verb form: 'Who _____ speaking on the stage at the moment?'",
      "options": [
        "A) are",
        "B) am",
        "C) is",
        "D) do"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Complete the negative Present Continuous sentence: 'I _____ watching TV right now; I'm reading.'",
      "options": [
        "A) not",
        "B) amn't",
        "C) don't",
        "D) am not"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Fill in the blank: 'Listen! Someone _____ knocking at the front door.'",
      "options": [
        "A) is",
        "B) are",
        "C) am",
        "D) were"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Choose the right verb form: 'We are _____ our project presentation today.'",
      "options": [
        "A) finish",
        "B) finishing",
        "C) finished",
        "D) finishes"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Identify the present-continuous sentence that is grammatically INCORRECT:",
      "options": [
        "A) She is reading a novel.",
        "B) I am drinking tea.",
        "C) He are washing his car.",
        "D) They are cleaning the room."
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Complete the question: 'Is your sister _____ dinner right now?'",
      "options": [
        "A) cook",
        "B) cooked",
        "C) cooks",
        "D) cooking"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Choose the short affirmative reply to 'Are they working from home today?'",
      "options": [
        "A) Yes, they are.",
        "B) Yes, they do.",
        "C) Yes, they working.",
        "D) Yes, they is."
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Complete the sentence: 'The team is _____ a new office branch this quarter.'",
      "options": [
        "A) open",
        "B) opening",
        "C) opened",
        "D) opens"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Which time expression signals Present Continuous?",
      "options": [
        "A) Last month",
        "B) Two days ago",
        "C) Right now",
        "D) Every Sunday"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Complete the sentence: 'You _____ making very good progress in your speaking.'",
      "options": [
        "A) is",
        "B) am",
        "C) be",
        "D) are"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Fill in the blank: 'He is _____ on the phone with a client.'",
      "options": [
        "A) talking",
        "B) talk",
        "C) talked",
        "D) talks"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Choose the correctly spelled '-ing' form of 'make':",
      "options": [
        "A) makeing",
        "B) making",
        "C) makking",
        "D) makesing"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "What polite expression asks someone to wait briefly while you check something?",
      "options": [
        "A) Stop forever.",
        "B) Leave now.",
        "C) Give me a second.",
        "D) I already finished."
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Complete the question: 'Where _____ Neha going with her suitcase?'",
      "options": [
        "A) are",
        "B) am",
        "C) does",
        "D) is"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Fix the error: 'I am write a message to my teacher.'",
      "options": [
        "A) I am writing a message to my teacher.",
        "B) I writing a message to my teacher.",
        "C) I is writing a message to my teacher.",
        "D) I am wrote a message to my teacher."
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Complete the sentence: 'Why _____ you smiling at your phone?'",
      "options": [
        "A) is",
        "B) are",
        "C) do",
        "D) am"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Fill in the blank: 'Right now, many students _____ attending the live workshop.'",
      "options": [
        "A) is",
        "B) am",
        "C) are",
        "D) was"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Which sentence describes something happening in your room at this exact moment?",
      "options": [
        "A) The fan spin fast.",
        "B) The fan is spin fast.",
        "C) The fan are spinning fast.",
        "D) The ceiling fan is spinning quietly."
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Complete the sentence: 'Currently, I _____ working on a software project.'",
      "options": [
        "A) am",
        "B) is",
        "C) are",
        "D) be"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Choose the right verb form: 'Are you _____ to the audio lesson carefully?'",
      "options": [
        "A) listen",
        "B) listening",
        "C) listened",
        "D) listens"
      ],
      "correctIndex": 1
    }
  ],
  "13": [
    {
      "id": 1,
      "question": "Which sentence describes a planned future arrangement using Present Continuous?",
      "options": [
        "A) I slept early yesterday.",
        "B) I always drink tea.",
        "C) We are flying to Hyderabad tomorrow morning.",
        "D) She was reading at 8 PM."
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Complete the negative Present Continuous sentence: 'I'm _____ going anywhere this weekend.'",
      "options": [
        "A) no",
        "B) don't",
        "C) didn't",
        "D) not"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "When describing a photo where a man stands beside a car, which sentence is correct?",
      "options": [
        "A) A man is standing next to a blue car.",
        "B) A man standing next to a blue car.",
        "C) A man are standing next to a blue car.",
        "D) A man is stand next to a blue car."
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Describe an action in a picture: 'Two girls _____ sitting on a wooden bench.'",
      "options": [
        "A) is",
        "B) are",
        "C) am",
        "D) was"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Complete the picture description: 'In the background, a child is _____ a kite.'",
      "options": [
        "A) fly",
        "B) flew",
        "C) flying",
        "D) flies"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Complete the negative statement: 'He _____ attending today's seminar because he is unwell.'",
      "options": [
        "A) aren't",
        "B) not",
        "C) don't",
        "D) isn't"
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Choose the correct Yes/No question about tomorrow's schedule:",
      "options": [
        "A) Are you meeting the client tomorrow?",
        "B) Do you meeting the client tomorrow?",
        "C) You are meeting the client tomorrow?",
        "D) Is you meeting the client tomorrow?"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Which short negative reply answers 'Is Amit joining us tonight?'",
      "options": [
        "A) No, he don't.",
        "B) No, he isn't.",
        "C) No, he aren't.",
        "D) No, he not."
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Complete the picture location phrase: '_____ the left side of the photo, two people are talking.'",
      "options": [
        "A) At",
        "B) To",
        "C) On",
        "D) Under"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Complete the picture location phrase: 'There is a tall building _____ the background.'",
      "options": [
        "A) on",
        "B) at",
        "C) to",
        "D) in"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Fix the error: 'They aren't come to the office tomorrow.'",
      "options": [
        "A) They aren't coming to the office tomorrow.",
        "B) They isn't coming to the office tomorrow.",
        "C) They don't coming to the office tomorrow.",
        "D) They not coming to the office tomorrow."
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Complete the WH-question about future plans: 'Who _____ coming with you to the conference?'",
      "options": [
        "A) are",
        "B) is",
        "C) do",
        "D) am"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Describe someone's clothing in a photo: 'The woman is _____ a yellow sari.'",
      "options": [
        "A) wear",
        "B) wore",
        "C) wearing",
        "D) wears"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Complete the future plan: 'We are _____ our grandparents this Sunday.'",
      "options": [
        "A) visit",
        "B) visited",
        "C) visits",
        "D) visiting"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Fix the short answer mistake: 'Are you leaving now?' -> 'Yes, I leaving.'",
      "options": [
        "A) Yes, I am.",
        "B) Yes, I do.",
        "C) Yes, I are.",
        "D) Yes, I be."
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Which sentence describes a scene clearly in Present Continuous?",
      "options": [
        "A) A shopkeeper selling fruits in the street.",
        "B) A shopkeeper is selling fresh fruits at the corner stall.",
        "C) A shopkeeper are selling fruits at the stall.",
        "D) A shopkeeper is sell fruits at the stall."
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Complete the WH-question: 'What are you _____ for dinner tonight?'",
      "options": [
        "A) cook",
        "B) cooked",
        "C) cooking",
        "D) cooks"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Complete the negative future arrangement: 'We _____ hosting any event next week.'",
      "options": [
        "A) isn't",
        "B) don't",
        "C) not",
        "D) aren't"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Fill in the blank: '_____ she bringing her laptop to tomorrow's workshop?'",
      "options": [
        "A) Is",
        "B) Are",
        "C) Do",
        "D) Does"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Which phrase refers to the part of a picture nearest the viewer (the front)?",
      "options": [
        "A) In the past",
        "B) In the foreground",
        "C) Tomorrow",
        "D) Yesterday"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Complete the sentence: 'Everyone in the photo looks cheerful; they are _____ together.'",
      "options": [
        "A) laugh",
        "B) laughed",
        "C) laughing",
        "D) laughs"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Fill in the blank: 'When _____ you travelling to Ahmedabad?'",
      "options": [
        "A) is",
        "B) do",
        "C) am",
        "D) are"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Identify the sentence with a grammatical mistake:",
      "options": [
        "A) Why you are carrying two bags?",
        "B) Who is sitting next to the window?",
        "C) Which train are they catching tonight?",
        "D) She isn't working tomorrow."
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Complete the picture description: 'A dog is _____ peacefully under the tree.'",
      "options": [
        "A) sleep",
        "B) sleeping",
        "C) slept",
        "D) sleeps"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Complete the negative statement: 'My friends _____ coming tonight because of the rain.'",
      "options": [
        "A) isn't",
        "B) doesn't",
        "C) aren't",
        "D) not"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Which phrase means 'eagerly waiting with excitement for a future event'?",
      "options": [
        "A) Never mind",
        "B) Running late",
        "C) Looking back",
        "D) Looking forward to it"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Fill in the blank: 'How are you _____ for your upcoming job interview?'",
      "options": [
        "A) preparing",
        "B) prepare",
        "C) prepared",
        "D) prepares"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Choose the right verb form: 'It looks like the sun is _____ brightly in this photo.'",
      "options": [
        "A) shine",
        "B) shining",
        "C) shone",
        "D) shines"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Complete the reply: 'Are you attending the 4 PM call?' -> 'No, I _____.'",
      "options": [
        "A) don't",
        "B) won't am",
        "C) 'm not",
        "D) isn't"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Which sentence shows an upcoming plan using Present Continuous?",
      "options": [
        "A) He goes to Jaipur last year.",
        "B) He is go to Jaipur tomorrow.",
        "C) He going to Jaipur next week.",
        "D) He is travelling to Jaipur next Friday."
      ],
      "correctIndex": 3
    }
  ],
  "14": [
    {
      "id": 1,
      "question": "Complete the past sentence: 'I _____ to the grocery market yesterday evening.'",
      "options": [
        "A) went",
        "B) go",
        "C) gone",
        "D) going"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Choose the correct Simple Past form: 'She _____ a delicious lunch yesterday.'",
      "options": [
        "A) cook",
        "B) cooked",
        "C) cooking",
        "D) cooks"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Fill in the blank: 'We _____ a helpful documentary last night.'",
      "options": [
        "A) watch",
        "B) watching",
        "C) watched",
        "D) watches"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Choose the irregular past form (V2) of 'buy': 'He _____ a new laptop two days ago.'",
      "options": [
        "A) buyed",
        "B) buying",
        "C) buys",
        "D) bought"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Complete the past sentence: 'They _____ at the hotel around midnight.'",
      "options": [
        "A) arrived",
        "B) arrive",
        "C) arriving",
        "D) arrives"
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Choose the irregular past form of 'meet': 'I _____ my former teacher at the bookstore.'",
      "options": [
        "A) meeted",
        "B) met",
        "C) meeting",
        "D) meets"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Correct the mistake: 'Yesterday I goed to the hospital.'",
      "options": [
        "A) Yesterday I gone to the hospital.",
        "B) Yesterday I going to the hospital.",
        "C) Yesterday I went to the hospital.",
        "D) Yesterday I was go to the hospital."
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Correct the mistake: 'He eated an apple after breakfast.'",
      "options": [
        "A) He eaten an apple.",
        "B) He eating an apple.",
        "C) He eat an apple yesterday.",
        "D) He ate an apple after breakfast."
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Choose the irregular past form of 'drink': 'She _____ warm milk before sleeping.'",
      "options": [
        "A) drank",
        "B) drinked",
        "C) drunk",
        "D) drinking"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Choose the irregular past form of 'write': 'I _____ three emails yesterday morning.'",
      "options": [
        "A) writed",
        "B) wrote",
        "C) written",
        "D) writing"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Fill in the blank: 'We _____ a busy team meeting yesterday afternoon.'",
      "options": [
        "A) have",
        "B) has",
        "C) had",
        "D) having"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Choose the irregular past form of 'speak': 'The manager _____ to all employees about the new goal.'",
      "options": [
        "A) speaked",
        "B) spoken",
        "C) speaking",
        "D) spoke"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Fill in the blank: 'They _____ their festival with family and neighbours.'",
      "options": [
        "A) celebrated",
        "B) celebrate",
        "C) celebrating",
        "D) celebrates"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Choose the past form of 'study': 'She _____ for two hours yesterday evening.'",
      "options": [
        "A) studyed",
        "B) studied",
        "C) studying",
        "D) study"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Complete the past sentence: 'The train _____ the platform ten minutes ago.'",
      "options": [
        "A) leaved",
        "B) leaving",
        "C) left",
        "D) leaves"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Choose the past form of 'see': 'We _____ a rainbow after the rain stopped.'",
      "options": [
        "A) seed",
        "B) seen",
        "C) seeing",
        "D) saw"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Fill in the blank: 'I _____ late this morning because my alarm didn't ring.'",
      "options": [
        "A) woke up",
        "B) wake up",
        "C) waking up",
        "D) woken up"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Which past time expression means 'two days before today'?",
      "options": [
        "A) Two days next",
        "B) Two days ago",
        "C) Two days tomorrow",
        "D) In two days"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Fix the error: 'She buy a new dress last Sunday.'",
      "options": [
        "A) She buys a new dress last Sunday.",
        "B) She buying a new dress last Sunday.",
        "C) She bought a new dress last Sunday.",
        "D) She buyed a new dress last Sunday."
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Complete the sentence: 'Our holiday in Shimla _____ unforgettable!'",
      "options": [
        "A) are",
        "B) were",
        "C) is",
        "D) was"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Fill in the blank: 'All my friends _____ the picnic yesterday.'",
      "options": [
        "A) enjoyed",
        "B) enjoy",
        "C) enjoying",
        "D) enjoys"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Choose the irregular past form of 'sleep': 'I _____ deeply for eight hours last night.'",
      "options": [
        "A) sleeped",
        "B) slept",
        "C) sleeping",
        "D) sleeps"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Complete the sentence: 'They _____ back from their business trip on Monday.'",
      "options": [
        "A) returned back",
        "B) returning",
        "C) returned",
        "D) returns"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Identify the past-tense sentence that is grammatically INCORRECT:",
      "options": [
        "A) I finished my assignment early.",
        "B) She worked from home yesterday.",
        "C) We played badminton last evening.",
        "D) He was go to the gym yesterday."
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Fill in the blank: 'The workshop _____ at 9 AM yesterday.'",
      "options": [
        "A) started",
        "B) start",
        "C) starting",
        "D) starts"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Choose the past form of 'come': 'My cousins _____ to visit us last week.'",
      "options": [
        "A) comed",
        "B) came",
        "C) coming",
        "D) comes"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Complete the reaction about yesterday's trip: 'We _____ a wonderful time together!'",
      "options": [
        "A) has",
        "B) having",
        "C) had",
        "D) have"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Which verb means 'to travel back to a place you visited earlier'?",
      "options": [
        "A) Leave",
        "B) Forget",
        "C) Start",
        "D) Return"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Complete the sentence: 'I suddenly _____ my neighbour's name this morning.'",
      "options": [
        "A) remembered",
        "B) remember",
        "C) remembering",
        "D) remembers"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Choose the right verb form: 'He _____ his old laptop and bought a new one.'",
      "options": [
        "A) selled",
        "B) sold",
        "C) selling",
        "D) sells"
      ],
      "correctIndex": 1
    }
  ],
  "15": [
    {
      "id": 1,
      "question": "Complete the negative past sentence: 'I _____ to college yesterday because of the heavy rain.'",
      "options": [
        "A) didn't went",
        "B) don't go",
        "C) didn't go",
        "D) not went"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Complete the Yes/No question: '_____ you watch that movie last weekend?'",
      "options": [
        "A) Do",
        "B) Does",
        "C) Have",
        "D) Did"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Correct the mistake: 'She didn't finished her work on time.'",
      "options": [
        "A) She didn't finish her work on time.",
        "B) She doesn't finished her work.",
        "C) She didn't finishing her work.",
        "D) She not finished her work."
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Correct the mistake: 'Did you went to Jaipur last month?'",
      "options": [
        "A) Did you gone to Jaipur?",
        "B) Did you go to Jaipur last month?",
        "C) Were you go to Jaipur?",
        "D) Do you went to Jaipur?"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Complete the negative sentence: 'We _____ travel anywhere during the holidays.'",
      "options": [
        "A) didn't travelled",
        "B) don't travelled",
        "C) didn't travel",
        "D) not travel"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Complete the short reply: 'Did they enjoy the celebration?' -> 'Yes, they _____.'",
      "options": [
        "A) do",
        "B) enjoyed",
        "C) were",
        "D) did"
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Complete the short negative reply: 'Did Ananya call you last night?' -> 'No, she _____.'",
      "options": [
        "A) didn't",
        "B) doesn't",
        "C) wasn't",
        "D) not"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Fill in the blank: 'Where _____ your brother stay in Bengaluru last week?'",
      "options": [
        "A) does",
        "B) did",
        "C) was",
        "D) has"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Fix the error: 'Where did you went after the class?'",
      "options": [
        "A) Where did you gone?",
        "B) Where you went?",
        "C) Where did you go after the class?",
        "D) Where were you went?"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Complete the question: 'Did she _____ the invitation to everyone?'",
      "options": [
        "A) sent",
        "B) sends",
        "C) sending",
        "D) send"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Choose the right WH-question asking about reason: '_____ did he leave the job?'",
      "options": [
        "A) Why",
        "B) Who",
        "C) Whom",
        "D) Whose"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Choose the right WH-question asking about method: '_____ did you travel to Goa?'",
      "options": [
        "A) Who",
        "B) How",
        "C) Whom",
        "D) Whose"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Complete the subject question: '_____ helped you repair the bike yesterday?'",
      "options": [
        "A) Whom",
        "B) Whose",
        "C) Who",
        "D) Where"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Complete the choice question: '_____ book did you borrow from the library?'",
      "options": [
        "A) Who",
        "B) Whom",
        "C) Where",
        "D) Which"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Complete the ownership question: '_____ car did you drive to the wedding?'",
      "options": [
        "A) Whose",
        "B) Who",
        "C) Whom",
        "D) When"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Identify the past question or negative sentence that is grammatically INCORRECT:",
      "options": [
        "A) Did he arrive on time?",
        "B) Did she saw the message?",
        "C) I didn't forget your name.",
        "D) What did you eat for dinner?"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Fill in the blank: 'He didn't _____ my pen back yesterday.'",
      "options": [
        "A) gave",
        "B) given",
        "C) give",
        "D) giving"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Which verb means 'to take something from someone for a short time and return it later'?",
      "options": [
        "A) Forget",
        "B) Lose",
        "C) Sell",
        "D) Borrow"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Complete the enthusiastic reaction to a past experience: 'It was my _____ time visiting the hills, and I loved it!'",
      "options": [
        "A) first",
        "B) never",
        "C) always",
        "D) tomorrow"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "How do you ask someone about their childhood memory?",
      "options": [
        "A) What is your favourite memory when you child?",
        "B) What is your favourite childhood memory?",
        "C) Which memory you favourite childhood?",
        "D) Who memory childhood?"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Complete the sentence: 'I _____ something new at yesterday's workshop.'",
      "options": [
        "A) learn",
        "B) learning",
        "C) learned",
        "D) didn't learned"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Complete the question: 'When _____ the guests arrive at your house?'",
      "options": [
        "A) do",
        "B) does",
        "C) were",
        "D) did"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Fix the mistake: 'They didn't attended the meeting yesterday.'",
      "options": [
        "A) They didn't attend the meeting yesterday.",
        "B) They don't attended the meeting.",
        "C) They didn't attending the meeting.",
        "D) They wasn't attend the meeting."
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Which noun means 'a joyful party or event to honour something special'?",
      "options": [
        "A) Accident",
        "B) Celebration",
        "C) Complaint",
        "D) Delay"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Complete the question: 'Whom did you _____ for lunch yesterday?'",
      "options": [
        "A) invited",
        "B) invites",
        "C) invite",
        "D) inviting"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Complete the negative past sentence: 'My laptop _____ work properly yesterday morning.'",
      "options": [
        "A) doesn't",
        "B) wasn't",
        "C) don't",
        "D) didn't"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Which sentence asks correctly about what happened at work yesterday?",
      "options": [
        "A) What did you do at work yesterday?",
        "B) What did you did at work yesterday?",
        "C) What you did at work yesterday?",
        "D) What do you did yesterday?"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Fill in the blank: '_____ did you buy that nice backpack from?'",
      "options": [
        "A) Who",
        "B) Where",
        "C) When",
        "D) Whom"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Complete the sentence: 'I didn't _____ your call because my phone was on silent.'",
      "options": [
        "A) heard",
        "B) hearing",
        "C) hear",
        "D) hears"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Choose the grammatically correct Simple Past question:",
      "options": [
        "A) Did she finished the report?",
        "B) Did she finishes the report?",
        "C) Did she finishing the report?",
        "D) Did she finish the report?"
      ],
      "correctIndex": 3
    }
  ],
  "16": [
    {
      "id": 1,
      "question": "Which sentence uses story linking words in logical order?",
      "options": [
        "A) First, I woke up early; then, I packed my bag; finally, I caught the train.",
        "B) Finally, I woke up; first, I caught the train.",
        "C) Suddenly, I caught first; then, woke up.",
        "D) After that, I wake up; first, caught train."
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Complete the unexpected twist in a story: 'We were walking quietly when, _____, it started pouring rain.'",
      "options": [
        "A) finally",
        "B) suddenly",
        "C) first",
        "D) usually"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Choose the past verb: 'Luckily, a kind driver _____ and offered us a ride to the station.'",
      "options": [
        "A) stop",
        "B) stopping",
        "C) stopped",
        "D) stops"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Complete the story beginning: '_____ upon a time, a young artist lived in a small coastal town.'",
      "options": [
        "A) First",
        "B) Suddenly",
        "C) Finally",
        "D) Once"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Fix the tense error in this story line: 'Then I meet my childhood friend near the cafe.'",
      "options": [
        "A) Then I met my childhood friend near the cafe.",
        "B) Then I meeting my childhood friend.",
        "C) Then I am meet my childhood friend.",
        "D) Then I meets my childhood friend."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Complete the positive outcome: 'I dropped my keys in the dark, but _____, a security guard had a torch.'",
      "options": [
        "A) unfortunately",
        "B) luckily",
        "C) first",
        "D) never"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Complete the ending of a story: 'After three hours of searching, we _____ reached the guest house.'",
      "options": [
        "A) first",
        "B) once",
        "C) finally",
        "D) suddenly"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Which word describes a lucky rescue or saving someone from danger?",
      "options": [
        "A) Problem",
        "B) Accident",
        "C) Surprise",
        "D) Rescue"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Fix the story sentence: 'First, I go to the shop yesterday.'",
      "options": [
        "A) First, I went to the shop yesterday.",
        "B) First, I going to the shop yesterday.",
        "C) First, I gone to the shop yesterday.",
        "D) First, I goes to the shop yesterday."
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Choose the right linking word for bad luck: 'We reached the airport early; _____, the flight was delayed by two hours.'",
      "options": [
        "A) luckily",
        "B) unfortunately",
        "C) happily",
        "D) first"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Complete the narrative: 'I _____ my wallet on the bus, so I informed the conductor immediately.'",
      "options": [
        "A) lose",
        "B) losing",
        "C) lost",
        "D) losed"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Fill in the blank: 'A helpful stranger _____ my phone and called my brother.'",
      "options": [
        "A) find",
        "B) finding",
        "C) finds",
        "D) found"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Complete the sentence: 'I warmly _____ the shopkeeper for his honesty.'",
      "options": [
        "A) thanked",
        "B) thank",
        "C) thanking",
        "D) thanks"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Fix the error: 'Finally I come home at midnight last night.'",
      "options": [
        "A) Finally I coming home at midnight.",
        "B) Finally I came home at midnight last night.",
        "C) Finally I comed home at midnight.",
        "D) Finally I comes home at midnight."
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Which adjective means 'so special and memorable that you will always remember it'?",
      "options": [
        "A) Boring",
        "B) Ordinary",
        "C) Unforgettable",
        "D) Forgotten"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Complete the story sequence: 'First, we checked our tickets. _____, we boarded the train.'",
      "options": [
        "A) Tomorrow",
        "B) Never",
        "C) Usually",
        "D) After that"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Which word means 'an exciting, unusual journey or experience'?",
      "options": [
        "A) Adventure",
        "B) Schedule",
        "C) Receipt",
        "D) Deadline"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Fill in the blank: 'While hiking up the hill, we _____ a wonderful view of the valley.'",
      "options": [
        "A) see",
        "B) saw",
        "C) seeing",
        "D) seen"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Identify the sentence with a tense error in storytelling:",
      "options": [
        "A) One day, I visited my village.",
        "B) Suddenly, a monkey jumped onto the wall.",
        "C) After that, everybody laughs loudly yesterday.",
        "D) Finally, we returned home safely."
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Complete the sentence: 'At first we felt nervous, but soon everyone _____ comfortable.'",
      "options": [
        "A) feel",
        "B) feeling",
        "C) feels",
        "D) felt"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Which word means 'the answer or way out of a difficult situation'?",
      "options": [
        "A) Solution",
        "B) Accident",
        "C) Trouble",
        "D) Surprise"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Fill in the blank: 'When the power came back on, we all _____ with relief.'",
      "options": [
        "A) smile",
        "B) smiled",
        "C) smiling",
        "D) smiles"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Complete the story reaction: 'That trip truly _____ the best day of my summer!'",
      "options": [
        "A) become",
        "B) becoming",
        "C) became",
        "D) becomes"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Fix the error: 'Suddenly I see a deer crossing the forest road yesterday.'",
      "options": [
        "A) Suddenly I seeing a deer yesterday.",
        "B) Suddenly I seen a deer yesterday.",
        "C) Suddenly I am see a deer yesterday.",
        "D) Suddenly I saw a deer crossing the forest road yesterday."
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Complete the story line: '_____ I realised that I had left my umbrella at the cafe.'",
      "options": [
        "A) Suddenly",
        "B) Always",
        "C) Tomorrow",
        "D) Rarely"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "What is the past form (V2) of the verb 'realise'?",
      "options": [
        "A) realising",
        "B) realised",
        "C) realises",
        "D) realise"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Complete the opening line of a personal anecdote: 'One _____, my friends and I decided to cycle to the river.'",
      "options": [
        "A) finally",
        "B) suddenly",
        "C) day",
        "D) luckily"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Which phrase naturally asks a friend to tell you about an unexpected event?",
      "options": [
        "A) Tell story fast.",
        "B) What happen tomorrow?",
        "C) Why you memory?",
        "D) Really? What happened next?"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Fill in the blank: 'Everything ended happily; it was a great _____ to our trip.'",
      "options": [
        "A) ending",
        "B) problem",
        "C) accident",
        "D) stranger"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Choose the grammatically correct story sentence:",
      "options": [
        "A) First we lost our way, then we ask a policeman.",
        "B) First we lost our way, and then a policeman guided us to the station.",
        "C) First we lose our way, finally we reaches home.",
        "D) First we losing our way, after that we happy."
      ],
      "correctIndex": 1
    }
  ],
  "17": [
    {
      "id": 1,
      "question": "Complete the interrupted action sentence: 'I _____ reading a book when the lights went out.'",
      "options": [
        "A) were",
        "B) am",
        "C) was",
        "D) are"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Fill in the blank: 'They _____ having dinner when their guests arrived.'",
      "options": [
        "A) was",
        "B) are",
        "C) am",
        "D) were"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Choose the grammatically correct Past Continuous sentence:",
      "options": [
        "A) She was cooking rice when the phone rang.",
        "B) She were cooking rice when the phone rang.",
        "C) She was cook rice when the phone rang.",
        "D) She is cooking rice when the phone rang."
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Complete the simultaneous actions: 'While my father was watering the plants, my mother _____ making tea.'",
      "options": [
        "A) were",
        "B) was",
        "C) is",
        "D) be"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Correct the mistake: 'They was playing cricket in the evening.'",
      "options": [
        "A) They is playing cricket.",
        "B) They was play cricket.",
        "C) They were playing cricket in the evening.",
        "D) They are playing cricket yesterday."
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Correct the mistake: 'I was study for my test when you knocked.'",
      "options": [
        "A) I were studying when you knocked.",
        "B) I was studied when you knocked.",
        "C) I am studying when you knocked.",
        "D) I was studying for my test when you knocked."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Complete the question: 'What _____ you doing yesterday at 9 PM?'",
      "options": [
        "A) were",
        "B) was",
        "C) did",
        "D) are"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Complete the sentence: 'While we were _____ to Jaipur, it suddenly started to hail.'",
      "options": [
        "A) drive",
        "B) driving",
        "C) drove",
        "D) drives"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Choose the right verb: 'He was _____ on the phone when the bus arrived.'",
      "options": [
        "A) talk",
        "B) talked",
        "C) talking",
        "D) talks"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Complete the sentence: 'My friend called me _____ I was preparing dinner.'",
      "options": [
        "A) tomorrow",
        "B) ago",
        "C) always",
        "D) while"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Fix the error: 'She were cleaning her desk at 5 PM.'",
      "options": [
        "A) She was cleaning her desk at 5 PM.",
        "B) She were clean her desk at 5 PM.",
        "C) She is cleaning her desk yesterday.",
        "D) She was cleaned her desk at 5 PM."
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Complete the negative Past Continuous sentence: 'I _____ using my phone during the lecture.'",
      "options": [
        "A) weren't",
        "B) wasn't",
        "C) didn't",
        "D) am not"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Complete the Yes/No question: '_____ it raining when you left the office?'",
      "options": [
        "A) Were",
        "B) Did",
        "C) Was",
        "D) Is"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Complete the short reply: 'Were they waiting at the gate?' -> 'Yes, they _____.'",
      "options": [
        "A) was",
        "B) did",
        "C) are",
        "D) were"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Which phrase introduces a sudden interruption smoothly: 'We were talking outside; _____, we heard a loud sound.'?",
      "options": [
        "A) all of a sudden",
        "B) every day",
        "C) next month",
        "D) since morning"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Identify the past-continuous sentence that is grammatically INCORRECT:",
      "options": [
        "A) I was listening to music at 7 PM.",
        "B) He was drive slowly in the fog.",
        "C) We were watching the match together.",
        "D) She was writing notes during class."
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Fill in the blank: 'The children were _____ quietly when the teacher walked in.'",
      "options": [
        "A) draw",
        "B) drew",
        "C) drawing",
        "D) draws"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Which word means 'happening without any warning or when nobody expected it'?",
      "options": [
        "A) Scheduled",
        "B) Usual",
        "C) Planned",
        "D) Unexpected"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Complete the dialogue: 'What happened during your commute?' -> 'While I _____ waiting for an auto, I met my cousin.'",
      "options": [
        "A) was",
        "B) were",
        "C) am",
        "D) did"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Choose the right verb form: 'What were your parents _____ when you reached home?'",
      "options": [
        "A) do",
        "B) doing",
        "C) did",
        "D) does"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Fix the tense error: 'While I studied, my sister was called me.'",
      "options": [
        "A) While I was study, my sister called me.",
        "B) While I studying, my sister called me.",
        "C) While I was studying, my sister called me.",
        "D) While I studied, my sister calling me."
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Fill in the blank: 'We got stuck in heavy _____ while driving to the airport.'",
      "options": [
        "A) moment",
        "B) noise",
        "C) electricity",
        "D) traffic"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Complete the negative question: 'Why _____ she answering her phone at 6 PM?'",
      "options": [
        "A) wasn't",
        "B) weren't",
        "C) didn't",
        "D) isn't"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Choose the right verb: 'The dog started barking when someone was _____ at the door.'",
      "options": [
        "A) knock",
        "B) knocking",
        "C) knocked",
        "D) knocks"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Complete the sentence: 'At 4 PM yesterday, I was _____ an interview online.'",
      "options": [
        "A) attend",
        "B) attended",
        "C) attending",
        "D) attends"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Which phrase means 'at that exact point in time in the past'?",
      "options": [
        "A) Soon",
        "B) Next week",
        "C) Every day",
        "D) At that moment"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Complete the sentence: 'My brother dropped a plate while he _____ carrying it to the table.'",
      "options": [
        "A) was",
        "B) were",
        "C) is",
        "D) did"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Which word means 'an event or person that stops an ongoing activity temporarily'?",
      "options": [
        "A) Routine",
        "B) Interruption",
        "C) Continuation",
        "D) Decision"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Fix the error: 'They were watch a cricket match when the electricity went off.'",
      "options": [
        "A) They was watching a cricket match.",
        "B) They were watched a cricket match.",
        "C) They were watching a cricket match when the electricity went off.",
        "D) They are watching a cricket match yesterday."
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Choose the grammatically correct Past Continuous negative answer: 'Was he sleeping at 10 AM?' -> 'No, he _____.'",
      "options": [
        "A) didn't",
        "B) weren't",
        "C) isn't",
        "D) wasn't"
      ],
      "correctIndex": 3
    }
  ],
  "18": [
    {
      "id": 1,
      "question": "Complete the life experience sentence: 'I have _____ visited Mount Abu.'",
      "options": [
        "A) never",
        "B) ever",
        "C) yesterday",
        "D) ago"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Complete the question: 'Have you _____ given a speech in front of a large crowd?'",
      "options": [
        "A) never",
        "B) ever",
        "C) yet",
        "D) yesterday"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Fill in the blank: 'She _____ completed her postgraduate diploma in marketing.'",
      "options": [
        "A) have",
        "B) having",
        "C) has",
        "D) is"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Correct the mistake: 'I have saw that movie twice.'",
      "options": [
        "A) I have see that movie twice.",
        "B) I has seen that movie twice.",
        "C) I am seen that movie twice.",
        "D) I have seen that movie twice."
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Correct the mistake: 'He have won several debate competitions.'",
      "options": [
        "A) He has won several debate competitions.",
        "B) He has win several debate competitions.",
        "C) He have win several debate competitions.",
        "D) He is won several debate competitions."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Which sentence uses the Present Perfect Tense accurately?",
      "options": [
        "A) We have went to Goa.",
        "B) We have travelled to three states this year.",
        "C) We has travelled to three states.",
        "D) We have travel to three states."
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "What is the past participle (V3) form of 'write'?",
      "options": [
        "A) wrote",
        "B) writing",
        "C) written",
        "D) writes"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "What is the past participle (V3) form of 'speak'?",
      "options": [
        "A) spoke",
        "B) speaking",
        "C) speaked",
        "D) spoken"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Fix the time-word clash: 'I have finished my graduation in 2021.'",
      "options": [
        "A) I finished my graduation in 2021.",
        "B) I has finished my graduation in 2021.",
        "C) I have finish my graduation in 2021.",
        "D) I finishing my graduation in 2021."
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Complete the milestone statement: 'My confidence _____ grown tremendously since I started practising.'",
      "options": [
        "A) have",
        "B) has",
        "C) are",
        "D) were"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Complete the career summary: 'So far, I have _____ two professional certificates.'",
      "options": [
        "A) earn",
        "B) earning",
        "C) earned",
        "D) earns"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Which word means 'knowledge or skill gained by actually doing a job or activity'?",
      "options": [
        "A) Mistake",
        "B) Delay",
        "C) Excuse",
        "D) Experience"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Complete the sentence: 'They _____ never attended an international webinar before.'",
      "options": [
        "A) have",
        "B) has",
        "C) are",
        "D) do"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Choose the short reply to 'Have you ever worked in customer support?'",
      "options": [
        "A) Yes, I did worked.",
        "B) Yes, I have.",
        "C) Yes, I am.",
        "D) Yes, I do."
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Which word means 'moving up to a more senior job position'?",
      "options": [
        "A) Graduation",
        "B) Vacation",
        "C) Promotion",
        "D) Silence"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Fix the error: 'She has wrote a very clear report.'",
      "options": [
        "A) She has write a clear report.",
        "B) She have written a clear report.",
        "C) She is written a clear report.",
        "D) She has written a very clear report."
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Complete the sentence: 'I've always _____ to improve my public speaking skills.'",
      "options": [
        "A) wanted",
        "B) want",
        "C) wanting",
        "D) wants"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Fill in the blank: 'Learning communication skills has _____ my career outlook.'",
      "options": [
        "A) change",
        "B) changed",
        "C) changing",
        "D) changes"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Identify the sentence that contains a grammatical error:",
      "options": [
        "A) He has learned five new skills.",
        "B) Have you ever met a famous author?",
        "C) I have visited Jaipur last winter.",
        "D) She has never flown on an airplane."
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Complete the negative Present Perfect sentence: 'He _____ decided which city to move to.'",
      "options": [
        "A) haven't",
        "B) didn't",
        "C) doesn't",
        "D) hasn't"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Which word means 'the ability to guide and motivate a group of people'?",
      "options": [
        "A) Leadership",
        "B) Hesitation",
        "C) Luggage",
        "D) Complaint"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Complete the question: 'What is the biggest goal you have _____ in your life?'",
      "options": [
        "A) achieve",
        "B) achieved",
        "C) achieving",
        "D) achieves"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Choose the right verb form: 'We have _____ many helpful colleagues over the years.'",
      "options": [
        "A) meet",
        "B) meeting",
        "C) met",
        "D) meets"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Complete the sentence: 'Have your parents _____ travelled outside India?'",
      "options": [
        "A) never",
        "B) yet",
        "C) still",
        "D) ever"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "What is the past participle (V3) form of 'give'?",
      "options": [
        "A) given",
        "B) gave",
        "C) giving",
        "D) gives"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Complete the reflection: 'I am still _____, and every day brings new progress.'",
      "options": [
        "A) learned",
        "B) learning",
        "C) learns",
        "D) learn"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Fill in the blank: 'This course has _____ me a lot of confidence.'",
      "options": [
        "A) give",
        "B) gave",
        "C) given",
        "D) giving"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "How do you ask someone about their past experience using Present Perfect?",
      "options": [
        "A) Have you ever works in sales?",
        "B) Did you ever worked in sales?",
        "C) Has you ever worked in sales?",
        "D) Have you ever worked in sales?"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Complete the sentence: 'She has _____ started working at a multinational company.'",
      "options": [
        "A) recently",
        "B) yesterday",
        "C) ago",
        "D) tomorrow"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Fix the mistake: 'They have went to attend a training workshop.'",
      "options": [
        "A) They has gone to attend a workshop.",
        "B) They have gone to attend a training workshop.",
        "C) They have going to attend a workshop.",
        "D) They had went to attend a workshop."
      ],
      "correctIndex": 1
    }
  ],
  "19": [
    {
      "id": 1,
      "question": "Complete the sentence for something that happened a moment ago: 'I have _____ submitted the application.'",
      "options": [
        "A) yet",
        "B) still",
        "C) just",
        "D) ago"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Complete the negative update: 'We haven't received the confirmation email _____.'",
      "options": [
        "A) already",
        "B) just",
        "C) recently",
        "D) yet"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Complete the positive early-completion sentence: 'He has _____ cleaned his room.'",
      "options": [
        "A) already",
        "B) yet",
        "C) still",
        "D) never yesterday"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Complete the question: 'Have you spoken to the client _____?'",
      "options": [
        "A) already yesterday",
        "B) yet",
        "C) just tomorrow",
        "D) still"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Complete the ongoing-delay sentence: 'She _____ hasn't replied to my message.'",
      "options": [
        "A) already",
        "B) yet",
        "C) still",
        "D) just"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Fix the mistake: 'I have just ate lunch.'",
      "options": [
        "A) I have just eat lunch.",
        "B) I has just eaten lunch.",
        "C) I am just eaten lunch.",
        "D) I have just eaten lunch."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Fix the mistake: 'Has she finish the assignment yet?'",
      "options": [
        "A) Has she finished the assignment yet?",
        "B) Have she finished the assignment yet?",
        "C) Did she finished the assignment yet?",
        "D) Has she finishing the assignment yet?"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Complete the sentence: 'The team has _____ updated the website design this week.'",
      "options": [
        "A) yet",
        "B) recently",
        "C) still",
        "D) yesterday"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "What is the past participle (V3) form of 'send'?",
      "options": [
        "A) sended",
        "B) sending",
        "C) sent",
        "D) sends"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "What is the past participle (V3) form of 'receive'?",
      "options": [
        "A) receive",
        "B) receiving",
        "C) receives",
        "D) received"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Choose the grammatically correct Present Perfect update:",
      "options": [
        "A) They have already booked the train tickets.",
        "B) They have already book the train tickets.",
        "C) They has already booked the train tickets.",
        "D) They have already booked yesterday."
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Complete the work reply: 'Did you check the invoice?' -> 'Yes, I've _____ checked it!'",
      "options": [
        "A) yet",
        "B) already",
        "C) still",
        "D) ago"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Complete the polite status update: 'I'm sorry, the parcel hasn't arrived _____.'",
      "options": [
        "A) just",
        "B) already",
        "C) yet",
        "D) recently"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Fix the time-word mistake: 'We have completed the project yesterday.'",
      "options": [
        "A) We have complete the project yesterday.",
        "B) We has completed the project yesterday.",
        "C) We are completed the project yesterday.",
        "D) We completed the project yesterday."
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Complete the sentence: 'My brother has just _____ from Pune.'",
      "options": [
        "A) returned",
        "B) return",
        "C) returning",
        "D) returns"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Choose the correct short negative reply to 'Has the manager signed the letter yet?'",
      "options": [
        "A) No, he didn't.",
        "B) No, he hasn't.",
        "C) No, he isn't.",
        "D) No, he doesn't."
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Fill in the blank: 'Have they _____ the hotel room for Friday?'",
      "options": [
        "A) confirm",
        "B) confirming",
        "C) confirmed",
        "D) confirms"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Identify the 'already / yet / just' sentence that is grammatically INCORRECT:",
      "options": [
        "A) She has just left the office.",
        "B) I still haven't heard back from him.",
        "C) Have you updated your resume yet?",
        "D) He have already sent the file."
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Complete the sentence: 'I _____ haven't found my house keys.'",
      "options": [
        "A) still",
        "B) yet",
        "C) just",
        "D) already"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Fill in the blank: 'Has Rahul _____ you the meeting link yet?'",
      "options": [
        "A) send",
        "B) sent",
        "C) sending",
        "D) sends"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "What does 'just now' indicate when reporting an activity?",
      "options": [
        "A) Next month",
        "B) Next year",
        "C) A very short time ago",
        "D) Every Sunday"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Complete the sentence: 'We have _____ started a new speaking club.'",
      "options": [
        "A) yet",
        "B) still",
        "C) ago",
        "D) recently"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Choose the right verb form: 'The train has just _____ at Platform 4.'",
      "options": [
        "A) arrived",
        "B) arrive",
        "C) arriving",
        "D) arrives"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Fix the error: 'She still haven't called me back.'",
      "options": [
        "A) She still haven't call me back.",
        "B) She still hasn't called me back.",
        "C) She yet hasn't called me back.",
        "D) She still didn't called me back."
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Complete the status message: 'Great news—the client has _____ approved our design!'",
      "options": [
        "A) yet",
        "B) still",
        "C) already",
        "D) ago"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Which verb means 'to hand in a completed form, report, or assignment officially'?",
      "options": [
        "A) Wait",
        "B) Delay",
        "C) Forget",
        "D) Submit"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Complete the question: '_____ you completed your homework yet?'",
      "options": [
        "A) Have",
        "B) Has",
        "C) Did",
        "D) Are"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Complete the negative sentence: 'I haven't _____ dinner yet because I worked late.'",
      "options": [
        "A) eat",
        "B) eaten",
        "C) ate",
        "D) eating"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Which short phrase politely tells someone you finished a task completely?",
      "options": [
        "A) Not yet.",
        "B) Still not.",
        "C) Yes, that's done.",
        "D) Maybe tomorrow."
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Complete the sentence: 'He has already _____ his coffee, so let's leave.'",
      "options": [
        "A) finish",
        "B) finishing",
        "C) finishes",
        "D) finished"
      ],
      "correctIndex": 3
    }
  ],
  "20": [
    {
      "id": 1,
      "question": "Complete the future plan: 'I _____ going to buy a new car next year.'",
      "options": [
        "A) am",
        "B) is",
        "C) are",
        "D) be"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Which sentence uses 'am/is/are going to + V1' correctly?",
      "options": [
        "A) She are going to open a bakery.",
        "B) She is going to open a bakery.",
        "C) She going to open a bakery.",
        "D) She is going to opens a bakery."
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Fill in the blank: 'They _____ going to move to Bengaluru next month.'",
      "options": [
        "A) is",
        "B) am",
        "C) are",
        "D) be"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Correct the mistake: 'He going to start a clothing shop.'",
      "options": [
        "A) He are going to start a shop.",
        "B) He am going to start a shop.",
        "C) He going to starts a shop.",
        "D) He is going to start a clothing shop."
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Correct the mistake: 'I am going to learns Spanish soon.'",
      "options": [
        "A) I am going to learn Spanish soon.",
        "B) I am going to learning Spanish soon.",
        "C) I am going to learned Spanish soon.",
        "D) I going to learn Spanish soon."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Choose the base verb after 'going to': 'We are going to _____ a new training course.'",
      "options": [
        "A) joined",
        "B) join",
        "C) joining",
        "D) joins"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Complete the question: 'What _____ you going to do after finishing college?'",
      "options": [
        "A) is",
        "B) do",
        "C) are",
        "D) will"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Complete the negative future plan: 'I'm _____ going to spend money carelessly this month.'",
      "options": [
        "A) no",
        "B) don't",
        "C) won't",
        "D) not"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Fill in the blank: 'My sister is going to _____ for a management job in Mumbai.'",
      "options": [
        "A) apply",
        "B) applied",
        "C) applying",
        "D) applies"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Which sentence expresses a personal goal clearly?",
      "options": [
        "A) My goal is build my business.",
        "B) My plan is to launch an online store next year.",
        "C) My plan are to launch a store.",
        "D) Planning my store next year is."
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Complete the sentence: 'Amit _____ going to visit his uncle this Sunday.'",
      "options": [
        "A) are",
        "B) am",
        "C) is",
        "D) be"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Fix the error: 'We is going to renovate our house.'",
      "options": [
        "A) We am going to renovate our house.",
        "B) We going to renovate our house.",
        "C) We are going renovate our house.",
        "D) We are going to renovate our house."
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Complete the question: '_____ she going to attend the seminar tomorrow?'",
      "options": [
        "A) Is",
        "B) Are",
        "C) Does",
        "D) Do"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Choose the right short reply to 'Are they going to travel by train?'",
      "options": [
        "A) Yes, they will be.",
        "B) Yes, they are.",
        "C) Yes, they do.",
        "D) Yes, they going."
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Which future time phrase refers to the upcoming 12-month cycle starting next year?",
      "options": [
        "A) Yesterday",
        "B) Two weeks ago",
        "C) Next year",
        "D) Last evening"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Complete the sentence: 'I am going to _____ 20% of my salary every month.'",
      "options": [
        "A) saved",
        "B) saving",
        "C) saves",
        "D) save"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Which verb means 'to succeed in reaching a target after hard work'?",
      "options": [
        "A) Achieve",
        "B) Cancel",
        "C) Hesitate",
        "D) Forget"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Complete the sentence: 'She is planning _____ her computer skills this summer.'",
      "options": [
        "A) upgrade",
        "B) to upgrade",
        "C) upgrading",
        "D) upgraded"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Identify the 'going to' future sentence that is grammatically INCORRECT:",
      "options": [
        "A) I'm going to wake up early tomorrow.",
        "B) They are going to celebrate Diwali together.",
        "C) She is going to cooks dinner tonight.",
        "D) We are going to meet the director next week."
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Complete the excited statement: 'We can't _____ to see the mountains on our holiday!'",
      "options": [
        "A) waiting",
        "B) waited",
        "C) waits",
        "D) wait"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Fill in the blank: 'Where are you going to _____ during your trip to Shimla?'",
      "options": [
        "A) stay",
        "B) stayed",
        "C) staying",
        "D) stays"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Complete the sentence: 'He isn't _____ to quit his current job until he gets a new offer.'",
      "options": [
        "A) go",
        "B) going",
        "C) goes",
        "D) went"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Which word means 'formal schooling, college study, and training'?",
      "options": [
        "A) Vacation",
        "B) Traffic",
        "C) Education",
        "D) Receipt"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Complete the sentence: 'In the _____, I hope to lead my own design studio.'",
      "options": [
        "A) yesterday",
        "B) past",
        "C) ago",
        "D) future"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Choose the right verb: 'They are going to _____ a meeting with the marketing team soon.'",
      "options": [
        "A) hold",
        "B) held",
        "C) holding",
        "D) holds"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Complete the question: 'When is your cousin going to _____?'",
      "options": [
        "A) arrived",
        "B) arrive",
        "C) arriving",
        "D) arrives"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Which sentence shows an intention already decided before speaking?",
      "options": [
        "A) I studied English yesterday.",
        "B) I was sleeping at 9 PM.",
        "C) I'm going to join a fitness class next week.",
        "D) Have you visited Goa?"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Fill in the blank: 'My friend and I are _____ start a small podcast.'",
      "options": [
        "A) go to",
        "B) will to",
        "C) went to",
        "D) going to"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Fix the error: 'Are you go to invite your neighbours?'",
      "options": [
        "A) Are you going to invite your neighbours?",
        "B) Is you going to invite your neighbours?",
        "C) Do you going to invite your neighbours?",
        "D) You going to invite your neighbours?"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Complete the sentence: 'She is going to _____ hard so she clears the interview.'",
      "options": [
        "A) practised",
        "B) practise",
        "C) practising",
        "D) practises"
      ],
      "correctIndex": 1
    }
  ],
  "21": [
    {
      "id": 1,
      "question": "Complete the promise to a friend: 'Don't worry, I _____ help you prepare for the exam.'",
      "options": [
        "A) will to",
        "B) am will",
        "C) will",
        "D) wills"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Complete the weather prediction: 'The sky is completely blue; tomorrow _____ be sunny and clear.'",
      "options": [
        "A) will to",
        "B) going",
        "C) is will",
        "D) will"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Choose the right verb after 'will': 'Artificial intelligence will _____ how many offices work.'",
      "options": [
        "A) change",
        "B) changes",
        "C) changing",
        "D) changed"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Complete the negative prediction: 'It _____ rain tonight because there are no clouds.'",
      "options": [
        "A) willn't",
        "B) won't",
        "C) doesn't will",
        "D) not will"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Complete the question asking for a promise: '_____ you arrive on time tomorrow morning?'",
      "options": [
        "A) Do",
        "B) Are",
        "C) Will",
        "D) Have"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Correct the mistake: 'He will calls you after lunch.'",
      "options": [
        "A) He will to call you after lunch.",
        "B) He will calling you after lunch.",
        "C) He is will call you after lunch.",
        "D) He will call you after lunch."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Correct the mistake: 'She will to succeed in her career.'",
      "options": [
        "A) She will succeed in her career.",
        "B) She will succeeds in her career.",
        "C) She will succeeding in her career.",
        "D) She is will succeed in her career."
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Fix the error: 'They will came to the function next Sunday.'",
      "options": [
        "A) They will coming next Sunday.",
        "B) They will come to the function next Sunday.",
        "C) They will comes next Sunday.",
        "D) They will to come next Sunday."
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Which sentence shows an instant offer made at the moment?",
      "options": [
        "A) Your bag looks heavy yesterday.",
        "B) I carried your bag last week.",
        "C) Your bag looks heavy—I'll carry it for you.",
        "D) I will carrying your bag."
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Complete the instant decision: 'It's quite dark in this room. I _____ turn on the light.'",
      "options": [
        "A) will to",
        "B) am will",
        "C) will turning",
        "D) 'll"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Complete the confident prediction: 'I'm sure our team _____ win the match.'",
      "options": [
        "A) will",
        "B) will to",
        "C) is will",
        "D) wills"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Choose the short negative reply to 'Will you be late?'",
      "options": [
        "A) No, I don't.",
        "B) No, I won't.",
        "C) No, I amn't.",
        "D) No, I willn't."
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Choose the short affirmative reply to 'Will Priya send the email soon?'",
      "options": [
        "A) Yes, she does.",
        "B) Yes, she is.",
        "C) Yes, she will.",
        "D) Yes, she sends."
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Which phrase warmly reassures an anxious teammate?",
      "options": [
        "A) You won't make it.",
        "B) Stop worrying, go home.",
        "C) Never try again.",
        "D) Don't worry, everything will be fine."
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Complete the promise: 'I _____ always stand by my family.'",
      "options": [
        "A) will",
        "B) am will",
        "C) will to",
        "D) willing"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Which word means 'believing and relying on someone to keep their word'?",
      "options": [
        "A) Doubt",
        "B) Trust",
        "C) Delay",
        "D) Fear"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Complete the polite offer in the office: 'Leave those files with me; I'll _____ care of them.'",
      "options": [
        "A) took",
        "B) taking",
        "C) take",
        "D) takes"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Identify the future 'will' sentence that is grammatically INCORRECT:",
      "options": [
        "A) We will meet again soon.",
        "B) I think technology will keep advancing.",
        "C) She won't forget your birthday.",
        "D) He will helping us tomorrow."
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Complete the prediction: 'In the next ten years, electric vehicles _____ become very common.'",
      "options": [
        "A) will",
        "B) are will",
        "C) will to",
        "D) wills"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Complete the instant decision at a restaurant: 'Everything looks great. I _____ have the vegetable pulao.'",
      "options": [
        "A) am will",
        "B) 'll",
        "C) will to",
        "D) having"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Fill in the blank: 'I hope you _____ have a safe and pleasant journey.'",
      "options": [
        "A) will to",
        "B) wills",
        "C) will",
        "D) are will"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Which verb means 'to wish for something positive to happen in the future'?",
      "options": [
        "A) Cancel",
        "B) Refuse",
        "C) Doubt",
        "D) Hope"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Complete the promise: 'Trust me, I _____ let you down.'",
      "options": [
        "A) won't",
        "B) willn't",
        "C) don't will",
        "D) am not will"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Choose the right verb: 'The train will _____ at Platform 2 in ten minutes.'",
      "options": [
        "A) arrived",
        "B) arrive",
        "C) arriving",
        "D) arrives"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Which sentence asks politely for a prediction?",
      "options": [
        "A) What you think happen next year?",
        "B) What do you think will happens next year?",
        "C) What do you think will happen in the next five years?",
        "D) What will happening next year?"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Complete the reassuring phrase: 'Keep practising every day and you'll _____ the improvement yourself!'",
      "options": [
        "A) saw",
        "B) seen",
        "C) seeing",
        "D) see"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Fix the error: 'My business will grows steadily this year.'",
      "options": [
        "A) My business will grow steadily this year.",
        "B) My business will growing steadily.",
        "C) My business will to grow steadily.",
        "D) My business is will grow steadily."
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Complete the offer when a phone rings: 'Stay seated, I'll _____ it.'",
      "options": [
        "A) answered",
        "B) answer",
        "C) answering",
        "D) answers"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Which word means 'the person or team that comes in first place'?",
      "options": [
        "A) Waiter",
        "B) Mistake",
        "C) Winner",
        "D) Strangers"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Complete the encouraging statement: 'With steady effort, you will _____ your goal.'",
      "options": [
        "A) achieved",
        "B) achieving",
        "C) achieves",
        "D) achieve"
      ],
      "correctIndex": 3
    }
  ],
  "22": [
    {
      "id": 1,
      "question": "Complete the Future Continuous sentence: 'This time next month, I _____ learning advanced English.'",
      "options": [
        "A) will be",
        "B) will",
        "C) am be",
        "D) will being"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Fill in the blank: 'At 3 PM tomorrow, our team will be _____ the annual budget.'",
      "options": [
        "A) discuss",
        "B) discussing",
        "C) discussed",
        "D) discusses"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Choose the grammatically correct Future Continuous sentence:",
      "options": [
        "A) Tomorrow morning at 9, she will driving to Pune.",
        "B) Tomorrow morning at 9, she will be drive to Pune.",
        "C) Tomorrow morning at 9, she will be driving to Pune.",
        "D) Tomorrow morning at 9, she will be drove to Pune."
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Complete the negative Future Continuous sentence: 'We _____ working from the office tomorrow because it's a holiday.'",
      "options": [
        "A) won't",
        "B) not will be",
        "C) will be no",
        "D) won't be"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Correct the mistake: 'He will working on his presentation tonight.'",
      "options": [
        "A) He will be working on his presentation tonight.",
        "B) He will be work on his presentation tonight.",
        "C) He is will working on his presentation.",
        "D) He will worked on his presentation."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Correct the mistake: 'They will be wait for us at the airport.'",
      "options": [
        "A) They will waiting for us at the airport.",
        "B) They will be waiting for us at the airport.",
        "C) They will be waited for us.",
        "D) They are will be waiting for us."
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Complete the Yes/No question: 'Will you _____ attending the workshop this Saturday?'",
      "options": [
        "A) being",
        "B) are",
        "C) be",
        "D) is"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Complete the short reply: 'Will your colleagues be joining us for dinner?' -> 'Yes, they _____.'",
      "options": [
        "A) do",
        "B) are",
        "C) be",
        "D) will"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Complete the WH-question: 'What will you be _____ at this time tomorrow afternoon?'",
      "options": [
        "A) doing",
        "B) do",
        "C) did",
        "D) does"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Fill in the blank: '_____ will you be staying when you visit Bengaluru next week?'",
      "options": [
        "A) Who",
        "B) Where",
        "C) Whom",
        "D) Whose"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Choose the right verb: 'In five years, many people will be _____ electric cars.'",
      "options": [
        "A) drive",
        "B) drove",
        "C) driving",
        "D) drives"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Complete the negative Future Continuous statement: 'She _____ be taking phone calls during her flight.'",
      "options": [
        "A) doesn't",
        "B) isn't",
        "C) didn't",
        "D) won't"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Which sentence describes a future ongoing activity clearly?",
      "options": [
        "A) This time next week, we will be relaxing by the beach.",
        "B) This time next week, we relaxed by the beach.",
        "C) This time next week, we will be relax by the beach.",
        "D) This time next week, we are relax by the beach."
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Complete the sentence: 'At 8 PM tonight, my family will be _____ dinner together.'",
      "options": [
        "A) have",
        "B) having",
        "C) had",
        "D) has"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Which word means 'a large formal meeting of people from the same profession or industry'?",
      "options": [
        "A) Vacation",
        "B) Breakfast",
        "C) Conference",
        "D) Hesitation"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Identify the future-continuous sentence that is grammatically INCORRECT:",
      "options": [
        "A) I'll be studying from 7 to 9 tonight.",
        "B) Will she be travelling by train?",
        "C) We won't be using this hall tomorrow.",
        "D) He will be writes his report at noon."
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Complete the question: '_____ team will be presenting first tomorrow?'",
      "options": [
        "A) Which",
        "B) Who",
        "C) Whom",
        "D) Where"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Fill in the blank: 'Don't call at 11 AM; I _____ be leading a client call.'",
      "options": [
        "A) am",
        "B) will",
        "C) have",
        "D) was"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Complete the sentence: 'Who will be _____ the new interns next Monday?'",
      "options": [
        "A) train",
        "B) trained",
        "C) training",
        "D) trains"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Choose the right short negative reply: 'Will Amit be coming to the gym tonight?' -> 'No, he _____.'",
      "options": [
        "A) isn't",
        "B) doesn't",
        "C) hasn't",
        "D) won't"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Complete the time phrase: '_____ tomorrow, our flight will be landing in Mumbai.'",
      "options": [
        "A) At this time",
        "B) Two days ago",
        "C) Last night",
        "D) Since yesterday"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Fill in the blank: 'My cousin will be _____ for her entrance test all weekend.'",
      "options": [
        "A) prepare",
        "B) preparing",
        "C) prepared",
        "D) prepares"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Fix the error: 'Will you travelling with your colleagues tomorrow?'",
      "options": [
        "A) Will you travel be with your colleagues?",
        "B) Are you will travelling tomorrow?",
        "C) Will you be travelling with your colleagues tomorrow?",
        "D) Will you be travelled tomorrow?"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Which word means 'a holiday period away from work or college'?",
      "options": [
        "A) Deadline",
        "B) Assignment",
        "C) Meeting",
        "D) Vacation"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Complete the sentence: 'Next year, you'll be _____ English confidently in daily meetings.'",
      "options": [
        "A) using",
        "B) use",
        "C) used",
        "D) uses"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Fill in the blank: 'Whose laptop will you be _____ during the workshop?'",
      "options": [
        "A) borrow",
        "B) borrowing",
        "C) borrowed",
        "D) borrows"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Complete the sentence: 'By then, everyone will be _____ ready for the celebration.'",
      "options": [
        "A) get",
        "B) got",
        "C) getting",
        "D) gets"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Choose the right verb: 'The manager won't be _____ from the branch office tomorrow.'",
      "options": [
        "A) work",
        "B) worked",
        "C) works",
        "D) working"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Complete the question: 'How long will they be _____ in Goa?'",
      "options": [
        "A) staying",
        "B) stay",
        "C) stayed",
        "D) stays"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Which sentence politely states you are unavailable tomorrow afternoon?",
      "options": [
        "A) I won't available tomorrow.",
        "B) I won't be attending tomorrow afternoon's session because I'll be travelling.",
        "C) I not will be attending tomorrow.",
        "D) I willn't be attending tomorrow."
      ],
      "correctIndex": 1
    }
  ],
  "23": [
    {
      "id": 1,
      "question": "Fill in the blank: 'I have been practising yoga _____ three months.'",
      "options": [
        "A) since",
        "B) from",
        "C) for",
        "D) ago"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Fill in the blank: 'Riya has been learning guitar _____ 2022.'",
      "options": [
        "A) for",
        "B) from",
        "C) during",
        "D) since"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Complete the question: 'How long _____ you been studying English?'",
      "options": [
        "A) have",
        "B) has",
        "C) are",
        "D) did"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Complete the sentence: 'He _____ been working on this software project since January.'",
      "options": [
        "A) have",
        "B) has",
        "C) is",
        "D) was"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Which time expression takes 'for'?",
      "options": [
        "A) 9 AM",
        "B) Last Friday",
        "C) Forty minutes",
        "D) March"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Which time expression takes 'since'?",
      "options": [
        "A) Five weeks",
        "B) Two hours",
        "C) Six months",
        "D) Childhood"
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Correct the mistake: 'I have been wait for the metro for twenty minutes.'",
      "options": [
        "A) I have been waiting for the metro for twenty minutes.",
        "B) I have waiting for the metro.",
        "C) I has been waiting for the metro.",
        "D) I have been waited for the metro."
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Correct the mistake: 'She has been living in Surat since four years.'",
      "options": [
        "A) She has been live in Surat for four years.",
        "B) She has been living in Surat for four years.",
        "C) She have been living in Surat for four years.",
        "D) She is living in Surat since four years."
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Complete the negative Present Perfect Continuous sentence: 'It _____ been raining since noon—it's sunny now.'",
      "options": [
        "A) haven't",
        "B) isn't",
        "C) hasn't",
        "D) didn't"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Complete the sentence: 'We have been _____ for the civil services exam since last July.'",
      "options": [
        "A) prepare",
        "B) prepared",
        "C) prepares",
        "D) preparing"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Complete the question: '_____ your brother been exercising regularly lately?'",
      "options": [
        "A) Has",
        "B) Have",
        "C) Does",
        "D) Is"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Choose the correct short answer: 'Have you been reading this book since morning?' -> 'Yes, I _____.'",
      "options": [
        "A) am",
        "B) have",
        "C) do",
        "D) did"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Fix the error: 'They have been lived here for ten years.'",
      "options": [
        "A) They has been living here for ten years.",
        "B) They have living here for ten years.",
        "C) They have been living here for ten years.",
        "D) They are been living here for ten years."
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Complete the sentence: 'My speaking skills have been improving _____.'",
      "options": [
        "A) tomorrow",
        "B) yesterday",
        "C) never",
        "D) day by day"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Which sentence describes a continuous activity from past until now?",
      "options": [
        "A) My father has been running his business for fifteen years.",
        "B) My father ran his business yesterday.",
        "C) My father will run his business tomorrow.",
        "D) My father has ran his business for fifteen years."
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Complete the WH-question: 'Since _____ have you been attending this academy?'",
      "options": [
        "A) who",
        "B) when",
        "C) whom",
        "D) which"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Identify the present-perfect-continuous sentence that contains a grammatical error:",
      "options": [
        "A) She has been teaching here since 2019.",
        "B) We haven't been sleeping well lately.",
        "C) I have been study English for two months.",
        "D) How long have you been waiting?"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Fill in the blank: 'He hasn't been _____ well recently because of work stress.'",
      "options": [
        "A) feel",
        "B) felt",
        "C) feels",
        "D) feeling"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Which word means 'slow, steady forward growth or getting better over time'?",
      "options": [
        "A) Improvement",
        "B) Interruption",
        "C) Complaint",
        "D) Accident"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Complete the question: 'Who has been _____ you with your pronunciation practice?'",
      "options": [
        "A) help",
        "B) helping",
        "C) helped",
        "D) helps"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Fill in the blank: 'They haven't been _____ the morning team meetings this week.'",
      "options": [
        "A) attend",
        "B) attended",
        "C) attending",
        "D) attends"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Complete the sentence: 'I have been feeling much more confident _____.'",
      "options": [
        "A) yesterday",
        "B) tomorrow",
        "C) ago",
        "D) lately"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Fix the mistake: 'He has been working for 8 AM this morning.'",
      "options": [
        "A) He has been working since 8 AM this morning.",
        "B) He have been working since 8 AM.",
        "C) He has working since 8 AM.",
        "D) He has been work since 8 AM."
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Complete the question: 'Which course has Priya been _____?'",
      "options": [
        "A) take",
        "B) taking",
        "C) took",
        "D) takes"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Choose the right negative short answer: 'Has it been raining all day?' -> 'No, it _____.'",
      "options": [
        "A) isn't",
        "B) haven't",
        "C) hasn't",
        "D) didn't"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Which phrase means 'making steady progress in small steps over time'?",
      "options": [
        "A) All of a sudden",
        "B) Never again",
        "C) Yesterday night",
        "D) Little by little"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Fill in the blank: 'We have been talking about this plan _____ two hours.'",
      "options": [
        "A) for",
        "B) since",
        "C) from",
        "D) until"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Complete the sentence: 'She has been _____ a journal every night since January.'",
      "options": [
        "A) write",
        "B) writing",
        "C) wrote",
        "D) writes"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Which word means 'getting ready carefully for a future exam, speech, or event'?",
      "options": [
        "A) Vacation",
        "B) Traffic",
        "C) Preparation",
        "D) Receipt"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Complete the sentence: 'What have you been _____ on during your free weekends?'",
      "options": [
        "A) focus",
        "B) focused",
        "C) focuses",
        "D) focusing"
      ],
      "correctIndex": 3
    }
  ],
  "24": [
    {
      "id": 1,
      "question": "How do you politely ask a store clerk for a bigger shirt size?",
      "options": [
        "A) Could you check if you have this in a larger size?",
        "B) Big shirt give.",
        "C) This small, bring big.",
        "D) Size large want now."
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "How do you politely ask if a store has seasonal promotions?",
      "options": [
        "A) Give cheap price.",
        "B) Are there any discounts or special offers on this item?",
        "C) Cut money fast.",
        "D) Discount compulsory."
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "What do you say when you want to browse without buying right away?",
      "options": [
        "A) Don't disturb me.",
        "B) Go away.",
        "C) Thank you, I'm just browsing for now.",
        "D) I not buying anything ever."
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "How do you politely ask where the fitting room is located?",
      "options": [
        "A) Changing room where?",
        "B) Show dress room.",
        "C) Where I wear this?",
        "D) Excuse me, where are the trial rooms?"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Which sentence politely asks to exchange a faulty product?",
      "options": [
        "A) I bought this yesterday, and it's damaged. Could I exchange it, please?",
        "B) Broken item take back now.",
        "C) Why you give broken item?",
        "D) Change this fast."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Complete the checkout question: 'Do you accept _____ cards or UPI here?'",
      "options": [
        "A) menu",
        "B) credit",
        "C) passport",
        "D) luggage"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "How do you ask about the warranty on an electronic item?",
      "options": [
        "A) Guarantee how long?",
        "B) Break then what?",
        "C) Does this laptop come with a one-year warranty?",
        "D) Warranty give me."
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Complete the shopping dialogue: Shopkeeper: 'Which colour do you prefer?' Customer: 'Do you have it _____ white?'",
      "options": [
        "A) on",
        "B) at",
        "C) for",
        "D) in"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Which word means 'the small container or pocket folder where you keep cash and cards'?",
      "options": [
        "A) Wallet",
        "B) Receipt",
        "C) Counter",
        "D) Quality"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Complete the decision at the counter: 'This jacket fits great. _____ take it!'",
      "options": [
        "A) I'm",
        "B) I'll",
        "C) I've",
        "D) I"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Which polite request should replace 'Give me the bill.'?",
      "options": [
        "A) Paper bill fast.",
        "B) Bill want me.",
        "C) Could I have the bill and receipt, please?",
        "D) Give money paper."
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Fill in the blank: 'I am _____ for a gift for my mother's birthday.'",
      "options": [
        "A) look",
        "B) looked",
        "C) looks",
        "D) looking"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "How do you ask the clerk to compare two phones politely?",
      "options": [
        "A) Could you tell me the difference between these two models?",
        "B) Phone good which?",
        "C) Tell best phone fast.",
        "D) Why two phones?"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Which phrase politely states that a coat is over your budget?",
      "options": [
        "A) Money too high.",
        "B) That's a bit expensive for me; do you have something more affordable?",
        "C) Price bad.",
        "D) Very costly, no."
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Which shop sells notebooks, dictionaries, and novels?",
      "options": [
        "A) Pharmacy",
        "B) Bakery",
        "C) Bookstore",
        "D) Footwear shop"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Complete the polite request: 'Could you _____ this gift-wrapped, please?'",
      "options": [
        "A) packs",
        "B) packed",
        "C) packing",
        "D) pack"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "What do you say when the cashier asks 'Would you like a carry bag?' and you brought your own?",
      "options": [
        "A) No, thank you. I have my own bag.",
        "B) No bag give.",
        "C) Bag not want.",
        "D) Don't put in bag."
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Complete the sentence: 'Please check the _____ tag to see how much it costs.'",
      "options": [
        "A) wallet",
        "B) price",
        "C) cashier",
        "D) change"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Which word means 'getting your money back when you return a product to a shop'?",
      "options": [
        "A) Brand",
        "B) Counter",
        "C) Refund",
        "D) Discount"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Complete the question: 'How _____ do these running shoes cost?'",
      "options": [
        "A) many",
        "B) price",
        "C) money",
        "D) much"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Fix the error: 'Can I trying on these trousers?'",
      "options": [
        "A) Can I try on these trousers?",
        "B) Can I tried on these trousers?",
        "C) Can I to try on these trousers?",
        "D) Can I tries on these trousers?"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Complete the sentence: 'The cashier handed me my _____ along with the change.'",
      "options": [
        "A) customer",
        "B) receipt",
        "C) brand",
        "D) size"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Which polite phrase expresses satisfaction after trying on shoes?",
      "options": [
        "A) Shoes okay.",
        "B) Good leg fit.",
        "C) These fit very well!",
        "D) Leg size fine."
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "What do you ask at a grocery shop when looking for fresh apples?",
      "options": [
        "A) Apples where?",
        "B) Give me apples fast.",
        "C) Apple shelf tell.",
        "D) Excuse me, where can I find the fresh fruit section?"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Which word refers to the flat table/desk where customers pay in a shop?",
      "options": [
        "A) Counter",
        "B) Wallet",
        "C) Receipt",
        "D) Brand"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Complete the sentence: 'They offer free home _____ on orders above 500 rupees.'",
      "options": [
        "A) cashier",
        "B) delivery",
        "C) size",
        "D) wallet"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Fix the error: 'Do you has this dress in medium?'",
      "options": [
        "A) Does you have this dress in medium?",
        "B) Are you have this dress in medium?",
        "C) Do you have this dress in medium?",
        "D) Have you has this dress in medium?"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "What polite closing do you say to the shop staff as you leave?",
      "options": [
        "A) Give me discount next time.",
        "B) Stop talking.",
        "C) Money finished.",
        "D) Thank you for your help. Have a nice day!"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Which word means 'coins or smaller notes kept ready for exact payments'?",
      "options": [
        "A) Change",
        "B) Brand",
        "C) Customer",
        "D) Quality"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Complete the question: 'Is this cotton shirt machine _____?'",
      "options": [
        "A) wash",
        "B) washable",
        "C) washedly",
        "D) washing"
      ],
      "correctIndex": 1
    }
  ],
  "25": [
    {
      "id": 1,
      "question": "How do you politely book a table for four people at a restaurant?",
      "options": [
        "A) Give four chairs.",
        "B) I want table four.",
        "C) I'd like to reserve a table for four, please.",
        "D) Four seats keep now."
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "What do you say when the waiter asks, 'Are you ready to order?'",
      "options": [
        "A) Bring food.",
        "B) Yes, give me paneer.",
        "C) Food fast please.",
        "D) Yes, I'd like to order the grilled paneer and naan, please."
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "How do you ask politely about spicy ingredients in a dish?",
      "options": [
        "A) Excuse me, is this dish very spicy?",
        "B) Chilli inside or not?",
        "C) Spicy no put.",
        "D) Why so hot food?"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "What polite sentence informs the waiter that an item in your order is missing?",
      "options": [
        "A) Where is my roti?",
        "B) Excuse me, we also ordered garlic naan, and it hasn't arrived yet.",
        "C) You forgot food!",
        "D) Bring naan right now!"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "How do you politely ask the waiter for extra napkins?",
      "options": [
        "A) Tissue give.",
        "B) Bring paper fast.",
        "C) Could we have some extra napkins, please?",
        "D) Napkins put table."
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "How do you ask for the chef's special recommendation?",
      "options": [
        "A) Best food tell.",
        "B) What good today?",
        "C) Which dish expensive?",
        "D) Could you recommend the chef's special today?"
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Which polite reply praises the restaurant staff after a great dinner?",
      "options": [
        "A) Everything was delicious! Thank you for the wonderful service.",
        "B) Food okay, bill give.",
        "C) Eating done, go now.",
        "D) Not bad meal."
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Complete the café order: 'Could I have a cup of hot masala tea, _____?'",
      "options": [
        "A) sorry",
        "B) please",
        "C) excuse",
        "D) welcome"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "What does 'bill' mean at the end of a restaurant meal?",
      "options": [
        "A) The starter soup",
        "B) The dessert spoon",
        "C) The written statement showing the total amount to pay",
        "D) The table number"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Complete the dining question: 'Do you have any fresh _____ options on the menu?'",
      "options": [
        "A) driver",
        "B) luggage",
        "C) platform",
        "D) vegetarian"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Fix the blunt demand: 'Give me cold coffee.'",
      "options": [
        "A) I'd like a cold coffee, please.",
        "B) Bring cold coffee fast.",
        "C) Cold coffee give me.",
        "D) I wanting cold coffee."
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Complete the waiter's polite offer: 'Would you like to see the dessert _____?'",
      "options": [
        "A) receipt",
        "B) menu",
        "C) ticket",
        "D) wallet"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "How do you ask whether tap water or bottled water is served?",
      "options": [
        "A) Bottle water only?",
        "B) Water how much?",
        "C) Could I have a bottle of still water, please?",
        "D) Give bottle fast."
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Complete the dining update using Simple Present: 'This soup _____ amazing!'",
      "options": [
        "A) tasting",
        "B) taste",
        "C) are tasting",
        "D) tastes"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Which word refers to drinks like lemonade, coffee, or iced tea?",
      "options": [
        "A) Beverages",
        "B) Starters",
        "C) Cutlery",
        "D) Recipes"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "How do you ask politely to pack leftover food to take home?",
      "options": [
        "A) Pack food fast.",
        "B) Could you please pack this as takeaway?",
        "C) Box give me.",
        "D) Home parcel do."
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Complete the question: 'Is service charge _____ in the bill?'",
      "options": [
        "A) include",
        "B) including",
        "C) included",
        "D) includes"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Which word means 'a small dish served at the beginning of a meal before the main dish'?",
      "options": [
        "A) Dessert",
        "B) Receipt",
        "C) Bill",
        "D) Starter"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "How do you politely ask for a table near the window?",
      "options": [
        "A) Could we sit at a table by the window, if it's free?",
        "B) Window table give.",
        "C) We sit window only.",
        "D) Change seat window."
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Complete the question about food allergies: 'Does this cake _____ any nuts?'",
      "options": [
        "A) contains",
        "B) contain",
        "C) containing",
        "D) contained"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Which response politely turns down dessert after a filling meal?",
      "options": [
        "A) No sweet, go away.",
        "B) Stomach full, stop asking.",
        "C) I'm quite full, thank you—just the bill, please.",
        "D) Never eat dessert."
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Fill in the blank: 'Excuse me, could you bring us another _____ for the soup?'",
      "options": [
        "A) menu",
        "B) table",
        "C) chair",
        "D) spoon"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Which sentence asks politely about paying at the restaurant?",
      "options": [
        "A) Can I pay by UPI or card?",
        "B) Card take or not?",
        "C) Machine bring here.",
        "D) Cash only why?"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Fix the error: 'We was really enjoyed the dinner.'",
      "options": [
        "A) We really enjoying the dinner.",
        "B) We really enjoyed the dinner.",
        "C) We are really enjoyed the dinner.",
        "D) We has really enjoyed the dinner."
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "What does 'main course' mean in a restaurant?",
      "options": [
        "A) A small welcome drink",
        "B) Ice cream after eating",
        "C) The primary, filling dish of the meal",
        "D) The tip left on the table"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Complete the waiter's greeting: 'Welcome! Do you have a _____ under your name?'",
      "options": [
        "A) passport",
        "B) luggage",
        "C) platform",
        "D) reservation"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "How do you ask politely if the café offers fresh fruit juice?",
      "options": [
        "A) Do you serve fresh fruit juice here?",
        "B) Juice give me?",
        "C) Fresh juice yes?",
        "D) Bring juice menu."
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Complete the polite sentence: 'I'll _____ the vegetable biryani and a raita, please.'",
      "options": [
        "A) having",
        "B) have",
        "C) had",
        "D) has"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Which adjective describes food that has a pleasant, gentle level of spice?",
      "options": [
        "A) Bitter",
        "B) Sour",
        "C) Mild",
        "D) Burnt"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "How do you politely call the waiter over from across the room?",
      "options": [
        "A) Hey waiter, come fast!",
        "B) Whistle loudly.",
        "C) Look here now!",
        "D) Excuse me, when you have a moment!"
      ],
      "correctIndex": 3
    }
  ],
  "26": [
    {
      "id": 1,
      "question": "How do you politely request a window seat at the airport check-in counter?",
      "options": [
        "A) Could I have a window seat, if possible?",
        "B) Window seat give me.",
        "C) Put me near window.",
        "D) I want window only."
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Which question correctly asks about transport from the airport to the city?",
      "options": [
        "A) City car how go?",
        "B) How can I get to the city centre from here?",
        "C) Where transport city?",
        "D) Which bus city go?"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "What do you say at the baggage claim if your suitcase has not arrived?",
      "options": [
        "A) My bag stolen!",
        "B) Give my bag fast!",
        "C) Excuse me, my luggage hasn't arrived yet. Whom should I report this to?",
        "D) Where luggage go?"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "How do you ask a hotel receptionist what time check-out is?",
      "options": [
        "A) Leave hotel when?",
        "B) Out time what?",
        "C) Room finish time?",
        "D) What time is check-out tomorrow?"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "How do you politely ask a taxi driver for the fare before starting?",
      "options": [
        "A) Could you tell me roughly how much the fare will be to the railway station?",
        "B) How much money take?",
        "C) Tell rupees now.",
        "D) Station rate fast."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Which question politely asks for train ticket availability?",
      "options": [
        "A) Ticket there or no?",
        "B) Are there any seats available on the 6 PM express train?",
        "C) Train seat give me.",
        "D) 6 PM train empty?"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "What do you ask an airline agent when your flight is delayed?",
      "options": [
        "A) Why plane slow?",
        "B) Flight late why?",
        "C) Could you let me know the updated departure time for this flight?",
        "D) Fly now please."
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Which word refers to the official travel document needed to cross international borders?",
      "options": [
        "A) Receipt",
        "B) Menu",
        "C) Map",
        "D) Passport"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Complete the airport check-in dialogue: Staff: 'May I see your ID?' Traveller: 'Sure, _____.'",
      "options": [
        "A) here it is",
        "B) where is it",
        "C) give me ID",
        "D) ID not mine"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Correct the broken phrase: 'Where bus stand?'",
      "options": [
        "A) Bus stand where is?",
        "B) Excuse me, where is the nearest bus stand?",
        "C) Where going bus stand?",
        "D) Is where bus stand?"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "How do you ask a local guide for top places to visit?",
      "options": [
        "A) Good places tell.",
        "B) Scenic spot where?",
        "C) Which tourist attractions do you recommend visiting here?",
        "D) Show tourist spots fast."
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "What does 'boarding pass' mean at an airport?",
      "options": [
        "A) A hotel room key",
        "B) A restaurant bill",
        "C) A city street map",
        "D) The pass showing your gate and seat number to enter the plane"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Fill in the blank: 'The train to Chennai departs from _____ 5.'",
      "options": [
        "A) Platform",
        "B) Menu",
        "C) Wallet",
        "D) Dessert"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Complete the hotel request: 'I'd like to _____ a single room for two nights, please.'",
      "options": [
        "A) booked",
        "B) book",
        "C) booking",
        "D) books"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Which phrase politely asks for help finding a hotel?",
      "options": [
        "A) Tell hotel way fast.",
        "B) Hotel where?",
        "C) Excuse me, could you help me find this hotel?",
        "D) You know hotel?"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "What does 'arrival time' show on a flight schedule?",
      "options": [
        "A) When you pack your bags",
        "B) When you buy the ticket",
        "C) When the plane leaves the origin",
        "D) When the plane lands at its destination"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Complete the sentence: 'Do you have any checked _____, or only a cabin bag?'",
      "options": [
        "A) luggage",
        "B) platforms",
        "C) menus",
        "D) waiters"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Fix the error: 'How go to railway station?'",
      "options": [
        "A) How I go railway station?",
        "B) How can I get to the railway station?",
        "C) How going railway station?",
        "D) Way to station how?"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Which question asks if a museum is within walking distance?",
      "options": [
        "A) Far museum yes?",
        "B) Walking how museum?",
        "C) Is the museum far from here, or can I walk?",
        "D) Distance how much museum?"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Complete the hotel check-in question: 'Is Wi-Fi _____ in the room?'",
      "options": [
        "A) include",
        "B) including",
        "C) includes",
        "D) included"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Which friendly expression wishes a friend well before a flight?",
      "options": [
        "A) Have a safe journey!",
        "B) Drive fast!",
        "C) Come back yesterday!",
        "D) Don't lose bags!"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Complete the directions: 'Walk straight ahead and turn _____ at the traffic signal.'",
      "options": [
        "A) turned",
        "B) right",
        "C) turn",
        "D) straightly"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "What is a 'return ticket' in travel?",
      "options": [
        "A) A cancelled ticket",
        "B) A luggage tag",
        "C) A ticket covering both the trip there and the trip back",
        "D) A boarding pass"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "How do you ask a train attendant when your stop is coming?",
      "options": [
        "A) Stop when?",
        "B) Station time tell.",
        "C) How long train?",
        "D) Could you let me know when we reach Agra?"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Complete the sentence: 'I'm looking _____ Gate 12.'",
      "options": [
        "A) for",
        "B) to",
        "C) of",
        "D) with"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Fix the error: 'Give me one ticket to Delhi.'",
      "options": [
        "A) One ticket Delhi fast.",
        "B) I'd like to buy one ticket to Delhi, please.",
        "C) Ticket Delhi give me.",
        "D) Give one ticket Delhi."
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Which word means 'a small bag worn on your shoulders while travelling'?",
      "options": [
        "A) Passport",
        "B) Platform",
        "C) Backpack",
        "D) Receipt"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Complete the taxi instruction politely: 'Could you drop me _____ the main entrance, please?'",
      "options": [
        "A) in",
        "B) of",
        "C) for",
        "D) at"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Which word means 'the final city or place you plan to reach on a trip'?",
      "options": [
        "A) Destination",
        "B) Departure",
        "C) Counter",
        "D) Luggage"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Complete the farewell phrase: 'Enjoy your _____ in Udaipur!'",
      "options": [
        "A) platform",
        "B) trip",
        "C) bill",
        "D) luggage"
      ],
      "correctIndex": 1
    }
  ],
  "27": [
    {
      "id": 1,
      "question": "How do you answer an official company phone call professionally?",
      "options": [
        "A) Who is there?",
        "B) Speak fast.",
        "C) Good morning, Sunrise Solutions. How may I help you?",
        "D) Hello, why calling?"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "How do you politely ask to speak with Mr. Sharma on the phone?",
      "options": [
        "A) Give phone Mr. Sharma.",
        "B) Sharma come phone.",
        "C) Where is Sharma?",
        "D) May I speak to Mr. Sharma, please?"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "How do you introduce yourself clearly when the other person picks up?",
      "options": [
        "A) Hello, this is Vikram speaking.",
        "B) Myself Vikram phone.",
        "C) I Vikram talking.",
        "D) Here Vikram call."
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "How do you politely offer to take a message when a colleague is away from their desk?",
      "options": [
        "A) He not here, cut call.",
        "B) She's away from her desk right now. May I take a message?",
        "C) Call tomorrow yourself.",
        "D) Tell fast what want."
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "What do you say politely if the mobile network breaks up during a call?",
      "options": [
        "A) Your voice broken.",
        "B) No network bad phone.",
        "C) Sorry, the signal is weak and your voice is breaking up. Could you repeat that?",
        "D) I cut call now."
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "How do you politely ask a caller to stay on the line for 15 seconds?",
      "options": [
        "A) Wait!",
        "B) Stop talking!",
        "C) Don't move!",
        "D) Could you please hold for a moment while I check?"
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "How do you confirm an email address or date clearly over the phone?",
      "options": [
        "A) Just to confirm, is our meeting at 3 PM on Thursday?",
        "B) Say email fast.",
        "C) Date confirm now.",
        "D) Meeting 3 PM yes?"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "How do you wrap up a business phone call politely?",
      "options": [
        "A) Okay, finish.",
        "B) Thank you for calling. Have a pleasant day ahead!",
        "C) Call cut now.",
        "D) Bye fast."
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Correct the blunt phone question: 'Who are you?'",
      "options": [
        "A) Tell your name.",
        "B) Who calling me now?",
        "C) May I ask who's calling, please?",
        "D) Whose you are?"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Correct the broken phrase: 'Call me.'",
      "options": [
        "A) Phone me fast.",
        "B) Return phone.",
        "C) Calling back me.",
        "D) Could you please call me back when you're free?"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "What do you say politely when someone calls the wrong number?",
      "options": [
        "A) I'm sorry, I think you have the wrong number.",
        "B) Why dial wrong?",
        "C) Bad caller cut phone.",
        "D) No such person ever."
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Which word means 'putting a call on silent temporarily so the other person hears nothing from your microphone'?",
      "options": [
        "A) Speaker",
        "B) Mute",
        "C) Voicemail",
        "D) Signal"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Complete the polite phone request: 'Could you _____ me to the HR department?'",
      "options": [
        "A) speak",
        "B) hold",
        "C) connect",
        "D) callback"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Complete the reply when returning a missed call: 'Hi Neha, I saw your missed call and I'm calling you _____.'",
      "options": [
        "A) front",
        "B) again tomorrow",
        "C) down",
        "D) back"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Fix the error: 'She is not available in this moment.'",
      "options": [
        "A) She is not available at the moment.",
        "B) She not available on moment.",
        "C) She unavailable for moment.",
        "D) She is not available to the moment."
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "What does 'operator' mean on a helpline or company phone switchboard?",
      "options": [
        "A) A broken phone",
        "B) The person who answers and connects calls to the right extension",
        "C) A missed message",
        "D) A SIM card"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Complete the promise on a call: 'I'll send you the address _____ WhatsApp right after this call.'",
      "options": [
        "A) inside",
        "B) from",
        "C) via",
        "D) into"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "How do you ask a caller politely to spell out a difficult surname?",
      "options": [
        "A) Spell name fast.",
        "B) Alphabet say now.",
        "C) How spell you?",
        "D) Could you please spell your last name for me?"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Complete the sentence: 'I left a _____ because nobody picked up.'",
      "options": [
        "A) voicemail",
        "B) speaker",
        "C) signal",
        "D) receipt"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "What do you say when someone asks, 'May I speak to Arjun?' and YOU are Arjun?",
      "options": [
        "A) He is me.",
        "B) Speaking.",
        "C) Myself talking.",
        "D) Yes, I Arjun."
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Fix the error: 'I am not hearing you clearly.' (natural phone phrasing)",
      "options": [
        "A) I not hear.",
        "B) Hearing no coming.",
        "C) I can't hear you clearly.",
        "D) I doesn't hear you."
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Complete the question: 'Are you _____ to talk for two minutes right now?'",
      "options": [
        "A) busy",
        "B) hold",
        "C) missed",
        "D) free"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "What do you say if you have to end a call politely because a meeting is starting?",
      "options": [
        "A) I'm sorry, I have to run into a meeting now. Can I call you back at 5 PM?",
        "B) Stop talking, meeting now.",
        "C) Cut phone immediately.",
        "D) No time for you."
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Which phrase refers to a group call with several teammates speaking together?",
      "options": [
        "A) Missed call",
        "B) Conference call",
        "C) Wrong number",
        "D) Voicemail"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Complete the sentence: 'He's currently _____ another call. Would you like to hold?'",
      "options": [
        "A) in",
        "B) at",
        "C) on",
        "D) for"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Fix the mistake: 'Please telling him I called.'",
      "options": [
        "A) Please told him I called.",
        "B) Please tells him I called.",
        "C) Please to tell him I called.",
        "D) Please tell him I called."
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Which word refers to the saved list of people's names and phone numbers on your mobile?",
      "options": [
        "A) Contacts",
        "B) Platform",
        "C) Luggage",
        "D) Menu"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Complete the polite phone appointment request: 'I'd like to _____ an appointment with Dr. Mehta for Friday.'",
      "options": [
        "A) booked",
        "B) schedule",
        "C) scheduling",
        "D) schedules"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Complete the polite response: 'Thank you for holding.' -> '_____.'",
      "options": [
        "A) Why late?",
        "B) Hurry up.",
        "C) No problem at all.",
        "D) Don't hold again."
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Which sentence asks politely for someone's mobile number?",
      "options": [
        "A) Phone number give.",
        "B) What number yours?",
        "C) Tell mobile digits fast.",
        "D) Could I have your phone number, please?"
      ],
      "correctIndex": 3
    }
  ],
  "28": [
    {
      "id": 1,
      "question": "How do you respond confidently when an interviewer says, 'Tell me about yourself'?",
      "options": [
        "A) Certainly. I am an engineering graduate with three years of experience in quality assurance.",
        "B) My life is long story.",
        "C) You read my paper.",
        "D) Nothing much, I want job."
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Which sentence uses mixed tenses properly to describe education and current experience?",
      "options": [
        "A) I graduate in 2021 and working here since 2022.",
        "B) I graduated in 2021, and I have worked as an analyst for three years.",
        "C) I am graduate in 2021 and work since 2022.",
        "D) I have graduated in 2021 and worked now."
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "How do you explain a professional strength convincingly with an example?",
      "options": [
        "A) I am strong person.",
        "B) My strength is everything.",
        "C) My biggest strength is problem-solving; last year I streamlined our team's reporting process.",
        "D) I have no weaknesses only strength."
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "How do you talk about a weakness honestly while showing self-improvement?",
      "options": [
        "A) I am always lazy.",
        "B) I hate deadlines.",
        "C) I have zero flaws.",
        "D) I used to feel nervous during presentations, so I joined a speaking club and now practice weekly."
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "How do you politely answer 'Why do you want to work with our company?'",
      "options": [
        "A) I admire your company's focus on innovation, and my skills match this role well.",
        "B) Because I need salary fast.",
        "C) Give me job anywhere.",
        "D) Your office is near my home only."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Correct the mistake: 'I have three year experience in accounting.'",
      "options": [
        "A) I has three years experience.",
        "B) I have three years of experience in accounting.",
        "C) I am having three year experience.",
        "D) Three year experience I have."
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Correct the mistake: 'I am a MBA graduate.'",
      "options": [
        "A) I am MBA graduate.",
        "B) I am graduate MBA.",
        "C) I am an MBA graduate.",
        "D) I graduated an MBA."
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "What thoughtful question can a candidate ask at the end of a job interview?",
      "options": [
        "A) When is salary day and holidays?",
        "B) Can I come late sometimes?",
        "C) Did I get selected right now?",
        "D) What does a typical week look like for someone in this role?"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Complete the polite answer about future growth: 'In five years, I see myself _____ into a team lead role.'",
      "options": [
        "A) growing",
        "B) grew",
        "C) grows",
        "D) grow"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Fix the tense error: 'I work in this company since 2021.'",
      "options": [
        "A) I working in this company since 2021.",
        "B) I have worked in this company since 2021.",
        "C) I am work here since 2021.",
        "D) I was worked here since 2021."
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Which word refers to working smoothly with colleagues toward a shared target?",
      "options": [
        "A) Salary",
        "B) Weakness",
        "C) Teamwork",
        "D) Hesitation"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "How do you greet the interviewer when entering the room or joining the video call?",
      "options": [
        "A) Hi buddy!",
        "B) Start interview.",
        "C) Sit down please.",
        "D) Good morning! Thank you for inviting me today."
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Complete the sentence: 'I can _____ calmly under tight deadlines.'",
      "options": [
        "A) work",
        "B) working",
        "C) worked",
        "D) works"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Which phrase politely summarizes what you learned at a previous company?",
      "options": [
        "A) My past job boring.",
        "B) From my previous experience, I developed strong client communication skills.",
        "C) Before job I did.",
        "D) Experience I have lot."
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "What does 'CV / Resume' mean?",
      "options": [
        "A) An office lunch pass",
        "B) A travel ticket",
        "C) A written summary of your education, skills, and job history",
        "D) A monthly bill"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Complete the statement: 'I am confident that my skills will _____ positively to your team.'",
      "options": [
        "A) contributing",
        "B) contributed",
        "C) contributes",
        "D) contribute"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "How do you politely ask the interviewer to repeat a question you didn't catch?",
      "options": [
        "A) Excuse me, could you please repeat that question?",
        "B) Say again!",
        "C) What you ask?",
        "D) Speak louder fast."
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Complete the sentence: 'During college, I _____ a student volunteer club of twenty members.'",
      "options": [
        "A) lead",
        "B) led",
        "C) leading",
        "D) leads"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Which polite closing shows professionalism as the interview finishes?",
      "options": [
        "A) Tell result fast.",
        "B) Okay bye.",
        "C) Thank you for your time. I look forward to hearing from you.",
        "D) Call me tonight."
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Which word means 'something important you successfully accomplished at work or university'?",
      "options": [
        "A) Salary",
        "B) Delay",
        "C) Mistake",
        "D) Achievement"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Complete the sentence: 'I am a quick _____ and enjoy mastering new software tools.'",
      "options": [
        "A) learner",
        "B) learn",
        "C) learned",
        "D) learning"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Fix the error: 'My name Sanjay.'",
      "options": [
        "A) Me name Sanjay.",
        "B) My name is Sanjay.",
        "C) Myself Sanjay is.",
        "D) Name mine Sanjay."
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Complete the answer about why they should hire you: 'I am reliable, detail-oriented, and _____ to take on new responsibilities.'",
      "options": [
        "A) refuse",
        "B) afraid",
        "C) eager",
        "D) lazy"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Which word refers to your formal school and university background?",
      "options": [
        "A) Salary",
        "B) Vacation",
        "C) Traffic",
        "D) Education"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Complete the sentence: 'I completed a six-month _____ programme in digital marketing.'",
      "options": [
        "A) certification",
        "B) certify",
        "C) certifiedly",
        "D) certificate is"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Which phrase politely introduces an explanation of a gap on your resume?",
      "options": [
        "A) None of your business.",
        "B) Let me explain—during that year, I cared for a family member while completing online courses.",
        "C) I didn't want work.",
        "D) Stop asking about gap."
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Fix the error: 'I want job in your company.'",
      "options": [
        "A) Give job me.",
        "B) I wanting job here.",
        "C) I would like to join your company and contribute to this role.",
        "D) Job need me."
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Complete the sentence: 'It was a pleasure _____ with your team today.'",
      "options": [
        "A) speak",
        "B) spoke",
        "C) speaks",
        "D) speaking"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Which word means 'the monthly pay and financial benefits for a job'?",
      "options": [
        "A) Salary",
        "B) Resume",
        "C) Qualification",
        "D) Leadership"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Complete the sentence: 'Thank you very much for this _____.'",
      "options": [
        "A) delay",
        "B) opportunity",
        "C) complaint",
        "D) weakness"
      ],
      "correctIndex": 1
    }
  ],
  "29": [
    {
      "id": 1,
      "question": "How do you politely ask to move tomorrow's morning meeting to another time?",
      "options": [
        "A) Cancel meeting tomorrow!",
        "B) Change meeting time fast.",
        "C) Could we reschedule tomorrow morning's meeting to the afternoon?",
        "D) Morning meeting no."
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Which professional sentence gives a clear three-tense project status update?",
      "options": [
        "A) Report done, slide doing, tomorrow finish.",
        "B) I complete report, working slides, finish later.",
        "C) Report is finishing by me soon.",
        "D) I've completed the data analysis, I'm currently preparing the slides, and I'll send everything by 5 PM."
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "How do you politely disagree with a teammate's proposal and suggest an alternative?",
      "options": [
        "A) That's an interesting point, though another option might be launching a smaller pilot first.",
        "B) Your idea won't work at all.",
        "C) Bad plan, listen to me.",
        "D) Wrong thinking."
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "How do you politely follow up with a partner on an overdue task?",
      "options": [
        "A) Why haven't you sent it yet?!",
        "B) Hi Aman, just following up politely on the proposal—do you have an update?",
        "C) Send file immediately!",
        "D) You always forget deadlines."
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "What do you say to encourage a quiet teammate to share their opinion in a meeting?",
      "options": [
        "A) Why are you silent?",
        "B) Speak fast!",
        "C) Priya, we'd love to hear your thoughts on this.",
        "D) Say something now."
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "How do you respond professionally when your manager gives constructive feedback?",
      "options": [
        "A) That's not my fault.",
        "B) You are too strict.",
        "C) Why blame me?",
        "D) Thank you for the feedback. I will apply those changes right away."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Correct the blunt office demand: 'Send report fast.'",
      "options": [
        "A) Could you please send the report as soon as possible?",
        "B) Report send quick.",
        "C) Give report fast now.",
        "D) Send report fastly."
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Complete the email promise: 'I'll _____ you once the client approves the design.'",
      "options": [
        "A) updating",
        "B) update",
        "C) updated",
        "D) updates"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Complete the polite request: 'Could you please attach the Excel sheet _____ your email?'",
      "options": [
        "A) in",
        "B) on",
        "C) to",
        "D) for"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "What does 'ASAP' stand for in workplace messages?",
      "options": [
        "A) Always Stay At Post",
        "B) After Some Afternoon Plans",
        "C) All Staff Are Present",
        "D) As Soon As Possible"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Complete the workplace offer: 'I'll take _____ of sending the invites to all clients.'",
      "options": [
        "A) care",
        "B) look",
        "C) mind",
        "D) help"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Which word refers to helpful comments given to improve someone's work?",
      "options": [
        "A) Deadline",
        "B) Feedback",
        "C) Ticket",
        "D) Luggage"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Fix the error: 'We making good progress on the software release.'",
      "options": [
        "A) We is making good progress.",
        "B) We making well progress.",
        "C) We are making good progress on the software release.",
        "D) We make good progressing."
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "How do you open a morning team meeting smoothly?",
      "options": [
        "A) Quiet everyone!",
        "B) Sit and listen.",
        "C) Time waste stop.",
        "D) Good morning, everyone. Let's get started with today's agenda."
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Which word means 'the different sections inside a large company, such as HR, Sales, and Finance'?",
      "options": [
        "A) Departments",
        "B) Passengers",
        "C) Beverages",
        "D) Waiters"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Complete the collaboration phrase: 'Let's work _____ to meet Friday's deadline.'",
      "options": [
        "A) single",
        "B) together",
        "C) alone",
        "D) away"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Fix the tense error: 'I have just complete the monthly summary.'",
      "options": [
        "A) I just complete the summary.",
        "B) I have just completing the summary.",
        "C) I have just completed the monthly summary.",
        "D) I completed just now it."
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "What polite phrase tells a client you will investigate their question and reply soon?",
      "options": [
        "A) Don't call me again.",
        "B) Wait forever.",
        "C) Ask Google.",
        "D) I'll check with my team and get back to you shortly."
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Complete the sentence: '_____ to the project schedule, testing begins next Monday.'",
      "options": [
        "A) According",
        "B) Because",
        "C) Inside",
        "D) Around"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "How do you delegate a task politely to a junior colleague?",
      "options": [
        "A) Do this work fast!",
        "B) Could you please handle the slide formatting while I prepare the data?",
        "C) Format slides now.",
        "D) Why haven't you done slides?"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Which word means 'the fixed time and date by which a task must be finished'?",
      "options": [
        "A) Menu",
        "B) Vacation",
        "C) Deadline",
        "D) Passport"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Complete the meeting wrap-up: 'Thank you all for joining today. Let's keep each other _____.'",
      "options": [
        "A) updating",
        "B) update",
        "C) updates",
        "D) updated"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Which response politely approves a coworker's idea?",
      "options": [
        "A) That's a great idea—let's go ahead with it.",
        "B) Idea okayish.",
        "C) No other choice.",
        "D) Fine, whatever."
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Complete the sentence: 'I'm having trouble _____ the sales chart; could you take a quick look?'",
      "options": [
        "A) format",
        "B) formatting",
        "C) formatted",
        "D) formats"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Which word means 'a person or organisation that pays for professional work or services'?",
      "options": [
        "A) Cashier",
        "B) Driver",
        "C) Client",
        "D) Tourist"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Fix the error: 'Please sending me the invoice before 4 PM.'",
      "options": [
        "A) Please sent me the invoice.",
        "B) Please sends me the invoice.",
        "C) Please to send me the invoice.",
        "D) Please send me the invoice before 4 PM."
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "How do you ask politely to clarify a point during a presentation?",
      "options": [
        "A) Excuse me, could you clarify the timeline for Phase 2?",
        "B) Stop talking, explain!",
        "C) What timeline?!",
        "D) Slide is confusing."
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Complete the sentence: 'We are expecting the client's final _____ this afternoon.'",
      "options": [
        "A) approve",
        "B) approval",
        "C) approving",
        "D) approved"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Which phrase introduces a quick summary before closing a presentation?",
      "options": [
        "A) Wait yesterday...",
        "B) Forget everything...",
        "C) To wrap up, here are our three key takeaways.",
        "D) Start from zero..."
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Complete the polite email sign-off: 'Thank you for your continued _____.'",
      "options": [
        "A) complain",
        "B) delay",
        "C) hesitate",
        "D) support"
      ],
      "correctIndex": 3
    }
  ],
  "30": [
    {
      "id": 1,
      "question": "How do you introduce yourself warmly to a new contact at a networking event?",
      "options": [
        "A) Hi! I'm Kunal, and I work in digital marketing. Lovely to meet you!",
        "B) Tell your job fast.",
        "C) Myself Kunal marketing.",
        "D) Who are you here?"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Which natural small-talk opener works well at a conference coffee break?",
      "options": [
        "A) What is your salary?",
        "B) Have you been enjoying the sessions so far today?",
        "C) Why are you standing here?",
        "D) Coffee is bad."
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "How do you ask a potential client politely about their main business goals?",
      "options": [
        "A) Tell company problems.",
        "B) Money how much make?",
        "C) What priorities is your team focusing on this quarter?",
        "D) Why need help?"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Which phrase smoothly adds a clarifying detail in conversation: 'Actually, I've _____ finished that task.'?",
      "options": [
        "A) yet",
        "B) still",
        "C) tomorrow",
        "D) already"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "How do you transition politely from small talk into a business topic?",
      "options": [
        "A) By the way, I'd love to hear more about your upcoming launch.",
        "B) Stop chatting, work now.",
        "C) Time finished, buy product.",
        "D) Never mind that."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Complete the fluent reply: 'Are you attending the workshop tomorrow?' -> 'Of _____. I'll see you at 10 AM.'",
      "options": [
        "A) sure",
        "B) course",
        "C) yes",
        "D) problem"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Fix the common mistake: 'Explain me this rule.'",
      "options": [
        "A) Explain me it.",
        "B) Me explain rule.",
        "C) Please explain this rule to me.",
        "D) Explain to I this rule."
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Fix the common mistake: 'I am agree with your plan.'",
      "options": [
        "A) I am agreeing with your plan.",
        "B) Me agree your plan.",
        "C) I agrees with your plan.",
        "D) I agree with your plan."
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Which phrase buys natural thinking time without awkward silence when asked a tough question?",
      "options": [
        "A) That's a great question—let me think about that for a moment.",
        "B) Silence please.",
        "C) I don't answer that.",
        "D) Wait one minute stop."
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Complete the real-life conversation: A: 'Sorry I couldn't reply earlier.' B: '_____. I know you've been busy.'",
      "options": [
        "A) Big mistake",
        "B) No problem at all",
        "C) Why late",
        "D) Don't do again"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Which sentence combines Present Perfect Continuous and a future plan naturally?",
      "options": [
        "A) I learning English six months and apply job tomorrow.",
        "B) I have been learn English since six months.",
        "C) I have been learning English for six months, and I'm going to apply for an international role soon.",
        "D) I am learning English for six months and will applied."
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "How do you close a networking conversation warmly while agreeing on a follow-up?",
      "options": [
        "A) Okay go now.",
        "B) Don't forget me.",
        "C) Send message fast.",
        "D) It was great talking with you! Let's reconnect next week by email."
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Complete the balanced reply: 'Should we travel by train or flight?' -> 'It _____ on how much time we have.'",
      "options": [
        "A) depends",
        "B) depend",
        "C) depending",
        "D) is depend"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Fix the error: 'He didn't went to the client office yesterday.'",
      "options": [
        "A) He didn't gone to the client office.",
        "B) He didn't go to the client office yesterday.",
        "C) He doesn't went to the client office.",
        "D) He not went yesterday."
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Which polite question asks a friend if there is a pharmacy nearby?",
      "options": [
        "A) Medicine shop where?",
        "B) Tell pharmacy fast.",
        "C) Excuse me, is there a pharmacy nearby?",
        "D) Pharmacy near yes?"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Complete the sentence: 'In _____, I sent the updated proposal earlier this morning.'",
      "options": [
        "A) truth",
        "B) real",
        "C) true",
        "D) fact"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "How do you show active listening when a colleague explains an issue?",
      "options": [
        "A) I understand. Let me know how I can help.",
        "B) Stop talking now.",
        "C) Boring issue.",
        "D) Tell someone else."
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Complete the sentence: 'Speak clearly and steadily—confidence comes from daily _____.'",
      "options": [
        "A) silent",
        "B) practice",
        "C) complain",
        "D) fear"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Fix the mistake: 'I have went to Delhi three times.'",
      "options": [
        "A) I have go to Delhi three times.",
        "B) I am went to Delhi three times.",
        "C) I have been to Delhi three times.",
        "D) I going to Delhi three times."
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Which polite response handles an objection from a client constructively?",
      "options": [
        "A) You don't understand our product.",
        "B) That objection makes no sense.",
        "C) Buy it anyway.",
        "D) I hear your concern. Let me share how our support team handles that."
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Complete the sentence: 'As _____ as I know, the workshop starts at 10 AM.'",
      "options": [
        "A) far",
        "B) long",
        "C) near",
        "D) soon"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Which word means 'the ability to speak smoothly without hesitating over every word'?",
      "options": [
        "A) Hesitation",
        "B) Fluency",
        "C) Delay",
        "D) Silence"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Complete the polite offer: 'Don't worry about carrying those folders; _____ take care of them.'",
      "options": [
        "A) I'm",
        "B) I've",
        "C) I'll",
        "D) I was"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Which sentence shows polite disagreement?",
      "options": [
        "A) Completely false.",
        "B) You know nothing.",
        "C) Stop saying that.",
        "D) I respectfully have a different perspective on this."
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Complete the restaurant request politely: 'Excuse me, _____ we have the bill, please?'",
      "options": [
        "A) could",
        "B) did",
        "C) are",
        "D) were"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Fix the error: 'There are much people waiting outside the hall.'",
      "options": [
        "A) There is many people waiting.",
        "B) There are many people waiting outside the hall.",
        "C) There are much persons waiting.",
        "D) There has many people waiting."
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Complete the daily reflection: 'Every conversation is a great _____ to learn something new.'",
      "options": [
        "A) mistake",
        "B) complaint",
        "C) opportunity",
        "D) problem"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Which sentence is grammatically accurate across past and present?",
      "options": [
        "A) Yesterday I go to the store and buy milk.",
        "B) Yesterday I gone to the store.",
        "C) Tomorrow I went to the store.",
        "D) Yesterday I visited the bookstore, and today I'm reading my new novel."
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Complete the encouraging phrase: 'No rush—take your _____.'",
      "options": [
        "A) time",
        "B) clock",
        "C) watch",
        "D) speed"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "How do you follow up warmly after meeting a new professional contact?",
      "options": [
        "A) Reply fast.",
        "B) Hi Meera, it was wonderful meeting you yesterday—let's stay in touch!",
        "C) Why didn't you call?",
        "D) Give me a job."
      ],
      "correctIndex": 1
    }
  ],
  "31": [
    {
      "id": 1,
      "question": "If someone asks for your honest view softly, which natural opener works best?",
      "options": [
        "A) Shut up and listen...",
        "B) You are wrong...",
        "C) To be honest...",
        "D) Lie to you..."
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Which conversational filler helps you pause naturally while thinking of your answer?",
      "options": [
        "A) Stop now...",
        "B) End...",
        "C) Wait forever...",
        "D) Well, let me think..."
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Which natural reaction sounds much warmer than simply saying 'Okay' when accepting a friend's plan?",
      "options": [
        "A) Sounds great!",
        "B) Okaying.",
        "C) Is okay.",
        "D) Fine yes."
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "What casual, friendly phrase replaces 'Wait' when you need 10 seconds?",
      "options": [
        "A) Stop moving.",
        "B) Hang on a second.",
        "C) Stand there.",
        "D) Don't go."
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "What friendly expression replaces 'It's okay, don't feel sorry'?",
      "options": [
        "A) Never mind bad.",
        "B) Problem big.",
        "C) No worries!",
        "D) Do not say sorry."
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "How do native speakers express warm gratitude instead of a stiff 'Thanks a lot'?",
      "options": [
        "A) Thanks done.",
        "B) Too much thank.",
        "C) Giving thanks.",
        "D) I really appreciate it."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Which casual phrase means 'I completely understand what you just explained'?",
      "options": [
        "A) Got it!",
        "B) Held it!",
        "C) Caught me!",
        "D) Taken it!"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Which diplomatic phrase softens disagreement instead of saying 'No' directly?",
      "options": [
        "A) Never ever!",
        "B) I see your point, but...",
        "C) False!",
        "D) Bad point!"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Which casual phrase apologizes lightly for a tiny mistake like forgetting to send an attachment?",
      "options": [
        "A) Your bad.",
        "B) Very sorry big fault.",
        "C) My bad! I'll attach it right now.",
        "D) Not my fault."
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "When a friend tells you they passed an important exam, what enthusiastic reply fits best?",
      "options": [
        "A) Ordinary news.",
        "B) Wait a second.",
        "C) My bad.",
        "D) That's awesome! Good for you!"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Which natural workplace phrase means 'Please keep sharing updates with me'?",
      "options": [
        "A) Keep me posted.",
        "B) Post me fast.",
        "C) Hold my mail.",
        "D) Forget updates."
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Complete the workplace assurance: 'Leave that bug with me; I'll look _____ it right away.'",
      "options": [
        "A) on",
        "B) into",
        "C) at",
        "D) from"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Which natural reaction expresses surprise at amazing news?",
      "options": [
        "A) Yes way!",
        "B) Go away!",
        "C) No way! Really?",
        "D) Why tell me?"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Which conversational connector clarifies what you really meant to say: '_____, we don't have to rush.'?",
      "options": [
        "A) I shout",
        "B) I silent",
        "C) I tell",
        "D) I mean"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Which phrase summarizes a core idea simply: '_____, consistency is what makes the difference.'?",
      "options": [
        "A) Basically",
        "B) Complexly",
        "C) Hardly",
        "D) Falsely"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "What casual phrase tells someone you are completely ready to leave?",
      "options": [
        "A) I'm confused.",
        "B) I'm all set!",
        "C) I'm gone yesterday.",
        "D) I'm waiting never."
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "How do you ask a friend warmly how their day or week is going?",
      "options": [
        "A) Tell life fast.",
        "B) What your day?",
        "C) Hey! How's it going?",
        "D) Why you here?"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Complete the friendly reply to 'How's it going?': 'Pretty _____! How about you?'",
      "options": [
        "A) nicely",
        "B) welling",
        "C) bestest",
        "D) good"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Which phrase agrees warmly with a friend's suggestion to grab coffee at 5 PM?",
      "options": [
        "A) That works for me!",
        "B) Time bad for me.",
        "C) Works not.",
        "D) No working."
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Complete the encouraging reply when a friend asks if they should apply for a dream job:",
      "options": [
        "A) Stop trying.",
        "B) Go for it!",
        "C) Go back home.",
        "D) Don't try."
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Which softer expression replaces a blunt 'I don't know'?",
      "options": [
        "A) Zero knowledge.",
        "B) Ask someone else.",
        "C) I'm not sure, let me double-check.",
        "D) Mind blank."
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Which phrase expresses emphatic agreement instead of plain 'Yes'?",
      "options": [
        "A) Maybe never.",
        "B) Seldom.",
        "C) Hardly.",
        "D) Definitely!"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Complete the workplace thank-you: 'Thanks for _____ me know about the schedule change.'",
      "options": [
        "A) letting",
        "B) making",
        "C) giving",
        "D) telling to"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Which phrase naturally introduces a gentle correction: '_____, the meeting moved to Room 4.'?",
      "options": [
        "A) Wrongly",
        "B) Actually",
        "C) Fake",
        "D) Never"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Which polite phrase shows you understood someone's logical reasoning?",
      "options": [
        "A) No sense at all.",
        "B) Why say that?",
        "C) That makes sense.",
        "D) Stop talking."
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Complete the parting wish when a friend says they are starting a new course: '_____ luck!'",
      "options": [
        "A) Bad",
        "B) Poor",
        "C) Small",
        "D) Best of"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Which natural phrase tells a colleague you are travelling and will arrive soon?",
      "options": [
        "A) I'm on my way.",
        "B) I'm stopped forever.",
        "C) Way mine is.",
        "D) On road me."
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Which friendly closing suggests staying connected after a workshop?",
      "options": [
        "A) Forget my number.",
        "B) Let's stay in touch!",
        "C) Don't message.",
        "D) Goodbye forever."
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Complete the casual reply: 'Want to practise speaking together at 6 PM?' -> 'Sounds like a _____!'",
      "options": [
        "A) problem",
        "B) delay",
        "C) plan",
        "D) mistake"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Which phrase naturally acknowledges a helpful comment during a chat?",
      "options": [
        "A) Bad comment.",
        "B) Why speak?",
        "C) I disagree always.",
        "D) Good point!"
      ],
      "correctIndex": 3
    }
  ],
  "32": [
    {
      "id": 1,
      "question": "Which strong opening phrase states a well-considered viewpoint in a professional debate?",
      "options": [
        "A) From my perspective, continuous learning is essential in every career.",
        "B) Listen me fast.",
        "C) You must agree me.",
        "D) Brain says this."
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Which rhetorical transition summarizes key takeaways at the close of a presentation?",
      "options": [
        "A) Start from beginning...",
        "B) To sum up, consistent daily practice leads to lasting fluency.",
        "C) End story now...",
        "D) Wait yesterday..."
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Which polished expression shows 100% agreement with a speaker's point?",
      "options": [
        "A) Yes, I am agree.",
        "B) Maybe right.",
        "C) I couldn't agree more.",
        "D) Agreeing too much."
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Which diplomatic phrase disagrees politely in a boardroom without sounding rude?",
      "options": [
        "A) Your idea makes zero sense.",
        "B) Stop talking nonsense.",
        "C) You are completely wrong.",
        "D) I'm afraid I have a slightly different perspective on that."
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Which expression emphasizes a surprising real-life fact: '_____, I started speaking fluently within six months of daily practice.'?",
      "options": [
        "A) Believe it or not",
        "B) Fake story",
        "C) Never trust",
        "D) Lie or not"
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Which connector draws listeners' attention to the central truth: '_____, confidence grows through real conversations.'?",
      "options": [
        "A) Ear give me",
        "B) Here's the thing",
        "C) Listen fast",
        "D) Look here always"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Complete the advanced opinion phrase: 'As far as I'm _____, clear communication builds stronger teams.'",
      "options": [
        "A) concern",
        "B) concerning",
        "C) concerned",
        "D) concerns"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "How do you politely ask to speak and add an extra point during a group discussion?",
      "options": [
        "A) Stop, my turn!",
        "B) Listen to me now!",
        "C) Wait, you missed something!",
        "D) I'd like to add something to that point."
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "How do you offer politely to clear up confusion during Q&A?",
      "options": [
        "A) Allow me to clarify that.",
        "B) Clear brain now.",
        "C) Stop confusing.",
        "D) Listen my clear."
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "How do you graciously thank a colleague who spotted a flaw in your slide?",
      "options": [
        "A) Why pointing mistakes?",
        "B) Thank you for pointing that out—I'll update it right away.",
        "C) Don't watch my slides.",
        "D) Small mistake only."
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Which phrase transitions neatly from a detailed story to the bottom-line point?",
      "options": [
        "A) Big story long...",
        "B) End everything...",
        "C) Long story short...",
        "D) Forget middle..."
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Complete the balanced perspective: 'At the _____ of the day, regular practice matters more than memorizing rules.'",
      "options": [
        "A) night",
        "B) top",
        "C) start",
        "D) end"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Which phrase introduces a thoughtful caveat rather than a blunt 'no'?",
      "options": [
        "A) Not necessarily.",
        "B) Always false.",
        "C) Never true.",
        "D) Impossible always."
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Complete the professional accountability statement: 'I'll take _____ for fixing this issue before tomorrow.'",
      "options": [
        "A) responsible",
        "B) responsibility",
        "C) responsibly",
        "D) response"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Which phrase means 'Let me give a real case to make this clear'?",
      "options": [
        "A) Example no need.",
        "B) Hear one thing.",
        "C) Let me give you an example.",
        "D) Story tell me."
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "How do you respond confidently when asked a challenging question at the end of a talk?",
      "options": [
        "A) Don't ask tough questions.",
        "B) Ask someone else.",
        "C) Bad question.",
        "D) That's a great question. From my experience, the key factor is consistency."
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Which word means 'showing reliable, respectful behaviour and high standards at work'?",
      "options": [
        "A) Professionalism",
        "B) Hesitation",
        "C) Complaint",
        "D) Confusion"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Complete the persuasive sentence: 'The main _____ why teamwork succeeds is open communication.'",
      "options": [
        "A) result",
        "B) reason",
        "C) mistake",
        "D) problem"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Which verb means 'to convince someone with clear, logical reasons and confidence'?",
      "options": [
        "A) Confuse",
        "B) Hesitate",
        "C) Persuade",
        "D) Complain"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Complete the collaborative problem-solving phrase: 'We can _____ this out together.'",
      "options": [
        "A) working",
        "B) worked",
        "C) works",
        "D) work"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Which expression introduces a viewpoint based strictly on your personal angle: 'The _____ I see it, preparation reduces nervousness.'?",
      "options": [
        "A) way",
        "B) eye",
        "C) road",
        "D) look"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "How do you express nuanced disagreement while showing respect for the other view?",
      "options": [
        "A) Wrong view.",
        "B) That's one way to look at it, though we should also consider the cost.",
        "C) Nobody agrees.",
        "D) Forget that angle."
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Complete the promise to check back after a discussion: 'I'll follow _____ on that action item tomorrow morning.'",
      "options": [
        "A) down",
        "B) off",
        "C) up",
        "D) out"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Which polite expression welcomes constructive feedback after a speech?",
      "options": [
        "A) Don't judge me.",
        "B) Stop criticising.",
        "C) Keep opinions quiet.",
        "D) I really appreciate your feedback."
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Complete the assertive closing phrase: 'What I'd like to _____ is that everyone here can reach fluency.'",
      "options": [
        "A) say",
        "B) said",
        "C) saying",
        "D) says"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Which phrase means 'the ability to guide and inspire positive change in others'?",
      "options": [
        "A) Hesitation",
        "B) Influence",
        "C) Delay",
        "D) Silence"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Complete the sentence: 'Active _____ helps a speaker understand the audience's real concerns.'",
      "options": [
        "A) talking",
        "B) ignoring",
        "C) listening",
        "D) arguing"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "How do you ask for a brief pause to organize your thoughts before giving a final statement?",
      "options": [
        "A) Silence all!",
        "B) Wait long time!",
        "C) Brain stopped!",
        "D) Give me a quick moment to put my thoughts together."
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Complete the sentence: 'Strong _____ skills empower you to share ideas clearly in any setting.'",
      "options": [
        "A) communication",
        "B) complain",
        "C) silence",
        "D) confusion"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Which closing sentence ends a formal talk politely and memorably?",
      "options": [
        "A) Talk finished, bye.",
        "B) Thank you very much for your time and attention today.",
        "C) Go home now.",
        "D) That is all I tell."
      ],
      "correctIndex": 1
    }
  ]
};

if (typeof window !== 'undefined') {
  window.HINDI_QUIZ_BANK = HINDI_QUIZ_BANK;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = HINDI_QUIZ_BANK;
}
