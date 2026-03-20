export const locales = ["en", "zh"] as const;

export type Locale = (typeof locales)[number];

export type LocalizedText = Record<Locale, string>;

export type NavItem = {
  href: string;
  label: LocalizedText;
};

export type WorkImage = {
  id: string;
  alt: LocalizedText;
  tone: string;
  aspect: "portrait" | "landscape" | "square";
};

export type WorkEntry = {
  slug: string;
  year: string;
  location: LocalizedText;
  tags: string[];
  title: LocalizedText;
  blurb: LocalizedText;
  description: LocalizedText;
  coverTone: string;
  images: WorkImage[];
};

export type SiteContent = {
  brand: {
    name: string;
    tagline: LocalizedText;
    intro: LocalizedText;
    description: LocalizedText;
  };
  navigation: NavItem[];
  home: {
    kicker: LocalizedText;
    manifesto: LocalizedText;
    statement: LocalizedText;
    featuredLabel: LocalizedText;
    storyLabel: LocalizedText;
    storyBlocks: Array<{
      title: LocalizedText;
      body: LocalizedText;
    }>;
    callToAction: LocalizedText;
    secondaryAction: LocalizedText;
  };
  about: {
    heading: LocalizedText;
    body: LocalizedText[];
    metrics: Array<{
      value: string;
      label: LocalizedText;
    }>;
  };
  contact: {
    heading: LocalizedText;
    intro: LocalizedText;
    cards: Array<{
      label: LocalizedText;
      value: string;
      href: string;
    }>;
  };
  social: Array<{
    label: string;
    href: string;
  }>;
};

export const siteContent: SiteContent = {
  brand: {
    name: "Atelier Lumiere",
    tagline: {
      en: "Photography for memory, atmosphere, and identity.",
      zh: "为记忆、氛围与身份而拍摄。"
    },
    intro: {
      en: "Experimental portrait and editorial photography shaped by stillness, tension, and cinematic light.",
      zh: "以静默、张力与电影化光线为核心的实验肖像与编辑摄影。"
    },
    description: {
      en: "Atelier Lumiere is a bilingual portfolio site for a photographer building a distinctive personal brand through image-led storytelling.",
      zh: "Atelier Lumiere 是一个双语摄影师个人网站，以影像叙事建立鲜明的个人品牌。"
    }
  },
  navigation: [
    {
      href: "",
      label: { en: "Home", zh: "首页" }
    },
    {
      href: "/work",
      label: { en: "Work", zh: "作品" }
    },
    {
      href: "/about",
      label: { en: "About", zh: "关于" }
    },
    {
      href: "/contact",
      label: { en: "Contact", zh: "联系" }
    }
  ],
  home: {
    kicker: {
      en: "Personal brand site for a contemporary photographer",
      zh: "当代摄影师的个人品牌站点"
    },
    manifesto: {
      en: "Images that feel like fragments from a dream you can almost remember.",
      zh: "像是梦境碎片般的影像，介于记得与遗忘之间。"
    },
    statement: {
      en: "This portfolio frames portraiture, fashion, and quiet documentary moments as emotional architecture. Each series is designed to feel immersive, tactile, and unmistakably authored.",
      zh: "这个作品集将肖像、时尚与静谧纪实片段视作情绪建筑来呈现。每个系列都追求沉浸、触感与鲜明的作者性。"
    },
    featuredLabel: {
      en: "Selected Series",
      zh: "精选系列"
    },
    storyLabel: {
      en: "Approach",
      zh: "创作方法"
    },
    storyBlocks: [
      {
        title: {
          en: "Light as tension",
          zh: "把光线当作张力"
        },
        body: {
          en: "I use contrast and negative space to make portraits feel suspended between intimacy and distance.",
          zh: "我用反差与留白，让肖像停留在亲密与疏离之间。"
        }
      },
      {
        title: {
          en: "Movement as trace",
          zh: "把动作当作痕迹"
        },
        body: {
          en: "Blur, breath, and unfinished gestures become part of the image rather than mistakes to remove.",
          zh: "模糊、呼吸与未完成的动作不被视作错误，而是画面的一部分。"
        }
      },
      {
        title: {
          en: "Narrative as atmosphere",
          zh: "把叙事当作氛围"
        },
        body: {
          en: "Every frame is part of a wider emotional sequence, inviting viewers to stay longer and read between images.",
          zh: "每一帧都属于更大的情绪序列，邀请观者在图像之间停留与阅读。"
        }
      }
    ],
    callToAction: {
      en: "View the portfolio",
      zh: "进入作品集"
    },
    secondaryAction: {
      en: "Start a conversation",
      zh: "发起合作"
    }
  },
  about: {
    heading: {
      en: "A practice built around atmosphere, restraint, and authorship.",
      zh: "围绕氛围、克制与作者性展开的创作实践。"
    },
    body: [
      {
        en: "I photograph people, garments, and spaces with a cinematic instinct. The work lives between editorial polish and personal memory, balancing composure with vulnerability.",
        zh: "我以电影般的直觉拍摄人物、服饰与空间。作品游走于编辑影像的精致与私人记忆的温度之间，在克制与脆弱里寻找平衡。"
      },
      {
        en: "This site is designed as an extension of that language: immersive but focused, expressive but readable, with motion that supports the work rather than distracting from it.",
        zh: "这个网站被设计成创作语言的延伸：沉浸但聚焦，表达性强却保持清晰，动效服务作品本身，而不是喧宾夺主。"
      }
    ],
    metrics: [
      {
        value: "12",
        label: {
          en: "Editorial and portrait series",
          zh: "组编辑与肖像系列"
        }
      },
      {
        value: "06",
        label: {
          en: "Cities photographed across Asia and Europe",
          zh: "座跨越亚洲与欧洲的拍摄城市"
        }
      },
      {
        value: "24h",
        label: {
          en: "Average response time for commissions",
          zh: "平均合作回复时间"
        }
      }
    ]
  },
  contact: {
    heading: {
      en: "Let’s shape something atmospheric together.",
      zh: "一起完成一组有氛围感的作品。"
    },
    intro: {
      en: "Available for portraits, editorial commissions, campaigns, and creative collaborations. For project inquiries, include your timeline, city, and visual direction.",
      zh: "可承接肖像、编辑拍摄、品牌企划与创意合作。联系时建议附上时间、城市与视觉方向。"
    },
    cards: [
      {
        label: { en: "Email", zh: "邮箱" },
        value: "studio@atelierlumiere.com",
        href: "mailto:studio@atelierlumiere.com"
      },
      {
        label: { en: "Instagram", zh: "Instagram" },
        value: "@atelierlumiere",
        href: "https://instagram.com/atelierlumiere"
      },
      {
        label: { en: "Based in", zh: "常驻城市" },
        value: "Shanghai / Seoul / Paris",
        href: "#"
      }
    ]
  },
  social: [
    { label: "Instagram", href: "https://instagram.com/atelierlumiere" },
    { label: "Behance", href: "https://behance.net/atelierlumiere" },
    { label: "Are.na", href: "https://are.na/atelierlumiere" }
  ]
};

