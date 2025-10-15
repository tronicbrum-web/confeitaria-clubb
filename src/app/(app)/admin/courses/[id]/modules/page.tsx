'use client';

import * as React from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  ArrowLeft,
  PlusCircle,
  GripVertical,
  Edit,
  Trash,
  Video,
} from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { FullScreenLoader } from '@/components/shared/FullScreenLoader';

// --- MOCK DATA ---
const coursesData = [
  {
    id: '1',
    title: 'Confeitaria Fina para Iniciantes',
  },
];

const courseContent = {
  courseId: '1',
  modules: [
    {
      id: 'm1',
      title: 'Módulo 1: Massas Básicas',
      lessons: [
        { id: 'l1-1', title: 'Pão de Ló: O Clássico', videoId: '_8h4M0-P0c0' },
        { id: 'l1-2', title: 'Genoise: A Base Europeia', videoId: 'sWqZ0g_lqI4' },
      ],
    },
    {
      id: 'm2',
      title: 'Módulo 2: Cremes e Recheios',
      lessons: [
        { id: 'l2-1', title: 'Creme de Confeiteiro (Patissière)', videoId: 'uD-a3h6N88w' },
      ],
    },
  ],
};
// --- END MOCK DATA ---

type Course = typeof coursesData[0];
type Module = typeof courseContent.modules[0];
type Lesson = Module['lessons'][0];


export default function ManageModulesPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [course, setCourse] = React.useState<Course | null>(null);
  const [modules, setModules] = React.useState<Module[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    // In a real app, you would fetch this data from Firestore
    const foundCourse = coursesData.find((c) => c.id === id);
    if (foundCourse) {
      setCourse(foundCourse);
      const content = courseContent.courseId === id ? courseContent.modules : [];
      setModules(content);
    }
    setIsLoading(false);
  }, [id]);

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (!course) {
    return (
      <div className="container py-8 text-center">
        <p>Curso não encontrado.</p>
        <Button asChild variant="link">
          <Link href="/admin">Voltar ao Painel</Link>
        </Button>
      </div>
    );
  }
  
  const handleAddModule = () => {
    // Logic to add a new module (in a real app, update Firestore)
    alert('Funcionalidade "Adicionar Módulo" a ser implementada.');
  };

  const handleAddLesson = (moduleId: string) => {
    // Logic to add a new lesson to a module
    alert(`Funcionalidade "Adicionar Aula" ao módulo ${moduleId} a ser implementada.`);
  };


  return (
    <div className="container py-8 pb-24">
      <div className="mb-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar para Cursos
        </Button>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Gerenciar Módulos
        </h1>
        <p className="text-lg text-muted-foreground">
          Curso: <span className="font-semibold">{course.title}</span>
        </p>
      </div>

      <div className="flex justify-end mb-6">
        <Button onClick={handleAddModule}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Adicionar Módulo
        </Button>
      </div>

      <div className="space-y-4">
        {modules.map((module) => (
          <Card key={module.id} className="bg-muted/50">
            <CardHeader className="flex flex-row items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                <CardTitle className="text-lg">{module.title}</CardTitle>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon">
                  <Edit className="h-4 w-4" />
                  <span className="sr-only">Editar Módulo</span>
                </Button>
                <Button variant="destructive" size="icon">
                  <Trash className="h-4 w-4" />
                  <span className="sr-only">Remover Módulo</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-0">
               <Collapsible>
                <CollapsibleContent>
                    <div className="space-y-3 pl-8 mt-4">
                        {module.lessons.map(lesson => (
                            <div key={lesson.id} className="flex items-center justify-between rounded-md border bg-background p-3">
                                <div className="flex items-center gap-3">
                                    <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                                    <Video className="h-4 w-4 text-primary" />
                                    <span className="font-medium">{lesson.title}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="ghost" size="icon">
                                        <Edit className="h-4 w-4" />
                                        <span className="sr-only">Editar Aula</span>
                                    </Button>
                                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                        <Trash className="h-4 w-4" />
                                        <span className="sr-only">Remover Aula</span>
                                    </Button>
                                </div>
                            </div>
                        ))}
                         {module.lessons.length === 0 && (
                            <p className="text-sm text-muted-foreground text-center py-4">Nenhuma aula neste módulo.</p>
                        )}
                    </div>
                </CollapsibleContent>
                <CollapsibleTrigger asChild>
                   <div className="flex justify-center mt-2">
                        <Button variant="ghost" className="w-full" onClick={() => handleAddLesson(module.id)}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Adicionar Aula
                        </Button>
                   </div>
                </CollapsibleTrigger>
               </Collapsible>
            </CardContent>
          </Card>
        ))}
        {modules.length === 0 && (
            <p className="text-center text-muted-foreground py-8">Nenhum módulo cadastrado para este curso.</p>
        )}
      </div>
    </div>
  );
}
