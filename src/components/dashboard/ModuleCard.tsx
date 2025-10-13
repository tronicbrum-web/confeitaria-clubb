import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle } from "lucide-react";
import type { Module } from "@/app/(app)/dashboard/page";
import { Skeleton } from "@/components/ui/skeleton";

type ModuleCardProps = {
  module: Module;
  isCompleted: boolean;
  onToggleComplete: (moduleId: string) => void;
  isLoading: boolean;
};

export function ModuleCard({ module, isCompleted, onToggleComplete, isLoading }: ModuleCardProps) {
  const { Icon } = module;

  if (isLoading) {
    return (
      <Card className="flex flex-col bg-card/70 backdrop-blur-sm transition-all hover:bg-card/90">
        <CardHeader className="flex-row items-center gap-4">
          <Skeleton className="h-10 w-10 rounded-lg" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
          </div>
        </CardHeader>
        <CardFooter>
          <Skeleton className="h-10 w-full" />
        </CardFooter>
      </Card>
    )
  }

  return (
    <Card className="flex flex-col bg-card/70 backdrop-blur-sm transition-all hover:bg-card/90 hover:scale-105 hover:shadow-2xl hover:shadow-primary/10">
      <CardHeader className="flex-row items-center gap-4">
        <div className="rounded-lg bg-primary/10 p-2">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <div>
          <CardTitle className="text-lg">{module.title}</CardTitle>
          <CardDescription className="text-sm">{module.description}</CardDescription>
        </div>
      </CardHeader>
      <div className="flex-grow" />
      <CardFooter>
        <Button 
          className="w-full" 
          variant={isCompleted ? "secondary" : "default"}
          onClick={() => onToggleComplete(module.id)}
        >
          {isCompleted ? <CheckCircle2 className="mr-2 h-4 w-4"/> : <Circle className="mr-2 h-4 w-4"/>}
          {isCompleted ? 'Concluído' : 'Marcar como concluído'}
        </Button>
      </CardFooter>
    </Card>
  );
}
