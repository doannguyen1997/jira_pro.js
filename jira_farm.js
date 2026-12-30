// ==UserScript==
// @name         Jira Tool Pro (Direct DOM Scanner)
// @namespace    http://tampermonkey.net/
// @version      7.92
// @description  Version 7.63: Every item in the dashboard radar now renders as the same full-detail card (icon, time, key, tag, summary, operator) - no more abbreviated sub-cards. Only items sharing the same summary/assignment get visually enclosed together in a bordered frame. All other behavior unchanged.
// @match        *://kolbiss.jira.com/*
// @match        *://*.atlassian.com/*
// @match        *://*.atlassian.net/*
// @allFrames    true
// @grant        GM_notification
// @updateURL    https://jira-pro-js.pages.dev/jira_tool.js
// @downloadURL  https://jira-pro-js.pages.dev/jira_tool.js
// ==/UserScript==

/* eslint-disable */
/* jshint ignore:start */
(function (_0x1f0c29, _0x59bf9f) {
    const _0x4596c2 = _0x7b8e;
    const _0x21e9f7 = _0x1f0c29();
    while (!![]) {
        try {
            const _0x268d9d = -parseInt(_0x4596c2(0xa4)) / 0x1 * (parseInt(_0x4596c2(0x3a3)) / 0x2) + parseInt(_0x4596c2(0x3c6)) / 0x3 * (-parseInt(_0x4596c2(0x289)) / 0x4) + parseInt(_0x4596c2(0x41e)) / 0x5 * (parseInt(_0x4596c2(0x26e)) / 0x6) + parseInt(_0x4596c2(0xc0)) / 0x7 * (parseInt(_0x4596c2(0x387)) / 0x8) + parseInt(_0x4596c2(0x3e4)) / 0x9 * (-parseInt(_0x4596c2(0x41f)) / 0xa) + parseInt(_0x4596c2(0x360)) / 0xb + -parseInt(_0x4596c2(0x396)) / 0xc;
            if (_0x268d9d === _0x59bf9f) {
                break;
            } else {
                _0x21e9f7['push'](_0x21e9f7['shift']());
            }
        } catch (_0x84c79b) {
            _0x21e9f7['push'](_0x21e9f7['shift']());
        }
    }
}(_0x218e, 0x3248c));
function _0x7b8e(_0x492004, _0x30be2c) {
    _0x492004 = _0x492004 - 0x81;
    const _0x218edd = _0x218e();
    let _0x7b8ed9 = _0x218edd[_0x492004];
    return _0x7b8ed9;
}
(function () {
    'use strict';
    const _0x460b4d = _0x7b8e;
    function _0x5e1876(_0x260a88) {
        const _0x59376a = _0x7b8e;
        return (_0x260a88 || '')[_0x59376a(0x1bb)](/\s*[-–—]\s+(?:[^-–—]*\bservice|professional standard|xo[\s-]*editing)\b.*$/i, '')['trim']();
    }
    function _0x3cfe19() {
        const _0x5c1733 = _0x7b8e;
        let _0x5d28df = document['querySelectorAll']('tr.issuerow');
        if (_0x5d28df[_0x5c1733(0x26a)] === 0x0)
            return;
        let _0x2114bd = [];
        let _0x28b29b = Date[_0x5c1733(0x1ef)]();
        _0x5d28df[_0x5c1733(0xc6)](_0x2945b0 => {
            const _0x58e42e = _0x5c1733;
            let _0x48d793 = _0x2945b0[_0x58e42e(0x1c8)]('.issuekey');
            let _0x2cef3b = _0x2945b0[_0x58e42e(0x1c8)]('.summary');
            let _0x2f5adc = _0x2945b0[_0x58e42e(0x1c8)](_0x58e42e(0x2e8));
            let _0x20bd07 = _0x2945b0[_0x58e42e(0x1c8)](_0x58e42e(0x38e));
            let _0x33bca0 = _0x2945b0[_0x58e42e(0x1c8)]('.customfield_10701\x20time');
            if (_0x48d793 && _0x33bca0) {
                let _0x1aa615 = _0x48d793['innerText'][_0x58e42e(0x290)]();
                let _0xa1bda7 = _0x2cef3b ? _0x5e1876(_0x2cef3b['innerText']) : '';
                let _0x461701 = _0x2f5adc ? _0x2f5adc[_0x58e42e(0x370)][_0x58e42e(0x290)]() : '';
                let _0x3337c4 = _0x20bd07 ? _0x20bd07[_0x58e42e(0x370)][_0x58e42e(0x290)]() : '';
                let _0x24ec5c = _0x33bca0[_0x58e42e(0x3b7)]('datetime');
                if (_0x24ec5c) {
                    let _0x135779 = new Date(_0x24ec5c)[_0x58e42e(0x426)]();
                    let _0x155499 = Math[_0x58e42e(0x15a)]((_0x135779 - _0x28b29b) / 0xea60);
                    _0x2114bd[_0x58e42e(0x28e)]({
                        'key': _0x1aa615,
                        'tag': _0x461701,
                        'summary': _0xa1bda7,
                        'operator': _0x3337c4,
                        'deadlineMs': _0x135779,
                        'diffMins': _0x155499
                    });
                }
            }
        });
        if (_0x2114bd[_0x5c1733(0x26a)] > 0x0) {
            window['top'][_0x5c1733(0x420)]({
                'type': _0x5c1733(0x341),
                'tasks': _0x2114bd
            }, '*');
            if (_0x312a0f) {
                clearInterval(_0x312a0f);
                _0x312a0f = null;
            }
        }
    }
    let _0x312a0f = setInterval(_0x3cfe19, 0x7d0);
    _0x3cfe19();
    setTimeout(() => {
        if (_0x312a0f) {
            clearInterval(_0x312a0f);
            _0x312a0f = null;
        }
    }, 0x4e20);
    setInterval(_0x3cfe19, 0x4e20);
    if (window !== window[_0x460b4d(0x104)])
        return;
    let _0x225ad9 = 0x0;
    let _0x446b01 = 0x0;
    let _0x2b4773 = null;
    let _0x3b868a = ![];
    let _0x78c52a = null;
    let _0x429131 = {
        'position': _0x460b4d(0x15c),
        'scale': 0x1,
        'alwaysExpand': ![],
        'theme': _0x460b4d(0x399),
        'view': _0x460b4d(0x286),
        'crop': _0x460b4d(0x116),
        'motion': _0x460b4d(0x16b),
        'fun': 'on',
        'pet': 'dog'
    };
    window[_0x460b4d(0x3bf)](_0x460b4d(0xf9), _0x31e4b7 => {
        const _0x37726e = _0x460b4d;
        if (_0x31e4b7[_0x37726e(0x3ab)] === _0x37726e(0x219) && _0x31e4b7[_0x37726e(0xd1)]) {
            try {
                _0x429131 = {
                    ..._0x429131,
                    ...JSON[_0x37726e(0x3c7)](_0x31e4b7[_0x37726e(0xd1)])
                };
                const _0x3398e7 = document[_0x37726e(0x3a1)](_0x37726e(0x115));
                if (_0x3398e7)
                    _0x347b8c(_0x3398e7);
            } catch (_0x217afc) {
            }
        }
    });
    let _0x38ea24 = null;
    let _0x340b7b = null;
    let _0x2845d4 = null;
    let _0xd2ab1 = null;
    let _0xb67b8f = null;
    let _0x28c31d = null;
    let _0x54af19 = null;
    let _0x18938f = null;
    let _0x2d0737 = ![];
    let _0x50532e = _0x460b4d(0x3d5);
    let _0x1bef32 = _0x460b4d(0x3d5);
    let _0x369a4e = '';
    let _0x2b387d = location['href'];
    let _0x5c1268 = 0x0;
    let _0xaaebbd = ![];
    let _0xbf90c1 = {
        'emoji': null,
        'url': null
    };
    let _0x5133b4 = {};
    let _0x3a3685 = [];
    let _0x559adc = ![];
    let _0x26ec9a = {
        'green': !![],
        'yellow': !![],
        'orange': !![],
        'red': !![]
    };
    window[_0x460b4d(0x3bf)](_0x460b4d(0x1d8), _0x61194 => {
        const _0x59ada9 = _0x460b4d;
        if (_0x61194[_0x59ada9(0x37a)] && _0x61194[_0x59ada9(0x37a)][_0x59ada9(0xf5)] === _0x59ada9(0x341)) {
            let _0xf75dbd = _0x61194[_0x59ada9(0x37a)][_0x59ada9(0x244)];
            let _0x396914 = Date[_0x59ada9(0x1ef)]();
            _0xf75dbd['forEach'](_0x3238d1 => {
                const _0x2c7988 = _0x59ada9;
                if (_0x3238d1['diffMins'] !== null && _0x3238d1[_0x2c7988(0xe9)] > 0x0 && _0x3238d1[_0x2c7988(0xe9)] <= 0x3c) {
                    let _0x3aa602 = _0x3238d1[_0x2c7988(0xe9)] <= 0x14 ? 0x3 : 0x1;
                    let _0x4189cb = _0x5133b4[_0x3238d1[_0x2c7988(0x3ab)]] || 0x0;
                    if (_0x4189cb !== _0x3aa602) {
                        _0x5133b4[_0x3238d1['key']] = _0x3aa602;
                        const _0x16ee27 = 'mr_notify_'[_0x2c7988(0x214)](_0x3238d1[_0x2c7988(0x3ab)], _0x2c7988(0xfb))[_0x2c7988(0x214)](_0x3aa602);
                        const _0x3f4837 = localStorage['getItem'](_0x16ee27);
                        if (!_0x3f4837 || _0x396914 - parseInt(_0x3f4837) > 0x36ee80) {
                            localStorage['setItem'](_0x16ee27, _0x396914[_0x2c7988(0x12d)]());
                            let _0x55394f = _0x3238d1['diffMins'] <= 0x1e ? '🔴' : '🟡';
                            GM_notification({
                                'title': ''[_0x2c7988(0x214)](_0x55394f, _0x2c7988(0x20b))[_0x2c7988(0x214)](_0x3238d1[_0x2c7988(0x3ab)], ':\x20')[_0x2c7988(0x214)](_0x3238d1[_0x2c7988(0xe9)], _0x2c7988(0x376)),
                                'text': _0x2c7988(0xb9)[_0x2c7988(0x214)](_0x3238d1[_0x2c7988(0x167)], ']\x20')['concat'](_0x3238d1[_0x2c7988(0x36e)]),
                                'timeout': 0x2710
                            });
                        }
                    }
                }
            });
            _0xf75dbd[_0x59ada9(0x2d0)]((_0x566837, _0x3e642c) => _0x566837['diffMins'] - _0x3e642c[_0x59ada9(0xe9)]);
            _0x3a3685 = _0xf75dbd;
            if (location[_0x59ada9(0x332)][_0x59ada9(0x166)]('/jira/dashboards/23864')) {
                _0x525379(Date[_0x59ada9(0x1ef)]());
            }
        }
    });
    function _0x347b8c(_0x1a603e) {
        const _0x53ecff = _0x460b4d;
        if (!_0x1a603e)
            return;
        if (_0x429131[_0x53ecff(0x22b)] === _0x53ecff(0x222)) {
            _0x1a603e['style'][_0x53ecff(0x15c)] = _0x53ecff(0x8b);
            _0x1a603e[_0x53ecff(0x265)]['left'] = '20px';
            _0x1a603e[_0x53ecff(0x265)][_0x53ecff(0x2a2)] = 'bottom\x20left';
        } else {
            _0x1a603e['style']['left'] = _0x53ecff(0x8b);
            _0x1a603e[_0x53ecff(0x265)][_0x53ecff(0x15c)] = _0x53ecff(0x38c);
            _0x1a603e[_0x53ecff(0x265)]['transformOrigin'] = _0x53ecff(0x340);
        }
        _0x1a603e[_0x53ecff(0x265)][_0x53ecff(0x2e2)] = _0x53ecff(0x391)[_0x53ecff(0x214)](_0x429131[_0x53ecff(0x19e)], ')');
        _0x1a603e['classList'][_0x53ecff(0x3a2)](_0x53ecff(0x204), 'theme-iridescent');
        if (_0x429131[_0x53ecff(0x1c4)] === _0x53ecff(0x92)) {
            _0x1a603e[_0x53ecff(0x3b9)]['add'](_0x53ecff(0x204));
        } else if (_0x429131[_0x53ecff(0x1c4)] === _0x53ecff(0x28d)) {
            _0x1a603e[_0x53ecff(0x3b9)][_0x53ecff(0x105)]('theme-iridescent');
        }
        if (_0x4c06ff) {
            const _0x1a6f4d = _0x4c06ff[_0x53ecff(0x3a1)]('mr-settings-popup');
            if (_0x1a6f4d) {
                if (_0x429131[_0x53ecff(0x22b)] === 'left') {
                    _0x1a6f4d['style']['right'] = 'auto';
                    _0x1a6f4d[_0x53ecff(0x265)][_0x53ecff(0x222)] = '0';
                } else {
                    _0x1a6f4d[_0x53ecff(0x265)][_0x53ecff(0x222)] = _0x53ecff(0x8b);
                    _0x1a6f4d[_0x53ecff(0x265)]['right'] = '0';
                }
            }
        }
        const _0x33d16b = _0x4c06ff && _0x4c06ff[_0x53ecff(0x3a1)](_0x53ecff(0x2c8));
        if (_0x33d16b) {
            _0x33d16b[_0x53ecff(0x265)]['left'] = _0x429131[_0x53ecff(0x22b)] === 'left' ? '0' : _0x53ecff(0x8b);
            _0x33d16b[_0x53ecff(0x265)][_0x53ecff(0x15c)] = _0x429131['position'] === _0x53ecff(0x222) ? _0x53ecff(0x8b) : '0';
        }
        if (_0x4c06ff) {
            const _0x2e2b37 = _0x4c06ff[_0x53ecff(0x1c8)](_0x53ecff(0x314));
            if (_0x2e2b37) {
                if (_0x429131[_0x53ecff(0x16c)]) {
                    _0x2e2b37[_0x53ecff(0x3b9)][_0x53ecff(0x105)](_0x53ecff(0x3f0));
                    if (_0x4fc532) {
                        clearTimeout(_0x4fc532);
                        _0x4fc532 = null;
                    }
                } else {
                    _0x2e2b37[_0x53ecff(0x3b9)][_0x53ecff(0x3a2)](_0x53ecff(0x3f0));
                }
                const _0x4abfc9 = _0x4c06ff[_0x53ecff(0x1c8)](_0x53ecff(0x3ef));
                if (_0x4abfc9)
                    _0x4abfc9[_0x53ecff(0x3c2)] = _0x429131[_0x53ecff(0x16c)] ? _0x53ecff(0x1aa) : _0x53ecff(0x179);
            }
        }
    }
    async function _0x3a278c(_0x28e332) {
        const _0x494b57 = _0x460b4d;
        try {
            const _0x385e66 = localStorage[_0x494b57(0xfd)]('jiraToolProSettings');
            if (_0x385e66) {
                _0x429131 = {
                    ..._0x429131,
                    ...JSON[_0x494b57(0x3c7)](_0x385e66)
                };
                const _0x586d4f = document[_0x494b57(0x3a1)](_0x494b57(0x115));
                if (_0x586d4f)
                    _0x347b8c(_0x586d4f);
            }
        } catch (_0x5ae6de) {
        }
        try {
            const _0x1f73ad = await fetch(_0x494b57(0x2b3)[_0x494b57(0x214)](_0x28e332), { 'headers': { 'Accept': _0x494b57(0x319) } });
            if (_0x1f73ad['ok']) {
                const _0xc2fd37 = await _0x1f73ad[_0x494b57(0x159)]();
                if (_0xc2fd37 && _0xc2fd37['value']) {
                    _0x429131 = {
                        ..._0x429131,
                        ..._0xc2fd37[_0x494b57(0x35c)]
                    };
                    localStorage[_0x494b57(0x20f)]('jiraToolProSettings', JSON[_0x494b57(0x2ef)](_0x429131));
                    const _0x584dd2 = document[_0x494b57(0x3a1)](_0x494b57(0x115));
                    if (_0x584dd2)
                        _0x347b8c(_0x584dd2);
                }
            }
        } catch (_0x1d2f84) {
        }
    }
    async function _0x58f684(_0x537c3f) {
        const _0x4f9a2a = _0x460b4d;
        _0x429131 = {
            ..._0x429131,
            ..._0x537c3f
        };
        localStorage[_0x4f9a2a(0x20f)](_0x4f9a2a(0x219), JSON[_0x4f9a2a(0x2ef)](_0x429131));
        const _0x44347c = document[_0x4f9a2a(0x3a1)](_0x4f9a2a(0x115));
        if (_0x44347c)
            _0x347b8c(_0x44347c);
        if (_0x78c52a) {
            try {
                await fetch(_0x4f9a2a(0x2b3)[_0x4f9a2a(0x214)](_0x78c52a), {
                    'method': _0x4f9a2a(0x361),
                    'headers': {
                        'Accept': _0x4f9a2a(0x319),
                        'Content-Type': _0x4f9a2a(0x319)
                    },
                    'body': JSON[_0x4f9a2a(0x2ef)](_0x429131)
                });
                _0x460f9e(_0x4f9a2a(0x28b));
            } catch (_0x59d628) {
                _0x460f9e(_0x4f9a2a(0x3ce));
            }
        }
    }
    function _0x854690(_0x428025) {
        const _0x3d50b1 = _0x460b4d;
        if (!_0x428025)
            return null;
        return _0x428025['normalize']('NFC')[_0x3d50b1(0x1bb)](/\xA0/g, '\x20')[_0x3d50b1(0x1bb)](/[\u200B-\u200D\uFEFF]/g, '')['replace'](/[<>:"\/\\|?*]/g, '')[_0x3d50b1(0x1bb)](/\s+/g, '\x20')[_0x3d50b1(0x290)]()['replace'](/\.+$/, '');
    }
    function _0x1b59c1() {
        const _0xccfd9f = _0x460b4d;
        const _0x29fb77 = new Date();
        const _0x2be0fb = new Date(_0x29fb77['toLocaleString'](_0xccfd9f(0xd4), { 'timeZone': _0xccfd9f(0x2a3) }));
        const _0x23c0fc = new Date(_0x29fb77['toLocaleString'](_0xccfd9f(0xd4), { 'timeZone': _0xccfd9f(0x23d) }));
        return Math[_0xccfd9f(0x3e7)]((_0x2be0fb[_0xccfd9f(0x426)]() - _0x23c0fc[_0xccfd9f(0x426)]()) / 0x36ee80);
    }
    function _0x5923a1() {
        const _0x41f368 = _0x460b4d;
        const _0x4e949e = new Date();
        const _0x3db2b1 = _0x1b59c1() === 0x2;
        const _0x572d0c = new Date(_0x4e949e['toLocaleString'](_0x41f368(0xd4), { 'timeZone': 'Europe/Oslo' }));
        const _0x6a64c2 = _0x572d0c[_0x41f368(0x18e)]() + _0x572d0c[_0x41f368(0x283)]() / 0x3c + _0x572d0c['getSeconds']() / 0xe10;
        let _0x36b4fc = '';
        let _0x3e8b1b = 0x0, _0x100532 = 0x0, _0x3f0737 = 0x0;
        if (_0x3db2b1) {
            if (_0x6a64c2 >= 1.5 && _0x6a64c2 < 9.5) {
                _0x36b4fc = _0x41f368(0x321);
                _0x3e8b1b = 1.5;
                _0x100532 = 9.5;
                _0x3f0737 = 0x8;
            } else if (_0x6a64c2 >= 9.5 && _0x6a64c2 < 0x11) {
                _0x36b4fc = '09:30-17:00';
                _0x3e8b1b = 9.5;
                _0x100532 = 0x11;
                _0x3f0737 = 7.5;
            } else {
                _0x36b4fc = _0x41f368(0x103);
                _0x3e8b1b = 0x11;
                _0x100532 = 25.5;
                _0x3f0737 = 8.5;
            }
        } else {
            if (_0x6a64c2 >= 0.5 && _0x6a64c2 < 8.5) {
                _0x36b4fc = _0x41f368(0x3db);
                _0x3e8b1b = 0.5;
                _0x100532 = 8.5;
                _0x3f0737 = 0x8;
            } else if (_0x6a64c2 >= 8.5 && _0x6a64c2 < 0x10) {
                _0x36b4fc = '08:30-16:00';
                _0x3e8b1b = 8.5;
                _0x100532 = 0x10;
                _0x3f0737 = 7.5;
            } else {
                _0x36b4fc = _0x41f368(0x99);
                _0x3e8b1b = 0x10;
                _0x100532 = 24.5;
                _0x3f0737 = 8.5;
            }
        }
        let _0x201d51 = _0x6a64c2;
        if (_0x3e8b1b >= 0x10 && _0x6a64c2 < 0x10)
            _0x201d51 = _0x6a64c2 + 0x18;
        let _0x436d38 = _0x100532 - _0x201d51;
        let _0x1e99ee = (_0x201d51 - _0x3e8b1b) / _0x3f0737 * 0x64;
        let _0x14dfc0 = Math[_0x41f368(0x15a)](_0x436d38);
        let _0x3172aa = Math[_0x41f368(0x15a)]((_0x436d38 - _0x14dfc0) * 0x3c);
        return {
            'label': _0x36b4fc,
            'remain': ''['concat'](_0x14dfc0, 'h\x20')['concat'](_0x3172aa, 'm'),
            'pct': Math['min'](0x64, Math[_0x41f368(0x139)](0x0, _0x1e99ee))
        };
    }
    function _0x1bb1a6(_0x392513) {
        const _0x31a4a3 = _0x460b4d;
        const _0x339b55 = new Intl['DateTimeFormat'](_0x31a4a3(0x1c3), {
            'timeZone': _0x31a4a3(0x2a3),
            'hour12': ![],
            'year': _0x31a4a3(0x85),
            'month': _0x31a4a3(0x378),
            'day': '2-digit',
            'hour': '2-digit',
            'minute': _0x31a4a3(0x378)
        });
        const _0x1398e3 = _0x339b55['formatToParts'](_0x392513);
        let _0x15b82e = {};
        _0x1398e3[_0x31a4a3(0xc6)](_0x281f25 => _0x15b82e[_0x281f25['type']] = _0x281f25[_0x31a4a3(0x35c)]);
        return _0x15b82e;
    }
    function _0xfdbbc9(_0x18d052) {
        const _0x2f9701 = _0x460b4d;
        if (!_0x18d052 || _0x18d052 === _0x2f9701(0x3d5))
            return _0x2f9701(0x3d5);
        const _0x1f08ad = String(_0x18d052)['match'](/\(([^)]+)\)/);
        return _0x1f08ad ? _0x1f08ad[0x1][_0x2f9701(0x290)]() : String(_0x18d052)[_0x2f9701(0xb6)]('\x20')[0x0]['trim']();
    }
    function _0x11670d(_0x277158, _0x2a0edc) {
        const _0x44a4f0 = _0x460b4d;
        let _0x334d70 = (_0x2a0edc || '')['toLowerCase']();
        let _0x4ded4f = _0x44a4f0(0x385);
        if (_0x334d70['includes']('quality\x20control\x202'))
            _0x4ded4f = _0x44a4f0(0x33c);
        else if (_0x334d70[_0x44a4f0(0x166)](_0x44a4f0(0x9f)))
            _0x4ded4f = _0x44a4f0(0x19d);
        else if (_0x334d70[_0x44a4f0(0x166)](_0x44a4f0(0x395)))
            _0x4ded4f = _0x44a4f0(0x2ad);
        if (_0x4ded4f === _0x44a4f0(0x19d)) {
            if (_0x277158 > 0x78)
                return {
                    'bg': _0x44a4f0(0x3eb),
                    'color': _0x44a4f0(0x342),
                    'icon': '🟩'
                };
            if (_0x277158 > 0x3c)
                return {
                    'bg': _0x44a4f0(0x1b2),
                    'color': _0x44a4f0(0x82),
                    'icon': '🟨'
                };
            if (_0x277158 > 0x1e)
                return {
                    'bg': _0x44a4f0(0x25f),
                    'color': '#172B4D',
                    'icon': '🟧'
                };
            return {
                'bg': _0x44a4f0(0x305),
                'color': _0x44a4f0(0x342),
                'icon': '🟥'
            };
        } else if (_0x4ded4f === 'heart') {
            if (_0x277158 > 0x78)
                return {
                    'bg': '#22A06B',
                    'color': _0x44a4f0(0x342),
                    'icon': '💚'
                };
            if (_0x277158 > 0x3c)
                return {
                    'bg': _0x44a4f0(0x1b2),
                    'color': _0x44a4f0(0x82),
                    'icon': '💛'
                };
            if (_0x277158 > 0x1e)
                return {
                    'bg': '#FF991F',
                    'color': _0x44a4f0(0x82),
                    'icon': '🧡'
                };
            return {
                'bg': _0x44a4f0(0x305),
                'color': _0x44a4f0(0x342),
                'icon': '❤️'
            };
        } else if (_0x4ded4f === _0x44a4f0(0x2ad)) {
            let _0x5793af = _0x44a4f0(0x305), _0x11f33f = _0x44a4f0(0x342);
            if (_0x277158 > 0x78)
                _0x5793af = _0x44a4f0(0x3eb);
            else if (_0x277158 > 0x3c) {
                _0x5793af = '#FFC400';
                _0x11f33f = _0x44a4f0(0x82);
            } else if (_0x277158 > 0x1e) {
                _0x5793af = _0x44a4f0(0x25f);
                _0x11f33f = _0x44a4f0(0x82);
            }
            return {
                'bg': _0x5793af,
                'color': _0x11f33f,
                'icon': '❕'
            };
        } else {
            if (_0x277158 > 0x78)
                return {
                    'bg': '#22A06B',
                    'color': _0x44a4f0(0x342),
                    'icon': '🟢'
                };
            if (_0x277158 > 0x3c)
                return {
                    'bg': _0x44a4f0(0x1b2),
                    'color': _0x44a4f0(0x82),
                    'icon': '🟡'
                };
            if (_0x277158 > 0x1e)
                return {
                    'bg': '#FF991F',
                    'color': _0x44a4f0(0x82),
                    'icon': '🟠'
                };
            return {
                'bg': '#DE350B',
                'color': _0x44a4f0(0x342),
                'icon': '🔴'
            };
        }
    }
    function _0xc7356a(_0x544d27) {
        const _0x207534 = _0x460b4d;
        if (_0x544d27 === 0x0)
            return '0m';
        let _0x48460c = _0x544d27 < 0x0 ? '-' : '';
        let _0x3a387e = Math['abs'](_0x544d27);
        let _0x48d72d = Math[_0x207534(0x15a)](_0x3a387e / 0x3c);
        let _0x537375 = _0x3a387e % 0x3c;
        return _0x48460c + (_0x48d72d > 0x0 ? ''[_0x207534(0x214)](_0x48d72d, 'h\x20') : '') + ''[_0x207534(0x214)](_0x537375, 'm');
    }
    const _0x5160a4 = {
        'green': {
            'light': {
                'bg': _0x460b4d(0x3fc),
                'color': _0x460b4d(0x31c)
            },
            'dark': {
                'bg': '#1F3B2C',
                'color': _0x460b4d(0x193)
            },
            'accent': '#22C55E',
            'icon': '🟢',
            'label': _0x460b4d(0x299)
        },
        'yellow': {
            'light': {
                'bg': _0x460b4d(0x196),
                'color': _0x460b4d(0x13c)
            },
            'dark': {
                'bg': _0x460b4d(0xc2),
                'color': '#FDE68A'
            },
            'accent': _0x460b4d(0xd2),
            'icon': '🟡',
            'label': 'Còn\x201\x20-\x202\x20giờ'
        },
        'orange': {
            'light': {
                'bg': _0x460b4d(0x337),
                'color': '#7C2D12'
            },
            'dark': {
                'bg': _0x460b4d(0x20d),
                'color': _0x460b4d(0x88)
            },
            'accent': '#F97316',
            'icon': '🟠',
            'label': 'Còn\x2030\x20-\x2060\x20phút'
        },
        'red': {
            'light': {
                'bg': _0x460b4d(0x3d2),
                'color': _0x460b4d(0x3e5)
            },
            'dark': {
                'bg': _0x460b4d(0x26d),
                'color': '#FCA5A5'
            },
            'accent': _0x460b4d(0x17a),
            'icon': '🔴',
            'label': _0x460b4d(0x366)
        }
    };
    function _0xe9273e(_0x5a1bb7) {
        const _0x140104 = _0x460b4d;
        const _0x3ab1ba = _0x5a1bb7 < 0x0 ? 0x0 : _0x5a1bb7;
        if (_0x3ab1ba > 0x78)
            return _0x140104(0x1a5);
        if (_0x3ab1ba > 0x3c)
            return 'yellow';
        if (_0x3ab1ba > 0x1e)
            return _0x140104(0x3d3);
        return _0x140104(0x97);
    }
    function _0x5886e3(_0x5edf39) {
        const _0xd0bed2 = _0x460b4d;
        const _0x37f8f1 = _0xe9273e(_0x5edf39);
        const _0x20ef8c = !!(_0x4c06ff && _0x4c06ff[_0xd0bed2(0x33a)] && _0x4c06ff[_0xd0bed2(0x33a)][_0xd0bed2(0x3b9)][_0xd0bed2(0x218)]('dark-mode'));
        const _0x16604e = _0x5160a4[_0x37f8f1];
        const _0x16284a = _0x20ef8c ? _0x16604e[_0xd0bed2(0x24f)] : _0x16604e['light'];
        return {
            'bg': _0x16284a['bg'],
            'color': _0x16284a['color'],
            'accent': _0x16604e[_0xd0bed2(0x336)],
            'icon': _0x16604e[_0xd0bed2(0x325)],
            'tier': _0x37f8f1
        };
    }
    function _0xfd5c1b() {
        const _0x42be91 = _0x460b4d;
        if (!_0x4c06ff)
            return;
        const _0x1925c6 = _0x4c06ff['getElementById'](_0x42be91(0x1c1));
        if (!_0x1925c6)
            return;
        const _0x2fc503 = Object[_0x42be91(0x1e3)](_0x26ec9a)[_0x42be91(0x1cf)](_0x21fa1d => _0x26ec9a[_0x21fa1d]);
        _0x1925c6[_0x42be91(0x3b9)][_0x42be91(0x238)](_0x42be91(0x3ad), !_0x2fc503);
    }
    function _0x461082(_0x4da086) {
        const _0xd862e7 = _0x460b4d;
        let _0x181257 = new Map();
        let _0x400675 = [];
        _0x4da086[_0xd862e7(0xc6)](_0x48d3d7 => {
            const _0x1072da = _0xd862e7;
            let _0x1f4395 = (_0x48d3d7[_0x1072da(0x36e)] || _0x48d3d7[_0x1072da(0x3ab)])[_0x1072da(0x290)]();
            if (!_0x181257['has'](_0x1f4395)) {
                _0x181257[_0x1072da(0x394)](_0x1f4395, {
                    'summary': _0x48d3d7['summary'],
                    'tag': _0x48d3d7[_0x1072da(0x167)],
                    'items': []
                });
                _0x400675[_0x1072da(0x28e)](_0x1f4395);
            }
            _0x181257[_0x1072da(0x309)](_0x1f4395)['items'][_0x1072da(0x28e)](_0x48d3d7);
        });
        let _0x352dc8 = _0x400675[_0xd862e7(0x1d3)](_0x4c1caa => {
            const _0x349958 = _0xd862e7;
            let _0x564c31 = _0x181257[_0x349958(0x309)](_0x4c1caa);
            _0x564c31[_0x349958(0x1b0)][_0x349958(0x2d0)]((_0x1fde85, _0x3eef33) => _0x1fde85['diffMins'] - _0x3eef33[_0x349958(0xe9)]);
            _0x564c31[_0x349958(0x1a6)] = _0x564c31[_0x349958(0x1b0)][0x0]['diffMins'];
            _0x564c31[_0x349958(0x30e)] = _0x564c31[_0x349958(0x1b0)][0x0][_0x349958(0x30e)];
            return _0x564c31;
        });
        _0x352dc8[_0xd862e7(0x2d0)]((_0x18e8fe, _0x1690df) => _0x18e8fe['minDiff'] - _0x1690df[_0xd862e7(0x1a6)]);
        return _0x352dc8;
    }
    function _0x525379(_0x42151e) {
        const _0x3a383e = _0x460b4d;
        if (!_0x4c06ff)
            return;
        const _0x27470d = _0x4c06ff[_0x3a383e(0x3a1)]('mr-db-list');
        if (!_0x27470d)
            return;
        let _0x3bd860 = '';
        if (_0x3a3685['length'] === 0x0) {
            _0x3bd860 += _0x3a383e(0x3f4);
        } else {
            const _0x4e01cb = _0x461082(_0x3a3685);
            const _0x1b2a92 = _0x4e01cb['filter'](_0x14fd67 => _0x26ec9a[_0xe9273e(_0x14fd67[_0x3a383e(0x1a6)])]);
            if (_0x1b2a92[_0x3a383e(0x26a)] === 0x0) {
                _0x3bd860 += _0x3a383e(0x20a);
            } else {
                _0x1b2a92[_0x3a383e(0xc6)](_0x289c34 => {
                    const _0x475f85 = _0x3a383e;
                    const _0x1b2929 = _0x289c34['items'][_0x475f85(0x26a)] > 0x1;
                    const _0x2968c1 = _0x5886e3(_0x289c34[_0x475f85(0x1a6)])[_0x475f85(0x336)];
                    _0x3bd860 += _0x475f85(0x1ad)[_0x475f85(0x214)](_0x1b2929 ? _0x475f85(0x3aa) : '', _0x475f85(0x410))[_0x475f85(0x214)](_0x2968c1, _0x475f85(0x3b1));
                    _0x289c34[_0x475f85(0x1b0)][_0x475f85(0xc6)](_0x2ba1cb => {
                        const _0x517d7d = _0x475f85;
                        const _0x20cbfd = _0x5886e3(_0x2ba1cb[_0x517d7d(0xe9)]);
                        const _0x45a56f = _0xc7356a(_0x2ba1cb[_0x517d7d(0xe9)]);
                        const _0x131ce1 = _0x2ba1cb[_0x517d7d(0x30e)] ? _0xfdbbc9(_0x2ba1cb[_0x517d7d(0x30e)]) : '';
                        _0x3bd860 += _0x517d7d(0x1a3)[_0x517d7d(0x214)](_0x20cbfd['bg'], _0x517d7d(0x3a5))[_0x517d7d(0x214)](_0x20cbfd[_0x517d7d(0x417)], _0x517d7d(0xac))[_0x517d7d(0x214)](_0x20cbfd[_0x517d7d(0x336)], _0x517d7d(0x2e3))['concat'](_0x2ba1cb[_0x517d7d(0x3ab)], _0x517d7d(0x175))[_0x517d7d(0x214)](_0x20cbfd[_0x517d7d(0x325)], _0x517d7d(0x217))[_0x517d7d(0x214)](_0x45a56f, _0x517d7d(0x221))[_0x517d7d(0x214)](_0x2ba1cb[_0x517d7d(0x3ab)], _0x517d7d(0x226))['concat'](_0x2ba1cb[_0x517d7d(0x167)] || _0x517d7d(0x95), _0x517d7d(0x147))[_0x517d7d(0x214)](_0x2ba1cb['summary'], _0x517d7d(0xd5))['concat'](_0x131ce1 ? _0x517d7d(0x37d)[_0x517d7d(0x214)](_0x131ce1, '</div>') : '', '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>');
                    });
                    _0x3bd860 += _0x475f85(0x2eb);
                });
            }
        }
        _0x27470d[_0x3a383e(0x18f)] = _0x3bd860;
        _0x559adc = !![];
    }
    const _0x4c1827 = {
        'sunflower': _0x460b4d(0x23e),
        'rice': _0x460b4d(0xfe),
        'tomato': _0x460b4d(0x21a),
        'apple': '🍎\x20Táo',
        'corn': _0x460b4d(0x1b4),
        'strawberry': _0x460b4d(0x373),
        'banana': _0x460b4d(0x12f),
        'coffee': '☕\x20Cà\x20phê',
        'sakura': '🌸\x20Hoa\x20anh\x20đào'
    };
    let _0x1201de = null;
    let _0x4bd594 = null;
    let _0x4eb8fb = '';
    function _0xf84b1c(_0x33bfd8, _0x18d495, _0x5ad712, _0x33cbd2, _0x128b63, _0x269f28) {
        const _0x57f684 = _0x460b4d;
        if (_0x128b63)
            return 'harvest';
        if (_0x33bfd8 > _0x33cbd2)
            return _0x33bfd8 - _0x33cbd2 > 0x18 * 0x36ee80 ? 'gone' : 'dead';
        if (_0x33bfd8 > _0x5ad712)
            return (_0x33bfd8 - _0x5ad712) / Math[_0x57f684(0x139)](_0x33cbd2 - _0x5ad712, 0x1) < 0.5 ? _0x57f684(0x408) : _0x57f684(0x402);
        const _0x2cb58e = _0x18d495 && _0x18d495 < _0x5ad712 ? _0x18d495 : _0x5ad712 - 0xc * 0x36ee80;
        const _0x5c3ebf = (_0x33bfd8 - _0x2cb58e) / (_0x5ad712 - _0x2cb58e);
        return _0x157835(_0x5c3ebf);
    }
    const _0x1decac = [
        _0x460b4d(0xc3),
        'crack',
        _0x460b4d(0x339),
        _0x460b4d(0x284),
        _0x460b4d(0x2d2),
        _0x460b4d(0x2c7),
        _0x460b4d(0x2a5),
        _0x460b4d(0x21d),
        _0x460b4d(0x162),
        _0x460b4d(0x19b),
        _0x460b4d(0x242)
    ];
    function _0x157835(_0x4efa96) {
        const _0x1d0fee = _0x460b4d;
        return _0x1decac[Math['max'](0x0, Math['min'](0xa, Math[_0x1d0fee(0x15a)](_0x4efa96 * 0xb)))];
    }
    const _0x2d59ce = (_0x441f96, _0x742a89, _0x59b1c2, _0x161571, _0x483d25, _0x6d9cb0 = 0x0) => _0x460b4d(0x302)[_0x460b4d(0x214)](_0x441f96, '\x22\x20cy=\x22')[_0x460b4d(0x214)](_0x742a89, _0x460b4d(0x356))[_0x460b4d(0x214)](_0x59b1c2, _0x460b4d(0x1d2))[_0x460b4d(0x214)](_0x161571, _0x460b4d(0x3ee))['concat'](_0x483d25, _0x460b4d(0x98))[_0x460b4d(0x214)](_0x6d9cb0, '\x20')['concat'](_0x441f96, '\x20')[_0x460b4d(0x214)](_0x742a89, _0x460b4d(0x3fa));
    const _0x2d4576 = (_0x16e176, _0x4c47c9, _0x5961f2) => _0x460b4d(0x2d5)[_0x460b4d(0x214)](_0x16e176, _0x460b4d(0x2c1))[_0x460b4d(0x214)](_0x4c47c9, _0x460b4d(0x132))['concat'](_0x5961f2, '\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22/>');
    function _0x5074ea() {
        const _0x3a147e = _0x460b4d;
        const _0x2b4d2c = (_0x3f9d21, _0x35c97f, _0xbdfc3, _0x16b815, _0x53658b) => '<'[_0x3a147e(0x214)](_0x53658b ? _0x3a147e(0x245) : 'linearGradient\x20x1=\x220\x22\x20y1=\x220\x22\x20x2=\x221\x22\x20y2=\x221\x22', '\x20id=\x22')[_0x3a147e(0x214)](_0x3f9d21, _0x3a147e(0x3cb))[_0x3a147e(0x214)](_0x35c97f, _0x3a147e(0x411))['concat'](_0xbdfc3, _0x3a147e(0x1f7))[_0x3a147e(0x214)](_0x16b815, _0x3a147e(0x38a))[_0x3a147e(0x214)](_0x53658b ? 'radialGradient' : _0x3a147e(0x3c1), '>');
        return _0x3a147e(0x388) + _0x2b4d2c('fl', _0x3a147e(0x2d4), _0x3a147e(0x296), '#24561a') + _0x2b4d2c('fw', _0x3a147e(0x210), _0x3a147e(0x372), _0x3a147e(0x231)) + _0x2b4d2c('fd', _0x3a147e(0xe5), _0x3a147e(0xec), _0x3a147e(0x168)) + _0x2b4d2c(_0x3a147e(0x326), _0x3a147e(0x171), _0x3a147e(0x227), _0x3a147e(0x14a), 0x1) + _0x2b4d2c('for', _0x3a147e(0xde), _0x3a147e(0x1fd), _0x3a147e(0x3dd), 0x1) + _0x2b4d2c(_0x3a147e(0x26c), _0x3a147e(0x129), '#8cbf3a', _0x3a147e(0x419), 0x1) + _0x2b4d2c('fpet', _0x3a147e(0x248), _0x3a147e(0x3df), '#d97c00', 0x1) + _0x2b4d2c(_0x3a147e(0xa5), _0x3a147e(0x1fe), _0x3a147e(0x32c), '#3f2614', 0x1) + _0x2b4d2c('fbark', '#b07c4c', _0x3a147e(0x22a), _0x3a147e(0x2d7)) + _0x3a147e(0x382);
    }
    const _0x16657d = () => _0x2d59ce(0x36, 0x6c, 0x1e, 0x9, _0x460b4d(0x11b)) + [
        [
            -0x16,
            0x0
        ],
        [
            -0xd,
            0x3
        ],
        [
            -0x4,
            -0x2
        ],
        [
            0x7,
            0x3
        ],
        [
            0x10,
            -0x1
        ],
        [
            0x17,
            0x2
        ],
        [
            0xb,
            -0x3
        ],
        [
            -0x11,
            -0x3
        ]
    ][_0x460b4d(0x1d3)]((_0x3102c6, _0x5753f0) => _0x2d59ce(0x36 + _0x3102c6[0x0], 0x6b + _0x3102c6[0x1], 1.8 + _0x5753f0 % 0x3 * 0.5, 1.2, _0x5753f0 % 0x2 ? _0x460b4d(0x1d7) : '#b58458'))[_0x460b4d(0x362)]('');
    function _0x17830c(_0x5c0977, _0x3c640a, _0xb3e7d, _0x1a3423, _0x3d962a) {
        const _0x107e4b = _0x460b4d;
        const _0x59c9b6 = {
            '#5aad3a': _0x107e4b(0x26b),
            '#6cc04a': _0x107e4b(0x26b),
            '#a58b3a': _0x107e4b(0x2bc),
            '#b39b45': _0x107e4b(0x2bc),
            '#b0ad45': _0x107e4b(0x2bc)
        }[_0x1a3423] || 'url(#fd)';
        const _0x383dc6 = [
            0x7,
            0xd,
            0x13
        ][_0x107e4b(0x1d3)](_0x4ecc1f => 'M'['concat'](_0x4ecc1f, _0x107e4b(0x13b))[_0x107e4b(0x214)](_0x4ecc1f, _0x107e4b(0x3e0)))['join']('');
        return _0x107e4b(0x209)[_0x107e4b(0x214)](_0x5c0977, '\x20')['concat'](_0x3c640a, _0x107e4b(0x344))[_0x107e4b(0x214)](_0xb3e7d, '\x20')[_0x107e4b(0x214)](Math[_0x107e4b(0x156)](_0xb3e7d), _0x107e4b(0x3d4))[_0x107e4b(0x214)](_0x3d962a || 0x0, ')\x22><path\x20d=\x22M0\x200C2-7\x207-13\x2013-11L15-14C21-13\x2026-9\x2032-3C26\x201\x2023\x209\x2014\x209L12\x207C6\x209\x202\x205\x200\x200Z\x22\x20fill=\x22')[_0x107e4b(0x214)](_0x59c9b6, _0x107e4b(0x1be))[_0x107e4b(0x214)](_0x383dc6, _0x107e4b(0x155));
    }
    function _0x3ba9a6(_0xe4e2b2, _0x2a0f91, _0x1d2806, _0x547093 = _0x460b4d(0xf4), _0x25ceb4 = _0x460b4d(0x32b), _0x1e0cd0 = _0x460b4d(0x160)) {
        const _0x24f7f4 = _0x460b4d;
        const _0x14500a = (_0x990723, _0x365832, _0x1b8d81, _0x5762a0, _0x5afeab) => Array[_0x24f7f4(0x232)]({ 'length': _0x990723 }, (_0x4e555e, _0x2bd2fb) => _0x24f7f4(0x40e)[_0x24f7f4(0x214)](_0x365832 + _0x2bd2fb * 0x168 / _0x990723, _0x24f7f4(0x344))[_0x24f7f4(0x214)](0x1 - _0x2bd2fb % 0x3 * 0.05, ')\x22\x20d=\x22M-3-10C')[_0x24f7f4(0x214)](-_0x5762a0, _0x24f7f4(0x3c9))['concat'](-_0x5762a0 * 0.8, '\x20')[_0x24f7f4(0x214)](-_0x1b8d81 * 0.82, _0x24f7f4(0x33d))['concat'](-_0x1b8d81, 'C')['concat'](_0x5762a0 * 0.9, '\x20')[_0x24f7f4(0x214)](-_0x1b8d81 * 0.8, '\x20')[_0x24f7f4(0x214)](_0x5762a0, _0x24f7f4(0x1e8))['concat'](_0x5afeab, _0x24f7f4(0x390)))['join']('');
        let _0x26f7d7 = '';
        for (let _0x458d88 = 0x1; _0x458d88 < 0x37; _0x458d88++) {
            const _0x5476b8 = 1.75 * Math[_0x24f7f4(0x107)](_0x458d88), _0xa62c80 = _0x458d88 * 2.39996;
            _0x26f7d7 += _0x24f7f4(0x151)[_0x24f7f4(0x214)]((_0x5476b8 * Math[_0x24f7f4(0x333)](_0xa62c80))[_0x24f7f4(0x1bc)](0x1), '\x22\x20cy=\x22')[_0x24f7f4(0x214)]((_0x5476b8 * Math['sin'](_0xa62c80))[_0x24f7f4(0x1bc)](0x1), _0x24f7f4(0xe3))[_0x24f7f4(0x214)](_0x458d88 > 0x1e && _0x458d88 % 0x3 === 0x0 ? '#d09236' : _0x24f7f4(0x412), _0x24f7f4(0xa3));
        }
        return '<g\x20transform=\x22translate('[_0x24f7f4(0x214)](_0xe4e2b2, '\x20')['concat'](_0x2a0f91, _0x24f7f4(0x344))[_0x24f7f4(0x214)](_0x1d2806, _0x24f7f4(0x9a))[_0x24f7f4(0x214)](_0x14500a(0xf, 0xc, 0x1d, 0x8, _0x547093))[_0x24f7f4(0x214)](_0x14500a(0xf, 0x0, 0x19, 0x7, _0x547093), _0x24f7f4(0x14b))[_0x24f7f4(0x214)](_0x25ceb4, _0x24f7f4(0x215))[_0x24f7f4(0x214)](_0x1e0cd0, _0x24f7f4(0xa3))['concat'](_0x26f7d7, '</g>');
    }
    const _0x5bcb3d = (_0x2d68e1, _0x334ee8, _0x1c0767) => _0x460b4d(0x209)[_0x460b4d(0x214)](_0x2d68e1, '\x20')['concat'](_0x334ee8, ')\x20scale(')[_0x460b4d(0x214)](_0x1c0767 / 0xa, ')\x22><path\x20d=\x22M0-7C4-11\x2011-8\x2011\x200C11\x207\x206\x2012\x202\x2010Q0\x209-2\x2010C-6\x2012-11\x207-11\x200C-11-8-4-11\x200-7Z\x22\x20fill=\x22url(#fred)\x22/><path\x20d=\x22M0-7Q0-11\x204-14\x22\x20stroke=\x22#5a3418\x22\x20stroke-width=\x221.8\x22\x20fill=\x22none\x22/><path\x20d=\x22M2-11Q7-17\x2012-13Q7-9\x202-11Z\x22\x20fill=\x22url(#fl)\x22/><ellipse\x20cx=\x22-5\x22\x20cy=\x22-3\x22\x20rx=\x222\x22\x20ry=\x223.5\x22\x20fill=\x22#fff\x22\x20opacity=\x220.55\x22\x20transform=\x22rotate(30\x20-5\x20-3)\x22/></g>');
    const _0x167556 = (_0x4427b8, _0x5f3960, _0x55492e, _0x355d4d = _0x460b4d(0x2bf)) => _0x460b4d(0x209)[_0x460b4d(0x214)](_0x4427b8, '\x20')['concat'](_0x5f3960, _0x460b4d(0x344))[_0x460b4d(0x214)](_0x55492e / 0xa, _0x460b4d(0x3a8))[_0x460b4d(0x214)](_0x355d4d, _0x460b4d(0x2cb));
    const _0x95e018 = (_0x44bcfe, _0x15ea87, _0x30f287, _0x5def71, _0x3dc63f = 3.5) => [
        0x0,
        0x48,
        0x90,
        0xd8,
        0x120
    ]['map'](_0x14ea28 => _0x460b4d(0x151)[_0x460b4d(0x214)](_0x44bcfe, _0x460b4d(0x130))['concat'](_0x15ea87 - _0x3dc63f, _0x460b4d(0x1de))[_0x460b4d(0x214)](_0x3dc63f, _0x460b4d(0x3ee))[_0x460b4d(0x214)](_0x30f287, _0x460b4d(0x98))[_0x460b4d(0x214)](_0x14ea28, '\x20')[_0x460b4d(0x214)](_0x44bcfe, '\x20')[_0x460b4d(0x214)](_0x15ea87, _0x460b4d(0x3fa)))[_0x460b4d(0x362)]('') + '<circle\x20cx=\x22'['concat'](_0x44bcfe, '\x22\x20cy=\x22')[_0x460b4d(0x214)](_0x15ea87, _0x460b4d(0x1de))[_0x460b4d(0x214)](_0x3dc63f * 0.7, _0x460b4d(0x3ee))[_0x460b4d(0x214)](_0x5def71, _0x460b4d(0xa3));
    function _0x449179(_0x4c71ba) {
        const _0x4e071d = _0x460b4d;
        if (_0x4c71ba === _0x4e071d(0x408))
            return _0x2d4576('M54\x20108Q50\x2066\x2062\x2054Q76\x2046\x2078\x2066', '#9a8a3a', 0x5) + _0x17830c(0x34, 0x5a, -0x1, _0x4e071d(0x208), 0x14) + _0x17830c(0x35, 0x5e, 0x1, _0x4e071d(0x2b4), 0x19) + _0x3ba9a6(0x50, 0x48, 0.75, '#f2cc55', _0x4e071d(0x285), _0x4e071d(0x2dd));
        if (_0x4c71ba === _0x4e071d(0x402))
            return _0x2d4576(_0x4e071d(0x2db), _0x4e071d(0x15f), 0x5) + _0x17830c(0x34, 0x5a, -0.9, _0x4e071d(0x3a4), -0xa) + _0x17830c(0x35, 0x60, 0.9, _0x4e071d(0x409), 0x2d) + _0x3ba9a6(0x51, 0x56, 0.6, _0x4e071d(0x247), _0x4e071d(0x18a), _0x4e071d(0x36b));
        if (_0x4c71ba === _0x4e071d(0xd7))
            return _0x2d4576(_0x4e071d(0xdf), _0x4e071d(0x334), 4.5) + _0x17830c(0x34, 0x5a, -0.7, _0x4e071d(0x28c), -0x1e) + _0x17830c(0x34, 0x50, 0.6, _0x4e071d(0x41c), 0x4b) + '<circle\x20cx=\x2277\x22\x20cy=\x2288\x22\x20r=\x229\x22\x20fill=\x22#5c4326\x22/>';
        const _0x5693eb = {
            'seedling': 0x50,
            'young': 0x44,
            'grow': 0x38,
            'tall': 0x2a
        }[_0x4c71ba] || 0x30;
        let _0x1c5eec = _0x2d4576(_0x4e071d(0x3f8)[_0x4e071d(0x214)]((0x6c + _0x5693eb) / 0x2, _0x4e071d(0x29a))[_0x4e071d(0x214)](_0x5693eb), _0x4e071d(0x3f1), 0x5);
        if (_0x4c71ba === _0x4e071d(0x284))
            return _0x1c5eec + _0x17830c(0x34, 0x5c, -0.7, _0x4e071d(0x3a9), 0xf) + _0x17830c(0x35, 0x5a, 0.7, '#6cc04a', -0x14) + _0x17830c(0x36, 0x50, 0.45, _0x4e071d(0x3ae), -0x23);
        _0x1c5eec += _0x17830c(0x34, 0x56, -1.1, _0x4e071d(0x3ae), 0xf) + _0x17830c(0x35, 0x5e, 1.1, _0x4e071d(0x3a9), -0x14);
        if (_0x4c71ba === 'young')
            return _0x1c5eec + _0x17830c(0x36, 0x44, 0.6, '#6cc04a', -0x1e);
        if (_0x4c71ba === _0x4e071d(0x2c7) || _0x4c71ba === _0x4e071d(0x2a5))
            _0x1c5eec += _0x17830c(0x34, 0x46, -0.9, _0x4e071d(0x3a9), 0x14) + _0x17830c(0x36, 0x42, 0.9, _0x4e071d(0x3ae), -0x1e);
        if (_0x4c71ba === _0x4e071d(0x2c7))
            return _0x1c5eec + _0x17830c(0x36, 0x38, 0.6, _0x4e071d(0x3ae), -0x28);
        if (_0x4c71ba === _0x4e071d(0x2a5))
            return _0x1c5eec + _0x17830c(0x34, 0x34, -0.7, _0x4e071d(0x3ae), 0x1e) + _0x17830c(0x36, 0x2a, 0.6, _0x4e071d(0x3ae), -0x28);
        if (_0x4c71ba === _0x4e071d(0x21d))
            return _0x1c5eec + _0x2d59ce(0x36, 0x2c, 0x8, 0xa, _0x4e071d(0xba));
        if (_0x4c71ba === _0x4e071d(0x162))
            return _0x1c5eec + _0x2d59ce(0x36, 0x28, 0xd, 0x10, _0x4e071d(0xba)) + _0x4e071d(0x12e);
        if (_0x4c71ba === _0x4e071d(0x19b))
            return _0x1c5eec + [
                -0x3c,
                -0x1e,
                0x0,
                0x1e,
                0x3c
            ][_0x4e071d(0x1d3)](_0x1d5816 => _0x2d59ce(0x36, 0x1e, 0x6, 0xe, '#ffc21a', 0x0)[_0x4e071d(0x1bb)](_0x4e071d(0x2b7), _0x4e071d(0x1b3)[_0x4e071d(0x214)](_0x1d5816, '\x2054\x2048)')))[_0x4e071d(0x362)]('') + _0x2d59ce(0x36, 0x30, 0xd, 0xa, '#7cb83a');
        return _0x1c5eec + _0x3ba9a6(0x36, 0x2a, 1.15);
    }
    function _0x5cdf34(_0x3a5a3f) {
        const _0x1f3884 = _0x460b4d;
        const [_0x2d80eb, _0x5900c2, _0x221da8, _0x370e79, _0x101f7c] = {
            'seedling': [
                0x20,
                0x10,
                _0x1f3884(0x3ae),
                0x4,
                0x6
            ],
            'young': [
                0x2e,
                0x1a,
                _0x1f3884(0x3a9),
                0x8,
                0x9
            ],
            'grow': [
                0x38,
                0x24,
                _0x1f3884(0x3f1),
                0x10,
                0xd
            ],
            'tall': [
                0x4a,
                0x1c,
                _0x1f3884(0x3a9),
                0xa,
                0xd
            ],
            'bud': [
                0x46,
                0x18,
                _0x1f3884(0x3f1),
                0x8,
                0xb
            ],
            'budbig': [
                0x44,
                0x1e,
                _0x1f3884(0x3a9),
                0xc,
                0x9
            ],
            'bloom': [
                0x46,
                0x20,
                _0x1f3884(0x16e),
                0xe,
                0x9
            ],
            'ripe': [
                0x42,
                0x24,
                _0x1f3884(0x1e2),
                0x14,
                0x8
            ],
            'wilt': [
                0x32,
                0x28,
                '#a39a45',
                0x1e,
                0x9
            ],
            'wither': [
                0x2a,
                0x2a,
                _0x1f3884(0x3d9),
                0x20,
                0x8
            ],
            'dead': [
                0x22,
                0x2c,
                _0x1f3884(0x3b8),
                0x1c,
                0x7
            ]
        }[_0x3a5a3f] || [
            0x20,
            0x10,
            _0x1f3884(0x3ae),
            0x4,
            0x6
        ];
        let _0xe8c24e = '';
        for (let _0x43ddd5 = 0x0; _0x43ddd5 < _0x101f7c; _0x43ddd5++) {
            const _0x5ae9d4 = _0x43ddd5 / (_0x101f7c - 0x1) * 0x2 - 0x1, _0x34bf7c = _0x2d80eb - _0x43ddd5 % 0x3 * 0x7;
            const _0x587f82 = 0x36 + _0x5ae9d4 * _0x5900c2, _0x2c9db9 = 0x6c - _0x34bf7c + Math['abs'](_0x5ae9d4) * _0x370e79 + _0x43ddd5 % 0x2 * 0x3;
            const _0x391cc6 = 0x36 + _0x5ae9d4 * _0x5900c2 * 0.4, _0x51c483 = 0x6c - _0x34bf7c - 0xa;
            _0xe8c24e += _0x1f3884(0x1f1)[_0x1f3884(0x214)](0x34 + _0x5ae9d4 * 0x5, _0x1f3884(0x22d))[_0x1f3884(0x214)](_0x391cc6 - 1.6, '\x20')[_0x1f3884(0x214)](_0x51c483, '\x20')[_0x1f3884(0x214)](_0x587f82, '\x20')[_0x1f3884(0x214)](_0x2c9db9, 'Q')['concat'](_0x391cc6 + 1.6, '\x20')['concat'](_0x51c483 + 0x3, '\x20')['concat'](0x38 + _0x5ae9d4 * 0x5, _0x1f3884(0x27c))['concat'](_0x221da8, '\x22/>');
        }
        if (_0x3a5a3f === 'bud')
            return _0xe8c24e + [
                0x2c,
                0x36,
                0x40
            ]['map']((_0x385689, _0x26e489) => _0x2d4576(_0x1f3884(0x256)['concat'](_0x385689, _0x1f3884(0x24e))[_0x1f3884(0x214)](_0x385689, _0x1f3884(0x192)), _0x1f3884(0x3f1), 2.5) + _0x2d59ce(_0x385689, 0x28 + _0x26e489 % 0x2 * -0x6, 3.5, 0xd, '#a9d65a', (_0x385689 - 0x36) * 0.8))[_0x1f3884(0x362)]('');
        const _0x3eb09e = {
            'budbig': '#c4e27a',
            'bloom': _0x1f3884(0x375),
            'ripe': _0x1f3884(0x318),
            'wilt': _0x1f3884(0x3d7),
            'wither': _0x1f3884(0x25a),
            'dead': '#9c8658'
        }[_0x3a5a3f];
        if (!_0x3eb09e)
            return _0xe8c24e;
        const _0x18aba5 = _0x3a5a3f === 'ripe' ? '#a86f00' : '#6b6a25';
        const _0x529b82 = {
            'budbig': 0x6,
            'bloom': 0x10,
            'ripe': 0x22,
            'wilt': 0x28,
            'wither': 0x2e,
            'dead': 0x2e
        }[_0x3a5a3f];
        const _0x59edc0 = {
            'budbig': 0x14,
            'bloom': 0x12,
            'ripe': 0x16,
            'wilt': 0x2e,
            'wither': 0x36,
            'dead': 0x3e
        }[_0x3a5a3f];
        [
            [
                -0x16,
                0x8
            ],
            [
                -0x7,
                -0x4
            ],
            [
                0x9,
                0x0
            ],
            [
                0x17,
                0xa
            ]
        ][_0x1f3884(0xc6)](([_0x3f328f, _0x3a47ce]) => {
            const _0x238803 = _0x1f3884;
            const _0x221ed8 = _0x3f328f < 0x0 ? -0x1 : 0x1;
            const _0x456020 = [
                    0x36 + _0x3f328f * 0.15,
                    0x68
                ], _0x52cf07 = [
                    0x36 + _0x3f328f * 0.7,
                    _0x59edc0 + _0x3a47ce - 0x10
                ], _0x531a04 = [
                    0x36 + _0x3f328f + _0x221ed8 * _0x529b82 * 0.45,
                    _0x59edc0 + _0x3a47ce + _0x529b82
                ];
            _0xe8c24e += _0x2d4576('M'[_0x238803(0x214)](_0x456020, 'Q')[_0x238803(0x214)](_0x52cf07, '\x20')[_0x238803(0x214)](_0x531a04), _0x221da8, 1.6);
            for (let _0x44a88a = 0x0; _0x44a88a < 0x6; _0x44a88a++) {
                const _0x4a043a = 0.5 + _0x44a88a * 0.1, _0x914edd = 0x1 - _0x4a043a;
                const _0x3e4eb2 = _0x914edd * _0x914edd * _0x456020[0x0] + 0x2 * _0x914edd * _0x4a043a * _0x52cf07[0x0] + _0x4a043a * _0x4a043a * _0x531a04[0x0], _0x337e91 = _0x914edd * _0x914edd * _0x456020[0x1] + 0x2 * _0x914edd * _0x4a043a * _0x52cf07[0x1] + _0x4a043a * _0x4a043a * _0x531a04[0x1];
                const _0x3b4fe5 = _0x44a88a % 0x2 ? 0x1 : -0x1, _0x3110e9 = _0x3a5a3f === _0x238803(0x162) ? 0x7 : 0xd - _0x44a88a;
                const _0x58ce4b = _0x3e4eb2 + _0x3b4fe5 * 0x4 + _0x221ed8 * 0x2, _0xd20c56 = _0x337e91 + (_0x3a5a3f === 'budbig' ? -_0x3110e9 : _0x3110e9);
                _0xe8c24e += _0x2d4576('M'[_0x238803(0x214)](_0x3e4eb2, '\x20')['concat'](_0x337e91, 'Q')['concat'](_0x58ce4b, '\x20')[_0x238803(0x214)](_0x337e91, '\x20')[_0x238803(0x214)](_0x58ce4b, '\x20')['concat'](_0xd20c56), _0x221da8, 0.8);
                [
                    0.35,
                    0.65,
                    0x1
                ]['forEach']((_0x42500d, _0x37f630) => {
                    const _0x3f54f5 = _0x238803;
                    const _0x33c589 = _0x3e4eb2 + (_0x58ce4b - _0x3e4eb2) * Math[_0x3f54f5(0x107)](_0x42500d) + (_0x37f630 % 0x2 ? 1.6 : -0x1), _0x5057cc = _0x337e91 + (_0xd20c56 - _0x337e91) * _0x42500d;
                    _0xe8c24e += '<ellipse\x20cx=\x22'[_0x3f54f5(0x214)](_0x33c589['toFixed'](0x1), _0x3f54f5(0x130))[_0x3f54f5(0x214)](_0x5057cc[_0x3f54f5(0x1bc)](0x1), _0x3f54f5(0x2cd))[_0x3f54f5(0x214)](_0x3eb09e, _0x3f54f5(0x2c1))[_0x3f54f5(0x214)](_0x18aba5, _0x3f54f5(0x1e5))[_0x3f54f5(0x214)](_0x3b4fe5 * -0x12, '\x20')[_0x3f54f5(0x214)](_0x33c589[_0x3f54f5(0x1bc)](0x1), '\x20')['concat'](_0x5057cc[_0x3f54f5(0x1bc)](0x1), ')\x22/>');
                    if (_0x3a5a3f === _0x3f54f5(0x19b) && _0x37f630 === 0x1 && _0x44a88a % 0x2)
                        _0xe8c24e += '<circle\x20cx=\x22'[_0x3f54f5(0x214)](_0x33c589 + 0x3, _0x3f54f5(0x130))['concat'](_0x5057cc, _0x3f54f5(0x197));
                });
            }
        });
        return _0xe8c24e;
    }
    function _0x3f2fe3(_0x483b93, _0x5b266c, _0x279b94, _0xc5286f, _0x4f49f8) {
        const _0x56a1e3 = _0x460b4d;
        return _0x2d4576('M'['concat'](_0x483b93, '\x20')['concat'](_0x5b266c, 'q')[_0x56a1e3(0x214)](_0x279b94 * 0xe * _0xc5286f, '\x20')[_0x56a1e3(0x214)](-0x7 * _0xc5286f, '\x20')[_0x56a1e3(0x214)](_0x279b94 * 0x1c * _0xc5286f, '\x20')['concat'](-0x1 * _0xc5286f), _0x56a1e3(0x258), 1.4) + _0x17830c(_0x483b93 + _0x279b94 * 0x9 * _0xc5286f, _0x5b266c - 0x4 * _0xc5286f, _0x279b94 * _0xc5286f * 0.5, _0x4f49f8, -0x37) + _0x17830c(_0x483b93 + _0x279b94 * 0xe * _0xc5286f, _0x5b266c - 0x4 * _0xc5286f, _0x279b94 * _0xc5286f * 0.5, _0x4f49f8, 0x2d) + _0x17830c(_0x483b93 + _0x279b94 * 0x15 * _0xc5286f, _0x5b266c - 0x4 * _0xc5286f, _0x279b94 * _0xc5286f * 0.45, _0x4f49f8, -0x32) + _0x17830c(_0x483b93 + _0x279b94 * 0x1b * _0xc5286f, _0x5b266c - 0x1 * _0xc5286f, _0x279b94 * _0xc5286f * 0.55, _0x4f49f8, 0x5);
    }
    function _0x2f2444(_0x96bae2) {
        const _0x7a5631 = _0x460b4d;
        const _0x1e9941 = {
            'wilt': [
                '#8a8a34',
                '#b0ad45',
                0x1c
            ],
            'wither': [
                _0x7a5631(0x36c),
                '#9c7b34',
                0xe
            ],
            'dead': [
                _0x7a5631(0x3b2),
                _0x7a5631(0x28c),
                0x0
            ]
        }[_0x96bae2];
        const _0x586c7f = _0x1e9941 ? _0x1e9941[0x0] : _0x7a5631(0x3d6), _0x19a805 = _0x1e9941 ? _0x1e9941[0x1] : _0x7a5631(0x3a9);
        const _0x106888 = {
            'seedling': 0x52,
            'young': 0x44,
            'grow': 0x34
        }[_0x96bae2] || 0x1e;
        const _0x220c9e = _0x96bae2 === _0x7a5631(0x284) || _0x96bae2 === _0x7a5631(0x2d2);
        let _0x2b004b = _0x220c9e ? '' : _0x2d4576(_0x7a5631(0x123), 'url(#fbark)', 3.5) + _0x2d4576('M63\x20109L64\x2020', _0x7a5631(0x2b9), 0.8);
        const _0x3340d9 = _0x1e9941 ? 'Q52\x2040\x2070\x20'[_0x7a5631(0x214)](_0x106888 + 0x16) : _0x7a5631(0x37e)[_0x7a5631(0x214)](_0x106888 + 0x14, _0x7a5631(0x2d3))[_0x7a5631(0x214)](_0x106888);
        _0x2b004b += _0x2d4576('M54\x20108C46\x20'[_0x7a5631(0x214)]((0x6c + _0x106888) / 0x2 + 0xc, '\x2062\x20')[_0x7a5631(0x214)]((0x6c + _0x106888) / 0x2, _0x7a5631(0x29a))['concat']((0x6c + _0x106888) / 0x2 - 0x8)[_0x7a5631(0x214)](_0x3340d9), _0x586c7f, _0x220c9e ? 0x3 : 4.5);
        const _0xf4c694 = {
            'seedling': [
                [
                    0x5c,
                    0.5
                ],
                [
                    0x54,
                    0.45
                ]
            ],
            'young': [
                [
                    0x60,
                    0.8
                ],
                [
                    0x54,
                    0.75
                ],
                [
                    0x48,
                    0.55
                ]
            ],
            'grow': [
                [
                    0x60,
                    0x1
                ],
                [
                    0x52,
                    0x1
                ],
                [
                    0x44,
                    0.85
                ],
                [
                    0x38,
                    0.6
                ]
            ]
        }[_0x96bae2] || (_0x96bae2 === _0x7a5631(0xd7) ? [
            [
                0x5c,
                0.6
            ],
            [
                0x46,
                0.5
            ]
        ] : [
            [
                0x62,
                1.1
            ],
            [
                0x52,
                1.15
            ],
            [
                0x42,
                0x1
            ],
            [
                0x32,
                0.85
            ],
            [
                0x26,
                0.65
            ]
        ]);
        _0xf4c694['forEach'](([_0x4994c1, _0x2a7a49], _0x426c65) => {
            const _0x287940 = _0x7a5631;
            const _0x3a559a = _0x426c65 % 0x2 ? 0x1 : -0x1, _0x592c0a = _0x1e9941 ? 0xa : 0x0;
            _0x2b004b += _0x3f2fe3(0x36, _0x4994c1 + _0x592c0a, _0x3a559a, _0x2a7a49, _0x19a805) + (_0x426c65 < 0x3 && !_0x220c9e && _0x96bae2 !== _0x287940(0xd7) ? _0x3f2fe3(0x36, _0x4994c1 - 0x7 + _0x592c0a, -_0x3a559a, _0x2a7a49 * 0.6, _0x19a805) : '');
        });
        if (!_0x220c9e)
            _0x2b004b += _0x2d4576(_0x7a5631(0x36a), _0x7a5631(0x228), 1.5);
        const _0x302919 = [
            [
                0x22,
                0x42
            ],
            [
                0x4a,
                0x4e
            ],
            [
                0x46,
                0x2e
            ],
            [
                0x28,
                0x5a
            ]
        ];
        const _0x244766 = _0x2d7af4 => _0x302919[_0x7a5631(0x1d3)](([_0x51ec98, _0x4bde86]) => _0x2d4576(_0x7a5631(0x40f)[_0x7a5631(0x214)](_0x4bde86 - 0xe, 'Q')[_0x7a5631(0x214)](_0x51ec98, '\x20')[_0x7a5631(0x214)](_0x4bde86 - 0x12, '\x20')[_0x7a5631(0x214)](_0x51ec98, '\x20')['concat'](_0x4bde86 - 0x6), _0x586c7f, 1.8) + _0x2d7af4(_0x51ec98, _0x4bde86))['join']('');
        if (_0x96bae2 === _0x7a5631(0x21d))
            _0x2b004b += _0x244766((_0x111946, _0x4b3dbe) => [
                [
                    -0x4,
                    -0x5
                ],
                [
                    0x3,
                    -0x3
                ],
                [
                    0x0,
                    0x2
                ]
            ][_0x7a5631(0x1d3)](_0x586711 => _0x2d59ce(_0x111946 + _0x586711[0x0], _0x4b3dbe + _0x586711[0x1], 2.2, 3.2, _0x7a5631(0x2ee)))[_0x7a5631(0x362)](''));
        if (_0x96bae2 === 'budbig')
            _0x2b004b += _0x244766((_0x180992, _0x2ddab4) => [
                [
                    -0x6,
                    -0x4
                ],
                [
                    0x5,
                    -0x2
                ],
                [
                    0x0,
                    0x5
                ]
            ][_0x7a5631(0x1d3)](_0x895329 => _0x2d59ce(_0x180992 + _0x895329[0x0], _0x2ddab4 + _0x895329[0x1], 0x3, 4.5, _0x7a5631(0x27a)) + _0x7a5631(0x1f1)[_0x7a5631(0x214)](_0x180992 + _0x895329[0x0] - 0x4, '\x20')[_0x7a5631(0x214)](_0x2ddab4 + _0x895329[0x1] - 0x2, _0x7a5631(0x3f7)))[_0x7a5631(0x362)](''));
        if (_0x96bae2 === 'bloom')
            _0x2b004b += _0x244766((_0x4845bd, _0x5385e0) => [
                [
                    -0x7,
                    -0x3
                ],
                [
                    0x6,
                    -0x1
                ],
                [
                    -0x1,
                    0x8
                ]
            ][_0x7a5631(0x1d3)](_0x5f3077 => _0x7a5631(0x16a)[_0x7a5631(0x214)](_0x4845bd + _0x5f3077[0x0], '\x20')['concat'](_0x5385e0 + _0x5f3077[0x1], _0x7a5631(0x3fe))[_0x7a5631(0x214)](_0x4845bd + _0x5f3077[0x0], _0x7a5631(0x130))[_0x7a5631(0x214)](_0x5385e0 + _0x5f3077[0x1], _0x7a5631(0x114)))[_0x7a5631(0x362)](''));
        if (_0x96bae2 === _0x7a5631(0x242))
            _0x2b004b += _0x244766((_0x169760, _0x77269e) => _0x167556(_0x169760 - 0x6, _0x77269e, 6.5) + _0x167556(_0x169760 + 0x6, _0x77269e + 0x2, 0x6, _0x7a5631(0x2ea)) + _0x167556(_0x169760, _0x77269e + 0x9, 0x7) + (_0x169760 > 0x3c ? _0x167556(_0x169760 + 0x3, _0x77269e - 0x7, 0x5, 'url(#fgr)') : ''));
        if (_0x96bae2 === _0x7a5631(0x408))
            _0x2b004b += _0x167556(0x24, 0x54, 0x8, 'url(#for)') + _0x167556(0x4a, 0x5c, 0x7) + _0x167556(0x1e, 0x6b, 0x6);
        if (_0x96bae2 === _0x7a5631(0x402) || _0x96bae2 === _0x7a5631(0xd7))
            _0x2b004b += _0x167556(0x22, 0x6c, 0x6, _0x7a5631(0x14e)) + _0x167556(0x4c, 0x6c, 0x5, _0x7a5631(0x424));
        return _0x2b004b;
    }
    function _0x21c3cb(_0x546839, _0x281ba4, _0x24e113, _0x1da025, _0x5b76f2) {
        const _0x15c0b7 = _0x460b4d;
        const _0x1a99a8 = _0x15c0b7(0x90)[_0x15c0b7(0x214)](_0x1da025, ')');
        let _0x113c03 = '';
        for (let _0x68b7c6 = 0x0; _0x68b7c6 < _0x5b76f2; _0x68b7c6++) {
            const _0x2f1f9b = _0x24e113 * Math['sqrt']((_0x68b7c6 + 0.5) / _0x5b76f2), _0x43f8a0 = _0x68b7c6 * 2.39996;
            _0x113c03 += _0x15c0b7(0x16a)[_0x15c0b7(0x214)]((_0x546839 + _0x2f1f9b * Math[_0x15c0b7(0x333)](_0x43f8a0))['toFixed'](0x1), '\x20')['concat']((_0x281ba4 + _0x2f1f9b * Math[_0x15c0b7(0x1a1)](_0x43f8a0) * 0.85)[_0x15c0b7(0x1bc)](0x1), _0x15c0b7(0x3d4))[_0x15c0b7(0x214)](_0x68b7c6 * 0x43 % 0x168, _0x15c0b7(0xc1))[_0x15c0b7(0x214)](_0x1a99a8, _0x15c0b7(0x1a9));
        }
        return _0x113c03;
    }
    function _0x3444df(_0x34b0ef) {
        const _0x4d33fe = _0x460b4d;
        if (_0x34b0ef === _0x4d33fe(0x284))
            return _0x2d4576(_0x4d33fe(0x2ec), _0x4d33fe(0x144), 0x3) + _0x17830c(0x36, 0x5c, -0.6, '#5aad3a', 0xf) + _0x17830c(0x36, 0x58, 0.65, '#5aad3a', -0x19) + _0x17830c(0x36, 0x52, -0.5, _0x4d33fe(0x3a9), 0x2d) + _0x17830c(0x36, 0x52, 0.5, _0x4d33fe(0x3a9), -0x37);
        if (_0x34b0ef === _0x4d33fe(0x2d2))
            return _0x2d4576(_0x4d33fe(0x1d5), _0x4d33fe(0x144), 3.5) + [
                [
                    0x28,
                    0x4e
                ],
                [
                    0x44,
                    0x44
                ],
                [
                    0x36,
                    0x40
                ],
                [
                    0x35,
                    0x4c
                ]
            ][_0x4d33fe(0x1d3)](([_0x1504b3, _0x5298df]) => _0x21c3cb(_0x1504b3, _0x5298df, 0x9, 'fl', 0x9))['join']('');
        const _0x1405b7 = '<path\x20d=\x22M41\x20110Q51\x20104\x2049\x2092Q52\x2078\x2047\x2062L54\x2070L55\x2054L58\x2070L66\x2060Q58\x2080\x2060\x2092Q58\x20104\x2068\x20110Q60\x20108\x2055\x20111Q50\x20107\x2041\x20110Z\x22\x20fill=\x22url(#fbark)\x22/>' + _0x2d4576('M52\x20104Q54\x2090\x2052\x2076M57\x20100Q55\x2090\x2057\x2080', _0x4d33fe(0x31b), 0.8);
        const _0x54735a = _0x2d4576('M53\x2074Q40\x2068\x2030\x2052M55\x2070Q68\x2062\x2078\x2048M55\x2062Q52\x2044\x2054\x2028M36\x2060L24\x2062M72\x2055L86\x2056M54\x2044L44\x2032', 'url(#fbark)', 3.5);
        if (_0x34b0ef === _0x4d33fe(0xd7))
            return _0x1405b7 + _0x54735a + _0x2d4576(_0x4d33fe(0x1d0), _0x4d33fe(0x413), 1.8);
        const _0xed052d = {
            'grow': 0.65,
            'tall': 0.9
        }[_0x34b0ef] || 0x1;
        const _0x4e2825 = {
            'wilt': 'fw',
            'wither': 'fd'
        }[_0x34b0ef] || 'fl';
        const _0x21dd8c = _0x34b0ef === _0x4d33fe(0x402) ? [
            [
                0x1e,
                0x34,
                0xc,
                0xe
            ],
            [
                0x4c,
                0x32,
                0xb,
                0xc
            ],
            [
                0x36,
                0x20,
                0xd,
                0x10
            ]
        ] : [
            [
                0x20,
                0x3a,
                0x14,
                0x22
            ],
            [
                0x4c,
                0x38,
                0x14,
                0x22
            ],
            [
                0x36,
                0x24,
                0x19,
                0x30
            ],
            [
                0x36,
                0x3c,
                0x16,
                0x24
            ],
            [
                0x26,
                0x28,
                0x10,
                0x14
            ],
            [
                0x48,
                0x28,
                0x10,
                0x14
            ]
        ];
        const _0x4cc78b = {
            'fw': '#6f6c22',
            'fd': '#6a5024'
        }[_0x4e2825] || _0x4d33fe(0xab);
        const _0xc057b4 = _0x34b0ef === _0x4d33fe(0x402) ? '' : _0x21dd8c['map'](_0x9dbdd6 => _0x4d33fe(0x151)[_0x4d33fe(0x214)](_0x9dbdd6[0x0], _0x4d33fe(0x130))[_0x4d33fe(0x214)](_0x9dbdd6[0x1], _0x4d33fe(0x1de))[_0x4d33fe(0x214)](_0x9dbdd6[0x2] * 0.85, _0x4d33fe(0x3ee))[_0x4d33fe(0x214)](_0x4cc78b, _0x4d33fe(0xa3)))[_0x4d33fe(0x362)]('');
        let _0xd6cdd5 = _0x1405b7 + '<g\x20transform=\x22translate(54\x2072)\x20scale('[_0x4d33fe(0x214)](_0xed052d, _0x4d33fe(0x291))[_0x4d33fe(0x214)](_0x54735a)['concat'](_0xc057b4)[_0x4d33fe(0x214)](_0x21dd8c[_0x4d33fe(0x1d3)](_0x3353c6 => _0x21c3cb(_0x3353c6[0x0], _0x3353c6[0x1], _0x3353c6[0x2], _0x4e2825, _0x3353c6[0x3]))[_0x4d33fe(0x362)](''), _0x4d33fe(0x120));
        const _0x3b0d0f = [
            [
                0x1e,
                0x3a
            ],
            [
                0x48,
                0x32
            ],
            [
                0x34,
                0x1e
            ],
            [
                0x2e,
                0x36
            ],
            [
                0x4e,
                0x42
            ],
            [
                0x3e,
                0x44
            ],
            [
                0x24,
                0x28
            ]
        ];
        if (_0x34b0ef === _0x4d33fe(0x21d))
            _0xd6cdd5 += _0x3b0d0f[_0x4d33fe(0x1d3)](([_0x51ef9d, _0x28d606]) => [
                [
                    -0x3,
                    0x0
                ],
                [
                    0x3,
                    -0x2
                ],
                [
                    0x0,
                    0x4
                ]
            ][_0x4d33fe(0x1d3)](_0x30ebfb => _0x2d59ce(_0x51ef9d + _0x30ebfb[0x0], _0x28d606 + _0x30ebfb[0x1], 2.2, 2.8, _0x4d33fe(0x292)))[_0x4d33fe(0x362)](''))[_0x4d33fe(0x362)]('');
        if (_0x34b0ef === 'budbig')
            _0xd6cdd5 += _0x3b0d0f[_0x4d33fe(0x1d3)](([_0x4aa6af, _0x835c67]) => [
                [
                    -0x4,
                    0x0
                ],
                [
                    0x4,
                    -0x2
                ],
                [
                    0x0,
                    0x5
                ]
            ][_0x4d33fe(0x1d3)](_0x28ab32 => _0x2d59ce(_0x4aa6af + _0x28ab32[0x0], _0x835c67 + _0x28ab32[0x1], 3.5, 4.2, _0x4d33fe(0xbf)) + _0x2d59ce(_0x4aa6af + _0x28ab32[0x0], _0x835c67 + _0x28ab32[0x1] + 3.5, 2.8, 1.6, '#3c7a22'))[_0x4d33fe(0x362)](''))[_0x4d33fe(0x362)]('');
        if (_0x34b0ef === 'bloom')
            _0xd6cdd5 += _0x3b0d0f['map'](([_0x25a1d1, _0x58434e]) => _0x95e018(_0x25a1d1 - 0x4, _0x58434e, _0x4d33fe(0x230), '#f4b400', 3.6) + _0x95e018(_0x25a1d1 + 0x4, _0x58434e + 0x4, _0x4d33fe(0x2b0), _0x4d33fe(0xbd), 0x3))[_0x4d33fe(0x362)]('');
        if (_0x34b0ef === 'ripe')
            _0xd6cdd5 += _0x3b0d0f[_0x4d33fe(0x1d3)](_0x321fdc => _0x5bcb3d(_0x321fdc[0x0], _0x321fdc[0x1], 7.5))[_0x4d33fe(0x362)]('') + _0x5bcb3d(0x1e, 0x6a, 5.5);
        if (_0x34b0ef === 'wilt')
            _0xd6cdd5 += _0x5bcb3d(0x22, 0x40, 0x6) + _0x5bcb3d(0x46, 0x44, 0x6) + _0x5bcb3d(0x1c, 0x6b, 5.5) + _0x5bcb3d(0x50, 0x6c, 0x5);
        if (_0x34b0ef === _0x4d33fe(0x402))
            _0xd6cdd5 += _0x2d59ce(0x20, 0x6c, 0x6, 0x4, _0x4d33fe(0x308)) + _0x2d59ce(0x4c, 0x6d, 0x6, 0x4, _0x4d33fe(0x2b2)) + _0x2d59ce(0x42, 0x6b, 0x4, 0x3, '#7a3a24');
        return _0xd6cdd5;
    }
    function _0x5a9e4e(_0x1e9047) {
        const _0x57245a = _0x460b4d;
        const _0xdc7980 = {
            'wilt': [
                _0x57245a(0x22f),
                '#aaa844',
                0x16
            ],
            'wither': [
                _0x57245a(0x15f),
                '#a58a3c',
                0x22
            ],
            'dead': [
                _0x57245a(0x334),
                '#8d7446',
                0x2a
            ]
        }[_0x1e9047];
        const _0x404fac = _0xdc7980 ? _0xdc7980[0x0] : _0x57245a(0x3e8), _0x53ad4f = _0xdc7980 ? _0xdc7980[0x1] : _0x57245a(0x3a6), _0x1cd5da = _0xdc7980 ? _0xdc7980[0x2] : 0x0;
        const _0x4f1e65 = {
            'seedling': 0x54,
            'young': 0x46,
            'grow': 0x36,
            'tall': 0x1e,
            'wilt': 0x22,
            'wither': 0x2c,
            'dead': 0x34
        }[_0x1e9047] || 0x1c;
        let _0x47f6f1 = _0x2d4576(_0x57245a(0x27b)['concat']((0x6c + _0x4f1e65) / 0x2, '\x20')['concat'](_0xdc7980 ? 0x3c : 0x36, '\x20')[_0x57245a(0x214)](_0x4f1e65), _0x404fac, _0x1e9047 === _0x57245a(0x284) ? 3.5 : 0x6);
        const _0x11875d = {
            'seedling': 0x3,
            'young': 0x4,
            'grow': 0x5,
            'dead': 0x4
        }[_0x1e9047] || 0x6;
        for (let _0x18071d = 0x0; _0x18071d < _0x11875d; _0x18071d++) {
            const _0x1e1b87 = _0x18071d % 0x2 ? 0x1 : -0x1, _0x3d73a4 = 0x66 - _0x18071d * (0x66 - _0x4f1e65) / _0x11875d;
            const _0x503136 = _0x1e9047 === _0x57245a(0x284) ? 0x10 : 0x22 - _0x18071d * 0x2, _0x337402 = _0x3d73a4 - 0xe + _0x1cd5da + (_0x1e9047 === _0x57245a(0x284) ? 0x6 : 0x0);
            _0x47f6f1 += _0x57245a(0x1ff)[_0x57245a(0x214)](_0x3d73a4, 'Q')[_0x57245a(0x214)](0x36 + _0x1e1b87 * _0x503136 * 0.5, '\x20')[_0x57245a(0x214)](_0x3d73a4 - 0x1c, '\x20')[_0x57245a(0x214)](0x36 + _0x1e1b87 * _0x503136, '\x20')[_0x57245a(0x214)](_0x337402, 'Q')[_0x57245a(0x214)](0x36 + _0x1e1b87 * _0x503136 * 0.45, '\x20')[_0x57245a(0x214)](_0x3d73a4 - 0x10, _0x57245a(0x29a))[_0x57245a(0x214)](_0x3d73a4 - 0x7, _0x57245a(0x3a7))[_0x57245a(0x214)](_0x53ad4f, _0x57245a(0x2c1))[_0x57245a(0x214)](_0x404fac, _0x57245a(0x3bb)) + _0x2d4576(_0x57245a(0x40f)[_0x57245a(0x214)](_0x3d73a4 - 0x3, 'Q')[_0x57245a(0x214)](0x36 + _0x1e1b87 * _0x503136 * 0.48, '\x20')['concat'](_0x3d73a4 - 0x16, '\x20')[_0x57245a(0x214)](0x36 + _0x1e1b87 * _0x503136, '\x20')[_0x57245a(0x214)](_0x337402), _0x57245a(0x271), 0.7);
        }
        const _0x1aef7c = {
            'bud': '#b5cf5a',
            'budbig': _0x57245a(0x359),
            'bloom': _0x57245a(0x225),
            'ripe': '#d9b25a',
            'wilt': _0x57245a(0x253),
            'wither': _0x57245a(0x1b7)
        }[_0x1e9047];
        if (_0x1aef7c)
            _0x47f6f1 += [
                -0xc,
                -0x6,
                0x0,
                0x6,
                0xc
            ][_0x57245a(0x1d3)](_0x8d2a73 => _0x2d4576('M'['concat'](_0xdc7980 ? 0x3c : 0x36, '\x20')[_0x57245a(0x214)](_0x4f1e65, 'q')[_0x57245a(0x214)](_0x8d2a73 * 0.3, _0x57245a(0x1ca))[_0x57245a(0x214)](_0x8d2a73, '\x20')['concat'](_0xdc7980 ? -0x2 : -0x10 + Math['abs'](_0x8d2a73) / 0x2), _0x1aef7c, 0x2))[_0x57245a(0x362)]('');
        const _0x23819d = (_0x34c4be, _0x3f7db5, _0x486bde, _0x334702) => {
            const _0x3e70b4 = _0x57245a;
            let _0x309a18 = '';
            if (_0x334702)
                for (let _0x32e789 = 0x0; _0x32e789 < 0x6; _0x32e789++)
                    for (let _0x4018f4 = -0x1; _0x4018f4 <= 0x1; _0x4018f4++)
                        _0x309a18 += _0x2d59ce(_0x4018f4 * 3.6, -0xc + _0x32e789 * 4.4, 1.9, 2.3, _0x32e789 % 0x2 === _0x4018f4 * _0x4018f4 ? _0x3e70b4(0xad) : _0x3e70b4(0x1bd));
            return _0x3e70b4(0x209)[_0x3e70b4(0x214)](_0x34c4be, '\x20')[_0x3e70b4(0x214)](_0x3f7db5, ')\x20rotate(')[_0x3e70b4(0x214)](_0x486bde, ')\x22>')[_0x3e70b4(0x214)](_0x2d59ce(0x0, 0x0, 0x7, 0x11, _0x334702 ? _0x3e70b4(0x122) : _0x3e70b4(0x2ee)))[_0x3e70b4(0x214)](_0x309a18, _0x3e70b4(0x261))[_0x3e70b4(0x214)](_0xdc7980 ? _0x53ad4f : _0x3e70b4(0x236), _0x3e70b4(0xa3))['concat'](_0x2d4576(_0x3e70b4(0x133), _0x334702 ? _0x3e70b4(0x14d) : _0x3e70b4(0x415), 0x1), _0x3e70b4(0x120));
        };
        if (_0x1e9047 === _0x57245a(0x162))
            _0x47f6f1 += _0x23819d(0x2a, 0x46, -0x1c, ![]);
        if (_0x1e9047 === _0x57245a(0x19b))
            _0x47f6f1 += _0x23819d(0x29, 0x46, -0x1c, ![]) + _0x23819d(0x44, 0x3a, 0x1c, ![]);
        if (_0x1e9047 === _0x57245a(0x242))
            _0x47f6f1 += _0x23819d(0x27, 0x46, -0x1e, !![]) + _0x23819d(0x46, 0x38, 0x1e, !![]);
        if (_0x1e9047 === _0x57245a(0x408) || _0x1e9047 === 'wither')
            _0x47f6f1 += _0x23819d(0x28, 0x54, -0x46, _0x1e9047 === 'wilt');
        return _0x47f6f1;
    }
    const _0x4b338d = (_0x459f20, _0x5b11ac, _0xc46259, _0x383220 = 'url(#fred)') => _0x460b4d(0x209)[_0x460b4d(0x214)](_0x459f20, '\x20')[_0x460b4d(0x214)](_0x5b11ac, _0x460b4d(0x344))['concat'](_0xc46259 / 0xa, _0x460b4d(0x30f))[_0x460b4d(0x214)](_0x383220, _0x460b4d(0xa3))[_0x460b4d(0x214)]([
        [
            -0x5,
            -0x2
        ],
        [
            0x1,
            -0x1
        ],
        [
            0x6,
            -0x3
        ],
        [
            -0x2,
            0x4
        ],
        [
            0x4,
            0x4
        ],
        [
            0x0,
            0x8
        ]
    ]['map'](_0x180b66 => _0x2d59ce(_0x180b66[0x0], _0x180b66[0x1], 0.8, 1.3, _0x460b4d(0x225)))['join'](''), _0x460b4d(0x8e));
    function _0x5cf864(_0x525ab4) {
        const _0x2b57f1 = _0x460b4d;
        const _0x1632a4 = {
            'wilt': 'fw',
            'wither': 'fd',
            'dead': 'fd'
        }[_0x525ab4] || 'fl';
        const _0xcd4f2e = {
            'wilt': _0x2b57f1(0x25b),
            'wither': _0x2b57f1(0x36c),
            'dead': _0x2b57f1(0x3b2)
        }[_0x525ab4] || '#4f8a2c';
        const _0x230f7c = {
            'seedling': 0.5,
            'young': 0.7,
            'grow': 0.85,
            'dead': 0.7,
            'wither': 0.85
        }[_0x525ab4] || 0x1;
        const _0x5dcc6e = _0x525ab4 === _0x2b57f1(0x284) ? [
            [
                -0xc,
                0x5a
            ],
            [
                0xc,
                0x58
            ]
        ] : _0x525ab4 === _0x2b57f1(0x2d2) ? [
            [
                -0x14,
                0x5a
            ],
            [
                0x0,
                0x4e
            ],
            [
                0x14,
                0x58
            ]
        ] : [
            [
                -0x1e,
                0x5c
            ],
            [
                0x1e,
                0x5a
            ],
            [
                -0x12,
                0x48
            ],
            [
                0x12,
                0x46
            ],
            [
                0x0,
                0x3c
            ]
        ];
        const _0x307803 = {
            'wilt': 0xc,
            'wither': 0x14,
            'dead': 0x1a
        }[_0x525ab4] || 0x0;
        let _0x37f784 = '';
        _0x5dcc6e[_0x2b57f1(0xc6)](([_0x23f18c, _0x558f73]) => {
            const _0x301c9e = _0x2b57f1;
            const _0xdc2214 = 0x36 + _0x23f18c, _0xd045b9 = Math[_0x301c9e(0x128)](0x66, _0x558f73 + _0x307803);
            _0x37f784 += _0x2d4576(_0x301c9e(0x355)[_0x301c9e(0x214)](0x36 + _0x23f18c * 0.4, '\x20')[_0x301c9e(0x214)](_0xd045b9 - 0x8, '\x20')[_0x301c9e(0x214)](_0xdc2214, '\x20')[_0x301c9e(0x214)](_0xd045b9), _0xcd4f2e, 1.8);
            [
                -0x91,
                -0x5a,
                -0x23
            ]['forEach'](_0x4fcc7c => {
                const _0x322cba = _0x301c9e;
                _0x37f784 += _0x322cba(0x16a)['concat'](_0xdc2214, '\x20')[_0x322cba(0x214)](_0xd045b9, _0x322cba(0x3d4))[_0x322cba(0x214)](_0x4fcc7c, _0x322cba(0x344))['concat'](_0x230f7c, _0x322cba(0x1ce))[_0x322cba(0x214)](_0x1632a4, _0x322cba(0x38f));
            });
        });
        const _0x5609ff = [
            [
                0x1e,
                0x5c
            ],
            [
                0x4e,
                0x5a
            ],
            [
                0x36,
                0x58
            ],
            [
                0x2a,
                0x64
            ],
            [
                0x44,
                0x65
            ]
        ];
        if (_0x525ab4 === _0x2b57f1(0x21d))
            _0x37f784 += _0x5609ff[_0x2b57f1(0x1fc)](0x0, 0x3)[_0x2b57f1(0x1d3)](_0x3c2338 => _0x2d59ce(_0x3c2338[0x0], _0x3c2338[0x1] - 0x6, 3.5, 4.5, _0x2b57f1(0x2ee)))[_0x2b57f1(0x362)]('');
        if (_0x525ab4 === _0x2b57f1(0x162))
            _0x37f784 += _0x5609ff[_0x2b57f1(0x1d3)](_0x8eff06 => _0x2d59ce(_0x8eff06[0x0], _0x8eff06[0x1] - 0x4, 4.5, 0x4, _0x2b57f1(0x230)) + _0x2d59ce(_0x8eff06[0x0], _0x8eff06[0x1], 3.5, 0x3, _0x2b57f1(0x386)))[_0x2b57f1(0x362)]('');
        if (_0x525ab4 === _0x2b57f1(0x19b))
            _0x37f784 += _0x5609ff['map'](_0x5421e4 => _0x95e018(_0x5421e4[0x0], _0x5421e4[0x1] - 0x4, '#fff', '#ffc21a', 0x5))[_0x2b57f1(0x362)]('');
        if (_0x525ab4 === _0x2b57f1(0x242))
            _0x37f784 += _0x5609ff['map'](_0x48db43 => _0x4b338d(_0x48db43[0x0], _0x48db43[0x1], 0x8))['join']('');
        if (_0x525ab4 === _0x2b57f1(0x408))
            _0x37f784 += _0x4b338d(0x20, 0x66, 0x6) + _0x4b338d(0x4a, 0x67, 0x6);
        if (_0x525ab4 === _0x2b57f1(0x402) || _0x525ab4 === _0x2b57f1(0xd7))
            _0x37f784 += _0x4b338d(0x22, 0x6a, 4.5, _0x2b57f1(0x1e1)) + _0x4b338d(0x4a, 0x6b, 0x4, '#6a2c1e');
        return _0x37f784;
    }
    function _0x352d54(_0x2f93fc) {
        const _0x476c84 = _0x460b4d;
        const _0x15c614 = {
            'wilt': 'fw',
            'wither': 'fd',
            'dead': 'fd'
        }[_0x2f93fc] || 'fl';
        const _0x13ce0e = {
            'wilt': 0x16,
            'wither': 0x22,
            'dead': 0x2e
        }[_0x2f93fc] || 0x0;
        const _0x5ef6ea = {
            'seedling': 0x56,
            'young': 0x4a,
            'grow': 0x3c,
            'tall': 0x2a,
            'dead': 0x3c
        }[_0x2f93fc] || 0x2c;
        const _0x487e8e = {
            'seedling': 0.45,
            'young': 0.65,
            'grow': 0.85,
            'dead': 0.8
        }[_0x2f93fc] || 0x1;
        let _0x88202 = _0x2d4576(_0x476c84(0x27b)[_0x476c84(0x214)]((0x6c + _0x5ef6ea) / 0x2, _0x476c84(0x29a))[_0x476c84(0x214)](_0x5ef6ea), _0x2f93fc === _0x476c84(0xd7) ? _0x476c84(0x3b2) : '#8fae4a', 0x9 * Math[_0x476c84(0x139)](0.6, _0x487e8e));
        const _0x687bc2 = _0x2f93fc === 'seedling' ? [
            -0x32,
            0x32
        ] : _0x2f93fc === _0x476c84(0xd7) ? [
            -0x41,
            0x46
        ] : [
            -0x48,
            -0x28,
            0x0,
            0x2a,
            0x4a
        ];
        _0x687bc2[_0x476c84(0xc6)](_0x14e843 => {
            const _0x539244 = _0x476c84;
            const _0x197260 = _0x14e843 + (_0x14e843 < 0x0 ? -_0x13ce0e : _0x13ce0e);
            _0x88202 += _0x539244(0xdc)[_0x539244(0x214)](_0x5ef6ea, _0x539244(0x3d4))['concat'](_0x197260, _0x539244(0x344))[_0x539244(0x214)](_0x487e8e, _0x539244(0x348))[_0x539244(0x214)](_0x15c614, _0x539244(0x38f))[_0x539244(0x214)](_0x2d4576(_0x539244(0x13f), '#d3e8a0', 0.8), _0x539244(0x120));
        });
        const _0x22494c = (_0x3374ae, _0x49dc51) => _0x2d4576(_0x476c84(0x40f)[_0x476c84(0x214)](_0x5ef6ea, _0x476c84(0x1bf)), _0x476c84(0x2ac), 0x3) + Array[_0x476c84(0x232)]({ 'length': _0x49dc51 }, (_0x2dd07, _0x441832) => '<path\x20transform=\x22translate('[_0x476c84(0x214)](0x42 + _0x441832 % 0x3 * 0x5, '\x20')['concat'](_0x5ef6ea + 0xe + Math['floor'](_0x441832 / 0x3) * 0x8, _0x476c84(0x3d4))['concat'](-0x14 + _0x441832 % 0x3 * 0x14, _0x476c84(0x374))[_0x476c84(0x214)](_0x3374ae, _0x476c84(0x3de)))[_0x476c84(0x362)]('');
        const _0x45b7a1 = _0x4e7af7 => _0x2d4576(_0x476c84(0x40f)[_0x476c84(0x214)](_0x5ef6ea, _0x476c84(0x136)), '#6f8f34', 0x3) + _0x476c84(0x194)[_0x476c84(0x214)](_0x5ef6ea + 0xc, 'q')[_0x476c84(0x214)](_0x4e7af7, '\x20')[_0x476c84(0x214)](_0x4e7af7, '\x200\x20')[_0x476c84(0x214)](_0x4e7af7 * 2.4, 'q')[_0x476c84(0x214)](-_0x4e7af7, '-')[_0x476c84(0x214)](_0x4e7af7 * 1.4, '\x200-')['concat'](_0x4e7af7 * 2.4, _0x476c84(0x12a));
        if (_0x2f93fc === _0x476c84(0x21d))
            _0x88202 += _0x45b7a1(0x5);
        if (_0x2f93fc === _0x476c84(0x162))
            _0x88202 += _0x45b7a1(0x9);
        if (_0x2f93fc === _0x476c84(0x19b))
            _0x88202 += _0x22494c('#8fbf3a', 0x6) + _0x2d59ce(0x44, _0x5ef6ea + 0x24, 0x5, 0x8, '#8e2f5c');
        if (_0x2f93fc === 'ripe')
            _0x88202 += _0x22494c(_0x476c84(0x154), 0x9);
        if (_0x2f93fc === _0x476c84(0x408))
            _0x88202 += _0x22494c('#c9a227', 0x6);
        if (_0x2f93fc === 'wither')
            _0x88202 += _0x22494c(_0x476c84(0x21c), 0x4);
        return _0x88202;
    }
    const _0x59e07e = (_0x1f795c, _0x19dfb0, _0x4b5230) => _0x460b4d(0x151)['concat'](_0x1f795c, _0x460b4d(0x130))['concat'](_0x19dfb0, _0x460b4d(0x35b))[_0x460b4d(0x214)](_0x4b5230, _0x460b4d(0xa0))[_0x460b4d(0x214)](_0x1f795c - 0x1, _0x460b4d(0x130))[_0x460b4d(0x214)](_0x19dfb0 - 0x1, _0x460b4d(0x3da));
    function _0x55d714(_0x40b12f) {
        const _0x345f8c = _0x460b4d;
        const _0xada42 = {
            'wilt': 'fw',
            'wither': 'fd',
            'dead': 'fd'
        }[_0x40b12f] || 'fl';
        const _0x26dd37 = {
            'seedling': 0x52,
            'young': 0x42,
            'grow': 0x32,
            'tall': 0x1e
        }[_0x40b12f] || 0x1e;
        let _0x1661d7 = _0x2d4576('M54\x20108V'[_0x345f8c(0x214)](_0x26dd37), '#7c5030', 0x4);
        const _0x50bf2f = [
            [
                0x60,
                0x1e
            ],
            [
                0x50,
                0x1c
            ],
            [
                0x40,
                0x18
            ],
            [
                0x32,
                0x13
            ],
            [
                0x26,
                0xd
            ]
        ][_0x345f8c(0x39c)](_0x5b4080 => _0x5b4080[0x0] >= _0x26dd37);
        const _0x5837c3 = (_0x59bdc4, _0x2bd88a, _0x2f687b) => _0x345f8c(0x16a)[_0x345f8c(0x214)](_0x59bdc4, '\x20')[_0x345f8c(0x214)](_0x2bd88a, _0x345f8c(0x3d4))[_0x345f8c(0x214)](_0x2f687b, _0x345f8c(0x2de))[_0x345f8c(0x214)](_0xada42, _0x345f8c(0x1f8));
        _0x50bf2f[_0x345f8c(0xc6)](([_0x47f2d2, _0x2007fb], _0x375d29) => {
            const _0x16e043 = _0x345f8c;
            _0x1661d7 += _0x2d4576(_0x16e043(0x40f)[_0x16e043(0x214)](_0x47f2d2 - 0x6, 'Q')[_0x16e043(0x214)](0x36 - _0x2007fb / 0x2, '\x20')[_0x16e043(0x214)](_0x47f2d2 - 0x9, '\x20')[_0x16e043(0x214)](0x36 - _0x2007fb, '\x20')[_0x16e043(0x214)](_0x47f2d2, 'M54\x20')[_0x16e043(0x214)](_0x47f2d2 - 0x6, 'Q')[_0x16e043(0x214)](0x36 + _0x2007fb / 0x2, '\x20')[_0x16e043(0x214)](_0x47f2d2 - 0x9, '\x20')[_0x16e043(0x214)](0x36 + _0x2007fb, '\x20')[_0x16e043(0x214)](_0x47f2d2), _0x16e043(0x263), 1.6);
            if (_0x40b12f === _0x16e043(0xd7))
                return;
            [
                0.3,
                0.65,
                0x1
            ]['forEach'](_0x102d71 => {
                if (_0x40b12f === 'wither' && _0x102d71 === 0.65)
                    return;
                _0x1661d7 += _0x5837c3(0x36 - _0x2007fb * _0x102d71, _0x47f2d2 - 0x7 + _0x102d71 * 0x6, 0x96) + _0x5837c3(0x36 + _0x2007fb * _0x102d71, _0x47f2d2 - 0x7 + _0x102d71 * 0x6, 0x1e) + _0x5837c3(0x36 - _0x2007fb * _0x102d71, _0x47f2d2 - 0x8 + _0x102d71 * 0x6, 0xd7) + _0x5837c3(0x36 + _0x2007fb * _0x102d71, _0x47f2d2 - 0x8 + _0x102d71 * 0x6, -0x23);
            });
        });
        if (_0x40b12f === _0x345f8c(0x284))
            return _0x1661d7 + _0x5837c3(0x36, _0x26dd37, -0x96) + _0x5837c3(0x36, _0x26dd37, -0x1e);
        const _0x150960 = [
            [
                0x26,
                0x5a
            ],
            [
                0x46,
                0x5a
            ],
            [
                0x28,
                0x4a
            ],
            [
                0x44,
                0x4a
            ],
            [
                0x2e,
                0x3c
            ],
            [
                0x3e,
                0x3c
            ]
        ];
        const _0x623782 = _0x4b19f0 => _0x150960['map'](([_0x4fe382, _0xcf8d6]) => [
            [
                -0x4,
                0x0
            ],
            [
                0x1,
                0x2
            ],
            [
                0x5,
                -0x1
            ]
        ]['map'](([_0x393e02, _0x27e1a5]) => _0x4b19f0(_0x4fe382 + _0x393e02, _0xcf8d6 + _0x27e1a5))[_0x345f8c(0x362)](''))['join']('');
        if (_0x40b12f === _0x345f8c(0x21d))
            _0x1661d7 += _0x623782((_0x22a10b, _0x562880) => _0x2d59ce(_0x22a10b, _0x562880, 1.6, 2.6, _0x345f8c(0x36d)));
        if (_0x40b12f === _0x345f8c(0x162))
            _0x1661d7 += _0x623782((_0x48644b, _0x2dfa90) => _0x2d59ce(_0x48644b, _0x2dfa90, 2.4, 3.4, _0x345f8c(0x230)));
        if (_0x40b12f === _0x345f8c(0x19b))
            _0x1661d7 += _0x623782((_0xa406df, _0x3e9806) => _0x95e018(_0xa406df, _0x3e9806, '#fff', _0x345f8c(0x324), 2.6));
        if (_0x40b12f === 'ripe')
            _0x1661d7 += _0x623782((_0x402b04, _0x5758c0) => _0x59e07e(_0x402b04, _0x5758c0, _0x345f8c(0x2bf)));
        if (_0x40b12f === 'wilt')
            _0x1661d7 += _0x623782((_0x948ef5, _0x23c9a6) => _0x59e07e(_0x948ef5, _0x23c9a6, _0x345f8c(0x2ea)));
        if (_0x40b12f === _0x345f8c(0x402) || _0x40b12f === 'dead')
            _0x1661d7 += [
                [
                    0x24,
                    0x6c
                ],
                [
                    0x2c,
                    0x6a
                ],
                [
                    0x46,
                    0x6c
                ]
            ][_0x345f8c(0x1d3)](_0x4afa4a => _0x59e07e(_0x4afa4a[0x0], _0x4afa4a[0x1], _0x345f8c(0x32e)))['join']('');
        return _0x1661d7;
    }
    function _0x1ef8f2(_0x41af2b) {
        const _0x2a3333 = _0x460b4d;
        if (_0x41af2b === _0x2a3333(0x284))
            return _0x2d4576(_0x2a3333(0x407), 'url(#fbark)', 0x3) + _0x17830c(0x36, 0x5a, -0.6, '#5aad3a', 0xf) + _0x17830c(0x37, 0x54, 0.6, _0x2a3333(0x3ae), -0x1e);
        const _0x17f61a = _0x2a3333(0x2d8);
        const _0x1d0f8e = _0x2d4576('M54\x2074Q40\x2068\x2028\x2056M56\x2070Q70\x2064\x2082\x2054M55\x2066Q50\x2050\x2056\x2034M40\x2065L28\x2070M70\x2062L84\x2068', 'url(#fbark)', 3.5);
        if (_0x41af2b === 'young')
            return _0x2d4576(_0x2a3333(0x357), _0x2a3333(0x144), 3.5) + [
                [
                    0x28,
                    0x4c
                ],
                [
                    0x44,
                    0x42
                ],
                [
                    0x36,
                    0x40
                ]
            ][_0x2a3333(0x1d3)](([_0x1fc689, _0x57b7a8]) => _0x21c3cb(_0x1fc689, _0x57b7a8, 0x9, 'fl', 0x8))[_0x2a3333(0x362)]('');
        if (_0x41af2b === _0x2a3333(0xd7))
            return _0x17f61a + _0x1d0f8e;
        const _0xbc4d20 = [
            [
                0x20,
                0x38,
                0x11
            ],
            [
                0x4e,
                0x36,
                0x11
            ],
            [
                0x36,
                0x24,
                0x16
            ],
            [
                0x38,
                0x3a,
                0x13
            ],
            [
                0x26,
                0x26,
                0xe
            ],
            [
                0x4a,
                0x24,
                0xe
            ]
        ];
        const _0x358c83 = (_0x4804ee, _0x236f12, _0x1fe8a3) => _0xbc4d20[_0x2a3333(0x1d3)](([_0x49b1ad, _0x4ad654, _0x5655e0], _0x210975) => Array[_0x2a3333(0x232)]({ 'length': _0x1fe8a3 }, (_0x934945, _0x22d690) => {
            const _0x37419d = _0x2a3333;
            const _0x1720ed = _0x5655e0 * Math[_0x37419d(0x107)]((_0x22d690 + 0.5) / _0x1fe8a3), _0xc64e69 = _0x22d690 * 2.39996 + _0x210975;
            return _0x95e018(+(_0x49b1ad + _0x1720ed * Math[_0x37419d(0x333)](_0xc64e69))['toFixed'](0x1), +(_0x4ad654 + _0x1720ed * Math['sin'](_0xc64e69) * 0.85)['toFixed'](0x1), _0x236f12[(_0x22d690 + _0x210975) % _0x236f12[_0x37419d(0x26a)]], _0x37419d(0x278), _0x4804ee);
        })[_0x2a3333(0x362)](''))[_0x2a3333(0x362)]('');
        const _0x41cd59 = _0xff51d1 => _0xbc4d20[_0x2a3333(0x1d3)](_0x688243 => _0x2a3333(0x151)[_0x2a3333(0x214)](_0x688243[0x0], _0x2a3333(0x130))[_0x2a3333(0x214)](_0x688243[0x1], _0x2a3333(0x1de))[_0x2a3333(0x214)](_0x688243[0x2] * 0.85, _0x2a3333(0x3ee))[_0x2a3333(0x214)](_0xff51d1, _0x2a3333(0xa3)))[_0x2a3333(0x362)]('');
        const _0x39d624 = (_0x30bc74, _0x471170) => _0xbc4d20[_0x2a3333(0x1d3)](_0x1412ad => _0x21c3cb(_0x1412ad[0x0], _0x1412ad[0x1], _0x1412ad[0x2], _0x30bc74, _0x471170))[_0x2a3333(0x362)]('');
        const _0x308b6f = {
            'grow': 0.65,
            'tall': 0.9
        }[_0x41af2b] || 0x1;
        const _0x1ae086 = {
            'grow': _0x41cd59(_0x2a3333(0xab)) + _0x39d624('fl', 0xe),
            'tall': _0x41cd59(_0x2a3333(0xab)) + _0x39d624('fl', 0x12),
            'bud': _0x41cd59(_0x2a3333(0x312)) + _0x39d624('fl', 0x9) + _0x358c83(1.4, ['#e8608f'], 0x6),
            'budbig': _0x41cd59(_0x2a3333(0x126)) + _0x358c83(2.2, [
                _0x2a3333(0x1a0),
                _0x2a3333(0x3ed)
            ], 0x8),
            'bloom': _0x41cd59(_0x2a3333(0x174)) + _0x358c83(0x3, [
                _0x2a3333(0x29e),
                _0x2a3333(0x10b)
            ], 0x9),
            'ripe': _0x41cd59('#ff9fc0') + _0x358c83(3.8, [
                _0x2a3333(0x3e1),
                _0x2a3333(0x315),
                _0x2a3333(0x13e)
            ], 0xb),
            'wilt': _0x41cd59(_0x2a3333(0x1e4)) + _0x358c83(2.6, [
                _0x2a3333(0x2fe),
                _0x2a3333(0x1ed)
            ], 0x6),
            'wither': _0x39d624('fd', 0x7) + _0x358c83(1.8, ['#a8826a'], 0x3)
        }[_0x41af2b] || '';
        const _0x948065 = [
            'ripe',
            _0x2a3333(0x408),
            _0x2a3333(0x402)
        ]['includes'](_0x41af2b) ? [
            [
                0x1a,
                0x6c
            ],
            [
                0x24,
                0x6f
            ],
            [
                0x46,
                0x6e
            ],
            [
                0x54,
                0x6b
            ],
            [
                0x3e,
                0x70
            ]
        ][_0x2a3333(0x1d3)](_0x14eacb => _0x2d59ce(_0x14eacb[0x0], _0x14eacb[0x1], 0x3, 1.6, _0x41af2b === _0x2a3333(0x242) ? _0x2a3333(0x10b) : _0x2a3333(0x2bb)))[_0x2a3333(0x362)]('') : '';
        return _0x17f61a + _0x2a3333(0x18b)[_0x2a3333(0x214)](_0x308b6f, _0x2a3333(0x291))[_0x2a3333(0x214)](_0x1d0f8e)[_0x2a3333(0x214)](_0x1ae086, '</g>')[_0x2a3333(0x214)](_0x948065);
    }
    function _0x5d6650(_0x5bb20b, _0x48537b) {
        const _0x1e86c3 = _0x460b4d;
        const _0x38e4f2 = (_0x48d4be, _0x2032d4) => _0x5bb20b === _0x1e86c3(0x182) ? _0x2d59ce(_0x48d4be, _0x2032d4, 0x9, 0x13, '#f2b50c') + [
            -0x9,
            -0x3,
            0x3,
            0x9
        ][_0x1e86c3(0x1d3)](_0x50aee7 => _0x2d4576('M'['concat'](_0x48d4be - 0x6, '\x20')['concat'](_0x2032d4 + _0x50aee7, 'H')[_0x1e86c3(0x214)](_0x48d4be + 0x6), _0x1e86c3(0x225), 0x2))[_0x1e86c3(0x362)]('') + '<path\x20d=\x22M'[_0x1e86c3(0x214)](_0x48d4be, '\x20')[_0x1e86c3(0x214)](_0x2032d4 + 0x16, _0x1e86c3(0x323)) : _0x5bb20b === _0x1e86c3(0x23b) ? _0x4b338d(_0x48d4be, _0x2032d4, 0xc) : _0x5bb20b === 'banana' ? [
            -0x18,
            -0x8,
            0x8,
            0x18
        ][_0x1e86c3(0x1d3)](_0x5bb3fc => _0x1e86c3(0x16a)[_0x1e86c3(0x214)](_0x48d4be, '\x20')[_0x1e86c3(0x214)](_0x2032d4 - 0xe, _0x1e86c3(0x3d4))[_0x1e86c3(0x214)](_0x5bb3fc, _0x1e86c3(0x21e)))[_0x1e86c3(0x362)]('') : _0x5bb20b === _0x1e86c3(0xf7) ? [
            [
                -0x8,
                0x6
            ],
            [
                0x0,
                0x0
            ],
            [
                0x8,
                0x6
            ],
            [
                -0x4,
                0xc
            ],
            [
                0x5,
                0xd
            ],
            [
                0x0,
                -0x9
            ]
        ][_0x1e86c3(0x1d3)](_0x1b41ff => _0x59e07e(_0x48d4be + _0x1b41ff[0x0], _0x2032d4 + _0x1b41ff[0x1] + 0x4, _0x1e86c3(0x2bf)) + _0x59e07e(_0x48d4be + _0x1b41ff[0x0] + 0x3, _0x2032d4 + _0x1b41ff[0x1] + 0x8, _0x1e86c3(0x2bf)))[_0x1e86c3(0x362)]('') : _0x5bb20b === _0x1e86c3(0x2ba) ? [
            [
                -0x9,
                0x6
            ],
            [
                0x0,
                -0x6
            ],
            [
                0x9,
                0x5
            ],
            [
                -0x2,
                0xa
            ],
            [
                0x6,
                0x10
            ]
        ]['map'](_0x42e76e => _0x95e018(_0x48d4be + _0x42e76e[0x0], _0x2032d4 + _0x42e76e[0x1], _0x1e86c3(0x315), '#d6457a', 0x6))[_0x1e86c3(0x362)]('') : _0x5bb20b === 'apple' ? _0x5bcb3d(_0x48d4be, _0x2032d4, 0xd) : _0x5bb20b === 'tomato' ? _0x167556(_0x48d4be, _0x2032d4, 0xd) : _0x5bb20b === _0x1e86c3(0x298) ? [
            -0xd,
            -0x7,
            0x7,
            0xd
        ][_0x1e86c3(0x1d3)](_0x1fe54c => _0x2d4576('M'[_0x1e86c3(0x214)](_0x48d4be, _0x1e86c3(0xc8))[_0x1e86c3(0x214)](_0x48d4be + _0x1fe54c * 0.3, '\x20')['concat'](_0x2032d4 - 0x12, '\x20')[_0x1e86c3(0x214)](_0x48d4be + _0x1fe54c, '\x20')['concat'](_0x2032d4 - 0x2), '#b7922a', 1.6) + [
            0x0,
            0x1,
            0x2,
            0x3,
            0x4
        ][_0x1e86c3(0x1d3)](_0xf67ccd => _0x2d59ce(_0x48d4be + _0x1fe54c + (_0xf67ccd % 0x2 ? 0x2 : -0x2), _0x2032d4 - 0x4 + _0xf67ccd * 0x4, 2.2, 0x4, _0x1e86c3(0x318), _0xf67ccd % 0x2 ? -0x12 : 0x12))[_0x1e86c3(0x362)](''))['join']('') : _0x3ba9a6(_0x48d4be, _0x2032d4, 0.65);
        let _0x278b31 = _0x48537b === 'harvest' ? _0x38e4f2(0x20, 0x4c) + _0x38e4f2(0x4c, 0x4c) + _0x38e4f2(0x36, 0x40) : _0x38e4f2(0x36, 0x48);
        _0x278b31 += _0x1e86c3(0x282);
        if (_0x48537b === _0x1e86c3(0x3cd))
            _0x278b31 += [
                [
                    0x10,
                    0x28
                ],
                [
                    0x5c,
                    0x22
                ],
                [
                    0x3a,
                    0x16
                ]
            ][_0x1e86c3(0x1d3)](_0x314bf2 => _0x1e86c3(0x25c)['concat'](_0x314bf2[0x0], '\x20')['concat'](_0x314bf2[0x1] - 0x7, 'l2\x205\x205\x202-5\x202-2\x205-2-5-5-2\x205-2Z\x22\x20fill=\x22#fff3a0\x22/>'))[_0x1e86c3(0x362)]('');
        return _0x278b31;
    }
    function _0x50c95b(_0x3119a8, _0x28b1a6) {
        const _0x2de7c8 = _0x460b4d;
        if (_0x28b1a6 === _0x2de7c8(0x3cd) || _0x28b1a6 === _0x2de7c8(0x2a4))
            return _0x5d6650(_0x3119a8, _0x28b1a6);
        const _0x4436a9 = {
            'rice': _0x2de7c8(0xeb),
            'tomato': '#e8cf8a',
            'apple': _0x2de7c8(0x198),
            'corn': '#f2bd1d',
            'strawberry': '#c9903a',
            'banana': '#3f2a18',
            'coffee': '#c8a47a',
            'sakura': _0x2de7c8(0x313)
        }[_0x3119a8] || _0x2de7c8(0x3b5);
        if (_0x28b1a6 === _0x2de7c8(0xc3))
            return _0x16657d() + _0x2d59ce(0x36, 0x64, 0x8, 0x6, _0x4436a9) + _0x2d59ce(0x33, 0x62, 2.5, 0x2, _0x2de7c8(0x2c5));
        if (_0x28b1a6 === 'crack')
            return _0x16657d() + _0x2d59ce(0x36, 0x65, 0x9, 0x6, _0x4436a9) + _0x2d4576(_0x2de7c8(0x3fb), _0x2de7c8(0xba), 0x4);
        if (_0x28b1a6 === _0x2de7c8(0x339) && _0x3119a8 === _0x2de7c8(0x298))
            return _0x16657d() + [
                _0x2de7c8(0x41a),
                'M54\x20107Q55\x2092\x2056\x2082',
                _0x2de7c8(0x30c)
            ][_0x2de7c8(0x1d3)](_0x3276ce => _0x2d4576(_0x3276ce, _0x2de7c8(0x3ae), 0x3))[_0x2de7c8(0x362)]('');
        if (_0x28b1a6 === _0x2de7c8(0x339))
            return _0x16657d() + _0x2d4576(_0x2de7c8(0x11f), _0x2de7c8(0x3f1), 4.5) + _0x17830c(0x36, 0x5b, -0.65, '#5aad3a', 0xa) + _0x17830c(0x36, 0x5b, 0.65, _0x2de7c8(0x3ae), -0xa);
        if (_0x28b1a6 === _0x2de7c8(0x1c9)) {
            const _0x3cf874 = _0x3119a8 === 'apple' ? '<path\x20d=\x22M44\x20107L47\x2094L52\x2098L57\x2092L64\x20107Z\x22\x20fill=\x22#8a5a33\x22/>' : _0x3119a8 === _0x2de7c8(0x298) ? [
                0x28,
                0x30,
                0x38,
                0x40
            ][_0x2de7c8(0x1d3)](_0x7311cf => _0x2d4576('M'[_0x2de7c8(0x214)](_0x7311cf, '\x20107l-1-10'), _0x2de7c8(0x3b8), 0x4))[_0x2de7c8(0x362)]('') : _0x2d4576('M52\x20106L50\x2092L74\x20104', _0x2de7c8(0x237), 4.5) + '<circle\x20cx=\x2277\x22\x20cy=\x22105\x22\x20r=\x226\x22\x20fill=\x22#4a3520\x22/>';
            return _0x16657d() + _0x3cf874 + _0x17830c(0x24, 0x6b, 0.6, _0x2de7c8(0x28c)) + _0x17830c(0x50, 0x6c, -0.5, _0x2de7c8(0x39a));
        }
        const _0x544762 = {
            'rice': _0x5cdf34,
            'tomato': _0x2f2444,
            'apple': _0x3444df,
            'corn': _0x5a9e4e,
            'strawberry': _0x5cf864,
            'banana': _0x352d54,
            'coffee': _0x55d714,
            'sakura': _0x1ef8f2
        }[_0x3119a8] || _0x449179;
        return _0x16657d() + _0x544762(_0x28b1a6);
    }
    function _0x95ed96(_0x1abdc2, _0x3be531, _0x117798) {
        const _0x53fd65 = _0x460b4d;
        return '<g\x20transform=\x22translate('['concat'](_0x1abdc2, '\x2045)\x22><path\x20d=\x22M-2-7L-4\x200M2-7L4\x200\x22\x20stroke=\x22#3b3f5c\x22\x20stroke-width=\x222.4\x22\x20stroke-linecap=\x22round\x22/><rect\x20x=\x22-4\x22\x20y=\x22-16\x22\x20width=\x228\x22\x20height=\x2210\x22\x20rx=\x223\x22\x20fill=\x22')[_0x53fd65(0x214)](_0x3be531, '\x22/><circle\x20cy=\x22-19\x22\x20r=\x223.5\x22\x20fill=\x22#f1c29b\x22/><path\x20d=\x22M-7-20L0-26L7-20Z\x22\x20fill=\x22#e8cf86\x22\x20stroke=\x22#a8873c\x22\x20stroke-width=\x220.6\x22/>')[_0x53fd65(0x214)](_0x117798, '</g>');
    }
    const _0x2dc9ff = (_0x357613, _0x419eb1) => _0x460b4d(0x209)[_0x460b4d(0x214)](_0x357613 * 0x2, _0x460b4d(0x255))['concat'](_0x419eb1, _0x460b4d(0x120));
    function _0x1c0860(_0x415e56, _0x4c7353) {
        const _0x4d26c2 = _0x460b4d;
        const _0x549c7c = _0x415e56 || '';
        const _0x4c9942 = 0x80;
        const _0x574287 = _0x497789 => '<path\x20d=\x22'[_0x4d26c2(0x214)](_0x497789, '\x22\x20stroke=\x22#f1c29b\x22\x20stroke-width=\x222\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22/>');
        if (_0x549c7c['includes'](_0x4d26c2(0x364))) {
            return _0x2dc9ff(0x87, _0x95ed96(_0x4c9942, _0x4d26c2(0x8c), '<g\x20class=\x22farm-hoe\x22>'[_0x4d26c2(0x214)](_0x574287('M2-13L8-11'), _0x4d26c2(0x2a6))) + [
                0x0,
                0x1,
                0x2
            ][_0x4d26c2(0x1d3)](_0xe9396c => _0x4d26c2(0x3be)['concat'](_0xe9396c * 0.3, _0x4d26c2(0x246))[_0x4d26c2(0x214)](_0x4c9942 + 0xc + _0xe9396c * 0x3, _0x4d26c2(0x2c0)))[_0x4d26c2(0x362)](''));
        }
        if (_0x549c7c[_0x4d26c2(0x166)](_0x4d26c2(0x27f))) {
            const _0x54165d = _0x4c9942 > 0x3c ? _0x4c9942 - 0x24 : _0x4c9942 + 0x24;
            return _0x2dc9ff(0x75, _0x95ed96(_0x4c9942, '#2f9e8f', ''[_0x4d26c2(0x214)](_0x574287(_0x4d26c2(0x2f6)), '<path\x20d=\x22M7-14h7v7H7ZM14-11l6-3\x22\x20fill=\x22#5b8def\x22\x20stroke=\x22#2f5fb3\x22\x20stroke-width=\x221.2\x22/>')) + [
                0x0,
                0x1,
                0x2
            ]['map'](_0x440c8c => _0x4d26c2(0x1db)[_0x4d26c2(0x214)](_0x440c8c * 0.25, _0x4d26c2(0x246))[_0x4d26c2(0x214)](_0x4c9942 + 0x14 + _0x440c8c * 0x2, _0x4d26c2(0x130))[_0x4d26c2(0x214)](0x20 + _0x440c8c, _0x4d26c2(0x10f)))[_0x4d26c2(0x362)]('') + _0x95ed96(_0x54165d, _0x4d26c2(0x250), ''[_0x4d26c2(0x214)](_0x574287(_0x4d26c2(0x17c)), _0x4d26c2(0x1da))) + [
                0x0,
                0x1,
                0x2,
                0x3
            ][_0x4d26c2(0x1d3)](_0x4f2c35 => _0x4d26c2(0x1db)[_0x4d26c2(0x214)](_0x4f2c35 * 0.2, 's\x22\x20cx=\x22')[_0x4d26c2(0x214)](_0x54165d + 0x9 + _0x4f2c35 * 0x2, '\x22\x20cy=\x22')[_0x4d26c2(0x214)](0x1f + _0x4f2c35 % 0x2 * 0x2, _0x4d26c2(0x23a)))['join'](''));
        }
        if (_0x549c7c[_0x4d26c2(0x166)](_0x4d26c2(0x343))) {
            const _0x2037d2 = _0x4dc391 => _0x4d26c2(0x1f1)['concat'](_0x4dc391, _0x4d26c2(0x32a));
            return _0x2dc9ff(0x71, '<g\x20class=\x22farm-truck\x22><rect\x20x=\x22112\x22\x20y=\x2228\x22\x20width=\x2226\x22\x20height=\x2213\x22\x20rx=\x221\x22\x20fill=\x22#c0392b\x22/><path\x20d=\x22M116\x2028q3-7\x207\x200q3-7\x208\x200Z\x22\x20fill=\x22#d2ad6b\x22/><path\x20d=\x22M138\x2031h8l5\x206v4h-13Z\x22\x20fill=\x22#2f6fdd\x22/><path\x20d=\x22M140\x2033h5l3\x204h-8Z\x22\x20fill=\x22#cfeafd\x22/><circle\x20cx=\x22119\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/><circle\x20cx=\x22144\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/></g>' + _0x2037d2(0x60) + _0x2037d2(0x68) + _0x95ed96(0x52, '#7b5ac2', '<g\x20class=\x22farm-hoe\x22>'[_0x4d26c2(0x214)](_0x574287('M2-13L8-14'), '<path\x20d=\x22M5-14q-1-6\x205-6t5\x206Z\x22\x20fill=\x22#d2ad6b\x22/></g>')));
        }
        if (_0x549c7c[_0x4d26c2(0x166)](_0x4d26c2(0x395))) {
            return _0x2dc9ff(_0x4c9942, _0x95ed96(_0x4c9942, _0x4d26c2(0x287), '')) + _0x4d26c2(0x145)[_0x4d26c2(0x214)](_0x4c9942 - 0x11, _0x4d26c2(0x152));
        }
        return '';
    }
    function _0x52e739(_0x20b816, _0x2ca1b5) {
        const _0x5ee43a = _0x460b4d;
        const _0x73ea0a = _0x2ca1b5 === _0x5ee43a(0x3cd);
        const _0x5f065a = (_0x56bafb, _0x2bcf49, _0x58b214) => _0x5ee43a(0x1d9)[_0x5ee43a(0x214)](_0x58b214, _0x5ee43a(0x427))[_0x5ee43a(0x214)](_0x95ed96(_0x56bafb, _0x2bcf49, _0x5ee43a(0x8f)), '</g>');
        const _0x22c40a = _0x2ef14f => _0x5ee43a(0x209)['concat'](_0x2ef14f, _0x5ee43a(0xbc))[_0x5ee43a(0x214)](_0x5d6650(_0x20b816, _0x73ea0a ? 'harvest' : _0x5ee43a(0x2a4)), _0x5ee43a(0x120));
        const _0x119b03 = _0x73ea0a ? _0x22c40a(0x69) + _0x22c40a(0x75) + _0x22c40a(0x81) : _0x22c40a(0x75);
        const _0x206da2 = '<g\x20class=\x22farm-truck\x22>'[_0x5ee43a(0x214)](_0x119b03, '<rect\x20x=\x2298\x22\x20y=\x2232\x22\x20width=\x2238\x22\x20height=\x229\x22\x20rx=\x221\x22\x20fill=\x22#c0392b\x22/><path\x20d=\x22M98\x2029h-9l-7\x207v5h16Z\x22\x20fill=\x22#2f6fdd\x22/><path\x20d=\x22M96\x2031h-6l-4\x205h10Z\x22\x20fill=\x22#cfeafd\x22/><circle\x20cx=\x2290\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/><circle\x20cx=\x22127\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/></g>');
        return _0x206da2 + _0x5f065a(0x8f, '#7b5ac2', 0x0) + (_0x73ea0a ? _0x5f065a(0x4a, _0x5ee43a(0x250), 0.3) : '');
    }
    function _0x55efbc(_0x447b49, _0x968f4b, _0x31aee4, _0x584be1, _0x300515) {
        const _0x3fb225 = _0x460b4d;
        const _0x40bc59 = parseInt(_0x1bb1a6(new Date())[_0x3fb225(0x1e7)], 0xa);
        const _0x1f2cec = _0x40bc59 >= 0x12 || _0x40bc59 < 0x6, _0x5e0c06 = _0x40bc59 >= 0x10 && _0x40bc59 < 0x12;
        const _0xff03c3 = _0x1f2cec ? _0x3fb225(0x1e9) : _0x5e0c06 ? _0x3fb225(0x19c) : _0x3fb225(0xe7);
        const _0x3f6293 = _0x1f2cec ? _0x3fb225(0x189)[_0x3fb225(0x214)](_0xff03c3, _0x3fb225(0xa3)) + [
            [
                0xe,
                0x6
            ],
            [
                0x34,
                0xb
            ],
            [
                0x58,
                0x5
            ],
            [
                0x74,
                0xa
            ]
        ]['map']((_0x5de656, _0xc5986d) => _0x3fb225(0x157)['concat'](_0xc5986d * 0.3, _0x3fb225(0x246))[_0x3fb225(0x214)](_0x5de656[0x0], _0x3fb225(0x130))['concat'](_0x5de656[0x1], '\x22\x20r=\x220.8\x22\x20fill=\x22#fff\x22/>'))[_0x3fb225(0x362)]('') : '<circle\x20cx=\x22141\x22\x20cy=\x228\x22\x20r=\x224\x22\x20fill=\x22'[_0x3fb225(0x214)](_0x5e0c06 ? '#ff9b4a' : '#ffd43b', _0x3fb225(0x353));
        const _0x5b906a = _0x968f4b === 'harvest' || _0x968f4b === _0x3fb225(0x2a4);
        const _0x42b07f = _0x429131[_0x3fb225(0x288)] === _0x3fb225(0x220);
        const _0xf5517b = _0x5b906a ? [
            0x12,
            0x34,
            0x56
        ] : [
            0xe,
            0x28,
            0x42,
            0x5c
        ];
        const _0x3abd5e = () => _0x968f4b || _0x3fb225(0xc3);
        const _0x3723af = _0xf5517b[_0x3fb225(0x1d3)]((_0x33bbe9, _0x149760) => {
            const _0xa8c797 = _0x3fb225;
            const _0xcd07ae = _0x3abd5e(_0x149760);
            if (!_0xcd07ae)
                return _0xa8c797(0x302)['concat'](_0x33bbe9, '\x22\x20cy=\x2243\x22\x20rx=\x223\x22\x20ry=\x221\x22\x20fill=\x22#5c7f30\x22/>');
            const _0x42715a = [
                _0xa8c797(0xc3),
                _0xa8c797(0xed)
            ]['includes'](_0xcd07ae) ? 1.6 : [
                _0xa8c797(0x408),
                _0xa8c797(0x402),
                _0xa8c797(0xd7),
                _0xa8c797(0x1c9)
            ][_0xa8c797(0x166)](_0xcd07ae) ? 1.2 : _0x447b49 === _0xa8c797(0x298) && !_0x5b906a ? 1.05 : 0x1;
            const _0xb01536 = 0.75 * (_0x5b906a ? 0.6 : 0.45) * _0x42715a * (_0x149760 % 0x2 ? 0.93 : 0x1);
            const _0x34e3b0 = _0xcd07ae !== _0xa8c797(0xc3) && _0x1decac['includes'](_0xcd07ae) ? _0xa8c797(0x421) : '';
            const _0x2ff6da = _0x42b07f && ![
                _0xa8c797(0xc3),
                _0xa8c797(0xed),
                _0xa8c797(0x1c9)
            ][_0xa8c797(0x166)](_0xcd07ae) && !_0x5b906a;
            return '<g\x20class=\x22farm-plant\x22\x20data-x=\x22'['concat'](_0x33bbe9, _0xa8c797(0x8a))['concat'](_0x33bbe9, 'px\x2043px\x22><g\x20transform=\x22translate(')[_0xa8c797(0x214)](_0x33bbe9, _0xa8c797(0x190))[_0xa8c797(0x214)](_0xb01536, _0xa8c797(0x1e6))[_0xa8c797(0x214)](_0x2ff6da ? 'farm-wind' : '', _0xa8c797(0x2b1))[_0xa8c797(0x214)](_0x149760 * 0.25, _0xa8c797(0x2c3))[_0xa8c797(0x214)](_0x34e3b0, _0xa8c797(0x34d))[_0xa8c797(0x214)](_0x149760 * 0.6, _0xa8c797(0x427))['concat'](_0x50c95b(_0x447b49, _0xcd07ae), _0xa8c797(0x404));
        })[_0x3fb225(0x362)]('');
        const _0x19b513 = [
            0x4,
            0x18,
            0x2d,
            0x42,
            0x58,
            0x6e,
            0x83,
            0x96
        ][_0x3fb225(0x1d3)](_0x84c42a => _0x3fb225(0x16a)[_0x3fb225(0x214)](_0x84c42a, _0x3fb225(0xa9)))['join']('');
        let _0x86226b = '';
        if ([
                _0x3fb225(0x408),
                _0x3fb225(0x402),
                _0x3fb225(0xd7),
                _0x3fb225(0x1c9)
            ][_0x3fb225(0x166)](_0x968f4b)) {
            _0x86226b = [
                0x20,
                0x58,
                0x82
            ][_0x3fb225(0x1d3)]((_0x149579, _0x37c422) => '<ellipse\x20class=\x22farm-fall\x22\x20style=\x22animation-delay:-'[_0x3fb225(0x214)](_0x37c422 * 1.1, _0x3fb225(0x246))[_0x3fb225(0x214)](_0x149579, '\x22\x20cy=\x228\x22\x20rx=\x222.5\x22\x20ry=\x221.5\x22\x20fill=\x22#a58b3a\x22/>'))[_0x3fb225(0x362)]('');
        }
        if (_0x968f4b === _0x3fb225(0x242) || _0x968f4b === _0x3fb225(0x3cd)) {
            _0x86226b += [
                [
                    0x16,
                    0x9
                ],
                [
                    0x42,
                    0x5
                ],
                [
                    0x6c,
                    0xc
                ]
            ][_0x3fb225(0x1d3)]((_0x78d2d9, _0x4c21ca) => _0x3fb225(0xc4)[_0x3fb225(0x214)](_0x4c21ca * 0.4, 's\x22\x20d=\x22M')[_0x3fb225(0x214)](_0x78d2d9[0x0], '\x20')[_0x3fb225(0x214)](_0x78d2d9[0x1] - 0x3, _0x3fb225(0x165)))[_0x3fb225(0x362)]('');
        }
        if (_0x42b07f && !_0x1f2cec) {
            _0x86226b += [
                [
                    0x0,
                    0x9
                ],
                [
                    -0x9,
                    0xd
                ]
            ][_0x3fb225(0x1d3)]((_0x2ebc0b, _0x8dad65) => '<g\x20class=\x22farm-bird\x22\x20style=\x22animation-delay:'[_0x3fb225(0x214)](_0x8dad65 * 0.3, 's\x22><path\x20class=\x22farm-flap\x22\x20d=\x22M')['concat'](_0x2ebc0b[0x0] - 0x4, '\x20')['concat'](_0x2ebc0b[0x1] - 0x2, _0x3fb225(0x34b)))[_0x3fb225(0x362)]('');
        }
        const _0x247d6b = _0x300515 || '';
        const _0x3b3868 = !_0x42b07f ? '' : _0x247d6b[_0x3fb225(0x166)](_0x3fb225(0x364)) || _0x247d6b['includes']('in\x20progress') ? _0x3fb225(0x108) : _0x247d6b[_0x3fb225(0x166)](_0x3fb225(0x343)) ? _0x3fb225(0x176) : '';
        return _0x3fb225(0x183)[_0x3fb225(0x214)](_0x5074ea(), _0x3fb225(0xa2))[_0x3fb225(0x214)](_0xff03c3, _0x3fb225(0xa3))[_0x3fb225(0x214)](_0x3f6293, _0x3fb225(0x24c))['concat'](_0x3723af)['concat'](_0x19b513)[_0x3fb225(0x214)](_0x86226b, _0x3fb225(0x425))[_0x3fb225(0x214)](_0x3b3868, '\x22>')[_0x3fb225(0x214)](_0x5b906a ? _0x52e739(_0x447b49, _0x968f4b) : _0x1c0860(_0x300515, _0x31aee4), _0x3fb225(0x1b8));
    }
    const _0x430ee7 = {
        'seed': 'Mới\x20gieo',
        'crack': 'Hạt\x20nứt',
        'sprout': 'Nảy\x20mầm',
        'seedling': _0x460b4d(0x1b6),
        'young': _0x460b4d(0x127),
        'tall': _0x460b4d(0x15e),
        'budbig': _0x460b4d(0x2f1),
        'grow': _0x460b4d(0x3b0),
        'bud': 'Ra\x20nụ',
        'bloom': 'Đang\x20nở',
        'ripe': 'Chín,\x20nộp\x20thôi!',
        'wilt': 'Trễ\x20target,\x20rũ\x20lá',
        'wither': _0x460b4d(0x32d),
        'dead': 'Quá\x20deadline,\x20khô',
        'gone': _0x460b4d(0x2e5),
        'harvest': 'Thu\x20hoạch\x20đẹp!',
        'harvestLate': _0x460b4d(0x30b)
    };
    const _0x57f253 = [
        0xe,
        0x28,
        0x42,
        0x5c
    ];
    let _0x3e50cc = null, _0x200930 = {
            'issue': '',
            'crop': 'sunflower',
            'stage': null,
            'nextBug': 0x0,
            'busy': 0x0
        };
    function _0x47f7bd(_0x21196c) {
        const _0x1fe1c5 = _0x460b4d;
        const _0x50b30e = new Date()['toDateString']();
        let _0x5c3480 = {
            'date': _0x50b30e,
            'water': 0x0,
            'bug': 0x0
        };
        try {
            const _0x9f365 = JSON[_0x1fe1c5(0x3c7)](localStorage['getItem'](_0x1fe1c5(0x17b)));
            if (_0x9f365 && _0x9f365[_0x1fe1c5(0x295)] === _0x50b30e)
                _0x5c3480 = _0x9f365;
        } catch (_0x5634a7) {
        }
        if (_0x21196c) {
            _0x5c3480[_0x21196c]++;
            try {
                localStorage[_0x1fe1c5(0x20f)](_0x1fe1c5(0x17b), JSON['stringify'](_0x5c3480));
            } catch (_0x372bd5) {
            }
        }
        return _0x5c3480;
    }
    function _0x2d1391(_0x33fb26, _0xa5dc11) {
        const _0x1ea62f = _0x460b4d;
        if (!_0x3e50cc)
            return null;
        const _0x5b0530 = document['createElementNS'](_0x1ea62f(0x1ae), 'g');
        _0x5b0530[_0x1ea62f(0x18f)] = _0x33fb26;
        _0x3e50cc['querySelector'](_0x1ea62f(0x34a))[_0x1ea62f(0x1b9)](_0x5b0530);
        if (_0xa5dc11)
            setTimeout(() => _0x5b0530['remove'](), _0xa5dc11);
        return _0x5b0530;
    }
    const _0x106f5f = (_0x4eb344, _0x285537, _0x41feb0) => _0x460b4d(0x112)[_0x460b4d(0x214)](_0x41feb0, _0x460b4d(0x177))[_0x460b4d(0x214)](_0x4eb344, '\x20')[_0x460b4d(0x214)](_0x285537, 'c-5-3-4-8\x200-5c4-3\x205\x202\x200\x205Z\x22\x20fill=\x22#ff5c8a\x22/>');
    const _0x37da13 = (_0x255b24, _0x463dd5, _0x59aa2d) => _0x460b4d(0x2f4)[_0x460b4d(0x214)](_0x255b24, _0x460b4d(0xea))[_0x460b4d(0x214)](_0x463dd5, _0x460b4d(0x11a))[_0x460b4d(0x214)](_0x59aa2d, _0x460b4d(0x293));
    function _0x2f4560(_0xdd417d) {
        const _0x2877e3 = _0x460b4d;
        if (Date['now']() < _0x200930[_0x2877e3(0x329)])
            return;
        _0x200930[_0x2877e3(0x329)] = Date[_0x2877e3(0x1ef)]() + 0xc80;
        let _0x27ea9f = '';
        for (let _0x43e81c = 0x0; _0x43e81c < 0xe; _0x43e81c++)
            _0x27ea9f += _0x2877e3(0xc5)[_0x2877e3(0x214)](_0x43e81c % 0x7 * 0.12, _0x2877e3(0x246))[_0x2877e3(0x214)](-0xe + _0x43e81c * 2.2, _0x2877e3(0x252));
        _0x2d1391(_0x2877e3(0x1e0)[_0x2877e3(0x214)](_0x27ea9f, _0x2877e3(0x120)), 0xbb8);
        setTimeout(() => {
            const _0xe75c84 = _0x2877e3;
            _0xdd417d[_0xe75c84(0x3f6)](_0xe75c84(0x1dc))[_0xe75c84(0xc6)](_0x16041c => _0x19f9ca(_0x16041c, _0xe75c84(0xd8)));
            _0x2d1391(_0x57f253[_0xe75c84(0x1d3)]((_0x4a926e, _0x3f5c6b) => _0x106f5f(_0x4a926e, 0x14, _0x3f5c6b * 0.15))['join']('') + _0x37da13(0x4d, 0xe, '💧\x20'[_0xe75c84(0x214)](_0x47f7bd(_0xe75c84(0x1ab))['water'])), 0x7d0);
        }, 0x7d0);
    }
    function _0x19f9ca(_0x596f74, _0x56d5b0) {
        const _0x17c947 = _0x460b4d;
        _0x596f74[_0x17c947(0x3b9)][_0x17c947(0x3a2)](_0x56d5b0);
        _0x596f74[_0x17c947(0x414)]();
        _0x596f74[_0x17c947(0x3b9)][_0x17c947(0x105)](_0x56d5b0);
        setTimeout(() => _0x596f74['classList'][_0x17c947(0x3a2)](_0x56d5b0), 0x384);
    }
    function _0x20a6cc(_0x4ad2de) {
        const _0x432ea5 = _0x460b4d;
        _0x19f9ca(_0x4ad2de, _0x432ea5(0xd9));
        const _0x26d271 = Number(_0x4ad2de[_0x432ea5(0x27d)]['x']);
        const _0x550bee = [
            _0x432ea5(0x408),
            _0x432ea5(0x402),
            _0x432ea5(0xd7),
            'gone'
        ]['includes'](_0x200930['stage']);
        const _0x34bad4 = _0x550bee ? '#a58b3a' : {
            'apple': _0x432ea5(0x102),
            'tomato': _0x432ea5(0x102),
            'strawberry': _0x432ea5(0x102),
            'corn': _0x432ea5(0x1bd),
            'rice': _0x432ea5(0x318),
            'sunflower': _0x432ea5(0x405),
            'banana': _0x432ea5(0x154),
            'coffee': _0x432ea5(0x377),
            'sakura': _0x432ea5(0x10b)
        }[_0x200930['crop']] || _0x432ea5(0x3a9);
        const _0x2f7cc9 = !_0x550bee && [
            _0x432ea5(0x3bd),
            _0x432ea5(0x2a1),
            _0x432ea5(0x23b),
            'coffee'
        ]['includes'](_0x200930['crop']);
        _0x2d1391([
            -0x9,
            -0x2,
            0x5,
            0xa
        ][_0x432ea5(0x1d3)]((_0x280843, _0x4d2a1a) => '<ellipse\x20class=\x22farm-fx\x20fx-drop\x22\x20style=\x22animation-delay:'[_0x432ea5(0x214)](_0x4d2a1a * 0.08, _0x432ea5(0x246))[_0x432ea5(0x214)](_0x26d271 + _0x280843, '\x22\x20cy=\x22')[_0x432ea5(0x214)](0x12 + _0x4d2a1a % 0x2 * 0x6, '\x22\x20rx=\x22')[_0x432ea5(0x214)](_0x2f7cc9 ? 2.4 : 1.4, _0x432ea5(0x1d2))[_0x432ea5(0x214)](_0x2f7cc9 ? 2.4 : 2.6, _0x432ea5(0x3ee))[_0x432ea5(0x214)](_0x34bad4, _0x432ea5(0xa3)))[_0x432ea5(0x362)](''), 0x578);
    }
    function _0xfd7f9e() {
        const _0x5ad217 = _0x460b4d;
        const _0x23b2cf = _0x57f253[Math[_0x5ad217(0x15a)](Math['random']() * _0x57f253['length'])];
        const _0x5bb02f = _0x2d1391(_0x5ad217(0x110)[_0x5ad217(0x214)](_0x23b2cf, _0x5ad217(0x369))['concat']([
            -0x4,
            -1.5,
            0x1,
            3.5
        ][_0x5ad217(0x1d3)]((_0xefaa96, _0x330318) => '<circle\x20cx=\x22'[_0x5ad217(0x214)](_0xefaa96, _0x5ad217(0x130))[_0x5ad217(0x214)](_0x330318 % 0x2 ? -0.8 : 0x0, _0x5ad217(0x3c5)))[_0x5ad217(0x362)](''), _0x5ad217(0x38d)), 0x0);
        if (!_0x5bb02f)
            return;
        _0x5bb02f[_0x5ad217(0x3b9)][_0x5ad217(0x105)](_0x5ad217(0x3c3));
        _0x5bb02f['addEventListener'](_0x5ad217(0x2da), _0x17b259 => {
            const _0x375cb8 = _0x5ad217;
            _0x17b259['stopPropagation']();
            _0x5bb02f[_0x375cb8(0x3a2)]();
            _0x2d1391(_0x37da13(_0x23b2cf, 0x1c, '🐛\x20+1\x20('[_0x375cb8(0x214)](_0x47f7bd(_0x375cb8(0x17d))[_0x375cb8(0x17d)], ')')), 0x640);
        });
    }
    const _0x5d9414 = {
        'dog': _0x460b4d(0x3ec),
        'cat': '🐱\x20Mèo',
        'pig': _0x460b4d(0x403),
        'goat': _0x460b4d(0x2c2),
        'rabbit': _0x460b4d(0x2a8),
        'mouse': _0x460b4d(0x358),
        'chicken': _0x460b4d(0x37f),
        'duck': _0x460b4d(0x22e),
        'bird': _0x460b4d(0x2ab),
        'roach': '🪳\x20Gián',
        'none': _0x460b4d(0x13a)
    };
    const _0x4ff47f = {
        'dog': 'Gâu!',
        'cat': _0x460b4d(0x3f3),
        'pig': _0x460b4d(0x2b6),
        'goat': _0x460b4d(0x2c9),
        'rabbit': 'Chít!',
        'mouse': 'Chít\x20chít!',
        'chicken': _0x460b4d(0x368),
        'duck': 'Cạp\x20cạp!',
        'bird': _0x460b4d(0x2f9),
        'roach': _0x460b4d(0x2be)
    };
    function _0x3e7638(_0x1fd354) {
        const _0x649caa = _0x460b4d;
        const [_0x4a987a, _0x28c247] = {
            'dog': [
                '#d99a52',
                _0x649caa(0x2e9)
            ],
            'cat': [
                _0x649caa(0x10e),
                _0x649caa(0x131)
            ],
            'pig': [
                _0x649caa(0x3a0),
                '#d9728a'
            ],
            'goat': [
                _0x649caa(0x274),
                _0x649caa(0x1a7)
            ],
            'rabbit': [
                _0x649caa(0x158),
                _0x649caa(0x11d)
            ],
            'mouse': [
                _0x649caa(0x18d),
                _0x649caa(0x1f9)
            ],
            'chicken': [
                '#fff4e0',
                _0x649caa(0xb4)
            ],
            'duck': [
                '#ffd93d',
                '#e8890c'
            ],
            'bird': [
                '#4aa3df',
                _0x649caa(0x273)
            ],
            'roach': [
                _0x649caa(0x15b),
                _0x649caa(0x11c)
            ]
        }[_0x1fd354] || [
            '#d99a52',
            _0x649caa(0x2e9)
        ];
        const _0x1cf015 = (_0x440b98, _0x2120ac, _0x3e7722 = _0x28c247) => _0x649caa(0x36f)['concat'](_0x3e7722, _0x649caa(0x132))[_0x649caa(0x214)](_0x2120ac, _0x649caa(0x28a))[_0x649caa(0x214)](_0x440b98, '\x22');
        const _0x250238 = (_0x968a65, _0x113b22) => _0x968a65['map']((_0x21d2e0, _0x402d08) => _0x649caa(0x1f3)['concat'](_0x402d08 % 0x2 * 0.35, _0x649caa(0xff))[_0x649caa(0x214)](_0x1cf015('M'[_0x649caa(0x214)](_0x21d2e0, '\x20')['concat'](_0x113b22, 'V0'), 1.8), '/>'))['join']('');
        const _0x204bdf = (_0x507dfb, _0x531306, _0x495f50) => _0x495f50 ? '<path\x20'[_0x649caa(0x214)](_0x1cf015('M'['concat'](_0x507dfb - 1.5, '\x20')[_0x649caa(0x214)](_0x531306, _0x649caa(0x206)), 0.8, _0x649caa(0x118)), '/>') : '<circle\x20cx=\x22'[_0x649caa(0x214)](_0x507dfb, _0x649caa(0x130))['concat'](_0x531306, _0x649caa(0x200));
        const _0x496792 = _0x649caa(0xfc);
        const _0x40a46c = (_0x24f94d, _0x5a8099, _0x150f58) => '<g\x20class=\x22pose-walk\x22>'[_0x649caa(0x214)](_0x24f94d, _0x649caa(0x310))[_0x649caa(0x214)](_0x5a8099, _0x649caa(0xe1))[_0x649caa(0x214)](_0x150f58, _0x649caa(0x120))[_0x649caa(0x214)](_0x496792);
        if (_0x1fd354 === 'roach') {
            const _0x450bfb = _0x59e708 => '<ellipse\x20cy=\x22-4\x22\x20rx=\x228\x22\x20ry=\x223.6\x22\x20fill=\x22'[_0x649caa(0x214)](_0x4a987a, '\x22/><path\x20')[_0x649caa(0x214)](_0x1cf015(_0x649caa(0x1ee), 0.7), _0x649caa(0xa1))[_0x649caa(0x214)](_0x28c247, _0x649caa(0xa3))[_0x649caa(0x214)](_0x59e708 ? '' : '<circle\x20cx=\x229\x22\x20cy=\x22-5\x22\x20r=\x220.7\x22\x20fill=\x22#fff\x22/>', '<path\x20class=\x22pet-tail\x22\x20')[_0x649caa(0x214)](_0x1cf015(_0x649caa(0x1cc), 0.8), '/>');
            const _0x1c409f = [
                -0x5,
                -0x1,
                0x3
            ][_0x649caa(0x1d3)]((_0x46f20f, _0x2e61f2) => _0x649caa(0x1f3)[_0x649caa(0x214)](_0x2e61f2 * 0.2, _0x649caa(0xff))[_0x649caa(0x214)](_0x1cf015('M'[_0x649caa(0x214)](_0x46f20f, _0x649caa(0x153))[_0x649caa(0x214)](_0x46f20f + 0x2, _0x649caa(0x83)), 0x1), '/>'))[_0x649caa(0x362)]('') + _0x450bfb();
            const _0x663a4b = _0x649caa(0x3ac)[_0x649caa(0x214)](_0x1cf015(_0x649caa(0x18c), 0x1), '/>');
            return _0x40a46c(_0x1c409f, _0x663a4b + _0x450bfb(), _0x450bfb(!![]));
        }
        if ([
                _0x649caa(0x2a0),
                _0x649caa(0x21b),
                _0x649caa(0xd0)
            ]['includes'](_0x1fd354)) {
            const _0xf35e21 = (_0x2a035c, _0x4479c2, _0x1c1b4b) => _0x649caa(0x209)['concat'](_0x2a035c, '\x20')[_0x649caa(0x214)](_0x4479c2, _0x649caa(0x239))[_0x649caa(0x214)](_0x4a987a, _0x649caa(0xa3)) + (_0x1fd354 === _0x649caa(0x2a0) ? _0x649caa(0x249) : '') + (_0x1fd354 === _0x649caa(0x21b) ? _0x649caa(0x346) : _0x649caa(0x113)) + _0x204bdf(0x1, -0x1, _0x1c1b4b) + '</g>';
            const _0x394337 = _0x3e767c => _0x649caa(0x393)[_0x649caa(0x214)](_0x3e767c - 0x1, 'l-5-4\x201\x207Z\x22\x20fill=\x22')[_0x649caa(0x214)](_0x28c247, '\x22/><ellipse\x20cy=\x22')[_0x649caa(0x214)](_0x3e767c, '\x22\x20rx=\x227.5\x22\x20ry=\x225.5\x22\x20fill=\x22')['concat'](_0x4a987a, _0x649caa(0xf0))[_0x649caa(0x214)](_0x3e767c, _0x649caa(0xe4))['concat'](_0x28c247, _0x649caa(0x1ec));
            const _0x573790 = _0x1fd354 === _0x649caa(0xd0) ? _0x394337(-0x12) + _0xf35e21(0x6, -0x17) + _0x649caa(0x91)[_0x649caa(0x214)](_0x28c247, _0x649caa(0xa3)) : _0x250238([
                -0x2,
                0x3
            ], -0x4) + _0x394337(-0x8) + _0xf35e21(0x6, -0xf);
            return _0x40a46c(_0x573790, '<path\x20'[_0x649caa(0x214)](_0x1cf015(_0x649caa(0x349), 1.6, _0x649caa(0x17f)), '/>') + _0x394337(-0x7) + _0xf35e21(0x5, -0xe), _0x394337(-0x5) + _0xf35e21(0x5, -0x8, !![]));
        }
        const _0x30bc5c = _0x1fd354 === _0x649caa(0x23f) || _0x1fd354 === 'rabbit';
        const _0x1c6730 = (_0x313e60, _0x2d25f0, _0x2055d5) => {
            const _0x41eaad = _0x649caa;
            const _0x3d111b = {
                'cat': _0x41eaad(0x381)[_0x41eaad(0x214)](_0x28c247, _0x41eaad(0xa3)),
                'pig': _0x41eaad(0x40b)[_0x41eaad(0x214)](_0x28c247, _0x41eaad(0xa3)),
                'goat': _0x41eaad(0x3ac)[_0x41eaad(0x214)](_0x1cf015(_0x41eaad(0x307), 1.6, '#6b5a3a'), '/><ellipse\x20cx=\x22-4\x22\x20cy=\x22-1\x22\x20rx=\x223\x22\x20ry=\x221.3\x22\x20fill=\x22')[_0x41eaad(0x214)](_0x28c247, _0x41eaad(0xa3)),
                'rabbit': _0x41eaad(0xdb)[_0x41eaad(0x214)](_0x4a987a, _0x41eaad(0x2c1))['concat'](_0x28c247, _0x41eaad(0x16f))[_0x41eaad(0x214)](_0x4a987a, _0x41eaad(0x2c1))[_0x41eaad(0x214)](_0x28c247, '\x22\x20stroke-width=\x220.6\x22/>'),
                'mouse': _0x41eaad(0x124)[_0x41eaad(0x214)](_0x4a987a, _0x41eaad(0x2c1))[_0x41eaad(0x214)](_0x28c247, _0x41eaad(0x161))
            }[_0x1fd354] || _0x41eaad(0x1c6)[_0x41eaad(0x214)](_0x28c247, _0x41eaad(0x26f));
            const _0x5d4f1b = _0x1fd354 === _0x41eaad(0x186) ? _0x41eaad(0x243) : _0x1fd354 === _0x41eaad(0x2d6) ? '<ellipse\x20cx=\x224\x22\x20cy=\x221.5\x22\x20rx=\x222\x22\x20ry=\x221.6\x22\x20fill=\x22'[_0x41eaad(0x214)](_0x28c247, _0x41eaad(0x392))['concat'](_0x1cf015('M2\x204l0\x203', 1.4), '/>') : _0x41eaad(0x24d)[_0x41eaad(0x214)](_0x1fd354 === _0x41eaad(0x195) ? 0x2 : 1.1, _0x41eaad(0x41b))[_0x41eaad(0x214)](_0x1fd354 === 'dog' ? _0x41eaad(0x260) : _0x41eaad(0x383), _0x41eaad(0xa3));
            return '<g\x20transform=\x22translate('[_0x41eaad(0x214)](_0x313e60, '\x20')['concat'](_0x2d25f0, ')\x22>')['concat'](_0x3d111b, _0x41eaad(0x3d8))[_0x41eaad(0x214)](_0x4a987a, '\x22\x20stroke=\x22')[_0x41eaad(0x214)](_0x28c247, _0x41eaad(0x2e7))[_0x41eaad(0x214)](_0x204bdf(1.5, -0x1, _0x2055d5))['concat'](_0x5d4f1b, _0x41eaad(0x120));
        };
        const _0x356d60 = (_0x19d7e4, _0x199b2c) => _0x1fd354 === _0x649caa(0x235) ? _0x649caa(0x151)[_0x649caa(0x214)](_0x19d7e4, _0x649caa(0x130))[_0x649caa(0x214)](_0x199b2c, _0x649caa(0x277))[_0x649caa(0x214)](_0x28c247, _0x649caa(0xa8)) : _0x649caa(0x2a9)[_0x649caa(0x214)](_0x1cf015('M'['concat'](_0x19d7e4, '\x20')[_0x649caa(0x214)](_0x199b2c) + ({
            'pig': 'q-5\x200-4-3t-1-2',
            'goat': _0x649caa(0x188),
            'mouse': _0x649caa(0x30a),
            'cat': 'q-6-1-4-9'
        }[_0x1fd354] || 'q-5-1-5-7'), _0x1fd354 === _0x649caa(0x23f) ? 0x1 : 0x2), '/>');
        const _0x3f1870 = _0x1fd354 === _0x649caa(0x186) ? 0x9 : 0x8, _0x410cfe = _0x1fd354 === _0x649caa(0x186) ? 0x6 : 4.5;
        const _0x35487f = (_0x2a6ab4, _0x581040 = '') => _0x649caa(0x266)[_0x649caa(0x214)](_0x2a6ab4, _0x649caa(0x356))[_0x649caa(0x214)](_0x3f1870, _0x649caa(0x1d2))[_0x649caa(0x214)](_0x410cfe, _0x649caa(0x3ee))[_0x649caa(0x214)](_0x4a987a, _0x649caa(0x2c1))['concat'](_0x28c247, _0x649caa(0x199))[_0x649caa(0x214)](_0x581040, '/>');
        const _0x3f35c5 = _0x40a46c(_0x250238([
            -0x5,
            -0x2,
            0x3,
            0x6
        ], -0x4) + _0x356d60(-_0x3f1870 + 0x1, -0x7) + _0x35487f(-0x6) + _0x1c6730(0x8, -0xb), _0x356d60(-0x5, -0x2) + _0x649caa(0xe2)['concat'](_0x4a987a, _0x649caa(0x2c1))[_0x649caa(0x214)](_0x28c247, _0x649caa(0x172))[_0x649caa(0x214)](_0x28c247, _0x649caa(0x392))[_0x649caa(0x214)](_0x1cf015(_0x649caa(0xda), 1.8), '/>') + _0x1c6730(0x5, -0xd), _0x356d60(-_0x3f1870 + 0x1, -0x2) + _0x35487f(-3.8) + _0x1c6730(0x8, -3.5, !![]));
        return _0x30bc5c ? _0x3f35c5[_0x649caa(0x1bb)](_0x649caa(0x267), _0x649caa(0x25d)) : _0x3f35c5;
    }
    function _0x119f99(_0x425a43) {
        const _0x2fe878 = _0x460b4d;
        if (_0x425a43 !== _0x3e50cc)
            return;
        const _0x21c2a4 = _0x425a43[_0x2fe878(0x1c8)](_0x2fe878(0x3af));
        if (!_0x21c2a4)
            return;
        const _0x571fca = _0x5c8047 => {
            const _0x1c81b2 = _0x2fe878;
            _0x425a43[_0x1c81b2(0x13d)] = setTimeout(() => _0x119f99(_0x425a43), _0x5c8047);
        };
        const _0x312594 = _0x425a43['querySelector'](_0x2fe878(0x251));
        _0x312594[_0x2fe878(0x265)]['display'] = _0x2fe878(0x3ca);
        if (_0x429131['motion'] === _0x2fe878(0x12b)) {
            _0x425a43[_0x2fe878(0x27d)][_0x2fe878(0x211)] = _0x2fe878(0x1fb);
            return;
        }
        if (_0x425a43['dataset'][_0x2fe878(0x211)] !== 'walk') {
            let _0x400386 = _0x425a43[_0x2fe878(0x259)];
            while (Math[_0x2fe878(0x156)](_0x400386 - _0x425a43[_0x2fe878(0x259)]) < 0x14)
                _0x400386 = 0xc + Math[_0x2fe878(0x10a)]() * 0x7e;
            const _0x3f6791 = Math[_0x2fe878(0x156)](_0x400386 - _0x425a43[_0x2fe878(0x259)]) / 0x8;
            _0x425a43[_0x2fe878(0x1c8)](_0x2fe878(0x207))[_0x2fe878(0x265)][_0x2fe878(0x2e2)] = 'scaleX('[_0x2fe878(0x214)](_0x400386 > _0x425a43[_0x2fe878(0x259)] ? 0x1 : -0x1, ')');
            _0x425a43[_0x2fe878(0x27d)][_0x2fe878(0x211)] = 'walk';
            _0x21c2a4['style'][_0x2fe878(0x2b8)] = 'transform\x20'[_0x2fe878(0x214)](_0x3f6791, 's\x20linear');
            _0x21c2a4[_0x2fe878(0x265)][_0x2fe878(0x2e2)] = _0x2fe878(0x2cf)['concat'](_0x400386, _0x2fe878(0x2c4));
            _0x425a43[_0x2fe878(0x259)] = _0x400386;
            _0x571fca(_0x3f6791 * 0x3e8);
        } else {
            const [_0xed7498, _0xde91fa] = [
                [
                    'sit',
                    0x1b58
                ],
                [
                    _0x2fe878(0x40a),
                    0x2710
                ],
                [
                    'sleep',
                    0x4e20
                ]
            ][Math[_0x2fe878(0x15a)](Math['random']() * 0x3)];
            _0x425a43[_0x2fe878(0x27d)][_0x2fe878(0x211)] = _0xed7498;
            if (_0xed7498 === 'sleep') {
                _0x312594[_0x2fe878(0x3cf)]('x', _0x425a43['petX']);
                _0x312594['style'][_0x2fe878(0x3b3)] = '';
            }
            _0x571fca(_0xde91fa + Math[_0x2fe878(0x10a)]() * 0xfa0);
        }
    }
    function _0x102b6c(_0x21a57f, _0x1e3f9b, _0x33c767, _0x2083ba, _0x1e36a9) {
        const _0x2f1df6 = _0x460b4d;
        const _0x426423 = _0x429131[_0x2f1df6(0x2ae)] !== _0x2f1df6(0x12b);
        const _0x153a03 = _0x429131['pet'] || _0x2f1df6(0x195);
        const _0x14d8a2 = _0x21a57f[_0x2f1df6(0x1c8)]('.farm-garden');
        if (!_0x14d8a2)
            return;
        const _0x515158 = ''[_0x2f1df6(0x214)](_0x426423, '|')[_0x2f1df6(0x214)](_0x153a03, '|')[_0x2f1df6(0x214)](_0x429131[_0x2f1df6(0x288)]);
        if (_0x3e50cc && (_0x200930[_0x2f1df6(0x37b)] !== _0x1e3f9b || _0x3e50cc[_0x2f1df6(0x27d)][_0x2f1df6(0x3ab)] !== _0x515158)) {
            clearTimeout(_0x3e50cc[_0x2f1df6(0x13d)]);
            _0x3e50cc[_0x2f1df6(0x3a2)]();
            _0x3e50cc = null;
        }
        if (_0x200930[_0x2f1df6(0x37b)] !== _0x1e3f9b)
            _0x200930 = {
                'issue': _0x1e3f9b,
                'crop': _0x33c767,
                'stage': _0x2083ba,
                'nextBug': _0x1e36a9 + 0x1f40,
                'busy': 0x0
            };
        _0x200930['crop'] = _0x33c767;
        _0x200930[_0x2f1df6(0x2f2)] = _0x2083ba;
        if (!_0x426423 && _0x153a03 === _0x2f1df6(0x3ca))
            return;
        if (!_0x3e50cc) {
            _0x3e50cc = document[_0x2f1df6(0x93)](_0x2f1df6(0x1ae), 'svg');
            _0x3e50cc[_0x2f1df6(0x3cf)](_0x2f1df6(0x2ff), _0x2f1df6(0x254));
            _0x3e50cc['setAttribute'](_0x2f1df6(0x279), _0x2f1df6(0x3fd));
            _0x3e50cc[_0x2f1df6(0x27d)][_0x2f1df6(0x3ab)] = _0x515158;
            _0x3e50cc['innerHTML'] = (_0x153a03 === _0x2f1df6(0x3ca) ? '' : _0x2f1df6(0x1dd)[_0x2f1df6(0x214)](_0x3e7638(_0x153a03), '<rect\x20x=\x22-13\x22\x20y=\x22-19\x22\x20width=\x2227\x22\x20height=\x2220\x22\x20fill=\x22transparent\x22/></g></g></g></g></g><text\x20class=\x22pet-zz\x20farm-spark\x22\x20y=\x2231\x22\x20font-size=\x227\x22\x20font-weight=\x22800\x22\x20fill=\x22#6b778c\x22\x20style=\x22display:none\x22>z\x20z</text>')) + _0x2f1df6(0x335) + (_0x426423 ? _0x2f1df6(0x81) : '');
            const _0x5da9cf = _0x3e50cc['querySelector'](_0x2f1df6(0x2e6));
            if (_0x5da9cf)
                _0x5da9cf[_0x2f1df6(0x3bf)](_0x2f1df6(0x2da), _0x1bbb27 => {
                    _0x1bbb27['stopPropagation']();
                    _0x2f4560(_0x21a57f);
                });
            const _0x3393d8 = _0x3e50cc[_0x2f1df6(0x1c8)](_0x2f1df6(0x207));
            if (_0x3393d8)
                _0x3393d8[_0x2f1df6(0x3bf)](_0x2f1df6(0x2da), _0x57fa7e => {
                    const _0x545e78 = _0x2f1df6;
                    _0x57fa7e[_0x545e78(0xb8)]();
                    _0x19f9ca(_0x3e50cc[_0x545e78(0x1c8)](_0x545e78(0x268)), _0x545e78(0x135));
                    if (_0x3e50cc[_0x545e78(0x27d)][_0x545e78(0x211)] === _0x545e78(0x1f4)) {
                        _0x3e50cc['dataset'][_0x545e78(0x211)] = _0x545e78(0x1fb);
                        _0x3e50cc[_0x545e78(0x1c8)](_0x545e78(0x251))['style'][_0x545e78(0x3b3)] = _0x545e78(0x3ca);
                    }
                    const _0x3de178 = _0x3393d8[_0x545e78(0x414)](), _0x5b2a91 = _0x3e50cc[_0x545e78(0x414)]();
                    const _0x81f437 = (_0x3de178[_0x545e78(0x222)] + _0x3de178['width'] / 0x2 - _0x5b2a91['left']) / _0x5b2a91[_0x545e78(0x2e0)] * 0x9a;
                    _0x2d1391(_0x37da13(_0x81f437, 0x1c, _0x4ff47f[_0x153a03] || _0x545e78(0x39b)) + _0x106f5f(_0x81f437 + 0xa, 0x1e, 0.2), 0x640);
                });
            _0x3e50cc[_0x2f1df6(0x259)] = 0x78;
            _0x3e50cc[_0x2f1df6(0x27d)][_0x2f1df6(0x211)] = _0x2f1df6(0x1fb);
            const _0x24ee70 = _0x3e50cc;
            _0x24ee70['petTimer'] = setTimeout(() => _0x119f99(_0x24ee70), 0xbb8);
        }
        if (_0x3e50cc[_0x2f1df6(0x150)] !== _0x14d8a2) {
            _0x14d8a2[_0x2f1df6(0x1b9)](_0x3e50cc);
        }
        if (_0x426423 && _0x1e36a9 >= _0x200930[_0x2f1df6(0x363)] && !_0x3e50cc['querySelector'](_0x2f1df6(0x3c4))) {
            _0x200930[_0x2f1df6(0x363)] = _0x1e36a9 + 0xafc8 + Math[_0x2f1df6(0x10a)]() * 0xafc8;
            if (_0x2083ba && ![
                    _0x2f1df6(0xc3),
                    _0x2f1df6(0xed),
                    _0x2f1df6(0xd7),
                    'gone',
                    _0x2f1df6(0x3cd)
                ][_0x2f1df6(0x166)](_0x2083ba))
                _0xfd7f9e();
        }
    }
    function _0x1dbdc5(_0x1d9ca7, _0x3a6219) {
        const _0x1782eb = _0x460b4d;
        if (!_0x4c06ff)
            return;
        const _0x200cdf = _0x4c06ff[_0x1782eb(0x1c8)](_0x1782eb(0x314));
        const _0x37b99c = _0x4c06ff[_0x1782eb(0x3a1)](_0x1782eb(0x3ff));
        if (!_0x200cdf || !_0x37b99c)
            return;
        const _0x3580bb = _0x429131[_0x1782eb(0x320)] === _0x1782eb(0x223);
        _0x200cdf[_0x1782eb(0x3b9)][_0x1782eb(0x238)](_0x1782eb(0xb2), _0x3580bb);
        if (!_0x3580bb)
            return;
        const _0x2fd727 = _0x4c1827[_0x429131[_0x1782eb(0x134)]] ? _0x429131[_0x1782eb(0x134)] : _0x1782eb(0x116);
        const _0x51b249 = _0x2845d4 ? _0x2845d4['getTime']() : null;
        const _0x555260 = _0x340b7b ? _0x340b7b[_0x1782eb(0x426)]() : null;
        const _0x3fb7d2 = _0x2b9ddc();
        const _0x5aa14b = _0x51b249 && _0x555260 ? _0xf84b1c(_0x3a6219, _0x1201de, _0x51b249, _0x555260, _0x3fb7d2, _0x4bd594) : null;
        let _0x599043 = 0x0, _0x1a7a00 = null, _0x1ff369 = _0x1782eb(0x3eb), _0x384bba = _0x1782eb(0x3e6), _0x3c81eb = '';
        if (_0x51b249 && _0x555260) {
            const _0x762291 = _0x1201de && _0x1201de < _0x51b249 ? _0x1201de : _0x51b249 - 0xc * 0x36ee80;
            const _0x33bf29 = _0x37cdac => Math[_0x1782eb(0x3e7)](Math[_0x1782eb(0x139)](0x0, Math[_0x1782eb(0x128)](0x64, (_0x37cdac - _0x762291) / (_0x555260 - _0x762291) * 0x64)));
            _0x599043 = _0x3fb7d2 ? 0x64 : _0x33bf29(_0x3a6219);
            _0x1a7a00 = _0x33bf29(_0x51b249);
            if (!_0x3fb7d2)
                _0x1ff369 = _0x555260 - _0x3a6219 <= 0x1b7740 ? _0x1782eb(0x305) : _0x3a6219 > _0x51b249 ? _0x1782eb(0x250) : _0x51b249 - _0x3a6219 <= 0x36ee80 ? '#b58900' : _0x1782eb(0x3eb);
            const _0x2479a0 = _0x1bb1a6(_0x2845d4), _0x513b09 = _0x1bb1a6(_0x340b7b);
            _0x384bba = ''[_0x1782eb(0x214)](_0x2479a0[_0x1782eb(0x1e7)], ':')[_0x1782eb(0x214)](_0x2479a0['minute']);
            _0x3c81eb = ''[_0x1782eb(0x214)](_0x513b09['hour'], ':')[_0x1782eb(0x214)](_0x513b09[_0x1782eb(0xaf)]);
        }
        const _0x86540c = [
            _0x1d9ca7,
            _0x2fd727,
            _0x5aa14b,
            _0x384bba,
            _0x3c81eb,
            _0x599043,
            _0x1ff369,
            _0x54af19,
            _0x429131[_0x1782eb(0x288)],
            _0x429131['fun'],
            _0x429131[_0x1782eb(0x280)],
            _0x1bb1a6(new Date(_0x3a6219))['hour']
        ][_0x1782eb(0x362)]('|');
        if (_0x86540c === _0x4eb8fb && _0x37b99c[_0x1782eb(0x33f)]) {
            _0x102b6c(_0x37b99c, _0x1d9ca7, _0x2fd727, _0x5aa14b, _0x3a6219);
            return;
        }
        _0x4eb8fb = _0x86540c;
        _0x37b99c[_0x1782eb(0x27d)][_0x1782eb(0x288)] = _0x429131[_0x1782eb(0x288)] || _0x1782eb(0x16b);
        _0x37b99c[_0x1782eb(0x18f)] = _0x1782eb(0x1cb)[_0x1782eb(0x214)](_0x55efbc(_0x2fd727, _0x5aa14b, _0x599043, _0x1a7a00, _0x54af19), '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-land\x22\x20title=\x22')[_0x1782eb(0x214)](_0x5aa14b ? _0x430ee7[_0x5aa14b] : _0x1782eb(0x21f), _0x1782eb(0xd6))['concat'](_0x599043, '%;\x20background:')['concat'](_0x1ff369, _0x1782eb(0x270))[_0x1782eb(0x214)](_0x1a7a00 === null ? '' : _0x1782eb(0x28f)[_0x1782eb(0x214)](_0x1a7a00, _0x1782eb(0x34c)), _0x1782eb(0x1a8))[_0x1782eb(0x214)](_0x1a7a00 === null ? 0x32 : Math[_0x1782eb(0x139)](0xa, Math[_0x1782eb(0x128)](0x46, _0x1a7a00)), _0x1782eb(0x15d))['concat'](_0x384bba, _0x1782eb(0x20e))['concat'](_0x3c81eb, _0x1782eb(0x22c));
        _0x102b6c(_0x37b99c, _0x1d9ca7, _0x2fd727, _0x5aa14b, _0x3a6219);
    }
    async function _0x1ef85d(_0x4a7cda) {
        const _0x4c3a74 = _0x460b4d;
        if (_0xaaebbd)
            return;
        _0xaaebbd = !![];
        try {
            const _0x5c28f6 = await fetch(_0x4c3a74(0x345)[_0x4c3a74(0x214)](_0x4a7cda, '?fields=summary,description,created,customfield_15682,customfield_10701,customfield_10602,customfield_11300,customfield_10800,assignee,status,resolutiondate,statuscategorychangedate&_=')[_0x4c3a74(0x214)](Date[_0x4c3a74(0x1ef)]()), {
                'headers': {
                    'Accept': _0x4c3a74(0x319),
                    'Cache-Control': _0x4c3a74(0x423),
                    'Pragma': _0x4c3a74(0x423)
                },
                'cache': _0x4c3a74(0xae),
                'credentials': _0x4c3a74(0x2f5)
            });
            if (!_0x5c28f6['ok'])
                throw new Error(_0x4c3a74(0xd3) + _0x5c28f6['status']);
            const _0x53f0fa = await _0x5c28f6[_0x4c3a74(0x159)]();
            const _0x1b5556 = location['pathname'][_0x4c3a74(0x1df)](/\/browse\/([^?#]+)/);
            if (!_0x1b5556 || _0x1b5556[0x1] !== _0x4a7cda)
                return;
            if (_0x53f0fa && _0x53f0fa[_0x4c3a74(0x12c)]) {
                const _0x461239 = _0x53f0fa[_0x4c3a74(0x12c)];
                let _0x2eac08 = null;
                if (_0x461239['description'] && typeof _0x461239[_0x4c3a74(0x216)] === _0x4c3a74(0x39d)) {
                    const _0x131a39 = _0x461239[_0x4c3a74(0x216)][_0x4c3a74(0x1df)](/Created:\s*(\d{4})-(\d{2})-(\d{2})/i);
                    if (_0x131a39)
                        _0x2eac08 = new Date(Date[_0x4c3a74(0x23d)](parseInt(_0x131a39[0x1]), parseInt(_0x131a39[0x2]) - 0x1, parseInt(_0x131a39[0x3]), 0xc, 0x0, 0x0));
                }
                if (!_0x2eac08 && _0x461239[_0x4c3a74(0xcc)])
                    _0x2eac08 = new Date(_0x461239[_0x4c3a74(0xcc)]);
                if (!_0x2eac08 && _0x461239['created'])
                    _0x2eac08 = new Date(_0x461239[_0x4c3a74(0x19a)]);
                _0x38ea24 = _0x2eac08;
                _0x1201de = _0x461239[_0x4c3a74(0x19a)] ? new Date(_0x461239[_0x4c3a74(0x19a)])[_0x4c3a74(0x426)]() : null;
                const _0x51f799 = _0x461239['resolutiondate'] || _0x461239[_0x4c3a74(0xb1)];
                _0x4bd594 = _0x51f799 ? new Date(_0x51f799)[_0x4c3a74(0x426)]() : null;
                _0x340b7b = _0x461239[_0x4c3a74(0x1c2)] ? new Date(_0x461239[_0x4c3a74(0x1c2)]) : null;
                _0x2845d4 = _0x461239[_0x4c3a74(0xf2)] ? new Date(_0x461239[_0x4c3a74(0xf2)]) : null;
                let _0x3bed6c = _0x461239[_0x4c3a74(0x365)] ? typeof _0x461239[_0x4c3a74(0x365)] === 'string' ? _0x461239[_0x4c3a74(0x365)] : _0x461239[_0x4c3a74(0x365)][_0x4c3a74(0x35c)] : null;
                _0xd2ab1 = _0x854690(_0x3bed6c);
                _0xb67b8f = _0x854690(_0x5e1876(_0x461239[_0x4c3a74(0x36e)]));
                const _0x5dc55a = (_0x461239['summary'] || '')[_0x4c3a74(0x367)]();
                _0x28c31d = _0x5dc55a['includes']('xo-editing') || _0x5dc55a[_0x4c3a74(0x166)](_0x4c3a74(0x29f)) || _0x5dc55a[_0x4c3a74(0x166)](_0x4c3a74(0x2ca));
                let _0x499e86 = _0x461239[_0x4c3a74(0xb0)] ? _0x461239[_0x4c3a74(0xb0)][_0x4c3a74(0x2aa)] || _0x461239['customfield_10800']['value'] || _0x461239['customfield_10800'] : _0x4c3a74(0x3d5);
                _0x50532e = _0xfdbbc9(_0x499e86);
                if (_0x461239[_0x4c3a74(0x311)] && _0x461239['assignee'][_0x4c3a74(0x2aa)]) {
                    _0x369a4e = _0x461239[_0x4c3a74(0x311)][_0x4c3a74(0x2aa)];
                    _0x1bef32 = _0xfdbbc9(_0x369a4e);
                } else {
                    _0x369a4e = '';
                    _0x1bef32 = _0x4c3a74(0x3d5);
                }
                _0x54af19 = _0x461239[_0x4c3a74(0xe6)] && _0x461239[_0x4c3a74(0xe6)][_0x4c3a74(0x14c)] ? _0x461239[_0x4c3a74(0xe6)][_0x4c3a74(0x14c)][_0x4c3a74(0x290)]()[_0x4c3a74(0x367)]() : null;
            }
        } catch (_0x3922e8) {
            console['warn'](_0x4c3a74(0x213), _0x3922e8);
        } finally {
            _0xaaebbd = ![];
        }
    }
    function _0x2b9ddc() {
        const _0x12b0d1 = _0x460b4d;
        return _0x54af19 === _0x12b0d1(0xf8) || _0x54af19 === _0x12b0d1(0xf1) || _0x54af19 === 'resolved';
    }
    let _0x4c06ff = null;
    let _0x4fc532 = null;
    function _0xa76a93() {
        const _0x291f17 = _0x460b4d;
        if (!document[_0x291f17(0x3cc)])
            return;
        const _0x36c8dc = document[_0x291f17(0x3a1)](_0x291f17(0x115));
        if (_0x36c8dc) {
            if (_0x36c8dc[_0x291f17(0x1ea)]) {
                _0x4c06ff = _0x36c8dc[_0x291f17(0x1ea)];
                return;
            } else {
                _0x36c8dc[_0x291f17(0x3a2)]();
            }
        }
        const _0x11163d = document[_0x291f17(0x2dc)](_0x291f17(0x2cc));
        _0x11163d['id'] = _0x291f17(0x115);
        _0x11163d[_0x291f17(0x265)][_0x291f17(0x1d1)] = _0x291f17(0x117);
        _0x347b8c(_0x11163d);
        document['documentElement'][_0x291f17(0x1b9)](_0x11163d);
        _0x4c06ff = _0x11163d[_0x291f17(0x2df)]({ 'mode': _0x291f17(0x125) });
        const _0x16f97c = document['createElement']('style');
        _0x16f97c['textContent'] = '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host\x20{\x20--bg-panel:\x20#ffffff;\x20--border-color:\x20#dfe1e6;\x20--text-primary:\x20#172b4d;\x20--text-label:\x20#5e6c84;\x20--bg-box:\x20#ebecf0;\x20--bg-action:\x20#fafbfc;\x20--box-shadow:\x200\x204px\x2012px\x20rgba(9,\x2030,\x2066,\x200.15);\x20--marker-color:\x20#172b4d;\x20--track-bg:\x20#ebecf0;\x20--header-bg:\x20#f4f5f7;\x20--interval-color:\x20rgba(9,\x2030,\x2066,\x200.35);\x20--btn-neutral-bg:\x20#091e420f;\x20--btn-neutral-hover:\x20#091e4224;\x20--btn-neutral-text:\x20#42526e;\x20--btn-slack-bg:\x20#1d2125;\x20--btn-slack-text:\x20#ffffff;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode)\x20{\x20--bg-panel:\x20#22272b;\x20--border-color:\x20#454f59;\x20--text-primary:\x20#b6c2cf;\x20--text-label:\x20#8c9bab;\x20--bg-box:\x20#2c333a;\x20--bg-action:\x20#1d2125;\x20--box-shadow:\x200\x204px\x2016px\x20rgba(0,\x200,\x200,\x200.6);\x20--marker-color:\x20#b6c2cf;\x20--track-bg:\x20#2c333a;\x20--header-bg:\x20#1d2125;\x20--interval-color:\x20rgba(255,\x20255,\x20255,\x200.35);\x20--btn-neutral-bg:\x20#a6c5e229;\x20--btn-neutral-hover:\x20#a6c5e23d;\x20--btn-neutral-text:\x20#b6c2cf;\x20--btn-slack-bg:\x20#b6c2cf;\x20--btn-slack-text:\x20#1d2125;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x201.\x20IRIDESCENT\x20GLASS\x20THEME\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.panel,\x20:host(.theme-iridescent)\x20.settings-content,\x20:host(.theme-iridescent)\x20.dashboard-panel\x20{\x20background:\x20linear-gradient(135deg,\x20rgba(255,\x20230,\x20240,\x200.75),\x20rgba(230,\x20245,\x20255,\x200.75),\x20rgba(245,\x20235,\x20255,\x200.75))\x20!important;\x20backdrop-filter:\x20blur(20px)\x20saturate(180%);\x20-webkit-backdrop-filter:\x20blur(20px)\x20saturate(180%);\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.8);\x20box-shadow:\x200\x208px\x2032px\x200\x20rgba(31,\x2038,\x20135,\x200.12);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.panel,\x20:host(.dark-mode.theme-iridescent)\x20.settings-content,\x20:host(.dark-mode.theme-iridescent)\x20.dashboard-panel\x20{\x20background:\x20linear-gradient(135deg,\x20rgba(80,\x2050,\x20100,\x200.65),\x20rgba(40,\x2070,\x20110,\x200.65),\x20rgba(60,\x2050,\x2090,\x200.65))\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.15);\x20box-shadow:\x200\x208px\x2032px\x200\x20rgba(0,\x200,\x200,\x200.5);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.oslo-clock,\x20:host(.theme-iridescent)\x20.progress-container,\x20:host(.theme-iridescent)\x20.action-zone,\x20:host(.theme-iridescent)\x20.db-header\x20{\x20background:\x20transparent\x20!important;\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.3)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.oslo-clock,\x20:host(.dark-mode.theme-iridescent)\x20.progress-container,\x20:host(.dark-mode.theme-iridescent)\x20.action-zone,\x20:host(.dark-mode.theme-iridescent)\x20.db-header\x20{\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.08)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.progress-details\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.3)\x20!important;\x20box-shadow:\x20inset\x200\x201px\x203px\x20rgba(255,\x20255,\x20255,\x200.7);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.progress-details\x20{\x20background:\x20rgba(0,\x200,\x200,\x200.25)\x20!important;\x20box-shadow:\x20inset\x200\x201px\x203px\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.box\x20{\x20box-shadow:\x200\x202px\x206px\x20rgba(0,0,0,0.08);\x20border:\x201px\x20solid\x20rgba(255,255,255,0.4);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.box\x20{\x20box-shadow:\x200\x202px\x206px\x20rgba(0,0,0,0.3);\x20border:\x201px\x20solid\x20rgba(255,255,255,0.15);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.4)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.5);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.7)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.1)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x202.\x20APPLE\x20VISIONOS\x20LIQUID\x20GLASS\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.panel,\x20:host(.theme-liquid)\x20.settings-content,\x20:host(.theme-liquid)\x20.dashboard-panel\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.12)\x20!important;\x20backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(110%);\x20-webkit-backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(110%);\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.4);\x20border-radius:\x2018px;\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,\x200,\x200,\x200.12),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.8);\x20transition:\x20all\x200.5s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.panel::after,\x20:host(.theme-liquid)\x20.settings-content::after,\x20:host(.theme-liquid)\x20.dashboard-panel::after\x20{\x20content:\x20\x27\x27;\x20position:\x20absolute;\x20top:\x200;\x20left:\x200;\x20right:\x200;\x20height:\x2045%;\x20background:\x20linear-gradient(180deg,\x20rgba(255,255,255,0.2)\x200%,\x20transparent\x20100%);\x20pointer-events:\x20none;\x20z-index:\x201;\x20border-radius:\x2018px\x2018px\x200\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.panel,\x20:host(.dark-mode.theme-liquid)\x20.settings-content,\x20:host(.dark-mode.theme-liquid)\x20.dashboard-panel\x20{\x20background:\x20rgba(20,\x2020,\x2022,\x200.25)\x20!important;\x20backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(120%);\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.15);\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,\x200,\x200,\x200.4),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.2);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.panel::after,\x20:host(.dark-mode.theme-liquid)\x20.settings-content::after,\x20:host(.dark-mode.theme-liquid)\x20.dashboard-panel::after\x20{\x20background:\x20linear-gradient(180deg,\x20rgba(255,255,255,0.08)\x200%,\x20transparent\x20100%);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.oslo-clock,\x20:host(.theme-liquid)\x20.progress-container,\x20:host(.theme-liquid)\x20.action-zone,\x20:host(.theme-liquid)\x20.db-header\x20{\x20background:\x20transparent\x20!important;\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.15)\x20!important;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.oslo-clock,\x20:host(.dark-mode.theme-liquid)\x20.progress-container,\x20:host(.dark-mode.theme-liquid)\x20.action-zone,\x20:host(.dark-mode.theme-liquid)\x20.db-header\x20{\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.08)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.box\x20{\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2035%,\x20rgba(255,255,255,0.3))\x20!important;\x20backdrop-filter:\x20blur(12px);\x20-webkit-backdrop-filter:\x20blur(12px);\x20border:\x201px\x20solid\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2060%,\x20rgba(255,255,255,0.6));\x20color:\x20#172B4D\x20!important;\x20border-radius:\x208px;\x20box-shadow:\x200\x204px\x2012px\x20rgba(0,0,0,0.05),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.6);\x20transition:\x20all\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.box\x20{\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2040%,\x20rgba(0,0,0,0.4))\x20!important;\x20border:\x201px\x20solid\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2060%,\x20rgba(255,255,255,0.15));\x20color:\x20#ffffff\x20!important;\x20box-shadow:\x200\x204px\x2012px\x20rgba(0,0,0,0.3),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.15);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.box:hover\x20{\x20transform:\x20translateY(-1px)\x20scale(1.02);\x20box-shadow:\x200\x206px\x2016px\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2040%,\x20transparent),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.8);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.progress-details\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.3);\x20box-shadow:\x20inset\x200\x201px\x202px\x20rgba(255,\x20255,\x20255,\x200.6);\x20border-radius:\x208px;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.progress-details\x20{\x20background:\x20rgba(0,\x200,\x200,\x200.2)\x20!important;\x20border-color:\x20rgba(255,255,255,0.1);\x20box-shadow:\x20inset\x200\x201px\x202px\x20rgba(255,\x20255,\x20255,\x200.05);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.4);\x20box-shadow:\x200\x202px\x208px\x20rgba(0,0,0,0.05),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.8);\x20border-radius:\x208px;\x20position:\x20relative;\x20z-index:\x202;\x20transition:\x20all\x200.3s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.4)\x20!important;\x20transform:\x20translateY(-2px)\x20scale(1.05);\x20box-shadow:\x200\x206px\x2012px\x20rgba(0,0,0,0.1),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.05)\x20!important;\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.1);\x20box-shadow:\x200\x202px\x208px\x20rgba(0,0,0,0.2),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.15)\x20!important;\x20box-shadow:\x200\x206px\x2012px\x20rgba(0,0,0,0.4),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.25);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20DASHBOARD\x20RADAR\x20PANEL\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.dashboard-panel\x20{\x20width:\x20282px;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x2012px;\x20box-shadow:\x20var(--box-shadow);\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20display:\x20none;\x20flex-direction:\x20column;\x20overflow:\x20visible;\x20position:\x20relative;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-header\x20{\x20padding:\x2011px\x2012px;\x20font-size:\x2010px;\x20font-weight:\x20800;\x20text-align:\x20center;\x20background:\x20var(--header-bg);\x20color:\x20var(--text-primary);\x20border-bottom:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x2012px\x2012px\x200\x200;\x20letter-spacing:\x200.6px;\x20display:\x20flex;\x20justify-content:\x20space-between;\x20align-items:\x20center;\x20position:\x20relative;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-header\x20.btn-settings\x20{\x20position:\x20relative;\x20top:\x200;\x20left:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-filter-active::after\x20{\x20content:\x20\x27\x27;\x20position:\x20absolute;\x20top:\x201px;\x20right:\x201px;\x20width:\x206px;\x20height:\x206px;\x20border-radius:\x2050%;\x20background:\x20#EF4444;\x20box-shadow:\x200\x200\x200\x201.5px\x20var(--header-bg);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Popup\x20lọc\x20theo\x20màu\x20Deadline\x20-\x20neo\x20ngay\x20dưới\x20header,\x20không\x20bị\x20che\x20khuất\x20bởi\x20list\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-popup\x20{\x20display:\x20none;\x20position:\x20absolute;\x20bottom:\x20calc(100%\x20+\x208px);\x20right:\x208px;\x20width:\x20200px;\x20z-index:\x20999999;\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x2010px;\x20box-shadow:\x200\x2014px\x2030px\x20rgba(0,0,0,0.2);\x20padding:\x2010px;\x20text-align:\x20left;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-title\x20{\x20font-size:\x208.5px;\x20font-weight:\x20800;\x20color:\x20var(--text-label);\x20text-transform:\x20uppercase;\x20letter-spacing:\x200.5px;\x20margin-bottom:\x206px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-row\x20{\x20display:\x20flex;\x20align-items:\x20center;\x20gap:\x207px;\x20font-size:\x2010.5px;\x20font-weight:\x20600;\x20color:\x20var(--text-primary);\x20padding:\x205px\x204px;\x20border-radius:\x206px;\x20cursor:\x20pointer;\x20letter-spacing:\x20normal;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-row:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-row\x20input\x20{\x20width:\x2013px;\x20height:\x2013px;\x20cursor:\x20pointer;\x20margin:\x200;\x20flex-shrink:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-actions\x20{\x20display:\x20flex;\x20gap:\x206px;\x20margin-top:\x206px;\x20padding-top:\x206px;\x20border-top:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-actions\x20button\x20{\x20flex:\x201;\x20font-size:\x2010px;\x20font-weight:\x20700;\x20padding:\x205px;\x20border:\x20none;\x20border-radius:\x206px;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--btn-neutral-text);\x20cursor:\x20pointer;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-actions\x20button:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-list\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x209px;\x20padding:\x2010px;\x20max-height:\x20420px;\x20overflow-y:\x20auto;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-list::-webkit-scrollbar\x20{\x20width:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-list::-webkit-scrollbar-thumb\x20{\x20background:\x20var(--border-color);\x20border-radius:\x202px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Card\x20gộp\x20nhóm:\x20mỗi\x20hàng\x20là\x201\x20box\x20độc\x20lập,\x20tự\x20có\x20màu\x20nền\x20riêng\x20(không\x20bọc\x20chung\x201\x20khối\x20overflow:hidden\x20để\x20tránh\x20lỗi\x20co\x20rúm)\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-group\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-group-framed\x20{\x20border:\x201.5px\x20solid\x20var(--box-accent,\x20var(--border-color));\x20border-radius:\x2014px;\x20padding:\x206px;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-card-main\x20{\x20display:\x20flex;\x20align-items:\x20flex-start;\x20gap:\x2010px;\x20padding:\x2010px\x2012px;\x20min-height:\x2040px;\x20border-radius:\x2010px;\x20border-left:\x204px\x20solid\x20var(--box-accent,\x20transparent);\x20background:\x20var(--box-bg,\x20var(--bg-box));\x20color:\x20var(--box-color,\x20var(--text-primary));\x20box-shadow:\x200\x202px\x208px\x20rgba(9,\x2030,\x2066,\x200.10);\x20cursor:\x20pointer;\x20transition:\x20transform\x200.2s\x20ease,\x20box-shadow\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-card-main:hover\x20{\x20transform:\x20translateY(-1px);\x20box-shadow:\x200\x205px\x2014px\x20rgba(9,\x2030,\x2066,\x200.16);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-time\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20align-items:\x20center;\x20justify-content:\x20center;\x20min-width:\x2044px;\x20gap:\x202px;\x20padding-top:\x201px;\x20color:\x20var(--box-color,\x20var(--text-primary));\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-time-icon\x20{\x20font-size:\x2013px;\x20line-height:\x201;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-time-val\x20{\x20font-size:\x2011px;\x20font-weight:\x20800;\x20line-height:\x201.15;\x20white-space:\x20nowrap;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-info\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x203px;\x20flex:\x201;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-key\x20{\x20font-size:\x2011.5px;\x20font-weight:\x20800;\x20white-space:\x20nowrap;\x20overflow:\x20hidden;\x20text-overflow:\x20ellipsis;\x20display:\x20flex;\x20align-items:\x20center;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-key\x20span\x20{\x20font-weight:\x20600;\x20opacity:\x200.75;\x20font-size:\x2010px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-assignee\x20{\x20font-size:\x2010.5px;\x20font-weight:\x20600;\x20opacity:\x200.9;\x20line-height:\x201.3;\x20white-space:\x20normal;\x20word-break:\x20break-word;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-operator\x20{\x20font-size:\x2010px;\x20font-weight:\x20700;\x20opacity:\x200.85;\x20white-space:\x20nowrap;\x20overflow:\x20hidden;\x20text-overflow:\x20ellipsis;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-empty\x20{\x20text-align:\x20center;\x20padding:\x2012px;\x20font-size:\x2010.5px;\x20color:\x20var(--text-label);\x20font-weight:\x20600;\x20line-height:\x201.4;\x20word-break:\x20break-word;\x20white-space:\x20normal;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20SINGLE\x20ISSUE\x20BASE\x20PANEL\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel\x20{\x20width:\x20170px;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x206px;\x20box-shadow:\x20var(--box-shadow);\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20display:\x20flex;\x20flex-direction:\x20column;\x20overflow:\x20hidden;\x20transition:\x20width\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20transform\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20position:\x20relative;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20{\x20width:\x20220px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-container\x20{\x20padding-top:\x2012px;\x20padding-bottom:\x2010px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-track\x20{\x20height:\x2010px;\x20margin-top:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-interval\x20{\x20height:\x2014px;\x20top:\x20-2px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-marker,\x20.panel.zoomed\x20.marker-deadline\x20{\x20height:\x2016px;\x20top:\x20-3px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-label\x20{\x20display:\x20block;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-details\x20{\x20display:\x20flex;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20{\x20width:\x20auto;\x20min-width:\x2080px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20>\x20:not(.oslo-clock)\x20{\x20display:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.oslo-clock\x20{\x20border-bottom:\x20none;\x20padding:\x206px\x2012px;\x20flex-direction:\x20row;\x20gap:\x208px;\x20align-items:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.shift-text\x20{\x20gap:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.time-sub\x20{\x20display:\x20none;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize\x20{\x20position:\x20absolute;\x20top:\x204px;\x20right:\x204px;\x20background:\x20none;\x20border:\x20none;\x20font-size:\x2010px;\x20font-weight:\x20bold;\x20color:\x20var(--text-label);\x20cursor:\x20pointer;\x20padding:\x202px\x206px;\x20border-radius:\x203px;\x20z-index:\x2020;\x20transition:\x20background\x200.2s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-settings\x20{\x20position:\x20absolute;\x20top:\x204px;\x20left:\x204px;\x20background:\x20none;\x20border:\x20none;\x20font-size:\x2011px;\x20cursor:\x20pointer;\x20padding:\x202px\x206px;\x20border-radius:\x203px;\x20z-index:\x2020;\x20transition:\x20background\x200.2s;\x20color:\x20var(--text-label);\x20filter:\x20grayscale(1);\x20opacity:\x200.7;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-settings:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20filter:\x20grayscale(0);\x20opacity:\x201;}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.oslo-clock\x20{\x20position:\x20relative;\x20text-align:\x20center;\x20padding:\x208px\x200\x206px\x200;\x20background:\x20var(--header-bg);\x20color:\x20var(--text-primary);\x20border-bottom:\x201px\x20solid\x20var(--border-color);\x20overflow:\x20hidden;\x20display:\x20flex;\x20flex-direction:\x20column;\x20justify-content:\x20center;\x20line-height:\x201;\x20transition:\x20all\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.norway-flag\x20{\x20display:\x20inline-block;\x20width:\x2013px;\x20height:\x209.5px;\x20background:\x20url(\x22data:image/svg+xml;utf8,<svg\x20xmlns=\x27http://www.w3.org/2000/svg\x27\x20viewBox=\x270\x200\x2022\x2016\x27><rect\x20width=\x2722\x27\x20height=\x2716\x27\x20fill=\x27%23ba0c2f\x27/><g\x20fill=\x27%23fff\x27><rect\x20width=\x274\x27\x20height=\x2716\x27\x20x=\x276\x27/><rect\x20width=\x2722\x27\x20height=\x274\x27\x20y=\x276\x27/></g><g\x20fill=\x27%2300205b\x27><rect\x20width=\x272\x27\x20height=\x2716\x27\x20x=\x277\x27/><rect\x20width=\x2722\x27\x20height=\x272\x27\x20y=\x277\x27/></g></svg>\x22)\x20no-repeat\x20center/contain;\x20vertical-align:\x20-1px;\x20margin-right:\x203px;\x20border-radius:\x201px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-fill\x20{\x20position:\x20absolute;\x20bottom:\x200;\x20left:\x200;\x20height:\x202px;\x20background:\x20rgba(34,\x20160,\x20107,\x200.5);\x20width:\x200%;\x20z-index:\x201;\x20transition:\x20width\x201s\x20linear,\x20background\x200.5s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-text\x20{\x20position:\x20relative;\x20z-index:\x202;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-main\x20{\x20font-size:\x2010.5px;\x20font-weight:\x20800;\x20letter-spacing:\x200.5px;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-sub\x20{\x20font-size:\x209.5px;\x20font-weight:\x20600;\x20opacity:\x200.85;\x20letter-spacing:\x200px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.info-zone\x20{\x20padding:\x208px\x208px\x204px\x208px;\x20display:\x20flex;\x20flex-direction:\x20row;\x20gap:\x206px;\x20align-items:\x20stretch;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-left\x20{\x20flex:\x206.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-right\x20{\x20flex:\x203.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20min-width:\x200;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.label\x20{\x20font-size:\x208px;\x20color:\x20var(--text-label);\x20font-weight:\x20800;\x20text-transform:\x20uppercase;\x20margin-bottom:\x200px;\x20letter-spacing:\x200.2px;\x20white-space:\x20nowrap;\x20overflow:\x20visible;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box\x20{\x20background:\x20var(--box-bg,\x20var(--bg-box));\x20color:\x20var(--box-color,\x20var(--text-primary));\x20font-size:\x2012px;\x20font-weight:\x20800;\x20padding:\x206px\x208px;\x20border-radius:\x204px;\x20text-align:\x20left;\x20white-space:\x20nowrap;\x20display:\x20flex;\x20align-items:\x20center;\x20box-sizing:\x20border-box;\x20justify-content:\x20flex-start;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap\x20{\x20font-size:\x2011.5px;\x20font-weight:\x20700;\x20cursor:\x20pointer;\x20opacity:\x200.5;\x20transition:\x20all\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap.active-val\x20{\x20opacity:\x201;\x20font-weight:\x20800;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container\x20{\x20padding:\x204px\x208px\x2010px\x208px;\x20background:\x20var(--bg-panel);\x20display:\x20block;\x20border-bottom:\x201px\x20solid\x20transparent;\x20transition:\x20padding\x200.3s,\x20background\x200.2s;\x20cursor:\x20pointer;\x20user-select:\x20none;\x20-webkit-user-select:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container:hover\x20{\x20background:\x20var(--bg-action);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track\x20{\x20height:\x206px;\x20background:\x20var(--track-bg);\x20border-radius:\x203px;\x20position:\x20relative;\x20overflow:\x20visible;\x20margin-top:\x208px;\x20transition:\x20margin\x200.3s,\x20height\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track:first-child\x20{\x20margin-top:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-fill\x20{\x20background:\x20var(--box-bg,\x20#22A06B);\x20height:\x20100%;\x20width:\x200%;\x20border-radius:\x203px;\x20transition:\x20width\x200.6s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20background-color\x200.4s\x20ease;\x20position:\x20relative;\x20z-index:\x201;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.progress-fill\x20{\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2085%,\x20transparent)\x20!important;\x20box-shadow:\x200\x200\x208px\x20var(--box-bg),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.5);\x20border-radius:\x204px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-interval\x20{\x20position:\x20absolute;\x20top:\x20-2px;\x20height:\x2010px;\x20width:\x202px;\x20background:\x20var(--interval-color);\x20z-index:\x203;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20var(--marker-color);\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20#DE350B;\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-yellow\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20#FFC400;\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-red-warn\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20rgba(222,\x2053,\x2011,\x200.6);\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-label\x20{\x20position:\x20absolute;\x20font-size:\x208.5px;\x20font-weight:\x20700;\x20display:\x20none;\x20white-space:\x20nowrap;\x20background:\x20var(--bg-panel);\x20padding:\x201px\x203px;\x20border-radius:\x202px;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20.marker-label\x20{\x20top:\x20-14px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20.marker-label\x20{\x20top:\x2018px;\x20left:\x20auto;\x20right:\x200;\x20transform:\x20none;\x20color:\x20#DE350B;\x20padding-right:\x200;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-details\x20{\x20display:\x20none;\x20flex-direction:\x20column;\x20font-size:\x2010.5px;\x20margin-top:\x2012px;\x20gap:\x204px;\x20font-weight:\x20600;\x20padding:\x206px;\x20background:\x20var(--bg-box);\x20border-radius:\x204px;\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.det-row\x20{\x20display:\x20flex;\x20justify-content:\x20space-between;\x20align-items:\x20center;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.action-zone\x20{\x20padding:\x208px;\x20background:\x20var(--bg-action);\x20display:\x20flex;\x20gap:\x204px;\x20border-top:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool\x20{\x20flex:\x201;\x20height:\x2028px;\x20border:\x20none;\x20border-radius:\x204px;\x20font-weight:\x20700;\x20font-size:\x2012.5px;\x20cursor:\x20pointer;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--btn-neutral-text);\x20transition:\x20all\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20FARM\x20VIEW\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-box\x20{\x20display:\x20none;\x20padding:\x202px\x208px\x206px\x208px;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.farm-view\x20.farm-box\x20{\x20display:\x20block;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.farm-view\x20.progress-container\x20{\x20display:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-garden\x20{\x20position:\x20relative;\x20border-radius:\x208px\x208px\x200\x200;\x20overflow:\x20hidden;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-land\x20{\x20position:\x20relative;\x20height:\x205px;\x20background:\x20#8a5a36;\x20border-radius:\x200\x200\x206px\x206px;\x20overflow:\x20hidden;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-water\x20{\x20position:\x20absolute;\x20top:\x200;\x20bottom:\x200;\x20left:\x200;\x20transition:\x20width\x200.6s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-flag\x20{\x20position:\x20absolute;\x20top:\x200;\x20bottom:\x200;\x20width:\x202px;\x20margin-left:\x20-1px;\x20background:\x20#ffffff;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-info\x20{\x20position:\x20relative;\x20height:\x2013px;\x20margin-top:\x202px;\x20font-size:\x209px;\x20font-weight:\x20700;\x20line-height:\x2013px;\x20font-variant-numeric:\x20tabular-nums;\x20white-space:\x20nowrap;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-target\x20{\x20position:\x20absolute;\x20top:\x200;\x20transform:\x20translateX(-50%);\x20color:\x20var(--text-label);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-deadline\x20{\x20position:\x20absolute;\x20top:\x200;\x20right:\x200;\x20color:\x20#DE350B;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-hoe\x20{\x20transform-origin:\x202px\x20-13px;\x20animation:\x20farm-hoe\x201s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-dirt\x20{\x20animation:\x20farm-dirt\x201s\x20ease-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-drop\x20{\x20animation:\x20farm-drop\x200.9s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-truck\x20{\x20animation:\x20farm-truck\x200.5s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-hoe\x20{\x200%,\x20100%\x20{\x20transform:\x20rotate(-25deg);\x20}\x2050%\x20{\x20transform:\x20rotate(15deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-dirt\x20{\x20from\x20{\x20transform:\x20translate(0,\x200);\x20opacity:\x201;\x20}\x20to\x20{\x20transform:\x20translate(4px,\x20-8px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-drop\x20{\x20from\x20{\x20transform:\x20translate(0,\x200);\x20opacity:\x201;\x20}\x20to\x20{\x20transform:\x20translate(3px,\x209px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-truck\x20{\x20from\x20{\x20transform:\x20translateY(0);\x20}\x20to\x20{\x20transform:\x20translateY(-0.8px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-sway\x20{\x20transform-origin:\x2054px\x20108px;\x20animation:\x20farm-sway\x203s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-spark\x20{\x20animation:\x20farm-spark\x201.2s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fly\x20{\x20animation:\x20farm-fly\x209s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-wing\x20{\x20animation:\x20farm-spark\x200.35s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fall\x20{\x20animation:\x20farm-fall\x203.2s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-cloud\x20{\x20animation:\x20farm-cloud\x2014s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-sway\x20{\x200%,\x20100%\x20{\x20transform:\x20rotate(-4deg);\x20}\x2050%\x20{\x20transform:\x20rotate(4deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-spark\x20{\x200%,\x20100%\x20{\x20opacity:\x200.2;\x20}\x2050%\x20{\x20opacity:\x201;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-fly\x20{\x200%\x20{\x20transform:\x20translate(0,\x200);\x20}\x2033%\x20{\x20transform:\x20translate(40px,\x20-10px);\x20}\x2066%\x20{\x20transform:\x20translate(75px,\x206px);\x20}\x20100%\x20{\x20transform:\x20translate(115px,\x20-6px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-fall\x20{\x200%\x20{\x20transform:\x20translate(0,\x200);\x20opacity:\x201;\x20}\x20100%\x20{\x20transform:\x20translate(6px,\x2024px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-cloud\x20{\x20from\x20{\x20transform:\x20translateX(0);\x20}\x20to\x20{\x20transform:\x20translateX(60px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-wind\x20{\x20transform-origin:\x2054px\x20108px;\x20animation:\x20farm-wind\x205s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun\x20{\x20position:\x20absolute;\x20left:\x200;\x20top:\x200;\x20width:\x20100%;\x20height:\x20100%;\x20pointer-events:\x20none;\x20overflow:\x20hidden;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun\x20.water-btn,\x20.farm-fun\x20.pet-turn,\x20.farm-fun\x20.bug-wrap\x20{\x20pointer-events:\x20auto;\x20cursor:\x20pointer;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-plant\x20{\x20cursor:\x20pointer;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-shake\x20{\x20animation:\x20farm-shake\x200.8s\x20ease-in-out;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-pop\x20{\x20animation:\x20farm-pop\x200.8s\x20ease-out;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-cloud\x20{\x20animation:\x20fx-cloud\x203s\x20linear\x20forwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-rain\x20{\x20opacity:\x200;\x20animation:\x20fx-rain\x200.7s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-rise\x20{\x20opacity:\x200;\x20animation:\x20fx-rise\x201.4s\x20ease-out\x20forwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-drop\x20{\x20animation:\x20fx-drop\x200.9s\x20cubic-bezier(0.5,\x200,\x201,\x200.6)\x20forwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-wiggle\x20{\x20animation:\x20fx-wiggle\x200.6s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-move\x20.pet-leg\x20{\x20animation:\x20pet-leg\x200.7s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-tail\x20{\x20transform-box:\x20fill-box;\x20transform-origin:\x20bottom\x20right;\x20animation:\x20pet-leg\x201.2s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun\x20.pose-walk,\x20.farm-fun\x20.pose-sit,\x20.farm-fun\x20.pose-sleep,\x20.farm-fun\x20.pet-ball\x20{\x20display:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun[data-pose=\x22walk\x22]\x20.pose-walk,\x20.farm-fun[data-pose=\x22sit\x22]\x20.pose-sit,\x20.farm-fun[data-pose=\x22play\x22]\x20.pose-sit,\x20.farm-fun[data-pose=\x22sleep\x22]\x20.pose-sleep,\x20.farm-fun[data-pose=\x22play\x22]\x20.pet-ball\x20{\x20display:\x20inline;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-wing\x20{\x20transform-box:\x20fill-box;\x20transform-origin:\x20bottom;\x20animation:\x20farm-flap\x200.35s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-ball\x20{\x20animation:\x20pet-ball\x201.6s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20pet-ball\x20{\x200%,\x20100%\x20{\x20transform:\x20translate(0,\x200);\x20}\x2030%\x20{\x20transform:\x20translate(5px,\x20-7px);\x20}\x2060%\x20{\x20transform:\x20translate(8px,\x200);\x20}\x2080%\x20{\x20transform:\x20translate(3px,\x20-1px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-jump\x20{\x20animation:\x20pet-jump\x200.6s\x20ease-out\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-shake\x20{\x200%,\x20100%\x20{\x20transform:\x20rotate(0);\x20}\x2020%\x20{\x20transform:\x20rotate(-9deg);\x20}\x2040%\x20{\x20transform:\x20rotate(8deg);\x20}\x2060%\x20{\x20transform:\x20rotate(-6deg);\x20}\x2080%\x20{\x20transform:\x20rotate(3deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-pop\x20{\x2040%\x20{\x20transform:\x20scale(1.12);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-cloud\x20{\x20from\x20{\x20transform:\x20translateX(-10px);\x20}\x20to\x20{\x20transform:\x20translateX(170px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-rain\x20{\x20from\x20{\x20transform:\x20translateY(0);\x20opacity:\x201;\x20}\x20to\x20{\x20transform:\x20translateY(28px);\x20opacity:\x200.3;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-rise\x20{\x200%\x20{\x20opacity:\x200;\x20transform:\x20translateY(4px);\x20}\x2030%\x20{\x20opacity:\x201;\x20}\x20100%\x20{\x20opacity:\x200;\x20transform:\x20translateY(-12px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-drop\x20{\x2070%\x20{\x20transform:\x20translateY(22px);\x20opacity:\x201;\x20}\x2085%\x20{\x20transform:\x20translateY(19px);\x20}\x20100%\x20{\x20transform:\x20translateY(22px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-wiggle\x20{\x20from\x20{\x20transform:\x20translateX(-2px);\x20}\x20to\x20{\x20transform:\x20translateX(2px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20pet-leg\x20{\x20from\x20{\x20transform:\x20rotate(-12deg);\x20}\x20to\x20{\x20transform:\x20rotate(14deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20pet-jump\x20{\x2050%\x20{\x20transform:\x20translateY(-10px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-cheer\x20{\x20animation:\x20farm-cheer\x200.6s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-cheer\x20{\x20from\x20{\x20transform:\x20translateY(0);\x20}\x20to\x20{\x20transform:\x20translateY(-3px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-walk\x20{\x20animation:\x20farm-walk\x206s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-drive\x20{\x20animation:\x20farm-walk\x208s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-bird\x20{\x20animation:\x20farm-bird\x2011s\x20linear\x20infinite\x20backwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-flap\x20{\x20transform-box:\x20fill-box;\x20transform-origin:\x20center;\x20animation:\x20farm-flap\x200.4s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-wind\x20{\x200%,\x2055%,\x20100%\x20{\x20transform:\x20skewX(0deg);\x20}\x2065%\x20{\x20transform:\x20skewX(-9deg);\x20}\x2075%\x20{\x20transform:\x20skewX(3deg);\x20}\x2085%\x20{\x20transform:\x20skewX(-4deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-walk\x20{\x200%,\x20100%\x20{\x20transform:\x20translateX(0);\x20}\x2045%,\x2055%\x20{\x20transform:\x20translateX(-20px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-bird\x20{\x20from\x20{\x20transform:\x20translateX(-10px);\x20}\x20to\x20{\x20transform:\x20translateX(185px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-flap\x20{\x20from\x20{\x20transform:\x20scaleY(1);\x20}\x20to\x20{\x20transform:\x20scaleY(0.2);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-box[data-motion=\x22off\x22]\x20*:not(.farm-fx):not(.farm-shake):not(.farm-pop)\x20{\x20animation:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-box[data-motion=\x22off\x22]\x20.farm-fall\x20{\x20display:\x20none;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20FLOATING\x20SETTINGS\x20POP-UP\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-popup\x20{\x20display:\x20none;\x20position:\x20absolute;\x20bottom:\x20calc(100%\x20+\x2014px);\x20width:\x20220px;\x20z-index:\x20999999;\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20{\x20background:\x20var(--bg-panel);\x20padding:\x2014px;\x20border-radius:\x2012px;\x20box-sizing:\x20border-box;\x20width:\x20100%;\x20max-height:\x2080vh;\x20overflow-y:\x20auto;\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,0,0,0.25);\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x2012px;\x20border:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.setting-title\x20{\x20font-size:\x208.5px;\x20font-weight:\x20800;\x20color:\x20var(--text-label);\x20display:\x20block;\x20margin-bottom:\x204px;\x20text-transform:\x20uppercase;\x20letter-spacing:\x200.5px;\x20opacity:\x200.9;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20select\x20{\x20width:\x20100%;\x20padding:\x205px;\x20font-size:\x2011px;\x20border-radius:\x206px;\x20border:\x201px\x20solid\x20var(--border-color);\x20background:\x20var(--bg-box);\x20color:\x20var(--text-primary);\x20cursor:\x20pointer;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20select:focus\x20{\x20outline:\x20none;\x20border-color:\x20#0C66E4;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-save-cfg\x20{\x20padding:\x207px;\x20background:\x20#0C66E4;\x20color:\x20white;\x20border:\x20none;\x20border-radius:\x206px;\x20font-weight:\x20bold;\x20cursor:\x20pointer;\x20font-size:\x2011px;\x20transition:\x20background\x200.2s;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-save-cfg:hover\x20{\x20background:\x20#0052CC;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-cancel-cfg\x20{\x20padding:\x207px;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--text-primary);\x20border:\x20none;\x20border-radius:\x206px;\x20font-weight:\x20bold;\x20cursor:\x20pointer;\x20font-size:\x2011px;\x20transition:\x20background\x200.2s;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-cancel-cfg:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content::-webkit-scrollbar\x20{\x20width:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content::-webkit-scrollbar-thumb\x20{\x20background:\x20var(--border-color);\x20border-radius:\x202px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20';
        _0x4c06ff[_0x291f17(0x1b9)](_0x16f97c);
        const _0x42d58e = document[_0x291f17(0x2dc)]('div');
        _0x42d58e[_0x291f17(0x316)] = _0x291f17(0x384);
        _0x42d58e['id'] = _0x291f17(0x2fb);
        const _0x2cf0da = document[_0x291f17(0x2dc)](_0x291f17(0x2cc));
        _0x2cf0da['className'] = _0x291f17(0x3b6);
        const _0x27d1ed = document['createElement']('button');
        _0x27d1ed[_0x291f17(0x316)] = _0x291f17(0x8d);
        _0x27d1ed[_0x291f17(0x370)] = '⚙️';
        _0x27d1ed[_0x291f17(0x3c2)] = _0x291f17(0x3ba);
        _0x27d1ed[_0x291f17(0x3bf)](_0x291f17(0x2da), _0x1a3532 => {
            const _0x4c5755 = _0x291f17;
            _0x1a3532['stopPropagation']();
            const _0x20befe = _0x4c06ff[_0x4c5755(0x3a1)](_0x4c5755(0x2f8));
            const _0x19635d = _0x4c06ff['getElementById'](_0x4c5755(0x2c8));
            if (_0x19635d)
                _0x19635d['style'][_0x4c5755(0x3b3)] = _0x4c5755(0x3ca);
            const _0x5e0cdc = _0x4c06ff['getElementById'](_0x4c5755(0x1f6));
            if (_0x5e0cdc)
                _0x5e0cdc[_0x4c5755(0x265)][_0x4c5755(0x3b3)] = _0x4c5755(0x3ca);
            if (_0x20befe) {
                _0x20befe[_0x4c5755(0x265)][_0x4c5755(0x3b3)] = _0x20befe[_0x4c5755(0x265)][_0x4c5755(0x3b3)] === 'block' ? _0x4c5755(0x3ca) : 'block';
                _0x4c06ff[_0x4c5755(0x3a1)](_0x4c5755(0xca))[_0x4c5755(0x35c)] = _0x429131[_0x4c5755(0x22b)];
                _0x4c06ff[_0x4c5755(0x3a1)](_0x4c5755(0x1ac))['value'] = _0x429131['scale'][_0x4c5755(0x12d)]();
                _0x4c06ff['getElementById'](_0x4c5755(0x96))['value'] = _0x429131[_0x4c5755(0x1c4)] || _0x4c5755(0x399);
                _0x4c06ff['getElementById'](_0x4c5755(0x241))[_0x4c5755(0x169)] = !!_0x429131[_0x4c5755(0x16c)];
            }
        });
        const _0x4be32c = document[_0x291f17(0x2dc)](_0x291f17(0x2ed));
        _0x4be32c['innerText'] = _0x291f17(0x1f0);
        const _0x4b58df = document['createElement'](_0x291f17(0x2f3));
        _0x4b58df[_0x291f17(0x316)] = _0x291f17(0x8d);
        _0x4b58df['id'] = _0x291f17(0x1c1);
        _0x4b58df[_0x291f17(0x3c2)] = _0x291f17(0x350);
        _0x4b58df[_0x291f17(0x18f)] = _0x291f17(0x86);
        _0x4b58df[_0x291f17(0x3bf)]('click', _0x3a1621 => {
            const _0x4c83a6 = _0x291f17;
            _0x3a1621['stopPropagation']();
            const _0x401764 = _0x4c06ff[_0x4c83a6(0x3a1)]('mr-settings-popup');
            if (_0x401764)
                _0x401764[_0x4c83a6(0x265)][_0x4c83a6(0x3b3)] = _0x4c83a6(0x3ca);
            const _0x4d1103 = _0x4c06ff[_0x4c83a6(0x3a1)]('mr-filter-popup');
            if (_0x4d1103)
                _0x4d1103[_0x4c83a6(0x265)][_0x4c83a6(0x3b3)] = _0x4d1103[_0x4c83a6(0x265)][_0x4c83a6(0x3b3)] === 'block' ? _0x4c83a6(0x3ca) : _0x4c83a6(0x24a);
        });
        _0x2cf0da[_0x291f17(0x1b9)](_0x27d1ed);
        _0x2cf0da[_0x291f17(0x1b9)](_0x4be32c);
        _0x2cf0da[_0x291f17(0x1b9)](_0x4b58df);
        const _0x373b0a = document[_0x291f17(0x2dc)](_0x291f17(0x2cc));
        _0x373b0a[_0x291f17(0x316)] = _0x291f17(0x29b);
        _0x373b0a['id'] = 'mr-filter-popup';
        _0x373b0a['innerHTML'] = _0x291f17(0x371);
        _0x373b0a[_0x291f17(0x3bf)](_0x291f17(0x2da), _0x5a8fbd => _0x5a8fbd[_0x291f17(0xb8)]());
        _0x373b0a[_0x291f17(0x3f6)]('.filter-check')[_0x291f17(0xc6)](_0xb6b2ac => {
            const _0x40511b = _0x291f17;
            _0xb6b2ac[_0x40511b(0x3bf)](_0x40511b(0xcd), () => {
                const _0x5cb805 = _0x40511b;
                _0x26ec9a[_0xb6b2ac['dataset'][_0x5cb805(0x418)]] = _0xb6b2ac[_0x5cb805(0x169)];
                _0xfd5c1b();
                _0x525379(Date[_0x5cb805(0x1ef)]());
            });
        });
        _0x373b0a['querySelector'](_0x291f17(0x380))[_0x291f17(0x3bf)](_0x291f17(0x2da), _0x27f89d => {
            const _0x5f412a = _0x291f17;
            _0x27f89d[_0x5f412a(0xb8)]();
            Object[_0x5f412a(0x1e3)](_0x26ec9a)[_0x5f412a(0xc6)](_0x20be57 => _0x26ec9a[_0x20be57] = !![]);
            _0x373b0a[_0x5f412a(0x3f6)](_0x5f412a(0x2d9))[_0x5f412a(0xc6)](_0x4e768e => {
                _0x4e768e['checked'] = !![];
            });
            _0xfd5c1b();
            _0x525379(Date[_0x5f412a(0x1ef)]());
        });
        _0x373b0a['querySelector'](_0x291f17(0x178))[_0x291f17(0x3bf)](_0x291f17(0x2da), _0x4c8b2c => {
            const _0x2f2d12 = _0x291f17;
            _0x4c8b2c[_0x2f2d12(0xb8)]();
            Object[_0x2f2d12(0x1e3)](_0x26ec9a)[_0x2f2d12(0xc6)](_0x531e77 => _0x26ec9a[_0x531e77] = ![]);
            _0x373b0a[_0x2f2d12(0x3f6)](_0x2f2d12(0x2d9))[_0x2f2d12(0xc6)](_0x195964 => {
                const _0x3672f1 = _0x2f2d12;
                _0x195964[_0x3672f1(0x169)] = ![];
            });
            _0xfd5c1b();
            _0x525379(Date[_0x2f2d12(0x1ef)]());
        });
        _0x2cf0da['appendChild'](_0x373b0a);
        const _0xcfa762 = document['createElement'](_0x291f17(0x2cc));
        _0xcfa762[_0x291f17(0x316)] = 'db-list';
        _0xcfa762['id'] = _0x291f17(0x141);
        _0x42d58e['appendChild'](_0x2cf0da);
        _0x42d58e[_0x291f17(0x1b9)](_0xcfa762);
        _0x4c06ff[_0x291f17(0x1b9)](_0x42d58e);
        const _0x134bed = document['createElement']('div');
        _0x134bed[_0x291f17(0x316)] = _0x291f17(0x17e);
        if (_0x429131[_0x291f17(0x16c)])
            _0x134bed[_0x291f17(0x3b9)][_0x291f17(0x105)](_0x291f17(0x3f0));
        const _0x1be83f = document['createElement'](_0x291f17(0x2cc));
        _0x1be83f['id'] = _0x291f17(0x331);
        _0x1be83f[_0x291f17(0x316)] = _0x291f17(0x23c);
        const _0x2144a2 = document['createElement'](_0x291f17(0x2f3));
        _0x2144a2[_0x291f17(0x316)] = _0x291f17(0x8d);
        _0x2144a2[_0x291f17(0x370)] = '⚙️';
        _0x2144a2[_0x291f17(0x3c2)] = 'Display\x20Settings';
        _0x2144a2[_0x291f17(0x3bf)](_0x291f17(0x2da), _0x30efe9 => {
            const _0x61b3d = _0x291f17;
            _0x30efe9[_0x61b3d(0xb8)]();
            const _0x29b5c8 = _0x4c06ff[_0x61b3d(0x3a1)](_0x61b3d(0x2f8));
            if (_0x29b5c8) {
                _0x29b5c8[_0x61b3d(0x265)][_0x61b3d(0x3b3)] = _0x29b5c8[_0x61b3d(0x265)][_0x61b3d(0x3b3)] === _0x61b3d(0x24a) ? _0x61b3d(0x3ca) : _0x61b3d(0x24a);
                _0x4c06ff['getElementById'](_0x61b3d(0xca))[_0x61b3d(0x35c)] = _0x429131[_0x61b3d(0x22b)];
                _0x4c06ff[_0x61b3d(0x3a1)]('opt-scale')[_0x61b3d(0x35c)] = _0x429131['scale']['toString']();
                _0x4c06ff[_0x61b3d(0x3a1)](_0x61b3d(0x96))[_0x61b3d(0x35c)] = _0x429131['theme'] || _0x61b3d(0x399);
                _0x4c06ff[_0x61b3d(0x3a1)](_0x61b3d(0x241))[_0x61b3d(0x169)] = !!_0x429131['alwaysExpand'];
            }
        });
        _0x2144a2['addEventListener']('click', () => {
            const _0x1e6b40 = _0x291f17;
            _0x4c06ff[_0x1e6b40(0x3a1)](_0x1e6b40(0x2c8))[_0x1e6b40(0x265)]['display'] = 'none';
        });
        _0x1be83f[_0x291f17(0x1b9)](_0x2144a2);
        const _0x36c957 = document[_0x291f17(0x2dc)](_0x291f17(0x2f3));
        _0x36c957['className'] = _0x291f17(0x8d);
        _0x36c957['style']['left'] = _0x291f17(0x84);
        _0x36c957[_0x291f17(0x370)] = '🌱';
        _0x36c957[_0x291f17(0x3c2)] = _0x291f17(0x29c);
        _0x36c957[_0x291f17(0x3bf)]('click', _0xaa5b09 => {
            const _0x323ab9 = _0x291f17;
            _0xaa5b09[_0x323ab9(0xb8)]();
            const _0x2546da = _0x4c06ff['getElementById'](_0x323ab9(0x2c8));
            _0x4c06ff['getElementById']('mr-settings-popup')[_0x323ab9(0x265)]['display'] = _0x323ab9(0x3ca);
            _0x2546da[_0x323ab9(0x265)][_0x323ab9(0x3b3)] = _0x2546da['style'][_0x323ab9(0x3b3)] === _0x323ab9(0x24a) ? 'none' : 'block';
            _0x4c06ff['getElementById'](_0x323ab9(0x297))[_0x323ab9(0x35c)] = _0x429131['view'] || 'bar';
            _0x4c06ff[_0x323ab9(0x3a1)](_0x323ab9(0x327))[_0x323ab9(0x35c)] = _0x429131[_0x323ab9(0x134)] || _0x323ab9(0x116);
            _0x4c06ff[_0x323ab9(0x3a1)](_0x323ab9(0x1f2))['value'] = _0x429131[_0x323ab9(0x288)] || _0x323ab9(0x16b);
            _0x4c06ff[_0x323ab9(0x3a1)](_0x323ab9(0xe8))[_0x323ab9(0x35c)] = _0x429131[_0x323ab9(0x2ae)] || 'on';
            _0x4c06ff[_0x323ab9(0x3a1)](_0x323ab9(0x16d))[_0x323ab9(0x35c)] = _0x429131[_0x323ab9(0x280)] || _0x323ab9(0x195);
        });
        _0x1be83f[_0x291f17(0x1b9)](_0x36c957);
        const _0x1e8a18 = document['createElement']('button');
        _0x1e8a18[_0x291f17(0x316)] = _0x291f17(0x10c);
        _0x1e8a18[_0x291f17(0x370)] = '—';
        _0x1e8a18[_0x291f17(0x3c2)] = _0x291f17(0x2d1);
        _0x1e8a18[_0x291f17(0x3bf)](_0x291f17(0x2da), _0x5be272 => {
            const _0x4af72f = _0x291f17;
            _0x5be272[_0x4af72f(0xb8)]();
            _0x134bed[_0x4af72f(0x3b9)][_0x4af72f(0x238)](_0x4af72f(0x2a7));
            _0x1e8a18[_0x4af72f(0x370)] = _0x134bed['classList'][_0x4af72f(0x218)]('minimized') ? '🗖' : '—';
        });
        _0x1be83f[_0x291f17(0x1b9)](_0x1e8a18);
        _0x1be83f[_0x291f17(0x416)](_0x291f17(0x101), '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-fill\x22\x20id=\x22mr-shift-fill\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-text\x22\x20id=\x22mr-shift-text\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-sub\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20');
        _0x134bed['appendChild'](_0x1be83f);
        const _0xe520c5 = document[_0x291f17(0x2dc)](_0x291f17(0x2cc));
        _0xe520c5['className'] = _0x291f17(0x276);
        const _0x5325ed = document[_0x291f17(0x2dc)](_0x291f17(0x2cc));
        _0x5325ed[_0x291f17(0x316)] = _0x291f17(0x397);
        _0x5325ed[_0x291f17(0x18f)] = _0x291f17(0x9b);
        const _0x327b1c = document[_0x291f17(0x2dc)](_0x291f17(0x2cc));
        _0x327b1c['id'] = 'mr-timer';
        _0x327b1c['className'] = _0x291f17(0x89);
        _0x327b1c[_0x291f17(0x370)] = 'Loading...';
        _0x5325ed[_0x291f17(0x1b9)](_0x327b1c);
        _0xe520c5[_0x291f17(0x1b9)](_0x5325ed);
        const _0x1cb09c = document[_0x291f17(0x2dc)]('div');
        _0x1cb09c[_0x291f17(0x316)] = 'stat-right';
        _0x1cb09c[_0x291f17(0x18f)] = _0x291f17(0x35d);
        const _0x58e5b4 = document[_0x291f17(0x2dc)]('div');
        _0x58e5b4['id'] = _0x291f17(0x398);
        _0x58e5b4[_0x291f17(0x316)] = _0x291f17(0x184);
        _0x58e5b4[_0x291f17(0x3c2)] = 'Click\x20to\x20toggle';
        _0x58e5b4[_0x291f17(0x370)] = '--';
        _0x58e5b4[_0x291f17(0x3bf)](_0x291f17(0x2da), _0x12722a => {
            const _0x45b193 = _0x291f17;
            _0x12722a['stopPropagation']();
            _0x58e5b4[_0x45b193(0x3b9)]['toggle'](_0x45b193(0x31f));
        });
        _0x1cb09c[_0x291f17(0x1b9)](_0x58e5b4);
        _0xe520c5[_0x291f17(0x1b9)](_0x1cb09c);
        _0x134bed[_0x291f17(0x1b9)](_0xe520c5);
        const _0x2665af = document[_0x291f17(0x2dc)](_0x291f17(0x2cc));
        _0x2665af['className'] = _0x291f17(0xc7);
        _0x2665af['title'] = _0x429131[_0x291f17(0x16c)] ? _0x291f17(0x1aa) : 'Click\x20to\x20Toggle\x20Timeline\x20(Auto-close\x207s)';
        _0x2665af[_0x291f17(0x18f)] = _0x291f17(0x3dc);
        const _0x18dffd = (_0x462697 = ![]) => {
            const _0x1c64b4 = _0x291f17;
            if (_0x429131[_0x1c64b4(0x16c)])
                return;
            if (_0x462697 || _0x134bed[_0x1c64b4(0x3b9)][_0x1c64b4(0x218)](_0x1c64b4(0x3f0))) {
                _0x134bed['classList'][_0x1c64b4(0x3a2)](_0x1c64b4(0x3f0));
                if (_0x4fc532) {
                    clearTimeout(_0x4fc532);
                    _0x4fc532 = null;
                }
            } else {
                _0x134bed[_0x1c64b4(0x3b9)][_0x1c64b4(0x105)](_0x1c64b4(0x3f0));
                if (_0x4fc532)
                    clearTimeout(_0x4fc532);
                _0x4fc532 = setTimeout(() => {
                    _0x18dffd(!![]);
                }, 0x1b58);
            }
        };
        _0x2665af[_0x291f17(0x3bf)]('click', _0x20fa88 => {
            const _0x362b3e = _0x291f17;
            _0x20fa88[_0x362b3e(0xb8)]();
            _0x18dffd();
        });
        _0x134bed[_0x291f17(0x1b9)](_0x2665af);
        const _0x5b73a9 = document[_0x291f17(0x2dc)]('div');
        _0x5b73a9[_0x291f17(0x316)] = _0x291f17(0x347);
        _0x5b73a9['id'] = _0x291f17(0x3ff);
        _0x5b73a9[_0x291f17(0x3bf)]('click', _0x48ef2e => {
            const _0x56102d = _0x291f17;
            const _0x4dfe8b = _0x48ef2e[_0x56102d(0x34e)][_0x56102d(0x264)] && _0x48ef2e[_0x56102d(0x34e)][_0x56102d(0x264)](_0x56102d(0x1dc));
            if (_0x4dfe8b && _0x429131[_0x56102d(0x2ae)] !== _0x56102d(0x12b)) {
                _0x48ef2e[_0x56102d(0xb8)]();
                _0x20a6cc(_0x4dfe8b);
            }
        });
        _0x134bed[_0x291f17(0x1b9)](_0x5b73a9);
        const _0x591399 = document['createElement']('div');
        _0x591399[_0x291f17(0x316)] = 'action-zone';
        const _0x5a218e = _0x73f5cd('U', _0x291f17(0x3bc), () => _0x145dc6('U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery', ![]), () => _0x16d133(_0x291f17(0x205), ![]), () => _0x145dc6(_0x291f17(0x205), !![]));
        const _0xda8807 = _0x73f5cd('Z', _0x291f17(0x3bc), () => _0x145dc6(_0x291f17(0x2ce), ![]), () => _0x16d133(_0x291f17(0x2ce), ![]), () => _0x145dc6(_0x291f17(0x2ce), !![]));
        const _0x2aadc8 = _0x73f5cd('S', _0x291f17(0x10d), _0x268689, _0x4ca12e);
        _0x591399[_0x291f17(0x1b9)](_0x5a218e);
        _0x591399[_0x291f17(0x1b9)](_0xda8807);
        _0x591399[_0x291f17(0x1b9)](_0x2aadc8);
        _0x134bed[_0x291f17(0x1b9)](_0x591399);
        const _0x41a214 = document[_0x291f17(0x2dc)]('div');
        _0x41a214[_0x291f17(0x316)] = _0x291f17(0x202);
        _0x41a214['id'] = _0x291f17(0x2f8);
        _0x41a214['innerHTML'] = '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22settings-content\x22\x20id=\x22mr-settings-content\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Theme\x20UI:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-theme\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22default\x22>Solid\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22iridescent\x22>Iridescent\x20Glass</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22liquid\x22>Apple\x20Liquid\x20Glass</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Tool\x20Position:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-pos\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22right\x22>Right\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22left\x22>Left</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Scale:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-scale\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x220.9\x22>Small\x20(90%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x221\x22>Default\x20(100%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x221.2\x22>Large\x20(120%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x202px;\x20display:\x20flex;\x20align-items:\x20center;\x20gap:\x206px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<input\x20type=\x22checkbox\x22\x20id=\x22opt-expand\x22\x20style=\x22margin:\x200;\x20cursor:\x20pointer;\x20width:\x2012px;\x20height:\x2012px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20for=\x22opt-expand\x22\x20style=\x22margin:\x200;\x20cursor:\x20pointer;\x20display:\x20inline;\x20text-transform:\x20none;\x20font-weight:\x20600;\x20font-size:\x2010.5px;\x20color:\x20var(--text-primary);\x22>Always\x20expand\x20timeline</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;\x20gap:\x206px;\x20margin-top:\x204px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-save-cfg\x22\x20id=\x22btn-save-cfg\x22\x20style=\x22flex:\x201;\x22>Save</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-cancel-cfg\x22\x20id=\x22btn-cancel-cfg\x22\x20style=\x22flex:\x201;\x22>Cancel</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20';
        _0x4c06ff['appendChild'](_0x41a214);
        const _0x434043 = document[_0x291f17(0x2dc)](_0x291f17(0x2cc));
        _0x434043[_0x291f17(0x316)] = _0x291f17(0x202);
        _0x434043['id'] = 'mr-farm-popup';
        _0x434043[_0x291f17(0x18f)] = _0x291f17(0x35a)['concat'](Object[_0x291f17(0x201)](_0x5d9414)[_0x291f17(0x1d3)](([_0x19b260, _0x5987b2]) => _0x291f17(0x317)[_0x291f17(0x214)](_0x19b260, '\x22>')[_0x291f17(0x214)](_0x5987b2, '</option>'))[_0x291f17(0x362)](''), '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;\x20gap:\x206px;\x20margin-top:\x204px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-save-cfg\x22\x20id=\x22btn-save-farm\x22\x20style=\x22flex:\x201;\x22>Save</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-cancel-cfg\x22\x20id=\x22btn-cancel-farm\x22\x20style=\x22flex:\x201;\x22>Cancel</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20');
        _0x434043['addEventListener'](_0x291f17(0x2da), _0x385345 => _0x385345[_0x291f17(0xb8)]());
        _0x434043[_0x291f17(0x265)][_0x291f17(0x222)] = _0x429131['position'] === 'left' ? '0' : _0x291f17(0x8b);
        _0x434043[_0x291f17(0x265)]['right'] = _0x429131[_0x291f17(0x22b)] === _0x291f17(0x222) ? _0x291f17(0x8b) : '0';
        _0x4c06ff[_0x291f17(0x1b9)](_0x434043);
        _0x4c06ff['appendChild'](_0x134bed);
        if (_0x429131['position'] === _0x291f17(0x222)) {
            _0x41a214[_0x291f17(0x265)][_0x291f17(0x15c)] = _0x291f17(0x8b);
            _0x41a214['style'][_0x291f17(0x222)] = '0';
        } else {
            _0x41a214['style'][_0x291f17(0x222)] = _0x291f17(0x8b);
            _0x41a214[_0x291f17(0x265)][_0x291f17(0x15c)] = '0';
        }
        _0x4c06ff[_0x291f17(0x3a1)]('btn-save-cfg')[_0x291f17(0x3bf)]('click', _0x368350 => {
            const _0x9abe4 = _0x291f17;
            _0x368350['stopPropagation']();
            const _0x42220d = _0x4c06ff[_0x9abe4(0x3a1)](_0x9abe4(0xca))[_0x9abe4(0x35c)];
            const _0x1cf3ed = parseFloat(_0x4c06ff[_0x9abe4(0x3a1)](_0x9abe4(0x1ac))[_0x9abe4(0x35c)]);
            const _0x4035cd = _0x4c06ff['getElementById'](_0x9abe4(0x241))['checked'];
            const _0x11fdb7 = _0x4c06ff[_0x9abe4(0x3a1)]('opt-theme')[_0x9abe4(0x35c)];
            _0x4c06ff[_0x9abe4(0x3a1)](_0x9abe4(0x2f8))[_0x9abe4(0x265)][_0x9abe4(0x3b3)] = _0x9abe4(0x3ca);
            _0x58f684({
                'position': _0x42220d,
                'scale': _0x1cf3ed,
                'alwaysExpand': _0x4035cd,
                'theme': _0x11fdb7
            });
        });
        _0x4c06ff['getElementById'](_0x291f17(0x1b5))[_0x291f17(0x3bf)](_0x291f17(0x2da), _0x57df5d => {
            const _0x5e777a = _0x291f17;
            _0x57df5d[_0x5e777a(0xb8)]();
            _0x434043[_0x5e777a(0x265)]['display'] = _0x5e777a(0x3ca);
            _0x58f684({
                'view': _0x4c06ff[_0x5e777a(0x3a1)]('opt-view')[_0x5e777a(0x35c)],
                'crop': _0x4c06ff[_0x5e777a(0x3a1)](_0x5e777a(0x327))['value'],
                'motion': _0x4c06ff[_0x5e777a(0x3a1)](_0x5e777a(0x1f2))[_0x5e777a(0x35c)],
                'fun': _0x4c06ff[_0x5e777a(0x3a1)](_0x5e777a(0xe8))[_0x5e777a(0x35c)],
                'pet': _0x4c06ff[_0x5e777a(0x3a1)](_0x5e777a(0x16d))[_0x5e777a(0x35c)]
            });
        });
        _0x4c06ff[_0x291f17(0x3a1)](_0x291f17(0x9e))[_0x291f17(0x3bf)](_0x291f17(0x2da), _0x3981d4 => {
            const _0x33e148 = _0x291f17;
            _0x3981d4[_0x33e148(0xb8)]();
            _0x434043['style'][_0x33e148(0x3b3)] = _0x33e148(0x3ca);
        });
        _0x4c06ff['getElementById'](_0x291f17(0x100))[_0x291f17(0x3bf)]('click', _0x118e17 => {
            const _0x2f5cd6 = _0x291f17;
            _0x118e17[_0x2f5cd6(0xb8)]();
            _0x4c06ff[_0x2f5cd6(0x3a1)](_0x2f5cd6(0x2f8))['style'][_0x2f5cd6(0x3b3)] = 'none';
        });
        _0x4c06ff['getElementById'](_0x291f17(0x2af))[_0x291f17(0x3bf)]('click', _0x55b605 => _0x55b605[_0x291f17(0xb8)]());
    }
    function _0x73f5cd(_0x13ad1b, _0x4da03d, _0x2e99ee, _0x2759c6, _0x2bfcac = null) {
        const _0x470c15 = _0x460b4d;
        const _0x6987aa = document[_0x470c15(0x2dc)](_0x470c15(0x2f3));
        _0x6987aa[_0x470c15(0x316)] = _0x470c15(0xa7);
        _0x6987aa['innerHTML'] = _0x13ad1b;
        _0x6987aa[_0x470c15(0x27d)][_0x470c15(0x3ab)] = _0x13ad1b;
        _0x6987aa[_0x470c15(0x3c2)] = ''[_0x470c15(0x214)](_0x4da03d, _0x470c15(0x40d))[_0x470c15(0x214)](_0x13ad1b, '\x20(nhấn\x202\x20lần\x20=\x20double-click)')[_0x470c15(0x214)](_0x2bfcac ? _0x470c15(0x3b4)[_0x470c15(0x214)](_0x13ad1b, _0x470c15(0x2fa)) : '');
        let _0x353821 = null;
        _0x6987aa['addEventListener'](_0x470c15(0x2da), _0x55badd => {
            const _0x361bdb = _0x470c15;
            _0x55badd[_0x361bdb(0xb8)]();
            _0x55badd[_0x361bdb(0x40c)]();
            if (_0x353821)
                clearTimeout(_0x353821);
            _0x353821 = setTimeout(() => {
                _0x2e99ee();
            }, 0xfa);
        });
        _0x6987aa['addEventListener']('dblclick', _0x124dc6 => {
            const _0x355ddb = _0x470c15;
            _0x124dc6['stopPropagation']();
            _0x124dc6[_0x355ddb(0x40c)]();
            if (_0x353821)
                clearTimeout(_0x353821);
            _0x2759c6();
        });
        if (_0x2bfcac) {
            _0x6987aa['addEventListener']('contextmenu', _0x2745a5 => {
                const _0x5e5fd3 = _0x470c15;
                _0x2745a5[_0x5e5fd3(0xb8)]();
                _0x2745a5['preventDefault']();
                _0x2bfcac();
            });
        }
        return _0x6987aa;
    }
    function _0x2174f5(_0x3fa2e5, _0xe47e59 = ![]) {
        const _0xb34db2 = _0x460b4d;
        if (!_0x38ea24)
            return null;
        let _0x1eb72c = [_0x3fa2e5];
        const _0x3f800f = _0x1bb1a6(_0x38ea24);
        _0x1eb72c[_0xb34db2(0x28e)](_0x3f800f[_0xb34db2(0x338)]);
        _0x1eb72c[_0xb34db2(0x28e)](_0x3f800f[_0xb34db2(0x1c7)]);
        _0x1eb72c['push'](_0x3f800f[_0xb34db2(0x2c6)]);
        if (_0xd2ab1)
            _0x1eb72c['push'](_0xd2ab1);
        if (_0xb67b8f && !_0xe47e59)
            _0x1eb72c['push'](_0xb67b8f);
        return _0x1eb72c['join']('\x5c');
    }
    function _0x145dc6(_0x50d1fb, _0x38557d = ![]) {
        const _0x627a4e = _0x460b4d;
        const _0x17307b = _0x2174f5(_0x50d1fb, _0x38557d);
        if (!_0x17307b)
            return;
        const _0xaa711c = /OPR\//i[_0x627a4e(0x187)](navigator[_0x627a4e(0x119)]) || /Opera/i[_0x627a4e(0x187)](navigator[_0x627a4e(0x119)]);
        if (_0xaa711c) {
            const _0x1f81be = document[_0x627a4e(0x2dc)]('a');
            _0x1f81be[_0x627a4e(0x146)] = _0x627a4e(0x9d) + encodeURIComponent(_0x17307b);
            _0x1f81be['target'] = _0x627a4e(0x33e);
            _0x1f81be[_0x627a4e(0x106)] = _0x627a4e(0x33b);
            document[_0x627a4e(0x173)]['appendChild'](_0x1f81be);
            _0x1f81be[_0x627a4e(0x2da)]();
            setTimeout(() => _0x1f81be[_0x627a4e(0x3a2)](), 0x1f4);
        } else {
            let _0x2c3d88 = document['getElementById'](_0x627a4e(0x109));
            if (!_0x2c3d88) {
                _0x2c3d88 = document['createElement'](_0x627a4e(0x11e));
                _0x2c3d88['id'] = _0x627a4e(0x109);
                _0x2c3d88[_0x627a4e(0x265)][_0x627a4e(0x3b3)] = 'none';
                document[_0x627a4e(0x173)]['appendChild'](_0x2c3d88);
            }
            _0x2c3d88['src'] = _0x627a4e(0x406);
            setTimeout(() => {
                const _0x4e4256 = _0x627a4e;
                _0x2c3d88[_0x4e4256(0x3e2)] = _0x4e4256(0x9d) + encodeURIComponent(_0x17307b);
            }, 0x32);
        }
        _0x460f9e(_0x627a4e(0x379));
    }
    function _0x16d133(_0x44ec09, _0x581af0 = ![]) {
        const _0x34b649 = _0x460b4d;
        const _0x3b075c = _0x2174f5(_0x44ec09, _0x581af0);
        if (_0x3b075c) {
            navigator[_0x34b649(0x1d4)][_0x34b649(0x1a2)](_0x3b075c)['then'](() => _0x460f9e(_0x34b649(0x234)));
        }
    }
    function _0x268689() {
        const _0x30296a = _0x460b4d;
        let _0x4e36e7 = _0x30296a(0x95);
        let _0x769b49 = '🟢';
        if (_0x340b7b) {
            const _0x1a9b2d = _0x1bb1a6(_0x340b7b);
            let _0x517fcc = Math[_0x30296a(0x15a)]((_0x340b7b[_0x30296a(0x426)]() - Date[_0x30296a(0x1ef)]()) / 0xea60);
            let _0x178768 = _0x517fcc < 0x0 ? 0x0 : _0x517fcc;
            let _0xfceb2 = Math['floor'](_0x178768 / 0x3c);
            let _0x32f82d = _0x178768 % 0x3c;
            let _0x45bc80 = '('[_0x30296a(0x214)](_0xfceb2 > 0x0 ? _0xfceb2 + 'h\x20' : '')[_0x30296a(0x214)](_0x32f82d, _0x30296a(0x87));
            if (_0x178768 > 0x3c)
                _0x769b49 = '🟢';
            else if (_0x178768 > 0x1e)
                _0x769b49 = '🟡';
            else
                _0x769b49 = '🔴';
            _0x4e36e7 = ''[_0x30296a(0x214)](_0x1a9b2d[_0x30296a(0x1e7)], ':')[_0x30296a(0x214)](_0x1a9b2d['minute'], '\x20')[_0x30296a(0x214)](_0x45bc80);
        }
        navigator[_0x30296a(0x1d4)][_0x30296a(0x1a2)](''[_0x30296a(0x214)](location[_0x30296a(0x146)], '\x0aDL:\x20')[_0x30296a(0x214)](_0x4e36e7, '\x20')[_0x30296a(0x214)](_0x769b49))[_0x30296a(0x38b)](() => _0x460f9e(_0x30296a(0x1eb)));
    }
    function _0x4ca12e() {
        const _0x30f6a3 = _0x460b4d;
        const _0x2f766c = _0xd2ab1 ? _0xd2ab1 : 'N/A';
        let _0x2445fc = _0x30f6a3(0x95), _0x303a00 = _0x30f6a3(0x95), _0x1a92fc = '🟢';
        if (_0x340b7b) {
            const _0x1cfe06 = _0x1bb1a6(_0x340b7b);
            let _0x3a440a = Math['floor']((_0x340b7b[_0x30f6a3(0x426)]() - Date[_0x30f6a3(0x1ef)]()) / 0xea60);
            let _0x2054ce = _0x3a440a < 0x0 ? 0x0 : _0x3a440a;
            let _0x4053ef = Math[_0x30f6a3(0x15a)](_0x2054ce / 0x3c);
            let _0x8c1aba = _0x2054ce % 0x3c;
            let _0x1ff4be = '('['concat'](_0x4053ef > 0x0 ? _0x4053ef + 'h\x20' : '')['concat'](_0x8c1aba, 'm\x20remaining)');
            let _0x1444e7 = _0x30f6a3(0xdd)[_0x30f6a3(0x214)](_0x4053ef > 0x0 ? _0x4053ef + 'h\x20' : '')[_0x30f6a3(0x214)](_0x8c1aba, 'm\x20remaining</b>)');
            if (_0x2054ce > 0x3c)
                _0x1a92fc = '🟢';
            else if (_0x2054ce > 0x1e)
                _0x1a92fc = '🟡';
            else
                _0x1a92fc = '🔴';
            _0x2445fc = ''[_0x30f6a3(0x214)](_0x1cfe06[_0x30f6a3(0x1e7)], ':')[_0x30f6a3(0x214)](_0x1cfe06['minute'], '\x20')[_0x30f6a3(0x214)](_0x1ff4be, ',\x20')[_0x30f6a3(0x214)](_0x1cfe06[_0x30f6a3(0x2c6)], '/')[_0x30f6a3(0x214)](_0x1cfe06[_0x30f6a3(0x1c7)], '/')[_0x30f6a3(0x214)](_0x1cfe06[_0x30f6a3(0x338)]);
            _0x303a00 = ''['concat'](_0x1cfe06[_0x30f6a3(0x1e7)], ':')[_0x30f6a3(0x214)](_0x1cfe06['minute'], '\x20')[_0x30f6a3(0x214)](_0x1444e7, ',\x20')[_0x30f6a3(0x214)](_0x1cfe06[_0x30f6a3(0x2c6)], '/')[_0x30f6a3(0x214)](_0x1cfe06['month'], '/')[_0x30f6a3(0x214)](_0x1cfe06[_0x30f6a3(0x338)]);
        }
        const _0xe61c96 = 'Hi\x20'[_0x30f6a3(0x214)](_0x1bef32, _0x30f6a3(0x138))[_0x30f6a3(0x214)](location[_0x30f6a3(0x146)], ',\x20')[_0x30f6a3(0x214)](_0x2f766c, _0x30f6a3(0x1af))[_0x30f6a3(0x214)](_0x2445fc, '\x20')[_0x30f6a3(0x214)](_0x1a92fc, _0x30f6a3(0xef));
        const _0x394eb8 = _0x30f6a3(0x35e)[_0x30f6a3(0x214)](_0x1bef32, ',<br>Could\x20you\x20please\x20help\x20with\x20this\x20QC2?<br>•\x20<a\x20href=\x22')['concat'](location[_0x30f6a3(0x146)], '\x22>')['concat'](location['href'], '</a>,\x20')[_0x30f6a3(0x214)](_0x2f766c, '<br>•\x20Deadline:\x20')[_0x30f6a3(0x214)](_0x303a00, '\x20')[_0x30f6a3(0x214)](_0x1a92fc, '<br>Thank\x20you!');
        try {
            const _0xd6ca2a = new ClipboardItem({
                'text/plain': new Blob([_0xe61c96], { 'type': _0x30f6a3(0x269) }),
                'text/html': new Blob([_0x394eb8], { 'type': _0x30f6a3(0x3e9) })
            });
            navigator[_0x30f6a3(0x1d4)][_0x30f6a3(0x3e3)]([_0xd6ca2a])['then'](() => _0x460f9e(_0x30f6a3(0xb7)));
        } catch (_0x1b4ba5) {
            navigator[_0x30f6a3(0x1d4)][_0x30f6a3(0x1a2)](_0xe61c96);
            _0x460f9e('Copied\x20Full\x20Slack!');
        }
    }
    function _0x460f9e(_0x2ca864) {
        const _0xf0c88 = _0x460b4d;
        if (!_0x4c06ff)
            return;
        let _0x2cc10d = document[_0xf0c88(0x2dc)]('div');
        _0x2cc10d['innerText'] = _0x2ca864;
        _0x2cc10d[_0xf0c88(0x265)][_0xf0c88(0x1d1)] = 'position:\x20absolute;\x20bottom:\x20-30px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20background:\x20var(--btn-slack-bg);\x20color:\x20var(--btn-slack-text);\x20font-size:\x2010px;\x20padding:\x204px\x208px;\x20border-radius:\x204px;\x20opacity:\x200;\x20transition:\x20all\x200.3s;\x20white-space:\x20nowrap;\x20pointer-events:\x20none;\x20z-index:\x2010;';
        _0x4c06ff[_0xf0c88(0x1b9)](_0x2cc10d);
        setTimeout(() => {
            const _0x533d19 = _0xf0c88;
            _0x2cc10d[_0x533d19(0x265)]['bottom'] = _0x533d19(0x275);
            _0x2cc10d[_0x533d19(0x265)][_0x533d19(0x422)] = '1';
        }, 0xa);
        setTimeout(() => {
            const _0x3fd9ba = _0xf0c88;
            _0x2cc10d[_0x3fd9ba(0x265)]['opacity'] = '0';
            _0x2cc10d[_0x3fd9ba(0x265)][_0x3fd9ba(0x191)] = '-30px';
            setTimeout(() => _0x2cc10d[_0x3fd9ba(0x3a2)](), 0x12c);
        }, 0x7d0);
    }
    function _0x4296ed(_0x4f8bef) {
        const _0x50560c = _0x460b4d;
        if (_0xbf90c1['emoji'] === _0x4f8bef) {
            let _0x1c655e = document['querySelector']('link[rel*=\x27icon\x27]');
            if (_0x1c655e && _0x1c655e[_0x50560c(0x146)] === _0xbf90c1['url'])
                return;
        }
        const _0xe9216 = document[_0x50560c(0x2dc)]('canvas');
        _0xe9216[_0x50560c(0xb5)] = 0x40;
        _0xe9216[_0x50560c(0x2e0)] = 0x40;
        const _0x2af44d = _0xe9216[_0x50560c(0x1a4)]('2d');
        _0x2af44d[_0x50560c(0xee)] = '55px\x20sans-serif';
        _0x2af44d[_0x50560c(0x3c8)](_0x4f8bef, 0x0, 0x37);
        const _0xd8fbe2 = _0xe9216[_0x50560c(0x389)]();
        let _0x2d3e5b = document[_0x50560c(0x1c8)](_0x50560c(0x35f));
        if (!_0x2d3e5b) {
            _0x2d3e5b = document['createElement'](_0x50560c(0x163));
            _0x2d3e5b[_0x50560c(0x106)] = 'shortcut\x20icon';
            document[_0x50560c(0x1b1)][_0x50560c(0x1b9)](_0x2d3e5b);
        }
        _0x2d3e5b['type'] = _0x50560c(0x25e);
        _0x2d3e5b[_0x50560c(0x146)] = _0xd8fbe2;
        _0xbf90c1[_0x50560c(0x300)] = _0x4f8bef;
        _0xbf90c1[_0x50560c(0xbe)] = _0xd8fbe2;
    }
    function _0x22ef6b() {
        const _0x57b5d4 = _0x460b4d;
        if (_0xbf90c1['emoji'] === _0x57b5d4(0x140))
            return;
        let _0x2600ce = document[_0x57b5d4(0x1c8)](_0x57b5d4(0x35f));
        if (_0x2600ce)
            _0x2600ce[_0x57b5d4(0x146)] = _0x57b5d4(0x272);
        _0xbf90c1[_0x57b5d4(0x300)] = 'reset';
        _0xbf90c1[_0x57b5d4(0xbe)] = '/favicon.ico';
    }
    function _0x213981(_0x3c0892, _0x531c08) {
        const _0x2b3ee9 = _0x460b4d;
        const _0x2c3c15 = _0xd2ab1 ? '['[_0x2b3ee9(0x214)](_0xd2ab1, ']\x20') : '';
        const _0x703299 = _0xb67b8f ? _0xb67b8f : _0x2b3ee9(0x95);
        GM_notification({
            'title': ''[_0x2b3ee9(0x214)](_0x531c08, _0x2b3ee9(0x294))['concat'](_0x3c0892, 'm!'),
            'text': 'Task:\x20'[_0x2b3ee9(0x214)](_0x2c3c15)[_0x2b3ee9(0x214)](_0x703299, '\x0aOP:\x20')[_0x2b3ee9(0x214)](_0x50532e, _0x2b3ee9(0x19f))['concat'](_0x1bef32),
            'timeout': 0x2710
        });
    }
    function _0x409796(_0x5ae34a) {
        const _0xc3dae = _0x460b4d;
        if (!_0x4c06ff)
            return;
        const _0x1aba62 = _0x4c06ff[_0xc3dae(0x1c8)](_0xc3dae(0x3ef));
        const _0x365029 = _0x4c06ff[_0xc3dae(0x3a1)](_0xc3dae(0x306));
        const _0x3ea6e6 = _0x4c06ff['getElementById'](_0xc3dae(0x1c0));
        const _0x51f9e7 = _0x4c06ff[_0xc3dae(0x3a1)](_0xc3dae(0x322));
        const _0x2b51e8 = _0x4c06ff[_0xc3dae(0x3a1)](_0xc3dae(0x2fd));
        const _0x1c6da8 = _0x4c06ff['getElementById'](_0xc3dae(0x27e));
        const _0x24a8de = _0x4c06ff[_0xc3dae(0x3a1)]('det-deadline');
        const _0x13c5e5 = _0x4c06ff[_0xc3dae(0x3a1)]('lbl-target');
        const _0x4b1d75 = _0x4c06ff['getElementById'](_0xc3dae(0x37c));
        if (!_0x51f9e7 || !_0x1aba62)
            return;
        if (!_0x340b7b || !_0x2845d4 || !_0x5ae34a) {
            _0x51f9e7['style'][_0xc3dae(0x2e0)] = '0%';
            _0x2b51e8[_0xc3dae(0x265)][_0xc3dae(0x2e0)] = '0%';
            _0x1aba62['style'][_0xc3dae(0x3b3)] = _0xc3dae(0x24a);
            return;
        }
        const _0x400dcb = _0x340b7b[_0xc3dae(0x426)]();
        const _0x28251c = _0x2845d4[_0xc3dae(0x426)]();
        const _0x2586ee = _0x5ae34a;
        if (_0x13c5e5) {
            const _0x494a4c = _0x1bb1a6(_0x2845d4);
            _0x13c5e5[_0xc3dae(0x370)] = ''[_0xc3dae(0x214)](_0x494a4c[_0xc3dae(0x1e7)], ':')['concat'](_0x494a4c[_0xc3dae(0xaf)]);
        }
        if (_0x4b1d75) {
            const _0x4040db = _0x1bb1a6(_0x340b7b);
            _0x4b1d75[_0xc3dae(0x370)] = ''[_0xc3dae(0x214)](_0x4040db[_0xc3dae(0x1e7)], ':')['concat'](_0x4040db['minute']);
        }
        const _0x581417 = Math[_0xc3dae(0x15a)]((_0x400dcb - _0x2586ee) / 0xea60);
        const _0xa3ae57 = Math[_0xc3dae(0x15a)]((_0x28251c - _0x2586ee) / 0xea60);
        if (_0x581417 < 0x0) {
            _0x1aba62[_0xc3dae(0x265)][_0xc3dae(0x3b3)] = _0xc3dae(0x3ca);
            return;
        } else {
            _0x1aba62['style'][_0xc3dae(0x3b3)] = _0xc3dae(0x24a);
        }
        if (_0x1c6da8 && _0x24a8de) {
            _0x1c6da8[_0xc3dae(0x370)] = _0xa3ae57 >= 0x0 ? _0xc7356a(_0xa3ae57) : _0xc3dae(0x2f7) + _0xc7356a(Math[_0xc3dae(0x156)](_0xa3ae57));
            _0x24a8de[_0xc3dae(0x370)] = _0xc7356a(_0x581417);
        }
        let _0x356a87 = _0x28c31d === !![];
        if (!_0x356a87 && _0x38ea24 && _0x340b7b) {
            const _0x30e1b3 = (_0x340b7b[_0xc3dae(0x426)]() - _0x38ea24[_0xc3dae(0x426)]()) / 0x36ee80;
            if (_0x30e1b3 >= 23.9) {
                _0x356a87 = !![];
            }
        }
        const _0x294b69 = 0x36ee80;
        const _0x25e5cd = Math[_0xc3dae(0x128)](_0x1201de || _0x28251c, _0x28251c);
        const _0x4a9898 = Math[_0xc3dae(0x139)](0x1, Math[_0xc3dae(0x39f)]((_0x400dcb - _0x25e5cd - _0x294b69) / (0x18 * _0x294b69)));
        if (_0x4a9898 > 0x1 || _0x28251c < _0x400dcb - 0xc * _0x294b69)
            _0x356a87 = !![];
        const _0x562e8f = _0x4a9898 * 0xc * _0x294b69;
        const _0xb97f1a = _0x4a9898 * 0xc;
        let _0x514df1, _0x5537f5, _0x3e0d5b, _0x25d445;
        if (_0x356a87) {
            _0x3ea6e6['style'][_0xc3dae(0x3b3)] = _0xc3dae(0x24a);
            _0x365029[_0xc3dae(0x3c2)] = ''['concat'](_0xb97f1a * 0x2, _0xc3dae(0x2bd))[_0xc3dae(0x214)](_0xb97f1a, _0xc3dae(0x14f));
            _0x3ea6e6[_0xc3dae(0x3c2)] = ''[_0xc3dae(0x214)](_0xb97f1a, _0xc3dae(0x180));
            _0x514df1 = _0x400dcb - 0x2 * _0x562e8f;
            _0x5537f5 = _0x400dcb - _0x562e8f;
            _0x3e0d5b = _0x400dcb - _0x562e8f;
            _0x25d445 = _0x400dcb;
            let _0x63b4ed = (_0x2586ee - _0x514df1) / _0x562e8f * 0x64;
            _0x51f9e7[_0xc3dae(0x265)][_0xc3dae(0x2e0)] = ''[_0xc3dae(0x214)](Math[_0xc3dae(0x139)](0x0, Math['min'](0x64, _0x63b4ed)), '%');
            let _0x1d5af0 = (_0x2586ee - _0x3e0d5b) / _0x562e8f * 0x64;
            _0x2b51e8[_0xc3dae(0x265)][_0xc3dae(0x2e0)] = ''[_0xc3dae(0x214)](Math['max'](0x0, Math[_0xc3dae(0x128)](0x64, _0x1d5af0)), '%');
        } else {
            _0x3ea6e6[_0xc3dae(0x265)][_0xc3dae(0x3b3)] = _0xc3dae(0x3ca);
            _0x365029[_0xc3dae(0x3c2)] = _0xc3dae(0x111);
            _0x514df1 = _0x400dcb - _0x562e8f;
            _0x5537f5 = _0x400dcb;
            _0x3e0d5b = null;
            _0x25d445 = null;
            let _0x190cf3 = (_0x2586ee - _0x514df1) / _0x562e8f * 0x64;
            _0x51f9e7['style'][_0xc3dae(0x2e0)] = ''[_0xc3dae(0x214)](Math[_0xc3dae(0x139)](0x0, Math['min'](0x64, _0x190cf3)), '%');
            _0x2b51e8[_0xc3dae(0x265)][_0xc3dae(0x2e0)] = '0%';
        }
        function _0x44fea8(_0x48a389, _0x2bd653) {
            const _0x1594bc = _0xc3dae;
            const _0x413cd8 = _0x4c06ff['getElementById'](_0x48a389);
            if (!_0x413cd8)
                return;
            if (_0x2bd653 >= _0x514df1 && _0x2bd653 <= _0x5537f5) {
                _0x365029[_0x1594bc(0x1b9)](_0x413cd8);
                _0x413cd8[_0x1594bc(0x265)][_0x1594bc(0x3b3)] = _0x1594bc(0x24a);
                _0x413cd8[_0x1594bc(0x265)][_0x1594bc(0x222)] = ''[_0x1594bc(0x214)]((_0x2bd653 - _0x514df1) / _0x562e8f * 0x64, '%');
            } else if (_0x356a87 && _0x2bd653 > _0x3e0d5b && _0x2bd653 <= _0x25d445) {
                _0x3ea6e6['appendChild'](_0x413cd8);
                _0x413cd8[_0x1594bc(0x265)]['display'] = _0x1594bc(0x24a);
                _0x413cd8[_0x1594bc(0x265)]['left'] = ''[_0x1594bc(0x214)]((_0x2bd653 - _0x3e0d5b) / _0x562e8f * 0x64, '%');
            } else {
                _0x413cd8[_0x1594bc(0x265)]['display'] = _0x1594bc(0x3ca);
            }
        }
        _0x44fea8('mr-marker-target', _0x28251c);
        _0x44fea8(_0xc3dae(0x39e), _0x400dcb);
        _0x44fea8(_0xc3dae(0x233), _0x28251c - 0x36ee80);
        _0x44fea8(_0xc3dae(0x3d1), _0x400dcb - 0x1b7740);
        const _0x4bac5e = Math[_0xc3dae(0x15a)]((_0x28251c - _0x2586ee) / 0xea60);
        let _0x5dbb21 = '#FF991F';
        if (_0x581417 <= 0x1e)
            _0x5dbb21 = '#DE350B';
        else if (_0x4bac5e > 0x3c)
            _0x5dbb21 = _0xc3dae(0x3eb);
        else if (_0x4bac5e >= 0x0)
            _0x5dbb21 = _0xc3dae(0x1b2);
        _0x51f9e7[_0xc3dae(0x265)][_0xc3dae(0xaa)](_0xc3dae(0x1d6), _0x5dbb21);
        _0x2b51e8['style']['setProperty'](_0xc3dae(0x1d6), _0x5dbb21);
        _0x51f9e7[_0xc3dae(0x265)][_0xc3dae(0x148)] = _0xc3dae(0x29d);
        _0x2b51e8['style'][_0xc3dae(0x148)] = _0xc3dae(0x29d);
    }
    function _0x269d47() {
        const _0x3b71a3 = _0x460b4d;
        if (!_0x4c06ff)
            return;
        const _0x4c6083 = _0x4c06ff['getElementById'](_0x3b71a3(0x398));
        if (!_0x4c6083)
            return;
        let _0x636a31 = _0x4c6083['querySelector']('.gap-val');
        if (!_0x636a31) {
            _0x4c6083[_0x3b71a3(0x18f)] = '<span\x20class=\x22gap-val\x22></span>';
            _0x636a31 = _0x4c6083[_0x3b71a3(0x1c8)](_0x3b71a3(0x400));
        }
        if (!_0x340b7b || !_0x2845d4) {
            _0x636a31[_0x3b71a3(0x370)] = '--';
            _0x4c6083[_0x3b71a3(0x265)][_0x3b71a3(0xaa)]('--box-bg', _0x3b71a3(0x2b5));
            _0x4c6083[_0x3b71a3(0x265)][_0x3b71a3(0xaa)]('--box-color', _0x3b71a3(0x34f));
            _0x4c6083[_0x3b71a3(0x265)][_0x3b71a3(0x148)] = 'var(--box-bg)';
            _0x4c6083[_0x3b71a3(0x265)]['color'] = _0x3b71a3(0x185);
            return;
        }
        const _0x5cd261 = Math[_0x3b71a3(0x15a)]((_0x340b7b - _0x2845d4) / 0xea60);
        let _0x1f0548 = _0x3b71a3(0x305), _0x4dd531 = _0x3b71a3(0x342);
        if (_0x5cd261 > 0x78) {
            _0x1f0548 = _0x3b71a3(0x3eb);
            _0x4dd531 = _0x3b71a3(0x342);
        } else if (_0x5cd261 > 0x3c) {
            _0x1f0548 = '#FFC400';
            _0x4dd531 = _0x3b71a3(0x82);
        } else if (_0x5cd261 > 0x1e) {
            _0x1f0548 = '#FF991F';
            _0x4dd531 = _0x3b71a3(0x82);
        }
        let _0x25bbd9 = Math[_0x3b71a3(0x15a)](_0x5cd261 / 0x3c);
        _0x636a31['innerText'] = _0x5cd261 >= 0x3c ? ''[_0x3b71a3(0x214)](_0x25bbd9, 'h+') : ''[_0x3b71a3(0x214)](_0x5cd261, 'm');
        _0x4c6083[_0x3b71a3(0x265)]['setProperty']('--box-bg', _0x1f0548);
        _0x4c6083[_0x3b71a3(0x265)][_0x3b71a3(0xaa)]('--box-color', _0x4dd531);
        _0x4c6083['style'][_0x3b71a3(0x148)] = _0x3b71a3(0x29d);
        _0x4c6083[_0x3b71a3(0x265)][_0x3b71a3(0x417)] = _0x3b71a3(0x185);
    }
    function _0x32a1bf(_0x4721d0) {
        const _0x25f12f = _0x460b4d;
        if (!_0x4c06ff)
            return;
        const _0x5e809c = _0x4c06ff[_0x25f12f(0x3a1)]('mr-timer');
        const _0x177e46 = _0x2b9ddc();
        if (_0x4721d0 === null) {
            if (_0x5e809c) {
                _0x5e809c['innerHTML'] = _0x25f12f(0x121);
                _0x5e809c[_0x25f12f(0x265)][_0x25f12f(0xaa)]('--box-bg', 'var(--bg-box)');
                _0x5e809c['style'][_0x25f12f(0xaa)](_0x25f12f(0x229), _0x25f12f(0x34f));
                _0x5e809c['style'][_0x25f12f(0x148)] = 'var(--box-bg)';
                _0x5e809c[_0x25f12f(0x265)][_0x25f12f(0x417)] = 'var(--box-color)';
            }
            _0x22ef6b();
            _0x225ad9 = 0x0;
            _0x446b01 = 0x0;
            return;
        }
        const _0x4d48e8 = _0x4721d0 < 0x0 ? 0x0 : _0x4721d0;
        const _0x3a5857 = _0x11670d(_0x4d48e8, _0x54af19);
        if (_0x5e809c) {
            if (_0x177e46) {
                _0x5e809c[_0x25f12f(0x370)] = 'Closed';
                const _0x5ed6be = _0x4c06ff[_0x25f12f(0x33a)][_0x25f12f(0x3b9)][_0x25f12f(0x218)](_0x25f12f(0x1c5));
                _0x5e809c[_0x25f12f(0x265)]['setProperty'](_0x25f12f(0x1d6), _0x5ed6be ? '#1D7AFC' : '#0C66E4');
                _0x5e809c[_0x25f12f(0x265)][_0x25f12f(0xaa)]('--box-color', _0x25f12f(0x3c0));
            } else {
                const _0x313dc4 = -_0x4721d0;
                _0x5e809c[_0x25f12f(0x370)] = _0x313dc4 > 0x0 ? _0x25f12f(0x2f7)['concat'](_0x313dc4 >= 0x5a0 ? Math[_0x25f12f(0x15a)](_0x313dc4 / 0x5a0) + 'd' : _0xc7356a(_0x313dc4)) : _0xc7356a(_0x4d48e8);
                _0x5e809c[_0x25f12f(0x265)][_0x25f12f(0xaa)]('--box-bg', _0x3a5857['bg']);
                _0x5e809c['style']['setProperty']('--box-color', _0x3a5857[_0x25f12f(0x417)]);
            }
            _0x5e809c[_0x25f12f(0x265)][_0x25f12f(0x148)] = _0x25f12f(0x29d);
            _0x5e809c['style'][_0x25f12f(0x417)] = 'var(--box-color)';
        }
        let _0x56c7f2 = document[_0x25f12f(0x3c2)][_0x25f12f(0x1bb)](/^(?:✅|☑️|🔵|🔷|🟢|🟩|💚|🟡|🟨|💛|🟠|🟧|🧡|🔴|🟥|❤️|❕|⏳|⏰|🆘|💥|\s|\uFE0F|\u200D)+/gu, '')['replace'](/^\[(?:-?(?:\d+h\s*)?\d+m|Closed)\]\s*/i, '')['trim']();
        let _0x22d317 = _0x177e46 ? 'Closed' : _0xc7356a(_0x4721d0);
        let _0x3314be = '['['concat'](_0x22d317, ']\x20')[_0x25f12f(0x214)](_0x56c7f2);
        if (document['title'] !== _0x3314be)
            document[_0x25f12f(0x3c2)] = _0x3314be;
        if (_0x177e46) {
            _0x4296ed('🔷');
            _0x225ad9 = 0x0;
            _0x446b01 = 0x0;
            return;
        }
        let _0x1a32b9 = 0x0;
        if (_0x4d48e8 <= 0x14 && _0x4d48e8 > 0x0)
            _0x1a32b9 = 0x3;
        else if (_0x4d48e8 <= 0x3c && _0x4d48e8 > 0x14)
            _0x1a32b9 = 0x1;
        if (_0x1a32b9 > 0x0) {
            if (_0x3b868a)
                _0x22ef6b();
            else
                _0x4296ed(_0x3a5857[_0x25f12f(0x325)]);
            _0x225ad9 = _0x1a32b9;
            try {
                if (_0x18938f && _0x369a4e['includes'](_0x18938f) && _0x446b01 !== _0x1a32b9) {
                    const _0x5b5e75 = location[_0x25f12f(0x332)][_0x25f12f(0x1df)](/\/browse\/([^?#]+)/);
                    if (_0x5b5e75) {
                        const _0x3b960d = _0x5b5e75[0x1];
                        const _0xcdad7f = 'mr_notify_'['concat'](_0x3b960d, _0x25f12f(0xfb))[_0x25f12f(0x214)](_0x1a32b9);
                        const _0x9f9d32 = localStorage[_0x25f12f(0xfd)](_0xcdad7f);
                        const _0x44a7b4 = Date[_0x25f12f(0x1ef)]();
                        if (!_0x9f9d32 || _0x44a7b4 - parseInt(_0x9f9d32) > 0x36ee80) {
                            localStorage[_0x25f12f(0x20f)](_0xcdad7f, _0x44a7b4['toString']());
                            _0x213981(_0x4d48e8, _0x3a5857[_0x25f12f(0x325)]);
                        }
                    }
                    _0x446b01 = _0x1a32b9;
                }
            } catch (_0x504516) {
            }
        } else {
            _0x4296ed(_0x3a5857[_0x25f12f(0x325)]);
            _0x225ad9 = 0x0;
            _0x446b01 = 0x0;
        }
    }
    function _0x1cc1c5() {
        const _0x2b9000 = _0x460b4d;
        const _0x3859de = document['getElementById']('mervyn-shadow-host');
        if (!_0x3859de)
            return;
        const _0x1ddb2c = document[_0x2b9000(0x3cc)];
        const _0x5b2774 = _0x1ddb2c[_0x2b9000(0x3b7)](_0x2b9000(0xcb)) || _0x1ddb2c[_0x2b9000(0x3b7)](_0x2b9000(0xfa));
        let _0x37ee25 = ![];
        if (_0x5b2774 === _0x2b9000(0x24f))
            _0x37ee25 = !![];
        else if (_0x5b2774 === 'light')
            _0x37ee25 = ![];
        else
            _0x37ee25 = window[_0x2b9000(0x262)] && window[_0x2b9000(0x262)](_0x2b9000(0x1f5))[_0x2b9000(0xf3)];
        if (_0x37ee25)
            _0x3859de[_0x2b9000(0x3b9)][_0x2b9000(0x105)]('dark-mode');
        else
            _0x3859de[_0x2b9000(0x3b9)]['remove'](_0x2b9000(0x1c5));
    }
    const _0x546e93 = _0x460b4d(0xce);
    let _0x593e74 = {
        'key': null,
        'text': ''
    };
    let _0x39d1b5 = null;
    function _0x5e689d() {
        _0x5c1268 = 0x0;
        clearTimeout(_0x39d1b5);
        _0x39d1b5 = setTimeout(() => {
            _0x5c1268 = 0x0;
        }, 0x7d0);
    }
    function _0x3cea61(_0x137cad) {
        const _0x37639c = _0x460b4d;
        const _0x1df1b5 = document[_0x37639c(0x1c8)](_0x546e93);
        const _0x13e4f1 = _0x1df1b5 ? _0x1df1b5[_0x37639c(0x330)][_0x37639c(0x290)]()[_0x37639c(0x367)]() : '';
        if (!_0x13e4f1)
            return;
        if (_0x593e74['key'] === _0x137cad && _0x593e74[_0x37639c(0x224)] !== _0x13e4f1)
            _0x5e689d();
        _0x593e74 = {
            'key': _0x137cad,
            'text': _0x13e4f1
        };
    }
    if (window['PerformanceObserver']) {
        new PerformanceObserver(_0x352749 => {
            const _0x1aec85 = _0x460b4d;
            if (_0x352749[_0x1aec85(0x3f2)]()[_0x1aec85(0xa6)](_0x3bcabb => /\/transitions(\?|$)/[_0x1aec85(0x187)](_0x3bcabb[_0x1aec85(0x14c)])))
                setTimeout(_0x5e689d, 0x320);
        })[_0x460b4d(0x9c)]({ 'entryTypes': [_0x460b4d(0x354)] });
    }
    function _0x27ab2b() {
        const _0x8e471c = _0x460b4d;
        if (!_0x2d0737)
            return;
        try {
            _0x3b868a = !_0x3b868a;
            const _0x45b325 = location[_0x8e471c(0x332)][_0x8e471c(0x166)](_0x8e471c(0xc9));
            const _0x3e6a97 = location[_0x8e471c(0x332)][_0x8e471c(0x166)](_0x8e471c(0xf6));
            const _0x420a42 = Date['now']();
            if (!_0x45b325 && !_0x3e6a97) {
                const _0x2e9838 = document[_0x8e471c(0x3a1)](_0x8e471c(0x115));
                if (_0x2e9838)
                    _0x2e9838[_0x8e471c(0x3a2)]();
                _0x4c06ff = null;
                _0x22ef6b();
                return;
            }
            if (_0x3e6a97) {
                if (location[_0x8e471c(0x146)] !== _0x2b387d) {
                    _0x2b387d = location[_0x8e471c(0x146)];
                    _0x38ea24 = null;
                    _0x340b7b = null;
                    _0x2845d4 = null;
                    _0xd2ab1 = null;
                    _0xb67b8f = null;
                    _0x28c31d = null;
                    _0x50532e = 'Unassigned';
                    _0x1bef32 = 'Unassigned';
                    _0x369a4e = '';
                    _0x54af19 = null;
                    _0x1201de = null;
                    _0x4bd594 = null;
                    _0x4eb8fb = '';
                    _0x5c1268 = 0x0;
                    _0x225ad9 = 0x0;
                    _0x446b01 = 0x0;
                    _0x22ef6b();
                    let _0x16957a = document[_0x8e471c(0x3c2)][_0x8e471c(0x1bb)](/^(?:✅|☑️|🔵|🔷|🟢|🟩|💚|🟡|🟨|💛|🟠|🟧|🧡|🔴|🟥|❤️|❕|⏳|⏰|🆘|💥|\s|\uFE0F|\u200D)+/gu, '')[_0x8e471c(0x1bb)](/^\[(?:-?(?:\d+h\s*)?\d+m|Closed)\]\s*/i, '')[_0x8e471c(0x290)]();
                    document['title'] = _0x16957a;
                    if (_0x4c06ff) {
                        const _0x238af8 = _0x4c06ff[_0x8e471c(0x3a1)]('mr-timer');
                        if (_0x238af8) {
                            _0x238af8[_0x8e471c(0x370)] = _0x8e471c(0x240);
                            _0x238af8[_0x8e471c(0x265)][_0x8e471c(0x148)] = _0x8e471c(0x2b5);
                            _0x238af8[_0x8e471c(0x265)]['color'] = 'var(--text-primary)';
                        }
                        const _0x28ce65 = _0x4c06ff['getElementById'](_0x8e471c(0x322));
                        const _0x1a4750 = _0x4c06ff['getElementById'](_0x8e471c(0x2fd));
                        const _0x20f080 = _0x4c06ff['getElementById'](_0x8e471c(0x170));
                        const _0x3e449d = _0x4c06ff[_0x8e471c(0x3a1)]('mr-marker-yellow');
                        const _0x4dc967 = _0x4c06ff[_0x8e471c(0x3a1)](_0x8e471c(0x31d));
                        const _0x19849f = _0x4c06ff[_0x8e471c(0x1c8)](_0x8e471c(0x3ef));
                        if (_0x28ce65)
                            _0x28ce65['style']['width'] = '0%';
                        if (_0x1a4750)
                            _0x1a4750[_0x8e471c(0x265)][_0x8e471c(0x2e0)] = '0%';
                        if (_0x20f080)
                            _0x20f080[_0x8e471c(0x265)]['display'] = 'none';
                        if (_0x3e449d)
                            _0x3e449d[_0x8e471c(0x265)][_0x8e471c(0x3b3)] = _0x8e471c(0x3ca);
                        if (_0x4dc967)
                            _0x4dc967[_0x8e471c(0x265)][_0x8e471c(0x3b3)] = _0x8e471c(0x3ca);
                        if (_0x19849f)
                            _0x19849f[_0x8e471c(0x265)]['display'] = 'block';
                        const _0x3e4818 = _0x4c06ff[_0x8e471c(0x3a1)](_0x8e471c(0x303));
                        if (_0x3e4818)
                            _0x3e4818['style']['width'] = '0%';
                        const _0xb73e73 = _0x4c06ff[_0x8e471c(0x3a1)]('mr-shift-text');
                        if (_0xb73e73)
                            _0xb73e73[_0x8e471c(0x18f)] = _0x8e471c(0x142);
                        const _0x5035a4 = _0x4c06ff[_0x8e471c(0x1c8)](_0x8e471c(0x314));
                        if (_0x5035a4 && !_0x429131[_0x8e471c(0x16c)])
                            _0x5035a4[_0x8e471c(0x3b9)][_0x8e471c(0x3a2)](_0x8e471c(0x3f0));
                        if (_0x4fc532) {
                            clearTimeout(_0x4fc532);
                            _0x4fc532 = null;
                        }
                    }
                }
            }
            _0xa76a93();
            _0x1cc1c5();
            if (_0x4c06ff) {
                const _0x49ec63 = _0x4c06ff[_0x8e471c(0x1c8)]('.panel');
                const _0x311840 = _0x4c06ff[_0x8e471c(0x3a1)](_0x8e471c(0x2fb));
                if (_0x45b325) {
                    if (_0x49ec63)
                        _0x49ec63[_0x8e471c(0x265)][_0x8e471c(0x3b3)] = _0x8e471c(0x3ca);
                    if (_0x311840) {
                        if (_0x311840[_0x8e471c(0x265)][_0x8e471c(0x3b3)] !== _0x8e471c(0x31a)) {
                            _0x311840[_0x8e471c(0x265)][_0x8e471c(0x3b3)] = _0x8e471c(0x31a);
                        }
                        if (!_0x559adc) {
                            _0x525379(_0x420a42);
                        }
                    }
                } else if (_0x3e6a97) {
                    if (_0x49ec63)
                        _0x49ec63[_0x8e471c(0x265)][_0x8e471c(0x3b3)] = _0x8e471c(0x31a);
                    if (_0x311840)
                        _0x311840[_0x8e471c(0x265)][_0x8e471c(0x3b3)] = _0x8e471c(0x3ca);
                }
            }
            if (_0x3e6a97) {
                const _0x2448bc = location[_0x8e471c(0x332)]['match'](/\/browse\/([^?#]+)/);
                if (_0x2448bc) {
                    const _0x5bc62f = _0x2448bc[0x1];
                    const _0x2cfda5 = _0x5bc62f['toUpperCase']()[_0x8e471c(0x24b)](_0x8e471c(0xb3));
                    let _0x1122d7 = ![];
                    _0x3cea61(_0x5bc62f);
                    if (_0x5c1268 === 0x0) {
                        _0x1122d7 = !![];
                    } else if (_0x2cfda5 && _0x54af19) {
                        const _0x1b6a81 = _0x54af19[_0x8e471c(0x367)]();
                        const _0x31cc36 = _0x1b6a81[_0x8e471c(0x166)](_0x8e471c(0x27f)) || _0x1b6a81[_0x8e471c(0x166)](_0x8e471c(0x9f)) || _0x1b6a81['includes'](_0x8e471c(0x1ba));
                        const _0x32c4a1 = _0x1b6a81[_0x8e471c(0x166)]('pending');
                        const _0x3933a4 = _0x2b9ddc() || _0x32c4a1 ? 0x7530 : _0x31cc36 ? document[_0x8e471c(0x352)] ? 0x1b58 : 0xbb8 : null;
                        if (_0x3933a4 && _0x420a42 - _0x5c1268 >= _0x3933a4)
                            _0x1122d7 = !![];
                    }
                    if (_0x1122d7 && !_0xaaebbd) {
                        _0x1ef85d(_0x5bc62f);
                        _0x5c1268 = _0x420a42;
                    }
                    if (_0x4c06ff) {
                        const _0x445ffd = _0x4c06ff[_0x8e471c(0x3a1)](_0x8e471c(0x257));
                        const _0x282b57 = _0x4c06ff[_0x8e471c(0x3a1)]('mr-shift-fill');
                        const _0x6ac41b = new Date(new Date(_0x420a42)['toLocaleString'](_0x8e471c(0xd4), { 'timeZone': _0x8e471c(0x2a3) }));
                        if (_0x445ffd && _0x282b57) {
                            const _0x5900d0 = _0x6ac41b[_0x8e471c(0x281)](_0x8e471c(0xd4), {
                                'hour12': ![],
                                'hour': _0x8e471c(0x378),
                                'minute': _0x8e471c(0x378)
                            });
                            const _0x534079 = _0x5923a1();
                            _0x445ffd[_0x8e471c(0x18f)] = _0x8e471c(0x2f0)[_0x8e471c(0x214)](_0x5900d0, _0x8e471c(0x32f))[_0x8e471c(0x214)](_0x534079['label'], _0x8e471c(0x2fc))['concat'](_0x534079[_0x8e471c(0x1cd)], '</div>');
                            _0x282b57['style'][_0x8e471c(0x2e0)] = ''[_0x8e471c(0x214)](_0x534079[_0x8e471c(0x328)], '%');
                            if (_0x534079[_0x8e471c(0x328)] > 0x5a)
                                _0x282b57[_0x8e471c(0x265)][_0x8e471c(0x148)] = _0x8e471c(0x149);
                            else
                                _0x282b57[_0x8e471c(0x265)][_0x8e471c(0x148)] = 'rgba(34,\x20160,\x20107,\x200.5)';
                        }
                    }
                    if (_0x340b7b) {
                        const _0x299d05 = Math['floor']((_0x340b7b['getTime']() - _0x420a42) / 0xea60);
                        _0x32a1bf(_0x299d05);
                        _0x269d47();
                        _0x409796(_0x420a42);
                    } else {
                        _0x32a1bf(null);
                    }
                    try {
                        _0x1dbdc5(_0x5bc62f, _0x420a42);
                    } catch (_0x26dfdb) {
                        console[_0x8e471c(0x94)]('Jira\x20Tool\x20Pro\x20-\x20Farm\x20Error:', _0x26dfdb);
                    }
                }
            }
        } catch (_0x5089d8) {
            console[_0x8e471c(0x3f5)]('Jira\x20Tool\x20Pro\x20Loop\x20Error:', _0x5089d8);
        }
        _0x2b4773 = setTimeout(_0x27ab2b, 0x3e8);
    }
    const _0x2f2bfc = [_0x460b4d(0x20c)];
    function _0x4b5b73(_0x1b4b15) {
        const _0x233bf4 = _0x460b4d;
        const _0x587db1 = _0x26b9d0 => String(_0x26b9d0 || '')[_0x233bf4(0x2e1)](_0x233bf4(0x31e))['replace'](/\s+/g, '\x20')[_0x233bf4(0x290)]()[_0x233bf4(0x367)]();
        return /^e[-\s]/i[_0x233bf4(0x187)](_0x1b4b15) || _0x2f2bfc[_0x233bf4(0xa6)](_0x4b4ce8 => _0x587db1(_0x4b4ce8) === _0x587db1(_0x1b4b15));
    }
    async function _0x333f0d() {
        const _0x26acc1 = _0x460b4d;
        if (!location[_0x26acc1(0x332)][_0x26acc1(0x166)](_0x26acc1(0xf6)) && !location[_0x26acc1(0x332)][_0x26acc1(0x166)](_0x26acc1(0xc9))) {
            setTimeout(_0x333f0d, 0x3e8);
            return;
        }
        try {
            const _0x542cf4 = await fetch(_0x26acc1(0x164), {
                'headers': { 'Accept': _0x26acc1(0x319) },
                'credentials': 'same-origin'
            });
            if (_0x542cf4['ok']) {
                const _0x399e56 = await _0x542cf4[_0x26acc1(0x159)]();
                if (_0x399e56 && _0x399e56['displayName']) {
                    _0x18938f = _0x399e56[_0x26acc1(0x2aa)];
                    _0x78c52a = _0x399e56[_0x26acc1(0xe0)];
                    if (_0x4b5b73(_0x18938f)) {
                        console[_0x26acc1(0x304)](_0x26acc1(0x351) + _0x18938f);
                        await _0x3a278c(_0x78c52a);
                        _0x2d0737 = !![];
                        _0x27ab2b();
                    } else {
                        console['warn'](_0x26acc1(0x2e4));
                    }
                }
            }
        } catch (_0x4d542f) {
            console[_0x26acc1(0x3f5)](_0x26acc1(0x1fa), _0x4d542f);
            setTimeout(_0x333f0d, 0x1388);
        }
    }
    function _0x3ddc93() {
        const _0x49fb2d = _0x460b4d;
        if (document[_0x49fb2d(0x352)] || !_0x2d0737 || Date['now']() - _0x5c1268 < 0x3e8)
            return;
        _0x5c1268 = 0x0;
        clearTimeout(_0x2b4773);
        _0x27ab2b();
    }
    document[_0x460b4d(0x3bf)](_0x460b4d(0x212), _0x3ddc93);
    window[_0x460b4d(0x3bf)]('focus', _0x3ddc93);
    let _0xceddbc = {
        'key': null,
        'timer': null
    };
    document[_0x460b4d(0x3bf)](_0x460b4d(0xcf), _0x353953 => {
        const _0x56cf8f = _0x460b4d;
        if (!_0x353953[_0x56cf8f(0x3d0)] || _0x353953[_0x56cf8f(0x401)] || _0x353953[_0x56cf8f(0x3ea)] || ![
                _0x56cf8f(0x137),
                _0x56cf8f(0x143),
                'KeyS'
            ][_0x56cf8f(0x166)](_0x353953['code']))
            return;
        if (!_0x4c06ff || !location[_0x56cf8f(0x332)][_0x56cf8f(0x166)](_0x56cf8f(0xf6)))
            return;
        const _0x137faa = _0x353953[_0x56cf8f(0x30d)][_0x56cf8f(0x1fc)](0x3);
        const _0x2c7b9c = _0x4c06ff[_0x56cf8f(0x1c8)](_0x56cf8f(0xbb)[_0x56cf8f(0x214)](_0x137faa, '\x22]'));
        if (!_0x2c7b9c)
            return;
        _0x353953['preventDefault']();
        _0x353953[_0x56cf8f(0xb8)]();
        if (_0x353953['repeat'])
            return;
        const _0x2f36c1 = _0x595208 => _0x2c7b9c[_0x56cf8f(0x181)](new MouseEvent(_0x595208, {
            'bubbles': !![],
            'cancelable': !![]
        }));
        if (_0x353953[_0x56cf8f(0x301)]) {
            _0x2f36c1(_0x56cf8f(0x41d));
            return;
        }
        if (_0xceddbc['key'] === _0x137faa && _0xceddbc[_0x56cf8f(0x203)]) {
            clearTimeout(_0xceddbc[_0x56cf8f(0x203)]);
            _0xceddbc = {
                'key': null,
                'timer': null
            };
            _0x2f36c1(_0x56cf8f(0x3f9));
        } else {
            clearTimeout(_0xceddbc[_0x56cf8f(0x203)]);
            _0xceddbc = {
                'key': _0x137faa,
                'timer': setTimeout(() => {
                    const _0xd96a26 = _0x56cf8f;
                    _0xceddbc = {
                        'key': null,
                        'timer': null
                    };
                    _0x2f36c1(_0xd96a26(0x2da));
                }, 0x1f4)
            };
        }
    }, !![]);
    _0x333f0d();
}());
function _0x218e() {
    const _0x1bd4ed = [
        '#3f2a18',
        'db-header',
        'getAttribute',
        '#8d7b4a',
        'classList',
        'Display\x20Settings',
        '\x22\x20stroke-width=\x220.6\x22/>',
        'Left-Click:\x20Open\x20Full\x20|\x20Right-Click:\x20Open\x20Client\x20Tag',
        'apple',
        '<circle\x20class=\x22farm-dirt\x22\x20style=\x22animation-delay:-',
        'addEventListener',
        '#FFFFFF',
        'linearGradient',
        'title',
        'bug-wrap',
        '.bug-wrap',
        '\x22\x20r=\x222\x22\x20fill=\x22#b4e03a\x22\x20stroke=\x22#4a7a1c\x22\x20stroke-width=\x220.5\x22/>',
        '65724RlWJyT',
        'parse',
        'fillText',
        '-15\x20',
        'none',
        '\x22><stop\x20offset=\x220\x22\x20stop-color=\x22',
        'documentElement',
        'harvest',
        'Settings\x20saved\x20(Local\x20Only).',
        'setAttribute',
        'altKey',
        'mr-marker-red-warn',
        '#FEE2E2',
        'orange',
        ')\x20rotate(',
        'Unassigned',
        '#4f8a2c',
        '#cdb158',
        '<circle\x20r=\x224.5\x22\x20fill=\x22',
        '#998538',
        '\x22\x20r=\x220.8\x22\x20fill=\x22#fff\x22\x20opacity=\x220.6\x22/>',
        '00:30-08:30',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-1\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-1\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-2\x22\x20style=\x22display:none;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-2\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-marker\x22\x20id=\x22mr-marker-target\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-target\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-deadline\x22\x20id=\x22mr-marker-deadline\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-deadline\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-yellow\x22\x20id=\x22mr-marker-yellow\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-red-warn\x22\x20id=\x22mr-marker-red-warn\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-details\x22\x20id=\x22mr-progress-details\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#FF991F;\x22><span>🎯\x20To\x20Target:</span>\x20<span\x20id=\x22det-target\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#DE350B;\x22><span>🚨\x20To\x20Deadline:</span>\x20<span\x20id=\x22det-deadline\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        '#9a3d06',
        '\x22\x20stroke=\x22#7a6a10\x22\x20stroke-width=\x220.6\x22/>',
        '#ffbe14',
        '\x20-1q3\x203\x206\x206',
        '#fff0f5',
        'src',
        'write',
        '752607ogNpOd',
        '#7F1D1D',
        'Chờ\x20giờ',
        'round',
        '#4c8f2a',
        'text/html',
        'metaKey',
        '#22A06B',
        '🐶\x20Chó\x20(Mặc\x20định)',
        '#e8608f',
        '\x22\x20fill=\x22',
        '.progress-container',
        'zoomed',
        '#4c9a2a',
        'getEntries',
        'Meo!',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-empty\x22\x20style=\x22text-align:\x20left;\x20padding:\x2016px\x2012px;\x20font-size:\x2011px;\x20line-height:\x201.6;\x20color:\x20var(--text-primary);\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<b\x20style=\x22color:#22A06B\x22>🟢\x20SCANNING\x20DOM...</b><br><br>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Đang\x20đọc\x20trực\x20tiếp\x20dữ\x20liệu\x20từ\x20bảng.<br>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Hãy\x20chắc\x20chắn\x20bảng\x20của\x20bạn\x20đã\x20tải\x20xong!\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
        'error',
        'querySelectorAll',
        'l2\x209\x202-6\x202\x206\x202-9Z\x22\x20fill=\x22#3c7a22\x22/>',
        'M54\x20108Q49\x20',
        'dblclick',
        ')\x22/>',
        'M54\x2099Q52\x2088\x2061\x2086',
        '#DCFCE7',
        'farm-fun',
        ')\x22\x20d=\x22M0-8L2-2L8-2L3\x201L5\x207L0\x203L-5\x207L-3\x201L-8-2L-2-2Z\x22\x20fill=\x22#ffd61f\x22\x20stroke=\x22#c98f00\x22\x20stroke-width=\x220.5\x22/><circle\x20cx=\x22',
        'mr-farm',
        '.gap-val',
        'ctrlKey',
        'wither',
        '🐷\x20Heo',
        '</g></g></g></g>',
        '#ffc21a',
        'about:blank',
        'M54\x20108Q52\x2096\x2055\x2082',
        'wilt',
        '#8d6f30',
        'play',
        '<path\x20d=\x22M-4-2l0-5\x204\x203ZM0-4l4-3\x200\x205Z\x22\x20fill=\x22',
        'preventDefault',
        '\x0aPhím\x20tắt:\x20Alt+',
        '<path\x20transform=\x22rotate(',
        'M54\x20',
        '\x22\x20style=\x22--box-accent:\x20',
        '\x22/><stop\x20offset=\x220.55\x22\x20stop-color=\x22',
        '#160a02',
        '#5a3a24',
        'getBoundingClientRect',
        '#f4b6c8',
        'insertAdjacentHTML',
        'color',
        'tier',
        '#4a7a1c',
        'M54\x20107Q50\x2094\x2043\x2088',
        '\x22\x20ry=\x221.2\x22\x20fill=\x22',
        '#6d5833',
        'contextmenu',
        '157565QvLKLi',
        '30xleylj',
        'postMessage',
        'farm-sway',
        'opacity',
        'no-cache',
        '#6e3020',
        '<g\x20transform=\x22translate(154\x2045)\x20scale(0.65)\x20translate(-154\x20-45)\x22><g\x20class=\x22',
        'getTime',
        's\x22>',
        '<g\x20class=\x22water-btn\x22><circle\x20cx=\x228\x22\x20cy=\x228\x22\x20r=\x226\x22\x20fill=\x22#ffffff\x22\x20opacity=\x220.85\x22/><path\x20d=\x22M8\x204Q12\x209\x2011\x2010.5A3\x203\x200\x200\x201\x205\x2010.5Q4\x209\x208\x204Z\x22\x20fill=\x22#3b9dff\x22/><title>Tưới\x20nước</title></g>',
        '#172B4D',
        '-3l2\x203',
        '26px',
        'numeric',
        '<svg\x20width=\x2213\x22\x20height=\x2213\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20stroke=\x22currentColor\x22\x20stroke-width=\x222.6\x22\x20stroke-linecap=\x22round\x22><line\x20x1=\x224\x22\x20y1=\x226\x22\x20x2=\x2220\x22\x20y2=\x226\x22></line><line\x20x1=\x227\x22\x20y1=\x2212\x22\x20x2=\x2217\x22\x20y2=\x2212\x22></line><line\x20x1=\x2210\x22\x20y1=\x2218\x22\x20x2=\x2214\x22\x20y2=\x2218\x22></line></svg>',
        'm\x20remaining)',
        '#FDBA74',
        'box',
        '\x22\x20style=\x22transform-origin:',
        'auto',
        '#4a78c2',
        'btn-settings',
        '<path\x20d=\x22M0-6L-9-9L-3-10L0-15L3-10L9-9Z\x22\x20fill=\x22#3c7a22\x22/></g>',
        '<path\x20d=\x22M-3-13L-8-17L-9-24M3-13L8-17L9-24\x22\x20stroke=\x22#f1c29b\x22\x20stroke-width=\x222.2\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22/>',
        'url(#',
        '<path\x20class=\x22pet-wing\x22\x20d=\x22M-1-19Q-7-32\x203-28Q6-24\x203-19Z\x22\x20fill=\x22',
        'liquid',
        'createElementNS',
        'warn',
        'N/A',
        'opt-theme',
        'red',
        '\x22\x20transform=\x22rotate(',
        '16:00-00:30',
        ')\x22>',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TIME\x20LEFT</div>',
        'observe',
        'openfolder://',
        'btn-cancel-farm',
        'scheduled\x20for\x20processing',
        '\x22/><circle\x20cx=\x22',
        '/><circle\x20cx=\x228\x22\x20cy=\x22-4.5\x22\x20r=\x222.8\x22\x20fill=\x22',
        '<rect\x20width=\x22154\x22\x20height=\x2246\x22\x20fill=\x22',
        '\x22/>',
        '482hcGOCV',
        'fsoil',
        'some',
        'btn-tool',
        '\x22\x20stroke-width=\x220.5\x22/>',
        '\x2044)\x20scale(0.7)\x22\x20d=\x22M-2\x200l1-3\x201\x202\x201-3\x201\x203\x201-2\x201\x203Z\x22\x20fill=\x22#6fa23a\x22/>',
        'setProperty',
        '#2c6320',
        ';\x20--box-accent:\x20',
        '#ffd83a',
        'no-store',
        'minute',
        'customfield_10800',
        'statuscategorychangedate',
        'farm-view',
        'IN-',
        '#e8a13a',
        'height',
        'split',
        'Copied\x20Full\x20Slack!',
        'stopPropagation',
        'Task:\x20[',
        '#7cb83a',
        '.btn-tool[data-key=\x22',
        '\x2034)\x20scale(0.26)\x20translate(-54\x20-112)\x22>',
        '#f4b400',
        'url',
        '#ff9fba',
        '1933365eoRhSv',
        ')\x22\x20d=\x22M-6\x200Q0-6\x206\x200Q0\x206-6\x200Z\x22\x20fill=\x22',
        '#3B331A',
        'seed',
        '<path\x20class=\x22farm-spark\x22\x20style=\x22animation-delay:-',
        '<ellipse\x20class=\x22farm-fx\x20fx-rain\x22\x20style=\x22animation-delay:',
        'forEach',
        'progress-container',
        '\x2090Q',
        '/jira/dashboards/23864',
        'opt-pos',
        'data-color-mode',
        'customfield_15682',
        'change',
        '[data-testid=\x22issue.views.issue-base.foundation.status.status-field-wrapper\x22]\x20button,\x20[data-testid*=\x22status-button\x22],\x20#status-val',
        'keydown',
        'bird',
        'newValue',
        '#EAB308',
        'API\x20fetch\x20failed:\x20',
        'en-US',
        '</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20',
        '\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-water\x22\x20style=\x22width:',
        'dead',
        'farm-pop',
        'farm-shake',
        'M3-7V0M6-7V0',
        '<ellipse\x20cx=\x22-2\x22\x20cy=\x22-8\x22\x20rx=\x221.7\x22\x20ry=\x226\x22\x20fill=\x22',
        '<g\x20transform=\x22translate(54\x20',
        '(<b>',
        '#ffd27a',
        'M54\x20108L50\x2070L68\x2060L76\x2082',
        'accountId',
        '</g><g\x20class=\x22pose-sleep\x22>',
        '<ellipse\x20cx=\x22-1\x22\x20cy=\x22-6\x22\x20rx=\x225.5\x22\x20ry=\x227.5\x22\x20fill=\x22',
        '\x22\x20r=\x221\x22\x20fill=\x22',
        '\x22\x20rx=\x224.5\x22\x20ry=\x222.8\x22\x20fill=\x22',
        '#c39a4c',
        'status',
        '#cfeafd',
        'opt-fun',
        'diffMins',
        '\x22\x20y=\x22',
        '#d9a93e',
        '#8a6a30',
        'crack',
        'font',
        '\x0aThank\x20you!',
        '\x22/><ellipse\x20cx=\x22-1\x22\x20cy=\x22',
        'done',
        'customfield_11300',
        'matches',
        'url(#fpet)',
        'type',
        '/browse/',
        'coffee',
        'closed',
        'storage',
        'data-theme',
        '_lvl',
        '<g\x20class=\x22pet-ball\x22><circle\x20cx=\x2215\x22\x20cy=\x22-3\x22\x20r=\x223\x22\x20fill=\x22#e03b30\x22/><path\x20d=\x22M12.5-4.5Q15-3\x2017.5-4.5\x22\x20stroke=\x22#fff\x22\x20stroke-width=\x220.8\x22\x20fill=\x22none\x22/></g>',
        'getItem',
        '🌾\x20Lúa',
        's\x22\x20',
        'btn-cancel-cfg',
        'beforeend',
        '#e03b30',
        '17:00-01:30',
        'top',
        'add',
        'rel',
        'sqrt',
        'farm-walk',
        'mr-folder-iframe',
        'random',
        '#ffb7d0',
        'btn-minimize',
        'Click:\x20Short\x20Form\x20|\x20Dbl-Click:\x20Detailed\x20Form',
        '#8f8f99',
        '\x22\x20r=\x221.1\x22\x20fill=\x22#3b9dff\x22/>',
        '<g\x20class=\x22farm-bug\x22\x20transform=\x22translate(',
        '12h\x20->\x200h\x20before\x20Deadline',
        '<path\x20class=\x22farm-fx\x20fx-rise\x22\x20style=\x22animation-delay:',
        '<path\x20d=\x22M3-1l4\x201.5-4\x201.5Z\x22\x20fill=\x22#e8890c\x22/>',
        '\x22\x20r=\x221.8\x22\x20fill=\x22#e8890c\x22/>',
        'mervyn-shadow-host',
        'sunflower',
        'position:\x20fixed;\x20bottom:\x2020px;\x20z-index:\x20999999;\x20transition:\x20transform\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20left\x200.4s\x20ease,\x20right\x200.4s\x20ease;',
        '#222',
        'userAgent',
        '\x22\x20font-size=\x227\x22\x20font-weight=\x22800\x22\x20fill=\x22#5c3b1e\x22\x20text-anchor=\x22middle\x22>',
        'url(#fsoil)',
        '#3f1f0a',
        '#b9aeb0',
        'iframe',
        'M54\x20107V90',
        '</g>',
        'No\x20Data',
        '#e8a80a',
        'M63\x20109L64\x2020',
        '<circle\x20cx=\x22-2\x22\x20cy=\x22-4\x22\x20r=\x223\x22\x20fill=\x22',
        'open',
        '#c9819b',
        'Ra\x20thêm\x20lá',
        'min',
        '#dcf29a',
        'Z\x22\x20fill=\x22#8e2f5c\x22/>',
        'off',
        'fields',
        'toString',
        '<path\x20d=\x22M45\x2032Q54\x2012\x2063\x2032Q54\x2026\x2045\x2032Z\x22\x20fill=\x22#ffc21a\x22/>',
        '🍌\x20Chuối',
        '\x22\x20cy=\x22',
        '#5f5f6b',
        '\x22\x20stroke-width=\x22',
        'M0-17q-5-6-3-10M0-17q1-7\x204-9M0-17q5-3\x208-3',
        'crop',
        'pet-jump',
        'q12\x202\x2014\x2014',
        'KeyU',
        ',\x0aCould\x20you\x20please\x20help\x20with\x20this\x20QC2?\x0a•\x20',
        'max',
        'Không',
        '\x20-1q3-3\x206-7M',
        '#713F12',
        'petTimer',
        '#ff9fc0',
        'M0\x200V-40M0-14l-8-6M0-22l8-6M0-30l-6-5',
        'reset',
        'mr-db-list',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div><div\x20class=\x22time-sub\x22></div>',
        'KeyZ',
        'url(#fbark)',
        '<text\x20class=\x22farm-spark\x22\x20x=\x22',
        'href',
        ']</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-assignee\x22>',
        'backgroundColor',
        'rgba(222,\x2053,\x2011,\x200.5)',
        '#7c0f0a',
        '<circle\x20r=\x2214\x22\x20fill=\x22',
        'name',
        '#a0522d',
        '#8a3a26',
        'h\x20before\x20Deadline',
        'parentNode',
        '<circle\x20cx=\x22',
        '\x22\x20y=\x2222\x22\x20font-size=\x229\x22\x20font-weight=\x22800\x22\x20fill=\x22#6b778c\x22>z\x20z</text>',
        '-3l-2\x203M',
        '#ffd21f',
        '\x22\x20stroke=\x22#d3e8a0\x22\x20stroke-width=\x220.7\x22\x20opacity=\x220.7\x22\x20fill=\x22none\x22/></g>',
        'abs',
        '<circle\x20class=\x22farm-spark\x22\x20style=\x22animation-delay:-',
        '#fbfbfb',
        'json',
        'floor',
        '#8a4a20',
        'right',
        '%\x22>',
        'Vươn\x20cao',
        '#8f7636',
        '#2e1707',
        '\x22\x20stroke-width=\x220.8\x22/>',
        'budbig',
        'link',
        '/rest/api/3/myself',
        'l1\x202\x202\x201-2\x201-1\x202-1-2-2-1\x202-1Z\x22\x20fill=\x22#fff3a0\x22/>',
        'includes',
        'tag',
        '#4e3a1a',
        'checked',
        '<path\x20transform=\x22translate(',
        'gentle',
        'alwaysExpand',
        'opt-pet',
        '#6faf34',
        '\x22\x20stroke-width=\x220.6\x22\x20transform=\x22rotate(-20\x20-2\x20-4)\x22/><ellipse\x20cx=\x221.5\x22\x20cy=\x22-8\x22\x20rx=\x221.7\x22\x20ry=\x226\x22\x20fill=\x22',
        'mr-progress-marker',
        '#ff9a7a',
        '\x22\x20stroke-width=\x220.4\x22\x20transform=\x22rotate(30\x20-1\x20-6)\x22/><ellipse\x20cx=\x22-3\x22\x20cy=\x22-2.5\x22\x20rx=\x224\x22\x20ry=\x222.8\x22\x20fill=\x22',
        'body',
        '#f2a7c3',
        '\x27,\x20\x27_blank\x27)\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-time\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22db-time-icon\x22>',
        'farm-drive',
        's\x22\x20d=\x22M',
        '#filter-select-none',
        'Click\x20to\x20Toggle\x20Timeline\x20(Auto-close\x207s)',
        '#EF4444',
        'mr_farm_fun',
        'M2-13L8-14',
        'bug',
        'panel',
        '#e8890c',
        'h\x20->\x200h\x20before\x20Deadline',
        'dispatchEvent',
        'corn',
        '<svg\x20viewBox=\x220\x200\x20154\x2046\x22\x20width=\x22100%\x22\x20style=\x22display:block\x22>',
        'box\x20box-gap',
        'var(--box-color)',
        'pig',
        'test',
        'l-3-4',
        '<circle\x20cx=\x22141\x22\x20cy=\x228\x22\x20r=\x224\x22\x20fill=\x22#f4f1d0\x22/><circle\x20cx=\x22139\x22\x20cy=\x227\x22\x20r=\x223.5\x22\x20fill=\x22',
        '#5f4330',
        '<g\x20transform=\x22translate(54\x2072)\x20scale(',
        'M-5-2l-3\x202M-1-2l-1\x202M3-2l2\x202',
        '#b4b4bd',
        'getHours',
        'innerHTML',
        '\x2043)\x20scale(',
        'bottom',
        '\x2048',
        '#86EFAC',
        '<path\x20d=\x22M68\x20',
        'dog',
        '#FEF9C3',
        '\x22\x20r=\x221.2\x22\x20fill=\x22#fff\x22/>',
        '#5a2d14',
        '\x22\x20stroke-width=\x220.4\x22\x20',
        'created',
        'bloom',
        '#ffd9b0',
        'square',
        'scale',
        '\x20|\x20QC2:\x20',
        '#f28cb1',
        'sin',
        'writeText',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-card-main\x22\x20style=\x22--box-bg:\x20',
        'getContext',
        'green',
        'minDiff',
        '#8d8371',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-info\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22farm-target\x22\x20title=\x22Target\x22\x20style=\x22left:',
        '\x22\x20stroke=\x22#1f4416\x22\x20stroke-width=\x220.35\x22/>',
        'Timeline\x20(Always\x20Expanded)',
        'water',
        'opt-scale',
        '<div\x20class=\x22db-group',
        'http://www.w3.org/2000/svg',
        '\x0a•\x20Deadline:\x20',
        'items',
        'head',
        '#FFC400',
        'rotate(',
        '🌽\x20Ngô',
        'btn-save-farm',
        'Cây\x20con',
        '#a8884a',
        '</g></g></svg>',
        'appendChild',
        'quality\x20control\x202',
        'replace',
        'toFixed',
        '#f2b50c',
        '\x22\x20stroke=\x22#2c4f1c\x22\x20stroke-width=\x220.6\x22/><path\x20d=\x22M0\x200Q16-3\x2031-3',
        'q12\x202\x2014\x2016',
        'track-2',
        'mr-filter-btn',
        'customfield_10701',
        'en-GB',
        'theme',
        'dark-mode',
        '<ellipse\x20cx=\x22-2.5\x22\x20cy=\x220\x22\x20rx=\x221.8\x22\x20ry=\x223.6\x22\x20fill=\x22',
        'month',
        'querySelector',
        'gone',
        '\x20-10\x20',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-garden\x22>',
        'M9-6q4-7\x209-6M8-7q1-7\x205-9',
        'remain',
        ')\x22\x20d=\x22M0\x200C3-9\x2014-12\x2017-7L20-6L18-3L22\x200L18\x203L20\x206L17\x207C14\x2012\x203\x209\x200\x200Z\x22\x20fill=\x22url(#',
        'every',
        'M30\x2052l-5-12M78\x2048l5-13M54\x2028l7-9M44\x2032l-8-4',
        'cssText',
        '\x22\x20ry=\x22',
        'map',
        'clipboard',
        'M54\x20108Q51\x2088\x2054\x2064M53\x2090L40\x2078M54\x2080L68\x2068',
        '--box-bg',
        '#3f2614',
        'message',
        '<g\x20class=\x22farm-cheer\x22\x20style=\x22animation-delay:-',
        '<path\x20d=\x22M-8-13h5v7h-5Z\x22\x20fill=\x22#c9a86a\x22/>',
        '<circle\x20class=\x22farm-drop\x22\x20style=\x22animation-delay:-',
        '.farm-plant',
        '<g\x20transform=\x22translate(0\x2045)\x22><g\x20class=\x22pet-move\x22\x20style=\x22transform:translateX(120px)\x22><g\x20class=\x22pet-turn\x22><g\x20class=\x22pet-jumper\x22><g\x20class=\x22pet-body\x22\x20transform=\x22scale(0.75)\x22>',
        '\x22\x20r=\x22',
        'match',
        '<g\x20class=\x22farm-fx\x20fx-cloud\x22><g\x20fill=\x22#8fa9c4\x22><ellipse\x20cx=\x220\x22\x20cy=\x229\x22\x20rx=\x2215\x22\x20ry=\x224.5\x22/><ellipse\x20cx=\x22-5\x22\x20cy=\x226\x22\x20rx=\x227\x22\x20ry=\x224.5\x22/><ellipse\x20cx=\x225\x22\x20cy=\x226.5\x22\x20rx=\x226\x22\x20ry=\x224\x22/></g>',
        '#7a3424',
        '#a9a52e',
        'keys',
        '#c9a3a0',
        '\x22\x20stroke-width=\x220.4\x22\x20transform=\x22rotate(',
        ')\x20translate(-54\x20-108)\x22><g\x20class=\x22',
        'hour',
        '-15\x203-10Z\x22\x20fill=\x22',
        '#2b3a67',
        'shadowRoot',
        'Copied\x20Simple\x20Slack!',
        '\x22\x20opacity=\x220.45\x22/>',
        '#c9a08f',
        'M-7-4H4',
        'now',
        '🎯\x20DIRECT\x20DOM\x20RADAR',
        '<path\x20d=\x22M',
        'opt-motion',
        '<path\x20class=\x22pet-leg\x22\x20style=\x22animation-delay:-',
        'sleep',
        '(prefers-color-scheme:\x20dark)',
        'mr-filter-popup',
        '\x22/><stop\x20offset=\x221\x22\x20stop-color=\x22',
        ')\x22\x20stroke=\x22#1f4416\x22\x20stroke-width=\x220.5\x22/>',
        '#77777f',
        'Jira\x20Tool\x20Pro\x20-\x20Auth\x20Error:',
        'sit',
        'slice',
        '#ef7a1a',
        '#9c6a40',
        '<path\x20d=\x22M54\x20',
        '\x22\x20r=\x220.9\x22\x20fill=\x22#222\x22/>',
        'entries',
        'settings-popup',
        'timer',
        'theme-liquid',
        'U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery',
        'q1.5\x201.2\x203\x200',
        '.pet-turn',
        '#a58b3a',
        '<g\x20transform=\x22translate(',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-empty\x22\x20style=\x22text-align:\x20left;\x20padding:\x2016px\x2012px;\x20font-size:\x2011px;\x20line-height:\x201.6;\x20color:\x20var(--text-primary);\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20🔍\x20Không\x20có\x20task\x20nào\x20khớp\x20bộ\x20lọc\x20hiện\x20tại.\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
        '\x20[Dashboard]\x20',
        'M-\x20Trinh\x20Kim\x20Ngoc\x20(Mon)',
        '#3B2A1A',
        '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22farm-deadline\x22\x20title=\x22Deadline\x22>',
        'setItem',
        '#d2cc63',
        'pose',
        'visibilitychange',
        'Jira\x20Tool\x20Pro\x20-\x20API\x20Fetch\x20Error:',
        'concat',
        '\x22/><circle\x20r=\x229\x22\x20fill=\x22',
        'description',
        '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22db-time-val\x22>',
        'contains',
        'jiraToolProSettings',
        '🍅\x20Cà\x20chua',
        'duck',
        '#6e5020',
        'bud',
        ')\x22\x20d=\x22M0\x200Q12\x2014\x202\x2032Q2\x2016-5\x207Z\x22\x20fill=\x22#ffd21f\x22\x20stroke=\x22#8a7410\x22\x20stroke-width=\x221\x22/>',
        'Đang\x20chờ\x20dữ\x20liệu',
        'lively',
        '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-info\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-key\x22>',
        'left',
        'farm',
        'text',
        '#ffe27a',
        '\x20<span>[',
        '#d92b1c',
        '#e8dcc0',
        '--box-color',
        '#7c5030',
        'position',
        '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
        '\x20107Q',
        '🦆\x20Vịt',
        '#8f9436',
        '#fff',
        '#62601f',
        'from',
        'mr-marker-yellow',
        'Copied\x20path!',
        'rabbit',
        '#7fbf3f',
        '#6b5636',
        'toggle',
        ')\x22><circle\x20r=\x224\x22\x20fill=\x22',
        '\x22\x20r=\x220.9\x22\x20fill=\x22#f7f3d0\x22/>',
        'strawberry',
        'oslo-clock',
        'UTC',
        '🌻\x20Hướng\x20dương',
        'mouse',
        'Loading...',
        'opt-expand',
        'ripe',
        '<ellipse\x20cx=\x224.5\x22\x20cy=\x221\x22\x20rx=\x222.2\x22\x20ry=\x222.6\x22\x20fill=\x22#e8849a\x22/><circle\x20cx=\x224\x22\x20cy=\x220.4\x22\x20r=\x220.6\x22\x20fill=\x22#7a3040\x22/><circle\x20cx=\x225.2\x22\x20cy=\x221.8\x22\x20r=\x220.6\x22\x20fill=\x22#7a3040\x22/>',
        'tasks',
        'radialGradient\x20cx=\x220.35\x22\x20cy=\x220.3\x22\x20r=\x220.75\x22',
        's\x22\x20cx=\x22',
        '#c9973c',
        '#fff07a',
        '<path\x20d=\x22M-2-3q1-4\x202-1q2-3\x202\x201Z\x22\x20fill=\x22#e03b30\x22/><circle\x20cx=\x223\x22\x20cy=\x223\x22\x20r=\x221.2\x22\x20fill=\x22#e03b30\x22/>',
        'block',
        'startsWith',
        '<path\x20d=\x22M0\x2040Q40\x2036\x2080\x2040T154\x2039V46H0Z\x22\x20fill=\x22#8fbf4d\x22/>',
        '<ellipse\x20cx=\x224\x22\x20cy=\x221.5\x22\x20rx=\x22',
        '\x2076\x20',
        'dark',
        '#d9730d',
        '.pet-zz',
        '\x22\x20cy=\x2213\x22\x20rx=\x220.7\x22\x20ry=\x221.8\x22\x20fill=\x22#3b9dff\x22/>',
        '#c2a94e',
        '0\x200\x20154\x2046',
        '\x200)\x20scale(-1\x201)\x22>',
        'M54\x20106Q',
        'mr-shift-text',
        '#5f8f35',
        'petX',
        '#ad8a45',
        '#8a8a34',
        '<path\x20class=\x22farm-spark\x22\x20d=\x22M',
        '<g\x20class=\x22pose-walk\x22\x20transform=\x22scale(0.85)\x22>',
        'image/png',
        '#FF991F',
        '#4a2c1a',
        '<path\x20d=\x22M0\x2018C-12\x2010-11-4-7-10C-6\x202-3\x209\x200\x2018ZM0\x2018C12\x2010\x2011-4\x207-10C6\x202\x203\x209\x200\x2018Z\x22\x20fill=\x22',
        'matchMedia',
        '#6e4a2c',
        'closest',
        'style',
        '<ellipse\x20cy=\x22',
        '<g\x20class=\x22pose-walk\x22>',
        '.pet-jumper',
        'text/plain',
        'length',
        'url(#fl)',
        'fgr',
        '#3B1F1F',
        '42jebMnb',
        '\x22\x20transform=\x22rotate(20\x20-2.5\x200)\x22/>',
        ';\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20',
        '#d3e8a0',
        '/favicon.ico',
        '#25648f',
        '#e8e2d4',
        '10px',
        'info-zone',
        '\x22\x20r=\x222.6\x22\x20fill=\x22#fff\x22\x20stroke=\x22',
        '#d6457a',
        'class',
        '#ffd43b',
        'M54\x20108Q52\x20',
        '\x20107Z\x22\x20fill=\x22',
        'dataset',
        'det-target',
        'in\x20progress',
        'pet',
        'toLocaleTimeString',
        '<path\x20d=\x22M24\x2084H84L76\x20112H32Z\x22\x20fill=\x22#b97a3d\x22/><path\x20d=\x22M27\x2094H81M30\x20103H78\x22\x20stroke=\x22#8a5426\x22\x20stroke-width=\x223\x22\x20fill=\x22none\x22/><rect\x20x=\x2221\x22\x20y=\x2280\x22\x20width=\x2266\x22\x20height=\x228\x22\x20rx=\x224\x22\x20fill=\x22#8a5426\x22/>',
        'getMinutes',
        'seedling',
        '#86684f',
        'bar',
        '#8993a4',
        'motion',
        '20hKGZrG',
        '\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22\x20d=\x22',
        'Settings\x20synced\x20to\x20Cloud!',
        '#7d663c',
        'iridescent',
        'push',
        '<div\x20class=\x22farm-flag\x22\x20style=\x22left:',
        'trim',
        ')\x20translate(-54\x20-72)\x22>',
        '#f2789b',
        '</text>',
        '\x20Deadline\x20in\x20',
        'date',
        '#4f9a2c',
        'opt-view',
        'rice',
        'Còn\x20nhiều\x20thời\x20gian',
        '\x2054\x20',
        'filter-popup',
        'Farm\x20Game',
        'var(--box-bg)',
        '#ffd3e2',
        'urcxo',
        'chicken',
        'tomato',
        'transformOrigin',
        'Europe/Oslo',
        'harvestLate',
        'tall',
        '<path\x20d=\x22M5-17L15-2\x22\x20stroke=\x22#7a4a2b\x22\x20stroke-width=\x221.8\x22/><path\x20d=\x22M15-2l-5\x202\x201-4Z\x22\x20fill=\x22#6c757d\x22/></g>',
        'minimized',
        '🐰\x20Thỏ',
        '<path\x20class=\x22pet-tail\x22\x20',
        'displayName',
        '🐦\x20Chim',
        '#6f8f34',
        'exclamation',
        'fun',
        'mr-settings-content',
        '#ffe3ec',
        '\x22\x20style=\x22animation-delay:',
        '#6a3420',
        '/rest/api/3/user/properties/jiratool_settings?accountId=',
        '#b39b45',
        'var(--bg-box)',
        'Ụt\x20ịt!',
        'rotate(0\x2054\x2030)',
        'transition',
        '#d9ab74',
        'sakura',
        '#b8907a',
        'url(#fw)',
        'h\x20->\x20',
        'Bay\x20nè!',
        'url(#fred)',
        '\x22\x20cy=\x2243\x22\x20r=\x221.3\x22\x20fill=\x22#7a4a2b\x22/>',
        '\x22\x20stroke=\x22',
        '🐐\x20Dê',
        's\x22><g\x20class=\x22',
        'px)',
        '#f3e2b8',
        'day',
        'grow',
        'mr-farm-popup',
        'Beee!',
        'xo\x20editing',
        '\x22/><path\x20d=\x22M-6-4Q-8\x202-5\x207M6-4Q8\x202\x205\x207\x22\x20stroke=\x22#000\x22\x20stroke-width=\x220.6\x22\x20opacity=\x220.15\x22\x20fill=\x22none\x22/><ellipse\x20cx=\x22-4.5\x22\x20cy=\x22-2.5\x22\x20rx=\x222\x22\x20ry=\x223.2\x22\x20fill=\x22#fff\x22\x20opacity=\x220.6\x22\x20transform=\x22rotate(35\x20-4.5\x20-2.5)\x22/><path\x20d=\x22M0-6L-7-4L-3-8L-6-11L-1-9L0-13L2-9L7-11L4-8L8-4Z\x22\x20fill=\x22#3c7a22\x22/></g>',
        'div',
        '\x22\x20rx=\x221.9\x22\x20ry=\x223.6\x22\x20fill=\x22',
        'Z:\x5c01.Ursin\x20Photo',
        'translateX(',
        'sort',
        'Minimize\x20/\x20Expand',
        'young',
        '\x2056\x20',
        '#9bd35a',
        '<path\x20d=\x22',
        'goat',
        '#44281a',
        '<path\x20d=\x22M44\x20110Q54\x20100\x2050\x2086Q48\x2074\x2052\x2066L60\x2068Q56\x2080\x2060\x2092Q60\x20104\x2068\x20110Q58\x20107\x2055\x20110Z\x22\x20fill=\x22url(#fbark)\x22/>',
        '.filter-check',
        'click',
        'M54\x20108Q46\x2068\x2062\x2062Q78\x2056\x2080\x2080',
        'createElement',
        '#9d7a5c',
        ')\x22\x20d=\x22M0\x200Q7-7\x2015\x200Q7\x207\x200\x200Z\x22\x20fill=\x22url(#',
        'attachShadow',
        'width',
        'normalize',
        'transform',
        ';\x22\x20onclick=\x22window.open(\x27/browse/',
        '🔴\x20Jira\x20Tool\x20Pro:\x20Access\x20DENIED.\x20You\x20are\x20not\x20in\x20the\x20Editor\x20(E)\x20group.',
        'Quá\x20deadline\x20hơn\x201\x20ngày,\x20tàn',
        '.water-btn',
        '\x22\x20stroke-width=\x220.4\x22/>',
        '.customfield_10602',
        '#8a5426',
        'url(#for)',
        '</div>',
        'M54\x20108Q52\x2096\x2054\x2082',
        'span',
        'url(#fgr)',
        'stringify',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20',
        'Nụ\x20lớn',
        'stage',
        'button',
        '<text\x20class=\x22farm-fx\x20fx-rise\x22\x20x=\x22',
        'same-origin',
        'M2-13L8-12',
        'Overdue\x20',
        'mr-settings-popup',
        'Chíp!',
        '\x20=\x20chuột\x20phải',
        'mr-db-panel',
        ']\x20⏱\x20',
        'mr-fill-2',
        '#dbbcae',
        'viewBox',
        'emoji',
        'shiftKey',
        '<ellipse\x20cx=\x22',
        'mr-shift-fill',
        'log',
        '#DE350B',
        'track-1',
        'M-1-4q-2-6-6-6M2-4q0-6-3-8',
        '#7a3a24',
        'get',
        'q-9\x204-13-3',
        'Thu\x20hoạch\x20hơi\x20trễ',
        'M54\x20107Q60\x2096\x2066\x2091',
        'code',
        'operator',
        ')\x22><path\x20d=\x22M0\x2013C-7\x209-12\x201-10-5C-8-10-3-9\x200-7C3-9\x208-10\x2010-5C12\x201\x207\x209\x200\x2013Z\x22\x20fill=\x22',
        '</g><g\x20class=\x22pose-sit\x22>',
        'assignee',
        '#4a7a30',
        '#8a3a2a',
        '.panel',
        '#ffc1d8',
        'className',
        '<option\x20value=\x22',
        '#f2b91d',
        'application/json',
        'flex',
        '#3f2416',
        '#14532D',
        'mr-marker-red',
        'NFC',
        'active-val',
        'view',
        '01:30-09:30',
        'mr-fill-1',
        'q-18-10-10-28q0\x2018\x2010\x2028q10-10\x2010-28q8\x2018-10\x2028Z\x22\x20fill=\x22#7fbf3f\x22/>',
        '#f4d35e',
        'icon',
        'fred',
        'opt-crop',
        'pct',
        'busy',
        '\x2045q-2-8\x203-9l-1-3h5l-1\x203q5\x201\x203\x209Z\x22\x20fill=\x22#d2ad6b\x22\x20stroke=\x22#8a5426\x22\x20stroke-width=\x220.7\x22/>',
        '#5a3214',
        '#6e4426',
        'Sát\x20deadline,\x20héo\x20nặng',
        '#5a2a18',
        '</div><div\x20class=\x22time-sub\x22>[',
        'textContent',
        'mr-oslo-clock',
        'pathname',
        'cos',
        '#7a6544',
        '<g\x20class=\x22fx-root\x22></g>',
        'accent',
        '#FFEDD5',
        'year',
        'sprout',
        'host',
        'noopener\x20noreferrer',
        'heart',
        '\x200\x20',
        '_blank',
        'childElementCount',
        'bottom\x20right',
        'JIRA_DOM_SCRAPED_TASKS',
        '#ffffff',
        'quality\x20control',
        ')\x20scale(',
        '/rest/api/2/issue/',
        '<path\x20d=\x22M3-0.5h5q0\x202.5-5\x202.5Z\x22\x20fill=\x22#e8890c\x22/>',
        'farm-box',
        ')\x22><path\x20d=\x22M0\x200C-12-10-12-32\x200-44C12-32\x2012-10\x200\x200Z\x22\x20fill=\x22url(#',
        'M-2-3V0M3-3V0',
        '.fx-root',
        'q2-1\x204\x202q2-3\x204-2\x22\x20stroke=\x22#3b3f5c\x22\x20stroke-width=\x220.9\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22/></g>',
        '%\x22></div>',
        '\x22\x20style=\x22animation-delay:-',
        'target',
        'var(--text-primary)',
        'Lọc\x20theo\x20Deadline',
        '🟢\x20Jira\x20Tool\x20Pro:\x20Authenticated\x20high\x20privilege\x20for\x20',
        'hidden',
        '\x22/><g\x20class=\x22farm-cloud\x22\x20fill=\x22#fff\x22\x20opacity=\x220.85\x22><ellipse\x20cx=\x2230\x22\x20cy=\x228\x22\x20rx=\x228\x22\x20ry=\x223\x22/><ellipse\x20cx=\x2234\x22\x20cy=\x226\x22\x20rx=\x224.5\x22\x20ry=\x223\x22/></g>',
        'resource',
        'M54\x20107Q',
        '\x22\x20rx=\x22',
        'M54\x20108Q50\x2090\x2054\x2066M53\x2090L40\x2076M54\x2080L68\x2066',
        '🐭\x20Chuột',
        '#c9d86a',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22settings-content\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Timeline\x20View:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-view\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22bar\x22>Progress\x20Bar\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22farm\x22>Farm\x20Game</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Cây\x20trồng\x20(Farm\x20Game):</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-crop\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22sunflower\x22>🌻\x20Hướng\x20dương\x20(Mặc\x20định)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22rice\x22>🌾\x20Lúa</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22tomato\x22>🍅\x20Cà\x20chua</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22apple\x22>🍎\x20Táo</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22corn\x22>🌽\x20Ngô</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22strawberry\x22>🍓\x20Dâu\x20tây</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22banana\x22>🍌\x20Chuối</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22coffee\x22>☕\x20Cà\x20phê</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22sakura\x22>🌸\x20Hoa\x20anh\x20đào</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Chuyển\x20động\x20(Farm\x20Game):</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-motion\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22off\x22>Tắt</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22gentle\x22>Nhẹ\x20(Mặc\x20định)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22lively\x22>Sinh\x20động</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Trò\x20vui\x20(tưới,\x20rung\x20cây,\x20bắt\x20sâu):</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-fun\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22on\x22>Bật\x20(Mặc\x20định)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22off\x22>Tắt</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Vật\x20nuôi:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-pet\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20',
        '\x22\x20r=\x223.2\x22\x20fill=\x22',
        'value',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TARGET\x20GAP</div>',
        'Hi\x20',
        'link[rel*=\x27icon\x27]',
        '3663869YBeYOy',
        'PUT',
        'join',
        'nextBug',
        'scheduled',
        'customfield_10602',
        'Dưới\x2030\x20phút\x20/\x20Quá\x20hạn',
        'toLowerCase',
        'Cục\x20tác!',
        '\x2030)\x22><circle\x20r=\x227\x22\x20fill=\x22transparent\x22/><g\x20class=\x22farm-fx\x20fx-wiggle\x22>',
        'M52\x2074Q60\x2071\x2066\x2074M52\x2046Q60\x2043\x2066\x2046',
        '#765640',
        '#80662e',
        '#e8f0c0',
        'summary',
        'stroke=\x22',
        'innerText',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22filter-title\x22>Lọc\x20theo\x20Deadline</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22green\x22\x20checked>\x20🟢\x20Còn\x20nhiều\x20thời\x20gian</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22yellow\x22\x20checked>\x20🟡\x20Còn\x201\x20-\x202\x20giờ</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22orange\x22\x20checked>\x20🟠\x20Còn\x2030\x20-\x2060\x20phút</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22red\x22\x20checked>\x20🔴\x20Dưới\x2030\x20phút\x20/\x20Quá\x20hạn</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22filter-actions\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20id=\x22filter-select-all\x22>Chọn\x20tất\x20cả</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20id=\x22filter-select-none\x22>Bỏ\x20chọn</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        '#9d9a37',
        '🍓\x20Dâu\x20tây',
        ')\x22\x20d=\x22M0\x200Q7\x205\x203\x2013Q1\x206-3\x203Z\x22\x20fill=\x22',
        '#dbe77a',
        'm\x20left!',
        '#c0281c',
        '2-digit',
        'Opening\x20folder...',
        'data',
        'issue',
        'lbl-deadline',
        '<div\x20class=\x22db-operator\x22>👤\x20',
        'Q55\x20',
        '🐔\x20Gà',
        '#filter-select-all',
        '<path\x20d=\x22M-3-2l1-6\x203\x204ZM1-4l3-4\x201\x206Z\x22\x20fill=\x22',
        '</defs>',
        '#ff8fa3',
        'dashboard-panel',
        'circle',
        '#3c7a22',
        '8MzlFRF',
        '<defs>',
        'toDataURL',
        '\x22/></',
        'then',
        '20px',
        '<circle\x20cx=\x226\x22\x20cy=\x22-0.5\x22\x20r=\x222.4\x22\x20fill=\x22#e8622c\x22/><circle\x20cx=\x226.8\x22\x20cy=\x22-1.2\x22\x20r=\x220.6\x22\x20fill=\x22#222\x22/></g></g>',
        '.customfield_10800',
        ')\x22\x20stroke=\x22#2c4f1c\x22\x20stroke-width=\x220.6\x22/>',
        '\x22\x20stroke=\x22#b86f05\x22\x20stroke-width=\x220.5\x22/>',
        'scale(',
        '\x22/><path\x20',
        '<path\x20d=\x22M-6\x20',
        'set',
        'pending',
        '483912CQHMun',
        'stat-left',
        'mr-gap',
        'default',
        '#8d7446',
        'Gâu!',
        'filter',
        'string',
        'mr-marker-deadline',
        'ceil',
        '#f7a8b8',
        'getElementById',
        'remove',
        '926aXAnRp',
        '#9c7b34',
        ';\x20--box-color:\x20',
        '#5cae38',
        'Z\x22\x20fill=\x22',
        ')\x22><path\x20d=\x22M0-7C6-11\x2012-6\x2011\x201C10\x208\x205\x2010\x200\x2010S-10\x208-11\x201C-12-6-6-11\x200-7Z\x22\x20fill=\x22',
        '#5aad3a',
        '\x20db-group-framed',
        'key',
        '<path\x20',
        'btn-filter-active',
        '#6cc04a',
        '.pet-move',
        'Đang\x20lớn',
        ';\x22>',
        '#6e5a3c',
        'display',
        ',\x20Alt+Shift+'
    ];
    _0x218e = function () {
        return _0x1bd4ed;
    };
    return _0x218e();
}
