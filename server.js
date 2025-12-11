const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Mood to genre mapping
const moodToGenres = {
  happy: ['Comedy', 'Musical', 'Family', 'Romance'],
  sad: ['Drama', 'Romance', 'Biography'],
  excited: ['Action', 'Adventure', 'Thriller', 'Sci-Fi'],
  relaxed: ['Comedy', 'Family', 'Music', 'Documentary'],
  anxious: ['Horror', 'Thriller', 'Mystery'],
  nostalgic: ['Drama', 'Romance', 'History'],
  adventurous: ['Adventure', 'Action', 'Fantasy', 'Sci-Fi'],
  romantic: ['Romance', 'Drama', 'Music'],
  thoughtful: ['Drama', 'Documentary', 'Biography', 'History'],
  energetic: ['Action', 'Adventure', 'Comedy', 'Music']
};

// Mood keywords for scoring
const moodKeywords = {
  happy: ['joyful', 'cheerful', 'uplifting', 'funny', 'light-hearted'],
  sad: ['melancholic', 'emotional', 'heartfelt', 'touching', 'poignant'],
  excited: ['thrilling', 'intense', 'action-packed', 'fast-paced', 'dynamic'],
  relaxed: ['calming', 'peaceful', 'easy-going', 'gentle', 'soothing'],
  anxious: ['suspenseful', 'tense', 'unsettling', 'gripping', 'nail-biting'],
  nostalgic: ['classic', 'retro', 'sentimental', 'memorable', 'timeless'],
  adventurous: ['exploratory', 'bold', 'daring', 'expansive', 'journey'],
  romantic: ['passionate', 'lovely', 'intimate', 'heartwarming', 'affectionate'],
  thoughtful: ['philosophical', 'reflective', 'intellectual', 'profound', 'contemplative'],
  energetic: ['vibrant', 'lively', 'spirited', 'dynamic', 'invigorating']
};

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Sample movie data
const movies = [
  // Classic Films (1900s-1950s)
  {
    id: '1',
    title: 'The Great Train Robbery',
    year: 1903,
    genre: ['Western', 'Action'],
    director: 'Edwin S. Porter',
    cast: ['A.C. Abadie', 'George Barnes', 'Justus D. Barnes'],
    plot: 'A group of bandits stage a brazen train hold-up and flee with the loot.',
    rating: 7.1,
    moodTags: ['exciting', 'adventurous', 'classic']
  },
  {
    id: '2',
    title: 'Metropolis',
    year: 1927,
    genre: ['Sci-Fi', 'Drama'],
    director: 'Fritz Lang',
    cast: ['Brigitte Helm', 'Alfred Abel', 'Gustav Fröhlich'],
    plot: 'In a futuristic city sharply divided between the working class and the city planners, the son of the city\'s mastermind falls in love with a working-class prophet who predicts the coming of a savior to mediate their differences.',
    rating: 8.3,
    moodTags: ['thoughtful', 'epic', 'philosophical']
  },
  {
    id: '3',
    title: 'Casablanca',
    year: 1942,
    genre: ['Drama', 'Romance', 'War'],
    director: 'Michael Curtiz',
    cast: ['Humphrey Bogart', 'Ingrid Bergman', 'Paul Henreid'],
    plot: 'A cynical expatriate American cafe owner struggles to decide whether or not to help his former lover and her fugitive husband escape the Nazis in French Morocco.',
    rating: 8.5,
    moodTags: ['romantic', 'melancholic', 'nostalgic']
  },
  {
    id: '4',
    title: 'Singin\' in the Rain',
    year: 1952,
    genre: ['Comedy', 'Musical', 'Romance'],
    director: 'Gene Kelly',
    cast: ['Gene Kelly', 'Donald O\'Connor', 'Debbie Reynolds'],
    plot: 'A silent film star falls for a chorus girl just as he and his delusionally jealous screen partner are trying to make the difficult transition to talking pictures in 1920s Hollywood.',
    rating: 8.3,
    moodTags: ['joyful', 'lighthearted', 'uplifting']
  },
  
  // Golden Age Films (1960s-1980s)
  {
    id: '5',
    title: '2001: A Space Odyssey',
    year: 1968,
    genre: ['Adventure', 'Sci-Fi'],
    director: 'Stanley Kubrick',
    cast: ['Keir Dullea', 'Gary Lockwood', 'William Sylvester'],
    plot: 'After discovering a mysterious artifact buried beneath the Lunar surface, a spacecraft is sent to Jupiter to find its origins: a spacecraft called Discovery One and her revolutionary computer H.A.L. 9000.',
    rating: 8.3,
    moodTags: ['thoughtful', 'mysterious', 'epic']
  },
  {
    id: '6',
    title: 'The Godfather',
    year: 1972,
    genre: ['Crime', 'Drama'],
    director: 'Francis Ford Coppola',
    cast: ['Marlon Brando', 'Al Pacino', 'James Caan'],
    plot: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    rating: 9.2,
    moodTags: ['intense', 'dramatic', 'serious']
  },
  {
    id: '7',
    title: 'Star Wars',
    year: 1977,
    genre: ['Action', 'Adventure', 'Fantasy'],
    director: 'George Lucas',
    cast: ['Mark Hamill', 'Harrison Ford', 'Carrie Fisher'],
    plot: 'Luke Skywalker joins forces with a Jedi Knight, a cocky pilot, a Wookiee and two droids to save the galaxy from the Empire\'s world-destroying battle station.',
    rating: 8.6,
    moodTags: ['epic', 'adventurous', 'heroic']
  },
  {
    id: '8',
    title: 'Back to the Future',
    year: 1985,
    genre: ['Adventure', 'Comedy', 'Sci-Fi'],
    director: 'Robert Zemeckis',
    cast: ['Michael J. Fox', 'Christopher Lloyd', 'Lea Thompson'],
    plot: 'Marty McFly, a 17-year-old high school student, is accidentally sent thirty years into the past in a time-traveling DeLorean invented by his close friend, the eccentric scientist Doc Brown.',
    rating: 8.5,
    moodTags: ['funny', 'adventurous', 'nostalgic']
  },
  
  // Modern Classics (1990s-2000s)
  {
    id: '9',
    title: 'Pulp Fiction',
    year: 1994,
    genre: ['Crime', 'Drama'],
    director: 'Quentin Tarantino',
    cast: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'],
    plot: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    rating: 8.9,
    moodTags: ['edgy', 'stylish', 'non-linear']
  },
  {
    id: '10',
    title: 'The Matrix',
    year: 1999,
    genre: ['Action', 'Sci-Fi'],
    director: 'Lana Wachowski',
    cast: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'],
    plot: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    rating: 8.7,
    moodTags: ['mind-bending', 'action-packed', 'philosophical']
  },
  {
    id: '11',
    title: 'Inception',
    year: 2010,
    genre: ['Action', 'Adventure', 'Sci-Fi'],
    director: 'Christopher Nolan',
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Ellen Page'],
    plot: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    rating: 8.8,
    moodTags: ['complex', 'mind-bending', 'intriguing']
  },
  {
    id: '12',
    title: 'The Dark Knight',
    year: 2008,
    genre: ['Action', 'Crime', 'Drama'],
    director: 'Christopher Nolan',
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
    plot: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    rating: 9.0,
    moodTags: ['intense', 'action-packed', 'thrilling']
  },
  
  // Contemporary Films (2010s-2020s)
  {
    id: '13',
    title: 'Mad Max: Fury Road',
    year: 2015,
    genre: ['Action', 'Adventure', 'Sci-Fi'],
    director: 'George Miller',
    cast: ['Tom Hardy', 'Charlize Theron', 'Nicholas Hoult'],
    plot: 'In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners, a psychotic worshiper, and a drifter named Max.',
    rating: 8.1,
    moodTags: ['intense', 'action-packed', 'visceral']
  },
  {
    id: '14',
    title: 'Parasite',
    year: 2019,
    genre: ['Comedy', 'Drama', 'Thriller'],
    director: 'Bong Joon Ho',
    cast: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong'],
    plot: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    rating: 8.5,
    moodTags: ['social-commentary', 'dark-comedy', 'thrilling']
  },
  {
    id: '15',
    title: 'Everything Everywhere All at Once',
    year: 2022,
    genre: ['Action', 'Adventure', 'Comedy'],
    director: 'Daniel Kwan',
    cast: ['Michelle Yeoh', 'Stephanie Hsu', 'Ke Huy Quan'],
    plot: 'A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save existence by exploring other universes connecting with the lives she could have led.',
    rating: 7.8,
    moodTags: ['whimsical', 'emotional', 'chaotic']
  },
  {
    id: '16',
    title: 'Top Gun: Maverick',
    year: 2022,
    genre: ['Action', 'Drama'],
    director: 'Joseph Kosinski',
    cast: ['Tom Cruise', 'Miles Teller', 'Jennifer Connelly'],
    plot: 'After thirty years, Maverick is still pushing the envelope as a top naval aviator, but must confront ghosts of his past when he leads TOP GUN\'s elite graduates on a mission that demands the ultimate sacrifice from those chosen to fly it.',
    rating: 8.2,
    moodTags: ['inspiring', 'action-packed', 'nostalgic']
  },
  
  // Feel-Good & Emotional Films
  {
    id: '17',
    title: 'The Shawshank Redemption',
    year: 1994,
    genre: ['Drama'],
    director: 'Frank Darabont',
    cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton'],
    plot: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    rating: 9.3,
    moodTags: ['hopeful', 'inspiring', 'thoughtful']
  },
  {
    id: '18',
    title: 'Forrest Gump',
    year: 1994,
    genre: ['Drama', 'Romance'],
    director: 'Robert Zemeckis',
    cast: ['Tom Hanks', 'Robin Wright', 'Gary Sinise'],
    plot: 'The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate, and other historical events unfold through the perspective of an Alabama man with an IQ of 75.',
    rating: 8.8,
    moodTags: ['heartwarming', 'inspiring', 'nostalgic']
  },
  {
    id: '19',
    title: 'The Lion King',
    year: 1994,
    genre: ['Animation', 'Adventure', 'Drama'],
    director: 'Roger Allers',
    cast: ['Matthew Broderick', 'Jeremy Irons', 'James Earl Jones'],
    plot: 'Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.',
    rating: 8.5,
    moodTags: ['emotional', 'uplifting', 'family-friendly']
  },
  {
    id: '20',
    title: 'Inside Out',
    year: 2015,
    genre: ['Animation', 'Adventure', 'Comedy'],
    director: 'Pete Docter',
    cast: ['Amy Poehler', 'Bill Hader', 'Lewis Black'],
    plot: 'After young Riley is uprooted from her Midwest life and moved to San Francisco, her emotions - Joy, Fear, Anger, Disgust and Sadness - conflict on how best to navigate a new city, house, and school.',
    rating: 8.1,
    moodTags: ['emotional', 'thoughtful', 'heartwarming']
  },
  
  // Comedy & Light Entertainment
  {
    id: '21',
    title: 'The Grand Budapest Hotel',
    year: 2014,
    genre: ['Adventure', 'Comedy', 'Drama'],
    director: 'Wes Anderson',
    cast: ['Ralph Fiennes', 'F. Murray Abraham', 'Mathieu Amalric'],
    plot: 'A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy in the hotel\'s glorious years under an exceptional concierge.',
    rating: 8.1,
    moodTags: ['quirky', 'whimsical', 'stylized']
  },
  {
    id: '22',
    title: 'Superbad',
    year: 2007,
    genre: ['Comedy'],
    director: 'Greg Mottola',
    cast: ['Michael Cera', 'Jonah Hill', 'Christopher Mintz-Plasse'],
    plot: 'Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry.',
    rating: 7.6,
    moodTags: ['funny', 'crude', 'coming-of-age']
  },
  {
    id: '23',
    title: 'The Princess Bride',
    year: 1987,
    genre: ['Adventure', 'Family', 'Fantasy'],
    director: 'Rob Reiner',
    cast: ['Cary Elwes', 'Mandy Patinkin', 'Robin Wright'],
    plot: 'While home sick in bed, a young boy\'s grandfather reads him the story of a farmboy-turned-pirate who encounters numerous obstacles, enemies and allies in his quest to be reunited with his true love.',
    rating: 8.1,
    moodTags: ['whimsical', 'romantic', 'adventurous']
  },
  {
    id: '24',
    title: 'Knives Out',
    year: 2019,
    genre: ['Comedy', 'Crime', 'Drama'],
    director: 'Rian Johnson',
    cast: ['Daniel Craig', 'Chris Evans', 'Ana de Armas'],
    plot: 'A detective investigates the death of the patriarch of an eccentric, combative family.',
    rating: 7.9,
    moodTags: ['clever', 'funny', 'mysterious']
  },
  
  // Thrillers & Suspense
  {
    id: '25',
    title: 'Get Out',
    year: 2017,
    genre: ['Horror', 'Mystery', 'Thriller'],
    director: 'Jordan Peele',
    cast: ['Daniel Kaluuya', 'Allison Williams', 'Bradley Whitford'],
    plot: 'A young African-American visits his white girlfriend\'s parents for the weekend, where his simmering uneasiness about their reception of him eventually reaches a boiling point.',
    rating: 7.7,
    moodTags: ['suspenseful', 'thoughtful', 'social-commentary']
  },
  {
    id: '26',
    title: 'Shutter Island',
    year: 2010,
    genre: ['Mystery', 'Thriller'],
    director: 'Martin Scorsese',
    cast: ['Leonardo DiCaprio', 'Emily Mortimer', 'Mark Ruffalo'],
    plot: 'In 1954, a U.S. Marshal investigates the disappearance of a murderer who escaped from a hospital for the criminally insane.',
    rating: 8.2,
    moodTags: ['psychological', 'suspenseful', 'twist-ending']
  },
  {
    id: '27',
    title: 'Memento',
    year: 2000,
    genre: ['Mystery', 'Thriller'],
    director: 'Christopher Nolan',
    cast: ['Guy Pearce', 'Carrie-Anne Moss', 'Joe Pantoliano'],
    plot: 'A man with short-term memory loss attempts to track down the murderer of his wife.',
    rating: 8.4,
    moodTags: ['complex', 'mind-bending', 'non-linear']
  },
  {
    id: '28',
    title: 'The Sixth Sense',
    year: 1999,
    genre: ['Drama', 'Mystery', 'Thriller'],
    director: 'M. Night Shyamalan',
    cast: ['Bruce Willis', 'Haley Joel Osment', 'Toni Collette'],
    plot: 'A boy who communicates with spirits seeks the help of a disheartened child psychologist.',
    rating: 8.1,
    moodTags: ['psychological', 'suspenseful', 'supernatural']
  },
  
  // Romantic Films
  {
    id: '29',
    title: 'Eternal Sunshine of the Spotless Mind',
    year: 2004,
    genre: ['Drama', 'Romance', 'Sci-Fi'],
    director: 'Michel Gondry',
    cast: ['Jim Carrey', 'Kate Winslet', 'Tom Wilkinson'],
    plot: 'When their relationship turns sour, a couple undergoes a medical procedure to have each other erased from their memories.',
    rating: 8.3,
    moodTags: ['romantic', 'thoughtful', 'emotional']
  },
  {
    id: '30',
    title: 'La La Land',
    year: 2016,
    genre: ['Comedy', 'Drama', 'Music'],
    director: 'Damien Chazelle',
    cast: ['Ryan Gosling', 'Emma Stone', 'John Legend'],
    plot: 'While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.',
    rating: 8.0,
    moodTags: ['romantic', 'musical', 'dreamy']
  },
  // Bollywood Movies Section
    {
      id: '31',
      title: 'Sholay',
      year: 1975,
      genre: ['Action', 'Adventure', 'Drama'],
      director: 'Ramesh Sippy',
      cast: ['Dharmendra', 'Amitabh Bachchan', 'Sanjeev Kumar', 'Hema Malini', 'Jaya Bhaduri', 'Amjad Khan'],
      plot: 'Two ex-convicts are hired by a retired police officer to help him capture the ruthless bandit Gabbar Singh.',
      rating: 8.2,
      moodTags: ['action-packed', 'adventurous', 'classic']
    },
    {
      id: '32',
      title: 'Dilwale Dulhania Le Jayenge',
      year: 1995,
      genre: ['Drama', 'Romance'],
      director: 'Aditya Chopra',
      cast: ['Shah Rukh Khan', 'Kajol', 'Amrish Puri'],
      plot: 'When Raj meets Simran in Europe, it isn\'t love at first sight but when Simran moves to India for an arranged marriage, love makes its presence felt.',
      rating: 8.1,
      moodTags: ['romantic', 'heartwarming', 'classic']
    },
    {
      id: '33',
      title: '3 Idiots',
      year: 2009,
      genre: ['Comedy', 'Drama'],
      director: 'Rajkumar Hirani',
      cast: ['Aamir Khan', 'Madhavan', 'Mona Singh', 'Sharman Joshi'],
      plot: 'Two friends are searching for their long lost companion. They revisit their college days and recall the memories of their friend who inspired them to think differently, even as the rest of the world called them "idiots".',
      rating: 8.4,
      moodTags: ['inspiring', 'funny', 'thoughtful']
    },
    {
      id: '34',
      title: 'Lagaan',
      year: 2001,
      genre: ['Drama', 'Sport'],
      director: 'Ashutosh Gowariker',
      cast: ['Aamir Khan', 'Gracy Singh', 'Rachel Shelley', 'Paul Blackthorne'],
      plot: 'The colonial British government raises the taxes on a village in India in 1893. The villagers decide to challenge the British to a cricket match, with the condition that if they win, they won\'t have to pay taxes for three years.',
      rating: 8.1,
      moodTags: ['inspiring', 'epic', 'patriotic']
    },
    {
      id: '35',
      title: 'Dangal',
      year: 2016,
      genre: ['Action', 'Biography', 'Drama', 'Sport'],
      director: 'Nitesh Tiwari',
      cast: ['Aamir Khan', 'Fatima Sana Shaikh', 'Sanya Malhotra', 'Aparshakti Khurana'],
      plot: 'Former wrestler Mahavir Singh Phogat and his two wrestler daughters struggle towards glory at the Commonwealth Games in the face of societal oppression.',
      rating: 8.4,
      moodTags: ['inspiring', 'empowering', 'family']
    },
    {
      id: '36',
      title: 'PK',
      year: 2014,
      genre: ['Comedy', 'Drama', 'Fantasy'],
      director: 'Rajkumar Hirani',
      cast: ['Aamir Khan', 'Anushka Sharma', 'Sanjay Dutt', 'Boman Irani'],
      plot: 'An alien on Earth loses the only device he uses to communicate with his spaceship. His innocent involvement of questioning religious issues and customs gets him into conflict with the power defying Godmen.',
      rating: 8.1,
      moodTags: ['thoughtful', 'funny', 'philosophical']
    },
    {
      id: '37',
      title: 'Kabhi Khushi Kabhie Gham',
      year: 2001,
      genre: ['Drama', 'Family', 'Musical'],
      director: 'Karan Johar',
      cast: ['Amitabh Bachchan', 'Shah Rukh Khan', 'Kajol', 'Hrithik Roshan', 'Kareena Kapoor'],
      plot: 'After marrying a poor woman, rich Rahul is disowned by his father and moves to London to build a new life. Years later, his now grown younger brother Rohan embarks on a mission to bring Rahul back home and reunite the family again.',
      rating: 7.5,
      moodTags: ['emotional', 'family', 'dramatic']
    },
    {
      id: '38',
      title: 'Bajrangi Bhaijaan',
      year: 2015,
      genre: ['Action', 'Comedy', 'Drama'],
      director: 'Kabir Khan',
      cast: ['Salman Khan', 'Harshaali Malhotra', 'Nawazuddin Siddiqui', 'Kareena Kapoor'],
      plot: 'An Indian man with a magnanimous heart takes a young mute Pakistani girl back to her homeland to reunite her with her family.',
      rating: 8.0,
      moodTags: ['heartwarming', 'emotional', 'heroic']
    },
    {
      id: '39',
      title: 'Zindagi Na Milegi Dobara',
      year: 2011,
      genre: ['Comedy', 'Drama'],
      director: 'Zoya Akhtar',
      cast: ['Hrithik Roshan', 'Farhan Akhtar', 'Abhay Deol', 'Katrina Kaif', 'Kalki Koechlin'],
      plot: 'Three friends decide to turn their fantasy vacation into reality after one of their friends gets engaged.',
      rating: 8.1,
      moodTags: ['adventurous', 'friendship', 'life-affirming']
    },
    {
      id: '40',
      title: 'Taare Zameen Par',
      year: 2007,
      genre: ['Drama', 'Family'],
      director: 'Aamir Khan',
      cast: ['Darsheel Safary', 'Aamir Khan', 'Tisca Chopra', 'Vipin Sharma'],
      plot: 'An eight-year-old boy is thought to be a lazy trouble-maker, until the new art teacher has the patience and compassion to discover the real problem behind his struggles in school.',
      rating: 8.4,
      moodTags: ['emotional', 'heartwarming', 'educational']
    },
    {
      id: '41',
      title: 'Dil Chahta Hai',
      year: 2001,
      genre: ['Comedy', 'Drama', 'Romance'],
      director: 'Farhan Akhtar',
      cast: ['Aamir Khan', 'Saif Ali Khan', 'Akshaye Khanna', 'Preity Zinta', 'Sonali Kulkarni'],
      plot: 'Three inseparable childhood friends are just out of college. Nothing comes between them - until they each fall in love, and their wildly different approaches to romance creates tension.',
      rating: 8.1,
      moodTags: ['friendship', 'lighthearted', 'romantic']
    },
    {
      id: '42',
      title: 'Swades',
      year: 2004,
      genre: ['Drama'],
      director: 'Ashutosh Gowariker',
      cast: ['Shah Rukh Khan', 'Gayatri Joshi', 'Kishori Balal', 'Lekh Tandon'],
      plot: 'A successful Indian scientist returns to India to find his childhood nanny and ends up finding much more than he expected.',
      rating: 8.2,
      moodTags: ['inspiring', 'thoughtful', 'patriotic']
    },
    {
      id: '43',
      title: 'Rang De Basanti',
      year: 2006,
      genre: ['Comedy', 'Drama', 'History'],
      director: 'Rakeysh Omprakash Mehra',
      cast: ['Aamir Khan', 'Siddharth Narayan', 'Sharman Joshi', 'Kunal Kapoor', 'Alice Patten'],
      plot: 'The story of six young Indians who assist an English woman to film a documentary on the freedom fighters of their former princely state.',
      rating: 8.2,
      moodTags: ['patriotic', 'thoughtful', 'dramatic']
    },
    {
      id: '44',
      title: 'Kal Ho Naa Ho',
      year: 2003,
      genre: ['Comedy', 'Drama', 'Musical', 'Romance'],
      director: 'Karan Johar',
      cast: ['Shah Rukh Khan', 'Preity Zinta', 'Saif Ali Khan', 'Jaya Bachchan'],
      plot: 'Naina, an introverted, perpetually depressed girl\'s life changes when she meets Aman. But Aman has a secret of his own which changes their lives forever.',
      rating: 8.0,
      moodTags: ['romantic', 'emotional', 'heartwarming']
    },
    {
      id: '45',
      title: 'Queen',
      year: 2013,
      genre: ['Comedy', 'Drama'],
      director: 'Vikas Bahl',
      cast: ['Kangana Ranaut', 'Rajkummar Rao', 'Lisa Haydon', 'Jeffrey Ho'],
      plot: 'A Delhi girl from a traditional family sets out on a solo honeymoon after her marriage gets cancelled.',
      rating: 8.0,
      moodTags: ['empowering', 'funny', 'heartwarming']
    },
    {
      id: '46',
      title: 'Haider',
      year: 2014,
      genre: ['Action', 'Crime', 'Drama'],
      director: 'Vishal Bhardwaj',
      cast: ['Shahid Kapoor', 'Tabu', 'Kay Kay Menon', 'Shraddha Kapoor'],
      plot: 'A young man returns to Kashmir after his father\'s disappearance to confront his uncle - the man he suspects of playing a role in his father\'s fate.',
      rating: 8.1,
      moodTags: ['intense', 'dramatic', 'thoughtful']
    },
    {
      id: '47',
      title: 'Barfi!',
      year: 2012,
      genre: ['Comedy', 'Drama', 'Romance'],
      director: 'Anurag Basu',
      cast: ['Ranbir Kapoor', 'Priyanka Chopra Jonas', 'Ileana D\'Cruz', 'Saurabh Shukla'],
      plot: 'Three young people learn that love can neither be defined nor contained by society\'s definition of normal and abnormal.',
      rating: 8.1,
      moodTags: ['emotional', 'heartwarming', 'quirky']
    },
    {
      id: '48',
      title: 'Andaz Apna Apna',
      year: 1994,
      genre: ['Action', 'Comedy', 'Romance'],
      director: 'Rajkumar Santoshi',
      cast: ['Aamir Khan', 'Salman Khan', 'Raveena Tandon', 'Karisma Kapoor', 'Paresh Rawal'],
      plot: 'Two friends compete for the love of the same woman, but end up losing her to a notorious criminal.',
      rating: 8.2,
      moodTags: ['funny', 'lighthearted', 'classic']
    },
    {
      id: '49',
      title: 'Mughal-e-Azam',
      year: 1960,
      genre: ['Drama', 'History', 'Musical', 'Romance'],
      director: 'K. Asif',
      cast: ['Prithviraj Kapoor', 'Dilip Kumar', 'Madhubala', 'Nigar Sultana'],
      plot: 'The timeless love story of Anarkali, a court dancer, and Prince Salim, the future Emperor Jahangir, who fell in love in the royal court of Emperor Akbar.',
      rating: 8.3,
      moodTags: ['classic', 'romantic', 'epic']
    },
    {
      id: '50',
      title: 'Gangs of Wasseypur',
      year: 2012,
      genre: ['Action', 'Crime', 'Drama'],
      director: 'Anurag Kashyap',
      cast: ['Manoj Bajpayee', 'Richa Chadha', 'Nawazuddin Siddiqui', 'Tigmanshu Dhulia'],
      plot: 'A clash between Sultan and Shahid Khan leads to the expulsion of Khan from Wasseypur, and ignites a deadly blood feud spanning three generations.',
      rating: 8.2,
      moodTags: ['intense', 'action-packed', 'epic']
    },
    {
      id: '51',
      title: 'My Name Is Khan',
      year: 2010,
      genre: ['Drama'],
      director: 'Karan Johar',
      cast: ['Shah Rukh Khan', 'Kajol', 'Sheetal Menon', 'Katie A. Keane'],
      plot: 'An Indian Muslim man with Asperger\'s syndrome takes a challenge to speak to the President of the United States seriously after a bigoted politician makes a remark about Muslims.',
      rating: 8.0,
      moodTags: ['emotional', 'thoughtful', 'inspiring']
    },
    {
      id: '52',
      title: 'Chennai Express',
      year: 2013,
      genre: ['Action', 'Comedy', 'Romance'],
      director: 'Rohit Shetty',
      cast: ['Shah Rukh Khan', 'Deepika Padukone', 'Nikitin Dheer', 'Sathyaraj'],
      plot: 'A man from Mumbai travels to Chennai to retrieve his grandfather\'s ashes but ends up falling in love with a girl from a conservative South Indian household.',
      rating: 6.0,
      moodTags: ['funny', 'romantic', 'adventurous']
    },
    {
      id: '53',
      title: 'Padmaavat',
      year: 2018,
      genre: ['Drama', 'History', 'Romance'],
      director: 'Sanjay Leela Bhansali',
      cast: ['Deepika Padukone', 'Shahid Kapoor', 'Ranveer Singh', 'Aditi Rao Hydari'],
      plot: 'The story of Alauddin Khilji\'s invasion of Chittor and his obsession with Rani Padmini, the wife of Maharawal Ratan Singh of Chittor.',
      rating: 7.0,
      moodTags: ['epic', 'romantic', 'dramatic']
    },
    {
      id: '54',
      title: 'Bhaag Milkha Bhaag',
      year: 2013,
      genre: ['Biography', 'Drama', 'Sport'],
      director: 'Rakeysh Omprakash Mehra',
      cast: ['Farhan Akhtar', 'Sonam Kapoor', 'Pawan Malhotra', 'Art Malik'],
      plot: 'The story of the legendary Indian runner Milkha Singh, who overcame many challenges to become a world-class athlete.',
      rating: 8.1,
      moodTags: ['inspiring', 'motivational', 'biographical']
    },
    {
      id: '55',
      title: 'Pink',
      year: 2016,
      genre: ['Drama', 'Thriller'],
      director: 'Aniruddha Roy Chowdhury',
      cast: ['Taapsee Pannu', 'Amitabh Bachchan', 'Kirti Kulhari', 'Andrea Tariang'],
      plot: 'When three young women are implicated in a crime, a retired lawyer steps forward to help them clear their names.',
      rating: 8.1,
      moodTags: ['thoughtful', 'social-commentary', 'empowering']
    },
    {
      id: '56',
      title: 'Article 15',
      year: 2019,
      genre: ['Crime', 'Drama'],
      director: 'Anubhav Sinha',
      cast: ['Ayushmann Khurrana', 'Nassar', 'Manoj Pahwa', 'Kumud Mishra'],
      plot: 'In the rural heartlands of India, an upright police officer sets out to investigate the case of three missing girls.',
      rating: 8.1,
      moodTags: ['thoughtful', 'social-commentary', 'intense']
    },
    {
      id: '57',
      title: 'Tumhari Sulu',
      year: 2017,
      genre: ['Comedy', 'Drama'],
      director: 'Suresh Triveni',
      cast: ['Vidya Balan', 'Manav Kaul', 'Sakshi Tanwar', 'Shefali Shah'],
      plot: 'A housewife becomes a cab driver to support her family after her husband loses his job, finding independence and self-respect in the process.',
      rating: 7.1,
      moodTags: ['heartwarming', 'empowering', 'relatable']
    },
    {
      id: '58',
      title: 'Hindi Medium',
      year: 2017,
      genre: ['Comedy', 'Drama'],
      director: 'Saket Chaudhary',
      cast: ['Irrfan Khan', 'Saba Qamar', 'Dishita Sehgal', 'Raj Arjun'],
      plot: 'A couple from Chandni Chowk aspire to give their daughter the best education and thus be a part of and accepted by the elite of Delhi.',
      rating: 8.0,
      moodTags: ['funny', 'thoughtful', 'family-friendly']
    },
    {
      id: '59',
      title: 'Uri: The Surgical Strike',
      year: 2019,
      genre: ['Action', 'Drama', 'War'],
      director: 'Aditya Dhar',
      cast: ['Vicky Kaushal', 'Paresh Rawal', 'Mohit Raina', 'Yami Gautam'],
      plot: 'Indian army special forces execute a covert operation, avenging the killing of fellow army men at their base by a terrorist group.',
      rating: 8.3,
      moodTags: ['patriotic', 'action-packed', 'inspiring']
    },
    {
      id: '60',
      title: 'Andhadhun',
      year: 2018,
      genre: ['Crime', 'Drama', 'Music'],
      director: 'Sriram Raghavan',
      cast: ['Ayushmann Khurrana', 'Tabu', 'Radhika Apte', 'Anil Dhawan'],
      plot: 'A series of mysterious events change the life of a blind pianist, who must now report a crime that he should technically know nothing of.',
      rating: 8.3,
      moodTags: ['suspenseful', 'clever', 'twist-ending']
    }
];

