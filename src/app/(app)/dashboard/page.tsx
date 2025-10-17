'use client';

import { ContentCard } from '@/components/dashboard/ContentCard';
import { placeholderImages } from '@/lib/placeholder-images';
import { ebooksData } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { PdfViewer } from '@/components/dashboard/PdfViewer';

export default function DashboardPage() {
  return (
    <div className="container py-8 pb-24">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Área de Membros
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
        {ebooksData.map((item) => {
          const image = placeholderImages.find(img => img.id === item.imageId);
          return (
            <ContentCard 
              key={item.id}
              title={item.title}
              description={item.description}
              imageUrl={item.imageUrl || ''}
              imageHint={image?.imageHint || ''}
              link={item.driveUrl}
              isPdf={true}
            />
          )
        })}
      </div>
    </div>
  );
}
