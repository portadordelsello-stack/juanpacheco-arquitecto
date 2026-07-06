export interface TechNode {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'left' | 'right' | 'center';
  delay: number;
}
