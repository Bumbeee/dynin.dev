export type LucideIconName = 
  | 'Mail' | 'Github' | 'Linkedin' | 'Twitter' | 'Phone' | 'MapPin'
  | 'Code' | 'Cloud' | 'Database' | 'Zap' | 'Star' | 'Check'
  | 'Users' | 'Git' | 'RefreshCw' | 'Lightbulb' | 'MessageSquare'
  | 'Link' | 'Search' | 'Box'
  ;

export interface IconProps {
  name: LucideIconName;
  className?: string;
  size?: number | string;
}