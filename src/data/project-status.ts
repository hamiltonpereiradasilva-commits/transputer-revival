import { terminalContent, terminalSlug } from './esp32-inmos-terminal';

export type ProjectStatus = 'PASS_BUILD' | 'PASS_HW' | 'IN_TEST' | 'PLANNED';
export const statusLabel: Record<ProjectStatus, string> = {
  PASS_BUILD: 'Build validated', PASS_HW: 'Hardware validated', IN_TEST: 'In test', PLANNED: 'Planned'
};
export const projects = [
  { slug: 't425-sim', name: 'T425-SIM', status: 'IN_TEST' as ProjectStatus, summary: 'Experimental work around a documented T425 execution path.' },
  { slug: 't425-visual-debugger', name: 'T425 Visual Debugger', status: 'PLANNED' as ProjectStatus, summary: 'An animated educational debugger for T425 microcycles, datapath and trace evidence (V0.1 in development).' },
  { slug: 'linkusb', name: 'LINKUSB', status: 'PASS_HW' as ProjectStatus, summary: 'A two-link RP2040 physical-link bring-up, measured in small steps.' },
  { slug: 'ttg3', name: 'TTG3', status: 'PLANNED' as ProjectStatus, summary: 'A future bridge for repeatable transputer experiments.' },
  { slug: 'rspy', name: 'RSPY', status: 'PLANNED' as ProjectStatus, summary: 'A future inspection and tooling project.' }
];

export const projectsPtEn = [
  { slug: terminalSlug, name: terminalContent.en.title, status: 'PASS_HW' as ProjectStatus, summary: terminalContent.en.card },
  ...projects,
];
