<template>
  <div style="width: 100%;height: 80%;overflow-x: auto;">
    <table class="pivottable">
      <thead>
        <tr v-for="(item,i) in heads"
            :key="i"
            :style="headerstyle">
          <th v-for="(h,j) in item"
              :key="j"
              :rowspan="calcrowspan(i,j,item,h)"
              :colspan="calcolspan(item,h,i,j)"
              class="cellborder trth">
            {{h instanceof Array? h[0]: h}}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(unit,u) in bodys"
            :key="u"
            :style="trStyle"
            class="tbtr">
          <td v-for="(k,v) in unit"
              :key="v"
              :rowspan="calcrowspan2(unit,v, u)"
              :colspan="calcolspan2(u,v)"
              @click="tdclick(k,v,u,unit,heads)"
              class="cellborder trtd">
            {{ k }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import Pivotjs from 'pivotjs'
import { numberGolbalFormat } from '@/utils/index.js'
import { tabledataSort } from '@/utils/commonDataConverter'
import { variance, deviation } from 'd3'
import { cloneDeep, filter, reduce, sortBy, flatten } from 'lodash'
import Decimal from 'decimal.js'
import i18n from '@/lang'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'pivottableChart',
  mixins: [autoResize],
  computed: {
    headerstyle () {
      let style = {}
      if (this.headerBGC) {
        style['background-color'] = this.headerBGC
      }
      return style
    },
    trStyle() {
      let style = {}
      if (this.rowHeight) {
        style['height'] = this.rowHeight + 'px'
      }
      return style
    },
  },
  methods: {
    cg (params) {
      // console.log(params)
    },
    tdclick (k, v, u, unit, heads) {},
    // tdclick (k, v, u, unit, heads) {
    //   // cols: [],
    //   // rows: [],
    //   // vals: [],
    //   this.cg([this.cols, this.rows, this.vals])
    //   // console.log(k, '\n', v, '\n', unit, '\n', heads)
    //   if (this.cols.length === 0 && this.rows.length === 0 && this.vals.length > 0) {
    //     let data = [k, heads[0][v]]
    //     console.log(data)
    //   } else if (this.cols.length === 0 && this.rows.length > 0 && this.vals.length > 0) {
    //     let rowlen = this.rows.length
    //     let vallen = this.vals.length
    //     let ulen = unit.length
    //     // let lastrowval = null
    //     if (rowlen + vallen > ulen) {
    //       for (let i = u - 1; i >= 0; i--) {
    //         if (rowlen + vallen <= this.bodys[i].length) {
    //           // lastrowval = this.bodys[i][0]
    //         }
    //       }
    //     }
    //     let rowarr = []
    //     let rowlenarr = Array(rowlen)
    //     rowlenarr.forEach((e, i) => {
    //       rowarr.push(unit[i])
    //     })
    //     // 行名  行值 值名  值
    //     let data = [heads[0].slice(0, rowlen), rowarr, k, heads[0][v]]
    //     console.log(data)
    //   } else if (this.cols.length > 0 && this.rows.length === 0 && this.vals.length > 0) {
    //     let vallen = this.vals.length
    //     let tem = 0
    //     let colindex = 0
    //     let passfir = true
    //     heads[1].forEach((e, i) => {
    //       tem = tem + e[1]
    //       if (tem - 1 >= v && passfir) {
    //         passfir = false
    //         colindex = i
    //       }
    //     })
    //     // console.log(heads[1][colindex][0]) // 拿到第一个列的  合并项列的字段值
    //     let colarr = []
    //     heads.forEach((e, i) => {
    //       if (i > 1) {
    //         colarr.push(heads[i][v]) // 拿到除去第一个列的 其它列的字段值
    //       }
    //     })
    //     colarr.unshift(heads[1][colindex][0])
    //     let temvallen = unit.length / vallen
    //     // heads[0][Math.floor(v / temvallen)] // 拿到点击单元格所在值字段名
    //     // 列名 值名     值
    //     let data = [colarr, heads[0][Math.floor(v / temvallen)], k]
    //     console.log(data)
    //   } else if (this.cols.length > 0 && this.rows.length > 0 && this.vals.length > 0) {
    //     // 行名  行值 列名  值名  值
    //   }
    // },
    rendertable () {
      const measType = {
        总和: 'sum',
        计数: 'count',
        非空计数: 'counta',
        唯一计数: 'unique',
        高频值: 'mode',
        第一个: 'firstNum',
        最后一个: 'lastNum',
        平均值: 'average',
        最大值: 'max',
        最小值: 'min',
        中位数: 'median',
        标准差: 'stad',
        总方差: 'totv',
        众数: 'zhzongshu'
      }
      const measures = this.vals.map(e => {
        let aggregation = measType[e.polyModel]
        // let mtype = e.type
        // if(mtype)
        return {
          key: e.aliasName ? e.aliasName : e.fieldName,
          name: aggregation,
          format: 'int',
          aggregation: aggregation
        }
      })
      const rows = this.rows.map(e => {
        // let sorttype = true
        // if (e.sort === -1) {
        //   sorttype = true
        // } else if (e.sort === 1) {
        //   sorttype = false
        // }
        return {
          id: e.aliasName ? e.aliasName : e.fieldName,
          sort: {
            type: 'self',
            ascending: false
          }
        }
      })
      const cols = this.cols.map(e => {
        // let sorttype = true
        // if (e.sort === -1) {
        //   sorttype = true
        // } else if (e.sort === 1) {
        //   sorttype = false
        // }
        return {
          id: e.aliasName ? e.aliasName : e.fieldName,
          sort: {
            type: 'self',
            ascending: false
          }
        }
      })
      let loopName = []
      let loopDegree = [this.rows, this.cols, this.vals]
      loopDegree.forEach(e => {
        if (e.length > 0) {
          e.forEach(k => {
            if (k.aliasName) {
              loopName.push([k.fieldName, k.aliasName])
            }
          })
        }
      })
      loopDegree = []
      let sorcedata = cloneDeep(this.srcdata)

      if (!sorcedata) {
        return
      }
      sorcedata.forEach(e => {
        loopName.forEach(k => {
          e[k[1]] = e[k[0]]
          delete e[k[0]]
        })
      })
      if (cols.length > 0) {
        sorcedata = sortBy(sorcedata, function (e) {
          return e[cols[0].id]
        })
      }
      const params = {
        records: sorcedata,
        measures: measures,
        rows: rows,
        cols: cols
      }

      /// //////////////////////////////////////////////////////////////
      let Pivot = Pivotjs.Pivot
      let pivot = new Pivot(params)

      pivot.aggregationFunctions.average = function (measureKey, aggregator) {
        let a = pivot.aggregationFunctions.sum(measureKey, aggregator)
        let b = pivot.aggregationFunctions.counta(measureKey, aggregator)
        if (a === null) {
          a = 0
        }
        if (b === null || b === 0) {
          return null
        }
        return Decimal.div(a, b).toNumber() || 0
      }

      pivot.aggregationFunctions.sum = function (measureKey, aggregator) {
        let notEmptyRecords = filter(aggregator.records, record => {
          return !!record[measureKey] || record[measureKey] === 0
        })
        if (notEmptyRecords.length === 0) {
          return null
        }
        return reduce(
          notEmptyRecords,
          (summed, record) => {
            let tem = record[measureKey]
            if (tem) {
              if (typeof tem === 'string') {
                tem = parseFloat(tem)
              }
              if (isNaN(tem)) {
                return summed
              } else if (tem === null) {
                return summed
              }
              return Decimal.add(summed, tem).toNumber() || 0
            }
            return summed
          },
          0
        )
      }

      pivot.aggregationFunctions.firstNum = function (measureKey, aggregator) {
        if (aggregator.records.length > 0) {
          return aggregator.records[0][measureKey]
        } else {
          return null
        }
      }
      pivot.aggregationFunctions.lastNum = function (measureKey, aggregator) {
        if (aggregator.records.length > 0) {
          return aggregator.records[aggregator.records.length - 1][measureKey]
        } else {
          return null
        }
      }

      pivot.aggregationFunctions.stad = function (measureKey, aggregator) {
        if (aggregator.records.length > 0) {
          let stad = 0
          let tem = []
          for (stad; stad < aggregator.records.length; stad++) {
            tem.push(aggregator.records[stad][measureKey])
          }
          return deviation(tem)
        } else {
          return null
        }
      }

      pivot.aggregationFunctions.totv = function (measureKey, aggregator) {
        if (aggregator.records.length > 0) {
          let stad = 0
          let tem = []
          for (stad; stad < aggregator.records.length; stad++) {
            tem.push(aggregator.records[stad][measureKey])
          }
          return variance(tem)
        } else {
          return null
        }
      }
      pivot.aggregationFunctions.zhzongshu = function (measureKey, aggregator) {
        let rec = aggregator.records
        let tem = []
        rec.forEach(e => {
          let tp = e[measureKey]
          if (tp) {
            if (typeof tp === 'string') {
              tp = parseFloat(tp)
            }
            if (isNaN(tp)) {
              return 0
            } else if (tp === null) {
              return 0
            }
            tem.push(tp)
          }
        })
        let tt = null
        let aa = []
        let max = null
        tem.forEach(subv => {
          if (typeof subv === 'string') {
            subv = parseFloat(subv)
          }
          if (isNaN(subv)) {
            return
          }
          let item = aa.find((e) => {
            if (e.value === subv) {
              return true
            } else {
              return false
            }
          })
          if (item) {
            item.count = item.count + 1
          } else {
            item = { value: subv, count: 1 }
            aa.push(item)
          }
        })
        aa.forEach(e => {
          if (max === null) {
            max = e.count
            tt = e.value
          } else if (e.count > max) {
            max = e.count
            tt = e.value
          }
        })

        return tt
      }

      pivot.populate()
      const rowKeys = pivot.getRowKeys()
      /// ////////////////////////////// 此处需要预处理
      let colKeys = pivot.getColKeys()

      this.colslength = cols.length
      let colscollength = colKeys.length
      this.measurelength = measures.length
      let rowkeyname = 0
      if (this.measurelength > 0) {
        rowkeyname = Array.from({ length: this.colslength + 1 }, () =>
          new Array(0).fill(0)
        )
      } else {
        rowkeyname = Array.from({ length: this.colslength }, () =>
          new Array(0).fill(0)
        )
      }
      rowkeyname.forEach(e => {
        rows.map(k => {
          e.push(k.id)
        })
      })

      let values = []
      let withmeasure = false
      if (this.measurelength >= 1) {
        withmeasure = true
        values = Array.from({ length: this.measurelength }, () =>
          new Array(0).fill(0)
        )
      } else {
        values = Array.from({ length: 1 }, () => new Array(0).fill(0))
      }

      let ab = 0
      if (rowKeys.length === 0) {
        let bc = 0
        if (colKeys.length > 0) {
          for (bc; bc < colKeys.length; bc++) {
            const value = pivot.values([], colKeys[bc])
            if (withmeasure) {
              if (value === null) {
                values.forEach(e => {
                  e.push(null)
                })
              } else {
                // 考虑，假如两个值变量，一个为null一个为实际值  怎么确定value时null还是。。
                value.forEach((e, k) => {
                  values[k].push(e.value)
                })
              }
            } else {
              values[0].push(null)
            }
          }
        } else {
          // 只有值
          const value = pivot.values([], [])
          if (withmeasure) {
            if (value === null) {
              values.forEach(e => {
                e.push(null)
              })
            } else {
              // 考虑，假如两个值变量，一个为null一个为实际值  怎么确定value时null还是。。
              value.forEach((e, k) => {
                values[k].push(e.value)
              })
            }
          } else {
            values[0].push(null)
          }
        }
      } else {
        for (ab; ab < rowKeys.length; ab++) {
          let ac = 0
          if (colKeys.length === 0) {
            const value = pivot.values(rowKeys[ab], [])
            if (withmeasure) {
              if (value === null) {
                values.forEach(e => {
                  e.push(null)
                })
              } else {
                // 考虑，假如两个值变量，一个为null一个为实际值  怎么确定value时null还是。。
                value.forEach((e, k) => {
                  values[k].push(e.value)
                })
              }
            } else {
              values[0].push(null)
            }
          }
          for (ac; ac < colKeys.length; ac++) {
            const value = pivot.values(rowKeys[ab], colKeys[ac])

            if (withmeasure) {
              if (value === null) {
                values.forEach(e => {
                  e.push(null)
                })
              } else {
                // 考虑，假如两个值变量，一个为null一个为实际值  怎么确定value时null还是。。
                value.forEach((e, k) => {
                  values[k].push(e.value)
                })
              }
            } else {
              values[0].push(null)
            }
          }
        }
      }

      let newarr = new Array(this.colslength).fill([])
      let newarr2 = Array.from({ length: this.colslength }, () =>
        new Array(0).fill(0)
      )
      newarr.forEach((e, i) => {
        let ad = 0
        for (ad; ad < colKeys.length; ad++) {
          newarr2[i].push(colKeys[ad][i])
        }
      })
      let ae = 0
      let temarr2 = cloneDeep(newarr2)
      for (ae; ae < this.measurelength; ae++) {
        let af = 0
        for (af; af < newarr2.length; af++) {
          if (ae > 0) {
            newarr2[af] = newarr2[af].concat(temarr2[af])
          }
        }
      }

      temarr2 = []
      if (this.measurelength > 0) {
        let measurecolarr = Array.from({ length: 1 }, () =>
          new Array(0).fill(0)
        )
        measures.forEach((e, i) => {
          if (colscollength === 0) {
            colscollength = 1
          }
          let ag = 0
          for (ag; ag < colscollength; ag++) {
            measurecolarr[0].push(e.key)
          }
        })
        measurecolarr.forEach(e => {
          newarr2.unshift(e)
        })
      }

      // 这一行必须放在取行值的后面 因为避免多计算入row的数量
      newarr2 = rowkeyname.map((e, i) => {
        if (i === 0) {
          e = e.concat(newarr2[i])
          return e
        } else {
          return newarr2[i]
        }
      })

      // 按列数划分值为二维数组
      function arrToEllipse (num, arr) {
        if (num <= 0) {
          num = 1
        }
        const result = []
        arr.forEach((e, i) => {
          const page = Math.floor(i / num)
          if (!result[page]) {
            result[page] = []
          }
          result[page].push(e)
        })
        return result
      }
      values = values.map(e => {
        return arrToEllipse(colscollength, e)
      })

      let ah = 0
      for (ah; ah < values.length; ah++) {
        if (ah > 0) {
          values[ah].forEach((e, i) => {
            values[0][i] = values[0][i].concat(values[ah][i])
          })
        }
      }
      values = values[0]

      let sumrow = []
      if (this.columnsum && rowKeys.length > 0) {
        sumrow = values[0].map((col, i) => {
          return values.map(row => {
            return row[i]
          })
        })
        sumrow = sumrow.map(e => {
          return e.reduce((acc, cur) => {
            if (acc === null) {
              acc = 0
            }
            if (cur === null) {
              cur = 0
            }
            return Decimal.add(acc, cur).toNumber() || 0
          })
        })
        values.push(sumrow)
      }
      if (this.rowsum) {
        values = values.map(e => {
          e.push(
            e.reduce((acc, cur) => {
              if (acc === null) {
                acc = 0
              }
              if (cur === null) {
                cur = 0
              }
              return Decimal.add(acc, cur).toNumber() || 0
            })
          )
          return e
        })
      }

      values = values.map(e => {
        return e.map(p => {
          return numberGolbalFormat(this.formatNum, p)
        })
      })

      if (rowKeys.length > 0) {
        if (this.columnsum) {
          rowKeys.push([i18n.t('charts.attrs.sumcalc')])
        }
        values = values.map((e, i) => {
          return rowKeys[i].concat(e)
        })
      }

      if (this.measurelength > 0) {
        this.headrowlength = this.colslength + 1
      } else {
        this.headrowlength = this.colslength
      }

      this.rowcollength = rows.length
      if (values.length > 0) {
        this.bodyrowlength = values[0].length
      }

      // 假设相同字段都排列在一起
      let ai = 0
      let len = null
      if (values.length > 0) {
        len = values[0].length
      }
      let temvalues = []
      let valueslen = values.length
      if (this.columnsum) {
        valueslen = valueslen - 1
      }
      for (ai; ai < valueslen; ai++) {
        if (values[ai].length === len) {
          temvalues.push(values[ai])
          let aj = ai + 1
          for (aj; aj < valueslen; aj++) {
            if (values[ai][0] && values[aj].length === len) {
              if (values[ai][0] === values[aj][0]) {
                values[aj].shift()
                temvalues.push(values[aj])
              }
            }
          }
        }
      }
      if (this.columnsum) {
        temvalues.push(values[values.length - 1])
      }
      values = temvalues
      // 值只有在有列的情况下需要合并   列只有在两列以上的情况下第一列需要合并
      if (newarr2.length >= 2 && this.measurelength >= 1) {
        // 只有此时值是必须要合并的

        this.mcollength = newarr2[0].length - this.rowcollength
        let marr = []
        measures.forEach(e => {
          marr.push(e.key)
        })
        newarr2[0] = newarr2[0].splice(0, this.rowcollength).concat(marr)
      }

      if (this.colslength > 1) {
        let newarr2len = newarr2.map((e, i) => {
          return i
        })
        if (this.measurelength === 1) {
          let ak = 0
          let temdele = [[]]
          for (ak; ak < newarr2[1].length; ak++) {
            let pass = true
            temdele.forEach((tee, teei) => {
              if (tee.length > 0 && tee[0] === ak) {
                pass = false
              }
            })
            if (pass) {
              newarr2len.forEach((zzz, zzzi) => {
                if (zzz >= 1) {
                  newarr2[zzz][ak] = [newarr2[zzz][ak], 1]
                }
              })
              let ao = ak + 1
              for (ao; ao < newarr2[1].length; ao++) {
                if (newarr2[1][ao] === newarr2[1][ak][0]) {
                  newarr2len.forEach((zzz, zzzi) => {
                    if (zzz >= 1) {
                      newarr2[zzz][ak][1]++
                    }
                  })
                  temdele.push([ao, ak])
                }
              }
            }
          }

          for (let iiiix = newarr2[1].length - 1; iiiix > 0; iiiix--) {
            if (!(newarr2[1][iiiix] instanceof Array)) {
              newarr2[1].splice(iiiix, 1)
            }
          }
          let temdele2 = new Set()
          newarr2len.forEach((zzz, zzzi) => {
            if (zzz > 1) {
              newarr2[zzz].forEach((e, i) => {
                if (!(e instanceof Array)) {
                  temdele.forEach((te, tei) => {
                    if (te[0] && te[0] === i) {
                      newarr2[zzz][te[1]].push(e)
                      temdele2.add(i)
                    }
                  })
                }
              })
            }
          })
          newarr2len.forEach((ppp, pppi) => {
            if (ppp > 1) {
              for (let nnn = newarr2[ppp].length - 1; nnn >= 0; nnn--) {
                temdele2.forEach(mmm => {
                  if (mmm === nnn) {
                    newarr2[ppp].splice(nnn, 1)
                  }
                })
              }
            }
          })

          newarr2len.forEach((ppp, pppi) => {
            if (ppp > 1) {
              newarr2[ppp].forEach((e, i) => {
                e.splice(1, 1)
              })
              newarr2[ppp] = flatten(newarr2[ppp])
            }
          })
        } else if (this.measurelength > 1) {
          let newarr2len = newarr2.map((e, i) => {
            return i
          })
          let temdele = [[]]
          newarr2len.forEach((ppp, pppi) => {
            if (ppp >= 1) {
              let au = 0
              let newarr2length = newarr2[ppp].length
              let renum = newarr2length / this.measurelength
              let renum2 = renum
              let tem = []

              for (renum; renum <= newarr2length; renum += renum2) {
                let spicelen = newarr2[ppp].slice(au * renum2, renum)
                au++
                let aw = 0

                for (aw; aw < spicelen.length; aw++) {
                  let pass = true
                  temdele.forEach((tee, teei) => {
                    if (tee.length > 0 && tee[0] === aw) {
                      pass = false
                    }
                  })
                  if (pass) {
                    spicelen[aw] = [spicelen[aw], 1]
                    let ar = aw + 1
                    for (ar; ar < spicelen.length; ar++) {
                      if (spicelen[ar] === spicelen[aw][0]) {
                        spicelen[aw][1]++
                        // 此处要处理temdele
                        let temindex = temdele.findIndex(e => {
                          if (e[0]) {
                            return e[0] === ar
                          }
                        })
                        if (ppp === 1 && temindex === -1) {
                          temdele.push([ar, aw])
                        }
                      }
                    }
                  }
                }
                // 去除段非数组元素
                if (ppp === 1) {
                  for (let iiiix = spicelen.length - 1; iiiix > 0; iiiix--) {
                    if (!(spicelen[iiiix] instanceof Array)) {
                      spicelen.splice(iiiix, 1)
                    }
                  }
                }

                if (ppp > 1) {
                  // 此处对非合并项行进行处理
                  let temdele2 = new Set()
                  spicelen.forEach((e, i) => {
                    if (!(e instanceof Array)) {
                      temdele.forEach((te, tei) => {
                        if (te[0] && te[0] === i) {
                          spicelen[te[1]].push(e)
                          temdele2.add(i)
                        }
                      })
                    }
                  })
                  for (let nnn = spicelen.length - 1; nnn >= 0; nnn--) {
                    temdele2.forEach(mmm => {
                      if (mmm === nnn) {
                        spicelen.splice(nnn, 1)
                      }
                    })
                  }
                  spicelen.forEach((e, i) => {
                    e.splice(1, 1)
                  })

                  spicelen = flatten(spicelen)
                }

                tem = tem.concat(spicelen)
              }
              newarr2[ppp] = tem
            }
          })
        } else {
          let temdele = [[]]
          let newarr2len = newarr2.map((e, i) => {
            return i
          })
          newarr2len.forEach((ppp, pppi) => {
            let ap = this.rowcollength
            if (ppp > 0) {
              ap = 0
            }
            for (ap; ap < newarr2[ppp].length; ap++) {
              let pass = true
              temdele.forEach((tee, teei) => {
                let teecomp = tee[0]
                if (ppp > 0) {
                  teecomp = tee[0] - this.rowcollength
                }
                if (tee.length > 0 && teecomp === ap) {
                  pass = false
                }
              })
              if (pass) {
                newarr2[ppp][ap] = [newarr2[ppp][ap], 1]
                let aq = ap + 1
                for (aq; aq < newarr2[ppp].length; aq++) {
                  if (newarr2[ppp][aq] === newarr2[ppp][ap][0]) {
                    newarr2[ppp][ap][1]++
                    let temindex = temdele.findIndex(e => {
                      if (e[0]) {
                        return e[0] === aq
                      }
                    })
                    if (ppp === 0 && temindex === -1) {
                      temdele.push([aq, ap])
                    }
                  }
                }
              }
            }
            if (ppp === 0) {
              for (let iiiix = newarr2[ppp].length - 1; iiiix > this.rowcollength - 1; iiiix--) {
                if (!(newarr2[ppp][iiiix] instanceof Array)) {
                  newarr2[ppp].splice(iiiix, 1)
                }
              }
            }
            if (ppp > 0) {
              let temdele2 = new Set()
              newarr2[ppp].forEach((e, i) => {
                if (!(e instanceof Array)) {
                  temdele.forEach((te, tei) => {
                    if (te[0] && te[0] - this.rowcollength === i) {
                      newarr2[ppp][te[1] - this.rowcollength].push(e)
                      temdele2.add(i)
                    }
                  })
                }
              })
              for (let nnn = newarr2[ppp].length - 1; nnn >= 0; nnn--) {
                temdele2.forEach(mmm => {
                  if (mmm === nnn) {
                    newarr2[ppp].splice(nnn, 1)
                  }
                })
              }
              newarr2[ppp].forEach((e, i) => {
                e.splice(1, 1)
              })
              newarr2[ppp] = flatten(newarr2[ppp])
            }
          })
        }
      }

      if (this.rowsum) {
        if (newarr2.length > 0) {
          newarr2[0].push(i18n.t('charts.attrs.sumcalc'))
        }
      }
      this.heads = newarr2

      this.bodys = values
      /// //////////////////////////////////////////////////////////////
    },
    loadChart (dataParam) {
      this.srcdata = dataParam.srcdata
      if (dataParam.config) {
        this.formatNum = dataParam.config.formatterNum
        this.rowsum = dataParam.config.statisticalL
        this.columnsum = dataParam.config.statisticalC
        this.headerBGC = dataParam.config.headerBGC
        this.rowHeight = dataParam.config.rowHeight
      }

      this.cols = dataParam.cols || []
      this.rows = dataParam.rows || []
      this.vals = dataParam.vals || []

      tabledataSort(
        this.srcdata,
        this.rows,
        this.vals,
        this.cols,
        '',
        false,
        false
      )
      this.rendertable()
    },
    calcolspan: function (item, h, i, j) {
      if (
        this.heads.length >= 2 &&
        this.measurelength >= 1 &&
        i === 0 &&
        j >= this.rowcollength
      ) {
        if (h === i18n.t('charts.attrs.sumcalc')) {
          return 1
        } else {
          return this.mcollength / this.measurelength
        }
      }
      if (this.colslength > 1 && this.measurelength >= 1 && i === 1) {
        return h[1]
      }
      if (
        this.colslength > 1 &&
        this.measurelength < 1 &&
        i === 0 &&
        j >= this.rowcollength
      ) {
        return h[1]
      }
    },
    calcolspan2: function (u, v) {
      if (this.columnsum && u === this.bodys.length - 1 && v === 0) {
        return this.rowcollength
      }
    },
    calcrowspan2: function (unit, v, u) {
      let len = 1
      // 不存在行字段应考虑
      if (this.columnsum) {
        if (v === 0 && unit.length === this.bodyrowlength) {
          let uu = u + 1
          for (uu; uu < this.bodys.length; uu++) {
            if (this.bodys[uu].length !== this.bodyrowlength) {
              if (uu !== this.bodys.length - 1) {
                len++
              }
            } else {
              break
            }
          }
        }
      } else {
        if (v === 0 && unit.length === this.bodyrowlength) {
          let uu = u + 1
          for (uu; uu < this.bodys.length; uu++) {
            if (this.bodys[uu].length !== this.bodyrowlength) {
              len++
            } else {
              break
            }
          }
        }
      }
      return len
    },
    calcrowspan: function (i, j, item, h) {
      // 不存在行字段应考虑
      if (i === 0) {
        if (j < this.rowcollength) {
          return this.headrowlength
        }
        if (j === item.length - 1 && h === i18n.t('charts.attrs.sumcalc')) {
          return this.headrowlength
        }
      }
    }
  },
  mounted: function () {},
  data: function () {
    return {
      srcdata: [],
      cols: [],
      rows: [],
      vals: [],
      heads: [],
      bodys: [],
      headrowlength: 0, // table head 行长度
      mcollength: 0, // table head 值行长度
      bodyrowlength: 0, // table body 行长度
      rowcollength: 0, //  行字段长
      measurelength: 0, // 值字段长
      colslength: 0, // 列字段长
      rowsum: false,
      columnsum: false,
      formatNum: false,
      headerBGC: '#00BAFF',
      rowHeight: 0
    }
  }
}
</script>

<style lang="scss" scoped>
.cellborder {
  border: solid rgb(82, 87, 98);
  border-width: 0px 1px 1px 0px;
  padding: 5px 10px;
  text-align: center;
  vertical-align: middle;
  z-index: 1;
}
.pivottable {
  border: solid rgb(82, 87, 98);
  border-width: 1px 0px 0px 1px;
  white-space: nowrap;
  width: 100%;
  height: 100%;
  td,
  th {
    white-space: nowrap;
    text-overflow: ellipsis;
    line-height: 30px;
  }
}
.tbtr:nth-child(even) {
}
.trth {
  padding: 5px 10px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.trtd {
  padding: 5px 10px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
