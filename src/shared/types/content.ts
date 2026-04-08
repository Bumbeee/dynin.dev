import type { Language } from './common';

export type ContentNamespace = 
  | 'nav' | 'hero' | 'stats' | 'skills' | 'experience' 
  | 'projects' | 'contact' | 'admin';

export type ContentKey<T extends ContentNamespace> = 
  T extends 'nav' ? 'home' | 'skills' | 'experience' | 'projects' | 'contact' | 'contactBtn' | 'admin' :
  T extends 'hero' ? 'badge' | 'greeting' | 'description' | 'discussProject' | 'downloadCV' | 'inProgress' | 'learningGolang' :
  T extends 'stats' ? 'yearsInIT' | 'projects' | 'clients' :
  T extends 'skills' ? 'title' | 'subtitle' | 'learning' | 'general' | 'generalDesc' | 'filterBySkill' | 'allProjects' | 'softSkills' :
  T extends 'experience' ? 'title' | 'subtitle' | 'now' | 'learningGolang' | 'selfLearning' | 'golangDesc' | 'seniorDev' | 'seniorDesc' | 'developer' | 'developerDesc' :
  T extends 'projects' ? 'title' | 'subtitle' | 'addProject' | 'addProjectTitle' | 'projectName' | 'projectNamePlaceholder' | 'description' | 'descriptionPlaceholder' | 'technologies' | 'technologiesPlaceholder' | 'githubUrl' | 'githubUrlPlaceholder' | 'addBtn' | 'noProjects' | 'addFirstProject' | 'viewOnGithub' | 'moreDetails' | 'duration' | 'team' | 'status' :
  T extends 'contact' ? 'title' | 'subtitle' | 'contactsTitle' | 'contactsDesc' :
  T extends 'admin' ? 
    | 'title' | 'password' | 'login' | 'logout'
    | 'addProject' | 'editProject' | 'deleteProject' | 'manageProjects'
    | 'manageSkills' | 'manageExperience' | 'manageGeneralSkills'
    | 'addSkill' | 'editSkill' | 'deleteSkill'
    | 'addExperience' | 'editExperience' | 'deleteExperience'
    | 'skillName' | 'skillLevel' | 'category' | 'name'
    | 'save' | 'cancel' | 'reset' | 'period' | 'position' | 'company'
    | 'descriptionLabel' | 'currentlyLearning' | 'order'
    | 'addProjectDescription' | 'editProjectDescription'
    | 'addSkillDescription' | 'editSkillDescription'
    | 'addExperienceDescription' | 'editExperienceDescription'
  : never;

export interface ContentEntry {
  id: string;
  namespace: ContentNamespace;
  key: string;
  lang: Language;
  value: string;
  description?: string;
  context?: string;
  updatedAt?: string;
}

export type ContentMap<T extends ContentNamespace> = Record<ContentKey<T>, string>;