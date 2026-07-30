
export const AUTH_MODES = {
  LOGIN: 'login',
  REGISTER: 'register',
  FORGOT_PASSWORD: 'forgot_password',
  RESET_PASSWORD: 'reset_password'
};

export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  MODERATOR: 'moderator'
};

export const API_ENDPOINTS = {
  LOGIN: '/api/auth/login',
  REGISTER: '/api/auth/register',
  FORGOT_PASSWORD: '/api/auth/forgot-password',
  RESET_PASSWORD: '/api/auth/reset-password',
  VERIFY_EMAIL: '/api/auth/verify-email',
  REFRESH_TOKEN: '/api/auth/refresh',
  LOGOUT: '/api/auth/logout',
  USER_PROFILE: '/api/user/profile',
  NIMS: '/api/nims'
};

export const STORAGE_KEYS = {
  TOKEN: 'authToken',
  REFRESH_TOKEN: 'refreshToken',
  USER: 'user',
  REMEMBER_ME: 'rememberMe',
  LAST_LOGIN: 'lastLogin'
};

export const VALIDATION_RULES = {
  EMAIL: {
    REQUIRED: 'Email wajib diisi',
    INVALID: 'Format email tidak valid'
  },
  PASSWORD: {
    REQUIRED: 'Password wajib diisi',
    MIN_LENGTH: 'Password minimal 6 karakter',
    WEAK: 'Password terlalu lemah'
  },
  NAME: {
    REQUIRED: 'Nama wajib diisi',
    MIN_LENGTH: 'Nama minimal 2 karakter'
  },
  NIM: {
    REQUIRED: 'NIM wajib diisi',
    INVALID_FORMAT: 'Format NIM tidak valid',
    NOT_REGISTERED: 'NIM belum terdaftar dalam sistem',
    NOT_ACTIVE: 'NIM tidak aktif',
    ALREADY_EXISTS: 'NIM sudah terdaftar oleh user lain'
  },
  USERNAME: {
    REQUIRED: 'Username wajib diisi',
    MIN_LENGTH: 'Username minimal 3 karakter',
    INVALID_FORMAT: 'Username hanya boleh berisi huruf, angka, dan underscore',
    ALREADY_EXISTS: 'Username sudah digunakan'
  }
};

export const MESSAGES = {
  SUCCESS: {
    LOGIN: 'Login berhasil!',
    REGISTER: 'Registrasi berhasil!',
    LOGOUT: 'Logout berhasil!',
    PASSWORD_RESET: 'Password berhasil direset!',
    EMAIL_SENT: 'Email verifikasi telah dikirim!'
  },
  ERROR: {
    LOGIN_FAILED: 'Login gagal. Periksa NIM dan password Anda.',
    REGISTER_FAILED: 'Registrasi gagal. Silakan coba lagi.',
    NETWORK_ERROR: 'Terjadi kesalahan jaringan. Silakan coba lagi.',
    SERVER_ERROR: 'Terjadi kesalahan server. Silakan coba lagi.',
    INVALID_TOKEN: 'Token tidak valid atau sudah kedaluwarsa.',
    NIM_CHECK_FAILED: 'Gagal memverifikasi NIM. Silakan coba lagi.'
  }
};

export const REGEX_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{6,}$/,
  NIM: /^.+$/,
  NIM_NUMERIC: /^\d+$/,
  NIM_ALPHANUMERIC: /^[a-zA-Z0-9]+$/,
  USERNAME: /^[a-zA-Z0-9_]{3,}$/,
  PHONE: /^(\+62|62|0)8[1-9][0-9]{6,9}$/
};

export const LOADING_STATES = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error'
};

export const THEME_MODES = {
  LIGHT: 'light',
  DARK: 'dark',
  AUTO: 'auto'
};

export const DEFAULT_CONFIG = {
  ENABLE_NIM_VALIDATION: false,
  ENABLE_EMAIL_VERIFICATION: false,
  ENABLE_REMEMBER_ME: true,
  SESSION_TIMEOUT: 24 * 60 * 60 * 1000,
  REFRESH_TOKEN_THRESHOLD: 5 * 60 * 1000,
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_DURATION: 15 * 60 * 1000,
  NIM_MIN_LENGTH: 1,
  NIM_MAX_LENGTH: 20,
  USERNAME_MIN_LENGTH: 3,
  USERNAME_MAX_LENGTH: 30
};

export const SURAT_STATUS = {
  DIPROSES: 'diproses',
  DISETUJUI: 'disetujui',
  DITOLAK: 'ditolak'
};

