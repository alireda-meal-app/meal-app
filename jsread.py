import json, re, sys

def read_literal(src, start_idx):
    """start_idx points at the opening quote char. Returns (decoded, end_idx_after_quote)."""
    q = src[start_idx]
    assert q in '"\'`', q
    i = start_idx + 1
    out = []
    n = len(src)
    while i < n:
        c = src[i]
        if c == '\\':
            nxt = src[i+1]
            if nxt == 'n': out.append('\n'); i += 2
            elif nxt == 'r': out.append('\r'); i += 2
            elif nxt == 't': out.append('\t'); i += 2
            elif nxt == 'b': out.append('\b'); i += 2
            elif nxt == 'f': out.append('\f'); i += 2
            elif nxt == 'v': out.append('\v'); i += 2
            elif nxt == '0': out.append('\0'); i += 2
            elif nxt == 'x': out.append(chr(int(src[i+2:i+4], 16))); i += 4
            elif nxt == 'u':
                if src[i+2] == '{':
                    j = src.index('}', i)
                    out.append(chr(int(src[i+3:j], 16))); i = j + 1
                else:
                    cp = int(src[i+2:i+6], 16); i += 6
                    if 0xD800 <= cp <= 0xDBFF and src[i:i+2] == '\\u':
                        lo = int(src[i+2:i+6], 16)
                        if 0xDC00 <= lo <= 0xDFFF:
                            cp = 0x10000 + ((cp - 0xD800) << 10) + (lo - 0xDC00)
                            i += 6
                    out.append(chr(cp))
            elif nxt == '\n': i += 2
            else: out.append(nxt); i += 2
        elif c == q:
            return ''.join(out), i + 1
        else:
            out.append(c); i += 1
    raise ValueError('unterminated literal')

def grab(src, decl):
    """decl like 'var HTML = ' -> returns (decoded, start, end) where src[start:end] is the whole literal incl quotes"""
    k = src.index(decl)
    j = k + len(decl)
    assert src[j] in '"\'`', (decl, src[j:j+20])
    val, end = read_literal(src, j)
    return val, j, end
