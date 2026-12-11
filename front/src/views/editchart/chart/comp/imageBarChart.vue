 <template>
  <div class="image-bar-chart"
       :ref="ref"
       :style="rootstyle">
    <div class="row-item"
         v-for="(item, i) in datas"
         :key="'zhanbi_' + i"
         :style="rowstyle(item)"
         @click="interaction(item,i,$event)">
      <span :style="numberStyle(item)">{{getValue(item)}}</span>
      <div :style="paddingheight(item)"></div>
      <div class="ranking-info"
           :style="tiaobgstyle(item)">
      </div>
      <div class="ranking-bottom"
           :style="bottombgstyle(item)">
      </div>
      <span class="ranking-name" :title="getName(item)">{{getName(item)}}</span>
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import { numberGolbalFormat } from '@/utils/index.js'
// import dizuo0 from '@/assets/images/state/dizuo_0.svg'
// import dizuo1 from '@/assets/images/state/dizuo_1.svg'
// import dizuo2 from '@/assets/images/state/dizuo_2.svg'
// import dizuo3 from '@/assets/images/state/dizuo_3.svg'

// import zhuzi0 from '@/assets/images/state/zhuzi_0.svg'
// import zhuzi1 from '@/assets/images/state/zhuzi_1.svg'
// import zhuzi2 from '@/assets/images/state/zhuzi_2.svg'
// import zhuzi3 from '@/assets/images/state/zhuzi_3.svg'
import { Base64 } from 'js-base64'
export default {
  name: 'imageBarChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  data () {
    return {
      ref: 'imageBarChartElement',
      dataParam: {},
      defaultConfig: {
        labelName: '',
        valueName: ''
      },
      mergedConfig: null,
      datas: [],
      images: {
        dizuo0: `
          <svg width="48px" height="36px" viewBox="0 0 48 36" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>zhutu_lan_dizuo</title>
    <defs>
        <ellipse id="path-1" cx="24" cy="30.5" rx="24" ry="5.5"></ellipse>
        <filter x="-6.2%" y="-27.3%" width="112.5%" height="154.5%" filterUnits="objectBoundingBox" id="filter-2">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.0745098039   0 0 0 0 0.549019608   0 0 0 0 1  0 0 0 1 0" type="matrix" in="shadowInnerInner1"></feColorMatrix>
        </filter>
        <linearGradient x1="50%" y1="16.4427091%" x2="50%" y2="100%" id="linearGradient-3">
            <stop stop-color="#7B83F3" stop-opacity="0" offset="0%"></stop>
            <stop stop-color="#138CFF" offset="100%"></stop>
        </linearGradient>
        <ellipse id="path-4" cx="24" cy="27.5" rx="12" ry="2.5"></ellipse>
        <filter x="-10.4%" y="-50.0%" width="120.8%" height="200.0%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0   0 0 0 0 0.701960784   0 0 0 0 1  0 0 0 1 0" type="matrix" in="shadowInnerInner1"></feColorMatrix>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-6">
            <stop stop-color="#00B3FF" stop-opacity="0" offset="0%"></stop>
            <stop stop-color="#00B3FF" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="仪表板" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="仪表板切图" transform="translate(-1492.000000, -636.000000)">
            <g id="zhutu_lan_dizuo" transform="translate(1492.000000, 636.000000)">
                <g id="椭圆形">
                    <use fill="black" fill-opacity="1" filter="url(#filter-2)" xlink:href="#path-1"></use>
                    <ellipse stroke-opacity="0.404829545" stroke="#128BFF" stroke-width="0.5" stroke-linejoin="square" cx="24" cy="30.5" rx="23.75" ry="5.25"></ellipse>
                </g>
                <ellipse id="椭圆形备份-16" stroke="url(#linearGradient-3)" stroke-width="0.5" cx="24" cy="30" rx="20.75" ry="3.75"></ellipse>
                <g id="椭圆形备份-20" opacity="0.8">
                    <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-4"></use>
                    <ellipse stroke="#00B3FF" stroke-width="0.5" stroke-linejoin="square" cx="24" cy="27.5" rx="11.75" ry="2.25"></ellipse>
                </g>
                <path d="M5,0 L43,0 L36.0909091,27.4629729 C36.0909091,28.8641343 30.6776247,30 24,30 C17.3223753,30 11.9090909,28.8641343 11.9090909,27.4629729 L11.9090909,27.4629729 L5,0 Z" id="形状结合" fill="url(#linearGradient-6)" opacity="0.8"></path>
            </g>
        </g>
    </g>
</svg>
        `,
        dizuo1: `
          <svg width="48px" height="36px" viewBox="0 0 48 36" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>zhutu_huang_dizuo</title>
    <defs>
        <ellipse id="path-1" cx="24" cy="30.5" rx="24" ry="5.5"></ellipse>
        <filter x="-6.2%" y="-27.3%" width="112.5%" height="154.5%" filterUnits="objectBoundingBox" id="filter-2">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.933333333   0 0 0 0 0.662745098   0 0 0 0 0.262745098  0 0 0 1 0" type="matrix" in="shadowInnerInner1"></feColorMatrix>
        </filter>
        <linearGradient x1="50%" y1="16.4427091%" x2="50%" y2="100%" id="linearGradient-3">
            <stop stop-color="#FFDD7E" stop-opacity="0" offset="0%"></stop>
            <stop stop-color="#FFDD7E" offset="100%"></stop>
        </linearGradient>
        <ellipse id="path-4" cx="24" cy="27.5" rx="12" ry="2.5"></ellipse>
        <filter x="-10.4%" y="-50.0%" width="120.8%" height="200.0%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.866666667   0 0 0 0 0.494117647  0 0 0 1 0" type="matrix" in="shadowInnerInner1"></feColorMatrix>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-6">
            <stop stop-color="#FFDD7E" stop-opacity="0" offset="0%"></stop>
            <stop stop-color="#FFDD7E" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="仪表板" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="仪表板切图" transform="translate(-1566.000000, -636.000000)">
            <g id="zhutu_huang_dizuo" transform="translate(1566.000000, 636.000000)">
                <g id="椭圆形" opacity="0.4">
                    <use fill="black" fill-opacity="1" filter="url(#filter-2)" xlink:href="#path-1"></use>
                    <ellipse stroke="#EEA943" stroke-width="0.5" stroke-linejoin="square" cx="24" cy="30.5" rx="23.75" ry="5.25"></ellipse>
                </g>
                <ellipse id="椭圆形备份-16" stroke="url(#linearGradient-3)" stroke-width="0.5" cx="24" cy="30" rx="20.75" ry="3.75"></ellipse>
                <g id="椭圆形备份-20" opacity="0.8">
                    <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-4"></use>
                    <ellipse stroke="#FFDD7E" stroke-width="0.5" stroke-linejoin="square" cx="24" cy="27.5" rx="11.75" ry="2.25"></ellipse>
                </g>
                <path d="M5,0 L43,0 L36.0909091,27.4629729 C36.0909091,28.8641343 30.6776247,30 24,30 C17.3223753,30 11.9090909,28.8641343 11.9090909,27.4629729 L11.9090909,27.4629729 L5,0 Z" id="形状结合" fill="url(#linearGradient-6)" opacity="0.8"></path>
            </g>
        </g>
    </g>
</svg>
        `,
        dizuo2: `
          <svg width="48px" height="36px" viewBox="0 0 48 36" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>zhutu_cheng_dizuo</title>
    <defs>
        <ellipse id="path-1" cx="24" cy="30.5" rx="24" ry="5.5"></ellipse>
        <filter x="-6.2%" y="-27.3%" width="112.5%" height="154.5%" filterUnits="objectBoundingBox" id="filter-2">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.415686275   0 0 0 0 0.211764706  0 0 0 1 0" type="matrix" in="shadowInnerInner1"></feColorMatrix>
        </filter>
        <linearGradient x1="50%" y1="16.4427091%" x2="50%" y2="100%" id="linearGradient-3">
            <stop stop-color="#FF6A36" stop-opacity="0" offset="0%"></stop>
            <stop stop-color="#FF6A36" offset="100%"></stop>
        </linearGradient>
        <ellipse id="path-4" cx="24" cy="27.5" rx="12" ry="2.5"></ellipse>
        <filter x="-10.4%" y="-50.0%" width="120.8%" height="200.0%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.411764706   0 0 0 0 0.517647059  0 0 0 1 0" type="matrix" in="shadowInnerInner1"></feColorMatrix>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-6">
            <stop stop-color="#FF6A36" stop-opacity="0" offset="0%"></stop>
            <stop stop-color="#FF6A36" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="仪表板" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="仪表板切图" transform="translate(-1532.000000, -636.000000)">
            <g id="zhutu_cheng_dizuo" transform="translate(1532.000000, 636.000000)">
                <g id="椭圆形" opacity="0.4">
                    <use fill="black" fill-opacity="1" filter="url(#filter-2)" xlink:href="#path-1"></use>
                    <ellipse stroke="#FF6A36" stroke-width="0.5" stroke-linejoin="square" cx="24" cy="30.5" rx="23.75" ry="5.25"></ellipse>
                </g>
                <ellipse id="椭圆形备份-16" stroke="url(#linearGradient-3)" stroke-width="0.5" cx="24" cy="30" rx="20.75" ry="3.75"></ellipse>
                <g id="椭圆形备份-20" opacity="0.8">
                    <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-4"></use>
                    <ellipse stroke="#FF6984" stroke-width="0.5" stroke-linejoin="square" cx="24" cy="27.5" rx="11.75" ry="2.25"></ellipse>
                </g>
                <path d="M43,1.77635684e-14 L36,27.5 C35.9978133,27.5268353 36,27.5536887 36,27.5806452 C36,28.9168179 30.627417,30 24,30 C17.372583,30 12,28.9168179 12,27.5806452 C12,27.5536887 12.0021867,27.5268353 12.0065262,27.5000916 L12,27.5 L5,1.77635684e-14 L43,1.77635684e-14 Z" id="形状结合" fill="url(#linearGradient-6)" opacity="0.8"></path>
            </g>
        </g>
    </g>
</svg>
        `,
        dizuo3: `
         <svg width="48px" height="36px" viewBox="0 0 48 36" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>zhutu_hong_dizuo</title>
    <defs>
        <ellipse id="path-1" cx="24" cy="30.5" rx="24" ry="5.5"></ellipse>
        <filter x="-6.2%" y="-27.3%" width="112.5%" height="154.5%" filterUnits="objectBoundingBox" id="filter-2">
            <feGaussianBlur stdDeviation="3" in="SourceAlpha" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.964705882   0 0 0 0 0.329411765   0 0 0 0 0.333333333  0 0 0 1 0" type="matrix" in="shadowInnerInner1"></feColorMatrix>
        </filter>
        <linearGradient x1="50%" y1="16.4427091%" x2="50%" y2="100%" id="linearGradient-3">
            <stop stop-color="#FF6984" stop-opacity="0" offset="0%"></stop>
            <stop stop-color="#FF6984" offset="100%"></stop>
        </linearGradient>
        <ellipse id="path-4" cx="24" cy="27.5" rx="12" ry="2.5"></ellipse>
        <filter x="-10.4%" y="-50.0%" width="120.8%" height="200.0%" filterUnits="objectBoundingBox" id="filter-5">
            <feMorphology radius="1" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="2" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.411764706   0 0 0 0 0.517647059  0 0 0 1 0" type="matrix" in="shadowInnerInner1"></feColorMatrix>
        </filter>
        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-6">
            <stop stop-color="#FF6984" stop-opacity="0" offset="0%"></stop>
            <stop stop-color="#FF6984" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="仪表板" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="仪表板切图" transform="translate(-1643.000000, -636.000000)">
            <g id="zhutu_hong_dizuo" transform="translate(1643.000000, 636.000000)">
                <g id="椭圆形" opacity="0.4">
                    <use fill="black" fill-opacity="1" filter="url(#filter-2)" xlink:href="#path-1"></use>
                    <ellipse stroke="#F65455" stroke-width="0.5" stroke-linejoin="square" cx="24" cy="30.5" rx="23.75" ry="5.25"></ellipse>
                </g>
                <ellipse id="椭圆形备份-16" stroke="url(#linearGradient-3)" stroke-width="0.5" cx="24" cy="30" rx="20.75" ry="3.75"></ellipse>
                <g id="椭圆形备份-20" opacity="0.8">
                    <use fill="black" fill-opacity="1" filter="url(#filter-5)" xlink:href="#path-4"></use>
                    <ellipse stroke="#FF6984" stroke-width="0.5" stroke-linejoin="square" cx="24" cy="27.5" rx="11.75" ry="2.25"></ellipse>
                </g>
                <path d="M43,1.77635684e-14 L36,27.5 C35.9978133,27.5268353 36,27.5536887 36,27.5806452 C36,28.9168179 30.627417,30 24,30 C17.372583,30 12,28.9168179 12,27.5806452 C12,27.5536887 12.0021867,27.5268353 12.0065262,27.5000916 L12,27.5 L5,1.77635684e-14 L43,1.77635684e-14 Z" id="形状结合" fill="url(#linearGradient-6)" opacity="0.8"></path>
            </g>
        </g>
    </g>
</svg>
       `,
        zhuzi0: `
        <svg width="38px" height="101px" viewBox="0 0 38 101" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>zhutu_lan_zhuzi</title>
    <defs>
        <path d="M38,2.27373675e-13 L38,93.4907922 L37.997,93.49 L38,93.5320197 C38,95.1846419 29.7280635,96.5287028 19.4360582,96.565719 L19,96.5665025 C8.50658975,96.5665025 0,95.2079183 0,93.5320197 C0,93.5180539 0.0005907354,93.5041101 0.00176843318,93.490189 L0,93.4907922 L0,3.96127575e-13 L0,3.96127575e-13 C0,2.15472671 8.50658975,3.90147783 19,3.90147783 C29.3496649,3.90147783 37.7665699,2.20225512 37.9952279,0.0883172984 L38,2.27373675e-13 Z" id="path-1"></path>
        <path d="M0,-22.3517414 C0,-19.2519591 8.50658975,-16.7390891 19,-16.7390891 C29.3516074,-16.7390891 37.7697293,-19.1845026 37.9953558,-22.2264009 L38,-22.3517414 L38,114.773399 C38,117.134743 29.7248712,119.055116 19.4301008,119.107286 L19,119.108374 C8.50658975,119.108374 0,117.16754 0,114.773399 L0,114.773399 L0,-22.3517414 L0,-22.3517414 Z" id="path-3"></path>
        <filter x="-26.3%" y="-7.1%" width="152.6%" height="114.1%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="4" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="8" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.0745098039   0 0 0 0 0.549019608   0 0 0 0 1  0 0 0 1 0" type="matrix" in="shadowInnerInner1"></feColorMatrix>
        </filter>
    </defs>
    <g id="仪表板" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="仪表板切图" transform="translate(-1827.000000, -568.000000)">
            <g id="zhutu_lan_zhuzi" transform="translate(1827.000000, 568.000000)">
                <g id="形状结合备份-2" transform="translate(0.000000, 4.000000)">
                    <mask id="mask-2" fill="white">
                        <use xlink:href="#path-1"></use>
                    </mask>
                    <g id="蒙版"></g>
                    <g mask="url(#mask-2)" fill="black" fill-opacity="1">
                        <use filter="url(#filter-4)" xlink:href="#path-3"></use>
                    </g>
                </g>
                <path d="M19,8 C29.4934102,8 38,6.209139 38,4 C38,1.790861 29.4934102,0 19,0 C8.50658975,0 0,1.790861 0,4 C0,6.209139 8.50658975,8 19,8 Z" id="椭圆形备份-19" fill="#138CFF" opacity="0.8"></path>
            </g>
        </g>
    </g>
</svg>
        `,
        zhuzi1: `
            <svg width="38px" height="101px" viewBox="0 0 38 101" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>zhutu_huang_zhuzi</title>
    <defs>
        <path d="M38,4.54747351e-13 L38,93.4878383 L37.997,93.487 L38,93.5291005 C38,95.1831138 29.7280635,96.5283061 19.4360582,96.5653535 L19,96.5661376 C8.50658975,96.5661376 0,95.2064098 0,93.5291005 C0,93.515123 0.0005907354,93.5011674 0.00176843318,93.4872346 L0,93.4878383 L0,6.6302519e-13 L0,6.6302519e-13 C0,2.15654045 8.50658975,3.9047619 19,3.9047619 C29.3496649,3.9047619 37.7665699,2.20410887 37.9952279,0.0883916395 L38,4.54747351e-13 Z" id="path-1"></path>
        <path d="M0,-22.370556 C0,-19.2681645 8.50658975,-16.7531792 19,-16.7531792 C29.3516074,-16.7531792 37.7697293,-19.2006512 37.9953558,-22.24511 L38,-22.370556 L38,114.78836 C38,117.151692 29.7248712,119.073681 19.4301008,119.125894 L19,119.126984 C8.50658975,119.126984 0,117.184516 0,114.78836 L0,114.78836 L0,-22.370556 L0,-22.370556 Z" id="path-3"></path>
        <filter x="-26.3%" y="-7.1%" width="152.6%" height="114.1%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="4" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="8" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.933333333   0 0 0 0 0.662745098   0 0 0 0 0.262745098  0 0 0 1 0" type="matrix" in="shadowInnerInner1"></feColorMatrix>
        </filter>
    </defs>
    <g id="仪表板" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="仪表板切图" transform="translate(-1776.000000, -568.000000)">
            <g id="zhutu_huang_zhuzi" transform="translate(1776.000000, 568.000000)">
                <g id="形状结合备份-2" transform="translate(0.000000, 4.000000)">
                    <mask id="mask-2" fill="white">
                        <use xlink:href="#path-1"></use>
                    </mask>
                    <g id="蒙版"></g>
                    <g mask="url(#mask-2)" fill="black" fill-opacity="1">
                        <use filter="url(#filter-4)" xlink:href="#path-3"></use>
                    </g>
                </g>
                <path d="M19,8 C29.4934102,8 38,6.209139 38,4 C38,1.790861 29.4934102,0 19,0 C8.50658975,0 0,1.790861 0,4 C0,6.209139 8.50658975,8 19,8 Z" id="椭圆形备份-19" fill="#EEA943" opacity="0.8"></path>
            </g>
        </g>
    </g>
</svg>
          `,
        zhuzi2: `
            <svg width="38px" height="101px" viewBox="0 0 38 101" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>zhutu_cheng_zhuzi</title>
    <defs>
        <path d="M38,-2.27373675e-13 L38,93.4861909 L37.997,93.486 L38,93.5274725 C38,95.1822616 29.7280635,96.5280848 19.4360582,96.5651496 L18.5639418,96.5651496 C8.27193653,96.5280848 0,95.1822616 0,93.5274725 C0,93.5138213 0.000562940026,93.5001912 0.0016853102,93.4865826 L0,93.4861909 L0,3.77475828e-14 L0,3.77475828e-14 C0,2.15755196 8.50658975,3.90659341 19,3.90659341 C29.3496649,3.90659341 37.7665699,2.20514269 37.9952279,0.088433099 L38,-2.27373675e-13 Z" id="path-1"></path>
        <path d="M0,-23.3810488 C0,-20.2772021 8.50658975,-17.7610372 19,-17.7610372 C29.3516074,-17.7610372 37.7697293,-20.2096571 37.9953558,-23.2555439 L38,-23.3820488 L38,114.796703 C38,117.161144 29.7248712,119.084034 19.4301008,119.136272 L19,119.137363 C8.50658975,119.137363 0,117.193983 0,114.796703 L0,114.796703 L0,-23.3810488 L0,-23.3810488 Z" id="path-3"></path>
        <filter x="-26.3%" y="-7.0%" width="152.6%" height="114.0%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="4" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="8" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 1   0 0 0 0 0.415686275   0 0 0 0 0.211764706  0 0 0 1 0" type="matrix" in="shadowInnerInner1"></feColorMatrix>
        </filter>
    </defs>
    <g id="仪表板" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="仪表板切图" transform="translate(-1672.000000, -568.000000)">
            <g id="zhutu_cheng_zhuzi" transform="translate(1672.000000, 568.000000)">
                <g id="形状结合备份-2" transform="translate(0.000000, 4.000000)">
                    <mask id="mask-2" fill="white">
                        <use xlink:href="#path-1"></use>
                    </mask>
                    <g id="蒙版"></g>
                    <g mask="url(#mask-2)" fill="black" fill-opacity="1">
                        <use filter="url(#filter-4)" xlink:href="#path-3"></use>
                    </g>
                </g>
                <path d="M19,8 C29.4934102,8 38,6.209139 38,4 C38,1.790861 29.4934102,0 19,0 C8.50658975,0 0,1.790861 0,4 C0,6.209139 8.50658975,8 19,8 Z" id="椭圆形备份-19" fill="#FF6A36" opacity="0.8"></path>
            </g>
        </g>
    </g>
</svg>
          `,
        zhuzi3: `
            <svg width="38px" height="101px" viewBox="0 0 38 101" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>zhutu_hong_zhuzi</title>
    <defs>
        <path d="M38,-2.27373675e-13 L38,93.4861909 L37.997,93.486 L38,93.5274725 C38,95.1822616 29.7280635,96.5280848 19.4360582,96.5651496 L18.5639418,96.5651496 C8.27193653,96.5280848 0,95.1822616 0,93.5274725 C0,93.5138213 0.000562940026,93.5001912 0.0016853102,93.4865826 L0,93.4861909 L0,3.77475828e-14 L0,3.77475828e-14 C0,2.15755196 8.50658975,3.90659341 19,3.90659341 C29.3496649,3.90659341 37.7665699,2.20514269 37.9952279,0.088433099 L38,-2.27373675e-13 Z" id="path-1"></path>
        <path d="M0,-23.3810488 C0,-20.2772021 8.50658975,-17.7610372 19,-17.7610372 C29.3516074,-17.7610372 37.7697293,-20.2096571 37.9953558,-23.2555439 L38,-23.3820488 L38,114.796703 C38,117.161144 29.7248712,119.084034 19.4301008,119.136272 L19,119.137363 C8.50658975,119.137363 0,117.193983 0,114.796703 L0,114.796703 L0,-23.3810488 L0,-23.3810488 Z" id="path-3"></path>
        <filter x="-26.3%" y="-7.0%" width="152.6%" height="114.0%" filterUnits="objectBoundingBox" id="filter-4">
            <feMorphology radius="4" operator="erode" in="SourceAlpha" result="shadowSpreadInner1"></feMorphology>
            <feGaussianBlur stdDeviation="8" in="shadowSpreadInner1" result="shadowBlurInner1"></feGaussianBlur>
            <feOffset dx="0" dy="0" in="shadowBlurInner1" result="shadowOffsetInner1"></feOffset>
            <feComposite in="shadowOffsetInner1" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowInnerInner1"></feComposite>
            <feColorMatrix values="0 0 0 0 0.964705882   0 0 0 0 0.329411765   0 0 0 0 0.333333333  0 0 0 1 0" type="matrix" in="shadowInnerInner1"></feColorMatrix>
        </filter>
    </defs>
    <g id="仪表板" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="仪表板切图" transform="translate(-1726.000000, -568.000000)">
            <g id="zhutu_hong_zhuzi" transform="translate(1726.000000, 568.000000)">
                <g id="形状结合备份-2" transform="translate(0.000000, 4.000000)">
                    <mask id="mask-2" fill="white">
                        <use xlink:href="#path-1"></use>
                    </mask>
                    <g id="蒙版"></g>
                    <g mask="url(#mask-2)" fill="black" fill-opacity="1">
                        <use filter="url(#filter-4)" xlink:href="#path-3"></use>
                    </g>
                </g>
                <path d="M19,8 C29.4934102,8 38,6.209139 38,4 C38,1.790861 29.4934102,0 19,0 C8.50658975,0 0,1.790861 0,4 C0,6.209139 8.50658975,8 19,8 Z" id="椭圆形备份-19" fill="#F65455" opacity="0.8"></path>
            </g>
        </g>
    </g>
</svg>
          `
      }
    }
  },
  computed: {
    rootstyle () {
      let style = {}

      return style
    },
    rowstyle () {
      return function (item) {
        let style = {}
        if (this.mergedConfig) {
          style['height'] = '100%'
          let v = 100
          if (this.datas && this.datas.length > 0) {
            v = 100 / this.datas.length
          }
          style['width'] = v + '%'
          style['font-size'] = this.mergedConfig.fontSize + 'px'
          style['color'] = this.mergedConfig.labelColor || '#fff'
        }
        return style
      }
    },
    numberStyle () {
      return function (item) {
        let style = {}
        if (this.mergedConfig) {
          let color = '#409fff'
          let bgcolor = item._color
          if (bgcolor) {
            color = bgcolor
          }
          if (this.mergedConfig) {
            let value = item[this.mergedConfig.valueName]
            let name = item[this.mergedConfig.labelName]
            let formulabgset = []
            if (this.mergedConfig.formulabgset) {
              try {
                formulabgset = JSON.parse(this.mergedConfig.formulabgset)
              } catch (e) {
                // console.log(e)
              }
            }
            for (let f of formulabgset) {
              let cc = f.color
              let js = f.value || ''
              if (js.indexOf('return ') === -1) {
                js = 'return ' + js
              }
              let func = null
              try {
              // eslint-disable-next-line no-new-func
                func = new Function('name', 'value', js)
                let v = func(name, value)
                if (v) {
                  color = cc
                }
              } catch (e) { console.log(e) }
            }
          }
          style['color'] = color || '#fff'
        }
        style['bottom'] = '20px'
        style['position'] = 'relative'
        return style
      }
    },
    bottombgstyle () {
      return function (item) {
        let style = {}
        if (this.mergedConfig) {
          // let color = '#409fff'
          let bgcolor = item._color
          if (bgcolor) {
            // color = bgcolor
          }
          let shineAble = false

          style['z-index'] = 0
          style['width'] = this.mergedConfig.barWidth + 'px'
          style['cursor'] = 'pointer'
          style['height'] = '50px'
          style['border'] = '1px solid'

          let bi = ''
          if (this.mergedConfig) {
            let value = item[this.mergedConfig.valueName]
            let name = item[this.mergedConfig.labelName]
            let formulabgset = []
            if (this.mergedConfig.formulabgset) {
              try {
                formulabgset = JSON.parse(this.mergedConfig.formulabgset)
              } catch (e) {
                // console.log(e)
              }
            }

            for (let f of formulabgset) {
              let borderimage = f.bgimage
              let sa = f.shineAble
              let js = f.value || ''
              if (js.indexOf('return ') === -1) {
                js = 'return ' + js
              }
              let func = null
              try {
              // eslint-disable-next-line no-new-func
                func = new Function('name', 'value', js)
                let v = func(name, value)
                if (v) {
                  bi = borderimage
                  shineAble = sa
                }
              } catch (e) { console.log(e) }
            }
          }

          if (bi === '0') {
            let v = 'data:image/svg+xml;base64,' + Base64.encode(this.images.dizuo0)
            style['border-image'] = 'url(' + v + ') 0.1 fill'
          } else if (bi === '1') {
            let v = 'data:image/svg+xml;base64,' + Base64.encode(this.images.dizuo1)
            style['border-image'] = 'url(' + v + ') 0.1 fill'
          } else if (bi === '2') {
            let v = 'data:image/svg+xml;base64,' + Base64.encode(this.images.dizuo2)
            style['border-image'] = 'url(' + v + ') 0.1 fill'
          } else if (bi === '3') {
            let v = 'data:image/svg+xml;base64,' + Base64.encode(this.images.dizuo3)
            style['border-image'] = 'url(' + v + ') 0.1 fill'
          } else {
            let v = 'data:image/svg+xml;base64,' + Base64.encode(this.images.dizuo0)
            style['border-image'] = 'url(' + v + ') 0.1 fill'
          }

          if (shineAble) {
            style['animation'] = 'opacityShine 2s'
            style['animation-iteration-count'] = 'infinite'
          }
          style['position'] = 'absolute'
          style['bottom'] = this.mergedConfig.bottomHeight + 'px'
        }
        return style
      }
    },
    paddingheight () {
      return function (item) {
        let style = {}
        if (this.mergedConfig) {
          if ((15 - item._percent) >= 0) {
            style['width'] = this.mergedConfig.barWidth - 20 + 'px'
            style['height'] = (15 - item._percent) + '%'
          } else {
            style['width'] = this.mergedConfig.barWidth - 20 + 'px'
            style['height'] = 0
          }
        }
        return style
      }
    },
    tiaobgstyle () {
      return function (item) {
        let style = {}
        if (this.mergedConfig) {
          // let color = '#409fff'
          let bgcolor = item._color
          if (bgcolor) {
            // color = bgcolor
          }
          let shineAble = false

          style['z-index'] = 1
          style['width'] = this.mergedConfig.barWidth - 20 + 'px'
          style['bottom'] = '20px'
          style['position'] = 'relative'
          style['height'] = 'calc(' + item._percent + '% - 25px)'
          style['cursor'] = 'pointer'
          // style['border'] = '1px solid'
          let bi = ''
          if (this.mergedConfig) {
            let value = item[this.mergedConfig.valueName]
            let name = item[this.mergedConfig.labelName]
            let formulabgset = []
            if (this.mergedConfig.formulabgset) {
              try {
                formulabgset = JSON.parse(this.mergedConfig.formulabgset)
              } catch (e) {
                // console.log(e)
              }
            }

            for (let f of formulabgset) {
              let borderimage = f.bgimage
              let sa = f.shineAble
              let js = f.value || ''
              if (js.indexOf('return ') === -1) {
                js = 'return ' + js
              }
              let func = null
              try {
              // eslint-disable-next-line no-new-func
                func = new Function('name', 'value', js)
                let v = func(name, value)
                if (v) {
                  bi = borderimage
                  shineAble = sa
                }
              } catch (e) { console.log(e) }
            }
          }

          if (bi === '0') {
            let v = 'data:image/svg+xml;base64,' + Base64.encode(this.images.zhuzi0)
            style['border-image'] = 'url(' + v + ') 0.1 fill'
          } else if (bi === '1') {
            let v = 'data:image/svg+xml;base64,' + Base64.encode(this.images.zhuzi1)
            style['border-image'] = 'url(' + v + ') 0.1 fill'
          } else if (bi === '2') {
            let v = 'data:image/svg+xml;base64,' + Base64.encode(this.images.zhuzi2)
            style['border-image'] = 'url(' + v + ') 0.1 fill'
          } else if (bi === '3') {
            let v = 'data:image/svg+xml;base64,' + Base64.encode(this.images.zhuzi3)
            style['border-image'] = 'url(' + v + ') 0.1 fill'
          } else {
            let v = 'data:image/svg+xml;base64,' + Base64.encode(this.images.zhuzi0)
            style['border-image'] = 'url(' + v + ') 0.1 fill'
          }
          if (shineAble) {
            style['animation'] = 'opacityShine 2s'
            style['animation-iteration-count'] = 'infinite'
          }
        }
        return style
      }
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.imageBarChartElement) {
      this.$refs.imageBarChartElement.innerHTML = ''
    }
  },
  watch: {},
  components: {},
  created () {},
  mounted () {
  },
  methods: {
    getName (item) {
      let res = ''
      res = item[this.mergedConfig.labelName]
      return res
    },
    getValue (item) {
      let res = ''
      res =
        this.formatNum(item[this.mergedConfig.valueName]) +
        (this.mergedConfig.unit || '')
      return res
    },
    getPercent (item) {
      let res = ''
      if (this.mergedConfig.tuPercent) {
        res = this.formatNum(item.percent) + '%'
      } else {
        res =
          this.formatNum(item[this.mergedConfig.valueName]) +
          (this.mergedConfig.unit || '')
      }
      return res
    },
    formatNum (v) {
      return numberGolbalFormat(this.mergedConfig.formatterNum, v)
    },
    interaction (item, i, event) {
      let label = this.mergedConfig.labelName
      let value = item[this.mergedConfig.labelName]
      let pos = {
        x:
          event.clientX -
          this.$refs.imageBarChartElement.getBoundingClientRect().left +
          10,
        y:
          event.clientY -
          this.$refs.imageBarChartElement.getBoundingClientRect().top
      }
      this.rightMenu(label, value, pos, item)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    onResize () {},
    calcData () {
      this.initMergeConfig()
    },
    initMergeConfig () {
      let { defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        this.dataParam.config || {}
      )
      let data = this.dataParam.data || []
      this.datas = data
    },
    disposeDom () {},
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    }
  }
}
</script>

<style lang="scss" scoped>
.image-bar-chart {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  overflow-y: auto;
  display: flex;
  flex-direction: row;
  z-index: 1;

  .row-item {
    transition: all 0.3s;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-content: center;
    align-items: center;
    overflow: hidden;
  }

  .ranking-info {
    display: flex;
    width: 100%;
    justify-content: center;
    align-items: flex-end;
    .info-name {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
  .ranking-name{
    overflow: hidden;
    white-space: nowrap;
  }
  .inside {
    position: relative;
  }
  .inside-column {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    overflow: hidden;
  }

  .shine {
    width: 100%;
    height: 100%;
  }
}
</style>
