<template>
  <div>
  </div>
  <!--<a-drawer-->
    <!--:title="type === 'table' ? '查看表详情' : '关系查看'"-->
    <!--width="500"-->
    <!--:visible="visible"-->
    <!--@close="close"-->
    <!--:mask="false"-->
    <!--:wrap-style="{ position: 'absolute'}"-->
    <!--:getContainer="getContainer"-->
  <!--&gt;-->
    <!--<div v-if="type==='table'">-->
      <!--<a-descriptions :column="1">-->
        <!--<a-descriptions-item label="表名称">{{data.name}}</a-descriptions-item>-->
        <!--<a-descriptions-item label="数据源">{{data.dataSourceName}}</a-descriptions-item>-->
        <!--<a-descriptions-item label="模式">{{data.databaseSchema}}</a-descriptions-item>-->
        <!--<a-descriptions-item label="数据库">{{data.database}}</a-descriptions-item>-->
      <!--</a-descriptions>-->
      <!--<a-divider style="margin: 4px 0 20px 0;background: #E5E5E5;"></a-divider>-->
      <!--<div style="color: #262626; margin-bottom: 10px;">表全部字段</div>-->
      <!--<a-table :columns="fieldTableColumns" rowKey="id" table-layout="fixed" :pagination="false"-->
               <!--:data-source="data.columns"></a-table>-->
    <!--</div>-->
    <!--<div v-else>-->
      <!--<a-descriptions :column="1">-->
        <!--<a-descriptions-item label="来源表">{{data.sourceTableName}}</a-descriptions-item>-->
        <!--<a-descriptions-item label="来源字段" v-if="data.sourceColumnName">-->
          <!--{{data.sourceColumnName}}-->
        <!--</a-descriptions-item>-->
        <!--<a-descriptions-item label="目标表">{{data.targetTableName}}</a-descriptions-item>-->
        <!--<a-descriptions-item label="目标字段" v-if="data.targetColumnName">-->
          <!--{{data.targetColumnName}}-->
        <!--</a-descriptions-item>-->
      <!--</a-descriptions>-->
      <!--<a-divider style="margin: 4px 0 20px 0;background: #E5E5E5;"></a-divider>-->
      <!--<div style="color: #262626; margin-bottom: 10px;">SQL语句</div>-->
      <!--<span>{{data.sql}}</span>-->
    <!--</div>-->
  <!--</a-drawer>-->
</template>
<script>
  import { isEmpty } from 'lodash'

  export default {
    name: 'DetailDrawer',
    model: {
      prop: 'visible',
      event: 'change'
    },
    props: {
      visible: {
        type: Boolean,
        default: false
      },
      isScreenful: {
        type: Boolean,
        default: false
      },
      getContainer: {
        type: String,
        default: 'body'
      },
      type: {
        type: String,
        required: true,
        validator (value) {
          return ['table', 'field'].includes(value)
        },
        description: '详情类型：表或者字段'
      },
      data: {
        type: Object,
        required: true,
        description: '数据'
      },
      columns: {
        type: Array
      }
    },
    data () {
      return {}
    },
    created () {
    },
    computed: {
      fieldTableColumns () {
        if (isEmpty(this.columns)) {
          return [
            {
              title: '字段名称',
              dataIndex: 'nameZh',
              width: 120,
              customRender: text => (<d-auto-title>{text}</d-auto-title>)
            },
            {
              title: '英文名称',
              dataIndex: 'name',
              width: 120,
              customRender: text => (<d-auto-title>{text}</d-auto-title>)
            },
            {
              title: '数据类型',
              dataIndex: 'dataType',
              width: 120,
              customRender: text => (<d-auto-title>{text}</d-auto-title>),
            },
            {
              title: '描述',
              dataIndex: 'description',
              customRender: text => (<d-auto-title>{text}</d-auto-title>),
            }
          ]
        }
        return this.columns
      }
    },
    methods: {
      close () {
        this.$emit('change', false)
        this.$emit('close')
      }
    }
  }
</script>
<style lang="scss" scoped>
  ::v-deep {
    .ant-drawer-content-wrapper {
      box-shadow: none !important;
      border-left: 1px #E4E5E9 solid;
    }
  }
</style>
