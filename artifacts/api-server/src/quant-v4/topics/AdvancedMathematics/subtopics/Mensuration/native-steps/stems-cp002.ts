import { f } from "./native-steps-core";
import { hiKe, hiObl, paObl, paWale, type StemFn } from "./stem-core";

const S2 = "\\sqrt{2}";
const Q = {
  area: { hi: "उसका क्षेत्रफल ज्ञात कीजिए।", pa: "ਇਸ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।" },
  perim: { hi: "उसका परिमाप ज्ञात कीजिए।", pa: "ਇਸ ਦਾ ਪਰਿਮਾਪ ਪਤਾ ਕਰੋ।" },
};

export const CP002_STEMS: Record<string, StemFn> = {
  findRectangleArea: ([l, b], u, o) => ({
    hi: `एक आयताकार ${hiObl(o)} की लंबाई ${f(l)} ${u.len} और चौड़ाई ${f(b)} ${u.len} है। ${Q.area.hi}`,
    pa: `ਇੱਕ ਆਇਤਾਕਾਰ ${paObl(o)} ਦੀ ਲੰਬਾਈ ${f(l)} ${u.len} ਅਤੇ ਚੌੜਾਈ ${f(b)} ${u.len} ਹੈ। ${Q.area.pa}`,
  }),
  findRectanglePerimeter: ([l, b], u, o) => ({
    hi: `एक आयताकार ${hiObl(o)} की लंबाई ${f(l)} ${u.len} और चौड़ाई ${f(b)} ${u.len} है। उसकी सीमा (परिमाप) की लंबाई ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਆਇਤਾਕਾਰ ${paObl(o)} ਦੀ ਲੰਬਾਈ ${f(l)} ${u.len} ਅਤੇ ਚੌੜਾਈ ${f(b)} ${u.len} ਹੈ। ਇਸ ਦੀ ਹੱਦ (ਪਰਿਮਾਪ) ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`,
  }),
  findRectangleLengthFromArea: ([A, b], u, o) => ({
    hi: `एक आयताकार ${hiObl(o)} का क्षेत्रफल ${f(A)} ${u.len}² और चौड़ाई ${f(b)} ${u.len} है। उसकी लंबाई ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਆਇਤਾਕਾਰ ${paObl(o)} ਦਾ ਖੇਤਰਫਲ ${f(A)} ${u.len}² ਅਤੇ ਚੌੜਾਈ ${f(b)} ${u.len} ਹੈ। ਇਸ ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`,
  }),
  findRectangleBreadthFromPerimeter: ([P, l], u, o) => ({
    hi: `एक आयताकार ${hiObl(o)} का परिमाप ${f(P)} ${u.len} और लंबाई ${f(l)} ${u.len} है। उसकी चौड़ाई ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਆਇਤਾਕਾਰ ${paObl(o)} ਦਾ ਪਰਿਮਾਪ ${f(P)} ${u.len} ਅਤੇ ਲੰਬਾਈ ${f(l)} ${u.len} ਹੈ। ਇਸ ਦੀ ਚੌੜਾਈ ਪਤਾ ਕਰੋ।`,
  }),
  findRectangleAreaFromPerimeterAndLength: ([P, l], u, o) => ({
    hi: `एक आयताकार ${hiObl(o)} का परिमाप ${f(P)} ${u.len} और लंबाई ${f(l)} ${u.len} है। उसका क्षेत्रफल ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਆਇਤਾਕਾਰ ${paObl(o)} ਦਾ ਪਰਿਮਾਪ ${f(P)} ${u.len} ਅਤੇ ਲੰਬਾਈ ${f(l)} ${u.len} ਹੈ। ${Q.area.pa}`,
  }),
  findRectangleOtherSideFromDiagonal: ([d, a], u, o) => ({
    hi: `एक आयताकार ${hiObl(o)} का विकर्ण ${f(d)} ${u.len} और एक भुजा ${f(a)} ${u.len} है। दूसरी भुजा ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਆਇਤਾਕਾਰ ${paObl(o)} ਦਾ ਵਿਕਰਣ ${f(d)} ${u.len} ਅਤੇ ਇੱਕ ਭੁਜਾ ${f(a)} ${u.len} ਹੈ। ਦੂਜੀ ਭੁਜਾ ਪਤਾ ਕਰੋ।`,
  }),
  findSquareAreaFromSide: ([a], u, o) => ({
    hi: `एक वर्गाकार ${hiObl(o)} की भुजा ${f(a)} ${u.len} है। उसका क्षेत्रफल ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਵਰਗਾਕਾਰ ${paObl(o)} ਦੀ ਭੁਜਾ ${f(a)} ${u.len} ਹੈ। ${Q.area.pa}`,
  }),
  findSquarePerimeterFromSide: ([a], u, o) => ({
    hi: `एक वर्गाकार ${hiObl(o)} की प्रत्येक भुजा ${f(a)} ${u.len} है। उसका परिमाप ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਵਰਗਾਕਾਰ ${paObl(o)} ਦੀ ਹਰ ਭੁਜਾ ${f(a)} ${u.len} ਹੈ। ${Q.perim.pa}`,
  }),
  findSquareSideFromArea: ([A], u, o) => ({
    hi: `एक वर्गाकार ${hiObl(o)} का क्षेत्रफल ${f(A)} ${u.len}² है। उसकी एक भुजा की लंबाई ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਵਰਗਾਕਾਰ ${paObl(o)} ਦਾ ਖੇਤਰਫਲ ${f(A)} ${u.len}² ਹੈ। ਇਸ ਦੀ ਇੱਕ ਭੁਜਾ ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`,
  }),
  findSquareAreaFromDiagonal: ([k], u, o) => ({
    hi: `एक वर्गाकार ${hiObl(o)} का विकर्ण $${f(k)}${S2}$ ${u.len} है। उसका क्षेत्रफल ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਵਰਗਾਕਾਰ ${paObl(o)} ਦਾ ਵਿਕਰਣ $${f(k)}${S2}$ ${u.len} ਹੈ। ${Q.area.pa}`,
  }),
  findSquarePerimeterFromDiagonal: ([k], u, o) => ({
    hi: `एक वर्गाकार ${hiObl(o)} का विकर्ण $${f(k)}${S2}$ ${u.len} है। उसका परिमाप ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਵਰਗਾਕਾਰ ${paObl(o)} ਦਾ ਵਿਕਰਣ $${f(k)}${S2}$ ${u.len} ਹੈ। ${Q.perim.pa}`,
  }),
  findParallelogramArea: ([b, h], u, o) => ({
    hi: `समांतर चतुर्भुज के आकार ${hiKe(o)} एक ${hiObl(o)} का आधार ${f(b)} ${u.len} और लंब ऊँचाई ${f(h)} ${u.len} है। उसका क्षेत्रफल ज्ञात कीजिए।`,
    pa: `ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦਾ ਆਧਾਰ ${f(b)} ${u.len} ਅਤੇ ਲੰਬ ਉਚਾਈ ${f(h)} ${u.len} ਹੈ। ${Q.area.pa}`,
  }),
  findParallelogramHeightFromArea: ([A, b], u, o) => ({
    hi: `समांतर चतुर्भुज के आकार ${hiKe(o)} एक ${hiObl(o)} का क्षेत्रफल ${f(A)} ${u.len}² और आधार ${f(b)} ${u.len} है। संगत लंब ऊँचाई ज्ञात कीजिए।`,
    pa: `ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦਾ ਖੇਤਰਫਲ ${f(A)} ${u.len}² ਅਤੇ ਆਧਾਰ ${f(b)} ${u.len} ਹੈ। ਉਸ ਆਧਾਰ ਦੀ ਲੰਬ ਉਚਾਈ ਪਤਾ ਕਰੋ।`,
  }),
  findParallelogramBaseFromArea: ([A, h], u, o) => ({
    hi: `समांतर चतुर्भुज के आकार ${hiKe(o)} एक ${hiObl(o)} का क्षेत्रफल ${f(A)} ${u.len}² और लंब ऊँचाई ${f(h)} ${u.len} है। उसका आधार ज्ञात कीजिए।`,
    pa: `ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦਾ ਖੇਤਰਫਲ ${f(A)} ${u.len}² ਅਤੇ ਲੰਬ ਉਚਾਈ ${f(h)} ${u.len} ਹੈ। ਇਸ ਦਾ ਆਧਾਰ ਪਤਾ ਕਰੋ।`,
  }),
  findParallelogramPerimeter: ([a, b], u) => ({
    hi: `एक समांतर चतुर्भुज की दो आसन्न भुजाएँ ${f(a)} ${u.len} और ${f(b)} ${u.len} हैं। उसका परिमाप ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਸਮਾਂਤਰ ਚਤੁਰਭੁਜ ਦੀਆਂ ਦੋ ਨਾਲ ਲੱਗਦੀਆਂ ਭੁਜਾਵਾਂ ${f(a)} ${u.len} ਅਤੇ ${f(b)} ${u.len} ਹਨ। ${Q.perim.pa}`,
  }),
  findRhombusAreaFromDiagonals: ([d1, d2], u) => ({
    hi: `एक समचतुर्भुज के विकर्ण ${f(d1)} ${u.len} और ${f(d2)} ${u.len} हैं। उसका क्षेत्रफल ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਸਮਚਤੁਰਭੁਜ ਦੇ ਵਿਕਰਣ ${f(d1)} ${u.len} ਅਤੇ ${f(d2)} ${u.len} ਹਨ। ${Q.area.pa}`,
  }),
  findRhombusMissingDiagonal: ([A, d1], u, o) => ({
    hi: `समचतुर्भुज के आकार ${hiKe(o)} एक ${hiObl(o)} का क्षेत्रफल ${f(A)} ${u.len}² है और एक विकर्ण ${f(d1)} ${u.len} है। दूसरा विकर्ण ज्ञात कीजिए।`,
    pa: `ਸਮਚਤੁਰਭੁਜ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦਾ ਖੇਤਰਫਲ ${f(A)} ${u.len}² ਹੈ ਅਤੇ ਇੱਕ ਵਿਕਰਣ ${f(d1)} ${u.len} ਹੈ। ਦੂਜਾ ਵਿਕਰਣ ਪਤਾ ਕਰੋ।`,
  }),
  findRhombusSideFromDiagonals: ([d1, d2], u) => ({
    hi: `एक समचतुर्भुज के विकर्ण ${f(d1)} ${u.len} और ${f(d2)} ${u.len} हैं। उसकी प्रत्येक भुजा की लंबाई ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਸਮਚਤੁਰਭੁਜ ਦੇ ਵਿਕਰਣ ${f(d1)} ${u.len} ਅਤੇ ${f(d2)} ${u.len} ਹਨ। ਇਸ ਦੀ ਹਰ ਭੁਜਾ ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`,
  }),
  findRhombusPerimeterFromDiagonals: ([d1, d2], u, o) => ({
    hi: `समचतुर्भुज के आकार ${hiKe(o)} एक ${hiObl(o)} के विकर्ण ${f(d1)} ${u.len} और ${f(d2)} ${u.len} हैं। उसका परिमाप ज्ञात कीजिए।`,
    pa: `ਸਮਚਤੁਰਭੁਜ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦੇ ਵਿਕਰਣ ${f(d1)} ${u.len} ਅਤੇ ${f(d2)} ${u.len} ਹਨ। ${Q.perim.pa}`,
  }),
  findTrapeziumArea: ([a, b, h], u, o) => ({
    hi: `समलंब चतुर्भुज के आकार ${hiKe(o)} एक ${hiObl(o)} की समांतर भुजाएँ ${f(a)} ${u.len} और ${f(b)} ${u.len} हैं तथा उनके बीच की लंब दूरी ${f(h)} ${u.len} है। उसका क्षेत्रफल ज्ञात कीजिए।`,
    pa: `ਸਮਲੰਬ ਚਤੁਰਭੁਜ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦੀਆਂ ਸਮਾਂਤਰ ਭੁਜਾਵਾਂ ${f(a)} ${u.len} ਅਤੇ ${f(b)} ${u.len} ਹਨ ਅਤੇ ਉਨ੍ਹਾਂ ਵਿਚਕਾਰ ਲੰਬ ਦੂਰੀ ${f(h)} ${u.len} ਹੈ। ${Q.area.pa}`,
  }),
  findTrapeziumHeight: ([A, a, b], u, o) => ({
    hi: `समलंब चतुर्भुज के आकार ${hiKe(o)} एक ${hiObl(o)} का क्षेत्रफल ${f(A)} ${u.len}² है और उसकी समांतर भुजाएँ ${f(a)} ${u.len} और ${f(b)} ${u.len} हैं। उसकी लंब ऊँचाई ज्ञात कीजिए।`,
    pa: `ਸਮਲੰਬ ਚਤੁਰਭੁਜ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦਾ ਖੇਤਰਫਲ ${f(A)} ${u.len}² ਹੈ ਅਤੇ ਇਸ ਦੀਆਂ ਸਮਾਂਤਰ ਭੁਜਾਵਾਂ ${f(a)} ${u.len} ਅਤੇ ${f(b)} ${u.len} ਹਨ। ਇਸ ਦੀ ਲੰਬ ਉਚਾਈ ਪਤਾ ਕਰੋ।`,
  }),
  findTrapeziumMissingParallelSide: ([A, h, a], u, o) => ({
    hi: `समलंब चतुर्भुज के आकार ${hiKe(o)} एक ${hiObl(o)} का क्षेत्रफल ${f(A)} ${u.len}², ऊँचाई ${f(h)} ${u.len} और एक समांतर भुजा ${f(a)} ${u.len} है। दूसरी समांतर भुजा ज्ञात कीजिए।`,
    pa: `ਸਮਲੰਬ ਚਤੁਰਭੁਜ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦਾ ਖੇਤਰਫਲ ${f(A)} ${u.len}², ਉਚਾਈ ${f(h)} ${u.len} ਅਤੇ ਇੱਕ ਸਮਾਂਤਰ ਭੁਜਾ ${f(a)} ${u.len} ਹੈ। ਦੂਜੀ ਸਮਾਂਤਰ ਭੁਜਾ ਪਤਾ ਕਰੋ।`,
  }),
  findKiteAreaFromDiagonals: ([d1, d2], u) => ({
    hi: `एक पतंग (काइट) के लंबवत विकर्ण ${f(d1)} ${u.len} और ${f(d2)} ${u.len} हैं। उसका क्षेत्रफल ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਪਤੰਗ (ਕਾਈਟ) ਦੇ ਲੰਬ ਵਿਕਰਣ ${f(d1)} ${u.len} ਅਤੇ ${f(d2)} ${u.len} ਹਨ। ${Q.area.pa}`,
  }),
  findKiteMissingDiagonal: ([A, d1], u, o) => ({
    hi: `पतंग के आकार ${hiKe(o)} एक ${hiObl(o)} का क्षेत्रफल ${f(A)} ${u.len}² है और एक विकर्ण ${f(d1)} ${u.len} है। दूसरा विकर्ण ज्ञात कीजिए।`,
    pa: `ਪਤੰਗ ਦੇ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦਾ ਖੇਤਰਫਲ ${f(A)} ${u.len}² ਹੈ ਅਤੇ ਇੱਕ ਵਿਕਰਣ ${f(d1)} ${u.len} ਹੈ। ਦੂਜਾ ਵਿਕਰਣ ਪਤਾ ਕਰੋ।`,
  }),
  findQuadrilateralAreaFromDiagonalPerpendiculars: ([d, h1, h2], u) => ({
    hi: `एक चतुर्भुज का एक विकर्ण ${f(d)} ${u.len} है। बाकी दोनों शीर्षों से इस विकर्ण पर डाले गए लंबों की लंबाइयाँ ${f(h1)} ${u.len} और ${f(h2)} ${u.len} हैं। चतुर्भुज का क्षेत्रफल ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਚਤੁਰਭੁਜ ਦਾ ਇੱਕ ਵਿਕਰਣ ${f(d)} ${u.len} ਹੈ। ਬਾਕੀ ਦੋਵੇਂ ਸਿਖਰਾਂ ਤੋਂ ਇਸ ਵਿਕਰਣ ਉੱਤੇ ਪਾਏ ਲੰਬਾਂ ਦੀ ਲੰਬਾਈ ${f(h1)} ${u.len} ਅਤੇ ${f(h2)} ${u.len} ਹੈ। ਚਤੁਰਭੁਜ ਦਾ ਖੇਤਰਫਲ ਪਤਾ ਕਰੋ।`,
  }),
  findSquareSideFromPerimeter: ([P], u, o) => ({
    hi: `एक वर्गाकार ${hiObl(o)} का परिमाप ${f(P)} ${u.len} है। उसकी एक भुजा की लंबाई ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਵਰਗਾਕਾਰ ${paObl(o)} ਦਾ ਪਰਿਮਾਪ ${f(P)} ${u.len} ਹੈ। ਇਸ ਦੀ ਇੱਕ ਭੁਜਾ ਦੀ ਲੰਬਾਈ ਪਤਾ ਕਰੋ।`,
  }),
  findRhombusAreaFromBaseHeight: ([b, h], u, o) => ({
    hi: `समचतुर्भुज के आकार ${hiKe(o)} एक ${hiObl(o)} का आधार ${f(b)} ${u.len} और लंब ऊँचाई ${f(h)} ${u.len} है। उसका क्षेत्रफल ज्ञात कीजिए।`,
    pa: `ਸਮਚਤੁਰਭੁਜ ਆਕਾਰ ${paWale(o)} ${paObl(o)} ਦਾ ਆਧਾਰ ${f(b)} ${u.len} ਅਤੇ ਲੰਬ ਉਚਾਈ ${f(h)} ${u.len} ਹੈ। ${Q.area.pa}`,
  }),
  findKitePerimeterFromAdjacentPairs: ([a, b], u) => ({
    hi: `एक पतंग (काइट) की दो भुजाएँ ${f(a)} ${u.len} प्रत्येक और अन्य दो भुजाएँ ${f(b)} ${u.len} प्रत्येक हैं। उसका परिमाप ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਪਤੰਗ (ਕਾਈਟ) ਦੀਆਂ ਦੋ ਭੁਜਾਵਾਂ ${f(a)} ${u.len} ਹਰ ਇੱਕ ਅਤੇ ਬਾਕੀ ਦੋ ਭੁਜਾਵਾਂ ${f(b)} ${u.len} ਹਰ ਇੱਕ ਹਨ। ${Q.perim.pa}`,
  }),
  findTrapeziumPerimeterFromSides: ([a, b, c, d], u) => ({
    hi: `एक समलंब चतुर्भुज की समांतर भुजाएँ ${f(a)} ${u.len} और ${f(b)} ${u.len} हैं तथा अन्य दो भुजाएँ ${f(c)} ${u.len} और ${f(d)} ${u.len} हैं। उसका परिमाप ज्ञात कीजिए।`,
    pa: `ਇੱਕ ਸਮਲੰਬ ਚਤੁਰਭੁਜ ਦੀਆਂ ਸਮਾਂਤਰ ਭੁਜਾਵਾਂ ${f(a)} ${u.len} ਅਤੇ ${f(b)} ${u.len} ਹਨ ਅਤੇ ਬਾਕੀ ਦੋ ਭੁਜਾਵਾਂ ${f(c)} ${u.len} ਅਤੇ ${f(d)} ${u.len} ਹਨ। ${Q.perim.pa}`,
  }),
};
