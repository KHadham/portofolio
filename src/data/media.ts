export interface MediaDeliverable {
  id: string;
  label: string;
  filename: string;
  driveFileId: string;
  thumbnail: string;
  driveViewUrl: string;
}

export interface MediaProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  driveFolderUrl: string;
  tags: string[];
  deliverables: MediaDeliverable[];
}

export const MEDIA_PROJECTS: MediaProjectItem[] = [
  {
    id: 'spam-bogor',
    title: 'SPAM BOGOR - Sistem Manajemen Pengelolaan air minum berbasis digital',
    category: 'Launch Film & Testimonials · Digital Water Management',
    summary:
      'End-to-end launch video, main program film, and official stakeholder testimonials produced for SPAM Bogor — Sistem Manajemen Pengelolaan Air Minum Berbasis Digital.',
    driveFolderUrl:
      'https://drive.google.com/drive/folders/1s98tUy0bczLsh3FauJG1zMbCl5WEJleN?usp=drive_link',
    tags: [
      'Launch Video',
      'Client Testimonials',
      'Video Production',
      'Post-Production',
      'Google Drive',
    ],
    deliverables: [
      {
        id: 'spam-bogor-edited',
        label: 'SPAM Bogor — Edited Launch Cut',
        filename: 'SPAM_BOGOR_EDITED.mp4',
        driveFileId: '1Ie92awyDkkx--F4gEr7ezoomg8RyPoGv',
        thumbnail: 'spam-bogor/spam-bogor-edited.jpg',
        driveViewUrl: 'https://drive.google.com/file/d/1Ie92awyDkkx--F4gEr7ezoomg8RyPoGv/view',
      },
      {
        id: 'film-am-2024',
        label: 'Main Program Film (2024)',
        filename: 'FILM AM 2024.mp4',
        driveFileId: '1GZIgladop4Wwsvgj8rndhF8cP-KscnVH',
        thumbnail: 'spam-bogor/film-am-2024.jpg',
        driveViewUrl: 'https://drive.google.com/file/d/1GZIgladop4Wwsvgj8rndhF8cP-KscnVH/view',
      },
      {
        id: 'rev-testimoni-pa-kabid',
        label: 'Stakeholder Testimonial — Kabid',
        filename: 'REV TESTIMONI PA KABID.mp4',
        driveFileId: '1UViGYT-Psnp9v_QhW9_Zfe5YskWOtWy9',
        thumbnail: 'spam-bogor/rev-testimoni-pa-kabid.jpg',
        driveViewUrl: 'https://drive.google.com/file/d/1UViGYT-Psnp9v_QhW9_Zfe5YskWOtWy9/view',
      },
      {
        id: 'video-edit-final',
        label: 'Final Edit Cut',
        filename: 'video edit final.mp4',
        driveFileId: '1AKUWWPyLEaETDWw-2CLYSh7uclH2rg0W',
        thumbnail: 'spam-bogor/video-edit-final.jpg',
        driveViewUrl: 'https://drive.google.com/file/d/1AKUWWPyLEaETDWw-2CLYSh7uclH2rg0W/view',
      },
      {
        id: 'video-v1-final',
        label: 'Launch Cut v1 Final',
        filename: 'video  v1_final.mp4',
        driveFileId: '1CoVH4at5dJelybwHfeEveG9VcOLo0wHV',
        thumbnail: 'spam-bogor/video-v1-final.jpg',
        driveViewUrl: 'https://drive.google.com/file/d/1CoVH4at5dJelybwHfeEveG9VcOLo0wHV/view',
      },
      {
        id: 'spam-bogor-master',
        label: 'SPAM Bogor — Master Cut',
        filename: 'SPAM_BOGOR.mp4',
        driveFileId: '1-x61QoJjDSHNke1LhvIv9Zs_IWBTt7UC',
        thumbnail: 'spam-bogor/spam-bogor.jpg',
        driveViewUrl: 'https://drive.google.com/file/d/1-x61QoJjDSHNke1LhvIv9Zs_IWBTt7UC/view',
      },
    ],
  },
];
