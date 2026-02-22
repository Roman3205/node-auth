<template>
    <div>
        <form action="">
            <input type="email" placeholder="Email" v-model="email">
            <input type="text" placeholder="Пароль" v-model="password">
            <button @click.prevent="login(email, password)">Логин</button>
            <button @click.prevent="registration(email, password)">Регистрация</button>
        </form>
    </div>
</template>

<script>
import { reactive, toRefs } from 'vue'
import { mapActions } from 'vuex'

export default {
    methods: {
        ...mapActions({
            login: 'login',
            registration: 'registration'
        }),
    },
    setup () {
        const state = reactive({
            email: '',
            password: ''
        })

        return {
            ...toRefs(state),
        }
    }
}
</script>

<style lang="scss" scoped>

</style>