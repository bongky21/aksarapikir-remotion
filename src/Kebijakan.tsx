import React from 'react';
import {FbVideo} from './FbVideo';
import {CAPTIONS, SECTIONS} from './data-kebijakan';

export const Kebijakan: React.FC = () => {
  return (
    <FbVideo
      captions={CAPTIONS}
      sections={SECTIONS}
      audio="kb-voiceover.mp3"
      badge="KRITIK KEBIJAKAN"
    />
  );
};
