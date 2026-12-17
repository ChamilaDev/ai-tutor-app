// Parley demo content. Copy to src/data/demo.ts. Everything is made up and internally consistent.
// Today = Thursday 17 December 2026. Streak 23 days = 25 Nov to 17 Dec. Today 9 of 15 min. Week = 16+22+15+9 = 62 min.

export const TODAY = { iso: '2026-12-17', label: 'Thursday, 17 December', day: 17, weekday: 3 /* Mon = 0 */ } as const;
export const LEARNER = { first: 'Kavindu', language: 'Spanish', code: 'es', level: 'A2', nextLevel: 'B1', toNext: 0.64, weeksToNext: 9, wordsLearned: 486 } as const;
export const TUTOR = { name: 'Lucía', initials: 'LU', role: 'Barista · Café Luna, Madrid', tint: '#fff3d6' } as const;

export const LANGUAGES = [
  { name: 'Spanish', code: 'es', hello: 'Hola', note: 'Most picked · 21 scenes', tint: '#fff3d6' },
  { name: 'French', code: 'fr', hello: 'Salut', note: '18 scenes', tint: '#e8f0ff' },
  { name: 'Japanese', code: 'ja', hello: 'やあ', note: '16 scenes · script help', tint: '#ffe8e1' },
  { name: 'Italian', code: 'it', hello: 'Ciao', note: '14 scenes', tint: '#dcf5ec' },
  { name: 'German', code: 'de', hello: 'Hallo', note: '14 scenes', tint: '#eef2f8' }
];
export const REASONS = ['Travel', 'Work', 'Family', 'Moving abroad', 'School', 'Just for fun'];
export const LEVELS = [
  { title: 'Brand new', sample: '¿Dónde está el baño?', bars: 1 },
  { title: 'I know some words', sample: 'Quiero un café, por favor.', bars: 2 },
  { title: 'I can hold a chat', sample: 'Ayer fui al mercado con mi hermana.', bars: 3 }
];
export const DAILY_GOALS = [5, 10, 15, 20];

export const STREAK = { days: 23, todayMinutes: 9, goalMinutes: 15 } as const;
export const TODAY_TASKS = [
  { id: 'review', title: 'Review 18 words', detail: 'Flashcards · 4 min', icon: 'cards' },
  { id: 'listen', title: 'Listen: weekend plans', detail: 'Two friends talk · 3 min', icon: 'speaker' },
  { id: 'say', title: 'Say it out loud', detail: '5 tricky sounds · 2 min', icon: 'mic' }
];
export const TUTOR_NOTE = 'You keep saying “un tostada”. Words ending in -a are usually feminine, so it’s “una”. We’ll practise it at the café today.';

export type SceneStatus = 'done' | 'current' | 'locked';
export interface Scene { id: string; title: string; short: string; who: string; initials: string; tint: string; minutes: number; goals: string[]; sampleLine: string; sampleLineEn: string; status: SceneStatus }
export const UNIT = { language: 'Spanish', number: 3, of: 6, title: 'A week in Madrid' } as const;
export const SCENES: Scene[] = [
  { id: 'meeting', title: 'Meeting people', short: 'People', who: 'Ana at a language exchange', initials: 'AN', tint: '#dcf5ec', minutes: 5, goals: ['Say who you are', 'Ask where someone’s from', 'Swap numbers'], sampleLine: '¡Encantada! ¿De dónde eres?', sampleLineEn: 'Nice to meet you! Where are you from?', status: 'done' },
  { id: 'metro', title: 'Buying a metro ticket', short: 'Metro', who: 'Pablo at the ticket desk', initials: 'PA', tint: '#e8f0ff', minutes: 5, goals: ['Ask for a 10-trip card', 'Understand the price', 'Ask which line to take'], sampleLine: '¿Bono de diez viajes o sencillo?', sampleLineEn: 'A ten-trip card or a single?', status: 'done' },
  { id: 'cafe', title: 'At a café', short: 'Café', who: 'Lucía, barista at Café Luna', initials: 'LU', tint: '#fff3d6', minutes: 6, goals: ['Order a drink', 'Order food', 'Pay and say goodbye'], sampleLine: '¡Buenos días! ¿Qué te pongo?', sampleLineEn: 'Good morning! What can I get you?', status: 'current' },
  { id: 'hostel', title: 'Hostel check-in', short: 'Hostel', who: 'Diego at reception', initials: 'DI', tint: '#ffe8e1', minutes: 7, goals: ['Give your booking name', 'Ask about breakfast', 'Ask for the wifi password'], sampleLine: 'Hola, ¿tienes una reserva?', sampleLineEn: 'Hi, do you have a booking?', status: 'locked' },
  { id: 'directions', title: 'Asking for directions', short: 'Directions', who: 'A stranger in Sol', initials: 'SO', tint: '#e8f0ff', minutes: 6, goals: ['Ask the way to a museum', 'Follow left and right', 'Thank them'], sampleLine: 'Sigue recto y gira a la izquierda.', sampleLineEn: 'Go straight on and turn left.', status: 'locked' },
  { id: 'tapas', title: 'Tapas with friends', short: 'Tapas', who: 'Marta and Javi', initials: 'MJ', tint: '#dcf5ec', minutes: 8, goals: ['Order to share', 'Talk about your day', 'Split the bill'], sampleLine: '¿Pedimos unas bravas?', sampleLineEn: 'Shall we order some patatas bravas?', status: 'locked' },
  { id: 'pharmacy', title: 'At the pharmacy', short: 'Pharmacy', who: 'Carmen, the pharmacist', initials: 'CA', tint: '#eef2f8', minutes: 6, goals: ['Describe how you feel', 'Ask how to take it', 'Ask the price'], sampleLine: '¿Qué te pasa? ¿Desde cuándo?', sampleLineEn: 'What’s the matter? Since when?', status: 'locked' },
  { id: 'train', title: 'Small talk on the train', short: 'Train', who: 'An older man to Toledo', initials: 'TO', tint: '#fff3d6', minutes: 8, goals: ['Talk about where you’re from', 'Talk about your trip', 'Say goodbye politely'], sampleLine: '¿Es tu primera vez en España?', sampleLineEn: 'Is it your first time in Spain?', status: 'locked' }
];
export const PATH_X = [8, 150, 236, 150, 8, 150, 236, 150];
export const PATH_STEP_Y = 108;

