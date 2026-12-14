/**
 * Mastered Language Coach - 32-Module English Speaking & Grammar Quiz Bank (MAL TO ENG)
 * Strictly aligned with Official 32-Module Curriculum PDFs
 * Exactly 32 modules (keys "1" to "32"), 30 unique questions each = 960 questions total.
 * Pure English grammar, vocabulary, mistake correction & spoken conversation questions (no translations).
 * Schema: { id, question, options: [4], correctIndex: 0..3 }
 */
const QUIZ_BANK = {
  "1": [
    {
      "id": 1,
      "question": "Which sentence correctly introduces your name in English?",
      "options": [
        "A) My name Abdul.",
        "B) My name is Abdul.",
        "C) I name Abdul.",
        "D) My name am Abdul."
      ],
      "correctIndex": 1
    },
    {
      "id": 2,
      "question": "Which helping verb is always paired with the subject pronoun 'I' in the present tense?",
      "options": [
        "A) is",
        "B) am",
        "C) are",
        "D) be"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Complete the sentence to describe your feeling: 'I _____ excited to learn English.'",
      "options": [
        "A) is",
        "B) are",
        "C) am",
        "D) be"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Which sentence is grammatically correct?",
      "options": [
        "A) I is ready for the meeting.",
        "B) I are ready for the meeting.",
        "C) I be ready for the meeting.",
        "D) I am ready for the meeting."
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Which of the following sentences contains a grammatical error?",
      "options": [
        "A) I is happy.",
        "B) I am from Kerala.",
        "C) My name is Abdul.",
        "D) I am a teacher."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Choose the correct possessive word to show something belongs to you: '_____ goal is to speak fluently.'",
      "options": [
        "A) I",
        "B) My",
        "C) Me",
        "D) Am"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "What rule determines whether to use the indefinite article 'a' or 'an'?",
      "options": [
        "A) Whether the word is long or short",
        "B) Whether the word is a person or a place",
        "C) The opening sound (vowel sound vs consonant sound) of the word",
        "D) Whether the sentence is positive or negative"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Why does 'university' take 'a' ('a university') instead of 'an'?",
      "options": [
        "A) Because it starts with a silent vowel",
        "B) Because it refers to a large building",
        "C) Because it is a plural noun",
        "D) Because it begins with a consonant sound ('you-niversity')"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Why does 'hour' take 'an' ('an hour') instead of 'a'?",
      "options": [
        "A) Because the letter 'h' is silent, so it starts with a vowel sound",
        "B) Because it is a four-letter word",
        "C) Because it refers to time",
        "D) Because all nouns ending in 'r' take 'an'"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Complete the standard polite greeting: '_____ to meet you.'",
      "options": [
        "A) Fine",
        "B) Nice",
        "C) Goodly",
        "D) Well"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Correct the sentence: 'I teacher.'",
      "options": [
        "A) I am teacher.",
        "B) My am a teacher.",
        "C) I am a teacher.",
        "D) I is a teacher."
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Correct the common mistake: 'I from Kerala.'",
      "options": [
        "A) My from Kerala.",
        "B) I is from Kerala.",
        "C) I are from Kerala.",
        "D) I am from Kerala."
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Fix the verb error in this sentence: 'I are Abdul.'",
      "options": [
        "A) I am Abdul.",
        "B) I is Abdul.",
        "C) My am Abdul.",
        "D) I be Abdul."
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Complete the polite phrase used to begin a self-introduction: 'Let me _____ myself.'",
      "options": [
        "A) introducing",
        "B) introduce",
        "C) introduced",
        "D) introduces"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Fill in the blank with the correct article: 'He is _____ European businessman.'",
      "options": [
        "A) an",
        "B) am",
        "C) a",
        "D) are"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Which word describes the feeling of being worried or anxious before speaking in front of others?",
      "options": [
        "A) Confident",
        "B) Energetic",
        "C) Relaxed",
        "D) Nervous"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Fill in the blank with the correct article: 'She works as _____ engineer in Kochi.'",
      "options": [
        "A) an",
        "B) a",
        "C) is",
        "D) my"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Which word begins with a vowel sound and therefore takes the article 'an'?",
      "options": [
        "A) European",
        "B) Opportunity",
        "C) University",
        "D) Businessman"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Identify the word that begins with a consonant sound and takes the article 'a':",
      "options": [
        "A) Apple",
        "B) Idea",
        "C) Doctor",
        "D) Office"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Fill in the blank: 'I have an _____ to present my thoughts today.'",
      "options": [
        "A) Challenge",
        "B) Progress",
        "C) Goal",
        "D) Opportunity"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "How do you introduce yourself to a new colleague at work?",
      "options": [
        "A) Hello, I am Rahul and I am an accountant here.",
        "B) Hello, I Rahul and am an accountant.",
        "C) Hello, I is Rahul and I are an accountant.",
        "D) Hello, my are Rahul and I am an accountant."
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "What does the word 'career' refer to?",
      "options": [
        "A) A family celebration",
        "B) A person's professional or work journey",
        "C) A weekend hobby",
        "D) A holiday destination"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Choose the correct phrase to state your job: 'I work _____ a sales executive.'",
      "options": [
        "A) is",
        "B) am",
        "C) as",
        "D) an"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Which indefinite article is used before a profession starting with a vowel sound, such as 'architect'?",
      "options": [
        "A) a",
        "B) my",
        "C) at",
        "D) an"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "How do you state your hometown when someone asks, 'Where are you from?'",
      "options": [
        "A) I am from Kochi.",
        "B) I is from Kochi.",
        "C) I from Kochi.",
        "D) My am from Kochi."
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "How do you describe your favourite hobby in a self-introduction?",
      "options": [
        "A) My hobby are reading books.",
        "B) My hobby is reading books.",
        "C) I hobby reading books.",
        "D) Mine hobby is read books."
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Fill in the blank with the correct possessive word: '_____ name is Sara and I am an engineer.'",
      "options": [
        "A) Me",
        "B) Mine",
        "C) My",
        "D) I"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Which sentence is grammatically correct when introducing your profession?",
      "options": [
        "A) I am an web designer in Technopark.",
        "B) I is a web designer in Technopark.",
        "C) I are a web designer in Technopark.",
        "D) I am a web designer in Technopark."
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "How do you explain your main objective for learning English?",
      "options": [
        "A) My goal is to speak English fluently and confidently.",
        "B) My goal are to speak English fluently.",
        "C) I goal is speaking English.",
        "D) My goal be to speak English."
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "When someone says 'Nice to meet you', what is the most polite and natural reply?",
      "options": [
        "A) I am fine.",
        "B) Nice to meet you too!",
        "C) Yes, thank you.",
        "D) You are welcome."
      ],
      "correctIndex": 1
    }
  ],
  "2": [
    {
      "id": 1,
      "question": "Which pronoun is used to talk about a group of people that includes yourself?",
      "options": [
        "A) They",
        "B) She",
        "C) We",
        "D) He"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Which pronoun correctly completes the sentence about one male person: '_____ is my brother.'?",
      "options": [
        "A) She",
        "B) We",
        "C) They",
        "D) He"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Choose the correct sentence using 'We':",
      "options": [
        "A) We are classmates in the same batch.",
        "B) We is classmates in the same batch.",
        "C) We am classmates in the same batch.",
        "D) We be classmates in the same batch."
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Fill in the blank to describe a group of neighbours: '_____ live near the park.'",
      "options": [
        "A) He",
        "B) They",
        "C) She",
        "D) It"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Which helping verbs correctly pair with singular subjects (He/She/It) and plural subjects (We/You/They)?",
      "options": [
        "A) Singular takes 'are'; plural takes 'is'",
        "B) Singular takes 'am'; plural takes 'are'",
        "C) Singular takes 'is'; plural takes 'are'",
        "D) Both singular and plural take 'is'"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Which sentence matches the subject and helping verb correctly?",
      "options": [
        "A) He are my friend.",
        "B) They is happy.",
        "C) We is ready.",
        "D) She is a teacher."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Correct the following common error: 'They is happy.'",
      "options": [
        "A) They are happy.",
        "B) They is happily.",
        "C) They am happy.",
        "D) We is happy."
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Which word describes a person who works with you at the same office?",
      "options": [
        "A) Neighbour",
        "B) Colleague",
        "C) Classmate",
        "D) Teammate"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Which word describes someone who waits calmly without getting angry or annoyed?",
      "options": [
        "A) Careless",
        "B) Rude",
        "C) Patient",
        "D) Nervous"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Complete the sentence: 'They are _____.'",
      "options": [
        "A) neighbour",
        "B) a neighbours",
        "C) an neighbour",
        "D) neighbours"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "How do you politely introduce your friend to someone else?",
      "options": [
        "A) Let me introduce my friend.",
        "B) He are my friend.",
        "C) This my friend is.",
        "D) Introduce him me."
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "How do you introduce your brother and mention his job?",
      "options": [
        "A) He are my brother and he are a doctor.",
        "B) He is my brother and he is a doctor.",
        "C) He is my brother and he am a doctor.",
        "D) Him is my brother and is a doctor."
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Choose the correct sentence using 'are':",
      "options": [
        "A) We is ready to start.",
        "B) She are ready to start.",
        "C) We are ready to start.",
        "D) He are ready to start."
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Fix the error in this sentence: 'She are a doctor.'",
      "options": [
        "A) She am a doctor.",
        "B) They are a doctor.",
        "C) He are a doctor.",
        "D) She is a doctor."
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Which word describes a person who always encourages and helps others succeed?",
      "options": [
        "A) Supportive",
        "B) Unhelpful",
        "C) Lazy",
        "D) Selfish"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Fill in the blank with the right pronoun: '_____ is a pen on the desk.'",
      "options": [
        "A) He",
        "B) It",
        "C) They",
        "D) We"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Which pronoun should you use to talk about one female person?",
      "options": [
        "A) He",
        "B) They",
        "C) She",
        "D) We"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Which word describes a person who behaves well and shows good manners?",
      "options": [
        "A) Rude",
        "B) Impatient",
        "C) Shy",
        "D) Polite"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Which sentence correctly describes a kind and helpful friend?",
      "options": [
        "A) She is very kind and always helps others.",
        "B) She are very kind and always help others.",
        "C) She am very kind and always helps.",
        "D) Her is very kind and always helping."
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Which pronoun refers to a group of other people that does NOT include the speaker?",
      "options": [
        "A) We",
        "B) They",
        "C) I",
        "D) You"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Complete the sentence to say your friend works in the same office as you: 'He works _____ me.'",
      "options": [
        "A) is",
        "B) are",
        "C) with",
        "D) am"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Fix the error in this sentence: 'He are my brother.'",
      "options": [
        "A) He am my brother.",
        "B) Him is my brother.",
        "C) He be my brother.",
        "D) He is my brother."
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "How do you introduce two coworkers to a visitor?",
      "options": [
        "A) They are my colleagues from the marketing team.",
        "B) They is my colleagues from the marketing team.",
        "C) Them are my colleagues from the marketing team.",
        "D) They am my colleagues from marketing team."
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Which word means a person who leads or supervises a team or department?",
      "options": [
        "A) Neighbour",
        "B) Manager",
        "C) Student",
        "D) Driver"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Fill in the blank with the right adjective: 'She is very _____ to everyone she meets.'",
      "options": [
        "A) friend",
        "B) friendliness",
        "C) friendly",
        "D) friends"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Which pronoun correctly replaces 'Sarah' in the sentence 'Sarah is an engineer'?",
      "options": [
        "A) He",
        "B) They",
        "C) It",
        "D) She"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Which helping verb pairs with the plural pronoun 'They' in the present tense?",
      "options": [
        "A) are",
        "B) is",
        "C) am",
        "D) be"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Fill in the blank: 'My father and mother _____ teachers in a government school.'",
      "options": [
        "A) is",
        "B) are",
        "C) am",
        "D) be"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "How do you describe a group of students studying together?",
      "options": [
        "A) We studies together every evening.",
        "B) We is studying together every evening.",
        "C) We study together every evening.",
        "D) We am study together every evening."
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Which sentence correctly describes your classmate?",
      "options": [
        "A) He are my classmate and he are very hardworking.",
        "B) Him is my classmate and is very hardworking.",
        "C) He am my classmate and is hardworking.",
        "D) He is my classmate and he is very hardworking."
      ],
      "correctIndex": 3
    }
  ],
  "3": [
    {
      "id": 1,
      "question": "What do the verbs 'have' and 'has' show in sentences like 'I have a car' or 'She has a laptop'?",
      "options": [
        "A) Possession or ownership",
        "B) Past movement",
        "C) Future predictions",
        "D) Strict prohibition"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Which group of subjects uses the verb 'have' in the present tense?",
      "options": [
        "A) He, She, It",
        "B) I, You, We, They",
        "C) He, She, They",
        "D) I, He, She, It"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "When do we use the demonstrative word 'this'?",
      "options": [
        "A) For many things near you",
        "B) For one thing far from you",
        "C) For one person or thing near you",
        "D) For many things far from you"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "What is the difference between 'this' and 'that'?",
      "options": [
        "A) 'This' is plural; 'that' is singular",
        "B) 'This' is formal; 'that' is informal",
        "C) 'This' is for family; 'that' is for objects",
        "D) 'This' is for one item near you; 'that' is for one item far from you"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Choose the correct demonstrative for multiple books in your hands: '_____ are my books.'",
      "options": [
        "A) These",
        "B) This",
        "C) That",
        "D) It"
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "When should you use 'those' instead of 'these'?",
      "options": [
        "A) When multiple people or things are near you",
        "B) When multiple people or things are far from you",
        "C) When there is only one object far away",
        "D) When holding a single pen"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Which sentence uses 'have' or 'has' INCORRECTLY?",
      "options": [
        "A) He has a car.",
        "B) I have a bike.",
        "C) He have a car.",
        "D) She has a laptop."
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Correct the following mistake: 'I has a bike.'",
      "options": [
        "A) I having a bike.",
        "B) I am a bike.",
        "C) I haves a bike.",
        "D) I have a bike."
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Which sentence has a demonstrative agreement error?",
      "options": [
        "A) This are my books.",
        "B) This is my phone.",
        "C) These are my books.",
        "D) Those are my classmates."
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Fix the error in this sentence: 'Those is my friend.'",
      "options": [
        "A) That are my friend.",
        "B) Those are my friends.",
        "C) These is my friend.",
        "D) Those am my friend."
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Which family word refers to the child of your aunt or uncle?",
      "options": [
        "A) Brother",
        "B) Uncle",
        "C) Cousin",
        "D) Parent"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Which sentence naturally states that an item in your hand is yours?",
      "options": [
        "A) Those are yours.",
        "B) That looks far.",
        "C) These is mine.",
        "D) This belongs to me."
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Complete the dialogue: 'Do they have jobs?' -> 'Yes, _____.'",
      "options": [
        "A) they have jobs",
        "B) they has jobs",
        "C) those is jobs",
        "D) they having jobs"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Complete the sentence with the word meaning helpful and encouraging: 'My family is very _____.'",
      "options": [
        "A) relative",
        "B) supportive",
        "C) belong",
        "D) owner"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Choose the correct sentence using 'has' for an animal or object:",
      "options": [
        "A) It have four legs.",
        "B) It is four legs.",
        "C) It has four legs.",
        "D) They has four legs."
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Pointing to a building across the street, which sentence is correct?",
      "options": [
        "A) These is my school.",
        "B) Those is my school.",
        "C) This are my school.",
        "D) That is my school."
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Fill in the blank with the correct verb: 'We _____ a class today.'",
      "options": [
        "A) have",
        "B) has",
        "C) is",
        "D) am"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Correct the mistake in 'That are my parents.'",
      "options": [
        "A) That is my parents.",
        "B) Those are my parents.",
        "C) Those is my parents.",
        "D) This are my parents."
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Fill in the blank to point out relatives standing across the hall: '_____ are my cousins.'",
      "options": [
        "A) This",
        "B) That",
        "C) Those",
        "D) It"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Which sentence correctly states how many siblings you have?",
      "options": [
        "A) I having two brothers.",
        "B) I has two brothers.",
        "C) I am have two brothers.",
        "D) I have two brothers."
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Which sentence correctly describes a watch you own?",
      "options": [
        "A) I have a valuable watch from my grandfather.",
        "B) I has a valuable watch from my grandfather.",
        "C) I having a valuable watch.",
        "D) Mine have a valuable watch."
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Which sentence correctly uses 'has' for a third-person singular subject?",
      "options": [
        "A) They has a new laptop.",
        "B) She has a new laptop.",
        "C) We has a new laptop.",
        "D) You has a new laptop."
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Choose the word that means 'worth a lot of money or very useful': 'This family ring is very _____ to me.'",
      "options": [
        "A) relative",
        "B) owner",
        "C) valuable",
        "D) belong"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Which pronoun must be paired with 'has'?",
      "options": [
        "A) You",
        "B) They",
        "C) We",
        "D) She"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Complete the sentence: 'This is my _____ book.'",
      "options": [
        "A) favourite",
        "B) has",
        "C) belong",
        "D) those"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Which sentence correctly refers to plural books right next to you?",
      "options": [
        "A) This are my favourite books.",
        "B) These are my favourite books.",
        "C) Those is my favourite books.",
        "D) That are my favourite books."
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Fill in the blank with 'have' or 'has': 'My brother _____ two mobile phones.'",
      "options": [
        "A) have",
        "B) having",
        "C) has",
        "D) haves"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "How do you ask someone if they own a pen you can borrow?",
      "options": [
        "A) Are you have a pen?",
        "B) Does you have a pen?",
        "C) Has you a pen?",
        "D) Do you have a pen?"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Which demonstrative points to a single object far away from you?",
      "options": [
        "A) That",
        "B) This",
        "C) These",
        "D) Those"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Fill in the blank: 'We _____ a beautiful garden behind our house.'",
      "options": [
        "A) has",
        "B) have",
        "C) having",
        "D) are have"
      ],
      "correctIndex": 1
    }
  ],
  "4": [
    {
      "id": 1,
      "question": "Which sentence uses 'can' correctly to talk about a skill?",
      "options": [
        "A) I can to speak English.",
        "B) I can speaks English.",
        "C) I can speak English.",
        "D) I am can speak English."
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "What does 'can't' express in the sentence 'She can't come today'?",
      "options": [
        "A) Past possession",
        "B) A polite order",
        "C) Future obligation",
        "D) Inability or that something is not possible"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "When do we use the modal verb 'can' in everyday English?",
      "options": [
        "A) To talk about ability or skill",
        "B) To talk only about yesterday",
        "C) To count plural objects",
        "D) To show family ownership"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Fill in the blank: 'She can _____ a car.'",
      "options": [
        "A) drives",
        "B) drive",
        "C) to drive",
        "D) driving"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Complete the negative ability sentence: 'I _____ swim yet, so I stay in the shallow water.'",
      "options": [
        "A) can",
        "B) could to",
        "C) can't",
        "D) am not"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Fill in the blank: 'We can't _____ you clearly because of the noise.'",
      "options": [
        "A) to hear",
        "B) hears",
        "C) hearing",
        "D) hear"
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Which modal verb makes a request sound especially polite: '_____ you help me?'",
      "options": [
        "A) Could",
        "B) Can't",
        "C) Am",
        "D) Have"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "What is the speaker doing when asking 'Could you speak a little slowly?'",
      "options": [
        "A) Describing a family member",
        "B) Making a polite request",
        "C) Talking about a past trip",
        "D) Refusing an invitation"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Fill in the blank to complete the polite request: 'Could you _____ that?'",
      "options": [
        "A) to repeat",
        "B) repeating",
        "C) repeat",
        "D) repeats"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Complete the sentence pattern: 'Could you explain it _____ so everyone understands?'",
      "options": [
        "A) clear",
        "B) clarity",
        "C) clearing",
        "D) clearly"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Which natural English phrase tells someone there is no need to hurry?",
      "options": [
        "A) Take your time.",
        "B) I can to do it.",
        "C) He can drives.",
        "D) Could you to help me?"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "When someone asks, 'Could you help me?', what is a polite and natural reply?",
      "options": [
        "A) I can't to help.",
        "B) Of course! No problem.",
        "C) Why you ask?",
        "D) Yes, I am help."
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Identify the grammatically CORRECT sentence:",
      "options": [
        "A) I can to speak English.",
        "B) He can drives.",
        "C) I can speak English.",
        "D) I can speaks English."
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "What is the error in the sentence 'She can't to swim'?",
      "options": [
        "A) 'swim' should be 'swims'",
        "B) 'She' should be 'They'",
        "C) 'can't' should be 'am not'",
        "D) The word 'to' must be removed"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Correct the common mistake: 'Could you to help me?'",
      "options": [
        "A) Could you help me?",
        "B) Could you helping me?",
        "C) Could you helps me?",
        "D) Can you to help me?"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Fix this verb form error: 'He can drives.'",
      "options": [
        "A) He can to drive.",
        "B) He can drive.",
        "C) He could drives.",
        "D) He can't to drive."
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Complete the sentence: 'We can learn _____.'",
      "options": [
        "A) slow",
        "B) repeat",
        "C) together",
        "D) confident"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "How do you ask your teacher politely for permission to ask a question?",
      "options": [
        "A) I asking a question.",
        "B) Can I to ask a question?",
        "C) I asks a question now.",
        "D) Can I ask a question?"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Which modal verb expresses a physical or mental ability in the present?",
      "options": [
        "A) Can",
        "B) Was",
        "C) Did",
        "D) Have"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Complete the encouraging sentence: 'Don't worry, you _____ do it if you practice daily.'",
      "options": [
        "A) can to",
        "B) can",
        "C) cans",
        "D) coulds"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Which word means 'a natural skill or special ability to do something well'?",
      "options": [
        "A) Repeat",
        "B) Assist",
        "C) Talent",
        "D) Slowly"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Which adverb means 'at a gentle, unhurried speed'?",
      "options": [
        "A) Quickly",
        "B) Loudly",
        "C) Carelessly",
        "D) Slowly"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Fill in the blank: 'I want to _____ my English speaking skills.'",
      "options": [
        "A) improve",
        "B) talent",
        "C) ability",
        "D) experience"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Which sentence politely asks someone to repeat a sentence?",
      "options": [
        "A) Repeat me fast.",
        "B) Could you repeat that, please?",
        "C) Could you to repeat that?",
        "D) You repeating that now."
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Complete the sentence: 'They can't _____ English fluently yet.'",
      "options": [
        "A) speaks",
        "B) spoken",
        "C) speak",
        "D) speaking"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Choose the grammatically correct polite request using 'Could':",
      "options": [
        "A) Could you to help me with this bag?",
        "B) Could you helping me with this bag?",
        "C) Could you helps me with this bag?",
        "D) Could you please help me with this bag?"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Fill in the blank: 'She _____ swim very well, so she practises at the pool every day.'",
      "options": [
        "A) can",
        "B) can't",
        "C) could not",
        "D) cannot to"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Which sentence correctly expresses inability in English?",
      "options": [
        "A) I can't to speak French.",
        "B) I can't speak French, but I can speak English.",
        "C) I no can speak French.",
        "D) I cannot speaks French."
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "How do you reply helpfully when a friend asks, 'Can you help me carry this box?'",
      "options": [
        "A) I am doing help.",
        "B) No, I can to not.",
        "C) Yes, of course! I can help you.",
        "D) You can carrying yourself."
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Fill in the blank: '_____ you please repeat that question slowly?'",
      "options": [
        "A) Should to",
        "B) Are",
        "C) Have",
        "D) Could"
      ],
      "correctIndex": 3
    }
  ],
  "5": [
    {
      "id": 1,
      "question": "Which pronoun group uses 'have to' (not 'has to') for present obligations?",
      "options": [
        "A) I, You, We, They",
        "B) He, She, It",
        "C) He, She, They",
        "D) I, He, It"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Complete the sentence about a daily obligation: 'We _____ attend class on time.'",
      "options": [
        "A) has to",
        "B) have to",
        "C) having to",
        "D) should to"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Which sentence correctly matches a singular third-person subject with 'has to'?",
      "options": [
        "A) He have to study.",
        "B) They has to study.",
        "C) He has to study.",
        "D) We has to study."
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "When do we use the structure 'had to'?",
      "options": [
        "A) To talk about future plans",
        "B) To give general advice to a friend",
        "C) To describe a current habit",
        "D) To talk about a responsibility or necessity in the past"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Fill in the blank for a past duty: 'I _____ work overtime yesterday.'",
      "options": [
        "A) had to",
        "B) have to",
        "C) has to",
        "D) should to"
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "What is the main purpose of using 'should' in English?",
      "options": [
        "A) To describe a past necessity",
        "B) To give friendly advice or suggestions",
        "C) To ask for directions",
        "D) To talk about ownership"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Complete the guidance sentence: 'You _____ drink more water every day.'",
      "options": [
        "A) has to",
        "B) had to",
        "C) should",
        "D) shoulds"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Complete the sentence about a work schedule: 'I have to _____ for the client meeting before 9 AM.'",
      "options": [
        "A) priority",
        "B) routine",
        "C) habit",
        "D) prepare"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Complete the advice pattern: 'You should practise English _____.'",
      "options": [
        "A) daily",
        "B) yesterday",
        "C) had to",
        "D) necessary"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Correct the following common mistake: 'He have to study.'",
      "options": [
        "A) He is study.",
        "B) He has to study.",
        "C) He should to study.",
        "D) He had to studied."
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Fix the error in 'I has to go.'",
      "options": [
        "A) I had to went.",
        "B) I should to go.",
        "C) I have to go.",
        "D) I am go."
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Fix the structure error: 'You should to practise.'",
      "options": [
        "A) You should practising.",
        "B) You has to practise.",
        "C) You had to practised.",
        "D) You should practise."
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "What is the mistake in 'I had to went'?",
      "options": [
        "A) 'went' should be the base verb 'go'",
        "B) 'I' should be 'He'",
        "C) 'had to' should be 'has to'",
        "D) 'went' should be 'gone'"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Correct this sentence: 'She should studies.'",
      "options": [
        "A) She have to study.",
        "B) She should study.",
        "C) She should to study.",
        "D) She had to studied."
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Which sentence gives friendly advice to someone who feels unwell?",
      "options": [
        "A) You have to see a doctor yesterday.",
        "B) You had to seeing a doctor.",
        "C) You should see a doctor and take some rest.",
        "D) You should to see a doctor."
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "How do you answer politely when a friend asks, 'What should I do to improve my English?'",
      "options": [
        "A) You should to speaking every day.",
        "B) You has to practise every day.",
        "C) You had to practise yesterday.",
        "D) You should practise speaking every day."
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Choose the correct word for a planned meeting at a fixed time with a doctor or client:",
      "options": [
        "A) Appointment",
        "B) Advice",
        "C) Balance",
        "D) Suggestion"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Which word refers to a fixed time limit by which a task must be finished?",
      "options": [
        "A) Suggestion",
        "B) Deadline",
        "C) Balance",
        "D) Delay"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Which word means 'something that is more important than other things and must be done first'?",
      "options": [
        "A) Excuse",
        "B) Delay",
        "C) Priority",
        "D) Guess"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Fill in the blank: 'It is important to _____ your work before the meeting.'",
      "options": [
        "A) duty",
        "B) should",
        "C) advice",
        "D) prepare"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Fill in the blank: 'They have to wear _____ at school.'",
      "options": [
        "A) uniforms",
        "B) homework",
        "C) routines",
        "D) appointments"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Complete the advice about building daily discipline: 'You should make English practice a daily _____.'",
      "options": [
        "A) excuse",
        "B) habit",
        "C) delay",
        "D) trouble"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Which sentence correctly expresses an obligation for a group ('They')?",
      "options": [
        "A) They has to complete the project.",
        "B) They should to complete the project.",
        "C) They have to complete the project.",
        "D) They had to completed the project."
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Which sentence correctly describes a past duty from yesterday?",
      "options": [
        "A) I have to submit my project report yesterday.",
        "B) I has to submit my project report yesterday.",
        "C) I had submit my project report yesterday.",
        "D) I had to submit my project report yesterday."
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Choose the sentence that correctly describes a past obligation:",
      "options": [
        "A) She had to leave early yesterday.",
        "B) She has to leave early yesterday.",
        "C) She should to leave early.",
        "D) She have to leave early."
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Complete the sentence: 'We should _____ everyone.'",
      "options": [
        "A) to respect",
        "B) respect",
        "C) respecting",
        "D) respected"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Which word means 'a promise or firm decision to do something regularly'?",
      "options": [
        "A) Delay",
        "B) Complaint",
        "C) Commitment",
        "D) Mistake"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Fill in the blank: 'He _____ wake up early tomorrow because he has an exam.'",
      "options": [
        "A) have to",
        "B) had to",
        "C) having to",
        "D) has to"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Which sentence correctly expresses a team responsibility using 'have to'?",
      "options": [
        "A) We have to attend the team meeting at 10 AM.",
        "B) We has to attend the team meeting at 10 AM.",
        "C) We had to attending the meeting tomorrow.",
        "D) We have attend the meeting."
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Fill in the blank to give safety advice: 'You _____ drive carefully when the roads are wet.'",
      "options": [
        "A) had to",
        "B) should",
        "C) would to",
        "D) has to"
      ],
      "correctIndex": 1
    }
  ],
  "6": [
    {
      "id": 1,
      "question": "What is the communicative function of 'Would you please...' and 'I would like to...'?",
      "options": [
        "A) Describing past childhood stories",
        "B) Giving strict orders",
        "C) Making polite requests and expressing wishes",
        "D) Naming family possessions"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Which group of expressions is used for polite requests, wishes, permission, and possibilities?",
      "options": [
        "A) am, is, are, was",
        "B) have to, has to, had to",
        "C) who, what, where, why",
        "D) would, would like to, may, might"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "In 'Would you help me?', what is 'Would' used for?",
      "options": [
        "A) Making a polite request",
        "B) Talking about a past habit",
        "C) Expressing 100% certainty",
        "D) Giving an angry command"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "How do you ask a classmate for help politely using 'Would'?",
      "options": [
        "A) Would you helps me?",
        "B) Would you help me, please?",
        "C) Would you to help me?",
        "D) Would help me you?"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Which structure is used to express a polite wish or preference?",
      "options": [
        "A) May",
        "B) Might",
        "C) Would like to",
        "D) Had to"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Which sentence expresses a polite wish to study?",
      "options": [
        "A) I would like learn English.",
        "B) I would likes to learn English.",
        "C) I like to would learn English.",
        "D) I would like to learn English."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "What are the two main uses of the modal verb 'may'?",
      "options": [
        "A) Asking for permission and expressing possibility",
        "B) Past obligation and duty",
        "C) Counting plural nouns",
        "D) Describing finished past stories"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Complete the possibility sentence: 'Look at those clouds; it _____ rain today.'",
      "options": [
        "A) may to",
        "B) may",
        "C) would like",
        "D) mays"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "How do 'may' and 'might' compare when expressing possibility?",
      "options": [
        "A) 'May' is only past; 'might' is only present",
        "B) 'May' is rude; 'might' is polite",
        "C) 'Might' usually expresses a smaller or more tentative possibility than 'may'",
        "D) 'Might' requires 'to' after it"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Which sentence correctly uses 'might' for a smaller possibility?",
      "options": [
        "A) I might to be late today.",
        "B) She might comes tomorrow.",
        "C) They mights not join us.",
        "D) I might be a little late today."
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Which verb means 'to politely ask someone to come to an event or meeting'?",
      "options": [
        "A) Invite",
        "B) Accept",
        "C) Refuse",
        "D) Choice"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Fill in the blank: '_____ you mind helping me move this table?'",
      "options": [
        "A) May",
        "B) Would",
        "C) Might",
        "D) Would like to"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "What is the natural short contraction for 'I would like to...'?",
      "options": [
        "A) I'm like to...",
        "B) I've like to...",
        "C) I'd like to...",
        "D) I'll like to..."
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "When someone asks, 'Would you like some coffee?', what is an enthusiastic polite reply?",
      "options": [
        "A) Give me coffee.",
        "B) I might coffee.",
        "C) Would you coffee.",
        "D) Yes, I'd love to!"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Correct the common mistake: 'I would like learn English.'",
      "options": [
        "A) I would like to learn English.",
        "B) I would like learning English.",
        "C) I would likes to learn English.",
        "D) I may to learn English."
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Correct this permission mistake: 'May I to come in?'",
      "options": [
        "A) May I coming in?",
        "B) May I come in?",
        "C) Would I come in?",
        "D) Might I to come in?"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Fix the verb error: 'He might comes.'",
      "options": [
        "A) He might to come.",
        "B) He may comes.",
        "C) He might come.",
        "D) He would likes to come."
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Fix this question mistake: 'Would you likes tea?'",
      "options": [
        "A) Would you to like tea?",
        "B) May you like tea?",
        "C) Might you like tea?",
        "D) Would you like tea?"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Complete the polite sentence: 'They _____ not join us for dinner tonight.'",
      "options": [
        "A) might",
        "B) might to",
        "C) would like",
        "D) mights"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Which verb means 'to say no politely to an invitation or offer'?",
      "options": [
        "A) Accept",
        "B) Refuse",
        "C) Invite",
        "D) Welcome"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Fill in the blank: 'It's _____ that Ahmed will arrive later this evening.'",
      "options": [
        "A) refuse",
        "B) decision",
        "C) possible",
        "D) permission"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Complete the permission reply: 'May I sit here?' -> 'Yes, you _____.'",
      "options": [
        "A) would",
        "B) might to",
        "C) like to",
        "D) may"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Select the correct sentence expressing a group wish:",
      "options": [
        "A) We would like to join the course.",
        "B) We would like join the course.",
        "C) We may to join the course.",
        "D) We might joins the course."
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Complete the polite response: 'Could you pass the salt, please?' -> '_____! Here you go.'",
      "options": [
        "A) It might happen",
        "B) Certainly",
        "C) Refuse",
        "D) I might"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "How do you politely invite a colleague to join you for coffee?",
      "options": [
        "A) Will you having coffee with me?",
        "B) May you drink coffee now?",
        "C) Would you like to have a cup of coffee with me?",
        "D) Do you like coffee yesterday?"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Fill in the blank: 'Would you _____ that again, please?'",
      "options": [
        "A) repeating",
        "B) repeats",
        "C) to repeat",
        "D) repeat"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Which word means 'the choice or conclusion you make after thinking carefully'?",
      "options": [
        "A) Decision",
        "B) Guest",
        "C) Perhaps",
        "D) Permission"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "How do you politely ask permission to leave a meeting early?",
      "options": [
        "A) Would I leave early today?",
        "B) May I leave early today, please?",
        "C) May I to leave early today?",
        "D) I leaving early today."
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Complete the sentence to express a slight chance: 'Take an umbrella; it _____ rain later today.'",
      "options": [
        "A) would to",
        "B) must to",
        "C) might",
        "D) should to"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "What is the most polite way to order water in a cafe?",
      "options": [
        "A) I want water quickly.",
        "B) Give me water now.",
        "C) I would water please.",
        "D) I would like a glass of water, please."
      ],
      "correctIndex": 3
    }
  ],
  "7": [
    {
      "id": 1,
      "question": "Which question word is used to ask about a place or location?",
      "options": [
        "A) Where",
        "B) When",
        "C) Why",
        "D) Who"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "What does the question word 'Who' ask about?",
      "options": [
        "A) A location or place",
        "B) A person",
        "C) A time of day",
        "D) A hidden reason"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Which question word is used formally for the object (receiver) of an action: '_____ should I contact?'",
      "options": [
        "A) Whose",
        "B) Where",
        "C) Whom",
        "D) When"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "In natural everyday spoken English, which question word is most commonly used when asking about a person?",
      "options": [
        "A) Whom is always used casually",
        "B) Whose replaces Who",
        "C) Which is used for people",
        "D) Who is most commonly used in everyday speech"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Which question word is specifically used to ask about time?",
      "options": [
        "A) When",
        "B) Where",
        "C) Which",
        "D) Whose"
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Complete the location question: '_____ is your office located?'",
      "options": [
        "A) When",
        "B) Where",
        "C) Why",
        "D) Whom"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Choose the correct question to ask a colleague why they arrived after the start time:",
      "options": [
        "A) When are you late?",
        "B) Where you are late?",
        "C) Why are you late?",
        "D) Who are you late?"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "When should you use the question word 'Which'?",
      "options": [
        "A) To ask about ownership",
        "B) To ask for a location",
        "C) To ask for a time",
        "D) To choose from specific options"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Which question word asks about ownership or possession?",
      "options": [
        "A) Whose",
        "B) Which",
        "C) Whom",
        "D) What"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Complete the ownership question: '_____ bag is this on the chair?'",
      "options": [
        "A) Who",
        "B) Whose",
        "C) Whom",
        "D) Where"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Fill in the blank to ask about a method: '_____ can I improve my English speaking?'",
      "options": [
        "A) Why",
        "B) Who",
        "C) How",
        "D) When"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Which word describes someone who is eager to know or learn more?",
      "options": [
        "A) Silent",
        "B) Busy",
        "C) Strict",
        "D) Curious"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Correct this common spoken mistake: 'Where you live?'",
      "options": [
        "A) Where do you live?",
        "B) Where are you live?",
        "C) Where you living?",
        "D) When do you live?"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Correct the missing-verb mistake: 'What your name?'",
      "options": [
        "A) What do your name?",
        "B) What is your name?",
        "C) What name yours?",
        "D) Whose your name?"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Fix the word-order mistake: 'Why you are late?'",
      "options": [
        "A) Why late you are?",
        "B) Why do you late?",
        "C) Why are you late?",
        "D) What reason you late?"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Correct the sentence: 'How you improve English?'",
      "options": [
        "A) How do you to improve English?",
        "B) How you are improve English?",
        "C) Which way you improve English?",
        "D) How can you improve your English?"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Fix the subject pronoun mistake: 'Whom is your teacher?'",
      "options": [
        "A) Who is your teacher?",
        "B) What is your teacher?",
        "C) Which is your teacher?",
        "D) Whose is your teacher?"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Which polite phrase is best before asking someone a question?",
      "options": [
        "A) Answer me now.",
        "B) Excuse me, can I ask you something?",
        "C) Why are you quiet?",
        "D) Give me information."
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "How do you ask a classmate politely to clarify a confusing point?",
      "options": [
        "A) What mean you?",
        "B) Why you say this?",
        "C) What do you mean? Could you explain?",
        "D) Explain me now."
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Complete the friendly follow-up response when someone shares an interesting fact: 'That's interesting! Tell me _____.'",
      "options": [
        "A) less",
        "B) quiet",
        "C) stop",
        "D) more"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Which WH-word is used to ask for a reason or purpose?",
      "options": [
        "A) Why",
        "B) Where",
        "C) When",
        "D) Which"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Complete the question: 'Whose book is _____?'",
      "options": [
        "A) these",
        "B) this",
        "C) those",
        "D) whom"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Fill in the blank: 'Which one do you _____?'",
      "options": [
        "A) discover",
        "B) direction",
        "C) prefer",
        "D) location"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Complete the time question: '_____ did your train arrive at the station?'",
      "options": [
        "A) Who",
        "B) Whose",
        "C) Which",
        "D) When"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Complete the polite phrase: 'Excuse me, I'd like to _____ where the office is.'",
      "options": [
        "A) know",
        "B) response",
        "C) answer",
        "D) curiosity"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Which question asks about the transport method someone uses to reach the office?",
      "options": [
        "A) Where do you travel to work?",
        "B) How do you travel to work?",
        "C) When you travel to work?",
        "D) Who do you travel to work?"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Complete the question: '_____ colour do you like best?'",
      "options": [
        "A) Who",
        "B) Whose",
        "C) Which",
        "D) Whom"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Fill in the blank to ask who telephoned earlier: '_____ called you five minutes ago?'",
      "options": [
        "A) Whom",
        "B) Whose",
        "C) Which",
        "D) Who"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Complete the question: '_____ one do you prefer, tea or coffee?'",
      "options": [
        "A) Which",
        "B) What",
        "C) Where",
        "D) Whose"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "How do you ask someone correctly about their free-time hobbies?",
      "options": [
        "A) When you enjoy your free time?",
        "B) What do you enjoy doing in your free time?",
        "C) Why you like free time?",
        "D) Who enjoys you free time?"
      ],
      "correctIndex": 1
    }
  ],
  "8": [
    {
      "id": 1,
      "question": "Which preposition is used with months, years, countries, and cities?",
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
      "question": "Fill in the blank with the right preposition: 'My birthday is _____ July.'",
      "options": [
        "A) at",
        "B) on",
        "C) to",
        "D) in"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Which preposition is used for days, dates, and flat surfaces?",
      "options": [
        "A) on",
        "B) in",
        "C) at",
        "D) from"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Fill in the blank: 'The phone is _____ the table.'",
      "options": [
        "A) in",
        "B) on",
        "C) at",
        "D) for"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Correct the common mistake: 'Meet me in 9 PM.'",
      "options": [
        "A) Meet me on 9 PM.",
        "B) Meet me to 9 PM.",
        "C) Meet me at 9 PM.",
        "D) Meet me for 9 PM."
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "What does the preposition 'to' show in 'She went to Kochi'?",
      "options": [
        "A) Duration",
        "B) Companionship",
        "C) Surface position",
        "D) Direction or destination"
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Fill in the blank: 'She went _____ Kochi.'",
      "options": [
        "A) to",
        "B) in",
        "C) on",
        "D) at"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "What two main ideas does the preposition 'for' show in sentences like 'This gift is for you' and 'I studied for two hours'?",
      "options": [
        "A) Exact time and surface",
        "B) Purpose and duration",
        "C) Origin and starting point",
        "D) Singular and plural nouns"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Complete the duration sentence: 'I studied English _____ two hours.'",
      "options": [
        "A) on",
        "B) at",
        "C) for",
        "D) of"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Which preposition shows a starting point or origin?",
      "options": [
        "A) to",
        "B) inside",
        "C) with",
        "D) from"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Complete the sentence: 'This train comes _____ Chennai.'",
      "options": [
        "A) from",
        "B) to",
        "C) at",
        "D) on"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Fill in the blank: 'Write _____ a pen.'",
      "options": [
        "A) of",
        "B) with",
        "C) by",
        "D) in"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Which preposition shows relationship or belonging in 'the colour _____ the car'?",
      "options": [
        "A) with",
        "B) for",
        "C) of",
        "D) at"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Correct the article mistake: 'She is a engineer.'",
      "options": [
        "A) She is the engineer.",
        "B) She is one engineer.",
        "C) She are an engineer.",
        "D) She is an engineer."
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "What is the correct irregular plural form of 'child'?",
      "options": [
        "A) children",
        "B) childs",
        "C) childrens",
        "D) childes"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "What is the standard plural form of 'person'?",
      "options": [
        "A) persons",
        "B) people",
        "C) peoples",
        "D) peopleses"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "What is the irregular plural form of 'foot'?",
      "options": [
        "A) foots",
        "B) feets",
        "C) feet",
        "D) footes"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Which word means 'the place to which someone is travelling'?",
      "options": [
        "A) Journey",
        "B) Entrance",
        "C) Centre",
        "D) Destination"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Complete the time phrase: 'See you _____ 5 PM.'",
      "options": [
        "A) at",
        "B) on",
        "C) in",
        "D) of"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "What is the irregular plural form of 'woman'?",
      "options": [
        "A) womans",
        "B) women",
        "C) womens",
        "D) womanes"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Correct the day preposition mistake: 'My class is in Monday.'",
      "options": [
        "A) My class is at Monday.",
        "B) My class is to Monday.",
        "C) My class is on Monday.",
        "D) My class is from Monday."
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Correct the place preposition mistake: 'I live at Kerala.'",
      "options": [
        "A) I live on Kerala.",
        "B) I live to Kerala.",
        "C) I am live in Kerala.",
        "D) I live in Kerala."
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Correct this direction mistake: 'I am going in school.'",
      "options": [
        "A) I am going to school.",
        "B) I am going at school.",
        "C) I am going on school.",
        "D) I am going inside school."
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Which word means 'within the inner part of a building or container'?",
      "options": [
        "A) Outside",
        "B) Inside",
        "C) Far",
        "D) Beside"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Complete the common phrase: 'A cup _____ coffee, please.'",
      "options": [
        "A) with",
        "B) for",
        "C) of",
        "D) to"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Which preposition is used before specific dates like '10 July'?",
      "options": [
        "A) in",
        "B) at",
        "C) for",
        "D) on"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Which sentence combines origin, destination, exact time, and companionship correctly?",
      "options": [
        "A) I came from Kerala to the office at 9 PM with my friend.",
        "B) I came to Kerala from the office in 9 PM by my friend.",
        "C) I came in Kerala at the office on 9 PM for my friend.",
        "D) I came on Kerala to the office for 9 PM of my friend."
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Fill in the blank: 'She arrived _____ the airport two hours before departure.'",
      "options": [
        "A) on",
        "B) at",
        "C) to",
        "D) of"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Which sentence correctly uses the definite article 'the' for something unique?",
      "options": [
        "A) A sun rises in an east.",
        "B) Sun rises in the east.",
        "C) The sun rises in the east.",
        "D) The sun rises in a east."
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "What is the irregular plural form of 'man'?",
      "options": [
        "A) mans",
        "B) mens",
        "C) manes",
        "D) men"
      ],
      "correctIndex": 3
    }
  ],
  "9": [
    {
      "id": 1,
      "question": "What is the correct Simple Present formula for plural subjects (I, You, We, They)?",
      "options": [
        "A) Subject + base verb (V1)",
        "B) Subject + verb + s/es",
        "C) Subject + am/is/are + V1",
        "D) Subject + had + V1"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Choose the correct Simple Present sentence for a daily morning habit:",
      "options": [
        "A) I wakes up at 6 AM.",
        "B) I wake up at 6 AM.",
        "C) I waking up at 6 AM.",
        "D) I am wake up at 6 AM."
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Fill in the blank: 'They _____ football every Sunday.'",
      "options": [
        "A) plays",
        "B) playing",
        "C) play",
        "D) played"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Apply the He/She/It rule: 'She _____ coffee every morning.'",
      "options": [
        "A) drink",
        "B) drinking",
        "C) drank",
        "D) drinks"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Which sentence correctly describes a daily morning routine?",
      "options": [
        "A) I wake up at 6 AM and go for a morning walk.",
        "B) I wakes up at 6 AM and goes for a walk.",
        "C) I waking up at 6 AM every day.",
        "D) I am wake up at 6 AM."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Fill in the blank for a regular timetable action: 'The train _____ at 7 PM.'",
      "options": [
        "A) leave",
        "B) leaves",
        "C) leaving",
        "D) left"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Which word means a written plan showing expected times for classes, work, or events?",
      "options": [
        "A) Holiday",
        "B) Habit",
        "C) Schedule",
        "D) Memory"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Complete the daily routine sentence: 'I always _____ my teeth before breakfast.'",
      "options": [
        "A) brushes",
        "B) brushing",
        "C) brushed",
        "D) brush"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Complete the routine sentence with 'never': 'I never _____ fast food at night.'",
      "options": [
        "A) eat",
        "B) eats",
        "C) eating",
        "D) ate"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Correct the common mistake: 'He work every day.'",
      "options": [
        "A) He working every day.",
        "B) He works every day.",
        "C) He is work every day.",
        "D) He don't work every day."
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Fix this sentence: 'She study English.'",
      "options": [
        "A) She is study English.",
        "B) She studying English.",
        "C) She studies English.",
        "D) She study Englishes."
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Fix this subject-verb mistake: 'I goes to work.'",
      "options": [
        "A) I going to work.",
        "B) I am go to work.",
        "C) I goed to work.",
        "D) I go to work."
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Fix this plural subject mistake: 'They plays football.'",
      "options": [
        "A) They play football.",
        "B) They playing football.",
        "C) They is play football.",
        "D) They played football every Sunday."
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Correct the negative verb mistake: 'He don't drink tea.'",
      "options": [
        "A) He not drink tea.",
        "B) He doesn't drink tea.",
        "C) He isn't drink tea.",
        "D) He don't drinks tea."
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Which sequence marker introduces the last step in a daily routine?",
      "options": [
        "A) First",
        "B) Usually",
        "C) Finally",
        "D) Every morning"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Complete the daily-life dialogue: 'What time do you sleep?' -> 'I _____ sleep at 10 PM.'",
      "options": [
        "A) yesterday",
        "B) tomorrow",
        "C) sleeps",
        "D) usually"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Complete the sentence about a shop timetable: 'The shop _____ at 9 AM every day.'",
      "options": [
        "A) opens",
        "B) open",
        "C) opening",
        "D) is open every morning to"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Fill in the blank: 'My brother _____ in an IT company in Bangalore.'",
      "options": [
        "A) work",
        "B) works",
        "C) working",
        "D) is work"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Which frequency adverb means '100% of the time / every single time'?",
      "options": [
        "A) Rarely",
        "B) Sometimes",
        "C) Always",
        "D) Never"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Which frequency adverb describes something you do most days (around 80% of the time)?",
      "options": [
        "A) Never",
        "B) Rarely",
        "C) Once",
        "D) Usually"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Complete the sentence: 'We practise English _____.'",
      "options": [
        "A) every day",
        "B) yesterday",
        "C) last night",
        "D) two days ago"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Fill in the blank to describe an evening schedule: 'I finish my office work at _____ every evening.'",
      "options": [
        "A) 6 AM",
        "B) 6 PM",
        "C) morning",
        "D) breakfast"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Which word means '0% of the time / not at all'?",
      "options": [
        "A) Often",
        "B) Sometimes",
        "C) Never",
        "D) Usually"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Fill in the blank: 'My mother _____ delicious food.'",
      "options": [
        "A) cook",
        "B) cooking",
        "C) cooker",
        "D) cooks"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "How do you describe your weekend routine correctly?",
      "options": [
        "A) On weekends, I usually relax at home with my family.",
        "B) On weekends, I am usually relax with family.",
        "C) On weekends, I usually relaxes with family.",
        "D) On weekends, I relaxing with my family."
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Complete the sequence: 'I wake up at 6 AM. _____, I brush my teeth.'",
      "options": [
        "A) Finally",
        "B) After that",
        "C) Never",
        "D) Yesterday"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Which negative helper is used with 'He' and 'She' in the Simple Present Tense?",
      "options": [
        "A) don't",
        "B) isn't",
        "C) doesn't",
        "D) aren't"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Choose the correct sentence about commuting every day:",
      "options": [
        "A) I goes to work by bus.",
        "B) I going to work by bus.",
        "C) I am go to work by bus.",
        "D) I go to work by bus."
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Complete the sentence: 'She _____ drink coffee; she prefers green tea.'",
      "options": [
        "A) doesn't",
        "B) don't",
        "C) not",
        "D) isn't"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Fill in the blank: 'How often _____ you exercise each week?'",
      "options": [
        "A) does",
        "B) do",
        "C) are",
        "D) is"
      ],
      "correctIndex": 1
    }
  ],
  "10": [
    {
      "id": 1,
      "question": "In English grammar, what does an action verb tell us?",
      "options": [
        "A) A place name",
        "B) A person's age",
        "C) What someone does",
        "D) A date on the calendar"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Which sentence uses an action verb correctly in the Simple Present Tense?",
      "options": [
        "A) We writes emails every morning.",
        "B) He read the newspaper every morning.",
        "C) They buys fresh fruit daily.",
        "D) I buy fresh fruit every morning."
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "What is the base form (V1) of the past verb 'went'?",
      "options": [
        "A) go",
        "B) gone",
        "C) going",
        "D) wented"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Fill in the blank with the present simple form: 'They _____ football every Saturday.'",
      "options": [
        "A) plays",
        "B) play",
        "C) playing",
        "D) played"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Apply the singular third-person rule: 'She _____ English every evening.'",
      "options": [
        "A) study",
        "B) studying",
        "C) studies",
        "D) studied"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Which sentence correctly expresses a personal like?",
      "options": [
        "A) I am like coffee.",
        "B) I likes coffee.",
        "C) I liking coffee.",
        "D) I like coffee."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "How do you correctly express a dislike for a third-person singular subject ('He')?",
      "options": [
        "A) He doesn't like tea.",
        "B) He don't like tea.",
        "C) He not like tea.",
        "D) He isn't like tea."
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Which sentence correctly states a preference between two drinks?",
      "options": [
        "A) I prefer tea than coffee.",
        "B) I prefer tea to coffee.",
        "C) I prefers tea to coffee.",
        "D) I am prefer tea over coffee."
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Which sentence correctly expresses an opinion about learning?",
      "options": [
        "A) I am think English is important.",
        "B) I thinks English is important.",
        "C) I think English is important.",
        "D) I thinking English is important."
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Complete the belief statement: 'I believe practice _____ confidence.'",
      "options": [
        "A) improve",
        "B) improving",
        "C) to improve",
        "D) improves"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Which adjective describes something dull or uninteresting?",
      "options": [
        "A) Boring",
        "B) Exciting",
        "C) Creative",
        "D) Amazing"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Correct the common mistake: 'She like music.'",
      "options": [
        "A) She is like music.",
        "B) She likes music.",
        "C) She liking music.",
        "D) She don't like music."
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Fix the negative mistake: 'He don't like coffee.'",
      "options": [
        "A) He not like coffee.",
        "B) He don't likes coffee.",
        "C) He doesn't like coffee.",
        "D) He isn't like coffee."
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Fix this error: 'I prefers tea.'",
      "options": [
        "A) I am prefer tea.",
        "B) I preferring tea.",
        "C) I prefering tea.",
        "D) I prefer tea."
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Correct this common addition error: 'I am like football.'",
      "options": [
        "A) I like football.",
        "B) I liking football.",
        "C) I likes football.",
        "D) I am liking football."
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Complete the dialogue: 'What do you like to do in your free time?' -> 'I _____ reading books.'",
      "options": [
        "A) am like",
        "B) like",
        "C) likes",
        "D) liking"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Complete the reply about coffee: 'Do you like coffee?' -> 'No, I _____ tea.'",
      "options": [
        "A) prefers",
        "B) am prefer",
        "C) prefer",
        "D) preferring"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "When someone shares a view you completely support, which short response shows agreement?",
      "options": [
        "A) I disagree.",
        "B) I am agree.",
        "C) No opinion.",
        "D) I agree."
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Which adjective describes food that has a very pleasant taste?",
      "options": [
        "A) Delicious",
        "B) Boring",
        "C) Busy",
        "D) Nervous"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Complete the sentence: 'My favourite hobby is _____.'",
      "options": [
        "A) read",
        "B) reading",
        "C) think",
        "D) important"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Which sentence correctly uses 'believe' to share a positive view?",
      "options": [
        "A) I am believe practice helps everyone.",
        "B) I believes practice helps everyone.",
        "C) I believe practice helps everyone.",
        "D) I believing practice helps everyone."
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Which verb means 'to make a journey from one place to another'?",
      "options": [
        "A) Drive",
        "B) Play",
        "C) Cook",
        "D) Travel"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Fill in the blank: 'My father _____ a car.'",
      "options": [
        "A) drives",
        "B) drive",
        "C) driving",
        "D) droven"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "How do you politely introduce your personal opinion in a discussion?",
      "options": [
        "A) In mine opinion, online learning offer flexibility.",
        "B) In my opinion, online learning offers great flexibility.",
        "C) To my opinion, online learning is flex.",
        "D) For my opinion, online learning offer."
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Complete the opinion phrase: 'In my _____, speaking is more important than memorizing rules.'",
      "options": [
        "A) believe",
        "B) recommendation",
        "C) opinion",
        "D) favourite"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "What is the V1 base form of the verb 'spoke'?",
      "options": [
        "A) spoken",
        "B) speaking",
        "C) speaks",
        "D) speak"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Which sentence expresses an opinion grammatically?",
      "options": [
        "A) I think this course is useful.",
        "B) I am think this course is useful.",
        "C) I thinks this course is useful.",
        "D) This course are useful in my opinion."
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Complete the sentence: 'I _____ reading non-fiction books to watching TV.'",
      "options": [
        "A) prefers",
        "B) prefer",
        "C) preferring",
        "D) am prefer"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Which sentence expresses enjoyment naturally?",
      "options": [
        "A) I am really enjoy listening to music.",
        "B) I really enjoys listening to music.",
        "C) I really enjoy listening to music.",
        "D) Mine enjoy listening to music."
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Fill in the blank: 'She _____ that teamwork is the key to success.'",
      "options": [
        "A) believe",
        "B) believing",
        "C) is believe",
        "D) believes"
      ],
      "correctIndex": 3
    }
  ],
  "11": [
    {
      "id": 1,
      "question": "Which Yes/No question in the Simple Present Tense is grammatically correct?",
      "options": [
        "A) Does he work here?",
        "B) Does he works here?",
        "C) Do he work here?",
        "D) He working here?"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Choose the grammatically correct question:",
      "options": [
        "A) Do she speak English?",
        "B) Does she speak English?",
        "C) Does she speaks English?",
        "D) Is she speak English?"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Correct the mistake: 'Where you live?'",
      "options": [
        "A) Where does you live?",
        "B) Where you are live?",
        "C) Where do you live?",
        "D) Where live you?"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "What is the correct question to ask about someone's occupation?",
      "options": [
        "A) What does you do?",
        "B) What you do?",
        "C) Where do you do?",
        "D) What do you do?"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Fill in the blank: 'He never _____ tea.'",
      "options": [
        "A) drinks",
        "B) drink",
        "C) drinking",
        "D) does drink"
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Complete the habit sentence: 'She _____ misses her class; she attends almost every day.'",
      "options": [
        "A) always",
        "B) rarely",
        "C) often",
        "D) usually"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Fill in the blank with the right verb form: '_____ your father work in another city?'",
      "options": [
        "A) Do",
        "B) Is",
        "C) Does",
        "D) Are"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Complete the frequency sentence: 'I _____ practise English in the evening—about four or five times a week.'",
      "options": [
        "A) never",
        "B) once",
        "C) hardly",
        "D) often"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Which sentence places the frequency adverb in the natural position?",
      "options": [
        "A) I always wake up early.",
        "B) I wake always up early.",
        "C) Always I wakes up early.",
        "D) I am always wake up early."
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Complete the short answer: 'Do you practise English every day?' -> 'Yes, _____.'",
      "options": [
        "A) I practise",
        "B) I do",
        "C) I am",
        "D) I does"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Choose the correct short affirmative answer to 'Does he drive a car?'",
      "options": [
        "A) Yes, he do.",
        "B) Yes, he is.",
        "C) Yes, he does.",
        "D) Yes, he drives."
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Fill in the blank: '_____ language do you speak at home?'",
      "options": [
        "A) Who",
        "B) Whose",
        "C) Where",
        "D) Which"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Choose the correct WH-word to ask about someone's wake-up time: '_____ do you wake up?'",
      "options": [
        "A) When",
        "B) Who",
        "C) Where",
        "D) Which"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Which question with 'they' is grammatically correct?",
      "options": [
        "A) Does they play football?",
        "B) Do they play football?",
        "C) Are they play football?",
        "D) Do they plays football?"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "When a friend begins sharing an interesting story, how do you encourage them to continue?",
      "options": [
        "A) Stop talking.",
        "B) Never mind.",
        "C) Tell me more!",
        "D) I don't listen."
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Which word means 'the regular order in which you usually do things every day'?",
      "options": [
        "A) Interview",
        "B) Surprise",
        "C) Accident",
        "D) Routine"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Complete the question asking about transport: '_____ do you travel to work every morning?'",
      "options": [
        "A) How",
        "B) Who",
        "C) Whose",
        "D) Whom"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Choose the correct short negative answer to 'Does she study every day?'",
      "options": [
        "A) No, she don't.",
        "B) No, she doesn't.",
        "C) No, she isn't.",
        "D) No, she not."
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Fill in the blank to ask who owns the book: '_____ book do you use for practice?'",
      "options": [
        "A) Who",
        "B) Whom",
        "C) Whose",
        "D) Where"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Fill in the blank: 'We usually _____ at night.'",
      "options": [
        "A) studies",
        "B) studying",
        "C) to study",
        "D) study"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Complete the negative short answer: 'Do they live near your office?' -> 'No, _____.'",
      "options": [
        "A) they don't",
        "B) they doesn't",
        "C) they aren't",
        "D) they not"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Which word means 'the exchange of ideas and information through speaking or writing'?",
      "options": [
        "A) Schedule",
        "B) Communication",
        "C) Silence",
        "D) Habit"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Which response politely shows curiosity when someone tells you a surprising fact?",
      "options": [
        "A) Boring.",
        "B) Stop now.",
        "C) That's interesting!",
        "D) I doesn't care."
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Fill in the blank: '_____ teaches you English?'",
      "options": [
        "A) Whom",
        "B) Whose",
        "C) Where",
        "D) Who"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Complete the sentence: 'She always _____ on time.'",
      "options": [
        "A) comes",
        "B) come",
        "C) coming",
        "D) does come"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Fill in the blank: '_____ do you live?' -> 'I live in Malappuram.'",
      "options": [
        "A) What",
        "B) Where",
        "C) When",
        "D) How"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Which question contains a grammatical error?",
      "options": [
        "A) When do you wake up?",
        "B) Why do you learn English?",
        "C) What does you do?",
        "D) Do you work on Sundays?"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Which word means 'something that you do often and regularly, almost without thinking'?",
      "options": [
        "A) Interview",
        "B) Conversation",
        "C) Reply",
        "D) Habit"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Which short expression shows that you understand what the other speaker just explained?",
      "options": [
        "A) I see.",
        "B) Tell me never.",
        "C) Ask me.",
        "D) I doesn't know."
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Correct this question: 'Do you speaks English?'",
      "options": [
        "A) Does you speak English?",
        "B) Do you speak English?",
        "C) Are you speak English?",
        "D) You speaking English?"
      ],
      "correctIndex": 1
    }
  ],
  "12": [
    {
      "id": 1,
      "question": "What is the structure of the Present Continuous Tense?",
      "options": [
        "A) Subject + V1 + s/es",
        "B) Subject + have/has + V3",
        "C) Subject + am/is/are + Verb-ing",
        "D) Subject + do/does + V1"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Which sentence describes an action happening right now?",
      "options": [
        "A) I study English every day.",
        "B) I studied English yesterday.",
        "C) I always study English.",
        "D) I am studying English right now."
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Correct the mistake: 'I studying English.'",
      "options": [
        "A) I am studying English.",
        "B) I is studying English.",
        "C) I are studying English.",
        "D) I be studying English."
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Complete the sentence: 'He _____ working at his desk right now.'",
      "options": [
        "A) are",
        "B) is",
        "C) am",
        "D) be"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Choose the correct helping verb: 'They _____ playing football.'",
      "options": [
        "A) is",
        "B) am",
        "C) are",
        "D) be"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Which sentence correctly uses Present Continuous with 'she'?",
      "options": [
        "A) She cooking dinner now.",
        "B) She are cooking dinner now.",
        "C) She am cooking dinner now.",
        "D) She is cooking dinner now."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Complete the sentence: 'The baby _____ sleeping peacefully.'",
      "options": [
        "A) is",
        "B) are",
        "C) am",
        "D) being"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Fill in the blank: 'We are _____ for the bus at the moment.'",
      "options": [
        "A) wait",
        "B) waiting",
        "C) waited",
        "D) waits"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Which Present Continuous sentence has a subject-verb agreement error?",
      "options": [
        "A) He is driving a car.",
        "B) We are learning English.",
        "C) They is playing football.",
        "D) I am watching a movie."
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Complete the phone update: 'I _____ talking to my manager right now; I will call you back.'",
      "options": [
        "A) is",
        "B) are",
        "C) be",
        "D) am"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "What is the correct '-ing' spelling of the verb 'drive'?",
      "options": [
        "A) driving",
        "B) driveing",
        "C) drivesing",
        "D) droving"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Which time adverb means 'at the present time / right now'?",
      "options": [
        "A) Yesterday",
        "B) Currently",
        "C) Last year",
        "D) Rarely"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Fill in the blank: 'They are travelling _____ Kochi today.'",
      "options": [
        "A) at",
        "B) on",
        "C) to",
        "D) of"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Which short spoken phrase politely asks someone to wait for a few seconds?",
      "options": [
        "A) I finished yesterday.",
        "B) Stop now.",
        "C) Never mind.",
        "D) Hold on, please."
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Choose the correct Present Continuous sentence for an action at lunchtime:",
      "options": [
        "A) They are having lunch right now.",
        "B) They having lunch right now.",
        "C) They is having lunch right now.",
        "D) They are have lunch right now."
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "What is the correct short answer to 'Is your brother working now?'",
      "options": [
        "A) Yes, he does.",
        "B) Yes, he is.",
        "C) Yes, he working.",
        "D) Yes, he am."
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "If you need a few seconds before answering a call, what is a polite phrase to say?",
      "options": [
        "A) Go away.",
        "B) I am late yesterday.",
        "C) Give me a moment.",
        "D) Do not call."
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Complete the sentence: 'We _____ practising English speaking together.'",
      "options": [
        "A) am",
        "B) is",
        "C) be",
        "D) are"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Correct the missing-verb mistake: 'She cooking now.'",
      "options": [
        "A) She is cooking now.",
        "B) She are cooking now.",
        "C) She am cooking now.",
        "D) She does cooking now."
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Choose the correct '-ing' spelling for 'practise':",
      "options": [
        "A) practiseing",
        "B) practising",
        "C) practissing",
        "D) practisings"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Fill in the blank with the right verb: 'I am _____ for my friend outside the gate.'",
      "options": [
        "A) wait",
        "B) waited",
        "C) waiting",
        "D) waits"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Correct the error in 'He are working on the report.'",
      "options": [
        "A) He am working on the report.",
        "B) He working on the report.",
        "C) He does working on the report.",
        "D) He is working on the report."
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Fill in the blank: 'I am _____ a movie with my family tonight.'",
      "options": [
        "A) watching",
        "B) watch",
        "C) watches",
        "D) watched"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Choose the correctly spelled '-ing' form of 'write':",
      "options": [
        "A) writeing",
        "B) writing",
        "C) writting",
        "D) writesing"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "When a colleague asks 'Where are you?', which natural phrase tells them you are currently travelling there?",
      "options": [
        "A) I am yesterday.",
        "B) I was there tomorrow.",
        "C) I'm on my way.",
        "D) I went every day."
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Complete the question: 'What _____ you doing at the moment?'",
      "options": [
        "A) is",
        "B) do",
        "C) am",
        "D) are"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Complete the sentence: 'I am learning _____ words today.'",
      "options": [
        "A) new",
        "B) newly",
        "C) currently",
        "D) right now"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Correct this sentence: 'We am learning English.'",
      "options": [
        "A) We is learning English.",
        "B) We are learning English.",
        "C) We be learning English.",
        "D) We learning English."
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "What time frame does 'I am drinking coffee' normally describe?",
      "options": [
        "A) Yesterday morning",
        "B) Next year",
        "C) Happening right now / around this moment",
        "D) A finished action ten years ago"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Which phrase has the same meaning as 'at the moment'?",
      "options": [
        "A) Last week",
        "B) Always",
        "C) Never",
        "D) Right now"
      ],
      "correctIndex": 3
    }
  ],
  "13": [
    {
      "id": 1,
      "question": "What is the structure for a negative sentence in the Present Continuous Tense?",
      "options": [
        "A) Subject + am/is/are + not + Verb-ing",
        "B) Subject + not + V1",
        "C) Subject + do/does + not + V1",
        "D) Subject + am/is/are + Verb-ing + not"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Choose the grammatically correct negative sentence in Present Continuous:",
      "options": [
        "A) He not working today.",
        "B) He isn't working today.",
        "C) He aren't working today.",
        "D) He doesn't working today."
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Fix the error in 'They aren't comes.'",
      "options": [
        "A) They aren't come.",
        "B) They isn't coming.",
        "C) They aren't coming.",
        "D) They don't coming."
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Complete the negative Present Continuous sentence: 'We _____ waiting for the bus anymore.'",
      "options": [
        "A) not",
        "B) isn't",
        "C) don't",
        "D) aren't"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Complete the Yes/No question: '_____ you studying right now?'",
      "options": [
        "A) Are",
        "B) Is",
        "C) Am",
        "D) Do"
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Correct the short answer: 'Are you coming tomorrow?' -> 'Yes, I coming.'",
      "options": [
        "A) Yes, I do.",
        "B) Yes, I am.",
        "C) Yes, I coming.",
        "D) Yes, I are."
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Choose the correct short negative answer to 'Is she cooking tonight?'",
      "options": [
        "A) No, she don't.",
        "B) No, she not.",
        "C) No, she isn't.",
        "D) No, she aren't."
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Form a correct WH-question in Present Continuous:",
      "options": [
        "A) What you are doing?",
        "B) What do you doing?",
        "C) What is you doing?",
        "D) What are you doing?"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Fill in the blank to ask about the person calling: '_____ is calling you?'",
      "options": [
        "A) Who",
        "B) Whom",
        "C) Whose",
        "D) Which"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Fill in the blank to ask about location: '_____ is he working these days?'",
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
      "question": "Fill in the blank to ask about a specific choice: '_____ book are you reading right now?'",
      "options": [
        "A) Who",
        "B) Whom",
        "C) Which",
        "D) Where"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Complete the ownership question: '_____ laptop are you using?'",
      "options": [
        "A) Who",
        "B) Whom",
        "C) Where",
        "D) Whose"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Which sentence uses the Present Continuous Tense for a planned future arrangement?",
      "options": [
        "A) I am meeting my manager tomorrow.",
        "B) I am sleeping now.",
        "C) He isn't working right now.",
        "D) Why are you laughing?"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Choose the correct sentence describing a planned trip next week:",
      "options": [
        "A) We travelling next week.",
        "B) We are travelling next week.",
        "C) We is travelling next week.",
        "D) We are travel next week."
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Complete the future arrangement: 'She is _____ a new company next month.'",
      "options": [
        "A) join",
        "B) joins",
        "C) joining",
        "D) joined"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Correct the mistake: 'We aren't go tomorrow.'",
      "options": [
        "A) We not going tomorrow.",
        "B) We don't going tomorrow.",
        "C) We isn't going tomorrow.",
        "D) We aren't going tomorrow."
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "In the sentence 'They are visiting us tonight', when is the visit planned?",
      "options": [
        "A) Later tonight (future arrangement)",
        "B) Yesterday evening",
        "C) Every morning",
        "D) Last year"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Which word means 'a formal meeting where an employer asks questions to choose someone for a job'?",
      "options": [
        "A) Vacation",
        "B) Interview",
        "C) Arrival",
        "D) Dinner"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Choose the natural closing phrase when you already have a plan to meet someone the next day:",
      "options": [
        "A) See you yesterday.",
        "B) Hold on never.",
        "C) See you tomorrow.",
        "D) Why tomorrow?"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Fill in the blank: 'Whom _____ she talking to on the phone?'",
      "options": [
        "A) are",
        "B) am",
        "C) do",
        "D) is"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Fix the error in 'She not studying now.'",
      "options": [
        "A) She isn't studying now.",
        "B) She don't studying now.",
        "C) She aren't studying now.",
        "D) She not is studying now."
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Which word means 'a planned timetable of meetings, classes, or tasks'?",
      "options": [
        "A) Accident",
        "B) Schedule",
        "C) Memory",
        "D) Noise"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Complete the negative Present Continuous sentence: 'I am not _____ well today.'",
      "options": [
        "A) feel",
        "B) felt",
        "C) feeling",
        "D) feels"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Complete the question: '_____ they arriving at the station tonight?'",
      "options": [
        "A) Do",
        "B) Does",
        "C) Is",
        "D) Are"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Fill in the blank for a planned meeting: 'We are having a meeting _____ 10 AM tomorrow.'",
      "options": [
        "A) at",
        "B) on",
        "C) in",
        "D) for"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Fix the missing helping verb in 'When they arriving?'",
      "options": [
        "A) When they are arriving?",
        "B) When are they arriving?",
        "C) When do they arriving?",
        "D) When is they arriving?"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Which short response gives a negative answer to 'Are you working tonight?'",
      "options": [
        "A) No, I don't.",
        "B) No, I not.",
        "C) No, I'm not.",
        "D) No, I won't."
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Complete the dialogue: 'Are you free tonight?' -> 'No, _____ my relatives.'",
      "options": [
        "A) I meet",
        "B) I don't meet",
        "C) I will meeting",
        "D) I'm meeting"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Complete the WH-question: 'Why _____ she leaving the office early today?'",
      "options": [
        "A) is",
        "B) are",
        "C) does",
        "D) do"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Identify the sentence that uses Present Continuous for a future plan:",
      "options": [
        "A) She isn't watching TV right now.",
        "B) I am attending an interview tomorrow.",
        "C) Who is waiting outside?",
        "D) They aren't studying at the moment."
      ],
      "correctIndex": 1
    }
  ],
  "14": [
    {
      "id": 1,
      "question": "I _____ to school yesterday.",
      "options": [
        "A) go",
        "B) gone",
        "C) went",
        "D) going"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "She _____ English last night.",
      "options": [
        "A) study",
        "B) studying",
        "C) studies",
        "D) studied"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "We _____ our grandparents last weekend.",
      "options": [
        "A) visited",
        "B) visit",
        "C) visiting",
        "D) visits"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "They _____ football yesterday afternoon.",
      "options": [
        "A) play",
        "B) played",
        "C) playing",
        "D) plays"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "He _____ a wonderful movie last night.",
      "options": [
        "A) watch",
        "B) watching",
        "C) watched",
        "D) watches"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "I _____ to Kochi last week.",
      "options": [
        "A) go",
        "B) gone",
        "C) goes",
        "D) went"
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "She _____ breakfast very early this morning.",
      "options": [
        "A) ate",
        "B) eat",
        "C) eaten",
        "D) eating"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "He _____ hot tea after the meeting.",
      "options": [
        "A) drink",
        "B) drank",
        "C) drunk",
        "D) drinks"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "We _____ home late last night.",
      "options": [
        "A) come",
        "B) coming",
        "C) came",
        "D) comes"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "They _____ a detailed letter to the manager yesterday.",
      "options": [
        "A) write",
        "B) written",
        "C) writing",
        "D) wrote"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "I _____ my old school teacher yesterday.",
      "options": [
        "A) saw",
        "B) see",
        "C) seen",
        "D) seeing"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "She _____ a new smartphone last month.",
      "options": [
        "A) buy",
        "B) bought",
        "C) buying",
        "D) buys"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "He _____ to his manager a few minutes ago.",
      "options": [
        "A) speak",
        "B) spoken",
        "C) spoke",
        "D) speaks"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "We _____ a great time at the party last night.",
      "options": [
        "A) have",
        "B) has",
        "C) having",
        "D) had"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "She _____ her homework before dinner yesterday.",
      "options": [
        "A) finished",
        "B) finish",
        "C) finishing",
        "D) finishes"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "He _____ a new bike two days ago.",
      "options": [
        "A) buy",
        "B) bought",
        "C) buys",
        "D) buying"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "I _____ my childhood friend yesterday.",
      "options": [
        "A) meet",
        "B) meeting",
        "C) met",
        "D) meets"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "We _____ to Kozhikode by car last Sunday.",
      "options": [
        "A) travel",
        "B) travelling",
        "C) travels",
        "D) travelled"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "They thoroughly _____ the vacation trip last month.",
      "options": [
        "A) enjoyed",
        "B) enjoy",
        "C) enjoying",
        "D) enjoys"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "I _____ early last night because I was tired.",
      "options": [
        "A) sleep",
        "B) slept",
        "C) sleeping",
        "D) sleeps"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "The train _____ at the station an hour ago.",
      "options": [
        "A) arrive",
        "B) arriving",
        "C) arrived",
        "D) arrives"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "The office meeting _____ at 10 AM yesterday.",
      "options": [
        "A) start",
        "B) starting",
        "C) starts",
        "D) started"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "We _____ the happy moments from our childhood.",
      "options": [
        "A) remembered",
        "B) remembering",
        "C) remembers",
        "D) was remember"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "They _____ the office early yesterday.",
      "options": [
        "A) leave",
        "B) left",
        "C) leaving",
        "D) leaves"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Select the correct past form (V2) of the irregular verb 'eat':",
      "options": [
        "A) eated",
        "B) eaten",
        "C) ate",
        "D) eating"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Identify the grammatically correct Simple Past sentence:",
      "options": [
        "A) I goed to school yesterday.",
        "B) I was go to school yesterday.",
        "C) I gone to school yesterday.",
        "D) I went to school yesterday."
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Identify the incorrect word in: 'She eated breakfast early.'",
      "options": [
        "A) eated",
        "B) early",
        "C) breakfast",
        "D) She"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Complete the past reflection: 'Our trip last weekend _____ a wonderful experience.'",
      "options": [
        "A) is",
        "B) was",
        "C) were",
        "D) am"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Which word completes the past time phrase: 'Two days _____'?",
      "options": [
        "A) last",
        "B) soon",
        "C) ago",
        "D) next"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "He _____ the project on time last week.",
      "options": [
        "A) finish",
        "B) finishing",
        "C) finishes",
        "D) finished"
      ],
      "correctIndex": 3
    }
  ],
  "15": [
    {
      "id": 1,
      "question": "Complete the negative past sentence: 'I _____ to school yesterday because I had a fever.'",
      "options": [
        "A) didn't go",
        "B) didn't went",
        "C) don't go",
        "D) not went"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Complete the negative past sentence: 'She _____ English last night because she was tired.'",
      "options": [
        "A) didn't studied",
        "B) didn't study",
        "C) doesn't study",
        "D) not study"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "He _____ to class last Monday.",
      "options": [
        "A) didn't came",
        "B) doesn't come",
        "C) didn't come",
        "D) not come"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "We _____ the movie last weekend.",
      "options": [
        "A) didn't watched",
        "B) don't watch",
        "C) not watch",
        "D) didn't watch"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "They _____ football yesterday evening.",
      "options": [
        "A) didn't play",
        "B) didn't played",
        "C) don't play",
        "D) not play"
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "I _____ well last night because of the noise.",
      "options": [
        "A) didn't slept",
        "B) didn't sleep",
        "C) don't sleep",
        "D) not sleep"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "_____ you go to work yesterday?",
      "options": [
        "A) Do",
        "B) Does",
        "C) Did",
        "D) Have"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "_____ she call you last night?",
      "options": [
        "A) Do",
        "B) Does",
        "C) Was",
        "D) Did"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "_____ he finish the project yesterday?",
      "options": [
        "A) Did",
        "B) Has",
        "C) Does",
        "D) Do"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "_____ they arrive on time for the meeting yesterday?",
      "options": [
        "A) Do",
        "B) Did",
        "C) Does",
        "D) Have"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "_____ your parents visit you last week?",
      "options": [
        "A) Do",
        "B) Does",
        "C) Did",
        "D) Was"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Complete the short answer: 'Did you enjoy the trip?' -> 'Yes, I _____.'",
      "options": [
        "A) enjoy",
        "B) enjoyed",
        "C) do",
        "D) did"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Complete the short answer: 'Did he come to the office yesterday?' -> 'No, he _____.'",
      "options": [
        "A) didn't",
        "B) doesn't",
        "C) don't",
        "D) wasn't"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "_____ did you do yesterday afternoon?",
      "options": [
        "A) Where",
        "B) What",
        "C) When",
        "D) Who"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "_____ did she buy from the shop?",
      "options": [
        "A) Where",
        "B) Why",
        "C) What",
        "D) Who"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "_____ did you go for the holidays?",
      "options": [
        "A) What",
        "B) Who",
        "C) Which",
        "D) Where"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "_____ did they stay during their trip to Kochi?",
      "options": [
        "A) Where",
        "B) What",
        "C) Which",
        "D) Whom"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "_____ time did you arrive at the airport yesterday?",
      "options": [
        "A) Where",
        "B) What",
        "C) Who",
        "D) Whose"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "_____ did he leave the company last month?",
      "options": [
        "A) What",
        "B) Which",
        "C) Why",
        "D) Whom"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "_____ did you call me so late last night?",
      "options": [
        "A) What",
        "B) Which",
        "C) Whom",
        "D) Why"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "_____ did she resign from her job?",
      "options": [
        "A) Why",
        "B) What",
        "C) Which",
        "D) Whose"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "_____ helped you to finish the work yesterday?",
      "options": [
        "A) What",
        "B) Who",
        "C) Whom",
        "D) Which"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "_____ did you invite to your birthday celebration?",
      "options": [
        "A) What",
        "B) Which",
        "C) Whom",
        "D) Whose"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "_____ movie did you watch last night?",
      "options": [
        "A) Who",
        "B) Whom",
        "C) Where",
        "D) Which"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "_____ phone did you borrow yesterday?",
      "options": [
        "A) Whose",
        "B) Who",
        "C) Whom",
        "D) Which"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "_____ did you travel to Delhi—by train or by flight?",
      "options": [
        "A) What",
        "B) How",
        "C) Which",
        "D) Whom"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Identify the grammatically correct Simple Past question:",
      "options": [
        "A) Did you went there?",
        "B) Where did you went?",
        "C) Did you go there?",
        "D) Did she saw him?"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Identify the incorrect word in: 'She didn't went to the office.'",
      "options": [
        "A) to",
        "B) office",
        "C) didn't",
        "D) went"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Identify the incorrect word in: 'He didn't finished the project.'",
      "options": [
        "A) finished",
        "B) project",
        "C) didn't",
        "D) He"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Complete the negative past statement: 'I _____ understand that rule yesterday.'",
      "options": [
        "A) don't",
        "B) didn't",
        "C) not",
        "D) doesn't"
      ],
      "correctIndex": 1
    }
  ],
  "16": [
    {
      "id": 1,
      "question": "Which linking word is best to start a sequence of events in a story?",
      "options": [
        "A) Finally",
        "B) Suddenly",
        "C) First",
        "D) After that"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Fill in the blank to show an unexpected event: '_____, the electricity went out and the room became dark.'",
      "options": [
        "A) First",
        "B) Usually",
        "C) Rarely",
        "D) Suddenly"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Complete the ending of the story: 'We searched for the lost keys everywhere. _____, my brother found them under the sofa.'",
      "options": [
        "A) Finally",
        "B) First",
        "C) Always",
        "D) Yesterday"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Which sequence word shows what happened right after the first step?",
      "options": [
        "A) Finally",
        "B) Then",
        "C) Last year",
        "D) In conclusion"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Fill in the blank with the correct past verb: 'Last Sunday, we _____ an adventurous road trip to Wayanad.'",
      "options": [
        "A) take",
        "B) taken",
        "C) took",
        "D) takes"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Complete the story sentence: 'The bus broke down on the highway, but _____, a mechanic was nearby.'",
      "options": [
        "A) unfortunately",
        "B) slowly",
        "C) finally",
        "D) luckily"
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "What does the sequence phrase 'After that' show in a story?",
      "options": [
        "A) The next event following the previous one",
        "B) A habit every Sunday",
        "C) A future plan",
        "D) A daily schedule"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Choose the grammatically correct sentence describing a childhood memory:",
      "options": [
        "A) When I am a child, I visit my grandparents.",
        "B) When I was a child, I visited my grandparents every summer.",
        "C) When I was a child, I will visit my grandparents.",
        "D) When I was a child, I visiting my grandparents."
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Fill in the blank: 'First, I heard a strange noise outside. _____, I opened the front door to check.'",
      "options": [
        "A) Finally",
        "B) At last",
        "C) Then",
        "D) Never"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Which sentence correctly uses Simple Past to tell about an unexpected event?",
      "options": [
        "A) A cat suddenly jumps in front of my car yesterday.",
        "B) A cat suddenly jumping in front of my car.",
        "C) A cat suddenly has jump in front of my car.",
        "D) A cat suddenly jumped in front of my car."
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Complete the story: '_____ we missed the train, but luckily we caught the next one ten minutes later.'",
      "options": [
        "A) At first",
        "B) Finally",
        "C) Always",
        "D) Never"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Which word means 'a person you do not know' in 'A _____ helped me find my lost bag'?",
      "options": [
        "A) colleague",
        "B) stranger",
        "C) cousin",
        "D) classmate"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Fill in the blank: 'We walked for three hours in the forest. _____, we reached the waterfall safely.'",
      "options": [
        "A) Suddenly",
        "B) First",
        "C) Finally",
        "D) Tomorrow"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Complete the story sentence: 'While running in the rain, my friend _____ and dropped the umbrella.'",
      "options": [
        "A) slips",
        "B) slipping",
        "C) has slip",
        "D) slipped"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "What is the past tense (V2) of the irregular verb 'lose'?",
      "options": [
        "A) lost",
        "B) losed",
        "C) loosen",
        "D) losing"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Complete the sentence: 'Luckily, a kind shopkeeper _____ my wallet and returned it.'",
      "options": [
        "A) find",
        "B) found",
        "C) finds",
        "D) finding"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Which expression is commonly used to bring a short story to a close?",
      "options": [
        "A) Once upon a time",
        "B) First of all",
        "C) Finally",
        "D) Suddenly"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Fill in the blank: 'We packed our bags, locked the door, and _____ left for the airport.'",
      "options": [
        "A) usually",
        "B) rarely",
        "C) tomorrow",
        "D) finally"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Which question invites a friend to share a past travel story?",
      "options": [
        "A) What did you do on your holiday trip?",
        "B) What do you do tomorrow?",
        "C) What are you doing now?",
        "D) What will you do next year?"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Complete the story: 'The room was quiet, and _____ the lights went off.'",
      "options": [
        "A) always",
        "B) suddenly",
        "C) first",
        "D) politely"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Choose the correct Simple Past sentence describing a reunion:",
      "options": [
        "A) We meet our school teacher yesterday.",
        "B) We are meet our school teacher last week.",
        "C) We met our school teacher after ten years.",
        "D) We meeting our school teacher two days ago."
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Fill in the blank: 'First we bought the tickets, and _____ we went inside the cinema hall.'",
      "options": [
        "A) sudden",
        "B) at first",
        "C) never",
        "D) then"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Which sentence describes a funny past incident in correct Simple Past tense?",
      "options": [
        "A) One day during lunch break, my friend mistakenly drank salt water.",
        "B) One day my friend will drink salt water.",
        "C) One day my friend is drinking salt water yesterday.",
        "D) One day during lunch break, my friend mistakenly drink salt water."
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Fix the tense mistake: 'Suddenly I see a dog on the road yesterday.'",
      "options": [
        "A) Suddenly I seeing a dog on the road yesterday.",
        "B) Suddenly I saw a dog on the road yesterday.",
        "C) Suddenly I seen a dog on the road yesterday.",
        "D) Suddenly I sees a dog on the road yesterday."
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "What is a natural reaction when someone finishes telling you an exciting story?",
      "options": [
        "A) What is your name?",
        "B) I am going home tomorrow.",
        "C) It sounds unforgettable!",
        "D) Please do this work now."
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Identify the grammatical error in 'First he woke up, then he washes his face.'",
      "options": [
        "A) 'woke up' should be 'wake up'",
        "B) 'then' should be removed",
        "C) 'he' should be 'they'",
        "D) 'washes' should be 'washed'"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Complete the story opening: '_____ day, I went to the market and met an old friend.'",
      "options": [
        "A) One",
        "B) Finally",
        "C) Suddenly",
        "D) Luckily"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Choose the right connector for bad luck in a story: 'We reached the station early, but _____, the train was cancelled.'",
      "options": [
        "A) luckily",
        "B) unfortunately",
        "C) finally",
        "D) happily"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Fix the mistake: 'After that I am happy yesterday.'",
      "options": [
        "A) After that I were happy yesterday.",
        "B) After that I being happy yesterday.",
        "C) After that I was happy yesterday.",
        "D) After that I is happy yesterday."
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Which sentence tells a short sequence correctly in the past tense?",
      "options": [
        "A) First I call customer care, and after that they resolve.",
        "B) First I calling customer care, and then they resolving.",
        "C) First I have called, and after that they resolve.",
        "D) First I called customer care, and after that they resolved my issue."
      ],
      "correctIndex": 3
    }
  ],
  "17": [
    {
      "id": 1,
      "question": "What is the grammatical structure of the Past Continuous Tense?",
      "options": [
        "A) Subject + was/were + Verb-ing",
        "B) Subject + is/are + Verb-ing",
        "C) Subject + will be + Verb-ing",
        "D) Subject + has been + Verb-ing"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Which helping verb pairs with singular subjects (I, He, She, It) in the Past Continuous Tense?",
      "options": [
        "A) were",
        "B) was",
        "C) is",
        "D) are"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Which helping verb pairs with plural subjects (We, You, They) in the Past Continuous Tense?",
      "options": [
        "A) was",
        "B) are",
        "C) were",
        "D) have"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Fill in the blank: 'I _____ dinner when the doorbell rang.'",
      "options": [
        "A) were cooking",
        "B) am cooking",
        "C) cook",
        "D) was cooking"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Complete the sentence: 'While they _____ along the road, it started raining heavily.'",
      "options": [
        "A) were walking",
        "B) was walking",
        "C) are walking",
        "D) were walk"
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "Fill in the blank: 'What _____ you doing at 8 PM yesterday evening?'",
      "options": [
        "A) was",
        "B) were",
        "C) did",
        "D) are"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Complete the sentence: 'The students _____ quietly when the principal entered the classroom.'",
      "options": [
        "A) was studying",
        "B) is studying",
        "C) were studying",
        "D) were study"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Which linking word typically introduces an ongoing action happening at the same time in the past?",
      "options": [
        "A) Soon",
        "B) Yesterday",
        "C) Tomorrow",
        "D) While"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Fill in the blank: 'She _____ television when the power went out.'",
      "options": [
        "A) was watching",
        "B) were watching",
        "C) watched",
        "D) is watching"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Complete the question: '_____ he sleeping when you called him yesterday?'",
      "options": [
        "A) Were",
        "B) Was",
        "C) Did",
        "D) Is"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Choose the correct negative Past Continuous sentence:",
      "options": [
        "A) I were not listening to music at that time.",
        "B) I did not listening to music at that time.",
        "C) I was not listening to music at that time.",
        "D) I was not listen to music at that time."
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Fill in the blank: 'While my mother was cooking, my father _____ the newspaper.'",
      "options": [
        "A) were reading",
        "B) readed",
        "C) is reading",
        "D) was reading"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Complete the sentence: 'We _____ for the bus when the accident happened.'",
      "options": [
        "A) were waiting",
        "B) was waiting",
        "C) are waiting",
        "D) were wait"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Fill in the blank: 'The phone rang while I _____ a shower.'",
      "options": [
        "A) were taking",
        "B) was taking",
        "C) was take",
        "D) am taking"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Choose the grammatically correct Past Continuous question:",
      "options": [
        "A) What were she doing when you saw her?",
        "B) What did she doing when you saw her?",
        "C) What was she doing when you saw her?",
        "D) What is she doing yesterday?"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Complete the sentence: 'My laptop battery died while I _____ the office report.'",
      "options": [
        "A) were writing",
        "B) was write",
        "C) is writing",
        "D) was writing"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Fill in the blank: 'They _____ football on the ground when it suddenly began to rain.'",
      "options": [
        "A) were playing",
        "B) was playing",
        "C) are playing",
        "D) were play"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Which sentence correctly describes an interrupted past action?",
      "options": [
        "A) I drove to the supermarket when my tyre was puncturing.",
        "B) I was driving to the supermarket when my tyre punctured.",
        "C) I driving to the supermarket when my tyre puncture.",
        "D) I was drive to the supermarket when my tyre punctured."
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Fill in the blank: 'Why _____ you laughing during the team meeting yesterday?'",
      "options": [
        "A) was",
        "B) did",
        "C) were",
        "D) are"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Complete the sentence: 'The baby _____ peacefully until the loud thunder woke him up.'",
      "options": [
        "A) were sleeping",
        "B) was sleep",
        "C) is sleeping",
        "D) was sleeping"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Choose the correct option: 'At 10 AM yesterday, the manager _____ an important presentation.'",
      "options": [
        "A) was delivering",
        "B) were delivering",
        "C) was deliver",
        "D) is delivering"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Fill in the blank: 'While we _____ in the traffic jam, my friend called me.'",
      "options": [
        "A) was sitting",
        "B) were sitting",
        "C) were sit",
        "D) are sitting"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Complete the sentence: 'He burnt his finger while he _____ water for tea.'",
      "options": [
        "A) were boiling",
        "B) was boil",
        "C) was boiling",
        "D) is boiling"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Identify the grammatical error in: 'They was travelling on the train when they lost their luggage.'",
      "options": [
        "A) 'travelling' should be 'travel'",
        "B) 'lost' should be 'lose'",
        "C) 'on' should be 'at'",
        "D) 'was' should be 'were'"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Complete the conversation: 'What were you doing when I called you?' -> 'I _____ my bike.'",
      "options": [
        "A) was repairing",
        "B) were repairing",
        "C) was repair",
        "D) am repairing"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Fill in the blank: 'While the teacher was speaking, two students _____ notes quietly.'",
      "options": [
        "A) was passing",
        "B) were passing",
        "C) were pass",
        "D) are passing"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Choose the correct interrupted-action sentence with 'when':",
      "options": [
        "A) We had lunch when the guests were arriving.",
        "B) We are having lunch when the guests arrived.",
        "C) We were having lunch when the guests arrived.",
        "D) We were have lunch when the guests arrived."
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Fill in the blank: 'She slipped and dropped her phone while she _____ across the wet floor.'",
      "options": [
        "A) were running",
        "B) was run",
        "C) is running",
        "D) was running"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Complete the sentence: 'The security guard _____ at the gate when the delivery van arrived.'",
      "options": [
        "A) was standing",
        "B) were standing",
        "C) was stand",
        "D) is standing"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Which sentence correctly uses Past Continuous for two simultaneous past actions?",
      "options": [
        "A) Last night, my sister was do her homework while I was read a novel.",
        "B) Last night, my sister was doing her homework while I was reading a novel.",
        "C) Last night, my sister did do her homework while I am reading a novel.",
        "D) Last night, my sister were doing her homework while I was reading."
      ],
      "correctIndex": 1
    }
  ],
  "18": [
    {
      "id": 1,
      "question": "I _____ my graduation successfully.",
      "options": [
        "A) completion",
        "B) has completed",
        "C) have completed",
        "D) completes"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "I _____ as a teacher in several schools during my career.",
      "options": [
        "A) has worked",
        "B) working",
        "C) works",
        "D) have worked"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "She _____ her intensive nursing course.",
      "options": [
        "A) has completed",
        "B) have completed",
        "C) complete",
        "D) completing"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "He _____ in Dubai since 2020.",
      "options": [
        "A) have worked",
        "B) has worked",
        "C) working",
        "D) have working"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "My brother _____ Arabic at a well-known institute.",
      "options": [
        "A) have learned",
        "B) learning",
        "C) has learned",
        "D) have learn"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "My father _____ a new business in our hometown.",
      "options": [
        "A) have started",
        "B) starting",
        "C) have start",
        "D) has started"
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Have you _____ worked abroad in your career?",
      "options": [
        "A) ever",
        "B) never",
        "C) yet",
        "D) since"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "I have _____ travelled by flight in my life so far.",
      "options": [
        "A) ever",
        "B) never",
        "C) already",
        "D) recently"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "So far, I have _____ many new practical skills.",
      "options": [
        "A) learn",
        "B) learning",
        "C) learned",
        "D) learns"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "I have _____ completed my comprehensive diploma.",
      "options": [
        "A) yet",
        "B) since",
        "C) ever",
        "D) already"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "I have _____ started learning English with a coach.",
      "options": [
        "A) recently",
        "B) yet",
        "C) ever",
        "D) ago"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Correct the mistake: 'I have went to Dubai.'",
      "options": [
        "A) I have go to Dubai.",
        "B) I have gone to Dubai.",
        "C) I have going to Dubai.",
        "D) I am went to Dubai."
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Correct this error: 'She have completed the course.'",
      "options": [
        "A) She completing the course.",
        "B) She has complete the course.",
        "C) She has completed the course.",
        "D) She have complete the course."
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Fix the verb mistake: 'I have saw that movie.'",
      "options": [
        "A) I have see that movie.",
        "B) I sawed that movie.",
        "C) I am saw that movie.",
        "D) I have seen that movie."
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Fix this verb mistake: 'He has wrote a book.'",
      "options": [
        "A) He has written a book.",
        "B) He has write a book.",
        "C) He has writing a book.",
        "D) He has writed a book."
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Correct this time-expression mistake: 'I have completed my degree yesterday.'",
      "options": [
        "A) I have complete my degree yesterday.",
        "B) I completed my degree yesterday.",
        "C) I completing my degree yesterday.",
        "D) I has completed my degree yesterday."
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "What is the past participle (V3) form of 'go'?",
      "options": [
        "A) went",
        "B) going",
        "C) gone",
        "D) goes"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "What is the past participle (V3) form of 'see'?",
      "options": [
        "A) saw",
        "B) seeing",
        "C) sees",
        "D) seen"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Complete the confident reflection: 'I am _____ of my personal and career journey.'",
      "options": [
        "A) proud",
        "B) career",
        "C) certificate",
        "D) experience"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Which word means 'something great you have accomplished through effort'?",
      "options": [
        "A) Mistake",
        "B) Achievement",
        "C) Complaint",
        "D) Delay"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Which word means 'trust in your own abilities to succeed or speak well'?",
      "options": [
        "A) Hesitation",
        "B) Training",
        "C) Confidence",
        "D) Promotion"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Complete the sentence: 'I have never _____ up on my goals.'",
      "options": [
        "A) give",
        "B) gave",
        "C) giving",
        "D) given"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Complete the life-goal statement: 'I have _____ wanted to start my own business.'",
      "options": [
        "A) always",
        "B) yesterday",
        "C) last week",
        "D) ago"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Select the correct Present Perfect formula for 'He / She / It':",
      "options": [
        "A) Subject + have + V3",
        "B) Subject + has + V3",
        "C) Subject + am + V3",
        "D) Subject + had + V1"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Complete the interview answer: 'What have you learned from your career?' -> 'I have _____ communication and teamwork.'",
      "options": [
        "A) learn",
        "B) learning",
        "C) learned",
        "D) learns"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Complete the sentence using the journey phrase meaning 'until now': '_____, I have completed three training certificates.'",
      "options": [
        "A) Tomorrow",
        "B) Yesterday",
        "C) Next year",
        "D) So far"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Fill in the blank: 'I have gained _____ work experience during the last two years.'",
      "options": [
        "A) valuable",
        "B) promote",
        "C) achieve",
        "D) succeed"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Complete the sentence: 'I have _____ worked in a foreign country, but I hope to travel soon.'",
      "options": [
        "A) ever",
        "B) never",
        "C) already",
        "D) yet"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "How do you state your career experience in an interview using Present Perfect?",
      "options": [
        "A) So far, I gained five years experience in sales.",
        "B) So far, I am gaining five years of experience yesterday.",
        "C) So far, I have gained five years of experience in sales.",
        "D) So far, I have gain five years experience."
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Fill in the blank: 'Have you _____ visited a foreign country?'",
      "options": [
        "A) never",
        "B) yet",
        "C) so far",
        "D) ever"
      ],
      "correctIndex": 3
    }
  ],
  "19": [
    {
      "id": 1,
      "question": "Have you finished your work _____?",
      "options": [
        "A) yet",
        "B) already",
        "C) just",
        "D) still"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "She has _____ left the office.",
      "options": [
        "A) yet",
        "B) already",
        "C) still",
        "D) ago"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "I _____ haven't completed the project.",
      "options": [
        "A) already",
        "B) yet",
        "C) still",
        "D) just"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "We have _____ reached home a moment ago.",
      "options": [
        "A) yet",
        "B) still",
        "C) tomorrow",
        "D) just"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "They haven't replied _____.",
      "options": [
        "A) yet",
        "B) already",
        "C) just",
        "D) recently"
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "I have _____ joined this company.",
      "options": [
        "A) yet",
        "B) recently",
        "C) still",
        "D) yesterday"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "My manager has just _____ the report.",
      "options": [
        "A) approve",
        "B) approving",
        "C) approved",
        "D) approves"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "We have already _____ the tickets.",
      "options": [
        "A) book",
        "B) booking",
        "C) books",
        "D) booked"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "She _____ hasn't called me back.",
      "options": [
        "A) still",
        "B) yet",
        "C) already",
        "D) just"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "What is the formula for the Present Perfect Tense?",
      "options": [
        "A) Subject + will + V1",
        "B) Subject + have/has + V3",
        "C) Subject + will be + V-ing",
        "D) Subject + V2"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Identify the grammatically correct Present Perfect sentence:",
      "options": [
        "A) I have just went home.",
        "B) I have already finished yesterday.",
        "C) I have just gone home.",
        "D) She has already finish."
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Correct the mistake: 'She has already finish.'",
      "options": [
        "A) She has already finishing.",
        "B) She has already finished yesterday.",
        "C) She is already finish.",
        "D) She has already finished."
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Choose the standard Present Perfect negative sentence with 'yet':",
      "options": [
        "A) I haven't completed it yet.",
        "B) I have not complete it yet.",
        "C) I not completed it yet.",
        "D) I don't completed it yet."
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Where is 'yet' mainly used in Present Perfect sentences?",
      "options": [
        "A) Positive completed statements",
        "B) Questions and negative sentences",
        "C) Future predictions",
        "D) Everyday commands"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "I have already _____ the email.",
      "options": [
        "A) send",
        "B) sending",
        "C) sent",
        "D) sends"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Have you booked your flight ticket _____?",
      "options": [
        "A) just",
        "B) still",
        "C) recently",
        "D) yet"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "He has recently _____ English.",
      "options": [
        "A) learned",
        "B) learn",
        "C) learning",
        "D) learns"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Which adverb fits a completed positive action before the expected time: 'Don't worry, I have _____ paid the bill.'?",
      "options": [
        "A) yet",
        "B) already",
        "C) still",
        "D) ever"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Which adverb describes an event that happened in the near past: 'We have _____ updated the website.'?",
      "options": [
        "A) yet",
        "B) still",
        "C) recently",
        "D) tomorrow"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Which adverb emphasises an ongoing delay before 'hasn't' or 'haven't'?",
      "options": [
        "A) already",
        "B) just",
        "C) yesterday",
        "D) still"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Which adverb shows an action happened only a few seconds or minutes ago: 'She has _____ arrived.'?",
      "options": [
        "A) just",
        "B) yet",
        "C) still",
        "D) ago"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Why is 'Have you finished today's work yesterday?' incorrect?",
      "options": [
        "A) 'finished' should be 'finish'",
        "B) Present Perfect ('Have you...') cannot be paired with 'yesterday'",
        "C) 'Have' should be 'Has'",
        "D) 'work' should be plural"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Complete the sentence: 'We have recently _____ this new project.'",
      "options": [
        "A) start",
        "B) starting",
        "C) started",
        "D) starts"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "I haven't _____ him yet.",
      "options": [
        "A) call",
        "B) calling",
        "C) calls",
        "D) called"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "What is the natural short reply when someone asks 'Have you finished the report?' and you are still working on it?",
      "options": [
        "A) Not yet.",
        "B) Already yet.",
        "C) Yes, still.",
        "D) Just never."
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "If someone asks 'Did you send the email?' and you finished it right away, what natural expression means it is completed?",
      "options": [
        "A) Not yet.",
        "B) Yes, that's done.",
        "C) Still waiting.",
        "D) I will yesterday."
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Complete the work status update: 'I sent the message an hour ago, and now I'm _____ for the reply.'",
      "options": [
        "A) wait",
        "B) waited",
        "C) waiting",
        "D) waits"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Choose the correct past participle (V3) form of 'submit':",
      "options": [
        "A) submit",
        "B) submitting",
        "C) submits",
        "D) submitted"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Complete the sentence: 'She has _____ joined our team as a senior project manager.'",
      "options": [
        "A) recently",
        "B) yet",
        "C) still",
        "D) ago"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Fill in the blank: 'Have you received the client's confirmation email _____?'",
      "options": [
        "A) already",
        "B) yet",
        "C) still",
        "D) just"
      ],
      "correctIndex": 1
    }
  ],
  "20": [
    {
      "id": 1,
      "question": "She _____ become a doctor.",
      "options": [
        "A) am going to",
        "B) are going to",
        "C) is going to",
        "D) going to"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "We _____ open a new office next month.",
      "options": [
        "A) am going to",
        "B) is going to",
        "C) going to",
        "D) are going to"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "He is going to _____ a new bike.",
      "options": [
        "A) buy",
        "B) bought",
        "C) buying",
        "D) buys"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "I am going to _____ my friend tomorrow.",
      "options": [
        "A) met",
        "B) meet",
        "C) meeting",
        "D) meets"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "They are going to _____ a new house next year.",
      "options": [
        "A) built",
        "B) building",
        "C) build",
        "D) builds"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Which future time expression means 'on the day right after today'?",
      "options": [
        "A) Next year",
        "B) Yesterday",
        "C) Last week",
        "D) Tomorrow"
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Complete the mid-term plan: 'We are going to launch our new branch _____.'",
      "options": [
        "A) next month",
        "B) yesterday",
        "C) two days ago",
        "D) last night"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "I am going to _____ my English speaking skills.",
      "options": [
        "A) improved",
        "B) improve",
        "C) improving",
        "D) improves"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "We are going to _____ a new project soon.",
      "options": [
        "A) launched",
        "B) launching",
        "C) launch",
        "D) launches"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "She is going to _____ abroad next year.",
      "options": [
        "A) studied",
        "B) studying",
        "C) studies",
        "D) study"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "They are going to _____ their anniversary tomorrow.",
      "options": [
        "A) celebrate",
        "B) celebrated",
        "C) celebrating",
        "D) celebrates"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Identify the correct 'be going to' formula for 'You / We / They':",
      "options": [
        "A) Subject + am going to + V1",
        "B) Subject + are going to + V1",
        "C) Subject + is going to + V1",
        "D) Subject + going to + V1"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "What is missing in 'I going to start a business'?",
      "options": [
        "A) 'start' should be 'started'",
        "B) 'business' should be plural",
        "C) The helping verb 'am' is missing before 'going to'",
        "D) 'I' should be 'My'"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Identify the mistake in 'She are going to study.'",
      "options": [
        "A) 'study' should be 'studying'",
        "B) 'going' should be 'go'",
        "C) 'She' should be 'They'",
        "D) 'are' should be 'is'"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Correct the sentence: 'We is going to travel.'",
      "options": [
        "A) We are going to travel.",
        "B) We am going to travel.",
        "C) We going to travel.",
        "D) We will going to travel."
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Correct the sentence: 'I am going to starts a business.'",
      "options": [
        "A) I am going to started a business.",
        "B) I am going to start a business.",
        "C) I going to start a business.",
        "D) I am go to start a business."
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Complete the future plan opener: 'My _____ is to start my own company next year.'",
      "options": [
        "A) meeting",
        "B) travel",
        "C) plan",
        "D) improve"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Choose the correct sentence to state a long-term ambition:",
      "options": [
        "A) My goal are to speak English fluently.",
        "B) My goal is to speaking English fluently.",
        "C) My goal be speak English fluently.",
        "D) My goal is to speak English fluently."
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Complete the excited future expression: 'I _____ wait to visit Bangalore next month!'",
      "options": [
        "A) can't",
        "B) am not",
        "C) don't",
        "D) didn't"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Which word means 'a person's long-term professional work or occupation path'?",
      "options": [
        "A) Vacation",
        "B) Career",
        "C) Mistake",
        "D) Hobby"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Which word means 'a big personal wish or ambition you hope to achieve in the future'?",
      "options": [
        "A) Deadline",
        "B) Schedule",
        "C) Dream",
        "D) Receipt"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Which word means 'achieving your goals or positive results'?",
      "options": [
        "A) Failure",
        "B) Delay",
        "C) Problem",
        "D) Success"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Complete the future plan: 'She is going to _____ an international conference next month.'",
      "options": [
        "A) attend",
        "B) attended",
        "C) attending",
        "D) attends"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "He is going to _____ for a new job.",
      "options": [
        "A) applied",
        "B) apply",
        "C) applying",
        "D) applies"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "I am going to _____ more money this year.",
      "options": [
        "A) saved",
        "B) saving",
        "C) save",
        "D) saves"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Which time word means 'in a short time from now'?",
      "options": [
        "A) Yesterday",
        "B) Ago",
        "C) Last year",
        "D) Soon"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Fix the error in 'He going to buy a car.'",
      "options": [
        "A) He is going to buy a car.",
        "B) He are going to buy a car.",
        "C) He going to buys a car.",
        "D) He am going to buy a car."
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Fill in the blank: 'I am _____ start preparing for my examination next month.'",
      "options": [
        "A) go to",
        "B) going to",
        "C) will to",
        "D) went to"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "How do you describe a planned family trip next weekend?",
      "options": [
        "A) We is going to visit our grandparents next weekend.",
        "B) We are go to visit our grandparents.",
        "C) We are going to visit our grandparents next weekend.",
        "D) We going to visit our grandparents."
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Complete the question: 'What are you _____ do after completing this course?'",
      "options": [
        "A) go to",
        "B) will",
        "C) gone to",
        "D) going to"
      ],
      "correctIndex": 3
    }
  ],
  "21": [
    {
      "id": 1,
      "question": "Don't worry. Everything _____ be okay.",
      "options": [
        "A) will",
        "B) is",
        "C) am",
        "D) will to"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Complete the promise: 'I _____ you tonight as soon as I reach home.'",
      "options": [
        "A) will to call",
        "B) will call",
        "C) am will call",
        "D) will calling"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Complete the prediction: 'She has studied very hard, so she _____ the exam.'",
      "options": [
        "A) will to pass",
        "B) will passed",
        "C) will pass",
        "D) am will pass"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "We _____ finish the project on time.",
      "options": [
        "A) will to",
        "B) will went",
        "C) are will",
        "D) will"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Complete the offer to help: 'Please don't carry that heavy box alone; I _____ you.'",
      "options": [
        "A) will help",
        "B) will to help",
        "C) am going help",
        "D) will helping"
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "I _____ forget your kindness.",
      "options": [
        "A) will not to",
        "B) won't",
        "C) don't will",
        "D) am not will"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "I think it _____ rain today.",
      "options": [
        "A) is going",
        "B) to",
        "C) will",
        "D) will to"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Complete the instant decision: 'I'm thirsty. I_____ buy some water.'",
      "options": [
        "A) will to",
        "B) am going",
        "C) will buying",
        "D) 'll"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Choose the instant decision when the doorbell rings: 'Wait here, I _____ open the door.'",
      "options": [
        "A) 'll",
        "B) will to",
        "C) am will",
        "D) will opening"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Identify the correct formula for future predictions and promises with 'will':",
      "options": [
        "A) Subject + will + V2",
        "B) Subject + will + V1 (base verb)",
        "C) Subject + will + Verb-ing",
        "D) Subject + will to + V1"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Identify the mistake in: 'I will goes tomorrow.'",
      "options": [
        "A) 'I' should be 'He'",
        "B) 'will' should be removed",
        "C) 'goes' should be the base verb 'go'",
        "D) 'tomorrow' should be 'yesterday'"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Identify the mistake in: 'She will studies hard.'",
      "options": [
        "A) 'hard' should be 'hardly'",
        "B) 'will' should be 'wills'",
        "C) 'She' should be 'They'",
        "D) 'studies' should be the base verb 'study'"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Correct the sentence: 'He will to call you.'",
      "options": [
        "A) He will call you.",
        "B) He will calling you.",
        "C) He will calls you.",
        "D) He is will call you."
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Correct the sentence: 'We will went there.'",
      "options": [
        "A) We will going there.",
        "B) We will go there.",
        "C) We are will go there.",
        "D) We will gone there."
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Which reassuring phrase asks someone to have confidence in your promise?",
      "options": [
        "A) Forget me.",
        "B) Never mind.",
        "C) Trust me.",
        "D) Go away."
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Fix the error in 'I will helping you with the presentation.'",
      "options": [
        "A) I will helps you with the presentation.",
        "B) I will to help you with the presentation.",
        "C) I will helped you with the presentation.",
        "D) I will help you with the presentation."
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Which phrase means 'I will handle this responsibility for you'?",
      "options": [
        "A) I'll take care of it.",
        "B) I will forgot it.",
        "C) Leave me alone.",
        "D) I won't do it."
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "When someone worries about a difficult task and you want to handle it for them, what can you say?",
      "options": [
        "A) Do it yourself.",
        "B) Leave it to me.",
        "C) I don't know.",
        "D) Wait yesterday."
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Which word means 'a firm assurance that you will definitely do something'?",
      "options": [
        "A) Mistake",
        "B) Delay",
        "C) Promise",
        "D) Question"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Which verb means 'to say what you think will happen in the future'?",
      "options": [
        "A) Forget",
        "B) Refuse",
        "C) Cancel",
        "D) Predict"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Which verb completes the encouraging prediction: 'I _____ you will get the job!'?",
      "options": [
        "A) believe",
        "B) believes",
        "C) believing",
        "D) to believe"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Complete the determined statement: 'English takes practice, so I _____ give up.'",
      "options": [
        "A) am not",
        "B) won't",
        "C) doesn't",
        "D) didn't to"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Complete the supportive future sentence: 'Our team _____ support us during the presentation.'",
      "options": [
        "A) will to",
        "B) wills",
        "C) will",
        "D) will supporting"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Complete the prediction: 'I think you will _____.'",
      "options": [
        "A) success",
        "B) succeeding",
        "C) successful",
        "D) succeed"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Which sentence shows an instant decision made at the moment of speaking?",
      "options": [
        "A) I'm thirsty. I'll buy some water.",
        "B) I have lived here for five years.",
        "C) I went to school yesterday.",
        "D) I was studying at 8 PM."
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "He will _____ a doctor one day.",
      "options": [
        "A) became",
        "B) become",
        "C) becoming",
        "D) becomes"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Complete the reassuring response: 'I'm worried about tomorrow's interview.' -> 'Don't worry. _____.'",
      "options": [
        "A) You failed yesterday.",
        "B) Everything went bad.",
        "C) Everything will be fine.",
        "D) I won't help."
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "How do you make a sincere promise to help a friend tomorrow?",
      "options": [
        "A) I promise I will helping you tomorrow.",
        "B) I promise I am will help you.",
        "C) I promise I will to help you.",
        "D) I promise I will help you with your project tomorrow."
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Fill in the blank: 'Don't worry, I _____ tell your secret to anyone.'",
      "options": [
        "A) won't",
        "B) will to",
        "C) am not",
        "D) don't will"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Complete the weather prediction: 'Looking at those dark clouds, I think it _____ rain this evening.'",
      "options": [
        "A) is will",
        "B) will",
        "C) will to",
        "D) won't to"
      ],
      "correctIndex": 1
    }
  ],
  "22": [
    {
      "id": 1,
      "question": "Choose the grammatically correct Future Continuous sentence:",
      "options": [
        "A) At this time tomorrow, I will study for my exam.",
        "B) At this time tomorrow, I will studying for my exam.",
        "C) At this time tomorrow, I will be studying for my exam.",
        "D) At this time tomorrow, I studied for my exam."
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "What is the negative structure of the Future Continuous Tense?",
      "options": [
        "A) Subject + will be not + Verb-ing",
        "B) Subject + not will be + Verb-ing",
        "C) Subject + will be no + Verb-ing",
        "D) Subject + will not (won't) + be + Verb-ing"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Complete the negative Future Continuous sentence: 'She _____ the meeting tomorrow afternoon.'",
      "options": [
        "A) won't be attending",
        "B) won't attending",
        "C) won't be attend",
        "D) isn't be attending"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Choose the correct helper to start the question: '_____ you be travelling to Dubai next week?'",
      "options": [
        "A) Do",
        "B) Will",
        "C) Are",
        "D) Have"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Identify the INCORRECT Future Continuous sentence:",
      "options": [
        "A) He will be working tomorrow morning.",
        "B) They will be playing football tomorrow evening.",
        "C) I will studying tomorrow.",
        "D) We will be going there next week."
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Correct the sentence: 'She will be study.'",
      "options": [
        "A) She will studying.",
        "B) She will be studies.",
        "C) She will studied.",
        "D) She will be studying."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Fill in the blank: 'At this time tomorrow, we _____ to Delhi.'",
      "options": [
        "A) will be flying",
        "B) will fly be",
        "C) will flying",
        "D) are fly"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Complete the WH-question: 'What _____ you be doing tomorrow morning?'",
      "options": [
        "A) do",
        "B) will",
        "C) are",
        "D) have"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Choose the correct short reply to 'Will you be studying tonight?'",
      "options": [
        "A) Yes, I am.",
        "B) Yes, I do.",
        "C) Yes, I will.",
        "D) Yes, I be."
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Fill in the blank: 'Which project _____ she be working on next week?'",
      "options": [
        "A) does",
        "B) is",
        "C) has",
        "D) will"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Choose the correct Future Continuous sentence for next week's journey:",
      "options": [
        "A) We will be travelling next week.",
        "B) We will travelling next week.",
        "C) We will be travel next week.",
        "D) We are be travelling next week."
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Complete the Future Continuous time opener: '_____ tomorrow, I'll be presenting our report.'",
      "options": [
        "A) Since yesterday",
        "B) At this time",
        "C) Two days ago",
        "D) Last night"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Complete the sentence: 'My father _____ to work at 8 AM tomorrow.'",
      "options": [
        "A) will drive be",
        "B) will driving",
        "C) will be driving",
        "D) is be driving"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Choose the grammatically correct negative Future Continuous sentence:",
      "options": [
        "A) I won't working tomorrow.",
        "B) I will be not working tomorrow.",
        "C) I not will be working tomorrow.",
        "D) I won't be working tomorrow."
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Fill in the blank to ask about ownership: '_____ car will you be driving tomorrow?'",
      "options": [
        "A) Whose",
        "B) Who",
        "C) Whom",
        "D) Which one"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Fill in the blank: 'Where _____ they be staying during the vacation?'",
      "options": [
        "A) are",
        "B) will",
        "C) do",
        "D) have"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "What is the correct Yes/No question structure in the Future Continuous Tense?",
      "options": [
        "A) Will + Subject + Verb-ing?",
        "B) Be + Subject + will + Verb-ing?",
        "C) Will + Subject + be + Verb-ing?",
        "D) Subject + will + be + Verb-ing?"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Choose the correct option: 'This time next week, we _____ our success.'",
      "options": [
        "A) will celebrating",
        "B) will be celebrate",
        "C) celebrating",
        "D) will be celebrating"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Fill in the blank: 'Who _____ teaching the morning class tomorrow?'",
      "options": [
        "A) will be",
        "B) will",
        "C) is be",
        "D) was be"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Complete the sentence: 'The students _____ English at this time tomorrow.'",
      "options": [
        "A) will learn be",
        "B) will be learning",
        "C) learning",
        "D) will be learn"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Which word means 'a planned timetable of meetings and activities'?",
      "options": [
        "A) Journey",
        "B) Vacation",
        "C) Schedule",
        "D) Assignment"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Choose the correct preposition: 'I won't be using my phone _____ class tomorrow.'",
      "options": [
        "A) for",
        "B) since",
        "C) ago",
        "D) during"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Correct the error: 'They will be travel.'",
      "options": [
        "A) They will be travelling.",
        "B) They will travelling.",
        "C) They will be travelled.",
        "D) They are will travel."
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Complete the question: 'How _____ you be preparing for the presentation tomorrow?'",
      "options": [
        "A) are",
        "B) will",
        "C) do",
        "D) were"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Fill in the blank: 'Whom _____ she be calling later this evening?'",
      "options": [
        "A) is",
        "B) does",
        "C) will",
        "D) has"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Which sentence describes an action that will be in progress at a specific time tomorrow?",
      "options": [
        "A) I studied yesterday.",
        "B) I am a teacher.",
        "C) I have finished my homework.",
        "D) I will be writing my exam at 10 AM tomorrow."
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Choose the correct short negative reply to 'Will she be attending the meeting?'",
      "options": [
        "A) No, she won't.",
        "B) No, she doesn't.",
        "C) No, she isn't.",
        "D) No, she hasn't."
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Complete the negative sentence: 'My brother _____ joining us tomorrow.'",
      "options": [
        "A) won't",
        "B) won't be",
        "C) not will be",
        "D) doesn't be"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Choose the grammatically correct sentence: 'At this time tomorrow, I _____ my slides for the conference.'",
      "options": [
        "A) will preparing",
        "B) will be prepare",
        "C) will be preparing",
        "D) am be preparing"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Fill in the blank: 'Why _____ you be working late tomorrow night?'",
      "options": [
        "A) are",
        "B) do",
        "C) did",
        "D) will"
      ],
      "correctIndex": 3
    }
  ],
  "23": [
    {
      "id": 1,
      "question": "What is the grammatical structure of the Present Perfect Continuous Tense?",
      "options": [
        "A) Subject + have/has been + Verb-ing",
        "B) Subject + has/have + Verb-ing",
        "C) Subject + had been + V1",
        "D) Subject + is/are + Verb-ing"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "Choose the correct Present Perfect Continuous form: 'I _____ English for six months.'",
      "options": [
        "A) has been learning",
        "B) have been learning",
        "C) have learning",
        "D) has learning"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "Fill in the blank: 'She has been working here _____ 2023.'",
      "options": [
        "A) for",
        "B) from",
        "C) since",
        "D) during"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Fill in the blank: 'We have been waiting _____ an hour.'",
      "options": [
        "A) since",
        "B) from",
        "C) by",
        "D) for"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "When do we use 'for' in the Present Perfect Continuous Tense?",
      "options": [
        "A) To show a duration or length of time",
        "B) To show an exact starting point",
        "C) To show a future event",
        "D) To show a one-time past event"
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "When do we use 'since' in the Present Perfect Continuous Tense?",
      "options": [
        "A) To show a duration of time",
        "B) To show the starting point in time when an action began",
        "C) To show daily frequency",
        "D) To ask about prices"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Which time phrase requires 'since' rather than 'for'?",
      "options": [
        "A) two hours",
        "B) three days",
        "C) Monday",
        "D) ten years"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Which time phrase requires 'for' rather than 'since'?",
      "options": [
        "A) 8 AM",
        "B) January",
        "C) 2024",
        "D) six months"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Choose the correct negative form: 'She _____ coming to class regularly.'",
      "options": [
        "A) hasn't been",
        "B) haven't been",
        "C) don't been",
        "D) isn't been"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Complete the question: '_____ you been learning English for long?'",
      "options": [
        "A) Has",
        "B) Have",
        "C) Do",
        "D) Are"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Choose the correct short answer: 'Has she been working here since January?' -> 'Yes, _____.'",
      "options": [
        "A) she is",
        "B) she does",
        "C) she has",
        "D) she will"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Identify the INCORRECT Present Perfect Continuous sentence:",
      "options": [
        "A) I have been learning English for six months.",
        "B) She has been working here since Monday.",
        "C) We have been waiting for an hour.",
        "D) I have been studying since two years."
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Correct the sentence: 'He has been living for 2022.'",
      "options": [
        "A) He has been living since 2022.",
        "B) He lives for 2022.",
        "C) He has living since 2022.",
        "D) He has been live since 2022."
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Complete the question: 'What _____ you been doing since morning?'",
      "options": [
        "A) has",
        "B) have",
        "C) do",
        "D) are"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Fill in the blank: 'Since when _____ she been working here?'",
      "options": [
        "A) have",
        "B) is",
        "C) has",
        "D) was"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Fill in the blank: 'Which project _____ he been handling?'",
      "options": [
        "A) have",
        "B) is",
        "C) does",
        "D) has"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Choose the grammatically correct Present Perfect Continuous sentence:",
      "options": [
        "A) I have been learning English for six months.",
        "B) I have been learn English for six months.",
        "C) I have learning English for six months.",
        "D) I am learning English since six months."
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Fill in the blank: 'He _____ reading this book since Monday.'",
      "options": [
        "A) have been",
        "B) has been",
        "C) is been",
        "D) was been"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Choose the correct verb form: 'My English has been _____ day by day.'",
      "options": [
        "A) improve",
        "B) improved",
        "C) improving",
        "D) improves"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Fill in the blank: '_____ laptop has she been using this week?'",
      "options": [
        "A) Who",
        "B) Whom",
        "C) Where",
        "D) Whose"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Complete the sentence: 'We _____ for the exam since last month.'",
      "options": [
        "A) have been preparing",
        "B) has been preparing",
        "C) have prepare",
        "D) are prepare"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Fill in the blank: 'They _____ living in Kochi for five years.'",
      "options": [
        "A) has been",
        "B) have been",
        "C) having been",
        "D) are been"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Choose the correct negative form: 'I _____ sleeping well recently.'",
      "options": [
        "A) hasn't been",
        "B) not have been",
        "C) haven't been",
        "D) am not been"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Complete the WH-question: 'Why _____ you been working late every night?'",
      "options": [
        "A) has",
        "B) are",
        "C) do",
        "D) have"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Which word means 'continuing to practice regularly and steadily without stopping'?",
      "options": [
        "A) Consistency",
        "B) Accident",
        "C) Complaint",
        "D) Silence"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Correct the mistake: 'We have been waited for an hour.'",
      "options": [
        "A) We have waiting for an hour.",
        "B) We have been waiting for an hour.",
        "C) We have wait for an hour.",
        "D) We are waited for an hour."
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Fill in the blank: 'How _____ you been preparing for the interview?'",
      "options": [
        "A) has",
        "B) do",
        "C) have",
        "D) are"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Choose the correct preposition: 'I have been working _____ my goals.'",
      "options": [
        "A) since",
        "B) into",
        "C) from",
        "D) towards"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Fill in the blank: 'She hasn't been _____ my calls.'",
      "options": [
        "A) answering",
        "B) answer",
        "C) answered",
        "D) answers"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Complete the sentence: 'She has been practising yoga every morning _____ three years.'",
      "options": [
        "A) since",
        "B) for",
        "C) from",
        "D) during"
      ],
      "correctIndex": 1
    }
  ],
  "24": [
    {
      "id": 1,
      "question": "Which is the most polite way to ask a shopkeeper to show you a shirt?",
      "options": [
        "A) Give me this shirt.",
        "B) Show shirt now.",
        "C) Could you please show me this shirt?",
        "D) I want this shirt instantly."
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "How should you politely ask for the price of an item?",
      "options": [
        "A) What price?",
        "B) Give price list.",
        "C) Tell money.",
        "D) How much does this cost?"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "If an item costs more than your budget, what natural sentence can you say?",
      "options": [
        "A) This is too expensive.",
        "B) Price bad.",
        "C) Low price give.",
        "D) Give free."
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "How do you politely ask for a price reduction in a store?",
      "options": [
        "A) I want discount.",
        "B) Can you give me a discount?",
        "C) Cut the price down.",
        "D) Less money please."
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "What do you say when you want to test if clothes fit you in the fitting room?",
      "options": [
        "A) Can I wear this home?",
        "B) Can I test this size?",
        "C) Can I try this on?",
        "D) Can I dress it?"
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Which sentence naturally states what you are searching for in a store?",
      "options": [
        "A) I look sports shoes.",
        "B) I searching sports shoes.",
        "C) I am look sports shoes.",
        "D) I'm looking for sports shoes."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "How do you politely ask for proof of payment at checkout?",
      "options": [
        "A) Could I have the receipt, please?",
        "B) I need bill.",
        "C) Give receipt paper.",
        "D) Pay bill now."
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "What is the staff member who handles payments at the checkout counter called?",
      "options": [
        "A) Customer",
        "B) Cashier",
        "C) Brand",
        "D) Quality"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "If you want to ask about another colour option, what is the natural question?",
      "options": [
        "A) Give black colour.",
        "B) Is black colour existing?",
        "C) Do you have this in black?",
        "D) Why not black?"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Which polite request should replace the abrupt demand 'Pack this.'?",
      "options": [
        "A) Packing this.",
        "B) Pack this quickly.",
        "C) You pack this item.",
        "D) Could you please pack this?"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Which word refers to a company's product name or label?",
      "options": [
        "A) Brand",
        "B) Discount",
        "C) Wallet",
        "D) Change"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "What is 'UPI' in everyday shopping conversations?",
      "options": [
        "A) A clothing size",
        "B) A digital payment method",
        "C) A store shelf",
        "D) A return policy"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "If a shirt is too tight, how do you ask politely for a bigger size?",
      "options": [
        "A) Give big size.",
        "B) Make it larger.",
        "C) Do you have a larger size?",
        "D) Where is big size?"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Which phrase shows you have decided to buy an item right now?",
      "options": [
        "A) I'm looking for this.",
        "B) I leave this one.",
        "C) I try this on.",
        "D) I'll take this one."
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "What is the extra money returned to you when you pay with a larger note called?",
      "options": [
        "A) Change",
        "B) Bill",
        "C) Offer",
        "D) Receipt"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "If an item is damaged, which store service lets you swap it or get your money back?",
      "options": [
        "A) Price tag",
        "B) Return / Exchange",
        "C) Cashier counter",
        "D) Brand label"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Choose the grammatically correct question to ask about paying by card:",
      "options": [
        "A) Am I pay card?",
        "B) Do I giving card?",
        "C) Can I pay by card?",
        "D) Card payment do?"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Which word means the printed paper showing what you bought and paid for?",
      "options": [
        "A) Wallet",
        "B) Counter",
        "C) Offer",
        "D) Receipt"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Which friendly closing phrase is polite when leaving a store?",
      "options": [
        "A) Have a nice day.",
        "B) Give me more.",
        "C) Stop working.",
        "D) Pay me back."
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Complete the shopping dialogue: Shopkeeper: 'How can I help you?' Customer: '_____ a formal blue shirt.'",
      "options": [
        "A) I looking",
        "B) I'm looking for",
        "C) I look to",
        "D) I am look"
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Choose the correctly spelled word: 'Could you please give me a _____ on this item?'",
      "options": [
        "A) disscount",
        "B) descount",
        "C) discount",
        "D) discunt"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Which store do you visit to buy medicines?",
      "options": [
        "A) Footwear shop",
        "B) Bookstore",
        "C) Jewellery shop",
        "D) Medical shop / Pharmacy"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "What does 'quality' mean when comparing two products?",
      "options": [
        "A) How good or well-made the product is",
        "B) How far the shop is",
        "C) Which counter is open",
        "D) When the shop closes"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Choose the best response when a shopkeeper asks, 'What size do you need?'",
      "options": [
        "A) Yes, I do.",
        "B) Medium, please.",
        "C) Five hundred rupees.",
        "D) By card."
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Which question politely and naturally asks the price instead of 'What price?'",
      "options": [
        "A) How price is?",
        "B) Which price this?",
        "C) How much does this cost?",
        "D) What is cost price?"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Fill in the blank: 'It fits well and looks _____. I'll take it.'",
      "options": [
        "A) expensive",
        "B) wrong",
        "C) bad",
        "D) perfect"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "When a store reduces the original price by 10%, what is that reduction called?",
      "options": [
        "A) A discount",
        "B) A price hike",
        "C) A receipt",
        "D) An exchange"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Which tense is used in 'I'm looking for sports shoes'?",
      "options": [
        "A) Simple Present",
        "B) Present Continuous",
        "C) Simple Past",
        "D) Future Continuous"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Which tense is used in 'Do you have this in black?'",
      "options": [
        "A) Present Perfect",
        "B) Future Continuous",
        "C) Simple Present",
        "D) Past Continuous"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "What do you call a person who buys goods or services in a shop?",
      "options": [
        "A) Cashier",
        "B) Waiter",
        "C) Security guard",
        "D) Customer"
      ],
      "correctIndex": 3
    }
  ],
  "25": [
    {
      "id": 1,
      "question": "How do you politely ask for the food menu at a restaurant?",
      "options": [
        "A) Could I see the menu, please?",
        "B) Give menu.",
        "C) I want menu now.",
        "D) Where menu paper?"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "What is a polite way to order a main dish at a restaurant?",
      "options": [
        "A) Give me biryani.",
        "B) I'd like chicken biryani, please.",
        "C) Bring biryani fast.",
        "D) Biryani send to table."
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "How do you ask a waiter which dish they suggest?",
      "options": [
        "A) What is food?",
        "B) Tell me what to eat.",
        "C) What do you recommend?",
        "D) Which food is there?"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "How do you politely ask the kitchen to reduce the chilli level in a dish?",
      "options": [
        "A) Too spicy.",
        "B) Don't put chilli.",
        "C) No spice item.",
        "D) Could you make it less spicy?"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "How do you politely ask a waiter for drinking water?",
      "options": [
        "A) Could I have some water, please?",
        "B) Bring water.",
        "C) Water give me.",
        "D) Need water now."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "How do you politely request the bill after finishing your meal?",
      "options": [
        "A) Bill.",
        "B) Could you bring the bill, please?",
        "C) Money bill give.",
        "D) How much total?"
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "What is a 'starter' on a restaurant menu?",
      "options": [
        "A) The final sweet item",
        "B) A hot drink after dinner",
        "C) A small dish served before the main course",
        "D) The bill received at the end"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Which menu category includes drinks such as coffee, tea, and fresh juice?",
      "options": [
        "A) Dessert",
        "B) Main course",
        "C) Starter",
        "D) Beverages"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "What is the sweet dish eaten at the end of a meal called?",
      "options": [
        "A) Dessert",
        "B) Starter",
        "C) Beverage",
        "D) Recipe"
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "How do you check politely if a dish contains meat?",
      "options": [
        "A) Food no meat?",
        "B) Is this dish vegetarian?",
        "C) Vegetable inside?",
        "D) Meat inside no?"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "What is the staff member who serves food at your table called?",
      "options": [
        "A) Customer",
        "B) Cashier",
        "C) Waiter",
        "D) Driver"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Which polite sentence should replace the blunt demand 'Give me biryani.'?",
      "options": [
        "A) Biryani bring to me.",
        "B) Biryani give fast.",
        "C) Give biryani now.",
        "D) I'd like a chicken biryani, please."
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Which polite request should replace the blunt order 'Bring water.'?",
      "options": [
        "A) Could I have some water, please?",
        "B) Bring water quick.",
        "C) Water bring here.",
        "D) Give water to table."
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Which polite phrasing should replace 'I want coffee.' at a cafe?",
      "options": [
        "A) Coffee give me.",
        "B) I'd like a cup of coffee, please.",
        "C) Coffee want now.",
        "D) Bring coffee quick."
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "How do you warmly compliment the restaurant when the meal was very tasty?",
      "options": [
        "A) Food is finished.",
        "B) No bad food.",
        "C) The food was delicious.",
        "D) Food is big."
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "How do you ask politely about paying with a debit or credit card at a restaurant?",
      "options": [
        "A) Is card okaying?",
        "B) Giving card for payment?",
        "C) Card machine give.",
        "D) Can I pay by card?"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Complete the polite order: '_____ have the grilled chicken and fresh lime juice, please.'",
      "options": [
        "A) I'll",
        "B) I must to",
        "C) Give me",
        "D) Bring"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "What does 'reservation' mean when dining out?",
      "options": [
        "A) Paying the bill online",
        "B) Booking a table in advance",
        "C) Asking for extra water",
        "D) Leaving a tip"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Complete the restaurant order: 'I'll _____ a cup of tea, please.'",
      "options": [
        "A) taking",
        "B) drank",
        "C) have",
        "D) gives"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "What is the 'main course' of a meal?",
      "options": [
        "A) The drink served first",
        "B) The sweet dessert at the end",
        "C) The printed bill",
        "D) The primary, largest dish of the meal"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Which polite sentence expresses gratitude to a waiter before leaving?",
      "options": [
        "A) Thank you for your service.",
        "B) Service is over.",
        "C) Give me receipt.",
        "D) You work good."
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Fill in the blank: 'Could I see the _____, please?'",
      "options": [
        "A) chair",
        "B) menu",
        "C) kitchen",
        "D) waiter"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Which adjective describes a dessert with a sugary flavour?",
      "options": [
        "A) Spicy",
        "B) Bitter",
        "C) Sweet",
        "D) Salty"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Fill in the blank: 'The food _____ great!'",
      "options": [
        "A) tasting",
        "B) tasted be",
        "C) taste is",
        "D) tastes"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Complete the dining update using Present Continuous: 'I _____ enjoying this meal.'",
      "options": [
        "A) am",
        "B) is",
        "C) are",
        "D) be"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Complete the dialogue: Waiter: 'Would you like anything else?' Customer: '_____, thank you.'",
      "options": [
        "A) Not",
        "B) No",
        "C) Never",
        "D) Don't"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Choose the polite response when a waiter says, 'Here is your menu.'",
      "options": [
        "A) Give food fast.",
        "B) No menu needed.",
        "C) Thank you.",
        "D) Put it down."
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Complete the polite request: '_____ you bring the bill, please?'",
      "options": [
        "A) Did",
        "B) Are",
        "C) Have",
        "D) Could"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Complete the question to check spice level: 'Is this curry mild or _____?'",
      "options": [
        "A) spicy",
        "B) waiter",
        "C) bill",
        "D) table"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Choose the grammatically correct verb: 'I'd like to _____ food now, please.'",
      "options": [
        "A) ordered",
        "B) order",
        "C) ordering",
        "D) orders"
      ],
      "correctIndex": 1
    }
  ],
  "26": [
    {
      "id": 1,
      "question": "How do you politely get a stranger's attention before asking for directions?",
      "options": [
        "A) Hey you!",
        "B) Listen here.",
        "C) Excuse me...",
        "D) Stop there."
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "How do you politely ask someone for directions to the bus station?",
      "options": [
        "A) How go bus station?",
        "B) Where bus going?",
        "C) Bus station location give.",
        "D) How can I get to the bus station?"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "How do you ask which platform a train departs from?",
      "options": [
        "A) Which platform does the train leave from?",
        "B) What platform train going?",
        "C) Train platform where?",
        "D) Which track is train?"
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "How do you ask for the cost of a travel ticket?",
      "options": [
        "A) What ticket money?",
        "B) How much is the ticket?",
        "C) Ticket price give.",
        "D) How many for ticket?"
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "How do you politely book a hotel room at reception?",
      "options": [
        "A) Hotel room want.",
        "B) Give me room.",
        "C) I'd like to reserve a hotel room.",
        "D) Room booking now."
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "How do you ask a hotel receptionist whether breakfast comes with the room?",
      "options": [
        "A) Morning food giving?",
        "B) Food inside room price?",
        "C) Eat breakfast free?",
        "D) Is breakfast included?"
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "How do you politely ask hotel staff to arrange a taxi?",
      "options": [
        "A) Could you call a taxi for me?",
        "B) Taxi call.",
        "C) Bring taxi now.",
        "D) Where taxi car?"
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "How do you ask about a flight's departure time?",
      "options": [
        "A) Flight go when?",
        "B) When does the flight depart?",
        "C) What time flight fly?",
        "D) Flight time where?"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "How do you ask where to pick up your bags at an airport?",
      "options": [
        "A) Where my bag?",
        "B) Luggage place where?",
        "C) Where can I collect my luggage?",
        "D) Bags give me where?"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Which document allows a passenger to board an airplane?",
      "options": [
        "A) Receipt",
        "B) Menu",
        "C) Driving license",
        "D) Boarding pass"
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Which word refers to the bags and suitcases you carry when travelling?",
      "options": [
        "A) Luggage",
        "B) Platform",
        "C) Destination",
        "D) Departure"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "What does 'destination' mean when planning a trip?",
      "options": [
        "A) The starting point",
        "B) The final place you are travelling to",
        "C) The vehicle ticket",
        "D) The waiting lounge"
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "What does 'departure' mean on an airport or railway board?",
      "options": [
        "A) Reaching the hotel",
        "B) Packing bags",
        "C) Leaving a place to start a journey",
        "D) Ordering food"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "What does 'arrival' mean on a travel timetable?",
      "options": [
        "A) Leaving the station",
        "B) Buying a ticket",
        "C) Missing a flight",
        "D) Reaching a destination"
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Correct the broken phrase: 'Where station?'",
      "options": [
        "A) Where is the railway station?",
        "B) Where station is?",
        "C) Station where going?",
        "D) Is where station?"
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Which polite sentence should replace 'Give one ticket.'?",
      "options": [
        "A) One ticket give fast.",
        "B) I'd like to buy one ticket, please.",
        "C) Ticket give me one.",
        "D) Buy ticket one."
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Correct the broken question: 'How go airport?'",
      "options": [
        "A) How I can go airport?",
        "B) Airport going how?",
        "C) How can I get to the airport?",
        "D) Way for airport?"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "What friendly phrase wishes a traveller a safe trip?",
      "options": [
        "A) Go fast.",
        "B) Don't travel.",
        "C) Come back yesterday.",
        "D) Have a safe journey."
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "How do you ask if a place is a long distance from where you are standing?",
      "options": [
        "A) Is it far from here?",
        "B) Very distance going?",
        "C) Much long here?",
        "D) Far place this?"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Complete the polite exchange: 'Thank you very much.' -> '_____.'",
      "options": [
        "A) No thank you.",
        "B) You're welcome.",
        "C) Ask someone.",
        "D) I am fine."
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "What is the place where trains stop so passengers can get on and off?",
      "options": [
        "A) Airport terminal",
        "B) Bakery",
        "C) Railway station",
        "D) Food court"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Which official identity booklet is required for international flights?",
      "options": [
        "A) Bill",
        "B) Receipt",
        "C) Menu",
        "D) Passport"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Fill in the blank when giving directions: 'Go straight and _____ left at the hospital.'",
      "options": [
        "A) turn",
        "B) turning",
        "C) turned",
        "D) turns"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Fill in the blank: 'I'm looking _____ the nearest bus stop.'",
      "options": [
        "A) at",
        "B) for",
        "C) on",
        "D) into"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "What do you call a person visiting another city or country for sightseeing and holidays?",
      "options": [
        "A) Cashier",
        "B) Waiter",
        "C) Tourist",
        "D) Operator"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Which item helps travellers find streets, routes, and landmarks?",
      "options": [
        "A) Ticket",
        "B) Receipt",
        "C) Menu",
        "D) Map"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Complete the friendly farewell before someone leaves on vacation: 'Enjoy your _____!'",
      "options": [
        "A) trip",
        "B) bill",
        "C) menu",
        "D) call"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Complete the polite travel question: '_____ you please tell me the way to the metro station?'",
      "options": [
        "A) Did",
        "B) Could",
        "C) Was",
        "D) Were"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Which hotel room option is designed for two guests?",
      "options": [
        "A) Single room",
        "B) Kitchen",
        "C) Double room",
        "D) Counter"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Complete the station enquiry: 'Which _____ does the Bangalore train leave from?'",
      "options": [
        "A) menu",
        "B) table",
        "C) signal",
        "D) platform"
      ],
      "correctIndex": 3
    }
  ],
  "27": [
    {
      "id": 1,
      "question": "How do you politely announce who you are at the start of a phone call?",
      "options": [
        "A) Hello, this is Ahmed speaking.",
        "B) Myself Ahmed here.",
        "C) Ahmed phone talking.",
        "D) I Ahmed calling."
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "How do you politely ask to speak with someone on a phone call?",
      "options": [
        "A) Give phone to Rahman.",
        "B) May I speak to Mr. Rahman, please?",
        "C) Call Rahman now.",
        "D) I want Rahman."
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "How do you politely ask a caller for their name?",
      "options": [
        "A) Who are you?",
        "B) Tell name now.",
        "C) Who's calling, please?",
        "D) Whose phone is this?"
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "How do you politely ask a receptionist to transfer your call to the manager?",
      "options": [
        "A) Manager give now.",
        "B) Connect phone fast.",
        "C) Call manager to me.",
        "D) Could you connect me to the manager?"
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "What polite sentence explains that the person requested is busy or away?",
      "options": [
        "A) He's not available at the moment.",
        "B) He is not here ever.",
        "C) Don't talk now.",
        "D) Cut the phone."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "How do you politely leave a message asking someone to phone you later?",
      "options": [
        "A) Call me again fast.",
        "B) Could you ask him to call me back?",
        "C) Tell him phone me.",
        "D) Return call now."
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "How do you promise a friend that you will telephone them later?",
      "options": [
        "A) I calling later.",
        "B) Later I phone.",
        "C) I'll call you later.",
        "D) I call back after."
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "How do you politely ask someone to say something again over the phone?",
      "options": [
        "A) Repeat again.",
        "B) Tell once more fast.",
        "C) Say again now.",
        "D) Could you repeat that, please?"
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "How do you politely tell a caller that the audio connection is weak?",
      "options": [
        "A) The line isn't clear.",
        "B) No sound came.",
        "C) Voice is broken always.",
        "D) Phone line destroyed."
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "How do you tell someone you will message the information on WhatsApp?",
      "options": [
        "A) WhatsApp I send details.",
        "B) I'll send you the details by WhatsApp.",
        "C) Details in WhatsApp come.",
        "D) Sending details WhatsApp now."
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "How do you politely ask a caller to wait briefly while you check?",
      "options": [
        "A) Wait there.",
        "B) Stop talking.",
        "C) Please hold for a moment.",
        "D) Don't cut call."
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "What do you say politely when someone dials your number by mistake?",
      "options": [
        "A) Why you calling me?",
        "B) Wrong call cut it.",
        "C) Who told you this number?",
        "D) I'm sorry, you have the wrong number."
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Which polite request should replace 'Give phone to him.'?",
      "options": [
        "A) May I speak to him, please?",
        "B) Give phone him fast.",
        "C) Phone to him give.",
        "D) Pass phone to him now."
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Which polite phone phrase should replace the abrupt word 'Wait.'?",
      "options": [
        "A) Wait there.",
        "B) Please hold for a moment.",
        "C) Waiting now.",
        "D) You wait line."
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Correct the broken phrase: 'I not hear.'",
      "options": [
        "A) No hearing to me.",
        "B) Hearing not possible.",
        "C) I can't hear you clearly.",
        "D) I am not hear."
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Which polite phone question should replace the blunt 'Who are you?'",
      "options": [
        "A) Who is you calling?",
        "B) What is your name tell?",
        "C) Who calling me?",
        "D) May I know who's calling?"
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "What term refers to a recorded audio message left when someone cannot answer a call?",
      "options": [
        "A) Voicemail",
        "B) Menu",
        "C) Platform",
        "D) Luggage"
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "What does 'callback' mean in phone conversations?",
      "options": [
        "A) Ending a call suddenly",
        "B) Returning a phone call to someone who called earlier",
        "C) Buying a SIM card",
        "D) Turning off mobile data"
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "How do you close a customer or office phone call politely?",
      "options": [
        "A) Cut call now.",
        "B) Go away.",
        "C) Thank you for calling. Have a nice day.",
        "D) No more talking."
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "What is a call involving three or more people talking together called?",
      "options": [
        "A) Missed call",
        "B) Wrong number",
        "C) Voicemail",
        "D) Conference call"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Fill in the blank: 'Hello, _____ is Ali speaking.'",
      "options": [
        "A) this",
        "B) I",
        "C) my",
        "D) self"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "What do you call a phone call that rang but was not answered?",
      "options": [
        "A) Conference call",
        "B) Missed call",
        "C) Voicemail",
        "D) Callback"
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Fill in the blank: 'Please _____ the line while I transfer your call.'",
      "options": [
        "A) cut",
        "B) drop",
        "C) hold",
        "D) break"
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Which word refers to mobile network reception strength during a call?",
      "options": [
        "A) Receipt",
        "B) Menu",
        "C) Boarding pass",
        "D) Signal"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Complete the reply: Receptionist: 'I'm sorry, she's in a meeting.' Caller: '_____. Could you ask her to call me back?'",
      "options": [
        "A) No problem",
        "B) Very bad",
        "C) Why meeting",
        "D) Don't worry not"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Fill in the blank: 'I can't _____ you clearly because of the bad signal.'",
      "options": [
        "A) hearing",
        "B) hear",
        "C) heard",
        "D) hears"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "What is the person who answers an incoming phone call called?",
      "options": [
        "A) Caller",
        "B) Waiter",
        "C) Receiver",
        "D) Customer"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "What is the person who dials and starts a phone call called?",
      "options": [
        "A) Receiver",
        "B) Cashier",
        "C) Tourist",
        "D) Caller"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Which phrase means 'scheduling a time to meet a doctor, manager, or client'?",
      "options": [
        "A) Booking an appointment",
        "B) Buying a ticket",
        "C) Ordering a menu",
        "D) Making a receipt"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Complete the polite phone question: 'May I _____ to Faisal, please?'",
      "options": [
        "A) speaking",
        "B) speak",
        "C) spoke",
        "D) speaks"
      ],
      "correctIndex": 1
    }
  ],
  "28": [
    {
      "id": 1,
      "question": "How do you begin your self-introduction politely at a job interview?",
      "options": [
        "A) Listen to my story.",
        "B) I am candidate here.",
        "C) Let me introduce myself.",
        "D) Me name is Ahmed."
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Which sentence correctly states where you completed your university degree?",
      "options": [
        "A) I am pass Calicut University.",
        "B) I finish university.",
        "C) I out from college.",
        "D) I graduated from Calicut University."
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "How do you describe your work experience using the Present Perfect Tense?",
      "options": [
        "A) I have worked as a sales executive.",
        "B) I working sales executive.",
        "C) I do sales work before.",
        "D) I am sales executive done."
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "How do you professionally state that you collaborate well with colleagues?",
      "options": [
        "A) I like single work.",
        "B) I enjoy working in a team.",
        "C) I work only alone.",
        "D) I no need team."
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "How do you state that you stay calm and handle tight deadlines well?",
      "options": [
        "A) I hate pressure work.",
        "B) I can't do hard work.",
        "C) I can work under pressure.",
        "D) Work is too much pressure."
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Which simple, natural sentence explains that you learn new tools fast?",
      "options": [
        "A) I am slow student.",
        "B) I knowing everything already.",
        "C) Learning hard for me.",
        "D) I learn quickly."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "How do you politely express confidence that you fit the job role?",
      "options": [
        "A) I believe I am the right person for this role.",
        "B) Give job to me only.",
        "C) I am best than all.",
        "D) I want this job anyway."
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "What is the document listing your education, skills, and work history called?",
      "options": [
        "A) Menu",
        "B) Resume / CV",
        "C) Receipt",
        "D) Boarding pass"
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "What does 'qualification' refer to in a job application?",
      "options": [
        "A) Salary demands",
        "B) Hotel reservation",
        "C) Degrees, diplomas, and formal training",
        "D) Daily meal plan"
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Which professional phrase politely introduces a detailed explanation in an interview?",
      "options": [
        "A) I don't care...",
        "B) Stop talking...",
        "C) Give me job...",
        "D) Let me explain..."
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Correct the mistake: 'My name Ahmed.'",
      "options": [
        "A) My name is Ahmed.",
        "B) Me name Ahmed.",
        "C) Name my Ahmed.",
        "D) Myself Ahmed is."
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Correct the mistake: 'I have two year experience.'",
      "options": [
        "A) I have two year of experience.",
        "B) I have two years of experience.",
        "C) I am having two year experience.",
        "D) Experience of two year I have."
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Correct the tense mistake: 'I worked here since 2022.'",
      "options": [
        "A) I working here since 2022.",
        "B) I work here since 2022.",
        "C) I have worked here since 2022.",
        "D) I am worked here since 2022."
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "Correct the article mistake: 'I am graduate.'",
      "options": [
        "A) I am graduating person.",
        "B) Me is graduate.",
        "C) I graduation done.",
        "D) I am a graduate."
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Which polite sentence should replace 'I want job.' in an interview?",
      "options": [
        "A) I would like to work in your company.",
        "B) Job give me fast.",
        "C) I needing job.",
        "D) Wanting job here."
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Which word describes your strongest skills and positive qualities?",
      "options": [
        "A) Weaknesses",
        "B) Strengths",
        "C) Complaints",
        "D) Failures"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Which word describes areas where you still need to improve?",
      "options": [
        "A) Strengths",
        "B) Achievements",
        "C) Weaknesses",
        "D) Qualifications"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "How do you express readiness to keep learning new skills on the job?",
      "options": [
        "A) No need to learn new things.",
        "B) I know all skills already.",
        "C) Skill is not important.",
        "D) I am willing to improve my skills."
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "What do you say at the end of an interview to thank the panel politely?",
      "options": [
        "A) Thank you for your time.",
        "B) Time is up now.",
        "C) Give me result fast.",
        "D) Call me tonight."
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "How do you politely say you hope to hear their decision soon?",
      "options": [
        "A) Call me today itself.",
        "B) I look forward to hearing from you.",
        "C) Why no reply given?",
        "D) Give result right now."
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "What does 'career goal' mean?",
      "options": [
        "A) Sports score",
        "B) Daily lunch menu",
        "C) Long-term professional target in your work life",
        "D) Travel ticket"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Which word means the regular money paid to an employee for their work?",
      "options": [
        "A) Receipt",
        "B) Menu",
        "C) Ticket",
        "D) Salary"
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Which word means moving up to a higher job role or rank in a company?",
      "options": [
        "A) Promotion",
        "B) Resignation",
        "C) Vacation",
        "D) Penalty"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Fill in the blank: 'My biggest _____ is my ability to communicate clearly with customers.'",
      "options": [
        "A) weakness",
        "B) strength",
        "C) error",
        "D) problem"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Fill in the blank: 'I have completed several _____ courses.'",
      "options": [
        "A) certificate is",
        "B) certify",
        "C) certification",
        "D) certified of"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Complete the polite closing: 'It was a pleasure _____ with you.'",
      "options": [
        "A) speak",
        "B) spoke",
        "C) speaks",
        "D) speaking"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Which phrase politely introduces your personal viewpoint during an interview?",
      "options": [
        "A) In my opinion...",
        "B) I don't know...",
        "C) You are wrong...",
        "D) No comment..."
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Which common interview question asks about your 5-year professional plan?",
      "options": [
        "A) Where do you live?",
        "B) Where do you see yourself in five years?",
        "C) When did you wake up?",
        "D) What did you eat today?"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Complete the interview sentence: '_____ my experience, teamwork always improves results.'",
      "options": [
        "A) Inside",
        "B) On",
        "C) From",
        "D) Behind"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Complete the statement: 'I am confident that I can _____ to your company's growth.'",
      "options": [
        "A) contributing",
        "B) contributed",
        "C) contributes",
        "D) contribute"
      ],
      "correctIndex": 3
    }
  ],
  "29": [
    {
      "id": 1,
      "question": "Which common business phrase means 'with top urgency / at the earliest moment'?",
      "options": [
        "A) As soon as possible",
        "B) Sometime next year",
        "C) No hurry at all",
        "D) Yesterday evening"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "How do you politely suggest starting a team meeting?",
      "options": [
        "A) Start meeting now!",
        "B) Could we start the meeting?",
        "C) Sit quiet meeting starts.",
        "D) Why meeting not start?"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "How do you tell your manager that a report is finished?",
      "options": [
        "A) Report finish me.",
        "B) I doing report completed.",
        "C) I have completed the report.",
        "D) Finished report I am."
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "How do you state that you are currently working on a task?",
      "options": [
        "A) Project I do now.",
        "B) Working project me.",
        "C) I am project work.",
        "D) I'm working on the project."
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "How do you politely ask a coworker to email you a document?",
      "options": [
        "A) Could you send me the file?",
        "B) Give file.",
        "C) File send fast.",
        "D) Bring file here."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "How do you commit to finishing a task before the end of the day?",
      "options": [
        "A) Evening I finish.",
        "B) I'll finish it by this evening.",
        "C) I finishing this evening.",
        "D) Finish in evening me."
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Which word refers to the final time limit for submitting a project?",
      "options": [
        "A) Menu",
        "B) Ticket",
        "C) Deadline",
        "D) Receipt"
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "How do you suggest setting up a follow-up meeting?",
      "options": [
        "A) Make meeting again fast.",
        "B) Meeting tomorrow must.",
        "C) Schedule meeting why.",
        "D) Let's schedule another meeting."
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "How do you thank a team member for helping you at work?",
      "options": [
        "A) Thank you for your support.",
        "B) Support is okay.",
        "C) You helped me fine.",
        "D) No support needed."
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "What polite sentence thanks a manager for helpful advice on your work?",
      "options": [
        "A) Feedback not needed.",
        "B) I appreciate your feedback.",
        "C) Don't tell feedback.",
        "D) Your opinion bad."
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Which professional request should replace 'Send report quickly.'?",
      "options": [
        "A) Report send quick fast.",
        "B) Send quick report now.",
        "C) Please send the report as soon as possible.",
        "D) Quickly sending report."
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Correct the future statement: 'I finish tomorrow.'",
      "options": [
        "A) I finish iting tomorrow.",
        "B) Tomorrow I finish done.",
        "C) I am finish tomorrow.",
        "D) I'll finish it tomorrow."
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Correct the broken sentence: 'Meeting now.'",
      "options": [
        "A) The meeting is starting now.",
        "B) Now meeting happen.",
        "C) Meeting do now.",
        "D) Is meeting now."
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Correct the broken sentence: 'I completed just now.'",
      "options": [
        "A) I complete just now done.",
        "B) I have just completed it.",
        "C) Just now I complete.",
        "D) Completing done just now."
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Which polite office request should replace 'Give file.'?",
      "options": [
        "A) File give fast.",
        "B) Giving file to me.",
        "C) Could you please send me the file?",
        "D) File pass me."
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "Which workplace phrase means 'I will handle this task myself'?",
      "options": [
        "A) I don't know it.",
        "B) You do it yourself.",
        "C) Leave it away.",
        "D) I'll take care of it."
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Which phrase means 'I will share the latest progress with you'?",
      "options": [
        "A) I'll update you.",
        "B) I'll forget you.",
        "C) Don't ask me.",
        "D) No information now."
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Which phrase means 'I will check the details and reply to you later'?",
      "options": [
        "A) Go away now.",
        "B) I'll get back to you.",
        "C) Don't call again.",
        "D) I am back home."
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Which word refers to a person who works alongside you in the same office?",
      "options": [
        "A) Customer",
        "B) Waiter",
        "C) Colleague",
        "D) Tourist"
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Which word refers to an outside person or company that buys your firm's services?",
      "options": [
        "A) Cashier",
        "B) Driver",
        "C) Passenger",
        "D) Client"
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "Complete the workplace phrase meaning 'following the agreed schedule or strategy': '_____ the plan, we launch next Monday.'",
      "options": [
        "A) According to",
        "B) Outside of",
        "C) Against",
        "D) Without"
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "How do you invite teammates to talk through an issue together?",
      "options": [
        "A) Don't discuss this.",
        "B) Let's discuss this.",
        "C) Discussion no need.",
        "D) Stop talking."
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "What do you say to support a colleague's helpful proposal?",
      "options": [
        "A) Bad idea this.",
        "B) Why telling ideas?",
        "C) That's a good idea.",
        "D) No idea good."
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "Fill in the blank: 'We are making good _____ on this project.'",
      "options": [
        "A) delay",
        "B) mistake",
        "C) loss",
        "D) progress"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "Complete the polite urgency phrase: 'Please send the email as _____ as possible.'",
      "options": [
        "A) soon",
        "B) fastly",
        "C) quickness",
        "D) sooner"
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Fill in the blank: 'Keep me _____ on the project status.'",
      "options": [
        "A) updating",
        "B) updated",
        "C) update",
        "D) updates"
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Which word refers to a formal talk with slides given to a team or client?",
      "options": [
        "A) Receipt",
        "B) Passport",
        "C) Presentation",
        "D) Ticket"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Complete the teamwork sentence: 'Let's work _____ to complete this project.'",
      "options": [
        "A) single",
        "B) alone",
        "C) away",
        "D) together"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Which word refers to a goal set for sales or team performance?",
      "options": [
        "A) Target",
        "B) Menu",
        "C) Luggage",
        "D) Platform"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "How do you politely decline a meeting invitation when you have a schedule conflict?",
      "options": [
        "A) I cannot come because I don't want to.",
        "B) I apologize, but I have a prior commitment at that time.",
        "C) No, leave me alone.",
        "D) Meeting is cancelled by me."
      ],
      "correctIndex": 1
    }
  ],
  "30": [
    {
      "id": 1,
      "question": "Which phrase naturally introduces a new or related topic during a chat?",
      "options": [
        "A) Stop now...",
        "B) No more topic...",
        "C) By the way...",
        "D) End of talk..."
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Complete the office reply to emphasize a completed fact: 'Yes, I have finished the report. _____, I sent it this morning.'",
      "options": [
        "A) Not really",
        "B) Tomorrow",
        "C) Never",
        "D) In fact"
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Which phrase shows that an answer relies on specific circumstances?",
      "options": [
        "A) It depends...",
        "B) It is fixed...",
        "C) Always same...",
        "D) No condition..."
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Which short reply clearly means 'yes, certainly'?",
      "options": [
        "A) Never at all.",
        "B) Of course.",
        "C) No way.",
        "D) Not possible."
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "How do you reply warmly when someone thanks you or says sorry for a small delay?",
      "options": [
        "A) Big problem.",
        "B) Don't talk.",
        "C) No problem.",
        "D) Pay money."
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "How do you express full agreement with a speaker's point?",
      "options": [
        "A) I am disagreeing always.",
        "B) You are wrong.",
        "C) No agreement with you.",
        "D) I completely agree with you."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "How do you politely state that you hold a different view?",
      "options": [
        "A) I have a different opinion.",
        "B) You know nothing.",
        "C) Your idea is trash.",
        "D) Stop your opinion."
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "What compliment praises someone for asking a thoughtful question?",
      "options": [
        "A) Bad question asked.",
        "B) That's a good question.",
        "C) Why asking question?",
        "D) Don't question me."
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Correct the mistake: 'I no understand.'",
      "options": [
        "A) I not understanding.",
        "B) Me no understand.",
        "C) I don't understand.",
        "D) Understanding no me."
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Correct the mistake: 'He go yesterday.'",
      "options": [
        "A) He goings yesterday.",
        "B) Yesterday he go.",
        "C) He gone yesterday.",
        "D) He went yesterday."
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Correct the mistake: 'I have went there.'",
      "options": [
        "A) I have gone there.",
        "B) I have go there.",
        "C) I am went there.",
        "D) I having went there."
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Correct the mistake: 'I am agree.'",
      "options": [
        "A) I agreeing am.",
        "B) I agree.",
        "C) Me am agree.",
        "D) Agreed I am."
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Correct the mistake: 'Explain me.'",
      "options": [
        "A) Explain me it.",
        "B) Me explain doing.",
        "C) Explain it to me.",
        "D) Explain to I."
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "How do you show genuine interest when a friend tells you engaging news?",
      "options": [
        "A) That's boring.",
        "B) I don't care.",
        "C) Nothing special.",
        "D) That's interesting."
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "How do you disagree gently in a conversation?",
      "options": [
        "A) I don't think so.",
        "B) You lie.",
        "C) Completely false.",
        "D) Shut up."
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Which word means 'the ability to speak a language smoothly, naturally, and easily'?",
      "options": [
        "A) Spelling",
        "B) Fluency",
        "C) Hesitation",
        "D) Grammar"
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Complete the idea: 'In my opinion, communication is more important than memorizing isolated _____.'",
      "options": [
        "A) luggage",
        "B) tickets",
        "C) rules",
        "D) menus"
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Which word refers to feeling sure of your ability to communicate?",
      "options": [
        "A) Hesitation",
        "B) Fear",
        "C) Doubt",
        "D) Confidence"
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "Fill in the blank: 'No problem. _____ your time.'",
      "options": [
        "A) Take",
        "B) Taking",
        "C) Took",
        "D) Takes"
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "Which phrase politely offers to make a confusing point clearer?",
      "options": [
        "A) Don't ask me.",
        "B) Let me explain.",
        "C) I won't tell.",
        "D) Forget it."
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "Complete the conversation: 'Is there a supermarket nearby?' -> 'Yes, _____ one opposite the station.'",
      "options": [
        "A) is",
        "B) here",
        "C) there's",
        "D) was"
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "Choose the natural phrase for introducing your own viewpoint:",
      "options": [
        "A) Out of my view...",
        "B) No view I have...",
        "C) Don't view me...",
        "D) In my opinion..."
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Fill in the blank: 'In fact, I have _____ completed the training programme.'",
      "options": [
        "A) already",
        "B) never",
        "C) yesterday",
        "D) tomorrow"
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "What does 'opportunity' mean?",
      "options": [
        "A) A spelling error",
        "B) A favourable chance to do or achieve something",
        "C) A road accident",
        "D) A traffic delay"
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Which word means 'a firm choice made after thinking about options'?",
      "options": [
        "A) Problem",
        "B) Question",
        "C) Decision",
        "D) Hesitation"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Which word means 'an effective answer or fix for a problem'?",
      "options": [
        "A) Challenge",
        "B) Conflict",
        "C) Doubt",
        "D) Solution"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Which word means 'a difficult task or situation that tests your skills'?",
      "options": [
        "A) Challenge",
        "B) Agreement",
        "C) Solution",
        "D) Menu"
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Complete the warm reply: 'Thank you for helping me.' -> '_____. It was my pleasure.'",
      "options": [
        "A) Not helping",
        "B) No problem",
        "C) Why thanks",
        "D) Pay me"
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Which question naturally shifts the topic to ask about someone's recent job interview?",
      "options": [
        "A) Tell interview fast.",
        "B) Interview happened how?",
        "C) By the way, how was your interview?",
        "D) How interview done?"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Complete the office exchange: Manager: 'We have a client meeting tomorrow.' Employee: '_____. I'll be ready.'",
      "options": [
        "A) No way",
        "B) I am agree",
        "C) Explain me",
        "D) No problem"
      ],
      "correctIndex": 3
    }
  ],
  "31": [
    {
      "id": 1,
      "question": "Instead of repeating 'Very good', which natural spoken expression shows genuine enthusiasm?",
      "options": [
        "A) That's awesome!",
        "B) Very fine good.",
        "C) Too much good.",
        "D) Much better good."
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "question": "What is a natural everyday alternative to simply saying 'Okay' when agreeing to a plan?",
      "options": [
        "A) Is good.",
        "B) Sounds good.",
        "C) Okaying.",
        "D) Fine okay."
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "question": "How do fluent speakers naturally say 'Wait' when asking someone to pause briefly?",
      "options": [
        "A) Stop walking.",
        "B) Standing there.",
        "C) Hang on a second.",
        "D) Wait line."
      ],
      "correctIndex": 2
    },
    {
      "id": 4,
      "question": "Instead of saying a blunt 'I don't know', what softer natural phrase can you use?",
      "options": [
        "A) I don't care.",
        "B) No knowledge me.",
        "C) Ask others.",
        "D) I'm not sure."
      ],
      "correctIndex": 3
    },
    {
      "id": 5,
      "question": "Which natural phrase expresses warm gratitude in everyday and workplace speech?",
      "options": [
        "A) I appreciate it.",
        "B) Thanks done.",
        "C) Too much thank.",
        "D) Giving thanks."
      ],
      "correctIndex": 0
    },
    {
      "id": 6,
      "question": "What is a natural spoken alternative to 'Come fast'?",
      "options": [
        "A) Run fastly.",
        "B) Hurry up!",
        "C) Come speed.",
        "D) Fast coming."
      ],
      "correctIndex": 1
    },
    {
      "id": 7,
      "question": "Which short casual phrase means 'I understand / I've understood what you told me'?",
      "options": [
        "A) Catch it.",
        "B) Take it.",
        "C) Got it.",
        "D) Hold it."
      ],
      "correctIndex": 2
    },
    {
      "id": 8,
      "question": "Which casual expression means 'It's completely fine; don't feel bad about it'?",
      "options": [
        "A) No fear.",
        "B) Worry not.",
        "C) Not matter.",
        "D) No worries."
      ],
      "correctIndex": 3
    },
    {
      "id": 9,
      "question": "Which conversation starter gives you a brief moment to think before answering a question?",
      "options": [
        "A) Well...",
        "B) Stop...",
        "C) End...",
        "D) Fast..."
      ],
      "correctIndex": 0
    },
    {
      "id": 10,
      "question": "Which word naturally introduces a polite correction or true detail: '_____, I already changed my plan.'?",
      "options": [
        "A) Fake",
        "B) Actually",
        "C) Sadly never",
        "D) Wrongly"
      ],
      "correctIndex": 1
    },
    {
      "id": 11,
      "question": "Which opening word signals that you are about to share a candid, truthful feeling: '_____, I was nervous at first.'?",
      "options": [
        "A) Dishonestly",
        "B) Secretly wrong",
        "C) Honestly",
        "D) Doubtfully"
      ],
      "correctIndex": 2
    },
    {
      "id": 12,
      "question": "Which opening word summarizes the main point simply: '_____, we just need daily practice.'?",
      "options": [
        "A) Hardly",
        "B) Complexly",
        "C) Toughly",
        "D) Basically"
      ],
      "correctIndex": 3
    },
    {
      "id": 13,
      "question": "Complete the conversational remark: '_____, everyone learns English at a slightly different pace.'",
      "options": [
        "A) You know",
        "B) You know not",
        "C) Don't know",
        "D) Know you"
      ],
      "correctIndex": 0
    },
    {
      "id": 14,
      "question": "Which phrase clarifies what you really intended to say: '_____, we can try again tomorrow.'?",
      "options": [
        "A) I shout",
        "B) I mean",
        "C) I call",
        "D) I silent"
      ],
      "correctIndex": 1
    },
    {
      "id": 15,
      "question": "Which natural reaction expresses surprise or disbelief at astonishing good news?",
      "options": [
        "A) Go away!",
        "B) Yes way!",
        "C) No way!",
        "D) Walk away!"
      ],
      "correctIndex": 2
    },
    {
      "id": 16,
      "question": "How can you express strong, natural agreement instead of just saying 'Yes'?",
      "options": [
        "A) Never.",
        "B) No.",
        "C) Seldom.",
        "D) Absolutely."
      ],
      "correctIndex": 3
    },
    {
      "id": 17,
      "question": "Which encouraging phrase means 'Yes, do it with confidence!'?",
      "options": [
        "A) Go for it.",
        "B) Go back.",
        "C) Don't do it.",
        "D) Stop it."
      ],
      "correctIndex": 0
    },
    {
      "id": 18,
      "question": "Which short casual phrase admits a small mistake in a friendly way?",
      "options": [
        "A) My good.",
        "B) My bad.",
        "C) Your bad.",
        "D) Their fault."
      ],
      "correctIndex": 1
    },
    {
      "id": 19,
      "question": "Which casual phrase means 'I am completely ready / I don't need anything else'?",
      "options": [
        "A) I'm sleeping.",
        "B) I'm late.",
        "C) I'm all set.",
        "D) I'm confused."
      ],
      "correctIndex": 2
    },
    {
      "id": 20,
      "question": "Which phrase tells someone that a suggested meeting time suits you well?",
      "options": [
        "A) Works not me.",
        "B) Time bad.",
        "C) No works.",
        "D) That works for me."
      ],
      "correctIndex": 3
    },
    {
      "id": 21,
      "question": "In a workplace message, which phrase means 'I will check the details and reply later'?",
      "options": [
        "A) I'll get back to you.",
        "B) Don't ask me.",
        "C) Ask someone else.",
        "D) I forgot it."
      ],
      "correctIndex": 0
    },
    {
      "id": 22,
      "question": "Which workplace phrase asks a colleague to continue sending you updates?",
      "options": [
        "A) Don't send mail.",
        "B) Keep me posted.",
        "C) Stop updates.",
        "D) Forget me."
      ],
      "correctIndex": 1
    },
    {
      "id": 23,
      "question": "Which natural phrase shows that you enthusiastically accept a proposed idea or schedule?",
      "options": [
        "A) Bad plan.",
        "B) No planning.",
        "C) Sounds like a plan.",
        "D) Don't plan."
      ],
      "correctIndex": 2
    },
    {
      "id": 24,
      "question": "What warm reaction congratulates a friend who just told you good news, like getting a new job?",
      "options": [
        "A) Wait there.",
        "B) Never mind.",
        "C) Go back.",
        "D) Good for you!"
      ],
      "correctIndex": 3
    },
    {
      "id": 25,
      "question": "How do you express polite agreement with a logical point a colleague just made?",
      "options": [
        "A) That makes sense.",
        "B) No sense.",
        "C) You wrong.",
        "D) Stop now."
      ],
      "correctIndex": 0
    },
    {
      "id": 26,
      "question": "Which natural closing encourages keeping contact after a friendly conversation?",
      "options": [
        "A) Never call.",
        "B) Let's stay in touch.",
        "C) Don't message.",
        "D) Forget my name."
      ],
      "correctIndex": 1
    },
    {
      "id": 27,
      "question": "Complete the workplace thank-you phrase: 'Thanks for _____ me know.'",
      "options": [
        "A) making",
        "B) giving",
        "C) letting",
        "D) telling to"
      ],
      "correctIndex": 2
    },
    {
      "id": 28,
      "question": "Complete the polite workplace offer to investigate a problem: 'I'll look _____ it right away.'",
      "options": [
        "A) onto",
        "B) over to",
        "C) out of",
        "D) into"
      ],
      "correctIndex": 3
    },
    {
      "id": 29,
      "question": "Which natural reaction responds warmly to great news?",
      "options": [
        "A) That's amazing!",
        "B) That's terrible!",
        "C) That's boring!",
        "D) That's sad!"
      ],
      "correctIndex": 0
    },
    {
      "id": 30,
      "question": "Complete the diplomatic disagreement: 'I see your point, _____ I think we need more time.'",
      "options": [
        "A) and",
        "B) but",
        "C) because",
        "D) so"
      ],
      "correctIndex": 1
    }
  ],
  "32": [
    {
      "id": 1,
      "question": "Which polished phrase introduces a personal viewpoint more professionally than plain 'I think...'?",
      "options": [
        "A) My mind says...",
        "B) Brain thinking...",
        "C) In my opinion...",
        "D) I am thought..."
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "question": "Which strong agreement expression upgrades a simple 'I think yes'?",
      "options": [
        "A) I agree yes.",
        "B) Thinking yes.",
        "C) Yes I think.",
        "D) I couldn't agree more."
      ],
      "correctIndex": 3
    },
    {
      "id": 3,
      "question": "Which fluent phrase shares information while showing the limit of your current knowledge?",
      "options": [
        "A) As far as I know...",
        "B) No knowledge...",
        "C) Unknown to me...",
        "D) I am blank..."
      ],
      "correctIndex": 0
    },
    {
      "id": 4,
      "question": "Which concise, natural reply handles a nuanced question where the answer changes by situation?",
      "options": [
        "A) Maybe yes no.",
        "B) It depends.",
        "C) Doubting.",
        "D) Not fixed."
      ],
      "correctIndex": 1
    },
    {
      "id": 5,
      "question": "Which engaging phrase introduces the core issue in a discussion instead of 'Listen...'?",
      "options": [
        "A) Listen me...",
        "B) Ear give me...",
        "C) Here's the thing...",
        "D) Hearing this..."
      ],
      "correctIndex": 2
    },
    {
      "id": 6,
      "question": "Which clear transition introduces a primary explanation instead of just 'Because...'?",
      "options": [
        "A) Because why...",
        "B) Reason is that why...",
        "C) Due to because...",
        "D) The main reason is..."
      ],
      "correctIndex": 3
    },
    {
      "id": 7,
      "question": "Which formal conclusion phrase summarizes your main points at the end of a talk?",
      "options": [
        "A) To sum up...",
        "B) Finish all...",
        "C) Last line...",
        "D) End of story..."
      ],
      "correctIndex": 0
    },
    {
      "id": 8,
      "question": "Which polished phrase frames an important point you want to express in a meeting?",
      "options": [
        "A) I tell want...",
        "B) What I'd like to say is...",
        "C) Saying my wish...",
        "D) Want to tell..."
      ],
      "correctIndex": 1
    },
    {
      "id": 9,
      "question": "Instead of bluntly saying 'I think you're wrong', how do you disagree respectfully?",
      "options": [
        "A) You are wrong completely.",
        "B) Bad opinion yours.",
        "C) I see your point, but...",
        "D) Shut your mouth."
      ],
      "correctIndex": 2
    },
    {
      "id": 10,
      "question": "Which conversation starter signals an honest personal reflection?",
      "options": [
        "A) Lie away...",
        "B) Fake opinion...",
        "C) Truth telling...",
        "D) To be honest..."
      ],
      "correctIndex": 3
    },
    {
      "id": 11,
      "question": "Which expression introduces a surprising truth: '_____, I used to be afraid of speaking in public.'?",
      "options": [
        "A) Believe it or not",
        "B) Don't believe",
        "C) Lie or truth",
        "D) Fake story"
      ],
      "correctIndex": 0
    },
    {
      "id": 12,
      "question": "Which expression means 'ultimately, when everything is considered'?",
      "options": [
        "A) At night time...",
        "B) At the end of the day...",
        "C) Day ending...",
        "D) Sun setting..."
      ],
      "correctIndex": 1
    },
    {
      "id": 13,
      "question": "Which adverb neatly introduces your individual viewpoint: '_____, I prefer structured practice.'?",
      "options": [
        "A) Publicly",
        "B) Everyone",
        "C) Personally",
        "D) Nobody"
      ],
      "correctIndex": 2
    },
    {
      "id": 14,
      "question": "How do you ground an opinion in lessons you have actually lived through?",
      "options": [
        "A) From my eyes...",
        "B) From my brain...",
        "C) From my home...",
        "D) From my experience..."
      ],
      "correctIndex": 3
    },
    {
      "id": 15,
      "question": "Which conversational opener offers your candid view on a topic?",
      "options": [
        "A) If you ask me...",
        "B) Don't ask me...",
        "C) Asking me why...",
        "D) You tell me..."
      ],
      "correctIndex": 0
    },
    {
      "id": 16,
      "question": "Which phrase states a firm personal conviction?",
      "options": [
        "A) I weakly think...",
        "B) I strongly believe...",
        "C) Doubt is there...",
        "D) Not sure..."
      ],
      "correctIndex": 1
    },
    {
      "id": 17,
      "question": "Which formal phrase means 'from my perspective / regarding my involvement'?",
      "options": [
        "A) As far as I go...",
        "B) Far away from me...",
        "C) As far as I'm concerned...",
        "D) Not concerned me..."
      ],
      "correctIndex": 2
    },
    {
      "id": 18,
      "question": "Which phrase introduces how you interpret a situation?",
      "options": [
        "A) The eye I look...",
        "B) Seeing way my...",
        "C) Looking like this...",
        "D) The way I see it..."
      ],
      "correctIndex": 3
    },
    {
      "id": 19,
      "question": "How do you politely offer to remove any confusion during a presentation?",
      "options": [
        "A) Allow me to clarify.",
        "B) Clear it now.",
        "C) Stop confusion.",
        "D) Listen to my clear text."
      ],
      "correctIndex": 0
    },
    {
      "id": 20,
      "question": "How do you politely ask to contribute an extra point in a meeting?",
      "options": [
        "A) I will talk now.",
        "B) I'd like to add something.",
        "C) Stop talking I add.",
        "D) My point listen."
      ],
      "correctIndex": 1
    },
    {
      "id": 21,
      "question": "How do you warmly praise an audience member for asking a thoughtful question?",
      "options": [
        "A) Bad question raised.",
        "B) Why this question?",
        "C) That's a great question.",
        "D) Don't ask questions."
      ],
      "correctIndex": 2
    },
    {
      "id": 22,
      "question": "How do you thank a colleague graciously when they notice a helpful detail or oversight?",
      "options": [
        "A) Don't point details.",
        "B) Why pointing me?",
        "C) Finger pointing bad.",
        "D) Thank you for pointing that out."
      ],
      "correctIndex": 3
    },
    {
      "id": 23,
      "question": "Which constructive workplace phrase shifts a team from complaining to problem-solving?",
      "options": [
        "A) Let's focus on the solution.",
        "B) Focus on problem only.",
        "C) Cry about problem.",
        "D) Blame each other."
      ],
      "correctIndex": 0
    },
    {
      "id": 24,
      "question": "Which natural idiom condenses a detailed explanation into a quick summary?",
      "options": [
        "A) Big story long...",
        "B) Long story short...",
        "C) Short story reading...",
        "D) Tell long story..."
      ],
      "correctIndex": 1
    },
    {
      "id": 25,
      "question": "Which word means 'a particular way of thinking about or viewing a situation'?",
      "options": [
        "A) Receipt",
        "B) Platform",
        "C) Perspective",
        "D) Destination"
      ],
      "correctIndex": 2
    },
    {
      "id": 26,
      "question": "Which word means 'showing steady, reliable effort day after day'?",
      "options": [
        "A) Delay",
        "B) Error",
        "C) Weakness",
        "D) Consistency"
      ],
      "correctIndex": 3
    },
    {
      "id": 27,
      "question": "Which professional phrase shows ownership when something goes wrong on your task?",
      "options": [
        "A) I'll take responsibility.",
        "B) Blame the other team.",
        "C) Not my problem ever.",
        "D) Forget the issue."
      ],
      "correctIndex": 0
    },
    {
      "id": 28,
      "question": "Which polite phrase promises to check on an action item after a meeting?",
      "options": [
        "A) Let me forgot.",
        "B) I'll follow up on that.",
        "C) Wait forever.",
        "D) Nobody cares."
      ],
      "correctIndex": 1
    },
    {
      "id": 29,
      "question": "Fill in the blank: 'At the end of the day, daily _____ matters more than perfection.'",
      "options": [
        "A) fear",
        "B) worry",
        "C) consistency",
        "D) hesitation"
      ],
      "correctIndex": 2
    },
    {
      "id": 30,
      "question": "Complete the confident closing statement: 'To sum up, practice makes _____.'",
      "options": [
        "A) problem",
        "B) failure",
        "C) delay",
        "D) progress"
      ],
      "correctIndex": 3
    }
  ]
};

if (typeof window !== 'undefined') {
  window.QUIZ_BANK = QUIZ_BANK;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = QUIZ_BANK;
}
