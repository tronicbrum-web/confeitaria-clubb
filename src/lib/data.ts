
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
    driveUrl: 'https://drive.google.com/file/d/1GaNlA32gV8Lb8r2YbpIzehtjBCde7o-A/preview',
    imageId: 'geladinho-gourmet'
  },
  {
    id: '2',
    title: 'Receitas de Sorvete',
    description: 'Deliciosas e refrescantes receitas de sorvete para todos os gostos.',
    imageUrl: 'https://i.imgur.com/MY0xW6K.jpg',
    driveUrl: 'https://drive.google.com/file/d/1Lwif4AzKIaf5THhJSoDhhBIoy_HWUNrq/preview',
    imageId: 'ice-cream-recipes'
  },
  {
    id: '3',
    title: 'Donuts Magnífico',
    description: 'Descubra os segredos para fazer donuts perfeitos, fofinhos e deliciosos.',
    imageUrl: 'https://i.imgur.com/4ICYISi.jpg',
    driveUrl: 'https://drive.google.com/file/d/1JBs6-_RyAjuh8ZNtwRmL9AcTRUHM1msW/preview',
    imageId: 'donuts'
  },
  {
    id: '4',
    title: 'Trufas Lucrativas',
    description: 'Aprenda a fazer trufas deliciosas e aumente sua renda com receitas fáceis.',
    imageUrl: 'https://i.imgur.com/g0oydSw.jpg',
    driveUrl: 'https://drive.google.com/file/d/1vTOM6z3xQrHuWUAAflaj_qu-NaS41TvI/preview',
    imageId: 'chocolate-truffles'
  },
  {
    id: '5',
    title: 'Recheios Secretos',
    description: 'Descubra os recheios que vão transformar seus bolos e doces.',
    imageUrl: 'https://i.imgur.com/ujt6ZcE.jpg',
    driveUrl: 'https://drive.google.com/file/d/195zilbvoxUSudXblc23sbijxT58YzVtm/preview',
    imageId: 'recheios-secretos'
  },
    {
    id: '12',
    title: 'Receitas que não vão ao fogo',
    description: 'Aprenda a fazer recheios deliciosos e práticos que não precisam ir ao fogo.',
    imageUrl: 'https://i.imgur.com/9Y6x2g2.jpg',
    driveUrl: '#',
    imageId: 'no-bake-recipes'
  },
  {
    id: '6',
    title: 'Brigadeiros Magnífico',
    description: 'Aprenda a fazer brigadeiros gourmet que são pura arte e sabor.',
    imageUrl: 'https://i.imgur.com/wka2wdL.jpg',
    driveUrl: 'https://drive.google.com/file/d/1-kpvFVnrYTwanPZ6Y68qUnmGhzbls5pT/preview',
    imageId: 'brigadeiros-magnifico'
  },
  {
    id: '7',
    title: 'Cupcakes Gourmet',
    description: 'Desvende os segredos dos cupcakes gourmet e crie pequenas obras de arte comestíveis.',
    imageUrl: 'https://i.imgur.com/SuWdSJn.jpg',
    driveUrl: 'https://drive.google.com/file/d/1FFbvA2MZip5oDReL3o8mnaGlKnYcICNS/preview',
    imageId: 'cupcakes-3'
  },
  {
    id: '8',
    title: 'Tortas Geladas',
    description: 'Deliciosas receitas de tortas geladas para encantar a todos.',
    imageUrl: 'https://i.imgur.com/6BesUXT.jpg',
    driveUrl: 'https://drive.google.com/file/d/1PPUCiVB8ZY2PHVKIu-17G-8ggKglQZr0/preview',
    imageId: 'tortas-geladas'
  },
  {
    id: '9',
    title: 'Bônus Bolo Vulcão',
    description: 'Receitas irresistíveis de bolo vulcão para surpreender.',
    imageUrl: 'https://i.imgur.com/Vwj6q2Y.jpg',
    driveUrl: 'https://drive.google.com/file/d/1EMe1ZbSaDdAfEK2DZXR3_wy0rb1UJnuS/preview',
    imageId: 'bolo-vulcao'
  },
  {
    id: '10',
    title: 'Bônus Bolo no Palito',
    description: 'Uma forma criativa e deliciosa de apresentar bolos em festas.',
    imageUrl: 'https://i.imgur.com/3TJ0ReV.jpg',
    driveUrl: 'https://drive.google.com/file/d/1kDrhROd3t-ziXLU6_0KT26OrVlTclUbd/preview',
    imageId: 'bolo-no-palito'
  },
  {
    id: '11',
    title: 'Bônus Mini Pudim',
    description: 'Aprenda a fazer mini pudins deliciosos e perfeitos para vender.',
    imageUrl: 'https://i.imgur.com/pSxkQNY.jpg',
    driveUrl: 'https://drive.google.com/file/d/1CMTZvNfWatzlyr6N_qscahFHZDeGOz5f/preview',
    imageId: 'mini-pudim'
  },
  {
    id: 'driver-all',
    title: 'Driver Todos os Livros',
    description: 'Acesse todos os livros em um só lugar.',
    imageUrl: 'https://i.imgur.com/sH2vnct.jpg',
    driveUrl: 'https://drive.google.com/drive/folders/1GO3X7OsTc28jRAH4TbJMhix4iveaO9Dl',
    imageId: 'driver-all-books'
  }
];


