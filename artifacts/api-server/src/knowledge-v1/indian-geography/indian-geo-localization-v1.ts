Warning: truncated output (original token count: 61914)
Total output lines: 1716

import { GEO_PHY_NATIVE_STEMS_V1 } from "./geo-phy-001-native-stems-v1";
import { indianGeoNativeResidueCountV1 } from "./native/native-record-v1";
import { hasIndianGeoNativeRecordV1, localizeIndianGeoNativeV1 } from "./native/indian-geo-native-v1";
import { GEO_MIN_NATIVE_STEMS_V1 } from "./geo-min-001-native-stems-v1";
import { GEO_LOC_CP001_NATIVE_V1 } from "./location-extent-neighbours/geo-loc-001-native-cp001-v1";
import { GEO_LOC_CP002_NATIVE_STEMS_V1 } from "./location-extent-neighbours/geo-loc-001-native-cp002-stems-v1";
import { GEO_LOC_CP003_NATIVE_STEMS_V1 } from "./location-extent-neighbours/geo-loc-001-native-cp003-stems-v1";
import { GEO_LOC_CP004_NATIVE_STEMS_V1 } from "./location-extent-neighbours/geo-loc-001-native-cp004-stems-v1";
import { GEO_LOC_CP005_NATIVE_STEMS_V1 } from "./location-extent-neighbours/geo-loc-001-native-cp005-stems-v1";
import { GEO_LOC_CP006_NATIVE_STEMS_V1 } from "./location-extent-neighbours/geo-loc-001-native-cp006-stems-v1";
import { GEO_LOC_CP007_NATIVE_STEMS_V1 } from "./location-extent-neighbours/geo-loc-001-native-cp007-stems-v1";
import { GEO_LOC_CP008_NATIVE_STEMS_V1 } from "./location-extent-neighbours/geo-loc-001-native-cp008-stems-v1";
import { GEO_LOC_CP009_NATIVE_STEMS_V1 } from "./location-extent-neighbours/geo-loc-001-native-cp009-stems-v1";
import { GEO_LOC_CP010_NATIVE_STEMS_V1 } from "./location-extent-neighbours/geo-loc-001-native-cp010-stems-v1";
import { GEO_LOC_CP011_NATIVE_STEMS_V1 } from "./location-extent-neighbours/geo-loc-001-native-cp011-stems-v1";
import { GEO_LOC_CP012_NATIVE_STEMS_V1 } from "./location-extent-neighbours/geo-loc-001-native-cp012-stems-v1";
import { GEO_LOC_NATIVE_EXPLANATION_GROUPS_V1 } from "./location-extent-neighbours/geo-loc-001-native-explanation-groups-v1";
import { GEO_LOC_NATIVE_OPTIONS_V1 } from "./location-extent-neighbours/geo-loc-001-native-options-v1";
import { GEO_LOC_NATIVE_OPTION_REVIEW_V1 } from "./location-extent-neighbours/geo-loc-001-native-option-review-v1";
import { localizeGeoSoi001ExactCp001PartA } from "./soils/geo-soi-001-localization-cp001-part-a-v1";
import { localizeGeoSoi001ExactCp001PartB } from "./soils/geo-soi-001-localization-cp001-part-b-v1";
import { localizeGeoSoi001ExactCp001PartC } from "./soils/geo-soi-001-localization-cp001-part-c-v1";
import { localizeGeoSoi001ExactCp002PartA } from "./soils/geo-soi-001-localization-cp002-part-a-v1";
import { localizeGeoSoi001ExactCp002PartB } from "./soils/geo-soi-001-localization-cp002-part-b-v1";
import { localizeGeoSoi001ExactCp002PartC } from "./soils/geo-soi-001-localization-cp002-part-c-v1";
import { localizeGeoSoi001ExactCp003PartA } from "./soils/geo-soi-001-localization-cp003-part-a-v1";
import { localizeGeoSoi001ExactCp003PartB } from "./soils/geo-soi-001-localization-cp003-part-b-v1";
import { localizeGeoSoi001ExactCp003PartC } from "./soils/geo-soi-001-localization-cp003-part-c-v1";
import {
  GEO_WAT_001_CP001_HINDI_LOCALIZATION_V1,
  GEO_WAT_001_CP001_PUNJABI_LOCALIZATION_V1,
} from "./water-resources/geo-wat-001-localization-cp001-v1";
import { localizeGeoWat001ExactCp002 } from "./water-resources/geo-wat-001-localization-cp002-v1";
import { localizeGeoWat001ExactCp003 } from "./water-resources/geo-wat-001-localization-cp003-v1";
import { localizeGeoWat001ExactCp004 } from "./water-resources/geo-wat-001-localization-cp004-v1";
import { localizeGeoLnd001ExactCp001 } from "./land-resources/geo-lnd-001-localization-cp001-v1";
import { localizeGeoLnd001ExactCp002 } from "./land-resources/geo-lnd-001-localization-cp002-v1";
import { localizeGeoLnd001ExactCp003 } from "./land-resources/geo-lnd-001-localization-cp003-v1";
import { localizeGeoHaz001ExactCp001 } from "./natural-hazards/geo-haz-001-localization-cp001-v1";
import { localizeGeoHaz001ExactCp002 } from "./natural-hazards/geo-haz-001-localization-cp002-v1";
import { localizeGeoHaz001ExactCp003 } from "./natural-hazards/geo-haz-001-localization-cp003-v1";
import { localizeGeoHaz001ExactCp004 } from "./natural-hazards/geo-haz-001-localization-cp004-v1";
import { localizeGeoPln001ExactCp001 } from "./regional-planning/geo-pln-001-localization-cp001-v1";
import { localizeGeoPln001ExactCp002 } from "./regional-planning/geo-pln-001-localization-cp002-v1";
import { localizeGeoPln001ExactCp003 } from "./regional-planning/geo-pln-001-localization-cp003-v1";
import { localizeGeoPop001ExactCp001PartA } from "./population-settlements/geo-pop-001-localization-cp001-part-a-v1";
import { localizeGeoPop001ExactCp001PartB } from "./population-settlements/geo-pop-001-localization-cp001-part-b-v1";
import { localizeGeoPop001ExactCp002PartA } from "./population-settlements/geo-pop-001-localization-cp002-part-a-v1";
import { localizeGeoPop001ExactCp002PartB } from "./population-settlements/geo-pop-001-localization-cp002-part-b-v1";
import { localizeGeoPop001ExactCp002PartC } from "./population-settlements/geo-pop-001-localization-cp002-part-c-v1";
import { localizeGeoPop001ExactCp002PartD } from "./population-settlements/geo-pop-001-localization-cp002-part-d-v1";
import { localizeGeoPop001ExactCp003PartA } from "./population-settlements/geo-pop-001-localization-cp003-part-a-v1";
import { localizeGeoPop001ExactCp003PartB } from "./population-settlements/geo-pop-001-localization-cp003-part-b-v1";
import { localizeGeoPop001ExactCp003PartC } from "./population-settlements/geo-pop-001-localization-cp003-part-c-v1";
import { localizeGeoPop001ExactCp004PartA } from "./population-settlements/geo-pop-001-localization-cp004-part-a-v1";
import { localizeGeoPop001ExactCp004PartB } from "./population-settlements/geo-pop-001-localization-cp004-part-b-v1";
import { localizeGeoPop001ExactCp004PartC } from "./population-settlements/geo-pop-001-localization-cp004-part-c-v1";
import { localizeGeoPop001ExactCp005PartA } from "./population-settlements/geo-pop-001-localization-cp005-part-a-v1";
import { localizeGeoPop001ExactCp005PartB } from "./population-settlements/geo-pop-001-localization-cp005-part-b-v1";
import { localizeGeoPop001ExactCp005PartC } from "./population-settlements/geo-pop-001-localization-cp005-part-c-v1";
import { localizeGeoTrn001Cp001PartA } from "./transport-communication/geo-trn-001-localization-cp001-part-a-v1";
import { localizeGeoTrn001Cp001PartB } from "./transport-communication/geo-trn-001-localization-cp001-part-b-v1";
import { localizeGeoTrn001Cp002PartA } from "./transport-communication/geo-trn-001-localization-cp002-part-a-v1";
import { localizeGeoTrn001Cp002PartB } from "./transport-communication/geo-trn-001-localization-cp002-part-b-v1";
import { localizeGeoTrn001Cp003PartA } from "./transport-communication/geo-trn-001-localization-cp003-part-a-v1";
import { localizeGeoTrn001Cp003PartB } from "./transport-communication/geo-trn-001-localization-cp003-part-b-v1";
import { localizeGeoTrn001Cp004PartA } from "./transport-communication/geo-trn-001-localization-cp004-part-a-v1";
import { localizeGeoTrn001Cp004PartB } from "./transport-communication/geo-trn-001-localization-cp004-part-b-v1";
import { localizeGeoTrn001Cp005PartA } from "./transport-communication/geo-trn-001-localization-cp005-part-a-v1";
import { localizeGeoTrn001Cp005PartB } from "./transport-communication/geo-trn-001-localization-cp005-part-b-v1";
import { GEO_TRN_NATIVE_OPTIONS_V1 } from "./transport-communication/geo-trn-001-native-options-v1";
import { GEO_TRN_NATIVE_OPTIONS_MORE_V1 } from "./transport-communication/geo-trn-001-native-options-more-v1";

export type IndianGeoLocalizationLanguageV1 = "en" | "hi" | "pa";
type CanonicalQuestion = Readonly<{
  questionId: string;
  qlId: string;
  stem: string;
  options: readonly string[];
  correctIndex: number;
  canonicalAnswer: string;
  explanation: string;
}>;

export type IndianGeoLocalizedQuestionV1 = Readonly<{
  stem: string;
  options: readonly string[];
  canonicalAnswer: string;
  explanation: string;
}>;

const WATER_CP001_EXACT = {
  hi: new Map(GEO_WAT_001_CP001_HINDI_LOCALIZATION_V1.map((q) => [q.sourceQuestionId, q] as const)),
  pa: new Map(GEO_WAT_001_CP001_PUNJABI_LOCALIZATION_V1.map((q) => [q.sourceQuestionId, q] as const)),
} as const;

const EXACT: Record<"hi"|"pa", Record<string,string>> = {
  hi: {
    "Both I and II are correct":"I और II दोनों सही हैं",
    "Only I is correct":"केवल I सही है",
    "Only II is correct":"केवल II सही है",
    "Neither I nor II is correct":"न तो I और न ही II सही है",
    "All of the above":"उपरोक्त सभी",
    "None of the above":"उपरोक्त में से कोई नहीं",
    "I, II and III":"I, II और III",
    "I and II only":"केवल I और II",
    "II and III only":"केवल II और III",
    "I and III only":"केवल I और III",
    "All three are correct":"तीनों सही हैं",
  },
  pa: {
    "Both I and II are correct":"I ਅਤੇ II ਦੋਵੇਂ ਸਹੀ ਹਨ",
    "Only I is correct":"ਕੇਵਲ I ਸਹੀ ਹੈ",
    "Only II is correct":"ਕੇਵਲ II ਸਹੀ ਹੈ",
    "Neither I nor II is correct":"ਨਾ I ਅਤੇ ਨਾ ਹੀ II ਸਹੀ ਹੈ",
    "All of the above":"ਉਪਰੋਕਤ ਸਾਰੇ",
    "None of the above":"ਉਪਰੋਕਤ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ",
    "I, II and III":"I, II ਅਤੇ III",
    "I and II only":"ਕੇਵਲ I ਅਤੇ II",
    "II and III only":"ਕੇਵਲ II ਅਤੇ III",
    "I and III only":"ਕੇਵਲ I ਅਤੇ III",
    "All three are correct":"ਤਿੰਨੇ ਸਹੀ ਹਨ",
  },
};

