'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { FullScreenLoader } from '@/components/shared/FullScreenLoader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, BookOpen, GraduationCap, ShoppingBag, Gift } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { DownloadUsersCsv } from '@/components/admin/DownloadUsersCsv';

const ADMIN_EMAIL = 'adminpremio@email.com';

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && user?.email !== ADMIN_EMAIL) {
      router.replace('/dashboard');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || user?.email !== ADMIN_EMAIL) {
    return <FullScreenLoader />;
  }

  return (
    <div className="container py-8 pb-24">
      <div className="mb-8">
        <h1 className="font-logo text-4xl font-bold text-primary tracking-wider">
          PAINEL DO
        </h1>
        <h1 className="font-logo text-4xl font-bold text-primary tracking-wider -mt-2">
          ADMINISTRADOR
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Gerencie o conteúdo e os usuários da plataforma.
        </p>
      </div>

      <Tabs defaultValue="metrics" className="w-full">
        <ScrollArea className="w-full whitespace-nowrap rounded-lg">
          <TabsList className="mb-8">
            <TabsTrigger value="metrics">Métricas</TabsTrigger>
            <TabsTrigger value="ebooks">Livros</TabsTrigger>
            <TabsTrigger value="courses">Cursos</TabsTrigger>
            <TabsTrigger value="store">Loja</TabsTrigger>
            <TabsTrigger value="offers">Ofertas</TabsTrigger>
          </TabsList>
        </ScrollArea>

        <TabsContent value="metrics">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Usuários Cadastrados
                </CardTitle>
                <Users className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">0</div>
                <p className="text-xs text-muted-foreground">
                  Total de usuários na plataforma.
                </p>
              </CardContent>
            </Card>
            <DownloadUsersCsv />
          </div>
        </TabsContent>
        <TabsContent value="ebooks">
           <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Gerenciar Livros (E-books)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Área para adicionar, editar ou remover os e-books disponíveis na plataforma.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="courses">
           <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                Gerenciar Cursos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Área para gerenciar os módulos e aulas dos cursos.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="store">
           <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-primary" />
                Gerenciar Loja
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Área para adicionar e editar os produtos da loja.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="offers">
           <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="h-5 w-5 text-primary" />
                Gerenciar Ofertas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Área para criar e gerenciar as ofertas especiais.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
