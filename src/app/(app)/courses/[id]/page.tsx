'use client';

import * as React from 'react';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import { Check, PlayCircle, Loader2, ArrowLeft, ArrowRight } from 'lucide-react';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FullScreenLoader } from '@/components/shared/FullScreenLoader';

// --- DADOS MOCKADOS ---
const coursesData = [
  {
    id: '1',
    title: 'Confeitaria Fina para Iniciantes',
    description: 'Aprenda as bases da confeitaria fina, desde massas e cremes até a finalização.',
    imageId: 'fine-pastry',
  },
  {
    id: '2',
    title: 'Decoração de Bolos com Buttercream',
    description: 'Técnicas de alisamento, texturas e flores com o creme de manteiga mais versátil.',
    imageId: 'buttercream-cake',
  },
  {
    id: '3',
    title: 'Viennoiserie: Croissants e Pães Folhados',
    description: 'Domine a arte da laminação para criar croissants e folhados perfeitos.',
    imageId: 'croissants',
  },
  {
    id: '4',
    title: 'Chocolataria Master',
    description: 'Da temperagem à criação de bombons e esculturas de chocolate.',
    imageId: 'chocolate-art',
  },
];

const courseContent = {
  welcomeVideoId: 'L-2kIay9yYk',
  modules: [
    {
      id: 'm1',
      title: 'Módulo 1: Massas Básicas',
      lessons: [
        { id: 'l1-1', title: 'Pão de Ló: O Clássico', videoId: '_8h4M0-P0c0', duration: '12:30' },
        { id: 'l1-2', title: 'Genoise: A Base Europeia', videoId: 'sWqZ0g_lqI4', duration: '15:45' },
        { id: 'l1-3', title: 'Massa Amanteigada: Estrutura e Sabor', videoId: 't-493n2O2o8', duration: '18:20' },
      ],
    },
    {
      id: 'm2',
      title: 'Módulo 2: Cremes e Recheios',
      lessons: [
        { id: 'l2-1', title: 'Creme de Confeiteiro (Patissière)', videoId: 'uD-a3h6N88w', duration: '10:10' },
        { id: 'l2-2', title: 'Ganaches: Versatilidade do Chocolate', videoId: 'Z_S8uVv2L9I', duration: '14:55' },
        { id: 'l2-3', title: 'Mousses Leves e Aveludadas', videoId: '_8h4M0-P0c0', duration: '13:40' },
      ],
    },
    {
      id: 'm3',
      title: 'Módulo 3: Montagem e Estrutura',
       lessons: [
        { id: 'l3-1', title: 'Nivelamento e Prensagem', videoId: 'sWqZ0g_lqI4', duration: '09:30' },
        { id: 'l3-2', title: 'Estrutura para Bolos de Andar', videoId: 't-493n2O2o8', duration: '17:05' },
      ],
    },
    {
      id: 'm4',
      title: 'Módulo 4: Decorações que Encantam',
       lessons: [
        { id: 'l4-1', title: 'Trabalhos com Bico de Confeitar', videoId: 'uD-a3h6N88w', duration: '22:15' },
        { id: 'l4-2', title: 'Técnica de Espatulado Liso e Rústico', videoId: 'Z_S8uVv2L9I', duration: '11:50' },
        { id: 'l4-3', title: 'Flores de Açúcar e Buttercream', videoId: '_8h4M0-P0c0', duration: '25:00' },
      ],
    },
    {
      id: 'm5',
      title: 'Módulo 5: Projeto Final',
       lessons: [
        { id: 'l5-1', title: 'Conceito e Planejamento do Bolo', videoId: 'sWqZ0g_lqI4', duration: '08:45' },
        { id: 'l5-2', title: 'Execução e Entrega Final', videoId: 't-493n2O2o8', duration: '19:30' },
      ],
    },
  ],
};
// --- FIM DOS DADOS MOCKADOS ---

type Course = typeof coursesData[0];
type Lesson = { id: string; title: string; videoId: string; duration: string };
type Module = typeof courseContent.modules[0];

