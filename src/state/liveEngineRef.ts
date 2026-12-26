import type { FighterProfile, MatchEnvironment } from '../engine/tacticalTypes';
import type { BodyParams, JointAngles } from '../model/types';

/**
 * 可变引擎引用容器：
 * 所有高频滑块拖动（如拉头破姿力度、手腕往背后送、体格与体能）直接写入此 ref，
 * 由 Stage3D 的单一 requestAnimationFrame 帧驱动同步消费，零 React/DOM 整树重建延迟。
 */
export interface LiveEngineRef {
  mode: 'tactical' | 'sandbox';
  dirty3D: boolean;
  dirtyUI: boolean;
  lastUISyncMs: number;
  userProfile: FighterProfile;
  opponentProfile: FighterProfile;
  matchEnv: MatchEnvironment;
  pendingSeekSec: number | null;
  sandboxDirtySliders: boolean;
  sandboxSliders: Record<string, number>;
  sandboxBody: BodyParams;
  sandboxManualOffsets: Partial<Record<keyof JointAngles, number>>;
}

export function createLiveEngineRef(init: {
  mode: 'tactical' | 'sandbox';
  userProfile: FighterProfile;
  opponentProfile: FighterProfile;
  matchEnv: MatchEnvironment;
  sandboxSliders: Record<string, number>;
  sandboxBody: BodyParams;
}): LiveEngineRef {
  return {
    mode: init.mode,
    dirty3D: true,
    dirtyUI: true,
    lastUISyncMs: 0,
    userProfile: { ...init.userProfile },
    opponentProfile: { ...init.opponentProfile },
    matchEnv: { ...init.matchEnv },
    pendingSeekSec: null,
    sandboxDirtySliders: false,
    sandboxSliders: { ...init.sandboxSliders },
    sandboxBody: { ...init.sandboxBody },
    sandboxManualOffsets: {},
  };
}
