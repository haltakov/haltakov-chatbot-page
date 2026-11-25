export type ProjectLink = {
  label: string
  href: string
}

export type Project = {
  slug: string
  name: string
  category: string
  summary: string
  metaDescription?: string
  description: string[]
  links: ProjectLink[]
  image: {
    src: string
    alt: string
    width: number
    height: number
  }
  schemaCategory: string
}

export const projects: Project[] = [
  {
    slug: "simplepost",
    name: "SimplePost",
    category: "Social publishing",
    summary:
      "Draft in ChatGPT or Claude, preview each post, and schedule it across 10 social networks from the same chat.",
    description: [
      "Write a draft with the assistant that already knows your work. SimplePost shows you how the post will look on each network and lets you schedule or publish it from that conversation.",
      "You can also use the standalone web scheduler. The MIT-licensed code includes an MCP server, CLI, HTTP API, and TypeScript SDK.",
    ],
    links: [
      { label: "Visit SimplePost", href: "https://simplepost.social" },
      { label: "Developer platform", href: "https://simplepost.dev" },
      { label: "Source code", href: "https://github.com/simple-post/core" },
    ],
    image: {
      src: "/images/simple-post-launch.jpg",
      alt: "A social post preview in the SimplePost chat app",
      width: 1270,
      height: 760,
    },
    schemaCategory: "BusinessApplication",
  },
  {
    slug: "simple-muscle",
    name: "Simple Muscle",
    category: "Fitness",
    summary:
      "Plan workouts with ChatGPT or Claude, log sets on your iPhone or Apple Watch, and ask your assistant to adjust your next session.",
    description: [
      "Tell ChatGPT or Claude your goals, available equipment, and training schedule. Your assistant can save a plan to Simple Muscle, review the sets you log on iPhone or Apple Watch, and adjust upcoming workouts.",
      "The app includes more than 400 exercises with videos and instructions. At the gym, you can see your previous numbers and log a set from your phone, lock screen, or watch.",
    ],
    links: [
      { label: "Visit Simple Muscle", href: "https://simplemuscle.ai" },
    ],
    image: {
      src: "/images/simple-muscle-launch.jpg",
      alt: "Simple Muscle workout plan, set logger, and Apple Watch controls",
      width: 1270,
      height: 760,
    },
    schemaCategory: "HealthApplication",
  },
  {
    slug: "simple-listen",
    name: "Simple Listen",
    category: "Personal audio",
    summary:
      "Turn articles, newsletters, and long AI answers into narrated episodes in your private feed. Listen in the podcast app you already use.",
    description: [
      "I built Simple Listen for the time I spend driving, pushing a stroller, or doing chores. Forward a newsletter, send an article link, paste your notes, or share research from your AI assistant.",
      "Choose a narration voice and subscribe to your private feed in Apple Podcasts, Overcast, Pocket Casts, or another podcast player. New episodes arrive in the same feed.",
    ],
    links: [
      { label: "Visit Simple Listen", href: "https://simplelisten.com" },
    ],
    image: {
      src: "/images/simple-listen-launch.jpg",
      alt: "A Simple Listen feed playing in Apple Podcasts",
      width: 1270,
      height: 760,
    },
    schemaCategory: "MultimediaApplication",
  },
  {
    slug: "simple-unmark",
    name: "Simple Unmark",
    category: "AI text tools",
    summary:
      "Strip invisible characters and rephrase text to reduce statistical watermark patterns. Private mode keeps the input and output out of the database and analytics.",
    description: [
      "Paste text to remove invisible Unicode characters. Simple Unmark then uses a different model to rephrase it while aiming to preserve the meaning and facts. This changes the word choices that carry statistical watermarks such as SynthID Text and textGrain.",
      "In private mode, the default, neither submitted text nor rewritten output is saved in the database or analytics.",
    ],
    links: [
      { label: "Visit Simple Unmark", href: "https://simpleunmark.com" },
    ],
    image: {
      src: "/images/simple-unmark-launch.jpg",
      alt: "Original and rewritten text side by side in Simple Unmark",
      width: 1270,
      height: 760,
    },
    schemaCategory: "UtilitiesApplication",
  },
  {
    slug: "simple-photo",
    name: "Simple Photo",
    category: "Photography",
    summary:
      "AI picks the best shots from your camera roll, hides near-duplicates, and groups photos and videos into a gallery you can review and share.",
    description: [
      "I first built Simple Photo to share travel stories with family and friends. After a trip, I could spend hours picking photos before I even started putting the gallery together.",
      "Simple Photo picks strong shots, hides near-duplicates, and groups photos and videos into sections. Use the built-in assistant or connect ChatGPT or Claude. Review the selections, rearrange the gallery, then share it publicly, by unlisted link, or by invitation.",
    ],
    links: [
      { label: "Visit Simple Photo", href: "https://simple.photo" },
      {
        label: "California road trip",
        href: "https://simple.photo/haltakov/california-trip/",
      },
      { label: "Source code", href: "https://github.com/SimplePhotoGallery/core" },
    ],
    image: {
      src: "/images/simple-photo-launch.jpg",
      alt: "Trip photos grouped by place in Simple Photo",
      width: 1270,
      height: 760,
    },
    schemaCategory: "PhotographyApplication",
  },
  {
    slug: "simple-photo-gallery-core",
    name: "Simple Photo Gallery Core",
    category: "Open source · Photography",
    summary:
      "The open-source version of Simple Photo: a CLI that builds static galleries you can self-host.",
    description: [
      "Simple Photo Gallery Core scans a folder of photos and videos, creates optimized thumbnails, and generates a responsive static gallery website.",
      "It is free and open source under the MIT license. You can use the default theme, create your own theme, and host the generated gallery anywhere.",
    ],
    links: [
      {
        label: "View the source code",
        href: "https://github.com/SimplePhotoGallery/core",
      },
      {
        label: "View the npm package",
        href: "https://www.npmjs.com/package/simple-photo-gallery",
      },
      { label: "Try the hosted version", href: "https://simple.photo" },
    ],
    image: {
      src: "https://raw.githubusercontent.com/SimplePhotoGallery/core/main/docs/images/simple-photo-gallery-demo.jpg",
      alt: "A gallery generated by the open-source Simple Photo Gallery Core tool",
      width: 2048,
      height: 1388,
    },
    schemaCategory: "PhotographyApplication",
  },
  {
    slug: "leoline",
    name: "Leoline",
    category: "Stories for kids",
    summary:
      "Kids tell Leoline what they want to hear. The orange rabbit tells a story aloud, using the age, interests, and story rules their parents choose.",
    description: [
      "My son loved asking voice assistants for stories, but they often cut him off when he paused to think. Leoline gives children time to finish describing the adventure they have in mind.",
      "Children can talk to the orange rabbit before they can read or write. Parents can set the language level and choose themes to encourage or avoid across chapters.",
    ],
    links: [{ label: "Visit Leoline", href: "https://leoline.fun" }],
    image: {
      src: "/images/leoline-launch.jpg",
      alt: "Leoline’s orange rabbit inviting a child to start a story",
      width: 1270,
      height: 760,
    },
    schemaCategory: "EntertainmentApplication",
  },
  {
    slug: "confidential-api-key",
    name: "Confidential API Keys",
    category: "Open source · Confidential computing",
    summary:
      "A reference implementation for using third-party API keys without exposing them to the service provider.",
    description: [
      "Some restricted API keys still expose more data than a service needs. This project demonstrates a safer pattern using a Stripe API key and MRR calculation as a concrete example.",
      "The key is encrypted with Google Cloud KMS and can only be decrypted by reviewed code running inside Google Confidential Space. Hardware-backed attestation verifies the isolated environment and the exact container before access is granted.",
    ],
    links: [
      {
        label: "View the source code",
        href: "https://github.com/haltakov/confidential-api-key",
      },
    ],
    image: {
      src: "https://raw.githubusercontent.com/haltakov/confidential-api-key/main/docs/confidential-api-flow.png",
      alt: "Confidential API key usage flow using Google Confidential Space and KMS",
      width: 3264,
      height: 2144,
    },
    schemaCategory: "DeveloperApplication",
  },
  {
    slug: "chatbot-page",
    name: "chatbot-page",
    category: "Open source",
    summary:
      "The reusable React package behind this chatbot-style personal website.",
    metaDescription:
      "chatbot-page is the open-source React package behind this chatbot-style website, with Markdown answers, an LLM backend, and vector search support.",
    description: [
      "chatbot-page turns a personal or company homepage into a familiar chat interface.",
      "It supports answers stored in Markdown, an LLM backend, and retrieval from a vector store. This website is the production example.",
    ],
    links: [
      { label: "Open the chatbot", href: "/" },
      { label: "Source code", href: "https://github.com/haltakov/chatbot-page" },
      { label: "npm package", href: "https://www.npmjs.com/package/chatbot-page" },
    ],
    image: {
      src: "/images/og-image.jpg",
      alt: "Vlad's Chatbot Page",
      width: 1200,
      height: 630,
    },
    schemaCategory: "DeveloperApplication",
  },
  {
    slug: "creafex-lab",
    name: "Creafex Lab",
    category: "Company",
    summary:
      "My company for building independent software products and working with other teams.",
    metaDescription:
      "Creafex Lab is Vladimir Haltakov's independent product company, building focused software products and collaborating on AI and developer tools.",
    description: [
      "Creafex Lab is the company behind SimplePost, Simple Muscle, Simple Listen, Simple Unmark, Simple Photo, and Leoline.",
      "It is also how I work with other companies on AI products, developer tools, and software engineering.",
    ],
    links: [{ label: "Visit Creafex Lab", href: "https://creafexlab.com" }],
    image: {
      src: "https://creafexlab.com/social.jpg",
      alt: "Creafex Lab",
      width: 1200,
      height: 630,
    },
    schemaCategory: "BusinessApplication",
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/haltakov" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/haltakov/" },
  { label: "X", href: "https://x.com/haltakov" },
  { label: "Bluesky", href: "https://bsky.app/profile/haltakov.net" },
]
