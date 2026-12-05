import type { CompetitionResearch } from '../../lib/competition-research-types';

import { research as r4c } from './items/4c';
import { research as aic } from './items/aic';
import { research as aliyunTianchi } from './items/aliyun-tianchi';
import { research as baiduStar } from './items/baidu-star';
import { research as bricsAi } from './items/brics-ai';
import { research as businessAgent } from './items/business-agent';
import { research as c4 } from './items/c4';
import { research as careerPlanning } from './items/career-planning';
import { research as ccfBlockchain } from './items/ccf-blockchain';
import { research as ccfCcsp } from './items/ccf-ccsp';
import { research as challengeAcademic } from './items/challenge-academic';
import { research as challengeBusiness } from './items/challenge-business';
import { research as chinaSoftwareCup } from './items/china-software-cup';
import { research as chineseRobotAi } from './items/chinese-robot-ai';
import { research as cic3sIot } from './items/cic-3s-iot';
import { research as ciscn } from './items/ciscn';
import { research as computerChallenge } from './items/computer-challenge';
import { research as cpMarket } from './items/cp-market';
import { research as crossStrait } from './items/cross-strait';
import { research as cumcm } from './items/cumcm';
import { research as dabcChain } from './items/dabc-chain';
import { research as datangCup } from './items/datang-cup';
import { research as digitalLiteracy } from './items/digital-literacy';
import { research as domesticSoftware } from './items/domestic-software';
import { research as ec3 } from './items/ec3';
import { research as embeddedChip } from './items/embedded-chip';
import { research as engineering } from './items/engineering';
import { research as fintechathonBcos } from './items/fintechathon-bcos';
import { research as h3cCup } from './items/h3c-cup';
import { research as huaweiIct } from './items/huawei-ict';
import { research as ican } from './items/ican';
import { research as icbcFintech } from './items/icbc-fintech';
import { research as icpc } from './items/icpc';
import { research as internetInnovation } from './items/internet-innovation';
import { research as iotDesign } from './items/iot-design';
import { research as iscIdent } from './items/isc-ident';
import { research as jxSciTech } from './items/jx-sci-tech';
import { research as lanqiao } from './items/lanqiao';
import { research as mathorcupBigdata } from './items/mathorcup-bigdata';
import { research as matihorse } from './items/matihorse';
import { research as mcmIcm } from './items/mcm-icm';
import { research as mooctest } from './items/mooctest';
import { research as ncdaMedia } from './items/ncda-media';
import { research as nuedc } from './items/nuedc';
import { research as openatom } from './items/openatom';
import { research as raicom } from './items/raicom';
import { research as servicesOutsourcing } from './items/services-outsourcing';
import { research as smartCar } from './items/smart-car';
import { research as statModel } from './items/stat-model';
import { research as swInnovation } from './items/sw-innovation';
import { research as systemCapability } from './items/system-capability';
import { research as tipdmCup } from './items/tipdm-cup';
import { research as wutongBigdata } from './items/wutong-bigdata';
import { research as zteChallenge } from './items/zte-challenge';

export const competitionResearch: Record<string, CompetitionResearch> = {
  '4c': r4c,
  aic,
  'aliyun-tianchi': aliyunTianchi,
  'baidu-star': baiduStar,
  'brics-ai': bricsAi,
  'business-agent': businessAgent,
  c4,
  'career-planning': careerPlanning,
  'ccf-blockchain': ccfBlockchain,
  'ccf-ccsp': ccfCcsp,
  'challenge-academic': challengeAcademic,
  'challenge-business': challengeBusiness,
  'china-software-cup': chinaSoftwareCup,
  'chinese-robot-ai': chineseRobotAi,
  'cic-3s-iot': cic3sIot,
  ciscn,
  'computer-challenge': computerChallenge,
  'cp-market': cpMarket,
  'cross-strait': crossStrait,
  cumcm,
  'dabc-chain': dabcChain,
  'datang-cup': datangCup,
  'digital-literacy': digitalLiteracy,
  'domestic-software': domesticSoftware,
  ec3,
  'embedded-chip': embeddedChip,
  engineering,
  'fintechathon-bcos': fintechathonBcos,
  'h3c-cup': h3cCup,
  'huawei-ict': huaweiIct,
  ican,
  'icbc-fintech': icbcFintech,
  icpc,
  'internet-innovation': internetInnovation,
  'iot-design': iotDesign,
  'isc-ident': iscIdent,
  'jx-sci-tech': jxSciTech,
  lanqiao,
  'mathorcup-bigdata': mathorcupBigdata,
  matihorse,
  'mcm-icm': mcmIcm,
  mooctest,
  'ncda-media': ncdaMedia,
  nuedc,
  openatom,
  raicom,
  'services-outsourcing': servicesOutsourcing,
  'smart-car': smartCar,
  'stat-model': statModel,
  'sw-innovation': swInnovation,
  'system-capability': systemCapability,
  'tipdm-cup': tipdmCup,
  'wutong-bigdata': wutongBigdata,
  'zte-challenge': zteChallenge,
};
