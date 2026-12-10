import type { Projects } from '@/types'

const projects: Projects = {
  title: 'Projects',
  source: 'GitHub',
  website: 'Visit website',
  main: [
    {
      name: 'MikroTik Network Infrastructure',
      techstack: ['MikroTik', 'RouterOS', 'Network infrastructure'],
      image: 'https://mikrotik.com/logo/library/logo/SVG/MT_Black.svg',
      description:
        'Experience using MikroTik devices for network administration. Topology, configuration details, and outcomes can be added to match the project scope.',
      src: '',
      url: ''
    },
    {
      name: 'Windows Server & Infrastructure Services',
      techstack: [
        'Windows Server 2016/2022',
        'Active Directory',
        'IIS',
        'File Sharing',
        'NAS',
        'Backup & Disaster Recovery'
      ],
      image: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Windows_Server_logo.svg',
      description:
        'Windows Server administration with Active Directory, IIS, and file sharing. Supporting experience includes NAS, data and database backups, and disaster recovery on Google Cloud Platform.',
      src: '',
      url: ''
    },
    {
      name: 'TrueNAS — File Sharing & Backup',
      techstack: ['TrueNAS', 'NAS', 'File sharing', 'Backup'],
      image: 'https://www.truenas.com/wp-content/uploads/2026/02/truenas-logo-full-color-rgb.png',
      description:
        'Experience managing TrueNAS-based storage/NAS for file sharing and backups. Device details and implementation can be expanded to match the project scope.',
      src: '',
      url: ''
    },
    {
      name: 'IN-SYS — PT Bumi Morowali Utama',
      techstack: ['PHP', 'Dart', 'Laravel', 'MySQL', 'Flutter'],
      image: 'https://insys.bumimorowaliutama.com/Logo_InSys.png',
      description:
        'Internal system development for PT Bumi Morowali Utama using PHP and Laravel, with MySQL as the database and Flutter (Dart) for the application. Visit the portal; some features may require a company account.',
      src: '',
      url: 'https://insys.bumimorowaliutama.com/'
    },
    {
      name: 'IT Support & Hardware Maintenance',
      techstack: [
        'Cable crimping',
        'Server management',
        'Windows & software installation',
        'PC assembly',
        'RAM / SSD upgrades',
        'Laptop LCD replacement',
        'Printer / copier / scanner troubleshooting'
      ],
      image: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Windows_Server_logo.svg',
      description:
        'Hands-on device and infrastructure support, including cable crimping, server management, Windows and software installation, RAM upgrades, PC assembly, SSD upgrades, laptop LCD replacement, and troubleshooting printers, photocopiers, and scanners.',
      src: '',
      url: ''
    },
    {
      name: 'Graphic Design & Video Editing',
      techstack: ['Adobe Photoshop', 'CorelDRAW', 'Video editing', 'Canva'],
      logos: [
        { name: 'Adobe Photoshop', src: 'https://cdn.simpleicons.org/adobephotoshop/31A8FF' },
        { name: 'CorelDRAW', src: 'https://cdn.simpleicons.org/coreldraw/000000' },
        { name: 'Canva', src: 'https://cdn.simpleicons.org/canva/00C4CC' }
      ],
      description:
        'Create graphic design and visual assets, edit images, and produce video edits using Adobe Photoshop, CorelDRAW, and Canva.',
      src: '',
      url: ''
    }
  ],
  other: []
}

export default projects
