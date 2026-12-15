import React from 'react';
import {Composition, continueRender, delayRender} from 'remotion';
import {A1} from './A1';
import lines from './lines.json';
import inc from './incoterms_lines.json';
import {Incoterms} from './Incoterms';
import {loadFonts} from './theme';
import {StyleFrames} from './StyleFrames';
import {A00} from './A00';
import {A00c} from './A00c';
import a00ctl from './a00c_lines.json';
import {A01} from './A01';
import {KitSheet, KITSHEET_FRAMES} from './KitSheet';
import a01tl from './a01_lines.json';
import {C07} from './C07';
import c07tl from './c07_lines.json';
import a00 from './a00_lines.json';
import {S00} from './S00';
import {ThemeSample} from './ThemeSample';
import s00 from './s00_lines.json';

const h = delayRender('fonts');
loadFonts().then(() => continueRender(h)).catch(() => continueRender(h));

export const Root: React.FC = () => (
	<>
	<Composition id="ThemeSample" component={ThemeSample} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{theme: 'A'}} />
	<Composition id="A1" component={A1} durationInFrames={(lines as {durationInFrames: number}).durationInFrames} fps={30} width={1920} height={1080} />
	<Composition id="Incoterms" component={Incoterms} durationInFrames={(inc as {durationInFrames: number}).durationInFrames} fps={30} width={1920} height={1080} />
	<Composition id="A00" component={A00} durationInFrames={(a00 as {durationInFrames: number}).durationInFrames} fps={30} width={1920} height={1080} />
	<Composition id="C07" component={C07} durationInFrames={(c07tl as {durationInFrames: number}).durationInFrames} fps={30} width={1920} height={1080} />
	<Composition id="S00" component={S00} durationInFrames={(s00 as {durationInFrames: number}).durationInFrames} fps={30} width={1920} height={1080} />
	<Composition id="A00c" component={A00c} durationInFrames={(a00ctl as {durationInFrames: number}).durationInFrames} fps={30} width={1920} height={1080} />
	<Composition id="A01" component={A01} durationInFrames={(a01tl as {durationInFrames: number}).durationInFrames} fps={30} width={1920} height={1080} />
	<Composition id="KitSheet" component={KitSheet} durationInFrames={KITSHEET_FRAMES} fps={30} width={1920} height={1080} />
	<Composition id="StyleFrames" component={StyleFrames} durationInFrames={6} fps={30} width={1920} height={1080} />
	</>
);
