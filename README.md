# AI Tools Finder

> Discover the best AI tools for productivity, creativity, and development.

[![Website](https://img.shields.io/badge/Website-Live-brightgreen)](https://aitoolsfinder.com)
[![Tools](https://img.shields.io/badge/Tools-200+-blue)](https://aitoolsfinder.com/tools)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

## 🌟 Features

- 🔍 **Smart Search** - Find AI tools by keywords, categories, or use cases
- 📂 **10 Categories** - Organized by use case: Chat, Image, Video, Audio, Coding, Writing, and more
- 💰 **Pricing Info** - Free, Freemium, or Paid clearly labeled
- ⭐ **Featured Tools** - Hand-picked best tools in each category
- 📱 **Mobile Friendly** - Fully responsive design
- 🚀 **Fast** - Built with Next.js and deployed on Cloudflare Pages

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Search**: Fuse.js
- **Deployment**: Cloudflare Pages

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/xiaodezi-skills/aitools-finder.git
cd aitools-finder

# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
aitools-finder/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── search/            # Search page
│   ├── category/          # Category pages
│   └── tools/             # All tools page
├── components/            # React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Categories.tsx
│   ├── FeaturedTools.tsx
│   └── Newsletter.tsx
├── data/                  # Data files
│   └── tools.ts          # Tools database
├── public/               # Static assets
└── ...
```

## 📝 Adding New Tools

Edit `data/tools.ts`:

```typescript
{
  id: 'unique-id',
  name: 'Tool Name',
  description: 'Brief description of the tool',
  category: 'chat', // chat, image, video, audio, coding, writing, productivity, marketing, research, business
  url: 'https://tool-website.com',
  pricing: 'Free', // Free, Freemium, Paid
  featured: true, // optional
  tags: ['tag1', 'tag2', 'tag3']
}
```

## 🌐 Deployment

### Cloudflare Pages

1. Connect your GitHub repository to Cloudflare Pages
2. Build settings:
   - Framework preset: Next.js
   - Build command: `npm run build`
   - Build output directory: `dist`
3. Deploy

### Environment Variables

None required for basic deployment.

## 🤝 Contributing

Contributions welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## 📄 License

[MIT](LICENSE)

---

Built with ❤️ for the AI community.
