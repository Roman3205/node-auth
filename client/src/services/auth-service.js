import api from '../http/index'

export default class AuthService {
    static async login(email, password) {
        return api.post('/api/login', {email, password}).then()
    }

    static async registration(email, password) {
        return api.post('/api/registration', {email, password})
    }

    static async logout() {
        return api.post('/login')
    }
}