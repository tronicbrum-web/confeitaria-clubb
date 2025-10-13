'use client';

import { ContentCard } from '@/components/dashboard/ContentCard';
import { placeholderImages } from '@/lib/placeholder-images';

export type Course = {
  id: string;
  title: string;
  description: string;
  link: string;
  imageId: string;
};

const courses: Course[] = [
  {
    id: '1',
    title: 'Confeitaria Fina para Iniciantes',
    description: 'Aprenda as bases da confeitaria fina, desde massas e cremes até a finalização.',
    link: '/courses/1',
    imageId: 'fine-pastry'
  },
  {
    id: '2',
    title: 'Decoração de Bolos com Buttercream',
    description: 'Técnicas de alisamento, texturas e flores com o creme de manteiga mais versátil.',
    link: '/courses/2',
    imageId: 'buttercream-cake'
  },
  {
    id: '3',
    title: 'Viennoiserie: Croissants e Pães Folhados',
    description: 'Domine a arte da laminação para criar croissants e folhados perfeitos.',
    link: '/courses/3',
    imageId: 'croissants'
  },
  {
    id: '4',
    title: 'Chocolataria Master',
    description: 'Da temperagem à criação de bombons e esculturas de chocolate.',
    link: '/courses/4',
    imageId: 'chocolate-art'
  },
];

export default function CoursesPage() {
  return (
    <div className="container py-8 pb-24">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Nossos Cursos
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">Aprimore suas habilidades e encante seus clientes.</p>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {courses.map((item) => {
          const image = placeholderImages.find(img => img.id === item.imageId);
          return (
            <ContentCard
              key={item.id}
              title={item.title}
              description={item.description}
              imageUrl={image?.imageUrl || ''}
              imageHint={image?.imageHint || ''}
              link={item.link}
            />
          )
        })}
      </div>
    </div>
  );
}
