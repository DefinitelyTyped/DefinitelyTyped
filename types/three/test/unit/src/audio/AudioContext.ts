import * as THREE from "three";

const context = new AudioContext();
THREE.AudioContext.setContext(context);

// getContext() returns the browser's AudioContext, not three's AudioContext class.
const native: AudioContext = THREE.AudioContext.getContext();
native.createGain();
