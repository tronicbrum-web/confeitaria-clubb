'use client';

import { useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type UserData = {
  name: string;
  email: string;
  registrationDate: string;
};

export function DownloadUsersCsv() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = async () => {
    setIsLoading(true);
    try {
      const usersCollectionRef = collection(firestore, 'users');
      const querySnapshot = await getDocs(usersCollectionRef);
      
      const users: UserData[] = [];
      querySnapshot.forEach((doc) => {
        users.push(doc.data() as UserData);
      });

      if (users.length === 0) {
        toast({
          title: 'Nenhum usuário encontrado',
          description: 'Não há usuários cadastrados para exportar.',
        });
        return;
      }

      // Constrói o conteúdo CSV
      const csvHeader = 'Nome,Email,Data de Cadastro\n';
      const csvRows = users
        .map(user => `"${user.name || ''}","${user.email || ''}","${user.registrationDate || ''}"`)
        .join('\n');
      const csvContent = csvHeader + csvRows;

      // Cria um link de download
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', 'lista_usuarios.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast({
        title: 'Download iniciado',
        description: `${users.length} usuários exportados com sucesso.`,
      });

    } catch (error) {
      console.error('Erro ao exportar usuários:', error);
      toast({
        title: 'Erro ao exportar',
        description: 'Não foi possível baixar a lista de usuários. Tente novamente.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Exportar Usuários</CardTitle>
        <Download className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground mb-4">
          Baixe a lista de todos os usuários em formato CSV.
        </p>
        <Button onClick={handleDownload} disabled={isLoading} className="w-full">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Download className="mr-2 h-4 w-4" />
          )}
          Baixar Lista de Emails
        </Button>
      </CardContent>
    </Card>
  );
}
