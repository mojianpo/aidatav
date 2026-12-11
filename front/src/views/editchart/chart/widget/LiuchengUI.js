
function LiuchengUI (obj) {
  this.obj = obj
  this.$timer = null
}

LiuchengUI.prototype.init = function () {
  if (this.$timer) {
    clearInterval(this.$timer)
  }
  this.$timer = null
}
LiuchengUI.prototype.disposeDom = function () {
  if (this.$timer) {
    clearInterval(this.$timer)
  }
  this.$timer = null
}

export { LiuchengUI }
