
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Edit, Trash, Gift, Percent } from 'lucide-react';
import Image from 'next/image';
import { offersData, type Offer } from '@/lib/data';

export function ManageOffers() {
  const [_, setVersion] = useState(0); 

  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingOffer, setEditingOffer] = useState<Offer | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    originalPrice: '',
    salePrice: '',
    discount: '',
    imageUrl: '',
    link: '',
  });

  // Effect to calculate salePrice when originalPrice or discount changes
  useEffect(() => {
    const original = parseFloat(formData.originalPrice);
    const disc = parseFloat(formData.discount);

    if (!isNaN(original) && !isNaN(disc) && disc >= 0 && disc <= 100) {
      const sale = original * (1 - disc / 100);
      setFormData(prev => ({ ...prev, salePrice: sale.toFixed(2) }));
    }
  }, [formData.originalPrice, formData.discount]);

  // Effect to calculate discount when originalPrice or salePrice changes
  useEffect(() => {
    const original = parseFloat(formData.originalPrice);
    const sale = parseFloat(formData.salePrice);

    if (!isNaN(original) && !isNaN(sale) && original > 0) {
      const disc = ((original - sale) / original) * 100;
      if (disc >= 0 && disc <= 100) {
        setFormData(prev => ({ ...prev, discount: disc.toFixed(0) }));
      } else {
        setFormData(prev => ({ ...prev, discount: '' }));
      }
    }
  }, [formData.originalPrice, formData.salePrice]);


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const showForm = (offer: Offer | null = null) => {
    setEditingOffer(offer);
    const originalPrice = offer?.originalPrice.toString() || '';
    const salePrice = offer?.salePrice.toString() || '';
    let discount = '';
    if (originalPrice && salePrice) {
        const original = parseFloat(originalPrice);
        const sale = parseFloat(salePrice);
        if(original > 0) {
            discount = (((original - sale) / original) * 100).toFixed(0);
        }
    }

    setFormData(
      offer
        ? { 
            title: offer.title, 
            description: offer.description, 
            originalPrice,
            salePrice,
            discount,
            imageUrl: offer.imageUrl || '', 
            link: offer.link 
          }
        : { title: '', description: '', originalPrice: '', salePrice: '', discount: '', imageUrl: '', link: '' }
    );
    setIsFormVisible(true);
  };

  const hideForm = () => {
    setIsFormVisible(false);
    setEditingOffer(null);
  };

  const handleSave = () => {
    if (editingOffer) {
      const index = offersData.findIndex(p => p.id === editingOffer.id);
      if (index !== -1) {
        offersData[index] = { 
          ...editingOffer, 
          title: formData.title,
          description: formData.description,
          imageUrl: formData.imageUrl,
          link: formData.link,
          originalPrice: parseFloat(formData.originalPrice),
          salePrice: parseFloat(formData.salePrice),
        };
      }
    } else {
      const newOffer: Offer = {
        id: Date.now().toString(),
        imageId: 'placeholder',
        title: formData.title,
        description: formData.description,
        imageUrl: formData.imageUrl,
        link: formData.link,
        originalPrice: parseFloat(formData.originalPrice),
        salePrice: parseFloat(formData.salePrice),
      };
      offersData.push(newOffer);
    }
    setVersion(v => v + 1);
    hideForm();
  };

  const handleDelete = (id: string) => {
    const indexToDelete = offersData.findIndex(p => p.id === id);
    if (indexToDelete !== -1) {
        offersData.splice(indexToDelete, 1);
    }
    setVersion(v => v + 1);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
                 <CardTitle className="flex items-center gap-2 mb-1">
                    <Gift className="h-5 w-5 text-primary" />
                    Gerenciar Ofertas
                </CardTitle>
                <CardDescription>
                    Adicione, edite ou remova as ofertas especiais da plataforma.
                </CardDescription>
            </div>
            {!isFormVisible && (
            <Button onClick={() => showForm()} className="w-full sm:w-auto">
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Oferta
            </Button>
            )}
        </div>
      </CardHeader>
      <CardContent>
        {isFormVisible ? (
          <div className="mx-auto max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>{editingOffer ? 'Editar' : 'Adicionar'} Oferta</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Título</Label>
                  <Input id="title" name="title" value={formData.title} onChange={handleInputChange} placeholder="Nome da oferta"/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descrição</Label>
                  <Input id="description" name="description" value={formData.description} onChange={handleInputChange} placeholder="Descrição curta da oferta"/>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="originalPrice">Preço Original</Label>
                      <Input id="originalPrice" name="originalPrice" type="number" value={formData.originalPrice} onChange={handleInputChange} placeholder="Ex: 199.90"/>
                    </div>
                     <div className="space-y-2">
                      <Label htmlFor="discount">Desconto (%)</Label>
                       <div className="relative">
                        <Input
                          id="discount"
                          name="discount"
                          type="number"
                          value={formData.discount}
                          onChange={handleInputChange}
                          placeholder="Ex: 50"
                          className="pr-8"
                        />
                        <Percent className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="salePrice">Preço com Desconto</Label>
                      <Input id="salePrice" name="salePrice" type="number" value={formData.salePrice} onChange={handleInputChange} placeholder="Ex: 99.90"/>
                    </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="imageUrl">URL da Imagem</Label>
                  <Input id="imageUrl" name="imageUrl" value={formData.imageUrl} onChange={handleInputChange} placeholder="https://exemplo.com/imagem.jpg"/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="link">Link da Oferta</Label>
                  <Input id="link" name="link" value={formData.link} onChange={handleInputChange} placeholder="Link da página de vendas"/>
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
            {offersData.length > 0 ? (
              offersData.map((offer) => (
                <Card key={offer.id} className="flex flex-col sm:flex-row items-start gap-4 p-4">
                  <div className="relative w-full sm:w-32 h-32 flex-shrink-0">
                    <Image
                      src={offer.imageUrl || 'https://picsum.photos/seed/placeholder/300/200'}
                      alt={offer.title}
                      fill
                      className="rounded-md object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-semibold">{offer.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{offer.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="font-bold text-primary">{parseFloat(offer.salePrice.toString()).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                        <span className="text-sm text-muted-foreground line-through">{parseFloat(offer.originalPrice.toString()).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 self-start sm:self-center flex-shrink-0">
                    <Button variant="outline" size="icon" onClick={() => showForm(offer)}>
                      <Edit className="h-4 w-4" />
                      <span className="sr-only">Editar</span>
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDelete(offer.id)}
                    >
                      <Trash className="h-4 w-4" />
                      <span className="sr-only">Remover</span>
                    </Button>
                  </div>
                </Card>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">Nenhuma oferta cadastrada.</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
