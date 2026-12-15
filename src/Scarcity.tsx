import React from 'react';
import {FbVideo} from './FbVideo';
import {CAPTIONS, SECTIONS} from './data-scarcity';

export const Scarcity: React.FC = () => {
  return (
    <FbVideo
      captions={CAPTIONS}
      sections={SECTIONS}
      audio="sc-voiceover.mp3"
      badge="SCARCITY"
    />
  );
};
