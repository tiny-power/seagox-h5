<template>
    <div class="notice-body">
        <div class="title">{{ notice.title }}</div>
        <div class="notice-html" v-html="notice.innerHtml"></div>
    </div>
</template>

<script>
import { Image } from 'vant'
export default {
    components: {
        [Image.name]: Image
    },
    data() {
        return {
            notice: {}
        }
    },
    created() {
        this.getdetail()
    },
    methods: {
        getdetail() {
            this.$axios.get('/notice/queryShowById/' + this.$route.query.id).then(res => {
                if (res.data.code == 200) {
                    this.notice = res.data.data
                }
            })
        }
    }
}
</script>

<style scoped>
.notice-body {
    background: #fff;
    min-height: 100vh;
    padding: 17px;
}
.title {
    font-size: 17px;
    font-weight: bold;
    color: #101a33;
    line-height: 28px;
}
.other :last-child {
    font-size: 13px;
    color: #6e748b;
    line-height: 20px;
}
.notice-html {
    margin-top: 20px;
}
.notice-html >>> img {
    max-width: 100%;
}
</style>
