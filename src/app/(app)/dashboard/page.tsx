'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { doc, getDoc, setDoc, DocumentData } from 'firebase/firestore';
import { firestore } from '@/lib/firebase/client';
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
  const { user } = useAuth();
  const [progress, setProgress] = useState<DocumentData>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProgress() {
      if (user) {
        setLoading(true);
        const progressRef = doc(firestore, `users/${user.uid}/progress`, 'modules');
        const docSnap = await getDoc(progressRef);
        if (docSnap.exists()) {
          setProgress(docSnap.data());
        } else {
          // Initialize progress if it doesn't exist
          await setDoc(progressRef, {});
        }
        setLoading(false);
      }
    }
    fetchProgress();
  }, [user]);

  const handleToggleComplete = async (moduleId: string) => {
    if (user) {
      const newProgress = { ...progress, [moduleId]: !progress[moduleId] };
      setProgress(newProgress);
      const progressRef = doc(firestore, `users/${user.uid}/progress`, 'modules');
      await setDoc(progressRef, newProgress);
    }
  };
  
  const userDisplayName = user?.email?.split('@')[0] || 'Confeiteiro(a)';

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
            isCompleted={!!progress[module.id]}
            onToggleComplete={handleToggleComplete}
            isLoading={loading}
          />
        ))}
      </div>
    </div>
  );
}
