(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/testras/components/MapClient.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/testras/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/testras/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/testras/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$MapContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/testras/node_modules/react-leaflet/lib/MapContainer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$TileLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/testras/node_modules/react-leaflet/lib/TileLayer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Marker$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/testras/node_modules/react-leaflet/lib/Marker.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/testras/node_modules/react-leaflet/lib/hooks.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/testras/node_modules/leaflet/dist/leaflet-src.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
// Styles
const containerStyle = {
    height: '100%',
    width: '100%',
    zIndex: 0
};
const defaultCenter = {
    lat: 46.603354,
    lng: 1.888334
};
// 🛑 CORRECTION MAJEURE: Initialisation Globale de l'Icône Leaflet pour éviter les erreurs 404
if (("TURBOPACK compile-time value", "object") !== 'undefined' && typeof __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Icon"] !== 'undefined') {
    // 1. Supprimer le mécanisme interne de Leaflet qui génère des chemins d'accès incorrects.
    // Ceci résout l'erreur GET /marker-shadow.png 404.
    delete __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Icon"].Default.prototype._getIconUrl;
    // 2. Redéfinir l'icône par défaut pour tous les marqueurs en utilisant les chemins statiques
    // qui correspondent à votre dossier /public/leaflet/.
    __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Icon"].Default.mergeOptions({
        iconRetinaUrl: '/leaflet/marker-icon-2x.png',
        iconUrl: '/leaflet/marker-icon.png',
        shadowUrl: '/leaflet/marker-shadow.png',
        iconSize: [
            25,
            41
        ],
        iconAnchor: [
            12,
            41
        ],
        popupAnchor: [
            1,
            -34
        ],
        shadowSize: [
            41,
            41
        ]
    });
}
// -------------------------------------------------------------
// Simule la recherche d'adresse inversée
const getFormattedAddress = (lat, lng)=>{
    return `Localisation OSM (${lat.toFixed(4)}, ${lng.toFixed(4)}) - Adresse Cliquée`;
};
// Composant interne pour gérer les événements de clic sur la carte
function LocationMarker({ disabled, onSelect }) {
    _s();
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMapEvents"])({
        click (e) {
            if (disabled) return;
            const newLat = e.latlng.lat;
            const newLng = e.latlng.lng;
            const address = getFormattedAddress(newLat, newLng);
            onSelect({
                lat: newLat,
                lng: newLng,
                formattedAddress: address
            });
            map.setView(e.latlng, map.getZoom());
        }
    });
    return null;
}
_s(LocationMarker, "D2AvXN8Rt/r3DPix6IJfcPGmgF0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMapEvents"]
    ];
});
_c = LocationMarker;
// Composant interne pour centrer la vue de la carte
const ChangeMapView = ({ center, zoom })=>{
    _s1();
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMap"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ChangeMapView.useEffect": ()=>{
            const currentCenter = map.getCenter();
            const currentZoom = map.getZoom();
            // Évite de déplacer la carte si la position et le zoom sont déjà corrects.
            if (currentCenter.lat !== center[0] || currentCenter.lng !== center[1] || currentZoom !== zoom) {
                map.setView(center, zoom, {
                    animate: true
                });
            }
        }
    }["ChangeMapView.useEffect"], [
        center,
        zoom,
        map
    ]);
    return null;
};
_s1(ChangeMapView, "IoceErwr5KVGS9kN4RQ1bOkYMAg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMap"]
    ];
});
_c1 = ChangeMapView;
// Composant principal
const MapClientComponent = /*#__PURE__*/ _s2(__TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(_c2 = _s2(function MapClient({ disabled, mapSelection, onSelect }) {
    _s2();
    // 🟢 CORRECTION STABILITÉ 1 : useRef persiste à travers le démontage/remontage Strict Mode.
    const hasMountedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // 🟢 CORRECTION STABILITÉ 2 : L'état simple est utilisé pour forcer le rendu conditionnel.
    const [isMapReady, setIsMapReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // 🟢 CORRECTION STABILITÉ 3 : Déclenche le rendu de la carte de manière sécurisée.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MapClientComponent.MapClient.useEffect": ()=>{
            // Le Ref s'assure que le bloc d'initialisation ne s'exécute qu'une seule fois.
            if (!hasMountedRef.current) {
                hasMountedRef.current = true;
                setIsMapReady(true); // Déclenche le rendu de <MapContainer>
            }
        }
    }["MapClientComponent.MapClient.useEffect"], []);
    const center = (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "MapClientComponent.MapClient.useMemo[center]": ()=>{
            return mapSelection ? [
                mapSelection.lat,
                mapSelection.lng
            ] : [
                defaultCenter.lat,
                defaultCenter.lng
            ];
        }
    }["MapClientComponent.MapClient.useMemo[center]"], [
        mapSelection
    ]);
    const zoom = mapSelection ? 16 : 6;
    const handleOpenOSMMap = ()=>{
        if (mapSelection) {
            // L'URL de Google Maps pour les coordonnées est généralement: https://www.google.com/maps/search/?api=1&query=lat,lng
            const url = `https://www.google.com/maps/search/?api=1&query=${mapSelection.lat},${mapSelection.lng}`;
            window.open(url, '_blank');
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-96 w-full rounded-lg overflow-hidden border-2 border-border relative",
                children: isMapReady ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$MapContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MapContainer"], {
                    center: center,
                    zoom: zoom,
                    scrollWheelZoom: false,
                    style: containerStyle,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$TileLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TileLayer"], {
                            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                            url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        }, void 0, false, {
                            fileName: "[project]/testras/components/MapClient.tsx",
                            lineNumber: 143,
                            columnNumber: 25
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChangeMapView, {
                            center: center,
                            zoom: zoom
                        }, void 0, false, {
                            fileName: "[project]/testras/components/MapClient.tsx",
                            lineNumber: 148,
                            columnNumber: 25
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LocationMarker, {
                            disabled: disabled,
                            onSelect: onSelect
                        }, void 0, false, {
                            fileName: "[project]/testras/components/MapClient.tsx",
                            lineNumber: 150,
                            columnNumber: 25
                        }, this),
                        mapSelection && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Marker$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Marker"], {
                            position: [
                                mapSelection.lat,
                                mapSelection.lng
                            ]
                        }, void 0, false, {
                            fileName: "[project]/testras/components/MapClient.tsx",
                            lineNumber: 153,
                            columnNumber: 29
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/testras/components/MapClient.tsx",
                    lineNumber: 137,
                    columnNumber: 21
                }, this) : // Affichage d'un placeholder pendant le chargement
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-center h-full w-full bg-gray-50 text-gray-500",
                    children: "Chargement de la carte..."
                }, void 0, false, {
                    fileName: "[project]/testras/components/MapClient.tsx",
                    lineNumber: 160,
                    columnNumber: 21
                }, this)
            }, void 0, false, {
                fileName: "[project]/testras/components/MapClient.tsx",
                lineNumber: 134,
                columnNumber: 13
            }, this),
            mapSelection && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                onClick: handleOpenOSMMap,
                variant: "outline",
                className: "w-full border-accent text-accent hover:bg-accent/10 transition-all",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$testras$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-lg mr-2",
                        children: "🗺️"
                    }, void 0, false, {
                        fileName: "[project]/testras/components/MapClient.tsx",
                        lineNumber: 172,
                        columnNumber: 21
                    }, this),
                    "Ouvrir l'emplacement sélectionné dans Google Maps"
                ]
            }, void 0, true, {
                fileName: "[project]/testras/components/MapClient.tsx",
                lineNumber: 167,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/testras/components/MapClient.tsx",
        lineNumber: 133,
        columnNumber: 9
    }, this);
}, "Tfo8h1FywC+1r5sGdqj3G6rR1Ro=")), "Tfo8h1FywC+1r5sGdqj3G6rR1Ro=");
_c3 = MapClientComponent;
const __TURBOPACK__default__export__ = MapClientComponent;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "LocationMarker");
__turbopack_context__.k.register(_c1, "ChangeMapView");
__turbopack_context__.k.register(_c2, "MapClientComponent$React.memo");
__turbopack_context__.k.register(_c3, "MapClientComponent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/testras/components/MapClient.tsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/testras/components/MapClient.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=testras_components_MapClient_tsx_f14642db._.js.map