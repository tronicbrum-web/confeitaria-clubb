
// --- MOCK DATA ---
// This file acts as a temporary, shared database for course content.

// Ebooks
export type Ebook = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  driveUrl: string;
  imageId: string;
};

// Use 'let' to make the array mutable across modules
export let ebooksData: Ebook[] = [
  {
    id: '1',
    title: 'E-book de Geladinho Gourmet',
    description: 'Aprenda a fazer geladinhos gourmet incríveis e lucrativos com receitas exclusivas.',
    imageUrl: 'https://i.imgur.com/yadEvkt.jpg',
    driveUrl: '#',
    imageId: 'geladinho-gourmet'
  },
  {
    id: '2',
    title: 'Receitas de Sorvete',
    description: 'Deliciosas e refrescantes receitas de sorvete para todos os gostos.',
    imageUrl: 'https://i.imgur.com/MY0xW6K.jpg',
    driveUrl: '#',
    imageId: 'ice-cream-recipes'
  },
  {
    id: '3',
    title: 'Donuts Magnífico',
    description: 'Descubra os segredos para fazer donuts perfeitos, fofinhos e deliciosos.',
    imageUrl: 'https://i.imgur.com/4ICYISi.jpg',
    driveUrl: '#',
    imageId: 'donuts'
  },
  {
    id: '4',
    title: 'Trufas Lucrativas',
    description: 'Aprenda a fazer trufas deliciosas e aumente sua renda com receitas fáceis.',
    imageUrl: 'https://i.imgur.com/g0oydSw.jpg',
    driveUrl: '#',
    imageId: 'chocolate-truffles'
  },
];


// Courses
export type Lesson = { id: string; title: string; videoId: string; duration: string; };
export type Module = { id:string; title: string; lessons: Lesson[] };
export type CourseDetails = {
  courseId: string;
  welcomeVideoId: string;
  modules: Module[];
};

export type Course = {
  id: string;
  title: string;
  description: string;
  imageId: string;
  imageUrl?: string; // Make imageUrl optional as it can come from placeholder
  link: string;
};


// Use 'let' to make the array mutable across modules
export let coursesData: Course[] = [
  {
    id: '1',
    title: 'Curso de Geladinho Gourmet',
    description: 'Aprenda as técnicas para fazer geladinhos cremosos, saborosos e lucrativos.',
    imageId: 'geladinho-gourmet',
    imageUrl: 'https://i.imgur.com/yadEvkt.jpg',
    link: '/courses/1'
  },
];

// Use 'let' to make the array mutable across modules
export let courseContent: CourseDetails = {
  courseId: '1',
  welcomeVideoId: 'L-2kIay9yYk', // Placeholder video
  modules: [
    {
      id: 'm1',
      title: 'Módulo 1: Bases e Caldas',
      lessons: [
        { id: 'l1-1', title: 'Introdução aos Ingredientes', videoId: '_8h4M0-P0c0', duration: '10:15' },
        { id: 'l1-2', title: 'Calda Base (Receita Universal)', videoId: 'sWqZ0g_lqI4', duration: '14:30' },
        { id: 'l1-3', title: 'Técnicas de Balanceamento', videoId: 't-493n2O2o8', duration: '11:50' },
      ],
    },
    {
      id: 'm2',
      title: 'Módulo 2: Receitas de Frutas',
      lessons: [
        { id: 'l2-1', title: 'Geladinho de Morango Cremoso', videoId: 'uD-a3h6N88w', duration: '08:45' },
        { id: 'l2-2', title: 'Geladinho de Maracujá com Semente', videoId: 'Z_S8uVv2L9I', duration: '11:20' },
        { id: 'l2-3', title: 'Geladinho Detox (Abacaxi e Hortelã)', videoId: '_8h4M0-P0c0', duration: '09:55' },
      ],
    },
    {
      id: 'm3',
      title: 'Módulo 3: Receitas Cremosas e Especiais',
      lessons: [
        { id: 'l3-1', title: 'Ninho com Nutella', videoId: 'sWqZ0g_lqI4', duration: '15:00' },
        { id: 'l3-2', title: 'Oreo (Sensação do Momento)', videoId: 't-493n2O2o8', duration: '12:10' },
        { id: 'l3-3', title: 'Romeu e Julieta', videoId: 'uD-a3h6N88w', duration: '10:30' },
      ],
    },
     {
      id: 'm4',
      title: 'Módulo 4: Embalagem e Vendas',
      lessons: [
        { id: 'l4-1', title: 'Como Embalar Corretamente', videoId: 'Z_S8uVv2L9I', duration: '07:25' },
        { id: 'l4-2', title: 'Precificação e Margem de Lucro', videoId: '_8h4M0-P0c0', duration: '16:40' },
        { id: 'l4-3', title: 'Dicas de Divulgação e Vendas', videoId: 'sWqZ0g_lqI4', duration: '13:00' },
      ],
    },
  ],
};


// Store Products
export type Product = {
  id: string;
  title: string;
  description: string;
  imageId: string;
  link: string;
  imageUrl?: string;
};

// Use 'let' to make the array mutable across modules
export let productsData: Product[] = [
  {
    id: '1',
    title: 'Batedeira Planetária SuperChef',
    description: 'A batedeira ideal para massas pesadas e delicadas. Potência e design no seu balcão.',
    imageId: 'planetary-mixer',
    link: '#',
    imageUrl: 'https://i.imgur.com/jOdRmVe.jpg',
  },
];

// Offers
export type Offer = {
  id: string;
  title: string;
  description: string;
  originalPrice: number;
  salePrice: number;
  imageId: string;
  link: string;
  imageUrl?: string;
  courseId?: string;
};

export let offersData: Offer[] = [
  {
    id: '1',
    title: 'Curso de Páscoa 2024',
    description: 'Aprenda a fazer os ovos de colher que são tendência e fature alto.',
    originalPrice: 147.0,
    salePrice: 47.0,
    imageId: 'exclusive-course',
    link: '#',
    courseId: '2',
  },
  {
    id: '2',
    title: 'Kit Ingredientes Premium',
    description: 'Chocolate belga, favas de baunilha e mais para receitas inesquecíveis.',
    originalPrice: 299.0,
    salePrice: 199.0,
    imageId: 'premium-ingredients',
    link: '#',
  },
  {
    id: '3',
    title: 'Apostila Bolos Caseiros',
    description: 'As melhores receitas de bolos fofinhos para o café da tarde.',
    originalPrice: 97.0,
    salePrice: 27.0,
    imageId: 'cake-decorated',
    link: '#',
  },
];
