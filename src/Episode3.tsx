import React from 'react';
import {FbVideo} from './FbVideo';
import {CAPTIONS, SECTIONS} from './data-episode3';

export const Episode3: React.FC = () => {
  return (
    <FbVideo
      captions={CAPTIONS}
      sections={SECTIONS}
      audio="ep3-voiceover.mp3"
      badge="SENI BERPIKIR JERNIH"
    />
  );
};
