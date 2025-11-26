AFRAME.registerComponent('state-manager', {
  schema: {},

  init: function () {
    this.el.sceneEl.isBusy = false;
  },

  isBusy: function () {
    return this.el.sceneEl.isBusy;
  },

  setBusy: function (busy) {
    this.el.sceneEl.isBusy = busy;
  }
});
