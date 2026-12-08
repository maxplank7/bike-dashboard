// Decoder for the Bluetooth FTMS "Indoor Bike Data" characteristic (0x2AD2).
// The flags field says which fields follow, in this fixed order.
function decodeIndoorBikeData(dv) {
  let i = 0;
  const u8 = () => dv.getUint8(i++);
  const u16 = () => { const v = dv.getUint16(i, true); i += 2; return v; };
  const s16 = () => { const v = dv.getInt16(i, true); i += 2; return v; };
  const u24 = () => { const v = dv.getUint16(i, true) | (dv.getUint8(i + 2) << 16); i += 3; return v; };
  const has = (bit) => (flags & (1 << bit)) !== 0;
  const flags = u16();
  const out = {};
  const need = (n) => i + n <= dv.byteLength;
  if (!has(0) && need(2)) out.speed = u16() / 100;            // km/h ("More Data" bit is inverted)
  if (has(1) && need(2)) out.avgSpeed = u16() / 100;           // km/h
  if (has(2) && need(2)) out.cadence = u16() / 2;              // rpm
  if (has(3) && need(2)) out.avgCadence = u16() / 2;           // rpm
  if (has(4) && need(3)) out.distance = u24();                 // m
  if (has(5) && need(2)) out.resistance = s16();               // level
  if (has(6) && need(2)) out.power = s16();                    // W
  if (has(7) && need(2)) out.avgPower = s16();                 // W
  if (has(8) && need(5)) { out.kcal = u16(); out.kcalPerHour = u16(); out.kcalPerMin = u8(); }
  if (has(9) && need(1)) out.heartRate = u8();                 // bpm
  if (has(10) && need(1)) out.met = u8() / 10;
  if (has(11) && need(2)) out.elapsed = u16();                 // s
  if (has(12) && need(2)) out.remaining = u16();               // s
  // 0xFFFF (unsigned) / 0x7FFF-ish sentinels mean "not available" in FTMS
  for (const k of ['kcal', 'kcalPerHour']) if (out[k] === 0xffff) delete out[k];
  if (out.kcalPerMin === 0xff) delete out.kcalPerMin;
  return out;
}
if (typeof module !== 'undefined') module.exports = { decodeIndoorBikeData };
