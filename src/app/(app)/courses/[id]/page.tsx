'use client';

import * as React from 'react';
import { notFound, useParams } from 'next/navigation';
import { Check, ArrowLeft, ArrowRight, Video, FileText } from 'lucide-react';
import { coursesData, allCourseContent, type Lesson, type CourseDetails } from '@/lib/data';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FullScreenLoader } from '@/components/shared/FullScreenLoader';

type Course = typeof coursesData[0];

export async function generateStaticParams() {
  // Gera os caminhos para todas as páginas de curso existentes
  return coursesData.map((course) => ({
    id: course.id,
  }));
}

export default function CourseDetailPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [course, setCourse] = React.useState<Course | null>(null);
  const [content, setContent] = React.useState<CourseDetails | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [selectedLesson, setSelectedLesson] = React.useState<Lesson | null>(null);
  const [isWelcome, setIsWelcome] = React.useState(true);
  const [activeModuleId, setActiveModuleId] = React.useState<string | null>(null);
  const [completedLessons, setCompletedLessons] = React.useState<Set<string>>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(`completedLessons_${id}`);
      return saved ? new Set(JSON.parse(saved)) : new Set();
    }
    return new Set();
  });

  React.useEffect(() => {
    const foundCourse = coursesData.find(c => c.id === id);
    const foundContent = allCourseContent.find(c => c.courseId === id);

    if (foundCourse && foundContent) {
      setCourse(foundCourse);
      setContent(foundContent);
    }
    setIsLoading(false);
  }, [id]);
  
  React.useEffect(() => {
     if (typeof window !== 'undefined') {
        localStorage.setItem(`completedLessons_${id}`, JSON.stringify(Array.from(completedLessons)));
     }
  }, [completedLessons, id]);

  const allLessons: Lesson[] = React.useMemo(
    () => content?.modules.flatMap(module => module.lessons) || [],
    [content]
  );

  const totalLessons = allLessons.length;
  const progress = totalLessons > 0 ? (completedLessons.size / totalLessons) * 100 : 0;

  const handleLessonClick = (lesson: Lesson, moduleId: string) => {
    setSelectedLesson(lesson);
    setActiveModuleId(moduleId);
    setIsWelcome(false);
  };
  
  const goToNextLesson = () => {
    if (!selectedLesson) return;
    const currentIndex = allLessons.findIndex(l => l.id === selectedLesson.id);
    if (currentIndex < allLessons.length - 1) {
      const nextLesson = allLessons[currentIndex + 1];
      const nextModule = content?.modules.find(m => m.lessons.some(l => l.id === nextLesson.id));
      setSelectedLesson(nextLesson);
      if (nextModule) {
        setActiveModuleId(nextModule.id);
      }
    }
  };

  const goToPreviousLesson = () => {
    if (!selectedLesson) return;
    const currentIndex = allLessons.findIndex(l => l.id === selectedLesson.id);
    if (currentIndex > 0) {
       const prevLesson = allLessons[currentIndex - 1];
       const prevModule = content?.modules.find(m => m.lessons.some(l => l.id === prevLesson.id));
       setSelectedLesson(prevLesson);
       if (prevModule) {
        setActiveModuleId(prevModule.id);
       }
    }
  };
  
  const toggleCompleteLesson = () => {
    if (!selectedLesson) return;
    
    const newCompletedLessons = new Set(completedLessons);
    if (newCompletedLessons.has(selectedLesson.id)) {
      newCompletedLessons.delete(selectedLesson.id);
    } else {
      newCompletedLessons.add(selectedLesson.id);
      goToNextLesson();
    }
    setCompletedLessons(newCompletedLessons);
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

  const startCourse = () => {
    if (content && content.modules.length > 0 && content.modules[0].lessons.length > 0) {
      const firstLesson = content.modules[0].lessons[0];
      handleLessonClick(firstLesson, content.modules[0].id);
    }
  }

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (!course || !content) {
    notFound();
  }

  const displayedVideoId = isWelcome ? content.welcomeVideoId : selectedLesson?.videoId;
  const displayedTitle = isWelcome ? 'Bem-vindo(a)!' : selectedLesson?.title;

  return (
    <div className="flex h-full min-h-[calc(100vh-4rem)] bg-muted/40">
      <aside className="hidden md:flex flex-col w-80 min-w-80 border-r bg-background">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold truncate">{course.title}</h2>
          <Progress value={progress} className="h-2 mt-2" />
          <p className="text-sm text-muted-foreground mt-1">{Math.round(progress)}% completo</p>
        </div>
        <div className="flex-1 overflow-y-auto">
          <div className="p-2">
            {content.modules.map((module) => (
              <Collapsible key={module.id} defaultOpen className="mb-2">
                <CollapsibleTrigger className={cn(
                    "w-full text-left p-2 font-semibold text-sm hover:bg-muted rounded-md",
                    activeModuleId === module.id && "bg-primary/10 text-primary"
                )}>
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
                            onClick={() => handleLessonClick(lesson, module.id)}
                            className={cn(
                                "w-full text-left p-2 text-sm flex items-center justify-between rounded-md transition-colors",
                                isSelected ? 'bg-primary/20 text-primary font-medium' : 'hover:bg-muted',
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

      <main className="flex-1 p-4 md:p-8 flex flex-col pb-24">
        <div className="max-w-4xl mx-auto flex-grow w-full">
          {displayedVideoId ? (
            <div className="aspect-video w-full bg-black rounded-lg overflow-hidden shadow-lg">
              <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${displayedVideoId}?autoplay=1&modestbranding=1&rel=0`}
                  title={`Vídeo da aula: ${displayedTitle}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
              ></iframe>
            </div>
          ) : (
            isWelcome && (
              <div className="bg-background p-6 rounded-lg shadow-sm">
                 <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-4">
                    {displayedTitle}
                  </h1>
                <div
                  className="prose prose-stone dark:prose-invert max-w-none text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: content.welcomeText }}
                />
                 <Button onClick={startCourse} className="mt-6 w-full md:w-auto">
                    Começar Curso
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
              </div>
            )
          )}
          
          {!isWelcome && selectedLesson && !selectedLesson.videoId && (
               <div className="flex flex-col items-center justify-center h-full text-center bg-background p-6 rounded-lg shadow-sm">
                    <FileText className="w-12 h-12 text-muted-foreground/50 mb-4" />
                    <h2 className="text-xl font-semibold">Conteúdo em Texto</h2>
                    <p className="text-muted-foreground mt-2">Esta aula contém apenas material de leitura.</p>
                </div>
          )}

          <div className="mt-6 flex flex-col md:flex-row justify-between items-start md:items-center">
              {!isWelcome && selectedLesson ? (
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                    {displayedTitle}
                </h1>
              ): null}

              {!isWelcome && selectedLesson && (
                <Button onClick={toggleCompleteLesson} className="mt-4 md:mt-0 min-w-[220px]">
                  {isCurrentLessonCompleted ? (
                    <>
                      <Check className="mr-2 h-4 w-4" />
                      Aula Concluída
                    </>
                  ) : (
                    'Marcar como concluída'
                  )}
                </Button>
              )}
              {isWelcome && displayedVideoId && (
                  <Button onClick={startCourse} className="mt-4 w-full">
                    Começar Curso
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
              )}
          </div>
          
          {!isWelcome && selectedLesson ? (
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
          ) : !displayedVideoId && !isWelcome ? (
             <div className="flex flex-col items-center justify-center h-full text-center mt-8">
                <Video className="w-16 h-16 text-muted-foreground/50 mb-4" />
                <h2 className="text-xl font-semibold">Selecione uma aula para começar</h2>
                <p className="text-muted-foreground">Navegue pelos módulos na barra lateral para iniciar seus estudos.</p>
            </div>
          ) : null}
        </div>
      </main>
    </div>
  );
}
