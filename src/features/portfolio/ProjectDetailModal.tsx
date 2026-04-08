import { Award, Github } from 'lucide-react';
import { Button } from '@shared/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@shared/ui/dialog';
import { Translation, Project, Language } from '@shared/types';

interface ProjectDetailModalProps {
  t: Translation;
  language: Language;
  project: Project | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDetailModal({
  t,
  language,
  project,
  isOpen,
  onOpenChange,
}: ProjectDetailModalProps) {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">{project.title}</DialogTitle>
          <DialogDescription>
            {project.category === 'salesforce'
              ? language === 'ru'
                ? 'Проект на Salesforce'
                : 'Salesforce Project'
              : language === 'ru'
                ? 'Проект на Golang'
                : 'Golang Project'}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          {project.image && (
            <div className="relative h-64 overflow-hidden rounded-lg">
              <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
            </div>
          )}

          {project.impact && (
            <div className="flex items-center gap-2 rounded-lg bg-blue-50 p-4">
              <Award className="h-5 w-5 text-blue-600" />
              <span className="text-blue-900">
                {language === 'ru' ? 'Результат:' : 'Impact:'} {project.impact}
              </span>
            </div>
          )}

          <div>
            <h3 className="mb-3 text-lg">{language === 'ru' ? 'О проекте' : 'About Project'}</h3>
            <p className="leading-relaxed text-gray-600">
              {project.fullDescription || project.description}
            </p>
          </div>

          {project.achievements && project.achievements.length > 0 && (
            <div>
              <h3 className="mb-3 text-lg">
                {language === 'ru' ? 'Ключевые достижения' : 'Key Achievements'}
              </h3>
              <ul className="space-y-2">
                {project.achievements.map((achievement: string, index: number) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-600"></span>
                    <span className="text-gray-600">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(project.tags || project.technologies) && (
            <div>
              <h3 className="mb-3 text-lg">{language === 'ru' ? 'Технологии' : 'Technologies'}</h3>
              <div className="flex flex-wrap gap-2">
                {(project.tags || project.technologies)?.map((tag: string) => (
                  <span
                    key={tag}
                    className={`rounded-full px-4 py-2 text-sm ${
                      project.category === 'salesforce'
                        ? 'bg-blue-50 text-blue-600'
                        : 'bg-orange-50 text-orange-600'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(project.duration || project.team) && (
            <div className="grid gap-4 md:grid-cols-2">
              {project.duration && (
                <div className="rounded-lg bg-gray-50 p-4">
                  <div className="mb-1 text-sm text-gray-500">{t.projects.duration}</div>
                  <div className="text-lg">{project.duration}</div>
                </div>
              )}
              {project.team && (
                <div className="rounded-lg bg-gray-50 p-4">
                  <div className="mb-1 text-sm text-gray-500">{t.projects.team}</div>
                  <div className="text-lg">{project.team}</div>
                </div>
              )}
            </div>
          )}

          {project.githubUrl && (
            <Button
              className="w-full gap-2"
              onClick={() => window.open(project.githubUrl, '_blank')}
            >
              <Github className="h-4 w-4" />
              {t.projects.viewOnGithub}
            </Button>
          )}

          {project.status && (
            <div className="flex items-center justify-center gap-2 rounded-lg bg-orange-50 p-3">
              <span className="text-orange-600">
                {t.projects.status}: {project.status}
              </span>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
