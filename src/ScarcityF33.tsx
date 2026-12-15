import React from 'react';
import {FbVideo} from './FbVideo';
import {CAPTIONS, SECTIONS} from './data-scarcity-f33';

export const ScarcityF33: React.FC = () => {
  return (
    <FbVideo
      captions={CAPTIONS}
      sections={SECTIONS}
      audio="sc-voiceover-f33.mp3"
      badge="SCARCITY"
    />
  );
};
