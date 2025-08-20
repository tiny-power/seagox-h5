<template>
    <div class="tabbar_bottom">
        <div v-for="(item, index) in fieldOptions" :key="index">
            <!-- 输入框 -->
            <van-field
                v-if="!item.hidden && item.type === 'text' && item.inputType === 'text'"
                v-model="formModel[item.field]"
                input-align="right"
                :disabled="item.disabled"
                :label="item.label"
                :required="item.required"
                :placeholder="item.placeholder"
                :clearable="item.clearable"
                :maxlength="item.maxlength ? item.maxlength : null"
            />
            <van-field
                v-if="!item.hidden && item.type === 'text' && !item.inputType"
                v-model="formModel[item.field]"
                input-align="right"
                :disabled="item.disabled"
                :label="item.label"
                :required="item.required"
                :placeholder="item.placeholder"
                :clearable="item.clearable"
                :maxlength="item.maxlength ? item.maxlength : null"
                type="textarea"
                rows="3"
                autosize
                show-word-limit
                style="display: flex; flex-direction: column"
            />
            <!-- 数字 -->
            <van-field
                v-if="!item.hidden && item.type === 'number'"
                v-model="formModel[item.field]"
                input-align="right"
                :disabled="item.disabled"
                :type="item.decimal ? 'number' : 'digit'"
                :label="item.label"
                :required="item.required"
                :placeholder="item.placeholder"
                :clearable="item.clearable"
            />
            <!-- 单选框 -->
            <van-field v-if="!item.hidden && item.type === 'radio'" :label="item.label" :required="item.required">
                <template #input>
                    <van-radio-group v-model="formModel[item.field]" direction="horizontal" :disabled="item.disabled">
                        <van-radio :name="option.value" v-for="(option, index) in item.options" :key="index">{{
                            option.label
                        }}</van-radio>
                    </van-radio-group>
                </template>
            </van-field>
            <!-- 多选框 -->
            <van-field v-if="!item.hidden && item.type === 'checkbox'" :label="item.label" :required="item.required">
                <template #input>
                    <van-checkbox-group
                        v-model="formModel[item.field]"
                        direction="horizontal"
                        :disabled="item.disabled"
                    >
                        <van-checkbox
                            :name="option.value"
                            shape="square"
                            v-for="(option, index) in item.options"
                            :key="index"
                            >{{ option.label }}</van-checkbox
                        >
                    </van-checkbox-group>
                </template>
            </van-field>
            <!-- 选择框 -->
            <van-field
                v-if="!item.hidden && item.type === 'select'"
                input-align="right"
                readonly
                clickable
                v-model="formModel[item.field + '_label']"
                :label="item.label"
                :required="item.required"
                :placeholder="item.placeholder"
                @click="item.showPicker = true"
            />
            <van-popup v-model="item.showPicker" position="bottom" v-if="item.type === 'select'">
                <van-picker
                    show-toolbar
                    :columns="item.options"
                    value-key="label"
                    @confirm="onSelectConfirm($event, item)"
                    @cancel="item.showPicker = false"
                />
            </van-popup>
            <!-- 开关 -->
            <van-field v-if="!item.hidden && item.type === 'switch'" :label="item.label" :required="item.required">
                <van-switch v-model="formModel[item.field]" :disabled="item.disabled" />
            </van-field>
            <!-- 日期选择器 -->
            <van-field
                v-if="!item.hidden && item.type === 'datePicker'"
                input-align="right"
                readonly
                clickable
                v-model="formModel[item.field]"
                :label="item.label"
                :required="item.required"
                :placeholder="item.placeholder"
                @click="item.showPicker = true"
            />
            <van-popup v-model="item.showPicker" position="bottom" v-if="!item.hidden && item.type === 'datePicker'">
                <van-datetime-picker
                    v-model="currentDate"
                    :type="item.dateType"
                    @confirm="onDatePickerConfirm($event, item)"
                    @cancel="item.showPicker = false"
                    :formatter="dateTimeFormatter"
                />
            </van-popup>
            <!-- 图片上传 -->
            <van-field
                v-if="!item.hidden && item.type === 'upload'"
                input-align="right"
                :label="item.label"
                :required="item.required"
            >
                <template #input>
                    <van-uploader
                        v-model="formModel[item.field + '_label']"
                        :multiple="item.multiple"
                        :before-read="file => beforePictureRead(file, item)"
                        :after-read="file => afterPictureRead(file, item)"
                    />
                </template>
            </van-field>
            <!-- 流水号 -->
            <van-field
                v-if="!item.hidden && item.type === 'bill'"
                v-model="formModel[item.field]"
                input-align="right"
                :disabled="item.disabled"
                :label="item.label"
                :required="item.required"
                :placeholder="item.placeholder"
            />
            <!-- 部门 -->
            <van-field
                v-if="!item.hidden && item.type === 'department'"
                input-align="right"
                readonly
                clickable
                v-model="formModel[item.field + '_label']"
                :label="item.label"
                :required="item.required"
                :placeholder="item.placeholder"
                @click="item.showPicker = true"
            />
            <van-popup v-model="item.showPicker" position="bottom" v-if="item.type === 'department'">
                <van-picker
                    show-toolbar
                    :columns="item.options"
                    value-key="label"
                    @confirm="onSelectConfirm($event, item)"
                    @cancel="item.showPicker = false"
                />
            </van-popup>
            <!-- 成员 -->
            <van-field
                v-if="!item.hidden && item.type === 'member'"
                input-align="right"
                readonly
                clickable
                v-model="formModel[item.field + '_label']"
                :label="item.label"
                :required="item.required"
                :placeholder="item.placeholder"
                @click="item.showPicker = true"
            />
            <van-popup v-model="item.showPicker" position="bottom" v-if="item.type === 'member'">
                <van-picker
                    show-toolbar
                    :columns="item.options"
                    value-key="label"
                    @confirm="onSelectConfirm($event, item)"
                    @cancel="item.showPicker = false"
                />
            </van-popup>
        </div>
        <div class="footer van-hairline--top safe-area-bottom">
            <van-button round block type="info" @click="onSubmit">提交</van-button>
        </div>
    </div>
