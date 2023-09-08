cc.Class({
  extends: cc.Component,
  
  /**
   * 开始答题
   */
  btn_start () {
    sceneManager.show('game', 1)
  }
})
