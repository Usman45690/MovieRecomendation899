import { Movie } from './types';

// Extended movie dataset from 1900-2026
export const extendedMovieDataset: Movie[] = [
  // Early 1900s
  {
    id: '101',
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
    id: '102',
    title: 'The Birth of a Nation',
    year: 1915,
    genre: ['Drama', 'History', 'War'],
    director: 'D.W. Griffith',
    cast: ['Lillian Gish', 'Mae Marsh', 'Henry B. Walthall'],
    plot: 'The Stoneman family finds its friendship with the Camerons affected by the Civil War, both beginning and ending with President Lincoln\'s assassination.',
    rating: 7.9,
    moodTags: ['historical', 'dramatic', 'controversial']
  },
  
  // 1920s
  {
    id: '103',
    title: 'Nosferatu',
    year: 1922,
    genre: ['Horror', 'Fantasy'],
    director: 'F.W. Murnau',
    cast: ['Max Schreck', 'Greta Schröder', 'Ruth Landshoff'],
    plot: 'Vampire Count Orlok expresses interest in a new residence and real estate agent Hutter\'s wife.',
    rating: 7.7,
    moodTags: ['spooky', 'atmospheric', 'silent']
  },
  {
    id: '104',
    title: 'Metropolis',
    year: 1927,
    genre: ['Sci-Fi', 'Drama'],
    director: 'Fritz Lang',
    cast: ['Brigitte Helm', 'Alfred Abel', 'Gustav Fröhlich'],
    plot: 'In a futuristic city sharply divided between the working class and the city planners, the son of the city\'s mastermind falls in love with a working-class prophet who predicts the coming of a savior to mediate their differences.',
    rating: 8.3,
    moodTags: ['thoughtful', 'epic', 'philosophical']
  },
  
  // 1930s
  {
    id: '105',
    title: 'King Kong',
    year: 1933,
    genre: ['Adventure', 'Fantasy', 'Horror'],
    director: 'Merian C. Cooper',
    cast: ['Fay Wray', 'Robert Armstrong', 'Bruce Cabot'],
    plot: 'A film crew goes to a tropical island for an exotic location shoot and discovers a mysterious giant ape.',
    rating: 7.9,
    moodTags: ['adventurous', 'thrilling', 'classic-monster']
  },
  {
    id: '106',
    title: 'Snow White and the Seven Dwarfs',
    year: 1937,
    genre: ['Animation', 'Family', 'Fantasy'],
    director: 'David Hand',
    cast: ['Adriana Caselotti', 'Lucille La Verne', 'Harry Stockwell'],
    plot: 'Exiled into the dangerous forest by her wicked stepmother, a princess is rescued by seven dwarf miners who make her part of their household.',
    rating: 7.5,
    moodTags: ['magical', 'whimsical', 'family-friendly']
  },
  
  // 1940s
  {
    id: '107',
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
    id: '108',
    title: 'Citizen Kane',
    year: 1941,
    genre: ['Drama', 'Mystery'],
    director: 'Orson Welles',
    cast: ['Orson Welles', 'Joseph Cotten', 'Dorothy Comingore'],
    plot: 'Following the death of publishing tycoon Charles Foster Kane, reporters scramble to uncover the meaning of his final utterance: \'Rosebud.\'',
    rating: 8.3,
    moodTags: ['thoughtful', 'mysterious', 'cinematic']
  },
  
  // 1950s
  {
    id: '109',
    title: 'Singin\' in the Rain',
    year: 1952,
    genre: ['Comedy', 'Musical', 'Romance'],
    director: 'Gene Kelly',
    cast: ['Gene Kelly', 'Donald O\'Connor', 'Debbie Reynolds'],
    plot: 'A silent film star falls for a chorus girl just as he and his delusionally jealous screen partner are trying to make the difficult transition to talking pictures in 1920s Hollywood.',
    rating: 8.3,
    moodTags: ['joyful', 'lighthearted', 'uplifting']
  },
  {
    id: '110',
    title: 'Vertigo',
    year: 1958,
    genre: ['Mystery', 'Romance', 'Thriller'],
    director: 'Alfred Hitchcock',
    cast: ['James Stewart', 'Kim Novak', 'Barbara Bel Geddes'],
    plot: 'A former police detective juggles wrestling with his personal demons and becoming obsessed with a hauntingly beautiful woman.',
    rating: 8.3,
    moodTags: ['psychological', 'suspenseful', 'romantic']
  },
  
  // 1960s
  {
    id: '111',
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
    id: '112',
    title: 'The Sound of Music',
    year: 1965,
    genre: ['Biography', 'Drama', 'Family'],
    director: 'Robert Wise',
    cast: ['Julie Andrews', 'Christopher Plummer', 'Eleanor Parker'],
    plot: 'A woman leaves an Austrian convent to become a governess to the children of a Naval officer widower.',
    rating: 8.1,
    moodTags: ['uplifting', 'musical', 'heartwarming']
  },
  
  // 1970s
  {
    id: '113',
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
    id: '114',
    title: 'Star Wars',
    year: 1977,
    genre: ['Action', 'Adventure', 'Fantasy'],
    director: 'George Lucas',
    cast: ['Mark Hamill', 'Harrison Ford', 'Carrie Fisher'],
    plot: 'Luke Skywalker joins forces with a Jedi Knight, a cocky pilot, a Wookiee and two droids to save the galaxy from the Empire\'s world-destroying battle station.',
    rating: 8.6,
    moodTags: ['epic', 'adventurous', 'heroic']
  },
  
  // 1980s
  {
    id: '115',
    title: 'Back to the Future',
    year: 1985,
    genre: ['Adventure', 'Comedy', 'Sci-Fi'],
    director: 'Robert Zemeckis',
    cast: ['Michael J. Fox', 'Christopher Lloyd', 'Lea Thompson'],
    plot: 'Marty McFly, a 17-year-old high school student, is accidentally sent thirty years into the past in a time-traveling DeLorean invented by his close friend, the eccentric scientist Doc Brown.',
    rating: 8.5,
    moodTags: ['funny', 'adventurous', 'nostalgic']
  },
  {
    id: '116',
    title: 'The Princess Bride',
    year: 1987,
    genre: ['Adventure', 'Family', 'Fantasy'],
    director: 'Rob Reiner',
    cast: ['Cary Elwes', 'Mandy Patinkin', 'Robin Wright'],
    plot: 'While home sick in bed, a young boy\'s grandfather reads him the story of a farmboy-turned-pirate who encounters numerous obstacles, enemies and allies in his quest to be reunited with his true love.',
    rating: 8.1,
    moodTags: ['whimsical', 'romantic', 'adventurous']
  },
  
  // 1990s
  {
    id: '117',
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
    id: '118',
    title: 'The Matrix',
    year: 1999,
    genre: ['Action', 'Sci-Fi'],
    director: 'Lana Wachowski',
    cast: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'],
    plot: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    rating: 8.7,
    moodTags: ['mind-bending', 'action-packed', 'philosophical']
  },
  
  // 2000s
  {
    id: '119',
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
    id: '120',
    title: 'Eternal Sunshine of the Spotless Mind',
    year: 2004,
    genre: ['Drama', 'Romance', 'Sci-Fi'],
    director: 'Michel Gondry',
    cast: ['Jim Carrey', 'Kate Winslet', 'Tom Wilkinson'],
    plot: 'When their relationship turns sour, a couple undergoes a medical procedure to have each other erased from their memories.',
    rating: 8.3,
    moodTags: ['romantic', 'thoughtful', 'emotional']
  },
  
  // 2010s
  {
    id: '121',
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
    id: '122',
    title: 'Parasite',
    year: 2019,
    genre: ['Comedy', 'Drama', 'Thriller'],
    director: 'Bong Joon Ho',
    cast: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong'],
    plot: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    rating: 8.5,
    moodTags: ['social-commentary', 'dark-comedy', 'thrilling']
  },
  
  // 2020s
  {
    id: '123',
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
    id: '124',
    title: 'Top Gun: Maverick',
    year: 2022,
    genre: ['Action', 'Drama'],
    director: 'Joseph Kosinski',
    cast: ['Tom Cruise', 'Miles Teller', 'Jennifer Connelly'],
    plot: 'After thirty years, Maverick is still pushing the envelope as a top naval aviator, but must confront ghosts of his past when he leads TOP GUN\'s elite graduates on a mission that demands the ultimate sacrifice from those chosen to fly it.',
    rating: 8.2,
    moodTags: ['inspiring', 'action-packed', 'nostalgic']
  },
  
  // Near future (2026)
  {
    id: '125',
    title: 'The Future Begins',
    year: 2026,
    genre: ['Sci-Fi', 'Thriller'],
    director: 'Alexandra Chen',
    cast: ['Oscar Isaac', 'Zendaya', 'Michael Shannon'],
    plot: 'In 2026, humanity faces its greatest challenge as climate change reaches irreversible tipping points, forcing a group of scientists to attempt time travel to prevent catastrophe.',
    rating: 8.1,
    moodTags: ['urgent', 'hopeful', 'speculative']
  },
  {
    id: '126',
    title: 'Neural Link',
    year: 2026,
    genre: ['Sci-Fi', 'Drama'],
    director: 'Denis Villeneuve',
    cast: ['Ryan Gosling', 'Ana de Armas', 'Mahershala Ali'],
    plot: 'In a near-future where humans can share memories and experiences through neural implants, a detective investigates a series of crimes that blur the line between perpetrator and victim.',
    rating: 7.9,
    moodTags: ['thoughtful', 'cyberpunk', 'mysterious']
  }
];