
import {
  Home,
  FileText,
  Plus,
  User,
  Settings,
  Users,
  CheckSquare,
  BarChart3,
  Shield,
  Mail,
  Hash,
  Database,
  UserCheck,
  PlusCircle,
  Edit,
  Trash2
} from 'lucide-react';

export const userMenuItems = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: Home,
    description: 'Halaman utama dan ringkasan'
  },
  {
    label: 'Surat Saya',
    path: '/surat',
    icon: FileText,
    badge: null,
    description: 'Daftar semua surat yang saya buat'
  },
  {
    label: 'Buat Surat Baru',
    path: '/surat/create',
    icon: Plus,
    description: 'Membuat surat tugas baru'
  },
  {
    label: 'Profile',
    path: '/profile',
    icon: User,
    description: 'Pengaturan profil pengguna'
  },
  {
    label: 'Pengaturan',
    path: '/settings',
    icon: Settings,
    description: 'Pengaturan aplikasi'
  }
];

export const adminMenuItems = [
  {
    label: 'Dashboard Admin',
    path: '/admin/dashboard',
    icon: Home,
    description: 'Dashboard administratif'
  },
  {
    label: 'Kelola User',
    path: '/admin/users',
    icon: Users,
    badge: null,
    description: 'Manajemen pengguna sistem'
  },
  {
    label: 'Kelola NIM',
    path: '/admin/nim-management',
    icon: Hash,
    badge: null,
    description: 'Manajemen database NIM mahasiswa'
  },
  {
    label: 'Kelola Surat',
    path: '/admin/surat',
    icon: Mail,
    badge: null,
    description: 'Manajemen semua surat dalam sistem'
  },
  {
    label: 'Persetujuan Surat',
    path: '/admin/approval',
    icon: CheckSquare,
    badge: null,
    description: 'Approve atau tolak surat masuk'
  },
  {
    label: 'Statistik & Laporan',
    path: '/admin/reports',
    icon: BarChart3,
    description: 'Laporan dan analisis sistem'
  },
  {
    label: 'Pengaturan Sistem',
    path: '/admin/settings',
    icon: Settings,
    description: 'Konfigurasi sistem global'
  }
];

export const nimManagementSubItems = [
  {
    label: 'Daftar NIM',
    path: '/admin/nim-management',
    icon: Database,
    description: 'Lihat semua NIM terdaftar'
  },
  {
    label: 'Tambah NIM',
    path: '/admin/nim-management/add',
    icon: PlusCircle,
    description: 'Tambah NIM baru'
  },
  {
    label: 'Import NIM',
    path: '/admin/nim-management/import',
    icon: Plus,
    description: 'Import NIM dari file'
  },
  {
    label: 'Validasi NIM',
    path: '/admin/nim-management/validate',
    icon: UserCheck,
    description: 'Validasi status NIM'
  }
];

export const quickActionItems = {
  user: [
    {
      label: 'Buat Surat Baru',
      path: '/surat/create',
      icon: PlusCircle,
      color: 'blue',
      description: 'Membuat surat tugas baru'
    },
    {
      label: 'Lihat Surat Saya',
      path: '/surat',
      icon: FileText,
      color: 'green',
      description: 'Lihat semua surat saya'
    },
    {
      label: 'Update Profile',
      path: '/profile',
      icon: User,
      color: 'purple',
      description: 'Perbarui informasi profil'
    }
  ],
  admin: [
    {
      label: 'Kelola User',
      path: '/admin/users',
      icon: Users,
      color: 'blue',
      description: 'Manajemen pengguna'
    },
    {
      label: 'Kelola NIM',
      path: '/admin/nim-management',
      icon: Hash,
      color: 'green',
      description: 'Manajemen NIM mahasiswa'
    },
    {
      label: 'Persetujuan Surat',
      path: '/admin/approval',
      icon: CheckSquare,
      color: 'yellow',
      description: 'Review surat masuk'
    },
    {
      label: 'Lihat Laporan',
      path: '/admin/reports',
      icon: BarChart3,
      color: 'purple',
      description: 'Statistik dan laporan'
    }
  ]
};

