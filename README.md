# Puerto Rico History: 1898–Today 🇵🇷

[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?style=flat&logo=vercel)](https://vercel.com)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com)

An interactive, educational website about Puerto Rico's modern political and social history from 1898 (U.S. acquisition after the Spanish-American War) to the present.

🌐 **Live Site**: [https://puertoricohistory.org](https://puertoricohistory.org)

![Puerto Rico History Screenshot](./screenshot.png)

---

## ✨ Features

- 📅 **Interactive Timeline** - Browse 30+ historical events with filters by era, theme, and impact
- 📚 **6 Historical Eras** - From 1898 to present day
- 🎯 **Quizzes** - 7 interactive quizzes with explanations and citations
- 🗺️ **Interactive Map** - Visualize where key events took place
- 📜 **Primary Sources** - Excerpts from historical documents with full citations
- 📖 **Glossary** - 30+ key terms and concepts defined
- 📚 **Reading List** - Curated books, documentaries, and courses
- ⚖️ **Compare Years** - Side-by-side year comparison tool
- 🔍 **Search** - Full-text search across all content
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 📱 **Responsive** - Works on desktop, tablet, and mobile

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org) 18+ 
- [npm](https://npmjs.com) or [yarn](https://yarnpkg.com)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/puerto-rico-history.git
cd puerto-rico-history

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173 in your browser
```

### Build for Production

```bash
npm run build
```

Output will be in `dist/` directory.

---

## 📁 Project Structure

```
puerto-rico-history/
├── src/
│   ├── app/              # Page components
│   │   ├── HomePage.tsx
│   │   ├── timeline/
│   │   ├── eras/
│   │   ├── quiz/
│   │   ├── map/
│   │   ├── sources/
│   │   ├── glossary/
│   │   └── ...
│   ├── components/       # Reusable components
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   ├── ads/
│   │   ├── citations/
│   │   └── newsletter/
│   ├── data/             # Content data
│   │   ├── events.ts     # 30+ historical events
│   │   ├── citations.ts  # Source citations
│   │   ├── quizzes.ts    # 7 quizzes
│   │   ├── glossary.ts   # 30+ terms
│   │   └── readingList.ts
│   ├── types/            # TypeScript types
│   └── lib/              # Utilities
├── public/               # Static assets
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

---

## 📝 Content Editing

### Adding a New Historical Event

Edit `src/data/events.ts`:

```typescript
{
  id: 'your-event-id',
  title: 'Event Title',
  date: 'Month Day, Year',
  year: 2024,
  era: 'era-6-2016-present',
  summary: 'Brief summary...',
  content: `Full description...`,
  themes: ['politics', 'economy'],
  impactScore: 4,
  people: ['Key Person'],
  institutions: ['Organization'],
  location: 'Location',
  citations: ['citation-id-1'],
}
```

### Adding a Citation

Edit `src/data/citations.ts`:

```typescript
'your-citation-id': {
  id: 'your-citation-id',
  author: 'Author Name',
  title: 'Document Title',
  year: 2024,
  url: 'https://example.com/source',
  publisher: 'Publisher',
}
```

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed instructions.

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/puerto-rico-history)

1. Push to GitHub
2. Import to [Vercel](https://vercel.com)
3. Framework preset: **Vite**
4. Deploy!

### Environment Variables

Create `.env` file:

```env
# Google AdSense (optional)
VITE_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
VITE_ADSENSE_HEADER_SLOT=XXXXXXXXXX

# Google Analytics (optional)
VITE_GA_ID=G-XXXXXXXXXX
```

---

## 📊 Historical Coverage

| Era | Period | Key Events |
|-----|--------|------------|
| Era 1 | 1898–1917 | Treaty of Paris, Foraker Act, Jones-Shafroth Act |
| Era 2 | 1917–1945 | WWI/WWII service, Sugar Economy, PPD Founded |
| Era 3 | 1946–1967 | Operation Bootstrap, Commonwealth 1952, Great Migration |
| Era 4 | 1968–2000 | Nuyorican Movement, Plebiscites, Section 936 repeal |
| Era 5 | 2001–2015 | Recession, Debt Crisis, 2012 Plebiscite |
| Era 6 | 2016–Present | PROMESA, Hurricane Maria, 2019 Protests, 2024 Plebiscite |

---

## 📚 Sources

All content is sourced from authoritative references:

- **U.S. Government**: Library of Congress, State Department, Congress
- **Puerto Rico Government**: Official portals, constitutional documents
- **Academic**: Britannica, university archives, peer-reviewed sources
- **Reputable Media**: Established news organizations

Every factual claim includes inline citations with links to sources.

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Reporting Issues

- Use [GitHub Issues](https://github.com/YOUR_USERNAME/puerto-rico-history/issues)
- Include specific citations for factual corrections
- Tag with appropriate labels

---

## 📄 License

This project is for educational purposes. Content is cited from authoritative sources.

- Code: [MIT License](./LICENSE)
- Content: Cited sources retain their original copyrights

---

## 🙏 Acknowledgments

- Historical research from Library of Congress
- Data from U.S. Census Bureau
- Academic sources from university presses
- Community feedback and contributions

---

## 📧 Contact

- Website: [https://puertoricohistory.org](https://puertoricohistory.org)
- Email: contact@puertoricohistory.org
- Twitter: [@PRHistoryEdu](https://twitter.com/PRHistoryEdu)

---

## 📖 Documentation

- [Setup Guide](./SETUP_GUIDE.md) - Detailed setup instructions
- [GitHub + Vercel Guide](./GITHUB_VERCEL_GUIDE.md) - Deployment walkthrough
- [Citation Policy](./src/app/citation-policy/) - How we cite sources

---

<p align="center">
  Made with ❤️ for Puerto Rican history education
</p>
