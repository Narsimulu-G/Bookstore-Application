export const booksData = [
  {
    id: 1,
    title: "The Midnight Library",
    author: "Matt Haig",
    category: "Fiction",
    price: 399,
    rating: 4.6,
    cover: "/covers/fiction_cover.png",
    description: "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices... Would you have done anything different, if you had the chance to undo your regrets?",
    publishedYear: 2020,
    pages: 304,
    isbn: "978-0525559474",
    inStock: true,
    reviews: [
      { id: 1, user: "Alice M.", rating: 5, comment: "Absolutely life-changing. Made me view my regrets in a completely new light.", date: "2026-05-12" },
      { id: 2, user: "Robert D.", rating: 4, comment: "A very comforting and cozy read, though a bit predictable near the end.", date: "2026-06-01" }
    ]
  },
  {
    id: 2,
    title: "Stellar Horizon",
    author: "Evelyn Cole",
    category: "Sci-Fi",
    price: 499,
    rating: 4.8,
    cover: "/covers/scifi_cover.png",
    description: "In the year 2140, a deep-space research vessel receives an encrypted transmission from the outer edge of the Oort Cloud. Captain Marcus Vance leads a crew of specialists to investigate the source of the signal, only to discover a massive, derelict structure that challenges humanity's understanding of physics, time, and life in the universe.",
    publishedYear: 2024,
    pages: 412,
    isbn: "978-1423456789",
    inStock: true,
    reviews: [
      { id: 1, user: "David K.", rating: 5, comment: "Incredible worldbuilding! Reminded me of classic hard sci-fi but with modern pacing.", date: "2026-04-18" },
      { id: 2, user: "Sarah L.", rating: 4.5, comment: "Loved the character development. The ending left me breathless.", date: "2026-05-02" }
    ]
  },
  {
    id: 3,
    title: "Silent Echoes",
    author: "Jonathan Vance",
    category: "Mystery",
    price: 349,
    rating: 4.4,
    cover: "/covers/mystery_cover.png",
    description: "Detective Silas Thorne returns to his foggy hometown of Blackwood after ten years. Called to investigate a suspicious disappearance that mirrors the unsolved mystery of his sister's departure, Silas must navigate a web of family secrets, town conspiracies, and his own fading memories to uncover the truth.",
    publishedYear: 2022,
    pages: 350,
    isbn: "978-9876543210",
    inStock: true,
    reviews: [
      { id: 1, user: "Clara J.", rating: 4, comment: "Suspenseful from page one. Silas Thorne is a beautifully broken protagonist.", date: "2026-06-15" },
      { id: 2, user: "Marcus G.", rating: 4.8, comment: "The twists were completely unexpected. Brilliant atmosphere.", date: "2026-06-28" }
    ]
  },
  {
    id: 4,
    title: "Peak Focus",
    author: "Dr. Amanda Wright",
    category: "Non-Fiction",
    price: 449,
    rating: 4.7,
    cover: "/covers/nonfiction_cover.png",
    description: "In an era of endless distractions, mastering your focus is the ultimate superpower. Dr. Amanda Wright combines cognitive neuroscience with practical psychology to outline actionable strategies for entering flow state, protecting attention blocks, and reclaiming cognitive energy to achieve peak productivity.",
    publishedYear: 2025,
    pages: 280,
    isbn: "978-5432109876",
    inStock: true,
    reviews: [
      { id: 1, user: "Thomas R.", rating: 5, comment: "Direct, actionable advice. I've already reorganized my workday using her techniques.", date: "2026-03-10" },
      { id: 2, user: "Jessica W.", rating: 4, comment: "Insightful look at modern attention issues, backed by solid research.", date: "2026-04-01" }
    ]
  },
  {
    id: 5,
    title: "The Alchemist's Shadow",
    author: "Gabriela Silva",
    category: "Fiction",
    price: 399,
    rating: 4.5,
    cover: "/covers/fiction_cover.png",
    description: "Set in 17th-century Prague, this spellbinding novel follows a young apprentice who stumbles upon a forbidden manuscript. As she deciphers its riddles, she discovers a secret society dedicated to preserving ancient knowledge that could change the balance of power in Europe, drawing the unwanted attention of the Emperor's inquisitors.",
    publishedYear: 2021,
    pages: 384,
    isbn: "978-0123456789",
    inStock: true,
    reviews: [
      { id: 1, user: "Elena P.", rating: 5, comment: "Richly detailed historical fiction with a touch of magic. A masterpiece.", date: "2026-01-20" }
    ]
  },
  {
    id: 6,
    title: "Quantum Paradox",
    author: "Evelyn Cole",
    category: "Sci-Fi",
    price: 599,
    rating: 4.9,
    cover: "/covers/scifi_cover.png",
    description: "The sequel to Stellar Horizon. Following the encounters at the Oort Cloud, humanity begins experimenting with faster-than-light travel. But when a prototype drive rips a tear in spacetime, the crew find themselves stranded in a mirror dimension where every decision they ever made led to a completely different civilization.",
    publishedYear: 2025,
    pages: 480,
    isbn: "978-1423456790",
    inStock: false,
    reviews: [
      { id: 1, user: "Nolan H.", rating: 5, comment: "Somehow even better than the first book! The concept of the mirror dimensions was mind-bending.", date: "2026-05-20" }
    ]
  },
  {
    id: 7,
    title: "Behind Closed Doors",
    author: "Jonathan Vance",
    category: "Mystery",
    price: 299,
    rating: 4.2,
    cover: "/covers/mystery_cover.png",
    description: "A wealthy socialite is found dead in a locked study inside a secure penthouse. With only five suspects, all of whom have airtight alibis and deep secrets, investigator Thorne must dissect the details of their relationships to solve this modern locked-room puzzle before the killer strikes again.",
    publishedYear: 2023,
    pages: 320,
    isbn: "978-9876543211",
    inStock: true,
    reviews: [
      { id: 1, user: "Arthur C.", rating: 4, comment: "A classic whodunit with a clever twist at the end.", date: "2026-02-14" }
    ]
  },
  {
    id: 8,
    title: "Mind Over Matter",
    author: "Dr. Amanda Wright",
    category: "Non-Fiction",
    price: 649,
    rating: 4.6,
    cover: "/covers/nonfiction_cover.png",
    description: "An exploration into the power of neuroplasticity. Dr. Wright reveals how our thoughts, habits, and physical environment literally reshape our brain connections. With practical exercises, readers are shown how to break addictive neural patterns and build resilient habits for emotional well-being.",
    publishedYear: 2026,
    pages: 310,
    isbn: "978-5432109877",
    inStock: true,
    reviews: [
      { id: 1, user: "Daniel B.", rating: 5, comment: "Inspiring! Shows how much control we actually have over our own brains.", date: "2026-06-10" }
    ]
  },
  {
    id: 9,
    title: "Whispers of the Forest",
    author: "Gabriela Silva",
    category: "Fiction",
    price: 349,
    rating: 4.3,
    cover: "/covers/fiction_cover.png",
    description: "In a secluded valley in the Pacific Northwest, a biologist studying ancient trees begins to discover a complex network of communication that seems to extend beyond simple chemical signaling. A beautifully written ecological novel that asks what nature would say if we truly knew how to listen.",
    publishedYear: 2023,
    pages: 290,
    isbn: "978-0123456790",
    inStock: true,
    reviews: []
  },
  {
    id: 10,
    title: "Chronicles of Nebula",
    author: "Evelyn Cole",
    category: "Sci-Fi",
    price: 449,
    rating: 4.5,
    cover: "/covers/scifi_cover.png",
    description: "An anthology of stories set in the Stellar Horizon universe. From the early days of lunar colonization to the distant outposts in the Centauri system, these tales explore the human cost, the political intrigues, and the awe-inspiring scientific breakthroughs of the spacefaring age.",
    publishedYear: 2024,
    pages: 330,
    isbn: "978-1423456791",
    inStock: true,
    reviews: [
      { id: 1, user: "AstroGirl", rating: 4.5, comment: "Great expansion of the lore. The story about the Centauri outpost was my favorite.", date: "2026-04-12" }
    ]
  },
  {
    id: 11,
    title: "Red Sands",
    author: "Jonathan Vance",
    category: "Mystery",
    price: 399,
    rating: 4.1,
    cover: "/covers/mystery_cover.png",
    description: "An archeological dig in the Jordan desert turns deadly when a rare artifact is stolen and the lead archeologist is poisoned. Agent Thorne is dispatched to solve the case, navigating the shifting sands, political tensions, and a dangerous black-market antiquities ring.",
    publishedYear: 2024,
    pages: 360,
    isbn: "978-9876543212",
    inStock: true,
    reviews: []
  },
  {
    id: 12,
    title: "The Creative Engine",
    author: "Dr. Amanda Wright",
    category: "Non-Fiction",
    price: 499,
    rating: 4.7,
    cover: "/covers/nonfiction_cover.png",
    description: "What drives creative breakthroughs? Dr. Wright demystifies the creative process, studying historical innovators, modern artists, and complex neurological data to reveal the mental mechanics of innovation, and how anyone can learn to generate original, high-impact ideas.",
    publishedYear: 2023,
    pages: 260,
    isbn: "978-5432109878",
    inStock: true,
    reviews: [
      { id: 1, user: "Sarah T.", rating: 5, comment: "As a designer, this validated so many of my experiences and gave me a framework to overcome blocks.", date: "2026-05-18" }
    ]
  }
];
