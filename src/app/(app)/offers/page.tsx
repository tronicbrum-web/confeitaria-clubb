'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { placeholderImages } from '@/lib/placeholder-images';
import { offersData, coursesData, type Offer, type Course } from '@/lib/data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';


const formatPrice = (price: number) => {
  return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

export default function OffersPage() {
  const { toast } = useToast();
  const [purchasedCourses, setPurchasedCourses] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('purchasedCourses');
      setPurchasedCourses(saved ? new Set(JSON.parse(saved)) : new Set());
    }
  }, []);
  
  const handlePurchase = (courseId: string | undefined, link: string) => {
    if (link && link !== '#') {
      window.open(link, '_blank');
      return;
    }

    if (!courseId) {
      toast({
        title: 'Oferta Inválida',
        description: 'Não foi possível identificar o curso desta oferta.',
        variant: 'destructive',
      });
      return;
    }

    const updatedPurchases = new Set(purchasedCourses);
    updatedPurchases.add(courseId);
    setPurchasedCourses(updatedPurchases);
    localStorage.setItem('purchasedCourses', JSON.stringify(Array.from(updatedPurchases)));
    
    const course = coursesData.find(c => c.id === courseId);
    toast({
      title: 'Compra realizada com sucesso!',
      description: `O curso "${course?.title || 'desconhecido'}" foi adicionado à sua área de membros.`,
    });
  };

  const availableOffers = offersData.filter(offer => !purchasedCourses.has(offer.courseId || ''));

  return (
    <div className="container py-8 pb-24">
      <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">
        Ofertas Imperdíveis
      </h1>
      <p className="text-lg text-muted-foreground mb-10">
        Aproveite descontos exclusivos por tempo limitado!
      </p>
      
      {availableOffers.length > 0 ? (
        <Carousel
          opts={{
            align: 'start',
            loop: availableOffers.length > 2,
          }}
          className="w-full"
        >
          <CarouselContent>
            {availableOffers.map((offer) => {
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
                        <div className="relative aspect-[3/4] w-full">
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
                            <p className="text-sm text-muted-foreground mt-2 mb-4">{offer.description}</p>
                            <div className="flex items-center gap-2 mb-4">
                              <span className="text-xl font-bold text-primary">{formatPrice(offer.salePrice)}</span>
                              <span className="text-sm text-muted-foreground line-through">{formatPrice(offer.originalPrice)}</span>
                            </div>
                            <Button onClick={() => handlePurchase(offer.courseId, offer.link)} className='w-full'>
                                Aproveitar oferta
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
      ) : (
        <div className="text-center py-10">
          <p className="text-muted-foreground">Parabéns! Você já aproveitou todas as nossas ofertas disponíveis.</p>
        </div>
      )}
    </div>
  );
}
