'use client';

import { GameStateProvider } from './GameState';
import { Hud, LoadCurtain } from './Hud';
import Reticle from './Reticle';

export default function Shell({ children }) {
  return (
    <GameStateProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Hud />
      <Reticle />
      <LoadCurtain />
      {children}
    </GameStateProvider>
  );
}
