import type { Projects } from '@/types'

const projects: Projects = {
  title: 'Proyek',
  source: 'GitHub',
  website: 'Buka website',
  main: [
    {
      name: 'Infrastruktur Jaringan MikroTik',
      techstack: ['MikroTik', 'RouterOS', 'Infrastruktur jaringan'],
      image: 'mikrotik-network.svg',
      description:
        'Pengalaman menggunakan perangkat MikroTik untuk pengelolaan jaringan. Rincian topologi, konfigurasi, dan hasil dapat ditambahkan sesuai cakupan proyek.',
      src: '',
      url: ''
    },
    {
      name: 'Windows Server & Layanan Infrastruktur',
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
        'Administrasi Windows Server dengan Active Directory, IIS, dan file sharing. Pengalaman pendukung mencakup NAS, backup data dan database, serta disaster recovery di Google Cloud Platform.',
      src: '',
      url: ''
    },
    {
      name: 'TrueNAS — File Sharing & Backup',
      techstack: ['TrueNAS', 'NAS', 'File sharing', 'Backup'],
      image: 'truenas-storage.svg',
      description:
        'Pengalaman pengelolaan storage/NAS berbasis TrueNAS untuk file sharing dan backup. Detail perangkat dan implementasi dapat dilengkapi sesuai cakupan proyek.',
      src: '',
      url: ''
    },
    {
      name: 'IN-SYS — PT Bumi Morowali Utama',
      techstack: ['Web application', 'Internal systems'],
      image: 'insys-dashboard.svg',
      description:
        'Portal IN-SYS pada domain PT Bumi Morowali Utama. Buka situs untuk melihat aplikasinya; akses fitur dapat memerlukan akun perusahaan.',
      src: '',
      url: 'https://insys.bumimorowaliutama.com/'
    }
  ],
  other: []
}

export default projects