</template>

<script>
import {
    Toast,
    Field,
    Button,
    Popup,
    Picker,
    DatetimePicker,
    Uploader,
    Checkbox,
    CheckboxGroup,
    RadioGroup,
    Radio,
    Switch
} from 'vant'
import md5 from 'md5'
export default {
    components: {
        [Toast.name]: Toast,
        [Field.name]: Field,
        [Button.name]: Button,
        [Popup.name]: Popup,
        [Picker.name]: Picker,
        [DatetimePicker.name]: DatetimePicker,
        [Uploader.name]: Uploader,
        [Checkbox.name]: Checkbox,
        [CheckboxGroup.name]: CheckboxGroup,
        [RadioGroup.name]: RadioGroup,
        [Radio.name]: Radio,
        [Switch.name]: Switch
    },
    data() {
        return {
            fieldOptions: [],
            formModel: {},
            rules: {},
            property: {},
            flowFlag: false,
            jsScript: '',
            jsApi: {},
            flowOptionalList: [],
            currentDate: new Date()
        }
    },
    created() {
        this.reportDetail()
    },
    beforeRouteLeave(to, from, next) {
        if (to.name === 'formList' && from.name === 'submitView') {
            this.$destroy(true)
        }
        next()
    },
    methods: {
        async reportDetail() {
            var params = {
                id: this.$route.query.id,
                formId: this.$route.query.formId
            }
            let res = await this.$axios.get('form/queryCustomDetail', { params })
            if (res.data.code == 200) {
                console.log(res.data.data)
                let rows = res.data.data.workbook.data.rows
                let keyList = []
                for (let keyRow in rows) {
                    let row = rows[keyRow]
                    let cells = row.cells
                    for (let keyCell in cells) {
                        let cell = cells[keyCell]
                        if (cell.hasOwnProperty('key')) {
                            keyList.push(cell.key)
                        }
                    }
                }
                let module = res.data.data.workbook.module
                let fieldOptions = []
                for (let key in module) {
                    let item = module[key]
                    if (item.type === 'datePicker') {
                        let dateType = item.dateType.split('|')
                        if (dateType[0] === 'year') {
                            item.dateType = 'year'
                        } else if (dateType[0] === 'month') {
                            item.dateType = 'year-month'
                        } else if (dateType[0] === 'date') {
                            item.dateType = 'date'
                        } else if (dateType[0] === 'datetime') {
                            item.dateType = 'datetime'
                        }
                        item.dataFormat = dateType[1]
                    }
                    item.sort = keyList.indexOf(key)
                    fieldOptions.push(item)
                }
                fieldOptions = fieldOptions.sort((a, b) => (a.sort ? a.sort : 0) - (b.sort ? b.sort : 0))
                for (let i = 0; i < fieldOptions.length; i++) {
                    let item = fieldOptions[i]
                    item.index = i
                    if (item.type === 'text') {
                        if (!this.formModel.hasOwnProperty(item.field)) {
                            if (item.defaultValue) {
                                this.$set(this.formModel, item.field, item.defaultValue)
                            } else {
                                this.$set(this.formModel, item.field, '')
                            }
                        }
                        if (item.required) {
                            this.$set(this.rules, item.field, [{ required: true, message: item.placeholder }])
                        }
                    } else if (item.type === 'number') {
                        if (!this.formModel.hasOwnProperty(item.field)) {
                            if (item.defaultValue) {
                                this.$set(this.formModel, item.field, item.defaultValue)
                            } else {
                                if (item.defaultValue === 0) {
                                    this.$set(this.formModel, item.field, 0)
                                } else {
                                    this.$set(this.formModel, item.field, undefined)
                                }
                            }
                        }
                        if (item.required) {
                            this.$set(this.rules, item.field, [{ required: true, message: item.placeholder }])
                        }
                    } else if (item.type === 'radio') {
                        if (!this.formModel.hasOwnProperty(item.field)) {
                            if (item.defaultValue) {
                                this.$set(this.formModel, item.field, String(item.defaultValue))
                                this.handleChangeRule(item)
                            } else {
                                this.$set(this.formModel, item.field, '')
                            }
                        }
                        if (item.required) {
                            this.$set(this.rules, item.field, [{ required: true, message: item.placeholder }])
                        }
                        this.queryDicDetail(item, i)
                    } else if (item.type === 'checkbox') {
                        if (!this.formModel.hasOwnProperty(item.field)) {
                            if (item.defaultValue) {
                                this.$set(this.formModel, item.field, item.defaultValue)
                                this.handleChangeRule(item)
                            } else {
                                this.$set(this.formModel, item.field, [])
                            }
                        } else {
                            this.$set(this.formModel, item.field, JSON.parse(this.formModel[item.field]))
                        }
                        if (item.required) {
                            this.$set(this.rules, item.field, [
                                { type: 'array', required: true, message: item.placeholder }
                            ])
                        }
                        this.queryDicDetail(item, i)
                    } else if (item.type === 'select') {
                        item.showPicker = false
                        if (!this.formModel.hasOwnProperty(item.field)) {
                            if (item.defaultValue) {
                                this.$set(this.formModel, item.field, item.defaultValue)
                                this.handleChangeRule(item)
                            } else {
                                if (item.multiple) {
                                    this.$set(this.formModel, item.field, [])
                                } else {
                                    this.$set(this.formModel, item.field, '')
                                }
                            }
                        } else {
                            this.$set(this.formModel, item.field, String(this.formModel[item.field]))
                        }
                        if (item.required) {
                            if (item.multiple) {
                                this.$set(this.rules, item.field, [
                                    { type: 'array', required: true, message: item.placeholder }
                                ])
                            } else {
                                this.$set(this.rules, item.field, [{ required: true, message: item.placeholder }])
                            }
                        }
                        this.queryDicDetail(item, i)
                    } else if (item.type === 'cascader') {
                    } else if (item.type === 'switch') {
                        if (!this.formModel.hasOwnProperty(item.field)) {
                            if (item.defaultValue) {
                                this.$set(this.formModel, item.field, item.defaultValue)
                                this.handleChangeRule(item)
                            } else {
                                if (item.defaultValue === 0) {
                                    this.$set(this.formModel, item.field, item.defaultValue)
                                }
                            }
                        }
                    } else if (item.type === 'datePicker') {
                        item.showPicker = false
                        if (!this.formModel.hasOwnProperty(item.field)) {
                            if (item.defaultsCurrent) {
                                let currentDate = new Date()
                                let year = currentDate.getFullYear()
                                let month =
                                    currentDate.getMonth() + 1 < 10
                                        ? '0' + (currentDate.getMonth() + 1)
                                        : currentDate.getMonth() + 1
                                let day =
                                    currentDate.getDate() < 10 ? '0' + currentDate.getDate() : currentDate.getDate()
                                let hours =
                                    currentDate.getHours() < 10 ? '0' + currentDate.getHours() : currentDate.getHours()
                                let minutes =
                                    currentDate.getMinutes() < 10
                                        ? '0' + currentDate.getMinutes()
                                        : currentDate.getMinutes()
                                let seconds =
                                    currentDate.getSeconds() < 10
                                        ? '0' + currentDate.getSeconds()
                                        : currentDate.getSeconds()
                                if (item.dateType === 'year') {
                                    this.$set(this.formModel, item.field, year)
                                } else if (item.dateType === 'month') {
                                    this.$set(this.formModel, item.field, year + '-' + month)
                                } else if (item.dateType === 'date') {
                                    this.$set(this.formModel, item.field, year + '-' + month + '-' + day)
                                } else if (item.dateType === 'datetime') {
                                    this.$set(
                                        this.formModel,
                                        item.field,
                                        year + '-' + month + '-' + day + ' ' + hours + ':' + minutes + ':' + seconds
                                    )
                                }
                            } else {
                                this.$set(this.formModel, item.field, '')
                            }
                        } else {
                            if (item.dataFormat === 'yyyy-MM-dd HH:mm') {
                                this.$set(
                                    this.formModel,
                                    item.field,
                                    this.formModel[item.field].substring(0, 16).replace('T', ' ')
                                )
                            }
                        }
                        if (item.required) {
                            this.$set(this.rules, item.field, [{ required: true, message: item.placeholder }])
                        }
                    } else if (item.type === 'picture') {
                        if (!this.formModel.hasOwnProperty(item.field)) {
                            this.$set(this.formModel, item.field, [])
                        } else {
                            if (this.formModel[item.field] instanceof Array) {
                                this.$set(this.formModel, item.field, this.formModel[item.field])
                            } else {
                                this.$set(this.formModel, item.field, JSON.parse(this.formModel[item.field]))
                            }
                        }
                        if (item.required) {
                            this.$set(this.rules, item.field, [
                                { type: 'array', required: true, message: item.placeholder }
                            ])
                        }
                    } else if (item.type === 'upload') {
                        if (!this.formModel.hasOwnProperty(item.field)) {
                            this.$set(this.formModel, item.field, [])
                        } else {
                            if (this.formModel[item.field] instanceof Array) {
                                this.$set(this.formModel, item.field, this.formModel[item.field])
                            } else {
                                this.$set(this.formModel, item.field, JSON.parse(this.formModel[item.field]))
                            }
                        }
                        if (item.required) {
                            this.$set(this.rules, item.field, [
                                { type: 'array', required: true, message: item.placeholder }
                            ])
                        }
                    } else if (item.type === 'editor') {
                        if (this.formModel.hasOwnProperty(item.field)) {
                            if (this.formModel[item.field]) {
                                this.$set(this.formModel, item.field, this.formModel[item.field])
                            } else {
                                this.$set(this.formModel, item.field, { ops: [{ insert: ' \n' }] })
                            }
                        }
                        if (item.required) {
                            this.$set(this.rules, item.field, [{ required: true, message: item.placeholder }])
                        }
                    } else if (item.type === 'bill') {
                        if (!this.formModel.hasOwnProperty(item.field)) {
                            this.queryBill(item.field, item.serial)
                        }
                        if (item.required) {
                            this.$set(this.rules, item.field, [{ required: true, message: item.placeholder }])
                        }
                    } else if (item.type === 'company') {
                    } else if (item.type === 'department') {
                        item.showPicker = false
                        if (this.formModel.hasOwnProperty(item.field)) {
                            if (item.multiple) {
                                this.$set(this.formModel, item.field, String(this.formModel[item.field]).split(','))
                            }
                        } else {
                            if (item.multiple) {
                                if (item.defaultValue) {
                                    this.$set(this.formModel, item.field, [
                                        String(localStorage.getItem('departmentId'))
                                    ])
                                    this.$set(this.formModel, item.field + '_label', [
                                        String(localStorage.getItem('departmentName'))
                                    ])
                                } else {
                                    this.$set(this.formModel, item.field, [])
                                }
                            } else {
                                if (item.defaultValue) {
                                    this.$set(this.formModel, item.field, String(localStorage.getItem('departmentId')))
                                    this.$set(
                                        this.formModel,
                                        item.field + '_label',
                                        String(localStorage.getItem('departmentName'))
                                    )
                                }
                            }
                        }
                        if (item.required) {
                            if (item.multiple) {
                                this.$set(this.rules, item.field, [
                                    { type: 'array', required: true, message: item.placeholder }
                                ])
                            } else {
                                this.$set(this.rules, item.field, [{ required: true, message: item.placeholder }])
                            }
                        }
                        this.queryDynamic(item, i)
                    } else if (item.type === 'member') {
                        item.showPicker = false
                        if (this.formModel.hasOwnProperty(item.field)) {
                            if (item.multiple) {
                                this.$set(this.formModel, item.field, String(this.formModel[item.field]).split(','))
                            }
                        } else {
                            if (item.multiple) {
                                if (item.defaultValue) {
                                    this.$set(this.formModel, item.field, [String(localStorage.getItem('userId'))])
                                    this.$set(this.formModel, item.field + '_label', [
                                        String(localStorage.getItem('name'))
                                    ])
                                } else {
                                    this.$set(this.formModel, item.field, [])
                                }
                            } else {
                                if (item.defaultValue) {
                                    this.$set(this.formModel, item.field, String(localStorage.getItem('userId')))
                                    this.$set(
                                        this.formModel,
                                        item.field + '_label',
                                        String(localStorage.getItem('name'))
                                    )
                                }
                            }
                        }
                        if (item.required) {
                            if (item.multiple) {
                                this.$set(this.rules, item.field, [
                                    { type: 'array', required: true, message: item.placeholder }
                                ])
                            } else {
                                this.$set(this.rules, item.field, [{ required: true, message: item.placeholder }])
                            }
                        }
                        this.queryDynamic(item, i)
                    } else if (item.type === 'business') {
                        item.options = []
                        if (this.formModel.hasOwnProperty(item.field)) {
                            if (item.multiple) {
                                this.$set(this.formModel, item.field, String(this.formModel[item.field]).split(','))
                            }
                            this.queryBusinessData(item, i)
                        } else {
                            if (item.multiple) {
                                this.$set(this.formModel, item.field, [])
                            }
                        }
                        if (item.required) {
                            if (item.multiple) {
                                this.$set(this.rules, item.field, [
                                    { type: 'array', required: true, message: item.placeholder }
                                ])
                            } else {
                                this.$set(this.rules, item.field, [{ required: true, message: item.placeholder }])
                            }
                        }
                    } else if (item.type === 'custom') {
                    }
                    this.$set(this.property, item.field, item)
                }
                this.fieldOptions = fieldOptions
            }
        },
        async queryBill(field, serial) {
            let params = {
                formId: this.$route.query.formId,
                field: field,
                serial: serial
            }
            let res = await this.$axios.post('form/queryBill', params)
            if (res.data.code === 200) {
                this.$set(this.formModel, field, res.data.data)
            } else {
                this.$message.error(res.data.message)
            }
        },
        async queryDicDetail(obj, index) {
            let res = await this.$axios.get('dicDetail/queryDisplay?classifyId=' + obj.source)
            if (res.data.code === 200) {
                let item = this.fieldOptions[index]
                var options = []
                for (var i = 0; i < res.data.data.length; i++) {
                    options.push({
                        label: res.data.data[i].name,
                        value: String(res.data.data[i].code)
                    })
                    if (this.formModel[item.field] == res.data.data[i].code) {
                        this.formModel[item.field + '_label'] = res.data.data[i].name
                    }
                }
                item.options = options
                this.$set(this.fieldOptions, index, item)
            }
        },
        async queryDynamic(obj, index) {
            let res = await this.$axios.get('form/queryDynamic?path=' + obj.type + '&type=list')
            if (res.data.code === 200) {
                let item = this.fieldOptions[index]
                var options = []
                for (var i = 0; i < res.data.data.length; i++) {
                    options.push({
                        id: res.data.data[i].id,
                        label: res.data.data[i].name,
                        value: String(res.data.data[i].id)
                    })
                }
                item.options = options
                this.$set(this.fieldOptions, index, item)
            }
        },
        //选择框确认
        onSelectConfirm(value, item) {
            this.formModel[item.field + '_label'] = value.label
            this.formModel[item.field] = value.value
            item.showPicker = false
            this.handleChangeRule(item, value)
        },
        //地区选择确认
        onAreaConfirm(value, item) {
            let area = ''
            for (let i = 0; i < value.length; i++) {
                if (i != value.length - 1) {
                    area += value[i] + '/'
                } else {
                    area += value[i]
                }
            }
            this.formModel[item.field] = area
            item.showPicker = false
        },
        //日期选择确认
        onDatePickerConfirm(value, item) {
            let year = value.getFullYear()
            let month = Number(value.getMonth()) + 1
            let day = value.getDate()
            if (month >= 1 && month <= 9) {
                month = '0' + month
            }
            if (day >= 0 && day <= 9) {
                day = '0' + day
            }
            let hour = value.getHours()
            if (hour >= 0 && hour <= 9) {
                hour = '0' + hour
            }
            let minute = value.getMinutes()
            if (minute >= 0 && minute <= 9) {
                minute = '0' + minute
            }
            if (item.dateType === 'year') {
                this.formModel[item.field] = year
            } else if (item.dateType === 'year-month') {
                this.formModel[item.field] = year + '-' + month
            } else if (item.dateType === 'month') {
                this.formModel[item.field] = year + '-' + month
            } else if (item.dateType === 'date') {
                this.formModel[item.field] = year + '-' + month + '-' + day
            } else if (item.dateType === 'datetime') {
                this.formModel[item.field] = year + '-' + month + '-' + day + ' ' + hour + ':' + minute
            }
            item.showPicker = false
        },
        //文件大小格式化
        sizeUnit(capacity) {
            var unitArr = new Array('B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB')
            var index = 0
            var srcsize = parseFloat(capacity)
            index = Math.floor(Math.log(srcsize) / Math.log(1024))
            var size = srcsize / Math.pow(1024, index)
            return size + unitArr[index]
        },
        //附件上传前
        beforePictureRead(file, data) {
            const suffix = file.name.substring(file.name.lastIndexOf('.') + 1).toLowerCase()
            // 图片格式
            const imglist = ['png', 'jpg', 'jpeg', 'bmp', 'gif']
            // 进行图片匹配
            let imgResult = imglist.find(item => item === suffix)
            if (imgResult) {
                if (data.minValue) {
                    if (file.size < data.minValue) {
                        this.$toast('图片大小至少要' + this.sizeUnit(data.minValue))
                        return false
                    }
                }
                if (data.maxValue) {
                    if (file.size > data.maxValue) {
                        this.$toast('图片大小不能超过' + this.sizeUnit(data.maxValue))
                        return false
                    }
                }
            } else {
                const fileSize = file.size / 1024 / 1024 < 10
                if (!fileSize) {
                    this.$toast('文档大小不能超过10MB')
                    return false
                }
            }
            const filelist = [
                'png',
                'jpg',
                'jpeg',
                'bmp',
                'gif',
                'tiff',
                'tif',
                'txt',
                'xls',
                'xlsx',
                'doc',
                'docx',
                'pdf',
                'ppt',
                'pptx'
            ]
            let result = filelist.find(item => item === suffix)
            if (!result) {
                this.$toast('请上传图片或者文档类型')
                return false
            }
            return true
        },
        //获取文件类型
        getFileType(suffix) {
            let result = ''
            // 图片格式
            const imglist = ['png', 'jpg', 'jpeg', 'bmp', 'gif']
            // 进行图片匹配
            result = imglist.find(item => item === suffix)
            if (result) {
                return 'image'
            }
            // 图片格式
            const tiflist = ['tiff', 'tif']
            // 进行图片匹配
            result = tiflist.find(item => item === suffix)
            if (result) {
                return 'tif'
            }
            // 匹配txt
            const txtlist = ['txt']
            result = txtlist.find(item => item === suffix)
            if (result) {
                return 'txt'
            }
            // 匹配 excel
            const excelist = ['xls', 'xlsx']
            result = excelist.find(item => item === suffix)
            if (result) {
                return 'excel'
            }
            // 匹配 word
            const wordlist = ['doc', 'docx']
            result = wordlist.find(item => item === suffix)
            if (result) {
                return 'word'
            }
            // 匹配 pdf
            const pdflist = ['pdf']
            result = pdflist.find(item => item === suffix)
            if (result) {
                return 'pdf'
            }
            // 匹配 ppt
            const pptlist = ['ppt', 'pptx']
            result = pptlist.find(item => item === suffix)
            if (result) {
                return 'ppt'
            }
            // 匹配 视频
            const videolist = ['mp4', 'm2v', 'mkv', 'rmvb', 'wmv', 'avi', 'flv', 'mov', 'm4v']
            result = videolist.find(item => item === suffix)
            if (result) {
                return 'video'
            }
            // 匹配 音频
            const radiolist = ['mp3', 'wav', 'wmv']
            result = radiolist.find(item => item === suffix)
            if (result) {
                return 'radio'
            }
            // 匹配 压缩
            const ziplist = ['zip', 'rar']
            result = ziplist.find(item => item === suffix)
            if (result) {
                return 'zip'
            }
            // 其他 文件类型
            return 'other'
        },
        //附件上传后
        afterPictureRead(file, item) {
            // 创建form对象
            let formdata = new FormData()
            formdata.append('file', file.file, file.name)
            //设置请求头
            let config = {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            }
            let suffix = file.file.name.substring(file.file.name.lastIndexOf('.') + 1, file.file.name.length)
            let fileType = this.getFileType(suffix.toLocaleLowerCase())
            this.$axios.post('upload/putObject/oss', formdata, config).then(res => {
                if (res.data.code == 200) {
                    let fileData = this.formModel[item.field]
                    let resource = {
                        name: file.file.name,
                        size: file.file.size,
                        type: fileType,
                        url: res.data.data
                    }
                    if (fileData) {
                        this.formModel[item.field].push(resource)
                    } else {
                        this.formModel[item.field] = [resource]
                    }
                }
            })
        },
        //处理开关、单选框、多选框、选择器逻辑
        handleChangeRule(element, value) {},
        resolveScript(jsScript) {
            let result = {}
            if (jsScript) {
                let splitArray = jsScript.split('export function')
                for (let i = 0; i < splitArray.length; i++) {
                    if (splitArray[i]) {
                        let startParams = splitArray[i].indexOf('(')
                        let endParams = splitArray[i].indexOf(')')
                        let params = []
                        let paramsSlit = splitArray[i].substring(startParams + 1, endParams).split(',')
                        for (let j = 0; j < paramsSlit.length; j++) {
                            if (paramsSlit[j]) {
                                params.push(paramsSlit[j].trim())
                            }
                        }
                        let startBody = splitArray[i].indexOf('{')
                        let endBody = splitArray[i].lastIndexOf('}')
                        result[splitArray[i].substring(0, startParams).trim()] = {
                            params: params,
                            body: splitArray[i].substring(startBody + 1, endBody)
                        }
                    }
                }
            }
            this.jsApi = result
        },
        //提交
        onSubmit() {
            // 验证规则
            let result = this.validate()
            if (!result) {
                return false
            }

            var params = {
                $formId: this.$route.query.formId
            }

            for (let key in this.formModel) {
                if (key.lastIndexOf('_label') === -1 && key != 'form') {
                    if (this.formModel[key] instanceof Array || this.formModel[key] instanceof Object) {
                        params[key] = JSON.stringify(this.formModel[key])
                    } else {
                        params[key] = this.formModel[key]
                    }
                }

                if (key.indexOf('|') > -1) {
                    params[key.split('|')[0] + '.' + key.split('|')[1]] = params[key]
                    delete params[key]
                }
            }

            this.$axios.post('form/insertCustom', params).then(res => {
                if (res.data.code == 200) {
                    this.$router.go(-1)
                } else if (res.data.code == 10009) {
                    this.$router.push({
                        path: '/memberSelect',
                        query: {
                            message: res.data.message,
                            params: JSON.stringify(params),
                            code: res.data.code
                        }
                    })
                } else if (res.data.code == 10004) {
                    this.$router.push({
                        path: '/memberSelect',
                        query: {
                            message: res.data.message,
                            params: JSON.stringify(params),
                            code: res.data.code
                        }
                    })
                } else {
                    this.$toast({
                        message: res.data.message,
                        icon: 'info-o'
                    })
                }
            })
        },
        //表单验证
        validate() {
            for (let key in this.rules) {
                for (let i = 0; i < this.rules[key].length; i++) {
                    let item = this.rules[key][i]
                    if (!this.property[key].hidden) {
                        if (item.required) {
                            if (!this.formModel[key]) {
                                this.$toast({
                                    message: item.message,
                                    icon: 'info-o'
                                })
                                return false
                            }
                        }
                        if (item.maxlength && this.formModel[key] && this.formModel[key].length > item.maxlength) {
                            this.$toast({
                                message: item.message,
                                icon: 'info-o'
                            })
                            return false
                        }

                        //多选
                        if (item.type === 'array') {
                            if (item.required && this.formModel[key].length === 0) {
                                this.$toast({
                                    message: item.message,
                                    icon: 'info-o'
                                })
                                return false
                            }
                        }
                    }
                }
            }
            return true
        },
        dateTimeFormatter(type, val) {
            if (type === 'year') {
                return `${val} 年`
            } else if (type === 'month') {
                return `${val} 月`
            } else if (type === 'day') {
                return `${val} 日`
            } else if (type === 'hour') {
                return `${val} 时`
            } else if (type === 'minute') {
                return `${val} 分`
            }
            return val
        }
    }
}
</script>
<style scoped>
.tabbar_bottom {
    padding-bottom: 60px;
}
::v-deep .van-field__label {
    color: #000;
}
.van-cell {
    border-bottom: 0.5px solid #ebedf0;
}
.van-cell::after {
    border-bottom: none;
}
.van-radio--horizontal {
    margin-bottom: 15px;
}
.van-checkbox--horizontal {
    margin-bottom: 15px;
}
.footer {
    display: flex;
    justify-content: space-around;
    position: fixed;
    bottom: 0;
    left: 0;
    background-color: #fff;
    width: 100%;
}
.footer button {
    margin: 10px;
}
</style>
