<template>
    <div :style="{ height: clientHeight + 'px' }">
        <div v-if="!selectFlowFlag">
            <div style="position: fixed; top: 0; width: 100%; background: #fff">
                <div class="serachView">
                    <input v-model="account" placeholder="请输入人员名称" />
                    <div class="serachBtn" @click="serach">搜索</div>
                </div>
                <div style="height: 11px; background: #f2f3f7"></div>
            </div>
            <div style="padding: 0 15px 100px 15px; margin-top: 73px">
                <div v-for="(item, index) in list" class="itemView" @click="selectOne(item)">
                    <div class="itemText">{{ item.name }}</div>
                    <div style="float: right">
                        <img v-if="!approverOptionalList.includes(item.id)" src="@/assets/icon/no_select.png" class="itemSelect" />
                        <img v-if="approverOptionalList.includes(item.id)" src="@/assets/icon/select.png" class="itemSelect" />
                    </div>
                </div>
            </div>
        </div>
        <div v-else>
            <van-checkbox-group v-model="selectFlows">
                <van-cell-group>
                    <van-cell
                        v-for="(item, index) in list"
                        clickable
                        :key="item.id"
                        :title="item.label"
                        @click="showUserData(index)"
                    >
                        <van-checkbox :name="item" ref="checkboxes" @click="toggle(index)" slot="right-icon" />
                    </van-cell>
                </van-cell-group>
            </van-checkbox-group>
            <div>
                <div style="padding: 0 15px 100px 15px;">
                    <div v-for="(item, index) in userOptions" class="itemView" @click="selectTwo(item)">
                        <div class="itemText">{{ item.name }}</div>
                        <div style="float: right">
                            <img v-if="!flowOptionalListUserIds.includes(item.id)" src="@/assets/icon/no_select.png" class="itemSelect" />
                            <img v-if="flowOptionalListUserIds.includes(item.id)" src="@/assets/icon/select.png" class="itemSelect" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="bottom-btn-view">
            <div class="submit-btn" @click="submit">确定</div>
        </div>
    </div>
</template>

