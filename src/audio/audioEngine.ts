// @ts-nocheck
export function init(__ctx: any): void {
__ctx.ci = {
    KHR_BINARY_GLTF: "KHR_binary_glTF",
    KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
    KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
    KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
    KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
    KHR_MATERIALS_IOR: "KHR_materials_ior",
    KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
    KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
    KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
    KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
    KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
    KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
    KHR_MATERIALS_VOLUME: "KHR_materials_volume",
    KHR_TEXTURE_BASISU: "KHR_texture_basisu",
    KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
    KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
    KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
    EXT_MATERIALS_BUMP: "EXT_materials_bump",
    EXT_TEXTURE_WEBP: "EXT_texture_webp",
    EXT_TEXTURE_AVIF: "EXT_texture_avif",
    EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
    EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing",
};
__ctx.Wm = class {
    constructor(t) {
        ((this.parser = t),
            (this.name = __ctx.ci.KHR_LIGHTS_PUNCTUAL),
            (this.cache = { refs: {}, uses: {} }));
    }
    _markDefs() {
        let t = this.parser, e = this.parser.json.nodes || [];
        for (let i = 0, n = e.length; i < n; i++) {
            let r = e[i];
            r.extensions &&
                r.extensions[this.name] &&
                r.extensions[this.name].light !== void 0 &&
                t._addNodeRef(this.cache, r.extensions[this.name].light);
        }
    }
    _loadLight(t) {
        let e = this.parser, i = "light:" + t, n = e.cache.get(i);
        if (n)
            return n;
        let r = e.json, l = (((r.extensions && r.extensions[this.name]) || {}).lights || [])[t], h, c = new __ctx.Ae(16777215);
        l.color !== void 0 && c.setRGB(l.color[0], l.color[1], l.color[2], __ctx.Cn);
        let f = l.range !== void 0 ? l.range : 0;
        switch (l.type) {
            case "directional":
                ((h = new __ctx.na(c)), h.target.position.set(0, 0, -1), h.add(h.target));
                break;
            case "point":
                ((h = new __ctx.kc(c)), (h.distance = f));
                break;
            case "spot":
                ((h = new __ctx.wo(c)),
                    (h.distance = f),
                    (l.spot = l.spot || {}),
                    (l.spot.innerConeAngle =
                        l.spot.innerConeAngle !== void 0 ? l.spot.innerConeAngle : 0),
                    (l.spot.outerConeAngle =
                        l.spot.outerConeAngle !== void 0
                            ? l.spot.outerConeAngle
                            : Math.PI / 4),
                    (h.angle = l.spot.outerConeAngle),
                    (h.penumbra = 1 - l.spot.innerConeAngle / l.spot.outerConeAngle),
                    h.target.position.set(0, 0, -1),
                    h.add(h.target));
                break;
            default:
                throw new Error("THREE.GLTFLoader: Unexpected light type: " + l.type);
        }
        return (h.position.set(0, 0, 0),
            kr(h, l),
            l.intensity !== void 0 && (h.intensity = l.intensity),
            (h.name = e.createUniqueName(l.name || "light_" + t)),
            (n = Promise.resolve(h)),
            e.cache.add(i, n),
            n);
    }
    getDependency(t, e) {
        if (t === "light")
            return this._loadLight(e);
    }
    createNodeAttachment(t) {
        let e = this, i = this.parser, r = i.json.nodes[t], a = ((r.extensions && r.extensions[this.name]) || {}).light;
        return a === void 0
            ? null
            : this._loadLight(a).then(function (l) {
                return i._getNodeRef(e.cache, a, l);
            });
    }
};
__ctx.qm = class {
    constructor() {
        this.name = __ctx.ci.KHR_MATERIALS_UNLIT;
    }
    getMaterialType() {
        return __ctx.Kn;
    }
    extendParams(t, e, i) {
        let n = [];
        ((t.color = new __ctx.Ae(1, 1, 1)), (t.opacity = 1));
        let r = e.pbrMetallicRoughness;
        if (r) {
            if (Array.isArray(r.baseColorFactor)) {
                let o = r.baseColorFactor;
                (t.color.setRGB(o[0], o[1], o[2], __ctx.Cn), (t.opacity = o[3]));
            }
            r.baseColorTexture !== void 0 &&
                n.push(i.assignTexture(t, "map", r.baseColorTexture, __ctx.Ri));
        }
        return Promise.all(n);
    }
};
__ctx.Gm = class {
    constructor(t) {
        ((this.parser = t), (this.name = __ctx.ci.KHR_MATERIALS_EMISSIVE_STRENGTH));
    }
    extendMaterialParams(t, e) {
        let n = this.parser.json.materials[t];
        if (!n.extensions || !n.extensions[this.name])
            return Promise.resolve();
        let r = n.extensions[this.name].emissiveStrength;
        return (r !== void 0 && (e.emissiveIntensity = r), Promise.resolve());
    }
};
__ctx.Xm = class {
    constructor(t) {
        ((this.parser = t), (this.name = __ctx.ci.KHR_MATERIALS_CLEARCOAT));
    }
    getMaterialType(t) {
        let i = this.parser.json.materials[t];
        return !i.extensions || !i.extensions[this.name] ? null : __ctx.Mn;
    }
    extendMaterialParams(t, e) {
        let i = this.parser, n = i.json.materials[t];
        if (!n.extensions || !n.extensions[this.name])
            return Promise.resolve();
        let r = [], o = n.extensions[this.name];
        if ((o.clearcoatFactor !== void 0 && (e.clearcoat = o.clearcoatFactor),
            o.clearcoatTexture !== void 0 &&
                r.push(i.assignTexture(e, "clearcoatMap", o.clearcoatTexture)),
            o.clearcoatRoughnessFactor !== void 0 &&
                (e.clearcoatRoughness = o.clearcoatRoughnessFactor),
            o.clearcoatRoughnessTexture !== void 0 &&
                r.push(i.assignTexture(e, "clearcoatRoughnessMap", o.clearcoatRoughnessTexture)),
            o.clearcoatNormalTexture !== void 0 &&
                (r.push(i.assignTexture(e, "clearcoatNormalMap", o.clearcoatNormalTexture)),
                    o.clearcoatNormalTexture.scale !== void 0))) {
            let a = o.clearcoatNormalTexture.scale;
            e.clearcoatNormalScale = new __ctx.je(a, a);
        }
        return Promise.all(r);
    }
};
__ctx.jm = class {
    constructor(t) {
        ((this.parser = t), (this.name = __ctx.ci.KHR_MATERIALS_DISPERSION));
    }
    getMaterialType(t) {
        let i = this.parser.json.materials[t];
        return !i.extensions || !i.extensions[this.name] ? null : __ctx.Mn;
    }
    extendMaterialParams(t, e) {
        let n = this.parser.json.materials[t];
        if (!n.extensions || !n.extensions[this.name])
            return Promise.resolve();
        let r = n.extensions[this.name];
        return ((e.dispersion = r.dispersion !== void 0 ? r.dispersion : 0),
            Promise.resolve());
    }
};
__ctx.Ym = class {
    constructor(t) {
        ((this.parser = t), (this.name = __ctx.ci.KHR_MATERIALS_IRIDESCENCE));
    }
    getMaterialType(t) {
        let i = this.parser.json.materials[t];
        return !i.extensions || !i.extensions[this.name] ? null : __ctx.Mn;
    }
    extendMaterialParams(t, e) {
        let i = this.parser, n = i.json.materials[t];
        if (!n.extensions || !n.extensions[this.name])
            return Promise.resolve();
        let r = [], o = n.extensions[this.name];
        return (o.iridescenceFactor !== void 0 &&
            (e.iridescence = o.iridescenceFactor),
            o.iridescenceTexture !== void 0 &&
                r.push(i.assignTexture(e, "iridescenceMap", o.iridescenceTexture)),
            o.iridescenceIor !== void 0 && (e.iridescenceIOR = o.iridescenceIor),
            e.iridescenceThicknessRange === void 0 &&
                (e.iridescenceThicknessRange = [100, 400]),
            o.iridescenceThicknessMinimum !== void 0 &&
                (e.iridescenceThicknessRange[0] = o.iridescenceThicknessMinimum),
            o.iridescenceThicknessMaximum !== void 0 &&
                (e.iridescenceThicknessRange[1] = o.iridescenceThicknessMaximum),
            o.iridescenceThicknessTexture !== void 0 &&
                r.push(i.assignTexture(e, "iridescenceThicknessMap", o.iridescenceThicknessTexture)),
            Promise.all(r));
    }
};
__ctx.Km = class {
    constructor(t) {
        ((this.parser = t), (this.name = __ctx.ci.KHR_MATERIALS_SHEEN));
    }
    getMaterialType(t) {
        let i = this.parser.json.materials[t];
        return !i.extensions || !i.extensions[this.name] ? null : __ctx.Mn;
    }
    extendMaterialParams(t, e) {
        let i = this.parser, n = i.json.materials[t];
        if (!n.extensions || !n.extensions[this.name])
            return Promise.resolve();
        let r = [];
        ((e.sheenColor = new __ctx.Ae(0, 0, 0)),
            (e.sheenRoughness = 0),
            (e.sheen = 1));
        let o = n.extensions[this.name];
        if (o.sheenColorFactor !== void 0) {
            let a = o.sheenColorFactor;
            e.sheenColor.setRGB(a[0], a[1], a[2], __ctx.Cn);
        }
        return (o.sheenRoughnessFactor !== void 0 &&
            (e.sheenRoughness = o.sheenRoughnessFactor),
            o.sheenColorTexture !== void 0 &&
                r.push(i.assignTexture(e, "sheenColorMap", o.sheenColorTexture, __ctx.Ri)),
            o.sheenRoughnessTexture !== void 0 &&
                r.push(i.assignTexture(e, "sheenRoughnessMap", o.sheenRoughnessTexture)),
            Promise.all(r));
    }
};
__ctx.Zm = class {
    constructor(t) {
        ((this.parser = t), (this.name = __ctx.ci.KHR_MATERIALS_TRANSMISSION));
    }
    getMaterialType(t) {
        let i = this.parser.json.materials[t];
        return !i.extensions || !i.extensions[this.name] ? null : __ctx.Mn;
    }
    extendMaterialParams(t, e) {
        let i = this.parser, n = i.json.materials[t];
        if (!n.extensions || !n.extensions[this.name])
            return Promise.resolve();
        let r = [], o = n.extensions[this.name];
        return (o.transmissionFactor !== void 0 &&
            (e.transmission = o.transmissionFactor),
            o.transmissionTexture !== void 0 &&
                r.push(i.assignTexture(e, "transmissionMap", o.transmissionTexture)),
            Promise.all(r));
    }
};
__ctx.Jm = class {
    constructor(t) {
        ((this.parser = t), (this.name = __ctx.ci.KHR_MATERIALS_VOLUME));
    }
    getMaterialType(t) {
        let i = this.parser.json.materials[t];
        return !i.extensions || !i.extensions[this.name] ? null : __ctx.Mn;
    }
    extendMaterialParams(t, e) {
        let i = this.parser, n = i.json.materials[t];
        if (!n.extensions || !n.extensions[this.name])
            return Promise.resolve();
        let r = [], o = n.extensions[this.name];
        ((e.thickness = o.thicknessFactor !== void 0 ? o.thicknessFactor : 0),
            o.thicknessTexture !== void 0 &&
                r.push(i.assignTexture(e, "thicknessMap", o.thicknessTexture)),
            (e.attenuationDistance = o.attenuationDistance || 1 / 0));
        let a = o.attenuationColor || [1, 1, 1];
        return ((e.attenuationColor = new __ctx.Ae().setRGB(a[0], a[1], a[2], __ctx.Cn)),
            Promise.all(r));
    }
};
__ctx.Qm = class {
    constructor(t) {
        ((this.parser = t), (this.name = __ctx.ci.KHR_MATERIALS_IOR));
    }
    getMaterialType(t) {
        let i = this.parser.json.materials[t];
        return !i.extensions || !i.extensions[this.name] ? null : __ctx.Mn;
    }
    extendMaterialParams(t, e) {
        let n = this.parser.json.materials[t];
        if (!n.extensions || !n.extensions[this.name])
            return Promise.resolve();
        let r = n.extensions[this.name];
        return ((e.ior = r.ior !== void 0 ? r.ior : 1.5), Promise.resolve());
    }
};
__ctx.$m = class {
    constructor(t) {
        ((this.parser = t), (this.name = __ctx.ci.KHR_MATERIALS_SPECULAR));
    }
    getMaterialType(t) {
        let i = this.parser.json.materials[t];
        return !i.extensions || !i.extensions[this.name] ? null : __ctx.Mn;
    }
    extendMaterialParams(t, e) {
        let i = this.parser, n = i.json.materials[t];
        if (!n.extensions || !n.extensions[this.name])
            return Promise.resolve();
        let r = [], o = n.extensions[this.name];
        ((e.specularIntensity =
            o.specularFactor !== void 0 ? o.specularFactor : 1),
            o.specularTexture !== void 0 &&
                r.push(i.assignTexture(e, "specularIntensityMap", o.specularTexture)));
        let a = o.specularColorFactor || [1, 1, 1];
        return ((e.specularColor = new __ctx.Ae().setRGB(a[0], a[1], a[2], __ctx.Cn)),
            o.specularColorTexture !== void 0 &&
                r.push(i.assignTexture(e, "specularColorMap", o.specularColorTexture, __ctx.Ri)),
            Promise.all(r));
    }
};
__ctx.t1 = class {
    constructor(t) {
        ((this.parser = t), (this.name = __ctx.ci.EXT_MATERIALS_BUMP));
    }
    getMaterialType(t) {
        let i = this.parser.json.materials[t];
        return !i.extensions || !i.extensions[this.name] ? null : __ctx.Mn;
    }
    extendMaterialParams(t, e) {
        let i = this.parser, n = i.json.materials[t];
        if (!n.extensions || !n.extensions[this.name])
            return Promise.resolve();
        let r = [], o = n.extensions[this.name];
        return ((e.bumpScale = o.bumpFactor !== void 0 ? o.bumpFactor : 1),
            o.bumpTexture !== void 0 &&
                r.push(i.assignTexture(e, "bumpMap", o.bumpTexture)),
            Promise.all(r));
    }
};
__ctx.e1 = class {
    constructor(t) {
        ((this.parser = t), (this.name = __ctx.ci.KHR_MATERIALS_ANISOTROPY));
    }
    getMaterialType(t) {
        let i = this.parser.json.materials[t];
        return !i.extensions || !i.extensions[this.name] ? null : __ctx.Mn;
    }
    extendMaterialParams(t, e) {
        let i = this.parser, n = i.json.materials[t];
        if (!n.extensions || !n.extensions[this.name])
            return Promise.resolve();
        let r = [], o = n.extensions[this.name];
        return (o.anisotropyStrength !== void 0 &&
            (e.anisotropy = o.anisotropyStrength),
            o.anisotropyRotation !== void 0 &&
                (e.anisotropyRotation = o.anisotropyRotation),
            o.anisotropyTexture !== void 0 &&
                r.push(i.assignTexture(e, "anisotropyMap", o.anisotropyTexture)),
            Promise.all(r));
    }
};
__ctx.i1 = class {
    constructor(t) {
        ((this.parser = t), (this.name = __ctx.ci.KHR_TEXTURE_BASISU));
    }
    loadTexture(t) {
        let e = this.parser, i = e.json, n = i.textures[t];
        if (!n.extensions || !n.extensions[this.name])
            return null;
        let r = n.extensions[this.name], o = e.options.ktx2Loader;
        if (!o) {
            if (i.extensionsRequired &&
                i.extensionsRequired.indexOf(this.name) >= 0)
                throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
            return null;
        }
        return e.loadTextureImage(t, r.source, o);
    }
};
__ctx.n1 = class {
    constructor(t) {
        ((this.parser = t), (this.name = __ctx.ci.EXT_TEXTURE_WEBP));
    }
    loadTexture(t) {
        let e = this.name, i = this.parser, n = i.json, r = n.textures[t];
        if (!r.extensions || !r.extensions[e])
            return null;
        let o = r.extensions[e], a = n.images[o.source], l = i.textureLoader;
        if (a.uri) {
            let h = i.options.manager.getHandler(a.uri);
            h !== null && (l = h);
        }
        return i.loadTextureImage(t, o.source, l);
    }
};
__ctx.s1 = class {
    constructor(t) {
        ((this.parser = t), (this.name = __ctx.ci.EXT_TEXTURE_AVIF));
    }
    loadTexture(t) {
        let e = this.name, i = this.parser, n = i.json, r = n.textures[t];
        if (!r.extensions || !r.extensions[e])
            return null;
        let o = r.extensions[e], a = n.images[o.source], l = i.textureLoader;
        if (a.uri) {
            let h = i.options.manager.getHandler(a.uri);
            h !== null && (l = h);
        }
        return i.loadTextureImage(t, o.source, l);
    }
};
__ctx.r1 = class {
    constructor(t) {
        ((this.name = __ctx.ci.EXT_MESHOPT_COMPRESSION), (this.parser = t));
    }
    loadBufferView(t) {
        let e = this.parser.json, i = e.bufferViews[t];
        if (i.extensions && i.extensions[this.name]) {
            let n = i.extensions[this.name], r = this.parser.getDependency("buffer", n.buffer), o = this.parser.options.meshoptDecoder;
            if (!o || !o.supported) {
                if (e.extensionsRequired &&
                    e.extensionsRequired.indexOf(this.name) >= 0)
                    throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
                return null;
            }
            return r.then(function (a) {
                let l = n.byteOffset || 0, h = n.byteLength || 0, c = n.count, f = n.byteStride, u = new Uint8Array(a, l, h);
                return o.decodeGltfBufferAsync
                    ? o
                        .decodeGltfBufferAsync(c, f, u, n.mode, n.filter)
                        .then(function (p) {
                        return p.buffer;
                    })
                    : o.ready.then(function () {
                        let p = new ArrayBuffer(c * f);
                        return (o.decodeGltfBuffer(new Uint8Array(p), c, f, u, n.mode, n.filter),
                            p);
                    });
            });
        }
        else
            return null;
    }
};
__ctx.o1 = class {
    constructor(t) {
        ((this.name = __ctx.ci.EXT_MESH_GPU_INSTANCING), (this.parser = t));
    }
    createNodeMesh(t) {
        let e = this.parser.json, i = e.nodes[t];
        if (!i.extensions || !i.extensions[this.name] || i.mesh === void 0)
            return null;
        let n = e.meshes[i.mesh];
        for (let h of n.primitives)
            if (h.mode !== Ps.TRIANGLES &&
                h.mode !== Ps.TRIANGLE_STRIP &&
                h.mode !== Ps.TRIANGLE_FAN &&
                h.mode !== void 0)
                return null;
        let o = i.extensions[this.name].attributes, a = [], l = {};
        for (let h in o)
            a.push(this.parser
                .getDependency("accessor", o[h])
                .then((c) => ((l[h] = c), l[h])));
        return a.length < 1
            ? null
            : (a.push(this.parser.createNodeMesh(t)),
                Promise.all(a).then((h) => {
                    let c = h.pop(), f = c.isGroup ? c.children : [c], u = h[0].count, p = [];
                    for (let g of f) {
                        let m = new __ctx.Pe(), d = new __ctx._t(), v = new __ctx.vi(), x = new __ctx._t(1, 1, 1), b = new __ctx.Zn(g.geometry, g.material, u);
                        for (let y = 0; y < u; y++)
                            (l.TRANSLATION && d.fromBufferAttribute(l.TRANSLATION, y),
                                l.ROTATION && v.fromBufferAttribute(l.ROTATION, y),
                                l.SCALE && x.fromBufferAttribute(l.SCALE, y),
                                b.setMatrixAt(y, m.compose(d, v, x)));
                        for (let y in l)
                            if (y === "_COLOR_0") {
                                let w = l[y];
                                b.instanceColor = new __ctx.ui(w.array, w.itemSize, w.normalized);
                            }
                            else
                                y !== "TRANSLATION" &&
                                    y !== "ROTATION" &&
                                    y !== "SCALE" &&
                                    g.geometry.setAttribute(y, l[y]);
                        (__ctx.Vi.prototype.copy.call(b, g),
                            this.parser.assignFinalMaterial(b),
                            p.push(b));
                    }
                    return c.isGroup ? (c.clear(), c.add(...p), c) : p[0];
                }));
    }
};
__ctx.$y = "glTF";
var Mh = 12, Ky = { JSON: 1313821514, BIN: 5130562 };
__ctx.a1 = class {
    constructor(t) {
        ((this.name = __ctx.ci.KHR_BINARY_GLTF),
            (this.content = null),
            (this.body = null));
        let e = new DataView(t, 0, Mh), i = new TextDecoder();
        if (((this.header = {
            magic: i.decode(new Uint8Array(t.slice(0, 4))),
            version: e.getUint32(4, !0),
            length: e.getUint32(8, !0),
        }),
            this.header.magic !== __ctx.$y))
            throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
        if (this.header.version < 2)
            throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
        let n = this.header.length - Mh, r = new DataView(t, Mh), o = 0;
        for (; o < n;) {
            let a = r.getUint32(o, !0);
            o += 4;
            let l = r.getUint32(o, !0);
            if (((o += 4), l === Ky.JSON)) {
                let h = new Uint8Array(t, Mh + o, a);
                this.content = i.decode(h);
            }
            else if (l === Ky.BIN) {
                let h = Mh + o;
                this.body = t.slice(h, h + a);
            }
            o += a;
        }
        if (this.content === null)
            throw new Error("THREE.GLTFLoader: JSON content not found.");
    }
};
__ctx.l1 = class {
    constructor(t, e) {
        if (!e)
            throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
        ((this.name = __ctx.ci.KHR_DRACO_MESH_COMPRESSION),
            (this.json = t),
            (this.dracoLoader = e),
            this.dracoLoader.preload());
    }
    decodePrimitive(t, e) {
        let i = this.json, n = this.dracoLoader, r = t.extensions[this.name].bufferView, o = t.extensions[this.name].attributes, a = {}, l = {}, h = {};
        for (let c in o) {
            let f = u1[c] || c.toLowerCase();
            a[f] = o[c];
        }
        for (let c in t.attributes) {
            let f = u1[c] || c.toLowerCase();
            if (o[c] !== void 0) {
                let u = i.accessors[t.attributes[c]], p = Yl[u.componentType];
                ((h[f] = p.name), (l[f] = u.normalized === !0));
            }
        }
        return e.getDependency("bufferView", r).then(function (c) {
            return new Promise(function (f, u) {
                n.decodeDracoFile(c, function (p) {
                    for (let g in p.attributes) {
                        let m = p.attributes[g], d = l[g];
                        d !== void 0 && (m.normalized = d);
                    }
                    f(p);
                }, a, h, __ctx.Cn, u);
            });
        });
    }
};
__ctx.c1 = class {
    constructor() {
        this.name = __ctx.ci.KHR_TEXTURE_TRANSFORM;
    }
    extendTexture(t, e) {
        return (((e.texCoord === void 0 || e.texCoord === t.channel) &&
            e.offset === void 0 &&
            e.rotation === void 0 &&
            e.scale === void 0) ||
            ((t = t.clone()),
                e.texCoord !== void 0 && (t.channel = e.texCoord),
                e.offset !== void 0 && t.offset.fromArray(e.offset),
                e.rotation !== void 0 && (t.rotation = e.rotation),
                e.scale !== void 0 && t.repeat.fromArray(e.scale),
                (t.needsUpdate = !0)),
            t);
    }
};
__ctx.h1 = class {
    constructor() {
        this.name = __ctx.ci.KHR_MESH_QUANTIZATION;
    }
};
var Bd = class extends __ctx.qr {
    constructor(t, e, i, n) {
        super(t, e, i, n);
    }
    copySampleValue_(t) {
        let e = this.resultBuffer, i = this.sampleValues, n = this.valueSize, r = t * n * 3 + n;
        for (let o = 0; o !== n; o++)
            e[o] = i[r + o];
        return e;
    }
    interpolate_(t, e, i, n) {
        let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = a * 2, h = a * 3, c = n - e, f = (i - e) / c, u = f * f, p = u * f, g = t * h, m = g - h, d = -2 * p + 3 * u, v = p - u, x = 1 - d, b = v - u + f;
        for (let y = 0; y !== a; y++) {
            let w = o[m + y + a], S = o[m + y + l] * c, M = o[g + y + a], _ = o[g + y] * c;
            r[y] = x * w + b * S + d * M + v * _;
        }
        return r;
    }
}, FA = new __ctx.vi(), f1 = class extends Bd {
    interpolate_(t, e, i, n) {
        let r = super.interpolate_(t, e, i, n);
        return (FA.fromArray(r).normalize().toArray(r), r);
    }
}, Ps = {
    FLOAT: 5126,
    FLOAT_MAT3: 35675,
    FLOAT_MAT4: 35676,
    FLOAT_VEC2: 35664,
    FLOAT_VEC3: 35665,
    FLOAT_VEC4: 35666,
    LINEAR: 9729,
    REPEAT: 10497,
    SAMPLER_2D: 35678,
    POINTS: 0,
    LINES: 1,
    LINE_LOOP: 2,
    LINE_STRIP: 3,
    TRIANGLES: 4,
    TRIANGLE_STRIP: 5,
    TRIANGLE_FAN: 6,
    UNSIGNED_BYTE: 5121,
    UNSIGNED_SHORT: 5123,
}, Yl = {
    5120: Int8Array,
    5121: Uint8Array,
    5122: Int16Array,
    5123: Uint16Array,
    5125: Uint32Array,
    5126: Float32Array,
}, Zy = { 9728: __ctx.sn, 9729: __ctx.fi, 9984: __ctx.Sf, 9985: __ctx.nl, 9986: __ctx.oa, 9987: __ctx.Pi }, Jy = { 33071: __ctx.es, 33648: __ctx.Va, 10497: __ctx.gn }, Bm = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 }, u1 = {
    POSITION: "position",
    NORMAL: "normal",
    TANGENT: "tangent",
    TEXCOORD_0: "uv",
    TEXCOORD_1: "uv1",
    TEXCOORD_2: "uv2",
    TEXCOORD_3: "uv3",
    COLOR_0: "color",
    WEIGHTS_0: "skinWeight",
    JOINTS_0: "skinIndex",
}, Uo = {
    scale: "scale",
    translation: "position",
    rotation: "quaternion",
    weights: "morphTargetInfluences",
}, PA = { CUBICSPLINE: void 0, LINEAR: __ctx.Ko, STEP: __ctx.Yo }, Hm = { OPAQUE: "OPAQUE", MASK: "MASK", BLEND: "BLEND" };
function DA(s) {
    return (s.DefaultMaterial === void 0 &&
        (s.DefaultMaterial = new __ctx.rn({
            color: 16777215,
            emissive: 0,
            metalness: 1,
            roughness: 1,
            transparent: !1,
            depthTest: !0,
            side: __ctx.ps,
        })),
        s.DefaultMaterial);
}
function Sa(s, t, e) {
    for (let i in e.extensions)
        s[i] === void 0 &&
            ((t.userData.gltfExtensions = t.userData.gltfExtensions || {}),
                (t.userData.gltfExtensions[i] = e.extensions[i]));
}
function kr(s, t) {
    t.extras !== void 0 &&
        (typeof t.extras == "object"
            ? Object.assign(s.userData, t.extras)
            : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + t.extras));
}
function NA(s, t, e) {
    let i = !1, n = !1, r = !1;
    for (let h = 0, c = t.length; h < c; h++) {
        let f = t[h];
        if ((f.POSITION !== void 0 && (i = !0),
            f.NORMAL !== void 0 && (n = !0),
            f.COLOR_0 !== void 0 && (r = !0),
            i && n && r))
            break;
    }
    if (!i && !n && !r)
        return Promise.resolve(s);
    let o = [], a = [], l = [];
    for (let h = 0, c = t.length; h < c; h++) {
        let f = t[h];
        if (i) {
            let u = f.POSITION !== void 0
                ? e.getDependency("accessor", f.POSITION)
                : s.attributes.position;
            o.push(u);
        }
        if (n) {
            let u = f.NORMAL !== void 0
                ? e.getDependency("accessor", f.NORMAL)
                : s.attributes.normal;
            a.push(u);
        }
        if (r) {
            let u = f.COLOR_0 !== void 0
                ? e.getDependency("accessor", f.COLOR_0)
                : s.attributes.color;
            l.push(u);
        }
    }
    return Promise.all([Promise.all(o), Promise.all(a), Promise.all(l)]).then(function (h) {
        let c = h[0], f = h[1], u = h[2];
        return (i && (s.morphAttributes.position = c),
            n && (s.morphAttributes.normal = f),
            r && (s.morphAttributes.color = u),
            (s.morphTargetsRelative = !0),
            s);
    });
}
function OA(s, t) {
    if ((s.updateMorphTargets(), t.weights !== void 0))
        for (let e = 0, i = t.weights.length; e < i; e++)
            s.morphTargetInfluences[e] = t.weights[e];
    if (t.extras && Array.isArray(t.extras.targetNames)) {
        let e = t.extras.targetNames;
        if (s.morphTargetInfluences.length === e.length) {
            s.morphTargetDictionary = {};
            for (let i = 0, n = e.length; i < n; i++)
                s.morphTargetDictionary[e[i]] = i;
        }
        else
            console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
    }
}
function UA(s) {
    let t, e = s.extensions && s.extensions[__ctx.ci.KHR_DRACO_MESH_COMPRESSION];
    if ((e
        ? (t =
            "draco:" + e.bufferView + ":" + e.indices + ":" + Vm(e.attributes))
        : (t = s.indices + ":" + Vm(s.attributes) + ":" + s.mode),
        s.targets !== void 0))
        for (let i = 0, n = s.targets.length; i < n; i++)
            t += ":" + Vm(s.targets[i]);
    return t;
}
function Vm(s) {
    let t = "", e = Object.keys(s).sort();
    for (let i = 0, n = e.length; i < n; i++)
        t += e[i] + ":" + s[e[i]] + ";";
    return t;
}
function d1(s) {
    switch (s) {
        case Int8Array:
            return 1 / 127;
        case Uint8Array:
            return 1 / 255;
        case Int16Array:
            return 1 / 32767;
        case Uint16Array:
            return 1 / 65535;
        default:
            throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
    }
}
function BA(s) {
    return s.search(/\.jpe?g($|\?)/i) > 0 ||
        s.search(/^data\:image\/jpeg/) === 0
        ? "image/jpeg"
        : s.search(/\.webp($|\?)/i) > 0 || s.search(/^data\:image\/webp/) === 0
            ? "image/webp"
            : s.search(/\.ktx2($|\?)/i) > 0 || s.search(/^data\:image\/ktx2/) === 0
                ? "image/ktx2"
                : "image/png";
}
var HA = new __ctx.Pe();
__ctx.p1 = class {
    constructor(t = {}, e = {}) {
        ((this.json = t),
            (this.extensions = {}),
            (this.plugins = {}),
            (this.options = e),
            (this.cache = new __ctx.zA()),
            (this.associations = new Map()),
            (this.primitiveCache = {}),
            (this.nodeCache = {}),
            (this.meshCache = { refs: {}, uses: {} }),
            (this.cameraCache = { refs: {}, uses: {} }),
            (this.lightCache = { refs: {}, uses: {} }),
            (this.sourceCache = {}),
            (this.textureCache = {}),
            (this.nodeNamesUsed = {}));
        let i = !1, n = -1, r = !1, o = -1;
        if (typeof navigator < "u") {
            let a = navigator.userAgent;
            i = /^((?!chrome|android).)*safari/i.test(a) === !0;
            let l = a.match(/Version\/(\d+)/);
            ((n = i && l ? parseInt(l[1], 10) : -1),
                (r = a.indexOf("Firefox") > -1),
                (o = r ? a.match(/Firefox\/([0-9]+)\./)[1] : -1));
        }
        (typeof createImageBitmap > "u" || (i && n < 17) || (r && o < 98)
            ? (this.textureLoader = new __ctx.Ac(this.options.manager))
            : (this.textureLoader = new __ctx.Cc(this.options.manager)),
            this.textureLoader.setCrossOrigin(this.options.crossOrigin),
            this.textureLoader.setRequestHeader(this.options.requestHeader),
            (this.fileLoader = new __ctx.tl(this.options.manager)),
            this.fileLoader.setResponseType("arraybuffer"),
            this.options.crossOrigin === "use-credentials" &&
                this.fileLoader.setWithCredentials(!0));
    }
    setExtensions(t) {
        this.extensions = t;
    }
    setPlugins(t) {
        this.plugins = t;
    }
    parse(t, e) {
        let i = this, n = this.json, r = this.extensions;
        (this.cache.removeAll(),
            (this.nodeCache = {}),
            this._invokeAll(function (o) {
                return o._markDefs && o._markDefs();
            }),
            Promise.all(this._invokeAll(function (o) {
                return o.beforeRoot && o.beforeRoot();
            }))
                .then(function () {
                return Promise.all([
                    i.getDependencies("scene"),
                    i.getDependencies("animation"),
                    i.getDependencies("camera"),
                ]);
            })
                .then(function (o) {
                let a = {
                    scene: o[0][n.scene || 0],
                    scenes: o[0],
                    animations: o[1],
                    cameras: o[2],
                    asset: n.asset,
                    parser: i,
                    userData: {},
                };
                return (Sa(r, a, n),
                    kr(a, n),
                    Promise.all(i._invokeAll(function (l) {
                        return l.afterRoot && l.afterRoot(a);
                    })).then(function () {
                        for (let l of a.scenes)
                            l.updateMatrixWorld();
                        t(a);
                    }));
            })
                .catch(e));
    }
    _markDefs() {
        let t = this.json.nodes || [], e = this.json.skins || [], i = this.json.meshes || [];
        for (let n = 0, r = e.length; n < r; n++) {
            let o = e[n].joints;
            for (let a = 0, l = o.length; a < l; a++)
                t[o[a]].isBone = !0;
        }
        for (let n = 0, r = t.length; n < r; n++) {
            let o = t[n];
            (o.mesh !== void 0 &&
                (this._addNodeRef(this.meshCache, o.mesh),
                    o.skin !== void 0 && (i[o.mesh].isSkinnedMesh = !0)),
                o.camera !== void 0 &&
                    this._addNodeRef(this.cameraCache, o.camera));
        }
    }
    _addNodeRef(t, e) {
        e !== void 0 &&
            (t.refs[e] === void 0 && (t.refs[e] = t.uses[e] = 0), t.refs[e]++);
    }
    _getNodeRef(t, e, i) {
        if (t.refs[e] <= 1)
            return i;
        let n = i.clone(), r = (o, a) => {
            let l = this.associations.get(o);
            l != null && this.associations.set(a, l);
            for (let [h, c] of o.children.entries())
                r(c, a.children[h]);
        };
        return (r(i, n), (n.name += "_instance_" + t.uses[e]++), n);
    }
    _invokeOne(t) {
        let e = Object.values(this.plugins);
        e.push(this);
        for (let i = 0; i < e.length; i++) {
            let n = t(e[i]);
            if (n)
                return n;
        }
        return null;
    }
    _invokeAll(t) {
        let e = Object.values(this.plugins);
        e.unshift(this);
        let i = [];
        for (let n = 0; n < e.length; n++) {
            let r = t(e[n]);
            r && i.push(r);
        }
        return i;
    }
    getDependency(t, e) {
        let i = t + ":" + e, n = this.cache.get(i);
        if (!n) {
            switch (t) {
                case "scene":
                    n = this.loadScene(e);
                    break;
                case "node":
                    n = this._invokeOne(function (r) {
                        return r.loadNode && r.loadNode(e);
                    });
                    break;
                case "mesh":
                    n = this._invokeOne(function (r) {
                        return r.loadMesh && r.loadMesh(e);
                    });
                    break;
                case "accessor":
                    n = this.loadAccessor(e);
                    break;
                case "bufferView":
                    n = this._invokeOne(function (r) {
                        return r.loadBufferView && r.loadBufferView(e);
                    });
                    break;
                case "buffer":
                    n = this.loadBuffer(e);
                    break;
                case "material":
                    n = this._invokeOne(function (r) {
                        return r.loadMaterial && r.loadMaterial(e);
                    });
                    break;
                case "texture":
                    n = this._invokeOne(function (r) {
                        return r.loadTexture && r.loadTexture(e);
                    });
                    break;
                case "skin":
                    n = this.loadSkin(e);
                    break;
                case "animation":
                    n = this._invokeOne(function (r) {
                        return r.loadAnimation && r.loadAnimation(e);
                    });
                    break;
                case "camera":
                    n = this.loadCamera(e);
                    break;
                default:
                    if (((n = this._invokeOne(function (r) {
                        return r != this && r.getDependency && r.getDependency(t, e);
                    })),
                        !n))
                        throw new Error("Unknown type: " + t);
                    break;
            }
            this.cache.add(i, n);
        }
        return n;
    }
    getDependencies(t) {
        let e = this.cache.get(t);
        if (!e) {
            let i = this, n = this.json[t + (t === "mesh" ? "es" : "s")] || [];
            ((e = Promise.all(n.map(function (r, o) {
                return i.getDependency(t, o);
            }))),
                this.cache.add(t, e));
        }
        return e;
    }
    loadBuffer(t) {
        let e = this.json.buffers[t], i = this.fileLoader;
        if (e.type && e.type !== "arraybuffer")
            throw new Error("THREE.GLTFLoader: " + e.type + " buffer type is not supported.");
        if (e.uri === void 0 && t === 0)
            return Promise.resolve(this.extensions[__ctx.ci.KHR_BINARY_GLTF].body);
        let n = this.options;
        return new Promise(function (r, o) {
            i.load(__ctx.Yr.resolveURL(e.uri, n.path), r, void 0, function () {
                o(new Error('THREE.GLTFLoader: Failed to load buffer "' + e.uri + '".'));
            });
        });
    }
    loadBufferView(t) {
        let e = this.json.bufferViews[t];
        return this.getDependency("buffer", e.buffer).then(function (i) {
            let n = e.byteLength || 0, r = e.byteOffset || 0;
            return i.slice(r, r + n);
        });
    }
    loadAccessor(t) {
        let e = this, i = this.json, n = this.json.accessors[t];
        if (n.bufferView === void 0 && n.sparse === void 0) {
            let o = Bm[n.type], a = Yl[n.componentType], l = n.normalized === !0, h = new a(n.count * o);
            return Promise.resolve(new __ctx.qe(h, o, l));
        }
        let r = [];
        return (n.bufferView !== void 0
            ? r.push(this.getDependency("bufferView", n.bufferView))
            : r.push(null),
            n.sparse !== void 0 &&
                (r.push(this.getDependency("bufferView", n.sparse.indices.bufferView)),
                    r.push(this.getDependency("bufferView", n.sparse.values.bufferView))),
            Promise.all(r).then(function (o) {
                let a = o[0], l = Bm[n.type], h = Yl[n.componentType], c = h.BYTES_PER_ELEMENT, f = c * l, u = n.byteOffset || 0, p = n.bufferView !== void 0
                    ? i.bufferViews[n.bufferView].byteStride
                    : void 0, g = n.normalized === !0, m, d;
                if (p && p !== f) {
                    let v = Math.floor(u / p), x = "InterleavedBuffer:" +
                        n.bufferView +
                        ":" +
                        n.componentType +
                        ":" +
                        v +
                        ":" +
                        n.count, b = e.cache.get(x);
                    (b ||
                        ((m = new h(a, v * p, (n.count * p) / c)),
                            (b = new __ctx.xo(m, p / c)),
                            e.cache.add(x, b)),
                        (d = new __ctx.Wr(b, l, (u % p) / c, g)));
                }
                else
                    (a === null
                        ? (m = new h(n.count * l))
                        : (m = new h(a, u, n.count * l)),
                        (d = new __ctx.qe(m, l, g)));
                if (n.sparse !== void 0) {
                    let v = Bm.SCALAR, x = Yl[n.sparse.indices.componentType], b = n.sparse.indices.byteOffset || 0, y = n.sparse.values.byteOffset || 0, w = new x(o[1], b, n.sparse.count * v), S = new h(o[2], y, n.sparse.count * l);
                    (a !== null &&
                        (d = new __ctx.qe(d.array.slice(), d.itemSize, d.normalized)),
                        (d.normalized = !1));
                    for (let M = 0, _ = w.length; M < _; M++) {
                        let T = w[M];
                        if ((d.setX(T, S[M * l]),
                            l >= 2 && d.setY(T, S[M * l + 1]),
                            l >= 3 && d.setZ(T, S[M * l + 2]),
                            l >= 4 && d.setW(T, S[M * l + 3]),
                            l >= 5))
                            throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
                    }
                    d.normalized = g;
                }
                return d;
            }));
    }
    loadTexture(t) {
        let e = this.json, i = this.options, r = e.textures[t].source, o = e.images[r], a = this.textureLoader;
        if (o.uri) {
            let l = i.manager.getHandler(o.uri);
            l !== null && (a = l);
        }
        return this.loadTextureImage(t, r, a);
    }
    loadTextureImage(t, e, i) {
        let n = this, r = this.json, o = r.textures[t], a = r.images[e], l = (a.uri || a.bufferView) + ":" + o.sampler;
        if (this.textureCache[l])
            return this.textureCache[l];
        let h = this.loadImageSource(e, i)
            .then(function (c) {
            ((c.flipY = !1),
                (c.name = o.name || a.name || ""),
                c.name === "" &&
                    typeof a.uri == "string" &&
                    a.uri.startsWith("data:image/") === !1 &&
                    (c.name = a.uri));
            let u = (r.samplers || {})[o.sampler] || {};
            return ((c.magFilter = Zy[u.magFilter] || __ctx.fi),
                (c.minFilter = Zy[u.minFilter] || __ctx.Pi),
                (c.wrapS = Jy[u.wrapS] || __ctx.gn),
                (c.wrapT = Jy[u.wrapT] || __ctx.gn),
                (c.generateMipmaps =
                    !c.isCompressedTexture &&
                        c.minFilter !== __ctx.sn &&
                        c.minFilter !== __ctx.fi),
                n.associations.set(c, { textures: t }),
                c);
        })
            .catch(function () {
            return null;
        });
        return ((this.textureCache[l] = h), h);
    }
    loadImageSource(t, e) {
        let i = this, n = this.json, r = this.options;
        if (this.sourceCache[t] !== void 0)
            return this.sourceCache[t].then((f) => f.clone());
        let o = n.images[t], a = self.URL || self.webkitURL, l = o.uri || "", h = !1;
        if (o.bufferView !== void 0)
            l = i.getDependency("bufferView", o.bufferView).then(function (f) {
                h = !0;
                let u = new Blob([f], { type: o.mimeType });
                return ((l = a.createObjectURL(u)), l);
            });
        else if (o.uri === void 0)
            throw new Error("THREE.GLTFLoader: Image " + t + " is missing URI and bufferView");
        let c = Promise.resolve(l)
            .then(function (f) {
            return new Promise(function (u, p) {
                let g = u;
                (e.isImageBitmapLoader === !0 &&
                    (g = function (m) {
                        let d = new __ctx.en(m);
                        ((d.needsUpdate = !0), u(d));
                    }),
                    e.load(__ctx.Yr.resolveURL(f, r.path), g, void 0, p));
            });
        })
            .then(function (f) {
            return (h === !0 && a.revokeObjectURL(l),
                kr(f, o),
                (f.userData.mimeType = o.mimeType || BA(o.uri)),
                f);
        })
            .catch(function (f) {
            throw (console.error("THREE.GLTFLoader: Couldn't load texture", l),
                f);
        });
        return ((this.sourceCache[t] = c), c);
    }
    assignTexture(t, e, i, n) {
        let r = this;
        return this.getDependency("texture", i.index).then(function (o) {
            if (!o)
                return null;
            if ((i.texCoord !== void 0 &&
                i.texCoord > 0 &&
                ((o = o.clone()), (o.channel = i.texCoord)),
                r.extensions[__ctx.ci.KHR_TEXTURE_TRANSFORM])) {
                let a = i.extensions !== void 0
                    ? i.extensions[__ctx.ci.KHR_TEXTURE_TRANSFORM]
                    : void 0;
                if (a) {
                    let l = r.associations.get(o);
                    ((o = r.extensions[__ctx.ci.KHR_TEXTURE_TRANSFORM].extendTexture(o, a)),
                        r.associations.set(o, l));
                }
            }
            return (n !== void 0 && (o.colorSpace = n), (t[e] = o), o);
        });
    }
    assignFinalMaterial(t) {
        let e = t.geometry, i = t.material, n = e.attributes.tangent === void 0, r = e.attributes.color !== void 0, o = e.attributes.normal === void 0;
        if (t.isPoints) {
            let a = "PointsMaterial:" + i.uuid, l = this.cache.get(a);
            (l ||
                ((l = new __ctx.$a()),
                    __ctx.ns.prototype.copy.call(l, i),
                    l.color.copy(i.color),
                    (l.map = i.map),
                    (l.sizeAttenuation = !1),
                    this.cache.add(a, l)),
                (i = l));
        }
        else if (t.isLine) {
            let a = "LineBasicMaterial:" + i.uuid, l = this.cache.get(a);
            (l ||
                ((l = new __ctx.Qa()),
                    __ctx.ns.prototype.copy.call(l, i),
                    l.color.copy(i.color),
                    (l.map = i.map),
                    this.cache.add(a, l)),
                (i = l));
        }
        if (n || r || o) {
            let a = "ClonedMaterial:" + i.uuid + ":";
            (n && (a += "derivative-tangents:"),
                r && (a += "vertex-colors:"),
                o && (a += "flat-shading:"));
            let l = this.cache.get(a);
            (l ||
                ((l = i.clone()),
                    r && (l.vertexColors = !0),
                    o && (l.flatShading = !0),
                    n &&
                        (l.normalScale && (l.normalScale.y *= -1),
                            l.clearcoatNormalScale && (l.clearcoatNormalScale.y *= -1)),
                    this.cache.add(a, l),
                    this.associations.set(l, this.associations.get(i))),
                (i = l));
        }
        t.material = i;
    }
    getMaterialType() {
        return __ctx.rn;
    }
    loadMaterial(t) {
        let e = this, i = this.json, n = this.extensions, r = i.materials[t], o, a = {}, l = r.extensions || {}, h = [];
        if (l[__ctx.ci.KHR_MATERIALS_UNLIT]) {
            let f = n[__ctx.ci.KHR_MATERIALS_UNLIT];
            ((o = f.getMaterialType()), h.push(f.extendParams(a, r, e)));
        }
        else {
            let f = r.pbrMetallicRoughness || {};
            if (((a.color = new __ctx.Ae(1, 1, 1)),
                (a.opacity = 1),
                Array.isArray(f.baseColorFactor))) {
                let u = f.baseColorFactor;
                (a.color.setRGB(u[0], u[1], u[2], __ctx.Cn), (a.opacity = u[3]));
            }
            (f.baseColorTexture !== void 0 &&
                h.push(e.assignTexture(a, "map", f.baseColorTexture, __ctx.Ri)),
                (a.metalness = f.metallicFactor !== void 0 ? f.metallicFactor : 1),
                (a.roughness =
                    f.roughnessFactor !== void 0 ? f.roughnessFactor : 1),
                f.metallicRoughnessTexture !== void 0 &&
                    (h.push(e.assignTexture(a, "metalnessMap", f.metallicRoughnessTexture)),
                        h.push(e.assignTexture(a, "roughnessMap", f.metallicRoughnessTexture))),
                (o = this._invokeOne(function (u) {
                    return u.getMaterialType && u.getMaterialType(t);
                })),
                h.push(Promise.all(this._invokeAll(function (u) {
                    return u.extendMaterialParams && u.extendMaterialParams(t, a);
                }))));
        }
        r.doubleSided === !0 && (a.side = __ctx.Mi);
        let c = r.alphaMode || Hm.OPAQUE;
        if ((c === Hm.BLEND
            ? ((a.transparent = !0), (a.depthWrite = !1))
            : ((a.transparent = !1),
                c === Hm.MASK &&
                    (a.alphaTest = r.alphaCutoff !== void 0 ? r.alphaCutoff : 0.5)),
            r.normalTexture !== void 0 &&
                o !== __ctx.Kn &&
                (h.push(e.assignTexture(a, "normalMap", r.normalTexture)),
                    (a.normalScale = new __ctx.je(1, 1)),
                    r.normalTexture.scale !== void 0))) {
            let f = r.normalTexture.scale;
            a.normalScale.set(f, f);
        }
        if ((r.occlusionTexture !== void 0 &&
            o !== __ctx.Kn &&
            (h.push(e.assignTexture(a, "aoMap", r.occlusionTexture)),
                r.occlusionTexture.strength !== void 0 &&
                    (a.aoMapIntensity = r.occlusionTexture.strength)),
            r.emissiveFactor !== void 0 && o !== __ctx.Kn)) {
            let f = r.emissiveFactor;
            a.emissive = new __ctx.Ae().setRGB(f[0], f[1], f[2], __ctx.Cn);
        }
        return (r.emissiveTexture !== void 0 &&
            o !== __ctx.Kn &&
            h.push(e.assignTexture(a, "emissiveMap", r.emissiveTexture, __ctx.Ri)),
            Promise.all(h).then(function () {
                let f = new o(a);
                return (r.name && (f.name = r.name),
                    kr(f, r),
                    e.associations.set(f, { materials: t }),
                    r.extensions && Sa(n, f, r),
                    f);
            }));
    }
    createUniqueName(t) {
        let e = __ctx.Fi.sanitizeNodeName(t || "");
        return e in this.nodeNamesUsed
            ? e + "_" + ++this.nodeNamesUsed[e]
            : ((this.nodeNamesUsed[e] = 0), e);
    }
    loadGeometries(t) {
        let e = this, i = this.extensions, n = this.primitiveCache;
        function r(a) {
            return i[__ctx.ci.KHR_DRACO_MESH_COMPRESSION]
                .decodePrimitive(a, e)
                .then(function (l) {
                return Qy(l, a, e);
            });
        }
        let o = [];
        for (let a = 0, l = t.length; a < l; a++) {
            let h = t[a], c = UA(h), f = n[c];
            if (f)
                o.push(f.promise);
            else {
                let u;
                (h.extensions && h.extensions[__ctx.ci.KHR_DRACO_MESH_COMPRESSION]
                    ? (u = r(h))
                    : (u = Qy(new __ctx.Ci(), h, e)),
                    (n[c] = { primitive: h, promise: u }),
                    o.push(u));
            }
        }
        return Promise.all(o);
    }
    loadMesh(t) {
        let e = this, i = this.json, n = this.extensions, r = i.meshes[t], o = r.primitives, a = [];
        for (let l = 0, h = o.length; l < h; l++) {
            let c = o[l].material === void 0
                ? DA(this.cache)
                : this.getDependency("material", o[l].material);
            a.push(c);
        }
        return (a.push(e.loadGeometries(o)),
            Promise.all(a).then(function (l) {
                let h = l.slice(0, l.length - 1), c = l[l.length - 1], f = [];
                for (let p = 0, g = c.length; p < g; p++) {
                    let m = c[p], d = o[p], v, x = h[p];
                    if (d.mode === Ps.TRIANGLES ||
                        d.mode === Ps.TRIANGLE_STRIP ||
                        d.mode === Ps.TRIANGLE_FAN ||
                        d.mode === void 0)
                        ((v = r.isSkinnedMesh === !0 ? new __ctx.gc(m, x) : new __ctx.Xe(m, x)),
                            v.isSkinnedMesh === !0 && v.normalizeSkinWeights(),
                            d.mode === Ps.TRIANGLE_STRIP
                                ? (v.geometry = __ctx.Um(v.geometry, __ctx.Oc))
                                : d.mode === Ps.TRIANGLE_FAN &&
                                    (v.geometry = __ctx.Um(v.geometry, __ctx.al)));
                    else if (d.mode === Ps.LINES)
                        v = new __ctx.xc(m, x);
                    else if (d.mode === Ps.LINE_STRIP)
                        v = new __ctx.ta(m, x);
                    else if (d.mode === Ps.LINE_LOOP)
                        v = new __ctx.yc(m, x);
                    else if (d.mode === Ps.POINTS)
                        v = new __ctx.bc(m, x);
                    else
                        throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + d.mode);
                    (Object.keys(v.geometry.morphAttributes).length > 0 && OA(v, r),
                        (v.name = e.createUniqueName(r.name || "mesh_" + t)),
                        kr(v, r),
                        d.extensions && Sa(n, v, d),
                        e.assignFinalMaterial(v),
                        f.push(v));
                }
                for (let p = 0, g = f.length; p < g; p++)
                    e.associations.set(f[p], { meshes: t, primitives: p });
                if (f.length === 1)
                    return (r.extensions && Sa(n, f[0], r), f[0]);
                let u = new __ctx.tn();
                (r.extensions && Sa(n, u, r), e.associations.set(u, { meshes: t }));
                for (let p = 0, g = f.length; p < g; p++)
                    u.add(f[p]);
                return u;
            }));
    }
    loadCamera(t) {
        let e, i = this.json.cameras[t], n = i[i.type];
        if (!n) {
            console.warn("THREE.GLTFLoader: Missing camera parameters.");
            return;
        }
        return (i.type === "perspective"
            ? (e = new __ctx.hn(__ctx.Bc.radToDeg(n.yfov), n.aspectRatio || 1, n.znear || 1, n.zfar || 2e6))
            : i.type === "orthographic" &&
                (e = new __ctx.jr(-n.xmag, n.xmag, n.ymag, -n.ymag, n.znear, n.zfar)),
            i.name && (e.name = this.createUniqueName(i.name)),
            kr(e, i),
            Promise.resolve(e));
    }
    loadSkin(t) {
        let e = this.json.skins[t], i = [];
        for (let n = 0, r = e.joints.length; n < r; n++)
            i.push(this._loadNodeShallow(e.joints[n]));
        return (e.inverseBindMatrices !== void 0
            ? i.push(this.getDependency("accessor", e.inverseBindMatrices))
            : i.push(null),
            Promise.all(i).then(function (n) {
                let r = n.pop(), o = n, a = [], l = [];
                for (let h = 0, c = o.length; h < c; h++) {
                    let f = o[h];
                    if (f) {
                        a.push(f);
                        let u = new __ctx.Pe();
                        (r !== null && u.fromArray(r.array, h * 16), l.push(u));
                    }
                    else
                        console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', e.joints[h]);
                }
                return new __ctx.vc(a, l);
            }));
    }
    loadAnimation(t) {
        let e = this.json, i = this, n = e.animations[t], r = n.name ? n.name : "animation_" + t, o = [], a = [], l = [], h = [], c = [];
        for (let f = 0, u = n.channels.length; f < u; f++) {
            let p = n.channels[f], g = n.samplers[p.sampler], m = p.target, d = m.node, v = n.parameters !== void 0 ? n.parameters[g.input] : g.input, x = n.parameters !== void 0 ? n.parameters[g.output] : g.output;
            m.node !== void 0 &&
                (o.push(this.getDependency("node", d)),
                    a.push(this.getDependency("accessor", v)),
                    l.push(this.getDependency("accessor", x)),
                    h.push(g),
                    c.push(m));
        }
        return Promise.all([
            Promise.all(o),
            Promise.all(a),
            Promise.all(l),
            Promise.all(h),
            Promise.all(c),
        ]).then(function (f) {
            let u = f[0], p = f[1], g = f[2], m = f[3], d = f[4], v = [];
            for (let b = 0, y = u.length; b < y; b++) {
                let w = u[b], S = p[b], M = g[b], _ = m[b], T = d[b];
                if (w === void 0)
                    continue;
                w.updateMatrix && w.updateMatrix();
                let E = i._createAnimationTracks(w, S, M, _, T);
                if (E)
                    for (let k = 0; k < E.length; k++)
                        v.push(E[k]);
            }
            let x = new __ctx.Tc(r, void 0, v);
            return (kr(x, n), x);
        });
    }
    createNodeMesh(t) {
        let e = this.json, i = this, n = e.nodes[t];
        return n.mesh === void 0
            ? null
            : i.getDependency("mesh", n.mesh).then(function (r) {
                let o = i._getNodeRef(i.meshCache, n.mesh, r);
                return (n.weights !== void 0 &&
                    o.traverse(function (a) {
                        if (a.isMesh)
                            for (let l = 0, h = n.weights.length; l < h; l++)
                                a.morphTargetInfluences[l] = n.weights[l];
                    }),
                    o);
            });
    }
    loadNode(t) {
        let e = this.json, i = this, n = e.nodes[t], r = i._loadNodeShallow(t), o = [], a = n.children || [];
        for (let h = 0, c = a.length; h < c; h++)
            o.push(i.getDependency("node", a[h]));
        let l = n.skin === void 0
            ? Promise.resolve(null)
            : i.getDependency("skin", n.skin);
        return Promise.all([r, Promise.all(o), l]).then(function (h) {
            let c = h[0], f = h[1], u = h[2];
            u !== null &&
                c.traverse(function (p) {
                    p.isSkinnedMesh && p.bind(u, HA);
                });
            for (let p = 0, g = f.length; p < g; p++)
                c.add(f[p]);
            return c;
        });
    }
    _loadNodeShallow(t) {
        let e = this.json, i = this.extensions, n = this;
        if (this.nodeCache[t] !== void 0)
            return this.nodeCache[t];
        let r = e.nodes[t], o = r.name ? n.createUniqueName(r.name) : "", a = [], l = n._invokeOne(function (h) {
            return h.createNodeMesh && h.createNodeMesh(t);
        });
        return (l && a.push(l),
            r.camera !== void 0 &&
                a.push(n.getDependency("camera", r.camera).then(function (h) {
                    return n._getNodeRef(n.cameraCache, r.camera, h);
                })),
            n
                ._invokeAll(function (h) {
                return h.createNodeAttachment && h.createNodeAttachment(t);
            })
                .forEach(function (h) {
                a.push(h);
            }),
            (this.nodeCache[t] = Promise.all(a).then(function (h) {
                let c;
                if ((r.isBone === !0
                    ? (c = new __ctx.Ja())
                    : h.length > 1
                        ? (c = new __ctx.tn())
                        : h.length === 1
                            ? (c = h[0])
                            : (c = new __ctx.Vi()),
                    c !== h[0]))
                    for (let f = 0, u = h.length; f < u; f++)
                        c.add(h[f]);
                if ((r.name && ((c.userData.name = r.name), (c.name = o)),
                    kr(c, r),
                    r.extensions && Sa(i, c, r),
                    r.matrix !== void 0)) {
                    let f = new __ctx.Pe();
                    (f.fromArray(r.matrix), c.applyMatrix4(f));
                }
                else
                    (r.translation !== void 0 && c.position.fromArray(r.translation),
                        r.rotation !== void 0 && c.quaternion.fromArray(r.rotation),
                        r.scale !== void 0 && c.scale.fromArray(r.scale));
                if (!n.associations.has(c))
                    n.associations.set(c, {});
                else if (r.mesh !== void 0 && n.meshCache.refs[r.mesh] > 1) {
                    let f = n.associations.get(c);
                    n.associations.set(c, { ...f });
                }
                return ((n.associations.get(c).nodes = t), c);
            })),
            this.nodeCache[t]);
    }
    loadScene(t) {
        let e = this.extensions, i = this.json.scenes[t], n = this, r = new __ctx.tn();
        (i.name && (r.name = n.createUniqueName(i.name)),
            kr(r, i),
            i.extensions && Sa(e, r, i));
        let o = i.nodes || [], a = [];
        for (let l = 0, h = o.length; l < h; l++)
            a.push(n.getDependency("node", o[l]));
        return Promise.all(a).then(function (l) {
            for (let c = 0, f = l.length; c < f; c++)
                r.add(l[c]);
            let h = (c) => {
                let f = new Map();
                for (let [u, p] of n.associations)
                    (u instanceof __ctx.ns || u instanceof __ctx.en) && f.set(u, p);
                return (c.traverse((u) => {
                    let p = n.associations.get(u);
                    p != null && f.set(u, p);
                }),
                    f);
            };
            return ((n.associations = h(r)), r);
        });
    }
    _createAnimationTracks(t, e, i, n, r) {
        let o = [], a = t.name ? t.name : t.uuid, l = [];
        Uo[r.path] === Uo.weights
            ? t.traverse(function (u) {
                u.morphTargetInfluences && l.push(u.name ? u.name : u.uuid);
            })
            : l.push(a);
        let h;
        switch (Uo[r.path]) {
            case Uo.weights:
                h = __ctx.sr;
                break;
            case Uo.rotation:
                h = __ctx.rr;
                break;
            case Uo.translation:
            case Uo.scale:
                h = __ctx.or;
                break;
            default:
                i.itemSize === 1 ? (h = __ctx.sr) : (h = __ctx.or);
                break;
        }
        let c = n.interpolation !== void 0 ? PA[n.interpolation] : __ctx.Ko, f = this._getArrayFromAccessor(i);
        for (let u = 0, p = l.length; u < p; u++) {
            let g = new h(l[u] + "." + Uo[r.path], e.array, f, c);
            (n.interpolation === "CUBICSPLINE" &&
                this._createCubicSplineTrackInterpolant(g),
                o.push(g));
        }
        return o;
    }
    _getArrayFromAccessor(t) {
        let e = t.array;
        if (t.normalized) {
            let i = d1(e.constructor), n = new Float32Array(e.length);
            for (let r = 0, o = e.length; r < o; r++)
                n[r] = e[r] * i;
            e = n;
        }
        return e;
    }
    _createCubicSplineTrackInterpolant(t) {
        ((t.createInterpolant = function (i) {
            let n = this instanceof __ctx.rr ? f1 : Bd;
            return new n(this.times, this.values, this.getValueSize() / 3, i);
        }),
            (t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0));
    }
};
function VA(s, t, e) {
    let i = t.attributes, n = new __ctx.wn();
    if (i.POSITION !== void 0) {
        let a = e.json.accessors[i.POSITION], l = a.min, h = a.max;
        if (l !== void 0 && h !== void 0) {
            if ((n.set(new __ctx._t(l[0], l[1], l[2]), new __ctx._t(h[0], h[1], h[2])),
                a.normalized)) {
                let c = d1(Yl[a.componentType]);
                (n.min.multiplyScalar(c), n.max.multiplyScalar(c));
            }
        }
        else {
            console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
            return;
        }
    }
    else
        return;
    let r = t.targets;
    if (r !== void 0) {
        let a = new __ctx._t(), l = new __ctx._t();
        for (let h = 0, c = r.length; h < c; h++) {
            let f = r[h];
            if (f.POSITION !== void 0) {
                let u = e.json.accessors[f.POSITION], p = u.min, g = u.max;
                if (p !== void 0 && g !== void 0) {
                    if ((l.setX(Math.max(Math.abs(p[0]), Math.abs(g[0]))),
                        l.setY(Math.max(Math.abs(p[1]), Math.abs(g[1]))),
                        l.setZ(Math.max(Math.abs(p[2]), Math.abs(g[2]))),
                        u.normalized)) {
                        let m = d1(Yl[u.componentType]);
                        l.multiplyScalar(m);
                    }
                    a.max(l);
                }
                else
                    console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
            }
        }
        n.expandByVector(a);
    }
    s.boundingBox = n;
    let o = new __ctx.Un();
    (n.getCenter(o.center),
        (o.radius = n.min.distanceTo(n.max) / 2),
        (s.boundingSphere = o));
}
function Qy(s, t, e) {
    let i = t.attributes, n = [];
    function r(o, a) {
        return e.getDependency("accessor", o).then(function (l) {
            s.setAttribute(a, l);
        });
    }
    for (let o in i) {
        let a = u1[o] || o.toLowerCase();
        a in s.attributes || n.push(r(i[o], a));
    }
    if (t.indices !== void 0 && !s.index) {
        let o = e.getDependency("accessor", t.indices).then(function (a) {
            s.setIndex(a);
        });
        n.push(o);
    }
    return (__ctx.hi.workingColorSpace !== __ctx.Cn &&
        "COLOR_0" in i &&
        console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${__ctx.hi.workingColorSpace}" not supported.`),
        kr(s, t),
        VA(s, t, e),
        Promise.all(n).then(function () {
            return t.targets !== void 0 ? NA(s, t.targets, e) : s;
        }));
}
var WA = new Uint8Array(128);
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
    .split("")
    .forEach((s, t) => {
    WA[s.charCodeAt(0)] = t;
});
function tb(s) {
    if (Uint8Array.fromBase64)
        return Uint8Array.fromBase64(s).buffer;
    let t = s.length, e = s.endsWith("==") ? 2 : s.endsWith("=") ? 1 : 0, i = new Uint8Array((t / 4) * 3 - e), n = 1 << 20, r = 0;
    for (let o = 0; o < t; o += n) {
        let a = atob(s.slice(o, o + n)), l = a.length;
        for (let h = 0; h < l; h++)
            i[r + h] = a.charCodeAt(h);
        r += l;
    }
    return i.buffer;
}
var qA = { webp: "image/webp", png: "image/png", jpg: "image/jpeg" };
function createAssetStore({ files: s = globalThis.RALLY_FILES || null, base: t = "", } = {}) {
    let e = new Map(), i = new Map(), n = new Map(), r = new Map(), o = new Map(), a = new Set(), l = !s, h = !1, c = 0;
    if (l)
        for (let y of document.querySelectorAll("script[data-asset]"))
            (r.set(y.dataset.asset, y),
                o.set(y.dataset.asset, +y.dataset.bytes),
                "gz" in y.dataset && a.add(y.dataset.asset));
    else
        for (let [y, w] of s)
            o.set(y, w);
    let f = [...o.values()].reduce((y, w) => y + w, 0), u = new __ctx.Ud();
    u.register((y) => {
        let { json: w } = y, S = {};
        return ((y.loadImageSource = (M) => {
            if (S[M])
                return S[M].then((T) => T.clone());
            let _ = w.images[M];
            return (S[M] = y
                .getDependency("bufferView", _.bufferView)
                .then((T) => v(T, _.mimeType, !1))
                .then((T) => {
                let E = new __ctx.en(T);
                return ((E.needsUpdate = !0),
                    (E.userData.mimeType = _.mimeType),
                    E);
            }));
        }),
            { name: "RALLY_images" });
    });
    let p = 0, g = [], m = [300, 1e3, 2500, 5e3], d = async (y, w, S) => {
        for (let M = 0;; M++)
            try {
                return await createImageBitmap(new Blob([y], { type: w }), {
                    imageOrientation: S ? "flipY" : "none",
                    premultiplyAlpha: "none",
                    colorSpaceConversion: "none",
                });
            }
            catch (_) {
                if (M >= m.length)
                    throw _;
                (console.warn("picture refused, trying again", _.message),
                    await new Promise((T) => setTimeout(T, m[M])));
            }
    }, v = async (y, w, S) => {
        p >= 4 ? await new Promise((M) => g.push(M)) : p++;
        try {
            return await d(y, w, S);
        }
        finally {
            let M = g.shift();
            M ? M() : p--;
        }
    }, x = (y, w, S) => {
        if (S.byteLength !== o.get(y))
            throw new Error(`The game file is damaged: ${y} has ${S.byteLength} of ${o.get(y)} bytes. Download it again.`);
        return (w.remove(), r.delete(y), e.set(y, S), (c += S.byteLength), S);
    }, b = {
        bundled: l,
        total: f,
        get decoded() {
            return c;
        },
        async load(y = () => { }) {
            if (h)
                return b;
            if (!l) {
                let w = 0, S = [...o.keys()], putChain = Promise.resolve();
                const cacheName = "worldrace-assets-v1";
                let cacheP = null;
                const getCache = () => {
                    if (cacheP)
                        return cacheP;
                    cacheP = typeof caches !== "undefined" ? caches.open(cacheName).catch(() => null) : Promise.resolve(null);
                    return cacheP;
                };
                const urlFor = (path) => {
                    try { return new URL(t + path, location.href).href; }
                    catch { return t + path; }
                };
                getCache().then(async (c) => {
                    if (!c)
                        return;
                    try {
                        const keys = await c.keys(), valid = new Set([...o.keys()].map((k) => urlFor(k)));
                        await Promise.all(keys.filter((k) => !valid.has(k.url)).map((k) => c.delete(k)));
                    }
                    catch { }
                });
                const fetchWithRetry = async (relPath, expectedBytes) => {
                    let lastErr = null, lastCt = "application/octet-stream";
                    const delays = [400, 1200, 2500, 5000];
                    for (let attempt = 0; attempt < 5; attempt++) {
                        let ctrl = null, timer = null;
                        try {
                            if (typeof AbortController !== "undefined") {
                                ctrl = new AbortController();
                                timer = setTimeout(() => { try { ctrl.abort(); } catch {} }, 45000);
                            }
                            const init = attempt === 0 ? (ctrl ? { signal: ctrl.signal } : {}) : (ctrl ? { signal: ctrl.signal, cache: "no-cache" } : { cache: "no-cache" });
                            const T = await fetch(t + relPath, init);
                            if (!T || !T.ok)
                                throw new Error(`HTTP ${T ? T.status : 0}`);
                            const buf = await T.arrayBuffer();
                            if (expectedBytes && buf.byteLength !== expectedBytes)
                                throw new Error(`size ${buf.byteLength} != ${expectedBytes}`);
                            if (timer) clearTimeout(timer);
                            return { buf, ct: T.headers.get("Content-Type") || lastCt };
                        } catch (err) {
                            if (timer) clearTimeout(timer);
                            lastErr = err;
                            if (attempt < 4)
                                await new Promise((r) => setTimeout(r, delays[Math.min(attempt, delays.length - 1)]));
                        }
                    }
                    const msg = (lastErr && lastErr.message) || String(lastErr || "Load failed");
                    throw new Error(`Download failed for ${relPath}: ${msg}`);
                };
                let M = async () => {
                    for (let _; (_ = S.shift());) {
                        const expected = o.get(_), fullUrl = urlFor(_), useC = expected >= 150000;
                        let E = null;
                        if (useC)
                            try {
                                const c = await getCache();
                                if (c) {
                                    const hit = await c.match(fullUrl);
                                    if (hit) {
                                        const ab = await hit.arrayBuffer();
                                        if (ab.byteLength === expected)
                                            E = ab;
                                        else
                                            c.delete(fullUrl).catch(() => {});
                                    }
                                }
                            }
                            catch { }
                        if (!E) {
                            const res = await fetchWithRetry(_, expected);
                            E = res.buf;
                            if (useC)
                                try {
                                    const c = await getCache();
                                    if (c) {
                                        const copy = E.slice(0), ct = res.ct;
                                        putChain = putChain.then(() => c.put(fullUrl, new Response(copy, { status: 200, headers: { "Content-Type": ct } }))).catch(() => {});
                                    }
                                }
                                catch { }
                        }
                        (e.set(_, E), (w += E.byteLength), y(w / f));
                    }
                };
                await Promise.all(Array.from({ length: 4 }, M));
            }
            return ((h = !0), y(1), b);
        },
        has: (y) => o.has(y),
        list: (y = "") => [...o.keys()].filter((w) => w.startsWith(y)),
        size: (y) => o.get(y) || 0,
        get(y) {
            let w = e.get(y);
            if (w)
                return w;
            let S = r.get(y);
            if (!S)
                throw new Error(o.has(y)
                    ? `File ${y} was released`
                    : `No such file in the game: ${y}`);
            if (a.has(y))
                throw new Error(`${y} is packed: await assets.open() first`);
            return x(y, S, tb(S.textContent.trim()));
        },
        async open(y) {
            let w = r.get(y);
            if (!a.has(y) || e.has(y) || !w)
                return b.get(y);
            let S = await new Response(new Blob([tb(w.textContent.trim())])
                .stream()
                .pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
            return e.get(y) || x(y, w, S);
        },
        json(y) {
            return (n.has(y) ||
                n.set(y, JSON.parse(new TextDecoder().decode(b.get(y)))),
                n.get(y));
        },
        gltf(y) {
            return (i.has(y) ||
                i.set(y, b
                    .open(y)
                    .then((w) => u.parseAsync(w, ""))
                    .then((w) => (e.delete(y), w), (w) => {
                    throw (i.delete(y),
                        new Error(`Cannot read ${y}: ${w.message || w}`));
                })),
                i.get(y));
        },
        async texture(y, { srgb: w = !1, repeat: S = !1, flipY: M = !1, anisotropy: _ = 8, mipmaps: T = !0, } = {}) {
            let E = new __ctx.en(await v(b.get(y), qA[y.split(".").pop()] || "image/webp", M));
            return ((E.name = y),
                (E.flipY = M),
                (E.colorSpace = w ? __ctx.Ri : __ctx.gs),
                (E.wrapS = E.wrapT = S ? __ctx.gn : __ctx.es),
                (E.generateMipmaps = T),
                (E.minFilter = T ? __ctx.Pi : __ctx.fi),
                (E.anisotropy = _),
                (E.needsUpdate = !0),
                E);
        },
        folder(y) {
            let w = {};
            for (let S of b.list(y))
                S.endsWith(".md") || (w[S.slice(y.length)] = b.get(S));
            return w;
        },
        release(y) {
            for (let w of [...e.keys()])
                w.startsWith(y) && e.delete(w);
        },
        get held() {
            let y = 0;
            for (let w of e.values())
                y += w.byteLength;
            return y;
        },
    };
    return b;
}
__ctx.createAssetStore = createAssetStore;
var ib = !1;
function nb(s, t, e) {
    if (ib || !e)
        return;
    ib = !0;
    let i = [], n = t.startS + 5, r = Object.create(t);
    r.solids = (o, a, l, h) => {
        for (let c of i)
            h(c);
    };
    for (let [o, a] of [
        [0, 0],
        [0.5, 6],
    ]) {
        let l = new __ctx.VehiclePhysics(s, r, {}, e.json);
        (l.dmg.fit(e.data), (i.length = 0), l.reset(n));
        let h = l.q, c = 2 * (h[0] * h[2] + h[3] * h[1]), f = 1 - 2 * (h[0] * h[0] + h[1] * h[1]);
        (i.push({
            x: l.cg[0] + c * 3 + f * o,
            z: l.cg[2] + f * 3 - c * o,
            y: l.cg[1] - 3,
            r: 0.25,
            h: 9,
            kind: "tree",
            mass: 0,
        }),
            (l.v[0] = c * 38),
            (l.v[2] = f * 38),
            (l.w[2] = a));
        for (let u = 0; u < 70; u++)
            l.step(1 / 120, {});
    }
}
__ctx.nb = nb;
__ctx._a = (s) => __ctx.CAR_SPECS.find((t) => t.id === s) || __ctx.CAR_SPECS[0];
__ctx.m1 = (s) => `${s.course}|${s.reverse ? 1 : 0}`;
__ctx.Hd = (s) => `${__ctx.m1(s)}|${s.condition}`;
__ctx.Sh = (s) => `${__ctx.Hd(s)}|${s.car}`;
}
