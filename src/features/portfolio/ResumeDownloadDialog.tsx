import { Download, FileText } from 'lucide-react';
import { Button } from '@shared/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@shared/ui/dialog';
import { Language } from '@shared/types';

interface ResumeDownloadDialogProps {
  language: Language;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ResumeDownloadDialog({
  language,
  isOpen,
  onOpenChange,
}: ResumeDownloadDialogProps) {
  const handleDownload = (type: 'golang' | 'salesforce') => {
    // В реальном приложении здесь будет ссылка на реальный PDF
    const filename =
      type === 'golang' ? 'Resume_Golang_Developer.pdf' : 'Resume_Salesforce_Developer.pdf';

    // Создаем mock ссылку для демо
    const link = document.createElement('a');
    link.href = `#${filename}`; // В реальном приложении: '/path/to/${filename}'
    link.download = filename;
    link.click();

    onOpenChange(false);
  };

  const handleView = (type: 'golang' | 'salesforce') => {
    // В реальном приложении здесь будет ссылка на реальный PDF
    const filename =
      type === 'golang' ? 'Resume_Golang_Developer.pdf' : 'Resume_Salesforce_Developer.pdf';

    // Открываем в новой вкладке
    window.open(`#${filename}`, '_blank'); // В реальном приложении: '/path/to/${filename}'

    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl">
            {language === 'ru' ? 'Выберите версию резюме' : 'Choose Resume Version'}
          </DialogTitle>
          <DialogDescription>
            {language === 'ru'
              ? 'У меня есть два специализированных резюме для разных направлений'
              : 'I have two specialized resumes for different directions'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Golang Resume */}
          <div className="rounded-lg border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50 p-4 sm:p-6">
            <div className="mb-4 flex items-start gap-3 sm:gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-orange-500 to-yellow-500 sm:h-14 sm:w-14">
                <FileText className="h-6 w-6 text-white sm:h-7 sm:w-7" />
              </div>
              <div className="flex-1">
                <h3 className="mb-1 text-base font-semibold text-gray-900 sm:text-lg">
                  {language === 'ru' ? 'Резюме Golang Developer' : 'Golang Developer Resume'}
                </h3>
                <p className="text-xs text-gray-600 sm:text-sm">
                  {language === 'ru'
                    ? 'Акцент на изучение Golang, pet-проекты и переход в backend разработку'
                    : 'Focus on Golang learning, pet projects, and backend development transition'}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                onClick={() => handleView('golang')}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border-2 border-orange-400 bg-white px-4 py-2.5 text-orange-600 transition-colors hover:bg-orange-50"
              >
                <FileText className="h-4 w-4" />
                <span className="text-sm font-medium">
                  {language === 'ru' ? 'Открыть' : 'View'}
                </span>
              </button>
              <button
                onClick={() => handleDownload('golang')}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-orange-500 to-yellow-500 px-4 py-2.5 text-white transition-opacity hover:opacity-90"
              >
                <Download className="h-4 w-4" />
                <span className="text-sm font-medium">
                  {language === 'ru' ? 'Скачать' : 'Download'}
                </span>
              </button>
            </div>
          </div>

          {/* Salesforce Resume */}
          <div className="rounded-lg border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 p-4 sm:p-6">
            <div className="mb-4 flex items-start gap-3 sm:gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 sm:h-14 sm:w-14">
                <FileText className="h-6 w-6 text-white sm:h-7 sm:w-7" />
              </div>
              <div className="flex-1">
                <h3 className="mb-1 text-base font-semibold text-gray-900 sm:text-lg">
                  {language === 'ru'
                    ? 'Резюме Salesforce Developer'
                    : 'Salesforce Developer Resume'}
                </h3>
                <p className="text-xs text-gray-600 sm:text-sm">
                  {language === 'ru'
                    ? 'Полный опыт работы на платформе Salesforce за 5 лет'
                    : 'Complete 5 years of experience on Salesforce platform'}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                onClick={() => handleView('salesforce')}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border-2 border-blue-400 bg-white px-4 py-2.5 text-blue-600 transition-colors hover:bg-blue-50"
              >
                <FileText className="h-4 w-4" />
                <span className="text-sm font-medium">
                  {language === 'ru' ? 'Открыть' : 'View'}
                </span>
              </button>
              <button
                onClick={() => handleDownload('salesforce')}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-white transition-opacity hover:opacity-90"
              >
                <Download className="h-4 w-4" />
                <span className="text-sm font-medium">
                  {language === 'ru' ? 'Скачать' : 'Download'}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t pt-2 text-center text-xs text-gray-500 sm:text-sm">
          {language === 'ru'
            ? 'Выберите резюме, соответствующее вашим требованиям'
            : 'Choose the resume that matches your requirements'}
        </div>
      </DialogContent>
    </Dialog>
  );
}
