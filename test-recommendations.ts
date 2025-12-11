// Simple test script to verify the recommendation engine
async function testRecommendations() {
  try {
    // Test mood data
    const moodData = {
      mood: "happy",
      intensity: 7,
      preferences: {
        genres: ["Comedy", "Musical"],
        decades: [1990, 2000]
      }
    };

    console.log("Testing recommendation engine with mood data:", moodData);

    // Make API call to our recommendation endpoint
    const response = await fetch('http://localhost:3000/api/recommendations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(moodData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const recommendations = await response.json();
    console.log("Recommendations received:", recommendations);

    // Log just the movie titles for clarity
    console.log("\nRecommended Movies:");
    recommendations.movies.forEach((movie: any, index: number) => {
      console.log(`${index + 1}. ${movie.title} (${movie.year}) - Rating: ${movie.rating}`);
    });

    console.log("\nExplanation:", recommendations.explanation);
  } catch (error) {
    console.error("Error testing recommendations:", error);
  }
}

// Run the test
testRecommendations();