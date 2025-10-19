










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
  },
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
    id: '2',
    title: 'Curso de Recheios que não vão ao fogo',
    description: 'Receitas práticas de recheios que economizam seu tempo na cozinha.',
    imageId: 'fine-pastry',
    imageUrl: 'https://i.imgur.com/9Y6x2g2.jpg',
    link: '/courses/2',
  },
];

// Use 'let' to make the array mutable across modules
export let allCourseContent: CourseDetails[] = [
  {
    courseId: '2',
    welcomeVideoId: 'eARk67BNF4w',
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
            lessons: [
                { id: 'l2-1-1', title: 'Chantininho de Chocolate', videoId: 'eARk67BNF4w', duration: '08:15' },
                { id: 'l2-1-2', title: 'Ganache Creme de Avelã', videoId: '9h8p0o3QOdk', duration: '10:00' },
                { id: 'l2-1-3', title: 'Ganache de Maracujá', videoId: 'UtxTdfroi70', duration: '' },
                { id: 'l2-1-4', title: 'Ganache para Blindagem de Bolo', videoId: 'hgMv9RvnywY', duration: '' },
                { id: 'l2-1-5', title: 'Recheio de Chocolate 01', videoId: 'mHj4paaIPh8', duration: '' },
                { id: 'l2-1-6', title: 'Recheio de Chocolate 02', videoId: 'QAGlOu3opOU', duration: '' },
                { id: 'l2-1-7', title: 'Recheio de Chocolate Branco', videoId: 'IVOZDk_z9ks', duration: '' },
                { id: 'l2-1-8', title: 'Recheio de Doce de Leite', videoId: 'HQp25xU_nes', duration: '' },
                { id: 'l2-1-9', title: 'Recheio de Mousse de Morango', videoId: 'ji5vQX2wkW0', duration: '' },
                { id: 'l2-1-10', title: 'Recheio para Bolo', videoId: 'M7V__yyrLJU', duration: '' },
            ]
        }
    ],
  }
];

// This remains for admin module editing compatibility
// Consider refactoring admin pages to use `allCourseContent`
export let courseContent: CourseDetails | undefined = allCourseContent.length > 0 ? allCourseContent[0] : undefined;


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
    link: 'https://www.mercadolivre.com.br/p/MLB9299258?pdp_filters=item_id:MLB5060573246&attributes=COLOR:Empire_red_vpp#origin=share&sid=share&wid=MLB5060573246&action=copy',
    imageUrl: 'https://i.imgur.com/jOdRmVe.jpg',
  },
  {
    id: '2',
    title: 'Envasadora de Geladinho Gourmet',
    description: 'Encha seus saquinhos de geladinho de forma rápida, prática e sem sujeira.',
    imageId: 'geladinho-filler',
    link: 'https://www.mercadolivre.com.br/up/MLBU3080731022?pdp_filters=item_id:MLB5323346988#origin=share&sid=share&wid=MLB5323346988&action=copy',
    imageUrl: 'https://i.imgur.com/qJJ4pJI.jpg',
  },
  {
    id: '3',
    title: 'PLACA PORCIONADORA DE DOCES E BRIGADEIRO',
    description: 'Placa para porcionar doces e brigadeiros. 45 furos de 13g.',
    imageId: 'baking-tools',
    link: 'https://www.mercadolivre.com.br/up/MLBU677022483?pdp_filters=item_id:MLB3383786271#origin=share&sid=share&wid=MLB3383786271&action=copy',
    imageUrl: 'https://i.imgur.com/j5duGwh.jpg',
  },
  {
    id: '4',
    title: 'Panela Para Mexer Doces Alumínio 10 Litros Aço Carbono',
    description: 'panela para meche massas de doces que vão ao fogo.',
    imageId: 'cooking-pan',
    link: 'https://www.mercadolivre.com.br/p/MLB19165946?pdp_filters=item_id:MLB4258624591#origin=share&sid=share&wid=MLB4258624591&action=copy',
    imageUrl: 'https://imgur.com/bFlO9xM.jpg',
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
    id: '2',
    title: 'Doces Caramelizados',
    description: 'Desvende os segredos da confeitaria de luxo! Com este curso, você aprenderá a técnica da irresistível bala baiana, transformando doces simples em criações caramelizadas e crocantes. Uma chance de ouro para elevar seu cardápio e conquistar clientes com um toque de sofisticação.',
    originalPrice: 247.0,
    salePrice: 49.4,
    imageId: 'premium-ingredients',
    link: 'https://pay.kiwify.com.br/C35tc1S',
    imageUrl: 'https://imgur.com/EHhc5BO.jpg'
  },
  {
    id: '3',
    title: 'morangos do amor',
    description: 'Mergulhe em uma paixão de sabor com nossos morangos do amor, a combinação perfeita de doçura e romance.',
    originalPrice: 48.9,
    salePrice: 27,
    imageId: 'cake-decorated',
    link: 'https://pay.kiwify.com.br/Pyt8agm',
    imageUrl: 'https://imgur.com/A1X5FRD.jpg'
  },
  {
    id: '4',
    title: 'Ovos de Páscoa de Colher',
    description: 'Transforme sua Páscoa em um negócio lucrativo! Aprenda a fazer os mais deliciosos e cobiçados ovos de colher, com recheios cremosos e decorações que encantam os olhos e o paladar. Surpreenda seus clientes e sua família!',
    originalPrice: 97,
    salePrice: 47,
    imageId: 'easter-eggs',
    link: 'https://pay.kiwify.com.br/6zIcJMq',
    imageUrl: 'https://imgur.com/dHGdhGR.jpg'
  }
];