const TERMS: Record<"hi"|"pa", Record<string,string>> = {
  hi: {
    "Jammu and Kashmir":"जम्मू और कश्मीर","Himachal Pradesh":"हिमाचल प्रदेश","Uttarakhand":"उत्तराखंड",
    "Arunachal Pradesh":"अरुणाचल प्रदेश","Andhra Pradesh":"आंध्र प्रदेश","Madhya Pradesh":"मध्य प्रदेश",
    "Uttar Pradesh":"उत्तर प्रदेश","West Bengal":"पश्चिम बंगाल","Tamil Nadu":"तमिलनाडु","Maharashtra":"महाराष्ट्र",
    "Chhattisgarh":"छत्तीसगढ़","Jharkhand":"झारखंड","Rajasthan":"राजस्थान","Gujarat":"गुजरात","Punjab":"पंजाब",
    "Haryana":"हरियाणा","Kerala":"केरल","Karnataka":"कर्नाटक","Odisha":"ओडिशा","Assam":"असम","Bihar":"बिहार",
    "Sikkim":"सिक्किम","Manipur":"मणिपुर","Meghalaya":"मेघालय","Mizoram":"मिजोरम","Nagaland":"नागालैंड",
    "Tripura":"त्रिपुरा","Goa":"गोवा","Telangana":"तेलंगाना","Ladakh":"लद्दाख","Delhi":"दिल्ली","Chandigarh":"चंडीगढ़",
    "Puducherry":"पुदुचेरी","Lakshadweep":"लक्षद्वीप","Andaman and Nicobar Islands":"अंडमान और निकोबार द्वीपसमूह",
    "Ganga":"गंगा","Yamuna":"यमुना","Brahmaputra":"ब्रह्मपुत्र","Indus":"सिंधु","Sutlej":"सतलुज","Beas":"ब्यास","Ravi":"रावी",
    "Chenab":"चिनाब","Jhelum":"झेलम","Narmada":"नर्मदा","Tapi":"ताप्ती","Godavari":"गोदावरी","Krishna":"कृष्णा",
    "Kaveri":"कावेरी","Mahanadi":"महानदी","Damodar":"दामोदर","Son":"सोन","Chambal":"चंबल","Luni":"लूनी","Teesta":"तीस्ता",
    "Sabarmati":"साबरमती","Periyar":"पेरियार","Tungabhadra":"तुंगभद्रा","Bhagirathi":"भागीरथी","Alaknanda":"अलकनंदा",
    "Himalaya":"हिमालय","Himalayas":"हिमालय","Western Ghats":"पश्चिमी घाट","Eastern Ghats":"पूर्वी घाट",
    "Aravalli":"अरावली","Vindhya":"विंध्य","Satpura":"सतपुड़ा","Nilgiri Hills":"नीलगिरि पहाड़ियाँ",
    "Deccan Plateau":"दक्कन का पठार","Chota Nagpur Plateau":"छोटानागपुर पठार","Malwa Plateau":"मालवा पठार",
    "Indo-Gangetic Plain":"सिंधु-गंगा का मैदान","Northern Plains":"उत्तरी मैदान","Coastal Plains":"तटीय मैदान",
    "Thar Desert":"थार मरुस्थल","Western Coastal Plain":"पश्चिमी तटीय मैदान","Eastern Coastal Plain":"पूर्वी तटीय मैदान",
    "Bay of Bengal":"बंगाल की खाड़ी","Arabian Sea":"अरब सागर","Indian Ocean":"हिंद महासागर",
    "Southwest Monsoon":"दक्षिण-पश्चिम मानसून","Northeast Monsoon":"उत्तर-पूर्व मानसून","retreating monsoon":"लौटता मानसून",
    "monsoon":"मानसून","rainfall":"वर्षा","temperature":"तापमान","humidity":"आर्द्रता","cyclone":"चक्रवात","drought":"सूखा",
    "flood":"बाढ़","earthquake":"भूकंप","landslide":"भूस्खलन","tsunami":"सुनामी","disaster management":"आपदा प्रबंधन",
    "alluvial soil":"जलोढ़ मिट्टी","black soil":"काली मिट्टी","red soil":"लाल मिट्टी","laterite soil":"लेटराइट मिट्टी",
    "arid soil":"शुष्क मिट्टी","forest soil":"वन मिट्टी","soil erosion":"मृदा अपरदन","soil conservation":"मृदा संरक्षण",
    "rice":"चावल","wheat":"गेहूँ","maize":"मक्का","millets":"मोटे अनाज","cotton":"कपास","jute":"जूट","sugarcane":"गन्ना","groundnut":"मूंगफली","mustard":"सरसों","soybean":"सोयाबीन","jowar":"ज्वार","bajra":"बाजरा","gram":"चना",
    "tea":"चाय","coffee":"कॉफी","rubber":"रबर","pulses":"दलहन","oilseeds":"तिलहन","Kharif":"खरीफ","Rabi":"रबी","Zaid":"जायद",
    "irrigation":"सिंचाई","groundwater":"भूजल","canal irrigation":"नहर सिंचाई","tank irrigation":"टैंक सिंचाई",
    "drip irrigation":"ड्रिप सिंचाई","sprinkler irrigation":"स्प्रिंकलर सिंचाई","rainwater harvesting":"वर्षा जल संचयन",
    "watershed management":"जलागम प्रबंधन","water scarcity":"जल की कमी","water conservation":"जल संरक्षण",
    "hydroelectric power":"जलविद्युत","multipurpose project":"बहुउद्देशीय परियोजना","river-valley project":"नदी-घाटी परियोजना",
    "Bhakra-Nangal":"भाखड़ा-नांगल","Hirakud":"हीराकुंड","Tehri":"टिहरी","Sardar Sarovar":"सरदार सरोवर",
    "Nagarjuna Sagar":"नागार्जुन सागर","Damodar Valley Project":"दामोदर घाटी परियोजना",
    "aluminium":"एल्यूमिनियम","alumina":"एल्यूमिना","port hinterland":"बंदरगाह पृष्ठप्रदेश","iron and steel industry":"लौह-इस्पात उद्योग","cotton textile industry":"सूती वस्त्र उद्योग","jute industry":"जूट उद्योग",
    "sugar industry":"चीनी उद्योग","information technology":"सूचना प्रौद्योगिकी","petrochemical industry":"पेट्रो-रसायन उद्योग",
    "industrial location":"औद्योगिक अवस्थिति","raw material":"कच्चा माल","market":"बाजार","power supply":"ऊर्जा आपूर्ति",
    "railway":"रेलमार्ग","railways":"रेलमार्ग","road transport":"सड़क परिवहन","national highway":"राष्ट्रीय राजमार्ग",
    "inland waterways":"अंतर्देशीय जलमार्ग","port":"बंदरगाह","ports":"बंदरगाह","air transport":"हवाई परिवहन",
    "Golden Quadrilateral":"स्वर्णिम चतुर्भुज","North-South Corridor":"उत्तर-दक्षिण गलियारा","East-West Corridor":"पूर्व-पश्चिम गलियारा",
    "population density":"जनसंख्या घनत्व","population distribution":"जनसंख्या वितरण","population growth":"जनसंख्या वृद्धि",
    "sex ratio":"लिंगानुपात","literacy":"साक्षरता","urbanisation":"शहरीकरण","migration":"प्रवास","settlement":"बस्ती",
    "rural settlement":"ग्रामीण बस्ती","urban settlement":"शहरी बस्ती","census":"जनगणना",
    "land degradation":"भूमि क्षरण","land use":"भूमि उपयोग","wasteland":"बंजर भूमि","forest cover":"वन आवरण",
    "regional planning":"क्षेत्रीय नियोजन","planning region":"नियोजन क्षेत्र","resource planning":"संसाधन नियोजन",
    "neighbouring country":"पड़ोसी देश","international boundary":"अंतरराष्ट्रीय सीमा","coastline":"समुद्र तटरेखा",
    "latitudinal extent":"अक्षांशीय विस्तार","longitudinal extent":"देशांतर विस्तार","Standard Meridian":"मानक मध्याह्न रेखा",
    "Tropic of Cancer":"कर्क रेखा","Indian Standard Time":"भारतीय मानक समय",
    "evergreen forest":"सदाबहार वन","deciduous forest":"पर्णपाती वन","thorn forest":"कांटेदार वन","mangrove forest":"मैंग्रोव वन","tropical evergreen forest":"उष्णकटिबंधीय सदाबहार वन","tropical deciduous forest":"उष्णकटिबंधीय पर्णपाती वन","tropical thorn forest":"उष्णकटिबंधीय कांटेदार वन","scrub":"झाड़ीदार वनस्पति","teak":"सागौन","sal":"साल","fir":"फर","spruce":"स्प्रूस","acacia":"बबूल","babool":"बबूल","Nilgai":"नीलगाय","Gir Forest":"गिर वन","Royal Bengal Tiger":"रॉयल बंगाल टाइगर",
    "wildlife sanctuary":"वन्यजीव अभयारण्य","national park":"राष्ट्रीय उद्यान","biosphere reserve":"जैवमंडल आरक्षित क्षेत्र",
    "biodiversity":"जैव विविधता","natural vegetation":"प्राकृतिक वनस्पति","forest":"वन","forests":"वन",
    "drainage basin":"अपवाह बेसिन","river basin":"नदी बेसिन","tributary":"सहायक नदी","delta":"डेल्टा","estuary":"मुहाना",
    "perennial river":"बारहमासी नदी","peninsular river":"प्रायद्वीपीय नदी","Himalayan river":"हिमालयी नदी","Tawa":"तवा","Guru Shikhar":"गुरु शिखर",
    "mineral":"खनिज","minerals":"खनिज","ore":"अयस्क","ores":"अयस्क","iron ore":"लौह अयस्क","manganese":"मैंगनीज","bauxite":"बॉक्साइट","mica":"अभ्रक","limestone":"चूना पत्थर","chromite":"क्रोमाइट","copper":"तांबा","lead":"सीसा","zinc":"जस्ता","gold":"सोना","silver":"चांदी","coal":"कोयला","lignite":"लिग्नाइट","petroleum":"पेट्रोलियम","natural gas":"प्राकृतिक गैस","uranium":"यूरेनियम","thorium":"थोरियम","atomic mineral":"परमाणु खनिज","metallic mineral":"धात्विक खनिज","non-metallic mineral":"अधात्विक खनिज","ferrous mineral":"लौह खनिज","non-ferrous mineral":"अलौह खनिज","energy resource":"ऊर्जा संसाधन","energy resources":"ऊर्जा संसाधन","conventional energy":"परंपरागत ऊर्जा","non-conventional energy":"गैर-परंपरागत ऊर्जा","renewable energy":"नवीकरणीय ऊर्जा","solar energy":"सौर ऊर्जा","wind energy":"पवन ऊर्जा","thermal power":"ताप विद्युत","nuclear power":"परमाणु ऊर्जा","hydel power":"जलविद्युत","coalfield":"कोयला क्षेत्र","coalfields":"कोयला क्षेत्र","oilfield":"तेल क्षेत्र","oil fields":"तेल क्षेत्र","refinery":"रिफाइनरी","refineries":"रिफाइनरियाँ","mining":"खनन","mine":"खदान","mines":"खदानें","reserve":"भंडार","reserves":"भंडार","deposit":"निक्षेप","deposits":"निक्षेप","belt":"पट्टी","mineral belt":"खनिज पट्टी","Gondwana coal":"गोंडवाना कोयला","Tertiary coal":"टर्शियरी कोयला","Jharia":"झरिया","Raniganj":"रानीगंज","Bokaro":"बोकारो","Korba":"कोरबा","Talcher":"तालचर","Singrauli":"सिंगरौली","Digboi":"डिगबोई","Mumbai High":"मुंबई हाई","Ankleshwar":"अंकलेश्वर","Neyveli":"नेवेली","Kudremukh":"कुद्रेमुख","Bailadila":"बैलाडीला","Singhbhum":"सिंहभूम","Sukinda":"सुकिंदा","Khetri":"खेतड़ी","Kolar":"कोलार","Hutti":"हुट्टी","Monazite":"मोनाज़ाइट","monazite":"मोनाज़ाइट","Ilmenite":"इल्मेनाइट","ilmenite":"इल्मेनाइट","beach sands":"तटीय बालू","mineral sands":"खनिज बालू",
  },
  pa: {
    "Jammu and Kashmir":"ਜੰਮੂ ਅਤੇ ਕਸ਼ਮੀਰ","Himachal Pradesh":"ਹਿਮਾਚਲ ਪ੍ਰਦੇਸ਼","Uttarakhand":"ਉੱਤਰਾਖੰਡ",
    "Arunachal Pradesh":"ਅਰੁਣਾਚਲ ਪ੍ਰਦੇਸ਼","Andhra Pradesh":"ਆਂਧਰਾ ਪ੍ਰਦੇਸ਼","Madhya Pradesh":"ਮੱਧ ਪ੍ਰਦੇਸ਼",
    "Uttar Pradesh":"ਉੱਤਰ ਪ੍ਰਦੇਸ਼","West Bengal":"ਪੱਛਮੀ ਬੰਗਾਲ","Tamil Nadu":"ਤਾਮਿਲਨਾਡੂ","Maharashtra":"ਮਹਾਰਾਸ਼ਟਰ",
    "Chhattisgarh":"ਛੱਤੀਸਗੜ੍ਹ","Jharkhand":"ਝਾਰਖੰਡ","Rajasthan":"ਰਾਜਸਥਾਨ","Gujarat":"ਗੁਜਰਾਤ","Punjab":"ਪੰਜਾਬ",
    "Haryana":"ਹਰਿਆਣਾ","Kerala":"ਕੇਰਲ","Karnataka":"ਕਰਨਾਟਕ","Odisha":"ਓਡੀਸ਼ਾ","Assam":"ਅਸਾਮ","Bihar":"ਬਿਹਾਰ",
    "Sikkim":"ਸਿੱਕਿਮ","Manipur":"ਮਣੀਪੁਰ","Meghalaya":"ਮੇਘਾਲਿਆ","Mizoram":"ਮਿਜ਼ੋਰਮ","Nagaland":"ਨਾਗਾਲੈਂਡ",
    "Tripura":"ਤ੍ਰਿਪੁਰਾ","Goa":"ਗੋਆ","Telangana":"ਤੇਲੰਗਾਨਾ","Ladakh":"ਲੱਦਾਖ","Delhi":"ਦਿੱਲੀ","Chandigarh":"ਚੰਡੀਗੜ੍ਹ",
    "Puducherry":"ਪੁਡੁਚੇਰੀ","Lakshadweep":"ਲਕਸ਼ਦਵੀਪ","Andaman and Nicobar Islands":"ਅੰਡਮਾਨ ਅਤੇ ਨਿਕੋਬਾਰ ਟਾਪੂ ਸਮੂਹ",
    "Ganga":"ਗੰਗਾ","Yamuna":"ਯਮੁਨਾ","Brahmaputra":"ਬ੍ਰਹਮਪੁਤ੍ਰ","Indus":"ਸਿੰਧੂ","Sutlej":"ਸਤਲੁਜ","Beas":"ਬਿਆਸ","Ravi":"ਰਾਵੀ",
    "Chenab":"ਚਿਨਾਬ","Jhelum":"ਝੇਲਮ","Narmada":"ਨਰਮਦਾ","Tapi":"ਤਾਪਤੀ","Godavari":"ਗੋਦਾਵਰੀ","Krishna":"ਕ੍ਰਿਸ਼ਨਾ",
    "Kaveri":"ਕਾਵੇਰੀ","Mahanadi":"ਮਹਾਨਦੀ","Damodar":"ਦਾਮੋਦਰ","Son":"ਸੋਨ","Chambal":"ਚੰਬਲ","Luni":"ਲੂਨੀ","Teesta":"ਤੀਸਤਾ",
    "Sabarmati":"ਸਾਬਰਮਤੀ","Periyar":"ਪੇਰੀਆਰ","Tungabhadra":"ਤੁੰਗਭਦਰਾ","Bhagirathi":"ਭਾਗੀਰਥੀ","Alaknanda":"ਅਲਕਨੰਦਾ",
    "Himalaya":"ਹਿਮਾਲਿਆ","Himalayas":"ਹਿਮਾਲਿਆ","Western Ghats":"ਪੱਛਮੀ ਘਾਟ","Eastern Ghats":"ਪੂਰਬੀ ਘਾਟ",
    "Aravalli":"ਅਰਾਵਲੀ","Vindhya":"ਵਿੰਧਿਆ","Satpura":"ਸਤਪੁੜਾ","Nilgiri Hills":"ਨੀਲਗਿਰੀ ਪਹਾੜੀਆਂ",
    "Deccan Plateau":"ਦੱਖਣ ਦਾ ਪਠਾਰ","Chota Nagpur Plateau":"ਛੋਟਾਨਾਗਪੁਰ ਪਠਾਰ","Malwa Plateau":"ਮਾਲਵਾ ਪਠਾਰ",
    "Indo-Gangetic Plain":"ਸਿੰਧੂ-ਗੰਗਾ ਮੈਦਾਨ","Northern Plains":"ਉੱਤਰੀ ਮੈਦਾਨ","Coastal Plains":"ਤਟੀ ਮੈਦਾਨ",
    "Thar Desert":"ਥਾਰ ਮਾਰੂਥਲ","Western Coastal Plain":"ਪੱਛਮੀ ਤਟੀ ਮੈਦਾਨ","Eastern Coastal Plain":"ਪੂਰਬੀ ਤਟੀ ਮੈਦਾਨ",
    "Bay of Bengal":"ਬੰਗਾਲ ਦੀ ਖਾੜੀ","Arabian Sea":"ਅਰਬ ਸਾਗਰ","Indian Ocean":"ਹਿੰਦ ਮਹਾਂਸਾਗਰ",
    "Southwest Monsoon":"ਦੱਖਣ-ਪੱਛਮੀ ਮਾਨਸੂਨ","Northeast Monsoon":"ਉੱਤਰ-ਪੂਰਬੀ ਮਾਨਸੂਨ","retreating monsoon":"ਵਾਪਸੀ ਮਾਨਸੂਨ",
    "monsoon":"ਮਾਨਸੂਨ","rainfall":"ਵਰਖਾ","temperature":"ਤਾਪਮਾਨ","humidity":"ਨਮੀ","cyclone":"ਚੱਕਰਵਾਤ","drought":"ਸੁੱਖਾ",
    "flood":"ਹੜ੍ਹ","earthquake":"ਭੂਚਾਲ","landslide":"ਭੂਸਖਲਨ","tsunami":"ਸੁਨਾਮੀ","disaster management":"ਆਫ਼ਤ ਪ੍ਰਬੰਧਨ",
    "alluvial soil":"ਜਲੋੜ ਮਿੱਟੀ","black soil":"ਕਾਲੀ ਮਿੱਟੀ","red soil":"ਲਾਲ ਮਿੱਟੀ","laterite soil":"ਲੇਟਰਾਈਟ ਮਿੱਟੀ",
    "arid soil":"ਸੁੱਕੀ ਮਿੱਟੀ","forest soil":"ਜੰਗਲੀ ਮਿੱਟੀ","soil erosion":"ਮਿੱਟੀ ਕਟਾਅ","soil conservation":"ਮਿੱਟੀ ਸੰਭਾਲ",
    "rice":"ਝੋਨਾ","wheat":"ਕਣਕ","maize":"ਮੱਕੀ","millets":"ਮੋਟੇ ਅਨਾਜ","cotton":"ਕਪਾਹ","jute":"ਜੂਟ","sugarcane":"ਕਮਾਦ","groundnut":"ਮੂੰਗਫ਼ਲੀ","mustard":"ਸਰ੍ਹੋਂ","soybean":"ਸੋਇਆਬੀਨ","jowar":"ਜੂਆਰ","bajra":"ਬਾਜਰਾ","gram":"ਛੋਲੇ",
    "tea":"ਚਾਹ","coffee":"ਕੌਫੀ","rubber":"ਰਬਰ","pulses":"ਦਾਲਾਂ","oilseeds":"ਤੇਲ ਬੀਜ ਫ਼ਸਲਾਂ","Kharif":"ਖਰੀਫ","Rabi":"ਰਬੀ","Zaid":"ਜ਼ਾਇਦ",
    "irrigation":"ਸਿੰਚਾਈ","groundwater":"ਭੂਜਲ","canal irrigation":"ਨਹਿਰੀ ਸਿੰਚਾਈ","tank irrigation":"ਟੈਂਕ ਸਿੰਚਾਈ",
    "drip irrigation":"ਡ੍ਰਿਪ ਸਿੰਚਾਈ","sprinkler irrigation":"ਸਪ੍ਰਿੰਕਲਰ ਸਿੰਚਾਈ","rainwater harvesting":"ਮੀਂਹ ਦੇ ਪਾਣੀ ਦੀ ਸੰਭਾਲ",
    "watershed management":"ਵਾਟਰਸ਼ੈੱਡ ਪ੍ਰਬੰਧਨ","water scarcity":"ਪਾਣੀ ਦੀ ਘਾਟ","water conservation":"ਪਾਣੀ ਸੰਭਾਲ",
    "hydroelectric power":"ਜਲ-ਬਿਜਲੀ","multipurpose project":"ਬਹੁ-ਮੰਤਵੀ ਪ੍ਰਾਜੈਕਟ","river-valley project":"ਨਦੀ-ਘਾਟੀ ਪ੍ਰਾਜੈਕਟ",
    "Bhakra-Nangal":"ਭਾਖੜਾ-ਨੰਗਲ","Hirakud":"ਹੀਰਾਕੁਡ","Tehri":"ਟਿਹਰੀ","Sardar Sarovar":"ਸਰਦਾਰ ਸਰੋਵਰ",
    "Nagarjuna Sagar":"ਨਾਗਾਰਜੁਨ ਸਾਗਰ","Damodar Valley Project":"ਦਾਮੋਦਰ ਘਾਟੀ ਪ੍ਰਾਜੈਕਟ",
    "aluminium":"ਐਲੂਮੀਨੀਅਮ","alumina":"ਐਲੂਮੀਨਾ","port hinterland":"ਪਛੋਕੜੀ ਖੇਤਰ","iron and steel industry":"ਲੋਹਾ-ਇਸਪਾਤ ਉਦਯੋਗ","cotton textile industry":"ਸੂਤੀ ਕਪੜਾ ਉਦਯੋਗ","jute industry":"ਜੂਟ ਉਦਯੋਗ",
    "sugar industry":"ਚੀਨੀ ਉਦਯੋਗ","information technology":"ਸੂਚਨਾ ਤਕਨਾਲੋਜੀ","petrochemical industry":"ਪੈਟਰੋ-ਰਸਾਇਣ ਉਦਯੋਗ",
    "industrial location":"ਉਦਯੋਗਿਕ ਟਿਕਾਣਾ","raw material":"ਕੱਚਾ ਮਾਲ","market":"ਬਾਜ਼ਾਰ","power supply":"ਬਿਜਲੀ ਸਪਲਾਈ",
    "railway":"ਰੇਲਮਾਰਗ","railways":"ਰੇਲਮਾਰਗ","road transport":"ਸੜਕ ਆਵਾਜਾਈ","national highway":"ਰਾਸ਼ਟਰੀ ਰਾਜਮਾਰਗ",
    "inland waterways":"ਅੰਦਰੂਨੀ ਜਲਮਾਰਗ","port":"ਬੰਦਰਗਾਹ","ports":"ਬੰਦਰਗਾਹ","air transport":"ਹਵਾਈ ਆਵਾਜਾਈ",
    "Golden Quadrilateral":"ਸੁਵਰਨ ਚਤੁਰਭੁਜ","North-South Corridor":"ਉੱਤਰ-ਦੱਖਣ ਗਲਿਆਰਾ","East-West Corridor":"ਪੂਰਬ-ਪੱਛਮ ਗਲਿਆਰਾ",
    "population density":"ਆਬਾਦੀ ਦੀ ਘਣਤਾ","population distribution":"ਆਬਾਦੀ ਵੰਡ","population growth":"ਆਬਾਦੀ ਵਾਧਾ",
    "sex ratio":"ਲਿੰਗ ਅਨੁਪਾਤ","literacy":"ਸਾਖਰਤਾ","urbanisation":"ਸ਼ਹਿਰੀਕਰਨ","migration":"ਪਰਵਾਸ","settlement":"ਬਸਤੀ",
    "rural settlement":"ਪਿੰਡੂ ਬਸਤੀ","urban settlement":"ਸ਼ਹਿਰੀ ਬਸਤੀ","census":"ਜਨਗਣਨਾ",
    "land degradation":"ਜ਼ਮੀਨ ਖ਼ਰਾਬੀ","land use":"ਜ਼ਮੀਨ ਦੀ ਵਰਤੋਂ","wasteland":"ਬੰਜਰ ਜ਼ਮੀਨ","forest cover":"ਜੰਗਲਾਂ ਹੇਠਲਾ ਰਕਬਾ",
    "regional planning":"ਖੇਤਰੀ ਯੋਜਨਾਬੰਦੀ","planning region":"ਯੋਜਨਾਬੰਦੀ ਖੇਤਰ","resource planning":"ਸੰਸਾਧਨਾਂ ਦੀ ਯੋਜਨਾਬੰਦੀ",
    "neighbouring country":"ਪੜੋਸੀ ਦੇਸ਼","international boundary":"ਅੰਤਰਰਾਸ਼ਟਰੀ ਸਰਹੱਦ","coastline":"ਸਮੁੰਦਰੀ ਤਟਰੇਖਾ",
    "latitudinal extent":"ਅਕਸ਼ਾਂਸ਼ੀ ਫੈਲਾਅ","longitudinal extent":"ਦੇਸ਼ਾਂਤਰ ਫੈਲਾਅ","Standard Meridian":"ਮਿਆਰੀ ਦੇਸ਼ਾਂਤਰ ਰੇਖਾ",
    "Tropic of Cancer":"ਕਰਕ ਰੇਖਾ","Indian Standard Time":"ਭਾਰਤੀ ਮਿਆਰੀ ਸਮਾਂ",
    "evergreen forest":"ਸਦਾਬਹਾਰ ਜੰਗਲ","deciduous forest":"ਪੱਤਝੜੀ ਜੰਗਲ","thorn forest":"ਕਾਂਟੇਦਾਰ ਜੰਗਲ","mangrove forest":"ਮੈਂਗਰੋਵ ਜੰਗਲ","tropical evergreen forest":"ਉਸ਼ਣ ਸਦਾਬਹਾਰ ਵਣ","tropical deciduous forest":"ਊਸ਼ਣ-ਪੱਤਝੜੀ ਵਣ","tropical thorn forest":"ਉਸ਼ਣ ਕੰਡੇਦਾਰ ਵਣ","scrub":"ਝਾੜੀਦਾਰ ਬਨਸਪਤੀ","teak":"ਸਾਗਵਾਨ","sal":"ਸਾਲ","fir":"ਫਰ","spruce":"ਸਪ੍ਰੂਸ","acacia":"ਕਿੱਕਰ","babool":"ਬਬੂਲ","Nilgai":"ਨੀਲਗਾਇ","Gir Forest":"ਗਿਰ ਜੰਗਲ","Royal Bengal Tiger":"ਰੋਇਲ ਬੰਗਾਲ ਟਾਈਗਰ",
    "wildlife sanctuary":"ਜੰਗਲੀ ਜੀਵ ਰੱਖ","national park":"ਰਾਸ਼ਟਰੀ ਪਾਰਕ","biosphere reserve":"ਜੀਵਮੰਡਲ ਰਾਖਵਾਂ ਖੇਤਰ",
    "biodiversity":"ਜੈਵਿਕ ਵਿਭਿੰਨਤਾ","natural vegetation":"ਕੁਦਰਤੀ ਬਨਸਪਤੀ","forest":"ਜੰਗਲ","forests":"ਜੰਗਲ",
    "drainage basin":"ਜਲ-ਨਿਕਾਸ ਖੇਤਰ","river basin":"ਨਦੀ ਬੇਸਿਨ","tributary":"ਸਹਾਇਕ ਨਦੀ","delta":"ਡੈਲਟਾ","estuary":"ਮੁਹਾਨਾ",
    "perennial river":"ਸਦਾ ਵਗਣ ਵਾਲੀ ਨਦੀ","peninsular river":"ਪ੍ਰਾਇਦੀਪੀ ਨਦੀ","Himalayan river":"ਹਿਮਾਲਈ ਨਦੀ","Tawa":"ਤਵਾ","Guru Shikhar":"ਗੁਰੂ ਸ਼ਿਖਰ",
    "mineral":"ਖਣਿਜ","minerals":"ਖਣਿਜ","ore":"ਕੱਚੀ ਧਾਤ","ores":"ਕੱਚੀਆਂ ਧਾਤਾਂ","iron ore":"ਲੋਹੇ ਦੀ ਕੱਚੀ ਧਾਤ","manganese":"ਮੈਂਗਨੀਜ਼","bauxite":"ਬਾਕਸਾਈਟ","mica":"ਅਭਰਕ","limestone":"ਚੂਨਾ ਪੱਥਰ","chromite":"ਕ੍ਰੋਮਾਈਟ","copper":"ਤਾਂਬਾ","lead":"ਸੀਸਾ","zinc":"ਜ਼ਿੰਕ","gold":"ਸੋਨਾ","silver":"ਚਾਂਦੀ","coal":"ਕੋਇਲਾ","lignite":"ਲਿਗਨਾਈਟ","petroleum":"ਪੈਟਰੋਲਿਅਮ","natural gas":"ਕੁਦਰਤੀ ਗੈਸ","uranium":"ਯੂਰੇਨੀਅਮ","thorium":"ਥੋਰੀਅਮ","atomic mineral":"ਪਰਮਾਣੂ ਖਣਿਜ","metallic mineral":"ਧਾਤੂ ਖਣਿਜ","non-metallic mineral":"ਗੈਰ-ਧਾਤੂ ਖਣਿਜ","ferrous mineral":"ਲੋਹ-ਧਾਤੂ ਖਣਿਜ","non-ferrous mineral":"ਗੈਰ-ਲੋਹ ਧਾਤੂ ਖਣਿਜ","energy resource":"ਊਰਜਾ ਸਰੋਤ","energy resources":"ਊਰਜਾ ਸਰੋਤ","conventional energy":"ਪਰੰਪਰਾਗਤ ਊਰਜਾ","non-conventional energy":"ਗੈਰ-ਪਰੰਪਰਾਗਤ ਊਰਜਾ","renewable energy":"ਨਵੀਕਰਣਯੋਗ ਊਰਜਾ","solar energy":"ਸੂਰਜੀ ਊਰਜਾ","wind energy":"ਪਵਨ ਊਰਜਾ","thermal power":"ਤਾਪ ਬਿਜਲੀ","nuclear power":"ਪਰਮਾਣੂ ਊਰਜਾ","hydel power":"ਜਲ-ਬਿਜਲੀ","coalfield":"ਕੋਇਲਾ ਖੇਤਰ","coalfields":"ਕੋਇਲਾ ਖੇਤਰ","oilfield":"ਤੇਲ ਖੇਤਰ","oil fields":"ਤੇਲ ਖੇਤਰ","refinery":"ਰਿਫਾਇਨਰੀ","refineries":"ਰਿਫਾਇਨਰੀਆਂ","mining":"ਖਣਨ","mine":"ਖਾਣ","mines":"ਖਾਣਾਂ","reserve":"ਭੰਡਾਰ","reserves":"ਭੰਡਾਰ","deposit":"ਭੰਡਾਰ","deposits":"ਭੰਡਾਰ","belt":"ਪੱਟੀ","mineral belt":"ਖਣਿਜ ਪੱਟੀ","Gondwana coal":"ਗੋਂਡਵਾਨਾ ਕੋਇਲਾ","Tertiary coal":"ਟਰਸ਼ੀਅਰੀ ਕੋਇਲਾ","Jharia":"ਝਾਰੀਆ","Raniganj":"ਰਾਨੀਗੰਜ","Bokaro":"ਬੋਕਾਰੋ","Korba":"ਕੋਰਬਾ","Talcher":"ਤਾਲਚੇਰ","Singrauli":"ਸਿੰਗਰੌਲੀ","Digboi":"ਡਿਗਬੋਈ","Mumbai High":"ਮੁੰਬਈ ਹਾਈ","Ankleshwar":"ਅੰਕਲੇਸ਼ਵਰ","Neyveli":"ਨੇਵੈਲੀ","Kudremukh":"ਕੁਦਰੇਮੁਖ","Bailadila":"ਬੈਲਾਡੀਲਾ","Singhbhum":"ਸਿੰਘਭੂਮ","Sukinda":"ਸੁਕਿੰਦਾ","Khetri":"ਖੇਤੜੀ","Kolar":"ਕੋਲਾਰ","Hutti":"ਹੁੱਟੀ","Monazite":"ਮੋਨਾਜ਼ਾਈਟ","monazite":"ਮੋਨਾਜ਼ਾਈਟ","Ilmenite":"ਇਲਮੇਨਾਈਟ","ilmenite":"ਇਲਮੇਨਾਈਟ","beach sands":"ਤਟੀ ਰੇਤ","mineral sands":"ਖਣਿਜ ਰੇਤ",
  },
};

