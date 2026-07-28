import { useCallback, useEffect, useRef } from 'react';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  VRMAnimationLoaderPlugin,
  createVRMAnimationClip,
  type VRMAnimation,
} from '@pixiv/three-vrm-animation';
import { VRMHumanBoneName, type VRM } from '@pixiv/three-vrm';
import * as THREE from 'three';
import { nextAnimation, type AnimationType } from '../animation-catalog';

function transitionSeconds(previous: AnimationType | null, next: AnimationType): number {
  if (previous === 'TALK' && next === 'IDLE') return 1.15;
  if (next === 'TALK') return 0.85;
  return 0.7;
}

function updateProceduralFallback(
  vrm: VRM,
  type: AnimationType,
  elapsed: number,
  delta: number,
) {
  const blend = 1 - Math.exp(-delta * 7);
  const speakingEnergy = type === 'TALK' ? 1 : 0;
  const breathing = Math.sin(elapsed * (1.65 + speakingEnergy * 0.9));
  const sway = Math.sin(elapsed * 0.72);

  const setRotation = (
    name: (typeof VRMHumanBoneName)[keyof typeof VRMHumanBoneName],
    x: number,
    y: number,
    z: number,
  ) => {
    const bone = vrm.humanoid.getNormalizedBoneNode(name);
    if (!bone) return;
    bone.rotation.x = THREE.MathUtils.lerp(bone.rotation.x, x, blend);
    bone.rotation.y = THREE.MathUtils.lerp(bone.rotation.y, y, blend);
    bone.rotation.z = THREE.MathUtils.lerp(bone.rotation.z, z, blend);
  };

  setRotation(
    VRMHumanBoneName.LeftUpperArm,
    0.04,
    0,
    1.34 - breathing * 0.025,
  );
  setRotation(
    VRMHumanBoneName.RightUpperArm,
    0.04,
    0,
    -1.34 + breathing * 0.025,
  );
  setRotation(
    VRMHumanBoneName.LeftLowerArm,
    0,
    -0.08,
    -0.08 - speakingEnergy * 0.04,
  );
  setRotation(
    VRMHumanBoneName.RightLowerArm,
    0,
    0.08,
    0.08 + speakingEnergy * 0.04,
  );
  setRotation(
    VRMHumanBoneName.Spine,
    breathing * 0.012,
    sway * 0.012,
    sway * 0.008,
  );
  setRotation(
    VRMHumanBoneName.Chest,
    breathing * (0.018 + speakingEnergy * 0.008),
    sway * 0.018,
    -sway * 0.012,
  );
  setRotation(
    VRMHumanBoneName.Head,
    breathing * 0.012,
    sway * (0.045 + speakingEnergy * 0.018),
    Math.sin(elapsed * 0.51) * 0.018,
  );
}

export function useVrmAnimation(vrm: VRM | null) {
  const mixer = useRef<THREE.AnimationMixer | null>(null);
  const current = useRef<THREE.AnimationAction | null>(null);
  const currentType = useRef<AnimationType | null>(null);
  const fallbackElapsed = useRef(0);
  const cache = useRef(new Map<string, VRMAnimation>());
  const previousAnimation = useRef(new Map<AnimationType, string>());
  const requestGeneration = useRef(0);

  useEffect(() => {
    if (!vrm) return;
    const animationHistory = previousAnimation.current;
    mixer.current = new THREE.AnimationMixer(vrm.scene);
    fallbackElapsed.current = 0;
    return () => {
      mixer.current?.stopAllAction();
      mixer.current = null;
      current.current = null;
      currentType.current = null;
      fallbackElapsed.current = 0;
      animationHistory.clear();
    };
  }, [vrm]);

  const load = useCallback(async (path: string) => {
    const cached = cache.current.get(path);
    if (cached) return cached;
    const loader = new GLTFLoader();
    loader.register((parser) => new VRMAnimationLoaderPlugin(parser));
    const gltf = await loader.loadAsync(`./assets/animations/${path}`);
    const animation = gltf.userData.vrmAnimations?.[0] as VRMAnimation | undefined;
    if (!animation) throw new Error(`No VRM animation found in ${path}`);
    cache.current.set(path, animation);
    return animation;
  }, []);

  const play = useCallback(
    async (type: AnimationType) => {
      if (!vrm || !mixer.current) return;
      const generation = ++requestGeneration.current;
      currentType.current = type;
      try {
        const path = nextAnimation(
          type,
          previousAnimation.current.get(type) ?? null,
        );
        previousAnimation.current.set(type, path);
        const animation = await load(path);
        if (generation !== requestGeneration.current || !mixer.current) return;
        const action = mixer.current.clipAction(createVRMAnimationClip(animation, vrm));
        const fadeSeconds = transitionSeconds(currentType.current, type);
        current.current?.fadeOut(fadeSeconds);
        action
          .reset()
          .setLoop(THREE.LoopRepeat, Infinity)
          .setEffectiveWeight(1)
          .fadeIn(fadeSeconds)
          .play();
        current.current = action;
        currentType.current = type;
      } catch (error) {
        current.current?.stop();
        current.current = null;
        fallbackElapsed.current = 0;
        console.warn('[persona] animation load failed', error);
      }
    },
    [load, vrm],
  );

  const update = useCallback(
    (delta: number) => {
      if (current.current) {
        mixer.current?.update(delta);
        return;
      }
      if (!vrm) return;
      fallbackElapsed.current += delta;
      updateProceduralFallback(
        vrm,
        currentType.current ?? 'IDLE',
        fallbackElapsed.current,
        delta,
      );
    },
    [vrm],
  );
  return { play, update };
}
