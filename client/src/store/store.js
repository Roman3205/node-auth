import {createStore} from 'vuex'
import AuthService from '../services/auth-service'

let store = createStore({
    state: {
        user: {},
        isAuth: false
    },

    mutations: {
        setAuth(state, data) {
            state.isAuth = data
        },

        setUser(state, data) {
            state.user = data
        }
    },

    actions: {
        async login({commit}, email, password) {
            try {
                console.log(email, password);
                let response = await AuthService.login(email, password)
                localStorage.setItem('token', response.data.accessToken)
                commit('setAuth', true)
                commit('setUser', response.data.user)
            } catch (error) {
                console.log(error.response?.data?.message);
            }
        },

        async registration({commit}, {email, password}) {
            try {
                let response = await AuthService.registration(email, password)
                localStorage.setItem('token', response.data.accessToken)
                commit('setAuth', true)
                commit('setUser', response.data.user)
            } catch (error) {
                console.log(error.response?.data?.message);
            }
        },

        async logout({commit}) {
            try {
                await AuthService.logout()
                localStorage.removeItem('token')
                commit('setAuth', false)
                commit('setUser', {})
            } catch (error) {
                console.log(error.response?.data?.message);
            }
        }
    }
})

export default store