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
import { Checkbox } from '@shared/ui/checkbox';
import { ExperienceItem, Language } from '@shared/types';

interface ExperienceEditDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  experience: ExperienceItem | null;
  onSave: (experience: ExperienceItem) => void;
  language: Language;
}

export function ExperienceEditDialog({
  isOpen,
  onOpenChange,
  experience,
  onSave,
  language,
}: ExperienceEditDialogProps) {
  const [formData, setFormData] = useState<ExperienceItem>({
    id: '',
    period: '',
    title: '',
    company: '',
    description: '',
    isCurrentlyLearning: false,
    order: 1,
    fullDescription: '',
    achievements: [],
    responsibilities: [],
    technologies: [],
  });

  const [newAchievement, setNewAchievement] = useState('');
  const [newResponsibility, setNewResponsibility] = useState('');
  const [newTechnology, setNewTechnology] = useState('');

  useEffect(() => {
    if (experience) {
      setFormData(experience);
    } else {
      setFormData({
        id: `exp-${Date.now()}`,
        period: '',
        title: '',
        company: '',
        description: '',
        isCurrentlyLearning: false,
        order: 1,
        fullDescription: '',
        achievements: [],
        responsibilities: [],
        technologies: [],
      });
    }
  }, [experience, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onOpenChange(false);
  };

  const addAchievement = () => {
    if (newAchievement.trim()) {
      setFormData({
        ...formData,
        achievements: [...(formData.achievements || []), newAchievement.trim()],
      });
      setNewAchievement('');
    }
  };

  const removeAchievement = (index: number) => {
    setFormData({
      ...formData,
      achievements: formData.achievements?.filter((_, i) => i !== index),
    });
  };

  const addResponsibility = () => {
    if (newResponsibility.trim()) {
      setFormData({
        ...formData,
        responsibilities: [...(formData.responsibilities || []), newResponsibility.trim()],
      });
      setNewResponsibility('');
    }
  };

  const removeResponsibility = (index: number) => {
    setFormData({
      ...formData,
      responsibilities: formData.responsibilities?.filter((_, i) => i !== index),
    });
  };

  const addTechnology = () => {
    if (newTechnology.trim()) {
      setFormData({
        ...formData,
        technologies: [...(formData.technologies || []), newTechnology.trim()],
      });
      setNewTechnology('');
    }
  };

  const removeTechnology = (index: number) => {
    setFormData({
      ...formData,
      technologies: formData.technologies?.filter((_, i) => i !== index),
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle>
            {experience
              ? language === 'ru'
                ? 'Редактировать опыт'
                : 'Edit Experience'
              : language === 'ru'
                ? 'Добавить опыт'
                : 'Add Experience'}
          </DialogTitle>
          <DialogDescription>
            {language === 'ru'
              ? 'Заполните информацию об опыте работы'
              : 'Fill in work experience information'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="period">{language === 'ru' ? 'Период' : 'Period'}</Label>
              <Input
                id="period"
                value={formData.period}
                onChange={e => setFormData({ ...formData, period: e.target.value })}
                placeholder={language === 'ru' ? '2019 - 2021' : '2019 - 2021'}
                required
              />
            </div>

            <div>
              <Label htmlFor="order">{language === 'ru' ? 'Порядок' : 'Order'}</Label>
              <Input
                id="order"
                type="number"
                value={formData.order}
                onChange={e => setFormData({ ...formData, order: Number(e.target.value) })}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="title">{language === 'ru' ? 'Должность' : 'Position'}</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="company">{language === 'ru' ? 'Компания' : 'Company'}</Label>
            <Input
              id="company"
              value={formData.company}
              onChange={e => setFormData({ ...formData, company: e.target.value })}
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

          <div className="flex items-center gap-2">
            <Checkbox
              id="isCurrentlyLearning"
              checked={formData.isCurrentlyLearning}
              onCheckedChange={checked =>
                setFormData({ ...formData, isCurrentlyLearning: checked as boolean })
              }
            />
            <Label htmlFor="isCurrentlyLearning">
              {language === 'ru' ? 'В процессе изучения' : 'Currently Learning'}
            </Label>
          </div>

          {/* Achievements */}
          <div>
            <Label>{language === 'ru' ? 'Достижения' : 'Achievements'}</Label>
            <div className="mt-2 flex gap-2">
              <Input
                value={newAchievement}
                onChange={e => setNewAchievement(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addAchievement())}
                placeholder={language === 'ru' ? 'Добавить достижение' : 'Add achievement'}
              />
              <Button type="button" onClick={addAchievement} size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-2 space-y-2">
              {formData.achievements?.map((achievement, index) => (
                <div key={index} className="flex items-center gap-2 rounded bg-gray-50 p-2">
                  <span className="flex-1 text-sm">{achievement}</span>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => removeAchievement(index)}
                    className="h-6 w-6"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Responsibilities */}
          <div>
            <Label>{language === 'ru' ? 'Обязанности' : 'Responsibilities'}</Label>
            <div className="mt-2 flex gap-2">
              <Input
                value={newResponsibility}
                onChange={e => setNewResponsibility(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addResponsibility())}
                placeholder={language === 'ru' ? 'Добавить обязанность' : 'Add responsibility'}
              />
              <Button type="button" onClick={addResponsibility} size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-2 space-y-2">
              {formData.responsibilities?.map((responsibility, index) => (
                <div key={index} className="flex items-center gap-2 rounded bg-gray-50 p-2">
                  <span className="flex-1 text-sm">{responsibility}</span>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => removeResponsibility(index)}
                    className="h-6 w-6"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div>
            <Label>{language === 'ru' ? 'Технологии' : 'Technologies'}</Label>
            <div className="mt-2 flex gap-2">
              <Input
                value={newTechnology}
                onChange={e => setNewTechnology(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTechnology())}
                placeholder={language === 'ru' ? 'Добавить технологию' : 'Add technology'}
              />
              <Button type="button" onClick={addTechnology} size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {formData.technologies?.map((tech, index) => (
                <div
                  key={index}
                  className="flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700"
                >
                  <span>{tech}</span>
                  <button
                    type="button"
                    onClick={() => removeTechnology(index)}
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
