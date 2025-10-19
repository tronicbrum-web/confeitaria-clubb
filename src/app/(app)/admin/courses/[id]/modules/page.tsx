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
import { coursesData, allCourseContent, type Module, type Lesson } from '@/lib/data';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

type Course = typeof coursesData[0];

export async function generateStaticParams() {
  // Gera os caminhos para todas as páginas de gerenciamento de módulos de cursos existentes
  return coursesData.map((course) => ({
    id: course.id,
  }));
}

export default function ManageModulesPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [course, setCourse] = React.useState<Course | null>(null);
  const [modules, setModules] = React.useState<Module[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  
  // State for the modal
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [modalType, setModalType] = React.useState<'module' | 'lesson' | null>(null);
  const [editingItem, setEditingItem] = React.useState<Module | Lesson | null>(null);
  const [parentModuleId, setParentModuleId] = React.useState<string | null>(null);
  const [formData, setFormData] = React.useState({ title: '', videoId: '', duration: '' });

  React.useEffect(() => {
    // In a real app, you would fetch this data from Firestore
    const foundCourse = coursesData.find((c) => c.id === id);
    if (foundCourse) {
      setCourse(foundCourse);
      const courseDetails = allCourseContent.find(c => c.courseId === id);
      const content = courseDetails ? courseDetails.modules : [];
      setModules(content);
    }
    setIsLoading(false);
  }, [id]);

  const openModal = (type: 'module' | 'lesson', parentId: string | null = null, item: Module | Lesson | null = null) => {
    setModalType(type);
    setEditingItem(item);
    setParentModuleId(parentId);
    if (item) {
      if ('lessons' in item) { // It's a Module
        setFormData({ title: item.title, videoId: '', duration: '' });
      } else { // It's a Lesson
        setFormData({ title: item.title, videoId: item.videoId || '', duration: item.duration || '' });
      }
    } else {
      setFormData({ title: '', videoId: '', duration: '' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalType(null);
    setEditingItem(null);
    setParentModuleId(null);
  };

  const handleSave = () => {
    if (!modalType) return;

    const courseDetails = allCourseContent.find(c => c.courseId === id);
    if (!courseDetails) return;
    
    // This is where you would update Firestore. For now, we update the mock data.
    if (modalType === 'module') {
      if (editingItem) { // Editing a module
        const updatedModules = modules.map(m => m.id === editingItem.id ? { ...m, title: formData.title } : m);
        setModules(updatedModules);
        courseDetails.modules = updatedModules; // Update shared data
      } else { // Adding a new module
        const newModule: Module = { id: `m${Date.now()}`, title: formData.title, lessons: [] };
        const updatedModules = [...modules, newModule];
        setModules(updatedModules);
        courseDetails.modules = updatedModules; // Update shared data
      }
    } else if (modalType === 'lesson' && parentModuleId) {
       if (editingItem) { // Editing a lesson
        const updatedModules = modules.map(m => {
          if (m.id === parentModuleId) {
            const updatedLessons = m.lessons.map(l => l.id === editingItem.id ? { ...l, ...formData } : l);
            return { ...m, lessons: updatedLessons };
          }
          return m;
        });
        setModules(updatedModules);
        courseDetails.modules = updatedModules; // Update shared data
      } else { // Adding a new lesson
        const newLesson: Lesson = { id: `l${Date.now()}`, ...formData };
        const updatedModules = modules.map(m => {
            if (m.id === parentModuleId) {
                return { ...m, lessons: [...m.lessons, newLesson] };
            }
            return m;
        });
        setModules(updatedModules);
        courseDetails.modules = updatedModules; // Update shared data
      }
    }
    closeModal();
  };
  
  const handleDelete = (type: 'module' | 'lesson', itemId: string, parentId?: string) => {
    const courseDetails = allCourseContent.find(c => c.courseId === id);
    if (!courseDetails) return;

    // This is where you'd delete from Firestore.
    if (type === 'module') {
      const updatedModules = modules.filter(m => m.id !== itemId);
      setModules(updatedModules);
      courseDetails.modules = updatedModules; // Update shared data
    } else if (type === 'lesson' && parentId) {
      const updatedModules = modules.map(m => {
        if (m.id === parentId) {
          const updatedLessons = m.lessons.filter(l => l.id !== itemId);
          return { ...m, lessons: updatedLessons };
        }
        return m;
      });
      setModules(updatedModules);
      courseDetails.modules = updatedModules; // Update shared data
    }
  };


  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (!course) {
    return (
      <div className="container py-8 text-center">
        <p>Curso não encontrado.</p>
        <Button asChild variant="link">
          <Link href="/admin">Voltar aos Cursos</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-8 pb-24">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
            <Link href="/admin">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar para Cursos
            </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Gerenciar Conteúdo do Curso
        </h1>
        <p className="text-lg text-muted-foreground">
          Curso: <span className="font-semibold">{course.title}</span>
        </p>
      </div>

      <div className="flex justify-end mb-6">
        <Button onClick={() => openModal('module')}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Adicionar Módulo
        </Button>
      </div>

      <div className="space-y-4">
        {modules.map((module) => (
          <Card key={module.id} className="bg-muted/50">
             <Collapsible defaultOpen>
                <CollapsibleTrigger asChild>
                    <CardHeader className="flex flex-row items-center justify-between p-4 cursor-pointer hover:bg-muted">
                        <div className="flex items-center gap-3">
                            <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                            <CardTitle className="text-lg">{module.title}</CardTitle>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" onClick={(e) => { e.stopPropagation(); openModal('module', null, module); }}>
                                <Edit className="h-4 w-4" />
                                <span className="sr-only">Editar Módulo</span>
                            </Button>
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                <Button variant="destructive" size="icon" onClick={(e) => e.stopPropagation()}>
                                    <Trash className="h-4 w-4" />
                                    <span className="sr-only">Remover Módulo</span>
                                </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                    <AlertDialogTitle>Tem certeza?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        Essa ação não pode ser desfeita. Isso removerá o módulo e todas as aulas dentro dele.
                                    </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDelete('module', module.id)}>Remover</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <CardContent className="p-4 pt-0">
                        <div className="space-y-3 pl-8 mt-4">
                            {module.lessons.map(lesson => (
                                <div key={lesson.id} className="flex items-center justify-between rounded-md border bg-background p-3">
                                    <div className="flex items-center gap-3">
                                        <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                                        <Video className="h-4 w-4 text-primary" />
                                        <span className="font-medium">{lesson.title}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="ghost" size="icon" onClick={() => openModal('lesson', module.id, lesson)}>
                                            <Edit className="h-4 w-4" />
                                            <span className="sr-only">Editar Aula</span>
                                        </Button>
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                                    <Trash className="h-4 w-4" />
                                                    <span className="sr-only">Remover Aula</span>
                                                </Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                <AlertDialogTitle>Tem certeza?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Essa ação não pode ser desfeita. Isso removerá a aula permanentemente.
                                                </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDelete('lesson', lesson.id, module.id)}>Remover</AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </div>
                                </div>
                            ))}
                            {module.lessons.length === 0 && (
                                <p className="text-sm text-muted-foreground text-center py-4">Nenhuma aula neste módulo.</p>
                            )}
                        </div>
                        <div className="flex justify-center mt-2">
                            <Button variant="ghost" className="w-full" onClick={() => openModal('lesson', module.id)}>
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Adicionar Aula
                            </Button>
                        </div>
                    </CardContent>
                </CollapsibleContent>
             </Collapsible>
          </Card>
        ))}
        {modules.length === 0 && (
            <p className="text-center text-muted-foreground py-8">Nenhum módulo cadastrado para este curso.</p>
        )}
      </div>

       {/* Modal for Add/Edit */}
        <AlertDialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        {editingItem ? 'Editar' : 'Adicionar'} {modalType === 'module' ? 'Módulo' : 'Aula'}
                    </AlertDialogTitle>
                </AlertDialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">Título</Label>
                        <Input
                            id="title"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            placeholder={modalType === 'module' ? 'Título do Módulo' : 'Título da Aula'}
                        />
                    </div>
                    {modalType === 'lesson' && (
                        <>
                             <div className="space-y-2">
                                <Label htmlFor="videoId">ID do Vídeo (YouTube)</Label>
                                <Input
                                    id="videoId"
                                    value={formData.videoId}
                                    onChange={(e) => setFormData({ ...formData, videoId: e.target.value })}
                                    placeholder="Ex: _8h4M0-P0c0"
                                />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="duration">Duração</Label>
                                <Input
                                    id="duration"
                                    value={formData.duration}
                                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                    placeholder="Ex: 12:30"
                                />
                            </div>
                        </>
                    )}
                </div>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={closeModal}>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={handleSave}>Salvar</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </div>
  );
}
