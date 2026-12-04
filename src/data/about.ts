export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "ru", label: "Русский" },
  { code: "hy", label: "Հայերեն" },
] as const;

export type Language = (typeof LANGUAGES)[number]["code"];

export const ABOUT_TEXTS: Record<Language, { title: string; paragraphs: string[] }> = {
  en: {
    title: "Hi, I'm Ashot — a Full Stack Developer",
    paragraphs: [
      "I'm a full stack developer with 3+ years of experience, based in Yerevan, Armenia. I build web applications end-to-end — from React frontends with TypeScript to Node.js/Express APIs backed by PostgreSQL, MongoDB, and Redis.",
      "I've shipped production applications including authentication systems, e-commerce platforms, and real-time communication tools. I'm comfortable across the entire stack: UI design, state management, REST API design, database modeling, caching, and deployment with Docker. Now I'm working on machine learning and neural networks in Python (Sigmora project).",
      "I believe in writing clean, maintainable code, working as a team and solving real problems. Every project in my portfolio represents a challenge I tackled from concept to deployment.",
    ],
  },

  ru: {
    title: "Привет, я Ашот — Full Stack разработчик",
    paragraphs: [
      "Я full stack разработчик с опытом более 3 лет из Еревана, Армения. Создаю веб-приложения от начала до конца — от React-фронтенда с TypeScript до Node.js/Express API с PostgreSQL, MongoDB и Redis.",
      "Я выпустил production-приложения, включая системы аутентификации, e-commerce платформы и инструменты реального времени. Работаю уверенно на всём стеке: UI, state management, REST API, моделирование баз данных, кэширование и деплой с Docker. Сейчас занимаюсь машинным обучением и нейросетями на Python (проект Sigmora).",
      "Я верю в чистый, поддерживаемый код, работу в команде и решение реальных задач. Каждый проект в моём портфолио — это вызов, который я принял от концепции до деплоя.",
    ],
  },

  hy: {
    title: "Ողջույն, ես Աշոտն եմ՝ Full Stack ծրագրավորող",
    paragraphs: [
      "Ես Full-stack ծրագրավորող եմ Երևանից՝ 3+ տարվա փորձով։ Մշակում եմ վեբ հավելվածներ սկզբից մինչև վերջ՝ React frontend-ից (TypeScript-ով) մինչև Node.js/Express API-ներ, որոնք աշխատում են PostgreSQL, MongoDB և Redis տվյալների բազաներով։ ",
      "Իմ փորձառությունը ներառում է պատրաստի պրոդուկտների թողարկում, այդ թվում՝ նույնականացման համակարգեր (authentication), էլեկտրոնային առևտրի հարթակներ և իրական ժամանակում հաղորդակցման գործիքներ։ Ազատ տիրապետում եմ ամբողջ ստեկին՝ UI դիզայն, state management, REST API-ների նախագծում, տվյալների բազաների մոդելավորում, քեշավորում և դեպլոյ (deployment)՝ Docker-ի կիրառմամբ։ Այժմ զբաղվում եմ մեքենայական ուսուցմամբ և նեյրոնային ցանցերով Python-ով (Sigmora նախագիծ)։",
      "Կողմնակից եմ մաքուր, պահպանվող կոդ գրելուն, թիմային աշխատանքին և իրական խնդիրներ լուծելուն։ Իմ պորտֆոլիոյի յուրաքանչյուր նախագիծ մի մարտահրավեր է, որը ես հաղթահարել եմ՝ գաղափարից մինչև վերջնական թողարկում"
    ],
  },
};

export const EXPERIENCE = [
  {
    period: "2026 — Present",
    title: "AI / ML Developer — Sigmora",
    place: "Personal Project (working title \"Sigmora\")",
    text: "Building a neural network and machine learning program that will provide entry points for spot crypto trading. Python, FastAPI, pandas, NumPy and DuckDB; models with LightGBM and scikit-learn (MLP neural network). Real-time Binance data over WebSocket and a 7+ year historical archive. Strict model validation: walk-forward, deflated Sharpe ratio, comparison against 1000 random accounts. Dashboard in React 19, TypeScript, Vite and Tailwind CSS.",
  },
  {
    period: "2023 — Present",
    title: "Full Stack Developer",
    place: "Production Projects & Freelance",
    text: "Building end-to-end web applications with React, TypeScript and Redux Toolkit; Node.js/Express REST APIs with JWT authentication; PostgreSQL, MongoDB and Redis caching; real-time features with Socket.io and testing with Jest. Deploying with Docker, Firebase and AWS, managing servers over SSH and Cloudflare (DNS, SSL/HTTPS, CDN, protection). Using AI tools (Claude, Codex, Cursor) to speed up development.",
  },
  {
    period: "2023 — Present",
    title: "JavaScript Instructor",
    place: "Online Courses",
    text: "Teaching JavaScript, TypeScript, React, Node.js, Git/GitHub and Docker to beginner and intermediate students. Creating learning materials and hands-on projects.",
  },
];

export const EDUCATION = [
  {
    period: "2023 — 2024",
    title: "Diploma — Full-Stack Web Development",
    place: "Cube Academy",
    text: "Completed a full-stack web development program at one of the best IT schools in Yerevan.",
  },
  {
    period: "Incomplete",
    title: "Computer Science",
    place: "Artsakh State University",
    text: "Studied core CS fundamentals including algorithms, data structures, networking, databases, and software engineering principles. Studies were interrupted by the Artsakh war.",
  },
];

/** As in the CV ("Sport"). */
export const SPORT = ["Champion of Armenia in boxing", "Named among the top 10 athletes of Armenia"];