export const CUSTOM_SCENE_IDEAS = [
  { label: 'Returning a jacket', text: 'Returning a jacket that doesn’t fit at a shop in Gran Vía', title: 'Returning a jacket', who: 'Sofía, a shop assistant on Gran Vía', goals: ['Say it doesn’t fit', 'Ask for another size', 'Ask for a refund'] },
  { label: 'Lost my phone', text: 'Telling the police I lost my phone on the metro', title: 'Reporting a lost phone', who: 'Officer Ruiz at a police station near Sol', goals: ['Say what happened', 'Describe your phone', 'Give your contact'] },
  { label: 'Job interview', text: 'A short job interview for a café job', title: 'A café job interview', who: 'Elena, the café manager', goals: ['Talk about experience', 'Say when you can work', 'Ask about pay'] }
];

// ---------- The café conversation (scripted tutor) ----------
export interface TutorLine { es: string; en: string }
export interface Correction { wrong: string; right: string; rightEn: string; example: string; exampleEn: string; kind: 'Grammar' | 'More natural'; why: string; pattern?: string; except?: string; natural?: string }
export interface Option { say: string; keywords: string[]; reply: TutorLine }
export interface Turn { options: Option[]; next: TutorLine; hint: string; completes: number /* objective index done after this turn */ }

export const CAFE = {
  objectives: ['Drink', 'Food', 'Pay'],
  opening: [
    { from: 'tutor', es: '¡Buenos días! Bienvenido a Café Luna. ¿Qué te pongo?', en: 'Good morning! Welcome to Café Luna. What can I get you?' },
    { from: 'learner', text: 'Hola. Quiero un café con leche y un tostada, por favor.', fix: 'un tostada' },
    { from: 'tutor', es: '¡Marchando! ¿La tostada con tomate o con mantequilla?', en: 'Coming right up! Do you want the toast with tomato or with butter?' }
  ],
  objectivesDoneAtStart: 1,
  correction: {
    wrong: 'un tostada', right: 'una tostada', rightEn: 'a piece of toast', example: 'Una tostada con tomate, por favor.', exampleEn: 'A piece of toast with tomato, please.', kind: 'Grammar',
    why: 'Tostada is a feminine word, so it takes “una”, not “un”. Most nouns that end in -a are feminine.',
    pattern: 'una mesa · una cerveza · una galleta', except: 'but: el día, el mapa (the odd ones out)',
    natural: '¿Me pones un café con leche?'
  } as Correction,
  turns: [
    { options: [
        { say: 'Con tomate, por favor.', keywords: ['tomate'], reply: { es: '¡Buena elección! Es la favorita aquí.', en: 'Good choice! It’s the favourite here.' } },
        { say: 'Con mantequilla y mermelada.', keywords: ['mantequilla', 'mermelada'], reply: { es: 'Perfecto, con mantequilla y mermelada.', en: 'Perfect, with butter and jam.' } },
        { say: '¿Qué me recomiendas?', keywords: ['recomiendas', 'recomienda'], reply: { es: 'Te recomiendo con tomate y aceite. ¡Está buenísima!', en: 'I recommend tomato and olive oil. It’s really good!' } }
      ], next: { es: '¿Para tomar aquí o para llevar?', en: 'For here or to take away?' }, hint: 'Try “Con ___, por favor.” (With ___, please.)', completes: 1 },
    { options: [
        { say: 'Para tomar aquí.', keywords: ['aqui'], reply: { es: 'Vale, siéntate donde quieras.', en: 'OK, sit wherever you like.' } },
        { say: 'Para llevar, por favor.', keywords: ['llevar'], reply: { es: 'Vale, te lo pongo para llevar.', en: 'OK, I’ll make it to take away.' } }
      ], next: { es: 'Son cuatro euros con cincuenta. ¿Pagas con tarjeta?', en: 'That’s four fifty. Paying by card?' }, hint: '“Aquí” means here. “Para llevar” means to take away.', completes: 1 },
    { options: [
        { say: 'Sí, con tarjeta.', keywords: ['tarjeta'], reply: { es: '¡Gracias! Que aproveche.', en: 'Thanks! Enjoy your meal.' } },
        { say: 'En efectivo. Aquí tienes.', keywords: ['efectivo'], reply: { es: 'Gracias. Aquí tienes el cambio. ¡Que aproveche!', en: 'Thanks. Here’s your change. Enjoy!' } }
      ], next: { es: '¡Hasta luego!', en: 'See you later!' }, hint: '“Tarjeta” is card, “en efectivo” is cash.', completes: 2 }
  ] as Turn[],
  fallback: { es: '¿Perdona? No te he entendido bien.', en: 'Sorry? I didn’t quite catch that.' },
  typingMs: 1200,
  listenMs: 1800
};