<script>
import { Toast, Form, Field, Checkbox, CheckboxGroup, Cell, CellGroup } from 'vant'
export default {
    components: {
        [Toast.name]: Toast,
        [Form.name]: Form,
        [Field.name]: Field,
        [Checkbox.name]: Checkbox,
        [CheckboxGroup.name]: CheckboxGroup,
        [Cell.name]: Cell,
        [CellGroup.name]: CellGroup,
    },
    data() {
        return {
            account: '',
            list: [],
            userOptions: [],
            approverOptionalList: [],
            message: '',
            selectFlowFlag: false,
            selectFlows: [],
            idFlag: '',
            flowOptionalList: [],
            flowOptionalListUserIds: [],
            updateFlag: false
        }
    },
    computed: {
        clientHeight() {
            return this.$store.state.clientHeight
        }
    },
    created() {
        this.initDta()
    },
    methods: {
        initDta(){
            let message = this.$route.query.message
            this.message = message
            if (this.$route.query.code === '10009'){
                this.selectFlowFlag = true
                this.list = JSON.parse(message)
            }
            if (this.$route.query.code === '10004'){
                this.list = JSON.parse(message).userOptions
            }
            if (this.$route.query.type && this.$route.query.type === 'update'){
                this.updateFlag = true
            }
        },
        serach() {
            if (this.account && this.account.trim().length > 0){
                this.list = this.list.filter(item => item.name.includes(this.account))
            }else {
                this.list = JSON.parse(this.message).userOptions
            }
        },
        selectOne(user) {
            if (this.approverOptionalList.includes(user.id)){
                this.approverOptionalList = this.approverOptionalList.filter(id => id !== user.id)
            }else {
                this.approverOptionalList.push(user.id)
            }
        },
        selectTwo(user) {
            if (this.flowOptionalListUserIds.includes(user.id)){
                this.flowOptionalListUserIds = this.flowOptionalListUserIds.filter(id => id !== user.id)
            }else {
                this.flowOptionalListUserIds.push(user.id)
            }
            this.flowOptionalList.forEach(item => {
                if (item.id === this.idFlag){
                    item.userIds = this.flowOptionalListUserIds
                }
            })
        },
        submit() {
            let params = JSON.parse(this.$route.query.params)
            if (this.selectFlowFlag){
                if (this.flowOptionalList && this.flowOptionalList.length > 0){
                    for (let i = 0; i < this.flowOptionalList.length; i++) {
                        if (this.flowOptionalList[i].id === 'end' && this.flowOptionalList.length > 1){
                            this.$toast('已勾选结束流程，请取消其他流程的勾选！')
                            return;
                        }
                        if (this.flowOptionalList[i].id !== 'end' && this.flowOptionalList[i].approverType === 6 && (!this.flowOptionalList[i].userIds || this.flowOptionalList[i].userIds.length <= 0)){
                            this.$toast(this.flowOptionalList[i].label + ',未选择审批人')
                            return;
                        }
                    }
                    params['flowOptionalList'] = JSON.stringify(this.flowOptionalList)
                } else {
                    this.$toast("请选择审批节点")
                    return
                }
            }else {
                if (this.approverOptionalList && this.approverOptionalList.length > 0){
                    params['approverOptionalList'] = this.approverOptionalList.toString()
                } else {
                    this.$toast("请选择审批人")
                    return
                }
            }
            if (this.updateFlag){
                this.$axios.post('jellyForm/updateCustom', params).then(res => {
                    if (res.data.code == 200) {
                        this.$toast('已同意')
                        this.$router.go(-1)
                    } else {
                        this.$toast({
                            message: res.data.message,
                            icon: 'info-o'
                        })
                    }
                })
            }else {
                this.$axios.post('jellyForm/insertCustom', params).then(res => {
                    if (res.data.code == 200) {
                        this.$toast("提交成功")
                        this.$router.go(-2)
                    } else {
                        this.$toast({
                            message: res.data.message,
                            icon: 'info-o'
                        })
                    }
                })
            }
        },
        back(){
            this.$router.go(-1)
        },
        toggle(index) {
            let flag = false
            for (let i = 0; i < this.flowOptionalList.length; i++) {
                if (this.flowOptionalList[i].id === this.list[index].id){
                    flag = true
                    break
                }
            }
            if (!flag){
                this.flowOptionalList.push(this.list[index])
            }else {
                this.flowOptionalList = this.flowOptionalList.filter(item => item.id !== this.list[index].id)
            }
        },
        showUserData(index){
            this.idFlag = this.list[index].id
            this.flowOptionalListUserIds = this.list[index].userIds ? this.list[index].userIds : []
            this.userOptions = this.list[index].userOptions ? this.list[index].userOptions : []
        }
    }
}
</script>
<style scoped>
::-webkit-input-placeholder {
    color: #969799;
}
::-moz-placeholder {
    color: #969799;
}
:-ms-input-placeholder {
    color: #969799;
}
:-moz-placeholder {
    color: #969799;
}
.serachView {
    margin: 10px 0;
    display: flex;
    justify-content: space-around;
}
input {
    border: none;
    width: 65%;
    height: 41px;
    background: #e0e3f0;
    border-radius: 10px;
    padding: 0 15px;
    font-size: 16px;
}
.serachBtn {
    width: 20%;
    height: 41px;
    background: #4684ff;
    border-radius: 10px;
    text-align: center;
    line-height: 41px;
    font-size: 16px;
    color: #fff;
}
.itemView {
    border-bottom: 1px solid #e5e5e5;
    height: 60px;
    line-height: 60px;
}
.itemText {
    float: left;
    font-size: 16px;
    color: #4684ff;
}
.itemSelect {
    width: 17px;
    height: 17px;
    border-radius: 50%;
}
.submit-btn {
    width: 120px;
    height: 51px;
    line-height: 51px;
    background: #4684ff;
    border-radius: 10px;
    font-size: 18px;
    color: #fff;
    text-align: center;
}
.bottom-btn-view {
    width: 100%;
    display: flex;
    justify-content: space-around;
    align-items: center;
    position: fixed;
    bottom: 0;
    height: 66px;
    line-height: 66px;
    background: #ffffff;
    box-shadow: 0px 0px 8px 0px rgba(185, 194, 201, 0.45);
}
</style>
