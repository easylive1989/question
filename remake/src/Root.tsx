import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
import tl from './timeline.json';
export const Root: React.FC = () => (
  <Composition id="Main" component={Main} durationInFrames={Math.round((tl as any).total * 30)} fps={30} width={1920} height={1080} />
);
