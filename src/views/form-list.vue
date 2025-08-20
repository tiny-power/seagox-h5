<template>
    <div class="tabbar_bottom" :style="{ 'min-height': clientHeight + 'px' }">
        <van-list v-model="loading" :finished="finished" @load="onLoad" style="padding-top: 15px; padding-bottom: 15px">
            <div class="card" v-for="(item, index) in tableData" :key="index" @click="handleItem(item)">
                <div
                    class="card-content"
                    v-for="(tableHeaderItem, tableHeaderIndex) in tableHeaderJson"
                    :key="tableHeaderIndex"
                >
                    <div
                        v-if="tableHeaderIndex == 0"
                        style="
                            padding: 10px;
                            border-top-left-radius: 12px;
                            border-top-right-radius: 12px;
                            border-bottom: 1px solid #ebedf0;
                            margin-left: 5px;
                            font-weight: bold;
                            font-size: 16px;
                        "
                    >
                        {{ tableHeaderItem.label }} : {{ item[tableHeaderItem.prop] }}
                    </div>
                    <div v-else style="margin: 15px">
                        {{ tableHeaderItem.label }} : {{ item[tableHeaderItem.prop] }}
                    </div>
                </div>
            </div>
        </van-list>
        <van-empty
            :style="{ height: clientHeight - 30 + 'px' }"
            description="暂无数据"
            v-if="!loading && tableData.length === 0"
        />
        <div class="plus"><van-icon name="plus" @click="handleAdd" /></div>
    </div>
</template>

<script>
import { Empty, Icon, List } from 'vant'
export default {
    components: {
        [Empty.name]: Empty,
        [Icon.name]: Icon,
        [List.name]: List
    },
    data() {
        return {
            pageNo: 0,
            pageSize: 20,
            tableData: [],
            tableHeaderJson: [],
            loading: false,
            finished: false,
            jsApi: { fields: {}, methods: {} }
        }
    },
    computed: {
        clientHeight() {
            return this.$store.state.clientHeight
        }
    },
    methods: {
        async queryListById() {
            const params = {
                id: this.$route.query.formId,
                pageNo: this.pageNo,
                pageSize: this.pageSize,
                search: '{}'
            }
            let res = await this.$axios.post('form/queryListById', params)
            if (res.data.code == 200) {
                this.loading = false
                this.finished = res.data.data.tableData.isLastPage
                let tableHeaderJson = res.data.data.options.tableColumn
                let tableHeaderMap = {}
                for (let i = 0; i < tableHeaderJson.length; i++) {
                    let tableHeader = tableHeaderJson[i]
                    let options = {}
                    if (tableHeader.options) {
                        let optionsJson = JSON.parse(tableHeader.options)
                        for (let j = 0; j < optionsJson.length; j++) {
                            options[optionsJson[j].code] = optionsJson[j].name
                        }
                    }
                    tableHeaderMap[tableHeader.prop] = {
                        label: tableHeader.label,
                        formatter: tableHeader.formatter,
                        options: options
                    }
                }
                let tableData = []
                for (let i = 0; i < res.data.data.tableData.list.length; i++) {
                    let detail = res.data.data.tableData.list[i]
                    let item = {
                        id: detail.id
                    }
                    for (let key in tableHeaderMap) {
                        if (tableHeaderMap[key].formatter) {
                            item[key] = tableHeaderMap[key].options[detail[key]]
                        } else {
                            item[key] = detail[key]
                        }
                    }
                    tableData.push(item)
                }
                this.tableData = this.tableData.concat(tableData)
                if (this.pageNo === 1) {
                    this.tableHeaderJson = res.data.data.options.tableColumn

                    this.jsApi = this.utils.resolveScript(res.data.data.options.javascript)
                    for (let key in this.jsApi.methods) {
                        this.utils.addFunc(this, key, this.jsApi.methods[key].params, this.jsApi.methods[key].body)
                    }
                    for (let key in this.jsApi.fields) {
                        this[key] = this.jsApi.fields[key]
                    }
                    this.execMounted()
                }
            }
        },
        execMounted() {
            if (this.jsApi.methods.hasOwnProperty('mounted')) {
                this.mounted()
            }
        },
        onLoad() {
            this.pageNo = this.pageNo + 1
            this.queryListById()
        },
        handleAdd() {
            this.$router.push({
                path: '/submitView',
                query: {
                    formId: this.$route.query.formId
                }
            })
        },
        handleItem(item) {
            if (this.jsApi.methods.hasOwnProperty('rowDblclick')) {
                this.rowDblclick(item)
            } else {
                this.$router.push({
                    path: '/formEdit',
                    query: {
                        id: item.id,
                        formId: this.$route.query.formId
                    }
                })
            }
        }
    }
}
</script>
<style scoped>
.tabbar_bottom {
    background: #f7f8fa;
}
.plus {
    position: fixed;
    right: 20px;
    bottom: 45px;
    width: 48px;
    height: 48px;
    border-radius: 48px;
    background-color: #4684ff;
    line-height: 48px;
    text-align: center;
    color: #fff;
    font-size: 20px;
}
.card {
    background-color: #fff;
    margin: 0px 10px 10px;
    font-size: 14px;
    border-radius: 12px;
    box-shadow: 0 8px 12px #ebedf0;
    padding-bottom: 5px;
}
.card-content {
    margin-top: 10px;
}
</style>
