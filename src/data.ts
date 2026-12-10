export const profile = {
    name: "Ayush Varshney",
    title: "Game Developer",
    tagline: "Unity · Cocos Creator · PixiJS · C# · TypeScript",
    summary:
      "4+ years building and shipping slot and casual games for client platforms. I own game logic end to end, from animation to RTP accuracy verification, and I use React and TypeScript to build UI and companion web tools.",
    email: "ayush.varshney2496@gmail.com",
    github: "https://github.com/AyushV10",
    linkedin: "https://linkedin.com/in/ayush-varshney-24101996",
    resume: "/AyushVarshney_Resume.pdf",
  }
  export type Job = {
    role: string
    company: string
    period: string
    stack: string[]
    points: string[]
  }
  
  export const experience: Job[] = [
    {
      role: "Software Developer (Frontend)",
      company: "Chetu India Pvt Ltd",
      period: "Dec 2024 – Aug 2026",
      stack: ["TypeScript", "Cocos Creator", "Figma"],
      points: [
        "Designed and developed slot games for client projects using Cocos Creator and TypeScript, writing maintainable, production-ready game logic.",
        "Translated Figma designs into UI components and integrated them with game front-ends for client-facing gaming platforms.",
        "Worked directly with clients to gather requirements and deliver features across the game development lifecycle.",
      ],
    },
    {
      role: "Frontend Developer",
      company: "AnymaPlay",
      period: "May 2024 – Nov 2024",
      stack: ["C#", "Unity", "TypeScript"],
      points: [
        "Developed slot games in Unity and C#, implementing game logic and integrating UI elements for client titles.",
        "Built supporting web applications, following version-control best practices in GitLab.",
      ],
    },
    {
      role: "Game Developer",
      company: "Gamix Labs",
      period: "Jul 2023 – Mar 2024",
      stack: ["C#", "Unity", "Cocos"],
      points: [
        "Designed and implemented slot games using Unity and Cocos, owning game logic end to end.",
        "Coordinated with a small team of developers to design and ship slot game titles for clients.",
        "Built supporting web applications using JavaScript.",
      ],
    },
    {
      role: "Game Developer",
      company: "Algomics Technologies Pvt Ltd",
      period: "Feb 2022 – Jul 2023",
      stack: ["C#", "Unity", "PixiJS", "TypeScript"],
      points: [
        "Developed and maintained the frontend for slot games, including ownership of legacy codebases.",
        "Implemented animations using PixiJS and verified RTP accuracy through game simulation.",
        "Built a 3D game using Unity.",
      ],
    },
  ]

  export type Project = {
    title: string
    description: string
    tech: string[]
    github?: string
    live?: string
    image?: string
  }
  
  export const projects: Project[] = [
    {
        title: "Fruits Bonanza (PixiJS Slot)",
        description:
          "A browser-based 5-reel slot game built with PixiJS. It uses a single payline, and a win is triggered when matching symbols land on the middle line. The HUD shows win, pay, credit and bet.",
        tech: ["PixiJS", "JavaScript"],
        github: "https://github.com/AyushV10/SlotGame2",
        image: "/projects/fruits-bonanza.png",
    },
    {
      title: "Slot Game (Unity)",
      description:
        "A slot game built in Unity with C#, covering reel logic, win evaluation, and UI.",
      tech: ["Unity", "C#"],
      github: "https://github.com/AyushV10/SlotGameUnity",
      image: "/projects/slot-unity.png",
    },
    {
      title: "Cube Runner",
      description:
        "A runner-style game where you dodge obstacles as speed increases.",
      tech: ["Unity", "C#"],
      github: "https://github.com/AyushV10/Cuberunner",
      image: "/projects/cube-runner.png"

    },
    {
      title: "StocksToday",
      description:
        "A live stock tracking web app built with React, deployed on GitHub Pages.",
      tech: ["React", "JavaScript"],
      github: "https://github.com/AyushV10/StocksTodayReact",
      image: "/projects/stocks-today.png",
      live: "https://ayushv10.github.io/StocksTodayReact",
      
    },
  ]

  export const skills = [
    {
      group: "Game Engines & Frameworks",
      items: ["Unity", "Cocos Creator", "Cocos2d", "PixiJS"],
    },
    {
      group: "Languages",
      items: ["C#", "TypeScript", "JavaScript", "Java", "HTML", "CSS"],
    },
    {
      group: "Game Development",
      items: ["Game Logic", "RTP Design & Verification", "Animation", "Slot Games"],
    },
    {
      group: "Web & Tools",
      items: ["React", "Figma", "Git", "GitLab", "GitHub"],
    },
  ]