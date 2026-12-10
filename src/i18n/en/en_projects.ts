import type { Projects } from '@/types'

const projects: Projects = {
  title: 'Projects',
  source: 'GitHub',
  website: 'Visit website',
  main: [
    {
      name: 'MikroTik Network Infrastructure',
      techstack: ['MikroTik', 'RouterOS', 'Network infrastructure'],
      image: 'mikrotik-network.svg',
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
      image: 'windows-server.svg',
      description:
        'Windows Server administration with Active Directory, IIS, and file sharing. Supporting experience includes NAS, data and database backups, and disaster recovery on Google Cloud Platform.',
      src: '',
      url: ''
    },
    {
      name: 'TrueNAS — File Sharing & Backup',
      techstack: ['TrueNAS', 'NAS', 'File sharing', 'Backup'],
      image: 'truenas-storage.svg',
      description:
        'Experience managing TrueNAS-based storage/NAS for file sharing and backups. Device details and implementation can be expanded to match the project scope.',
      src: '',
      url: ''
    },
    {
      name: 'IN-SYS — PT Bumi Morowali Utama',
      techstack: ['Web application', 'Internal systems'],
      image: 'insys-dashboard.svg',
      description:
        'IN-SYS portal on the PT Bumi Morowali Utama domain. Visit the site to view the application; some features may require a company account.',
      src: '',
      url: 'https://insys.bumimorowaliutama.com/'
    }
  ],
  other: []
}

export default projects
