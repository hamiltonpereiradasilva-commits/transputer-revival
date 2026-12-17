export const terminalSlug = 'esp32-inmos-terminal';
export const terminalRepository = 'https://github.com/hamiltonpereiradasilva-commits/esp32-inmos-terminal';
export const terminalRelease = `${terminalRepository}/releases/tag/v0.1.0`;

export const terminalContent = {
  pt: {
    title: 'ESP32 INMOS Terminal',
    eyebrow: 'Validação física USB · v0.1.0',
    description: 'Terminal gráfico autônomo em desenvolvimento para redes INMOS Transputer, com ESP32-S3 como USB Host e VGA32 para vídeo e periféricos.',
    architecture: 'Arquitetura',
    diagramLabel: 'Fluxo da arquitetura e estado da interface física',
    diagram: [
      'Rede INMOS Transputer · integração futura',
      'Link INMOS nativo a 10 Mbit/s · PHY em desenvolvimento',
      'ESP32-S3 · comunicação USB OTG Host pela USB2',
      'Protocolo P1 · USB CDC ACM até a ponte WCH da VGA32',
      'VGA32 · monitor VGA, teclado e mouse PS/2',
    ],
    results: 'Validação de bancada',
    measured: 'Em 17 de dezembro de 2026, uma captura de 90 segundos registrou a sessão P1 bidirecional ativa. TX e RX avançaram 3.027 bytes cada. O worker terminou com 4.068 bytes de stack livre, zero pendências e zero erros de decodificação ou CRC.',
    local: 'Monitor VGA, interface FabGL, terminal ASCII, teclado e mouse PS/2 funcionaram localmente. A VGA32 estava alimentada externamente, com jumper USB-OTG aberto e conexão direta à USB2 do S3.',
    boundary: 'A captura começou com a sessão ativa. A proteção VBUS e a alimentação definitiva continuam em caracterização. O Mac é usado para desenvolvimento e diagnóstico.',
    next: 'Próximas etapas',
    pending: [
      'Capturar HELLO, CAPS e DIAG desde a inicialização e validar a reconexão física automática.',
      'Validar eventos remotos de teclado e mouse e investigar os indicadores fila=32 e perdas=115.',
      'Caracterizar o VBUS, implementar a PHY INMOS nativa e integrar o terminal a redes Transputer e ao Helios.',
    ],
    source: 'Repositório GitHub',
    release: 'Release v0.1.0',
    card: 'Terminal gráfico com VGA e PS/2 locais e P1 bidirecional validado em bancada por USB entre o ESP32‑S3 e a VGA32.',
  },
  en: {
    title: 'ESP32 INMOS Terminal',
    eyebrow: 'USB hardware validation · v0.1.0',
    description: 'An autonomous graphical terminal in development for INMOS Transputer networks, using an ESP32-S3 as USB host and a VGA32 for display and peripherals.',
    architecture: 'Architecture',
    diagramLabel: 'Architecture data path and physical interface status',
    diagram: [
      'INMOS Transputer network · future integration',
      'Native 10 Mbit/s INMOS link · PHY in development',
      'ESP32-S3 · USB OTG host over USB2',
      'P1 protocol · USB CDC ACM to the VGA32 WCH bridge',
      'VGA32 · VGA display, PS/2 keyboard and mouse',
    ],
    results: 'Bench validation',
    measured: 'On December 17, 2026, a 90-second capture recorded an active bidirectional P1 session. TX and RX each advanced by 3,027 bytes. The worker ended with 4,068 bytes of free stack, zero pending operations and zero decoder or CRC errors.',
    local: 'The VGA monitor, FabGL interface, ASCII terminal, PS/2 keyboard and mouse operated locally. The VGA32 used external power, with its USB-OTG jumper open and a direct connection to the S3 USB2 port.',
    boundary: 'Capture began after the session was active. VBUS protection and the final power arrangement still need characterization. The Mac is used for development and diagnostics.',
    next: 'Next steps',
    pending: [
      'Capture HELLO, CAPS and DIAG from startup and validate automatic physical reconnection.',
      'Validate remote keyboard and mouse events and investigate the queue=32 and loss=115 indicators.',
      'Characterize VBUS, implement the native INMOS PHY and integrate with Transputer networks and Helios.',
    ],
    source: 'GitHub repository',
    release: 'Release v0.1.0',
    card: 'Graphical terminal with local VGA and PS/2 and bench-validated bidirectional P1 over USB between the ESP32‑S3 and VGA32.',
  },
} as const;
