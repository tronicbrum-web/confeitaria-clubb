'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { PdfViewer } from './PdfViewer';

type ContentCardProps = {
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  link: string;
  isPdf?: boolean;
};

export function ContentCard({ title, description, imageUrl, imageHint, link, isPdf = false }: ContentCardProps) {
  
  const cardContent = (
    <Card className="flex flex-col overflow-hidden bg-card/70 backdrop-blur-sm transition-all hover:bg-card/90 hover:scale-105 hover:shadow-2xl hover:shadow-primary/10">
      <CardHeader className="p-0">
        <div className="relative w-full aspect-[3/2]">
          {imageUrl ? (
            <Image 
              src={imageUrl} 
              alt={title}
              fill
              className="object-cover rounded-t-lg"
              data-ai-hint={imageHint}
            />
          ) : (
            <div className="flex h-48 w-full items-center justify-center bg-muted rounded-t-lg">
                <span className="text-sm text-muted-foreground">Sem Imagem</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="mb-2 text-lg leading-tight">{title}</CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full">
          Ver Conteúdo
          <ArrowRight className="ml-2" />
        </Button>
      </CardFooter>
    </Card>
  );

  if (isPdf) {
    return (
        <PdfViewer driveUrl={link} title={title}>
            {cardContent}
        </PdfViewer>
    )
  }

  return (
    <Link href={link} passHref>
      {cardContent}
    </Link>
  );
}
