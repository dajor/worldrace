import { init as init0 } from '../vendor/threeCore';
import { init as init1 } from '../styles/themeAssets';
import { init as init2 } from '../data/noteAndSettingsBase';
import { init as init3 } from '../tracks/routeMaps';
import { init as init4 } from '../data/rallyCatalog';
import { init as init5 } from '../cars/carCatalog';
import { init as init6 } from '../codriver/notes';
import { init as init7 } from '../hud/hudModule';
import { init as init8 } from '../input/inputModule';
import { init as init9 } from '../game/driveSession';
import { init as init10 } from '../game/weekendAndFlow';
import { init as init11 } from '../ui/appUi';
import { init as init12 } from '../physics/damageStructure';
import { init as init13 } from '../physics/deformHelpers';
import { init as init14 } from '../physics/damageModel';
import { init as init15 } from '../physics/vehicle';
import { init as init16 } from '../tracks/trackDefs';
import { init as init17 } from '../tracks/stageBuilder';
import { init as init18 } from '../world/stageWorld';
import { init as init19 } from '../world/skyAndVegetation';
import { init as init20 } from '../cars/carVisuals';
import { init as init21 } from '../game/cameras';
import { init as init22 } from '../world/atmosphere';
import { init as init23 } from '../render/postProcessing';
import { init as init24 } from '../codriver/voice';
import { init as init25 } from '../game/replayAndLoaders';
import { init as init26 } from '../audio/audioEngine';
import { init as init27 } from '../game/theatre';
import { init as init28 } from '../platform/navigatorShim';
import { init as init29 } from '../game/qualityAndErrors';
import { init as init30 } from '../ui/chromeAndOverlays';
import { init as init31 } from '../game/testApi';
import { init as init32 } from '../bootstrap';
import { init as init33 } from '../world/customStages';

export function createRuntimeContext(): Record<string, any> {
  const ctx: Record<string, any> = Object.create(null);
  init0(ctx); // threeCore
  init1(ctx); // themeAssets
  init2(ctx); // noteAndSettingsBase
  init3(ctx); // routeMaps
  init4(ctx); // rallyCatalog
  init5(ctx); // carCatalog
  init6(ctx); // codriverNotes
  init7(ctx); // hudModule
  init8(ctx); // inputModule
  init9(ctx); // driveSession
  init10(ctx); // weekendAndFlow
  init11(ctx); // appUi
  init12(ctx); // damageStructure
  init13(ctx); // deformHelpers
  init14(ctx); // damageModel
  init15(ctx); // vehicle
  init16(ctx); // trackDefs
  init17(ctx); // stageBuilder
  init18(ctx); // stageWorld
  init19(ctx); // skyAndVegetation
  init20(ctx); // carVisuals
  init21(ctx); // cameras
  init22(ctx); // atmosphere
  init23(ctx); // postProcessing
  init24(ctx); // codriverVoice
  init25(ctx); // replayAndLoaders
  init26(ctx); // audioEngine
  init27(ctx); // theatre
  init28(ctx); // navigatorShim
  init29(ctx); // qualityAndErrors
  init30(ctx); // chromeAndOverlays
  init31(ctx); // testApi
  init33(ctx); // customStages
  init32(ctx); // bootstrap
  return ctx;
}