const PHRASES: Record<"hi"|"pa", readonly [string,string][]> = {
  hi: [
    ["Consider the statements:","निम्न कथनों पर विचार कीजिए:"],["Which is correct?","कौन-सा सही है?"],
    ["Which of the following","निम्नलिखित में से कौन-सा"],["Which statement","कौन-सा कथन"],["Which pair","कौन-सा युग्म"],
    ["Which combination","कौन-सा संयोजन"],["Which factor","कौन-सा कारक"],["Which region","कौन-सा क्षेत्र"],
    ["Which state","कौन-सा राज्य"],["Which river","कौन-सी नदी"],["Which project","कौन-सी परियोजना"],
    ["Which crop","कौन-सी फसल"],["Which soil","कौन-सी मिट्टी"],["Which industry","कौन-सा उद्योग"],
    ["Which method","कौन-सी विधि"],["Which feature","कौन-सी विशेषता"],["Which area","कौन-सा क्षेत्र"],
    ["What is the main","मुख्य"],["What is a major","एक प्रमुख"],["What is the","क्या है"],["What does","का क्या अर्थ है"],
    ["Why is","क्यों है"],["Why are","क्यों हैं"],["Why does","क्यों"],["Where is","कहाँ है"],["How does","कैसे"],
    ["is located in","में स्थित है"],["is located","स्थित है"],["lies in","में स्थित है"],["lies on","पर स्थित है"],
    ["is found in","में पाया जाता है"],["is associated with","से जुड़ा है"],["is linked with","से जुड़ा है"],
    ["is built on","पर बना है"],["is formed by","से बनता है"],["is known for","के लिए प्रसिद्ध है"],
    ["are known for","के लिए प्रसिद्ध हैं"],["is important for","के लिए महत्वपूर्ण है"],["is most suitable for","के लिए सबसे उपयुक्त है"],
    ["is most likely","सबसे अधिक संभावित है"],["is mainly found","मुख्यतः पाया जाता है"],["is best suited","सबसे उपयुक्त है"],
    ["most directly","सबसे सीधे"],["most closely","सबसे निकट"],["most important","सबसे महत्वपूर्ण"],
    ["mainly because","मुख्यतः क्योंकि"],["generally","सामान्यतः"],["commonly","आमतौर पर"],["primarily","मुख्यतः"],
    ["A major","एक प्रमुख"],["A large","एक बड़ा"],["A region","एक क्षेत्र"],["An area","एक क्षेत्र"],["A farmer","एक किसान"],
    ["The main reason","मुख्य कारण"],["the most","सबसे"],["the largest","सबसे बड़ा"],["the highest","सबसे अधिक"],["the lowest","सबसे कम"],
    ["correctly matched","सही सुमेलित"],["correctly identifies","सही पहचान करता है"],["correctly describes","सही वर्णन करता है"],
    ["supports","सहायता करता है"],["helps","मदद करता है"],["reduces","कम करता है"],["increases","बढ़ाता है"],
    ["because","क्योंकि"],["therefore","इसलिए"],["during","के दौरान"],["between","के बीच"],["across","भर में"],
  ],
  pa: [
    ["Consider the statements:","ਹੇਠ ਲਿਖੇ ਕਥਨਾਂ ਬਾਰੇ ਵਿਚਾਰ ਕਰੋ:"],["Which is correct?","ਕਿਹੜਾ ਸਹੀ ਹੈ?"],
    ["Which of the following","ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ"],["Which statement","ਕਿਹੜਾ ਕਥਨ"],["Which pair","ਕਿਹੜੀ ਜੋੜੀ"],
    ["Which combination","ਕਿਹੜਾ ਜੋੜ"],["Which factor","ਕਿਹੜਾ ਕਾਰਕ"],["Which region","ਕਿਹੜਾ ਖੇਤਰ"],
    ["Which state","ਕਿਹੜਾ ਰਾਜ"],["Which river","ਕਿਹੜੀ ਨਦੀ"],["Which project","ਕਿਹੜਾ ਪ੍ਰਾਜੈਕਟ"],
    ["Which crop","ਕਿਹੜੀ ਫਸਲ"],["Which soil","ਕਿਹੜੀ ਮਿੱਟੀ"],["Which industry","ਕਿਹੜਾ ਉਦਯੋਗ"],
    ["Which method","ਕਿਹੜੀ ਵਿਧੀ"],["Which feature","ਕਿਹੜੀ ਵਿਸ਼ੇਸ਼ਤਾ"],["Which area","ਕਿਹੜਾ ਖੇਤਰ"],
    ["What is the main","ਮੁੱਖ"],["What is a major","ਇੱਕ ਮੁੱਖ"],["What is the","ਕੀ ਹੈ"],["What does","ਦਾ ਕੀ ਅਰਥ ਹੈ"],
    ["Why is","ਕਿਉਂ ਹੈ"],["Why are","ਕਿਉਂ ਹਨ"],["Why does","ਕਿਉਂ"],["Where is","ਕਿੱਥੇ ਹੈ"],["How does","ਕਿਵੇਂ"],
    ["is located in","ਵਿੱਚ ਸਥਿਤ ਹੈ"],["is located","ਸਥਿਤ ਹੈ"],["lies in","ਵਿੱਚ ਸਥਿਤ ਹੈ"],["lies on","ਉੱਤੇ ਸਥਿਤ ਹੈ"],
    ["is found in","ਵਿੱਚ ਮਿਲਦਾ ਹੈ"],["is associated with","ਨਾਲ ਜੁੜਿਆ ਹੈ"],["is linked with","ਨਾਲ ਜੁੜਿਆ ਹੈ"],
    ["is built on","ਉੱਤੇ ਬਣਿਆ ਹੈ"],["is formed by","ਤੋਂ ਬਣਦਾ ਹੈ"],["is known for","ਲਈ ਮਸ਼ਹੂਰ ਹੈ"],
    ["are known for","ਲਈ ਮਸ਼ਹੂਰ ਹਨ"],["is important for","ਲਈ ਮਹੱਤਵਪੂਰਨ ਹੈ"],["is most suitable for","ਲਈ ਸਭ ਤੋਂ ਉਚਿਤ ਹੈ"],
    ["is most likely","ਸਭ ਤੋਂ ਸੰਭਾਵੀ ਹੈ"],["is mainly found","ਮੁੱਖ ਤੌਰ ਤੇ ਮਿਲਦਾ ਹੈ"],["is best suited","ਸਭ ਤੋਂ ਉਚਿਤ ਹੈ"],
    ["most directly","ਸਭ ਤੋਂ ਸਿੱਧੇ"],["most closely","ਸਭ ਤੋਂ ਨੇੜੇ"],["most important","ਸਭ ਤੋਂ ਮਹੱਤਵਪੂਰਨ"],
    ["mainly because","ਮੁੱਖ ਤੌਰ ਤੇ ਕਿਉਂਕਿ"],["generally","ਆਮ ਤੌਰ ਤੇ"],["commonly","ਆਮ ਤੌਰ ਤੇ"],["primarily","ਮੁੱਖ ਤੌਰ ਤੇ"],
    ["A major","ਇੱਕ ਮੁੱਖ"],["A large","ਇੱਕ ਵੱਡਾ"],["A region","ਇੱਕ ਖੇਤਰ"],["An area","ਇੱਕ ਖੇਤਰ"],["A farmer","ਇੱਕ ਕਿਸਾਨ"],
    ["The main reason","ਮੁੱਖ ਕਾਰਨ"],["the most","ਸਭ ਤੋਂ"],["the largest","ਸਭ ਤੋਂ ਵੱਡਾ"],["the highest","ਸਭ ਤੋਂ ਵੱਧ"],["the lowest","ਸਭ ਤੋਂ ਘੱਟ"],
    ["correctly matched","ਸਹੀ ਮਿਲਾਇਆ"],["correctly identifies","ਸਹੀ ਪਛਾਣ ਕਰਦਾ ਹੈ"],["correctly describes","ਸਹੀ ਵਰਣਨ ਕਰਦਾ ਹੈ"],
    ["supports","ਮਦਦ ਕਰਦਾ ਹੈ"],["helps","ਮਦਦ ਕਰਦਾ ਹੈ"],["reduces","ਘਟਾਉਂਦਾ ਹੈ"],["increases","ਵਧਾਉਂਦਾ ਹੈ"],
    ["because","ਕਿਉਂਕਿ"],["therefore","ਇਸ ਲਈ"],["during","ਦੇ ਦੌਰਾਨ"],["between","ਦੇ ਵਿਚਕਾਰ"],["across","ਭਰ ਵਿੱਚ"],
  ],
};

