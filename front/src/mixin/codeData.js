import store from '@/store'

export default {
    data() {
        return{
            code: store.state.user.code
        }
    }
}