// Courses
export type Lesson = { id: string; title: string; videoId?: string; duration?: string; };
export type Module = { id:string; title: string; lessons: Lesson[] };
export type CourseDetails = {
  courseId: string;
  welcomeVideoId: string;
  welcomeText: string;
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
  {
    id: '2',
    title: 'Recheios que não vão ao fogo',
    description: 'Aprenda a fazer recheios deliciosos e práticos que não precisam ir ao fogo.',
    imageId: 'recheios-secretos',
    imageUrl: 'https://i.imgur.com/ujt6ZcE.jpg',
    link: '/courses/2'
  }
];

// Use 'let' to make the array mutable across modules
export let allCourseContent: CourseDetails[] = [
  {
    courseId: '1',
    welcomeVideoId: 'L-2kIay9yYk', // Placeholder video
    welcomeText: `<p className="font-semibold">Seja bem-vindo(a) ao incrível universo do Geladinhos Gourmet Lucrativos! Estamos empolgados em tê-lo(a) a bordo, pronto(a) para explorar e aprimorar suas habilidades culinárias de maneira deliciosa e lucrativa.</p>
                <h3 className="text-foreground">Descubra seu Potencial Empreendedor: Geladinhos que Encantam e Lucram!</h3>
                <p>Este curso foi cuidadosamente elaborado para transformar sua paixão por geladinhos em uma jornada de sucesso. Seja você um entusiasta da culinária ou um empreendedor em busca de uma nova oportunidade, o Geladinho Gourmet é uma escolha incrível.</p>
                <h3 className="text-foreground">Possibilidades Ilimitadas para Renda Extra ou Principal</h3>
                <p>Você já imaginou transformar sua paixão por fazer geladinhos em uma fonte de renda extra ou mesmo torná-la sua atividade principal? Com as habilidades que você desenvolverá ao longo deste curso, as possibilidades são verdadeiramente ilimitadas.</p>
                <h3 className="text-foreground">O Que Você Encontrará no Curso:</h3>
                <ul>
                  <li><strong>Receitas Exclusivas:</strong> Desde os clássicos até versões especiais como alcoólicas, diet, low carb e sem lactose, você aprenderá receitas que encantarão todos os gostos.</li>
                  <li><strong>Técnicas Avançadas:</strong> Dominar as técnicas certas é crucial no mundo dos geladinhos gourmet. Vamos guiá-lo(a) por cada passo, garantindo que seus produtos se destaquem.</li>
                  <li><strong>Dicas de Negócio:</strong> Descubra estratégias para iniciar seu próprio negócio de geladinhos, desde a produção até a comercialização. Transforme sua paixão em lucro!</li>
                </ul>
                <h3 className="text-foreground">Seu Sucesso Começa Agora!</h3>
                <p>Estamos animados para acompanhar sua jornada e ver o crescimento do seu negócio. Lembre-se, cada geladinho é uma oportunidade de encantar seus clientes e impulsionar sua renda.</p>
                <p>Vamos começar essa jornada de sabor, empreendedorismo e sucesso juntos!</p>
                <p><strong>Seja bem-vindo(a) ao Curso de Geladinho Gourmet Lucrativos.</strong></p>
                <p><em>Atenciosamente,<br/>Equipe Geladinhos Gourmet.</em></p>`,
    modules: [
      {
          id: 'm1',
          title: 'Módulo 1: Começando do Zero',
          lessons: [
              { id: 'l1-1', title: 'Calda Base (Receita Universal)', videoId: '_8h4M0-P0c0', duration: '10:35' },
          ]
      }
    ],
  },
  {
    courseId: '2',
    welcomeVideoId: '',
    welcomeText: `<p className="font-semibold">Olá! Seja muito bem-vindo(a) ao curso "Recheios que não vão ao fogo"! Primeiramente, quero agradecer por você ter adquirido este material, que foi feito com muito carinho e dedicação.</p>
                <p>Aqui você vai aprender receitas de recheios que são super práticos, pois não precisam ir ao fogo. Isso vai economizar seu tempo na cozinha e te permitir criar doces incríveis de forma muito mais rápida.</p>
                <h3 className="text-foreground">O que você vai aprender</h3>
                <p>Neste curso, vamos explorar diversas receitas de recheios versáteis que podem ser usados em bolos, tortas, cones trufados e muito mais. Prepare-se para soltar a imaginação!</p>
                <p>Vamos começar?</p>
                <p><em>Atenciosamente,<br/>Equipe Confeitaria Premium.</em></p>`,
    modules: [
        {
            id: 'm2-1',
            title: 'Módulo 1: Introdução',
            lessons: []
        }
    ],
  }
];

