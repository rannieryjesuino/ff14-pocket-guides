import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { PersonalStateProvider } from '../../state/PersonalStateContext';
import { MechanicDiagram } from './MechanicDiagram';
import type { DiagramDefinition } from '../../types/domain';

describe('MechanicDiagram playback & tiers', () => {
  it('renders static template diagrams without playback controls', () => {
    const staticDef: DiagramDefinition = {
      mode: 'template',
      templateId: 'gaze-look-away',
      altText: 'Look away from gaze',
    };

    render(
      <PersonalStateProvider>
        <MechanicDiagram diagram={staticDef} />
      </PersonalStateProvider>,
    );

    expect(screen.getByRole('img', { name: 'Look away from gaze' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /pause/i })).not.toBeInTheDocument();
  });

  it('auto-loops dynamic diagrams and pauses on step inspection', () => {
    const dynamicDef: DiagramDefinition = {
      mode: 'template',
      templateId: 'point-blank-out',
      altText: 'Move out of point blank AoE',
    };

    render(
      <PersonalStateProvider>
        <MechanicDiagram diagram={dynamicDef} />
      </PersonalStateProvider>,
    );

    expect(screen.getByText(/Step 1 of 2/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /next step/i }));
    expect(screen.getByText(/Step 2 of 2/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();
  });

  it('highlights selected role tokens and attenuates other roles without removing them', () => {
    const dynamicDef: DiagramDefinition = {
      mode: 'template',
      templateId: 'point-blank-out',
      altText: 'Move out of point blank AoE',
    };

    const { container } = render(
      <PersonalStateProvider>
        <MechanicDiagram diagram={dynamicDef} roleFocus="tank" />
      </PersonalStateProvider>,
    );

    const tankTokens = container.querySelectorAll('[data-role-kind="tank"]');
    const healerTokens = container.querySelectorAll('[data-role-kind="healer"]');
    const dpsTokens = container.querySelectorAll('[data-role-kind="dps"]');

    expect(tankTokens.length).toBeGreaterThan(0);
    expect(healerTokens.length).toBeGreaterThan(0);
    expect(dpsTokens.length).toBeGreaterThan(0);

    expect(tankTokens[0]).toHaveAttribute('data-role-selected', 'true');
    expect(healerTokens[0]).toHaveAttribute('data-role-attenuated', 'true');
    expect(dpsTokens[0]).toHaveAttribute('data-role-attenuated', 'true');
  });

  it('renders custom escape-hatch diagrams cleanly with role highlighting', () => {
    const customDef: DiagramDefinition = {
      mode: 'custom',
      customId: 'p1s-intemperance',
      altText: 'P1S Intemperance custom 3x3 diagram',
      config: { strategy: 'tank-flex' },
    };

    const { container } = render(
      <PersonalStateProvider>
        <MechanicDiagram diagram={customDef} roleFocus="healer" />
      </PersonalStateProvider>,
    );

    expect(
      screen.getByRole('img', { name: 'P1S Intemperance custom 3x3 diagram' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Step 1 of 3/i)).toBeInTheDocument();
    const healerTokens = container.querySelectorAll('[data-role-kind="healer"][data-role-selected="true"]');
    expect(healerTokens.length).toBe(2);
  });
});
