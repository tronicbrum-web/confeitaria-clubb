'use client';

import { ContentCard } from '@/components/dashboard/ContentCard';
import { placeholderImages } from '@/lib/placeholder-images';
import { coursesData, type Course } from '@/lib/data';

export default function CoursesPage() {
  return (
    <div className="container py-8 pb-24">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Nossos Cursos
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">Aprimore suas habilidades e encante seus clientes.</p>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {coursesData.map((item) => {
          const image = placeholderImages.find(img => img.id === item.imageId);
          return (
            <ContentCard
              key={item.id}
              title={item.title}
              description={item.description}
              imageUrl={item.imageUrl || image?.imageUrl || ''}
              imageHint={image?.imageHint || ''}
              link={item.link}
            />
          )
        })}
      </div>
    </div>
  );
}
