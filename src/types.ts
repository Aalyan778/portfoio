export interface ServiceInfo {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  tags: string[];
  details: {
    process: string[];
    outcomes: string[];
    technicalStack: string[];
  };
}

export type AppSection = 'hero' | 'chamber' | 'services' | 'contact' | 'ending';

export interface AppState {
  section: AppSection;
  scrollProgress: number; // 0 to 1 inside current section
  virtualScrollY: number; // Overall virtual scroll value
  activeServiceIndex: number | null; // Selected service (0-8)
  isMuted: boolean;
  isTransitioning: boolean;
}
