import React from 'react';
import {
  Castle,
  Compass,
  Crown,
  Flame,
  Shield,
  Sparkles,
  Swords,
  Users,
} from 'lucide-react';
import type { ContentType, RouletteId } from '../../types/domain';

interface ContentTypeIconProps {
  type: ContentType;
  size?: number;
}

export const ContentTypeIcon: React.FC<ContentTypeIconProps> = ({ type, size = 14 }) => {
  switch (type) {
    case 'dungeon':
      return <Castle size={size} aria-hidden="true" style={{ flexShrink: 0 }} />;
    case 'trial':
      return <Flame size={size} aria-hidden="true" style={{ flexShrink: 0 }} />;
    case 'normal-raid':
      return <Shield size={size} aria-hidden="true" style={{ flexShrink: 0 }} />;
    case 'savage-raid':
      return <Swords size={size} aria-hidden="true" style={{ flexShrink: 0 }} />;
    case 'alliance-raid':
      return <Users size={size} aria-hidden="true" style={{ flexShrink: 0 }} />;
    case 'ultimate-raid':
      return <Crown size={size} aria-hidden="true" style={{ flexShrink: 0 }} />;
  }
};

interface RouletteIconProps {
  rouletteId: RouletteId;
  size?: number;
}

export const RouletteIcon: React.FC<RouletteIconProps> = ({ rouletteId, size = 15 }) => {
  switch (rouletteId) {
    case 'leveling':
      return <Castle size={size} aria-hidden="true" style={{ flexShrink: 0 }} />;
    case 'high-level-dungeons':
      return <Sparkles size={size} aria-hidden="true" style={{ flexShrink: 0 }} />;
    case 'main-scenario':
      return <Compass size={size} aria-hidden="true" style={{ flexShrink: 0 }} />;
    case 'trials':
      return <Flame size={size} aria-hidden="true" style={{ flexShrink: 0 }} />;
    case 'normal-raids':
      return <Shield size={size} aria-hidden="true" style={{ flexShrink: 0 }} />;
    case 'alliance-raids':
      return <Users size={size} aria-hidden="true" style={{ flexShrink: 0 }} />;
  }
};
