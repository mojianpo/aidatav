<template>
  <div :class="PRE_CLASS">
    <el-pagination
      :currentPage="current"
      :total="total"
      :pageSize="pageSize"
      :page-sizes="pageSizes"
      @size-change="(size) => $emit('showSizeChange', size)"
      size="small"
      :showQuickJumper="showQuickJumper"
      layout="total, sizes, prev, pager, next, jumper"
      @current-change="(current) => $emit('change', current)"
    />
    <span :class="`${PRE_CLASS}-count`">
      {{ '共计' }} {{ total || ' - ' }} {{ '条' }}
    </span>
  </div>
</template>

<script>
import { S2_PREFIX_CLS } from '@antv/s2'

export default {
  name: 's2-pagination',
  props: {
    current: {
      type: Number,
      default: 1,
    },
    total: {
      type: Number,
      default: 0,
    },
    pageSize: {
      type: Number,
      default: 10,
    },
  },
  components: {},
  data() {
    return {
      PRE_CLASS: `${S2_PREFIX_CLS}-pagination`,
    }
  },
  computed: {
    showQuickJumper() {
      return this.total / this.pageSize > 5
    },
    pageSizes() {
      const tem = [5, 50, 100, 500]
      const tem1 = tem.filter((e) => e !== this.pageSize)
      return [this.pageSize, ...tem1]
    },
  },
}
</script>
