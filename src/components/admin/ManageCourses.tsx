'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Edit, Trash, GraduationCap, Settings } from 'lucide-react';
import Image from 'next/image';

type Course = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
};

// Mock data, to be replaced with Firestore data
const initialCourses: Course[] = [
  {
    id: '1',
    title: 'Confeitaria Fina para Iniciantes',
    description: 'Aprenda as bases da confeitaria fina, desde massas e cremes até a finalização.',
    imageUrl: 'https://picsum.photos/seed/finepastry/300/200',
  },
];

export function ManageCourses() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
  });
  const router = useRouter();


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const showForm = (course: Course | null = null) => {
    setEditingCourse(course);
    setFormData(
      course
        ? { title: course.title, description: course.description, imageUrl: course.imageUrl }
        : { title: '', description: '', imageUrl: '' }
    );
    setIsFormVisible(true);
  };

  const hideForm = () => {
    setIsFormVisible(false);
    setEditingCourse(null);
  };

  const handleSave = () => {
    // In a real app, this would save to Firestore
    if (editingCourse) {
      setCourses(courses.map((c) => (c.id === editingCourse.id ? { ...c, ...formData } : c)));
    } else {
      const newCourse: Course = { id: Date.now().toString(), ...formData };
      setCourses([...courses, newCourse]);
    }
    hideForm();
  };

  const handleDelete = (id: string) => {
    // In a real app, this would delete from Firestore
    setCourses(courses.filter((c) => c.id !== id));
  };
  
  const handleManageModules = (courseId: string) => {
    router.push(`/admin/courses/${courseId}/modules`);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div>
            <CardTitle className="flex items-center gap-2 mb-1">
              <GraduationCap className="h-5 w-5 text-primary" />
              Gerenciar Cursos
            </CardTitle>
            <CardDescription>
              Adicione, edite ou remova os cursos da plataforma.
            </CardDescription>
          </div>
          {!isFormVisible && (
            <Button onClick={() => showForm()} className="w-full sm:w-auto">
              <PlusCircle className="mr-2 h-4 w-4" />
              Adicionar Curso
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {isFormVisible ? (
          <div className="mx-auto max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>{editingCourse ? 'Editar' : 'Adicionar'} Curso</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Título</Label>
                  <Input id="title" name="title" value={formData.title} onChange={handleInputChange} placeholder="Título do curso"/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descrição</Label>
                  <Input id="description" name="description" value={formData.description} onChange={handleInputChange} placeholder="Descrição curta do curso"/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="imageUrl">URL da Imagem</Label>
                  <Input id="imageUrl" name="imageUrl" value={formData.imageUrl} onChange={handleInputChange} placeholder="https://exemplo.com/imagem.jpg"/>
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="ghost" onClick={hideForm}>Cancelar</Button>
                  <Button onClick={handleSave}>Salvar</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-4">
            {courses.length > 0 ? (
              courses.map((course) => (
                <Card key={course.id} className="flex flex-col sm:flex-row items-start gap-4 p-4">
                  <div className="relative w-full sm:w-32 h-32 flex-shrink-0">
                    <Image
                      src={course.imageUrl}
                      alt={course.title}
                      fill
                      className="rounded-md object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-semibold">{course.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{course.description}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 self-start sm:self-center flex-shrink-0">
                     <Button variant="outline" size="sm" onClick={() => handleManageModules(course.id)}>
                      <Settings className="h-4 w-4 mr-2" />
                      Módulos
                    </Button>
                    <div className='flex gap-2'>
                        <Button variant="outline" size="icon" onClick={() => showForm(course)}>
                            <Edit className="h-4 w-4" />
                            <span className="sr-only">Editar</span>
                        </Button>
                        <Button
                            variant="destructive"
                            size="icon"
                            onClick={() => handleDelete(course.id)}
                        >
                            <Trash className="h-4 w-4" />
                            <span className="sr-only">Remover</span>
                        </Button>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">Nenhum curso cadastrado.</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