export const works: WorkEntry[] = [
  {
    slug: "nocturne-veil",
    year: "2025",
    location: { en: "Seoul", zh: "首尔" },
    tags: ["Portrait", "Editorial", "Night"],
    title: { en: "Nocturne Veil", zh: "夜幕之纱" },
    blurb: {
      en: "Low-light portraits tracing the fragile edge between softness and defiance.",
      zh: "一组低照度肖像，描摹柔软与倔强之间的脆弱边界。"
    },
    description: {
      en: "Nocturne Veil turns sodium streetlight, reflective glass, and shadowed skin into a portrait language about secrecy and performance.",
      zh: "《夜幕之纱》把钠灯、反光玻璃与隐入阴影的肌肤转化成一种关于秘密与表演性的肖像语言。"
    },
    coverTone: "linear-gradient(135deg, #181c24 0%, #4c5567 45%, #c7b8a3 100%)",
    images: [
      {
        id: "nv-1",
        alt: {
          en: "A silver-lit portrait half hidden by darkness.",
          zh: "在暗处被银色光线切开的肖像。"
        },
        tone: "linear-gradient(180deg, #0d1117 0%, #39404d 50%, #9f8d7b 100%)",
        aspect: "portrait"
      },
      {
        id: "nv-2",
        alt: {
          en: "Reflections stacking across a night window.",
          zh: "夜色窗面上层叠的反射。"
        },
        tone: "linear-gradient(160deg, #101826 0%, #685d5a 100%)",
        aspect: "landscape"
      },
      {
        id: "nv-3",
        alt: {
          en: "A close crop with soft blur and metallic highlights.",
          zh: "带有柔焦与金属高光的近景构图。"
        },
        tone: "linear-gradient(145deg, #2b2431 0%, #967061 100%)",
        aspect: "square"
      }
    ]
  },
  {
    slug: "glass-morning",
    year: "2024",
    location: { en: "Shanghai", zh: "上海" },
    tags: ["Fashion", "Stillness", "Architecture"],
    title: { en: "Glass Morning", zh: "玻璃清晨" },
    blurb: {
      en: "An editorial series built around fogged panes, mirrored silhouettes, and restrained gestures.",
      zh: "围绕雾面玻璃、镜像轮廓与克制动作展开的编辑系列。"
    },
    description: {
      en: "The series explores how garments sit inside quiet architecture, using pale light and repetition to create a measured, almost ritual rhythm.",
      zh: "这个系列探索服装如何进入安静的建筑空间，用苍白的光线与重复构图建立近似仪式感的节奏。"
    },
    coverTone: "linear-gradient(135deg, #d8d3ca 0%, #8390a0 40%, #2f394a 100%)",
    images: [
      {
        id: "gm-1",
        alt: {
          en: "A pale-toned editorial portrait in misty daylight.",
          zh: "笼罩在薄雾日光中的浅色调编辑肖像。"
        },
        tone: "linear-gradient(160deg, #f0ece3 0%, #9ba6b7 100%)",
        aspect: "portrait"
      },
      {
        id: "gm-2",
        alt: {
          en: "Geometric shadows stretching across a minimal interior.",
          zh: "几何影子在极简室内延展。"
        },
        tone: "linear-gradient(145deg, #c7c0b6 0%, #586577 100%)",
        aspect: "landscape"
      },
      {
        id: "gm-3",
        alt: {
          en: "A still-life frame of fabric, glass, and reflected light.",
          zh: "布料、玻璃与反射光构成的静物画面。"
        },
        tone: "linear-gradient(180deg, #e8e0d3 0%, #6f7a88 100%)",
        aspect: "square"
      }
    ]
  },
  {
    slug: "after-image",
    year: "2023",
    location: { en: "Paris", zh: "巴黎" },
    tags: ["Documentary", "Motion", "Street"],
    title: { en: "After Image", zh: "余像" },
    blurb: {
      en: "Blurred city fragments where movement becomes the emotional subject.",
      zh: "一组模糊的城市碎片，让移动本身成为情绪主体。"
    },
    description: {
      en: "After Image records late-hour walks through stations, alleys, and storefronts, letting imperfect motion stand in for memory itself.",
      zh: "《余像》记录深夜穿行车站、小巷与橱窗的过程，让并不完美的移动感替代记忆本身。"
    },
    coverTone: "linear-gradient(135deg, #2a1e22 0%, #715f56 48%, #d8c0aa 100%)",
    images: [
      {
        id: "ai-1",
        alt: {
          en: "A streaked street scene with warm dusk highlights.",
          zh: "带有黄昏暖光拖影的街景。"
        },
        tone: "linear-gradient(155deg, #181316 0%, #8a695d 100%)",
        aspect: "landscape"
      },
      {
        id: "ai-2",
        alt: {
          en: "A blurred figure passing under a station light.",
          zh: "一位模糊身影从车站灯光下经过。"
        },
        tone: "linear-gradient(180deg, #261b20 0%, #c09b79 100%)",
        aspect: "portrait"
      },
      {
        id: "ai-3",
        alt: {
          en: "Reflected neon dissolving into a rainy pavement.",
          zh: "霓虹反射溶解在雨后地面上。"
        },
        tone: "linear-gradient(140deg, #2d2630 0%, #7a6770 45%, #cab29f 100%)",
        aspect: "square"
      }
    ]
  }
];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getDictionary(locale: Locale) {
  return {
    locale,
    nav: {
      skip: locale === "en" ? "Skip to content" : "跳转到正文",
      language: locale === "en" ? "Language" : "语言",
      backToWork: locale === "en" ? "Back to all work" : "返回作品集"
    },
    common: {
      explore: locale === "en" ? "Explore series" : "查看系列",
      readMore: locale === "en" ? "Read more" : "了解更多",
      selectedWorks: locale === "en" ? "Selected works" : "精选作品",
      location: locale === "en" ? "Location" : "地点",
      year: locale === "en" ? "Year" : "年份",
      nextProject: locale === "en" ? "Next project" : "下一组作品"
    }
  };
}

export function localize(text: LocalizedText, locale: Locale) {
  return text[locale];
}

export function buildPath(locale: Locale, href = "") {
  return `/${locale}${href}`;
}

export function getWork(slug: string) {
  return works.find((work) => work.slug === slug);
}
