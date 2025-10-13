'use client';

import { useUser } from '@/firebase';
import { ContentCard } from '@/components/dashboard/ContentCard';
import { placeholderImages } from '@/lib/placeholder-images';

export type Content = {
  id: string;
  title: string;
  description: string;
  link: string;
  imageId: string;
};

const content: Content[] = [
  { 
    id: '1', 
    title: 'Bolos de Festa Incríveis', 
    description: 'Aprenda a criar bolos deslumbrantes para qualquer celebração.',
    link: '#',
    imageId: 'cake-decorated'
  },
  { 
    id: '2', 
    title: 'Macarons Perfeitos', 
    description: 'Domine a arte de fazer macarons com recheios deliciosos.',
    link: '#',
    imageId: 'macarons-colorful'
  },
  { 
    id: '3', 
    title: 'Segredos do Brownie', 
    description: 'Descubra como fazer brownies com a casquinha perfeita e super úmidos.',
    link: '#',
    imageId: 'brownie-stack'
  },
  { 
    id: '4', 
    title: 'Técnicas com Chocolate', 
    description: 'Temperagem, ganaches e decorações com chocolate nobre.',
    link: '#',
    imageId: 'chocolate-truffles'
  },
];


export default function DashboardPage() {
  const { user } = useUser();
  const userDisplayName = user?.displayName || user?.email?.split('@')[0] || 'Confeiteiro(a)';

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Bem-vindo(a) de volta, <span className="text-primary">{userDisplayName}</span>!
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">Continue sua jornada no mundo da confeitaria.</p>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {content.map((item) => {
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
