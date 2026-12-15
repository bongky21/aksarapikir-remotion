import React from 'react';
import {FbVideo} from './FbVideo';
import {CAPTIONS, SECTIONS} from './data-kebijakan-f33';

export const KebijakanF33: React.FC = () => {
  return (
    <FbVideo
      captions={CAPTIONS}
      sections={SECTIONS}
      audio="kb-voiceover-f33.mp3"
      badge="KRITIK KEBIJAKAN"
    />
  );
};
