import React from 'react';
import {FbVideo} from './FbVideo';
import {CAPTIONS, SECTIONS} from './data-episode3-f33';

export const Episode3F33: React.FC = () => {
  return (
    <FbVideo
      captions={CAPTIONS}
      sections={SECTIONS}
      audio="ep3-voiceover-f33.mp3"
      badge="SENI BERPIKIR JERNIH"
    />
  );
};