// Function to calculate movie score based on mood
function calculateMovieScore(movie, moodData) {
  const { mood, intensity, preferences } = moodData;
  let score = 0;
  
  // Base score from mood tags match
  const moodMatch = movie.moodTags.some(tag => 
    mood.toLowerCase().includes(tag) || tag.includes(mood.toLowerCase())
  );
  
  if (moodMatch) {
    score += 3;
  }
  
  // Score based on genre match
  const preferredGenres = moodToGenres[mood.toLowerCase()] || [];
  const genreMatch = movie.genre.some(g => 
    preferredGenres.some(pref => 
      g.toLowerCase().includes(pref.toLowerCase()) || 
      pref.toLowerCase().includes(g.toLowerCase())
    )
  );
  
  if (genreMatch) {
    score += 2;
  }
  
  // Adjust score based on intensity
  if (intensity > 7) {
    const intenseGenres = ['Action', 'Adventure', 'Thriller', 'Horror'];
    const hasIntenseGenre = movie.genre.some(g => 
      intenseGenres.some(intense => 
        g.toLowerCase().includes(intense.toLowerCase())
      )
    );
    
    if (hasIntenseGenre) {
      score += 1;
    }
  } else if (intensity < 4) {
    const calmGenres = ['Comedy', 'Romance', 'Family', 'Music'];
    const hasCalmGenre = movie.genre.some(g => 
      calmGenres.some(calm => 
        g.toLowerCase().includes(calm.toLowerCase())
      )
    );
    
    if (hasCalmGenre) {
      score += 1;
    }
  }
  
  return score;
}

