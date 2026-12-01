import React from 'react';
import { Composition } from 'remotion';
import { VID013YapayTU } from './shorts/VID_013_YapayTU';
import { VID015YapayTU } from './shorts/VID_015_YapayTU';
import { VID015Comic, VID015FamilyUI, VID015KineticType } from './shorts/VID_015_Options';
import { DURATION as DURATION_013 } from './shorts/beats_013';
import { DURATION as DURATION_015 } from './shorts/beats_015';
export const Root: React.FC = () => <>
  <Composition id="VID-013-YapayTU" component={VID013YapayTU} durationInFrames={DURATION_013} fps={30} width={1080} height={1920} />
  <Composition id="VID-015-YapayTU" component={VID015YapayTU} durationInFrames={DURATION_015} fps={30} width={1080} height={1920} />
  <Composition id="VID-015-Comic" component={VID015Comic} durationInFrames={DURATION_015} fps={30} width={1080} height={1920} />
  <Composition id="VID-015-KineticType" component={VID015KineticType} durationInFrames={DURATION_015} fps={30} width={1080} height={1920} />
  <Composition id="VID-015-FamilyUI" component={VID015FamilyUI} durationInFrames={DURATION_015} fps={30} width={1080} height={1920} />
</>;
