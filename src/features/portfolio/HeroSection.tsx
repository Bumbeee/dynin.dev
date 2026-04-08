import { useState } from 'react';
import { Edit, Check, X } from 'lucide-react';
import { Button } from '@shared/ui/button';
import { Input } from '@shared/ui/input';
import { Textarea } from '@shared/ui/textarea';
import { Translation, HeroContent, Language } from '@shared/types';
import { ResumeDownloadDialog } from './ResumeDownloadDialog';

interface HeroSectionProps {
  t: Translation;
  heroContent: HeroContent;
  isEditMode?: boolean;
  onSave?: (content: HeroContent) => void;
  onContactClick: () => void;
  language: Language;
}

export function HeroSection({
  t,
  heroContent,
  isEditMode = false,
  onSave,
  onContactClick,
  language,
}: HeroSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(heroContent);
  const [isResumeDialogOpen, setIsResumeDialogOpen] = useState(false);

  const handleSave = () => {
    if (onSave) {
      onSave(editedContent);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedContent(heroContent);
    setIsEditing(false);
  };

  return (
    <section id="home" className="flex min-h-screen items-center px-4 pt-20 pb-12 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            {/* Edit Button */}
            {isEditMode && !isEditing && (
              <Button
                onClick={() => setIsEditing(true)}
                variant="outline"
                size="sm"
                className="mb-4 gap-2"
              >
                <Edit className="h-4 w-4" />
                {t.admin.editProject}
              </Button>
            )}

            {/* Save/Cancel Buttons */}
            {isEditing && (
              <div className="mb-4 flex gap-2">
                <Button
                  onClick={handleSave}
                  size="sm"
                  className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600"
                >
                  <Check className="h-4 w-4" />
                  {t.admin.save}
                </Button>
                <Button onClick={handleCancel} variant="outline" size="sm" className="gap-2">
                  <X className="h-4 w-4" />
                  {t.admin.cancel}
                </Button>
              </div>
            )}

            <span className="mb-4 inline-block rounded-full bg-gradient-to-r from-orange-100 to-yellow-100 px-3 py-2 text-xs text-orange-700 sm:mb-6 sm:px-4 sm:text-sm">
              {t.hero.badge}
            </span>

            {isEditing ? (
              <div className="mb-6 space-y-4">
                <div>
                  <label className="mb-1 block text-sm text-gray-600">{t.hero.greeting}</label>
                  <Input
                    value={editedContent.name}
                    onChange={e => setEditedContent({ ...editedContent, name: e.target.value })}
                    className="text-2xl"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-gray-600">{t.admin.position}</label>
                  <Input
                    value={editedContent.title}
                    onChange={e => setEditedContent({ ...editedContent, title: e.target.value })}
                    className="text-xl"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-gray-600">
                    {t.admin.descriptionLabel}
                  </label>
                  <Textarea
                    value={editedContent.description}
                    onChange={e =>
                      setEditedContent({ ...editedContent, description: e.target.value })
                    }
                    rows={4}
                  />
                </div>
              </div>
            ) : (
              <>
                <h1 className="mb-4 text-3xl sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
                  {t.hero.greeting}{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {heroContent.name}
                  </span>
                </h1>

                <h2 className="mb-4 text-2xl text-gray-800 sm:mb-6 sm:text-3xl md:text-4xl">
                  {heroContent.title}
                </h2>

                <p className="mb-6 text-base leading-relaxed text-gray-600 sm:mb-8 sm:text-lg lg:text-xl">
                  {heroContent.description}
                </p>
              </>
            )}

            <div className="mb-6 rounded-lg border-l-4 border-orange-500 bg-gradient-to-r from-orange-50 to-yellow-50 p-4 sm:mb-8 sm:p-6">
              <p className="mb-2 text-xs text-orange-800 sm:text-sm">⚡ {t.hero.inProgress}</p>
              {isEditing ? (
                <>
                  <Textarea
                    value={editedContent.inProgressText}
                    onChange={e =>
                      setEditedContent({ ...editedContent, inProgressText: e.target.value })
                    }
                    rows={2}
                    className="mb-3 bg-white"
                  />
                  <div>
                    <label className="mb-1 block text-sm text-gray-600">
                      {language === 'ru' ? 'Статус доступности' : 'Availability Status'}
                    </label>
                    <select
                      value={editedContent.availabilityStatus}
                      onChange={e =>
                        setEditedContent({ ...editedContent, availabilityStatus: e.target.value })
                      }
                      className="w-full rounded-md border border-gray-300 bg-white px-3 py-2"
                    >
                      <option value="open_opportunities">
                        {language === 'ru'
                          ? 'Открыт для новых возможностей'
                          : 'Open to new opportunities'}
                      </option>
                      <option value="working_at">
                        {language === 'ru' ? 'Работаю в компании' : 'Working at company'}
                      </option>
                      <option value="freelance">
                        {language === 'ru' ? 'Фриланс' : 'Freelance'}
                      </option>
                      <option value="not_available">
                        {language === 'ru' ? 'Не рассматриваю предложения' : 'Not looking'}
                      </option>
                    </select>
                  </div>
                  {editedContent.availabilityStatus === 'working_at' && (
                    <Input
                      placeholder={language === 'ru' ? 'Название компании' : 'Company name'}
                      className="mt-3 bg-white"
                    />
                  )}
                </>
              ) : (
                <>
                  <p className="text-gray-700">{heroContent.inProgressText}</p>
                  <div className="mt-3 text-sm">
                    {heroContent.availabilityStatus === 'open_opportunities' && (
                      <span className="inline-flex items-center gap-1 text-green-700">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-green-500"></span>
                        {language === 'ru'
                          ? 'Открыт для новых возможностей'
                          : 'Open to new opportunities'}
                      </span>
                    )}
                    {heroContent.availabilityStatus === 'working_at' && (
                      <span className="text-blue-700">
                        {language === 'ru' ? 'Работаю в компании' : 'Currently employed'}
                      </span>
                    )}
                    {heroContent.availabilityStatus === 'freelance' && (
                      <span className="text-purple-700">
                        {language === 'ru' ? 'Доступен для фриланса' : 'Available for freelance'}
                      </span>
                    )}
                    {heroContent.availabilityStatus === 'not_available' && (
                      <span className="text-gray-600">
                        {language === 'ru'
                          ? 'Не рассматриваю предложения'
                          : 'Not looking for opportunities'}
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>

            {!isEditing && (
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                <Button
                  size="lg"
                  onClick={onContactClick}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 sm:w-auto"
                >
                  {t.hero.discussProject}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setIsResumeDialogOpen(true)}
                  className="w-full sm:w-auto"
                >
                  {t.hero.downloadCV}
                </Button>
              </div>
            )}
          </div>

          <div className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
              <StatCard
                value={heroContent.yearsInIT}
                label={t.stats.yearsInIT}
                color="blue"
                isEditing={isEditing}
                onChange={val => setEditedContent({ ...editedContent, yearsInIT: val })}
              />
              <StatCard
                value={heroContent.projectsCount}
                label={t.stats.projects}
                color="purple"
                isEditing={isEditing}
                onChange={val => setEditedContent({ ...editedContent, projectsCount: val })}
              />
              <StatCard
                value={heroContent.clientsCount}
                label={t.stats.clients}
                color="orange"
                isEditing={isEditing}
                onChange={val => setEditedContent({ ...editedContent, clientsCount: val })}
              />
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 p-6 text-white sm:p-8">
              <h3 className="mb-3 text-xl sm:mb-4 sm:text-2xl">✨ {t.hero.badge}</h3>
              <p className="mb-4 text-sm text-blue-100 sm:mb-6 sm:text-base">
                {t.hero.learningGolang}
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-400"></div>
                  <span>Golang & REST APIs</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-400"></div>
                  <span>PostgreSQL & Docker</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-400"></div>
                  <span>Microservices Architecture</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ResumeDownloadDialog
        language={language}
        isOpen={isResumeDialogOpen}
        onOpenChange={setIsResumeDialogOpen}
      />
    </section>
  );
}

interface StatCardProps {
  value: number;
  label: string;
  color: 'blue' | 'purple' | 'orange';
  isEditing: boolean;
  onChange: (value: number) => void;
}

function StatCard({ value, label, color, isEditing, onChange }: StatCardProps) {
  const colorClasses = {
    blue: 'from-blue-600 to-blue-700',
    purple: 'from-purple-600 to-purple-700',
    orange: 'from-orange-600 to-orange-700',
  };

  return (
    <div className={`bg-gradient-to-br ${colorClasses[color]} rounded-xl p-4 text-white sm:p-6`}>
      {isEditing ? (
        <Input
          type="number"
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="mb-2 w-full border-white/30 bg-white/20 text-2xl text-white sm:text-3xl"
        />
      ) : (
        <div className="mb-2 text-2xl sm:text-3xl lg:text-4xl">{value}</div>
      )}
      <div className="text-xs opacity-90 sm:text-sm">{label}</div>
    </div>
  );
}
