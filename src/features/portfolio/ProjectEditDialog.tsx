import { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@shared/ui/dialog';
import { Button } from '@shared/ui/button';
import { Input } from '@shared/ui/input';
import { Label } from '@shared/ui/label';
import { Textarea } from '@shared/ui/textarea';
import { Project, Language } from '@shared/types';

interface ProjectEditDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project | null;
  onSave: (project: Project) => void;
  language: Language;
}

export function ProjectEditDialog({
  isOpen,
  onOpenChange,
  project,
  onSave,
  language,
}: ProjectEditDialogProps) {
  const [formData, setFormData] = useState<Project>({
    id: 0,
    title: '',
    description: '',
    image: '',
    skills: [],
    category: 'golang',
    featured: false,
    demoUrl: '',
    githubUrl: '',
    fullDescription: '',
    challenges: '',
    outcomes: '',
  });

  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    if (project) {
      setFormData(project);
    } else {
      setFormData({
        id: Date.now(),
        title: '',
        description: '',
        image: '',
        skills: [],
        category: 'golang',
        featured: false,
        demoUrl: '',
        githubUrl: '',
        fullDescription: '',
        challenges: '',
        outcomes: '',
      });
    }
  }, [project, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onOpenChange(false);
  };

  const addSkill = () => {
    if (newSkill.trim() && !formData.skills?.includes(newSkill.trim())) {
      setFormData({
        ...formData,
        skills: [...(formData.skills || []), newSkill.trim()],
      });
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setFormData({
      ...formData,
      skills: formData.skills?.filter(s => s !== skill),
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle>
            {project
              ? language === 'ru'
                ? 'Редактировать проект'
                : 'Edit Project'
              : language === 'ru'
                ? 'Добавить проект'
                : 'Add Project'}
          </DialogTitle>
          <DialogDescription>
            {language === 'ru' ? 'Заполните информацию о проекте' : 'Fill in project information'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div>
            <Label htmlFor="title">{language === 'ru' ? 'Название' : 'Title'}</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="description">
              {language === 'ru' ? 'Краткое описание' : 'Short Description'}
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              rows={2}
              required
            />
          </div>

          <div>
            <Label htmlFor="fullDescription">
              {language === 'ru' ? 'Полное описание' : 'Full Description'}
            </Label>
            <Textarea
              id="fullDescription"
              value={formData.fullDescription}
              onChange={e => setFormData({ ...formData, fullDescription: e.target.value })}
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="challenges">{language === 'ru' ? 'Сложности' : 'Challenges'}</Label>
            <Textarea
              id="challenges"
              value={formData.challenges}
              onChange={e => setFormData({ ...formData, challenges: e.target.value })}
              rows={2}
            />
          </div>

          <div>
            <Label htmlFor="outcomes">{language === 'ru' ? 'Результаты' : 'Outcomes'}</Label>
            <Textarea
              id="outcomes"
              value={formData.outcomes}
              onChange={e => setFormData({ ...formData, outcomes: e.target.value })}
              rows={2}
            />
          </div>

          <div>
            <Label htmlFor="image">{language === 'ru' ? 'Изображение (URL)' : 'Image (URL)'}</Label>
            <Input
              id="image"
              value={formData.image}
              onChange={e => setFormData({ ...formData, image: e.target.value })}
              placeholder="https://..."
            />
          </div>

          <div>
            <Label htmlFor="category">{language === 'ru' ? 'Категория' : 'Category'}</Label>
            <select
              id="category"
              className="w-full rounded-md border border-gray-300 px-3 py-2"
              value={formData.category}
              onChange={e =>
                setFormData({ ...formData, category: e.target.value as 'golang' | 'salesforce' })
              }
            >
              <option value="golang">Golang</option>
              <option value="salesforce">Salesforce</option>
            </select>
          </div>

          <div>
            <Label htmlFor="status">{language === 'ru' ? 'Статус' : 'Status'}</Label>
            <Input
              id="status"
              value={formData.status || ''}
              onChange={e => setFormData({ ...formData, status: e.target.value })}
              placeholder={language === 'ru' ? 'Завершён / В процессе' : 'Completed / In Progress'}
            />
          </div>

          <div>
            <Label htmlFor="impact">
              {language === 'ru' ? 'Эффект/Результат' : 'Impact/Result'}
            </Label>
            <Input
              id="impact"
              value={formData.impact || ''}
              onChange={e => setFormData({ ...formData, impact: e.target.value })}
              placeholder={
                language === 'ru' ? '+40% эффективность продаж' : '+40% sales efficiency'
              }
            />
          </div>

          <div>
            <Label htmlFor="duration">{language === 'ru' ? 'Длительность' : 'Duration'}</Label>
            <Input
              id="duration"
              value={formData.duration || ''}
              onChange={e => setFormData({ ...formData, duration: e.target.value })}
              placeholder={language === 'ru' ? '6 месяцев' : '6 months'}
            />
          </div>

          <div>
            <Label htmlFor="team">{language === 'ru' ? 'Команда' : 'Team'}</Label>
            <Input
              id="team"
              value={formData.team || ''}
              onChange={e => setFormData({ ...formData, team: e.target.value })}
              placeholder={
                language === 'ru' ? 'Команда из 5 разработчиков' : 'Team of 5 developers'
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="demoUrl">{language === 'ru' ? 'Demo URL' : 'Demo URL'}</Label>
              <Input
                id="demoUrl"
                value={formData.demoUrl}
                onChange={e => setFormData({ ...formData, demoUrl: e.target.value })}
                placeholder="https://..."
              />
            </div>

            <div>
              <Label htmlFor="githubUrl">{language === 'ru' ? 'GitHub URL' : 'GitHub URL'}</Label>
              <Input
                id="githubUrl"
                value={formData.githubUrl}
                onChange={e => setFormData({ ...formData, githubUrl: e.target.value })}
                placeholder="https://github.com/..."
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="featured"
              checked={formData.featured}
              onChange={e => setFormData({ ...formData, featured: e.target.checked })}
              className="h-4 w-4"
            />
            <Label htmlFor="featured">
              {language === 'ru' ? 'Избранный проект' : 'Featured Project'}
            </Label>
          </div>

          {/* Skills */}
          <div>
            <Label>{language === 'ru' ? 'Навыки/Технологии' : 'Skills/Technologies'}</Label>
            <div className="mt-2 flex gap-2">
              <Input
                value={newSkill}
                onChange={e => setNewSkill(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                placeholder={language === 'ru' ? 'Добавить навык' : 'Add skill'}
              />
              <Button type="button" onClick={addSkill} size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {formData.skills?.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700"
                >
                  <span>{skill}</span>
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="rounded-full p-0.5 hover:bg-blue-200"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600">
              {language === 'ru' ? 'Сохранить' : 'Save'}
            </Button>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {language === 'ru' ? 'Отмена' : 'Cancel'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
