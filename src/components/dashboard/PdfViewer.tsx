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
import { ArrowRight, X } from 'lucide-react';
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
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0">
        <DialogHeader className="p-4 border-b flex-row flex justify-between items-center">
          <DialogTitle>{title}</DialogTitle>
          <DialogClose asChild>
            <Button variant="ghost" size="icon">
              <X className="h-4 w-4" />
            </Button>
          </DialogClose>
        </DialogHeader>
        <div className="flex-1 w-full h-full">
          <iframe
            src={driveUrl}
            className="w-full h-full border-0"
            allow="autoplay"
          ></iframe>
        </div>
      </DialogContent>
    </Dialog>
  );
}
