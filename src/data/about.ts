export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "ru", label: "Русский" },
  { code: "hy", label: "Հայերեն" },
] as const;

export type Language = (typeof LANGUAGES)[number]["code"];

interface TimelineItem {
  period: string;
  title: string;
  place: string;
  text: string;
}

interface AboutContent {
  role: string;
  location: string;
  headings: { about: string; experience: string; education: string; sport: string };
  title: string;
  paragraphs: string[];
  experience: TimelineItem[];
  education: TimelineItem[];
  sport: string[];
}

/** Every text on the About page, per language. */
export const ABOUT: Record<Language, AboutContent> = {
  en: {
    role: "Full Stack Developer",
    location: "Yerevan, Armenia",
    headings: { about: "About Me", experience: "Experience", education: "Education", sport: "Sport" },
    title: "Hi, I'm Ashot — a Full Stack Developer",
    paragraphs: [
      "I'm a full stack developer based in Yerevan, Armenia, with 3+ years of experience. I build web applications end to end — from React and TypeScript frontends to Node.js/Express APIs backed by PostgreSQL, MongoDB and Redis.",
      "I've shipped production applications including authentication systems, e-commerce platforms and real-time communication tools. I work confidently across the whole stack: UI, state management, REST API design, database modeling, caching and deployment with Docker. I'm currently working on machine learning and neural networks in Python (the Sigmora project).",
      "I value clean, maintainable code, teamwork and solving real problems. Every project in my portfolio is a challenge I took from concept to deployment.",
    ],
    experience: [
      {
        period: "2026 — Present",
        title: "AI / ML Developer — Sigmora",
        place: "Personal project",
        text: "Developing a machine learning system that finds entry points for spot crypto trading. Stack: Python, FastAPI, pandas, NumPy and DuckDB; models built with LightGBM and scikit-learn (MLP neural network). Real-time Binance data over WebSocket and a historical archive of 7+ years. Strict model validation: walk-forward testing, deflated Sharpe ratio and comparison against 1,000 random portfolios. Dashboard built with React 19, TypeScript, Vite and Tailwind CSS.",
      },
      {
        period: "2023 — Present",
        title: "Full Stack Developer",
        place: "Production projects & freelance",
        text: "Building web applications end to end with React, TypeScript and Redux Toolkit; REST APIs on Node.js/Express with JWT authentication; PostgreSQL, MongoDB and Redis caching; real-time features with Socket.io; testing with Jest. Deploying with Docker, Firebase and AWS; managing servers over SSH and Cloudflare (DNS, SSL/HTTPS, CDN, protection). Using AI tools (Claude, Codex, Cursor) to speed up development.",
      },
      {
        period: "2023 — Present",
        title: "JavaScript Instructor",
        place: "Online courses",
        text: "Teaching JavaScript, TypeScript, React, Node.js, Git/GitHub and Docker to beginner and intermediate students. Creating learning materials and hands-on projects.",
      },
    ],
    education: [
      {
        period: "2023 — 2024",
        title: "Diploma — Full-Stack Web Development",
        place: "Cube Academy",
        text: "Completed a full-stack web development program at one of the leading IT schools in Yerevan.",
      },
      {
        period: "Not completed",
        title: "Computer Science",
        place: "Artsakh State University",
        text: "Studied core computer science: algorithms, data structures, networking, databases and software engineering principles. Studies were interrupted by the Artsakh war.",
      },
    ],
    sport: ["Champion of Armenia in boxing", "Named among the top 10 athletes of Armenia"],
  },

  ru: {
    role: "Full Stack разработчик",
    location: "Ереван, Армения",
    headings: { about: "Обо мне", experience: "Опыт работы", education: "Образование", sport: "Спорт" },
    title: "Привет, я Ашот — Full Stack разработчик",
    paragraphs: [
      "Более 3 лет создаю веб-приложения от начала до конца — от фронтенда на React и TypeScript до API на Node.js/Express с PostgreSQL, MongoDB и Redis. Живу и работаю в Ереване, Армения.",
      "За это время выпустил production-приложения: системы аутентификации, e-commerce платформы и инструменты для общения в реальном времени. Уверенно работаю на всём стеке: UI, state management, проектирование REST API, моделирование баз данных, кэширование и деплой с Docker. Сейчас занимаюсь машинным обучением и нейросетями на Python (проект Sigmora).",
      "Ценю чистый, поддерживаемый код, работу в команде и решение реальных задач. Каждый проект в портфолио — задача, пройденная от идеи до деплоя.",
    ],
    experience: [
      {
        period: "2026 — н. в.",
        title: "AI / ML разработчик — Sigmora",
        place: "Собственный проект",
        text: "Разрабатываю систему машинного обучения, которая находит точки входа для спотовой торговли криптовалютой. Стек: Python, FastAPI, pandas, NumPy и DuckDB; модели на LightGBM и scikit-learn (нейросеть MLP). Данные Binance в реальном времени через WebSocket и исторический архив за 7+ лет. Строгая проверка моделей: walk-forward тестирование, deflated Sharpe ratio и сравнение с 1000 случайных портфелей. Дашборд на React 19, TypeScript, Vite и Tailwind CSS.",
      },
      {
        period: "2023 — н. в.",
        title: "Full Stack разработчик",
        place: "Production-проекты и фриланс",
        text: "Разрабатываю веб-приложения от начала до конца на React, TypeScript и Redux Toolkit; REST API на Node.js/Express с JWT-аутентификацией; PostgreSQL, MongoDB и кэширование в Redis; функции реального времени на Socket.io; тестирование на Jest. Деплой с Docker, Firebase и AWS; администрирование серверов по SSH и Cloudflare (DNS, SSL/HTTPS, CDN, защита). Использую AI-инструменты (Claude, Codex, Cursor) для ускорения разработки.",
      },
      {
        period: "2023 — н. в.",
        title: "Преподаватель JavaScript",
        place: "Онлайн-курсы",
        text: "Преподаю JavaScript, TypeScript, React, Node.js, Git/GitHub и Docker студентам начального и среднего уровня. Создаю учебные материалы и практические проекты.",
      },
    ],
    education: [
      {
        period: "2023 — 2024",
        title: "Диплом — Full-Stack веб-разработка",
        place: "Cube Academy",
        text: "Окончил программу full-stack веб-разработки в одной из ведущих IT-школ Еревана.",
      },
      {
        period: "Не окончено",
        title: "Информатика (Computer Science)",
        place: "Арцахский государственный университет",
        text: "Изучал основы информатики: алгоритмы, структуры данных, компьютерные сети, базы данных и принципы разработки ПО. Учёба прервалась из-за Арцахской войны.",
      },
    ],
    sport: ["Чемпион Армении по боксу", "Входил в десятку лучших спортсменов Армении"],
  },

  hy: {
    role: "Full Stack ծրագրավորող",
    location: "Երևան, Հայաստան",
    headings: { about: "Իմ մասին", experience: "Աշխատանքային փորձ", education: "Կրթություն", sport: "Սպորտ" },
    title: "Ողջույն, ես Աշոտն եմ՝ Full Stack ծրագրավորող",
    paragraphs: [
      "Full Stack ծրագրավորող եմ Երևանից՝ 3+ տարվա փորձով։ Մշակում եմ վեբ հավելվածներ սկզբից մինչև վերջ՝ React և TypeScript frontend-ից մինչև Node.js/Express API-ներ՝ PostgreSQL, MongoDB և Redis տվյալների բազաներով։",
      "Թողարկել եմ production հավելվածներ, այդ թվում՝ նույնականացման համակարգեր, էլեկտրոնային առևտրի հարթակներ և իրական ժամանակում հաղորդակցման գործիքներ։ Ազատ տիրապետում եմ ամբողջ ստեկին՝ UI, state management, REST API-ների նախագծում, տվյալների բազաների մոդելավորում, քեշավորում և deployment՝ Docker-ով։ Այժմ զբաղվում եմ մեքենայական ուսուցմամբ և նեյրոնային ցանցերով Python-ով (Sigmora նախագիծ)։",
      "Կարևորում եմ մաքուր, պահպանվող կոդը, թիմային աշխատանքը և իրական խնդիրների լուծումը։ Պորտֆոլիոյի յուրաքանչյուր նախագիծ խնդիր է, որը հասցրել եմ գաղափարից մինչև թողարկում։",
    ],
    experience: [
      {
        period: "2026 — ներկա",
        title: "AI / ML ծրագրավորող — Sigmora",
        place: "Անձնական նախագիծ",
        text: "Մշակում եմ մեքենայական ուսուցման համակարգ, որը գտնում է մուտքի կետեր կրիպտոարժույթի spot առևտրի համար։ Ստեկ՝ Python, FastAPI, pandas, NumPy և DuckDB, մոդելներ՝ LightGBM և scikit-learn (MLP նեյրոնային ցանց)։ Binance-ի տվյալներ իրական ժամանակում՝ WebSocket-ով, և 7+ տարվա պատմական արխիվ։ Մոդելների խիստ ստուգում՝ walk-forward թեստավորում, deflated Sharpe ratio և համեմատում 1000 պատահական պորտֆելի հետ։ Dashboard՝ React 19, TypeScript, Vite և Tailwind CSS։",
      },
      {
        period: "2023 — ներկա",
        title: "Full Stack ծրագրավորող",
        place: "Production նախագծեր և freelance",
        text: "Մշակում եմ վեբ հավելվածներ սկզբից մինչև վերջ՝ React, TypeScript և Redux Toolkit, REST API-ներ Node.js/Express-ով՝ JWT նույնականացմամբ, PostgreSQL, MongoDB և քեշավորում Redis-ով, իրական ժամանակի ֆունկցիաներ Socket.io-ով, թեստավորում Jest-ով։ Deployment՝ Docker, Firebase և AWS, սերվերների կառավարում SSH-ով և Cloudflare (DNS, SSL/HTTPS, CDN, պաշտպանություն)։ Մշակումն արագացնելու համար օգտագործում եմ AI գործիքներ (Claude, Codex, Cursor)։",
      },
      {
        period: "2023 — ներկա",
        title: "JavaScript-ի դասախոս",
        place: "Առցանց դասընթացներ",
        text: "Դասավանդում եմ JavaScript, TypeScript, React, Node.js, Git/GitHub և Docker սկսնակ և միջին մակարդակի ուսանողներին։ Ստեղծում եմ ուսումնական նյութեր և գործնական նախագծեր։",
      },
    ],
    education: [
      {
        period: "2023 — 2024",
        title: "Դիպլոմ — Full-Stack վեբ ծրագրավորում",
        place: "Cube Academy",
        text: "Ավարտել եմ full-stack վեբ ծրագրավորման ծրագիրը Երևանի առաջատար IT դպրոցներից մեկում։",
      },
      {
        period: "Չավարտված",
        title: "Ինֆորմատիկա (Computer Science)",
        place: "Արցախի պետական համալսարան",
        text: "Ուսումնասիրել եմ ինֆորմատիկայի հիմունքները՝ ալգորիթմներ, տվյալների կառուցվածքներ, համակարգչային ցանցեր, տվյալների բազաներ և ծրագրային ճարտարագիտության սկզբունքներ։ Ուսումն ընդհատվել է Արցախյան պատերազմի պատճառով։",
      },
    ],
    sport: ["Հայաստանի չեմպիոն բռնցքամարտում", "Ընդգրկվել եմ Հայաստանի լավագույն 10 մարզիկների ցանկում"],
  },
};
