AFRAME.registerComponent('drag-rotate', {
  schema: {},

  init: function () {
    this.dragging = false;
    this.previousX = 0;
    this.rotationY = 0;

    this.focusRing = this.el.components['focus-ring'];
    this.stateManager = this.el.sceneEl.components['state-manager'];

    this.onMouseDown = this.onMouseDown.bind(this);
    this.onMouseMove = this.onMouseMove.bind(this);
    this.onMouseUp = this.onMouseUp.bind(this);

    this.onTouchStart = this.onTouchStart.bind(this);
    this.onTouchMove = this.onTouchMove.bind(this);
    this.onTouchEnd = this.onTouchEnd.bind(this);

    this.el.addEventListener('mousedown', this.onMouseDown);
    window.addEventListener('mouseup', this.onMouseUp);
    window.addEventListener('mousemove', this.onMouseMove);

    this.el.addEventListener('touchstart', this.onTouchStart, { passive: false });
    window.addEventListener('touchend', this.onTouchEnd);
    window.addEventListener('touchmove', this.onTouchMove, { passive: false });
  },

  onMouseDown: function (evt) {
    if (!this.focusRing || !this.focusRing.isFocused) return;
    if (this.stateManager.isBusy()) return;

    this.dragging = true;
    this.previousX = evt.clientX;
    evt.preventDefault();
  },

  onMouseMove: function (evt) {
    if (!this.dragging) return;
    if (!this.focusRing || !this.focusRing.isFocused) return;
    if (this.stateManager.isBusy()) return;

    const deltaX = evt.clientX - this.previousX;
    this.previousX = evt.clientX;

    this.rotationY += deltaX * 0.5; // Adjust sensitivity as needed

    this.el.object3D.rotation.y = THREE.MathUtils.degToRad(this.rotationY);
  },

  onMouseUp: function () {
    this.dragging = false;
  },

  onTouchStart: function (evt) {
    if (!this.focusRing || !this.focusRing.isFocused) return;
    if (this.stateManager.isBusy()) return;
    if (evt.touches.length !== 1) return;

    this.dragging = true;
    this.previousX = evt.touches[0].clientX;
    evt.preventDefault();
  },

  onTouchMove: function (evt) {
    if (!this.dragging) return;
    if (!this.focusRing || !this.focusRing.isFocused) return;
    if (this.stateManager.isBusy()) return;
    if (evt.touches.length !== 1) return;

    const deltaX = evt.touches[0].clientX - this.previousX;
    this.previousX = evt.touches[0].clientX;

    this.rotationY += deltaX * 0.5; // Sensitivity

    this.el.object3D.rotation.y = THREE.MathUtils.degToRad(this.rotationY);

    evt.preventDefault();
  },

  onTouchEnd: function () {
    this.dragging = false;
  },

  remove: function () {
    this.el.removeEventListener('mousedown', this.onMouseDown);
    window.removeEventListener('mouseup', this.onMouseUp);
    window.removeEventListener('mousemove', this.onMouseMove);

    this.el.removeEventListener('touchstart', this.onTouchStart);
    window.removeEventListener('touchend', this.onTouchEnd);
    window.removeEventListener('touchmove', this.onTouchMove);
  }
});
