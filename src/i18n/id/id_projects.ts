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
