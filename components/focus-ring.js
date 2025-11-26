AFRAME.registerComponent('focus-ring', {
  schema: {},

  init: function () {
    this.isFocused = false;
    this.isAnimating = false;

    // Store original transform
    this.originalPosition = this.el.object3D.position.clone();
    this.originalRotation = this.el.object3D.rotation.clone();
    this.originalScale = this.el.object3D.scale.clone();

    this.stateManager = this.el.sceneEl.components['state-manager'];

    this.onClick = this.onClick.bind(this);

    this.el.addEventListener('click', this.onClick);
  },

  onClick: function () {
    if (this.stateManager.isBusy() || this.isAnimating) return;

    if (!this.isFocused) {
      this.focusRing();
    }
  },

  focusRing: function () {
    this.isAnimating = true;
    this.stateManager.setBusy(true);
    this.isFocused = true;

    // Dispatch event to notify focused
    this.el.sceneEl.emit('ring-focused', { el: this.el });

    // Calculate target position (up and forward relative to current)
    const targetPosition = this.originalPosition.clone();
    targetPosition.y += 0.5;
    targetPosition.z -= 0.7;

    // Animate position, scale and rotation reset
    this.el.object3D.rotation.set(0, 0, 0);

    this.el.emit('animation__focus-start');

    this.el.setAttribute('animation__position', {
      property: 'position',
      to: `${targetPosition.x} ${targetPosition.y} ${targetPosition.z}`,
      dur: 800,
      easing: 'easeInOutQuad',
      startEvents: 'animation__focus-start',
      autoplay: true
    });

    this.el.setAttribute('animation__scale', {
      property: 'scale',
      to: `${this.originalScale.x * 1.2} ${this.originalScale.y * 1.2} ${this.originalScale.z * 1.2}`,
      dur: 800,
      easing: 'easeInOutQuad',
      startEvents: 'animation__focus-start',
      autoplay: true
    });

    // Listen for animation complete to clear busy state
    this.el.addEventListener('animationcomplete__position', () => {
      this.isAnimating = false;
      this.stateManager.setBusy(false);
    }, { once: true });
  },

  unfocusRing: function () {
    if (this.stateManager.isBusy() || this.isAnimating || !this.isFocused) return;

    this.isAnimating = true;
    this.stateManager.setBusy(true);

    this.el.emit('animation__unfocus-start');

    // Animate position, scale, and reset rotation smoothly to original
    this.el.setAttribute('animation__position', {
      property: 'position',
      to: `${this.originalPosition.x} ${this.originalPosition.y} ${this.originalPosition.z}`,
      dur: 800,
      easing: 'easeInOutQuad',
      startEvents: 'animation__unfocus-start',
      autoplay: true
    });

    this.el.setAttribute('animation__scale', {
      property: 'scale',
      to: `${this.originalScale.x} ${this.originalScale.y} ${this.originalScale.z}`,
      dur: 800,
      easing: 'easeInOutQuad',
      startEvents: 'animation__unfocus-start',
      autoplay: true
    });

    // Reset rotation to facing forward
    this.el.setAttribute('animation__rotation', {
      property: 'rotation',
      to: '0 0 0',
      dur: 800,
      easing: 'easeInOutQuad',
      startEvents: 'animation__unfocus-start',
      autoplay: true
    });

    this.el.addEventListener('animationcomplete__position', () => {
      this.isAnimating = false;
      this.isFocused = false;
      this.stateManager.setBusy(false);
      this.el.sceneEl.emit('ring-unfocused', { el: this.el });
    }, { once: true });
  },

  remove: function () {
    this.el.removeEventListener('click', this.onClick);
  }
});
