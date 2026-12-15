import React from 'react';
import {FbVideo} from './FbVideo';
import {CAPTIONS, SECTIONS} from './data-socialproof';

export const SocialProof: React.FC = () => {
  return (
    <FbVideo
      captions={CAPTIONS}
      sections={SECTIONS}
      audio="sp-voiceover.mp3"
      badge="SENI BERPIKIR JERNIH"
    />
  );
};
