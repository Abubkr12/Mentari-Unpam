(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __commonJS = (cb, mod) => function __require2() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/jszip/dist/jszip.min.js
  var require_jszip_min = __commonJS({
    "node_modules/jszip/dist/jszip.min.js"(exports, module) {
      !(function(e) {
        if ("object" == typeof exports && "undefined" != typeof module) module.exports = e();
        else if ("function" == typeof define && define.amd) define([], e);
        else {
          ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : this).JSZip = e();
        }
      })(function() {
        return (function s(a, o, h) {
          function u(r, e2) {
            if (!o[r]) {
              if (!a[r]) {
                var t = "function" == typeof __require && __require;
                if (!e2 && t) return t(r, true);
                if (l) return l(r, true);
                var n = new Error("Cannot find module '" + r + "'");
                throw n.code = "MODULE_NOT_FOUND", n;
              }
              var i = o[r] = { exports: {} };
              a[r][0].call(i.exports, function(e3) {
                var t2 = a[r][1][e3];
                return u(t2 || e3);
              }, i, i.exports, s, a, o, h);
            }
            return o[r].exports;
          }
          for (var l = "function" == typeof __require && __require, e = 0; e < h.length; e++) u(h[e]);
          return u;
        })({ 1: [function(e, t, r) {
          "use strict";
          var d = e("./utils"), c = e("./support"), p = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          r.encode = function(e2) {
            for (var t2, r2, n, i, s, a, o, h = [], u = 0, l = e2.length, f = l, c2 = "string" !== d.getTypeOf(e2); u < e2.length; ) f = l - u, n = c2 ? (t2 = e2[u++], r2 = u < l ? e2[u++] : 0, u < l ? e2[u++] : 0) : (t2 = e2.charCodeAt(u++), r2 = u < l ? e2.charCodeAt(u++) : 0, u < l ? e2.charCodeAt(u++) : 0), i = t2 >> 2, s = (3 & t2) << 4 | r2 >> 4, a = 1 < f ? (15 & r2) << 2 | n >> 6 : 64, o = 2 < f ? 63 & n : 64, h.push(p.charAt(i) + p.charAt(s) + p.charAt(a) + p.charAt(o));
            return h.join("");
          }, r.decode = function(e2) {
            var t2, r2, n, i, s, a, o = 0, h = 0, u = "data:";
            if (e2.substr(0, u.length) === u) throw new Error("Invalid base64 input, it looks like a data url.");
            var l, f = 3 * (e2 = e2.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
            if (e2.charAt(e2.length - 1) === p.charAt(64) && f--, e2.charAt(e2.length - 2) === p.charAt(64) && f--, f % 1 != 0) throw new Error("Invalid base64 input, bad content length.");
            for (l = c.uint8array ? new Uint8Array(0 | f) : new Array(0 | f); o < e2.length; ) t2 = p.indexOf(e2.charAt(o++)) << 2 | (i = p.indexOf(e2.charAt(o++))) >> 4, r2 = (15 & i) << 4 | (s = p.indexOf(e2.charAt(o++))) >> 2, n = (3 & s) << 6 | (a = p.indexOf(e2.charAt(o++))), l[h++] = t2, 64 !== s && (l[h++] = r2), 64 !== a && (l[h++] = n);
            return l;
          };
        }, { "./support": 30, "./utils": 32 }], 2: [function(e, t, r) {
          "use strict";
          var n = e("./external"), i = e("./stream/DataWorker"), s = e("./stream/Crc32Probe"), a = e("./stream/DataLengthProbe");
          function o(e2, t2, r2, n2, i2) {
            this.compressedSize = e2, this.uncompressedSize = t2, this.crc32 = r2, this.compression = n2, this.compressedContent = i2;
          }
          o.prototype = { getContentWorker: function() {
            var e2 = new i(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a("data_length")), t2 = this;
            return e2.on("end", function() {
              if (this.streamInfo.data_length !== t2.uncompressedSize) throw new Error("Bug : uncompressed data size mismatch");
            }), e2;
          }, getCompressedWorker: function() {
            return new i(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
          } }, o.createWorkerFrom = function(e2, t2, r2) {
            return e2.pipe(new s()).pipe(new a("uncompressedSize")).pipe(t2.compressWorker(r2)).pipe(new a("compressedSize")).withStreamInfo("compression", t2);
          }, t.exports = o;
        }, { "./external": 6, "./stream/Crc32Probe": 25, "./stream/DataLengthProbe": 26, "./stream/DataWorker": 27 }], 3: [function(e, t, r) {
          "use strict";
          var n = e("./stream/GenericWorker");
          r.STORE = { magic: "\0\0", compressWorker: function() {
            return new n("STORE compression");
          }, uncompressWorker: function() {
            return new n("STORE decompression");
          } }, r.DEFLATE = e("./flate");
        }, { "./flate": 7, "./stream/GenericWorker": 28 }], 4: [function(e, t, r) {
          "use strict";
          var n = e("./utils");
          var o = (function() {
            for (var e2, t2 = [], r2 = 0; r2 < 256; r2++) {
              e2 = r2;
              for (var n2 = 0; n2 < 8; n2++) e2 = 1 & e2 ? 3988292384 ^ e2 >>> 1 : e2 >>> 1;
              t2[r2] = e2;
            }
            return t2;
          })();
          t.exports = function(e2, t2) {
            return void 0 !== e2 && e2.length ? "string" !== n.getTypeOf(e2) ? (function(e3, t3, r2, n2) {
              var i = o, s = n2 + r2;
              e3 ^= -1;
              for (var a = n2; a < s; a++) e3 = e3 >>> 8 ^ i[255 & (e3 ^ t3[a])];
              return -1 ^ e3;
            })(0 | t2, e2, e2.length, 0) : (function(e3, t3, r2, n2) {
              var i = o, s = n2 + r2;
              e3 ^= -1;
              for (var a = n2; a < s; a++) e3 = e3 >>> 8 ^ i[255 & (e3 ^ t3.charCodeAt(a))];
              return -1 ^ e3;
            })(0 | t2, e2, e2.length, 0) : 0;
          };
        }, { "./utils": 32 }], 5: [function(e, t, r) {
          "use strict";
          r.base64 = false, r.binary = false, r.dir = false, r.createFolders = true, r.date = null, r.compression = null, r.compressionOptions = null, r.comment = null, r.unixPermissions = null, r.dosPermissions = null;
        }, {}], 6: [function(e, t, r) {
          "use strict";
          var n = null;
          n = "undefined" != typeof Promise ? Promise : e("lie"), t.exports = { Promise: n };
        }, { lie: 37 }], 7: [function(e, t, r) {
          "use strict";
          var n = "undefined" != typeof Uint8Array && "undefined" != typeof Uint16Array && "undefined" != typeof Uint32Array, i = e("pako"), s = e("./utils"), a = e("./stream/GenericWorker"), o = n ? "uint8array" : "array";
          function h(e2, t2) {
            a.call(this, "FlateWorker/" + e2), this._pako = null, this._pakoAction = e2, this._pakoOptions = t2, this.meta = {};
          }
          r.magic = "\b\0", s.inherits(h, a), h.prototype.processChunk = function(e2) {
            this.meta = e2.meta, null === this._pako && this._createPako(), this._pako.push(s.transformTo(o, e2.data), false);
          }, h.prototype.flush = function() {
            a.prototype.flush.call(this), null === this._pako && this._createPako(), this._pako.push([], true);
          }, h.prototype.cleanUp = function() {
            a.prototype.cleanUp.call(this), this._pako = null;
          }, h.prototype._createPako = function() {
            this._pako = new i[this._pakoAction]({ raw: true, level: this._pakoOptions.level || -1 });
            var t2 = this;
            this._pako.onData = function(e2) {
              t2.push({ data: e2, meta: t2.meta });
            };
          }, r.compressWorker = function(e2) {
            return new h("Deflate", e2);
          }, r.uncompressWorker = function() {
            return new h("Inflate", {});
          };
        }, { "./stream/GenericWorker": 28, "./utils": 32, pako: 38 }], 8: [function(e, t, r) {
          "use strict";
          function A(e2, t2) {
            var r2, n2 = "";
            for (r2 = 0; r2 < t2; r2++) n2 += String.fromCharCode(255 & e2), e2 >>>= 8;
            return n2;
          }
          function n(e2, t2, r2, n2, i2, s2) {
            var a, o, h = e2.file, u = e2.compression, l = s2 !== O.utf8encode, f = I.transformTo("string", s2(h.name)), c = I.transformTo("string", O.utf8encode(h.name)), d = h.comment, p = I.transformTo("string", s2(d)), m = I.transformTo("string", O.utf8encode(d)), _ = c.length !== h.name.length, g = m.length !== d.length, b = "", v = "", y = "", w = h.dir, k = h.date, x = { crc32: 0, compressedSize: 0, uncompressedSize: 0 };
            t2 && !r2 || (x.crc32 = e2.crc32, x.compressedSize = e2.compressedSize, x.uncompressedSize = e2.uncompressedSize);
            var S = 0;
            t2 && (S |= 8), l || !_ && !g || (S |= 2048);
            var z = 0, C = 0;
            w && (z |= 16), "UNIX" === i2 ? (C = 798, z |= (function(e3, t3) {
              var r3 = e3;
              return e3 || (r3 = t3 ? 16893 : 33204), (65535 & r3) << 16;
            })(h.unixPermissions, w)) : (C = 20, z |= (function(e3) {
              return 63 & (e3 || 0);
            })(h.dosPermissions)), a = k.getUTCHours(), a <<= 6, a |= k.getUTCMinutes(), a <<= 5, a |= k.getUTCSeconds() / 2, o = k.getUTCFullYear() - 1980, o <<= 4, o |= k.getUTCMonth() + 1, o <<= 5, o |= k.getUTCDate(), _ && (v = A(1, 1) + A(B(f), 4) + c, b += "up" + A(v.length, 2) + v), g && (y = A(1, 1) + A(B(p), 4) + m, b += "uc" + A(y.length, 2) + y);
            var E = "";
            return E += "\n\0", E += A(S, 2), E += u.magic, E += A(a, 2), E += A(o, 2), E += A(x.crc32, 4), E += A(x.compressedSize, 4), E += A(x.uncompressedSize, 4), E += A(f.length, 2), E += A(b.length, 2), { fileRecord: R.LOCAL_FILE_HEADER + E + f + b, dirRecord: R.CENTRAL_FILE_HEADER + A(C, 2) + E + A(p.length, 2) + "\0\0\0\0" + A(z, 4) + A(n2, 4) + f + b + p };
          }
          var I = e("../utils"), i = e("../stream/GenericWorker"), O = e("../utf8"), B = e("../crc32"), R = e("../signature");
          function s(e2, t2, r2, n2) {
            i.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = t2, this.zipPlatform = r2, this.encodeFileName = n2, this.streamFiles = e2, this.accumulate = false, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = [];
          }
          I.inherits(s, i), s.prototype.push = function(e2) {
            var t2 = e2.meta.percent || 0, r2 = this.entriesCount, n2 = this._sources.length;
            this.accumulate ? this.contentBuffer.push(e2) : (this.bytesWritten += e2.data.length, i.prototype.push.call(this, { data: e2.data, meta: { currentFile: this.currentFile, percent: r2 ? (t2 + 100 * (r2 - n2 - 1)) / r2 : 100 } }));
          }, s.prototype.openedSource = function(e2) {
            this.currentSourceOffset = this.bytesWritten, this.currentFile = e2.file.name;
            var t2 = this.streamFiles && !e2.file.dir;
            if (t2) {
              var r2 = n(e2, t2, false, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
              this.push({ data: r2.fileRecord, meta: { percent: 0 } });
            } else this.accumulate = true;
          }, s.prototype.closedSource = function(e2) {
            this.accumulate = false;
            var t2 = this.streamFiles && !e2.file.dir, r2 = n(e2, t2, true, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
            if (this.dirRecords.push(r2.dirRecord), t2) this.push({ data: (function(e3) {
              return R.DATA_DESCRIPTOR + A(e3.crc32, 4) + A(e3.compressedSize, 4) + A(e3.uncompressedSize, 4);
            })(e2), meta: { percent: 100 } });
            else for (this.push({ data: r2.fileRecord, meta: { percent: 0 } }); this.contentBuffer.length; ) this.push(this.contentBuffer.shift());
            this.currentFile = null;
          }, s.prototype.flush = function() {
            for (var e2 = this.bytesWritten, t2 = 0; t2 < this.dirRecords.length; t2++) this.push({ data: this.dirRecords[t2], meta: { percent: 100 } });
            var r2 = this.bytesWritten - e2, n2 = (function(e3, t3, r3, n3, i2) {
              var s2 = I.transformTo("string", i2(n3));
              return R.CENTRAL_DIRECTORY_END + "\0\0\0\0" + A(e3, 2) + A(e3, 2) + A(t3, 4) + A(r3, 4) + A(s2.length, 2) + s2;
            })(this.dirRecords.length, r2, e2, this.zipComment, this.encodeFileName);
            this.push({ data: n2, meta: { percent: 100 } });
          }, s.prototype.prepareNextSource = function() {
            this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume();
          }, s.prototype.registerPrevious = function(e2) {
            this._sources.push(e2);
            var t2 = this;
            return e2.on("data", function(e3) {
              t2.processChunk(e3);
            }), e2.on("end", function() {
              t2.closedSource(t2.previous.streamInfo), t2._sources.length ? t2.prepareNextSource() : t2.end();
            }), e2.on("error", function(e3) {
              t2.error(e3);
            }), this;
          }, s.prototype.resume = function() {
            return !!i.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), true) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), true));
          }, s.prototype.error = function(e2) {
            var t2 = this._sources;
            if (!i.prototype.error.call(this, e2)) return false;
            for (var r2 = 0; r2 < t2.length; r2++) try {
              t2[r2].error(e2);
            } catch (e3) {
            }
            return true;
          }, s.prototype.lock = function() {
            i.prototype.lock.call(this);
            for (var e2 = this._sources, t2 = 0; t2 < e2.length; t2++) e2[t2].lock();
          }, t.exports = s;
        }, { "../crc32": 4, "../signature": 23, "../stream/GenericWorker": 28, "../utf8": 31, "../utils": 32 }], 9: [function(e, t, r) {
          "use strict";
          var u = e("../compressions"), n = e("./ZipFileWorker");
          r.generateWorker = function(e2, a, t2) {
            var o = new n(a.streamFiles, t2, a.platform, a.encodeFileName), h = 0;
            try {
              e2.forEach(function(e3, t3) {
                h++;
                var r2 = (function(e4, t4) {
                  var r3 = e4 || t4, n3 = u[r3];
                  if (!n3) throw new Error(r3 + " is not a valid compression method !");
                  return n3;
                })(t3.options.compression, a.compression), n2 = t3.options.compressionOptions || a.compressionOptions || {}, i = t3.dir, s = t3.date;
                t3._compressWorker(r2, n2).withStreamInfo("file", { name: e3, dir: i, date: s, comment: t3.comment || "", unixPermissions: t3.unixPermissions, dosPermissions: t3.dosPermissions }).pipe(o);
              }), o.entriesCount = h;
            } catch (e3) {
              o.error(e3);
            }
            return o;
          };
        }, { "../compressions": 3, "./ZipFileWorker": 8 }], 10: [function(e, t, r) {
          "use strict";
          function n() {
            if (!(this instanceof n)) return new n();
            if (arguments.length) throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
            this.files = /* @__PURE__ */ Object.create(null), this.comment = null, this.root = "", this.clone = function() {
              var e2 = new n();
              for (var t2 in this) "function" != typeof this[t2] && (e2[t2] = this[t2]);
              return e2;
            };
          }
          (n.prototype = e("./object")).loadAsync = e("./load"), n.support = e("./support"), n.defaults = e("./defaults"), n.version = "3.10.2", n.loadAsync = function(e2, t2) {
            return new n().loadAsync(e2, t2);
          }, n.external = e("./external"), t.exports = n;
        }, { "./defaults": 5, "./external": 6, "./load": 11, "./object": 15, "./support": 30 }], 11: [function(e, t, r) {
          "use strict";
          var u = e("./utils"), i = e("./external"), n = e("./utf8"), s = e("./zipEntries"), a = e("./stream/Crc32Probe"), l = e("./nodejsUtils");
          function f(n2) {
            return new i.Promise(function(e2, t2) {
              var r2 = n2.decompressed.getContentWorker().pipe(new a());
              r2.on("error", function(e3) {
                t2(e3);
              }).on("end", function() {
                r2.streamInfo.crc32 !== n2.decompressed.crc32 ? t2(new Error("Corrupted zip : CRC32 mismatch")) : e2();
              }).resume();
            });
          }
          t.exports = function(e2, o) {
            var h = this;
            return o = u.extend(o || {}, { base64: false, checkCRC32: false, optimizedBinaryString: false, createFolders: false, decodeFileName: n.utf8decode }), l.isNode && l.isStream(e2) ? i.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")) : u.prepareContent("the loaded zip file", e2, true, o.optimizedBinaryString, o.base64).then(function(e3) {
              var t2 = new s(o);
              return t2.load(e3), t2;
            }).then(function(e3) {
              var t2 = [i.Promise.resolve(e3)], r2 = e3.files;
              if (o.checkCRC32) for (var n2 = 0; n2 < r2.length; n2++) t2.push(f(r2[n2]));
              return i.Promise.all(t2);
            }).then(function(e3) {
              for (var t2 = e3.shift(), r2 = t2.files, n2 = 0; n2 < r2.length; n2++) {
                var i2 = r2[n2], s2 = i2.fileNameStr, a2 = u.resolve(i2.fileNameStr);
                h.file(a2, i2.decompressed, { binary: true, optimizedBinaryString: true, date: i2.date, dir: i2.dir, comment: i2.fileCommentStr.length ? i2.fileCommentStr : null, unixPermissions: i2.unixPermissions, dosPermissions: i2.dosPermissions, createFolders: o.createFolders }), i2.dir || (h.file(a2).unsafeOriginalName = s2);
              }
              return t2.zipComment.length && (h.comment = t2.zipComment), h;
            });
          };
        }, { "./external": 6, "./nodejsUtils": 14, "./stream/Crc32Probe": 25, "./utf8": 31, "./utils": 32, "./zipEntries": 33 }], 12: [function(e, t, r) {
          "use strict";
          var n = e("../utils"), i = e("../stream/GenericWorker");
          function s(e2, t2) {
            i.call(this, "Nodejs stream input adapter for " + e2), this._upstreamEnded = false, this._bindStream(t2);
          }
          n.inherits(s, i), s.prototype._bindStream = function(e2) {
            var t2 = this;
            (this._stream = e2).pause(), e2.on("data", function(e3) {
              t2.push({ data: e3, meta: { percent: 0 } });
            }).on("error", function(e3) {
              t2.isPaused ? this.generatedError = e3 : t2.error(e3);
            }).on("end", function() {
              t2.isPaused ? t2._upstreamEnded = true : t2.end();
            });
          }, s.prototype.pause = function() {
            return !!i.prototype.pause.call(this) && (this._stream.pause(), true);
          }, s.prototype.resume = function() {
            return !!i.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), true);
          }, t.exports = s;
        }, { "../stream/GenericWorker": 28, "../utils": 32 }], 13: [function(e, t, r) {
          "use strict";
          var i = e("readable-stream").Readable;
          function n(e2, t2, r2) {
            i.call(this, t2), this._helper = e2;
            var n2 = this;
            e2.on("data", function(e3, t3) {
              n2.push(e3) || n2._helper.pause(), r2 && r2(t3);
            }).on("error", function(e3) {
              n2.emit("error", e3);
            }).on("end", function() {
              n2.push(null);
            });
          }
          e("../utils").inherits(n, i), n.prototype._read = function() {
            this._helper.resume();
          }, t.exports = n;
        }, { "../utils": 32, "readable-stream": 16 }], 14: [function(e, t, r) {
          "use strict";
          t.exports = { isNode: "undefined" != typeof Buffer, newBufferFrom: function(e2, t2) {
            if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(e2, t2);
            if ("number" == typeof e2) throw new Error('The "data" argument must not be a number');
            return new Buffer(e2, t2);
          }, allocBuffer: function(e2) {
            if (Buffer.alloc) return Buffer.alloc(e2);
            var t2 = new Buffer(e2);
            return t2.fill(0), t2;
          }, isBuffer: function(e2) {
            return Buffer.isBuffer(e2);
          }, isStream: function(e2) {
            return e2 && "function" == typeof e2.on && "function" == typeof e2.pause && "function" == typeof e2.resume;
          } };
        }, {}], 15: [function(e, t, r) {
          "use strict";
          function s(e2, t2, r2) {
            var n2, i2 = u.getTypeOf(t2), s2 = u.extend(r2 || {}, f);
            s2.date = s2.date || /* @__PURE__ */ new Date(), null !== s2.compression && (s2.compression = s2.compression.toUpperCase()), "string" == typeof s2.unixPermissions && (s2.unixPermissions = parseInt(s2.unixPermissions, 8)), s2.unixPermissions && 16384 & s2.unixPermissions && (s2.dir = true), s2.dosPermissions && 16 & s2.dosPermissions && (s2.dir = true), s2.dir && (e2 = g(e2)), s2.createFolders && (n2 = _(e2)) && b.call(this, n2, true);
            var a2 = "string" === i2 && false === s2.binary && false === s2.base64;
            r2 && void 0 !== r2.binary || (s2.binary = !a2), (t2 instanceof c && 0 === t2.uncompressedSize || s2.dir || !t2 || 0 === t2.length) && (s2.base64 = false, s2.binary = true, t2 = "", s2.compression = "STORE", i2 = "string");
            var o2 = null;
            o2 = t2 instanceof c || t2 instanceof l ? t2 : p.isNode && p.isStream(t2) ? new m(e2, t2) : u.prepareContent(e2, t2, s2.binary, s2.optimizedBinaryString, s2.base64);
            var h2 = new d(e2, o2, s2);
            this.files[e2] = h2;
          }
          var i = e("./utf8"), u = e("./utils"), l = e("./stream/GenericWorker"), a = e("./stream/StreamHelper"), f = e("./defaults"), c = e("./compressedObject"), d = e("./zipObject"), o = e("./generate"), p = e("./nodejsUtils"), m = e("./nodejs/NodejsStreamInputAdapter"), _ = function(e2) {
            "/" === e2.slice(-1) && (e2 = e2.substring(0, e2.length - 1));
            var t2 = e2.lastIndexOf("/");
            return 0 < t2 ? e2.substring(0, t2) : "";
          }, g = function(e2) {
            return "/" !== e2.slice(-1) && (e2 += "/"), e2;
          }, b = function(e2, t2) {
            return t2 = void 0 !== t2 ? t2 : f.createFolders, e2 = g(e2), this.files[e2] || s.call(this, e2, null, { dir: true, createFolders: t2 }), this.files[e2];
          };
          function h(e2) {
            return "[object RegExp]" === Object.prototype.toString.call(e2);
          }
          var n = { load: function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          }, forEach: function(e2) {
            var t2, r2, n2;
            for (t2 in this.files) n2 = this.files[t2], (r2 = t2.slice(this.root.length, t2.length)) && t2.slice(0, this.root.length) === this.root && e2(r2, n2);
          }, filter: function(r2) {
            var n2 = [];
            return this.forEach(function(e2, t2) {
              r2(e2, t2) && n2.push(t2);
            }), n2;
          }, file: function(e2, t2, r2) {
            if (1 !== arguments.length) return e2 = this.root + e2, s.call(this, e2, t2, r2), this;
            if (h(e2)) {
              var n2 = e2;
              return this.filter(function(e3, t3) {
                return !t3.dir && n2.test(e3);
              });
            }
            var i2 = this.files[this.root + e2];
            return i2 && !i2.dir ? i2 : null;
          }, folder: function(r2) {
            if (!r2) return this;
            if (h(r2)) return this.filter(function(e3, t3) {
              return t3.dir && r2.test(e3);
            });
            var e2 = this.root + r2, t2 = b.call(this, e2), n2 = this.clone();
            return n2.root = t2.name, n2;
          }, remove: function(r2) {
            r2 = this.root + r2;
            var e2 = this.files[r2];
            if (e2 || ("/" !== r2.slice(-1) && (r2 += "/"), e2 = this.files[r2]), e2 && !e2.dir) delete this.files[r2];
            else for (var t2 = this.filter(function(e3, t3) {
              return t3.name.slice(0, r2.length) === r2;
            }), n2 = 0; n2 < t2.length; n2++) delete this.files[t2[n2].name];
            return this;
          }, generate: function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          }, generateInternalStream: function(e2) {
            var t2, r2 = {};
            try {
              if ((r2 = u.extend(e2 || {}, { streamFiles: false, compression: "STORE", compressionOptions: null, type: "", platform: "DOS", comment: null, mimeType: "application/zip", encodeFileName: i.utf8encode })).type = r2.type.toLowerCase(), r2.compression = r2.compression.toUpperCase(), "binarystring" === r2.type && (r2.type = "string"), !r2.type) throw new Error("No output type specified.");
              u.checkSupport(r2.type), "darwin" !== r2.platform && "freebsd" !== r2.platform && "linux" !== r2.platform && "sunos" !== r2.platform || (r2.platform = "UNIX"), "win32" === r2.platform && (r2.platform = "DOS");
              var n2 = r2.comment || this.comment || "";
              t2 = o.generateWorker(this, r2, n2);
            } catch (e3) {
              (t2 = new l("error")).error(e3);
            }
            return new a(t2, r2.type || "string", r2.mimeType);
          }, generateAsync: function(e2, t2) {
            return this.generateInternalStream(e2).accumulate(t2);
          }, generateNodeStream: function(e2, t2) {
            return (e2 = e2 || {}).type || (e2.type = "nodebuffer"), this.generateInternalStream(e2).toNodejsStream(t2);
          } };
          t.exports = n;
        }, { "./compressedObject": 2, "./defaults": 5, "./generate": 9, "./nodejs/NodejsStreamInputAdapter": 12, "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31, "./utils": 32, "./zipObject": 35 }], 16: [function(e, t, r) {
          "use strict";
          t.exports = e("stream");
        }, { stream: void 0 }], 17: [function(e, t, r) {
          "use strict";
          var n = e("./DataReader");
          function i(e2) {
            n.call(this, e2);
            for (var t2 = 0; t2 < this.data.length; t2++) e2[t2] = 255 & e2[t2];
          }
          e("../utils").inherits(i, n), i.prototype.byteAt = function(e2) {
            return this.data[this.zero + e2];
          }, i.prototype.lastIndexOfSignature = function(e2) {
            for (var t2 = e2.charCodeAt(0), r2 = e2.charCodeAt(1), n2 = e2.charCodeAt(2), i2 = e2.charCodeAt(3), s = this.length - 4; 0 <= s; --s) if (this.data[s] === t2 && this.data[s + 1] === r2 && this.data[s + 2] === n2 && this.data[s + 3] === i2) return s - this.zero;
            return -1;
          }, i.prototype.readAndCheckSignature = function(e2) {
            var t2 = e2.charCodeAt(0), r2 = e2.charCodeAt(1), n2 = e2.charCodeAt(2), i2 = e2.charCodeAt(3), s = this.readData(4);
            return t2 === s[0] && r2 === s[1] && n2 === s[2] && i2 === s[3];
          }, i.prototype.readData = function(e2) {
            if (this.checkOffset(e2), 0 === e2) return [];
            var t2 = this.data.slice(this.zero + this.index, this.zero + this.index + e2);
            return this.index += e2, t2;
          }, t.exports = i;
        }, { "../utils": 32, "./DataReader": 18 }], 18: [function(e, t, r) {
          "use strict";
          var n = e("../utils");
          function i(e2) {
            this.data = e2, this.length = e2.length, this.index = 0, this.zero = 0;
          }
          i.prototype = { checkOffset: function(e2) {
            this.checkIndex(this.index + e2);
          }, checkIndex: function(e2) {
            if (this.length < this.zero + e2 || e2 < 0) throw new Error("End of data reached (data length = " + this.length + ", asked index = " + e2 + "). Corrupted zip ?");
          }, setIndex: function(e2) {
            this.checkIndex(e2), this.index = e2;
          }, skip: function(e2) {
            this.setIndex(this.index + e2);
          }, byteAt: function() {
          }, readInt: function(e2) {
            var t2, r2 = 0;
            for (this.checkOffset(e2), t2 = this.index + e2 - 1; t2 >= this.index; t2--) r2 = (r2 << 8) + this.byteAt(t2);
            return this.index += e2, r2;
          }, readString: function(e2) {
            return n.transformTo("string", this.readData(e2));
          }, readData: function() {
          }, lastIndexOfSignature: function() {
          }, readAndCheckSignature: function() {
          }, readDate: function() {
            var e2 = this.readInt(4);
            return new Date(Date.UTC(1980 + (e2 >> 25 & 127), (e2 >> 21 & 15) - 1, e2 >> 16 & 31, e2 >> 11 & 31, e2 >> 5 & 63, (31 & e2) << 1));
          } }, t.exports = i;
        }, { "../utils": 32 }], 19: [function(e, t, r) {
          "use strict";
          var n = e("./Uint8ArrayReader");
          function i(e2) {
            n.call(this, e2);
          }
          e("../utils").inherits(i, n), i.prototype.readData = function(e2) {
            this.checkOffset(e2);
            var t2 = this.data.slice(this.zero + this.index, this.zero + this.index + e2);
            return this.index += e2, t2;
          }, t.exports = i;
        }, { "../utils": 32, "./Uint8ArrayReader": 21 }], 20: [function(e, t, r) {
          "use strict";
          var n = e("./DataReader");
          function i(e2) {
            n.call(this, e2);
          }
          e("../utils").inherits(i, n), i.prototype.byteAt = function(e2) {
            return this.data.charCodeAt(this.zero + e2);
          }, i.prototype.lastIndexOfSignature = function(e2) {
            return this.data.lastIndexOf(e2) - this.zero;
          }, i.prototype.readAndCheckSignature = function(e2) {
            return e2 === this.readData(4);
          }, i.prototype.readData = function(e2) {
            this.checkOffset(e2);
            var t2 = this.data.slice(this.zero + this.index, this.zero + this.index + e2);
            return this.index += e2, t2;
          }, t.exports = i;
        }, { "../utils": 32, "./DataReader": 18 }], 21: [function(e, t, r) {
          "use strict";
          var n = e("./ArrayReader");
          function i(e2) {
            n.call(this, e2);
          }
          e("../utils").inherits(i, n), i.prototype.readData = function(e2) {
            if (this.checkOffset(e2), 0 === e2) return new Uint8Array(0);
            var t2 = this.data.subarray(this.zero + this.index, this.zero + this.index + e2);
            return this.index += e2, t2;
          }, t.exports = i;
        }, { "../utils": 32, "./ArrayReader": 17 }], 22: [function(e, t, r) {
          "use strict";
          var n = e("../utils"), i = e("../support"), s = e("./ArrayReader"), a = e("./StringReader"), o = e("./NodeBufferReader"), h = e("./Uint8ArrayReader");
          t.exports = function(e2) {
            var t2 = n.getTypeOf(e2);
            return n.checkSupport(t2), "string" !== t2 || i.uint8array ? "nodebuffer" === t2 ? new o(e2) : i.uint8array ? new h(n.transformTo("uint8array", e2)) : new s(n.transformTo("array", e2)) : new a(e2);
          };
        }, { "../support": 30, "../utils": 32, "./ArrayReader": 17, "./NodeBufferReader": 19, "./StringReader": 20, "./Uint8ArrayReader": 21 }], 23: [function(e, t, r) {
          "use strict";
          r.LOCAL_FILE_HEADER = "PK", r.CENTRAL_FILE_HEADER = "PK", r.CENTRAL_DIRECTORY_END = "PK", r.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07", r.ZIP64_CENTRAL_DIRECTORY_END = "PK", r.DATA_DESCRIPTOR = "PK\x07\b";
        }, {}], 24: [function(e, t, r) {
          "use strict";
          var n = e("./GenericWorker"), i = e("../utils");
          function s(e2) {
            n.call(this, "ConvertWorker to " + e2), this.destType = e2;
          }
          i.inherits(s, n), s.prototype.processChunk = function(e2) {
            this.push({ data: i.transformTo(this.destType, e2.data), meta: e2.meta });
          }, t.exports = s;
        }, { "../utils": 32, "./GenericWorker": 28 }], 25: [function(e, t, r) {
          "use strict";
          var n = e("./GenericWorker"), i = e("../crc32");
          function s() {
            n.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
          }
          e("../utils").inherits(s, n), s.prototype.processChunk = function(e2) {
            this.streamInfo.crc32 = i(e2.data, this.streamInfo.crc32 || 0), this.push(e2);
          }, t.exports = s;
        }, { "../crc32": 4, "../utils": 32, "./GenericWorker": 28 }], 26: [function(e, t, r) {
          "use strict";
          var n = e("../utils"), i = e("./GenericWorker");
          function s(e2) {
            i.call(this, "DataLengthProbe for " + e2), this.propName = e2, this.withStreamInfo(e2, 0);
          }
          n.inherits(s, i), s.prototype.processChunk = function(e2) {
            if (e2) {
              var t2 = this.streamInfo[this.propName] || 0;
              this.streamInfo[this.propName] = t2 + e2.data.length;
            }
            i.prototype.processChunk.call(this, e2);
          }, t.exports = s;
        }, { "../utils": 32, "./GenericWorker": 28 }], 27: [function(e, t, r) {
          "use strict";
          var n = e("../utils"), i = e("./GenericWorker");
          function s(e2) {
            i.call(this, "DataWorker");
            var t2 = this;
            this.dataIsReady = false, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = false, e2.then(function(e3) {
              t2.dataIsReady = true, t2.data = e3, t2.max = e3 && e3.length || 0, t2.type = n.getTypeOf(e3), t2.isPaused || t2._tickAndRepeat();
            }, function(e3) {
              t2.error(e3);
            });
          }
          n.inherits(s, i), s.prototype.cleanUp = function() {
            i.prototype.cleanUp.call(this), this.data = null;
          }, s.prototype.resume = function() {
            return !!i.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = true, n.delay(this._tickAndRepeat, [], this)), true);
          }, s.prototype._tickAndRepeat = function() {
            this._tickScheduled = false, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (n.delay(this._tickAndRepeat, [], this), this._tickScheduled = true));
          }, s.prototype._tick = function() {
            if (this.isPaused || this.isFinished) return false;
            var e2 = null, t2 = Math.min(this.max, this.index + 16384);
            if (this.index >= this.max) return this.end();
            switch (this.type) {
              case "string":
                e2 = this.data.substring(this.index, t2);
                break;
              case "uint8array":
                e2 = this.data.subarray(this.index, t2);
                break;
              case "array":
              case "nodebuffer":
                e2 = this.data.slice(this.index, t2);
            }
            return this.index = t2, this.push({ data: e2, meta: { percent: this.max ? this.index / this.max * 100 : 0 } });
          }, t.exports = s;
        }, { "../utils": 32, "./GenericWorker": 28 }], 28: [function(e, t, r) {
          "use strict";
          function n(e2) {
            this.name = e2 || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = true, this.isFinished = false, this.isLocked = false, this._listeners = { data: [], end: [], error: [] }, this.previous = null;
          }
          n.prototype = { push: function(e2) {
            this.emit("data", e2);
          }, end: function() {
            if (this.isFinished) return false;
            this.flush();
            try {
              this.emit("end"), this.cleanUp(), this.isFinished = true;
            } catch (e2) {
              this.emit("error", e2);
            }
            return true;
          }, error: function(e2) {
            return !this.isFinished && (this.isPaused ? this.generatedError = e2 : (this.isFinished = true, this.emit("error", e2), this.previous && this.previous.error(e2), this.cleanUp()), true);
          }, on: function(e2, t2) {
            return this._listeners[e2].push(t2), this;
          }, cleanUp: function() {
            this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = [];
          }, emit: function(e2, t2) {
            if (this._listeners[e2]) for (var r2 = 0; r2 < this._listeners[e2].length; r2++) this._listeners[e2][r2].call(this, t2);
          }, pipe: function(e2) {
            return e2.registerPrevious(this);
          }, registerPrevious: function(e2) {
            if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
            this.streamInfo = e2.streamInfo, this.mergeStreamInfo(), this.previous = e2;
            var t2 = this;
            return e2.on("data", function(e3) {
              t2.processChunk(e3);
            }), e2.on("end", function() {
              t2.end();
            }), e2.on("error", function(e3) {
              t2.error(e3);
            }), this;
          }, pause: function() {
            return !this.isPaused && !this.isFinished && (this.isPaused = true, this.previous && this.previous.pause(), true);
          }, resume: function() {
            if (!this.isPaused || this.isFinished) return false;
            var e2 = this.isPaused = false;
            return this.generatedError && (this.error(this.generatedError), e2 = true), this.previous && this.previous.resume(), !e2;
          }, flush: function() {
          }, processChunk: function(e2) {
            this.push(e2);
          }, withStreamInfo: function(e2, t2) {
            return this.extraStreamInfo[e2] = t2, this.mergeStreamInfo(), this;
          }, mergeStreamInfo: function() {
            for (var e2 in this.extraStreamInfo) Object.prototype.hasOwnProperty.call(this.extraStreamInfo, e2) && (this.streamInfo[e2] = this.extraStreamInfo[e2]);
          }, lock: function() {
            if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
            this.isLocked = true, this.previous && this.previous.lock();
          }, toString: function() {
            var e2 = "Worker " + this.name;
            return this.previous ? this.previous + " -> " + e2 : e2;
          } }, t.exports = n;
        }, {}], 29: [function(e, t, r) {
          "use strict";
          var h = e("../utils"), i = e("./ConvertWorker"), s = e("./GenericWorker"), u = e("../base64"), n = e("../support"), a = e("../external"), o = null;
          if (n.nodestream) try {
            o = e("../nodejs/NodejsStreamOutputAdapter");
          } catch (e2) {
          }
          function l(e2, o2) {
            return new a.Promise(function(t2, r2) {
              var n2 = [], i2 = e2._internalType, s2 = e2._outputType, a2 = e2._mimeType;
              e2.on("data", function(e3, t3) {
                n2.push(e3), o2 && o2(t3);
              }).on("error", function(e3) {
                n2 = [], r2(e3);
              }).on("end", function() {
                try {
                  var e3 = (function(e4, t3, r3) {
                    switch (e4) {
                      case "blob":
                        return h.newBlob(h.transformTo("arraybuffer", t3), r3);
                      case "base64":
                        return u.encode(t3);
                      default:
                        return h.transformTo(e4, t3);
                    }
                  })(s2, (function(e4, t3) {
                    var r3, n3 = 0, i3 = null, s3 = 0;
                    for (r3 = 0; r3 < t3.length; r3++) s3 += t3[r3].length;
                    switch (e4) {
                      case "string":
                        return t3.join("");
                      case "array":
                        return Array.prototype.concat.apply([], t3);
                      case "uint8array":
                        for (i3 = new Uint8Array(s3), r3 = 0; r3 < t3.length; r3++) i3.set(t3[r3], n3), n3 += t3[r3].length;
                        return i3;
                      case "nodebuffer":
                        return Buffer.concat(t3);
                      default:
                        throw new Error("concat : unsupported type '" + e4 + "'");
                    }
                  })(i2, n2), a2);
                  t2(e3);
                } catch (e4) {
                  r2(e4);
                }
                n2 = [];
              }).resume();
            });
          }
          function f(e2, t2, r2) {
            var n2 = t2;
            switch (t2) {
              case "blob":
              case "arraybuffer":
                n2 = "uint8array";
                break;
              case "base64":
                n2 = "string";
            }
            try {
              this._internalType = n2, this._outputType = t2, this._mimeType = r2, h.checkSupport(n2), this._worker = e2.pipe(new i(n2)), e2.lock();
            } catch (e3) {
              this._worker = new s("error"), this._worker.error(e3);
            }
          }
          f.prototype = { accumulate: function(e2) {
            return l(this, e2);
          }, on: function(e2, t2) {
            var r2 = this;
            return "data" === e2 ? this._worker.on(e2, function(e3) {
              t2.call(r2, e3.data, e3.meta);
            }) : this._worker.on(e2, function() {
              h.delay(t2, arguments, r2);
            }), this;
          }, resume: function() {
            return h.delay(this._worker.resume, [], this._worker), this;
          }, pause: function() {
            return this._worker.pause(), this;
          }, toNodejsStream: function(e2) {
            if (h.checkSupport("nodestream"), "nodebuffer" !== this._outputType) throw new Error(this._outputType + " is not supported by this method");
            return new o(this, { objectMode: "nodebuffer" !== this._outputType }, e2);
          } }, t.exports = f;
        }, { "../base64": 1, "../external": 6, "../nodejs/NodejsStreamOutputAdapter": 13, "../support": 30, "../utils": 32, "./ConvertWorker": 24, "./GenericWorker": 28 }], 30: [function(e, t, r) {
          "use strict";
          if (r.base64 = true, r.array = true, r.string = true, r.arraybuffer = "undefined" != typeof ArrayBuffer && "undefined" != typeof Uint8Array, r.nodebuffer = "undefined" != typeof Buffer, r.uint8array = "undefined" != typeof Uint8Array, "undefined" == typeof ArrayBuffer) r.blob = false;
          else {
            var n = new ArrayBuffer(0);
            try {
              r.blob = 0 === new Blob([n], { type: "application/zip" }).size;
            } catch (e2) {
              try {
                var i = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
                i.append(n), r.blob = 0 === i.getBlob("application/zip").size;
              } catch (e3) {
                r.blob = false;
              }
            }
          }
          try {
            r.nodestream = !!e("readable-stream").Readable;
          } catch (e2) {
            r.nodestream = false;
          }
        }, { "readable-stream": 16 }], 31: [function(e, t, s) {
          "use strict";
          for (var o = e("./utils"), h = e("./support"), r = e("./nodejsUtils"), n = e("./stream/GenericWorker"), u = new Array(256), i = 0; i < 256; i++) u[i] = 252 <= i ? 6 : 248 <= i ? 5 : 240 <= i ? 4 : 224 <= i ? 3 : 192 <= i ? 2 : 1;
          u[254] = u[254] = 1;
          function a() {
            n.call(this, "utf-8 decode"), this.leftOver = null;
          }
          function l() {
            n.call(this, "utf-8 encode");
          }
          s.utf8encode = function(e2) {
            return h.nodebuffer ? r.newBufferFrom(e2, "utf-8") : (function(e3) {
              var t2, r2, n2, i2, s2, a2 = e3.length, o2 = 0;
              for (i2 = 0; i2 < a2; i2++) 55296 == (64512 & (r2 = e3.charCodeAt(i2))) && i2 + 1 < a2 && 56320 == (64512 & (n2 = e3.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), o2 += r2 < 128 ? 1 : r2 < 2048 ? 2 : r2 < 65536 ? 3 : 4;
              for (t2 = h.uint8array ? new Uint8Array(o2) : new Array(o2), i2 = s2 = 0; s2 < o2; i2++) 55296 == (64512 & (r2 = e3.charCodeAt(i2))) && i2 + 1 < a2 && 56320 == (64512 & (n2 = e3.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), r2 < 128 ? t2[s2++] = r2 : (r2 < 2048 ? t2[s2++] = 192 | r2 >>> 6 : (r2 < 65536 ? t2[s2++] = 224 | r2 >>> 12 : (t2[s2++] = 240 | r2 >>> 18, t2[s2++] = 128 | r2 >>> 12 & 63), t2[s2++] = 128 | r2 >>> 6 & 63), t2[s2++] = 128 | 63 & r2);
              return t2;
            })(e2);
          }, s.utf8decode = function(e2) {
            return h.nodebuffer ? o.transformTo("nodebuffer", e2).toString("utf-8") : (function(e3) {
              var t2, r2, n2, i2, s2 = e3.length, a2 = new Array(2 * s2);
              for (t2 = r2 = 0; t2 < s2; ) if ((n2 = e3[t2++]) < 128) a2[r2++] = n2;
              else if (4 < (i2 = u[n2])) a2[r2++] = 65533, t2 += i2 - 1;
              else {
                for (n2 &= 2 === i2 ? 31 : 3 === i2 ? 15 : 7; 1 < i2 && t2 < s2; ) n2 = n2 << 6 | 63 & e3[t2++], i2--;
                1 < i2 ? a2[r2++] = 65533 : n2 < 65536 ? a2[r2++] = n2 : (n2 -= 65536, a2[r2++] = 55296 | n2 >> 10 & 1023, a2[r2++] = 56320 | 1023 & n2);
              }
              return a2.length !== r2 && (a2.subarray ? a2 = a2.subarray(0, r2) : a2.length = r2), o.applyFromCharCode(a2);
            })(e2 = o.transformTo(h.uint8array ? "uint8array" : "array", e2));
          }, o.inherits(a, n), a.prototype.processChunk = function(e2) {
            var t2 = o.transformTo(h.uint8array ? "uint8array" : "array", e2.data);
            if (this.leftOver && this.leftOver.length) {
              if (h.uint8array) {
                var r2 = t2;
                (t2 = new Uint8Array(r2.length + this.leftOver.length)).set(this.leftOver, 0), t2.set(r2, this.leftOver.length);
              } else t2 = this.leftOver.concat(t2);
              this.leftOver = null;
            }
            var n2 = (function(e3, t3) {
              var r3;
              for ((t3 = t3 || e3.length) > e3.length && (t3 = e3.length), r3 = t3 - 1; 0 <= r3 && 128 == (192 & e3[r3]); ) r3--;
              return r3 < 0 ? t3 : 0 === r3 ? t3 : r3 + u[e3[r3]] > t3 ? r3 : t3;
            })(t2), i2 = t2;
            n2 !== t2.length && (h.uint8array ? (i2 = t2.subarray(0, n2), this.leftOver = t2.subarray(n2, t2.length)) : (i2 = t2.slice(0, n2), this.leftOver = t2.slice(n2, t2.length))), this.push({ data: s.utf8decode(i2), meta: e2.meta });
          }, a.prototype.flush = function() {
            this.leftOver && this.leftOver.length && (this.push({ data: s.utf8decode(this.leftOver), meta: {} }), this.leftOver = null);
          }, s.Utf8DecodeWorker = a, o.inherits(l, n), l.prototype.processChunk = function(e2) {
            this.push({ data: s.utf8encode(e2.data), meta: e2.meta });
          }, s.Utf8EncodeWorker = l;
        }, { "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./support": 30, "./utils": 32 }], 32: [function(e, t, a) {
          "use strict";
          var o = e("./support"), h = e("./base64"), r = e("./nodejsUtils"), u = e("./external");
          function n(e2) {
            return e2;
          }
          function l(e2, t2) {
            for (var r2 = 0; r2 < e2.length; ++r2) t2[r2] = 255 & e2.charCodeAt(r2);
            return t2;
          }
          e("setimmediate"), a.newBlob = function(t2, r2) {
            a.checkSupport("blob");
            try {
              return new Blob([t2], { type: r2 });
            } catch (e2) {
              try {
                var n2 = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
                return n2.append(t2), n2.getBlob(r2);
              } catch (e3) {
                throw new Error("Bug : can't construct the Blob.");
              }
            }
          };
          var i = { stringifyByChunk: function(e2, t2, r2) {
            var n2 = [], i2 = 0, s2 = e2.length;
            if (s2 <= r2) return String.fromCharCode.apply(null, e2);
            for (; i2 < s2; ) "array" === t2 || "nodebuffer" === t2 ? n2.push(String.fromCharCode.apply(null, e2.slice(i2, Math.min(i2 + r2, s2)))) : n2.push(String.fromCharCode.apply(null, e2.subarray(i2, Math.min(i2 + r2, s2)))), i2 += r2;
            return n2.join("");
          }, stringifyByChar: function(e2) {
            for (var t2 = "", r2 = 0; r2 < e2.length; r2++) t2 += String.fromCharCode(e2[r2]);
            return t2;
          }, applyCanBeUsed: { uint8array: (function() {
            try {
              return o.uint8array && 1 === String.fromCharCode.apply(null, new Uint8Array(1)).length;
            } catch (e2) {
              return false;
            }
          })(), nodebuffer: (function() {
            try {
              return o.nodebuffer && 1 === String.fromCharCode.apply(null, r.allocBuffer(1)).length;
            } catch (e2) {
              return false;
            }
          })() } };
          function s(e2) {
            var t2 = 65536, r2 = a.getTypeOf(e2), n2 = true;
            if ("uint8array" === r2 ? n2 = i.applyCanBeUsed.uint8array : "nodebuffer" === r2 && (n2 = i.applyCanBeUsed.nodebuffer), n2) for (; 1 < t2; ) try {
              return i.stringifyByChunk(e2, r2, t2);
            } catch (e3) {
              t2 = Math.floor(t2 / 2);
            }
            return i.stringifyByChar(e2);
          }
          function f(e2, t2) {
            for (var r2 = 0; r2 < e2.length; r2++) t2[r2] = e2[r2];
            return t2;
          }
          a.applyFromCharCode = s;
          var c = {};
          c.string = { string: n, array: function(e2) {
            return l(e2, new Array(e2.length));
          }, arraybuffer: function(e2) {
            return c.string.uint8array(e2).buffer;
          }, uint8array: function(e2) {
            return l(e2, new Uint8Array(e2.length));
          }, nodebuffer: function(e2) {
            return l(e2, r.allocBuffer(e2.length));
          } }, c.array = { string: s, array: n, arraybuffer: function(e2) {
            return new Uint8Array(e2).buffer;
          }, uint8array: function(e2) {
            return new Uint8Array(e2);
          }, nodebuffer: function(e2) {
            return r.newBufferFrom(e2);
          } }, c.arraybuffer = { string: function(e2) {
            return s(new Uint8Array(e2));
          }, array: function(e2) {
            return f(new Uint8Array(e2), new Array(e2.byteLength));
          }, arraybuffer: n, uint8array: function(e2) {
            return new Uint8Array(e2);
          }, nodebuffer: function(e2) {
            return r.newBufferFrom(new Uint8Array(e2));
          } }, c.uint8array = { string: s, array: function(e2) {
            return f(e2, new Array(e2.length));
          }, arraybuffer: function(e2) {
            return e2.buffer;
          }, uint8array: n, nodebuffer: function(e2) {
            return r.newBufferFrom(e2);
          } }, c.nodebuffer = { string: s, array: function(e2) {
            return f(e2, new Array(e2.length));
          }, arraybuffer: function(e2) {
            return c.nodebuffer.uint8array(e2).buffer;
          }, uint8array: function(e2) {
            return f(e2, new Uint8Array(e2.length));
          }, nodebuffer: n }, a.transformTo = function(e2, t2) {
            if (t2 = t2 || "", !e2) return t2;
            a.checkSupport(e2);
            var r2 = a.getTypeOf(t2);
            return c[r2][e2](t2);
          }, a.resolve = function(e2) {
            for (var t2 = e2.split("/"), r2 = [], n2 = 0; n2 < t2.length; n2++) {
              var i2 = t2[n2];
              "." === i2 || "" === i2 && 0 !== n2 && n2 !== t2.length - 1 || (".." === i2 ? r2.pop() : r2.push(i2));
            }
            return r2.join("/");
          }, a.getTypeOf = function(e2) {
            if ("string" == typeof e2) return "string";
            var t2 = Object.prototype.toString.call(e2);
            return "[object Array]" === t2 ? "array" : o.nodebuffer && r.isBuffer(e2) ? "nodebuffer" : o.uint8array && "[object Uint8Array]" === t2 ? "uint8array" : o.arraybuffer && "[object ArrayBuffer]" === t2 ? "arraybuffer" : void 0;
          }, a.checkSupport = function(e2) {
            if (!o[e2.toLowerCase()]) throw new Error(e2 + " is not supported by this platform");
          }, a.MAX_VALUE_16BITS = 65535, a.MAX_VALUE_32BITS = -1, a.pretty = function(e2) {
            var t2, r2, n2 = "";
            for (r2 = 0; r2 < (e2 || "").length; r2++) n2 += "\\x" + ((t2 = e2.charCodeAt(r2)) < 16 ? "0" : "") + t2.toString(16).toUpperCase();
            return n2;
          }, a.delay = function(e2, t2, r2) {
            setImmediate(function() {
              e2.apply(r2 || null, t2 || []);
            });
          }, a.inherits = function(e2, t2) {
            function r2() {
            }
            r2.prototype = t2.prototype, e2.prototype = new r2();
          }, a.extend = function() {
            var e2, t2, r2 = {};
            for (e2 = 0; e2 < arguments.length; e2++) for (t2 in arguments[e2]) Object.prototype.hasOwnProperty.call(arguments[e2], t2) && void 0 === r2[t2] && (r2[t2] = arguments[e2][t2]);
            return r2;
          }, a.prepareContent = function(r2, e2, n2, i2, s2) {
            return u.Promise.resolve(e2).then(function(n3) {
              return o.blob && (n3 instanceof Blob || -1 !== ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(n3))) ? void 0 !== Blob.prototype.arrayBuffer ? n3.arrayBuffer() : "undefined" != typeof FileReader ? new u.Promise(function(t2, r3) {
                var e3 = new FileReader();
                e3.onload = function(e4) {
                  t2(e4.target.result);
                }, e3.onerror = function(e4) {
                  r3(e4.target.error);
                }, e3.readAsArrayBuffer(n3);
              }) : u.Promise.reject(new Error(r2 + " is a Blob, but we have no way of reading it.")) : n3;
            }).then(function(e3) {
              var t2 = a.getTypeOf(e3);
              return t2 ? ("arraybuffer" === t2 ? e3 = a.transformTo("uint8array", e3) : "string" === t2 && (s2 ? e3 = h.decode(e3) : n2 && true !== i2 && (e3 = (function(e4) {
                return l(e4, o.uint8array ? new Uint8Array(e4.length) : new Array(e4.length));
              })(e3))), e3) : u.Promise.reject(new Error("Can't read the data of '" + r2 + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
            });
          };
        }, { "./base64": 1, "./external": 6, "./nodejsUtils": 14, "./support": 30, setimmediate: 54 }], 33: [function(e, t, r) {
          "use strict";
          var n = e("./reader/readerFor"), i = e("./utils"), s = e("./signature"), a = e("./zipEntry"), o = e("./support");
          function h(e2) {
            this.files = [], this.loadOptions = e2;
          }
          h.prototype = { checkSignature: function(e2) {
            if (!this.reader.readAndCheckSignature(e2)) {
              this.reader.index -= 4;
              var t2 = this.reader.readString(4);
              throw new Error("Corrupted zip or bug: unexpected signature (" + i.pretty(t2) + ", expected " + i.pretty(e2) + ")");
            }
          }, isSignature: function(e2, t2) {
            var r2 = this.reader.index;
            this.reader.setIndex(e2);
            var n2 = this.reader.readString(4) === t2;
            return this.reader.setIndex(r2), n2;
          }, readBlockEndOfCentral: function() {
            this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
            var e2 = this.reader.readData(this.zipCommentLength), t2 = o.uint8array ? "uint8array" : "array", r2 = i.transformTo(t2, e2);
            this.zipComment = this.loadOptions.decodeFileName(r2);
          }, readBlockZip64EndOfCentral: function() {
            this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
            for (var e2, t2, r2, n2 = this.zip64EndOfCentralSize - 44; 0 < n2; ) e2 = this.reader.readInt(2), t2 = this.reader.readInt(4), r2 = this.reader.readData(t2), this.zip64ExtensibleData[e2] = { id: e2, length: t2, value: r2 };
          }, readBlockZip64EndOfCentralLocator: function() {
            if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount) throw new Error("Multi-volumes zip are not supported");
          }, readLocalFiles: function() {
            var e2, t2;
            for (e2 = 0; e2 < this.files.length; e2++) t2 = this.files[e2], this.reader.setIndex(t2.localHeaderOffset), this.checkSignature(s.LOCAL_FILE_HEADER), t2.readLocalPart(this.reader), t2.handleUTF8(), t2.processAttributes();
          }, readCentralDir: function() {
            var e2;
            for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER); ) (e2 = new a({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader), this.files.push(e2);
            if (this.centralDirRecords !== this.files.length && 0 !== this.centralDirRecords && 0 === this.files.length) throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
          }, readEndOfCentral: function() {
            var e2 = this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);
            if (e2 < 0) throw !this.isSignature(0, s.LOCAL_FILE_HEADER) ? new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html") : new Error("Corrupted zip: can't find end of central directory");
            this.reader.setIndex(e2);
            var t2 = e2;
            if (this.checkSignature(s.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === i.MAX_VALUE_16BITS || this.diskWithCentralDirStart === i.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === i.MAX_VALUE_16BITS || this.centralDirRecords === i.MAX_VALUE_16BITS || this.centralDirSize === i.MAX_VALUE_32BITS || this.centralDirOffset === i.MAX_VALUE_32BITS) {
              if (this.zip64 = true, (e2 = this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
              if (this.reader.setIndex(e2), this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, s.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
              this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
            }
            var r2 = this.centralDirOffset + this.centralDirSize;
            this.zip64 && (r2 += 20, r2 += 12 + this.zip64EndOfCentralSize);
            var n2 = t2 - r2;
            if (0 < n2) this.isSignature(t2, s.CENTRAL_FILE_HEADER) || (this.reader.zero = n2);
            else if (n2 < 0) throw new Error("Corrupted zip: missing " + Math.abs(n2) + " bytes.");
          }, prepareReader: function(e2) {
            this.reader = n(e2);
          }, load: function(e2) {
            this.prepareReader(e2), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
          } }, t.exports = h;
        }, { "./reader/readerFor": 22, "./signature": 23, "./support": 30, "./utils": 32, "./zipEntry": 34 }], 34: [function(e, t, r) {
          "use strict";
          var n = e("./reader/readerFor"), s = e("./utils"), i = e("./compressedObject"), a = e("./crc32"), o = e("./utf8"), h = e("./compressions"), u = e("./support");
          function l(e2, t2) {
            this.options = e2, this.loadOptions = t2;
          }
          l.prototype = { isEncrypted: function() {
            return 1 == (1 & this.bitFlag);
          }, useUTF8: function() {
            return 2048 == (2048 & this.bitFlag);
          }, readLocalPart: function(e2) {
            var t2, r2;
            if (e2.skip(22), this.fileNameLength = e2.readInt(2), r2 = e2.readInt(2), this.fileName = e2.readData(this.fileNameLength), e2.skip(r2), -1 === this.compressedSize || -1 === this.uncompressedSize) throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
            if (null === (t2 = (function(e3) {
              for (var t3 in h) if (Object.prototype.hasOwnProperty.call(h, t3) && h[t3].magic === e3) return h[t3];
              return null;
            })(this.compressionMethod))) throw new Error("Corrupted zip : compression " + s.pretty(this.compressionMethod) + " unknown (inner file : " + s.transformTo("string", this.fileName) + ")");
            this.decompressed = new i(this.compressedSize, this.uncompressedSize, this.crc32, t2, e2.readData(this.compressedSize));
          }, readCentralPart: function(e2) {
            this.versionMadeBy = e2.readInt(2), e2.skip(2), this.bitFlag = e2.readInt(2), this.compressionMethod = e2.readString(2), this.date = e2.readDate(), this.crc32 = e2.readInt(4), this.compressedSize = e2.readInt(4), this.uncompressedSize = e2.readInt(4);
            var t2 = e2.readInt(2);
            if (this.extraFieldsLength = e2.readInt(2), this.fileCommentLength = e2.readInt(2), this.diskNumberStart = e2.readInt(2), this.internalFileAttributes = e2.readInt(2), this.externalFileAttributes = e2.readInt(4), this.localHeaderOffset = e2.readInt(4), this.isEncrypted()) throw new Error("Encrypted zip are not supported");
            e2.skip(t2), this.readExtraFields(e2), this.parseZIP64ExtraField(e2), this.fileComment = e2.readData(this.fileCommentLength);
          }, processAttributes: function() {
            this.unixPermissions = null, this.dosPermissions = null;
            var e2 = this.versionMadeBy >> 8;
            this.dir = !!(16 & this.externalFileAttributes), 0 == e2 && (this.dosPermissions = 63 & this.externalFileAttributes), 3 == e2 && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || "/" !== this.fileNameStr.slice(-1) || (this.dir = true);
          }, parseZIP64ExtraField: function() {
            if (this.extraFields[1]) {
              var e2 = n(this.extraFields[1].value);
              this.uncompressedSize === s.MAX_VALUE_32BITS && (this.uncompressedSize = e2.readInt(8)), this.compressedSize === s.MAX_VALUE_32BITS && (this.compressedSize = e2.readInt(8)), this.localHeaderOffset === s.MAX_VALUE_32BITS && (this.localHeaderOffset = e2.readInt(8)), this.diskNumberStart === s.MAX_VALUE_32BITS && (this.diskNumberStart = e2.readInt(4));
            }
          }, readExtraFields: function(e2) {
            var t2, r2, n2, i2 = e2.index + this.extraFieldsLength;
            for (this.extraFields || (this.extraFields = {}); e2.index + 4 < i2; ) t2 = e2.readInt(2), r2 = e2.readInt(2), n2 = e2.readData(r2), this.extraFields[t2] = { id: t2, length: r2, value: n2 };
            e2.setIndex(i2);
          }, handleUTF8: function() {
            var e2 = u.uint8array ? "uint8array" : "array";
            if (this.useUTF8()) this.fileNameStr = o.utf8decode(this.fileName), this.fileCommentStr = o.utf8decode(this.fileComment);
            else {
              var t2 = this.findExtraFieldUnicodePath();
              if (null !== t2) this.fileNameStr = t2;
              else {
                var r2 = s.transformTo(e2, this.fileName);
                this.fileNameStr = this.loadOptions.decodeFileName(r2);
              }
              var n2 = this.findExtraFieldUnicodeComment();
              if (null !== n2) this.fileCommentStr = n2;
              else {
                var i2 = s.transformTo(e2, this.fileComment);
                this.fileCommentStr = this.loadOptions.decodeFileName(i2);
              }
            }
          }, findExtraFieldUnicodePath: function() {
            var e2 = this.extraFields[28789];
            if (e2) {
              var t2 = n(e2.value);
              return 1 !== t2.readInt(1) ? null : a(this.fileName) !== t2.readInt(4) ? null : o.utf8decode(t2.readData(e2.length - 5));
            }
            return null;
          }, findExtraFieldUnicodeComment: function() {
            var e2 = this.extraFields[25461];
            if (e2) {
              var t2 = n(e2.value);
              return 1 !== t2.readInt(1) ? null : a(this.fileComment) !== t2.readInt(4) ? null : o.utf8decode(t2.readData(e2.length - 5));
            }
            return null;
          } }, t.exports = l;
        }, { "./compressedObject": 2, "./compressions": 3, "./crc32": 4, "./reader/readerFor": 22, "./support": 30, "./utf8": 31, "./utils": 32 }], 35: [function(e, t, r) {
          "use strict";
          function n(e2, t2, r2) {
            this.name = e2, this.dir = r2.dir, this.date = r2.date, this.comment = r2.comment, this.unixPermissions = r2.unixPermissions, this.dosPermissions = r2.dosPermissions, this._data = t2, this._dataBinary = r2.binary, this.options = { compression: r2.compression, compressionOptions: r2.compressionOptions };
          }
          var s = e("./stream/StreamHelper"), i = e("./stream/DataWorker"), a = e("./utf8"), o = e("./compressedObject"), h = e("./stream/GenericWorker");
          n.prototype = { internalStream: function(e2) {
            var t2 = null, r2 = "string";
            try {
              if (!e2) throw new Error("No output type specified.");
              var n2 = "string" === (r2 = e2.toLowerCase()) || "text" === r2;
              "binarystring" !== r2 && "text" !== r2 || (r2 = "string"), t2 = this._decompressWorker();
              var i2 = !this._dataBinary;
              i2 && !n2 && (t2 = t2.pipe(new a.Utf8EncodeWorker())), !i2 && n2 && (t2 = t2.pipe(new a.Utf8DecodeWorker()));
            } catch (e3) {
              (t2 = new h("error")).error(e3);
            }
            return new s(t2, r2, "");
          }, async: function(e2, t2) {
            return this.internalStream(e2).accumulate(t2);
          }, nodeStream: function(e2, t2) {
            return this.internalStream(e2 || "nodebuffer").toNodejsStream(t2);
          }, _compressWorker: function(e2, t2) {
            if (this._data instanceof o && this._data.compression.magic === e2.magic) return this._data.getCompressedWorker();
            var r2 = this._decompressWorker();
            return this._dataBinary || (r2 = r2.pipe(new a.Utf8EncodeWorker())), o.createWorkerFrom(r2, e2, t2);
          }, _decompressWorker: function() {
            return this._data instanceof o ? this._data.getContentWorker() : this._data instanceof h ? this._data : new i(this._data);
          } };
          for (var u = ["asText", "asBinary", "asNodeBuffer", "asUint8Array", "asArrayBuffer"], l = function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          }, f = 0; f < u.length; f++) n.prototype[u[f]] = l;
          t.exports = n;
        }, { "./compressedObject": 2, "./stream/DataWorker": 27, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31 }], 36: [function(e, l, t) {
          (function(t2) {
            "use strict";
            var r, n, e2 = t2.MutationObserver || t2.WebKitMutationObserver;
            if (e2) {
              var i = 0, s = new e2(u), a = t2.document.createTextNode("");
              s.observe(a, { characterData: true }), r = function() {
                a.data = i = ++i % 2;
              };
            } else if (t2.setImmediate || void 0 === t2.MessageChannel) r = "document" in t2 && "onreadystatechange" in t2.document.createElement("script") ? function() {
              var e3 = t2.document.createElement("script");
              e3.onreadystatechange = function() {
                u(), e3.onreadystatechange = null, e3.parentNode.removeChild(e3), e3 = null;
              }, t2.document.documentElement.appendChild(e3);
            } : function() {
              setTimeout(u, 0);
            };
            else {
              var o = new t2.MessageChannel();
              o.port1.onmessage = u, r = function() {
                o.port2.postMessage(0);
              };
            }
            var h = [];
            function u() {
              var e3, t3;
              n = true;
              for (var r2 = h.length; r2; ) {
                for (t3 = h, h = [], e3 = -1; ++e3 < r2; ) t3[e3]();
                r2 = h.length;
              }
              n = false;
            }
            l.exports = function(e3) {
              1 !== h.push(e3) || n || r();
            };
          }).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
        }, {}], 37: [function(e, t, r) {
          "use strict";
          var i = e("immediate");
          function u() {
          }
          var l = {}, s = ["REJECTED"], a = ["FULFILLED"], n = ["PENDING"];
          function o(e2) {
            if ("function" != typeof e2) throw new TypeError("resolver must be a function");
            this.state = n, this.queue = [], this.outcome = void 0, e2 !== u && d(this, e2);
          }
          function h(e2, t2, r2) {
            this.promise = e2, "function" == typeof t2 && (this.onFulfilled = t2, this.callFulfilled = this.otherCallFulfilled), "function" == typeof r2 && (this.onRejected = r2, this.callRejected = this.otherCallRejected);
          }
          function f(t2, r2, n2) {
            i(function() {
              var e2;
              try {
                e2 = r2(n2);
              } catch (e3) {
                return l.reject(t2, e3);
              }
              e2 === t2 ? l.reject(t2, new TypeError("Cannot resolve promise with itself")) : l.resolve(t2, e2);
            });
          }
          function c(e2) {
            var t2 = e2 && e2.then;
            if (e2 && ("object" == typeof e2 || "function" == typeof e2) && "function" == typeof t2) return function() {
              t2.apply(e2, arguments);
            };
          }
          function d(t2, e2) {
            var r2 = false;
            function n2(e3) {
              r2 || (r2 = true, l.reject(t2, e3));
            }
            function i2(e3) {
              r2 || (r2 = true, l.resolve(t2, e3));
            }
            var s2 = p(function() {
              e2(i2, n2);
            });
            "error" === s2.status && n2(s2.value);
          }
          function p(e2, t2) {
            var r2 = {};
            try {
              r2.value = e2(t2), r2.status = "success";
            } catch (e3) {
              r2.status = "error", r2.value = e3;
            }
            return r2;
          }
          (t.exports = o).prototype.finally = function(t2) {
            if ("function" != typeof t2) return this;
            var r2 = this.constructor;
            return this.then(function(e2) {
              return r2.resolve(t2()).then(function() {
                return e2;
              });
            }, function(e2) {
              return r2.resolve(t2()).then(function() {
                throw e2;
              });
            });
          }, o.prototype.catch = function(e2) {
            return this.then(null, e2);
          }, o.prototype.then = function(e2, t2) {
            if ("function" != typeof e2 && this.state === a || "function" != typeof t2 && this.state === s) return this;
            var r2 = new this.constructor(u);
            this.state !== n ? f(r2, this.state === a ? e2 : t2, this.outcome) : this.queue.push(new h(r2, e2, t2));
            return r2;
          }, h.prototype.callFulfilled = function(e2) {
            l.resolve(this.promise, e2);
          }, h.prototype.otherCallFulfilled = function(e2) {
            f(this.promise, this.onFulfilled, e2);
          }, h.prototype.callRejected = function(e2) {
            l.reject(this.promise, e2);
          }, h.prototype.otherCallRejected = function(e2) {
            f(this.promise, this.onRejected, e2);
          }, l.resolve = function(e2, t2) {
            var r2 = p(c, t2);
            if ("error" === r2.status) return l.reject(e2, r2.value);
            var n2 = r2.value;
            if (n2) d(e2, n2);
            else {
              e2.state = a, e2.outcome = t2;
              for (var i2 = -1, s2 = e2.queue.length; ++i2 < s2; ) e2.queue[i2].callFulfilled(t2);
            }
            return e2;
          }, l.reject = function(e2, t2) {
            e2.state = s, e2.outcome = t2;
            for (var r2 = -1, n2 = e2.queue.length; ++r2 < n2; ) e2.queue[r2].callRejected(t2);
            return e2;
          }, o.resolve = function(e2) {
            if (e2 instanceof this) return e2;
            return l.resolve(new this(u), e2);
          }, o.reject = function(e2) {
            var t2 = new this(u);
            return l.reject(t2, e2);
          }, o.all = function(e2) {
            var r2 = this;
            if ("[object Array]" !== Object.prototype.toString.call(e2)) return this.reject(new TypeError("must be an array"));
            var n2 = e2.length, i2 = false;
            if (!n2) return this.resolve([]);
            var s2 = new Array(n2), a2 = 0, t2 = -1, o2 = new this(u);
            for (; ++t2 < n2; ) h2(e2[t2], t2);
            return o2;
            function h2(e3, t3) {
              r2.resolve(e3).then(function(e4) {
                s2[t3] = e4, ++a2 !== n2 || i2 || (i2 = true, l.resolve(o2, s2));
              }, function(e4) {
                i2 || (i2 = true, l.reject(o2, e4));
              });
            }
          }, o.race = function(e2) {
            var t2 = this;
            if ("[object Array]" !== Object.prototype.toString.call(e2)) return this.reject(new TypeError("must be an array"));
            var r2 = e2.length, n2 = false;
            if (!r2) return this.resolve([]);
            var i2 = -1, s2 = new this(u);
            for (; ++i2 < r2; ) a2 = e2[i2], t2.resolve(a2).then(function(e3) {
              n2 || (n2 = true, l.resolve(s2, e3));
            }, function(e3) {
              n2 || (n2 = true, l.reject(s2, e3));
            });
            var a2;
            return s2;
          };
        }, { immediate: 36 }], 38: [function(e, t, r) {
          "use strict";
          var n = {};
          (0, e("./lib/utils/common").assign)(n, e("./lib/deflate"), e("./lib/inflate"), e("./lib/zlib/constants")), t.exports = n;
        }, { "./lib/deflate": 39, "./lib/inflate": 40, "./lib/utils/common": 41, "./lib/zlib/constants": 44 }], 39: [function(e, t, r) {
          "use strict";
          var a = e("./zlib/deflate"), o = e("./utils/common"), h = e("./utils/strings"), i = e("./zlib/messages"), s = e("./zlib/zstream"), u = Object.prototype.toString, l = 0, f = -1, c = 0, d = 8;
          function p(e2) {
            if (!(this instanceof p)) return new p(e2);
            this.options = o.assign({ level: f, method: d, chunkSize: 16384, windowBits: 15, memLevel: 8, strategy: c, to: "" }, e2 || {});
            var t2 = this.options;
            t2.raw && 0 < t2.windowBits ? t2.windowBits = -t2.windowBits : t2.gzip && 0 < t2.windowBits && t2.windowBits < 16 && (t2.windowBits += 16), this.err = 0, this.msg = "", this.ended = false, this.chunks = [], this.strm = new s(), this.strm.avail_out = 0;
            var r2 = a.deflateInit2(this.strm, t2.level, t2.method, t2.windowBits, t2.memLevel, t2.strategy);
            if (r2 !== l) throw new Error(i[r2]);
            if (t2.header && a.deflateSetHeader(this.strm, t2.header), t2.dictionary) {
              var n2;
              if (n2 = "string" == typeof t2.dictionary ? h.string2buf(t2.dictionary) : "[object ArrayBuffer]" === u.call(t2.dictionary) ? new Uint8Array(t2.dictionary) : t2.dictionary, (r2 = a.deflateSetDictionary(this.strm, n2)) !== l) throw new Error(i[r2]);
              this._dict_set = true;
            }
          }
          function n(e2, t2) {
            var r2 = new p(t2);
            if (r2.push(e2, true), r2.err) throw r2.msg || i[r2.err];
            return r2.result;
          }
          p.prototype.push = function(e2, t2) {
            var r2, n2, i2 = this.strm, s2 = this.options.chunkSize;
            if (this.ended) return false;
            n2 = t2 === ~~t2 ? t2 : true === t2 ? 4 : 0, "string" == typeof e2 ? i2.input = h.string2buf(e2) : "[object ArrayBuffer]" === u.call(e2) ? i2.input = new Uint8Array(e2) : i2.input = e2, i2.next_in = 0, i2.avail_in = i2.input.length;
            do {
              if (0 === i2.avail_out && (i2.output = new o.Buf8(s2), i2.next_out = 0, i2.avail_out = s2), 1 !== (r2 = a.deflate(i2, n2)) && r2 !== l) return this.onEnd(r2), !(this.ended = true);
              0 !== i2.avail_out && (0 !== i2.avail_in || 4 !== n2 && 2 !== n2) || ("string" === this.options.to ? this.onData(h.buf2binstring(o.shrinkBuf(i2.output, i2.next_out))) : this.onData(o.shrinkBuf(i2.output, i2.next_out)));
            } while ((0 < i2.avail_in || 0 === i2.avail_out) && 1 !== r2);
            return 4 === n2 ? (r2 = a.deflateEnd(this.strm), this.onEnd(r2), this.ended = true, r2 === l) : 2 !== n2 || (this.onEnd(l), !(i2.avail_out = 0));
          }, p.prototype.onData = function(e2) {
            this.chunks.push(e2);
          }, p.prototype.onEnd = function(e2) {
            e2 === l && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = o.flattenChunks(this.chunks)), this.chunks = [], this.err = e2, this.msg = this.strm.msg;
          }, r.Deflate = p, r.deflate = n, r.deflateRaw = function(e2, t2) {
            return (t2 = t2 || {}).raw = true, n(e2, t2);
          }, r.gzip = function(e2, t2) {
            return (t2 = t2 || {}).gzip = true, n(e2, t2);
          };
        }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/deflate": 46, "./zlib/messages": 51, "./zlib/zstream": 53 }], 40: [function(e, t, r) {
          "use strict";
          var c = e("./zlib/inflate"), d = e("./utils/common"), p = e("./utils/strings"), m = e("./zlib/constants"), n = e("./zlib/messages"), i = e("./zlib/zstream"), s = e("./zlib/gzheader"), _ = Object.prototype.toString;
          function a(e2) {
            if (!(this instanceof a)) return new a(e2);
            this.options = d.assign({ chunkSize: 16384, windowBits: 0, to: "" }, e2 || {});
            var t2 = this.options;
            t2.raw && 0 <= t2.windowBits && t2.windowBits < 16 && (t2.windowBits = -t2.windowBits, 0 === t2.windowBits && (t2.windowBits = -15)), !(0 <= t2.windowBits && t2.windowBits < 16) || e2 && e2.windowBits || (t2.windowBits += 32), 15 < t2.windowBits && t2.windowBits < 48 && 0 == (15 & t2.windowBits) && (t2.windowBits |= 15), this.err = 0, this.msg = "", this.ended = false, this.chunks = [], this.strm = new i(), this.strm.avail_out = 0;
            var r2 = c.inflateInit2(this.strm, t2.windowBits);
            if (r2 !== m.Z_OK) throw new Error(n[r2]);
            this.header = new s(), c.inflateGetHeader(this.strm, this.header);
          }
          function o(e2, t2) {
            var r2 = new a(t2);
            if (r2.push(e2, true), r2.err) throw r2.msg || n[r2.err];
            return r2.result;
          }
          a.prototype.push = function(e2, t2) {
            var r2, n2, i2, s2, a2, o2, h = this.strm, u = this.options.chunkSize, l = this.options.dictionary, f = false;
            if (this.ended) return false;
            n2 = t2 === ~~t2 ? t2 : true === t2 ? m.Z_FINISH : m.Z_NO_FLUSH, "string" == typeof e2 ? h.input = p.binstring2buf(e2) : "[object ArrayBuffer]" === _.call(e2) ? h.input = new Uint8Array(e2) : h.input = e2, h.next_in = 0, h.avail_in = h.input.length;
            do {
              if (0 === h.avail_out && (h.output = new d.Buf8(u), h.next_out = 0, h.avail_out = u), (r2 = c.inflate(h, m.Z_NO_FLUSH)) === m.Z_NEED_DICT && l && (o2 = "string" == typeof l ? p.string2buf(l) : "[object ArrayBuffer]" === _.call(l) ? new Uint8Array(l) : l, r2 = c.inflateSetDictionary(this.strm, o2)), r2 === m.Z_BUF_ERROR && true === f && (r2 = m.Z_OK, f = false), r2 !== m.Z_STREAM_END && r2 !== m.Z_OK) return this.onEnd(r2), !(this.ended = true);
              h.next_out && (0 !== h.avail_out && r2 !== m.Z_STREAM_END && (0 !== h.avail_in || n2 !== m.Z_FINISH && n2 !== m.Z_SYNC_FLUSH) || ("string" === this.options.to ? (i2 = p.utf8border(h.output, h.next_out), s2 = h.next_out - i2, a2 = p.buf2string(h.output, i2), h.next_out = s2, h.avail_out = u - s2, s2 && d.arraySet(h.output, h.output, i2, s2, 0), this.onData(a2)) : this.onData(d.shrinkBuf(h.output, h.next_out)))), 0 === h.avail_in && 0 === h.avail_out && (f = true);
            } while ((0 < h.avail_in || 0 === h.avail_out) && r2 !== m.Z_STREAM_END);
            return r2 === m.Z_STREAM_END && (n2 = m.Z_FINISH), n2 === m.Z_FINISH ? (r2 = c.inflateEnd(this.strm), this.onEnd(r2), this.ended = true, r2 === m.Z_OK) : n2 !== m.Z_SYNC_FLUSH || (this.onEnd(m.Z_OK), !(h.avail_out = 0));
          }, a.prototype.onData = function(e2) {
            this.chunks.push(e2);
          }, a.prototype.onEnd = function(e2) {
            e2 === m.Z_OK && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = d.flattenChunks(this.chunks)), this.chunks = [], this.err = e2, this.msg = this.strm.msg;
          }, r.Inflate = a, r.inflate = o, r.inflateRaw = function(e2, t2) {
            return (t2 = t2 || {}).raw = true, o(e2, t2);
          }, r.ungzip = o;
        }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/constants": 44, "./zlib/gzheader": 47, "./zlib/inflate": 49, "./zlib/messages": 51, "./zlib/zstream": 53 }], 41: [function(e, t, r) {
          "use strict";
          var n = "undefined" != typeof Uint8Array && "undefined" != typeof Uint16Array && "undefined" != typeof Int32Array;
          r.assign = function(e2) {
            for (var t2 = Array.prototype.slice.call(arguments, 1); t2.length; ) {
              var r2 = t2.shift();
              if (r2) {
                if ("object" != typeof r2) throw new TypeError(r2 + "must be non-object");
                for (var n2 in r2) r2.hasOwnProperty(n2) && (e2[n2] = r2[n2]);
              }
            }
            return e2;
          }, r.shrinkBuf = function(e2, t2) {
            return e2.length === t2 ? e2 : e2.subarray ? e2.subarray(0, t2) : (e2.length = t2, e2);
          };
          var i = { arraySet: function(e2, t2, r2, n2, i2) {
            if (t2.subarray && e2.subarray) e2.set(t2.subarray(r2, r2 + n2), i2);
            else for (var s2 = 0; s2 < n2; s2++) e2[i2 + s2] = t2[r2 + s2];
          }, flattenChunks: function(e2) {
            var t2, r2, n2, i2, s2, a;
            for (t2 = n2 = 0, r2 = e2.length; t2 < r2; t2++) n2 += e2[t2].length;
            for (a = new Uint8Array(n2), t2 = i2 = 0, r2 = e2.length; t2 < r2; t2++) s2 = e2[t2], a.set(s2, i2), i2 += s2.length;
            return a;
          } }, s = { arraySet: function(e2, t2, r2, n2, i2) {
            for (var s2 = 0; s2 < n2; s2++) e2[i2 + s2] = t2[r2 + s2];
          }, flattenChunks: function(e2) {
            return [].concat.apply([], e2);
          } };
          r.setTyped = function(e2) {
            e2 ? (r.Buf8 = Uint8Array, r.Buf16 = Uint16Array, r.Buf32 = Int32Array, r.assign(r, i)) : (r.Buf8 = Array, r.Buf16 = Array, r.Buf32 = Array, r.assign(r, s));
          }, r.setTyped(n);
        }, {}], 42: [function(e, t, r) {
          "use strict";
          var h = e("./common"), i = true, s = true;
          try {
            String.fromCharCode.apply(null, [0]);
          } catch (e2) {
            i = false;
          }
          try {
            String.fromCharCode.apply(null, new Uint8Array(1));
          } catch (e2) {
            s = false;
          }
          for (var u = new h.Buf8(256), n = 0; n < 256; n++) u[n] = 252 <= n ? 6 : 248 <= n ? 5 : 240 <= n ? 4 : 224 <= n ? 3 : 192 <= n ? 2 : 1;
          function l(e2, t2) {
            if (t2 < 65537 && (e2.subarray && s || !e2.subarray && i)) return String.fromCharCode.apply(null, h.shrinkBuf(e2, t2));
            for (var r2 = "", n2 = 0; n2 < t2; n2++) r2 += String.fromCharCode(e2[n2]);
            return r2;
          }
          u[254] = u[254] = 1, r.string2buf = function(e2) {
            var t2, r2, n2, i2, s2, a = e2.length, o = 0;
            for (i2 = 0; i2 < a; i2++) 55296 == (64512 & (r2 = e2.charCodeAt(i2))) && i2 + 1 < a && 56320 == (64512 & (n2 = e2.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), o += r2 < 128 ? 1 : r2 < 2048 ? 2 : r2 < 65536 ? 3 : 4;
            for (t2 = new h.Buf8(o), i2 = s2 = 0; s2 < o; i2++) 55296 == (64512 & (r2 = e2.charCodeAt(i2))) && i2 + 1 < a && 56320 == (64512 & (n2 = e2.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), r2 < 128 ? t2[s2++] = r2 : (r2 < 2048 ? t2[s2++] = 192 | r2 >>> 6 : (r2 < 65536 ? t2[s2++] = 224 | r2 >>> 12 : (t2[s2++] = 240 | r2 >>> 18, t2[s2++] = 128 | r2 >>> 12 & 63), t2[s2++] = 128 | r2 >>> 6 & 63), t2[s2++] = 128 | 63 & r2);
            return t2;
          }, r.buf2binstring = function(e2) {
            return l(e2, e2.length);
          }, r.binstring2buf = function(e2) {
            for (var t2 = new h.Buf8(e2.length), r2 = 0, n2 = t2.length; r2 < n2; r2++) t2[r2] = e2.charCodeAt(r2);
            return t2;
          }, r.buf2string = function(e2, t2) {
            var r2, n2, i2, s2, a = t2 || e2.length, o = new Array(2 * a);
            for (r2 = n2 = 0; r2 < a; ) if ((i2 = e2[r2++]) < 128) o[n2++] = i2;
            else if (4 < (s2 = u[i2])) o[n2++] = 65533, r2 += s2 - 1;
            else {
              for (i2 &= 2 === s2 ? 31 : 3 === s2 ? 15 : 7; 1 < s2 && r2 < a; ) i2 = i2 << 6 | 63 & e2[r2++], s2--;
              1 < s2 ? o[n2++] = 65533 : i2 < 65536 ? o[n2++] = i2 : (i2 -= 65536, o[n2++] = 55296 | i2 >> 10 & 1023, o[n2++] = 56320 | 1023 & i2);
            }
            return l(o, n2);
          }, r.utf8border = function(e2, t2) {
            var r2;
            for ((t2 = t2 || e2.length) > e2.length && (t2 = e2.length), r2 = t2 - 1; 0 <= r2 && 128 == (192 & e2[r2]); ) r2--;
            return r2 < 0 ? t2 : 0 === r2 ? t2 : r2 + u[e2[r2]] > t2 ? r2 : t2;
          };
        }, { "./common": 41 }], 43: [function(e, t, r) {
          "use strict";
          t.exports = function(e2, t2, r2, n) {
            for (var i = 65535 & e2 | 0, s = e2 >>> 16 & 65535 | 0, a = 0; 0 !== r2; ) {
              for (r2 -= a = 2e3 < r2 ? 2e3 : r2; s = s + (i = i + t2[n++] | 0) | 0, --a; ) ;
              i %= 65521, s %= 65521;
            }
            return i | s << 16 | 0;
          };
        }, {}], 44: [function(e, t, r) {
          "use strict";
          t.exports = { Z_NO_FLUSH: 0, Z_PARTIAL_FLUSH: 1, Z_SYNC_FLUSH: 2, Z_FULL_FLUSH: 3, Z_FINISH: 4, Z_BLOCK: 5, Z_TREES: 6, Z_OK: 0, Z_STREAM_END: 1, Z_NEED_DICT: 2, Z_ERRNO: -1, Z_STREAM_ERROR: -2, Z_DATA_ERROR: -3, Z_BUF_ERROR: -5, Z_NO_COMPRESSION: 0, Z_BEST_SPEED: 1, Z_BEST_COMPRESSION: 9, Z_DEFAULT_COMPRESSION: -1, Z_FILTERED: 1, Z_HUFFMAN_ONLY: 2, Z_RLE: 3, Z_FIXED: 4, Z_DEFAULT_STRATEGY: 0, Z_BINARY: 0, Z_TEXT: 1, Z_UNKNOWN: 2, Z_DEFLATED: 8 };
        }, {}], 45: [function(e, t, r) {
          "use strict";
          var o = (function() {
            for (var e2, t2 = [], r2 = 0; r2 < 256; r2++) {
              e2 = r2;
              for (var n = 0; n < 8; n++) e2 = 1 & e2 ? 3988292384 ^ e2 >>> 1 : e2 >>> 1;
              t2[r2] = e2;
            }
            return t2;
          })();
          t.exports = function(e2, t2, r2, n) {
            var i = o, s = n + r2;
            e2 ^= -1;
            for (var a = n; a < s; a++) e2 = e2 >>> 8 ^ i[255 & (e2 ^ t2[a])];
            return -1 ^ e2;
          };
        }, {}], 46: [function(e, t, r) {
          "use strict";
          var h, c = e("../utils/common"), u = e("./trees"), d = e("./adler32"), p = e("./crc32"), n = e("./messages"), l = 0, f = 4, m = 0, _ = -2, g = -1, b = 4, i = 2, v = 8, y = 9, s = 286, a = 30, o = 19, w = 2 * s + 1, k = 15, x = 3, S = 258, z = S + x + 1, C = 42, E = 113, A = 1, I = 2, O = 3, B = 4;
          function R(e2, t2) {
            return e2.msg = n[t2], t2;
          }
          function T(e2) {
            return (e2 << 1) - (4 < e2 ? 9 : 0);
          }
          function D(e2) {
            for (var t2 = e2.length; 0 <= --t2; ) e2[t2] = 0;
          }
          function F(e2) {
            var t2 = e2.state, r2 = t2.pending;
            r2 > e2.avail_out && (r2 = e2.avail_out), 0 !== r2 && (c.arraySet(e2.output, t2.pending_buf, t2.pending_out, r2, e2.next_out), e2.next_out += r2, t2.pending_out += r2, e2.total_out += r2, e2.avail_out -= r2, t2.pending -= r2, 0 === t2.pending && (t2.pending_out = 0));
          }
          function N(e2, t2) {
            u._tr_flush_block(e2, 0 <= e2.block_start ? e2.block_start : -1, e2.strstart - e2.block_start, t2), e2.block_start = e2.strstart, F(e2.strm);
          }
          function U(e2, t2) {
            e2.pending_buf[e2.pending++] = t2;
          }
          function P(e2, t2) {
            e2.pending_buf[e2.pending++] = t2 >>> 8 & 255, e2.pending_buf[e2.pending++] = 255 & t2;
          }
          function L(e2, t2) {
            var r2, n2, i2 = e2.max_chain_length, s2 = e2.strstart, a2 = e2.prev_length, o2 = e2.nice_match, h2 = e2.strstart > e2.w_size - z ? e2.strstart - (e2.w_size - z) : 0, u2 = e2.window, l2 = e2.w_mask, f2 = e2.prev, c2 = e2.strstart + S, d2 = u2[s2 + a2 - 1], p2 = u2[s2 + a2];
            e2.prev_length >= e2.good_match && (i2 >>= 2), o2 > e2.lookahead && (o2 = e2.lookahead);
            do {
              if (u2[(r2 = t2) + a2] === p2 && u2[r2 + a2 - 1] === d2 && u2[r2] === u2[s2] && u2[++r2] === u2[s2 + 1]) {
                s2 += 2, r2++;
                do {
                } while (u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && s2 < c2);
                if (n2 = S - (c2 - s2), s2 = c2 - S, a2 < n2) {
                  if (e2.match_start = t2, o2 <= (a2 = n2)) break;
                  d2 = u2[s2 + a2 - 1], p2 = u2[s2 + a2];
                }
              }
            } while ((t2 = f2[t2 & l2]) > h2 && 0 != --i2);
            return a2 <= e2.lookahead ? a2 : e2.lookahead;
          }
          function j(e2) {
            var t2, r2, n2, i2, s2, a2, o2, h2, u2, l2, f2 = e2.w_size;
            do {
              if (i2 = e2.window_size - e2.lookahead - e2.strstart, e2.strstart >= f2 + (f2 - z)) {
                for (c.arraySet(e2.window, e2.window, f2, f2, 0), e2.match_start -= f2, e2.strstart -= f2, e2.block_start -= f2, t2 = r2 = e2.hash_size; n2 = e2.head[--t2], e2.head[t2] = f2 <= n2 ? n2 - f2 : 0, --r2; ) ;
                for (t2 = r2 = f2; n2 = e2.prev[--t2], e2.prev[t2] = f2 <= n2 ? n2 - f2 : 0, --r2; ) ;
                i2 += f2;
              }
              if (0 === e2.strm.avail_in) break;
              if (a2 = e2.strm, o2 = e2.window, h2 = e2.strstart + e2.lookahead, u2 = i2, l2 = void 0, l2 = a2.avail_in, u2 < l2 && (l2 = u2), r2 = 0 === l2 ? 0 : (a2.avail_in -= l2, c.arraySet(o2, a2.input, a2.next_in, l2, h2), 1 === a2.state.wrap ? a2.adler = d(a2.adler, o2, l2, h2) : 2 === a2.state.wrap && (a2.adler = p(a2.adler, o2, l2, h2)), a2.next_in += l2, a2.total_in += l2, l2), e2.lookahead += r2, e2.lookahead + e2.insert >= x) for (s2 = e2.strstart - e2.insert, e2.ins_h = e2.window[s2], e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[s2 + 1]) & e2.hash_mask; e2.insert && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[s2 + x - 1]) & e2.hash_mask, e2.prev[s2 & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = s2, s2++, e2.insert--, !(e2.lookahead + e2.insert < x)); ) ;
            } while (e2.lookahead < z && 0 !== e2.strm.avail_in);
          }
          function Z(e2, t2) {
            for (var r2, n2; ; ) {
              if (e2.lookahead < z) {
                if (j(e2), e2.lookahead < z && t2 === l) return A;
                if (0 === e2.lookahead) break;
              }
              if (r2 = 0, e2.lookahead >= x && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart), 0 !== r2 && e2.strstart - r2 <= e2.w_size - z && (e2.match_length = L(e2, r2)), e2.match_length >= x) if (n2 = u._tr_tally(e2, e2.strstart - e2.match_start, e2.match_length - x), e2.lookahead -= e2.match_length, e2.match_length <= e2.max_lazy_match && e2.lookahead >= x) {
                for (e2.match_length--; e2.strstart++, e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart, 0 != --e2.match_length; ) ;
                e2.strstart++;
              } else e2.strstart += e2.match_length, e2.match_length = 0, e2.ins_h = e2.window[e2.strstart], e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + 1]) & e2.hash_mask;
              else n2 = u._tr_tally(e2, 0, e2.window[e2.strstart]), e2.lookahead--, e2.strstart++;
              if (n2 && (N(e2, false), 0 === e2.strm.avail_out)) return A;
            }
            return e2.insert = e2.strstart < x - 1 ? e2.strstart : x - 1, t2 === f ? (N(e2, true), 0 === e2.strm.avail_out ? O : B) : e2.last_lit && (N(e2, false), 0 === e2.strm.avail_out) ? A : I;
          }
          function W(e2, t2) {
            for (var r2, n2, i2; ; ) {
              if (e2.lookahead < z) {
                if (j(e2), e2.lookahead < z && t2 === l) return A;
                if (0 === e2.lookahead) break;
              }
              if (r2 = 0, e2.lookahead >= x && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart), e2.prev_length = e2.match_length, e2.prev_match = e2.match_start, e2.match_length = x - 1, 0 !== r2 && e2.prev_length < e2.max_lazy_match && e2.strstart - r2 <= e2.w_size - z && (e2.match_length = L(e2, r2), e2.match_length <= 5 && (1 === e2.strategy || e2.match_length === x && 4096 < e2.strstart - e2.match_start) && (e2.match_length = x - 1)), e2.prev_length >= x && e2.match_length <= e2.prev_length) {
                for (i2 = e2.strstart + e2.lookahead - x, n2 = u._tr_tally(e2, e2.strstart - 1 - e2.prev_match, e2.prev_length - x), e2.lookahead -= e2.prev_length - 1, e2.prev_length -= 2; ++e2.strstart <= i2 && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart), 0 != --e2.prev_length; ) ;
                if (e2.match_available = 0, e2.match_length = x - 1, e2.strstart++, n2 && (N(e2, false), 0 === e2.strm.avail_out)) return A;
              } else if (e2.match_available) {
                if ((n2 = u._tr_tally(e2, 0, e2.window[e2.strstart - 1])) && N(e2, false), e2.strstart++, e2.lookahead--, 0 === e2.strm.avail_out) return A;
              } else e2.match_available = 1, e2.strstart++, e2.lookahead--;
            }
            return e2.match_available && (n2 = u._tr_tally(e2, 0, e2.window[e2.strstart - 1]), e2.match_available = 0), e2.insert = e2.strstart < x - 1 ? e2.strstart : x - 1, t2 === f ? (N(e2, true), 0 === e2.strm.avail_out ? O : B) : e2.last_lit && (N(e2, false), 0 === e2.strm.avail_out) ? A : I;
          }
          function M(e2, t2, r2, n2, i2) {
            this.good_length = e2, this.max_lazy = t2, this.nice_length = r2, this.max_chain = n2, this.func = i2;
          }
          function H() {
            this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = v, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new c.Buf16(2 * w), this.dyn_dtree = new c.Buf16(2 * (2 * a + 1)), this.bl_tree = new c.Buf16(2 * (2 * o + 1)), D(this.dyn_ltree), D(this.dyn_dtree), D(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new c.Buf16(k + 1), this.heap = new c.Buf16(2 * s + 1), D(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new c.Buf16(2 * s + 1), D(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
          }
          function G(e2) {
            var t2;
            return e2 && e2.state ? (e2.total_in = e2.total_out = 0, e2.data_type = i, (t2 = e2.state).pending = 0, t2.pending_out = 0, t2.wrap < 0 && (t2.wrap = -t2.wrap), t2.status = t2.wrap ? C : E, e2.adler = 2 === t2.wrap ? 0 : 1, t2.last_flush = l, u._tr_init(t2), m) : R(e2, _);
          }
          function K(e2) {
            var t2 = G(e2);
            return t2 === m && (function(e3) {
              e3.window_size = 2 * e3.w_size, D(e3.head), e3.max_lazy_match = h[e3.level].max_lazy, e3.good_match = h[e3.level].good_length, e3.nice_match = h[e3.level].nice_length, e3.max_chain_length = h[e3.level].max_chain, e3.strstart = 0, e3.block_start = 0, e3.lookahead = 0, e3.insert = 0, e3.match_length = e3.prev_length = x - 1, e3.match_available = 0, e3.ins_h = 0;
            })(e2.state), t2;
          }
          function Y(e2, t2, r2, n2, i2, s2) {
            if (!e2) return _;
            var a2 = 1;
            if (t2 === g && (t2 = 6), n2 < 0 ? (a2 = 0, n2 = -n2) : 15 < n2 && (a2 = 2, n2 -= 16), i2 < 1 || y < i2 || r2 !== v || n2 < 8 || 15 < n2 || t2 < 0 || 9 < t2 || s2 < 0 || b < s2) return R(e2, _);
            8 === n2 && (n2 = 9);
            var o2 = new H();
            return (e2.state = o2).strm = e2, o2.wrap = a2, o2.gzhead = null, o2.w_bits = n2, o2.w_size = 1 << o2.w_bits, o2.w_mask = o2.w_size - 1, o2.hash_bits = i2 + 7, o2.hash_size = 1 << o2.hash_bits, o2.hash_mask = o2.hash_size - 1, o2.hash_shift = ~~((o2.hash_bits + x - 1) / x), o2.window = new c.Buf8(2 * o2.w_size), o2.head = new c.Buf16(o2.hash_size), o2.prev = new c.Buf16(o2.w_size), o2.lit_bufsize = 1 << i2 + 6, o2.pending_buf_size = 4 * o2.lit_bufsize, o2.pending_buf = new c.Buf8(o2.pending_buf_size), o2.d_buf = 1 * o2.lit_bufsize, o2.l_buf = 3 * o2.lit_bufsize, o2.level = t2, o2.strategy = s2, o2.method = r2, K(e2);
          }
          h = [new M(0, 0, 0, 0, function(e2, t2) {
            var r2 = 65535;
            for (r2 > e2.pending_buf_size - 5 && (r2 = e2.pending_buf_size - 5); ; ) {
              if (e2.lookahead <= 1) {
                if (j(e2), 0 === e2.lookahead && t2 === l) return A;
                if (0 === e2.lookahead) break;
              }
              e2.strstart += e2.lookahead, e2.lookahead = 0;
              var n2 = e2.block_start + r2;
              if ((0 === e2.strstart || e2.strstart >= n2) && (e2.lookahead = e2.strstart - n2, e2.strstart = n2, N(e2, false), 0 === e2.strm.avail_out)) return A;
              if (e2.strstart - e2.block_start >= e2.w_size - z && (N(e2, false), 0 === e2.strm.avail_out)) return A;
            }
            return e2.insert = 0, t2 === f ? (N(e2, true), 0 === e2.strm.avail_out ? O : B) : (e2.strstart > e2.block_start && (N(e2, false), e2.strm.avail_out), A);
          }), new M(4, 4, 8, 4, Z), new M(4, 5, 16, 8, Z), new M(4, 6, 32, 32, Z), new M(4, 4, 16, 16, W), new M(8, 16, 32, 32, W), new M(8, 16, 128, 128, W), new M(8, 32, 128, 256, W), new M(32, 128, 258, 1024, W), new M(32, 258, 258, 4096, W)], r.deflateInit = function(e2, t2) {
            return Y(e2, t2, v, 15, 8, 0);
          }, r.deflateInit2 = Y, r.deflateReset = K, r.deflateResetKeep = G, r.deflateSetHeader = function(e2, t2) {
            return e2 && e2.state ? 2 !== e2.state.wrap ? _ : (e2.state.gzhead = t2, m) : _;
          }, r.deflate = function(e2, t2) {
            var r2, n2, i2, s2;
            if (!e2 || !e2.state || 5 < t2 || t2 < 0) return e2 ? R(e2, _) : _;
            if (n2 = e2.state, !e2.output || !e2.input && 0 !== e2.avail_in || 666 === n2.status && t2 !== f) return R(e2, 0 === e2.avail_out ? -5 : _);
            if (n2.strm = e2, r2 = n2.last_flush, n2.last_flush = t2, n2.status === C) if (2 === n2.wrap) e2.adler = 0, U(n2, 31), U(n2, 139), U(n2, 8), n2.gzhead ? (U(n2, (n2.gzhead.text ? 1 : 0) + (n2.gzhead.hcrc ? 2 : 0) + (n2.gzhead.extra ? 4 : 0) + (n2.gzhead.name ? 8 : 0) + (n2.gzhead.comment ? 16 : 0)), U(n2, 255 & n2.gzhead.time), U(n2, n2.gzhead.time >> 8 & 255), U(n2, n2.gzhead.time >> 16 & 255), U(n2, n2.gzhead.time >> 24 & 255), U(n2, 9 === n2.level ? 2 : 2 <= n2.strategy || n2.level < 2 ? 4 : 0), U(n2, 255 & n2.gzhead.os), n2.gzhead.extra && n2.gzhead.extra.length && (U(n2, 255 & n2.gzhead.extra.length), U(n2, n2.gzhead.extra.length >> 8 & 255)), n2.gzhead.hcrc && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending, 0)), n2.gzindex = 0, n2.status = 69) : (U(n2, 0), U(n2, 0), U(n2, 0), U(n2, 0), U(n2, 0), U(n2, 9 === n2.level ? 2 : 2 <= n2.strategy || n2.level < 2 ? 4 : 0), U(n2, 3), n2.status = E);
            else {
              var a2 = v + (n2.w_bits - 8 << 4) << 8;
              a2 |= (2 <= n2.strategy || n2.level < 2 ? 0 : n2.level < 6 ? 1 : 6 === n2.level ? 2 : 3) << 6, 0 !== n2.strstart && (a2 |= 32), a2 += 31 - a2 % 31, n2.status = E, P(n2, a2), 0 !== n2.strstart && (P(n2, e2.adler >>> 16), P(n2, 65535 & e2.adler)), e2.adler = 1;
            }
            if (69 === n2.status) if (n2.gzhead.extra) {
              for (i2 = n2.pending; n2.gzindex < (65535 & n2.gzhead.extra.length) && (n2.pending !== n2.pending_buf_size || (n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), F(e2), i2 = n2.pending, n2.pending !== n2.pending_buf_size)); ) U(n2, 255 & n2.gzhead.extra[n2.gzindex]), n2.gzindex++;
              n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), n2.gzindex === n2.gzhead.extra.length && (n2.gzindex = 0, n2.status = 73);
            } else n2.status = 73;
            if (73 === n2.status) if (n2.gzhead.name) {
              i2 = n2.pending;
              do {
                if (n2.pending === n2.pending_buf_size && (n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), F(e2), i2 = n2.pending, n2.pending === n2.pending_buf_size)) {
                  s2 = 1;
                  break;
                }
                s2 = n2.gzindex < n2.gzhead.name.length ? 255 & n2.gzhead.name.charCodeAt(n2.gzindex++) : 0, U(n2, s2);
              } while (0 !== s2);
              n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), 0 === s2 && (n2.gzindex = 0, n2.status = 91);
            } else n2.status = 91;
            if (91 === n2.status) if (n2.gzhead.comment) {
              i2 = n2.pending;
              do {
                if (n2.pending === n2.pending_buf_size && (n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), F(e2), i2 = n2.pending, n2.pending === n2.pending_buf_size)) {
                  s2 = 1;
                  break;
                }
                s2 = n2.gzindex < n2.gzhead.comment.length ? 255 & n2.gzhead.comment.charCodeAt(n2.gzindex++) : 0, U(n2, s2);
              } while (0 !== s2);
              n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), 0 === s2 && (n2.status = 103);
            } else n2.status = 103;
            if (103 === n2.status && (n2.gzhead.hcrc ? (n2.pending + 2 > n2.pending_buf_size && F(e2), n2.pending + 2 <= n2.pending_buf_size && (U(n2, 255 & e2.adler), U(n2, e2.adler >> 8 & 255), e2.adler = 0, n2.status = E)) : n2.status = E), 0 !== n2.pending) {
              if (F(e2), 0 === e2.avail_out) return n2.last_flush = -1, m;
            } else if (0 === e2.avail_in && T(t2) <= T(r2) && t2 !== f) return R(e2, -5);
            if (666 === n2.status && 0 !== e2.avail_in) return R(e2, -5);
            if (0 !== e2.avail_in || 0 !== n2.lookahead || t2 !== l && 666 !== n2.status) {
              var o2 = 2 === n2.strategy ? (function(e3, t3) {
                for (var r3; ; ) {
                  if (0 === e3.lookahead && (j(e3), 0 === e3.lookahead)) {
                    if (t3 === l) return A;
                    break;
                  }
                  if (e3.match_length = 0, r3 = u._tr_tally(e3, 0, e3.window[e3.strstart]), e3.lookahead--, e3.strstart++, r3 && (N(e3, false), 0 === e3.strm.avail_out)) return A;
                }
                return e3.insert = 0, t3 === f ? (N(e3, true), 0 === e3.strm.avail_out ? O : B) : e3.last_lit && (N(e3, false), 0 === e3.strm.avail_out) ? A : I;
              })(n2, t2) : 3 === n2.strategy ? (function(e3, t3) {
                for (var r3, n3, i3, s3, a3 = e3.window; ; ) {
                  if (e3.lookahead <= S) {
                    if (j(e3), e3.lookahead <= S && t3 === l) return A;
                    if (0 === e3.lookahead) break;
                  }
                  if (e3.match_length = 0, e3.lookahead >= x && 0 < e3.strstart && (n3 = a3[i3 = e3.strstart - 1]) === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3]) {
                    s3 = e3.strstart + S;
                    do {
                    } while (n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && i3 < s3);
                    e3.match_length = S - (s3 - i3), e3.match_length > e3.lookahead && (e3.match_length = e3.lookahead);
                  }
                  if (e3.match_length >= x ? (r3 = u._tr_tally(e3, 1, e3.match_length - x), e3.lookahead -= e3.match_length, e3.strstart += e3.match_length, e3.match_length = 0) : (r3 = u._tr_tally(e3, 0, e3.window[e3.strstart]), e3.lookahead--, e3.strstart++), r3 && (N(e3, false), 0 === e3.strm.avail_out)) return A;
                }
                return e3.insert = 0, t3 === f ? (N(e3, true), 0 === e3.strm.avail_out ? O : B) : e3.last_lit && (N(e3, false), 0 === e3.strm.avail_out) ? A : I;
              })(n2, t2) : h[n2.level].func(n2, t2);
              if (o2 !== O && o2 !== B || (n2.status = 666), o2 === A || o2 === O) return 0 === e2.avail_out && (n2.last_flush = -1), m;
              if (o2 === I && (1 === t2 ? u._tr_align(n2) : 5 !== t2 && (u._tr_stored_block(n2, 0, 0, false), 3 === t2 && (D(n2.head), 0 === n2.lookahead && (n2.strstart = 0, n2.block_start = 0, n2.insert = 0))), F(e2), 0 === e2.avail_out)) return n2.last_flush = -1, m;
            }
            return t2 !== f ? m : n2.wrap <= 0 ? 1 : (2 === n2.wrap ? (U(n2, 255 & e2.adler), U(n2, e2.adler >> 8 & 255), U(n2, e2.adler >> 16 & 255), U(n2, e2.adler >> 24 & 255), U(n2, 255 & e2.total_in), U(n2, e2.total_in >> 8 & 255), U(n2, e2.total_in >> 16 & 255), U(n2, e2.total_in >> 24 & 255)) : (P(n2, e2.adler >>> 16), P(n2, 65535 & e2.adler)), F(e2), 0 < n2.wrap && (n2.wrap = -n2.wrap), 0 !== n2.pending ? m : 1);
          }, r.deflateEnd = function(e2) {
            var t2;
            return e2 && e2.state ? (t2 = e2.state.status) !== C && 69 !== t2 && 73 !== t2 && 91 !== t2 && 103 !== t2 && t2 !== E && 666 !== t2 ? R(e2, _) : (e2.state = null, t2 === E ? R(e2, -3) : m) : _;
          }, r.deflateSetDictionary = function(e2, t2) {
            var r2, n2, i2, s2, a2, o2, h2, u2, l2 = t2.length;
            if (!e2 || !e2.state) return _;
            if (2 === (s2 = (r2 = e2.state).wrap) || 1 === s2 && r2.status !== C || r2.lookahead) return _;
            for (1 === s2 && (e2.adler = d(e2.adler, t2, l2, 0)), r2.wrap = 0, l2 >= r2.w_size && (0 === s2 && (D(r2.head), r2.strstart = 0, r2.block_start = 0, r2.insert = 0), u2 = new c.Buf8(r2.w_size), c.arraySet(u2, t2, l2 - r2.w_size, r2.w_size, 0), t2 = u2, l2 = r2.w_size), a2 = e2.avail_in, o2 = e2.next_in, h2 = e2.input, e2.avail_in = l2, e2.next_in = 0, e2.input = t2, j(r2); r2.lookahead >= x; ) {
              for (n2 = r2.strstart, i2 = r2.lookahead - (x - 1); r2.ins_h = (r2.ins_h << r2.hash_shift ^ r2.window[n2 + x - 1]) & r2.hash_mask, r2.prev[n2 & r2.w_mask] = r2.head[r2.ins_h], r2.head[r2.ins_h] = n2, n2++, --i2; ) ;
              r2.strstart = n2, r2.lookahead = x - 1, j(r2);
            }
            return r2.strstart += r2.lookahead, r2.block_start = r2.strstart, r2.insert = r2.lookahead, r2.lookahead = 0, r2.match_length = r2.prev_length = x - 1, r2.match_available = 0, e2.next_in = o2, e2.input = h2, e2.avail_in = a2, r2.wrap = s2, m;
          }, r.deflateInfo = "pako deflate (from Nodeca project)";
        }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./messages": 51, "./trees": 52 }], 47: [function(e, t, r) {
          "use strict";
          t.exports = function() {
            this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = false;
          };
        }, {}], 48: [function(e, t, r) {
          "use strict";
          t.exports = function(e2, t2) {
            var r2, n, i, s, a, o, h, u, l, f, c, d, p, m, _, g, b, v, y, w, k, x, S, z, C;
            r2 = e2.state, n = e2.next_in, z = e2.input, i = n + (e2.avail_in - 5), s = e2.next_out, C = e2.output, a = s - (t2 - e2.avail_out), o = s + (e2.avail_out - 257), h = r2.dmax, u = r2.wsize, l = r2.whave, f = r2.wnext, c = r2.window, d = r2.hold, p = r2.bits, m = r2.lencode, _ = r2.distcode, g = (1 << r2.lenbits) - 1, b = (1 << r2.distbits) - 1;
            e: do {
              p < 15 && (d += z[n++] << p, p += 8, d += z[n++] << p, p += 8), v = m[d & g];
              t: for (; ; ) {
                if (d >>>= y = v >>> 24, p -= y, 0 === (y = v >>> 16 & 255)) C[s++] = 65535 & v;
                else {
                  if (!(16 & y)) {
                    if (0 == (64 & y)) {
                      v = m[(65535 & v) + (d & (1 << y) - 1)];
                      continue t;
                    }
                    if (32 & y) {
                      r2.mode = 12;
                      break e;
                    }
                    e2.msg = "invalid literal/length code", r2.mode = 30;
                    break e;
                  }
                  w = 65535 & v, (y &= 15) && (p < y && (d += z[n++] << p, p += 8), w += d & (1 << y) - 1, d >>>= y, p -= y), p < 15 && (d += z[n++] << p, p += 8, d += z[n++] << p, p += 8), v = _[d & b];
                  r: for (; ; ) {
                    if (d >>>= y = v >>> 24, p -= y, !(16 & (y = v >>> 16 & 255))) {
                      if (0 == (64 & y)) {
                        v = _[(65535 & v) + (d & (1 << y) - 1)];
                        continue r;
                      }
                      e2.msg = "invalid distance code", r2.mode = 30;
                      break e;
                    }
                    if (k = 65535 & v, p < (y &= 15) && (d += z[n++] << p, (p += 8) < y && (d += z[n++] << p, p += 8)), h < (k += d & (1 << y) - 1)) {
                      e2.msg = "invalid distance too far back", r2.mode = 30;
                      break e;
                    }
                    if (d >>>= y, p -= y, (y = s - a) < k) {
                      if (l < (y = k - y) && r2.sane) {
                        e2.msg = "invalid distance too far back", r2.mode = 30;
                        break e;
                      }
                      if (S = c, (x = 0) === f) {
                        if (x += u - y, y < w) {
                          for (w -= y; C[s++] = c[x++], --y; ) ;
                          x = s - k, S = C;
                        }
                      } else if (f < y) {
                        if (x += u + f - y, (y -= f) < w) {
                          for (w -= y; C[s++] = c[x++], --y; ) ;
                          if (x = 0, f < w) {
                            for (w -= y = f; C[s++] = c[x++], --y; ) ;
                            x = s - k, S = C;
                          }
                        }
                      } else if (x += f - y, y < w) {
                        for (w -= y; C[s++] = c[x++], --y; ) ;
                        x = s - k, S = C;
                      }
                      for (; 2 < w; ) C[s++] = S[x++], C[s++] = S[x++], C[s++] = S[x++], w -= 3;
                      w && (C[s++] = S[x++], 1 < w && (C[s++] = S[x++]));
                    } else {
                      for (x = s - k; C[s++] = C[x++], C[s++] = C[x++], C[s++] = C[x++], 2 < (w -= 3); ) ;
                      w && (C[s++] = C[x++], 1 < w && (C[s++] = C[x++]));
                    }
                    break;
                  }
                }
                break;
              }
            } while (n < i && s < o);
            n -= w = p >> 3, d &= (1 << (p -= w << 3)) - 1, e2.next_in = n, e2.next_out = s, e2.avail_in = n < i ? i - n + 5 : 5 - (n - i), e2.avail_out = s < o ? o - s + 257 : 257 - (s - o), r2.hold = d, r2.bits = p;
          };
        }, {}], 49: [function(e, t, r) {
          "use strict";
          var I = e("../utils/common"), O = e("./adler32"), B = e("./crc32"), R = e("./inffast"), T = e("./inftrees"), D = 1, F = 2, N = 0, U = -2, P = 1, n = 852, i = 592;
          function L(e2) {
            return (e2 >>> 24 & 255) + (e2 >>> 8 & 65280) + ((65280 & e2) << 8) + ((255 & e2) << 24);
          }
          function s() {
            this.mode = 0, this.last = false, this.wrap = 0, this.havedict = false, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new I.Buf16(320), this.work = new I.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
          }
          function a(e2) {
            var t2;
            return e2 && e2.state ? (t2 = e2.state, e2.total_in = e2.total_out = t2.total = 0, e2.msg = "", t2.wrap && (e2.adler = 1 & t2.wrap), t2.mode = P, t2.last = 0, t2.havedict = 0, t2.dmax = 32768, t2.head = null, t2.hold = 0, t2.bits = 0, t2.lencode = t2.lendyn = new I.Buf32(n), t2.distcode = t2.distdyn = new I.Buf32(i), t2.sane = 1, t2.back = -1, N) : U;
          }
          function o(e2) {
            var t2;
            return e2 && e2.state ? ((t2 = e2.state).wsize = 0, t2.whave = 0, t2.wnext = 0, a(e2)) : U;
          }
          function h(e2, t2) {
            var r2, n2;
            return e2 && e2.state ? (n2 = e2.state, t2 < 0 ? (r2 = 0, t2 = -t2) : (r2 = 1 + (t2 >> 4), t2 < 48 && (t2 &= 15)), t2 && (t2 < 8 || 15 < t2) ? U : (null !== n2.window && n2.wbits !== t2 && (n2.window = null), n2.wrap = r2, n2.wbits = t2, o(e2))) : U;
          }
          function u(e2, t2) {
            var r2, n2;
            return e2 ? (n2 = new s(), (e2.state = n2).window = null, (r2 = h(e2, t2)) !== N && (e2.state = null), r2) : U;
          }
          var l, f, c = true;
          function j(e2) {
            if (c) {
              var t2;
              for (l = new I.Buf32(512), f = new I.Buf32(32), t2 = 0; t2 < 144; ) e2.lens[t2++] = 8;
              for (; t2 < 256; ) e2.lens[t2++] = 9;
              for (; t2 < 280; ) e2.lens[t2++] = 7;
              for (; t2 < 288; ) e2.lens[t2++] = 8;
              for (T(D, e2.lens, 0, 288, l, 0, e2.work, { bits: 9 }), t2 = 0; t2 < 32; ) e2.lens[t2++] = 5;
              T(F, e2.lens, 0, 32, f, 0, e2.work, { bits: 5 }), c = false;
            }
            e2.lencode = l, e2.lenbits = 9, e2.distcode = f, e2.distbits = 5;
          }
          function Z(e2, t2, r2, n2) {
            var i2, s2 = e2.state;
            return null === s2.window && (s2.wsize = 1 << s2.wbits, s2.wnext = 0, s2.whave = 0, s2.window = new I.Buf8(s2.wsize)), n2 >= s2.wsize ? (I.arraySet(s2.window, t2, r2 - s2.wsize, s2.wsize, 0), s2.wnext = 0, s2.whave = s2.wsize) : (n2 < (i2 = s2.wsize - s2.wnext) && (i2 = n2), I.arraySet(s2.window, t2, r2 - n2, i2, s2.wnext), (n2 -= i2) ? (I.arraySet(s2.window, t2, r2 - n2, n2, 0), s2.wnext = n2, s2.whave = s2.wsize) : (s2.wnext += i2, s2.wnext === s2.wsize && (s2.wnext = 0), s2.whave < s2.wsize && (s2.whave += i2))), 0;
          }
          r.inflateReset = o, r.inflateReset2 = h, r.inflateResetKeep = a, r.inflateInit = function(e2) {
            return u(e2, 15);
          }, r.inflateInit2 = u, r.inflate = function(e2, t2) {
            var r2, n2, i2, s2, a2, o2, h2, u2, l2, f2, c2, d, p, m, _, g, b, v, y, w, k, x, S, z, C = 0, E = new I.Buf8(4), A = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
            if (!e2 || !e2.state || !e2.output || !e2.input && 0 !== e2.avail_in) return U;
            12 === (r2 = e2.state).mode && (r2.mode = 13), a2 = e2.next_out, i2 = e2.output, h2 = e2.avail_out, s2 = e2.next_in, n2 = e2.input, o2 = e2.avail_in, u2 = r2.hold, l2 = r2.bits, f2 = o2, c2 = h2, x = N;
            e: for (; ; ) switch (r2.mode) {
              case P:
                if (0 === r2.wrap) {
                  r2.mode = 13;
                  break;
                }
                for (; l2 < 16; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                if (2 & r2.wrap && 35615 === u2) {
                  E[r2.check = 0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0), l2 = u2 = 0, r2.mode = 2;
                  break;
                }
                if (r2.flags = 0, r2.head && (r2.head.done = false), !(1 & r2.wrap) || (((255 & u2) << 8) + (u2 >> 8)) % 31) {
                  e2.msg = "incorrect header check", r2.mode = 30;
                  break;
                }
                if (8 != (15 & u2)) {
                  e2.msg = "unknown compression method", r2.mode = 30;
                  break;
                }
                if (l2 -= 4, k = 8 + (15 & (u2 >>>= 4)), 0 === r2.wbits) r2.wbits = k;
                else if (k > r2.wbits) {
                  e2.msg = "invalid window size", r2.mode = 30;
                  break;
                }
                r2.dmax = 1 << k, e2.adler = r2.check = 1, r2.mode = 512 & u2 ? 10 : 12, l2 = u2 = 0;
                break;
              case 2:
                for (; l2 < 16; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                if (r2.flags = u2, 8 != (255 & r2.flags)) {
                  e2.msg = "unknown compression method", r2.mode = 30;
                  break;
                }
                if (57344 & r2.flags) {
                  e2.msg = "unknown header flags set", r2.mode = 30;
                  break;
                }
                r2.head && (r2.head.text = u2 >> 8 & 1), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0)), l2 = u2 = 0, r2.mode = 3;
              case 3:
                for (; l2 < 32; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                r2.head && (r2.head.time = u2), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, E[2] = u2 >>> 16 & 255, E[3] = u2 >>> 24 & 255, r2.check = B(r2.check, E, 4, 0)), l2 = u2 = 0, r2.mode = 4;
              case 4:
                for (; l2 < 16; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                r2.head && (r2.head.xflags = 255 & u2, r2.head.os = u2 >> 8), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0)), l2 = u2 = 0, r2.mode = 5;
              case 5:
                if (1024 & r2.flags) {
                  for (; l2 < 16; ) {
                    if (0 === o2) break e;
                    o2--, u2 += n2[s2++] << l2, l2 += 8;
                  }
                  r2.length = u2, r2.head && (r2.head.extra_len = u2), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0)), l2 = u2 = 0;
                } else r2.head && (r2.head.extra = null);
                r2.mode = 6;
              case 6:
                if (1024 & r2.flags && (o2 < (d = r2.length) && (d = o2), d && (r2.head && (k = r2.head.extra_len - r2.length, r2.head.extra || (r2.head.extra = new Array(r2.head.extra_len)), I.arraySet(r2.head.extra, n2, s2, d, k)), 512 & r2.flags && (r2.check = B(r2.check, n2, d, s2)), o2 -= d, s2 += d, r2.length -= d), r2.length)) break e;
                r2.length = 0, r2.mode = 7;
              case 7:
                if (2048 & r2.flags) {
                  if (0 === o2) break e;
                  for (d = 0; k = n2[s2 + d++], r2.head && k && r2.length < 65536 && (r2.head.name += String.fromCharCode(k)), k && d < o2; ) ;
                  if (512 & r2.flags && (r2.check = B(r2.check, n2, d, s2)), o2 -= d, s2 += d, k) break e;
                } else r2.head && (r2.head.name = null);
                r2.length = 0, r2.mode = 8;
              case 8:
                if (4096 & r2.flags) {
                  if (0 === o2) break e;
                  for (d = 0; k = n2[s2 + d++], r2.head && k && r2.length < 65536 && (r2.head.comment += String.fromCharCode(k)), k && d < o2; ) ;
                  if (512 & r2.flags && (r2.check = B(r2.check, n2, d, s2)), o2 -= d, s2 += d, k) break e;
                } else r2.head && (r2.head.comment = null);
                r2.mode = 9;
              case 9:
                if (512 & r2.flags) {
                  for (; l2 < 16; ) {
                    if (0 === o2) break e;
                    o2--, u2 += n2[s2++] << l2, l2 += 8;
                  }
                  if (u2 !== (65535 & r2.check)) {
                    e2.msg = "header crc mismatch", r2.mode = 30;
                    break;
                  }
                  l2 = u2 = 0;
                }
                r2.head && (r2.head.hcrc = r2.flags >> 9 & 1, r2.head.done = true), e2.adler = r2.check = 0, r2.mode = 12;
                break;
              case 10:
                for (; l2 < 32; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                e2.adler = r2.check = L(u2), l2 = u2 = 0, r2.mode = 11;
              case 11:
                if (0 === r2.havedict) return e2.next_out = a2, e2.avail_out = h2, e2.next_in = s2, e2.avail_in = o2, r2.hold = u2, r2.bits = l2, 2;
                e2.adler = r2.check = 1, r2.mode = 12;
              case 12:
                if (5 === t2 || 6 === t2) break e;
              case 13:
                if (r2.last) {
                  u2 >>>= 7 & l2, l2 -= 7 & l2, r2.mode = 27;
                  break;
                }
                for (; l2 < 3; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                switch (r2.last = 1 & u2, l2 -= 1, 3 & (u2 >>>= 1)) {
                  case 0:
                    r2.mode = 14;
                    break;
                  case 1:
                    if (j(r2), r2.mode = 20, 6 !== t2) break;
                    u2 >>>= 2, l2 -= 2;
                    break e;
                  case 2:
                    r2.mode = 17;
                    break;
                  case 3:
                    e2.msg = "invalid block type", r2.mode = 30;
                }
                u2 >>>= 2, l2 -= 2;
                break;
              case 14:
                for (u2 >>>= 7 & l2, l2 -= 7 & l2; l2 < 32; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                if ((65535 & u2) != (u2 >>> 16 ^ 65535)) {
                  e2.msg = "invalid stored block lengths", r2.mode = 30;
                  break;
                }
                if (r2.length = 65535 & u2, l2 = u2 = 0, r2.mode = 15, 6 === t2) break e;
              case 15:
                r2.mode = 16;
              case 16:
                if (d = r2.length) {
                  if (o2 < d && (d = o2), h2 < d && (d = h2), 0 === d) break e;
                  I.arraySet(i2, n2, s2, d, a2), o2 -= d, s2 += d, h2 -= d, a2 += d, r2.length -= d;
                  break;
                }
                r2.mode = 12;
                break;
              case 17:
                for (; l2 < 14; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                if (r2.nlen = 257 + (31 & u2), u2 >>>= 5, l2 -= 5, r2.ndist = 1 + (31 & u2), u2 >>>= 5, l2 -= 5, r2.ncode = 4 + (15 & u2), u2 >>>= 4, l2 -= 4, 286 < r2.nlen || 30 < r2.ndist) {
                  e2.msg = "too many length or distance symbols", r2.mode = 30;
                  break;
                }
                r2.have = 0, r2.mode = 18;
              case 18:
                for (; r2.have < r2.ncode; ) {
                  for (; l2 < 3; ) {
                    if (0 === o2) break e;
                    o2--, u2 += n2[s2++] << l2, l2 += 8;
                  }
                  r2.lens[A[r2.have++]] = 7 & u2, u2 >>>= 3, l2 -= 3;
                }
                for (; r2.have < 19; ) r2.lens[A[r2.have++]] = 0;
                if (r2.lencode = r2.lendyn, r2.lenbits = 7, S = { bits: r2.lenbits }, x = T(0, r2.lens, 0, 19, r2.lencode, 0, r2.work, S), r2.lenbits = S.bits, x) {
                  e2.msg = "invalid code lengths set", r2.mode = 30;
                  break;
                }
                r2.have = 0, r2.mode = 19;
              case 19:
                for (; r2.have < r2.nlen + r2.ndist; ) {
                  for (; g = (C = r2.lencode[u2 & (1 << r2.lenbits) - 1]) >>> 16 & 255, b = 65535 & C, !((_ = C >>> 24) <= l2); ) {
                    if (0 === o2) break e;
                    o2--, u2 += n2[s2++] << l2, l2 += 8;
                  }
                  if (b < 16) u2 >>>= _, l2 -= _, r2.lens[r2.have++] = b;
                  else {
                    if (16 === b) {
                      for (z = _ + 2; l2 < z; ) {
                        if (0 === o2) break e;
                        o2--, u2 += n2[s2++] << l2, l2 += 8;
                      }
                      if (u2 >>>= _, l2 -= _, 0 === r2.have) {
                        e2.msg = "invalid bit length repeat", r2.mode = 30;
                        break;
                      }
                      k = r2.lens[r2.have - 1], d = 3 + (3 & u2), u2 >>>= 2, l2 -= 2;
                    } else if (17 === b) {
                      for (z = _ + 3; l2 < z; ) {
                        if (0 === o2) break e;
                        o2--, u2 += n2[s2++] << l2, l2 += 8;
                      }
                      l2 -= _, k = 0, d = 3 + (7 & (u2 >>>= _)), u2 >>>= 3, l2 -= 3;
                    } else {
                      for (z = _ + 7; l2 < z; ) {
                        if (0 === o2) break e;
                        o2--, u2 += n2[s2++] << l2, l2 += 8;
                      }
                      l2 -= _, k = 0, d = 11 + (127 & (u2 >>>= _)), u2 >>>= 7, l2 -= 7;
                    }
                    if (r2.have + d > r2.nlen + r2.ndist) {
                      e2.msg = "invalid bit length repeat", r2.mode = 30;
                      break;
                    }
                    for (; d--; ) r2.lens[r2.have++] = k;
                  }
                }
                if (30 === r2.mode) break;
                if (0 === r2.lens[256]) {
                  e2.msg = "invalid code -- missing end-of-block", r2.mode = 30;
                  break;
                }
                if (r2.lenbits = 9, S = { bits: r2.lenbits }, x = T(D, r2.lens, 0, r2.nlen, r2.lencode, 0, r2.work, S), r2.lenbits = S.bits, x) {
                  e2.msg = "invalid literal/lengths set", r2.mode = 30;
                  break;
                }
                if (r2.distbits = 6, r2.distcode = r2.distdyn, S = { bits: r2.distbits }, x = T(F, r2.lens, r2.nlen, r2.ndist, r2.distcode, 0, r2.work, S), r2.distbits = S.bits, x) {
                  e2.msg = "invalid distances set", r2.mode = 30;
                  break;
                }
                if (r2.mode = 20, 6 === t2) break e;
              case 20:
                r2.mode = 21;
              case 21:
                if (6 <= o2 && 258 <= h2) {
                  e2.next_out = a2, e2.avail_out = h2, e2.next_in = s2, e2.avail_in = o2, r2.hold = u2, r2.bits = l2, R(e2, c2), a2 = e2.next_out, i2 = e2.output, h2 = e2.avail_out, s2 = e2.next_in, n2 = e2.input, o2 = e2.avail_in, u2 = r2.hold, l2 = r2.bits, 12 === r2.mode && (r2.back = -1);
                  break;
                }
                for (r2.back = 0; g = (C = r2.lencode[u2 & (1 << r2.lenbits) - 1]) >>> 16 & 255, b = 65535 & C, !((_ = C >>> 24) <= l2); ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                if (g && 0 == (240 & g)) {
                  for (v = _, y = g, w = b; g = (C = r2.lencode[w + ((u2 & (1 << v + y) - 1) >> v)]) >>> 16 & 255, b = 65535 & C, !(v + (_ = C >>> 24) <= l2); ) {
                    if (0 === o2) break e;
                    o2--, u2 += n2[s2++] << l2, l2 += 8;
                  }
                  u2 >>>= v, l2 -= v, r2.back += v;
                }
                if (u2 >>>= _, l2 -= _, r2.back += _, r2.length = b, 0 === g) {
                  r2.mode = 26;
                  break;
                }
                if (32 & g) {
                  r2.back = -1, r2.mode = 12;
                  break;
                }
                if (64 & g) {
                  e2.msg = "invalid literal/length code", r2.mode = 30;
                  break;
                }
                r2.extra = 15 & g, r2.mode = 22;
              case 22:
                if (r2.extra) {
                  for (z = r2.extra; l2 < z; ) {
                    if (0 === o2) break e;
                    o2--, u2 += n2[s2++] << l2, l2 += 8;
                  }
                  r2.length += u2 & (1 << r2.extra) - 1, u2 >>>= r2.extra, l2 -= r2.extra, r2.back += r2.extra;
                }
                r2.was = r2.length, r2.mode = 23;
              case 23:
                for (; g = (C = r2.distcode[u2 & (1 << r2.distbits) - 1]) >>> 16 & 255, b = 65535 & C, !((_ = C >>> 24) <= l2); ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                if (0 == (240 & g)) {
                  for (v = _, y = g, w = b; g = (C = r2.distcode[w + ((u2 & (1 << v + y) - 1) >> v)]) >>> 16 & 255, b = 65535 & C, !(v + (_ = C >>> 24) <= l2); ) {
                    if (0 === o2) break e;
                    o2--, u2 += n2[s2++] << l2, l2 += 8;
                  }
                  u2 >>>= v, l2 -= v, r2.back += v;
                }
                if (u2 >>>= _, l2 -= _, r2.back += _, 64 & g) {
                  e2.msg = "invalid distance code", r2.mode = 30;
                  break;
                }
                r2.offset = b, r2.extra = 15 & g, r2.mode = 24;
              case 24:
                if (r2.extra) {
                  for (z = r2.extra; l2 < z; ) {
                    if (0 === o2) break e;
                    o2--, u2 += n2[s2++] << l2, l2 += 8;
                  }
                  r2.offset += u2 & (1 << r2.extra) - 1, u2 >>>= r2.extra, l2 -= r2.extra, r2.back += r2.extra;
                }
                if (r2.offset > r2.dmax) {
                  e2.msg = "invalid distance too far back", r2.mode = 30;
                  break;
                }
                r2.mode = 25;
              case 25:
                if (0 === h2) break e;
                if (d = c2 - h2, r2.offset > d) {
                  if ((d = r2.offset - d) > r2.whave && r2.sane) {
                    e2.msg = "invalid distance too far back", r2.mode = 30;
                    break;
                  }
                  p = d > r2.wnext ? (d -= r2.wnext, r2.wsize - d) : r2.wnext - d, d > r2.length && (d = r2.length), m = r2.window;
                } else m = i2, p = a2 - r2.offset, d = r2.length;
                for (h2 < d && (d = h2), h2 -= d, r2.length -= d; i2[a2++] = m[p++], --d; ) ;
                0 === r2.length && (r2.mode = 21);
                break;
              case 26:
                if (0 === h2) break e;
                i2[a2++] = r2.length, h2--, r2.mode = 21;
                break;
              case 27:
                if (r2.wrap) {
                  for (; l2 < 32; ) {
                    if (0 === o2) break e;
                    o2--, u2 |= n2[s2++] << l2, l2 += 8;
                  }
                  if (c2 -= h2, e2.total_out += c2, r2.total += c2, c2 && (e2.adler = r2.check = r2.flags ? B(r2.check, i2, c2, a2 - c2) : O(r2.check, i2, c2, a2 - c2)), c2 = h2, (r2.flags ? u2 : L(u2)) !== r2.check) {
                    e2.msg = "incorrect data check", r2.mode = 30;
                    break;
                  }
                  l2 = u2 = 0;
                }
                r2.mode = 28;
              case 28:
                if (r2.wrap && r2.flags) {
                  for (; l2 < 32; ) {
                    if (0 === o2) break e;
                    o2--, u2 += n2[s2++] << l2, l2 += 8;
                  }
                  if (u2 !== (4294967295 & r2.total)) {
                    e2.msg = "incorrect length check", r2.mode = 30;
                    break;
                  }
                  l2 = u2 = 0;
                }
                r2.mode = 29;
              case 29:
                x = 1;
                break e;
              case 30:
                x = -3;
                break e;
              case 31:
                return -4;
              case 32:
              default:
                return U;
            }
            return e2.next_out = a2, e2.avail_out = h2, e2.next_in = s2, e2.avail_in = o2, r2.hold = u2, r2.bits = l2, (r2.wsize || c2 !== e2.avail_out && r2.mode < 30 && (r2.mode < 27 || 4 !== t2)) && Z(e2, e2.output, e2.next_out, c2 - e2.avail_out) ? (r2.mode = 31, -4) : (f2 -= e2.avail_in, c2 -= e2.avail_out, e2.total_in += f2, e2.total_out += c2, r2.total += c2, r2.wrap && c2 && (e2.adler = r2.check = r2.flags ? B(r2.check, i2, c2, e2.next_out - c2) : O(r2.check, i2, c2, e2.next_out - c2)), e2.data_type = r2.bits + (r2.last ? 64 : 0) + (12 === r2.mode ? 128 : 0) + (20 === r2.mode || 15 === r2.mode ? 256 : 0), (0 == f2 && 0 === c2 || 4 === t2) && x === N && (x = -5), x);
          }, r.inflateEnd = function(e2) {
            if (!e2 || !e2.state) return U;
            var t2 = e2.state;
            return t2.window && (t2.window = null), e2.state = null, N;
          }, r.inflateGetHeader = function(e2, t2) {
            var r2;
            return e2 && e2.state ? 0 == (2 & (r2 = e2.state).wrap) ? U : ((r2.head = t2).done = false, N) : U;
          }, r.inflateSetDictionary = function(e2, t2) {
            var r2, n2 = t2.length;
            return e2 && e2.state ? 0 !== (r2 = e2.state).wrap && 11 !== r2.mode ? U : 11 === r2.mode && O(1, t2, n2, 0) !== r2.check ? -3 : Z(e2, t2, n2, n2) ? (r2.mode = 31, -4) : (r2.havedict = 1, N) : U;
          }, r.inflateInfo = "pako inflate (from Nodeca project)";
        }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./inffast": 48, "./inftrees": 50 }], 50: [function(e, t, r) {
          "use strict";
          var D = e("../utils/common"), F = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0], N = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78], U = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0], P = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
          t.exports = function(e2, t2, r2, n, i, s, a, o) {
            var h, u, l, f, c, d, p, m, _, g = o.bits, b = 0, v = 0, y = 0, w = 0, k = 0, x = 0, S = 0, z = 0, C = 0, E = 0, A = null, I = 0, O = new D.Buf16(16), B = new D.Buf16(16), R = null, T = 0;
            for (b = 0; b <= 15; b++) O[b] = 0;
            for (v = 0; v < n; v++) O[t2[r2 + v]]++;
            for (k = g, w = 15; 1 <= w && 0 === O[w]; w--) ;
            if (w < k && (k = w), 0 === w) return i[s++] = 20971520, i[s++] = 20971520, o.bits = 1, 0;
            for (y = 1; y < w && 0 === O[y]; y++) ;
            for (k < y && (k = y), b = z = 1; b <= 15; b++) if (z <<= 1, (z -= O[b]) < 0) return -1;
            if (0 < z && (0 === e2 || 1 !== w)) return -1;
            for (B[1] = 0, b = 1; b < 15; b++) B[b + 1] = B[b] + O[b];
            for (v = 0; v < n; v++) 0 !== t2[r2 + v] && (a[B[t2[r2 + v]]++] = v);
            if (d = 0 === e2 ? (A = R = a, 19) : 1 === e2 ? (A = F, I -= 257, R = N, T -= 257, 256) : (A = U, R = P, -1), b = y, c = s, S = v = E = 0, l = -1, f = (C = 1 << (x = k)) - 1, 1 === e2 && 852 < C || 2 === e2 && 592 < C) return 1;
            for (; ; ) {
              for (p = b - S, _ = a[v] < d ? (m = 0, a[v]) : a[v] > d ? (m = R[T + a[v]], A[I + a[v]]) : (m = 96, 0), h = 1 << b - S, y = u = 1 << x; i[c + (E >> S) + (u -= h)] = p << 24 | m << 16 | _ | 0, 0 !== u; ) ;
              for (h = 1 << b - 1; E & h; ) h >>= 1;
              if (0 !== h ? (E &= h - 1, E += h) : E = 0, v++, 0 == --O[b]) {
                if (b === w) break;
                b = t2[r2 + a[v]];
              }
              if (k < b && (E & f) !== l) {
                for (0 === S && (S = k), c += y, z = 1 << (x = b - S); x + S < w && !((z -= O[x + S]) <= 0); ) x++, z <<= 1;
                if (C += 1 << x, 1 === e2 && 852 < C || 2 === e2 && 592 < C) return 1;
                i[l = E & f] = k << 24 | x << 16 | c - s | 0;
              }
            }
            return 0 !== E && (i[c + E] = b - S << 24 | 64 << 16 | 0), o.bits = k, 0;
          };
        }, { "../utils/common": 41 }], 51: [function(e, t, r) {
          "use strict";
          t.exports = { 2: "need dictionary", 1: "stream end", 0: "", "-1": "file error", "-2": "stream error", "-3": "data error", "-4": "insufficient memory", "-5": "buffer error", "-6": "incompatible version" };
        }, {}], 52: [function(e, t, r) {
          "use strict";
          var i = e("../utils/common"), o = 0, h = 1;
          function n(e2) {
            for (var t2 = e2.length; 0 <= --t2; ) e2[t2] = 0;
          }
          var s = 0, a = 29, u = 256, l = u + 1 + a, f = 30, c = 19, _ = 2 * l + 1, g = 15, d = 16, p = 7, m = 256, b = 16, v = 17, y = 18, w = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], k = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], x = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7], S = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], z = new Array(2 * (l + 2));
          n(z);
          var C = new Array(2 * f);
          n(C);
          var E = new Array(512);
          n(E);
          var A = new Array(256);
          n(A);
          var I = new Array(a);
          n(I);
          var O, B, R, T = new Array(f);
          function D(e2, t2, r2, n2, i2) {
            this.static_tree = e2, this.extra_bits = t2, this.extra_base = r2, this.elems = n2, this.max_length = i2, this.has_stree = e2 && e2.length;
          }
          function F(e2, t2) {
            this.dyn_tree = e2, this.max_code = 0, this.stat_desc = t2;
          }
          function N(e2) {
            return e2 < 256 ? E[e2] : E[256 + (e2 >>> 7)];
          }
          function U(e2, t2) {
            e2.pending_buf[e2.pending++] = 255 & t2, e2.pending_buf[e2.pending++] = t2 >>> 8 & 255;
          }
          function P(e2, t2, r2) {
            e2.bi_valid > d - r2 ? (e2.bi_buf |= t2 << e2.bi_valid & 65535, U(e2, e2.bi_buf), e2.bi_buf = t2 >> d - e2.bi_valid, e2.bi_valid += r2 - d) : (e2.bi_buf |= t2 << e2.bi_valid & 65535, e2.bi_valid += r2);
          }
          function L(e2, t2, r2) {
            P(e2, r2[2 * t2], r2[2 * t2 + 1]);
          }
          function j(e2, t2) {
            for (var r2 = 0; r2 |= 1 & e2, e2 >>>= 1, r2 <<= 1, 0 < --t2; ) ;
            return r2 >>> 1;
          }
          function Z(e2, t2, r2) {
            var n2, i2, s2 = new Array(g + 1), a2 = 0;
            for (n2 = 1; n2 <= g; n2++) s2[n2] = a2 = a2 + r2[n2 - 1] << 1;
            for (i2 = 0; i2 <= t2; i2++) {
              var o2 = e2[2 * i2 + 1];
              0 !== o2 && (e2[2 * i2] = j(s2[o2]++, o2));
            }
          }
          function W(e2) {
            var t2;
            for (t2 = 0; t2 < l; t2++) e2.dyn_ltree[2 * t2] = 0;
            for (t2 = 0; t2 < f; t2++) e2.dyn_dtree[2 * t2] = 0;
            for (t2 = 0; t2 < c; t2++) e2.bl_tree[2 * t2] = 0;
            e2.dyn_ltree[2 * m] = 1, e2.opt_len = e2.static_len = 0, e2.last_lit = e2.matches = 0;
          }
          function M(e2) {
            8 < e2.bi_valid ? U(e2, e2.bi_buf) : 0 < e2.bi_valid && (e2.pending_buf[e2.pending++] = e2.bi_buf), e2.bi_buf = 0, e2.bi_valid = 0;
          }
          function H(e2, t2, r2, n2) {
            var i2 = 2 * t2, s2 = 2 * r2;
            return e2[i2] < e2[s2] || e2[i2] === e2[s2] && n2[t2] <= n2[r2];
          }
          function G(e2, t2, r2) {
            for (var n2 = e2.heap[r2], i2 = r2 << 1; i2 <= e2.heap_len && (i2 < e2.heap_len && H(t2, e2.heap[i2 + 1], e2.heap[i2], e2.depth) && i2++, !H(t2, n2, e2.heap[i2], e2.depth)); ) e2.heap[r2] = e2.heap[i2], r2 = i2, i2 <<= 1;
            e2.heap[r2] = n2;
          }
          function K(e2, t2, r2) {
            var n2, i2, s2, a2, o2 = 0;
            if (0 !== e2.last_lit) for (; n2 = e2.pending_buf[e2.d_buf + 2 * o2] << 8 | e2.pending_buf[e2.d_buf + 2 * o2 + 1], i2 = e2.pending_buf[e2.l_buf + o2], o2++, 0 === n2 ? L(e2, i2, t2) : (L(e2, (s2 = A[i2]) + u + 1, t2), 0 !== (a2 = w[s2]) && P(e2, i2 -= I[s2], a2), L(e2, s2 = N(--n2), r2), 0 !== (a2 = k[s2]) && P(e2, n2 -= T[s2], a2)), o2 < e2.last_lit; ) ;
            L(e2, m, t2);
          }
          function Y(e2, t2) {
            var r2, n2, i2, s2 = t2.dyn_tree, a2 = t2.stat_desc.static_tree, o2 = t2.stat_desc.has_stree, h2 = t2.stat_desc.elems, u2 = -1;
            for (e2.heap_len = 0, e2.heap_max = _, r2 = 0; r2 < h2; r2++) 0 !== s2[2 * r2] ? (e2.heap[++e2.heap_len] = u2 = r2, e2.depth[r2] = 0) : s2[2 * r2 + 1] = 0;
            for (; e2.heap_len < 2; ) s2[2 * (i2 = e2.heap[++e2.heap_len] = u2 < 2 ? ++u2 : 0)] = 1, e2.depth[i2] = 0, e2.opt_len--, o2 && (e2.static_len -= a2[2 * i2 + 1]);
            for (t2.max_code = u2, r2 = e2.heap_len >> 1; 1 <= r2; r2--) G(e2, s2, r2);
            for (i2 = h2; r2 = e2.heap[1], e2.heap[1] = e2.heap[e2.heap_len--], G(e2, s2, 1), n2 = e2.heap[1], e2.heap[--e2.heap_max] = r2, e2.heap[--e2.heap_max] = n2, s2[2 * i2] = s2[2 * r2] + s2[2 * n2], e2.depth[i2] = (e2.depth[r2] >= e2.depth[n2] ? e2.depth[r2] : e2.depth[n2]) + 1, s2[2 * r2 + 1] = s2[2 * n2 + 1] = i2, e2.heap[1] = i2++, G(e2, s2, 1), 2 <= e2.heap_len; ) ;
            e2.heap[--e2.heap_max] = e2.heap[1], (function(e3, t3) {
              var r3, n3, i3, s3, a3, o3, h3 = t3.dyn_tree, u3 = t3.max_code, l2 = t3.stat_desc.static_tree, f2 = t3.stat_desc.has_stree, c2 = t3.stat_desc.extra_bits, d2 = t3.stat_desc.extra_base, p2 = t3.stat_desc.max_length, m2 = 0;
              for (s3 = 0; s3 <= g; s3++) e3.bl_count[s3] = 0;
              for (h3[2 * e3.heap[e3.heap_max] + 1] = 0, r3 = e3.heap_max + 1; r3 < _; r3++) p2 < (s3 = h3[2 * h3[2 * (n3 = e3.heap[r3]) + 1] + 1] + 1) && (s3 = p2, m2++), h3[2 * n3 + 1] = s3, u3 < n3 || (e3.bl_count[s3]++, a3 = 0, d2 <= n3 && (a3 = c2[n3 - d2]), o3 = h3[2 * n3], e3.opt_len += o3 * (s3 + a3), f2 && (e3.static_len += o3 * (l2[2 * n3 + 1] + a3)));
              if (0 !== m2) {
                do {
                  for (s3 = p2 - 1; 0 === e3.bl_count[s3]; ) s3--;
                  e3.bl_count[s3]--, e3.bl_count[s3 + 1] += 2, e3.bl_count[p2]--, m2 -= 2;
                } while (0 < m2);
                for (s3 = p2; 0 !== s3; s3--) for (n3 = e3.bl_count[s3]; 0 !== n3; ) u3 < (i3 = e3.heap[--r3]) || (h3[2 * i3 + 1] !== s3 && (e3.opt_len += (s3 - h3[2 * i3 + 1]) * h3[2 * i3], h3[2 * i3 + 1] = s3), n3--);
              }
            })(e2, t2), Z(s2, u2, e2.bl_count);
          }
          function X(e2, t2, r2) {
            var n2, i2, s2 = -1, a2 = t2[1], o2 = 0, h2 = 7, u2 = 4;
            for (0 === a2 && (h2 = 138, u2 = 3), t2[2 * (r2 + 1) + 1] = 65535, n2 = 0; n2 <= r2; n2++) i2 = a2, a2 = t2[2 * (n2 + 1) + 1], ++o2 < h2 && i2 === a2 || (o2 < u2 ? e2.bl_tree[2 * i2] += o2 : 0 !== i2 ? (i2 !== s2 && e2.bl_tree[2 * i2]++, e2.bl_tree[2 * b]++) : o2 <= 10 ? e2.bl_tree[2 * v]++ : e2.bl_tree[2 * y]++, s2 = i2, u2 = (o2 = 0) === a2 ? (h2 = 138, 3) : i2 === a2 ? (h2 = 6, 3) : (h2 = 7, 4));
          }
          function V(e2, t2, r2) {
            var n2, i2, s2 = -1, a2 = t2[1], o2 = 0, h2 = 7, u2 = 4;
            for (0 === a2 && (h2 = 138, u2 = 3), n2 = 0; n2 <= r2; n2++) if (i2 = a2, a2 = t2[2 * (n2 + 1) + 1], !(++o2 < h2 && i2 === a2)) {
              if (o2 < u2) for (; L(e2, i2, e2.bl_tree), 0 != --o2; ) ;
              else 0 !== i2 ? (i2 !== s2 && (L(e2, i2, e2.bl_tree), o2--), L(e2, b, e2.bl_tree), P(e2, o2 - 3, 2)) : o2 <= 10 ? (L(e2, v, e2.bl_tree), P(e2, o2 - 3, 3)) : (L(e2, y, e2.bl_tree), P(e2, o2 - 11, 7));
              s2 = i2, u2 = (o2 = 0) === a2 ? (h2 = 138, 3) : i2 === a2 ? (h2 = 6, 3) : (h2 = 7, 4);
            }
          }
          n(T);
          var q = false;
          function J(e2, t2, r2, n2) {
            P(e2, (s << 1) + (n2 ? 1 : 0), 3), (function(e3, t3, r3, n3) {
              M(e3), n3 && (U(e3, r3), U(e3, ~r3)), i.arraySet(e3.pending_buf, e3.window, t3, r3, e3.pending), e3.pending += r3;
            })(e2, t2, r2, true);
          }
          r._tr_init = function(e2) {
            q || ((function() {
              var e3, t2, r2, n2, i2, s2 = new Array(g + 1);
              for (n2 = r2 = 0; n2 < a - 1; n2++) for (I[n2] = r2, e3 = 0; e3 < 1 << w[n2]; e3++) A[r2++] = n2;
              for (A[r2 - 1] = n2, n2 = i2 = 0; n2 < 16; n2++) for (T[n2] = i2, e3 = 0; e3 < 1 << k[n2]; e3++) E[i2++] = n2;
              for (i2 >>= 7; n2 < f; n2++) for (T[n2] = i2 << 7, e3 = 0; e3 < 1 << k[n2] - 7; e3++) E[256 + i2++] = n2;
              for (t2 = 0; t2 <= g; t2++) s2[t2] = 0;
              for (e3 = 0; e3 <= 143; ) z[2 * e3 + 1] = 8, e3++, s2[8]++;
              for (; e3 <= 255; ) z[2 * e3 + 1] = 9, e3++, s2[9]++;
              for (; e3 <= 279; ) z[2 * e3 + 1] = 7, e3++, s2[7]++;
              for (; e3 <= 287; ) z[2 * e3 + 1] = 8, e3++, s2[8]++;
              for (Z(z, l + 1, s2), e3 = 0; e3 < f; e3++) C[2 * e3 + 1] = 5, C[2 * e3] = j(e3, 5);
              O = new D(z, w, u + 1, l, g), B = new D(C, k, 0, f, g), R = new D(new Array(0), x, 0, c, p);
            })(), q = true), e2.l_desc = new F(e2.dyn_ltree, O), e2.d_desc = new F(e2.dyn_dtree, B), e2.bl_desc = new F(e2.bl_tree, R), e2.bi_buf = 0, e2.bi_valid = 0, W(e2);
          }, r._tr_stored_block = J, r._tr_flush_block = function(e2, t2, r2, n2) {
            var i2, s2, a2 = 0;
            0 < e2.level ? (2 === e2.strm.data_type && (e2.strm.data_type = (function(e3) {
              var t3, r3 = 4093624447;
              for (t3 = 0; t3 <= 31; t3++, r3 >>>= 1) if (1 & r3 && 0 !== e3.dyn_ltree[2 * t3]) return o;
              if (0 !== e3.dyn_ltree[18] || 0 !== e3.dyn_ltree[20] || 0 !== e3.dyn_ltree[26]) return h;
              for (t3 = 32; t3 < u; t3++) if (0 !== e3.dyn_ltree[2 * t3]) return h;
              return o;
            })(e2)), Y(e2, e2.l_desc), Y(e2, e2.d_desc), a2 = (function(e3) {
              var t3;
              for (X(e3, e3.dyn_ltree, e3.l_desc.max_code), X(e3, e3.dyn_dtree, e3.d_desc.max_code), Y(e3, e3.bl_desc), t3 = c - 1; 3 <= t3 && 0 === e3.bl_tree[2 * S[t3] + 1]; t3--) ;
              return e3.opt_len += 3 * (t3 + 1) + 5 + 5 + 4, t3;
            })(e2), i2 = e2.opt_len + 3 + 7 >>> 3, (s2 = e2.static_len + 3 + 7 >>> 3) <= i2 && (i2 = s2)) : i2 = s2 = r2 + 5, r2 + 4 <= i2 && -1 !== t2 ? J(e2, t2, r2, n2) : 4 === e2.strategy || s2 === i2 ? (P(e2, 2 + (n2 ? 1 : 0), 3), K(e2, z, C)) : (P(e2, 4 + (n2 ? 1 : 0), 3), (function(e3, t3, r3, n3) {
              var i3;
              for (P(e3, t3 - 257, 5), P(e3, r3 - 1, 5), P(e3, n3 - 4, 4), i3 = 0; i3 < n3; i3++) P(e3, e3.bl_tree[2 * S[i3] + 1], 3);
              V(e3, e3.dyn_ltree, t3 - 1), V(e3, e3.dyn_dtree, r3 - 1);
            })(e2, e2.l_desc.max_code + 1, e2.d_desc.max_code + 1, a2 + 1), K(e2, e2.dyn_ltree, e2.dyn_dtree)), W(e2), n2 && M(e2);
          }, r._tr_tally = function(e2, t2, r2) {
            return e2.pending_buf[e2.d_buf + 2 * e2.last_lit] = t2 >>> 8 & 255, e2.pending_buf[e2.d_buf + 2 * e2.last_lit + 1] = 255 & t2, e2.pending_buf[e2.l_buf + e2.last_lit] = 255 & r2, e2.last_lit++, 0 === t2 ? e2.dyn_ltree[2 * r2]++ : (e2.matches++, t2--, e2.dyn_ltree[2 * (A[r2] + u + 1)]++, e2.dyn_dtree[2 * N(t2)]++), e2.last_lit === e2.lit_bufsize - 1;
          }, r._tr_align = function(e2) {
            P(e2, 2, 3), L(e2, m, z), (function(e3) {
              16 === e3.bi_valid ? (U(e3, e3.bi_buf), e3.bi_buf = 0, e3.bi_valid = 0) : 8 <= e3.bi_valid && (e3.pending_buf[e3.pending++] = 255 & e3.bi_buf, e3.bi_buf >>= 8, e3.bi_valid -= 8);
            })(e2);
          };
        }, { "../utils/common": 41 }], 53: [function(e, t, r) {
          "use strict";
          t.exports = function() {
            this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
          };
        }, {}], 54: [function(e, t, r) {
          (function(e2) {
            !(function(r2, n) {
              "use strict";
              if (!r2.setImmediate) {
                var i, s, t2, a, o = 1, h = {}, u = false, l = r2.document, e3 = Object.getPrototypeOf && Object.getPrototypeOf(r2);
                e3 = e3 && e3.setTimeout ? e3 : r2, i = "[object process]" === {}.toString.call(r2.process) ? function(e4) {
                  process.nextTick(function() {
                    c(e4);
                  });
                } : (function() {
                  if (r2.postMessage && !r2.importScripts) {
                    var e4 = true, t3 = r2.onmessage;
                    return r2.onmessage = function() {
                      e4 = false;
                    }, r2.postMessage("", "*"), r2.onmessage = t3, e4;
                  }
                })() ? (a = "setImmediate$" + Math.random() + "$", r2.addEventListener ? r2.addEventListener("message", d, false) : r2.attachEvent("onmessage", d), function(e4) {
                  r2.postMessage(a + e4, "*");
                }) : r2.MessageChannel ? ((t2 = new MessageChannel()).port1.onmessage = function(e4) {
                  c(e4.data);
                }, function(e4) {
                  t2.port2.postMessage(e4);
                }) : l && "onreadystatechange" in l.createElement("script") ? (s = l.documentElement, function(e4) {
                  var t3 = l.createElement("script");
                  t3.onreadystatechange = function() {
                    c(e4), t3.onreadystatechange = null, s.removeChild(t3), t3 = null;
                  }, s.appendChild(t3);
                }) : function(e4) {
                  setTimeout(c, 0, e4);
                }, e3.setImmediate = function(e4) {
                  "function" != typeof e4 && (e4 = new Function("" + e4));
                  for (var t3 = new Array(arguments.length - 1), r3 = 0; r3 < t3.length; r3++) t3[r3] = arguments[r3 + 1];
                  var n2 = { callback: e4, args: t3 };
                  return h[o] = n2, i(o), o++;
                }, e3.clearImmediate = f;
              }
              function f(e4) {
                delete h[e4];
              }
              function c(e4) {
                if (u) setTimeout(c, 0, e4);
                else {
                  var t3 = h[e4];
                  if (t3) {
                    u = true;
                    try {
                      !(function(e5) {
                        var t4 = e5.callback, r3 = e5.args;
                        switch (r3.length) {
                          case 0:
                            t4();
                            break;
                          case 1:
                            t4(r3[0]);
                            break;
                          case 2:
                            t4(r3[0], r3[1]);
                            break;
                          case 3:
                            t4(r3[0], r3[1], r3[2]);
                            break;
                          default:
                            t4.apply(n, r3);
                        }
                      })(t3);
                    } finally {
                      f(e4), u = false;
                    }
                  }
                }
              }
              function d(e4) {
                e4.source === r2 && "string" == typeof e4.data && 0 === e4.data.indexOf(a) && c(+e4.data.slice(a.length));
              }
            })("undefined" == typeof self ? void 0 === e2 ? this : e2 : self);
          }).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
        }, {}] }, {}, [10])(10);
      });
    }
  });

  // src/utils/models.js
  var DEFAULT_FREE_MODEL = "gemini-4-hydrogen";
  var THINKING_LEVEL_META = {
    minimal: { id: "minimal", label: "Minimal (Tercepat)", shortLabel: "Minimal", timeoutMs: 18e3 },
    low: { id: "low", label: "Low (Cepat & Hemat)", shortLabel: "Low", timeoutMs: 18e3 },
    medium: { id: "medium", label: "Medium (Seimbang)", shortLabel: "Medium", timeoutMs: 26e3 },
    high: { id: "high", label: "High (Mendalam / Lebih Lama)", shortLabel: "High", timeoutMs: 36e3 },
    xhigh: { id: "xhigh", label: "XHigh (Maksimal / Paling Lama)", shortLabel: "XHigh", timeoutMs: 45e3 }
  };
  var ACTIVE_FREE_MODELS = [
    {
      id: "gemini-4-hydrogen",
      name: "Gemini 4 Hydrogen",
      label: "Gemini 4 Hydrogen (Terbaru - Rekomendasi Free Tier)",
      desc: "Generasi 4 terbaru gratis di AI Studio, konteks 1M token, akurasi & kecepatan tinggi",
      thinkingLevels: ["low", "medium", "high", "xhigh"],
      defaultThinkingLevel: "low"
    },
    {
      id: "gemini-3.8-flash",
      name: "Gemini 3.8 Flash",
      label: "Gemini 3.8 Flash (Flagship Gen-3)",
      desc: "Flagship generasi 3 di Free Tier untuk penalaran kompleks",
      thinkingLevels: ["low", "medium", "high"],
      defaultThinkingLevel: "low"
    },
    {
      id: "gemini-3.6-flash",
      name: "Gemini 3.6 Flash",
      label: "Gemini 3.6 Flash (Seimbang)",
      desc: "Seimbang antara kecepatan respon dan pemahaman teks",
      thinkingLevels: ["minimal", "low", "medium", "high"],
      defaultThinkingLevel: "minimal"
    },
    {
      id: "gemini-3.5-flash-lite",
      name: "Gemini 3.5 Flash-Lite",
      label: "Gemini 3.5 Flash-Lite (Kuota Tinggi)",
      desc: "Model ringan untuk eksekusi berulang dengan kuota harian tinggi",
      thinkingLevels: ["minimal", "low", "medium", "high"],
      defaultThinkingLevel: "minimal"
    },
    {
      id: "gemini-3.1-flash-lite",
      name: "Gemini 3.1 Flash-Lite",
      label: "Gemini 3.1 Flash-Lite (Ringan & Cepat)",
      desc: "Latensi rendah dan hemat token di Free Tier",
      thinkingLevels: ["minimal", "low", "medium", "high"],
      defaultThinkingLevel: "minimal"
    },
    {
      id: "gemini-3-flash-preview",
      name: "Gemini 3 Flash Preview",
      label: "Gemini 3 Flash Preview (Free Tier)",
      desc: "Varian preview cepat yang tersedia gratis di AI Studio",
      thinkingLevels: ["minimal", "low", "medium", "high"],
      defaultThinkingLevel: "minimal"
    }
  ];
  var VALID_FREE_MODEL_IDS = ACTIVE_FREE_MODELS.map((m) => m.id);
  function getModelMeta(modelId) {
    return ACTIVE_FREE_MODELS.find((m) => m.id === modelId) || ACTIVE_FREE_MODELS[0];
  }
  function getSupportedThinkingLevels(modelId) {
    return getModelMeta(modelId).thinkingLevels || ["low", "medium", "high"];
  }
  function resolveThinkingLevelForModel(modelId, requestedLevel = null) {
    const meta = getModelMeta(modelId);
    const allowed = meta.thinkingLevels || ["low"];
    if (requestedLevel && allowed.includes(requestedLevel)) {
      return requestedLevel;
    }
    if (requestedLevel === "minimal" && allowed.includes("low")) {
      return "low";
    }
    if (requestedLevel === "xhigh" && allowed.includes("high")) {
      return "high";
    }
    return meta.defaultThinkingLevel || allowed[0];
  }

  // src/utils/storage.js
  var Storage = {
    /**
     * Memeriksa apakah context extension masih valid dan aktif
     */
    isContextValid() {
      try {
        return typeof chrome !== "undefined" && !!chrome.runtime && !!chrome.runtime.id;
      } catch {
        return false;
      }
    },
    /**
     * Mengambil satu atau beberapa nilai dari chrome.storage.local
     */
    async get(keys, defaults = {}) {
      return new Promise((resolve) => {
        try {
          if (this.isContextValid() && chrome.storage && chrome.storage.local) {
            chrome.storage.local.get(keys, (result) => {
              if (chrome.runtime?.lastError) {
                console.log("[Storage] Info reading storage:", chrome.runtime.lastError.message);
                resolve(this._getLocalStorageFallback(keys, defaults));
              } else {
                resolve(Object.assign({}, defaults, result));
              }
            });
          } else {
            resolve(this._getLocalStorageFallback(keys, defaults));
          }
        } catch (e) {
          if (e.message && e.message.includes("Extension context invalidated")) {
            console.warn("[Storage] Extension context invalidated (ekstensi baru di-reload). Menggunakan fallback lokal.");
          } else {
            console.error("[Storage] Get failed:", e);
          }
          resolve(this._getLocalStorageFallback(keys, defaults));
        }
      });
    },
    /**
     * Menyimpan pasangan key-value ke chrome.storage.local
     */
    async set(items) {
      return new Promise((resolve) => {
        try {
          if (this.isContextValid() && chrome.storage && chrome.storage.local) {
            chrome.storage.local.set(items, () => {
              resolve(true);
            });
          } else {
            this._setLocalStorageFallback(items);
            resolve(true);
          }
        } catch (e) {
          this._setLocalStorageFallback(items);
          resolve(true);
        }
      });
    },
    /**
     * Menghapus satu atau beberapa keys dari chrome.storage.local
     */
    async remove(keys) {
      return new Promise((resolve) => {
        try {
          if (this.isContextValid() && chrome.storage && chrome.storage.local) {
            chrome.storage.local.remove(keys, () => resolve(true));
          } else {
            const keyList = Array.isArray(keys) ? keys : [keys];
            keyList.forEach((k) => {
              try {
                localStorage.removeItem(k);
              } catch {
              }
            });
            resolve(true);
          }
        } catch {
          resolve(true);
        }
      });
    },
    /**
     * Mengambil semua data dari chrome.storage.local (atau fallback localStorage)
     */
    async getAll() {
      return new Promise((resolve) => {
        try {
          if (this.isContextValid() && chrome.storage && chrome.storage.local) {
            chrome.storage.local.get(null, (result) => {
              if (chrome.runtime?.lastError) {
                console.log("[Storage] Info reading all storage:", chrome.runtime.lastError.message);
                resolve(this._getAllLocalStorageFallback());
              } else {
                resolve(result || {});
              }
            });
          } else {
            resolve(this._getAllLocalStorageFallback());
          }
        } catch (e) {
          resolve(this._getAllLocalStorageFallback());
        }
      });
    },
    _getAllLocalStorageFallback() {
      const res = {};
      if (typeof localStorage === "undefined") return res;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k) continue;
        try {
          const val = localStorage.getItem(k);
          if (val !== null) {
            try {
              res[k] = JSON.parse(val);
            } catch {
              res[k] = val;
            }
          }
        } catch {
        }
      }
      return res;
    },
    _getLocalStorageFallback(keys, defaults = {}) {
      const res = Object.assign({}, defaults);
      if (typeof localStorage === "undefined") return res;
      const keyList = Array.isArray(keys) ? keys : [keys];
      keyList.forEach((k) => {
        try {
          const val = localStorage.getItem(k);
          if (val !== null) {
            try {
              res[k] = JSON.parse(val);
            } catch {
              res[k] = val;
            }
          }
        } catch {
        }
      });
      return res;
    },
    _setLocalStorageFallback(items) {
      if (typeof localStorage === "undefined") return;
      const sensitiveKeys = [
        "geminiApiKey",
        "geminiApiKeys",
        "mentari_auth_token",
        "mentari_smart_question_memory",
        "mentari_completed_quiz_ids",
        "mentari_auto_pilot_state"
      ];
      for (const [k, v] of Object.entries(items)) {
        if (sensitiveKeys.includes(k)) continue;
        try {
          localStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v));
        } catch {
        }
      }
    },
    /**
     * Auto-migrasi transparan dari localStorage lama ke chrome.storage.local.
     * Dipanggil saat ekstensi pertama kali aktif.
     */
    async autoMigrateLegacyStorage() {
      try {
        if (typeof window === "undefined" || !window.localStorage) return;
        const { mentari_legacy_migrated } = await this.get("mentari_legacy_migrated", { mentari_legacy_migrated: false });
        if (mentari_legacy_migrated) return;
        const legacyKeys = [
          "mentari_auth_token",
          "mentari_user_info",
          "mentari_course_data",
          "geminiApiKey",
          "gemini_model",
          "gemini_quota",
          "mentari_auto_finish_quiz",
          "access"
        ];
        const validModels = VALID_FREE_MODEL_IDS;
        const toMigrate = {};
        let hasData = false;
        const existing = await this.get(["gemini_model", "geminiApiKey"]);
        for (const k of legacyKeys) {
          const raw = localStorage.getItem(k);
          if (raw) {
            try {
              if (k === "geminiApiKey") {
                if (!existing.geminiApiKey) {
                  try {
                    toMigrate[k] = atob(raw);
                  } catch {
                    toMigrate[k] = raw;
                  }
                  hasData = true;
                }
              } else if (k === "gemini_model") {
                let parsedModel = raw;
                try {
                  parsedModel = JSON.parse(raw);
                } catch {
                }
                if (!existing.gemini_model && validModels.includes(parsedModel)) {
                  toMigrate[k] = parsedModel;
                  hasData = true;
                }
              } else {
                if (!existing[k]) {
                  toMigrate[k] = JSON.parse(raw);
                  hasData = true;
                }
              }
            } catch {
              if (!existing[k]) {
                toMigrate[k] = raw;
                hasData = true;
              }
            }
          }
        }
        toMigrate.mentari_legacy_migrated = true;
        await this.set(toMigrate);
        try {
          localStorage.removeItem("geminiApiKey");
        } catch {
        }
        console.log("[Storage] Auto-migrasi dari legacy localStorage berhasil diselesaikan.");
      } catch (e) {
        console.log("[Storage] Auto-migrasi info:", e.message);
      }
    }
  };
  var AutoPilotState = {
    KEY: "mentari_auto_pilot_state",
    async get() {
      const res = await Storage.get(this.KEY);
      const state = res?.[this.KEY];
      if (state && typeof state === "object" && Array.isArray(state.queue)) {
        return state;
      }
      return null;
    },
    async set(state) {
      return Storage.set({ [this.KEY]: state });
    },
    async reset() {
      return Storage.set({
        [this.KEY]: {
          active: false,
          finished: false,
          paused: false,
          queue: [],
          currentIndex: 0,
          pauseReason: null,
          updatedAt: Date.now()
        }
      });
    },
    async pause(reason = "Terjeda") {
      const state = await this.get();
      if (!state) return null;
      state.paused = true;
      state.pauseReason = reason;
      state.updatedAt = Date.now();
      await this.set(state);
      return state;
    },
    async resume() {
      const state = await this.get();
      if (!state) return null;
      state.active = true;
      state.paused = false;
      state.pauseReason = null;
      state.updatedAt = Date.now();
      await this.set(state);
      return state;
    }
  };

  // src/utils/unpam-auth.js
  var UnpamAuth = {
    _cachedToken: null,
    _activeAccountId: null,
    _snifferInjected: false,
    /**
     * Mendekode payload JWT secara aman dengan normalisasi Base64URL
     */
    decodeJwtPayload(token) {
      if (!token || typeof token !== "string") return null;
      const parts = token.split(".");
      if (parts.length !== 3) return null;
      try {
        let b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
        while (b64.length % 4) b64 += "=";
        const jsonStr = decodeURIComponent(
          atob(b64).split("").map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)).join("")
        );
        return JSON.parse(jsonStr);
      } catch (e) {
        return null;
      }
    },
    /**
     * Memeriksa validitas dan masa berlaku (exp) token JWT
     */
    isTokenValid(token) {
      if (!token || typeof token !== "string") return false;
      const payload = this.decodeJwtPayload(token);
      if (!payload) {
        const parts = token.split(".");
        return parts.length === 3 && parts[1].length > 10;
      }
      if (typeof payload.exp === "number") {
        const isExpired = payload.exp * 1e3 <= Date.now() + 3e4;
        if (isExpired) {
          console.log("[UnpamAuth] Token kedaluwarsa (exp:", payload.exp, "now:", Math.floor(Date.now() / 1e3), ")");
          return false;
        }
      }
      return true;
    },
    /**
     * Mendapatkan identitas mahasiswa (NIM/ID) dari payload token
     */
    getUserIdentifier(token) {
      const payload = this.decodeJwtPayload(token);
      return payload?.nim || payload?.username || payload?.id || payload?.sub || "default";
    },
    /**
     * Menghapus token usang/tidak valid dari memori dan storage
     */
    clearInvalidToken() {
      this._cachedToken = null;
      if (typeof window !== "undefined") {
        delete window.lastAuthToken;
        try {
          window.dispatchEvent(new CustomEvent("mentari-token-invalidated"));
        } catch {
        }
      }
      try {
        localStorage.removeItem("mentari_auth_token");
        sessionStorage.removeItem("mentari_auth_token");
      } catch {
      }
      Storage.remove(["mentari_auth_token", "access"]);
    },
    // Scan native Mentari storage keys before extension cache so account switches take effect immediately.
    getLiveStorageToken() {
      if (typeof localStorage === "undefined") return null;
      try {
        for (const priorityKey of ["access", "token"]) {
          const val = localStorage.getItem(priorityKey);
          const extracted = this._extractJwtFromValue(val, priorityKey);
          if (extracted && this.isTokenValid(extracted)) {
            return extracted;
          }
        }
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (!key || key.startsWith("mentari_")) continue;
          const val = localStorage.getItem(key);
          const extracted = this._extractJwtFromValue(val, key);
          if (extracted && this.isTokenValid(extracted)) {
            return extracted;
          }
        }
      } catch (e) {
        console.log("[UnpamAuth] Live storage scan info:", e.message);
      }
      return null;
    },
    _clearStaleAccountSession() {
      this._cachedToken = null;
      if (typeof window !== "undefined") {
        delete window.lastAuthToken;
      }
      try {
        localStorage.removeItem("mentari_auth_token");
        localStorage.removeItem("mentari_user_info");
        sessionStorage.removeItem("mentari_auth_token");
      } catch {
      }
      Storage.remove(["mentari_auth_token", "mentari_user_info", "mentari_cached_courses", "mentari_cached_forums", "access"]);
    },
    _detectAccountSwitch(token) {
      if (!token) return null;
      const nextId = this.getUserIdentifier(token);
      if (!nextId || nextId === "default") return null;
      let prevId = this._activeAccountId;
      if (!prevId && typeof localStorage !== "undefined") {
        try {
          const prevRaw = localStorage.getItem("mentari_auth_token");
          if (prevRaw && prevRaw !== token) {
            const parsedPrevId = this.getUserIdentifier(prevRaw);
            if (parsedPrevId && parsedPrevId !== "default") prevId = parsedPrevId;
          }
        } catch {
        }
      }
      this._activeAccountId = nextId;
      if (prevId && prevId !== "default" && prevId !== nextId) {
        return { prevUserId: prevId, nextUserId: nextId };
      }
      return null;
    },
    /**
     * Mengambil token autentikasi (JWT) mahasiswa dari berbagai sumber
     */
    async getAuthToken() {
      const liveToken = this.getLiveStorageToken();
      if (liveToken) {
        if (liveToken !== this._cachedToken) {
          this._saveCapturedToken(liveToken);
        }
        return liveToken;
      }
      if (this._cachedToken) {
        if (this.isTokenValid(this._cachedToken)) {
          return this._cachedToken;
        }
        this.clearInvalidToken();
      }
      if (typeof window !== "undefined" && window.lastAuthToken) {
        if (this.isTokenValid(window.lastAuthToken)) {
          this._cachedToken = window.lastAuthToken;
          return this._cachedToken;
        }
        delete window.lastAuthToken;
      }
      if (typeof localStorage !== "undefined") {
        const directLocal = localStorage.getItem("mentari_auth_token");
        if (directLocal && directLocal.startsWith("eyJ")) {
          if (this.isTokenValid(directLocal)) {
            this._saveCapturedToken(directLocal);
            return directLocal;
          } else {
            try {
              localStorage.removeItem("mentari_auth_token");
            } catch {
            }
          }
        }
      }
      const stored = await Storage.get(["mentari_auth_token", "access"]);
      if (stored.mentari_auth_token) {
        if (this.isTokenValid(stored.mentari_auth_token)) {
          this._cachedToken = stored.mentari_auth_token;
          this._activeAccountId = this._activeAccountId || this.getUserIdentifier(stored.mentari_auth_token);
          return this._cachedToken;
        } else {
          Storage.remove("mentari_auth_token");
        }
      }
      if (stored.access) {
        if (this.isTokenValid(stored.access)) {
          this._cachedToken = stored.access;
          this._activeAccountId = this._activeAccountId || this.getUserIdentifier(stored.access);
          return this._cachedToken;
        } else {
          Storage.remove("access");
        }
      }
      if (typeof localStorage !== "undefined") {
        try {
          for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            const val = localStorage.getItem(key);
            const extracted = this._extractJwtFromValue(val, key);
            if (extracted && this.isTokenValid(extracted)) {
              this._saveCapturedToken(extracted);
              return extracted;
            }
          }
        } catch (e) {
          console.log("[UnpamAuth] Scan localStorage info:", e.message);
        }
      }
      if (typeof sessionStorage !== "undefined") {
        try {
          const directSession = sessionStorage.getItem("mentari_auth_token");
          if (directSession && directSession.startsWith("eyJ") && this.isTokenValid(directSession)) {
            this._saveCapturedToken(directSession);
            return directSession;
          }
          for (let i = 0; i < sessionStorage.length; i++) {
            const key = sessionStorage.key(i);
            const val = sessionStorage.getItem(key);
            const extracted = this._extractJwtFromValue(val, key);
            if (extracted && this.isTokenValid(extracted)) {
              this._saveCapturedToken(extracted);
              return extracted;
            }
          }
        } catch (e) {
          console.log("[UnpamAuth] Scan sessionStorage info:", e.message);
        }
      }
      if (typeof document !== "undefined" && document.cookie) {
        const cookies = document.cookie.split(";");
        for (const cookie of cookies) {
          const parts = cookie.trim().split("=");
          if (parts.length >= 2) {
            const cVal = decodeURIComponent(parts.slice(1).join("="));
            if (cVal.includes("eyJ")) {
              const extracted = this._extractJwtFromValue(cVal);
              if (extracted && this.isTokenValid(extracted)) {
                this._saveCapturedToken(extracted);
                return extracted;
              }
            }
          }
        }
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("mentari-request-token-sync"));
      }
      return null;
    },
    /**
     * Mengambil XSRF-TOKEN dari cookie untuk MyUnpam
     */
    getXsrfToken() {
      if (typeof document === "undefined" || !document.cookie) return "";
      const cookies = document.cookie.split(";");
      for (const c of cookies) {
        const trimmed = c.trim();
        if (trimmed.startsWith("XSRF-TOKEN=")) {
          return decodeURIComponent(trimmed.substring(11));
        }
      }
      return "";
    },
    /**
     * Menyiapkan opsi header lengkap untuk request ke API UNPAM
     */
    async getFetchOptions(extraHeaders = {}) {
      const token = await this.getAuthToken();
      const xsrf = this.getXsrfToken();
      const headers = {
        "Accept": "application/json, text/plain, */*",
        ...extraHeaders
      };
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
      if (xsrf) {
        headers["X-XSRF-TOKEN"] = xsrf;
      }
      return {
        headers,
        credentials: "include"
      };
    },
    /**
     * Alias kompatibilitas untuk getToken
     */
    async getToken() {
      return this.getAuthToken();
    },
    /**
     * Alias kompatibilitas untuk getXSRFToken
     */
    getXSRFToken() {
      return this.getXsrfToken();
    },
    /**
     * Pasang pendengar event dari Main World Sniffer dan fallback DOM injection
     */
    installLiveSniffer() {
      if (typeof window === "undefined" || this._listenersInstalled) return;
      this._listenersInstalled = true;
      const self2 = this;
      window.addEventListener("mentari-token-captured", (e) => {
        const token = e.detail?.token || e.detail;
        if (token && typeof token === "string") {
          self2._saveCapturedToken(token);
        }
      });
      window.addEventListener("message", (e) => {
        if (e.data && e.data.type === "MENTARI_TOKEN_CAPTURED" && e.data.token) {
          self2._saveCapturedToken(e.data.token);
        }
      });
      if (!this._snifferInjected && typeof chrome !== "undefined" && chrome.runtime?.getURL) {
        this._snifferInjected = true;
        try {
          const scriptId = "mentari-injected-sniffer";
          if (!document.getElementById(scriptId)) {
            const s = document.createElement("script");
            s.id = scriptId;
            const isDist = chrome.runtime.getURL("manifest.json").includes("/dist/") || !chrome.runtime.getManifest().content_scripts?.[0]?.js?.[0]?.startsWith("dist/");
            s.src = chrome.runtime.getURL(isDist ? "content/main-sniffer.js" : "dist/content/main-sniffer.js");
            (document.head || document.documentElement).appendChild(s);
          }
        } catch (err) {
          console.log("[UnpamAuth] Fallback sniffer injection notice:", err.message);
        }
      }
      if (window.XMLHttpRequest && XMLHttpRequest.prototype.setRequestHeader) {
        const originalSetHeader = XMLHttpRequest.prototype.setRequestHeader;
        XMLHttpRequest.prototype.setRequestHeader = function(header, value) {
          if (header && typeof header === "string" && header.toLowerCase() === "authorization") {
            if (value && typeof value === "string" && value.includes("Bearer ")) {
              const token = value.split("Bearer ")[1]?.trim();
              if (token && token.startsWith("eyJ")) {
                self2._saveCapturedToken(token);
              }
            }
          }
          return originalSetHeader.apply(this, arguments);
        };
      }
      if (window.fetch) {
        const originalFetch = window.fetch;
        window.fetch = async function(resource, config) {
          try {
            if (config && config.headers) {
              let authHeader = null;
              if (config.headers instanceof Headers) {
                authHeader = config.headers.get("authorization") || config.headers.get("Authorization");
              } else if (typeof config.headers === "object") {
                authHeader = config.headers["authorization"] || config.headers["Authorization"];
              }
              if (authHeader && typeof authHeader === "string" && authHeader.includes("Bearer ")) {
                const token = authHeader.split("Bearer ")[1]?.trim();
                if (token && token.startsWith("eyJ")) {
                  self2._saveCapturedToken(token);
                }
              }
            }
          } catch {
          }
          return originalFetch.apply(this, arguments);
        };
      }
    },
    _extractJwtFromValue(val, keyName = "") {
      if (!val || typeof val !== "string") return null;
      let clean = val.trim();
      if (clean.startsWith('"') && clean.endsWith('"') || clean.startsWith("'") && clean.endsWith("'")) {
        clean = clean.slice(1, -1);
      }
      if (clean.startsWith("eyJ") && clean.split(".").length === 3) {
        return clean;
      }
      if (clean.includes("Bearer eyJ")) {
        const m = clean.match(/Bearer\s+(eyJ[a-zA-Z0-9_\-\.]+)/);
        if (m) return m[1];
      }
      if (clean.startsWith("[") && clean.endsWith("]")) {
        try {
          const arr = JSON.parse(clean);
          if (Array.isArray(arr)) {
            for (const item of arr) {
              if (typeof item === "string" && item.startsWith("eyJ") && item.split(".").length === 3) {
                return item;
              }
              if (item && typeof item === "object") {
                const candidates = [item.token, item.access_token, item.accessToken, item.jwt, item.access, item.authToken];
                for (const c of candidates) {
                  if (typeof c === "string" && c.startsWith("eyJ") && c.split(".").length === 3) {
                    return c;
                  }
                }
              }
            }
          }
        } catch {
        }
      }
      if (clean.startsWith("{") && clean.endsWith("}")) {
        try {
          const obj = JSON.parse(clean);
          const candidates = [obj.token, obj.access_token, obj.accessToken, obj.jwt, obj.access, obj.authToken];
          for (const c of candidates) {
            if (typeof c === "string" && c.startsWith("eyJ")) {
              return c;
            }
          }
        } catch {
        }
      }
      return null;
    },
    _saveCapturedToken(token) {
      if (!token || !this.isTokenValid(token)) return;
      const switchInfo = this._detectAccountSwitch(token);
      if (switchInfo) {
        this._clearStaleAccountSession();
      }
      this._cachedToken = token;
      if (typeof window !== "undefined") {
        window.lastAuthToken = token;
      }
      try {
        localStorage.setItem("mentari_auth_token", token);
      } catch {
      }
      Storage.set({ mentari_auth_token: token });
      if (switchInfo && typeof window !== "undefined") {
        try {
          window.dispatchEvent(new CustomEvent("mentari-account-switched", { detail: switchInfo }));
        } catch {
        }
      }
    }
  };
  if (typeof window !== "undefined") {
    UnpamAuth.installLiveSniffer();
  }

  // src/utils/theme.js
  var ThemeHelper = {
    detectSystemTheme() {
      try {
        if (typeof window !== "undefined" && window.matchMedia) {
          return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        }
      } catch {
      }
      return "light";
    },
    async getEffectiveTheme() {
      try {
        const res = await Storage.get("mentari_theme", { mentari_theme: null });
        const saved = res?.mentari_theme;
        if (saved === "light" || saved === "dark") {
          return saved;
        }
      } catch {
      }
      return this.detectSystemTheme();
    },
    async setManualTheme(theme) {
      if (theme !== "light" && theme !== "dark") return;
      await Storage.set({ mentari_theme: theme });
      try {
        window.dispatchEvent(new CustomEvent("mentari-theme-changed", { detail: { theme } }));
      } catch {
      }
    },
    watchTheme(callback) {
      if (typeof callback !== "function") return;
      try {
        if (typeof window !== "undefined" && window.matchMedia) {
          const mq = window.matchMedia("(prefers-color-scheme: dark)");
          const onMediaChange = async () => {
            const res = await Storage.get("mentari_theme", { mentari_theme: null });
            if (!res?.mentari_theme) {
              callback(this.detectSystemTheme());
            }
          };
          if (mq.addEventListener) mq.addEventListener("change", onMediaChange);
          else if (mq.addListener) mq.addListener(onMediaChange);
        }
      } catch {
      }
      try {
        window.addEventListener("mentari-theme-changed", (e) => {
          if (e.detail?.theme) callback(e.detail.theme);
        });
      } catch {
      }
      try {
        if (Storage.isContextValid() && chrome.storage?.onChanged) {
          chrome.storage.onChanged.addListener((changes, area) => {
            if (area === "local" && changes.mentari_theme?.newValue) {
              callback(changes.mentari_theme.newValue);
            }
          });
        }
      } catch {
      }
    }
  };
  function getBrandSvgMarkup(size = 20) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true">
    <path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5 0.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/>
  </svg>`;
  }

  // src/utils/toast.js
  var ToastManager = class {
    constructor() {
      this.host = null;
      this.shadow = null;
      this.container = null;
      this._init();
    }
    _init() {
      if (typeof document === "undefined") return;
      this.host = document.createElement("div");
      this.host.id = "mentari-toast-host";
      this.host.style.position = "fixed";
      this.host.style.top = "20px";
      this.host.style.right = "20px";
      this.host.style.zIndex = "2147483647";
      this.host.style.pointerEvents = "none";
      this.shadow = this.host.attachShadow({ mode: "closed" });
      const style = document.createElement("style");
      style.textContent = `
      .toast-container {
        display: flex;
        flex-direction: column;
        gap: 10px;
        max-width: 380px;
      }
      .toast-card {
        pointer-events: auto;
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 12px 16px;
        background: rgba(18, 18, 20, 0.95);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
        color: #f0f0f0;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 13px;
        line-height: 1.4;
        animation: slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        transition: opacity 0.25s ease, transform 0.25s ease;
      }
      .toast-card.hide {
        opacity: 0;
        transform: translateX(30px);
      }
      @keyframes slideIn {
        from { opacity: 0; transform: translateX(40px); }
        to { opacity: 1; transform: translateX(0); }
      }
      .toast-icon {
        flex-shrink: 0;
        width: 20px;
        height: 20px;
        margin-top: 1px;
      }
      .toast-content {
        flex-grow: 1;
      }
      .toast-title {
        font-weight: 600;
        font-size: 13px;
        margin-bottom: 2px;
        color: #fff;
      }
      .toast-message {
        color: #b0b3b8;
        font-size: 12px;
        word-break: break-word;
      }
      .toast-close {
        flex-shrink: 0;
        background: none;
        border: none;
        color: #777;
        cursor: pointer;
        padding: 0;
        margin-left: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: color 0.2s;
      }
      .toast-close:hover {
        color: #fff;
      }
      /* Variants */
      .toast-info { border-left: 3px solid #3b82f6; }
      .toast-info .toast-icon { color: #3b82f6; }
      .toast-success { border-left: 3px solid #10b981; }
      .toast-success .toast-icon { color: #10b981; }
      .toast-warning { border-left: 3px solid #f59e0b; }
      .toast-warning .toast-icon { color: #f59e0b; }
      .toast-error { border-left: 3px solid #ef4444; }
      .toast-error .toast-icon { color: #ef4444; }
      /* Light Theme */
      .toast-card.theme-light {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        box-shadow: 0 10px 28px rgba(15, 23, 42, 0.14);
        color: #0f172a;
      }
      .toast-card.theme-light .toast-title { color: #0f172a; }
      .toast-card.theme-light .toast-message { color: #475569; }
      .toast-card.theme-light .toast-close:hover { color: #0f172a; }
    `;
      this.container = document.createElement("div");
      this.container.className = "toast-container";
      this.shadow.appendChild(style);
      this.shadow.appendChild(this.container);
      const mount = () => {
        if (document.body && !document.getElementById("mentari-toast-host")) {
          document.body.appendChild(this.host);
        }
      };
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mount);
      } else {
        mount();
      }
    }
    _getIconSvg(type) {
      switch (type) {
        case "success":
          return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
        case "warning":
          return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
        case "error":
          return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
        default:
          return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
      }
    }
    show(options) {
      if (!this.container) return;
      if (document.body && !this.host.parentElement) {
        document.body.appendChild(this.host);
      }
      const {
        title = "",
        message = "",
        type = "info",
        // 'info' | 'success' | 'warning' | 'error'
        duration = 4500
      } = typeof options === "string" ? { message: options } : options;
      const card = document.createElement("div");
      const isLightSync = ThemeHelper.detectSystemTheme() === "light";
      card.className = `toast-card toast-${type} ${isLightSync ? "theme-light" : ""}`;
      ThemeHelper.getEffectiveTheme().then((t) => {
        card.classList.toggle("theme-light", t === "light");
      }).catch(() => {
      });
      card.innerHTML = `
      <div class="toast-icon">${this._getIconSvg(type)}</div>
      <div class="toast-content">
        ${title ? `<div class="toast-title">${title}</div>` : ""}
        <div class="toast-message">${message}</div>
      </div>
      <button class="toast-close" aria-label="Tutup">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
    `;
      const closeBtn = card.querySelector(".toast-close");
      const dismiss = () => {
        card.classList.add("hide");
        setTimeout(() => {
          if (card.parentElement) card.remove();
        }, 250);
      };
      closeBtn.addEventListener("click", dismiss);
      if (duration > 0) {
        setTimeout(dismiss, duration);
      }
      this.container.appendChild(card);
    }
    success(message, title = "Berhasil") {
      this.show({ title, message, type: "success" });
    }
    error(message, title = "Terjadi Kesalahan") {
      this.show({ title, message, type: "error", duration: 6e3 });
    }
    warning(message, title = "Perhatian") {
      this.show({ title, message, type: "warning" });
    }
    info(message, title = "Informasi") {
      this.show({ title, message, type: "info" });
    }
  };
  var Toast = new ToastManager();

  // src/utils/docx-generator.js
  var import_jszip = __toESM(require_jszip_min(), 1);
  function escapeXml(unsafe) {
    if (unsafe === null || unsafe === void 0) return "";
    return String(unsafe).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "");
  }
  function cleanMeetingTitle(meetingNum, sectionName) {
    const mNumStr = meetingNum !== null && meetingNum !== void 0 ? String(meetingNum).trim() : "";
    const sName = (sectionName || "").trim();
    if (!mNumStr && !sName) return "Pertemuan Forum Diskusi";
    if (!mNumStr) return sName;
    if (!sName) return `Pertemuan ${mNumStr}`;
    const regexExact = new RegExp(`^(?:Pertemuan|Meeting)\\s*0*${mNumStr}$`, "i");
    if (regexExact.test(sName)) {
      return `Pertemuan ${mNumStr}`;
    }
    const regexPrefix = new RegExp(`^(?:Pertemuan|Meeting)\\s*0*${mNumStr}\\s*[:\\-\u2013\u2014.]?\\s*`, "i");
    const cleanedSuffix = sName.replace(regexPrefix, "").trim();
    if (cleanedSuffix) {
      return `Pertemuan ${mNumStr} - ${cleanedSuffix}`;
    }
    return `Pertemuan ${mNumStr}`;
  }
  function parseInlineRuns(element, inheritedStyle = {}) {
    const runs = [];
    function traverse(node, currentStyle) {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent;
        if (text) {
          runs.push({
            text,
            bold: Boolean(currentStyle.bold),
            italic: Boolean(currentStyle.italic),
            underline: Boolean(currentStyle.underline),
            strike: Boolean(currentStyle.strike),
            fontSize: currentStyle.fontSize || 24,
            color: "000000"
          });
        }
        return;
      }
      if (node.nodeType === Node.ELEMENT_NODE) {
        const tag = node.tagName.toLowerCase();
        if (tag === "br") {
          runs.push({ text: "\n", isBreak: true });
          return;
        }
        const nextStyle = { ...currentStyle };
        if (tag === "strong" || tag === "b") nextStyle.bold = true;
        if (tag === "em" || tag === "i") nextStyle.italic = true;
        if (tag === "u") nextStyle.underline = true;
        if (tag === "s" || tag === "strike" || tag === "del") nextStyle.strike = true;
        for (const child of node.childNodes) {
          traverse(child, nextStyle);
        }
      }
    }
    for (const child of element.childNodes) {
      traverse(child, inheritedStyle);
    }
    return runs;
  }
  function createRunXml(run) {
    if (run.isBreak) {
      return "<w:r><w:br/></w:r>";
    }
    let rPr = "<w:rPr>";
    rPr += '<w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>';
    if (run.bold) rPr += "<w:b/>";
    if (run.italic) rPr += "<w:i/>";
    if (run.strike) rPr += "<w:strike/>";
    rPr += `<w:color w:val="${run.color || "000000"}"/>`;
    const sz = run.fontSize || 24;
    rPr += `<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/>`;
    if (run.underline) rPr += '<w:u w:val="single"/>';
    rPr += '<w:lang w:val="id-ID"/>';
    rPr += "</w:rPr>";
    return `<w:r>${rPr}<w:t xml:space="preserve">${escapeXml(run.text)}</w:t></w:r>`;
  }
  function createParagraphXml({
    text = "",
    runs = null,
    bold = false,
    italic = false,
    underline = false,
    fontSize = 24,
    align = "left",
    indentLeft = 0,
    hangingIndent = 0,
    spaceBefore = 60,
    spaceAfter = 60,
    lineSpacing = 360,
    borders = null,
    shading = null
  }) {
    let pPr = "<w:pPr>";
    if (borders) pPr += borders;
    if (shading) pPr += `<w:shd w:val="clear" w:color="auto" w:fill="${shading}"/>`;
    pPr += `<w:spacing w:before="${spaceBefore}" w:after="${spaceAfter}" w:line="${lineSpacing}" w:lineRule="auto"/>`;
    if (indentLeft > 0 || hangingIndent > 0) {
      pPr += `<w:ind ${indentLeft > 0 ? `w:left="${indentLeft}"` : ""} ${hangingIndent > 0 ? `w:hanging="${hangingIndent}"` : ""}/>`;
    }
    if (align && align !== "left") {
      pPr += `<w:jc w:val="${align}"/>`;
    }
    pPr += "</w:pPr>";
    let rXml = "";
    if (Array.isArray(runs) && runs.length > 0) {
      for (const run of runs) {
        rXml += createRunXml(run);
      }
    } else if (text) {
      rXml = createRunXml({ text, bold, italic, underline, fontSize, color: "000000" });
    }
    return `<w:p>${pPr}${rXml}</w:p>`;
  }
  function createTableXml(tableElement) {
    const rows = Array.from(tableElement.querySelectorAll("tr"));
    if (rows.length === 0) return "";
    let maxCols = 1;
    rows.forEach((r) => {
      const cells = r.querySelectorAll("th, td");
      if (cells.length > maxCols) maxCols = cells.length;
    });
    const totalWidth = 7937;
    const colWidth = Math.floor(totalWidth / maxCols);
    let gridXml = "<w:tblGrid>";
    for (let c = 0; c < maxCols; c++) {
      gridXml += `<w:gridCol w:w="${colWidth}"/>`;
    }
    gridXml += "</w:tblGrid>";
    let rowsXml = "";
    rows.forEach((row, rowIndex) => {
      const isHeadRow = rowIndex === 0 || row.closest("thead") !== null || row.querySelector("th") !== null;
      let trPr = "<w:trPr>";
      if (isHeadRow) trPr += "<w:tblHeader/>";
      trPr += "<w:cantSplit/></w:trPr>";
      let cellsXml = "";
      const cells = Array.from(row.querySelectorAll("th, td"));
      cells.forEach((cell) => {
        const isHeaderCell = isHeadRow || cell.tagName.toLowerCase() === "th";
        const cellRuns = parseInlineRuns(cell, {
          bold: isHeaderCell,
          fontSize: 22
          // 11pt standar tabel akademik
        });
        let tcPr = "<w:tcPr>";
        tcPr += `<w:tcW w:w="${colWidth}" w:type="dxa"/>`;
        if (isHeaderCell) {
          tcPr += '<w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/>';
        }
        tcPr += '<w:vAlign w:val="center"/>';
        tcPr += "</w:tcPr>";
        let cellPXml = "";
        if (cellRuns.length > 0) {
          cellPXml = createParagraphXml({
            runs: cellRuns,
            fontSize: 22,
            spaceBefore: 60,
            spaceAfter: 60,
            lineSpacing: 280,
            align: isHeaderCell ? "center" : "left"
          });
        } else {
          cellPXml = '<w:p><w:pPr><w:spacing w:before="60" w:after="60" w:line="280" w:lineRule="auto"/></w:pPr></w:p>';
        }
        cellsXml += `<w:tc>${tcPr}${cellPXml}</w:tc>`;
      });
      for (let c = cells.length; c < maxCols; c++) {
        cellsXml += `<w:tc><w:tcPr><w:tcW w:w="${colWidth}" w:type="dxa"/><w:vAlign w:val="center"/></w:tcPr><w:p><w:pPr><w:spacing w:before="60" w:after="60" w:line="280" w:lineRule="auto"/></w:pPr></w:p></w:tc>`;
      }
      rowsXml += `<w:tr>${trPr}${cellsXml}</w:tr>`;
    });
    return `
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="${totalWidth}" w:type="dxa"/>
        <w:jc w:val="center"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="6" w:space="0" w:color="333333"/>
          <w:bottom w:val="single" w:sz="6" w:space="0" w:color="333333"/>
          <w:left w:val="single" w:sz="4" w:space="0" w:color="CCCCCC"/>
          <w:right w:val="single" w:sz="4" w:space="0" w:color="CCCCCC"/>
          <w:insideH w:val="single" w:sz="4" w:space="0" w:color="CCCCCC"/>
          <w:insideV w:val="single" w:sz="4" w:space="0" w:color="CCCCCC"/>
        </w:tblBorders>
        <w:tblCellMar>
          <w:top w:w="120" w:type="dxa"/>
          <w:left w:w="160" w:type="dxa"/>
          <w:bottom w:w="120" w:type="dxa"/>
          <w:right w:w="160" w:type="dxa"/>
        </w:tblCellMar>
        <w:tblLayout w:type="autofit"/>
      </w:tblPr>
      ${gridXml}
      ${rowsXml}
    </w:tbl>
    <w:p><w:pPr><w:spacing w:before="60" w:after="80" w:line="360" w:lineRule="auto"/></w:pPr></w:p>
  `;
  }
  function createAnswerBoxXml() {
    return `
    <w:p>
      <w:pPr>
        <w:spacing w:before="140" w:after="60" w:line="360" w:lineRule="auto"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/>
          <w:b/>
          <w:sz w:val="24"/>
          <w:color w:val="000000"/>
        </w:rPr>
        <w:t>Lembar Jawaban Mahasiswa :</w:t>
      </w:r>
    </w:p>
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="7937" w:type="dxa"/>
        <w:jc w:val="center"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="6" w:space="0" w:color="999999"/>
          <w:left w:val="single" w:sz="6" w:space="0" w:color="999999"/>
          <w:bottom w:val="single" w:sz="6" w:space="0" w:color="999999"/>
          <w:right w:val="single" w:sz="6" w:space="0" w:color="999999"/>
        </w:tblBorders>
        <w:tblCellMar>
          <w:top w:w="160" w:type="dxa"/>
          <w:left w:w="200" w:type="dxa"/>
          <w:bottom w:w="160" w:type="dxa"/>
          <w:right w:w="200" w:type="dxa"/>
        </w:tblCellMar>
        <w:tblLayout w:type="autofit"/>
      </w:tblPr>
      <w:tblGrid>
        <w:gridCol w:w="7937"/>
      </w:tblGrid>
      <w:tr>
        <w:trPr><w:cantSplit/></w:trPr>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="7937" w:type="dxa"/>
            <w:shd w:val="clear" w:color="auto" w:fill="FAFAFA"/>
          </w:tcPr>
          <w:p>
            <w:pPr>
              <w:spacing w:before="60" w:after="60" w:line="360" w:lineRule="auto"/>
            </w:pPr>
            <w:r>
              <w:rPr>
                <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/>
                <w:i/>
                <w:sz w:val="22"/>
                <w:color w:val="666666"/>
              </w:rPr>
              <w:t xml:space="preserve">[Ketik atau tuliskan tanggapan / jawaban Anda di sini]</w:t>
            </w:r>
          </w:p>
          <w:p><w:pPr><w:spacing w:before="60" w:after="60" w:line="360" w:lineRule="auto"/></w:pPr></w:p>
          <w:p><w:pPr><w:spacing w:before="60" w:after="60" w:line="360" w:lineRule="auto"/></w:pPr></w:p>
          <w:p><w:pPr><w:spacing w:before="60" w:after="60" w:line="360" w:lineRule="auto"/></w:pPr></w:p>
        </w:tc>
      </w:tr>
    </w:tbl>
    <w:p><w:pPr><w:spacing w:before="120" w:after="120" w:line="360" w:lineRule="auto"/></w:pPr></w:p>
  `;
  }
  function convertHtmlToOpenXml(html) {
    if (!html || typeof html !== "string") {
      return createParagraphXml({ text: "(Tidak ada materi atau instruksi soal terlampir dari dosen)", italic: true });
    }
    let contentHtml = html;
    if (!/<[a-z][\s\S]*>/i.test(contentHtml)) {
      contentHtml = contentHtml.split("\n").map((line) => line.trim()).filter((line) => line.length > 0).map((line) => `<p>${line}</p>`).join("");
    }
    const parser = new DOMParser();
    const doc = parser.parseFromString(contentHtml, "text/html");
    const body = doc.body;
    let outXml = "";
    for (const node of body.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) {
        const txt = node.textContent.trim();
        if (txt) {
          outXml += createParagraphXml({ text: txt, fontSize: 24, spaceBefore: 40, spaceAfter: 60, lineSpacing: 360 });
        }
        continue;
      }
      if (node.nodeType === Node.ELEMENT_NODE) {
        const tag = node.tagName.toLowerCase();
        if (/^h[1-6]$/.test(tag)) {
          const hRuns = parseInlineRuns(node, { bold: true, fontSize: 26 });
          outXml += createParagraphXml({
            runs: hRuns,
            bold: true,
            fontSize: 26,
            spaceBefore: 180,
            spaceAfter: 80,
            lineSpacing: 360
          });
          continue;
        }
        if (tag === "table") {
          outXml += createTableXml(node);
          continue;
        }
        if (tag === "figure" && node.querySelector("table")) {
          outXml += createTableXml(node.querySelector("table"));
          continue;
        }
        if (tag === "ul") {
          const items = Array.from(node.querySelectorAll("li"));
          items.forEach((li) => {
            let liRuns = parseInlineRuns(li);
            if (liRuns.length > 0 && liRuns[0].text) {
              liRuns[0].text = liRuns[0].text.replace(/^[•\-\*]\s*/, "");
            }
            const bulletRun = { text: "\u2022 ", bold: true, fontSize: 24, color: "000000" };
            outXml += createParagraphXml({
              runs: [bulletRun, ...liRuns],
              fontSize: 24,
              indentLeft: 480,
              hangingIndent: 280,
              spaceBefore: 40,
              spaceAfter: 40,
              lineSpacing: 360
            });
          });
          continue;
        }
        if (tag === "ol") {
          const items = Array.from(node.querySelectorAll("li"));
          items.forEach((li, idx) => {
            let liRuns = parseInlineRuns(li);
            if (liRuns.length > 0 && liRuns[0].text) {
              liRuns[0].text = liRuns[0].text.replace(/^\d+[\.\)]\s*/, "");
            }
            const numRun = { text: `${idx + 1}. `, bold: true, fontSize: 24, color: "000000" };
            outXml += createParagraphXml({
              runs: [numRun, ...liRuns],
              fontSize: 24,
              indentLeft: 480,
              hangingIndent: 280,
              spaceBefore: 40,
              spaceAfter: 40,
              lineSpacing: 360
            });
          });
          continue;
        }
        if (tag === "blockquote") {
          const bqRuns = parseInlineRuns(node, { italic: true, fontSize: 24 });
          outXml += createParagraphXml({
            runs: bqRuns,
            italic: true,
            fontSize: 24,
            indentLeft: 567,
            // 1cm indent
            spaceBefore: 80,
            spaceAfter: 80,
            lineSpacing: 360
          });
          continue;
        }
        if (tag === "p" || tag === "div") {
          const innerTable = node.querySelector("table");
          if (innerTable) {
            outXml += createTableXml(innerTable);
            continue;
          }
          const textContent = node.textContent.trim();
          if (!textContent) continue;
          const isHeadingPattern = /^[A-Z]\.\s+|^[0-9]{1,2}\.\s+[A-Za-z]|^(?:BAB|BAGIAN|TOPIK|KASUS|LATIHAN|PETUNJUK|KRITERIA)\s+[IVX0-9A-Z]*/i.test(textContent);
          const hasBoldChild = node.querySelector("strong, b") !== null;
          const isShortHeader = textContent.length <= 100;
          if (isHeadingPattern && (hasBoldChild || isShortHeader)) {
            const headRuns = parseInlineRuns(node, { bold: true, fontSize: 26 });
            outXml += createParagraphXml({
              runs: headRuns,
              bold: true,
              fontSize: 26,
              spaceBefore: 180,
              spaceAfter: 80,
              lineSpacing: 360
            });
          } else {
            const pRuns = parseInlineRuns(node, { fontSize: 24 });
            outXml += createParagraphXml({
              runs: pRuns,
              fontSize: 24,
              spaceBefore: 40,
              spaceAfter: 60,
              lineSpacing: 360
            });
          }
          continue;
        }
      }
    }
    return outXml || createParagraphXml({ text: "(Konten materi kosong)", italic: true });
  }
  var DocxGenerator = class {
    /**
     * Bangun dokumen Word Rekap Tugas Forum Diskusi
     * @param {Object} data
     * @param {string} data.studentName
     * @param {string} data.studentNim
     * @param {string} data.dateString
     * @param {Array}  data.courses
     * @returns {Promise<Blob>}
     */
    static async generateForumRecap({ studentName, studentNim, dateString, courses }) {
      const zip = new import_jszip.default();
      zip.file(
        "[Content_Types].xml",
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`
      );
      zip.file(
        "_rels/.rels",
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`
      );
      zip.file(
        "word/_rels/document.xml.rels",
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`
      );
      zip.file(
        "word/styles.xml",
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Times New Roman" w:eastAsia="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
        <w:sz w:val="24"/>
        <w:color w:val="000000"/>
        <w:lang w:val="id-ID"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr>
        <w:spacing w:before="60" w:after="60" w:line="360" w:lineRule="auto"/>
      </w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:qFormat/>
    <w:pPr>
      <w:spacing w:before="60" w:after="60" w:line="360" w:lineRule="auto"/>
    </w:pPr>
    <w:rPr>
      <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/>
      <w:sz w:val="24"/>
      <w:color w:val="000000"/>
    </w:rPr>
  </w:style>
</w:styles>`
      );
      let bodyXml = "";
      bodyXml += createParagraphXml({
        text: "REKAP TUGAS FORUM DISKUSI",
        bold: true,
        fontSize: 30,
        // 15pt
        align: "center",
        spaceBefore: 0,
        spaceAfter: 40
      });
      bodyXml += createParagraphXml({
        text: "UNIVERSITAS PAMULANG",
        bold: true,
        fontSize: 26,
        // 13pt
        align: "center",
        spaceBefore: 0,
        spaceAfter: 160
      });
      bodyXml += createParagraphXml({
        text: "\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550",
        bold: true,
        align: "center",
        fontSize: 20,
        spaceBefore: 0,
        spaceAfter: 160
      });
      bodyXml += createParagraphXml({
        runs: [
          { text: "Nama Mahasiswa : ", bold: true },
          { text: studentName || "Mahasiswa UNPAM" }
        ],
        fontSize: 24,
        spaceBefore: 40,
        spaceAfter: 40
      });
      bodyXml += createParagraphXml({
        runs: [
          { text: "NIM            : ", bold: true },
          { text: studentNim || "-" }
        ],
        fontSize: 24,
        spaceBefore: 40,
        spaceAfter: 40
      });
      bodyXml += createParagraphXml({
        runs: [
          { text: "Tanggal Rekap  : ", bold: true },
          { text: dateString || (/* @__PURE__ */ new Date()).toLocaleDateString("id-ID") }
        ],
        fontSize: 24,
        spaceBefore: 40,
        spaceAfter: 40
      });
      bodyXml += createParagraphXml({
        runs: [
          { text: "Status Tugas   : ", bold: true },
          { text: "Belum Dikerjakan / Belum Dijawab" }
        ],
        fontSize: 24,
        spaceBefore: 40,
        spaceAfter: 240
      });
      let courseIndex = 1;
      for (const course of courses) {
        if (!course.meetings || course.meetings.length === 0) continue;
        const courseTitleDisplay = `${courseIndex}. ${course.courseTitle || course.courseCode || "Mata Kuliah"}`;
        bodyXml += createParagraphXml({
          text: courseTitleDisplay,
          bold: true,
          fontSize: 28,
          // 14pt
          spaceBefore: 280,
          spaceAfter: 120
        });
        if (course.lecturerName) {
          bodyXml += createParagraphXml({
            runs: [
              { text: "Dosen Pengampu: ", bold: true, italic: true },
              { text: course.lecturerName, italic: true }
            ],
            fontSize: 22,
            spaceBefore: 20,
            spaceAfter: 80
          });
        }
        for (const meeting of course.meetings) {
          const meetingTitle = cleanMeetingTitle(meeting.meetingNum, meeting.sectionName);
          bodyXml += createParagraphXml({
            text: meetingTitle,
            bold: true,
            fontSize: 26,
            // 13pt
            spaceBefore: 160,
            spaceAfter: 80
          });
          if (meeting.topicTitle) {
            bodyXml += createParagraphXml({
              runs: [
                { text: "Topik: ", bold: true, italic: true },
                { text: meeting.topicTitle, italic: true }
              ],
              fontSize: 24,
              spaceBefore: 40,
              spaceAfter: 60
            });
          }
          bodyXml += createParagraphXml({
            text: "Instruksi & Soal Forum Diskusi :",
            bold: true,
            fontSize: 24,
            spaceBefore: 80,
            spaceAfter: 40
          });
          const rawContent = meeting.rawMessage || meeting.forumContent || "";
          bodyXml += convertHtmlToOpenXml(rawContent);
          bodyXml += createAnswerBoxXml();
        }
        courseIndex++;
      }
      const sectPr = `<w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="2268" w:right="1701" w:bottom="1701" w:left="2268" w:header="720" w:footer="720" w:gutter="0"/>
      <w:cols w:space="720"/>
      <w:docGrid w:linePitch="360"/>
    </w:sectPr>`;
      const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${bodyXml}
    ${sectPr}
  </w:body>
</w:document>`;
      zip.file("word/document.xml", documentXml);
      return await zip.generateAsync({
        type: "blob",
        mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        compression: "DEFLATE",
        compressionOptions: { level: 6 }
      });
    }
    /**
     * Unduh file blob di browser dengan nama file yang ditentukan
     */
    static downloadFile(blob, fileName) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 1200);
    }
    /**
     * Format hari dan tanggal bahasa Indonesia untuk nama file dan isi dokumen
     * Contoh: 'Senin, 28 September 2026'
     */
    static getIndonesianDayAndDate(date = /* @__PURE__ */ new Date()) {
      try {
        return new Intl.DateTimeFormat("id-ID", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(date);
      } catch {
        return date.toLocaleDateString("id-ID");
      }
    }
    /**
     * Sanitasi string agar aman dijadikan nama file di Windows/Mac/Linux
     */
    static sanitizeFileName(name) {
      if (!name) return "Mahasiswa";
      return name.replace(/[\\/*?:"<>|]/g, "").replace(/\s+/g, " ").trim();
    }
  };

  // src/utils/md-generator.js
  var MarkdownGenerator = class _MarkdownGenerator {
    /**
     * Mengonversi HTML mentah forum (termasuk tag tabel, list, formatting) ke Markdown bersih
     */
    static htmlToMarkdown(html) {
      if (!html || typeof html !== "string") return "";
      if (!/<[a-z][\s\S]*>/i.test(html)) {
        return html.trim();
      }
      const doc = new DOMParser().parseFromString(html, "text/html");
      const body = doc.body;
      const processNode = (node) => {
        if (!node) return "";
        if (node.nodeType === Node.TEXT_NODE) {
          return node.textContent.replace(/\u00a0/g, " ");
        }
        if (node.nodeType === Node.ELEMENT_NODE) {
          const tag = node.tagName.toLowerCase();
          if (/^h[1-6]$/.test(tag)) {
            const level = parseInt(tag[1], 10);
            const prefix = "#".repeat(level) + " ";
            const content = Array.from(node.childNodes).map(processNode).join("").trim();
            return content ? `

${prefix}${content}

` : "";
          }
          if (tag === "p") {
            const content = Array.from(node.childNodes).map(processNode).join("").trim();
            return content ? `

${content}

` : "";
          }
          if (tag === "br") {
            return "\n";
          }
          if (tag === "hr") {
            return "\n\n---\n\n";
          }
          if (tag === "strong" || tag === "b") {
            const content = Array.from(node.childNodes).map(processNode).join("").trim();
            return content ? `**${content}**` : "";
          }
          if (tag === "em" || tag === "i") {
            const content = Array.from(node.childNodes).map(processNode).join("").trim();
            return content ? `*${content}*` : "";
          }
          if (tag === "del" || tag === "s" || tag === "strike") {
            const content = Array.from(node.childNodes).map(processNode).join("").trim();
            return content ? `~~${content}~~` : "";
          }
          if (tag === "code") {
            const content = Array.from(node.childNodes).map(processNode).join("");
            return `\`${content}\``;
          }
          if (tag === "pre") {
            const content = node.textContent || "";
            return `
\`\`\`
${content.trim()}
\`\`\`
`;
          }
          if (tag === "blockquote") {
            const content = Array.from(node.childNodes).map(processNode).join("").trim();
            return content ? `

> ${content.replace(/\n/g, "\n> ")}

` : "";
          }
          if (tag === "a") {
            const href = node.getAttribute("href") || "";
            const text = Array.from(node.childNodes).map(processNode).join("").trim() || href;
            return href ? `[${text}](${href})` : text;
          }
          if (tag === "ul") {
            const items = Array.from(node.children).filter((c) => c.tagName.toLowerCase() === "li").map((li) => `- ${Array.from(li.childNodes).map(processNode).join("").trim()}`).join("\n");
            return items ? `

${items}

` : "";
          }
          if (tag === "ol") {
            let idx = 1;
            const items = Array.from(node.children).filter((c) => c.tagName.toLowerCase() === "li").map((li) => `${idx++}. ${Array.from(li.childNodes).map(processNode).join("").trim()}`).join("\n");
            return items ? `

${items}

` : "";
          }
          if (tag === "li") {
            return Array.from(node.childNodes).map(processNode).join("").trim();
          }
          if (tag === "table") {
            return _MarkdownGenerator._tableToMarkdown(node);
          }
          return Array.from(node.childNodes).map(processNode).join("");
        }
        return "";
      };
      let md = processNode(body);
      md = md.replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
      return md;
    }
    /**
     * Mengonversi elemen table DOM menjadi format tabel Markdown (GFM)
     */
    static _tableToMarkdown(tableEl) {
      const rows = Array.from(tableEl.querySelectorAll("tr"));
      if (rows.length === 0) return "";
      const grid = [];
      let maxCols = 0;
      for (const row of rows) {
        const cells = Array.from(row.querySelectorAll("th, td")).map((cell) => {
          return (cell.textContent || "").replace(/[\r\n]+/g, " ").replace(/\|/g, "\\|").trim();
        });
        if (cells.length > 0) {
          if (cells.length > maxCols) maxCols = cells.length;
          grid.push(cells);
        }
      }
      if (grid.length === 0 || maxCols === 0) return "";
      for (const row of grid) {
        while (row.length < maxCols) {
          row.push("");
        }
      }
      const header = grid[0];
      const separator = Array(maxCols).fill("---");
      const dataRows = grid.slice(1);
      const formatRow = (r) => `| ${r.join(" | ")} |`;
      let out = "\n\n" + formatRow(header) + "\n" + formatRow(separator);
      for (const dr of dataRows) {
        out += "\n" + formatRow(dr);
      }
      out += "\n\n";
      return out;
    }
    /**
     * Membersihkan judul pertemuan agar bebas redundansi
     */
    static cleanMeetingTitle(meetingNum, sectionName) {
      const mNumStr = meetingNum !== null && meetingNum !== void 0 ? String(meetingNum).trim() : "";
      const sName = (sectionName || "").trim();
      if (!mNumStr && !sName) return "Pertemuan Forum Diskusi";
      if (!mNumStr) return sName;
      if (!sName) return `Pertemuan ${mNumStr}`;
      const regexExact = new RegExp(`^(?:Pertemuan|Meeting)\\s*0*${mNumStr}$`, "i");
      if (regexExact.test(sName)) {
        return `Pertemuan ${mNumStr}`;
      }
      const regexPrefix = new RegExp(`^(?:Pertemuan|Meeting)\\s*0*${mNumStr}\\s*[:\\-\u2013\u2014.]?\\s*`, "i");
      const cleanedSuffix = sName.replace(regexPrefix, "").trim();
      if (cleanedSuffix) {
        return `Pertemuan ${mNumStr} - ${cleanedSuffix}`;
      }
      return `Pertemuan ${mNumStr}`;
    }
    /**
     * Menghasilkan dokumen Markdown lengkap dari kumpulan data forum
     */
    static generateForumRecap({ studentName, studentNim, dateString, courses }) {
      let md = "";
      const now = /* @__PURE__ */ new Date();
      const hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const timeFormatted = `${String(hours).padStart(2, "0")}:${minutes} WIB`;
      let greetingSuggestion = "Selamat Pagi";
      if (hours >= 11 && hours < 15) {
        greetingSuggestion = "Selamat Siang";
      } else if (hours >= 15 && (hours < 18 || hours === 18 && now.getMinutes() < 30)) {
        greetingSuggestion = "Selamat Sore";
      } else {
        greetingSuggestion = "Selamat Malam";
      }
      md += `# REKAP TUGAS FORUM DISKUSI MENTARI UNPAM

`;
      md += `> **Metadata Dokumen:**
`;
      md += `> - **Mahasiswa**: ${studentName || "Mahasiswa UNPAM"}
`;
      md += `> - **NIM**: ${studentNim || "-"}
`;
      md += `> - **Tanggal Rekap**: ${dateString || (/* @__PURE__ */ new Date()).toLocaleDateString("id-ID")}
`;
      md += `> - **Waktu Lokal Mahasiswa**: ${timeFormatted} (Rekomendasi Sapaan: ${greetingSuggestion})
`;
      let totalTasks = 0;
      (courses || []).forEach((c) => {
        totalTasks += (c.meetings || []).length;
      });
      md += `> - **Total Tugas Menunggu**: ${totalTasks} Forum

`;
      md += `> **PANDUAN & KETENTUAN INSTRUKSI AI (SYSTEM CONTEXT):**
`;
      md += `> Anda bertindak sebagai mahasiswa akademis berwawasan kritis, beretika ilmiah tinggi, dan menulis dengan gaya manusia alami (human-written style). Selesaikan seluruh tugas forum diskusi LMS Mentari UNPAM di bawah ini dengan mematuhi **KETENTUAN WAJIB** berikut:
`;
      md += `>
`;
      md += `> 1. **ANTI-HALUSINASI, ANTI-AI SLOP & ZERO CHAT PREAMBLE:**
`;
      md += `>    - **Dilarang Halusinasi Teori, Regulasi, & Referensi**: Teori, konsep, undang-undang/regulasi (Permen/UU), dan fakta ilmiah WAJIB akurat dan nyata. DILARANG MENGARANG nomor regulasi fiktif (seperti mengarang peraturan kementerian fiktif yang dicocokkan dengan tahun berjalan) atau membuat tautan URL palsu! Gunakan buku teks ilmiah nyata atau regulasi yang benar-benar sah berlaku di Indonesia.
`;
      md += `>    - **Dilarang Keras Chat Slop / Basa-Basi**: DILARANG menambahkan kalimat sapaan santai ('Halo...', 'Semangat ya...', dll), komentar penjelasan sebelum draf, atau catatan penutup yang tidak diminta. LANGSUNG sajikan draf format yang diminta.
`;
      md += `>    - **Gaya Alami Manusia**: Hindari struktur jawaban kaku atau template robotik. Buat kalimat mengalir luwes, kritis, berbobot, dan mencerminkan pemikiran orisinal mahasiswa berwawasan tinggi.
`;
      md += `>
`;
      md += `> 2. **KEPADATAN & PENGGUNAAN BAHASA:**
`;
      md += `>    - **Padat, Ringkas, dan Jelas**: Jawaban tidak boleh bertele-tele atau panjang berbusa-busa. Sampaikan argumen secara to the point, lugas, dan memiliki dasar analisis yang kuat.
`;
      md += `>    - **Batasi Istilah Asing**: Utamakan Bahasa Indonesia baku sesuai EYD/PUEBI. Jangan menyisipkan istilah asing (bahasa Inggris atau serapan baru) jika dalam pertanyaan atau petunjuk dosen tidak menggunakan istilah tersebut. Gunakan padanan bahasa Indonesia yang lazim.
`;
      md += `>
`;
      md += `> 3. **PRIORITAS SUMBER MATERI RUJUKAN (JIKA DILAMPIRKAN):**
`;
      md += `>    - Jika mahasiswa melampirkan berkas materi kuliah (PDF, PPT, dokumen Word, modul, ringkasan, atau gambar), jawaban **WAJIB** mengacu dan diutamakan bersumber dari materi yang dilampirkan tersebut.
`;
      md += `>
`;
      md += `> 4. **FORMAT INTERAKSI FORUM DISKUSI (TERPISAH & SIAP DISALIN PER SUBMIT):**
`;
      md += `>    Untuk setiap pertemuan di bawah ini, susun draf respons terpisah yang siap di-copas langsung ke LMS sesuai aturan ketat berikut:
`;
      md += `>
`;
      md += `>    - **Format 1: Menjawab Forum Dosen (1 Submisi Utuh per Pertemuan)**
`;
      md += `>      *PENTING*: Seluruh pertanyaan/soal dalam 1 pertemuan dijawab dalam SATU kesatuan respons utuh. Secara default gunakan SATU salam pembuka tanpa salam ganda (contoh: langsung 'Assalamu'alaikum Wr. Wb. Selamat...'). NAMUN, jika aturan khusus dosen pada forum bersangkutan secara tegas meminta mengawali dengan kata 'Salam' (misalnya instruksi dosen: 'Awali dengan tulisan Salam'), maka PATUHI instruksi dosen tersebut dan tuliskan 'Salam' sesuai permintaan dosen \u2014 aturan khusus dosen selalu menang di atas aturan umum ini:
`;
      md += `>      \`\`\`text
`;
      md += `>      Assalamu'alaikum Wr. Wb. Selamat (Pagi/Siang/Sore/Malam) [Bapak/Ibu Nama Dosen]
`;
      md += `>      Izin Menanggapi Forum di atas [sesuaikan perkenalan nama panggilan jika ada aturan khusus dosen]:
`;
      md += `>
`;
      md += `>      1. [Jawaban Soal/Poin 1: Padat, analitis, to the point]
`;
      md += `>      [... Lanjutkan penomoran 2, 3, dst. mengikuti persis nomor butir soal dosen]
`;
      md += `>
`;
      md += `>      [Daftar Referensi Ilmiah nyata jika diinstruksikan oleh dosen]
`;
      md += `>
`;
      md += `>      Terima kasih
`;
      md += `>      \`\`\`
`;
      md += `>      *(ATURAN MUTLAK PENOMORAN 1:1 SESUAI SOAL DOSEN)*: 
`;
      md += `>      - Jumlah dan nomor urut jawaban **WAJIB PERSIS SAMA (1:1)** dengan butir nomor soal yang tertera pada petunjuk dosen.
`;
      md += `>      - **DILARANG MEMECAH 1 SOAL MENJADI 2 NOMOR UTUH**. Jika dosen memberikan 2 butir soal (Soal 1 dan Soal 2), maka jawaban Anda **HANYA BOLEH TERDIRI DARI NOMOR 1 DAN NOMOR 2**. Sub-pertanyaan di dalam soal 1 (misal analisis kekurangan dan perbaikannya) wajib dijawab di dalam nomor 1 yang sama (gunakan alinea baru atau sub-poin a, b, BUKAN menaikkannya menjadi nomor baru sehingga membuat total soal menjadi 3!).
`;
      md += `>      - Dilarang membatasi hanya 2 soal jika soal dosen ada 3 atau lebih, dan dilarang menambah nomor fiktif jika soal dosen hanya ada 1 atau 2.
`;
      md += `>      *(Catatan Nama Dosen: Gunakan Nama Dosen Pengampu yang tercantum pada metadata mata kuliah/pertemuan di bawah. Jika tertulis [Bapak/Ibu Dosen Pengampu], gunakan sapaan sopan: "Bapak/Ibu Dosen").*
`;
      md += `>
`;
      md += `>    - **Format 2: Bertanya kepada Dosen atau Teman di Forum (TANPA SALAM)**
`;
      md += `>      *PENTING*: DILARANG menambahkan ucapan salam atau sapaan ganda. Langsung awali dengan kata izin bertanya:
`;
      md += `>      \`\`\`text
`;
      md += `>      Izin bertanya [Bapak/Ibu Dosen / Teman-teman]:
`;
      md += `>      [Pertanyaan akademik kritis, analitis, dan berbobot yang relevan dengan topik materi pertemuan guna membuka ruang diskusi produktif]
`;
      md += `>      Terima kasih
`;
      md += `>      \`\`\`
`;
      md += `>
`;
      md += `>    - **Format 3: Menjawab / Menanggapi Pertanyaan Teman di Forum (HANYA JIKA ADA PERTANYAAN TEMAN)**
`;
      md += `>      *PENTING*: Format ini HANYA dibuat jika mahasiswa menyertakan/mengirimkan teks pertanyaan dari rekan mahasiswa yang ingin dijawab. Jika mahasiswa TIDAK melampirkan pertanyaan teman, DILARANG mengarang pertanyaan fiktif atau membuat jawaban palsu! Cukup cantumkan keterangan:
`;
      md += `>      *(Format 3 akan dibuat otomatis saat Anda menyertakan teks pertanyaan dari rekan forum yang ingin ditanggapi)*
`;
      md += `>      Jika mahasiswa menyertakan pertanyaan teman, susun jawabannya TANPA SALAM persis dengan struktur:
`;
      md += `>      \`\`\`text
`;
      md += `>      Izin menjawab [Nama Rekan Mahasiswa / Rekan]:
`;
      md += `>      [Tanggapan solutif, argumentatif, dan konstruktif terhadap pertanyaan rekan tersebut]
`;
      md += `>      Terima kasih
`;
      md += `>      \`\`\`
`;
      md += `>
`;
      md += `> 5. **PENENTUAN WAKTU SAPAAN (WAKTU LOKAL MAHASISWA - ZONA INDONESIA / WIB):**
`;
      md += `>    - **Dilarang Keras** menggunakan zona waktu server asal AI (seperti server Amerika Serikat, China, atau UTC) yang dapat menyebabkan salah ucapan waktu.
`;
      md += `>    - Sapaan waktu (\`Selamat Pagi\` / \`Selamat Siang\` / \`Selamat Sore\` / \`Selamat Malam\`) WAJIB mengacu pada **Waktu Lokal Mahasiswa di Indonesia (Zona Waktu Indonesia Barat / WIB - UTC+7)** saat pengerjaan berlangsung.
`;
      md += `>    - Gunakan waktu dan rekomendasi sapaan yang tertera pada baris **Waktu Lokal Mahasiswa** di bagian Metadata Dokumen di atas sebagai acuan utama waktu mahasiswa.
`;
      md += `>    - Acuan pembagian waktu lokal mahasiswa (WIB):
`;
      md += `>      * Pukul 05.00 \u2013 10.59 WIB: \`Selamat Pagi\`
`;
      md += `>      * Pukul 11.00 \u2013 14.59 WIB: \`Selamat Siang\`
`;
      md += `>      * Pukul 15.00 \u2013 18.29 WIB: \`Selamat Sore\`
`;
      md += `>      * Pukul 18.30 \u2013 04.59 WIB: \`Selamat Malam\`
`;
      md += `>
`;
      md += `> 6. **KEPATUHAN PENUH PADA ATURAN DOSEN:**
`;
      md += `>    - Baca dan ikuti setiap butir instruksi atau aturan spesifik yang diberikan oleh dosen pada masing-masing forum secara cermat tanpa ada yang terlewat (seperti penggunaan nama panggilan mahasiswa, format penomoran, aturan huruf kapital, penggunaan kata 'Salam' jika diminta dosen, dan referensi). **Jika aturan dosen bertentangan dengan aturan umum prompt ini, SELALU PRIORITASKAN ATURAN DOSEN.**

`;
      md += `---

`;
      (courses || []).forEach((course, cIdx) => {
        const cCode = course.courseCode ? ` (${course.courseCode})` : "";
        const dosenName = course.lecturerName ? course.lecturerName.trim() : "";
        md += `## ${cIdx + 1}. Mata Kuliah: ${course.courseTitle || "Mata Kuliah"}${cCode}
`;
        if (dosenName) {
          md += `> - **Dosen Pengampu**: ${dosenName}

`;
        } else {
          md += `> - **Dosen Pengampu**: *[Bapak/Ibu Dosen Pengampu]*

`;
        }
        const meetings = course.meetings || [];
        if (meetings.length === 0) {
          md += `*Tidak ada tugas forum pending untuk mata kuliah ini.*

`;
        } else {
          meetings.forEach((m, mIdx) => {
            const meetHeading = _MarkdownGenerator.cleanMeetingTitle(m.meetingNum, m.sectionName);
            md += `### ${mIdx + 1}.1. ${meetHeading}
`;
            if (m.lecturerName && m.lecturerName.trim() && m.lecturerName.trim() !== dosenName) {
              md += `> - **Dosen Pertemuan**: ${m.lecturerName.trim()}
`;
            }
            if (m.topicTitle && m.topicTitle.trim()) {
              md += `**Topik Diskusi**: *${m.topicTitle.trim()}*

`;
            } else {
              md += `
`;
            }
            const questionMd = _MarkdownGenerator.htmlToMarkdown(m.rawMessage || "");
            md += `#### Petunjuk & Soal Diskusi:
`;
            if (questionMd) {
              md += `${questionMd}

`;
            } else {
              md += `*Tidak ada teks petunjuk eksplisit dari dosen (silakan cek modul terkait).*

`;
            }
            md += `---

`;
          });
        }
      });
      return md;
    }
    /**
     * Salin teks markdown ke clipboard pengguna secara aman
     */
    static async copyToClipboard(text) {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand("copy");
        textArea.remove();
        return true;
      } catch {
        textArea.remove();
        return false;
      }
    }
    /**
     * Unduh file Markdown (.md) sebagai blob
     */
    static downloadFile(content, fileName) {
      const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 1200);
    }
  };

  // src/utils/exam-parser.js
  var INDONESIAN_MONTHS = {
    januari: 0,
    jan: 0,
    februari: 1,
    pebruari: 1,
    feb: 1,
    maret: 2,
    mar: 2,
    april: 3,
    apr: 3,
    mei: 4,
    juni: 5,
    jun: 5,
    juli: 6,
    jul: 6,
    agustus: 7,
    agu: 7,
    agt: 7,
    agst: 7,
    september: 8,
    sep: 8,
    sept: 8,
    oktober: 9,
    okt: 9,
    november: 10,
    nopember: 10,
    nov: 10,
    desember: 11,
    des: 11
  };
  var MONTH_NAMES_ID = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember"
  ];
  function classifyExamSection(section) {
    if (!section || typeof section !== "object") return null;
    const code = String(section.kode_section || "").trim().toUpperCase();
    const name = String(section.nama_section || "").trim().toUpperCase();
    const combined = `${code} ${name}`;
    if (/\bUAS\b/.test(combined) || combined.includes("UJIAN AKHIR SEMESTER")) {
      return "UAS";
    }
    if (/\bUTS\b/.test(combined) || combined.includes("UJIAN TENGAH SEMESTER")) {
      return "UTS";
    }
    return null;
  }
  function formatSemesterCode(code) {
    const clean = String(code || "").trim();
    if (!/^\d{5}$/.test(clean)) return clean || "Aktif";
    const year = parseInt(clean.slice(0, 4), 10);
    const term = clean.slice(4);
    if (term === "1") return `GANJIL ${year}/${year + 1}`;
    if (term === "2") return `GENAP ${year}/${year + 1}`;
    return `PENDEK ${year}/${year + 1}`;
  }
  function extractSemesterNumberFromClass(kelas) {
    const clean = String(kelas || "").trim().toUpperCase();
    const match = clean.match(/^0?([1-9]\d?)[A-Z]{2,}/);
    if (!match) return "";
    const num = parseInt(match[1], 10);
    if (!Number.isFinite(num) || num < 1 || num > 14) return "";
    return String(num);
  }
  function inferStudentSemester(courses, studentNim = "") {
    const list = Array.isArray(courses) ? courses : [];
    const counts = /* @__PURE__ */ new Map();
    let sampleRegCode = "";
    for (const c of list) {
      const meta = parseCourseMeta(c);
      const upperCode = meta.courseCode.toUpperCase();
      const upperTitle = meta.title.toUpperCase();
      if (upperCode.includes("PKKMB") || upperTitle.includes("PKKMB")) continue;
      if (!sampleRegCode && /^\d{5}$/.test(String(c?.id_semester_registrasi || "").trim())) {
        sampleRegCode = String(c.id_semester_registrasi).trim();
      }
      const kelas = String(c?.id_kelas || meta.kelas || "").trim();
      const sem = extractSemesterNumberFromClass(kelas);
      if (sem) {
        counts.set(sem, (counts.get(sem) || 0) + 1);
      }
    }
    if (counts.size > 0) {
      let bestSem = "";
      let bestCount = -1;
      for (const [sem, count] of counts.entries()) {
        if (count > bestCount) {
          bestCount = count;
          bestSem = sem;
        }
      }
      if (bestSem) return bestSem;
    }
    const nimMatch = String(studentNim || "").trim().match(/^(\d{2})/);
    if (nimMatch && /^\d{5}$/.test(sampleRegCode)) {
      const entryYear = 2e3 + parseInt(nimMatch[1], 10);
      const regYear = parseInt(sampleRegCode.slice(0, 4), 10);
      const regTerm = sampleRegCode.slice(4);
      const est = (regYear - entryYear) * 2 + (regTerm === "2" ? 2 : 1);
      if (Number.isFinite(est) && est >= 1 && est <= 14) {
        return String(est);
      }
    }
    return "";
  }
  var UNPAM_PRODI_BY_CODE = {
    "86206": "Pendidikan Guru Sekolah Dasar",
    "55201": "Teknik Informatika",
    "57201": "Sistem Informasi",
    "61201": "Manajemen",
    "62201": "Akuntansi",
    "74201": "Ilmu Hukum",
    "20201": "Teknik Elektro",
    "21201": "Teknik Mesin",
    "24201": "Teknik Kimia",
    "26201": "Teknik Industri",
    "44201": "Matematika",
    "79201": "Sastra Indonesia",
    "79202": "Sastra Inggris",
    "87203": "Pendidikan Ekonomi",
    "87205": "Pendidikan Pancasila dan Kewarganegaraan",
    "70201": "Ilmu Komunikasi",
    "61401": "Administrasi Perkantoran (D3)",
    "62302": "Akuntansi Perpajakan (D4)",
    "61101": "Magister Manajemen (S2)",
    "62101": "Magister Akuntansi (S2)",
    "74101": "Magister Hukum (S2)",
    "55101": "Magister Teknik Informatika (S2)"
  };
  var UNPAM_CLASS_PREFIX_TO_PRODI = {
    GSD: "Pendidikan Guru Sekolah Dasar",
    TPL: "Teknik Informatika",
    SIF: "Sistem Informasi",
    SMJ: "Manajemen",
    SAK: "Akuntansi",
    HUK: "Ilmu Hukum"
  };
  function extractCourseProdiCode(course) {
    const direct = String(course?.id_prodi || "").trim();
    if (direct) return direct;
    const shortMatch = String(course?.shortname || "").trim().match(/^(\d{5})-/);
    return shortMatch ? shortMatch[1] : "";
  }
  function resolveProdiName(idProdi, apiProdiList = [], courseKelas = "") {
    const cleanCode = String(idProdi || "").trim();
    const list = Array.isArray(apiProdiList) ? apiProdiList : [];
    if (cleanCode && list.length > 0) {
      const matched = list.find((p) => {
        const pid = String(p?.id_prodi || p?.kode_prodi || p?.kode || p?.id || "").trim();
        return pid === cleanCode;
      });
      const apiName = String(matched?.nama_prodi || matched?.nama || matched?.name || "").trim();
      if (apiName) return apiName;
    }
    if (cleanCode && UNPAM_PRODI_BY_CODE[cleanCode]) {
      return UNPAM_PRODI_BY_CODE[cleanCode];
    }
    const classMatch = String(courseKelas || "").trim().toUpperCase().match(/^0?\d{1,2}([A-Z]{3})/);
    if (classMatch && UNPAM_CLASS_PREFIX_TO_PRODI[classMatch[1]]) {
      return UNPAM_CLASS_PREFIX_TO_PRODI[classMatch[1]];
    }
    return "";
  }
  function inferStudentProdi(courses, apiProdiList = []) {
    const list = Array.isArray(courses) ? courses : [];
    const counts = /* @__PURE__ */ new Map();
    for (const c of list) {
      const meta = parseCourseMeta(c);
      const upperCode = meta.courseCode.toUpperCase();
      const upperTitle = meta.title.toUpperCase();
      if (upperCode.includes("PKKMB") || upperTitle.includes("PKKMB")) continue;
      const idProdi = extractCourseProdiCode(c);
      const kelas = String(c?.id_kelas || meta.kelas || "").trim();
      const resolved = resolveProdiName(idProdi, apiProdiList, kelas);
      if (resolved) {
        counts.set(resolved, (counts.get(resolved) || 0) + 1);
      }
    }
    let bestProdi = "";
    let bestCount = -1;
    for (const [name, count] of counts.entries()) {
      if (count > bestCount) {
        bestCount = count;
        bestProdi = name;
      }
    }
    return bestProdi;
  }
  function stripHtmlToText(html) {
    if (!html) return "";
    return String(html).replace(/<\s*br\s*\/?>/gi, "\n").replace(/<\/\s*(p|div|li|tr|h[1-6])\s*>/gi, "\n").replace(/<\s*li[^>]*>/gi, "- ").replace(/<[^>]+>/g, "").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"').replace(/&#39;/gi, "'").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  }
  function buildWibTimestamp(year, monthIndex, day, hour = 23, minute = 59) {
    const pad = (n) => String(n).padStart(2, "0");
    const iso = `${year}-${pad(monthIndex + 1)}-${pad(day)}T${pad(hour)}:${pad(minute)}:00+07:00`;
    const ts = Date.parse(iso);
    return Number.isFinite(ts) ? ts : null;
  }
  function parseIndonesianDeadline(text, endAt = null) {
    if (endAt) {
      const ts = Date.parse(endAt);
      if (Number.isFinite(ts)) {
        const d = new Date(ts + 7 * 3600 * 1e3);
        const dd = String(d.getUTCDate()).padStart(2, "0");
        const mm = MONTH_NAMES_ID[d.getUTCMonth()] || "";
        const yyyy = d.getUTCFullYear();
        const hh = String(d.getUTCHours()).padStart(2, "0");
        const min = String(d.getUTCMinutes()).padStart(2, "0");
        return {
          timestamp: ts,
          label: `${dd} ${mm} ${yyyy}, ${hh}.${min} WIB`,
          source: "availability"
        };
      }
    }
    const cleanText = String(text || "").replace(/\s+/g, " ").trim();
    if (!cleanText) return null;
    const dateRe = /(\d{1,2})\s+(Januari|Februari|Pebruari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Nopember|Desember|Jan|Feb|Mar|Apr|Jun|Jul|Agu|Agt|Agst|Sep|Sept|Okt|Nov|Des)\s+(20\d{2})(?:[^\d]{0,30}?(?:pukul|jam|pkl)?\s*(\d{1,2})[:.](\d{2}))?/gi;
    let best = null;
    let match;
    while ((match = dateRe.exec(cleanText)) !== null) {
      const day = parseInt(match[1], 10);
      const monthName = match[2].toLowerCase();
      const monthIdx = INDONESIAN_MONTHS[monthName];
      const year = parseInt(match[3], 10);
      const hasTime = match[4] !== void 0 && match[5] !== void 0;
      const hour = hasTime ? Math.min(23, parseInt(match[4], 10)) : 23;
      const minute = hasTime ? Math.min(59, parseInt(match[5], 10)) : 59;
      if (monthIdx === void 0 || day < 1 || day > 31) continue;
      const ts = buildWibTimestamp(year, monthIdx, day, hour, minute);
      if (!ts) continue;
      const timeText = hasTime ? `, ${String(hour).padStart(2, "0")}.${String(minute).padStart(2, "0")} WIB` : "";
      best = {
        timestamp: ts,
        label: `${day} ${MONTH_NAMES_ID[monthIdx]} ${year}${timeText}`,
        source: "content"
      };
    }
    return best;
  }
  function extractInstructionHints(text) {
    const lower = String(text || "").toLowerCase();
    const hints = [];
    const hasHandwrittenNeg = /(?:bukan|tidak|jangan|dilarang|tanpa)\s+(?:boleh\s+)?(?:di)?tulis\s+tangan/.test(lower);
    const hasHandwritten = !hasHandwrittenNeg && /(?:di)?tulis\s+tangan/.test(lower);
    const hasTypedNeg = /(?:bukan|tidak|jangan|dilarang|tanpa)\s+(?:boleh\s+)?(?:di)?ketik/.test(lower);
    const hasTyped = !hasTypedNeg && (/(?:di)?ketik/.test(lower) || /\b(?:ms\.?\s*word|microsoft\s+word|docx?|dokumen\s+word)\b/.test(lower));
    const hasScan = /\b(?:scan|di-?scan|pindai|dipindai)\b/.test(lower);
    const hasPdf = /\bpdf\b/.test(lower);
    const hasUpload = /\b(?:unggah|upload)\b/.test(lower);
    if (hasHandwritten) hints.push("Tulis Tangan");
    if (hasTyped) hints.push("Diketik");
    if (hasScan) hints.push("Scan PDF");
    else if (hasPdf) hints.push("Format PDF");
    if (hasUpload) hints.push("Unggah File");
    return hints;
  }
  function buildFileUrl(fileId) {
    const clean = String(fileId || "").trim().replace(/^\/+/, "");
    if (!clean) return "";
    if (/^https?:\/\//i.test(clean)) return clean;
    const encodedPath = clean.split("/").map((s) => encodeURIComponent(s)).join("/");
    return `https://mentari.unpam.ac.id/api/file/${encodedPath}`;
  }
  function extractFileHrefFromHtml(html) {
    const str = String(html || "");
    const m = str.match(/href\s*=\s*["']([^"']*\/api\/file\/[^"']+)["']/i);
    if (!m) return "";
    const href = m[1].trim();
    if (/^https?:\/\//i.test(href)) return href;
    return `https://mentari.unpam.ac.id${href.startsWith("/") ? "" : "/"}${href}`;
  }
  function extractExamItems(course, cData, courseLecturer = "", semesterLabel = "", apiProdiList = []) {
    const meta = parseCourseMeta(course);
    const rawSections = Array.isArray(cData) ? cData : cData?.data || [];
    const lecturer = String(courseLecturer || course?.nama_dosen || cData?.nama_dosen || "").trim();
    const resolvedSemester = semesterLabel || formatSemesterCode(course?.id_semester_registrasi);
    const items = [];
    for (const section of rawSections) {
      const examType = classifyExamSection(section);
      if (!examType) continue;
      const subSections = Array.isArray(section.sub_section) ? section.sub_section : [];
      for (const sub of subSections) {
        const tipe = String(sub?.tipe || sub?.kode_template || "").trim().toUpperCase();
        if (tipe === "OTHER" && !sub?.file && !sub?.konten && !sub?.link) continue;
        const subId = String(sub?.id || "").trim();
        const title = String(sub?.judul || sub?.nama_sub_section || `${examType} ${meta.title}`).trim();
        const instructionsText = stripHtmlToText(sub?.konten || "");
        const endAt = sub?.setting_availability?.end_at || null;
        const startAt = sub?.setting_availability?.start_at || null;
        const deadline = parseIndonesianDeadline(instructionsText, endAt);
        const hints = extractInstructionHints(instructionsText);
        const questionFileUrl = sub?.file ? buildFileUrl(sub.file) : "";
        const externalLink = sub?.link && /^https?:\/\//i.test(String(sub.link).trim()) ? String(sub.link).trim() : "";
        let actionUrl = `https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(meta.courseCode)}?accord_pertemuan=${encodeURIComponent(section.kode_section || examType)}`;
        if (tipe === "ASSIGNMENT" && subId) {
          actionUrl = `https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(meta.courseCode)}/assignment/${encodeURIComponent(subId)}`;
        } else if (tipe === "QUIZ" && subId) {
          actionUrl = `https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(meta.courseCode)}/exam/${encodeURIComponent(subId)}`;
        } else if (externalLink) {
          actionUrl = externalLink;
        }
        const isCompleted = Boolean(
          sub?.completion === true || sub?.completion === 1 || sub?.completion === "1" || sub?.completion === "true"
        );
        const resolvedKelas = meta.kelas || String(course?.id_kelas || "").trim();
        const studentSemester = extractSemesterNumberFromClass(resolvedKelas);
        const prodiId = extractCourseProdiCode(course);
        const prodiName = resolveProdiName(prodiId, apiProdiList, resolvedKelas);
        items.push({
          id: subId || `${meta.courseCode}-${examType}-${items.length}`,
          examType,
          courseCode: meta.courseCode,
          courseTitle: meta.title,
          sks: meta.sks || (course?.sks ? String(course.sks) : ""),
          kelas: resolvedKelas,
          studentSemester,
          prodiId,
          prodiName,
          semesterLabel: resolvedSemester,
          lecturer,
          sectionCode: String(section.kode_section || examType),
          sectionName: String(section.nama_section || examType),
          subSectionId: subId,
          tipe: tipe || "ASSIGNMENT",
          title,
          instructionsText,
          hints,
          deadline,
          startAt,
          endAt,
          questionFileId: sub?.file ? String(sub.file).trim() : "",
          questionFileUrl,
          actionUrl,
          completion: isCompleted,
          warningAlert: sub?.warningAlert ? String(sub.warningAlert).trim() : "",
          status: isCompleted ? "SUBMITTED" : "PENDING",
          grade: null,
          gradeComment: null,
          gradeAt: null,
          submittedAt: null,
          submittedFileUrl: "",
          createdAt: null
        });
      }
    }
    return items;
  }
  function mergeAssignmentStatus(examItem, apiData) {
    if (!examItem || !apiData || typeof apiData !== "object") return examItem;
    const entry = Array.isArray(apiData.data) && apiData.data.length > 0 ? apiData.data[0] : null;
    const assignment = entry?.assignment && typeof entry.assignment === "object" ? entry.assignment : null;
    const createdAt = apiData.createdAt || examItem.createdAt || null;
    let status = examItem.completion ? "SUBMITTED" : "PENDING";
    let grade = null;
    let gradeComment = null;
    let gradeAt = null;
    let submittedAt = null;
    let submittedFileUrl = "";
    if (assignment) {
      grade = assignment.grade !== void 0 && assignment.grade !== null && assignment.grade !== "" ? String(assignment.grade) : null;
      gradeComment = assignment.gradeComment ? String(assignment.gradeComment).trim() : null;
      gradeAt = assignment.gradeAt || null;
      submittedAt = assignment.createdAt || null;
      if (Array.isArray(assignment.files) && assignment.files.length > 0) {
        submittedFileUrl = buildFileUrl(assignment.files[0]);
      } else if (assignment.konten) {
        submittedFileUrl = extractFileHrefFromHtml(assignment.konten);
      }
      status = grade !== null ? "GRADED" : "SUBMITTED";
    }
    return {
      ...examItem,
      status,
      grade,
      gradeComment,
      gradeAt,
      submittedAt,
      submittedFileUrl,
      createdAt
    };
  }
  function detectActiveExamPeriod(examItems, nowMs = Date.now()) {
    const list = Array.isArray(examItems) ? examItems : [];
    const FOURTEEN_DAYS_MS = 14 * 24 * 60 * 60 * 1e3;
    const ONE_DAY_MS = 24 * 60 * 60 * 1e3;
    const isRecentOrUpcoming = (item) => {
      const deadlineTs = item?.deadline?.timestamp || null;
      const createdTs = item?.createdAt ? Date.parse(item.createdAt) : NaN;
      if (item.status === "PENDING") {
        if (deadlineTs && nowMs - deadlineTs > FOURTEEN_DAYS_MS) return false;
        return true;
      }
      if (deadlineTs && deadlineTs + ONE_DAY_MS >= nowMs) return true;
      if (Number.isFinite(createdTs) && nowMs - createdTs <= FOURTEEN_DAYS_MS) return true;
      return false;
    };
    const activeItems = list.filter(isRecentOrUpcoming);
    const activeUas = activeItems.filter((i) => i.examType === "UAS");
    const activeUts = activeItems.filter((i) => i.examType === "UTS");
    let activePeriod = null;
    if (activeUas.length > 0) activePeriod = "UAS";
    else if (activeUts.length > 0) activePeriod = "UTS";
    const periodItems = activePeriod ? activeItems.filter((i) => i.examType === activePeriod) : [];
    return {
      activePeriod,
      activeItems,
      periodItems,
      pendingCount: list.filter((i) => i.status === "PENDING").length,
      periodPendingCount: periodItems.filter((i) => i.status === "PENDING").length,
      submittedCount: list.filter((i) => i.status === "SUBMITTED").length,
      gradedCount: list.filter((i) => i.status === "GRADED").length,
      totalCount: list.length
    };
  }

  // src/utils/course-parser.js
  var MATERIAL_TYPE_LABELS = {
    POWER_POINT: "Power Point",
    BUKU_ISBN: "Buku ISBN",
    VIDEO_AJAR: "Video Ajar",
    ARTIKEL_RISET: "Artikel Riset",
    MATERI_LAINNYA: "Materi Lainnya",
    PENUGASAN_TERSTRUKTUR: "Penugasan"
  };
  var MATERIAL_TEMPLATES = new Set(Object.keys(MATERIAL_TYPE_LABELS));
  function escapeHtml(value) {
    if (value === null || value === void 0) return "";
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function getMaterialTypeLabel(kodeTemplate) {
    return MATERIAL_TYPE_LABELS[String(kodeTemplate || "").toUpperCase()] || "Materi";
  }
  function formatDurationSeconds(sec) {
    if (sec === null || sec === void 0 || sec === "") return "-";
    const totalSec = Number(sec);
    if (!Number.isFinite(totalSec) || totalSec < 0) return "-";
    const rounded = Math.round(totalSec);
    const m = Math.floor(rounded / 60);
    const s = rounded % 60;
    return s > 0 ? `${m}m ${s}s` : `${m} menit`;
  }
  function parseCourseMeta(course) {
    const courseCode = String(course?.kode_course || course?.kode || course?.course_code || course?.id || "");
    const rawName = String(course?.coursename || course?.nama_mata_kuliah || course?.name || "").trim();
    const sksMatch = rawName.match(/^\[(\d+)\]/);
    const sks = sksMatch ? sksMatch[1] : course?.sks ? String(course.sks) : "";
    const hariMatch = rawName.match(/\(([^)]+)\)/);
    const hari = hariMatch ? hariMatch[1].trim() : course?.hari ? String(course.hari).trim() : "";
    const kelasMatch = rawName.match(/#\s*([^\s(]+)/);
    const kelas = kelasMatch ? kelasMatch[1].trim() : course?.kode_kelas || course?.kelas ? String(course.kode_kelas || course.kelas).trim() : "";
    let title = rawName.split("#")[0].replace(/^\[\d+\]\s*/, "").replace(/\([^)]+\)/g, "").replace(/\[[^\]]+\]/g, "").trim();
    if (!title) {
      title = String(course?.nama_mata_kuliah || rawName || "Mata Kuliah").trim();
    }
    return { courseCode, title, rawName, sks, hari, kelas };
  }
  function buildMaterialDownloadUrl(file) {
    const cleaned = String(file || "").trim().replace(/^\/+/, "");
    if (!cleaned) return "";
    if (/^https?:\/\//i.test(cleaned)) return cleaned;
    const encodedPath = cleaned.split("/").map((seg) => encodeURIComponent(seg)).join("/");
    return `https://mentari.unpam.ac.id/api/file/${encodedPath}`;
  }
  function isSubCompletionTruthy(sub) {
    return Boolean(
      sub?.completion === true || sub?.completion === 1 || sub?.completion === "1" || sub?.completion === "true" || sub?.is_completed === true || sub?.completed === true
    );
  }
  function isSectionCompleted(subSections) {
    if (!Array.isArray(subSections) || subSections.length === 0) return false;
    const hasDoneKuesioner = subSections.some((sub) => {
      const kt = String(sub.kode_template || sub.tipe || "").toUpperCase();
      return (kt.includes("KUES") || kt.includes("QUES")) && isSubCompletionTruthy(sub);
    });
    if (hasDoneKuesioner) return true;
    const trackables = subSections.filter((sub) => {
      const kt = String(sub.kode_template || "").toUpperCase();
      return (kt === "FORUM_DISKUSI" || kt === "POST_TEST") && sub.id;
    });
    if (trackables.length === 0) return false;
    return trackables.every((sub) => isSubCompletionTruthy(sub));
  }
  function extractCourseDetail(course, cData) {
    const meta = parseCourseMeta(course);
    const rawSections = Array.isArray(cData) ? cData : cData?.data || [];
    const sections = rawSections.map((section, idx) => {
      const rawSectionName = String(section?.nama_section || "").trim();
      const match = rawSectionName.match(/(?:Pertemuan|Meeting)\s*(\d+)/i);
      const examType = classifyExamSection(section);
      const isExamSection = Boolean(examType);
      let meetingNum = null;
      if (!isExamSection) {
        if (match) {
          meetingNum = parseInt(match[1], 10);
        } else if (typeof section?.sort === "number" && section.sort > 0) {
          meetingNum = section.sort;
        } else if (typeof section?.urutan === "number" && section.urutan > 0) {
          meetingNum = section.urutan;
        }
      }
      const sectionCode = String(section?.kode_section || `sec-${idx + 1}`);
      const sectionName = rawSectionName || (meetingNum ? `Pertemuan ${meetingNum}` : `Pertemuan ${idx + 1}`);
      const subSections = Array.isArray(section?.sub_section) ? section.sub_section : [];
      const materials = [];
      for (const sub of subSections) {
        const kt = String(sub?.kode_template || "").toUpperCase();
        if (!MATERIAL_TEMPLATES.has(kt)) continue;
        const rawFile = sub?.file ? String(sub.file).trim() : "";
        const rawLink = sub?.link ? String(sub.link).trim() : "";
        if (!rawFile && !rawLink) continue;
        const externalUrl = /^https?:\/\//i.test(rawLink) ? rawLink : "";
        const downloadUrl = rawFile ? buildMaterialDownloadUrl(rawFile) : "";
        if (!downloadUrl && !externalUrl) continue;
        materials.push({
          id: String(sub.id || `${sectionCode}-${kt}-${materials.length}`),
          template: kt,
          typeLabel: getMaterialTypeLabel(kt),
          title: String(sub.judul || sub.nama_sub_section || getMaterialTypeLabel(kt)).trim(),
          file: rawFile,
          link: rawLink,
          downloadUrl,
          externalUrl,
          completion: sub.completion === true
        });
      }
      const completed = isSectionCompleted(subSections);
      return {
        sectionCode,
        sectionName,
        meetingNum,
        examType,
        isExamSection,
        materials,
        hasMaterials: materials.length > 0,
        hasAnySubSection: subSections.length > 0,
        completed
      };
    });
    const regularSections = sections.filter((s) => !s.isExamSection);
    const numberedSections = regularSections.filter((s) => typeof s.meetingNum === "number" && s.meetingNum > 0);
    const totalMeetings = numberedSections.length > 0 ? numberedSections.length : regularSections.length;
    const completedPool = numberedSections.length > 0 ? numberedSections : regularSections;
    const completedMeetings = Math.min(totalMeetings, completedPool.filter((s) => s.completed).length);
    const percent = totalMeetings > 0 ? Math.round(completedMeetings / totalMeetings * 100) : 0;
    return {
      ...meta,
      progress: { completedMeetings, totalMeetings, percent },
      sections
    };
  }
  function extractUniqueStudents(courseEntries) {
    const studentMap = /* @__PURE__ */ new Map();
    for (const entry of courseEntries || []) {
      const courseCode = String(entry?.courseCode || "").trim();
      const courseTitle = String(entry?.courseTitle || "Mata Kuliah").trim();
      if (!courseCode) continue;
      if (courseCode.toUpperCase().includes("PKKMB") || courseTitle.toUpperCase().includes("PKKMB")) {
        continue;
      }
      const list = Array.isArray(entry?.peserta) ? entry.peserta : [];
      for (const p of list) {
        const nim = String(p?.nim || "").trim();
        if (!nim) continue;
        const nama = String(p?.nama_mahasiswa || p?.nama || "Mahasiswa").trim();
        const rawEmail = String(p?.alamat_email || p?.email || "").trim();
        const email = rawEmail && rawEmail !== "-" ? rawEmail : "";
        const rawPhone = String(p?.no_hp_mahasiswa || p?.no_hp || "").trim();
        const phone = rawPhone && rawPhone !== "-" ? rawPhone : "";
        let record = studentMap.get(nim);
        if (!record) {
          record = { nim, nama, email, phone, courses: [] };
          studentMap.set(nim, record);
        } else {
          if (!record.email && email) record.email = email;
          if (!record.phone && phone) record.phone = phone;
        }
        if (!record.courses.some((c) => c.courseCode === courseCode)) {
          record.courses.push({ courseCode, courseTitle });
        }
      }
    }
    const students = Array.from(studentMap.values());
    students.sort((a, b) => a.nama.localeCompare(b.nama, "id", { sensitivity: "base" }));
    for (const s of students) {
      s.courses.sort((a, b) => a.courseTitle.localeCompare(b.courseTitle, "id", { sensitivity: "base" }));
    }
    return students;
  }

  // src/utils/unpam-logo-data.js
  var UNPAM_LOGO_DATA_URI = "data:image/png;base64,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";

  // src/utils/answer-sheet-generator.js
  function renderHeaderBlock(variant, data) {
    const nama = escapeHtml(data.studentName || "");
    const nim = escapeHtml(data.studentNim || "");
    const semester = escapeHtml(data.semesterLabel || "");
    const kelas = escapeHtml(data.kelas || "");
    const prodi = escapeHtml(data.prodi || "");
    const matkul = escapeHtml(data.courseTitle || "");
    const dosen = escapeHtml(data.lecturer || "");
    const semesterKelas = [semester, kelas].filter(Boolean).join(" / ");
    const leftRows = variant === "plain" ? `
      <tr><td class="lbl">Nama Mahasiswa</td><td class="sep">:</td><td class="val">${nama}</td></tr>
      <tr><td class="lbl">Nomor Induk Mahasiswa</td><td class="sep">:</td><td class="val">${nim}</td></tr>
      <tr><td class="lbl">Semester</td><td class="sep">:</td><td class="val val-semester">${semester}</td></tr>
      <tr><td class="lbl">Program Studi</td><td class="sep">:</td><td class="val val-prodi">${prodi}</td></tr>
    ` : `
      <tr><td class="lbl">Nama Mahasiswa</td><td class="sep">:</td><td class="val">${nama}</td></tr>
      <tr><td class="lbl">Nomor Induk Mahasiswa</td><td class="sep">:</td><td class="val">${nim}</td></tr>
      <tr><td class="lbl">Semester / Kelas</td><td class="sep">:</td><td class="val val-semester-kelas">${semesterKelas}</td></tr>
      <tr><td class="lbl">Program Studi</td><td class="sep">:</td><td class="val val-prodi">${prodi}</td></tr>
    `;
    const rightRows = variant === "plain" ? `
      <tr><td class="lbl">Mata Kuliah</td><td class="sep">:</td><td class="val">${matkul}</td></tr>
      <tr><td class="lbl">Nama Dosen</td><td class="sep">:</td><td class="val">${dosen}</td></tr>
      <tr><td class="lbl">Kelas</td><td class="sep">:</td><td class="val">${kelas}</td></tr>
      <tr><td class="lbl">Nilai</td><td class="sep">:</td><td class="val"></td></tr>
    ` : `
      <tr><td class="lbl">Mata Kuliah</td><td class="sep">:</td><td class="val">${matkul}</td></tr>
      <tr><td class="lbl">Nama Dosen</td><td class="sep">:</td><td class="val">${dosen}</td></tr>
      <tr><td class="lbl">Nilai</td><td class="sep">:</td><td class="val"></td></tr>
    `;
    const addrLine1 = variant === "plain" ? "Jl. Surya Kencana No.1 Pamulang Barat, Pamulang, Tangerang Selatan, Banten kode Pos 15417" : "Jln. Surya Kencana No.1 Pamulang Barat, Pamulang, Tangerang Selatan - Banten, Kode Pos 15417";
    const addrLine2 = variant === "plain" ? "Telp 021-7412566 Fax. 021-7412566" : "Telp/Fax. (021) 741 2566, Website: www.unpam.ac.id";
    const headerInner = `
    <header class="kop">
      <img class="kop-logo" src="${UNPAM_LOGO_DATA_URI}" alt="Logo Universitas Pamulang" />
      <div class="kop-text">
        <div class="kop-yayasan">YAYASAN SASMITA JAYA</div>
        <div class="kop-univ">UNIVERSITAS PAMULANG</div>
        <div class="kop-addr">${addrLine1}</div>
        <div class="kop-addr">${addrLine2}</div>
      </div>
    </header>
    <hr class="kop-divider" />
    <section class="meta-box">
      <table class="meta-table">
        <tbody>
          <tr>
            <td class="meta-col">
              <table class="inner-table">${leftRows}</table>
            </td>
            <td class="meta-col">
              <table class="inner-table">${rightRows}</table>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
    <div class="sheet-title">LEMBAR JAWABAN</div>
  `;
    return variant === "plain" ? headerInner : `<div class="kop-wrap">${headerInner}</div>`;
  }
  function renderRuledLines(count) {
    const rows = [];
    for (let i = 0; i < count; i++) {
      rows.push('<div class="ruled-row"><span class="ruled-margin"></span><span class="ruled-body"></span></div>');
    }
    return `<div class="ruled-area">${rows.join("")}</div>`;
  }
  function renderSheetsHtml(variant, pageCount, data) {
    const totalPages = Math.min(4, Math.max(1, parseInt(pageCount, 10) || 2));
    const pages = [];
    for (let p = 1; p <= totalPages; p++) {
      const isFirst = p === 1;
      const lineCount = isFirst ? 30 : 39;
      const bodyHtml = variant === "plain" ? '<div class="plain-area"></div>' : renderRuledLines(lineCount);
      const variantClass = variant === "plain" ? "is-plain" : "is-lined";
      const pageClass = isFirst ? "is-first" : "is-cont";
      pages.push(`
      <article class="a4-sheet ${variantClass} ${pageClass}">
        ${isFirst ? renderHeaderBlock(variant, data) : ""}
        ${bodyHtml}
      </article>
    `);
    }
    return pages.join("");
  }
  function safeJsonForScript(value) {
    return JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  }
  function buildAnswerSheetHtml(options = {}) {
    const variant = options.variant === "plain" ? "plain" : "lined";
    const pageCount = Math.min(4, Math.max(1, parseInt(options.pageCount, 10) || 2));
    const prodiVal = escapeHtml(options.prodi || "");
    const semesterVal = escapeHtml(options.semesterLabel || "");
    const courseTitle = escapeHtml(options.courseTitle || "Mata Kuliah");
    const data = {
      studentName: options.studentName || "",
      studentNim: options.studentNim || "",
      semesterLabel: options.semesterLabel || "",
      kelas: options.kelas || "",
      prodi: options.prodi || "",
      courseTitle: options.courseTitle || "",
      lecturer: options.lecturer || ""
    };
    return `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>Lembar Jawaban UNPAM - ${courseTitle}</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Trebuchet MS', 'Lucida Grande', Arial, sans-serif;
      background: #e2e8f0;
      color: #000000;
      padding: 68px 16px 32px;
    }
    .toolbar {
      position: fixed;
      top: 0; left: 0; right: 0;
      height: 56px;
      background: #0f172a;
      color: #f8fafc;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 20px;
      gap: 12px;
      z-index: 100;
      box-shadow: 0 4px 14px rgba(15, 23, 42, 0.25);
    }
    .tb-left, .tb-right {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .tb-title {
      font-size: 13px;
      font-weight: 700;
      color: #fbbf24;
      white-space: nowrap;
    }
    .tb-label {
      font-size: 12px;
      color: #cbd5e1;
      white-space: nowrap;
    }
    .tb-input {
      background: #1e293b;
      border: 1px solid #475569;
      color: #ffffff;
      border-radius: 6px;
      padding: 6px 10px;
      font-size: 12px;
      width: 190px;
    }
    .tb-input-xs {
      width: 68px;
    }
    .tb-select {
      background: #1e293b;
      border: 1px solid #475569;
      color: #ffffff;
      border-radius: 6px;
      padding: 6px 10px;
      font-size: 12px;
      cursor: pointer;
    }
    .tb-btn {
      background: #1e293b;
      color: #f8fafc;
      border: 1px solid #475569;
      border-radius: 7px;
      padding: 7px 14px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .tb-btn.primary {
      background: #f59e0b;
      border-color: #f59e0b;
      color: #0f172a;
      font-weight: 700;
    }
    .sheets-root {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
    }
    .a4-sheet {
      width: 210mm;
      height: 297mm;
      overflow: hidden;
      background: #ffffff;
      color: #000000;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.16);
      display: flex;
      flex-direction: column;
    }

    /* Kop Bergaris (Folio full-bleed lines + Trebuchet MS Bold) */
    .a4-sheet.is-lined {
      font-family: 'Trebuchet MS', 'Lucida Grande', Arial, sans-serif;
      padding: 0 0 8mm 0;
    }
    .a4-sheet.is-lined.is-cont {
      padding: 10mm 0;
    }
    .a4-sheet.is-lined .kop-wrap {
      padding: 5mm 6mm 0 6mm;
    }
    .a4-sheet.is-lined .kop {
      display: flex;
      align-items: center;
      gap: 12px;
      padding-bottom: 4px;
    }
    .a4-sheet.is-lined .kop-logo {
      width: 15.8mm;
      height: 15.8mm;
      object-fit: contain;
      flex-shrink: 0;
    }
    .a4-sheet.is-lined .kop-text {
      flex: 1;
      text-align: center;
      padding-right: 16mm;
      color: #000000;
    }
    .a4-sheet.is-lined .kop-yayasan {
      font-size: 15.5pt;
      font-weight: 700;
      line-height: 1.15;
    }
    .a4-sheet.is-lined .kop-univ {
      font-size: 21pt;
      font-weight: 700;
      line-height: 1.12;
      margin: 1px 0;
    }
    .a4-sheet.is-lined .kop-addr {
      font-size: 9.5pt;
      font-weight: 700;
      line-height: 1.25;
    }
    .a4-sheet.is-lined .kop-divider {
      border: none;
      border-top: 1.5pt solid #000000;
      margin: 4px 0 7px;
    }
    .a4-sheet.is-lined .meta-box {
      border: 0.75pt solid #000000;
    }
    .a4-sheet.is-lined .meta-table {
      width: 100%;
      border-collapse: collapse;
    }
    .a4-sheet.is-lined .meta-col {
      width: 50%;
      vertical-align: top;
      padding: 5px 8px;
    }
    .a4-sheet.is-lined .meta-col:first-child {
      width: 51%;
      border-right: 0.75pt solid #000000;
    }
    .a4-sheet.is-lined .inner-table {
      width: 100%;
      border-collapse: collapse;
      font-family: 'Trebuchet MS', 'Lucida Grande', Arial, sans-serif;
      font-size: 9.5pt;
      font-weight: 700;
    }
    .a4-sheet.is-lined .inner-table td {
      padding: 2.5px 2px;
      vertical-align: top;
    }
    .a4-sheet.is-lined .inner-table td.lbl {
      width: 145px;
      font-weight: 700;
      white-space: nowrap;
    }
    .a4-sheet.is-lined .meta-col:last-child .inner-table td.lbl {
      width: 82px;
    }
    .a4-sheet.is-lined .inner-table td.sep {
      width: 10px;
      text-align: center;
      font-weight: 700;
    }
    .a4-sheet.is-lined .inner-table td.val {
      border-bottom: 1.2px dotted #000000;
      min-height: 15px;
      font-weight: 700;
    }
    .a4-sheet.is-lined .sheet-title {
      text-align: center;
      font-family: 'Trebuchet MS', 'Lucida Grande', Arial, sans-serif;
      font-size: 15.5pt;
      font-weight: 700;
      letter-spacing: 0.5px;
      margin: 10px 0 8px;
    }
    .ruled-area {
      flex: 1;
      width: 100%;
      border-top: 0.75pt solid #000000;
      border-left: none;
      border-right: none;
      display: flex;
      flex-direction: column;
    }
    .ruled-row {
      flex: 1;
      min-height: 6.4mm;
      border-bottom: 0.75pt solid #000000;
      display: flex;
    }
    .ruled-margin {
      width: 11.5mm;
      border-right: 0.75pt solid #000000;
      border-left: none;
      flex-shrink: 0;
    }
    .ruled-body {
      flex: 1;
    }

    /* Kop Polos (Times New Roman kop + Calibri meta + Arial Bold LEMBAR JAWABAN) */
    .a4-sheet.is-plain {
      padding: 11mm 13mm;
    }
    .a4-sheet.is-plain .kop {
      display: flex;
      align-items: center;
      gap: 10px;
      padding-bottom: 3px;
    }
    .a4-sheet.is-plain .kop-logo {
      width: 22mm;
      height: 22mm;
      object-fit: contain;
      flex-shrink: 0;
      margin-left: 10mm;
    }
    .a4-sheet.is-plain .kop-text {
      flex: 1;
      text-align: center;
      font-family: 'Times New Roman', Times, serif;
      color: #000000;
    }
    .a4-sheet.is-plain .kop-yayasan {
      font-size: 14pt;
      font-weight: 700;
      line-height: 1.15;
    }
    .a4-sheet.is-plain .kop-univ {
      font-size: 16pt;
      font-weight: 700;
      line-height: 1.15;
    }
    .a4-sheet.is-plain .kop-addr {
      font-size: 10.5pt;
      font-weight: 400;
      line-height: 1.25;
    }
    .a4-sheet.is-plain .kop-divider {
      border: none;
      border-top: 0.75pt solid #000000;
      margin: 4px 0 6px;
    }
    .a4-sheet.is-plain .meta-box {
      border: 0.75pt solid #000000;
    }
    .a4-sheet.is-plain .meta-table {
      width: 100%;
      border-collapse: collapse;
    }
    .a4-sheet.is-plain .meta-col {
      width: 50%;
      vertical-align: top;
      padding: 4px 7px;
    }
    .a4-sheet.is-plain .meta-col:first-child {
      width: 51%;
      border-right: 0.75pt solid #000000;
    }
    .a4-sheet.is-plain .inner-table {
      width: 100%;
      border-collapse: collapse;
      font-family: Calibri, 'Segoe UI', Arial, sans-serif;
      font-size: 10pt;
      font-weight: 400;
    }
    .a4-sheet.is-plain .meta-col:last-child .inner-table {
      font-size: 10.5pt;
    }
    .a4-sheet.is-plain .inner-table td {
      padding: 2px 2px;
      vertical-align: top;
    }
    .a4-sheet.is-plain .inner-table td.lbl {
      width: 144px;
      font-weight: 400;
      white-space: nowrap;
    }
    .a4-sheet.is-plain .meta-col:last-child .inner-table td.lbl {
      width: 82px;
    }
    .a4-sheet.is-plain .inner-table td.sep {
      width: 10px;
      text-align: center;
    }
    .a4-sheet.is-plain .inner-table td.val {
      border-bottom: none;
      min-height: 15px;
      font-weight: 400;
    }
    .a4-sheet.is-plain .sheet-title {
      text-align: center;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 11pt;
      font-weight: 700;
      margin: 3px 0 3px;
    }
    .plain-area {
      flex: 1;
      border-top: 0.75pt solid #000000;
    }

    @media print {
      body { background: #ffffff; padding: 0; }
      .no-print { display: none !important; }
      .sheets-root { gap: 0; }
      .a4-sheet {
        width: 210mm;
        height: 297mm;
        overflow: hidden;
        box-shadow: none;
        page-break-after: always;
      }
      .a4-sheet.is-lined { padding: 0 0 8mm 0; }
      .a4-sheet.is-lined.is-cont { padding: 10mm 0; }
      .a4-sheet.is-plain { padding: 11mm 13mm; }
      .a4-sheet:last-child { page-break-after: auto; }
    }
  </style>
</head>
<body>
  <div class="toolbar no-print">
    <div class="tb-left">
      <span class="tb-title">Lembar Jawaban UNPAM</span>
      <span class="tb-label">Semester:</span>
      <input id="ctrl-semester" class="tb-input tb-input-xs" type="text" placeholder="cth: 4" value="${semesterVal}" />
      <span class="tb-label">Prodi:</span>
      <input id="ctrl-prodi" class="tb-input" type="text" placeholder="Isi Program Studi (opsional)" value="${prodiVal}" />
    </div>
    <div class="tb-right">
      <select id="ctrl-variant" class="tb-select" title="Format kertas">
        <option value="lined" ${variant === "lined" ? "selected" : ""}>Bergaris</option>
        <option value="plain" ${variant === "plain" ? "selected" : ""}>Polos (Tidak Bergaris)</option>
      </select>
      <select id="ctrl-pages" class="tb-select" title="Jumlah halaman cetak">
        <option value="1" ${pageCount === 1 ? "selected" : ""}>1 Halaman</option>
        <option value="2" ${pageCount === 2 ? "selected" : ""}>2 Halaman</option>
        <option value="3" ${pageCount === 3 ? "selected" : ""}>3 Halaman</option>
        <option value="4" ${pageCount === 4 ? "selected" : ""}>4 Halaman</option>
      </select>
      <button id="btn-print" class="tb-btn primary" type="button">Cetak / Simpan PDF</button>
    </div>
  </div>
  <main id="sheets-root" class="sheets-root">
    ${renderSheetsHtml(variant, pageCount, data)}
  </main>
  <script>
    (function () {
      var state = {
        variant: ${safeJsonForScript(variant)},
        pageCount: ${pageCount},
        data: ${safeJsonForScript(data)}
      };
      var root = document.getElementById('sheets-root');
      var selVariant = document.getElementById('ctrl-variant');
      var selPages = document.getElementById('ctrl-pages');
      var inpSemester = document.getElementById('ctrl-semester');
      var inpProdi = document.getElementById('ctrl-prodi');
      var btnPrint = document.getElementById('btn-print');

      function esc(v) {
        return String(v || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
      }

      function syncSemesterDom(val) {
        state.data.semesterLabel = val;
        var sk = [val, state.data.kelas].filter(Boolean).join(' / ');
        document.querySelectorAll('.val-semester').forEach(function (el) { el.textContent = val; });
        document.querySelectorAll('.val-semester-kelas').forEach(function (el) { el.textContent = sk; });
      }

      function rebuild() {
        var v = state.variant;
        var d = state.data;
        var sk = [d.semesterLabel, d.kelas].filter(Boolean).join(' / ');
        var left = v === 'plain'
          ? '<tr><td class="lbl">Nama Mahasiswa</td><td class="sep">:</td><td class="val">' + esc(d.studentName) + '</td></tr>' +
            '<tr><td class="lbl">Nomor Induk Mahasiswa</td><td class="sep">:</td><td class="val">' + esc(d.studentNim) + '</td></tr>' +
            '<tr><td class="lbl">Semester</td><td class="sep">:</td><td class="val val-semester">' + esc(d.semesterLabel) + '</td></tr>' +
            '<tr><td class="lbl">Program Studi</td><td class="sep">:</td><td class="val val-prodi">' + esc(d.prodi) + '</td></tr>'
          : '<tr><td class="lbl">Nama Mahasiswa</td><td class="sep">:</td><td class="val">' + esc(d.studentName) + '</td></tr>' +
            '<tr><td class="lbl">Nomor Induk Mahasiswa</td><td class="sep">:</td><td class="val">' + esc(d.studentNim) + '</td></tr>' +
            '<tr><td class="lbl">Semester / Kelas</td><td class="sep">:</td><td class="val val-semester-kelas">' + esc(sk) + '</td></tr>' +
            '<tr><td class="lbl">Program Studi</td><td class="sep">:</td><td class="val val-prodi">' + esc(d.prodi) + '</td></tr>';
        var right = v === 'plain'
          ? '<tr><td class="lbl">Mata Kuliah</td><td class="sep">:</td><td class="val">' + esc(d.courseTitle) + '</td></tr>' +
            '<tr><td class="lbl">Nama Dosen</td><td class="sep">:</td><td class="val">' + esc(d.lecturer) + '</td></tr>' +
            '<tr><td class="lbl">Kelas</td><td class="sep">:</td><td class="val">' + esc(d.kelas) + '</td></tr>' +
            '<tr><td class="lbl">Nilai</td><td class="sep">:</td><td class="val"></td></tr>'
          : '<tr><td class="lbl">Mata Kuliah</td><td class="sep">:</td><td class="val">' + esc(d.courseTitle) + '</td></tr>' +
            '<tr><td class="lbl">Nama Dosen</td><td class="sep">:</td><td class="val">' + esc(d.lecturer) + '</td></tr>' +
            '<tr><td class="lbl">Nilai</td><td class="sep">:</td><td class="val"></td></tr>';

        var a1 = v === 'plain'
          ? 'Jl. Surya Kencana No.1 Pamulang Barat, Pamulang, Tangerang Selatan, Banten kode Pos 15417'
          : 'Jln. Surya Kencana No.1 Pamulang Barat, Pamulang, Tangerang Selatan - Banten, Kode Pos 15417';
        var a2 = v === 'plain'
          ? 'Telp 021-7412566 Fax. 021-7412566'
          : 'Telp/Fax. (021) 741 2566, Website: www.unpam.ac.id';

        var inner = '<header class="kop">' +
          '<img class="kop-logo" src="' + ${safeJsonForScript(UNPAM_LOGO_DATA_URI)} + '" alt="Logo Universitas Pamulang" />' +
          '<div class="kop-text">' +
            '<div class="kop-yayasan">YAYASAN SASMITA JAYA</div>' +
            '<div class="kop-univ">UNIVERSITAS PAMULANG</div>' +
            '<div class="kop-addr">' + a1 + '</div>' +
            '<div class="kop-addr">' + a2 + '</div>' +
          '</div></header><hr class="kop-divider" />' +
          '<section class="meta-box"><table class="meta-table"><tbody><tr>' +
          '<td class="meta-col"><table class="inner-table">' + left + '</table></td>' +
          '<td class="meta-col"><table class="inner-table">' + right + '</table></td>' +
          '</tr></tbody></table></section><div class="sheet-title">LEMBAR JAWABAN</div>';

        var kop = v === 'plain' ? inner : '<div class="kop-wrap">' + inner + '</div>';
        var vClass = v === 'plain' ? 'is-plain' : 'is-lined';

        var html = '';
        for (var p = 1; p <= state.pageCount; p++) {
          var isFirst = p === 1;
          var lines = '';
          if (v === 'lined') {
            var count = isFirst ? 30 : 39;
            for (var i = 0; i < count; i++) {
              lines += '<div class="ruled-row"><span class="ruled-margin"></span><span class="ruled-body"></span></div>';
            }
            lines = '<div class="ruled-area">' + lines + '</div>';
          } else {
            lines = '<div class="plain-area"></div>';
          }
          html += '<article class="a4-sheet ' + vClass + ' ' + (isFirst ? 'is-first' : 'is-cont') + '">' + (isFirst ? kop : '') + lines + '</article>';
        }
        root.innerHTML = html;
      }

      if (root) root.dataset.bound = '1';
      selVariant.addEventListener('change', function () {
        state.variant = selVariant.value === 'plain' ? 'plain' : 'lined';
        rebuild();
      });
      selPages.addEventListener('change', function () {
        state.pageCount = Math.min(4, Math.max(1, parseInt(selPages.value, 10) || 2));
        rebuild();
      });
      inpSemester.addEventListener('input', function () {
        syncSemesterDom(inpSemester.value);
      });
      inpProdi.addEventListener('input', function () {
        state.data.prodi = inpProdi.value;
        document.querySelectorAll('.val-prodi').forEach(function (el) {
          el.textContent = inpProdi.value;
        });
      });
      btnPrint.addEventListener('click', function () {
        window.print();
      });
    })();
  <\/script>
</body>
</html>`;
  }
  function openAnswerSheetPrintWindow(options = {}) {
    if (typeof window === "undefined") return { ok: false, reason: "no_window" };
    const win = window.open("", "_blank");
    if (!win) return { ok: false, reason: "popup_blocked" };
    const html = buildAnswerSheetHtml(options);
    win.document.open();
    win.document.write(html);
    win.document.close();
    try {
      const doc = win.document;
      const root = doc.getElementById("sheets-root");
      if (root && root.dataset.bound !== "1") {
        root.dataset.bound = "1";
        const selVariant = doc.getElementById("ctrl-variant");
        const selPages = doc.getElementById("ctrl-pages");
        const inpSemester = doc.getElementById("ctrl-semester");
        const inpProdi = doc.getElementById("ctrl-prodi");
        const btnPrint = doc.getElementById("btn-print");
        const state = {
          variant: options.variant === "plain" ? "plain" : "lined",
          pageCount: Math.min(4, Math.max(1, parseInt(options.pageCount, 10) || 2)),
          semesterLabel: options.semesterLabel || "",
          prodi: options.prodi || ""
        };
        const refresh = () => {
          const nextHtml = buildAnswerSheetHtml({
            ...options,
            variant: state.variant,
            pageCount: state.pageCount,
            semesterLabel: state.semesterLabel,
            prodi: state.prodi
          });
          const match = nextHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
          if (match && root) root.innerHTML = match[1];
        };
        selVariant?.addEventListener("change", () => {
          state.variant = selVariant.value === "plain" ? "plain" : "lined";
          refresh();
        });
        selPages?.addEventListener("change", () => {
          state.pageCount = Math.min(4, Math.max(1, parseInt(selPages.value, 10) || 2));
          refresh();
        });
        inpSemester?.addEventListener("input", () => {
          state.semesterLabel = inpSemester.value;
          const sk = [inpSemester.value, options.kelas || ""].filter(Boolean).join(" / ");
          doc.querySelectorAll(".val-semester").forEach((el) => {
            el.textContent = inpSemester.value;
          });
          doc.querySelectorAll(".val-semester-kelas").forEach((el) => {
            el.textContent = sk;
          });
        });
        inpProdi?.addEventListener("input", () => {
          state.prodi = inpProdi.value;
          doc.querySelectorAll(".val-prodi").forEach((el) => {
            el.textContent = inpProdi.value;
          });
        });
        btnPrint?.addEventListener("click", () => win.print());
      }
    } catch {
    }
    return { ok: true };
  }

  // src/content/token.js
  var ALL_MODELS = ACTIVE_FREE_MODELS.map((m) => ({ id: m.id, name: m.label }));
  var MentariDashboard = class {
    constructor() {
      this.host = null;
      this.shadow = null;
      this.isOpen = false;
      this.courses = [];
      this.activeForums = [];
      this.evaluations = [];
      this.courseDetails = {};
      this.hasSyncedCourseDetails = false;
      this.students = [];
      this.courseSearchQuery = "";
      this.expandedCourseCards = /* @__PURE__ */ new Set();
      this.expandedCourseSections = /* @__PURE__ */ new Map();
      this._visibleCourseTabCodes = [];
      this.studentSearchQuery = "";
      this.studentCourseFilter = "all";
      this.expandedStudentNims = /* @__PURE__ */ new Set();
      this._quizResultCache = /* @__PURE__ */ new Map();
      this._quizResultInFlight = /* @__PURE__ */ new Set();
      this._fetchGeneration = 0;
      this.forumFilter = "all";
      this.forumSearchQuery = "";
      this.expandedForumCourses = /* @__PURE__ */ new Set();
      this._userModifiedForumAccordion = false;
      this.courseForumsMeta = {};
      this._lastSyncedAt = null;
      this._isRefreshingForums = false;
      this.evalFilter = "all";
      this.evalSearchQuery = "";
      this.evalTypeFilter = "all";
      this.expandedCourses = /* @__PURE__ */ new Set();
      this._userModifiedAccordion = false;
      this._currentFetchPromise = null;
      this._studentName = "";
      this._studentNim = "";
      this._studentProdi = "";
      this._detectedProdi = "";
      this._prodiDirectory = [];
      this._activeSemesterName = "";
      this.examItems = [];
      this.examFilter = "all";
      this.expandedExamIds = /* @__PURE__ */ new Set();
      this._updateInfo = null;
      this._autoCheckUpdate = true;
      this._shownUpdateToast = false;
      this.currentTheme = ThemeHelper.detectSystemTheme();
      this._init();
    }
    async _init() {
      console.log("[Mentari Mod] Dashboard & Token Engine aktif.");
      try {
        this.currentTheme = await ThemeHelper.getEffectiveTheme();
        ThemeHelper.watchTheme((newTheme) => {
          this._applyTheme(newTheme);
        });
      } catch {
      }
      UnpamAuth.installLiveSniffer();
      window.addEventListener("mentari-toggle-popup", () => {
        this.toggleModal();
      });
      window.addEventListener("mentari-token-captured", () => {
        this._prefetchData();
      });
      try {
        const prefs = await Storage.get(["mentari_student_prodi", "mentari_auto_check_update"]);
        this._studentProdi = String(prefs.mentari_student_prodi || "").trim();
        this._autoCheckUpdate = prefs.mentari_auto_check_update !== false;
        if (this._autoCheckUpdate) {
          setTimeout(() => this._checkForExtensionUpdate(false, true), 2500);
        }
      } catch {
      }
      window.addEventListener("mentari-account-switched", () => {
        this._fetchGeneration += 1;
        this.courses = [];
        this.activeForums = [];
        this.evaluations = [];
        this.examItems = [];
        this.expandedExamIds.clear();
        this._activeSemesterName = "";
        this._detectedProdi = "";
        this._prodiDirectory = [];
        this.courseDetails = {};
        this.hasSyncedCourseDetails = false;
        this.students = [];
        this.courseForumsMeta = {};
        this.courseSearchQuery = "";
        this.studentSearchQuery = "";
        this.studentCourseFilter = "all";
        this.expandedCourseCards.clear();
        this.expandedCourseSections.clear();
        this.expandedStudentNims.clear();
        this._quizResultCache.clear();
        this._quizResultInFlight.clear();
        this._studentName = "";
        this._studentNim = "";
        this._currentFetchPromise = null;
        if (this.isOpen) {
          this._renderCourses([]);
          this._renderStudents([]);
          this._renderExamTab();
          this._renderTopBanners();
          const evalContainer = this.shadow?.getElementById("eval-list-container");
          if (evalContainer) evalContainer.innerHTML = '<div class="loading-text">Memuat data akun baru...</div>';
          const forumContainer = this.shadow?.getElementById("forum-list-container");
          if (forumContainer) forumContainer.innerHTML = '<div class="loading-text">Memuat forum akun baru...</div>';
        }
        this._prefetchData();
      });
      window.addEventListener("mentari-route-change", () => {
        if (typeof window !== "undefined" && window.location.pathname.startsWith("/login")) {
          if (this.isOpen) this.closeModal();
          return;
        }
        try {
          window.dispatchEvent(new CustomEvent("mentari-request-token-sync"));
        } catch {
        }
        this._prefetchData();
      });
    }
    async toggleModal() {
      if (this.isOpen) {
        this.closeModal();
      } else {
        await this.openModal();
      }
    }
    async openModal() {
      if (!this.host) {
        this._buildDashboardDOM();
      }
      this._applyTheme(this.currentTheme);
      const overlay = this.shadow.querySelector(".overlay");
      overlay.classList.add("open");
      this.isOpen = true;
      this.expandedCourses.clear();
      this._userModifiedAccordion = false;
      this.expandedForumCourses.clear();
      this._userModifiedForumAccordion = false;
      await this._renderFromCache();
      this._loadCoursesAndForums();
    }
    closeModal() {
      if (!this.shadow) return;
      const overlay = this.shadow.querySelector(".overlay");
      const modalEl = this.shadow.querySelector(".modal");
      if (overlay) overlay.classList.remove("open");
      if (modalEl && !modalEl.style.left) {
        modalEl.style.transform = "";
      }
      this.isOpen = false;
    }
    _buildDashboardDOM() {
      this.host = document.createElement("div");
      this.host.id = "mentari-dashboard-host";
      this.shadow = this.host.attachShadow({ mode: "closed" });
      const style = document.createElement("style");
      style.textContent = `
      * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }

      /* Custom Modern Scrollbars */
      ::-webkit-scrollbar {
        width: 6px;
        height: 6px;
      }
      ::-webkit-scrollbar-track {
        background: transparent;
      }
      ::-webkit-scrollbar-thumb {
        background: rgba(212, 175, 55, 0.28);
        border-radius: 4px;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: rgba(212, 175, 55, 0.55);
      }
      ::-webkit-scrollbar-button {
        display: none !important;
        width: 0 !important;
        height: 0 !important;
      }
      * {
        scrollbar-width: thin;
        scrollbar-color: rgba(212, 175, 55, 0.3) transparent;
      }

      /* Modern Range Slider */
      input[type="range"] {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 6px;
        background: rgba(255, 255, 255, 0.12);
        border-radius: 4px;
        outline: none;
      }
      input[type="range"]::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: #d4af37;
        cursor: pointer;
        box-shadow: 0 0 10px rgba(212, 175, 55, 0.5);
        transition: transform 0.15s ease, background-color 0.15s ease;
      }
      input[type="range"]::-webkit-slider-thumb:hover {
        transform: scale(1.2);
        background: #f3cf55;
      }

      @keyframes tabFadeSlide {
        from { opacity: 0; transform: translateY(6px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes panelReveal {
        from { opacity: 0; transform: translateY(-4px); }
        to { opacity: 1; transform: translateY(0); }
      }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          transition-duration: 0.01ms !important;
        }
      }

      .overlay {
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.14);
        backdrop-filter: blur(0px);
        -webkit-backdrop-filter: blur(0px);
        z-index: 2147483642;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.24s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.24s cubic-bezier(0.16, 1, 0.3, 1), backdrop-filter 0.28s cubic-bezier(0.16, 1, 0.3, 1), -webkit-backdrop-filter 0.28s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.24s ease;
      }
      .overlay.theme-light {
        background: rgba(255, 255, 255, 0.08);
      }
      .overlay.open {
        opacity: 1;
        visibility: visible;
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
      }
      .modal {
        width: 760px;
        max-width: 94vw;
        height: 600px;
        max-height: 88vh;
        background: #141519;
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 14px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.48);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        color: #f1f5f9;
        position: relative;
        opacity: 0;
        transform: translateY(12px) scale(0.97);
        transition: opacity 0.22s ease, transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease, border-color 0.2s ease;
      }
      .overlay.open .modal {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
      .header {
        padding: 16px 22px;
        background: rgba(255, 255, 255, 0.02);
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        cursor: grab;
        user-select: none;
      }
      .header:active {
        cursor: grabbing;
      }
      .header-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .theme-toggle-btn {
        background: none;
        border: none;
        color: #888;
        cursor: pointer;
        padding: 5px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        transition: all 0.2s;
      }
      .theme-toggle-btn:hover {
        color: #d4af37;
        background: rgba(255, 255, 255, 0.06);
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 10px;
        color: #fff;
        font-weight: 800;
        font-size: 15px;
      }
      .brand-badge {
        background: rgba(212, 175, 55, 0.2);
        color: #d4af37;
        font-size: 11px;
        padding: 2px 8px;
        border-radius: 6px;
        font-weight: 700;
      }
      .close-btn {
        background: none;
        border: none;
        color: #888;
        cursor: pointer;
        padding: 4px;
        display: flex;
        border-radius: 6px;
        transition: color 0.2s;
      }
      .close-btn:hover { color: #fff; }
      
      /* Tabs Bar */
      .tabs-bar {
        display: flex;
        padding: 0 16px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        background: rgba(0, 0, 0, 0.35);
        overflow-x: auto;
        flex-shrink: 0;
        gap: 4px;
      }
      .tab-btn {
        background: transparent;
        border: none;
        padding: 12px 16px;
        color: #999;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        position: relative;
        transition: all 0.2s;
        white-space: nowrap;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        border-bottom: 2px solid transparent;
      }
      .tab-btn:hover {
        color: #fff;
        background: rgba(255, 255, 255, 0.03);
      }
      .tab-btn.active {
        color: #f59e0b;
        border-bottom-color: #f59e0b;
        background: rgba(245, 158, 11, 0.08);
      }
      .tab-content {
        flex-grow: 1;
        padding: 20px 22px;
        overflow-y: auto;
        display: none;
      }
      .tab-content.active {
        display: block;
        animation: tabFadeSlide 0.22s cubic-bezier(0.16, 1, 0.3, 1);
      }

      /* Filter Pills */
      .filter-pills {
        display: flex;
        gap: 8px;
        margin-bottom: 16px;
        flex-wrap: wrap;
      }
      .filter-pill {
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #aaa;
        padding: 6px 14px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s;
        white-space: nowrap;
        display: inline-flex;
        align-items: center;
      }
      .filter-pill:hover {
        background: rgba(255, 255, 255, 0.1);
        color: #ddd;
      }
      .filter-pill.active {
        background: rgba(212, 175, 55, 0.2);
        border-color: rgba(212, 175, 55, 0.5);
        color: #d4af37;
      }
      .filter-pill .pill-count {
        background: rgba(255, 255, 255, 0.12);
        padding: 1px 7px;
        border-radius: 10px;
        font-size: 10px;
        margin-left: 6px;
        font-weight: 700;
      }
      .filter-pill.active .pill-count {
        background: rgba(212, 175, 55, 0.35);
        color: #fff;
      }

      /* Forum Controls & Search */
      .forum-controls {
        display: flex;
        gap: 10px;
        margin-bottom: 14px;
        flex-wrap: wrap;
        align-items: center;
      }
      .forum-search-wrap {
        flex: 1;
        min-width: 220px;
        position: relative;
        display: flex;
        align-items: center;
      }
      .forum-search-icon {
        position: absolute;
        left: 12px;
        color: #888;
        pointer-events: none;
      }
      .forum-search-input {
        width: 100%;
        background: #19191f;
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #fff;
        padding: 8px 32px 8px 34px;
        border-radius: 8px;
        font-size: 12px;
        outline: none;
        transition: border-color 0.2s;
      }
      .forum-search-input:focus {
        border-color: #d4af37;
      }
      .forum-search-clear {
        position: absolute;
        right: 10px;
        background: none;
        border: none;
        color: #888;
        font-size: 16px;
        cursor: pointer;
        display: none;
        line-height: 1;
      }
      .forum-search-clear:hover { color: #fff; }
      .forum-filter-actions {
        display: flex;
        gap: 8px;
        align-items: center;
        flex-wrap: wrap;
      }
      .forum-toggle-all-btn {
        background: rgba(255, 255, 255, 0.06);
        color: #ddd;
        border: 1px solid rgba(255, 255, 255, 0.1);
        padding: 8px 12px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 6px;
        transition: all 0.2s;
        white-space: nowrap;
      }
      .forum-toggle-all-btn:hover {
        background: rgba(255, 255, 255, 0.12);
        color: #fff;
      }

      .forum-sync-time {
        font-size: 11px;
        color: #888;
        display: flex;
        align-items: center;
        gap: 5px;
        padding: 0 4px;
      }

      /* Forum Accordion Card & Items */
      .forum-course-card {
        background: rgba(255, 255, 255, 0.02);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 12px;
        margin-bottom: 10px;
        overflow: hidden;
        transition: border-color 0.2s;
      }
      .forum-course-card:hover {
        border-color: rgba(212, 175, 55, 0.2);
      }
      .forum-accordion-header {
        padding: 12px 16px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        user-select: none;
        background: rgba(255, 255, 255, 0.02);
        transition: background 0.15s;
      }
      .forum-accordion-header:hover {
        background: rgba(255, 255, 255, 0.05);
      }
      .forum-accordion-title {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 13px;
        font-weight: 700;
        color: #fff;
        min-width: 0;
      }
      .forum-accordion-title span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .forum-accordion-meta {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }
      .forum-accordion-chevron {
        transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        color: #888;
      }
      .forum-accordion-chevron.open {
        transform: rotate(180deg);
        color: #d4af37;
      }
      .forum-accordion-content {
        display: none;
        padding: 10px 14px 14px;
        border-top: 1px solid rgba(255, 255, 255, 0.04);
      }
      .forum-accordion-content.open {
        display: block;
        animation: panelReveal 0.2s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .forum-item {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 10px;
        padding: 10px 14px;
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        transition: all 0.2s;
      }
      .forum-item:hover {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(212, 175, 55, 0.2);
      }
      .forum-item-info {
        flex: 1;
        min-width: 0;
      }
      .forum-item-title {
        font-size: 12px;
        font-weight: 600;
        color: #ddd;
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .forum-item-meta {
        font-size: 10px;
        color: #777;
        margin-top: 2px;
      }
      .forum-btn-action {
        background: rgba(212, 175, 55, 0.15);
        color: #d4af37;
        border: 1px solid rgba(212, 175, 55, 0.35);
        padding: 5px 12px;
        border-radius: 7px;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.2s;
        white-space: nowrap;
        text-decoration: none;
      }
      .forum-btn-action:hover {
        background: #d4af37;
        color: #121212;
      }
      .forum-unavailable-box {
        background: rgba(245, 158, 11, 0.06);
        border: 1px dashed rgba(245, 158, 11, 0.25);
        border-radius: 9px;
        padding: 10px 14px;
        margin-top: 8px;
        margin-bottom: 6px;
      }
      .forum-unavailable-header {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        font-weight: 600;
        color: #fbbf24;
      }
      .forum-unavailable-title {
        font-size: 12px;
        font-weight: 600;
        color: #fbbf24;
      }
      .forum-unavailable-reason {
        font-size: 11px;
        color: #aaa;
        margin-top: 4px;
        margin-left: 22px;
        line-height: 1.4;
      }
      .forum-completed-box {
        background: rgba(16, 185, 129, 0.08);
        border: 1px solid rgba(16, 185, 129, 0.25);
        border-radius: 8px;
        padding: 10px 12px;
        margin-top: 8px;
        margin-bottom: 6px;
      }
      .forum-completed-header {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        font-weight: 600;
        color: #10b981;
      }
      .forum-completed-title {
        font-size: 12px;
        font-weight: 600;
        color: #10b981;
      }
      .forum-completed-reason {
        font-size: 11px;
        color: #94a3b8;
        margin-top: 4px;
        margin-left: 22px;
        line-height: 1.4;
      }

      /* Legacy Forum Card & Open Button Fallback */
      .forum-card {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 12px;
        padding: 14px 16px;
        margin-bottom: 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        transition: all 0.2s;
      }
      .forum-card:hover {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(212, 175, 55, 0.3);
      }
      .forum-title {
        font-size: 13px;
        font-weight: 700;
        color: #fff;
        margin-bottom: 4px;
      }
      .forum-course {
        font-size: 11px;
        color: #999;
      }
      .btn-open-forum {
        background: #d4af37;
        color: #121212;
        border: none;
        padding: 6px 14px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 700;
        text-decoration: none;
        cursor: pointer;
        white-space: nowrap;
      }

      /* Status Badges */
      .badge {
        display: inline-block;
        font-size: 10px;
        font-weight: 700;
        padding: 2px 8px;
        border-radius: 4px;
        margin-left: 6px;
      }
      .badge-done {
        color: #10b981;
        background: rgba(16, 185, 129, 0.15);
      }
      .badge-pending {
        color: #f59e0b;
        background: rgba(245, 158, 11, 0.15);
      }
      .badge-locked {
        color: #6b7280;
        background: rgba(107, 114, 128, 0.15);
      }
      .badge-ready {
        color: #10b981;
        background: rgba(16, 185, 129, 0.15);
        border: 1px solid rgba(16, 185, 129, 0.3);
      }
      .badge-waiting-forum {
        color: #f59e0b;
        background: rgba(245, 158, 11, 0.15);
        border: 1px solid rgba(245, 158, 11, 0.3);
      }
      .badge-waiting-lecturer {
        color: #94a3b8;
        background: rgba(148, 163, 184, 0.15);
        border: 1px solid rgba(148, 163, 184, 0.25);
      }
      .badge-waiting-pre {
        color: #38bdf8;
        background: rgba(56, 189, 248, 0.15);
        border: 1px solid rgba(56, 189, 248, 0.3);
      }
      .badge-waiting-post {
        color: #c084fc;
        background: rgba(192, 132, 252, 0.15);
        border: 1px solid rgba(192, 132, 252, 0.3);
      }

      /* Evaluasi Tab & Accordion */
      .eval-controls {
        display: flex;
        gap: 10px;
        margin-bottom: 14px;
        flex-wrap: wrap;
        align-items: center;
      }
      .eval-search-wrap {
        flex: 1;
        min-width: 220px;
        position: relative;
        display: flex;
        align-items: center;
      }
      .eval-search-icon {
        position: absolute;
        left: 12px;
        color: #888;
        pointer-events: none;
      }
      .eval-search-input {
        width: 100%;
        background: #19191f;
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #fff;
        padding: 8px 32px 8px 34px;
        border-radius: 8px;
        font-size: 12px;
        outline: none;
        transition: border-color 0.2s;
      }
      .eval-search-input:focus {
        border-color: #d4af37;
      }
      .eval-search-clear {
        position: absolute;
        right: 10px;
        background: none;
        border: none;
        color: #888;
        font-size: 16px;
        cursor: pointer;
        display: none;
        line-height: 1;
      }
      .eval-search-clear:hover { color: #fff; }
      .eval-filter-actions {
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .eval-type-select {
        background: #19191f;
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #fff;
        padding: 8px 12px;
        border-radius: 8px;
        font-size: 12px;
        outline: none;
        cursor: pointer;
      }
      .eval-type-select:focus {
        border-color: #d4af37;
      }
      .eval-toggle-all-btn {
        background: rgba(255, 255, 255, 0.06);
        color: #ddd;
        border: 1px solid rgba(255, 255, 255, 0.1);
        padding: 8px 12px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 6px;
        transition: all 0.2s;
        white-space: nowrap;
      }
      .eval-toggle-all-btn:hover {
        background: rgba(255, 255, 255, 0.12);
        color: #fff;
      }
      .eval-autopilot-btn {
        background: rgba(212, 175, 55, 0.18);
        border-color: rgba(212, 175, 55, 0.45);
        color: #fbbf24;
        font-weight: 700;
      }
      .eval-autopilot-btn:hover {
        background: rgba(212, 175, 55, 0.28);
        color: #fde68a;
      }
      @keyframes mentari-spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .spin-animation {
        animation: mentari-spin 1s linear infinite;
      }
      .eval-course-card {
        background: rgba(255, 255, 255, 0.02);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 12px;
        margin-bottom: 10px;
        overflow: hidden;
        transition: border-color 0.2s;
      }
      .eval-course-card:hover {
        border-color: rgba(212, 175, 55, 0.2);
      }
      .eval-accordion-header {
        padding: 12px 16px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        user-select: none;
        background: rgba(255, 255, 255, 0.02);
        transition: background 0.15s;
      }
      .eval-accordion-header:hover {
        background: rgba(255, 255, 255, 0.05);
      }
      .eval-accordion-title {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 13px;
        font-weight: 700;
        color: #fff;
        min-width: 0;
      }
      .eval-accordion-title span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .eval-accordion-meta {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }
      .eval-accordion-chevron {
        transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        color: #888;
      }
      .eval-accordion-chevron.open {
        transform: rotate(180deg);
        color: #d4af37;
      }
      .eval-accordion-content {
        display: none;
        padding: 10px 14px 14px;
        border-top: 1px solid rgba(255, 255, 255, 0.04);
      }
      .eval-accordion-content.open {
        display: block;
        animation: panelReveal 0.2s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .eval-section-label {
        font-size: 11px;
        font-weight: 700;
        color: #d4af37;
        padding: 6px 0 4px;
        margin-top: 6px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }
      .eval-item {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 10px;
        padding: 10px 14px;
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        transition: all 0.2s;
      }
      .eval-item:hover {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(212, 175, 55, 0.2);
      }
      .eval-item-info {
        flex: 1;
        min-width: 0;
      }
      .eval-item-title {
        font-size: 12px;
        font-weight: 600;
        color: #ddd;
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .eval-item-meta {
        font-size: 10px;
        color: #777;
        margin-top: 2px;
      }
      .eval-btn-action {
        background: rgba(212, 175, 55, 0.15);
        color: #d4af37;
        border: 1px solid rgba(212, 175, 55, 0.35);
        padding: 5px 12px;
        border-radius: 7px;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.2s;
        white-space: nowrap;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .eval-btn-action:hover {
        background: rgba(212, 175, 55, 0.3);
      }
      .eval-btn-done {
        background: rgba(16, 185, 129, 0.1);
        color: #10b981;
        border-color: rgba(16, 185, 129, 0.3);
        cursor: default;
      }
      .eval-btn-locked {
        background: rgba(107, 114, 128, 0.1);
        color: #6b7280;
        border-color: rgba(107, 114, 128, 0.2);
        cursor: not-allowed;
      }
      .eval-btn-ready {
        background: rgba(16, 185, 129, 0.15);
        color: #10b981;
        border-color: rgba(16, 185, 129, 0.4);
      }
      .eval-btn-ready:hover {
        background: rgba(16, 185, 129, 0.3);
        color: #34d399;
      }
      .eval-btn-goto-forum {
        background: rgba(245, 158, 11, 0.15);
        color: #f59e0b;
        border-color: rgba(245, 158, 11, 0.4);
      }
      .eval-btn-goto-forum:hover {
        background: rgba(245, 158, 11, 0.3);
        color: #fbbf24;
      }
      .eval-btn-blocked {
        background: rgba(255, 255, 255, 0.04);
        color: #777;
        border-color: rgba(255, 255, 255, 0.08);
        cursor: not-allowed;
      }
      .eval-status-hint {
        font-size: 10px;
        font-weight: 500;
        opacity: 0.9;
      }
      .eval-status-hint.hint-forum { color: #f59e0b; }
      .eval-status-hint.hint-lecturer { color: #94a3b8; }
      .eval-status-hint.hint-pre { color: #38bdf8; }
      .eval-status-hint.hint-post { color: #c084fc; }
      .eval-status-hint.hint-ready { color: #10b981; }
      .eval-type-icon {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
      }
      .eval-summary {
        background: rgba(212, 175, 55, 0.08);
        border: 1px solid rgba(212, 175, 55, 0.2);
        border-radius: 10px;
        padding: 12px 16px;
        margin-bottom: 16px;
        display: flex;
        gap: 20px;
        flex-wrap: wrap;
      }
      .eval-stat {
        text-align: center;
      }
      .eval-stat-value {
        font-size: 20px;
        font-weight: 800;
        color: #d4af37;
      }
      .eval-stat-label {
        font-size: 10px;
        color: #999;
        margin-top: 2px;
      }

      /* Settings */
      .settings-group {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .settings-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14px;
        background: rgba(255, 255, 255, 0.03);
        border-radius: 12px;
        gap: 16px;
      }
      .settings-info h4 { font-size: 13px; font-weight: 600; color: #fff; margin-bottom: 2px; }
      .settings-info p { font-size: 11px; color: #888; }
      .select-field {
        background: #1e1e24;
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: #fff;
        padding: 8px 12px;
        border-radius: 8px;
        font-size: 12px;
        outline: none;
        cursor: pointer;
      }
      .select-field:focus { border-color: #d4af37; }
      .btn-config {
        background: rgba(255, 255, 255, 0.08);
        color: #fff;
        border: 1px solid rgba(255, 255, 255, 0.15);
        padding: 8px 14px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s;
        white-space: nowrap;
      }
      .btn-config:hover { background: rgba(255, 255, 255, 0.15); }

      /* Empty state */
      .empty-state {
        text-align: center;
        padding: 40px 16px;
        color: #888;
      }
      .empty-state-icon {
        margin-bottom: 12px;
        opacity: 0.4;
      }
      .loading-text {
        text-align: center;
        padding: 40px;
        color: #888;
        font-size: 13px;
      }

      /* \u2500\u2500\u2500 Light Mode Overrides \u2500\u2500\u2500 */
      .modal.theme-light {
        background: #f8fafc;
        border-color: #cbd5e1;
        box-shadow: 0 25px 60px rgba(0, 0, 0, 0.25);
        color: #1e293b;
        scrollbar-color: #cbd5e1 transparent;
      }
      .modal.theme-light ::-webkit-scrollbar-thumb {
        background: #cbd5e1;
      }
      .modal.theme-light ::-webkit-scrollbar-thumb:hover {
        background: #94a3b8;
      }
      .modal.theme-light .header {
        background: #f8fafc;
        border-bottom-color: #e2e8f0;
      }
      .modal.theme-light .brand {
        color: #0f172a;
      }
      .modal.theme-light .brand-badge {
        background: #eff6ff;
        color: #1e3a8a;
        border: 1px solid #bfdbfe;
      }
      .modal.theme-light .close-btn,
      .modal.theme-light .theme-toggle-btn {
        color: #64748b;
      }
      .modal.theme-light .close-btn:hover,
      .modal.theme-light .theme-toggle-btn:hover {
        color: #0f172a;
        background: rgba(0, 0, 0, 0.05);
      }
      .modal.theme-light .tabs-bar {
        background: #f1f5f9;
        border-bottom-color: #e2e8f0;
      }
      .modal.theme-light .tab-btn {
        color: #64748b;
      }
      .modal.theme-light .tab-btn:hover {
        color: #0f172a;
        background: rgba(0, 0, 0, 0.04);
      }
      .modal.theme-light .tab-btn.active {
        color: #1e3a8a;
        border-bottom-color: #1e3a8a;
        background: #eff6ff;
      }
      .modal.theme-light .filter-pill {
        background: #f1f5f9;
        border-color: #cbd5e1;
        color: #64748b;
      }
      .modal.theme-light .filter-pill:hover {
        background: #e2e8f0;
        color: #1e293b;
      }
      .modal.theme-light .filter-pill.active {
        background: #eff6ff;
        border-color: #1e3a8a;
        color: #1e3a8a;
      }
      .modal.theme-light .filter-pill .pill-count {
        background: rgba(0, 0, 0, 0.08);
      }
      .modal.theme-light .filter-pill.active .pill-count {
        background: #dbeafe;
        color: #1e3a8a;
      }
      .modal.theme-light .forum-search-input,
      .modal.theme-light .eval-search-input,
      .modal.theme-light .eval-type-select,
      .modal.theme-light .select-field {
        background: #ffffff;
        border-color: #cbd5e1;
        color: #0f172a;
      }
      .modal.theme-light .forum-search-input:focus,
      .modal.theme-light .eval-search-input:focus,
      .modal.theme-light .eval-type-select:focus,
      .modal.theme-light .select-field:focus {
        border-color: #d97706;
      }
      .modal.theme-light .forum-search-icon,
      .modal.theme-light .eval-search-icon {
        color: #94a3b8;
      }
      .modal.theme-light .forum-toggle-all-btn,
      .modal.theme-light .eval-toggle-all-btn,
      .modal.theme-light .btn-config {
        background: #f1f5f9;
        border-color: #cbd5e1;
        color: #334155;
      }
      .modal.theme-light .forum-toggle-all-btn:hover,
      .modal.theme-light .eval-toggle-all-btn:hover,
      .modal.theme-light .btn-config:hover {
        background: #e2e8f0;
        color: #0f172a;
      }
      .modal.theme-light .eval-autopilot-btn {
        background: #eff6ff;
        border-color: #93c5fd;
        color: #1e3a8a;
        font-weight: 700;
      }
      .modal.theme-light .eval-autopilot-btn:hover {
        background: #dbeafe;
        border-color: #1e3a8a;
        color: #1e3a8a;
      }

      .modal.theme-light .forum-sync-time {
        color: #64748b;
      }
      .modal.theme-light .forum-course-card,
      .modal.theme-light .eval-course-card {
        background: #ffffff;
        border-color: #e2e8f0;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
      }
      .modal.theme-light .forum-accordion-header,
      .modal.theme-light .eval-accordion-header {
        background: #f8fafc;
      }
      .modal.theme-light .forum-accordion-header:hover,
      .modal.theme-light .eval-accordion-header:hover {
        background: #f1f5f9;
      }
      .modal.theme-light .forum-accordion-title,
      .modal.theme-light .eval-accordion-title {
        color: #0f172a;
      }
      .modal.theme-light .forum-accordion-meta,
      .modal.theme-light .eval-accordion-meta {
        color: #64748b;
      }
      .modal.theme-light .forum-accordion-content,
      .modal.theme-light .eval-accordion-content {
        border-top-color: #f1f5f9;
      }
      .modal.theme-light .forum-card {
        background: #ffffff;
        border-color: rgba(0, 0, 0, 0.08);
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
      }
      .modal.theme-light .forum-card:hover {
        background: #f8fafc;
        border-color: #93c5fd;
      }
      .modal.theme-light .forum-title {
        color: #1e293b !important;
      }
      .modal.theme-light .forum-course {
        color: #64748b !important;
      }
      .modal.theme-light .forum-item,
      .modal.theme-light .eval-item {
        background: #ffffff;
        border-color: #e2e8f0;
      }
      .modal.theme-light .forum-item:hover,
      .modal.theme-light .eval-item:hover {
        background: #f8fafc;
        border-color: #cbd5e1;
      }
      .modal.theme-light .forum-item-title,
      .modal.theme-light .eval-item-title {
        color: #0f172a;
      }
      .modal.theme-light .forum-item-meta,
      .modal.theme-light .eval-item-meta {
        color: #64748b;
      }
      .modal.theme-light .forum-unavailable-box {
        background: rgba(0, 0, 0, 0.02);
        border-color: #cbd5e1;
      }
      .modal.theme-light .forum-unavailable-title {
        color: #475569;
      }
      .modal.theme-light .forum-unavailable-reason {
        color: #64748b;
      }
      .modal.theme-light .forum-completed-box {
        background: rgba(16, 185, 129, 0.06);
        border: 1px solid rgba(16, 185, 129, 0.2);
      }
      .modal.theme-light .forum-completed-title {
        color: #059669;
      }
      .modal.theme-light .forum-completed-reason {
        color: #64748b;
      }
      .modal.theme-light .badge-ready {
        color: #059669;
        background: rgba(16, 185, 129, 0.1);
        border-color: rgba(16, 185, 129, 0.25);
      }
      .modal.theme-light .badge-waiting-forum {
        color: #d97706;
        background: rgba(245, 158, 11, 0.1);
        border-color: rgba(245, 158, 11, 0.25);
      }
      .modal.theme-light .badge-waiting-lecturer {
        color: #475569;
        background: rgba(100, 116, 139, 0.1);
        border-color: rgba(100, 116, 139, 0.2);
      }
      .modal.theme-light .badge-waiting-pre {
        color: #0284c7;
        background: rgba(56, 189, 248, 0.1);
        border-color: rgba(56, 189, 248, 0.25);
      }
      .modal.theme-light .badge-waiting-post {
        color: #7c3aed;
        background: rgba(192, 132, 252, 0.1);
        border-color: rgba(192, 132, 252, 0.25);
      }
      .modal.theme-light .eval-btn-ready {
        background: rgba(16, 185, 129, 0.1);
        color: #059669;
        border-color: rgba(16, 185, 129, 0.35);
      }
      .modal.theme-light .eval-btn-ready:hover {
        background: rgba(16, 185, 129, 0.2);
        color: #047857;
      }
      .modal.theme-light .eval-btn-goto-forum {
        background: rgba(245, 158, 11, 0.1);
        color: #d97706;
        border-color: rgba(245, 158, 11, 0.35);
      }
      .modal.theme-light .eval-btn-goto-forum:hover {
        background: rgba(245, 158, 11, 0.2);
        color: #b45309;
      }
      .modal.theme-light .eval-btn-blocked {
        background: #f1f5f9;
        color: #94a3b8;
        border-color: #cbd5e1;
      }
      .modal.theme-light .eval-status-hint.hint-forum { color: #d97706; }
      .modal.theme-light .eval-status-hint.hint-lecturer { color: #64748b; }
      .modal.theme-light .eval-status-hint.hint-pre { color: #0284c7; }
      .modal.theme-light .eval-status-hint.hint-post { color: #7c3aed; }
      .modal.theme-light .eval-status-hint.hint-ready { color: #059669; }
      .modal.theme-light .eval-summary {
        background: #ffffff;
        border-color: #e2e8f0;
      }
      .modal.theme-light .eval-stat-value {
        color: #0f172a;
      }
      .modal.theme-light .eval-stat-label {
        color: #64748b;
      }
      .modal.theme-light .settings-group {
        background: #ffffff;
        border-color: #e2e8f0;
      }
      .modal.theme-light .settings-item {
        background: #f8fafc;
        border-bottom-color: #f1f5f9;
      }
      .modal.theme-light .settings-info h4 {
        color: #0f172a;
      }
      .modal.theme-light .settings-info p {
        color: #64748b;
      }
      .modal.theme-light .empty-state,
      .modal.theme-light .loading-text {
        color: #64748b;
      }

      /* Collapsible Model & API Status Dropdown */
      .model-status-dropdown {
        background: rgba(255, 255, 255, 0.025);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 12px;
        overflow: hidden;
      }
      .model-status-trigger {
        width: 100%;
        padding: 12px 14px;
        background: transparent;
        border: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        cursor: pointer;
        text-align: left;
        color: #f1f5f9;
        transition: background-color 0.18s;
      }
      .model-status-trigger:hover { background: rgba(255, 255, 255, 0.04); }
      .model-status-trigger-left { display: flex; flex-direction: column; gap: 2px; }
      .model-status-title { font-size: 12.5px; font-weight: 600; color: #f8fafc; }
      .model-status-sub { font-size: 11px; color: #94a3b8; }
      .model-status-chevron { color: #94a3b8; transition: transform 0.2s ease; flex-shrink: 0; }
      .model-status-dropdown.open .model-status-chevron { transform: rotate(180deg); }

      .model-status-panel {
        display: none;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        padding: 12px 14px;
        flex-direction: column;
        gap: 10px;
      }
      .model-status-dropdown.open .model-status-panel {
        display: flex;
        animation: panelReveal 0.2s cubic-bezier(0.16, 1, 0.3, 1);
      }

      .model-status-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }
      .model-status-note { font-size: 11px; color: #94a3b8; line-height: 1.4; }
      .model-status-note a { color: #f59e0b; font-weight: 600; text-decoration: none; }
      .model-status-note a:hover { text-decoration: underline; }
      .btn-sm { padding: 6px 10px; font-size: 11px; }

      .model-status-list { display: flex; flex-direction: column; gap: 6px; }
      .model-status-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 9px 10px;
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);
      }
      .model-status-row.is-active { border-color: rgba(245, 158, 11, 0.4); }
      .ms-left { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
      .ms-name { font-size: 12px; font-weight: 600; color: #f8fafc; display: flex; align-items: center; gap: 6px; }
      .ms-id { font-family: monospace; font-size: 10.5px; color: #94a3b8; }
      .ms-metrics { font-size: 11px; color: #94a3b8; }
      .ms-badge {
        font-size: 10.5px;
        font-weight: 700;
        padding: 3px 8px;
        border-radius: 6px;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .ms-badge.ready { background: rgba(16, 185, 129, 0.14); color: #34d399; }
      .ms-badge.limited { background: rgba(245, 158, 11, 0.16); color: #fbbf24; }
      .ms-badge.exhausted { background: rgba(239, 68, 68, 0.16); color: #f87171; }
      .ms-badge.unconfigured { background: rgba(148, 163, 184, 0.14); color: #94a3b8; }

      /* Light theme overrides for model status dropdown */
      .modal.theme-light .model-status-dropdown {
        background: #ffffff;
        border-color: #e2e8f0;
      }
      .modal.theme-light .model-status-trigger:hover { background: #f8fafc; }
      .modal.theme-light .model-status-title { color: #0f172a; }
      .modal.theme-light .model-status-sub,
      .modal.theme-light .model-status-chevron,
      .modal.theme-light .model-status-note,
      .modal.theme-light .ms-id,
      .modal.theme-light .ms-metrics { color: #64748b; }
      .modal.theme-light .model-status-note a { color: #1e3a8a; }
      .modal.theme-light .model-status-panel { border-top-color: #e2e8f0; background: #f8fafc; }
      .modal.theme-light .model-status-row {
        background: #ffffff;
        border-color: #e2e8f0;
      }
      .modal.theme-light .model-status-row.is-active { border-color: #1e3a8a; }
      .modal.theme-light .ms-name { color: #0f172a; }
      .modal.theme-light .ms-badge.ready { background: #ecfdf5; color: #059669; }
      .modal.theme-light .ms-badge.limited { background: #fffbeb; color: #b45309; }
      .modal.theme-light .ms-badge.exhausted { background: #fef2f2; color: #dc2626; }
      .modal.theme-light .ms-badge.unconfigured { background: #f1f5f9; color: #64748b; }

      /* Unified /antislop-ui Light Mode Navy Accents & Polish */
      .modal.theme-light {
        background: #ffffff;
        border-color: #e2e8f0;
        box-shadow: 0 24px 56px rgba(15, 23, 42, 0.16);
        color: #0f172a;
      }
      .modal.theme-light .tabs-bar {
        background: #f8fafc;
        border-bottom-color: #e2e8f0;
      }
      .modal.theme-light .forum-search-input:focus,
      .modal.theme-light .eval-search-input:focus,
      .modal.theme-light .eval-type-select:focus,
      .modal.theme-light .select-field:focus {
        border-color: #1e3a8a;
        box-shadow: 0 0 0 2px rgba(30, 58, 138, 0.14);
      }
      .modal.theme-light .forum-course-card:hover,
      .modal.theme-light .eval-course-card:hover {
        border-color: #cbd5e1;
      }
      .modal.theme-light .forum-accordion-chevron.open,
      .modal.theme-light .eval-accordion-chevron.open,
      .modal.theme-light .eval-stat-value,
      .modal.theme-light .eval-section-label {
        color: #1e3a8a;
      }
      .modal.theme-light .forum-btn-action,
      .modal.theme-light .eval-btn-action {
        background: #eff6ff;
        color: #1e3a8a;
        border-color: #bfdbfe;
      }
      .modal.theme-light .forum-btn-action:hover,
      .modal.theme-light .eval-btn-action:hover {
        background: #1e3a8a;
        color: #ffffff;
        border-color: #1e3a8a;
      }
      .modal.theme-light .btn-primary,
      .modal.theme-light .btn-open-forum {
        background: #1e3a8a;
        color: #ffffff;
        border-color: #1e3a8a;
      }
      .modal.theme-light .btn-primary:hover,
      .modal.theme-light .btn-open-forum:hover {
        background: #1e40af;
      }
      .modal.theme-light .forum-search-clear:hover { color: #0f172a; }
      .modal.theme-light .eval-summary {
        background: #f8fafc;
        border-color: #e2e8f0;
      }

      /* Keyboard focus ring and compact tab spacing */
      .tab-btn:focus-visible,
      .btn-config:focus-visible,
      .btn-open-forum:focus-visible,
      .course-acc-header:focus-visible,
      .meeting-acc-header:focus-visible,
      .mat-action-btn:focus-visible,
      .student-courses-toggle:focus-visible,
      .close-btn:focus-visible,
      .theme-toggle-btn:focus-visible,
      .eval-toggle-all-btn:focus-visible,
      .forum-toggle-all-btn:focus-visible {
        outline: 2px solid #f59e0b;
        outline-offset: 2px;
      }
      .modal.theme-light .tab-btn:focus-visible,
      .modal.theme-light .btn-config:focus-visible,
      .modal.theme-light .btn-open-forum:focus-visible,
      .modal.theme-light .course-acc-header:focus-visible,
      .modal.theme-light .meeting-acc-header:focus-visible,
      .modal.theme-light .mat-action-btn:focus-visible,
      .modal.theme-light .student-courses-toggle:focus-visible {
        outline-color: #1e3a8a;
      }
      .tab-btn { padding: 12px 13px; }

      /* Courses tab accordion, progress bar, and materials */
      .course-acc-card {
        background: #1a1c23;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 12px;
        margin-bottom: 12px;
        overflow: hidden;
      }
      .course-acc-header {
        width: 100%;
        background: transparent;
        border: none;
        padding: 14px 16px;
        text-align: left;
        color: #f1f5f9;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        gap: 10px;
        transition: background-color 0.18s;
      }
      .course-acc-header:hover {
        background: rgba(255, 255, 255, 0.03);
      }
      .course-acc-top {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
      }
      .course-acc-title-wrap {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .course-acc-title {
        font-size: 13.5px;
        font-weight: 700;
        color: #f1f5f9;
        line-height: 1.35;
      }
      .course-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .course-chip {
        display: inline-flex;
        align-items: center;
        font-size: 11px;
        font-weight: 600;
        padding: 2px 8px;
        border-radius: 6px;
      }
      .course-chip-sks {
        background: #172536;
        color: #93c5fd;
        border: 1px solid rgba(147, 197, 253, 0.25);
      }
      .course-chip-day {
        background: #142921;
        color: #6ee7b7;
        border: 1px solid rgba(110, 231, 183, 0.25);
      }
      .course-chip-class {
        background: #292114;
        color: #fcd34d;
        border: 1px solid rgba(252, 211, 77, 0.25);
      }
      .course-code-sub {
        font-size: 11px;
        color: #94a3b8;
      }
      .course-progress-meta {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 2px;
        flex-shrink: 0;
      }
      .course-progress-pct {
        font-size: 13px;
        font-weight: 800;
        color: #6ee7b7;
        font-variant-numeric: tabular-nums;
      }
      .course-progress-label {
        font-size: 11px;
        color: #94a3b8;
        font-variant-numeric: tabular-nums;
      }
      .course-progress-row {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .course-progress-track {
        flex: 1;
        height: 5px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.1);
        overflow: hidden;
      }
      .course-progress-fill {
        height: 100%;
        border-radius: 99px;
        background: #10b981;
        transition: width 0.25s ease;
      }
      .course-acc-chevron {
        color: #94a3b8;
        transition: transform 0.2s ease;
        flex-shrink: 0;
      }
      .course-acc-chevron.open {
        transform: rotate(180deg);
        color: #f59e0b;
      }
      .course-acc-body {
        display: none;
        padding: 12px 14px 14px;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        background: #141519;
      }
      .course-acc-body.open {
        display: block;
      }
      .course-top-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 10px;
        flex-wrap: wrap;
      }
      .course-top-stats {
        font-size: 11.5px;
        color: #94a3b8;
      }
      .meeting-card {
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 9px;
        margin-bottom: 8px;
        background: #1e2129;
        overflow: hidden;
      }
      .meeting-acc-header {
        width: 100%;
        background: transparent;
        border: none;
        padding: 10px 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        color: #f1f5f9;
        cursor: pointer;
        text-align: left;
      }
      .meeting-acc-header:hover {
        background: rgba(255, 255, 255, 0.04);
      }
      .meeting-title-group {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      .meeting-title {
        font-size: 12.5px;
        font-weight: 600;
        color: #f1f5f9;
      }
      .meeting-meta-group {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }
      .meeting-pill {
        font-size: 11px;
        font-weight: 700;
        padding: 2px 8px;
        border-radius: 6px;
      }
      .meeting-pill.has-materi {
        background: #142921;
        color: #6ee7b7;
      }
      .meeting-pill.is-empty {
        background: #292114;
        color: #fcd34d;
      }
      .meeting-acc-body {
        display: none;
        padding: 10px 12px 12px;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        background: #141519;
      }
      .meeting-acc-body.open {
        display: block;
      }
      .meeting-quick-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin-bottom: 10px;
      }
      .meeting-quick-link {
        font-size: 11.5px;
        font-weight: 600;
        color: #fcd34d;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .meeting-quick-link:hover {
        text-decoration: underline;
      }
      .material-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 9px 10px;
        border-radius: 8px;
        background: #1e2129;
        border: 1px solid rgba(255, 255, 255, 0.06);
        margin-bottom: 6px;
      }
      .material-row:last-child { margin-bottom: 0; }
      .material-info {
        display: flex;
        align-items: center;
        gap: 9px;
        min-width: 0;
        flex: 1;
      }
      .material-icon {
        width: 28px;
        height: 28px;
        border-radius: 7px;
        background: #172536;
        color: #93c5fd;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .material-text {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .material-title {
        font-size: 12px;
        font-weight: 600;
        color: #f1f5f9;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .material-type {
        font-size: 11px;
        color: #94a3b8;
      }
      .material-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
      .mat-action-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 6px 10px;
        border-radius: 7px;
        font-size: 11px;
        font-weight: 700;
        text-decoration: none;
        cursor: pointer;
        border: 1px solid transparent;
        white-space: nowrap;
      }
      .mat-btn-download {
        background: #142921;
        color: #6ee7b7;
        border-color: rgba(110, 231, 183, 0.3);
      }
      .mat-btn-download:hover {
        background: #10b981;
        color: #0b1410;
      }
      .mat-btn-link {
        background: #292114;
        color: #fcd34d;
        border-color: rgba(252, 211, 77, 0.3);
      }
      .mat-btn-link:hover {
        background: #f59e0b;
        color: #141519;
      }
      .meeting-empty-notice {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 10px 12px;
        border-radius: 8px;
        background: #292114;
        border: 1px solid rgba(252, 211, 77, 0.3);
        color: #fcd34d;
        font-size: 12px;
        font-weight: 500;
        line-height: 1.45;
      }

      /* Tab Mahasiswa */
      .student-toolbar {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        align-items: center;
        margin-bottom: 10px;
      }
      .student-summary-line {
        font-size: 12px;
        color: #94a3b8;
        margin-bottom: 12px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
      }
      .student-card {
        background: #1a1c23;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 10px;
        margin-bottom: 8px;
        overflow: hidden;
      }
      .student-row-main {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 10px 12px;
      }
      .student-identity {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
        flex: 1;
      }
      .student-avatar {
        width: 34px;
        height: 34px;
        border-radius: 9px;
        background: #172536;
        color: #93c5fd;
        border: 1px solid rgba(147, 197, 253, 0.25);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 13px;
        flex-shrink: 0;
      }
      .student-info {
        min-width: 0;
        flex: 1;
      }
      .student-name {
        font-size: 12.5px;
        font-weight: 700;
        color: #f1f5f9;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .student-meta {
        font-size: 11px;
        color: #94a3b8;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 2px;
        font-variant-numeric: tabular-nums;
      }
      .student-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }
      .student-courses-toggle {
        background: #1e2129;
        color: #cbd5e1;
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 7px;
        padding: 5px 10px;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .student-courses-toggle:hover {
        border-color: #f59e0b;
        color: #fcd34d;
      }
      .student-rank {
        font-size: 11px;
        color: #94a3b8;
        min-width: 24px;
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
      .student-courses-panel {
        display: none;
        padding: 10px 12px;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        background: #141519;
      }
      .student-courses-panel.open {
        display: block;
      }
      .student-courses-heading {
        font-size: 11px;
        font-weight: 600;
        color: #94a3b8;
        margin-bottom: 6px;
      }
      .student-course-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .student-course-pill {
        background: #1e2129;
        color: #cbd5e1;
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 6px;
        padding: 3px 8px;
        font-size: 11px;
      }
      .eval-quiz-score {
        font-weight: 600;
        color: #6ee7b7;
        font-variant-numeric: tabular-nums;
      }

      /* Light theme overrides for Mata Kuliah & Mahasiswa */
      .modal.theme-light .course-acc-card,
      .modal.theme-light .student-card {
        background: #ffffff;
        border-color: #e2e8f0;
        box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
      }
      .modal.theme-light .course-acc-header:hover {
        background: #f8fafc;
      }
      .modal.theme-light .course-acc-title,
      .modal.theme-light .meeting-title,
      .modal.theme-light .material-title,
      .modal.theme-light .student-name {
        color: #0f172a;
      }
      .modal.theme-light .course-code-sub,
      .modal.theme-light .course-progress-label,
      .modal.theme-light .course-top-stats,
      .modal.theme-light .material-type,
      .modal.theme-light .student-summary-line,
      .modal.theme-light .student-meta,
      .modal.theme-light .student-rank,
      .modal.theme-light .student-courses-heading,
      .modal.theme-light .course-acc-chevron {
        color: #475569;
      }
      .modal.theme-light .course-acc-chevron.open,
      .modal.theme-light .meeting-quick-link {
        color: #1e3a8a;
      }
      .modal.theme-light .course-progress-pct,
      .modal.theme-light .eval-quiz-score {
        color: #047857;
      }
      .modal.theme-light .course-chip-sks {
        background: #eff6ff;
        color: #1e3a8a;
        border-color: #bfdbfe;
      }
      .modal.theme-light .course-chip-day {
        background: #ecfdf5;
        color: #047857;
        border-color: #a7f3d0;
      }
      .modal.theme-light .course-chip-class {
        background: #fffbeb;
        color: #b45309;
        border-color: #fde68a;
      }
      .modal.theme-light .course-progress-track {
        background: #e2e8f0;
      }
      .modal.theme-light .course-acc-body,
      .modal.theme-light .meeting-acc-body,
      .modal.theme-light .student-courses-panel {
        background: #f8fafc;
        border-top-color: #e2e8f0;
      }
      .modal.theme-light .meeting-card,
      .modal.theme-light .material-row {
        background: #ffffff;
        border-color: #e2e8f0;
      }
      .modal.theme-light .meeting-acc-header {
        color: #0f172a;
      }
      .modal.theme-light .meeting-acc-header:hover {
        background: #f1f5f9;
      }
      .modal.theme-light .meeting-pill.has-materi,
      .modal.theme-light .mat-btn-download {
        background: #ecfdf5;
        color: #047857;
        border-color: #a7f3d0;
      }
      .modal.theme-light .mat-btn-download:hover {
        background: #047857;
        color: #ffffff;
      }
      .modal.theme-light .meeting-pill.is-empty,
      .modal.theme-light .mat-btn-link,
      .modal.theme-light .meeting-empty-notice {
        background: #fffbeb;
        color: #b45309;
        border-color: #fde68a;
      }
      .modal.theme-light .mat-btn-link:hover {
        background: #b45309;
        color: #ffffff;
      }
      .modal.theme-light .material-icon,
      .modal.theme-light .student-avatar {
        background: #eff6ff;
        color: #1e3a8a;
        border-color: #bfdbfe;
      }
      .modal.theme-light .student-courses-toggle,
      .modal.theme-light .student-course-pill {
        background: #f1f5f9;
        color: #0f172a;
        border-color: #cbd5e1;
      }
      .modal.theme-light .student-courses-toggle:hover {
        background: #eff6ff;
        color: #1e3a8a;
        border-color: #1e3a8a;
      }

      /* Top banners and exam tab styles */
      #dashboard-banners {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 10px 20px 6px;
      }
      #dashboard-banners:empty {
        display: none;
        padding: 0;
      }
      .top-banner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 9px 12px;
        border-radius: 10px;
        font-size: 12px;
        line-height: 1.4;
        border: 1px solid transparent;
      }
      .top-banner.update-banner {
        background: rgba(37, 99, 235, 0.16);
        border-color: rgba(59, 130, 246, 0.45);
        color: #dbeafe;
      }
      .exam-pending-notice {
        background: rgba(245, 158, 11, 0.12);
        border: 1px solid rgba(245, 158, 11, 0.36);
        color: #fde68a;
        border-radius: 10px;
        padding: 9px 12px;
        font-size: 12px;
        line-height: 1.4;
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 10px;
      }
      .top-banner-left {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        flex: 1;
      }
      .top-banner-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
      .banner-btn {
        background: #f59e0b;
        color: #111827;
        border: none;
        border-radius: 7px;
        padding: 5px 10px;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .banner-btn.secondary {
        background: rgba(255, 255, 255, 0.1);
        color: #f8fafc;
        border: 1px solid rgba(255, 255, 255, 0.24);
      }
      .tab-btn.hidden {
        display: none !important;
      }
      .tab-pill-badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 18px;
        height: 18px;
        padding: 0 5px;
        border-radius: 999px;
        background: #f59e0b;
        color: #0f172a;
        font-size: 10.5px;
        font-weight: 700;
        line-height: 1;
      }
      .tab-pill-badge.hidden {
        display: none;
      }

      .exam-card {
        background: #1b1d24;
        border: 1px solid rgba(255, 255, 255, 0.09);
        border-radius: 12px;
        padding: 14px 16px;
        margin-bottom: 10px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .exam-card-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
      }
      .exam-card-title-wrap {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .exam-card-tags {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
      }
      .exam-type-badge {
        font-size: 10px;
        font-weight: 800;
        padding: 2px 8px;
        border-radius: 6px;
        background: rgba(245, 158, 11, 0.2);
        color: #fbbf24;
        border: 1px solid rgba(245, 158, 11, 0.45);
        letter-spacing: 0.4px;
      }
      .exam-status-pill {
        font-size: 11px;
        font-weight: 700;
        padding: 3px 9px;
        border-radius: 999px;
        flex-shrink: 0;
      }
      .exam-status-pill.pending {
        background: rgba(245, 158, 11, 0.16);
        color: #fcd34d;
        border: 1px solid rgba(245, 158, 11, 0.4);
      }
      .exam-status-pill.submitted {
        background: rgba(59, 130, 246, 0.18);
        color: #93c5fd;
        border: 1px solid rgba(59, 130, 246, 0.45);
      }
      .exam-status-pill.graded {
        background: rgba(16, 185, 129, 0.18);
        color: #6ee7b7;
        border: 1px solid rgba(16, 185, 129, 0.45);
      }
      .exam-course-title {
        font-size: 14px;
        font-weight: 700;
        color: #f8fafc;
      }
      .exam-meta-line {
        font-size: 12px;
        color: #94a3b8;
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      .exam-hint-chip {
        font-size: 10px;
        font-weight: 600;
        padding: 2px 7px;
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.06);
        color: #cbd5e1;
        border: 1px solid rgba(255, 255, 255, 0.12);
      }
      .exam-actions-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }
      .exam-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 11.5px;
        font-weight: 600;
        padding: 6px 11px;
        border-radius: 8px;
        cursor: pointer;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.06);
        color: #f1f5f9;
        text-decoration: none;
      }
      .exam-btn:hover {
        background: rgba(255, 255, 255, 0.12);
      }
      .exam-btn:focus-visible,
      .banner-btn:focus-visible,
      .text-field-sm:focus-visible {
        outline: 2px solid #60a5fa;
        outline-offset: 2px;
      }
      @media (prefers-reduced-motion: no-preference) {
        .exam-btn,
        .banner-btn {
          transition: background 0.15s ease, transform 0.1s ease;
        }
        .exam-btn:active,
        .banner-btn:active {
          transform: translateY(1px);
        }
      }
      .exam-btn.primary {
        background: #1e3a8a;
        border-color: #3b82f6;
        color: #ffffff;
      }
      .exam-btn.amber {
        background: rgba(245, 158, 11, 0.18);
        border-color: rgba(245, 158, 11, 0.45);
        color: #fcd34d;
      }
      .exam-instructions-box {
        background: rgba(15, 23, 42, 0.65);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 8px;
        padding: 10px 12px;
        font-size: 12px;
        color: #cbd5e1;
        white-space: pre-wrap;
        line-height: 1.5;
        max-height: 190px;
        overflow-y: auto;
      }
      .text-field-sm {
        background: #0f1115;
        border: 1px solid rgba(255, 255, 255, 0.16);
        color: #f8fafc;
        border-radius: 8px;
        padding: 7px 11px;
        font-size: 12px;
        width: 220px;
      }
      .update-status-card {
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 10px;
        padding: 12px 14px;
        font-size: 12px;
        color: #cbd5e1;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .update-status-card.has-update {
        background: rgba(16, 185, 129, 0.1);
        border-color: rgba(16, 185, 129, 0.35);
      }
      .update-notes-box {
        background: rgba(15, 23, 42, 0.55);
        border-radius: 7px;
        padding: 8px 10px;
        font-size: 11.5px;
        color: #e2e8f0;
        white-space: pre-wrap;
        max-height: 110px;
        overflow-y: auto;
      }

      /* Light theme overrides untuk Ujian & Update */
      .modal.theme-light .exam-pending-notice {
        background: #fffbeb;
        border-color: #fde68a;
        color: #92400e;
      }
      .modal.theme-light .tab-pill-badge {
        background: #b45309;
        color: #ffffff;
      }
      .modal.theme-light .exam-btn:focus-visible,
      .modal.theme-light .banner-btn:focus-visible,
      .modal.theme-light .text-field-sm:focus-visible {
        outline-color: #2563eb;
      }
      .modal.theme-light .top-banner.update-banner {
        background: #eff6ff;
        border-color: #bfdbfe;
        color: #1e3a8a;
      }
      .modal.theme-light .banner-btn.secondary {
        background: #ffffff;
        color: #0f172a;
        border-color: #cbd5e1;
      }
      .modal.theme-light .exam-card {
        background: #ffffff;
        border-color: #e2e8f0;
        box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
      }
      .modal.theme-light .exam-course-title {
        color: #0f172a;
      }
      .modal.theme-light .exam-meta-line {
        color: #475569;
      }
      .modal.theme-light .exam-type-badge {
        background: #fffbeb;
        color: #b45309;
        border-color: #fde68a;
      }
      .modal.theme-light .exam-status-pill.pending {
        background: #fffbeb;
        color: #b45309;
        border-color: #fcd34d;
      }
      .modal.theme-light .exam-status-pill.submitted {
        background: #eff6ff;
        color: #1e40af;
        border-color: #bfdbfe;
      }
      .modal.theme-light .exam-status-pill.graded {
        background: #ecfdf5;
        color: #047857;
        border-color: #a7f3d0;
      }
      .modal.theme-light .exam-hint-chip {
        background: #f1f5f9;
        color: #334155;
        border-color: #cbd5e1;
      }
      .modal.theme-light .exam-btn {
        background: #f8fafc;
        color: #0f172a;
        border-color: #cbd5e1;
      }
      .modal.theme-light .exam-btn:hover {
        background: #e2e8f0;
      }
      .modal.theme-light .exam-btn.primary {
        background: #1e3a8a;
        color: #ffffff;
        border-color: #1e3a8a;
      }
      .modal.theme-light .exam-btn.amber {
        background: #fffbeb;
        color: #b45309;
        border-color: #fde68a;
      }
      .modal.theme-light .exam-instructions-box {
        background: #f8fafc;
        border-color: #e2e8f0;
        color: #334155;
      }
      .modal.theme-light .text-field-sm {
        background: #ffffff;
        border-color: #cbd5e1;
        color: #0f172a;
      }
      .modal.theme-light .update-status-card {
        background: #f8fafc;
        border-color: #cbd5e1;
        color: #334155;
      }
      .modal.theme-light .update-status-card.has-update {
        background: #ecfdf5;
        border-color: #a7f3d0;
        color: #065f46;
      }
      .modal.theme-light .update-notes-box {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        color: #1e293b;
      }
    `;
      const overlay = document.createElement("div");
      overlay.className = "overlay";
      overlay.innerHTML = `
      <div class="modal">
        <div class="header" id="dashboard-modal-header">
          <div class="brand">
            <span style="color:#ff7b00;display:inline-flex;align-items:center;">${getBrandSvgMarkup(20)}</span>
            Mentari Mod
            <span class="brand-badge">Modern Edition</span>
          </div>
          <div class="header-actions">
            <button class="theme-toggle-btn" id="btn-theme-toggle" title="Ganti Tema (Gelap / Terang)">
            </button>
            <button class="close-btn" id="btn-close" title="Tutup">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        <div id="dashboard-banners"></div>

        <div class="tabs-bar" role="tablist">
          <button class="tab-btn active" type="button" role="tab" aria-selected="true" data-tab="tab-forums">
            <svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Forum Aktif
          </button>
          <button class="tab-btn" type="button" role="tab" aria-selected="false" data-tab="tab-evaluations">
            <svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
            Kuis & Evaluasi
          </button>
          <button class="tab-btn hidden" id="tab-btn-exams" type="button" role="tab" aria-selected="false" data-tab="tab-exams">
            <svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 14l2 2 4-4"/></svg>
            Ujian
            <span id="exam-tab-badge" class="tab-pill-badge hidden"></span>
          </button>
          <button class="tab-btn" type="button" role="tab" aria-selected="false" data-tab="tab-courses">
            <svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            Mata Kuliah
          </button>
          <button class="tab-btn" type="button" role="tab" aria-selected="false" data-tab="tab-students">
            <svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            Mahasiswa
          </button>
          <button class="tab-btn" type="button" role="tab" aria-selected="false" data-tab="tab-settings">
            <svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            Pengaturan
          </button>
        </div>

        <div class="tab-content active" id="tab-forums">
          <div id="forum-filter-bar"></div>
          <div id="forum-controls-bar"></div>
          <div id="forum-list-container">
            <div class="loading-text">Memuat forum aktif...</div>
          </div>
        </div>

        <div class="tab-content" id="tab-evaluations">
          <div id="eval-filter-bar"></div>
          <div id="eval-summary-bar"></div>
          <div id="eval-controls-bar"></div>
          <div id="eval-list-container">
            <div class="loading-text">Memuat data kuis & evaluasi...</div>
          </div>
        </div>

        <div class="tab-content" id="tab-exams">
          <div id="exam-controls-bar"></div>
          <div id="exam-list-container">
            <div class="loading-text">Memindai jadwal UTS/UAS aktif...</div>
          </div>
        </div>

        <div class="tab-content" id="tab-courses">
          <div id="course-controls-bar"></div>
          <div id="course-list-container">
            <div class="loading-text">Memuat daftar mata kuliah...</div>
          </div>
        </div>

        <div class="tab-content" id="tab-students">
          <div id="student-controls-bar"></div>
          <div id="student-list-container">
            <div class="loading-text">Memuat daftar mahasiswa sekelas...</div>
          </div>
        </div>

        <div class="tab-content" id="tab-settings">
          <div class="settings-group">
            <div class="settings-item">
              <div class="settings-info">
                <h4>Pilihan Model Gemini AI Aktif</h4>
                <p>Ubah model yang digunakan untuk menjawab kuis dan forum kapan saja.</p>
              </div>
              <select id="select-active-model" class="select-field">
                ${ALL_MODELS.map((m) => `<option value="${m.id}">${m.name}</option>`).join("")}
              </select>
            </div>

            <div class="settings-item">
              <div class="settings-info">
                <h4>Thinking Level AI</h4>
                <p>Atur kecepatan vs kedalaman penalaran sesuai level yang didukung model aktif.</p>
              </div>
              <select id="select-thinking-level" class="select-field"></select>
            </div>

            <div class="model-status-dropdown" id="model-status-dropdown">
              <button class="model-status-trigger" id="btn-toggle-model-status" type="button">
                <div class="model-status-trigger-left">
                  <span class="model-status-title">Status API & Pemakaian Model Tersedia</span>
                  <span class="model-status-sub" id="model-status-summary">Klik untuk lihat detail status 6 model Free Tier</span>
                </div>
                <svg class="model-status-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </button>
              <div class="model-status-panel" id="model-status-panel">
                <div class="model-status-toolbar">
                  <span class="model-status-note">Pemakaian lokal dicatat dari ekstensi (reset ~15:00 WIB). <a href="https://aistudio.google.com/rate-limit" target="_blank" rel="noopener noreferrer">Cek Kuota AI Studio</a></span>
                  <button class="btn-config btn-sm" id="btn-check-models-health" type="button">Cek Koneksi API</button>
                </div>
                <div class="model-status-list" id="model-status-list"></div>
              </div>
            </div>

            <div class="settings-item">
              <div class="settings-info">
                <h4>Konfigurasi Gemini API Key</h4>
                <p>Atur atau perbarui Google Gemini API Key (format AQ. atau AIza...).</p>
              </div>
              <button class="btn-config" id="btn-open-api-settings">Ubah API Key</button>
            </div>

            <div class="settings-item">
              <div class="settings-info">
                <h4>Sinkronisasi Ulang Akun</h4>
                <p>Pindai ulang token login dari sesi aktif Mentari UNPAM.</p>
              </div>
              <button class="btn-config" id="btn-refresh-token">Refresh Token</button>
            </div>

            <div class="settings-item">
              <div class="settings-info">
                <h4>Tema Tampilan Dashboard</h4>
                <p>Pilih mode tampilan antarmuka Gelap (Obsidian) atau Terang (Clean Light).</p>
              </div>
              <select id="select-dashboard-theme" class="select-field">
                <option value="dark">Mode Gelap (Emas & Obsidian)</option>
                <option value="light">Mode Terang (Clean Light)</option>
              </select>
            </div>

            <div class="settings-item">
              <div class="settings-info">
                <h4>Otomatisasi Selesai Kuis</h4>
                <p>Otomatis mengonfirmasi submit selesai kuis setelah semua soal terjawab.</p>
              </div>
              <input type="checkbox" id="toggle-auto-finish" style="cursor:pointer; width:18px; height:18px;">
            </div>

            <div class="settings-item">
              <div class="settings-info">
                <h4>Fallback Otomatis Model Cadangan</h4>
                <p>Matikan agar kuota model lain tidak ikut terpakai saat model pilihan sibuk atau timeout.</p>
              </div>
              <input type="checkbox" id="toggle-auto-fallback" style="cursor:pointer; width:18px; height:18px;">
            </div>

            <div class="settings-item">
              <div class="settings-info">
                <h4>Program Studi (Kop Lembar Jawaban)</h4>
                <p>Terdeteksi otomatis dari akun Mentari (isi di sini jika ingin mengubah format teksnya).</p>
              </div>
              <input type="text" id="input-student-prodi" class="text-field-sm" placeholder="Otomatis dari Mentari">
            </div>

            <div class="settings-item">
              <div class="settings-info">
                <h4>Cek Pembaruan Otomatis (GitHub)</h4>
                <p>Periksa rilis terbaru setiap membuka Mentari (dengan jeda cache 6 jam).</p>
              </div>
              <input type="checkbox" id="toggle-auto-update" style="cursor:pointer; width:18px; height:18px;">
            </div>

            <div class="settings-item">
              <div class="settings-info">
                <h4>Pembaruan Ekstensi</h4>
                <p id="installed-version-label">Versi terpasang: v2.2.1</p>
              </div>
              <button class="btn-config" id="btn-check-update" type="button">Periksa Pembaruan</button>
            </div>

            <div class="update-status-card" id="update-status-box">
              <div>Status pembaruan belum diperiksa. Klik <b>Periksa Pembaruan</b> untuk mengecek rilis GitHub.</div>
            </div>
          </div>
        </div>
      </div>
    `;
      this.shadow.appendChild(style);
      this.shadow.appendChild(overlay);
      document.body.appendChild(this.host);
      const isolatedEvents = [
        "focusin",
        "focusout",
        "keydown",
        "keypress",
        "keyup",
        "paste",
        "copy",
        "cut",
        "mousedown",
        "pointerdown",
        "input",
        "beforeinput"
      ];
      isolatedEvents.forEach((evt) => {
        this.host.addEventListener(evt, (e) => e.stopPropagation(), false);
      });
      if (!this._windowFocusGuard) {
        this._windowFocusGuard = (e) => {
          if (!this.isOpen) return;
          const target = e.target;
          if (target === this.host || target instanceof Node && this.host?.contains(target)) {
            e.stopImmediatePropagation();
          }
        };
        window.addEventListener("focusin", this._windowFocusGuard, true);
        window.addEventListener("focus", this._windowFocusGuard, true);
      }
      const close = () => this.closeModal();
      this.shadow.getElementById("btn-close").addEventListener("click", close);
      this.host.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && this.isOpen) {
          close();
        }
      });
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) close();
        const link = e.target.closest("a[href]");
        if (link) {
          const href = link.getAttribute("href");
          if (href && !href.startsWith("#") && !link.hasAttribute("download") && link.target !== "_blank") {
            e.preventDefault();
            close();
            window.location.href = href;
          }
        }
      });
      const tabBtns = this.shadow.querySelectorAll(".tab-btn");
      const tabContents = this.shadow.querySelectorAll(".tab-content");
      tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          tabBtns.forEach((b) => {
            b.classList.remove("active");
            b.setAttribute("aria-selected", "false");
          });
          tabContents.forEach((c) => c.classList.remove("active"));
          btn.classList.add("active");
          btn.setAttribute("aria-selected", "true");
          const targetId = btn.getAttribute("data-tab");
          this.shadow.getElementById(targetId)?.classList.add("active");
          if (targetId === "tab-courses") {
            this._renderCourses(this.courses);
          } else if (targetId === "tab-exams") {
            this._renderExamTab();
          } else if (targetId === "tab-students") {
            this._renderStudents(this.students);
          } else if (targetId === "tab-settings") {
            this._renderModelStatusPanel();
            this._renderUpdatePanel();
          }
        });
      });
      const statusDropdown = this.shadow.getElementById("model-status-dropdown");
      const btnToggleModelStatus = this.shadow.getElementById("btn-toggle-model-status");
      const btnCheckHealth = this.shadow.getElementById("btn-check-models-health");
      if (btnToggleModelStatus && statusDropdown) {
        btnToggleModelStatus.addEventListener("click", () => {
          const opening = !statusDropdown.classList.contains("open");
          statusDropdown.classList.toggle("open", opening);
          if (opening) this._renderModelStatusPanel();
        });
      }
      if (btnCheckHealth) {
        btnCheckHealth.addEventListener("click", () => {
          btnCheckHealth.disabled = true;
          btnCheckHealth.textContent = "Memeriksa...";
          chrome.runtime.sendMessage({ action: "checkModelsHealth" }, (res) => {
            btnCheckHealth.disabled = false;
            btnCheckHealth.textContent = "Cek Koneksi API";
            if (res?.success) {
              Toast.success("Status endpoint model berhasil disinkronkan dari Google API.");
              this._renderModelStatusPanel();
            } else {
              Toast.warning(res?.error || "Gagal memeriksa koneksi Google API.");
            }
          });
        });
      }
      const selectModel = this.shadow.getElementById("select-active-model");
      const selectThinking = this.shadow.getElementById("select-thinking-level");
      const validModelIds = ALL_MODELS.map((m) => m.id);
      const renderThinkingOptions = (modelId, preferredLevel = null) => {
        if (!selectThinking) return "low";
        const supported = getSupportedThinkingLevels(modelId);
        const resolved = resolveThinkingLevelForModel(modelId, preferredLevel);
        selectThinking.innerHTML = supported.map((lvl) => `<option value="${lvl}">${THINKING_LEVEL_META[lvl]?.label || lvl}</option>`).join("");
        selectThinking.value = resolved;
        return resolved;
      };
      Storage.get(["gemini_model", "gemini_thinking_level"]).then(({ gemini_model, gemini_thinking_level }) => {
        const resolvedModel = gemini_model && validModelIds.includes(gemini_model) ? gemini_model : DEFAULT_FREE_MODEL;
        selectModel.value = resolvedModel;
        const resolvedLevel = renderThinkingOptions(resolvedModel, gemini_thinking_level);
        if (gemini_model !== resolvedModel || gemini_thinking_level !== resolvedLevel) {
          Storage.set({ gemini_model: resolvedModel, gemini_thinking_level: resolvedLevel });
        }
      });
      selectModel.addEventListener("change", () => {
        const chosen = selectModel.value;
        if (chosen && validModelIds.includes(chosen)) {
          const nextLevel = renderThinkingOptions(chosen, selectThinking?.value);
          Storage.set({ gemini_model: chosen, gemini_thinking_level: nextLevel });
          Toast.success(`Model Gemini diubah ke: ${selectModel.options[selectModel.selectedIndex].text} (${THINKING_LEVEL_META[nextLevel]?.shortLabel || nextLevel})`);
        }
      });
      if (selectThinking) {
        selectThinking.addEventListener("change", () => {
          const modelId = selectModel?.value || DEFAULT_FREE_MODEL;
          const resolved = resolveThinkingLevelForModel(modelId, selectThinking.value);
          Storage.set({ gemini_thinking_level: resolved });
          Toast.success(`Thinking Level diubah ke: ${THINKING_LEVEL_META[resolved]?.label || resolved}`);
        });
      }
      if (typeof chrome !== "undefined" && chrome.storage?.onChanged) {
        chrome.storage.onChanged.addListener((changes, area) => {
          if (area === "local" && (changes.gemini_model || changes.gemini_thinking_level)) {
            const nextModel = changes.gemini_model?.newValue && validModelIds.includes(changes.gemini_model.newValue) ? changes.gemini_model.newValue : selectModel.value;
            if (selectModel.value !== nextModel) {
              selectModel.value = nextModel;
              this._renderModelStatusPanel();
            }
            const nextLevel = changes.gemini_thinking_level?.newValue ?? selectThinking?.value;
            renderThinkingOptions(nextModel, nextLevel);
          }
          if (area === "local" && changes.mentari_model_telemetry && this.isOpen) {
            this._renderModelStatusPanel();
          }
        });
      }
      this.shadow.getElementById("btn-open-api-settings").addEventListener("click", () => {
        this.closeModal();
        window.dispatchEvent(new CustomEvent("mentari-update-api-key"));
      });
      this.shadow.getElementById("btn-refresh-token").addEventListener("click", async () => {
        UnpamAuth._cachedToken = null;
        const token = await UnpamAuth.getAuthToken();
        if (token) {
          Toast.success("Token berhasil dipindai ulang!");
          await this._loadCoursesAndForums();
        } else {
          Toast.warning("Pastikan kamu sudah login ke mentari.unpam.ac.id.");
        }
      });
      const toggleAutoFinish = this.shadow.getElementById("toggle-auto-finish");
      Storage.get("mentari_auto_finish_quiz").then(({ mentari_auto_finish_quiz }) => {
        toggleAutoFinish.checked = !!mentari_auto_finish_quiz;
      });
      toggleAutoFinish.addEventListener("change", () => {
        Storage.set({ mentari_auto_finish_quiz: toggleAutoFinish.checked });
        Toast.info(`Auto finish kuis: ${toggleAutoFinish.checked ? "Aktif" : "Nonaktif"}`);
      });
      const toggleAutoFallback = this.shadow.getElementById("toggle-auto-fallback");
      if (toggleAutoFallback) {
        Storage.get("gemini_auto_fallback").then(({ gemini_auto_fallback }) => {
          toggleAutoFallback.checked = gemini_auto_fallback === true;
        });
        toggleAutoFallback.addEventListener("change", () => {
          Storage.set({ gemini_auto_fallback: toggleAutoFallback.checked });
          Toast.info(`Fallback model cadangan: ${toggleAutoFallback.checked ? "Aktif" : "Nonaktif (Ketat sesuai model pilihan)"}`);
        });
      }
      const inpStudentProdi = this.shadow.getElementById("input-student-prodi");
      if (inpStudentProdi) {
        if (this._detectedProdi) {
          inpStudentProdi.placeholder = `Otomatis: ${this._detectedProdi}`;
        }
        Storage.get("mentari_student_prodi").then(({ mentari_student_prodi }) => {
          const val = String(mentari_student_prodi || "").trim();
          this._studentProdi = val;
          inpStudentProdi.value = val;
        });
        inpStudentProdi.addEventListener("input", () => {
          this._studentProdi = inpStudentProdi.value.trim();
          Storage.set({ mentari_student_prodi: this._studentProdi });
        });
      }
      const installedLabel = this.shadow.getElementById("installed-version-label");
      if (installedLabel) {
        let ver = "2.2.1";
        try {
          if (Storage.isContextValid() && chrome.runtime?.getManifest) {
            ver = chrome.runtime.getManifest().version || ver;
          }
        } catch {
        }
        installedLabel.textContent = `Versi terpasang: v${ver}`;
      }
      const toggleAutoUpdate = this.shadow.getElementById("toggle-auto-update");
      if (toggleAutoUpdate) {
        Storage.get("mentari_auto_check_update").then(({ mentari_auto_check_update }) => {
          const enabled = mentari_auto_check_update !== false;
          this._autoCheckUpdate = enabled;
          toggleAutoUpdate.checked = enabled;
        });
        toggleAutoUpdate.addEventListener("change", () => {
          this._autoCheckUpdate = toggleAutoUpdate.checked;
          Storage.set({ mentari_auto_check_update: this._autoCheckUpdate });
          Toast.info(`Cek pembaruan otomatis: ${this._autoCheckUpdate ? "Aktif" : "Nonaktif"}`);
        });
      }
      const btnCheckUpdate = this.shadow.getElementById("btn-check-update");
      if (btnCheckUpdate) {
        btnCheckUpdate.addEventListener("click", () => {
          this._checkForExtensionUpdate(true, false);
        });
      }
      const btnThemeToggle = this.shadow.getElementById("btn-theme-toggle");
      if (btnThemeToggle) {
        btnThemeToggle.addEventListener("click", () => {
          this.toggleTheme();
        });
      }
      const selectTheme = this.shadow.getElementById("select-dashboard-theme");
      if (selectTheme) {
        selectTheme.value = this.currentTheme;
        selectTheme.addEventListener("change", () => {
          this.setTheme(selectTheme.value);
        });
      }
      this._applyTheme(this.currentTheme);
      this._renderModelStatusPanel();
      this._renderUpdatePanel();
      this._renderTopBanners();
      this._renderExamTab();
      const modalEl = this.shadow.querySelector(".modal");
      const headerEl = this.shadow.getElementById("dashboard-modal-header");
      if (modalEl && headerEl) {
        this._makeElementDraggable(modalEl, headerEl);
      }
    }
    _renderModelStatusPanel() {
      if (!this.shadow) return;
      const summaryEl = this.shadow.getElementById("model-status-summary");
      const listEl = this.shadow.getElementById("model-status-list");
      if (!listEl) return;
      chrome.runtime.sendMessage({ action: "getModelTelemetry" }, (res) => {
        if (!res) return;
        const { models = ACTIVE_FREE_MODELS, activeModel = DEFAULT_FREE_MODEL, hasKey = false, telemetry } = res;
        const modelStats = telemetry?.models || {};
        const activeStats = modelStats[activeModel];
        if (summaryEl) {
          if (!hasKey) {
            summaryEl.textContent = "API Key belum dipasang \u2014 buka Konfigurasi API Key dulu";
          } else if (activeStats?.status === "daily_exhausted") {
            summaryEl.textContent = `Model aktif (${activeModel}) kena limit harian \u2014 klik untuk detail`;
          } else if (activeStats?.status === "rate_limited") {
            const secLeft = Math.max(1, Math.ceil((activeStats.cooldownUntil - Date.now()) / 1e3));
            summaryEl.textContent = `Model aktif cooldown ${secLeft}s \u2014 klik untuk detail`;
          } else {
            const todayReqs = Object.values(modelStats).reduce((s, m) => s + (m.requestsToday || 0), 0);
            summaryEl.textContent = `6 Model Free Tier aktif \u2022 ${todayReqs} request lokal hari ini`;
          }
        }
        listEl.innerHTML = "";
        models.forEach((m) => {
          const st = modelStats[m.id] || {};
          const isActive = m.id === activeModel;
          const rpmNow = Array.isArray(st.recentTimestamps) ? st.recentTimestamps.length : 0;
          const reqToday = st.requestsToday || 0;
          const tokToday = st.tokensToday || 0;
          let badgeClass = "ready";
          let badgeText = "Siap / Aktif";
          if (!hasKey) {
            badgeClass = "unconfigured";
            badgeText = "Butuh API Key";
          } else if (st.status === "daily_exhausted") {
            badgeClass = "exhausted";
            badgeText = "Limit Harian (429)";
          } else if (st.status === "rate_limited" && st.cooldownUntil > Date.now()) {
            const secLeft = Math.max(1, Math.ceil((st.cooldownUntil - Date.now()) / 1e3));
            badgeClass = "limited";
            badgeText = `Cooldown ${secLeft}s`;
          } else if (st.status === "unavailable") {
            badgeClass = "exhausted";
            badgeText = "Tidak Tersedia (404)";
          } else if (st.status === "error") {
            badgeClass = "limited";
            badgeText = "Gangguan API";
          }
          const row = document.createElement("div");
          row.className = `model-status-row ${isActive ? "is-active" : ""}`;
          row.innerHTML = `
          <div class="ms-left">
            <div class="ms-name">
              <span>${m.name}</span>
              ${isActive ? '<span class="ms-id">(Aktif)</span>' : ""}
            </div>
            <div class="ms-metrics">${reqToday} req hari ini \xB7 ${rpmNow} RPM \xB7 ${tokToday.toLocaleString("id-ID")} token</div>
          </div>
          <span class="ms-badge ${badgeClass}" title="${st.lastError || ""}">${badgeText}</span>
        `;
          listEl.appendChild(row);
        });
      });
    }
    _applyTheme(theme) {
      this.currentTheme = theme === "light" ? "light" : "dark";
      if (!this.shadow) return;
      const overlayEl = this.shadow.querySelector(".overlay");
      const modalEl = this.shadow.querySelector(".modal");
      if (overlayEl) {
        overlayEl.classList.toggle("theme-light", this.currentTheme === "light");
      }
      if (modalEl) {
        modalEl.classList.toggle("theme-light", this.currentTheme === "light");
      }
      const selectTheme = this.shadow.getElementById("select-dashboard-theme");
      if (selectTheme && selectTheme.value !== this.currentTheme) {
        selectTheme.value = this.currentTheme;
      }
      const btnToggle = this.shadow.getElementById("btn-theme-toggle");
      if (btnToggle) {
        if (this.currentTheme === "dark") {
          btnToggle.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" title="Ganti ke Mode Terang"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
        } else {
          btnToggle.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" title="Ganti ke Mode Gelap"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
        }
      }
    }
    async toggleTheme() {
      const nextTheme = this.currentTheme === "dark" ? "light" : "dark";
      await this.setTheme(nextTheme);
    }
    async setTheme(theme) {
      this.currentTheme = theme === "light" ? "light" : "dark";
      await ThemeHelper.setManualTheme(this.currentTheme);
      this._applyTheme(this.currentTheme);
      Toast.info(`Tema diubah ke: ${this.currentTheme === "light" ? "Mode Terang" : "Mode Gelap"}`);
    }
    _makeElementDraggable(element, handle) {
      if (!element || !handle) return;
      handle.style.cursor = "grab";
      let isDragging = false;
      let startX = 0;
      let startY = 0;
      let initialLeft = 0;
      let initialTop = 0;
      const onPointerDown = (e) => {
        if (e.target.closest("button, input, select, a, textarea")) return;
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        const rect = element.getBoundingClientRect();
        initialLeft = rect.left;
        initialTop = rect.top;
        element.style.position = "fixed";
        element.style.left = `${rect.left}px`;
        element.style.top = `${rect.top}px`;
        element.style.margin = "0";
        element.style.transform = "none";
        handle.style.cursor = "grabbing";
        try {
          handle.setPointerCapture(e.pointerId);
        } catch {
        }
      };
      const onPointerMove = (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        let newLeft = initialLeft + dx;
        let newTop = initialTop + dy;
        const maxLeft = Math.max(10, window.innerWidth - element.offsetWidth - 10);
        const maxTop = Math.max(10, window.innerHeight - element.offsetHeight - 10);
        newLeft = Math.max(10, Math.min(newLeft, maxLeft));
        newTop = Math.max(10, Math.min(newTop, maxTop));
        element.style.left = `${newLeft}px`;
        element.style.top = `${newTop}px`;
      };
      const onPointerUp = (e) => {
        if (!isDragging) return;
        isDragging = false;
        handle.style.cursor = "grab";
        try {
          handle.releasePointerCapture(e.pointerId);
        } catch {
        }
      };
      handle.addEventListener("pointerdown", onPointerDown);
      handle.addEventListener("pointermove", onPointerMove);
      handle.addEventListener("pointerup", onPointerUp);
      handle.addEventListener("pointercancel", onPointerUp);
    }
    // ─── Cache ────────────────────────────────────────────────────────────────────
    async _renderFromCache() {
      try {
        const token = await UnpamAuth.getAuthToken();
        const userId = UnpamAuth.getUserIdentifier(token);
        const cacheKey = `mentari_cached_data_${userId}`;
        const stored = await Storage.get([cacheKey, "mentari_cached_courses", "mentari_cached_forums"]);
        const userCache = stored[cacheKey];
        const cachedCourses = userCache?.courses || (userId === "default" ? stored.mentari_cached_courses || [] : []);
        const cachedForums = userCache?.forums || (userId === "default" ? stored.mentari_cached_forums || [] : []);
        const cachedEvals = userCache?.evaluations || [];
        const cachedExams = Array.isArray(userCache?.examItems) ? userCache.examItems : [];
        this._activeSemesterName = String(userCache?.activeSemesterName || this._activeSemesterName || "");
        this._detectedProdi = String(userCache?.detectedProdi || this._detectedProdi || "");
        this.courseDetails = userCache?.courseDetails && typeof userCache.courseDetails === "object" ? userCache.courseDetails : {};
        this.hasSyncedCourseDetails = Object.keys(this.courseDetails).length > 0;
        this.students = Array.isArray(userCache?.students) ? userCache.students : [];
        this.courseForumsMeta = userCache?.courseForumsMeta || {};
        this._lastSyncedAt = userCache?.lastSyncedAt || userCache?.updatedAt || null;
        if (cachedCourses.length > 0) {
          this.courses = cachedCourses;
          if (!this._detectedProdi) {
            this._detectedProdi = inferStudentProdi(cachedCourses, this._prodiDirectory);
          }
          this._renderCourses(cachedCourses);
        }
        const inpProdiEl = this.shadow?.getElementById("input-student-prodi");
        if (inpProdiEl && this._detectedProdi) {
          inpProdiEl.placeholder = `Otomatis: ${this._detectedProdi}`;
        }
        this._renderStudents(this.students);
        if (cachedForums.length > 0 || Object.keys(this.courseForumsMeta).length > 0 || cachedCourses.length > 0) {
          this.activeForums = cachedForums;
          this._renderForums(cachedForums, cachedCourses);
        }
        if (cachedEvals.length > 0) {
          this.evaluations = cachedEvals;
          this._renderEvaluations(cachedEvals);
        }
        this.examItems = cachedExams;
        this._renderExamTab();
        this._renderTopBanners();
      } catch (e) {
        console.log("[Mentari Mod] Info cache status:", e.message);
      }
    }
    _switchToTab(targetId) {
      if (!this.shadow) return;
      const btn = this.shadow.querySelector(`.tab-btn[data-tab="${targetId}"]`);
      if (btn && !btn.classList.contains("hidden")) {
        btn.click();
      }
    }
    _openExtensionsPage() {
      if (!Storage.isContextValid()) {
        Toast.warning("Context ekstensi baru dimuat ulang. Buka chrome://extensions/ dari tab baru.");
        return;
      }
      chrome.runtime.sendMessage({ action: "openExtensionsPage" }, (res) => {
        if (chrome.runtime?.lastError || !res?.success) {
          Toast.info("Silakan buka chrome://extensions/ di tab baru untuk reload ekstensi.");
        }
      });
    }
    _checkForExtensionUpdate(force = false, silent = false) {
      if (!Storage.isContextValid()) return;
      const btnCheck = this.shadow?.getElementById("btn-check-update");
      if (btnCheck && !silent) {
        btnCheck.disabled = true;
        btnCheck.textContent = "Memeriksa...";
      }
      chrome.runtime.sendMessage({ action: "checkExtensionUpdate", force }, (res) => {
        if (btnCheck && !silent) {
          btnCheck.disabled = false;
          btnCheck.textContent = "Periksa Pembaruan";
        }
        if (chrome.runtime?.lastError || !res) {
          if (!silent) Toast.warning("Gagal memeriksa pembaruan ekstensi.");
          return;
        }
        this._updateInfo = res;
        this._renderUpdatePanel();
        this._renderTopBanners();
        if (res.hasUpdate && silent && !this._shownUpdateToast) {
          this._shownUpdateToast = true;
          Toast.info(`Pembaruan Mentari Mod v${res.latestVersion} tersedia. Buka Pengaturan untuk unduh ZIP.`, 6e3);
        } else if (!silent) {
          if (!res.success) {
            Toast.warning(res.error || "Gagal menghubungi GitHub.");
          } else if (res.hasUpdate) {
            Toast.success(`Pembaruan v${res.latestVersion} tersedia!`);
          } else {
            Toast.info(`Ekstensi sudah versi terbaru (v${res.currentVersion}).`);
          }
        }
      });
    }
    _renderUpdatePanel() {
      const box = this.shadow?.getElementById("update-status-box");
      if (!box) return;
      const info = this._updateInfo;
      if (!info) {
        box.classList.remove("has-update");
        box.innerHTML = "<div>Status pembaruan belum diperiksa. Klik <b>Periksa Pembaruan</b> untuk mengecek rilis GitHub.</div>";
        return;
      }
      if (!info.success) {
        box.classList.remove("has-update");
        box.innerHTML = `<div style="color:#f59e0b;font-weight:600;">${escapeHtml(info.error || "Gagal memeriksa rilis terbaru.")}</div>`;
        return;
      }
      if (info.hasUpdate) {
        box.classList.add("has-update");
        const dlHref = escapeHtml(info.zipDownloadUrl || info.releaseUrl);
        const dlLabel = info.zipFileName ? `Unduh ${escapeHtml(info.zipFileName)}` : "Buka Halaman Rilis";
        const notesHtml = info.releaseNotes ? `<div class="update-notes-box">${escapeHtml(info.releaseNotes)}</div>` : "";
        box.innerHTML = `
        <div style="font-weight:700;">Tersedia Versi Baru: v${escapeHtml(info.latestVersion)} (Terpasang: v${escapeHtml(info.currentVersion)})</div>
        ${notesHtml}
        <div class="exam-actions-row">
          <a class="exam-btn primary" href="${dlHref}" target="_blank" rel="noopener noreferrer" download>${dlLabel}</a>
          <button class="exam-btn" id="btn-panel-open-ext" type="button">Buka chrome://extensions</button>
          <a class="exam-btn" href="${escapeHtml(info.releaseUrl)}" target="_blank" rel="noopener noreferrer">Detail Rilis</a>
        </div>
        <div style="font-size:11px;opacity:0.9;">
          Cara update aman: Ekstrak &amp; timpa isi folder ekstensi lama, lalu klik Reload (ikon putar) di chrome://extensions. API Key &amp; pengaturan tidak hilang.
        </div>
      `;
        box.querySelector("#btn-panel-open-ext")?.addEventListener("click", () => this._openExtensionsPage());
      } else {
        box.classList.remove("has-update");
        const checkedStr = info.checkedAt ? new Date(info.checkedAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : "";
        const timeSuffix = checkedStr ? `, dicek pukul ${escapeHtml(checkedStr)} WIB` : "";
        const latestText = info.latestVersion ? `<b>v${escapeHtml(info.latestVersion)}</b>` : "terbaru";
        const summaryLine = info.isAheadOfRemote ? `Versi terpasang <b>v${escapeHtml(info.currentVersion)}</b> lebih baru dari rilis GitHub terbaru (${latestText})${timeSuffix}.` : `Versi terpasang <b>v${escapeHtml(info.currentVersion)}</b> sudah sama dengan rilis terbaru di GitHub (${latestText})${timeSuffix}.`;
        box.innerHTML = `
        <div>${summaryLine}</div>
        <div class="exam-actions-row">
          <a class="exam-btn" href="${escapeHtml(info.releaseUrl || "https://github.com/Abubkr12/Mentari-Unpam/releases")}" target="_blank" rel="noopener noreferrer">Lihat Rilis GitHub</a>
        </div>
      `;
      }
    }
    _renderTopBanners() {
      const container = this.shadow?.getElementById("dashboard-banners");
      if (!container) return;
      const parts = [];
      if (this._updateInfo?.hasUpdate) {
        const dlHref = escapeHtml(this._updateInfo.zipDownloadUrl || this._updateInfo.releaseUrl);
        parts.push(`
        <div class="top-banner update-banner">
          <div class="top-banner-left">
            <svg width="15" height="15" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>Pembaruan <b>v${escapeHtml(this._updateInfo.latestVersion)}</b> tersedia (terpasang v${escapeHtml(this._updateInfo.currentVersion)})</span>
          </div>
          <div class="top-banner-actions">
            <a class="banner-btn" href="${dlHref}" target="_blank" rel="noopener noreferrer" download>Unduh ZIP</a>
            <button class="banner-btn secondary" id="btn-banner-open-ext" type="button">chrome://extensions</button>
          </div>
        </div>
      `);
      }
      container.innerHTML = parts.join("");
      container.querySelector("#btn-banner-open-ext")?.addEventListener("click", () => this._openExtensionsPage());
    }
    _renderExamTab() {
      if (!this.shadow) return;
      const tabBtn = this.shadow.getElementById("tab-btn-exams");
      const tabBadge = this.shadow.getElementById("exam-tab-badge");
      const controlsBar = this.shadow.getElementById("exam-controls-bar");
      const listContainer = this.shadow.getElementById("exam-list-container");
      const allExams = Array.isArray(this.examItems) ? this.examItems : [];
      const pendingTotal = allExams.filter((i) => i.status === "PENDING").length;
      if (tabBtn) {
        const shouldShow = allExams.length > 0;
        tabBtn.classList.toggle("hidden", !shouldShow);
        if (!shouldShow && tabBtn.classList.contains("active")) {
          this._switchToTab("tab-forums");
        }
      }
      if (tabBadge) {
        tabBadge.textContent = pendingTotal > 0 ? String(pendingTotal) : "";
        tabBadge.classList.toggle("hidden", pendingTotal === 0);
        if (pendingTotal > 0) {
          tabBadge.setAttribute("aria-label", `${pendingTotal} ujian belum dikumpulkan`);
          tabBadge.title = `${pendingTotal} ujian belum dikumpulkan`;
        } else {
          tabBadge.removeAttribute("aria-label");
          tabBadge.removeAttribute("title");
        }
      }
      if (!controlsBar || !listContainer) return;
      const doneTotal = allExams.length - pendingTotal;
      const summary = detectActiveExamPeriod(allExams);
      const pendingNoticeHtml = summary.activePeriod && summary.periodPendingCount > 0 ? `
        <div class="exam-pending-notice" role="status">
          <svg width="15" height="15" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <span><b>Periode ${escapeHtml(summary.activePeriod)} aktif:</b> ${summary.periodPendingCount} dari ${summary.periodItems.length} mata kuliah belum dikumpulkan.</span>
        </div>
      ` : "";
      controlsBar.innerHTML = `
      ${pendingNoticeHtml}
      <div class="forum-filter-pills" style="margin-bottom:10px;">
        <button class="filter-pill ${this.examFilter === "all" ? "active" : ""}" data-ef="all" type="button">Semua (${allExams.length})</button>
        <button class="filter-pill ${this.examFilter === "pending" ? "active" : ""}" data-ef="pending" type="button">Belum Dikumpulkan (${pendingTotal})</button>
        <button class="filter-pill ${this.examFilter === "done" ? "active" : ""}" data-ef="done" type="button">Terkumpul / Dinilai (${doneTotal})</button>
      </div>
    `;
      controlsBar.querySelectorAll("[data-ef]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.examFilter = btn.getAttribute("data-ef") || "all";
          this._renderExamTab();
        });
      });
      if (allExams.length === 0) {
        listContainer.innerHTML = '<div class="empty-state">Belum ada section UTS atau UAS terdeteksi pada mata kuliah aktif.</div>';
        return;
      }
      const filtered = allExams.filter((item) => {
        if (this.examFilter === "pending") return item.status === "PENDING";
        if (this.examFilter === "done") return item.status !== "PENDING";
        return true;
      });
      if (filtered.length === 0) {
        listContainer.innerHTML = '<div class="empty-state">Tidak ada item ujian pada filter ini.</div>';
        return;
      }
      const fmtTime = (iso) => {
        if (!iso) return "";
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return "";
        return d.toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
      };
      listContainer.innerHTML = filtered.map((item) => {
        const statusClass = item.status === "GRADED" ? "graded" : item.status === "SUBMITTED" ? "submitted" : "pending";
        const statusLabel = item.status === "GRADED" ? `Dinilai: ${escapeHtml(item.grade)}` : item.status === "SUBMITTED" ? "Sudah Dikumpulkan" : "Belum Dikumpulkan";
        const deadlineText = item.deadline?.label ? `Tenggat: ${escapeHtml(item.deadline.label)}` : "Tenggat: Cek instruksi dosen";
        const hintChips = (item.hints || []).map((h) => `<span class="exam-hint-chip" title="Terdeteksi dari teks instruksi dosen">${escapeHtml(h)}</span>`).join("");
        const isExpanded = this.expandedExamIds.has(item.id);
        const submittedTime = fmtTime(item.submittedAt);
        const isInternalAction = /^https:\/\/mentari\.unpam\.ac\.id\//i.test(item.actionUrl || "");
        const isInternalQuestionFile = /^https:\/\/mentari\.unpam\.ac\.id\//i.test(item.questionFileUrl || "");
        const isInternalSubmittedFile = /^https:\/\/mentari\.unpam\.ac\.id\//i.test(item.submittedFileUrl || "");
        const questionBtnHtml = item.questionFileUrl ? isInternalQuestionFile ? `<a class="exam-btn primary" href="${escapeHtml(item.questionFileUrl)}" download>Unduh Soal</a>` : `<a class="exam-btn primary" href="${escapeHtml(item.questionFileUrl)}" target="_blank" rel="noopener noreferrer" download>Unduh Soal</a>` : "";
        const actionBtnHtml = isInternalAction ? `<a class="exam-btn" href="${escapeHtml(item.actionUrl)}">Buka Assignment</a>` : `<a class="exam-btn" href="${escapeHtml(item.actionUrl)}" target="_blank" rel="noopener noreferrer">Buka Tautan</a>`;
        const submittedBtnHtml = item.submittedFileUrl ? isInternalSubmittedFile ? `<a class="exam-btn" href="${escapeHtml(item.submittedFileUrl)}" download>File Jawaban</a>` : `<a class="exam-btn" href="${escapeHtml(item.submittedFileUrl)}" target="_blank" rel="noopener noreferrer">File Jawaban</a>` : "";
        return `
        <div class="exam-card" data-exam-id="${escapeHtml(item.id)}">
          <div class="exam-card-head">
            <div class="exam-card-title-wrap">
              <div class="exam-card-tags">
                <span class="exam-type-badge">${escapeHtml(item.examType)}</span>
                <span class="exam-hint-chip">${escapeHtml(item.tipe)}</span>
                ${item.kelas ? `<span class="exam-hint-chip">${escapeHtml(item.kelas)}</span>` : ""}
                ${hintChips}
              </div>
              <div class="exam-course-title">${escapeHtml(item.courseTitle)}</div>
              <div class="exam-meta-line">
                ${item.lecturer ? `<span>Dosen: ${escapeHtml(item.lecturer)}</span>` : ""}
                <span>${deadlineText}</span>
              </div>
            </div>
            <span class="exam-status-pill ${statusClass}">${statusLabel}</span>
          </div>

          ${submittedTime || item.gradeComment ? `
            <div class="exam-meta-line">
              ${submittedTime ? `<span>Dikumpulkan: ${escapeHtml(submittedTime)} WIB</span>` : ""}
              ${item.gradeComment ? `<span>Catatan Nilai: ${escapeHtml(item.gradeComment)}</span>` : ""}
            </div>
          ` : ""}

          <div class="exam-actions-row">
            ${questionBtnHtml}
            ${actionBtnHtml}
            ${submittedBtnHtml}
            <button class="exam-btn amber" data-print-variant="lined" data-exam-id="${escapeHtml(item.id)}" type="button">Kop Bergaris</button>
            <button class="exam-btn amber" data-print-variant="plain" data-exam-id="${escapeHtml(item.id)}" type="button">Kop Polos</button>
            ${item.instructionsText ? `<button class="exam-btn" data-toggle-instr="${escapeHtml(item.id)}" type="button">${isExpanded ? "Tutup Instruksi" : "Lihat Instruksi"}</button>` : ""}
          </div>

          ${isExpanded && item.instructionsText ? `<div class="exam-instructions-box">${escapeHtml(item.instructionsText)}</div>` : ""}
        </div>
      `;
      }).join("");
      listContainer.querySelectorAll("[data-toggle-instr]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-toggle-instr");
          if (this.expandedExamIds.has(id)) this.expandedExamIds.delete(id);
          else this.expandedExamIds.add(id);
          this._renderExamTab();
        });
      });
      listContainer.querySelectorAll("[data-print-variant]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-print-variant");
          const examId = btn.getAttribute("data-exam-id");
          const targetItem = allExams.find((x) => x.id === examId);
          if (!targetItem) return;
          const inferredSem = inferStudentSemester(this.courses, this._studentNim);
          const studentSem = targetItem.studentSemester || extractSemesterNumberFromClass(targetItem.kelas) || inferredSem || "";
          const resolvedProdi = this._studentProdi || targetItem.prodiName || resolveProdiName(targetItem.prodiId, this._prodiDirectory, targetItem.kelas) || this._detectedProdi || "";
          const result = openAnswerSheetPrintWindow({
            variant: id === "plain" ? "plain" : "lined",
            pageCount: 2,
            studentName: this._studentName,
            studentNim: this._studentNim,
            semesterLabel: studentSem,
            kelas: targetItem.kelas,
            prodi: resolvedProdi,
            courseTitle: targetItem.courseTitle,
            lecturer: targetItem.lecturer
          });
          if (!result.ok) {
            Toast.warning("Popup cetak diblokir browser. Izinkan popup untuk mentari.unpam.ac.id lalu coba lagi.");
          }
        });
      });
    }
    // ─── Render: Courses ──────────────────────────────────────────────────────────
    _getMaterialSvgIcon(template) {
      switch (String(template || "").toUpperCase()) {
        case "POWER_POINT":
          return '<svg width="15" height="15" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>';
        case "VIDEO_AJAR":
          return '<svg width="15" height="15" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
        case "BUKU_ISBN":
          return '<svg width="15" height="15" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';
        default:
          return '<svg width="15" height="15" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>';
      }
    }
    _renderCourseControls() {
      const controlsBar = this.shadow?.getElementById("course-controls-bar");
      if (!controlsBar) return;
      if (!controlsBar.querySelector(".forum-controls")) {
        controlsBar.innerHTML = `
        <div class="forum-controls">
          <div class="forum-search-wrap">
            <svg class="forum-search-icon" width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="text" class="forum-search-input" id="course-search-input" placeholder="Cari mata kuliah, hari, pertemuan, atau materi..." value="${escapeHtml(this.courseSearchQuery)}">
            <button class="forum-search-clear" id="course-search-clear" type="button" aria-label="Hapus pencarian">&times;</button>
          </div>
          <button class="forum-toggle-all-btn" id="course-toggle-all-btn" type="button">
            <svg id="course-toggle-all-icon" width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>
            </svg>
            <span id="course-toggle-all-text">Buka Semua</span>
          </button>
        </div>
      `;
        const searchInput = controlsBar.querySelector("#course-search-input");
        const clearBtn = controlsBar.querySelector("#course-search-clear");
        const toggleBtn = controlsBar.querySelector("#course-toggle-all-btn");
        if (this.courseSearchQuery) clearBtn.style.display = "block";
        searchInput.addEventListener("input", (e) => {
          this.courseSearchQuery = e.target.value.trim().toLowerCase();
          clearBtn.style.display = this.courseSearchQuery ? "block" : "none";
          this._renderCourses(this.courses, false);
        });
        clearBtn.addEventListener("click", () => {
          searchInput.value = "";
          this.courseSearchQuery = "";
          this.expandedCourseCards.clear();
          clearBtn.style.display = "none";
          searchInput.focus();
          this._renderCourses(this.courses, false);
        });
        toggleBtn.addEventListener("click", () => {
          this._handleToggleAllCourseCards();
        });
      }
      this._updateCourseToggleAllBtn();
    }
    _handleToggleAllCourseCards() {
      if (!this._visibleCourseTabCodes || this._visibleCourseTabCodes.length === 0) return;
      const allExpanded = this._visibleCourseTabCodes.every((code) => this.expandedCourseCards.has(code));
      if (allExpanded) {
        this._visibleCourseTabCodes.forEach((code) => this.expandedCourseCards.delete(code));
      } else {
        this._visibleCourseTabCodes.forEach((code) => this.expandedCourseCards.add(code));
      }
      this._renderCourses(this.courses, false);
    }
    _updateCourseToggleAllBtn() {
      const toggleText = this.shadow?.getElementById("course-toggle-all-text");
      const toggleIcon = this.shadow?.getElementById("course-toggle-all-icon");
      if (!toggleText || !this._visibleCourseTabCodes) return;
      const hasCourses = this._visibleCourseTabCodes.length > 0;
      const allExpanded = hasCourses && this._visibleCourseTabCodes.every((code) => this.expandedCourseCards.has(code));
      toggleText.textContent = allExpanded ? "Tutup Semua" : "Buka Semua";
      if (toggleIcon) {
        toggleIcon.innerHTML = allExpanded ? '<path d="M17 11l-5-5-5 5M17 18l-5-5-5 5"/>' : '<path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>';
      }
    }
    _renderCourses(list, updateControls = true) {
      const courseContainer = this.shadow?.getElementById("course-list-container");
      if (!courseContainer) return;
      if (updateControls) {
        this._renderCourseControls();
      }
      if (!list || list.length === 0) {
        this._visibleCourseTabCodes = [];
        this._updateCourseToggleAllBtn();
        courseContainer.innerHTML = '<div class="empty-state">Tidak ada mata kuliah aktif pada akun ini.</div>';
        return;
      }
      const q = (this.courseSearchQuery || "").toLowerCase();
      const filteredCourses = [];
      for (const c of list) {
        const meta = parseCourseMeta(c);
        const detail = this.courseDetails[meta.courseCode] || null;
        if (q) {
          const metaMatch = [meta.title, meta.courseCode, meta.hari, meta.kelas].some((v) => v && v.toLowerCase().includes(q));
          const sectionMatch = detail?.sections?.some(
            (sec) => sec.sectionName.toLowerCase().includes(q) || sec.materials.some((m) => m.title.toLowerCase().includes(q) || m.typeLabel.toLowerCase().includes(q))
          );
          if (!metaMatch && !sectionMatch) continue;
        }
        filteredCourses.push({ raw: c, meta, detail });
      }
      this._visibleCourseTabCodes = filteredCourses.map((item) => item.meta.courseCode);
      if (q) {
        filteredCourses.forEach((item) => this.expandedCourseCards.add(item.meta.courseCode));
      }
      this._updateCourseToggleAllBtn();
      if (filteredCourses.length === 0) {
        courseContainer.innerHTML = `
        <div class="empty-state">
          <p>Tidak ada mata kuliah atau materi yang cocok dengan kata kunci "${escapeHtml(this.courseSearchQuery)}".</p>
          <button class="btn-config" id="btn-reset-course-search" type="button" style="margin-top:12px;">Reset Pencarian</button>
        </div>
      `;
        courseContainer.querySelector("#btn-reset-course-search")?.addEventListener("click", () => {
          this.courseSearchQuery = "";
          const input = this.shadow?.getElementById("course-search-input");
          if (input) input.value = "";
          const clear = this.shadow?.getElementById("course-search-clear");
          if (clear) clear.style.display = "none";
          this._renderCourses(this.courses, false);
        });
        return;
      }
      courseContainer.innerHTML = "";
      filteredCourses.forEach(({ meta, detail }) => {
        const { courseCode, title, sks, hari, kelas } = meta;
        const isExpanded = this.expandedCourseCards.has(courseCode);
        const progress = detail?.progress || { completedMeetings: 0, totalMeetings: 0, percent: 0 };
        const sections = detail?.sections || [];
        const totalMaterials = sections.reduce((sum, s) => sum + s.materials.length, 0);
        const card = document.createElement("div");
        card.className = "course-acc-card";
        const chipsHtml = [
          sks ? `<span class="course-chip course-chip-sks">${escapeHtml(sks)} SKS</span>` : "",
          hari ? `<span class="course-chip course-chip-day">${escapeHtml(hari)}</span>` : "",
          kelas ? `<span class="course-chip course-chip-class">Kelas ${escapeHtml(kelas)}</span>` : ""
        ].filter(Boolean).join("");
        const progressRightHtml = progress.totalMeetings > 0 ? `
          <div class="course-progress-meta">
            <span class="course-progress-pct">${progress.percent}%</span>
            <span class="course-progress-label">Pertemuan ${progress.completedMeetings} / ${progress.totalMeetings}</span>
          </div>
        ` : "";
        const headerBtn = document.createElement("button");
        headerBtn.type = "button";
        headerBtn.className = "course-acc-header";
        headerBtn.setAttribute("aria-expanded", isExpanded ? "true" : "false");
        headerBtn.innerHTML = `
        <div class="course-acc-top">
          <div class="course-acc-title-wrap">
            <div class="course-acc-title">${escapeHtml(title)}</div>
            ${chipsHtml ? `<div class="course-chips">${chipsHtml}</div>` : ""}
            <div class="course-code-sub">Kode Course: ${escapeHtml(courseCode)}</div>
          </div>
          ${progressRightHtml}
        </div>
        <div class="course-progress-row">
          <div class="course-progress-track">
            <div class="course-progress-fill" style="width:${progress.percent}%;"></div>
          </div>
          <svg class="course-acc-chevron ${isExpanded ? "open" : ""}" width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>
      `;
        const bodyDiv = document.createElement("div");
        bodyDiv.className = `course-acc-body ${isExpanded ? "open" : ""}`;
        const topBar = document.createElement("div");
        topBar.className = "course-top-bar";
        topBar.innerHTML = `
        <span class="course-top-stats">${sections.length} Pertemuan &bull; ${totalMaterials} Materi Tersedia</span>
        <a class="btn-open-forum" target="_self" href="https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(courseCode)}">Buka Kelas</a>
      `;
        bodyDiv.appendChild(topBar);
        if (!detail && !this.hasSyncedCourseDetails) {
          const loadingBox = document.createElement("div");
          loadingBox.className = "loading-text";
          loadingBox.style.padding = "14px";
          loadingBox.textContent = "Memuat rincian pertemuan dan materi...";
          bodyDiv.appendChild(loadingBox);
        } else if (sections.length === 0) {
          const emptySec = document.createElement("div");
          emptySec.className = "meeting-empty-notice";
          emptySec.innerHTML = `
          <svg width="15" height="15" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <span>Belum ada pertemuan yang dibuat dosen untuk mata kuliah ini.</span>
        `;
          bodyDiv.appendChild(emptySec);
        } else {
          const activeSectionCode = this.expandedCourseSections.get(courseCode) || "";
          sections.forEach((sec) => {
            const secMatchesSearch = Boolean(q) && (sec.sectionName.toLowerCase().includes(q) || sec.materials.some((m) => m.title.toLowerCase().includes(q) || m.typeLabel.toLowerCase().includes(q)));
            const secExpanded = activeSectionCode === sec.sectionCode || secMatchesSearch;
            const secCard = document.createElement("div");
            secCard.className = "meeting-card";
            const secBtn = document.createElement("button");
            secBtn.type = "button";
            secBtn.className = "meeting-acc-header";
            secBtn.setAttribute("aria-expanded", secExpanded ? "true" : "false");
            secBtn.innerHTML = `
            <span class="meeting-title-group">
              <svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
              <span class="meeting-title">${escapeHtml(sec.sectionName)}</span>
            </span>
            <span class="meeting-meta-group">
              <span class="meeting-pill ${sec.materials.length > 0 ? "has-materi" : "is-empty"}">
                ${sec.materials.length > 0 ? `${sec.materials.length} Materi` : "Kosong"}
              </span>
              <svg class="course-acc-chevron ${secExpanded ? "open" : ""}" width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </span>
          `;
            const secBody = document.createElement("div");
            secBody.className = `meeting-acc-body ${secExpanded ? "open" : ""}`;
            const sectionUrl = `https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(courseCode)}?accord_pertemuan=${encodeURIComponent(sec.sectionCode)}`;
            const quickRow = document.createElement("div");
            quickRow.className = "meeting-quick-row";
            quickRow.innerHTML = `
            <a class="meeting-quick-link" target="_self" href="${sectionUrl}">
              <svg width="13" height="13" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              Buka Pertemuan di Mentari
            </a>
          `;
            secBody.appendChild(quickRow);
            if (sec.materials.length > 0) {
              sec.materials.forEach((mat) => {
                const matRow = document.createElement("div");
                matRow.className = "material-row";
                const actionsHtml = [
                  mat.downloadUrl ? `<a class="mat-action-btn mat-btn-download" href="${escapeHtml(mat.downloadUrl)}" target="_blank" rel="noopener noreferrer" download>Unduh</a>` : "",
                  mat.externalUrl ? `<a class="mat-action-btn mat-btn-link" href="${escapeHtml(mat.externalUrl)}" target="_blank" rel="noopener noreferrer">Buka Link</a>` : ""
                ].filter(Boolean).join("");
                matRow.innerHTML = `
                <div class="material-info">
                  <div class="material-icon">${this._getMaterialSvgIcon(mat.template)}</div>
                  <div class="material-text">
                    <div class="material-title" title="${escapeHtml(mat.title)}">${escapeHtml(mat.title)}</div>
                    <div class="material-type">${escapeHtml(mat.typeLabel)}</div>
                  </div>
                </div>
                <div class="material-actions">${actionsHtml}</div>
              `;
                secBody.appendChild(matRow);
              });
            } else {
              const emptyNotice = document.createElement("div");
              emptyNotice.className = "meeting-empty-notice";
              emptyNotice.innerHTML = `
              <svg width="15" height="15" aria-hidden="true" style="flex-shrink:0;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              <span>Pertemuan ini masih kosong dan belum memiliki materi dari dosen.</span>
            `;
              secBody.appendChild(emptyNotice);
            }
            secBtn.addEventListener("click", () => {
              const opening = !secBody.classList.contains("open");
              bodyDiv.querySelectorAll(".meeting-card").forEach((other) => {
                other.querySelector(".meeting-acc-body")?.classList.remove("open");
                other.querySelector(".meeting-acc-header")?.setAttribute("aria-expanded", "false");
                other.querySelector(".meeting-acc-header .course-acc-chevron")?.classList.remove("open");
              });
              if (opening) {
                secBody.classList.add("open");
                secBtn.setAttribute("aria-expanded", "true");
                secBtn.querySelector(".course-acc-chevron")?.classList.add("open");
                this.expandedCourseSections.set(courseCode, sec.sectionCode);
              } else {
                this.expandedCourseSections.delete(courseCode);
              }
            });
            secCard.appendChild(secBtn);
            secCard.appendChild(secBody);
            bodyDiv.appendChild(secCard);
          });
        }
        headerBtn.addEventListener("click", () => {
          const opening = !bodyDiv.classList.contains("open");
          bodyDiv.classList.toggle("open", opening);
          headerBtn.setAttribute("aria-expanded", opening ? "true" : "false");
          headerBtn.querySelector(".course-acc-chevron")?.classList.toggle("open", opening);
          if (opening) this.expandedCourseCards.add(courseCode);
          else this.expandedCourseCards.delete(courseCode);
          this._updateCourseToggleAllBtn();
        });
        card.appendChild(headerBtn);
        card.appendChild(bodyDiv);
        courseContainer.appendChild(card);
      });
    }
    _renderStudentControls() {
      const controlsBar = this.shadow?.getElementById("student-controls-bar");
      if (!controlsBar) return;
      const nonPkkmbCourses = (this.courses || []).map((c) => parseCourseMeta(c)).filter((m) => m.courseCode && !m.courseCode.toUpperCase().includes("PKKMB") && !m.title.toUpperCase().includes("PKKMB"));
      const optionsHtml = [
        `<option value="all">Semua Mata Kuliah (${this.students.length} Mhs)</option>`,
        ...nonPkkmbCourses.map((m) => {
          const count = this.students.filter((s) => s.courses.some((c) => c.courseCode === m.courseCode)).length;
          return `<option value="${escapeHtml(m.courseCode)}">${escapeHtml(m.title)} (${count})</option>`;
        })
      ].join("");
      if (!controlsBar.querySelector(".student-toolbar")) {
        controlsBar.innerHTML = `
        <div class="student-toolbar">
          <div class="forum-search-wrap">
            <svg class="forum-search-icon" width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="text" class="forum-search-input" id="student-search-input" placeholder="Cari nama atau NIM mahasiswa..." value="${escapeHtml(this.studentSearchQuery)}">
            <button class="forum-search-clear" id="student-search-clear" type="button" aria-label="Hapus pencarian">&times;</button>
          </div>
          <select class="eval-type-select" id="student-course-filter" aria-label="Filter mata kuliah">${optionsHtml}</select>
          <button class="forum-toggle-all-btn" id="btn-copy-students" type="button">
            <svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            <span>Salin Daftar</span>
          </button>
        </div>
      `;
        const searchInput = controlsBar.querySelector("#student-search-input");
        const clearBtn = controlsBar.querySelector("#student-search-clear");
        const courseFilter = controlsBar.querySelector("#student-course-filter");
        const copyBtn = controlsBar.querySelector("#btn-copy-students");
        if (this.studentSearchQuery) clearBtn.style.display = "block";
        courseFilter.value = this.studentCourseFilter;
        searchInput.addEventListener("input", (e) => {
          this.studentSearchQuery = e.target.value.trim().toLowerCase();
          clearBtn.style.display = this.studentSearchQuery ? "block" : "none";
          this._renderStudents(this.students, false);
        });
        clearBtn.addEventListener("click", () => {
          searchInput.value = "";
          this.studentSearchQuery = "";
          clearBtn.style.display = "none";
          searchInput.focus();
          this._renderStudents(this.students, false);
        });
        courseFilter.addEventListener("change", (e) => {
          this.studentCourseFilter = e.target.value;
          this._renderStudents(this.students, false);
        });
        copyBtn.addEventListener("click", async () => {
          const listToCopy = this._getFilteredStudents();
          if (listToCopy.length === 0) {
            Toast.warning("Tidak ada daftar mahasiswa untuk disalin.");
            return;
          }
          const activeCourses = (this.courses || []).map((c) => parseCourseMeta(c));
          const selectedCourse = activeCourses.find((c) => c.courseCode === this.studentCourseFilter);
          const headerLine = selectedCourse ? `Daftar Mahasiswa - ${selectedCourse.title} (${listToCopy.length})
` : `Daftar Mahasiswa Sekelas (${listToCopy.length})
`;
          const bodyLines = listToCopy.map((s, idx) => `${idx + 1}. ${s.nama} (${s.nim})`).join("\n");
          try {
            await navigator.clipboard.writeText(headerLine + bodyLines);
            Toast.success(`${listToCopy.length} data mahasiswa berhasil disalin.`);
          } catch {
            Toast.error("Gagal menyalin ke clipboard.");
          }
        });
      } else {
        const courseFilter = controlsBar.querySelector("#student-course-filter");
        if (courseFilter) {
          courseFilter.innerHTML = optionsHtml;
          if (!Array.from(courseFilter.options).some((opt) => opt.value === this.studentCourseFilter)) {
            this.studentCourseFilter = "all";
          }
          courseFilter.value = this.studentCourseFilter;
        }
      }
    }
    _getFilteredStudents() {
      const q = (this.studentSearchQuery || "").toLowerCase();
      return (this.students || []).filter((s) => {
        if (this.studentCourseFilter !== "all") {
          if (!s.courses.some((c) => c.courseCode === this.studentCourseFilter)) return false;
        }
        if (q) {
          const nameMatch = s.nama.toLowerCase().includes(q);
          const nimMatch = s.nim.toLowerCase().includes(q);
          const courseMatch = s.courses.some((c) => c.courseTitle.toLowerCase().includes(q));
          if (!nameMatch && !nimMatch && !courseMatch) return false;
        }
        return true;
      });
    }
    _renderStudents(list, updateControls = true) {
      const container = this.shadow?.getElementById("student-list-container");
      if (!container) return;
      if (updateControls) {
        this._renderStudentControls();
      }
      if (!list || list.length === 0) {
        container.innerHTML = this.hasSyncedCourseDetails ? '<div class="empty-state">Tidak ada data mahasiswa peserta dari mata kuliah aktif.</div>' : '<div class="loading-text">Memuat data mahasiswa dari seluruh mata kuliah...</div>';
        return;
      }
      const filtered = this._getFilteredStudents();
      if (filtered.length === 0) {
        container.innerHTML = `
        <div class="empty-state">
          <p>Tidak ada mahasiswa yang cocok dengan filter atau pencarian saat ini.</p>
          <button class="btn-config" id="btn-reset-student-filters" type="button" style="margin-top:12px;">Reset Filter</button>
        </div>
      `;
        container.querySelector("#btn-reset-student-filters")?.addEventListener("click", () => {
          this.studentSearchQuery = "";
          this.studentCourseFilter = "all";
          const input = this.shadow?.getElementById("student-search-input");
          if (input) input.value = "";
          const clear = this.shadow?.getElementById("student-search-clear");
          if (clear) clear.style.display = "none";
          const sel = this.shadow?.getElementById("student-course-filter");
          if (sel) sel.value = "all";
          this._renderStudents(this.students, false);
        });
        return;
      }
      container.innerHTML = `
      <div class="student-summary-line">
        <span>Menampilkan <strong>${filtered.length}</strong> dari <strong>${list.length}</strong> mahasiswa unik (tanpa duplikasi NIM)</span>
      </div>
    `;
      filtered.forEach((student, idx) => {
        const isExpanded = this.expandedStudentNims.has(student.nim);
        const initial = (student.nama || "?").charAt(0).toUpperCase();
        const card = document.createElement("div");
        card.className = "student-card";
        const mainRow = document.createElement("div");
        mainRow.className = "student-row-main";
        const metaParts = [
          `<span>NIM: ${escapeHtml(student.nim)}</span>`,
          student.email ? `<span>${escapeHtml(student.email)}</span>` : "",
          student.phone ? `<span>${escapeHtml(student.phone)}</span>` : ""
        ].filter(Boolean).join("");
        mainRow.innerHTML = `
        <div class="student-identity">
          <div class="student-avatar">${escapeHtml(initial)}</div>
          <div class="student-info">
            <div class="student-name" title="${escapeHtml(student.nama)}">${escapeHtml(student.nama)}</div>
            <div class="student-meta">${metaParts}</div>
          </div>
        </div>
        <div class="student-actions">
          <button type="button" class="student-courses-toggle" aria-expanded="${isExpanded ? "true" : "false"}">
            ${student.courses.length} Matkul
          </button>
          <span class="student-rank">${idx + 1}</span>
        </div>
      `;
        const coursesPanel = document.createElement("div");
        coursesPanel.className = `student-courses-panel ${isExpanded ? "open" : ""}`;
        coursesPanel.innerHTML = `
        <div class="student-courses-heading">Terdaftar bersama di ${student.courses.length} mata kuliah:</div>
        <div class="student-course-pills">
          ${student.courses.map((c) => `<span class="student-course-pill">${escapeHtml(c.courseTitle)}</span>`).join("")}
        </div>
      `;
        const toggleBtn = mainRow.querySelector(".student-courses-toggle");
        toggleBtn.addEventListener("click", () => {
          const opening = !coursesPanel.classList.contains("open");
          coursesPanel.classList.toggle("open", opening);
          toggleBtn.setAttribute("aria-expanded", opening ? "true" : "false");
          if (opening) this.expandedStudentNims.add(student.nim);
          else this.expandedStudentNims.delete(student.nim);
        });
        card.appendChild(mainRow);
        card.appendChild(coursesPanel);
        container.appendChild(card);
      });
    }
    async _hydrateQuizResultsForCourse(courseCode, containerEl) {
      if (!courseCode || !containerEl) return;
      const completedQuizzes = (this.evaluations || []).filter(
        (e) => e.courseCode === courseCode && e.completion && e.type !== "KUESIONER" && e.subId
      );
      if (completedQuizzes.length === 0) return;
      const applyScore = (subId, info) => {
        const targets = this.shadow?.querySelectorAll(`.eval-quiz-score[data-quiz-id="${CSS.escape(String(subId))}"]`) || [];
        if (!info) return;
        const parts = [];
        if (info.grade !== null && info.grade !== void 0 && info.grade !== "") {
          parts.push(`Nilai: ${info.grade}`);
        }
        if (info.duration && info.duration !== "-") {
          parts.push(info.duration);
        }
        const text = parts.length > 0 ? ` (${parts.join(" | ")})` : "";
        targets.forEach((el) => {
          el.textContent = text;
        });
      };
      const toFetch = [];
      for (const q of completedQuizzes) {
        if (this._quizResultCache.has(q.subId)) {
          applyScore(q.subId, this._quizResultCache.get(q.subId));
        } else if (!this._quizResultInFlight.has(q.subId)) {
          this._quizResultInFlight.add(q.subId);
          toFetch.push(q.subId);
        }
      }
      if (toFetch.length === 0) return;
      const options = await UnpamAuth.getFetchOptions();
      if (!options?.headers?.Authorization) {
        toFetch.forEach((id) => this._quizResultInFlight.delete(id));
        return;
      }
      const fetchGen = this._fetchGeneration;
      const chunkSize = 3;
      for (let i = 0; i < toFetch.length; i += chunkSize) {
        const chunk = toFetch.slice(i, i + chunkSize);
        await Promise.allSettled(chunk.map(async (quizId) => {
          try {
            const res = await fetch(`https://mentari.unpam.ac.id/api/quiz/peserta/${encodeURIComponent(quizId)}`, {
              ...options,
              cache: "no-store"
            });
            if (!res.ok || fetchGen !== this._fetchGeneration) return;
            const data = await res.json();
            const quiz = data?.quiz;
            if (!quiz) return;
            const info = {
              grade: quiz.grade ?? null,
              duration: formatDurationSeconds(quiz.end_in_second)
            };
            this._quizResultCache.set(quizId, info);
            applyScore(quizId, info);
          } catch {
          } finally {
            this._quizResultInFlight.delete(quizId);
          }
        }));
      }
    }
    // ─── Render: Forums with Filter ───────────────────────────────────────────────
    /**
     * Cek apakah item forum sudah diselesaikan:
     * Prioritas 1: sub.completion (Flag resmi LMS database Mentari)
     * Prioritas 2: f.answered (Deteksi balasan reply mahasiswa >= 2 di forum)
     */
    _isForumDone(f) {
      return Boolean(f.completion === true || f.answered === true);
    }
    _getMeetingKey(meetingNum, sectionName) {
      if (typeof meetingNum === "number" && !isNaN(meetingNum) && meetingNum > 0) {
        return `m_${meetingNum}`;
      }
      const m = (sectionName || "").match(/(?:Pertemuan|Meeting)\s*(\d+)/i);
      if (m) {
        return `m_${parseInt(m[1], 10)}`;
      }
      return `sec_${(sectionName || "").toLowerCase().replace(/[^a-z0-9]/g, "_")}`;
    }
    _resolveEvalStatus(item, allEvalsInCourse = []) {
      if (item.completion) {
        return {
          status: "DONE",
          badgeLabel: "Selesai",
          badgeClass: "badge-done",
          canExecute: false,
          buttonLabel: "Selesai",
          buttonClass: "eval-btn-done",
          reason: "Telah diselesaikan"
        };
      }
      const meetingKey = this._getMeetingKey(item.meetingNum, item.sectionName);
      const meta = this.courseForumsMeta ? this.courseForumsMeta[item.courseCode] : null;
      const sectionForums = meta && meta.sectionForums ? meta.sectionForums : {};
      let forum = sectionForums[meetingKey];
      if (!forum && Array.isArray(this.activeForums)) {
        const activeF = this.activeForums.find(
          (f) => f.courseCode === item.courseCode && this._getMeetingKey(f.meetingNum, f.sectionName) === meetingKey
        );
        if (activeF) {
          forum = {
            forumId: activeF.forumId,
            hasTopics: true,
            completion: activeF.completion,
            answered: activeF.answered
          };
        } else if (meta && Array.isArray(meta.unavailableMeetings) && typeof item.meetingNum === "number" && meta.unavailableMeetings.includes(item.meetingNum)) {
          forum = {
            forumId: null,
            hasTopics: false,
            completion: false,
            answered: false
          };
        }
      }
      if (item.type === "PRE_TEST") {
        if (item.locked) {
          return {
            status: "LOCKED",
            badgeLabel: "Terkunci",
            badgeClass: "badge-locked",
            canExecute: false,
            buttonLabel: "Terkunci",
            buttonClass: "eval-btn-locked",
            reason: item.lockReason || "Terkunci oleh sistem LMS"
          };
        }
        return {
          status: "READY",
          badgeLabel: "Siap Dikerjakan",
          badgeClass: "badge-ready",
          canExecute: true,
          buttonLabel: "Kerjakan",
          buttonClass: "eval-btn-ready",
          reason: "Pre-Test siap dikerjakan"
        };
      }
      if (item.type === "POST_TEST") {
        if (item.locked) {
          return {
            status: "LMS_LOCKED",
            badgeLabel: "Terkunci",
            badgeClass: "badge-locked",
            canExecute: false,
            buttonLabel: "Terkunci",
            buttonClass: "eval-btn-locked",
            reason: item.lockReason || "Terkunci oleh sistem LMS"
          };
        }
        const preTest = allEvalsInCourse.find(
          (e) => e.type === "PRE_TEST" && this._getMeetingKey(e.meetingNum, e.sectionName) === meetingKey
        );
        if (preTest && !preTest.completion) {
          return {
            status: "WAITING_PRETEST",
            badgeLabel: "Menunggu Pre-Test",
            badgeClass: "badge-waiting-pre",
            canExecute: false,
            buttonLabel: "Butuh Pre-Test",
            buttonClass: "eval-btn-blocked",
            hintClass: "hint-pre",
            reason: "Pre-Test pertemuan ini belum diselesaikan"
          };
        }
        if (forum) {
          if (forum.hasTopics === false) {
            return {
              status: "FORUM_NOT_OPEN",
              badgeLabel: "Forum Belum Dibuka",
              badgeClass: "badge-waiting-lecturer",
              canExecute: false,
              buttonLabel: "Belum Dibuka",
              buttonClass: "eval-btn-blocked",
              hintClass: "hint-lecturer",
              reason: "Soal forum diskusi belum tersedia dari dosen"
            };
          }
          const isForumDone = Boolean(forum.completion || forum.answered);
          if (!isForumDone) {
            const forumUrl = forum.forumId ? `https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(item.courseCode)}/forum/${forum.forumId}` : `https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(item.courseCode)}`;
            return {
              status: "WAITING_FORUM",
              badgeLabel: "Menunggu Forum",
              badgeClass: "badge-waiting-forum",
              canExecute: false,
              isForumAction: true,
              buttonLabel: "Jawab Forum",
              buttonClass: "eval-btn-goto-forum",
              forumUrl,
              hintClass: "hint-forum",
              reason: "Forum diskusi pertemuan ini belum dijawab"
            };
          }
        }
        return {
          status: "READY",
          badgeLabel: "Siap Dikerjakan",
          badgeClass: "badge-ready",
          canExecute: true,
          buttonLabel: "Kerjakan",
          buttonClass: "eval-btn-ready",
          hintClass: "hint-ready",
          reason: "Prasyarat forum & materi lengkap"
        };
      }
      if (item.type === "KUESIONER") {
        const postTest = allEvalsInCourse.find(
          (e) => e.type === "POST_TEST" && this._getMeetingKey(e.meetingNum, e.sectionName) === meetingKey
        );
        if (postTest && !postTest.completion) {
          return {
            status: "WAITING_POSTTEST",
            badgeLabel: "Menunggu Post-Test",
            badgeClass: "badge-waiting-post",
            canExecute: false,
            buttonLabel: "Menunggu Post-Test",
            buttonClass: "eval-btn-blocked",
            hintClass: "hint-post",
            reason: "Selesaikan Post-Test terlebih dahulu"
          };
        }
        const isPostTestAlert = item.lockReason && /post[- ]?test/i.test(item.lockReason);
        const isHardLocked = item.locked && !isPostTestAlert;
        if (isHardLocked) {
          return {
            status: "LOCKED",
            badgeLabel: "Terkunci",
            badgeClass: "badge-locked",
            canExecute: false,
            buttonLabel: "Terkunci",
            buttonClass: "eval-btn-locked",
            reason: item.lockReason || "Terkunci oleh sistem LMS"
          };
        }
        return {
          status: "READY",
          badgeLabel: "Siap Diisi",
          badgeClass: "badge-ready",
          canExecute: true,
          buttonLabel: "Isi Kuesioner",
          buttonClass: "eval-btn-ready",
          hintClass: "hint-ready",
          reason: "Siap diisi (Post-Test selesai)"
        };
      }
      return {
        status: item.locked ? "LOCKED" : "READY",
        badgeLabel: item.locked ? "Terkunci" : "Belum",
        badgeClass: item.locked ? "badge-locked" : "badge-pending",
        canExecute: !item.locked,
        buttonLabel: item.locked ? "Terkunci" : "Kerjakan",
        buttonClass: item.locked ? "eval-btn-locked" : "eval-btn-action",
        reason: ""
      };
    }
    _computeRanges(meetingNums) {
      if (!meetingNums || meetingNums.length === 0) return [];
      const sorted = Array.from(new Set(meetingNums)).sort((a, b) => a - b);
      const ranges = [];
      let rangeStart = sorted[0];
      let rangeEnd = sorted[0];
      for (let i = 1; i < sorted.length; i++) {
        const current = sorted[i];
        if (current === rangeEnd + 1) {
          rangeEnd = current;
        } else {
          ranges.push({
            start: rangeStart,
            end: rangeEnd,
            text: rangeStart === rangeEnd ? `Pertemuan ${rangeStart}` : `Pertemuan ${rangeStart} - ${rangeEnd}`
          });
          rangeStart = current;
          rangeEnd = current;
        }
      }
      ranges.push({
        start: rangeStart,
        end: rangeEnd,
        text: rangeStart === rangeEnd ? `Pertemuan ${rangeStart}` : `Pertemuan ${rangeStart} - ${rangeEnd}`
      });
      return ranges;
    }
    _computeUnavailableRanges(meetingNums) {
      return this._computeRanges(meetingNums).map((r) => ({
        ...r,
        reason: "Topik diskusi belum dibuat oleh dosen pengampu / modul belum dibuka"
      }));
    }
    _formatLastSyncTime() {
      if (!this._lastSyncedAt) {
        return `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.6;">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
        <span>Belum sinkron</span>
      `;
      }
      const diffSec = Math.floor((Date.now() - this._lastSyncedAt) / 1e3);
      let timeLabel = "";
      if (diffSec < 45) {
        timeLabel = "Baru saja";
      } else if (diffSec < 3600) {
        const min = Math.floor(diffSec / 60);
        timeLabel = `${min} menit lalu`;
      } else {
        const d = new Date(this._lastSyncedAt);
        const hours = String(d.getHours()).padStart(2, "0");
        const mins = String(d.getMinutes()).padStart(2, "0");
        timeLabel = `Pukul ${hours}:${mins}`;
      }
      return `
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.7;">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
      </svg>
      <span>Sinkron: ${timeLabel}</span>
    `;
    }
    _renderForumFilterPills(forums) {
      const filterBar = this.shadow?.getElementById("forum-filter-bar");
      if (!filterBar) return;
      const total = forums.length;
      const doneCount = forums.filter((f) => this._isForumDone(f)).length;
      const pendingCount = total - doneCount;
      filterBar.innerHTML = "";
      const pills = document.createElement("div");
      pills.className = "filter-pills";
      pills.innerHTML = `
      <button class="filter-pill ${this.forumFilter === "all" ? "active" : ""}" data-filter="all">
        Semua<span class="pill-count">${total}</span>
      </button>
      <button class="filter-pill ${this.forumFilter === "pending" ? "active" : ""}" data-filter="pending">
        Belum Dijawab<span class="pill-count">${pendingCount}</span>
      </button>
      <button class="filter-pill ${this.forumFilter === "done" ? "active" : ""}" data-filter="done">
        Sudah Dijawab<span class="pill-count">${doneCount}</span>
      </button>
    `;
      pills.querySelectorAll(".filter-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          this.forumFilter = pill.dataset.filter;
          this._renderForums(this.activeForums, this.courses);
        });
      });
      filterBar.appendChild(pills);
    }
    _renderForumControls() {
      const controlsBar = this.shadow?.getElementById("forum-controls-bar");
      if (!controlsBar) return;
      let controlsWrap = controlsBar.querySelector(".forum-controls");
      if (!controlsWrap) {
        controlsBar.innerHTML = `
        <div class="forum-controls">
          <div class="forum-search-wrap">
            <svg class="forum-search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="text" class="forum-search-input" id="forum-search-input" placeholder="Cari forum diskusi, mata kuliah, pertemuan..." value="${this.forumSearchQuery}">
            <button class="forum-search-clear" id="forum-search-clear" title="Hapus pencarian">&times;</button>
          </div>
          <div class="forum-filter-actions">
            <button class="forum-toggle-all-btn" id="forum-toggle-all-btn" title="Buka / Tutup Semua Accordion">
              <svg id="forum-toggle-all-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>
              </svg>
              <span id="forum-toggle-all-text">Buka Semua</span>
            </button>
            <button class="forum-toggle-all-btn forum-export-docx-btn" id="forum-export-docx-btn" title="Rekap Soal Forum yang Belum Dikerjakan">
              <svg id="forum-export-docx-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
              <span id="forum-export-docx-text">Rekap Tugas</span>
            </button>
            <button class="forum-toggle-all-btn" id="forum-refresh-status-btn" title="Periksa dan Sinkronkan Status Forum Diskusi dari Server UNPAM">
              <svg id="forum-refresh-status-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="23 4 23 10 17 10"></polyline>
                <polyline points="1 20 1 14 7 14"></polyline>
                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
              </svg>
              <span id="forum-refresh-status-text">Periksa Status</span>
            </button>
            <div class="forum-sync-time" id="forum-sync-time" title="Waktu sinkronisasi status terakhir dengan server UNPAM">
              ${this._formatLastSyncTime()}
            </div>
          </div>
        </div>
      `;
        const searchInput = controlsBar.querySelector("#forum-search-input");
        const clearBtn = controlsBar.querySelector("#forum-search-clear");
        const toggleAllBtn = controlsBar.querySelector("#forum-toggle-all-btn");
        const refreshStatusBtn = controlsBar.querySelector("#forum-refresh-status-btn");
        const refreshIcon = controlsBar.querySelector("#forum-refresh-status-icon");
        const refreshText = controlsBar.querySelector("#forum-refresh-status-text");
        const exportDocxBtn = controlsBar.querySelector("#forum-export-docx-btn");
        const exportDocxIcon = controlsBar.querySelector("#forum-export-docx-icon");
        const exportDocxText = controlsBar.querySelector("#forum-export-docx-text");
        if (this.forumSearchQuery) {
          clearBtn.style.display = "block";
        }
        searchInput.addEventListener("input", (e) => {
          this.forumSearchQuery = e.target.value.trim().toLowerCase();
          clearBtn.style.display = this.forumSearchQuery ? "block" : "none";
          this._renderForums(this.activeForums, this.courses);
        });
        clearBtn.addEventListener("click", () => {
          searchInput.value = "";
          this.forumSearchQuery = "";
          this.expandedForumCourses.clear();
          clearBtn.style.display = "none";
          searchInput.focus();
          this._renderForums(this.activeForums, this.courses);
        });
        toggleAllBtn.addEventListener("click", () => {
          this._handleToggleAllForumCourses();
        });
        if (exportDocxBtn) {
          exportDocxBtn.addEventListener("click", async () => {
            await this._handleExportForumRecap(exportDocxBtn, exportDocxIcon, exportDocxText);
          });
        }
        if (refreshStatusBtn) {
          refreshStatusBtn.addEventListener("click", async () => {
            if (this._isRefreshingForums) return;
            this._isRefreshingForums = true;
            refreshStatusBtn.disabled = true;
            if (refreshIcon) refreshIcon.classList.add("spin-animation");
            if (refreshText) refreshText.textContent = "Memeriksa...";
            Toast.info("Memeriksa status forum diskusi terbaru langsung dari server UNPAM...");
            try {
              this._currentFetchPromise = null;
              await this._loadCoursesAndForums();
              Toast.success("Status forum diskusi berhasil disinkronkan dengan server UNPAM!");
            } catch (err) {
              console.error("[Mentari] Gagal sinkronisasi status forum:", err);
              Toast.error("Gagal memperbarui status forum dari server. Silakan coba lagi.");
            } finally {
              this._isRefreshingForums = false;
              refreshStatusBtn.disabled = false;
              if (refreshIcon) refreshIcon.classList.remove("spin-animation");
              if (refreshText) refreshText.textContent = "Periksa Status";
            }
          });
        }
      } else {
        const timeEl = controlsBar.querySelector("#forum-sync-time");
        if (timeEl) {
          timeEl.innerHTML = this._formatLastSyncTime();
        }
      }
      this._updateForumToggleAllBtn();
    }
    _handleToggleAllForumCourses() {
      if (!this._visibleForumCourseCodes || this._visibleForumCourseCodes.length === 0) return;
      const allExpanded = this._visibleForumCourseCodes.every((code) => this.expandedForumCourses.has(code));
      if (allExpanded) {
        this._visibleForumCourseCodes.forEach((code) => this.expandedForumCourses.delete(code));
      } else {
        this._visibleForumCourseCodes.forEach((code) => this.expandedForumCourses.add(code));
      }
      this._userModifiedForumAccordion = true;
      this._renderForums(this.activeForums, this.courses);
    }
    _updateForumToggleAllBtn() {
      const toggleBtn = this.shadow?.getElementById("forum-toggle-all-btn");
      const toggleText = this.shadow?.getElementById("forum-toggle-all-text");
      const toggleIcon = this.shadow?.getElementById("forum-toggle-all-icon");
      if (!toggleBtn || !toggleText || !this._visibleForumCourseCodes) return;
      const hasCourses = this._visibleForumCourseCodes.length > 0;
      const allExpanded = hasCourses && this._visibleForumCourseCodes.every((code) => this.expandedForumCourses.has(code));
      toggleText.textContent = allExpanded ? "Tutup Semua" : "Buka Semua";
      if (toggleIcon) {
        toggleIcon.innerHTML = allExpanded ? '<path d="M17 11l-5-5-5 5M17 18l-5-5-5 5"/>' : '<path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>';
      }
    }
    /**
     * Helper ekstraksi teks pertanyaan / soal forum dari respon JSON Mentari
     */
    _extractQuestionFromAny(data, targetTopicId = null) {
      if (!data) return "";
      if (typeof data === "string") {
        const clean = data.trim();
        if (clean.length > 15 && (clean.includes("<p>") || clean.includes(" ") || clean.length > 30)) {
          return clean;
        }
        return "";
      }
      if (typeof data !== "object") return "";
      if (typeof data.konten === "string" && data.konten.trim().length > 0) {
        return data.konten.trim();
      }
      const isValidContent = (val) => {
        if (!val || typeof val !== "string") return false;
        const trimmed = val.trim();
        return trimmed.length > 10;
      };
      const contentFields = [
        "konten",
        "deskripsi",
        "pesan",
        "message",
        "content",
        "body",
        "uraian",
        "soal",
        "instruksi",
        "pertanyaan",
        "isi",
        "keterangan"
      ];
      if (data.topic && typeof data.topic === "object") {
        const t = data.topic;
        for (const field of contentFields) {
          if (isValidContent(t[field])) return t[field];
        }
      }
      if (data.data && typeof data.data === "object" && !Array.isArray(data.data)) {
        if (data.data.topic && typeof data.data.topic === "object") {
          const t = data.data.topic;
          for (const field of contentFields) {
            if (isValidContent(t[field])) return t[field];
          }
        }
        for (const field of contentFields) {
          if (isValidContent(data.data[field])) return data.data[field];
        }
      }
      for (const field of contentFields) {
        if (isValidContent(data[field])) return data[field];
      }
      if (data.parent && typeof data.parent === "object") {
        for (const field of contentFields) {
          if (isValidContent(data.parent[field])) return data.parent[field];
        }
      }
      const replyList = data.replies || data.posts || (Array.isArray(data.data) ? data.data : Array.isArray(data) ? data : null);
      if (Array.isArray(replyList) && replyList.length > 0) {
        for (const r of replyList) {
          if (!r || typeof r !== "object") continue;
          const name = (r.fullname || r.nama || r.author || "").toLowerCase();
          const isDosen = r.role === "dosen" || r.is_dosen || /s\.pd|m\.pd|dr\.|prof\.|m\.kom|s\.kom|m\.m|s\.e/i.test(name);
          if (isDosen) {
            for (const field of contentFields) {
              if (isValidContent(r[field])) return r[field];
            }
          }
        }
        for (const r of replyList) {
          if (!r || typeof r !== "object") continue;
          if (r.is_parent || r.parent_id === 0 || r.parent_id === null || r.is_thread_starter) {
            for (const field of contentFields) {
              if (isValidContent(r[field])) return r[field];
            }
          }
        }
        const first = replyList[0];
        if (first && typeof first === "object") {
          for (const field of contentFields) {
            if (isValidContent(first[field])) return first[field];
          }
        }
      }
      return "";
    }
    /**
     * Fetch teks pertanyaan dosen untuk suatu topik dari endpoint API Mentari
     */
    async _fetchTopicQuestionContent(topicId, fetchOpts) {
      if (!topicId) return "";
      if (typeof window !== "undefined" && window.location.href.includes(topicId)) {
        const domContent = document.querySelector(".ck-content") || document.querySelector('[role="article"]') || document.querySelector(".MuiPaper-root");
        if (domContent) {
          const html = domContent.innerHTML.trim();
          if (html.length > 20) return html;
        }
      }
      const endpoints = [
        `https://mentari.unpam.ac.id/api/forum/topic/${topicId}`,
        `https://mentari.unpam.ac.id/api/forum/topics/${topicId}`,
        `https://mentari.unpam.ac.id/api/forum/reply/${topicId}`
      ];
      const results = await Promise.allSettled(endpoints.map(async (url) => {
        try {
          const res = await fetch(url, fetchOpts);
          if (res.ok) {
            const json = await res.json();
            const extracted = this._extractQuestionFromAny(json, topicId);
            if (extracted && extracted.length > 10) return extracted;
          }
        } catch {
        }
        return null;
      }));
      for (const r of results) {
        if (r.status === "fulfilled" && r.value) {
          return r.value;
        }
      }
      return "";
    }
    /**
     * Poles dan perjelas struktur teks pertanyaan forum menggunakan Gemini AI
     * Mematuhi aturan mutlak: ZERO HALLUCINATION (dilarang mengubah/menambah/mengurangi kata-kata dan isi tugas)
     */
    async _polishQuestionWithGemini(rawText, model = DEFAULT_FREE_MODEL) {
      if (!rawText || typeof rawText !== "string" || rawText.trim().length < 15) {
        return rawText;
      }
      try {
        const systemInstruction = "Kamu adalah asisten akademik ahli penataan dokumen perkuliahan. Tugasmu adalah menata ulang struktur penulisan tugas forum perkuliahan agar tersusun rapi dalam format HTML semantik. ATURAN MUTLAK: DILARANG MENGUBAH, MENAMBAH, ATAU MENGURANGI KATA-KATA DAN ISI SOAL MAHASISWA. Seluruh instruksi, batasan, teks pertanyaan, dan angka bobot penilaian harus 100% persis seperti teks aslinya.";
        const prompt = `TATA ULANG STRUKTUR TEKS TUGAS FORUM DISKUSI BERIKUT MENJADI HTML BERSTRUKTUR RAPI.

ATURAN MUTLAK:
1. DILARANG MENGUBAH, MENAMBAH, ATAU MENGURANGI KATA-KATA DAN ISI SOAL ASLI DARI DOSEN (ZERO HALLUCINATION).
2. Pertahankan seluruh instruksi, pertanyaan, batasan, dan angka bobot penilaian persis seperti aslinya.
3. Gunakan tag heading <h3> atau <h4> untuk judul bagian (seperti Pengantar Materi, Instruksi Tugas, Pertanyaan Diskusi, Kriteria Penilaian).
4. Gunakan <ol> dan <li> untuk daftar pertanyaan/langkah berurutan, dan <ul><li> untuk poin-poin/bullet.
5. Jika ada tabel atau kriteria penilaian berbobot/skor, susun menjadi tabel HTML <table><thead><tr><th>...</th></tr></thead><tbody><tr><td>...</td></tr></tbody></table> yang rapi.
6. HANYA kembalikan raw HTML valid. JANGAN gunakan markdown code block (\`\`\`html ... \`\`\`), JANGAN ada teks pengantar atau penutup apapun.

TEKS ASLI DARI DOSEN:
${rawText}`;
        const response = await new Promise((resolve) => {
          chrome.runtime.sendMessage({
            action: "generateGeminiContent",
            prompt,
            systemInstruction,
            model: model || DEFAULT_FREE_MODEL
          }, resolve);
        });
        if (response && response.success && response.text) {
          let polished = response.text.trim();
          polished = polished.replace(/^```(?:html)?\s*/i, "").replace(/\s*```$/i, "").trim();
          if (polished.length > 20) {
            return polished;
          }
        }
      } catch (e) {
        console.warn("[Mentari Recap] Gagal memoles dengan Gemini AI, menggunakan teks asli:", e);
      }
      return rawText;
    }
    /**
     * Tampilkan Modal Konfigurasi Ekspor Rekap Tugas (DOCX & Markdown)
     */
    _showDocxExportModal({ pendingForums = [], pendingCount, studentName, studentNim, initialFormat = "docx", initialMode = "standard", initialModel = DEFAULT_FREE_MODEL, onConfirm }) {
      if (!this.shadow) return;
      const existing = this.shadow.getElementById("mentari-docx-export-overlay");
      if (existing) existing.remove();
      const isLight = this.shadow.querySelector(".modal")?.classList.contains("theme-light") || false;
      const escapeHtml2 = (str) => String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      const safeForums = Array.isArray(pendingForums) ? pendingForums : [];
      const totalPending = safeForums.length || Number(pendingCount) || 0;
      const orderedEntries = safeForums.map((forum, idx) => ({
        key: String(forum.forumId || `${forum.courseCode || "mk"}_${forum.meetingNum ?? ""}_${idx}`),
        forum,
        checked: true
      }));
      let selectedFormat = initialFormat;
      let selectedMode = initialMode;
      let selectedModel = initialModel;
      const overlay = document.createElement("div");
      overlay.id = "mentari-docx-export-overlay";
      overlay.className = `docx-modal-overlay ${isLight ? "theme-light" : ""}`;
      overlay.innerHTML = `
      <style>
        .docx-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.14);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 2147483646;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          animation: docxBlurIn 0.24s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          transition: opacity 0.2s ease, backdrop-filter 0.22s ease, -webkit-backdrop-filter 0.22s ease;
        }
        .docx-modal-overlay.theme-light {
          background: rgba(255, 255, 255, 0.08);
        }
        .docx-modal-overlay.closing {
          opacity: 0;
          backdrop-filter: blur(0px);
          -webkit-backdrop-filter: blur(0px);
        }
        @keyframes docxBlurIn {
          from { opacity: 0; backdrop-filter: blur(0px); -webkit-backdrop-filter: blur(0px); }
          to { opacity: 1; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
        }
        @keyframes docxCardIn {
          from { opacity: 0; transform: translateY(10px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .docx-modal {
          width: 590px;
          max-width: 92vw;
          max-height: 90vh;
          background: #141519;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 14px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          color: #f1f5f9;
          position: relative;
          animation: docxCardIn 0.26s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          transition: opacity 0.18s ease, transform 0.2s ease;
        }
        .docx-modal-overlay.closing .docx-modal {
          opacity: 0;
          transform: translateY(8px) scale(0.97);
        }
        .docx-modal.theme-light {
          background: #ffffff;
          border-color: #e2e8f0;
          color: #0f172a;
          box-shadow: 0 24px 56px rgba(15, 23, 42, 0.16);
        }
        .docx-modal *::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .docx-modal *::-webkit-scrollbar-track {
          background: transparent;
        }
        .docx-modal *::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.18);
          border-radius: 9999px;
        }
        .docx-modal *::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.32);
        }
        .docx-modal * {
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.18) transparent;
        }
        .docx-modal.theme-light *::-webkit-scrollbar-thumb {
          background: #cbd5e1;
        }
        .docx-modal.theme-light *::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        .docx-modal.theme-light * {
          scrollbar-color: #cbd5e1 transparent;
        }
        .docx-header {
          padding: 16px 22px;
          background: #18191e;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: grab;
          user-select: none;
        }
        .docx-modal.theme-light .docx-header {
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
        }
        .docx-header:active {
          cursor: grabbing;
        }
        .docx-header-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 15px;
          font-weight: 700;
          color: #f8fafc;
        }
        .docx-header-title svg { color: #f59e0b; }
        .docx-modal.theme-light .docx-header-title {
          color: #0f172a;
        }
        .docx-modal.theme-light .docx-header-title svg {
          color: #1e3a8a;
        }
        .docx-close-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 8px;
          color: #999;
          cursor: pointer;
          padding: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .docx-modal.theme-light .docx-close-btn {
          background: #f1f5f9;
          border-color: #cbd5e1;
          color: #64748b;
        }
        .docx-close-btn:hover {
          background: rgba(255, 255, 255, 0.12);
          color: #fff;
        }
        .docx-modal.theme-light .docx-close-btn:hover {
          background: #e2e8f0;
          color: #0f172a;
        }
        .docx-body {
          padding: 18px 22px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .docx-info-strip {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 10px;
          padding: 10px 14px;
        }
        .docx-modal.theme-light .docx-info-strip {
          background: #f8fafc;
          border-color: #e2e8f0;
        }
        .docx-student-details {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .docx-student-icon {
          color: #d4af37;
          flex-shrink: 0;
        }
        .docx-student-name {
          font-size: 13px;
          font-weight: 600;
          color: #e2e8f0;
        }
        .docx-modal.theme-light .docx-student-name {
          color: #1e293b;
        }
        .docx-student-nim {
          font-size: 11px;
          color: #94a3b8;
        }
        .docx-count-badge {
          background: rgba(212, 175, 55, 0.15);
          color: #fbbf24;
          border: 1px solid rgba(212, 175, 55, 0.35);
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 10px;
          white-space: nowrap;
        }
        .docx-modal.theme-light .docx-count-badge {
          background: #fef3c7;
          color: #b45309;
          border-color: #fde68a;
        }
        .docx-section-label {
          font-size: 11.5px;
          font-weight: 700;
          color: #cbd5e1;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .docx-modal.theme-light .docx-section-label {
          color: #475569;
        }
        .docx-format-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }
        .docx-format-card {
          border: 1.5px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.02);
          border-radius: 12px;
          padding: 12px 14px;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .docx-modal.theme-light .docx-format-card {
          border: 1.5px solid #e2e8f0;
          background: #ffffff;
        }
        .docx-format-card:hover {
          border-color: rgba(212, 175, 55, 0.4);
          background: rgba(255, 255, 255, 0.04);
        }
        .docx-modal.theme-light .docx-format-card:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
        }
        .docx-format-card.selected {
          border-color: #d4af37;
          background: rgba(212, 175, 55, 0.08);
          box-shadow: 0 0 14px rgba(212, 175, 55, 0.15);
        }
        .docx-modal.theme-light .docx-format-card.selected {
          border-color: #d97706;
          background: #fffbeb;
          box-shadow: 0 0 12px rgba(217, 119, 6, 0.12);
        }
        .docx-format-header {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .docx-format-title {
          font-size: 12.5px;
          font-weight: 700;
          color: #f1f5f9;
        }
        .docx-modal.theme-light .docx-format-title {
          color: #0f172a;
        }
        .docx-format-desc {
          font-size: 11px;
          line-height: 1.4;
          color: #94a3b8;
        }
        .docx-modal.theme-light .docx-format-desc {
          color: #64748b;
        }
        .docx-mode-cards {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .docx-mode-card {
          border: 1.5px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.02);
          border-radius: 12px;
          padding: 12px 14px;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          gap: 12px;
          position: relative;
        }
        .docx-modal.theme-light .docx-mode-card {
          border: 1.5px solid #e2e8f0;
          background: #ffffff;
        }
        .docx-mode-card:hover {
          border-color: rgba(212, 175, 55, 0.4);
          background: rgba(255, 255, 255, 0.04);
        }
        .docx-modal.theme-light .docx-mode-card:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
        }
        .docx-mode-card.selected {
          border-color: #d4af37;
          background: rgba(212, 175, 55, 0.08);
          box-shadow: 0 0 15px rgba(212, 175, 55, 0.15);
        }
        .docx-modal.theme-light .docx-mode-card.selected {
          border-color: #d97706;
          background: #fffbeb;
          box-shadow: 0 0 12px rgba(217, 119, 6, 0.12);
        }
        .docx-radio-indicator {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
          transition: all 0.2s;
        }
        .docx-modal.theme-light .docx-radio-indicator {
          border-color: #94a3b8;
        }
        .docx-mode-card.selected .docx-radio-indicator {
          border-color: #d4af37;
        }
        .docx-modal.theme-light .docx-mode-card.selected .docx-radio-indicator {
          border-color: #d97706;
        }
        .docx-radio-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #d4af37;
          opacity: 0;
          transform: scale(0.5);
          transition: all 0.2s;
        }
        .docx-modal.theme-light .docx-radio-dot {
          background: #d97706;
        }
        .docx-mode-card.selected .docx-radio-dot {
          opacity: 1;
          transform: scale(1);
        }
        .docx-mode-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .docx-mode-title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .docx-mode-title {
          font-size: 13px;
          font-weight: 700;
          color: #f1f5f9;
        }
        .docx-modal.theme-light .docx-mode-title {
          color: #0f172a;
        }
        .docx-mode-tag {
          font-size: 10px;
          font-weight: 600;
          padding: 2px 7px;
          border-radius: 6px;
          background: rgba(16, 185, 129, 0.15);
          color: #34d399;
          border: 1px solid rgba(16, 185, 129, 0.3);
        }
        .docx-mode-desc {
          font-size: 11.5px;
          line-height: 1.45;
          color: #94a3b8;
        }
        .docx-modal.theme-light .docx-mode-desc {
          color: #64748b;
        }
        .docx-model-picker-wrap {
          margin-top: 10px;
          padding-top: 10px;
          border-top: 1px dashed rgba(212, 175, 55, 0.25);
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .docx-model-picker-label {
          font-size: 11px;
          font-weight: 600;
          color: #fbbf24;
        }
        .docx-modal.theme-light .docx-model-picker-label {
          color: #b45309;
        }
        .docx-model-select {
          width: 100%;
          background: #1a1a20;
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 8px;
          color: #f1f1f1;
          font-size: 12px;
          padding: 8px 10px;
          outline: none;
          cursor: pointer;
        }
        .docx-modal.theme-light .docx-model-select {
          background: #ffffff;
          border-color: #cbd5e1;
          color: #0f172a;
        }
        .docx-standard-note {
          background: rgba(59, 130, 246, 0.08);
          border: 1px solid rgba(59, 130, 246, 0.25);
          border-radius: 10px;
          padding: 10px 12px;
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 11.5px;
          line-height: 1.45;
          color: #93c5fd;
        }
        .docx-modal.theme-light .docx-standard-note {
          background: #eff6ff;
          border-color: #bfdbfe;
          color: #1e40af;
        }
        .docx-standard-note svg {
          color: #3b82f6;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .docx-footer {
          padding: 14px 22px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 10px;
          background: rgba(0, 0, 0, 0.2);
        }
        .docx-modal.theme-light .docx-footer {
          border-top: 1px solid #e2e8f0;
          background: #f8fafc;
        }
        .docx-btn-cancel {
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #cbd5e1;
          border-radius: 8px;
          padding: 8px 16px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        .docx-modal.theme-light .docx-btn-cancel {
          border-color: #cbd5e1;
          color: #475569;
        }
        .docx-btn-cancel:hover {
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
        }
        .docx-modal.theme-light .docx-btn-cancel:hover {
          background: #e2e8f0;
          color: #0f172a;
        }
        .docx-btn-copy {
          background: rgba(59, 130, 246, 0.15);
          border: 1px solid rgba(59, 130, 246, 0.4);
          color: #60a5fa;
          border-radius: 8px;
          padding: 8px 16px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 7px;
          transition: all 0.2s;
        }
        .docx-modal.theme-light .docx-btn-copy {
          background: #eff6ff;
          border-color: #93c5fd;
          color: #2563eb;
        }
        .docx-btn-copy:hover {
          background: rgba(59, 130, 246, 0.25);
          transform: translateY(-1px);
        }
        .docx-modal.theme-light .docx-btn-copy:hover {
          background: #dbeafe;
        }
        .docx-btn-confirm {
          background: #f59e0b;
          border: 1px solid #f59e0b;
          color: #0f172a;
          border-radius: 8px;
          padding: 8px 18px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
        }
        .docx-btn-confirm:hover {
          background: #fbbf24;
          transform: translateY(-1px);
        }
        .docx-modal.theme-light .docx-student-icon { color: #1e3a8a; }
        .docx-modal.theme-light .docx-count-badge {
          background: #eff6ff;
          color: #1e3a8a;
          border-color: #bfdbfe;
        }
        .docx-modal.theme-light .docx-format-card.selected,
        .docx-modal.theme-light .docx-mode-card.selected {
          border-color: #1e3a8a;
          background: #eff6ff;
          box-shadow: 0 0 0 1px rgba(30, 58, 138, 0.12);
        }
        .docx-modal.theme-light .docx-mode-card.selected .docx-radio-indicator {
          border-color: #1e3a8a;
        }
        .docx-modal.theme-light .docx-radio-dot { background: #1e3a8a; }
        .docx-modal.theme-light .docx-model-picker-label { color: #1e3a8a; }
        .docx-modal.theme-light .docx-btn-confirm {
          background: #1e3a8a;
          border-color: #1e3a8a;
          color: #ffffff;
        }
        .docx-modal.theme-light .docx-btn-confirm:hover:not(:disabled) {
          background: #1e40af;
        }
        .docx-btn-confirm:disabled,
        .docx-btn-copy:disabled {
          opacity: 0.45;
          cursor: not-allowed;
          transform: none !important;
          box-shadow: none !important;
        }
        .docx-mode-tag.tag-token {
          background: rgba(59, 130, 246, 0.15);
          color: #60a5fa;
          border-color: rgba(59, 130, 246, 0.35);
        }
        .docx-modal.theme-light .docx-mode-tag.tag-token {
          background: #eff6ff;
          color: #1e40af;
          border-color: #bfdbfe;
        }
        .docx-mode-tag.tag-ai {
          background: rgba(245, 158, 11, 0.16);
          color: #fbbf24;
          border-color: rgba(245, 158, 11, 0.35);
        }
        .docx-modal.theme-light .docx-mode-tag.tag-ai {
          background: #fffbeb;
          color: #92400e;
          border-color: #fcd34d;
        }
        .docx-count-badge.is-empty {
          background: rgba(239, 68, 68, 0.14);
          color: #f87171;
          border-color: rgba(239, 68, 68, 0.35);
        }
        .docx-modal.theme-light .docx-count-badge.is-empty {
          background: #fef2f2;
          color: #dc2626;
          border-color: #fecaca;
        }

        /* \u2500\u2500\u2500 Forum Selector & Priority Picker \u2500\u2500\u2500 */
        .docx-picker-section {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .docx-picker-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          flex-wrap: wrap;
        }
        .docx-picker-actions {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .docx-mini-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #cbd5e1;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 9px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.16s ease;
        }
        .docx-mini-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }
        .docx-modal.theme-light .docx-mini-btn {
          background: #f8fafc;
          border-color: #cbd5e1;
          color: #334155;
        }
        .docx-modal.theme-light .docx-mini-btn:hover {
          background: #eff6ff;
          border-color: #93c5fd;
          color: #1e3a8a;
        }
        .docx-course-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .docx-course-chip {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px 9px;
          border-radius: 9999px;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.03);
          color: #94a3b8;
          transition: all 0.16s ease;
          max-width: 100%;
        }
        .docx-course-chip span.chip-name {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          max-width: 190px;
        }
        .docx-course-chip.active {
          background: rgba(245, 158, 11, 0.14);
          border-color: rgba(245, 158, 11, 0.45);
          color: #fbbf24;
        }
        .docx-course-chip.partial {
          border-style: dashed;
          border-color: rgba(245, 158, 11, 0.4);
          color: #e2e8f0;
        }
        .docx-modal.theme-light .docx-course-chip {
          background: #f8fafc;
          border-color: #cbd5e1;
          color: #64748b;
        }
        .docx-modal.theme-light .docx-course-chip.active {
          background: #eff6ff;
          border-color: #1e3a8a;
          color: #1e3a8a;
        }
        .docx-modal.theme-light .docx-course-chip.partial {
          border-style: dashed;
          border-color: #1e3a8a;
          color: #1e3a8a;
        }
        .docx-forum-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
          max-height: 176px;
          overflow-y: auto;
          padding-right: 4px;
        }
        .docx-forum-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 9px 11px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.025);
          transition: all 0.16s ease;
        }
        .docx-forum-row.is-checked {
          border-color: rgba(245, 158, 11, 0.38);
          background: rgba(245, 158, 11, 0.06);
        }
        .docx-forum-row.is-unchecked {
          opacity: 0.58;
        }
        .docx-modal.theme-light .docx-forum-row {
          background: #ffffff;
          border-color: #e2e8f0;
        }
        .docx-modal.theme-light .docx-forum-row.is-checked {
          background: #eff6ff;
          border-color: #93c5fd;
        }
        .docx-forum-left {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          flex: 1;
          cursor: pointer;
        }
        .docx-forum-check {
          width: 16px;
          height: 16px;
          accent-color: #f59e0b;
          cursor: pointer;
          flex-shrink: 0;
          border-radius: 4px;
        }
        .docx-modal.theme-light .docx-forum-check {
          accent-color: #1e3a8a;
        }
        .docx-forum-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
          flex: 1;
        }
        .docx-forum-course-name {
          font-size: 12px;
          font-weight: 700;
          color: #f1f5f9;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .docx-modal.theme-light .docx-forum-course-name {
          color: #0f172a;
        }
        .docx-forum-meta {
          font-size: 11px;
          color: #94a3b8;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .docx-modal.theme-light .docx-forum-meta {
          color: #64748b;
        }
        .docx-forum-right {
          display: flex;
          align-items: center;
          gap: 5px;
          flex-shrink: 0;
        }
        .docx-prio-badge {
          font-size: 10.5px;
          font-weight: 700;
          min-width: 24px;
          text-align: center;
          padding: 2px 6px;
          border-radius: 5px;
          background: rgba(245, 158, 11, 0.16);
          color: #fbbf24;
        }
        .docx-prio-badge.is-off {
          background: rgba(148, 163, 184, 0.12);
          color: #64748b;
        }
        .docx-modal.theme-light .docx-prio-badge {
          background: #dbeafe;
          color: #1e3a8a;
        }
        .docx-modal.theme-light .docx-prio-badge.is-off {
          background: #f1f5f9;
          color: #94a3b8;
        }
        .docx-order-btn {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          color: #cbd5e1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.14s ease;
        }
        .docx-order-btn:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.12);
          color: #ffffff;
        }
        .docx-order-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }
        .docx-modal.theme-light .docx-order-btn {
          background: #ffffff;
          border-color: #cbd5e1;
          color: #475569;
        }
        .docx-modal.theme-light .docx-order-btn:hover:not(:disabled) {
          background: #eff6ff;
          border-color: #1e3a8a;
          color: #1e3a8a;
        }
        .docx-picker-warning {
          font-size: 11px;
          color: #f87171;
          font-weight: 600;
          padding: 2px 2px 0;
          display: none;
        }
        .docx-modal.theme-light .docx-picker-warning {
          color: #dc2626;
        }
      </style>

      <div class="docx-modal ${isLight ? "theme-light" : ""}" id="mentari-docx-modal-card">
        <div class="docx-header" id="mentari-docx-modal-header">
          <div class="docx-header-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            <span>Rekap Tugas Forum Diskusi</span>
          </div>
          <button class="docx-close-btn" id="docx-btn-close" title="Tutup Modal">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div class="docx-body">
          <div class="docx-info-strip">
            <div class="docx-student-details">
              <svg class="docx-student-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <div>
                <div class="docx-student-name">${escapeHtml2(studentName || "Mahasiswa UNPAM")}</div>
                <div class="docx-student-nim">NIM: ${escapeHtml2(studentNim || "-")}</div>
              </div>
            </div>
            <div class="docx-count-badge" id="docx-selected-badge">${totalPending} / ${totalPending} Dipilih</div>
          </div>

          ${orderedEntries.length > 0 ? `
          <div class="docx-picker-section">
            <div class="docx-picker-head">
              <div class="docx-section-label">Pilih &amp; Prioritaskan Forum (${totalPending} Tersedia):</div>
              <div class="docx-picker-actions">
                <button type="button" class="docx-mini-btn" id="docx-btn-select-all">Pilih Semua</button>
                <button type="button" class="docx-mini-btn" id="docx-btn-clear-all">Kosongkan</button>
              </div>
            </div>
            <div class="docx-course-chips" id="docx-course-chips" style="display: none;"></div>
            <div class="docx-forum-list" id="docx-forum-list"></div>
            <div class="docx-picker-warning" id="docx-picker-warning">Pilih minimal 1 forum diskusi yang ingin direkap.</div>
          </div>
          ` : ""}

          <div class="docx-section-label">Pilih Format File:</div>
          <div class="docx-format-grid" id="docx-format-container">
            <div class="docx-format-card ${selectedFormat === "docx" ? "selected" : ""}" id="format-card-docx" data-format="docx">
              <div class="docx-format-header">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
                <span class="docx-format-title">Microsoft Word (.docx)</span>
              </div>
              <div class="docx-format-desc">
                Format resmi akademik: Times New Roman 12, margin 4-4-3-3, tabel terstruktur. Cocok untuk arsip formal / cetak fisik.
              </div>
            </div>

            <div class="docx-format-card ${selectedFormat === "md" ? "selected" : ""}" id="format-card-md" data-format="md">
              <div class="docx-format-header">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="12" y1="18" x2="12" y2="12"></line>
                  <line x1="9" y1="15" x2="15" y2="15"></line>
                </svg>
                <span class="docx-format-title">Markdown (.md)</span>
                <span class="docx-mode-tag tag-token">Hemat Token AI</span>
              </div>
              <div class="docx-format-desc">
                Format teks murni GFM: Pangkas 50%+ token input AI, tanpa XML overhead, siap disalin langsung ke ChatGPT / Claude / Gemini.
              </div>
            </div>
          </div>

          <div class="docx-section-label">Pilih Mode Pembuatan Dokumen:</div>
          <div class="docx-mode-cards">
            <!-- Mode Standar -->
            <div class="docx-mode-card ${selectedMode === "standard" ? "selected" : ""}" id="mode-card-standard">
              <div class="docx-radio-indicator">
                <div class="docx-radio-dot"></div>
              </div>
              <div class="docx-mode-info">
                <div class="docx-mode-title-row">
                  <span class="docx-mode-title">Mode Standar (Format Asli Dosen)</span>
                  <span class="docx-mode-tag">Rekomendasi &amp; Instan</span>
                </div>
                <div class="docx-mode-desc">
                  Mempertahankan 100% susunan struktur teks dosen di forum: heading bab, daftar instruksi, dan tabel rubrik penilaian dikonversi menjadi tabel resmi Word tanpa jeda.
                </div>
              </div>
            </div>

            <!-- Mode AI Gemini -->
            <div class="docx-mode-card ${selectedMode === "ai" ? "selected" : ""}" id="mode-card-ai">
              <div class="docx-radio-indicator">
                <div class="docx-radio-dot"></div>
              </div>
              <div class="docx-mode-info">
                <div class="docx-mode-title-row">
                  <span class="docx-mode-title">Mode Poles AI Gemini (Perjelas Tata Letak)</span>
                  <span class="docx-mode-tag tag-ai">AI Formatter</span>
                </div>
                <div class="docx-mode-desc">
                  AI Gemini merapikan kembali struktur heading (A, B, C), daftar pertanyaan bernomor, dan tabel jika penulisan dosen di forum berantakan. Zero Hallucination: 100% kata-kata asli dosen dipertahankan.
                </div>
                <div class="docx-model-picker-wrap" id="docx-model-picker-wrap" style="display: ${selectedMode === "ai" ? "flex" : "none"};">
                  <label class="docx-model-picker-label">Pilih Model Gemini:</label>
                  <select class="docx-model-select" id="docx-select-model">
                    ${ALL_MODELS.map((m) => `<option value="${m.id}" ${m.id === selectedModel ? "selected" : ""}>${m.name}</option>`).join("")}
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div class="docx-standard-note">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
            <div id="docx-standard-note-text">
              ${selectedFormat === "md" ? "Format Markdown (.md) menghasilkan teks semantik murni GFM (GitHub Flavored Markdown) yang langsung dipahami LLM dengan efisiensi token input optimal." : "Dokumen Word (.docx) dihasilkan dengan standar akademik: Times New Roman 12pt, margin A4 (4-4-3-3 cm), spasi 1.5, tabel terstruktur, dan lembar jawaban siap isi per tugas."}
            </div>
          </div>
        </div>

        <div class="docx-footer">
          <button class="docx-btn-cancel" id="docx-btn-cancel">Batal</button>
          <button class="docx-btn-copy" id="docx-btn-copy" style="display: ${selectedFormat === "md" ? "flex" : "none"};">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Salin Prompt AI (.md)</span>
          </button>
          <button class="docx-btn-confirm" id="docx-btn-confirm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            <span id="docx-btn-confirm-text">${selectedFormat === "md" ? "Unduh File (.md)" : "Unduh Dokumen (.docx)"}</span>
          </button>
        </div>
      </div>
    `;
      this.shadow.appendChild(overlay);
      const modalCard = overlay.querySelector("#mentari-docx-modal-card");
      const modalHeader = overlay.querySelector("#mentari-docx-modal-header");
      const btnClose = overlay.querySelector("#docx-btn-close");
      const btnCancel = overlay.querySelector("#docx-btn-cancel");
      const btnCopy = overlay.querySelector("#docx-btn-copy");
      const btnConfirm = overlay.querySelector("#docx-btn-confirm");
      const btnConfirmText = overlay.querySelector("#docx-btn-confirm-text");
      const noteText = overlay.querySelector("#docx-standard-note-text");
      const cardFormatDocx = overlay.querySelector("#format-card-docx");
      const cardFormatMd = overlay.querySelector("#format-card-md");
      const cardStandard = overlay.querySelector("#mode-card-standard");
      const cardAi = overlay.querySelector("#mode-card-ai");
      const pickerWrap = overlay.querySelector("#docx-model-picker-wrap");
      const selectModel = overlay.querySelector("#docx-select-model");
      const selectedBadgeEl = overlay.querySelector("#docx-selected-badge");
      const forumListEl = overlay.querySelector("#docx-forum-list");
      const courseChipsEl = overlay.querySelector("#docx-course-chips");
      const warningEl = overlay.querySelector("#docx-picker-warning");
      const btnSelectAll = overlay.querySelector("#docx-btn-select-all");
      const btnClearAll = overlay.querySelector("#docx-btn-clear-all");
      const getSelectedForums = () => orderedEntries.filter((e) => e.checked).map((e) => e.forum);
      const renderForumPicker = () => {
        if (!orderedEntries.length) return;
        const selectedCount = orderedEntries.filter((e) => e.checked).length;
        if (selectedBadgeEl) {
          selectedBadgeEl.textContent = `${selectedCount} / ${orderedEntries.length} Dipilih`;
          selectedBadgeEl.classList.toggle("is-empty", selectedCount === 0);
        }
        if (warningEl) {
          warningEl.style.display = selectedCount === 0 ? "block" : "none";
        }
        if (btnConfirm) btnConfirm.disabled = selectedCount === 0;
        if (btnCopy) btnCopy.disabled = selectedCount === 0;
        if (courseChipsEl) {
          const courseGroups = /* @__PURE__ */ new Map();
          orderedEntries.forEach((entry) => {
            const cKey = entry.forum.courseCode || entry.forum.courseTitle || "UNKNOWN";
            if (!courseGroups.has(cKey)) {
              courseGroups.set(cKey, {
                code: cKey,
                title: entry.forum.courseTitle || cKey,
                total: 0,
                checked: 0
              });
            }
            const grp = courseGroups.get(cKey);
            grp.total += 1;
            if (entry.checked) grp.checked += 1;
          });
          if (courseGroups.size > 1) {
            courseChipsEl.style.display = "flex";
            courseChipsEl.innerHTML = "";
            courseGroups.forEach((grp) => {
              const chipBtn = document.createElement("button");
              chipBtn.type = "button";
              const stateClass = grp.checked === grp.total ? "active" : grp.checked > 0 ? "partial" : "";
              chipBtn.className = `docx-course-chip ${stateClass}`;
              chipBtn.title = `Klik untuk mengaktifkan / menonaktifkan semua forum ${grp.title}`;
              chipBtn.innerHTML = `<span class="chip-name">${escapeHtml2(grp.title)}</span><span>(${grp.checked}/${grp.total})</span>`;
              chipBtn.addEventListener("click", () => {
                const nextState = grp.checked < grp.total;
                orderedEntries.forEach((entry) => {
                  const cKey = entry.forum.courseCode || entry.forum.courseTitle || "UNKNOWN";
                  if (cKey === grp.code) entry.checked = nextState;
                });
                renderForumPicker();
              });
              courseChipsEl.appendChild(chipBtn);
            });
          } else {
            courseChipsEl.style.display = "none";
          }
        }
        if (!forumListEl) return;
        forumListEl.innerHTML = "";
        let priorityCounter = 0;
        orderedEntries.forEach((entry, idx) => {
          if (entry.checked) priorityCounter += 1;
          const f = entry.forum;
          const meetingLabel = f.meetingNum !== null && f.meetingNum !== void 0 ? `Pertemuan ${f.meetingNum}` : f.sectionName || "Pertemuan";
          const topicsCount = Array.isArray(f.topics) && f.topics.length > 0 ? f.topics.length : 1;
          const row = document.createElement("div");
          row.className = `docx-forum-row ${entry.checked ? "is-checked" : "is-unchecked"}`;
          row.innerHTML = `
          <label class="docx-forum-left">
            <input type="checkbox" class="docx-forum-check" ${entry.checked ? "checked" : ""} aria-label="Pilih ${escapeHtml2(f.courseTitle)} ${escapeHtml2(meetingLabel)}">
            <div class="docx-forum-text">
              <div class="docx-forum-course-name" title="${escapeHtml2(f.courseTitle)}">${escapeHtml2(f.courseTitle || "Mata Kuliah")}</div>
              <div class="docx-forum-meta" title="${escapeHtml2(f.forumName)}">${escapeHtml2(meetingLabel)} &middot; ${escapeHtml2(f.forumName || "Forum Diskusi")} (${topicsCount} topik)</div>
            </div>
          </label>
          <div class="docx-forum-right">
            <span class="docx-prio-badge ${entry.checked ? "" : "is-off"}" title="${entry.checked ? "Urutan prioritas di dokumen" : "Tidak diikutsertakan"}">${entry.checked ? `#${priorityCounter}` : "\u2014"}</span>
            <button type="button" class="docx-order-btn" data-dir="up" title="Naikkan prioritas" aria-label="Naikkan prioritas" ${idx === 0 ? "disabled" : ""}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
            </button>
            <button type="button" class="docx-order-btn" data-dir="down" title="Turunkan prioritas" aria-label="Turunkan prioritas" ${idx === orderedEntries.length - 1 ? "disabled" : ""}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
          </div>
        `;
          const checkbox = row.querySelector(".docx-forum-check");
          checkbox.addEventListener("change", () => {
            entry.checked = checkbox.checked;
            renderForumPicker();
          });
          row.querySelector('[data-dir="up"]')?.addEventListener("click", (ev) => {
            ev.stopPropagation();
            if (idx <= 0) return;
            const tmp = orderedEntries[idx - 1];
            orderedEntries[idx - 1] = orderedEntries[idx];
            orderedEntries[idx] = tmp;
            renderForumPicker();
          });
          row.querySelector('[data-dir="down"]')?.addEventListener("click", (ev) => {
            ev.stopPropagation();
            if (idx >= orderedEntries.length - 1) return;
            const tmp = orderedEntries[idx + 1];
            orderedEntries[idx + 1] = orderedEntries[idx];
            orderedEntries[idx] = tmp;
            renderForumPicker();
          });
          forumListEl.appendChild(row);
        });
      };
      renderForumPicker();
      btnSelectAll?.addEventListener("click", () => {
        orderedEntries.forEach((e) => {
          e.checked = true;
        });
        renderForumPicker();
      });
      btnClearAll?.addEventListener("click", () => {
        orderedEntries.forEach((e) => {
          e.checked = false;
        });
        renderForumPicker();
      });
      this._makeElementDraggable(modalCard, modalHeader);
      const closeModal = () => {
        overlay.classList.add("closing");
        setTimeout(() => overlay.remove(), 210);
      };
      btnClose.addEventListener("click", closeModal);
      btnCancel.addEventListener("click", closeModal);
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal();
      });
      const updateFormatUI = (fmt) => {
        selectedFormat = fmt;
        if (fmt === "md") {
          cardFormatMd?.classList.add("selected");
          cardFormatDocx?.classList.remove("selected");
          if (btnCopy) btnCopy.style.display = "flex";
          if (btnConfirmText) btnConfirmText.textContent = "Unduh File (.md)";
          if (noteText) {
            noteText.textContent = "Format Markdown (.md) menghasilkan teks semantik murni GFM (GitHub Flavored Markdown) yang langsung dipahami LLM dengan efisiensi token input optimal.";
          }
        } else {
          cardFormatDocx?.classList.add("selected");
          cardFormatMd?.classList.remove("selected");
          if (btnCopy) btnCopy.style.display = "none";
          if (btnConfirmText) btnConfirmText.textContent = "Unduh Dokumen (.docx)";
          if (noteText) {
            noteText.textContent = "Dokumen Word (.docx) dihasilkan dengan standar akademik: Times New Roman 12pt, margin A4 (4-4-3-3 cm), spasi 1.5, tabel terstruktur, dan lembar jawaban siap isi per tugas.";
          }
        }
      };
      cardFormatDocx?.addEventListener("click", () => updateFormatUI("docx"));
      cardFormatMd?.addEventListener("click", () => updateFormatUI("md"));
      cardStandard.addEventListener("click", () => {
        selectedMode = "standard";
        cardStandard.classList.add("selected");
        cardAi.classList.remove("selected");
        pickerWrap.style.display = "none";
      });
      cardAi.addEventListener("click", (e) => {
        if (e.target === selectModel) return;
        selectedMode = "ai";
        cardAi.classList.add("selected");
        cardStandard.classList.remove("selected");
        pickerWrap.style.display = "flex";
      });
      if (selectModel) {
        selectModel.addEventListener("change", (e) => {
          selectedModel = e.target.value;
        });
      }
      btnCopy?.addEventListener("click", () => {
        const selectedForums = getSelectedForums();
        if (selectedForums.length === 0) return;
        const mode = selectedMode;
        const model = selectModel ? selectModel.value : selectedModel;
        closeModal();
        if (typeof onConfirm === "function") {
          onConfirm({ selectedForums, format: "md", mode, model, action: "copy" });
        }
      });
      btnConfirm.addEventListener("click", () => {
        const selectedForums = getSelectedForums();
        if (selectedForums.length === 0) return;
        const format = selectedFormat;
        const mode = selectedMode;
        const model = selectModel ? selectModel.value : selectedModel;
        closeModal();
        if (typeof onConfirm === "function") {
          onConfirm({ selectedForums, format, mode, model, action: "download" });
        }
      });
    }
    async _handleExportForumRecap(btn, icon, textEl) {
      if (this._isExportingDocx) return;
      const pendingForums = (this.activeForums || []).filter((f) => !f.completion && !f.answered).slice().sort((a, b) => {
        const courseCmp = (a.courseTitle || "").localeCompare(b.courseTitle || "", "id");
        if (courseCmp !== 0) return courseCmp;
        const mA = a.meetingNum !== null && a.meetingNum !== void 0 ? a.meetingNum : 999;
        const mB = b.meetingNum !== null && b.meetingNum !== void 0 ? b.meetingNum : 999;
        return mA - mB;
      });
      if (!pendingForums || pendingForums.length === 0) {
        Toast.info("Luar biasa! Tidak ada tugas forum diskusi yang pending (semua sudah selesai).");
        return;
      }
      await this._resolveStudentIdentity();
      const { docx_export_mode, gemini_model, forum_recap_format } = await Storage.get({
        docx_export_mode: "standard",
        gemini_model: DEFAULT_FREE_MODEL,
        forum_recap_format: "docx"
      });
      this._showDocxExportModal({
        pendingForums,
        pendingCount: pendingForums.length,
        studentName: this._studentName,
        studentNim: this._studentNim,
        initialFormat: forum_recap_format || "docx",
        initialMode: docx_export_mode || "standard",
        initialModel: gemini_model || DEFAULT_FREE_MODEL,
        onConfirm: async ({ selectedForums, format, mode, model, action }) => {
          const chosenForums = Array.isArray(selectedForums) && selectedForums.length > 0 ? selectedForums : pendingForums;
          await Storage.set({ docx_export_mode: mode, gemini_model: model, forum_recap_format: format });
          await this._executeExportForumRecap({
            pendingForums: chosenForums,
            preserveOrder: true,
            format,
            action,
            polishWithAi: mode === "ai",
            chosenModel: model,
            btn,
            icon,
            textEl
          });
        }
      });
    }
    async _executeExportForumRecap({ pendingForums, preserveOrder = false, format = "docx", action = "download", polishWithAi, chosenModel, btn, icon, textEl }) {
      if (this._isExportingDocx) return;
      this._isExportingDocx = true;
      const originalText = textEl ? textEl.textContent : "Rekap Tugas";
      if (btn) btn.disabled = true;
      if (textEl) textEl.textContent = "Menyiapkan...";
      if (icon) icon.classList.add("spin-animation");
      try {
        const formatLabel = format === "md" ? "Markdown (.md)" : "Word (.docx)";
        Toast.info(`Menyiapkan rekap untuk ${pendingForums.length} tugas forum diskusi (${formatLabel})...`);
        let fetchOpts = { headers: { "Accept": "application/json" }, credentials: "include" };
        try {
          fetchOpts = await UnpamAuth.getFetchOptions();
        } catch {
        }
        if (textEl) textEl.textContent = "Memuat Topik...";
        await Promise.allSettled(pendingForums.map(async (f) => {
          if (!f.topics || f.topics.length === 0) {
            try {
              const res = await fetch(`https://mentari.unpam.ac.id/api/forum/topic/${f.forumId}`, fetchOpts);
              if (res.ok) {
                const topicData = await res.json();
                f.forumContent = topicData.konten || topicData.deskripsi || f.forumContent || "";
                const topics = topicData.topics || topicData.data || (Array.isArray(topicData) ? topicData : []);
                f.topics = topics.map((t) => ({
                  id: t.id,
                  title: t.judul || t.title || t.name || "",
                  message: t.konten || t.deskripsi || t.pesan || t.message || t.content || t.body || ""
                }));
              }
            } catch {
            }
          } else if (!f.forumContent) {
            try {
              const res = await fetch(`https://mentari.unpam.ac.id/api/forum/topic/${f.forumId}`, fetchOpts);
              if (res.ok) {
                const topicData = await res.json();
                f.forumContent = topicData.konten || topicData.deskripsi || "";
              }
            } catch {
            }
          }
        }));
        const topicsNeedingContent = [];
        for (const f of pendingForums) {
          if (f.topics && f.topics.length > 0) {
            for (const top of f.topics) {
              if (!top.message || top.message.trim().length === 0) {
                topicsNeedingContent.push({ topic: top, forum: f });
              }
            }
          }
        }
        if (topicsNeedingContent.length > 0) {
          if (textEl) textEl.textContent = "Mengambil Soal...";
          await Promise.allSettled(topicsNeedingContent.map(async (item) => {
            const { topic: top, forum: f } = item;
            try {
              const content = await this._fetchTopicQuestionContent(top.id, fetchOpts);
              if (content) {
                top.message = content;
              } else if (f.forumContent) {
                top.message = f.forumContent;
              }
            } catch (err) {
              console.warn("[Mentari Recap] Gagal mengambil soal untuk topik:", top.id, err);
              if (f.forumContent) {
                top.message = f.forumContent;
              }
            }
          }));
        }
        if (polishWithAi) {
          const allPendingTopics = [];
          for (const f of pendingForums) {
            if (f.topics && f.topics.length > 0) {
              for (const top of f.topics) {
                if (top.message && top.message.trim().length > 15) {
                  allPendingTopics.push(top);
                }
              }
            } else if (f.forumContent && f.forumContent.trim().length > 15) {
              allPendingTopics.push({ message: f.forumContent, isForumContent: true, forum: f });
            }
          }
          const totalToPolish = allPendingTopics.length;
          if (totalToPolish > 0) {
            Toast.info(`Merapikan struktur soal dengan AI Gemini (${totalToPolish} tugas)...`);
            for (let i = 0; i < totalToPolish; i++) {
              const item = allPendingTopics[i];
              if (textEl) textEl.textContent = `Poles AI (${i + 1}/${totalToPolish})...`;
              const polished = await this._polishQuestionWithGemini(item.message, chosenModel);
              if (item.isForumContent) {
                item.forum.forumContent = polished;
              } else {
                item.message = polished;
              }
            }
          }
        }
        if (textEl) textEl.textContent = format === "md" ? "Menyusun .md..." : "Menyusun Docx...";
        const courseMap = /* @__PURE__ */ new Map();
        for (const forum of pendingForums) {
          const cKey = forum.courseCode || forum.courseTitle || "UNKNOWN";
          if (!courseMap.has(cKey)) {
            const matchingCourse = (this.courses || []).find(
              (c) => (c.kode_course || c.kode || c.course_code || c.id) === forum.courseCode
            );
            let lecturer = forum.courseLecturer || "";
            if (!lecturer && matchingCourse) {
              const raw = matchingCourse.nama_dosen || matchingCourse.dosen || matchingCourse.dosen_pengampu || matchingCourse.pengampu;
              if (typeof raw === "string") {
                lecturer = raw.trim();
              } else if (Array.isArray(raw) && raw.length > 0) {
                lecturer = raw.map((d) => typeof d === "string" ? d : d.nama || d.name || d.fullname || "").filter(Boolean).join(", ");
              } else if (raw && typeof raw === "object") {
                lecturer = (raw.nama || raw.name || raw.fullname || "").trim();
              }
            }
            courseMap.set(cKey, {
              courseCode: forum.courseCode,
              courseTitle: forum.courseTitle,
              lecturerName: lecturer || "",
              meetings: []
            });
          }
          const cData = courseMap.get(cKey);
          if (!cData.lecturerName && forum.courseLecturer) {
            cData.lecturerName = forum.courseLecturer;
          }
          const topics = forum.topics && forum.topics.length > 0 ? forum.topics : [{ title: "", message: forum.forumContent || "" }];
          for (const top of topics) {
            cData.meetings.push({
              meetingNum: forum.meetingNum,
              sectionName: forum.sectionName,
              forumName: forum.forumName,
              lecturerName: forum.courseLecturer || cData.lecturerName || "",
              topicTitle: top.title,
              rawMessage: top.message || forum.forumContent || ""
            });
          }
        }
        const coursesPayload = Array.from(courseMap.values()).map((c) => {
          if (!preserveOrder) {
            c.meetings.sort((a, b) => {
              const mA = a.meetingNum !== null ? a.meetingNum : 999;
              const mB = b.meetingNum !== null ? b.meetingNum : 999;
              return mA - mB;
            });
          }
          return c;
        });
        const dateString = DocxGenerator.getIndonesianDayAndDate(/* @__PURE__ */ new Date());
        const safeName = DocxGenerator.sanitizeFileName(this._studentName || "Mahasiswa");
        const safeNim = DocxGenerator.sanitizeFileName(this._studentNim || "NIM");
        if (format === "md") {
          const mdContent = MarkdownGenerator.generateForumRecap({
            studentName: this._studentName,
            studentNim: this._studentNim,
            dateString,
            courses: coursesPayload
          });
          if (action === "copy") {
            const copied = await MarkdownGenerator.copyToClipboard(mdContent);
            if (copied) {
              Toast.success("Prompt Rekap Tugas (.md) berhasil disalin ke clipboard! Siap dipaste ke AI.");
            } else {
              Toast.warning("Clipboard tidak dapat diakses langsung, mengunduh file .md sebagai gantinya...");
              const fileName = `Rekap Tugas_${dateString}_${safeName}_${safeNim}.md`;
              MarkdownGenerator.downloadFile(mdContent, fileName);
            }
          } else {
            const fileName = `Rekap Tugas_${dateString}_${safeName}_${safeNim}.md`;
            MarkdownGenerator.downloadFile(mdContent, fileName);
            Toast.success(`File Markdown (.md) berhasil diunduh: ${fileName}`);
          }
        } else {
          const fileName = `Rekap Tugas_${dateString}_${safeName}_${safeNim}.docx`;
          const docxBlob = await DocxGenerator.generateForumRecap({
            studentName: this._studentName,
            studentNim: this._studentNim,
            dateString,
            courses: coursesPayload
          });
          DocxGenerator.downloadFile(docxBlob, fileName);
          Toast.success(`Dokumen Word (.docx) berhasil dibuat dan diunduh: ${fileName}`);
        }
      } catch (err) {
        console.error("[Mentari] Gagal mengekspor rekap forum:", err);
        Toast.error("Gagal membuat rekap tugas: " + (err.message || "Terjadi kesalahan"));
      } finally {
        this._isExportingDocx = false;
        if (btn) btn.disabled = false;
        if (textEl) textEl.textContent = originalText;
        if (icon) icon.classList.remove("spin-animation");
      }
    }
    _renderForums(forumItems, coursesFallback = []) {
      const forumContainer = this.shadow?.getElementById("forum-list-container");
      if (!forumContainer) return;
      this._renderForumFilterPills(forumItems || []);
      this._renderForumControls();
      forumContainer.innerHTML = "";
      const allCourses = this.courses && this.courses.length > 0 ? this.courses : coursesFallback;
      if ((!allCourses || allCourses.length === 0) && (!forumItems || forumItems.length === 0)) {
        forumContainer.innerHTML = '<div class="empty-state">Tidak ada data forum atau mata kuliah aktif saat ini.</div>';
        this._visibleForumCourseCodes = [];
        this._updateForumToggleAllBtn();
        return;
      }
      const courseMap = /* @__PURE__ */ new Map();
      if (allCourses && allCourses.length > 0) {
        allCourses.forEach((c) => {
          const code = c.kode_course || c.kode || c.course_code || c.id;
          const title = c.nama_mata_kuliah || c.coursename || c.name || "Mata Kuliah";
          if (code && !courseMap.has(code)) {
            courseMap.set(code, { courseCode: code, courseTitle: title, items: [] });
          }
        });
      }
      if (forumItems && forumItems.length > 0) {
        forumItems.forEach((f) => {
          if (!courseMap.has(f.courseCode)) {
            courseMap.set(f.courseCode, {
              courseCode: f.courseCode,
              courseTitle: f.courseTitle || "Mata Kuliah",
              items: []
            });
          }
          courseMap.get(f.courseCode).items.push(f);
        });
      }
      for (const [code, cData] of courseMap.entries()) {
        cData.items.sort((a, b) => {
          const aNum = a.meetingNum || 0;
          const bNum = b.meetingNum || 0;
          if (aNum !== bNum) return aNum - bNum;
          return (a.sectionName || "").localeCompare(b.sectionName || "");
        });
      }
      const visibleCourseCodes = [];
      const q = (this.forumSearchQuery || "").toLowerCase();
      for (const [code, cData] of courseMap.entries()) {
        const allCourseItems = cData.items;
        const meta = this.courseForumsMeta[code] || {};
        const unavailableRanges = meta.unavailableRanges || [];
        let filteredCourseItems = allCourseItems;
        if (this.forumFilter === "pending") {
          filteredCourseItems = allCourseItems.filter((f) => !this._isForumDone(f));
          if (filteredCourseItems.length === 0) continue;
        } else if (this.forumFilter === "done") {
          filteredCourseItems = allCourseItems.filter((f) => this._isForumDone(f));
          if (filteredCourseItems.length === 0) continue;
        }
        if (q) {
          const titleMatches = cData.courseTitle.toLowerCase().includes(q) || code.toLowerCase().includes(q);
          const matchingItems = filteredCourseItems.filter((f) => {
            const fn = (f.forumName || "").toLowerCase();
            const sn = (f.sectionName || "").toLowerCase();
            return fn.includes(q) || sn.includes(q);
          });
          const matchingRanges = unavailableRanges.filter((r) => r.text.toLowerCase().includes(q));
          if (!titleMatches && matchingItems.length === 0 && matchingRanges.length === 0) {
            continue;
          }
          if (!titleMatches && matchingItems.length > 0) {
            filteredCourseItems = matchingItems;
          }
        }
        visibleCourseCodes.push(code);
      }
      this._visibleForumCourseCodes = visibleCourseCodes;
      if (visibleCourseCodes.length === 0) {
        this._updateForumToggleAllBtn();
        if (this.forumSearchQuery || this.forumFilter !== "all") {
          forumContainer.innerHTML = `
          <div class="empty-state">
            <p>Tidak ada forum yang cocok dengan pencarian atau filter yang dipilih.</p>
            <button class="btn-config" id="btn-reset-forum-filters" style="margin-top:12px;">Reset Filter & Pencarian</button>
          </div>
        `;
          forumContainer.querySelector("#btn-reset-forum-filters")?.addEventListener("click", () => {
            this.forumSearchQuery = "";
            this.forumFilter = "all";
            this.expandedForumCourses.clear();
            const input = this.shadow?.getElementById("forum-search-input");
            if (input) input.value = "";
            const clear = this.shadow?.getElementById("forum-search-clear");
            if (clear) clear.style.display = "none";
            this._renderForums(this.activeForums, this.courses);
          });
        } else {
          forumContainer.innerHTML = '<div class="empty-state">Tidak ada forum aktif saat ini.</div>';
        }
        return;
      }
      if (this.forumSearchQuery) {
        visibleCourseCodes.forEach((c) => this.expandedForumCourses.add(c));
      }
      for (const code of visibleCourseCodes) {
        const cData = courseMap.get(code);
        const allCourseItems = cData.items;
        const meta = this.courseForumsMeta[code] || {};
        const unavailableRanges = meta.unavailableRanges || [];
        let displayItems = allCourseItems;
        if (this.forumFilter === "pending") {
          displayItems = allCourseItems.filter((f) => !this._isForumDone(f));
        } else if (this.forumFilter === "done") {
          displayItems = allCourseItems.filter((f) => this._isForumDone(f));
        }
        if (q) {
          const titleMatches = cData.courseTitle.toLowerCase().includes(q) || code.toLowerCase().includes(q);
          if (!titleMatches) {
            displayItems = displayItems.filter((f) => {
              const fn = (f.forumName || "").toLowerCase();
              const sn = (f.sectionName || "").toLowerCase();
              return fn.includes(q) || sn.includes(q);
            });
          }
        }
        const pendingInCourse = allCourseItems.filter((f) => !this._isForumDone(f)).length;
        const isExpanded = this.expandedForumCourses.has(code);
        const card = document.createElement("div");
        card.className = "forum-course-card";
        card.dataset.course = code;
        const header = document.createElement("div");
        header.className = "forum-accordion-header";
        header.dataset.course = code;
        header.innerHTML = `
        <div class="forum-accordion-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
          </svg>
          <span title="${cData.courseTitle}">${cData.courseTitle}</span>
        </div>
        <div class="forum-accordion-meta">
          ${allCourseItems.length === 0 ? `<span class="badge" style="background:rgba(245,158,11,0.12); color:#fbbf24;">0 Forum Aktif</span>` : pendingInCourse > 0 ? `<span class="badge badge-pending">${pendingInCourse} Belum</span>` : `<span class="badge badge-done">Selesai Semua</span>`}
          <span class="badge" style="background:rgba(255,255,255,0.06); color:#aaa;">${allCourseItems.length} Forum</span>
          <svg class="forum-accordion-chevron ${isExpanded ? "open" : ""}" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      `;
        const content = document.createElement("div");
        content.className = `forum-accordion-content ${isExpanded ? "open" : ""}`;
        if (this.forumFilter === "all") {
          const pendingItems = displayItems.filter((f) => !this._isForumDone(f));
          const doneItems = displayItems.filter((f) => this._isForumDone(f));
          pendingItems.forEach((f) => {
            const itemDiv = document.createElement("div");
            itemDiv.className = "forum-item";
            itemDiv.innerHTML = `
            <div class="forum-item-info">
              <div class="forum-item-title">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                <span>${f.sectionName} &bull; ${f.forumName}</span>
                <span class="badge badge-pending">Belum Dijawab</span>
              </div>
              <div class="forum-item-meta">${f.courseTitle} &bull; ${f.sectionName}</div>
            </div>
            <a class="forum-btn-action" target="_self" href="https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(f.courseCode)}/forum/${f.forumId}">Buka Forum</a>
          `;
            content.appendChild(itemDiv);
          });
          if (doneItems.length > 0) {
            const doneMeetingNums = doneItems.map((f) => f.meetingNum).filter((n) => n !== null && n !== void 0).sort((a, b) => a - b);
            const doneRanges = this._computeRanges(doneMeetingNums);
            doneRanges.forEach((range) => {
              const compDiv = document.createElement("div");
              compDiv.className = "forum-completed-box";
              compDiv.innerHTML = `
              <div class="forum-completed-header">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span class="forum-completed-title">${range.text} Sudah Selesai</span>
              </div>
              <div class="forum-completed-reason">Diskusi dan tanggapan telah berhasil dikirimkan.</div>
            `;
              content.appendChild(compDiv);
            });
          }
        } else {
          displayItems.forEach((f) => {
            const isDone = this._isForumDone(f);
            const itemDiv = document.createElement("div");
            itemDiv.className = "forum-item";
            itemDiv.innerHTML = `
            <div class="forum-item-info">
              <div class="forum-item-title">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${isDone ? "#10b981" : "#f59e0b"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                <span>${f.sectionName} &bull; ${f.forumName}</span>
                ${isDone ? '<span class="badge badge-done">Sudah Dijawab</span>' : '<span class="badge badge-pending">Belum Dijawab</span>'}
              </div>
              <div class="forum-item-meta">${f.courseTitle} &bull; ${f.sectionName}</div>
            </div>
            <a class="forum-btn-action" target="_self" href="https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(f.courseCode)}/forum/${f.forumId}">Buka Forum</a>
          `;
            content.appendChild(itemDiv);
          });
        }
        if (this.forumFilter === "all" && unavailableRanges.length > 0) {
          unavailableRanges.forEach((range) => {
            const unDiv = document.createElement("div");
            unDiv.className = "forum-unavailable-box";
            unDiv.innerHTML = `
            <div class="forum-unavailable-header">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <span class="forum-unavailable-title">${range.text} Belum Tersedia</span>
            </div>
            <div class="forum-unavailable-reason">
              Alasan: ${range.reason}
            </div>
          `;
            content.appendChild(unDiv);
          });
        } else if (displayItems.length === 0 && unavailableRanges.length === 0) {
          content.innerHTML = `<div style="font-size:12px; color:#888; padding:8px 4px;">Tidak ada forum untuk mata kuliah ini.</div>`;
        }
        header.addEventListener("click", () => {
          this._userModifiedForumAccordion = true;
          const isCurrentlyOpen = content.classList.contains("open");
          forumContainer.querySelectorAll(".forum-course-card").forEach((otherCard) => {
            otherCard.querySelector(".forum-accordion-content")?.classList.remove("open");
            otherCard.querySelector(".forum-accordion-chevron")?.classList.remove("open");
          });
          this.expandedForumCourses.clear();
          if (!isCurrentlyOpen) {
            content.classList.add("open");
            header.querySelector(".forum-accordion-chevron")?.classList.add("open");
            this.expandedForumCourses.add(code);
          }
          this._updateForumToggleAllBtn();
        });
        card.appendChild(header);
        card.appendChild(content);
        forumContainer.appendChild(card);
      }
      this._updateForumToggleAllBtn();
    }
    // ─── Render: Evaluations ──────────────────────────────────────────────────────
    _renderEvalFilterPills(evals) {
      const filterBar = this.shadow?.getElementById("eval-filter-bar");
      if (!filterBar) return;
      const byCourse = {};
      evals.forEach((e) => {
        if (!byCourse[e.courseCode]) byCourse[e.courseCode] = [];
        byCourse[e.courseCode].push(e);
      });
      evals.forEach((e) => {
        e._resolvedStatus = this._resolveEvalStatus(e, byCourse[e.courseCode]);
      });
      const total = evals.length;
      const readyCount = evals.filter((e) => e._resolvedStatus?.status === "READY").length;
      const waitingPrereqCount = evals.filter((e) => ["WAITING_FORUM", "FORUM_NOT_OPEN", "WAITING_POSTTEST", "WAITING_PRETEST"].includes(e._resolvedStatus?.status)).length;
      const doneCount = evals.filter((e) => e.completion).length;
      filterBar.innerHTML = "";
      const pills = document.createElement("div");
      pills.className = "filter-pills";
      pills.innerHTML = `
      <button class="filter-pill ${this.evalFilter === "all" ? "active" : ""}" data-filter="all">
        Semua<span class="pill-count">${total}</span>
      </button>
      <button class="filter-pill ${this.evalFilter === "ready" ? "active" : ""}" data-filter="ready">
        Siap Dikerjakan<span class="pill-count">${readyCount}</span>
      </button>
      <button class="filter-pill ${this.evalFilter === "waiting_forum" || this.evalFilter === "waiting_prereq" ? "active" : ""}" data-filter="waiting_prereq">
        Tertahan Prasyarat<span class="pill-count">${waitingPrereqCount}</span>
      </button>
      <button class="filter-pill ${this.evalFilter === "done" ? "active" : ""}" data-filter="done">
        Sudah Selesai<span class="pill-count">${doneCount}</span>
      </button>
    `;
      pills.querySelectorAll(".filter-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          this.evalFilter = pill.dataset.filter;
          this._renderEvaluations(this.evaluations, false);
        });
      });
      filterBar.appendChild(pills);
    }
    _renderEvalSummary(evals) {
      const summaryBar = this.shadow?.getElementById("eval-summary-bar");
      if (!summaryBar) return;
      const byCourse = {};
      evals.forEach((e) => {
        if (!byCourse[e.courseCode]) byCourse[e.courseCode] = [];
        byCourse[e.courseCode].push(e);
      });
      evals.forEach((e) => {
        if (!e._resolvedStatus) {
          e._resolvedStatus = this._resolveEvalStatus(e, byCourse[e.courseCode]);
        }
      });
      const preTests = evals.filter((e) => e.type === "PRE_TEST");
      const postTests = evals.filter((e) => e.type === "POST_TEST");
      const kuesioners = evals.filter((e) => e.type === "KUESIONER");
      const preDone = preTests.filter((e) => e.completion).length;
      const postDone = postTests.filter((e) => e.completion).length;
      const kuesDone = kuesioners.filter((e) => e.completion).length;
      const readyTotal = evals.filter((e) => e._resolvedStatus?.status === "READY").length;
      const waitingTotal = evals.filter((e) => ["WAITING_FORUM", "FORUM_NOT_OPEN"].includes(e._resolvedStatus?.status)).length;
      summaryBar.innerHTML = `
      <div class="eval-summary">
        <div class="eval-stat">
          <div class="eval-stat-value" style="color:#10b981;">${readyTotal}</div>
          <div class="eval-stat-label">Siap Dikerjakan</div>
        </div>
        <div class="eval-stat">
          <div class="eval-stat-value" style="color:#f59e0b;">${waitingTotal}</div>
          <div class="eval-stat-label">Tertahan Forum</div>
        </div>
        <div class="eval-stat">
          <div class="eval-stat-value">${preDone}/${preTests.length}</div>
          <div class="eval-stat-label">Pre-Test</div>
        </div>
        <div class="eval-stat">
          <div class="eval-stat-value">${postDone}/${postTests.length}</div>
          <div class="eval-stat-label">Post-Test</div>
        </div>
        <div class="eval-stat">
          <div class="eval-stat-value">${kuesDone}/${kuesioners.length}</div>
          <div class="eval-stat-label">Kuesioner</div>
        </div>
      </div>
    `;
    }
    _renderEvalControls(evals) {
      const controlsBar = this.shadow?.getElementById("eval-controls-bar");
      if (!controlsBar) return;
      let controlsWrap = controlsBar.querySelector(".eval-controls");
      if (!controlsWrap) {
        controlsBar.innerHTML = `
        <div class="eval-controls">
          <div class="eval-search-wrap">
            <svg class="eval-search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="text" class="eval-search-input" id="eval-search-input" placeholder="Cari kuis, evaluasi, mata kuliah, pertemuan..." value="${this.evalSearchQuery}">
            <button class="eval-search-clear" id="eval-search-clear" title="Hapus pencarian">&times;</button>
          </div>
          <div class="eval-filter-actions">
            <select class="eval-type-select" id="eval-type-select">
              <option value="all">Semua Tipe</option>
              <option value="PRE_TEST">Pre-Test</option>
              <option value="POST_TEST">Post-Test</option>
              <option value="KUESIONER">Kuesioner</option>
            </select>
            <button class="eval-toggle-all-btn" id="eval-toggle-all-btn" title="Buka / Tutup Semua Accordion">
              <svg id="eval-toggle-all-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>
              </svg>
              <span id="eval-toggle-all-text">Buka Semua</span>
            </button>
            <button class="eval-toggle-all-btn" id="eval-refresh-status-btn" title="Periksa dan Sinkronkan Status dari Server UNPAM (Deteksi Kuis Berjalan / Belum Selesai)">
              <svg id="eval-refresh-status-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="23 4 23 10 17 10"></polyline>
                <polyline points="1 20 1 14 7 14"></polyline>
                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
              </svg>
              <span id="eval-refresh-status-text">Periksa Status</span>
            </button>
            <button class="eval-toggle-all-btn eval-autopilot-btn" id="eval-autopilot-btn" title="Auto-Pilot Kuis Batch (1 Tab Murni)">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
              </svg>
              <span>Auto-Pilot Kuis</span>
            </button>
          </div>
        </div>
      `;
        const searchInput = controlsBar.querySelector("#eval-search-input");
        const clearBtn = controlsBar.querySelector("#eval-search-clear");
        const typeSelect = controlsBar.querySelector("#eval-type-select");
        const toggleAllBtn = controlsBar.querySelector("#eval-toggle-all-btn");
        const refreshStatusBtn = controlsBar.querySelector("#eval-refresh-status-btn");
        const refreshIcon = controlsBar.querySelector("#eval-refresh-status-icon");
        const refreshText = controlsBar.querySelector("#eval-refresh-status-text");
        const autoPilotBtn = controlsBar.querySelector("#eval-autopilot-btn");
        if (this.evalSearchQuery) {
          clearBtn.style.display = "block";
        }
        searchInput.addEventListener("input", (e) => {
          this.evalSearchQuery = e.target.value.trim().toLowerCase();
          clearBtn.style.display = this.evalSearchQuery ? "block" : "none";
          this._renderEvaluations(this.evaluations, false);
        });
        clearBtn.addEventListener("click", () => {
          searchInput.value = "";
          this.evalSearchQuery = "";
          this.expandedCourses.clear();
          clearBtn.style.display = "none";
          searchInput.focus();
          this._renderEvaluations(this.evaluations, false);
        });
        typeSelect.value = this.evalTypeFilter;
        typeSelect.addEventListener("change", (e) => {
          this.evalTypeFilter = e.target.value;
          this._renderEvaluations(this.evaluations, false);
        });
        toggleAllBtn.addEventListener("click", () => {
          this._handleToggleAllCourses();
        });
        if (refreshStatusBtn) {
          refreshStatusBtn.addEventListener("click", async () => {
            if (this._isRefreshingStatus) return;
            this._isRefreshingStatus = true;
            refreshStatusBtn.disabled = true;
            if (refreshIcon) refreshIcon.classList.add("spin-animation");
            if (refreshText) refreshText.textContent = "Memeriksa...";
            Toast.info("Memeriksa status kuis terbaru langsung dari server UNPAM...");
            try {
              this._currentFetchPromise = null;
              await this._loadCoursesAndForums();
              Toast.success("Status kuis & evaluasi berhasil disinkronkan dengan server UNPAM!");
            } catch (err) {
              console.error("[Mentari] Gagal sinkronisasi status:", err);
              Toast.error("Gagal memperbarui status dari server. Silakan coba lagi.");
            } finally {
              this._isRefreshingStatus = false;
              refreshStatusBtn.disabled = false;
              if (refreshIcon) refreshIcon.classList.remove("spin-animation");
              if (refreshText) refreshText.textContent = "Periksa Status";
            }
          });
        }
        if (autoPilotBtn) {
          autoPilotBtn.addEventListener("click", () => {
            this._openAutoPilotModal();
          });
        }
      }
      this._updateToggleAllBtn();
    }
    _handleToggleAllCourses() {
      if (!this._visibleCourseCodes || this._visibleCourseCodes.length === 0) return;
      const allExpanded = this._visibleCourseCodes.every((code) => this.expandedCourses.has(code));
      if (allExpanded) {
        this._visibleCourseCodes.forEach((code) => this.expandedCourses.delete(code));
      } else {
        this._visibleCourseCodes.forEach((code) => this.expandedCourses.add(code));
      }
      this._userModifiedAccordion = true;
      this._renderEvaluations(this.evaluations, false);
    }
    _updateToggleAllBtn() {
      const toggleBtn = this.shadow?.getElementById("eval-toggle-all-btn");
      const toggleText = this.shadow?.getElementById("eval-toggle-all-text");
      const toggleIcon = this.shadow?.getElementById("eval-toggle-all-icon");
      if (!toggleBtn || !toggleText || !this._visibleCourseCodes) return;
      const hasCourses = this._visibleCourseCodes.length > 0;
      const allExpanded = hasCourses && this._visibleCourseCodes.every((code) => this.expandedCourses.has(code));
      toggleText.textContent = allExpanded ? "Tutup Semua" : "Buka Semua";
      if (toggleIcon) {
        toggleIcon.innerHTML = allExpanded ? '<path d="M17 11l-5-5-5 5M17 18l-5-5-5 5"/>' : '<path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>';
      }
    }
    async _openAutoPilotModal() {
      if (!this.evaluations || this.evaluations.length === 0) {
        Toast.warning("Belum ada data kuis & evaluasi. Silakan refresh tab terlebih dahulu.");
        return;
      }
      const validModelIds = ALL_MODELS.map((m) => m.id);
      const { gemini_model, gemini_thinking_level } = await Storage.get({
        gemini_model: DEFAULT_FREE_MODEL,
        gemini_thinking_level: null
      });
      const currentModel = gemini_model && validModelIds.includes(gemini_model) ? gemini_model : DEFAULT_FREE_MODEL;
      const currentThinking = resolveThinkingLevelForModel(currentModel, gemini_thinking_level);
      const storeKues = await Storage.get("mentari_kuesioner_preference");
      let selectedKuesPref = storeKues?.mentari_kuesioner_preference === "tidak" ? "tidak" : "iya";
      const activeSession = await AutoPilotState.get();
      const hasActiveSession = Boolean(activeSession && activeSession.active && Array.isArray(activeSession.queue) && activeSession.currentIndex < activeSession.queue.length);
      const existing = this.shadow.getElementById("mentari-autopilot-modal-overlay");
      if (existing) existing.remove();
      const storeComp = await Storage.get("mentari_completed_quiz_ids");
      const completedQuizIds = Array.isArray(storeComp?.mentari_completed_quiz_ids) ? storeComp.mentari_completed_quiz_ids : [];
      const pendingEvals = this.evaluations.filter((e) => !e.completion && !e.locked && (e.type === "PRE_TEST" || e.type === "POST_TEST" || e.type === "KUESIONER"));
      const coursesWithPending = [];
      const courseMap = {};
      pendingEvals.forEach((e) => {
        if (!courseMap[e.courseCode]) {
          courseMap[e.courseCode] = {
            code: e.courseCode,
            title: e.courseTitle,
            count: 0
          };
          coursesWithPending.push(courseMap[e.courseCode]);
        }
        courseMap[e.courseCode].count++;
      });
      let selectedMode = "all";
      const overlay = document.createElement("div");
      overlay.id = "mentari-autopilot-modal-overlay";
      overlay.className = `ap-overlay ${this.currentTheme === "light" ? "theme-light" : ""}`;
      overlay.innerHTML = `
      <style>
        .ap-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.14);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 2147483645;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          animation: apBlurIn 0.24s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          transition: opacity 0.2s ease, backdrop-filter 0.22s ease, -webkit-backdrop-filter 0.22s ease;
        }
        .ap-overlay.theme-light {
          background: rgba(255, 255, 255, 0.08);
        }
        .ap-overlay.closing {
          opacity: 0;
          backdrop-filter: blur(0px);
          -webkit-backdrop-filter: blur(0px);
        }
        @keyframes apBlurIn {
          from { opacity: 0; backdrop-filter: blur(0px); -webkit-backdrop-filter: blur(0px); }
          to { opacity: 1; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
        }
        @keyframes apCardIn {
          from { opacity: 0; transform: translateY(10px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .ap-modal *::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .ap-modal *::-webkit-scrollbar-track {
          background: transparent;
        }
        .ap-modal *::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.18);
          border-radius: 4px;
        }
        .ap-modal *::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.32);
        }
        .ap-modal *::-webkit-scrollbar-button {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
        .ap-modal * {
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.18) transparent;
        }
        .ap-modal {
          width: 650px;
          max-width: 94vw;
          max-height: 90vh;
          background: #141519;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 14px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          color: #f1f5f9;
          position: relative;
          animation: apCardIn 0.26s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          transition: opacity 0.18s ease, transform 0.2s ease;
        }
        .ap-overlay.closing .ap-modal {
          opacity: 0;
          transform: translateY(8px) scale(0.97);
        }
        .ap-header {
          padding: 16px 22px;
          background: #18191e;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: grab;
          user-select: none;
        }
        .ap-header:active {
          cursor: grabbing;
        }
        .ap-header-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 15px;
          font-weight: 700;
          color: #f8fafc;
        }
        .ap-header-title svg {
          color: #f59e0b;
        }
        .ap-close-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 8px;
          color: #999;
          cursor: pointer;
          padding: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .ap-close-btn:hover {
          background: rgba(255, 255, 255, 0.12);
          color: #fff;
          border-color: rgba(255, 255, 255, 0.2);
        }
        .ap-content {
          padding: 20px 24px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .ap-banner {
          background: rgba(212, 175, 55, 0.07);
          border: 1px solid rgba(212, 175, 55, 0.28);
          border-radius: 12px;
          padding: 12px 16px;
          display: flex;
          gap: 12px;
          align-items: flex-start;
        }
        .ap-banner-icon {
          color: #fbbf24;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .ap-banner-text {
          font-size: 12px;
          line-height: 1.55;
          color: #d1d5db;
        }
        .ap-banner-text b {
          color: #fbbf24;
        }
        .ap-active-banner {
          background: rgba(245, 158, 11, 0.12);
          border: 1px solid rgba(245, 158, 11, 0.45);
          border-radius: 12px;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          box-shadow: 0 4px 16px rgba(245, 158, 11, 0.15);
        }
        .ap-active-left {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }
        .ap-active-icon {
          color: #fbbf24;
          flex-shrink: 0;
        }
        .ap-active-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }
        .ap-active-title {
          font-size: 12px;
          font-weight: 700;
          color: #fbbf24;
        }
        .ap-active-desc {
          font-size: 11px;
          color: #d1d5db;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 270px;
        }
        .ap-active-actions {
          display: flex;
          gap: 8px;
          flex-shrink: 0;
        }
        .ap-btn-resume {
          background: #fbbf24;
          color: #111;
          border: none;
          border-radius: 7px;
          padding: 6px 12px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.15s;
        }
        .ap-btn-resume:hover {
          background: #f59e0b;
        }
        .ap-btn-reset-session {
          background: rgba(239, 68, 68, 0.15);
          color: #f87171;
          border: 1px solid rgba(239, 68, 68, 0.35);
          border-radius: 7px;
          padding: 6px 12px;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s;
        }
        .ap-btn-reset-session:hover {
          background: rgba(239, 68, 68, 0.3);
          color: #ef4444;
        }
        .ap-field-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .ap-label {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          color: #9ca3af;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .ap-label-hint {
          color: #fbbf24;
          font-size: 10px;
          font-weight: 600;
          text-transform: none;
          letter-spacing: 0;
        }
        .ap-label-hint.success {
          color: #34d399;
        }
        .ap-queue-header .ap-label {
          color: #e2e8f0;
          margin: 0;
        }
        .ap-model-grid {
          display: grid;
          grid-template-columns: 1.35fr 1fr;
          gap: 10px;
        }
        @media (max-width: 560px) {
          .ap-model-grid {
            grid-template-columns: 1fr;
          }
        }
        .ap-modal.theme-light .ap-label-hint {
          color: #b45309;
        }
        .ap-modal.theme-light .ap-label-hint.success {
          color: #047857;
        }
        .ap-modal.theme-light .ap-queue-header .ap-label {
          color: #1e293b;
        }
        .ap-modal.theme-light .ap-queue-count-badge {
          color: #1e3a8a;
          background: #eff6ff;
          border-color: #bfdbfe;
        }
        .ap-modal.theme-light .ap-row-num {
          color: #475569;
        }
        .ap-modal.theme-light .ap-row-status {
          color: #047857;
          background: #ecfdf5;
        }
        .ap-modal.theme-light .ap-type-tag.pre {
          background: #eff6ff;
          color: #1e3a8a;
          border-color: #bfdbfe;
        }
        .ap-modal.theme-light .ap-type-tag.post {
          background: #ecfdf5;
          color: #047857;
          border-color: #a7f3d0;
        }
        .ap-modal.theme-light .ap-type-tag.kues {
          background: #fef3c7;
          color: #92400e;
          border-color: #fde68a;
        }
        .ap-modal.theme-light .ap-skipped-box {
          background: #fef2f2;
          border-color: #fecaca;
          color: #b91c1c;
        }
        .ap-select {
          width: 100%;
          background: #1b1b20;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          color: #f3f4f6;
          padding: 10px 14px;
          font-size: 13px;
          outline: none;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.3);
        }
        .ap-select:focus {
          border-color: #d4af37;
          box-shadow: 0 0 0 2px rgba(212, 175, 55, 0.2);
        }
        .ap-select option {
          background: #18181c;
          color: #fff;
          padding: 8px;
        }
        .ap-mode-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(105px, 1fr));
          gap: 8px;
        }
        .ap-mode-card,
        .ap-pref-card {
          background: #18181d;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 11px;
          padding: 10px 8px;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 4px;
          transition: all 0.2s;
          user-select: none;
        }
        .ap-mode-card:hover,
        .ap-pref-card:hover {
          border-color: rgba(212, 175, 55, 0.3);
          background: rgba(255, 255, 255, 0.03);
        }
        .ap-mode-card.active,
        .ap-pref-card.active {
          background: rgba(212, 175, 55, 0.1);
          border-color: #fbbf24;
          box-shadow: 0 0 14px rgba(212, 175, 55, 0.15);
        }
        .ap-mode-title {
          font-size: 12px;
          font-weight: 700;
          color: #f3f4f6;
          display: flex;
          align-items: center;
          gap: 5px;
        }
        .ap-mode-card.active .ap-mode-title,
        .ap-pref-card.active .ap-mode-title {
          color: #fbbf24;
        }
        .ap-mode-sub {
          font-size: 10px;
          color: #888;
          line-height: 1.3;
        }
        .ap-cooldown-wrap {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .ap-slider-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .ap-slider {
          flex: 1;
          height: 6px;
          -webkit-appearance: none;
          appearance: none;
          background: rgba(255, 255, 255, 0.12);
          border-radius: 3px;
          outline: none;
          cursor: pointer;
        }
        .ap-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #fbbf24;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(251, 191, 36, 0.6), 0 0 2px rgba(251, 191, 36, 0.9);
          transition: transform 0.15s ease;
        }
        .ap-slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }
        .ap-slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #fbbf24;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 10px rgba(251, 191, 36, 0.6), 0 0 2px rgba(251, 191, 36, 0.9);
          transition: transform 0.15s ease;
        }
        .ap-slider::-moz-range-thumb:hover {
          transform: scale(1.2);
        }
        .ap-cooldown-badge {
          font-size: 12px;
          font-weight: 700;
          color: #111;
          background: #fbbf24;
          padding: 3px 9px;
          border-radius: 6px;
          white-space: nowrap;
          font-family: monospace;
        }
        .ap-presets {
          display: flex;
          gap: 6px;
        }
        .ap-preset-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 6px;
          color: #aaa;
          font-size: 11px;
          padding: 4px 9px;
          cursor: pointer;
          transition: all 0.15s;
        }
        .ap-preset-btn:hover {
          background: rgba(255, 255, 255, 0.12);
          color: #fff;
        }
        .ap-preset-btn.active {
          background: rgba(212, 175, 55, 0.18);
          border-color: rgba(212, 175, 55, 0.45);
          color: #fbbf24;
        }
        .ap-queue-card {
          background: #17171c;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .ap-queue-header {
          padding: 10px 14px;
          background: rgba(255, 255, 255, 0.02);
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .ap-queue-count-badge {
          font-size: 11px;
          font-weight: 700;
          color: #38bdf8;
          background: rgba(56, 189, 248, 0.12);
          border: 1px solid rgba(56, 189, 248, 0.25);
          padding: 2px 8px;
          border-radius: 6px;
        }
        .ap-queue-list {
          max-height: 190px;
          overflow-y: auto;
          padding: 6px 8px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .ap-queue-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 10px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.04);
          transition: background 0.15s;
        }
        .ap-queue-row:hover {
          background: rgba(255, 255, 255, 0.05);
        }
        .ap-row-left {
          display: flex;
          align-items: center;
          gap: 8px;
          min-width: 0;
        }
        .ap-row-num {
          font-family: monospace;
          font-size: 11px;
          color: #777;
          width: 18px;
          flex-shrink: 0;
        }
        .ap-type-tag {
          font-size: 10px;
          font-weight: 700;
          padding: 2px 7px;
          border-radius: 5px;
          text-transform: uppercase;
          letter-spacing: 0.3px;
          flex-shrink: 0;
        }
        .ap-type-tag.pre {
          background: rgba(59, 130, 246, 0.15);
          color: #60a5fa;
          border: 1px solid rgba(59, 130, 246, 0.25);
        }
        .ap-type-tag.post {
          background: rgba(16, 185, 129, 0.15);
          color: #34d399;
          border: 1px solid rgba(16, 185, 129, 0.25);
        }
        .ap-type-tag.kues {
          background: rgba(168, 85, 247, 0.15);
          color: #c084fc;
          border: 1px solid rgba(168, 85, 247, 0.25);
        }
        .ap-row-title {
          font-size: 12px;
          color: #e5e7eb;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 330px;
        }
        .ap-row-status {
          font-size: 10px;
          color: #10b981;
          font-weight: 600;
          background: rgba(16, 185, 129, 0.08);
          padding: 2px 6px;
          border-radius: 4px;
          flex-shrink: 0;
        }
        .ap-skipped-box {
          margin-top: 6px;
          padding: 10px 12px;
          background: rgba(239, 68, 68, 0.07);
          border: 1px solid rgba(239, 68, 68, 0.25);
          border-radius: 8px;
          font-size: 11px;
          color: #fca5a5;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .ap-skipped-header {
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 6px;
          color: #f87171;
        }
        .ap-skipped-list {
          max-height: 80px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 3px;
          padding-left: 16px;
        }
        .ap-footer {
          padding: 16px 24px;
          background: rgba(0, 0, 0, 0.35);
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 12px;
        }
        .ap-btn-cancel {
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #bbb;
          padding: 10px 18px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        .ap-btn-cancel:hover {
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
          border-color: rgba(255, 255, 255, 0.25);
        }
        .ap-btn-start {
          background: linear-gradient(135deg, #d4af37 0%, #f59e0b 100%);
          color: #111;
          border: none;
          padding: 10px 22px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s;
          box-shadow: 0 4px 16px rgba(245, 158, 11, 0.35);
        }
        .ap-btn-start:hover {
          background: linear-gradient(135deg, #e6be40 0%, #fbbf24 100%);
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(245, 158, 11, 0.5);
        }
        .ap-btn-start:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        /* \u2500\u2500\u2500 Auto-Pilot Modal Light Theme Overrides \u2500\u2500\u2500 */
        .ap-modal.theme-light {
          background: #ffffff;
          color: #0f172a;
          border-color: #e2e8f0;
          box-shadow: 0 24px 56px rgba(15, 23, 42, 0.16);
        }
        .ap-modal.theme-light *::-webkit-scrollbar-thumb {
          background: #cbd5e1;
        }
        .ap-modal.theme-light *::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        .ap-modal.theme-light * {
          scrollbar-color: #cbd5e1 transparent;
        }
        .ap-modal.theme-light .ap-header {
          background: #f8fafc;
          border-bottom-color: #e2e8f0;
        }
        .ap-modal.theme-light .ap-header-title {
          color: #0f172a;
        }
        .ap-modal.theme-light .ap-header-title svg {
          color: #1e3a8a;
        }
        .ap-modal.theme-light .ap-close-btn {
          color: #64748b;
          background: #f1f5f9;
          border-color: #cbd5e1;
        }
        .ap-modal.theme-light .ap-close-btn:hover {
          color: #0f172a;
          background: #e2e8f0;
        }
        .ap-modal.theme-light .ap-banner {
          background: #eff6ff;
          border-color: #bfdbfe;
        }
        .ap-modal.theme-light .ap-banner-icon { color: #1e3a8a; }
        .ap-modal.theme-light .ap-banner-text {
          color: #334155;
        }
        .ap-modal.theme-light .ap-banner-text b {
          color: #1e3a8a;
        }
        .ap-modal.theme-light .ap-label {
          color: #475569;
        }
        .ap-modal.theme-light .ap-select {
          background: #ffffff;
          border-color: #cbd5e1;
          color: #0f172a;
        }
        .ap-modal.theme-light .ap-select option {
          background: #ffffff;
          color: #0f172a;
        }
        .ap-modal.theme-light .ap-mode-card,
        .ap-modal.theme-light .ap-pref-card {
          background: #f8fafc;
          border-color: #e2e8f0;
        }
        .ap-modal.theme-light .ap-mode-card:hover,
        .ap-modal.theme-light .ap-pref-card:hover {
          border-color: #93c5fd;
          background: #ffffff;
        }
        .ap-modal.theme-light .ap-mode-card.active,
        .ap-modal.theme-light .ap-pref-card.active {
          background: #eff6ff;
          border-color: #1e3a8a;
          box-shadow: 0 0 0 1px rgba(30, 58, 138, 0.12);
        }
        .ap-modal.theme-light .ap-mode-title {
          color: #0f172a;
        }
        .ap-modal.theme-light .ap-mode-card.active .ap-mode-title,
        .ap-modal.theme-light .ap-pref-card.active .ap-mode-title {
          color: #1e3a8a;
        }
        .ap-modal.theme-light .ap-mode-sub {
          color: #64748b;
        }
        .ap-modal.theme-light .ap-slider {
          background: #cbd5e1;
        }
        .ap-modal.theme-light .ap-slider::-webkit-slider-thumb {
          background: #1e3a8a;
          box-shadow: 0 0 8px rgba(30, 58, 138, 0.3);
        }
        .ap-modal.theme-light .ap-slider::-moz-range-thumb {
          background: #1e3a8a;
          box-shadow: 0 0 8px rgba(30, 58, 138, 0.3);
        }
        .ap-modal.theme-light .ap-cooldown-badge {
          background: #1e3a8a;
          color: #ffffff;
        }
        .ap-modal.theme-light .ap-preset-btn {
          background: #f1f5f9;
          border-color: #cbd5e1;
          color: #475569;
        }
        .ap-modal.theme-light .ap-preset-btn:hover {
          background: #e2e8f0;
          color: #0f172a;
        }
        .ap-modal.theme-light .ap-preset-btn.active {
          background: #eff6ff;
          border-color: #1e3a8a;
          color: #1e3a8a;
        }
        .ap-modal.theme-light .ap-queue-card {
          background: #f8fafc;
          border-color: #e2e8f0;
        }
        .ap-modal.theme-light .ap-queue-header {
          background: #ffffff;
          border-bottom-color: #e2e8f0;
        }
        .ap-modal.theme-light .ap-queue-row {
          background: #ffffff;
          border-color: #e2e8f0;
        }
        .ap-modal.theme-light .ap-row-title {
          color: #0f172a;
        }
        .ap-modal.theme-light .ap-footer {
          background: #f8fafc;
          border-top-color: #e2e8f0;
        }
        .ap-modal.theme-light .ap-active-banner {
          background: #eff6ff;
          border-color: #93c5fd;
        }
        .ap-modal.theme-light .ap-active-icon { color: #1e3a8a; }
        .ap-modal.theme-light .ap-active-title {
          color: #1e3a8a;
        }
        .ap-modal.theme-light .ap-active-desc {
          color: #475569;
        }
        .ap-modal.theme-light .ap-btn-resume {
          background: #1e3a8a;
          color: #ffffff;
        }
        .ap-modal.theme-light .ap-btn-resume:hover {
          background: #1e40af;
        }
        .ap-modal.theme-light .ap-btn-reset-session {
          background: #fef2f2;
          color: #dc2626;
          border-color: #fecaca;
        }
        .ap-modal.theme-light .ap-btn-reset-session:hover {
          background: #fee2e2;
          color: #b91c1c;
        }
        .ap-modal.theme-light .ap-btn-cancel {
          border-color: #cbd5e1;
          color: #475569;
        }
        .ap-modal.theme-light .ap-btn-cancel:hover {
          background: #e2e8f0;
          color: #0f172a;
        }
        .ap-modal.theme-light .ap-btn-start {
          background: #1e3a8a;
          color: #ffffff;
          box-shadow: 0 4px 14px rgba(30, 58, 138, 0.25);
        }
        .ap-modal.theme-light .ap-btn-start:hover {
          background: #1e40af;
          box-shadow: 0 6px 18px rgba(30, 58, 138, 0.35);
        }
      </style>

      <div class="ap-modal ${this.currentTheme === "light" ? "theme-light" : ""}">
        <div class="ap-header">
          <div class="ap-header-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
            Auto-Pilot Kuis & Evaluasi
          </div>
          <button class="ap-close-btn" id="btn-close-ap-modal" aria-label="Tutup">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div class="ap-content">
          ${hasActiveSession ? `
          <div class="ap-active-banner" id="ap-active-session-box">
            <div class="ap-active-left">
              <svg class="ap-active-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polygon points="10 8 16 12 10 16 10 8"></polygon>
              </svg>
              <div class="ap-active-info">
                <div class="ap-active-title">Sesi Auto-Pilot Aktif / Terjeda (${activeSession.currentIndex + 1}/${activeSession.queue.length})</div>
                <div class="ap-active-desc" title="${activeSession.queue[activeSession.currentIndex]?.courseTitle || ""} - ${activeSession.queue[activeSession.currentIndex]?.sectionName || ""}">
                  ${activeSession.queue[activeSession.currentIndex]?.sectionName || ""}: ${activeSession.queue[activeSession.currentIndex]?.courseTitle || ""} (${activeSession.queue[activeSession.currentIndex]?.type || ""})
                </div>
              </div>
            </div>
            <div class="ap-active-actions">
              <button class="ap-btn-resume" id="btn-resume-session" type="button" title="Lanjutkan pengerjaan sesi ini">Lanjutkan</button>
              <button class="ap-btn-reset-session" id="btn-reset-session" type="button" title="Hapus sesi ini dan mulai antrean baru">Hentikan & Reset</button>
            </div>
          </div>
          ` : ""}

          <div class="ap-banner">
            <svg class="ap-banner-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
            <div class="ap-banner-text">
              Otomatisasi pengerjaan kuis & evaluasi perkuliahan secara berurutan dan aman. Sesuai aturan akademik, <b>Post-Test otomatis dilewati jika Forum Diskusi & Pre-Test pertemuan terkait belum selesai</b>.
            </div>
          </div>

          <div class="ap-field-group">
            <label class="ap-label">Lingkup Mata Kuliah</label>
            <select id="ap-course-select" class="ap-select">
              <option value="all">Semua Mata Kuliah (${pendingEvals.length} Belum Selesai)</option>
              ${coursesWithPending.map((c) => `<option value="${c.code}">${c.title} (${c.count} Item)</option>`).join("")}
            </select>
          </div>

          <div class="ap-field-group">
            <label class="ap-label">Pilih Mode Pengerjaan</label>
            <div class="ap-mode-grid" id="ap-mode-container">
              <div class="ap-mode-card active" data-mode="all">
                <div class="ap-mode-title">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                  Semua Lengkap
                </div>
                <div class="ap-mode-sub">Pre, Post, Kuesioner</div>
              </div>
              <div class="ap-mode-card" data-mode="both">
                <div class="ap-mode-title">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                  Kuis Saja
                </div>
                <div class="ap-mode-sub">Pre-Test lalu Post-Test</div>
              </div>
              <div class="ap-mode-card" data-mode="pre">
                <div class="ap-mode-title">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
                  Pre-Test
                </div>
                <div class="ap-mode-sub">Hanya Pre-Test</div>
              </div>
              <div class="ap-mode-card" data-mode="post">
                <div class="ap-mode-title">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  Post-Test
                </div>
                <div class="ap-mode-sub">Wajib Forum & Pre tuntas</div>
              </div>
              <div class="ap-mode-card" data-mode="kuesioner">
                <div class="ap-mode-title">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                  Kuesioner
                </div>
                <div class="ap-mode-sub">Hanya Kuesioner Dosen</div>
              </div>
            </div>
          </div>

          <div class="ap-model-grid">
            <div class="ap-field-group">
              <div class="ap-label">
                <span>Model AI Gemini</span>
                <span class="ap-label-hint">Otak Penjawab Kuis</span>
              </div>
              <select id="ap-model-select" class="ap-select">
                ${ALL_MODELS.map((m) => `<option value="${m.id}" ${m.id === currentModel ? "selected" : ""}>${m.name}</option>`).join("")}
              </select>
            </div>
            <div class="ap-field-group">
              <div class="ap-label">
                <span>Thinking Level</span>
                <span class="ap-label-hint">Kecepatan vs Akurasi</span>
              </div>
              <select id="ap-thinking-select" class="ap-select"></select>
            </div>
          </div>

          <div class="ap-field-group" id="ap-kuesioner-pref-group" style="${selectedMode === "all" || selectedMode === "kuesioner" ? "" : "display:none;"}">
            <div class="ap-label">
              <span>Preferensi Kuesioner Dosen</span>
              <span class="ap-label-hint success">Evaluasi Pembelajaran</span>
            </div>
            <div class="ap-mode-grid" id="ap-kues-pref-container" style="grid-template-columns: repeat(2, 1fr);">
              <div class="ap-pref-card ${selectedKuesPref === "iya" ? "active" : ""}" data-kues-pref="iya">
                <div class="ap-mode-title">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  Auto Ya
                </div>
                <div class="ap-mode-sub">Opsi Ya / Sangat Baik, langsung submit</div>
              </div>
              <div class="ap-pref-card ${selectedKuesPref === "tidak" ? "active" : ""}" data-kues-pref="tidak">
                <div class="ap-mode-title">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                  Auto Tidak
                </div>
                <div class="ap-mode-sub">Opsi Tidak / Kurang, langsung submit</div>
              </div>
            </div>
          </div>

          <div class="ap-field-group">
            <div class="ap-queue-card">
              <div class="ap-queue-header">
                <span class="ap-label">Pratinjau Antrean Eksekusi</span>
                <span id="ap-queue-count" class="ap-queue-count-badge">0 Kuis Terjadwal</span>
              </div>
              <div id="ap-queue-preview-list" class="ap-queue-list">
              </div>
            </div>
            <div id="ap-skipped-box" class="ap-skipped-box" style="display: none;">
            </div>
          </div>
        </div>

        <div class="ap-footer">
          <button class="ap-btn-cancel" id="btn-cancel-ap">Batal</button>
          <button class="ap-btn-start" id="btn-start-ap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
            Mulai Auto-Pilot
          </button>
        </div>
      </div>
    `;
      this.shadow.appendChild(overlay);
      const apModal = overlay.querySelector(".ap-modal");
      const apHeader = overlay.querySelector(".ap-header");
      if (this.currentTheme === "light") {
        apModal?.classList.add("theme-light");
      }
      if (apModal && apHeader) {
        this._makeElementDraggable(apModal, apHeader);
      }
      const close = () => {
        overlay.classList.add("closing");
        setTimeout(() => overlay.remove(), 210);
      };
      overlay.querySelector("#btn-close-ap-modal").addEventListener("click", close);
      overlay.querySelector("#btn-cancel-ap").addEventListener("click", close);
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) close();
      });
      const btnResumeSession = overlay.querySelector("#btn-resume-session");
      if (btnResumeSession && activeSession) {
        btnResumeSession.addEventListener("click", async () => {
          await AutoPilotState.resume();
          const targetUrl = activeSession.queue[activeSession.currentIndex]?.url || activeSession.queue[0]?.url;
          close();
          if (targetUrl) {
            Toast.info("Melanjutkan sesi Auto-Pilot...");
            setTimeout(() => {
              window.location.href = targetUrl;
            }, 300);
          }
        });
      }
      const btnResetSession = overlay.querySelector("#btn-reset-session");
      if (btnResetSession) {
        btnResetSession.addEventListener("click", async () => {
          await AutoPilotState.reset();
          Toast.success("Sesi Auto-Pilot telah direset total.");
          const activeBox = overlay.querySelector("#ap-active-session-box");
          if (activeBox) activeBox.remove();
        });
      }
      const courseSelect = overlay.querySelector("#ap-course-select");
      const modeCards = overlay.querySelectorAll("#ap-mode-container [data-mode]");
      const queueList = overlay.querySelector("#ap-queue-preview-list");
      const queueCount = overlay.querySelector("#ap-queue-count");
      const skippedBox = overlay.querySelector("#ap-skipped-box");
      const btnStart = overlay.querySelector("#btn-start-ap");
      const parseMeetingNum = (secName) => {
        if (!secName) return 999;
        const m = secName.match(/pertemuan\s*(\d+)/i) || secName.match(/(\d+)/);
        return m ? parseInt(m[1], 10) : 999;
      };
      const calculateQueue = () => {
        const selectedCourse = courseSelect.value;
        let allCourseEvals = this.evaluations.filter((e) => {
          if (selectedMode === "all" || selectedMode === "kuesioner") {
            if (e.type === "KUESIONER") {
              const isPostAlert = e.lockReason && /post[- ]?test/i.test(e.lockReason);
              if (!e.locked || isPostAlert || selectedMode === "all") return true;
            }
          }
          return !e.locked;
        });
        if (selectedCourse !== "all") {
          allCourseEvals = allCourseEvals.filter((e) => e.courseCode === selectedCourse);
        }
        const courseGroups = {};
        allCourseEvals.forEach((e) => {
          if (!courseGroups[e.courseCode]) {
            courseGroups[e.courseCode] = {
              courseCode: e.courseCode,
              courseTitle: e.courseTitle,
              items: []
            };
          }
          courseGroups[e.courseCode].items.push(e);
        });
        const preQueue = [];
        const postQueue = [];
        const kuesQueue = [];
        const skippedList = [];
        for (const cCode in courseGroups) {
          const cGroup = courseGroups[cCode];
          const meetingMap = {};
          cGroup.items.forEach((item) => {
            const mKey = this._getMeetingKey(item.meetingNum, item.sectionName);
            if (!meetingMap[mKey]) meetingMap[mKey] = [];
            meetingMap[mKey].push(item);
          });
          const sortedMeetings = Object.keys(meetingMap).sort((a, b) => {
            return parseMeetingNum(a) - parseMeetingNum(b);
          });
          for (const meetingName of sortedMeetings) {
            const mItems = meetingMap[meetingName];
            const preItem = mItems.find((i) => i.type === "PRE_TEST");
            const postItem = mItems.find((i) => i.type === "POST_TEST");
            const kuesItem = mItems.find((i) => i.type === "KUESIONER");
            let preScheduledInQueue = false;
            let postScheduledInQueue = false;
            if (preItem && !preItem.completion) {
              preQueue.push({
                id: preItem.subId,
                courseCode: preItem.courseCode,
                courseTitle: preItem.courseTitle,
                sectionName: preItem.sectionName,
                type: "PRE_TEST",
                name: preItem.name,
                url: `https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(preItem.courseCode)}/exam/${preItem.subId}`,
                status: "pending"
              });
              preScheduledInQueue = true;
            }
            if (postItem && !postItem.completion) {
              const meetingKey = this._getMeetingKey(postItem.meetingNum, postItem.sectionName);
              const meta = this.courseForumsMeta ? this.courseForumsMeta[postItem.courseCode] : null;
              const sectionForums = meta && meta.sectionForums ? meta.sectionForums : {};
              const forum = sectionForums[meetingKey];
              const matchingForum = (this.activeForums || []).find(
                (f) => f.courseCode === postItem.courseCode && this._getMeetingKey(f.meetingNum, f.sectionName) === meetingKey
              );
              const isForumDone = Boolean(
                forum && (forum.completion || forum.answered) || matchingForum && (matchingForum.completion === true || matchingForum.answered === true)
              );
              const isPreDone = preItem && preItem.completion || preScheduledInQueue || !preItem;
              if (!isForumDone) {
                let reason = "Forum Diskusi belum dijawab/diselesaikan";
                if (forum && forum.hasTopics === false) {
                  reason = "Forum Diskusi belum dibuka dosen (soal belum tersedia)";
                } else if (!matchingForum && !forum) {
                  reason = "Forum Diskusi belum dibuka/dibuat dosen";
                }
                skippedList.push({ item: postItem, reason });
              } else if (!isPreDone) {
                skippedList.push({ item: postItem, reason: "Pre-Test pertemuan ini belum diselesaikan" });
              } else {
                postQueue.push({
                  id: postItem.subId,
                  courseCode: postItem.courseCode,
                  courseTitle: postItem.courseTitle,
                  sectionName: postItem.sectionName,
                  type: "POST_TEST",
                  name: postItem.name,
                  url: `https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(postItem.courseCode)}/exam/${postItem.subId}`,
                  status: "pending"
                });
                postScheduledInQueue = true;
              }
            }
            const kuesItems = mItems.filter((i) => i.type === "KUESIONER");
            for (const kuesItem2 of kuesItems) {
              if (kuesItem2 && !kuesItem2.completion) {
                const isPostDone = postItem && postItem.completion || postScheduledInQueue || !postItem;
                if (selectedMode === "all") {
                  if (!isPostDone) {
                    continue;
                  }
                } else if (selectedMode === "kuesioner") {
                  if (!isPostDone) {
                    continue;
                  }
                  const isPostAlert = kuesItem2.lockReason && /post[- ]?test/i.test(kuesItem2.lockReason);
                  if (kuesItem2.locked && !isPostAlert) {
                    continue;
                  }
                } else if (kuesItem2.locked) {
                  continue;
                }
                const statusDesc = postScheduledInQueue && !postItem?.completion ? "Setelah Post-Test Selesai" : "Siap Diisi";
                kuesQueue.push({
                  id: kuesItem2.subId,
                  sectionCode: kuesItem2.sectionCode,
                  courseCode: kuesItem2.courseCode,
                  courseTitle: kuesItem2.courseTitle,
                  sectionName: kuesItem2.sectionName,
                  type: "KUESIONER",
                  name: kuesItem2.name,
                  url: `https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(kuesItem2.courseCode)}/kuesioner/${encodeURIComponent(kuesItem2.sectionCode || kuesItem2.subId)}`,
                  status: "pending",
                  statusLabel: statusDesc
                });
              }
            }
          }
        }
        let validQueue = [];
        if (selectedMode === "all") {
          validQueue = [...preQueue, ...postQueue, ...kuesQueue];
        } else if (selectedMode === "both") {
          validQueue = [...preQueue, ...postQueue];
        } else if (selectedMode === "pre") {
          validQueue = [...preQueue];
        } else if (selectedMode === "post") {
          validQueue = [...postQueue];
        } else if (selectedMode === "kuesioner") {
          validQueue = [...kuesQueue];
        }
        queueCount.textContent = `${validQueue.length} Item Terjadwal`;
        if (validQueue.length === 0) {
          queueList.innerHTML = `<div style="color:#777; text-align:center; padding:16px; font-size:12px;">Tidak ada kuis/evaluasi yang memenuhi syarat untuk dijalankan pada mode ini.</div>`;
          btnStart.disabled = true;
        } else {
          btnStart.disabled = false;
          queueList.innerHTML = validQueue.map((q, idx) => {
            let typeClass = "pre";
            let typeLabel = "Pre-Test";
            let statusLabel = "Siap";
            if (q.type === "POST_TEST") {
              typeClass = "post";
              typeLabel = "Post-Test";
              statusLabel = "Syarat Terpenuhi";
            } else if (q.type === "KUESIONER") {
              typeClass = "kues";
              typeLabel = "Kuesioner";
              statusLabel = q.statusLabel || "Siap Diisi";
            }
            return `
          <div class="ap-queue-row">
            <div class="ap-row-left">
              <span class="ap-row-num">${idx + 1}.</span>
              <span class="ap-type-tag ${typeClass}">
                ${typeLabel}
              </span>
              <span class="ap-row-title" title="${q.courseTitle} - ${q.sectionName}">
                <b>${q.sectionName}:</b> ${q.courseTitle}
              </span>
            </div>
            <span class="ap-row-status">${statusLabel}</span>
          </div>
          `;
          }).join("");
        }
        if (skippedList.length > 0) {
          skippedBox.style.display = "flex";
          skippedBox.innerHTML = `
          <div class="ap-skipped-header">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            ${skippedList.length} Post-Test dilewati (Prasyarat Forum Diskusi / Pre-Test belum terpenuhi):
          </div>
          <div class="ap-skipped-list">
            ${skippedList.map((s) => `
              <div>\u2022 <b>${s.item.sectionName}</b> (${s.item.courseTitle}): <span style="opacity:0.85;">${s.reason}</span></div>
            `).join("")}
          </div>
        `;
        } else {
          skippedBox.style.display = "none";
        }
        return validQueue;
      };
      let activeValidQueue = calculateQueue();
      courseSelect.addEventListener("change", () => {
        activeValidQueue = calculateQueue();
      });
      const kuesPrefGroup = overlay.querySelector("#ap-kuesioner-pref-group");
      const kuesPrefCards = overlay.querySelectorAll("#ap-kues-pref-container [data-kues-pref]");
      kuesPrefCards.forEach((card) => {
        card.addEventListener("click", (e) => {
          e.stopPropagation();
          kuesPrefCards.forEach((c) => c.classList.remove("active"));
          card.classList.add("active");
          selectedKuesPref = card.dataset.kuesPref || "iya";
          Storage.set({ mentari_kuesioner_preference: selectedKuesPref });
        });
      });
      modeCards.forEach((card) => {
        card.addEventListener("click", () => {
          modeCards.forEach((c) => c.classList.remove("active"));
          card.classList.add("active");
          selectedMode = card.dataset.mode;
          if (kuesPrefGroup) {
            kuesPrefGroup.style.display = selectedMode === "all" || selectedMode === "kuesioner" ? "" : "none";
          }
          activeValidQueue = calculateQueue();
        });
      });
      const modelSelect = overlay.querySelector("#ap-model-select");
      const thinkingSelect = overlay.querySelector("#ap-thinking-select");
      const syncApThinkingSelect = (modelId, preferredLevel = null) => {
        const resolved = resolveThinkingLevelForModel(modelId, preferredLevel);
        if (!thinkingSelect) return resolved;
        const supported = getSupportedThinkingLevels(modelId);
        thinkingSelect.innerHTML = supported.map((lvl) => `<option value="${lvl}">${THINKING_LEVEL_META[lvl]?.label || lvl}</option>`).join("");
        thinkingSelect.value = resolved;
        return resolved;
      };
      let selectedThinking = syncApThinkingSelect(currentModel, currentThinking);
      if (modelSelect) {
        modelSelect.addEventListener("change", () => {
          const chosen = modelSelect.value;
          if (chosen && validModelIds.includes(chosen)) {
            selectedThinking = syncApThinkingSelect(chosen, selectedThinking);
            Storage.set({ gemini_model: chosen, gemini_thinking_level: selectedThinking });
          }
        });
      }
      if (thinkingSelect) {
        thinkingSelect.addEventListener("change", () => {
          const activeM = modelSelect && modelSelect.value && validModelIds.includes(modelSelect.value) ? modelSelect.value : currentModel;
          selectedThinking = resolveThinkingLevelForModel(activeM, thinkingSelect.value);
          Storage.set({ gemini_thinking_level: selectedThinking });
        });
      }
      btnStart.addEventListener("click", async () => {
        if (!activeValidQueue || activeValidQueue.length === 0) {
          Toast.warning("Tidak ada antrean kuis yang valid.");
          return;
        }
        const chosenModel = modelSelect && modelSelect.value && validModelIds.includes(modelSelect.value) ? modelSelect.value : currentModel;
        const chosenThinking = resolveThinkingLevelForModel(
          chosenModel,
          thinkingSelect?.value || selectedThinking
        );
        await Storage.set({
          gemini_model: chosenModel,
          gemini_thinking_level: chosenThinking,
          mentari_kuesioner_preference: selectedKuesPref
        });
        await AutoPilotState.set({
          active: true,
          currentIndex: 0,
          cooldownSec: 0,
          queue: activeValidQueue,
          startedAt: Date.now(),
          paused: false,
          total: activeValidQueue.length,
          model: chosenModel,
          thinkingLevel: chosenThinking,
          kuesionerPreference: selectedKuesPref,
          mode: selectedMode,
          courseScope: courseSelect?.value || "all",
          coursesMeta: coursesWithPending
        });
        const chosenModelObj = ALL_MODELS.find((m) => m.id === chosenModel);
        const chosenModelName = chosenModelObj ? chosenModelObj.name.split(" (")[0] : chosenModel;
        Toast.success(`Auto-Pilot Kuis aktif (${chosenModelName})! Memulai kuis 1/${activeValidQueue.length}...`);
        close();
        setTimeout(() => {
          window.location.href = activeValidQueue[0].url;
        }, 500);
      });
    }
    _renderEvaluations(evalItems, updateControls = true) {
      const evalContainer = this.shadow?.getElementById("eval-list-container");
      if (!evalContainer) return;
      if (evalItems && evalItems.length > 0) {
        this._renderEvalFilterPills(evalItems);
        this._renderEvalSummary(evalItems);
        if (updateControls) {
          this._renderEvalControls(evalItems);
        }
      }
      evalContainer.innerHTML = "";
      if (!evalItems || evalItems.length === 0) {
        evalContainer.innerHTML = '<div class="empty-state">Tidak ada kuis atau evaluasi ditemukan.</div>';
        this._visibleCourseCodes = [];
        this._updateToggleAllBtn();
        return;
      }
      let filtered = evalItems;
      if (this.evalFilter === "ready") {
        filtered = filtered.filter((e) => e._resolvedStatus?.status === "READY");
      } else if (this.evalFilter === "waiting_forum" || this.evalFilter === "waiting_prereq") {
        filtered = filtered.filter((e) => ["WAITING_FORUM", "FORUM_NOT_OPEN", "WAITING_POSTTEST", "WAITING_PRETEST"].includes(e._resolvedStatus?.status));
      } else if (this.evalFilter === "done") {
        filtered = filtered.filter((e) => e.completion);
      }
      if (this.evalTypeFilter !== "all") {
        filtered = filtered.filter((e) => e.type === this.evalTypeFilter);
      }
      if (this.evalSearchQuery) {
        const q = this.evalSearchQuery;
        const typeKeywords = {
          PRE_TEST: "pre-test pre test pretest",
          POST_TEST: "post-test post test posttest",
          KUESIONER: "kuesioner kuisioner evaluasi survei angket"
        };
        filtered = filtered.filter((e) => {
          const title = (e.courseTitle || "").toLowerCase();
          const name = (e.name || "").toLowerCase();
          const sec = (e.sectionName || "").toLowerCase();
          const code = (e.courseCode || "").toLowerCase();
          const kw = typeKeywords[e.type] || "";
          return title.includes(q) || name.includes(q) || sec.includes(q) || code.includes(q) || kw.includes(q);
        });
      }
      if (filtered.length === 0) {
        this._visibleCourseCodes = [];
        this._updateToggleAllBtn();
        if (this.evalSearchQuery || this.evalTypeFilter !== "all") {
          evalContainer.innerHTML = `
          <div class="empty-state">
            <p>Tidak ada evaluasi yang cocok dengan pencarian atau filter tipe.</p>
            <button class="btn-config" id="btn-reset-eval-filters" style="margin-top:12px;">Reset Filter & Pencarian</button>
          </div>
        `;
          evalContainer.querySelector("#btn-reset-eval-filters")?.addEventListener("click", () => {
            this.evalSearchQuery = "";
            this.evalTypeFilter = "all";
            this.evalFilter = "all";
            this.expandedCourses.clear();
            const input = this.shadow?.getElementById("eval-search-input");
            if (input) input.value = "";
            const clear = this.shadow?.getElementById("eval-search-clear");
            if (clear) clear.style.display = "none";
            const sel = this.shadow?.getElementById("eval-type-select");
            if (sel) sel.value = "all";
            this._renderEvaluations(this.evaluations, true);
          });
        } else {
          const filterLabels = {
            ready: "siap dikerjakan",
            waiting_forum: "tertahan prasyarat",
            waiting_prereq: "tertahan prasyarat",
            done: "sudah selesai",
            pending: "belum dikerjakan"
          };
          const filterLabel = filterLabels[this.evalFilter] || "sesuai filter";
          evalContainer.innerHTML = `<div class="empty-state">Tidak ada evaluasi yang ${filterLabel}.</div>`;
        }
        return;
      }
      const grouped = {};
      filtered.forEach((e) => {
        if (!grouped[e.courseCode]) {
          grouped[e.courseCode] = { courseTitle: e.courseTitle, items: [] };
        }
        grouped[e.courseCode].items.push(e);
      });
      const courseCodes = Object.keys(grouped);
      this._visibleCourseCodes = courseCodes;
      if (this.evalSearchQuery) {
        courseCodes.forEach((code) => this.expandedCourses.add(code));
      }
      const typeIcons = {
        PRE_TEST: `<svg class="eval-type-icon" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
        POST_TEST: `<svg class="eval-type-icon" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
        KUESIONER: `<svg class="eval-type-icon" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`
      };
      const typeLabels = {
        PRE_TEST: "Pre-Test",
        POST_TEST: "Post-Test",
        KUESIONER: "Kuesioner"
      };
      for (const courseCode of courseCodes) {
        const group = grouped[courseCode];
        const readyInCourse = group.items.filter((e) => e._resolvedStatus?.status === "READY").length;
        const waitingPrereqInCourse = group.items.filter((e) => ["WAITING_FORUM", "FORUM_NOT_OPEN", "WAITING_POSTTEST", "WAITING_PRETEST"].includes(e._resolvedStatus?.status)).length;
        const doneInCourse = group.items.filter((e) => e.completion).length;
        const isExpanded = this.expandedCourses.has(courseCode);
        let badgesHtml = "";
        if (doneInCourse === group.items.length) {
          badgesHtml = `<span class="badge badge-done">Selesai Semua</span>`;
        } else {
          if (readyInCourse > 0) {
            badgesHtml += `<span class="badge badge-ready">${readyInCourse} Siap</span>`;
          }
          if (waitingPrereqInCourse > 0) {
            badgesHtml += `<span class="badge badge-waiting-forum">${waitingPrereqInCourse} Tertahan</span>`;
          }
          const otherPending = group.items.length - doneInCourse - readyInCourse - waitingPrereqInCourse;
          if (otherPending > 0 && readyInCourse === 0 && waitingPrereqInCourse === 0) {
            badgesHtml += `<span class="badge badge-pending">${otherPending} Belum</span>`;
          }
        }
        const card = document.createElement("div");
        card.className = "eval-course-card";
        card.dataset.course = courseCode;
        const header = document.createElement("div");
        header.className = "eval-accordion-header";
        header.dataset.course = courseCode;
        header.innerHTML = `
        <div class="eval-accordion-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
          </svg>
          <span title="${group.courseTitle}">${group.courseTitle}</span>
        </div>
        <div class="eval-accordion-meta">
          ${badgesHtml}
          <span class="badge" style="background:rgba(255,255,255,0.06); color:#aaa;">${group.items.length} Item</span>
          <svg class="eval-accordion-chevron ${isExpanded ? "open" : ""}" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      `;
        const content = document.createElement("div");
        content.className = `eval-accordion-content ${isExpanded ? "open" : ""}`;
        const bySection = {};
        group.items.forEach((item) => {
          const secKey = item.sectionName || "Lainnya";
          if (!bySection[secKey]) bySection[secKey] = [];
          bySection[secKey].push(item);
        });
        for (const secName of Object.keys(bySection)) {
          const secLabel = document.createElement("div");
          secLabel.className = "eval-section-label";
          secLabel.textContent = secName;
          content.appendChild(secLabel);
          bySection[secName].forEach((e) => {
            const itemDiv = document.createElement("div");
            itemDiv.className = "eval-item";
            const st = e._resolvedStatus || this._resolveEvalStatus(e, group.items);
            let btnHtml = "";
            if (st.status === "DONE") {
              btnHtml = `<span class="eval-btn-action eval-btn-done">Selesai</span>`;
            } else if (st.isForumAction && st.forumUrl) {
              btnHtml = `<a class="eval-btn-action eval-btn-goto-forum" target="_self" href="${st.forumUrl}" title="Buka forum diskusi pertemuan ini">${st.buttonLabel}</a>`;
            } else if (st.canExecute) {
              const url = e.type === "KUESIONER" ? `https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(courseCode)}/kuesioner/${encodeURIComponent(e.sectionCode || e.subId)}` : `https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(courseCode)}/exam/${e.subId}`;
              btnHtml = `<a class="eval-btn-action eval-btn-ready" target="_self" href="${url}">${st.buttonLabel}</a>`;
            } else {
              btnHtml = `<span class="eval-btn-action ${st.buttonClass || "eval-btn-blocked"}" title="${st.reason || "Terkunci"}">${st.buttonLabel}</span>`;
            }
            const hintHtml = st.reason ? ` &bull; <span class="eval-status-hint ${st.hintClass || ""}">${st.reason}</span>` : "";
            const scoreHtml = e.completion && e.type !== "KUESIONER" && e.subId ? `<span class="eval-quiz-score" data-quiz-id="${escapeHtml(e.subId)}"></span>` : "";
            itemDiv.innerHTML = `
            <div class="eval-item-info">
              <div class="eval-item-title">
                ${typeIcons[e.type] || ""}
                ${typeLabels[e.type] || e.type}
                <span class="badge ${st.badgeClass}">${st.badgeLabel}</span>
              </div>
              <div class="eval-item-meta">${e.name} &bull; ${secName}${hintHtml}${scoreHtml}</div>
            </div>
            ${btnHtml}
          `;
            content.appendChild(itemDiv);
          });
        }
        if (isExpanded) {
          this._hydrateQuizResultsForCourse(courseCode, content);
        }
        header.addEventListener("click", () => {
          this._userModifiedAccordion = true;
          const isCurrentlyOpen = content.classList.contains("open");
          evalContainer.querySelectorAll(".eval-course-card").forEach((otherCard) => {
            otherCard.querySelector(".eval-accordion-content")?.classList.remove("open");
            otherCard.querySelector(".eval-accordion-chevron")?.classList.remove("open");
          });
          this.expandedCourses.clear();
          if (!isCurrentlyOpen) {
            content.classList.add("open");
            header.querySelector(".eval-accordion-chevron")?.classList.add("open");
            this.expandedCourses.add(courseCode);
            this._hydrateQuizResultsForCourse(courseCode, content);
          }
          this._updateToggleAllBtn();
        });
        card.appendChild(header);
        card.appendChild(content);
        evalContainer.appendChild(card);
      }
      this._updateToggleAllBtn();
    }
    // ─── Session Warning ──────────────────────────────────────────────────────────
    _showSessionWarning(msg) {
      const forumContainer = this.shadow?.getElementById("forum-list-container");
      if (!forumContainer || this.shadow?.getElementById("mentari-session-banner")) return;
      const banner = document.createElement("div");
      banner.id = "mentari-session-banner";
      banner.style.cssText = `
      background: rgba(245, 158, 11, 0.14);
      border: 1px solid rgba(245, 158, 11, 0.35);
      border-radius: 8px;
      padding: 10px 14px;
      margin-bottom: 14px;
      font-size: 12px;
      color: #fbbf24;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    `;
      banner.innerHTML = `
      <span>${msg}</span>
      <button id="btn-sync-token-banner" style="background:#f59e0b; color:#121212; border:none; border-radius:6px; padding:4px 10px; font-weight:700; cursor:pointer; font-size:11px; white-space:nowrap;">Pindai Ulang</button>
    `;
      forumContainer.prepend(banner);
      banner.querySelector("#btn-sync-token-banner")?.addEventListener("click", async () => {
        const btn = banner.querySelector("#btn-sync-token-banner");
        if (btn) btn.textContent = "Memindai...";
        window.dispatchEvent(new CustomEvent("mentari-request-token-sync"));
        await new Promise((r) => setTimeout(r, 600));
        banner.remove();
        await this._loadCoursesAndForums();
      });
    }
    // ─── Data Fetching ────────────────────────────────────────────────────────────
    async _prefetchData() {
      if (this.isOpen) {
        this._loadCoursesAndForums();
      } else {
        this._fetchDataInternal(true);
      }
    }
    async _loadCoursesAndForums() {
      return this._fetchDataInternal(false);
    }
    /**
     * Mengambil nama lengkap & NIM mahasiswa dari berbagai sumber handal (localStorage, DOM, JWT)
     */
    async _resolveStudentIdentity(token) {
      if (this._studentName && this._studentNim) return;
      try {
        if (typeof localStorage !== "undefined") {
          const rawInfo = localStorage.getItem("mentari_user_info") || localStorage.getItem("user");
          if (rawInfo) {
            const parsed = JSON.parse(rawInfo);
            this._studentName = parsed.nama || parsed.name || parsed.fullname || parsed.full_name || this._studentName;
            this._studentNim = parsed.nim || parsed.username || this._studentNim;
          }
        }
      } catch {
      }
      try {
        if (!this._studentName && typeof document !== "undefined") {
          const profileEl = document.querySelector(".MuiAvatar-root")?.parentElement;
          if (profileEl) {
            const t = profileEl.textContent.trim();
            if (t && t.length > 2 && !t.includes("Login")) {
              this._studentName = t;
            }
          }
        }
      } catch {
      }
      if (token) {
        const payload = UnpamAuth.decodeJwtPayload(token);
        if (payload) {
          if (!this._studentName) {
            this._studentName = payload.fullname || payload.full_name || payload.name || payload.nama || "";
          }
          if (!this._studentNim) {
            this._studentNim = payload.nim || payload.username || "";
          }
        }
      }
    }
    async _fetchDataInternal(silent = false) {
      if (this._currentFetchPromise) {
        return this._currentFetchPromise;
      }
      const fetchGen = this._fetchGeneration;
      this._currentFetchPromise = (async () => {
        const forumContainer = this.shadow?.getElementById("forum-list-container");
        const courseContainer = this.shadow?.getElementById("course-list-container");
        const studentContainer = this.shadow?.getElementById("student-list-container");
        try {
          let options = await UnpamAuth.getFetchOptions();
          if (!options.headers["Authorization"]) {
            window.dispatchEvent(new CustomEvent("mentari-request-token-sync"));
            await new Promise((r) => setTimeout(r, 600));
            options = await UnpamAuth.getFetchOptions();
          }
          if (!options.headers["Authorization"]) {
            if (!silent && forumContainer && (!this.courses || this.courses.length === 0)) {
              const notFoundHtml = `
              <div style="text-align:center; padding:32px 16px; color:#f59e0b; line-height:1.6;">
                <div style="font-weight:700; font-size:14px; margin-bottom:6px;">Sesi Login Belum Terdeteksi</div>
                <div style="font-size:12px; color:#aaa; max-width:400px; margin:0 auto 14px;">
                  Silakan klik menu perkuliahan/dashboard di halaman Mentari atau refresh halaman agar ekstensi dapat menyadap token aktif kamu secara otomatis.
                </div>
                <button class="btn-config" id="btn-retry-scan" style="margin:0 auto;">Pindai Sesi Sekarang</button>
              </div>
            `;
              forumContainer.innerHTML = notFoundHtml;
              if (courseContainer) courseContainer.innerHTML = notFoundHtml;
              if (studentContainer) studentContainer.innerHTML = notFoundHtml;
              const handleRetry = async () => {
                UnpamAuth._cachedToken = null;
                await this._loadCoursesAndForums();
              };
              forumContainer.querySelector("#btn-retry-scan")?.addEventListener("click", handleRetry);
              courseContainer?.querySelector("#btn-retry-scan")?.addEventListener("click", handleRetry);
              studentContainer?.querySelector("#btn-retry-scan")?.addEventListener("click", handleRetry);
            }
            return;
          }
          const rawToken = await UnpamAuth.getAuthToken();
          await this._resolveStudentIdentity(rawToken);
          const [res, semRes, prodiRes] = await Promise.all([
            fetch("https://mentari.unpam.ac.id/api/user-course?page=1&limit=50", options),
            fetch("https://mentari.unpam.ac.id/api/semester?page=1&limit=20", options).catch(() => null),
            fetch("https://mentari.unpam.ac.id/api/program-studi?page=1&limit=200", options).catch(() => null)
          ]);
          if (semRes && semRes.ok) {
            try {
              const semJson = await semRes.json();
              const semList = Array.isArray(semJson?.data) ? semJson.data : Array.isArray(semJson) ? semJson : [];
              const activeSem = semList.find((s) => s?.active) || semList[0];
              if (activeSem?.nama_semester) {
                this._activeSemesterName = String(activeSem.nama_semester).trim();
              }
            } catch {
            }
          }
          if (prodiRes && prodiRes.ok) {
            try {
              const prodiJson = await prodiRes.json();
              const prodiList = Array.isArray(prodiJson?.data) ? prodiJson.data : Array.isArray(prodiJson) ? prodiJson : [];
              if (prodiList.length > 0) {
                this._prodiDirectory = prodiList;
              }
            } catch {
            }
          }
          if (res.status === 401) {
            const currentToken2 = await UnpamAuth.getAuthToken();
            if (currentToken2 && !UnpamAuth.isTokenValid(currentToken2)) {
              UnpamAuth.clearInvalidToken();
            }
            window.dispatchEvent(new CustomEvent("mentari-request-token-sync"));
            if (!silent) {
              this._showSessionWarning("Sesi login perlu disegarkan. Klik sembarang menu Mentari atau tombol Pindai Ulang.");
              if (courseContainer && (!this.courses || this.courses.length === 0)) {
                courseContainer.innerHTML = '<div style="text-align:center; padding:30px; color:#f59e0b;">Sesi perlu disegarkan. Silakan klik tombol Pindai Ulang di tab Forum atau buka menu perkuliahan.</div>';
              }
              if (studentContainer && (!this.students || this.students.length === 0)) {
                studentContainer.innerHTML = '<div style="text-align:center; padding:30px; color:#f59e0b;">Sesi perlu disegarkan untuk memuat daftar mahasiswa.</div>';
              }
            }
            return;
          }
          if (!res.ok) {
            throw new Error(`HTTP ${res.status}: Gagal memuat mata kuliah.`);
          }
          const resData = await res.json();
          const list = Array.isArray(resData) ? resData : resData.data || [];
          this.courses = list;
          this._detectedProdi = inferStudentProdi(list, this._prodiDirectory);
          const inpProdiSync = this.shadow?.getElementById("input-student-prodi");
          if (inpProdiSync && this._detectedProdi) {
            inpProdiSync.placeholder = `Otomatis: ${this._detectedProdi}`;
          }
          if (list.length === 0) {
            this.hasSyncedCourseDetails = true;
            this.courseDetails = {};
            this.students = [];
            if (!silent) {
              if (forumContainer) forumContainer.innerHTML = '<div class="empty-state">Tidak ada forum aktif saat ini.</div>';
              if (courseContainer) courseContainer.innerHTML = '<div class="empty-state">Tidak ada mata kuliah aktif.</div>';
              if (studentContainer) studentContainer.innerHTML = '<div class="empty-state">Tidak ada data mahasiswa.</div>';
            }
            return;
          }
          if (this.isOpen) {
            this._renderCourses(list);
          }
          const forumItems = [];
          const evalItems = [];
          const examItemsCollected = [];
          const courseDetailsMap = {};
          const studentSourceEntries = [];
          const chunkSize = 3;
          const storeComp = await Storage.get("mentari_completed_quiz_ids");
          const completedQuizIds = Array.isArray(storeComp?.mentari_completed_quiz_ids) ? storeComp.mentari_completed_quiz_ids : [];
          const staleCompletedQuizIds = /* @__PURE__ */ new Set();
          for (let i = 0; i < list.length; i += chunkSize) {
            const chunk = list.slice(i, i + chunkSize);
            await Promise.allSettled(chunk.map(async (c) => {
              const courseCode = c.kode_course || c.kode || c.course_code || c.id;
              const courseTitle = c.nama_mata_kuliah || c.coursename || c.name || "Mata Kuliah";
              let courseLecturer = "";
              const rawDosen = c.nama_dosen || c.dosen || c.dosen_pengampu || c.pengampu || c.lecturer;
              if (typeof rawDosen === "string" && rawDosen.trim()) {
                courseLecturer = rawDosen.trim();
              } else if (Array.isArray(rawDosen) && rawDosen.length > 0) {
                courseLecturer = rawDosen.map((d) => typeof d === "string" ? d : d.nama || d.name || d.fullname || "").filter(Boolean).join(", ");
              } else if (rawDosen && typeof rawDosen === "object") {
                courseLecturer = (rawDosen.nama || rawDosen.name || rawDosen.fullname || "").trim();
              }
              try {
                const cRes = await fetch(`https://mentari.unpam.ac.id/api/user-course/${encodeURIComponent(courseCode)}`, options);
                if (!cRes.ok) {
                  if (this.courseDetails[courseCode]) {
                    courseDetailsMap[courseCode] = this.courseDetails[courseCode];
                  }
                  return;
                }
                const cData = await cRes.json();
                const parsedDetail = extractCourseDetail(c, cData);
                courseDetailsMap[courseCode] = parsedDetail;
                if (Array.isArray(cData?.peserta)) {
                  studentSourceEntries.push({
                    courseCode,
                    courseTitle: parsedDetail.title,
                    peserta: cData.peserta
                  });
                }
                if (!courseLecturer && cData && typeof cData === "object") {
                  const cRawDosen = cData.nama_dosen || cData.dosen || cData.dosen_pengampu || cData.pengampu;
                  if (typeof cRawDosen === "string" && cRawDosen.trim()) {
                    courseLecturer = cRawDosen.trim();
                  } else if (Array.isArray(cRawDosen) && cRawDosen.length > 0) {
                    courseLecturer = cRawDosen.map((d) => typeof d === "string" ? d : d.nama || d.name || d.fullname || "").filter(Boolean).join(", ");
                  } else if (cRawDosen && typeof cRawDosen === "object") {
                    courseLecturer = (cRawDosen.nama || cRawDosen.name || cRawDosen.fullname || "").trim();
                  }
                }
                const sections = Array.isArray(cData) ? cData : cData.data || [];
                const forumCandidates = [];
                const knownMeetings = /* @__PURE__ */ new Set();
                const activeMeetingNums = /* @__PURE__ */ new Set();
                for (const section of sections) {
                  const isExamSec = Boolean(classifyExamSection(section));
                  let meetingNum = null;
                  const match = (section.nama_section || "").match(/(?:Pertemuan|Meeting)\s*(\d+)/i);
                  if (!isExamSec) {
                    if (match) {
                      meetingNum = parseInt(match[1], 10);
                    } else if (typeof section.urutan === "number" && section.urutan > 0) {
                      meetingNum = section.urutan;
                    }
                    if (meetingNum !== null) knownMeetings.add(meetingNum);
                  }
                  const subSections = section.sub_section || [];
                  const sectionName = section.nama_section || (meetingNum ? `Pertemuan ${meetingNum}` : `Pertemuan ${section.urutan || ""}`);
                  for (const sub of subSections) {
                    if (sub.kode_template === "FORUM_DISKUSI" && sub.id) {
                      forumCandidates.push({
                        sub,
                        meetingNum,
                        sectionName
                      });
                    }
                    const kt = String(sub.kode_template || sub.template || sub.type || sub.tipe || sub.kode_sub_section || "").trim().toUpperCase();
                    const subTitle = String(sub.nama_sub_section || sub.judul || sub.title || sub.name || sub.deskripsi || "").toLowerCase();
                    let resolvedType = null;
                    if (kt === "PRE_TEST" || kt === "PRETEST" || subTitle.includes("pre-test") || subTitle.includes("pre test") || subTitle.includes("pretest")) {
                      resolvedType = "PRE_TEST";
                    } else if (kt === "POST_TEST" || kt === "POSTTEST" || subTitle.includes("post-test") || subTitle.includes("post test") || subTitle.includes("posttest")) {
                      resolvedType = "POST_TEST";
                    } else if (kt.includes("KUES") || kt.includes("KUIS") || kt.includes("SURV") || kt.includes("ANGKET") || kt.includes("EVAL") || kt.includes("EDOM") || subTitle.includes("kuesioner") || subTitle.includes("kuisioner") || subTitle.includes("evaluasi") || subTitle.includes("angket") || subTitle.includes("survei") || subTitle.includes("survey") || subTitle.includes("edom")) {
                      resolvedType = "KUESIONER";
                    }
                    const validSubId = sub.id || sub._id || sub.id_sub_section || sub.sub_id || (resolvedType ? `${resolvedType}_${meetingNum || section.urutan || "sec"}` : null);
                    if (resolvedType && validSubId) {
                      const isLocked = !!(sub.warningAlert && sub.warningAlert.length > 0);
                      const isPostTestAlert = isLocked && /post[- ]?test/i.test(sub.warningAlert);
                      let isLmsCompleted = false;
                      if (resolvedType === "KUESIONER" && isPostTestAlert) {
                        isLmsCompleted = false;
                      } else if (resolvedType === "KUESIONER") {
                        isLmsCompleted = Boolean(
                          sub.completion === true || sub.completion === 1 || sub.completion === "1" || sub.completion === "true" || sub.is_completed === true || sub.completed === true || sub.is_done === true || sub.status === "completed" || sub.status === "done" || Array.isArray(sub.history) && sub.history.length > 0
                        );
                      } else {
                        isLmsCompleted = Boolean(
                          sub.completion === true || sub.completion === 1 || sub.completion === "1" || sub.completion === "true" || sub.is_completed === true || sub.completed === true || sub.is_done === true || sub.status === "completed" || sub.status === "done" || sub.nilai !== void 0 && sub.nilai !== null && sub.nilai !== "" || sub.score !== void 0 && sub.score !== null && sub.score !== "" || Array.isArray(sub.history) && sub.history.length > 0
                        );
                      }
                      if (!isLmsCompleted && completedQuizIds.includes(validSubId)) {
                        staleCompletedQuizIds.add(validSubId);
                      }
                      evalItems.push({
                        courseCode,
                        courseTitle,
                        sectionName,
                        meetingNum,
                        sectionCode: section.kode_section || section.nama_section || validSubId,
                        subId: validSubId,
                        type: resolvedType,
                        name: sub.nama_sub_section || sub.judul || resolvedType,
                        completion: isLmsCompleted,
                        locked: isLocked,
                        lockReason: sub.warningAlert || ""
                      });
                    }
                  }
                }
                const courseForumItems = [];
                const courseSectionForums = {};
                await Promise.allSettled(forumCandidates.map(async (fc) => {
                  const { sub, meetingNum, sectionName } = fc;
                  const isLmsCompleted = Boolean(sub.completion === true);
                  let isAnswered = isLmsCompleted;
                  let hasTopics = true;
                  let topicDetails = [];
                  if (!isLmsCompleted) {
                    try {
                      const topicRes = await fetch(`https://mentari.unpam.ac.id/api/forum/topic/${sub.id}`, options);
                      if (topicRes.ok) {
                        const topicData = await topicRes.json();
                        const topics = topicData.topics || topicData.data || (Array.isArray(topicData) ? topicData : []);
                        hasTopics = topics.length > 0;
                        if (hasTopics) {
                          topicDetails = topics.map((t) => ({
                            id: t.id,
                            title: t.judul || t.title || t.name || "",
                            message: t.konten || t.deskripsi || t.pesan || t.message || t.content || t.body || ""
                          }));
                        }
                        if (hasTopics && (this._studentName || this._studentNim)) {
                          const searchName = (this._studentName || "").toLowerCase();
                          const searchNim = (this._studentNim || "").toLowerCase();
                          const replyResults = await Promise.allSettled(topics.map(async (topic) => {
                            try {
                              const replyRes = await fetch(`https://mentari.unpam.ac.id/api/forum/reply/${topic.id}`, options);
                              if (replyRes.ok) {
                                const replyData = await replyRes.json();
                                const extractedQuestion = this._extractQuestionFromAny(replyData, topic.id);
                                if (extractedQuestion) {
                                  const td = topicDetails.find((t) => t.id === topic.id);
                                  if (td && !td.message) td.message = extractedQuestion;
                                }
                                const replies = replyData.replies || replyData.data || (Array.isArray(replyData) ? replyData : []);
                                if (!courseLecturer) {
                                  for (const r of replies) {
                                    if (!r || typeof r !== "object") continue;
                                    const rAuthor = (r.fullname || r.nama || r.author || r.user && (r.user.fullname || r.user.nama || r.user.name) || "").trim();
                                    const isDosenRole = r.role === "dosen" || r.is_dosen === true || r.is_dosen === 1;
                                    const hasDegree = /s\.pd|m\.pd|dr\.|prof\.|m\.kom|s\.kom|m\.m|s\.e|m\.si|m\.hum|m\.t|s\.t|ph\.d/i.test(rAuthor);
                                    if ((isDosenRole || hasDegree) && rAuthor) {
                                      courseLecturer = rAuthor;
                                      break;
                                    }
                                  }
                                }
                                return replies.filter((r) => {
                                  const rName = (r.fullname || r.nama || "").toLowerCase();
                                  const rNim = (r.nim || r.username || "").toLowerCase();
                                  return searchName && rName.includes(searchName) || searchNim && rNim === searchNim;
                                }).length;
                              }
                            } catch {
                            }
                            return 0;
                          }));
                          let totalReplies = 0;
                          for (const r of replyResults) {
                            if (r.status === "fulfilled") {
                              totalReplies += r.value;
                            }
                          }
                          if (totalReplies >= 2) {
                            isAnswered = true;
                          }
                        }
                      }
                    } catch {
                    }
                  }
                  const meetingKey = this._getMeetingKey(meetingNum, sectionName);
                  courseSectionForums[meetingKey] = {
                    forumId: sub.id,
                    forumName: sub.nama_sub_section || sub.judul || "Forum Diskusi",
                    hasTopics,
                    completion: isLmsCompleted,
                    answered: isAnswered,
                    sectionName,
                    meetingNum
                  };
                  if (hasTopics) {
                    if (meetingNum !== null) activeMeetingNums.add(meetingNum);
                    courseForumItems.push({
                      courseCode,
                      courseTitle,
                      courseLecturer: courseLecturer || "",
                      sectionName,
                      meetingNum,
                      forumId: sub.id,
                      forumName: sub.nama_sub_section || sub.judul || "Forum Diskusi",
                      completion: isLmsCompleted,
                      answered: isAnswered,
                      topics: topicDetails
                    });
                  }
                }));
                const unavailableMeetings = [];
                for (const mNum of knownMeetings) {
                  if (!activeMeetingNums.has(mNum)) {
                    unavailableMeetings.push(mNum);
                  }
                }
                const unavailableRanges = this._computeUnavailableRanges(unavailableMeetings);
                this.courseForumsMeta[courseCode] = {
                  courseTitle,
                  totalSections: sections.length,
                  activeCount: courseForumItems.length,
                  unavailableRanges,
                  unavailableMeetings,
                  sectionForums: courseSectionForums
                };
                forumItems.push(...courseForumItems);
                const semLabel = this._activeSemesterName || formatSemesterCode(c?.id_semester_registrasi);
                const courseExams = extractExamItems(c, cData, courseLecturer, semLabel, this._prodiDirectory);
                if (courseExams.length > 0) {
                  const enrichedExams = await Promise.all(courseExams.map(async (ex) => {
                    let nextEx = { ...ex, lecturer: ex.lecturer || courseLecturer || "" };
                    if (nextEx.tipe === "ASSIGNMENT" && nextEx.subSectionId) {
                      try {
                        const aRes = await fetch(`https://mentari.unpam.ac.id/api/assignment/${encodeURIComponent(nextEx.subSectionId)}`, options);
                        if (aRes.ok) {
                          const aData = await aRes.json();
                          nextEx = mergeAssignmentStatus(nextEx, aData);
                        }
                      } catch {
                      }
                    }
                    return nextEx;
                  }));
                  examItemsCollected.push(...enrichedExams);
                }
              } catch (err) {
              }
            }));
          }
          if (staleCompletedQuizIds.size > 0) {
            const cleanedCompletedIds = completedQuizIds.filter((id) => !staleCompletedQuizIds.has(id));
            await Storage.set({ mentari_completed_quiz_ids: cleanedCompletedIds });
            console.log(`[Mentari] Auto-pruned ${staleCompletedQuizIds.size} uncompleted quiz ID(s) from local storage. Server UNPAM authoritative status: Incomplete.`);
          }
          if (fetchGen !== this._fetchGeneration) return;
          examItemsCollected.sort((a, b) => {
            const rankStatus = (s) => s === "PENDING" ? 0 : s === "SUBMITTED" ? 1 : 2;
            const ds = rankStatus(a.status) - rankStatus(b.status);
            if (ds !== 0) return ds;
            if (a.examType !== b.examType) return a.examType === "UAS" ? -1 : 1;
            return a.courseTitle.localeCompare(b.courseTitle, "id", { sensitivity: "base" });
          });
          this.activeForums = forumItems;
          this.evaluations = evalItems;
          this.examItems = examItemsCollected;
          this.courseDetails = courseDetailsMap;
          this.hasSyncedCourseDetails = true;
          if (studentSourceEntries.length > 0 || list.length === 0) {
            this.students = extractUniqueStudents(studentSourceEntries);
          }
          this._lastSyncedAt = Date.now();
          if (this.isOpen) {
            this._renderForums(forumItems, list);
            this._renderEvaluations(evalItems);
            this._renderCourses(list);
            this._renderStudents(this.students);
            this._renderExamTab();
            this._renderTopBanners();
          }
          const currentToken = await UnpamAuth.getAuthToken();
          const userId = UnpamAuth.getUserIdentifier(currentToken);
          const cacheKey = `mentari_cached_data_${userId}`;
          Storage.set({
            [cacheKey]: {
              courses: list,
              forums: forumItems,
              evaluations: evalItems,
              examItems: this.examItems,
              activeSemesterName: this._activeSemesterName,
              detectedProdi: this._detectedProdi,
              courseDetails: this.courseDetails,
              students: this.students,
              courseForumsMeta: this.courseForumsMeta,
              lastSyncedAt: this._lastSyncedAt,
              updatedAt: Date.now()
            },
            mentari_cached_courses: list,
            mentari_cached_forums: forumItems
          });
        } catch (e) {
          if (!silent && forumContainer && (!this.courses || this.courses.length === 0)) {
            forumContainer.innerHTML = `<div style="text-align:center; padding:30px; color:#ef4444;">Error: ${e.message}</div>`;
            if (courseContainer) courseContainer.innerHTML = `<div style="text-align:center; padding:30px; color:#ef4444;">Error: ${e.message}</div>`;
            if (studentContainer) studentContainer.innerHTML = `<div style="text-align:center; padding:30px; color:#ef4444;">Error: ${e.message}</div>`;
          }
        } finally {
          this._currentFetchPromise = null;
        }
      })();
      return this._currentFetchPromise;
    }
  };
  if (typeof window !== "undefined") {
    new MentariDashboard();
  }
})();
/*! Bundled license information:

jszip/dist/jszip.min.js:
  (*!
  
  JSZip v3.10.2 - A JavaScript class for generating and reading zip files
  <http://stuartk.com/jszip>
  
  (c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
  Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.
  
  JSZip uses the library pako released under the MIT license :
  https://github.com/nodeca/pako/blob/main/LICENSE
  *)
*/