export default function CourseDetailPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [course, setCourse] = React.useState<Course | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [selectedLesson, setSelectedLesson] = React.useState<Lesson | null>(null);
  const [completedLessons, setCompletedLessons] = React.useState<Set<string>>(new Set());

  React.useEffect(() => {
    const foundCourse = coursesData.find(c => c.id === id);
    if (foundCourse) {
      setCourse(foundCourse);
      // Define a primeira aula como selecionada ao carregar o curso
      if (courseContent.modules.length > 0 && courseContent.modules[0].lessons.length > 0) {
        setSelectedLesson(courseContent.modules[0].lessons[0]);
      }
    }
    setIsLoading(false);
  }, [id]);

  const allLessons: Lesson[] = React.useMemo(
    () => courseContent.modules.flatMap(module => module.lessons),
    []
  );

  const totalLessons = allLessons.length;
  const progress = totalLessons > 0 ? (completedLessons.size / totalLessons) * 100 : 0;

  const handleLessonClick = (lesson: Lesson) => {
    setSelectedLesson(lesson);
  };
  
  const toggleCompleteLesson = () => {
    if (!selectedLesson) return;
    
    const newCompletedLessons = new Set(completedLessons);
    let shouldGoToNext = false;
    if (newCompletedLessons.has(selectedLesson.id)) {
      newCompletedLessons.delete(selectedLesson.id);
    } else {
      newCompletedLessons.add(selectedLesson.id);
      shouldGoToNext = true;
    }
    setCompletedLessons(newCompletedLessons);

    if (shouldGoToNext) {
      goToNextLesson();
    }
  };

  const findLessonIndices = (lessonId: string) => {
    for (let i = 0; i < courseContent.modules.length; i++) {
        const lessonIndex = courseContent.modules[i].lessons.findIndex(l => l.id === lessonId);
        if (lessonIndex !== -1) {
            return { moduleIndex: i, lessonIndex };
        }
    }
    return null;
  };

  const goToNextLesson = () => {
    if (!selectedLesson) return;

    const currentIndices = findLessonIndices(selectedLesson.id);
    if (!currentIndices) return;

    const { moduleIndex, lessonIndex } = currentIndices;
    const currentModule = courseContent.modules[moduleIndex];

    if (lessonIndex < currentModule.lessons.length - 1) {
      // Próxima aula no mesmo módulo
      setSelectedLesson(currentModule.lessons[lessonIndex + 1]);
    } else if (moduleIndex < courseContent.modules.length - 1) {
      // Primeira aula do próximo módulo
      const nextModule = courseContent.modules[moduleIndex + 1];
      if (nextModule.lessons.length > 0) {
        setSelectedLesson(nextModule.lessons[0]);
      }
    }
  };

  const goToPreviousLesson = () => {
    if (!selectedLesson) return;

    const currentIndices = findLessonIndices(selectedLesson.id);
    if (!currentIndices) return;

    const { moduleIndex, lessonIndex } = currentIndices;

    if (lessonIndex > 0) {
      // Aula anterior no mesmo módulo
      setSelectedLesson(courseContent.modules[moduleIndex].lessons[lessonIndex - 1]);
    } else if (moduleIndex > 0) {
      // Última aula do módulo anterior
      const prevModule = courseContent.modules[moduleIndex - 1];
      if (prevModule.lessons.length > 0) {
        setSelectedLesson(prevModule.lessons[prevModule.lessons.length - 1]);
      }
    }
  };

  const { previousLesson, nextLesson } = React.useMemo(() => {
    if (!selectedLesson) return { previousLesson: null, nextLesson: null };

    const currentIndex = allLessons.findIndex(l => l.id === selectedLesson.id);
    
    return {
      previousLesson: currentIndex > 0 ? allLessons[currentIndex - 1] : null,
      nextLesson: currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null,
    };

  }, [selectedLesson, allLessons]);

  const isCurrentLessonCompleted = selectedLesson ? completedLessons.has(selectedLesson.id) : false;

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (!course) {
    notFound();
  }

  return (
    <div className="flex h-full min-h-[calc(100vh-4rem)] bg-muted/40">
      {/* Sidebar de Módulos */}
      <aside className="hidden md:flex flex-col w-80 min-w-80 border-r bg-background">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold truncate">{course.title}</h2>
          <Progress value={progress} className="h-2 mt-2" />
          <p className="text-sm text-muted-foreground mt-1">{Math.round(progress)}% completo</p>
        </div>
        <div className="flex-1 overflow-y-auto">
          <div className="p-2">
            {courseContent.modules.map((module) => (
              <Collapsible key={module.id} defaultOpen className="mb-2">
                <CollapsibleTrigger className="w-full text-left p-2 font-semibold text-sm hover:bg-muted rounded-md">
                  {module.title}
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <ul className="pl-4 mt-1 space-y-1">
                    {module.lessons.map((lesson) => {
                       const isCompleted = completedLessons.has(lesson.id);
                       const isSelected = selectedLesson?.id === lesson.id;
                      return (
                      <li key={lesson.id}>
                        <button 
                            onClick={() => handleLessonClick(lesson)}
                            className={cn(
                                "w-full text-left p-2 text-sm flex items-center justify-between rounded-md transition-colors",
                                isSelected ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-muted',
                                isCompleted && !isSelected ? 'text-muted-foreground' : 'text-foreground'
                            )}
                        >
                            <div className="flex items-center gap-2">
                                <div className={cn(
                                    "w-4 h-4 rounded-full border-2 flex items-center justify-center",
                                    isCompleted ? "bg-primary border-primary" : "border-muted-foreground",
                                )}>
                                    {isCompleted && <Check className="w-3 h-3 text-primary-foreground" />}
                                </div>
                                <span className="truncate">{lesson.title}</span>
                            </div>
                           <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                        </button>
                      </li>
                    )})}
                  </ul>
                </CollapsibleContent>
              </Collapsible>
            ))}
          </div>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main className="flex-1 p-4 md:p-8 flex flex-col">
        <div className="max-w-4xl mx-auto flex-grow w-full">
          {selectedLesson ? (
            <>
              <div className="aspect-video w-full bg-black rounded-lg overflow-hidden shadow-lg">
                <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${selectedLesson.videoId}?autoplay=1&modestbranding=1&rel=0`}
                    title={`Vídeo da aula: ${selectedLesson.title}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
              </div>
              <div className="mt-6 flex flex-col md:flex-row justify-between items-start md:items-center">
                  <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                    {selectedLesson.title}
                  </h1>
                   <Button onClick={toggleCompleteLesson} className="mt-4 md:mt-0 min-w-[220px]">
                      {isCurrentLessonCompleted ? (
                        <>
                          <Check className="mr-2 h-4 w-4" />
                          Aula Concluída
                        </>
                      ) : (
                        'Marcar como concluída e avançar'
                      )}
                    </Button>
              </div>
               <div className="mt-6 prose prose-stone dark:prose-invert max-w-none text-muted-foreground">
                <p>Este é o conteúdo da aula. Aqui você pode adicionar textos, links e materiais de apoio para complementar o vídeo.</p>
              </div>
              <div className="mt-8 pt-6 border-t flex justify-between items-center">
                 <Button variant="outline" onClick={goToPreviousLesson} disabled={!previousLesson}>
                   <ArrowLeft className="mr-2 h-4 w-4" />
                   Aula Anterior
                 </Button>
                 <Button onClick={goToNextLesson} disabled={!nextLesson}>
                   Próxima Aula
                   <ArrowRight className="ml-2 h-4 w-4" />
                 </Button>
              </div>
            </>
          ) : (
             <div className="flex flex-col items-center justify-center h-full text-center">
                <PlayCircle className="w-16 h-16 text-muted-foreground/50 mb-4" />
                <h2 className="text-xl font-semibold">Selecione uma aula para começar</h2>
                <p className="text-muted-foreground">Navegue pelos módulos na barra lateral para iniciar seus estudos.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
