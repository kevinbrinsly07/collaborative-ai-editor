# Real-Time Collaborative AI Editor

A powerful collaborative document editor built with Next.js, featuring real-time multiplayer editing, AI-powered writing assistance, version history, and export capabilities.

## Features

### 🚀 Real-Time Collaboration
- **Liveblocks Integration**: Real-time multiplayer editing with conflict resolution using OT/CRDTs
- **Presence Indicators**: See who's online and what they're typing
- **WebSocket Communication**: Efficient real-time updates

### 🤖 AI-Powered Writing Assistant
- **OpenAI Integration**: Get AI suggestions for writing, rewriting, and code generation
- **Context-Aware**: AI understands your document context for better suggestions
- **Smart Assistance**: Help with grammar, style, content improvement, and code examples
- **Easy Insertion**: One-click insertion of AI suggestions into your document
- **Example Prompts**: Built-in examples to help users get started

### 📝 Rich Text Editing
- **Slate.js Editor**: Professional rich text editing experience
- **Formatting Tools**: Bold, italic, underline formatting
- **Keyboard Shortcuts**: Ctrl+B, Ctrl+I, Ctrl+U for quick formatting

### 🔄 Version History
- **Database Storage**: Save document versions with Prisma and SQLite
- **Version Tracking**: Keep track of all changes over time
- **Restore Points**: Ability to revert to previous versions

### 📤 Export Options
- **Multiple Formats**: Export as plain text (.txt) or HTML (.html)
- **Download Ready**: Instant file downloads

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Real-Time**: Liveblocks, Y.js, WebSockets
- **Editor**: Slate.js with Slate-React
- **AI**: OpenAI GPT-4 API
- **Database**: Prisma with SQLite
- **Styling**: Tailwind CSS
- **State Management**: Liveblocks for collaborative state

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd collaborative-ai-editor
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file with:
```env
DATABASE_URL="file:./dev.db"
LIVEBLOCKS_SECRET_KEY=your_liveblocks_secret_key
OPENAI_API_KEY=your_openai_api_key
```

4. Set up the database:
```bash
npx prisma migrate dev --name init
npx prisma generate
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to start collaborating!

## API Routes

- `POST /api/liveblocks/auth` - Liveblocks authentication
- `POST /api/ai/suggest` - AI writing suggestions
- `POST /api/versions` - Save document versions
- `GET /api/versions` - Get version history
- `POST /api/export` - Export documents

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── liveblocks/
│   │   ├── ai/
│   │   ├── versions/
│   │   └── export/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── CollaborativeEditor.tsx
│   ├── AISuggestions.tsx
│   └── ...
├── types/
│   └── slate.ts
└── generated/
    └── prisma/
```

## Key Technologies Explained

### Conflict Resolution (OT/CRDTs)
Operational Transformation (OT) and Conflict-free Replicated Data Types (CRDTs) ensure that multiple users can edit the same document simultaneously without conflicts. Liveblocks handles this automatically.

### Real-Time Communication
WebSockets provide bidirectional communication between clients and server, enabling instant updates when users type or make changes.

### AI Integration
OpenAI's GPT-4 provides intelligent writing assistance, understanding context and generating relevant suggestions.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
