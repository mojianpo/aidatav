<template>
  <div class="legend">
    <div class="legend-item">
      <span>—</span>
      <span>自动解析</span>
    </div>
    <div class="legend-item">
      <span>---</span>
      <span>手动填报</span>
    </div>
    <div>
      <img :src="require('../icon/tableEdge_icon.svg')" alt=""/>
      <span>表间关系连线</span>
    </div>
    <div>
      <img :src="require('../icon/fieldEdge_icon.svg')" alt=""/>
      <span>字段间关系连线</span>
    </div>
    <div class="legend-item rect" :style="legendStyle.source">源表</div>
    <div class="legend-item rect" :style="legendStyle.target">目标表</div>
  </div>
</template>
<script>
  import { getThemeColors } from '../utils'
  export default {
    computed: {
      legendStyle() {
        const colors = getThemeColors('tech')
        return {
          source: {
            border: `1px solid ${colors.borderSource}`,
            color: colors.borderSource,
            backgroundColor: colors.bgSource
          },
          target: {
            border: `1px solid ${colors.borderTarget}`,
            color: colors.borderTarget,
            backgroundColor: colors.bgTarget
          }
        }
      },
    }
  }
</script>
<style lang="scss" scoped>
  .legend {
    margin-top: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: nowrap;
    width: 100%;
    position: absolute;
    > div {
      margin-right: 20px;

      img {
        margin-right: 5px;
      }
    }
    .legend-item {
      text-align: center;
      &.rect {
        padding: 3px 15px;
        border-radius: 2px;
      }
    }
  }
</style>
