import { Card } from '@shared/ui/card';
import { Button } from '@shared/ui/button';
import { ExternalLink, Edit, Trash2 } from 'lucide-react';
import { Project } from '@shared/types';

interface ProjectGridProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
  isEditMode?: boolean;
  onEdit?: (project: Project) => void;
  onDelete?: (id: number) => void;
}

export function ProjectGrid({
  projects,
  onProjectClick,
  isEditMode = false,
  onEdit,
  onDelete,
}: ProjectGridProps) {
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {projects.map(project => (
        <Card
          key={project.id}
          className="group relative cursor-pointer overflow-hidden transition-all hover:shadow-2xl"
          onClick={() => !isEditMode && onProjectClick(project)}
        >
          {/* Image Section */}
          {project.image && (
            <div className="relative h-48 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Status or Impact Badge */}
              <div className="absolute top-4 right-4 rounded-full bg-white/90 px-3 py-1 text-sm backdrop-blur">
                {project.status || project.impact}
              </div>
              <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/60 to-transparent pb-6 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="flex items-center gap-2 text-sm text-white">
                  <ExternalLink className="h-4 w-4" />
                  Подробнее
                </span>
              </div>
            </div>
          )}

          {/* Content Section */}
          <div className="p-6">
            {/* Edit Buttons */}
            {isEditMode && (
              <div className="absolute top-2 right-2 z-10 flex gap-1">
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 bg-white/90"
                  onClick={e => {
                    e.stopPropagation();
                    onEdit?.(project);
                  }}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 bg-white/90"
                  onClick={e => {
                    e.stopPropagation();
                    onDelete?.(project.id);
                  }}
                >
                  <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            )}

            <h3 className="mb-2 text-xl">{project.title}</h3>
            <p className="mb-4 line-clamp-2 text-sm text-gray-600">{project.description}</p>

            {/* Tags/Technologies */}
            <div className="flex flex-wrap gap-2">
              {project.category === 'salesforce'
                ? project.tags &&
                  project.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-600"
                    >
                      {tag}
                    </span>
                  ))
                : project.technologies &&
                  project.technologies.map((tech: string) => (
                    <span
                      key={tech}
                      className="rounded-full bg-orange-50 px-3 py-1 text-xs text-orange-600"
                    >
                      {tech}
                    </span>
                  ))}
            </div>

            {/* GitHub Link for Golang */}
            {project.githubUrl && (
              <div className="mt-4 border-t border-gray-100 pt-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
                  onClick={e => e.stopPropagation()}
                >
                  <ExternalLink className="h-3 w-3" />
                  GitHub
                </a>
              </div>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}
