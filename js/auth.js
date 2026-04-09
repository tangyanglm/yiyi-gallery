
const AuthService = {
    TOKEN_KEY: 'admin_token',
    EXPIRES_KEY: 'admin_expires',
    
    async login(password) {
        const result = await ApiService.login(password);
        
        if (result.success) {
            localStorage.setItem(this.TOKEN_KEY, result.token);
            localStorage.setItem(this.EXPIRES_KEY, result.expiresAt);
        }
        
        return result;
    },
    
    async verify() {
        const token = this.getToken();
        if (!token) return false;
        
        const expires = localStorage.getItem(this.EXPIRES_KEY);
        if (expires && Date.now() > parseInt(expires)) {
            this.logout();
            return false;
        }
        
        try {
            const result = await ApiService.verify();
            return result.valid;
        } catch (error) {
            console.error('验证登录状态失败:', error);
            // 如果API调用失败，检查localStorage中是否存在token和expiresAt，如果存在且未过期，就认为登录状态有效
            if (token && expires && Date.now() <= parseInt(expires)) {
                return true;
            }
            return false;
        }
    },
    
    async logout() {
        try {
            await ApiService.logout();
        } catch (e) {}
        
        localStorage.removeItem(this.TOKEN_KEY);
        localStorage.removeItem(this.EXPIRES_KEY);
    },
    
    getToken() {
        return localStorage.getItem(this.TOKEN_KEY);
    },
    
    async changePassword(oldPassword, newPassword) {
        const token = this.getToken();
        if (!token) return { error: '未授权' };
        
        const result = await ApiService.changePassword(oldPassword, newPassword);
        return result;
    },
    
    requireAuth() {
        if (!this.getToken()) {
            window.location.href = 'login.html';
            return false;
        }
        return true;
    },
    
    async checkAuthAndRedirect() {
        const isValid = await this.verify();
        if (!isValid) {
            window.location.href = 'login.html';
            return false;
        }
        return true;
    }
};
