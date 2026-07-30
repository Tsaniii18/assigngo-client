
import { userApiClient } from '../../config/apiConfig';

export const nimApi = {

  checkNimStatus: async (nim) => {
    try {
      console.log('Checking NIM status:', nim);

      const response = await userApiClient.get('/api/nims');

      console.log('NIMs response:', response);

      if (response.data) {
        const allNims = response.data.nims || response.data.data || response.data || [];
        const nimData = allNims.find(n => n.nim === nim.toString().trim());

        return {
          success: true,
          isRegistered: !!nimData,
          isActive: nimData ? nimData.status : false,
          data: nimData,
          message: 'NIM status checked successfully'
        };
      } else {
        return {
          success: false,
          isRegistered: false,
          isActive: false,
          message: 'Failed to check NIM status'
        };
      }
    } catch (error) {
      console.error('Check NIM Status Error:', error);

      return {
        success: true,
        isRegistered: true,
        isActive: true,
        message: 'NIM check temporarily unavailable, proceeding with registration',
        error: error
      };
    }
  },

  getAllNims: async () => {
    try {
      console.log('Fetching all NIMs...');
      const response = await userApiClient.get('/api/nims');

      if (response.data) {
        return {
          success: true,
          data: response.data.nims || response.data.data || response.data || [],
          message: 'NIMs fetched successfully'
        };
      } else {
        return {
          success: false,
          data: [],
          message: 'No data received'
        };
      }
    } catch (error) {
      console.error('Get All NIMs API Error:', error);

      return {
        success: false,
        data: [],
        message: error.response?.data?.message || error.message || 'Failed to fetch NIMs',
        error: error
      };
    }
  },

  addNim: async (nim) => {
    try {
      console.log('Adding NIM:', nim);

      const payload = { nim: nim.toString().trim() };

      const response = await userApiClient.post('/api/nims', payload);

      if (response.data) {
        return {
          success: true,
          data: response.data,
          message: 'NIM added successfully'
        };
      } else {
        return {
          success: false,
          message: 'No response data'
        };
      }
    } catch (error) {
      console.error('Add NIM API Error:', error);

      return {
        success: false,
        message: error.response?.data?.message || error.message || 'Failed to add NIM',
        error: error
      };
    }
  },

  addMultipleNims: async (nims) => {
    try {
      console.log('Adding multiple NIMs:', nims);

      if (!Array.isArray(nims) || nims.length === 0) {
        return {
          success: false,
          message: 'Invalid NIMs data. Provide an array of NIMs'
        };
      }

      const cleanedNims = nims
        .map(nim => nim.toString().trim())
        .filter(nim => nim.length > 0);

      if (cleanedNims.length === 0) {
        return {
          success: false,
          message: 'No valid NIMs provided'
        };
      }

      const payload = { nims: cleanedNims };

      const response = await userApiClient.post('/api/nims/bulk', payload);

      if (response.data) {
        return {
          success: true,
          data: response.data,
          message: `${cleanedNims.length} NIMs added successfully`
        };
      } else {
        return {
          success: false,
          message: 'No response data'
        };
      }
    } catch (error) {
      console.error('Add Multiple NIMs API Error:', error);

      return {
        success: false,
        message: error.response?.data?.message || error.message || 'Failed to add NIMs',
        error: error
      };
    }
  },

  activateNim: async (nimId) => {
    try {
      console.log('Activating NIM:', nimId);

      const response = await userApiClient.put(`/api/nims/activate/${nimId}`);

      if (response.data) {
        return {
          success: true,
          data: response.data,
          message: 'NIM activated successfully'
        };
      } else {
        return {
          success: true,
          message: 'NIM activated successfully'
        };
      }
    } catch (error) {
      console.error('Activate NIM API Error:', error);

      return {
        success: false,
        message: error.response?.data?.message || error.message || 'Failed to activate NIM',
        error: error
      };
    }
  },

  deactivateNim: async (nimId) => {
    try {
      console.log('Deactivating NIM:', nimId);

      const response = await userApiClient.put(`/api/nims/deactivate/${nimId}`);

      if (response.data) {
        return {
          success: true,
          data: response.data,
          message: 'NIM deactivated successfully'
        };
      } else {
        return {
          success: true,
          message: 'NIM deactivated successfully'
        };
      }
    } catch (error) {
      console.error('Deactivate NIM API Error:', error);

      return {
        success: false,
        message: error.response?.data?.message || error.message || 'Failed to deactivate NIM',
        error: error
      };
    }
  },

  deleteNim: async (nimId) => {
    try {
      console.log('Deleting NIM:', nimId);

      const response = await userApiClient.delete(`/api/nims/${nimId}`);

      return {
        success: true,
        data: response.data,
        message: 'NIM deleted successfully'
      };
    } catch (error) {
      console.error('Delete NIM API Error:', error);

      return {
        success: false,
        message: error.response?.data?.message || error.message || 'Failed to delete NIM',
        error: error
      };
    }
  },

  updateNimStatus: async (nimId, status) => {
    try {
      console.log('Updating NIM status:', nimId, 'to:', status);

      const payload = { status: Boolean(status) };
      const response = await userApiClient.put(`/api/nims/${nimId}/status`, payload);

      if (response.data) {
        return {
          success: true,
          data: response.data,
          message: `NIM ${status ? 'activated' : 'deactivated'} successfully`
        };
      } else {
        return {
          success: true,
          message: `NIM ${status ? 'activated' : 'deactivated'} successfully`
        };
      }
    } catch (error) {
      console.error('Update NIM Status API Error:', error);

      return {
        success: false,
        message: error.response?.data?.message || error.message || 'Failed to update NIM status',
        error: error
      };
    }
  },

  searchNims: async (searchTerm) => {
    try {
      console.log('Searching NIMs with term:', searchTerm);

      const response = await userApiClient.get(`/api/nims/search?q=${encodeURIComponent(searchTerm)}`);

      if (response.data) {
        return {
          success: true,
          data: response.data.nims || response.data.data || response.data || [],
          message: 'NIMs search completed successfully'
        };
      } else {
        return {
          success: false,
          data: [],
          message: 'No search results found'
        };
      }
    } catch (error) {
      console.error('Search NIMs API Error:', error);

      return {
        success: false,
        data: [],
        message: error.response?.data?.message || error.message || 'Failed to search NIMs',
        error: error
      };
    }
  },

  validateNimFormat: (nim) => {
    const nimStr = nim.toString().trim();

    if (!nimStr) {
      return {
        isValid: false,
        message: 'NIM tidak boleh kosong'
      };
    }

    if (!/^\d+$/.test(nimStr)) {
      return {
        isValid: false,
        message: 'NIM hanya boleh berisi angka'
      };
    }

    if (nimStr.length > 15) {
      return {
        isValid: false,
        message: 'NIM maksimal 15 digit'
      };
    }

    return {
      isValid: true,
      message: 'Format NIM valid'
    };
  },

  importNimsFromFile: async (fileContent) => {
    try {
      console.log('Importing NIMs from file...');

      let nims = [];

      const lines = fileContent.split(/[\r\n]+/)
        .map(line => line.trim())
        .filter(line => line.length > 0);

      for (const line of lines) {

        if (line.includes(',')) {
          const parts = line.split(',').map(part => part.trim());
          nims.push(...parts.filter(part => part.length > 0));
        } else {

          nims.push(line);
        }
      }

      const uniqueNims = [...new Set(nims)];
      const validNims = [];
      const invalidNims = [];

      for (const nim of uniqueNims) {
        const validation = nimApi.validateNimFormat(nim);
        if (validation.isValid) {
          validNims.push(nim);
        } else {
          invalidNims.push({ nim, error: validation.message });
        }
      }

      if (validNims.length === 0) {
        return {
          success: false,
          message: 'Tidak ada NIM valid ditemukan dalam file',
          invalidNims
        };
      }

      const importResult = await nimApi.addMultipleNims(validNims);

      return {
        success: importResult.success,
        data: importResult.data,
        message: `${validNims.length} NIM berhasil diimpor${invalidNims.length > 0 ? `, ${invalidNims.length} NIM tidak valid diabaikan` : ''}`,
        validCount: validNims.length,
        invalidCount: invalidNims.length,
        invalidNims: invalidNims.length > 0 ? invalidNims : undefined
      };

    } catch (error) {
      console.error('Import NIMs from File Error:', error);

      return {
        success: false,
        message: 'Gagal mengimpor NIM dari file',
        error: error
      };
    }
  }
};