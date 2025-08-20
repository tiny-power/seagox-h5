<template>
	<div class="tabbar_bottom" :style="{ height: clientHeight + 'px' }">
		<van-search v-model="value" shape="round" background="#F2F3F7" placeholder="请输入标题" @search="onSearch"/>
		<van-list v-model="loading" :finished="finished" @load="onLoad" :finished-text="tableData.length === 0 ? '' : '没有更多了'">
			<div class="card" v-for="(item, index) in tableData" :key="index" @click="handleItem(item)">
				<div class="card-title">{{ item.name }}</div>
				<div class="card-assignee">{{ item.assigneeName ? '当前待办人：' + item.assigneeName : '' }}</div>
				<div class="card-createTime">{{ item.createTime }}</div>
			</div>
		</van-list>
		<van-empty
			:style="{ height: (clientHeight - 53.97)  + 'px' }"
			description="暂无数据"
			v-if="!loading && tableData.length === 0"
		/>
	</div>
</template>

<script>
import { Empty, List, Search } from 'vant'
export default {
	components: {
		[Empty.name]: Empty,
		[List.name]: List,
		[Search.name]: Search
	},
	data() {
		return {
			pageNo: 0,
			tableData: [],
			loading: false,
			finished: false,
			value: ''
		}
	},
	computed: {
		clientHeight() {
			return this.$store.state.clientHeight
		}
	},
	methods: {
		async querySelfItem(isSearch) {
			if (this.$route.query.formId) {
				let res = await this.$axios.get('flow/querySelfItem?formId=' + this.$route.query.formId + '&pageNo=' + this.pageNo + '&name=' + this.value)
				if (res.data.code == 200) {
					this.loading = false
					this.finished = res.data.data.isLastPage
					if(isSearch) {
						this.tableData = res.data.data.list
					} else {
						this.tableData = this.tableData.concat(res.data.data.list)
					}
				}
			} else {
				let res = await this.$axios.get('flow/querySelfItem?pageNo=' + this.pageNo + '&name=' + this.value)
				if (res.data.code == 200) {
					this.loading = false
					this.finished = res.data.data.isLastPage
					if(isSearch) {
						this.tableData = res.data.data.list
					} else {
						this.tableData = this.tableData.concat(res.data.data.list)
					}
				}
			}
		},
		onLoad() {
			this.pageNo = this.pageNo + 1
			this.querySelfItem(false)
		},
		handleItem(item) {
			this.$router.push({
				path: '/handleApproval',
				query: {
					id: item.businessKey,
					type: item.type,
					formId: item.businessType,
					title: item.name,
                    code: 'self'
				}
			})
		},
		onSearch() {
			this.pageNo = 1
			this.querySelfItem(true)
		}
	}
}
</script>
<style scoped>
.van-search__content {
	background-color: #E0E3F0;
}
.tabbar_bottom {
	background: #F2F3F7;
	overflow: auto;
}
.card {
	background: #FFFFFF;
	border-radius: 10px;
	margin: 10px;
	padding: 15px;
}
.card-title {
	font-size: 18px;
	font-weight: bold;
	color: #333333;
	text-overflow: -o-ellipsis-lastline;
	overflow: hidden;
	text-overflow: ellipsis;
	display: -webkit-box;
	-webkit-line-clamp: 2;
	line-clamp: 2;
	-webkit-box-orient: vertical;
}
.card-assignee {
	font-size: 16px;
	color: #333;
	margin-top: 15px;
	margin-bottom: 15px;
}
.card-createTime {
	font-size: 15px;
	color: #4684FF;
}
</style>
