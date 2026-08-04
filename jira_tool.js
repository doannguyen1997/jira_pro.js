// ==UserScript==
// @name         Jira Tool Pro (Status Icons & Dual Speed Sync)
// @namespace    http://tampermonkey.net/
// @version      7.19
// @description  Bản 7.19: Tích hợp Dual Speed Sync. Task khẩn cấp (In Progress, QC2, Scheduled) quét 3s/lần. Task chờ (Pending) quét 30s/lần để tự động thức giấc mà không cần F5.
// @match        *://kolbiss.jira.com/*
// @grant        GM_notification
// @updateURL    https://jira-pro-js.pages.dev/jira_tool.js
// @downloadURL  https://jira-pro-js.pages.dev/jira_tool.js
// ==/UserScript==

/* eslint-disable */
/* jshint ignore:start */

function d(a, b) {
    a = a - 0xa0;
    const e = c();
    let f = e[a];
    return f;
}
(function (a, b) {
    const ay = d, e = a();
    while (!![]) {
        try {
            const f = parseInt(ay(0x100)) / 0x1 * (-parseInt(ay(0x152)) / 0x2) + -parseInt(ay(0xb5)) / 0x3 + parseInt(ay(0x18b)) / 0x4 + parseInt(ay(0x171)) / 0x5 + parseInt(ay(0xb3)) / 0x6 + parseInt(ay(0x110)) / 0x7 + parseInt(ay(0xa3)) / 0x8 * (-parseInt(ay(0x135)) / 0x9);
            if (f === b)
                break;
            else
                e['push'](e['shift']());
        } catch (g) {
            e['push'](e['shift']());
        }
    }
}(c, 0xd0e33), (function () {
    const aC = d, e = (function () {
            let a1 = !![];
            return function (a2, a3) {
                const a4 = a1 ? function () {
                    const az = d;
                    if (a3) {
                        const a5 = a3[az(0x14f)](a2, arguments);
                        return a3 = null, a5;
                    }
                } : function () {
                };
                return a1 = ![], a4;
            };
        }()), f = e(this, function () {
            const aB = d, a1 = function () {
                    const aA = d;
                    let a5;
                    try {
                        a5 = Function('return\x20(function()\x20' + aA(0xbb) + ');')();
                    } catch (a6) {
                        a5 = window;
                    }
                    return a5;
                }, a2 = a1(), a3 = a2['console'] = a2[aB(0x138)] || {}, a4 = [
                    aB(0x117),
                    aB(0x143),
                    aB(0xca),
                    aB(0x161),
                    'exception',
                    aB(0x13f),
                    'trace'
                ];
            for (let a5 = 0x0; a5 < a4[aB(0xf3)]; a5++) {
                const a6 = e['constructor'][aB(0x176)][aB(0xb1)](e), a7 = a4[a5], a8 = a3[a7] || a6;
                a6['__proto__'] = e[aB(0xb1)](e), a6[aB(0xfc)] = a8[aB(0xfc)]['bind'](a8), a3[a7] = a6;
            }
        });
    f();
    'use strict';
    let g = 0x0, h = 0x0, i = null, j = ![], k = null, l = null, m = null, n = null, o = null, p = null, q = null, r = null, s = ![], t = aC(0x103), u = 'Unassigned', v = '', w = location[aC(0x149)], x = 0x0, y = ![], z = {
            'emoji': null,
            'url': null
        };
    function A() {
        const aD = aC, a1 = new Date(), a2 = new Date(a1[aD(0x116)](aD(0x151), { 'timeZone': 'Europe/Oslo' })), a3 = new Date(a1['toLocaleString'](aD(0x151), { 'timeZone': aD(0x166) }));
        return Math[aD(0x18f)]((a2[aD(0x111)]() - a3['getTime']()) / 0x36ee80);
    }
    function B() {
        const aE = aC, a1 = new Date(), a2 = A() === 0x2, a3 = new Date(a1[aE(0x116)](aE(0x151), { 'timeZone': aE(0x187) })), a4 = a3['getHours']() + a3['getMinutes']() / 0x3c + a3[aE(0x140)]() / 0xe10;
        let a5 = '', a6 = 0x0, a7 = 0x0, a8 = 0x0;
        if (a2) {
            if (a4 >= 1.5 && a4 < 9.5)
                a5 = aE(0x126), a6 = 1.5, a7 = 9.5, a8 = 0x8;
            else
                a4 >= 9.5 && a4 < 0x11 ? (a5 = aE(0x17c), a6 = 9.5, a7 = 0x11, a8 = 7.5) : (a5 = aE(0x11f), a6 = 0x11, a7 = 25.5, a8 = 8.5);
        } else {
            if (a4 >= 0.5 && a4 < 8.5)
                a5 = aE(0xfe), a6 = 0.5, a7 = 8.5, a8 = 0x8;
            else
                a4 >= 8.5 && a4 < 0x10 ? (a5 = aE(0x18c), a6 = 8.5, a7 = 0x10, a8 = 7.5) : (a5 = aE(0xa4), a6 = 0x10, a7 = 24.5, a8 = 8.5);
        }
        let a9 = a4;
        a6 >= 0x10 && a4 < 0x10 && (a9 = a4 + 0x18);
        let aa = a7 - a9, ab = (a9 - a6) / a8 * 0x64, ac = Math[aE(0x104)](aa), ad = Math[aE(0x104)]((aa - ac) * 0x3c);
        return {
            'label': a5,
            'remain': ac + 'h\x20' + ad + 'm',
            'pct': Math[aE(0xe1)](0x64, Math[aE(0x184)](0x0, ab))
        };
    }
    function C(a1) {
        const aF = aC, a2 = new Intl[(aF(0x136))]('en-GB', {
                'timeZone': aF(0x187),
                'hour12': ![],
                'year': aF(0xeb),
                'month': aF(0x133),
                'day': aF(0x133),
                'hour': aF(0x133),
                'minute': aF(0x133)
            }), a3 = a2['formatToParts'](a1);
        let a4 = {};
        return a3[aF(0xec)](a5 => a4[a5['type']] = a5[aF(0xd6)]), a4;
    }
    function D(a1) {
        const aG = aC;
        if (!a1 || a1 === 'Unassigned')
            return aG(0x103);
        const a2 = String(a1)[aG(0x11a)](/\(([^)]+)\)/);
        return a2 ? a2[0x1]['trim']() : String(a1)[aG(0x16b)]('\x20')[0x0][aG(0xc8)]();
    }
    function E(a1, a2) {
        const aH = aC;
        let a3 = (a2 || '')['toLowerCase'](), a4 = 'circle';
        if (a3[aH(0xf0)]('quality\x20control\x202'))
            a4 = aH(0x12b);
        else {
            if (a3[aH(0xf0)](aH(0xf9)))
                a4 = aH(0x119);
            else {
                if (a3[aH(0xf0)](aH(0x16f)))
                    a4 = 'exclamation';
            }
        }
        if (a4 === aH(0x119)) {
            if (a1 > 0x78)
                return {
                    'bg': aH(0xc6),
                    'color': aH(0x177),
                    'icon': '🟩'
                };
            if (a1 > 0x3c)
                return {
                    'bg': aH(0x115),
                    'color': aH(0x17d),
                    'icon': '🟨'
                };
            if (a1 > 0x1e)
                return {
                    'bg': aH(0xf8),
                    'color': aH(0x17d),
                    'icon': '🟧'
                };
            return {
                'bg': aH(0xa1),
                'color': aH(0x177),
                'icon': '🟥'
            };
        } else {
            if (a4 === 'heart') {
                if (a1 > 0x78)
                    return {
                        'bg': aH(0xc6),
                        'color': '#ffffff',
                        'icon': '💚'
                    };
                if (a1 > 0x3c)
                    return {
                        'bg': '#FFC400',
                        'color': aH(0x17d),
                        'icon': '💛'
                    };
                if (a1 > 0x1e)
                    return {
                        'bg': aH(0xf8),
                        'color': '#172B4D',
                        'icon': '🧡'
                    };
                return {
                    'bg': aH(0xa1),
                    'color': '#ffffff',
                    'icon': '❤️'
                };
            } else {
                if (a4 === 'exclamation') {
                    let a5 = '#DE350B', a6 = '#ffffff';
                    if (a1 > 0x78)
                        a5 = '#22A06B';
                    else {
                        if (a1 > 0x3c)
                            a5 = '#FFC400', a6 = aH(0x17d);
                        else
                            a1 > 0x1e && (a5 = '#FF991F', a6 = aH(0x17d));
                    }
                    return {
                        'bg': a5,
                        'color': a6,
                        'icon': '❕'
                    };
                } else {
                    if (a1 > 0x78)
                        return {
                            'bg': aH(0xc6),
                            'color': aH(0x177),
                            'icon': '🟢'
                        };
                    if (a1 > 0x3c)
                        return {
                            'bg': '#FFC400',
                            'color': aH(0x17d),
                            'icon': '🟡'
                        };
                    if (a1 > 0x1e)
                        return {
                            'bg': '#FF991F',
                            'color': '#172B4D',
                            'icon': '🟠'
                        };
                    return {
                        'bg': aH(0xa1),
                        'color': aH(0x177),
                        'icon': '🔴'
                    };
                }
            }
        }
    }
    async function F(a1) {
        const aI = aC;
        if (y)
            return;
        y = !![];
        try {
            const a2 = await fetch(aI(0xed) + a1 + '?fields=summary,description,created,customfield_15682,customfield_10701,customfield_10602,customfield_11300,customfield_10800,assignee,status&_=' + Date[aI(0xd3)](), {
                'headers': {
                    'Accept': aI(0xb0),
                    'Cache-Control': 'no-cache',
                    'Pragma': 'no-cache'
                },
                'cache': aI(0x108),
                'credentials': aI(0x188)
            });
            if (!a2['ok'])
                throw new Error('API\x20fetch\x20failed:\x20' + a2[aI(0x19f)]);
            const a3 = await a2[aI(0x12e)](), a4 = location['pathname'][aI(0x11a)](/\/browse\/([^?#]+)/);
            if (!a4 || a4[0x1] !== a1)
                return;
            if (a3 && a3[aI(0xf4)]) {
                const a5 = a3[aI(0xf4)];
                let a6 = null;
                if (a5[aI(0x17e)] && typeof a5[aI(0x17e)] === 'string') {
                    const a9 = a5[aI(0x17e)]['match'](/Created:\s*(\d{4})-(\d{2})-(\d{2})/i);
                    a9 && (a6 = new Date(Date[aI(0x166)](parseInt(a9[0x1]), parseInt(a9[0x2]) - 0x1, parseInt(a9[0x3]), 0xc, 0x0, 0x0)));
                }
                !a6 && a5[aI(0x17f)] && (a6 = new Date(a5[aI(0x17f)]));
                !a6 && a5['created'] && (a6 = new Date(a5[aI(0x13e)]));
                k = a6;
                if (a5[aI(0xa0)])
                    l = new Date(a5[aI(0xa0)]);
                else
                    l = null;
                if (a5['customfield_11300'])
                    m = new Date(a5['customfield_11300']);
                else
                    m = null;
                n = a5[aI(0x122)] ? typeof a5['customfield_10602'] === aI(0x141) ? a5[aI(0x122)] : a5[aI(0x122)]['value'] : null, o = a5[aI(0xe5)] ? a5[aI(0xe5)][aI(0x19a)](/\s*-\s*XO editing\s*$/i, '')[aI(0x19a)](/\s*-\s*Professional standard\s*$/i, '')[aI(0x19a)](/[<>:"\/\\|?*]/g, '')['trim']() : null;
                const a7 = (a5[aI(0xe5)] || '')[aI(0x145)]();
                p = a7[aI(0xf0)]('xo-editing') || a7[aI(0xf0)](aI(0xe0)) || a7[aI(0xf0)](aI(0xd5));
                let a8 = a5[aI(0x19d)] ? a5['customfield_10800'][aI(0x12f)] || a5[aI(0x19d)][aI(0xd6)] || a5[aI(0x19d)] : 'Unassigned';
                t = D(a8), a5[aI(0x131)] && a5[aI(0x131)][aI(0x12f)] ? (v = a5['assignee'][aI(0x12f)], u = D(v)) : (v = '', u = aI(0x103)), a5[aI(0x19f)] && a5[aI(0x19f)]['name'] ? q = a5[aI(0x19f)]['name'][aI(0xc8)]()[aI(0x145)]() : q = null;
            }
        } catch (aa) {
            console[aI(0x143)](aI(0xbe), aa);
        } finally {
            y = ![];
        }
    }
    function G() {
        const aJ = aC;
        return q === aJ(0xd0) || q === aJ(0x13d) || q === 'resolved';
    }
    let H = null, I = null;
    function J() {
        const aK = aC;
        if (!document['documentElement'])
            return;
        const a1 = document[aK(0xe8)](aK(0xd9));
        if (a1) {
            if (a1[aK(0x147)]) {
                H = a1[aK(0x147)];
                return;
            } else
                a1['remove']();
        }
        const a2 = document[aK(0xff)](aK(0xb2));
        a2['id'] = aK(0xd9), a2['style'][aK(0x16e)] = 'position:\x20fixed;\x20right:\x2020px;\x20bottom:\x2020px;\x20z-index:\x20999999;', document[aK(0x154)]['appendChild'](a2), H = a2[aK(0x107)]({ 'mode': aK(0xdb) });
        const a3 = document[aK(0xff)](aK(0xbf));
        a3[aK(0xc7)] = '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-panel:\x20#ffffff;\x20--border-color:\x20#dfe1e6;\x20--text-primary:\x20#172b4d;\x20--text-label:\x20#5e6c84;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-box:\x20#ebecf0;\x20--bg-action:\x20#fafbfc;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--box-shadow:\x200\x204px\x2012px\x20rgba(9,\x2030,\x2066,\x200.15);\x20--marker-color:\x20#172b4d;\x20--track-bg:\x20#ebecf0;\x20--header-bg:\x20#f4f5f7;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--interval-color:\x20rgba(9,\x2030,\x2066,\x200.35);\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-bg:\x20#091e420f;\x20--btn-neutral-hover:\x20#091e4224;\x20--btn-neutral-text:\x20#42526e;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-slack-bg:\x20#1d2125;\x20--btn-slack-text:\x20#ffffff;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-panel:\x20#22272b;\x20--border-color:\x20#454f59;\x20--text-primary:\x20#b6c2cf;\x20--text-label:\x20#8c9bab;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-box:\x20#2c333a;\x20--bg-action:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--box-shadow:\x200\x204px\x2016px\x20rgba(0,\x200,\x200,\x200.6);\x20--marker-color:\x20#b6c2cf;\x20--track-bg:\x20#2c333a;\x20--header-bg:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--interval-color:\x20rgba(255,\x20255,\x20255,\x200.35);\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-bg:\x20#a6c5e229;\x20--btn-neutral-hover:\x20#a6c5e23d;\x20--btn-neutral-text:\x20#b6c2cf;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-slack-bg:\x20#b6c2cf;\x20--btn-slack-text:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel\x20{\x20width:\x20170px;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x206px;\x20box-shadow:\x20var(--box-shadow);\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20display:\x20flex;\x20flex-direction:\x20column;\x20overflow:\x20hidden;\x20transition:\x20width\x200.3s\x20cubic-bezier(0.4,\x200,\x200.2,\x201);\x20position:\x20relative;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20{\x20width:\x20240px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-container\x20{\x20padding-top:\x2018px;\x20padding-bottom:\x2022px;\x20}\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-track\x20{\x20height:\x2010px;\x20margin-top:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-interval\x20{\x20height:\x2014px;\x20top:\x20-2px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-marker,\x20.panel.zoomed\x20.marker-deadline\x20{\x20height:\x2016px;\x20top:\x20-3px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-label\x20{\x20display:\x20block;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20{\x20width:\x20auto;\x20min-width:\x2080px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20>\x20:not(.oslo-clock)\x20{\x20display:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.oslo-clock\x20{\x20border-bottom:\x20none;\x20padding:\x206px\x2012px;\x20flex-direction:\x20row;\x20gap:\x208px;\x20align-items:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.shift-text\x20{\x20gap:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.time-sub\x20{\x20display:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize\x20{\x20position:\x20absolute;\x20top:\x204px;\x20right:\x204px;\x20background:\x20none;\x20border:\x20none;\x20font-size:\x2010px;\x20font-weight:\x20bold;\x20color:\x20var(--text-label);\x20cursor:\x20pointer;\x20padding:\x202px\x206px;\x20border-radius:\x203px;\x20z-index:\x2020;\x20transition:\x20background\x200.2s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.oslo-clock\x20{\x20position:\x20relative;\x20text-align:\x20center;\x20padding:\x208px\x200\x206px\x200;\x20background:\x20var(--header-bg);\x20color:\x20var(--text-primary);\x20border-bottom:\x201px\x20solid\x20var(--border-color);\x20overflow:\x20hidden;\x20display:\x20flex;\x20flex-direction:\x20column;\x20justify-content:\x20center;\x20line-height:\x201;\x20transition:\x20all\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.norway-flag\x20{\x20display:\x20inline-block;\x20width:\x2013px;\x20height:\x209.5px;\x20background:\x20url(\x22data:image/svg+xml;utf8,<svg\x20xmlns=\x27http://www.w3.org/2000/svg\x27\x20viewBox=\x270\x200\x2022\x2016\x27><rect\x20width=\x2722\x27\x20height=\x2716\x27\x20fill=\x27%23ba0c2f\x27/><g\x20fill=\x27%23fff\x27><rect\x20width=\x274\x27\x20height=\x2716\x27\x20x=\x276\x27/><rect\x20width=\x2722\x27\x20height=\x274\x27\x20y=\x276\x27/></g><g\x20fill=\x27%2300205b\x27><rect\x20width=\x272\x27\x20height=\x2716\x27\x20x=\x277\x27/><rect\x20width=\x2722\x27\x20height=\x272\x27\x20y=\x277\x27/></g></svg>\x22)\x20no-repeat\x20center/contain;\x20vertical-align:\x20-1px;\x20margin-right:\x203px;\x20border-radius:\x201px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-fill\x20{\x20position:\x20absolute;\x20bottom:\x200;\x20left:\x200;\x20height:\x202px;\x20background:\x20rgba(34,\x20160,\x20107,\x200.5);\x20width:\x200%;\x20z-index:\x201;\x20transition:\x20width\x201s\x20linear,\x20background\x200.5s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-text\x20{\x20position:\x20relative;\x20z-index:\x202;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-main\x20{\x20font-size:\x2010.5px;\x20font-weight:\x20800;\x20letter-spacing:\x200.5px;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20}\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-sub\x20{\x20font-size:\x209.5px;\x20font-weight:\x20600;\x20opacity:\x200.85;\x20letter-spacing:\x200px;\x20}\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.info-zone\x20{\x20padding:\x208px\x208px\x204px\x208px;\x20display:\x20flex;\x20flex-direction:\x20row;\x20gap:\x206px;\x20align-items:\x20stretch;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-left\x20{\x20flex:\x206.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x203px;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-right\x20{\x20flex:\x203.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x203px;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.label\x20{\x20font-size:\x207.5px;\x20color:\x20var(--text-label);\x20font-weight:\x20700;\x20text-transform:\x20uppercase;\x20margin-bottom:\x202px;\x20letter-spacing:\x200.2px;\x20white-space:\x20nowrap;\x20overflow:\x20visible;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box\x20{\x20font-size:\x2011px;\x20font-weight:\x20bold;\x20padding:\x204px\x208px;\x20border-radius:\x203px;\x20text-align:\x20left;\x20background:\x20var(--bg-box);\x20color:\x20var(--text-primary);\x20white-space:\x20nowrap;\x20display:\x20flex;\x20align-items:\x20center;\x20height:\x20100%;\x20box-sizing:\x20border-box;\x20justify-content:\x20flex-start;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap\x20{\x20font-size:\x2011px;\x20font-weight:\x20500;\x20letter-spacing:\x20-0.2px;\x20padding:\x204px\x208px;\x20cursor:\x20pointer;\x20opacity:\x200.5;\x20transition:\x20all\x200.2s\x20ease;\x20justify-content:\x20flex-start;\x20}\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap.active-val\x20{\x20opacity:\x201;\x20font-weight:\x20800;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container\x20{\x20padding:\x204px\x208px\x2010px\x208px;\x20background:\x20var(--bg-panel);\x20display:\x20block;\x20border-bottom:\x201px\x20solid\x20transparent;\x20transition:\x20padding\x200.3s,\x20background\x200.2s;\x20cursor:\x20pointer;\x20user-select:\x20none;\x20-webkit-user-select:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container:hover\x20{\x20background:\x20var(--bg-action);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track\x20{\x20height:\x206px;\x20background:\x20var(--track-bg);\x20border-radius:\x203px;\x20position:\x20relative;\x20overflow:\x20visible;\x20margin-top:\x208px;\x20transition:\x20margin\x200.3s,\x20height\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track:first-child\x20{\x20margin-top:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-fill\x20{\x20height:\x20100%;\x20width:\x200%;\x20border-radius:\x203px;\x20background:\x20#22A06B;\x20transition:\x20width\x200.5s\x20linear,\x20background\x200.5s;\x20position:\x20relative;\x20z-index:\x201;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-interval\x20{\x20position:\x20absolute;\x20top:\x20-2px;\x20height:\x2010px;\x20width:\x202px;\x20background:\x20var(--interval-color);\x20z-index:\x203;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20var(--marker-color);\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20#DE350B;\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-yellow\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20#FFC400;\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-red-warn\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20rgba(222,\x2053,\x2011,\x200.6);\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-label\x20{\x20position:\x20absolute;\x20font-size:\x208.5px;\x20font-weight:\x20700;\x20display:\x20none;\x20white-space:\x20nowrap;\x20background:\x20var(--bg-panel);\x20padding:\x201px\x203px;\x20border-radius:\x202px;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20.marker-label\x20{\x20top:\x20-14px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20.marker-label\x20{\x20top:\x2018px;\x20left:\x20auto;\x20right:\x200;\x20transform:\x20none;\x20color:\x20#DE350B;\x20padding-right:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-details\x20{\x20display:\x20none;\x20flex-direction:\x20column;\x20font-size:\x2010.5px;\x20margin-top:\x2024px;\x20gap:\x204px;\x20font-weight:\x20600;\x20padding:\x206px;\x20background:\x20var(--bg-box);\x20border-radius:\x204px;\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.det-row\x20{\x20display:\x20flex;\x20justify-content:\x20space-between;\x20align-items:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.action-zone\x20{\x20padding:\x208px;\x20background:\x20var(--bg-action);\x20display:\x20flex;\x20gap:\x204px;\x20border-top:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool\x20{\x20flex:\x201;\x20height:\x2028px;\x20border:\x20none;\x20border-radius:\x204px;\x20font-weight:\x20700;\x20font-size:\x2012.5px;\x20cursor:\x20pointer;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--btn-neutral-text);\x20transition:\x20all\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20', H[aK(0x123)](a3);
        const a4 = document[aK(0xff)](aK(0xb2));
        a4['className'] = aK(0x175);
        const a5 = document[aK(0xff)](aK(0xb2));
        a5['id'] = aK(0x189), a5[aK(0x148)] = aK(0xab);
        const a6 = document[aK(0xff)](aK(0xe9));
        a6[aK(0x148)] = aK(0x14b), a6['innerText'] = '—', a6[aK(0xe4)] = aK(0xde), a6[aK(0x120)](aK(0x13b), ai => {
            const aL = aK;
            ai[aL(0xad)](), a4[aL(0xdd)][aL(0x139)](aL(0x114)), a6['innerText'] = a4[aL(0xdd)][aL(0x15e)](aL(0x114)) ? '🗖' : '—';
        }), a5[aK(0x123)](a6), a5[aK(0x17b)](aK(0x105), '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-fill\x22\x20id=\x22mr-shift-fill\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-text\x22\x20id=\x22mr-shift-text\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-sub\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20'), a4[aK(0x123)](a5);
        const a7 = document['createElement']('div');
        a7[aK(0x148)] = aK(0x159);
        const a8 = document[aK(0xff)]('div');
        a8['className'] = aK(0xcb), a8[aK(0x183)] = aK(0x155);
        const a9 = document['createElement'](aK(0xb2));
        a9['id'] = aK(0x182), a9[aK(0x148)] = aK(0x10e), a9[aK(0x112)] = 'Loading...', a8[aK(0x123)](a9), a7['appendChild'](a8);
        const aa = document[aK(0xff)]('div');
        aa[aK(0x148)] = aK(0x17a), aa['innerHTML'] = aK(0x197);
        const ab = document[aK(0xff)](aK(0xb2));
        ab['id'] = aK(0xba), ab[aK(0x148)] = aK(0xf1), ab[aK(0xe4)] = 'Click\x20để\x20làm\x20rõ', ab[aK(0x112)] = '--', ab[aK(0x120)](aK(0x13b), ai => {
            const aM = aK;
            ai[aM(0xad)](), ab['classList'][aM(0x139)](aM(0x19b));
        }), aa[aK(0x123)](ab), a7[aK(0x123)](aa), a4[aK(0x123)](a7);
        const ac = document[aK(0xff)](aK(0xb2));
        ac[aK(0x148)] = aK(0x193), ac[aK(0xe4)] = aK(0x129), ac['innerHTML'] = '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-1\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-1\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-2\x22\x20style=\x22display:none;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-2\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-marker\x22\x20id=\x22mr-marker-target\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-target\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-deadline\x22\x20id=\x22mr-marker-deadline\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-deadline\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-yellow\x22\x20id=\x22mr-marker-yellow\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-red-warn\x22\x20id=\x22mr-marker-red-warn\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-details\x22\x20id=\x22mr-progress-details\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#FF991F;\x22><span>🎯\x20To\x20Target:</span>\x20<span\x20id=\x22det-target\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#DE350B;\x22><span>🚨\x20To\x20Deadline:</span>\x20<span\x20id=\x22det-deadline\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20';
        const ad = (ai = ![]) => {
            const aN = aK, aj = H[aN(0xe8)](aN(0x162));
            if (ai || a4[aN(0xdd)][aN(0x15e)](aN(0xa7))) {
                a4[aN(0xdd)][aN(0x121)](aN(0xa7));
                if (aj)
                    aj[aN(0xbf)][aN(0x18a)] = aN(0xd8);
                I && (clearTimeout(I), I = null);
            } else {
                a4[aN(0xdd)]['add'](aN(0xa7));
                if (aj)
                    aj[aN(0xbf)]['display'] = aN(0x158);
                if (I)
                    clearTimeout(I);
                I = setTimeout(() => {
                    ad(!![]);
                }, 0x1b58);
            }
        };
        ac[aK(0x120)](aK(0x13b), ai => {
            const aO = aK;
            ai[aO(0xad)](), ad();
        }), a4[aK(0x123)](ac);
        const ae = document[aK(0xff)]('div');
        ae[aK(0x148)] = aK(0x10a);
        const af = K('U', 'Left-Click:\x20Mở\x20Full\x20|\x20Right-Click:\x20Mở\x20Client\x20Tag', () => M(aK(0x173), ![]), () => N(aK(0x173), ![]), () => M(aK(0x173), !![])), ag = K('Z', aK(0xae), () => M(aK(0xc3), ![]), () => N(aK(0xc3), ![]), () => M('Z:\x5c01.Ursin\x20Photo', !![])), ah = K('S', aK(0xd1), O, P);
        ae[aK(0x123)](af), ae[aK(0x123)](ag), ae[aK(0x123)](ah), a4[aK(0x123)](ae), H[aK(0x123)](a4);
    }
    function K(a1, a2, a3, a4, a5 = null) {
        const aP = aC, a6 = document[aP(0xff)]('button');
        a6['className'] = 'btn-tool', a6[aP(0x183)] = a1, a6[aP(0xe4)] = a2;
        let a7 = null;
        return a6[aP(0x120)](aP(0x13b), a8 => {
            const aQ = aP;
            a8['stopPropagation'](), a8[aQ(0x11e)]();
            if (a7)
                clearTimeout(a7);
            a7 = setTimeout(() => {
                a3();
            }, 0xfa);
        }), a6['addEventListener']('dblclick', a8 => {
            const aR = aP;
            a8[aR(0xad)](), a8[aR(0x11e)]();
            if (a7)
                clearTimeout(a7);
            a4();
        }), a5 && a6[aP(0x120)]('contextmenu', a8 => {
            const aS = aP;
            a8['stopPropagation'](), a8[aS(0x11e)](), a5();
        }), a6;
    }
    function L(a1, a2 = ![]) {
        const aT = aC;
        if (!k)
            return null;
        let a3 = [a1];
        const a4 = C(k);
        a3['push'](a4[aT(0x153)]), a3['push'](a4[aT(0xa9)]), a3[aT(0xcc)](a4['day']);
        if (n)
            a3[aT(0xcc)](n);
        if (o && !a2)
            a3[aT(0xcc)](o);
        return a3[aT(0xc1)]('\x5c');
    }
    function M(a1, a2 = ![]) {
        const aU = aC, a3 = L(a1, a2);
        if (!a3)
            return;
        const a4 = /OPR\//i['test'](navigator[aU(0xb8)]) || /Opera/i[aU(0x179)](navigator[aU(0xb8)]);
        if (a4) {
            const a5 = document[aU(0xff)]('a');
            a5['href'] = aU(0x190) + encodeURIComponent(a3), a5[aU(0xa5)] = aU(0x199), a5[aU(0xdf)] = aU(0xf5), document[aU(0x186)]['appendChild'](a5), a5[aU(0x13b)](), setTimeout(() => a5[aU(0x121)](), 0x1f4);
        } else {
            let a6 = document[aU(0xe8)]('mr-folder-iframe');
            !a6 && (a6 = document[aU(0xff)](aU(0x10f)), a6['id'] = aU(0x144), a6[aU(0xbf)][aU(0x18a)] = aU(0xd8), document['body']['appendChild'](a6)), a6[aU(0xa8)] = aU(0x1a1), setTimeout(() => {
                const aV = aU;
                a6[aV(0xa8)] = aV(0x190) + encodeURIComponent(a3);
            }, 0x32);
        }
        Q(aU(0xfd));
    }
    function N(a1, a2 = ![]) {
        const aW = aC, a3 = L(a1, a2);
        a3 && navigator['clipboard'][aW(0x106)](a3)[aW(0x127)](() => Q('Copied\x20path!'));
    }
    function O() {
        const aX = aC;
        let a1 = aX(0x10b), a2 = '🟢';
        if (l) {
            const a3 = C(l);
            let a4 = Math[aX(0x104)]((l[aX(0x111)]() - Date[aX(0xd3)]()) / 0xea60), a5 = a4 < 0x0 ? 0x0 : a4, a6 = Math[aX(0x104)](a5 / 0x3c), a7 = a5 % 0x3c, a8 = '(' + (a6 > 0x0 ? a6 + 'h\x20' : '') + a7 + aX(0x1a2);
            if (a5 > 0x3c)
                a2 = '🟢';
            else {
                if (a5 > 0x1e)
                    a2 = '🟡';
                else
                    a2 = '🔴';
            }
            a1 = a3['hour'] + ':' + a3[aX(0x15b)] + '\x20' + a8;
        }
        navigator['clipboard'][aX(0x106)](location['href'] + aX(0xe3) + a1 + '\x20' + a2)[aX(0x127)](() => Q('Copied\x20Simple\x20Slack!'));
    }
    function P() {
        const aY = aC, a1 = n ? n : aY(0x10b);
        let a2 = 'N/A', a3 = 'N/A', a4 = '🟢';
        if (l) {
            const a7 = C(l);
            let a8 = Math[aY(0x104)]((l[aY(0x111)]() - Date[aY(0xd3)]()) / 0xea60), a9 = a8 < 0x0 ? 0x0 : a8, aa = Math[aY(0x104)](a9 / 0x3c), ab = a9 % 0x3c, ac = '(' + (aa > 0x0 ? aa + 'h\x20' : '') + ab + 'm\x20remaining)', ad = aY(0xaf) + (aa > 0x0 ? aa + 'h\x20' : '') + ab + aY(0x1a0);
            if (a9 > 0x3c)
                a4 = '🟢';
            else {
                if (a9 > 0x1e)
                    a4 = '🟡';
                else
                    a4 = '🔴';
            }
            a2 = a7[aY(0xbc)] + ':' + a7[aY(0x15b)] + '\x20' + ac + ',\x20' + a7[aY(0xb6)] + '/' + a7['month'] + '/' + a7[aY(0x153)], a3 = a7['hour'] + ':' + a7[aY(0x15b)] + '\x20' + ad + ',\x20' + a7[aY(0xb6)] + '/' + a7[aY(0xa9)] + '/' + a7[aY(0x153)];
        }
        const a5 = aY(0x12c) + u + ',\x0aCould\x20you\x20please\x20help\x20with\x20this\x20QC2?\x0a•\x20' + location[aY(0x149)] + ',\x20' + a1 + '\x0a•\x20Deadline:\x20' + a2 + '\x20' + a4 + aY(0x134), a6 = aY(0x12c) + u + aY(0xf6) + location['href'] + '\x22>' + location['href'] + aY(0xa2) + a1 + '<br>•\x20Deadline:\x20' + a3 + '\x20' + a4 + aY(0x157);
        try {
            const ae = new ClipboardItem({
                'text/plain': new Blob([a5], { 'type': aY(0xdc) }),
                'text/html': new Blob([a6], { 'type': aY(0xce) })
            });
            navigator['clipboard']['write']([ae])[aY(0x127)](() => Q(aY(0x196)));
        } catch (af) {
            navigator[aY(0x14a)]['writeText'](a5), Q(aY(0x196));
        }
    }
    function Q(a1) {
        const aZ = aC;
        if (!H)
            return;
        let a2 = document[aZ(0xff)]('div');
        a2[aZ(0x112)] = a1, a2[aZ(0xbf)][aZ(0x16e)] = aZ(0x174), H['appendChild'](a2), setTimeout(() => {
            const b0 = aZ;
            a2[b0(0xbf)][b0(0x165)] = '10px', a2[b0(0xbf)][b0(0x156)] = '1';
        }, 0xa), setTimeout(() => {
            const b1 = aZ;
            a2['style'][b1(0x156)] = '0', a2[b1(0xbf)]['bottom'] = b1(0x195), setTimeout(() => a2[b1(0x121)](), 0x12c);
        }, 0x7d0);
    }
    function R(a1) {
        const b2 = aC;
        if (z[b2(0xa6)] === a1) {
            let a6 = document['querySelector']('link[rel*=\x27icon\x27]');
            if (a6 && a6['href'] === z[b2(0x128)])
                return;
        }
        const a2 = document[b2(0xff)](b2(0x125));
        a2[b2(0xc0)] = 0x40, a2['width'] = 0x40;
        const a3 = a2[b2(0x14d)]('2d');
        a3['font'] = b2(0xd4), a3['fillText'](a1, 0x0, 0x37);
        const a4 = a2[b2(0xb7)]();
        let a5 = document['querySelector'](b2(0x172));
        !a5 && (a5 = document[b2(0xff)](b2(0x11d)), a5[b2(0xdf)] = b2(0xfa), document[b2(0x19c)][b2(0x123)](a5)), a5[b2(0xc2)] = b2(0x19e), a5[b2(0x149)] = a4, z[b2(0xa6)] = a1, z[b2(0x128)] = a4;
    }
    function S() {
        const b3 = aC;
        if (z[b3(0xa6)] === b3(0x124))
            return;
        let a1 = document[b3(0x150)](b3(0x172));
        if (a1)
            a1[b3(0x149)] = b3(0x16a);
        z[b3(0xa6)] = 'reset', z[b3(0x128)] = b3(0x16a);
    }
    function T(a1, a2) {
        const b4 = aC, a3 = n ? '[' + n + ']\x20' : '', a4 = o ? o : b4(0x10b);
        GM_notification({
            'title': a2 + b4(0x18d) + a1 + 'm!',
            'text': b4(0xe2) + a3 + a4 + '\x0aOP:\x20' + t + b4(0x11b) + u,
            'timeout': 0x2710
        });
    }
    function U(a1) {
        const b5 = aC;
        if (a1 === 0x0)
            return '0m';
        let a2 = a1 < 0x0 ? '-' : '', a3 = Math[b5(0x101)](a1), a4 = Math['floor'](a3 / 0x3c), a5 = a3 % 0x3c;
        return a2 + (a4 > 0x0 ? a4 + 'h\x20' : '') + (a5 + 'm');
    }
    function V(a1) {
        const b6 = aC;
        if (!H)
            return;
        const a2 = H['querySelector'](b6(0x142)), a3 = H['getElementById'](b6(0xe6)), a4 = H['getElementById'](b6(0xea)), a5 = H['getElementById'](b6(0x167)), a6 = H[b6(0xe8)](b6(0x14c)), a7 = H[b6(0xe8)](b6(0x15d)), a8 = H['getElementById'](b6(0xcf)), a9 = H[b6(0xe8)](b6(0x180)), aa = H[b6(0xe8)](b6(0xac));
        if (!a5 || !a2)
            return;
        if (!l || !m || !a1) {
            a5[b6(0xbf)][b6(0x102)] = '0%', a6[b6(0xbf)][b6(0x102)] = '0%', a2[b6(0xbf)][b6(0x18a)] = b6(0x198);
            return;
        }
        const ab = l[b6(0x111)](), ac = m[b6(0x111)](), ad = a1;
        if (a9) {
            const ap = C(m);
            a9[b6(0x112)] = ap['hour'] + ':' + ap[b6(0x15b)];
        }
        if (aa) {
            const aq = C(l);
            aa[b6(0x112)] = aq['hour'] + ':' + aq['minute'];
        }
        const ae = Math[b6(0x104)]((ab - ad) / 0xea60), af = Math[b6(0x104)]((ac - ad) / 0xea60);
        if (ae < 0x0) {
            a2[b6(0xbf)]['display'] = b6(0xd8);
            return;
        } else
            a2[b6(0xbf)][b6(0x18a)] = b6(0x198);
        a7 && a8 && (a7[b6(0x112)] = af >= 0x0 ? U(af) : b6(0x170) + U(Math[b6(0x101)](af)), a8[b6(0x112)] = U(ae));
        let ag = p === !![];
        if (!ag && k && l) {
            const ar = (l[b6(0x111)]() - k['getTime']()) / 0x36ee80;
            ar >= 23.9 && (ag = !![]);
        }
        const ah = 0xc * 0x36ee80;
        let ai, aj, ak, al;
        if (ag) {
            a4[b6(0xbf)]['display'] = 'block', a3[b6(0xe4)] = b6(0x13a), a4[b6(0xe4)] = b6(0x164), ai = ab - 0x18 * 0x36ee80, aj = ab - 0xc * 0x36ee80, ak = ab - 0xc * 0x36ee80, al = ab;
            let as = (ad - ai) / ah * 0x64;
            a5[b6(0xbf)][b6(0x102)] = Math[b6(0x184)](0x0, Math['min'](0x64, as)) + '%';
            let at = (ad - ak) / ah * 0x64;
            a6[b6(0xbf)][b6(0x102)] = Math['max'](0x0, Math[b6(0xe1)](0x64, at)) + '%';
        } else {
            a4[b6(0xbf)][b6(0x18a)] = b6(0xd8), a3[b6(0xe4)] = '12h\x20->\x200h\x20trước\x20Deadline', ai = ab - 0xc * 0x36ee80, aj = ab, ak = null, al = null;
            let au = (ad - ai) / ah * 0x64;
            a5[b6(0xbf)][b6(0x102)] = Math[b6(0x184)](0x0, Math['min'](0x64, au)) + '%', a6[b6(0xbf)][b6(0x102)] = '0%';
        }
        function am(av, aw) {
            const b7 = b6, ax = H[b7(0xe8)](av);
            if (!ax)
                return;
            if (aw >= ai && aw <= aj)
                a3[b7(0x123)](ax), ax[b7(0xbf)][b7(0x18a)] = 'block', ax[b7(0xbf)]['left'] = (aw - ai) / ah * 0x64 + '%';
            else
                ag && aw > ak && aw <= al ? (a4['appendChild'](ax), ax[b7(0xbf)][b7(0x18a)] = 'block', ax[b7(0xbf)][b7(0x169)] = (aw - ak) / ah * 0x64 + '%') : ax['style']['display'] = 'none';
        }
        am('mr-marker-target', ac), am('mr-marker-deadline', ab), am(b6(0x10c), ac - 0x36ee80), am(b6(0x168), ab - 0x1b7740);
        const an = Math[b6(0x104)]((ac - ad) / 0xea60);
        let ao = b6(0xf8);
        if (ae <= 0x1e)
            ao = b6(0xa1);
        else {
            if (an > 0x3c)
                ao = '#22A06B';
            else {
                if (an >= 0x0)
                    ao = b6(0x115);
            }
        }
        a5['style'][b6(0x12d)] = ao, a6[b6(0xbf)][b6(0x12d)] = ao;
    }
    function W() {
        const b8 = aC;
        if (!H)
            return;
        const a1 = H[b8(0xe8)](b8(0xba));
        if (!a1)
            return;
        let a2 = a1[b8(0x150)](b8(0xaa));
        !a2 && (a1[b8(0x183)] = b8(0xee), a2 = a1[b8(0x150)](b8(0xaa)));
        if (!l || !m) {
            a2[b8(0x112)] = '--', a1[b8(0xbf)][b8(0x12d)] = b8(0x163), a1['style']['color'] = b8(0x15f);
            return;
        }
        const a3 = Math['floor']((l - m) / 0xea60);
        let a4 = b8(0xa1), a5 = b8(0x177);
        if (a3 > 0x78)
            a4 = b8(0xc6), a5 = b8(0x177);
        else {
            if (a3 > 0x3c)
                a4 = b8(0x115), a5 = b8(0x17d);
            else
                a3 > 0x1e && (a4 = b8(0xf8), a5 = b8(0x17d));
        }
        let a6 = Math[b8(0x104)](a3 / 0x3c);
        a2[b8(0x112)] = a3 >= 0x3c ? a6 + 'h+' : a3 + 'm', a1[b8(0xbf)]['background'] = a4, a1['style'][b8(0x137)] = a5;
    }
    function X(a1) {
        const b9 = aC;
        if (!H)
            return;
        const a2 = H[b9(0xe8)]('mr-timer'), a3 = G();
        if (a1 === null) {
            a2 && (a2[b9(0x183)] = b9(0x15a), a2[b9(0xbf)][b9(0x12d)] = 'var(--bg-box)', a2['style'][b9(0x137)] = b9(0x15f));
            S(), g = 0x0, h = 0x0;
            return;
        }
        const a4 = a1 < 0x0 ? 0x0 : a1, a5 = E(a4, q);
        if (a2) {
            if (a3) {
                a2[b9(0x112)] = 'Closed';
                const aa = H[b9(0xb9)][b9(0xdd)]['contains']('dark-mode');
                a2[b9(0xbf)]['background'] = aa ? b9(0x181) : b9(0x15c), a2['style'][b9(0x137)] = aa ? b9(0xc5) : b9(0xb4);
            } else
                a2[b9(0x112)] = a4 <= 0x0 ? b9(0xfb) : U(a4), a2[b9(0xbf)][b9(0x12d)] = a5['bg'], a2['style'][b9(0x137)] = a5[b9(0x137)];
        }
        let a6 = document[b9(0xe4)][b9(0x19a)](/^(?:✅|☑️|🔵|🔷|🟢|🟩|💚|🟡|🟨|💛|🟠|🟧|🧡|🔴|🟥|❤️|❕|⏳|⏰|🆘|💥|\s|\uFE0F|\u200D)+/gu, '')[b9(0x19a)](/^\[(?:-?(?:\d+h\s*)?\d+m|Closed)\]\s*/i, '')[b9(0xc8)](), a7 = a3 ? b9(0xfb) : U(a4), a8 = '[' + a7 + ']\x20' + a6;
        if (document[b9(0xe4)] !== a8)
            document[b9(0xe4)] = a8;
        if (a3) {
            R('🔷'), g = 0x0, h = 0x0;
            return;
        }
        let a9 = 0x0;
        if (a4 <= 0x14 && a4 > 0x0)
            a9 = 0x3;
        else {
            if (a4 <= 0x3c && a4 > 0x14)
                a9 = 0x1;
        }
        if (a9 > 0x0) {
            if (j)
                S();
            else
                R(a5[b9(0x109)]);
            g = a9;
            try {
                r && v['includes'](r) && h !== a9 && (T(a4, a5[b9(0x109)]), h = a9);
            } catch (ab) {
            }
        } else
            R(a5[b9(0x109)]), g = 0x0, h = 0x0;
    }
    function Y() {
        const ba = aC, a1 = document[ba(0xe8)]('mervyn-shadow-host');
        if (!a1)
            return;
        const a2 = document[ba(0x154)], a3 = a2[ba(0x18e)](ba(0x178)) || a2[ba(0x18e)]('data-theme');
        let a4 = ![];
        if (a3 === ba(0xef))
            a4 = !![];
        else {
            if (a3 === ba(0x16c))
                a4 = ![];
            else
                a4 = window[ba(0x185)] && window[ba(0x185)](ba(0x191))[ba(0x11c)];
        }
        if (a4)
            a1[ba(0xdd)][ba(0x10d)](ba(0xf7));
        else
            a1[ba(0xdd)][ba(0x121)](ba(0xf7));
    }
    function Z() {
        const bb = aC;
        if (!s)
            return;
        try {
            j = !j;
            if (location[bb(0x149)] !== w) {
                w = location[bb(0x149)], k = null, l = null, m = null, n = null, o = null, p = null, t = bb(0x103), u = 'Unassigned', v = '', q = null, x = 0x0, g = 0x0, h = 0x0, S();
                let a4 = document['title'][bb(0x19a)](/^(?:✅|☑️|🔵|🔷|🟢|🟩|💚|🟡|🟨|💛|🟠|🟧|🧡|🔴|🟥|❤️|❕|⏳|⏰|🆘|💥|\s|\uFE0F|\u200D)+/gu, '')['replace'](/^\[(?:-?(?:\d+h\s*)?\d+m|Closed)\]\s*/i, '')['trim']();
                document[bb(0xe4)] = a4;
                if (H) {
                    const a5 = H['getElementById'](bb(0x182));
                    a5 && (a5['innerText'] = bb(0x16d), a5['style'][bb(0x12d)] = bb(0x163), a5[bb(0xbf)][bb(0x137)] = bb(0x15f));
                    const a6 = H[bb(0xe8)](bb(0x167)), a7 = H[bb(0xe8)](bb(0x14c)), a8 = H[bb(0xe8)](bb(0x113)), a9 = H[bb(0xe8)](bb(0x10c)), aa = H[bb(0xe8)](bb(0x14e)), ab = H[bb(0x150)](bb(0x142));
                    if (a6)
                        a6[bb(0xbf)][bb(0x102)] = '0%';
                    if (a7)
                        a7[bb(0xbf)][bb(0x102)] = '0%';
                    if (a8)
                        a8[bb(0xbf)]['display'] = bb(0xd8);
                    if (a9)
                        a9[bb(0xbf)][bb(0x18a)] = bb(0xd8);
                    if (aa)
                        aa['style'][bb(0x18a)] = bb(0xd8);
                    if (ab)
                        ab['style']['display'] = 'block';
                    const ac = H[bb(0xe8)]('mr-shift-fill');
                    if (ac)
                        ac['style'][bb(0x102)] = '0%';
                    const ad = H[bb(0xe8)]('mr-shift-text');
                    if (ad)
                        ad[bb(0x183)] = bb(0xe7);
                    const ae = H[bb(0x150)]('.panel');
                    if (ae)
                        ae[bb(0xdd)][bb(0x121)]('zoomed');
                    I && (clearTimeout(I), I = null);
                    const af = H[bb(0xe8)](bb(0x162));
                    if (af)
                        af['style'][bb(0x18a)] = bb(0xd8);
                }
            }
            const a1 = Date['now'](), a2 = new Date(new Date(a1)[bb(0x116)](bb(0x151), { 'timeZone': bb(0x187) })), a3 = location['pathname'][bb(0x11a)](/\/browse\/([^?#]+)/);
            if (a3) {
                const ag = a3[0x1], ah = ag[bb(0x132)]()[bb(0x118)]('IN-');
                let ai = ![];
                if (x === 0x0)
                    ai = !![];
                else {
                    if (ah && q) {
                        const aj = q[bb(0x145)](), ak = aj[bb(0xf0)]('in\x20progress') || aj[bb(0xf0)](bb(0xf9)) || aj[bb(0xf0)](bb(0xf2)), al = aj[bb(0xf0)]('pending');
                        if (ak && a1 - x > 0xbb8)
                            ai = !![];
                        else
                            al && a1 - x > 0x7530 && (ai = !![]);
                    }
                }
                ai && !y && (F(ag), x = a1);
                J(), Y();
                if (H) {
                    const am = H[bb(0xe8)]('mr-shift-text'), an = H[bb(0xe8)](bb(0xd2));
                    if (am && an) {
                        const ao = a2[bb(0x146)](bb(0x151), {
                                'hour12': ![],
                                'hour': bb(0x133),
                                'minute': '2-digit'
                            }), ap = B();
                        am['innerHTML'] = bb(0x160) + ao + '</div><div\x20class=\x22time-sub\x22>[' + ap[bb(0x13c)] + bb(0xd7) + ap[bb(0x130)] + bb(0x12a), an[bb(0xbf)]['width'] = ap[bb(0x192)] + '%';
                        if (ap['pct'] > 0x5a)
                            an[bb(0xbf)][bb(0x12d)] = bb(0xc9);
                        else
                            an['style']['background'] = bb(0xc4);
                    }
                }
                if (l) {
                    const aq = Math[bb(0x104)]((l['getTime']() - a1) / 0xea60);
                    X(aq), W(), V(a1);
                } else
                    X(null);
            } else {
                const ar = document[bb(0xe8)](bb(0xd9));
                if (ar)
                    ar[bb(0x121)]();
                H = null, S();
            }
        } catch (as) {
            console[bb(0x161)](bb(0xbd), as);
        }
        i = setTimeout(Z, 0x3e8);
    }
    async function a0() {
        const bc = aC;
        if (!location['pathname'][bc(0xf0)](bc(0x194))) {
            setTimeout(a0, 0x3e8);
            return;
        }
        try {
            const a1 = await fetch(bc(0xcd), {
                'headers': { 'Accept': bc(0xb0) },
                'credentials': 'same-origin'
            });
            if (a1['ok']) {
                const a2 = await a1['json']();
                a2 && a2[bc(0x12f)] && (r = a2[bc(0x12f)], /^e[-\s]/i[bc(0x179)](r) ? (console[bc(0x117)](bc(0xda) + r), s = !![], Z()) : console[bc(0x143)]('🔴\x20Jira\x20Tool\x20Pro:\x20Truy\x20cập\x20bị\x20TỪ\x20CHỐI.\x20Bạn\x20không\x20thuộc\x20nhóm\x20Editor\x20(E).'));
            }
        } catch (a3) {
            console[bc(0x161)]('Jira\x20Tool\x20Pro\x20-\x20Auth\x20Error:', a3), setTimeout(a0, 0x1388);
        }
    }
    a0();
}()));
function c() {
    const bd = [
        'canvas',
        '01:30-09:30',
        'then',
        'url',
        'Click\x20để\x20Xem/Đóng\x20Timeline\x20(Tự\x20đóng\x20sau\x207s)',
        '</div>',
        'heart',
        'Hi\x20',
        'background',
        'json',
        'displayName',
        'remain',
        'assignee',
        'toUpperCase',
        '2-digit',
        '\x0aThank\x20you!',
        '6390cNrQns',
        'DateTimeFormat',
        'color',
        'console',
        'toggle',
        '24h\x20->\x2012h\x20trước\x20Deadline',
        'click',
        'label',
        'done',
        'created',
        'table',
        'getSeconds',
        'string',
        '.progress-container',
        'warn',
        'mr-folder-iframe',
        'toLowerCase',
        'toLocaleTimeString',
        'shadowRoot',
        'className',
        'href',
        'clipboard',
        'btn-minimize',
        'mr-fill-2',
        'getContext',
        'mr-marker-red',
        'apply',
        'querySelector',
        'en-US',
        '94tufMTD',
        'year',
        'documentElement',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TIME\x20LEFT</div>',
        'opacity',
        '<br>Thank\x20you!',
        'flex',
        'info-zone',
        'No\x20Data',
        'minute',
        '#E9F2FF',
        'det-target',
        'contains',
        'var(--text-primary)',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20',
        'error',
        'mr-progress-details',
        'var(--bg-box)',
        '12h\x20->\x200h\x20trước\x20Deadline',
        'bottom',
        'UTC',
        'mr-fill-1',
        'mr-marker-red-warn',
        'left',
        '/favicon.ico',
        'split',
        'light',
        'Loading...',
        'cssText',
        'pending',
        'Overdue\x20',
        '7902470XNqpff',
        'link[rel*=\x27icon\x27]',
        'U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery',
        'position:\x20absolute;\x20bottom:\x20-30px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20background:\x20var(--btn-slack-bg);\x20color:\x20var(--btn-slack-text);\x20font-size:\x2010px;\x20padding:\x204px\x208px;\x20border-radius:\x204px;\x20opacity:\x200;\x20transition:\x20all\x200.3s;\x20white-space:\x20nowrap;\x20pointer-events:\x20none;\x20z-index:\x2010;',
        'panel',
        'prototype',
        '#ffffff',
        'data-color-mode',
        'test',
        'stat-right',
        'insertAdjacentHTML',
        '09:30-17:00',
        '#172B4D',
        'description',
        'customfield_15682',
        'lbl-target',
        '#1D2A43',
        'mr-timer',
        'innerHTML',
        'max',
        'matchMedia',
        'body',
        'Europe/Oslo',
        'same-origin',
        'mr-oslo-clock',
        'display',
        '3954680UafvRV',
        '08:30-16:00',
        '\x20Deadline\x20in\x20',
        'getAttribute',
        'round',
        'openfolder://',
        '(prefers-color-scheme:\x20dark)',
        'pct',
        'progress-container',
        '/browse/',
        '-30px',
        'Copied\x20Full\x20Slack!',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TARGET\x20GAP</div>',
        'block',
        '_blank',
        'replace',
        'active-val',
        'head',
        'customfield_10800',
        'image/png',
        'status',
        'm\x20remaining</b>)',
        'about:blank',
        'm\x20remaining)',
        'customfield_10701',
        '#DE350B',
        '</a>,\x20',
        '33296veekIR',
        '16:00-00:30',
        'target',
        'emoji',
        'zoomed',
        'src',
        'month',
        '.gap-val',
        'oslo-clock',
        'lbl-deadline',
        'stopPropagation',
        'Left-Click:\x20Mở\x20Full\x20|\x20Right-Click:\x20Mở\x20Client\x20Tag',
        '(<b>',
        'application/json',
        'bind',
        'div',
        '4679298swykHo',
        '#0C66E4',
        '577899RebqwZ',
        'day',
        'toDataURL',
        'userAgent',
        'host',
        'mr-gap',
        '{}.constructor(\x22return\x20this\x22)(\x20)',
        'hour',
        'Jira\x20Tool\x20Pro\x20Loop\x20Error:',
        'Jira\x20Tool\x20Pro\x20-\x20API\x20Fetch\x20Error:',
        'style',
        'height',
        'join',
        'type',
        'Z:\x5c01.Ursin\x20Photo',
        'rgba(34,\x20160,\x20107,\x200.5)',
        '#579DFF',
        '#22A06B',
        'textContent',
        'trim',
        'rgba(222,\x2053,\x2011,\x200.5)',
        'info',
        'stat-left',
        'push',
        '/rest/api/3/myself',
        'text/html',
        'det-deadline',
        'closed',
        'Click:\x20Form\x20Ngắn\x20|\x20Dbl-Click:\x20Form\x20Chi\x20Tiết',
        'mr-shift-fill',
        'now',
        '55px\x20sans-serif',
        'xo\x20editing',
        'value',
        ']\x20⏱\x20',
        'none',
        'mervyn-shadow-host',
        '🟢\x20Jira\x20Tool\x20Pro:\x20Đã\x20xác\x20thực\x20phân\x20quyền\x20cấp\x20cao\x20cho\x20',
        'open',
        'text/plain',
        'classList',
        'Thu\x20gọn\x20/\x20Phóng\x20to',
        'rel',
        'urcxo',
        'min',
        'Task:\x20',
        '\x0aDL:\x20',
        'title',
        'summary',
        'track-1',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div><div\x20class=\x22time-sub\x22></div>',
        'getElementById',
        'button',
        'track-2',
        'numeric',
        'forEach',
        '/rest/api/2/issue/',
        '<span\x20class=\x22gap-val\x22></span>',
        'dark',
        'includes',
        'box\x20box-gap',
        'quality\x20control\x202',
        'length',
        'fields',
        'noopener\x20noreferrer',
        ',<br>Could\x20you\x20please\x20help\x20with\x20this\x20QC2?<br>•\x20<a\x20href=\x22',
        'dark-mode',
        '#FF991F',
        'scheduled\x20for\x20processing',
        'shortcut\x20icon',
        'Closed',
        'toString',
        'Opening\x20folder...',
        '00:30-08:30',
        'createElement',
        '2879VKvkkt',
        'abs',
        'width',
        'Unassigned',
        'floor',
        'beforeend',
        'writeText',
        'attachShadow',
        'no-store',
        'icon',
        'action-zone',
        'N/A',
        'mr-marker-yellow',
        'add',
        'box',
        'iframe',
        '5526654pIKwgK',
        'getTime',
        'innerText',
        'mr-progress-marker',
        'minimized',
        '#FFC400',
        'toLocaleString',
        'log',
        'startsWith',
        'square',
        'match',
        '\x20|\x20QC2:\x20',
        'matches',
        'link',
        'preventDefault',
        '17:00-01:30',
        'addEventListener',
        'remove',
        'customfield_10602',
        'appendChild',
        'reset'
    ];
    c = function () {
        return bd;
    };
    return c();
}
