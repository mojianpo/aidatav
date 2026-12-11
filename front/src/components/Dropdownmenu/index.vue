<script>
export default {
  render (createElement) {
    // eslint-disable-next-line no-unused-vars
    let options = {
      class: {
        treeWrap: true
      }
    }
    let getVNode = (dataArr) => {
      let childLiArr = []
      let ulOptions = {
        class: {
          itemWrap: true
        }
      }
      dataArr.forEach((item) => {
        let childTxt = null
        let childUl = null
        let childArr = []
        let childPOptions = {
          on: {
            click: this.showMenu
          },
          class: {
            txtWrap: true
          },
          attrs: {}
        }
        if (item.children) {
          childPOptions.class.darrow = true
        }
        let liOptions = {
          style: {
            marginLeft: '1em'
          },
          class: {
            active: item.id === this.$route.query.id
          }
        }
        if (item.name) {
          if (item.url) {
            childPOptions.attrs['data-json'] = JSON.stringify(item)
            childPOptions.attrs['title'] = item.name
          }
          childTxt = createElement('p', childPOptions, item.name)
          childArr.push(childTxt)
        }

        if (item.children) {
          childUl = getVNode(item.children)
          childArr.push(childUl)
        }
        childLiArr.push(createElement('li', liOptions, childArr))
      })
      return createElement('ul', ulOptions, childLiArr)
    }
    let vNode = getVNode(this.data)
    return createElement(
      'div',
      {
        attrs: { id: 'treeWrap' }
      },
      [vNode]
    )
  },

  props: {
    data: {
      type: Array,
      default () {
        return [ ]
      }
    }
  },
  data () {
    return { }
  },
  methods: {
    showMenu (e) {
      if (this.$el) {
        this.$el.querySelectorAll('p').forEach(e => {
          e.classList.remove('bgcolor')
        })
      }
      e.stopPropagation()
      let el = e.target.nextSibling
      let elown = e.target
      let json = elown.getAttribute('data-json')
      if (json) {
        let item = JSON.parse(json)
        if (item) {
          let url = item.url || ''
          if (item.typeid === 1 || item.typeid === '1' || item.typeid === 2 || item.typeid === '2') {
            this.$emit('gonewaddr', item)
            return
          }
          if (url && url.length > 0) {
            this.$emit('gonewaddr', item)
          }
        }
      }
      this.addClass(elown, 'bgcolor')
      let cc = 'darrow'
      if (!this.hasClass(elown, cc)) {
        this.delClass(elown, 'varrow')
        this.addClass(elown, 'darrow')
        this.dropUp(el)
      } else {
        this.delClass(elown, 'darrow')
        this.addClass(elown, 'varrow')
        this.dropDown(el)
      }
    },
    dropDown (el) {
      if (!el) {
        return
      }
      this.addClass(el, 'close')
    },
    dropUp (el) {
      if (!el) {
        return
      }
      this.delClass(el, 'close')
    },
    addClass (el, className) {
      if (!className || !el) return
      if (this.hasClass(el, className)) return
      el.className = (el.getAttribute('class') || '') + ' ' + className
    },
    hasClass (el, className) {
      return (el.getAttribute('class') || '').indexOf(className) > -1
    },
    delClass (el, className) {
      if (!className || !el) return
      if (!this.hasClass(el, className)) return

      let classArr = (el.className || '').split(' ')
      let index = classArr.indexOf(className)
      classArr.splice(index, 1)
      el.className = classArr.join(' ')
    },
    initHeight () {
      let items = this.$el.querySelectorAll('.itemWrap')
      if (items && items.length > 0) {
        items.forEach((item) => {
          this.addClass(item, 'close')
        })
        this.delClass(items[0], 'close')
      }
    }
  },
  mounted () {

  }
}
</script>
<style scoped>
ul,
li,
p {
  margin: 0;
  padding: 0;
  list-style: none;
  overflow: hidden;
  white-space:nowrap;

}
.txtWrap {
  color: #fff;
  text-decoration: none;
  cursor: pointer;
  font-size: 14px;
  line-height: 28px;
  display: block;
  padding: 10px 15px;
  position: relative;
  text-overflow: ellipsis;
}
.txtWrap:hover {
  background-image: url('../../assets/images/hoverbg.jpg');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center center;
}
.active {
    background-image: url('../../assets/images/hoverbg.jpg');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center center;
}
li {
  text-align: start;
}
.foo {
  background: #233;
}
.treeWrap {
  background-color: rgb(29,35,55);
}
.itemWrap {
  overflow: hidden;
}
.itemWrap.drop-active {
  transition: all 0.3s;
}
.itemWrap.close {
  position: absolute;
  opacity: 0;
  z-index: -10;
}

.darrow::after{
    content: '>';
    font-size: 1rem;
    right: 1.2rem;
    position: absolute;
    transform: rotate(90deg);
}
.varrow::after{
    content: '>';
    font-size: 1rem;
    right: 1.2rem;
    position: absolute;
}
.bgcolor {

}
</style>
