'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { type ReactNode } from 'react';

type PdfViewerProps = {
  driveUrl: string;
  title: string;
  children: ReactNode;
};

export function PdfViewer({ driveUrl, title, children }: PdfViewerProps) {
  // If the link is a folder or not a preview, open in a new tab
  if (!driveUrl.includes('/preview')) {
    return (
      <a href={driveUrl} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-full w-full h-full max-h-full flex flex-col p-0 sm:p-4">
         <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <DialogClose asChild>
          <Button variant="ghost" size="icon" className="absolute top-2 right-2 z-50 bg-background/50 hover:bg-background rounded-full">
            <X className="h-5 w-5" />
            <span className="sr-only">Fechar</span>
          </Button>
        </DialogClose>
        <div className="flex-1 w-full h-full pt-8 sm:pt-0 sm:rounded-lg overflow-hidden">
          <iframe
            src={driveUrl}
            className="w-full h-full border-0"
            allow="autoplay"
            title={`Visualizador de PDF: ${title}`}
          ></iframe>
        </div>
      </DialogContent>
    </Dialog>
  );
}
