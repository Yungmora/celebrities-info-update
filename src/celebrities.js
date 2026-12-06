
const celebrities = [
  {
    id: 1,
    name: 'Genevieve Nnaji',
    stageName: 'Genevieve Nnaji',
    profession: 'Actress and Filmmaker',
    sector: 'Film & Television',
    status: 'Living',
  },
  {
    id: 2,
    name: 'Ramsey Nouah',
    stageName: 'Ramsey Nouah',
    profession: 'Actor and Director',
    sector: 'Film & Television',
    status: 'Living',
  },
  {
    id: 3,
    name: 'Funke Akindele',
    stageName: 'Funke Akindele',
    profession: 'Actress and Filmmaker',
    sector: 'Film & Television',
    status: 'Living',
  },
  {
    id: 4,
    name: 'Pete Edochie',
    stageName: 'Pete Edochie',
    profession: 'Veteran Actor',
    sector: 'Film & Television',
    status: 'Living',
  },
  {
    id: 5,
    name: 'Davido',
    stageName: 'Davido',
    profession: 'Singer and Songwriter',
    sector: 'Music',
    status: 'Living',
  },
  {
    id: 6,
    name: 'Burna Boy',
    stageName: 'Burna Boy',
    profession: 'Singer and Songwriter',
    sector: 'Music',
    status: 'Living',
  },
  {
    id: 7,
    name: 'Tiwa Savage',
    stageName: 'Tiwa Savage',
    profession: 'Singer and Songwriter',
    sector: 'Music',
    status: 'Living',
  },
  {
    id: 8,
    name: 'Basketmouth',
    stageName: 'Basketmouth',
    profession: 'Comedian',
    sector: 'Comedy',
    status: 'Living',
  },
  {
    id: 9,
    name: 'Bovi',
    stageName: 'Bovi',
    profession: 'Comedian and Actor',
    sector: 'Comedy',
    status: 'Living',
  },
  {
    id: 10,
    name: 'Ebuka Obi-Uchendu',
    stageName: 'Ebuka',
    profession: 'TV Presenter',
    sector: 'Media & Broadcasting',
    status: 'Living',
  },
  {
    id: 11,
    name: 'Kaffy',
    stageName: 'Kaffy',
    profession: 'Dancer and Choreographer',
    sector: 'Dance & Performance',
    status: 'Living',
  },
  {
    id: 12,
    name: 'Oluchi Onweagba',
    stageName: 'Oluchi Onweagba',
    profession: 'Model',
    sector: 'Fashion & Modelling',
    status: 'Living',
  },



{
  id: 13,
  name: 'Victor James Osimhen',
  stageName: 'Victor Osimhen',
  profession: 'Professional Footballer',
  sector: 'Sports',
  sport: 'Football',
  status: 'Living',
  image: '',
  biography:
    'Victor James Osimhen is a Nigerian professional footballer born in Lagos on 29 December 1998. He plays as a forward for Galatasaray and represents Nigeria internationally.',
  career: [
    'VfL Wolfsburg — Germany',
    'Sporting Charleroi — Belgium',
    'Lille — France',
    'Napoli — Italy',
    'Galatasaray — Türkiye',
  ],
  achievements: [
    '2015 FIFA U-17 World Cup Golden Boot winner',
    '2023 CAF African Player of the Year',
    '2022–23 Serie A champion with Napoli',
    '2024–25 Turkish Süper Lig champion with Galatasaray',
    '2024–25 Turkish Cup winner with Galatasaray',
    '2025–26 Turkish Süper Lig champion with Galatasaray',
  ],
  professionalDetails: {
    'Current Club': 'Galatasaray',
    Position: 'Forward',
    Nationality: 'Nigerian',
    'Date of Birth': '29 December 1998',
    'Place of Birth': 'Lagos, Nigeria',
    'Club Number': '45',
  },
  updates: [],
  sources: [
    {
      title: 'UEFA — Victor Osimhen Player Profile',
      url: 'https://www.uefa.com/uefachampionsleague/clubs/players/250132987/',
    },
    {
      title: 'CAF — 2023 African Player of the Year',
      url: 'https://www.cafonline.com/en/news/osimhen-oshoala-named-african-men-s-and-women-s-player-of-the-year-at-the-caf-awards-2023/',
    },
    {
      title: 'FIFA — U-17 World Cup Golden Boot Winners',
      url: 'https://www.fifa.com/en/tournaments/mens/u17worldcup/articles/every-u17-golden-boot-winner',
    },
    {
      title: 'FotMob — Career and Honours',
      url: 'https://www.fotmob.com/en-GB/players/687681/victor-osimhen',
    },
    {
  title: 'Photograph: Ottomanor — Wikimedia Commons (CC0 1.0)',
  url: 'https://commons.wikimedia.org/wiki/File:Osimhen30Sep2025.jpg',
},
  ],
},

  {
    id: 14,
    name: 'Asisat Oshoala',
    stageName: 'Asisat Oshoala',
    profession: 'Professional Footballer',
    sector: 'Sports',
    sport: 'Football',
    status: 'Living',
  },
  {
    id: 15,
    name: 'Tobi Amusan',
    stageName: 'Tobi Amusan',
    profession: 'Professional Athlete',
    sector: 'Sports',
    sport: 'Athletics',
    status: 'Living',
  },
  {
    id: 16,
    name: 'Anthony Joshua',
    stageName: 'Anthony Joshua',
    profession: 'Professional Boxer',
    sector: 'Sports',
    sport: 'Boxing',
    status: 'Living',
  },



].map((celebrity) => ({
  ...celebrity,
  image: celebrity.image ?? '',
  biography: celebrity.biography ?? '',
  career: celebrity.career ?? [],
 achievements: [
  '2015 FIFA U-17 World Cup winner with Nigeria',
  '2015 FIFA U-17 World Cup Golden Boot winner',
  '2023 CAF African Player of the Year',
  '2022–23 Serie A champion with Napoli',
  '2024–25 Turkish Süper Lig champion with Galatasaray',
  '2024–25 Turkish Cup winner with Galatasaray',
  '2025–26 Turkish Süper Lig champion with Galatasaray',
],
 professionalDetails: {
  'Current Club': 'Galatasaray',
  Position: 'Forward',
  Nationality: 'Nigerian',
  'National Team': 'Nigeria',
  'Preferred Foot': 'Right',
  'Date of Birth': '29 December 1998',
  'Place of Birth': 'Lagos, Nigeria',
  'Club Number': '45',
},
  updates: [
  {
    title: 'Permanent Transfer to Galatasaray',
    date: '31 July 2025',
    description:
      'Galatasaray officially announced Victor Osimhen’s permanent transfer from Napoli, signing him to a four-year contract.',
  },
],
  sources: [
  {
    title: 'Galatasaray — Official Player Profile',
    url: 'https://www.galatasaray.org/en/p/45-victor-osimhen/3316'
  },
  {
    title: 'Turkish Football Federation — Player Record',
    url: 'https://www.tff.org/Default.aspx?kisiId=2690888&pageId=526'
  },
  {
    title: 'UEFA — Victor Osimhen Player Profile',
    url: 'https://www.uefa.com/uefachampionsleague/clubs/players/250132987/'
  },
  {
    title: 'CAF — 2023 African Player of the Year',
    url: 'https://www.cafonline.com/en/news/osimhen-oshoala-named-african-men-s-and-women-s-player-of-the-year-at-the-caf-awards-2023/'
  },
  {
    title: 'FIFA — U-17 World Cup Golden Boot Winners',
    url: 'https://www.fifa.com/en/tournaments/mens/u17worldcup/articles/every-u17-golden-boot-winner'
  }
],
}))


export default celebrities

