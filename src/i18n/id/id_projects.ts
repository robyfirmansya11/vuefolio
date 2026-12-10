import type { Projects } from '@/types'

const projects: Projects = {
  title: 'Proyek',
  source: 'GitHub',
  website: 'Buka website',
  main: [
    {
      name: 'Infrastruktur Jaringan MikroTik',
      techstack: ['MikroTik', 'RouterOS', 'Infrastruktur jaringan'],
      image: 'https://mikrotik.com/logo/library/logo/SVG/MT_Black.svg',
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
      image: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Windows_Server_logo.svg',
      description:
        'Administrasi Windows Server dengan Active Directory, IIS, dan file sharing. Pengalaman pendukung mencakup NAS, backup data dan database, serta disaster recovery di Google Cloud Platform.',
      src: '',
      url: ''
    },
    {
      name: 'TrueNAS — File Sharing & Backup',
      techstack: ['TrueNAS', 'NAS', 'File sharing', 'Backup'],
      image: 'https://www.truenas.com/wp-content/uploads/2026/02/truenas-logo-full-color-rgb.png',
      description:
        'Pengalaman pengelolaan storage/NAS berbasis TrueNAS untuk file sharing dan backup. Detail perangkat dan implementasi dapat dilengkapi sesuai cakupan proyek.',
      src: '',
      url: ''
    },
    {
      name: 'IN-SYS — PT Bumi Morowali Utama',
      techstack: ['PHP', 'Dart', 'Laravel', 'MySQL', 'Flutter'],
      image: 'https://insys.bumimorowaliutama.com/Logo_InSys.png',
      description:
        'Pengembangan internal system IN-SYS untuk PT Bumi Morowali Utama menggunakan PHP dan Laravel, dengan MySQL sebagai basis data serta Flutter (Dart) untuk aplikasi. Buka portal; akses fitur dapat memerlukan akun perusahaan.',
      src: '',
      url: 'https://insys.bumimorowaliutama.com/'
    }
  ],
  other: []
}

export default projects