export const API_MESSAGES = {
  SUCCESS: {
    LOGIN_SUCCESS: 'Login berhasil',
    LOGOUT_SUCCESS: 'Logout berhasil',
    USER_CREATED: 'User berhasil dibuat',
    CREATE: 'Data berhasil dibuat',
    UPDATE: 'Data berhasil diperbarui',
    DELETE: 'Data berhasil dihapus',
    FETCH: 'Data berhasil dimuat',
    APPROVE: 'Surat berhasil disetujui',
    REJECT: 'Surat berhasil ditolak',
    SUBMIT: 'Surat berhasil diajukan',
    UPLOAD: 'File berhasil diunggah'
  },
  ERROR: {
    LOGIN_FAILED: 'Login gagal',
    REGISTRATION_FAILED: 'Registrasi gagal',
    NIM_ALREADY_EXISTS: 'NIM sudah terdaftar oleh user lain',
    NIM_NOT_REGISTERED: 'NIM belum terdaftar dalam sistem',
    NIM_NOT_ACTIVE: 'NIM tidak aktif',
    USERNAME_EXISTS: 'Username sudah digunakan',
    INVALID_CREDENTIALS: 'NIM atau password salah',
    USER_NOT_FOUND: 'User tidak ditemukan',
    CREATE: 'Gagal membuat data',
    UPDATE: 'Gagal memperbarui data',
    DELETE: 'Gagal menghapus data',
    FETCH: 'Gagal memuat data',
    APPROVE: 'Gagal menyetujui surat',
    REJECT: 'Gagal menolak surat',
    SUBMIT: 'Gagal mengajukan surat',
    UPLOAD: 'Gagal mengunggah file',
    VALIDATION: 'Data tidak valid',
    PERMISSION: 'Akses ditolak',
    NOT_FOUND: 'Data tidak ditemukan'
  }
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Terjadi kesalahan jaringan. Periksa koneksi internet Anda.',
  SERVER_ERROR: 'Terjadi kesalahan server. Silakan coba lagi nanti.',
  TIMEOUT_ERROR: 'Permintaan timeout. Silakan coba lagi.',
  UNAUTHORIZED: 'Sesi Anda telah berakhir. Silakan login kembali.',
  FORBIDDEN: 'Anda tidak memiliki akses untuk melakukan tindakan ini.',
  NOT_FOUND: 'Data yang diminta tidak ditemukan.',
  VALIDATION_ERROR: 'Data yang dimasukkan tidak valid.',
  FILE_TOO_LARGE: 'Ukuran file terlalu besar.',
  INVALID_FILE_TYPE: 'Tipe file tidak didukung.',
  UPLOAD_FAILED: 'Gagal mengunggah file.',
  DOWNLOAD_FAILED: 'Gagal mengunduh file.',
  DUPLICATE_ERROR: 'Data sudah ada.',
  QUOTA_EXCEEDED: 'Batas maksimum telah tercapai.',
  RATE_LIMIT: 'Terlalu banyak permintaan. Silakan tunggu sebentar.',
  MAINTENANCE: 'Sistem sedang dalam pemeliharaan.',
  UNKNOWN_ERROR: 'Terjadi kesalahan yang tidak diketahui.'
};

export const SURAT_TYPES = {
  IZIN: 'izin',
  CUTI: 'cuti',
  SAKIT: 'sakit',
  TUGAS: 'tugas',
  PENELITIAN: 'penelitian',
  KEGIATAN: 'kegiatan',
  LAINNYA: 'lainnya'
};

export const PRIORITY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent'
};

export const ALLOWED_FILE_TYPES = {
  IMAGES: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
  DOCUMENTS: ['pdf', 'doc', 'docx', 'txt', 'rtf'],
  SPREADSHEETS: ['xls', 'xlsx', 'csv'],
  PRESENTATIONS: ['ppt', 'pptx'],
  ARCHIVES: ['zip', 'rar', '7z']
};

export const FILE_SIZE_LIMITS = {
  IMAGE: 5 * 1024 * 1024,
  DOCUMENT: 10 * 1024 * 1024,
  ARCHIVE: 50 * 1024 * 1024
};

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 25, 50, 100],
  MAX_PAGE_SIZE: 100
};

export const DATE_FORMATS = {
  DISPLAY: 'DD MMMM YYYY',
  INPUT: 'YYYY-MM-DD',
  DATETIME: 'DD MMMM YYYY HH:mm',
  TIME: 'HH:mm',
  API: 'YYYY-MM-DD HH:mm:ss'
};

export const STATUS_COLORS = {
  [SURAT_STATUS.DIPROSES]: 'yellow',
  [SURAT_STATUS.DISETUJUI]: 'green',
  [SURAT_STATUS.DITOLAK]: 'red'
};

export const STATUS_LABELS = {
  [SURAT_STATUS.DIPROSES]: 'Diproses',
  [SURAT_STATUS.DISETUJUI]: 'Disetujui',
  [SURAT_STATUS.DITOLAK]: 'Ditolak'
};

export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
};

export const MODAL_TYPES = {
  CONFIRM: 'confirm',
  ALERT: 'alert',
  FORM: 'form',
  VIEW: 'view'
};

export const NIM_VALIDATION = {

  validate: (nim) => {
    if (!nim || nim.trim().length === 0) {
      return { valid: false, message: VALIDATION_RULES.NIM.REQUIRED };
    }

    const trimmedNim = nim.trim();

    if (trimmedNim.length < DEFAULT_CONFIG.NIM_MIN_LENGTH) {
      return { valid: false, message: `NIM minimal ${DEFAULT_CONFIG.NIM_MIN_LENGTH} karakter` };
    }

    if (trimmedNim.length > DEFAULT_CONFIG.NIM_MAX_LENGTH) {
      return { valid: false, message: `NIM maksimal ${DEFAULT_CONFIG.NIM_MAX_LENGTH} karakter` };
    }

    return { valid: true, message: '' };
  },

  format: (nim) => {
    if (!nim) return '';
    return nim.toString().trim().replace(/\s+/g, ' ');
  },

  isNumeric: (nim) => {
    return /^\d+$/.test(nim);
  },

  isAlphanumeric: (nim) => {
    return /^[a-zA-Z0-9]+$/.test(nim);
  }
};