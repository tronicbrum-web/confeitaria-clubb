'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Edit, Trash, BookOpen } from 'lucide-react';
import Image from 'next/image';

type Ebook = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  driveUrl: string;
};

// Mock data, to be replaced with Firestore data
const initialEbooks: Ebook[] = [
  {
    id: '1',
    title: 'E-book de Geladinho Gourmet',
    description: 'Aprenda a fazer geladinhos gourmet incríveis e lucrativos com receitas exclusivas.',
    imageUrl: 'https://i.imgur.com/yadEvkt.jpg',
    driveUrl: 'https://drive.google.com/file/d/1T7g008lZoyVz_tfpkLjNzoyScFPen4js/view?usp=drivesdk',
  },
];

export function ManageEbooks() {
  const [ebooks, setEbooks] = useState<Ebook[]>(initialEbooks);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingEbook, setEditingEbook] = useState<Ebook | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    driveUrl: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const showForm = (ebook: Ebook | null = null) => {
    setEditingEbook(ebook);
    setFormData(
      ebook
        ? { title: ebook.title, description: ebook.description, imageUrl: ebook.imageUrl, driveUrl: ebook.driveUrl }
        : { title: '', description: '', imageUrl: '', driveUrl: '' }
    );
    setIsFormVisible(true);
  };

  const hideForm = () => {
    setIsFormVisible(false);
    setEditingEbook(null);
  };

  const handleSave = () => {
    // In a real app, this would save to Firestore
    if (editingEbook) {
      setEbooks(ebooks.map((e) => (e.id === editingEbook.id ? { ...e, ...formData } : e)));
    } else {
      const newEbook: Ebook = { id: Date.now().toString(), ...formData };
      setEbooks([...ebooks, newEbook]);
    }
    hideForm();
  };

  const handleDelete = (id: string) => {
    // In a real app, this would delete from Firestore
    setEbooks(ebooks.filter((e) => e.id !== id));
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
                 <CardTitle className="flex items-center gap-2 mb-1">
                    <BookOpen className="h-5 w-5 text-primary" />
                    Gerenciar Livros (E-books)
                </CardTitle>
                <CardDescription>
                    Adicione, edite ou remova os e-books da plataforma.
                </CardDescription>
            </div>
            {!isFormVisible && (
            <Button onClick={() => showForm()} className="w-full sm:w-auto">
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar E-book
            </Button>
            )}
        </div>
      </CardHeader>
      <CardContent>
        {isFormVisible ? (
          <div className="mx-auto max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>{editingEbook ? 'Editar' : 'Adicionar'} E-book</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Título</Label>
                  <Input id="title" name="title" value={formData.title} onChange={handleInputChange} placeholder="Título do e-book"/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descrição</Label>
                  <Input id="description" name="description" value={formData.description} onChange={handleInputChange} placeholder="Descrição curta do e-book"/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="imageUrl">URL da Imagem</Label>
                  <Input id="imageUrl" name="imageUrl" value={formData.imageUrl} onChange={handleInputChange} placeholder="https://exemplo.com/imagem.jpg"/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="driveUrl">URL do Drive</Label>
                  <Input id="driveUrl" name="driveUrl" value={formData.driveUrl} onChange={handleInputChange} placeholder="Link do Google Drive"/>
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="ghost" onClick={hideForm}>Cancelar</Button>
                  <Button onClick={handleSave}>Salvar</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-4">
            {ebooks.length > 0 ? (
              ebooks.map((ebook) => (
                <Card key={ebook.id} className="flex flex-col sm:flex-row items-start gap-4 p-4">
                  <div className="relative w-full sm:w-32 h-32 flex-shrink-0">
                    <Image
                      src={ebook.imageUrl}
                      alt={ebook.title}
                      fill
                      className="rounded-md object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-semibold">{ebook.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{ebook.description}</p>
                  </div>
                  <div className="flex gap-2 self-start sm:self-center flex-shrink-0">
                    <Button variant="outline" size="icon" onClick={() => showForm(ebook)}>
                      <Edit className="h-4 w-4" />
                      <span className="sr-only">Editar</span>
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDelete(ebook.id)}
                    >
                      <Trash className="h-4 w-4" />
                      <span className="sr-only">Remover</span>
                    </Button>
                  </div>
                </Card>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">Nenhum e-book cadastrado.</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
