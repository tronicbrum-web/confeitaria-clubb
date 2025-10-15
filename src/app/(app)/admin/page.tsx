'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { FullScreenLoader } from '@/components/shared/FullScreenLoader';
import { Shield } from 'lucide-react';

const ADMIN_EMAIL = 'adminpremio@email.com';

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    // Se não está carregando e o usuário não é o admin, redireciona
    if (!isUserLoading && user?.email !== ADMIN_EMAIL) {
      router.replace('/dashboard');
    }
  }, [user, isUserLoading, router]);

  // Mostra o loader enquanto verifica o usuário ou se o usuário não é admin e está redirecionando
  if (isUserLoading || user?.email !== ADMIN_EMAIL) {
    return <FullScreenLoader />;
  }
  
  // Se for admin, mostra a página
  return (
    <div className="container py-8 pb-24">
       <div className="flex items-center gap-4 mb-8">
            <Shield className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Painel do Administrador
            </h1>
       </div>
      <p className="text-lg text-muted-foreground">
        Bem-vindo, admin! Esta é a sua área de gerenciamento.
      </p>

      {/* Conteúdo da página de admin pode ser adicionado aqui */}
      <div className="mt-8 p-8 border rounded-lg bg-card">
        <h2 className="text-xl font-semibold">Área de Conteúdo</h2>
        <p className="mt-2 text-muted-foreground">Aqui você poderá gerenciar cursos, usuários e outros conteúdos do site.</p>
      </div>
    </div>
  );
}