// This remains for admin module editing compatibility
// Consider refactoring admin pages to use `allCourseContent`
export let courseContent: CourseDetails = allCourseContent.find(c => c.courseId === '1')!;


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
  {
    id: '2',
    title: 'Envasadora de Geladinho Gourmet',
    description: 'Encha seus saquinhos de geladinho de forma rápida, prática e sem sujeira.',
    imageId: 'geladinho-filler',
    link: '#',
    imageUrl: 'https://i.imgur.com/qJJ4pJI.jpg',
  },
  {
    id: '3',
    title: 'PLACA PORCIONADORA DE DOCES E BRIGADEIRO',
    description: 'Placa para porcionar doces e brigadeiros. 45 furos de 13g.',
    imageId: 'baking-tools',
    link: '#',
    imageUrl: 'https://i.imgur.com/j5duGwh.jpg',
  }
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
  courseId?: string;
  imageUrl?: string;
};

export let offersData: Offer[] = [
  {
    id: '1',
    title: 'Curso de Páscoa 2025',
    description: 'Aprenda a fazer os ovos de colher que são tendência e fature alto.',
    originalPrice: 147.0,
    salePrice: 47.0,
    imageId: 'exclusive-course',
    link: '#',
    courseId: '2',
    imageUrl: 'https://i.imgur.com/TnXFoU3.jpg'
  },
  {
    id: '2',
    title: 'Doces Caramelizados',
    description: 'Transforme coco em luxo! Aprenda a criar a irresistível bala baiana e adicione um toque crocante de ouro ao seu menu.',
    originalPrice: 247.0,
    salePrice: 49.4,
    imageId: 'premium-ingredients',
    link: '#',
    imageUrl: 'https://i.imgur.com/EHhc5BO.jpg'
  },
  {
    id: '3',
    title: 'morangos do amor',
    description: 'Mergulhe em uma paixão de sabor com nossos morangos do amor, a combinação perfeita de doçura e romance.',
    originalPrice: 97.0,
    salePrice: 27.0,
    imageId: 'cake-decorated',
    link: '#',
    imageUrl: 'https://i.imgur.com/A1X5FRD.jpg'
  },
];
