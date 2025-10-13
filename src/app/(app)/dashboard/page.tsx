'use client';

import { useUser } from '@/firebase';
import { ContentCard } from '@/components/dashboard/ContentCard';
import { placeholderImages } from '@/lib/placeholder-images';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';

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
    <div className="container py-8 pb-24">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Bem-vindo(a) de volta, <span className="text-primary">{userDisplayName}</span>!
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">Explore nossos livros de receitas.</p>

      <Alert className="mt-8 flex flex-col sm:flex-row items-center justify-between bg-card/70 backdrop-blur-sm border-primary/20">
        <div className='flex items-center'>
          <Users className="h-6 w-6 text-primary mr-4" />
          <div>
            <AlertTitle className="font-semibold text-foreground">Participe da nossa Comunidade!</AlertTitle>
            <AlertDescription className="text-muted-foreground">
              Troque experiências, tire dúvidas e conecte-se com outros confeiteiros no nosso grupo exclusivo.
            </AlertDescription>
          </div>
        </div>
        <Button asChild className="mt-4 sm:mt-0 sm:ml-4 flex-shrink-0">
          <Link href="https://chat.whatsapp.com/LcjhFegAOr44Fa20j7Euc9" target="_blank">
            Entrar no Grupo
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </Alert>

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
