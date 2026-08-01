// ==UserScript==
// @name         Jira Tool Pro
// @namespace    http://tampermonkey.net/
// @version      6.87
// @description  Jira UI Optimization
// @match        *://kolbiss.jira.com/browse/*
// @grant        GM_notification
// ==/UserScript==

/* eslint-disable */
/* jshint ignore:start */

// --- BẮT ĐẦU DÁN CODE ĐÃ OBFUSCATE (ĐÃ TẮT COMPACT) VÀO ĐÂY ---

function d(a, b) {
    a = a - 0xd5;
    const e = c();
    let f = e[a];
    return f;
}
(function (a, b) {
    const ar = d, e = a();
    while (!![]) {
        try {
            const f = -parseInt(ar(0x1a4)) / 0x1 * (parseInt(ar(0x144)) / 0x2) + parseInt(ar(0x181)) / 0x3 + parseInt(ar(0x125)) / 0x4 * (parseInt(ar(0xda)) / 0x5) + parseInt(ar(0x168)) / 0x6 + -parseInt(ar(0x143)) / 0x7 + parseInt(ar(0x14e)) / 0x8 + parseInt(ar(0x1b6)) / 0x9;
            if (f === b)
                break;
            else
                e['push'](e['shift']());
        } catch (g) {
            e['push'](e['shift']());
        }
    }
}(c, 0xc39c6), (function () {
    const av = d, e = (function () {
            let R = !![];
            return function (S, T) {
                const U = R ? function () {
                    const as = d;
                    if (T) {
                        const V = T[as(0x129)](S, arguments);
                        return T = null, V;
                    }
                } : function () {
                };
                return R = ![], U;
            };
        }()), f = e(this, function () {
            const au = d, R = function () {
                    const at = d;
                    let V;
                    try {
                        V = Function(at(0x1b8) + at(0x123) + ');')();
                    } catch (W) {
                        V = window;
                    }
                    return V;
                }, S = R(), T = S[au(0x141)] = S[au(0x141)] || {}, U = [
                    au(0x156),
                    au(0x19f),
                    au(0x13e),
                    au(0x152),
                    'exception',
                    au(0x175),
                    au(0x11c)
                ];
            for (let V = 0x0; V < U[au(0xd9)]; V++) {
                const W = e[au(0x16c)][au(0x17f)]['bind'](e), X = U[V], Y = T[X] || W;
                W['__proto__'] = e['bind'](e), W[au(0x135)] = Y['toString']['bind'](Y), T[X] = W;
            }
        });
    f();
    'use strict';
    let g = 0x0, h = 0x0, i = null, j = ![], k = null, l = null, m = null, n = null, o = location[av(0x14c)];
    function p() {
        const aw = av, R = new Date(), S = new Date(R[aw(0x15c)](aw(0x18a), { 'timeZone': aw(0x164) })), T = new Date(R[aw(0x15c)](aw(0x18a), { 'timeZone': aw(0xde) }));
        return Math[aw(0x138)]((S['getTime']() - T[aw(0x14b)]()) / 0x36ee80);
    }
    function q() {
        const ax = av, R = new Date(), S = p() === 0x2, T = new Date(R[ax(0x15c)](ax(0x18a), { 'timeZone': ax(0x164) })), U = T[ax(0xe0)]() + T[ax(0xfa)]() / 0x3c + T[ax(0x10b)]() / 0xe10;
        let V = '', W = 0x0, X = 0x0, Y = 0x0;
        if (S) {
            if (U >= 1.5 && U < 9.5)
                V = ax(0x187), W = 1.5, X = 9.5, Y = 0x8;
            else
                U >= 9.5 && U < 0x11 ? (V = ax(0x17e), W = 9.5, X = 0x11, Y = 7.5) : (V = ax(0x1a1), W = 0x11, X = 25.5, Y = 8.5);
        } else {
            if (U >= 0.5 && U < 8.5)
                V = ax(0x1b5), W = 0.5, X = 8.5, Y = 0x8;
            else
                U >= 8.5 && U < 0x10 ? (V = '08:30-16:00', W = 8.5, X = 0x10, Y = 7.5) : (V = ax(0x1aa), W = 0x10, X = 24.5, Y = 8.5);
        }
        let Z = U;
        W >= 0x10 && U < 0x10 && (Z = U + 0x18);
        let a0 = X - Z, a1 = (Z - W) / Y * 0x64, a2 = Math['floor'](a0), a3 = Math[ax(0x119)]((a0 - a2) * 0x3c);
        return {
            'label': V,
            'remain': a2 + 'h\x20' + a3 + 'm',
            'pct': Math[ax(0x10f)](0x64, Math[ax(0x161)](0x0, a1))
        };
    }
    function r() {
        const ay = av;
        if (n)
            return n;
        try {
            const R = document['querySelector'](ay(0x120));
            if (R && R['content'])
                return n = R['content']['trim'](), n;
            const S = document[ay(0x1ae)]('span[role=\x22img\x22][aria-label^=\x22Your\x20profile\x22]');
            if (S) {
                const U = S[ay(0x127)](ay(0x14d));
                n = U[ay(0x11d)](ay(0x14f), '')[ay(0x11d)]('Profile\x20image\x20of', '')[ay(0x142)]();
                if (n)
                    return n;
            }
            const T = document[ay(0x104)](ay(0xe6));
            for (let V of T) {
                let W = V['innerText'] || V[ay(0xdc)] || '';
                if (W[ay(0x11e)](ay(0x193)))
                    return n = W['replace'](ay(0x193), '')['trim'](), n;
            }
        } catch (X) {
        }
        return null;
    }
    function s(R) {
        const az = av;
        if (R > 0x78)
            return {
                'bg': az(0x1b1),
                'color': az(0x107),
                'icon': '🟢'
            };
        if (R > 0x3c)
            return {
                'bg': '#FFC400',
                'color': az(0x19c),
                'icon': '🟡'
            };
        if (R > 0x1e)
            return {
                'bg': az(0x105),
                'color': az(0x19c),
                'icon': '🟠'
            };
        return {
            'bg': az(0x186),
            'color': az(0x107),
            'icon': '🔴'
        };
    }
    function t() {
        const aA = av;
        try {
            const R = document[aA(0x104)](aA(0x149));
            for (let S of R) {
                const T = S[aA(0x194)] ? S[aA(0x194)]['trim']()[aA(0x139)]() : '';
                if (T === aA(0x198) || T === 'urcxo')
                    return !![];
            }
        } catch (U) {
        }
        return ![];
    }
    let u = null, v = null;
    function w() {
        const aB = av;
        if (document[aB(0x13c)](aB(0xea)))
            return;
        const R = document[aB(0x170)](aB(0x115));
        R['id'] = aB(0xea), R[aB(0x1a8)]['cssText'] = aB(0x1b2), document[aB(0x151)][aB(0x12d)](R), u = R['attachShadow']({ 'mode': 'open' });
        const S = document['createElement']('style');
        S[aB(0xdc)] = aB(0x1b3), u[aB(0x12d)](S);
        const T = document[aB(0x170)](aB(0x115));
        T[aB(0x13a)] = aB(0x13b);
        const U = document['createElement'](aB(0x115));
        U['id'] = aB(0x176), U[aB(0x13a)] = aB(0x113), U[aB(0x195)] = '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-fill\x22\x20id=\x22mr-shift-fill\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-text\x22\x20id=\x22mr-shift-text\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-main\x22>🇳🇴\x20--:--</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-sub\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20', T[aB(0x12d)](U);
        const V = document[aB(0x170)](aB(0x115));
        V[aB(0x13a)] = aB(0x15b);
        const W = document[aB(0x170)]('div');
        W[aB(0x13a)] = 'stat-left', W[aB(0x195)] = aB(0xd5);
        const X = document[aB(0x170)](aB(0x115));
        X['id'] = aB(0x10e), X[aB(0x13a)] = aB(0x169), X[aB(0x194)] = 'Loading...', W[aB(0x12d)](X), V[aB(0x12d)](W);
        const Y = document[aB(0x170)](aB(0x115));
        Y[aB(0x13a)] = aB(0x148), Y[aB(0x195)] = aB(0x116);
        const Z = document[aB(0x170)](aB(0x115));
        Z['id'] = aB(0x100), Z['className'] = aB(0xf9), Z[aB(0x179)] = aB(0x11f), Z[aB(0x194)] = '--', Z[aB(0xef)](aB(0xd8), a6 => {
            const aC = aB;
            a6['stopPropagation'](), Z[aC(0xe8)]['toggle'](aC(0xee));
        }), Y[aB(0x12d)](Z), V[aB(0x12d)](Y), T[aB(0x12d)](V);
        const a0 = document['createElement'](aB(0x115));
        a0['className'] = aB(0x19e), a0['title'] = 'Click\x20để\x20Xem/Đóng\x20Timeline\x20(Tự\x20đóng\x20sau\x207s)', a0['innerHTML'] = aB(0xfb);
        const a1 = (a6 = ![]) => {
            const aD = aB, a7 = u[aD(0x13c)](aD(0xed));
            if (a6 || T[aD(0xe8)]['contains'](aD(0x18e))) {
                T['classList'][aD(0x124)](aD(0x18e));
                if (a7)
                    a7[aD(0x1a8)][aD(0x192)] = aD(0x199);
                v && (clearTimeout(v), v = null);
            } else {
                T[aD(0xe8)]['add']('zoomed');
                if (a7)
                    a7[aD(0x1a8)][aD(0x192)] = aD(0x183);
                if (v)
                    clearTimeout(v);
                v = setTimeout(() => {
                    a1(!![]);
                }, 0x1b58);
            }
        };
        a0[aB(0xef)](aB(0xd8), a6 => {
            const aE = aB;
            a6[aE(0x126)](), a1();
        }), T['appendChild'](a0);
        const a2 = document[aB(0x170)]('div');
        a2[aB(0x13a)] = 'action-zone';
        const a3 = x('U', aB(0x137), () => D(aB(0x16d)), () => E(aB(0x16d))), a4 = x('Z', 'Mở\x20/\x20Copy\x20Z', () => D('Z:\x5c01.Ursin\x20Photo'), () => E(aB(0x10d))), a5 = x('S', aB(0x1a0), F, G);
        a2['appendChild'](a3), a2[aB(0x12d)](a4), a2[aB(0x12d)](a5), T['appendChild'](a2), u[aB(0x12d)](T);
    }
    function x(R, S, T, U) {
        const aF = av, V = document[aF(0x170)](aF(0x190));
        V[aF(0x13a)] = aF(0x145), V['innerHTML'] = R, V[aF(0x179)] = S;
        let W = null;
        return V[aF(0xef)]('click', X => {
            const aG = aF;
            X[aG(0x126)](), X[aG(0xdb)]();
            if (W)
                clearTimeout(W);
            W = setTimeout(() => {
                T();
            }, 0xfa);
        }), V['addEventListener']('dblclick', X => {
            const aH = aF;
            X[aH(0x126)](), X['preventDefault']();
            if (W)
                clearTimeout(W);
            U();
        }), V;
    }
    function y() {
        const aI = av;
        try {
            let R = null, S = null, T = null;
            const U = document['querySelector'](aI(0x1b7));
            if (U && U[aI(0x194)][aI(0x11e)](aI(0x153))) {
                const Z = U[aI(0x194)][aI(0x11a)](/Created:\s*([0-9-:\s]+)/);
                if (Z) {
                    const a0 = Z[0x1][aI(0x142)]()['split']('\x20')[0x0][aI(0x18c)]('-');
                    a0['length'] === 0x3 && (R = a0[0x0], S = a0[0x1], T = a0[0x2]);
                }
            }
            if (!R) {
                const a1 = document[aI(0x1ae)](aI(0x102));
                if (a1 && a1[aI(0x103)]) {
                    const a2 = new Date(a1[aI(0x103)]['innerText'][aI(0x142)]());
                    !isNaN(a2['getTime']()) && (R = a2[aI(0xf5)]()['toString'](), S = String(a2['getMonth']() + 0x1)[aI(0xdf)](0x2, '0'), T = String(a2[aI(0xfd)]())[aI(0xdf)](0x2, '0'));
                }
            }
            const V = document[aI(0x1ae)]('h1[data-testid=\x22issue.views.issue-base.foundation.summary.heading\x22]');
            let W = V ? V[aI(0x194)]['trim']()[aI(0x11d)](/\s*-\s*XO editing\s*$/i, '')['replace'](/\s*-\s*Professional standard\s*$/i, '')[aI(0x11d)](/[<>:"\/\\|?*]/g, '')[aI(0x142)]() : null;
            const X = document[aI(0x1ae)](aI(0x146)), Y = X ? X[aI(0x194)]['trim']() : null;
            return {
                'assignmentName': W,
                'clientTag': Y,
                'year': R,
                'month': S,
                'day': T
            };
        } catch (a3) {
            return {};
        }
    }
    function z(R) {
        const aJ = av;
        try {
            let S = document[aJ(0x104)](aJ(0xf4)), T = null;
            for (let U of S) {
                if (U['innerText'] && U['innerText'][aJ(0x11e)](R)) {
                    T = U;
                    break;
                }
            }
            !T && R === 'Deadline,\x20Post-production' && (T = document[aJ(0x1ae)](aJ(0xdd)));
            if (T) {
                const V = T[aJ(0x1ae)](aJ(0x190)), W = T[aJ(0x1ae)](aJ(0x16f));
                let X = null;
                if (V && V[aJ(0x194)])
                    X = V['innerText'][aJ(0x142)]();
                else {
                    if (W && W['innerText'])
                        X = W[aJ(0x194)]['trim']();
                    else {
                        let Y = T[aJ(0x194)][aJ(0x18c)]('\x0a')['map'](a0 => a0[aJ(0x142)]())[aJ(0x106)](a0 => a0 !== ''), Z = Y['find'](a0 => /\d{4}/[aJ(0x1ab)](a0) && !a0[aJ(0x11e)](R));
                        X = Z ? Z : Y[aJ(0xd9)] > 0x0 ? Y[Y[aJ(0xd9)] - 0x1] : null;
                    }
                }
                if (X) {
                    const a0 = new Date(X);
                    return isNaN(a0[aJ(0x14b)]()) ? null : a0;
                }
            }
        } catch (a1) {
        }
        return null;
    }
    function A() {
        const aK = av;
        let R = z(aK(0x15a));
        if (!R)
            try {
                const S = document[aK(0x104)](aK(0x1b7));
                for (let T of S) {
                    if (T['innerText'] && T[aK(0x194)][aK(0x11e)]('Created:')) {
                        const U = T[aK(0x194)][aK(0x11a)](/Created:\s*(.+)/);
                        if (U) {
                            const V = new Date(U[0x1]['trim']());
                            if (!isNaN(V[aK(0x14b)]())) {
                                R = V;
                                break;
                            }
                        }
                    }
                }
            } catch (W) {
            }
        return R;
    }
    function B() {
        const aL = av;
        try {
            const R = document['querySelectorAll']('[data-testid*=\x22status-view\x22],\x20[data-testid*=\x22status-button\x22],\x20[id*=\x22status-button\x22]');
            for (let S of R) {
                if (S[aL(0x194)] && S['innerText'][aL(0x142)]()[aL(0x139)]() === aL(0xf7))
                    return !![];
            }
            return ![];
        } catch (T) {
            return ![];
        }
    }
    function C(R) {
        const aM = av, {
                assignmentName: S,
                clientTag: T,
                year: U,
                month: V,
                day: W
            } = y();
        if (!V)
            return null;
        let X = [R];
        if (U)
            X['push'](U);
        X[aM(0x18f)](V);
        if (W)
            X['push'](W);
        if (T)
            X[aM(0x18f)](T);
        if (S)
            X[aM(0x18f)](S);
        return X[aM(0x17c)]('\x5c');
    }
    function D(R) {
        const aN = av, S = C(R);
        if (!S)
            return;
        const T = document[aN(0x170)]('a');
        T[aN(0x14c)] = 'openfolder://' + encodeURIComponent(S), T[aN(0xd8)]();
    }
    function E(R) {
        const aO = av, S = C(R);
        S && navigator[aO(0x185)][aO(0x12a)](S)[aO(0x154)](() => H('Copied\x20path!'));
    }
    function F() {
        const aP = av;
        let R = 'N/A', S = '🟢';
        if (l) {
            const U = l, V = String(U['getHours']())[aP(0xdf)](0x2, '0'), W = String(U[aP(0xfa)]())[aP(0xdf)](0x2, '0');
            let X = Math[aP(0x119)]((l - new Date(new Date()[aP(0x15c)](aP(0x18a), { 'timeZone': aP(0x164) }))) / 0xea60), Y = X < 0x0 ? 0x0 : X, Z = Math[aP(0x119)](Y / 0x3c), a0 = Y % 0x3c, a1 = '(' + (Z > 0x0 ? Z + 'h\x20' : '') + a0 + aP(0xf1);
            if (Y > 0x3c)
                S = '🟢';
            else {
                if (Y > 0x1e)
                    S = '🟡';
                else
                    S = '🔴';
            }
            R = V + ':' + W + '\x20' + a1;
        }
        const T = location['href'] + aP(0x167) + R + '\x20' + S + aP(0x184);
        navigator[aP(0x185)][aP(0x12a)](T)[aP(0x154)](() => H(aP(0x136)))[aP(0xff)](() => H(aP(0x1a7)));
    }
    function G() {
        const aQ = av, {clientTag: R} = y(), S = R ? R : aQ(0x158);
        let T = 'N/A', U = aQ(0x158), V = '🟢';
        if (l) {
            const a0 = l, a1 = String(a0[aQ(0xfd)]())[aQ(0xdf)](0x2, '0'), a2 = String(a0[aQ(0x174)]() + 0x1)[aQ(0xdf)](0x2, '0'), a3 = a0[aQ(0xf5)](), a4 = String(a0['getHours']())[aQ(0xdf)](0x2, '0'), a5 = String(a0[aQ(0xfa)]())[aQ(0xdf)](0x2, '0');
            let a6 = Math['floor']((l - new Date(new Date()[aQ(0x15c)]('en-US', { 'timeZone': 'Europe/Oslo' }))) / 0xea60), a7 = a6 < 0x0 ? 0x0 : a6, a8 = Math[aQ(0x119)](a7 / 0x3c), a9 = a7 % 0x3c, aa = '(' + (a8 > 0x0 ? a8 + 'h\x20' : '') + a9 + aQ(0xf1), ab = aQ(0x177) + (a8 > 0x0 ? a8 + 'h\x20' : '') + a9 + 'm\x20remaining</b>)';
            if (a7 > 0x3c)
                V = '🟢';
            else {
                if (a7 > 0x1e)
                    V = '🟡';
                else
                    V = '🔴';
            }
            T = a4 + ':' + a5 + '\x20' + aa + ',\x20' + a1 + '/' + a2 + '/' + a3, U = a4 + ':' + a5 + '\x20' + ab + ',\x20' + a1 + '/' + a2 + '/' + a3;
        }
        let W = aQ(0x150), X = aQ(0x150);
        try {
            const ac = document[aQ(0x1ae)](aQ(0x160));
            if (ac && ac[aQ(0x194)]) {
                const ad = ac[aQ(0x194)][aQ(0x11a)](/\(([^)]+)\)/);
                X = ad ? ad[0x1][aQ(0x142)]() : ac[aQ(0x194)][aQ(0x11d)](aQ(0xeb), '')[aQ(0x11d)](aQ(0x10a), '')[aQ(0x18c)]('\x0a')[0x0][aQ(0x142)]();
            }
        } catch (ae) {
        }
        try {
            const af = document[aQ(0x104)](aQ(0xf4));
            for (let ag of af) {
                const ah = ag[aQ(0x1ae)](aQ(0x15f));
                if (ah && ah[aQ(0x194)][aQ(0x11e)](aQ(0x17b))) {
                    let ai = ag[aQ(0x194)][aQ(0x11d)](ah[aQ(0x194)], '')[aQ(0x142)](), aj = ai[aQ(0x18c)]('\x0a')[0x0][aQ(0x142)]();
                    const ak = aj[aQ(0x11a)](/\(([^)]+)\)/);
                    W = ak ? ak[0x1]['trim']() : aj;
                    break;
                }
            }
        } catch (al) {
        }
        const Y = aQ(0x16e) + X + aQ(0xe4) + location['href'] + ',\x20' + S + aQ(0x16b) + T + '\x20' + V + aQ(0x191), Z = aQ(0x16e) + X + aQ(0x121) + location[aQ(0x14c)] + '\x22>' + location[aQ(0x14c)] + aQ(0x11b) + S + aQ(0x13d) + U + '\x20' + V + '<br>Thank\x20you!';
        try {
            const am = new ClipboardItem({
                'text/plain': new Blob([Y], { 'type': aQ(0x1af) }),
                'text/html': new Blob([Z], { 'type': aQ(0x19a) })
            });
            navigator[aQ(0x185)][aQ(0x128)]([am])[aQ(0x154)](() => H(aQ(0x188)))['catch'](() => {
                const aR = aQ;
                navigator[aR(0x185)]['writeText'](Y), H(aR(0x140));
            });
        } catch (an) {
            navigator[aQ(0x185)][aQ(0x12a)](Y), H(aQ(0x188));
        }
    }
    function H(R) {
        const aS = av;
        if (!u)
            return;
        let S = document[aS(0x170)](aS(0x115));
        S[aS(0x194)] = R, S[aS(0x1a8)][aS(0xf2)] = aS(0x1a5), u[aS(0x12d)](S), setTimeout(() => {
            const aT = aS;
            S[aT(0x1a8)][aT(0x1b4)] = aT(0x15e), S['style']['opacity'] = '1';
        }, 0xa), setTimeout(() => {
            const aU = aS;
            S[aU(0x1a8)][aU(0x18b)] = '0', S['style'][aU(0x1b4)] = aU(0x180), setTimeout(() => S[aU(0x124)](), 0x12c);
        }, 0x7d0);
    }
    function I(R) {
        const aV = av, S = document[aV(0x170)](aV(0x197));
        S[aV(0x12b)] = 0x40, S[aV(0x155)] = 0x40;
        const T = S['getContext']('2d');
        T[aV(0x162)] = '55px\x20sans-serif', T['fillText'](R, 0x0, 0x37);
        let U = document[aV(0x1ae)]('link[rel*=\x27icon\x27]');
        !U && (U = document['createElement'](aV(0x114)), U[aV(0x157)] = aV(0x17a), document['head']['appendChild'](U)), U[aV(0x173)] = aV(0x196), U['href'] = S[aV(0x117)]();
    }
    function J() {
        const aW = av;
        let R = document[aW(0x1ae)]('link[rel*=\x27icon\x27]');
        if (R)
            R[aW(0x14c)] = '/favicon.ico';
    }
    function K(R, S) {
        const aX = av, {
                assignmentName: T,
                clientTag: U
            } = y();
        let V = 'Unassigned', W = 'Unassigned';
        try {
            const Y = document[aX(0x1ae)](aX(0x160));
            if (Y && Y[aX(0x194)]) {
                const Z = Y['innerText'][aX(0x11a)](/\(([^)]+)\)/);
                W = Z ? Z[0x1][aX(0x142)]() : Y[aX(0x194)][aX(0x11d)](aX(0xeb), '')[aX(0x11d)](aX(0x10a), '')[aX(0x18c)]('\x0a')[0x0][aX(0x142)]();
            }
        } catch (a0) {
        }
        try {
            const a1 = document['querySelectorAll'](aX(0xf4));
            for (let a2 of a1) {
                const a3 = a2[aX(0x1ae)](aX(0x15f));
                if (a3 && a3['innerText'][aX(0x11e)](aX(0x17b))) {
                    let a4 = a2[aX(0x194)][aX(0x11d)](a3[aX(0x194)], '')[aX(0x142)](), a5 = a4[aX(0x18c)]('\x0a')[0x0][aX(0x142)]();
                    const a6 = a5[aX(0x11a)](/\(([^)]+)\)/);
                    V = a6 ? a6[0x1]['trim']() : a5;
                    break;
                }
            }
        } catch (a7) {
        }
        const X = U ? '[' + U + ']\x20' : '';
        GM_notification({
            'title': S + aX(0xf0) + R + 'm!',
            'text': aX(0x17d) + X + T + aX(0x15d) + V + aX(0x131) + W,
            'timeout': 0x2710
        });
    }
    function L(R) {
        const aY = av;
        if (R === 0x0)
            return '0m';
        let S = R < 0x0 ? '-' : '', T = Math[aY(0x14a)](R), U = Math['floor'](T / 0x3c), V = T % 0x3c;
        return S + (U > 0x0 ? U + 'h\x20' : '') + (V + 'm');
    }
    function M(R) {
        const aZ = av;
        if (!u)
            return;
        const S = u[aZ(0x1ae)](aZ(0x163)), U = u['getElementById'](aZ(0x130)), V = u[aZ(0x13c)](aZ(0x134)), W = u[aZ(0x13c)](aZ(0xfe)), X = u[aZ(0x13c)]('mr-fill-2'), Y = u[aZ(0x13c)](aZ(0xf6)), Z = u[aZ(0x13c)]('det-deadline'), a0 = u[aZ(0x13c)](aZ(0x112)), a1 = u[aZ(0x13c)](aZ(0xe2));
        if (!W || !S)
            return;
        if (!l || !m || !R) {
            W[aZ(0x1a8)]['width'] = '0%', X[aZ(0x1a8)][aZ(0x155)] = '0%', S['style'][aZ(0x192)] = aZ(0x12e);
            return;
        }
        const a2 = l[aZ(0x14b)](), a3 = m[aZ(0x14b)](), a4 = R['getTime']();
        if (a0) {
            const ag = String(m[aZ(0xe0)]())[aZ(0xdf)](0x2, '0'), ah = String(m[aZ(0xfa)]())[aZ(0xdf)](0x2, '0');
            a0['innerText'] = ag + ':' + ah;
        }
        if (a1) {
            const ai = String(l[aZ(0xe0)]())[aZ(0xdf)](0x2, '0'), aj = String(l[aZ(0xfa)]())[aZ(0xdf)](0x2, '0');
            a1['innerText'] = ai + ':' + aj;
        }
        const a5 = Math['floor']((a2 - a4) / 0xea60), a6 = Math[aZ(0x119)]((a3 - a4) / 0xea60);
        if (a5 < 0x0) {
            S[aZ(0x1a8)][aZ(0x192)] = 'none';
            return;
        } else
            S[aZ(0x1a8)][aZ(0x192)] = aZ(0x12e);
        Y && Z && (Y[aZ(0x194)] = a6 >= 0x0 ? L(a6) : aZ(0x18d) + L(Math[aZ(0x14a)](a6)), Z[aZ(0x194)] = L(a5));
        let a7 = t();
        if (!a7 && k && l) {
            const ak = (l[aZ(0x14b)]() - k[aZ(0x14b)]()) / 0x36ee80;
            ak >= 23.9 && (a7 = !![]);
        }
        const a8 = 0xc * 0x36ee80;
        let a9, aa, ab, ac;
        if (a7) {
            V[aZ(0x1a8)][aZ(0x192)] = aZ(0x12e), U[aZ(0x179)] = aZ(0x1a6), V[aZ(0x179)] = '12h\x20->\x200h\x20trước\x20Deadline', a9 = a2 - 0x18 * 0x36ee80, aa = a2 - 0xc * 0x36ee80, ab = a2 - 0xc * 0x36ee80, ac = a2;
            let al = (a4 - a9) / a8 * 0x64;
            W[aZ(0x1a8)]['width'] = Math['max'](0x0, Math[aZ(0x10f)](0x64, al)) + '%';
            let am = (a4 - ab) / a8 * 0x64;
            X[aZ(0x1a8)][aZ(0x155)] = Math['max'](0x0, Math[aZ(0x10f)](0x64, am)) + '%';
        } else {
            V[aZ(0x1a8)][aZ(0x192)] = 'none', U[aZ(0x179)] = aZ(0x12f), a9 = a2 - 0xc * 0x36ee80, aa = a2, ab = null, ac = null;
            let an = (a4 - a9) / a8 * 0x64;
            W[aZ(0x1a8)][aZ(0x155)] = Math[aZ(0x161)](0x0, Math['min'](0x64, an)) + '%', X[aZ(0x1a8)]['width'] = '0%';
        }
        function ad(ao, ap) {
            const b0 = aZ, aq = u['getElementById'](ao);
            if (!aq)
                return;
            if (ap >= a9 && ap <= aa)
                U[b0(0x12d)](aq), aq[b0(0x1a8)][b0(0x192)] = 'block', aq[b0(0x1a8)][b0(0x189)] = (ap - a9) / a8 * 0x64 + '%';
            else
                a7 && ap > ab && ap <= ac ? (V[b0(0x12d)](aq), aq['style'][b0(0x192)] = b0(0x12e), aq['style']['left'] = (ap - ab) / a8 * 0x64 + '%') : aq[b0(0x1a8)][b0(0x192)] = b0(0x199);
        }
        ad('mr-marker-target', a3), ad(aZ(0xe1), a2), ad(aZ(0x133), a3 - 0x36ee80), ad(aZ(0x132), a2 - 0x1b7740);
        const ae = Math['floor']((a3 - a4) / 0xea60);
        let af = aZ(0x105);
        if (a5 <= 0x1e)
            af = aZ(0x186);
        else {
            if (ae > 0x3c)
                af = aZ(0x1b1);
            else {
                if (ae >= 0x0)
                    af = aZ(0x1a3);
            }
        }
        W[aZ(0x1a8)]['background'] = af, X[aZ(0x1a8)][aZ(0x172)] = af;
    }
    function N() {
        const b1 = av;
        if (!u)
            return;
        const R = u['getElementById']('mr-gap');
        if (!R)
            return;
        let S = R[b1(0x1ae)](b1(0x1ad));
        !S && (R['innerHTML'] = '<span\x20class=\x22gap-val\x22></span>', S = R[b1(0x1ae)](b1(0x1ad)));
        if (!l || !m) {
            S[b1(0x194)] = '--', R[b1(0x1a8)][b1(0x172)] = 'var(--bg-box)', R[b1(0x1a8)][b1(0x110)] = b1(0xec);
            return;
        }
        const T = Math[b1(0x119)]((l - m) / 0xea60);
        let U = b1(0x186), V = b1(0x107);
        if (T > 0x78)
            U = b1(0x1b1), V = b1(0x107);
        else {
            if (T > 0x3c)
                U = b1(0x1a3), V = b1(0x19c);
            else
                T > 0x1e && (U = b1(0x105), V = '#172B4D');
        }
        let W = Math['floor'](T / 0x3c), X = '';
        T >= 0x3c ? X = W + 'h+' : X = T + 'm', S[b1(0x194)] = X, R[b1(0x1a8)]['background'] = U, R[b1(0x1a8)][b1(0x110)] = V;
    }
    function O(R) {
        const b2 = av;
        if (!u)
            return;
        const S = u[b2(0x13c)](b2(0x10e)), T = B();
        if (R === null) {
            S && (S[b2(0x195)] = 'No\x20Data', S['style'][b2(0x172)] = b2(0x1a9), S[b2(0x1a8)][b2(0x110)] = b2(0xec));
            J(), g = 0x0, h = 0x0;
            return;
        }
        const U = R < 0x0 ? 0x0 : R, V = s(U);
        S && (T ? (S[b2(0x194)] = 'Closed', S['style'][b2(0x172)] = b2(0x1b0), S[b2(0x1a8)][b2(0x110)] = b2(0x109)) : (S['innerText'] = U <= 0x0 ? b2(0x159) : L(U), S[b2(0x1a8)]['background'] = V['bg'], S[b2(0x1a8)][b2(0x110)] = V['color']));
        let W = document['title'][b2(0x11d)](/^(?:✅|🟢|⏳|🟡|🟠|🔴|⏰|🆘|💥|\[-?(?:\d+h\s*)?\d+m\]|\[-?\d+m\]|\[Closed\]|\s|\uFE0F|\u200D)+/gu, '')[b2(0x142)]();
        document[b2(0x179)] = '[' + (T ? b2(0x159) : L(U)) + ']\x20' + W;
        if (T) {
            I('✅'), g = 0x0, h = 0x0;
            return;
        }
        let X = 0x0;
        if (U <= 0x14 && U > 0x0)
            X = 0x3;
        else {
            if (U <= 0x3c && U > 0x14)
                X = 0x1;
        }
        if (X > 0x0) {
            if (j)
                J();
            else
                I(V[b2(0x111)]);
            g = X;
            try {
                const Y = document[b2(0x1ae)](b2(0x160)), Z = r();
                Y && Z && Y[b2(0x194)]['includes'](Z) && h !== X && (K(U, V[b2(0x111)]), h = X);
            } catch (a0) {
            }
        } else
            I(V['icon']), g = 0x0, h = 0x0;
    }
    function P() {
        const b3 = av, R = document['getElementById'](b3(0xea));
        if (!R)
            return;
        const S = document['documentElement'], T = S[b3(0x127)]('data-color-mode') || S[b3(0x127)](b3(0x101));
        let U = ![];
        if (T === 'dark')
            U = !![];
        else {
            if (T === 'light')
                U = ![];
            else
                U = window[b3(0xe3)] && window[b3(0xe3)](b3(0xe7))[b3(0x1ac)];
        }
        if (U)
            R[b3(0xe8)][b3(0x122)](b3(0xe5));
        else
            R[b3(0xe8)]['remove']('dark-mode');
    }
    function Q() {
        const b4 = av;
        j = !j;
        if (location['href'] !== o) {
            o = location['href'], k = null, l = null, m = null, g = 0x0, h = 0x0, J();
            let R = document['title'][b4(0x11d)](/^(?:✅|🟢|⏳|🟡|🟠|🔴|⏰|🆘|💥|\[-?(?:\d+h\s*)?\d+m\]|\[-?\d+m\]|\[Closed\]|\s|\uFE0F|\u200D)+/gu, '')['trim']();
            document[b4(0x179)] = R;
            if (u) {
                const S = u[b4(0x13c)](b4(0x10e));
                S && (S[b4(0x194)] = b4(0x12c), S[b4(0x1a8)]['background'] = b4(0x1a9), S[b4(0x1a8)][b4(0x110)] = b4(0xec));
                const T = u[b4(0x13c)](b4(0xfe)), U = u['getElementById']('mr-fill-2'), V = u['getElementById']('mr-progress-marker'), W = u[b4(0x13c)](b4(0x133)), X = u[b4(0x13c)](b4(0x166)), Y = u[b4(0x1ae)]('.progress-container');
                if (T)
                    T[b4(0x1a8)][b4(0x155)] = '0%';
                if (U)
                    U[b4(0x1a8)][b4(0x155)] = '0%';
                if (V)
                    V[b4(0x1a8)][b4(0x192)] = b4(0x199);
                if (W)
                    W[b4(0x1a8)][b4(0x192)] = b4(0x199);
                if (X)
                    X[b4(0x1a8)][b4(0x192)] = b4(0x199);
                if (Y)
                    Y[b4(0x1a8)][b4(0x192)] = b4(0x12e);
                const Z = u[b4(0x13c)](b4(0x182));
                if (Z)
                    Z['style'][b4(0x155)] = '0%';
                const a0 = u[b4(0x13c)](b4(0x19b));
                a0 && (a0[b4(0x195)] = b4(0xd6));
                const a1 = u[b4(0x1ae)](b4(0x108));
                a1 && a1['classList']['remove'](b4(0x18e));
                v && (clearTimeout(v), v = null);
                const a2 = u[b4(0x13c)](b4(0xed));
                if (a2)
                    a2['style'][b4(0x192)] = 'none';
            }
        }
        if (location[b4(0x16a)][b4(0x11e)](b4(0x171))) {
            w(), P();
            const a3 = new Date(new Date()[b4(0x15c)]('en-US', { 'timeZone': b4(0x164) }));
            if (u) {
                const a4 = u[b4(0x13c)](b4(0x19b)), a5 = u[b4(0x13c)]('mr-shift-fill');
                if (a4 && a5) {
                    const a6 = a3[b4(0x147)](b4(0x18a), {
                            'hour12': ![],
                            'hour': b4(0xd7),
                            'minute': '2-digit'
                        }), a7 = q();
                    a4['innerHTML'] = b4(0xf3) + a6 + b4(0xe9) + a7[b4(0x178)] + b4(0xf8) + a7[b4(0x118)] + b4(0x13f), a5[b4(0x1a8)][b4(0x155)] = a7[b4(0xfc)] + '%';
                    if (a7['pct'] > 0x5a)
                        a5[b4(0x1a8)][b4(0x172)] = b4(0x19d);
                    else
                        a5[b4(0x1a8)][b4(0x172)] = b4(0x165);
                }
            }
            (!l || !m || !k) && (k = A(), l = z(b4(0x10c)), m = z(b4(0x1a2)));
            if (l) {
                const a8 = Math[b4(0x119)]((l - a3) / 0xea60);
                O(a8), N(), M(a3);
            } else
                O(null);
        } else {
            const a9 = document[b4(0x13c)]('mervyn-shadow-host');
            if (a9)
                a9[b4(0x124)]();
            u = null, J();
        }
        i = setTimeout(Q, 0x3e8);
    }
    Q();
}()));
function c() {
    const b5 = [
        'getTime',
        'href',
        'aria-label',
        '1830312YFySUG',
        'Your\x20profile\x20and\x20settings',
        'Unassigned',
        'documentElement',
        'error',
        'Created:',
        'then',
        'width',
        'log',
        'rel',
        'N/A',
        'Closed',
        'Order\x20creation\x20time',
        'info-zone',
        'toLocaleString',
        '\x0aOP:\x20',
        '10px',
        '[data-component-selector=\x22jira-issue-field-heading-title\x22]',
        '[data-testid=\x22issue.views.field.user.assignee\x22]',
        'max',
        'font',
        '.progress-container',
        'Europe/Oslo',
        'rgba(34,\x20160,\x20107,\x200.5)',
        'mr-marker-red',
        ',\x20DL:\x20',
        '77340VbpNaK',
        'box',
        'pathname',
        '\x0a•\x20Deadline:\x20',
        'constructor',
        'U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery',
        'Hi\x20',
        'time',
        'createElement',
        '/browse/',
        'background',
        'type',
        'getMonth',
        'table',
        'mr-oslo-clock',
        '(<b>',
        'label',
        'title',
        'shortcut\x20icon',
        'Responsible\x20Operator',
        'join',
        'Task:\x20',
        '09:30-17:00',
        'prototype',
        '-30px',
        '2614311GHXXmv',
        'mr-shift-fill',
        'flex',
        '.\x20Thanks',
        'clipboard',
        '#DE350B',
        '01:30-09:30',
        'Copied\x20Full\x20Slack!',
        'left',
        'en-US',
        'opacity',
        'split',
        'Overdue\x20',
        'zoomed',
        'push',
        'button',
        '\x0aThank\x20you!',
        'display',
        'Profile\x20image\x20of',
        'innerText',
        'innerHTML',
        'image/png',
        'canvas',
        'xo-editing',
        'none',
        'text/html',
        'mr-shift-text',
        '#172B4D',
        'rgba(222,\x2053,\x2011,\x200.5)',
        'progress-container',
        'warn',
        'Click:\x20Form\x20Ngắn\x20|\x20Dbl-Click:\x20Form\x20Chi\x20Tiết',
        '17:00-01:30',
        'Target\x20time',
        '#FFC400',
        '10PNHZjG',
        'position:\x20absolute;\x20bottom:\x20-30px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20background:\x20var(--btn-slack-bg);\x20color:\x20var(--btn-slack-text);\x20font-size:\x2010px;\x20padding:\x204px\x208px;\x20border-radius:\x204px;\x20opacity:\x200;\x20transition:\x20all\x200.3s;\x20white-space:\x20nowrap;\x20pointer-events:\x20none;\x20z-index:\x2010;',
        '24h\x20->\x2012h\x20trước\x20Deadline',
        'Copy\x20Failed!',
        'style',
        'var(--bg-box)',
        '16:00-00:30',
        'test',
        'matches',
        '.gap-val',
        'querySelector',
        'text/plain',
        '#e3fcef',
        '#22A06B',
        'position:\x20fixed;\x20right:\x2020px;\x20bottom:\x2020px;\x20z-index:\x20999999;',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-panel:\x20#ffffff;\x20--border-color:\x20#dfe1e6;\x20--text-primary:\x20#172b4d;\x20--text-label:\x20#5e6c84;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-box:\x20#ebecf0;\x20--bg-action:\x20#fafbfc;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-u-bg:\x20#0c66e4;\x20--btn-u-text:\x20#ffffff;\x20--btn-z-bg:\x20#008DA6;\x20--btn-z-text:\x20#ffffff;\x20--btn-s-bg:\x20#5243AA;\x20--btn-s-text:\x20#ffffff;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--box-shadow:\x200\x204px\x2012px\x20rgba(9,\x2030,\x2066,\x200.15);\x20--marker-color:\x20#172b4d;\x20--track-bg:\x20#ebecf0;\x20--header-bg:\x20#f4f5f7;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--interval-color:\x20rgba(9,\x2030,\x2066,\x200.35);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-bg:\x20#091e420f;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-hover:\x20#091e4224;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-text:\x20#42526e;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-panel:\x20#22272b;\x20--border-color:\x20#454f59;\x20--text-primary:\x20#b6c2cf;\x20--text-label:\x20#8c9bab;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-box:\x20#2c333a;\x20--bg-action:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--box-shadow:\x200\x204px\x2016px\x20rgba(0,\x200,\x200,\x200.6);\x20--marker-color:\x20#b6c2cf;\x20--track-bg:\x20#2c333a;\x20--header-bg:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--interval-color:\x20rgba(255,\x20255,\x20255,\x200.35);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-bg:\x20#a6c5e229;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-hover:\x20#a6c5e23d;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-text:\x20#b6c2cf;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel\x20{\x20width:\x20170px;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x206px;\x20box-shadow:\x20var(--box-shadow);\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20display:\x20flex;\x20flex-direction:\x20column;\x20overflow:\x20hidden;\x20transition:\x20width\x200.3s\x20cubic-bezier(0.4,\x200,\x200.2,\x201);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20{\x20width:\x20240px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Thêm\x20padding-top\x20để\x20chứa\x20Label\x20Target\x20nằm\x20ở\x20trên,\x20margin-top\x20track\x20giảm\x20xuống\x20cho\x20cân\x20bằng\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-container\x20{\x20padding-top:\x2018px;\x20padding-bottom:\x2022px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-track\x20{\x20height:\x2010px;\x20margin-top:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-interval\x20{\x20height:\x2014px;\x20top:\x20-2px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-marker,\x20.panel.zoomed\x20.marker-deadline\x20{\x20height:\x2016px;\x20top:\x20-3px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-label\x20{\x20display:\x20block;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.oslo-clock\x20{\x20position:\x20relative;\x20text-align:\x20center;\x20padding:\x206px\x200\x206px\x200;\x20background:\x20var(--header-bg);\x20color:\x20var(--text-primary);\x20border-bottom:\x201px\x20solid\x20var(--border-color);\x20overflow:\x20hidden;\x20display:\x20flex;\x20flex-direction:\x20column;\x20justify-content:\x20center;\x20line-height:\x201;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-fill\x20{\x20position:\x20absolute;\x20bottom:\x200;\x20left:\x200;\x20height:\x202px;\x20background:\x20rgba(34,\x20160,\x20107,\x200.5);\x20width:\x200%;\x20z-index:\x201;\x20transition:\x20width\x201s\x20linear,\x20background\x200.5s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-text\x20{\x20position:\x20relative;\x20z-index:\x202;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x205px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-main\x20{\x20font-size:\x2010.5px;\x20font-weight:\x20800;\x20letter-spacing:\x200.5px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-sub\x20{\x20font-size:\x208.5px;\x20font-weight:\x20600;\x20opacity:\x200.85;\x20letter-spacing:\x200px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.info-zone\x20{\x20padding:\x208px\x208px\x204px\x208px;\x20display:\x20flex;\x20flex-direction:\x20row;\x20gap:\x206px;\x20align-items:\x20stretch;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-left\x20{\x20flex:\x206.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x203px;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-right\x20{\x20flex:\x203.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x203px;\x20min-width:\x200;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.label\x20{\x20font-size:\x207px;\x20color:\x20var(--text-label);\x20font-weight:\x20700;\x20text-transform:\x20uppercase;\x20margin-bottom:\x200;\x20letter-spacing:\x200;\x20white-space:\x20nowrap;\x20overflow:\x20visible;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box\x20{\x20font-size:\x2011px;\x20font-weight:\x20bold;\x20padding:\x204px\x208px;\x20border-radius:\x203px;\x20text-align:\x20left;\x20background:\x20var(--bg-box);\x20color:\x20var(--text-primary);\x20white-space:\x20nowrap;\x20display:\x20flex;\x20align-items:\x20center;\x20height:\x20100%;\x20box-sizing:\x20border-box;\x20justify-content:\x20flex-start;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap\x20{\x20font-size:\x2011px;\x20font-weight:\x20500;\x20letter-spacing:\x20-0.2px;\x20padding:\x204px\x206px;\x20cursor:\x20pointer;\x20opacity:\x200.4;\x20transition:\x20all\x200.2s\x20ease;\x20justify-content:\x20flex-end;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap.active-val\x20{\x20opacity:\x201;\x20font-weight:\x20800;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container\x20{\x20padding:\x204px\x208px\x2010px\x208px;\x20background:\x20var(--bg-panel);\x20display:\x20block;\x20border-bottom:\x201px\x20solid\x20transparent;\x20transition:\x20padding\x200.3s,\x20background\x200.2s;\x20cursor:\x20pointer;\x20user-select:\x20none;\x20-webkit-user-select:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container:hover\x20{\x20background:\x20var(--bg-action);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track\x20{\x20height:\x206px;\x20background:\x20var(--track-bg);\x20border-radius:\x203px;\x20position:\x20relative;\x20overflow:\x20visible;\x20margin-top:\x208px;\x20transition:\x20margin\x200.3s,\x20height\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track:first-child\x20{\x20margin-top:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-fill\x20{\x20height:\x20100%;\x20width:\x200%;\x20border-radius:\x203px;\x20background:\x20#22A06B;\x20transition:\x20width\x200.5s\x20linear,\x20background\x200.5s;\x20position:\x20relative;\x20z-index:\x201;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-interval\x20{\x20position:\x20absolute;\x20top:\x20-2px;\x20height:\x2010px;\x20width:\x202px;\x20background:\x20var(--interval-color);\x20z-index:\x203;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20var(--marker-color);\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20#DE350B;\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-yellow\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20#FFC400;\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-red-warn\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20rgba(222,\x2053,\x2011,\x200.6);\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Tách\x20biệt\x20Nhãn\x20giờ:\x20Target\x20nằm\x20trên,\x20Deadline\x20nằm\x20dưới\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-label\x20{\x20position:\x20absolute;\x20font-size:\x208.5px;\x20font-weight:\x20700;\x20display:\x20none;\x20white-space:\x20nowrap;\x20background:\x20var(--bg-panel);\x20padding:\x201px\x203px;\x20border-radius:\x202px;\x20z-index:\x2010;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Target\x20nằm\x20TRÊN\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20.marker-label\x20{\x20top:\x20-14px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20color:\x20var(--text-primary);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Deadline\x20nằm\x20DƯỚI,\x20lề\x20phải\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20.marker-label\x20{\x20top:\x2018px;\x20left:\x20auto;\x20right:\x200;\x20transform:\x20none;\x20color:\x20#DE350B;\x20padding-right:\x200;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-details\x20{\x20display:\x20none;\x20flex-direction:\x20column;\x20font-size:\x2010.5px;\x20margin-top:\x2024px;\x20gap:\x204px;\x20font-weight:\x20600;\x20padding:\x206px;\x20background:\x20var(--bg-box);\x20border-radius:\x204px;\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.det-row\x20{\x20display:\x20flex;\x20justify-content:\x20space-between;\x20align-items:\x20center;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.action-zone\x20{\x20padding:\x208px;\x20background:\x20var(--bg-action);\x20display:\x20flex;\x20gap:\x204px;\x20border-top:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool\x20{\x20flex:\x201;\x20height:\x2026px;\x20border:\x20none;\x20border-radius:\x203px;\x20font-weight:\x20600;\x20font-size:\x2011.5px;\x20cursor:\x20pointer;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--btn-neutral-text);\x20transition:\x20all\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'bottom',
        '00:30-08:30',
        '9495036VGExMU',
        'p[data-renderer-start-pos=\x221\x22]',
        'return\x20(function()\x20',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TIME\x20LEFT</div>',
        '<div\x20class=\x22time-main\x22>🇳🇴\x20--:--</div><div\x20class=\x22time-sub\x22></div>',
        '2-digit',
        'click',
        'length',
        '5SvmHjV',
        'preventDefault',
        'textContent',
        '[data-testid*=\x22customfield_10701\x22]',
        'UTC',
        'padStart',
        'getHours',
        'mr-marker-deadline',
        'lbl-deadline',
        'matchMedia',
        ',\x0aCould\x20you\x20please\x20help\x20with\x20this\x20QC2?\x0a•\x20',
        'dark-mode',
        'span[hidden],\x20span[id^=\x22_rfc_\x22]',
        '(prefers-color-scheme:\x20dark)',
        'classList',
        '</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-sub\x22>[',
        'mervyn-shadow-host',
        'Assignee',
        'var(--text-primary)',
        'mr-progress-details',
        'active-val',
        'addEventListener',
        '\x20Deadline\x20in\x20',
        'm\x20remaining)',
        'cssText',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-main\x22>🇳🇴\x20',
        '[data-component-selector=\x22jira-issue-field-heading-field-wrapper\x22]',
        'getFullYear',
        'det-target',
        'closed',
        ']\x20⏱\x20',
        'box\x20box-gap',
        'getMinutes',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-1\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-1\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-2\x22\x20style=\x22display:none;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-2\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-marker\x22\x20id=\x22mr-marker-target\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-label\x22\x20id=\x22lbl-target\x22>--:--</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-deadline\x22\x20id=\x22mr-marker-deadline\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-label\x22\x20id=\x22lbl-deadline\x22>--:--</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-yellow\x22\x20id=\x22mr-marker-yellow\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-red-warn\x22\x20id=\x22mr-marker-red-warn\x22></div>\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-details\x22\x20id=\x22mr-progress-details\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#FF991F;\x22><span>🎯\x20To\x20Target:</span>\x20<span\x20id=\x22det-target\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#DE350B;\x22><span>🚨\x20To\x20Deadline:</span>\x20<span\x20id=\x22det-deadline\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'pct',
        'getDate',
        'mr-fill-1',
        'catch',
        'mr-gap',
        'data-theme',
        'button[aria-label=\x22Edit\x20Order\x20creation\x20time\x22]',
        'parentElement',
        'querySelectorAll',
        '#FF991F',
        'filter',
        '#ffffff',
        '.panel',
        '#006644',
        'Assign\x20to\x20me',
        'getSeconds',
        'Deadline,\x20Post-production',
        'Z:\x5c01.Ursin\x20Photo',
        'mr-timer',
        'min',
        'color',
        'icon',
        'lbl-target',
        'oslo-clock',
        'link',
        'div',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20right;\x20padding-right:\x202px;\x22>TARGET\x20GAP</div>',
        'toDataURL',
        'remain',
        'floor',
        'match',
        '</a>,\x20',
        'trace',
        'replace',
        'includes',
        'Click\x20để\x20làm\x20rõ',
        'meta[name=\x22ajs-current-user-fullname\x22]',
        ',<br>Could\x20you\x20please\x20help\x20with\x20this\x20QC2?<br>•\x20<a\x20href=\x22',
        'add',
        '{}.constructor(\x22return\x20this\x22)(\x20)',
        'remove',
        '2050208BRXVqB',
        'stopPropagation',
        'getAttribute',
        'write',
        'apply',
        'writeText',
        'height',
        'Loading...',
        'appendChild',
        'block',
        '12h\x20->\x200h\x20trước\x20Deadline',
        'track-1',
        '\x20|\x20QC2:\x20',
        'mr-marker-red-warn',
        'mr-marker-yellow',
        'track-2',
        'toString',
        'Copied\x20Simple\x20Slack!',
        'Mở\x20/\x20Copy\x20U',
        'round',
        'toLowerCase',
        'className',
        'panel',
        'getElementById',
        '<br>•\x20Deadline:\x20',
        'info',
        '</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20',
        'Copied\x20(Plain\x20Text)!',
        'console',
        'trim',
        '7612850xMgsoE',
        '158380WyFLAc',
        'btn-tool',
        'div[data-testid=\x22issue.views.field.single-line-text.read-view.customfield_10602\x22]',
        'toLocaleTimeString',
        'stat-right',
        'a,\x20span',
        'abs'
    ];
    c = function () {
        return b5;
    };
    return c();
}
