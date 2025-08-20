<template>
    <div class="tabbar_bottom" :style="{ height: offsetTop + 'px' }">
        <div class="banner"></div>
        <div class="feature">
            <div class="feature_name" @click="todo" :style="todoNum !== 0 ? 'margin-top: 20px' : ''">
                <img src="@/assets/home/not-do.png" class="feature_icon" />
                <span class="feature_name_span">待办事项</span>
                <div
                    v-if="todoNum !== 0"
                    style="
                        background-color: red;
                        width: 20px;
                        height: 20px;
                        color: white;
                        position: relative;
                        left: 20px;
                        top: -75px;
                        text-align: center;
                        line-height: 20px;
                        font-size: 15px;
                        border-radius: 50%;
                    "
                >
                    {{ todoNum }}
                </div>
            </div>
            <div class="feature_name" @click="done">
                <img src="@/assets/home/done.png" class="feature_icon" />
                <span class="feature_name_span">已办事项</span>
            </div>
            <div class="feature_name" @click="self">
                <img src="@/assets/home/launch.png" class="feature_icon" />
                <span class="feature_name_span">我发起的</span>
            </div>
            <div class="feature_name" @click="copy">
                <img src="@/assets/home/copy.png" class="feature_icon" />
                <span class="feature_name_span">抄送我的</span>
            </div>
        </div>
        <!-- <div class="top-notice-box">
            <img :src="require('@/assets/home/notice.png')" />
            <div class="notice-scroll-box">
                <van-swipe class="my-swipe" :autoplay="3000" vertical indicator-color="transparent">
                    <van-swipe-item v-for="(item, index) in noticeList" :key="index" @click="gotodetail(item)">{{
                        item.title
                    }}</van-swipe-item>
                </van-swipe>
            </div>
        </div> -->
        <div class="section" :style="{ 'max-height': offsetTop - 300 + 'px' }" v-for="item in items" :key="item.id">
            <div class="section-title">{{ item.name }}</div>
            <div class="section-content">
                <div class="section-block" v-for="child in item.children" :key="child.id" @click="handleItem(child)">
                    <i
                        :class="child.icon"
                        :style="{
                            background: child.color || '#4684ff',
                            'border-radius': '12px',
                            color: '#fff',
                            'font-size': '24px',
                            width: '48px',
                            height: '48px',
                            display: 'flex',
                            'align-items': 'center',
                            'justify-content': 'center'
                        }"
                    ></i>
                    <span class="section-block-name">{{ child.name }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { List, Toast, Icon, Swipe, SwipeItem, Image } from 'vant'
export default {
    components: {
        [List.name]: List,
        [Toast.name]: Toast,
        [Icon.name]: Icon,
        [Swipe.name]: Swipe,
        [SwipeItem.name]: SwipeItem,
        [Image.name]: Image
    },
    data() {
        return {
            items: [],
            noticeList: [],
            todoNum: 0
        }
    },
    computed: {
        offsetTop() {
            return this.$store.state.offsetTop
        }
    },
    created() {
        this.onLoad()
        // this.getnotice()
        // this.todoCount()
    },
    methods: {
        async onLoad() {
            var params = {
                classify: 2
            }
            const res = await this.$axios.get('menu/queryUserMenu', { params })
            if (res.data.code == 200) {
                let items = res.data.data
                let colors = [
                    'linear-gradient(180deg, #2a6cf9, #61a3ff)',
                    'linear-gradient(180deg, #ff6e65, #ff5a42)',
                    'linear-gradient(180deg, #40de61, #00be5a)',
                    'linear-gradient(180deg, #ff9200, #ffb450)',
                    'linear-gradient(180deg, #00b7db, #00dfd2)'
                ]
                for (let i = 0; i < items.length; i++) {
                    let item = items[i]
                    let children = item.children
                    for (let j = 0; j < children.length; j++) {
                        let child = children[j]
                        child.color = colors[(j + 1) % 5]
                    }
                }
                this.items = items
            }
        },
        todo() {
            this.$router.push('/todo')
        },
        done() {
            this.$router.push('/done')
        },
        self() {
            this.$router.push('/self')
        },
        copy() {
            this.$router.push('/copy')
        },
        handleItem(item) {
            if (item.type === 1) {
                // 表单列表
                this.$router.push({
                    path: '/formList',
                    query: {
                        formId: item.path
                    }
                })
            } else if (item.type === 3) {
                // 新增页面
                this.$router.push({
                    path: '/submitView',
                    query: {
                        formId: item.path
                    }
                })
            } else if (item.type === 4) {
                // 菜单页面
            } else if (item.type === 6) {
                // 仪表板
            }
        },
        getnotice() {
            let params = {}
            this.$axios.get('/notice/queryByList', { params }).then(res => {
                if (res.data.code == 200) {
                    this.noticeList = res.data.data
                }
            })
        },
        gotodetail(item) {
            //公告已读
            const params = {
                id: item.id
            }
            this.$axios.post('message/update', params).then(res => {
                if (res.data.code == 200) {
                    this.$router.push('/richText?id=' + item.businessKey)
                }
            })
        },
        todoCount() {
            this.$axios.get('/flow/queryTodoItemCount').then(res => {
                if (res.data.code == 200) {
                    this.todoNum = res.data.data
                }
            })
        }
    }
}
</script>

<style scoped>
.tabbar_bottom {
    padding-bottom: 45px;
    background: #f2f3f7;
    overflow: auto;
}
.banner {
    height: 201px;
    background: url('../assets/home/banner.png') no-repeat;
    background-size: 100%;
}
.feature {
    background: #fff;
    height: 98px;
    display: flex;
    justify-content: space-around;
    border-radius: 10px;
    margin: -28px 15px 15px 15px;
    box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.14);
}
.feature_icon {
    width: 40px;
    height: 40px;
}
.feature_name {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}
.feature_name_span {
    margin-top: 8px;
    font-size: 14px;
    color: #333;
}
.notice {
    background: #fff;
    border-radius: 10px;
    margin: 15px;
    padding: 22.5px 15px;
    box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.14);
    display: flex;
    align-items: center;
}
.notice-text {
    color: #333;
    font-size: 18px;
    font-weight: bold;
}
.notice-aux-text {
    color: #2c6cfc;
    font-size: 18px;
    font-weight: bold;
}
.notice-title {
    width: 228px;
    margin-left: 10px;
    color: #454957;
    font-size: 14px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    -o-text-overflow: ellipsis;
}
.section {
    background: #fff;
    border-radius: 10px;
    margin: 15px;
    box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.14);
    padding-top: 5px;
    padding-bottom: 10px;
    overflow: auto;
}
.section-title {
    margin-left: 15px;
    margin-top: 5px;
    font-size: 16px;
    color: #999;
}
.section-content {
    display: flex;
    flex-wrap: wrap;
    padding-bottom: 10px;
}
.section-block {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin-top: 15px;
}
.section-block-name {
    margin-top: 6px;
    font-size: 14px;
    color: #333;
    width: 86.25px;
    text-align: center;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    word-break: break-all;
}
.top-notice-box {
    background: #ffffff;
    box-shadow: 0px 1px 6px 0px rgba(153, 153, 153, 0.1);
    border-radius: 5px;
    margin: 10px 16px 0 16px;
    display: flex;
    justify-content: flex-start;
    align-content: center;
    padding: 17px 13px;
}
.top-notice-box img {
    height: 15px;
    width: 67px;
    margin-right: 8px;
}
.notice-scroll-box {
    width: calc(100% - 75px);
    height: 15px;
    overflow: hidden;
}
.my-swipe .van-swipe-item {
    height: 15px;
    font-size: 15px;
    line-height: 1;
    color: #454957;
    width: 345px;
    text-overflow: ellipsis;
    overflow: hidden;
    word-break: unset;
}
</style>
