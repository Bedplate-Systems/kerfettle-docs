export const firstProgram = {
  label: 'First program',
  file: 'first.kft',
  summary: 'Adds three integers and returns exit code 0 when the sum is correct.',
  source: [
    'fn main() -> i32 {',
    '    let values = [10, 20, 12];',
    '    var total = 0;',
    '    for i in values {',
    '        total = total + values[i];',
    '    }',
    '    if total == 42 { return 0; }',
    '    return 1;',
    '}',
  ].join('\n'),
} as const;

export const writableSlices = {
  label: 'Writable slices',
  file: 'add-pairs.kft',
  summary: 'Writes one result per pair up to the shortest buffer length.',
  source: [
    'fn add_pairs(a: []i32, b: []i32, out: []var i32) -> i32 {',
    '    for i in a, b, out {',
    '        out[i] = a[i] + b[i];',
    '    }',
    '    return 0;',
    '}',
  ].join('\n'),
} as const;

export const cppHost = {
  label: 'C++ host',
  file: 'caller.cpp',
  summary: 'Calls the compiled add_pairs kernel with pointers and element counts.',
  source: [
    '#include <cstdint>',
    '',
    'extern "C" int32_t add_pairs(const int32_t*, int32_t,',
    '                             const int32_t*, int32_t,',
    '                             int32_t*, int32_t);',
    '',
    'int main() {',
    '    const int32_t a[] = {1, 2}, b[] = {3, 4};',
    '    int32_t out[2] = {};',
    '    return add_pairs(a, 2, b, 2, out, 2) != 0',
    '        || out[0] != 4 || out[1] != 6;',
    '}',
  ].join('\n'),
} as const;

export const examples = [firstProgram, writableSlices, cppHost] as const;

export const controlFlow = {
  label: 'Loop control',
  file: 'select.kft',
  source: [
    "fn main() -> i32 {",
    "    let values = [0, 3, 7, 9];",
    "    var result = 0;",
    "    for i in values {",
    "        let value = values[i];",
    "        if value <= 0 { continue; }",
    "        if value >= 5 && value <= 10 {",
    "            result = value;",
    "            break;",
    "        }",
    "    }",
    "    if result == 7 { return 0; }",
    "    return 1;",
    "}",
  ].join('\n'),
} as const;

export const integerArithmetic = {
  label: 'Integer arithmetic',
  file: 'arithmetic.kft',
  source: [
    'fn main() -> i32 {',
    '    let quotient = -7 / 3;',
    '    let remainder = -7 % 3;',
    '    if quotient == -2 && remainder == -1 { return 0; }',
    '    return 1;',
    '}',
  ].join('\n'),
} as const;

export const bitFlags = {
  label: 'Bit flags',
  file: 'flags.kft',
  source: [
    'fn main() -> i32 {',
    '    let read = 0b0001;',
    '    let write = 0x02;',
    '    let execute = 0b0000_0001 << 2;',
    '    var flags = read | write;',
    '    flags = flags ^ execute;',
    '    flags = flags & ~write;',
    '    if flags & execute != 0 && flags & write == 0 { return 0; }',
    '    return 1;',
    '}',
  ].join('\n'),
} as const;

export const conversions = {
  label: 'Numeric conversions',
  file: 'conversions.kft',
  source: [
    'fn main() -> i32 {',
    '    let count: i32 = 7;',
    '    let factor: f64 = 1.5;',
    '    let total: f64 = f64(count) * factor;',
    '    let whole: i32 = i32(total);',
    '    let ok: bool = whole == 10;',
    '    if ok { return 0; }',
    '    return 1;',
    '}',
  ].join('\n'),
} as const;

export const wideIntegers = {
  label: '64-bit integers',
  file: 'wide-integers.kft',
  source: [
    'fn add_packets(total: i64, received: i32) -> i64 {',
    '    return total + i64(received);',
    '}',
    '',
    'fn main() -> i32 {',
    '    let total: i64 = 5_000_000_000i64;',
    '    let next = add_packets(total, 7);',
    '    if next == 5_000_000_007i64 { return 0; }',
    '    return 1;',
    '}',
  ].join('\n'),
} as const;

export const wideBuffers = {
  label: 'Numeric buffers',
  file: 'numeric-buffers.kft',
  source: [
    'fn add_one(input: []i64, out: []var i64) -> i32 {',
    '    for i in input, out { out[i] = input[i] + 1i64; }',
    '    return 0;',
    '}',
    '',
    'fn main() -> i32 {',
    '    let input = [5_000_000_000i64, -9i64];',
    '    var out = [0i64, 0i64];',
    '    let samples = [1.25, 2.5];',
    '    let status = add_one(input, out);',
    '    if status == 0 && out[0] == 5_000_000_001i64 && out[1] == -8i64 && samples[1] == 2.5 {',
    '        return 0;',
    '    }',
    '    return 1;',
    '}',
  ].join('\n'),
} as const;

export const structValues = {
  label: 'Structs',
  file: 'sample.kft',
  source: [
    'struct Sample {',
    '    count: i32,',
    '    scale: f64,',
    '}',
    '',
    'fn with_scale(sample: Sample, scale: f64) -> Sample {',
    '    var changed = sample;',
    '    changed.scale = scale;',
    '    return changed;',
    '}',
    '',
    'fn main() -> i32 {',
    '    let original = Sample(4, 1.5);',
    '    let changed = with_scale(original, 2.5);',
    '    if original.scale == 1.5 && changed.scale == 2.5 && changed.count == 4 {',
    '        return 0;',
    '    }',
    '    return 1;',
    '}',
  ].join('\n'),
} as const;
