import { NextResponse } from 'next/server';
import { RecommendationEngine } from '@/lib/recommendation-engine';
import { MoodData } from '@/lib/types';

const recommendationEngine = new RecommendationEngine();

export async function POST(request: Request) {
  try {
    const moodData: MoodData = await request.json();
    
    // Validate input
    if (!moodData.mood || typeof moodData.intensity !== 'number') {
      return NextResponse.json(
        { error: 'Invalid mood data. Please provide mood and intensity.' },
        { status: 400 }
      );
    }
    
    // Get recommendations
    const recommendations = await recommendationEngine.getRecommendations(moodData);
    
    return NextResponse.json(recommendations);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate recommendations' },
      { status: 500 }
    );
  }
}