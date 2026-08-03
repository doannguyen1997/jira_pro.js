// ==UserScript==
// @name         Jira Tool Pro (Hybrid Sync & Auth Guard)
// @namespace    http://tampermonkey.net/
// @version      7.16
// @description  Bản 7.16: Tích hợp Hybrid Sync. Task "IN-" cập nhật Real-time 3s/lần. Các Task khác chỉ lấy API 1 lần khi load trang. Tối ưu chống Race Condition và Iframe.
// @match        *://kolbiss.jira.com/*
// @grant        GM_notification
// @updateURL    https://jira-pro-js.pages.dev/jira_tool.js
// @downloadURL  https://jira-pro-js.pages.dev/jira_tool.js
// ==/UserScript==

/* eslint-disable */
/* jshint ignore:start */
function d(a, b) {
    a = a - 0x15d;
    const e = c();
    let f = e[a];
    return f;
}
(function (a, b) {
    const ay = d, e = a();
    while (!![]) {
        try {
            const f = parseInt(ay(0x1de)) / 0x1 + -parseInt(ay(0x23d)) / 0x2 * (-parseInt(ay(0x23a)) / 0x3) + -parseInt(ay(0x208)) / 0x4 * (parseInt(ay(0x1eb)) / 0x5) + -parseInt(ay(0x191)) / 0x6 * (-parseInt(ay(0x16c)) / 0x7) + parseInt(ay(0x25b)) / 0x8 * (-parseInt(ay(0x235)) / 0x9) + parseInt(ay(0x1fb)) / 0xa + -parseInt(ay(0x1af)) / 0xb * (-parseInt(ay(0x225)) / 0xc);
            if (f === b)
                break;
            else
                e['push'](e['shift']());
        } catch (g) {
            e['push'](e['shift']());
        }
    }
}(c, 0x9eb40), (function () {
    const aC = d, e = (function () {
            let a1 = !![];
            return function (a2, a3) {
                const a4 = a1 ? function () {
                    const az = d;
                    if (a3) {
                        const a5 = a3[az(0x220)](a2, arguments);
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
                        a5 = Function(aA(0x25a) + aA(0x1b4) + ');')();
                    } catch (a6) {
                        a5 = window;
                    }
                    return a5;
                }, a2 = a1(), a3 = a2['console'] = a2[aB(0x23f)] || {}, a4 = [
                    aB(0x16f),
                    aB(0x1fe),
                    'info',
                    aB(0x1ff),
                    aB(0x19e),
                    aB(0x248),
                    aB(0x1b2)
                ];
            for (let a5 = 0x0; a5 < a4[aB(0x165)]; a5++) {
                const a6 = e[aB(0x20b)][aB(0x1a4)][aB(0x240)](e), a7 = a4[a5], a8 = a3[a7] || a6;
                a6[aB(0x1ee)] = e[aB(0x240)](e), a6[aB(0x22c)] = a8[aB(0x22c)][aB(0x240)](a8), a3[a7] = a6;
            }
        });
    f();
    'use strict';
    let g = 0x0, h = 0x0, i = null, j = ![], k = null, l = null, m = null, n = null, o = null, p = null, q = null, r = null, s = ![], t = aC(0x21f), u = 'Unassigned', v = '', w = location[aC(0x196)], x = 0x0, y = ![], z = {
            'emoji': null,
            'url': null
        };
    function A() {
        const aD = aC, a1 = new Date(), a2 = new Date(a1[aD(0x1b9)](aD(0x23c), { 'timeZone': aD(0x21e) })), a3 = new Date(a1[aD(0x1b9)]('en-US', { 'timeZone': aD(0x206) }));
        return Math[aD(0x232)]((a2[aD(0x258)]() - a3[aD(0x258)]()) / 0x36ee80);
    }
    function B() {
        const aE = aC, a1 = new Date(), a2 = A() === 0x2, a3 = new Date(a1[aE(0x1b9)](aE(0x23c), { 'timeZone': aE(0x21e) })), a4 = a3['getHours']() + a3['getMinutes']() / 0x3c + a3['getSeconds']() / 0xe10;
        let a5 = '', a6 = 0x0, a7 = 0x0, a8 = 0x0;
        if (a2) {
            if (a4 >= 1.5 && a4 < 9.5)
                a5 = aE(0x1e2), a6 = 1.5, a7 = 9.5, a8 = 0x8;
            else
                a4 >= 9.5 && a4 < 0x11 ? (a5 = aE(0x1db), a6 = 9.5, a7 = 0x11, a8 = 7.5) : (a5 = aE(0x193), a6 = 0x11, a7 = 25.5, a8 = 8.5);
        } else {
            if (a4 >= 0.5 && a4 < 8.5)
                a5 = aE(0x215), a6 = 0.5, a7 = 8.5, a8 = 0x8;
            else
                a4 >= 8.5 && a4 < 0x10 ? (a5 = aE(0x1f7), a6 = 8.5, a7 = 0x10, a8 = 7.5) : (a5 = aE(0x19c), a6 = 0x10, a7 = 24.5, a8 = 8.5);
        }
        let a9 = a4;
        a6 >= 0x10 && a4 < 0x10 && (a9 = a4 + 0x18);
        let aa = a7 - a9, ab = (a9 - a6) / a8 * 0x64, ac = Math[aE(0x242)](aa), ad = Math[aE(0x242)]((aa - ac) * 0x3c);
        return {
            'label': a5,
            'remain': ac + 'h\x20' + ad + 'm',
            'pct': Math['min'](0x64, Math[aE(0x205)](0x0, ab))
        };
    }
    function C(a1) {
        const aF = aC, a2 = new Intl['DateTimeFormat'](aF(0x1cf), {
                'timeZone': aF(0x21e),
                'hour12': ![],
                'year': aF(0x20f),
                'month': aF(0x22a),
                'day': aF(0x22a),
                'hour': '2-digit',
                'minute': aF(0x22a)
            }), a3 = a2['formatToParts'](a1);
        let a4 = {};
        return a3[aF(0x1b7)](a5 => a4[a5[aF(0x18c)]] = a5['value']), a4;
    }
    function D(a1) {
        const aG = aC;
        if (!a1 || a1 === aG(0x21f))
            return aG(0x21f);
        const a2 = String(a1)[aG(0x161)](/\(([^)]+)\)/);
        return a2 ? a2[0x1][aG(0x17c)]() : String(a1)[aG(0x243)]('\x20')[0x0][aG(0x17c)]();
    }
    function E(a1) {
        const aH = aC;
        if (a1 > 0x78)
            return {
                'bg': aH(0x16b),
                'color': aH(0x1da),
                'icon': '🟢'
            };
        if (a1 > 0x3c)
            return {
                'bg': '#FFC400',
                'color': aH(0x186),
                'icon': '🟡'
            };
        if (a1 > 0x1e)
            return {
                'bg': aH(0x228),
                'color': aH(0x186),
                'icon': '🟠'
            };
        return {
            'bg': aH(0x201),
            'color': '#ffffff',
            'icon': '🔴'
        };
    }
    async function F(a1) {
        const aI = aC;
        if (y)
            return;
        y = !![];
        try {
            const a2 = await fetch('/rest/api/2/issue/' + a1 + '?fields=summary,description,created,customfield_15682,customfield_10701,customfield_10602,customfield_11300,customfield_10800,assignee,status&_=' + Date[aI(0x255)](), {
                'headers': {
                    'Accept': aI(0x1cd),
                    'Cache-Control': aI(0x1ca),
                    'Pragma': 'no-cache'
                },
                'cache': aI(0x1d2),
                'credentials': 'same-origin'
            });
            if (!a2['ok'])
                throw new Error(aI(0x1ae) + a2[aI(0x1f2)]);
            const a3 = await a2[aI(0x213)](), a4 = location[aI(0x200)][aI(0x161)](/\/browse\/([^?#]+)/);
            if (!a4 || a4[0x1] !== a1)
                return;
            if (a3 && a3[aI(0x181)]) {
                const a5 = a3[aI(0x181)];
                let a6 = null;
                if (a5['description'] && typeof a5[aI(0x1ef)] === aI(0x251)) {
                    const a9 = a5[aI(0x1ef)][aI(0x161)](/Created:\s*(\d{4})-(\d{2})-(\d{2})/i);
                    a9 && (a6 = new Date(Date[aI(0x206)](parseInt(a9[0x1]), parseInt(a9[0x2]) - 0x1, parseInt(a9[0x3]), 0xc, 0x0, 0x0)));
                }
                !a6 && a5[aI(0x1bc)] && (a6 = new Date(a5[aI(0x1bc)]));
                !a6 && a5[aI(0x1f8)] && (a6 = new Date(a5[aI(0x1f8)]));
                k = a6;
                if (a5[aI(0x183)])
                    l = new Date(a5[aI(0x183)]);
                else
                    l = null;
                if (a5[aI(0x184)])
                    m = new Date(a5['customfield_11300']);
                else
                    m = null;
                n = a5[aI(0x241)] ? typeof a5[aI(0x241)] === 'string' ? a5[aI(0x241)] : a5['customfield_10602'][aI(0x202)] : null, o = a5[aI(0x239)] ? a5[aI(0x239)]['replace'](/\s*-\s*XO editing\s*$/i, '')[aI(0x229)](/\s*-\s*Professional standard\s*$/i, '')[aI(0x229)](/[<>:"\/\\|?*]/g, '')[aI(0x17c)]() : null;
                const a7 = (a5[aI(0x239)] || '')['toLowerCase']();
                p = a7[aI(0x25c)](aI(0x21c)) || a7[aI(0x25c)]('urcxo') || a7[aI(0x25c)](aI(0x212));
                let a8 = a5[aI(0x18b)] ? a5['customfield_10800'][aI(0x1ea)] || a5[aI(0x18b)]['value'] || a5[aI(0x18b)] : aI(0x21f);
                t = D(a8), a5['assignee'] && a5[aI(0x1cc)][aI(0x1ea)] ? (v = a5[aI(0x1cc)][aI(0x1ea)], u = D(v)) : (v = '', u = 'Unassigned'), a5[aI(0x1f2)] && a5[aI(0x1f2)][aI(0x222)] ? q = a5['status'][aI(0x222)][aI(0x17c)]()[aI(0x1bf)]() : q = null;
            }
        } catch (aa) {
            console['warn'](aI(0x217), aa);
        } finally {
            y = ![];
        }
    }
    function G() {
        const aJ = aC;
        return q === aJ(0x1d3) || q === aJ(0x21b) || q === aJ(0x1bb);
    }
    let H = null, I = null;
    function J() {
        const aK = aC;
        if (!document['documentElement'])
            return;
        const a1 = document[aK(0x231)]('mervyn-shadow-host');
        if (a1) {
            if (a1[aK(0x227)]) {
                H = a1[aK(0x227)];
                return;
            } else
                a1[aK(0x17e)]();
        }
        const a2 = document['createElement'](aK(0x1aa));
        a2['id'] = aK(0x17d), a2[aK(0x209)][aK(0x233)] = 'position:\x20fixed;\x20right:\x2020px;\x20bottom:\x2020px;\x20z-index:\x20999999;', document[aK(0x237)]['appendChild'](a2), H = a2[aK(0x1ab)]({ 'mode': aK(0x19a) });
        const a3 = document[aK(0x168)]('style');
        a3[aK(0x198)] = aK(0x1a5), H['appendChild'](a3);
        const a4 = document[aK(0x168)](aK(0x1aa));
        a4[aK(0x20e)] = 'panel';
        const a5 = document[aK(0x168)](aK(0x1aa));
        a5['id'] = aK(0x178), a5[aK(0x20e)] = aK(0x236);
        const a6 = document[aK(0x168)](aK(0x1b1));
        a6[aK(0x20e)] = 'btn-minimize', a6[aK(0x1b0)] = '—', a6[aK(0x1f9)] = aK(0x247), a6[aK(0x1c8)](aK(0x254), ai => {
            const aL = aK;
            ai['stopPropagation'](), a4['classList'][aL(0x221)](aL(0x182)), a6['innerText'] = a4['classList']['contains'](aL(0x182)) ? '🗖' : '—';
        }), a5[aK(0x1ed)](a6), a5[aK(0x230)]('beforeend', aK(0x219)), a4[aK(0x1ed)](a5);
        const a7 = document[aK(0x168)]('div');
        a7['className'] = 'info-zone';
        const a8 = document[aK(0x168)](aK(0x1aa));
        a8[aK(0x20e)] = 'stat-left', a8[aK(0x22d)] = aK(0x1a9);
        const a9 = document[aK(0x168)](aK(0x1aa));
        a9['id'] = 'mr-timer', a9[aK(0x20e)] = aK(0x1e9), a9[aK(0x1b0)] = 'Loading...', a8[aK(0x1ed)](a9), a7['appendChild'](a8);
        const aa = document[aK(0x168)](aK(0x1aa));
        aa[aK(0x20e)] = aK(0x172), aa['innerHTML'] = aK(0x1df);
        const ab = document[aK(0x168)]('div');
        ab['id'] = 'mr-gap', ab[aK(0x20e)] = aK(0x22e), ab[aK(0x1f9)] = aK(0x20d), ab[aK(0x1b0)] = '--', ab['addEventListener'](aK(0x254), ai => {
            const aM = aK;
            ai[aM(0x256)](), ab[aM(0x1c1)][aM(0x221)](aM(0x173));
        }), aa[aK(0x1ed)](ab), a7[aK(0x1ed)](aa), a4[aK(0x1ed)](a7);
        const ac = document[aK(0x168)](aK(0x1aa));
        ac[aK(0x20e)] = 'progress-container', ac[aK(0x1f9)] = aK(0x1c0), ac[aK(0x22d)] = aK(0x1c9);
        const ad = (ai = ![]) => {
            const aN = aK, aj = H[aN(0x231)](aN(0x192));
            if (ai || a4[aN(0x1c1)]['contains'](aN(0x15d))) {
                a4[aN(0x1c1)][aN(0x17e)](aN(0x15d));
                if (aj)
                    aj[aN(0x209)][aN(0x177)] = aN(0x1b6);
                I && (clearTimeout(I), I = null);
            } else {
                a4['classList']['add']('zoomed');
                if (aj)
                    aj[aN(0x209)][aN(0x177)] = aN(0x16a);
                if (I)
                    clearTimeout(I);
                I = setTimeout(() => {
                    ad(!![]);
                }, 0x1b58);
            }
        };
        ac['addEventListener'](aK(0x254), ai => {
            const aO = aK;
            ai[aO(0x256)](), ad();
        }), a4[aK(0x1ed)](ac);
        const ae = document[aK(0x168)]('div');
        ae[aK(0x20e)] = aK(0x24c);
        const af = K('U', aK(0x24f), () => M('U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery', ![]), () => N(aK(0x174), ![]), () => M(aK(0x174), !![])), ag = K('Z', 'Left-Click:\x20Mở\x20Full\x20|\x20Right-Click:\x20Mở\x20Client\x20Tag', () => M('Z:\x5c01.Ursin\x20Photo', ![]), () => N(aK(0x238), ![]), () => M(aK(0x238), !![])), ah = K('S', aK(0x169), O, P);
        ae[aK(0x1ed)](af), ae['appendChild'](ag), ae[aK(0x1ed)](ah), a4[aK(0x1ed)](ae), H[aK(0x1ed)](a4);
    }
    function K(a1, a2, a3, a4, a5 = null) {
        const aP = aC, a6 = document[aP(0x168)](aP(0x1b1));
        a6[aP(0x20e)] = aP(0x1d0), a6[aP(0x22d)] = a1, a6['title'] = a2;
        let a7 = null;
        return a6[aP(0x1c8)](aP(0x254), a8 => {
            const aQ = aP;
            a8[aQ(0x256)](), a8[aQ(0x207)]();
            if (a7)
                clearTimeout(a7);
            a7 = setTimeout(() => {
                a3();
            }, 0xfa);
        }), a6['addEventListener']('dblclick', a8 => {
            const aR = aP;
            a8['stopPropagation'](), a8[aR(0x207)]();
            if (a7)
                clearTimeout(a7);
            a4();
        }), a5 && a6[aP(0x1c8)](aP(0x180), a8 => {
            const aS = aP;
            a8[aS(0x256)](), a8[aS(0x207)](), a5();
        }), a6;
    }
    function L(a1, a2 = ![]) {
        const aT = aC;
        if (!k)
            return null;
        let a3 = [a1];
        const a4 = C(k);
        a3['push'](a4[aT(0x1b8)]), a3[aT(0x223)](a4[aT(0x1f5)]), a3[aT(0x223)](a4[aT(0x17b)]);
        if (n)
            a3[aT(0x223)](n);
        if (o && !a2)
            a3['push'](o);
        return a3[aT(0x187)]('\x5c');
    }
    function M(a1, a2 = ![]) {
        const aU = aC, a3 = L(a1, a2);
        if (!a3)
            return;
        const a4 = /OPR\//i['test'](navigator[aU(0x249)]) || /Opera/i[aU(0x179)](navigator[aU(0x249)]);
        if (a4) {
            const a5 = document[aU(0x168)]('a');
            a5[aU(0x196)] = aU(0x188) + encodeURIComponent(a3), a5[aU(0x162)] = aU(0x250), a5[aU(0x24e)] = aU(0x17a), document[aU(0x1dd)][aU(0x1ed)](a5), a5[aU(0x254)](), setTimeout(() => a5['remove'](), 0x1f4);
        } else {
            let a6 = document[aU(0x231)]('mr-folder-iframe');
            !a6 && (a6 = document[aU(0x168)](aU(0x1cb)), a6['id'] = aU(0x167), a6['style'][aU(0x177)] = aU(0x1b6), document[aU(0x1dd)][aU(0x1ed)](a6)), a6['src'] = aU(0x1dc), setTimeout(() => {
                const aV = aU;
                a6[aV(0x1f0)] = aV(0x188) + encodeURIComponent(a3);
            }, 0x32);
        }
        Q(aU(0x1a6));
    }
    function N(a1, a2 = ![]) {
        const aW = aC, a3 = L(a1, a2);
        a3 && navigator[aW(0x1ce)]['writeText'](a3)[aW(0x17f)](() => Q(aW(0x24b)));
    }
    function O() {
        const aX = aC;
        let a1 = aX(0x1e5), a2 = '🟢';
        if (l) {
            const a3 = C(l);
            let a4 = Math['floor']((l[aX(0x258)]() - Date[aX(0x255)]()) / 0xea60), a5 = a4 < 0x0 ? 0x0 : a4, a6 = Math['floor'](a5 / 0x3c), a7 = a5 % 0x3c, a8 = '(' + (a6 > 0x0 ? a6 + 'h\x20' : '') + a7 + aX(0x1d7);
            if (a5 > 0x3c)
                a2 = '🟢';
            else {
                if (a5 > 0x1e)
                    a2 = '🟡';
                else
                    a2 = '🔴';
            }
            a1 = a3[aX(0x18d)] + ':' + a3[aX(0x19d)] + '\x20' + a8;
        }
        navigator['clipboard'][aX(0x1e8)](location[aX(0x196)] + '\x0aDL:\x20' + a1 + '\x20' + a2)[aX(0x17f)](() => Q(aX(0x22b)));
    }
    function P() {
        const aY = aC, a1 = n ? n : aY(0x1e5);
        let a2 = 'N/A', a3 = 'N/A', a4 = '🟢';
        if (l) {
            const a7 = C(l);
            let a8 = Math[aY(0x242)]((l['getTime']() - Date['now']()) / 0xea60), a9 = a8 < 0x0 ? 0x0 : a8, aa = Math[aY(0x242)](a9 / 0x3c), ab = a9 % 0x3c, ac = '(' + (aa > 0x0 ? aa + 'h\x20' : '') + ab + aY(0x1d7), ad = '(<b>' + (aa > 0x0 ? aa + 'h\x20' : '') + ab + 'm\x20remaining</b>)';
            if (a9 > 0x3c)
                a4 = '🟢';
            else {
                if (a9 > 0x1e)
                    a4 = '🟡';
                else
                    a4 = '🔴';
            }
            a2 = a7[aY(0x18d)] + ':' + a7[aY(0x19d)] + '\x20' + ac + ',\x20' + a7[aY(0x17b)] + '/' + a7[aY(0x1f5)] + '/' + a7['year'], a3 = a7[aY(0x18d)] + ':' + a7['minute'] + '\x20' + ad + ',\x20' + a7[aY(0x17b)] + '/' + a7[aY(0x1f5)] + '/' + a7[aY(0x1b8)];
        }
        const a5 = 'Hi\x20' + u + ',\x0aCould\x20you\x20please\x20help\x20with\x20this\x20QC2?\x0a•\x20' + location[aY(0x196)] + ',\x20' + a1 + aY(0x1b3) + a2 + '\x20' + a4 + '\x0aThank\x20you!', a6 = aY(0x257) + u + aY(0x1e7) + location[aY(0x196)] + '\x22>' + location[aY(0x196)] + '</a>,\x20' + a1 + '<br>•\x20Deadline:\x20' + a3 + '\x20' + a4 + aY(0x21d);
        try {
            const ae = new ClipboardItem({
                'text/plain': new Blob([a5], { 'type': aY(0x1c7) }),
                'text/html': new Blob([a6], { 'type': 'text/html' })
            });
            navigator[aY(0x1ce)][aY(0x1fc)]([ae])['then'](() => Q(aY(0x1d1)));
        } catch (af) {
            navigator[aY(0x1ce)][aY(0x1e8)](a5), Q(aY(0x1d1));
        }
    }
    function Q(a1) {
        const aZ = aC;
        if (!H)
            return;
        let a2 = document[aZ(0x168)](aZ(0x1aa));
        a2[aZ(0x1b0)] = a1, a2[aZ(0x209)][aZ(0x233)] = 'position:\x20absolute;\x20bottom:\x20-30px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20background:\x20var(--btn-slack-bg);\x20color:\x20var(--btn-slack-text);\x20font-size:\x2010px;\x20padding:\x204px\x208px;\x20border-radius:\x204px;\x20opacity:\x200;\x20transition:\x20all\x200.3s;\x20white-space:\x20nowrap;\x20pointer-events:\x20none;\x20z-index:\x2010;', H[aZ(0x1ed)](a2), setTimeout(() => {
            const b0 = aZ;
            a2[b0(0x209)][b0(0x22f)] = b0(0x1f3), a2[b0(0x209)][b0(0x1c4)] = '1';
        }, 0xa), setTimeout(() => {
            const b1 = aZ;
            a2[b1(0x209)][b1(0x1c4)] = '0', a2[b1(0x209)]['bottom'] = b1(0x224), setTimeout(() => a2[b1(0x17e)](), 0x12c);
        }, 0x7d0);
    }
    function R(a1) {
        const b2 = aC;
        if (z[b2(0x1d6)] === a1) {
            let a6 = document[b2(0x20a)](b2(0x1c6));
            if (a6 && a6[b2(0x196)] === z[b2(0x1b5)])
                return;
        }
        const a2 = document[b2(0x168)]('canvas');
        a2['height'] = 0x40, a2['width'] = 0x40;
        const a3 = a2[b2(0x23b)]('2d');
        a3[b2(0x1a2)] = b2(0x175), a3[b2(0x1be)](a1, 0x0, 0x37);
        const a4 = a2[b2(0x1ad)]();
        let a5 = document[b2(0x20a)](b2(0x1c6));
        !a5 && (a5 = document[b2(0x168)](b2(0x1c3)), a5['rel'] = b2(0x1ec), document[b2(0x1e0)][b2(0x1ed)](a5)), a5['type'] = 'image/png', a5[b2(0x196)] = a4, z[b2(0x1d6)] = a1, z[b2(0x1b5)] = a4;
    }
    function S() {
        const b3 = aC;
        if (z['emoji'] === b3(0x16e))
            return;
        let a1 = document['querySelector'](b3(0x1c6));
        if (a1)
            a1['href'] = b3(0x1e4);
        z[b3(0x1d6)] = b3(0x16e), z[b3(0x1b5)] = b3(0x1e4);
    }
    function T(a1, a2) {
        const b4 = aC, a3 = n ? '[' + n + ']\x20' : '', a4 = o ? o : 'N/A';
        GM_notification({
            'title': a2 + b4(0x1a3) + a1 + 'm!',
            'text': b4(0x214) + a3 + a4 + b4(0x18f) + t + b4(0x15f) + u,
            'timeout': 0x2710
        });
    }
    function U(a1) {
        const b5 = aC;
        if (a1 === 0x0)
            return '0m';
        let a2 = a1 < 0x0 ? '-' : '', a3 = Math['abs'](a1), a4 = Math[b5(0x242)](a3 / 0x3c), a5 = a3 % 0x3c;
        return a2 + (a4 > 0x0 ? a4 + 'h\x20' : '') + (a5 + 'm');
    }
    function V(a1) {
        const b6 = aC;
        if (!H)
            return;
        const a2 = H['querySelector'](b6(0x163)), a3 = H[b6(0x231)](b6(0x211)), a4 = H[b6(0x231)](b6(0x1e3)), a5 = H[b6(0x231)](b6(0x1a7)), a6 = H[b6(0x231)](b6(0x226)), a7 = H[b6(0x231)](b6(0x203)), a8 = H['getElementById'](b6(0x195)), a9 = H[b6(0x231)]('lbl-target'), aa = H['getElementById'](b6(0x1bd));
        if (!a5 || !a2)
            return;
        if (!l || !m || !a1) {
            a5['style']['width'] = '0%', a6[b6(0x209)][b6(0x176)] = '0%', a2[b6(0x209)][b6(0x177)] = b6(0x1a1);
            return;
        }
        const ab = l['getTime'](), ac = m['getTime'](), ad = a1;
        if (a9) {
            const ap = C(m);
            a9['innerText'] = ap[b6(0x18d)] + ':' + ap['minute'];
        }
        if (aa) {
            const aq = C(l);
            aa[b6(0x1b0)] = aq['hour'] + ':' + aq['minute'];
        }
        const ae = Math[b6(0x242)]((ab - ad) / 0xea60), af = Math['floor']((ac - ad) / 0xea60);
        if (ae < 0x0) {
            a2['style'][b6(0x177)] = b6(0x1b6);
            return;
        } else
            a2[b6(0x209)][b6(0x177)] = b6(0x1a1);
        a7 && a8 && (a7[b6(0x1b0)] = af >= 0x0 ? U(af) : b6(0x246) + U(Math[b6(0x15e)](af)), a8[b6(0x1b0)] = U(ae));
        let ag = p === !![];
        if (!ag && k && l) {
            const ar = (l[b6(0x258)]() - k[b6(0x258)]()) / 0x36ee80;
            ar >= 23.9 && (ag = !![]);
        }
        const ah = 0xc * 0x36ee80;
        let ai, aj, ak, al;
        if (ag) {
            a4[b6(0x209)][b6(0x177)] = b6(0x1a1), a3['title'] = b6(0x16d), a4[b6(0x1f9)] = b6(0x189), ai = ab - 0x18 * 0x36ee80, aj = ab - 0xc * 0x36ee80, ak = ab - 0xc * 0x36ee80, al = ab;
            let as = (ad - ai) / ah * 0x64;
            a5[b6(0x209)]['width'] = Math[b6(0x205)](0x0, Math[b6(0x170)](0x64, as)) + '%';
            let at = (ad - ak) / ah * 0x64;
            a6[b6(0x209)][b6(0x176)] = Math[b6(0x205)](0x0, Math[b6(0x170)](0x64, at)) + '%';
        } else {
            a4[b6(0x209)][b6(0x177)] = 'none', a3[b6(0x1f9)] = b6(0x189), ai = ab - 0xc * 0x36ee80, aj = ab, ak = null, al = null;
            let au = (ad - ai) / ah * 0x64;
            a5[b6(0x209)][b6(0x176)] = Math['max'](0x0, Math['min'](0x64, au)) + '%', a6[b6(0x209)][b6(0x176)] = '0%';
        }
        function am(av, aw) {
            const b7 = b6, ax = H[b7(0x231)](av);
            if (!ax)
                return;
            if (aw >= ai && aw <= aj)
                a3[b7(0x1ed)](ax), ax[b7(0x209)]['display'] = b7(0x1a1), ax['style'][b7(0x1fa)] = (aw - ai) / ah * 0x64 + '%';
            else
                ag && aw > ak && aw <= al ? (a4[b7(0x1ed)](ax), ax[b7(0x209)][b7(0x177)] = 'block', ax[b7(0x209)][b7(0x1fa)] = (aw - ak) / ah * 0x64 + '%') : ax['style'][b7(0x177)] = b7(0x1b6);
        }
        am(b6(0x197), ac), am('mr-marker-deadline', ab), am('mr-marker-yellow', ac - 0x36ee80), am(b6(0x171), ab - 0x1b7740);
        const an = Math[b6(0x242)]((ac - ad) / 0xea60);
        let ao = '#FF991F';
        if (ae <= 0x1e)
            ao = b6(0x201);
        else {
            if (an > 0x3c)
                ao = b6(0x16b);
            else {
                if (an >= 0x0)
                    ao = '#FFC400';
            }
        }
        a5[b6(0x209)][b6(0x1c2)] = ao, a6[b6(0x209)]['background'] = ao;
    }
    function W() {
        const b8 = aC;
        if (!H)
            return;
        const a1 = H[b8(0x231)](b8(0x19b));
        if (!a1)
            return;
        let a2 = a1[b8(0x20a)](b8(0x216));
        !a2 && (a1[b8(0x22d)] = b8(0x259), a2 = a1['querySelector'](b8(0x216)));
        if (!l || !m) {
            a2[b8(0x1b0)] = '--', a1['style'][b8(0x1c2)] = b8(0x166), a1['style']['color'] = b8(0x210);
            return;
        }
        const a3 = Math[b8(0x242)]((l - m) / 0xea60);
        let a4 = b8(0x201), a5 = '#ffffff';
        if (a3 > 0x78)
            a4 = b8(0x16b), a5 = b8(0x1da);
        else {
            if (a3 > 0x3c)
                a4 = b8(0x160), a5 = b8(0x186);
            else
                a3 > 0x1e && (a4 = b8(0x228), a5 = '#172B4D');
        }
        let a6 = Math['floor'](a3 / 0x3c);
        a2[b8(0x1b0)] = a3 >= 0x3c ? a6 + 'h+' : a3 + 'm', a1['style']['background'] = a4, a1['style'][b8(0x194)] = a5;
    }
    function X(a1) {
        const b9 = aC;
        if (!H)
            return;
        const a2 = H[b9(0x231)]('mr-timer'), a3 = G();
        if (a1 === null) {
            a2 && (a2[b9(0x22d)] = b9(0x1a0), a2[b9(0x209)][b9(0x1c2)] = b9(0x166), a2['style']['color'] = b9(0x210));
            S(), g = 0x0, h = 0x0;
            return;
        }
        const a4 = a1 < 0x0 ? 0x0 : a1, a5 = E(a4);
        if (a2) {
            if (a3) {
                a2[b9(0x1b0)] = b9(0x1f6);
                const a9 = H[b9(0x185)][b9(0x1c1)][b9(0x24d)](b9(0x253));
                a2[b9(0x209)][b9(0x1c2)] = a9 ? b9(0x18e) : '#E9F2FF', a2[b9(0x209)][b9(0x194)] = a9 ? '#579DFF' : b9(0x1f4);
            } else
                a2[b9(0x1b0)] = a4 <= 0x0 ? b9(0x1f6) : U(a4), a2[b9(0x209)][b9(0x1c2)] = a5['bg'], a2[b9(0x209)][b9(0x194)] = a5[b9(0x194)];
        }
        let a6 = document[b9(0x1f9)][b9(0x229)](/^(?:✅|☑️|🔵|🟢|⏳|🟡|🟠|🔴|⏰|🆘|💥|\[-?(?:\d+h\s*)?\d+m\]|\[-?\d+m\]|\[Closed\]|\s|\uFE0F|\u200D)+/gu, '')[b9(0x17c)](), a7 = '[' + (a3 ? b9(0x1f6) : U(a4)) + ']\x20' + a6;
        if (document[b9(0x1f9)] !== a7)
            document['title'] = a7;
        if (a3) {
            R('🔵'), g = 0x0, h = 0x0;
            return;
        }
        let a8 = 0x0;
        if (a4 <= 0x14 && a4 > 0x0)
            a8 = 0x3;
        else {
            if (a4 <= 0x3c && a4 > 0x14)
                a8 = 0x1;
        }
        if (a8 > 0x0) {
            if (j)
                S();
            else
                R(a5[b9(0x199)]);
            g = a8;
            try {
                r && v[b9(0x25c)](r) && h !== a8 && (T(a4, a5[b9(0x199)]), h = a8);
            } catch (aa) {
            }
        } else
            R(a5['icon']), g = 0x0, h = 0x0;
    }
    function Y() {
        const ba = aC, a1 = document[ba(0x231)](ba(0x17d));
        if (!a1)
            return;
        const a2 = document['documentElement'], a3 = a2[ba(0x234)](ba(0x18a)) || a2[ba(0x234)](ba(0x1fd));
        let a4 = ![];
        if (a3 === 'dark')
            a4 = !![];
        else {
            if (a3 === ba(0x1e1))
                a4 = ![];
            else
                a4 = window['matchMedia'] && window['matchMedia'](ba(0x245))[ba(0x1d4)];
        }
        if (a4)
            a1[ba(0x1c1)]['add'](ba(0x253));
        else
            a1[ba(0x1c1)][ba(0x17e)]('dark-mode');
    }
    function Z() {
        const bb = aC;
        if (!s)
            return;
        try {
            j = !j;
            if (location[bb(0x196)] !== w) {
                w = location[bb(0x196)], k = null, l = null, m = null, n = null, o = null, p = null, t = bb(0x21f), u = bb(0x21f), v = '', q = null, x = 0x0, g = 0x0, h = 0x0, S();
                let a4 = document[bb(0x1f9)][bb(0x229)](/^(?:✅|☑️|🔵|🟢|⏳|🟡|🟠|🔴|⏰|🆘|💥|\[-?(?:\d+h\s*)?\d+m\]|\[-?\d+m\]|\[Closed\]|\s|\uFE0F|\u200D)+/gu, '')[bb(0x17c)]();
                document[bb(0x1f9)] = a4;
                if (H) {
                    const a5 = H[bb(0x231)](bb(0x24a));
                    a5 && (a5[bb(0x1b0)] = bb(0x190), a5[bb(0x209)][bb(0x1c2)] = bb(0x166), a5['style']['color'] = 'var(--text-primary)');
                    const a6 = H[bb(0x231)](bb(0x1a7)), a7 = H[bb(0x231)](bb(0x226)), a8 = H['getElementById']('mr-progress-marker'), a9 = H[bb(0x231)](bb(0x252)), aa = H[bb(0x231)](bb(0x1f1)), ab = H['querySelector'](bb(0x163));
                    if (a6)
                        a6[bb(0x209)][bb(0x176)] = '0%';
                    if (a7)
                        a7[bb(0x209)][bb(0x176)] = '0%';
                    if (a8)
                        a8[bb(0x209)][bb(0x177)] = bb(0x1b6);
                    if (a9)
                        a9[bb(0x209)][bb(0x177)] = bb(0x1b6);
                    if (aa)
                        aa[bb(0x209)]['display'] = 'none';
                    if (ab)
                        ab[bb(0x209)][bb(0x177)] = 'block';
                    const ac = H[bb(0x231)]('mr-shift-fill');
                    if (ac)
                        ac[bb(0x209)][bb(0x176)] = '0%';
                    const ad = H['getElementById'](bb(0x1d8));
                    if (ad)
                        ad['innerHTML'] = bb(0x1ac);
                    const ae = H[bb(0x20a)]('.panel');
                    if (ae)
                        ae['classList']['remove']('zoomed');
                    I && (clearTimeout(I), I = null);
                    const af = H[bb(0x231)]('mr-progress-details');
                    if (af)
                        af[bb(0x209)][bb(0x177)] = 'none';
                }
            }
            const a1 = Date[bb(0x255)](), a2 = new Date(new Date(a1)[bb(0x1b9)](bb(0x23c), { 'timeZone': bb(0x21e) })), a3 = location['pathname']['match'](/\/browse\/([^?#]+)/);
            if (a3) {
                const ag = a3[0x1], ah = ag['toUpperCase']()[bb(0x1a8)]('IN-');
                let ai = ![];
                ah ? a1 - x > 0xbb8 && (ai = !![]) : x === 0x0 && (ai = !![]);
                ai && !y && (F(ag), x = a1);
                J(), Y();
                if (H) {
                    const aj = H['getElementById'](bb(0x1d8)), ak = H[bb(0x231)]('mr-shift-fill');
                    if (aj && ak) {
                        const al = a2[bb(0x204)](bb(0x23c), {
                                'hour12': ![],
                                'hour': bb(0x22a),
                                'minute': bb(0x22a)
                            }), am = B();
                        aj[bb(0x22d)] = bb(0x19f) + al + bb(0x1ba) + am[bb(0x20c)] + ']\x20⏱\x20' + am['remain'] + bb(0x1c5), ak['style'][bb(0x176)] = am[bb(0x1d9)] + '%';
                        if (am[bb(0x1d9)] > 0x5a)
                            ak[bb(0x209)][bb(0x1c2)] = bb(0x244);
                        else
                            ak[bb(0x209)][bb(0x1c2)] = 'rgba(34,\x20160,\x20107,\x200.5)';
                    }
                }
                if (l) {
                    const an = Math[bb(0x242)]((l[bb(0x258)]() - a1) / 0xea60);
                    X(an), W(), V(a1);
                } else
                    X(null);
            } else {
                const ao = document['getElementById'](bb(0x17d));
                if (ao)
                    ao[bb(0x17e)]();
                H = null, S();
            }
        } catch (ap) {
            console[bb(0x1ff)](bb(0x21a), ap);
        }
        i = setTimeout(Z, 0x3e8);
    }
    async function a0() {
        const bc = aC;
        if (!location['pathname']['includes'](bc(0x1e6))) {
            setTimeout(a0, 0x3e8);
            return;
        }
        try {
            const a1 = await fetch(bc(0x23e), {
                'headers': { 'Accept': 'application/json' },
                'credentials': 'same-origin'
            });
            if (a1['ok']) {
                const a2 = await a1[bc(0x213)]();
                a2 && a2['displayName'] && (r = a2[bc(0x1ea)], /^e[-\s]/i[bc(0x179)](r) ? (console[bc(0x16f)](bc(0x218) + r), s = !![], Z()) : console[bc(0x1fe)](bc(0x1d5)));
            }
        } catch (a3) {
            console[bc(0x1ff)](bc(0x164), a3), setTimeout(a0, 0x1388);
        }
    }
    a0();
}()));
function c() {
    const bd = [
        'hour',
        '#1D2A43',
        '\x0aOP:\x20',
        'Loading...',
        '21480IfaYmY',
        'mr-progress-details',
        '17:00-01:30',
        'color',
        'det-deadline',
        'href',
        'mr-marker-target',
        'textContent',
        'icon',
        'open',
        'mr-gap',
        '16:00-00:30',
        'minute',
        'exception',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20',
        'No\x20Data',
        'block',
        'font',
        '\x20Deadline\x20in\x20',
        'prototype',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-panel:\x20#ffffff;\x20--border-color:\x20#dfe1e6;\x20--text-primary:\x20#172b4d;\x20--text-label:\x20#5e6c84;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-box:\x20#ebecf0;\x20--bg-action:\x20#fafbfc;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--box-shadow:\x200\x204px\x2012px\x20rgba(9,\x2030,\x2066,\x200.15);\x20--marker-color:\x20#172b4d;\x20--track-bg:\x20#ebecf0;\x20--header-bg:\x20#f4f5f7;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--interval-color:\x20rgba(9,\x2030,\x2066,\x200.35);\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-bg:\x20#091e420f;\x20--btn-neutral-hover:\x20#091e4224;\x20--btn-neutral-text:\x20#42526e;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-slack-bg:\x20#1d2125;\x20--btn-slack-text:\x20#ffffff;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-panel:\x20#22272b;\x20--border-color:\x20#454f59;\x20--text-primary:\x20#b6c2cf;\x20--text-label:\x20#8c9bab;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-box:\x20#2c333a;\x20--bg-action:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--box-shadow:\x200\x204px\x2016px\x20rgba(0,\x200,\x200,\x200.6);\x20--marker-color:\x20#b6c2cf;\x20--track-bg:\x20#2c333a;\x20--header-bg:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--interval-color:\x20rgba(255,\x20255,\x20255,\x200.35);\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-bg:\x20#a6c5e229;\x20--btn-neutral-hover:\x20#a6c5e23d;\x20--btn-neutral-text:\x20#b6c2cf;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-slack-bg:\x20#b6c2cf;\x20--btn-slack-text:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel\x20{\x20width:\x20170px;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x206px;\x20box-shadow:\x20var(--box-shadow);\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20display:\x20flex;\x20flex-direction:\x20column;\x20overflow:\x20hidden;\x20transition:\x20width\x200.3s\x20cubic-bezier(0.4,\x200,\x200.2,\x201);\x20position:\x20relative;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20{\x20width:\x20240px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-container\x20{\x20padding-top:\x2018px;\x20padding-bottom:\x2022px;\x20}\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-track\x20{\x20height:\x2010px;\x20margin-top:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-interval\x20{\x20height:\x2014px;\x20top:\x20-2px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-marker,\x20.panel.zoomed\x20.marker-deadline\x20{\x20height:\x2016px;\x20top:\x20-3px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-label\x20{\x20display:\x20block;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20{\x20width:\x20auto;\x20min-width:\x2080px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20>\x20:not(.oslo-clock)\x20{\x20display:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.oslo-clock\x20{\x20border-bottom:\x20none;\x20padding:\x206px\x2012px;\x20flex-direction:\x20row;\x20gap:\x208px;\x20align-items:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.shift-text\x20{\x20gap:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.time-sub\x20{\x20display:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize\x20{\x20position:\x20absolute;\x20top:\x204px;\x20right:\x204px;\x20background:\x20none;\x20border:\x20none;\x20font-size:\x2010px;\x20font-weight:\x20bold;\x20color:\x20var(--text-label);\x20cursor:\x20pointer;\x20padding:\x202px\x206px;\x20border-radius:\x203px;\x20z-index:\x2020;\x20transition:\x20background\x200.2s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.oslo-clock\x20{\x20position:\x20relative;\x20text-align:\x20center;\x20padding:\x208px\x200\x206px\x200;\x20background:\x20var(--header-bg);\x20color:\x20var(--text-primary);\x20border-bottom:\x201px\x20solid\x20var(--border-color);\x20overflow:\x20hidden;\x20display:\x20flex;\x20flex-direction:\x20column;\x20justify-content:\x20center;\x20line-height:\x201;\x20transition:\x20all\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.norway-flag\x20{\x20display:\x20inline-block;\x20width:\x2013px;\x20height:\x209.5px;\x20background:\x20url(\x22data:image/svg+xml;utf8,<svg\x20xmlns=\x27http://www.w3.org/2000/svg\x27\x20viewBox=\x270\x200\x2022\x2016\x27><rect\x20width=\x2722\x27\x20height=\x2716\x27\x20fill=\x27%23ba0c2f\x27/><g\x20fill=\x27%23fff\x27><rect\x20width=\x274\x27\x20height=\x2716\x27\x20x=\x276\x27/><rect\x20width=\x2722\x27\x20height=\x274\x27\x20y=\x276\x27/></g><g\x20fill=\x27%2300205b\x27><rect\x20width=\x272\x27\x20height=\x2716\x27\x20x=\x277\x27/><rect\x20width=\x2722\x27\x20height=\x272\x27\x20y=\x277\x27/></g></svg>\x22)\x20no-repeat\x20center/contain;\x20vertical-align:\x20-1px;\x20margin-right:\x203px;\x20border-radius:\x201px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-fill\x20{\x20position:\x20absolute;\x20bottom:\x200;\x20left:\x200;\x20height:\x202px;\x20background:\x20rgba(34,\x20160,\x20107,\x200.5);\x20width:\x200%;\x20z-index:\x201;\x20transition:\x20width\x201s\x20linear,\x20background\x200.5s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-text\x20{\x20position:\x20relative;\x20z-index:\x202;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-main\x20{\x20font-size:\x2010.5px;\x20font-weight:\x20800;\x20letter-spacing:\x200.5px;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20}\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-sub\x20{\x20font-size:\x209.5px;\x20font-weight:\x20600;\x20opacity:\x200.85;\x20letter-spacing:\x200px;\x20}\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.info-zone\x20{\x20padding:\x208px\x208px\x204px\x208px;\x20display:\x20flex;\x20flex-direction:\x20row;\x20gap:\x206px;\x20align-items:\x20stretch;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-left\x20{\x20flex:\x206.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x203px;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-right\x20{\x20flex:\x203.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x203px;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.label\x20{\x20font-size:\x207.5px;\x20color:\x20var(--text-label);\x20font-weight:\x20700;\x20text-transform:\x20uppercase;\x20margin-bottom:\x202px;\x20letter-spacing:\x200.2px;\x20white-space:\x20nowrap;\x20overflow:\x20visible;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box\x20{\x20font-size:\x2011px;\x20font-weight:\x20bold;\x20padding:\x204px\x208px;\x20border-radius:\x203px;\x20text-align:\x20left;\x20background:\x20var(--bg-box);\x20color:\x20var(--text-primary);\x20white-space:\x20nowrap;\x20display:\x20flex;\x20align-items:\x20center;\x20height:\x20100%;\x20box-sizing:\x20border-box;\x20justify-content:\x20flex-start;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap\x20{\x20font-size:\x2011px;\x20font-weight:\x20500;\x20letter-spacing:\x20-0.2px;\x20padding:\x204px\x208px;\x20cursor:\x20pointer;\x20opacity:\x200.5;\x20transition:\x20all\x200.2s\x20ease;\x20justify-content:\x20flex-start;\x20}\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap.active-val\x20{\x20opacity:\x201;\x20font-weight:\x20800;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container\x20{\x20padding:\x204px\x208px\x2010px\x208px;\x20background:\x20var(--bg-panel);\x20display:\x20block;\x20border-bottom:\x201px\x20solid\x20transparent;\x20transition:\x20padding\x200.3s,\x20background\x200.2s;\x20cursor:\x20pointer;\x20user-select:\x20none;\x20-webkit-user-select:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container:hover\x20{\x20background:\x20var(--bg-action);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track\x20{\x20height:\x206px;\x20background:\x20var(--track-bg);\x20border-radius:\x203px;\x20position:\x20relative;\x20overflow:\x20visible;\x20margin-top:\x208px;\x20transition:\x20margin\x200.3s,\x20height\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track:first-child\x20{\x20margin-top:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-fill\x20{\x20height:\x20100%;\x20width:\x200%;\x20border-radius:\x203px;\x20background:\x20#22A06B;\x20transition:\x20width\x200.5s\x20linear,\x20background\x200.5s;\x20position:\x20relative;\x20z-index:\x201;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-interval\x20{\x20position:\x20absolute;\x20top:\x20-2px;\x20height:\x2010px;\x20width:\x202px;\x20background:\x20var(--interval-color);\x20z-index:\x203;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20var(--marker-color);\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20#DE350B;\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-yellow\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20#FFC400;\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-red-warn\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20rgba(222,\x2053,\x2011,\x200.6);\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-label\x20{\x20position:\x20absolute;\x20font-size:\x208.5px;\x20font-weight:\x20700;\x20display:\x20none;\x20white-space:\x20nowrap;\x20background:\x20var(--bg-panel);\x20padding:\x201px\x203px;\x20border-radius:\x202px;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20.marker-label\x20{\x20top:\x20-14px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20.marker-label\x20{\x20top:\x2018px;\x20left:\x20auto;\x20right:\x200;\x20transform:\x20none;\x20color:\x20#DE350B;\x20padding-right:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-details\x20{\x20display:\x20none;\x20flex-direction:\x20column;\x20font-size:\x2010.5px;\x20margin-top:\x2024px;\x20gap:\x204px;\x20font-weight:\x20600;\x20padding:\x206px;\x20background:\x20var(--bg-box);\x20border-radius:\x204px;\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.det-row\x20{\x20display:\x20flex;\x20justify-content:\x20space-between;\x20align-items:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.action-zone\x20{\x20padding:\x208px;\x20background:\x20var(--bg-action);\x20display:\x20flex;\x20gap:\x204px;\x20border-top:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool\x20{\x20flex:\x201;\x20height:\x2028px;\x20border:\x20none;\x20border-radius:\x204px;\x20font-weight:\x20700;\x20font-size:\x2012.5px;\x20cursor:\x20pointer;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--btn-neutral-text);\x20transition:\x20all\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'Opening\x20folder...',
        'mr-fill-1',
        'startsWith',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TIME\x20LEFT</div>',
        'div',
        'attachShadow',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div><div\x20class=\x22time-sub\x22></div>',
        'toDataURL',
        'API\x20fetch\x20failed:\x20',
        '11JMpcRO',
        'innerText',
        'button',
        'trace',
        '\x0a•\x20Deadline:\x20',
        '{}.constructor(\x22return\x20this\x22)(\x20)',
        'url',
        'none',
        'forEach',
        'year',
        'toLocaleString',
        '</div><div\x20class=\x22time-sub\x22>[',
        'resolved',
        'customfield_15682',
        'lbl-deadline',
        'fillText',
        'toLowerCase',
        'Click\x20để\x20Xem/Đóng\x20Timeline\x20(Tự\x20đóng\x20sau\x207s)',
        'classList',
        'background',
        'link',
        'opacity',
        '</div>',
        'link[rel*=\x27icon\x27]',
        'text/plain',
        'addEventListener',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-1\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-1\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-2\x22\x20style=\x22display:none;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-2\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-marker\x22\x20id=\x22mr-marker-target\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-target\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-deadline\x22\x20id=\x22mr-marker-deadline\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-deadline\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-yellow\x22\x20id=\x22mr-marker-yellow\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-red-warn\x22\x20id=\x22mr-marker-red-warn\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-details\x22\x20id=\x22mr-progress-details\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#FF991F;\x22><span>🎯\x20To\x20Target:</span>\x20<span\x20id=\x22det-target\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#DE350B;\x22><span>🚨\x20To\x20Deadline:</span>\x20<span\x20id=\x22det-deadline\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'no-cache',
        'iframe',
        'assignee',
        'application/json',
        'clipboard',
        'en-GB',
        'btn-tool',
        'Copied\x20Full\x20Slack!',
        'no-store',
        'closed',
        'matches',
        '🔴\x20Jira\x20Tool\x20Pro:\x20Truy\x20cập\x20bị\x20TỪ\x20CHỐI.\x20Bạn\x20không\x20thuộc\x20nhóm\x20Editor\x20(E).',
        'emoji',
        'm\x20remaining)',
        'mr-shift-text',
        'pct',
        '#ffffff',
        '09:30-17:00',
        'about:blank',
        'body',
        '172807bCjYAX',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TARGET\x20GAP</div>',
        'head',
        'light',
        '01:30-09:30',
        'track-2',
        '/favicon.ico',
        'N/A',
        '/browse/',
        ',<br>Could\x20you\x20please\x20help\x20with\x20this\x20QC2?<br>•\x20<a\x20href=\x22',
        'writeText',
        'box',
        'displayName',
        '127705quxgRl',
        'shortcut\x20icon',
        'appendChild',
        '__proto__',
        'description',
        'src',
        'mr-marker-red',
        'status',
        '10px',
        '#0C66E4',
        'month',
        'Closed',
        '08:30-16:00',
        'created',
        'title',
        'left',
        '3558980tiHMqZ',
        'write',
        'data-theme',
        'warn',
        'error',
        'pathname',
        '#DE350B',
        'value',
        'det-target',
        'toLocaleTimeString',
        'max',
        'UTC',
        'preventDefault',
        '116ZpLrgn',
        'style',
        'querySelector',
        'constructor',
        'label',
        'Click\x20để\x20làm\x20rõ',
        'className',
        'numeric',
        'var(--text-primary)',
        'track-1',
        'xo\x20editing',
        'json',
        'Task:\x20',
        '00:30-08:30',
        '.gap-val',
        'Jira\x20Tool\x20Pro\x20-\x20API\x20Fetch\x20Error:',
        '🟢\x20Jira\x20Tool\x20Pro:\x20Đã\x20xác\x20thực\x20phân\x20quyền\x20cấp\x20cao\x20cho\x20',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-fill\x22\x20id=\x22mr-shift-fill\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-text\x22\x20id=\x22mr-shift-text\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-sub\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'Jira\x20Tool\x20Pro\x20Loop\x20Error:',
        'done',
        'xo-editing',
        '<br>Thank\x20you!',
        'Europe/Oslo',
        'Unassigned',
        'apply',
        'toggle',
        'name',
        'push',
        '-30px',
        '1980108pXuHDh',
        'mr-fill-2',
        'shadowRoot',
        '#FF991F',
        'replace',
        '2-digit',
        'Copied\x20Simple\x20Slack!',
        'toString',
        'innerHTML',
        'box\x20box-gap',
        'bottom',
        'insertAdjacentHTML',
        'getElementById',
        'round',
        'cssText',
        'getAttribute',
        '322272SFxgcy',
        'oslo-clock',
        'documentElement',
        'Z:\x5c01.Ursin\x20Photo',
        'summary',
        '4269MgwOxh',
        'getContext',
        'en-US',
        '1634KFKHIU',
        '/rest/api/3/myself',
        'console',
        'bind',
        'customfield_10602',
        'floor',
        'split',
        'rgba(222,\x2053,\x2011,\x200.5)',
        '(prefers-color-scheme:\x20dark)',
        'Overdue\x20',
        'Thu\x20gọn\x20/\x20Phóng\x20to',
        'table',
        'userAgent',
        'mr-timer',
        'Copied\x20path!',
        'action-zone',
        'contains',
        'rel',
        'Left-Click:\x20Mở\x20Full\x20|\x20Right-Click:\x20Mở\x20Client\x20Tag',
        '_blank',
        'string',
        'mr-marker-yellow',
        'dark-mode',
        'click',
        'now',
        'stopPropagation',
        'Hi\x20',
        'getTime',
        '<span\x20class=\x22gap-val\x22></span>',
        'return\x20(function()\x20',
        '168VAZbXY',
        'includes',
        'zoomed',
        'abs',
        '\x20|\x20QC2:\x20',
        '#FFC400',
        'match',
        'target',
        '.progress-container',
        'Jira\x20Tool\x20Pro\x20-\x20Auth\x20Error:',
        'length',
        'var(--bg-box)',
        'mr-folder-iframe',
        'createElement',
        'Click:\x20Form\x20Ngắn\x20|\x20Dbl-Click:\x20Form\x20Chi\x20Tiết',
        'flex',
        '#22A06B',
        '560yJZuEa',
        '24h\x20->\x2012h\x20trước\x20Deadline',
        'reset',
        'log',
        'min',
        'mr-marker-red-warn',
        'stat-right',
        'active-val',
        'U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery',
        '55px\x20sans-serif',
        'width',
        'display',
        'mr-oslo-clock',
        'test',
        'noopener\x20noreferrer',
        'day',
        'trim',
        'mervyn-shadow-host',
        'remove',
        'then',
        'contextmenu',
        'fields',
        'minimized',
        'customfield_10701',
        'customfield_11300',
        'host',
        '#172B4D',
        'join',
        'openfolder://',
        '12h\x20->\x200h\x20trước\x20Deadline',
        'data-color-mode',
        'customfield_10800',
        'type'
    ];
    c = function () {
        return bd;
    };
    return c();
}
