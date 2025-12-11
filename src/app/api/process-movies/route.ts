import { NextResponse } from 'next/server';
import { processMovies, sampleMovies } from '@/lib/movie-data-processor';

export async function POST() {
  try {
    // Process the sample movies
    const success = await processMovies(sampleMovies);
    
    if (success) {
      return NextResponse.json({ 
        message: `Successfully processed ${sampleMovies.length} movies`,
        count: sampleMovies.length
      });
    } else {
      return NextResponse.json(
        { error: 'Failed to process movies' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Processing Error:', error);
    return NextResponse.json(
      { error: 'Failed to process movies' },
      { status: 500 }
    );
  }
}