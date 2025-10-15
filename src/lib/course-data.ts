
// --- MOCK DATA ---
// This file acts as a temporary, shared database for course content.

export type Lesson = { id: string; title: string; videoId: string; duration: string; };
export type Module = { id: string; title: string; lessons: Lesson[] };
export type CourseDetails = {
  courseId: string;
  welcomeVideoId: string;
  modules: Module[];
};

export const coursesData = [
  {
    id: '1',
    title: 'Confeitaria Fina para Iniciantes',
    description: 'Aprenda as bases da confeitaria fina, desde massas e cremes até a finalização.',
    imageId: 'fine-pastry',
  },
];

export const courseContent: CourseDetails = {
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
