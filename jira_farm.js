// ==UserScript==
// @name         Jira Tool Pro (Direct DOM Scanner)
// @namespace    http://tampermonkey.net/
// @version      8.10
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

(function (_0x193acb, _0x2009c7) {
    const _0x4e00f8 = _0x1adb;
    const _0x235a0f = _0x193acb();
    while (!![]) {
        try {
            const _0x47bb22 = parseInt(_0x4e00f8(0x2b5)) / 0x1 * (-parseInt(_0x4e00f8(0x1e7)) / 0x2) + parseInt(_0x4e00f8(0x3a2)) / 0x3 * (-parseInt(_0x4e00f8(0x48b)) / 0x4) + -parseInt(_0x4e00f8(0x33a)) / 0x5 * (-parseInt(_0x4e00f8(0x1c0)) / 0x6) + -parseInt(_0x4e00f8(0xa0)) / 0x7 + -parseInt(_0x4e00f8(0x369)) / 0x8 + -parseInt(_0x4e00f8(0x18c)) / 0x9 + -parseInt(_0x4e00f8(0x45f)) / 0xa * (-parseInt(_0x4e00f8(0x2a0)) / 0xb);
            if (_0x47bb22 === _0x2009c7) {
                break;
            } else {
                _0x235a0f['push'](_0x235a0f['shift']());
            }
        } catch (_0x376bb1) {
            _0x235a0f['push'](_0x235a0f['shift']());
        }
    }
}(_0x3d55, 0xbcf74));
(function () {
    'use strict';
    const _0x1b2a41 = _0x1adb;
    function _0x304af6(_0x259b0d) {
        const _0x194b0c = _0x1adb;
        return (_0x259b0d || '')[_0x194b0c(0x155)](/\s*[-–—]\s+(?:[^-–—]*\bservice|professional standard|xo[\s-]*editing)\b.*$/i, '')[_0x194b0c(0xd8)]();
    }
    const _0x3d16ae = ![];
    function _0x209075() {
        const _0x449e38 = _0x1adb;
        return /\/browse\/IN-\d+/i[_0x449e38(0x43d)](location[_0x449e38(0x167)]);
    }
    function _0xf913a4() {
        const _0x154472 = _0x1adb;
        if (!_0x3d16ae)
            return;
        let _0x2cdc94 = document[_0x154472(0x250)](_0x154472(0x2f4));
        if (_0x2cdc94['length'] === 0x0)
            return;
        let _0x139154 = [];
        let _0x4b1fb1 = Date[_0x154472(0x377)]();
        _0x2cdc94[_0x154472(0x397)](_0x7ca9f2 => {
            const _0xa866b7 = _0x154472;
            let _0x1af62d = _0x7ca9f2['querySelector']('.issuekey');
            let _0x58ba15 = _0x7ca9f2[_0xa866b7(0x13f)](_0xa866b7(0xf7));
            let _0x343fb0 = _0x7ca9f2[_0xa866b7(0x13f)](_0xa866b7(0x485));
            let _0x130082 = _0x7ca9f2[_0xa866b7(0x13f)](_0xa866b7(0xb6));
            let _0xb3e6e4 = _0x7ca9f2['querySelector'](_0xa866b7(0x1de));
            if (_0x1af62d && _0xb3e6e4) {
                let _0x248727 = _0x1af62d[_0xa866b7(0x3f4)][_0xa866b7(0xd8)]();
                let _0x459c64 = _0x58ba15 ? _0x304af6(_0x58ba15[_0xa866b7(0x3f4)]) : '';
                let _0x3b0c75 = _0x343fb0 ? _0x343fb0['innerText'][_0xa866b7(0xd8)]() : '';
                let _0x3c6b5a = _0x130082 ? _0x130082[_0xa866b7(0x3f4)][_0xa866b7(0xd8)]() : '';
                let _0x47b658 = _0xb3e6e4[_0xa866b7(0x1da)](_0xa866b7(0x33b));
                if (_0x47b658) {
                    let _0xae9778 = new Date(_0x47b658)[_0xa866b7(0xdb)]();
                    let _0x5ac721 = Math['floor']((_0xae9778 - _0x4b1fb1) / 0xea60);
                    _0x139154[_0xa866b7(0xec)]({
                        'key': _0x248727,
                        'tag': _0x3b0c75,
                        'summary': _0x459c64,
                        'operator': _0x3c6b5a,
                        'deadlineMs': _0xae9778,
                        'diffMins': _0x5ac721
                    });
                }
            }
        });
        if (_0x139154[_0x154472(0x338)] > 0x0) {
            window[_0x154472(0x162)][_0x154472(0x437)]({
                'type': _0x154472(0x3c0),
                'tasks': _0x139154
            }, '*');
            if (_0x2710d6) {
                clearInterval(_0x2710d6);
                _0x2710d6 = null;
            }
        }
    }
    let _0x2710d6 = setInterval(_0xf913a4, 0x7d0);
    _0xf913a4();
    setTimeout(() => {
        if (_0x2710d6) {
            clearInterval(_0x2710d6);
            _0x2710d6 = null;
        }
    }, 0x4e20);
    setInterval(_0xf913a4, 0x4e20);
    if (window !== window[_0x1b2a41(0x162)])
        return;
    let _0xe56b11 = 0x0;
    let _0x302018 = 0x0;
    let _0x4e1abc = null;
    let _0x3aa42f = ![];
    let _0xa879ff = null;
    let _0x214110 = {
        'position': _0x1b2a41(0x260),
        'scale': 0x1,
        'alwaysExpand': ![],
        'theme': _0x1b2a41(0x206),
        'view': 'bar',
        'crop': 'sunflower',
        'motion': 'gentle',
        'fun': 'on',
        'pet': _0x1b2a41(0x466)
    };
    window[_0x1b2a41(0x2ec)]('storage', _0xf02922 => {
        const _0x28eebf = _0x1b2a41;
        if (_0xf02922[_0x28eebf(0x3cf)] === 'jiraToolProSettings' && _0xf02922[_0x28eebf(0x314)]) {
            try {
                _0x214110 = {
                    ..._0x214110,
                    ...JSON[_0x28eebf(0x127)](_0xf02922[_0x28eebf(0x314)])
                };
                const _0x16c8e2 = document[_0x28eebf(0x1b2)](_0x28eebf(0x298));
                if (_0x16c8e2)
                    _0x4e13b3(_0x16c8e2);
            } catch (_0x28bdbd) {
            }
        }
    });
    let _0x4c4567 = null;
    let _0x1a36b6 = null;
    let _0xc633fe = null;
    let _0x260826 = null;
    let _0xaf74c3 = null;
    let _0x2955c2 = null;
    let _0x577415 = null;
    let _0x4634dc = null;
    let _0x3c81f1 = ![];
    let _0x21cd16 = 'Unassigned';
    let _0x446b4d = _0x1b2a41(0x1c8);
    let _0x13027b = '';
    let _0x42098d = location[_0x1b2a41(0x2fd)];
    let _0x41617f = 0x0;
    let _0x3a8f4b = ![];
    let _0x4a9497 = {
        'emoji': null,
        'url': null
    };
    let _0x488c7b = {};
    let _0x4205e3 = [];
    let _0x5a0ec9 = ![];
    let _0x802188 = {
        'green': !![],
        'yellow': !![],
        'orange': !![],
        'red': !![]
    };
    window[_0x1b2a41(0x2ec)](_0x1b2a41(0x3aa), _0x571d7c => {
        const _0x50d8fe = _0x1b2a41;
        if (_0x571d7c[_0x50d8fe(0x414)] && _0x571d7c[_0x50d8fe(0x414)]['type'] === _0x50d8fe(0x3c0)) {
            let _0x2f657b = _0x571d7c[_0x50d8fe(0x414)][_0x50d8fe(0xe2)];
            let _0x3bda94 = Date['now']();
            _0x2f657b[_0x50d8fe(0x397)](_0x4870c3 => {
                const _0x57616e = _0x50d8fe;
                if (_0x4870c3['diffMins'] !== null && _0x4870c3[_0x57616e(0x2e8)] > 0x0 && _0x4870c3[_0x57616e(0x2e8)] <= 0x3c) {
                    let _0x2c7a55 = _0x4870c3[_0x57616e(0x2e8)] <= 0x14 ? 0x3 : 0x1;
                    let _0x37a2b7 = _0x488c7b[_0x4870c3['key']] || 0x0;
                    if (_0x37a2b7 !== _0x2c7a55) {
                        _0x488c7b[_0x4870c3[_0x57616e(0x3cf)]] = _0x2c7a55;
                        const _0x863e67 = _0x57616e(0x44d)[_0x57616e(0x1ec)](_0x4870c3['key'], _0x57616e(0x224))['concat'](_0x2c7a55);
                        const _0x52e276 = localStorage[_0x57616e(0x15d)](_0x863e67);
                        if (!_0x52e276 || _0x3bda94 - parseInt(_0x52e276) > 0x36ee80) {
                            localStorage[_0x57616e(0xb9)](_0x863e67, _0x3bda94[_0x57616e(0x19e)]());
                            let _0x2ff883 = _0x4870c3[_0x57616e(0x2e8)] <= 0x1e ? '🔴' : '🟡';
                            GM_notification({
                                'title': ''['concat'](_0x2ff883, '\x20[Dashboard]\x20')['concat'](_0x4870c3[_0x57616e(0x3cf)], ':\x20')[_0x57616e(0x1ec)](_0x4870c3[_0x57616e(0x2e8)], _0x57616e(0x1eb)),
                                'text': _0x57616e(0x1c5)['concat'](_0x4870c3[_0x57616e(0x469)], ']\x20')['concat'](_0x4870c3[_0x57616e(0x302)]),
                                'timeout': 0x2710
                            });
                        }
                    }
                }
            });
            _0x2f657b[_0x50d8fe(0x3a7)]((_0x4e43a9, _0x98d69b) => _0x4e43a9[_0x50d8fe(0x2e8)] - _0x98d69b[_0x50d8fe(0x2e8)]);
            _0x4205e3 = _0x2f657b;
            if (location['pathname'][_0x50d8fe(0xd2)](_0x50d8fe(0x157))) {
                _0x1bd15d(Date[_0x50d8fe(0x377)]());
            }
        }
    });
    function _0x4e13b3(_0x29f3d9) {
        const _0x54c76d = _0x1b2a41;
        if (!_0x29f3d9)
            return;
        if (_0x214110[_0x54c76d(0x34f)] === 'left') {
            _0x29f3d9[_0x54c76d(0x1cb)][_0x54c76d(0x260)] = 'auto';
            _0x29f3d9[_0x54c76d(0x1cb)][_0x54c76d(0x1d6)] = _0x54c76d(0x169);
            _0x29f3d9[_0x54c76d(0x1cb)][_0x54c76d(0x3bf)] = _0x54c76d(0x3e2);
        } else {
            _0x29f3d9[_0x54c76d(0x1cb)][_0x54c76d(0x1d6)] = _0x54c76d(0x102);
            _0x29f3d9[_0x54c76d(0x1cb)]['right'] = '20px';
            _0x29f3d9[_0x54c76d(0x1cb)][_0x54c76d(0x3bf)] = _0x54c76d(0x143);
        }
        _0x29f3d9[_0x54c76d(0x1cb)][_0x54c76d(0xc6)] = _0x54c76d(0x345)[_0x54c76d(0x1ec)](_0x214110['scale'], ')');
        _0x29f3d9[_0x54c76d(0x453)][_0x54c76d(0x426)](_0x54c76d(0x408), _0x54c76d(0x9b));
        if (_0x214110[_0x54c76d(0x3a3)] === 'liquid') {
            _0x29f3d9[_0x54c76d(0x453)][_0x54c76d(0x493)](_0x54c76d(0x408));
        } else if (_0x214110[_0x54c76d(0x3a3)] === _0x54c76d(0xea)) {
            _0x29f3d9[_0x54c76d(0x453)][_0x54c76d(0x493)](_0x54c76d(0x9b));
        }
        if (_0x401ec2) {
            const _0x4156dc = _0x401ec2[_0x54c76d(0x1b2)](_0x54c76d(0x2d9));
            if (_0x4156dc) {
                if (_0x214110[_0x54c76d(0x34f)] === _0x54c76d(0x1d6)) {
                    _0x4156dc['style']['right'] = _0x54c76d(0x102);
                    _0x4156dc['style'][_0x54c76d(0x1d6)] = '0';
                } else {
                    _0x4156dc[_0x54c76d(0x1cb)][_0x54c76d(0x1d6)] = _0x54c76d(0x102);
                    _0x4156dc[_0x54c76d(0x1cb)][_0x54c76d(0x260)] = '0';
                }
            }
        }
        const _0x366ab0 = _0x401ec2 && _0x401ec2[_0x54c76d(0x1b2)](_0x54c76d(0xd7));
        if (_0x366ab0) {
            _0x366ab0[_0x54c76d(0x1cb)][_0x54c76d(0x1d6)] = _0x214110[_0x54c76d(0x34f)] === _0x54c76d(0x1d6) ? '0' : 'auto';
            _0x366ab0[_0x54c76d(0x1cb)][_0x54c76d(0x260)] = _0x214110[_0x54c76d(0x34f)] === _0x54c76d(0x1d6) ? _0x54c76d(0x102) : '0';
        }
        if (_0x401ec2) {
            const _0x239fbd = _0x401ec2[_0x54c76d(0x13f)](_0x54c76d(0x454));
            if (_0x239fbd) {
                if (_0x214110['alwaysExpand']) {
                    _0x239fbd['classList']['add']('zoomed');
                    if (_0x2a7dec) {
                        clearTimeout(_0x2a7dec);
                        _0x2a7dec = null;
                    }
                } else {
                    _0x239fbd[_0x54c76d(0x453)]['remove'](_0x54c76d(0x412));
                }
                const _0x4d7465 = _0x401ec2[_0x54c76d(0x13f)]('.progress-container');
                if (_0x4d7465)
                    _0x4d7465[_0x54c76d(0x19a)] = _0x214110[_0x54c76d(0x140)] ? _0x54c76d(0x3b2) : _0x54c76d(0x3ef);
            }
        }
    }
    async function _0x127630(_0x29a411) {
        const _0x4a3fc8 = _0x1b2a41;
        try {
            const _0x14f432 = localStorage[_0x4a3fc8(0x15d)](_0x4a3fc8(0x481));
            if (_0x14f432) {
                _0x214110 = {
                    ..._0x214110,
                    ...JSON[_0x4a3fc8(0x127)](_0x14f432)
                };
                const _0x5e39d1 = document['getElementById'](_0x4a3fc8(0x298));
                if (_0x5e39d1)
                    _0x4e13b3(_0x5e39d1);
            }
        } catch (_0x56a4f4) {
        }
        try {
            const _0x396dca = await fetch('/rest/api/3/user/properties/jiratool_settings?accountId='[_0x4a3fc8(0x1ec)](_0x29a411), { 'headers': { 'Accept': _0x4a3fc8(0x45b) } });
            if (_0x396dca['ok']) {
                const _0x5383f1 = await _0x396dca[_0x4a3fc8(0x16e)]();
                if (_0x5383f1 && _0x5383f1['value']) {
                    _0x214110 = {
                        ..._0x214110,
                        ..._0x5383f1['value']
                    };
                    localStorage[_0x4a3fc8(0xb9)](_0x4a3fc8(0x481), JSON['stringify'](_0x214110));
                    const _0x5c7b6d = document[_0x4a3fc8(0x1b2)]('mervyn-shadow-host');
                    if (_0x5c7b6d)
                        _0x4e13b3(_0x5c7b6d);
                }
            }
        } catch (_0x2cb08d) {
        }
    }
    async function _0x462ea4(_0x28cf13) {
        const _0x54023b = _0x1b2a41;
        _0x214110 = {
            ..._0x214110,
            ..._0x28cf13
        };
        localStorage[_0x54023b(0xb9)](_0x54023b(0x481), JSON[_0x54023b(0x2a4)](_0x214110));
        const _0x218d50 = document[_0x54023b(0x1b2)](_0x54023b(0x298));
        if (_0x218d50)
            _0x4e13b3(_0x218d50);
        if (_0xa879ff) {
            try {
                await fetch(_0x54023b(0x245)[_0x54023b(0x1ec)](_0xa879ff), {
                    'method': 'PUT',
                    'headers': {
                        'Accept': 'application/json',
                        'Content-Type': _0x54023b(0x45b)
                    },
                    'body': JSON['stringify'](_0x214110)
                });
            } catch (_0xb95551) {
            }
        }
    }
    function _0x43b2c8(_0x17fb66) {
        const _0x1511b2 = _0x1b2a41;
        if (!_0x17fb66)
            return null;
        return _0x17fb66[_0x1511b2(0x48d)](_0x1511b2(0x2c9))[_0x1511b2(0x155)](/\xA0/g, '\x20')['replace'](/[\u200B-\u200D\uFEFF]/g, '')['replace'](/[<>:"\/\\|?*]/g, '')['replace'](/\s+/g, '\x20')['trim']()[_0x1511b2(0x155)](/\.+$/, '');
    }
    function _0x2a82a9() {
        const _0x30c512 = _0x1b2a41;
        const _0x21ece5 = new Date();
        const _0x4931a1 = new Date(_0x21ece5[_0x30c512(0x29a)](_0x30c512(0x2eb), { 'timeZone': _0x30c512(0xde) }));
        const _0x218605 = new Date(_0x21ece5['toLocaleString'](_0x30c512(0x2eb), { 'timeZone': _0x30c512(0x152) }));
        return Math[_0x30c512(0x1ab)]((_0x4931a1[_0x30c512(0xdb)]() - _0x218605['getTime']()) / 0x36ee80);
    }
    function _0x26df21() {
        const _0x37702c = _0x1b2a41;
        const _0x27b17f = new Date();
        const _0x381eac = _0x2a82a9() === 0x2;
        const _0x33986a = new Date(_0x27b17f[_0x37702c(0x29a)]('en-US', { 'timeZone': 'Europe/Oslo' }));
        const _0x4a4640 = _0x33986a['getHours']() + _0x33986a[_0x37702c(0x300)]() / 0x3c + _0x33986a[_0x37702c(0x3ce)]() / 0xe10;
        let _0x4c1d6a = '';
        let _0x457638 = 0x0, _0x56f0c1 = 0x0, _0x44b8e5 = 0x0;
        if (_0x381eac) {
            if (_0x4a4640 >= 1.5 && _0x4a4640 < 9.5) {
                _0x4c1d6a = _0x37702c(0x319);
                _0x457638 = 1.5;
                _0x56f0c1 = 9.5;
                _0x44b8e5 = 0x8;
            } else if (_0x4a4640 >= 9.5 && _0x4a4640 < 0x11) {
                _0x4c1d6a = '09:30-17:00';
                _0x457638 = 9.5;
                _0x56f0c1 = 0x11;
                _0x44b8e5 = 7.5;
            } else {
                _0x4c1d6a = '17:00-01:30';
                _0x457638 = 0x11;
                _0x56f0c1 = 25.5;
                _0x44b8e5 = 8.5;
            }
        } else {
            if (_0x4a4640 >= 0.5 && _0x4a4640 < 8.5) {
                _0x4c1d6a = '00:30-08:30';
                _0x457638 = 0.5;
                _0x56f0c1 = 8.5;
                _0x44b8e5 = 0x8;
            } else if (_0x4a4640 >= 8.5 && _0x4a4640 < 0x10) {
                _0x4c1d6a = _0x37702c(0x93);
                _0x457638 = 8.5;
                _0x56f0c1 = 0x10;
                _0x44b8e5 = 7.5;
            } else {
                _0x4c1d6a = _0x37702c(0x340);
                _0x457638 = 0x10;
                _0x56f0c1 = 24.5;
                _0x44b8e5 = 8.5;
            }
        }
        let _0x27ca4e = _0x4a4640;
        if (_0x457638 >= 0x10 && _0x4a4640 < 0x10)
            _0x27ca4e = _0x4a4640 + 0x18;
        let _0x51ea9c = _0x56f0c1 - _0x27ca4e;
        let _0x3fe98e = (_0x27ca4e - _0x457638) / _0x44b8e5 * 0x64;
        let _0x11e827 = Math[_0x37702c(0x396)](_0x51ea9c);
        let _0x462e61 = Math[_0x37702c(0x396)]((_0x51ea9c - _0x11e827) * 0x3c);
        return {
            'label': _0x4c1d6a,
            'remain': ''['concat'](_0x11e827, 'h\x20')[_0x37702c(0x1ec)](_0x462e61, 'm'),
            'pct': Math['min'](0x64, Math[_0x37702c(0x244)](0x0, _0x3fe98e))
        };
    }
    function _0x284af3(_0x325446) {
        const _0x3c7cb7 = _0x1b2a41;
        const _0x58ae8b = new Intl[(_0x3c7cb7(0x45e))](_0x3c7cb7(0x1d7), {
            'timeZone': _0x3c7cb7(0xde),
            'hour12': ![],
            'year': 'numeric',
            'month': _0x3c7cb7(0x116),
            'day': _0x3c7cb7(0x116),
            'hour': _0x3c7cb7(0x116),
            'minute': '2-digit'
        });
        const _0x195190 = _0x58ae8b[_0x3c7cb7(0x3a9)](_0x325446);
        let _0x779705 = {};
        _0x195190[_0x3c7cb7(0x397)](_0x73be47 => _0x779705[_0x73be47[_0x3c7cb7(0x288)]] = _0x73be47['value']);
        return _0x779705;
    }
    function _0x22c3c0(_0x5b0501) {
        const _0x31070d = _0x1b2a41;
        if (!_0x5b0501 || _0x5b0501 === _0x31070d(0x1c8))
            return _0x31070d(0x1c8);
        const _0x32dc12 = String(_0x5b0501)[_0x31070d(0x191)](/\(([^)]+)\)/);
        return _0x32dc12 ? _0x32dc12[0x1][_0x31070d(0xd8)]() : String(_0x5b0501)[_0x31070d(0xed)]('\x20')[0x0][_0x31070d(0xd8)]();
    }
    function _0x37d48f(_0x46a7d6, _0x2a13f9) {
        const _0x2aefda = _0x1b2a41;
        let _0x3fd011 = (_0x2a13f9 || '')[_0x2aefda(0x2c6)]();
        let _0x5393b2 = _0x2aefda(0x174);
        if (_0x3fd011['includes'](_0x2aefda(0x1c4)))
            _0x5393b2 = 'heart';
        else if (_0x3fd011[_0x2aefda(0xd2)](_0x2aefda(0x23e)))
            _0x5393b2 = _0x2aefda(0x24a);
        else if (_0x3fd011[_0x2aefda(0xd2)](_0x2aefda(0x1fc)))
            _0x5393b2 = _0x2aefda(0xaa);
        if (_0x5393b2 === _0x2aefda(0x24a)) {
            if (_0x46a7d6 > 0x78)
                return {
                    'bg': _0x2aefda(0x19d),
                    'color': '#ffffff',
                    'icon': '🟩'
                };
            if (_0x46a7d6 > 0x3c)
                return {
                    'bg': _0x2aefda(0x20a),
                    'color': _0x2aefda(0x368),
                    'icon': '🟨'
                };
            if (_0x46a7d6 > 0x1e)
                return {
                    'bg': _0x2aefda(0x358),
                    'color': '#172B4D',
                    'icon': '🟧'
                };
            return {
                'bg': _0x2aefda(0x434),
                'color': _0x2aefda(0x379),
                'icon': '🟥'
            };
        } else if (_0x5393b2 === _0x2aefda(0x470)) {
            if (_0x46a7d6 > 0x78)
                return {
                    'bg': _0x2aefda(0x19d),
                    'color': _0x2aefda(0x379),
                    'icon': '💚'
                };
            if (_0x46a7d6 > 0x3c)
                return {
                    'bg': _0x2aefda(0x20a),
                    'color': _0x2aefda(0x368),
                    'icon': '💛'
                };
            if (_0x46a7d6 > 0x1e)
                return {
                    'bg': _0x2aefda(0x358),
                    'color': '#172B4D',
                    'icon': '🧡'
                };
            return {
                'bg': _0x2aefda(0x434),
                'color': _0x2aefda(0x379),
                'icon': '❤️'
            };
        } else if (_0x5393b2 === _0x2aefda(0xaa)) {
            let _0x193973 = _0x2aefda(0x434), _0x2045b0 = '#ffffff';
            if (_0x46a7d6 > 0x78)
                _0x193973 = _0x2aefda(0x19d);
            else if (_0x46a7d6 > 0x3c) {
                _0x193973 = _0x2aefda(0x20a);
                _0x2045b0 = _0x2aefda(0x368);
            } else if (_0x46a7d6 > 0x1e) {
                _0x193973 = _0x2aefda(0x358);
                _0x2045b0 = _0x2aefda(0x368);
            }
            return {
                'bg': _0x193973,
                'color': _0x2045b0,
                'icon': '❕'
            };
        } else {
            if (_0x46a7d6 > 0x78)
                return {
                    'bg': _0x2aefda(0x19d),
                    'color': _0x2aefda(0x379),
                    'icon': '🟢'
                };
            if (_0x46a7d6 > 0x3c)
                return {
                    'bg': '#FFC400',
                    'color': _0x2aefda(0x368),
                    'icon': '🟡'
                };
            if (_0x46a7d6 > 0x1e)
                return {
                    'bg': _0x2aefda(0x358),
                    'color': _0x2aefda(0x368),
                    'icon': '🟠'
                };
            return {
                'bg': _0x2aefda(0x434),
                'color': _0x2aefda(0x379),
                'icon': '🔴'
            };
        }
    }
    function _0x54ec83(_0x834625) {
        const _0xbd94e5 = _0x1b2a41;
        if (_0x834625 === 0x0)
            return '0m';
        let _0x1c686b = _0x834625 < 0x0 ? '-' : '';
        let _0x2b79a4 = Math[_0xbd94e5(0x32d)](_0x834625);
        let _0x1a66a4 = Math[_0xbd94e5(0x396)](_0x2b79a4 / 0x3c);
        let _0x5ec6da = _0x2b79a4 % 0x3c;
        return _0x1c686b + (_0x1a66a4 > 0x0 ? ''[_0xbd94e5(0x1ec)](_0x1a66a4, 'h\x20') : '') + ''['concat'](_0x5ec6da, 'm');
    }
    const _0x3517a9 = {
        'green': {
            'light': {
                'bg': _0x1b2a41(0x3d6),
                'color': _0x1b2a41(0xc7)
            },
            'dark': {
                'bg': _0x1b2a41(0x2a8),
                'color': _0x1b2a41(0x19b)
            },
            'accent': _0x1b2a41(0x1f4),
            'icon': '🟢',
            'label': _0x1b2a41(0x112)
        },
        'yellow': {
            'light': {
                'bg': _0x1b2a41(0x22d),
                'color': '#713F12'
            },
            'dark': {
                'bg': _0x1b2a41(0x2ac),
                'color': _0x1b2a41(0x1fa)
            },
            'accent': _0x1b2a41(0xb1),
            'icon': '🟡',
            'label': _0x1b2a41(0x28c)
        },
        'orange': {
            'light': {
                'bg': '#FFEDD5',
                'color': '#7C2D12'
            },
            'dark': {
                'bg': _0x1b2a41(0x35f),
                'color': _0x1b2a41(0x2ea)
            },
            'accent': '#F97316',
            'icon': '🟠',
            'label': _0x1b2a41(0x1f2)
        },
        'red': {
            'light': {
                'bg': _0x1b2a41(0x186),
                'color': _0x1b2a41(0x422)
            },
            'dark': {
                'bg': _0x1b2a41(0xdd),
                'color': _0x1b2a41(0x42d)
            },
            'accent': _0x1b2a41(0x247),
            'icon': '🔴',
            'label': _0x1b2a41(0x10f)
        }
    };
    function _0x305a41(_0x557980) {
        const _0x92b272 = _0x1b2a41;
        const _0x29dfa6 = _0x557980 < 0x0 ? 0x0 : _0x557980;
        if (_0x29dfa6 > 0x78)
            return 'green';
        if (_0x29dfa6 > 0x3c)
            return _0x92b272(0x249);
        if (_0x29dfa6 > 0x1e)
            return _0x92b272(0x2c1);
        return _0x92b272(0x3b7);
    }
    function _0x123aff(_0x2af923) {
        const _0x38fc4b = _0x1b2a41;
        const _0x171b91 = _0x305a41(_0x2af923);
        const _0x50b260 = !!(_0x401ec2 && _0x401ec2[_0x38fc4b(0x1ad)] && _0x401ec2['host'][_0x38fc4b(0x453)][_0x38fc4b(0x27b)](_0x38fc4b(0x31f)));
        const _0x300795 = _0x3517a9[_0x171b91];
        const _0x2206eb = _0x50b260 ? _0x300795[_0x38fc4b(0x231)] : _0x300795[_0x38fc4b(0x406)];
        return {
            'bg': _0x2206eb['bg'],
            'color': _0x2206eb[_0x38fc4b(0x2a3)],
            'accent': _0x300795[_0x38fc4b(0x27a)],
            'icon': _0x300795[_0x38fc4b(0x290)],
            'tier': _0x171b91
        };
    }
    function _0x36b4d6() {
        const _0x3342c0 = _0x1b2a41;
        if (!_0x401ec2)
            return;
        const _0x1fe7e1 = _0x401ec2['getElementById'](_0x3342c0(0x192));
        if (!_0x1fe7e1)
            return;
        const _0x58f1a0 = Object[_0x3342c0(0x26d)](_0x802188)[_0x3342c0(0x2fe)](_0x12718f => _0x802188[_0x12718f]);
        _0x1fe7e1['classList']['toggle'](_0x3342c0(0x349), !_0x58f1a0);
    }
    function _0x74a558(_0x282d4b) {
        const _0x396677 = _0x1b2a41;
        let _0x254b32 = new Map();
        let _0x1a493a = [];
        _0x282d4b['forEach'](_0x8acdca => {
            const _0x773d8e = _0x1adb;
            let _0xb5ea5b = (_0x8acdca['summary'] || _0x8acdca[_0x773d8e(0x3cf)])[_0x773d8e(0xd8)]();
            if (!_0x254b32[_0x773d8e(0xbe)](_0xb5ea5b)) {
                _0x254b32['set'](_0xb5ea5b, {
                    'summary': _0x8acdca['summary'],
                    'tag': _0x8acdca[_0x773d8e(0x469)],
                    'items': []
                });
                _0x1a493a[_0x773d8e(0xec)](_0xb5ea5b);
            }
            _0x254b32['get'](_0xb5ea5b)[_0x773d8e(0x128)]['push'](_0x8acdca);
        });
        let _0x3313a9 = _0x1a493a['map'](_0x23260a => {
            const _0x3d2af0 = _0x1adb;
            let _0x579598 = _0x254b32[_0x3d2af0(0x3b0)](_0x23260a);
            _0x579598[_0x3d2af0(0x128)]['sort']((_0x550efb, _0x25c8f5) => _0x550efb[_0x3d2af0(0x2e8)] - _0x25c8f5[_0x3d2af0(0x2e8)]);
            _0x579598['minDiff'] = _0x579598[_0x3d2af0(0x128)][0x0][_0x3d2af0(0x2e8)];
            _0x579598[_0x3d2af0(0x35d)] = _0x579598['items'][0x0][_0x3d2af0(0x35d)];
            return _0x579598;
        });
        _0x3313a9[_0x396677(0x3a7)]((_0x286a0d, _0x13ad3f) => _0x286a0d[_0x396677(0x447)] - _0x13ad3f[_0x396677(0x447)]);
        return _0x3313a9;
    }
    function _0x1bd15d(_0x32f22e) {
        const _0x19449d = _0x1b2a41;
        if (!_0x401ec2)
            return;
        const _0x2416a5 = _0x401ec2[_0x19449d(0x1b2)](_0x19449d(0x42c));
        if (!_0x2416a5)
            return;
        let _0x44f972 = '';
        if (_0x4205e3[_0x19449d(0x338)] === 0x0) {
            _0x44f972 += '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-empty\x22\x20style=\x22text-align:\x20left;\x20padding:\x2016px\x2012px;\x20font-size:\x2011px;\x20line-height:\x201.6;\x20color:\x20var(--text-primary);\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<b\x20style=\x22color:#22A06B\x22>🟢\x20SCANNING\x20DOM...</b><br><br>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Đang\x20đọc\x20trực\x20tiếp\x20dữ\x20liệu\x20từ\x20bảng.<br>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Hãy\x20chắc\x20chắn\x20bảng\x20của\x20bạn\x20đã\x20tải\x20xong!\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>';
        } else {
            const _0x337a64 = _0x74a558(_0x4205e3);
            const _0x2eceb0 = _0x337a64[_0x19449d(0x415)](_0x4e678e => _0x802188[_0x305a41(_0x4e678e[_0x19449d(0x447)])]);
            if (_0x2eceb0[_0x19449d(0x338)] === 0x0) {
                _0x44f972 += _0x19449d(0x14c);
            } else {
                _0x2eceb0['forEach'](_0x537c9d => {
                    const _0x5b4a6c = _0x19449d;
                    const _0x181faf = _0x537c9d[_0x5b4a6c(0x128)]['length'] > 0x1;
                    const _0x4b8b0f = _0x123aff(_0x537c9d[_0x5b4a6c(0x447)])[_0x5b4a6c(0x27a)];
                    _0x44f972 += _0x5b4a6c(0x43e)['concat'](_0x181faf ? '\x20db-group-framed' : '', _0x5b4a6c(0x292))[_0x5b4a6c(0x1ec)](_0x4b8b0f, _0x5b4a6c(0x146));
                    _0x537c9d[_0x5b4a6c(0x128)][_0x5b4a6c(0x397)](_0x5c2a3a => {
                        const _0x41c6f9 = _0x5b4a6c;
                        const _0x382be0 = _0x123aff(_0x5c2a3a['diffMins']);
                        const _0x381d98 = _0x54ec83(_0x5c2a3a['diffMins']);
                        const _0x5347d7 = _0x5c2a3a[_0x41c6f9(0x35d)] ? _0x22c3c0(_0x5c2a3a[_0x41c6f9(0x35d)]) : '';
                        _0x44f972 += '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-card-main\x22\x20style=\x22--box-bg:\x20'[_0x41c6f9(0x1ec)](_0x382be0['bg'], _0x41c6f9(0x39a))['concat'](_0x382be0[_0x41c6f9(0x2a3)], _0x41c6f9(0x14a))[_0x41c6f9(0x1ec)](_0x382be0[_0x41c6f9(0x27a)], _0x41c6f9(0x1a1))['concat'](_0x5c2a3a[_0x41c6f9(0x3cf)], _0x41c6f9(0x3d8))[_0x41c6f9(0x1ec)](_0x382be0['icon'], _0x41c6f9(0x3ab))[_0x41c6f9(0x1ec)](_0x381d98, _0x41c6f9(0x452))['concat'](_0x5c2a3a['key'], '\x20<span>[')[_0x41c6f9(0x1ec)](_0x5c2a3a[_0x41c6f9(0x469)] || _0x41c6f9(0x443), _0x41c6f9(0x1e1))[_0x41c6f9(0x1ec)](_0x5c2a3a[_0x41c6f9(0x302)], _0x41c6f9(0x121))['concat'](_0x5347d7 ? _0x41c6f9(0x480)[_0x41c6f9(0x1ec)](_0x5347d7, _0x41c6f9(0xff)) : '', _0x41c6f9(0x421));
                    });
                    _0x44f972 += _0x5b4a6c(0xff);
                });
            }
        }
        _0x2416a5[_0x19449d(0x40d)] = _0x44f972;
        _0x5a0ec9 = !![];
    }
    const _0x3e1922 = {
        'sunflower': _0x1b2a41(0x22f),
        'rice': '🌾\x20Lúa',
        'tomato': _0x1b2a41(0x304),
        'apple': _0x1b2a41(0x166),
        'corn': '🌽\x20Ngô',
        'strawberry': _0x1b2a41(0x47f),
        'banana': _0x1b2a41(0x9e),
        'coffee': _0x1b2a41(0x36a),
        'sakura': _0x1b2a41(0x17a)
    };
    let _0x47e17b = null;
    let _0x2d9f89 = null;
    let _0x1a716d = '';
    function _0x28e0f6(_0x571a47, _0x53a184, _0xd9e3bd, _0x57548a, _0x54443a, _0x5a3294) {
        const _0x23c387 = _0x1b2a41;
        if (_0x54443a)
            return 'harvest';
        if (_0x571a47 > _0x57548a)
            return _0x571a47 - _0x57548a > 0x18 * 0x36ee80 ? 'gone' : 'dead';
        if (_0x571a47 > _0xd9e3bd)
            return (_0x571a47 - _0xd9e3bd) / Math[_0x23c387(0x244)](_0x57548a - _0xd9e3bd, 0x1) < 0.5 ? _0x23c387(0x337) : _0x23c387(0x26b);
        if ((_0x577415 || '')[_0x23c387(0xd2)](_0x23c387(0x2a5)))
            return 'ripe';
        const _0xb6c53 = _0x53a184 && _0x53a184 < _0xd9e3bd ? _0x53a184 : _0xd9e3bd - 0xc * 0x36ee80;
        const _0x5a5f16 = (_0x571a47 - _0xb6c53) / (_0xd9e3bd - _0xb6c53);
        return _0x120be8(_0x5a5f16);
    }
    const _0x30bd5f = [
        _0x1b2a41(0x2fc),
        _0x1b2a41(0x39b),
        _0x1b2a41(0x316),
        _0x1b2a41(0x38a),
        _0x1b2a41(0x39d),
        'grow',
        _0x1b2a41(0x41a),
        _0x1b2a41(0x2d2),
        _0x1b2a41(0x103),
        _0x1b2a41(0x23c),
        _0x1b2a41(0x1bf)
    ];
    function _0x120be8(_0x1913aa) {
        const _0x524014 = _0x1b2a41;
        return _0x30bd5f[Math[_0x524014(0x244)](0x0, Math[_0x524014(0x187)](0xa, Math[_0x524014(0x396)](_0x1913aa * 0xb)))];
    }
    const _0x4d1c38 = (_0xb0af93, _0xe65a33, _0x1d144b, _0x5b2e91, _0x2a4d6a, _0x2eb19a = 0x0) => '<ellipse\x20cx=\x22'[_0x1b2a41(0x1ec)](_0xb0af93, _0x1b2a41(0x182))['concat'](_0xe65a33, _0x1b2a41(0x313))[_0x1b2a41(0x1ec)](_0x1d144b, '\x22\x20ry=\x22')[_0x1b2a41(0x1ec)](_0x5b2e91, _0x1b2a41(0x2a9))[_0x1b2a41(0x1ec)](_0x2a4d6a, _0x1b2a41(0x419))['concat'](_0x2eb19a, '\x20')[_0x1b2a41(0x1ec)](_0xb0af93, '\x20')['concat'](_0xe65a33, ')\x22/>');
    const _0x3ec5de = (_0x2eba62, _0x3f19d4, _0x382c25) => _0x1b2a41(0x458)['concat'](_0x2eba62, _0x1b2a41(0x10a))[_0x1b2a41(0x1ec)](_0x3f19d4, _0x1b2a41(0x373))['concat'](_0x382c25, _0x1b2a41(0xfb));
    function _0x3d28c8() {
        const _0x10f374 = _0x1b2a41;
        const _0x512563 = (_0x2c9927, _0x332684, _0x63fba7, _0x4d4a79, _0x4f8b02) => '<'[_0x10f374(0x1ec)](_0x4f8b02 ? _0x10f374(0x1b6) : _0x10f374(0x3af), _0x10f374(0x1bb))[_0x10f374(0x1ec)](_0x2c9927, _0x10f374(0x252))['concat'](_0x332684, _0x10f374(0x35e))[_0x10f374(0x1ec)](_0x63fba7, _0x10f374(0x24b))[_0x10f374(0x1ec)](_0x4d4a79, _0x10f374(0x136))[_0x10f374(0x1ec)](_0x4f8b02 ? _0x10f374(0x3f2) : _0x10f374(0x3b6), '>');
        return '<defs>' + _0x512563('fl', '#9bd35a', _0x10f374(0x27c), '#24561a') + _0x512563('fw', _0x10f374(0x477), _0x10f374(0x489), '#62601f') + _0x512563('fd', '#c39a4c', '#8a6a30', _0x10f374(0x487)) + _0x512563('fred', _0x10f374(0x297), _0x10f374(0x3e8), _0x10f374(0x2df), 0x1) + _0x512563(_0x10f374(0x381), '#ffd27a', _0x10f374(0x126), _0x10f374(0x277), 0x1) + _0x512563(_0x10f374(0x1fd), _0x10f374(0x330), '#8cbf3a', '#4a7a1c', 0x1) + _0x512563(_0x10f374(0x251), _0x10f374(0x276), _0x10f374(0x47b), _0x10f374(0x1dd), 0x1) + _0x512563('fsoil', _0x10f374(0x471), _0x10f374(0x425), _0x10f374(0x28a), 0x1) + _0x512563(_0x10f374(0x1ce), _0x10f374(0x202), _0x10f374(0x378), _0x10f374(0x1c3)) + _0x10f374(0x125);
    }
    const _0x3e7f55 = () => _0x4d1c38(0x36, 0x6c, 0x1e, 0x9, 'url(#fsoil)') + [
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
    ][_0x1b2a41(0x28f)]((_0x547c51, _0x25e5b1) => _0x4d1c38(0x36 + _0x547c51[0x0], 0x6b + _0x547c51[0x1], 1.8 + _0x25e5b1 % 0x3 * 0.5, 1.2, _0x25e5b1 % 0x2 ? _0x1b2a41(0x28a) : _0x1b2a41(0x35b)))[_0x1b2a41(0x30e)]('');
    function _0x949f12(_0x2d818a, _0x101fca, _0x59e15c, _0x2fa9f7, _0x2507b3) {
        const _0x8694f6 = _0x1b2a41;
        const _0x4d6b50 = {
            '#5aad3a': _0x8694f6(0x16d),
            '#6cc04a': _0x8694f6(0x16d),
            '#a58b3a': _0x8694f6(0x198),
            '#b39b45': 'url(#fw)',
            '#b0ad45': 'url(#fw)'
        }[_0x2fa9f7] || _0x8694f6(0x217);
        const _0x337c91 = [
            0x7,
            0xd,
            0x13
        ]['map'](_0x45a04d => 'M'[_0x8694f6(0x1ec)](_0x45a04d, _0x8694f6(0x456))[_0x8694f6(0x1ec)](_0x45a04d, _0x8694f6(0x28d)))['join']('');
        return '<g\x20transform=\x22translate('['concat'](_0x2d818a, '\x20')[_0x8694f6(0x1ec)](_0x101fca, ')\x20scale(')['concat'](_0x59e15c, '\x20')[_0x8694f6(0x1ec)](Math['abs'](_0x59e15c), ')\x20rotate(')[_0x8694f6(0x1ec)](_0x2507b3 || 0x0, _0x8694f6(0x385))[_0x8694f6(0x1ec)](_0x4d6b50, _0x8694f6(0x339))[_0x8694f6(0x1ec)](_0x337c91, '\x22\x20stroke=\x22#d3e8a0\x22\x20stroke-width=\x220.7\x22\x20opacity=\x220.7\x22\x20fill=\x22none\x22/></g>');
    }
    function _0x2275b3(_0x200ad8, _0x179cd8, _0x1dbb51, _0x3c5bb7 = _0x1b2a41(0x391), _0x2c4dcd = _0x1b2a41(0x322), _0x595b9a = _0x1b2a41(0xe3)) {
        const _0x5c834e = _0x1b2a41;
        const _0x2b6614 = (_0x49b759, _0x573bb2, _0x4fc4d9, _0x50ea40, _0x464738) => Array[_0x5c834e(0x46a)]({ 'length': _0x49b759 }, (_0x2fa2a9, _0xee1a5e) => _0x5c834e(0x2ed)[_0x5c834e(0x1ec)](_0x573bb2 + _0xee1a5e * 0x168 / _0x49b759, ')\x20scale(')[_0x5c834e(0x1ec)](0x1 - _0xee1a5e % 0x3 * 0.05, _0x5c834e(0x12f))[_0x5c834e(0x1ec)](-_0x50ea40, _0x5c834e(0x376))[_0x5c834e(0x1ec)](-_0x50ea40 * 0.8, '\x20')[_0x5c834e(0x1ec)](-_0x4fc4d9 * 0.82, '\x200\x20')[_0x5c834e(0x1ec)](-_0x4fc4d9, 'C')[_0x5c834e(0x1ec)](_0x50ea40 * 0.9, '\x20')[_0x5c834e(0x1ec)](-_0x4fc4d9 * 0.8, '\x20')[_0x5c834e(0x1ec)](_0x50ea40, _0x5c834e(0x259))[_0x5c834e(0x1ec)](_0x464738, _0x5c834e(0x1ef)))[_0x5c834e(0x30e)]('');
        let _0x14c8df = '';
        for (let _0x44e66f = 0x1; _0x44e66f < 0x37; _0x44e66f++) {
            const _0x4b4962 = 1.75 * Math[_0x5c834e(0x2ef)](_0x44e66f), _0x566a50 = _0x44e66f * 2.39996;
            _0x14c8df += _0x5c834e(0x201)[_0x5c834e(0x1ec)]((_0x4b4962 * Math[_0x5c834e(0x106)](_0x566a50))[_0x5c834e(0x3fc)](0x1), _0x5c834e(0x182))[_0x5c834e(0x1ec)]((_0x4b4962 * Math[_0x5c834e(0x1e3)](_0x566a50))[_0x5c834e(0x3fc)](0x1), _0x5c834e(0x328))[_0x5c834e(0x1ec)](_0x44e66f > 0x1e && _0x44e66f % 0x3 === 0x0 ? '#d09236' : _0x5c834e(0x372), '\x22/>');
        }
        return _0x5c834e(0x132)[_0x5c834e(0x1ec)](_0x200ad8, '\x20')[_0x5c834e(0x1ec)](_0x179cd8, _0x5c834e(0x3f5))[_0x5c834e(0x1ec)](_0x1dbb51, _0x5c834e(0x210))['concat'](_0x2b6614(0xf, 0xc, 0x1d, 0x8, _0x3c5bb7))[_0x5c834e(0x1ec)](_0x2b6614(0xf, 0x0, 0x19, 0x7, _0x3c5bb7), _0x5c834e(0xd3))[_0x5c834e(0x1ec)](_0x2c4dcd, _0x5c834e(0x1f1))[_0x5c834e(0x1ec)](_0x595b9a, _0x5c834e(0x153))[_0x5c834e(0x1ec)](_0x14c8df, _0x5c834e(0x199));
    }
    const _0x3fe59b = (_0x4e1440, _0x2f5d6a, _0x2c3b62) => _0x1b2a41(0x132)[_0x1b2a41(0x1ec)](_0x4e1440, '\x20')[_0x1b2a41(0x1ec)](_0x2f5d6a, _0x1b2a41(0x3f5))[_0x1b2a41(0x1ec)](_0x2c3b62 / 0xa, _0x1b2a41(0x2e2));
    const _0x59b494 = (_0xe8bd1c, _0x2574bc, _0x159c72, _0x2f71db = _0x1b2a41(0x46b)) => _0x1b2a41(0x132)[_0x1b2a41(0x1ec)](_0xe8bd1c, '\x20')['concat'](_0x2574bc, ')\x20scale(')[_0x1b2a41(0x1ec)](_0x159c72 / 0xa, _0x1b2a41(0x25a))[_0x1b2a41(0x1ec)](_0x2f71db, _0x1b2a41(0x2e6));
    const _0x1c692e = (_0x35cf37, _0x354d5d, _0x2d62a0, _0x27f1d1, _0x2fb13d = 3.5) => [
        0x0,
        0x48,
        0x90,
        0xd8,
        0x120
    ][_0x1b2a41(0x28f)](_0x4c44f5 => _0x1b2a41(0x201)[_0x1b2a41(0x1ec)](_0x35cf37, '\x22\x20cy=\x22')['concat'](_0x354d5d - _0x2fb13d, _0x1b2a41(0x3b4))[_0x1b2a41(0x1ec)](_0x2fb13d, _0x1b2a41(0x2a9))[_0x1b2a41(0x1ec)](_0x2d62a0, _0x1b2a41(0x419))[_0x1b2a41(0x1ec)](_0x4c44f5, '\x20')[_0x1b2a41(0x1ec)](_0x35cf37, '\x20')[_0x1b2a41(0x1ec)](_0x354d5d, _0x1b2a41(0x3a1)))['join']('') + '<circle\x20cx=\x22'[_0x1b2a41(0x1ec)](_0x35cf37, '\x22\x20cy=\x22')[_0x1b2a41(0x1ec)](_0x354d5d, '\x22\x20r=\x22')[_0x1b2a41(0x1ec)](_0x2fb13d * 0.7, _0x1b2a41(0x2a9))[_0x1b2a41(0x1ec)](_0x27f1d1, _0x1b2a41(0x153));
    function _0x4f94bf(_0x4727b5) {
        const _0x467153 = _0x1b2a41;
        if (_0x4727b5 === _0x467153(0x337))
            return _0x3ec5de(_0x467153(0x29b), _0x467153(0x104), 0x5) + _0x949f12(0x34, 0x5a, -0x1, _0x467153(0x1e9), 0x14) + _0x949f12(0x35, 0x5e, 0x1, _0x467153(0xaf), 0x19) + _0x2275b3(0x50, 0x48, 0.75, _0x467153(0x16b), '#86684f', _0x467153(0x38d));
        if (_0x4727b5 === _0x467153(0x26b))
            return _0x3ec5de(_0x467153(0x3f7), '#8f7636', 0x5) + _0x949f12(0x34, 0x5a, -0.9, _0x467153(0x96), -0xa) + _0x949f12(0x35, 0x60, 0.9, _0x467153(0x436), 0x2d) + _0x2275b3(0x51, 0x56, 0.6, '#c9973c', _0x467153(0x164), _0x467153(0x307));
        if (_0x4727b5 === _0x467153(0x42b))
            return _0x3ec5de('M54\x20108L50\x2070L68\x2060L76\x2082', _0x467153(0x2d6), 4.5) + _0x949f12(0x34, 0x5a, -0.7, _0x467153(0x47d), -0x1e) + _0x949f12(0x34, 0x50, 0.6, _0x467153(0x142), 0x4b) + _0x467153(0x1db);
        const _0x2cc40a = {
            'seedling': 0x50,
            'young': 0x44,
            'grow': 0x38,
            'tall': 0x2a
        }[_0x4727b5] || 0x30;
        let _0x144c29 = _0x3ec5de('M54\x20108Q49\x20'[_0x467153(0x1ec)]((0x6c + _0x2cc40a) / 0x2, _0x467153(0x184))[_0x467153(0x1ec)](_0x2cc40a), _0x467153(0x1bc), 0x5);
        if (_0x4727b5 === _0x467153(0x38a))
            return _0x144c29 + _0x949f12(0x34, 0x5c, -0.7, _0x467153(0x45a), 0xf) + _0x949f12(0x35, 0x5a, 0.7, _0x467153(0x2c0), -0x14) + _0x949f12(0x36, 0x50, 0.45, '#6cc04a', -0x23);
        _0x144c29 += _0x949f12(0x34, 0x56, -1.1, _0x467153(0x2c0), 0xf) + _0x949f12(0x35, 0x5e, 1.1, _0x467153(0x45a), -0x14);
        if (_0x4727b5 === _0x467153(0x39d))
            return _0x144c29 + _0x949f12(0x36, 0x44, 0.6, '#6cc04a', -0x1e);
        if (_0x4727b5 === _0x467153(0x17c) || _0x4727b5 === _0x467153(0x41a))
            _0x144c29 += _0x949f12(0x34, 0x46, -0.9, _0x467153(0x45a), 0x14) + _0x949f12(0x36, 0x42, 0.9, _0x467153(0x2c0), -0x1e);
        if (_0x4727b5 === 'grow')
            return _0x144c29 + _0x949f12(0x36, 0x38, 0.6, _0x467153(0x2c0), -0x28);
        if (_0x4727b5 === 'tall')
            return _0x144c29 + _0x949f12(0x34, 0x34, -0.7, _0x467153(0x2c0), 0x1e) + _0x949f12(0x36, 0x2a, 0.6, _0x467153(0x2c0), -0x28);
        if (_0x4727b5 === _0x467153(0x2d2))
            return _0x144c29 + _0x4d1c38(0x36, 0x2c, 0x8, 0xa, _0x467153(0x465));
        if (_0x4727b5 === _0x467153(0x103))
            return _0x144c29 + _0x4d1c38(0x36, 0x28, 0xd, 0x10, _0x467153(0x465)) + _0x467153(0x219);
        if (_0x4727b5 === _0x467153(0x23c))
            return _0x144c29 + [
                -0x3c,
                -0x1e,
                0x0,
                0x1e,
                0x3c
            ][_0x467153(0x28f)](_0x32e502 => _0x4d1c38(0x36, 0x1e, 0x6, 0xe, _0x467153(0x122), 0x0)[_0x467153(0x155)]('rotate(0\x2054\x2030)', _0x467153(0x3d2)[_0x467153(0x1ec)](_0x32e502, _0x467153(0x324))))[_0x467153(0x30e)]('') + _0x4d1c38(0x36, 0x30, 0xd, 0xa, _0x467153(0x465));
        return _0x144c29 + _0x2275b3(0x36, 0x2a, 1.15);
    }
    function _0x400a66(_0x35c455) {
        const _0x5bcd6 = _0x1b2a41;
        const [_0x28f4f9, _0x341c5a, _0x315245, _0xfe5645, _0x28c3c1] = {
            'seedling': [
                0x20,
                0x10,
                _0x5bcd6(0x2c0),
                0x4,
                0x6
            ],
            'young': [
                0x2e,
                0x1a,
                _0x5bcd6(0x45a),
                0x8,
                0x9
            ],
            'grow': [
                0x38,
                0x24,
                _0x5bcd6(0x1bc),
                0x10,
                0xd
            ],
            'tall': [
                0x4a,
                0x1c,
                _0x5bcd6(0x45a),
                0xa,
                0xd
            ],
            'bud': [
                0x46,
                0x18,
                _0x5bcd6(0x1bc),
                0x8,
                0xb
            ],
            'budbig': [
                0x44,
                0x1e,
                _0x5bcd6(0x45a),
                0xc,
                0x9
            ],
            'bloom': [
                0x46,
                0x20,
                _0x5bcd6(0x2cb),
                0xe,
                0x9
            ],
            'ripe': [
                0x42,
                0x24,
                _0x5bcd6(0xa1),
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
                _0x5bcd6(0x30d),
                0x20,
                0x8
            ],
            'dead': [
                0x22,
                0x2c,
                _0x5bcd6(0x484),
                0x1c,
                0x7
            ]
        }[_0x35c455] || [
            0x20,
            0x10,
            '#6cc04a',
            0x4,
            0x6
        ];
        let _0x4144eb = '';
        for (let _0x1bd6f2 = 0x0; _0x1bd6f2 < _0x28c3c1; _0x1bd6f2++) {
            const _0x35099b = _0x1bd6f2 / (_0x28c3c1 - 0x1) * 0x2 - 0x1, _0x3e623c = _0x28f4f9 - _0x1bd6f2 % 0x3 * 0x7;
            const _0x502686 = 0x36 + _0x35099b * _0x341c5a, _0x1ecb1a = 0x6c - _0x3e623c + Math[_0x5bcd6(0x32d)](_0x35099b) * _0xfe5645 + _0x1bd6f2 % 0x2 * 0x3;
            const _0x4b509c = 0x36 + _0x35099b * _0x341c5a * 0.4, _0x12246f = 0x6c - _0x3e623c - 0xa;
            _0x4144eb += _0x5bcd6(0x111)[_0x5bcd6(0x1ec)](0x34 + _0x35099b * 0x5, '\x20107Q')[_0x5bcd6(0x1ec)](_0x4b509c - 1.6, '\x20')[_0x5bcd6(0x1ec)](_0x12246f, '\x20')[_0x5bcd6(0x1ec)](_0x502686, '\x20')[_0x5bcd6(0x1ec)](_0x1ecb1a, 'Q')['concat'](_0x4b509c + 1.6, '\x20')[_0x5bcd6(0x1ec)](_0x12246f + 0x3, '\x20')[_0x5bcd6(0x1ec)](0x38 + _0x35099b * 0x5, _0x5bcd6(0xdc))[_0x5bcd6(0x1ec)](_0x315245, '\x22/>');
        }
        if (_0x35c455 === _0x5bcd6(0x2d2))
            return _0x4144eb + [
                0x2c,
                0x36,
                0x40
            ][_0x5bcd6(0x28f)]((_0x1f825d, _0x2fdfeb) => _0x3ec5de(_0x5bcd6(0x3fe)[_0x5bcd6(0x1ec)](_0x1f825d, '\x2076\x20')['concat'](_0x1f825d, _0x5bcd6(0x189)), _0x5bcd6(0x1bc), 2.5) + _0x4d1c38(_0x1f825d, 0x28 + _0x2fdfeb % 0x2 * -0x6, 3.5, 0xd, _0x5bcd6(0x31e), (_0x1f825d - 0x36) * 0.8))[_0x5bcd6(0x30e)]('');
        const _0x1fcda8 = {
            'budbig': _0x5bcd6(0x463),
            'bloom': _0x5bcd6(0x352),
            'ripe': _0x5bcd6(0x494),
            'wilt': _0x5bcd6(0xa4),
            'wither': _0x5bcd6(0x1a5),
            'dead': _0x5bcd6(0x444)
        }[_0x35c455];
        if (!_0x1fcda8)
            return _0x4144eb;
        const _0x2a3435 = _0x35c455 === 'ripe' ? _0x5bcd6(0x496) : _0x5bcd6(0x45d);
        const _0x26cfae = {
            'budbig': 0x6,
            'bloom': 0x10,
            'ripe': 0x22,
            'wilt': 0x28,
            'wither': 0x2e,
            'dead': 0x2e
        }[_0x35c455];
        const _0x3b3efd = {
            'budbig': 0x14,
            'bloom': 0x12,
            'ripe': 0x16,
            'wilt': 0x2e,
            'wither': 0x36,
            'dead': 0x3e
        }[_0x35c455];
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
        ][_0x5bcd6(0x397)](([_0x16d436, _0x25757d]) => {
            const _0x3c9f1d = _0x5bcd6;
            const _0x5594ca = _0x16d436 < 0x0 ? -0x1 : 0x1;
            const _0x4d60db = [
                    0x36 + _0x16d436 * 0.15,
                    0x68
                ], _0x5f2b1b = [
                    0x36 + _0x16d436 * 0.7,
                    _0x3b3efd + _0x25757d - 0x10
                ], _0x391571 = [
                    0x36 + _0x16d436 + _0x5594ca * _0x26cfae * 0.45,
                    _0x3b3efd + _0x25757d + _0x26cfae
                ];
            _0x4144eb += _0x3ec5de('M'[_0x3c9f1d(0x1ec)](_0x4d60db, 'Q')['concat'](_0x5f2b1b, '\x20')['concat'](_0x391571), _0x315245, 1.6);
            for (let _0x11d250 = 0x0; _0x11d250 < 0x6; _0x11d250++) {
                const _0x49b8b2 = 0.5 + _0x11d250 * 0.1, _0x22a936 = 0x1 - _0x49b8b2;
                const _0x41ce84 = _0x22a936 * _0x22a936 * _0x4d60db[0x0] + 0x2 * _0x22a936 * _0x49b8b2 * _0x5f2b1b[0x0] + _0x49b8b2 * _0x49b8b2 * _0x391571[0x0], _0x4dcc1f = _0x22a936 * _0x22a936 * _0x4d60db[0x1] + 0x2 * _0x22a936 * _0x49b8b2 * _0x5f2b1b[0x1] + _0x49b8b2 * _0x49b8b2 * _0x391571[0x1];
                const _0x5464fb = _0x11d250 % 0x2 ? 0x1 : -0x1, _0x449d89 = _0x35c455 === _0x3c9f1d(0x103) ? 0x7 : 0xd - _0x11d250;
                const _0x30be01 = _0x41ce84 + _0x5464fb * 0x4 + _0x5594ca * 0x2, _0x5bd518 = _0x4dcc1f + (_0x35c455 === _0x3c9f1d(0x103) ? -_0x449d89 : _0x449d89);
                _0x4144eb += _0x3ec5de('M'[_0x3c9f1d(0x1ec)](_0x41ce84, '\x20')[_0x3c9f1d(0x1ec)](_0x4dcc1f, 'Q')[_0x3c9f1d(0x1ec)](_0x30be01, '\x20')[_0x3c9f1d(0x1ec)](_0x4dcc1f, '\x20')[_0x3c9f1d(0x1ec)](_0x30be01, '\x20')[_0x3c9f1d(0x1ec)](_0x5bd518), _0x315245, 0.8);
                [
                    0.35,
                    0.65,
                    0x1
                ][_0x3c9f1d(0x397)]((_0x56a1eb, _0x219d04) => {
                    const _0x1dc8ea = _0x3c9f1d;
                    const _0x104510 = _0x41ce84 + (_0x30be01 - _0x41ce84) * Math[_0x1dc8ea(0x2ef)](_0x56a1eb) + (_0x219d04 % 0x2 ? 1.6 : -0x1), _0x44f43b = _0x4dcc1f + (_0x5bd518 - _0x4dcc1f) * _0x56a1eb;
                    _0x4144eb += _0x1dc8ea(0x2c5)['concat'](_0x104510[_0x1dc8ea(0x3fc)](0x1), _0x1dc8ea(0x182))['concat'](_0x44f43b[_0x1dc8ea(0x3fc)](0x1), '\x22\x20rx=\x221.9\x22\x20ry=\x223.6\x22\x20fill=\x22')[_0x1dc8ea(0x1ec)](_0x1fcda8, _0x1dc8ea(0x10a))[_0x1dc8ea(0x1ec)](_0x2a3435, '\x22\x20stroke-width=\x220.4\x22\x20transform=\x22rotate(')['concat'](_0x5464fb * -0x12, '\x20')[_0x1dc8ea(0x1ec)](_0x104510['toFixed'](0x1), '\x20')['concat'](_0x44f43b[_0x1dc8ea(0x3fc)](0x1), _0x1dc8ea(0x3a1));
                    if (_0x35c455 === _0x1dc8ea(0x23c) && _0x219d04 === 0x1 && _0x11d250 % 0x2)
                        _0x4144eb += _0x1dc8ea(0x201)[_0x1dc8ea(0x1ec)](_0x104510 + 0x3, '\x22\x20cy=\x22')['concat'](_0x44f43b, _0x1dc8ea(0x21a));
                });
            }
        });
        return _0x4144eb;
    }
    function _0x474476(_0x31eb39, _0x2d7aa2, _0x1dd20b, _0x141337, _0x392043) {
        const _0x2af13e = _0x1b2a41;
        return _0x3ec5de('M'[_0x2af13e(0x1ec)](_0x31eb39, '\x20')[_0x2af13e(0x1ec)](_0x2d7aa2, 'q')[_0x2af13e(0x1ec)](_0x1dd20b * 0xe * _0x141337, '\x20')[_0x2af13e(0x1ec)](-0x7 * _0x141337, '\x20')['concat'](_0x1dd20b * 0x1c * _0x141337, '\x20')[_0x2af13e(0x1ec)](-0x1 * _0x141337), _0x2af13e(0xe4), 1.4) + _0x949f12(_0x31eb39 + _0x1dd20b * 0x9 * _0x141337, _0x2d7aa2 - 0x4 * _0x141337, _0x1dd20b * _0x141337 * 0.5, _0x392043, -0x37) + _0x949f12(_0x31eb39 + _0x1dd20b * 0xe * _0x141337, _0x2d7aa2 - 0x4 * _0x141337, _0x1dd20b * _0x141337 * 0.5, _0x392043, 0x2d) + _0x949f12(_0x31eb39 + _0x1dd20b * 0x15 * _0x141337, _0x2d7aa2 - 0x4 * _0x141337, _0x1dd20b * _0x141337 * 0.45, _0x392043, -0x32) + _0x949f12(_0x31eb39 + _0x1dd20b * 0x1b * _0x141337, _0x2d7aa2 - 0x1 * _0x141337, _0x1dd20b * _0x141337 * 0.55, _0x392043, 0x5);
    }
    function _0x197254(_0x3f776e) {
        const _0x12cc40 = _0x1b2a41;
        const _0x1af94c = {
            'wilt': [
                _0x12cc40(0xb0),
                _0x12cc40(0x299),
                0x1c
            ],
            'wither': [
                '#80662e',
                '#9c7b34',
                0xe
            ],
            'dead': [
                _0x12cc40(0x255),
                _0x12cc40(0x47d),
                0x0
            ]
        }[_0x3f776e];
        const _0x14752d = _0x1af94c ? _0x1af94c[0x0] : _0x12cc40(0x3c5), _0x50de4b = _0x1af94c ? _0x1af94c[0x1] : '#5aad3a';
        const _0x30aa29 = {
            'seedling': 0x52,
            'young': 0x44,
            'grow': 0x34
        }[_0x3f776e] || 0x1e;
        const _0x2ac0e4 = _0x3f776e === _0x12cc40(0x38a) || _0x3f776e === _0x12cc40(0x39d);
        let _0x269090 = _0x2ac0e4 ? '' : _0x3ec5de(_0x12cc40(0xbd), _0x12cc40(0x3d7), 3.5) + _0x3ec5de(_0x12cc40(0xbd), '#d9ab74', 0.8);
        const _0x26fdaa = _0x1af94c ? _0x12cc40(0x107)[_0x12cc40(0x1ec)](_0x30aa29 + 0x16) : _0x12cc40(0x3fb)[_0x12cc40(0x1ec)](_0x30aa29 + 0x14, _0x12cc40(0xc9))['concat'](_0x30aa29);
        _0x269090 += _0x3ec5de(_0x12cc40(0x2be)[_0x12cc40(0x1ec)]((0x6c + _0x30aa29) / 0x2 + 0xc, _0x12cc40(0x150))[_0x12cc40(0x1ec)]((0x6c + _0x30aa29) / 0x2, '\x2054\x20')[_0x12cc40(0x1ec)]((0x6c + _0x30aa29) / 0x2 - 0x8)[_0x12cc40(0x1ec)](_0x26fdaa), _0x14752d, _0x2ac0e4 ? 0x3 : 4.5);
        const _0x5ecdbd = {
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
        }[_0x3f776e] || (_0x3f776e === _0x12cc40(0x42b) ? [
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
        _0x5ecdbd[_0x12cc40(0x397)](([_0x51e106, _0x28a248], _0x421359) => {
            const _0x2fa2b9 = _0x421359 % 0x2 ? 0x1 : -0x1, _0x5aa866 = _0x1af94c ? 0xa : 0x0;
            _0x269090 += _0x474476(0x36, _0x51e106 + _0x5aa866, _0x2fa2b9, _0x28a248, _0x50de4b) + (_0x421359 < 0x3 && !_0x2ac0e4 && _0x3f776e !== 'dead' ? _0x474476(0x36, _0x51e106 - 0x7 + _0x5aa866, -_0x2fa2b9, _0x28a248 * 0.6, _0x50de4b) : '');
        });
        if (!_0x2ac0e4)
            _0x269090 += _0x3ec5de(_0x12cc40(0xb7), _0x12cc40(0x1c6), 1.5);
        const _0xfccf32 = [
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
        const _0x30a884 = _0x1c41e2 => _0xfccf32[_0x12cc40(0x28f)](([_0x4cf8b4, _0x4e7cf6]) => _0x3ec5de('M54\x20'[_0x12cc40(0x1ec)](_0x4e7cf6 - 0xe, 'Q')['concat'](_0x4cf8b4, '\x20')[_0x12cc40(0x1ec)](_0x4e7cf6 - 0x12, '\x20')[_0x12cc40(0x1ec)](_0x4cf8b4, '\x20')[_0x12cc40(0x1ec)](_0x4e7cf6 - 0x6), _0x14752d, 1.8) + _0x1c41e2(_0x4cf8b4, _0x4e7cf6))[_0x12cc40(0x30e)]('');
        if (_0x3f776e === _0x12cc40(0x2d2))
            _0x269090 += _0x30a884((_0x19bbed, _0x53793b) => [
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
            ][_0x12cc40(0x28f)](_0x455b19 => _0x4d1c38(_0x19bbed + _0x455b19[0x0], _0x53793b + _0x455b19[0x1], 2.2, 3.2, 'url(#fgr)'))[_0x12cc40(0x30e)](''));
        if (_0x3f776e === _0x12cc40(0x103))
            _0x269090 += _0x30a884((_0x4c4593, _0x5ebbfe) => [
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
            ][_0x12cc40(0x28f)](_0x32541b => _0x4d1c38(_0x4c4593 + _0x32541b[0x0], _0x5ebbfe + _0x32541b[0x1], 0x3, 4.5, _0x12cc40(0xd9)) + _0x12cc40(0x111)[_0x12cc40(0x1ec)](_0x4c4593 + _0x32541b[0x0] - 0x4, '\x20')[_0x12cc40(0x1ec)](_0x5ebbfe + _0x32541b[0x1] - 0x2, _0x12cc40(0xc2)))['join'](''));
        if (_0x3f776e === _0x12cc40(0x23c))
            _0x269090 += _0x30a884((_0x360cd9, _0x40dd73) => [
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
            ][_0x12cc40(0x28f)](_0x2a9b9d => _0x12cc40(0x399)['concat'](_0x360cd9 + _0x2a9b9d[0x0], '\x20')[_0x12cc40(0x1ec)](_0x40dd73 + _0x2a9b9d[0x1], ')\x22\x20d=\x22M0-8L2-2L8-2L3\x201L5\x207L0\x203L-5\x207L-3\x201L-8-2L-2-2Z\x22\x20fill=\x22#ffd61f\x22\x20stroke=\x22#c98f00\x22\x20stroke-width=\x220.5\x22/><circle\x20cx=\x22')['concat'](_0x360cd9 + _0x2a9b9d[0x0], '\x22\x20cy=\x22')['concat'](_0x40dd73 + _0x2a9b9d[0x1], _0x12cc40(0x2ca)))['join'](''));
        if (_0x3f776e === _0x12cc40(0x1bf))
            _0x269090 += _0x30a884((_0x479c7d, _0x3aa8eb) => _0x59b494(_0x479c7d - 0x6, _0x3aa8eb, 6.5) + _0x59b494(_0x479c7d + 0x6, _0x3aa8eb + 0x2, 0x6, _0x12cc40(0xa5)) + _0x59b494(_0x479c7d, _0x3aa8eb + 0x9, 0x7) + (_0x479c7d > 0x3c ? _0x59b494(_0x479c7d + 0x3, _0x3aa8eb - 0x7, 0x5, 'url(#fgr)') : ''));
        if (_0x3f776e === _0x12cc40(0x337))
            _0x269090 += _0x59b494(0x24, 0x54, 0x8, 'url(#for)') + _0x59b494(0x4a, 0x5c, 0x7) + _0x59b494(0x1e, 0x6b, 0x6);
        if (_0x3f776e === 'wither' || _0x3f776e === _0x12cc40(0x42b))
            _0x269090 += _0x59b494(0x22, 0x6c, 0x6, _0x12cc40(0x390)) + _0x59b494(0x4c, 0x6c, 0x5, _0x12cc40(0x38f));
        return _0x269090;
    }
    function _0x444e0b(_0x27bb57, _0x15a7f2, _0xf05aa3, _0x4c0878, _0xd9d784) {
        const _0x38089a = _0x1b2a41;
        const _0x1b74de = _0x38089a(0x2fa)[_0x38089a(0x1ec)](_0x4c0878, ')');
        let _0x4f3cb0 = '';
        for (let _0x493683 = 0x0; _0x493683 < _0xd9d784; _0x493683++) {
            const _0x25256e = _0xf05aa3 * Math[_0x38089a(0x2ef)]((_0x493683 + 0.5) / _0xd9d784), _0x1f4e01 = _0x493683 * 2.39996;
            _0x4f3cb0 += _0x38089a(0x399)[_0x38089a(0x1ec)]((_0x27bb57 + _0x25256e * Math['cos'](_0x1f4e01))[_0x38089a(0x3fc)](0x1), '\x20')[_0x38089a(0x1ec)]((_0x15a7f2 + _0x25256e * Math['sin'](_0x1f4e01) * 0.85)[_0x38089a(0x3fc)](0x1), _0x38089a(0x461))['concat'](_0x493683 * 0x43 % 0x168, ')\x22\x20d=\x22M-6\x200Q0-6\x206\x200Q0\x206-6\x200Z\x22\x20fill=\x22')['concat'](_0x1b74de, _0x38089a(0x46d));
        }
        return _0x4f3cb0;
    }
    function _0x39a939(_0x3ad2df) {
        const _0x10f062 = _0x1b2a41;
        if (_0x3ad2df === 'seedling')
            return _0x3ec5de(_0x10f062(0xe9), 'url(#fbark)', 0x3) + _0x949f12(0x36, 0x5c, -0.6, _0x10f062(0x45a), 0xf) + _0x949f12(0x36, 0x58, 0.65, _0x10f062(0x45a), -0x19) + _0x949f12(0x36, 0x52, -0.5, '#5aad3a', 0x2d) + _0x949f12(0x36, 0x52, 0.5, _0x10f062(0x45a), -0x37);
        if (_0x3ad2df === 'young')
            return _0x3ec5de('M54\x20108Q51\x2088\x2054\x2064M53\x2090L40\x2078M54\x2080L68\x2068', _0x10f062(0x3d7), 3.5) + [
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
            ][_0x10f062(0x28f)](([_0x109ab0, _0x228442]) => _0x444e0b(_0x109ab0, _0x228442, 0x9, 'fl', 0x9))['join']('');
        const _0x1a15f2 = _0x10f062(0x2d8) + _0x3ec5de(_0x10f062(0x1df), _0x10f062(0x3b5), 0.8);
        const _0xa0bc9e = _0x3ec5de(_0x10f062(0xf5), _0x10f062(0x3d7), 3.5);
        if (_0x3ad2df === _0x10f062(0x42b))
            return _0x1a15f2 + _0xa0bc9e + _0x3ec5de(_0x10f062(0x357), _0x10f062(0x289), 1.8);
        const _0x4a4f3b = {
            'grow': 0.65,
            'tall': 0.9
        }[_0x3ad2df] || 0x1;
        const _0x2ba861 = {
            'wilt': 'fw',
            'wither': 'fd'
        }[_0x3ad2df] || 'fl';
        const _0x40656d = _0x3ad2df === _0x10f062(0x26b) ? [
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
        const _0x13dc95 = {
            'fw': _0x10f062(0x311),
            'fd': _0x10f062(0x1b1)
        }[_0x2ba861] || _0x10f062(0x15f);
        const _0x12c575 = _0x3ad2df === _0x10f062(0x26b) ? '' : _0x40656d['map'](_0x19ed68 => '<circle\x20cx=\x22'[_0x10f062(0x1ec)](_0x19ed68[0x0], _0x10f062(0x182))[_0x10f062(0x1ec)](_0x19ed68[0x1], _0x10f062(0x3b4))[_0x10f062(0x1ec)](_0x19ed68[0x2] * 0.85, _0x10f062(0x2a9))['concat'](_0x13dc95, '\x22/>'))[_0x10f062(0x30e)]('');
        let _0xb4f32e = _0x1a15f2 + _0x10f062(0x2a1)[_0x10f062(0x1ec)](_0x4a4f3b, ')\x20translate(-54\x20-72)\x22>')[_0x10f062(0x1ec)](_0xa0bc9e)[_0x10f062(0x1ec)](_0x12c575)[_0x10f062(0x1ec)](_0x40656d[_0x10f062(0x28f)](_0xc4bf76 => _0x444e0b(_0xc4bf76[0x0], _0xc4bf76[0x1], _0xc4bf76[0x2], _0x2ba861, _0xc4bf76[0x3]))[_0x10f062(0x30e)](''), _0x10f062(0x199));
        const _0x2922ad = [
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
        if (_0x3ad2df === _0x10f062(0x2d2))
            _0xb4f32e += _0x2922ad[_0x10f062(0x28f)](([_0x4d0124, _0x27dd41]) => [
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
            ]['map'](_0x216e0a => _0x4d1c38(_0x4d0124 + _0x216e0a[0x0], _0x27dd41 + _0x216e0a[0x1], 2.2, 2.8, _0x10f062(0x44e)))[_0x10f062(0x30e)](''))['join']('');
        if (_0x3ad2df === 'budbig')
            _0xb4f32e += _0x2922ad['map'](([_0x1e1b02, _0x51213f]) => [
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
            ][_0x10f062(0x28f)](_0x2edc87 => _0x4d1c38(_0x1e1b02 + _0x2edc87[0x0], _0x51213f + _0x2edc87[0x1], 3.5, 4.2, _0x10f062(0xdf)) + _0x4d1c38(_0x1e1b02 + _0x2edc87[0x0], _0x51213f + _0x2edc87[0x1] + 3.5, 2.8, 1.6, _0x10f062(0x28b)))[_0x10f062(0x30e)](''))[_0x10f062(0x30e)]('');
        if (_0x3ad2df === _0x10f062(0x23c))
            _0xb4f32e += _0x2922ad['map'](([_0x40a65d, _0x5f0346]) => _0x1c692e(_0x40a65d - 0x4, _0x5f0346, _0x10f062(0xa9), _0x10f062(0x40a), 3.6) + _0x1c692e(_0x40a65d + 0x4, _0x5f0346 + 0x4, _0x10f062(0x446), _0x10f062(0x40a), 0x3))[_0x10f062(0x30e)]('');
        if (_0x3ad2df === 'ripe')
            _0xb4f32e += _0x2922ad[_0x10f062(0x28f)](_0x2eb3ec => _0x3fe59b(_0x2eb3ec[0x0], _0x2eb3ec[0x1], 7.5))[_0x10f062(0x30e)]('') + _0x3fe59b(0x1e, 0x6a, 5.5);
        if (_0x3ad2df === _0x10f062(0x337))
            _0xb4f32e += _0x3fe59b(0x22, 0x40, 0x6) + _0x3fe59b(0x46, 0x44, 0x6) + _0x3fe59b(0x1c, 0x6b, 5.5) + _0x3fe59b(0x50, 0x6c, 0x5);
        if (_0x3ad2df === _0x10f062(0x26b))
            _0xb4f32e += _0x4d1c38(0x20, 0x6c, 0x6, 0x4, _0x10f062(0x37f)) + _0x4d1c38(0x4c, 0x6d, 0x6, 0x4, _0x10f062(0x233)) + _0x4d1c38(0x42, 0x6b, 0x4, 0x3, _0x10f062(0x37f));
        return _0xb4f32e;
    }
    function _0x99570c(_0x198282) {
        const _0x2978e8 = _0x1b2a41;
        const _0x144a77 = {
            'wilt': [
                _0x2978e8(0x48c),
                _0x2978e8(0x336),
                0x16
            ],
            'wither': [
                _0x2978e8(0x236),
                _0x2978e8(0x488),
                0x22
            ],
            'dead': [
                _0x2978e8(0x2d6),
                _0x2978e8(0x2f9),
                0x2a
            ]
        }[_0x198282];
        const _0x4a63ea = _0x144a77 ? _0x144a77[0x0] : _0x2978e8(0x1ff), _0x2ee027 = _0x144a77 ? _0x144a77[0x1] : _0x2978e8(0x1c7), _0x1537da = _0x144a77 ? _0x144a77[0x2] : 0x0;
        const _0x2ee675 = {
            'seedling': 0x54,
            'young': 0x46,
            'grow': 0x36,
            'tall': 0x1e,
            'wilt': 0x22,
            'wither': 0x2c,
            'dead': 0x34
        }[_0x198282] || 0x1c;
        let _0x2d54e3 = _0x3ec5de('M54\x20108Q52\x20'[_0x2978e8(0x1ec)]((0x6c + _0x2ee675) / 0x2, '\x20')[_0x2978e8(0x1ec)](_0x144a77 ? 0x3c : 0x36, '\x20')[_0x2978e8(0x1ec)](_0x2ee675), _0x4a63ea, _0x198282 === _0x2978e8(0x38a) ? 3.5 : 0x6);
        const _0x47f856 = {
            'seedling': 0x3,
            'young': 0x4,
            'grow': 0x5,
            'dead': 0x4
        }[_0x198282] || 0x6;
        for (let _0x4c4503 = 0x0; _0x4c4503 < _0x47f856; _0x4c4503++) {
            const _0x27f02b = _0x4c4503 % 0x2 ? 0x1 : -0x1, _0x225370 = 0x66 - _0x4c4503 * (0x66 - _0x2ee675) / _0x47f856;
            const _0x2f3640 = _0x198282 === _0x2978e8(0x38a) ? 0x10 : 0x22 - _0x4c4503 * 0x2, _0x2d487a = _0x225370 - 0xe + _0x1537da + (_0x198282 === _0x2978e8(0x38a) ? 0x6 : 0x0);
            _0x2d54e3 += _0x2978e8(0x429)[_0x2978e8(0x1ec)](_0x225370, 'Q')['concat'](0x36 + _0x27f02b * _0x2f3640 * 0.5, '\x20')[_0x2978e8(0x1ec)](_0x225370 - 0x1c, '\x20')[_0x2978e8(0x1ec)](0x36 + _0x27f02b * _0x2f3640, '\x20')[_0x2978e8(0x1ec)](_0x2d487a, 'Q')['concat'](0x36 + _0x27f02b * _0x2f3640 * 0.45, '\x20')[_0x2978e8(0x1ec)](_0x225370 - 0x10, _0x2978e8(0x184))['concat'](_0x225370 - 0x7, _0x2978e8(0x33f))[_0x2978e8(0x1ec)](_0x2ee027, '\x22\x20stroke=\x22')[_0x2978e8(0x1ec)](_0x4a63ea, _0x2978e8(0xa2)) + _0x3ec5de(_0x2978e8(0x348)[_0x2978e8(0x1ec)](_0x225370 - 0x3, 'Q')[_0x2978e8(0x1ec)](0x36 + _0x27f02b * _0x2f3640 * 0.48, '\x20')[_0x2978e8(0x1ec)](_0x225370 - 0x16, '\x20')['concat'](0x36 + _0x27f02b * _0x2f3640, '\x20')[_0x2978e8(0x1ec)](_0x2d487a), '#d3e8a0', 0.7);
        }
        const _0x17dfb7 = {
            'bud': _0x2978e8(0xf3),
            'budbig': _0x2978e8(0x317),
            'bloom': '#ffe27a',
            'ripe': '#d9b25a',
            'wilt': _0x2978e8(0x239),
            'wither': '#a8884a'
        }[_0x198282];
        if (_0x17dfb7)
            _0x2d54e3 += [
                -0xc,
                -0x6,
                0x0,
                0x6,
                0xc
            ][_0x2978e8(0x28f)](_0x545100 => _0x3ec5de('M'[_0x2978e8(0x1ec)](_0x144a77 ? 0x3c : 0x36, '\x20')[_0x2978e8(0x1ec)](_0x2ee675, 'q')['concat'](_0x545100 * 0.3, _0x2978e8(0x388))[_0x2978e8(0x1ec)](_0x545100, '\x20')[_0x2978e8(0x1ec)](_0x144a77 ? -0x2 : -0x10 + Math[_0x2978e8(0x32d)](_0x545100) / 0x2), _0x17dfb7, 0x2))[_0x2978e8(0x30e)]('');
        const _0x180b57 = (_0x315362, _0x138d19, _0x3306be, _0x4a816c) => {
            const _0x5d8437 = _0x2978e8;
            let _0x19ddeb = '';
            if (_0x4a816c)
                for (let _0x2c84ef = 0x0; _0x2c84ef < 0x6; _0x2c84ef++)
                    for (let _0x49c4d9 = -0x1; _0x49c4d9 <= 0x1; _0x49c4d9++)
                        _0x19ddeb += _0x4d1c38(_0x49c4d9 * 3.6, -0xc + _0x2c84ef * 4.4, 1.9, 2.3, _0x2c84ef % 0x2 === _0x49c4d9 * _0x49c4d9 ? _0x5d8437(0x27d) : '#f2b50c');
            return '<g\x20transform=\x22translate('[_0x5d8437(0x1ec)](_0x315362, '\x20')[_0x5d8437(0x1ec)](_0x138d19, _0x5d8437(0x461))[_0x5d8437(0x1ec)](_0x3306be, _0x5d8437(0x210))[_0x5d8437(0x1ec)](_0x4d1c38(0x0, 0x0, 0x7, 0x11, _0x4a816c ? _0x5d8437(0x124) : 'url(#fgr)'))[_0x5d8437(0x1ec)](_0x19ddeb, '<path\x20d=\x22M0\x2018C-12\x2010-11-4-7-10C-6\x202-3\x209\x200\x2018ZM0\x2018C12\x2010\x2011-4\x207-10C6\x202\x203\x209\x200\x2018Z\x22\x20fill=\x22')[_0x5d8437(0x1ec)](_0x144a77 ? _0x2ee027 : '#7fbf3f', _0x5d8437(0x153))[_0x5d8437(0x1ec)](_0x3ec5de(_0x5d8437(0x36c), _0x4a816c ? _0x5d8437(0xfa) : _0x5d8437(0x308), 0x1), _0x5d8437(0x199));
        };
        if (_0x198282 === _0x2978e8(0x103))
            _0x2d54e3 += _0x180b57(0x2a, 0x46, -0x1c, ![]);
        if (_0x198282 === _0x2978e8(0x23c))
            _0x2d54e3 += _0x180b57(0x29, 0x46, -0x1c, ![]) + _0x180b57(0x44, 0x3a, 0x1c, ![]);
        if (_0x198282 === _0x2978e8(0x1bf))
            _0x2d54e3 += _0x180b57(0x27, 0x46, -0x1e, !![]) + _0x180b57(0x46, 0x38, 0x1e, !![]);
        if (_0x198282 === _0x2978e8(0x337) || _0x198282 === _0x2978e8(0x26b))
            _0x2d54e3 += _0x180b57(0x28, 0x54, -0x46, _0x198282 === _0x2978e8(0x337));
        return _0x2d54e3;
    }
    const _0x44ecb2 = (_0x530cdd, _0x38568c, _0x28d079, _0x2a66c2 = 'url(#fred)') => _0x1b2a41(0x132)[_0x1b2a41(0x1ec)](_0x530cdd, '\x20')[_0x1b2a41(0x1ec)](_0x38568c, ')\x20scale(')[_0x1b2a41(0x1ec)](_0x28d079 / 0xa, _0x1b2a41(0x165))[_0x1b2a41(0x1ec)](_0x2a66c2, _0x1b2a41(0x153))['concat']([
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
    ]['map'](_0x2b8031 => _0x4d1c38(_0x2b8031[0x0], _0x2b8031[0x1], 0.8, 1.3, _0x1b2a41(0x360)))[_0x1b2a41(0x30e)](''), _0x1b2a41(0x3f0));
    function _0x2f80db(_0xccccab) {
        const _0x56ee58 = _0x1b2a41;
        const _0xf53e03 = {
            'wilt': 'fw',
            'wither': 'fd',
            'dead': 'fd'
        }[_0xccccab] || 'fl';
        const _0x4daf7f = {
            'wilt': _0x56ee58(0xb0),
            'wither': _0x56ee58(0x273),
            'dead': _0x56ee58(0x255)
        }[_0xccccab] || '#4f8a2c';
        const _0xff3497 = {
            'seedling': 0.5,
            'young': 0.7,
            'grow': 0.85,
            'dead': 0.7,
            'wither': 0.85
        }[_0xccccab] || 0x1;
        const _0xafa3ef = _0xccccab === _0x56ee58(0x38a) ? [
            [
                -0xc,
                0x5a
            ],
            [
                0xc,
                0x58
            ]
        ] : _0xccccab === _0x56ee58(0x39d) ? [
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
        const _0x4b3f97 = {
            'wilt': 0xc,
            'wither': 0x14,
            'dead': 0x1a
        }[_0xccccab] || 0x0;
        let _0x35aa8d = '';
        _0xafa3ef[_0x56ee58(0x397)](([_0x5ef574, _0x154a38]) => {
            const _0x487df2 = _0x56ee58;
            const _0x3bc3de = 0x36 + _0x5ef574, _0x5b4ee8 = Math['min'](0x66, _0x154a38 + _0x4b3f97);
            _0x35aa8d += _0x3ec5de(_0x487df2(0x99)[_0x487df2(0x1ec)](0x36 + _0x5ef574 * 0.4, '\x20')[_0x487df2(0x1ec)](_0x5b4ee8 - 0x8, '\x20')[_0x487df2(0x1ec)](_0x3bc3de, '\x20')[_0x487df2(0x1ec)](_0x5b4ee8), _0x4daf7f, 1.8);
            [
                -0x91,
                -0x5a,
                -0x23
            ][_0x487df2(0x397)](_0x175407 => {
                const _0x44d64d = _0x487df2;
                _0x35aa8d += _0x44d64d(0x399)[_0x44d64d(0x1ec)](_0x3bc3de, '\x20')[_0x44d64d(0x1ec)](_0x5b4ee8, _0x44d64d(0x461))['concat'](_0x175407, _0x44d64d(0x3f5))[_0x44d64d(0x1ec)](_0xff3497, _0x44d64d(0x24f))[_0x44d64d(0x1ec)](_0xf53e03, _0x44d64d(0x386));
            });
        });
        const _0x53450e = [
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
        if (_0xccccab === _0x56ee58(0x2d2))
            _0x35aa8d += _0x53450e['slice'](0x0, 0x3)[_0x56ee58(0x28f)](_0x40b9de => _0x4d1c38(_0x40b9de[0x0], _0x40b9de[0x1] - 0x6, 3.5, 4.5, 'url(#fgr)'))[_0x56ee58(0x30e)]('');
        if (_0xccccab === _0x56ee58(0x103))
            _0x35aa8d += _0x53450e[_0x56ee58(0x28f)](_0x5e39e3 => _0x4d1c38(_0x5e39e3[0x0], _0x5e39e3[0x1] - 0x4, 4.5, 0x4, '#fff') + _0x4d1c38(_0x5e39e3[0x0], _0x5e39e3[0x1], 3.5, 0x3, _0x56ee58(0x28b)))[_0x56ee58(0x30e)]('');
        if (_0xccccab === 'bloom')
            _0x35aa8d += _0x53450e[_0x56ee58(0x28f)](_0x2284b4 => _0x1c692e(_0x2284b4[0x0], _0x2284b4[0x1] - 0x4, _0x56ee58(0xa9), _0x56ee58(0x122), 0x5))[_0x56ee58(0x30e)]('');
        if (_0xccccab === _0x56ee58(0x1bf))
            _0x35aa8d += _0x53450e[_0x56ee58(0x28f)](_0x537965 => _0x44ecb2(_0x537965[0x0], _0x537965[0x1], 0x8))[_0x56ee58(0x30e)]('');
        if (_0xccccab === 'wilt')
            _0x35aa8d += _0x44ecb2(0x20, 0x66, 0x6) + _0x44ecb2(0x4a, 0x67, 0x6);
        if (_0xccccab === _0x56ee58(0x26b) || _0xccccab === _0x56ee58(0x42b))
            _0x35aa8d += _0x44ecb2(0x22, 0x6a, 4.5, '#7a3424') + _0x44ecb2(0x4a, 0x6b, 0x4, _0x56ee58(0x163));
        return _0x35aa8d;
    }
    const _0x625a5b = (_0x3383dc, _0x508ad5, _0x3936f4, _0x436db7, _0x9eb9de) => Array[_0x1b2a41(0x46a)]({ 'length': 0x5 }, (_0x2b0bd2, _0x3f8e47) => {
        const _0x24dccf = _0x1b2a41;
        const _0x4ef3dc = (_0x3f8e47 - 0x2) * _0x3936f4 / 4.6;
        return _0x24dccf(0x399)[_0x24dccf(0x1ec)](_0x3383dc + _0x4ef3dc, '\x20')[_0x24dccf(0x1ec)](_0x508ad5 + Math[_0x24dccf(0x32d)](_0x3f8e47 - 0x2), _0x24dccf(0x461))[_0x24dccf(0x1ec)]((_0x3f8e47 - 0x2) * -0x10, _0x24dccf(0x223))[_0x24dccf(0x1ec)](_0x436db7, _0x24dccf(0x10a))[_0x24dccf(0x1ec)](_0x9eb9de, _0x24dccf(0x275));
    })[_0x1b2a41(0x30e)]('') + _0x1b2a41(0x111)[_0x1b2a41(0x1ec)](_0x3383dc - _0x3936f4 / 2.4, '\x20')[_0x1b2a41(0x1ec)](_0x508ad5, 'Q')['concat'](_0x3383dc, '\x20')['concat'](_0x508ad5 - 0x5, '\x20')[_0x1b2a41(0x1ec)](_0x3383dc + _0x3936f4 / 2.4, '\x20')['concat'](_0x508ad5, _0x1b2a41(0x26e));
    const _0x322d7f = (_0x1d3f51, _0x3ee665, _0x811634) => _0x1b2a41(0x132)[_0x1b2a41(0x1ec)](_0x1d3f51, '\x20')['concat'](_0x3ee665, _0x1b2a41(0x3f5))[_0x1b2a41(0x1ec)](_0x811634, _0x1b2a41(0x1ed));
    function _0x392b74(_0x36b926) {
        const _0x234f2d = _0x1b2a41;
        const _0x21a18b = {
            'wilt': 'fw',
            'wither': 'fd',
            'dead': 'fd'
        }[_0x36b926] || 'fl';
        const _0x1ccfe9 = {
            'wilt': 0x1c,
            'wither': 0x2d,
            'dead': 0x3e
        }[_0x36b926] || 0x0;
        const _0x7f14ca = {
            'seedling': 0x5a,
            'young': 0x50,
            'grow': 0x40,
            'tall': 0x2e,
            'dead': 0x3c
        }[_0x36b926] || 0x28;
        const _0x5d74e5 = {
            'seedling': 0.4,
            'young': 0.62,
            'grow': 0.85,
            'dead': 0.75
        }[_0x36b926] || 0x1;
        const _0x617812 = (_0x2185d6, _0x5dc14d) => {
            const _0x4dd22f = _0x1adb;
            const _0x419120 = _0x2185d6 + (_0x2185d6 < 0x0 ? -_0x1ccfe9 : _0x1ccfe9);
            return _0x4dd22f(0x462)[_0x4dd22f(0x1ec)](_0x7f14ca + 0x2, _0x4dd22f(0x461))[_0x4dd22f(0x1ec)](_0x419120, ')\x20scale(')['concat'](_0x5dc14d, _0x4dd22f(0x413))[_0x4dd22f(0x1ec)](_0x21a18b, ')\x22\x20stroke=\x22#2c4f1c\x22\x20stroke-width=\x220.7\x22/>')[_0x4dd22f(0x1ec)](_0x3ec5de(_0x4dd22f(0x438), _0x4dd22f(0x332), 0.9), _0x4dd22f(0x199));
        };
        const _0x19ac76 = _0x36b926 === _0x234f2d(0x42b) ? _0x234f2d(0x255) : _0x234f2d(0x137);
        let _0xba0cfc = _0x617812(-0x1c, _0x5d74e5) + _0x617812(0x18, _0x5d74e5) + _0x234f2d(0x111)[_0x234f2d(0x1ec)](0x36 - 0x7 * _0x5d74e5, _0x234f2d(0x3dc))[_0x234f2d(0x1ec)](0x36 - 0x3 * _0x5d74e5, '\x20')[_0x234f2d(0x1ec)]((0x6c + _0x7f14ca) / 0x2, '\x20')[_0x234f2d(0x1ec)](0x36 - 2.5 * _0x5d74e5, '\x20')['concat'](_0x7f14ca, 'H')['concat'](0x36 + 2.5 * _0x5d74e5, 'Q')[_0x234f2d(0x1ec)](0x36 + 0x3 * _0x5d74e5, '\x20')[_0x234f2d(0x1ec)]((0x6c + _0x7f14ca) / 0x2, '\x20')[_0x234f2d(0x1ec)](0x36 + 0x7 * _0x5d74e5, _0x234f2d(0x387))['concat'](_0x19ac76, _0x234f2d(0xf8)) + _0x3ec5de('M'[_0x234f2d(0x1ec)](0x36 - 0x3 * _0x5d74e5, _0x234f2d(0xca))[_0x234f2d(0x1ec)]((0x6c + _0x7f14ca) / 0x2 + 0x8, '\x2053\x20')[_0x234f2d(0x1ec)](_0x7f14ca + 0x8), _0x234f2d(0x17e), 1.2);
        (_0x36b926 === 'seedling' ? [
            -0x37,
            0x37
        ] : _0x36b926 === _0x234f2d(0x39d) ? [
            -0x3e,
            0x0,
            0x3e
        ] : [
            -0x4e,
            -0x34,
            0x34,
            0x4e
        ])[_0x234f2d(0x397)](_0x5454e6 => {
            _0xba0cfc += _0x617812(_0x5454e6, _0x5d74e5);
        });
        if (_0x36b926 === _0x234f2d(0x17c) || _0x36b926 === 'tall')
            _0xba0cfc += '<path\x20d=\x22M54\x20'[_0x234f2d(0x1ec)](_0x7f14ca, _0x234f2d(0x237));
        const _0x43e691 = _0xce13e0 => _0x3ec5de(_0xce13e0, _0x234f2d(0x401), 0x4);
        if (_0x36b926 === 'bud')
            _0xba0cfc += _0x43e691(_0x234f2d(0x348)['concat'](_0x7f14ca, 'q4-12\x2014-8')) + _0x322d7f(0x44, _0x7f14ca - 0x9, 0.65);
        if (_0x36b926 === _0x234f2d(0x103))
            _0xba0cfc += _0x43e691('M54\x20'[_0x234f2d(0x1ec)](_0x7f14ca, 'q14-6\x2017\x2012')) + _0x322d7f(0x47, _0x7f14ca + 0xb, 1.3);
        if (_0x36b926 === 'bloom')
            _0xba0cfc += _0x43e691('M54\x20'[_0x234f2d(0x1ec)](_0x7f14ca, _0x234f2d(0x2e1))[_0x234f2d(0x1ec)](_0x7f14ca + 0x28)) + _0x625a5b(0x45, _0x7f14ca + 0xe, 0x14, _0x234f2d(0x2ab), _0x234f2d(0x141)) + _0x625a5b(0x45, _0x7f14ca + 0x1b, 0x10, '#a5d64a', '#4a6a18') + [
                [
                    0x3e,
                    0x26
                ],
                [
                    0x45,
                    0x28
                ],
                [
                    0x4c,
                    0x26
                ]
            ][_0x234f2d(0x28f)](_0x586170 => _0x4d1c38(_0x586170[0x0], _0x7f14ca + _0x586170[0x1], 0x2, 0x3, '#fff3c0'))[_0x234f2d(0x30e)]('') + _0x322d7f(0x45, _0x7f14ca + 0x28, 0.9);
        const _0x50ead3 = (_0x2a7174, _0x3a00dd, _0x1c3052) => _0x43e691(_0x234f2d(0x348)[_0x234f2d(0x1ec)](_0x7f14ca, _0x234f2d(0x2e1))[_0x234f2d(0x1ec)](_0x7f14ca + 0xe + _0x1c3052 * 0xc)) + Array['from']({ 'length': _0x1c3052 }, (_0x2d3782, _0x4da56e) => _0x625a5b(0x45, _0x7f14ca + 0xd + _0x4da56e * 0xc, 0x24 - _0x4da56e * 0x4, _0x2a7174, _0x3a00dd))[_0x234f2d(0x30e)]('');
        if (_0x36b926 === _0x234f2d(0x1bf))
            _0xba0cfc += _0x50ead3('#ffd414', _0x234f2d(0x19c), 0x4) + _0x322d7f(0x45, _0x7f14ca + 0x3e, 0.45) + [
                [
                    0x5c,
                    _0x7f14ca + 0xa
                ],
                [
                    0x2e,
                    _0x7f14ca + 0x22
                ],
                [
                    0x58,
                    _0x7f14ca + 0x2c
                ]
            ][_0x234f2d(0x28f)](_0x587d78 => _0x234f2d(0x220)[_0x234f2d(0x1ec)](_0x587d78[0x0], '\x20')[_0x234f2d(0x1ec)](_0x587d78[0x1] - 0x6, _0x234f2d(0x168)))[_0x234f2d(0x30e)]('');
        if (_0x36b926 === _0x234f2d(0x337))
            _0xba0cfc += _0x50ead3(_0x234f2d(0x409), _0x234f2d(0x2e4), 0x3);
        if (_0x36b926 === _0x234f2d(0x26b))
            _0xba0cfc += _0x50ead3(_0x234f2d(0x1c9), _0x234f2d(0x301), 0x2);
        return _0xba0cfc;
    }
    const _0x112741 = (_0x30608f, _0x6b1794, _0x38dc82, _0x4fcfc0 = 3.2) => _0x1b2a41(0x201)['concat'](_0x30608f, _0x1b2a41(0x182))[_0x1b2a41(0x1ec)](_0x6b1794, _0x1b2a41(0x3b4))[_0x1b2a41(0x1ec)](_0x4fcfc0, _0x1b2a41(0x2a9))[_0x1b2a41(0x1ec)](_0x38dc82, '\x22\x20stroke=\x22#6e120a\x22\x20stroke-width=\x220.4\x22/><circle\x20cx=\x22')['concat'](_0x30608f - _0x4fcfc0 * 0.3, _0x1b2a41(0x182))['concat'](_0x6b1794 - _0x4fcfc0 * 0.35, '\x22\x20r=\x22')['concat'](_0x4fcfc0 * 0.28, _0x1b2a41(0x30f));
    function _0x3c3be9(_0x5136ff) {
        const _0x47ab00 = _0x1b2a41;
        const _0x54c272 = {
            'wilt': 'fw',
            'wither': 'fd',
            'dead': 'fd'
        }[_0x5136ff] || 'fl';
        const _0x14bde4 = (_0x381557, _0x48178, _0x52c540, _0x2f91e1) => _0x47ab00(0x132)['concat'](_0x381557, '\x20')[_0x47ab00(0x1ec)](_0x48178, _0x47ab00(0x461))[_0x47ab00(0x1ec)](_0x52c540, _0x47ab00(0x3f5))[_0x47ab00(0x1ec)](_0x2f91e1, _0x47ab00(0x359))[_0x47ab00(0x1ec)](_0x54c272, _0x47ab00(0x20c))['concat'](_0x3ec5de(_0x47ab00(0x138), _0x47ab00(0x2b0), 0.6), '</g>');
        if (_0x5136ff === 'seedling')
            return _0x3ec5de(_0x47ab00(0x2dd), _0x47ab00(0x378), 2.5) + _0x14bde4(0x36, 0x5e, 0xc3, 0.8) + _0x14bde4(0x36, 0x5e, -0xf, 0.8) + _0x14bde4(0x36, 0x56, 0xe1, 0.7) + _0x14bde4(0x36, 0x56, -0x2d, 0.7);
        const _0x69aa3 = [
            [
                0x5c,
                0x22
            ],
            [
                0x4c,
                0x1e
            ],
            [
                0x3c,
                0x17
            ],
            [
                0x2e,
                0xf
            ]
        ];
        const _0xc10ddf = _0x5136ff === _0x47ab00(0x39d) ? [
            [
                0x5e,
                0x14
            ],
            [
                0x50,
                0xf
            ]
        ] : _0x5136ff === _0x47ab00(0x17c) ? [
            [
                0x5e,
                0x1c
            ],
            [
                0x4e,
                0x17
            ],
            [
                0x40,
                0xf
            ]
        ] : _0x69aa3;
        const _0x35a889 = _0xc10ddf[_0xc10ddf[_0x47ab00(0x338)] - 0x1][0x0] - 0x10;
        const _0x251443 = ([_0x11ff69, _0xe48494], _0xeea399) => ({
            'x': _0x5a2c54 => 0x36 + _0xeea399 * _0xe48494 * _0x5a2c54,
            'y': _0x34c12e => _0x11ff69 - 0xc + 0x18 * _0x34c12e * _0x34c12e - 0x4 * _0x34c12e
        });
        let _0x314e64 = _0x3ec5de(_0x47ab00(0x1ee)[_0x47ab00(0x1ec)](_0x35a889), _0x47ab00(0x378), 4.5);
        _0xc10ddf[_0x47ab00(0x397)](_0x494905 => [
            -0x1,
            0x1
        ][_0x47ab00(0x397)](_0x19a248 => {
            const _0x519a0c = _0x47ab00;
            const _0x4a855a = _0x251443(_0x494905, _0x19a248);
            _0x314e64 += _0x3ec5de(_0x519a0c(0x348)[_0x519a0c(0x1ec)](_0x4a855a['y'](0x0), 'Q')[_0x519a0c(0x1ec)](_0x4a855a['x'](0.5), '\x20')[_0x519a0c(0x1ec)](_0x4a855a['y'](0x0) - 0x8, '\x20')[_0x519a0c(0x1ec)](_0x4a855a['x'](0x1), '\x20')['concat'](_0x4a855a['y'](0x1)), _0x519a0c(0x17d), 0x2);
            if (_0x5136ff === _0x519a0c(0x42b))
                return;
            (_0x5136ff === _0x519a0c(0x26b) ? [
                0.6,
                0x1
            ] : [
                0.3,
                0.65,
                0x1
            ])['forEach'](_0x23ca46 => {
                const _0x292b7d = _0x19a248 > 0x0 ? 0x0 : 0xb4;
                _0x314e64 += _0x14bde4(_0x4a855a['x'](_0x23ca46), _0x4a855a['y'](_0x23ca46) - 0x3, _0x292b7d - _0x19a248 * 0x37, 0.85) + _0x14bde4(_0x4a855a['x'](_0x23ca46), _0x4a855a['y'](_0x23ca46) - 0x1, _0x292b7d + _0x19a248 * 0x28, 0.85);
            });
        }));
        if (_0x5136ff !== 'dead')
            _0x314e64 += _0x14bde4(0x36, _0x35a889 + 0x4, -0x7d, 0.8) + _0x14bde4(0x36, _0x35a889 + 0x4, -0x37, 0.8);
        const _0x4c8611 = (_0x3c166e, _0x58f4bc) => _0xc10ddf[_0x47ab00(0x28f)](_0x511674 => [
            -0x1,
            0x1
        ]['map'](_0x245e96 => {
            const _0x8bb6bf = _0x47ab00;
            const _0x1fa66d = _0x251443(_0x511674, _0x245e96);
            return _0x58f4bc[_0x8bb6bf(0x28f)](_0x536e4e => _0x3c166e(_0x1fa66d['x'](_0x536e4e), _0x1fa66d['y'](_0x536e4e) - 0x2))[_0x8bb6bf(0x30e)]('');
        })[_0x47ab00(0x30e)](''))[_0x47ab00(0x30e)]('');
        if (_0x5136ff === _0x47ab00(0x2d2))
            _0x314e64 += _0x4c8611((_0x48d2cb, _0x5e0aa5) => [
                [
                    -0x3,
                    0x0
                ],
                [
                    0x1,
                    -0x2
                ],
                [
                    0x3,
                    0x1
                ]
            ][_0x47ab00(0x28f)](([_0x3f9d2d, _0x2ec687]) => _0x47ab00(0x201)[_0x47ab00(0x1ec)](_0x48d2cb + _0x3f9d2d, _0x47ab00(0x182))[_0x47ab00(0x1ec)](_0x5e0aa5 + _0x2ec687, _0x47ab00(0x2ba)))[_0x47ab00(0x30e)](''), [
                0.45,
                0.85
            ]);
        if (_0x5136ff === _0x47ab00(0x103))
            _0x314e64 += _0x4c8611((_0x368c43, _0x2b4425) => [
                -0x23,
                0x0,
                0x23
            ][_0x47ab00(0x28f)](_0x14e10a => '<path\x20transform=\x22translate('['concat'](_0x368c43, '\x20')['concat'](_0x2b4425 + 0x2, _0x47ab00(0x461))[_0x47ab00(0x1ec)](_0x14e10a, _0x47ab00(0x483)))[_0x47ab00(0x30e)](''), [
                0.45,
                0.85
            ]);
        if (_0x5136ff === _0x47ab00(0x23c))
            _0x314e64 += _0x4c8611((_0x4ef5c5, _0x5037e1) => _0x1c692e(_0x4ef5c5 - 0x3, _0x5037e1, _0x47ab00(0xa9), _0x47ab00(0x188), 0x3) + _0x1c692e(_0x4ef5c5 + 0x3, _0x5037e1 + 0x2, _0x47ab00(0xa9), _0x47ab00(0x188), 2.6), [
                0.25,
                0.55,
                0.85
            ]);
        if (_0x5136ff === 'ripe')
            _0x314e64 += _0x4c8611((_0x181124, _0x112e72) => [
                [
                    -3.5,
                    -0x1
                ],
                [
                    0x3,
                    -0x2
                ],
                [
                    0x0,
                    0x4
                ]
            ][_0x47ab00(0x28f)](([_0x3f96b3, _0x136c1a], _0x55e287) => _0x112741(_0x181124 + _0x3f96b3, _0x112e72 + _0x136c1a, _0x55e287 === 0x1 && _0x181124 > 0x36 ? 'url(#for)' : _0x47ab00(0x46b), 0x4))['join'](''), [
                0.28,
                0.6,
                0.92
            ]);
        if (_0x5136ff === _0x47ab00(0x337))
            _0x314e64 += _0x4c8611((_0xeb02be, _0x12650c) => _0x112741(_0xeb02be, _0x12650c + 0x3, _0x47ab00(0x21d)), [
                0.4,
                0.8
            ]);
        if (_0x5136ff === _0x47ab00(0x26b) || _0x5136ff === _0x47ab00(0x42b))
            _0x314e64 += [
                [
                    0x1e,
                    0x6c
                ],
                [
                    0x28,
                    0x6f
                ],
                [
                    0x42,
                    0x6e
                ],
                [
                    0x4e,
                    0x6b
                ]
            ][_0x47ab00(0x28f)](_0x5c070f => _0x112741(_0x5c070f[0x0], _0x5c070f[0x1], _0x47ab00(0x3c8), 2.8))[_0x47ab00(0x30e)]('');
        return _0x314e64;
    }
    function _0x1e22eb(_0x224445) {
        const _0x21e4cd = _0x1b2a41;
        if (_0x224445 === 'seedling')
            return _0x3ec5de(_0x21e4cd(0x175), _0x21e4cd(0x378), 0x3) + _0x949f12(0x36, 0x5a, -0.6, _0x21e4cd(0x45a), 0xf) + _0x949f12(0x37, 0x54, 0.6, _0x21e4cd(0x2c0), -0x1e);
        if (_0x224445 === _0x21e4cd(0x39d))
            return _0x3ec5de(_0x21e4cd(0x460), _0x21e4cd(0x378), 3.5) + [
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
            ][_0x21e4cd(0x28f)](([_0xeac646, _0x34bb33]) => _0x444e0b(_0xeac646, _0x34bb33, 0x9, 'fl', 0x8))['join']('');
        const _0x4fe4c6 = _0x21e4cd(0x2f5);
        const _0x221051 = _0x3ec5de(_0x21e4cd(0x274), _0x21e4cd(0x3e3), 0x4) + _0x3ec5de(_0x21e4cd(0x1ba), _0x21e4cd(0x1a4), 0x2);
        if (_0x224445 === _0x21e4cd(0x42b))
            return _0x4fe4c6 + _0x221051;
        const _0x29cfdc = [
            [
                0x16,
                0x38
            ],
            [
                0x24,
                0x2a
            ],
            [
                0x34,
                0x1a
            ],
            [
                0x46,
                0x24
            ],
            [
                0x58,
                0x34
            ],
            [
                0x10,
                0x3e
            ],
            [
                0x5e,
                0x3e
            ],
            [
                0x28,
                0x1e
            ],
            [
                0x40,
                0x16
            ],
            [
                0x26,
                0x42
            ],
            [
                0x48,
                0x3e
            ],
            [
                0x34,
                0x30
            ]
        ];
        const _0x5657e5 = [
            [
                0x1c,
                0x38,
                0x13
            ],
            [
                0x52,
                0x36,
                0x13
            ],
            [
                0x36,
                0x20,
                0x18
            ],
            [
                0x38,
                0x3a,
                0x15
            ],
            [
                0x24,
                0x24,
                0x11
            ],
            [
                0x4c,
                0x22,
                0x11
            ]
        ];
        const _0x57d095 = (_0xb8b1db, _0x47e616, _0x1edb2c) => _0x5657e5['map'](([_0x568419, _0x27d61d, _0xd1c688], _0x59a2b0) => Array['from']({ 'length': _0xb8b1db }, (_0x5c2610, _0x30d878) => {
            const _0x51998a = _0x21e4cd;
            const _0x26a442 = _0xd1c688 * Math[_0x51998a(0x2ef)]((_0x30d878 + 0.5) / _0xb8b1db), _0x43d52d = _0x30d878 * 2.39996 + _0x59a2b0;
            return _0x1c692e(+(_0x568419 + _0x26a442 * Math['cos'](_0x43d52d))[_0x51998a(0x3fc)](0x1), +(_0x27d61d + _0x26a442 * Math[_0x51998a(0x1e3)](_0x43d52d) * 0.85)['toFixed'](0x1), _0x1edb2c[(_0x30d878 + _0x59a2b0) % _0x1edb2c[_0x51998a(0x338)]], _0x51998a(0x294), _0x47e616);
        })['join'](''))['join']('');
        const _0x3239d3 = _0xff1abb => _0x5657e5['map'](_0x50c1a3 => '<circle\x20cx=\x22'[_0x21e4cd(0x1ec)](_0x50c1a3[0x0], _0x21e4cd(0x182))[_0x21e4cd(0x1ec)](_0x50c1a3[0x1], _0x21e4cd(0x3b4))[_0x21e4cd(0x1ec)](_0x50c1a3[0x2] * 0.8, _0x21e4cd(0x272)))['join']('') + _0x5657e5[_0x21e4cd(0x28f)](_0x80588a => _0x444e0b(_0x80588a[0x0], _0x80588a[0x1], _0x80588a[0x2], 'fl', _0xff1abb))['join']('');
        if (_0x224445 === _0x21e4cd(0x17c))
            return _0x4fe4c6 + '<g\x20transform=\x22translate(54\x2072)\x20scale(0.65)\x20translate(-54\x20-72)\x22>'[_0x21e4cd(0x1ec)](_0x221051)[_0x21e4cd(0x1ec)](_0x3239d3(0xe), _0x21e4cd(0x199));
        if (_0x224445 === 'tall')
            return _0x4fe4c6 + _0x221051 + _0x3239d3(0x12);
        if (_0x224445 === _0x21e4cd(0x2d2))
            return _0x4fe4c6 + _0x221051 + _0x29cfdc['map'](([_0x55b518, _0x3e4411]) => [
                [
                    -0x4,
                    0x1
                ],
                [
                    0x1,
                    -0x4
                ],
                [
                    0x4,
                    0x2
                ]
            ][_0x21e4cd(0x28f)](([_0x5b54e0, _0x349ec9]) => _0x4d1c38(_0x55b518 + _0x5b54e0, _0x3e4411 + _0x349ec9, 2.2, 2.8, _0x21e4cd(0x1af)))['join'](''))['join']('');
        if (_0x224445 === _0x21e4cd(0x103))
            return _0x4fe4c6 + _0x221051 + _0x29cfdc[_0x21e4cd(0x28f)](([_0x38d217, _0xe6023a]) => [
                [
                    -0x5,
                    0x2
                ],
                [
                    0x1,
                    -0x5
                ],
                [
                    0x6,
                    0x1
                ],
                [
                    0x0,
                    0x3
                ]
            ][_0x21e4cd(0x28f)](([_0x119439, _0xd3301d]) => _0x4d1c38(_0x38d217 + _0x119439, _0xe6023a + _0xd3301d, 3.6, 4.4, '#f2649a') + _0x4d1c38(_0x38d217 + _0x119439 - 0x1, _0xe6023a + _0xd3301d - 0x1, 0x1, 1.8, '#ffc1d8') + _0x4d1c38(_0x38d217 + _0x119439, _0xe6023a + _0xd3301d + 3.6, 2.4, 1.4, _0x21e4cd(0x207)))[_0x21e4cd(0x30e)](''))['join']('');
        if (_0x224445 === _0x21e4cd(0x23c))
            return _0x4fe4c6 + _0x221051 + _0x29cfdc[_0x21e4cd(0x28f)](([_0x4a93e3, _0x4f6c77]) => _0x1c692e(_0x4a93e3 - 0x4, _0x4f6c77, _0x21e4cd(0x190), '#c93b6e', 4.2) + _0x1c692e(_0x4a93e3 + 0x5, _0x4f6c77 - 0x3, _0x21e4cd(0x24c), _0x21e4cd(0x294), 3.6) + _0x1c692e(_0x4a93e3 + 0x1, _0x4f6c77 + 0x5, _0x21e4cd(0xa3), _0x21e4cd(0x294), 3.2))[_0x21e4cd(0x30e)]('');
        if (_0x224445 === _0x21e4cd(0x337))
            return _0x4fe4c6 + _0x221051 + _0x57d095(0x5, 2.8, [
                _0x21e4cd(0x320),
                _0x21e4cd(0x221)
            ]) + [
                [
                    0x1a,
                    0x6c
                ],
                [
                    0x46,
                    0x6e
                ],
                [
                    0x54,
                    0x6b
                ]
            ][_0x21e4cd(0x28f)](_0x49061c => _0x4d1c38(_0x49061c[0x0], _0x49061c[0x1], 0x3, 1.6, _0x21e4cd(0x221)))[_0x21e4cd(0x30e)]('');
        if (_0x224445 === _0x21e4cd(0x26b))
            return _0x4fe4c6 + _0x221051 + _0x29cfdc[_0x21e4cd(0x28f)](([_0x34bf1a, _0x270c8f]) => _0x1c692e(_0x34bf1a, _0x270c8f, _0x21e4cd(0x450), _0x21e4cd(0x2f7), 2.8))['join']('') + [
                [
                    0x1e,
                    0x6d
                ],
                [
                    0x2c,
                    0x6f
                ],
                [
                    0x48,
                    0x6e
                ]
            ][_0x21e4cd(0x28f)](_0x58e5cb => _0x4d1c38(_0x58e5cb[0x0], _0x58e5cb[0x1], 0x3, 1.6, _0x21e4cd(0x242)))[_0x21e4cd(0x30e)]('');
        const _0x42a61e = [
            [
                0xe,
                0x3c
            ],
            [
                0x18,
                0x44
            ],
            [
                0x56,
                0x42
            ],
            [
                0x60,
                0x3a
            ]
        ]['map'](([_0x35d174, _0x3d4c4b]) => _0x3ec5de('M'['concat'](_0x35d174, '\x20')['concat'](_0x3d4c4b - 0xa, _0x21e4cd(0x2b1)), _0x21e4cd(0x9a), 0x1) + [
            0x0,
            0x9,
            0x12,
            0x1b
        ][_0x21e4cd(0x28f)]((_0x5ce064, _0x477953) => _0x1c692e(_0x35d174 + (_0x477953 % 0x2 ? 0x2 : -0x1), _0x3d4c4b + _0x5ce064, _0x477953 % 0x2 ? _0x21e4cd(0x190) : '#ff8fb8', '#c93b6e', 0x3 - _0x477953 * 0.3))[_0x21e4cd(0x30e)](''))[_0x21e4cd(0x30e)]('');
        const _0x357c1b = [
            [
                0x12,
                0x62
            ],
            [
                0x22,
                0x5a
            ],
            [
                0x4c,
                0x60
            ],
            [
                0x5c,
                0x58
            ],
            [
                0x18,
                0x6f
            ],
            [
                0x26,
                0x6d
            ],
            [
                0x46,
                0x6f
            ],
            [
                0x54,
                0x6c
            ],
            [
                0x3a,
                0x70
            ]
        ][_0x21e4cd(0x28f)](([_0x251833, _0x27ef16], _0x1e530b) => _0x4d1c38(_0x251833, _0x27ef16, 3.2, 1.8, _0x1e530b % 0x2 ? _0x21e4cd(0x22c) : '#ffc1d8', _0x1e530b * 0x28))[_0x21e4cd(0x30e)]('');
        return _0x4fe4c6 + _0x221051 + _0x5657e5[_0x21e4cd(0x28f)](_0x3bb3d8 => _0x21e4cd(0x201)[_0x21e4cd(0x1ec)](_0x3bb3d8[0x0], '\x22\x20cy=\x22')['concat'](_0x3bb3d8[0x1], '\x22\x20r=\x22')['concat'](_0x3bb3d8[0x2], _0x21e4cd(0x46f)))[_0x21e4cd(0x30e)]('') + _0x57d095(0xc, 0x4, [
            '#ffd6e5',
            '#ffb3cf',
            '#fff4f8',
            _0x21e4cd(0x1fe)
        ]) + _0x42a61e + _0x357c1b;
    }
    function _0x69cbb6(_0x2ecd55, _0x400cc9) {
        const _0x3af2c1 = _0x1b2a41;
        const _0x10d8c3 = (_0x5cc36e, _0x3fe745) => _0x2ecd55 === _0x3af2c1(0x22b) ? _0x4d1c38(_0x5cc36e, _0x3fe745, 0x9, 0x13, _0x3af2c1(0x351)) + [
            -0x9,
            -0x3,
            0x3,
            0x9
        ][_0x3af2c1(0x28f)](_0x3cac0f => _0x3ec5de('M'[_0x3af2c1(0x1ec)](_0x5cc36e - 0x6, '\x20')[_0x3af2c1(0x1ec)](_0x3fe745 + _0x3cac0f, 'H')[_0x3af2c1(0x1ec)](_0x5cc36e + 0x6), _0x3af2c1(0x360), 0x2))[_0x3af2c1(0x30e)]('') + _0x3af2c1(0x111)[_0x3af2c1(0x1ec)](_0x5cc36e, '\x20')[_0x3af2c1(0x1ec)](_0x3fe745 + 0x16, _0x3af2c1(0x1d1)) : _0x2ecd55 === _0x3af2c1(0x1e6) ? _0x44ecb2(_0x5cc36e, _0x3fe745, 0xc) : _0x2ecd55 === 'banana' ? [
            0x0,
            0x1
        ][_0x3af2c1(0x28f)](_0x4eb36b => _0x625a5b(_0x5cc36e, _0x3fe745 - 0x8 + _0x4eb36b * 0x9, 0x1e, '#ffd414', _0x3af2c1(0x19c)))[_0x3af2c1(0x30e)]('') : _0x2ecd55 === _0x3af2c1(0xc3) ? [
            [
                -0xa,
                0xa
            ],
            [
                -0x3,
                0xc
            ],
            [
                0x4,
                0xb
            ],
            [
                0xb,
                0xa
            ],
            [
                -0x7,
                0x4
            ],
            [
                0x0,
                0x5
            ],
            [
                0x8,
                0x4
            ],
            [
                -0x3,
                -0x2
            ],
            [
                0x4,
                -0x2
            ],
            [
                0x1,
                -0x8
            ]
        ][_0x3af2c1(0x28f)](_0x31d6e2 => _0x112741(_0x5cc36e + _0x31d6e2[0x0], _0x3fe745 + _0x31d6e2[0x1] + 0x4, _0x3af2c1(0x46b), 0x5))['join']('') : _0x2ecd55 === 'sakura' ? [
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
        ][_0x3af2c1(0x28f)](_0x4879cb => _0x1c692e(_0x5cc36e + _0x4879cb[0x0], _0x3fe745 + _0x4879cb[0x1], '#ffc1d8', _0x3af2c1(0x318), 0x6))[_0x3af2c1(0x30e)]('') : _0x2ecd55 === _0x3af2c1(0x3da) ? _0x3fe59b(_0x5cc36e, _0x3fe745, 0xd) : _0x2ecd55 === 'tomato' ? _0x59b494(_0x5cc36e, _0x3fe745, 0xd) : _0x2ecd55 === 'rice' ? [
            -0xd,
            -0x7,
            0x7,
            0xd
        ]['map'](_0x31f275 => _0x3ec5de('M'[_0x3af2c1(0x1ec)](_0x5cc36e, _0x3af2c1(0x36e))[_0x3af2c1(0x1ec)](_0x5cc36e + _0x31f275 * 0.3, '\x20')[_0x3af2c1(0x1ec)](_0x3fe745 - 0x12, '\x20')[_0x3af2c1(0x1ec)](_0x5cc36e + _0x31f275, '\x20')['concat'](_0x3fe745 - 0x2), _0x3af2c1(0x266), 1.6) + [
            0x0,
            0x1,
            0x2,
            0x3,
            0x4
        ][_0x3af2c1(0x28f)](_0x5d8f98 => _0x4d1c38(_0x5cc36e + _0x31f275 + (_0x5d8f98 % 0x2 ? 0x2 : -0x2), _0x3fe745 - 0x4 + _0x5d8f98 * 0x4, 2.2, 0x4, _0x3af2c1(0x494), _0x5d8f98 % 0x2 ? -0x12 : 0x12))[_0x3af2c1(0x30e)](''))[_0x3af2c1(0x30e)]('') : _0x2275b3(_0x5cc36e, _0x3fe745, 0.65);
        let _0x51b92d = _0x400cc9 === _0x3af2c1(0x407) ? _0x10d8c3(0x20, 0x4c) + _0x10d8c3(0x4c, 0x4c) + _0x10d8c3(0x36, 0x40) : _0x10d8c3(0x36, 0x48);
        _0x51b92d += _0x3af2c1(0x147);
        if (_0x400cc9 === 'harvest')
            _0x51b92d += [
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
            ]['map'](_0x3aece5 => _0x3af2c1(0x220)[_0x3af2c1(0x1ec)](_0x3aece5[0x0], '\x20')[_0x3af2c1(0x1ec)](_0x3aece5[0x1] - 0x7, _0x3af2c1(0x13b)))['join']('');
        return _0x51b92d;
    }
    function _0x5791ce(_0x1c1ee9, _0x2bc12b) {
        const _0x397e5b = _0x1b2a41;
        if (_0x2bc12b === _0x397e5b(0x407) || _0x2bc12b === _0x397e5b(0x38c))
            return _0x69cbb6(_0x1c1ee9, _0x2bc12b);
        const _0x3faac1 = {
            'rice': _0x397e5b(0x42a),
            'tomato': '#e8cf8a',
            'apple': _0x397e5b(0x491),
            'corn': _0x397e5b(0x11d),
            'strawberry': _0x397e5b(0x473),
            'banana': _0x397e5b(0x2bd),
            'coffee': _0x397e5b(0x131),
            'sakura': _0x397e5b(0x235)
        }[_0x1c1ee9] || '#3f2a18';
        if (_0x2bc12b === _0x397e5b(0x2fc))
            return _0x3e7f55() + _0x4d1c38(0x36, 0x64, 0x8, 0x6, _0x3faac1) + _0x4d1c38(0x33, 0x62, 2.5, 0x2, '#f3e2b8');
        if (_0x2bc12b === _0x397e5b(0x39b))
            return _0x3e7f55() + _0x4d1c38(0x36, 0x65, 0x9, 0x6, _0x3faac1) + _0x3ec5de(_0x397e5b(0x22a), _0x397e5b(0x465), 0x4);
        if (_0x2bc12b === _0x397e5b(0x316) && _0x1c1ee9 === 'rice')
            return _0x3e7f55() + [
                'M54\x20107Q50\x2094\x2043\x2088',
                _0x397e5b(0x3ad),
                _0x397e5b(0x9f)
            ][_0x397e5b(0x28f)](_0x2383bd => _0x3ec5de(_0x2383bd, _0x397e5b(0x2c0), 0x3))[_0x397e5b(0x30e)]('');
        if (_0x2bc12b === _0x397e5b(0x316))
            return _0x3e7f55() + _0x3ec5de(_0x397e5b(0x2a6), _0x397e5b(0x1bc), 4.5) + _0x949f12(0x36, 0x5b, -0.65, _0x397e5b(0x45a), 0xa) + _0x949f12(0x36, 0x5b, 0.65, '#6cc04a', -0xa);
        if (_0x2bc12b === _0x397e5b(0xb3)) {
            const _0x43a591 = _0x1c1ee9 === _0x397e5b(0x3da) ? _0x397e5b(0x151) : _0x1c1ee9 === _0x397e5b(0x282) ? [
                0x28,
                0x30,
                0x38,
                0x40
            ][_0x397e5b(0x28f)](_0x510d42 => _0x3ec5de('M'['concat'](_0x510d42, _0x397e5b(0x37d)), _0x397e5b(0x484), 0x4))[_0x397e5b(0x30e)]('') : _0x3ec5de(_0x397e5b(0x32f), _0x397e5b(0x154), 4.5) + '<circle\x20cx=\x2277\x22\x20cy=\x22105\x22\x20r=\x226\x22\x20fill=\x22#4a3520\x22/>';
            return _0x3e7f55() + _0x43a591 + _0x949f12(0x24, 0x6b, 0.6, _0x397e5b(0x47d)) + _0x949f12(0x50, 0x6c, -0.5, _0x397e5b(0x2f9));
        }
        const _0x5d3017 = {
            'rice': _0x400a66,
            'tomato': _0x197254,
            'apple': _0x39a939,
            'corn': _0x99570c,
            'strawberry': _0x2f80db,
            'banana': _0x392b74,
            'coffee': _0x3c3be9,
            'sakura': _0x1e22eb
        }[_0x1c1ee9] || _0x4f94bf;
        return _0x3e7f55() + _0x5d3017(_0x2bc12b);
    }
    function _0x1e36b9(_0x550bbe, _0x37459b, _0x3d8314) {
        const _0x580e17 = _0x1b2a41;
        return _0x580e17(0x132)[_0x580e17(0x1ec)](_0x550bbe, _0x580e17(0x11b))[_0x580e17(0x1ec)](_0x37459b, '\x22/><circle\x20cy=\x22-19\x22\x20r=\x223.5\x22\x20fill=\x22#f1c29b\x22/><path\x20d=\x22M-7-20L0-26L7-20Z\x22\x20fill=\x22#e8cf86\x22\x20stroke=\x22#a8873c\x22\x20stroke-width=\x220.6\x22/>')[_0x580e17(0x1ec)](_0x3d8314, '</g>');
    }
    const _0x13d97d = (_0x5abd97, _0x5b5cf9) => '<g\x20transform=\x22translate('['concat'](_0x5abd97 * 0x2, _0x1b2a41(0x134))['concat'](_0x5b5cf9, '</g>');
    function _0x404b88(_0x26891f, _0x19a124) {
        const _0x5bd137 = _0x1b2a41;
        const _0x41c8ff = _0x26891f || '';
        const _0x54961e = 0x80;
        const _0x364f35 = _0x3fa933 => '<path\x20d=\x22'[_0x5bd137(0x1ec)](_0x3fa933, _0x5bd137(0x296));
        if (_0x41c8ff[_0x5bd137(0xd2)](_0x5bd137(0x100))) {
            return _0x13d97d(0x87, _0x1e36b9(_0x54961e, '#4a78c2', _0x5bd137(0x1f9)[_0x5bd137(0x1ec)](_0x364f35(_0x5bd137(0x36f)), '<path\x20d=\x22M5-17L15-2\x22\x20stroke=\x22#7a4a2b\x22\x20stroke-width=\x221.8\x22/><path\x20d=\x22M15-2l-5\x202\x201-4Z\x22\x20fill=\x22#6c757d\x22/></g>')) + [
                0x0,
                0x1,
                0x2
            ][_0x5bd137(0x28f)](_0x3bb59b => _0x5bd137(0x1ac)[_0x5bd137(0x1ec)](_0x3bb59b * 0.3, 's\x22\x20cx=\x22')[_0x5bd137(0x1ec)](_0x54961e + 0xc + _0x3bb59b * 0x3, _0x5bd137(0x40c)))[_0x5bd137(0x30e)](''));
        }
        if (_0x41c8ff[_0x5bd137(0xd2)](_0x5bd137(0x1b9))) {
            const _0x36ba67 = _0x54961e > 0x3c ? _0x54961e - 0x24 : _0x54961e + 0x24;
            return _0x13d97d(0x75, _0x1e36b9(_0x54961e, _0x5bd137(0xa8), ''[_0x5bd137(0x1ec)](_0x364f35('M2-13L8-12'), _0x5bd137(0xab))) + [
                0x0,
                0x1,
                0x2
            ][_0x5bd137(0x28f)](_0xf71f80 => '<circle\x20class=\x22farm-drop\x22\x20style=\x22animation-delay:-'['concat'](_0xf71f80 * 0.25, _0x5bd137(0x2da))[_0x5bd137(0x1ec)](_0x54961e + 0x14 + _0xf71f80 * 0x2, _0x5bd137(0x182))['concat'](0x20 + _0xf71f80, _0x5bd137(0x2c2)))['join']('') + _0x1e36b9(_0x36ba67, '#d9730d', ''[_0x5bd137(0x1ec)](_0x364f35(_0x5bd137(0x411)), _0x5bd137(0x123))) + [
                0x0,
                0x1,
                0x2,
                0x3
            ][_0x5bd137(0x28f)](_0x133d33 => _0x5bd137(0xc1)['concat'](_0x133d33 * 0.2, 's\x22\x20cx=\x22')[_0x5bd137(0x1ec)](_0x36ba67 + 0x9 + _0x133d33 * 0x2, _0x5bd137(0x182))['concat'](0x1f + _0x133d33 % 0x2 * 0x2, _0x5bd137(0x441)))[_0x5bd137(0x30e)](''));
        }
        if (_0x41c8ff[_0x5bd137(0xd2)]('quality\x20control')) {
            const _0x1b9867 = _0x5a2813 => '<path\x20d=\x22M'[_0x5bd137(0x1ec)](_0x5a2813, _0x5bd137(0x171));
            return _0x13d97d(0x71, _0x5bd137(0x25f) + _0x1b9867(0x60) + _0x1b9867(0x68) + _0x1e36b9(0x52, _0x5bd137(0x97), _0x5bd137(0x1f9)['concat'](_0x364f35(_0x5bd137(0x411)), _0x5bd137(0x363))));
        }
        if (_0x41c8ff[_0x5bd137(0xd2)]('pending')) {
            return _0x13d97d(_0x54961e, _0x1e36b9(_0x54961e, _0x5bd137(0x410), '')) + _0x5bd137(0x23f)['concat'](_0x54961e - 0x11, _0x5bd137(0x342));
        }
        return '';
    }
    function _0x263fe5(_0x4cbd4d, _0x1c2cad) {
        const _0x24e15e = _0x1b2a41;
        const _0x381e7d = _0x1c2cad === 'harvest';
        const _0x44b98a = (_0x4d7c4f, _0x2b681f, _0x1c70e7) => '<g\x20class=\x22farm-cheer\x22\x20style=\x22animation-delay:-'['concat'](_0x1c70e7, _0x24e15e(0x248))['concat'](_0x1e36b9(_0x4d7c4f, _0x2b681f, _0x24e15e(0x25e)), '</g>');
        const _0x28740e = _0x540322 => _0x24e15e(0x132)[_0x24e15e(0x1ec)](_0x540322, _0x24e15e(0x27e))[_0x24e15e(0x1ec)](_0x69cbb6(_0x4cbd4d, _0x381e7d ? 'harvest' : _0x24e15e(0x38c)), _0x24e15e(0x199));
        const _0x43ec2a = _0x381e7d ? _0x28740e(0x69) + _0x28740e(0x75) + _0x28740e(0x81) : _0x28740e(0x75);
        const _0x18b3dd = _0x24e15e(0x31a)[_0x24e15e(0x1ec)](_0x43ec2a, _0x24e15e(0x215));
        return _0x18b3dd + _0x44b98a(0x8f, _0x24e15e(0x97), 0x0) + (_0x381e7d ? _0x44b98a(0x4a, _0x24e15e(0x1e2), 0.3) : '');
    }
    function _0xe03867(_0x23a6a4, _0x4b96f9, _0x2cdf9b, _0x5f263d, _0xee17f0) {
        const _0x20d814 = _0x1b2a41;
        const _0xd16a77 = parseInt(_0x284af3(new Date())[_0x20d814(0x98)], 0xa);
        const _0xa59f7d = _0xd16a77 >= 0x12 || _0xd16a77 < 0x6, _0x57e3a4 = _0xd16a77 >= 0x10 && _0xd16a77 < 0x12;
        const _0x1c820f = _0xa59f7d ? _0x20d814(0x26c) : _0x57e3a4 ? _0x20d814(0x2c7) : _0x20d814(0x492);
        const _0x3528c2 = _0xa59f7d ? _0x20d814(0x129)[_0x20d814(0x1ec)](_0x1c820f, '\x22/>') + [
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
        ][_0x20d814(0x28f)]((_0xdb675f, _0x3591f6) => _0x20d814(0x495)[_0x20d814(0x1ec)](_0x3591f6 * 0.3, 's\x22\x20cx=\x22')['concat'](_0xdb675f[0x0], _0x20d814(0x182))[_0x20d814(0x1ec)](_0xdb675f[0x1], _0x20d814(0x37a)))[_0x20d814(0x30e)]('') : _0x20d814(0x10e)['concat'](_0x57e3a4 ? _0x20d814(0x389) : '#ffd43b', _0x20d814(0x156));
        const _0x845b6 = _0x4b96f9 === _0x20d814(0x407) || _0x4b96f9 === _0x20d814(0x38c);
        const _0x59f727 = _0x214110[_0x20d814(0x181)] === _0x20d814(0x14f);
        const _0x36d481 = _0x845b6 ? [
            0x12,
            0x34,
            0x56
        ] : [
            0xe,
            0x28,
            0x42,
            0x5c
        ];
        const _0x3f292b = () => _0x4b96f9 || 'seed';
        const _0x338bf6 = _0x36d481[_0x20d814(0x28f)]((_0x27d581, _0x45b269) => {
            const _0x31f742 = _0x20d814;
            const _0x11eed4 = _0x3f292b(_0x45b269);
            if (!_0x11eed4)
                return _0x31f742(0x2c5)[_0x31f742(0x1ec)](_0x27d581, _0x31f742(0x291));
            const _0x1fb782 = [
                _0x31f742(0x2fc),
                _0x31f742(0x39b)
            ]['includes'](_0x11eed4) ? 1.6 : [
                _0x31f742(0x337),
                _0x31f742(0x26b),
                _0x31f742(0x42b),
                _0x31f742(0xb3)
            ][_0x31f742(0xd2)](_0x11eed4) ? 1.2 : _0x23a6a4 === _0x31f742(0x282) && !_0x845b6 ? 1.05 : 0x1;
            const _0x13b732 = 0.75 * (_0x845b6 ? 0.6 : 0.45) * _0x1fb782 * (_0x45b269 % 0x2 ? 0.93 : 0x1);
            const _0x38f859 = _0x11eed4 !== _0x31f742(0x2fc) && _0x30bd5f[_0x31f742(0xd2)](_0x11eed4) ? 'farm-sway' : '';
            const _0x3fd388 = _0x59f727 && ![
                _0x31f742(0x2fc),
                _0x31f742(0x39b),
                _0x31f742(0xb3)
            ][_0x31f742(0xd2)](_0x11eed4) && !_0x845b6;
            return _0x31f742(0x3c9)['concat'](_0x27d581, '\x22\x20style=\x22transform-origin:')[_0x31f742(0x1ec)](_0x27d581, _0x31f742(0xd4))[_0x31f742(0x1ec)](_0x27d581, _0x31f742(0x432))[_0x31f742(0x1ec)](_0x13b732, ')\x20translate(-54\x20-108)\x22><g\x20class=\x22')[_0x31f742(0x1ec)](_0x3fd388 ? 'farm-wind' : '', '\x22\x20style=\x22animation-delay:')['concat'](_0x45b269 * 0.25, _0x31f742(0x197))['concat'](_0x38f859, _0x31f742(0xd0))['concat'](_0x45b269 * 0.6, 's\x22>')['concat'](_0x5791ce(_0x23a6a4, _0x11eed4), _0x31f742(0x32b));
        })['join']('');
        const _0x4a2600 = [
            0x4,
            0x18,
            0x2d,
            0x42,
            0x58,
            0x6e,
            0x83,
            0x96
        ]['map'](_0x14584b => _0x20d814(0x399)[_0x20d814(0x1ec)](_0x14584b, _0x20d814(0x472)))[_0x20d814(0x30e)]('');
        let _0x72fdc6 = '';
        if ([
                _0x20d814(0x337),
                'wither',
                _0x20d814(0x42b),
                _0x20d814(0xb3)
            ][_0x20d814(0xd2)](_0x4b96f9)) {
            _0x72fdc6 = [
                0x20,
                0x58,
                0x82
            ][_0x20d814(0x28f)]((_0x41feaf, _0x914360) => _0x20d814(0x23b)[_0x20d814(0x1ec)](_0x914360 * 1.1, _0x20d814(0x2da))[_0x20d814(0x1ec)](_0x41feaf, _0x20d814(0x43b)))[_0x20d814(0x30e)]('');
        }
        if (_0x4b96f9 === 'ripe' || _0x4b96f9 === _0x20d814(0x407)) {
            _0x72fdc6 += [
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
            ]['map']((_0x51b421, _0x246874) => _0x20d814(0x323)[_0x20d814(0x1ec)](_0x246874 * 0.4, 's\x22\x20d=\x22M')[_0x20d814(0x1ec)](_0x51b421[0x0], '\x20')['concat'](_0x51b421[0x1] - 0x3, _0x20d814(0x2f8)))[_0x20d814(0x30e)]('');
        }
        if (_0x59f727 && !_0xa59f7d) {
            _0x72fdc6 += [
                [
                    0x0,
                    0x9
                ],
                [
                    -0x9,
                    0xd
                ]
            ][_0x20d814(0x28f)]((_0x242642, _0x1486b5) => '<g\x20class=\x22farm-bird\x22\x20style=\x22animation-delay:'['concat'](_0x1486b5 * 0.3, 's\x22><path\x20class=\x22farm-flap\x22\x20d=\x22M')[_0x20d814(0x1ec)](_0x242642[0x0] - 0x4, '\x20')[_0x20d814(0x1ec)](_0x242642[0x1] - 0x2, _0x20d814(0x225)))['join']('');
        }
        const _0x1ed1f3 = _0xee17f0 || '';
        const _0x183008 = !_0x59f727 ? '' : _0x1ed1f3[_0x20d814(0xd2)]('scheduled') || _0x1ed1f3[_0x20d814(0xd2)]('in\x20progress') ? _0x20d814(0x417) : _0x1ed1f3[_0x20d814(0xd2)](_0x20d814(0x2a5)) ? _0x20d814(0x38b) : '';
        return '<svg\x20viewBox=\x220\x200\x20154\x2046\x22\x20width=\x22100%\x22\x20style=\x22display:block\x22>'[_0x20d814(0x1ec)](_0x3d28c8(), _0x20d814(0xf6))[_0x20d814(0x1ec)](_0x1c820f, '\x22/>')[_0x20d814(0x1ec)](_0x3528c2, _0x20d814(0x3eb))['concat'](_0x338bf6)[_0x20d814(0x1ec)](_0x4a2600)[_0x20d814(0x1ec)](_0x72fdc6, _0x20d814(0x120))[_0x20d814(0x1ec)](_0x183008, '\x22>')['concat'](_0x845b6 ? _0x263fe5(_0x23a6a4, _0x4b96f9) : _0x404b88(_0xee17f0, _0x2cdf9b), _0x20d814(0x2bc));
    }
    const _0x318c53 = {
        'seed': _0x1b2a41(0x173),
        'crack': _0x1b2a41(0x12e),
        'sprout': 'Nảy\x20mầm',
        'seedling': _0x1b2a41(0x3ae),
        'young': 'Ra\x20thêm\x20lá',
        'tall': _0x1b2a41(0x12d),
        'budbig': _0x1b2a41(0xd5),
        'grow': 'Đang\x20lớn',
        'bud': _0x1b2a41(0x428),
        'bloom': _0x1b2a41(0x14d),
        'ripe': _0x1b2a41(0x1f5),
        'wilt': _0x1b2a41(0x3d0),
        'wither': _0x1b2a41(0x402),
        'dead': _0x1b2a41(0x30b),
        'gone': _0x1b2a41(0x161),
        'harvest': _0x1b2a41(0x32c),
        'harvestLate': 'Thu\x20hoạch\x20hơi\x20trễ'
    };
    const _0x2bb62c = [
        0xe,
        0x28,
        0x42,
        0x5c
    ];
    let _0x473345 = null, _0x383aa4 = {
            'issue': '',
            'crop': 'sunflower',
            'stage': null,
            'nextBug': 0x0,
            'busy': 0x0
        };
    function _0x3c95f8(_0x1f7954) {
        const _0x2d480a = _0x1b2a41;
        const _0x32013e = new Date()[_0x2d480a(0x31b)]();
        let _0x5da049 = {
            'date': _0x32013e,
            'water': 0x0,
            'bug': 0x0
        };
        try {
            const _0xe053ac = JSON[_0x2d480a(0x127)](localStorage[_0x2d480a(0x15d)]('mr_farm_fun'));
            if (_0xe053ac && _0xe053ac['date'] === _0x32013e)
                _0x5da049 = _0xe053ac;
        } catch (_0x32cbd4) {
        }
        if (_0x1f7954) {
            _0x5da049[_0x1f7954]++;
            try {
                localStorage[_0x2d480a(0xb9)](_0x2d480a(0xf1), JSON[_0x2d480a(0x2a4)](_0x5da049));
            } catch (_0x5f1767) {
            }
        }
        return _0x5da049;
    }
    function _0x13c31b(_0x5e3e29, _0x33c539) {
        const _0x3af19d = _0x1b2a41;
        if (!_0x473345)
            return null;
        const _0x2e3d2e = document[_0x3af19d(0x3ac)]('http://www.w3.org/2000/svg', 'g');
        _0x2e3d2e['innerHTML'] = _0x5e3e29;
        _0x473345['querySelector'](_0x3af19d(0x263))[_0x3af19d(0x209)](_0x2e3d2e);
        if (_0x33c539)
            setTimeout(() => _0x2e3d2e['remove'](), _0x33c539);
        return _0x2e3d2e;
    }
    const _0x10a585 = (_0x2baf87, _0x32862b, _0x4851c0) => _0x1b2a41(0x310)[_0x1b2a41(0x1ec)](_0x4851c0, _0x1b2a41(0x374))[_0x1b2a41(0x1ec)](_0x2baf87, '\x20')[_0x1b2a41(0x1ec)](_0x32862b, _0x1b2a41(0x18a));
    const _0x1f07e1 = (_0x29e084, _0x527905, _0x33c374) => _0x1b2a41(0x382)[_0x1b2a41(0x1ec)](_0x29e084, _0x1b2a41(0x424))['concat'](_0x527905, '\x22\x20font-size=\x227\x22\x20font-weight=\x22800\x22\x20fill=\x22#5c3b1e\x22\x20text-anchor=\x22middle\x22>')[_0x1b2a41(0x1ec)](_0x33c374, _0x1b2a41(0x20b));
    function _0x4608cb(_0x365c19) {
        const _0x3b029c = _0x1b2a41;
        if (Date[_0x3b029c(0x377)]() < _0x383aa4[_0x3b029c(0x44a)])
            return;
        _0x383aa4[_0x3b029c(0x44a)] = Date['now']() + 0xc80;
        let _0x5a73b6 = '';
        for (let _0x431eae = 0x0; _0x431eae < 0xe; _0x431eae++)
            _0x5a73b6 += '<ellipse\x20class=\x22farm-fx\x20fx-rain\x22\x20style=\x22animation-delay:'[_0x3b029c(0x1ec)](_0x431eae % 0x7 * 0.12, _0x3b029c(0x2da))[_0x3b029c(0x1ec)](-0xe + _0x431eae * 2.2, _0x3b029c(0x118));
        _0x13c31b('<g\x20class=\x22farm-fx\x20fx-cloud\x22><g\x20fill=\x22#8fa9c4\x22><ellipse\x20cx=\x220\x22\x20cy=\x229\x22\x20rx=\x2215\x22\x20ry=\x224.5\x22/><ellipse\x20cx=\x22-5\x22\x20cy=\x226\x22\x20rx=\x227\x22\x20ry=\x224.5\x22/><ellipse\x20cx=\x225\x22\x20cy=\x226.5\x22\x20rx=\x226\x22\x20ry=\x224\x22/></g>'[_0x3b029c(0x1ec)](_0x5a73b6, _0x3b029c(0x199)), 0xbb8);
        setTimeout(() => {
            const _0x376cd3 = _0x3b029c;
            _0x365c19['querySelectorAll'](_0x376cd3(0x265))[_0x376cd3(0x397)](_0x4fa357 => _0x6d14bc(_0x4fa357, _0x376cd3(0x404)));
            _0x13c31b(_0x2bb62c[_0x376cd3(0x28f)]((_0x5efaa2, _0x57d131) => _0x10a585(_0x5efaa2, 0x14, _0x57d131 * 0.15))[_0x376cd3(0x30e)]('') + _0x1f07e1(0x4d, 0xe, _0x376cd3(0x2d0)[_0x376cd3(0x1ec)](_0x3c95f8(_0x376cd3(0x2b8))[_0x376cd3(0x2b8)])), 0x7d0);
        }, 0x7d0);
    }
    function _0x6d14bc(_0x4d2317, _0x300e85) {
        const _0x410807 = _0x1b2a41;
        _0x4d2317[_0x410807(0x453)][_0x410807(0x426)](_0x300e85);
        _0x4d2317[_0x410807(0x3df)]();
        _0x4d2317['classList']['add'](_0x300e85);
        setTimeout(() => _0x4d2317[_0x410807(0x453)][_0x410807(0x426)](_0x300e85), 0x384);
    }
    function _0x12a324(_0x354f2e) {
        const _0x1b602a = _0x1b2a41;
        _0x6d14bc(_0x354f2e, 'farm-shake');
        const _0x5b124e = Number(_0x354f2e[_0x1b602a(0x283)]['x']);
        const _0xea588f = [
            _0x1b602a(0x337),
            _0x1b602a(0x26b),
            _0x1b602a(0x42b),
            _0x1b602a(0xb3)
        ]['includes'](_0x383aa4[_0x1b602a(0x105)]);
        const _0x222b24 = _0xea588f ? '#a58b3a' : {
            'apple': _0x1b602a(0x3c6),
            'tomato': '#e03b30',
            'strawberry': _0x1b602a(0x3c6),
            'corn': _0x1b602a(0x351),
            'rice': '#f2b91d',
            'sunflower': '#ffc21a',
            'banana': _0x1b602a(0x46c),
            'coffee': _0x1b602a(0x36d),
            'sakura': _0x1b602a(0x26f)
        }[_0x383aa4[_0x1b602a(0x3e1)]] || '#5aad3a';
        const _0x3e282f = !_0xea588f && [
            _0x1b602a(0x3da),
            _0x1b602a(0x394),
            _0x1b602a(0x1e6),
            _0x1b602a(0xc3)
        ][_0x1b602a(0xd2)](_0x383aa4[_0x1b602a(0x3e1)]);
        _0x13c31b([
            -0x9,
            -0x2,
            0x5,
            0xa
        ][_0x1b602a(0x28f)]((_0x33fe16, _0x1c2fdd) => '<ellipse\x20class=\x22farm-fx\x20fx-drop\x22\x20style=\x22animation-delay:'[_0x1b602a(0x1ec)](_0x1c2fdd * 0.08, _0x1b602a(0x2da))[_0x1b602a(0x1ec)](_0x5b124e + _0x33fe16, _0x1b602a(0x182))[_0x1b602a(0x1ec)](0x12 + _0x1c2fdd % 0x2 * 0x6, _0x1b602a(0x313))[_0x1b602a(0x1ec)](_0x3e282f ? 2.4 : 1.4, _0x1b602a(0x2d5))[_0x1b602a(0x1ec)](_0x3e282f ? 2.4 : 2.6, _0x1b602a(0x2a9))[_0x1b602a(0x1ec)](_0x222b24, _0x1b602a(0x153)))['join'](''), 0x578);
    }
    function _0x235c57() {
        const _0x2545f5 = _0x1b2a41;
        const _0x347e22 = _0x2bb62c[Math[_0x2545f5(0x396)](Math[_0x2545f5(0x326)]() * _0x2bb62c[_0x2545f5(0x338)])];
        const _0xa77567 = _0x13c31b(_0x2545f5(0x238)[_0x2545f5(0x1ec)](_0x347e22, _0x2545f5(0xcf))[_0x2545f5(0x1ec)]([
            -0x4,
            -1.5,
            0x1,
            3.5
        ][_0x2545f5(0x28f)]((_0x2273f6, _0x537200) => _0x2545f5(0x201)['concat'](_0x2273f6, _0x2545f5(0x182))[_0x2545f5(0x1ec)](_0x537200 % 0x2 ? -0.8 : 0x0, _0x2545f5(0x416)))[_0x2545f5(0x30e)](''), _0x2545f5(0x1c2)), 0x0);
        if (!_0xa77567)
            return;
        _0xa77567[_0x2545f5(0x453)][_0x2545f5(0x493)](_0x2545f5(0x11a));
        _0xa77567['addEventListener'](_0x2545f5(0x9c), _0x3fde61 => {
            const _0xc89813 = _0x2545f5;
            _0x3fde61[_0xc89813(0x2cf)]();
            _0xa77567[_0xc89813(0x426)]();
            _0x13c31b(_0x1f07e1(_0x347e22, 0x1c, '🐛\x20+1\x20('['concat'](_0x3c95f8('bug')[_0xc89813(0x2a7)], ')')), 0x640);
        });
    }
    const _0x4b0f61 = {
        'dog': _0x1b2a41(0x459),
        'cat': _0x1b2a41(0x2b3),
        'pig': '🐷\x20Heo',
        'goat': _0x1b2a41(0x464),
        'rabbit': _0x1b2a41(0xb2),
        'mouse': _0x1b2a41(0x267),
        'chicken': '🐔\x20Gà',
        'duck': _0x1b2a41(0x1ae),
        'bird': _0x1b2a41(0x229),
        'roach': _0x1b2a41(0x327),
        'none': _0x1b2a41(0x405)
    };
    const _0x3a3454 = {
        'dog': 'Gâu!',
        'cat': 'Meo!',
        'pig': _0x1b2a41(0x13c),
        'goat': _0x1b2a41(0x2c4),
        'rabbit': _0x1b2a41(0x2f2),
        'mouse': _0x1b2a41(0x2d7),
        'chicken': _0x1b2a41(0x3ca),
        'duck': _0x1b2a41(0x2cc),
        'bird': 'Chíp!',
        'roach': _0x1b2a41(0x16f)
    };
    function _0x203804(_0x31922c) {
        const _0x58049c = _0x1b2a41;
        const [_0x164f71, _0x2c93cf] = {
            'dog': [
                _0x58049c(0xe5),
                '#8a5426'
            ],
            'cat': [
                _0x58049c(0x177),
                _0x58049c(0x383)
            ],
            'pig': [
                _0x58049c(0x12c),
                _0x58049c(0x110)
            ],
            'goat': [
                _0x58049c(0x3d3),
                '#8d8371'
            ],
            'rabbit': [
                _0x58049c(0x257),
                _0x58049c(0x2d3)
            ],
            'mouse': [
                _0x58049c(0x1d4),
                _0x58049c(0x109)
            ],
            'chicken': [
                _0x58049c(0x278),
                _0x58049c(0x1a6)
            ],
            'duck': [
                _0x58049c(0x2db),
                '#e8890c'
            ],
            'bird': [
                _0x58049c(0x214),
                _0x58049c(0x1a3)
            ],
            'roach': [
                '#8a4a20',
                _0x58049c(0xcb)
            ]
        }[_0x31922c] || [
            _0x58049c(0xe5),
            _0x58049c(0x39f)
        ];
        const _0x5e2baa = (_0x28b3db, _0x1d3452, _0x454a19 = _0x2c93cf) => _0x58049c(0x183)[_0x58049c(0x1ec)](_0x454a19, _0x58049c(0x373))[_0x58049c(0x1ec)](_0x1d3452, '\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22\x20d=\x22')[_0x58049c(0x1ec)](_0x28b3db, '\x22');
        const _0x5eef6d = (_0x1802a9, _0x291fe0) => _0x1802a9[_0x58049c(0x28f)]((_0xe44ff4, _0x2552b7) => _0x58049c(0x2e3)[_0x58049c(0x1ec)](_0x2552b7 % 0x2 * 0.35, 's\x22\x20')['concat'](_0x5e2baa('M'[_0x58049c(0x1ec)](_0xe44ff4, '\x20')['concat'](_0x291fe0, 'V0'), 1.8), '/>'))[_0x58049c(0x30e)]('');
        const _0x213d4c = (_0x149af4, _0x29ba21, _0x7b679a) => _0x7b679a ? _0x58049c(0x3b9)['concat'](_0x5e2baa('M'[_0x58049c(0x1ec)](_0x149af4 - 1.5, '\x20')[_0x58049c(0x1ec)](_0x29ba21, _0x58049c(0x1a8)), 0.8, '#222'), '/>') : _0x58049c(0x201)[_0x58049c(0x1ec)](_0x149af4, _0x58049c(0x182))[_0x58049c(0x1ec)](_0x29ba21, _0x58049c(0x16c));
        const _0x23d06d = _0x58049c(0x14b);
        const _0x3db21a = (_0x506ea8, _0x543e57, _0x2f8a42) => _0x58049c(0x31d)[_0x58049c(0x1ec)](_0x506ea8, '</g><g\x20class=\x22pose-sit\x22>')[_0x58049c(0x1ec)](_0x543e57, '</g><g\x20class=\x22pose-sleep\x22>')[_0x58049c(0x1ec)](_0x2f8a42, _0x58049c(0x199))[_0x58049c(0x1ec)](_0x23d06d);
        if (_0x31922c === _0x58049c(0x335)) {
            const _0xe1bf48 = _0x4ae53e => '<ellipse\x20cy=\x22-4\x22\x20rx=\x228\x22\x20ry=\x223.6\x22\x20fill=\x22'['concat'](_0x164f71, _0x58049c(0x303))[_0x58049c(0x1ec)](_0x5e2baa('M-7-4H4', 0.7), '/><circle\x20cx=\x228\x22\x20cy=\x22-4.5\x22\x20r=\x222.8\x22\x20fill=\x22')['concat'](_0x2c93cf, _0x58049c(0x153))['concat'](_0x4ae53e ? '' : '<circle\x20cx=\x229\x22\x20cy=\x22-5\x22\x20r=\x220.7\x22\x20fill=\x22#fff\x22/>', _0x58049c(0x35c))[_0x58049c(0x1ec)](_0x5e2baa(_0x58049c(0x448), 0.8), '/>');
            const _0x51eb83 = [
                -0x5,
                -0x1,
                0x3
            ][_0x58049c(0x28f)]((_0x328023, _0x35fd28) => _0x58049c(0x2e3)[_0x58049c(0x1ec)](_0x35fd28 * 0.2, 's\x22\x20')['concat'](_0x5e2baa('M'[_0x58049c(0x1ec)](_0x328023, '-3l-2\x203M')[_0x58049c(0x1ec)](_0x328023 + 0x2, _0x58049c(0x16a)), 0x1), '/>'))[_0x58049c(0x30e)]('') + _0xe1bf48();
            const _0x223013 = _0x58049c(0x3b9)['concat'](_0x5e2baa('M-5-2l-3\x202M-1-2l-1\x202M3-2l2\x202', 0x1), '/>');
            return _0x3db21a(_0x51eb83, _0x223013 + _0xe1bf48(), _0xe1bf48(!![]));
        }
        if ([
                'chicken',
                _0x58049c(0x47c),
                _0x58049c(0x2bf)
            ][_0x58049c(0xd2)](_0x31922c)) {
            const _0xbaa258 = (_0x1a6275, _0x5a78f6, _0x344596) => '<g\x20transform=\x22translate('[_0x58049c(0x1ec)](_0x1a6275, '\x20')[_0x58049c(0x1ec)](_0x5a78f6, _0x58049c(0x1b7))['concat'](_0x164f71, _0x58049c(0x153)) + (_0x31922c === _0x58049c(0x1c1) ? _0x58049c(0x176) : '') + (_0x31922c === _0x58049c(0x47c) ? '<path\x20d=\x22M3-0.5h5q0\x202.5-5\x202.5Z\x22\x20fill=\x22#e8890c\x22/>' : _0x58049c(0x41b)) + _0x213d4c(0x1, -0x1, _0x344596) + '</g>';
            const _0x42be22 = _0x413c73 => '<path\x20d=\x22M-6\x20'[_0x58049c(0x1ec)](_0x413c73 - 0x1, _0x58049c(0x343))[_0x58049c(0x1ec)](_0x2c93cf, _0x58049c(0x3f9))[_0x58049c(0x1ec)](_0x413c73, _0x58049c(0x44b))[_0x58049c(0x1ec)](_0x164f71, _0x58049c(0x403))[_0x58049c(0x1ec)](_0x413c73, _0x58049c(0xc0))['concat'](_0x2c93cf, _0x58049c(0x3cb));
            const _0x3b2848 = _0x31922c === _0x58049c(0x2bf) ? _0x42be22(-0x12) + _0xbaa258(0x6, -0x17) + '<path\x20class=\x22pet-wing\x22\x20d=\x22M-1-19Q-7-32\x203-28Q6-24\x203-19Z\x22\x20fill=\x22'[_0x58049c(0x1ec)](_0x2c93cf, _0x58049c(0x153)) : _0x5eef6d([
                -0x2,
                0x3
            ], -0x4) + _0x42be22(-0x8) + _0xbaa258(0x6, -0xf);
            return _0x3db21a(_0x3b2848, '<path\x20'[_0x58049c(0x1ec)](_0x5e2baa(_0x58049c(0x232), 1.6, _0x58049c(0xe6)), '/>') + _0x42be22(-0x7) + _0xbaa258(0x5, -0xe), _0x42be22(-0x5) + _0xbaa258(0x5, -0x8, !![]));
        }
        const _0x32d69f = _0x31922c === 'mouse' || _0x31922c === 'rabbit';
        const _0xd8985b = (_0x29a156, _0x30e6a3, _0x25c1f3) => {
            const _0x5f525d = _0x58049c;
            const _0x2a6384 = {
                'cat': '<path\x20d=\x22M-3-2l1-6\x203\x204ZM1-4l3-4\x201\x206Z\x22\x20fill=\x22'[_0x5f525d(0x1ec)](_0x2c93cf, _0x5f525d(0x153)),
                'pig': _0x5f525d(0xf9)[_0x5f525d(0x1ec)](_0x2c93cf, _0x5f525d(0x153)),
                'goat': '<path\x20'[_0x5f525d(0x1ec)](_0x5e2baa(_0x5f525d(0x333), 1.6, _0x5f525d(0x3ec)), '/><ellipse\x20cx=\x22-4\x22\x20cy=\x22-1\x22\x20rx=\x223\x22\x20ry=\x221.3\x22\x20fill=\x22')[_0x5f525d(0x1ec)](_0x2c93cf, _0x5f525d(0x153)),
                'rabbit': _0x5f525d(0x39c)[_0x5f525d(0x1ec)](_0x164f71, _0x5f525d(0x10a))[_0x5f525d(0x1ec)](_0x2c93cf, _0x5f525d(0x3e0))[_0x5f525d(0x1ec)](_0x164f71, '\x22\x20stroke=\x22')[_0x5f525d(0x1ec)](_0x2c93cf, _0x5f525d(0xa2)),
                'mouse': '<circle\x20cx=\x22-2\x22\x20cy=\x22-4\x22\x20r=\x223\x22\x20fill=\x22'['concat'](_0x164f71, _0x5f525d(0x10a))[_0x5f525d(0x1ec)](_0x2c93cf, _0x5f525d(0x275))
            }[_0x31922c] || _0x5f525d(0x44f)['concat'](_0x2c93cf, _0x5f525d(0x21c));
            const _0x30545f = _0x31922c === 'pig' ? '<ellipse\x20cx=\x224.5\x22\x20cy=\x221\x22\x20rx=\x222.2\x22\x20ry=\x222.6\x22\x20fill=\x22#e8849a\x22/><circle\x20cx=\x224\x22\x20cy=\x220.4\x22\x20r=\x220.6\x22\x20fill=\x22#7a3040\x22/><circle\x20cx=\x225.2\x22\x20cy=\x221.8\x22\x20r=\x220.6\x22\x20fill=\x22#7a3040\x22/>' : _0x31922c === _0x5f525d(0x243) ? '<ellipse\x20cx=\x224\x22\x20cy=\x221.5\x22\x20rx=\x222\x22\x20ry=\x221.6\x22\x20fill=\x22'[_0x5f525d(0x1ec)](_0x2c93cf, _0x5f525d(0x303))['concat'](_0x5e2baa(_0x5f525d(0xd6), 1.4), '/>') : '<ellipse\x20cx=\x224\x22\x20cy=\x221.5\x22\x20rx=\x22'[_0x5f525d(0x1ec)](_0x31922c === 'dog' ? 0x2 : 1.1, '\x22\x20ry=\x221.2\x22\x20fill=\x22')[_0x5f525d(0x1ec)](_0x31922c === 'dog' ? _0x5f525d(0x48e) : _0x5f525d(0x2e9), '\x22/>');
            return _0x5f525d(0x132)[_0x5f525d(0x1ec)](_0x29a156, '\x20')[_0x5f525d(0x1ec)](_0x30e6a3, ')\x22>')[_0x5f525d(0x1ec)](_0x2a6384, '<circle\x20r=\x224.5\x22\x20fill=\x22')[_0x5f525d(0x1ec)](_0x164f71, _0x5f525d(0x10a))[_0x5f525d(0x1ec)](_0x2c93cf, _0x5f525d(0x30c))[_0x5f525d(0x1ec)](_0x213d4c(1.5, -0x1, _0x25c1f3))['concat'](_0x30545f, '</g>');
        };
        const _0x14323c = (_0x36d64a, _0x57e2ec) => _0x31922c === 'rabbit' ? _0x58049c(0x201)['concat'](_0x36d64a, _0x58049c(0x182))['concat'](_0x57e2ec, _0x58049c(0x398))[_0x58049c(0x1ec)](_0x2c93cf, _0x58049c(0xfc)) : _0x58049c(0x35c)[_0x58049c(0x1ec)](_0x5e2baa('M'[_0x58049c(0x1ec)](_0x36d64a, '\x20')[_0x58049c(0x1ec)](_0x57e2ec) + ({
            'pig': 'q-5\x200-4-3t-1-2',
            'goat': _0x58049c(0x418),
            'mouse': _0x58049c(0x3e7),
            'cat': _0x58049c(0x3b8)
        }[_0x31922c] || _0x58049c(0x228)), _0x31922c === _0x58049c(0x37e) ? 0x1 : 0x2), '/>');
        const _0x260d57 = _0x31922c === _0x58049c(0x442) ? 0x9 : 0x8, _0x486a56 = _0x31922c === _0x58049c(0x442) ? 0x6 : 4.5;
        const _0x3295a6 = (_0x893fbf, _0x3f4fad = '') => _0x58049c(0x305)[_0x58049c(0x1ec)](_0x893fbf, _0x58049c(0x313))[_0x58049c(0x1ec)](_0x260d57, _0x58049c(0x2d5))[_0x58049c(0x1ec)](_0x486a56, _0x58049c(0x2a9))[_0x58049c(0x1ec)](_0x164f71, '\x22\x20stroke=\x22')[_0x58049c(0x1ec)](_0x2c93cf, _0x58049c(0x356))[_0x58049c(0x1ec)](_0x3f4fad, '/>');
        const _0x54b9c7 = _0x3db21a(_0x5eef6d([
            -0x5,
            -0x2,
            0x3,
            0x6
        ], -0x4) + _0x14323c(-_0x260d57 + 0x1, -0x7) + _0x3295a6(-0x6) + _0xd8985b(0x8, -0xb), _0x14323c(-0x5, -0x2) + _0x58049c(0xce)['concat'](_0x164f71, _0x58049c(0x10a))['concat'](_0x2c93cf, _0x58049c(0x31c))['concat'](_0x2c93cf, _0x58049c(0x303))[_0x58049c(0x1ec)](_0x5e2baa(_0x58049c(0x2c3), 1.8), '/>') + _0xd8985b(0x5, -0xd), _0x14323c(-_0x260d57 + 0x1, -0x2) + _0x3295a6(-3.8) + _0xd8985b(0x8, -3.5, !![]));
        return _0x32d69f ? _0x54b9c7[_0x58049c(0x155)](_0x58049c(0x31d), _0x58049c(0x133)) : _0x54b9c7;
    }
    function _0x39eef4(_0x2549c0) {
        const _0x4c06db = _0x1b2a41;
        if (_0x2549c0 !== _0x473345)
            return;
        const _0x2ed523 = _0x2549c0[_0x4c06db(0x13f)]('.pet-move');
        if (!_0x2ed523)
            return;
        const _0x35853b = _0x2c7592 => {
            _0x2549c0['petTimer'] = setTimeout(() => _0x39eef4(_0x2549c0), _0x2c7592);
        };
        const _0x37e31c = _0x2549c0[_0x4c06db(0x13f)]('.pet-zz');
        _0x37e31c[_0x4c06db(0x1cb)][_0x4c06db(0x23a)] = _0x4c06db(0x3cc);
        if (_0x214110[_0x4c06db(0x181)] === 'off') {
            _0x2549c0[_0x4c06db(0x283)][_0x4c06db(0xc8)] = _0x4c06db(0x113);
            return;
        }
        if (_0x2549c0['dataset'][_0x4c06db(0xc8)] !== 'walk') {
            let _0x40bc57 = _0x2549c0[_0x4c06db(0x3a4)];
            while (Math[_0x4c06db(0x32d)](_0x40bc57 - _0x2549c0[_0x4c06db(0x3a4)]) < 0x14)
                _0x40bc57 = 0xc + Math['random']() * 0x7e;
            const _0x280e23 = Math[_0x4c06db(0x32d)](_0x40bc57 - _0x2549c0[_0x4c06db(0x3a4)]) / 0x8;
            _0x2549c0[_0x4c06db(0x13f)](_0x4c06db(0x38e))[_0x4c06db(0x1cb)]['transform'] = 'scaleX('[_0x4c06db(0x1ec)](_0x40bc57 > _0x2549c0[_0x4c06db(0x3a4)] ? 0x1 : -0x1, ')');
            _0x2549c0[_0x4c06db(0x283)]['pose'] = _0x4c06db(0x1e5);
            _0x2ed523['style'][_0x4c06db(0x34d)] = _0x4c06db(0xcc)[_0x4c06db(0x1ec)](_0x280e23, _0x4c06db(0x2f1));
            _0x2ed523[_0x4c06db(0x1cb)]['transform'] = _0x4c06db(0x467)[_0x4c06db(0x1ec)](_0x40bc57, 'px)');
            _0x2549c0[_0x4c06db(0x3a4)] = _0x40bc57;
            _0x35853b(_0x280e23 * 0x3e8);
        } else {
            const [_0x1c78b5, _0x3ea906] = [
                [
                    _0x4c06db(0x113),
                    0x1b58
                ],
                [
                    _0x4c06db(0x400),
                    0x2710
                ],
                [
                    _0x4c06db(0x268),
                    0x4e20
                ]
            ][Math[_0x4c06db(0x396)](Math[_0x4c06db(0x326)]() * 0x3)];
            _0x2549c0[_0x4c06db(0x283)][_0x4c06db(0xc8)] = _0x1c78b5;
            if (_0x1c78b5 === 'sleep') {
                _0x37e31c[_0x4c06db(0x149)]('x', _0x2549c0[_0x4c06db(0x3a4)]);
                _0x37e31c[_0x4c06db(0x1cb)][_0x4c06db(0x23a)] = '';
            }
            _0x35853b(_0x3ea906 + Math[_0x4c06db(0x326)]() * 0xfa0);
        }
    }
    function _0xbb15eb(_0x128d68, _0x9a2c20, _0x2277db, _0x86fd63, _0xcc0c24) {
        const _0xef0e7f = _0x1b2a41;
        const _0x9d86e8 = _0x214110[_0xef0e7f(0x2ee)] !== _0xef0e7f(0x347);
        const _0x1bad5d = _0x214110[_0xef0e7f(0x295)] || _0xef0e7f(0x466);
        const _0x2e58db = _0x128d68['querySelector'](_0xef0e7f(0x2b6));
        if (!_0x2e58db)
            return;
        const _0x36421a = ''[_0xef0e7f(0x1ec)](_0x9d86e8, '|')[_0xef0e7f(0x1ec)](_0x1bad5d, '|')[_0xef0e7f(0x1ec)](_0x214110[_0xef0e7f(0x181)]);
        if (_0x473345 && (_0x383aa4[_0xef0e7f(0x2aa)] !== _0x9a2c20 || _0x473345[_0xef0e7f(0x283)][_0xef0e7f(0x3cf)] !== _0x36421a)) {
            clearTimeout(_0x473345['petTimer']);
            _0x473345[_0xef0e7f(0x426)]();
            _0x473345 = null;
        }
        if (_0x383aa4['issue'] !== _0x9a2c20)
            _0x383aa4 = {
                'issue': _0x9a2c20,
                'crop': _0x2277db,
                'stage': _0x86fd63,
                'nextBug': _0xcc0c24 + 0x1f40,
                'busy': 0x0
            };
        _0x383aa4[_0xef0e7f(0x3e1)] = _0x2277db;
        _0x383aa4['stage'] = _0x86fd63;
        if (!_0x9d86e8 && _0x1bad5d === _0xef0e7f(0x3cc))
            return;
        if (!_0x473345) {
            _0x473345 = document['createElementNS'](_0xef0e7f(0x1f8), 'svg');
            _0x473345[_0xef0e7f(0x149)](_0xef0e7f(0x15a), _0xef0e7f(0x3fd));
            _0x473345[_0xef0e7f(0x149)](_0xef0e7f(0x440), _0xef0e7f(0xcd));
            _0x473345[_0xef0e7f(0x283)][_0xef0e7f(0x3cf)] = _0x36421a;
            _0x473345['innerHTML'] = (_0x1bad5d === _0xef0e7f(0x3cc) ? '' : _0xef0e7f(0x2ad)[_0xef0e7f(0x1ec)](_0x203804(_0x1bad5d), _0xef0e7f(0xb5))) + _0xef0e7f(0x18b) + (_0x9d86e8 ? _0xef0e7f(0x148) : '');
            const _0x4ad70b = _0x473345[_0xef0e7f(0x13f)](_0xef0e7f(0x2cd));
            if (_0x4ad70b)
                _0x4ad70b[_0xef0e7f(0x2ec)](_0xef0e7f(0x9c), _0x8a8ed9 => {
                    _0x8a8ed9['stopPropagation']();
                    _0x4608cb(_0x128d68);
                });
            const _0x47be8a = _0x473345[_0xef0e7f(0x13f)](_0xef0e7f(0x38e));
            if (_0x47be8a)
                _0x47be8a[_0xef0e7f(0x2ec)](_0xef0e7f(0x9c), _0x3e2fa2 => {
                    const _0xe081a5 = _0xef0e7f;
                    _0x3e2fa2[_0xe081a5(0x2cf)]();
                    _0x6d14bc(_0x473345[_0xe081a5(0x13f)](_0xe081a5(0x11c)), _0xe081a5(0x101));
                    if (_0x473345[_0xe081a5(0x283)][_0xe081a5(0xc8)] === 'sleep') {
                        _0x473345[_0xe081a5(0x283)][_0xe081a5(0xc8)] = _0xe081a5(0x113);
                        _0x473345[_0xe081a5(0x13f)]('.pet-zz')[_0xe081a5(0x1cb)][_0xe081a5(0x23a)] = _0xe081a5(0x3cc);
                    }
                    const _0x27cd59 = _0x47be8a[_0xe081a5(0x3df)](), _0x3acceb = _0x473345[_0xe081a5(0x3df)]();
                    const _0x29fd0 = (_0x27cd59['left'] + _0x27cd59[_0xe081a5(0x216)] / 0x2 - _0x3acceb['left']) / _0x3acceb[_0xe081a5(0x216)] * 0x9a;
                    _0x13c31b(_0x1f07e1(_0x29fd0, 0x1c, _0x3a3454[_0x1bad5d] || _0xe081a5(0x346)) + _0x10a585(_0x29fd0 + 0xa, 0x1e, 0.2), 0x640);
                });
            _0x473345[_0xef0e7f(0x3a4)] = 0x78;
            _0x473345['dataset'][_0xef0e7f(0xc8)] = 'sit';
            const _0x4bdc07 = _0x473345;
            _0x4bdc07[_0xef0e7f(0x420)] = setTimeout(() => _0x39eef4(_0x4bdc07), 0xbb8);
        }
        if (_0x473345[_0xef0e7f(0x139)] !== _0x2e58db) {
            _0x2e58db[_0xef0e7f(0x209)](_0x473345);
        }
        if (_0x9d86e8 && _0xcc0c24 >= _0x383aa4[_0xef0e7f(0x41e)] && !_0x473345[_0xef0e7f(0x13f)](_0xef0e7f(0x222))) {
            _0x383aa4[_0xef0e7f(0x41e)] = _0xcc0c24 + 0xafc8 + Math[_0xef0e7f(0x326)]() * 0xafc8;
            if (_0x86fd63 && ![
                    _0xef0e7f(0x2fc),
                    _0xef0e7f(0x39b),
                    _0xef0e7f(0x42b),
                    _0xef0e7f(0xb3),
                    _0xef0e7f(0x407)
                ][_0xef0e7f(0xd2)](_0x86fd63))
                _0x235c57();
        }
    }
    function _0x1342e4(_0x31d3ef) {
        const _0x2e6d10 = _0x1b2a41;
        const _0x43f07a = {
            '🟢': _0x2e6d10(0x19d),
            '🟩': _0x2e6d10(0x19d),
            '💚': _0x2e6d10(0x19d),
            '🟡': '#FFC400',
            '🟨': '#FFC400',
            '💛': _0x2e6d10(0x20a),
            '🟠': '#FF991F',
            '🟧': _0x2e6d10(0x358),
            '🧡': _0x2e6d10(0x358),
            '🔴': _0x2e6d10(0x434),
            '🟥': '#DE350B',
            '❤️': _0x2e6d10(0x434),
            '❕': _0x2e6d10(0x434),
            '🔷': _0x2e6d10(0x2ae)
        };
        let _0x44b6a6 = _0x2e6d10(0x32a);
        if ([
                '🟩',
                '🟨',
                '🟧',
                '🟥'
            ][_0x2e6d10(0xd2)](_0x31d3ef))
            _0x44b6a6 = '<rect\x20x=\x221.2\x22\x20y=\x221.2\x22\x20width=\x229.6\x22\x20height=\x229.6\x22\x20rx=\x222\x22/>';
        else if ([
                '💚',
                '💛',
                '🧡',
                '❤️'
            ][_0x2e6d10(0xd2)](_0x31d3ef))
            _0x44b6a6 = '<path\x20d=\x22M6\x2011C2\x208.2\x20.6\x206.3\x20.6\x204.2a2.8\x202.8\x200\x200\x201\x205.4-1.1\x202.8\x202.8\x200\x200\x201\x205.4\x201.1C11.4\x206.3\x2010\x208.2\x206\x2011Z\x22/>';
        else if (_0x31d3ef === '❕')
            _0x44b6a6 = _0x2e6d10(0x11f);
        else if (_0x31d3ef === '🔷')
            _0x44b6a6 = _0x2e6d10(0x13d);
        return '<svg\x20width=\x2211\x22\x20height=\x2211\x22\x20viewBox=\x220\x200\x2012\x2012\x22\x20fill=\x22'['concat'](_0x43f07a[_0x31d3ef] || _0x2e6d10(0x410), '\x22>')['concat'](_0x44b6a6, _0x2e6d10(0x19f));
    }
    function _0x48867c(_0x1ed194) {
        const _0x1f6c5b = _0x1b2a41;
        const _0x5a6feb = _0x401ec2 && _0x401ec2['querySelector'](_0x1f6c5b(0x454));
        if (!_0x5a6feb)
            return;
        const _0xb86584 = _0x214110[_0x1f6c5b(0x205)] === _0x1f6c5b(0x264);
        _0x5a6feb[_0x1f6c5b(0x453)][_0x1f6c5b(0x1f3)](_0x1f6c5b(0x287), _0xb86584);
        if (!_0xb86584)
            return;
        const _0x7bc119 = _0xc633fe ? _0xc633fe['getTime']() : null;
        const _0x35a720 = _0x1a36b6 ? _0x1a36b6[_0x1f6c5b(0xdb)]() : null;
        const _0x3caa99 = _0x1672f6();
        let _0x11226b = _0x3caa99 ? 'Closed' : _0x1f6c5b(0x1b3), _0xae153b = _0x3caa99 ? 0x64 : 0x0, _0x4fbe9a = _0x3caa99 ? _0x1f6c5b(0x27f) : _0x1f6c5b(0x19d), _0x4cdb3b = null;
        if (_0x35a720) {
            const _0x375c64 = Math[_0x1f6c5b(0x396)]((_0x35a720 - _0x1ed194) / 0xea60);
            const _0x2f46c3 = _0x47e17b && _0x47e17b < (_0x7bc119 || _0x35a720) ? _0x47e17b : _0x35a720 - 0xc * 0x36ee80;
            const _0x3e7f00 = _0x3dad55 => Math[_0x1f6c5b(0x244)](0x0, Math['min'](0x64, (_0x3dad55 - _0x2f46c3) / (_0x35a720 - _0x2f46c3) * 0x64));
            if (_0x7bc119)
                _0x4cdb3b = _0x3e7f00(_0x7bc119);
            if (!_0x3caa99) {
                _0x11226b = _0x375c64 < 0x0 ? _0x1f6c5b(0x1aa)[_0x1f6c5b(0x1ec)](-_0x375c64 >= 0x5a0 ? Math['floor'](-_0x375c64 / 0x5a0) + 'd' : _0x54ec83(-_0x375c64)) : _0x54ec83(_0x375c64);
                _0xae153b = _0x3e7f00(_0x1ed194);
                _0x4fbe9a = _0x375c64 <= 0x1e ? _0x1f6c5b(0x434) : _0x7bc119 && _0x1ed194 > _0x7bc119 ? '#d9730d' : _0x7bc119 && _0x7bc119 - _0x1ed194 <= 0x36ee80 ? '#b58900' : '#22A06B';
            }
        }
        const _0x1e6d61 = _0x401ec2[_0x1f6c5b(0x1b2)]('mr-mini');
        const _0x448667 = _0x284af3(new Date(_0x1ed194));
        const _0x4c0f7a = _0x27d58f => {
            const _0x4610ff = _0x1f6c5b;
            if (!_0x27d58f)
                return _0x4610ff(0x3c1);
            const _0x5ee4bd = _0x284af3(_0x27d58f);
            return ''[_0x4610ff(0x1ec)](_0x5ee4bd['hour'], ':')[_0x4610ff(0x1ec)](_0x5ee4bd[_0x4610ff(0x2f3)]) + (_0x5ee4bd['day'] !== _0x448667[_0x4610ff(0x21b)] || _0x5ee4bd[_0x4610ff(0x1a0)] !== _0x448667['month'] ? '\x20'[_0x4610ff(0x1ec)](_0x5ee4bd['day'], '/')['concat'](_0x5ee4bd[_0x4610ff(0x1a0)]) : '');
        };
        const _0x2ff358 = _0x569936 => _0x569936 >= 0x5a0 ? ''[_0x1f6c5b(0x1ec)](Math[_0x1f6c5b(0x396)](_0x569936 / 0x5a0), 'd\x20')[_0x1f6c5b(0x1ec)](Math[_0x1f6c5b(0x396)](_0x569936 % 0x5a0 / 0x3c), 'h') : _0x54ec83(_0x569936);
        const _0x1adb24 = _0x1e6d61[_0x1f6c5b(0x13f)](_0x1f6c5b(0x212));
        _0x1adb24['textContent'] = _0x11226b;
        _0x1adb24['style']['color'] = _0x35a720 && !_0x3caa99 && _0x35a720 < _0x1ed194 ? _0x1f6c5b(0x434) : '';
        _0x1adb24[_0x1f6c5b(0x453)][_0x1f6c5b(0x1f3)](_0x1f6c5b(0x45c), !!(!_0x3caa99 && _0x35a720 && _0x35a720 >= _0x1ed194));
        const _0x48613b = _0x1e6d61[_0x1f6c5b(0x13f)](_0x1f6c5b(0x449));
        const _0x12ea03 = _0x3caa99 ? '🔷' : _0x35a720 ? _0x37d48f(Math[_0x1f6c5b(0x244)](0x0, Math[_0x1f6c5b(0x396)]((_0x35a720 - _0x1ed194) / 0xea60)), _0x577415)[_0x1f6c5b(0x290)] : '';
        if (_0x48613b[_0x1f6c5b(0x283)][_0x1f6c5b(0x290)] !== _0x12ea03) {
            _0x48613b['dataset'][_0x1f6c5b(0x290)] = _0x12ea03;
            _0x48613b[_0x1f6c5b(0x40d)] = _0x1342e4(_0x12ea03);
        }
        const _0x5ce89b = _0x4c0f7a(_0x35a720 ? _0x1a36b6 : null);
        let _0xa8bdca = _0x4c0f7a(_0x7bc119 ? _0xc633fe : null);
        if (_0xa8bdca[_0x1f6c5b(0x3bc)](0x5) === _0x5ce89b['slice'](0x5))
            _0xa8bdca = _0xa8bdca[_0x1f6c5b(0x3bc)](0x0, 0x5);
        _0x1e6d61['querySelector']('.mini-tg\x20b')[_0x1f6c5b(0x1fb)] = _0xa8bdca;
        const _0x12ccc7 = _0x1e6d61['querySelector']('.mini-tg\x20em');
        const _0x59e3dd = _0x7bc119 ? Math[_0x1f6c5b(0x396)]((_0x7bc119 - _0x1ed194) / 0xea60) : 0x0;
        _0x12ccc7['textContent'] = !_0x7bc119 || _0x3caa99 ? '' : _0x59e3dd >= 0x0 ? _0x1f6c5b(0x393)[_0x1f6c5b(0x1ec)](_0x2ff358(_0x59e3dd)) : _0x1f6c5b(0x1dc)[_0x1f6c5b(0x1ec)](_0x2ff358(-_0x59e3dd));
        _0x12ccc7[_0x1f6c5b(0x1cb)][_0x1f6c5b(0x2a3)] = _0x59e3dd < 0x0 ? _0x1f6c5b(0x1e2) : '';
        _0x1e6d61['querySelector'](_0x1f6c5b(0x2e7))[_0x1f6c5b(0x1fb)] = _0x4c0f7a(_0x35a720 ? _0x1a36b6 : null);
        const _0x332fad = _0x7bc119 && _0x35a720 ? Math['floor']((_0x35a720 - _0x7bc119) / 0xea60) : null;
        const _0x365828 = _0x1e6d61[_0x1f6c5b(0x13f)](_0x1f6c5b(0x457));
        _0x365828[_0x1f6c5b(0x1cb)][_0x1f6c5b(0x193)] = _0x332fad === null ? _0x1f6c5b(0x33c) : '';
        _0x365828[_0x1f6c5b(0x1fb)] = _0x332fad === null ? '' : _0x1f6c5b(0x241)[_0x1f6c5b(0x1ec)](_0x2ff358(_0x332fad)['replace'](/ 0m$/, ''));
        _0x5a6feb[_0x1f6c5b(0x453)][_0x1f6c5b(0x1f3)](_0x1f6c5b(0x24d), !_0x3caa99 && _0x332fad !== null && _0x332fad <= 0x1e);
        _0x5a6feb[_0x1f6c5b(0x453)][_0x1f6c5b(0x1f3)](_0x1f6c5b(0x25b), !_0x3caa99 && _0x332fad !== null && _0x332fad > 0x1e && _0x332fad < 0x3c);
        const _0x530693 = _0x35a720 ? _0x47e17b && _0x47e17b < (_0x7bc119 || _0x35a720) ? _0x47e17b : _0x35a720 - 0xc * 0x36ee80 : null;
        const _0x159b4c = _0x35a720 ? Math[_0x1f6c5b(0x1ab)]((_0x35a720 - _0x530693) / 0x36ee80) : 0x0;
        _0x1e6d61[_0x1f6c5b(0x13f)]('.mini-total')[_0x1f6c5b(0x1fb)] = _0x159b4c ? ''['concat'](_0x159b4c, 'h') : '';
        const _0x547842 = _0x1e6d61[_0x1f6c5b(0x13f)](_0x1f6c5b(0x144));
        if (_0x547842[_0x1f6c5b(0x283)][_0x1f6c5b(0x18e)] !== String(_0x159b4c)) {
            _0x547842[_0x1f6c5b(0x283)][_0x1f6c5b(0x18e)] = _0x159b4c;
            const _0x43cae1 = _0x159b4c <= 0x30 ? 0xc : 0x18 * Math[_0x1f6c5b(0x34e)](_0x159b4c / 0xa8);
            let _0x542f67 = '';
            for (let _0x2afbd4 = _0x43cae1; _0x2afbd4 < _0x159b4c - 0x1; _0x2afbd4 += _0x43cae1)
                _0x542f67 += _0x1f6c5b(0x10b)[_0x1f6c5b(0x1ec)](0x64 - _0x2afbd4 / _0x159b4c * 0x64, _0x1f6c5b(0x1e8));
            _0x547842[_0x1f6c5b(0x40d)] = _0x542f67;
        }
        const _0xbee194 = _0x1e6d61[_0x1f6c5b(0x13f)](_0x1f6c5b(0xe1));
        _0xbee194['style'][_0x1f6c5b(0x216)] = ''['concat'](_0xae153b, '%');
        _0xbee194['style'][_0x1f6c5b(0x2e0)] = _0x4fbe9a;
        const _0x14914b = _0x1e6d61[_0x1f6c5b(0x13f)](_0x1f6c5b(0x384));
        _0x14914b[_0x1f6c5b(0x1cb)]['display'] = _0x4cdb3b === null ? 'none' : _0x1f6c5b(0x1cf);
        _0x14914b['style']['left'] = ''['concat'](_0x4cdb3b, '%');
    }
    function _0x3413b7(_0x269abf, _0xd442f1) {
        const _0x16667e = _0x1b2a41;
        if (!_0x401ec2)
            return;
        const _0x1ebff7 = _0x401ec2[_0x16667e(0x13f)](_0x16667e(0x454));
        const _0x49e904 = _0x401ec2[_0x16667e(0x1b2)](_0x16667e(0x3ff));
        if (!_0x1ebff7 || !_0x49e904)
            return;
        const _0x3a8b2f = _0x214110['view'] === _0x16667e(0x2f0);
        _0x1ebff7['classList']['toggle'](_0x16667e(0x256), _0x3a8b2f);
        if (!_0x3a8b2f)
            return;
        const _0xd1d61a = _0x3e1922[_0x214110['crop']] ? _0x214110[_0x16667e(0x3e1)] : _0x16667e(0x3fa);
        const _0x2cbade = _0xc633fe ? _0xc633fe[_0x16667e(0xdb)]() : null;
        const _0x285b5e = _0x1a36b6 ? _0x1a36b6[_0x16667e(0xdb)]() : null;
        const _0x380ddf = _0x1672f6();
        const _0x5b20ee = _0x2cbade && _0x285b5e ? _0x28e0f6(_0xd442f1, _0x47e17b, _0x2cbade, _0x285b5e, _0x380ddf, _0x2d9f89) : null;
        let _0x32abaf = 0x0, _0x5c8fbd = null, _0x5d2210 = _0x16667e(0x19d), _0x2fd84b = _0x16667e(0x362), _0x1c56d4 = '';
        if (_0x2cbade && _0x285b5e) {
            const _0xb1a57c = _0x47e17b && _0x47e17b < _0x2cbade ? _0x47e17b : _0x2cbade - 0xc * 0x36ee80;
            const _0x1ea6ab = _0x434903 => Math[_0x16667e(0x1ab)](Math[_0x16667e(0x244)](0x0, Math[_0x16667e(0x187)](0x64, (_0x434903 - _0xb1a57c) / (_0x285b5e - _0xb1a57c) * 0x64)));
            _0x32abaf = _0x380ddf ? 0x64 : _0x1ea6ab(_0xd442f1);
            _0x5c8fbd = _0x1ea6ab(_0x2cbade);
            if (!_0x380ddf)
                _0x5d2210 = _0x285b5e - _0xd442f1 <= 0x1b7740 ? _0x16667e(0x434) : _0xd442f1 > _0x2cbade ? _0x16667e(0x1e2) : _0x2cbade - _0xd442f1 <= 0x36ee80 ? _0x16667e(0xc4) : _0x16667e(0x19d);
            const _0x27d00c = _0x284af3(_0xc633fe), _0x48f15b = _0x284af3(_0x1a36b6);
            _0x2fd84b = ''[_0x16667e(0x1ec)](_0x27d00c[_0x16667e(0x98)], ':')[_0x16667e(0x1ec)](_0x27d00c['minute']);
            _0x1c56d4 = ''[_0x16667e(0x1ec)](_0x48f15b[_0x16667e(0x98)], ':')[_0x16667e(0x1ec)](_0x48f15b['minute']);
        }
        const _0x20184e = [
            _0x269abf,
            _0xd1d61a,
            _0x5b20ee,
            _0x2fd84b,
            _0x1c56d4,
            _0x32abaf,
            _0x5d2210,
            _0x577415,
            _0x214110[_0x16667e(0x181)],
            _0x214110[_0x16667e(0x2ee)],
            _0x214110['pet'],
            _0x284af3(new Date(_0xd442f1))['hour']
        ][_0x16667e(0x30e)]('|');
        if (_0x20184e === _0x1a716d && _0x49e904['childElementCount']) {
            _0xbb15eb(_0x49e904, _0x269abf, _0xd1d61a, _0x5b20ee, _0xd442f1);
            return;
        }
        _0x1a716d = _0x20184e;
        _0x49e904[_0x16667e(0x283)][_0x16667e(0x181)] = _0x214110[_0x16667e(0x181)] || _0x16667e(0x42e);
        _0x49e904[_0x16667e(0x40d)] = _0x16667e(0x433)[_0x16667e(0x1ec)](_0xe03867(_0xd1d61a, _0x5b20ee, _0x32abaf, _0x5c8fbd, _0x577415), _0x16667e(0x270))[_0x16667e(0x1ec)](_0x5b20ee ? _0x318c53[_0x5b20ee] : _0x16667e(0x94), '\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-water\x22\x20style=\x22width:')[_0x16667e(0x1ec)](_0x32abaf, _0x16667e(0x3ba))[_0x16667e(0x1ec)](_0x5d2210, _0x16667e(0x145))[_0x16667e(0x1ec)](_0x5c8fbd === null ? '' : _0x16667e(0x14e)[_0x16667e(0x1ec)](_0x5c8fbd, _0x16667e(0x20e)), _0x16667e(0x367))[_0x16667e(0x1ec)](_0x5c8fbd === null ? 0x32 : Math[_0x16667e(0x244)](0xa, Math[_0x16667e(0x187)](0x46, _0x5c8fbd)), '%\x22>')[_0x16667e(0x1ec)](_0x2fd84b, _0x16667e(0x2de))['concat'](_0x1c56d4, '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>');
        _0xbb15eb(_0x49e904, _0x269abf, _0xd1d61a, _0x5b20ee, _0xd442f1);
    }
    async function _0x2f4584(_0x4cd358) {
        const _0x52b3f4 = _0x1b2a41;
        if (_0x3a8f4b)
            return;
        _0x3a8f4b = !![];
        try {
            const _0x334ea9 = await fetch(_0x52b3f4(0x13a)[_0x52b3f4(0x1ec)](_0x4cd358, _0x52b3f4(0x37b))['concat'](Date['now']()), {
                'headers': {
                    'Accept': _0x52b3f4(0x45b),
                    'Cache-Control': _0x52b3f4(0x119),
                    'Pragma': 'no-cache'
                },
                'cache': 'no-store',
                'credentials': _0x52b3f4(0x3bb)
            });
            if (!_0x334ea9['ok'])
                throw new Error(_0x52b3f4(0x135) + _0x334ea9[_0x52b3f4(0x246)]);
            const _0x40de9b = await _0x334ea9[_0x52b3f4(0x16e)]();
            const _0x2fc81e = location[_0x52b3f4(0x167)][_0x52b3f4(0x191)](/\/browse\/([^?#]+)/);
            if (!_0x2fc81e || _0x2fc81e[0x1] !== _0x4cd358)
                return;
            if (_0x40de9b && _0x40de9b[_0x52b3f4(0x160)]) {
                const _0x136b8c = _0x40de9b['fields'];
                let _0x57cef2 = null;
                if (_0x136b8c['description'] && typeof _0x136b8c[_0x52b3f4(0x1d3)] === _0x52b3f4(0x2af)) {
                    const _0x1b7c97 = _0x136b8c[_0x52b3f4(0x1d3)]['match'](/Created:\s*(\d{4})-(\d{2})-(\d{2})/i);
                    if (_0x1b7c97)
                        _0x57cef2 = new Date(Date['UTC'](parseInt(_0x1b7c97[0x1]), parseInt(_0x1b7c97[0x2]) - 0x1, parseInt(_0x1b7c97[0x3]), 0xc, 0x0, 0x0));
                }
                if (!_0x57cef2 && _0x136b8c[_0x52b3f4(0x262)])
                    _0x57cef2 = new Date(_0x136b8c['customfield_15682']);
                if (!_0x57cef2 && _0x136b8c[_0x52b3f4(0x240)])
                    _0x57cef2 = new Date(_0x136b8c[_0x52b3f4(0x240)]);
                _0x4c4567 = _0x57cef2;
                _0x47e17b = _0x136b8c[_0x52b3f4(0x240)] ? new Date(_0x136b8c[_0x52b3f4(0x240)])[_0x52b3f4(0xdb)]() : null;
                const _0x16d368 = _0x136b8c['resolutiondate'] || _0x136b8c[_0x52b3f4(0x10c)];
                _0x2d9f89 = _0x16d368 ? new Date(_0x16d368)[_0x52b3f4(0xdb)]() : null;
                _0x1a36b6 = _0x136b8c['customfield_10701'] ? new Date(_0x136b8c['customfield_10701']) : null;
                _0xc633fe = _0x136b8c[_0x52b3f4(0x474)] ? new Date(_0x136b8c['customfield_11300']) : null;
                let _0x45a59f = _0x136b8c[_0x52b3f4(0x1ea)] ? typeof _0x136b8c[_0x52b3f4(0x1ea)] === 'string' ? _0x136b8c[_0x52b3f4(0x1ea)] : _0x136b8c[_0x52b3f4(0x1ea)][_0x52b3f4(0x1be)] : null;
                _0x260826 = _0x43b2c8(_0x45a59f);
                _0xaf74c3 = _0x43b2c8(_0x304af6(_0x136b8c['summary']));
                const _0x26af4b = (_0x136b8c[_0x52b3f4(0x302)] || '')[_0x52b3f4(0x2c6)]();
                _0x2955c2 = _0x26af4b[_0x52b3f4(0xd2)](_0x52b3f4(0x29d)) || _0x26af4b[_0x52b3f4(0xd2)](_0x52b3f4(0x20d)) || _0x26af4b['includes'](_0x52b3f4(0x435));
                let _0x139f43 = _0x136b8c['customfield_10800'] ? _0x136b8c[_0x52b3f4(0x354)]['displayName'] || _0x136b8c[_0x52b3f4(0x354)][_0x52b3f4(0x1be)] || _0x136b8c[_0x52b3f4(0x354)] : _0x52b3f4(0x1c8);
                _0x21cd16 = _0x22c3c0(_0x139f43);
                if (_0x136b8c['assignee'] && _0x136b8c[_0x52b3f4(0x195)][_0x52b3f4(0x341)]) {
                    _0x13027b = _0x136b8c[_0x52b3f4(0x195)][_0x52b3f4(0x341)];
                    _0x446b4d = _0x22c3c0(_0x13027b);
                } else {
                    _0x13027b = '';
                    _0x446b4d = _0x52b3f4(0x1c8);
                }
                _0x577415 = _0x136b8c[_0x52b3f4(0x246)] && _0x136b8c[_0x52b3f4(0x246)][_0x52b3f4(0x24e)] ? _0x136b8c[_0x52b3f4(0x246)][_0x52b3f4(0x24e)][_0x52b3f4(0xd8)]()[_0x52b3f4(0x2c6)]() : null;
            }
        } catch (_0x2d314f) {
            console[_0x52b3f4(0x3c3)](_0x52b3f4(0x3b1), _0x2d314f);
        } finally {
            _0x3a8f4b = ![];
        }
    }
    function _0x1672f6() {
        const _0x51f97f = _0x1b2a41;
        return _0x577415 === _0x51f97f(0x3be) || _0x577415 === _0x51f97f(0x13e) || _0x577415 === _0x51f97f(0x427);
    }
    let _0x401ec2 = null;
    let _0x2a7dec = null;
    function _0x1b2e47() {
        const _0x2511f3 = _0x1b2a41;
        if (!document[_0x2511f3(0x230)])
            return;
        const _0x35410b = document[_0x2511f3(0x1b2)](_0x2511f3(0x298));
        if (_0x35410b) {
            if (_0x35410b[_0x2511f3(0x334)]) {
                _0x401ec2 = _0x35410b[_0x2511f3(0x334)];
                return;
            } else {
                _0x35410b['remove']();
            }
        }
        const _0x7780a4 = document[_0x2511f3(0x1a7)](_0x2511f3(0x355));
        _0x7780a4['id'] = _0x2511f3(0x298);
        _0x7780a4[_0x2511f3(0x1cb)][_0x2511f3(0x218)] = 'position:\x20fixed;\x20bottom:\x2020px;\x20z-index:\x20999999;\x20transition:\x20transform\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20left\x200.4s\x20ease,\x20right\x200.4s\x20ease;';
        _0x4e13b3(_0x7780a4);
        document[_0x2511f3(0x230)]['appendChild'](_0x7780a4);
        _0x401ec2 = _0x7780a4[_0x2511f3(0x15b)]({ 'mode': 'open' });
        const _0x542573 = document[_0x2511f3(0x1a7)](_0x2511f3(0x1cb));
        _0x542573[_0x2511f3(0x1fb)] = _0x2511f3(0x1e4);
        _0x401ec2['appendChild'](_0x542573);
        const _0x256b93 = document['createElement'](_0x2511f3(0x355));
        _0x256b93['className'] = 'dashboard-panel';
        _0x256b93['id'] = _0x2511f3(0x17b);
        const _0x373cc9 = document['createElement'](_0x2511f3(0x355));
        _0x373cc9['className'] = _0x2511f3(0x1cc);
        const _0x5aa31e = document[_0x2511f3(0x1a7)]('button');
        _0x5aa31e[_0x2511f3(0x344)] = _0x2511f3(0x29c);
        _0x5aa31e['innerText'] = '⚙️';
        _0x5aa31e[_0x2511f3(0x19a)] = _0x2511f3(0x284);
        _0x5aa31e['addEventListener']('click', _0x159bcd => {
            const _0x839db6 = _0x2511f3;
            _0x159bcd[_0x839db6(0x2cf)]();
            const _0x1436d4 = _0x401ec2[_0x839db6(0x1b2)](_0x839db6(0x2d9));
            const _0x2b55af = _0x401ec2[_0x839db6(0x1b2)](_0x839db6(0xd7));
            if (_0x2b55af)
                _0x2b55af['style']['display'] = _0x839db6(0x3cc);
            const _0x3a3d14 = _0x401ec2[_0x839db6(0x1b2)](_0x839db6(0x1d8));
            if (_0x3a3d14)
                _0x3a3d14[_0x839db6(0x1cb)]['display'] = _0x839db6(0x3cc);
            if (_0x1436d4) {
                _0x1436d4[_0x839db6(0x1cb)]['display'] = _0x1436d4[_0x839db6(0x1cb)][_0x839db6(0x23a)] === _0x839db6(0x1cf) ? _0x839db6(0x3cc) : 'block';
                _0x401ec2[_0x839db6(0x1b2)](_0x839db6(0x40e))[_0x839db6(0x1be)] = _0x214110[_0x839db6(0x34f)];
                _0x401ec2[_0x839db6(0x1b2)]('opt-scale')[_0x839db6(0x1be)] = _0x214110[_0x839db6(0x451)]['toString']();
                _0x401ec2[_0x839db6(0x1b2)](_0x839db6(0x2fb))['value'] = _0x214110[_0x839db6(0x3a3)] || _0x839db6(0x206);
                _0x401ec2[_0x839db6(0x1b2)](_0x839db6(0x43f))[_0x839db6(0x2d4)] = !!_0x214110['alwaysExpand'];
                _0x401ec2[_0x839db6(0x1b2)]('opt-view')['value'] = _0x214110[_0x839db6(0x205)] || _0x839db6(0x39e);
            }
        });
        const _0x4426d6 = document['createElement'](_0x2511f3(0x33d));
        _0x4426d6[_0x2511f3(0x3f4)] = _0x2511f3(0xad);
        const _0x4fb26 = document[_0x2511f3(0x1a7)](_0x2511f3(0xd1));
        _0x4fb26['className'] = _0x2511f3(0x29c);
        _0x4fb26['id'] = _0x2511f3(0x192);
        _0x4fb26[_0x2511f3(0x19a)] = _0x2511f3(0x25d);
        _0x4fb26[_0x2511f3(0x40d)] = _0x2511f3(0x34c);
        _0x4fb26[_0x2511f3(0x2ec)](_0x2511f3(0x9c), _0x411586 => {
            const _0x2f1d67 = _0x2511f3;
            _0x411586[_0x2f1d67(0x2cf)]();
            const _0x281cf3 = _0x401ec2[_0x2f1d67(0x1b2)](_0x2f1d67(0x2d9));
            if (_0x281cf3)
                _0x281cf3['style']['display'] = _0x2f1d67(0x3cc);
            const _0x3aa29 = _0x401ec2[_0x2f1d67(0x1b2)](_0x2f1d67(0x1d8));
            if (_0x3aa29)
                _0x3aa29[_0x2f1d67(0x1cb)]['display'] = _0x3aa29['style'][_0x2f1d67(0x23a)] === _0x2f1d67(0x1cf) ? 'none' : _0x2f1d67(0x1cf);
        });
        _0x373cc9[_0x2511f3(0x209)](_0x5aa31e);
        _0x373cc9[_0x2511f3(0x209)](_0x4426d6);
        _0x373cc9['appendChild'](_0x4fb26);
        const _0x416840 = document[_0x2511f3(0x1a7)](_0x2511f3(0x355));
        _0x416840[_0x2511f3(0x344)] = _0x2511f3(0x3ea);
        _0x416840['id'] = _0x2511f3(0x1d8);
        _0x416840[_0x2511f3(0x40d)] = '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22filter-title\x22>Lọc\x20theo\x20Deadline</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22green\x22\x20checked>\x20🟢\x20Còn\x20nhiều\x20thời\x20gian</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22yellow\x22\x20checked>\x20🟡\x20Còn\x201\x20-\x202\x20giờ</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22orange\x22\x20checked>\x20🟠\x20Còn\x2030\x20-\x2060\x20phút</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22red\x22\x20checked>\x20🔴\x20Dưới\x2030\x20phút\x20/\x20Quá\x20hạn</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22filter-actions\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20id=\x22filter-select-all\x22>Chọn\x20tất\x20cả</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20id=\x22filter-select-none\x22>Bỏ\x20chọn</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20';
        _0x416840[_0x2511f3(0x2ec)]('click', _0x12ae1d => _0x12ae1d['stopPropagation']());
        _0x416840['querySelectorAll'](_0x2511f3(0x41f))['forEach'](_0x42e003 => {
            const _0x4562ba = _0x2511f3;
            _0x42e003[_0x4562ba(0x2ec)]('change', () => {
                const _0x28d98c = _0x4562ba;
                _0x802188[_0x42e003[_0x28d98c(0x283)][_0x28d98c(0xac)]] = _0x42e003[_0x28d98c(0x2d4)];
                _0x36b4d6();
                _0x1bd15d(Date['now']());
            });
        });
        _0x416840[_0x2511f3(0x13f)](_0x2511f3(0x185))[_0x2511f3(0x2ec)](_0x2511f3(0x9c), _0x1efa32 => {
            const _0x1cf7a9 = _0x2511f3;
            _0x1efa32[_0x1cf7a9(0x2cf)]();
            Object[_0x1cf7a9(0x26d)](_0x802188)[_0x1cf7a9(0x397)](_0x405f9f => _0x802188[_0x405f9f] = !![]);
            _0x416840[_0x1cf7a9(0x250)](_0x1cf7a9(0x41f))['forEach'](_0x294603 => {
                _0x294603['checked'] = !![];
            });
            _0x36b4d6();
            _0x1bd15d(Date[_0x1cf7a9(0x377)]());
        });
        _0x416840[_0x2511f3(0x13f)](_0x2511f3(0x34a))[_0x2511f3(0x2ec)](_0x2511f3(0x9c), _0x53eee2 => {
            const _0x5c100f = _0x2511f3;
            _0x53eee2[_0x5c100f(0x2cf)]();
            Object[_0x5c100f(0x26d)](_0x802188)['forEach'](_0x25b7e8 => _0x802188[_0x25b7e8] = ![]);
            _0x416840['querySelectorAll'](_0x5c100f(0x41f))[_0x5c100f(0x397)](_0x73c55b => {
                const _0x9baa3c = _0x5c100f;
                _0x73c55b[_0x9baa3c(0x2d4)] = ![];
            });
            _0x36b4d6();
            _0x1bd15d(Date[_0x5c100f(0x377)]());
        });
        _0x373cc9['appendChild'](_0x416840);
        const _0x311466 = document[_0x2511f3(0x1a7)](_0x2511f3(0x355));
        _0x311466[_0x2511f3(0x344)] = _0x2511f3(0x196);
        _0x311466['id'] = _0x2511f3(0x42c);
        _0x256b93[_0x2511f3(0x209)](_0x373cc9);
        _0x256b93['appendChild'](_0x311466);
        _0x401ec2[_0x2511f3(0x209)](_0x256b93);
        const _0x52b6a6 = document['createElement'](_0x2511f3(0x355));
        _0x52b6a6[_0x2511f3(0x344)] = _0x2511f3(0x21e);
        if (_0x214110[_0x2511f3(0x140)])
            _0x52b6a6[_0x2511f3(0x453)][_0x2511f3(0x493)](_0x2511f3(0x412));
        const _0x2eecec = document[_0x2511f3(0x1a7)]('div');
        _0x2eecec['id'] = _0x2511f3(0x42f);
        _0x2eecec[_0x2511f3(0x344)] = 'oslo-clock';
        const _0xf4316a = document[_0x2511f3(0x1a7)]('button');
        _0xf4316a[_0x2511f3(0x344)] = _0x2511f3(0x29c);
        _0xf4316a['innerText'] = '⚙️';
        _0xf4316a[_0x2511f3(0x19a)] = _0x2511f3(0x284);
        _0xf4316a[_0x2511f3(0x2ec)](_0x2511f3(0x9c), _0x5b99ca => {
            const _0x3f5bd6 = _0x2511f3;
            _0x5b99ca[_0x3f5bd6(0x2cf)]();
            const _0x325d9a = _0x401ec2[_0x3f5bd6(0x1b2)]('mr-settings-popup');
            if (_0x325d9a) {
                _0x325d9a[_0x3f5bd6(0x1cb)][_0x3f5bd6(0x23a)] = _0x325d9a[_0x3f5bd6(0x1cb)][_0x3f5bd6(0x23a)] === _0x3f5bd6(0x1cf) ? 'none' : _0x3f5bd6(0x1cf);
                _0x401ec2['getElementById'](_0x3f5bd6(0x40e))['value'] = _0x214110['position'];
                _0x401ec2[_0x3f5bd6(0x1b2)]('opt-scale')[_0x3f5bd6(0x1be)] = _0x214110[_0x3f5bd6(0x451)][_0x3f5bd6(0x19e)]();
                _0x401ec2[_0x3f5bd6(0x1b2)]('opt-theme')[_0x3f5bd6(0x1be)] = _0x214110[_0x3f5bd6(0x3a3)] || _0x3f5bd6(0x206);
                _0x401ec2['getElementById'](_0x3f5bd6(0x43f))[_0x3f5bd6(0x2d4)] = !!_0x214110[_0x3f5bd6(0x140)];
                _0x401ec2[_0x3f5bd6(0x1b2)]('opt-view')['value'] = _0x214110[_0x3f5bd6(0x205)] || 'bar';
            }
        });
        _0xf4316a[_0x2511f3(0x2ec)](_0x2511f3(0x9c), () => {
            const _0x4ff359 = _0x2511f3;
            _0x401ec2[_0x4ff359(0x1b2)]('mr-farm-popup')['style'][_0x4ff359(0x23a)] = _0x4ff359(0x3cc);
        });
        _0x2eecec['appendChild'](_0xf4316a);
        const _0x3f554c = document['createElement']('button');
        _0x3f554c['className'] = _0x2511f3(0x29c);
        _0x3f554c[_0x2511f3(0x1cb)]['left'] = _0x2511f3(0x331);
        _0x3f554c[_0x2511f3(0x3f4)] = '🌱';
        _0x3f554c[_0x2511f3(0x19a)] = _0x2511f3(0x2b2);
        _0x3f554c[_0x2511f3(0x2ec)](_0x2511f3(0x9c), _0x47080f => {
            const _0x400d59 = _0x2511f3;
            _0x47080f['stopPropagation']();
            const _0x5df4e1 = _0x401ec2[_0x400d59(0x1b2)](_0x400d59(0xd7));
            _0x401ec2[_0x400d59(0x1b2)]('mr-settings-popup')[_0x400d59(0x1cb)][_0x400d59(0x23a)] = 'none';
            _0x5df4e1[_0x400d59(0x1cb)][_0x400d59(0x23a)] = _0x5df4e1[_0x400d59(0x1cb)][_0x400d59(0x23a)] === _0x400d59(0x1cf) ? _0x400d59(0x3cc) : _0x400d59(0x1cf);
            _0x401ec2[_0x400d59(0x1b2)](_0x400d59(0x21f))[_0x400d59(0x1be)] = _0x214110[_0x400d59(0x3e1)] || _0x400d59(0x3fa);
            _0x401ec2[_0x400d59(0x1b2)](_0x400d59(0x353))[_0x400d59(0x1be)] = _0x214110[_0x400d59(0x181)] || 'gentle';
            _0x401ec2['getElementById'](_0x400d59(0x2f6))['value'] = _0x214110[_0x400d59(0x2ee)] || 'on';
            _0x401ec2[_0x400d59(0x1b2)]('opt-pet')['value'] = _0x214110['pet'] || _0x400d59(0x466);
        });
        _0x2eecec[_0x2511f3(0x209)](_0x3f554c);
        const _0x553366 = document['createElement']('button');
        _0x553366['className'] = _0x2511f3(0x11e);
        _0x553366['innerText'] = '—';
        _0x553366[_0x2511f3(0x19a)] = _0x2511f3(0x395);
        _0x553366['addEventListener'](_0x2511f3(0x9c), _0x2b9848 => {
            const _0x4b37d8 = _0x2511f3;
            _0x2b9848['stopPropagation']();
            _0x52b6a6[_0x4b37d8(0x453)][_0x4b37d8(0x1f3)]('minimized');
            _0x553366[_0x4b37d8(0x3f4)] = _0x52b6a6[_0x4b37d8(0x453)][_0x4b37d8(0x27b)](_0x4b37d8(0x43c)) ? '🗖' : '—';
        });
        _0x2eecec[_0x2511f3(0x209)](_0x553366);
        _0x2eecec[_0x2511f3(0x281)](_0x2511f3(0x375), '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-fill\x22\x20id=\x22mr-shift-fill\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-text\x22\x20id=\x22mr-shift-text\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-sub\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20');
        _0x52b6a6[_0x2511f3(0x209)](_0x2eecec);
        const _0xc7443a = document['createElement']('div');
        _0xc7443a[_0x2511f3(0x344)] = _0x2511f3(0x280);
        _0xc7443a['id'] = _0x2511f3(0x117);
        _0xc7443a[_0x2511f3(0x40d)] = _0x2511f3(0x22e) + _0x2511f3(0x41c) + [
            'U',
            'Z',
            'S'
        ][_0x2511f3(0x28f)](_0x23a40d => _0x2511f3(0x35a)[_0x2511f3(0x1ec)](_0x23a40d, '\x22>')[_0x2511f3(0x1ec)](_0x23a40d, _0x2511f3(0x40f)))[_0x2511f3(0x30e)]('') + _0x2511f3(0x3b3);
        _0xc7443a[_0x2511f3(0x250)](_0x2511f3(0x1b5))[_0x2511f3(0x397)](_0xb85ddf => {
            const _0x14b752 = _0x2511f3;
            const _0x3dc664 = () => _0x401ec2['querySelector'](_0x14b752(0x47e)[_0x14b752(0x1ec)](_0xb85ddf['dataset']['mini'], '\x22]'));
            [
                'click',
                _0x14b752(0xba),
                'contextmenu'
            ][_0x14b752(0x397)](_0x256f83 => _0xb85ddf['addEventListener'](_0x256f83, _0x34fe7f => {
                const _0x5ef5d1 = _0x14b752;
                _0x34fe7f[_0x5ef5d1(0x108)]();
                _0x34fe7f[_0x5ef5d1(0x2cf)]();
                const _0x389066 = _0x3dc664();
                if (_0x389066) {
                    _0xb85ddf['title'] = _0x389066[_0x5ef5d1(0x19a)];
                    _0x389066['dispatchEvent'](new MouseEvent(_0x256f83, {
                        'bubbles': !![],
                        'cancelable': !![]
                    }));
                }
            }));
            _0xb85ddf[_0x14b752(0x2ec)](_0x14b752(0x1d9), () => {
                const _0x184cdc = _0x14b752;
                const _0x10725b = _0x3dc664();
                if (_0x10725b)
                    _0xb85ddf[_0x184cdc(0x19a)] = _0x10725b['title'];
            });
        });
        _0xc7443a[_0x2511f3(0x13f)]('.mini-gear')[_0x2511f3(0x2ec)](_0x2511f3(0x9c), _0x7af8ff => {
            const _0xa6a368 = _0x2511f3;
            _0x7af8ff['stopPropagation']();
            _0xf4316a[_0xa6a368(0x9c)]();
        });
        _0x52b6a6[_0x2511f3(0x209)](_0xc7443a);
        let _0xb143a0 = null;
        _0x52b6a6['addEventListener'](_0x2511f3(0x1d9), () => {
            const _0x398c3d = _0x2511f3;
            clearTimeout(_0xb143a0);
            _0x52b6a6[_0x398c3d(0x453)][_0x398c3d(0x493)](_0x398c3d(0x12b));
        });
        const _0x5b0cc9 = () => {
            const _0x57e831 = _0x2511f3;
            const _0x2d73fc = _0x401ec2 && _0x401ec2[_0x57e831(0x1b2)](_0x57e831(0x2d9));
            if (_0x2d73fc && _0x2d73fc['style']['display'] === _0x57e831(0x1cf)) {
                _0xb143a0 = setTimeout(_0x5b0cc9, 0x1f4);
                return;
            }
            if (!_0x52b6a6[_0x57e831(0x269)](_0x57e831(0x3a5)))
                _0x52b6a6[_0x57e831(0x453)][_0x57e831(0x426)](_0x57e831(0x12b));
        };
        _0x52b6a6[_0x2511f3(0x2ec)](_0x2511f3(0xf4), () => {
            clearTimeout(_0xb143a0);
            _0xb143a0 = setTimeout(_0x5b0cc9, 0x1f4);
        });
        const _0xf7f475 = document[_0x2511f3(0x1a7)]('div');
        _0xf7f475[_0x2511f3(0x344)] = 'info-zone';
        const _0x302157 = document[_0x2511f3(0x1a7)](_0x2511f3(0x355));
        _0x302157[_0x2511f3(0x344)] = 'stat-left';
        _0x302157['innerHTML'] = _0x2511f3(0xeb);
        const _0xc3afd = document[_0x2511f3(0x1a7)]('div');
        _0xc3afd['id'] = _0x2511f3(0x486);
        _0xc3afd[_0x2511f3(0x344)] = _0x2511f3(0x3cd);
        _0xc3afd[_0x2511f3(0x3f4)] = _0x2511f3(0x366);
        _0x302157[_0x2511f3(0x209)](_0xc3afd);
        _0xf7f475[_0x2511f3(0x209)](_0x302157);
        const _0x3f1014 = document[_0x2511f3(0x1a7)](_0x2511f3(0x355));
        _0x3f1014[_0x2511f3(0x344)] = _0x2511f3(0x2d1);
        _0x3f1014[_0x2511f3(0x40d)] = _0x2511f3(0x482);
        const _0x3ac9fe = document[_0x2511f3(0x1a7)](_0x2511f3(0x355));
        _0x3ac9fe['id'] = 'mr-gap';
        _0x3ac9fe[_0x2511f3(0x344)] = _0x2511f3(0x3f1);
        _0x3ac9fe['title'] = _0x2511f3(0x445);
        _0x3ac9fe[_0x2511f3(0x3f4)] = '--';
        _0x3ac9fe[_0x2511f3(0x2ec)](_0x2511f3(0x9c), _0x2e4d95 => {
            const _0x92728 = _0x2511f3;
            _0x2e4d95['stopPropagation']();
            _0x3ac9fe[_0x92728(0x453)]['toggle'](_0x92728(0x455));
        });
        _0x3f1014[_0x2511f3(0x209)](_0x3ac9fe);
        _0xf7f475['appendChild'](_0x3f1014);
        _0x52b6a6[_0x2511f3(0x209)](_0xf7f475);
        const _0x13da9d = document[_0x2511f3(0x1a7)](_0x2511f3(0x355));
        _0x13da9d[_0x2511f3(0x344)] = _0x2511f3(0x392);
        _0x13da9d[_0x2511f3(0x19a)] = _0x214110[_0x2511f3(0x140)] ? _0x2511f3(0x3b2) : _0x2511f3(0x3ef);
        _0x13da9d[_0x2511f3(0x40d)] = _0x2511f3(0x258);
        const _0x5cafa0 = (_0x4fb80c = ![]) => {
            const _0x1a3689 = _0x2511f3;
            if (_0x214110[_0x1a3689(0x140)])
                return;
            if (_0x4fb80c || _0x52b6a6[_0x1a3689(0x453)][_0x1a3689(0x27b)](_0x1a3689(0x412))) {
                _0x52b6a6[_0x1a3689(0x453)][_0x1a3689(0x426)]('zoomed');
                if (_0x2a7dec) {
                    clearTimeout(_0x2a7dec);
                    _0x2a7dec = null;
                }
            } else {
                _0x52b6a6[_0x1a3689(0x453)][_0x1a3689(0x493)](_0x1a3689(0x412));
                if (_0x2a7dec)
                    clearTimeout(_0x2a7dec);
                _0x2a7dec = setTimeout(() => {
                    _0x5cafa0(!![]);
                }, 0x1b58);
            }
        };
        _0x13da9d[_0x2511f3(0x2ec)](_0x2511f3(0x9c), _0x809ba6 => {
            _0x809ba6['stopPropagation']();
            _0x5cafa0();
        });
        _0x52b6a6['appendChild'](_0x13da9d);
        const _0x475d5a = document[_0x2511f3(0x1a7)]('div');
        _0x475d5a[_0x2511f3(0x344)] = _0x2511f3(0x279);
        _0x475d5a['id'] = _0x2511f3(0x3ff);
        _0x475d5a[_0x2511f3(0x2ec)](_0x2511f3(0x9c), _0xf05c4b => {
            const _0x124ed4 = _0x2511f3;
            const _0x9a1bcc = _0xf05c4b[_0x124ed4(0x34b)]['closest'] && _0xf05c4b[_0x124ed4(0x34b)][_0x124ed4(0x1a9)]('.farm-plant');
            if (_0x9a1bcc && _0x214110[_0x124ed4(0x2ee)] !== _0x124ed4(0x347)) {
                _0xf05c4b[_0x124ed4(0x2cf)]();
                _0x12a324(_0x9a1bcc);
            }
        });
        _0x52b6a6[_0x2511f3(0x209)](_0x475d5a);
        const _0x4932b1 = document[_0x2511f3(0x1a7)](_0x2511f3(0x355));
        _0x4932b1[_0x2511f3(0x344)] = _0x2511f3(0xda);
        const _0x3515e6 = _0x1abffc('U', 'Left-Click:\x20Open\x20Full\x20|\x20Right-Click:\x20Open\x20Client\x20Tag', () => _0x59eb52(_0x2511f3(0x203), ![]), () => _0x330de1('U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery', ![]), () => _0x59eb52(_0x2511f3(0x203), !![]));
        const _0x18437f = _0x1abffc('Z', _0x2511f3(0x44c), () => _0x59eb52(_0x2511f3(0x3e4), ![]), () => _0x330de1(_0x2511f3(0x3e4), ![]), () => _0x59eb52(_0x2511f3(0x3e4), !![]));
        const _0x5c8b9d = _0x1abffc('S', _0x2511f3(0x170), _0x387717, _0x2c18da);
        _0x4932b1[_0x2511f3(0x209)](_0x3515e6);
        _0x4932b1[_0x2511f3(0x209)](_0x18437f);
        _0x4932b1[_0x2511f3(0x209)](_0x5c8b9d);
        _0x52b6a6['appendChild'](_0x4932b1);
        const _0x5cf077 = document[_0x2511f3(0x1a7)](_0x2511f3(0x355));
        _0x5cf077[_0x2511f3(0x344)] = _0x2511f3(0x178);
        _0x5cf077['id'] = _0x2511f3(0x2d9);
        _0x5cf077[_0x2511f3(0x40d)] = _0x2511f3(0x3d1);
        _0x401ec2[_0x2511f3(0x209)](_0x5cf077);
        const _0x465ccf = document[_0x2511f3(0x1a7)]('div');
        _0x465ccf[_0x2511f3(0x344)] = _0x2511f3(0x178);
        _0x465ccf['id'] = _0x2511f3(0xd7);
        _0x465ccf[_0x2511f3(0x40d)] = '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22settings-content\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Cây\x20trồng\x20(Farm\x20Game):</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-crop\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22sunflower\x22>🌻\x20Hướng\x20dương\x20(Mặc\x20định)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22rice\x22>🌾\x20Lúa</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22tomato\x22>🍅\x20Cà\x20chua</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22apple\x22>🍎\x20Táo</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22corn\x22>🌽\x20Ngô</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22strawberry\x22>🍓\x20Dâu\x20tây</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22banana\x22>🍌\x20Chuối</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22coffee\x22>☕\x20Cà\x20phê</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22sakura\x22>🌸\x20Hoa\x20anh\x20đào</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Chuyển\x20động\x20(Farm\x20Game):</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-motion\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22off\x22>Tắt</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22gentle\x22>Nhẹ\x20(Mặc\x20định)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22lively\x22>Sinh\x20động</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Trò\x20vui\x20(tưới,\x20rung\x20cây,\x20bắt\x20sâu):</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-fun\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22on\x22>Bật\x20(Mặc\x20định)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22off\x22>Tắt</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Vật\x20nuôi:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-pet\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20'[_0x2511f3(0x1ec)](Object[_0x2511f3(0x371)](_0x4b0f61)[_0x2511f3(0x28f)](([_0x2963fd, _0x5e4de0]) => '<option\x20value=\x22'['concat'](_0x2963fd, '\x22>')['concat'](_0x5e4de0, _0x2511f3(0x159)))[_0x2511f3(0x30e)](''), _0x2511f3(0x3c2));
        _0x465ccf[_0x2511f3(0x2ec)]('click', _0x1382b6 => _0x1382b6[_0x2511f3(0x2cf)]());
        _0x465ccf[_0x2511f3(0x1cb)][_0x2511f3(0x1d6)] = _0x214110[_0x2511f3(0x34f)] === _0x2511f3(0x1d6) ? '0' : _0x2511f3(0x102);
        _0x465ccf['style']['right'] = _0x214110[_0x2511f3(0x34f)] === _0x2511f3(0x1d6) ? 'auto' : '0';
        _0x401ec2[_0x2511f3(0x209)](_0x465ccf);
        _0x401ec2[_0x2511f3(0x209)](_0x52b6a6);
        if (_0x214110[_0x2511f3(0x34f)] === _0x2511f3(0x1d6)) {
            _0x5cf077['style']['right'] = _0x2511f3(0x102);
            _0x5cf077[_0x2511f3(0x1cb)][_0x2511f3(0x1d6)] = '0';
        } else {
            _0x5cf077['style'][_0x2511f3(0x1d6)] = 'auto';
            _0x5cf077[_0x2511f3(0x1cb)][_0x2511f3(0x260)] = '0';
        }
        _0x401ec2[_0x2511f3(0x1b2)](_0x2511f3(0x370))['addEventListener'](_0x2511f3(0x9c), _0x656408 => {
            const _0x4f3bb2 = _0x2511f3;
            _0x656408['stopPropagation']();
            const _0x12d064 = _0x401ec2[_0x4f3bb2(0x1b2)]('opt-pos')[_0x4f3bb2(0x1be)];
            const _0x5c3998 = parseFloat(_0x401ec2['getElementById'](_0x4f3bb2(0x12a))[_0x4f3bb2(0x1be)]);
            const _0x2bdf66 = _0x401ec2[_0x4f3bb2(0x1b2)](_0x4f3bb2(0x43f))[_0x4f3bb2(0x2d4)];
            const _0x116ff4 = _0x401ec2[_0x4f3bb2(0x1b2)](_0x4f3bb2(0x2fb))[_0x4f3bb2(0x1be)];
            _0x401ec2[_0x4f3bb2(0x1b2)]('mr-settings-popup')[_0x4f3bb2(0x1cb)][_0x4f3bb2(0x23a)] = _0x4f3bb2(0x3cc);
            _0x462ea4({
                'position': _0x12d064,
                'scale': _0x5c3998,
                'alwaysExpand': _0x2bdf66,
                'theme': _0x116ff4,
                'view': _0x401ec2[_0x4f3bb2(0x1b2)](_0x4f3bb2(0x423))['value']
            });
        });
        _0x401ec2[_0x2511f3(0x1b2)](_0x2511f3(0x36b))[_0x2511f3(0x2ec)](_0x2511f3(0x9c), _0x3c0ab4 => {
            const _0x51c1df = _0x2511f3;
            _0x3c0ab4[_0x51c1df(0x2cf)]();
            _0x465ccf[_0x51c1df(0x1cb)][_0x51c1df(0x23a)] = _0x51c1df(0x3cc);
            _0x462ea4({
                'crop': _0x401ec2[_0x51c1df(0x1b2)]('opt-crop')['value'],
                'motion': _0x401ec2[_0x51c1df(0x1b2)](_0x51c1df(0x353))[_0x51c1df(0x1be)],
                'fun': _0x401ec2[_0x51c1df(0x1b2)](_0x51c1df(0x2f6))['value'],
                'pet': _0x401ec2[_0x51c1df(0x1b2)]('opt-pet')[_0x51c1df(0x1be)]
            });
        });
        _0x401ec2['getElementById'](_0x2511f3(0x2c8))['addEventListener'](_0x2511f3(0x9c), _0x5844e3 => {
            const _0x277388 = _0x2511f3;
            _0x5844e3['stopPropagation']();
            _0x465ccf['style']['display'] = _0x277388(0x3cc);
        });
        _0x401ec2[_0x2511f3(0x1b2)](_0x2511f3(0x211))[_0x2511f3(0x2ec)]('click', _0x2dfaca => {
            const _0x2a99c7 = _0x2511f3;
            _0x2dfaca[_0x2a99c7(0x2cf)]();
            _0x401ec2[_0x2a99c7(0x1b2)](_0x2a99c7(0x2d9))['style'][_0x2a99c7(0x23a)] = _0x2a99c7(0x3cc);
        });
        _0x401ec2[_0x2511f3(0x1b2)](_0x2511f3(0xef))[_0x2511f3(0x2ec)]('click', _0x23a101 => _0x23a101[_0x2511f3(0x2cf)]());
    }
    function _0x1abffc(_0x59803c, _0x5b0931, _0x307e14, _0x59b1a8, _0x4fa80e = null) {
        const _0x310ccb = _0x1b2a41;
        const _0x27f9e7 = document[_0x310ccb(0x1a7)](_0x310ccb(0xd1));
        _0x27f9e7[_0x310ccb(0x344)] = _0x310ccb(0x20f);
        _0x27f9e7[_0x310ccb(0x40d)] = _0x59803c;
        _0x27f9e7[_0x310ccb(0x283)]['key'] = _0x59803c;
        _0x27f9e7['title'] = ''[_0x310ccb(0x1ec)](_0x5b0931, _0x310ccb(0x1cd))['concat'](_0x59803c, _0x310ccb(0x2ff))[_0x310ccb(0x1ec)](_0x4fa80e ? ',\x20Alt+Shift+'[_0x310ccb(0x1ec)](_0x59803c, _0x310ccb(0x48a)) : '');
        let _0x2ef06f = null;
        _0x27f9e7[_0x310ccb(0x2ec)](_0x310ccb(0x9c), _0x24f492 => {
            _0x24f492['stopPropagation']();
            _0x24f492['preventDefault']();
            if (_0x2ef06f)
                clearTimeout(_0x2ef06f);
            _0x2ef06f = setTimeout(() => {
                _0x307e14();
            }, 0xfa);
        });
        _0x27f9e7[_0x310ccb(0x2ec)](_0x310ccb(0xba), _0x2ac563 => {
            const _0x5c816e = _0x310ccb;
            _0x2ac563[_0x5c816e(0x2cf)]();
            _0x2ac563[_0x5c816e(0x108)]();
            if (_0x2ef06f)
                clearTimeout(_0x2ef06f);
            _0x59b1a8();
        });
        if (_0x4fa80e) {
            _0x27f9e7[_0x310ccb(0x2ec)](_0x310ccb(0x476), _0x230166 => {
                const _0x1b933e = _0x310ccb;
                _0x230166[_0x1b933e(0x2cf)]();
                _0x230166[_0x1b933e(0x108)]();
                _0x4fa80e();
            });
        }
        return _0x27f9e7;
    }
    function _0x23fed3(_0x2bbe9c, _0x515058 = ![]) {
        const _0x4b86c9 = _0x1b2a41;
        if (!_0x4c4567)
            return null;
        let _0x90d39e = [_0x2bbe9c];
        const _0x887465 = _0x284af3(_0x4c4567);
        _0x90d39e[_0x4b86c9(0xec)](_0x887465[_0x4b86c9(0x3c7)]);
        _0x90d39e[_0x4b86c9(0xec)](_0x887465[_0x4b86c9(0x1a0)]);
        _0x90d39e['push'](_0x887465[_0x4b86c9(0x21b)]);
        if (_0x260826)
            _0x90d39e['push'](_0x260826);
        if (_0xaf74c3 && !_0x515058)
            _0x90d39e[_0x4b86c9(0xec)](_0xaf74c3);
        return _0x90d39e[_0x4b86c9(0x30e)]('\x5c');
    }
    function _0x59eb52(_0x178743, _0xba1ddb = ![]) {
        const _0x5b86e2 = _0x1b2a41;
        const _0x38c0cd = _0x23fed3(_0x178743, _0xba1ddb);
        if (!_0x38c0cd)
            return;
        const _0x2b294f = /OPR\//i['test'](navigator['userAgent']) || /Opera/i[_0x5b86e2(0x43d)](navigator[_0x5b86e2(0x208)]);
        if (_0x2b294f) {
            const _0xbee627 = document[_0x5b86e2(0x1a7)]('a');
            _0xbee627[_0x5b86e2(0x2fd)] = _0x5b86e2(0x227) + encodeURIComponent(_0x38c0cd);
            _0xbee627[_0x5b86e2(0x34b)] = '_blank';
            _0xbee627['rel'] = _0x5b86e2(0x468);
            document[_0x5b86e2(0x47a)][_0x5b86e2(0x209)](_0xbee627);
            _0xbee627[_0x5b86e2(0x9c)]();
            setTimeout(() => _0xbee627[_0x5b86e2(0x426)](), 0x1f4);
        } else {
            let _0x41834e = document[_0x5b86e2(0x1b2)]('mr-folder-iframe');
            if (!_0x41834e) {
                _0x41834e = document[_0x5b86e2(0x1a7)](_0x5b86e2(0x23d));
                _0x41834e['id'] = _0x5b86e2(0x2b7);
                _0x41834e[_0x5b86e2(0x1cb)][_0x5b86e2(0x23a)] = _0x5b86e2(0x3cc);
                document[_0x5b86e2(0x47a)][_0x5b86e2(0x209)](_0x41834e);
            }
            _0x41834e['src'] = 'about:blank';
            setTimeout(() => {
                const _0x4cd284 = _0x5b86e2;
                _0x41834e['src'] = _0x4cd284(0x227) + encodeURIComponent(_0x38c0cd);
            }, 0x32);
        }
        _0x2a0d0a('Opening\x20folder...');
    }
    function _0x330de1(_0x58a038, _0x5349b7 = ![]) {
        const _0x22140c = _0x1b2a41;
        const _0x1f560d = _0x23fed3(_0x58a038, _0x5349b7);
        if (_0x1f560d) {
            navigator['clipboard'][_0x22140c(0x1b0)](_0x1f560d)[_0x22140c(0xb4)](() => _0x2a0d0a(_0x22140c(0x3d9)));
        }
    }
    function _0x387717() {
        const _0x15d21d = _0x1b2a41;
        let _0x4154ff = _0x15d21d(0x443);
        let _0xd915cd = '🟢';
        if (_0x1a36b6) {
            const _0x586691 = _0x284af3(_0x1a36b6);
            let _0x4dfb53 = Math['floor']((_0x1a36b6['getTime']() - Date[_0x15d21d(0x377)]()) / 0xea60);
            let _0x55b4c3 = _0x4dfb53 < 0x0 ? 0x0 : _0x4dfb53;
            let _0x4a38dc = Math[_0x15d21d(0x396)](_0x55b4c3 / 0x3c);
            let _0x3f089f = _0x55b4c3 % 0x3c;
            let _0x3b73ac = '('[_0x15d21d(0x1ec)](_0x4a38dc > 0x0 ? _0x4a38dc + 'h\x20' : '')['concat'](_0x3f089f, _0x15d21d(0x1f7));
            if (_0x55b4c3 > 0x3c)
                _0xd915cd = '🟢';
            else if (_0x55b4c3 > 0x1e)
                _0xd915cd = '🟡';
            else
                _0xd915cd = '🔴';
            _0x4154ff = ''[_0x15d21d(0x1ec)](_0x586691['hour'], ':')[_0x15d21d(0x1ec)](_0x586691[_0x15d21d(0x2f3)], '\x20')[_0x15d21d(0x1ec)](_0x3b73ac);
        }
        navigator[_0x15d21d(0x478)][_0x15d21d(0x1b0)](''[_0x15d21d(0x1ec)](location[_0x15d21d(0x2fd)], _0x15d21d(0x475))['concat'](_0x4154ff, '\x20')[_0x15d21d(0x1ec)](_0xd915cd))['then'](() => _0x2a0d0a(_0x15d21d(0x3ed)));
    }
    function _0x2c18da() {
        const _0x136aad = _0x1b2a41;
        const _0x34aed5 = _0x260826 ? _0x260826 : _0x136aad(0x443);
        let _0x152f40 = 'N/A', _0x52a14e = _0x136aad(0x443), _0x88dfc = '🟢';
        if (_0x1a36b6) {
            const _0x4d3f6d = _0x284af3(_0x1a36b6);
            let _0x49e154 = Math['floor']((_0x1a36b6[_0x136aad(0xdb)]() - Date[_0x136aad(0x377)]()) / 0xea60);
            let _0x30f43e = _0x49e154 < 0x0 ? 0x0 : _0x49e154;
            let _0x5411f9 = Math['floor'](_0x30f43e / 0x3c);
            let _0x423e6e = _0x30f43e % 0x3c;
            let _0x1fcccf = '('['concat'](_0x5411f9 > 0x0 ? _0x5411f9 + 'h\x20' : '')[_0x136aad(0x1ec)](_0x423e6e, 'm\x20remaining)');
            let _0x2260f6 = _0x136aad(0x364)[_0x136aad(0x1ec)](_0x5411f9 > 0x0 ? _0x5411f9 + 'h\x20' : '')[_0x136aad(0x1ec)](_0x423e6e, _0x136aad(0x380));
            if (_0x30f43e > 0x3c)
                _0x88dfc = '🟢';
            else if (_0x30f43e > 0x1e)
                _0x88dfc = '🟡';
            else
                _0x88dfc = '🔴';
            _0x152f40 = ''['concat'](_0x4d3f6d['hour'], ':')[_0x136aad(0x1ec)](_0x4d3f6d[_0x136aad(0x2f3)], '\x20')[_0x136aad(0x1ec)](_0x1fcccf, ',\x20')[_0x136aad(0x1ec)](_0x4d3f6d[_0x136aad(0x21b)], '/')['concat'](_0x4d3f6d[_0x136aad(0x1a0)], '/')[_0x136aad(0x1ec)](_0x4d3f6d['year']);
            _0x52a14e = ''[_0x136aad(0x1ec)](_0x4d3f6d[_0x136aad(0x98)], ':')[_0x136aad(0x1ec)](_0x4d3f6d[_0x136aad(0x2f3)], '\x20')[_0x136aad(0x1ec)](_0x2260f6, ',\x20')[_0x136aad(0x1ec)](_0x4d3f6d['day'], '/')['concat'](_0x4d3f6d['month'], '/')[_0x136aad(0x1ec)](_0x4d3f6d['year']);
        }
        const _0x402f19 = _0x136aad(0x179)[_0x136aad(0x1ec)](_0x446b4d, ',\x0aCould\x20you\x20please\x20help\x20with\x20this\x20QC2?\x0a•\x20')[_0x136aad(0x1ec)](location[_0x136aad(0x2fd)], ',\x20')[_0x136aad(0x1ec)](_0x34aed5, _0x136aad(0x158))[_0x136aad(0x1ec)](_0x152f40, '\x20')[_0x136aad(0x1ec)](_0x88dfc, _0x136aad(0x3db));
        const _0x2641b8 = _0x136aad(0x179)[_0x136aad(0x1ec)](_0x446b4d, _0x136aad(0x285))[_0x136aad(0x1ec)](location[_0x136aad(0x2fd)], '\x22>')[_0x136aad(0x1ec)](location[_0x136aad(0x2fd)], _0x136aad(0x325))[_0x136aad(0x1ec)](_0x34aed5, '<br>•\x20Deadline:\x20')[_0x136aad(0x1ec)](_0x52a14e, '\x20')[_0x136aad(0x1ec)](_0x88dfc, _0x136aad(0x1f0));
        try {
            const _0x31f33e = new ClipboardItem({
                'text/plain': new Blob([_0x402f19], { 'type': _0x136aad(0xae) }),
                'text/html': new Blob([_0x2641b8], { 'type': _0x136aad(0x3f3) })
            });
            navigator[_0x136aad(0x478)][_0x136aad(0x361)]([_0x31f33e])[_0x136aad(0xb4)](() => _0x2a0d0a('Copied\x20Full\x20Slack!'));
        } catch (_0x102f42) {
            navigator[_0x136aad(0x478)]['writeText'](_0x402f19);
            _0x2a0d0a(_0x136aad(0x1bd));
        }
    }
    function _0x2a0d0a(_0x332224) {
        const _0x4d6f58 = _0x1b2a41;
        if (!_0x401ec2)
            return;
        let _0x39609f = document[_0x4d6f58(0x1a7)](_0x4d6f58(0x355));
        _0x39609f['innerText'] = _0x332224;
        _0x39609f[_0x4d6f58(0x1cb)][_0x4d6f58(0x218)] = 'position:\x20absolute;\x20bottom:\x20-30px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20background:\x20var(--btn-slack-bg);\x20color:\x20var(--btn-slack-text);\x20font-size:\x2010px;\x20padding:\x204px\x208px;\x20border-radius:\x204px;\x20opacity:\x200;\x20transition:\x20all\x200.3s;\x20white-space:\x20nowrap;\x20pointer-events:\x20none;\x20z-index:\x2010;';
        _0x401ec2[_0x4d6f58(0x209)](_0x39609f);
        setTimeout(() => {
            const _0x44b5ad = _0x4d6f58;
            _0x39609f[_0x44b5ad(0x1cb)][_0x44b5ad(0x312)] = _0x44b5ad(0x95);
            _0x39609f[_0x44b5ad(0x1cb)][_0x44b5ad(0x172)] = '1';
        }, 0xa);
        setTimeout(() => {
            const _0x133909 = _0x4d6f58;
            _0x39609f[_0x133909(0x1cb)][_0x133909(0x172)] = '0';
            _0x39609f[_0x133909(0x1cb)][_0x133909(0x312)] = '-30px';
            setTimeout(() => _0x39609f[_0x133909(0x426)](), 0x12c);
        }, 0x7d0);
    }
    function _0x33bdc3(_0x133a2d) {
        const _0x69b302 = _0x1b2a41;
        if (_0x4a9497[_0x69b302(0x234)] === _0x133a2d) {
            let _0x45abee = document[_0x69b302(0x13f)](_0x69b302(0x194));
            if (_0x45abee && _0x45abee[_0x69b302(0x2fd)] === _0x4a9497[_0x69b302(0x46e)])
                return;
        }
        const _0x5bdeb8 = document['createElement'](_0x69b302(0x10d));
        _0x5bdeb8[_0x69b302(0x254)] = 0x40;
        _0x5bdeb8['width'] = 0x40;
        const _0xd67369 = _0x5bdeb8[_0x69b302(0xa6)]('2d');
        _0xd67369['font'] = _0x69b302(0x3dd);
        _0xd67369[_0x69b302(0x365)](_0x133a2d, 0x0, 0x37);
        const _0x4b04c7 = _0x5bdeb8[_0x69b302(0x3bd)]();
        let _0x4c70de = document['querySelector']('link[rel*=\x27icon\x27]');
        if (!_0x4c70de) {
            _0x4c70de = document['createElement'](_0x69b302(0x321));
            _0x4c70de[_0x69b302(0x431)] = _0x69b302(0x29f);
            document[_0x69b302(0x3d4)][_0x69b302(0x209)](_0x4c70de);
        }
        _0x4c70de['type'] = _0x69b302(0xe0);
        _0x4c70de[_0x69b302(0x2fd)] = _0x4b04c7;
        _0x4a9497[_0x69b302(0x234)] = _0x133a2d;
        _0x4a9497[_0x69b302(0x46e)] = _0x4b04c7;
    }
    function _0x170885() {
        const _0x4b3030 = _0x1b2a41;
        if (_0x4a9497[_0x4b3030(0x234)] === 'reset')
            return;
        let _0x3f2282 = document[_0x4b3030(0x13f)](_0x4b3030(0x194));
        if (_0x3f2282)
            _0x3f2282[_0x4b3030(0x2fd)] = '/favicon.ico';
        _0x4a9497['emoji'] = 'reset';
        _0x4a9497[_0x4b3030(0x46e)] = _0x4b3030(0x226);
    }
    function _0x251291(_0x3d202e, _0x464a89) {
        const _0x4f1747 = _0x1b2a41;
        const _0x2947f3 = _0x260826 ? '['[_0x4f1747(0x1ec)](_0x260826, ']\x20') : '';
        const _0x1f55a7 = _0xaf74c3 ? _0xaf74c3 : _0x4f1747(0x443);
        GM_notification({
            'title': ''['concat'](_0x464a89, _0x4f1747(0x2b9))[_0x4f1747(0x1ec)](_0x3d202e, 'm!'),
            'text': _0x4f1747(0x3a0)['concat'](_0x2947f3)[_0x4f1747(0x1ec)](_0x1f55a7, _0x4f1747(0x3e5))[_0x4f1747(0x1ec)](_0x21cd16, '\x20|\x20QC2:\x20')[_0x4f1747(0x1ec)](_0x446b4d),
            'timeout': 0x2710
        });
    }
    function _0x2ea0cf(_0x1d0015) {
        const _0x51b999 = _0x1b2a41;
        if (!_0x401ec2)
            return;
        const _0x3b4bdc = _0x401ec2[_0x51b999(0x13f)]('.progress-container');
        const _0x366e71 = _0x401ec2[_0x51b999(0x1b2)](_0x51b999(0x490));
        const _0x4aa1d6 = _0x401ec2[_0x51b999(0x1b2)](_0x51b999(0x3f6));
        const _0x1f7871 = _0x401ec2[_0x51b999(0x1b2)](_0x51b999(0xc5));
        const _0x412430 = _0x401ec2[_0x51b999(0x1b2)]('mr-fill-2');
        const _0x235a29 = _0x401ec2['getElementById'](_0x51b999(0x25c));
        const _0x16d9a6 = _0x401ec2[_0x51b999(0x1b2)](_0x51b999(0x261));
        const _0x1430b9 = _0x401ec2[_0x51b999(0x1b2)](_0x51b999(0xe7));
        const _0x1d4cc1 = _0x401ec2[_0x51b999(0x1b2)]('lbl-deadline');
        if (!_0x1f7871 || !_0x3b4bdc)
            return;
        if (!_0x1a36b6 || !_0xc633fe || !_0x1d0015) {
            _0x1f7871[_0x51b999(0x1cb)][_0x51b999(0x216)] = '0%';
            _0x412430['style'][_0x51b999(0x216)] = '0%';
            _0x3b4bdc[_0x51b999(0x1cb)][_0x51b999(0x23a)] = _0x51b999(0x1cf);
            return;
        }
        const _0x250915 = _0x1a36b6[_0x51b999(0xdb)]();
        const _0x4f1480 = _0xc633fe[_0x51b999(0xdb)]();
        const _0x53394c = _0x1d0015;
        if (_0x1430b9) {
            const _0x1e7b41 = _0x284af3(_0xc633fe);
            _0x1430b9['innerText'] = ''[_0x51b999(0x1ec)](_0x1e7b41[_0x51b999(0x98)], ':')['concat'](_0x1e7b41[_0x51b999(0x2f3)]);
        }
        if (_0x1d4cc1) {
            const _0x3c8875 = _0x284af3(_0x1a36b6);
            _0x1d4cc1['innerText'] = ''['concat'](_0x3c8875[_0x51b999(0x98)], ':')['concat'](_0x3c8875[_0x51b999(0x2f3)]);
        }
        const _0x1be540 = Math[_0x51b999(0x396)]((_0x250915 - _0x53394c) / 0xea60);
        const _0x3c0e58 = Math[_0x51b999(0x396)]((_0x4f1480 - _0x53394c) / 0xea60);
        if (_0x1be540 < 0x0) {
            _0x3b4bdc[_0x51b999(0x1cb)][_0x51b999(0x23a)] = _0x51b999(0x3cc);
            return;
        } else {
            _0x3b4bdc[_0x51b999(0x1cb)][_0x51b999(0x23a)] = _0x51b999(0x1cf);
        }
        if (_0x235a29 && _0x16d9a6) {
            _0x235a29['innerText'] = _0x3c0e58 >= 0x0 ? _0x54ec83(_0x3c0e58) : 'Overdue\x20' + _0x54ec83(Math[_0x51b999(0x32d)](_0x3c0e58));
            _0x16d9a6[_0x51b999(0x3f4)] = _0x54ec83(_0x1be540);
        }
        let _0x578f1f = _0x2955c2 === !![];
        if (!_0x578f1f && _0x4c4567 && _0x1a36b6) {
            const _0x59960f = (_0x1a36b6[_0x51b999(0xdb)]() - _0x4c4567[_0x51b999(0xdb)]()) / 0x36ee80;
            if (_0x59960f >= 23.9) {
                _0x578f1f = !![];
            }
        }
        const _0x2db17e = 0x36ee80;
        const _0x3fb43d = Math[_0x51b999(0x187)](_0x47e17b || _0x4f1480, _0x4f1480);
        const _0x3ab009 = Math[_0x51b999(0x244)](0x1, Math[_0x51b999(0x34e)]((_0x250915 - _0x3fb43d - _0x2db17e) / (0x18 * _0x2db17e)));
        if (_0x3ab009 > 0x1 || _0x4f1480 < _0x250915 - 0xc * _0x2db17e)
            _0x578f1f = !![];
        const _0x3533dd = _0x3ab009 * 0xc * _0x2db17e;
        const _0x422c84 = _0x3ab009 * 0xc;
        let _0x4a92e9, _0x187741, _0x4b984c, _0xc161ed;
        if (_0x578f1f) {
            _0x4aa1d6[_0x51b999(0x1cb)][_0x51b999(0x23a)] = _0x51b999(0x1cf);
            _0x366e71[_0x51b999(0x19a)] = ''[_0x51b999(0x1ec)](_0x422c84 * 0x2, _0x51b999(0x293))[_0x51b999(0x1ec)](_0x422c84, 'h\x20before\x20Deadline');
            _0x4aa1d6[_0x51b999(0x19a)] = ''[_0x51b999(0x1ec)](_0x422c84, _0x51b999(0xf2));
            _0x4a92e9 = _0x250915 - 0x2 * _0x3533dd;
            _0x187741 = _0x250915 - _0x3533dd;
            _0x4b984c = _0x250915 - _0x3533dd;
            _0xc161ed = _0x250915;
            let _0x1d9f27 = (_0x53394c - _0x4a92e9) / _0x3533dd * 0x64;
            _0x1f7871[_0x51b999(0x1cb)][_0x51b999(0x216)] = ''[_0x51b999(0x1ec)](Math[_0x51b999(0x244)](0x0, Math[_0x51b999(0x187)](0x64, _0x1d9f27)), '%');
            let _0x517e34 = (_0x53394c - _0x4b984c) / _0x3533dd * 0x64;
            _0x412430['style'][_0x51b999(0x216)] = ''[_0x51b999(0x1ec)](Math[_0x51b999(0x244)](0x0, Math[_0x51b999(0x187)](0x64, _0x517e34)), '%');
        } else {
            _0x4aa1d6[_0x51b999(0x1cb)]['display'] = _0x51b999(0x3cc);
            _0x366e71[_0x51b999(0x19a)] = '12h\x20->\x200h\x20before\x20Deadline';
            _0x4a92e9 = _0x250915 - _0x3533dd;
            _0x187741 = _0x250915;
            _0x4b984c = null;
            _0xc161ed = null;
            let _0x5418ce = (_0x53394c - _0x4a92e9) / _0x3533dd * 0x64;
            _0x1f7871[_0x51b999(0x1cb)][_0x51b999(0x216)] = ''[_0x51b999(0x1ec)](Math['max'](0x0, Math[_0x51b999(0x187)](0x64, _0x5418ce)), '%');
            _0x412430[_0x51b999(0x1cb)][_0x51b999(0x216)] = '0%';
        }
        function _0x2db39f(_0x16ecd7, _0x192e04) {
            const _0x22f51c = _0x51b999;
            const _0x437f9e = _0x401ec2['getElementById'](_0x16ecd7);
            if (!_0x437f9e)
                return;
            if (_0x192e04 >= _0x4a92e9 && _0x192e04 <= _0x187741) {
                _0x366e71[_0x22f51c(0x209)](_0x437f9e);
                _0x437f9e[_0x22f51c(0x1cb)][_0x22f51c(0x23a)] = _0x22f51c(0x1cf);
                _0x437f9e[_0x22f51c(0x1cb)][_0x22f51c(0x1d6)] = ''[_0x22f51c(0x1ec)]((_0x192e04 - _0x4a92e9) / _0x3533dd * 0x64, '%');
            } else if (_0x578f1f && _0x192e04 > _0x4b984c && _0x192e04 <= _0xc161ed) {
                _0x4aa1d6[_0x22f51c(0x209)](_0x437f9e);
                _0x437f9e[_0x22f51c(0x1cb)]['display'] = _0x22f51c(0x1cf);
                _0x437f9e['style']['left'] = ''[_0x22f51c(0x1ec)]((_0x192e04 - _0x4b984c) / _0x3533dd * 0x64, '%');
            } else {
                _0x437f9e[_0x22f51c(0x1cb)][_0x22f51c(0x23a)] = _0x22f51c(0x3cc);
            }
        }
        _0x2db39f(_0x51b999(0x329), _0x4f1480);
        _0x2db39f(_0x51b999(0xbc), _0x250915);
        _0x2db39f(_0x51b999(0x204), _0x4f1480 - 0x36ee80);
        _0x2db39f('mr-marker-red-warn', _0x250915 - 0x1b7740);
        const _0x33e4f1 = Math[_0x51b999(0x396)]((_0x4f1480 - _0x53394c) / 0xea60);
        let _0x4f8142 = _0x51b999(0x358);
        if (_0x1be540 <= 0x1e)
            _0x4f8142 = _0x51b999(0x434);
        else if (_0x33e4f1 > 0x3c)
            _0x4f8142 = _0x51b999(0x19d);
        else if (_0x33e4f1 >= 0x0)
            _0x4f8142 = _0x51b999(0x20a);
        _0x1f7871[_0x51b999(0x1cb)]['setProperty']('--box-bg', _0x4f8142);
        _0x412430[_0x51b999(0x1cb)][_0x51b999(0x3de)]('--box-bg', _0x4f8142);
        _0x1f7871['style'][_0x51b999(0xbf)] = 'var(--box-bg)';
        _0x412430[_0x51b999(0x1cb)][_0x51b999(0xbf)] = 'var(--box-bg)';
    }
    function _0x421424() {
        const _0x2f50f7 = _0x1b2a41;
        if (!_0x401ec2)
            return;
        const _0x3f7372 = _0x401ec2['getElementById'](_0x2f50f7(0x2b4));
        if (!_0x3f7372)
            return;
        let _0x254216 = _0x3f7372['querySelector'](_0x2f50f7(0x2dc));
        if (!_0x254216) {
            _0x3f7372[_0x2f50f7(0x40d)] = _0x2f50f7(0x115);
            _0x254216 = _0x3f7372[_0x2f50f7(0x13f)](_0x2f50f7(0x2dc));
        }
        if (!_0x1a36b6 || !_0xc633fe) {
            _0x254216['innerText'] = '--';
            _0x3f7372[_0x2f50f7(0x1cb)][_0x2f50f7(0x3de)](_0x2f50f7(0x3d5), _0x2f50f7(0x37c));
            _0x3f7372[_0x2f50f7(0x1cb)]['setProperty']('--box-color', _0x2f50f7(0x43a));
            _0x3f7372[_0x2f50f7(0x1cb)][_0x2f50f7(0xbf)] = _0x2f50f7(0xf0);
            _0x3f7372['style']['color'] = _0x2f50f7(0x32e);
            return;
        }
        const _0x31f261 = Math[_0x2f50f7(0x396)]((_0x1a36b6 - _0xc633fe) / 0xea60);
        let _0x170deb = _0x2f50f7(0x434), _0x4c9988 = '#ffffff';
        if (_0x31f261 > 0x78) {
            _0x170deb = _0x2f50f7(0x19d);
            _0x4c9988 = _0x2f50f7(0x379);
        } else if (_0x31f261 > 0x3c) {
            _0x170deb = _0x2f50f7(0x20a);
            _0x4c9988 = _0x2f50f7(0x368);
        } else if (_0x31f261 > 0x1e) {
            _0x170deb = _0x2f50f7(0x358);
            _0x4c9988 = _0x2f50f7(0x368);
        }
        let _0x2e415b = Math[_0x2f50f7(0x396)](_0x31f261 / 0x3c);
        _0x254216['innerText'] = _0x31f261 >= 0x3c ? ''[_0x2f50f7(0x1ec)](_0x2e415b, 'h+') : ''[_0x2f50f7(0x1ec)](_0x31f261, 'm');
        _0x3f7372[_0x2f50f7(0x1cb)]['setProperty'](_0x2f50f7(0x3d5), _0x170deb);
        _0x3f7372[_0x2f50f7(0x1cb)]['setProperty'](_0x2f50f7(0x1d0), _0x4c9988);
        _0x3f7372['style'][_0x2f50f7(0xbf)] = _0x2f50f7(0xf0);
        _0x3f7372['style'][_0x2f50f7(0x2a3)] = 'var(--box-color)';
    }
    function _0x276ad0(_0x364e7a) {
        const _0x870ce4 = _0x1b2a41;
        if (!_0x401ec2)
            return;
        const _0x1cd4e8 = _0x401ec2[_0x870ce4(0x1b2)](_0x870ce4(0x486));
        const _0x13f11d = _0x1672f6();
        if (_0x364e7a === null) {
            if (_0x1cd4e8) {
                _0x1cd4e8[_0x870ce4(0x40d)] = _0x870ce4(0xbb);
                _0x1cd4e8[_0x870ce4(0x1cb)]['setProperty'](_0x870ce4(0x3d5), 'var(--bg-box)');
                _0x1cd4e8['style']['setProperty'](_0x870ce4(0x1d0), _0x870ce4(0x43a));
                _0x1cd4e8[_0x870ce4(0x1cb)]['backgroundColor'] = _0x870ce4(0xf0);
                _0x1cd4e8[_0x870ce4(0x1cb)][_0x870ce4(0x2a3)] = 'var(--box-color)';
            }
            _0x170885();
            _0xe56b11 = 0x0;
            _0x302018 = 0x0;
            return;
        }
        const _0x32caf6 = _0x364e7a < 0x0 ? 0x0 : _0x364e7a;
        const _0x4cb9e3 = _0x37d48f(_0x32caf6, _0x577415);
        if (_0x1cd4e8) {
            if (_0x13f11d) {
                _0x1cd4e8['innerText'] = _0x870ce4(0x479);
                const _0x434336 = _0x401ec2[_0x870ce4(0x1ad)][_0x870ce4(0x453)][_0x870ce4(0x27b)](_0x870ce4(0x31f));
                _0x1cd4e8['style'][_0x870ce4(0x3de)](_0x870ce4(0x3d5), _0x434336 ? _0x870ce4(0x2ae) : _0x870ce4(0x27f));
                _0x1cd4e8[_0x870ce4(0x1cb)][_0x870ce4(0x3de)]('--box-color', _0x870ce4(0x130));
            } else {
                const _0xca0772 = -_0x364e7a;
                _0x1cd4e8[_0x870ce4(0x3f4)] = _0xca0772 > 0x0 ? _0x870ce4(0x1aa)['concat'](_0xca0772 >= 0x5a0 ? Math[_0x870ce4(0x396)](_0xca0772 / 0x5a0) + 'd' : _0x54ec83(_0xca0772)) : _0x54ec83(_0x32caf6);
                _0x1cd4e8['style'][_0x870ce4(0x3de)]('--box-bg', _0x4cb9e3['bg']);
                _0x1cd4e8[_0x870ce4(0x1cb)]['setProperty']('--box-color', _0x4cb9e3['color']);
            }
            _0x1cd4e8[_0x870ce4(0x1cb)][_0x870ce4(0xbf)] = _0x870ce4(0xf0);
            _0x1cd4e8[_0x870ce4(0x1cb)]['color'] = 'var(--box-color)';
        }
        let _0x5e448b = document[_0x870ce4(0x19a)][_0x870ce4(0x155)](/^(?:✅|☑️|🔵|🔷|🟢|🟩|💚|🟡|🟨|💛|🟠|🟧|🧡|🔴|🟥|❤️|❕|⏳|⏰|🆘|💥|\s|\uFE0F|\u200D)+/gu, '')['replace'](/^\[(?:-?(?:\d+h\s*)?\d+m|Closed)\]\s*/i, '')[_0x870ce4(0xd8)]();
        let _0x235bc5 = _0x13f11d ? _0x870ce4(0x479) : _0x54ec83(_0x364e7a);
        let _0x54c051 = '['[_0x870ce4(0x1ec)](_0x235bc5, ']\x20')[_0x870ce4(0x1ec)](_0x5e448b);
        if (document[_0x870ce4(0x19a)] !== _0x54c051)
            document['title'] = _0x54c051;
        if (_0x13f11d) {
            _0x33bdc3('🔷');
            _0xe56b11 = 0x0;
            _0x302018 = 0x0;
            return;
        }
        let _0x763f65 = 0x0;
        if (_0x32caf6 <= 0x14 && _0x32caf6 > 0x0)
            _0x763f65 = 0x3;
        else if (_0x32caf6 <= 0x3c && _0x32caf6 > 0x14)
            _0x763f65 = 0x1;
        if (_0x763f65 > 0x0) {
            if (_0x3aa42f)
                _0x170885();
            else
                _0x33bdc3(_0x4cb9e3[_0x870ce4(0x290)]);
            _0xe56b11 = _0x763f65;
            try {
                if (_0x4634dc && _0x13027b['includes'](_0x4634dc) && _0x302018 !== _0x763f65) {
                    const _0x35bafd = location[_0x870ce4(0x167)][_0x870ce4(0x191)](/\/browse\/([^?#]+)/);
                    if (_0x35bafd) {
                        const _0x391560 = _0x35bafd[0x1];
                        const _0x167f41 = 'mr_notify_'[_0x870ce4(0x1ec)](_0x391560, '_lvl')[_0x870ce4(0x1ec)](_0x763f65);
                        const _0x1350a2 = localStorage[_0x870ce4(0x15d)](_0x167f41);
                        const _0x51a443 = Date[_0x870ce4(0x377)]();
                        if (!_0x1350a2 || _0x51a443 - parseInt(_0x1350a2) > 0x36ee80) {
                            localStorage['setItem'](_0x167f41, _0x51a443[_0x870ce4(0x19e)]());
                            _0x251291(_0x32caf6, _0x4cb9e3['icon']);
                        }
                    }
                    _0x302018 = _0x763f65;
                }
            } catch (_0x3c156e) {
            }
        } else {
            _0x33bdc3(_0x4cb9e3[_0x870ce4(0x290)]);
            _0xe56b11 = 0x0;
            _0x302018 = 0x0;
        }
    }
    function _0x1777b6() {
        const _0x3bd5ff = _0x1b2a41;
        const _0x553196 = document['getElementById'](_0x3bd5ff(0x298));
        if (!_0x553196)
            return;
        const _0xf6344b = document[_0x3bd5ff(0x230)];
        const _0x317072 = _0xf6344b[_0x3bd5ff(0x1da)](_0x3bd5ff(0x286)) || _0xf6344b[_0x3bd5ff(0x1da)](_0x3bd5ff(0x114));
        let _0x1b7ddb = ![];
        if (_0x317072 === _0x3bd5ff(0x231))
            _0x1b7ddb = !![];
        else if (_0x317072 === _0x3bd5ff(0x406))
            _0x1b7ddb = ![];
        else
            _0x1b7ddb = window[_0x3bd5ff(0xa7)] && window[_0x3bd5ff(0xa7)]('(prefers-color-scheme:\x20dark)')['matches'];
        if (_0x1b7ddb)
            _0x553196['classList'][_0x3bd5ff(0x493)](_0x3bd5ff(0x31f));
        else
            _0x553196['classList'][_0x3bd5ff(0x426)](_0x3bd5ff(0x31f));
    }
    const _0x37f31a = _0x1b2a41(0x3a8);
    let _0x142429 = {
        'key': null,
        'text': ''
    };
    let _0x17b1c8 = null;
    function _0x112392() {
        _0x41617f = 0x0;
        clearTimeout(_0x17b1c8);
        _0x17b1c8 = setTimeout(() => {
            _0x41617f = 0x0;
        }, 0x7d0);
    }
    function _0x4b3c83(_0x12efc2) {
        const _0x3a844d = _0x1b2a41;
        const _0x26c977 = document[_0x3a844d(0x13f)](_0x37f31a);
        const _0x4d4a8f = _0x26c977 ? _0x26c977[_0x3a844d(0x1fb)][_0x3a844d(0xd8)]()[_0x3a844d(0x2c6)]() : '';
        if (!_0x4d4a8f)
            return;
        if (_0x142429[_0x3a844d(0x3cf)] === _0x12efc2 && _0x142429[_0x3a844d(0x40b)] !== _0x4d4a8f)
            _0x112392();
        _0x142429 = {
            'key': _0x12efc2,
            'text': _0x4d4a8f
        };
    }
    if (window[_0x1b2a41(0x1f6)]) {
        new PerformanceObserver(_0x57a4e5 => {
            const _0x9dc79a = _0x1b2a41;
            if (_0x57a4e5[_0x9dc79a(0x271)]()[_0x9dc79a(0x200)](_0x3a90bc => /\/transitions(\?|$)/[_0x9dc79a(0x43d)](_0x3a90bc['name'])))
                setTimeout(_0x112392, 0x320);
        })[_0x1b2a41(0x306)]({ 'entryTypes': [_0x1b2a41(0x3e6)] });
    }
    function _0x3b56e4() {
        const _0x291c2a = _0x1b2a41;
        if (!_0x3c81f1)
            return;
        try {
            _0x3aa42f = !_0x3aa42f;
            const _0x2d1436 = _0x3d16ae && location['pathname'][_0x291c2a(0xd2)](_0x291c2a(0x157));
            const _0x1618f6 = _0x209075();
            const _0x4c8adf = Date[_0x291c2a(0x377)]();
            if (!_0x2d1436 && !_0x1618f6) {
                const _0x53b8a6 = document[_0x291c2a(0x1b2)](_0x291c2a(0x298));
                if (_0x53b8a6)
                    _0x53b8a6[_0x291c2a(0x426)]();
                _0x401ec2 = null;
                _0x170885();
                _0x42098d = '';
                _0x4e1abc = setTimeout(_0x3b56e4, 0x3e8);
                return;
            }
            if (_0x1618f6) {
                if (location[_0x291c2a(0x2fd)] !== _0x42098d) {
                    _0x42098d = location[_0x291c2a(0x2fd)];
                    _0x4c4567 = null;
                    _0x1a36b6 = null;
                    _0xc633fe = null;
                    _0x260826 = null;
                    _0xaf74c3 = null;
                    _0x2955c2 = null;
                    _0x21cd16 = 'Unassigned';
                    _0x446b4d = _0x291c2a(0x1c8);
                    _0x13027b = '';
                    _0x577415 = null;
                    _0x47e17b = null;
                    _0x2d9f89 = null;
                    _0x1a716d = '';
                    _0x41617f = 0x0;
                    _0xe56b11 = 0x0;
                    _0x302018 = 0x0;
                    _0x170885();
                    let _0x5277c8 = document[_0x291c2a(0x19a)][_0x291c2a(0x155)](/^(?:✅|☑️|🔵|🔷|🟢|🟩|💚|🟡|🟨|💛|🟠|🟧|🧡|🔴|🟥|❤️|❕|⏳|⏰|🆘|💥|\s|\uFE0F|\u200D)+/gu, '')['replace'](/^\[(?:-?(?:\d+h\s*)?\d+m|Closed)\]\s*/i, '')[_0x291c2a(0xd8)]();
                    document['title'] = _0x5277c8;
                    if (_0x401ec2) {
                        const _0x31895c = _0x401ec2['getElementById'](_0x291c2a(0x486));
                        if (_0x31895c) {
                            _0x31895c[_0x291c2a(0x3f4)] = _0x291c2a(0x366);
                            _0x31895c[_0x291c2a(0x1cb)][_0x291c2a(0xbf)] = _0x291c2a(0x37c);
                            _0x31895c[_0x291c2a(0x1cb)]['color'] = _0x291c2a(0x43a);
                        }
                        const _0x12b113 = _0x401ec2['getElementById']('mr-fill-1');
                        const _0x258351 = _0x401ec2[_0x291c2a(0x1b2)](_0x291c2a(0xb8));
                        const _0x581f8c = _0x401ec2[_0x291c2a(0x1b2)](_0x291c2a(0x30a));
                        const _0x2088b0 = _0x401ec2[_0x291c2a(0x1b2)](_0x291c2a(0x204));
                        const _0x582d36 = _0x401ec2[_0x291c2a(0x1b2)](_0x291c2a(0x3f8));
                        const _0x22b4c1 = _0x401ec2['querySelector'](_0x291c2a(0x439));
                        if (_0x12b113)
                            _0x12b113['style']['width'] = '0%';
                        if (_0x258351)
                            _0x258351[_0x291c2a(0x1cb)][_0x291c2a(0x216)] = '0%';
                        if (_0x581f8c)
                            _0x581f8c['style'][_0x291c2a(0x23a)] = 'none';
                        if (_0x2088b0)
                            _0x2088b0[_0x291c2a(0x1cb)][_0x291c2a(0x23a)] = _0x291c2a(0x3cc);
                        if (_0x582d36)
                            _0x582d36[_0x291c2a(0x1cb)]['display'] = _0x291c2a(0x3cc);
                        if (_0x22b4c1)
                            _0x22b4c1[_0x291c2a(0x1cb)][_0x291c2a(0x23a)] = _0x291c2a(0x1cf);
                        const _0x40359f = _0x401ec2[_0x291c2a(0x1b2)](_0x291c2a(0x3ee));
                        if (_0x40359f)
                            _0x40359f[_0x291c2a(0x1cb)][_0x291c2a(0x216)] = '0%';
                        const _0x1dbdcb = _0x401ec2[_0x291c2a(0x1b2)]('mr-shift-text');
                        if (_0x1dbdcb)
                            _0x1dbdcb['innerHTML'] = _0x291c2a(0x2a2);
                        const _0xea7dad = _0x401ec2[_0x291c2a(0x13f)](_0x291c2a(0x454));
                        if (_0xea7dad && !_0x214110[_0x291c2a(0x140)])
                            _0xea7dad[_0x291c2a(0x453)][_0x291c2a(0x426)](_0x291c2a(0x412));
                        if (_0x2a7dec) {
                            clearTimeout(_0x2a7dec);
                            _0x2a7dec = null;
                        }
                    }
                }
            }
            _0x1b2e47();
            _0x1777b6();
            if (_0x401ec2) {
                const _0x307235 = _0x401ec2[_0x291c2a(0x13f)](_0x291c2a(0x454));
                const _0x51dd62 = _0x401ec2[_0x291c2a(0x1b2)](_0x291c2a(0x17b));
                if (_0x2d1436) {
                    if (_0x307235)
                        _0x307235[_0x291c2a(0x1cb)][_0x291c2a(0x23a)] = _0x291c2a(0x3cc);
                    if (_0x51dd62) {
                        if (_0x51dd62[_0x291c2a(0x1cb)][_0x291c2a(0x23a)] !== 'flex') {
                            _0x51dd62['style']['display'] = 'flex';
                        }
                        if (!_0x5a0ec9) {
                            _0x1bd15d(_0x4c8adf);
                        }
                    }
                } else if (_0x1618f6) {
                    if (_0x307235)
                        _0x307235[_0x291c2a(0x1cb)]['display'] = _0x291c2a(0x26a);
                    if (_0x51dd62)
                        _0x51dd62[_0x291c2a(0x1cb)][_0x291c2a(0x23a)] = _0x291c2a(0x3cc);
                }
            }
            if (_0x1618f6) {
                const _0x322f8e = location[_0x291c2a(0x167)]['match'](/\/browse\/([^?#]+)/);
                if (_0x322f8e) {
                    const _0x4db8b1 = _0x322f8e[0x1];
                    const _0x39034c = _0x4db8b1[_0x291c2a(0x33e)]()[_0x291c2a(0x315)](_0x291c2a(0x48f));
                    let _0x4cd993 = ![];
                    _0x4b3c83(_0x4db8b1);
                    if (_0x41617f === 0x0) {
                        _0x4cd993 = !![];
                    } else if (_0x39034c && _0x577415) {
                        const _0x16729f = _0x577415[_0x291c2a(0x2c6)]();
                        const _0x62ede0 = _0x16729f[_0x291c2a(0xd2)](_0x291c2a(0x1b9)) || _0x16729f[_0x291c2a(0xd2)](_0x291c2a(0x23e)) || _0x16729f['includes'](_0x291c2a(0x1c4));
                        const _0x807bc6 = _0x16729f[_0x291c2a(0xd2)](_0x291c2a(0x1fc));
                        const _0x4dcacc = _0x1672f6() || _0x807bc6 ? 0x7530 : _0x62ede0 ? document[_0x291c2a(0x33c)] ? 0x1b58 : 0xbb8 : null;
                        if (_0x4dcacc && _0x4c8adf - _0x41617f >= _0x4dcacc)
                            _0x4cd993 = !![];
                    }
                    if (_0x4cd993 && !_0x3a8f4b) {
                        _0x2f4584(_0x4db8b1);
                        _0x41617f = _0x4c8adf;
                    }
                    if (_0x401ec2) {
                        const _0x272784 = _0x401ec2['getElementById'](_0x291c2a(0x3c4));
                        const _0x2d890e = _0x401ec2['getElementById']('mr-shift-fill');
                        const _0x25e16b = new Date(new Date(_0x4c8adf)[_0x291c2a(0x29a)](_0x291c2a(0x2eb), { 'timeZone': _0x291c2a(0xde) }));
                        if (_0x272784 && _0x2d890e) {
                            const _0x321854 = _0x25e16b[_0x291c2a(0x9d)](_0x291c2a(0x2eb), {
                                'hour12': ![],
                                'hour': '2-digit',
                                'minute': _0x291c2a(0x116)
                            });
                            const _0x4bb537 = _0x26df21();
                            _0x272784[_0x291c2a(0x40d)] = _0x291c2a(0xfe)['concat'](_0x321854, _0x291c2a(0x18f))[_0x291c2a(0x1ec)](_0x4bb537['label'], _0x291c2a(0x1ca))[_0x291c2a(0x1ec)](_0x4bb537[_0x291c2a(0x213)], '</div>');
                            _0x2d890e['style'][_0x291c2a(0x216)] = ''[_0x291c2a(0x1ec)](_0x4bb537[_0x291c2a(0x15e)], '%');
                            if (_0x4bb537[_0x291c2a(0x15e)] > 0x5a)
                                _0x2d890e[_0x291c2a(0x1cb)]['backgroundColor'] = _0x291c2a(0x2e5);
                            else
                                _0x2d890e[_0x291c2a(0x1cb)][_0x291c2a(0xbf)] = _0x291c2a(0x29e);
                        }
                    }
                    if (_0x1a36b6) {
                        const _0xfaa193 = Math[_0x291c2a(0x396)]((_0x1a36b6[_0x291c2a(0xdb)]() - _0x4c8adf) / 0xea60);
                        _0x276ad0(_0xfaa193);
                        _0x421424();
                        _0x2ea0cf(_0x4c8adf);
                    } else {
                        _0x276ad0(null);
                    }
                    _0x48867c(_0x4c8adf);
                    try {
                        _0x3413b7(_0x4db8b1, _0x4c8adf);
                    } catch (_0x27e478) {
                        console[_0x291c2a(0x3c3)](_0x291c2a(0x309), _0x27e478);
                    }
                }
            }
        } catch (_0x5c63f0) {
            console[_0x291c2a(0x3e9)](_0x291c2a(0x41d), _0x5c63f0);
        }
        _0x4e1abc = setTimeout(_0x3b56e4, 0x3e8);
    }
    const _0x218fd6 = [
        _0x1b2a41(0x18d),
        _0x1b2a41(0x3a6)
    ];
    function _0x52e20f(_0x4aedf5) {
        const _0x3cb9c7 = _0x1b2a41;
        const _0x25e32d = _0xeca89e => String(_0xeca89e || '')['normalize']('NFKD')[_0x3cb9c7(0x155)](/[\p{M}\p{Cf}]/gu, '')['replace'](/[^\p{L}\p{N}]+/gu, '\x20')[_0x3cb9c7(0xd8)]()[_0x3cb9c7(0x2c6)]();
        return /^e[-\s]/i[_0x3cb9c7(0x43d)](_0x4aedf5) || _0x218fd6[_0x3cb9c7(0x200)](_0x520b3c => (_0x25e32d(_0x4aedf5) + '\x20')['startsWith'](_0x25e32d(_0x520b3c) + '\x20'));
    }
    async function _0x592d6d() {
        const _0x5e4a3b = _0x1b2a41;
        if (!_0x209075() && !(_0x3d16ae && location[_0x5e4a3b(0x167)][_0x5e4a3b(0xd2)](_0x5e4a3b(0x157)))) {
            setTimeout(_0x592d6d, 0x3e8);
            return;
        }
        try {
            const _0x28fd13 = await fetch(_0x5e4a3b(0xee), {
                'headers': { 'Accept': _0x5e4a3b(0x45b) },
                'credentials': _0x5e4a3b(0x3bb)
            });
            if (_0x28fd13['ok']) {
                const _0x160bc5 = await _0x28fd13['json']();
                if (_0x160bc5 && _0x160bc5[_0x5e4a3b(0x341)]) {
                    _0x4634dc = _0x160bc5[_0x5e4a3b(0x341)];
                    _0xa879ff = _0x160bc5['accountId'];
                    if (_0x52e20f(_0x4634dc)) {
                        console[_0x5e4a3b(0x253)](_0x5e4a3b(0x28e) + _0x4634dc);
                        await _0x127630(_0xa879ff);
                        _0x3c81f1 = !![];
                        _0x3b56e4();
                    } else {
                        console[_0x5e4a3b(0x3c3)](_0x5e4a3b(0x180) + JSON[_0x5e4a3b(0x2a4)](_0x4634dc));
                    }
                }
            }
        } catch (_0x16eaa0) {
            console[_0x5e4a3b(0x3e9)](_0x5e4a3b(0x2bb), _0x16eaa0);
            setTimeout(_0x592d6d, 0x1388);
        }
    }
    function _0x490783() {
        const _0x4eab64 = _0x1b2a41;
        if (document['hidden'] || !_0x3c81f1 || Date[_0x4eab64(0x377)]() - _0x41617f < 0x3e8)
            return;
        _0x41617f = 0x0;
        clearTimeout(_0x4e1abc);
        _0x3b56e4();
    }
    document[_0x1b2a41(0x2ec)](_0x1b2a41(0x2ce), _0x490783);
    window['addEventListener'](_0x1b2a41(0xe8), _0x490783);
    let _0x19f100 = {
        'key': null,
        'timer': null
    };
    document[_0x1b2a41(0x2ec)]('keydown', _0x3a60e3 => {
        const _0x927a78 = _0x1b2a41;
        if (!_0x3a60e3[_0x927a78(0x1d5)] || _0x3a60e3[_0x927a78(0x17f)] || _0x3a60e3[_0x927a78(0x350)] || ![
                _0x927a78(0xfd),
                _0x927a78(0x430),
                _0x927a78(0x1b4)
            ][_0x927a78(0xd2)](_0x3a60e3[_0x927a78(0x1b8)]))
            return;
        if (!_0x401ec2 || !_0x209075())
            return;
        const _0x1811ec = _0x3a60e3['code'][_0x927a78(0x3bc)](0x3);
        const _0x1135ed = _0x401ec2['querySelector'](_0x927a78(0x1d2)[_0x927a78(0x1ec)](_0x1811ec, '\x22]'));
        if (!_0x1135ed)
            return;
        _0x3a60e3[_0x927a78(0x108)]();
        _0x3a60e3[_0x927a78(0x2cf)]();
        if (_0x3a60e3[_0x927a78(0x15c)])
            return;
        const _0xef9de2 = _0x4ef586 => _0x1135ed[_0x927a78(0x1a2)](new MouseEvent(_0x4ef586, {
            'bubbles': !![],
            'cancelable': !![]
        }));
        if (_0x3a60e3['shiftKey']) {
            _0xef9de2(_0x927a78(0x476));
            return;
        }
        if (_0x19f100['key'] === _0x1811ec && _0x19f100['timer']) {
            clearTimeout(_0x19f100['timer']);
            _0x19f100 = {
                'key': null,
                'timer': null
            };
            _0xef9de2(_0x927a78(0xba));
        } else {
            clearTimeout(_0x19f100[_0x927a78(0x1e0)]);
            _0x19f100 = {
                'key': _0x1811ec,
                'timer': setTimeout(() => {
                    _0x19f100 = {
                        'key': null,
                        'timer': null
                    };
                    _0xef9de2('click');
                }, 0x1f4)
            };
        }
    }, !![]);
    _0x592d6d();
}());
function _0x1adb(_0x19c3ce, _0x923a93) {
    _0x19c3ce = _0x19c3ce - 0x93;
    const _0x3d55f6 = _0x3d55();
    let _0x1adb29 = _0x3d55f6[_0x19c3ce];
    return _0x1adb29;
}
function _0x3d55() {
    const _0x541ed4 = [
        '\x22\x20stroke-width=\x220.4\x22/>',
        '#998538',
        'join',
        '\x22\x20fill=\x22#fff\x22\x20opacity=\x220.7\x22/>',
        '<path\x20class=\x22farm-fx\x20fx-rise\x22\x20style=\x22animation-delay:',
        '#6f6c22',
        'bottom',
        '\x22\x20rx=\x22',
        'newValue',
        'startsWith',
        'sprout',
        '#c9d86a',
        '#d6457a',
        '01:30-09:30',
        '<g\x20class=\x22farm-truck\x22>',
        'toDateString',
        '\x22\x20stroke-width=\x220.4\x22\x20transform=\x22rotate(30\x20-1\x20-6)\x22/><ellipse\x20cx=\x22-3\x22\x20cy=\x22-2.5\x22\x20rx=\x224\x22\x20ry=\x222.8\x22\x20fill=\x22',
        '<g\x20class=\x22pose-walk\x22>',
        '#a9d65a',
        'dark-mode',
        '#dbb8b0',
        'link',
        '#5a3214',
        '<path\x20class=\x22farm-spark\x22\x20style=\x22animation-delay:-',
        '\x2054\x2048)',
        '</a>,\x20',
        'random',
        '🪳\x20Gián',
        '\x22\x20r=\x221\x22\x20fill=\x22',
        'mr-marker-target',
        '<circle\x20cx=\x226\x22\x20cy=\x226\x22\x20r=\x225\x22/>',
        '</g></g></g></g>',
        'Thu\x20hoạch\x20đẹp!',
        'abs',
        'var(--box-color)',
        'M52\x20106L50\x2092L74\x20104',
        '#dcf29a',
        '26px',
        '#d8ee9c',
        'M-1-4q-2-6-6-6M2-4q0-6-3-8',
        'shadowRoot',
        'roach',
        '#aaa844',
        'wilt',
        'length',
        '\x22\x20stroke=\x22#2c4f1c\x22\x20stroke-width=\x220.6\x22/><path\x20d=\x22M0\x200Q16-3\x2031-3',
        '2385SQQorb',
        'datetime',
        'hidden',
        'span',
        'toUpperCase',
        'Z\x22\x20fill=\x22',
        '16:00-00:30',
        'displayName',
        '\x22\x20y=\x2222\x22\x20font-size=\x229\x22\x20font-weight=\x22800\x22\x20fill=\x22#6b778c\x22>z\x20z</text>',
        'l-5-4\x201\x207Z\x22\x20fill=\x22',
        'className',
        'scale(',
        'Gâu!',
        'off',
        'M54\x20',
        'btn-filter-active',
        '#filter-select-none',
        'target',
        '<svg\x20width=\x2213\x22\x20height=\x2213\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20stroke=\x22currentColor\x22\x20stroke-width=\x222.6\x22\x20stroke-linecap=\x22round\x22><line\x20x1=\x224\x22\x20y1=\x226\x22\x20x2=\x2220\x22\x20y2=\x226\x22></line><line\x20x1=\x227\x22\x20y1=\x2212\x22\x20x2=\x2217\x22\x20y2=\x2212\x22></line><line\x20x1=\x2210\x22\x20y1=\x2218\x22\x20x2=\x2214\x22\x20y2=\x2218\x22></line></svg>',
        'transition',
        'ceil',
        'position',
        'metaKey',
        '#f2b50c',
        '#dbe77a',
        'opt-motion',
        'customfield_10800',
        'div',
        '\x22\x20stroke-width=\x220.4\x22\x20',
        'M30\x2052l-5-12M78\x2048l5-13M54\x2028l7-9M44\x2032l-8-4',
        '#FF991F',
        ')\x22><path\x20d=\x22M0\x200C4-8\x2014-8\x2021\x200C14\x208\x204\x208\x200\x200Z\x22\x20fill=\x22url(#',
        '<button\x20class=\x22btn-tool\x22\x20data-mini=\x22',
        '#b58458',
        '<path\x20class=\x22pet-tail\x22\x20',
        'operator',
        '\x22/><stop\x20offset=\x220.55\x22\x20stop-color=\x22',
        '#3B2A1A',
        '#ffe27a',
        'write',
        'Chờ\x20giờ',
        '<path\x20d=\x22M5-14q-1-6\x205-6t5\x206Z\x22\x20fill=\x22#d2ad6b\x22/></g>',
        '(<b>',
        'fillText',
        'Loading...',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-info\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22farm-target\x22\x20title=\x22Target\x22\x20style=\x22left:',
        '#172B4D',
        '9816232ywFxQz',
        '☕\x20Cà\x20phê',
        'btn-save-farm',
        'M0-17q-5-6-3-10M0-17q1-7\x204-9M0-17q5-3\x208-3',
        '#c0281c',
        '\x2090Q',
        'M2-13L8-11',
        'btn-save-cfg',
        'entries',
        '#160a02',
        '\x22\x20stroke-width=\x22',
        's\x22\x20d=\x22M',
        'beforeend',
        '-15\x20',
        'now',
        '#7c5030',
        '#ffffff',
        '\x22\x20r=\x220.8\x22\x20fill=\x22#fff\x22/>',
        '?fields=summary,description,created,customfield_15682,customfield_10701,customfield_10602,customfield_11300,customfield_10800,assignee,status,resolutiondate,statuscategorychangedate&_=',
        'var(--bg-box)',
        '\x20107l-1-10',
        'mouse',
        '#7a3a24',
        'm\x20remaining</b>)',
        'for',
        '<text\x20class=\x22farm-fx\x20fx-rise\x22\x20x=\x22',
        '#5f5f6b',
        '.mini-flag',
        ')\x22><path\x20d=\x22M0\x200C2-7\x207-13\x2013-11L15-14C21-13\x2026-9\x2032-3C26\x201\x2023\x209\x2014\x209L12\x207C6\x209\x202\x205\x200\x200Z\x22\x20fill=\x22',
        ')\x22\x20stroke=\x22#2c4f1c\x22\x20stroke-width=\x220.6\x22/>',
        '\x20109Z\x22\x20fill=\x22',
        '\x20-10\x20',
        '#ff9b4a',
        'seedling',
        'farm-drive',
        'harvestLate',
        '#9d7a5c',
        '.pet-turn',
        '#6e3020',
        '#8a3a26',
        'url(#fpet)',
        'progress-container',
        'in\x20',
        'tomato',
        'Minimize\x20/\x20Expand',
        'floor',
        'forEach',
        '\x22\x20r=\x222.6\x22\x20fill=\x22#fff\x22\x20stroke=\x22',
        '<path\x20transform=\x22translate(',
        ';\x20--box-color:\x20',
        'crack',
        '<ellipse\x20cx=\x22-2\x22\x20cy=\x22-8\x22\x20rx=\x221.7\x22\x20ry=\x226\x22\x20fill=\x22',
        'young',
        'bar',
        '#8a5426',
        'Task:\x20',
        ')\x22/>',
        '1354821fxzjXj',
        'theme',
        'petX',
        ':hover',
        'Wi-\x20Nguyen\x20Huynh\x20Kim\x20Ngan',
        'sort',
        '[data-testid=\x22issue.views.issue-base.foundation.status.status-field-wrapper\x22]\x20button,\x20[data-testid*=\x22status-button\x22],\x20#status-val',
        'formatToParts',
        'message',
        '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22db-time-val\x22>',
        'createElementNS',
        'M54\x20107Q55\x2092\x2056\x2082',
        'Cây\x20con',
        'linearGradient\x20x1=\x220\x22\x20y1=\x220\x22\x20x2=\x221\x22\x20y2=\x221\x22',
        'get',
        'Jira\x20Tool\x20Pro\x20-\x20API\x20Fetch\x20Error:',
        'Timeline\x20(Always\x20Expanded)',
        '</div></div>',
        '\x22\x20r=\x22',
        '#3f2416',
        'linearGradient',
        'red',
        'q-6-1-4-9',
        '<path\x20',
        '%;\x20background:',
        'same-origin',
        'slice',
        'toDataURL',
        'closed',
        'transformOrigin',
        'JIRA_DOM_SCRAPED_TASKS',
        '--:--',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;\x20gap:\x206px;\x20margin-top:\x204px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-save-cfg\x22\x20id=\x22btn-save-farm\x22\x20style=\x22flex:\x201;\x22>Save</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-cancel-cfg\x22\x20id=\x22btn-cancel-farm\x22\x20style=\x22flex:\x201;\x22>Cancel</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'warn',
        'mr-shift-text',
        '#4f8a2c',
        '#e03b30',
        'year',
        '#4a2214',
        '<g\x20class=\x22farm-plant\x22\x20data-x=\x22',
        'Cục\x20tác!',
        '\x22\x20opacity=\x220.45\x22/>',
        'none',
        'box',
        'getSeconds',
        'key',
        'Trễ\x20target,\x20rũ\x20lá',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22settings-content\x22\x20id=\x22mr-settings-content\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Theme\x20UI:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-theme\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22default\x22>Solid\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22iridescent\x22>Iridescent\x20Glass</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22liquid\x22>Apple\x20Liquid\x20Glass</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Timeline\x20View:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-view\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22bar\x22>Progress\x20Bar\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22farm\x22>Farm\x20Game</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22mini\x22>Tối\x20giản\x20(chỉ\x20thanh\x20trạng\x20thái)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Tool\x20Position:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-pos\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22right\x22>Right\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22left\x22>Left</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Scale:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-scale\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x220.9\x22>Small\x20(90%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x221\x22>Default\x20(100%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x221.2\x22>Large\x20(120%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x202px;\x20display:\x20flex;\x20align-items:\x20center;\x20gap:\x206px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<input\x20type=\x22checkbox\x22\x20id=\x22opt-expand\x22\x20style=\x22margin:\x200;\x20cursor:\x20pointer;\x20width:\x2012px;\x20height:\x2012px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20for=\x22opt-expand\x22\x20style=\x22margin:\x200;\x20cursor:\x20pointer;\x20display:\x20inline;\x20text-transform:\x20none;\x20font-weight:\x20600;\x20font-size:\x2010.5px;\x20color:\x20var(--text-primary);\x22>Always\x20expand\x20timeline</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;\x20gap:\x206px;\x20margin-top:\x204px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-save-cfg\x22\x20id=\x22btn-save-cfg\x22\x20style=\x22flex:\x201;\x22>Save</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-cancel-cfg\x22\x20id=\x22btn-cancel-cfg\x22\x20style=\x22flex:\x201;\x22>Cancel</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'rotate(',
        '#e8e2d4',
        'head',
        '--box-bg',
        '#DCFCE7',
        'url(#fbark)',
        '\x27,\x20\x27_blank\x27)\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-time\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22db-time-icon\x22>',
        'Copied\x20path!',
        'apple',
        '\x0aThank\x20you!',
        '\x20109Q',
        '55px\x20sans-serif',
        'setProperty',
        'getBoundingClientRect',
        '\x22\x20stroke-width=\x220.6\x22\x20transform=\x22rotate(-20\x20-2\x20-4)\x22/><ellipse\x20cx=\x221.5\x22\x20cy=\x22-8\x22\x20rx=\x221.7\x22\x20ry=\x226\x22\x20fill=\x22',
        'crop',
        'bottom\x20left',
        '#5c3a26',
        'Z:\x5c01.Ursin\x20Photo',
        '\x0aOP:\x20',
        'resource',
        'q-9\x204-13-3',
        '#d92b1c',
        'error',
        'filter-popup',
        '<path\x20d=\x22M0\x2040Q40\x2036\x2080\x2040T154\x2039V46H0Z\x22\x20fill=\x22#8fbf4d\x22/>',
        '#6b5a3a',
        'Copied\x20Simple\x20Slack!',
        'mr-shift-fill',
        'Click\x20to\x20Toggle\x20Timeline\x20(Auto-close\x207s)',
        '<path\x20d=\x22M0-6L-9-9L-3-10L0-15L3-10L9-9Z\x22\x20fill=\x22#3c7a22\x22/></g>',
        'box\x20box-gap',
        'radialGradient',
        'text/html',
        'innerText',
        ')\x20scale(',
        'track-2',
        'M54\x20108Q46\x2068\x2062\x2062Q78\x2056\x2080\x2080',
        'mr-marker-red',
        '\x22/><ellipse\x20cy=\x22',
        'sunflower',
        'Q55\x20',
        'toFixed',
        '0\x200\x20154\x2046',
        'M54\x20106Q',
        'mr-farm',
        'play',
        '#6f7a20',
        'Sát\x20deadline,\x20héo\x20nặng',
        '\x22/><ellipse\x20cx=\x22-1\x22\x20cy=\x22',
        'farm-pop',
        'Không',
        'light',
        'harvest',
        'theme-liquid',
        '#d2a52a',
        '#f4b400',
        'text',
        '\x22\x20cy=\x2243\x22\x20r=\x221.3\x22\x20fill=\x22#7a4a2b\x22/>',
        'innerHTML',
        'opt-pos',
        '</button>',
        '#8993a4',
        'M2-13L8-14',
        'zoomed',
        ')\x22><path\x20d=\x22M0\x200C-7-5-14-14-13-24L-7-23L-13-30C-12-40-6-47\x200-50C7-46\x2013-38\x2013-31L7-28L13-24C14-13\x207-5\x200\x200Z\x22\x20fill=\x22url(#',
        'data',
        'filter',
        '\x22\x20r=\x222\x22\x20fill=\x22#b4e03a\x22\x20stroke=\x22#4a7a1c\x22\x20stroke-width=\x220.5\x22/>',
        'farm-walk',
        'l-3-4',
        '\x22\x20transform=\x22rotate(',
        'tall',
        '<path\x20d=\x22M3-1l4\x201.5-4\x201.5Z\x22\x20fill=\x22#e8890c\x22/>',
        '<div\x20class=\x22mini-detail\x22><div\x20class=\x22mini-meta\x22><span\x20class=\x22mini-tg\x22>Target<b></b><em></em></span><span\x20class=\x22mini-total\x22></span><span\x20class=\x22mini-dl\x22>Deadline<b></b></span></div><div\x20class=\x22mini-tools\x22>',
        'Jira\x20Tool\x20Pro\x20Loop\x20Error:',
        'nextBug',
        '.filter-check',
        'petTimer',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
        '#7F1D1D',
        'opt-view',
        '\x22\x20y=\x22',
        '#6e4426',
        'remove',
        'resolved',
        'Ra\x20nụ',
        '<path\x20d=\x22M54\x20',
        '#d9a93e',
        'dead',
        'mr-db-list',
        '#FCA5A5',
        'gentle',
        'mr-oslo-clock',
        'KeyZ',
        'rel',
        '\x2043)\x20scale(',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-garden\x22>',
        '#DE350B',
        'xo\x20editing',
        '#8d6f30',
        'postMessage',
        'M0\x200Q2-24\x200-47M1-12l-9-7M1-12l9-7M1-23l-10-7M1-23l10-7M1-34l-7-6M1-34l7-6',
        '.progress-container',
        'var(--text-primary)',
        '\x22\x20cy=\x228\x22\x20rx=\x222.5\x22\x20ry=\x221.5\x22\x20fill=\x22#a58b3a\x22/>',
        'minimized',
        'test',
        '<div\x20class=\x22db-group',
        'opt-expand',
        'class',
        '\x22\x20r=\x220.9\x22\x20fill=\x22#f7f3d0\x22/>',
        'pig',
        'N/A',
        '#9c8658',
        'Click\x20to\x20toggle',
        '#ffe3ec',
        'minDiff',
        'M9-6q4-7\x209-6M8-7q1-7\x205-9',
        '.mini-dot',
        'busy',
        '\x22\x20rx=\x227.5\x22\x20ry=\x225.5\x22\x20fill=\x22',
        'Left-Click:\x20Open\x20Full\x20|\x20Right-Click:\x20Open\x20Client\x20Tag',
        'mr_notify_',
        '#f2789b',
        '<ellipse\x20cx=\x22-2.5\x22\x20cy=\x220\x22\x20rx=\x221.8\x22\x20ry=\x223.6\x22\x20fill=\x22',
        '#a8826a',
        'scale',
        '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-info\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-key\x22>',
        'classList',
        '.panel',
        'active-val',
        '\x20-1q3-3\x206-7M',
        '.mini-gap',
        '<path\x20d=\x22',
        '🐶\x20Chó\x20(Mặc\x20định)',
        '#5aad3a',
        'application/json',
        'counting',
        '#6b6a25',
        'DateTimeFormat',
        '200npiujZ',
        'M54\x20108Q50\x2090\x2054\x2066M53\x2090L40\x2076M54\x2080L68\x2066',
        ')\x20rotate(',
        '<g\x20transform=\x22translate(54\x20',
        '#c4e27a',
        '🐐\x20Dê',
        '#7cb83a',
        'dog',
        'translateX(',
        'noopener\x20noreferrer',
        'tag',
        'from',
        'url(#fred)',
        '#ffd21f',
        '\x22\x20stroke=\x22#1f4416\x22\x20stroke-width=\x220.35\x22/>',
        'url',
        '\x22\x20fill=\x22#ff9fc0\x22/>',
        'heart',
        '#9c6a40',
        '\x2044)\x20scale(0.7)\x22\x20d=\x22M-2\x200l1-3\x201\x202\x201-3\x201\x203\x201-2\x201\x203Z\x22\x20fill=\x22#6fa23a\x22/>',
        '#c9903a',
        'customfield_11300',
        '\x0aDL:\x20',
        'contextmenu',
        '#d2cc63',
        'clipboard',
        'Closed',
        'body',
        '#ffbe14',
        'duck',
        '#7d663c',
        '.action-zone\x20.btn-tool[data-key=\x22',
        '🍓\x20Dâu\x20tây',
        '<div\x20class=\x22db-operator\x22>👤\x20',
        'jiraToolProSettings',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TARGET\x20GAP</div>',
        ')\x22\x20d=\x22M-1.6\x200Q-2.6-7\x200-10Q2.6-7\x201.6\x200Z\x22\x20fill=\x22#fff\x22\x20stroke=\x22#8aa06a\x22\x20stroke-width=\x220.5\x22/>',
        '#8d7b4a',
        '.customfield_10602',
        'mr-timer',
        '#4e3a1a',
        '#a58a3c',
        '#9d9a37',
        '\x20=\x20chuột\x20phải',
        '12zOFTbp',
        '#8f9436',
        'normalize',
        '#4a2c1a',
        'IN-',
        'track-1',
        '#5a2d14',
        '#cfeafd',
        'add',
        '#f2b91d',
        '<circle\x20class=\x22farm-spark\x22\x20style=\x22animation-delay:-',
        '#a86f00',
        '08:30-16:00',
        'Đang\x20chờ\x20dữ\x20liệu',
        '10px',
        '#9c7b34',
        '#7b5ac2',
        'hour',
        'M54\x20107Q',
        '#8a5a48',
        'theme-iridescent',
        'click',
        'toLocaleTimeString',
        '🍌\x20Chuối',
        'M54\x20107Q60\x2096\x2066\x2091',
        '9636424gmSUFq',
        '#a9a52e',
        '\x22\x20stroke-width=\x220.6\x22/>',
        '#ff9fc0',
        '#cdb158',
        'url(#for)',
        'getContext',
        'matchMedia',
        '#2f9e8f',
        '#fff',
        'exclamation',
        '<path\x20d=\x22M7-14h7v7H7ZM14-11l6-3\x22\x20fill=\x22#5b8def\x22\x20stroke=\x22#2f5fb3\x22\x20stroke-width=\x221.2\x22/>',
        'tier',
        '🎯\x20DIRECT\x20DOM\x20RADAR',
        'text/plain',
        '#b39b45',
        '#8a8a34',
        '#EAB308',
        '🐰\x20Thỏ',
        'gone',
        'then',
        '<rect\x20x=\x22-13\x22\x20y=\x22-19\x22\x20width=\x2227\x22\x20height=\x2220\x22\x20fill=\x22transparent\x22/></g></g></g></g></g><text\x20class=\x22pet-zz\x20farm-spark\x22\x20y=\x2231\x22\x20font-size=\x227\x22\x20font-weight=\x22800\x22\x20fill=\x22#6b778c\x22\x20style=\x22display:none\x22>z\x20z</text>',
        '.customfield_10800',
        'M52\x2074Q60\x2071\x2066\x2074M52\x2046Q60\x2043\x2066\x2046',
        'mr-fill-2',
        'setItem',
        'dblclick',
        'No\x20Data',
        'mr-marker-deadline',
        'M63\x20109L64\x2020',
        'has',
        'backgroundColor',
        '\x22\x20rx=\x224.5\x22\x20ry=\x222.8\x22\x20fill=\x22',
        '<circle\x20class=\x22farm-drop\x22\x20style=\x22animation-delay:-',
        'l2\x209\x202-6\x202\x206\x202-9Z\x22\x20fill=\x22#3c7a22\x22/>',
        'coffee',
        '#b58900',
        'mr-fill-1',
        'transform',
        '#14532D',
        'pose',
        '\x2056\x20',
        '\x20106Q53\x20',
        '#3f1f0a',
        'transform\x20',
        'farm-fun',
        '<ellipse\x20cx=\x22-1\x22\x20cy=\x22-6\x22\x20rx=\x225.5\x22\x20ry=\x227.5\x22\x20fill=\x22',
        '\x2030)\x22><circle\x20r=\x227\x22\x20fill=\x22transparent\x22/><g\x20class=\x22farm-fx\x20fx-wiggle\x22>',
        '\x22\x20style=\x22animation-delay:-',
        'button',
        'includes',
        '<circle\x20r=\x2214\x22\x20fill=\x22',
        'px\x2043px\x22><g\x20transform=\x22translate(',
        'Nụ\x20lớn',
        'M2\x204l0\x203',
        'mr-farm-popup',
        'trim',
        '#ffd43b',
        'action-zone',
        'getTime',
        '\x20107Z\x22\x20fill=\x22',
        '#3B1F1F',
        'Europe/Oslo',
        '#ff9fba',
        'image/png',
        '.mini-fill',
        'tasks',
        '#2e1707',
        '#5f8f35',
        '#d99a52',
        '#e8890c',
        'lbl-target',
        'focus',
        'M54\x20108Q52\x2096\x2054\x2082',
        'iridescent',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TIME\x20LEFT</div>',
        'push',
        'split',
        '/rest/api/3/myself',
        'mr-settings-content',
        'var(--box-bg)',
        'mr_farm_fun',
        'h\x20->\x200h\x20before\x20Deadline',
        '#b5cf5a',
        'mouseleave',
        'M53\x2074Q40\x2068\x2030\x2052M55\x2070Q68\x2062\x2078\x2048M55\x2062Q52\x2044\x2054\x2028M36\x2060L24\x2062M72\x2055L86\x2056M54\x2044L44\x2032',
        '<rect\x20width=\x22154\x22\x20height=\x2246\x22\x20fill=\x22',
        '.summary',
        '\x22\x20stroke=\x22#5f7530\x22\x20stroke-width=\x220.8\x22/>',
        '<path\x20d=\x22M-4-2l0-5\x204\x203ZM0-4l4-3\x200\x205Z\x22\x20fill=\x22',
        '#a0522d',
        '\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22/>',
        '\x22\x20stroke-width=\x220.5\x22/>',
        'KeyU',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20',
        '</div>',
        'scheduled',
        'pet-jump',
        'auto',
        'budbig',
        '#9a8a3a',
        'stage',
        'cos',
        'Q52\x2040\x2070\x20',
        'preventDefault',
        '#77777f',
        '\x22\x20stroke=\x22',
        '<i\x20style=\x22left:',
        'statuscategorychangedate',
        'canvas',
        '<circle\x20cx=\x22141\x22\x20cy=\x228\x22\x20r=\x224\x22\x20fill=\x22',
        'Dưới\x2030\x20phút\x20/\x20Quá\x20hạn',
        '#d9728a',
        '<path\x20d=\x22M',
        'Còn\x20nhiều\x20thời\x20gian',
        'sit',
        'data-theme',
        '<span\x20class=\x22gap-val\x22></span>',
        '2-digit',
        'mr-mini',
        '\x22\x20cy=\x2213\x22\x20rx=\x220.7\x22\x20ry=\x221.8\x22\x20fill=\x22#3b9dff\x22/>',
        'no-cache',
        'bug-wrap',
        '\x2045)\x22><path\x20d=\x22M-2-7L-4\x200M2-7L4\x200\x22\x20stroke=\x22#3b3f5c\x22\x20stroke-width=\x222.4\x22\x20stroke-linecap=\x22round\x22/><rect\x20x=\x22-4\x22\x20y=\x22-16\x22\x20width=\x228\x22\x20height=\x2210\x22\x20rx=\x223\x22\x20fill=\x22',
        '.pet-jumper',
        '#f2bd1d',
        'btn-minimize',
        '<rect\x20x=\x224.6\x22\x20y=\x22.8\x22\x20width=\x222.8\x22\x20height=\x226.9\x22\x20rx=\x221.4\x22/><circle\x20cx=\x226\x22\x20cy=\x2210\x22\x20r=\x221.6\x22/>',
        '<g\x20transform=\x22translate(154\x2045)\x20scale(0.65)\x20translate(-154\x20-45)\x22><g\x20class=\x22',
        '</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20',
        '#ffc21a',
        '<path\x20d=\x22M-8-13h5v7h-5Z\x22\x20fill=\x22#c9a86a\x22/>',
        '#e8a80a',
        '</defs>',
        '#ef7a1a',
        'parse',
        'items',
        '<circle\x20cx=\x22141\x22\x20cy=\x228\x22\x20r=\x224\x22\x20fill=\x22#f4f1d0\x22/><circle\x20cx=\x22139\x22\x20cy=\x227\x22\x20r=\x223.5\x22\x20fill=\x22',
        'opt-scale',
        'open',
        '#f7a8b8',
        'Vươn\x20cao',
        'Hạt\x20nứt',
        ')\x22\x20d=\x22M-3-10C',
        '#FFFFFF',
        '#c8a47a',
        '<g\x20transform=\x22translate(',
        '<g\x20class=\x22pose-walk\x22\x20transform=\x22scale(0.85)\x22>',
        '\x200)\x20scale(-1\x201)\x22>',
        'API\x20fetch\x20failed:\x20',
        '\x22/></',
        '#9ab552',
        'M1\x200H18',
        'parentNode',
        '/rest/api/2/issue/',
        'l2\x205\x205\x202-5\x202-2\x205-2-5-5-2\x205-2Z\x22\x20fill=\x22#fff3a0\x22/>',
        'Ụt\x20ịt!',
        '<path\x20d=\x22M6\x20.5\x2011\x206\x206\x2011.5\x201\x206Z\x22/>',
        'done',
        'querySelector',
        'alwaysExpand',
        '#4a6a18',
        '#6d5833',
        'bottom\x20right',
        '.mini-ticks',
        ';\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20',
        ';\x22>',
        '<path\x20d=\x22M24\x2084H84L76\x20112H32Z\x22\x20fill=\x22#b97a3d\x22/><path\x20d=\x22M27\x2094H81M30\x20103H78\x22\x20stroke=\x22#8a5426\x22\x20stroke-width=\x223\x22\x20fill=\x22none\x22/><rect\x20x=\x2221\x22\x20y=\x2280\x22\x20width=\x2266\x22\x20height=\x228\x22\x20rx=\x224\x22\x20fill=\x22#8a5426\x22/>',
        '<g\x20class=\x22water-btn\x22><circle\x20cx=\x228\x22\x20cy=\x228\x22\x20r=\x226\x22\x20fill=\x22#ffffff\x22\x20opacity=\x220.85\x22/><path\x20d=\x22M8\x204Q12\x209\x2011\x2010.5A3\x203\x200\x200\x201\x205\x2010.5Q4\x209\x208\x204Z\x22\x20fill=\x22#3b9dff\x22/><title>Tưới\x20nước</title></g>',
        'setAttribute',
        ';\x20--box-accent:\x20',
        '<g\x20class=\x22pet-ball\x22><circle\x20cx=\x2215\x22\x20cy=\x22-3\x22\x20r=\x223\x22\x20fill=\x22#e03b30\x22/><path\x20d=\x22M12.5-4.5Q15-3\x2017.5-4.5\x22\x20stroke=\x22#fff\x22\x20stroke-width=\x220.8\x22\x20fill=\x22none\x22/></g>',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-empty\x22\x20style=\x22text-align:\x20left;\x20padding:\x2016px\x2012px;\x20font-size:\x2011px;\x20line-height:\x201.6;\x20color:\x20var(--text-primary);\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20🔍\x20Không\x20có\x20task\x20nào\x20khớp\x20bộ\x20lọc\x20hiện\x20tại.\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
        'Đang\x20nở',
        '<div\x20class=\x22farm-flag\x22\x20style=\x22left:',
        'lively',
        '\x2062\x20',
        '<path\x20d=\x22M44\x20107L47\x2094L52\x2098L57\x2092L64\x20107Z\x22\x20fill=\x22#8a5a33\x22/>',
        'UTC',
        '\x22/>',
        '#6b5636',
        'replace',
        '\x22/><g\x20class=\x22farm-cloud\x22\x20fill=\x22#fff\x22\x20opacity=\x220.85\x22><ellipse\x20cx=\x2230\x22\x20cy=\x228\x22\x20rx=\x228\x22\x20ry=\x223\x22/><ellipse\x20cx=\x2234\x22\x20cy=\x226\x22\x20rx=\x224.5\x22\x20ry=\x223\x22/></g>',
        '/jira/dashboards/23864',
        '\x0a•\x20Deadline:\x20',
        '</option>',
        'viewBox',
        'attachShadow',
        'repeat',
        'getItem',
        'pct',
        '#2c6320',
        'fields',
        'Quá\x20deadline\x20hơn\x201\x20ngày,\x20tàn',
        'top',
        '#6a2c1e',
        '#5f4330',
        ')\x22><path\x20d=\x22M0\x2013C-7\x209-12\x201-10-5C-8-10-3-9\x200-7C3-9\x208-10\x2010-5C12\x201\x207\x209\x200\x2013Z\x22\x20fill=\x22',
        '🍎\x20Táo',
        'pathname',
        'l1.7\x204.3\x204.3\x201.7-4.3\x201.7-1.7\x204.3-1.7-4.3-4.3-1.7\x204.3-1.7Z\x22\x20fill=\x22#fff\x22\x20stroke=\x22#ffc21a\x22\x20stroke-width=\x220.8\x22/>',
        '20px',
        '-3l2\x203',
        '#f2cc55',
        '\x22\x20r=\x220.9\x22\x20fill=\x22#222\x22/>',
        'url(#fl)',
        'json',
        'Bay\x20nè!',
        'Click:\x20Short\x20Form\x20|\x20Dbl-Click:\x20Detailed\x20Form',
        '\x2045q-2-8\x203-9l-1-3h5l-1\x203q5\x201\x203\x209Z\x22\x20fill=\x22#d2ad6b\x22\x20stroke=\x22#8a5426\x22\x20stroke-width=\x220.7\x22/>',
        'opacity',
        'Mới\x20gieo',
        'circle',
        'M54\x20108Q52\x2096\x2055\x2082',
        '<path\x20d=\x22M-2-3q1-4\x202-1q2-3\x202\x201Z\x22\x20fill=\x22#e03b30\x22/><circle\x20cx=\x223\x22\x20cy=\x223\x22\x20r=\x221.2\x22\x20fill=\x22#e03b30\x22/>',
        '#8f8f99',
        'settings-popup',
        'Hi\x20',
        '🌸\x20Hoa\x20anh\x20đào',
        'mr-db-panel',
        'grow',
        '#6e4a2c',
        '#d4e59a',
        'ctrlKey',
        '🔴\x20Jira\x20Tool\x20Pro:\x20Access\x20DENIED.\x20You\x20are\x20not\x20in\x20the\x20Editor\x20(E)\x20group.\x20Tên\x20đọc\x20được:\x20',
        'motion',
        '\x22\x20cy=\x22',
        'stroke=\x22',
        '\x2054\x20',
        '#filter-select-all',
        '#FEE2E2',
        'min',
        '#f4c20d',
        '\x2048',
        'c-5-3-4-8\x200-5c4-3\x205\x202\x200\x205Z\x22\x20fill=\x22#ff5c8a\x22/>',
        '<g\x20class=\x22fx-root\x22></g>',
        '8270415VmkoOB',
        'M-\x20Trinh\x20Kim\x20Ngoc\x20(Mon)',
        'total',
        '</div><div\x20class=\x22time-sub\x22>[',
        '#ffc1d8',
        'match',
        'mr-filter-btn',
        'visibility',
        'link[rel*=\x27icon\x27]',
        'assignee',
        'db-list',
        's\x22><g\x20class=\x22',
        'url(#fw)',
        '</g>',
        'title',
        '#86EFAC',
        '#9a6a00',
        '#22A06B',
        'toString',
        '</svg>',
        'month',
        ';\x22\x20onclick=\x22window.open(\x27/browse/',
        'dispatchEvent',
        '#25648f',
        '#6e4630',
        '#ad8a45',
        '#e8a13a',
        'createElement',
        'q1.5\x201.2\x203\x200',
        'closest',
        'Overdue\x20',
        'round',
        '<circle\x20class=\x22farm-dirt\x22\x20style=\x22animation-delay:-',
        'host',
        '🦆\x20Vịt',
        '#b51f52',
        'writeText',
        '#6a5024',
        'getElementById',
        '...',
        'KeyS',
        '[data-mini]',
        'radialGradient\x20cx=\x220.35\x22\x20cy=\x220.3\x22\x20r=\x220.75\x22',
        ')\x22><circle\x20r=\x224\x22\x20fill=\x22',
        'code',
        'in\x20progress',
        'M38\x2068Q34\x2056\x2036\x2042M72\x2064Q74\x2052\x2070\x2036M30\x2061L16\x2062M80\x2058L94\x2062M52\x2042L40\x2030M52\x2036L64\x2022',
        '\x20id=\x22',
        '#4c9a2a',
        'Copied\x20Full\x20Slack!',
        'value',
        'ripe',
        '17430AJkdWp',
        'chicken',
        '<circle\x20cx=\x226\x22\x20cy=\x22-0.5\x22\x20r=\x222.4\x22\x20fill=\x22#e8622c\x22/><circle\x20cx=\x226.8\x22\x20cy=\x22-1.2\x22\x20r=\x220.6\x22\x20fill=\x22#222\x22/></g></g>',
        '#44281a',
        'quality\x20control\x202',
        'Task:\x20[',
        '#e8dcc0',
        '#5cae38',
        'Unassigned',
        '#6e4a1c',
        ']\x20⏱\x20',
        'style',
        'db-header',
        '\x0aPhím\x20tắt:\x20Alt+',
        'fbark',
        'block',
        '--box-color',
        'q-18-10-10-28q0\x2018\x2010\x2028q10-10\x2010-28q8\x2018-10\x2028Z\x22\x20fill=\x22#7fbf3f\x22/>',
        '.btn-tool[data-key=\x22',
        'description',
        '#b4b4bd',
        'altKey',
        'left',
        'en-GB',
        'mr-filter-popup',
        'mouseenter',
        'getAttribute',
        '<circle\x20cx=\x2277\x22\x20cy=\x2288\x22\x20r=\x229\x22\x20fill=\x22#5c4326\x22/>',
        'late\x20',
        '#d97c00',
        '.customfield_10701\x20time',
        'M52\x20104Q54\x2090\x2052\x2076M57\x20100Q55\x2090\x2057\x2080',
        'timer',
        ']</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-assignee\x22>',
        '#d9730d',
        'sin',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host\x20{\x20--bg-panel:\x20#ffffff;\x20--border-color:\x20#dfe1e6;\x20--text-primary:\x20#172b4d;\x20--text-label:\x20#5e6c84;\x20--bg-box:\x20#ebecf0;\x20--bg-action:\x20#fafbfc;\x20--box-shadow:\x200\x204px\x2012px\x20rgba(9,\x2030,\x2066,\x200.15);\x20--marker-color:\x20#172b4d;\x20--track-bg:\x20#ebecf0;\x20--header-bg:\x20#f4f5f7;\x20--interval-color:\x20rgba(9,\x2030,\x2066,\x200.35);\x20--btn-neutral-bg:\x20#091e420f;\x20--btn-neutral-hover:\x20#091e4224;\x20--btn-neutral-text:\x20#42526e;\x20--btn-slack-bg:\x20#1d2125;\x20--btn-slack-text:\x20#ffffff;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode)\x20{\x20--bg-panel:\x20#22272b;\x20--border-color:\x20#454f59;\x20--text-primary:\x20#b6c2cf;\x20--text-label:\x20#8c9bab;\x20--bg-box:\x20#2c333a;\x20--bg-action:\x20#1d2125;\x20--box-shadow:\x200\x204px\x2016px\x20rgba(0,\x200,\x200,\x200.6);\x20--marker-color:\x20#b6c2cf;\x20--track-bg:\x20#2c333a;\x20--header-bg:\x20#1d2125;\x20--interval-color:\x20rgba(255,\x20255,\x20255,\x200.35);\x20--btn-neutral-bg:\x20#a6c5e229;\x20--btn-neutral-hover:\x20#a6c5e23d;\x20--btn-neutral-text:\x20#b6c2cf;\x20--btn-slack-bg:\x20#b6c2cf;\x20--btn-slack-text:\x20#1d2125;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x201.\x20IRIDESCENT\x20GLASS\x20THEME\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.panel,\x20:host(.theme-iridescent)\x20.settings-content,\x20:host(.theme-iridescent)\x20.dashboard-panel\x20{\x20background:\x20linear-gradient(135deg,\x20rgba(255,\x20230,\x20240,\x200.75),\x20rgba(230,\x20245,\x20255,\x200.75),\x20rgba(245,\x20235,\x20255,\x200.75))\x20!important;\x20backdrop-filter:\x20blur(20px)\x20saturate(180%);\x20-webkit-backdrop-filter:\x20blur(20px)\x20saturate(180%);\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.8);\x20box-shadow:\x200\x208px\x2032px\x200\x20rgba(31,\x2038,\x20135,\x200.12);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.panel,\x20:host(.dark-mode.theme-iridescent)\x20.settings-content,\x20:host(.dark-mode.theme-iridescent)\x20.dashboard-panel\x20{\x20background:\x20linear-gradient(135deg,\x20rgba(80,\x2050,\x20100,\x200.65),\x20rgba(40,\x2070,\x20110,\x200.65),\x20rgba(60,\x2050,\x2090,\x200.65))\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.15);\x20box-shadow:\x200\x208px\x2032px\x200\x20rgba(0,\x200,\x200,\x200.5);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.oslo-clock,\x20:host(.theme-iridescent)\x20.progress-container,\x20:host(.theme-iridescent)\x20.action-zone,\x20:host(.theme-iridescent)\x20.db-header\x20{\x20background:\x20transparent\x20!important;\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.3)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.oslo-clock,\x20:host(.dark-mode.theme-iridescent)\x20.progress-container,\x20:host(.dark-mode.theme-iridescent)\x20.action-zone,\x20:host(.dark-mode.theme-iridescent)\x20.db-header\x20{\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.08)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.progress-details\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.3)\x20!important;\x20box-shadow:\x20inset\x200\x201px\x203px\x20rgba(255,\x20255,\x20255,\x200.7);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.progress-details\x20{\x20background:\x20rgba(0,\x200,\x200,\x200.25)\x20!important;\x20box-shadow:\x20inset\x200\x201px\x203px\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.box\x20{\x20box-shadow:\x200\x202px\x206px\x20rgba(0,0,0,0.08);\x20border:\x201px\x20solid\x20rgba(255,255,255,0.4);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.box\x20{\x20box-shadow:\x200\x202px\x206px\x20rgba(0,0,0,0.3);\x20border:\x201px\x20solid\x20rgba(255,255,255,0.15);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.4)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.5);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.7)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.1)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x202.\x20APPLE\x20VISIONOS\x20LIQUID\x20GLASS\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.panel,\x20:host(.theme-liquid)\x20.settings-content,\x20:host(.theme-liquid)\x20.dashboard-panel\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.12)\x20!important;\x20backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(110%);\x20-webkit-backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(110%);\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.4);\x20border-radius:\x2018px;\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,\x200,\x200,\x200.12),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.8);\x20transition:\x20all\x200.5s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.panel::after,\x20:host(.theme-liquid)\x20.settings-content::after,\x20:host(.theme-liquid)\x20.dashboard-panel::after\x20{\x20content:\x20\x27\x27;\x20position:\x20absolute;\x20top:\x200;\x20left:\x200;\x20right:\x200;\x20height:\x2045%;\x20background:\x20linear-gradient(180deg,\x20rgba(255,255,255,0.2)\x200%,\x20transparent\x20100%);\x20pointer-events:\x20none;\x20z-index:\x201;\x20border-radius:\x2018px\x2018px\x200\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.panel,\x20:host(.dark-mode.theme-liquid)\x20.settings-content,\x20:host(.dark-mode.theme-liquid)\x20.dashboard-panel\x20{\x20background:\x20rgba(20,\x2020,\x2022,\x200.25)\x20!important;\x20backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(120%);\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.15);\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,\x200,\x200,\x200.4),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.2);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.panel::after,\x20:host(.dark-mode.theme-liquid)\x20.settings-content::after,\x20:host(.dark-mode.theme-liquid)\x20.dashboard-panel::after\x20{\x20background:\x20linear-gradient(180deg,\x20rgba(255,255,255,0.08)\x200%,\x20transparent\x20100%);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.oslo-clock,\x20:host(.theme-liquid)\x20.progress-container,\x20:host(.theme-liquid)\x20.action-zone,\x20:host(.theme-liquid)\x20.db-header\x20{\x20background:\x20transparent\x20!important;\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.15)\x20!important;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.oslo-clock,\x20:host(.dark-mode.theme-liquid)\x20.progress-container,\x20:host(.dark-mode.theme-liquid)\x20.action-zone,\x20:host(.dark-mode.theme-liquid)\x20.db-header\x20{\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.08)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.box\x20{\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2035%,\x20rgba(255,255,255,0.3))\x20!important;\x20backdrop-filter:\x20blur(12px);\x20-webkit-backdrop-filter:\x20blur(12px);\x20border:\x201px\x20solid\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2060%,\x20rgba(255,255,255,0.6));\x20color:\x20#172B4D\x20!important;\x20border-radius:\x208px;\x20box-shadow:\x200\x204px\x2012px\x20rgba(0,0,0,0.05),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.6);\x20transition:\x20all\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.box\x20{\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2040%,\x20rgba(0,0,0,0.4))\x20!important;\x20border:\x201px\x20solid\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2060%,\x20rgba(255,255,255,0.15));\x20color:\x20#ffffff\x20!important;\x20box-shadow:\x200\x204px\x2012px\x20rgba(0,0,0,0.3),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.15);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.box:hover\x20{\x20transform:\x20translateY(-1px)\x20scale(1.02);\x20box-shadow:\x200\x206px\x2016px\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2040%,\x20transparent),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.8);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.progress-details\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.3);\x20box-shadow:\x20inset\x200\x201px\x202px\x20rgba(255,\x20255,\x20255,\x200.6);\x20border-radius:\x208px;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.progress-details\x20{\x20background:\x20rgba(0,\x200,\x200,\x200.2)\x20!important;\x20border-color:\x20rgba(255,255,255,0.1);\x20box-shadow:\x20inset\x200\x201px\x202px\x20rgba(255,\x20255,\x20255,\x200.05);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.4);\x20box-shadow:\x200\x202px\x208px\x20rgba(0,0,0,0.05),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.8);\x20border-radius:\x208px;\x20position:\x20relative;\x20z-index:\x202;\x20transition:\x20all\x200.3s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.4)\x20!important;\x20transform:\x20translateY(-2px)\x20scale(1.05);\x20box-shadow:\x200\x206px\x2012px\x20rgba(0,0,0,0.1),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.05)\x20!important;\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.1);\x20box-shadow:\x200\x202px\x208px\x20rgba(0,0,0,0.2),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.15)\x20!important;\x20box-shadow:\x200\x206px\x2012px\x20rgba(0,0,0,0.4),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.25);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20DASHBOARD\x20RADAR\x20PANEL\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.dashboard-panel\x20{\x20width:\x20282px;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x2012px;\x20box-shadow:\x20var(--box-shadow);\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20display:\x20none;\x20flex-direction:\x20column;\x20overflow:\x20visible;\x20position:\x20relative;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-header\x20{\x20padding:\x2011px\x2012px;\x20font-size:\x2010px;\x20font-weight:\x20800;\x20text-align:\x20center;\x20background:\x20var(--header-bg);\x20color:\x20var(--text-primary);\x20border-bottom:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x2012px\x2012px\x200\x200;\x20letter-spacing:\x200.6px;\x20display:\x20flex;\x20justify-content:\x20space-between;\x20align-items:\x20center;\x20position:\x20relative;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-header\x20.btn-settings\x20{\x20position:\x20relative;\x20top:\x200;\x20left:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-filter-active::after\x20{\x20content:\x20\x27\x27;\x20position:\x20absolute;\x20top:\x201px;\x20right:\x201px;\x20width:\x206px;\x20height:\x206px;\x20border-radius:\x2050%;\x20background:\x20#EF4444;\x20box-shadow:\x200\x200\x200\x201.5px\x20var(--header-bg);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Popup\x20lọc\x20theo\x20màu\x20Deadline\x20-\x20neo\x20ngay\x20dưới\x20header,\x20không\x20bị\x20che\x20khuất\x20bởi\x20list\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-popup\x20{\x20display:\x20none;\x20position:\x20absolute;\x20bottom:\x20calc(100%\x20+\x208px);\x20right:\x208px;\x20width:\x20200px;\x20z-index:\x20999999;\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x2010px;\x20box-shadow:\x200\x2014px\x2030px\x20rgba(0,0,0,0.2);\x20padding:\x2010px;\x20text-align:\x20left;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-title\x20{\x20font-size:\x208.5px;\x20font-weight:\x20800;\x20color:\x20var(--text-label);\x20text-transform:\x20uppercase;\x20letter-spacing:\x200.5px;\x20margin-bottom:\x206px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-row\x20{\x20display:\x20flex;\x20align-items:\x20center;\x20gap:\x207px;\x20font-size:\x2010.5px;\x20font-weight:\x20600;\x20color:\x20var(--text-primary);\x20padding:\x205px\x204px;\x20border-radius:\x206px;\x20cursor:\x20pointer;\x20letter-spacing:\x20normal;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-row:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-row\x20input\x20{\x20width:\x2013px;\x20height:\x2013px;\x20cursor:\x20pointer;\x20margin:\x200;\x20flex-shrink:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-actions\x20{\x20display:\x20flex;\x20gap:\x206px;\x20margin-top:\x206px;\x20padding-top:\x206px;\x20border-top:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-actions\x20button\x20{\x20flex:\x201;\x20font-size:\x2010px;\x20font-weight:\x20700;\x20padding:\x205px;\x20border:\x20none;\x20border-radius:\x206px;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--btn-neutral-text);\x20cursor:\x20pointer;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-actions\x20button:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-list\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x209px;\x20padding:\x2010px;\x20max-height:\x20420px;\x20overflow-y:\x20auto;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-list::-webkit-scrollbar\x20{\x20width:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-list::-webkit-scrollbar-thumb\x20{\x20background:\x20var(--border-color);\x20border-radius:\x202px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Card\x20gộp\x20nhóm:\x20mỗi\x20hàng\x20là\x201\x20box\x20độc\x20lập,\x20tự\x20có\x20màu\x20nền\x20riêng\x20(không\x20bọc\x20chung\x201\x20khối\x20overflow:hidden\x20để\x20tránh\x20lỗi\x20co\x20rúm)\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-group\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-group-framed\x20{\x20border:\x201.5px\x20solid\x20var(--box-accent,\x20var(--border-color));\x20border-radius:\x2014px;\x20padding:\x206px;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-card-main\x20{\x20display:\x20flex;\x20align-items:\x20flex-start;\x20gap:\x2010px;\x20padding:\x2010px\x2012px;\x20min-height:\x2040px;\x20border-radius:\x2010px;\x20border-left:\x204px\x20solid\x20var(--box-accent,\x20transparent);\x20background:\x20var(--box-bg,\x20var(--bg-box));\x20color:\x20var(--box-color,\x20var(--text-primary));\x20box-shadow:\x200\x202px\x208px\x20rgba(9,\x2030,\x2066,\x200.10);\x20cursor:\x20pointer;\x20transition:\x20transform\x200.2s\x20ease,\x20box-shadow\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-card-main:hover\x20{\x20transform:\x20translateY(-1px);\x20box-shadow:\x200\x205px\x2014px\x20rgba(9,\x2030,\x2066,\x200.16);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-time\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20align-items:\x20center;\x20justify-content:\x20center;\x20min-width:\x2044px;\x20gap:\x202px;\x20padding-top:\x201px;\x20color:\x20var(--box-color,\x20var(--text-primary));\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-time-icon\x20{\x20font-size:\x2013px;\x20line-height:\x201;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-time-val\x20{\x20font-size:\x2011px;\x20font-weight:\x20800;\x20line-height:\x201.15;\x20white-space:\x20nowrap;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-info\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x203px;\x20flex:\x201;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-key\x20{\x20font-size:\x2011.5px;\x20font-weight:\x20800;\x20white-space:\x20nowrap;\x20overflow:\x20hidden;\x20text-overflow:\x20ellipsis;\x20display:\x20flex;\x20align-items:\x20center;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-key\x20span\x20{\x20font-weight:\x20600;\x20opacity:\x200.75;\x20font-size:\x2010px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-assignee\x20{\x20font-size:\x2010.5px;\x20font-weight:\x20600;\x20opacity:\x200.9;\x20line-height:\x201.3;\x20white-space:\x20normal;\x20word-break:\x20break-word;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-operator\x20{\x20font-size:\x2010px;\x20font-weight:\x20700;\x20opacity:\x200.85;\x20white-space:\x20nowrap;\x20overflow:\x20hidden;\x20text-overflow:\x20ellipsis;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-empty\x20{\x20text-align:\x20center;\x20padding:\x2012px;\x20font-size:\x2010.5px;\x20color:\x20var(--text-label);\x20font-weight:\x20600;\x20line-height:\x201.4;\x20word-break:\x20break-word;\x20white-space:\x20normal;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20SINGLE\x20ISSUE\x20BASE\x20PANEL\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel\x20{\x20width:\x20170px;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x206px;\x20box-shadow:\x20var(--box-shadow);\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20display:\x20flex;\x20flex-direction:\x20column;\x20overflow:\x20hidden;\x20transition:\x20width\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20transform\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20position:\x20relative;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20{\x20width:\x20220px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-container\x20{\x20padding-top:\x2012px;\x20padding-bottom:\x2010px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-track\x20{\x20height:\x2010px;\x20margin-top:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-interval\x20{\x20height:\x2014px;\x20top:\x20-2px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-marker,\x20.panel.zoomed\x20.marker-deadline\x20{\x20height:\x2016px;\x20top:\x20-3px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-label\x20{\x20display:\x20block;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-details\x20{\x20display:\x20flex;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20{\x20width:\x20auto;\x20min-width:\x2080px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20>\x20:not(.oslo-clock)\x20{\x20display:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.oslo-clock\x20{\x20border-bottom:\x20none;\x20padding:\x206px\x2012px;\x20flex-direction:\x20row;\x20gap:\x208px;\x20align-items:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.shift-text\x20{\x20gap:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.time-sub\x20{\x20display:\x20none;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize\x20{\x20position:\x20absolute;\x20top:\x204px;\x20right:\x204px;\x20background:\x20none;\x20border:\x20none;\x20font-size:\x2010px;\x20font-weight:\x20bold;\x20color:\x20var(--text-label);\x20cursor:\x20pointer;\x20padding:\x202px\x206px;\x20border-radius:\x203px;\x20z-index:\x2020;\x20transition:\x20background\x200.2s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-settings\x20{\x20position:\x20absolute;\x20top:\x204px;\x20left:\x204px;\x20background:\x20none;\x20border:\x20none;\x20font-size:\x2011px;\x20cursor:\x20pointer;\x20padding:\x202px\x206px;\x20border-radius:\x203px;\x20z-index:\x2020;\x20transition:\x20background\x200.2s;\x20color:\x20var(--text-label);\x20filter:\x20grayscale(1);\x20opacity:\x200.7;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-settings:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20filter:\x20grayscale(0);\x20opacity:\x201;}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.oslo-clock\x20{\x20position:\x20relative;\x20text-align:\x20center;\x20padding:\x208px\x200\x206px\x200;\x20background:\x20var(--header-bg);\x20color:\x20var(--text-primary);\x20border-bottom:\x201px\x20solid\x20var(--border-color);\x20overflow:\x20hidden;\x20display:\x20flex;\x20flex-direction:\x20column;\x20justify-content:\x20center;\x20line-height:\x201;\x20transition:\x20all\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.norway-flag\x20{\x20display:\x20inline-block;\x20width:\x2013px;\x20height:\x209.5px;\x20background:\x20url(\x22data:image/svg+xml;utf8,<svg\x20xmlns=\x27http://www.w3.org/2000/svg\x27\x20viewBox=\x270\x200\x2022\x2016\x27><rect\x20width=\x2722\x27\x20height=\x2716\x27\x20fill=\x27%23ba0c2f\x27/><g\x20fill=\x27%23fff\x27><rect\x20width=\x274\x27\x20height=\x2716\x27\x20x=\x276\x27/><rect\x20width=\x2722\x27\x20height=\x274\x27\x20y=\x276\x27/></g><g\x20fill=\x27%2300205b\x27><rect\x20width=\x272\x27\x20height=\x2716\x27\x20x=\x277\x27/><rect\x20width=\x2722\x27\x20height=\x272\x27\x20y=\x277\x27/></g></svg>\x22)\x20no-repeat\x20center/contain;\x20vertical-align:\x20-1px;\x20margin-right:\x203px;\x20border-radius:\x201px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-fill\x20{\x20position:\x20absolute;\x20bottom:\x200;\x20left:\x200;\x20height:\x202px;\x20background:\x20rgba(34,\x20160,\x20107,\x200.5);\x20width:\x200%;\x20z-index:\x201;\x20transition:\x20width\x201s\x20linear,\x20background\x200.5s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-text\x20{\x20position:\x20relative;\x20z-index:\x202;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-main\x20{\x20font-size:\x2010.5px;\x20font-weight:\x20800;\x20letter-spacing:\x200.5px;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-sub\x20{\x20font-size:\x209.5px;\x20font-weight:\x20600;\x20opacity:\x200.85;\x20letter-spacing:\x200px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.info-zone\x20{\x20padding:\x208px\x208px\x204px\x208px;\x20display:\x20flex;\x20flex-direction:\x20row;\x20gap:\x206px;\x20align-items:\x20stretch;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-left\x20{\x20flex:\x206.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-right\x20{\x20flex:\x203.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20min-width:\x200;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.label\x20{\x20font-size:\x208px;\x20color:\x20var(--text-label);\x20font-weight:\x20800;\x20text-transform:\x20uppercase;\x20margin-bottom:\x200px;\x20letter-spacing:\x200.2px;\x20white-space:\x20nowrap;\x20overflow:\x20visible;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box\x20{\x20background:\x20var(--box-bg,\x20var(--bg-box));\x20color:\x20var(--box-color,\x20var(--text-primary));\x20font-size:\x2012px;\x20font-weight:\x20800;\x20padding:\x206px\x208px;\x20border-radius:\x204px;\x20text-align:\x20left;\x20white-space:\x20nowrap;\x20display:\x20flex;\x20align-items:\x20center;\x20box-sizing:\x20border-box;\x20justify-content:\x20flex-start;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap\x20{\x20font-size:\x2011.5px;\x20font-weight:\x20700;\x20cursor:\x20pointer;\x20opacity:\x200.5;\x20transition:\x20all\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap.active-val\x20{\x20opacity:\x201;\x20font-weight:\x20800;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container\x20{\x20padding:\x204px\x208px\x2010px\x208px;\x20background:\x20var(--bg-panel);\x20display:\x20block;\x20border-bottom:\x201px\x20solid\x20transparent;\x20transition:\x20padding\x200.3s,\x20background\x200.2s;\x20cursor:\x20pointer;\x20user-select:\x20none;\x20-webkit-user-select:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container:hover\x20{\x20background:\x20var(--bg-action);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track\x20{\x20height:\x206px;\x20background:\x20var(--track-bg);\x20border-radius:\x203px;\x20position:\x20relative;\x20overflow:\x20visible;\x20margin-top:\x208px;\x20transition:\x20margin\x200.3s,\x20height\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track:first-child\x20{\x20margin-top:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-fill\x20{\x20background:\x20var(--box-bg,\x20#22A06B);\x20height:\x20100%;\x20width:\x200%;\x20border-radius:\x203px;\x20transition:\x20width\x200.6s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20background-color\x200.4s\x20ease;\x20position:\x20relative;\x20z-index:\x201;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.progress-fill\x20{\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2085%,\x20transparent)\x20!important;\x20box-shadow:\x200\x200\x208px\x20var(--box-bg),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.5);\x20border-radius:\x204px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-interval\x20{\x20position:\x20absolute;\x20top:\x20-2px;\x20height:\x2010px;\x20width:\x202px;\x20background:\x20var(--interval-color);\x20z-index:\x203;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20var(--marker-color);\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20#DE350B;\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-yellow\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20#FFC400;\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-red-warn\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20rgba(222,\x2053,\x2011,\x200.6);\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-label\x20{\x20position:\x20absolute;\x20font-size:\x208.5px;\x20font-weight:\x20700;\x20display:\x20none;\x20white-space:\x20nowrap;\x20background:\x20var(--bg-panel);\x20padding:\x201px\x203px;\x20border-radius:\x202px;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20.marker-label\x20{\x20top:\x20-14px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20.marker-label\x20{\x20top:\x2018px;\x20left:\x20auto;\x20right:\x200;\x20transform:\x20none;\x20color:\x20#DE350B;\x20padding-right:\x200;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-details\x20{\x20display:\x20none;\x20flex-direction:\x20column;\x20font-size:\x2010.5px;\x20margin-top:\x2012px;\x20gap:\x204px;\x20font-weight:\x20600;\x20padding:\x206px;\x20background:\x20var(--bg-box);\x20border-radius:\x204px;\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.det-row\x20{\x20display:\x20flex;\x20justify-content:\x20space-between;\x20align-items:\x20center;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.action-zone\x20{\x20padding:\x208px;\x20background:\x20var(--bg-action);\x20display:\x20flex;\x20gap:\x204px;\x20border-top:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool\x20{\x20flex:\x201;\x20height:\x2028px;\x20border:\x20none;\x20border-radius:\x204px;\x20font-weight:\x20700;\x20font-size:\x2012.5px;\x20cursor:\x20pointer;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--btn-neutral-text);\x20transition:\x20all\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20CHẾ\x20ĐỘ\x20TỐI\x20GIẢN:\x20phẳng,\x20màu\x20chỉ\x20dùng\x20cho\x20trạng\x20thái\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-bar\x20{\x20display:\x20none;\x20flex-direction:\x20column;\x20position:\x20relative;\x20z-index:\x202;\x20font-variant-numeric:\x20tabular-nums;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-row\x20{\x20display:\x20flex;\x20flex-wrap:\x20wrap;\x20align-items:\x20center;\x20column-gap:\x207px;\x20min-height:\x2028px;\x20padding:\x200\x206px\x200\x2011px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-dot\x20{\x20width:\x2013px;\x20height:\x2016px;\x20flex:\x20none;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-dot\x20svg\x20{\x20display:\x20block;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-time\x20{\x20font-size:\x2011px;\x20line-height:\x2016px;\x20font-weight:\x20700;\x20letter-spacing:\x20-0.2px;\x20white-space:\x20nowrap;\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-sub,\x20.mini-gap\x20{\x20display:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-track\x20{\x20flex:\x201;\x20position:\x20relative;\x20height:\x203px;\x20border-radius:\x203px;\x20background:\x20rgba(9,\x2030,\x2066,\x200.10);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode)\x20.mini-track\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.14);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-fill\x20{\x20position:\x20absolute;\x20left:\x200;\x20top:\x200;\x20bottom:\x200;\x20border-radius:\x203px;\x20transition:\x20width\x200.6s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-flag\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20bottom:\x20-3px;\x20width:\x202px;\x20margin-left:\x20-1px;\x20border-radius:\x201px;\x20background:\x20var(--marker-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-gear\x20{\x20border:\x20none;\x20background:\x20none;\x20cursor:\x20pointer;\x20width:\x2018px;\x20height:\x2018px;\x20padding:\x200;\x20border-radius:\x2050%;\x20font-size:\x209.5px;\x20line-height:\x2018px;\x20filter:\x20grayscale(1);\x20opacity:\x200.4;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-gear:hover\x20{\x20opacity:\x200.9;\x20background:\x20var(--btn-neutral-bg);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-detail\x20{\x20max-height:\x200;\x20opacity:\x200;\x20overflow:\x20hidden;\x20padding:\x200\x2013px;\x20transition:\x20max-height\x200.25s\x20ease,\x20opacity\x200.2s\x20ease,\x20padding\x200.25s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-meta\x20{\x20display:\x20grid;\x20grid-template-columns:\x201fr\x20auto\x201fr;\x20column-gap:\x208px;\x20font-size:\x2010px;\x20line-height:\x2013px;\x20white-space:\x20nowrap;\x20color:\x20var(--text-label);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-meta\x20span\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20overflow:\x20hidden;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-meta\x20.mini-dl\x20{\x20align-items:\x20flex-end;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-meta\x20b\x20{\x20font-size:\x2012px;\x20line-height:\x2016px;\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-meta\x20.mini-total\x20{\x20font-weight:\x20600;\x20text-align:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-ticks\x20{\x20display:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view.open\x20.mini-ticks\x20{\x20display:\x20block;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-ticks\x20i\x20{\x20position:\x20absolute;\x20top:\x200;\x20bottom:\x200;\x20width:\x201.5px;\x20margin-left:\x20-0.75px;\x20background:\x20var(--bg-panel);\x20box-shadow:\x200\x200\x200\x200.5px\x20rgba(127,\x20137,\x20155,\x200.7);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-meta\x20em\x20{\x20font-style:\x20normal;\x20font-weight:\x20600;\x20min-height:\x2013px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-tools\x20{\x20display:\x20flex;\x20gap:\x206px;\x20margin-top:\x209px;\x20padding-top:\x209px;\x20border-top:\x201px\x20solid\x20rgba(127,\x20137,\x20155,\x200.22);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.mini-tools\x20.btn-tool\x20{\x20height:\x2026px;\x20font-size:\x2011.5px;\x20font-weight:\x20600;\x20border-radius:\x208px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view\x20.mini-tools\x20.btn-tool:hover\x20{\x20transform:\x20none;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view\x20{\x20width:\x20166px;\x20border-radius:\x2014px;\x20box-shadow:\x200\x204px\x2014px\x20rgba(16,\x2024,\x2040,\x200.14);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view\x20>\x20:not(.mini-bar)\x20{\x20display:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view\x20>\x20.mini-bar\x20{\x20display:\x20flex;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view.open\x20{\x20width:\x20272px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Bố\x20cục\x20cố\x20định:\x20mỗi\x20phần\x20có\x20ô\x20riêng\x20trong\x20lưới,\x20không\x20xê\x20dịch\x20theo\x20nội\x20dung\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view.open\x20.mini-row\x20{\x20display:\x20grid;\x20grid-template-columns:\x2013px\x20101px\x201fr\x2066px\x2018px;\x20grid-template-rows:\x2022px\x2025px;\x20grid-template-areas:\x20\x22dot\x20time\x20time\x20gap\x20gear\x22\x20\x22track\x20track\x20track\x20track\x20track\x22;\x20column-gap:\x207px;\x20padding:\x2010px\x209px\x200\x2013px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view.open\x20.mini-dot\x20{\x20grid-area:\x20dot;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view.open\x20.mini-time\x20{\x20grid-area:\x20time;\x20font-size:\x2016px;\x20overflow:\x20hidden;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view.open\x20.mini-time.counting::after\x20{\x20content:\x20\x22\x20left\x22;\x20font-size:\x2010.5px;\x20font-weight:\x20500;\x20color:\x20var(--text-label);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view.open\x20.mini-gap\x20{\x20grid-area:\x20gap;\x20display:\x20block;\x20box-sizing:\x20border-box;\x20width:\x2066px;\x20text-align:\x20center;\x20font-size:\x2010px;\x20font-weight:\x20600;\x20line-height:\x2016px;\x20border-radius:\x2099px;\x20border:\x201px\x20solid\x20rgba(127,\x20137,\x20155,\x200.35);\x20color:\x20var(--text-primary);\x20white-space:\x20nowrap;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view.open\x20.mini-gear\x20{\x20grid-area:\x20gear;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view.open\x20.mini-track\x20{\x20grid-area:\x20track;\x20align-self:\x20center;\x20height:\x204px;\x20margin-right:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view.open\x20.mini-detail\x20{\x20max-height:\x20130px;\x20opacity:\x201;\x20padding:\x200\x2013px\x2010px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Apple\x20Liquid:\x20giữ\x20bố\x20cục,\x20đổi\x20nền\x20sang\x20kính\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.panel.mini-view\x20{\x20background:\x20linear-gradient(180deg,\x20rgba(255,255,255,0.62),\x20rgba(255,255,255,0.34))\x20!important;\x20backdrop-filter:\x20blur(22px)\x20saturate(180%);\x20-webkit-backdrop-filter:\x20blur(22px)\x20saturate(180%);\x20border:\x201px\x20solid\x20rgba(255,255,255,0.75);\x20border-radius:\x2014px;\x20box-shadow:\x200\x208px\x2024px\x20rgba(0,0,0,0.12),\x20inset\x200\x201px\x200\x20rgba(255,255,255,0.9);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.panel.mini-view\x20{\x20background:\x20linear-gradient(180deg,\x20rgba(60,63,72,0.62),\x20rgba(24,26,32,0.5))\x20!important;\x20border-color:\x20rgba(255,255,255,0.16);\x20box-shadow:\x200\x208px\x2024px\x20rgba(0,0,0,0.4),\x20inset\x200\x201px\x200\x20rgba(255,255,255,0.18);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.panel.mini-view::after\x20{\x20display:\x20none;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Viền\x20cảnh\x20báo\x20Target\x20Gap\x20(áp\x20dụng\x20cho\x20mọi\x20theme)\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host\x20.panel.mini-view.gap-warn,\x20:host\x20.panel.mini-view.gap-warn.open\x20{\x20border:\x201.5px\x20solid\x20#f97316\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host\x20.panel.mini-view.gap-danger,\x20:host\x20.panel.mini-view.gap-danger.open\x20{\x20border:\x201.5px\x20solid\x20#ef4444\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view.gap-warn.open\x20.mini-gap\x20{\x20border-color:\x20#f97316;\x20color:\x20#e8650c;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.mini-view.gap-danger.open\x20.mini-gap\x20{\x20border-color:\x20#ef4444;\x20color:\x20#ef4444;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20FARM\x20VIEW\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-box\x20{\x20display:\x20none;\x20padding:\x202px\x208px\x206px\x208px;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.farm-view\x20.farm-box\x20{\x20display:\x20block;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.farm-view\x20.progress-container\x20{\x20display:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-garden\x20{\x20position:\x20relative;\x20border-radius:\x208px\x208px\x200\x200;\x20overflow:\x20hidden;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-land\x20{\x20position:\x20relative;\x20height:\x205px;\x20background:\x20#8a5a36;\x20border-radius:\x200\x200\x206px\x206px;\x20overflow:\x20hidden;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-water\x20{\x20position:\x20absolute;\x20top:\x200;\x20bottom:\x200;\x20left:\x200;\x20transition:\x20width\x200.6s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-flag\x20{\x20position:\x20absolute;\x20top:\x200;\x20bottom:\x200;\x20width:\x202px;\x20margin-left:\x20-1px;\x20background:\x20#ffffff;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-info\x20{\x20position:\x20relative;\x20height:\x2013px;\x20margin-top:\x202px;\x20font-size:\x209px;\x20font-weight:\x20700;\x20line-height:\x2013px;\x20font-variant-numeric:\x20tabular-nums;\x20white-space:\x20nowrap;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-target\x20{\x20position:\x20absolute;\x20top:\x200;\x20transform:\x20translateX(-50%);\x20color:\x20var(--text-label);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-deadline\x20{\x20position:\x20absolute;\x20top:\x200;\x20right:\x200;\x20color:\x20#DE350B;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-hoe\x20{\x20transform-origin:\x202px\x20-13px;\x20animation:\x20farm-hoe\x201s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-dirt\x20{\x20animation:\x20farm-dirt\x201s\x20ease-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-drop\x20{\x20animation:\x20farm-drop\x200.9s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-truck\x20{\x20animation:\x20farm-truck\x200.5s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-hoe\x20{\x200%,\x20100%\x20{\x20transform:\x20rotate(-25deg);\x20}\x2050%\x20{\x20transform:\x20rotate(15deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-dirt\x20{\x20from\x20{\x20transform:\x20translate(0,\x200);\x20opacity:\x201;\x20}\x20to\x20{\x20transform:\x20translate(4px,\x20-8px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-drop\x20{\x20from\x20{\x20transform:\x20translate(0,\x200);\x20opacity:\x201;\x20}\x20to\x20{\x20transform:\x20translate(3px,\x209px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-truck\x20{\x20from\x20{\x20transform:\x20translateY(0);\x20}\x20to\x20{\x20transform:\x20translateY(-0.8px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-sway\x20{\x20transform-origin:\x2054px\x20108px;\x20animation:\x20farm-sway\x203s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-spark\x20{\x20animation:\x20farm-spark\x201.2s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fly\x20{\x20animation:\x20farm-fly\x209s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-wing\x20{\x20animation:\x20farm-spark\x200.35s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fall\x20{\x20animation:\x20farm-fall\x203.2s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-cloud\x20{\x20animation:\x20farm-cloud\x2014s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-sway\x20{\x200%,\x20100%\x20{\x20transform:\x20rotate(-4deg);\x20}\x2050%\x20{\x20transform:\x20rotate(4deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-spark\x20{\x200%,\x20100%\x20{\x20opacity:\x200.2;\x20}\x2050%\x20{\x20opacity:\x201;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-fly\x20{\x200%\x20{\x20transform:\x20translate(0,\x200);\x20}\x2033%\x20{\x20transform:\x20translate(40px,\x20-10px);\x20}\x2066%\x20{\x20transform:\x20translate(75px,\x206px);\x20}\x20100%\x20{\x20transform:\x20translate(115px,\x20-6px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-fall\x20{\x200%\x20{\x20transform:\x20translate(0,\x200);\x20opacity:\x201;\x20}\x20100%\x20{\x20transform:\x20translate(6px,\x2024px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-cloud\x20{\x20from\x20{\x20transform:\x20translateX(0);\x20}\x20to\x20{\x20transform:\x20translateX(60px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-wind\x20{\x20transform-origin:\x2054px\x20108px;\x20animation:\x20farm-wind\x205s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun\x20{\x20position:\x20absolute;\x20left:\x200;\x20top:\x200;\x20width:\x20100%;\x20height:\x20100%;\x20pointer-events:\x20none;\x20overflow:\x20hidden;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun\x20.water-btn,\x20.farm-fun\x20.pet-turn,\x20.farm-fun\x20.bug-wrap\x20{\x20pointer-events:\x20auto;\x20cursor:\x20pointer;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-plant\x20{\x20cursor:\x20pointer;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-shake\x20{\x20animation:\x20farm-shake\x200.8s\x20ease-in-out;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-pop\x20{\x20animation:\x20farm-pop\x200.8s\x20ease-out;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-cloud\x20{\x20animation:\x20fx-cloud\x203s\x20linear\x20forwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-rain\x20{\x20opacity:\x200;\x20animation:\x20fx-rain\x200.7s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-rise\x20{\x20opacity:\x200;\x20animation:\x20fx-rise\x201.4s\x20ease-out\x20forwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-drop\x20{\x20animation:\x20fx-drop\x200.9s\x20cubic-bezier(0.5,\x200,\x201,\x200.6)\x20forwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-wiggle\x20{\x20animation:\x20fx-wiggle\x200.6s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-move\x20.pet-leg\x20{\x20animation:\x20pet-leg\x200.7s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-tail\x20{\x20transform-box:\x20fill-box;\x20transform-origin:\x20bottom\x20right;\x20animation:\x20pet-leg\x201.2s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun\x20.pose-walk,\x20.farm-fun\x20.pose-sit,\x20.farm-fun\x20.pose-sleep,\x20.farm-fun\x20.pet-ball\x20{\x20display:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun[data-pose=\x22walk\x22]\x20.pose-walk,\x20.farm-fun[data-pose=\x22sit\x22]\x20.pose-sit,\x20.farm-fun[data-pose=\x22play\x22]\x20.pose-sit,\x20.farm-fun[data-pose=\x22sleep\x22]\x20.pose-sleep,\x20.farm-fun[data-pose=\x22play\x22]\x20.pet-ball\x20{\x20display:\x20inline;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-wing\x20{\x20transform-box:\x20fill-box;\x20transform-origin:\x20bottom;\x20animation:\x20farm-flap\x200.35s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-ball\x20{\x20animation:\x20pet-ball\x201.6s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20pet-ball\x20{\x200%,\x20100%\x20{\x20transform:\x20translate(0,\x200);\x20}\x2030%\x20{\x20transform:\x20translate(5px,\x20-7px);\x20}\x2060%\x20{\x20transform:\x20translate(8px,\x200);\x20}\x2080%\x20{\x20transform:\x20translate(3px,\x20-1px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-jump\x20{\x20animation:\x20pet-jump\x200.6s\x20ease-out\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-shake\x20{\x200%,\x20100%\x20{\x20transform:\x20rotate(0);\x20}\x2020%\x20{\x20transform:\x20rotate(-9deg);\x20}\x2040%\x20{\x20transform:\x20rotate(8deg);\x20}\x2060%\x20{\x20transform:\x20rotate(-6deg);\x20}\x2080%\x20{\x20transform:\x20rotate(3deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-pop\x20{\x2040%\x20{\x20transform:\x20scale(1.12);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-cloud\x20{\x20from\x20{\x20transform:\x20translateX(-10px);\x20}\x20to\x20{\x20transform:\x20translateX(170px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-rain\x20{\x20from\x20{\x20transform:\x20translateY(0);\x20opacity:\x201;\x20}\x20to\x20{\x20transform:\x20translateY(28px);\x20opacity:\x200.3;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-rise\x20{\x200%\x20{\x20opacity:\x200;\x20transform:\x20translateY(4px);\x20}\x2030%\x20{\x20opacity:\x201;\x20}\x20100%\x20{\x20opacity:\x200;\x20transform:\x20translateY(-12px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-drop\x20{\x2070%\x20{\x20transform:\x20translateY(22px);\x20opacity:\x201;\x20}\x2085%\x20{\x20transform:\x20translateY(19px);\x20}\x20100%\x20{\x20transform:\x20translateY(22px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-wiggle\x20{\x20from\x20{\x20transform:\x20translateX(-2px);\x20}\x20to\x20{\x20transform:\x20translateX(2px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20pet-leg\x20{\x20from\x20{\x20transform:\x20rotate(-12deg);\x20}\x20to\x20{\x20transform:\x20rotate(14deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20pet-jump\x20{\x2050%\x20{\x20transform:\x20translateY(-10px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-cheer\x20{\x20animation:\x20farm-cheer\x200.6s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-cheer\x20{\x20from\x20{\x20transform:\x20translateY(0);\x20}\x20to\x20{\x20transform:\x20translateY(-3px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-walk\x20{\x20animation:\x20farm-walk\x206s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-drive\x20{\x20animation:\x20farm-walk\x208s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-bird\x20{\x20animation:\x20farm-bird\x2011s\x20linear\x20infinite\x20backwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-flap\x20{\x20transform-box:\x20fill-box;\x20transform-origin:\x20center;\x20animation:\x20farm-flap\x200.4s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-wind\x20{\x200%,\x2055%,\x20100%\x20{\x20transform:\x20skewX(0deg);\x20}\x2065%\x20{\x20transform:\x20skewX(-9deg);\x20}\x2075%\x20{\x20transform:\x20skewX(3deg);\x20}\x2085%\x20{\x20transform:\x20skewX(-4deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-walk\x20{\x200%,\x20100%\x20{\x20transform:\x20translateX(0);\x20}\x2045%,\x2055%\x20{\x20transform:\x20translateX(-20px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-bird\x20{\x20from\x20{\x20transform:\x20translateX(-10px);\x20}\x20to\x20{\x20transform:\x20translateX(185px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-flap\x20{\x20from\x20{\x20transform:\x20scaleY(1);\x20}\x20to\x20{\x20transform:\x20scaleY(0.2);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-box[data-motion=\x22off\x22]\x20*:not(.farm-fx):not(.farm-shake):not(.farm-pop)\x20{\x20animation:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-box[data-motion=\x22off\x22]\x20.farm-fall\x20{\x20display:\x20none;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20FLOATING\x20SETTINGS\x20POP-UP\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-popup\x20{\x20display:\x20none;\x20position:\x20absolute;\x20bottom:\x20calc(100%\x20+\x2014px);\x20width:\x20220px;\x20z-index:\x20999999;\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20{\x20background:\x20var(--bg-panel);\x20padding:\x2014px;\x20border-radius:\x2012px;\x20box-sizing:\x20border-box;\x20width:\x20100%;\x20max-height:\x2080vh;\x20overflow-y:\x20auto;\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,0,0,0.25);\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x2012px;\x20border:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.setting-title\x20{\x20font-size:\x208.5px;\x20font-weight:\x20800;\x20color:\x20var(--text-label);\x20display:\x20block;\x20margin-bottom:\x204px;\x20text-transform:\x20uppercase;\x20letter-spacing:\x200.5px;\x20opacity:\x200.9;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20select\x20{\x20width:\x20100%;\x20padding:\x205px;\x20font-size:\x2011px;\x20border-radius:\x206px;\x20border:\x201px\x20solid\x20var(--border-color);\x20background:\x20var(--bg-box);\x20color:\x20var(--text-primary);\x20cursor:\x20pointer;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20select:focus\x20{\x20outline:\x20none;\x20border-color:\x20#0C66E4;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-save-cfg\x20{\x20padding:\x207px;\x20background:\x20#0C66E4;\x20color:\x20white;\x20border:\x20none;\x20border-radius:\x206px;\x20font-weight:\x20bold;\x20cursor:\x20pointer;\x20font-size:\x2011px;\x20transition:\x20background\x200.2s;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-save-cfg:hover\x20{\x20background:\x20#0052CC;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-cancel-cfg\x20{\x20padding:\x207px;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--text-primary);\x20border:\x20none;\x20border-radius:\x206px;\x20font-weight:\x20bold;\x20cursor:\x20pointer;\x20font-size:\x2011px;\x20transition:\x20background\x200.2s;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-cancel-cfg:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content::-webkit-scrollbar\x20{\x20width:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content::-webkit-scrollbar-thumb\x20{\x20background:\x20var(--border-color);\x20border-radius:\x202px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'walk',
        'strawberry',
        '8rBTHCC',
        '%\x22></i>',
        '#a58b3a',
        'customfield_10602',
        'm\x20left!',
        'concat',
        ')\x22><path\x20d=\x22M0\x200C9\x203\x209\x2013\x200\x2024C-9\x2013-9\x203\x200\x200Z\x22\x20fill=\x22#8e1f55\x22\x20stroke=\x22#56102f\x22\x20stroke-width=\x220.8\x22/><path\x20d=\x22M0\x201C4\x207\x204\x2015\x200\x2023M0\x201C-5\x206-6\x2012-2\x2018\x22\x20stroke=\x22#c4537f\x22\x20stroke-width=\x221\x22\x20fill=\x22none\x22/></g>',
        'M54\x20109V',
        '\x22\x20stroke=\x22#b86f05\x22\x20stroke-width=\x220.5\x22/>',
        '<br>Thank\x20you!',
        '\x22/><circle\x20r=\x229\x22\x20fill=\x22',
        'Còn\x2030\x20-\x2060\x20phút',
        'toggle',
        '#22C55E',
        'Chín,\x20nộp\x20thôi!',
        'PerformanceObserver',
        'm\x20remaining)',
        'http://www.w3.org/2000/svg',
        '<g\x20class=\x22farm-hoe\x22>',
        '#FDE68A',
        'textContent',
        'pending',
        'fgr',
        '#ff85b2',
        '#4c8f2a',
        'some',
        '<circle\x20cx=\x22',
        '#b07c4c',
        'U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery',
        'mr-marker-yellow',
        'view',
        'default',
        '#7a3a2a',
        'userAgent',
        'appendChild',
        '#FFC400',
        '</text>',
        ')\x22\x20stroke=\x22#173a10\x22\x20stroke-width=\x220.6\x22/>',
        'urcxo',
        '%\x22></div>',
        'btn-tool',
        ')\x22>',
        'btn-cancel-cfg',
        '.mini-time',
        'remain',
        '#4aa3df',
        '<rect\x20x=\x2298\x22\x20y=\x2232\x22\x20width=\x2238\x22\x20height=\x229\x22\x20rx=\x221\x22\x20fill=\x22#c0392b\x22/><path\x20d=\x22M98\x2029h-9l-7\x207v5h16Z\x22\x20fill=\x22#2f6fdd\x22/><path\x20d=\x22M96\x2031h-6l-4\x205h10Z\x22\x20fill=\x22#cfeafd\x22/><circle\x20cx=\x2290\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/><circle\x20cx=\x22127\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/></g>',
        'width',
        'url(#fd)',
        'cssText',
        '<path\x20d=\x22M45\x2032Q54\x2012\x2063\x2032Q54\x2026\x2045\x2032Z\x22\x20fill=\x22#ffc21a\x22/>',
        '\x22\x20r=\x221.2\x22\x20fill=\x22#fff\x22/>',
        'day',
        '\x22\x20transform=\x22rotate(20\x20-2.5\x200)\x22/>',
        '#a8481c',
        'panel',
        'opt-crop',
        '<path\x20class=\x22farm-spark\x22\x20d=\x22M',
        '#c99a94',
        '.bug-wrap',
        ')\x22\x20d=\x22M-2.4-1Q-3.6\x208\x201.5\x2014Q4.5\x2013\x203.6\x2010Q1.6\x206\x202.4-1Z\x22\x20fill=\x22',
        '_lvl',
        'q2-1\x204\x202q2-3\x204-2\x22\x20stroke=\x22#3b3f5c\x22\x20stroke-width=\x220.9\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22/></g>',
        '/favicon.ico',
        'openfolder://',
        'q-5-1-5-7',
        '🐦\x20Chim',
        'M54\x2099Q52\x2088\x2061\x2086',
        'corn',
        '#ff8fb8',
        '#FEF9C3',
        '<div\x20class=\x22mini-row\x22><i\x20class=\x22mini-dot\x22></i><span\x20class=\x22mini-time\x22>...</span><span\x20class=\x22mini-gap\x22></span><span\x20class=\x22mini-track\x22><span\x20class=\x22mini-fill\x22></span><span\x20class=\x22mini-ticks\x22></span><span\x20class=\x22mini-flag\x22></span></span><button\x20class=\x22mini-gear\x22\x20title=\x22Cài\x20đặt\x22>⚙️</button></div>',
        '🌻\x20Hướng\x20dương',
        'documentElement',
        'dark',
        'M-2-3V0M3-3V0',
        '#6a3420',
        'emoji',
        '#8a3a2a',
        '#8f7636',
        'q-4-16\x202-30q6\x2014\x202\x2030Z\x22\x20fill=\x22#b6e05a\x22\x20stroke=\x22#4a7a1c\x22\x20stroke-width=\x220.7\x22/>',
        '<g\x20class=\x22farm-bug\x22\x20transform=\x22translate(',
        '#c2a94e',
        'display',
        '<ellipse\x20class=\x22farm-fall\x22\x20style=\x22animation-delay:-',
        'bloom',
        'iframe',
        'scheduled\x20for\x20processing',
        '<text\x20class=\x22farm-spark\x22\x20x=\x22',
        'created',
        'Gap\x20',
        '#8a6a52',
        'goat',
        'max',
        '/rest/api/3/user/properties/jiratool_settings?accountId=',
        'status',
        '#EF4444',
        's\x22>',
        'yellow',
        'square',
        '\x22/><stop\x20offset=\x221\x22\x20stop-color=\x22',
        '#fff0f5',
        'gap-danger',
        'name',
        ')\x22\x20d=\x22M0\x200C3-9\x2014-12\x2017-7L20-6L18-3L22\x200L18\x203L20\x206L17\x207C14\x2012\x203\x209\x200\x200Z\x22\x20fill=\x22url(#',
        'querySelectorAll',
        'fpet',
        '\x22><stop\x20offset=\x220\x22\x20stop-color=\x22',
        'log',
        'height',
        '#6e5a3c',
        'farm-view',
        '#fbfbfb',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-1\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-1\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-2\x22\x20style=\x22display:none;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-2\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-marker\x22\x20id=\x22mr-marker-target\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-target\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-deadline\x22\x20id=\x22mr-marker-deadline\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-deadline\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-yellow\x22\x20id=\x22mr-marker-yellow\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-red-warn\x22\x20id=\x22mr-marker-red-warn\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-details\x22\x20id=\x22mr-progress-details\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#FF991F;\x22><span>🎯\x20To\x20Target:</span>\x20<span\x20id=\x22det-target\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#DE350B;\x22><span>🚨\x20To\x20Deadline:</span>\x20<span\x20id=\x22det-deadline\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        '-15\x203-10Z\x22\x20fill=\x22',
        ')\x22><path\x20d=\x22M0-7C6-11\x2012-6\x2011\x201C10\x208\x205\x2010\x200\x2010S-10\x208-11\x201C-12-6-6-11\x200-7Z\x22\x20fill=\x22',
        'gap-warn',
        'det-target',
        'Lọc\x20theo\x20Deadline',
        '<path\x20d=\x22M-3-13L-8-17L-9-24M3-13L8-17L9-24\x22\x20stroke=\x22#f1c29b\x22\x20stroke-width=\x222.2\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22/>',
        '<g\x20class=\x22farm-truck\x22><rect\x20x=\x22112\x22\x20y=\x2228\x22\x20width=\x2226\x22\x20height=\x2213\x22\x20rx=\x221\x22\x20fill=\x22#c0392b\x22/><path\x20d=\x22M116\x2028q3-7\x207\x200q3-7\x208\x200Z\x22\x20fill=\x22#d2ad6b\x22/><path\x20d=\x22M138\x2031h8l5\x206v4h-13Z\x22\x20fill=\x22#2f6fdd\x22/><path\x20d=\x22M140\x2033h5l3\x204h-8Z\x22\x20fill=\x22#cfeafd\x22/><circle\x20cx=\x22119\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/><circle\x20cx=\x22144\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/></g>',
        'right',
        'det-deadline',
        'customfield_15682',
        '.fx-root',
        'mini',
        '.farm-plant',
        '#b7922a',
        '🐭\x20Chuột',
        'sleep',
        'matches',
        'flex',
        'wither',
        '#2b3a67',
        'keys',
        '\x22\x20stroke=\x22#6f7a20\x22\x20stroke-width=\x222.5\x22\x20fill=\x22none\x22/>',
        '#ffb7d0',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-land\x22\x20title=\x22',
        'getEntries',
        '\x22\x20fill=\x22#2c6320\x22/>',
        '#80662e',
        'M54\x2076Q40\x2070\x2022\x2056M56\x2072Q72\x2066\x2088\x2052M55\x2068Q48\x2050\x2052\x2026',
        '\x22\x20stroke-width=\x220.8\x22/>',
        '#fff07a',
        '#9a3d06',
        '#fff4e0',
        'farm-box',
        'accent',
        'contains',
        '#4f9a2c',
        '#ffd83a',
        '\x2034)\x20scale(0.26)\x20translate(-54\x20-112)\x22>',
        '#0C66E4',
        'mini-bar',
        'insertAdjacentHTML',
        'rice',
        'dataset',
        'Display\x20Settings',
        ',<br>Could\x20you\x20please\x20help\x20with\x20this\x20QC2?<br>•\x20<a\x20href=\x22',
        'data-color-mode',
        'mini-view',
        'type',
        '#5a3a24',
        '#3f2614',
        '#3c7a22',
        'Còn\x201\x20-\x202\x20giờ',
        '\x20-1q3\x203\x206\x206',
        '🟢\x20Jira\x20Tool\x20Pro:\x20Authenticated\x20high\x20privilege\x20for\x20',
        'map',
        'icon',
        '\x22\x20cy=\x2243\x22\x20rx=\x223\x22\x20ry=\x221\x22\x20fill=\x22#5c7f30\x22/>',
        '\x22\x20style=\x22--box-accent:\x20',
        'h\x20->\x20',
        '#c93b6e',
        'pet',
        '\x22\x20stroke=\x22#f1c29b\x22\x20stroke-width=\x222\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22/>',
        '#ff9a7a',
        'mervyn-shadow-host',
        '#b0ad45',
        'toLocaleString',
        'M54\x20108Q50\x2066\x2062\x2054Q76\x2046\x2078\x2066',
        'btn-settings',
        'xo-editing',
        'rgba(34,\x20160,\x20107,\x200.5)',
        'shortcut\x20icon',
        '3000316xHKzNm',
        '<g\x20transform=\x22translate(54\x2072)\x20scale(',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div><div\x20class=\x22time-sub\x22></div>',
        'color',
        'stringify',
        'quality\x20control',
        'M54\x20107V90',
        'bug',
        '#1F3B2C',
        '\x22\x20fill=\x22',
        'issue',
        '#8fc93a',
        '#3B331A',
        '<g\x20transform=\x22translate(0\x2045)\x22><g\x20class=\x22pet-move\x22\x20style=\x22transform:translateX(120px)\x22><g\x20class=\x22pet-turn\x22><g\x20class=\x22pet-jumper\x22><g\x20class=\x22pet-body\x22\x20transform=\x22scale(0.75)\x22>',
        '#1D7AFC',
        'string',
        '#c4e290',
        'q3\x2014-1\x2030',
        'Farm\x20Game',
        '🐱\x20Mèo',
        'mr-gap',
        '297346nARZmD',
        '.farm-garden',
        'mr-folder-iframe',
        'water',
        '\x20Deadline\x20in\x20',
        '\x22\x20r=\x221.8\x22\x20fill=\x22#d9ef7a\x22\x20stroke=\x22#6a8a1c\x22\x20stroke-width=\x220.5\x22/>',
        'Jira\x20Tool\x20Pro\x20-\x20Auth\x20Error:',
        '</g></g></svg>',
        '#3f2a18',
        'M54\x20108C46\x20',
        'bird',
        '#6cc04a',
        'orange',
        '\x22\x20r=\x221.1\x22\x20fill=\x22#3b9dff\x22/>',
        'M3-7V0M6-7V0',
        'Beee!',
        '<ellipse\x20cx=\x22',
        'toLowerCase',
        '#ffd9b0',
        'btn-cancel-farm',
        'NFC',
        '\x22\x20r=\x221.8\x22\x20fill=\x22#e8890c\x22/>',
        '#6faf34',
        'Cạp\x20cạp!',
        '.water-btn',
        'visibilitychange',
        'stopPropagation',
        '💧\x20',
        'stat-right',
        'bud',
        '#b9aeb0',
        'checked',
        '\x22\x20ry=\x22',
        '#7a6544',
        'Chít\x20chít!',
        '<path\x20d=\x22M41\x20110Q51\x20104\x2049\x2092Q52\x2078\x2047\x2062L54\x2070L55\x2054L58\x2070L66\x2060Q58\x2080\x2060\x2092Q58\x20104\x2068\x20110Q60\x20108\x2055\x20111Q50\x20107\x2041\x20110Z\x22\x20fill=\x22url(#fbark)\x22/>',
        'mr-settings-popup',
        's\x22\x20cx=\x22',
        '#ffd93d',
        '.gap-val',
        'M54\x20108V86',
        '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22farm-deadline\x22\x20title=\x22Deadline\x22>',
        '#7c0f0a',
        'background',
        'q14-4\x2015\x2014V',
        ')\x22><path\x20d=\x22M0-7C4-11\x2011-8\x2011\x200C11\x207\x206\x2012\x202\x2010Q0\x209-2\x2010C-6\x2012-11\x207-11\x200C-11-8-4-11\x200-7Z\x22\x20fill=\x22url(#fred)\x22/><path\x20d=\x22M0-7Q0-11\x204-14\x22\x20stroke=\x22#5a3418\x22\x20stroke-width=\x221.8\x22\x20fill=\x22none\x22/><path\x20d=\x22M2-11Q7-17\x2012-13Q7-9\x202-11Z\x22\x20fill=\x22url(#fl)\x22/><ellipse\x20cx=\x22-5\x22\x20cy=\x22-3\x22\x20rx=\x222\x22\x20ry=\x223.5\x22\x20fill=\x22#fff\x22\x20opacity=\x220.55\x22\x20transform=\x22rotate(30\x20-5\x20-3)\x22/></g>',
        '<path\x20class=\x22pet-leg\x22\x20style=\x22animation-delay:-',
        '#6e4a08',
        'rgba(222,\x2053,\x2011,\x200.5)',
        '\x22/><path\x20d=\x22M-6-4Q-8\x202-5\x207M6-4Q8\x202\x205\x207\x22\x20stroke=\x22#000\x22\x20stroke-width=\x220.6\x22\x20opacity=\x220.15\x22\x20fill=\x22none\x22/><ellipse\x20cx=\x22-4.5\x22\x20cy=\x22-2.5\x22\x20rx=\x222\x22\x20ry=\x223.2\x22\x20fill=\x22#fff\x22\x20opacity=\x220.6\x22\x20transform=\x22rotate(35\x20-4.5\x20-2.5)\x22/><path\x20d=\x22M0-6L-7-4L-3-8L-6-11L-1-9L0-13L2-9L7-11L4-8L8-4Z\x22\x20fill=\x22#3c7a22\x22/></g>',
        '.mini-dl\x20b',
        'diffMins',
        '#ff8fa3',
        '#FDBA74',
        'en-US',
        'addEventListener',
        '<path\x20transform=\x22rotate(',
        'fun',
        'sqrt',
        'farm',
        's\x20linear',
        'Chít!',
        'minute',
        'tr.issuerow',
        '<path\x20d=\x22M43\x20111Q53\x20100\x2049\x2088Q47\x2074\x2052\x2064L60\x2070Q56\x2082\x2060\x2092Q60\x20104\x2069\x20111Q58\x20107\x2055\x20111Z\x22\x20fill=\x22url(#fbark)\x22/>',
        'opt-fun',
        '#6a4430',
        'l1\x202\x202\x201-2\x201-1\x202-1-2-2-1\x202-1Z\x22\x20fill=\x22#fff3a0\x22/>',
        '#8d7446',
        'url(#',
        'opt-theme',
        'seed',
        'href',
        'every',
        '\x20(nhấn\x202\x20lần\x20=\x20double-click)',
        'getMinutes',
        '#3a240a',
        'summary',
        '\x22/><path\x20',
        '🍅\x20Cà\x20chua',
        '<ellipse\x20cy=\x22',
        'observe',
        '#765640',
        '#f4b6c8',
        'Jira\x20Tool\x20Pro\x20-\x20Farm\x20Error:',
        'mr-progress-marker',
        'Quá\x20deadline,\x20khô'
    ];
    _0x3d55 = function () {
        return _0x541ed4;
    };
    return _0x3d55();
}
