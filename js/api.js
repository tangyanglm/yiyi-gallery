const ApiService = {
    API_BASE: 'http://127.0.0.1:8787/api',
    
    // 通用请求方法
    async request(endpoint, options = {}) {
        const url = `${this.API_BASE}${endpoint}`;
        
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json'
            }
        };
        
        // 如果有token，自动添加到请求头
        const token = localStorage.getItem('admin_token');
        if (token) {
            defaultOptions.headers['Authorization'] = `Bearer ${token}`;
        }
        
        const mergedOptions = {
            ...defaultOptions,
            ...options,
            headers: {
                ...defaultOptions.headers,
                ...options.headers
            }
        };
        
        try {
            console.log('请求URL:', url);
            console.log('请求头:', mergedOptions.headers);  
            const response = await fetch(url, mergedOptions);
            return await response.json();
        } catch (error) {
            console.error('API请求失败:', error);
            throw error;
        }
    },
    
    // GET请求
    async get(endpoint, params = {}) {
        const queryString = Object.keys(params)
            .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
            .join('&');
        
        const url = queryString ? `${endpoint}?${queryString}` : endpoint;
        return this.request(url, { method: 'GET' });
    },
    
    // POST请求
    async post(endpoint, data = {}) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },
    
    // PUT请求
    async put(endpoint, data = {}) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },
    
    // DELETE请求
    async delete(endpoint, data = {}) {
        return this.request(endpoint, {
            method: 'DELETE',
            body: JSON.stringify(data)
        });
    },
    
    async uploadImage(file, data) {
        const formData = new FormData();
        
        // 添加封面文件
        if (file) {
            formData.append('file', file);
        }
        
        // 添加页面文件（如果有）
        if (data.pageFiles && Array.isArray(data.pageFiles)) {
            data.pageFiles.forEach(pageFile => {
                formData.append('file', pageFile);
            });
        }
        
        formData.append('title', data.title || '');
        formData.append('description', data.description || '');
        formData.append('tags', JSON.stringify(data.tags || []));
        formData.append('type', data.type || 'artwork');
        if (data.pages) {
            formData.append('pages', JSON.stringify(data.pages));
        }

        const url = `${this.API_BASE}/upload`;
        const response = await fetch(url, {
            method: 'POST',
            body: formData
        });
        return response.json();
    },

    async getImages(type = 'all', { tag = '', search = '' } = {}) {
        return this.get('/list', { type, tag, search });
    },

    async incrementView(id) {
        return this.post('/view', { id });
    },

    async deleteImage(id) {
        return this.post('/delete', { id });
    },

    async updateImage(id, data) {
        return this.post('/update', { id, ...data });
    },
    
    // 新增方法：获取标签
    async getTags(type = 'all') {
        return this.get('/tags', { type });
    },
    
    // 新增方法：添加标签
    async addTag(type, tag) {
        return this.post('/tags', { action: 'add', type, tag });
    },
    
    // 新增方法：删除标签
    async deleteTag(type, tag) {
        return this.post('/tags', { action: 'delete', type, tag });
    },
    
    // 新增方法：更新标签
    async updateTags(type, tags) {
        return this.post('/tags', { action: 'update', type, tag: { id: 'all', tags } });
    },
    
    // 新增方法：登录
    async login(password) {
        return this.post('/auth', { action: 'login', password });
    },
    
    // 新增方法：验证登录状态
    async verify() {
        return this.post('/auth', { action: 'verify' });
    },
    
    // 新增方法：登出
    async logout() {
        return this.post('/auth', { action: 'logout' });
    },
    
    // 新增方法：修改密码
    async changePassword(oldPassword, newPassword) {
        return this.post('/auth', { action: 'change-password', oldPassword, newPassword });
    }
};