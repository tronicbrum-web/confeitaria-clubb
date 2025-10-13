'use client';

import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { placeholderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

type Product = {
  id: string;
  title: string;
  description: string;
  imageId: string;
  link: string;
};

const products: Product[] = [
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

export default function StorePage() {
  return (
    <div className="container py-8 pb-24">
      <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">
        Nossa Loja
      </h1>
      <p className="text-lg text-muted-foreground mb-10">
        Equipamentos e utensílios selecionados para você.
      </p>

      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {products.map((product) => {
            const image = placeholderImages.find(img => img.id === product.imageId);
            return (
              <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="overflow-hidden">
                    <CardContent className="flex flex-col items-center justify-center p-0">
                      <div className="relative aspect-video w-full">
                        <Image
                          src={image?.imageUrl || ''}
                          alt={product.title}
                          fill
                          className="object-cover"
                          data-ai-hint={image?.imageHint || ''}
                        />
                      </div>
                      <div className='p-6 w-full'>
                          <h3 className="text-lg font-semibold">{product.title}</h3>
                          <p className="text-sm text-muted-foreground mt-2 mb-6 h-10">{product.description}</p>
                          <Button className='w-full'>Ver produto</Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
    </div>
  );
}