// ---------- Every other scene: a short conversation that fits any situation ----------
/** An option with no keywords accepts anything the learner says. */
export const GENERIC = {
  opening: { es: '¡Hola! ¿En qué te puedo ayudar?', en: 'Hello! How can I help you?' } as TutorLine,
  turns: [
    { options: [
        { say: 'Hola. Un momento, por favor.', keywords: [], reply: { es: 'Claro, sin prisa.', en: 'Of course, no rush.' } },
        { say: '¿Puedes hablar más despacio?', keywords: ['despacio', 'repetir', 'repites'], reply: { es: 'Sí, perdona. Voy más despacio.', en: 'Yes, sorry. I’ll slow down.' } }
      ], next: { es: 'Cuéntame, ¿qué necesitas?', en: 'Tell me, what do you need?' }, hint: 'Try “¿Puedes ___, por favor?” (Can you ___, please?)', completes: 0 },
    { options: [
        { say: 'Necesito ayuda, por favor.', keywords: [], reply: { es: 'Muy bien, te ayudo.', en: 'Very good, I’ll help you.' } },
        { say: 'Tengo una pregunta.', keywords: ['pregunta'], reply: { es: 'Pregunta, pregunta.', en: 'Go ahead, ask.' } }
      ], next: { es: 'Ya está. ¿Necesitas algo más?', en: 'All done. Do you need anything else?' }, hint: 'Start with “Necesito ___” (I need ___).', completes: 1 },
    { options: [
        { say: 'No, eso es todo. Gracias.', keywords: [], reply: { es: '¡De nada! Lo has hecho muy bien.', en: 'You’re welcome! You did really well.' } },
        { say: 'Muchas gracias por todo.', keywords: ['gracias'], reply: { es: '¡A ti! Ha sido un placer.', en: 'Thank you! It’s been a pleasure.' } }
      ], next: { es: '¡Hasta luego!', en: 'See you later!' }, hint: '“Eso es todo” means that’s all.', completes: 2 }
  ] as Turn[]
};

export const REVIEW = {
  minutes: 6, stars: 3, stats: [{ value: '4', label: 'things said' }, { value: '94%', label: 'understood' }, { value: '1', label: 'fix' }],
  skills: [{ name: 'Grammar', score: 4, note: '1 slip' }, { name: 'Vocabulary', score: 5, note: 'Spot on' }, { name: 'Pronunciation', score: 4, note: 'Work on “ll”' }, { name: 'Fluency', score: 3, note: '1.8 s pauses' }],
  fixes: [
    { kind: 'Grammar', wrong: 'un tostada', right: 'una tostada', why: 'Tostada ends in -a and is feminine, so it takes “una”.' },
    { kind: 'More natural', wrong: 'Quiero un café', right: '¿Me pones un café?', why: '“Quiero” is correct but blunt. In Spain, “¿Me pones…?” is how people order at a bar.' }
  ],
  newWords: [
    { es: 'la tostada', en: 'toast', kind: 'noun · feminine', example: 'Una tostada con tomate, por favor.', exampleEn: 'Toast with tomato, please.' },
    { es: 'la mantequilla', en: 'butter', kind: 'noun · feminine', example: '¿Con mantequilla o con tomate?', exampleEn: 'With butter or with tomato?' },
    { es: 'para llevar', en: 'to go', kind: 'phrase', example: '¿Para tomar aquí o para llevar?', exampleEn: 'For here or to take away?' },
    { es: 'en efectivo', en: 'in cash', kind: 'phrase', example: 'En efectivo. Aquí tienes.', exampleEn: 'In cash. Here you are.' },
    { es: 'que aproveche', en: 'enjoy your meal', kind: 'phrase', example: '¡Gracias! Que aproveche.', exampleEn: 'Thanks! Enjoy your meal.' }
  ],
  answersLength: '0:24'
};

