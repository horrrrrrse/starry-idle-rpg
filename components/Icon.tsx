import React from 'react';
import * as LucideIcons from 'lucide-react';

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

const Icon: React.FC<IconProps> = ({ name, size = 24, className = '' }) => {
  // @ts-ignore
  const LucideIcon = LucideIcons[name] || LucideIcons[name.replace(' ', '')] || LucideIcons.CircleHelp;
  
  if (!LucideIcon) {
    console.warn(`Icon not found: ${name}`);
    return null;
  }
  
  return <LucideIcon size={size} className={className} />;
};

export default Icon;