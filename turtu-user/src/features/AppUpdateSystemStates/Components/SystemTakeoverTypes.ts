import React from 'react';

export type SystemStateMode = 'soft' | 'force' | 'maint' | 'suspended' | 'region' | 'server' | 'clock' | 'osold';

export type StateConfig = {
  bgGradient: readonly [string, string, ...string[]];
  Illu: React.ComponentType;
  headline: React.ReactNode;
  sub: React.ReactNode;
  chip: { text: React.ReactNode; type: 'default' | 'warn'; dot: boolean };
  brandStrip: boolean;
  body: React.ReactNode;
};
