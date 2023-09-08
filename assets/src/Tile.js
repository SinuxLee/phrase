cc.Class({
  extends: cc.Component,

  properties: {
    bg: cc.Sprite,
    word: cc.Label
  },

  onClick () {
    if (this.click_func) {
      this.click_func(this)
    }
  }
})
