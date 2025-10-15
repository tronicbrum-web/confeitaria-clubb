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
import { productsData } from '@/lib/data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function StorePage() {
  return (
    <div className="container py-8 pb-24">
      <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">
        Achadinhos
      </h1>
      <p className="text-lg text-muted-foreground mb-10">
        Produtos e utensílios incríveis selecionados para você.
      </p>

      <Carousel
        opts={{
          align: 'start',
          loop: productsData.length > 2,
        }}
        className="w-full"
      >
        <CarouselContent>
          {productsData.map((product) => {
            const image = placeholderImages.find(img => img.id === product.imageId);
            const imageUrl = product.imageUrl || image?.imageUrl;

            return (
              <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="overflow-hidden">
                    <CardContent className="flex flex-col items-center justify-center p-0">
                      <div className="relative aspect-video w-full">
                        {imageUrl ? (
                          <Image
                            src={imageUrl}
                            alt={product.title}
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
                          <h3 className="text-lg font-semibold">{product.title}</h3>
                          <p className="text-sm text-muted-foreground mt-2 mb-6 h-10">{product.description}</p>
                          <Button asChild className='w-full'>
                            <Link href={product.link} target='_blank'>
                              Ver produto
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
