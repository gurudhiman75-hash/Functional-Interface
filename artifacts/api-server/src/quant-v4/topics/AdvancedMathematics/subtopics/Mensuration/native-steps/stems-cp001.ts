import { f } from "./native-steps-core";
import { hiObl, paObl, paTri, paOf, paWale, type StemFn } from "./stem-core";

const askArea = { hi: "उसका क्षेत्रफल ज्ञात कीजिए।", pa: "ਇਸ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।" };

export const CP001_STEMS: Record<string, StemFn> = {
  findTriangleAreaBaseHeight: ([b, h], u, o) => ({
    hi: `एक त्रिभुजाकार ${hiObl(o)} का आधार ${f(b)} ${u.len} और लंब ऊँचाई ${f(h)} ${u.len} है। ${askArea.hi}`,
    pa: `ਇੱਕ ${paTri(o, true)} ${paObl(o)} ਦਾ ਆਧਾਰ ${f(b)} ${u.len} ਅਤੇ ਲੰਬ ਉਚਾਈ ${f(h)} ${u.len} ਹੈ। ${askArea.pa}`,
  }),
  findMissingHeightFromAreaAndBase: ([A, b], u, o) => ({
    hi: `एक त्रिभुजाकार ${hiObl(o)} का क्षेत्रफल ${f(A)} ${u.len}² और आधार ${f(b)} ${u.len} है। आधार पर लंब ऊँचाई ज्ञात कीजिए।`,
    pa: `ਇੱਕ ${paTri(o, true)} ${paObl(o)} ਦਾ ਖੇਤਰਫਲ ${f(A)} ${u.len}² ਅਤੇ ਆਧਾਰ ${f(b)} ${u.len} ਹੈ। ਆਧਾਰ ਉੱਤੇ ਲੰਬ ਉਚਾਈ ਪਤਾ ਕਰੋ।`,
  }),
  findMissingBaseFromAreaAndHeight: ([A, h], u, o) => ({
    hi: `एक त्रिभुजाकार ${hiObl(o)} का क्षेत्रफल ${f(A)} ${u.len}² और लंब ऊँचाई ${f(h)} ${u.len} है। उसका आधार ज्ञात कीजिए।`,
    pa: `ਇੱਕ ${paTri(o, true)} ${paObl(o)} ਦਾ ਖੇਤਰਫਲ ${f(A)} ${u.len}² ਅਤੇ ਲੰਬ ਉਚਾਈ ${f(h)} ${u.len} ਹੈ। ਇਸ ਦਾ ਆਧਾਰ ਪਤਾ ਕਰੋ।`,
  }),
  findTriangleAreaHeron: ([a, b, c], u, o) => ({
    hi: `एक त्रिभुजाकार ${hiObl(o)} की तीनों भुजाएँ ${f(a)} ${u.len}, ${f(b)} ${u.len} और ${f(c)} ${u.len} हैं। उसका क्षेत्रफल ज्ञात कीजिए।`,
    pa: `ਇੱਕ ${paTri(o, true)} ${paObl(o)} ${paOf(o) === "ਦੀ" ? "ਦੀਆਂ" : "ਦੀਆਂ"} ਤਿੰਨੋਂ ਭੁਜਾਵਾਂ ${f(a)} ${u.len}, ${f(b)} ${u.len} ਅਤੇ ${f(c)} ${u.len} ਹਨ। ${askArea.pa}`,
  }),
  findRightTriangleAreaFromLegs: ([a, b], u, o) => ({
    hi: `एक समकोण त्रिभुजाकार ${hiObl(o)} की दोनों लंब भुजाएँ ${f(a)} ${u.len} और ${f(b)} ${u.len} हैं। उसका क्षेत्रफल ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਸਮਕੋਣ ਤਿਕੋਣ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦੀਆਂ ਦੋਵੇਂ ਲੰਬ ਭੁਜਾਵਾਂ ${f(a)} ${u.len} ਅਤੇ ${f(b)} ${u.len} ਹਨ। ${askArea.pa}`,
  }),
  findEquilateralTriangleArea: ([a], u, o) => ({
    hi: `एक समबाहु त्रिभुजाकार ${hiObl(o)} की प्रत्येक भुजा ${f(a)} ${u.len} है। उसका यथार्थ क्षेत्रफल ज्ञात कीजिए (मूल रूप में)।`,
    pa: `ਇੱਕ ਸਮਭੁਜ ਤਿਕੋਣ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦੀ ਹਰ ਭੁਜਾ ${f(a)} ${u.len} ਹੈ। ਇਸ ਦਾ ਸਹੀ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ (ਮੂਲ ਰੂਪ ਵਿੱਚ)।`,
  }),
  findEquilateralPerimeterFromArea: ([k], u, o) => ({
    hi: `एक समबाहु त्रिभुजाकार ${hiObl(o)} का क्षेत्रफल $${f(k)}\\sqrt{3}\\,\\text{${u.len}}^{2}$ है। उसका परिमाप ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਸਮਭੁਜ ਤਿਕੋਣ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦਾ ਖੇਤਰਫਲ $${f(k)}\\sqrt{3}\\,\\text{${u.len}}^{2}$ ਹੈ। ਇਸ ਦਾ ਪਰਿਮਾਪ ਪਤਾ ਕਰੋ।`,
  }),
  findEquilateralSideFromPerimeter: ([P], u, o) => ({
    hi: `एक समबाहु त्रिभुजाकार ${hiObl(o)} का परिमाप ${f(P)} ${u.len} है। उसकी प्रत्येक भुजा की लंबाई ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਸਮਭੁਜ ਤਿਕੋਣ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦਾ ਪਰਿਮਾਪ ${f(P)} ${u.len} ਹੈ। ਇਸ ਦੀ ਹਰ ਭੁਜਾ ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`,
  }),
  findIsoscelesTriangleArea: ([e, b], u, o) => ({
    hi: `एक समद्विबाहु त्रिभुजाकार ${hiObl(o)} की बराबर भुजाएँ ${f(e)} ${u.len} प्रत्येक और आधार ${f(b)} ${u.len} है। उसका क्षेत्रफल ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਸਮਦੋਭੁਜੀ ਤਿਕੋਣ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦੀਆਂ ਬਰਾਬਰ ਭੁਜਾਵਾਂ ${f(e)} ${u.len} ਹਰ ਇੱਕ ਅਤੇ ਆਧਾਰ ${f(b)} ${u.len} ਹੈ। ${askArea.pa}`,
  }),
  findIsoscelesHeight: ([e, b], u, o) => ({
    hi: `एक समद्विबाहु त्रिभुजाकार ${hiObl(o)} की बराबर भुजाएँ ${f(e)} ${u.len} प्रत्येक और आधार ${f(b)} ${u.len} है। आधार पर लंब ऊँचाई ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਸਮਦੋਭੁਜੀ ਤਿਕੋਣ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦੀਆਂ ਬਰਾਬਰ ਭੁਜਾਵਾਂ ${f(e)} ${u.len} ਹਰ ਇੱਕ ਅਤੇ ਆਧਾਰ ${f(b)} ${u.len} ਹੈ। ਆਧਾਰ ਉੱਤੇ ਲੰਬ ਉਚਾਈ ਪਤਾ ਕਰੋ।`,
  }),
  findTriangleAreaFromSideRatioAndPerimeter: ([r1, r2, r3, P], u, o) => ({
    hi: `एक त्रिभुजाकार ${hiObl(o)} की भुजाओं का अनुपात ${f(r1)}:${f(r2)}:${f(r3)} है और उसका परिमाप ${f(P)} ${u.len} है। उसका क्षेत्रफल ज्ञात कीजिए।`,
    pa: `ਇੱਕ ${paTri(o, true)} ${paObl(o)} ਦੀਆਂ ਭੁਜਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ${f(r1)}:${f(r2)}:${f(r3)} ਹੈ ਅਤੇ ਇਸ ਦਾ ਪਰਿਮਾਪ ${f(P)} ${u.len} ਹੈ। ${askArea.pa}`,
  }),
  findLargestTriangleSideFromRatioAndPerimeter: ([r1, r2, r3, P], u, o) => ({
    hi: `एक त्रिभुजाकार ${hiObl(o)} की भुजाओं का अनुपात ${f(r1)}:${f(r2)}:${f(r3)} है और उसका परिमाप ${f(P)} ${u.len} है। सबसे बड़ी भुजा ज्ञात कीजिए।`,
    pa: `ਇੱਕ ${paTri(o, true)} ${paObl(o)} ਦੀਆਂ ਭੁਜਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ${f(r1)}:${f(r2)}:${f(r3)} ਹੈ ਅਤੇ ਇਸ ਦਾ ਪਰਿਮਾਪ ${f(P)} ${u.len} ਹੈ। ਸਭ ਤੋਂ ਵੱਡੀ ਭੁਜਾ ਪਤਾ ਕਰੋ।`,
  }),
  findSmallestTriangleSideFromRatioAndPerimeter: ([r1, r2, r3, P], u, o) => ({
    hi: `एक त्रिभुजाकार ${hiObl(o)} की भुजाओं का अनुपात ${f(r1)}:${f(r2)}:${f(r3)} है और उसका परिमाप ${f(P)} ${u.len} है। सबसे छोटी भुजा ज्ञात कीजिए।`,
    pa: `ਇੱਕ ${paTri(o, true)} ${paObl(o)} ਦੀਆਂ ਭੁਜਾਵਾਂ ਦਾ ਅਨੁਪਾਤ ${f(r1)}:${f(r2)}:${f(r3)} ਹੈ ਅਤੇ ਇਸ ਦਾ ਪਰਿਮਾਪ ${f(P)} ${u.len} ਹੈ। ਸਭ ਤੋਂ ਛੋਟੀ ਭੁਜਾ ਪਤਾ ਕਰੋ।`,
  }),
  findTriangularPlotCost: ([b, h, rate], u, o) => ({
    hi: `एक त्रिभुजाकार ${hiObl(o)} का आधार ${f(b)} m और लंब ऊँचाई ${f(h)} m है। उसे समतल करने का खर्च ₹${f(rate)} प्रति m² है। कुल खर्च ज्ञात कीजिए।`,
    pa: `ਇੱਕ ${paTri(o, true)} ${paObl(o)} ਦਾ ਆਧਾਰ ${f(b)} m ਅਤੇ ਲੰਬ ਉਚਾਈ ${f(h)} m ਹੈ। ਇਸ ਨੂੰ ਪੱਧਰਾ ਕਰਨ ਦਾ ਖਰਚ ₹${f(rate)} ਪ੍ਰਤੀ m² ਹੈ। ਕੁੱਲ ਖਰਚ ਪਤਾ ਕਰੋ।`,
  }),
  findTrianglePerimeterFromSides: ([a, b, c], u, o) => ({
    hi: `एक त्रिभुजाकार ${hiObl(o)} की तीनों भुजाएँ ${f(a)} ${u.len}, ${f(b)} ${u.len} और ${f(c)} ${u.len} हैं। उसका परिमाप ज्ञात कीजिए।`,
    pa: `ਇੱਕ ${paTri(o, true)} ${paObl(o)} ਦੀਆਂ ਤਿੰਨੋਂ ਭੁਜਾਵਾਂ ${f(a)} ${u.len}, ${f(b)} ${u.len} ਅਤੇ ${f(c)} ${u.len} ਹਨ। ਇਸ ਦਾ ਪਰਿਮਾਪ ਪਤਾ ਕਰੋ।`,
  }),
  findRightTriangleHypotenuseFromLegs: ([a, b], u, o) => ({
    hi: `एक समकोण त्रिभुजाकार ${hiObl(o)} की दोनों लंब भुजाएँ ${f(a)} ${u.len} और ${f(b)} ${u.len} हैं। उसका कर्ण ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਸਮਕੋਣ ਤਿਕੋਣ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦੀਆਂ ਦੋਵੇਂ ਲੰਬ ਭੁਜਾਵਾਂ ${f(a)} ${u.len} ਅਤੇ ${f(b)} ${u.len} ਹਨ। ਇਸ ਦਾ ਕਰਨ ਪਤਾ ਕਰੋ।`,
  }),
  findRightTriangleMissingLeg: ([c, a], u, o) => ({
    hi: `एक समकोण त्रिभुजाकार ${hiObl(o)} का कर्ण ${f(c)} ${u.len} और एक लंब भुजा ${f(a)} ${u.len} है। दूसरी लंब भुजा ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਸਮਕੋਣ ਤਿਕੋਣ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦਾ ਕਰਨ ${f(c)} ${u.len} ਅਤੇ ਇੱਕ ਲੰਬ ਭੁਜਾ ${f(a)} ${u.len} ਹੈ। ਦੂਜੀ ਲੰਬ ਭੁਜਾ ਪਤਾ ਕਰੋ।`,
  }),
  findEquilateralHeightFromSide: ([a], u) => ({
    hi: `एक समबाहु त्रिभुज की प्रत्येक भुजा ${f(a)} ${u.len} है। उसकी लंब ऊँचाई का यथार्थ मान ज्ञात कीजिए (मूल रूप में)।`,
    pa: `ਇੱਕ ਸਮਭੁਜ ਤਿਕੋਣ ਦੀ ਹਰ ਭੁਜਾ ${f(a)} ${u.len} ਹੈ। ਇਸ ਦੀ ਲੰਬ ਉਚਾਈ ਦਾ ਸਹੀ ਮੁੱਲ ਪਤਾ ਕਰੋ (ਮੂਲ ਰੂਪ ਵਿੱਚ)।`,
  }),
  findEquilateralSideFromArea: ([k], u, o) => ({
    hi: `एक समबाहु त्रिभुजाकार ${hiObl(o)} का क्षेत्रफल $${f(k)}\\sqrt{3}\\,\\text{${u.len}}^{2}$ है। उसकी प्रत्येक भुजा की लंबाई ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਸਮਭੁਜ ਤਿਕੋਣ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦਾ ਖੇਤਰਫਲ $${f(k)}\\sqrt{3}\\,\\text{${u.len}}^{2}$ ਹੈ। ਇਸ ਦੀ ਹਰ ਭੁਜਾ ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`,
  }),
};