// API endpoint for recommendations
app.post('/api/recommendations', (req, res) => {
  try {
    const moodData = req.body;
    
    // Validate input
    if (!moodData.mood || typeof moodData.intensity !== 'number') {
      return res.status(400).json({
        error: 'Invalid mood data. Please provide mood and intensity.'
      });
    }
    
    // For maximum variety, we'll implement a sampling approach
    // This ensures we get different movies each time while still considering relevance
    
    // First, score all movies
    const scoredMovies = movies.map(movie => ({
      ...movie,
      score: calculateMovieScore(movie, moodData)
    }));
    
    // Separate movies into high, medium, and low relevance
    const highRelevance = scoredMovies.filter(movie => movie.score >= 3);
    const mediumRelevance = scoredMovies.filter(movie => movie.score >= 1 && movie.score < 3);
    const lowRelevance = scoredMovies.filter(movie => movie.score < 1);
    
    // Randomly sample from each category
    const sampledMovies = [];
    
    // Add some high relevance movies (but shuffle them first)
    if (highRelevance.length > 0) {
      const shuffledHigh = [...highRelevance].sort(() => Math.random() - 0.5);
      sampledMovies.push(...shuffledHigh.slice(0, Math.min(6, highRelevance.length)));
    }
    
    // Add some medium relevance movies (but shuffle them first)
    if (mediumRelevance.length > 0) {
      const shuffledMedium = [...mediumRelevance].sort(() => Math.random() - 0.5);
      sampledMovies.push(...shuffledMedium.slice(0, Math.min(5, mediumRelevance.length)));
    }
    
    // Add some low relevance movies (but shuffle them first)
    if (lowRelevance.length > 0) {
      const shuffledLow = [...lowRelevance].sort(() => Math.random() - 0.5);
      sampledMovies.push(...shuffledLow.slice(0, Math.min(4, lowRelevance.length)));
    }
    
    // If we don't have enough movies, fill with random ones
    while (sampledMovies.length < 15 && movies.length > sampledMovies.length) {
      const randomIndex = Math.floor(Math.random() * movies.length);
      const randomMovie = movies[randomIndex];
      // Check if we already have this movie
      if (!sampledMovies.find(m => m.id === randomMovie.id)) {
        sampledMovies.push(randomMovie);
      }
    }
    
    // Shuffle the sampled movies
    const shuffledSampled = [...sampledMovies].sort(() => Math.random() - 0.5);
    
    // Sort by score (descending) and take top 15
    const sortedMovies = shuffledSampled
      .sort((a, b) => b.score - a.score)
      .slice(0, 15);
    
    // Generate explanation
    const movieTitles = sortedMovies.map(m => `${m.title} (${m.year})`).join(', ');
    const explanation = `These movies match your ${moodData.mood} mood with varying intensities. They offer themes and storytelling styles that complement your current emotional state.`;
    
    res.json({
      movies: sortedMovies,
      explanation
    });
  } catch (error) {
    console.error('Error getting recommendations:', error);
    res.status(500).json({
      error: 'Failed to generate recommendations'
    });
  }
});

// API endpoint to process movies (simplified)
app.post('/api/process-movies', (req, res) => {
  res.json({
    message: `Successfully processed ${movies.length} movies`,
    count: movies.length
  });
});

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Serve the init page
app.get('/init', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'init.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});