const WORDS: Record<"hi"|"pa", Record<string,string>> = {
  hi: {
    "state":"राज्य","states":"राज्य","region":"क्षेत्र","regions":"क्षेत्र","river":"नदी","rivers":"नदियाँ","plain":"मैदान","plains":"मैदान",
    "plateau":"पठार","mountain":"पर्वत","mountains":"पर्वत","range":"श्रेणी","valley":"घाटी","coast":"तट","coastal":"तटीय","island":"द्वीप","islands":"द्वीप",
    "soil":"मिट्टी","crop":"फसल","crops":"फसलें","agriculture":"कृषि","industry":"उद्योग","industries":"उद्योग","project":"परियोजना","dam":"बांध",
    "water":"जल","groundwater":"भूजल","rain":"वर्षा","forest":"वन","population":"जनसंख्या","density":"घनत्व","transport":"परिवहन",
    "road":"सड़क","roads":"सड़कें","rail":"रेल","route":"मार्ग","routes":"मार्ग","port":"बंदरगाह","airport":"हवाई अड्डा","city":"शहर","cities":"शहर",
    "north":"उत्तर","south":"दक्षिण","east":"पूर्व","west":"पश्चिम","northern":"उत्तरी","southern":"दक्षिणी","eastern":"पूर्वी","western":"पश्चिमी",
    "high":"उच्च","low":"निम्न","higher":"अधिक","lower":"कम","major":"प्रमुख","main":"मुख्य","large":"बड़ा","small":"छोटा","important":"महत्वपूर्ण",
    "season":"ऋतु","summer":"ग्रीष्म","winter":"शीत","annual":"वार्षिक","seasonal":"मौसमी","climate":"जलवायु","weather":"मौसम",
    "source":"स्रोत","mouth":"मुहाना","basin":"बेसिन","drainage":"अपवाह","flow":"प्रवाह","flows":"बहती है","origin":"उद्गम","tributaries":"सहायक नदियाँ",
    "production":"उत्पादन","producer":"उत्पादक","cultivation":"खेती","grown":"उगाई जाती है","growth":"वृद्धि","distribution":"वितरण",
    "located":"स्थित","found":"पाया","linked":"जुड़ा","known":"जाना","called":"कहा","used":"उपयोग","uses":"उपयोग करता है","provides":"प्रदान करता है",
    "supply":"आपूर्ति","power":"बिजली","floods":"बाढ़","scarcity":"कमी","conservation":"संरक्षण","erosion":"अपरदन","degradation":"क्षरण",
    "India":"भारत","Indian":"भारतीय","area":"क्षेत्र","areas":"क्षेत्र","system":"प्रणाली","systems":"प्रणालियाँ","zone":"क्षेत्र","zones":"क्षेत्र",
  },
  pa: {
    "state":"ਰਾਜ","states":"ਰਾਜ","region":"ਖੇਤਰ","regions":"ਖੇਤਰ","river":"ਨਦੀ","rivers":"ਨਦੀਆਂ","plain":"ਮੈਦਾਨ","plains":"ਮੈਦਾਨ",
    "plateau":"ਪਠਾਰ","mountain":"ਪਹਾੜ","mountains":"ਪਹਾੜ","range":"ਲੜੀ","valley":"ਘਾਟੀ","coast":"ਤਟ","coastal":"ਤਟੀ","island":"ਟਾਪੂ","islands":"ਟਾਪੂ",
    "soil":"ਮਿੱਟੀ","crop":"ਫਸਲ","crops":"ਫਸਲਾਂ","agriculture":"ਖੇਤੀਬਾੜੀ","industry":"ਉਦਯੋਗ","industries":"ਉਦਯੋਗ","project":"ਪ੍ਰਾਜੈਕਟ","dam":"ਬੰਨ੍ਹ",
    "water":"ਪਾਣੀ","groundwater":"ਭੂਜਲ","rain":"ਵਰਖਾ","forest":"ਜੰਗਲ","population":"ਆਬਾਦੀ","density":"ਘਣਤਾ","transport":"ਆਵਾਜਾਈ",
    "road":"ਸੜਕ","roads":"ਸੜਕਾਂ","rail":"ਰੇਲ","route":"ਰਸਤਾ","routes":"ਰਸਤੇ","port":"ਬੰਦਰਗਾਹ","airport":"ਹਵਾਈ ਅੱਡਾ","city":"ਸ਼ਹਿਰ","cities":"ਸ਼ਹਿਰ",
    "north":"ਉੱਤਰ","south":"ਦੱਖਣ","east":"ਪੂਰਬ","west":"ਪੱਛਮ","northern":"ਉੱਤਰੀ","southern":"ਦੱਖਣੀ","eastern":"ਪੂਰਬੀ","western":"ਪੱਛਮੀ",
    "high":"ਉੱਚ","low":"ਘੱਟ","higher":"ਵੱਧ","lower":"ਘੱਟ","major":"ਮੁੱਖ","main":"ਮੁੱਖ","large":"ਵੱਡਾ","small":"ਛੋਟਾ","important":"ਮਹੱਤਵਪੂਰਨ",
    "season":"ਮੌਸਮ","summer":"ਗਰਮੀ","winter":"ਸਰਦੀ","annual":"ਸਾਲਾਨਾ","seasonal":"ਮੌਸਮੀ","climate":"ਜਲਵਾਯੂ","weather":"ਮੌਸਮ",
    "source":"ਸਰੋਤ","mouth":"ਮੁਹਾਨਾ","basin":"ਬੇਸਿਨ","drainage":"ਨਿਕਾਸੀ","flow":"ਵਹਾਅ","flows":"ਵਗਦੀ ਹੈ","origin":"ਉਦਗਮ","tributaries":"ਸਹਾਇਕ ਨਦੀਆਂ",
    "production":"ਉਤਪਾਦਨ","producer":"ਉਤਪਾਦਕ","cultivation":"ਕਾਸ਼ਤ","grown":"ਉਗਾਈ ਜਾਂਦੀ ਹੈ","growth":"ਵਾਧਾ","distribution":"ਵੰਡ",
    "located":"ਸਥਿਤ","found":"ਮਿਲਦਾ","linked":"ਜੁੜਿਆ","known":"ਜਾਣਿਆ","called":"ਕਿਹਾ","used":"ਵਰਤੋਂ","uses":"ਵਰਤਦਾ ਹੈ","provides":"ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ",
    "supply":"ਸਪਲਾਈ","power":"ਬਿਜਲੀ","floods":"ਹੜ੍ਹ","scarcity":"ਘਾਟ","conservation":"ਸੰਭਾਲ","erosion":"ਕਟਾਅ","degradation":"ਖ਼ਰਾਬੀ",
    "India":"ਭਾਰਤ","Indian":"ਭਾਰਤੀ","area":"ਖੇਤਰ","areas":"ਖੇਤਰ","system":"ਪ੍ਰਣਾਲੀ","systems":"ਪ੍ਰਣਾਲੀਆਂ","zone":"ਖੇਤਰ","zones":"ਖੇਤਰ",
  },
};

function replaceTerms(text: string, language: "hi"|"pa") {
  let out = text;
  for (const [from,to] of Object.entries(TERMS[language]).sort((a,b)=>b[0].length-a[0].length)) {
    out = out.replace(new RegExp(regexEscape(from), "gi"), to);
  }
  return out;
}

function regexEscape(value: string) {
  return value.replace(/[.*+?^$()|[\]{}\\]/g, "\\$&");
}

function replaceWords(text: string, language: "hi"|"pa") {
  let out = text;
  for (const [from,to] of Object.entries(WORDS[language]).sort((a,b)=>b[0].length-a[0].length)) {
    out = out.replace(new RegExp("\\b"+regexEscape(from)+"\\b","gi"), to);
  }
  return out;
}

function localizeText(text: string, language: "hi"|"pa") {
  const exact = EXACT[language][text];
  if (exact) return exact;
  let out = text;
  for (const [from,to] of PHRASES[language]) out = out.split(from).join(to);
  out = replaceTerms(out, language);
  out = replaceWords(out, language);
  return out.replace(/\s+/g," ").replace(/\s+([,.;:?])/g,"$1").trim();
}

function localizeFragment(text: string, language: "hi"|"pa") {
  return replaceWords(replaceTerms(text, language), language)
    .replace(/\s+/g, " ")
    .trim();
}

