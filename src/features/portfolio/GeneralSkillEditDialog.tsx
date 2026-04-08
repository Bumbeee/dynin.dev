import { useState, useEffect } from 'react';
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
import { GeneralSkill, Language } from '@shared/types';

interface GeneralSkillEditDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  skill: GeneralSkill | null;
  onSave: (skill: GeneralSkill) => void;
  language: Language;
}

export function GeneralSkillEditDialog({
  isOpen,
  onOpenChange,
  skill,
  onSave,
  language,
}: GeneralSkillEditDialogProps) {
  const [formData, setFormData] = useState<GeneralSkill>({
    id: '',
    name: '',
    description: '',
  });

  useEffect(() => {
    if (skill) {
      setFormData(skill);
    } else {
      setFormData({
        id: `gen-skill-${Date.now()}`,
        name: '',
        description: '',
      });
    }
  }, [skill, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {skill
              ? language === 'ru'
                ? 'Редактировать навык'
                : 'Edit Skill'
              : language === 'ru'
                ? 'Добавить навык'
                : 'Add Skill'}
          </DialogTitle>
          <DialogDescription>
            {language === 'ru' ? 'Заполните информацию о навыке' : 'Fill in skill information'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div>
            <Label htmlFor="name">{language === 'ru' ? 'Название' : 'Name'}</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="description">{language === 'ru' ? 'Описание' : 'Description'}</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              rows={3}
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex-1 bg-gradient-to-r from-green-500 to-teal-500">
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
