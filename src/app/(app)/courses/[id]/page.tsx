'use client';

import * as React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { placeholderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';

const coursesData = [
  {
    id: '1',
    title: 'Confeitaria Fina para Iniciantes',
    description: 'Aprenda as bases da confeitaria fina, desde massas e cremes até a finalização.',
    imageId: 'fine-pastry',
  },
  {
    id: '2',
    title: 'Decoração de Bolos com Buttercream',
    description: 'Técnicas de alisamento, texturas e flores com o creme de manteiga mais versátil.',
    imageId: 'buttercream-cake',
  },
  {
    id: '3',
    title: 'Viennoiserie: Croissants e Pães Folhados',
    description: 'Domine a arte da laminação para criar croissants e folhados perfeitos.',
    imageId: 'croissants',
  },
  {
    id: '4',
    title: 'Chocolataria Master',
    description: 'Da temperagem à criação de bombons e esculturas de chocolate.',
    imageId: 'chocolate-art',
  },
];

const modules = [
    { id: 'intro', title: 'Introdução', content: 'Bem-vindo ao curso! Aqui você aprenderá os fundamentos necessários para começar sua jornada na confeitaria.' },
    { id: 'm1', title: 'Módulo 1', content: 'Conteúdo do Módulo 1. Foco em massas básicas e suas variações.' },
    { id: 'm2', title: 'Módulo 2', content: 'Conteúdo do Módulo 2. Técnicas de cremes e recheios.' },
    { id: 'm3', title: 'Módulo 3', content: 'Conteúdo do Módulo 3. A arte da montagem e estruturação de bolos.' },
    { id: 'm4', title: 'Módulo 4', content: 'Conteúdo do Módulo 4. Decorações e finalizações que encantam.' },
    { id: 'm5', title: 'Módulo 5', content: 'Conteúdo do Módulo 5. Projeto final e dicas para comercialização.' },
];


export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const resolvedParams = React.use(Promise.resolve(params));
  const course = coursesData.find(c => c.id === resolvedParams.id);
  
  if (!course) {
    notFound();
  }

  const image = placeholderImages.find(img => img.id === course.imageId);

  return (
    <div className="container py-8 pb-24">
       <div className="relative aspect-video w-full max-w-4xl mx-auto rounded-lg overflow-hidden mb-8 shadow-lg">
          {image && (
            <Image
              src={image.imageUrl}
              alt={course.title}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          )}
        </div>
      <div className='max-w-4xl mx-auto'>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {course.title}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">{course.description}</p>

        <div className="mt-10">
            <h2 className="text-2xl font-semibold mb-4">Módulos do Curso</h2>
            <Accordion type="single" collapsible className="w-full">
                {modules.map((module) => (
                    <AccordionItem value={module.id} key={module.id}>
                        <AccordionTrigger className='text-lg hover:no-underline'>{module.title}</AccordionTrigger>
                        <AccordionContent className='p-4 bg-muted/50 rounded-md'>
                           {module.content}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
      </div>
    </div>
  );
}