export interface Flashcard { es: string; kind: string; en: string; example: string; exampleEn: string; scene: string; tint: string; history: string }
export const REVIEW_TOTAL = 18; // 12 already reviewed earlier today, 6 left
export const FLASHCARDS: Flashcard[] = [
  { es: 'la tostada', kind: 'noun · feminine', en: 'toast', example: 'Una tostada con tomate, por favor.', exampleEn: 'Toast with tomato, please.', scene: 'At a café', tint: '#fff3d6', history: 'Seen 3 times · you mixed up un/una once' },
  { es: 'para llevar', kind: 'phrase', en: 'to take away', example: '¿Para tomar aquí o para llevar?', exampleEn: 'For here or to take away?', scene: 'At a café', tint: '#fff3d6', history: 'New from today’s scene' },
  { es: 'el andén', kind: 'noun · masculine', en: 'the platform', example: 'El tren sale del andén dos.', exampleEn: 'The train leaves from platform two.', scene: 'Metro ticket', tint: '#e8f0ff', history: 'Seen 4 times' },
  { es: '¿me pones…?', kind: 'phrase · Spain', en: 'can I get…?', example: '¿Me pones un café con leche?', exampleEn: 'Can I get a white coffee?', scene: 'At a café', tint: '#fff3d6', history: 'Suggested by Lucía' },
  { es: 'encantada', kind: 'adjective', en: 'nice to meet you', example: '¡Encantada! Soy Ana.', exampleEn: 'Nice to meet you! I’m Ana.', scene: 'Meeting people', tint: '#dcf5ec', history: 'Seen 6 times · almost learned' },
  { es: 'la mantequilla', kind: 'noun · feminine', en: 'butter', example: '¿Con mantequilla o con tomate?', exampleEn: 'With butter or with tomato?', scene: 'At a café', tint: '#fff3d6', history: 'New from today’s scene' }
];
export const GRADES = [
  { id: 'again', label: 'Again', when: 'in 10 min', fly: 'left' },
  { id: 'hard', label: 'Hard', when: 'tomorrow', fly: 'left' },
  { id: 'good', label: 'Got it', when: 'in 4 days', fly: 'right' }
] as const;
export const DECKS = [
  { name: 'At a café', initials: 'CA', tint: '#fff3d6', learned: 24, total: 31 },
  { name: 'Metro and travel', initials: 'MT', tint: '#e8f0ff', learned: 38, total: 42 },
  { name: 'Meeting people', initials: 'MP', tint: '#dcf5ec', learned: 51, total: 52 }
];

export const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const MINUTES_WEEK = [{ day: 'M', min: 16 }, { day: 'T', min: 22 }, { day: 'W', min: 15 }, { day: 'T', min: 9 }, { day: 'F', min: 0 }, { day: 'S', min: 0 }, { day: 'S', min: 0 }];
export const MINUTES_MONTH = [{ day: '1–7', min: 104 }, { day: '8–14', min: 118 }, { day: '15–21', min: 62 }, { day: '22–28', min: 0 }, { day: '29–31', min: 0 }];
export const GOAL_LINES = { week: 15, month: 105 };
export const SKILLS = [{ name: 'Speaking', score: 72, color: '#e4512f' }, { name: 'Listening', score: 81, color: '#0f8a68' }, { name: 'Reading', score: 68, color: '#2d6cf0' }, { name: 'Grammar', score: 59, color: '#e0a100' }];
export const CALENDAR = { monthLabel: 'December', firstCol: 1 /* Dec 1 2026 = Tuesday, Mon-first */, days: 31, doneThrough: 16, today: 17 };
export const TUTOR_INSIGHTS = {
  from: 9,
  items: [
    { kind: 'watch', title: 'un / una mix-ups', detail: '3 times this week, always with words ending in -a. Today’s café scene practises it.' },
    { kind: 'good', title: 'Past tense is clicking', detail: 'You used “fui” and “comí” correctly 8 times in a row.' },
    { kind: 'next', title: 'Numbers slow you down', detail: 'You pause about 2 seconds before prices. We’ll add a quick numbers drill.' }
  ]
};
