type Fields = Readonly<{stem:string; options:Readonly<Record<string,string>>; explanation:string}>;
type RecordV1 = Readonly<{englishStem:string; hi:Fields; pa:Fields}>;
import { GEO_PHY_NATIVE_CP001_V1 } from "./geo-phy-001-native-cp001-v1";
import { GEO_PHY_NATIVE_CP002_V1 } from "./geo-phy-001-native-cp002-v1";
import { GEO_PHY_NATIVE_CP003_V1 } from "./geo-phy-001-native-cp003-v1";
import { GEO_PHY_NATIVE_CP004_V1 } from "./geo-phy-001-native-cp004-v1";
import { GEO_PHY_NATIVE_CP005_V1 } from "./geo-phy-001-native-cp005-v1";
import { GEO_PHY_NATIVE_CP006_V1 } from "./geo-phy-001-native-cp006-v1";
import { GEO_PHY_NATIVE_CP007_V1 } from "./geo-phy-001-native-cp007-v1";
import { GEO_PHY_NATIVE_CP008_V1 } from "./geo-phy-001-native-cp008-v1";
import { GEO_PHY_NATIVE_CP009_V1 } from "./geo-phy-001-native-cp009-v1";
import { GEO_PHY_NATIVE_CP010_V1 } from "./geo-phy-001-native-cp010-v1";
import { GEO_PHY_NATIVE_CP011_V1 } from "./geo-phy-001-native-cp011-v1";
import { GEO_PHY_NATIVE_CP012_V1 } from "./geo-phy-001-native-cp012-v1";
export const GEO_PHY_NATIVE_FULL_V1: Readonly<Record<string,RecordV1>> = {
  ...GEO_PHY_NATIVE_CP001_V1,
  ...GEO_PHY_NATIVE_CP002_V1,
  ...GEO_PHY_NATIVE_CP003_V1,
  ...GEO_PHY_NATIVE_CP004_V1,
  ...GEO_PHY_NATIVE_CP005_V1,
  ...GEO_PHY_NATIVE_CP006_V1,
  ...GEO_PHY_NATIVE_CP007_V1,
  ...GEO_PHY_NATIVE_CP008_V1,
  ...GEO_PHY_NATIVE_CP009_V1,
  ...GEO_PHY_NATIVE_CP010_V1,
  ...GEO_PHY_NATIVE_CP011_V1,
  ...GEO_PHY_NATIVE_CP012_V1,
};
