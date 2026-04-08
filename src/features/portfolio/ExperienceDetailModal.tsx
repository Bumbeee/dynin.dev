import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@shared/ui/dialog';
import { ExperienceItem, Language } from '@shared/types';
import { CheckCircle2, Briefcase, Code } from 'lucide-react';

interface ExperienceDetailModalProps {
  experience: ExperienceItem | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  language: Language;
}

export function ExperienceDetailModal({
  experience,
  isOpen,
  onOpenChange,
  language,
}: ExperienceDetailModalProps) {
  if (!experience) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">{experience.title}</DialogTitle>
          <DialogDescription>
            <div className="mt-2 space-y-1">
              <p className={experience.isCurrentlyLearning ? 'text-orange-600' : 'text-blue-600'}>
                {experience.company}
              </p>
              <p className="text-gray-500">{experience.period}</p>
            </div>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Full Description */}
          {experience.fullDescription && (
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-lg">
                <Briefcase className="h-5 w-5" />
                {language === 'ru' ? 'Описание' : 'Description'}
              </h3>
              <p className="leading-relaxed text-gray-600">{experience.fullDescription}</p>
            </div>
          )}

          {/* Achievements */}
          {experience.achievements && experience.achievements.length > 0 && (
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-lg">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                {language === 'ru' ? 'Достижения' : 'Achievements'}
              </h3>
              <ul className="space-y-2">
                {experience.achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                    </div>
                    <span className="flex-1 text-gray-700">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Responsibilities */}
          {experience.responsibilities && experience.responsibilities.length > 0 && (
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-lg">
                <Briefcase className="h-5 w-5 text-blue-600" />
                {language === 'ru' ? 'Обязанности' : 'Responsibilities'}
              </h3>
              <ul className="space-y-2">
                {experience.responsibilities.map((responsibility, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-100">
                      <span className="text-xs text-blue-600">•</span>
                    </div>
                    <span className="flex-1 text-gray-700">{responsibility}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies */}
          {experience.technologies && experience.technologies.length > 0 && (
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-lg">
                <Code className="h-5 w-5 text-purple-600" />
                {language === 'ru' ? 'Технологии' : 'Technologies'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {experience.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className={`rounded-full px-3 py-1.5 text-sm ${
                      experience.isCurrentlyLearning
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
