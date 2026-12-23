// Experience, education, skills, and side builds shown on the home page.
// Every statement here comes from Henry's resume facts. Do not add numbers,
// names, or affiliations that he has not confirmed.

export interface ExperienceItem {
  role: string;
  org: string;
  detail?: string;
  period: string;
  points: { text: string; href?: string }[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'GT-STAR Fellow and Undergraduate Research Assistant',
    org: 'METTL, Georgia Tech',
    detail: 'Microelectronics and Emerging Technologies Thermal Laboratory, Prof. Yogendra Joshi',
    period: 'Sep 2026 to present',
    points: [
      { text: 'GT-STAR is a TSMC-sponsored research fellowship. One of 38 students selected.' },
      { text: 'Research area: liquid cooling for high-heat-flux electronics.' },
      {
        text: 'Model cold plate geometries in SOLIDWORKS on a 5-person team for the ITherm 2027 student design competition.',
        href: '/projects/itherm-2027/',
      },
      {
        text: "Presented a poster on an early spiral cold plate concept at Georgia Tech's Workshop on Energy Efficient Thermal Management at Chip Scale for Heterogeneous Integration (Nov 2026).",
      },
    ],
  },
  {
    role: 'Co-founder and Vice President',
    org: 'Orbital Initiative at Georgia Tech',
    period: 'Sep 2026 to present',
    points: [
      { text: 'First undergraduate satellite club at Georgia Tech. 18 members working toward a CubeSat in orbit.' },
      { text: 'Advised by Prof. Glenn Lightsey, director of the Space Systems Design Lab.' },
      {
        text: 'Started a weekly member-led talk series. Presented on spacecraft thermal control.',
        href: '/projects/cubesat-thermal/',
      },
      { text: 'Soldered a microsatellite for an upcoming high-altitude balloon flight.' },
      {
        text: 'Designed and 3D printed a satellite frame prototype in SOLIDWORKS. Modeled a 3U CubeSat frame with the team, with heat pipe thermal control planned for early 2027.',
      },
    ],
  },
  {
    role: 'Chemistry Teaching Assistant',
    org: 'Georgia State University',
    period: 'Aug 2025 to May 2026',
    points: [
      {
        text: 'As a first-year student, led weekly 3-hour Principles of Chemistry I labs of about 40 students per section, 3 sections over two semesters.',
      },
    ],
  },
  {
    role: 'Band President, Logistics Lead, and Fitness Program Founder',
    org: 'Cambridge High School Band',
    period: '2023 to 2025',
    points: [
      {
        text: 'Led an 18-person logistics crew for two seasons in a 112-member marching band that placed in the top half at Bands of America Grand Nationals (2024).',
      },
      { text: 'Founded and led an 80-member band fitness program.' },
    ],
  },
];

export const education = {
  school: 'Georgia Institute of Technology',
  degree: 'B.S. Mechanical Engineering',
  expected: 'Expected May 2029',
  transfer: 'Transferred from the Georgia State University Honors College.',
  honors: 'Faculty Honors, Fall 2026',
  affiliations: ['ASHRAE student member'],
  courses:
    'Statics, Differential Equations, MATLAB Programming, Engineering Graphics, Multivariable Calculus, Linear Algebra, Physics II, Python Programming',
  next: 'Thermodynamics, Dynamics, Numerical Methods, Creative Decisions and Design',
};

export const focus = {
  primary:
    'Thermal-fluids: electronics and data center liquid cooling, cold plates, high heat flux.',
  open: 'Also open to aerospace and defense, manufacturing, and HVAC work.',
};

// "used" says where each group was put to work, so the list is backed by a project.
export const skills: { group: string; items: string[]; used: { text: string; href: string }[] }[] = [
  {
    group: 'Thermal analysis',
    items: ['Heat transfer', 'Thermal resistance analysis', 'Pressure drop', 'Uncertainty analysis'],
    used: [{ text: 'Testbed baseline and uncertainty', href: '/projects/cold-plate-testbed/#baseline-test-straight-channels' }],
  },
  {
    group: 'Simulation',
    items: ['ANSYS Fluent', 'Conjugate heat transfer', 'COMSOL', 'OpenFOAM', 'Topology optimization'],
    used: [
      { text: 'Testbed Fluent model', href: '/projects/cold-plate-testbed/#cfd-model' },
      { text: 'ITherm cold plate', href: '/projects/itherm-2027/' },
    ],
  },
  {
    group: 'CAD and fabrication',
    items: [
      'SOLIDWORKS',
      'Fusion 360',
      'FDM 3D printing (Bambu P1S)',
      'Design for AM',
      'Tolerancing',
      'Gasket and sealing design',
      'Engineering drawings',
      'Soldering',
    ],
    used: [
      { text: 'Drone body and drawings', href: '/projects/tree-drone/' },
      { text: 'Snap-fit tolerances', href: '/projects/tank-model/#the-fit-that-needed-a-second-print' },
    ],
  },
  {
    group: 'Instrumentation',
    items: ['Arduino DAQ', 'Thermocouples', 'Flow and pressure sensors', 'Calibration', 'Leak testing'],
    used: [{ text: 'Testbed hardware', href: '/projects/cold-plate-testbed/#hardware' }],
  },
  {
    group: 'Programming',
    items: ['Python', 'MATLAB', 'Excel', 'Git and GitHub', 'Linux', 'AI coding agents (Claude Code, Devin)'],
    used: [{ text: 'Cold plate optimizer', href: '/projects/cold-plate-optimizer/' }],
  },
];

export const sideBuilds: { title: string; text: string; tag: string }[] = [
  {
    title: 'Dual RTX 3090 inference workstation',
    text: 'Local AI inference machine. Runs a 32B model at 8-bit with tensor parallelism across both cards.',
    tag: 'Personal build',
  },
  {
    title: 'Dossier and SantOSD apps',
    text: 'Two apps built with Claude: Dossier for gym tracking and SantOSD, a laptop on-screen display.',
    tag: 'Pending App Store release',
  },
];
