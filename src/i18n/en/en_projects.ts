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
    }
  ],
  other: []
}

export default projects
