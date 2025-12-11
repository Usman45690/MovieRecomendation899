import { Pinecone } from '@pinecone-database/pinecone';

// Initialize Pinecone client
const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY || '',
});

export const getPineconeClient = () => pinecone;

export const getMovieIndex = () => {
  return pinecone.Index(process.env.PINECONE_INDEX_NAME || 'movies');
};