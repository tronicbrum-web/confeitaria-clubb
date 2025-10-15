'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

type ContentCardProps = {
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  link: string;
};

export function ContentCard({ title, description, imageUrl, imageHint, link }: ContentCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden bg-card/70 backdrop-blur-sm transition-all hover:bg-card/90 hover:scale-105 hover:shadow-2xl hover:shadow-primary/10">
      <CardHeader className="p-0">
        <div className="relative aspect-video w-full bg-muted/20 rounded-t-lg">
          {imageUrl ? (
            <Image 
              src={imageUrl} 
              alt={description} 
              fill 
              className="object-contain p-4"
              data-ai-hint={imageHint}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-muted">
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
        <Button asChild className="w-full">
          <Link href={link}>
            Ver Conteúdo
            <ArrowRight className="ml-2" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
