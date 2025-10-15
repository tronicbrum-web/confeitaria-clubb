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
import { offersData } from '@/lib/data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';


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
          loop: offersData.length > 2,
        }}
        className="w-full"
      >
        <CarouselContent>
          {offersData.map((offer) => {
            const image = placeholderImages.find(img => img.id === offer.imageId);
            const imageUrl = offer.imageUrl || image?.imageUrl;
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
                        {imageUrl ? (
                          <Image
                            src={imageUrl}
                            alt={offer.title}
                            fill
                            className="object-cover"
                            data-ai-hint={image?.imageHint || ''}
                          />
                        ) : (
                           <div className="flex h-full w-full items-center justify-center bg-muted">
                            <span className="text-sm text-muted-foreground">Sem Imagem</span>
                          </div>
                        )}
                      </div>
                      <div className='p-6 w-full'>
                          <h3 className="text-lg font-semibold">{offer.title}</h3>
                          <p className="text-sm text-muted-foreground mt-2 mb-4 h-10">{offer.description}</p>
                          <div className="flex items-center gap-2 mb-4">
                            <span className="text-xl font-bold text-primary">{formatPrice(offer.salePrice)}</span>
                            <span className="text-sm text-muted-foreground line-through">{formatPrice(offer.originalPrice)}</span>
                          </div>
                          <Button asChild className='w-full'>
                            <Link href={offer.link} target='_blank'>
                              Aproveitar oferta
                            </Link>
                          </Button>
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
