
import React from 'react';
import { Hero } from './Hero';
import { Features } from './Features';
import { HowItWorks } from './HowItWorks';
import { TargetUsers } from './TargetUsers';
import { InstallGuide } from './InstallGuide';
import { CTA } from './CTA';
import { LandingPageSchema, AppViewSchema } from '../cms/content';

interface LandingViewProps {
  content: LandingPageSchema;
  appContent: AppViewSchema;
}

export const LandingView: React.FC<LandingViewProps> = ({ content, appContent }) => {
  return (
    <>
      {content.hero.visible && <Hero content={content.hero} appContent={appContent} />}
      {content.features.visible && <Features content={content.features} />}
      {content.howItWorks.visible && <HowItWorks content={content.howItWorks} />}
      {content.audience.visible && <TargetUsers content={content.audience} />}
      {content.installGuide.visible && <InstallGuide content={content.installGuide} logoBadge={content.hero.badge} />}
      {content.cta.visible && <CTA content={content.cta} />}
    </>
  );
};