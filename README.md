# MoodFlix - AI Movie Recommendation System

A sophisticated movie recommendation system that suggests films based on your current mood using Retrieval-Augmented Generation (RAG) technology, powered by Next.js, React, and Pinecone.

## Features

- **Mood-Based Recommendations**: Get personalized movie suggestions based on your current emotional state
- **Extensive Movie Database**: Covers films from 1900 to 2026
- **Advanced AI Engine**: Uses RAG technology for intelligent recommendations
- **Modern UI**: Beautiful, responsive interface built with Next.js and Tailwind CSS
- **Real-time Processing**: Instant recommendations powered by Pinecone vector database

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Next.js API Routes
- **AI/ML**: OpenAI GPT models, Embeddings
- **Vector Database**: Pinecone
- **UI Components**: React Icons, Framer Motion

## Prerequisites

- Node.js 18.x or higher
- npm or yarn
- Pinecone account and API key
- OpenAI API key

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd movie-recommender
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory with the following:
```env
OPENAI_API_KEY=your_openai_api_key
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_INDEX_NAME=movies
```

4. Initialize the movie database:
Visit `/init` in your browser and click "Initialize Database" to process and load movie data into Pinecone.

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## How It Works

1. **Mood Selection**: Users select their current mood and intensity level
2. **Vector Processing**: The system converts mood data into embeddings
3. **Similarity Search**: Pinecone finds movies with similar emotional profiles
4. **AI Enhancement**: OpenAI GPT generates personalized explanations
5. **Results Display**: Movies are presented with rich details and mood tags

## Project Structure

```
src/
├── app/                 # Next.js 14 app directory
│   ├── api/             # API routes
│   │   ├── process-movies/  # Movie database initialization
│   │   └── recommendations/ # Recommendation engine endpoint
│   ├── init/            # Database initialization page
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Main recommendation page
├── components/          # React components
│   ├── MoodSelector.tsx # Mood selection interface
│   └── MovieCard.tsx    # Movie display component
├── lib/                 # Core logic
│   ├── types.ts         # TypeScript interfaces
│   ├── pinecone-client.ts # Pinecone database client
│   ├── movie-data-processor.ts # Movie data processing
│   ├── movie-dataset.ts # Extended movie dataset
│   ├── recommendation-engine.ts # RAG recommendation engine
│   └── init-movie-db.ts # Database initialization
└── public/              # Static assets
```

## Customization

### Adding More Movies

1. Extend the dataset in `src/lib/movie-dataset.ts`
2. Re-run the initialization process at `/init`

### Modifying Mood Categories

Adjust the mood mappings in `src/lib/recommendation-engine.ts`:
- `moodToGenreMap`: Maps moods to preferred genres
- `moodKeywords`: Associates moods with descriptive keywords

## Deployment

Deploy easily with Vercel:
1. Push to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.