function localizeNaturalStem(text: string, language: "hi"|"pa", packageId?: string) {
  const f = (value: string) => localizeFragment(value, language);
  const hi = language === "hi";

  if (packageId === "GEO-RIV-001") {
    let m = text.match(/^River (.+?) rises near which of the following places\?$/);
    if (m) return hi ? `नदी ${f(m[1])} का उद्गम निम्नलिखित में से किस स्थान के निकट है?` : `ਨਦੀ ${f(m[1])} ਦਾ ਉਦਗਮ ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੇ ਸਥਾਨ ਦੇ ਨੇੜੇ ਹੈ?`;

    m = text.match(/^Which west-flowing river originates near (.+?) in the (.+?)\?$/);
    if (m) return hi ? `${f(m[1])} के निकट ${f(m[2])} में किस पश्चिमवाहिनी नदी का उद्गम होता है?` : `${f(m[2])} ਵਿੱਚ ${f(m[1])} ਦੇ ਨੇੜੇ ਕਿਹੜੀ ਪੱਛਮ ਵੱਲ ਵਗਣ ਵਾਲੀ ਨਦੀ ਦਾ ਉਦਗਮ ਹੁੰਦਾ ਹੈ?`;

    m = text.match(/^River (.+?) is a tributary of which river\?$/);
    if (m) return hi ? `नदी ${f(m[1])} किस नदी की सहायक नदी है?` : `ਨਦੀ ${f(m[1])} ਕਿਹੜੀ ਨਦੀ ਦੀ ਸਹਾਇਕ ਨਦੀ ਹੈ?`;

    m = text.match(/^Which of the following cities is situated on (River .+?)\?$/);
    if (m) return hi ? `निम्नलिखित में से कौन-सा शहर ${f(m[1])} के तट पर स्थित है?` : `ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸ਼ਹਿਰ ${f(m[1])} ਦੇ ਕੰਢੇ ਸਥਿਤ ਹੈ?`;

    m = text.match(/^Which river is associated with (.+?)\?$/);
    if (m) return hi ? `${f(m[1])} किस नदी के तट पर स्थित है?` : `${f(m[1])} ਕਿਹੜੀ ਨਦੀ ਦੇ ਕੰਢੇ ਸਥਿਤ ਹੈ?`;

    m = text.match(/^Which pair of cities is correctly associated with (River .+?)\?$/);
    if (m) return hi ? `शहरों का कौन-सा युग्म ${f(m[1])} से सही रूप से जुड़ा है?` : `ਸ਼ਹਿਰਾਂ ਦੀ ਕਿਹੜੀ ਜੋੜੀ ${f(m[1])} ਨਾਲ ਸਹੀ ਤਰ੍ਹਾਂ ਜੁੜੀ ਹੈ?`;

    m = text.match(/^Which river has its Indian main course through the following state set: (.+?)\?$/);
    if (m) return hi ? `कौन-सी नदी भारत में मुख्यतः इन राज्यों से होकर बहती है: ${f(m[1])}?` : `ਕਿਹੜੀ ਨਦੀ ਭਾਰਤ ਵਿੱਚ ਮੁੱਖ ਤੌਰ ਤੇ ਇਨ੍ਹਾਂ ਰਾਜਾਂ ਵਿੱਚੋਂ ਵਗਦੀ ਹੈ: ${f(m[1])}?`;

    m = text.match(/^Which river's course in India passes through only the following states: (.+?)\?$/);
    if (m) return hi ? `भारत में कौन-सी नदी केवल इन राज्यों से होकर बहती है: ${f(m[1])}?` : `ਭਾਰਤ ਵਿੱਚ ਕਿਹੜੀ ਨਦੀ ਕੇਵਲ ਇਨ੍ਹਾਂ ਰਾਜਾਂ ਵਿੱਚੋਂ ਵਗਦੀ ਹੈ: ${f(m[1])}?`;

    m = text.match(/^The (.+?) (?:rises|originates) in which state\?$/);
    if (m) return hi ? `${f(m[1])} का उद्गम किस राज्य में होता है?` : `${f(m[1])} ਦਾ ਉਦਗਮ ਕਿਹੜੇ ਰਾਜ ਵਿੱਚ ਹੁੰਦਾ ਹੈ?`;
  }

  if (packageId === "GEO-CLI-001") {
    let m = text.match(/^What is a key feature of India's monsoon climate\?$/);
    if (m) return hi ? "भारत की मानसूनी जलवायु की प्रमुख विशेषता क्या है?" : "ਭਾਰਤ ਦੀ ਮਾਨਸੂਨੀ ਜਲਵਾਯੂ ਦੀ ਮੁੱਖ ਵਿਸ਼ੇਸ਼ਤਾ ਕੀ ਹੈ?";

    m = text.match(/^Which pair correctly links a climate control with its main effect in India\?$/);
    if (m) return hi ? "कौन-सा युग्म भारत में किसी जलवायु नियंत्रक कारक को उसके प्रमुख प्रभाव से सही रूप से जोड़ता है?" : "ਕਿਹੜੀ ਜੋੜੀ ਭਾਰਤ ਵਿੱਚ ਕਿਸੇ ਜਲਵਾਯੂ ਨਿਯੰਤਰਕ ਕਾਰਕ ਨੂੰ ਉਸਦੇ ਮੁੱਖ ਪ੍ਰਭਾਵ ਨਾਲ ਸਹੀ ਤਰ੍ਹਾਂ ਜੋੜਦੀ ਹੈ?";

    m = text.match(/^A place is very hot in May, receives sudden heavy rain in June, and becomes drier by October\. Which sequence fits this change\?$/);
    if (m) return hi ? "किसी स्थान पर मई में बहुत गर्मी, जून में अचानक भारी वर्षा और अक्टूबर तक शुष्कता बढ़ती है। यह परिवर्तन किस मौसमी क्रम को दर्शाता है?" : "ਕਿਸੇ ਥਾਂ ਮਈ ਵਿੱਚ ਬਹੁਤ ਗਰਮੀ, ਜੂਨ ਵਿੱਚ ਅਚਾਨਕ ਭਾਰੀ ਵਰਖਾ ਅਤੇ ਅਕਤੂਬਰ ਤੱਕ ਸੁੱਕਾਪਣ ਵਧਦਾ ਹੈ। ਇਹ ਬਦਲਾਅ ਕਿਹੜੇ ਮੌਸਮੀ ਕ੍ਰਮ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ?";

    m = text.match(/^Which combination best supports the onset of the southwest monsoon over India\?$/);
    if (m) return hi ? "भारत में दक्षिण-पश्चिम मानसून के आगमन के लिए कौन-सा संयोजन सबसे अधिक अनुकूल है?" : "ਭਾਰਤ ਵਿੱਚ ਦੱਖਣ-ਪੱਛਮੀ ਮਾਨਸੂਨ ਦੇ ਆਗਮਨ ਲਈ ਕਿਹੜਾ ਜੋੜ ਸਭ ਤੋਂ ਵੱਧ ਅਨੁਕੂਲ ਹੈ?";

    m = text.match(/^Which region is most likely to receive heavy monsoon rain because moist winds rise against the Western Ghats\?$/);
    if (m) return hi ? "पश्चिमी घाट से टकराकर नम हवाओं के ऊपर उठने के कारण किस क्षेत्र में भारी मानसूनी वर्षा होने की संभावना सबसे अधिक है?" : "ਪੱਛਮੀ ਘਾਟ ਨਾਲ ਟਕਰਾ ਕੇ ਨਮੀ ਵਾਲੀਆਂ ਹਵਾਵਾਂ ਦੇ ਉੱਪਰ ਚੜ੍ਹਨ ਕਾਰਨ ਕਿਹੜੇ ਖੇਤਰ ਵਿੱਚ ਭਾਰੀ ਮਾਨਸੂਨੀ ਵਰਖਾ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਸਭ ਤੋਂ ਵੱਧ ਹੈ?";

    m = text.match(/^Which pairing correctly links a weather system with its main Indian climate effect\?$/);
    if (m) return hi ? "कौन-सा युग्म किसी मौसम प्रणाली को भारत पर उसके प्रमुख जलवायु प्रभाव से सही रूप से जोड़ता है?" : "ਕਿਹੜੀ ਜੋੜੀ ਕਿਸੇ ਮੌਸਮੀ ਪ੍ਰਣਾਲੀ ਨੂੰ ਭਾਰਤ ਉੱਤੇ ਉਸਦੇ ਮੁੱਖ ਜਲਵਾਯੂ ਪ੍ਰਭਾਵ ਨਾਲ ਸਹੀ ਤਰ੍ਹਾਂ ਜੋੜਦੀ ਹੈ?";

    m = text.match(/^Which set of region–climate links is correctly matched\?$/);
    if (m) return hi ? "क्षेत्र और जलवायु संबंधों का कौन-सा समूह सही सुमेलित है?" : "ਖੇਤਰ ਅਤੇ ਜਲਵਾਯੂ ਸੰਬੰਧਾਂ ਦਾ ਕਿਹੜਾ ਸਮੂਹ ਸਹੀ ਮਿਲਾਇਆ ਗਿਆ ਹੈ?";

    m = text.match(/^Which cause–effect pair correctly explains a common Indian climate pattern\?$/);
    if (m) return hi ? "कौन-सा कारण–प्रभाव युग्म भारत की एक सामान्य जलवायु विशेषता को सही रूप से समझाता है?" : "ਕਿਹੜੀ ਕਾਰਨ–ਪ੍ਰਭਾਵ ਜੋੜੀ ਭਾਰਤ ਦੀ ਇੱਕ ਆਮ ਜਲਵਾਯੂ ਵਿਸ਼ੇਸ਼ਤਾ ਨੂੰ ਸਹੀ ਤਰ੍ਹਾਂ ਸਮਝਾਉਂਦੀ ਹੈ?";

    m = text.match(/^Which route best describes western disturbances before they reach northwestern India\?$/);
    if (m) return hi ? "उत्तर-पश्चिम भारत पहुँचने से पहले पश्चिमी विक्षोभों का मार्ग कौन-सा है?" : "ਉੱਤਰ-ਪੱਛਮੀ ਭਾਰਤ ਪਹੁੰਚਣ ਤੋਂ ਪਹਿਲਾਂ ਪੱਛਮੀ ਵਿਘਨਾਂ ਦਾ ਰਸਤਾ ਕਿਹੜਾ ਹੈ?";

    m = text.match(/^Western disturbances generally enter India from which side of the country\?$/);
    if (m) return hi ? "पश्चिमी विक्षोभ सामान्यतः भारत में किस दिशा से प्रवेश करते हैं?" : "ਪੱਛਮੀ ਵਿਘਨ ਆਮ ਤੌਰ ਤੇ ਭਾਰਤ ਵਿੱਚ ਕਿਹੜੀ ਦਿਸ਼ਾ ਤੋਂ ਦਾਖਲ ਹੁੰਦੇ ਹਨ?";
  }

  if (packageId === "GEO-SOI-001") {
    let m = text.match(/^Which parent material is most closely linked with the formation of (.+?) in peninsular India\?$/);
    if (m) return hi ? …31914 tokens truncated…
    ["state","ਰਾਜ"],["states","ਰਾਜ"],["capital","ਰਾਜਧਾਨੀ"],["capitals","ਰਾਜਧਾਨੀਆਂ"],
    ["Jammu and Kashmir","ਜੰਮੂ ਅਤੇ ਕਸ਼ਮੀਰ"],["Ladakh","ਲੱਦਾਖ"],["Delhi","ਦਿੱਲੀ"],["Chandigarh","ਚੰਡੀਗੜ੍ਹ"],["Puducherry","ਪੁਡੂਚੇਰੀ"],
    ["Dadra and Nagar Haveli and Daman and Diu","ਦਾਦਰਾ ਅਤੇ ਨਗਰ ਹਵੇਲੀ ਅਤੇ ਦਮਨ ਅਤੇ ਦੀਵ"],
    ["Gujarat","ਗੁਜਰਾਤ"],["Rajasthan","ਰਾਜਸਥਾਨ"],["Madhya Pradesh","ਮੱਧ ਪ੍ਰਦੇਸ਼"],["Chhattisgarh","ਛੱਤੀਸਗੜ੍ਹ"],["Jharkhand","ਝਾਰਖੰਡ"],
    ["West Bengal","ਪੱਛਮੀ ਬੰਗਾਲ"],["Tripura","ਤ੍ਰਿਪੁਰਾ"],["Mizoram","ਮਿਜ਼ੋਰਮ"],["Manipur","ਮਣੀਪੁਰ"],["Nagaland","ਨਾਗਾਲੈਂਡ"],["Assam","ਅਸਾਮ"],["Arunachal Pradesh","ਅਰੁਣਾਚਲ ਪ੍ਰਦੇਸ਼"],
    ["Punjab","ਪੰਜਾਬ"],["Haryana","ਹਰਿਆਣਾ"],["Uttar Pradesh","ਉੱਤਰ ਪ੍ਰਦੇਸ਼"],["Bihar","ਬਿਹਾਰ"],["Sikkim","ਸਿੱਕਿਮ"],
    ["Maharashtra","ਮਹਾਰਾਸ਼ਟਰ"],["Goa","ਗੋਆ"],["Karnataka","ਕਰਨਾਟਕ"],["Kerala","ਕੇਰਲ"],["Tamil Nadu","ਤਮਿਲਨਾਡੂ"],["Andhra Pradesh","ਆੰਧਰਾ ਪ੍ਰਦੇਸ਼"],["Odisha","ਓਡੀਸ਼ਾ"],
    ["international boundary","ਅੰਤਰਰਾਸ਼ਟਰੀ ਸਰਹੱਦ"],["border state","ਸਰਹੱਦੀ ਰਾਜ"],["border states","ਸਰਹੱਦੀ ਰਾਜ"],
    ["mainland","ਮੁੱਖ ਭੂਮੀ"],["peninsular India","ਪ੍ਰਾਇਦੀਪੀ ਭਾਰਤ"],["Indian mainland","ਭਾਰਤੀ ਮੁੱਖ ਭੂਮੀ"],["geographical centre","ਭੂਗੋਲਿਕ ਕੇਂਦਰ"],
    ["time difference","ਸਮਾਂ ਅੰਤਰ"],["local time","ਸਥਾਨਕ ਸਮਾਂ"],["standard time","ਮਿਆਰੀ ਸਮਾਂ"],["sunrise","ਸੂਰਜ ਚੜ੍ਹਨਾ"],
    ["Which","ਕਿਹੜਾ"],["which","ਕਿਹੜਾ"],["What","ਕੀ"],["what","ਕੀ"],["Why","ਕਿਉਂ"],["why","ਕਿਉਂ"],["Where","ਕਿੱਥੇ"],["where","ਕਿੱਥੇ"],["When","ਕਦੋਂ"],["when","ਕਦੋਂ"],["How","ਕਿਵੇਂ"],["how","ਕਿਵੇਂ"],
    ["the",""],["and","ਅਤੇ"],["or","ਜਾਂ"],["is","ਹੈ"],["are","ਹਨ"],["was","ਸੀ"],["were","ਸਨ"],["does","ਕਰਦਾ ਹੈ"],["do","ਕਰਦੇ ਹਨ"],["did","ਕੀਤਾ"],
    ["can","ਸਕਦਾ ਹੈ"],["could","ਸਕਦਾ ਸੀ"],["would","ਹੋਵੇਗਾ"],["should","ਚਾਹੀਦਾ ਹੈ"],["has","ਹੈ"],["have","ਹਨ"],["had","ਸੀ"],
    ["with","ਨਾਲ"],["from","ਤੋਂ"],["into","ਵਿੱਚ"],["for","ਲਈ"],["of","ਦਾ"],["to","ਨੂੰ"],["in","ਵਿੱਚ"],["on","ਉੱਤੇ"],["at","ਉੱਤੇ"],["by","ਦੁਆਰਾ"],["as","ਵਜੋਂ"],
    ["than","ਨਾਲੋਂ"],["that","ਕਿ"],["this","ਇਹ"],["these","ਇਹ"],["those","ਉਹ"],["most","ਸਭ ਤੋਂ"],["main","ਮੁੱਖ"],["major","ਮੁੱਖ"],["only","ਕੇਵਲ"],["correct","ਸਹੀ"],["statement","ਕਥਨ"],["following","ਹੇਠ ਲਿਖੇ"]
  ];
  let out=text;
  const pairs=language==="hi"?hi:pa;
  for(const [from,to] of pairs.sort((a,b)=>b[0].length-a[0].length)){
    out=out.replace(new RegExp("(?<![A-Za-z])"+regexEscape(from)+"(?![A-Za-z])","gi"),to);
  }
  return out.replace(/\s{2,}/g," ").replace(/\s+([,.;:?!])/g,"$1").trim();
}

function localizeGeoLocBulkV1(question:CanonicalQuestion, language:"hi"|"pa") {
  if(!/^GEO-LOC-001-CP0(?:0[1-9]|1[0-2])-Q/.test(question.questionId)) return null;
  const local=(source:string)=>polishGeoLocBulkTextV1(localizeText(source,language),language);
  const stemBase=localizeNaturalStem(question.stem,language,"GEO-LOC-001") ?? localizeText(question.stem,language);
  const nativeFirst=GEO_LOC_CP001_NATIVE_V1[question.questionId];
  const nativeStem=GEO_LOC_CP002_NATIVE_STEMS_V1[question.questionId] ?? GEO_LOC_CP003_NATIVE_STEMS_V1[question.questionId]
    ?? GEO_LOC_CP004_NATIVE_STEMS_V1[question.questionId] ?? GEO_LOC_CP005_NATIVE_STEMS_V1[question.questionId]
    ?? GEO_LOC_CP006_NATIVE_STEMS_V1[question.questionId] ?? GEO_LOC_CP007_NATIVE_STEMS_V1[question.questionId]
    ?? GEO_LOC_CP008_NATIVE_STEMS_V1[question.questionId] ?? GEO_LOC_CP009_NATIVE_STEMS_V1[question.questionId]
    ?? GEO_LOC_CP010_NATIVE_STEMS_V1[question.questionId] ?? GEO_LOC_CP011_NATIVE_STEMS_V1[question.questionId]
    ?? GEO_LOC_CP012_NATIVE_STEMS_V1[question.questionId];
  const stem=nativeFirst?.[language==="hi"?0:1] ?? nativeStem?.[language==="hi"?0:1] ?? polishGeoLocBulkTextV1(stemBase,language);
  const options=Object.freeze(question.options.map((source) => GEO_LOC_NATIVE_OPTION_REVIEW_V1[source]?.[language==="hi"?0:1] ?? GEO_LOC_NATIVE_OPTIONS_V1[source]?.[language==="hi"?0:1] ?? local(source)));
  const canonicalAnswer=options[question.correctIndex]!;
  const cpGroup=question.questionId.match(/^GEO-LOC-001-CP(\d{3})-Q(\d{3})$/);
  const groupKey=cpGroup ? `${cpGroup[1]}-${Math.ceil(Number(cpGroup[2])/6)}` : "";
  const nativeGroup=GEO_LOC_NATIVE_EXPLANATION_GROUPS_V1[groupKey];
  const explanation=nativeFirst?.[language==="hi"?2:3] ?? nativeGroup?.[language==="hi"?0:1] ?? local(question.explanation);
  return Object.freeze({stem,options,canonicalAnswer,explanation});
}


function polishGeoPhyBulkTextV1(text:string, language:"hi"|"pa") {
  const hi:[string,string][] = [
    ["physiography","भौतिक भू-आकृति"],["physiographic division","भौतिक प्रदेश"],["physiographic divisions","भौतिक प्रदेश"],["physical region","भौतिक प्रदेश"],["physical regions","भौतिक प्रदेश"],
    ["Himalayan Mountains","हिमालय पर्वत"],["Himalayas","हिमालय"],["Himalayan region","हिमालयी क्षेत्र"],["young fold mountains","युवा वलित पर्वत"],
    ["Himadri","हिमाद्रि"],["Greater Himalaya","महान हिमालय"],["Himachal","हिमाचल"],["Lesser Himalaya","लघु हिमालय"],["Shiwalik","शिवालिक"],["Shiwaliks","शिवालिक"],
    ["Purvanchal","पूर्वांचल"],["Karakoram","काराकोरम"],["Ladakh Range","लद्दाख श्रेणी"],["Zanskar","जास्कर"],["Pir Panjal","पीर पंजाल"],
    ["Northern Plains","उत्तरी मैदान"],["northern plain","उत्तरी मैदान"],["Indus-Ganga-Brahmaputra plain","सिंधु-गंगा-ब्रह्मपुत्र मैदान"],["alluvial plain","जलोढ़ मैदान"],["river-built plain","नदी-निर्मित मैदान"],
    ["bhabar","भाबर"],["terai","तराई"],["bhangar","भांगर"],["khadar","खादर"],["doab","दोआब"],["floodplain","बाढ़ मैदान"],
    ["Peninsular Plateau","प्रायद्वीपीय पठार"],["peninsular plateau","प्रायद्वीपीय पठार"],["Central Highlands","मध्य उच्चभूमि"],["Deccan Plateau","दक्कन का पठार"],
    ["Malwa Plateau","मालवा पठार"],["Chotanagpur Plateau","छोटानागपुर पठार"],["Bundelkhand","बुंदेलखंड"],["Baghelkhand","बघेलखंड"],
    ["Western Ghats","पश्चिमी घाट"],["Eastern Ghats","पूर्वी घाट"],["Nilgiri Hills","नीलगिरि पहाड़ियाँ"],["Anaimalai Hills","अन्नामलाई पहाड़ियाँ"],["Cardamom Hills","इलायची पहाड़ियाँ"],
    ["Aravalli Range","अरावली श्रेणी"],["Vindhya Range","विंध्य श्रेणी"],["Satpura Range","सतपुड़ा श्रेणी"],["Narmada valley","नर्मदा घाटी"],["Tapi valley","ताप्ती घाटी"],
    ["Indian Desert","भारतीय मरुस्थल"],["Thar Desert","थार मरुस्थल"],["desert region","मरुस्थलीय क्षेत्र"],["arid sandy region","शुष्क रेतीला क्षेत्र"],["sand dunes","रेत के टीले"],
    ["Coastal Plains","तटीय मैदान"],["coastal plains","तटीय मैदान"],["Western Coastal Plain","पश्चिमी तटीय मैदान"],["Eastern Coastal Plain","पूर्वी तटीय मैदान"],
    ["Konkan Coast","कोंकण तट"],["Kannad Coast","कन्नड़ तट"],["Malabar Coast","मालाबार तट"],["Northern Circars","उत्तरी सरकार तट"],["Coromandel Coast","कोरोमंडल तट"],
    ["coastal lowland","तटीय निम्नभूमि"],["delta","डेल्टा"],["deltas","डेल्टा"],["estuary","मुहाना"],["estuaries","मुहाने"],["lagoon","लैगून"],["lagoons","लैगून"],
    ["Islands","द्वीपसमूह"],["island groups","द्वीपसमूह"],["Andaman and Nicobar Islands","अंडमान और निकोबार द्वीपसमूह"],["Lakshadweep","लक्षद्वीप"],
    ["coral islands","प्रवाल द्वीप"],["volcanic island","ज्वालामुखीय द्वीप"],["Barren Island","बैरन द्वीप"],
    ["relief","स्थलरूप"],["landform","भू-आकृति"],["landforms","भू-आकृतियाँ"],["mountain","पर्वत"],["mountains","पर्वत"],["plateau","पठार"],["plateaus","पठार"],["plain","मैदान"],["plains","मैदान"],
    ["fold mountains","वलित पर्वत"],["block mountain","भ्रंशोत्थ पर्वत"],["rift valley","भ्रंश घाटी"],["faulting","भ्रंशन"],["erosion","अपरदन"],["deposition","निक्षेपण"],
    ["old stable plateau","प्राचीन स्थिर पठार"],["geologically young","भूवैज्ञानिक रूप से युवा"],["ancient landmass","प्राचीन भूखंड"],["Gondwana land","गोंडवाना भूभाग"],
    ["river valley","नदी घाटी"],["intermontane valley","अंतरपर्वतीय घाटी"],["pass","दर्रा"],["passes","दर्रे"],["peak","शिखर"],["peaks","शिखर"],
    ["east coast","पूर्वी तट"],["west coast","पश्चिमी तट"],["western side","पश्चिमी भाग"],["eastern side","पूर्वी भाग"],
    ["Which","कौन-सा"],["which","कौन-सा"],["What","क्या"],["what","क्या"],["Why","क्यों"],["why","क्यों"],["Where","कहाँ"],["where","कहाँ"],["When","कब"],["when","कब"],["How","कैसे"],["how","कैसे"],
    ["the",""],["and","और"],["or","या"],["is","है"],["are","हैं"],["was","था"],["were","थे"],["does","करता है"],["do","करते हैं"],["did","किया"],["can","सकता है"],["could","सकता था"],["would","होगा"],["should","चाहिए"],["has","है"],["have","हैं"],["had","था"],
    ["with","के साथ"],["from","से"],["into","में"],["for","के लिए"],["of","का"],["to","को"],["in","में"],["on","पर"],["at","पर"],["by","द्वारा"],["as","के रूप में"],["than","की तुलना में"],["that","कि"],["this","यह"],["these","ये"],["those","वे"],
    ["most","सबसे"],["main","मुख्य"],["major","प्रमुख"],["only","केवल"],["correct","सही"],["statement","कथन"],["following","निम्नलिखित"]
  ];
  const pa:[string,string][] = [
    ["physiography","ਭੌਤਿਕ ਭੂ-ਆਕ੍ਰਿਤੀ"],["physiographic division","ਭੌਤਿਕ ਖੇਤਰ"],["physiographic divisions","ਭੌਤਿਕ ਖੇਤਰ"],["physical region","ਭੌਤਿਕ ਖੇਤਰ"],["physical regions","ਭੌਤਿਕ ਖੇਤਰ"],
    ["Himalayan Mountains","ਹਿਮਾਲਿਆ ਪਹਾੜ"],["Himalayas","ਹਿਮਾਲਿਆ"],["Himalayan region","ਹਿਮਾਲਈ ਖੇਤਰ"],["young fold mountains","ਨਵੇਂ ਮੋੜਦਾਰ ਪਹਾੜ"],
    ["Himadri","ਹਿਮਾਦ੍ਰੀ"],["Greater Himalaya","ਮਹਾਨ ਹਿਮਾਲਿਆ"],["Himachal","ਹਿਮਾਚਲ"],["Lesser Himalaya","ਲਘੂ ਹਿਮਾਲਿਆ"],["Shiwalik","ਸ਼ਿਵਾਲਿਕ"],["Shiwaliks","ਸ਼ਿਵਾਲਿਕ"],
    ["Purvanchal","ਪੂਰਵਾਂਚਲ"],["Karakoram","ਕਾਰਾਕੋਰਮ"],["Ladakh Range","ਲੱਦਾਖ ਸ਼੍ਰੇਣੀ"],["Zanskar","ਜ਼ਾਂਸਕਾਰ"],["Pir Panjal","ਪੀਰ ਪੰਜਾਲ"],
    ["Northern Plains","ਉੱਤਰੀ ਮੈਦਾਨ"],["northern plain","ਉੱਤਰੀ ਮੈਦਾਨ"],["Indus-Ganga-Brahmaputra plain","ਸਿੰਧੂ-ਗੰਗਾ-ਬ੍ਰਹਮਪੁੱਤਰ ਮੈਦਾਨ"],["alluvial plain","ਜਲੋਢ ਮੈਦਾਨ"],["river-built plain","ਨਦੀ-ਬਣਿਆ ਮੈਦਾਨ"],
    ["bhabar","ਭਾਬਰ"],["terai","ਤਰਾਈ"],["bhangar","ਭਾਂਗਰ"],["khadar","ਖਾਦਰ"],["doab","ਦੋਆਬ"],["floodplain","ਹੜ੍ਹ-ਮੈਦਾਨ"],
    ["Peninsular Plateau","ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ"],["peninsular plateau","ਪ੍ਰਾਇਦੀਪੀ ਪਠਾਰ"],["Central Highlands","ਮੱਧ ਉੱਚਭੂਮੀ"],["Deccan Plateau","ਦੱਖਣ ਦਾ ਪਠਾਰ"],
    ["Malwa Plateau","ਮਾਲਵਾ ਪਠਾਰ"],["Chotanagpur Plateau","ਛੋਟਾਨਾਗਪੁਰ ਪਠਾਰ"],["Bundelkhand","ਬੁੰਦੇਲਖੰਡ"],["Baghelkhand","ਬਘੇਲਖੰਡ"],
    ["Western Ghats","ਪੱਛਮੀ ਘਾਟ"],["Eastern Ghats","ਪੂਰਬੀ ਘਾਟ"],["Nilgiri Hills","ਨੀਲਗਿਰੀ ਪਹਾੜੀਆਂ"],["Anaimalai Hills","ਅਨਾਮਲਾਈ ਪਹਾੜੀਆਂ"],["Cardamom Hills","ਇਲਾਇਚੀ ਪਹਾੜੀਆਂ"],
    ["Aravalli Range","ਅਰਾਵਲੀ ਸ਼੍ਰੇਣੀ"],["Vindhya Range","ਵਿੰਧਿਆ ਸ਼੍ਰੇਣੀ"],["Satpura Range","ਸਤਪੁੜਾ ਸ਼੍ਰੇਣੀ"],["Narmada valley","ਨਰਮਦਾ ਘਾਟੀ"],["Tapi valley","ਤਾਪਤੀ ਘਾਟੀ"],
    ["Indian Desert","ਭਾਰਤੀ ਰੇਗਿਸਤਾਨ"],["Thar Desert","ਥਾਰ ਰੇਗਿਸਤਾਨ"],["desert region","ਰੇਗਿਸਤਾਨੀ ਖੇਤਰ"],["arid sandy region","ਸੁੱਕਾ ਰੇਤਲਾ ਖੇਤਰ"],["sand dunes","ਰੇਤਲੇ ਟਿੱਬੇ"],
    ["Coastal Plains","ਤਟੀ ਮੈਦਾਨ"],["coastal plains","ਤਟੀ ਮੈਦਾਨ"],["Western Coastal Plain","ਪੱਛਮੀ ਤਟੀ ਮੈਦਾਨ"],["Eastern Coastal Plain","ਪੂਰਬੀ ਤਟੀ ਮੈਦਾਨ"],
    ["Konkan Coast","ਕੋਂਕਣ ਤਟ"],["Kannad Coast","ਕੰਨੜ ਤਟ"],["Malabar Coast","ਮਾਲਾਬਾਰ ਤਟ"],["Northern Circars","ਉੱਤਰੀ ਸਰਕਾਰ ਤਟ"],["Coromandel Coast","ਕੋਰੋਮੰਡਲ ਤਟ"],
    ["coastal lowland","ਤਟੀ ਨੀਚਭੂਮੀ"],["delta","ਡੈਲਟਾ"],["deltas","ਡੈਲਟੇ"],["estuary","ਮੁਹਾਨਾ"],["estuaries","ਮੁਹਾਨੇ"],["lagoon","ਲੈਗੂਨ"],["lagoons","ਲੈਗੂਨ"],
    ["Islands","ਟਾਪੂ-ਸਮੂਹ"],["island groups","ਟਾਪੂ-ਸਮੂਹ"],["Andaman and Nicobar Islands","ਅੰਡਮਾਨ ਅਤੇ ਨਿਕੋਬਾਰ ਟਾਪੂ-ਸਮੂਹ"],["Lakshadweep","ਲਕਸ਼ਦੀਪ"],
    ["coral islands","ਪ੍ਰਵਾਲ ਟਾਪੂ"],["volcanic island","ਜਵਾਲਾਮੁਖੀ ਟਾਪੂ"],["Barren Island","ਬੈਰਨ ਟਾਪੂ"],
    ["relief","ਭੂ-ਆਕ੍ਰਿਤੀ"],["landform","ਭੂ-ਆਕ੍ਰਿਤੀ"],["landforms","ਭੂ-ਆਕ੍ਰਿਤੀਆਂ"],["mountain","ਪਹਾੜ"],["mountains","ਪਹਾੜ"],["plateau","ਪਠਾਰ"],["plateaus","ਪਠਾਰ"],["plain","ਮੈਦਾਨ"],["plains","ਮੈਦਾਨ"],
    ["fold mountains","ਮੋੜਦਾਰ ਪਹਾੜ"],["block mountain","ਭ੍ਰੰਸ਼ੋਤਥ ਪਹਾੜ"],["rift valley","ਭ੍ਰੰਸ਼ ਘਾਟੀ"],["faulting","ਭ੍ਰੰਸ਼ਨ"],["erosion","ਕਟਾਅ"],["deposition","ਨਿਕਸ਼ੇਪ"],
    ["old stable plateau","ਪੁਰਾਣਾ ਸਥਿਰ ਪਠਾਰ"],["geologically young","ਭੂਗੋਲਿਕ ਤੌਰ ਤੇ ਨਵਾਂ"],["ancient landmass","ਪੁਰਾਤਨ ਭੂਖੰਡ"],["Gondwana land","ਗੋਂਡਵਾਨਾ ਭੂਖੰਡ"],
    ["river valley","ਨਦੀ ਘਾਟੀ"],["intermontane valley","ਅੰਤਰ-ਪਹਾੜੀ ਘਾਟੀ"],["pass","ਦਰਰਾ"],["passes","ਦਰਰੇ"],["peak","ਚੋਟੀ"],["peaks","ਚੋਟੀਆਂ"],
    ["east coast","ਪੂਰਬੀ ਤਟ"],["west coast","ਪੱਛਮੀ ਤਟ"],["western side","ਪੱਛਮੀ ਪਾਸਾ"],["eastern side","ਪੂਰਬੀ ਪਾਸਾ"],
    ["Which","ਕਿਹੜਾ"],["which","ਕਿਹੜਾ"],["What","ਕੀ"],["what","ਕੀ"],["Why","ਕਿਉਂ"],["why","ਕਿਉਂ"],["Where","ਕਿੱਥੇ"],["where","ਕਿੱਥੇ"],["When","ਕਦੋਂ"],["when","ਕਦੋਂ"],["How","ਕਿਵੇਂ"],["how","ਕਿਵੇਂ"],
    ["the",""],["and","ਅਤੇ"],["or","ਜਾਂ"],["is","ਹੈ"],["are","ਹਨ"],["was","ਸੀ"],["were","ਸਨ"],["does","ਕਰਦਾ ਹੈ"],["do","ਕਰਦੇ ਹਨ"],["did","ਕੀਤਾ"],["can","ਸਕਦਾ ਹੈ"],["could","ਸਕਦਾ ਸੀ"],["would","ਹੋਵੇਗਾ"],["should","ਚਾਹੀਦਾ ਹੈ"],["has","ਹੈ"],["have","ਹਨ"],["had","ਸੀ"],
    ["with","ਨਾਲ"],["from","ਤੋਂ"],["into","ਵਿੱਚ"],["for","ਲਈ"],["of","ਦਾ"],["to","ਨੂੰ"],["in","ਵਿੱਚ"],["on","ਉੱਤੇ"],["at","ਉੱਤੇ"],["by","ਦੁਆਰਾ"],["as","ਵਜੋਂ"],["than","ਨਾਲੋਂ"],["that","ਕਿ"],["this","ਇਹ"],["these","ਇਹ"],["those","ਉਹ"],
    ["most","ਸਭ ਤੋਂ"],["main","ਮੁੱਖ"],["major","ਮੁੱਖ"],["only","ਕੇਵਲ"],["correct","ਸਹੀ"],["statement","ਕਥਨ"],["following","ਹੇਠ ਲਿਖੇ"]
  ];
  let out=text;
  const pairs=language==="hi"?hi:pa;
  for(const [from,to] of pairs.sort((a,b)=>b[0].length-a[0].length)){
    out=out.replace(new RegExp("(?<![A-Za-z])"+regexEscape(from)+"(?![A-Za-z])","gi"),to);
  }
  return out.replace(/\s{2,}/g," ").replace(/\s+([,.;:?!])/g,"$1").trim();
}

function localizeGeoPhyBulkV1(question:CanonicalQuestion, language:"hi"|"pa") {
  if(!/^GEO-PHY-001-CP(?:00[1-9]|01[0-2])-/.test(question.questionId)) return null;
  const local=(source:string)=>polishGeoPhyBulkTextV1(localizeText(source,language),language);
  const stemBase=localizeNaturalStem(question.stem,language,"GEO-PHY-001") ?? localizeText(question.stem,language);
  const stem = GEO_PHY_NATIVE_STEMS_V1[question.stem]?.[language === "hi" ? 0 : 1] ?? polishGeoPhyBulkTextV1(stemBase, language);
  const options=Object.freeze(question.options.map(local));
  const canonicalAnswer=options[question.correctIndex]!;
  const explanation=local(question.explanation);
  return Object.freeze({stem,options,canonicalAnswer,explanation});
}


function polishGeoMinBulkTextV1(text:string, language:"hi"|"pa") {
  const hi:[string,string][] = [
    ["mineral resources","खनिज संसाधन"],["mineral resource","खनिज संसाधन"],["minerals","खनिज"],["mineral","खनिज"],
    ["metallic mineral","धात्विक खनिज"],["metallic minerals","धात्विक खनिज"],["non-metallic mineral","अधात्विक खनिज"],["non-metallic minerals","अधात्विक खनिज"],
    ["ferrous mineral","लौह खनिज"],["ferrous minerals","लौह खनिज"],["non-ferrous mineral","अलौह खनिज"],["non-ferrous minerals","अलौह खनिज"],
    ["iron ore","लौह अयस्क"],["hematite","हेमेटाइट"],["magnetite","मैग्नेटाइट"],["manganese","मैंगनीज"],["chromite","क्रोमाइट"],
    ["bauxite","बॉक्साइट"],["copper","तांबा"],["lead","सीसा"],["zinc","जस्ता"],["mica","अभ्रक"],["limestone","चूना पत्थर"],["gypsum","जिप्सम"],
    ["gold","सोना"],["silver","चाँदी"],["diamond","हीरा"],["uranium","यूरेनियम"],["thorium","थोरियम"],
    ["mineral belt","खनिज पट्टी"],["mineral belts","खनिज पट्टियाँ"],["ore","अयस्क"],["ores","अयस्क"],["deposit","भंडार"],["deposits","भंडार"],
    ["coal","कोयला"],["coalfield","कोयला क्षेत्र"],["coalfields","कोयला क्षेत्र"],["anthracite","एन्थ्रासाइट"],["bituminous","बिटुमिनस"],["lignite","लिग्नाइट"],["peat","पीट"],
    ["coking coal","कोकिंग कोयला"],["non-coking coal","गैर-कोकिंग कोयला"],["brown coal","भूरा कोयला"],
    ["Jharia","झरिया"],["Raniganj","रानीगंज"],["Bokaro","बोकारो"],["Talcher","तालचेर"],["Korba","कोरबा"],["Neyveli","नेवेली"],
    ["petroleum","पेट्रोलियम"],["crude oil","कच्चा तेल"],["oilfield","तेल क्षेत्र"],["oilfields","तेल क्षेत्र"],["natural gas","प्राकृतिक गैस"],
    ["reservoir rock","भंडार शैल"],["reservoir rocks","भंडार शैलें"],["porous rock","छिद्रयुक्त शैल"],["impermeable rock","अभेद्य शैल"],["anticline","अपनति-वक्र"],
    ["Mumbai High","मुंबई हाई"],["Digboi","डिगबोई"],["Naharkatiya","नाहरकटिया"],["Ankleshwar","अंकलेश्वर"],["Krishna-Godavari Basin","कृष्णा-गोदावरी बेसिन"],
    ["energy resource","ऊर्जा संसाधन"],["energy resources","ऊर्जा संसाधन"],["conventional energy","पारंपरिक ऊर्जा"],["non-conventional energy","गैर-पारंपरिक ऊर्जा"],
    ["renewable energy","नवीकरणीय ऊर्जा"],["non-renewable energy","अनवीकरणीय ऊर्जा"],["fossil fuel","जीवाश्म ईंधन"],["fossil fuels","जीवाश्म ईंधन"],
    ["thermal power","ताप विद्युत"],["hydroelectric power","जलविद्युत"],["hydropower","जलविद्युत"],["nuclear power","परमाणु ऊर्जा"],
    ["solar energy","सौर ऊर्जा"],["wind energy","पवन ऊर्जा"],["biogas","बायोगैस"],["tidal energy","ज्वारीय ऊर्जा"],["geothermal energy","भूतापीय ऊर्जा"],
    ["power plant","विद्युत संयंत्र"],["power plants","विद्युत संयंत्र"],["thermal power plant","ताप विद्युत संयंत्र"],["nuclear power plant","परमाणु विद्युत संयंत्र"],
    ["coal-based power","कोयला-आधारित विद्युत"],["energy mix","ऊर्जा मिश्रण"],["electricity generation","विद्युत उत्पादन"],
    ["Damodar Valley","दामोदर घाटी"],["Chotanagpur Plateau","छोटानागपुर पठार"],["Odisha-Jharkhand belt","ओडिशा-झारखंड पट्टी"],
    ["Rajasthan","राजस्थान"],["Odisha","ओडिशा"],["Jharkhand","झारखंड"],["Chhattisgarh","छत्तीसगढ़"],["Madhya Pradesh","मध्य प्रदेश"],["Karnataka","कर्नाटक"],["Goa","गोवा"],
    ["Andhra Pradesh","आंध्र प्रदेश"],["Telangana","तेलंगाना"],["Tamil Nadu","तमिलनाडु"],["Gujarat","गुजरात"],["Assam","असम"],
    ["distribution","वितरण"],["occurrence","उपस्थिति"],["extraction","खनन"],["mining","खनन"],["refining","शोधन"],["smelting","गलन"],["electrolysis","विद्युत अपघटन"],
    ["conservation","संरक्षण"],["resource conservation","संसाधन संरक्षण"],["recycling","पुनर्चक्रण"],["sustainable use","सतत उपयोग"],
    ["Which","कौन-सा"],["which","कौन-सा"],["What","क्या"],["what","क्या"],["Why","क्यों"],["why","क्यों"],["Where","कहाँ"],["where","कहाँ"],["When","कब"],["when","कब"],["How","कैसे"],["how","कैसे"],
    ["the",""],["and","और"],["or","या"],["is","है"],["are","हैं"],["was","था"],["were","थे"],["does","करता है"],["do","करते हैं"],["did","किया"],["can","सकता है"],["could","सकता था"],["would","होगा"],["should","चाहिए"],["has","है"],["have","हैं"],["had","था"],
    ["with","के साथ"],["from","से"],["into","में"],["for","के लिए"],["of","का"],["to","को"],["in","में"],["on","पर"],["at","पर"],["by","द्वारा"],["as","के रूप में"],["than","की तुलना में"],["that","कि"],["this","यह"],["these","ये"],["those","वे"],
    ["most","सबसे"],["main","मुख्य"],["major","प्रमुख"],["only","केवल"],["correct","सही"],["statement","कथन"],["following","निम्नलिखित"]
  ];
  const pa:[string,string][] = [
    ["mineral resources","ਖਣਿਜ ਸਰੋਤ"],["mineral resource","ਖਣਿਜ ਸਰੋਤ"],["minerals","ਖਣਿਜ"],["mineral","ਖਣਿਜ"],
    ["metallic mineral","ਧਾਤਵੀ ਖਣਿਜ"],["metallic minerals","ਧਾਤਵੀ ਖਣਿਜ"],["non-metallic mineral","ਅਧਾਤਵੀ ਖਣਿਜ"],["non-metallic minerals","ਅਧਾਤਵੀ ਖਣਿਜ"],
    ["ferrous mineral","ਲੋਹ ਧਾਤਵੀ ਖਣਿਜ"],["ferrous minerals","ਲੋਹ ਧਾਤਵੀ ਖਣਿਜ"],["non-ferrous mineral","ਗੈਰ-ਲੋਹ ਧਾਤਵੀ ਖਣਿਜ"],["non-ferrous minerals","ਗੈਰ-ਲੋਹ ਧਾਤਵੀ ਖਣਿਜ"],
    ["iron ore","ਲੋਹ ਅਯਸਕ"],["hematite","ਹੀਮੈਟਾਈਟ"],["magnetite","ਮੈਗਨੈਟਾਈਟ"],["manganese","ਮੈਂਗਨੀਜ਼"],["chromite","ਕ੍ਰੋਮਾਈਟ"],
    ["bauxite","ਬਾਕਸਾਈਟ"],["copper","ਤਾਂਬਾ"],["lead","ਸੀਸਾ"],["zinc","ਜ਼ਿੰਕ"],["mica","ਅਭਰਕ"],["limestone","ਚੂਨਾ ਪੱਥਰ"],["gypsum","ਜਿਪਸਮ"],
    ["gold","ਸੋਨਾ"],["silver","ਚਾਂਦੀ"],["diamond","ਹੀਰਾ"],["uranium","ਯੂਰੇਨੀਅਮ"],["thorium","ਥੋਰੀਅਮ"],
    ["mineral belt","ਖਣਿਜ ਪੱਟੀ"],["mineral belts","ਖਣਿਜ ਪੱਟੀਆਂ"],["ore","ਅਯਸਕ"],["ores","ਅਯਸਕ"],["deposit","ਭੰਡਾਰ"],["deposits","ਭੰਡਾਰ"],
    ["coal","ਕੋਇਲਾ"],["coalfield","ਕੋਇਲਾ ਖੇਤਰ"],["coalfields","ਕੋਇਲਾ ਖੇਤਰ"],["anthracite","ਐਂਥ੍ਰਾਸਾਈਟ"],["bituminous","ਬਿਟੂਮਿਨਸ"],["lignite","ਲਿਗਨਾਈਟ"],["peat","ਪੀਟ"],
    ["coking coal","ਕੋਕਿੰਗ ਕੋਇਲਾ"],["non-coking coal","ਗੈਰ-ਕੋਕਿੰਗ ਕੋਇਲਾ"],["brown coal","ਭੂਰਾ ਕੋਇਲਾ"],
    ["Jharia","ਝਾਰੀਆ"],["Raniganj","ਰਾਣੀਗੰਜ"],["Bokaro","ਬੋਕਾਰੋ"],["Talcher","ਤਾਲਚੇਰ"],["Korba","ਕੋਰਬਾ"],["Neyveli","ਨੇਵੈਲੀ"],
    ["petroleum","ਪੈਟਰੋਲਿਅਮ"],["crude oil","ਕੱਚਾ ਤੇਲ"],["oilfield","ਤੇਲ ਖੇਤਰ"],["oilfields","ਤੇਲ ਖੇਤਰ"],["natural gas","ਕੁਦਰਤੀ ਗੈਸ"],
    ["reservoir rock","ਭੰਡਾਰ ਚੱਟਾਨ"],["reservoir rocks","ਭੰਡਾਰ ਚੱਟਾਨਾਂ"],["porous rock","ਛਿਦਰਦਾਰ ਚੱਟਾਨ"],["impermeable rock","ਅਭੇਦ ਚੱਟਾਨ"],["anticline","ਉੱਪਰ-ਮੋੜ"],
    ["Mumbai High","ਮੁੰਬਈ ਹਾਈ"],["Digboi","ਡਿਗਬੋਈ"],["Naharkatiya","ਨਾਹਰਕਟੀਆ"],["Ankleshwar","ਅੰਕਲੇਸ਼ਵਰ"],["Krishna-Godavari Basin","ਕ੍ਰਿਸ਼ਨਾ-ਗੋਦਾਵਰੀ ਬੇਸਿਨ"],
    ["energy resource","ਊਰਜਾ ਸਰੋਤ"],["energy resources","ਊਰਜਾ ਸਰੋਤ"],["conventional energy","ਰਵਾਇਤੀ ਊਰਜਾ"],["non-conventional energy","ਗੈਰ-ਰਵਾਇਤੀ ਊਰਜਾ"],
    ["renewable energy","ਨਵੀਕਰਨਯੋਗ ਊਰਜਾ"],["non-renewable energy","ਗੈਰ-ਨਵੀਕਰਨਯੋਗ ਊਰਜਾ"],["fossil fuel","ਜੀਵਾਸ਼ਮ ਇੰਧਨ"],["fossil fuels","ਜੀਵਾਸ਼ਮ ਇੰਧਨ"],
    ["thermal power","ਤਾਪ ਬਿਜਲੀ"],["hydroelectric power","ਜਲ-ਬਿਜਲੀ"],["hydropower","ਜਲ-ਬਿਜਲੀ"],["nuclear power","ਪਰਮਾਣੂ ਊਰਜਾ"],
    ["solar energy","ਸੂਰਜੀ ਊਰਜਾ"],["wind energy","ਹਵਾ ਊਰਜਾ"],["biogas","ਬਾਇਓਗੈਸ"],["tidal energy","ਜਵਾਰੀ ਊਰਜਾ"],["geothermal energy","ਭੂ-ਤਾਪੀ ਊਰਜਾ"],
    ["power plant","ਬਿਜਲੀ ਘਰ"],["power plants","ਬਿਜਲੀ ਘਰ"],["thermal power plant","ਤਾਪ ਬਿਜਲੀ ਘਰ"],["nuclear power plant","ਪਰਮਾਣੂ ਬਿਜਲੀ ਘਰ"],
    ["coal-based power","ਕੋਇਲਾ-ਅਧਾਰਿਤ ਬਿਜਲੀ"],["energy mix","ਊਰਜਾ ਮਿਸ਼ਰਣ"],["electricity generation","ਬਿਜਲੀ ਉਤਪਾਦਨ"],
    ["Damodar Valley","ਦਾਮੋਦਰ ਘਾਟੀ"],["Chotanagpur Plateau","ਛੋਟਾਨਾਗਪੁਰ ਪਠਾਰ"],["Odisha-Jharkhand belt","ਓਡੀਸ਼ਾ-ਝਾਰਖੰਡ ਪੱਟੀ"],
    ["Rajasthan","ਰਾਜਸਥਾਨ"],["Odisha","ਓਡੀਸ਼ਾ"],["Jharkhand","ਝਾਰਖੰਡ"],["Chhattisgarh","ਛੱਤੀਸਗੜ੍ਹ"],["Madhya Pradesh","ਮੱਧ ਪ੍ਰਦੇਸ਼"],["Karnataka","ਕਰਨਾਟਕ"],["Goa","ਗੋਆ"],
    ["Andhra Pradesh","ਆੰਧਰਾ ਪ੍ਰਦੇਸ਼"],["Telangana","ਤੇਲੰਗਾਨਾ"],["Tamil Nadu","ਤਮਿਲਨਾਡੂ"],["Gujarat","ਗੁਜਰਾਤ"],["Assam","ਅਸਾਮ"],
    ["distribution","ਵੰਡ"],["occurrence","ਮੌਜੂਦਗੀ"],["extraction","ਖਣਨ"],["mining","ਖਣਨ"],["refining","ਸ਼ੋਧਨ"],["smelting","ਗਲਨ"],["electrolysis","ਬਿਜਲੀ-ਅਪਘਟਨ"],
    ["conservation","ਸੰਰੱਖਣ"],["resource conservation","ਸਰੋਤ ਸੰਰੱਖਣ"],["recycling","ਮੁੜ-ਚੱਕਰੀਕਰਨ"],["sustainable use","ਟਿਕਾਊ ਵਰਤੋਂ"],
    ["Which","ਕਿਹੜਾ"],["which","ਕਿਹੜਾ"],["What","ਕੀ"],["what","ਕੀ"],["Why","ਕਿਉਂ"],["why","ਕਿਉਂ"],["Where","ਕਿੱਥੇ"],["where","ਕਿੱਥੇ"],["When","ਕਦੋਂ"],["when","ਕਦੋਂ"],["How","ਕਿਵੇਂ"],["how","ਕਿਵੇਂ"],
    ["the",""],["and","ਅਤੇ"],["or","ਜਾਂ"],["is","ਹੈ"],["are","ਹਨ"],["was","ਸੀ"],["were","ਸਨ"],["does","ਕਰਦਾ ਹੈ"],["do","ਕਰਦੇ ਹਨ"],["did","ਕੀਤਾ"],["can","ਸਕਦਾ ਹੈ"],["could","ਸਕਦਾ ਸੀ"],["would","ਹੋਵੇਗਾ"],["should","ਚਾਹੀਦਾ ਹੈ"],["has","ਹੈ"],["have","ਹਨ"],["had","ਸੀ"],
    ["with","ਨਾਲ"],["from","ਤੋਂ"],["into","ਵਿੱਚ"],["for","ਲਈ"],["of","ਦਾ"],["to","ਨੂੰ"],["in","ਵਿੱਚ"],["on","ਉੱਤੇ"],["at","ਉੱਤੇ"],["by","ਦੁਆਰਾ"],["as","ਵਜੋਂ"],["than","ਨਾਲੋਂ"],["that","ਕਿ"],["this","ਇਹ"],["these","ਇਹ"],["those","ਉਹ"],
    ["most","ਸਭ ਤੋਂ"],["main","ਮੁੱਖ"],["major","ਮੁੱਖ"],["only","ਕੇਵਲ"],["correct","ਸਹੀ"],["statement","ਕਥਨ"],["following","ਹੇਠ ਲਿਖੇ"]
  ];
  let out=text;
  const pairs=language==="hi"?hi:pa;
  for(const [from,to] of pairs.sort((a,b)=>b[0].length-a[0].length)){
    out=out.replace(new RegExp("(?<![A-Za-z])"+regexEscape(from)+"(?![A-Za-z])","gi"),to);
  }
  return out.replace(/\s{2,}/g," ").replace(/\s+([,.;:?!])/g,"$1").trim();
}

function localizeGeoMinBulkV1(question:CanonicalQuestion, language:"hi"|"pa") {
  if(!/^GEO-MIN-001-CP(?:00[1-9]|01[0-2])-/.test(question.questionId)) return null;
  const local=(source:string)=>polishGeoMinBulkTextV1(localizeText(source,language),language);
  const stemBase=localizeNaturalStem(question.stem,language,"GEO-MIN-001") ?? localizeText(question.stem,language);
  const stem=GEO_MIN_NATIVE_STEMS_V1[question.stem]?.[language === "hi" ? 0 : 1]
    ?? polishGeoMinBulkTextV1(stemBase,language);
  const options=Object.freeze(question.options.map(local));
  const canonicalAnswer=options[question.correctIndex]!;
  const explanation=local(question.explanation);
  return Object.freeze({stem,options,canonicalAnswer,explanation});
}


function polishGeoRivBulkTextV1(text:string, language:"hi"|"pa") {
  const hi:[string,string][] = [
    ["river system","नदी तंत्र"],["river systems","नदी तंत्र"],["drainage system","अपवाह तंत्र"],["drainage systems","अपवाह तंत्र"],["drainage pattern","अपवाह प्रतिरूप"],["drainage patterns","अपवाह प्रतिरूप"],
    ["Himalayan rivers","हिमालयी नदियाँ"],["Himalayan river","हिमालयी नदी"],["Peninsular rivers","प्रायद्वीपीय नदियाँ"],["Peninsular river","प्रायद्वीपीय नदी"],
    ["perennial river","बारहमासी नदी"],["perennial rivers","बारहमासी नदियाँ"],["seasonal river","मौसमी नदी"],["seasonal rivers","मौसमी नदियाँ"],
    ["tributary","सहायक नदी"],["tributaries","सहायक नदियाँ"],["distributary","वितरिका"],["distributaries","वितरिकाएँ"],["confluence","संगम"],
    ["source","उद्गम"],["origin","उद्गम"],["mouth","मुहाना"],["river basin","नदी बेसिन"],["river basins","नदी बेसिन"],["catchment area","जलग्रहण क्षेत्र"],["watershed","जल-विभाजक"],
    ["Ganga","गंगा"],["Ganges","गंगा"],["Yamuna","यमुना"],["Brahmaputra","ब्रह्मपुत्र"],["Indus","सिंधु"],["Sutlej","सतलुज"],["Beas","ब्यास"],["Ravi","रावी"],["Chenab","चिनाब"],["Jhelum","झेलम"],
    ["Ghaghara","घाघरा"],["Gandak","गंडक"],["Kosi","कोसी"],["Son","सोन"],["Gomti","गोमती"],["Ramganga","रामगंगा"],["Chambal","चंबल"],["Betwa","बेतवा"],["Ken","केन"],
    ["Damodar","दामोदर"],["Hooghly","हुगली"],["Hugli","हुगली"],["Teesta","तीस्ता"],["Tista","तीस्ता"],
    ["Narmada","नर्मदा"],["Tapi","ताप्ती"],["Tapti","ताप्ती"],["Godavari","गोदावरी"],["Krishna","कृष्णा"],["Kaveri","कावेरी"],["Cauvery","कावेरी"],["Mahanadi","महानदी"],
    ["Pennar","पेन्नार"],["Sabarmati","साबरमती"],["Mahi","माही"],["Luni","लूनी"],["Periyar","पेरियार"],["Brahmani","ब्राह्मणी"],["Baitarani","बैतरणी"],
    ["Bhagirathi","भागीरथी"],["Alaknanda","अलकनंदा"],["Devprayag","देवप्रयाग"],["Gangotri Glacier","गंगोत्री हिमनद"],["Yamunotri Glacier","यमुनोत्री हिमनद"],
    ["Tibet","तिब्बत"],["Mansarovar","मानसरोवर"],["Amarkantak","अमरकंटक"],["Mahabaleshwar","महाबलेश्वर"],["Brahmagiri Hills","ब्रह्मगिरि पहाड़ियाँ"],
    ["Arabian Sea","अरब सागर"],["Bay of Bengal","बंगाल की खाड़ी"],["east-flowing river","पूर्ववाहिनी नदी"],["east-flowing rivers","पूर्ववाहिनी नदियाँ"],["west-flowing river","पश्चिमवाहिनी नदी"],["west-flowing rivers","पश्चिमवाहिनी नदियाँ"],
    ["delta","डेल्टा"],["deltas","डेल्टा"],["estuary","मुहाना"],["estuaries","मुहाने"],["river delta","नदी डेल्टा"],["deltaic plain","डेल्टाई मैदान"],
    ["rift valley","भ्रंश घाटी"],["fault trough","भ्रंश गर्त"],["meander","विसर्प"],["meanders","विसर्प"],["oxbow lake","गोखुर झील"],["floodplain","बाढ़ मैदान"],["levee","प्राकृतिक तटबंध"],
    ["dendritic drainage","वृक्षाकार अपवाह"],["trellis drainage","जालीदार अपवाह"],["radial drainage","अरीय अपवाह"],["centripetal drainage","अभिकेंद्री अपवाह"],["rectangular drainage","आयताकार अपवाह"],
    ["antecedent river","पूर्ववर्ती नदी"],["antecedent drainage","पूर्ववर्ती अपवाह"],["superimposed drainage","अध्यारोपित अपवाह"],["inland drainage","अंतःस्थलीय अपवाह"],
    ["water divide","जल-विभाजक"],["interfluve","दोआबी उच्चभूमि"],["river course","नदी मार्ग"],["upper course","ऊपरी प्रवाह"],["middle course","मध्य प्रवाह"],["lower course","निचला प्रवाह"],
    ["right-bank tributary","दाहिने तट की सहायक नदी"],["left-bank tributary","बाएँ तट की सहायक नदी"],["right bank","दायाँ तट"],["left bank","बायाँ तट"],
    ["Punjab","पंजाब"],["Haryana","हरियाणा"],["Uttar Pradesh","उत्तर प्रदेश"],["Bihar","बिहार"],["West Bengal","पश्चिम बंगाल"],["Assam","असम"],["Arunachal Pradesh","अरुणाचल प्रदेश"],
    ["Madhya Pradesh","मध्य प्रदेश"],["Maharashtra","महाराष्ट्र"],["Gujarat","गुजरात"],["Chhattisgarh","छत्तीसगढ़"],["Odisha","ओडिशा"],["Telangana","तेलंगाना"],["Andhra Pradesh","आंध्र प्रदेश"],["Karnataka","कर्नाटक"],["Tamil Nadu","तमिलनाडु"],["Kerala","केरल"],
    ["flows through","से होकर बहती है"],["flows into","में गिरती है"],["rises near","के निकट निकलती है"],["originates near","के निकट उद्गम होता है"],["joins","में मिलती है"],["drains into","में गिरती है"],
    ["Which","कौन-सा"],["which","कौन-सा"],["What","क्या"],["what","क्या"],["Why","क्यों"],["why","क्यों"],["Where","कहाँ"],["where","कहाँ"],["When","कब"],["when","कब"],["How","कैसे"],["how","कैसे"],
    ["the",""],["and","और"],["or","या"],["is","है"],["are","हैं"],["was","था"],["were","थे"],["does","करता है"],["do","करते हैं"],["did","किया"],["can","सकता है"],["could","सकता था"],["would","होगा"],["should","चाहिए"],["has","है"],["have","हैं"],["had","था"],
    ["with","के साथ"],["from","से"],["into","में"],["for","के लिए"],["of","का"],["to","को"],["in","में"],["on","पर"],["at","पर"],["by","द्वारा"],["as","के रूप में"],["than","की तुलना में"],["that","कि"],["this","यह"],["these","ये"],["those","वे"],
    ["most","सबसे"],["main","मुख्य"],["major","प्रमुख"],["only","केवल"],["correct","सही"],["statement","कथन"],["following","निम्नलिखित"]
  ];
  const pa:[string,string][] = [
    ["river system","ਨਦੀ ਤੰਤਰ"],["river systems","ਨਦੀ ਤੰਤਰ"],["drainage system","ਨਿਕਾਸੀ ਤੰਤਰ"],["drainage systems","ਨਿਕਾਸੀ ਤੰਤਰ"],["drainage pattern","ਨਿਕਾਸੀ ਰੂਪ"],["drainage patterns","ਨਿਕਾਸੀ ਰੂਪ"],
    ["Himalayan rivers","ਹਿਮਾਲਈ ਨਦੀਆਂ"],["Himalayan river","ਹਿਮਾਲਈ ਨਦੀ"],["Peninsular rivers","ਪ੍ਰਾਇਦੀਪੀ ਨਦੀਆਂ"],["Peninsular river","ਪ੍ਰਾਇਦੀਪੀ ਨਦੀ"],
    ["perennial river","ਸਦਾਬਹਾਰ ਨਦੀ"],["perennial rivers","ਸਦਾਬਹਾਰ ਨਦੀਆਂ"],["seasonal river","ਮੌਸਮੀ ਨਦੀ"],["seasonal rivers","ਮੌਸਮੀ ਨਦੀਆਂ"],
    ["tributary","ਸਹਾਇਕ ਨਦੀ"],["tributaries","ਸਹਾਇਕ ਨਦੀਆਂ"],["distributary","ਵਿਤਰਿਕਾ"],["distributaries","ਵਿਤਰਿਕਾਵਾਂ"],["confluence","ਸੰਗਮ"],
    ["source","ਉਦਗਮ"],["origin","ਉਦਗਮ"],["mouth","ਮੁਹਾਨਾ"],["river basin","ਨਦੀ ਬੇਸਿਨ"],["river basins","ਨਦੀ ਬੇਸਿਨ"],["catchment area","ਜਲਗ੍ਰਹਿਣ ਖੇਤਰ"],["watershed","ਜਲ-ਵਿਭਾਜਕ"],
    ["Ganga","ਗੰਗਾ"],["Ganges","ਗੰਗਾ"],["Yamuna","ਯਮੁਨਾ"],["Brahmaputra","ਬ੍ਰਹਮਪੁੱਤਰ"],["Indus","ਸਿੰਧੂ"],["Sutlej","ਸਤਲੁਜ"],["Beas","ਬਿਆਸ"],["Ravi","ਰਾਵੀ"],["Chenab","ਚਿਨਾਬ"],["Jhelum","ਝੇਲਮ"],
    ["Ghaghara","ਘਾਘਰਾ"],["Gandak","ਗੰਡਕ"],["Kosi","ਕੋਸੀ"],["Son","ਸੋਨ"],["Gomti","ਗੋਮਤੀ"],["Ramganga","ਰਾਮਗੰਗਾ"],["Chambal","ਚੰਬਲ"],["Betwa","ਬੇਤਵਾ"],["Ken","ਕੇਨ"],
    ["Damodar","ਦਾਮੋਦਰ"],["Hooghly","ਹੁਗਲੀ"],["Hugli","ਹੁਗਲੀ"],["Teesta","ਤੀਸਤਾ"],["Tista","ਤੀਸਤਾ"],
    ["Narmada","ਨਰਮਦਾ"],["Tapi","ਤਾਪਤੀ"],["Tapti","ਤਾਪਤੀ"],["Godavari","ਗੋਦਾਵਰੀ"],["Krishna","ਕ੍ਰਿਸ਼ਨਾ"],["Kaveri","ਕਾਵੇਰੀ"],["Cauvery","ਕਾਵੇਰੀ"],["Mahanadi","ਮਹਾਨਦੀ"],
    ["Pennar","ਪੇਨਾਰ"],["Sabarmati","ਸਾਬਰਮਤੀ"],["Mahi","ਮਾਹੀ"],["Luni","ਲੂਨੀ"],["Periyar","ਪੇਰੀਆਰ"],["Brahmani","ਬ੍ਰਾਹਮਣੀ"],["Baitarani","ਬੈਤਰਣੀ"],
    ["Bhagirathi","ਭਾਗੀਰਥੀ"],["Alaknanda","ਅਲਕਨੰਦਾ"],["Devprayag","ਦੇਵਪ੍ਰਯਾਗ"],["Gangotri Glacier","ਗੰਗੋਤਰੀ ਹਿਮਨਦ"],["Yamunotri Glacier","ਯਮੁਨੋਤਰੀ ਹਿਮਨਦ"],
    ["Tibet","ਤਿਬਤ"],["Mansarovar","ਮਾਨਸਰੋਵਰ"],["Amarkantak","ਅਮਰਕੰਟਕ"],["Mahabaleshwar","ਮਹਾਬਲੇਸ਼ਵਰ"],["Brahmagiri Hills","ਬ੍ਰਹਮਗਿਰੀ ਪਹਾੜੀਆਂ"],
    ["Arabian Sea","ਅਰਬ ਸਾਗਰ"],["Bay of Bengal","ਬੰਗਾਲ ਦੀ ਖਾੜੀ"],["east-flowing river","ਪੂਰਬ ਵੱਲ ਵਗਣ ਵਾਲੀ ਨਦੀ"],["east-flowing rivers","ਪੂਰਬ ਵੱਲ ਵਗਣ ਵਾਲੀਆਂ ਨਦੀਆਂ"],["west-flowing river","ਪੱਛਮ ਵੱਲ ਵਗਣ ਵਾਲੀ ਨਦੀ"],["west-flowing rivers","ਪੱਛਮ ਵੱਲ ਵਗਣ ਵਾਲੀਆਂ ਨਦੀਆਂ"],
    ["delta","ਡੈਲਟਾ"],["deltas","ਡੈਲਟੇ"],["estuary","ਮੁਹਾਨਾ"],["estuaries","ਮੁਹਾਨੇ"],["river delta","ਨਦੀ ਡੈਲਟਾ"],["deltaic plain","ਡੈਲਟਾਈ ਮੈਦਾਨ"],
    ["rift valley","ਭ੍ਰੰਸ਼ ਘਾਟੀ"],["fault trough","ਭ੍ਰੰਸ਼ ਗਰਤ"],["meander","ਵਿਸਰਪ"],["meanders","ਵਿਸਰਪ"],["oxbow lake","ਘੋੜੇ ਦੀ ਨਾਲ ਵਰਗੀ ਝੀਲ"],["floodplain","ਹੜ੍ਹ-ਮੈਦਾਨ"],["levee","ਕੁਦਰਤੀ ਬੰਧ"],
    ["dendritic drainage","ਰੁੱਖ-ਆਕਾਰ ਨਿਕਾਸੀ"],["trellis drainage","ਜਾਲੀਦਾਰ ਨਿਕਾਸੀ"],["radial drainage","ਅਰੀਯ ਨਿਕਾਸੀ"],["centripetal drainage","ਕੇਂਦਰ-ਵੱਲ ਨਿਕਾਸੀ"],["rectangular drainage","ਆਇਤਾਕਾਰ ਨਿਕਾਸੀ"],
    ["antecedent river","ਪੂਰਵਵਰਤੀ ਨਦੀ"],["antecedent drainage","ਪੂਰਵਵਰਤੀ ਨਿਕਾਸੀ"],["superimposed drainage","ਅਧਿਆਰੋਪਿਤ ਨਿਕਾਸੀ"],["inland drainage","ਅੰਦਰੂਨੀ ਨਿਕਾਸੀ"],
    ["water divide","ਜਲ-ਵਿਭਾਜਕ"],["interfluve","ਦੋ ਨਦੀਆਂ ਵਿਚਲੀ ਉੱਚਭੂਮੀ"],["river course","ਨਦੀ ਮਾਰਗ"],["upper course","ਉੱਪਰੀ ਵਹਾਅ"],["middle course","ਮੱਧ ਵਹਾਅ"],["lower course","ਹੇਠਲਾ ਵਹਾਅ"],
    ["right-bank tributary","ਸੱਜੇ ਕੰਢੇ ਦੀ ਸਹਾਇਕ ਨਦੀ"],["left-bank tributary","ਖੱਬੇ ਕੰਢੇ ਦੀ ਸਹਾਇਕ ਨਦੀ"],["right bank","ਸੱਜਾ ਕੰਢਾ"],["left bank","ਖੱਬਾ ਕੰਢਾ"],
    ["Punjab","ਪੰਜਾਬ"],["Haryana","ਹਰਿਆਣਾ"],["Uttar Pradesh","ਉੱਤਰ ਪ੍ਰਦੇਸ਼"],["Bihar","ਬਿਹਾਰ"],["West Bengal","ਪੱਛਮੀ ਬੰਗਾਲ"],["Assam","ਅਸਾਮ"],["Arunachal Pradesh","ਅਰੁਣਾਚਲ ਪ੍ਰਦੇਸ਼"],
    ["Madhya Pradesh","ਮੱਧ ਪ੍ਰਦੇਸ਼"],["Maharashtra","ਮਹਾਰਾਸ਼ਟਰ"],["Gujarat","ਗੁਜਰਾਤ"],["Chhattisgarh","ਛੱਤੀਸਗੜ੍ਹ"],["Odisha","ਓਡੀਸ਼ਾ"],["Telangana","ਤੇਲੰਗਾਨਾ"],["Andhra Pradesh","ਆੰਧਰਾ ਪ੍ਰਦੇਸ਼"],["Karnataka","ਕਰਨਾਟਕ"],["Tamil Nadu","ਤਮਿਲਨਾਡੂ"],["Kerala","ਕੇਰਲ"],
    ["flows through","ਵਿੱਚੋਂ ਵਗਦੀ ਹੈ"],["flows into","ਵਿੱਚ ਡਿੱਗਦੀ ਹੈ"],["rises near","ਦੇ ਨੇੜੇ ਨਿਕਲਦੀ ਹੈ"],["originates near","ਦੇ ਨੇੜੇ ਉਦਗਮ ਹੁੰਦਾ ਹੈ"],["joins","ਵਿੱਚ ਮਿਲਦੀ ਹੈ"],["drains into","ਵਿੱਚ ਡਿੱਗਦੀ ਹੈ"],
    ["Which","ਕਿਹੜਾ"],["which","ਕਿਹੜਾ"],["What","ਕੀ"],["what","ਕੀ"],["Why","ਕਿਉਂ"],["why","ਕਿਉਂ"],["Where","ਕਿੱਥੇ"],["where","ਕਿੱਥੇ"],["When","ਕਦੋਂ"],["when","ਕਦੋਂ"],["How","ਕਿਵੇਂ"],["how","ਕਿਵੇਂ"],
    ["the",""],["and","ਅਤੇ"],["or","ਜਾਂ"],["is","ਹੈ"],["are","ਹਨ"],["was","ਸੀ"],["were","ਸਨ"],["does","ਕਰਦਾ ਹੈ"],["do","ਕਰਦੇ ਹਨ"],["did","ਕੀਤਾ"],["can","ਸਕਦਾ ਹੈ"],["could","ਸਕਦਾ ਸੀ"],["would","ਹੋਵੇਗਾ"],["should","ਚਾਹੀਦਾ ਹੈ"],["has","ਹੈ"],["have","ਹਨ"],["had","ਸੀ"],
    ["with","ਨਾਲ"],["from","ਤੋਂ"],["into","ਵਿੱਚ"],["for","ਲਈ"],["of","ਦਾ"],["to","ਨੂੰ"],["in","ਵਿੱਚ"],["on","ਉੱਤੇ"],["at","ਉੱਤੇ"],["by","ਦੁਆਰਾ"],["as","ਵਜੋਂ"],["than","ਨਾਲੋਂ"],["that","ਕਿ"],["this","ਇਹ"],["these","ਇਹ"],["those","ਉਹ"],
    ["most","ਸਭ ਤੋਂ"],["main","ਮੁੱਖ"],["major","ਮੁੱਖ"],["only","ਕੇਵਲ"],["correct","ਸਹੀ"],["statement","ਕਥਨ"],["following","ਹੇਠ ਲਿਖੇ"]
  ];
  let out=text;
  const pairs=language==="hi"?hi:pa;
  for(const [from,to] of pairs.sort((a,b)=>b[0].length-a[0].length)){
    out=out.replace(new RegExp("(?<![A-Za-z])"+regexEscape(from)+"(?![A-Za-z])","gi"),to);
  }
  return out.replace(/\s{2,}/g," ").replace(/\s+([,.;:?!])/g,"$1").trim();
}
function localizeGeoRivBulkV1(question:CanonicalQuestion, language:"hi"|"pa") {
  if(!/^GEO-RIV-001-CP(?:00[1-9]|01[0-4])-/.test(question.questionId)) return null;
  const local=(source:string)=>polishGeoRivBulkTextV1(localizeText(source,language),language);
  const stemBase=localizeNaturalStem(question.stem,language,"GEO-RIV-001") ?? localizeText(question.stem,language);
  const stem=polishGeoRivBulkTextV1(stemBase,language);
  const options=Object.freeze(question.options.map(local));
  const canonicalAnswer=options[question.correctIndex]!;
  const explanation=local(question.explanation);
  return Object.freeze({stem,options,canonicalAnswer,explanation});
}

export function localizeIndianGeoQuestionV1(
  question: CanonicalQuestion,
  language: IndianGeoLocalizationLanguageV1,
  packageId?: string,
): IndianGeoLocalizedQuestionV1 {
  if (language === "en") {
    return Object.freeze({
      stem: question.stem,
      options: Object.freeze([...question.options]),
      canonicalAnswer: question.canonicalAnswer,
      explanation: question.explanation,
    });
  }

  // Per-question native translations take precedence over every generated path.
  const native = localizeIndianGeoNativeV1(question, language);
  if (native) return native;

  for (const nativePackageId of ["GEO-IND-001", "GEO-AGR-001", "GEO-CLI-001", "GEO-RIV-001"] as const) {
    if (question.questionId.startsWith(`${nativePackageId}-`)) {
      throw new Error(`${nativePackageId} ${question.questionId}: no native ${language} translation`);
    }
  }

  if (question.questionId.startsWith("GEO-TRN-001-")) {
    const reviewed =
      localizeGeoTrn001Cp001PartA(question.questionId, language) ??
      localizeGeoTrn001Cp001PartB(question.questionId, language) ??
      localizeGeoTrn001Cp002PartA(question.questionId, language) ??
      localizeGeoTrn001Cp002PartB(question.questionId, language) ??
      localizeGeoTrn001Cp003PartA(question.questionId, language) ??
      localizeGeoTrn001Cp003PartB(question.questionId, language) ??
      localizeGeoTrn001Cp004PartA(question.questionId, language) ??
      localizeGeoTrn001Cp004PartB(question.questionId, language) ??
      localizeGeoTrn001Cp005PartA(question.questionId, language) ??
      localizeGeoTrn001Cp005PartB(question.questionId, language);
    if (!reviewed) throw new Error(`GEO-TRN-001 ${question.questionId}: missing native ${language} text`);
    const options = Object.freeze(question.options.map((option) => {
      const nativeOption = GEO_TRN_NATIVE_OPTIONS_V1[option] ?? GEO_TRN_NATIVE_OPTIONS_MORE_V1[option];
      if (!nativeOption) throw new Error(`GEO-TRN-001 ${question.questionId}: missing native ${language} option: ${option}`);
      return nativeOption[language === "hi" ? 0 : 1];
    }));
    return Object.freeze({stem: reviewed.stem, options, canonicalAnswer: options[question.correctIndex]!, explanation: reviewed.explanation});
  }

  if (packageId === "GEO-RIV-001") {
    const bulk = localizeGeoRivBulkV1(question, language);
    if (bulk) return bulk;
  }

  if (packageId === "GEO-MIN-001") {
    const bulk = localizeGeoMinBulkV1(question, language);
    if (bulk) return bulk;
  }

  if (packageId === "GEO-PHY-001") {
    const bulk = localizeGeoPhyBulkV1(question, language);
    if (bulk) return bulk;
  }

  if (packageId === "GEO-LOC-001") {
    const bulk = localizeGeoLocBulkV1(question, language);
    if (bulk) return bulk;
  }

  if (packageId === "GEO-CLI-001") {
    const bulk = localizeGeoCliBulkV1(question, language);
    if (bulk) return bulk;
  }

  if (packageId === "GEO-VEG-001") {
    const bulk = localizeGeoVegBulkV1(question, language);
    if (bulk) return bulk;
  }

  if (packageId === "GEO-SOI-001") {
    const approved =
      localizeGeoSoi001ExactCp001PartA(question, language) ??
      localizeGeoSoi001ExactCp001PartB(question, language) ??
      localizeGeoSoi001ExactCp001PartC(question, language) ??
      localizeGeoSoi001ExactCp002PartA(question, language) ??
      localizeGeoSoi001ExactCp002PartB(question, language) ??
      localizeGeoSoi001ExactCp002PartC(question, language) ??
      localizeGeoSoi001ExactCp003PartA(question, language) ??
      localizeGeoSoi001ExactCp003PartB(question, language) ??
      localizeGeoSoi001ExactCp003PartC(question, language);
    if (approved) return approved;
    const bulk = localizeGeoSoiBulkCp004Cp008V1(question, language);
    if (bulk) return bulk;
  }

  if (packageId === "GEO-WAT-001") {
    const approvedCp001 = WATER_CP001_EXACT[language].get(question.questionId);
    if (approvedCp001) {
      return Object.freeze({
        stem: approvedCp001.stem,
        options: Object.freeze([...approvedCp001.options]),
        canonicalAnswer: approvedCp001.canonicalAnswer,
        explanation: approvedCp001.explanation,
      });
    }
    const approved =
      localizeGeoWat001ExactCp002(question, language) ??
      localizeGeoWat001ExactCp003(question, language) ??
      localizeGeoWat001ExactCp004(question, language);
    if (approved) return approved;
  }

  if (packageId === "GEO-LND-001") {
    const approved =
      localizeGeoLnd001ExactCp001(question, language) ??
      localizeGeoLnd001ExactCp002(question, language) ??
      localizeGeoLnd001ExactCp003(question, language);
    if (approved) return approved;
  }

  if (packageId === "GEO-HAZ-001") {
    const approved =
      localizeGeoHaz001ExactCp001(question, language) ??
      localizeGeoHaz001ExactCp002(question, language) ??
      localizeGeoHaz001ExactCp003(question, language) ??
      localizeGeoHaz001ExactCp004(question, language);
    if (approved) return approved;
  }

  if (packageId === "GEO-PLN-001") {
    const approved =
      localizeGeoPln001ExactCp001(question, language) ??
      localizeGeoPln001ExactCp002(question, language) ??
      localizeGeoPln001ExactCp003(question, language);
    if (approved) return approved;
  }

  if (packageId === "GEO-POP-001") {
    const approved =
      localizeGeoPop001ExactCp001PartA(question, language) ??
      localizeGeoPop001ExactCp001PartB(question, language) ??
      localizeGeoPop001ExactCp002PartA(question, language) ??
      localizeGeoPop001ExactCp002PartB(question, language) ??
      localizeGeoPop001ExactCp002PartC(question, language) ??
      localizeGeoPop001ExactCp002PartD(question, language) ??
      localizeGeoPop001ExactCp003PartA(question, language) ??
      localizeGeoPop001ExactCp003PartB(question, language) ??
      localizeGeoPop001ExactCp003PartC(question, language) ??
      localizeGeoPop001ExactCp004PartA(question, language) ??
      localizeGeoPop001ExactCp004PartB(question, language) ??
      localizeGeoPop001ExactCp004PartC(question, language) ??
      localizeGeoPop001ExactCp005PartA(question, language) ??
      localizeGeoPop001ExactCp005PartB(question, language) ??
      localizeGeoPop001ExactCp005PartC(question, language);
    if (approved) return approved;
  }

  const options = Object.freeze(question.options.map((option) => localizeText(option, language)));
  const canonicalAnswer = options[question.correctIndex]!;
  const stem = localizeNaturalStem(question.stem, language, packageId) ?? localizeText(question.stem, language);
  const explanation = cleanExplanation(question.explanation, canonicalAnswer, language);
  return Object.freeze({ stem, options, canonicalAnswer, explanation });
}

export function auditIndianGeoLocalizationV1(
  questions: readonly CanonicalQuestion[],
  packageId?: string,
) {
  const issues: string[] = [];
  let hindiStemResidueCount = 0;
  let punjabiStemResidueCount = 0;
  let hindiOptionResidueCount = 0;
  let punjabiOptionResidueCount = 0;
  let genericExplanationFallbackCount = 0;
  let mixedScriptCount = 0;

  for (const q of questions) {
    for (const language of ["hi","pa"] as const) {
      const localized = localizeIndianGeoQuestionV1(q, language, packageId);
      if (!localized.stem.trim() || !localized.explanation.trim()) issues.push(`${q.questionId}:${language}:EMPTY`);
      if (localized.options.length !== 4 || new Set(localized.options).size !== 4) issues.push(`${q.questionId}:${language}:OPTIONS`);
      if (localized.options[q.correctIndex] !== localized.canonicalAnswer) issues.push(`${q.questionId}:${language}:ANSWER`);
      if (language === "hi" && !/[\u0900-\u097F]/.test(localized.stem)) issues.push(`${q.questionId}:hi:NO_DEVANAGARI`);
      if (language === "pa" && !/[\u0A00-\u0A7F]/.test(localized.stem)) issues.push(`${q.questionId}:pa:NO_GURMUKHI`);

      // Apply strict residue checks to native candidates as each package migrates.
      const countResidue = hasIndianGeoNativeRecordV1(q.questionId) ? indianGeoNativeResidueCountV1 : residueCount;
      const stemResidue = countResidue(localized.stem);
      const optionResidue = localized.options.reduce((sum, option) => sum + countResidue(option), 0);
      if (language === "hi") {
        hindiStemResidueCount += stemResidue;
        hindiOptionResidueCount += optionResidue;
        if (GURMUKHI_SCRIPT.test(localized.stem + " " + localized.options.join(" ") + " " + localized.explanation)) mixedScriptCount += 1;
      } else {
        punjabiStemResidueCount += stemResidue;
        punjabiOptionResidueCount += optionResidue;
        if (DEVANAGARI_SCRIPT.test(localized.stem + " " + localized.options.join(" ") + " " + localized.explanation)) mixedScriptCount += 1;
      }

      if (isGenericExplanationFallback(localized.explanation, language)) genericExplanationFallbackCount += 1;
    }
  }

  const structuralValid = issues.length === 0;
  const qualityReadyForFreeze =
    structuralValid &&
    hindiStemResidueCount === 0 &&
    punjabiStemResidueCount === 0 &&
    hindiOptionResidueCount === 0 &&
    punjabiOptionResidueCount === 0 &&
    genericExplanationFallbackCount === 0 &&
    mixedScriptCount === 0;

  return Object.freeze({
    valid: structuralValid,
    structuralValid,
    qualityReadyForFreeze,
    issues: Object.freeze(issues),
    canonicalQuestionCount: questions.length,
    localizedVersionCount: questions.length * 3,
    hindiResidueCount: hindiStemResidueCount,
    punjabiResidueCount: punjabiStemResidueCount,
    hindiStemResidueCount,
    punjabiStemResidueCount,
    hindiOptionResidueCount,
    punjabiOptionResidueCount,
    genericExplanationFallbackCount,
    mixedScriptCount,
    reviewRequired: !qualityReadyForFreeze,
  });
}