export const breadcrumbConfig = {
  '/dashboard': [{ label: 'Dashboard', path: '/dashboard' }],
  '/profile': [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Profile', path: '/profile' }
  ],
  '/surat': [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Surat Saya', path: '/surat' }
  ],
  '/surat/create': [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Surat Saya', path: '/surat' },
    { label: 'Buat Surat Baru', path: '/surat/create' }
  ],
  '/admin/dashboard': [{ label: 'Dashboard Admin', path: '/admin/dashboard' }],
  '/admin/users': [
    { label: 'Dashboard Admin', path: '/admin/dashboard' },
    { label: 'Kelola User', path: '/admin/users' }
  ],
  '/admin/nim-management': [
    { label: 'Dashboard Admin', path: '/admin/dashboard' },
    { label: 'Kelola NIM', path: '/admin/nim-management' }
  ],
  '/admin/nim-management/add': [
    { label: 'Dashboard Admin', path: '/admin/dashboard' },
    { label: 'Kelola NIM', path: '/admin/nim-management' },
    { label: 'Tambah NIM', path: '/admin/nim-management/add' }
  ],
  '/admin/surat': [
    { label: 'Dashboard Admin', path: '/admin/dashboard' },
    { label: 'Kelola Surat', path: '/admin/surat' }
  ],
  '/admin/approval': [
    { label: 'Dashboard Admin', path: '/admin/dashboard' },
    { label: 'Persetujuan Surat', path: '/admin/approval' }
  ],
  '/admin/reports': [
    { label: 'Dashboard Admin', path: '/admin/dashboard' },
    { label: 'Statistik & Laporan', path: '/admin/reports' }
  ],
  '/admin/settings': [
    { label: 'Dashboard Admin', path: '/admin/dashboard' },
    { label: 'Pengaturan Sistem', path: '/admin/settings' }
  ]
};

export const getMenuItems = (isAdmin) => {
  return isAdmin ? adminMenuItems : userMenuItems;
};

export const getQuickActions = (isAdmin) => {
  return isAdmin ? quickActionItems.admin : quickActionItems.user;
};

export const getBreadcrumbs = (path) => {
  return breadcrumbConfig[path] || [{ label: 'Dashboard', path: '/dashboard' }];
};

export const findMenuItemByPath = (path, isAdmin = false) => {
  const menuItems = getMenuItems(isAdmin);
  return menuItems.find(item => item.path === path);
};

export const requiresAdminAccess = (path) => {
  return path.startsWith('/admin/');
};

export const getMenuItemWithBadge = (item, badgeCount) => {
  return {
    ...item,
    badge: badgeCount > 0 ? badgeCount : null
  };
};

export const navigationHelpers = {
  isActive: (currentPath, itemPath) => {
    if (itemPath === '/dashboard' || itemPath === '/admin/dashboard') {
      return currentPath === itemPath;
    }
    return currentPath.startsWith(itemPath);
  },

  getDefaultPath: (isAdmin) => {
    return isAdmin ? '/admin/dashboard' : '/dashboard';
  },

  getMenuItemIcon: (iconName) => {
    const icons = {
      Home,
      FileText,
      Plus,
      User,
      Settings,
      Users,
      CheckSquare,
      BarChart3,
      Shield,
      Mail,
      Hash,
      Database,
      UserCheck,
      PlusCircle,
      Edit,
      Trash2
    };

    return icons[iconName] || Home;
  }
};

const menuConfig = {
  userMenuItems,
  adminMenuItems,
  nimManagementSubItems,
  quickActionItems,
  breadcrumbConfig,
  getMenuItems,
  getQuickActions,
  getBreadcrumbs,
  findMenuItemByPath,
  requiresAdminAccess,
  getMenuItemWithBadge,
  navigationHelpers
};

export default menuConfig;
