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
import { Badge } from '@/components/ui/badge';

type Offer = {
  id: string;
  title: string;
  description: string;
  originalPrice: number;
  salePrice: number;
  imageId: string;
  link: string;
};

const offers: Offer[] = [
  {
    id: '1',
    title: 'Curso de Páscoa 2024',
    description: 'Aprenda a fazer os ovos de colher que são tendência e fature alto.',
    originalPrice: 147.0,
    salePrice: 47.0,
    imageId: 'exclusive-course',
    link: '#',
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

const formatPrice = (price: number) => {
  return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

export default function OffersPage() {
  return (
    <div className="container py-8 pb-24">
      <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">
        Ofertas Imperdíveis
      </h1>
      <p className="text-lg text-muted-foreground mb-10">
        Aproveite descontos exclusivos por tempo limitado!
      </p>

      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {offers.map((offer) => {
            const image = placeholderImages.find(img => img.id === offer.imageId);
            const discount = Math.round(((offer.originalPrice - offer.salePrice) / offer.originalPrice) * 100);
            return (
              <CarouselItem key={offer.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="overflow-hidden">
                    <CardContent className="relative flex flex-col items-center justify-center p-0">
                      <Badge className="absolute top-2 right-2 z-10 text-base">
                        {discount}% OFF
                      </Badge>
                      <div className="relative aspect-video w-full">
                        <Image
                          src={image?.imageUrl || ''}
                          alt={offer.title}
                          fill
                          className="object-cover"
                          data-ai-hint={image?.imageHint || ''}
                        />
                      </div>
                      <div className='p-6 w-full'>
                          <h3 className="text-lg font-semibold">{offer.title}</h3>
                          <p className="text-sm text-muted-foreground mt-2 mb-4 h-10">{offer.description}</p>
                          <div className="flex items-center gap-2 mb-4">
                            <span className="text-xl font-bold text-primary">{formatPrice(offer.salePrice)}</span>
                            <span className="text-sm text-muted-foreground line-through">{formatPrice(offer.originalPrice)}</span>
                          </div>
                          <Button className='w-full'>Aproveitar oferta</Button>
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
