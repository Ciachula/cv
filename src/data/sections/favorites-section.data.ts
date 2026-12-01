import type { FavoritesSection } from '@/types/sections/favorites-section.types';
import type { ReadonlyDeep } from 'type-fest';

const favoritesSectionData = {
  config: {
    title: 'My favorites',
    slug: 'favorites',
    icon: 'fa6-solid:star',
    visible: true,
  },
  books: {
    title: 'Books I read',
    data: [
      {
        image: import('@/assets/favorites/books/book1.jpg'),
        title: 'Storytelling with Data',
        author: 'Cole Nussbaumer Knaflic',
        url: 'https://www.goodreads.com/book/show/26535513-storytelling-with-data',
      },
      {
        image: import('@/assets/favorites/books/book2.jpg'),
        title: 'SQL for Data Analysis',
        author: 'Cathy Tanimura',
        url: 'https://www.goodreads.com/book/show/58230353-sql-for-data-analysis',
      },
                  {
        image: import('@/assets/favorites/books/book5.jpg'),
        title: 'The Definitive Guide to DAX',
        author: 'Marco Russo, Alberto Ferrari',
        url: 'https://www.goodreads.com/book/show/51171375-the-definitive-guide-to-dax',
      },
      {
        image: import('@/assets/favorites/books/book4.jpg'),
        title: 'Extreme DAX',
        author: 'Michiel Rozema, Henk Vlootman',
        url: 'https://www.goodreads.com/book/show/60453924-extreme-dax',
      },
      {
        image: import('@/assets/favorites/books/book10.jpg'),
        title: 'Analytics Engineering with SQL and dbt: Building Meaningful Data Models at Scale',
        author: 'Rui Pedro Machado, Helder Russa',
        url: 'https://www.goodreads.com/en/book/show/171662056-analytics-engineering-with-sql-and-dbt',
      },
            {
        image: import('@/assets/favorites/books/book9.jpg'),
        title: 'Fundamentals of Data Engineering: Plan and Build Robust Data Systems',
        author: 'Joe Reis, Matt Housley',
        url: 'https://www.goodreads.com/en/book/show/61218623-fundamentals-of-data-engineering',
      },
            {
        image: import('@/assets/favorites/books/book8.jpg'),
        title: 'Expert Data Modeling with Power BI',
        author: 'Soheil Bakhshi',
        url: 'https://www.goodreads.com/book/show/58323802-expert-data-modeling-with-power-bi',
      },
                  {
        image: import('@/assets/favorites/books/book11.jpg'),
        title: 'Fundamentals of Microsoft Fabric: Designing End-to-End Analytics Solutions',
        author: 'Nikola Ilic, Ben Weissman',
        url: 'https://www.goodreads.com/book/show/237764924-fundamentals-of-microsoft-fabric',
      },
    ],
  },
  people: {
    title: 'People I learn from',
    data: [
      {
        image: import('@/assets/favorites/people/person1.jpg'),
        name: 'Injae Park',
        url: 'https://www.linkedin.com/in/injae-park/',
      },
      {
        image: import('@/assets/favorites/people/person9.png'),
        name: 'Nikola Ilic',
        url: 'https://www.linkedin.com/in/nikola-ilic-data-mozart/',
      },
      {
        image: import('@/assets/favorites/people/person3.jpg'),
        name: 'Alex Freberg',
        url: 'https://www.linkedin.com/in/alex-freberg/',
      },
      {
        image: import('@/assets/favorites/people/person8.jpg'),
        name: 'Yassine Mahboub',
        url: 'https://www.linkedin.com/in/yassine-mahboub/',
      },
      {
        image: import('@/assets/favorites/people/person7.jpg'),
        name: 'Luke Barousse',
        url: 'https://www.linkedin.com/in/luke-b/',
      },
      {
        image: import('@/assets/favorites/people/person6.jpg'),
        name: 'Adrian Chodkowski',
        url: 'https://www.linkedin.com/in/adriansql/',
      },
    ],
  },
  medias: {
    title: 'Media I follow',
    data: [
      {
        image: import('@/assets/favorites/media/media1.jpg'),
        title: 'Guy in a Cube',
        type: 'YouTube channel',
        url: 'https://www.youtube.com/@GuyInACube',
      },
      {
        image: import('@/assets/favorites/media/media2.jpg'),
        title: 'How to Power BI',
        type: 'YouTube channel',
        url: 'https://www.youtube.com/@HowtoPowerBI',
      },
      {
        image: import('@/assets/favorites/media/media7.jpg'),
        title: 'Seattle Data Guy',
        type: 'YouTube channel',
        url: 'https://www.youtube.com/@SeattleDataGuy',
      },
      {
        image: import('@/assets/favorites/media/media8.jpg'),
        title: 'DataExpert',
        type: 'YouTube channel',
        url: 'https://www.youtube.com/@EcZachly_',
      },
      {
        image: import('@/assets/favorites/media/media5.jpg'),
        title: 'Maven Analytics',
        type: 'YouTube channel',
        url: 'https://www.youtube.com/@MavenAnalytics',
      },
      {
        image: import('@/assets/favorites/media/media9.jpg'),
        title: 'DataTalksClub',
        type: 'YouTube channel',
        url: 'https://www.youtube.com/@DataTalksClub',
      },
    ],
  },
} as const satisfies ReadonlyDeep<FavoritesSection>;

export default favoritesSectionData;
