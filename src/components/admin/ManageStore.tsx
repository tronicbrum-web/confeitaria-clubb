'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Edit, Trash, ShoppingBag } from 'lucide-react';
import Image from 'next/image';

type Product = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
};

// Mock data, to be replaced with Firestore data
const initialProducts: Product[] = [
  {
    id: '1',
    title: 'Batedeira Planetária SuperChef',
    description: 'A batedeira ideal para massas pesadas e delicadas. Potência e design no seu balcão.',
    imageUrl: 'https://picsum.photos/seed/mixer/300/200',
    link: '#',
  },
   {
    id: '2',
    title: 'Kit Confeiteiro Essencial',
    description: 'Tudo que você precisa para começar: espátulas, bicos, sacos de confeitar e mais.',
    imageUrl: 'https://picsum.photos/seed/bakingkit/300/200',
    link: '#',
  },
];

export function ManageStore() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    link: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const showForm = (product: Product | null = null) => {
    setEditingProduct(product);
    setFormData(
      product
        ? { title: product.title, description: product.description, imageUrl: product.imageUrl, link: product.link }
        : { title: '', description: '', imageUrl: '', link: '' }
    );
    setIsFormVisible(true);
  };

  const hideForm = () => {
    setIsFormVisible(false);
    setEditingProduct(null);
  };

  const handleSave = () => {
    // In a real app, this would save to Firestore
    if (editingProduct) {
      setProducts(products.map((p) => (p.id === editingProduct.id ? { ...p, ...formData } : p)));
    } else {
      const newProduct: Product = { id: Date.now().toString(), ...formData };
      setProducts([...products, newProduct]);
    }
    hideForm();
  };

  const handleDelete = (id: string) => {
    // In a real app, this would delete from Firestore
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
                 <CardTitle className="flex items-center gap-2 mb-1">
                    <ShoppingBag className="h-5 w-5 text-primary" />
                    Gerenciar Loja
                </CardTitle>
                <CardDescription>
                    Adicione, edite ou remova os produtos da loja.
                </CardDescription>
            </div>
            {!isFormVisible && (
            <Button onClick={() => showForm()} className="w-full sm:w-auto">
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Produto
            </Button>
            )}
        </div>
      </CardHeader>
      <CardContent>
        {isFormVisible ? (
          <div className="mx-auto max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>{editingProduct ? 'Editar' : 'Adicionar'} Produto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Título</Label>
                  <Input id="title" name="title" value={formData.title} onChange={handleInputChange} placeholder="Nome do produto"/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descrição</Label>
                  <Input id="description" name="description" value={formData.description} onChange={handleInputChange} placeholder="Descrição curta do produto"/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="imageUrl">URL da Imagem</Label>
                  <Input id="imageUrl" name="imageUrl" value={formData.imageUrl} onChange={handleInputChange} placeholder="https://exemplo.com/imagem.jpg"/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="link">Link do Produto</Label>
                  <Input id="link" name="link" value={formData.link} onChange={handleInputChange} placeholder="Link de afiliado ou da loja"/>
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
            {products.length > 0 ? (
              products.map((product) => (
                <Card key={product.id} className="flex flex-col sm:flex-row items-start gap-4 p-4">
                  <div className="relative w-full sm:w-32 h-32 flex-shrink-0">
                    <Image
                      src={product.imageUrl}
                      alt={product.title}
                      fill
                      className="rounded-md object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-semibold">{product.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{product.description}</p>
                  </div>
                  <div className="flex gap-2 self-start sm:self-center flex-shrink-0">
                    <Button variant="outline" size="icon" onClick={() => showForm(product)}>
                      <Edit className="h-4 w-4" />
                      <span className="sr-only">Editar</span>
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDelete(product.id)}
                    >
                      <Trash className="h-4 w-4" />
                      <span className="sr-only">Remover</span>
                    </Button>
                  </div>
                </Card>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">Nenhum produto cadastrado.</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
