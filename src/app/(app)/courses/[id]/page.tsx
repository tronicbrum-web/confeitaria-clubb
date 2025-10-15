'use client';

import * as React from 'react';
import { notFound, useParams } from 'next/navigation';
import { Check, ArrowLeft, ArrowRight, Video } from 'lucide-react';
import { coursesData, courseContent, type Lesson } from '@/lib/course-data';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FullScreenLoader } from '@/components/shared/FullScreenLoader';

// --- Dados agora são importados de @/lib/course-data ---
type Course = typeof coursesData[0];

export default function CourseDetailPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [course, setCourse] = React.useState<Course | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [selectedLesson, setSelectedLesson] = React.useState<Lesson | null>(null);
  const [isWelcome, setIsWelcome] = React.useState(true); // Estado para controlar a tela de boas-vindas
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
    if (foundCourse && courseContent.courseId === id) {
      setCourse(foundCourse);
      // A página agora começa na tela de boas-vindas por padrão (isWelcome = true)
    }
    setIsLoading(false);
  }, [id]);
  
  React.useEffect(() => {
     if (typeof window !== 'undefined') {
        localStorage.setItem(`completedLessons_${id}`, JSON.stringify(Array.from(completedLessons)));
     }
  }, [completedLessons, id]);

  const allLessons: Lesson[] = React.useMemo(
    () => courseContent.modules.flatMap(module => module.lessons),
    []
  );

  const totalLessons = allLessons.length;
  const progress = totalLessons > 0 ? (completedLessons.size / totalLessons) * 100 : 0;

  const handleLessonClick = (lesson: Lesson, moduleId: string) => {
    setSelectedLesson(lesson);
    setActiveModuleId(moduleId);
    setIsWelcome(false); // Sai da tela de boas-vindas ao selecionar uma aula
  };
  
  const goToNextLesson = () => {
    if (!selectedLesson) return;
    const currentIndex = allLessons.findIndex(l => l.id === selectedLesson.id);
    if (currentIndex < allLessons.length - 1) {
      const nextLesson = allLessons[currentIndex + 1];
      const nextModule = courseContent.modules.find(m => m.lessons.some(l => l.id === nextLesson.id));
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
       const prevModule = courseContent.modules.find(m => m.lessons.some(l => l.id === prevLesson.id));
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
       // Auto-avança para a próxima lição ao completar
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
    if (courseContent.modules.length > 0 && courseContent.modules[0].lessons.length > 0) {
      const firstLesson = courseContent.modules[0].lessons[0];
      handleLessonClick(firstLesson, courseContent.modules[0].id);
    }
  }

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (!course) {
    notFound();
  }

  const displayedVideoId = isWelcome ? courseContent.welcomeVideoId : selectedLesson?.videoId;
  const displayedTitle = isWelcome ? 'Bem-vindo(a)!' : selectedLesson?.title;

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

      {/* Conteúdo Principal */}
      <main className="flex-1 p-4 md:p-8 flex flex-col pb-24">
        <div className="max-w-4xl mx-auto flex-grow w-full">
          {displayedVideoId ? (
            <>
              <div className="aspect-video w-full bg-black rounded-lg overflow-hidden shadow-lg">
                <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${displayedVideoId}?autoplay=1&modestbranding=1&rel=0`}
                    title={`Vídeo da aula: ${displayedTitle}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
              </div>
              <div className="mt-6 flex flex-col md:flex-row justify-between items-start md:items-center">
                  <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                    {displayedTitle}
                  </h1>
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
                   {isWelcome && (
                      <Button onClick={startCourse} className="mt-4 md:mt-0">
                        Começar Curso
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                   )}
              </div>
              {isWelcome && (
               <div className="mt-6 prose prose-stone dark:prose-invert max-w-none text-muted-foreground">
                <p className="font-semibold">Seja bem-vindo(a) ao incrível universo do Geladinhos Gourmet Lucrativos! Estamos empolgados em tê-lo(a) a bordo, pronto(a) para explorar e aprimorar suas habilidades culinárias de maneira deliciosa e lucrativa.</p>
                <h3 className="text-foreground">Descubra seu Potencial Empreendedor: Geladinhos que Encantam e Lucram!</h3>
                <p>Este curso foi cuidadosamente elaborado para transformar sua paixão por geladinhos em uma jornada de sucesso. Seja você um entusiasta da culinária ou um empreendedor em busca de uma nova oportunidade, o Geladinho Gourmet é uma escolha incrível.</p>
                <h3 className="text-foreground">Possibilidades Ilimitadas para Renda Extra ou Principal</h3>
                <p>Você já imaginou transformar sua paixão por fazer geladinhos em uma fonte de renda extra ou mesmo torná-la sua atividade principal? Com as habilidades que você desenvolverá ao longo deste curso, as possibilidades são verdadeiramente ilimitadas.</p>
                <h3 className="text-foreground">O Que Você Encontrará no Curso:</h3>
                <ul>
                  <li><strong>Receitas Exclusivas:</strong> Desde os clássicos até versões especiais como alcoólicas, diet, low carb e sem lactose, você aprenderá receitas que encantarão todos os gostos.</li>
                  <li><strong>Técnicas Avançadas:</strong> Dominar as técnicas certas é crucial no mundo dos geladinhos gourmet. Vamos guiá-lo(a) por cada passo, garantindo que seus produtos se destaquem.</li>
                  <li><strong>Dicas de Negócio:</strong> Descubra estratégias para iniciar seu próprio negócio de geladinhos, desde a produção até a comercialização. Transforme sua paixão em lucro!</li>
                </ul>
                <h3 className="text-foreground">Seu Sucesso Começa Agora!</h3>
                <p>Estamos animados para acompanhar sua jornada e ver o crescimento do seu negócio. Lembre-se, cada geladinho é uma oportunidade de encantar seus clientes e impulsionar sua renda.</p>
                <p>Vamos começar essa jornada de sabor, empreendedorismo e sucesso juntos!</p>
                <p><strong>Seja bem-vindo(a) ao Curso de Geladinho Gourmet Lucrativos.</strong></p>
                <p><em>Atenciosamente,<br/>Equipe Geladinhos Gourmet.</em></p>
              </div>
              )}
              {!isWelcome && (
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
              )}
            </>
          ) : (
             <div className="flex flex-col items-center justify-center h-full text-center">
                <Video className="w-16 h-16 text-muted-foreground/50 mb-4" />
                <h2 className="text-xl font-semibold">Selecione uma aula para começar</h2>
                <p className="text-muted-foreground">Navegue pelos módulos na barra lateral para iniciar seus estudos.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
