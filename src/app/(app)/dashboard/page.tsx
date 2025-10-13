'use client';

import { useState, useMemo } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { doc, setDoc, deleteDoc, serverTimestamp, collection } from 'firebase/firestore';
import { ModuleCard } from '@/components/dashboard/ModuleCard';
import { Award, BookOpen, CakeSlice, ChefHat, ClipboardCheck, LucideIcon } from 'lucide-react';

export type Module = {
  id: string;
  title: string;
  description: string;
  Icon: LucideIcon;
};

const modules: Module[] = [
  { id: 'intro', title: 'Módulo 1: Introdução', description: 'Comece sua jornada na confeitaria.', Icon: BookOpen },
  { id: 'cakes', title: 'Módulo 2: Bolos Clássicos', description: 'Aprenda a fazer bolos inesquecíveis.', Icon: CakeSlice },
  { id: 'decor', title: 'Módulo 3: Decoração', description: 'Técnicas de decoração profissional.', Icon: ChefHat },
  { id: 'recipes', title: 'Módulo 4: Receitas Especiais', description: 'Explore receitas avançadas.', Icon: ClipboardCheck },
  { id: 'business', title: 'Módulo 5: Seu Negócio', description: 'Dicas para montar sua confeitaria.', Icon: Award },
];

export default function DashboardPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const moduleProgressCollectionRef = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, `users/${user.uid}/moduleProgress`);
  }, [firestore, user]);

  const { data: progressData, isLoading: loading } = useCollection(moduleProgressCollectionRef);

  const progress = useMemo(() => {
    if (!progressData) return {};
    return progressData.reduce((acc, item) => {
      acc[item.id] = item;
      return acc;
    }, {} as any);
  }, [progressData]);

  const handleToggleComplete = async (moduleId: string) => {
    if (user) {
      const progressDocRef = doc(firestore, `users/${user.uid}/moduleProgress`, moduleId);
      const isCompleted = !!progress[moduleId]?.isCompleted;
      
      if (isCompleted) {
        // If it's already completed, we delete the document to mark it as not completed
        await deleteDoc(progressDocRef);
      } else {
        // If it's not completed, we create/update the document
        await setDoc(progressDocRef, { 
          isCompleted: true,
          lastAccessDate: serverTimestamp(),
          moduleId: moduleId,
          userId: user.uid,
         });
      }
    }
  };
  
  const userDisplayName = user?.displayName || user?.email?.split('@')[0] || 'Confeiteiro(a)';

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Bem-vindo(a) de volta, <span className="text-primary">{userDisplayName}</span>!
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">Seu progresso de aprendizado. Continue de onde parou.</p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {modules.map((module) => (
          <ModuleCard 
            key={module.id}
            module={module}
            isCompleted={!!progress[module.id]?.isCompleted}
            onToggleComplete={handleToggleComplete}
            isLoading={loading}
          />
        ))}
      </div>
    </div>
  );
}
