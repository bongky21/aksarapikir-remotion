import React from 'react';
import {FbVideo} from './FbVideo';
import {CAPTIONS, SECTIONS} from './data-socialproof-f33';

export const SocialProofF33: React.FC = () => {
  return (
    <FbVideo
      captions={CAPTIONS}
      sections={SECTIONS}
      audio="sp-voiceover-f33.mp3"
      badge="SENI BERPIKIR JERNIH"
    />
  );
};
