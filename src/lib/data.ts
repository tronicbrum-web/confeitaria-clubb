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
    driveUrl: 'https://drive.google.com/file/d/1T7g008lZoyVz_tfpkLjNzoyScFPen4js/view?usp=drivesdk',
    imageId: 'geladinho-gourmet'
  },
  {
    id: '2',
    title: 'Receitas de Sorvete',
    description: 'Deliciosas e refrescantes receitas de sorvete para todos os gostos.',
    imageUrl: 'https://i.imgur.com/MY0xW6K.jpg',
    driveUrl: 'https://drive.google.com/file/d/1gA67ftoxOpWDrnSDTiOD3hFMLMA22glD/view?usp=drivesdk',
    imageId: 'ice-cream-recipes'
  },
  {
    id: '3',
    title: 'Donuts Magnífico',
    description: 'Descubra os segredos para fazer donuts perfeitos, fofinhos e deliciosos.',
    imageUrl: 'https://i.imgur.com/4ICYISi.jpg',
    driveUrl: 'https://drive.google.com/file/d/1dfI4ioQJDeOB-oW-3TFg44fcW5dflAQE/view?usp=drivesdk',
    imageId: 'donuts'
  },
  {
    id: '4',
    title: 'Trufas Lucrativas',
    description: 'Aprenda a fazer trufas deliciosas e aumente sua renda com receitas fáceis.',
    imageUrl: 'https://i.imgur.com/g0oydSw.jpg',
    driveUrl: 'https://drive.google.com/file/d/1fIfJlKrIJEyDhDkERi0xa6blswguqnzV/view?usp=drivesdk',
    imageId: 'chocolate-truffles'
  },
];


// Courses
export type Lesson = { id: string; title: string; videoId: string; duration: string; };
export type Module = { id: string; title: string; lessons: Lesson[] };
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
    title: 'Confeitaria Fina para Iniciantes',
    description: 'Aprenda as bases da confeitaria fina, desde massas e cremes até a finalização.',
    imageId: 'fine-pastry',
    link: '/courses/1'
  },
];

// Use 'let' to make the array mutable across modules
export let courseContent: CourseDetails = {
  courseId: '1',
  welcomeVideoId: 'L-2kIay9yYk',
  modules: [
    {
      id: 'm1',
      title: 'Módulo 1: Massas Básicas',
      lessons: [
        { id: 'l1-1', title: 'Pão de Ló: O Clássico', videoId: '_8h4M0-P0c0', duration: '12:30' },
        { id: 'l1-2', title: 'Genoise: A Base Europeia', videoId: 'sWqZ0g_lqI4', duration: '15:45' },
        { id: 'l1-3', title: 'Massa Amanteigada: Estrutura e Sabor', videoId: 't-493n2O2o8', duration: '18:20' },
      ],
    },
    {
      id: 'm2',
      title: 'Módulo 2: Cremes e Recheios',
      lessons: [
        { id: 'l2-1', title: 'Creme de Confeiteiro (Patissière)', videoId: 'uD-a3h6N88w', duration: '10:10' },
        { id: 'l2-2', title: 'Ganaches: Versatilidade do Chocolate', videoId: 'Z_S8uVv2L9I', duration: '14:55' },
        { id: 'l2-3', title: 'Mousses Leves e Aveludadas', videoId: '_8h4M0-P0c0', duration: '13:40' },
      ],
    },
    {
      id: 'm3',
      title: 'Módulo 3: Montagem e Estrutura',
       lessons: [
        { id: 'l3-1', title: 'Nivelamento e Prensagem', videoId: 'sWqZ0g_lqI4', duration: '09:30' },
        { id: 'l3-2', title: 'Estrutura para Bolos de Andar', videoId: 't-493n2O2o8', duration: '17:05' },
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
  },
  {
    id: '2',
    title: 'Kit Confeiteiro Essencial',
    description: 'Tudo que você precisa para começar: espátulas, bicos, sacos de confeitar e mais.',
    imageId: 'baking-kit',
    link: '#',
  },
  {
    id: '3',
    title: 'Formas de Silicone Premium',
    description: 'Crie sobremesas com formatos perfeitos. Flexíveis, antiaderentes e fáceis de limpar.',
    imageId: 'silicone-molds',
    link: '#',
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
